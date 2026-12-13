/* Chemistry Studio (TN Class 12), Unit 10 Surface Chemistry: tips and tricks page (drawn by renderTips in tnchemistry12_core.js). */
(function () {
  var F = window.TC12_FIG, C = F.C;
  function n(v) { return Math.round(v * 10) / 10; }
  function T(x, y, t, o) { return F.lab(x, y, t, o); }
  function box(x, y, w, h, fill, c, r) { return F.rect(x, y, w, h, { fill: fill || '#fff', c: c || C.navy, w: 1.2, r: r == null ? 5 : r }); }
  function mol(x, y, c, r) { return '<circle cx="' + n(x) + '" cy="' + n(y) + '" r="' + (r || 3) + '" fill="' + (c || C.or) + '" stroke="' + C.ink + '" stroke-width=".6"/>'; }
  var SOL = '#f2c94c';

  // about: the three ideas of the unit
  var about = (function () {
    var s = '', i;
    // adsorption: molecules on a slab
    s += box(10, 26, 50, 10, '#cfd6e4', C.navy, 2);
    for (i = 0; i < 7; i++) s += mol(14 + i * 7, 22.5, C.or, 2.8);
    s += mol(24, 9, C.or, 2.8) + mol(46, 12, C.or, 2.8);
    s += T(70, 16, 'Adsorption', { s: 11.5, b: 1, c: C.navy, a: 'start' }) + T(70, 30, 'held on a surface', { s: 10, c: C.mut, a: 'start' });
    // catalysis: a hump and a lower hump
    s += F.path('M8 76 L20 76 C30 76 30 46 36 46 C42 46 44 72 52 72 L60 72', { c: C.navy, w: 1.6 });
    s += F.path('M20 76 C30 76 31 60 36 60 C41 60 44 72 52 72', { c: C.or, w: 1.6, dash: 1 });
    s += T(70, 58, 'Catalysis', { s: 11.5, b: 1, c: C.navy, a: 'start' }) + T(70, 72, 'a lower Eₐ path', { s: 10, c: C.mut, a: 'start' });
    // colloids: particles in a medium
    s += box(10, 90, 50, 28, C.water, C.navy, 4);
    [[18, 98], [30, 108], [42, 97], [52, 110], [22, 112], [50, 99]].forEach(function (p) { s += mol(p[0], p[1], SOL, 3.4); });
    s += T(70, 98, 'Colloids', { s: 11.5, b: 1, c: C.navy, a: 'start' }) + T(70, 112, '1 to 200 nm', { s: 10, c: C.mut, a: 'start' });
    return F.svg(160, 124, s, 'the three parts of the unit: adsorption on a surface, catalysis by a lower activation energy path, and colloids');
  })();

  // example: a positive Fe(OH)3 sol particle with its double layer
  var feSol = (function () {
    var cx = 50, cy = 54, s = '', k, a;
    s += F.circ(cx, cy, 40, { c: C.f3, w: 1.1, dash: 1 });
    s += '<circle cx="' + cx + '" cy="' + cy + '" r="23" fill="#e8b58c" stroke="' + C.or + '" stroke-width="1.4"/>';
    s += T(cx, cy, 'Fe(OH)₃', { s: 10, b: 1, c: C.ink });
    for (k = 0; k < 8; k++) { a = k * Math.PI / 4 + Math.PI / 8; s += T(cx + 29.5 * Math.cos(a), cy + 29.5 * Math.sin(a), '+', { s: 11, b: 1, c: C.bad }); }
    [30, 150, 210, 330].forEach(function (d) { a = d * Math.PI / 180; s += T(cx + 48 * Math.cos(a), cy + 48 * Math.sin(a), 'Cl⁻', { s: 10, b: 1, c: C.navy }); });
    s += T(114, 26, 'fixed', { s: 10, c: C.mut, a: 'start' }) + T(114, 40, 'Fe³⁺', { s: 11, b: 1, c: C.bad, a: 'start' });
    s += T(114, 62, 'diffuse', { s: 10, c: C.mut, a: 'start' }) + T(114, 76, 'Cl⁻', { s: 11, b: 1, c: C.navy, a: 'start' });
    s += T(80, 112, 'positive sol', { s: 10.5, b: 1, c: C.bad }) + T(80, 126, 'moves to the cathode', { s: 10, c: C.navy });
    return F.svg(160, 134, s, 'a ferric hydroxide sol particle holds Fe3+ ions in its fixed layer with chloride ions in the diffuse layer, so the sol is positive');
  })();

  // tip 1: Freundlich log plot
  var logplot = (function () {
    function Y(x) { return 80 - 0.4167 * (x - 30); }
    var s = F.line(30, Y(30), 150, Y(150), { c: C.navy, w: 2 });
    s += F.dot(30, Y(30), C.or, 3) + T(36, 92, 'intercept log k', { s: 10, b: 1, c: C.or, a: 'start' });
    s += F.line(70, Y(70), 120, Y(70), { c: C.or, w: 1.3, dash: 1 }) + F.line(120, Y(70), 120, Y(120), { c: C.or, w: 1.3, dash: 1 });
    s += T(126, 54, 'slope', { s: 10, c: C.or, a: 'start' }) + T(126, 66, '= 1/n', { s: 10.5, b: 1, c: C.or, a: 'start' });
    return F.axes({ w: 160, h: 126, ox: 30, oy: 104, x: 'log p', y: 'log x/m', extra: s, label: 'Freundlich log plot: a straight line of slope one over n and intercept log k' });
  })();

  // tip 2: critical temperatures of gases
  var tc = (function () {
    var G = [['SO₂', 430], ['NH₃', 405], ['CO₂', 304], ['CH₄', 191], ['N₂', 126], ['H₂', 33]], s = '', k = 96 / 430;
    G.forEach(function (g, i) {
      var y = 12 + i * 15, w = g[1] * k;
      s += T(34, y, g[0], { s: 10.5, b: 1, c: C.navy, a: 'end' }) + F.rect(40, y - 5.5, w, 11, { fill: i < 2 ? C.or : C.or2, c: C.or, w: 1, r: 2 });
      s += T(44 + w, y, String(g[1]), { s: 10, c: C.ink, a: 'start' });
    });
    s += T(80, 104, 'critical temperature in K', { s: 10, c: C.mut }) + T(80, 118, 'higher Tc, more adsorbed', { s: 10.5, b: 1, c: C.navy });
    return F.svg(160, 124, s, 'critical temperatures: sulphur dioxide 430 K, ammonia 405 K, carbon dioxide 304 K, methane 191 K, nitrogen 126 K, hydrogen 33 K; the same order as adsorption on charcoal');
  })();

  // tip 3: one phase or two
  var phases = (function () {
    var s = box(6, 22, 68, 70, C.f1, C.navy, 6) + box(86, 22, 68, 70, C.f1, C.navy, 6);
    [[16, 34], [34, 44], [54, 32], [24, 62], [46, 70], [62, 54], [18, 82], [58, 82]].forEach(function (p) { s += mol(p[0], p[1], C.navy, 3); });
    [[36, 58], [52, 46], [30, 78]].forEach(function (p) { s += mol(p[0], p[1], C.or, 3.4); });
    s += F.rect(86, 74, 68, 18, { fill: '#9aa6bf', c: C.navy, w: 1.2, r: 0 });
    [[98, 34], [120, 42], [140, 32], [108, 56], [132, 58]].forEach(function (p) { s += mol(p[0], p[1], C.navy, 3); });
    [96, 106, 116, 126, 136, 146].forEach(function (x) { s += mol(x, 70.5, C.navy, 3); });
    s += T(40, 12, 'homogeneous', { s: 10, b: 1, c: C.navy }) + T(120, 12, 'heterogeneous', { s: 10, b: 1, c: C.navy });
    s += T(40, 104, 'one phase', { s: 10, c: C.mut }) + T(120, 104, 'gas on a solid', { s: 10, c: C.mut });
    s += mol(30, 118, C.or, 3.4) + T(37, 118, 'catalyst', { s: 10, c: C.or, a: 'start' }) + T(120, 118, 'Fe, Pt, V₂O₅, Ni', { s: 10, b: 1, c: C.ink });
    return F.svg(160, 126, s, 'homogeneous catalysis: catalyst and reactants in one phase; heterogeneous catalysis: gas molecules adsorbed on a solid catalyst');
  })();

  // tip 4: a catalyst lowers both barriers by the same amount
  var humps = (function () {
    var s = F.line(14, 30, 92, 30, { c: C.navy, w: 1, dash: 1 }) + F.line(48, 60, 92, 60, { c: C.or, w: 1, dash: 1 });
    s += F.path('M6 84 L30 84 C44 84 46 30 60 30 C74 30 78 104 94 104 L154 104', { c: C.navy, w: 2 });
    s += F.path('M30 84 C44 84 48 60 60 60 C72 60 78 104 94 104', { c: C.or, w: 2, dash: 1 });
    s += F.arrow(24, 83, 24, 32, { c: C.navy, both: 1, h: 4.5, w: 1.2 }) + T(20, 58, '150', { s: 10, b: 1, c: C.navy, a: 'end' });
    s += F.arrow(100, 103, 100, 32, { c: C.navy, both: 1, h: 4.5, w: 1.2 }) + T(104, 44, '200', { s: 10, b: 1, c: C.navy, a: 'start' });
    s += F.arrow(120, 103, 120, 62, { c: C.or, both: 1, h: 4.5, w: 1.2 }) + T(124, 74, '140', { s: 10, b: 1, c: C.or, a: 'start' });
    s += F.arrow(42, 83, 42, 62, { c: C.or, both: 1, h: 4.5, w: 1.2 }) + T(38, 98, '90', { s: 10, b: 1, c: C.or });
    s += T(80, 116, 'ΔH = −50 kJ mol⁻¹, unchanged', { s: 10, b: 1, c: C.ok }) + T(80, 129, 'Eₐ in kJ mol⁻¹, both lowered by 60', { s: 10, c: C.mut });
    return F.svg(160, 136, s, 'energy profile: the catalyst lowers the forward barrier from 150 to 90 and the backward barrier from 200 to 140 kilojoules; the enthalpy change stays minus 50');
  })();

  // tip 5: the ion in excess is adsorbed
  var agi = (function () {
    function part(cx, sign, col) {
      var s = '<circle cx="' + cx + '" cy="46" r="17" fill="#f4e6a6" stroke="' + C.amber + '" stroke-width="1.3"/>' + T(cx, 46, 'AgI', { s: 10.5, b: 1, c: C.ink }), k, a;
      for (k = 0; k < 8; k++) { a = k * Math.PI / 4; s += T(cx + 24 * Math.cos(a), 46 + 24 * Math.sin(a), sign, { s: 11, b: 1, c: col }); }
      return s;
    }
    var s = part(40, '−', C.navy) + part(120, '+', C.bad);
    s += T(40, 12, 'I⁻ held', { s: 10, b: 1, c: C.navy }) + T(120, 12, 'Ag⁺ held', { s: 10, b: 1, c: C.bad });
    s += T(40, 88, 'KI in excess', { s: 10, c: C.mut }) + T(120, 88, 'AgNO₃ in excess', { s: 10, c: C.mut });
    s += T(40, 104, '[AgI]I⁻', { s: 11, b: 1, c: C.navy }) + T(120, 104, '[AgI]Ag⁺', { s: 11, b: 1, c: C.bad });
    s += T(40, 118, 'negative', { s: 10, b: 1, c: C.navy }) + T(120, 118, 'positive', { s: 10, b: 1, c: C.bad });
    return F.svg(160, 124, s, 'silver iodide sol: with potassium iodide in excess the particles adsorb iodide and are negative; with silver nitrate in excess they adsorb silver ions and are positive');
  })();

  // tip 6: three steps for coagulation questions
  var steps = (function () {
    var s = '';
    s += box(8, 4, 144, 26, C.f1, C.navy, 6) + T(80, 17, '1. Sign of the sol', { s: 10.5, b: 1, c: C.navy });
    s += F.arrow(80, 30, 80, 42, { c: C.or, h: 5, w: 1.4 });
    s += box(8, 44, 144, 26, C.or2, C.or, 6) + T(80, 57, '2. Opposite ions only', { s: 10.5, b: 1, c: C.or });
    s += F.arrow(80, 70, 80, 82, { c: C.or, h: 5, w: 1.4 });
    s += box(8, 84, 144, 26, C.ok2, C.ok, 6) + T(80, 97, '3. Highest charge wins', { s: 10.5, b: 1, c: C.ok });
    s += T(80, 116, 'for Fe(OH)₃ sol (+):', { s: 10, c: C.mut }) + T(80, 129, 'PO₄³⁻ > SO₄²⁻ > Cl⁻', { s: 10.5, b: 1, c: C.ink });
    return F.svg(160, 136, s, 'three steps: find the sign of the sol, look only at the ions of opposite charge, and the ion with the highest charge coagulates best');
  })();

  // tip 7: smaller gold number, better protector (log scale)
  var gold = (function () {
    function X(v) { return 14 + (Math.log(v) / Math.LN10 + 3) * 27.2; }
    var s = F.line(14, 70, 150, 70, { c: C.ink, w: 1.3 }), t = [[0.001, '0.001'], [0.01, '0.01'], [0.1, '0.1'], [1, '1'], [10, '10'], [100, '100']];
    t.forEach(function (p, i) { var x = X(p[0]); s += F.line(x, 66, x, 74, { c: C.ink, w: 1.2 }); if (i % 2 === 1 || i === 5) s += T(x, 84, p[1], { s: 10, c: C.mut }); });
    [[0.0075, 'gelatin', C.ok], [0.125, 'gum arabic', C.navy], [25, 'starch', C.bad]].forEach(function (g, i) {
      var x = X(g[0]);
      s += F.line(x, 46, x, 66, { c: g[2], w: 1.4 }) + F.dot(x, 70, g[2], 4) + T(x, i === 1 ? 26 : 38, g[1], { s: 10, b: 1, c: g[2] });
      if (i === 1) s += F.line(x, 32, x, 46, { c: g[2], w: 1.4 });
    });
    s += F.arrow(110, 102, 30, 102, { c: C.ok, h: 5, w: 1.5 }) + T(80, 116, 'better protector', { s: 10.5, b: 1, c: C.ok });
    return F.svg(160, 124, s, 'gold numbers on a log scale: gelatin about 0.005 to 0.01, gum arabic about 0.1 to 0.15, potato starch 25; smaller means better protection');
  })();

  // types: kinds of colloids
  var tSol = (function () {
    var s = F.beakerFrag(36, 14, 48, 56, { level: 0.85 });
    [[46, 34], [58, 44], [72, 32], [50, 58], [66, 60], [76, 50]].forEach(function (p) { s += mol(p[0], p[1], SOL, 3); });
    s += T(60, 80, 'solid in liquid', { s: 10, c: C.mut });
    return F.svg(120, 86, s, 'sol: solid particles in a liquid');
  })();
  var tGel = (function () {
    var s = box(30, 12, 60, 54, '#f3e3c4', C.amber, 4), i, j;
    for (i = 0; i < 4; i++) s += F.line(30, 22 + i * 12, 90, 22 + i * 12, { c: C.amber, w: 0.8 });
    for (i = 0; i < 3; i++) for (j = 0; j < 4; j++) if ((i + j) % 2 === 0) s += '<circle cx="' + (40 + j * 14) + '" cy="' + (28 + i * 12) + '" r="3.2" fill="' + C.water + '" stroke="' + C.blue + '" stroke-width=".8"/>';
    s += T(60, 80, 'liquid in solid', { s: 10, c: C.mut });
    return F.svg(120, 86, s, 'gel: liquid held in a solid network');
  })();
  var tEmu = (function () {
    var s = F.beakerFrag(36, 14, 48, 56, { level: 0.85, fill: '#f7f4ea' });
    [[48, 34, 4], [64, 30, 3], [74, 46, 4.5], [52, 54, 3.5], [66, 60, 3]].forEach(function (p) { s += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="' + p[2] + '" fill="#ffe08a" stroke="' + C.amber + '" stroke-width=".8"/>'; });
    s += T(60, 80, 'liquid in liquid', { s: 10, c: C.mut });
    return F.svg(120, 86, s, 'emulsion: droplets of one liquid in another');
  })();
  var tFoam = (function () {
    var s = F.beakerFrag(36, 14, 48, 56, { level: 0.85 });
    [[46, 30, 5], [60, 26, 4], [74, 32, 5.5], [52, 44, 4], [68, 46, 5], [58, 60, 4.5]].forEach(function (p) { s += F.circ(p[0], p[1], p[2], { fill: '#ffffff', c: C.blue, w: 1 }); });
    s += T(60, 80, 'gas in liquid', { s: 10, c: C.mut });
    return F.svg(120, 86, s, 'foam: gas bubbles in a liquid');
  })();
  var tAer = (function () {
    var s = F.path('M30 62 C14 62 14 40 30 40 C30 22 52 16 62 26 C70 12 96 16 94 34 C108 34 108 62 92 62 Z', { fill: C.f1, c: C.f3, w: 1.2 });
    [[34, 50], [46, 34], [58, 48], [70, 30], [82, 46], [50, 56], [64, 38], [86, 54], [40, 44], [76, 56]].forEach(function (p, i) { s += i % 2 ? F.dot(p[0], p[1], C.ink, 2.4) : '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="3" fill="' + C.water + '" stroke="' + C.blue + '" stroke-width=".9"/>'; });
    s += T(60, 78, 'liquid or solid in gas', { s: 10, c: C.mut });
    return F.svg(120, 86, s, 'aerosol: droplets or solid particles spread in a gas');
  })();

  window.TC12_TIPS = {
    id: 'u10',
    title: 'Surface Chemistry',
    tagline: 'Surfaces hold, catalysts speed up, colloids carry charge',
    about: { text: 'This unit is about what happens at a surface. In adsorption, gas or solute molecules gather on a solid surface. Many catalysts work the same way, by adsorbing the reactants. Colloids are particles of 1 to 200 nm: their huge surface is why they carry charge, scatter light and can be coagulated.', fig: about },
    example: { text: 'Pour FeCl₃ into boiling water: FeCl₃ + 3H₂O → Fe(OH)₃ (sol) + 3HCl. The Fe(OH)₃ particles adsorb Fe³⁺, their common ion, so the sol is positive. Everything else follows from that sign: in electrophoresis it moves to the cathode, and of NaCl, Na₂SO₄ and Na₃PO₄ the phosphate coagulates it fastest.', fig: feSol },
    remember: ['Adsorption: ΔG, ΔS and ΔH are all negative, so physisorption falls as T rises', '$\\frac{x}{m} = kp^{1/n}$ with $n \\gt 1$, so the slope $\\frac{1}{n}$ lies between 0 and 1', 'A catalyst lowers Eₐ both ways; ΔH and K do not change', 'Sol sign first, then the opposite ion with the highest charge', 'Small gold number, small flocculation value: more effective'],
    tips: [
      { icon: 'search', col: 'navy', title: 'Freundlich: divide the two readings', fig: logplot,
        how: 'Two readings at the same temperature are enough. Divide one equation by the other: k cancels, and $\\frac{1}{n} = \\frac{\\log(y_2/y_1)}{\\log(p_2/p_1)}$, where y is x/m. Then put n back into either reading to get k.',
        ex: ['x/m = 0.4 at 2 atm and 0.8 at 16 atm', '$\\frac{1}{n} = \\frac{\\log 2}{\\log 8} = \\frac{0.301}{0.903} = \\frac{1}{3}$, so n = 3', '$k = \\frac{0.4}{2^{1/3}} = \\frac{0.4}{1.26} = 0.317$', 'Check: n is above 1, as it must be'] },
      { icon: 'flame', col: 'or', title: 'Easily liquefied gases are adsorbed more', fig: tc,
        how: 'In physisorption the gas is held by van der Waals forces, the same forces that liquefy it. So the higher the critical temperature, the more of the gas a given adsorbent takes up.',
        ex: ['NH₃ (Tc 405 K) or H₂ (Tc 33 K) on charcoal? NH₃, far more', 'Order on charcoal: SO₂ > NH₃ > CO₂ > CH₄ > N₂ > H₂, the order of Tc', 'This rule is for physisorption; chemisorption depends on bonding'] },
      { icon: 'layers', col: 'teal', title: 'Count the phases: homo or hetero', fig: phases,
        how: 'Write the state symbol after every reactant and after the catalyst. All in one phase: homogeneous. Catalyst a solid with gases or liquids: heterogeneous. The same reaction can be either, depending on the catalyst.',
        ex: ['2SO₂(g) + O₂(g) → 2SO₃(g), NO(g) catalyst: homogeneous (lead chamber)', 'The same reaction on Pt(s) or V₂O₅(s): heterogeneous (contact process)', 'CH₃COOC₂H₅ + H₂O with H⁺(aq): homogeneous', 'N₂(g) + 3H₂(g) ⇌ 2NH₃(g) on Fe(s): heterogeneous'] },
      { icon: 'clock', col: 'vio', title: 'A catalyst lowers both humps', fig: humps,
        how: 'A catalyst opens a new path whose barrier is lower by the same amount for the forward and the backward reaction. So ΔH = Eₐ(forward) − Eₐ(backward) and K stay the same; equilibrium is only reached sooner.',
        ex: ['Without catalyst: Eₐ(f) = 150, Eₐ(b) = 200 kJ mol⁻¹', 'ΔH = 150 − 200 = −50 kJ mol⁻¹ (exothermic)', 'Catalyst lowers Eₐ(f) to 90, so Eₐ(b) becomes 140', 'ΔH = 90 − 140 = −50 kJ mol⁻¹: unchanged'] },
      { icon: 'eye', col: 'amber', title: 'The ion in excess decides the charge', fig: agi,
        how: 'A sol particle adsorbs the ion that is in excess, usually one it has in common with itself. Find which reagent is in excess and you have the sign of the sol.',
        ex: ['AgNO₃ added to excess KI: AgI adsorbs I⁻, [AgI]I⁻, negative sol', 'KI added to excess AgNO₃: AgI adsorbs Ag⁺, [AgI]Ag⁺, positive sol', 'Fresh Fe(OH)₃ shaken with a little FeCl₃: adsorbs Fe³⁺, positive sol (peptisation)'] },
      { icon: 'scale', col: 'ok', title: 'Hardy-Schulze in three steps', fig: steps,
        how: 'Find the sign of the sol. Ignore the ions with the same sign, which do nothing. Of the ions with the opposite sign, the one with the highest charge coagulates best and has the smallest flocculation value.',
        ex: ['Fe(OH)₃ sol (+) with NaCl, Na₂SO₄, Na₃PO₄: anions act, Na₃PO₄ is best', 'As₂S₃ sol (−) with NaCl, BaCl₂, AlCl₃: cations act, AlCl₃ is best', 'Trap: for As₂S₃ the 2− charge of SO₄²⁻ does not help; K₂SO₄ still coagulates by K⁺', 'Flocculation values for As₂S₃: NaCl 51, BaCl₂ 0.69, AlCl₃ 0.093 mmol L⁻¹'] },
      { icon: 'target', col: 'navy', title: 'Gold number and flocculation value: small wins', fig: gold,
        how: 'Gold number is mg of protective colloid per 10 mL of gold sol, so scale the mass to 10 mL. Flocculation value is millimoles of electrolyte per litre of the final mixture. For both, the smaller the number, the more effective the substance.',
        ex: ['0.5 mg of a colloid just protects 50 mL of gold sol from 10% NaCl', 'Per 10 mL: 0.5 × 10 ÷ 50 = 0.1 mg, so the gold number is 0.1', '100 mL of sol needs 1 mL of 0.01 M AlCl₃: 0.01 mmol in 101 mL', '0.01 ÷ 0.101 L = 0.099 mmol L⁻¹, a very small value: Al³⁺ is a strong coagulant'] }
    ],
    types: { title: 'Kinds of colloids', items: [
      { name: 'Sol', note: 'solid in liquid: paint, ink, gold sol', fig: tSol },
      { name: 'Gel', note: 'liquid in solid: butter, cheese, jelly', fig: tGel },
      { name: 'Emulsion', note: 'liquid in liquid: milk, cold cream', fig: tEmu },
      { name: 'Foam', note: 'gas in liquid: whipped cream, soap lather', fig: tFoam },
      { name: 'Aerosol', note: 'liquid in gas: fog, mist; solid in gas: smoke', fig: tAer }
    ] },
    checklist: ['Draw the isotherm, the isobars and the log plot with labelled axes', 'Know one example, with the catalyst, for each kind of catalysis', 'Write the five steps of the adsorption theory in order', 'Practise Bredig’s arc, dialysis, Tyndall effect and electrophoresis diagrams', 'For every coagulation question, write the sign of the sol first', 'Learn the gold number definition word for word: mg, 10 mL gold sol, 1 mL of 10% NaCl'],
    motto: 'Everything in this unit happens at the <b>surface</b>'
  };
})();
