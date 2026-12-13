/* Chemistry Studio (TN Class 12), Unit 8 Ionic Equilibrium: Infographic
   (drawn by static/js/studio_extras.js with the figure kit static/js/studio_figs.js; shapes in tools/studio_extras/check.js).
   Scope: the Tamil Nadu State Board +2 Chemistry textbook, Volume 1, Unit 8, as on the lesson page static/js/tnchemistry12_u8.js.
   Agrees with tnchemistry12_sheet_u8.js and tnchemistry12_tips_u8.js. The pH scale, the dilution curve, the common ion bars and the buffer line are drawn to scale
   (acetic acid Ka = 1.8 × 10⁻⁵, pKa = pKb of NH₄OH = 4.74). Every figure is a function. Flat fills only. */
(function () {
  var F = window.SX_FIG, C = F.C;
  function T(x, y, t, o) { return F.lab(x, y, t, Object.assign({ s: 11, c: C.navy, b: 1 }, o || {})); }

  // ---- figures (each a function: call it where it is shown)
  function figScale() {
    var x0 = 20, u = 260 / 14, s = '', k, band = [C.bad, C.or, C.amber, C.ok, C.teal, C.blue, C.vio];
    function X(p) { return x0 + p * u; }
    for (k = 0; k < 7; k++) s += F.rect(X(2 * k), 54, 2 * u, 14, { fill: band[k], c: 'none', w: 0 });
    s += F.rect(X(0), 54, 14 * u, 14, { c: C.navy, w: 1 });
    for (k = 0; k <= 14; k += 2) s += F.line(X(k), 68, X(k), 72, { c: C.mut, w: 1 }) + T(X(k), 79, String(k), { s: 9, b: 0, c: C.mut });
    // [pH, label, row]: rows 1 and 2 above the bar, 3 and 4 below
    var m = [[1, 'HCl 1.0', 1], [7, 'neutral 7.0', 1], [4.74, 'buffer 4.74', 2], [8.87, 'CH₃COONa 8.87', 2],
      [2.87, 'CH₃COOH 2.87', 3], [7.4, 'blood 7.4', 3], [13, 'NaOH 13', 3], [5.13, 'NH₄Cl 5.13', 4]], ry = { 1: 14, 2: 32, 3: 96, 4: 112 };
    for (k = 0; k < m.length; k++) {
      var x = X(m[k][0]), r = m[k][2], up = r < 3;
      s += F.line(x, up ? ry[r] + 5 : 68, x, up ? 54 : ry[r] - 7, { c: C.ink, w: 0.8 }) + F.dot(x, up ? 54 : 68, C.ink, 1.8) + T(x, ry[r], m[k][1], { s: 9, c: C.navy });
    }
    s += T(150, 128, 'all 0.1 M (buffer: equal acid and salt), 25 °C', { s: 9, b: 0, c: C.mut });
    return F.svg(300, 136, s, 'pH scale from 0 to 14 drawn to scale, with 0.1 M HCl at 1, 0.1 M acetic acid at 2.87, an acetate buffer at 4.74, 0.1 M ammonium chloride at 5.13, neutral water at 7, blood at 7.4, 0.1 M sodium acetate at 8.87 and 0.1 M NaOH at 13');
  }
  function figLewis() {
    var s = T(30, 46, 'H₃N', { s: 12 }) + F.dot(50, 42, C.or, 2) + F.dot(50, 49, C.or, 2) + F.arrow(58, 45, 88, 45, { c: C.or, w: 1.4, h: 5 }) + T(108, 46, 'BF₃', { s: 12 }) +
      F.arrow(134, 45, 152, 45, { c: C.mut, w: 1.4, h: 5 }) + T(176, 46, 'H₃N', { s: 12 }) + F.arrow(194, 45, 210, 45, { c: C.navy, w: 1.4, h: 4 }) + T(226, 46, 'BF₃', { s: 12 });
    s += T(34, 70, 'Lewis base', { s: 9.5, b: 0, c: C.ink }) + T(34, 82, 'pair donor', { s: 9, b: 0, c: C.mut }) +
      T(108, 70, 'Lewis acid', { s: 9.5, b: 0, c: C.ink }) + T(108, 82, 'pair acceptor', { s: 9, b: 0, c: C.mut }) + T(201, 70, 'adduct', { s: 9.5, b: 0, c: C.ink }) +
      T(201, 82, 'B: sp² to sp³', { s: 9, b: 0, c: C.mut });
    return F.svg(250, 94, s, 'ammonia, a Lewis base, gives its lone pair to boron trifluoride, a Lewis acid, forming the adduct H3N to BF3; boron changes from sp2 to sp3');
  }
  function figPairs() {
    var xs = [30, 86, 154, 210], sp = ['NH₃', 'H₂O', 'NH₄⁺', 'OH⁻'], role = ['base', 'acid', 'conj. acid', 'conj. base'], s = '', k;
    for (k = 0; k < 4; k++) s += T(xs[k], 54, sp[k], { s: 12 }) + T(xs[k], 68, role[k], { s: 9, b: 0, c: C.mut });
    s += T(58, 54, '+', { s: 12, b: 0, c: C.ink }) + T(120, 54, '⇌', { s: 13, b: 0, c: C.ink }) + T(182, 54, '+', { s: 12, b: 0, c: C.ink });
    s += F.path('M30 42 C30 20 154 20 154 42', { c: C.or, w: 1.4 }) + T(92, 16, 'NH₄⁺ / NH₃: one H⁺ apart', { s: 9.5, c: C.or });
    s += F.path('M86 76 C86 98 210 98 210 76', { c: C.teal, w: 1.4 }) + T(148, 104, 'H₂O / OH⁻', { s: 9.5, c: C.teal });
    return F.svg(240, 112, s, 'NH3 plus H2O in equilibrium with NH4+ plus OH-: NH4+ and NH3 form one conjugate pair, H2O and OH- the other; each pair differs by one proton');
  }
  function figDilute() {
    var bx = 36, by = 12, bw = 170, bh = 92;
    function X(c) { return bx + c / 0.1 * bw; }
    function Y(a) { return by + bh - a / 8 * bh; }
    function al(c) { return Math.sqrt(1.8e-5 / c) * 100; }
    var s = F.plot(al, { x: [0.004, 0.1], y: [0, 8], bx: X(0.004), by: by, bw: X(0.1) - X(0.004), bh: bh, c: C.or, w: 2.2 });
    s += F.dot(X(0.01), Y(al(0.01)), C.navy, 3) + T(X(0.01) + 8, Y(al(0.01)) - 6, '0.01 M: 4.24%', { a: 'start', s: 9.5 });
    s += F.dot(X(0.1), Y(al(0.1)), C.navy, 3) + T(X(0.1), Y(al(0.1)) - 10, '0.1 M: 1.34%', { a: 'end', s: 9.5 });
    s += T(X(0.1), 118, '0.1', { s: 9, b: 0, c: C.mut }) + T(X(0.05), 118, '0.05', { s: 9, b: 0, c: C.mut }) + T(bx - 4, Y(8) + 4, '8%', { a: 'end', s: 9, b: 0, c: C.mut });
    return F.axes({ w: 222, h: 136, ox: bx, oy: by + bh, x: '', y: 'α', label: 'degree of ionisation of acetic acid against concentration, drawn to scale from alpha equals the root of Ka over C: 1.34 percent at 0.1 M and 4.24 percent at 0.01 M', extra: s });
  }
  function figCommon() {
    var h1 = 80, h2 = 80 * 0.018 / 1.34, s = '';
    s += F.rect(44, 100 - h1, 40, h1, { fill: C.or, c: 'none', w: 0 }) + T(64, 100 - h1 - 6, '1.34%', { s: 10.5, c: C.or });
    s += F.rect(130, 100 - h2, 40, h2, { fill: C.navy, c: 'none', w: 0 }) + T(150, 100 - h2 - 6, '0.018%', { s: 10.5 });
    s += F.line(26, 100, 190, 100, { c: C.mut, w: 1.2 }) + T(64, 112, 'acid alone', { s: 9.5, b: 0, c: C.ink }) + T(150, 112, '+ 0.1 M salt', { s: 9.5, b: 0, c: C.ink });
    s += T(150, 40, 'about 75 times', { s: 9.5, b: 0, c: C.mut }) + T(150, 52, 'smaller', { s: 9.5, b: 0, c: C.mut });
    return F.svg(206, 120, s, 'degree of ionisation of 0.1 M acetic acid drawn to scale: 1.34 percent alone, 0.018 percent with 0.1 M sodium acetate, about 75 times smaller');
  }
  function figBuffer() {
    var bx = 40, by = 14, bw = 150, bh = 88;
    function X(r) { return bx + (r + 1) / 2 * bw; }
    function Y(p) { return by + bh - (p - 3.5) / 2.5 * bh; }
    var s = F.line(X(-1), Y(3.74), X(1), Y(5.74), { c: C.or, w: 2.2 }) + F.dot(X(0), Y(4.74), C.navy, 3) + F.line(bx, Y(4.74), X(0), Y(4.74), { c: C.mut, w: 0.8, dash: 1 }) +
      F.line(X(0), Y(4.74), X(0), by + bh, { c: C.mut, w: 0.8, dash: 1 });
    s += T(X(0) + 8, Y(4.74) + 12, 'pH = pKa', { a: 'start', s: 9.5 }) + T(bx - 4, Y(4.74) + 4, '4.74', { a: 'end', s: 9, b: 0, c: C.mut }) +
      T(X(1) - 2, Y(5.74) - 6, '5.74', { a: 'end', s: 9, b: 0, c: C.mut }) + T(bx - 4, Y(3.74) + 4, '3.74', { a: 'end', s: 9, b: 0, c: C.mut });
    s += T(X(-1), 114, '0.1', { s: 9, b: 0, c: C.mut }) + T(X(0), 114, '1', { s: 9, b: 0, c: C.mut }) + T(X(1), 114, '10', { s: 9, b: 0, c: C.mut }) + T(X(0), 128, '[salt]/[acid], log scale', { s: 10, b: 0, c: C.mut });
    return F.axes({ w: 206, h: 136, ox: bx, oy: by + bh, x: '', y: 'pH', label: 'Henderson-Hasselbalch line for an acetate buffer drawn to scale: pH 3.74 at salt to acid ratio 0.1, 4.74 at ratio 1 and 5.74 at ratio 10', extra: s });
  }
  function figKsp() {
    var s = F.grid(8, 8, [64, 108, 52], 20, [['type', 'example', 'Ksp'], ['AB', 'AgCl', 's²'], ['AB₂, A₂B', 'PbI₂, Ag₂CrO₄', '4s³'], ['AB₃', 'Al(OH)₃', '27s⁴'], ['A₃B₂', 'Ca₃(PO₄)₂', '108s⁵']], { s: 10 });
    return F.svg(240, 116, s, 'solubility product in terms of molar solubility s: AB gives s squared, AB2 or A2B gives 4 s cubed, AB3 gives 27 s to the fourth, A3B2 gives 108 s to the fifth');
  }

  window.SX = {
    studio: 'tnchemistry12', id: 'u8',
    map: {
      title: 'Ionic Equilibrium',
      theme: 'Every weak electrolyte obeys one equilibrium constant',
      big: 'Acids and bases are defined three ways, and conjugate pairs link them. Water self-ionises, which fixes the pH scale. A weak acid follows Ostwald’s dilution law; a common ion holds it back, which is how buffers and the solubility product rules work. Salt hydrolysis is the same equilibrium run by the ion from the weak parent.',
      hub: { name: 'The pH scale', fig: figScale(),
        f: ['$K_w = [H_3O^+][OH^-] = 1\\times10^{-14}$ (25 °C)', '$pH = -\\log[H_3O^+]$', '$\\alpha = \\sqrt{\\frac{K_a}{C}}$; $[H^+] = \\sqrt{K_aC}$', '$pH = pK_a + \\log\\frac{[salt]}{[acid]}$'] },
      nodes: [
        { name: 'Arrhenius, Lowry-Brønsted, Lewis', fig: figLewis(), key: 'H⁺ or OH⁻ in water; proton donor or acceptor; pair acceptor or donor', note: 'Arrhenius misses NH₃ as a base; Lowry-Brønsted misses BF₃ as an acid.' },
        { name: 'Conjugate pairs', fig: figPairs(), key: '$K_a \\times K_b = K_w$; $pK_a + pK_b = 14$', note: 'Amphiprotic: H₂O, HCO₃⁻, HSO₄⁻. A stronger acid has a weaker conjugate base.' },
        { name: 'Kw, pH and pOH', key: '$pH + pOH = 14$ at 25 °C', note: 'Kw rises with temperature. 10⁻⁸ M HCl: add water’s 10⁻⁷ M, so pH ≈ 6.96, never 8.' },
        { name: 'Ostwald’s dilution law', fig: figDilute(), key: '$K_a = \\frac{\\alpha^2C}{1 - \\alpha} \\approx \\alpha^2C$', note: 'Ten times more dilute: α rises √10 = 3.16 times.' },
        { name: 'Common ion effect', fig: figCommon(), key: '$[H^+] = K_a\\frac{C_a}{C_s}$', note: 'Group II: HCl lowers [S²⁻]. Group III: NH₄Cl lowers [OH⁻].' },
        { name: 'Buffers', fig: figBuffer(), key: 'CH₃COO⁻ + H₃O⁺ → CH₃COOH + H₂O; CH₃COOH + OH⁻ → CH₃COO⁻ + H₂O', note: 'Basic buffer NH₄OH + NH₄Cl: 0.1 M + 0.2 M gives pOH 5.04, pH 8.96. Blood: H₂CO₃/HCO₃⁻.' },
        { name: 'Salt hydrolysis', key: 'Weak base salt: $pH = 7 - \\frac{1}{2}pK_b - \\frac{1}{2}\\log C$', note: '0.1 M NH₄Cl: pH = 7 − 2.37 + 0.50 = 5.13. NaCl does not hydrolyse; CH₃COONH₄ gives pH 7.' },
        { name: 'Solubility product', fig: figKsp(), key: 'Ionic product Q &gt; $K_{sp}$: a precipitate forms', note: 'AgCl: s = 1.34 × 10⁻⁵ M in water, 1.8 × 10⁻⁹ M in 0.1 M NaCl. Ksp itself is unchanged.' }
      ],
      links: [[0, 1, 'proton transfer gives'], [1, 6, 'the conjugate ion reacts with water in'], [2, 6, 'Kw ÷ Ka or Kw ÷ Kb gives Kh in'], [3, 2, '[H⁺] = αC gives the pH in'], [3, 4, 'a common ion lowers α in'], [4, 5, 'a weak acid with its salt makes'], [4, 7, 'a common ion lowers s in']],
      flow: { title: 'Finding the pH of any solution', steps: ['Name the solute: strong, weak, buffer or salt', 'Strong acid or base: count the H⁺ or OH⁻ per formula unit', 'Weak acid: $[H^+] = \\sqrt{K_aC}$', 'Buffer: Henderson-Hasselbalch with the ratio of salt to acid', 'Salt: write the hydrolysis of the ion from the weak parent, then its pH formula', 'Give pH to two decimals and say acidic, basic or neutral'] },
      numbers: [['1 × 10⁻¹⁴', 'Kw at 25 °C'], ['1.8 × 10⁻⁵', 'Ka of acetic acid (pKa 4.74)'], ['4.74', 'pKb of NH₄OH as well'], ['3.16', 'rise in α for a tenfold dilution (√10)'], ['7.35 to 7.45', 'pH of blood'], ['108s⁵', 'Ksp of Ca₃(PO₄)₂']],
      connect: { before: ['Class 11: physical and chemical equilibrium', 'Unit 7: rate and equilibrium'], after: ['Unit 9: electrochemistry and conductance of electrolytes'] }
    }
  };
})();
