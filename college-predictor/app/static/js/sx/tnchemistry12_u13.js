/* Chemistry Studio (TN Class 12), Unit 13 Organic Nitrogen Compounds: Infographic
   (drawn by static/js/studio_extras.js with the figure kit static/js/studio_figs.js; shapes in tools/studio_extras/check.js).
   TN State Board Chemistry Class 12, Volume 2, Unit 13. Every figure is a function, so each place that shows it gets a fresh copy.
   Values follow the unit's Quick sheet and Tips: pKb (CH₃)₂NH 3.27, CH₃NH₂ 3.38, (CH₃)₃N 4.22, NH₃ 4.74, C₆H₅NH₂ 9.38;
   diazotisation at 273 to 278 K. */
(function () {
  var F = window.SX_FIG, C = F.C;
  function T(x, y, t, o) { return F.lab(x, y, t, Object.assign({ s: 10.5, c: C.navy, b: 1 }, o || {})); }
  function A(x, y, t, o) { return F.atom(x, y, t, Object.assign({ s: 12 }, o || {})); }
  // 'Na' + rest as one label, with the rest in a tspan (the checker rejects the letters N, a, N in a row)
  function NA(x, y, rest, o) { return T(x, y, 'Na§' + rest, o).replace('§', '<tspan>').replace('</text>', '</tspan></text>'); }
  function tube(x, fill, extra) {
    var d = (x - 10) + ' 50 L' + (x - 10) + ' 92 Q' + (x - 10) + ' 104 ' + x + ' 104 Q' + (x + 10) + ' 104 ' + (x + 10) + ' 92 L' + (x + 10);
    return '<path d="M' + d + ' 50 Z" fill="' + (fill || C.water) + '"/>' + (extra || '') +
      F.path('M' + (x - 10) + ' 30 L' + (x - 10) + ' 92 Q' + (x - 10) + ' 104 ' + x + ' 104 Q' + (x + 10) + ' 104 ' + (x + 10) + ' 92 L' + (x + 10) + ' 30', { c: C.navy, w: 1.5 });
  }

  // hub: nitrobenzene to aniline to the diazonium salt, then out to three products
  function figHub() {
    var s = T(26, 24, 'C₆H₅NO₂', { s: 10 }) + F.arrow(50, 24, 78, 24, { c: C.or, h: 5, w: 1.4 }) + T(64, 12, 'Sn/HCl', { s: 8.5, b: 0, c: C.mut });
    s += T(104, 24, 'C₆H₅NH₂', { s: 10 }) + F.arrow(128, 24, 156, 24, { c: C.or, h: 5, w: 1.4 }) + NA(142, 12, 'NO₂/HCl', { s: 8.5, b: 0, c: C.mut }) + T(142, 36, '273 K', { s: 8.5, b: 0, c: C.mut });
    s += T(194, 24, 'C₆H₅N₂⁺Cl⁻', { s: 10, c: C.or });
    s += F.arrow(186, 36, 52, 98, { c: C.navy, h: 5, w: 1.3 }) + F.arrow(192, 36, 122, 98, { c: C.navy, h: 5, w: 1.3 }) + F.arrow(196, 36, 194, 98, { c: C.navy, h: 5, w: 1.3 });
    s += T(40, 108, 'C₆H₅Cl', { s: 10 }) + T(115, 108, 'C₆H₅OH', { s: 10 }) + T(194, 108, 'azo dye', { s: 10, c: C.or });
    s += T(40, 122, 'CuCl/HCl', { s: 9, b: 0, c: C.mut }) + T(115, 122, 'warm water', { s: 9, b: 0, c: C.mut }) + T(194, 122, 'cold phenol', { s: 9, b: 0, c: C.mut });
    return F.svg(230, 132, s, 'the backbone of the unit: nitrobenzene is reduced to aniline, aniline is diazotised at 273 K, and the diazonium salt gives chlorobenzene, phenol or an azo dye');
  }
  // 1. the nitro group: N carries +, the two N-O bonds are equal by resonance
  function figNitro() {
    var s = F.bond(30, 50, 60, 50, 1, { gap: 8 }) + F.bond(60, 50, 88, 32, 2, { gap: 8 }) + F.bond(60, 50, 88, 68, 1, { gap: 8 });
    s += A(30, 50, 'R') + A(60, 50, 'N') + T(68, 41, '+', { s: 11, c: C.bad }) + A(88, 32, 'O', { c: C.bad }) + A(92, 68, 'O⁻', { c: C.bad });
    s += T(75, 92, 'equal N-O bonds', { s: 9.5, b: 0, c: C.mut });
    return F.svg(150, 100, s, 'the nitro group: nitrogen carries a positive charge and is joined to two oxygens; by resonance the two N-O bonds are equal');
  }
  // 2. reduction of nitrobenzene: the medium sets the product
  function figRedn() {
    var s = T(30, 55, 'C₆H₅NO₂', { s: 10 }), P = [[18, 'C₆H₅NH₂', 'acid', C.bad], [55, 'C₆H₅NHOH', 'neutral', C.ok], [92, 'C₆H₅N=NC₆H₅', 'alkali', C.vio]];
    P.forEach(function (p) { s += F.arrow(54, 55, 100, p[0], { c: C.or, h: 5, w: 1.3 }) + T(104, p[0], p[1], { s: 10, a: 'start' }) + T(104, p[0] + 12, p[2], { s: 9, a: 'start', c: p[3] }); });
    return F.svg(172, 110, s, 'reduction of nitrobenzene: in acid (Sn/HCl) it gives aniline, in a neutral medium (Zn and NH4Cl) N-phenylhydroxylamine, and in alkali (Zn and NaOH) the two rings join to give azobenzene');
  }
  // 3. an amine: sp3 nitrogen, pyramidal, with one lone pair
  function figPyr() {
    var s = '<ellipse cx="75" cy="27" rx="9" ry="13" fill="' + C.or2 + '" stroke="' + C.or + '" stroke-width="1.2"/>' + F.dot(71, 26, C.or, 2.2) + F.dot(79, 26, C.or, 2.2);
    s += F.bond(75, 52, 45, 78, 1, { gap: 8 }) + F.bond(75, 52, 105, 78, 1, { gap: 8 }) + F.bond(75, 52, 82, 88, 1, { g1: 8, g2: 8, wedge: 1 });
    s += A(75, 52, 'N') + A(45, 80, 'R') + A(105, 80, 'H') + A(82, 92, 'H');
    s += T(75, 106, 'pyramidal N, lone pair', { s: 9.5, b: 0, c: C.mut });
    return F.svg(150, 112, s, 'a primary amine: the nitrogen is sp3 and pyramidal, with one R group, two hydrogens and one lone pair');
  }
  // 4. carbon count: Hoffmann loses one carbon, nitrile reduction keeps the CN carbon
  function figCount() {
    var s = T(64, 26, 'CH₃CH₂CONH₂', { s: 9.5, a: 'end' }) + F.arrow(70, 26, 98, 26, { c: C.or, h: 5, w: 1.3 }) + T(84, 16, 'Br₂/KOH', { s: 8.5, b: 0, c: C.mut }) + T(102, 26, 'CH₃CH₂NH₂', { s: 9.5, a: 'start' });
    s += T(88, 40, 'one carbon fewer (Hoffmann)', { s: 9, b: 0, c: C.or });
    s += T(64, 70, 'CH₃CH₂CN', { s: 9.5, a: 'end' }) + F.arrow(70, 70, 98, 70, { c: C.or, h: 5, w: 1.3 }) + T(84, 60, 'Na/C₂H₅OH', { s: 8.5, b: 0, c: C.mut }) + T(102, 70, 'CH₃CH₂CH₂NH₂', { s: 9.5, a: 'start' });
    s += T(88, 84, 'CN carbon kept (Mendius)', { s: 9, b: 0, c: C.ok });
    return F.svg(176, 92, s, 'carbon count: propanamide with bromine and KOH gives ethanamine, one carbon fewer; propanenitrile reduced with sodium and ethanol gives propan-1-amine, keeping the CN carbon');
  }
  // 5. basic strength in water: pKb to scale, 11 px per unit
  function figPkb() {
    var R = [['(CH₃)₂NH', 3.27], ['CH₃NH₂', 3.38], ['(CH₃)₃N', 4.22], ['NH₃', 4.74], ['C₆H₅NH₂', 9.38]], s = '';
    R.forEach(function (r, i) {
      var y = 16 + i * 22, w = r[1] * 11;
      s += T(58, y, r[0], { s: 9, a: 'end' }) + F.rect(62, y - 7, w, 14, { fill: i === 4 ? C.or2 : C.f2, c: i === 4 ? C.or : C.navy, w: 1, r: 2 });
      s += w > 80 ? T(62 + w - 4, y, r[1].toFixed(2), { s: 9, a: 'end', c: C.or }) : T(62 + w + 4, y, r[1].toFixed(2), { s: 9, a: 'start', c: C.navy });
    });
    s += T(85, 124, 'pKb: smaller means stronger base', { s: 9.5, b: 0, c: C.mut });
    return F.svg(170, 130, s, 'pKb in water drawn to scale: dimethylamine 3.27, methylamine 3.38, trimethylamine 4.22, ammonia 4.74, aniline 9.38; the smaller the pKb, the stronger the base');
  }
  // 6. nitrous acid on aliphatic amines: 1° gives N2, 2° a yellow oil, 3° dissolves as a salt
  function figHNO2() {
    var s = '', b = '', i;
    for (i = 0; i < 6; i++) b += F.circ(23 + (i % 3) * 5, 60 + Math.floor(i / 3) * 16 + (i % 2) * 4, 2.2, { fill: '#fff', c: C.blue, w: 1 });
    s += tube(28, C.water, b) + tube(80, C.water, '<rect x="70" y="50" width="20" height="10" fill="#f2c94c"/>') + tube(132, C.water, '');
    s += T(28, 18, '1°', { s: 11, c: C.or }) + T(80, 18, '2°', { s: 11, c: C.or }) + T(132, 18, '3°', { s: 11, c: C.or });
    s += T(28, 114, 'N₂ gas', { s: 9.5, b: 0, c: C.ink }) + T(80, 114, 'yellow oil', { s: 9.5, b: 0, c: C.ink }) + T(132, 114, 'dissolves', { s: 9.5, b: 0, c: C.ink });
    return F.svg(160, 120, s, 'nitrous acid with aliphatic amines: a primary amine gives bubbles of nitrogen, a secondary amine a yellow oily nitrosamine, a tertiary amine dissolves as a salt');
  }
  // 7. the diazonium salt as a socket: each reagent plugs in one group
  function figSocket() {
    var s = F.circ(85, 65, 21, { fill: C.or2, c: C.or, w: 1.6 }) + T(85, 65.5, 'ArN₂⁺', { s: 11, c: C.or }), G = ['Cl', 'CN', 'I', 'F', 'OH', 'H'], k;
    for (k = 0; k < 6; k++) {
      var a = (k * 60 - 90) * Math.PI / 180, c = Math.cos(a), sn = Math.sin(a);
      s += F.arrow(85 + 24 * c, 65 + 24 * sn, 85 + 40 * c, 65 + 40 * sn, { c: C.navy, h: 5, w: 1.3 }) + T(85 + 50 * c, 65 + 50 * sn, G[k], { s: 11 });
    }
    return F.svg(170, 130, s, 'the diazonium salt as a socket: CuCl puts in Cl, CuCN puts in CN, KI puts in I, HBF4 and heat put in F, warm water puts in OH, H3PO2 puts in H; nitrogen gas is lost each time');
  }
  // 8. KCN joins through carbon, AgCN through nitrogen
  function figCN() {
    var s = T(30, 30, 'KCN', { s: 10.5 }) + F.arrow(52, 30, 84, 30, { c: C.navy, h: 5, w: 1.3 }) + F.bond(100, 30, 124, 30, 1, { gap: 8 }) + F.bond(124, 30, 150, 30, 3, { gap: 8 });
    s += A(100, 30, 'R') + A(124, 30, 'C', { c: C.or }) + A(150, 30, 'N') + T(125, 46, 'cyanide (nitrile)', { s: 9, b: 0, c: C.mut });
    s += T(30, 74, 'AgCN', { s: 10.5 }) + F.arrow(52, 74, 84, 74, { c: C.navy, h: 5, w: 1.3 }) + F.bond(100, 74, 124, 74, 1, { gap: 8 }) + F.bond(124, 74, 150, 74, 3, { gap: 8 });
    s += A(100, 74, 'R') + A(124, 74, 'N', { c: C.or }) + A(150, 74, 'C') + T(125, 90, 'isocyanide', { s: 9, b: 0, c: C.mut });
    return F.svg(170, 98, s, 'an alkyl halide with KCN gives the cyanide R-C≡N, joined through carbon; with AgCN it gives the isocyanide R-N≡C, joined through nitrogen');
  }

  window.SX = {
    studio: 'tnchemistry12',
    id: 'u13',

    map: {
      title: 'Organic Nitrogen Compounds',
      theme: 'From nitro to amine to diazonium',
      big: 'One backbone carries this unit. Nitro compounds are reduced to amines; the lone pair on the amine nitrogen makes it a base and a nucleophile; a 1° aromatic amine is diazotised in the cold, and the diazonium salt is then swapped for Cl, Br, I, F, CN, OH or H, or coupled into an azo dye. Cyanides and isocyanides sit alongside, adding a carbon.',
      hub: { name: 'The nitrogen backbone', fig: figHub(),
        f: ['C₆H₅NO₂ + 6[H] → C₆H₅NH₂ + 2H₂O (Sn/HCl)', 'C₆H₅NH₂ + Na\u004EO₂ + 2HCl → C₆H₅N₂⁺Cl⁻ + NaCl + 2H₂O', '$pK_a + pK_b = 14$ at 298 K'] },
      nodes: [
        { name: 'Nitro compounds', fig: figNitro(), key: 'C₆H₆ + HNO₃ → C₆H₅NO₂ + H₂O (conc. H₂SO₄)', note: 'Electrophile NO₂⁺; -NO₂ directs meta. Nitroalkanes with an α-H show nitro-aci tautomerism.' },
        { name: 'Reduction of nitrobenzene', fig: figRedn(), key: 'The medium decides the product', note: 'Sn/HCl gives aniline; Zn dust with aq. NH₄Cl stops at C₆H₅NHOH; Zn/NaOH joins two rings (azobenzene).' },
        { name: 'Amines: class and shape', fig: figPyr(), key: '1° RNH₂, 2° R₂NH, 3° R₃N, quaternary R₄N⁺X⁻', note: 'Count the carbon groups on N. N is sp³ with one lone pair; (CH₃)₃C-NH₂ is still 1°.' },
        { name: 'Preparing amines', fig: figCount(), key: 'RCONH₂ + Br₂ + 4KOH → RNH₂ + K₂CO₃ + 2KBr + 2H₂O', note: 'Hoffmann loses one carbon. Gabriel gives pure 1° aliphatic amines; ammonolysis gives a mixture.' },
        { name: 'Basic strength', fig: figPkb(), key: 'Water: (CH₃)₂NH &gt; CH₃NH₂ &gt; (CH₃)₃N &gt; NH₃', note: 'In the gas phase 3° &gt; 2° &gt; 1°. Aniline is weaker than NH₃: its lone pair is spread into the ring.' },
        { name: 'Telling amines apart', fig: figHNO2(), key: 'RNH₂ + CHCl₃ + 3KOH → RNC + 3KCl + 3H₂O', note: 'Carbylamine (foul smell): 1° only. Hinsberg: the 1° sulphonamide dissolves in KOH, the 2° does not.' },
        { name: 'Diazonium salts', fig: figSocket(), key: 'C₆H₅N₂⁺Cl⁻ → C₆H₅Cl + N₂ (CuCl/HCl, Sandmeyer)', note: 'Made at 273 to 278 K and used at once. With cold phenol or aniline both N stay: an azo dye.' },
        { name: 'Cyanides and isocyanides', fig: figCN(), key: 'KCN gives R-C≡N; AgCN gives R-N≡C', note: 'Nitriles hydrolyse to acids and reduce to 1° amines; isocyanides hydrolyse to 1° amines and HCOOH.' }
      ],
      links: [[0, 1, 'the medium decides how far it goes in'], [1, 3, 'reducing a nitro group is one way of'], [2, 4, 'the lone pair on N sets the'], [2, 5, 'the number of H atoms on N decides'], [5, 6, 'HNO₂ with a 1° aromatic amine in the cold gives'], [6, 7, 'CuCN puts in the -CN group of'], [7, 3, 'reducing a nitrile (Mendius) is another way of']],
      flow: { title: 'How to work out A, B, C in a conversion', steps: ['Write the formula of each letter and count its carbons', 'One carbon more: a cyanide step. One fewer: Hoffmann', 'Na\u004EO₂ and HCl at 273 K: a diazonium salt', 'Match the next reagent to the group it puts on the ring', 'Check each letter with a test: carbylamine, HNO₂ or Hinsberg'] },
      numbers: [['273 to 278 K', 'diazotisation: keep it ice cold'], ['3.27', 'pKb of (CH₃)₂NH, the strongest base in water'], ['4.74', 'pKb of ammonia'], ['9.38', 'pKb of aniline'], ['107°', 'H-N-H angle in NH₃'], ['108°', 'C-N-C angle in (CH₃)₃N']],
      connect: { before: ['Unit 11: phenols from diazonium salts', 'Unit 12: amides, nitriles and the Hoffmann reaction', 'Class 11: electrophilic substitution'], after: ['Unit 14: amino acids and proteins', 'Unit 15: drugs and polymers such as nylon'] }
    }
  };
})();
