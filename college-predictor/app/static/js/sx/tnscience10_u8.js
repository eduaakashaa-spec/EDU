/* Science Studio (TN Class 10), Unit 8 Periodic Classification of Elements: Tips and tricks and Infographic
   (drawn by static/js/studio_extras.js with the figure kit static/js/studio_figs.js; shapes in tools/studio_extras/check.js).
   Tamil Nadu State Board Science, Class 10, Unit 8, and the lesson page static/js/tnscience10_u8.js: the modern periodic table and its
   trends, then metallurgy (aluminium, copper, iron), alloys and corrosion. Every equation is balanced. The ion sizes are drawn to one scale
   (Na 186 pm, Na⁺ 102 pm, Cl 99 pm, Cl⁻ 181 pm) and the covalent radius picture to scale. Every figure is a function. Flat fills only. */
(function () {
  var F = window.SX_FIG, C = F.C;
  function n(v) { return Math.round(v * 10) / 10; }
  function T(x, y, t, o) { return F.lab(x, y, t, Object.assign({ s: 11, c: C.navy, b: 1 }, o || {})); }
  function N(x, y, t, o) { return F.lab(x, y, t, Object.assign({ s: 10, c: C.ink }, o || {})); }
  var CU = '#d9a066';
  function disc(x, y, r, fill, edge, t, s) { return '<circle cx="' + n(x) + '" cy="' + n(y) + '" r="' + n(r) + '" fill="' + fill + '" stroke="' + edge + '" stroke-width="1.3"/>' + (t ? F.lab(x, y + 0.5, t, { s: s || 10, b: 1, c: edge }) : ''); }

  // ---- figures (each a function: call it where it is shown)
  // outline of the modern periodic table: 18 groups, 7 periods, s, p, d and f blocks
  function figTable() {
    var k = 11, x0 = 24, y0 = 24, s = '', B = { s: [C.or2, C.or], p: [C.ok2, C.ok], d: [C.f2, C.navy], f: ['#f3ead8', C.amber] };
    function cell(g, p, b) { s += F.rect(x0 + (g - 1) * k, y0 + (p - 1) * k, k, k, { fill: B[b][0], c: C.paper, w: 1 }); }
    var g, p;
    for (p = 1; p <= 7; p++) for (g = 1; g <= 18; g++) {
      if (p === 1 && g !== 1 && g !== 18) continue;
      if (p <= 3 && g >= 3 && g <= 12) continue;
      cell(g, p, g <= 2 || (p === 1 && g === 1) ? 's' : g >= 13 ? 'p' : 'd');
    }
    for (p = 0; p < 2; p++) for (g = 0; g < 14; g++) s += F.rect(x0 + (g + 2) * k, y0 + 7 * k + 6 + p * k, k, k, { fill: B.f[0], c: C.paper, w: 1 });
    s += T(x0 + k, y0 + 4.5 * k, 's', { s: 13, c: C.or }) + T(x0 + 15 * k, y0 + 4.5 * k, 'p', { s: 13, c: C.ok }) + T(x0 + 7 * k, y0 + 5 * k, 'd', { s: 13 }) + T(x0 + 9 * k, y0 + 8 * k + 6, 'f', { s: 13, c: C.amber });
    s += N(x0 + 0.5 * k, y0 - 7, '1', { s: 9 }) + N(x0 + 1.5 * k, y0 + 0.5 * k, '2', { s: 9 }) + N(x0 + 12.5 * k, y0 + 0.5 * k, '13', { s: 9 }) + N(x0 + 17.5 * k, y0 - 7, '18', { s: 9 });
    for (p = 1; p <= 7; p++) s += N(x0 - 9, y0 + (p - 0.5) * k, String(p), { s: 9, c: C.mut });
    s += N(x0 + 6.5 * k, y0 + 1.5 * k, '18 groups, 7 periods', { s: 9.5, c: C.mut });
    return F.svg(232, 132, s, 'outline of the modern periodic table: 18 vertical groups and 7 horizontal periods; the s block is groups 1 and 2, the p block groups 13 to 18, the d block groups 3 to 12, and the f block is the two rows set below');
  }
  // trends: atoms shrink across period 2 and grow down group 1 (sizes show the trend, not a scale)
  function figTrends() {
    var s = '', row = [['Li', 14], ['Be', 11.5], ['B', 10], ['C', 9], ['N', 8.5], ['O', 8], ['F', 7.5]], x = 24, i;
    for (i = 0; i < row.length; i++) { if (i) x += row[i - 1][1] + row[i][1] + 6; s += disc(x, 34, row[i][1], C.f1, C.navy, row[i][0], 9.5); }
    s += F.arrow(12, 58, 186, 58, { c: C.or, h: 6 }) + N(100, 70, 'across a period: radius falls', { b: 1, c: C.or }) + N(100, 84, 'IE, EA and EN rise');
    var col = [['Li', 14, 34], ['Na', 17, 71], ['K', 20, 114]];
    col.forEach(function (c) { s += disc(222, c[2], c[1], C.f1, C.navy, c[0], 10); });
    s += F.arrow(252, 20, 252, 130, { c: C.navy, h: 6 }) + N(150, 102, 'down a group:', { b: 1, c: C.navy }) + N(150, 116, 'radius rises') + N(150, 130, 'IE, EA and EN fall');
    return F.svg(260, 140, s, 'periodic trends: across period 2 from lithium to fluorine the atoms get smaller and ionisation energy, electron affinity and electronegativity rise; down group 1 from lithium to potassium the atoms get bigger and these fall');
  }
  // Bohr shells for an element: cfg like [2, 8, 2]
  function figShells(sym, Z, cfg) {
    var cx = 58, cy = 62, s = disc(cx, cy, 13, '#ffdede', C.bad, Z + 'p', 9), sh = cfg.length, v = cfg[sh - 1], grp = v <= 2 ? v : 10 + v;
    cfg.forEach(function (c, i) {
      var r = 23 + i * 11.5, j;
      s += F.circ(cx, cy, r, { c: C.f3, w: 1.1 });
      for (j = 0; j < c; j++) { var a = -Math.PI / 2 + j * 2 * Math.PI / c + i * 0.2; s += F.dot(cx + r * Math.cos(a), cy + r * Math.sin(a), i === sh - 1 ? C.or : C.navy, 2.8); }
    });
    s += T(116, 34, sym + ': ' + cfg.join(', '), { a: 'start' }) + N(116, 58, sh + ' shells → period ' + sh, { a: 'start' }) + N(116, 82, v + ' valence e⁻ → group ' + grp, { a: 'start', c: C.or, b: 1, s: 9.5 });
    return F.svg(256, 124, s, sym + ' with electronic configuration ' + cfg.join(', ') + ': ' + sh + ' shells put it in period ' + sh + ' and ' + v + ' valence electrons put it in group ' + grp);
  }
  // ion sizes to one scale: 0.105 px per pm
  function figIons() {
    var k = 0.105, s = disc(30, 40, 186 * k, C.f1, C.navy, 'Na') + disc(96, 40, 102 * k, C.f2, C.navy, 'Na⁺', 9) + disc(152, 40, 99 * k, C.ok2, C.ok, 'Cl', 9.5) + disc(212, 40, 181 * k, C.ok2, C.ok, 'Cl⁻');
    s += F.arrow(53, 40, 81, 40, { c: C.or, h: 5 }) + N(67, 14, 'lose e⁻', { s: 9.5, c: C.or }) + F.arrow(166, 40, 189, 40, { c: C.or, h: 5 }) + N(177, 14, 'gain e⁻', { s: 9.5, c: C.or });
    s += N(30, 72, '2, 8, 1', { s: 9.5 }) + N(96, 72, '2, 8', { s: 9.5 }) + N(152, 72, '2, 8, 7', { s: 9.5 }) + N(212, 72, '2, 8, 8', { s: 9.5 }) +
      N(63, 90, 'cation is smaller', { b: 1, c: C.navy }) + N(182, 90, 'anion is larger', { b: 1, c: C.ok });
    return F.svg(236, 98, s, 'ion sizes drawn to one scale: sodium atom 186 picometres becomes the smaller Na plus ion, 102 pm; chlorine atom 99 pm becomes the larger Cl minus ion, 181 pm');
  }
  // covalent radius: half the distance between the nuclei (drawn to scale)
  function figCovalent() {
    var s = disc(78, 44, 26, C.ok2, C.ok) + disc(130, 44, 26, C.ok2, C.ok) + F.dot(78, 44, C.ink, 2.6) + F.dot(130, 44, C.ink, 2.6) +
      T(70, 30, 'Cl', { s: 10, c: C.ok }) + T(138, 30, 'Cl', { s: 10, c: C.ok });
    s += F.line(78, 48, 78, 84, { c: C.mut, w: 1, dash: 1 }) + F.line(130, 48, 130, 84, { c: C.mut, w: 1, dash: 1 }) + F.arrow(80, 80, 128, 80, { c: C.or, both: 1, h: 5 }) +
      F.arrow(132, 44, 155, 44, { c: C.navy, h: 5, w: 1.3 }) + T(166, 44, 'r', { s: 11, it: 1, a: 'start' }) +
      T(104, 94, 'd = 1.98 Å', { s: 10.5, c: C.or }) + N(104, 109, 'r = d ÷ 2 = 0.99 Å', { b: 1, c: C.navy });
    return F.svg(210, 116, s, 'two chlorine atoms in a Cl2 molecule drawn to scale: the distance between the nuclei is 1.98 angstrom, so the covalent radius is half of it, 0.99 angstrom');
  }
  // froth flotation
  function figFroth() {
    var s = F.beakerFrag(24, 28, 124, 92, { level: 0.8 }), x, i = 0;
    for (x = 30; x <= 142; x += 8) { s += F.circ(x, 45, 4, { fill: '#ffffff', c: C.f3, w: 1 }) + F.circ(x + 4, 51, 4, { fill: '#ffffff', c: C.f3, w: 1 }); if (i++ % 2 === 0) s += F.dot(x + 2, 48, C.ink, 1.8); }
    for (x = 34; x <= 138; x += 9) s += F.dot(x, 113 - (x % 3), C.amber, 2);
    s += F.line(96, 6, 96, 104, { c: C.mut, w: 2.4 }) + F.arrow(96, 8, 96, 30, { c: C.navy, h: 5 }) + F.circ(102, 90, 2.4, { c: C.navy, w: 1 }) + F.circ(92, 76, 2.4, { c: C.navy, w: 1 }) + F.circ(101, 62, 2.4, { c: C.navy, w: 1 });
    s += N(110, 10, 'air', { a: 'start', b: 1, c: C.navy }) + F.line(150, 47, 156, 47, { c: C.mut, w: 1 }) + N(160, 47, 'froth with ore', { a: 'start', b: 1 }) +
      N(160, 76, 'water + pine oil', { a: 'start' }) + F.line(150, 112, 156, 112, { c: C.mut, w: 1 }) + N(160, 112, 'gangue sinks', { a: 'start', c: C.amber, b: 1 });
    return F.svg(250, 126, s, 'froth flotation: air blown through powdered sulphide ore, water and pine oil makes a froth; the ore particles stick to the froth and float while the gangue sinks');
  }
  // flux + gangue gives slag
  function figSlag() {
    var chip = function (x, w, t, f, c) { return F.rect(x, 10, w, 22, { fill: f, c: c, w: 1.3, r: 5 }) + T(x + w / 2, 21.5, t, { s: 10.5, c: c }); };
    var s = chip(10, 52, 'flux', C.or2, C.or) + T(72, 21, '+', { s: 13 }) + chip(82, 62, 'gangue', C.f1, C.navy) + F.arrow(150, 21, 172, 21, { c: C.or }) + chip(176, 48, 'slag', '#f3ead8', C.amber);
    s += N(12, 54, 'copper: SiO₂ (flux) + FeO → FeSiO₃', { a: 'start', s: 10.5 }) + N(12, 76, 'iron: CaO (flux) + SiO₂ → CaSiO₃', { a: 'start', s: 10.5 });
    return F.svg(232, 88, s, 'a flux combines with the gangue to form a fusible slag: for copper, silica removes iron oxide as iron silicate; for iron, lime removes silica as calcium silicate');
  }
  // Hall's cell for aluminium
  function figHall() {
    var s = F.rect(16, 52, 130, 70, { fill: '#f3ead8', c: C.ink, w: 1.4 }) + F.rect(22, 52, 118, 64, { fill: C.mut, c: C.ink, w: 1 }) +
      F.rect(27, 58, 108, 38, { fill: C.or2, c: 'none', w: 0 }) + F.rect(27, 96, 108, 15, { fill: C.f3, c: 'none', w: 0 });
    [44, 76, 108].forEach(function (x) { s += F.rect(x, 24, 10, 60, { fill: C.ink, c: C.ink, w: 1 }); });
    s += F.line(40, 24, 122, 24, { c: C.ink, w: 3 }) + F.line(122, 24, 150, 24, { c: C.ink, w: 1.4 }) + T(146, 14, '+', { s: 12, c: C.bad });
    s += N(156, 28, 'graphite rods', { a: 'start' }) + N(156, 41, 'anode (+)', { a: 'start', b: 1, c: C.bad }) +
      F.line(150, 70, 132, 74, { c: C.mut, w: 1 }) + N(156, 66, 'Al₂O₃ in molten', { a: 'start' }) + N(156, 79, 'cryolite', { a: 'start' }) +
      F.line(150, 104, 134, 104, { c: C.mut, w: 1 }) + N(156, 104, 'molten Al', { a: 'start', b: 1, c: C.navy });
    s += N(80, 134, 'carbon lining: cathode (−)', { b: 1, c: C.navy }) + N(80, 147, 'about 900 to 950 °C', { s: 9.5, c: C.mut });
    return F.svg(240, 154, s, 'Hall\'s cell: alumina dissolved in molten cryolite and fluorspar is electrolysed between graphite rods as the anode and the carbon lining of the steel tank as the cathode; molten aluminium collects at the bottom');
  }
  // the blast furnace for iron
  function figBlast() {
    var s = F.poly([[78, 18], [112, 18], [132, 82], [122, 124], [122, 150], [68, 150], [68, 124], [58, 82]], { fill: '#f2f6fd', c: C.navy });
    s += F.line(65.5, 58, 124.5, 58, { c: C.mut, w: 1, dash: 1 }) + F.line(62.3, 100, 127.7, 100, { c: C.mut, w: 1, dash: 1 });
    s += F.rect(69, 130, 52, 8, { fill: '#f3ead8', c: 'none', w: 0 }) + F.rect(69, 138, 52, 11, { fill: C.or2, c: 'none', w: 0 });
    s += F.arrow(95, 2, 95, 24, { c: C.mut, h: 5 }) + N(160, 8, 'ore, coke, limestone', { s: 9.5 });
    s += F.arrow(28, 116, 64, 116, { c: C.or, h: 6 }) + N(30, 104, 'hot air', { b: 1, c: C.or });
    s += F.arrow(122, 134, 140, 134, { c: C.amber, h: 4 }) + N(144, 134, 'slag', { a: 'start', s: 9.5, c: C.amber, b: 1 }) +
      F.arrow(122, 145, 140, 145, { c: C.or, h: 4 }) + N(144, 146, 'molten iron', { a: 'start', s: 9.5, c: C.or, b: 1 });
    s += T(146, 32, '400 °C', { a: 'start', s: 10.5 }) + N(146, 44, 'reduction zone', { a: 'start', s: 9.5 }) +
      T(146, 72, '1000 °C', { a: 'start', s: 10.5 }) + N(146, 84, 'fusion zone', { a: 'start', s: 9.5 }) +
      T(146, 106, '1500 °C', { a: 'start', s: 10.5, c: C.or }) + N(146, 118, 'combustion zone', { a: 'start', s: 9.5 });
    return F.svg(240, 156, s, 'the blast furnace: the charge of ore, coke and limestone enters at the top and hot air is blown in near the bottom; the combustion zone at about 1500 degrees is at the bottom, the fusion zone at 1000 degrees in the middle and the reduction zone at 400 degrees near the top; molten iron and slag are tapped off at the base');
  }
  // electrolytic refining of copper
  function figRefine() {
    var s = F.beakerFrag(36, 40, 148, 80, { level: 0.8, fill: '#dcecfb' });
    s += F.rect(62, 30, 14, 78, { fill: CU, c: C.ink, w: 1.2 }) + F.rect(146, 30, 4, 78, { fill: CU, c: C.ink, w: 1 });
    s += F.line(69, 30, 69, 18, { c: C.ink, w: 1.3 }) + F.line(69, 18, 106, 18, { c: C.ink, w: 1.3 }) + F.line(148, 30, 148, 18, { c: C.ink, w: 1.3 }) + F.line(148, 18, 114, 18, { c: C.ink, w: 1.3 }) + F.cellSym(110, 18);
    var x; for (x = 60; x <= 78; x += 4) s += F.dot(x, 114 - (x % 8) / 4, C.mut, 1.8);
    s += F.arrow(84, 80, 138, 80, { c: C.or, h: 5 }) + T(111, 70, 'Cu²⁺', { s: 10, c: C.or }) + N(111, 96, 'CuSO₄ + H₂SO₄', { s: 9.5 }) + N(104, 112, 'anode mud', { s: 9, c: C.mut, a: 'start' });
    s += T(69, 132, 'anode (+)', { s: 10, c: C.bad }) + N(69, 146, 'impure Cu', { s: 9.5 }) + T(152, 132, 'cathode (−)', { s: 10 }) + N(152, 146, 'pure Cu', { s: 9.5 });
    return F.svg(220, 154, s, 'electrolytic refining of copper: impure copper is the anode joined to the positive terminal, a thin plate of pure copper is the cathode, and the electrolyte is acidified copper sulphate; copper ions move to the cathode and the impurities fall as anode mud');
  }
  // galvanising and sacrificial protection
  function figGalv() {
    var s = F.rect(12, 30, 84, 26, { fill: C.f1, c: C.blue, w: 1.3, r: 3 }) + F.rect(18, 36, 72, 14, { fill: C.f2, c: C.mut, w: 1 }) + N(54, 43, 'iron', { s: 9.5 }) + N(54, 20, 'zinc coat', { b: 1, c: C.blue });
    s += T(54, 74, 'galvanising', { s: 10.5 });
    s += F.rect(126, 30, 94, 12, { fill: C.f2, c: C.mut, w: 1.2, r: 2 }) + N(173, 20, 'iron pipe', { b: 1, c: C.mut }) + F.line(173, 42, 173, 66, { c: C.ink, w: 1.2 }) +
      F.rect(160, 66, 26, 16, { fill: '#f3ead8', c: C.amber, w: 1.3, r: 2 }) + T(173, 74.5, 'Mg', { s: 10, c: C.amber }) + T(173, 96, 'sacrificial Mg', { s: 10.5 });
    return F.svg(230, 104, s, 'two ways to stop iron rusting: galvanising coats the iron with zinc; in cathodic protection a block of magnesium wired to an iron pipe corrodes instead of the iron');
  }
  // alloys and their metals
  function figAlloy() {
    return F.svg(206, 104, F.grid(4, 4, [92, 106], 16, [['alloy', 'metals'], ['brass', 'Cu, Zn'], ['bronze', 'Cu, Sn'], ['duralumin', 'Al, Cu, Mg, Mn'], ['magnalium', 'Al, Mg'], ['stainless steel', 'Fe, C, Cr, Ni']], { s: 10 }),
      'alloys: brass is copper and zinc, bronze is copper and tin, duralumin is aluminium, copper, magnesium and manganese, magnalium is aluminium and magnesium, stainless steel is iron, carbon, chromium and nickel');
  }

  window.SX = {
    studio: 'tnscience10', id: 'u8',

    tips: {
      title: 'Periodic Classification of Elements',
      tagline: 'Count the shells for the table; check the reactivity for the extraction.',
      about: { text: 'Moseley (1913) showed that <b>atomic number</b>, not atomic mass, is the basic property of an element. So the <b>modern periodic law</b> says properties are periodic functions of atomic number, and the table has 18 groups and 7 periods. The second half of the unit is <b>metallurgy</b>: getting aluminium, copper and iron from their ores, then alloys and corrosion.', fig: figTable() },
      example: { text: 'An element has the configuration 2, 8, 3. It has 3 shells, so it is in <b>period 3</b>. It has 3 valence electrons, so its group is $10 + 3 = 13$. It is aluminium, and its atom is larger than a chlorine atom because the radius falls across period 3.', fig: figShells('Al', 13, [2, 8, 3]) },
      remember: ['Modern periodic law: atomic number, not atomic mass', 'Across a period the radius falls and IE, EA and EN rise; down a group the reverse', 'Every extraction: ore, concentration, roasting or calcination, reduction, refining'],
      tips: [
        { icon: 'layers', col: 'navy', title: 'Shells give the period', how: 'Write the electronic configuration. The number of shells is the period. For groups 1 and 2 the group is the number of valence electrons; for groups 13 to 17 it is $10 +$ valence electrons.', fig: figShells('Mg', 12, [2, 8, 2]),
          ex: ['Chlorine 2, 8, 7: 3 shells, so period 3; group $10 + 7 = 17$', 'Calcium 2, 8, 8, 2: 4 shells, so period 4; group 2'] },
        { icon: 'compass', col: 'or', title: 'Size one way, pull the other', how: 'Across a period the nuclear charge rises but the shell stays the same, so the atom shrinks and holds its electrons tighter: ionisation energy (IE), electron affinity (EA) and electronegativity (EN) rise. Down a group a shell is added, so the atom grows and they fall.', fig: figTrends(),
          ex: ['Na and Cl (period 3): Na is the larger atom; Cl has the higher ionisation energy', 'Li, Na, K (group 1): the radius rises from Li to K and the ionisation energy falls'] },
        { icon: 'split', col: 'ok', title: 'Cations shrink, anions grow', how: 'A cation is smaller than its atom: it loses electrons, often a whole shell, while the nuclear charge stays the same. An anion is larger: the extra electrons repel one another.', fig: figIons(),
          ex: ['Na (2, 8, 1) → Na⁺ (2, 8): one shell fewer, so smaller', 'Cl (2, 8, 7) → Cl⁻ (2, 8, 8): same shells, more repulsion, so larger'] },
        { icon: 'ruler', col: 'vio', title: 'Covalent radius is half', how: 'For two like atoms joined by a bond, measure the distance between the two nuclei and halve it.', fig: figCovalent(),
          ex: ['Cl₂, nuclei $1.98$ Å apart: $r = 1.98 \\div 2 = 0.99$ Å', 'H₂, bond length $0.74$ Å: $r = 0.74 \\div 2 = 0.37$ Å'] },
        { icon: 'search', col: 'teal', title: 'Match the ore to the method', how: 'Heavy oxide ore: gravity separation. Sulphide ore: froth flotation. Magnetic ore or gangue: magnetic separation. Bauxite: leaching with sodium hydroxide.', fig: figFroth(),
          ex: ['Copper pyrite CuFeS₂ is a sulphide: froth flotation', 'Haematite Fe₂O₃ is a heavy oxide: gravity separation (hydraulic washing)'] },
        { icon: 'flame', col: 'amber', title: 'Roast sulphides, calcine carbonates', how: 'Both heat the ore below its melting point. Roasting uses excess air and gives off SO₂. Calcination uses no air or a limited supply and gives off CO₂ or water.',
          ex: ['Roasting: 2CuFeS₂ + O₂ → Cu₂S + 2FeS + SO₂', 'Calcination: CaCO₃ → CaO + CO₂'] },
        { icon: 'swap', col: 'or', title: 'The flux is the opposite of the gangue', how: 'An acidic flux (silica) removes a basic impurity; a basic flux (lime) removes an acidic impurity. Flux is added, slag is formed.', fig: figSlag(),
          ex: ['Copper: FeO + SiO₂ → FeSiO₃ (slag)', 'Iron: CaCO₃ → CaO + CO₂, then CaO + SiO₂ → CaSiO₃ (slag)'] },
        { icon: 'bolt', col: 'navy', title: 'Aluminium needs electricity', how: 'Carbon cannot reduce aluminium oxide, so pure alumina from Baeyer\'s process is electrolysed in Hall\'s cell. Cryolite and fluorspar lower the melting point to about 900 to 950 °C and help it conduct.', fig: figHall(),
          ex: ['Cathode: Al³⁺ + 3e⁻ → Al', 'Overall: 2Al₂O₃ → 4Al + 3O₂; the oxygen burns the graphite anodes to CO₂, so they are replaced'] },
        { icon: 'target', col: 'ok', title: 'Blast furnace: hottest at the bottom', how: 'Coke burns near the bottom; its CO₂ meets more coke higher up to give CO; the CO reduces the ore near the top. Learn the zones from the bottom up.', fig: figBlast(),
          ex: ['1500 °C: C + O₂ → CO₂; 1000 °C: CO₂ + C → 2CO', '400 °C: Fe₂O₃ + 3CO → 2Fe + 3CO₂'] }
      ],
      types: { title: 'How the unit is asked in the SSLC paper', items: [
        { name: '1 mark (Part I)', note: 'Who gave the modern periodic law, a trend, the ore or flux of a metal, the metals in an alloy', fig: figAlloy() },
        { name: '2 marks (Part II)', note: 'Define ionisation energy or electronegativity; roasting and calcination; why aluminium vessels do not corrode' },
        { name: '4 marks (Part III)', note: 'A trend with its reason, froth flotation, electrolytic refining of copper, ways to prevent corrosion', fig: figRefine() },
        { name: '7 marks (Part IV)', note: 'Extraction of aluminium, copper or iron with all equations and a labelled diagram' }
      ] },
      checklist: ['Can you state the modern periodic law and list the features of the modern periodic table?', 'Can you explain each trend across a period and down a group with its reason?', 'Can you define ore, gangue, flux, slag, roasting and calcination?', 'Can you write the extraction of aluminium, copper and iron with balanced equations and a diagram?', 'Can you give the metals in brass, bronze, duralumin and stainless steel?', 'Can you explain three ways to prevent corrosion?'],
      motto: 'Shells set the trend; reactivity sets the extraction.'
    },

    map: {
      title: 'Periodic Classification of Elements',
      theme: 'From the periodic table to pure metals',
      big: 'Atomic number orders the elements into 18 groups and 7 periods, and the shells and nuclear charge explain every trend. Reactive metals hold their electrons loosely and are found as ores, so each metal is extracted by the method its reactivity allows: electrolysis for aluminium, self-reduction for copper and carbon monoxide for iron.',
      hub: { name: 'The modern periodic table', fig: figTable(),
        f: ['Properties are periodic functions of atomic number', 'Period = number of shells', 'Across: radius falls; down: radius rises'] },
      nodes: [
        { name: 'Modern periodic law', fig: figShells('Mg', 12, [2, 8, 2]), key: 'Moseley: atomic number is basic', note: 'Groups 1, 2: group = valence electrons; 13 to 17: 10 + valence.' },
        { name: 'Periodic trends', fig: figTrends(), key: 'Across: radius falls; IE, EA, EN rise', note: 'Down a group the reverse; covalent radius $= d/2$.' },
        { name: 'Terms of metallurgy', fig: figSlag(), key: 'flux + gangue → slag', note: 'An ore gives the metal profitably.' },
        { name: 'Concentration', fig: figFroth(), key: 'Sulphide ore: froth flotation', note: 'Gravity for haematite, leaching for bauxite.' },
        { name: 'Aluminium', fig: figHall(), key: 'Al³⁺ + 3e⁻ → Al', note: 'Bauxite Al₂O₃·2H₂O: Baeyer\'s process, then Hall\'s process.' },
        { name: 'Copper', fig: figRefine(), key: '2Cu₂O + Cu₂S → 6Cu + SO₂', note: 'Pyrite, matte, blister copper, then electrolytic refining.' },
        { name: 'Iron', fig: figBlast(), key: 'Fe₂O₃ + 3CO → 2Fe + 3CO₂', note: 'Haematite, coke and limestone (8 : 4 : 1); CO reduces the ore.' },
        { name: 'Alloys and corrosion', fig: figGalv(), key: 'Rust: Fe₂O₃·xH₂O', note: 'Brass Cu + Zn, bronze Cu + Sn; galvanise iron with zinc.' }
      ],
      links: [[0, 1, 'shells and nuclear charge explain'], [1, 2, 'reactive metals occur as ores, so we need'], [2, 3, 'the first step is'], [3, 4, 'bauxite, leached, goes on to'], [3, 5, 'pyrite, floated, goes on to'], [3, 6, 'haematite, washed, goes on to'], [6, 7, 'iron rusts unless protected, as in']],
      flow: { title: 'How to write an extraction answer', steps: ['Name the ore and write its formula', 'Concentrate it: gravity, froth flotation or leaching', 'Roast a sulphide ore or calcine a carbonate ore', 'Reduce it: electrolysis, self-reduction or CO; name the flux and the slag', 'Refine the metal and draw the labelled diagram'] },
      numbers: [['18 and 7', 'groups and periods'], ['4.0', 'electronegativity of fluorine, the highest'], ['0.99 Å', 'covalent radius of chlorine'], ['900 to 950 °C', 'Hall\'s cell with cryolite'], ['8 : 4 : 1', 'ore, coke and limestone'], ['1500 °C', 'combustion zone of the blast furnace']],
      connect: { before: ['Class 9: atomic structure', 'Unit 7: atoms and molecules'], after: ['Unit 10: types of chemical reactions', 'Class 11 Chemistry: periodic classification', 'Class 12 Chemistry: metallurgy'] }
    }
  };
})();
