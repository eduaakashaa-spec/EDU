/* Chemistry Studio (TN Class 12), Unit 9 Electro Chemistry: tips and tricks page (drawn by renderTips in tnchemistry12_core.js). */
(function () {
  var F = window.TC12_FIG, C = F.C;
  function n(v) { return Math.round(v * 10) / 10; }
  function T(x, y, t, o) { return F.lab(x, y, t, o); }
  function box(x, y, w, h, fill, c, r, wd) { return F.rect(x, y, w, h, { fill: fill || '#fff', c: c || C.navy, w: wd == null ? 1.2 : wd, r: r || 0 }); }
  function bubble(x, y, r) { return F.circ(x, y, r || 2.2, { c: C.blue, w: 1, fill: '#fff' }); }

  // a galvanic cell: o.l, o.r (electrode names), o.li, o.ri (ions), o.v (meter), o.lc, o.rc (electrode colours)
  function gcell(o) {
    var s = F.beakerFrag(8, 60, 62, 58, { level: 0.74 }) + F.beakerFrag(90, 60, 62, 58, { level: 0.74, fill: '#e3effd' });
    s += box(25, 40, 9, 66, o.lc, C.ink, 1) + box(126, 40, 9, 66, o.rc, C.ink, 1);
    s += F.path('M60 98 L60 56 Q60 46 70 46 L90 46 Q100 46 100 56 L100 98', { c: C.mut, w: 8 }) + F.path('M60 98 L60 56 Q60 46 70 46 L90 46 Q100 46 100 56 L100 98', { c: '#f3ead8', w: 5 });
    s += F.path('M29.5 40 L29.5 14 L68 14', { c: C.ink, w: 1.3 }) + F.path('M92 14 L130.5 14 L130.5 40', { c: C.ink, w: 1.3 });
    s += F.circ(80, 14, 12, { fill: '#fff', c: C.ink, w: 1.3 }) + T(80, 14.5, o.v, { s: 10, b: 1 });
    s += F.arrow(38, 23, 60, 23, { c: C.or, h: 5, w: 1.3 }) + T(49, 31, 'e⁻', { s: 10, b: 1, c: C.or });
    s += T(50, 108, o.li, { s: 10, b: 1, c: C.navy }) + T(110, 108, o.ri, { s: 10, b: 1, c: C.navy });
    s += T(39, 127, o.l, { s: 10, b: 1, c: C.navy }) + T(122, 127, o.r, { s: 10, b: 1, c: C.navy });
    return F.svg(160, 134, s, o.label);
  }

  // about: the two kinds of cell convert energy in opposite directions
  var aboutFig = (function () {
    var s = box(4, 40, 64, 36, C.f1, C.navy, 8) + T(36, 52, 'chemical', { s: 10.5, b: 1, c: C.navy }) + T(36, 65, 'energy', { s: 10.5, b: 1, c: C.navy });
    s += box(92, 40, 64, 36, C.or2, C.or, 8) + T(124, 52, 'electrical', { s: 10.5, b: 1, c: C.or }) + T(124, 65, 'energy', { s: 10.5, b: 1, c: C.or });
    s += F.curly(40, 36, 118, 36, { bow: -22, c: C.ok }) + T(80, 12, 'galvanic cell', { s: 10.5, b: 1, c: C.ok });
    s += F.curly(120, 80, 42, 80, { bow: -22, c: C.vio }) + T(80, 106, 'electrolytic cell', { s: 10.5, b: 1, c: C.vio });
    return F.svg(160, 114, s, 'a galvanic cell turns chemical energy into electrical energy; an electrolytic cell does the reverse');
  })();

  // example: copper and silver cell
  var exFig = gcell({ l: 'Cu anode (−)', r: 'Ag cathode (+)', li: 'Cu²⁺', ri: 'Ag⁺', v: 'V', lc: '#d9a066', rc: '#cfd4dc', label: 'copper and silver cell: copper is the anode, silver the cathode, emf 0.46 volt' });

  // tip 1: E° scale, right minus left
  var rml = (function () {
    var s = '', x = 60, y = function (E) { return 70 - E * 52; };
    s += F.line(x, 12, x, 118, { c: C.mut, w: 1.4 });
    [[0.34, 'Cu²⁺|Cu', '+0.34', C.or], [0, 'H⁺|H₂', '0.00', C.mut], [-0.74, 'Cr³⁺|Cr', '−0.74', C.navy]].forEach(function (r) {
      var yy = y(r[0]); s += F.line(x - 5, yy, x + 5, yy, { c: r[3], w: 2 }) + T(x - 9, yy, r[1], { s: 10, b: 1, c: r[3], a: 'end' }) + T(x + 9, yy, r[2], { s: 10, c: r[3], a: 'start' });
    });
    s += F.arrow(112, y(-0.74), 112, y(0.34) + 2, { c: C.or, both: 1, h: 5, w: 1.5 }) + T(120, 62, '1.08 V', { s: 11, b: 1, c: C.or, a: 'start' });
    s += T(x, 128, 'E° (V)', { s: 10, c: C.mut });
    return F.svg(160, 134, s, 'reduction potentials of copper and chromium on a scale; the gap between them, 1.08 volt, is the cell emf');
  })();

  // tip 2: unit conversions
  var units = (function () {
    var R = [['mol L⁻¹', 'mol m⁻³', '× 1000'], ['S cm⁻¹', 'S m⁻¹', '× 100'], ['S cm² mol⁻¹', 'S m² mol⁻¹', '× 10⁻⁴']], s = '', i, y;
    for (i = 0; i < 3; i++) {
      y = 22 + i * 38;
      s += box(4, y - 10, 62, 20, C.f1, C.navy, 10) + T(35, y + 0.5, R[i][0], { s: 9.5, b: 1, c: C.navy });
      s += box(94, y - 10, 62, 20, C.or2, C.or, 10) + T(125, y + 0.5, R[i][1], { s: 9.5, b: 1, c: C.or });
      s += F.arrow(68, y, 92, y, { c: C.ink, h: 5, w: 1.3 }) + T(80, y - 15, R[i][2], { s: 10, b: 1, c: C.ink });
    }
    return F.svg(160, 116, s, 'unit changes: mol per litre times 1000 gives mol per cubic metre; S per cm times 100 gives S per m; S cm squared per mol times 10 to the minus 4 gives S m squared per mol');
  })();

  // tip 3: Kohlrausch for NH4OH
  var kohl = (function () {
    var s = '', rows = [['+', 'Cl⁻', 'NH₄⁺', '149.8', 1, 0], ['+', 'OH⁻', 'Na⁺', '249.2', 0, 1], ['−', 'Cl⁻', 'Na⁺', '126.4', 1, 1]], i, y;
    s += T(41, 8, 'anion', { s: 10, c: C.mut }) + T(95, 8, 'cation', { s: 10, c: C.mut });
    for (i = 0; i < 3; i++) {
      y = 24 + i * 22; var r = rows[i];
      s += T(10, y, r[0], { s: 14, b: 1, c: r[0] === '−' ? C.bad : C.ok });
      s += box(20, y - 8, 42, 16, r[4] ? '#f3f3f3' : C.f1, r[4] ? C.f3 : C.navy, 8) + T(41, y + 0.5, r[1], { s: 10.5, b: 1, c: r[4] ? C.mut : C.navy });
      s += box(72, y - 8, 46, 16, r[5] ? '#f3f3f3' : C.f1, r[5] ? C.f3 : C.navy, 8) + T(95, y + 0.5, r[2], { s: 10.5, b: 1, c: r[5] ? C.mut : C.navy });
      if (r[4]) s += F.line(22, y + 6, 60, y - 6, { c: C.or, w: 1.5 });
      if (r[5]) s += F.line(74, y + 6, 116, y - 6, { c: C.or, w: 1.5 });
      s += T(156, y, r[3], { s: 10.5, c: C.ink, a: 'end' });
    }
    s += F.line(8, 84, 156, 84, { c: C.navy, w: 1.2 });
    s += T(10, 98, '=', { s: 14, b: 1, c: C.navy }) + box(20, 90, 42, 16, C.or2, C.or, 8) + T(41, 98.5, 'OH⁻', { s: 10.5, b: 1, c: C.or }) + box(72, 90, 46, 16, C.or2, C.or, 8) + T(95, 98.5, 'NH₄⁺', { s: 10.5, b: 1, c: C.or });
    s += T(156, 98, '272.6', { s: 11, b: 1, c: C.or, a: 'end' });
    s += T(80, 122, 'values in 10⁻⁴ S m² mol⁻¹', { s: 10, c: C.mut });
    return F.svg(160, 130, s, 'Kohlrausch law for ammonium hydroxide: ammonium chloride plus sodium hydroxide minus sodium chloride gives 272.6');
  })();

  // tip 4: each tenfold drop in Q adds 0.0295 V for n = 2
  var steps = (function () {
    var s = '', P = [[30, 1.159, '10⁻²'], [80, 1.130, '10⁻¹'], [130, 1.100, '1']], y = function (E) { return 86 - (E - 1.10) * 900; };
    s += F.line(10, 108, 150, 108, { c: C.mut, w: 1.2 }) + T(80, 131, 'Q = [Zn²⁺]/[Cu²⁺]', { s: 10, c: C.mut });
    P.forEach(function (p, i) {
      var yy = y(p[1]);
      s += F.line(p[0], 108, p[0], yy, { c: C.f3, w: 1, dash: 1 }) + F.dot(p[0], yy, i === 2 ? C.navy : C.or, 3.6);
      s += i === 0 ? T(p[0] + 4, yy - 12, '1.159 V', { s: 10, b: 1, c: C.or }) : T(p[0] - 6, yy + 11, p[1].toFixed(3) + ' V', { s: 10, b: 1, c: i === 2 ? C.navy : C.or, a: 'end' });
      s += F.line(p[0], 105, p[0], 111, { c: C.mut, w: 1.2 }) + T(p[0], 118, p[2], { s: 10, c: C.mut });
    });
    s += F.line(30, y(1.159), 130, y(1.100), { c: C.navy, w: 1.4, dash: 1 });
    return F.svg(160, 138, s, 'Daniell cell emf at Q equal to 1, one tenth and one hundredth: 1.100, 1.130 and 1.159 volt, rising 0.0295 volt each step');
  })();

  // tip 5: triangle E°, ΔG°, K
  var tri = (function () {
    var A = [80, 16], B = [18, 110], Cc = [142, 110], s = '';
    function rot(x, y, ang, t, o) { return F.lab(x, y, t, o).replace('<text ', '<text transform="rotate(' + ang + ' ' + x + ' ' + y + ')" '); }
    s += F.poly([A, B, Cc], { fill: C.f1, c: C.f3, w: 1.4 });
    [[A, 'E°', C.or], [B, 'ΔG°', C.navy], [Cc, 'K', C.ok]].forEach(function (p) { s += F.circ(p[0][0], p[0][1], 13, { fill: '#fff', c: p[2], w: 2 }) + T(p[0][0], p[0][1] + 0.5, p[1], { s: 12, b: 1, c: p[2] }); });
    s += rot(41.5, 58.0, -56.6, 'ΔG° = −nFE°', { s: 10, b: 1, c: C.ink }) + rot(118.5, 58.0, 56.6, '(0.0591/n) log K', { s: 10, c: C.ink });
    s += T(80, 126, '−2.303RT log K', { s: 10, b: 1, c: C.ink });
    return F.svg(160, 134, s, 'triangle linking E standard, delta G standard and K: delta G equals minus nFE, E equals 0.0591 over n times log K, delta G equals minus 2.303 RT log K');
  })();

  // tip 6: Faraday chain
  var chain = (function () {
    var B = [['Q = It (C)', C.navy], ['mol of e⁻', C.navy], ['mol of product', C.navy], ['mass (g)', C.or]], L = ['÷ 96500', '÷ n', '× M'], s = '', i, y;
    for (i = 0; i < 4; i++) {
      y = 6 + i * 32;
      s += box(10, y, 92, 20, i === 3 ? C.or2 : C.f1, B[i][1], 10) + T(56, y + 10.5, B[i][0], { s: 10.5, b: 1, c: B[i][1] });
      if (i < 3) s += F.arrow(56, y + 21, 56, y + 31, { c: C.ink, h: 5, w: 1.3 }) + T(66, y + 26, L[i], { s: 10.5, b: 1, c: C.or, a: 'start' });
    }
    return F.svg(160, 130, s, 'Faraday chain: charge, divide by 96500 for moles of electrons, divide by n for moles of product, multiply by molar mass for the mass');
  })();

  // tip 7: the reduced form above reacts with the oxidised form below
  var diag = (function () {
    var R = [['Zn²⁺', 'Zn', '−0.76'], ['Cu²⁺', 'Cu', '+0.34'], ['Ag⁺', 'Ag', '+0.80']], s = '', i, y;
    s += T(36, 10, 'oxidised', { s: 10, c: C.mut }) + T(104, 10, 'reduced', { s: 10, c: C.mut });
    for (i = 0; i < 3; i++) {
      y = 30 + i * 28;
      s += T(36, y, R[i][0], { s: 11.5, b: 1, c: i === 2 ? C.or : C.navy }) + T(70, y, '|', { s: 11, c: C.mut }) + T(104, y, R[i][1], { s: 11.5, b: 1, c: i === 1 ? C.or : C.navy }) + T(154, y, R[i][2], { s: 10, c: C.mut, a: 'end' });
    }
    s += F.arrow(96, 64, 48, 80, { c: C.or, h: 6, w: 1.8 }) + T(80, 106, 'Cu + 2Ag⁺ reacts', { s: 10, b: 1, c: C.or });
    s += T(80, 124, 'higher metal, lower ion', { s: 10, c: C.mut });
    return F.svg(160, 130, s, 'part of the series: copper, higher up, reduces silver ions lower down');
  })();

  // types of cells
  var tGal = (function () {
    var s = F.beakerFrag(8, 40, 36, 40, { level: 0.75 }) + F.beakerFrag(76, 40, 36, 40, { level: 0.75, fill: '#e3effd' });
    s += box(18, 26, 6, 48, '#9aa6bf', C.ink, 1) + box(96, 26, 6, 48, '#d9a066', C.ink, 1);
    s += F.path('M38 68 L38 44 Q38 36 46 36 L74 36 Q82 36 82 44 L82 68', { c: C.mut, w: 6 }) + F.path('M38 68 L38 44 Q38 36 46 36 L74 36 Q82 36 82 44 L82 68', { c: '#f3ead8', w: 3.5 });
    s += F.path('M21 26 L21 10 L52 10', { c: C.ink, w: 1.2 }) + F.path('M68 10 L99 10 L99 26', { c: C.ink, w: 1.2 }) + F.circ(60, 10, 8, { fill: '#fff', c: C.ink, w: 1.2 }) + T(60, 10.5, 'V', { s: 10, b: 1 });
    return F.svg(120, 86, s, 'galvanic cell: two half-cells, salt bridge and voltmeter');
  })();
  var tEly = (function () {
    var s = F.beakerFrag(24, 34, 72, 46, { level: 0.75, fill: '#fbe9d4' });
    s += box(38, 26, 6, 44, '#9aa6bf', C.ink, 1) + box(76, 26, 6, 44, '#4a4f5c', C.ink, 1);
    s += F.path('M41 26 L41 12 L56 12', { c: C.ink, w: 1.2 }) + F.path('M79 26 L79 12 L64 12', { c: C.ink, w: 1.2 });
    s += F.line(56, 6, 56, 18, { c: C.ink, w: 1.5 }) + F.line(64, 2, 64, 22, { c: C.ink, w: 2.2 });
    s += T(32, 18, '−', { s: 12, b: 1, c: C.navy }) + T(88, 18, '+', { s: 12, b: 1, c: C.bad });
    return F.svg(120, 86, s, 'electrolytic cell: one vessel, two electrodes and an external battery');
  })();
  var tPri = (function () {
    var s = box(40, 14, 40, 64, '#b8c0cf', C.ink, 4, 1.3) + box(54, 8, 12, 7, '#d9a066', C.ink, 2, 1) + T(60, 46, '1.5 V', { s: 10.5, b: 1, c: C.navy });
    s += T(60, 26, '+', { s: 12, b: 1, c: C.bad }) + T(60, 68, '−', { s: 12, b: 1, c: C.navy });
    return F.svg(120, 86, s, 'primary cell: a dry cell that cannot be recharged');
  })();
  var tSec = (function () {
    var s = box(26, 30, 68, 46, '#dfe4ec', C.ink, 4, 1.3) + box(34, 24, 10, 7, C.ink, C.ink, 1, 1) + box(76, 24, 10, 7, C.bad, C.ink, 1, 1) + T(60, 54, 'Pb | PbO₂', { s: 10, b: 1, c: C.navy });
    s += F.curly(30, 14, 90, 14, { bow: -8, c: C.ok }) + F.curly(90, 82, 30, 82, { bow: -6, c: C.ok });
    return F.svg(120, 86, s, 'secondary cell: a lead storage battery that can be recharged');
  })();
  var tFuel = (function () {
    var s = box(34, 18, 52, 50, C.f1, C.navy, 6) + F.line(60, 18, 60, 68, { c: C.f3, w: 1.2, dash: 1 });
    s += F.arrow(4, 32, 32, 32, { c: C.or, h: 5, w: 1.3 }) + T(4, 22, 'H₂', { s: 10.5, b: 1, c: C.or, a: 'start' });
    s += F.arrow(116, 32, 88, 32, { c: C.blue, h: 5, w: 1.3 }) + T(116, 22, 'O₂', { s: 10.5, b: 1, c: C.blue, a: 'end' });
    s += F.arrow(60, 68, 60, 80, { c: C.navy, h: 5, w: 1.3 }) + T(74, 78, 'H₂O', { s: 10.5, b: 1, c: C.navy, a: 'start' }) + T(60, 46, 'KOH', { s: 10, c: C.mut });
    return F.svg(120, 86, s, 'fuel cell: hydrogen and oxygen fed in, water out, potassium hydroxide electrolyte');
  })();

  window.TC12_TIPS = {
    id: 'u9',
    title: 'Electro Chemistry',
    tagline: 'Count the electrons, keep the signs',
    about: { text: 'This unit joins chemistry and electricity. First, how solutions carry current: conductivity, molar conductivity and Kohlrausch’s law. Then cells: in a galvanic cell a spontaneous redox reaction gives electricity, and in an electrolytic cell electricity drives a reaction. E°, ΔG°, K and the Nernst equation tie it all together.', fig: aboutFig },
    example: { text: 'Cu | Cu²⁺ (1 M) || Ag⁺ (1 M) | Ag. E°cell = 0.80 − 0.34 = 0.46 V (not 2 × 0.80). Cu + 2Ag⁺ → Cu²⁺ + 2Ag, so n = 2 and ΔG° = −2 × 96500 × 0.46 = −88 780 J = −88.8 kJ. Negative ΔG°: the cell works by itself.', fig: exFig },
    remember: ['$E^{\\circ}_{cell} = E^{\\circ}_{cathode} - E^{\\circ}_{anode}$, never multiplied by coefficients', '$\\Delta G^{\\circ} = -nFE^{\\circ}$ and $E^{\\circ} = \\frac{0.0591}{n}\\log K$ at 298 K', 'Oxidation at the anode, in every kind of cell', 'Time in seconds; F = 96500 C mol⁻¹'],
    tips: [
      { icon: 'swap', col: 'navy', title: 'Right minus left, never doubled', how: 'Write the cell with the anode on the left. Then E°cell = E°(right) − E°(left), using reduction potentials straight from the table. Balance the electrons in the equation, but never multiply E°.', fig: rml,
        ex: ['Cr | Cr³⁺ || Cu²⁺ | Cu: E° = 0.34 − (−0.74) = 1.08 V', '2Cr + 3Cu²⁺ → 2Cr³⁺ + 3Cu, so n = 6', 'E° stays 1.08 V although Cu²⁺ is multiplied by 3'] },
      { icon: 'bolt', col: 'ok', title: 'Λₘ: never forget the 10⁻³', how: 'With M in mol L⁻¹, $\\Lambda_m = \\frac{\\kappa\\times10^{-3}}{M}$; the 10⁻³ turns litres into cubic metres. For a strong electrolyte the answer is of the order of 10⁻² S m² mol⁻¹, a quick check.', fig: units,
        ex: ['0.01 M KCl has κ = 0.141 S m⁻¹', '$\\Lambda_m = \\frac{0.141\\times10^{-3}}{0.01} = 1.41\\times10^{-2}$ S m² mol⁻¹', 'In S cm² mol⁻¹: 1.41 × 10⁻² ÷ 10⁻⁴ = 141'] },
      { icon: 'plus', col: 'or', title: 'Kohlrausch: add two, take one away', how: 'For a weak electrolyte, take a strong electrolyte that holds its cation and one that holds its anion, then subtract the one made of the two leftover ions. Then $\\alpha = \\frac{\\Lambda_m}{\\Lambda_m^{\\circ}}$.', fig: kohl,
        ex: ['Λ°ₘ(NH₄OH) = Λ°ₘ(NH₄Cl) + Λ°ₘ(NaOH) − Λ°ₘ(NaCl)', '= 149.8 + 249.2 − 126.4 = 272.6 × 10⁻⁴ S m² mol⁻¹', 'If Λₘ at 0.01 M is 11.3 × 10⁻⁴: α = 11.3 ÷ 272.6 = 0.0415', '$K_b = \\frac{\\alpha^{2}C}{1-\\alpha} = 1.8\\times10^{-5}$'] },
      { icon: 'clock', col: 'vio', title: 'Nernst: 0.0591/n per tenfold', how: 'At 298 K each tenfold change in Q moves E by 0.0591/n volt: 0.0591 V when n = 1, 0.0295 V when n = 2. A smaller Q (dilute anode solution, strong cathode solution) gives a larger E.', fig: steps,
        ex: ['Daniell, [Zn²⁺] = 0.01 M, [Cu²⁺] = 1 M: Q = 10⁻²', 'Two tenfold steps down: E = 1.10 + 2 × 0.0295 = 1.159 V', 'Hydrogen electrode at pH 3: E = −0.0591 × 3 = −0.177 V'] },
      { icon: 'layers', col: 'teal', title: 'One of E°, ΔG°, K gives the other two', how: 'Find n from the balanced equation first. Then $\\Delta G^{\\circ} = -nFE^{\\circ}$ and $\\log K = \\frac{nE^{\\circ}}{0.0591}$. Keep ΔG° in joules, and check the signs agree: E° positive, ΔG° negative, K above 1.', fig: tri,
        ex: ['Daniell cell: n = 2, E° = 1.10 V', 'ΔG° = −2 × 96500 × 1.10 = −212 300 J = −212.3 kJ', 'log K = 2 × 1.10 ÷ 0.0591 = 37.2, so K ≈ 1.7 × 10³⁷'] },
      { icon: 'battery', col: 'amber', title: 'Faraday: moles of electrons first', how: 'Turn the charge into moles of electrons, then read the half-equation. Q = It with t in seconds, moles of electrons $= \\frac{Q}{96500}$, and divide by n for moles of product.', fig: chain,
        ex: ['2 A for 965 s through CuSO₄: Q = 1930 C = 0.02 mol e⁻', 'Cu²⁺ + 2e⁻ → Cu: 0.01 mol Cu = 0.635 g', 'Same charge through AgNO₃: 0.02 mol Ag = 2.158 g'] },
      { icon: 'search', col: 'navy', title: 'Higher metal, lower ion: it reacts', how: 'In the electrochemical series the metal of a couple higher up (more negative E°) reduces the ion of any couple lower down. Turn it round and nothing happens.', fig: diag,
        ex: ['Cu²⁺|Cu (+0.34 V) is above Ag⁺|Ag (+0.80 V): Cu + 2Ag⁺ → Cu²⁺ + 2Ag. AgNO₃ cannot be kept in a copper pot', 'Cu with dilute HCl: E° = 0 − 0.34 = −0.34 V, so no H₂', 'Zn pot for CuSO₄: E° = 0.34 − (−0.76) = 1.10 V, the pot dissolves'] }
    ],
    types: { title: 'Kinds of cells', items: [
      { name: 'Galvanic', note: 'chemical to electrical', fig: tGal },
      { name: 'Electrolytic', note: 'electrical to chemical', fig: tEly },
      { name: 'Primary', note: 'used once: dry cell, mercury cell', fig: tPri },
      { name: 'Secondary', note: 'rechargeable: lead, lithium-ion', fig: tSec },
      { name: 'Fuel cell', note: 'H₂ and O₂ fed in all the time', fig: tFuel }
    ] },
    checklist: ['Write both half-reactions and find n before any formula', 'Put the 10⁻³ in Λₘ and change S cm² to S m²', 'Check the signs: E° positive, ΔG° negative, spontaneous', 'Change minutes and hours to seconds in Q = It', 'Practise the Daniell cell, SHE, dry cell and lead storage diagrams', 'Learn the battery and rusting reactions in balanced form'],
    motto: 'Count the <b>electrons</b> and every formula falls into place'
  };
})();
