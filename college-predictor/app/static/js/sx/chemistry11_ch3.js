/* Chemistry Studio (Class 11), Chapter 3 Classification of Elements and Periodicity in Properties: Quick sheet, Tips and tricks and Infographic
   (drawn by static/js/studio_extras.js with the figure kit static/js/studio_figs.js; shapes in tools/studio_extras/check.js).
   Scope: the rationalised NCERT chapter and CBSE 2025-26 Unit 3, as on the lesson page static/js/chemistry11_ch3.js.
   Data (NCERT tables, as on the lesson page): atomic radii in pm, first ionisation enthalpies and electron gain enthalpies in kJ mol⁻¹,
   Pauling electronegativities; isoelectronic ionic radii are Pauling crystal radii. Bar and circle figures are drawn to scale. */
(function () {
  var F = window.SX_FIG, C = F.C, SB = C.f2, PB = C.or2, DB = '#d9efe3', FB = '#fbe7c2';
  function T(x, y, t, o) { return F.lab(x, y, t, Object.assign({ s: 11, c: C.navy, b: 1 }, o || {})); }
  function tile(x, y, w, h, fill, c) { return F.rect(x, y, w, h, { fill: fill, c: c || C.navy, w: 1.2, r: 4 }); }
  // a shaded ball of radius r for an atom or ion
  function ball(x, y, r, fill, c) { return F.circ(x, y, r, { fill: fill || C.f2, c: c || C.navy, w: 1.3 }) + '<circle cx="' + (x - r * 0.35).toFixed(1) + '" cy="' + (y - r * 0.35).toFixed(1) + '" r="' + (r * 0.25).toFixed(1) + '" fill="#ffffff" opacity=".7"/>'; }

  // ---- figures (each a function, so every place gets its own copy)
  function fTriad() {
    var s = '', el = [['Li', '7', 40], ['Na', '23', 100], ['K', '39', 160]];
    el.forEach(function (e, i) { s += tile(e[2] - 20, 12, 40, 40, i === 1 ? C.or2 : C.f1, i === 1 ? C.or : C.navy) + T(e[2], 28, e[0], { s: 14 }) + T(e[2], 44, e[1], { s: 10, b: 0, c: C.ink }); });
    s += F.path('M40 58 L40 66 L160 66 L160 58', { c: C.mut, w: 1.2 }) + F.line(100, 66, 100, 72, { c: C.mut, w: 1.2 }) + T(100, 84, '(7 + 39) ÷ 2 = 23', { s: 10.5, c: C.or });
    return F.svg(200, 94, s, 'Dobereiner triad lithium, sodium, potassium: the atomic mass of sodium, 23, is the mean of 7 and 39');
  }
  function fTable(big) {
    var cs = 10, x0 = 18, y0 = 16, s = '', p, g;
    function cell(p, g, fill) { s += F.rect(x0 + (g - 1) * cs, y0 + (p - 1) * cs, cs, cs, { fill: fill, c: '#ffffff', w: 0.8 }); }
    for (p = 1; p <= 7; p++) {
      for (g = 1; g <= 18; g++) {
        if (p === 1 && g !== 1 && g !== 18) continue;
        if ((p === 2 || p === 3) && g > 2 && g < 13) continue;
        cell(p, g, p === 1 && g === 18 ? SB : g <= 2 ? SB : g <= 12 ? DB : PB);
      }
      s += T(x0 - 7, y0 + (p - 0.5) * cs, String(p), { s: 7.5, b: 0, c: C.mut });
    }
    for (g = 0; g < 14; g++) { s += F.rect(x0 + (g + 3) * cs, y0 + 7.6 * cs, cs, cs, { fill: FB, c: '#ffffff', w: 0.8 }) + F.rect(x0 + (g + 3) * cs, y0 + 8.6 * cs, cs, cs, { fill: FB, c: '#ffffff', w: 0.8 }); }
    s += T(x0 + cs, y0 + 4.5 * cs, 's', { s: 12 }) + T(x0 + 7 * cs, y0 + 5 * cs, 'd', { s: 12, c: C.ok }) + T(x0 + 15 * cs, y0 + 3.5 * cs, 'p', { s: 12, c: C.or }) + T(x0 + 10 * cs, y0 + 8.6 * cs, 'f', { s: 12, c: C.amber });
    s += T(x0 + 1.5 * cs, y0 + 8.1 * cs, '4f', { s: 8, b: 0, c: C.mut }) + T(x0 + 1.5 * cs, y0 + 9.1 * cs, '5f', { s: 8, b: 0, c: C.mut }) + T(x0 + 9 * cs, y0 - 9, 'groups 1 to 18', { s: 8.5, b: 0, c: C.mut });
    var label = 'the long form of the periodic table: 7 periods and 18 groups in four blocks, s on the left, d in the middle, p on the right and f below';
    return big ? F.svg(240, 140, '<g transform="scale(1.2)">' + s + '</g>', label) : F.svg(200, 117, s, label);
  }
  function fTrend(big) {
    var s = F.rect(40, 34, 150, 80, { fill: '#f7f9fe', c: C.navy, w: 1.4, r: 6 }) +
      F.arrow(44, 24, 186, 24, { c: C.or, w: 2, h: 7 }) + T(115, 11, 'across: radius falls, IE and EN rise', { s: 9, b: 0, c: C.or }) +
      F.arrow(28, 38, 28, 110, { c: C.navy, w: 2, h: 7 }) + '<text x="16" y="74" fill="' + C.navy + '" font-size="9.5" font-weight="700" text-anchor="middle" transform="rotate(-90 16 74)">down: radius rises</text>' +
      F.path('M110 114 L110 98 L124 98 L124 82 L138 82 L138 66 L152 66 L152 50 L166 50 L166 34', { c: C.amber, w: 2 }) +
      T(74, 70, 'metals', { s: 10.5, c: C.navy }) + T(74, 84, 'low IE, low EN', { s: 8.5, b: 0, c: C.ink }) + T(177, 58, 'non-', { s: 10, c: C.or }) + T(177, 69, 'metals', { s: 10, c: C.or }) +
      T(100, 124, 'metalloids along the zig-zag line', { s: 9, b: 0, c: C.amber });
    var label = 'periodic trends: across a period the radius falls while ionisation enthalpy and electronegativity rise; down a group the radius rises; metals lie left, non-metals right';
    return big ? F.svg(240, 158, '<g transform="scale(1.1)">' + s + '</g>', label) : F.svg(212, 132, s, label);
  }
  function fRadiusP2() {
    var d = [['Li', 152], ['Be', 111], ['B', 88], ['C', 77], ['N', 74], ['O', 66], ['F', 64]], k = 0.1, x = 10, s = '';
    d.forEach(function (e, i) { var r = e[1] * k; x += r; s += ball(x, 34, r, i === 0 ? C.or2 : C.f2, i === 0 ? C.or : C.navy) + T(x, 62, e[0], { s: 10 }) + T(x, 74, String(e[1]), { s: 8.5, b: 0, c: C.mut }); x += r + 6; });
    s += F.arrow(20, 88, 176, 88, { c: C.or, w: 1.4, h: 6 }) + T(98, 99, 'period 2: atomic radius falls (pm)', { s: 9, b: 0, c: C.ink });
    return F.svg(196, 106, s, 'atomic radii across period 2 drawn to scale: lithium 152 pm down to fluorine 64 pm');
  }
  function fIons() {
    var k = 0.11, s = ball(30, 40, 186 * k) + F.arrow(53, 40, 65, 40, { c: C.or, w: 1.4, h: 5 }) + ball(78, 40, 95 * k, C.or2, C.or) +
      ball(124, 40, 99 * k) + F.arrow(137, 40, 148, 40, { c: C.or, w: 1.4, h: 5 }) + ball(170, 40, 181 * k, C.or2, C.or);
    s += T(59, 26, '−e⁻', { s: 8.5, b: 0, c: C.or }) + T(142, 26, '+e⁻', { s: 8.5, b: 0, c: C.or });
    [['Na', 30, 186], ['Na⁺', 78, 95], ['Cl', 124, 99], ['Cl⁻', 170, 181]].forEach(function (e) { s += T(e[1], 74, e[0], { s: 10 }) + T(e[1], 86, e[2] + ' pm', { s: 8.5, b: 0, c: C.mut }); });
    return F.svg(200, 94, s, 'drawn to scale: a sodium atom of 186 pm shrinks to a 95 pm sodium ion; a chlorine atom of 99 pm grows to a 181 pm chloride ion');
  }
  function fIso() {
    var d = [['N³⁻', 7, 171], ['O²⁻', 8, 140], ['F⁻', 9, 136], ['Na⁺', 11, 95], ['Mg²⁺', 12, 65], ['Al³⁺', 13, 50]], k = 0.09, x = 8, s = '';
    var pr = 0;
    d.forEach(function (e, i) { var r = e[2] * k; x = i ? x + Math.max(pr + r + 9, 30) : x + r; pr = r; s += ball(x, 30, r) + T(x, 58, e[0], { s: 9.5 }) + T(x, 70, 'Z ' + e[1], { s: 8, b: 0, c: C.mut }); });
    s += T(100, 86, '10 electrons each: more protons, smaller', { s: 8.5, b: 0, c: C.or });
    return F.svg(200, 94, s, 'isoelectronic ions with 10 electrons drawn to scale: nitride 171 pm, oxide 140, fluoride 136, sodium 95, magnesium 65, aluminium 50 pm');
  }
  function fIEplot() {
    var ie = [1312, 2372, 520, 899, 801, 1086, 1402, 1314, 1681, 2080, 496, 737, 577, 786, 1012, 1000, 1251, 1520, 419, 590], X = function (z) { return 36 + (z - 1) * 8.6; }, Y = function (v) { return 106 - v / 2400 * 90; };
    var pts = ie.map(function (v, i) { return [X(i + 1), Y(v)]; }), d = 'M' + pts.map(function (p) { return p[0].toFixed(1) + ' ' + p[1].toFixed(1); }).join(' L'), s = F.path(d, { c: C.or, w: 1.6 });
    pts.forEach(function (p) { s += F.dot(p[0], p[1], C.navy, 2.2); });
    [[2, 'He', -9], [10, 'Ne', -9], [18, 'Ar', -9], [3, 'Li', 10], [11, 'Na', 10], [19, 'K', 10]].forEach(function (q) { s += T(X(q[0]), Y(ie[q[0] - 1]) + q[2], q[1], { s: 9, c: q[2] < 0 ? C.or : C.navy }); });
    return F.axes({ w: 212, h: 128, ox: 30, oy: 106, x: 'atomic number, Z = 1 to 20', y: 'IE₁', label: 'first ionisation enthalpy against atomic number for hydrogen to calcium: peaks at the noble gases He, Ne, Ar and dips at the alkali metals Li, Na, K', extra: s });
  }
  function fIEjump() {
    var v = [737, 1451, 7733], s = F.line(24, 100, 186, 100, { c: C.mut, w: 1.2 }), k = 80 / 7733;
    v.forEach(function (e, i) { var x = 40 + i * 50, h = e * k; s += F.rect(x, 100 - h, 30, h, { fill: i === 2 ? C.or2 : C.f1, c: i === 2 ? C.or : C.navy, w: 1.3 }) + T(x + 15, 100 - h - 8, String(e), { s: 9.5, c: i === 2 ? C.or : C.navy }) + T(x + 15, 110, ['IE₁', 'IE₂', 'IE₃'][i], { s: 9.5, b: 0, c: C.ink }); });
    s += T(105, 124, 'Mg: big jump after 2 electrons, so group 2', { s: 9, b: 0, c: C.or });
    return F.svg(210, 132, s, 'successive ionisation enthalpies of magnesium, 737, 1451 and 7733 kJ per mol, drawn to scale: the jump after the second electron shows two valence electrons');
  }
  function fEGE() {
    var d = [['F', 328], ['Cl', 349], ['Br', 325], ['I', 295]], k = 76 / 349, s = F.line(20, 22, 184, 22, { c: C.mut, w: 1.2 });
    d.forEach(function (e, i) { var x = 30 + i * 40, h = e[1] * k, hot = e[0] === 'Cl'; s += F.rect(x, 22, 26, h, { fill: hot ? C.or2 : C.f1, c: hot ? C.or : C.navy, w: 1.3 }) + T(x + 13, 12, e[0], { s: 10.5, c: hot ? C.or : C.navy }) + T(x + 13, 22 + h + 9, '−' + e[1], { s: 9, b: 0, c: C.ink }); });
    s += T(102, 122, 'kJ mol⁻¹: chlorine is the most negative', { s: 9, b: 0, c: C.or });
    return F.svg(204, 130, s, 'electron gain enthalpies of the halogens drawn to scale downward: fluorine −328, chlorine −349, bromine −325, iodine −295 kJ per mol');
  }
  function fEN() {
    var d = [['Li', 1.0], ['Be', 1.5], ['B', 2.0], ['C', 2.5], ['N', 3.0], ['O', 3.5], ['F', 4.0]], s = F.line(14, 96, 190, 96, { c: C.mut, w: 1.2 });
    d.forEach(function (e, i) { var x = 22 + i * 24, h = e[1] * 18; s += F.rect(x, 96 - h, 16, h, { fill: i === 6 ? C.or2 : C.f1, c: i === 6 ? C.or : C.navy, w: 1.2 }) + T(x + 8, 96 - h - 7, e[1].toFixed(1), { s: 8.5, b: 0, c: C.ink }) + T(x + 8, 106, e[0], { s: 9.5 }); });
    s += T(100, 120, 'Pauling electronegativity, period 2', { s: 9, b: 0, c: C.mut });
    return F.svg(200, 128, s, 'Pauling electronegativity across period 2 drawn to scale, rising by 0.5 a step from lithium 1.0 to fluorine 4.0');
  }
  function fOxides() {
    var ox = ['Na₂O', 'MgO', 'Al₂O₃', 'SiO₂', 'P₄O₁₀', 'SO₃', 'Cl₂O₇'], s = '';
    ox.forEach(function (o, i) { var f = i < 2 ? SB : i === 2 ? FB : PB, c = i < 2 ? C.navy : i === 2 ? C.amber : C.or; s += tile(6 + i * 29, 16, 28, 26, f, c) + T(20 + i * 29, 29, o, { s: 8.5, c: C.ink }); });
    s += T(35, 54, 'basic', { s: 9, c: C.navy }) + T(78.5, 54, 'amphoteric', { s: 9, c: C.amber }) + T(165.5, 54, 'acidic', { s: 9, c: C.or });
    s += F.arrow(16, 70, 204, 70, { c: C.or, w: 1.4, h: 6 }) + T(110, 82, 'period 3 oxides: more acidic to the right', { s: 9, b: 0, c: C.ink });
    return F.svg(216, 90, s, 'the highest oxides of period 3: sodium and magnesium oxides are basic, aluminium oxide amphoteric, and the oxides of silicon, phosphorus, sulfur and chlorine acidic');
  }
  function fIUPAC() {
    var r = ['nil', 'un', 'bi', 'tri', 'quad', 'pent', 'hex', 'sept', 'oct', 'enn'], s = '';
    r.forEach(function (t, i) { var x = 6 + (i % 5) * 38, y = 4 + Math.floor(i / 5) * 30; s += tile(x, y, 36, 26, i === 1 || i === 4 ? C.or2 : C.f1, i === 1 || i === 4 ? C.or : C.navy) + T(x + 7, y + 8, String(i), { s: 9, c: C.or }) + T(x + 20, y + 17, t, { s: 9.5 }); });
    s += T(100, 76, '114: un + un + quad + ium', { s: 9.5, c: C.ink }) + T(100, 90, '= ununquadium, Uuq (now flerovium, Fl)', { s: 9, b: 0, c: C.or });
    return F.svg(200, 98, s, 'IUPAC roots for the digits 0 to 9, nil, un, bi, tri, quad, pent, hex, sept, oct, enn; element 114 is ununquadium, Uuq');
  }
  function fDiagonal() {
    var s = '', r1 = ['Li', 'Be', 'B', 'C'], r2 = ['Na', 'Mg', 'Al', 'Si'];
    r1.forEach(function (e, i) { s += tile(30 + i * 34, 14, 30, 24, C.f1) + T(45 + i * 34, 26, e, { s: 10.5 }); });
    r2.forEach(function (e, i) { s += tile(30 + i * 34, 46, 30, 24, i ? C.or2 : C.f1, i ? C.or : C.navy) + T(45 + i * 34, 58, e, { s: 10.5, c: i ? C.or : C.navy }); });
    [0, 1, 2].forEach(function (i) { s += F.arrow(56 + i * 34, 34, 68 + i * 34, 48, { c: C.ok, w: 1.6, h: 5 }); });
    s += T(100, 86, 'Li and Mg, Be and Al, B and Si', { s: 9.5, b: 0, c: C.ok });
    return F.svg(200, 94, s, 'diagonal relationship: lithium resembles magnesium, beryllium resembles aluminium and boron resembles silicon');
  }

  window.SX = {
    studio: 'chemistry11', id: 'ch3',

    sheet: {
      title: 'Classification of Elements and Periodicity in Properties',
      sub: 'The periodic table, blocks, IUPAC names and the periodic trends in size, ionisation enthalpy, electron gain enthalpy, electronegativity and valency.',
      parts: [
        { name: 'Building the table', panels: [
          { name: 'Early classification', fig: fTriad(),
            pts: ['Döbereiner: triads; Newlands: octaves (true up to Ca)', 'Mendeleev (1869): by atomic mass, but chemistry first; left gaps', 'Eka-aluminium became gallium; eka-silicon became germanium'] },
          { name: 'Modern periodic law', fig: fTable(), f: ['$\\sqrt{\\nu} \\propto Z$ (Moseley)'],
            pts: ['Properties are periodic functions of atomic number', '7 periods, 18 groups; period sizes 2, 8, 8, 18, 18, 32, 32', 'Period number = $n$ of the outermost shell'] },
          { name: 'Locating an element', f: ['s-block: group = ns electrons', 'p-block: group = 10 + ns + np electrons', 'd-block: group = (n−1)d + ns electrons'],
            pts: ['Block = subshell that gets the last electron', 'Z = 26: [Ar] 3d⁶ 4s², period 4, d-block, group 8 (iron)', 'f-block: lanthanoids and actinoids, placed below'] },
          { name: 'Names for Z above 100', fig: fIUPAC(),
            pts: ['One root per digit, then -ium; three-letter symbol', 'bi and tri drop the i before -ium: 112 is ununbium, Uub', 'Temporary names; elements 101 to 118 now have official names'] }
        ] },
        { name: 'Periodic trends', panels: [
          { name: 'Atomic radius', fig: fRadiusP2(), f: ['covalent radius $= \\dfrac{d_{A-A}}{2}$'],
            pts: ['Falls across a period: more nuclear charge, same shell', 'Rises down a group: a new shell each time', 'Noble gases: van der Waals radii, not comparable'] },
          { name: 'Ionic radius', fig: fIso(),
            pts: ['Cation smaller than its atom; anion larger (Na 186, Na⁺ 95; F 64, F⁻ 136 pm)', 'Isoelectronic: more protons, smaller ion'] },
          { name: 'Ionisation enthalpy', given: 'gaseous atom, ground state', fig: fIEplot(), f: ['$\\text{X(g)} \\rightarrow \\text{X}^{+}\\text{(g)} + e^{-}$', '$\\Delta_i H_1 \\lt \\Delta_i H_2 \\lt \\Delta_i H_3$'],
            pts: ['Rises across a period, falls down a group', 'Exceptions: Be > B and N > O (Mg > Al, P > S)'] },
          { name: 'Electron gain enthalpy', fig: fEGE(), f: ['$\\text{X(g)} + e^{-} \\rightarrow \\text{X}^{-}\\text{(g)}$'],
            pts: ['Negative when energy is released; halogens most negative', 'Cl (−349) more negative than F (−328); S (−200) than O (−141)', 'Noble gases positive; second EGE of O is positive'] },
          { name: 'Electronegativity', fig: fEN(),
            pts: ['Pull of an atom in a bond on shared electrons; no unit', 'Rises across a period, falls down a group; F 4.0 highest', 'High EN: non-metal; low EN: metal'] },
          { name: 'Valency and oxides', fig: fOxides(), f: ['valency = valence electrons, or 8 − valence electrons'],
            pts: ['Same group, same valency (NaCl, KCl)', 'Na₂O basic, Al₂O₃ amphoteric, Cl₂O₇ acidic'] },
          { name: 'Second period and diagonal pairs', fig: fDiagonal(),
            pts: ['Li to F: small size, high EN, no d orbitals, at most 4 bond pairs', 'Diagonal relationship: Li-Mg, Be-Al, B-Si'] },
          { name: 'Trends at a glance', fig: fTrend(),
            pts: ['Metallic character rises down a group and falls across a period', 'Reactivity: metals rise down a group, non-metals fall'] }
        ] }
      ],
      boxes: [
        { kind: 'trick', title: 'Quick tricks', items: ['Across: nuclear charge wins. Down: a new shell wins', 'Half-filled and full subshells resist losing an electron', 'The big jump in successive IE counts the valence electrons'] },
        { kind: 'mistake', title: 'Common mistakes', items: ['Saying fluorine has the most negative electron gain enthalpy', 'Saying O has a higher IE₁ than N', 'Comparing a noble gas van der Waals radius with covalent radii', 'Writing 112 as ununbiium'] },
        { kind: 'key', title: 'Exam focus', items: ['CBSE: trends with reasons, isoelectronic order, IUPAC names, locating elements', 'JEE Main and NEET: order of IE, EGE and radius with the exceptions'] }
      ]
    },

    tips: {
      title: 'Classification of Elements and Periodicity in Properties',
      tagline: 'Two forces explain every trend: the pull of the nucleus and the number of shells.',
      about: { text: 'The periodic table orders elements by atomic number, so elements with the same outer configuration fall in the same group. Across a period the nuclear charge rises while the shell stays the same: atoms shrink and hold their electrons harder. Down a group a new shell is added: atoms grow and let go more easily.', fig: fTrend() },
      example: { text: 'Arrange Mg²⁺, O²⁻, Na⁺, F⁻ and N³⁻ by size. All have 10 electrons. Protons: Mg 12, Na 11, F 9, O 8, N 7. More protons pull the same electrons closer, so Mg²⁺ $\\lt$ Na⁺ $\\lt$ F⁻ $\\lt$ O²⁻ $\\lt$ N³⁻.', fig: fIso() },
      remember: ['Write the configuration before any trend question', 'Same shell: compare nuclear charge. New shell: compare shells', 'Learn the exceptions: Be/B, N/O, Cl/F (and Ga/Al, JEE)'],
      tips: [
        { icon: 'search', col: 'navy', title: 'Locate from Z', how: 'Write the configuration. Period = highest $n$. Block = subshell filled last. Then use the group rule for that block.', fig: fTable(),
          ex: ['Z = 26: [Ar] 3d⁶ 4s², period 4, d-block, group $6 + 2 = 8$', '4s² 4p⁴: period 4, p-block, group $10 + 2 + 4 = 16$ (selenium)'] },
        { icon: 'pencil', col: 'or', title: 'IUPAC names digit by digit', how: 'One root for each digit, then -ium. Drop the i of bi and tri before -ium, and the last n of enn before nil.', fig: fIUPAC(),
          ex: ['107: un + nil + sept + ium = unnilseptium, Uns (bohrium)', '112: ununbium, Uub; 120: unbinilium, Ubn'] },
        { icon: 'ruler', col: 'teal', title: 'Radius from bond length', how: 'Covalent radius is half the distance between two identical bonded atoms. Subtract a known radius to find another.', fig: fRadiusP2(),
          ex: ['Cl-Cl = 198 pm, so r(Cl) = 99 pm', 'C-Cl = 176 pm, so r(C) ≈ 176 − 99 = 77 pm'] },
        { icon: 'scale', col: 'ok', title: 'Atom or ion?', how: 'Losing electrons shrinks an atom; gaining them swells it. For the same element, more positive charge means a smaller ion.', fig: fIons(),
          ex: ['Na 186 pm, Na⁺ 95 pm; Cl 99 pm, Cl⁻ 181 pm', 'Fe³⁺ is smaller than Fe²⁺'] },
        { icon: 'graph', col: 'vio', title: 'Two dents in the IE line', how: 'IE rises across a period, but dips after a full s subshell and after a half-filled p subshell.', fig: fIEplot(),
          ex: ['Be 899 > B 801: B loses a 2p electron, shielded by 2s²', 'N 1402 > O 1314: O loses a paired 2p electron'] },
        { icon: 'bolt', col: 'amber', title: 'The big jump counts valence electrons', how: 'Look down the successive ionisation enthalpies. The electrons removed before the huge jump are the valence electrons.', fig: fIEjump(),
          ex: ['Mg: 737, 1451, 7733 kJ mol⁻¹: jump after 2, so group 2', 'Na: 496, then 4562: jump after 1, so group 1'] },
        { icon: 'target', col: 'or', title: 'Chlorine wins the electron', how: 'Electron gain enthalpy gets more negative across a period, but F and O are so small that the new electron is repelled.', fig: fEGE(),
          ex: ['Cl −349 is more negative than F −328', 'S −200 is more negative than O −141 kJ mol⁻¹'] },
        { icon: 'compass', col: 'navy', title: 'Top right grabs, bottom left gives', how: 'Electronegativity rises towards fluorine at the top right. Caesium at the bottom left has the lowest value.', fig: fEN(),
          ex: ['Si 1.8 $\\lt$ C 2.5 $\\lt$ N 3.0 $\\lt$ O 3.5', 'K is more metallic than Mg: IE 419 against 737 kJ mol⁻¹'] },
        { icon: 'flask', col: 'teal', title: 'Oxides from basic to acidic', how: 'Metal oxides on the left give bases with water; non-metal oxides on the right give acids. Al₂O₃ reacts with both acids and bases.', fig: fOxides(),
          ex: ['Na₂O + H₂O → 2NaOH (basic)', 'Cl₂O₇ + H₂O → 2HClO₄ (acidic)'] }
      ],
      types: { title: 'The four blocks', items: [
        { name: 's-block', note: 'groups 1 and 2; ns¹ to ns²; reactive metals' },
        { name: 'p-block', note: 'groups 13 to 18; ns² np¹ to ns² np⁶' },
        { name: 'd-block', note: 'groups 3 to 12; (n−1)d¹⁻¹⁰ ns⁰⁻²; transition metals' },
        { name: 'f-block', note: 'lanthanoids and actinoids; (n−2)f¹⁻¹⁴ (n−1)d⁰⁻¹ ns²' }
      ] },
      checklist: ['Can you state the modern periodic law and say why atomic number replaced mass?', 'Can you find the period, block and group from Z?', 'Can you write the IUPAC name and symbol for Z above 100?', 'Can you explain the trends in atomic and ionic radius?', 'Can you explain Be > B and N > O in ionisation enthalpy?', 'Can you explain why Cl has a more negative electron gain enthalpy than F?', 'Can you classify period 3 oxides as basic, amphoteric or acidic?'],
      motto: 'Nuclear pull across, new shells down.'
    },

    map: {
      title: 'Classification of Elements and Periodicity in Properties',
      theme: 'Repeating configurations make repeating properties',
      big: 'When elements are arranged by atomic number, the outer electronic configuration repeats every period. So size, ionisation enthalpy, electron gain enthalpy, electronegativity and valency repeat too, and change smoothly across a period and down a group.',
      hub: { name: 'Periodic trends', fig: fTrend(true),
        f: ['Properties are periodic functions of $Z$', 'Across: radius falls; IE and EN rise; EGE more negative', 'Down: radius rises; IE and EN fall'] },
      nodes: [
        { name: 'Early tables', fig: fTriad(), key: 'Triads, octaves, Mendeleev', note: 'Mendeleev\'s gaps predicted Ga and Ge.' },
        { name: 'Modern table', fig: fTable(), key: '7 periods, 18 groups, 4 blocks', note: 'Period = outermost $n$; block = last subshell.' },
        { name: 'IUPAC names', fig: fIUPAC(), key: 'Roots + ium', note: 'Temporary names for Z above 100.' },
        { name: 'Atomic and ionic size', fig: fIons(), key: 'Cation smaller, anion larger', note: 'Isoelectronic: more protons, smaller.' },
        { name: 'Ionisation enthalpy', fig: fIEplot(), key: 'Be > B, N > O', note: 'Highest for noble gases, lowest for alkali metals.' },
        { name: 'Electron gain enthalpy', fig: fEGE(), key: 'Cl most negative', note: 'Noble gases positive.' },
        { name: 'Electronegativity', key: 'F 4.0 highest', note: 'Rises across, falls down; decides bond polarity.' },
        { name: 'Valency and oxides', fig: fOxides(), key: 'Basic to acidic across', note: 'Same group, same valency.' }
      ],
      links: [[0, 1, 'atomic number replaced mass'], [1, 2, 'heavy elements named by'], [1, 3, 'configuration sets'], [3, 4, 'smaller atoms hold electrons harder'], [4, 6, 'like IE, electronegativity'], [5, 6, 'free atom; EN is for a bonded atom'], [6, 7, 'low EN means metals and basic oxides']],
      flow: { title: 'How to answer a trend question', steps: ['Place each element: period and group', 'Same period: compare nuclear charge', 'Same group: compare the number of shells', 'Check the exceptions: Be/B, N/O, Cl/F (Ga/Al for JEE)', 'Write the order with a one-line reason'] },
      numbers: [['118', 'elements with official names'], ['2, 8, 8, 18, 18, 32, 32', 'elements in periods 1 to 7'], ['2372 kJ mol⁻¹', 'IE₁ of helium, the highest'], ['−349 kJ mol⁻¹', 'electron gain enthalpy of chlorine'], ['4.0', 'electronegativity of fluorine'], ['262 pm', 'atomic radius of caesium']],
      connect: { before: ['Chapter 2: electronic configuration'], after: ['Chapter 4: ionic and covalent bonding', 'Class 12: p-, d- and f-block elements'] }
    }
  };
})();
