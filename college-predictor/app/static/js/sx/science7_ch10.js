/* Science Studio (Class 7), Chapter 10 Life Processes in Plants: Quick sheet and Tips and tricks
   (drawn by static/js/studio_extras.js with the figure kit static/js/studio_figs.js; shapes in tools/studio_extras/check.js).
   Scope: NCERT Curiosity Class 7, Chapter 10, and the lesson page static/js/science7_ch10.js. The set-ups follow the book's activities:
   three pots (10.1), starch test with a 5 minute boil and alcohol in a test tube inside a beaker of hot water (10.2), leaf with green and
   non-green patches (10.3), destarched plant with half a leaf in a bottle of caustic soda (10.4), water plant under a funnel and inverted
   test tube (10.5), leaf peel (10.6), red ink (10.7), soaked moong seeds and lime water (10.8). Class 7 pages load no KaTeX: plain text only. */
(function () {
  var F = window.SX_FIG, C = F.C;
  var K = { starch: '#2b2d5c', pale: '#fbf3dc', dry: '#d9a066', dryc: '#7a4a2a', ink: '#b5562a', cork: '#d9a066', milk: '#f4f4f6', alc: '#fff7e0' };
  function T(x, y, t, o) { return F.lab(x, y, t, Object.assign({ s: 11, c: C.navy, b: 1 }, o || {})); }
  function N(x, y, t, o) { return F.lab(x, y, t, Object.assign({ s: 10, c: C.ink }, o || {})); }
  // a leaf lying across: centre (cx, cy), half-length w, half-width h
  function leaf(cx, cy, w, h, fill, c) {
    return F.path('M' + (cx - w) + ' ' + cy + ' Q' + cx + ' ' + (cy - 2 * h) + ' ' + (cx + w) + ' ' + cy + ' Q' + cx + ' ' + (cy + 2 * h) + ' ' + (cx - w) + ' ' + cy + ' Z', { fill: fill || C.ok2, c: c || C.ok, w: 1.4 }) +
      F.line(cx - w + 3, cy, cx + w - 3, cy, { c: c || C.ok, w: 0.9 });
  }
  function sun(x, y, r) {
    var s = F.circ(x, y, r, { fill: '#fff1d6', c: C.amber, w: 1.4 }), k;
    for (k = 0; k < 8; k++) { var a = k * Math.PI / 4; s += F.line(x + (r + 3) * Math.cos(a), y + (r + 3) * Math.sin(a), x + (r + 7) * Math.cos(a), y + (r + 7) * Math.sin(a), { c: C.amber, w: 1.2 }); }
    return s;
  }
  function flame(cx, by, h) { return '<path d="M' + cx + ' ' + by + ' C' + (cx - 6) + ' ' + (by - 4) + ' ' + (cx - 5) + ' ' + (by - h * 0.6) + ' ' + cx + ' ' + (by - h) + ' C' + (cx + 5) + ' ' + (by - h * 0.6) + ' ' + (cx + 6) + ' ' + (by - 4) + ' ' + cx + ' ' + by + ' Z" fill="' + C.or2 + '" stroke="' + C.or + '" stroke-width="1.2"/>'; }
  function tube(x, y, w, h, fill, lv) {
    var r = w / 2, by = y + h - r, ly = y + h - h * lv, s = '';
    if (fill) s += '<path d="M' + x + ' ' + ly + ' L' + x + ' ' + by + ' A' + r + ' ' + r + ' 0 0 0 ' + (x + w) + ' ' + by + ' L' + (x + w) + ' ' + ly + ' Z" fill="' + fill + '"/>';
    return s + F.path('M' + x + ' ' + y + ' L' + x + ' ' + by + ' A' + r + ' ' + r + ' 0 0 0 ' + (x + w) + ' ' + by + ' L' + (x + w) + ' ' + y, { c: C.navy, w: 1.4 });
  }

  // ---- figures (each a function, so every place gets its own copy)
  function figPots() {
    function pot(cx, kind) {
      var s = '';
      if (kind === 'C') s += F.rect(cx - 34, 6, 68, 98, { fill: C.f2, c: C.mut, w: 1, r: 6 });
      else s += sun(cx, 14, 6);
      if (kind === 'A') {
        s += F.line(cx, 78, cx, 34, { c: C.ok, w: 2 });
        [66, 54, 42].forEach(function (y) { s += leaf(cx - 10, y, 9, 3.5) + leaf(cx + 10, y, 9, 3.5); });
      } else if (kind === 'B') {
        s += F.path('M' + cx + ' 78 Q' + (cx + 2) + ' 56 ' + (cx + 16) + ' 52', { c: K.dryc, w: 2 }) + leaf(cx - 7, 66, 6, 2.5, K.dry, K.dryc) + leaf(cx + 8, 62, 6, 2.5, K.dry, K.dryc) + leaf(cx + 18, 58, 5, 2, K.dry, K.dryc);
      } else {
        s += F.line(cx, 78, cx, 30, { c: C.amber, w: 1.3 });
        [64, 48, 34].forEach(function (y) { s += leaf(cx - 7, y, 6, 2.2, '#fff1d6', C.amber) + leaf(cx + 7, y, 6, 2.2, '#fff1d6', C.amber); });
      }
      s += F.poly([[cx - 18, 78], [cx + 18, 78], [cx + 13, 102], [cx - 13, 102]], { fill: K.dry, c: K.dryc, w: 1.3 });
      return s;
    }
    var s = pot(42, 'A') + pot(126, 'B') + pot(210, 'C');
    s += N(42, 116, 'A: sun, water', { s: 9, b: 1, c: C.navy }) + N(126, 116, 'B: sun, no water', { s: 9, b: 1, c: C.navy }) + N(210, 116, 'C: dark, water', { s: 9, b: 1, c: C.navy });
    s += N(42, 128, 'grows best', { s: 9 }) + N(126, 128, 'dries up', { s: 9 }) + N(210, 128, 'pale, weak', { s: 9 });
    return F.svg(252, 134, s, 'three pots of saplings: A in sunlight with water grows best, B in sunlight without water dries up, C in the dark with water grows pale and weak');
  }
  function figStarch() {
    var s = F.beakerFrag(14, 26, 36, 36, { level: 0.6 }) + leaf(32, 52, 9, 3) + flame(32, 74, 10);
    s += F.beakerFrag(75, 24, 44, 38, { level: 0.75 }) + tube(90, 18, 14, 40, K.alc, 0.6) + leaf(97, 46, 5, 2, '#eef7d9', C.ok) + flame(97, 74, 10);
    s += leaf(162, 50, 16, 7, K.pale, C.ok) + F.rect(158, 14, 8, 18, { fill: '#ffffff', c: C.navy, w: 1.2, r: 2 }) + F.ell(162, 12, 6, 4, C.f2, C.navy) + F.dot(162, 37, K.ink, 2.2);
    s += leaf(227, 50, 16, 7, K.starch, C.navy);
    s += F.arrow(53, 46, 71, 46, { c: C.mut, w: 1.2, h: 5 }) + F.arrow(122, 46, 142, 46, { c: C.mut, w: 1.2, h: 5 }) + F.arrow(182, 50, 207, 50, { c: C.mut, w: 1.2, h: 5 });
    var L = [['1 boil', 'in water'], ['2 warm in', 'alcohol'], ['3 rinse, add', 'iodine'], ['4 blue-black', 'means starch']];
    L.forEach(function (p, i) { var x = 32 + 65 * i; s += N(x, 88, p[0], { s: 9, b: 1, c: C.navy }) + N(x, 99, p[1], { s: 9 }); });
    return F.svg(262, 106, s, 'starch test on a leaf: boil it in water, warm it in alcohol in a test tube inside a beaker of hot water until colourless, add iodine, and a blue-black colour shows starch');
  }
  function figPatches() {
    function lf(cx, inside, outside, dash) {
      return leaf(cx, 44, 40, 15, outside, C.ok) + F.path('M' + (cx - 24) + ' 44 Q' + cx + ' ' + 22 + ' ' + (cx + 24) + ' 44 Q' + cx + ' 66 ' + (cx - 24) + ' 44 Z', { fill: inside, c: dash ? C.mut : C.navy, w: 1, dash: dash });
    }
    var s = lf(55, K.starch, K.pale, 0) + lf(165, K.pale, K.pale, 1);
    s += T(55, 84, 'plant in sunlight', { s: 10 }) + N(55, 96, 'green part: blue-black', { s: 9 }) + T(165, 84, 'plant in the dark', { s: 10 }) + N(165, 96, 'no blue-black at all', { s: 9 });
    return F.svg(220, 104, s, 'after the iodine test: on the leaf from the plant in sunlight only the part that was green turns blue-black; the leaf from the plant kept in the dark shows no blue-black anywhere (dashed line: where the green part was)');
  }
  function figBottle() {
    var s = F.poly([[40, 104], [80, 104], [76, 88], [44, 88]], { fill: K.dry, c: K.dryc, w: 1.3 }) + F.line(60, 88, 60, 8, { c: C.ok, w: 2 }) + F.line(60, 8, 130, 6, { c: C.ok, w: 1.5 });
    s += leaf(48, 40, 10, 4) + leaf(72, 58, 10, 4);
    s += F.path('M104 96 L104 56 Q104 44 122 40 L138 40 Q156 44 156 56 L156 96 Q156 104 148 104 L112 104 Q104 104 104 96 Z', { fill: '#f7faff', c: 'none', w: 0 });
    s += F.path('M105 88 L155 88 L155 98 Q155 103 148 103 L112 103 Q105 103 105 98 Z', { fill: C.water, c: 'none', w: 0 });
    s += F.path('M122 30 L122 40 Q104 44 104 56 L104 96 Q104 104 112 104 L148 104 Q156 104 156 96 L156 56 Q156 44 138 40 L138 30', { c: C.navy, w: 1.6 });
    s += F.path('M130 4 Q144 37 130 70 Q116 37 130 4 Z', { fill: K.pale, c: C.ok, w: 1.3 }) + F.path('M130 4 Q135.5 17 136.7 30 L123.3 30 Q124.5 17 130 4 Z', { fill: K.starch, c: C.navy, w: 1 });
    s += F.rect(119, 26, 22, 8, { fill: K.cork, c: K.dryc, w: 1.1, r: 2 });
    s += N(162, 16, 'outside: blue-black', { a: 'start', s: 9.5, b: 1, c: C.navy }) + N(162, 60, 'inside: no starch', { a: 'start', s: 9.5 }) + N(162, 96, 'caustic soda', { a: 'start', s: 9.5 });
    return F.svg(274, 110, s, 'a destarched plant with half a leaf inside a bottle of caustic soda, which absorbs carbon dioxide: after the iodine test the part outside turns blue-black and the part inside has no starch');
  }
  function figOxygen() {
    var s = F.beakerFrag(22, 34, 96, 70, { level: 0.86 });
    s += F.line(70, 102, 70, 80, { c: C.ok, w: 1.6 }) + leaf(64, 92, 6, 2) + leaf(76, 86, 6, 2) + leaf(64, 82, 5, 2);
    s += F.path('M40 92 L66 66 L66 50 M74 50 L74 66 L100 92', { c: C.navy, w: 1.5 });
    s += F.rect(63, 26, 14, 24, { fill: C.water, c: 'none', w: 0 }) + '<path d="M63 26 L63 15 A7 7 0 0 1 77 15 L77 26 Z" fill="#ffffff"/>' + F.path('M63 50 L63 15 A7 7 0 0 1 77 15 L77 50', { c: C.navy, w: 1.5 });
    [72, 60, 44, 34].forEach(function (y) { s += F.circ(70, y, 2, { fill: '#ffffff', c: C.navy, w: 0.8 }); });
    s += sun(150, 14, 6) + F.line(122, 40, 80, 20, { c: C.mut, w: 0.8, dash: 1 });
    s += N(126, 40, 'oxygen collects', { a: 'start', b: 1, c: C.navy }) + N(126, 62, 'a lit matchstick', { a: 'start' }) + N(126, 74, 'burns brighter', { a: 'start' }) + N(126, 96, 'water plant', { a: 'start', c: C.ok });
    return F.svg(222, 112, s, 'a water plant in sunlight under a funnel gives off bubbles; the gas collects in an inverted test tube and makes a lit matchstick burn brighter, so it is oxygen');
  }
  function figEquation() {
    var s = leaf(115, 60, 46, 15, C.ok2, C.ok) + N(115, 60, 'chlorophyll', { s: 9, b: 1, c: C.ok });
    s += sun(26, 14, 7) + N(62, 10, 'sunlight', { b: 1, c: C.amber }) + F.arrow(44, 22, 84, 46, { c: C.amber, w: 1.6, h: 6 });
    s += F.arrow(20, 80, 70, 66, { c: C.navy, w: 1.6, h: 6 }) + N(44, 94, 'carbon dioxide', { b: 1, c: C.navy });
    s += F.arrow(115, 108, 115, 80, { c: C.blue, w: 1.6, h: 6 }) + N(140, 112, 'water', { b: 1, c: C.blue });
    s += F.arrow(156, 50, 194, 34, { c: C.ok, w: 1.6, h: 6 }) + N(206, 24, 'oxygen', { b: 1, c: C.ok });
    s += F.arrow(156, 70, 194, 86, { c: C.or, w: 1.6, h: 6 }) + N(204, 98, 'glucose', { b: 1, c: C.or });
    return F.svg(232, 120, s, 'a green leaf uses sunlight, carbon dioxide from the air and water from the roots; with the help of chlorophyll it makes glucose and gives out oxygen');
  }
  function figWordEq() {
    var s = N(48, 30, 'Carbon dioxide', { b: 1, c: C.navy }) + N(48, 44, '+ Water', { b: 1, c: C.navy });
    s += F.arrow(98, 37, 152, 37, { c: C.or, w: 1.8, h: 6 }) + N(125, 26, 'sunlight', { s: 9, c: C.amber, b: 1 }) + N(125, 50, 'chlorophyll', { s: 9, c: C.ok, b: 1 });
    s += N(194, 30, 'Glucose', { b: 1, c: C.navy }) + N(194, 44, '+ Oxygen', { b: 1, c: C.navy });
    return F.svg(232, 70, s + N(116, 64, 'photosynthesis', { s: 9, c: C.mut }), 'word equation for photosynthesis: carbon dioxide plus water gives glucose plus oxygen, with sunlight written above the arrow and chlorophyll below it');
  }
  function figStomata() {
    var s = F.circ(100, 46, 40, { fill: C.ok2, c: C.navy, w: 1.6 });
    [[82, 30], [112, 26], [76, 58], [106, 52], [120, 68], [92, 76]].forEach(function (p) {
      s += '<ellipse cx="' + p[0] + '" cy="' + p[1] + '" rx="8" ry="5.5" fill="#ffffff" stroke="' + C.ok + '" stroke-width="1.2"/><ellipse cx="' + p[0] + '" cy="' + p[1] + '" rx="4.5" ry="1.5" fill="' + C.ink + '"/>';
    });
    s += F.line(120, 24, 150, 18, { c: C.mut, w: 0.9 }) + N(154, 18, 'one stoma', { a: 'start', b: 1, c: C.navy }) + N(154, 32, '(a tiny pore)', { a: 'start', s: 9 });
    s += N(100, 98, 'leaf peel under a microscope', { s: 9.5 });
    return F.svg(220, 106, s, 'a thin peel from the lower surface of a leaf seen under a microscope shows many tiny pores called stomata');
  }
  function figTransport() {
    var s = F.line(70, 100, 130, 100, { c: K.dryc, w: 1.6 }) + F.line(100, 100, 100, 22, { c: C.ok, w: 3 });
    s += F.path('M100 100 L82 126 M100 100 L100 132 M100 100 L118 126 M88 117 L78 120 M112 117 L122 121', { c: K.dryc, w: 1.4 });
    s += leaf(76, 40, 22, 7) + leaf(124, 52, 22, 7) + F.circ(100, 18, 5, { fill: C.or2, c: C.or, w: 1.2 });
    s += F.arrow(93, 124, 93, 32, { c: C.blue, w: 2, h: 6 }) + F.arrow(107, 56, 107, 126, { c: C.or, w: 2, h: 6 }) + F.arrow(107, 46, 107, 26, { c: C.or, w: 1.6, h: 5 });
    s += N(8, 82, 'xylem', { a: 'start', b: 1, c: C.blue }) + N(8, 94, 'water and', { a: 'start', s: 9.5 }) + N(8, 106, 'minerals up', { a: 'start', s: 9.5 });
    s += N(134, 82, 'phloem', { a: 'start', b: 1, c: C.or }) + N(134, 94, 'food from leaves', { a: 'start', s: 9.5 }) + N(134, 106, 'to all parts', { a: 'start', s: 9.5 });
    return F.svg(226, 138, s, 'xylem (blue) carries water and minerals up from the roots; phloem (orange) carries food made in the leaves to all parts of the plant, up and down');
  }
  function figSeeds() {
    var s = F.path('M42 36 L18 88 Q16 94 22 94 L74 94 Q80 94 78 88 L54 36 Z', { fill: '#ffffff', c: 'none', w: 0 });
    s += F.rect(24, 84, 48, 9, { fill: '#ffffff', c: C.f3, w: 0.8, r: 2 });
    [[30, 81], [38, 80], [46, 81], [54, 80], [62, 81], [34, 76], [50, 76], [58, 77]].forEach(function (p) { s += '<ellipse cx="' + p[0] + '" cy="' + p[1] + '" rx="3.4" ry="2.4" fill="' + C.ok2 + '" stroke="' + C.ok + '" stroke-width="0.8"/>'; });
    s += F.path('M42 18 L42 36 L18 88 Q16 94 22 94 L74 94 Q80 94 78 88 L54 36 L54 18', { c: C.navy, w: 1.6 }) + F.rect(40, 12, 16, 8, { fill: K.cork, c: K.dryc, w: 1.1, r: 2 });
    s += F.path('M50 12 L50 5 L120 5 L120 82', { c: C.mut, w: 1.6 }) + tube(112, 28, 16, 68, K.milk, 0.7) + F.rect(110, 24, 20, 7, { fill: K.cork, c: K.dryc, w: 1.1, r: 2 });
    [[116, 66], [124, 72], [118, 80], [123, 86], [116, 90]].forEach(function (p) { s += F.dot(p[0], p[1], C.f3, 1.3); });
    s += F.circ(120, 74, 1.6, { fill: '#ffffff', c: C.navy, w: 0.6 }) + tube(168, 28, 16, 68, C.water, 0.7);
    s += N(48, 108, 'moong seeds', { s: 9 }) + N(120, 108, 'turns milky', { s: 9, b: 1, c: C.navy }) + N(176, 108, 'stays clear', { s: 9 });
    return F.svg(210, 116, s, 'soaked moong seeds in a closed flask give out carbon dioxide, which passes into lime water and turns it milky; the second test tube of lime water stays clear for comparison');
  }
  function figCompare() {
    return F.svg(224, 104, F.grid(3, 4, [56, 82, 82], 16, [['', 'photosynthesis', 'respiration'], ['uses', 'CO₂ and water', 'glucose and O₂'], ['gives', 'glucose and O₂', 'CO₂ and water'], ['energy', 'from sunlight', 'released'], ['where', 'green leaves', 'all parts'], ['when', 'in light', 'all the time']], { s: 9 }), 'photosynthesis and respiration compared: what each uses and gives, the energy, where and when each happens');
  }

  window.SX = {
    studio: 'science7', id: 'ch10',

    sheet: {
      title: 'Life Processes in Plants',
      sub: 'How plants make food, what the experiments prove, how gases and water move, and why plants respire, on one page.',
      parts: [
        { name: 'Making food', panels: [
          { name: 'What a plant needs to grow', fig: figPots(),
            pts: ['Change one thing at a time and compare: a fair test', 'Pot A (sunlight and water) grows best', 'Pot B (no water) may dry up; pot C (dark) grows poorly, with pale or yellow leaves', 'So plants need <b>both</b> sunlight and water'] },
          { name: 'Leaves: the food factories', fig: figStarch(),
            pts: ['Plants store food as <b>starch</b>, which is made in the leaves', 'Boil the leaf in water for 5 minutes to soften it', 'Put it in alcohol in a test tube, and the test tube in a beaker of hot water, until the leaf is colourless', 'Add dilute iodine: <b>blue-black</b> means starch', 'Alcohol catches fire easily: never near a flame, and only a teacher heats it'] },
          { name: 'Sunlight and chlorophyll', fig: figPatches(),
            pts: ['Leaves with green and non-green patches, one plant in sunlight, one in the dark', 'Sunlight: only the green parts turn blue-black', 'Dark: no blue-black, even on green parts', '<b>Chlorophyll</b> is the green pigment that captures sunlight', 'Red or brown leaves have chlorophyll too; other pigments hide the green'] },
          { name: 'Carbon dioxide is needed', fig: figBottle(),
            pts: ['First <b>destarch</b> the plant: 2 to 3 days in the dark', 'Caustic soda in the bottle absorbs carbon dioxide', 'Part of the leaf inside: no starch. Part outside: blue-black', 'So carbon dioxide from the air is needed'] },
          { name: 'Oxygen is given out', fig: figOxygen(),
            pts: ['A water plant in sunlight gives off bubbles of a gas', 'A lit matchstick burns with an intense flame in it: the gas is <b>oxygen</b>', 'The same set-up kept in the dark gives no bubbles'] },
          { name: 'Photosynthesis', fig: figWordEq(), f: ['Carbon dioxide + Water → Glucose + Oxygen'],
            pts: ['Sunlight is written above the arrow and chlorophyll below it', '<b>Photosynthesis</b>: plants make food in the presence of sunlight and chlorophyll', 'Glucose gives instant energy; later it is changed into starch and stored'] }
        ] },
        { name: 'Gases, transport and respiration', panels: [
          { name: 'Stomata', fig: figStomata(),
            pts: ['<b>Stomata</b>: tiny pores on the surface of leaves (one is a stoma)', 'They help in the exchange of gases', 'Seen in a thin peel from the lower surface of a leaf, under a microscope', 'Good leaves to try: rhoeo, money plant'] },
          { name: 'Xylem and phloem', fig: figTransport(),
            pts: ['<b>Xylem</b>: thin tubes that carry water and minerals up from the roots', 'A plant in red ink water shows red in its stem, leaves and flowers the next day', '<b>Phloem</b>: thin tubes that carry food from the leaves to all parts', 'Some food is stored, for example in roots and seeds'] },
          { name: 'Plants respire', fig: figSeeds(), f: ['Glucose + Oxygen → Carbon dioxide + Water + Energy'],
            pts: ['Glucose is broken down using oxygen, and energy is released', 'Soaked moong seeds give out carbon dioxide: lime water turns milky', 'The energy is used for growth; all parts of a plant respire'] },
          { name: 'Photosynthesis or respiration?', fig: figCompare(),
            pts: ['Photosynthesis makes food and needs light', 'Respiration releases energy from food, day and night', 'The gases of both pass through the stomata'] }
        ] }
      ],
      boxes: [
        { kind: 'trick', title: 'Quick tricks', items: ['<b>Ph</b>loem carries <b>f</b>ood: both start with an f sound. Xylem carries water up', 'Starch test order: water, alcohol, iodine', 'Oxygen: a lit matchstick burns brighter. Carbon dioxide: lime water turns milky'] },
        { kind: 'mistake', title: 'Common mistakes', items: ['Saying plants take food from the soil: roots take in water and minerals only', 'Saying plants respire only at night: they respire all the time', 'Mixing up xylem and phloem', 'Saying red leaves cannot make food: they have chlorophyll too', 'Writing that photosynthesis makes starch directly: it makes glucose first'] },
        { kind: 'key', title: 'Indian connections', items: ['Vrikshayurveda: an ancient Indian text on caring for plants', 'Rustom Hormusji Dastur, a plant scientist, studied photosynthesis', 'Kamala Sohonie earned a Ph.D. for work on respiration in plants'] }
      ]
    },

    tips: {
      title: 'Life Processes in Plants',
      tagline: 'Leaves make the food, tubes carry it, and every part uses it.',
      about: { text: 'Plants do not eat food: they make it. In <b>photosynthesis</b> green leaves use carbon dioxide and water, in the presence of sunlight and chlorophyll, to make glucose and give out oxygen. Gases pass through tiny pores called <b>stomata</b>. <b>Xylem</b> carries water up, <b>phloem</b> carries food to every part, and every part <b>respires</b> to release energy.', fig: figEquation() },
      example: { text: 'Bhaskar tests leaves with green and pale patches. From the plant in sunlight, only the green parts turn blue-black, so starch needs <b>chlorophyll</b>. From the plant kept in the dark, nothing turns blue-black, not even the green parts, so starch also needs <b>sunlight</b>. Two results, two conclusions.', fig: figPatches() },
      remember: ['Carbon dioxide + Water → Glucose + Oxygen (sunlight, chlorophyll)', 'Glucose + Oxygen → Carbon dioxide + Water + Energy', 'Blue-black with iodine means starch is present'],
      tips: [
        { icon: 'scale', col: 'navy', title: 'Change only one thing', how: 'In a fair test every pot or leaf is the same except the one thing you are testing. Then any difference must come from that one thing.', fig: figPots(),
          ex: ['Pot A and pot B: both in sunlight, only water differs', 'So pot B drying up shows that water is needed'] },
        { icon: 'flask', col: 'or', title: 'Water, alcohol, iodine', how: 'Boiling softens the leaf, alcohol removes the green colour so the result is easy to see, and iodine shows starch.', fig: figStarch(),
          ex: ['Skip the alcohol: the green colour hides the blue-black', 'Alcohol is never put near a flame: it is warmed in a beaker of hot water'] },
        { icon: 'search', col: 'ok', title: 'Read each experiment for one need', how: 'Each set-up takes away one thing. Where starch is missing, that thing was needed.', fig: figBottle(),
          ex: ['No light: no starch, so sunlight is needed', 'No carbon dioxide (caustic soda): no starch, so carbon dioxide is needed', 'No chlorophyll (pale patch): no starch, so chlorophyll is needed'] },
        { icon: 'swap', col: 'teal', title: 'Two equations, swapped sides', how: 'Learn photosynthesis first. In respiration the sides swap and energy is released. The two equations are not exact opposites: one needs sunlight, the other gives energy.', fig: figCompare(),
          ex: ['Photosynthesis: carbon dioxide + water → glucose + oxygen', 'Respiration: glucose + oxygen → carbon dioxide + water + energy'] },
        { icon: 'drop', col: 'amber', title: 'Ph for food', how: 'Phloem carries food, and both start with an f sound. Xylem carries water and minerals upwards from the roots.', fig: figTransport(),
          ex: ['Red ink climbs a stem: xylem', 'Starch in a potato under the soil: food carried down by phloem'] },
        { icon: 'flame', col: 'or', title: 'Name the gas by its test', how: 'Oxygen makes a lit matchstick burn brighter. Carbon dioxide turns lime water milky.', fig: figOxygen(),
          ex: ['Bubbles from a water plant in sunlight: oxygen', 'Gas from soaked moong seeds: carbon dioxide'] },
        { icon: 'eye', col: 'navy', title: 'One stoma, many stomata', how: 'Stomata are tiny pores on leaves, seen only with a microscope. Peel the lower surface of a leaf to see them.', fig: figStomata(),
          ex: ['One pore: a stoma. Many pores: stomata', 'Job: exchange of gases (carbon dioxide and oxygen)'] }
      ],
      checklist: ['Can you name the four things a plant needs to make food?', 'Can you give the steps of the starch test and say why alcohol is used?', 'Can you say what each experiment proves: sunlight, chlorophyll, carbon dioxide, oxygen?', 'Can you write both word equations?', 'Can you say what xylem and phloem carry?', 'Can you explain why all parts of a plant respire?'],
      motto: 'Leaves make it, phloem moves it, every cell uses it.'
    }
  };
})();
