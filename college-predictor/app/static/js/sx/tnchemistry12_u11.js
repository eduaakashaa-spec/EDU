/* Chemistry Studio (TN Class 12), Unit 11 Hydroxy Compounds and Ethers: Infographic
   (drawn by static/js/studio_extras.js with the figure kit static/js/studio_figs.js; shapes in tools/studio_extras/check.js).
   TN State Board Chemistry Class 12, Volume 2, Unit 11. Every figure is a function, so each place that shows it gets a fresh copy.
   Facts follow the unit's Quick sheet and Tips: b.p. ethanol 78 °C, methoxymethane −24 °C; pKa phenol 10.0, water 15.7, ethanol 15.9;
   conc. H₂SO₄ gives ethene at 443 K and ethoxyethane at 413 K. */
(function () {
  var F = window.SX_FIG, C = F.C;
  function T(x, y, t, o) { return F.lab(x, y, t, Object.assign({ s: 10.5, c: C.navy, b: 1 }, o || {})); }
  function O(x, y, t, s) { return F.atom(x, y, t || 'O', { c: C.bad, s: s || 13 }); }

  // hub: an alcohol, a phenol and an ether, each built on one sp³ oxygen
  function figHub() {
    var s = F.bond(16, 74, 36, 62, 1) + F.bond(36, 62, 58, 74, 1, { g2: 6 }) + O(62, 74, 'OH');
    s += F.ring(115, 76, 20, { arom: 1 }) + F.line(115, 56, 115, 46, { c: C.ink, w: 1.6 }) + O(115, 38, 'OH');
    s += F.bond(170, 74, 190, 62, 1, { g2: 8 }) + F.bond(190, 62, 210, 74, 1, { g1: 8 }) + O(190, 62);
    s += T(37, 106, 'ethanol', { s: 10, b: 0, c: C.ink }) + T(115, 106, 'C₆H₅OH', { s: 10, b: 0, c: C.ink }) + T(190, 106, 'methoxymethane', { s: 9.5, b: 0, c: C.ink });
    s += T(37, 122, 'alcohol', { s: 11 }) + T(115, 122, 'phenol', { s: 11 }) + T(190, 122, 'ether', { s: 11 });
    s += T(115, 12, 'one oxygen in all three', { s: 10, b: 0, c: C.mut });
    return F.svg(230, 130, s, 'ethanol (an alcohol), phenol and methoxymethane (an ether): each has one sp3 oxygen; the alcohol and phenol carry O-H, the ether has a carbon on each side of the oxygen');
  }
  // 1. 1°, 2°, 3°: count the carbons on the carbon that carries OH
  function figClass() {
    var s = '';
    [[28, 1], [80, 2], [132, 3]].forEach(function (c) {
      var x = c[0], k = c[1], R = [[x - 20, 86], [x + 20, 86], [x - 24, 64]];
      s += F.bond(x, 64, x, 38, 1, { gap: 8 }) + O(x, 32, 'OH', 11) + F.atom(x, 64, 'C', { c: C.ink, s: 12 });
      R.slice(0, k).forEach(function (p) { s += F.bond(x, 64, p[0], p[1], 1, { gap: 8 }) + F.atom(p[0], p[1], 'R', { s: 12 }); });
      s += T(x, 104, k + '°', { s: 11, c: C.or });
    });
    return F.svg(160, 112, s, 'primary, secondary and tertiary alcohols: the carbon that carries OH is joined to one, two or three other carbons (R groups)');
  }
  // 2. Grignard: the carbonyl compound decides the class
  function figGrig() {
    var s = F.rect(8, 40, 46, 20, { fill: C.f1, c: C.navy, w: 1.3, r: 6 }) + T(31, 50, 'RMgX', { s: 10.5 });
    [22, 50, 78].forEach(function (y) { s += F.arrow(56, 50, 94, y, { c: C.navy, h: 5, w: 1.3 }); });
    s += T(98, 22, 'HCHO: 1°', { s: 10.5, a: 'start' }) + T(98, 50, 'RCHO: 2°', { s: 10.5, a: 'start' }) + T(98, 78, 'R₂CO: 3°', { s: 10.5, a: 'start' });
    s += T(31, 72, 'then H₃O⁺', { s: 9.5, b: 0, c: C.mut });
    return F.svg(160, 100, s, 'a Grignard reagent with methanal gives a primary alcohol, with another aldehyde a secondary alcohol, and with a ketone a tertiary alcohol, after hydrolysis');
  }
  // 3. hydrogen bonds join ethanol molecules; the ether has no O-H
  function figHB() {
    var s = F.bond(24, 30, 60, 30, 1, { g1: 17, g2: 8 }) + F.atom(24, 30, 'C₂H₅', { s: 11 }) + O(60, 30) + F.bond(60, 30, 60, 56, 1, { g1: 8, g2: 6 }) + F.atom(60, 60, 'H', { s: 11 });
    s += F.line(60, 66, 60, 78, { c: C.or, w: 1.8, dash: 1 }) + T(68, 72, 'H-bond', { s: 10, a: 'start', c: C.or });
    s += F.bond(24, 86, 60, 86, 1, { g1: 17, g2: 8 }) + F.atom(24, 86, 'C₂H₅', { s: 11 }) + O(60, 86) + F.bond(60, 86, 86, 86, 1, { g1: 8, g2: 6 }) + F.atom(90, 86, 'H', { s: 11 });
    s += F.bond(132, 40, 106, 56, 1, { g1: 8, g2: 10 }) + F.bond(132, 40, 158, 56, 1, { g1: 8, g2: 10 }) + O(132, 40) + F.atom(104, 58, 'CH₃', { s: 11 }) + F.atom(160, 58, 'CH₃', { s: 11 });
    s += T(50, 104, 'ethanol, 78 °C', { s: 9.5, b: 0, c: C.ink }) + T(134, 104, 'ether, −24 °C', { s: 9.5, b: 0, c: C.ink });
    return F.svg(172, 112, s, 'ethanol molecules are held together by O-H to O hydrogen bonds, so ethanol boils at 78 °C; methoxymethane has no H on oxygen, so it boils at minus 24 °C');
  }
  // 4. Lucas test: 3° cloudy at once, 2° in 5 to 10 min, 1° no cloud
  function figLucas() {
    function tube(x) { return 'M' + (x - 10) + ' 30 L' + (x - 10) + ' 92 Q' + (x - 10) + ' 104 ' + x + ' 104 Q' + (x + 10) + ' 104 ' + (x + 10) + ' 92 L' + (x + 10) + ' 30'; }
    function liq(x, f) { return '<path d="M' + (x - 10) + ' 50 L' + (x - 10) + ' 92 Q' + (x - 10) + ' 104 ' + x + ' 104 Q' + (x + 10) + ' 104 ' + (x + 10) + ' 92 L' + (x + 10) + ' 50 Z" fill="' + f + '"/>'; }
    var s = '', P = [[30, '#c9ced9', 9, '3°', 'at once'], [80, '#e6e8ee', 4, '2°', '5-10 min'], [130, C.water, 0, '1°', 'no cloud']];
    P.forEach(function (p) {
      var x = p[0], i;
      s += liq(x, p[1]);
      for (i = 0; i < p[2]; i++) s += F.dot(x - 5 + (i % 3) * 5, 60 + Math.floor(i / 3) * 12, '#8a93a8', 1.4);
      s += F.path(tube(x), { c: C.navy, w: 1.5 }) + T(x, 18, p[3], { s: 11, c: C.or }) + T(x, 114, p[4], { s: 9.5, b: 0, c: C.ink });
    });
    return F.svg(160, 120, s, 'Lucas test with conc. HCl and anhydrous ZnCl2: a tertiary alcohol turns cloudy at once, a secondary one in 5 to 10 minutes, a primary one stays clear at room temperature');
  }
  // 5. ethanol with conc. H2SO4: ethene at 443 K, ether at 413 K
  function figDehyd() {
    var s = T(34, 55, 'C₂H₅OH', { s: 11 });
    s += F.arrow(58, 50, 96, 26, { c: C.or, h: 5, w: 1.4 }) + F.arrow(58, 60, 96, 84, { c: C.or, h: 5, w: 1.4 });
    s += T(100, 24, 'CH₂=CH₂', { s: 11, a: 'start' }) + T(100, 86, 'C₂H₅OC₂H₅', { s: 11, a: 'start' });
    s += T(66, 24, '443 K', { s: 9.5, c: C.or }) + T(66, 86, '413 K', { s: 9.5, c: C.or });
    s += T(85, 104, 'conc. H₂SO₄', { s: 9.5, b: 0, c: C.mut });
    return F.svg(170, 112, s, 'ethanol heated with conc. sulphuric acid gives ethene at 443 K and ethoxyethane at 413 K');
  }
  // 6. phenoxide ion: the charge is spread to the ortho and para carbons
  function figPhenox() {
    var s = F.ring(70, 70, 24, { arom: 1, subs: { 0: 'O⁻' } });
    s += T(100, 52, 'δ−', { s: 10, c: C.bad }) + T(40, 52, 'δ−', { s: 10, c: C.bad }) + T(70, 104, 'δ−', { s: 10, c: C.bad });
    s += T(80, 116, 'charge spread to o and p', { s: 9.5, b: 0, c: C.mut });
    return F.svg(160, 122, s, 'phenoxide ion: the negative charge on oxygen spreads by resonance to the two ortho carbons and the para carbon, which stabilises the ion and makes phenol acidic');
  }
  // 7. 2,4,6-tribromophenol from bromine water
  function figBr3() {
    return F.svg(160, 120, F.ring(80, 66, 22, { arom: 1, subs: { 0: 'OH', 1: 'Br', 3: 'Br', 5: 'Br' } }) + T(150, 100, 'white ppt', { s: 9.5, b: 0, c: C.mut, a: 'end' }),
      '2,4,6-tribromophenol: bromine water puts bromine on both ortho positions and the para position of phenol, giving a white precipitate');
  }
  // 8. anisole with HI: the O-CH3 bond breaks, the aryl-O bond stays
  function figHI() {
    var s = F.ring(40, 64, 20, { arom: 1 }) + F.bond(57.3, 54, 74, 44.5, 1, { g2: 7 }) + O(74, 44) + F.bond(74, 44, 103, 60, 1, { g1: 7, g2: 9 }) + F.atom(110, 61, 'CH₃', { s: 12 });
    s += F.line(82, 60.2, 92, 42.8, { c: C.or, w: 1.8, dash: 1 });
    s += F.curly(136, 44, 117, 53, { bow: 12 }) + T(144, 38, 'I⁻', { s: 12, c: C.or });
    s += T(85, 14, 'anisole + HI', { s: 10, b: 0, c: C.mut });
    s += T(85, 96, 'C₆H₅OH + CH₃I', { s: 10.5 }) + T(85, 109, 'aryl-O bond stays', { s: 9.5, b: 0, c: C.mut });
    return F.svg(170, 116, s, 'anisole with hydrogen iodide: iodide attacks the methyl group, so the O-CH3 bond breaks to give phenol and iodomethane; the bond from oxygen to the ring never breaks');
  }

  window.SX = {
    studio: 'tnchemistry12',
    id: 'u11',

    map: {
      title: 'Hydroxy Compounds and Ethers',
      theme: 'Which bond breaks: O-H or C-O',
      big: 'Alcohols, phenols and ethers are built on one oxygen. In an alcohol the OH sits on an sp³ carbon, in a phenol on a benzene ring, and in an ether a second carbon takes the place of the H. Sort every reaction by the bond that breaks: O-H (acidity, sodium, esters), C-O (HX, dehydration, HI cleavage) or a C-H of the ring (bromination, Kolbe, Reimer-Tiemann).',
      hub: { name: 'One oxygen, three families', fig: figHub(),
        f: ['O-H breaks: acidity, Na, esterification', 'C-O breaks: HX, dehydration, cleavage by HI', '$pK_a$: phenol 10.0, water 15.7, ethanol 15.9'] },
      nodes: [
        { name: 'Classifying alcohols', fig: figClass(), key: '1° RCH₂OH, 2° R₂CHOH, 3° R₃COH', note: 'Count the carbons on the C-OH carbon. Benzyl alcohol is 1°, not a phenol.' },
        { name: 'Making alcohols', fig: figGrig(), key: 'RMgX + C=O compound, then H₃O⁺', note: 'Acid hydration of propene gives propan-2-ol (Markovnikov); hydroboration-oxidation gives propan-1-ol.' },
        { name: 'Hydrogen bonds and the O-H', fig: figHB(), key: '2C₂H₅OH + 2Na → 2C₂H₅ONa + H₂', note: 'Same formula C₂H₆O, but only the alcohol forms H-bonds. Alcohols react with Na, not with NaOH.' },
        { name: 'Replacing OH: the Lucas test', fig: figLucas(), key: 'ROH + HX → RX + H₂O; 3° &gt; 2° &gt; 1°', note: 'Lucas reagent: conc. HCl + anhydrous ZnCl₂. PCl₅, PCl₃ and SOCl₂ also give RCl.' },
        { name: 'Dehydration and oxidation', fig: figDehyd(), key: 'Cu at 573 K: 1° → RCHO, 2° → R₂CO, 3° → alkene', note: 'Saytzeff: the more substituted alkene is the major product. Acid K₂Cr₂O₇ turns green with 1° and 2°.' },
        { name: 'Acidity of phenol', fig: figPhenox(), key: '$K_a = 1\\times10^{-10}$, $pK_a = 10.0$', note: 'Dissolves in NaOH, not in NaHCO₃. NO₂ at o or p raises the acidity; CH₃ lowers it.' },
        { name: 'Ring reactions of phenol', fig: figBr3(), key: 'C₆H₅OH + 3Br₂ → C₆H₂Br₃OH + 3HBr', note: 'OH activates o and p. Kolbe gives salicylic acid, Reimer-Tiemann salicylaldehyde; violet with neutral FeCl₃.' },
        { name: 'Ethers', fig: figHI(), key: 'RONa + R′X → ROR′ + NaX (Williamson)', note: 'Use a methyl or 1° halide. With HI, I⁻ goes to the smaller group, or to a 3° group by SN1.' }
      ],
      links: [[1, 0, 'the C=O compound chosen fixes the class in'], [0, 3, 'the class sets how fast HX reacts in'], [0, 4, 'the number of α-H decides the oxidation in'], [2, 5, 'on a ring, resonance turns the O-H much more acidic in'], [5, 6, 'the phenoxide ion takes CO₂ in Kolbe’s reaction, among the'], [2, 7, 'the sodium alkoxide made with Na is the reagent for'], [4, 7, 'at 413 K, two ethanol molecules lose water to give']],
      flow: { title: 'How to predict the product', steps: ['Name the family: 1°, 2° or 3° alcohol, phenol or ether', 'Find the bond that breaks: O-H, C-O or a ring C-H', 'Read the reagent with its condition: conc. or dilute, temperature, catalyst', 'Look for a carbocation: 3° forms fastest; check for a 1,2-shift', 'Eliminations give the Saytzeff alkene; with HI the smaller group becomes the iodide'] },
      numbers: [['78 °C', 'b.p. of ethanol'], ['−24 °C', 'b.p. of methoxymethane, also C₂H₆O'], ['10.0', 'pKa of phenol'], ['15.7', 'pKa of water'], ['443 K', 'ethanol to ethene (conc. H₂SO₄)'], ['413 K', 'ethanol to ethoxyethane']],
      connect: { before: ['Class 11: haloalkanes, SN1, SN2 and elimination', 'Class 11: hybridisation and hydrogen bonding'], after: ['Unit 12: aldehydes, ketones and acids by oxidation', 'Unit 13: diazonium salts give phenols and azo dyes', 'Unit 14: sugars are polyhydroxy compounds'] }
    }
  };
})();
