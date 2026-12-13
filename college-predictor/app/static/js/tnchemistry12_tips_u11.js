/* Chemistry Studio (TN Class 12), Unit 11 Hydroxy Compounds and Ethers: tips and tricks page (drawn by renderTips in tnchemistry12_core.js). */
(function () {
  var F = window.TC12_FIG, C = F.C;
  function n(v) { return Math.round(v * 10) / 10; }
  function T(x, y, t, o) { return F.lab(x, y, t, o); }
  function box(x, y, w, h, fill, c, r) { return F.rect(x, y, w, h, { fill: fill || '#fff', c: c || C.navy, w: 1.2, r: r == null ? 5 : r }); }
  function tick(x, y) { return F.path('M' + (x - 5) + ' ' + y + ' l4 4 l7 -9', { c: C.ok, w: 2.2 }); }
  function cross(x, y) { return F.path('M' + (x - 4) + ' ' + (y - 4) + ' l8 8 M' + (x + 4) + ' ' + (y - 4) + ' l-8 8', { c: C.bad, w: 2.2 }); }

  // about: alcohol, phenol, ether
  var family = (function () {
    var s = '';
    s += T(26, 56, 'R–OH', { s: 13, b: 1, c: C.navy }) + T(26, 100, 'alcohol', { s: 11, b: 1, c: C.ink }) + T(26, 114, 'sp³ C', { s: 10, c: C.mut });
    s += F.ring(80, 64, 17, { arom: 1, len: 10, s: 12, subs: { 0: 'OH' } }) + T(80, 100, 'phenol', { s: 11, b: 1, c: C.ink }) + T(80, 114, 'ring C', { s: 10, c: C.mut });
    s += T(134, 56, 'R–O–R′', { s: 13, b: 1, c: C.navy }) + T(134, 100, 'ether', { s: 11, b: 1, c: C.ink }) + T(134, 114, 'C–O–C', { s: 10, c: C.mut });
    s += F.line(53, 30, 53, 112, { c: C.f2, w: 1, dash: 1 }) + F.line(107, 30, 107, 112, { c: C.f2, w: 1, dash: 1 });
    return F.svg(160, 122, s, 'the three families: alcohol, phenol and ether');
  })();

  // example: boiling points of ethanol and methoxymethane
  var bp = (function () {
    var z = 86, k = 0.9, s = '';
    s += F.line(32, z, 154, z, { c: C.mut, w: 1.2 }) + T(4, z, '0 °C', { s: 10, a: 'start', c: C.mut });
    s += F.rect(42, z - 78 * k, 36, 78 * k, { fill: C.or2, c: C.or, w: 1.4, r: 3 }) + T(60, z - 78 * k - 8, '78 °C', { s: 11, b: 1, c: C.or });
    s += F.rect(104, z, 36, 24 * k, { fill: C.f2, c: C.navy, w: 1.4, r: 3 }) + T(122, z + 24 * k + 10, '−24 °C', { s: 11, b: 1, c: C.navy });
    s += T(60, z + 12, 'ethanol', { s: 10.5, b: 1, c: C.ink }) + T(122, z - 10, 'ether', { s: 10.5, b: 1, c: C.ink });
    s += T(122, 30, 'both C₂H₆O', { s: 10, c: C.mut });
    return F.svg(160, 126, s, 'boiling points: ethanol 78 degrees Celsius, methoxymethane minus 24 degrees Celsius');
  })();

  // tip 1: neopentyl alcohol is primary
  var neo = (function () {
    var q = [56, 62], c = [96, 62], s = '';
    s += F.bond(q[0], q[1], q[0], 30, 1, { g1: 7, g2: 8 }) + F.bond(q[0], q[1], q[0], 94, 1, { g1: 7, g2: 8 }) + F.bond(q[0], q[1], 22, q[1], 1, { g1: 7, g2: 13 });
    s += F.bond(q[0], q[1], c[0], c[1], 1, { g1: 7, g2: 10 }) + F.bond(c[0], c[1], 132, c[1], 1, { g1: 12, g2: 10 });
    s += '<circle cx="' + c[0] + '" cy="' + c[1] + '" r="12" fill="' + C.or2 + '"/>';
    s += T(q[0], 24, 'CH₃', { s: 11, b: 1, c: C.ink }) + T(q[0], 100, 'CH₃', { s: 11, b: 1, c: C.ink }) + T(22, q[1], 'H₃C', { s: 11, b: 1, c: C.ink }) + T(q[0], q[1], 'C', { s: 12, b: 1, c: C.or });
    s += T(c[0], c[1], 'CH₂', { s: 11, b: 1, c: C.navy }) + T(142, c[1], 'OH', { s: 12, b: 1, c: C.bad });
    s += T(c[0], 86, '1 C friend', { s: 10, b: 1, c: C.or }) + T(c[0], 100, 'so 1°', { s: 11, b: 1, c: C.navy });
    s += T(80, 122, '2,2-dimethylpropan-1-ol', { s: 10, c: C.mut });
    return F.svg(160, 128, s, 'neopentyl alcohol: the carbon carrying OH has only one carbon neighbour, so it is primary');
  })();

  // tip 2: Grignard planning by cutting a bond at the C-OH carbon
  var cut = (function () {
    var c = [64, 62], s = '';
    s += box(6, 12, 82, 98, C.f1, C.f3, 8) + box(98, 40, 58, 44, C.or2, C.or, 8);
    s += F.bond(c[0], c[1], c[0], 30, 1, { g1: 7, g2: 7 }) + F.bond(c[0], c[1], 30, c[1], 1, { g1: 7, g2: 10 }) + F.bond(c[0], c[1], c[0], 94, 1, { g1: 7, g2: 8 }) + F.bond(c[0], c[1], 112, c[1], 1, { g1: 7, g2: 6 });
    s += T(c[0], 24, 'OH', { s: 11.5, b: 1, c: C.bad }) + T(22, c[1], 'CH₃', { s: 11, b: 1, c: C.ink }) + T(c[0], 100, 'CH₃', { s: 11, b: 1, c: C.ink }) + T(c[0], c[1], 'C', { s: 12, b: 1, c: C.navy });
    s += T(127, c[1], 'C₂H₅', { s: 11, b: 1, c: C.or });
    s += F.line(88, 52, 96, 72, { c: C.bad, w: 2.2 });
    s += T(47, 122, 'from CH₃COCH₃', { s: 10, b: 1, c: C.navy }) + T(127, 96, 'from', { s: 10, c: C.or }) + T(127, 110, 'C₂H₅MgBr', { s: 10, b: 1, c: C.or });
    return F.svg(160, 128, s, 'cutting 2-methylbutan-2-ol at the carbon that carries OH: propanone and ethylmagnesium bromide');
  })();

  // tip 3: Victor Meyer colours follow the alpha-hydrogen count
  var vm = (function () {
    var s = '', X = [28, 80, 132], col = ['#b3192b', C.blue, '#ffffff'], L = ['1°', '2°', '3°'], A = ['2 α-H', '1 α-H', 'no α-H'], W = ['blood red', 'blue', 'colourless'];
    X.forEach(function (x, i) {
      s += F.rect(x - 20, 16, 40, 40, { fill: col[i], c: i === 2 ? C.mut : col[i], w: 1.4, r: 8 });
      s += T(x, 36, L[i], { s: 13, b: 1, c: i === 2 ? C.navy : '#ffffff' });
      s += T(x, 72, W[i], { s: 10, b: 1, c: i === 2 ? C.mut : col[i] }) + T(x, 88, A[i], { s: 10.5, c: C.ink });
    });
    s += T(80, 112, 'P/I₂, AgNO₂, HNO₂, KOH', { s: 10, c: C.mut });
    return F.svg(160, 120, s, 'Victor Meyer test colours: primary blood red, secondary blue, tertiary colourless');
  })();

  // tip 4: carbocation rearrangement by a methyl shift
  var shift = (function () {
    var s = '';
    s += T(70, 14, '(CH₃)₃C–C⁺H–CH₃', { s: 11, b: 1, c: C.navy }) + T(146, 14, '2°', { s: 11, b: 1, c: C.mut });
    s += F.arrow(70, 24, 70, 44, { c: C.or }) + T(78, 34, 'CH₃ moves', { s: 10, a: 'start', c: C.or, b: 1 });
    s += T(70, 56, '(CH₃)₂C⁺–CH(CH₃)₂', { s: 11, b: 1, c: C.navy }) + T(146, 56, '3°', { s: 11, b: 1, c: C.or });
    s += F.arrow(70, 66, 70, 86, { c: C.or }) + T(78, 76, '− H⁺', { s: 10, a: 'start', c: C.or, b: 1 });
    s += box(14, 90, 112, 22, C.ok2, C.ok) + T(70, 101.5, '(CH₃)₂C=C(CH₃)₂', { s: 11, b: 1, c: C.ok });
    s += T(146, 101, 'major', { s: 10, b: 1, c: C.ok });
    return F.svg(164, 120, s, 'a secondary carbocation becomes tertiary by a methyl shift, then loses a proton to give 2,3-dimethylbut-2-ene');
  })();

  // tip 5: gas from glycerol
  var gas = (function () {
    var s = T(80, 12, 'glycerol: 3 OH groups', { s: 10.5, b: 1, c: C.navy }), u = 34, x0 = 52;
    s += T(46, 40, 'Na', { s: 10.5, b: 1, a: 'end', c: C.ink }) + F.rect(x0, 30, 1.5 * u, 20, { fill: C.f2, c: C.navy, w: 1.2, r: 3 }) + T(x0 + 1.5 * u + 4, 40, '1.5 H₂', { s: 10.5, b: 1, a: 'start', c: C.navy });
    s += T(46, 72, 'CH₃MgI', { s: 10.5, b: 1, a: 'end', c: C.ink }) + F.rect(x0, 62, 3 * u, 20, { fill: C.or2, c: C.or, w: 1.2, r: 3 }) + T(x0 + 1.5 * u, 72, '3 CH₄', { s: 10.5, b: 1, c: C.or });
    s += T(80, 100, 'per mole of glycerol', { s: 10, c: C.mut }) + T(80, 114, '× 22.4 L at STP', { s: 10.5, b: 1, c: C.ink });
    return F.svg(160, 122, s, 'one mole of glycerol gives 1.5 mol hydrogen with sodium and 3 mol methane with methylmagnesium iodide');
  })();

  // tip 6: which base reacts with which O-H compound
  var grid = (function () {
    var s = '', cx = [70, 110, 146], ry = [44, 70, 96], R = ['RCOOH', 'C₆H₅OH', 'C₂H₅OH'], H = ['NaHCO₃', 'NaOH', 'Na'], M = [[1, 1, 1], [0, 1, 1], [0, 0, 1]];
    H.forEach(function (h, j) { s += T(cx[j], 16, h, { s: 10, b: 1, c: C.navy }); });
    s += F.line(4, 28, 156, 28, { c: C.f3, w: 1 });
    R.forEach(function (r, i) {
      s += T(4, ry[i], r, { s: 10.5, b: 1, a: 'start', c: C.ink });
      M[i].forEach(function (m, j) { s += m ? tick(cx[j], ry[i]) : cross(cx[j], ry[i]); });
    });
    s += T(80, 118, 'tick: reacts', { s: 10, c: C.mut });
    return F.svg(160, 124, s, 'carboxylic acid reacts with sodium hydrogencarbonate, sodium hydroxide and sodium; phenol with the last two; alcohol with sodium only');
  })();

  // tip 7: iodide attacks the methyl carbon of the protonated ether
  var sn2 = (function () {
    var y = 58, s = '';
    s += F.bond(56, y, 100, y, 1, { g1: 16, g2: 9 }) + F.bond(100, y, 142, y, 1, { g1: 9, g2: 16 }) + F.bond(100, y, 100, 30, 1, { g1: 8, g2: 6 });
    s += T(14, y, 'I⁻', { s: 13, b: 1, c: C.vio }) + T(56, y, 'CH₃', { s: 12, b: 1, c: C.navy }) + T(100, y, 'O', { s: 13, b: 1, c: C.bad }) + T(110, y - 9, '+', { s: 11, b: 1, c: C.bad });
    s += T(100, 24, 'H', { s: 12, b: 1, c: C.navy }) + T(142, y, 'C₂H₅', { s: 12, b: 1, c: C.navy });
    s += F.curly(22, y - 8, 46, y - 10, { bow: -16, c: C.or }) + F.curly(80, y + 5, 98, y + 11, { bow: 9, c: C.or });
    s += T(80, 94, 'I⁻ hits the smaller group', { s: 10.5, b: 1, c: C.or }) + T(80, 112, 'CH₃I + C₂H₅OH', { s: 11, b: 1, c: C.ok });
    return F.svg(160, 120, s, 'iodide ion attacks the methyl carbon of the protonated ether in one step');
  })();

  // types strip
  var tAlc = (function () {
    var s = F.bond(38, 50, 62, 36) + F.bond(62, 36, 84, 49, 1, { g2: 7 });
    s += T(94, 53, 'OH', { s: 12, b: 1, c: C.bad }) + T(60, 76, 'ethanol, 1°', { s: 10.5, c: C.mut });
    return F.svg(130, 88, s, 'ethanol skeleton');
  })();
  var tPhe = (function () {
    var s = F.ring(65, 52, 18, { arom: 1, len: 10, s: 12, subs: { 0: 'OH' } });
    return F.svg(130, 88, s, 'phenol');
  })();
  var tEth = (function () {
    var s = F.bond(44, 52, 65, 38, 1, { g2: 7 }) + F.bond(65, 38, 86, 52, 1, { g1: 7 });
    s += T(65, 36, 'O', { s: 13, b: 1, c: C.bad }) + T(38, 58, 'H₃C', { s: 11, b: 1, c: C.navy, a: 'end' }) + T(92, 58, 'CH₃', { s: 11, b: 1, c: C.navy, a: 'start' });
    s += T(65, 78, 'C–O–C 111.7°', { s: 10.5, c: C.mut });
    return F.svg(130, 88, s, 'methoxymethane');
  })();
  var tGly = (function () {
    var s = '', Y = [16, 42, 68];
    Y.forEach(function (y, i) { s += T(65, y, i === 1 ? 'CH–OH' : 'CH₂–OH', { s: 11.5, b: 1, c: C.navy }); if (i < 2) s += F.line(52, y + 7, 52, Y[i + 1] - 7, { c: C.ink, w: 1.5 }); });
    return F.svg(130, 82, s, 'glycerol');
  })();

  window.TC12_TIPS = {
    id: 'u11',
    title: 'Hydroxy Compounds and Ethers',
    tagline: 'One OH group, three families, one way of thinking',
    about: { text: 'One group, –OH, runs through this unit. On an sp³ carbon it makes an alcohol; on a benzene ring, a phenol. Put a carbon in place of the H and you have an ether. Sort every reaction by the bond that breaks: O–H, C–O, or a C–H of the ring.', fig: family },
    example: { text: 'Ethanol and methoxymethane are both C₂H₆O, yet ethanol boils at 78 °C and the ether at −24 °C. Ethanol molecules hold one another by O–H···O hydrogen bonds; the ether has no H on oxygen, so it cannot.', fig: bp },
    remember: ['O–H breaks: acidity, sodium, esters. C–O breaks: HX, dehydration', 'With HX and in the Lucas test: 3° > 2° > 1°', 'Acid strength: RCOOH > phenol > water > ethanol', 'In HI cleavage the aryl–O bond never breaks'],
    tips: [
      { icon: 'search', col: 'navy', title: 'Classify by counting carbon friends', fig: neo,
        how: 'Look only at the carbon that carries the OH and count the carbons joined to it. One gives 1°, two give 2°, three give 3°. How big the rest of the molecule is does not matter.',
        ex: ['(CH₃)₃C–CH₂OH: the CH₂ carbon has one carbon friend, so it is 1°', 'CH₃CH(OH)CH₂CH₃: two carbon friends, so butan-2-ol is 2°', 'C₆H₅CH₂OH: OH on the CH₂, not the ring: a 1° benzylic alcohol, not a phenol'] },
      { icon: 'split', col: 'ok', title: 'Grignard: cut at the C–OH carbon', fig: cut,
        how: 'To plan a Grignard synthesis, break one C–C bond at the carbon that carries OH. That carbon and the groups left on it came from the C=O compound; the piece you cut off came from RMgX.',
        ex: ['Target: 2-methylbutan-2-ol, (CH₃)₂C(OH)CH₂CH₃', 'Cut off C₂H₅: CH₃COCH₃ + C₂H₅MgBr, then H₃O⁺', 'Or cut off CH₃: CH₃COCH₂CH₃ + CH₃MgBr, then H₃O⁺'] },
      { icon: 'eye', col: 'or', title: 'α-hydrogens decide oxidation and colour', fig: vm,
        how: 'Count the H atoms on the carbon that carries OH. Two: aldehyde, then acid. One: ketone. None: no oxidation. The Victor Meyer colour follows the same count.',
        ex: ['Propan-1-ol: 2 α-H → propanal → propanoic acid; blood red', 'Propan-2-ol: 1 α-H → propanone; blue', '2-Methylpropan-2-ol: no α-H → not oxidised; colourless'] },
      { icon: 'target', col: 'vio', title: 'Saytzeff: the poor get poorer', fig: shift,
        how: 'In elimination the H⁺ leaves the neighbouring carbon that has fewer hydrogens, so the double bond carries the most alkyl groups. First check whether a 1,2-shift can turn a 2° carbocation into a 3° one.',
        ex: ['Butan-2-ol, conc. H₂SO₄, heat: but-2-ene (major), but-1-ene (minor)', '3,3-Dimethylbutan-2-ol: the 2° cation becomes 3° by a methyl shift', 'Major product: (CH₃)₂C=C(CH₃)₂, 2,3-dimethylbut-2-ene'] },
      { icon: 'bolt', col: 'teal', title: 'Gas volumes: count the OH groups', fig: gas,
        how: 'With sodium each OH gives half a molecule of H₂. With CH₃MgI each OH gives one molecule of CH₄. One mole of any gas fills 22.4 L at STP.',
        ex: ['Glycerol, 1 mol, has 3 OH groups', 'Excess Na: 3 × ½ = 1.5 mol H₂ = 1.5 × 22.4 = 33.6 L', 'Excess CH₃MgI: 3 mol CH₄ = 3 × 22.4 = 67.2 L'] },
      { icon: 'scale', col: 'amber', title: 'Three bases tell acid, phenol and alcohol apart', fig: grid,
        how: 'NaHCO₃ fizzes only with acids stronger than carbonic acid. NaOH also dissolves phenols. Sodium metal reacts with every O–H, so it only shows that an O–H is there.',
        ex: ['CH₃COOH: brisk effervescence of CO₂ with NaHCO₃', 'C₆H₅OH: dissolves in NaOH, no fizz with NaHCO₃; violet with neutral FeCl₃', 'C₂H₅OH: no change with either; H₂ with sodium only'] },
      { icon: 'swap', col: 'navy', title: 'HI cleavage: small or tertiary', fig: sn2,
        how: 'After the oxygen takes up H⁺, I⁻ attacks the smaller methyl or 1° group by SN2. If one group is 3°, it leaves as a carbocation (SN1) and becomes the iodide. An aryl–O bond never breaks.',
        ex: ['CH₃–O–C₂H₅ + HI → CH₃I + C₂H₅OH', '(CH₃)₃C–O–CH₃ + HI → (CH₃)₃CI + CH₃OH', 'C₆H₅–O–CH₃ + HI → C₆H₅OH + CH₃I'] }
    ],
    types: { title: 'The family', items: [
      { name: 'Alcohol', note: 'OH on an sp³ carbon; 1°, 2° or 3°', fig: tAlc },
      { name: 'Phenol', note: 'OH on a ring carbon; acid, pKa 10.0', fig: tPhe },
      { name: 'Ether', note: 'R–O–R′; no O–H, so no H-bonds between molecules', fig: tEth },
      { name: 'Polyol', note: 'glycol (two OH), glycerol (three OH)', fig: tGly }
    ] },
    checklist: ['Classify every alcohol before you predict its reaction', 'Write each reagent with its condition: conc. or dilute, temperature, catalyst', 'Practise the curly arrows for E1, SN1, SN2 and the Williamson synthesis', 'Learn the test results: Lucas, Victor Meyer, FeCl₃, bromine water', 'End Kolbe and Reimer–Tiemann with the acid step', 'Look for a 1,2-shift before you name a dehydration product'],
    motto: 'Find the bond that <b>breaks</b>, and the product follows'
  };
})();
