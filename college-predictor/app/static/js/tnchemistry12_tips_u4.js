/* Chemistry Studio (TN Class 12), Unit 4 Transition and Inner Transition Elements: tips and tricks page (drawn by renderTips in tnchemistry12_core.js). */
(function () {
  var F = window.TC12_FIG, C = F.C;
  function n(v) { return Math.round(v * 10) / 10; }
  function T(x, y, t, o) { return F.lab(x, y, t, o); }
  function cell(x, y, w, h, t, o) { o = o || {}; return F.rect(x, y, w, h, { fill: o.fill || C.f1, c: o.c || C.f3, w: 1, r: o.r == null ? 4 : o.r }) + (t ? T(x + w / 2, y + h / 2 + 0.5, t, { s: o.s || 11, b: o.b, c: o.tc || C.navy }) : ''); }
  // an up-spin electron arrow centred at (x, y)
  function eu(x, y, c) { c = c || C.navy; return F.line(x, y + 7, x, y - 3, { c: c, w: 1.5 }) + '<path d="M' + n(x) + ' ' + n(y - 8) + ' L' + n(x - 3) + ' ' + n(y - 2.5) + ' L' + n(x + 3) + ' ' + n(y - 2.5) + ' Z" fill="' + c + '"/>'; }
  var COL = { yel: '#e2b714', org: '#f08a24', grn: '#2e9d57', pur: '#7a2e9e' };

  // about: the blocks of the periodic table, d and f picked out
  var blocks = (function () {
    var u = 8.6, x0 = 6, y0 = 8, s = '';
    function blk(c0, r0, w, h, fill, c) { return F.rect(x0 + c0 * u, y0 + r0 * u, w * u, h * u, { fill: fill, c: c, w: 1, r: 2 }); }
    s += blk(0, 0, 1, 7, C.f1, C.f3) + blk(1, 1, 1, 6, C.f1, C.f3);
    s += blk(2, 3, 10, 4, C.or2, C.or);
    s += blk(12, 1, 5, 6, C.f1, C.f3) + blk(17, 0, 1, 7, C.f1, C.f3);
    s += T(x0 + u, y0 + 4.5 * u, 's', { s: 12, b: 1, c: C.navy }) + T(x0 + 7 * u, y0 + 5 * u, 'd-block', { s: 12, b: 1, c: C.or }) + T(x0 + 15 * u, y0 + 4.2 * u, 'p', { s: 12, b: 1, c: C.navy });
    s += F.rect(x0 + 2 * u, y0 + 8 * u, 14 * u, u * 1.5, { fill: '#efeaff', c: C.vio, w: 1, r: 2 }) + F.rect(x0 + 2 * u, y0 + 9.7 * u, 14 * u, u * 1.5, { fill: '#efeaff', c: C.vio, w: 1, r: 2 });
    s += T(x0 + 1.3 * u, y0 + 8.75 * u, '4f', { s: 10, b: 1, c: C.vio, a: 'end' }) + T(x0 + 1.3 * u, y0 + 10.45 * u, '5f', { s: 10, b: 1, c: C.vio, a: 'end' });
    s += T(x0 + 9 * u, y0 + 8.8 * u, 'lanthanoids', { s: 10, b: 1, c: C.vio }) + T(x0 + 9 * u, y0 + 10.5 * u, 'actinoids', { s: 10, b: 1, c: C.vio });
    s += T(x0 + 7 * u, y0 + 2 * u, 'groups 3 to 12', { s: 10, c: C.or, b: 1 });
    return F.svg(168, 116, s, 'the periodic table in blocks: the d-block in groups 3 to 12 between the s and p blocks, and the f-block lanthanoids and actinoids in two rows below');
  })();

  // example: orbital boxes of Mn²⁺
  var mn2 = (function () {
    var s = '', k;
    for (k = 0; k < 5; k++) s += F.rect(12 + k * 22, 30, 22, 26, { fill: C.or2, c: C.or, w: 1.2 }) + eu(23 + k * 22, 43, C.or);
    s += F.rect(130, 30, 22, 26, { fill: '#ffffff', c: C.navy, w: 1.2 });
    s += T(67, 18, '3d⁵', { s: 12, b: 1, c: C.or }) + T(141, 18, '4s⁰', { s: 12, b: 1, c: C.navy });
    s += T(80, 76, 'Mn²⁺ [Ar]3d⁵: n = 5', { s: 11, b: 1, c: C.ink });
    s += T(80, 94, 'μ = √35 = 5.92 BM', { s: 11.5, b: 1, c: C.or });
    s += T(80, 112, 'paramagnetic', { s: 10.5, c: C.mut, b: 1 });
    return F.svg(164, 120, s, 'orbital boxes of the manganese(II) ion: five 3d orbitals each with one unpaired electron and an empty 4s orbital; five unpaired electrons give 5.92 Bohr magnetons');
  })();

  // tip 1: d count = group number − charge
  var grp = (function () {
    var E = ['Sc', 'Ti', 'V', 'Cr', 'Mn', 'Fe', 'Co', 'Ni', 'Cu', 'Zn'], s = '', j, w = 17, x0 = 2;
    s += T(2, 9, 'group', { s: 10, a: 'start', c: C.mut, b: 1 });
    for (j = 0; j < 10; j++) {
      var on = j === 5;
      s += cell(x0 + j * w, 18, w - 1, 20, E[j], { s: 10, b: 1, fill: on ? C.or2 : C.f1, c: on ? C.or : C.f3, tc: on ? C.or : C.navy, r: 3 });
      s += T(x0 + j * w + (w - 1) / 2, 48, String(j + 3), { s: 10, b: 1, c: on ? C.or : C.mut });
    }
    s += T(86, 72, 'Fe³⁺: 8 − 3 = 5, so d⁵', { s: 11, b: 1, c: C.or });
    s += T(86, 92, 'Mn in MnO₄⁻: 7 − 7 = 0, so d⁰', { s: 10.5, b: 1, c: C.navy });
    s += T(86, 110, 'Cu⁺: 11 − 1 = 10, so d¹⁰', { s: 10.5, b: 1, c: C.navy });
    return F.svg(174, 118, s, 'the 3d series from scandium in group 3 to zinc in group 12; the number of d electrons in an ion is the group number minus the charge, as in iron(III), 8 minus 3, d5');
  })();

  // tip 2: unpaired electrons against d count: a peak at d⁵
  var vee = (function () {
    var s = '', ox = 22, oy = 100, k, nn, h;
    s += F.line(ox, oy, 162, oy, { c: C.mut, w: 1.1 }) + F.line(ox, oy, ox, 14, { c: C.mut, w: 1.1 });
    for (k = 0; k <= 10; k++) {
      nn = k <= 5 ? k : 10 - k; h = nn * 14;
      if (h) s += F.rect(ox + 4 + k * 12.6, oy - h, 9, h, { fill: k === 5 ? C.or : C.f2, c: k === 5 ? C.or : C.f3, w: 1, r: 1.5 });
      if (k % 2 === 0 || k === 5) s += T(ox + 8.5 + k * 12.6, oy + 10, String(k), { s: 10, b: 1, c: k === 5 ? C.or : C.ink });
    }
    s += T(ox + 8.5 + 5 * 12.6, 22, 'Mn²⁺, Fe³⁺', { s: 10, b: 1, c: C.or });
    s += T(ox - 6, oy - 70, '5', { s: 10, c: C.mut }) + T(ox - 6, oy - 1, '0', { s: 10, c: C.mut });
    s += T(92, 124, 'd electrons (n peaks at d⁵)', { s: 10, c: C.mut });
    s += '<text x="9" y="62" fill="' + C.mut + '" font-size="10" text-anchor="middle" transform="rotate(-90 9 62)">unpaired n</text>';
    return F.svg(170, 132, s, 'unpaired electrons in a 3d ion rise from 0 at d0 to 5 at d5 and fall back to 0 at d10; manganese(II) and iron(III) have the most');
  })();

  // tip 3: aim for d⁵
  var aim = (function () {
    var s = '';
    function row(y, a, da, b, db, sign, lab, c) {
      return cell(4, y, 42, 30, '', { fill: C.f1, c: C.f3 }) + T(25, y + 10, a, { s: 11.5, b: 1, c: C.navy }) + T(25, y + 22, da, { s: 10, b: 1, c: C.mut }) +
        F.arrow(50, y + 15, 86, y + 15, { c: c, h: 5, w: 1.5 }) + T(68, y + 6, sign, { s: 10, b: 1, c: c }) +
        cell(90, y, 42, 30, '', { fill: C.or2, c: C.or }) + T(111, y + 10, b, { s: 11.5, b: 1, c: C.or }) + T(111, y + 22, db, { s: 10, b: 1, c: C.or }) +
        T(80, y + 42, lab, { s: 10.5, b: 1, c: c });
    }
    s += row(6, 'Fe²⁺', 'd⁶', 'Fe³⁺', 'd⁵', '− e⁻', 'Fe²⁺ is a reducing agent', C.teal);
    s += row(66, 'Mn³⁺', 'd⁴', 'Mn²⁺', 'd⁵', '+ e⁻', 'Mn³⁺ is an oxidising agent', C.vio);
    return F.svg(160, 124, s, 'iron(II), d6, loses an electron to reach the half-filled d5 iron(III), so it is a reducing agent; manganese(III), d4, gains one to reach d5 manganese(II), so it is an oxidising agent');
  })();

  // tip 4: a half equation in four moves
  var half = (function () {
    var R = [['1', 'Cr₂O₇²⁻ → 2Cr³⁺', 'metal'], ['2', '+ 7H₂O on the right', 'oxygen'], ['3', '+ 14H⁺ on the left', 'hydrogen'], ['4', '+ 6e⁻ on the left', 'charge']], s = '';
    R.forEach(function (r, i) {
      var y = 14 + i * 26;
      s += F.circ(12, y, 8, { fill: i === 3 ? C.or2 : C.f1, c: i === 3 ? C.or : C.navy, w: 1.1 }) + T(12, y + 0.5, r[0], { s: 10, b: 1, c: i === 3 ? C.or : C.navy });
      s += T(26, y, r[1], { s: 11, b: 1, a: 'start', c: i === 3 ? C.or : C.ink });
    });
    s += T(80, 114, 'left −2 + 14 = +12, right +6', { s: 10.5, b: 1, c: C.navy });
    return F.svg(162, 122, s, 'writing the dichromate half equation: balance chromium, add seven water for oxygen, fourteen hydrogen ions for hydrogen, then six electrons for charge');
  })();

  // tip 5: electrons lost = electrons gained
  var books = (function () {
    var s = '';
    s += F.rect(4, 6, 152, 26, { fill: C.or2, c: C.or, w: 1, r: 6 }) + T(10, 19, 'Mn: +7 → +2', { s: 11, b: 1, a: 'start', c: C.or }) + T(150, 19, '5e⁻ × 2', { s: 10.5, a: 'end', c: C.or });
    s += F.rect(4, 38, 152, 26, { fill: C.f1, c: C.f3, w: 1, r: 6 }) + T(10, 51, 'C₂O₄²⁻ → 2CO₂', { s: 11, b: 1, a: 'start', c: C.navy }) + T(150, 51, '2e⁻ × 5', { s: 10.5, a: 'end', c: C.navy });
    s += T(80, 80, '10 e⁻ gained = 10 e⁻ lost', { s: 11, b: 1, c: C.ink });
    s += T(80, 98, 'MnO₄⁻ : C₂O₄²⁻ = 2 : 5', { s: 11, b: 1, c: C.or });
    s += T(80, 114, 'C: +3 → +4 in each of 2 C', { s: 10, c: C.mut });
    return F.svg(160, 122, s, 'permanganate and oxalate: manganese gains 5 electrons twice and each oxalate loses 2 electrons five times, so they react in the ratio 2 to 5');
  })();

  // tip 6: the E° ladder
  var ladder = (function () {
    var R = [['+1.51', 'MnO₄⁻/Mn²⁺'], ['+1.36', 'Cl₂/Cl⁻'], ['+0.77', 'Fe³⁺/Fe²⁺'], ['+0.54', 'I₂/I⁻'], ['+0.34', 'Cu²⁺/Cu'], ['0.00', 'H⁺/H₂']], s = '';
    s += F.line(56, 10, 56, 104, { c: C.f3, w: 2 });
    R.forEach(function (r, i) {
      var y = 12 + i * 18.4, hi = i === 0 || i === 2;
      s += F.circ(56, y, 4, { fill: hi ? C.or : C.f2, c: hi ? C.or : C.navy, w: 1 });
      s += T(46, y, r[0], { s: 10.5, b: 1, a: 'end', c: hi ? C.or : C.navy }) + T(66, y, r[1], { s: 10.5, b: 1, a: 'start', c: C.ink });
    });
    s += F.arrow(152, 100, 152, 14, { c: C.or, h: 5, w: 1.4 });
    s += '<text x="162" y="58" fill="' + C.or + '" font-size="10" font-weight="700" text-anchor="middle" transform="rotate(-90 162 58)">stronger oxidiser</text>';
    s += T(84, 120, 'a couple oxidises any one below it', { s: 10, b: 1, c: C.navy });
    return F.svg(170, 128, s, 'standard electrode potentials in volts: permanganate 1.51, chlorine 1.36, iron(III) 0.77, iodine 0.54, copper 0.34, hydrogen 0; the oxidised form of a couple oxidises the reduced form of any couple below it');
  })();

  // tip 7: 4f electrons in lanthanoid ions
  var ff = (function () {
    var x0 = 14, u = 9.6, s = '', k;
    s += T(81, 10, 'Ln³⁺ has Z − 57 f electrons', { s: 10.5, b: 1, c: C.navy });
    s += F.line(x0, 52, x0 + 14 * u, 52, { c: C.mut, w: 1.4 });
    for (k = 0; k <= 14; k++) s += F.line(x0 + k * u, 48, x0 + k * u, 56, { c: C.mut, w: 1 });
    [[0, 'f⁰', ['Ce⁴⁺', 'La³⁺']], [7, 'f⁷', ['Gd³⁺', 'Eu²⁺', 'Tb⁴⁺']], [14, 'f¹⁴', ['Lu³⁺', 'Yb²⁺']]].forEach(function (m) {
      var x = x0 + m[0] * u;
      s += F.circ(x, 52, 6, { fill: C.or, c: C.or, w: 1 }) + T(x, 34, m[1], { s: 12, b: 1, c: C.or });
      m[2].forEach(function (t, i) { s += T(x, 72 + i * 14, t, { s: 10.5, b: 1, c: C.navy }); });
    });
    s += T(81, 118, '4f electrons', { s: 10, c: C.mut });
    return F.svg(164, 124, s, 'number line of 4f electrons from 0 to 14: cerium(IV) and lanthanum(III) at f0, gadolinium(III), europium(II) and terbium(IV) at f7, lutetium(III) and ytterbium(II) at f14');
  })();

  // types strip: the four coloured oxoanions
  function xo4(col, mlab, lab) {
    var M = [60, 42], O = [[60, 12], [30, 56], [90, 56]], s = '';
    O.forEach(function (p) { s += F.bond(M[0], M[1], p[0], p[1], 1, { g1: 9, g2: 7 }); });
    s += F.bond(M[0], M[1], 70, 70, 1, { g1: 9, g2: 6, wedge: 1 });
    s += '<circle cx="60" cy="42" r="10" fill="' + col + '"/>' + T(60, 42.5, mlab, { s: 11, b: 1, c: '#ffffff' });
    O.concat([[70, 72]]).forEach(function (p) { s += F.atom(p[0], p[1], 'O', { s: 11, r: 6 }); });
    return F.svg(120, 96, s + F.rect(34, 84, 52, 8, { fill: col, c: col, w: 1, r: 4 }), lab);
  }
  var cro4 = xo4(COL.yel, 'Cr', 'chromate ion: tetrahedral, yellow');
  var mno42 = xo4(COL.grn, 'Mn', 'manganate ion: tetrahedral, green');
  var mno4 = xo4(COL.pur, 'Mn', 'permanganate ion: tetrahedral, purple');
  var cr2o7 = (function () {
    var A = [36, 48], B = [84, 48], Ob = [60, 34], s = '';
    [[14, 32], [22, 72], [46, 74]].forEach(function (p, i) { s += F.bond(A[0], A[1], p[0], p[1], 1, { g1: 9, g2: 6, wedge: i === 2 }); });
    [[106, 32], [98, 72], [74, 74]].forEach(function (p, i) { s += F.bond(B[0], B[1], p[0], p[1], 1, { g1: 9, g2: 6, wedge: i === 2 }); });
    s += F.bond(A[0], A[1], Ob[0], Ob[1], 1, { g1: 9, g2: 6 }) + F.bond(B[0], B[1], Ob[0], Ob[1], 1, { g1: 9, g2: 6 });
    s += '<circle cx="36" cy="48" r="9.5" fill="' + COL.org + '"/><circle cx="84" cy="48" r="9.5" fill="' + COL.org + '"/>' + T(36, 48.5, 'Cr', { s: 10.5, b: 1, c: '#ffffff' }) + T(84, 48.5, 'Cr', { s: 10.5, b: 1, c: '#ffffff' });
    [[14, 32], [22, 72], [46, 74], [106, 32], [98, 72], [74, 74], Ob].forEach(function (p) { s += F.atom(p[0], p[1], 'O', { s: 10.5, r: 5.5 }); });
    s += T(60, 18, '126°', { s: 10, b: 1, c: C.or });
    return F.svg(120, 96, s + F.rect(34, 84, 52, 8, { fill: COL.org, c: COL.org, w: 1, r: 4 }), 'dichromate ion: two tetrahedra sharing one oxygen, Cr–O–Cr about 126 degrees, orange');
  })();

  window.TC12_TIPS = {
    id: 'u4',
    title: 'Transition and Inner Transition Elements',
    tagline: 'Find the d count first: colour, magnetism and redox all follow',
    about: { text: 'Unit 4 covers the <b>d-block</b> (groups 3 to 12, mainly the 3d series Sc to Zn) and the <b>f-block</b> (lanthanoids and actinoids). Most marks come from the <b>trends</b> and their reasons, <b>configurations and magnetic moments</b> of ions, the preparation and <b>oxidising action of K₂Cr₂O₇ and KMnO₄</b> with balanced ionic equations, and the <b>lanthanoid contraction</b>.', fig: blocks },
    example: { text: 'Magnetic moment of Mn²⁺ (Z = 25): Mn is [Ar]3d⁵4s². The 4s electrons leave first, so Mn²⁺ is [Ar]3d⁵. By Hund’s rule the five electrons go one into each 3d orbital: n = 5. So $\\mu = \\sqrt{n(n+2)} = \\sqrt{35} = 5.92$ BM. Mn²⁺ is paramagnetic and has the largest spin-only moment of any 3d ion.', fig: mn2 },
    remember: ['d electrons in a 3d ion (charge 2+ or more, and Cu⁺) = group number − charge', 'd⁰ and d¹⁰ ions: colourless and diamagnetic; MnO₄⁻ and Cr₂O₇²⁻ are coloured by charge transfer', 'Electrons taken or given: Cr₂O₇²⁻ 6, MnO₄⁻ 5 (acid), C₂O₄²⁻ 2, Fe²⁺ 1', 'A lanthanoid ion Ln³⁺ has (Z − 57) 4f electrons'],
    tips: [
      { icon: 'target', col: 'navy', title: 'd count without writing the configuration', fig: grp,
        how: 'A 3d atom has as many 4s + 3d electrons as its group number, and the 4s electrons leave first. So an ion of charge 2+ or more keeps <b>group number − charge</b> electrons, all in 3d. Find the oxidation state first for an ion inside a formula.',
        ex: ['Co²⁺: group 9 − 2 = d⁷; Ni²⁺: 10 − 2 = d⁸', 'K₂Cr₂O₇: Cr is +6, so 6 − 6 = d⁰', 'K₂MnO₄: Mn is +6, so 7 − 6 = d¹: one unpaired electron, paramagnetic'] },
      { icon: 'eye', col: 'or', title: 'One d count, three answers', fig: vee,
        how: 'From the d count read off the unpaired electrons (up to d⁵ each electron is alone; after that n = 10 − d), then μ, then colour: d¹ to d⁹ ions are coloured by d-d transitions, d⁰ and d¹⁰ ions are colourless. Ions with the same n have the same moment.',
        ex: ['Highest μ among Mn²⁺ (d⁵), Fe²⁺ (d⁶), Cr³⁺ (d³), Cu²⁺ (d⁹): Mn²⁺, n = 5, 5.92 BM', 'Ti³⁺ (d¹) and Cu²⁺ (d⁹): n = 1 each, both 1.73 BM, both coloured', 'Sc³⁺ (d⁰) and Zn²⁺ (d¹⁰): n = 0, diamagnetic and colourless'] },
      { icon: 'bolt', col: 'teal', title: 'Aim for d⁰, d⁵ or d¹⁰', fig: aim,
        how: 'An ion that reaches a stable empty, half-filled or full d subshell by <b>losing</b> an electron is easily oxidised: a reducing agent. One that reaches it by <b>gaining</b> an electron is an oxidising agent. Mind the one trap, copper(I).',
        ex: ['Fe²⁺ (d⁶) → Fe³⁺ (d⁵): Fe²⁺ is oxidised by air, Cr₂O₇²⁻ and MnO₄⁻', 'Mn³⁺ (d⁴) → Mn²⁺ (d⁵): Mn³⁺ is a strong oxidising agent, E° = +1.51 V', 'Trap: Cu⁺ is d¹⁰, yet in water 2Cu⁺ → Cu²⁺ + Cu, because Cu²⁺ has a much larger hydration enthalpy'] },
      { icon: 'pencil', col: 'vio', title: 'A half equation in four moves', fig: half,
        how: 'In acid: balance the metal, add H₂O for the oxygen, add H⁺ for the hydrogen, then add electrons to the more positive side. The electrons must equal the fall in oxidation number of all the metal atoms: a quick check.',
        ex: ['Cr₂O₇²⁻ + 14H⁺ + 6e⁻ → 2Cr³⁺ + 7H₂O', 'Check: 2 Cr, each +6 → +3, so 2 × 3 = 6e⁻', 'MnO₄⁻ + 8H⁺ + 5e⁻ → Mn²⁺ + 4H₂O: 4 O, 8 H⁺, +7 → +2 is 5e⁻'] },
      { icon: 'scale', col: 'amber', title: 'Same electrons both ways gives the ratio', fig: books,
        how: 'Multiply the two half equations so the electrons lost equal the electrons gained, then add. The multipliers are the mole ratio you need in titration problems.',
        ex: ['MnO₄⁻ takes 5e⁻; C₂O₄²⁻ → 2CO₂ gives 2e⁻: multiply by 2 and 5', '2MnO₄⁻ + 5C₂O₄²⁻ + 16H⁺ → 2Mn²⁺ + 10CO₂ + 8H₂O', 'Cr₂O₇²⁻ takes 6e⁻, Fe²⁺ gives 1: 0.1 mol dichromate oxidises 0.6 mol Fe²⁺'] },
      { icon: 'battery', col: 'ok', title: 'Will it react? Read the E° ladder', fig: ladder,
        how: 'The oxidised form of a couple with the higher (more positive) E° oxidises the reduced form of any couple below it. Use it for every “why does” or “will it” question on these metals.',
        ex: ['Fe³⁺/Fe²⁺ (+0.77 V) is above I₂/I⁻ (+0.54 V): 2Fe³⁺ + 2I⁻ → 2Fe²⁺ + I₂', 'MnO₄⁻/Mn²⁺ (+1.51 V) is above Cl₂/Cl⁻ (+1.36 V): KMnO₄ oxidises HCl, so acidify it with dilute H₂SO₄', 'Cu²⁺/Cu (+0.34 V) is above H⁺/H₂ (0 V): copper gives no H₂ with dilute acids'] },
      { icon: 'atom', col: 'vio', title: 'Count the 4f electrons from Z', fig: ff,
        how: 'La³⁺ (Z = 57) has no 4f electron and each step to Lu adds one, so Ln³⁺ has <b>Z − 57</b> f electrons; Ln²⁺ one more and Ln⁴⁺ one fewer. A +2 or +4 state appears when it gives f⁰, f⁷ or f¹⁴.',
        ex: ['Gd³⁺: 64 − 57 = f⁷, half-filled and extra stable', 'Eu²⁺: 63 − 57 + 1 = f⁷; Yb²⁺: 70 − 57 + 1 = f¹⁴: both go back to +3, so they are reducing', 'Ce⁴⁺: 58 − 57 − 1 = f⁰: it returns to +3, so Ce⁴⁺ is an oxidising agent'] }
    ],
    types: { title: 'Four coloured oxoanions to draw', items: [
      { name: 'Chromate, CrO₄²⁻', note: 'Cr +6, d⁰, yellow, in alkali', fig: cro4 },
      { name: 'Dichromate, Cr₂O₇²⁻', note: 'Cr +6, d⁰, orange, in acid', fig: cr2o7 },
      { name: 'Manganate, MnO₄²⁻', note: 'Mn +6, d¹, green, paramagnetic', fig: mno42 },
      { name: 'Permanganate, MnO₄⁻', note: 'Mn +7, d⁰, purple, diamagnetic', fig: mno4 }
    ] },
    checklist: ['Write the configurations of Cr, Cu and their ions, removing 4s first', 'Find n and μ for any 3d ion in under a minute', 'Write both preparations, chromite to K₂Cr₂O₇ and pyrolusite to KMnO₄, step by step', 'Balance the dichromate and permanganate ionic equations with Fe²⁺, I⁻ and oxalate', 'Give the cause and two results of the lanthanoid contraction', 'Learn the E° values: +1.51, +1.33, +0.77, +0.34 V'],
    motto: 'Count the <b>d</b> electrons and the answer is half written'
  };
})();
