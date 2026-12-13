/* Science Studio (TN Class 10), Unit 16 Plant and Animal Hormones: Tips and tricks and Infographic
   (drawn by static/js/studio_extras.js with the figure kit static/js/studio_figs.js; shapes in tools/studio_extras/check.js).
   Samacheer Kalvi Class 10 Science, Unit 16. The figures are simplified schematics: the gland positions on the body outline are
   approximate, and the coleoptile experiments show the direction of bending, not measured angles. Every figure is a function,
   so each place gets a fresh copy. */
(function () {
  var F = window.SX_FIG, C = F.C;
  function T(x, y, t, o) { return F.lab(x, y, t, Object.assign({ s: 9.5, c: C.ink }, o || {})); }
  function B(x, y, t, o) { return F.lab(x, y, t, Object.assign({ s: 10.5, c: C.navy, b: 1 }, o || {})); }
  function lead(px, py, lx, ly, t, a, o) {
    o = o || {}; a = a || 'start';
    var ey = a === 'middle' ? ly - (ly > py ? 6 : -6) : ly;
    return F.line(px, py, lx, ey, { c: C.mut, w: 0.8 }) + F.dot(px, py, C.ink, 1.5) + F.lab(lx + (a === 'start' ? 2 : a === 'end' ? -2 : 0), ly, t, { s: o.s || 9, c: o.c || C.ink, a: a, b: o.b });
  }
  function box(x, y, w, h, l1, l2, fill, c) {
    return F.rect(x, y, w, h, { r: 5, fill: fill || C.f1, c: c || C.navy, w: 1.2 }) + (l2 ? T(x + w / 2, y + h / 2 - 6, l1, { s: 8.5, b: 1, c: c || C.navy }) + T(x + w / 2, y + h / 2 + 6, l2, { s: 8.5 }) : T(x + w / 2, y + h / 2, l1, { s: 9, b: 1, c: c || C.navy }));
  }

  // ---- plant hormones
  function figWent() {
    var s = '', g = 104;
    s += F.line(4, g, 266, g, { c: C.f3, w: 1 });
    s += F.rect(24, 80, 42, 14, { fill: C.or2, c: C.or, w: 1.2 }) + F.path('M35 80 L35 66 Q45 52 55 66 L55 80 Z', { c: C.ok, w: 1.2, fill: C.ok2 });
    [[40, 84], [48, 88], [56, 84], [44, 76], [50, 72]].forEach(function (p) { s += F.dot(p[0], p[1], C.or, 1.4); });
    s += T(45, 114, 'tip on agar:', { s: 8.5 }) + T(45, 125, 'auxin collects', { s: 8.5 });
    s += F.path('M128 104 Q128 72 144 50 L156 56 Q142 76 142 104 Z', { c: C.ok, w: 1.2, fill: C.ok2 });
    s += F.poly([[139, 46], [146, 38], [153, 42], [146, 50]], { fill: C.or2, c: C.or, w: 1.2 });
    s += T(140, 114, 'block on left:', { s: 8.5 }) + T(140, 125, 'bends to the right', { s: 8.5, b: 1, c: C.ok });
    s += F.rect(218, 46, 14, 58, { fill: C.ok2, c: C.ok, w: 1.2 }) + F.rect(214, 38, 10, 8, { fill: C.paper, c: C.mut, w: 1.2 });
    s += T(226, 114, 'plain block:', { s: 8.5 }) + T(226, 125, 'no bending', { s: 8.5, b: 1, c: C.bad });
    s += lead(66, 88, 76, 70, 'agar block', 'start', { s: 8.5 }) + lead(219, 42, 200, 22, 'control', 'end', { s: 8.5 });
    s += T(45, 12, '1', { s: 10, b: 1, c: C.navy }) + T(140, 12, '2', { s: 10, b: 1, c: C.navy }) + T(226, 12, '3', { s: 10, b: 1, c: C.navy });
    return F.svg(270, 132, s, 'Went’s experiment with oat (Avena) coleoptiles: (1) cut tips placed on an agar block pass auxin into it; (2) that block placed on the left side of a cut coleoptile makes the left side grow faster, so it bends to the right, away from the block; (3) a plain agar block, the control, causes no bending');
  }
  function figPhoto() {
    var s = '', k;
    s += F.circ(18, 34, 9, { fill: C.amber, c: C.amber, w: 1 });
    for (k = 0; k < 3; k++) s += F.arrow(32, 24 + k * 12, 56, 24 + k * 12, { c: C.amber, w: 1.4, h: 5 });
    s += F.line(4, 104, 246, 104, { c: C.f3, w: 1 });
    s += F.path('M88 104 Q88 66 70 44 Q66 36 72 32 Q80 34 84 42 Q100 64 100 104 Z', { c: C.ok, w: 1.2, fill: C.ok2 });
    [[96, 90], [95, 76], [92, 62], [86, 50]].forEach(function (p) { s += F.dot(p[0], p[1], C.or, 1.8); });
    s += lead(96, 76, 120, 60, 'auxin gathers', 'start', { s: 8.5 }) + T(122, 71, 'on the shaded side', { a: 'start', s: 8.5 });
    s += T(80, 116, 'bends to light', { s: 9, b: 1, c: C.ok });
    s += F.rect(222, 40, 12, 64, { fill: C.ok2, c: C.ok, w: 1.2 }) + F.path('M220 42 Q228 24 236 42 Z', { c: C.ink, w: 1, fill: C.ink });
    s += lead(224, 34, 214, 20, 'tip covered', 'end', { s: 8.5 }) + T(222, 116, 'no bending', { s: 9, b: 1, c: C.bad });
    return F.svg(250, 124, s, 'phototropism: with light from one side, auxin moves to the shaded side of the coleoptile, those cells grow longer and the shoot bends towards the light; when the tip is covered there is no bending, so the tip senses the light');
  }
  function plantStem(x, top, nodes) {
    var s = F.line(x, 104, x, top, { c: C.ok, w: 3 });
    nodes.forEach(function (y) { s += F.ell(x - 12, y - 3, 10, 4, C.ok2, C.ok) + F.ell(x + 12, y - 3, 10, 4, C.ok2, C.ok); });
    return s;
  }
  function figApical() {
    var s = '';
    s += F.line(4, 104, 236, 104, { c: C.f3, w: 1 });
    s += plantStem(40, 22, [48, 68, 88]) + F.ell(40, 20, 5, 7, C.ok, C.ok);
    [48, 68, 88].forEach(function (y) { s += F.circ(44, y + 2, 2.4, { fill: C.amber, c: C.amber, w: 0.6 }); });
    s += lead(44, 18, 70, 14, 'apical bud: auxin', 'start', { s: 8.5 }) + lead(46, 70, 70, 64, 'side buds', 'start', { s: 8.5 }) + T(72, 75, 'held back', { a: 'start', s: 8.5 });
    s += plantStem(176, 40, [58, 78, 96]) + F.line(170, 40, 182, 40, { c: C.bad, w: 2 });
    [[58, -1], [78, 1], [96, -1]].forEach(function (n) { s += F.line(176, n[0], 176 + n[1] * 30, n[0] - 22, { c: C.ok, w: 2 }) + F.ell(176 + n[1] * 32, n[0] - 26, 7, 5, C.ok2, C.ok); });
    s += lead(182, 40, 206, 24, 'tip cut', 'start', { s: 8.5 });
    s += T(40, 116, 'tip present: tall', { s: 8.5 }) + T(176, 116, 'tip cut: bushy', { s: 8.5, b: 1, c: C.ok });
    return F.svg(240, 124, s, 'apical dominance: auxin from the shoot tip holds the side buds back, so the plant grows tall with few branches; when the tip is cut off the side buds grow and the plant becomes bushy');
  }
  function figGA() {
    var s = '';
    s += F.line(4, 100, 236, 100, { c: C.f3, w: 1 });
    s += plantStem(30, 74, [86]) + plantStem(84, 18, [86, 62, 38]);
    s += T(30, 112, 'dwarf', { s: 9 }) + T(84, 112, 'dwarf + GA', { s: 9, b: 1, c: C.ok });
    s += F.ell(184, 94, 30, 6, C.ok2, C.ok) + F.ell(184, 90, 20, 6, C.ok2, C.ok);
    s += F.line(184, 88, 184, 22, { c: C.ok, w: 2.4 });
    [[178, 26], [190, 30], [180, 40], [189, 46]].forEach(function (p) { s += F.circ(p[0], p[1], 3, { fill: C.amber, c: C.amber, w: 0.6 }); });
    s += lead(204, 92, 226, 72, 'rosette', 'end', { s: 8.5 }) + lead(190, 30, 204, 18, 'flowers', 'start', { s: 8.5 });
    s += T(184, 112, 'cabbage: bolting', { s: 9, b: 1, c: C.ok });
    return F.svg(244, 120, s, 'effects of gibberellin: a genetically dwarf plant given gibberellin grows tall, and a rosette plant such as cabbage bolts, sending up a long flowering stem');
  }
  function figGroups() {
    return F.svg(248, 112, F.grid(4, 4, [72, 62, 106], 17, [['Hormone', 'Group', 'Key job'], ['auxin (IAA)', 'promoter', 'cell elongation'], ['gibberellin', 'promoter', 'stem growth, bolting'], ['cytokinin', 'promoter', 'cell division'], ['ABA', 'inhibitor', 'stomata shut, dormancy'], ['ethylene', 'inhibitor', 'ripens fruit (a gas)']], { s: 9 }),
      'the five groups of plant hormones: auxin, gibberellin and cytokinin promote growth (cell elongation, stem growth, cell division); abscisic acid and ethylene inhibit it (closing stomata and keeping dormancy; ripening fruit)');
  }

  // ---- animal hormones
  function figGlands() {
    var s = '';
    s += F.circ(135, 30, 22, { fill: C.f1, c: C.navy, w: 1.4 }) + F.rect(127, 51, 16, 14, { fill: C.f1, c: 'none' });
    s += F.line(127, 51, 127, 64, { c: C.navy, w: 1.4 }) + F.line(143, 51, 143, 64, { c: C.navy, w: 1.4 });
    s += F.path('M127 64 L104 68 Q94 70 94 82 L96 182 Q96 190 104 190 L166 190 Q174 190 174 182 L176 82 Q176 70 166 68 L143 64', { c: C.navy, w: 1.4, fill: C.f1 });
    s += F.ell(135, 38, 4, 3, C.or, C.or);
    s += F.ell(130, 58, 4, 5, C.vio, C.vio) + F.ell(140, 58, 4, 5, C.vio, C.vio) + F.dot(142, 55, C.bad, 1.4) + F.dot(142, 61, C.bad, 1.4);
    s += F.ell(135, 82, 9, 6, C.teal, C.teal);
    s += F.ell(136, 108, 20, 4, C.amber, C.amber);
    s += F.ell(119, 132, 8, 12, C.f2, C.navy) + F.ell(151, 132, 8, 12, C.f2, C.navy);
    s += F.poly([[113, 121], [125, 121], [119, 113]], { fill: C.ok, c: C.ok, w: 0.6 }) + F.poly([[145, 121], [157, 121], [151, 113]], { fill: C.ok, c: C.ok, w: 0.6 });
    s += F.ell(120, 172, 6, 4, C.bad, C.bad) + F.ell(150, 172, 6, 4, C.bad, C.bad);
    s += lead(132, 38, 88, 34, 'pituitary', 'end') + lead(127, 58, 88, 58, 'thyroid', 'end') + lead(127, 82, 88, 82, 'thymus', 'end');
    s += lead(120, 108, 88, 106, 'pancreas', 'end') + lead(117, 132, 88, 134, 'kidney', 'end', { c: C.mut });
    s += lead(143, 55, 184, 52, 'parathyroids', 'start') + lead(154, 117, 184, 112, 'adrenal glands', 'start');
    s += lead(155, 172, 184, 166, 'ovaries', 'start') + T(186, 177, '(testes in males)', { a: 'start', s: 8.5, c: C.mut });
    return F.svg(272, 196, s, 'where the endocrine glands lie: the pituitary at the base of the brain, the thyroid in the neck with the parathyroids on its back, the thymus in the chest, the pancreas in the abdomen, an adrenal gland on top of each kidney, and the ovaries in the lower abdomen (testes in males)');
  }
  function figPituitary() {
    var s = '';
    s += box(10, 10, 78, 22, 'hypothalamus', '', C.f1, C.navy) + F.line(49, 32, 49, 48, { c: C.navy, w: 2 });
    s += F.rect(14, 48, 70, 40, { r: 10, fill: C.or2, c: C.or, w: 1.4 }) + F.line(49, 50, 49, 70, { c: C.or, w: 1, dash: 1 });
    s += T(32, 60, 'front', { s: 8.5, c: C.or }) + T(66, 60, 'back', { s: 8.5, c: C.or }) + T(49, 79, 'pituitary', { s: 9, b: 1, c: C.or });
    s += T(49, 102, 'master gland', { s: 9, b: 1, c: C.navy });
    s += F.line(104, 10, 104, 82, { c: C.or, w: 1.4 }) + F.line(104, 100, 104, 128, { c: C.or, w: 1.4 });
    s += T(110, 10, 'anterior (front) lobe', { a: 'start', s: 9, b: 1, c: C.or });
    var a = ['GH → growth of the body', 'TSH → thyroid', 'ACTH → adrenal cortex', 'FSH, LH → testes, ovaries', 'prolactin → milk'];
    a.forEach(function (t, k) { s += T(110, 24 + k * 13, t, { a: 'start', s: 8.5 }); });
    s += T(110, 98, 'posterior (back) lobe', { a: 'start', s: 9, b: 1, c: C.or });
    s += T(110, 112, 'ADH → kidneys keep water', { a: 'start', s: 8.5 }) + T(110, 125, 'oxytocin → uterus, milk flow', { a: 'start', s: 8.5 });
    return F.svg(256, 132, s, 'the pituitary, joined to the hypothalamus by a stalk, is the master gland: its anterior lobe makes growth hormone, TSH for the thyroid, ACTH for the adrenal cortex, FSH and LH for the gonads, and prolactin; its posterior lobe releases ADH, which makes the kidneys keep water, and oxytocin');
  }
  function figThyroid() {
    var s = '', k;
    s += F.rect(106, 6, 22, 112, { r: 4, fill: C.f1, c: C.navy, w: 1.2 });
    for (k = 0; k < 9; k++) s += F.line(108, 14 + k * 12, 126, 14 + k * 12, { c: C.f3, w: 1.4 });
    s += F.ell(90, 62, 17, 30, C.vio, C.navy) + F.ell(144, 62, 17, 30, C.vio, C.navy);
    s += F.rect(96, 70, 42, 10, { r: 4, fill: C.vio, c: C.navy, w: 1 });
    [[84, 46], [84, 80], [150, 46], [150, 80]].forEach(function (p) { s += F.circ(p[0], p[1], 4.5, { fill: C.or2, c: C.or, w: 1.2, dash: 1 }); });
    s += lead(78, 60, 66, 40, 'thyroid lobe', 'end') + lead(117, 75, 64, 100, 'isthmus', 'end');
    s += lead(117, 108, 64, 114, 'trachea', 'end') + lead(150, 80, 172, 100, 'parathyroids', 'start') + T(174, 111, '(on the back)', { a: 'start', s: 8.5, c: C.mut });
    s += lead(154, 42, 172, 24, 'thyroxine', 'start') + T(174, 35, 'needs iodine', { a: 'start', s: 8.5, c: C.mut });
    return F.svg(244, 122, s, 'the thyroid gland: two lobes on either side of the trachea joined by an isthmus; it makes iodine-containing thyroxine; four small parathyroid glands lie on its back');
  }
  function figSugar() {
    var s = '';
    s += box(6, 6, 116, 26, 'blood sugar high', '(after a meal)', C.or2, C.or) + box(6, 42, 116, 26, 'beta cells', 'release insulin', C.or2, C.or) + box(6, 78, 116, 26, 'glucose to glycogen', 'in liver and muscle', C.or2, C.or);
    s += box(138, 6, 116, 26, 'blood sugar low', '(between meals)', C.water, C.blue) + box(138, 42, 116, 26, 'alpha cells', 'release glucagon', C.water, C.blue) + box(138, 78, 116, 26, 'glycogen to glucose', 'in the liver', C.water, C.blue);
    s += F.arrow(64, 32, 64, 42, { c: C.or, w: 1.4, h: 4 }) + F.arrow(64, 68, 64, 78, { c: C.or, w: 1.4, h: 4 }) + F.arrow(196, 32, 196, 42, { c: C.blue, w: 1.4, h: 4 }) + F.arrow(196, 68, 196, 78, { c: C.blue, w: 1.4, h: 4 });
    s += box(70, 116, 120, 18, 'normal blood sugar', '', C.ok2, C.ok);
    s += F.arrow(64, 104, 90, 116, { c: C.or, w: 1.4, h: 4 }) + F.arrow(196, 104, 170, 116, { c: C.blue, w: 1.4, h: 4 });
    s += T(40, 126, 'falls', { s: 8.5, c: C.or }) + T(220, 126, 'rises', { s: 8.5, c: C.blue });
    return F.svg(260, 140, s, 'control of blood sugar by the islets of Langerhans: when blood sugar is high, beta cells release insulin and glucose is stored as glycogen in the liver and muscles, so the level falls; when it is low, alpha cells release glucagon and the liver turns glycogen back to glucose, so the level rises');
  }
  function figDisorders() {
    return F.svg(272, 160, F.grid(4, 4, [80, 94, 90], 14.6, [['Hormone', 'Too little', 'Too much'], ['GH, in a child', 'dwarfism', 'gigantism'], ['GH, in an adult', '', 'acromegaly'], ['thyroxine, child', 'cretinism', 'Graves’ disease'], ['thyroxine, adult', 'myxoedema', 'Graves’ disease'], ['iodine in food', 'simple goitre', ''], ['insulin', 'diabetes mellitus', ''], ['ADH', 'diabetes insipidus', ''], ['parathormone', 'tetany', ''], ['adrenal cortex', 'Addison’s disease', 'Cushing’s']], { s: 8.5 }),
      'hormone disorders: growth hormone too little in a child gives dwarfism, too much gives gigantism, and too much in an adult gives acromegaly; too little thyroxine gives cretinism in a child and myxoedema in an adult, too much gives Graves’ disease; lack of iodine gives simple goitre; too little insulin gives diabetes mellitus; too little ADH gives diabetes insipidus; too little parathormone gives tetany; too little adrenal cortex hormone gives Addison’s disease and too much cortisol gives Cushing’s syndrome');
  }
  function figAdrenal() {
    var s = '';
    s += F.path('M30 70 Q24 44 58 42 Q78 42 88 52 Q78 62 82 74 Q92 86 88 98 Q76 112 50 108 Q26 104 30 70 Z', { c: C.navy, w: 1.4, fill: C.f2 });
    s += F.path('M30 46 Q50 6 84 40 Q60 34 30 46 Z', { c: C.or, w: 1.2, fill: C.or2 }) + F.path('M44 40 Q56 22 70 36 Q58 33 44 40 Z', { c: C.or, w: 1, fill: C.or });
    s += lead(40, 36, 100, 14, 'cortex: cortisol, aldosterone', 'start', { s: 8.5 }) + lead(58, 32, 100, 34, 'medulla: adrenaline', 'start', { s: 8.5 });
    s += T(102, 45, 'emergency: fight or flight', { a: 'start', s: 8.5, c: C.bad });
    s += lead(56, 84, 100, 84, 'kidney', 'start', { c: C.mut });
    return F.svg(240, 114, s, 'an adrenal gland sits like a cap on a kidney: its outer cortex makes cortisol and aldosterone, and its inner medulla makes adrenaline, the emergency hormone for fight or flight');
  }
  function figHub() {
    var s = '';
    s += F.line(4, 104, 100, 104, { c: C.f3, w: 1 }) + plantStem(50, 28, [56, 82]) + F.ell(50, 26, 5, 7, C.ok, C.ok);
    s += F.arrow(64, 30, 64, 70, { c: C.or, w: 1.4, h: 5 }) + lead(52, 24, 70, 14, 'made at the tip', 'start', { s: 8.5 });
    s += B(50, 118, 'plants: no glands', { s: 9.5 });
    s += box(132, 18, 50, 20, 'gland', '', C.or2, C.or) + F.line(126, 64, 244, 64, { c: C.bad, w: 3 });
    s += F.arrow(157, 38, 157, 61, { c: C.or, w: 1.4, h: 5 }) + F.arrow(150, 64, 206, 64, { c: C.bad, w: 1, h: 5 });
    s += box(192, 80, 50, 20, 'target', '', C.ok2, C.ok) + F.arrow(217, 66, 217, 80, { c: C.bad, w: 1.4, h: 5 });
    s += T(186, 54, 'blood', { s: 8.5, c: C.bad }) + T(150, 92, 'no duct', { s: 8.5, c: C.mut });
    s += B(182, 118, 'animals: endocrine glands', { s: 9 });
    return F.svg(256, 126, s, 'chemical messengers: in plants hormones are made in growing parts such as the shoot tip and move to other parts; in animals ductless endocrine glands pour hormones into the blood, which carries them to a target organ');
  }

  window.SX = {
    studio: 'tnscience10', id: 'u16',

    tips: {
      title: 'Plant and Animal Hormones',
      tagline: 'Three promoters, two stoppers; one master gland.',
      about: { text: 'Hormones are chemical messengers made in tiny amounts that act away from where they are made. Plants have five groups: <b>auxins, gibberellins, cytokinins</b> (promoters) and <b>abscisic acid, ethylene</b> (inhibitors). Animals make hormones in ductless <b>endocrine glands</b> that pour them into the blood. Most questions match a hormone with its gland, job or disorder.', fig: figHub() },
      example: { text: 'Trace blood sugar after a meal: the level rises, beta cells release insulin, cells take in glucose and the liver and muscles store it as glycogen, so the level falls. Between meals it falls, alpha cells release glucagon, the liver breaks glycogen into glucose, so the level rises. If too little insulin is made, the level stays high: diabetes mellitus.', fig: figSugar() },
      remember: ['Ethylene is the only gaseous plant hormone; it ripens fruit', 'Abscisic acid is the stress hormone: it shuts stomata in drought', 'Insulin is the only hormone that lowers blood sugar', 'Diabetes insipidus comes from too little ADH, not insulin'],
      tips: [
        { icon: 'layers', col: 'ok', title: 'Three promoters, two stoppers', how: 'Sort the five plant hormones before you learn their jobs. Auxin, gibberellin and cytokinin push growth; abscisic acid and ethylene slow it.', fig: figGroups(),
          ex: ['IAA: natural auxin; NAA and 2,4-D: synthetic', 'GA₃: gibberellic acid; kinetin and zeatin: cytokinins'] },
        { icon: 'flask', col: 'or', title: 'Went went with agar', how: 'Darwin covered the coleoptile tip of canary grass and the bending stopped. Went collected the chemical from oat (Avena) tips in agar blocks and named it auxin. A plain block is the control.', fig: figWent(),
          ex: ['A block on the left makes the left grow faster: bends right', 'Avena curvature test: the bending measures the auxin'] },
        { icon: 'bulb', col: 'amber', title: 'Auxin runs to the shade', how: 'With light from one side, auxin moves to the shaded side. The cells there grow longer, so the shoot bends towards the light: phototropism.', fig: figPhoto(),
          ex: ['More auxin on a side: that side grows faster', 'The tip senses the light; the region below bends'] },
        { icon: 'leaf', col: 'ok', title: 'Cut the top, get a bush', how: 'Auxin from the shoot tip holds back the side buds: apical dominance. Pruning removes the tip and the plant branches out. Cytokinin works the other way and pushes the side buds.', fig: figApical(),
          ex: ['Auxins also root cuttings and give seedless fruits', '2,4-D kills broad-leaved weeds, not cereal crops'] },
        { icon: 'plus', col: 'teal', title: 'Gibberellin means giant', how: 'Kurosawa traced the bakanae (foolish seedling) disease of rice to the fungus Gibberella fujikuroi. Gibberellin makes dwarf plants tall, makes rosette plants bolt and breaks seed dormancy.', fig: figGA(),
          ex: ['Bolting: cabbage shoots up before flowering', 'Gibberellin enlarges grapes; ABA works against it'] },
        { icon: 'target', col: 'navy', title: 'Endo is inside, no duct', how: 'Endocrine glands are ductless and pour hormones into the blood. The pea-sized pituitary under the brain controls the thyroid, adrenal cortex and gonads: the master gland.', fig: figPituitary(),
          ex: ['Heterocrine (mixed): pancreas and gonads', 'Oxytocin: uterus contracts at childbirth'] },
        { icon: 'atom', col: 'vio', title: 'C for child, M for mature', how: 'Too little thyroxine in a child gives cretinism, in a mature adult myxoedema. Too much gives Graves’ disease. Lack of iodine gives simple goitre, prevented by iodised salt.', fig: figThyroid(),
          ex: ['Calcitonin lowers blood calcium; parathormone raises it', 'Too little parathormone: tetany'] },
        { icon: 'drop', col: 'or', title: 'Insulin brings sugar in', how: 'Beta cells of the islets of Langerhans make insulin, which lowers blood sugar. Alpha cells make glucagon, which raises it. Adrenaline from the adrenal medulla also raises it in an emergency.', fig: figAdrenal(),
          ex: ['Diabetes mellitus: sugar in urine, thirst, hunger', 'Adrenal cortex: cortisol and aldosterone'] },
        { icon: 'scale', col: 'amber', title: 'Too little, too much', how: 'Learn the disorders as a table with two columns. Growth hormone gives a whole set by age: dwarfism or gigantism in a child, acromegaly in an adult.', fig: figDisorders(),
          ex: ['Dwarfism: short but well proportioned', 'Acromegaly: large hands, feet and jaw'] }
      ],
      types: { title: 'How the unit is asked in the SSLC paper', items: [
        { name: '1 mark (Part I)', note: 'The fruit-ripening hormone, the gland that makes insulin, the cause of dwarfism, the stress hormone' },
        { name: '2 marks (Part II)', note: 'Roles of auxin and gibberellin; effects of too little thyroxine; apical dominance; bolting', fig: figApical() },
        { name: '4 marks (Part III)', note: 'Physiological effects of plant hormones; endocrine glands with their hormones; blood sugar control', fig: figSugar() },
        { name: '7 marks (Part IV)', note: 'Endocrine glands: location, hormones and disorders, or the plant hormones with experiments', fig: figGlands() }
      ] },
      checklist: ['Can you name the five plant hormones and sort them into promoters and inhibitors?', 'Can you describe Went’s experiment and the control?', 'Can you mark the endocrine glands on a body outline?', 'Can you give the hormones of the pituitary and their targets?', 'Can you match each hormone with its disorder for too little and too much?'],
      motto: 'Right hormone, right gland, right disorder.'
    },

    map: {
      title: 'Plant and Animal Hormones',
      theme: 'Chemical messengers in plants and in us',
      big: 'Hormones are made in small amounts in one place and act in another. Plants use five groups of hormones to control growth, dormancy and ripening. Animals use ductless endocrine glands, led by the pituitary, to control growth, metabolism, blood sugar and reproduction; too little or too much causes disorders.',
      hub: { name: 'Hormones', fig: figHub(), f: ['Plants: auxin, gibberellin, cytokinin, ABA, ethylene', 'Animals: endocrine glands, blood, target organ'] },
      nodes: [
        { name: 'Discovery of auxin', fig: figWent(), key: 'Darwin, then Went', note: 'Canary grass tips; oat coleoptiles on agar.' },
        { name: 'Auxins', fig: figApical(), key: 'Cell elongation', note: 'Phototropism, apical dominance, 2,4-D weedicide.' },
        { name: 'Gibberellins and cytokinins', fig: figGA(), key: 'Stem growth, cell division', note: 'Bakanae, bolting; kinetin delays ageing.' },
        { name: 'ABA and ethylene', fig: figGroups(), key: 'The inhibitors', note: 'ABA shuts stomata; ethylene ripens fruit.' },
        { name: 'Pituitary', fig: figPituitary(), key: 'Master gland', note: 'GH, TSH, ACTH, FSH, LH, prolactin; ADH, oxytocin.' },
        { name: 'Thyroid and parathyroid', fig: figThyroid(), key: 'Thyroxine needs iodine', note: 'Cretinism, myxoedema, goitre; tetany.' },
        { name: 'Pancreas', fig: figSugar(), key: 'Insulin and glucagon', note: 'Beta and alpha cells; diabetes mellitus.' },
        { name: 'Adrenal, thymus, gonads', fig: figAdrenal(), key: 'Adrenaline for emergencies', note: 'Thymosin; testosterone, oestrogen, progesterone.' }
      ],
      links: [[0, 1, 'the chemical found was'], [1, 2, 'also promote growth:'], [2, 3, 'opposed by'], [4, 5, 'TSH controls'], [4, 7, 'ACTH, FSH and LH control'], [6, 7, 'adrenaline also raises sugar, like glucagon'], [3, 4, 'compare: no glands in plants']],
      flow: { title: 'How an animal hormone works', steps: ['A stimulus reaches an endocrine gland', 'The gland pours its hormone into the blood', 'The blood carries it all over the body', 'Only the target organ responds', 'Feedback slows the gland when the level is high'] },
      numbers: [['5', 'groups of plant hormones'], ['1', 'gaseous plant hormone: ethylene'], ['2', 'lobes of the pituitary'], ['2', 'lobes of the thyroid, joined by the isthmus'], ['4', 'parathyroid glands'], ['2', 'pancreatic hormones: insulin, glucagon']],
      connect: { before: ['Unit 15: the nervous system, the fast control system', 'Unit 12: stomata and plant growth'], after: ['Unit 17: sex hormones and the menstrual cycle', 'Higher classes: chemical coordination and plant growth regulators'] }
    }
  };
})();
