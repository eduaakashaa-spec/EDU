/* Chemistry Studio (TN Class 12), Unit 14 Biomolecules: Infographic
   (drawn by static/js/studio_extras.js with the figure kit static/js/studio_figs.js; shapes in tools/studio_extras/check.js).
   TN State Board Chemistry Class 12, Volume 2, Unit 14. Every figure is a function, so each place that shows it gets a fresh copy.
   Values follow the unit's Quick sheet and Tips: α-D-glucose +112°, β +18.7°, equilibrium about +52.5°; sucrose +66.6°;
   α-helix about 3.6 residues per turn; 3.4 Å between base pairs. */
(function () {
  var F = window.SX_FIG, C = F.C;
  function n(v) { return Math.round(v * 10) / 10; }
  function T(x, y, t, o) { return F.lab(x, y, t, Object.assign({ s: 10.5, c: C.navy, b: 1 }, o || {})); }
  function A(x, y, t, o) { return F.atom(x, y, t, Object.assign({ s: 11 }, o || {})); }
  function hex(cx, cy, r, o) { return F.poly(F.ringPts(cx, cy, r), Object.assign({ fill: C.ok2, c: C.ok, w: 1.4 }, o || {})); }
  function pent(cx, cy, r, a0, o) {
    var p = [], k; for (k = 0; k < 5; k++) { var a = (a0 + k * 72) * Math.PI / 180; p.push([cx + r * Math.cos(a), cy + r * Math.sin(a)]); }
    return { d: F.poly(p, Object.assign({ fill: '#fff6dc', c: C.amber, w: 1.4 }, o || {})), p: p };
  }

  // hub: three chains of small units, each link made with loss of water
  function figHub() {
    var s = '', i;
    for (i = 0; i < 3; i++) s += hex(30 + i * 50, 24, 12);
    s += F.line(40.4, 24, 69.6, 24, { c: C.ink, w: 1.4 }) + F.line(90.4, 24, 119.6, 24, { c: C.ink, w: 1.4 }) + A(55, 24, 'O', { c: C.bad, s: 10 }) + A(105, 24, 'O', { c: C.bad, s: 10 });
    s += T(168, 24, 'glycosidic', { s: 9.5, a: 'start', c: C.ok });
    s += F.line(41, 68, 69, 68, { c: C.ink, w: 1.4 }) + F.line(91, 68, 119, 68, { c: C.ink, w: 1.4 });
    for (i = 0; i < 3; i++) s += F.circ(30 + i * 50, 68, 11, { fill: C.or2, c: C.or, w: 1.4 }) + T(30 + i * 50, 68.5, 'aa', { s: 9, c: C.or });
    s += T(55, 59, 'CO-NH', { s: 7.5, c: C.ink }) + T(105, 59, 'CO-NH', { s: 7.5, c: C.ink }) + T(168, 68, 'peptide', { s: 9.5, a: 'start', c: C.or });
    s += F.line(12, 106, 136, 106, { c: C.ink, w: 1.4 });
    for (i = 0; i < 3; i++) {
      var x = 36 + i * 50;
      s += pent(x, 106, 9, -90).d + F.line(x, 115, x, 120, { c: C.ink, w: 1.2 }) + F.rect(x - 7, 120, 14, 11, { fill: C.f1, c: C.navy, w: 1, r: 2 }) + T(x, 126, ['A', 'T', 'G'][i], { s: 8.5 });
      s += F.circ(x - 25, 106, 6, { fill: C.f2, c: C.vio, w: 1.2 }) + T(x - 25, 106.5, 'P', { s: 8, c: C.vio });
    }
    s += T(168, 106, 'phosphodiester', { s: 9.5, a: 'start', c: C.vio });
    s += T(110, 140, 'every link forms with loss of H₂O', { s: 9.5, b: 0, c: C.mut });
    return F.svg(250, 146, s, 'three chains of small units: sugar rings joined by glycosidic oxygen links, amino acids joined by peptide bonds, and nucleotides (phosphate, sugar, base) joined by phosphodiester links; every link forms with loss of water');
  }
  // 1. D-glucose as a Fischer projection
  function figFischer() {
    var s = F.line(60, 24, 60, 112, { c: C.ink, w: 1.6 }), R = [[38, 'H', 'OH'], [58, 'HO', 'H'], [78, 'H', 'OH'], [98, 'H', 'OH']];
    s += T(60, 16, 'CHO', { s: 11 });
    R.forEach(function (r, i) {
      s += F.line(40, r[0], 80, r[0], { c: C.ink, w: 1.6 });
      s += T(36, r[0], r[1], { s: 10.5, a: 'end', c: r[1] === 'HO' ? C.bad : C.ink, b: r[1] === 'HO' ? 1 : 0 });
      s += T(84, r[0], r[2], { s: 10.5, a: 'start', c: r[2] === 'OH' ? (i === 3 ? C.or : C.bad) : C.ink, b: r[2] === 'OH' ? 1 : 0 });
    });
    s += T(60, 120, 'CH₂OH', { s: 11 }) + T(60, 140, 'D-glucose', { s: 9.5, b: 0, c: C.mut });
    return F.svg(120, 148, s, 'Fischer projection of D-glucose: CHO at the top, OH on the right at C2, left at C3, right at C4 and right at C5, which makes it a D-sugar');
  }
  // 2. α-D-glucopyranose as a Haworth ring
  function figHaworth() {
    var O = [110, 40], C1 = [140, 58], C2 = [116, 78], C3 = [68, 78], C4 = [44, 58], C5 = [68, 40], s = '';
    s += F.path('M' + C5.join(' ') + ' L' + (O[0] - 7) + ' ' + O[1] + ' M' + (O[0] + 6) + ' ' + (O[1] + 4) + ' L' + C1.join(' ') + ' L' + C2.join(' ') + ' M' + C3.join(' ') + ' L' + C4.join(' ') + ' L' + C5.join(' '), { c: C.ink, w: 1.6 });
    s += F.line(C2[0], C2[1], C3[0], C3[1], { c: C.ink, w: 3.6 }) + T(O[0], O[1], 'O', { s: 11, c: C.bad });
    s += F.line(68, 40, 68, 24, { c: C.ink, w: 1.4 }) + T(68, 16, 'CH₂OH', { s: 10 });
    s += F.line(140, 58, 140, 78, { c: C.ink, w: 1.4 }) + T(140, 86, 'OH', { s: 10, c: C.or });
    s += F.line(116, 78, 116, 96, { c: C.ink, w: 1.4 }) + T(116, 104, 'OH', { s: 10, c: C.bad });
    s += F.line(44, 58, 44, 76, { c: C.ink, w: 1.4 }) + T(44, 84, 'OH', { s: 10, c: C.bad });
    s += F.line(68, 78, 68, 64, { c: C.ink, w: 1.4 }) + T(78, 58, 'OH', { s: 10, c: C.bad });
    s += T(150, 44, '1', { s: 9, c: C.or }) + T(90, 122, 'α-D-glucose: C1-OH down', { s: 9.5, b: 0, c: C.mut });
    return F.svg(180, 130, s, 'Haworth ring of alpha-D-glucopyranose: five carbons and one oxygen; CH2OH up on C5, OH down on C4, up on C3, down on C2, and down on C1 for the alpha anomer');
  }
  // 3. sucrose: glucose C1 joined through O to fructose C2
  function figSucrose() {
    var hp = [], k; for (k = 0; k < 6; k++) { var a = k * Math.PI / 3; hp.push([50 + 22 * Math.cos(a), 50 + 22 * Math.sin(a)]); }
    var pf = pent(130, 52, 20, 180), s = F.poly(hp, { fill: C.ok2, c: C.ok, w: 1.4 }) + pf.d;
    s += F.line(72, 50, 85, 51, { c: C.ink, w: 1.6 }) + F.line(97, 51.5, 110, 52, { c: C.ink, w: 1.6 }) + A(91, 51, 'O', { c: C.bad, s: 11 });
    s += T(91, 66, 'α1-β2', { s: 9.5, c: C.or }) + T(50, 88, 'glucose', { s: 9.5, c: C.ok }) + T(130, 88, 'fructose', { s: 9.5, c: C.amber });
    s += T(90, 12, 'no free anomeric C', { s: 9.5, b: 0, c: C.mut });
    return F.svg(170, 96, s, 'sucrose: C1 of alpha-glucose is joined through an oxygen to C2 of beta-fructose; both anomeric carbons are used in the link, so sucrose is a non-reducing sugar');
  }
  // 4. an amino acid as a zwitterion
  function figZw() {
    var s = F.bond(30, 50, 66, 50, 1, { g1: 16, g2: 7 }) + F.bond(66, 50, 66, 28, 1, { gap: 7 }) + F.bond(66, 50, 100, 50, 1, { gap: 7 }) + F.bond(100, 50, 100, 28, 2, { gap: 7 }) + F.bond(100, 50, 132, 50, 1, { g1: 7, g2: 9 });
    s += A(30, 50, 'H₃N⁺', { c: C.bad }) + A(66, 50, 'C', { c: C.ink }) + A(66, 26, 'R') + A(100, 50, 'C', { c: C.ink }) + A(100, 26, 'O', { c: C.navy }) + A(136, 50, 'O⁻', { c: C.navy });
    s += T(85, 80, 'dipolar ion: + on N, − on O', { s: 9.5, b: 0, c: C.mut });
    return F.svg(170, 90, s, 'an amino acid as a zwitterion: the NH3 plus group carries the positive charge and the carboxylate COO minus the negative charge');
  }
  // 5. the peptide bond in glycylalanine
  function figPep() {
    var s = F.rect(70, 18, 48, 66, { fill: C.or2, c: C.or, w: 1.2, r: 6, dash: 1 });
    s += F.bond(18, 52, 50, 52, 1, { g1: 11, g2: 11 }) + F.bond(50, 52, 80, 52, 1, { g1: 11, g2: 7 }) + F.bond(80, 52, 80, 30, 2, { gap: 7 }) + F.bond(80, 52, 108, 52, 1, { gap: 7 });
    s += F.bond(108, 52, 108, 72, 1, { gap: 7 }) + F.bond(108, 52, 136, 52, 1, { g1: 7, g2: 9 }) + F.bond(136, 52, 136, 30, 1, { g1: 7, g2: 8 }) + F.bond(136, 52, 166, 52, 1, { g1: 9, g2: 15 });
    s += A(18, 52, 'H₂N') + A(50, 52, 'CH₂') + A(80, 52, 'C', { c: C.ink }) + A(80, 28, 'O', { c: C.bad }) + A(108, 52, 'N', { c: C.navy }) + A(108, 74, 'H') + A(136, 52, 'CH') + A(136, 26, 'CH₃') + A(166, 52, 'COOH');
    s += T(94, 92, 'peptide bond', { s: 9.5, c: C.or });
    return F.svg(184, 98, s, 'glycylalanine: the CO-NH peptide bond joins glycine and alanine; it forms with loss of one water molecule');
  }
  // 6. DNA: A pairs with T by two hydrogen bonds, G with C by three
  function figDNA() {
    var R = [['A', 'T', 2], ['G', 'C', 3], ['T', 'A', 2], ['C', 'G', 3]], s = F.line(30, 12, 30, 104, { c: C.vio, w: 3 }) + F.line(140, 12, 140, 104, { c: C.vio, w: 3 });
    R.forEach(function (r, i) {
      var y = 24 + i * 24, k;
      s += F.line(30, y, 34, y, { c: C.vio, w: 1.4 }) + F.rect(34, y - 8, 44, 16, { fill: C.f1, c: C.navy, w: 1, r: 3 }) + T(56, y, r[0], { s: 11 });
      s += F.rect(92, y - 8, 44, 16, { fill: C.or2, c: C.or, w: 1, r: 3 }) + T(114, y, r[1], { s: 11, c: C.or }) + F.line(136, y, 140, y, { c: C.vio, w: 1.4 });
      for (k = 0; k < r[2]; k++) { var yy = y + (k - (r[2] - 1) / 2) * 4.5; s += F.line(79, yy, 91, yy, { c: C.ink, w: 1, dash: 1 }); }
      s += T(156, y, String(r[2]), { s: 10, c: C.mut });
    });
    s += T(30, 6, '5′', { s: 9, c: C.vio }) + T(30, 112, '3′', { s: 9, c: C.vio }) + T(140, 6, '3′', { s: 9, c: C.vio }) + T(140, 112, '5′', { s: 9, c: C.vio });
    return F.svg(170, 118, s, 'base pairing in DNA: adenine pairs with thymine by two hydrogen bonds and guanine with cytosine by three; the two strands run in opposite directions');
  }
  // 7. a triglyceride: glycerol esterified by three fatty acids
  function figTri() {
    var s = '', i;
    for (i = 0; i < 3; i++) {
      var y = 22 + i * 26, d = 'M76 ' + y, x;
      for (x = 76; x < 148; x += 9) d += ' L' + (x + 4.5) + ' ' + (y + ((x - 76) / 9 % 2 ? 5 : -5)) + ' L' + (x + 9) + ' ' + y;
      s += F.line(44, y, 54, y, { c: C.ink, w: 1.4 }) + T(64, y, 'OCO', { s: 9, c: C.bad }) + F.path(d, { c: C.amber, w: 1.6 });
      s += T(30, y, i === 1 ? 'CH' : 'CH₂', { s: 10 });
    }
    s += F.line(30, 28, 30, 42, { c: C.ink, w: 1.4 }) + F.line(30, 54, 30, 68, { c: C.ink, w: 1.4 });
    s += T(80, 98, 'glycerol + 3 fatty acids', { s: 9.5, b: 0, c: C.mut });
    return F.svg(160, 104, s, 'a triglyceride: each of the three OH groups of glycerol is esterified by a long-chain fatty acid');
  }
  // 8. vitamins and the disease their lack causes
  function figVit() {
    var s = F.grid(8, 8, [54, 108], 19, [['Vitamin', 'Lack causes'], ['A', 'night blindness'], ['D', 'rickets'], ['C', 'scurvy'], ['K', 'delayed clotting']], { s: 10 });
    return F.svg(170, 106, s, 'table of vitamins: lack of vitamin A causes night blindness, D rickets, C scurvy, and K delays blood clotting');
  }

  window.SX = {
    studio: 'tnchemistry12',
    id: 'u14',

    map: {
      title: 'Biomolecules',
      theme: 'Small units joined by losing water',
      big: 'The large molecules of life are chains of small units. Glucose units join by glycosidic links into starch and cellulose, amino acids by peptide bonds into proteins, nucleotides by phosphodiester links into DNA and RNA, and fatty acids esterify glycerol to give fats. Each link forms with loss of water and breaks on hydrolysis; the shape the chain then takes decides what it does.',
      hub: { name: 'Units, links and chains', fig: figHub(),
        f: ['unit + unit → link + H₂O; hydrolysis adds it back', '$n$ units in a chain: $n - 1$ links, $n - 1$ H₂O lost', 'Free anomeric C-OH: a reducing sugar'] },
      nodes: [
        { name: 'Carbohydrates and glucose', fig: figFischer(), key: 'C₆H₁₂O₆: CHO-(CHOH)₄-CH₂OH', note: 'D or L from the OH on the lowest chiral carbon. An aldohexose has 4 chiral C, so $2^{4} = 16$ isomers.' },
        { name: 'Ring form and mutarotation', fig: figHaworth(), key: 'C5-OH adds to C1=O: a pyranose ring', note: 'Anomers differ only at C1: α +112°, β +18.7°; in water each drifts to about +52.5°.' },
        { name: 'Disaccharides and polysaccharides', fig: figSucrose(), key: 'Sucrose: α-glucose C1 to β-fructose C2, non-reducing', note: 'Maltose and lactose are reducing. Starch: α links; cellulose: β(1→4), which humans cannot digest.' },
        { name: 'Amino acids', fig: figZw(), key: 'H₂N-CHR-COOH ⇌ H₃N⁺-CHR-COO⁻', note: 'Net charge zero at the isoelectric point. All but glycine are chiral; ten are essential.' },
        { name: 'Proteins and enzymes', fig: figPep(), key: '-CO-NH-: $n$ amino acids, $n - 1$ peptide bonds', note: 'Primary to quaternary structure; denaturation keeps only the primary. Enzymes: E + S ⇌ [ES] → E + P.' },
        { name: 'Nucleic acids', fig: figDNA(), key: 'A=T (2 H-bonds), G≡C (3 H-bonds)', note: 'Nucleotide = base + sugar + phosphate. DNA: deoxyribose, T; RNA: ribose, U.' },
        { name: 'Lipids', fig: figTri(), key: 'Glycerol + 3RCOOH → triglyceride + 3H₂O', note: 'Fats are esters of glycerol with long-chain fatty acids; waxes use a long-chain alcohol instead.' },
        { name: 'Vitamins and hormones', fig: figVit(), key: 'Fat soluble: A, D, E, K. Water soluble: B group, C', note: 'Hormones are chemical messengers: insulin is a protein; estrogen and testosterone are steroids.' }
      ],
      links: [[0, 1, 'the C5-OH closing onto C1 turns the chain into'], [1, 2, 'a glycosidic link at the anomeric carbon builds'], [3, 4, 'peptide bonds, with loss of water, join them into'], [5, 4, 'the base sequence sets the amino acid order in'], [6, 7, 'fats carry the fat-soluble vitamins of'], [4, 7, 'insulin, a protein, is one of the']],
      flow: { title: 'From gene to working protein', steps: ['DNA stores the message as a sequence of bases', 'The message is copied into mRNA, with U in place of T', 'tRNA brings each amino acid to match the message', 'Peptide bonds join the amino acids on the ribosome (rRNA)', 'The chain folds into a working protein, such as an enzyme'] },
      numbers: [['+112°', 'specific rotation of α-D-glucose'], ['+18.7°', 'β-D-glucose'], ['16', 'optical isomers of an aldohexose'], ['3.6', 'amino acids per turn of the α-helix'], ['3.4 Å', 'between base pairs in DNA'], ['10', 'essential amino acids']],
      connect: { before: ['Units 11 and 12: OH and C=O groups', 'Unit 10: enzymes as catalysts', 'Class 11: optical isomerism'], after: ['Unit 15: food, drugs and polymers', 'Biology: nutrition and genetics'] }
    }
  };
})();
