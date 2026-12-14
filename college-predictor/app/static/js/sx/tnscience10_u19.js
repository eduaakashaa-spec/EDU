/* Science Studio (TN Class 10), Unit 19 Origin and Evolution of Life: Tips and tricks and Infographic
   (drawn by static/js/studio_extras.js with the figure kit static/js/studio_figs.js; shapes in tools/studio_extras/check.js).
   Tamil Nadu State Board Science, Class 10, Unit 19. The textbook names carbon dating (W. F. Libby) but gives no half-life, so the
   half-life sums are marked (enrichment). The decay curve is plotted from N = (1/2)^(t/5730). Every figure is a function, so each place
   that shows it gets a fresh copy. */
(function () {
  var F = window.SX_FIG, C = F.C;
  function n(v) { return Math.round(v * 10) / 10; }
  function T(x, y, t, o) { return F.lab(x, y, t, Object.assign({ s: 11, c: C.navy, b: 1 }, o || {})); }
  function S(x, y, t, o) { return F.lab(x, y, t, Object.assign({ s: 10, c: C.ink, b: 0 }, o || {})); }
  var SKIN = '#ffe9d6';
  // a forelimb hanging down from the shoulder at (x, y): humerus, radius and ulna, wrist bones and five digits
  function limb(x, y, o) {
    var s = '', ye = y + o.h, yw = ye + o.f, k, pts = [];
    for (k = 0; k < 5; k++) { var a = (90 - o.sp / 2 + o.sp * k / 4) * Math.PI / 180; pts.push([x + o.d * Math.cos(a), yw + 5 + o.d * Math.sin(a)]); }
    if (o.web) s += F.poly([[x - 3, yw]].concat(pts).concat([[x + o.web, y + 4]]), { fill: '#e7dcf8', c: C.vio, w: 1 });
    if (o.pad) s += F.poly([[x - 7, yw - 4]].concat([pts[0], [x, yw + 5 + o.d + 6], pts[4]]).concat([[x + 7, yw - 4]]), { fill: '#eef3fd', c: C.mut, w: 1 });
    s += F.line(x, y, x, ye, { c: C.blue, w: 5 }) + F.line(x - 2.5, ye + 2, x - 2.5, yw, { c: C.or, w: 2.4 }) + F.line(x + 2.5, ye + 2, x + 2.5, yw, { c: C.or, w: 2.4 });
    pts.forEach(function (p) { s += F.line(x, yw + 5, p[0], p[1], { c: C.ok, w: 2 }); });
    return s + F.dot(x - 3, yw + 3, C.ok, 2.2) + F.dot(x + 3, yw + 3, C.ok, 2.2) + F.dot(x, ye + 1, C.navy, 3);
  }
  // a giraffe standing on y = yb with a neck nk px long
  function giraffe(x, yb, nk, col) {
    var by = yb - 24, s = '';
    [-10, -5, 6, 11].forEach(function (d) { s += F.line(x + d, by + 5, x + d, yb, { c: C.amber, w: 2 }); });
    s += '<ellipse cx="' + n(x) + '" cy="' + n(by) + '" rx="15" ry="7" fill="' + (col || SKIN) + '" stroke="' + C.amber + '" stroke-width="1.3"/>';
    var hx = x + 12 + nk * 0.28, hy = by - 4 - nk;
    s += F.line(x + 11, by - 3, hx, hy, { c: C.amber, w: 4 }) + '<ellipse cx="' + n(hx + 4) + '" cy="' + n(hy) + '" rx="6" ry="3.4" fill="' + (col || SKIN) + '" stroke="' + C.amber + '" stroke-width="1.2"/>';
    return s;
  }
  // an early embryo: a curled body with gill slits near the head and a tail
  function embryo(x, y) {
    return F.path('M' + n(x + 6) + ' ' + n(y - 22) + ' C' + n(x + 26) + ' ' + n(y - 20) + ' ' + n(x + 24) + ' ' + n(y + 14) + ' ' + n(x + 4) + ' ' + n(y + 18) + ' C' + n(x - 8) + ' ' + n(y + 20) + ' ' + n(x - 12) + ' ' + n(y + 10) + ' ' + n(x - 6) + ' ' + n(y + 6), { c: C.navy, w: 7 }) +
      F.path('M' + n(x + 6) + ' ' + n(y - 22) + ' C' + n(x + 26) + ' ' + n(y - 20) + ' ' + n(x + 24) + ' ' + n(y + 14) + ' ' + n(x + 4) + ' ' + n(y + 18) + ' C' + n(x - 8) + ' ' + n(y + 20) + ' ' + n(x - 12) + ' ' + n(y + 10) + ' ' + n(x - 6) + ' ' + n(y + 6), { c: SKIN, w: 5 }) +
      '<circle cx="' + n(x + 2) + '" cy="' + n(y - 20) + '" r="8" fill="' + SKIN + '" stroke="' + C.navy + '" stroke-width="1.3"/>' + F.dot(x, y - 22, C.navy, 1.4) +
      F.line(x + 12, y - 14, x + 16, y - 12, { c: C.bad, w: 1.3 }) + F.line(x + 13, y - 9, x + 17, y - 7, { c: C.bad, w: 1.3 }) + F.line(x + 14, y - 4, x + 18, y - 2, { c: C.bad, w: 1.3 });
  }

  // ---- figures
  function figLimbs() {
    var s = F.rect(8, 6, 9, 9, { fill: C.blue, c: 'none' }) + S(20, 11, 'humerus', { a: 'start', s: 9 }) + F.rect(70, 6, 9, 9, { fill: C.or, c: 'none' }) + S(82, 11, 'radius, ulna', { a: 'start', s: 9 }) +
      F.rect(150, 6, 9, 9, { fill: C.ok, c: 'none' }) + S(162, 11, 'hand bones', { a: 'start', s: 9 });
    s += limb(34, 28, { h: 34, f: 28, d: 20, sp: 40 }) + limb(94, 28, { h: 26, f: 30, d: 10, sp: 26 }) + limb(154, 28, { h: 14, f: 12, d: 28, sp: 22, pad: 1 }) + limb(212, 28, { h: 24, f: 32, d: 40, sp: 84, web: -14 });
    [[34, 'human', 'grasping'], [94, 'cat', 'walking'], [154, 'whale', 'swimming'], [212, 'bat', 'flying']].forEach(function (d) { s += S(d[0], 142, d[1], { b: 1, c: C.navy }) + S(d[0], 154, d[2], { s: 9.5, c: C.mut }); });
    return F.svg(244, 162, s, 'homologous organs: the forelimbs of human, cat, whale and bat have the same bones, humerus, radius and ulna and hand bones, but do different jobs: grasping, walking, swimming and flying');
  }
  function figAnalog() {
    var s = F.line(16, 34, 92, 30, { c: C.blue, w: 3 }), k;
    for (k = 0; k < 9; k++) { var x = 20 + k * 9; s += F.path('M' + x + ' ' + (33 - k * 0.4) + ' Q' + (x + 2) + ' ' + (60 + k * 2.2) + ' ' + (x + 10) + ' ' + (66 + k * 2), { c: C.navy, w: 1.4, fill: '#eef3fd' }); }
    s += S(56, 98, 'bird wing', { b: 1, c: C.navy }) + S(56, 111, 'bones and feathers', { s: 9.5, c: C.mut });
    s += '<ellipse cx="160" cy="52" rx="48" ry="15" fill="#e7dcf8" stroke="' + C.vio + '" stroke-width="1.3" transform="rotate(-12 160 52)"/>';
    s += F.path('M114 62 Q150 50 204 40 M118 64 Q150 58 196 56 M134 58 L146 46 M160 52 L170 42', { c: C.vio, w: 0.9 }) + S(160, 98, 'insect wing', { b: 1, c: C.navy }) + S(160, 111, 'thin membrane', { s: 9.5, c: C.mut });
    return F.svg(220, 120, s + T(110, 10, 'same job: flying', { s: 10, c: C.or }), 'analogous organs: a bird wing made of bones and feathers and an insect wing made of a thin membrane both help in flying but have different structure and origin');
  }
  function figVest() {
    return F.svg(260, 90, F.grid(6, 6, [116, 132], 19, [['Vestigial in man', 'Still used in'], ['vermiform appendix', 'herbivores (cellulose)'], ['nictitating membrane', 'frogs and birds (eyelid)'], ['coccyx (tail bone)', 'monkeys (tail)']], { s: 9.5 }),
      'vestigial organs in man such as the appendix, the nictitating membrane, and the coccyx are still working organs in related animals');
  }
  function figEmbryo() {
    var s = '';
    [[40, 'fish'], [110, 'chick'], [180, 'human']].forEach(function (d) { s += embryo(d[0], 46) + S(d[0] + 4, 80, d[1], { b: 1, c: C.navy }); });
    return F.svg(220, 110, s + S(110, 98, 'early embryos alike: gill slits and a tail', { s: 9.5, c: C.bad }), 'early embryos of a fish, a chick and a human look alike, each with gill slits behind the head and a tail');
  }
  function figArchaeo() {
    var s = '', k;
    // tail: a line of bony vertebrae with a feather on each side
    for (k = 0; k < 8; k++) { var x = 112 + k * 12; s += F.path('M' + x + ' 72 l8 -9 M' + x + ' 72 l8 9', { c: C.navy, w: 1.1 }) + F.dot(x, 72, C.amber, 2.6); }
    s += '<ellipse cx="88" cy="70" rx="26" ry="15" fill="#eef3fd" stroke="' + C.navy + '" stroke-width="1.4"/>';
    s += F.path('M76 62 L52 26 L104 50 Z', { c: C.navy, w: 1.3, fill: '#dde7fb' }) + F.path('M62 40 l-5 -4 M58 34 l-5 -3', { c: C.bad, w: 1.6 });
    s += '<circle cx="52" cy="62" r="10" fill="#eef3fd" stroke="' + C.navy + '" stroke-width="1.4"/>' + F.path('M43 60 L24 66 L43 67 Z', { c: C.navy, w: 1.2, fill: '#fff' });
    s += F.path('M28 66 l2 3 l2 -3 M33 66 l2 3 l2 -3 M38 67 l2 3 l2 -3', { c: C.bad, w: 1 });
    s += F.line(82, 84, 78, 102, { c: C.amber, w: 2 }) + F.line(94, 84, 98, 102, { c: C.amber, w: 2 });
    s += S(18, 86, 'teeth', { a: 'start', c: C.or, b: 1 }) + S(14, 34, 'claws', { a: 'start', c: C.or, b: 1 }) + S(196, 92, 'long bony tail', { c: C.or, b: 1 }) + S(140, 34, 'feathers, wings', { c: C.navy, b: 1 });
    s += S(120, 116, 'orange: reptile features, blue: bird features', { s: 9.5, c: C.mut });
    return F.svg(240, 124, s, 'Archaeopteryx, the connecting link between reptiles and birds: feathers and wings like a bird, but teeth, claws on the wings and a long bony tail like a reptile');
  }
  function figGiraffes() {
    var s = T(10, 12, 'Lamarck', { a: 'start' }) + T(10, 96, 'Darwin', { a: 'start' });
    s += giraffe(40, 80, 14) + F.arrow(70, 62, 92, 62, { c: C.or, w: 1.4, h: 5 }) + giraffe(118, 80, 24) + F.arrow(148, 62, 170, 62, { c: C.or, w: 1.4, h: 5 }) + giraffe(196, 80, 34);
    s += S(120, 12, 'stretch, pass on', { s: 9.5, c: C.or });
    s += giraffe(30, 164, 14) + giraffe(76, 164, 24) + giraffe(122, 164, 34) + F.arrow(150, 140, 172, 140, { c: C.ok, w: 1.4, h: 5 }) + giraffe(206, 164, 34);
    s += F.path('M22 108 l12 12 M34 108 l-12 12', { c: C.bad, w: 2 }) + F.path('M124 116 l4 5 l9 -10', { c: C.ok, w: 2 }) + S(150, 92, 'long necks survived', { s: 9.5, c: C.ok });
    return F.svg(240, 172, s, 'the giraffe neck two ways: Lamarck says necks grew by stretching and the gain was passed on; Darwin says necks already varied and the long-necked giraffes survived and bred');
  }
  function figStrata() {
    var L = [['#f3ead8', 'younger'], ['#f3e3c8', ''], ['#f6d9b4', 'older']], s = '', k;
    L.forEach(function (l, i) { s += F.rect(10, 12 + i * 34, 150, 34, { fill: l[0], c: C.mut, w: 1 }); });
    // a mammal skull, a fish skeleton, a shell: complex at the top, simple at the bottom
    s += '<ellipse cx="60" cy="29" rx="16" ry="9" fill="#fff" stroke="' + C.navy + '" stroke-width="1.2"/>' + F.circ(54, 27, 3, { c: C.navy, w: 1 }) + F.path('M74 32 l10 2', { c: C.navy, w: 1.4 });
    s += F.line(40, 63, 92, 63, { c: C.navy, w: 1.6 }); for (k = 0; k < 6; k++) s += F.line(48 + k * 7, 57, 48 + k * 7, 69, { c: C.navy, w: 1 });
    s += F.path('M92 63 l8 -6 v12 z', { c: C.navy, w: 1.2, fill: '#fff' }) + F.circ(42, 63, 4, { c: C.navy, w: 1.1, fill: '#fff' });
    s += F.path('M60 98 a8 8 0 1 1 -1 -1 M60 98 a4 4 0 1 1 -1 -1', { c: C.navy, w: 1.2 });
    s += S(124, 29, 'mammal', { s: 9.5 }) + S(124, 63, 'fish', { s: 9.5 }) + S(124, 97, 'shell', { s: 9.5 });
    s += F.arrow(178, 18, 178, 104, { c: C.or, w: 1.4, h: 6 }) + S(198, 30, 'younger', { s: 9.5, c: C.mut }) + S(198, 96, 'older', { s: 9.5, c: C.or, b: 1 });
    return F.svg(222, 124, s + S(85, 118, 'simple forms lie in deeper rock', { s: 9.5, c: C.navy }), 'rock layers: fossils of simple organisms such as shells lie in the older, deeper layers and fossils of complex animals in the younger layers above');
  }
  function figDecay() {
    var bx = 38, by = 12, bw = 172, bh = 84, s = '', k, tmax = 4 * 5730;
    function X(t) { return bx + t / tmax * bw; } function Y(v) { return by + bh * (1 - v); }
    s += F.line(bx, by + bh, bx + bw + 6, by + bh, { c: C.mut, w: 1.2 }) + F.line(bx, by + bh, bx, by - 4, { c: C.mut, w: 1.2 });
    for (k = 1; k <= 3; k++) { var t = 5730 * k, v = Math.pow(0.5, k); s += F.line(X(t), Y(v), X(t), by + bh, { c: C.f3, w: 1, dash: 1 }) + F.line(bx, Y(v), X(t), Y(v), { c: C.f3, w: 1, dash: 1 }) + F.dot(X(t), Y(v), C.navy, 2.6); }
    s += F.plot(function (t) { return Math.pow(0.5, t / 5730); }, { x: [0, tmax], y: [0, 1], bx: bx, by: by, bw: bw, bh: bh, c: C.or });
    s += S(bx - 8, Y(1), '1', { s: 9.5 }) + S(bx - 8, Y(0.5), '½', { s: 9.5 }) + S(bx - 8, Y(0.25), '¼', { s: 9.5 }) + S(bx - 8, Y(0.125) + 3, '⅛', { s: 9.5 });
    s += S(X(5730), by + bh + 9, '5730', { s: 9 }) + S(X(11460), by + bh + 9, '11 460', { s: 9 }) + S(X(17190), by + bh + 9, '17 190', { s: 9 });
    s += S(bx + bw / 2, by + bh + 22, 'years after death', { s: 9.5, c: C.mut }) + S(bx + bw - 30, by + 4, 'C-14 left', { s: 9.5, c: C.or, b: 1 });
    return F.svg(222, 128, s, 'decay of carbon-14 drawn to scale: the amount left halves every 5730 years, to one half, one quarter and one eighth after 5730, 11460 and 17190 years');
  }
  function figChem() {
    var B = [['CH₄, NH₃,', 'H₂O, H₂'], ['amino acids,', 'sugars'], ['proteins,', 'nucleic acids'], ['first', 'cells']], s = '';
    B.forEach(function (b, i) { var x = 8 + i * 56; s += F.rect(x, 26, 48, 34, { r: 6, fill: i === 3 ? C.ok2 : '#eef3fd', c: C.navy, w: 1.1 }) + S(x + 24, 37, b[0], { s: 9 }) + S(x + 24, 50, b[1], { s: 9 }); if (i < 3) s += F.arrow(x + 49, 43, x + 55, 43, { c: C.or, w: 1.4, h: 4 }); });
    s += S(116, 10, 'energy: lightning, UV rays', { s: 9.5, c: C.or });
    return F.svg(232, 70, s, 'chemical evolution: simple gases with energy from lightning and ultraviolet rays formed simple organic molecules, then large molecules, then the first cells');
  }
  function figZone() {
    var sx = 14, sy = 62, s = '', a = 26 * Math.PI / 180;
    function arc(r, o) { return F.path('M' + n(sx + r * Math.cos(a)) + ' ' + n(sy - r * Math.sin(a)) + ' A' + r + ' ' + r + ' 0 0 1 ' + n(sx + r * Math.cos(a)) + ' ' + n(sy + r * Math.sin(a)), o); }
    var r1 = 76, r2 = 112;
    s += '<path d="M' + n(sx + r1 * Math.cos(a)) + ' ' + n(sy - r1 * Math.sin(a)) + ' A' + r1 + ' ' + r1 + ' 0 0 1 ' + n(sx + r1 * Math.cos(a)) + ' ' + n(sy + r1 * Math.sin(a)) + ' L' + n(sx + r2 * Math.cos(a)) + ' ' + n(sy + r2 * Math.sin(a)) + ' A' + r2 + ' ' + r2 + ' 0 0 0 ' + n(sx + r2 * Math.cos(a)) + ' ' + n(sy - r2 * Math.sin(a)) + ' Z" fill="' + C.ok2 + '" stroke="none"/>';
    s += arc(60, { c: C.mut, w: 1, dash: 1 }) + arc(84, { c: C.mut, w: 1, dash: 1 }) + arc(128, { c: C.mut, w: 1, dash: 1 });
    s += '<circle cx="' + sx + '" cy="' + sy + '" r="13" fill="#ffd27a" stroke="' + C.amber + '" stroke-width="1.4"/>';
    s += '<circle cx="' + (sx + 60) + '" cy="' + sy + '" r="5" fill="#ffe9d6" stroke="' + C.amber + '" stroke-width="1"/>' + '<circle cx="' + (sx + 84) + '" cy="' + sy + '" r="6" fill="' + C.water + '" stroke="' + C.blue + '" stroke-width="1.2"/>' + '<circle cx="' + (sx + 128) + '" cy="' + sy + '" r="4.5" fill="#fbeaea" stroke="' + C.bad + '" stroke-width="1"/>';
    s += S(sx + 60, sy + 14, 'Venus', { s: 9 }) + S(sx + 84, sy - 14, 'Earth', { s: 9, b: 1, c: C.blue }) + S(sx + 128, sy + 14, 'Mars', { s: 9 });
    s += S(186, 20, 'Goldilocks zone', { s: 9.5, c: C.ok, b: 1 }) + S(186, 32, 'liquid water possible', { s: 9, c: C.mut });
    return F.svg(240, 124, s, 'the Goldilocks or habitable zone round the Sun: a band where liquid water can exist; Earth lies in it, Venus is too close and Mars lies just beyond its cold outer edge');
  }
  function figTree() {
    var s = '', R = [10, 136], P = [[54, 118, 26, 'fish'], [98, 100, 78, 'amphibians'], [142, 82, 134, 'mammals'], [186, 64, 182, 'birds'], [186, 64, 228, 'reptiles']];
    s += F.line(R[0], R[1], 186, 64, { c: C.navy, w: 2.4 });
    P.forEach(function (p) { s += F.line(p[0], p[1], p[2], 30, { c: C.navy, w: 2 }) + F.dot(p[0], p[1], C.or, 3) + S(p[2], 20, p[3], { b: 1, s: 9.5, c: C.navy }); });
    s += F.dot(R[0], R[1], C.bad, 4) + S(8, 150, 'common ancestor', { a: 'start', c: C.bad, b: 1 }) + S(190, 118, 'each fork: new forms', { s: 9.5, c: C.or });
    s += F.arrow(240, 140, 240, 44, { c: C.mut, w: 1.2, h: 5 }) + S(232, 150, 'time', { s: 9.5, c: C.mut });
    return F.svg(254, 158, s, 'a tree of descent from a common ancestor over time: fish branch off first, then amphibians; mammals branch off from reptile-like ancestors next, and birds branch off later from within the reptile line');
  }

  window.SX = {
    studio: 'tnscience10', id: 'u19',

    tips: {
      title: 'Origin and Evolution of Life',
      tagline: 'Learn every idea with its example: the examples carry the marks.',
      about: { text: '<b>Evolution</b> is the slow change of living things over many generations, from simple to complex forms. Homologous, analogous and vestigial organs, embryos and fossils are the <b>evidences</b>. <b>Lamarck</b> explained it by use and disuse and the inheritance of acquired characters; <b>Darwin</b> by variation and natural selection. The unit ends with fossils, ethnobotany and astrobiology.', fig: figTree() },
      example: { text: 'Archaeopteryx is a <b>connecting link</b>. Bird features: feathers and wings. Reptile features: teeth, claws on the wings and a long bony tail. So it shows that birds came from reptiles. It lived in the Jurassic period.', fig: figArchaeo() },
      remember: ['Homologous: same structure and origin, different job. Analogous: different structure and origin, same job', 'Lamarck: Philosophie Zoologique, 1809. Darwin: Origin of Species, 1859', 'Darwin in order: overproduction, struggle, variation, survival of the fittest, origin of species', 'Ontogeny repeats phylogeny (Haeckel); deeper rock holds older, simpler fossils'],
      tips: [
        { icon: 'search', col: 'navy', title: 'Same bones or same job?', how: 'Look inside the organ. The same set of bones doing different jobs is homologous. Different make-up doing the same job is analogous.', fig: figLimbs(),
          ex: ['Forelimbs of man, cat, whale and bat: humerus, radius and ulna, carpals, metacarpals, phalanges in all four, so homologous', 'Wings of a bird and an insect: both fly, but feathers on bones against a thin membrane, so analogous'] },
        { icon: 'swap', col: 'or', title: 'One organ, two answers', how: 'Name what you compare it with. The same wing can be homologous to one organ and analogous to another.', fig: figAnalog(),
          ex: ['Bat wing and human arm: same bones, homologous', 'Bat wing and insect wing: same job, different origin, analogous'] },
        { icon: 'eye', col: 'ok', title: 'Vestigial or atavism?', how: 'A vestigial organ is present in all of us but has no use. Atavism is an old ancestral character that suddenly shows up again in a few people.', fig: figVest(),
          ex: ['Vestigial in man: vermiform appendix, nictitating membrane, caudal vertebra, coccyx', 'Atavism: a short tail in a newborn baby, thick body hair'] },
        { icon: 'split', col: 'vio', title: 'A link shows both sides', how: 'For a connecting link, write two lists: features of the older group and features of the newer group. That is the whole answer.', fig: figArchaeo(),
          ex: ['Archaeopteryx, bird side: feathers, wings', 'Reptile side: conical teeth, claws, long bony tail'] },
        { icon: 'scale', col: 'teal', title: 'The giraffe, two ways', how: 'Lamarck: the need came first, the neck stretched, and the gain was passed on. Darwin: the necks already varied, and nature kept the long ones.', fig: figGiraffes(),
          ex: ['Use: giraffe neck (Lamarck). Disuse: the small useless wings of the kiwi', 'Darwin: long-necked giraffes reached more leaves, survived and bred more'] },
        { icon: 'loop', col: 'amber', title: 'Darwin in five steps', how: 'Overproduction leads to struggle; variation decides who wins; the fittest survive and breed; useful variations add up to a new species.', fig: figTree(),
          ex: ['Struggle within a species: intraspecific; between species: interspecific; against climate: environmental', 'Darwin could not say how variations arise; genetics and mutation answered that later'] },
        { icon: 'layers', col: 'navy', title: 'Deeper is older', how: 'Rock layers form one on top of another, so the lowest layer is the oldest. Simple organisms are found in the older layers, complex ones in the younger.', fig: figStrata(),
          ex: ['Fossils form by petrifaction, mould and cast, preservation in ice or amber, compression, and infiltration', 'Leonardo da Vinci: father of palaeontology. Birbal Sahni: father of Indian palaeobotany'] },
        { icon: 'clock', col: 'or', title: 'Half-lives by halving (enrichment)', how: 'Carbon dating (W. F. Libby) measures the carbon-14 left. Its half-life is $5730$ years: count the halvings, then multiply by $5730$.', fig: figDecay(),
          ex: ['$\\dfrac{1}{8}$ left $= \\left(\\dfrac{1}{2}\\right)^{3}$: age $= 3 \\times 5730 = 17\\,190$ years', '$40$ µg after $11\\,460$ years: $2$ half-lives, so $40 \\times \\dfrac{1}{4} = 10$ µg left'] },
        { icon: 'globe', col: 'ok', title: 'Life beyond the Earth', how: 'Astrobiology (exobiology) looks for life in the universe. A planet can hold life if it keeps an atmosphere and lies in the zone where water stays liquid.', fig: figZone(),
          ex: ['Earth is the only planet of the solar system inside the Goldilocks zone', 'Extremophiles of hot springs and deep seas show where life might survive elsewhere'] }
      ],
      types: { title: 'How the unit is asked in the SSLC paper', items: [
        { name: '1 mark (Part I)', note: 'Father of palaeontology, Archaeopteryx, who coined ethnobotany, Lamarck’s book' },
        { name: '2 marks (Part II)', note: 'Define homologous, analogous or vestigial organs with examples; what is astrobiology' },
        { name: '4 marks (Part III)', note: 'Archaeopteryx as a link, embryological evidence, how fossils form, ethnobotany and its importance', fig: figEmbryo() },
        { name: '7 marks (Part IV)', note: 'Lamarckism and Darwinism with examples, and the evidences of evolution', fig: figGiraffes() }
      ] },
      checklist: ['Can you give one example each of homologous, analogous and vestigial organs?', 'Can you list the bird and the reptile features of Archaeopteryx?', 'Can you write the four ideas of Lamarck and the five of Darwin in order?', 'Can you explain the biogenetic law with the gill slits example?', 'Can you name four ways fossils are formed and say how fossils are dated?', 'Can you define ethnobotany and astrobiology?'],
      motto: 'Every idea with its example.'
    },

    map: {
      title: 'Origin and Evolution of Life',
      theme: 'All life descends from common ancestors',
      big: 'Life began from simple chemicals and changed slowly over millions of years. Organs, embryos and fossils show that living things share ancestors. Lamarck and Darwin each explained how the change happens; Darwin’s natural selection is the one that stood the test.',
      hub: { name: 'Descent with change', fig: figTree(), f: ['Homologous organs: same origin, different job', 'Ontogeny repeats phylogeny (Haeckel)', 'Variation + natural selection = new species (Darwin)'] },
      nodes: [
        { name: 'Origin of life', fig: figChem(), key: 'Chemical evolution: Oparin (1922), Haldane (1929)', note: 'Pasteur (1862): life comes only from life (biogenesis).' },
        { name: 'Homologous and analogous organs', fig: figLimbs(), key: 'Same bones, different jobs', note: 'Bird and insect wings: same job, different origin.' },
        { name: 'Embryos', fig: figEmbryo(), key: 'Gill slits and a tail in every early vertebrate embryo', note: 'Biogenetic law of Ernst Haeckel.' },
        { name: 'Fossils and connecting links', fig: figArchaeo(), key: 'Archaeopteryx links reptiles and birds', note: 'Oldest known fossil bird, Jurassic period.' },
        { name: 'Lamarckism', key: 'Use and disuse; inheritance of acquired characters', note: 'Giraffe neck (use), kiwi wings (disuse).' },
        { name: 'Darwinism', fig: figGiraffes(), key: 'Natural selection: survival of the fittest', note: 'Origin of Species, 1859.' },
        { name: 'Palaeontology', fig: figStrata(), key: 'Fossils dated by radioactive carbon, uranium, potassium', note: 'Carbon dating by W. F. Libby.' },
        { name: 'Ethnobotany and astrobiology', fig: figZone(), key: 'People and plants; life in the universe', note: 'Ethnobotany: J. W. Harshberger, 1895.' }
      ],
      links: [[0, 1, 'the first cells evolved into forms compared by'], [1, 2, 'common descent is also seen in'], [2, 3, 'the record in rock gives'], [3, 6, 'are studied and dated in'], [4, 5, 'was replaced by'], [1, 5, 'is explained by']],
      flow: { title: 'How to answer a Darwin or Lamarck question', steps: ['Name the scientist, the book and the year', 'List the main ideas in order, one line each', 'Give the giraffe example the way that scientist would', 'Add one point against or in favour (kiwi, variation)', 'End with a one-line conclusion'] },
      numbers: [['1809', 'Lamarck’s Philosophie Zoologique'], ['1859', 'Darwin’s Origin of Species'], ['1862', 'Pasteur shows biogenesis'], ['1895', 'Harshberger names ethnobotany'], ['5730 years', 'half-life of carbon-14 (enrichment)']],
      connect: { before: ['Unit 18: variation, genes and mutation'], after: ['Unit 20: breeding and biotechnology', 'Unit 22: conserving biodiversity'] }
    }
  };
})();
