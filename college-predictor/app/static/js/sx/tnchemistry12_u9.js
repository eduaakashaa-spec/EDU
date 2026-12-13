/* Chemistry Studio (TN Class 12), Unit 9 Electro Chemistry: Infographic
   (drawn by static/js/studio_extras.js with the figure kit static/js/studio_figs.js; shapes in tools/studio_extras/check.js).
   TN State Board Chemistry Class 12, Volume 2, Unit 9. Every figure is a function, so each place that shows it gets a fresh copy.
   Values follow the unit's Quick sheet and Tips: E° (V, 298 K) Li −3.04, Zn −0.76, Fe −0.44, Cu +0.34, Ag +0.80; λ° in 10⁻⁴ S m² mol⁻¹
   H⁺ 349.6, Na⁺ 50.1, Cl⁻ 76.3, CH₃COO⁻ 40.9. */
(function () {
  var F = window.SX_FIG, C = F.C;
  function n(v) { return Math.round(v * 10) / 10; }
  function T(x, y, t, o) { return F.lab(x, y, t, Object.assign({ s: 10.5, c: C.navy, b: 1 }, o || {})); }
  // text turned through -90 degrees (reads upwards)
  function V(x, y, t, o) { return T(x, y, t, o).replace('<text ', '<text transform="rotate(-90 ' + n(x) + ' ' + n(y) + ')" '); }
  function W(d) { return F.path(d, { c: C.ink, w: 1.3 }); }
  function bub(x, y, r) { return F.circ(x, y, r || 2.2, { c: C.blue, w: 1, fill: '#fff' }); }
  function bridgeArc(x1, x2, ytop, ybot) {
    var d = 'M' + x1 + ' ' + ybot + ' L' + x1 + ' ' + (ytop + 12) + ' Q' + x1 + ' ' + ytop + ' ' + (x1 + 12) + ' ' + ytop + ' L' + (x2 - 12) + ' ' + ytop + ' Q' + x2 + ' ' + ytop + ' ' + x2 + ' ' + (ytop + 12) + ' L' + x2 + ' ' + ybot;
    return F.path(d, { c: C.mut, w: 9 }) + F.path(d, { c: '#f3ead8', w: 6 });
  }

  // hub: the Daniell cell, oxidation in one half-cell and reduction in the other
  function figHub() {
    var s = F.beakerFrag(14, 66, 70, 64, { level: 0.75 }) + F.beakerFrag(146, 66, 70, 64, { level: 0.75, fill: '#e3effd' });
    s += bridgeArc(70, 160, 46, 100) + T(115, 58, 'salt bridge', { s: 10, b: 0, c: C.mut });
    s += F.rect(34, 46, 11, 70, { fill: '#9aa6bf', c: C.ink, w: 1.2 }) + F.rect(185, 46, 11, 70, { fill: '#d9a066', c: C.ink, w: 1.2 });
    s += W('M39.5 46 L39.5 16 L103 16') + W('M127 16 L190.5 16 L190.5 46');
    s += F.circ(115, 16, 12, { fill: '#fff', c: C.ink, w: 1.3 }) + T(115, 16.5, 'V', { s: 11, c: C.ink });
    s += F.arrow(52, 27, 92, 27, { c: C.or, h: 6, w: 1.6 }) + T(72, 37, 'e⁻', { s: 10.5, c: C.or });
    s += T(64, 120, 'Zn²⁺', { s: 10 }) + T(166, 120, 'Cu²⁺', { s: 10 });
    s += T(49, 142, 'Zn anode (−)', { s: 10 }) + T(181, 142, 'Cu cathode (+)', { s: 10 });
    s += T(49, 155, 'oxidation', { s: 10, b: 0, c: C.bad }) + T(181, 155, 'reduction', { s: 10, b: 0, c: C.ok });
    return F.svg(230, 162, s, 'Daniell cell: zinc dips in zinc sulphate and copper in copper sulphate, joined by a salt bridge; electrons leave the zinc anode and flow through the wire to the copper cathode');
  }
  // 1. conductivity cell: two plates of area A a distance l apart
  function figCond() {
    var s = F.beakerFrag(22, 26, 116, 82, { level: 0.82 });
    s += F.rect(48, 36, 7, 58, { fill: '#9aa6bf', c: C.ink, w: 1, r: 1 }) + F.rect(105, 36, 7, 58, { fill: '#9aa6bf', c: C.ink, w: 1, r: 1 });
    s += W('M51.5 36 L51.5 12 L71 12') + W('M108.5 36 L108.5 12 L89 12');
    s += F.circ(80, 12, 9, { fill: '#fff', c: C.ink, w: 1.3 }) + T(80, 12.5, 'Ω', { s: 11, c: C.ink });
    s += F.arrow(57, 82, 103, 82, { c: C.or, both: 1, h: 5, w: 1.4 }) + T(80, 72, 'l', { s: 13, it: 1, c: C.or });
    s += T(80, 52, 'solution', { s: 10, b: 0, c: C.mut });
    s += F.arrow(130, 60, 114, 60, { c: C.or, h: 5, w: 1.2 }) + T(126, 48, 'A', { s: 12, it: 1, c: C.or });
    s += T(80, 121, 'cell constant = l/A', { s: 10.5 });
    return F.svg(160, 128, s, 'conductivity cell: two platinum plates of area A a distance l apart in the solution, joined to a meter');
  }
  // 2. molar conductivity against root of concentration
  function figLam() {
    var s = F.line(30, 28, 146, 54, { c: C.navy, w: 2 }) + F.dot(30, 28, C.navy, 3.2) + T(148, 42, 'KCl', { s: 11, a: 'end' });
    s += F.curve([[33, 12], [36, 36], [42, 60], [54, 80], [78, 92], [112, 98], [148, 101]], { c: C.or, w: 2 }) + T(100, 82, 'CH₃COOH', { s: 11, a: 'start', c: C.or });
    return F.axes({ w: 160, h: 130, ox: 30, oy: 106, x: '√C', y: 'Λₘ', extra: s, label: 'molar conductivity against root of concentration: a straight line for KCl that meets the axis at the limiting value, a steep curve for acetic acid' });
  }
  // 3. Kohlrausch: ion shares drawn to scale, 0.32 px per unit of 10⁻⁴ S m² mol⁻¹
  function figKohl() {
    var k = 0.32, rows = [['CH₃COOH', [['H⁺', 349.6, C.or], ['CH₃COO⁻', 40.9, C.navy]]], ['HCl', [['H⁺', 349.6, C.or], ['Cl⁻', 76.3, C.teal]]], ['NaCl', [['Na⁺', 50.1, C.vio], ['Cl⁻', 76.3, C.teal]]]], s = '';
    rows.forEach(function (r, i) {
      var y = 14 + i * 36, x = 12, tot = 0;
      r[1].forEach(function (p) {
        var w = p[1] * k; s += F.rect(x, y + 8, w, 13, { fill: p[2], c: '#fff', w: 1 });
        if (w > 20) s += T(x + w / 2, y + 15, p[0], { s: 9, c: '#fff' });
        x += w; tot += p[1];
      });
      s += T(12, y, r[0], { s: 10.5, a: 'start' }) + T(148, y, (Math.round(tot * 10) / 10).toFixed(1), { s: 10.5, a: 'end', c: C.ink, b: 0 });
    });
    s += T(80, 121, 'λ° in 10⁻⁴ S m² mol⁻¹', { s: 9.5, b: 0, c: C.mut });
    return F.svg(160, 128, s, 'Kohlrausch law drawn to scale: acetic acid 390.5 is hydrogen ion 349.6 plus acetate 40.9; hydrochloric acid 425.9; sodium chloride 126.4');
  }
  // 4. standard hydrogen electrode
  function figSHE() {
    var s = F.beakerFrag(30, 56, 96, 60, { level: 0.78 });
    s += '<rect x="60" y="24" width="32" height="76" fill="#ffffff" fill-opacity=".55" stroke="none"/>';
    s += F.path('M60 100 L60 24 L92 24 L92 100', { c: C.navy, w: 1.5 }) + F.path('M60 36 L40 36', { c: C.navy, w: 1.5 }) + F.path('M60 42 L40 42', { c: C.navy, w: 1.5 });
    s += F.arrow(8, 39, 38, 39, { c: C.or, h: 5, w: 1.3 }) + T(4, 27, 'H₂, 1 atm', { s: 10, a: 'start', c: C.or });
    s += F.line(76, 8, 76, 86, { c: C.ink, w: 1.3 }) + F.rect(69, 86, 14, 16, { fill: C.ink, c: C.ink, w: 1, r: 1 });
    s += bub(66, 108) + bub(86, 107) + bub(64, 98, 1.8) + bub(89, 97, 1.8);
    s += F.arrow(136, 92, 86, 92, { c: C.navy, h: 5, w: 1.2 }) + T(138, 92, 'Pt', { s: 11, a: 'start' });
    s += T(108, 109, '1 M H⁺', { s: 9.5 });
    s += T(80, 126, 'E° = 0.00 V', { s: 11, c: C.or });
    return F.svg(160, 132, s, 'standard hydrogen electrode: platinum black foil in 1 M acid with hydrogen gas at 1 atm bubbled over it; its potential is taken as zero');
  }
  // 5. electrochemical series ladder
  function figSeries() {
    var R = [['Li⁺|Li', '−3.04'], ['Zn²⁺|Zn', '−0.76'], ['Fe²⁺|Fe', '−0.44'], ['H⁺|H₂', '0.00'], ['Cu²⁺|Cu', '+0.34'], ['Ag⁺|Ag', '+0.80']], s = '';
    R.forEach(function (r, i) {
      var y = 14 + i * 19, h = i === 3;
      if (h) s += F.rect(30, y - 8, 96, 16, { fill: C.or2, c: C.or, w: 1, r: 4 });
      s += T(80, y, r[0], { s: 10.5, a: 'end', c: h ? C.or : C.navy }) + T(88, y, r[1], { s: 10.5, a: 'start', b: h ? 1 : 0, c: h ? C.or : C.ink });
    });
    s += F.arrow(12, 116, 12, 8, { c: C.ok, h: 6, w: 1.6 }) + V(22, 62, 'stronger reducer', { s: 10, b: 0, c: C.ok });
    s += F.arrow(144, 8, 144, 116, { c: C.bad, h: 6, w: 1.6 }) + V(154, 62, 'stronger oxidiser', { s: 10, b: 0, c: C.bad });
    s += T(80, 128, 'E° in volt at 298 K', { s: 10, b: 0, c: C.mut });
    return F.svg(160, 136, s, 'part of the electrochemical series from lithium to silver: going up, the metal is a stronger reducing agent; going down, the ion is a stronger oxidising agent');
  }
  // 6. Nernst: E against log Q is a straight line of slope −0.0591/n
  function figNernst() {
    var s = '', x0 = 50, y0 = 96;
    s += F.line(8, y0, 150, y0, { c: C.mut, w: 1.2 }) + F.line(x0, 116, x0, 8, { c: C.mut, w: 1.2 });
    s += '<path d="M152 ' + y0 + ' l-7 -3.5 v7 z M' + x0 + ' 6 l-3.5 7 h7 z" fill="' + C.mut + '"/>';
    s += T(44, 10, 'E', { s: 11, it: 1, c: C.mut, a: 'end' }) + T(156, 86, 'log Q', { s: 10.5, b: 0, c: C.mut, a: 'end' });
    s += F.line(20, 21.8, 128, 108.9, { c: C.navy, w: 2 });
    s += F.dot(x0, 46, C.or, 3.4) + T(44, 50, 'E°', { s: 11, c: C.or, a: 'end' });
    s += F.dot(112, y0, C.or, 3.4) + T(106, 108, 'log K', { s: 10.5, c: C.or, a: 'end' });
    s += T(104, 36, 'slope = −0.0591/n', { s: 10 });
    s += T(45, 112, 'Q = 1', { s: 10, b: 0, c: C.mut, a: 'end' });
    return F.svg(160, 124, s, 'cell emf against log Q at 298 K: a straight line of slope minus 0.0591 over n, equal to E standard at Q = 1 and falling to zero at Q = K');
  }
  // 7. electrolysis of molten sodium chloride
  function figElys() {
    var s = F.beakerFrag(22, 40, 116, 70, { level: 0.8, fill: '#fbe9d4' });
    s += F.rect(42, 30, 9, 62, { fill: '#9aa6bf', c: C.ink, w: 1, r: 1 }) + F.rect(109, 30, 9, 62, { fill: '#4a4f5c', c: C.ink, w: 1, r: 1 });
    s += W('M46.5 30 L46.5 14 L76 14') + W('M84 14 L113.5 14 L113.5 30');
    s += F.line(76, 8, 76, 20, { c: C.ink, w: 3.2 }) + F.line(84, 2, 84, 26, { c: C.ink, w: 1.6 });
    s += T(68, 5, '−', { s: 12 }) + T(92, 5, '+', { s: 12, c: C.bad });
    s += F.arrow(78, 64, 56, 64, { c: C.navy, h: 5, w: 1.3 }) + T(84, 64, 'Na⁺', { s: 10.5, a: 'start' });
    s += F.arrow(82, 82, 104, 82, { c: C.bad, h: 5, w: 1.3 }) + T(76, 82, 'Cl⁻', { s: 10.5, a: 'end', c: C.bad });
    s += bub(123, 74) + bub(126, 64, 1.8) + bub(122, 57, 1.6) + T(128, 47, 'Cl₂', { s: 10, c: C.bad });
    s += T(80, 100, 'molten NaCl', { s: 10, b: 0, c: C.mut });
    s += T(46, 122, 'cathode (−)', { s: 10 }) + T(114, 122, 'anode (+)', { s: 10, c: C.bad });
    return F.svg(160, 130, s, 'electrolysis of molten sodium chloride: sodium ions move to the cathode joined to the negative terminal, chloride ions to the anode where chlorine gas is given off');
  }
  // 8. Leclanche dry cell in section
  function figDry() {
    var s = F.rect(52, 24, 58, 94, { fill: '#c9ced9', c: C.ink, w: 1.4, r: 4 }) + F.rect(57, 29, 48, 84, { fill: '#e9dcc4', c: 'none', w: 0 });
    var dots = '', i; for (i = 0; i < 18; i++) dots += F.dot(61 + (i * 13) % 40, 36 + Math.floor(i / 3) * 13, '#6b5a45', 1.3);
    s += dots + F.rect(75, 14, 12, 92, { fill: '#3d4250', c: C.ink, w: 1.2, r: 2 }) + F.rect(73, 8, 16, 7, { fill: '#d9a066', c: C.ink, w: 1.2, r: 2 });
    s += F.line(116, 22, 90, 22, { c: C.mut, w: 1 }) + T(118, 22, 'C rod (+)', { s: 10, a: 'start' });
    s += F.line(116, 62, 100, 62, { c: C.mut, w: 1 }) + T(118, 62, 'MnO₂ paste', { s: 9.5, a: 'start', b: 0, c: C.ink });
    s += T(81, 128, 'Zn can (−)', { s: 10 });
    return F.svg(180, 134, s, 'Leclanche dry cell in section: a zinc can as the anode, a paste of manganese dioxide, ammonium chloride and zinc chloride, and a carbon rod as the cathode');
  }

  window.SX = {
    studio: 'tnchemistry12',
    id: 'u9',

    map: {
      title: 'Electro Chemistry',
      theme: 'Redox split into two half-cells',
      big: 'A redox reaction is electrons changing hands. Split it into two half-cells and the electrons travel through a wire: a galvanic cell turns chemical energy into electrical energy, and an electrolytic cell uses electrical energy to drive a reaction. Inside the solution ions carry the current, and E°, ΔG° and K tell how far the reaction wants to go.',
      hub: { name: 'Redox in two half-cells', fig: figHub(),
        f: ['$E^{\\circ}_{cell} = E^{\\circ}_{cathode} - E^{\\circ}_{anode}$', '$\\Delta G^{\\circ} = -nFE^{\\circ}_{cell}$', 'Zn | Zn²⁺ (1 M) || Cu²⁺ (1 M) | Cu, $E^{\\circ} = 1.10$ V'] },
      nodes: [
        { name: 'Conductance and conductivity', fig: figCond(), key: '$\\kappa = \\dfrac{1}{R}\\times\\dfrac{l}{A}$', note: 'Cell constant $l/A = \\kappa R$, in m⁻¹; κ in S m⁻¹. An ac Wheatstone bridge measures R.' },
        { name: 'Molar conductivity', fig: figLam(), key: '$\\Lambda_m = \\dfrac{\\kappa\\times10^{-3}}{M}$', note: 'In S m² mol⁻¹. It rises on dilution; for a strong electrolyte $\\Lambda_m = \\Lambda_m^{\\circ} - k\\sqrt{C}$.' },
        { name: 'Kohlrausch\'s law', fig: figKohl(), key: '$\\Lambda_m^{\\circ} = x\\lambda_{+}^{\\circ} + y\\lambda_{-}^{\\circ}$', note: 'At infinite dilution each ion adds its own share. Gives Λ°ₘ of a weak acid, then $\\alpha = \\Lambda_m/\\Lambda_m^{\\circ}$.' },
        { name: 'Electrode potential and SHE', fig: figSHE(), key: 'Pt | H₂ (1 atm) | H⁺ (1 M), $E^{\\circ} = 0.00$ V', note: 'Every E° is a reduction potential measured against the SHE at 298 K.' },
        { name: 'Electrochemical series', fig: figSeries(), key: 'Lower $E^{\\circ}$: stronger reducing agent', note: 'A metal displaces a metal of higher E° from its salt; metals with negative E° give H₂ with dilute acids.' },
        { name: 'Nernst equation', fig: figNernst(), key: '$E = E^{\\circ} - \\dfrac{0.0591}{n}\\log Q$', note: 'At 298 K. At equilibrium E = 0 and Q = K, so $E^{\\circ} = \\dfrac{0.0591}{n}\\log K$.' },
        { name: 'Electrolysis and Faraday\'s laws', fig: figElys(), key: '$m = ZIt = \\dfrac{MIt}{nF}$', note: 'Anode +, cathode −; oxidation still at the anode. Same charge: masses in the ratio of equivalent masses.' },
        { name: 'Batteries and corrosion', fig: figDry(), key: 'Pb + PbO₂ + 2H₂SO₄ → 2PbSO₄ + 2H₂O', note: 'Lead storage discharge, 2 V. Rusting is a tiny galvanic cell on iron: $E^{\\circ} = 0.44 + 1.23 = 1.67$ V.' }
      ],
      links: [[0, 1, 'divide κ by the concentration for'], [1, 2, 'at infinite dilution, ions add up by'], [3, 4, 'list E° values in order for'], [3, 5, 'correct E° for concentration with'], [4, 7, 'Zn, with a lower E° than Fe, protects iron in'], [7, 6, 'recharging a lead storage cell is']],
      flow: { title: 'How to work a cell problem', steps: ['Write both half-reactions: oxidation at the anode, reduction at the cathode', 'Balance the electrons and read off $n$', '$E^{\\circ}_{cell}$ = right minus left, never multiplied by coefficients', 'Correct for concentration with the Nernst equation', 'Find $\\Delta G^{\\circ} = -nFE^{\\circ}$ or $\\log K = \\dfrac{nE^{\\circ}}{0.0591}$ and check the signs agree'] },
      numbers: [['96500 C mol⁻¹', '1 faraday, the charge on 1 mol of electrons'], ['0.0591 V', '2.303RT/F at 298 K'], ['0.00 V', 'E° of the SHE, by agreement'], ['1.10 V', 'E° of the Daniell cell'], ['1.5 V', 'Leclanche dry cell'], ['2 V', 'one lead storage cell']],
      connect: { before: ['Class 11: redox reactions and oxidation number', 'Class 11: thermodynamics and ΔG', 'Unit 8: ionic equilibrium, α and Kₐ'], after: ['Electroplating, refining, batteries and fuel cells in industry'] }
    }
  };
})();
