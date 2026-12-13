/* Chemistry Studio (TN Class 12), Unit 9 Electro Chemistry: quick-reference sheet (drawn by renderInfo in tnchemistry12_core.js). */
(function () {
  var F = window.TC12_FIG, C = F.C;
  function n(v) { return Math.round(v * 10) / 10; }
  function T(x, y, t, o) { return F.lab(x, y, t, o); }
  // text turned through -90 degrees (reads upwards)
  function V(x, y, t, o) {
    o = o || {};
    return F.lab(x, y, t, o).replace('<text ', '<text transform="rotate(-90 ' + n(x) + ' ' + n(y) + ')" ');
  }
  function box(x, y, w, h, fill, c, r, wd) { return F.rect(x, y, w, h, { fill: fill || '#fff', c: c || C.navy, w: wd == null ? 1.2 : wd, r: r || 0 }); }
  // a resistor: a line from (x1, y1) to (x2, y2) with a small box at its middle, turned along the line
  function res(x1, y1, x2, y2, fill, c) {
    var mx = (x1 + x2) / 2, my = (y1 + y2) / 2, a = Math.atan2(y2 - y1, x2 - x1) * 180 / Math.PI;
    return F.line(x1, y1, x2, y2, { c: C.ink, w: 1.4 }) + '<rect x="' + n(mx - 11) + '" y="' + n(my - 5) + '" width="22" height="10" rx="2" fill="' + (fill || '#fff') + '" stroke="' + (c || C.ink) + '" stroke-width="1.3" transform="rotate(' + n(a) + ' ' + n(mx) + ' ' + n(my) + ')"/>';
  }
  function bubble(x, y, r) { return F.circ(x, y, r || 2.2, { c: C.blue, w: 1, fill: '#fff' }); }

  // 1. conductivity cell: two plates of area A, a distance l apart
  var condCell = (function () {
    var s = F.beakerFrag(22, 26, 116, 82, { level: 0.82 });
    s += box(48, 36, 7, 58, '#9aa6bf', C.ink, 1) + box(105, 36, 7, 58, '#9aa6bf', C.ink, 1);
    s += F.path('M51.5 36 L51.5 12 L71 12', { c: C.ink, w: 1.3 }) + F.path('M108.5 36 L108.5 12 L89 12', { c: C.ink, w: 1.3 });
    s += F.circ(80, 12, 9, { fill: '#fff', c: C.ink, w: 1.3 }) + T(80, 12.5, 'Ω', { s: 11, b: 1 });
    s += F.arrow(57, 82, 103, 82, { c: C.or, both: 1, h: 5, w: 1.4 }) + T(80, 73, 'l', { s: 13, b: 1, it: 1, c: C.or });
    s += T(80, 52, 'solution', { s: 10, c: C.mut });
    s += F.arrow(128, 60, 114, 60, { c: C.or, h: 5, w: 1.2 }) + T(124, 48, 'A', { s: 12, b: 1, it: 1, c: C.or });
    s += T(80, 121, 'cell constant = l/A', { s: 10.5, b: 1, c: C.navy });
    return F.svg(160, 128, s, 'conductivity cell: two platinum plates of area A a distance l apart in the solution');
  })();

  // 2. Wheatstone bridge with the conductivity cell as R
  var bridge = (function () {
    var A = [20, 64], B = [80, 20], Cc = [140, 64], Dd = [80, 104], s = '';
    s += res(A[0], A[1], B[0], B[1]) + res(B[0], B[1], Cc[0], Cc[1]) + res(A[0], A[1], Dd[0], Dd[1], C.or2, C.or) + res(Dd[0], Dd[1], Cc[0], Cc[1]);
    s += F.line(80, 20, 80, 53, { c: C.ink, w: 1.3 }) + F.line(80, 71, 80, 104, { c: C.ink, w: 1.3 });
    s += F.circ(80, 62, 9, { fill: '#fff', c: C.ink, w: 1.3 }) + T(80, 62.5, 'D', { s: 10.5, b: 1 });
    s += F.path('M20 64 L20 120 L71 120', { c: C.ink, w: 1.3 }) + F.path('M89 120 L140 120 L140 64', { c: C.ink, w: 1.3 });
    s += F.circ(80, 120, 9, { fill: '#fff', c: C.ink, w: 1.3 }) + T(80, 120.5, '~', { s: 13, b: 1 }) + T(96, 128, 'ac', { s: 10, c: C.mut, a: 'start' });
    [A, B, Cc, Dd].forEach(function (p) { s += F.dot(p[0], p[1], C.ink, 2.4); });
    s += T(40, 32, 'P', { s: 12, b: 1, c: C.navy }) + T(120, 32, 'Q', { s: 12, b: 1, c: C.navy });
    s += T(34, 98, 'R', { s: 12, b: 1, c: C.or }) + T(126, 98, 'S', { s: 12, b: 1, c: C.navy });
    s += T(6, 104, 'cell', { s: 10, c: C.or, a: 'start' });
    return F.svg(160, 134, s, 'Wheatstone bridge: ratio arms P and Q, conductivity cell R, variable resistance S, detector D and an ac source');
  })();

  // 3. molar conductivity against square root of concentration
  var dilution = (function () {
    var s = '';
    s += F.line(30, 28, 146, 54, { c: C.navy, w: 2 }) + F.dot(30, 28, C.navy, 3.2);
    s += T(36, 18, 'Λ°ₘ', { s: 11, b: 1, c: C.navy, a: 'start' }) + T(146, 30, 'KCl (strong)', { s: 10, b: 1, c: C.navy, a: 'end' });
    s += F.curve([[33, 12], [37, 38], [44, 62], [58, 80], [84, 91], [118, 96], [148, 99]], { c: C.or, w: 2 });
    s += T(64, 70, 'CH₃COOH (weak)', { s: 10, b: 1, c: C.or, a: 'start' });
    return F.axes({ w: 160, h: 130, ox: 30, oy: 106, x: '√C', y: 'Λₘ', extra: s, label: 'molar conductivity against root of concentration: a straight line for KCl, a steep curve for acetic acid' });
  })();

  // 4. Kohlrausch: anion and cation columns; add two salts, take one away
  var kohl = (function () {
    var s = '', rows = [['+', 'CH₃COO⁻', 'Na⁺', '91.0', 0, 1], ['+', 'Cl⁻', 'H⁺', '425.9', 1, 0], ['−', 'Cl⁻', 'Na⁺', '126.4', 1, 1]], i, y;
    s += T(47, 8, 'anion', { s: 10, c: C.mut }) + T(97, 8, 'cation', { s: 10, c: C.mut });
    for (i = 0; i < 3; i++) {
      y = 24 + i * 22; var r = rows[i];
      s += T(10, y, r[0], { s: 14, b: 1, c: r[0] === '−' ? C.bad : C.ok });
      s += box(20, y - 8, 54, 16, r[4] ? '#f3f3f3' : C.f1, r[4] ? C.f3 : C.navy, 8) + T(47, y + 0.5, r[1], { s: 10.5, b: 1, c: r[4] ? C.mut : C.navy });
      s += box(80, y - 8, 34, 16, r[5] ? '#f3f3f3' : C.f1, r[5] ? C.f3 : C.navy, 8) + T(97, y + 0.5, r[2], { s: 10.5, b: 1, c: r[5] ? C.mut : C.navy });
      if (r[4]) s += F.line(22, y + 6, 72, y - 6, { c: C.or, w: 1.5 });
      if (r[5]) s += F.line(82, y + 6, 112, y - 6, { c: C.or, w: 1.5 });
      s += T(156, y, r[3], { s: 10.5, c: C.ink, a: 'end' });
    }
    s += F.line(8, 84, 156, 84, { c: C.navy, w: 1.2 });
    s += T(10, 98, '=', { s: 14, b: 1, c: C.navy }) + box(20, 90, 54, 16, C.or2, C.or, 8) + T(47, 98.5, 'CH₃COO⁻', { s: 10.5, b: 1, c: C.or }) + box(80, 90, 34, 16, C.or2, C.or, 8) + T(97, 98.5, 'H⁺', { s: 10.5, b: 1, c: C.or });
    s += T(156, 98, '390.5', { s: 11, b: 1, c: C.or, a: 'end' });
    s += T(80, 122, 'values in 10⁻⁴ S m² mol⁻¹', { s: 10, c: C.mut });
    return F.svg(160, 130, s, 'Kohlrausch law: sodium acetate plus hydrochloric acid minus sodium chloride leaves acetic acid, 390.5');
  })();

  // 5. Daniell cell
  var daniell = (function () {
    var s = F.beakerFrag(8, 60, 62, 58, { level: 0.74 }) + F.beakerFrag(90, 60, 62, 58, { level: 0.74, fill: '#e3effd' });
    s += box(25, 40, 9, 66, '#9aa6bf', C.ink, 1) + box(126, 40, 9, 66, '#d9a066', C.ink, 1);
    s += F.path('M60 98 L60 56 Q60 46 70 46 L90 46 Q100 46 100 56 L100 98', { c: C.mut, w: 8 }) + F.path('M60 98 L60 56 Q60 46 70 46 L90 46 Q100 46 100 56 L100 98', { c: '#f3ead8', w: 5 });
    s += T(80, 36, 'salt bridge', { s: 10, c: C.mut });
    s += F.path('M29.5 40 L29.5 12 L70 12', { c: C.ink, w: 1.3 }) + F.path('M90 12 L130.5 12 L130.5 40', { c: C.ink, w: 1.3 });
    s += F.circ(80, 12, 10, { fill: '#fff', c: C.ink, w: 1.3 }) + T(80, 12.5, 'V', { s: 11, b: 1 });
    s += F.arrow(38, 21, 60, 21, { c: C.or, h: 5, w: 1.3 }) + T(49, 29, 'e⁻', { s: 10, b: 1, c: C.or });
    s += T(50, 108, 'Zn²⁺', { s: 10, b: 1, c: C.navy }) + T(110, 108, 'Cu²⁺', { s: 10, b: 1, c: C.navy });
    s += T(39, 127, 'Zn anode (−)', { s: 10, b: 1, c: C.navy }) + T(122, 127, 'Cu cathode (+)', { s: 10, b: 1, c: C.navy });
    return F.svg(160, 134, s, 'Daniell cell: zinc in zinc sulphate and copper in copper sulphate joined by a salt bridge; electrons flow from zinc to copper through the wire');
  })();

  // 6. standard hydrogen electrode
  var she = (function () {
    var s = F.beakerFrag(24, 50, 98, 62, { level: 0.8 });
    s += '<rect x="52" y="22" width="32" height="74" fill="#ffffff" fill-opacity=".55" stroke="none"/>';
    s += F.path('M52 96 L52 22 L84 22 L84 96', { c: C.navy, w: 1.5 }) + F.path('M52 34 L32 34', { c: C.navy, w: 1.5 }) + F.path('M52 40 L32 40', { c: C.navy, w: 1.5 });
    s += F.arrow(4, 37, 30, 37, { c: C.or, h: 5, w: 1.3 }) + T(4, 26, 'H₂, 1 atm', { s: 10, b: 1, c: C.or, a: 'start' });
    s += F.line(68, 8, 68, 82, { c: C.ink, w: 1.3 }) + box(61, 82, 14, 16, C.ink, C.ink, 1);
    s += bubble(58, 104) + bubble(79, 103) + bubble(56, 96, 1.8) + bubble(81, 95, 1.8);
    s += F.arrow(132, 88, 78, 88, { c: C.navy, h: 5, w: 1.2 }) + T(134, 88, 'Pt', { s: 11, b: 1, c: C.navy, a: 'start' });
    s += T(102, 104, '1 M H⁺', { s: 10, b: 1, c: C.navy });
    s += T(73, 124, 'E° = 0.00 V', { s: 11, b: 1, c: C.or });
    return F.svg(160, 132, s, 'standard hydrogen electrode: platinum black foil in 1 M acid with hydrogen gas at 1 atm bubbled over it');
  })();

  // 7. electrochemical series ladder
  var series = (function () {
    var R = [['Li⁺|Li', '−3.04'], ['Zn²⁺|Zn', '−0.76'], ['H⁺|H₂', '0.00'], ['Cu²⁺|Cu', '+0.34'], ['Ag⁺|Ag', '+0.80'], ['F₂|F⁻', '+2.87']], s = '', i, y;
    for (i = 0; i < R.length; i++) {
      y = 14 + i * 20;
      if (i === 2) s += box(26, y - 8, 98, 16, C.or2, C.or, 4, 1);
      s += T(78, y, R[i][0], { s: 10.5, b: 1, c: i === 2 ? C.or : C.navy, a: 'end' }) + T(86, y, R[i][1], { s: 10.5, b: i === 2 ? 1 : 0, c: i === 2 ? C.or : C.ink, a: 'start' });
    }
    s += F.arrow(12, 8, 12, 116, { c: C.bad, h: 6, w: 1.6 }) + V(20, 62, 'better oxidiser (left)', { s: 10, c: C.bad });
    s += F.arrow(140, 116, 140, 8, { c: C.ok, h: 6, w: 1.6 }) + V(150, 62, 'better reducer (right)', { s: 10, c: C.ok });
    s += T(78, 130, 'E° in volt, 298 K', { s: 10, c: C.mut });
    return F.svg(160, 136, s, 'part of the electrochemical series from lithium to fluorine: oxidising power increases downwards, reducing power increases upwards');
  })();

  // 8. Nernst: E against log Q is a straight line
  var nernst = (function () {
    var s = '', x0 = 50, y0 = 96;
    s += F.line(8, y0, 150, y0, { c: C.mut, w: 1.2 }) + F.line(x0, 116, x0, 8, { c: C.mut, w: 1.2 });
    s += '<path d="M152 ' + y0 + ' l-7 -3.5 v7 z M' + x0 + ' 6 l-3.5 7 h7 z" fill="' + C.mut + '"/>';
    s += T(44, 10, 'E', { s: 11, b: 1, it: 1, c: C.mut, a: 'end' }) + T(156, 86, 'log Q', { s: 10.5, c: C.mut, a: 'end' });
    s += F.line(20, 21.8, 128, 108.9, { c: C.navy, w: 2 });
    s += F.dot(x0, 46, C.or, 3.4) + T(44, 50, 'E°', { s: 11, b: 1, c: C.or, a: 'end' });
    s += F.dot(112, y0, C.or, 3.4) + T(106, 108, 'log K', { s: 10.5, b: 1, c: C.or, a: 'end' });
    s += T(104, 36, 'slope = −0.0591/n', { s: 10, b: 1, c: C.navy });
    s += T(45, 112, 'Q = 1', { s: 10, c: C.mut, a: 'end' });
    return F.svg(160, 124, s, 'cell emf against log Q: a straight line of slope minus 0.0591 over n, equal to E standard at Q = 1 and zero at Q = K');
  })();

  // 9. electrolysis of molten sodium chloride
  var elys = (function () {
    var s = F.beakerFrag(22, 40, 116, 70, { level: 0.8, fill: '#fbe9d4' });
    s += box(42, 30, 9, 62, '#9aa6bf', C.ink, 1) + box(109, 30, 9, 62, '#4a4f5c', C.ink, 1);
    s += F.path('M46.5 30 L46.5 14 L75 14', { c: C.ink, w: 1.3 }) + F.path('M113.5 30 L113.5 14 L85 14', { c: C.ink, w: 1.3 });
    s += F.line(75, 8, 75, 20, { c: C.ink, w: 1.6 }) + F.line(85, 3, 85, 25, { c: C.ink, w: 2.2 });
    s += T(66, 6, '−', { s: 12, b: 1, c: C.navy }) + T(94, 6, '+', { s: 12, b: 1, c: C.bad });
    s += F.arrow(76, 64, 56, 64, { c: C.navy, h: 5, w: 1.3 }) + T(84, 64, 'Na⁺', { s: 10.5, b: 1, c: C.navy, a: 'start' });
    s += F.arrow(84, 82, 104, 82, { c: C.bad, h: 5, w: 1.3 }) + T(76, 82, 'Cl⁻', { s: 10.5, b: 1, c: C.bad, a: 'end' });
    s += bubble(123, 74) + bubble(126, 64, 1.8) + bubble(122, 56, 1.6);
    s += T(80, 100, 'molten NaCl', { s: 10, c: C.mut });
    s += T(46, 122, 'cathode (−)', { s: 10, b: 1, c: C.navy }) + T(114, 122, 'anode (+)', { s: 10, b: 1, c: C.bad });
    return F.svg(160, 130, s, 'electrolysis of molten sodium chloride: sodium ions move to the negative cathode, chloride ions to the positive anode where chlorine is given off');
  })();

  // 10. Leclanche dry cell in section
  var dry = (function () {
    var s = '';
    s += box(16, 20, 60, 102, '#b8c0cf', C.ink, 4, 1.4);
    s += box(21, 25, 50, 92, '#efe3c6', C.ink, 3, 1);
    s += box(32, 25, 28, 92, '#3f3f46', C.ink, 2, 0.8);
    s += box(41, 14, 10, 103, '#6b6f7a', C.ink, 1, 1.1) + box(39, 10, 14, 6, '#d9a066', C.ink, 2, 1);
    function lead(x1, y1, x2, y2, t, c) { return F.line(x1, y1, x2, y2, { c: C.mut, w: 1 }) + F.dot(x1, y1, C.mut, 1.8) + T(x2 + 3, y2, t, { s: 10, b: 1, c: c || C.navy, a: 'start' }); }
    s += lead(46, 30, 88, 20, 'graphite (+)', C.bad) + lead(56, 60, 88, 48, 'MnO₂ + C') + lead(26, 82, 88, 76, 'NH₄Cl + ZnCl₂') + lead(18, 108, 88, 104, 'zinc can (−)');
    return F.svg(160, 128, s, 'Leclanche dry cell in section: zinc can, paste of ammonium chloride and zinc chloride, manganese dioxide with carbon, and a graphite rod');
  })();

  // 11. rusting under a water drop
  var rust = (function () {
    var s = '';
    s += box(8, 90, 144, 18, '#a7adb8', C.ink, 2, 1.2) + T(146, 99, 'iron', { s: 10, b: 1, c: C.ink, a: 'end' });
    s += F.path('M24 90 Q24 42 80 40 Q136 42 136 90 Z', { c: C.blue, w: 1.4, fill: C.water });
    s += F.arrow(14, 46, 30, 66, { c: C.blue, h: 5, w: 1.3 }) + F.arrow(146, 46, 130, 66, { c: C.blue, h: 5, w: 1.3 });
    s += T(14, 38, 'O₂', { s: 10.5, b: 1, c: C.blue }) + T(146, 38, 'O₂', { s: 10.5, b: 1, c: C.blue });
    s += T(80, 64, 'Fe²⁺', { s: 10.5, b: 1, c: C.navy }) + F.arrow(80, 86, 80, 72, { c: C.navy, h: 4, w: 1.2 });
    s += T(80, 121, 'anode: middle; cathode: edges', { s: 10, b: 1, c: C.navy });
    s += F.arrow(68, 101, 34, 101, { c: C.or, h: 5, w: 1.3 }) + F.arrow(92, 101, 126, 101, { c: C.or, h: 5, w: 1.3 }) + T(80, 101.5, 'e⁻', { s: 10, b: 1, c: C.or });
    [[36, 86], [41, 84], [46, 87], [114, 87], [119, 84], [124, 86]].forEach(function (p) { s += F.dot(p[0], p[1], '#a0522d', 2.6); });
    return F.svg(160, 128, s, 'rusting under a drop of water: iron dissolves at the middle of the drop (anode), electrons flow through the iron to the edges where oxygen is reduced and rust forms');
  })();

  window.TC12_SHEET = {
    id: 'u9',
    title: 'Electro Chemistry',
    sub: 'Conductance of solutions and Kohlrausch’s law; galvanic cells, electrode potentials, ΔG°, K and the Nernst equation; electrolysis, batteries and corrosion.',
    parts: [
      { name: 'Part A: Conductance of solutions', panels: [
        { name: 'Conductance, conductivity, cell constant', given: 'Ohm’s law: V = IR', fig: condCell,
          f: ['$R = \\rho\\frac{l}{A}$, so $\\kappa = \\frac{1}{\\rho} = \\frac{1}{R}\\times\\frac{l}{A}$', 'Cell constant $= \\frac{l}{A} = \\kappa R$, unit m⁻¹', 'Units: ρ in Ω m; conductance $\\frac{1}{R}$ in S (= Ω⁻¹); κ in S m⁻¹'],
          pts: ['Metals: electrons carry the current. Solutions: ions move both ways and the electrodes react', 'Electrolytic conductance rises with temperature; metallic conductance falls', '1 S cm⁻¹ = 100 S m⁻¹'] },
        { name: 'Molar and equivalent conductivity',
          f: ['$\\Lambda_m = \\frac{\\kappa\\times10^{-3}}{M}$ S m² mol⁻¹ (M in mol L⁻¹)', '$\\Lambda = \\frac{\\kappa\\times10^{-3}}{N}$ S m² (g equiv)⁻¹', '1 S cm² mol⁻¹ = 10⁻⁴ S m² mol⁻¹'],
          pts: ['The 10⁻³ turns litres into cubic metres', '0.01 M KCl, κ = 0.141 S m⁻¹: Λₘ = 1.41 × 10⁻² S m² mol⁻¹', 'N = M × total positive charge: 0.1 M CaCl₂ is 0.2 N, so Λ = Λₘ ÷ 2', 'Λₘ and Λ are equal only for 1:1 electrolytes such as NaCl'] },
        { name: 'Measuring conductivity', given: 'Wheatstone bridge, ac source', fig: bridge,
          f: ['Balance: $\\frac{P}{Q} = \\frac{R}{S}$, so $R = \\frac{P}{Q}\\times S$', 'Cell constant = κ(standard KCl) × R(KCl)', 'κ(sample) = cell constant ÷ R(sample)'],
          pts: ['ac, not dc: dc would electrolyse the solution and polarise the electrodes', 'Conductance rises with temperature and with the dielectric constant of the solvent', 'It falls with viscosity and with interionic attraction'] },
        { name: 'Effect of dilution', fig: dilution,
          f: ['On dilution κ falls, but Λₘ rises', 'Strong: $\\Lambda_m = \\Lambda_m^{\\circ} - k\\sqrt{C}$', 'Debye–Hückel–Onsager: $\\Lambda_m = \\Lambda_m^{\\circ} - (A + B\\Lambda_m^{\\circ})\\sqrt{C}$'],
          pts: ['Strong electrolyte: a straight line; extend it to C = 0 for Λ°ₘ', 'Weak electrolyte: Λₘ shoots up near C = 0, so Λ°ₘ cannot be found this way', 'Two retarding effects: relaxation (asymmetry) and electrophoretic'] },
        { name: 'Kohlrausch’s law', given: 'At infinite dilution', fig: kohl,
          f: ['$\\Lambda_m^{\\circ} = x\\lambda_{+}^{\\circ} + y\\lambda_{-}^{\\circ}$ for AₓBᵧ', 'Λ°ₘ(CH₃COOH) = Λ°ₘ(CH₃COONa) + Λ°ₘ(HCl) − Λ°ₘ(NaCl)', '$\\alpha = \\frac{\\Lambda_m}{\\Lambda_m^{\\circ}}$ and $K_a = \\frac{\\alpha^{2}C}{1-\\alpha}$', 'Solubility: $C = \\frac{\\kappa\\times10^{-3}}{\\Lambda_m^{\\circ}}$ mol L⁻¹, κ of water taken away first'],
          pts: ['λ° (× 10⁻⁴ S m² mol⁻¹): H⁺ 349.6, OH⁻ 199.1, Na⁺ 50.1, Cl⁻ 76.3, CH₃COO⁻ 40.9', 'Count each ion: Λ°ₘ(CaCl₂) = λ°(Ca²⁺) + 2λ°(Cl⁻)'] }
      ] },
      { name: 'Part B: Cells, potentials and electrolysis', panels: [
        { name: 'Daniell cell and cell notation', given: 'Zn | Zn²⁺ (1 M) || Cu²⁺ (1 M) | Cu', fig: daniell,
          f: ['Anode: Zn(s) → Zn²⁺(aq) + 2e⁻ (oxidation)', 'Cathode: Cu²⁺(aq) + 2e⁻ → Cu(s) (reduction)', 'Zn(s) + Cu²⁺(aq) → Zn²⁺(aq) + Cu(s), E° = 1.10 V'],
          pts: ['Anode on the left, cathode on the right; | is a phase boundary, || the salt bridge', 'Salt bridge (KCl or KNO₃ in agar gel) completes the circuit and keeps both solutions neutral', 'Galvanic cell: anode negative, cathode positive'] },
        { name: 'Electrode potential and the SHE', given: '1 M, 1 atm, 298 K', fig: she,
          f: ['$E^{\\circ}_{cell} = E^{\\circ}_{cathode} - E^{\\circ}_{anode}$ (both reduction potentials)', 'SHE: Pt | H₂ (1 atm) | H⁺ (1 M); 2H⁺(aq) + 2e⁻ ⇌ H₂(g), E° = 0.00 V'],
          pts: ['E°(Zn²⁺|Zn) = −0.76 V and E°(Cu²⁺|Cu) = +0.34 V: Daniell E° = 0.34 − (−0.76) = 1.10 V', 'Book form: E°cell = (E°ox)anode + (E°red)cathode gives the same answer', 'E° is intensive: never multiply it by the coefficients'] },
        { name: 'Electrochemical series', fig: series,
          f: ['Zn(s) + CuSO₄(aq) → ZnSO₄(aq) + Cu(s), E° = +1.10 V', 'Zn(s) + 2HCl(aq) → ZnCl₂(aq) + H₂(g)', 'Cl₂(g) + 2Br⁻(aq) → 2Cl⁻(aq) + Br₂(l), E° = +0.27 V'],
          pts: ['A metal displaces any metal below it (higher E°) from a solution of its salt', 'Metals with negative E° give H₂ with dilute acids; Cu (+0.34 V) does not', 'Positive E°cell: the reaction is spontaneous'] },
        { name: 'ΔG°, K and the Nernst equation', given: 'At 298 K, 2.303RT/F = 0.0591 V', fig: nernst,
          f: ['$\\Delta G^{\\circ} = -nFE^{\\circ}_{cell}$, F = 96500 C mol⁻¹', '$E^{\\circ}_{cell} = \\frac{0.0591}{n}\\log K$', '$E_{cell} = E^{\\circ}_{cell} - \\frac{0.0591}{n}\\log Q$', 'Daniell: $E = 1.10 - \\frac{0.0591}{2}\\log\\frac{[\\text{Zn}^{2+}]}{[\\text{Cu}^{2+}]}$'],
          pts: ['E° &gt; 0, ΔG° &lt; 0, K &gt; 1: spontaneous', 'Electrode Mⁿ⁺|M: $E = E^{\\circ} + \\frac{0.0591}{n}\\log[\\text{M}^{n+}]$; hydrogen electrode: E = −0.0591 pH', 'At equilibrium E = 0 and Q = K'] },
        { name: 'Electrolysis and Faraday’s laws', given: 'Electrolytic cell: anode +, cathode −', fig: elys,
          f: ['2NaCl(l) → 2Na(l) + Cl₂(g), electrolysis of molten NaCl', 'Cathode: Na⁺ + e⁻ → Na; anode: 2Cl⁻ → Cl₂ + 2e⁻', 'First law: $m = ZIt = \\frac{MIt}{nF}$, with Q = It', 'Second law: $\\frac{m_1}{m_2} = \\frac{E_1}{E_2}$ for the same charge'],
          pts: ['1 F = 96500 C = 1 mol of electrons: it deposits 1 g equivalent of any substance', 'n = charge on the ion: Ag⁺ 1, Cu²⁺ 2, Al³⁺ 3; O₂ needs 4e⁻ per molecule', 'Oxidation is still at the anode'] },
        { name: 'Batteries', fig: dry,
          f: ['Leclanche (about 1.5 V): Zn + 2NH₄⁺ + 2MnO₂ → Zn²⁺ + Mn₂O₃ + H₂O + 2NH₃', 'Mercury button (1.35 V): Zn(Hg) + HgO → ZnO + Hg', 'Lead storage, discharge (2 V): Pb + PbO₂ + 4H⁺ + 2SO₄²⁻ → 2PbSO₄ + 2H₂O', 'Lithium-ion: Li + CoO₂ → LiCoO₂; fuel cell: 2H₂ + O₂ → 2H₂O'],
          pts: ['Primary (not rechargeable): Leclanche, mercury button. Secondary: lead storage, lithium-ion', 'Lead cell: 38% H₂SO₄; both plates end as PbSO₄; charging reverses the reaction', 'H₂–O₂ fuel cell: gases fed in, KOH electrolyte, water as product (spacecraft)'] },
        { name: 'Corrosion of iron', fig: rust,
          f: ['Anode: 2Fe(s) → 2Fe²⁺(aq) + 4e⁻', 'Cathode: O₂(g) + 4H⁺(aq) + 4e⁻ → 2H₂O(l)', '2Fe + O₂ + 4H⁺ → 2Fe²⁺ + 2H₂O, E° = 0.44 + 1.23 = 1.67 V', '4Fe²⁺ + O₂ + 4H⁺ → 4Fe³⁺ + 2H₂O; 2Fe³⁺ + 4H₂O → Fe₂O₃·H₂O + 6H⁺'],
          pts: ['Rust is Fe₂O₃·xH₂O; rusting needs both air and water', 'Prevention: coating, galvanising (Zn), cathodic protection (Mg or Zn), passivation, alloying', 'The middle of the drop (less O₂) is the anode; rust appears near the edge'] }
      ] }
    ],
    boxes: [
      { kind: 'key', title: 'Know these cold', items: [
        'F = 96500 C mol⁻¹; at 298 K, 2.303RT/F = 0.0591 V',
        'E° (V): Li −3.04, Zn −0.76, Fe −0.44, H₂ 0.00, Cu +0.34, Ag +0.80, F₂ +2.87',
        'Daniell 1.10 V, Leclanche 1.5 V, mercury 1.35 V, lead cell 2 V, rusting 1.67 V',
        'Units: κ in S m⁻¹, Λₘ in S m² mol⁻¹, cell constant in m⁻¹',
        'Galvanic: anode −. Electrolytic: anode +. Oxidation is at the anode in both' ] },
      { kind: 'trick', title: 'Tricks and shortcuts', items: [
        'An Ox, Red Cat: anode oxidation, reduction cathode',
        'LOAN for a cell diagram: Left is Oxidation, Anode, Negative',
        'Right minus left: E°cell = E°(right) − E°(left)',
        'Λ°ₘ of a weak acid: its salt + a strong acid − the common salt',
        'Every tenfold change in Q moves E by 0.0591/n volt' ] },
      { kind: 'tip', title: 'Exam tips', items: [
        'Write both half-reactions, balance the electrons, then the overall reaction and n',
        'Formula, substitution with units, answer with unit: each step earns marks',
        'In Q, products over reactants; leave out solids and water',
        'Draw the Daniell cell, SHE, dry cell and lead storage cell with every label' ] },
      { kind: 'mistake', title: 'Common mistakes', items: [
        'Doubling E° of Ag⁺|Ag because two Ag⁺ ions react',
        'Leaving out the 10⁻³ in $\\Lambda_m = \\frac{\\kappa\\times10^{-3}}{M}$',
        'Using minutes, not seconds, in Q = It',
        'Extending the acetic acid graph to C = 0 to get Λ°ₘ',
        'Saying the salt bridge carries electrons: it carries ions',
        'Dropping the minus sign in ΔG° = −nFE°' ] }
    ]
  };
})();
