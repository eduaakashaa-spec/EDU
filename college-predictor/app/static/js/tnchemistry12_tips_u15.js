/* Chemistry Studio (TN Class 12), Unit 15 Chemistry in Everyday Life: tips and tricks page (drawn by renderTips in tnchemistry12_core.js). */
(function () {
  var F = window.TC12_FIG, C = F.C;
  function n(v) { return Math.round(v * 10) / 10; }
  function T(x, y, t, o) { return F.lab(x, y, t, o); }
  function zz(x0, y, len, o) {
    o = o || {};
    var st = o.st || 8, a = o.a || 4, p = [], x, k = 0;
    for (x = x0; x <= x0 + len + 0.01; x += st) { p.push(n(x) + ' ' + n(y + (k % 2 ? -a : a))); k++; }
    return F.path('M' + p.join(' L'), { c: o.c || C.navy, w: o.w || 1.8 });
  }

  // about: the four parts of the unit
  var about = (function () {
    var s = '<g transform="rotate(-30 32 26)"><rect x="14" y="18" width="36" height="16" rx="8" fill="' + C.f2 + '" stroke="' + C.navy + '" stroke-width="1.4"/><path d="M32 18 L22 18 A8 8 0 0 0 22 34 L32 34 Z" fill="' + C.or + '"/></g>';
    s += T(32, 54, 'drugs', { s: 10.5, b: 1, c: C.navy });
    s += F.rect(84, 16, 28, 26, { fill: C.or2, c: C.navy, w: 1.4, r: 4 }) + F.rect(82, 9, 32, 7, { fill: C.navy, c: C.navy, w: 1, r: 2 });
    s += T(98, 54, 'food', { s: 10.5, b: 1, c: C.navy });
    var k, cx = 32, cy = 88;
    s += '<circle cx="32" cy="88" r="8" fill="' + C.or2 + '" stroke="' + C.or + '" stroke-width="1"/>';
    for (k = 0; k < 8; k++) { var t = k * Math.PI / 4, c = Math.cos(t), si = Math.sin(t); s += F.line(cx + 4 * c, cy + 4 * si, cx + 14 * c, cy + 14 * si, { c: C.ink, w: 1.2 }) + F.dot(cx + 17 * c, cy + 17 * si, C.navy, 3); }
    s += T(32, 120, 'soaps', { s: 10.5, b: 1, c: C.navy });
    s += zz(72, 88, 52, { st: 6.5, a: 6 });
    for (k = 0; k <= 8; k++) s += F.dot(72 + k * 6.5, 88 + (k % 2 ? -6 : 6), k % 2 ? C.or : C.navy, 2.6);
    s += T(98, 120, 'polymers', { s: 10.5, b: 1, c: C.navy });
    return F.svg(130, 128, s, 'four themes of the unit: drugs, food, soaps and polymers');
  })();

  // example: soap in hard water gives scum
  var scum = (function () {
    var s = F.beakerFrag(26, 24, 74, 76, { level: 0.75 }), x;
    for (x = 32; x <= 92; x += 10) s += F.ell(x, 44, 6, 3.2, '#b9b2a2', '#8a826f');
    s += F.arrow(116, 30, 100, 41, { c: C.mut, h: 5, w: 1.2 }) + T(116, 22, 'scum', { s: 10.5, b: 1, c: C.ink });
    s += T(48, 66, 'Ca²⁺', { s: 10.5, b: 1, c: C.navy }) + T(78, 84, 'Mg²⁺', { s: 10.5, b: 1, c: C.navy });
    s += T(63, 116, 'soap in hard water', { s: 10, c: C.mut });
    return F.svg(130, 124, s, 'beaker of hard water with insoluble calcium and magnesium soap floating as scum');
  })();

  // tip 1: two drugs compared by TI
  var ti = (function () {
    var s = T(14, 26, 'A', { s: 12, b: 1, c: C.navy }) + F.rect(26, 18, 112, 16, { fill: C.ok, c: 'none', w: 0, r: 3 }) + T(132, 26, '80', { s: 11, b: 1, c: '#fff', a: 'end' });
    s += T(14, 56, 'B', { s: 12, b: 1, c: C.navy }) + F.rect(26, 48, 21, 16, { fill: C.bad, c: 'none', w: 0, r: 3 }) + T(52, 56, '15', { s: 11, b: 1, c: C.bad, a: 'start' });
    s += F.line(26, 12, 26, 70, { c: C.mut, w: 1 });
    s += T(80, 88, 'bigger TI, safer drug', { s: 10.5, b: 1, c: C.ok });
    return F.svg(160, 98, s, 'therapeutic index of drug A is 80 and of drug B is 15, so A is safer');
  })();

  // tip 2: agonist and antagonist at a receptor
  var rec = (function () {
    function cup(x) { return F.path('M' + x + ' 40 L' + (x + 12) + ' 40 L' + (x + 12) + ' 52 L' + (x + 28) + ' 52 L' + (x + 28) + ' 40 L' + (x + 40) + ' 40 L' + (x + 40) + ' 92 L' + x + ' 92 Z', { fill: C.f2, c: C.navy, w: 1.5 }); }
    var s = F.rect(0, 64, 160, 14, { fill: C.or2, c: 'none', w: 0 });
    s += cup(8) + cup(112);
    s += F.rect(21, 41, 14, 11, { fill: C.ok, c: C.ok, w: 0.8 }) + F.rect(121, 32, 22, 19, { fill: C.bad, c: C.bad, w: 0.8, r: 2 });
    s += T(28, 14, 'agonist', { s: 11, b: 1, c: C.ok });
    s += T(156, 14, 'antagonist', { s: 11, b: 1, c: C.bad, a: 'end' });
    s += F.arrow(28, 94, 28, 108, { c: C.ok, h: 5 }) + T(40, 104, 'ON', { s: 11, b: 1, c: C.ok, a: 'start' });
    s += T(132, 104, 'OFF', { s: 11, b: 1, c: C.bad });
    s += T(80, 71, 'membrane', { s: 10, c: C.or });
    return F.svg(160, 116, s, 'an agonist fits a membrane receptor and switches it on; an antagonist sits on the receptor and blocks it');
  })();

  // tip 3: phenol concentration decides antiseptic or disinfectant
  var phen = (function () {
    var s = T(80, 10, 'phenol in water', { s: 10, c: C.mut });
    s += F.arrow(10, 48, 150, 48, { c: C.mut, w: 1.3, h: 6 });
    s += '<circle cx="36" cy="48" r="6" fill="' + C.ok + '"/><circle cx="124" cy="48" r="6" fill="' + C.bad + '"/>';
    s += T(36, 32, '0.2%', { s: 11, b: 1, c: C.ok }) + T(124, 32, '1%', { s: 11, b: 1, c: C.bad });
    s += T(36, 66, 'antiseptic', { s: 10.5, b: 1, c: C.ok }) + T(36, 79, 'skin, cuts', { s: 10, c: C.mut });
    s += T(122, 66, 'disinfectant', { s: 10.5, b: 1, c: C.bad }) + T(122, 79, 'floors, drains', { s: 10, c: C.mut });
    return F.svg(160, 88, s, 'phenol at 0.2 percent is an antiseptic for skin and cuts; at 1 percent it is a disinfectant for floors and drains');
  })();

  // tip 4: the sweetener ladder
  var lad = (function () {
    var R = [['A', 100, C.navy], ['S', 550, C.or], ['S', 600, C.vio], ['A', 2000, C.ok]], s = F.line(8, 92, 152, 92, { c: C.mut, w: 1.2 });
    R.forEach(function (r, i) {
      var h = (Math.log(r[1]) / Math.LN10 - 1.5) * 40, x = 14 + i * 35;
      s += F.rect(x, 92 - h, 28, h, { fill: r[2], c: 'none', w: 0, r: 3 }) + T(x + 14, 84, r[0], { s: 12, b: 1, c: '#fff' }) + T(x + 14, 92 - h - 8, String(r[1]), { s: 10.5, b: 1, c: r[2] });
    });
    s += T(80, 106, 'least to most sweet', { s: 10, c: C.mut });
    return F.svg(160, 114, s, 'sweetness ladder: aspartame 100, saccharin 550, sucralose 600, alitame 2000');
  })();

  // tip 5: TFM gauge with the grade bands
  var tfm = (function () {
    function X(p) { return 10 + (p - 50) * 4; }
    var s = F.rect(X(50), 34, X(60) - X(50), 18, { fill: '#e4e1d8', c: 'none', w: 0 }) + F.rect(X(60), 34, X(70) - X(60), 18, { fill: '#fbe3b0', c: 'none', w: 0 }) +
      F.rect(X(70), 34, X(76) - X(70), 18, { fill: C.f2, c: 'none', w: 0 }) + F.rect(X(76), 34, X(85) - X(76), 18, { fill: '#bfe6cf', c: 'none', w: 0 }) + F.rect(10, 34, 140, 18, { c: C.mut, w: 1 });
    s += T((X(60) + X(70)) / 2, 43, 'G3', { s: 10.5, b: 1, c: C.amber }) + T((X(70) + X(76)) / 2, 43, 'G2', { s: 10.5, b: 1, c: C.navy }) + T((X(76) + X(85)) / 2, 43, 'G1', { s: 10.5, b: 1, c: C.ok });
    [60, 70, 76].forEach(function (p) { s += F.line(X(p), 52, X(p), 57, { c: C.mut, w: 1 }) + T(X(p), 64, String(p), { s: 10, c: C.mut }); });
    s += '<path d="M' + X(72.5) + ' 33 l-5 -8 h10 z" fill="' + C.or + '"/>' + T(X(72.5), 15, '72.5%', { s: 11, b: 1, c: C.or });
    s += T(80, 80, 'TFM in %', { s: 10, c: C.mut });
    return F.svg(160, 88, s, 'TFM scale: 60 to 70 percent is grade 3, 70 to 76 grade 2, 76 and above grade 1; a soap at 72.5 percent is grade 2');
  })();

  // tip 6: vinyl chloride opens its double bond
  var open = (function () {
    var s = '';
    function at(x, y, t, c) { return F.atom(x, y, t, { s: 11, r: 6.5, c: c || C.ink }); }
    s += F.bond(64, 26, 96, 26, 2, { g1: 8, g2: 8, c: C.or }) + F.bond(64, 26, 48, 12, 1, { g1: 8, g2: 7 }) + F.bond(64, 26, 48, 40, 1, { g1: 8, g2: 7 }) + F.bond(96, 26, 112, 12, 1, { g1: 8, g2: 7 }) + F.bond(96, 26, 112, 40, 1, { g1: 8, g2: 8 });
    s += F.atom(64, 26, 'C', { s: 12 }) + F.atom(96, 26, 'C', { s: 12 }) + at(48, 12, 'H') + at(48, 40, 'H') + at(112, 12, 'H') + at(114, 42, 'Cl', C.ok);
    s += T(26, 26, 'n', { s: 13, b: 1, it: 1 });
    s += F.arrow(80, 46, 80, 64, { c: C.or, h: 6 }) + T(88, 59, 'peroxide', { s: 10, a: 'start', c: C.mut });
    s += F.bond(38, 96, 64, 96, 1, { g2: 8 }) + F.bond(64, 96, 96, 96, 1, { g1: 8, g2: 8, c: C.or }) + F.bond(96, 96, 122, 96, 1, { g1: 8 });
    s += F.bond(64, 96, 64, 73, 1, { g1: 8, g2: 6 }) + F.bond(64, 96, 64, 119, 1, { g1: 8, g2: 6 }) + F.bond(96, 96, 96, 73, 1, { g1: 8, g2: 6 }) + F.bond(96, 96, 96, 119, 1, { g1: 8, g2: 7 });
    s += F.atom(64, 96, 'C', { s: 12 }) + F.atom(96, 96, 'C', { s: 12 }) + at(64, 73, 'H') + at(64, 119, 'H') + at(96, 73, 'H') + at(96, 120, 'Cl', C.ok);
    s += F.path('M46 76 L42 76 L42 116 L46 116', { c: C.ink, w: 1.5 }) + F.path('M114 76 L118 76 L118 116 L114 116', { c: C.ink, w: 1.5 }) + T(124, 118, 'n', { s: 11, b: 1, it: 1 });
    s += T(140, 84, 'PVC', { s: 10.5, b: 1, c: C.navy });
    return F.svg(160, 128, s, 'vinyl chloride opens its carbon-carbon double bond; the PVC repeat unit keeps every atom of the monomer');
  })();

  // tip 7: the link tells the class
  var links = (function () {
    var R = [['–CO–NH–', C.or2, C.or, 'polyamide', 'nylons'], ['–CO–O–', C.f1, C.navy, 'polyester', 'terylene, PHBV'], ['–C–C–', '#eeeae0', C.mut, 'only C–C', 'polythene, PVC']], s = '';
    R.forEach(function (r, i) {
      var y = 20 + i * 38;
      s += F.rect(4, y - 11, 60, 22, { fill: r[1], c: r[2], w: 1.3, r: 6 }) + T(34, y, r[0], { s: 11, b: 1, c: r[2] });
      s += F.arrow(68, y, 82, y, { c: C.mut, h: 5, w: 1.2 }) + T(86, y - 6, r[3], { s: 10.5, b: 1, c: r[2], a: 'start' }) + T(86, y + 7, r[4], { s: 10, c: C.ink, a: 'start' });
    });
    return F.svg(160, 114, s, 'amide link means polyamide such as nylon; ester link means polyester such as terylene or PHBV; only carbon-carbon bonds means an addition polymer such as polythene');
  })();

  // types: polymers by molecular forces
  var elast = (function () {
    var s = '', i;
    for (i = 0; i < 7; i++) s += '<ellipse cx="' + (22 + i * 11) + '" cy="28" rx="7" ry="14" fill="none" stroke="' + C.navy + '" stroke-width="1.6"/>';
    s += F.arrow(16, 58, 94, 58, { c: C.or, both: 1, h: 5, w: 1.3 }) + T(55, 50, 'stretch', { s: 10, c: C.or });
    return F.svg(110, 68, s, 'elastomer: coiled chains stretch and spring back');
  })();
  var fibre = (function () {
    var s = '';
    [14, 32, 50].forEach(function (y) { s += F.line(10, y, 100, y, { c: C.navy, w: 2 }); });
    [28, 55, 82].forEach(function (x) { s += F.line(x, 17, x, 29, { c: C.or, w: 1.4, dash: 1 }) + F.line(x + 6, 35, x + 6, 47, { c: C.or, w: 1.4, dash: 1 }); });
    s += T(55, 62, 'strong forces', { s: 10, c: C.or });
    return F.svg(110, 68, s, 'fibre: straight chains held side by side by strong forces such as hydrogen bonds');
  })();
  var thermo = (function () {
    var s = F.curve([[8, 16], [30, 8], [55, 20], [80, 10], [102, 18]], { c: C.navy, w: 1.8 }) + F.curve([[8, 34], [32, 42], [56, 30], [80, 40], [102, 32]], { c: C.navy, w: 1.8 }) +
      F.curve([[8, 50], [30, 44], [56, 54], [80, 46], [102, 52]], { c: C.navy, w: 1.8 });
    s += T(55, 62, 'chains not linked', { s: 10, c: C.mut });
    return F.svg(110, 68, s, 'thermoplastic: separate chains that slide when heated');
  })();
  var tset = (function () {
    var s = zz(8, 12, 96, { st: 8, a: 3.5 }) + zz(8, 34, 96, { st: 8, a: 3.5 });
    [16, 40, 64, 88].forEach(function (x) { s += F.line(x, 15, x, 31, { c: C.or, w: 2 }) + F.line(x + 8, 37, x + 8, 50, { c: C.or, w: 2 }); });
    s += zz(8, 54, 96, { st: 8, a: 3.5 });
    return F.svg(110, 68, s, 'thermosetting polymer: chains joined by covalent cross-links into a network');
  })();

  window.TC12_TIPS = {
    id: 'u15',
    title: 'Chemistry in Everyday Life',
    tagline: 'Name the class, give two examples, write the equation',
    about: { text: 'This short, descriptive unit takes chemistry into the medicine cabinet, the kitchen, the bathroom and the plastics around you: drugs and how they act, food additives, soaps and detergents, and polymers. Almost every answer is a definition, a class with two named examples, or a polymer with its monomer.', fig: about },
    example: { text: 'Why does soap fail in hard water? Ca²⁺ and Mg²⁺ ions turn it into insoluble scum: 2C₁₇H₃₅COONa + Ca²⁺ → (C₁₇H₃₅COO)₂Ca↓ + 2Na⁺. The soap is used up before it can make micelles. Detergents still work, because their calcium and magnesium salts are soluble.', fig: scum },
    remember: ['$\\text{TI} = \\frac{\\text{maximum tolerated dose}}{\\text{minimum curative dose}}$', 'Tail in the grease, head in the water', 'Branched LDPE, linear HDPE; only linear detergents are biodegradable', 'Natural rubber is cis-1,4-polyisoprene'],
    tips: [
      { icon: 'scale', col: 'navy', title: 'Therapeutic index: bigger is safer', fig: ti,
        how: 'Divide the largest dose the body tolerates by the smallest dose that cures. A big ratio leaves a wide gap between the curing dose and the harmful dose.',
        ex: ['Drug A cures at 5 mg, tolerated up to 400 mg: $\\text{TI} = \\frac{400}{5} = 80$', 'Drug B cures at 10 mg, tolerated up to 150 mg: $\\text{TI} = \\frac{150}{10} = 15$', 'A has the larger TI, so <b>A is the safer drug</b>'] },
      { icon: 'target', col: 'or', title: 'Same site or other site, on or off', fig: rec,
        how: 'At an enzyme, a look-alike in the active site is a <b>competitive</b> inhibitor; one that binds elsewhere and changes the site’s shape is <b>allosteric</b>. At a receptor, an agonist switches it on and an antagonist blocks it.',
        ex: ['Sulphanilamide sits where PABA should: competitive inhibitor of DHPS', 'Morphine acts like the body’s own messenger at opioid receptors: <b>agonist</b>', 'Caffeine blocks adenosine receptors, so you feel less sleepy: <b>antagonist</b>'] },
      { icon: 'drop', col: 'ok', title: 'Antiseptic or disinfectant? Ask what it touches', fig: phen,
        how: 'Living tissue (skin, cuts, eyes) needs an antiseptic; floors, drains and instruments take a disinfectant. The same substance can be either: only the concentration changes.',
        ex: ['Dettol on a cut: antiseptic (chloroxylenol + terpineol)', '0.2% phenol is an antiseptic; 1% phenol is a disinfectant', 'Chlorine at 0.2 to 0.4 ppm in drinking water: disinfectant'] },
      { icon: 'layers', col: 'vio', title: 'The sweetener ladder: A-S-S-A', fig: lad,
        how: 'Aspartame 100, saccharin 550, sucralose 600, alitame 2000: the order climbs A-S-S-A. To replace sugar, divide the mass of sugar by the sweetness number.',
        ex: ['12 g of sugar as sucralose: $\\frac{12}{600} = 0.02$ g, that is 20 mg', 'As alitame: $\\frac{12}{2000} = 0.006$ g, that is 6 mg', 'Baking a sweet? Use sucralose: aspartame breaks down when heated'] },
      { icon: 'check', col: 'teal', title: 'TFM: one division, three cut-offs', fig: tfm,
        how: 'TFM is the fatty matter as a percentage of the soap’s mass. Compare it with 76, 70 and 60: at least 76% is Grade 1, at least 70% Grade 2, at least 60% Grade 3.',
        ex: ['4.00 g of soap gives 2.90 g of fatty matter', '$\\text{TFM} = \\frac{2.90}{4.00}\\times 100 = 72.5\\%$', 'At least 70% but below 76%: <b>Grade 2</b>'] },
      { icon: 'loop', col: 'amber', title: 'Repeat unit: open the double bond', fig: open,
        how: 'For an addition polymer keep every atom of the monomer, turn C=C into C–C and put a bond out at each end. The repeat unit has the monomer’s molar mass, so $n = \\frac{M_{\\text{polymer}}}{M_{\\text{monomer}}}$.',
        ex: ['nCH₂=CHCl → –(CH₂–CHCl)ₙ– (PVC)', 'M(C₂H₃Cl) = 24 + 3 + 35.5 = 62.5 g mol⁻¹', 'PVC of 125000 g mol⁻¹: $n = \\frac{125000}{62.5} = 2000$'] },
      { icon: 'search', col: 'navy', title: 'Name the link, name the class', fig: links,
        how: 'An amide link –CO–NH– makes a polyamide, an ester link –CO–O– a polyester. Hydrolysable links are what make PHBV and nylon-2-nylon-6 biodegradable; a chain of only C–C bonds, as in polythene, resists microbes. In nylon-x,y, x counts the carbons of the diamine and y those of the diacid.',
        ex: ['Nylon-6,6: hexamethylenediamine (6 C) + adipic acid (6 C), amide links', 'Nylon-2-nylon-6: glycine (2 C) + ε-aminocaproic acid (6 C), biodegradable', 'Terylene: ethylene glycol + terephthalic acid, ester links: a polyester'] }
    ],
    types: { title: 'Polymers by molecular forces', items: [
      { name: 'Elastomers', note: 'weakest forces: rubber, neoprene', fig: elast },
      { name: 'Fibres', note: 'strong forces: nylon-6,6, terylene', fig: fibre },
      { name: 'Thermoplastics', note: 'soften on heating: polythene, PVC', fig: thermo },
      { name: 'Thermosetting', note: 'cross-linked, set for good: bakelite', fig: tset }
    ] },
    checklist: ['Give two named examples for every drug class', 'Recall Dettol, the TFM grades and the sweetness numbers', 'Draw the micelle and the enzyme active site neatly', 'Write each polymer with its monomer, conditions and one use', 'Show the H₂O lost in every condensation equation', 'Match each detergent type to its charge and its use'],
    motto: 'Every class needs <b>two</b> examples'
  };
})();
