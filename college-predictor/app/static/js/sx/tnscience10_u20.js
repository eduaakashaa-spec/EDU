/* Science Studio (TN Class 10), Unit 20 Breeding and Biotechnology: Tips and tricks and Infographic
   (drawn by static/js/studio_extras.js with the figure kit static/js/studio_figs.js; shapes in tools/studio_extras/check.js).
   Tamil Nadu State Board Science, Class 10, Unit 20: plant breeding, animal breeding (inbreeding and outbreeding), genetic engineering,
   stem cells, cloning and the uses of biotechnology, with the textbook's named varieties. The triticale chromosome counts are worked from
   the gametes (14 + 7 = 21, doubled to 42), and the bars of the wheat chart are drawn to scale. Every figure is a function, so each place
   that shows it gets a fresh copy. */
(function () {
  var F = window.SX_FIG, C = F.C;
  function n(v) { return Math.round(v * 10) / 10; }
  function T(x, y, t, o) { return F.lab(x, y, t, Object.assign({ s: 11, c: C.navy, b: 1 }, o || {})); }
  function S(x, y, t, o) { return F.lab(x, y, t, Object.assign({ s: 10, c: C.ink, b: 0 }, o || {})); }
  function box(x, y, w, h, lines, o) {
    o = o || {}; var s = F.rect(x, y, w, h, { r: 6, fill: o.fill || '#eef3fd', c: o.c || C.navy, w: 1.1 }), k;
    for (k = 0; k < lines.length; k++) s += S(x + w / 2, y + h / 2 + (k - (lines.length - 1) / 2) * 12, lines[k], { s: o.s || 9.5, b: k === 0 ? 1 : 0, c: k === 0 ? (o.tc || C.navy) : C.ink });
    return s;
  }
  function plant(x, yb, h) {
    var s = F.line(x, yb, x, yb - h, { c: C.ok, w: 2 }), k, nL = Math.max(1, Math.floor(h / 12));
    for (k = 1; k <= nL; k++) { var y = yb - k * h / (nL + 1); s += '<ellipse cx="' + n(x - 5) + '" cy="' + n(y) + '" rx="5" ry="2.6" fill="' + C.ok2 + '" stroke="' + C.ok + '" stroke-width="1"/><ellipse cx="' + n(x + 5) + '" cy="' + n(y - 3) + '" rx="5" ry="2.6" fill="' + C.ok2 + '" stroke="' + C.ok + '" stroke-width="1"/>'; }
    return s + '<ellipse cx="' + n(x) + '" cy="' + n(yb - h - 4) + '" rx="3" ry="5" fill="#fff6d6" stroke="' + C.amber + '" stroke-width="1"/>';
  }
  // a sheep: woolly body, a head of the given colour, four legs
  function sheep(x, y, face) {
    var s = '', k;
    [-9, -4, 5, 10].forEach(function (d) { s += F.line(x + d, y + 6, x + d, y + 15, { c: C.ink, w: 1.6 }); });
    for (k = 0; k < 5; k++) s += '<circle cx="' + n(x - 10 + k * 5) + '" cy="' + n(y - 3 + (k % 2) * 2) + '" r="6" fill="#fff" stroke="' + C.mut + '" stroke-width="1"/>';
    s += '<ellipse cx="' + n(x) + '" cy="' + n(y) + '" rx="13" ry="7" fill="#fff"/>';
    return s + '<ellipse cx="' + n(x + 16) + '" cy="' + n(y - 4) + '" rx="5" ry="4" fill="' + face + '" stroke="' + C.ink + '" stroke-width="1"/>';
  }
  // a plasmid ring at (x, y), radius r; gap: leave a cut; ins: an inserted gene shown in orange
  function plasmid(x, y, r, o) {
    o = o || {}; var s = '';
    if (o.gap) s += F.path('M' + n(x + r * Math.cos(-1.25)) + ' ' + n(y + r * Math.sin(-1.25)) + ' A' + r + ' ' + r + ' 0 1 1 ' + n(x + r * Math.cos(-1.9)) + ' ' + n(y + r * Math.sin(-1.9)), { c: C.vio, w: 3 });
    else s += F.circ(x, y, r, { c: C.vio, w: 3 });
    if (o.ins) s += F.path('M' + n(x + r * Math.cos(-1.9)) + ' ' + n(y + r * Math.sin(-1.9)) + ' A' + r + ' ' + r + ' 0 0 1 ' + n(x + r * Math.cos(-1.25)) + ' ' + n(y + r * Math.sin(-1.25)), { c: C.or, w: 4 });
    return s;
  }
  function bacterium(x, y, w, h, o) {
    o = o || {};
    return F.rect(x - w / 2, y - h / 2, w, h, { r: h / 2, fill: '#e6f4ee', c: C.ok, w: 1.4 }) + F.path('M' + n(x - w / 2 + 8) + ' ' + n(y + 2) + ' q6 -8 12 0 t12 0', { c: C.mut, w: 1 }) + (o.p ? plasmid(x + w / 2 - 10, y - 2, 4.5, { ins: 1 }) + F.circ(x + w / 2 - 10, y - 2, 4.5, { c: C.or, w: 1.6 }) : '');
  }

  // ---- figures
  function figHub() {
    var s = '';
    s += F.rect(4, 4, 116, 74, { r: 8, fill: '#e6f4ee', c: C.ok, w: 1 }) + T(62, 16, 'selection', { s: 10, c: C.ok });
    [[22, 24], [44, 34], [66, 22], [88, 30]].forEach(function (p) { s += plant(p[0], 70, p[1]); });
    s += F.circ(44, 50, 22, { c: C.or, w: 1.4, dash: 1 });
    s += F.rect(126, 4, 116, 74, { r: 8, fill: '#eef3fd', c: C.navy, w: 1 }) + T(184, 16, 'hybridisation', { s: 10 });
    s += plant(150, 70, 30) + T(178, 52, '×') + plant(206, 70, 22) + S(184, 32, 'A × B, then select', { s: 9 });
    s += F.rect(4, 84, 116, 74, { r: 8, fill: '#fff6d6', c: C.amber, w: 1 }) + T(62, 96, 'mutation', { s: 10, c: C.amber });
    s += F.wave(14, 122, 56, 5, { cycles: 3, c: C.vio, w: 1.6 }) + F.arrow(56, 122, 66, 122, { c: C.vio, w: 1.4, h: 5 }) + '<ellipse cx="84" cy="122" rx="12" ry="7" fill="#f3e3c8" stroke="' + C.amber + '" stroke-width="1.2"/>' + S(62, 146, 'gamma rays on seeds', { s: 9 });
    s += F.rect(126, 84, 116, 74, { r: 8, fill: '#e7dcf8', c: C.vio, w: 1 }) + T(184, 96, 'gene transfer', { s: 10, c: C.vio });
    s += plasmid(160, 124, 14, { ins: 1 }) + F.arrow(180, 124, 194, 124, { c: C.mut, w: 1.2, h: 5 }) + bacterium(218, 124, 40, 20, { p: 1 }) + S(184, 148, 'rDNA in a host', { s: 9 });
    return F.svg(246, 162, s, 'four ways to better living things: select the best plants, cross two plants and select, cause mutations with gamma rays, and move a gene into a host with recombinant DNA');
  }
  function figSelect() {
    var H = [18, 30, 22, 34, 16, 32, 24, 30], s = '', k;
    for (k = 0; k < 8; k++) { s += plant(33 + k * 22, 70, H[k]); if (H[k] >= 30) s += F.path('M' + (27 + k * 22) + ' 78 l4 5 l8 -9', { c: C.ok, w: 1.8 }); }
    s += S(110, 96, 'best plants picked, seeds mixed, sown', { s: 9.5, c: C.navy }) + S(110, 110, 'repeated for 7 to 8 generations', { s: 9.5, c: C.mut });
    return F.svg(220, 118, s, 'mass selection: from a mixed field the best plants are picked, their seeds are mixed and sown, and this is repeated for seven or eight generations');
  }
  function figTriti() {
    var s = box(6, 6, 70, 30, ['wheat', '2n = 28'], { fill: '#fff6d6', c: C.amber, tc: C.amber }) + T(96, 21, '×') + box(116, 6, 70, 30, ['rye', '2n = 14'], { fill: '#fff6d6', c: C.amber, tc: C.amber });
    s += F.arrow(41, 37, 41, 50, { c: C.mut, w: 1.2, h: 4 }) + F.arrow(151, 37, 151, 50, { c: C.mut, w: 1.2, h: 4 }) + S(41, 58, 'gamete 14', { s: 9 }) + S(151, 58, 'gamete 7', { s: 9 });
    s += F.arrow(52, 64, 82, 74, { c: C.mut, w: 1.2, h: 4 }) + F.arrow(140, 64, 110, 74, { c: C.mut, w: 1.2, h: 4 });
    s += box(56, 74, 80, 30, ['F₁ hybrid: 21', 'sterile'], { fill: '#fbeaea', c: C.bad, tc: C.bad });
    s += F.arrow(96, 105, 96, 120, { c: C.or, w: 1.6, h: 5 }) + S(140, 112, 'colchicine × 2', { s: 9.5, c: C.or, b: 1 });
    s += box(46, 122, 100, 30, ['Triticale: 2n = 42', 'hexaploid, fertile'], { fill: C.ok2, c: C.ok, tc: C.ok });
    return F.svg(192, 158, s, 'making triticale: wheat with 28 chromosomes crossed with rye with 14 gives gametes of 14 and 7 and a sterile hybrid of 21; colchicine doubles it to 42, the fertile hexaploid triticale');
  }
  function figMut() {
    var s = '', k;
    s += F.rect(6, 30, 30, 40, { r: 4, fill: '#e7dcf8', c: C.vio, w: 1.2 }) + S(21, 80, 'source', { s: 9 });
    for (k = 0; k < 3; k++) s += F.wave(40, 38 + k * 12, 86, 3, { cycles: 3, c: C.vio, w: 1.4 });
    for (k = 0; k < 3; k++) s += '<ellipse cx="100" cy="' + (38 + k * 12) + '" rx="9" ry="5" fill="#f3e3c8" stroke="' + C.amber + '" stroke-width="1.1"/>';
    s += F.arrow(114, 50, 132, 50, { c: C.mut, w: 1.2, h: 5 }) + plant(146, 78, 22) + plant(166, 78, 22) + plant(186, 78, 38) + F.circ(186, 58, 18, { c: C.ok, w: 1.4, dash: 1 });
    s += S(60, 18, 'gamma rays', { s: 9.5, c: C.vio, b: 1 }) + S(150, 96, 'useful mutant selected', { s: 9.5, c: C.ok, b: 1 });
    return F.svg(220, 104, s, 'mutation breeding: seeds are treated with gamma rays, grown, and the rare useful mutant plant is selected, as for Sharbati Sonora wheat');
  }
  function figVar() {
    return F.svg(252, 124, F.grid(4, 4, [92, 152], 19, [['Variety', 'Bred for'], ['Himgiri wheat', 'rust and hill bunt resistance'], ['Pusa Komal cowpea', 'bacterial blight resistance'], ['Pusa Gaurav', 'aphid resistance (brassica)'], ['Atlas 66 wheat', 'more protein'], ['Protina, Shakti', 'lysine-rich maize']], { s: 9.5 }),
      'textbook varieties and what they were bred for: Himgiri wheat against rust and hill bunt, Pusa Komal cowpea against bacterial blight, Pusa Gaurav against aphids, Atlas 66 wheat for protein, Protina and Shakti maize for lysine');
  }
  function figAnimals() {
    var s = T(8, 12, 'Outbreeding: unrelated parents', { a: 'start', s: 10.5 });
    s += box(6, 22, 66, 26, ['male donkey'], { s: 9 }) + T(80, 35, '×') + box(88, 22, 66, 26, ['female horse'], { s: 9 }) + F.arrow(156, 35, 168, 35, { c: C.or, w: 1.4, h: 5 }) + box(170, 22, 74, 26, ['mule', 'strong, sterile'], { fill: C.ok2, c: C.ok, tc: C.ok, s: 9 });
    s += box(6, 58, 66, 26, ['Brown Swiss'], { s: 9 }) + T(80, 71, '×') + box(88, 58, 66, 26, ['Sahiwal'], { s: 9 }) + F.arrow(156, 71, 168, 71, { c: C.or, w: 1.4, h: 5 }) + box(170, 58, 74, 26, ['Karan Swiss', '2 to 3 × milk'], { fill: C.ok2, c: C.ok, tc: C.ok, s: 9 });
    s += T(8, 100, 'Inbreeding: related animals', { a: 'start', s: 10.5, c: C.amber }) + S(8, 113, 'mated for 4 to 6 generations', { a: 'start', s: 9.5 }) + S(8, 125, 'too much: inbreeding depression', { a: 'start', s: 9.5 });
    return F.svg(250, 132, s, 'animal breeding: outbreeding of unrelated parents gives the mule from a male donkey and a female horse, and Karan Swiss cattle from Brown Swiss and Sahiwal; inbreeding mates related animals for four to six generations');
  }
  function figRDNA() {
    var s = '';
    // donor DNA with the gene, cut at both ends
    s += F.line(6, 40, 70, 40, { c: C.navy, w: 3 }) + F.line(28, 40, 50, 40, { c: C.or, w: 4 }) + F.line(26, 32, 26, 48, { c: C.bad, w: 1.4, dash: 1 }) + F.line(52, 32, 52, 48, { c: C.bad, w: 1.4, dash: 1 });
    s += S(38, 24, 'gene', { s: 9.5, c: C.or, b: 1 }) + S(38, 60, 'donor DNA', { s: 9 });
    s += F.arrow(76, 40, 88, 40, { c: C.mut, w: 1.2, h: 4 });
    s += plasmid(110, 40, 16, { gap: 1 }) + S(110, 70, 'plasmid cut', { s: 9 }) + S(110, 82, 'by the same enzyme', { s: 9, c: C.mut });
    s += F.arrow(132, 40, 148, 40, { c: C.mut, w: 1.2, h: 4 });
    s += plasmid(172, 40, 16, { ins: 1 }) + S(180, 70, 'ligase seals:', { s: 9 }) + S(196, 82, 'recombinant DNA', { s: 9, b: 1, c: C.vio });
    s += F.arrow(194, 40, 210, 40, { c: C.mut, w: 1.2, h: 4 });
    s += bacterium(252, 28, 40, 18, { p: 1 }) + bacterium(252, 52, 40, 18, { p: 1 }) + S(258, 70, 'multiplies', { s: 9 });
    s += S(145, 102, 'scissors: restriction enzyme; glue: ligase', { s: 9.5, c: C.navy });
    return F.svg(290, 110, s, 'making recombinant DNA: a restriction enzyme cuts the gene out of donor DNA and opens a plasmid; ligase seals the gene into the plasmid; the recombinant plasmid goes into a bacterium, which multiplies');
  }
  function figStem() {
    var s = '<circle cx="50" cy="56" r="18" fill="#e7dcf8" stroke="' + C.vio + '" stroke-width="1.6"/>' + F.dot(50, 56, C.vio, 5) + S(50, 86, 'stem cell', { b: 1, c: C.vio });
    s += F.path('M38 40 C28 14 72 14 62 40', { c: C.vio, w: 1.4 }) + '<path d="M62 40 l-6 -3 l4 -5 z" fill="' + C.vio + '"/>' + S(50, 10, 'self-renewal', { s: 9.5, c: C.vio });
    s += F.arrow(72, 48, 118, 24, { c: C.or, w: 1.4, h: 5 }) + F.arrow(72, 56, 118, 58, { c: C.or, w: 1.4, h: 5 }) + F.arrow(72, 64, 118, 92, { c: C.or, w: 1.4, h: 5 });
    s += F.circ(132, 24, 7, { fill: '#eef3fd', c: C.navy, w: 1.2 }) + F.path('M139 24 L172 24 M125 24 l-10 -8 M125 24 l-10 8 M172 24 l6 -5 M172 24 l6 5', { c: C.navy, w: 1.2 }) + S(196, 12, 'nerve cell', { s: 9 });
    s += '<ellipse cx="150" cy="58" rx="24" ry="6" fill="#fbeaea" stroke="' + C.bad + '" stroke-width="1.2"/>' + F.dot(150, 58, C.bad, 2) + S(196, 58, 'muscle cell', { s: 9, a: 'start' });
    s += '<ellipse cx="136" cy="92" rx="10" ry="7" fill="#fbeaea" stroke="' + C.bad + '" stroke-width="1.2"/><ellipse cx="160" cy="94" rx="10" ry="7" fill="#fbeaea" stroke="' + C.bad + '" stroke-width="1.2"/>' + S(178, 94, 'blood cells', { s: 9, a: 'start' });
    return F.svg(254, 108, s, 'a stem cell renews itself and can differentiate into special cells such as nerve, muscle and blood cells');
  }
  function figDolly() {
    var s = sheep(24, 26, '#fff') + S(28, 52, 'body cell', { s: 9 }) + sheep(24, 84, C.ink) + S(42, 110, 'egg, nucleus out', { s: 9 });
    s += F.arrow(52, 34, 82, 52, { c: C.mut, w: 1.2, h: 4 }) + F.arrow(52, 84, 82, 66, { c: C.mut, w: 1.2, h: 4 });
    s += '<circle cx="100" cy="59" r="13" fill="#fff6d6" stroke="' + C.amber + '" stroke-width="1.3"/>' + F.dot(100, 59, C.navy, 4) + F.path('M94 36 l-4 8 h6 l-4 8', { c: C.or, w: 1.6 }) + S(108, 28, 'electric pulse', { s: 9, c: C.or });
    s += F.arrow(116, 59, 132, 59, { c: C.mut, w: 1.2, h: 4 }) + '<circle cx="144" cy="59" r="9" fill="#fff6d6" stroke="' + C.amber + '" stroke-width="1.2"/>' + F.dot(141, 57, C.amber, 2.2) + F.dot(147, 57, C.amber, 2.2) + F.dot(144, 62, C.amber, 2.2) + S(144, 80, 'embryo', { s: 9 });
    s += F.arrow(156, 59, 168, 59, { c: C.mut, w: 1.2, h: 4 }) + sheep(188, 54, C.ink) + S(194, 80, 'surrogate', { s: 9 });
    s += F.arrow(196, 86, 196, 98, { c: C.mut, w: 1.2, h: 4 }) + sheep(196, 106, '#fff') + S(150, 112, 'Dolly', { b: 1, c: C.navy });
    return F.svg(230, 128, s, 'cloning Dolly by somatic cell nuclear transfer: the nucleus of a body cell from one sheep is fused by an electric pulse with an egg whose nucleus was removed; the embryo grows in a surrogate mother and the lamb is a copy of the sheep that gave the nucleus');
  }
  function figFinger() {
    var L = [['mother', [18, 34, 52, 70, 88]], ['child', [18, 26, 52, 58, 88, 94]], ['man 1', [26, 40, 58, 76, 94]], ['man 2', [30, 46, 64, 82, 98]]], s = '';
    L.forEach(function (l, i) { var x = 26 + i * 52; s += F.rect(x - 18, 10, 36, 96, { r: 3, fill: '#f4f6fb', c: C.f3, w: 1 }) + S(x, 116, l[0], { s: 9.5, b: 1, c: i === 1 ? C.or : C.navy }); l[1].forEach(function (y) { s += F.rect(x - 13, y + 2, 26, 4, { fill: i === 1 ? C.or : C.navy, c: 'none', w: 0 }); }); });
    return F.svg(210, 124, s, 'a DNA fingerprint: every band of the child matches a band of the mother or of man 1, so man 1 is the father; man 2 shares none of the child’s other bands');
  }
  function figGreen() {
    var s = S(118, 9, 'Wheat production in India (million tonnes)', { b: 1, s: 9.5, c: C.navy }) + F.line(40, 108, 200, 108, { c: C.mut, w: 1.2 }) + F.line(40, 108, 40, 24, { c: C.mut, w: 1.2 }), k;
    for (k = 0; k <= 80; k += 20) s += S(32, 108 - k, String(k), { s: 9, a: 'end', c: C.mut });
    s += F.rect(66, 108 - 12, 40, 12, { fill: C.f2, c: C.navy, w: 1.1 }) + F.rect(134, 108 - 70, 40, 70, { fill: C.ok2, c: C.ok, w: 1.2 });
    s += S(86, 88, '12', { b: 1, c: C.navy }) + S(154, 30, '70', { b: 1, c: C.ok }) + S(86, 120, '1960s', { s: 9.5 }) + S(154, 120, '2000s', { s: 9.5 });
    return F.svg(236, 128, s, 'bar chart of wheat production in India, in million tonnes, drawn to scale: about 12 in the 1960s and about 70 in the 2000s, after the green revolution');
  }

  window.SX = {
    studio: 'tnscience10', id: 'u20',

    tips: {
      title: 'Breeding and Biotechnology',
      tagline: 'Every method in one line with its named example: the variety name is often the 1 mark.',
      about: { text: '<b>Plant breeding</b> changes the heredity of crops by introduction, selection, hybridisation, polyploidy and mutation breeding. <b>Animal breeding</b> uses inbreeding and outbreeding. <b>Biotechnology</b> moves genes with recombinant DNA, uses <b>stem cells</b>, makes <b>clones</b> such as Dolly, and gives medicines, transgenic crops and DNA fingerprinting.', fig: figHub() },
      example: { text: 'Triticale, the first man-made cereal: wheat ($2n = 28$) × rye ($2n = 14$). Gametes carry $14$ and $7$, so the F₁ has $14 + 7 = 21$ chromosomes and is sterile. Colchicine doubles it: $2 \\times 21 = 42$, a fertile hexaploid.', fig: figTriti() },
      remember: ['Restriction enzyme cuts (molecular scissors); ligase joins (molecular glue); plasmid carries (vector)', 'Colchicine doubles the chromosome number; gamma rays gave Sharbati Sonora from Sonora 64', 'Stem cells: self-renewal and differentiation. Embryonic from the inner cell mass of the blastocyst', 'Dolly: Ian Wilmut, Roslin Institute, Scotland, 1996, by somatic cell nuclear transfer'],
      tips: [
        { icon: 'search', col: 'navy', title: 'Say what each method changes', how: 'Introduction moves a plant to a new place. Selection picks the best. Hybridisation joins two parents. Mutation makes a new gene. Polyploidy adds whole sets.', fig: figSelect(),
          ex: ['Introduction: Phaseolus mungo brought from China, tested first in plant quarantine', 'Mass selection: groundnut TMV-2 and AK-10; pure line selection gives a very uniform variety'] },
        { icon: 'sigma', col: 'or', title: 'Chromosome sums for polyploids', how: 'A gamete carries half the number. The hybrid adds the two gametes. Colchicine doubles the hybrid, which makes it fertile.', fig: figTriti(),
          ex: ['Wheat $28 \\to$ gamete $14$; rye $14 \\to$ gamete $7$; hybrid $14 + 7 = 21$', 'Doubled: $42$, triticale (6n). Triploids (3n): seedless watermelon, banana, TV-29 tea'] },
        { icon: 'bolt', col: 'vio', title: 'Mutagen, then select', how: 'Treat seeds with a physical mutagen (X-rays, gamma rays, UV rays) or a chemical one (mustard gas, nitrous acid), grow them, and keep the rare useful mutant.', fig: figMut(),
          ex: ['Sharbati Sonora wheat: from Sonora 64 with gamma rays', 'Atomita 2 rice: salt tolerant and pest resistant'] },
        { icon: 'check', col: 'ok', title: 'Match the variety to its purpose', how: 'Learn each named variety with the one thing it was bred for. The question usually gives one and asks the other.', fig: figVar(),
          ex: ['Disease: Himgiri wheat (rust, hill bunt). Pest: Pusa Sawani lady’s finger (shoot and fruit borer)', 'Biofortification: Atlas 66 wheat (protein); Protina, Shakti, Rathna maize (lysine); iron-fortified rice'] },
        { icon: 'split', col: 'amber', title: 'Inbreeding or outbreeding?', how: 'Related animals of one breed: inbreeding. Unrelated animals: outbreeding, which gives hybrid vigour (heterosis).', fig: figAnimals(),
          ex: ['Mule: male donkey × female horse; strong but sterile', 'Karan Swiss: Brown Swiss × Sahiwal; 2 to 3 times the milk of local cows'] },
        { icon: 'loop', col: 'teal', title: 'Recombinant DNA in five steps', how: 'Cut the gene out, put it in a plasmid, move the plasmid into a host bacterium, let the host multiply, and let the gene make its product.', fig: figRDNA(),
          ex: ['Same restriction enzyme for the gene and the plasmid, so the cut ends match', 'Products: insulin, growth hormone, clotting factors, hepatitis B and rabies vaccines'] },
        { icon: 'leaf', col: 'ok', title: 'Stem cells: two kinds, two powers', how: 'They renew themselves and turn into special cells. Embryonic stem cells can become any cell; adult stem cells form a few related kinds.', fig: figStem(),
          ex: ['Adult stem cells: bone marrow, umbilical cord, amniotic fluid', 'Therapy: nerve stem cells to replace neurons lost in Parkinson’s and Alzheimer’s disease'] },
        { icon: 'swap', col: 'or', title: 'A clone copies the nucleus donor', how: 'In somatic cell nuclear transfer the egg gives only the cytoplasm. The lamb is a copy of the sheep that gave the body cell nucleus, not of the egg donor or the surrogate.', fig: figDolly(),
          ex: ['Dolly: Ian Wilmut and colleagues, Roslin Institute, Scotland, July 1996', 'She lived 6.5 years and died in 2003 of a lung disease'] },
        { icon: 'target', col: 'navy', title: 'Read a DNA fingerprint by bands', how: 'Every band of a child comes from the mother or the father. Mark the bands shared with the mother, and the rest must match the father.', fig: figFinger(),
          ex: ['Developed by Alec Jeffreys; uses repeated sequences (VNTRs) in satellite DNA', 'Used in crime cases, disputes about parents and studies of genetic diversity'] }
      ],
      types: { title: 'How the unit is asked in the SSLC paper', items: [
        { name: '1 mark (Part I)', note: 'Colchicine, Sharbati Sonora, Himgiri, Atlas 66, molecular scissors, Dolly’s year, Alec Jeffreys' },
        { name: '2 marks (Part II)', note: 'Define biofortification, heterosis, plasmid or stem cell; inbreeding against outbreeding' },
        { name: '4 marks (Part III)', note: 'Triticale, mutation breeding, green revolution, types of stem cells, uses of biotechnology', fig: figStem() },
        { name: '7 marks (Part IV)', note: 'Steps of gene cloning with recombinant DNA; methods of plant breeding; cloning of Dolly', fig: figRDNA() }
      ] },
      checklist: ['Can you list the five methods of plant breeding with one example each?', 'Can you work the chromosome numbers for triticale?', 'Can you name the disease-resistant and biofortified varieties of the textbook?', 'Can you explain inbreeding, outbreeding and heterosis with examples?', 'Can you draw the steps of recombinant DNA with the tools named?', 'Can you explain stem cells, cloning of Dolly and DNA fingerprinting?'],
      motto: 'Method, example, purpose: three words for every answer.'
    },

    map: {
      title: 'Breeding and Biotechnology',
      theme: 'Choosing and changing genes for better life',
      big: 'Breeders first chose and crossed the best plants and animals; then they made new genes with mutagens and new chromosome sets with colchicine. Biotechnology now moves a single gene from one organism to another, copies whole animals and uses stem cells and DNA to treat and identify people.',
      hub: { name: 'Better crops, animals and medicines', fig: figHub(), f: ['Hybridisation: cross, then select', 'Colchicine doubles chromosomes: triticale $2n = 42$', 'Restriction enzyme + ligase + plasmid = recombinant DNA'] },
      nodes: [
        { name: 'Introduction and selection', fig: figSelect(), key: 'Mass, pure line and clonal selection', note: 'Groundnut TMV-2 and AK-10 by mass selection.' },
        { name: 'Hybridisation and polyploidy', fig: figTriti(), key: 'Triticale: wheat × rye, doubled by colchicine', note: 'Triploids: seedless watermelon, banana, TV-29 tea.' },
        { name: 'Mutation breeding', fig: figMut(), key: 'Sharbati Sonora from Sonora 64 (gamma rays)', note: 'Mutagens: X-rays, gamma rays, UV rays, mustard gas.' },
        { name: 'Better varieties and the green revolution', fig: figGreen(), key: 'Himgiri wheat, Atlas 66 wheat, IR-8 rice (1966)', note: 'Norman Borlaug; M. S. Swaminathan in India.' },
        { name: 'Animal breeding', fig: figAnimals(), key: 'Inbreeding and outbreeding; heterosis', note: 'Mule, Karan Swiss cattle.' },
        { name: 'Genetic engineering', fig: figRDNA(), key: 'Recombinant DNA: cut, insert, transfer, multiply, express', note: 'Insulin, vaccines, growth hormone.' },
        { name: 'Stem cells and cloning', fig: figDolly(), key: 'Dolly, 1996: somatic cell nuclear transfer', note: 'Embryonic and adult stem cells.' },
        { name: 'Uses of biotechnology', fig: figFinger(), key: 'Gene therapy, GM crops, DNA fingerprinting', note: 'Golden rice (beta-carotene); Bt gene against insects.' }
      ],
      links: [[0, 1, 'the selected parents are crossed in'], [1, 3, 'cross and select gives'], [2, 3, 'new mutants add to'], [0, 4, 'the same choosing in animals is'], [5, 7, 'makes possible'], [5, 6, 'copying genes leads to copying cells and animals']],
      flow: { title: 'Steps of gene cloning', steps: ['Cut the desired gene out with a restriction enzyme', 'Join it into a plasmid with ligase: recombinant DNA', 'Transfer the plasmid into a host bacterium', 'Select and multiply the host to form a clone', 'The gene makes its product: a hormone, enzyme or vaccine'] },
      numbers: [['42', 'chromosomes in triticale (6n)'], ['7 to 8', 'generations of mass selection'], ['4 to 6', 'generations of inbreeding'], ['1966', 'IR-8, miracle rice, introduced'], ['1996', 'Dolly the sheep cloned'], ['1990', 'first gene therapy']],
      connect: { before: ['Unit 18: genes, DNA and mutation', 'Unit 17: pollination and fertilisation'], after: ['Unit 21: vaccines and treating disease', 'Higher classes: biotechnology and its applications'] }
    }
  };
})();
