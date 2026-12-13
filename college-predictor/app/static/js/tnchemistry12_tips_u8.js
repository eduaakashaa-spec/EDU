/* Chemistry Studio (TN Class 12), Unit 8 Ionic Equilibrium: tips and tricks page (drawn by renderTips in tnchemistry12_core.js). */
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

  // about: the pH scale
  var aboutFig = (function () {
    var id = F.uid(), x0 = 12, w = 140, s = '<defs>' + F.lin(id, [[0, '#c23a3a'], [0.3, '#FF6B0A'], [0.45, '#d98a00'], [0.5, '#1a8f5a'], [0.7, '#0f8a8a'], [0.85, '#2f6fd6'], [1, '#6b4fd6']]) + '</defs>';
    s += F.rect(x0, 34, w, 18, { fill: 'url(#' + id + ')', c: C.ink, w: 1, r: 4 });
    [0, 7, 14].forEach(function (v) { var x = x0 + v * w / 14; s += F.line(x, 30, x, 34, { c: C.ink, w: 1.2 }) + T(x, 22, String(v), { s: 10.5, b: 1, c: C.ink }); });
    [[1, '0.1 M HCl', 'start', 70], [7.4, 'blood 7.4', 'middle', 82], [13, '0.1 M NaOH', 'end', 70]].forEach(function (p) { var x = x0 + p[0] * w / 14; s += F.line(x, 52, x, 62, { c: C.ink, w: 1.2 }) + T(x + (p[2] === 'start' ? -4 : p[2] === 'end' ? 4 : 0), p[3], p[1], { s: 10, a: p[2], c: C.ink }); });
    s += T(x0 + 2.5 * w / 14, 100, 'acidic', { s: 10.5, b: 1, c: C.bad }) + T(x0 + w / 2, 100, 'neutral', { s: 10.5, b: 1, c: C.ok }) + T(x0 + 11.5 * w / 14, 100, 'basic', { s: 10.5, b: 1, c: C.vio });
    s += T(46, 9, 'pH at 25 °C', { s: 10, b: 1, c: C.ink });
    return F.svg(164, 108, s, 'the pH scale from 0 to 14: 0.1 M HCl at pH 1, blood at 7.4 and 0.1 M NaOH at 13');
  })();

  // example: 0.1 M acetic acid, only about 1 molecule in 75 ionised
  var exFig = (function () {
    var s = F.beakerFrag(24, 14, 84, 80, { level: 0.86 }), i, j;
    for (i = 0; i < 5; i++) for (j = 0; j < 6; j++) { if (!((i === 1 && j === 3) || (i === 3 && j === 1))) s += F.dot(34 + j * 13, 34 + i * 12, C.navy, 3); }
    s += F.dot(73, 46, C.or, 4) + F.dot(86, 46, C.ok, 4) + F.dot(47, 70, C.or, 4) + F.dot(60, 70, C.ok, 4);
    s += F.dot(118, 30, C.navy, 3) + T(124, 30, 'CH₃COOH', { s: 10, a: 'start', c: C.navy });
    s += F.dot(118, 48, C.or, 4) + T(124, 48, 'H⁺', { s: 10, a: 'start', c: C.or }) + F.dot(118, 66, C.ok, 4) + T(124, 66, 'CH₃COO⁻', { s: 10, a: 'start', c: C.ok });
    s += T(88, 110, 'α = 1.34%: mostly molecules', { s: 10, b: 1, c: C.ink });
    return F.svg(176, 118, s, 'in 0.1 M acetic acid most molecules stay un-ionised; only a few give H+ and acetate ions');
  })();

  // tip 1: pH for 1, 2, 3, 5 and 10 × 10⁻³ M
  var logFig = (function () {
    var v = [[1, '3.00', 72], [2, '2.70', 86], [3, '2.52', 72], [5, '2.30', 86], [10, '2.00', 72]], x0 = 14, w = 136, s = F.line(x0, 52, x0 + w, 52, { c: C.navy, w: 2 });
    v.forEach(function (p) {
      var x = x0 + Math.log(p[0]) / Math.LN10 * w;
      s += F.line(x, 46, x, 58, { c: C.navy, w: 1.6 }) + T(x, 36, String(p[0]), { s: 11, b: 1, c: C.navy }) + T(x, p[2], p[1], { s: 10.5, b: 1, c: C.or });
    });
    s += T(82, 14, '[H⁺] in units of 10⁻³ M', { s: 10, c: C.mut }) + T(82, 106, 'pH = 3 − log m', { s: 10.5, b: 1, c: C.ink });
    return F.svg(164, 114, s, 'hydrogen ion concentrations 1, 2, 3, 5 and 10 times 10 to the minus 3 have pH 3.00, 2.70, 2.52, 2.30 and 2.00');
  })();

  // tip 2: alpha rises on dilution
  var alphaFig = (function () {
    var oy = 106, X = function (c) { return 32 + c * 112; }, Y = function (c) { return oy - 74 * Math.sqrt(0.08 / c); }, s = '';
    s += fpath(function (x) { return Y((x - 32) / 112); }, X(0.08), X(1), { c: C.or, w: 2 });
    s += F.dot(X(0.1), Y(0.1), C.navy, 3.4) + F.dot(X(1), Y(1), C.navy, 3.4);
    s += T(X(0.1) + 8, Y(0.1) + 2, '0.01 M: 4.24%', { s: 10, a: 'start', b: 1, c: C.navy }) + T(X(1) - 2, Y(1) + 12, '0.1 M: 1.34%', { s: 10, a: 'end', b: 1, c: C.navy });
    return F.axes({ w: 160, h: 130, ox: 30, oy: oy, x: 'concentration', y: 'α', extra: s, label: 'degree of dissociation against concentration: a tenfold dilution raises alpha by the square root of 10' });
  })();

  // tip 3: pKa + pKb = 14
  var pkFig = (function () {
    var x0 = 12, w = 140, u = w / 14, s = '', rows = [['HF', 'F⁻', 3.17], ['CH₃COOH', 'CH₃COO⁻', 4.74]];
    rows.forEach(function (r, i) {
      var y = 22 + i * 40, xa = x0 + r[2] * u;
      s += F.rect(x0, y, r[2] * u, 20, { fill: C.or2, c: C.or, w: 1.2 }) + F.rect(xa, y, w - r[2] * u, 20, { fill: C.f2, c: C.navy, w: 1.2 });
      s += T(x0 + r[2] * u / 2, y + 10.5, String(r[2]), { s: 10, b: 1, c: C.or }) + T(xa + (w - r[2] * u) / 2, y + 10.5, (14 - r[2]).toFixed(2), { s: 10.5, b: 1, c: C.navy });
      s += T(x0, y - 7, r[0], { s: 10, a: 'start', b: 1, c: C.or }) + T(x0 + w, y - 7, r[1], { s: 10, a: 'end', b: 1, c: C.navy });
    });
    s += rt(82, 96, 'pK_a + pK_b = 14', { s: 11, b: 1, c: C.ink });
    return F.svg(164, 104, s, 'pKa and pKb add to 14: HF 3.17 and fluoride 10.83; acetic acid 4.74 and acetate 9.26');
  })();

  // tip 4: Henderson-Hasselbalch line
  var hhFig = (function () {
    var oy = 106, X = function (r) { return 91 + r * 36; }, Y = function (r) { return 62 - r * 26; }, s = '';
    s += F.line(X(0), 14, X(0), oy, { c: C.f3, w: 1, dash: 1 }) + F.line(32, Y(0), X(0), Y(0), { c: C.f3, w: 1, dash: 1 }) + F.line(32, Y(1), X(1), Y(1), { c: C.f3, w: 1, dash: 1 });
    s += F.line(X(-1.5), Y(-1.5), X(1.5), Y(1.5), { c: C.navy, w: 2 }) + F.dot(X(0), Y(0), C.or, 3.4) + F.dot(X(1), Y(1), C.or, 3.4);
    s += rt(X(0) + 6, Y(0) + 12, 'pK_a', { s: 10.5, a: 'start', b: 1, c: C.or }) + rt(X(1) - 6, Y(1) - 10, 'pK_a + 1', { s: 10.5, a: 'end', b: 1, c: C.or });
    s += T(X(0), oy + 8, '1 : 1', { s: 10, c: C.mut }) + T(X(1), oy + 8, '10 : 1', { s: 10, c: C.mut }) + T(X(-1), oy + 8, '1 : 10', { s: 10, c: C.mut });
    s += T(95, 126, 'salt : acid', { s: 10.5, c: C.mut });
    return F.axes({ w: 160, h: 134, ox: 30, oy: oy, x: ' ', y: 'pH', extra: s, label: 'buffer pH equals pKa at a 1 to 1 ratio and pKa plus 1 at a 10 to 1 ratio of salt to acid' });
  })();

  // tip 5: parent acid and base grid
  var saltFig = (function () {
    var cells = [['neutral', 'NaCl', C.ok, C.ok2], ['acidic', 'NH₄Cl', C.bad, '#fbe3e3'], ['basic', 'Na₂CO₃', C.vio, '#ebe5fb'], ['K_a vs K_b', 'CH₃COONH₄', C.amber, '#fbf0d9']], s = '', i, x, y, c;
    s += T(76, 12, 'strong base', { s: 10, b: 1, c: C.navy }) + T(142, 12, 'weak base', { s: 10, b: 1, c: C.navy });
    s += T(22, 40, 'strong', { s: 10, b: 1, c: C.navy }) + T(22, 52, 'acid', { s: 10, b: 1, c: C.navy }) + T(22, 82, 'weak', { s: 10, b: 1, c: C.navy }) + T(22, 94, 'acid', { s: 10, b: 1, c: C.navy });
    for (i = 0; i < 4; i++) {
      x = 44 + (i % 2) * 66; y = 22 + Math.floor(i / 2) * 42; c = cells[i];
      s += F.rect(x, y, 64, 40, { fill: c[3], c: c[2], w: 1.2, r: 5 }) + rt(x + 32, y + 14, c[0], { s: 10.5, b: 1, c: c[2] }) + T(x + 32, y + 29, c[1], { s: 10, c: C.ink });
    }
    return F.svg(178, 108, s, 'nature of a salt solution from its parent acid and base');
  })();

  // tip 6: Ag2CrO4 gives 2s silver ions and s chromate ions
  var kspFig = (function () {
    var s = F.rect(6, 30, 52, 30, { fill: '#e6e9f0', c: C.mut, w: 1.2, r: 4 }) + T(32, 45.5, 'Ag₂CrO₄', { s: 10.5, b: 1, c: C.ink }) + T(32, 72, 's dissolves', { s: 10, c: C.mut });
    s += F.arrow(62, 45, 76, 45, { c: C.ink, h: 6 });
    s += F.circ(90, 28, 8, { fill: C.or2, c: C.or, w: 1.2 }) + F.circ(108, 28, 8, { fill: C.or2, c: C.or, w: 1.2 }) + T(90, 28.5, '+', { s: 11, b: 1, c: C.or }) + T(108, 28.5, '+', { s: 11, b: 1, c: C.or });
    s += T(122, 28, '2s Ag⁺', { s: 10.5, b: 1, c: C.or, a: 'start' });
    s += F.circ(99, 62, 10, { fill: C.f2, c: C.navy, w: 1.2 }) + T(99, 62.5, '2−', { s: 10, b: 1, c: C.navy }) + T(122, 62, 's CrO₄²⁻', { s: 10.5, b: 1, c: C.navy, a: 'start' });
    s += rt(88, 96, 'K_{sp} = (2s)^2(s) = 4s^3', { s: 11, b: 1, c: C.ink });
    return F.svg(176, 106, s, 'silver chromate dissolving: s mol gives 2s silver ions and s chromate ions, so Ksp is 4s cubed');
  })();

  // tip 7: Q against Ksp
  var qFig = (function () {
    var s = F.line(10, 50, 85, 50, { c: C.teal, w: 4 }) + F.line(85, 50, 158, 50, { c: C.or, w: 4 });
    s += F.line(85, 40, 85, 60, { c: C.ink, w: 2 }) + rt(85, 30, 'K_{sp} = 1.2 × 10⁻⁵', { s: 10, b: 1, c: C.ink });
    s += rt(45, 72, 'Q < K_{sp}', { s: 10.5, b: 1, c: C.teal }) + T(45, 86, 'clear', { s: 10, c: C.teal });
    s += F.dot(140, 50, C.bad, 4.5) + T(140, 36, 'Q', { s: 10.5, b: 1, c: C.bad });
    s += T(124, 72, '3.84 × 10⁻⁴', { s: 10.5, b: 1, c: C.or }) + T(124, 86, 'precipitate', { s: 10, c: C.or });
    return F.svg(168, 96, s, 'the ionic product 3.84 times 10 to the minus 4 is larger than Ksp of lead chloride, so a precipitate forms');
  })();

  // types: three theories
  var tArr = (function () {
    var s = F.beakerFrag(18, 12, 60, 58, { level: 0.8 });
    s += T(36, 40, 'H⁺', { s: 11, b: 1, c: C.or }) + T(60, 58, 'Cl⁻', { s: 11, b: 1, c: C.navy }) + T(58, 32, 'H⁺', { s: 11, b: 1, c: C.or }) + T(34, 60, 'Cl⁻', { s: 11, b: 1, c: C.navy });
    s += T(100, 32, 'HCl', { s: 11, b: 1, c: C.ink, a: 'start' }) + T(100, 48, 'in water', { s: 10, c: C.mut, a: 'start' });
    return F.svg(150, 80, s, 'Arrhenius: an acid gives H+ ions in water');
  })();
  var tBron = (function () {
    var s = T(28, 50, 'HCl', { s: 12, b: 1, c: C.or }) + T(98, 50, 'H₂O', { s: 12, b: 1, c: C.navy });
    s += F.curly(30, 38, 94, 38, { bow: -18 }) + T(62, 18, 'H⁺', { s: 11, b: 1, c: C.or });
    s += T(28, 70, 'donor', { s: 10, c: C.or }) + T(98, 70, 'acceptor', { s: 10, c: C.navy });
    return F.svg(130, 80, s, 'Lowry-Brønsted: HCl donates a proton to water');
  })();
  var tLew = (function () {
    var s = T(26, 46, 'H₃N', { s: 12, b: 1, c: C.navy }) + F.dot(44, 42, C.ink, 1.8) + F.dot(44, 50, C.ink, 1.8) + F.arrow(50, 46, 82, 46, { c: C.or, h: 6, w: 1.8 }) + T(102, 46, 'BF₃', { s: 12, b: 1, c: C.or });
    s += T(26, 68, 'pair donor', { s: 10, c: C.navy }) + T(102, 68, 'acceptor', { s: 10, c: C.or });
    return F.svg(130, 80, s, 'Lewis: NH3 donates its lone pair to BF3');
  })();

  window.TC12_TIPS = {
    id: 'u8',
    title: 'Ionic Equilibrium',
    tagline: 'Write the equilibrium, then let the shortcut do the work',
    about: { text: 'This unit follows ions in water: what makes an acid or a base (Arrhenius, Lowry-Brønsted, Lewis), how strong it is (Kₐ, K<sub>b</sub>), the pH scale, weak acids and Ostwald’s dilution law, the common ion effect, buffers, salt hydrolysis and the solubility product. Almost every sum is an equilibrium constant plus a logarithm.', fig: aboutFig },
    example: { text: 'pH of 0.1 M acetic acid (Kₐ = 1.8 × 10⁻⁵): $[H^+] = \\sqrt{K_aC} = \\sqrt{1.8\\times10^{-6}} = 1.34\\times10^{-3}$ M, so pH = 3 − 0.127 = 2.87. Only 1.34% of the molecules are ionised.', fig: exFig },
    remember: ['$pH = -\\log[H_3O^+]$ and $pH + pOH = 14$ at 25 °C', '$K_aK_b = K_w$ for a conjugate acid-base pair', 'Acidic buffer: $pH = pK_a + \\log\\frac{[salt]}{[acid]}$', 'A precipitate forms when the ionic product is greater than K<sub>sp</sub>'],
    tips: [
      { icon: 'bolt', title: 'pH without a calculator', how: 'Write [H⁺] as m × 10⁻ⁿ M; then pH = n − log m. Keep log 2 = 0.301, log 3 = 0.477 and log 5 = 0.699 ready, and count the H⁺ or OH⁻ each formula unit gives.', fig: logFig,
        ex: ['[H⁺] = 5 × 10⁻³ M: pH = 3 − 0.699 = 2.30', '0.005 M H₂SO₄: [H⁺] = 2 × 0.005 = 10⁻² M, pH = 2', '1.5 × 10⁻³ M Ba(OH)₂: [OH⁻] = 3 × 10⁻³ M, pOH = 2.52, pH = 11.48'] },
      { icon: 'drop', title: 'Weak acids: one line, and dilution', how: 'From Ostwald’s law, [H⁺] = √(KₐC), so pH = ½pKₐ − ½log C. Since α = √(Kₐ/C), a tenfold dilution raises α by √10 = 3.16 times.', fig: alphaFig,
        ex: ['0.1 M CH₃COOH, pKₐ = 4.74: pH = ½(4.74) − ½(−1) = 2.37 + 0.50 = 2.87', 'α at 0.1 M = 1.34%; at 0.01 M, $\\alpha = \\sqrt{\\frac{1.8\\times10^{-5}}{0.01}} = 4.24\\%$', 'Check: 4.24 ÷ 1.34 = 3.16 = √10'] },
      { icon: 'swap', col: 'teal', title: 'Conjugate pairs: pKₐ + pK_b = 14', how: 'For an acid and its conjugate base, Kₐ × K<sub>b</sub> = K<sub>w</sub>. A strong acid has a very weak conjugate base; the weaker the acid, the stronger its conjugate base.', fig: pkFig,
        ex: ['K<sub>b</sub> of CH₃COO⁻ = $\\frac{1\\times10^{-14}}{1.8\\times10^{-5}} = 5.56\\times10^{-10}$', 'pK<sub>b</sub> of CH₃COO⁻ = 14 − 4.74 = 9.26', 'HF (Kₐ 6.8 × 10⁻⁴) is stronger than CH₃COOH, so F⁻ is a weaker base than CH₃COO⁻'] },
      { icon: 'scale', title: 'Buffers: read the ratio', how: 'pH = pKₐ + log([salt]/[acid]). Equal amounts give pH = pKₐ, and each tenfold rise in the ratio adds 1. Acid and salt share one volume, so moles can replace concentrations.', fig: hhFig,
        ex: ['6 g CH₃COOH (0.1 mol) + 8.2 g CH₃COONa (0.1 mol) in 500 mL: pH = 4.74 + log 1 = 4.74', '0.20 M salt and 0.18 M acid: pH = 4.74 + log 1.11 = 4.79', '0.1 M NH₄OH + 0.2 M NH₄Cl: pOH = 4.74 + 0.30 = 5.04, pH = 8.96'] },
      { icon: 'flask', title: 'Acidic, basic or neutral salt in three seconds', how: 'Split the salt into its parent acid and parent base. The stronger parent decides: strong acid gives acidic, strong base gives basic. If both are weak, compare Kₐ with K<sub>b</sub>.', fig: saltFig,
        ex: ['Na₂CO₃: H₂CO₃ (weak) + NaOH (strong): basic', 'NH₄Cl: HCl (strong) + NH₄OH (weak): acidic', 'CH₃COONH₄: Kₐ = K<sub>b</sub> = 1.8 × 10⁻⁵: neutral, pH 7'] },
      { icon: 'layers', title: 'K_sp: put the coefficient inside the bracket', how: 'Write the dissolution equation first. For XₘYₙ, [Xⁿ⁺] = ms and [Yᵐ⁻] = ns, so K<sub>sp</sub> = (ms)ᵐ(ns)ⁿ = mᵐnⁿsᵐ⁺ⁿ.', fig: kspFig,
        ex: ['Ag₂CrO₄ ⇌ 2Ag⁺ + CrO₄²⁻: K<sub>sp</sub> = (2s)²(s) = 4s³', 'PbI₂, K<sub>sp</sub> = 3.2 × 10⁻⁸ = 4s³: s³ = 8 × 10⁻⁹, s = 2 × 10⁻³ M', 'Ca₃(PO₄)₂: (3s)³(2s)² = 108s⁵'] },
      { icon: 'search', col: 'or', title: 'Will it precipitate? Dilute first', how: 'After mixing, each ion spreads through the total volume. Find the new concentrations, build the ionic product with the same powers as K<sub>sp</sub>, and compare.', fig: qFig,
        ex: ['0.150 L of 0.10 M Pb(NO₃)₂ + 0.100 L of 0.20 M NaCl: total 0.250 L', '[Pb²⁺] = 0.015 ÷ 0.250 = 0.060 M; [Cl⁻] = 0.020 ÷ 0.250 = 0.080 M', 'Q = 0.060 × (0.080)² = 3.84 × 10⁻⁴, greater than 1.2 × 10⁻⁵: PbCl₂ precipitates'] }
    ],
    types: { title: 'Three ideas of acids and bases', items: [
      { name: 'Arrhenius', note: 'acid gives H⁺, base gives OH⁻ in water', fig: tArr },
      { name: 'Lowry-Brønsted', note: 'acid donates a proton, base accepts it', fig: tBron },
      { name: 'Lewis', note: 'acid accepts an electron pair, base donates it', fig: tLew }
    ] },
    checklist: ['Learn the three definitions of acids and bases with one example each', 'Practise pH sums using log 2, log 3 and log 5', 'Write the derivation of Ostwald’s dilution law once more', 'Know the hydrolysis formulas for the three kinds of salt', 'Write K<sub>sp</sub> in terms of s for AB, AB₂, A₂B, AB₃ and A₃B₂', 'In mixing problems, find the concentrations in the total volume first'],
    motto: 'Write the <b>equilibrium</b> first; the numbers follow'
  };
})();
