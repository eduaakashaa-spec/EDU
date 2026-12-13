/* Chemistry Studio (TN Class 12), Unit 15 Chemistry in Everyday Life: Infographic
   (drawn by static/js/studio_extras.js with the figure kit static/js/studio_figs.js; shapes in tools/studio_extras/check.js).
   TN State Board Chemistry Class 12, Volume 2, Unit 15. Every figure is a function, so each place that shows it gets a fresh copy.
   Values follow the unit's Quick sheet and Tips: sweetness (sugar = 1) aspartame 100, saccharin 550, sucralose 600, alitame 2000;
   TFM 76, 70, 60% for Grades 1, 2, 3; phenol 0.2% antiseptic, 1% disinfectant; chlorine 0.2 to 0.4 ppm; vulcanisation 3 to 5% S. */
(function () {
  var F = window.SX_FIG, C = F.C;
  function T(x, y, t, o) { return F.lab(x, y, t, Object.assign({ s: 10.5, c: C.navy, b: 1 }, o || {})); }
  function A(x, y, t, o) { return F.atom(x, y, t, Object.assign({ s: 11 }, o || {})); }
  function lg(d) { return 20 + 45 * Math.log10(d); }   // dose axis: 45 px per tenfold step, 1 mg at x = 20

  // hub: four places chemistry meets daily life
  function figHub() {
    var s = '', k, a;
    s += F.rect(4, 4, 108, 68, { fill: C.f1, c: C.f2, w: 1, r: 8 }) + F.rect(118, 4, 108, 68, { fill: C.ok2, c: C.ok, w: 1, r: 8 });
    s += F.rect(4, 78, 108, 68, { fill: C.water, c: C.f3, w: 1, r: 8 }) + F.rect(118, 78, 108, 68, { fill: C.or2, c: C.or, w: 1, r: 8 });
    // medicine: a capsule
    s += F.rect(30, 28, 56, 20, { fill: '#fff', c: C.navy, w: 1.4, r: 10 }) + F.path('M58 28 L58 48', { c: C.navy, w: 1.4 }) + F.rect(31, 29, 26.5, 18, { fill: C.f2, c: 'none', r: 9 });
    s += T(58, 62, 'medicines', { s: 9.5 });
    // food: a sweetener cube with sparkles
    s += F.rect(156, 24, 30, 26, { fill: '#fff', c: C.ok, w: 1.4, r: 3 }) + F.path('M156 24 L164 16 L194 16 L186 24 M186 50 L194 42 L194 16', { c: C.ok, w: 1.4 });
    s += T(172, 62, 'food', { s: 9.5, c: C.ok });
    // cleansing: a small micelle
    s += F.circ(58, 106, 8, { fill: C.amber, c: 'none' });
    for (k = 0; k < 10; k++) { a = k * Math.PI / 5; s += F.line(58 + 9 * Math.cos(a), 106 + 9 * Math.sin(a), 58 + 20 * Math.cos(a), 106 + 20 * Math.sin(a), { c: C.ink, w: 1 }) + F.circ(58 + 23 * Math.cos(a), 106 + 23 * Math.sin(a), 3, { fill: C.blue, c: 'none' }); }
    s += T(58, 138, 'soaps', { s: 9.5, c: C.blue });
    // polymers: a chain of repeat units
    for (k = 0; k < 5; k++) s += F.circ(136 + k * 18, 104, 6, { fill: '#fff', c: C.or, w: 1.4 }) + (k < 4 ? F.line(142 + k * 18, 104, 148 + k * 18, 104, { c: C.or, w: 1.6 }) : '');
    s += T(172, 138, 'polymers', { s: 9.5, c: C.or });
    return F.svg(230, 150, s, 'four places chemistry meets daily life: medicines (a capsule), food (a sweetener cube), cleansing (a soap micelle around grease) and polymers (a chain of repeat units)');
  }
  // 0. therapeutic index as a window on a log dose axis (drawn to scale)
  function figDose() {
    var s = F.rect(lg(5), 42, lg(400) - lg(5), 14, { fill: C.ok2, c: C.ok, w: 1 }) + F.line(20, 56, 155, 56, { c: C.ink, w: 1.4 });
    [1, 10, 100, 1000].forEach(function (d) { s += F.line(lg(d), 56, lg(d), 60, { c: C.ink, w: 1 }) + T(lg(d), 68, String(d), { s: 8.5, b: 0, c: C.mut }); });
    s += F.line(lg(5), 38, lg(5), 56, { c: C.or, w: 2 }) + F.line(lg(400), 38, lg(400), 56, { c: C.bad, w: 2 });
    s += T(lg(5), 18, 'cures', { s: 9, c: C.or }) + T(lg(5), 30, '5 mg', { s: 9, c: C.or }) + T(lg(400), 18, 'tolerated', { s: 9, c: C.bad }) + T(lg(400), 30, '400 mg', { s: 9, c: C.bad });
    s += T(94, 49, 'TI = 400/5 = 80', { s: 9, c: C.ok });
    s += T(88, 84, 'dose in mg (log scale)', { s: 9, b: 0, c: C.mut });
    return F.svg(170, 92, s, 'therapeutic index drawn on a log dose scale: the drug cures at 5 mg and is tolerated up to 400 mg, so the safe window gives TI = 400 divided by 5 = 80');
  }
  // 1. competitive inhibition: sulphanilamide sits in the site meant for PABA
  function figEnz() {
    var s = F.path('M10 40 L60 40 L60 58 L90 58 L90 40 L150 40 L150 96 L10 96 Z', { fill: C.f1, c: C.navy, w: 1.4 });
    s += F.rect(61, 41, 28, 16, { fill: C.or2, c: C.or, w: 1.2, r: 2 }) + T(75, 30, 'sulphanilamide', { s: 9, c: C.or });
    s += F.rect(122, 10, 30, 16, { fill: C.ok2, c: C.ok, w: 1.2, r: 2 }) + T(137, 18.5, 'PABA', { s: 8.5, c: C.ok });
    s += F.arrow(126, 28, 100, 44, { c: C.ok, dash: 1 }) + F.line(106, 30, 118, 42, { c: C.bad, w: 1.6 }) + F.line(118, 30, 106, 42, { c: C.bad, w: 1.6 });
    s += T(80, 74, 'enzyme (DHPS)', { s: 9.5 }) + T(80, 88, 'no folic acid made', { s: 8.5, b: 0, c: C.mut });
    return F.svg(170, 104, s, 'competitive inhibition: sulphanilamide, a look-alike of PABA, occupies the active site of the bacterial enzyme DHPS, so PABA is shut out and no folic acid is made');
  }
  // 2. an antacid neutralising excess stomach acid
  function figAntacid() {
    var s = F.beakerFrag(24, 26, 64, 66, { level: 0.6 }) + T(56, 72, 'HCl', { s: 10.5, c: C.bad });
    s += T(132, 12, 'Mg(OH)₂', { s: 10 }) + F.arrow(122, 20, 80, 44, { c: C.navy });
    s += T(132, 64, 'neutralises', { s: 9, b: 0, c: C.mut }) + T(132, 78, 'the acid', { s: 9, b: 0, c: C.mut });
    return F.svg(170, 100, s, 'an antacid: magnesium hydroxide added to excess hydrochloric acid neutralises it to magnesium chloride and water');
  }
  // 3. aspirin: acetylsalicylic acid
  function figAsp() {
    var s = F.ring(64, 62, 22, { arom: 1, subs: { 0: 'COOH', 1: 'OCOCH₃' }, s: 10 });
    s += T(75, 108, 'aspirin', { s: 9.5, b: 0, c: C.mut });
    return F.svg(150, 114, s, 'aspirin, acetylsalicylic acid: a benzene ring carrying COOH and, on the next carbon, the acetoxy group OCOCH3');
  }
  // 4. relative sweetness, sugar = 1 (bars to scale, 0.045 px per unit)
  function figSweet() {
    var R = [['aspartame', 100], ['saccharin', 550], ['sucralose', 600], ['alitame', 2000]], s = '';
    R.forEach(function (r, i) {
      var y = 18 + i * 20, w = r[1] * 0.045;
      s += T(60, y, r[0], { s: 9.5, a: 'end', b: 0, c: C.ink }) + F.rect(66, y - 6, w, 12, { fill: i === 2 ? C.ok : C.f3, c: 'none', r: 2 }) + T(70 + w, y, String(r[1]), { s: 9, a: 'start', c: i === 2 ? C.ok : C.navy });
    });
    s += T(100, 98, 'sweetness, sugar = 1', { s: 9, b: 0, c: C.mut });
    return F.svg(190, 104, s, 'bar chart of sweetness relative to sugar: aspartame 100, saccharin 550, sucralose 600, alitame 2000; sucralose is the one that is stable to heat');
  }
  // 5. a soap micelle: tails in the grease, heads in the water
  function figMic() {
    var s = F.rect(4, 4, 126, 100, { fill: C.water, c: 'none', r: 6 }) + F.circ(62, 54, 15, { fill: C.amber, c: 'none' }), k, a;
    for (k = 0; k < 12; k++) {
      a = k * Math.PI / 6;
      s += F.line(62 + 12 * Math.cos(a), 54 + 12 * Math.sin(a), 62 + 34 * Math.cos(a), 54 + 34 * Math.sin(a), { c: C.ink, w: 1.2 }) + F.circ(62 + 38 * Math.cos(a), 54 + 38 * Math.sin(a), 4, { fill: C.blue, c: 'none' });
    }
    s += T(62, 55, 'grease', { s: 8.5, c: '#fff' });
    s += T(150, 30, 'COO⁻', { s: 9.5, c: C.blue }) + T(150, 42, 'heads', { s: 8.5, b: 0, c: C.mut });
    s += T(150, 70, 'C₁₇H₃₅', { s: 9.5, c: C.ink }) + T(150, 82, 'tails', { s: 8.5, b: 0, c: C.mut });
    return F.svg(176, 108, s, 'a soap micelle in water: the long hydrocarbon tails point into a drop of grease and the COO minus heads face the water');
  }
  // 6. an addition polymer: open the double bond of vinyl chloride
  function figPVC() {
    var s = T(8, 50, 'n', { s: 11, c: C.or });
    s += F.bond(28, 50, 58, 50, 2, { gap: 7 }) + A(28, 50, 'C', { c: C.ink }) + A(58, 50, 'C', { c: C.ink });
    s += F.bond(28, 50, 18, 34, 1, { g1: 7, g2: 6 }) + A(16, 31, 'H') + F.bond(28, 50, 18, 66, 1, { g1: 7, g2: 6 }) + A(16, 69, 'H');
    s += F.bond(58, 50, 68, 34, 1, { g1: 7, g2: 6 }) + A(70, 31, 'H') + F.bond(58, 50, 68, 66, 1, { g1: 7, g2: 7 }) + A(72, 70, 'Cl', { c: C.ok });
    s += F.arrow(86, 50, 108, 50, { c: C.navy });
    s += F.path('M122 30 Q117 50 122 70', { c: C.or, w: 1.6 }) + F.path('M176 30 Q181 50 176 70', { c: C.or, w: 1.6 });
    s += F.bond(114, 50, 134, 50, 1, { g2: 7 }) + F.bond(134, 50, 162, 50, 1, { gap: 7 }) + F.bond(162, 50, 184, 50, 1, { g1: 7 });
    s += A(134, 50, 'C', { c: C.ink }) + A(162, 50, 'C', { c: C.ink }) + F.bond(134, 50, 134, 36, 1, { g1: 7, g2: 6 }) + A(134, 31, 'H') + F.bond(134, 50, 134, 64, 1, { g1: 7, g2: 6 }) + A(134, 69, 'H');
    s += F.bond(162, 50, 162, 36, 1, { g1: 7, g2: 6 }) + A(162, 31, 'H') + F.bond(162, 50, 162, 64, 1, { g1: 7, g2: 7 }) + A(162, 70, 'Cl', { c: C.ok }) + T(186, 70, 'n', { s: 10, c: C.or });
    s += T(98, 92, 'vinyl chloride → PVC', { s: 9.5, b: 0, c: C.mut });
    return F.svg(196, 98, s, 'addition polymerisation: n molecules of vinyl chloride CH2=CHCl open their double bonds to give the repeat unit CH2-CHCl of PVC, with nothing lost');
  }
  // 7. a condensation polymer: nylon-6,6 built from a diacid and a diamine
  function figNylon() {
    var s = T(50, 14, 'HOOC(CH₂)₄COOH', { s: 9, c: C.navy }) + T(98, 14, '+', { s: 10, c: C.mut }) + T(140, 14, 'H₂N(CH₂)₆NH₂', { s: 9, c: C.or });
    s += F.arrow(90, 24, 90, 40, { c: C.navy }) + T(98, 32, 'loses H₂O', { s: 8.5, a: 'start', b: 0, c: C.bad });
    [6, 50, 94, 138].forEach(function (x, i) {
      s += F.rect(x, 50, 32, 16, { fill: i % 2 ? C.or2 : C.f1, c: i % 2 ? C.or : C.navy, w: 1.2, r: 3 }) + T(x + 16, 58.5, '6 C', { s: 8.5, c: i % 2 ? C.or : C.navy });
      if (i < 3) s += F.line(x + 32, 58, x + 44, 58, { c: C.bad, w: 2.4 });
    });
    s += T(88, 82, 'each red link is -CO-NH-', { s: 9, c: C.bad }) + T(88, 96, 'nylon-6,6: a polyamide', { s: 9, b: 0, c: C.mut });
    return F.svg(176, 102, s, 'condensation polymerisation: adipic acid (6 carbons) and hexamethylenediamine (6 carbons) join alternately through amide links CO-NH, losing water at each link, to give nylon-6,6');
  }

  window.SX = {
    studio: 'tnchemistry12',
    id: 'u15',

    map: {
      title: 'Chemistry in Everyday Life',
      theme: 'Structure decides what each molecule does',
      big: 'The medicines we take, the additives in our food, the soap at the sink and the plastics around us all work because of their structure. A drug fits an enzyme or a receptor, a soap has a water-loving head and a grease-loving tail, and a polymer is a monomer repeated thousands of times. Learn each class with two named examples and, for polymers, the monomer, the conditions and one use.',
      hub: { name: 'Medicines, food, soaps, polymers', fig: figHub(),
        f: ['$\\text{TI} = \\frac{\\text{maximum tolerated dose}}{\\text{minimum curative dose}}$', '$\\text{TFM} = \\frac{\\text{mass of fatty matter}}{\\text{mass of soap}}\\times 100$', 'Addition: nothing lost. Condensation: H₂O or NH₃ lost'] },
      nodes: [
        { name: 'Drugs and therapeutic index', fig: figDose(), key: 'Larger TI, wider safety margin', note: 'Drugs are classed by structure, by effect, by target system and, most specifically, by site of action.' },
        { name: 'Enzymes and receptors as targets', fig: figEnz(), key: 'Agonist switches a receptor on; antagonist blocks it', note: 'Competitive inhibitors take the active site; allosteric ones bind elsewhere. Morphine: agonist. Caffeine: antagonist.' },
        { name: 'Antacids, antihistamines, tranquilisers', fig: figAntacid(), key: 'Mg(OH)₂ + 2HCl → MgCl₂ + 2H₂O', note: 'Ranitidine and cimetidine cut acid at the source; cetirizine treats allergy. Equanil is a tranquiliser.' },
        { name: 'Analgesics and antimicrobials', fig: figAsp(), key: 'Salicylic acid + acetic anhydride → aspirin + CH₃COOH', note: 'Aspirin is non-narcotic, morphine narcotic. Phenol: 0.2% antiseptic, 1% disinfectant.' },
        { name: 'Food additives', fig: figSweet(), key: 'Sodium benzoate preserves; BHT and BHA stop rancidity', note: 'Aspartame breaks down on heating, so sucralose is used in baking. Sorbitol and xylitol need no insulin.' },
        { name: 'Soaps and detergents', fig: figMic(), key: 'Fat + 3NaOH → 3 soap + glycerol', note: 'Soap gives scum with Ca²⁺ in hard water; detergents do not, as their Ca and Mg salts dissolve. Linear ones biodegrade.' },
        { name: 'Addition polymers', fig: figPVC(), key: 'nCH₂=CHCl → -(CH₂-CHCl)ₙ- (PVC)', note: 'LDPE is branched, HDPE linear. Teflon from CF₂=CF₂, orlon from CH₂=CHCN.' },
        { name: 'Condensation polymers and rubber', fig: figNylon(), key: 'Nylon-6,6: polyamide; terylene: polyester', note: 'Natural rubber is cis-1,4-polyisoprene; vulcanising with 3 to 5% S cross-links it. PHBV is biodegradable.' }
      ],
      links: [[1, 3, 'sulphanilamide blocks a bacterial enzyme, so it joins the'], [1, 2, 'blocking histamine receptors is how antagonists act among the'], [0, 3, 'a wide safety margin is what we want in the'], [4, 5, 'fats from food are boiled with NaOH to make'], [6, 7, 'C=C monomers add; monomers with two groups condense into'], [5, 7, 'ester links, as in fats, return in terylene among the']],
      flow: { title: 'How to answer a polymer question', steps: ['Find the functional groups in the monomer', 'C=C means addition; two reacting groups mean condensation', 'Write the repeat unit: open the double bond, or join with loss of H₂O', 'Name the link: amide gives a polyamide, ester a polyester', 'Add the conditions and one use'] },
      numbers: [['0.2%', 'phenol as an antiseptic; 1% is a disinfectant'], ['0.2 to 0.4 ppm', 'chlorine in drinking water'], ['600', 'sweetness of sucralose, sugar = 1'], ['2000', 'sweetness of alitame'], ['76%', 'least TFM for a Grade 1 soap'], ['3 to 5%', 'sulphur used to vulcanise rubber']],
      connect: { before: ['Unit 14: enzymes and lipids', 'Units 11 to 13: phenol, acids, amines', 'Class 11: alkenes and addition'], after: ['Higher studies: pharmacy and polymer science'] }
    }
  };
})();
