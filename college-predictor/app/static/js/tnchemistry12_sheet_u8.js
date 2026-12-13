/* Chemistry Studio (TN Class 12), Unit 8 Ionic Equilibrium: quick-reference sheet (drawn by renderInfo in tnchemistry12_core.js). */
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

  // 1. Lewis adduct H3N→BF3
  var lewisFig = (function () {
    var N = [44, 54], B = [112, 54], s = '';
    [[20, 34], [20, 74], [44, 84]].forEach(function (h) { s += F.bond(N[0], N[1], h[0], h[1], 1, { g1: 8, g2: 6 }) + T(h[0] - (h[0] < N[0] ? 4 : 0), h[1] + (h[1] > 80 ? 4 : 0), 'H', { s: 11, b: 1, c: C.ink }); });
    [[136, 34], [136, 74], [112, 84]].forEach(function (f) { s += F.bond(B[0], B[1], f[0], f[1], 1, { g1: 8, g2: 7 }) + T(f[0] + (f[0] > B[0] ? 4 : 0), f[1] + (f[1] > 80 ? 4 : 0), 'F', { s: 11, b: 1, c: C.ink }); });
    s += F.arrow(54, 54, 101, 54, { c: C.or, h: 7, w: 2 }) + T(78, 43, 'lone pair', { s: 10, b: 1, c: C.or });
    s += F.atom(N[0], N[1], 'N', { r: 8 }) + F.atom(B[0], B[1], 'B', { r: 8 });
    s += T(40, 108, 'Lewis base', { s: 10.5, b: 1, c: C.navy }) + T(118, 108, 'Lewis acid', { s: 10.5, b: 1, c: C.or });
    return F.svg(160, 118, s, 'ammonia donates its lone pair to boron trifluoride: NH3 is the Lewis base, BF3 the Lewis acid');
  })();

  // 2. conjugate pairs in HCl + H2O → H3O+ + Cl−
  var conjFig = (function () {
    var y = 56, s = '';
    s += T(18, y, 'HCl', { s: 12, b: 1, c: C.or }) + T(38, y, '+', { s: 12 }) + T(60, y, 'H₂O', { s: 12, b: 1, c: C.navy });
    s += F.arrow(78, y, 98, y, { c: C.ink, h: 6 }) + T(118, y, 'H₃O⁺', { s: 12, b: 1, c: C.navy }) + T(139, y, '+', { s: 12 }) + T(156, y, 'Cl⁻', { s: 12, b: 1, c: C.or });
    s += F.path('M18 45 V32 H156 V45', { c: C.or, w: 1.4 }) + T(87, 23, 'conjugate pair (acid₁, base₁)', { s: 10, c: C.or });
    s += F.path('M60 67 V82 H118 V67', { c: C.navy, w: 1.4 }) + T(89, 94, 'conjugate pair', { s: 10, c: C.navy });
    s += T(89, 106, '(base₂, acid₂)', { s: 10, c: C.navy });
    return F.svg(170, 112, s, 'in HCl + H2O → H3O+ + Cl−, HCl and Cl− form one conjugate pair, H2O and H3O+ the other');
  })();

  // 3. pKa + pKb = 14 for acetic acid and acetate
  var pkFig = (function () {
    var x0 = 12, w = 140, u = w / 14, xa = x0 + 4.74 * u, s = '';
    s += F.rect(x0, 34, 4.74 * u, 22, { fill: C.or2, c: C.or, w: 1.3 }) + F.rect(xa, 34, w - 4.74 * u, 22, { fill: C.f2, c: C.navy, w: 1.3 });
    s += rt(x0 + 2.37 * u, 45.5, 'pK_a 4.74', { s: 10, b: 1, c: C.or }) + rt(xa + (w - 4.74 * u) / 2, 45.5, 'pK_b 9.26', { s: 10.5, b: 1, c: C.navy });
    s += T(x0, 26, '0', { s: 10, c: C.mut }) + T(x0 + w, 26, '14', { s: 10, c: C.mut });
    s += T(x0 + 2.37 * u, 70, 'CH₃COOH', { s: 10, b: 1, c: C.or }) + T(xa + (w - 4.74 * u) / 2, 70, 'CH₃COO⁻', { s: 10, b: 1, c: C.navy });
    s += rt(82, 92, 'pK_a + pK_b = 14', { s: 11, b: 1, c: C.ink });
    return F.svg(164, 102, s, 'for acetic acid and the acetate ion pKa plus pKb equals 14');
  })();

  // 4. pH scale with pOH under it
  var phFig = (function () {
    var id = F.uid(), x0 = 42, w = 114, s = '<defs>' + F.lin(id, [[0, '#c23a3a'], [0.3, '#FF6B0A'], [0.45, '#d98a00'], [0.5, '#1a8f5a'], [0.7, '#0f8a8a'], [0.85, '#2f6fd6'], [1, '#6b4fd6']]) + '</defs>';
    s += F.rect(x0, 26, w, 18, { fill: 'url(#' + id + ')', c: C.ink, w: 1, r: 4 });
    [0, 7, 14].forEach(function (v) { var x = x0 + v * w / 14; s += F.line(x, 22, x, 26, { c: C.ink, w: 1.2 }) + F.line(x, 44, x, 48, { c: C.ink, w: 1.2 }) + T(x, 14, String(v), { s: 10.5, b: 1, c: C.ink }) + T(x, 57, String(14 - v), { s: 10.5, c: C.mut }); });
    s += T(2, 14, 'pH', { s: 10.5, a: 'start', c: C.ink, b: 1 }) + T(2, 57, 'pOH', { s: 10.5, a: 'start', c: C.mut, b: 1 });
    s += T(x0 + 2.5 * w / 14, 76, 'acidic', { s: 10.5, b: 1, c: C.bad }) + T(x0 + w / 2, 76, 'neutral', { s: 10.5, b: 1, c: C.ok }) + T(x0 + 11.5 * w / 14, 76, 'basic', { s: 10.5, b: 1, c: C.vio });
    s += T(90, 98, 'pH + pOH = 14 (25 °C)', { s: 10.5, b: 1, c: C.navy });
    return F.svg(164, 106, s, 'the pH scale from 0 to 14 with the pOH scale running the other way');
  })();

  // 5. Ostwald: alpha rises as C falls
  var alphaFig = (function () {
    var oy = 106, X = function (c) { return 32 + c * 112; }, s = '';
    s += fpath(function (x) { var c = (x - 32) / 112; return oy - 74 * Math.sqrt(0.08 / c); }, X(0.08), X(1), { c: C.or, w: 2 });
    s += rt(90, 40, 'α = √(K_a/C)', { s: 11, b: 1, c: C.or, a: 'start' }) + T(90, 56, 'dilute: α rises', { s: 10, c: C.mut, a: 'start' });
    return F.axes({ w: 160, h: 130, ox: 30, oy: oy, x: 'concentration C', y: 'α', extra: s, label: 'degree of dissociation of a weak acid against concentration: alpha rises as the solution is diluted' });
  })();

  // 6. common ion pushes the equilibrium back
  var commonFig = (function () {
    var s = T(28, 26, 'HA', { s: 12, b: 1, c: C.navy }) + F.arrow(46, 26, 76, 26, { c: C.ink, eq: 1, h: 6 }) + T(98, 26, 'H⁺ +', { s: 12, b: 1, c: C.navy }) + T(128, 26, 'A⁻', { s: 12, b: 1, c: C.or });
    s += T(108, 92, 'NaA → Na⁺ + A⁻', { s: 11, b: 1, c: C.or }) + F.arrow(128, 80, 128, 39, { c: C.or, h: 6, w: 1.6 }) + T(134, 60, 'extra A⁻', { s: 10, a: 'start', c: C.or });
    s += F.arrow(86, 52, 36, 52, { c: C.bad, h: 7, w: 2.2 }) + T(60, 64, 'shifts back', { s: 10, b: 1, c: C.bad });
    s += T(84, 112, 'HA ionises less', { s: 10.5, b: 1, c: C.ink });
    return F.svg(176, 120, s, 'common ion effect: A− from the salt NaA pushes the ionisation of the weak acid HA back');
  })();

  // 7. buffer against water: pH change as base is added
  var bufFig = (function () {
    var oy = 106, P = function (pH) { return oy - pH * 6.2; }, s = '';
    s += fpath(function (x) { return P(7 + 5 * (1 - Math.exp(-(x - 32) / 7))); }, 32, 146, { c: C.bad, w: 2 });
    s += fpath(function (x) { return P(4.74 + 0.012 * (x - 32)); }, 32, 146, { c: C.ok, w: 2.2 });
    s += T(146, 22, 'water', { s: 10.5, b: 1, c: C.bad, a: 'end' }) + T(146, 57, 'buffer', { s: 10.5, b: 1, c: C.ok, a: 'end' });
    s += rt(36, P(4.74) + 10, 'starts at pK_a 4.74', { s: 10, a: 'start', c: C.mut });
    return F.axes({ w: 160, h: 130, ox: 30, oy: oy, x: 'base added', y: 'pH', extra: s, label: 'adding base: the pH of water jumps, the pH of an acetate buffer hardly moves' });
  })();

  // 8. Henderson-Hasselbalch: pH against log ratio, slope 1, through pKa
  var hhFig = (function () {
    var oy = 106, X = function (r) { return 91 + r * 36; }, Y = function (r) { return 62 - r * 26; }, s = '';
    s += F.rect(X(-1), 10, X(1) - X(-1), oy - 10, { fill: C.ok2, c: 'none', w: 0 }) + T(X(0), 16, 'buffer range', { s: 10, b: 1, c: C.ok });
    s += F.line(X(0), 22, X(0), oy, { c: C.f3, w: 1, dash: 1 }) + F.line(32, Y(0), X(0), Y(0), { c: C.f3, w: 1, dash: 1 });
    s += F.line(X(-1.5), Y(-1.5), X(1.5), Y(1.5), { c: C.navy, w: 2 }) + F.dot(X(0), Y(0), C.or, 3.4);
    s += rt(X(0) + 6, Y(0) + 12, 'pH = pK_a', { s: 10.5, a: 'start', b: 1, c: C.or });
    s += T(X(-1), oy + 8, '−1', { s: 10, c: C.mut }) + T(X(0), oy + 8, '0', { s: 10, c: C.mut }) + T(X(1), oy + 8, '+1', { s: 10, c: C.mut });
    s += T(95, 126, 'log([salt]/[acid])', { s: 10.5, c: C.mut });
    return F.axes({ w: 160, h: 134, ox: 30, oy: oy, x: ' ', y: 'pH', extra: s, label: 'pH rises by one unit for each tenfold rise in the salt to acid ratio; at equal amounts pH equals pKa' });
  })();

  // 9. nature of salt solutions: parent acid × parent base
  var saltFig = (function () {
    var cells = [['neutral', 'NaCl', C.ok, C.ok2], ['acidic', 'NH₄Cl', C.bad, '#fbe3e3'], ['basic', 'CH₃COONa', C.vio, '#ebe5fb'], ['K_a vs K_b', 'CH₃COONH₄', C.amber, '#fbf0d9']], s = '', i, x, y, c;
    s += T(76, 12, 'strong base', { s: 10, b: 1, c: C.navy }) + T(142, 12, 'weak base', { s: 10, b: 1, c: C.navy });
    s += T(22, 40, 'strong', { s: 10, b: 1, c: C.navy }) + T(22, 52, 'acid', { s: 10, b: 1, c: C.navy }) + T(22, 82, 'weak', { s: 10, b: 1, c: C.navy }) + T(22, 94, 'acid', { s: 10, b: 1, c: C.navy });
    for (i = 0; i < 4; i++) {
      x = 44 + (i % 2) * 66; y = 22 + Math.floor(i / 2) * 42; c = cells[i];
      s += F.rect(x, y, 64, 40, { fill: c[3], c: c[2], w: 1.2, r: 5 }) + rt(x + 32, y + 14, c[0], { s: 10.5, b: 1, c: c[2] }) + T(x + 32, y + 29, c[1], { s: 10, c: C.ink });
    }
    return F.svg(178, 108, s, 'nature of a salt solution from its parent acid and base: strong and strong neutral, strong acid and weak base acidic, weak acid and strong base basic, both weak depends on Ka and Kb');
  })();

  // 11. saturated solution: solid in equilibrium with its ions
  var kspFig = (function () {
    var s = T(46, 11, 'AgCl(s)', { s: 11, b: 1, c: C.navy }) + F.arrow(70, 11, 92, 11, { c: C.ink, eq: 1, h: 5 }) + T(120, 11, 'Ag⁺ + Cl⁻', { s: 11, b: 1, c: C.navy });
    s += F.beakerFrag(40, 24, 80, 80, { level: 0.82 });
    s += F.path('M44 104 Q52 90 64 94 Q74 86 84 93 Q96 87 104 94 Q112 92 116 104 Z', { fill: '#c9ced8', c: C.mut, w: 1.2 });
    [[54, 46, 1], [76, 40, 0], [98, 50, 1], [62, 66, 0], [88, 70, 1], [108, 72, 0], [70, 82, 1], [52, 82, 0]].forEach(function (p) {
      s += F.circ(p[0], p[1], 5.5, { fill: p[2] ? C.or2 : C.f2, c: p[2] ? C.or : C.navy, w: 1 }) + T(p[0], p[1] + 0.5, p[2] ? '+' : '−', { s: 10, b: 1, c: p[2] ? C.or : C.navy });
    });
    s += T(80, 116, 'undissolved solid', { s: 10, c: C.mut });
    return F.svg(160, 124, s, 'saturated solution of silver chloride: undissolved solid in equilibrium with Ag+ and Cl− ions');
  })();

  // 12. ionic product against Ksp
  var qFig = (function () {
    var s = F.line(10, 50, 85, 50, { c: C.teal, w: 4 }) + F.line(85, 50, 158, 50, { c: C.or, w: 4 });
    s += F.line(85, 40, 85, 60, { c: C.ink, w: 2 }) + rt(85, 30, 'Q = K_{sp}', { s: 10.5, b: 1, c: C.ink }) + T(85, 16, 'saturated', { s: 10, c: C.mut });
    s += rt(45, 72, 'Q < K_{sp}', { s: 10.5, b: 1, c: C.teal }) + T(45, 86, 'no precipitate', { s: 10, c: C.teal });
    s += rt(124, 72, 'Q > K_{sp}', { s: 10.5, b: 1, c: C.or }) + T(124, 86, 'precipitate', { s: 10, c: C.or });
    return F.svg(168, 96, s, 'compare the ionic product Q with Ksp: below, no precipitate; equal, saturated; above, a precipitate forms');
  })();

  window.TC12_SHEET = {
    id: 'u8',
    title: 'Ionic Equilibrium',
    sub: 'Acid-base theories, Kₐ and K<sub>b</sub>, K<sub>w</sub> and pH, Ostwald’s dilution law, the common ion effect, buffers, salt hydrolysis and the solubility product, on one page.',
    parts: [
      { name: 'Acids, bases and pH', panels: [
        { name: 'Three ideas of acids and bases', fig: lewisFig,
          f: ['Arrhenius: HCl → H⁺ + Cl⁻ and NaOH → Na⁺ + OH⁻ (in water)', 'Lowry-Brønsted: HCl + H₂O → H₃O⁺ + Cl⁻ (proton donor, proton acceptor)', 'Lewis: BF₃ + NH₃ → H₃N→BF₃ (pair acceptor, pair donor)'],
          pts: ['Arrhenius cannot explain NH₃ as a base; Lowry-Brønsted cannot explain BF₃ as an acid.', 'Lewis acids: BF₃, AlCl₃, Fe³⁺, CO₂. Lewis bases: NH₃, H₂O, F⁻, CN⁻.', 'In H₃N→BF₃, boron changes from sp² (planar) to sp³ (tetrahedral).'] },
        { name: 'Conjugate acid-base pairs', fig: conjFig,
          f: ['acid₁ + base₂ ⇌ acid₂ + base₁', 'NH₃ + H₂O ⇌ NH₄⁺ + OH⁻: pairs NH₄⁺/NH₃ and H₂O/OH⁻', 'HCO₃⁻ + H₂O ⇌ CO₃²⁻ + H₃O⁺ and HCO₃⁻ + H₂O ⇌ H₂CO₃ + OH⁻'],
          pts: ['A conjugate pair differs by one H⁺.', 'Amphiprotic: H₂O, HCO₃⁻, HSO₄⁻, H₂PO₄⁻ can give or take a proton.', 'The stronger the acid, the weaker its conjugate base.'] },
        { name: 'Strength: Kₐ, K_b and pKₐ', fig: pkFig,
          f: ['$K_a = \\frac{[H_3O^+][A^-]}{[HA]}$; $K_b = \\frac{[BH^+][OH^-]}{[B]}$', '$K_a \\times K_b = K_w$, so $pK_a + pK_b = 14$', 'Acetic acid: Kₐ = 1.8 × 10⁻⁵, pKₐ = 4.74'],
          pts: ['Larger Kₐ (smaller pKₐ) means a stronger acid.', 'Strong acids ionise fully: HCl, HBr, HI, HNO₃, HClO₄, H₂SO₄ (first step).'] },
        { name: 'K_w, pH and pOH', fig: phFig,
          f: ['H₂O + H₂O ⇌ H₃O⁺ + OH⁻', '$K_w = [H_3O^+][OH^-] = 1\\times10^{-14}$ at 25 °C', '$pH = -\\log[H_3O^+]$; $pOH = -\\log[OH^-]$; $pH + pOH = 14$'],
          pts: ['Self-ionisation of water is endothermic, so K<sub>w</sub> rises with temperature.', 'Neutral means [H₃O⁺] = [OH⁻]; that is pH 7 only at 25 °C.', '10⁻⁷ M HCl: [H₃O⁺] = 2 × 10⁻⁷ M, pH = 6.70 (water’s own ions count).'] },
        { name: 'Ostwald’s dilution law', fig: alphaFig,
          f: ['$K_a = \\frac{\\alpha^2C}{1 - \\alpha} \\approx \\alpha^2C$', '$\\alpha = \\sqrt{\\frac{K_a}{C}}$; $[H^+] = \\sqrt{K_aC}$', '$pH = \\frac{1}{2}pK_a - \\frac{1}{2}\\log C$'],
          pts: ['α of a weak electrolyte rises on dilution.', '0.1 M acetic acid: [H⁺] = 1.34 × 10⁻³ M, pH = 2.87, α = 1.34%.', 'Weak base: $[OH^-] = \\sqrt{K_bC}$.'] },
        { name: 'Common ion effect', fig: commonFig,
          f: ['CH₃COOH ⇌ CH₃COO⁻ + H⁺, held back by CH₃COONa → CH₃COO⁻ + Na⁺', 'With the salt: $[H^+] = K_a\\frac{C_a}{C_s}$'],
          pts: ['A strong electrolyte with a common ion suppresses the ionisation of a weak one.', 'Group II: HCl lowers [S²⁻] from H₂S. Group III: NH₄Cl lowers [OH⁻] from NH₄OH.'] }
      ] },
      { name: 'Buffers, hydrolysis and solubility', panels: [
        { name: 'Buffer action', fig: bufFig,
          f: ['Acid added: CH₃COO⁻ + H₃O⁺ → CH₃COOH + H₂O', 'Base added: CH₃COOH + OH⁻ → CH₃COO⁻ + H₂O', 'Buffer index: $\\beta = \\frac{dB}{d(pH)}$'],
          pts: ['Acidic buffer: weak acid + its salt (CH₃COOH + CH₃COONa). Basic buffer: NH₄OH + NH₄Cl.', 'Blood is buffered mainly by H₂CO₃/HCO₃⁻, pH 7.35 to 7.45.'] },
        { name: 'Henderson-Hasselbalch equation', fig: hhFig,
          f: ['$pH = pK_a + \\log\\frac{[salt]}{[acid]}$', '$pOH = pK_b + \\log\\frac{[salt]}{[base]}$; $pH = 14 - pOH$'],
          pts: ['[salt] = [acid] gives pH = pKₐ and the best buffer capacity.', 'A buffer works from about pKₐ − 1 to pKₐ + 1.', '0.1 M NH₄OH + 0.2 M NH₄Cl (pK<sub>b</sub> 4.74): pOH = 5.04, pH = 8.96.'] },
        { name: 'Salt hydrolysis', fig: saltFig,
          f: ['CH₃COO⁻ + H₂O ⇌ CH₃COOH + OH⁻ (basic)', 'NH₄⁺ + H₂O ⇌ NH₄OH + H⁺ (acidic)', 'CH₃COO⁻ + NH₄⁺ + H₂O ⇌ CH₃COOH + NH₄OH (both ions)'],
          pts: ['Only the ion from the weak parent reacts with water.', 'Salts of a strong acid and a strong base (NaCl, KNO₃) do not hydrolyse: pH 7.'] },
        { name: 'Hydrolysis constant and pH of salts', given: '25 °C',
          f: ['Weak acid + strong base: $K_h = \\frac{K_w}{K_a}$, $h = \\sqrt{\\frac{K_h}{C}}$, $pH = 7 + \\frac{1}{2}pK_a + \\frac{1}{2}\\log C$',
            'Strong acid + weak base: $K_h = \\frac{K_w}{K_b}$, $h = \\sqrt{\\frac{K_h}{C}}$, $pH = 7 - \\frac{1}{2}pK_b - \\frac{1}{2}\\log C$',
            'Weak acid + weak base: $K_h = \\frac{K_w}{K_aK_b}$, $h = \\sqrt{K_h}$, $pH = 7 + \\frac{1}{2}pK_a - \\frac{1}{2}pK_b$'],
          pts: ['0.1 M NH₄Cl (pK<sub>b</sub> 4.74): pH = 7 − 2.37 + 0.50 = 5.13.', 'For a salt of a weak acid and a weak base, h and pH do not depend on C.'] },
        { name: 'Solubility product', fig: kspFig,
          f: ['AgCl(s) ⇌ Ag⁺(aq) + Cl⁻(aq): $K_{sp} = [Ag^+][Cl^-] = s^2$', 'XₘYₙ: $K_{sp} = m^mn^ns^{m+n}$', 'PbI₂, Ag₂CrO₄: $4s^3$; Al(OH)₃: $27s^4$; Ca₃(PO₄)₂: $108s^5$'],
          pts: ['s (mol L⁻¹) = solubility (g L⁻¹) ÷ molar mass.', 'Hg₂Cl₂ gives Hg₂²⁺ + 2Cl⁻, so K<sub>sp</sub> = 4s³.', 'Only temperature changes K<sub>sp</sub>.'] },
        { name: 'Will it precipitate?', fig: qFig,
          f: ['Ionic product Q &gt; K<sub>sp</sub>: a precipitate forms', 'AB salt with a common ion of concentration c: $s = \\frac{K_{sp}}{c}$'],
          pts: ['First find each ion’s concentration in the total volume after mixing.', 'AgCl: s = 1.34 × 10⁻⁵ M in water but 1.8 × 10⁻⁹ M in 0.1 M NaCl.'] }
      ] }
    ],
    boxes: [
      { kind: 'key', title: 'Facts to know cold', items: ['K<sub>w</sub> = 1 × 10⁻¹⁴ at 25 °C, so pH + pOH = 14.', 'Kₐ × K<sub>b</sub> = K<sub>w</sub> for a conjugate pair.', 'log 2 = 0.301, log 3 = 0.477, log 5 = 0.699.', 'Acidic buffer CH₃COOH + CH₃COONa; basic buffer NH₄OH + NH₄Cl.', 'K<sub>sp</sub>: AB s²; AB₂ or A₂B 4s³; AB₃ 27s⁴; A₃B₂ 108s⁵.'] },
      { kind: 'trick', title: 'Tricks and shortcuts', items: ['[H⁺] = m × 10⁻ⁿ M gives pH = n − log m: 5 × 10⁻³ M gives 3 − 0.699 = 2.30.', 'Weak acid: pH = ½pKₐ − ½log C, no square root needed.', 'Salt type: name the parent acid and base; the stronger one decides.', 'Buffer: every tenfold change in [salt]/[acid] moves the pH by 1.'] },
      { kind: 'tip', title: 'Exam tips', items: ['Ostwald’s dilution law derivation is a common 5 mark answer: draw the α table.', 'Write the hydrolysis equation of the ion before the pH formula.', 'In K<sub>sp</sub> sums, write the dissolution equation and each ion in terms of s first.', 'Give pH to two decimal places and say acidic, basic or neutral.'] },
      { kind: 'mistake', title: 'Common mistakes', items: ['Writing K<sub>sp</sub> of Ag₂CrO₄ as 2s³; it is (2s)²s = 4s³.', 'Using the concentrations before mixing in the ionic product.', 'Giving the pH of 10⁻⁸ M HCl as 8: an acid solution cannot have pH above 7.', 'Saying a common ion lowers K<sub>sp</sub>: it lowers the solubility only.', 'Forgetting to double [OH⁻] for Ba(OH)₂ or [H⁺] for H₂SO₄.'] }
    ]
  };
})();
