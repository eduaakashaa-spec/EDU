/* Chemistry Studio (TN Class 12), Unit 12 Carbonyl Compounds and Carboxylic Acids: Infographic
   (drawn by static/js/studio_extras.js with the figure kit static/js/studio_figs.js; shapes in tools/studio_extras/check.js).
   TN State Board Chemistry Class 12, Volume 2, Unit 12. Every figure is a function, so each place that shows it gets a fresh copy.
   Values follow the unit's Quick sheet and Tips: pKa Cl₃CCOOH 0.64, HCOOH 3.75, C₆H₅COOH 4.20, CH₃COOH 4.76. */
(function () {
  var F = window.SX_FIG, C = F.C;
  function T(x, y, t, o) { return F.lab(x, y, t, Object.assign({ s: 10.5, c: C.navy, b: 1 }, o || {})); }
  function A(x, y, t, o) { return F.atom(x, y, t, Object.assign({ s: 12 }, o || {})); }
  function O(x, y, t) { return F.atom(x, y, t || 'O', { c: C.bad, s: 12.5 }); }
  // a test tube with liquid from y 40; extra fill at the bottom from yb (precipitate) or a coat on the walls
  function tube(cx, extra) {
    var l = cx - 14, r = cx + 14;
    return '<path d="M' + l + ' 40 L' + l + ' 92 Q' + l + ' 106 ' + cx + ' 106 Q' + r + ' 106 ' + r + ' 92 L' + r + ' 40 Z" fill="' + C.water + '"/>' + (extra || '') +
      F.path('M' + l + ' 16 L' + l + ' 92 Q' + l + ' 106 ' + cx + ' 106 Q' + r + ' 106 ' + r + ' 92 L' + r + ' 16', { c: C.navy, w: 1.6 });
  }

  // hub: the polar, planar carbonyl group and a nucleophile attacking its carbon
  function figHub() {
    var s = F.bond(100, 70, 83, 41, 1, { gap: 8 }) + F.bond(100, 70, 83, 99, 1, { gap: 8 }) + F.bond(100, 70, 150, 70, 2, { gap: 8 });
    s += A(100, 70, 'C', { c: C.ink }) + O(150, 70) + A(83, 41, 'R') + A(83, 99, 'R′');
    s += T(110, 56, 'δ+', { s: 11, c: C.or }) + T(150, 52, 'δ−', { s: 11, c: C.bad });
    s += F.curly(122, 73, 145, 78, { bow: 12 }) + F.curly(100, 118, 100, 81, { bow: 12 }) + T(100, 128, 'Nu⁻', { s: 12, c: C.or });
    s += T(115, 12, 'planar, about 120°', { s: 10, b: 0, c: C.mut });
    return F.svg(230, 140, s, 'the carbonyl group: a planar carbon double bonded to oxygen; oxygen pulls the electrons, so carbon is delta plus and a nucleophile attacks it while the pi electrons move onto oxygen');
  }
  // 1. making aldehydes: Rosenmund, Stephen, Etard
  function figMake() {
    var s = '', R = [['RCOCl', 'Pd/BaSO₄', 'RCHO'], ['RC≡N', 'SnCl₂/HCl', 'RCHO'], ['C₆H₅CH₃', 'CrO₂Cl₂', 'C₆H₅CHO']];
    R.forEach(function (r, i) {
      var y = 22 + i * 34;
      s += T(62, y, r[0], { a: 'end' }) + F.arrow(68, y, 108, y, { c: C.or, h: 5, w: 1.4 }) + T(88, y - 9, r[1], { s: 8.5, b: 0, c: C.mut }) + T(114, y, r[2], { a: 'start' });
    });
    return F.svg(170, 104, s, 'making aldehydes: an acid chloride with hydrogen over poisoned palladium (Rosenmund), a nitrile with stannous chloride and HCl then water (Stephen), toluene with chromyl chloride (Etard)');
  }
  // 2. nucleophilic addition: planar sp2 carbon becomes tetrahedral sp3
  function figAdd() {
    var s = F.bond(36, 56, 22, 34, 1, { gap: 8 }) + F.bond(36, 56, 22, 78, 1, { gap: 8 }) + F.bond(36, 56, 66, 56, 2, { gap: 8 });
    s += A(36, 56, 'C', { c: C.ink }) + O(66, 56) + A(22, 34, 'R') + A(22, 78, 'R');
    s += F.curly(44, 90, 39, 66, { bow: 10 }) + T(40, 98, 'Nu⁻', { s: 12, c: C.or });
    s += F.arrow(82, 56, 104, 56, { c: C.navy, h: 6, w: 1.6 });
    s += F.bond(130, 56, 116, 34, 1, { gap: 8 }) + F.bond(130, 56, 116, 78, 1, { gap: 8 }) + F.bond(130, 56, 154, 56, 1, { gap: 8 }) + F.bond(130, 56, 136, 82, 1, { g1: 8, g2: 9, wedge: 1, c: C.or });
    s += A(130, 56, 'C', { c: C.ink }) + O(156, 56, 'O⁻') + A(116, 34, 'R') + A(116, 78, 'R') + A(138, 88, 'Nu', { c: C.or });
    s += T(85, 104, 'sp² to sp³', { s: 9.5, b: 0, c: C.mut });
    return F.svg(170, 110, s, 'nucleophilic addition: the nucleophile bonds to the flat sp2 carbonyl carbon, which becomes a tetrahedral sp3 carbon carrying O minus; adding H plus then gives the product');
  }
  // 3. ammonia derivatives: addition then loss of water gives C=N
  function figNder() {
    var s = T(85, 20, 'R₂C=O  +  H₂N-G', { s: 11 }) + F.arrow(85, 30, 85, 52, { c: C.or, h: 6, w: 1.6 }) + T(93, 41, '− H₂O', { s: 9.5, a: 'start', c: C.or });
    s += T(85, 64, 'R₂C=N-G', { s: 11, c: C.ok });
    s += T(85, 84, 'G = OH: oxime', { s: 9.5, b: 0, c: C.ink });
    return F.svg(170, 92, s, 'a carbonyl compound with an ammonia derivative H2N-G adds and then loses water, giving a C=N compound such as an oxime');
  }
  // 4. iodoform test: yellow CHI3 at the bottom of the tube
  function figIodo() {
    var p = '<path d="M30 88 L30 92 Q30 106 44 106 Q58 106 58 92 L58 88 Z" fill="#f2c94c"/>', i;
    for (i = 0; i < 6; i++) p += F.dot(35 + i * 3.6, 95 + (i % 2) * 4, C.amber, 1.4);
    var s = tube(44, p) + T(66, 30, 'I₂ + NaOH, warm', { s: 9.5, a: 'start', b: 0, c: C.ink });
    s += F.arrow(70, 96, 61, 96, { c: C.amber, h: 4, w: 1.2 }) + T(72, 96, 'yellow CHI₃', { s: 10, a: 'start', c: C.amber });
    s += T(75, 118, 'CH₃CO- group present', { s: 9.5, b: 0, c: C.mut });
    return F.svg(150, 124, s, 'iodoform test: warming with iodine and sodium hydroxide gives a yellow precipitate of iodoform when the compound has a CH3CO group or a CH3CH(OH) group');
  }
  // 5. aldol: the α-carbon of one ethanal bonds to the carbonyl carbon of another
  function figAldol() {
    var s = T(85, 14, '2CH₃CHO', { s: 10.5 }) + F.arrow(85, 22, 85, 38, { c: C.navy, h: 5, w: 1.4 }) + T(92, 30, 'dil. NaOH', { s: 9, a: 'start', b: 0, c: C.mut });
    s += F.bond(24, 62, 66, 62, 1, { g1: 12, g2: 8 }) + F.bond(66, 62, 108, 62, 1, { g1: 8, g2: 12, c: C.or }) + F.bond(108, 62, 148, 62, 1, { g1: 12, g2: 12 });
    s += F.bond(66, 62, 66, 44, 1, { g1: 7, g2: 7 });
    s += A(24, 62, 'CH₃') + A(66, 62, 'CH') + A(108, 62, 'CH₂') + A(148, 62, 'CHO') + O(66, 44, 'OH');
    s += T(66, 80, 'β', { s: 11, it: 1, c: C.or }) + T(108, 80, 'α', { s: 11, it: 1, c: C.or });
    s += T(87, 98, 'β-hydroxy aldehyde', { s: 9.5, b: 0, c: C.mut });
    return F.svg(170, 106, s, 'aldol: two ethanal molecules join by a new carbon-carbon bond between the alpha carbon of one and the carbonyl carbon of the other, giving 3-hydroxybutanal with OH on the beta carbon');
  }
  // 6. Tollens' test: a silver mirror on the inside of the tube
  function figTollens() {
    var coat = '<path d="M30 40 L30 92 Q30 106 44 106 Q58 106 58 92 L58 40 L54 40 L54 92 Q54 101 44 101 Q34 101 34 92 L34 40 Z" fill="#b8bfcc"/>';
    var s = tube(44, coat) + T(66, 30, 'Tollens + RCHO', { s: 9.5, a: 'start', b: 0, c: C.ink });
    s += F.arrow(70, 76, 61, 76, { c: C.mut, h: 4, w: 1.2 }) + T(72, 76, 'silver mirror', { s: 10, a: 'start', c: C.mut });
    s += T(75, 118, 'aldehyde present', { s: 9.5, b: 0, c: C.mut });
    return F.svg(150, 124, s, 'Tollens test: warming an aldehyde with ammoniacal silver nitrate coats the inside of the tube with a silver mirror');
  }
  // 7. acid strength: pKa bars to scale, 24 px per pKa unit
  function figPka() {
    var R = [['Cl₃CCOOH', 0.64], ['HCOOH', 3.75], ['C₆H₅COOH', 4.20], ['CH₃COOH', 4.76]], s = '';
    R.forEach(function (r, i) {
      var y = 18 + i * 24, w = r[1] * 24;
      s += T(46, y, r[0], { s: 9, a: 'end' }) + F.rect(50, y - 7, w, 14, { fill: i ? C.f2 : C.or2, c: i ? C.navy : C.or, w: 1, r: 2 });
      s += w > 40 ? T(50 + w - 4, y, r[1].toFixed(2), { s: 9, a: 'end', c: C.navy }) : T(50 + w + 4, y, r[1].toFixed(2), { s: 9, a: 'start', c: C.or });
    });
    s += T(85, 108, 'pKa: smaller means stronger acid', { s: 9.5, b: 0, c: C.mut });
    return F.svg(170, 116, s, 'pKa values drawn to scale: trichloroacetic acid 0.64, methanoic acid 3.75, benzoic acid 4.20, ethanoic acid 4.76; the smaller the pKa the stronger the acid');
  }
  // 8. acid derivatives: a staircase of reactivity
  function figStairs() {
    var R = ['RCOCl', '(RCO)₂O', 'RCOOR′', 'RCONH₂'], F2 = [C.or2, '#ffeedd', C.f1, '#f4f6fb'], s = '';
    R.forEach(function (r, i) {
      var x = 8 + i * 40, y = 24 + i * 18;
      s += F.rect(x, y, 40, 100 - y, { fill: F2[i], c: C.navy, w: 1.2 }) + T(x + 20, y - 8, r, { s: 9.5, c: i ? C.navy : C.or });
    });
    s += F.arrow(96, 32, 160, 52, { c: C.or, h: 5, w: 1.3 }) + T(128, 22, 'reactivity falls', { s: 9.5, b: 0, c: C.mut });
    return F.svg(172, 106, s, 'reactivity of acid derivatives as a staircase: acid chloride, then anhydride, then ester, then amide, the least reactive');
  }

  window.SX = {
    studio: 'tnchemistry12',
    id: 'u12',

    map: {
      title: 'Carbonyl Compounds and Carboxylic Acids',
      theme: 'A δ+ carbon that nucleophiles attack',
      big: 'Every compound in this unit has a C=O group. Oxygen pulls the π electrons, so the carbon is δ+ and nucleophiles add to it, while the hydrogens on the next carbon (α-H) are slightly acidic. One H on the carbonyl carbon makes an aldehyde, two carbons a ketone, an OH a carboxylic acid; swap that OH for Cl, OCOR, OR′ or NH₂ and you have the acid derivatives.',
      hub: { name: 'The carbonyl group', fig: figHub(),
        f: ['Nucleophiles add to the δ+ carbon', 'α-H present: aldol; none: Cannizzaro', '$pK_a = -\\log K_a$; smaller $pK_a$, stronger acid'] },
      nodes: [
        { name: 'Making aldehydes and ketones', fig: figMake(), key: 'CH₃COCl + H₂ → CH₃CHO + HCl (Rosenmund)', note: 'Also Stephen, ozonolysis and Cu at 573 K; Etard and Gattermann-Koch give benzaldehyde.' },
        { name: 'Nucleophilic addition', fig: figAdd(), key: 'CH₃CHO + HCN → CH₃CH(OH)CN', note: 'HCHO &gt; CH₃CHO &gt; CH₃COCH₃: aldehydes are less crowded and more δ+. NaHSO₃ and RMgX add the same way.' },
        { name: 'Ammonia derivatives', fig: figNder(), key: 'R₂C=O + H₂N-G → R₂C=N-G + H₂O', note: 'Best near pH 4 to 5. 2,4-DNP gives an orange-yellow precipitate with any aldehyde or ketone.' },
        { name: 'Reduction and iodoform', fig: figIodo(), key: 'C=O → CH₂: Clemmensen (Zn-Hg, conc. HCl) or Wolff-Kishner', note: 'LiAlH₄ or NaBH₄ give the alcohol. CH₃CO- or CH₃CH(OH)- gives yellow CHI₃ with I₂ and NaOH.' },
        { name: 'Aldol and Cannizzaro', fig: figAldol(), key: '2CH₃CHO ⇌ CH₃CH(OH)CH₂CHO (dil. NaOH)', note: 'No α-H: 2C₆H₅CHO + NaOH → C₆H₅CH₂OH + C₆H₅COONa (conc. NaOH, Cannizzaro).' },
        { name: 'Tests for aldehydes', fig: figTollens(), key: 'Tollens: silver mirror. Fehling: red Cu₂O', note: 'Tollens for every aldehyde; Fehling and Benedict for aliphatic aldehydes only. Simple ketones give neither.' },
        { name: 'Acidity of carboxylic acids', fig: figPka(), key: '−I groups lower the $pK_a$; +I groups raise it', note: 'The charge of RCOO⁻ is shared by two oxygens. Acids fizz with NaHCO₃; phenol does not.' },
        { name: 'Acid derivatives', fig: figStairs(), key: 'RCOCl &gt; (RCO)₂O &gt; RCOOR′ &gt; RCONH₂', note: 'A weaker base leaving, a more reactive derivative. Hoffmann: RCONH₂ → RNH₂, one carbon fewer.' }
      ],
      links: [[0, 3, 'C=O can be taken down to CH₂ or CH-OH by'], [1, 2, 'addition followed by loss of water gives'], [1, 4, 'when an α-carbanion is the nucleophile, addition becomes'], [5, 6, 'these tests oxidise an aldehyde to the anion of'], [6, 7, 'replace the OH by Cl, OCOR, OR′ or NH₂ for']],
      flow: { title: 'How to identify an unknown C=O compound', steps: ['NaHCO₃: brisk CO₂ means a carboxylic acid', '2,4-DNP: an orange-yellow precipitate means an aldehyde or ketone', 'Tollens: a silver mirror means an aldehyde', 'Fehling: red Cu₂O means an aliphatic aldehyde', 'Iodoform: yellow CHI₃ means CH₃CO- or CH₃CH(OH)-'] },
      numbers: [['0.64', 'pKa of Cl₃CCOOH, the strongest here'], ['3.75', 'pKa of HCOOH'], ['4.76', 'pKa of CH₃COOH'], ['414 K', 'b.p. of propanoic acid: H-bonded dimers'], ['289.5 K', 'freezing point of glacial acetic acid'], ['pH 4 to 5', 'best for ammonia derivatives']],
      connect: { before: ['Unit 11: oxidation of alcohols gives C=O compounds', 'Class 11: inductive effect and resonance'], after: ['Unit 13: amides and nitriles lead to amines', 'Unit 14: glucose has a CHO group, fructose a C=O group'] }
    }
  };
})();
