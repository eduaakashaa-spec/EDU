/* Science Studio (TN Class 10), Unit 11 Carbon and its Compounds: Tips and tricks and Infographic
   (drawn by static/js/studio_extras.js with the figure kit static/js/studio_figs.js; shapes in tools/studio_extras/check.js).
   Tamil Nadu State Board Science, Class 10, Unit 11, and the lesson page static/js/tnscience10_u11.js: catenation and tetravalency,
   isomers, classification of organic compounds, hydrocarbons and the homologous series, functional groups and IUPAC names, ethanol
   (manufacture from molasses and reactions), ethanoic acid, and soaps and detergents. Every equation is balanced and every molecular
   mass uses C = 12 u, H = 1 u, O = 16 u. Structures leave out the hydrogen atoms where the caption says so. Every figure is a function. */
(function () {
  var F = window.SX_FIG, C = F.C;
  function n(v) { return Math.round(v * 10) / 10; }
  function T(x, y, t, o) { return F.lab(x, y, t, Object.assign({ s: 11, c: C.navy, b: 1 }, o || {})); }
  function N(x, y, t, o) { return F.lab(x, y, t, Object.assign({ s: 10, c: C.ink }, o || {})); }
  function A(x, y, t, o) { return F.atom(x, y, t, Object.assign({ s: 11, r: 8 }, o || {})); }
  function B(x1, y1, x2, y2, k, g) { return F.bond(x1, y1, x2, y2, k || 1, { gap: g || 8 }); }
  var OIL = '#f3ead8';
  function tube(x, y, w, h, fill, lv) {
    var r = w / 2, by = y + h - r, ly = y + h - h * lv;
    return '<path d="M' + x + ' ' + n(ly) + ' L' + x + ' ' + by + ' A' + r + ' ' + r + ' 0 0 0 ' + (x + w) + ' ' + by + ' L' + (x + w) + ' ' + n(ly) + ' Z" fill="' + fill + '"/>' +
      F.path('M' + x + ' ' + y + ' L' + x + ' ' + by + ' A' + r + ' ' + r + ' 0 0 0 ' + (x + w) + ' ' + by + ' L' + (x + w) + ' ' + y, { c: C.navy, w: 1.5 });
  }
  // one soap molecule: zigzag tail from (x1,y1) to the ionic head at (x2,y2)
  function soapMol(x1, y1, x2, y2) {
    var dx = x2 - x1, dy = y2 - y1, L = Math.sqrt(dx * dx + dy * dy), px = -dy / L * 2.5, py = dx / L * 2.5, d = 'M' + n(x1) + ' ' + n(y1), i;
    for (i = 1; i <= 6; i++) { var t = i / 7, sg = i % 2 ? 1 : -1; d += ' L' + n(x1 + dx * t + px * sg) + ' ' + n(y1 + dy * t + py * sg); }
    var hx = x1 + dx * 0.88, hy = y1 + dy * 0.88;
    return F.path(d + ' L' + n(hx) + ' ' + n(hy), { c: C.ink, w: 1.1 }) + F.circ(x2, y2, 3.6, { fill: C.or2, c: C.or, w: 1.1 });
  }

  // ---- figures (each a function: call it where it is shown)
  function figChains() {
    var s = A(36, 52, 'C') + A(36, 20, 'H') + A(36, 84, 'H') + A(4 + 6, 52, 'H') + A(62, 52, 'H') + B(36, 52, 36, 20) + B(36, 52, 36, 84) + B(36, 52, 10, 52) + B(36, 52, 62, 52), i;
    s += N(36, 104, 'tetravalency', { s: 9.5, b: 1, c: C.or });
    for (i = 0; i < 4; i++) { s += A(92 + i * 24, 22, 'C'); if (i) s += B(92 + (i - 1) * 24, 22, 92 + i * 24, 22); }
    s += N(128, 38, 'chain', { s: 9.5 });
    for (i = 0; i < 3; i++) { s += A(92 + i * 26, 62, 'C'); if (i) s += B(92 + (i - 1) * 26, 62, 92 + i * 26, 62); }
    s += A(118, 86, 'C') + B(118, 62, 118, 86) + N(150, 86, 'branch', { s: 9.5, a: 'start' });
    var p = [], cx = 214, cy = 52, r = 24;
    for (i = 0; i < 6; i++) { var a = -Math.PI / 2 + i * Math.PI / 3; p.push([n(cx + r * Math.cos(a)), n(cy + r * Math.sin(a))]); }
    for (i = 0; i < 6; i++) s += B(p[i][0], p[i][1], p[(i + 1) % 6][0], p[(i + 1) % 6][1]);
    for (i = 0; i < 6; i++) s += A(p[i][0], p[i][1], 'C');
    s += N(214, 92, 'ring', { s: 9.5 }) + N(168, 108, 'catenation', { s: 9.5, b: 1, c: C.or });
    return F.svg(248, 116, s, 'tetravalency: carbon in methane forms four bonds to four hydrogen atoms; catenation: carbon atoms link into a straight chain, a branched chain and a ring (hydrogen atoms not shown in the chains)');
  }
  function figIsomers() {
    var s = '', i;
    for (i = 0; i < 4; i++) { s += A(18 + i * 26, 40, 'C'); if (i) s += B(18 + (i - 1) * 26, 40, 18 + i * 26, 40); }
    for (i = 0; i < 3; i++) { s += A(134 + i * 28, 52, 'C'); if (i) s += B(134 + (i - 1) * 28, 52, 134 + i * 28, 52); }
    s += A(162, 24, 'C') + B(162, 52, 162, 24);
    s += T(57, 64, 'butane', { s: 10 }) + T(162, 76, 'isobutane', { s: 10 }) + N(110, 94, 'both C₄H₁₀: isomers', { b: 1, c: C.or });
    return F.svg(220, 102, s, 'butane, a straight chain of four carbons, and isobutane, a chain of three carbons with one carbon branching from the middle: both are C4H10, so they are isomers (hydrogen atoms not shown)');
  }
  function figClass() {
    function box(x, y, t, c) { return T(x, y, t, { s: 9.5, c: c || C.navy }); }
    var s = F.line(120, 18, 50, 38, { c: C.mut, w: 1 }) + F.line(120, 18, 170, 38, { c: C.mut, w: 1 }) + F.line(170, 50, 130, 70, { c: C.mut, w: 1 }) + F.line(170, 50, 210, 70, { c: C.mut, w: 1 }) +
      F.line(130, 82, 92, 102, { c: C.mut, w: 1 }) + F.line(130, 82, 160, 102, { c: C.mut, w: 1 });
    s += box(120, 12, 'organic compounds') + box(50, 44, 'open chain', C.or) + box(170, 44, 'closed chain') + box(130, 76, 'homocyclic') + box(210, 76, 'heterocyclic', C.vio) +
      box(92, 108, 'alicyclic', C.ok) + box(160, 108, 'aromatic', C.ok) +
      N(50, 58, 'propane, ethanol', { s: 8.5, c: C.mut }) + N(210, 90, 'furan, pyridine', { s: 8.5, c: C.mut }) + N(92, 122, 'cyclohexane', { s: 8.5, c: C.mut }) + N(160, 122, 'benzene', { s: 8.5, c: C.mut });
    return F.svg(250, 130, s, 'classification of organic compounds: open chain (propane, ethanol) and closed chain; closed chain compounds are homocyclic, a ring of carbon atoms only, either alicyclic (cyclohexane) or aromatic (benzene), or heterocyclic, a ring with another atom such as oxygen or nitrogen (furan, pyridine)');
  }
  function figBromine() {
    var s = tube(40, 26, 22, 64, '#ffe9d6', 0.6) + tube(150, 26, 22, 64, '#f2f6fd', 0.6) + F.arrow(84, 60, 128, 60, { c: C.mut, h: 5, w: 1.2 });
    s += N(51, 14, 'bromine water', { s: 9.5, c: C.or, b: 1 }) + N(106, 48, 'shake', { s: 9, c: C.mut }) + N(161, 14, 'decolourised', { s: 9.5, c: C.ok, b: 1 }) +
      T(51, 104, '+ ethane', { s: 10 }) + N(51, 118, 'no change', { s: 9.5 }) + T(161, 104, '+ ethene', { s: 10 }) + N(161, 118, 'C=C present', { s: 9.5, c: C.ok });
    return F.svg(214, 124, s, 'the bromine water test: reddish brown bromine water stays coloured with a saturated compound such as ethane, and is decolourised by an unsaturated compound such as ethene, which has a C=C double bond');
  }
  function figUnsat() {
    var s = '';
    [['H₃C', 'CH₃', 1, 'ethane', 'single'], ['H₂C', 'CH₂', 2, 'ethene', 'double'], ['HC', 'CH', 3, 'ethyne', 'triple']].forEach(function (m, i) {
      var y = 16 + i * 28;
      s += A(22, y, m[0], { r: 12 }) + F.bond(22, y, 70, y, m[2], { gap: 15 }) + A(70, y, m[1], { r: 12 }) + T(94, y, m[3], { a: 'start', s: 10.5 }) + N(146, y, m[4], { a: 'start', c: m[2] === 1 ? C.ok : C.or });
    });
    return F.svg(214, 86, s, 'ethane has a single bond between the carbons and is saturated; ethene has a double bond and ethyne a triple bond, so both are unsaturated');
  }
  function figHomol() {
    var s = F.grid(6, 4, [62, 54, 40], 16, [['alkane', 'formula', 'mass'], ['methane', 'CH₄', '16 u'], ['ethane', 'C₂H₆', '30 u'], ['propane', 'C₃H₈', '44 u'], ['butane', 'C₄H₁₀', '58 u'], ['pentane', 'C₅H₁₂', '72 u']], { s: 10 });
    [0, 1, 2, 3].forEach(function (i) { var y = 28 + i * 16; s += F.curly(166, y, 166, y + 16, { bow: -10, c: C.or }) + N(188, y + 8, '+ 14', { b: 1, c: C.or, s: 9.5 }); });
    return F.svg(210, 118, s + N(103, 110, 'each step adds CH₂ = 12 + 2 = 14 u', { s: 9.5 }), 'the first five alkanes with masses 16, 30, 44, 58 and 72 u: each member has one more CH2 unit, 14 u heavier');
  }
  function figIupac() {
    var s = F.rect(10, 34, 70, 26, { fill: C.f1, c: C.navy, w: 1.3 }) + F.rect(80, 34, 76, 26, { fill: C.ok2, c: C.navy, w: 1.3 }) + F.rect(156, 34, 76, 26, { fill: C.or2, c: C.navy, w: 1.3 });
    s += T(45, 47.5, 'prop', { s: 13 }) + T(118, 47.5, 'an(e)', { s: 13, c: C.ok }) + T(194, 47.5, 'ol', { s: 13, c: C.or });
    s += N(45, 22, 'word root', { s: 9.5, b: 1 }) + N(118, 10, 'primary suffix', { s: 9.5, b: 1 }) + N(194, 22, 'secondary suffix', { s: 9.5, b: 1 }) +
      N(45, 72, '3 carbons', { s: 9.5, c: C.mut }) + N(118, 72, 'single bonds', { s: 9.5, c: C.mut }) + N(194, 72, '-OH group', { s: 9.5, c: C.mut }) +
      N(121, 94, 'propanol: CH₃CH₂CH₂OH', { b: 1, c: C.navy, s: 10.5 }) + N(121, 110, 'the e of -ane drops before a vowel', { s: 9.5, c: C.or });
    return F.svg(242, 118, s, 'building an IUPAC name: the word root prop for three carbons, the primary suffix an for single bonds and the secondary suffix ol for the OH group give propanol, CH3CH2CH2OH; the final e of ane is dropped before a suffix that starts with a vowel');
  }
  function figFunc() {
    return F.svg(222, 116, F.grid(5, 4, [64, 60, 88], 18, [['group', 'name part', 'example'], ['-Cl, -Br', 'chloro-, bromo-', 'CH₃Cl'], ['-OH', '-ol', 'C₂H₅OH'], ['-CHO', '-al', 'CH₃CHO'], ['C=O', '-one', 'CH₃COCH₃'], ['-COOH', '-oic acid', 'CH₃COOH']], { s: 9.5 }),
      'functional groups and their name parts: halogen, prefix chloro or bromo, chloromethane CH3Cl; alcohol, suffix ol, ethanol; aldehyde, suffix al, ethanal; ketone, suffix one, propanone; carboxylic acid, suffix oic acid, ethanoic acid');
  }
  function figMolasses() {
    var st = ['molasses, diluted with water', 'ammonium salts and yeast added', 'invertase, zymase: about 303 K, few days', 'fractional distillation', 'rectified spirit, about 95.5% ethanol', 'distilled with quicklime: absolute alcohol'], s = '';
    st.forEach(function (t, i) { var y = 10 + i * 24; s += N(120, y, t, { s: 9, b: i === 2 || i === 4 ? 1 : 0, c: i === 2 || i === 4 ? C.navy : C.ink }); if (i < 5) s += F.arrow(120, y + 6, 120, y + 17, { c: C.or, h: 4, w: 1.2 }); });
        return F.svg(240, 136, s, 'manufacture of ethanol: molasses is diluted, ammonium salts and yeast are added, and the mixture is kept at about 303 K for a few days while the yeast enzymes invertase and zymase ferment it to the wash; fractional distillation gives rectified spirit, about 95.5 percent ethanol, and distilling with quicklime gives absolute alcohol');
  }
  function figEthanol() {
    var s = F.rect(98, 54, 54, 20, { fill: C.f1, c: C.navy, w: 1.3, r: 4 }) + T(125, 64.5, 'C₂H₅OH', { s: 10.5 });
    s += F.arrow(98, 56, 70, 34, { c: C.or, h: 5, w: 1.3 }) + F.arrow(152, 56, 180, 34, { c: C.or, h: 5, w: 1.3 }) + F.arrow(98, 72, 72, 96, { c: C.or, h: 5, w: 1.3 }) + F.arrow(152, 72, 178, 96, { c: C.or, h: 5, w: 1.3 });
    s += T(46, 12, 'C₂H₄ ethene', { s: 9.5 }) + N(48, 25, 'conc. H₂SO₄, 443 K', { s: 8.5, c: C.mut }) +
      T(204, 12, 'CH₃CHO ethanal', { s: 9.5 }) + N(204, 25, 'Cu, 573 K', { s: 8.5, c: C.mut }) +
      T(62, 106, 'CH₃COOH ethanoic acid', { s: 9.5 }) + N(62, 119, '[O]: KMnO₄ or K₂Cr₂O₇', { s: 8.5, c: C.mut }) +
      T(200, 106, 'C₂H₅ONa + H₂', { s: 9.5 }) + N(200, 119, 'with sodium', { s: 8.5, c: C.mut });
    return F.svg(250, 126, s, 'reactions of ethanol: excess concentrated sulphuric acid at 443 K gives ethene (dehydration); heated copper at 573 K gives ethanal (dehydrogenation); alkaline potassium permanganate or acidified potassium dichromate gives ethanoic acid (oxidation); sodium gives sodium ethoxide and hydrogen');
  }
  function figFizz() {
    var s = tube(30, 30, 22, 64, '#f2f6fd', 0.5) + tube(150, 40, 22, 54, '#f2f6fd', 0.6), i;
    for (i = 0; i < 6; i++) s += F.circ(36 + (i % 3) * 5, 84 - Math.floor(i / 3) * 10 - (i % 2) * 3, 2, { c: C.ok, w: 1 });
    for (i = 0; i < 12; i++) s += F.dot(154 + (i % 4) * 4.5, 86 - Math.floor(i / 4) * 5, '#ffffff', 1.6);
    s += F.path('M41 40 L41 16 L161 16 L161 80', { c: C.mut, w: 1.6 }) + F.arrow(96, 10, 116, 10, { c: C.ok, h: 4, w: 1.1 }) + N(84, 10, 'CO₂', { s: 9.5, c: C.ok, b: 1, a: 'end' });
    s += N(54, 108, 'CH₃COOH + NaHCO₃', { s: 9.5 }) + N(54, 122, 'brisk effervescence', { s: 9, c: C.mut }) + N(161, 108, 'lime water', { s: 9.5 }) + N(161, 122, 'turns milky', { s: 9, c: C.mut });
    return F.svg(220, 128, s, 'ethanoic acid with sodium hydrogen carbonate gives brisk effervescence; the gas, carbon dioxide, is led into lime water, which turns milky');
  }
  function figMicelle() {
    var cx = 62, cy = 56, s = '<circle cx="' + cx + '" cy="' + cy + '" r="17" fill="' + OIL + '" stroke="' + C.amber + '" stroke-width="1"/>', i;
    for (i = 0; i < 12; i++) { var a = i * Math.PI / 6; s += soapMol(cx + 10 * Math.cos(a), cy + 10 * Math.sin(a), cx + 38 * Math.cos(a), cy + 38 * Math.sin(a)); }
    s += F.line(104, 22, 128, 22, { c: C.mut, w: 1 }) + N(132, 22, 'ionic head in water', { a: 'start', s: 9.5 });
    s += F.line(88, 48, 128, 48, { c: C.mut, w: 1 }) + N(132, 48, 'tail in oil', { a: 'start', s: 9.5 });
    s += F.line(72, 70, 128, 82, { c: C.mut, w: 1 }) + N(132, 82, 'oily dirt', { a: 'start', s: 9.5, b: 1, c: C.amber });
    return F.svg(240, 112, s, 'a soap micelle: the hydrocarbon tails point inwards into a drop of oily dirt and the ionic heads face the water outside');
  }
  function figHard() {
    var s = tube(36, 26, 24, 70, C.water, 0.5) + tube(140, 26, 24, 70, C.water, 0.5), i;
    for (i = 0; i < 9; i++) s += F.circ(140 + 4 + (i % 4) * 5.3 + (i > 3 ? 2 : 0), 58 - Math.floor(i / 4) * 6, 3, { fill: '#ffffff', c: C.mut, w: 0.8 });
    s += F.circ(44, 60, 2.6, { fill: '#ffffff', c: C.mut, w: 0.8 }) + F.circ(51, 60, 2.6, { fill: '#ffffff', c: C.mut, w: 0.8 });
    s += F.dot(42, 74, C.mut, 1.6) + F.dot(48, 80, C.mut, 1.6) + F.dot(53, 72, C.mut, 1.6) + F.dot(46, 86, C.mut, 1.6) + F.line(62, 78, 80, 78, { c: C.mut, w: 1 }) + N(84, 78, 'scum', { a: 'start', s: 9.5 });
    s += T(48, 12, 'soap', { s: 10 }) + T(152, 12, 'detergent', { s: 10 }) + N(48, 110, 'little lather') + N(152, 110, 'good lather') + N(100, 124, 'both in hard water', { s: 9.5, c: C.mut });
    return F.svg(212, 130, s, 'in hard water soap gives little lather and a curdy white scum, because calcium and magnesium ions form insoluble salts with it; a detergent still gives a good lather');
  }

  window.SX = {
    studio: 'tnscience10', id: 'u11',

    tips: {
      title: 'Carbon and its Compounds',
      tagline: 'Four bonds, endless chains: name the family, then know its reactions.',
      about: { text: 'Carbon (2, 4) forms <b>four covalent bonds</b> (tetravalency) and links to other carbon atoms in chains and rings (<b>catenation</b>), so it makes a huge number of <b>organic compounds</b>. This unit sorts them by skeleton and by bonds, groups them into <b>homologous series</b>, names them by <b>IUPAC</b> rules, and then studies two everyday compounds, <b>ethanol</b> and <b>ethanoic acid</b>, and how <b>soaps and detergents</b> clean.', fig: figChains() },
      example: { text: 'Pentane is the fifth alkane: $n = 5$ in $\\text{C}_{n}\\text{H}_{2n+2}$ gives C₅H₁₂, with mass $5 \\times 12 + 12 \\times 1 = 72$ u. The next member, hexane C₆H₁₄, is $6 \\times 12 + 14 = 86$ u, and $86 - 72 = 14$ u, the mass of one CH₂.', fig: figHomol() },
      remember: ['Every carbon has four bonds; count them on each C you draw', 'Alkanes $\\text{C}_{n}\\text{H}_{2n+2}$, alkenes $\\text{C}_{n}\\text{H}_{2n}$, alkynes $\\text{C}_{n}\\text{H}_{2n-2}$; members differ by CH₂ = 14 u', 'Ethanol: 443 K with excess conc. H₂SO₄ gives ethene; 573 K over copper gives ethanal', 'Soap: tail in oil, head in water; it fails in hard water'],
      tips: [
        { icon: 'atom', col: 'navy', title: 'Four bonds on every carbon', how: 'Carbon (2, 4) shares its four valence electrons, so each C has exactly four bonds. Carbon atoms also bond to one another (catenation), giving chains, branches and rings.', fig: figChains(),
          ex: ['Methane CH₄: one carbon, four C to H bonds', 'Butane and isobutane are both C₄H₁₀: same formula, different structure, so they are isomers'] },
        { icon: 'split', col: 'vio', title: 'Sort by the skeleton', how: 'Ask: is it an open chain or a ring? If a ring, is it all carbon (homocyclic) or does it hold O, N or S (heterocyclic)? A homocyclic ring is alicyclic or aromatic.', fig: figClass(),
          ex: ['Open chain: propane, ethanol', 'Cyclohexane: alicyclic; benzene: aromatic; furan and pyridine: heterocyclic'] },
        { icon: 'drop', col: 'or', title: 'Bromine water spots a multiple bond', how: 'Only single bonds between carbons: saturated (alkanes). A C=C or C≡C bond: unsaturated (alkenes, alkynes). Unsaturated compounds decolourise bromine water.', fig: figBromine(),
          ex: ['Ethane C₂H₆: saturated; bromine water stays reddish brown', 'Ethene C₂H₄ and ethyne C₂H₂: unsaturated; bromine water turns colourless'] },
        { icon: 'layers', col: 'ok', title: 'Use the general formula, add 14 u', how: 'Put $n$ in the general formula of the family. Successive members differ by one CH₂ unit, which is $12 + 2 = 14$ u, and they have the same functional group and similar chemical properties.', fig: figHomol(),
          ex: ['Third alkene: alkenes start at $n = 2$, so $n = 4$ in $\\text{C}_{n}\\text{H}_{2n}$ gives C₄H₈ (butene), $48 + 8 = 56$ u', 'Fourth alcohol: C₄H₉OH, $48 + 10 + 16 = 74$ u, which is $60 + 14$'] },
        { icon: 'pencil', col: 'teal', title: 'Build the name in three parts', how: 'Word root for the number of carbons (meth, eth, prop, but, pent, hex), then the primary suffix for the bonds (-ane, -ene, -yne), then the secondary suffix for the group (-ol, -al, -one, -oic acid). Halogens go in front as chloro-, bromo-.', fig: figIupac(),
          ex: ['CH₃CH₂CHO: three carbons, -CHO: propanal; CH₃COCH₃: propanone', 'CH₃Cl: chloromethane; CH₃COOH: ethanoic acid'] },
        { icon: 'leaf', col: 'amber', title: 'Ethanol from molasses: two enzymes', how: 'Yeast gives the enzymes. Invertase splits sucrose; zymase ferments glucose to ethanol and carbon dioxide. Distillation then gives rectified spirit.', fig: figMolasses(),
          ex: ['Invertase: C₁₂H₂₂O₁₁ + H₂O → C₆H₁₂O₆ (glucose) + C₆H₁₂O₆ (fructose)', 'Zymase: C₆H₁₂O₆ → 2C₂H₅OH + 2CO₂'] },
        { icon: 'flask', col: 'or', title: 'Same ethanol, change the reagent', how: 'Learn each reaction of ethanol as reagent, condition and product. The temperature and the reagent decide what forms.', fig: figEthanol(),
          ex: ['Dehydration: C₂H₅OH → C₂H₄ + H₂O (excess conc. H₂SO₄, 443 K); dehydrogenation: CH₃CH₂OH → CH₃CHO + H₂ (Cu, 573 K)', 'With sodium: 2C₂H₅OH + 2Na → 2C₂H₅ONa + H₂; burning: C₂H₅OH + 3O₂ → 2CO₂ + 3H₂O'] },
        { icon: 'search', col: 'navy', title: 'Ethanoic acid fizzes with carbonates', how: 'As an acid it reacts with metals, bases, carbonates and hydrogen carbonates. With an alcohol it gives a sweet smelling ester. Pure ethanoic acid freezes at about 290 K into glacial acetic acid.', fig: figFizz(),
          ex: ['CH₃COOH + NaHCO₃ → CH₃COONa + H₂O + CO₂ (lime water turns milky)', 'CH₃COOH + C₂H₅OH ⇌ CH₃COOC₂H₅ + H₂O (conc. H₂SO₄); CH₃COONa + NaOH → CH₄ + Na₂CO₃ (soda lime, heat)'] },
        { icon: 'ring', col: 'teal', title: 'Tails in the oil, heads in the water', how: 'A soap is the sodium or potassium salt of a long chain fatty acid. Its hydrocarbon tail dissolves in oil and its ionic head in water, so soap molecules trap oily dirt in micelles that rinse away.', fig: figMicelle(),
          ex: ['Saponification: oil or fat + NaOH → soap + glycerol', 'In hard water, Ca²⁺ and Mg²⁺ ions make an insoluble scum with soap; a detergent still lathers'] }
      ],
      types: { title: 'How the unit is asked in the SSLC paper', items: [
        { name: '1 mark (Part I)', note: 'The IUPAC name of a formula, a general formula, the by-product of saponification, the product of a reaction of ethanol' },
        { name: '2 marks (Part II)', note: 'Catenation, isomers or a homologous series with an example; glacial acetic acid; why soap fails in hard water', fig: figIsomers() },
        { name: '4 marks (Part III)', note: 'Classification of organic compounds; characteristics of a homologous series; reactions of ethanoic acid; soaps and detergents compared', fig: figHard() },
        { name: '7 marks (Part IV)', note: 'Manufacture of ethanol from molasses with equations, or the chemical properties of ethanol, often with an identify X, Y, Z question', fig: figEthanol() }
      ] },
      checklist: ['Can you explain catenation, tetravalency and isomerism with examples?', 'Can you classify organic compounds by their skeleton, with an example of each?', 'Can you write the first members and masses of the alkane, alkene, alkyne and alcohol series?', 'Can you name a compound from its formula using root, suffixes and prefixes?', 'Can you describe the manufacture of ethanol and write its reactions with conditions?', 'Can you write the reactions of ethanoic acid and explain how soap cleans?'],
      motto: 'Count four bonds, find the family, then follow the reagent.'
    },

    map: {
      title: 'Carbon and its Compounds',
      theme: 'Carbon chains, families and everyday uses',
      big: 'Carbon forms four bonds and links to itself, so it builds chains, branches and rings in endless variety. These compounds fall into families (homologous series) that share a general formula and a functional group, and each is named by IUPAC rules. Ethanol, ethanoic acid and soap show how the functional group decides what a compound does.',
      hub: { name: 'Carbon: four bonds and catenation', fig: figChains(),
        f: ['Alkanes $\\text{C}_{n}\\text{H}_{2n+2}$', 'Alkenes $\\text{C}_{n}\\text{H}_{2n}$, alkynes $\\text{C}_{n}\\text{H}_{2n-2}$', 'Alcohols $\\text{C}_{n}\\text{H}_{2n+1}\\text{OH}$', 'Successive members differ by CH₂ = 14 u'] },
      nodes: [
        { name: 'Classification', fig: figClass(), key: 'Open chain or closed chain', note: 'Rings are homocyclic or heterocyclic.' },
        { name: 'Saturated and unsaturated', fig: figUnsat(), key: 'Single bonds, or a C=C or C≡C bond', note: 'Unsaturated compounds decolourise bromine water.' },
        { name: 'Homologous series', fig: figHomol(), key: 'Same general formula and functional group', note: 'Physical properties change step by step.' },
        { name: 'Functional groups and IUPAC names', fig: figFunc(), key: 'Root + primary suffix + secondary suffix', note: 'Propanol, propanal, propanone, propanoic acid.' },
        { name: 'Manufacture of ethanol', fig: figMolasses(), key: 'Molasses fermented by yeast', note: 'Invertase, then zymase; rectified spirit is about 95.5% ethanol.' },
        { name: 'Reactions of ethanol', fig: figEthanol(), key: 'Reagent and temperature decide the product', note: 'Ethene at 443 K; ethanal at 573 K over copper.' },
        { name: 'Ethanoic acid', fig: figFizz(), key: 'An acid with the -COOH group', note: 'Fizzes with NaHCO₃; makes esters with alcohols.' },
        { name: 'Soaps and detergents', fig: figMicelle(), key: 'Tail in oil, head in water', note: 'Soap gives scum in hard water; detergents do not.' }
      ],
      links: [[0, 1, 'open chain hydrocarbons are'], [1, 2, 'each kind forms a'], [2, 3, 'each series is named by its'], [4, 5, 'the ethanol made then undergoes'], [5, 6, 'oxidation of ethanol gives'], [6, 5, 'with ethanol and conc. H₂SO₄ gives an ester, as listed in'], [6, 7, 'long chain fatty acids give, as sodium salts,']],
      flow: { title: 'How to name an organic compound', steps: ['Count the carbons in the longest chain: word root', 'Look at the bonds between carbons: -ane, -ene or -yne', 'Find the functional group: -ol, -al, -one or -oic acid', 'Put a halogen in front: chloro-, bromo-', 'Drop the final e before a suffix that starts with a vowel'] },
      numbers: [['14 u', 'mass of CH₂ between members'], ['about 303 K', 'fermentation of molasses'], ['about 95.5%', 'ethanol in rectified spirit'], ['443 K', 'ethanol to ethene with excess conc. H₂SO₄'], ['573 K', 'ethanol to ethanal over copper'], ['about 290 K', 'freezing point of glacial acetic acid']],
      connect: { before: ['Unit 8: periodic classification (carbon in group 14)', 'Unit 10: types of chemical reactions'], after: ['Class 11 Chemistry: basic organic chemistry', 'Class 12 Chemistry: alcohols and carboxylic acids'] }
    }
  };
})();
