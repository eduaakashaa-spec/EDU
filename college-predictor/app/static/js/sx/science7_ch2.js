/* Science Studio (CBSE Class 7), Chapter 2 Exploring Substances: Acidic, Basic, and Neutral: Quick sheet and Tips and tricks
   (drawn by static/js/studio_extras.js with the figure kit static/js/studio_figs.js; shapes in tools/studio_extras/check.js).
   Scope: NCERT Curiosity Class 7, Chapter 2, and the lesson page static/js/science7_ch2.js. Indicator colours as the book gives them:
   acids turn blue litmus red, bases turn red litmus blue, neutral substances change neither; red rose extract is red in acidic and
   green in basic solutions; turmeric turns red in basic solutions and stays yellow in acidic and neutral ones. The book uses red rose
   extract, not china rose; china rose (gudhal, hibiscus) is shown only as enrichment, with the colours of the older NCERT book
   (dark pink or magenta in acid, green in base). Neutralisation: acid + base gives salt and water, and heat is given out. No TeX. */
(function () {
  var F = window.SX_FIG, C = F.C;
  var K = { lb: '#3f6fd8', lr: '#e0566b', rose: '#e79ab0', roseA: '#d9264f', roseB: '#3da35d', tur: '#f2b90f', turB: '#b5341f', china: '#c2185b', paper: '#fbf6ea', soil: '#b08a5a' };
  function T(x, y, t, o) { return F.lab(x, y, t, Object.assign({ s: 11, c: C.navy, b: 1 }, o || {})); }
  function N(x, y, t, o) { return F.lab(x, y, t, Object.assign({ s: 10, c: C.ink }, o || {})); }
  function r1(v) { return Math.round(v * 10) / 10; }
  // a test tube: left x, top y, width w, height h; o.fill liquid colour, o.lv level 0..1
  function tube(x, y, w, h, o) {
    o = o || {}; var r = w / 2, by = y + h - r, ly = r1(y + h - h * (o.lv == null ? 0.55 : o.lv)), s = '';
    if (o.fill) s += '<path d="M' + x + ' ' + ly + ' L' + x + ' ' + by + ' A' + r + ' ' + r + ' 0 0 0 ' + (x + w) + ' ' + by + ' L' + (x + w) + ' ' + ly + ' Z" fill="' + o.fill + '"/>';
    return s + F.path('M' + (x - 2) + ' ' + y + ' L' + x + ' ' + (y + 2) + ' L' + x + ' ' + by + ' A' + r + ' ' + r + ' 0 0 0 ' + (x + w) + ' ' + by + ' L' + (x + w) + ' ' + (y + 2) + ' L' + (x + w + 2) + ' ' + y, { c: C.navy, w: 1.4 });
  }
  function strip(x, y, w, h, col, tip) { return F.rect(x, y, w, h, { fill: col, c: C.navy, w: 1, r: 2 }) + (tip ? F.rect(x, y, w, 14, { fill: tip, c: C.navy, w: 1, r: 2 }) : ''); }
  function sw(x, y, col, t) { return F.rect(x, y, 34, 16, { fill: col, c: C.navy, w: 1, r: 3 }) + (t ? N(x + 17, y + 26, t, { s: 8 }) : ''); }
  function drop(x, y, col) { return '<path d="M' + x + ' ' + (y - 7) + ' C' + (x + 5) + ' ' + (y - 1) + ' ' + (x + 5) + ' ' + (y + 4) + ' ' + x + ' ' + (y + 4) + ' C' + (x - 5) + ' ' + (y + 4) + ' ' + (x - 5) + ' ' + (y - 1) + ' ' + x + ' ' + (y - 7) + ' Z" fill="' + col + '" stroke="' + C.navy + '" stroke-width="0.8"/>'; }

  // ---- figures (each a function, so every place gets its own copy)
  function figChart() {
    var rows = [['blue litmus', K.lb, [K.lr, K.lb, K.lb]], ['red litmus', K.lr, [K.lr, K.lr, K.lb]], ['turmeric', K.tur, [K.tur, K.tur, K.turB]], ['red rose', K.rose, [K.roseA, K.rose, K.roseB]]];
    var s = T(108, 10, 'acidic', { s: 9.5, c: C.bad }) + T(150, 10, 'neutral', { s: 9.5, c: C.mut }) + T(192, 10, 'basic', { s: 9.5, c: C.blue });
    rows.forEach(function (r, i) {
      var y = 20 + i * 24;
      s += N(64, y + 8, r[0], { s: 9, a: 'end', b: 1, c: C.navy }) + F.rect(68, y + 2, 12, 12, { fill: r[1], c: C.navy, w: 0.8, r: 2 });
      r[2].forEach(function (c, j) { s += F.rect(92 + j * 42, y, 32, 16, { fill: c, c: C.navy, w: 1, r: 3 }); });
    });
    s += N(118, 122, 'small square: the colour before testing', { s: 8.5, c: C.mut });
    return F.svg(220, 130, s, 'indicator colour chart. Blue litmus: red in acid, stays blue in neutral and basic. Red litmus: stays red in acid and neutral, blue in base. Turmeric: stays yellow in acid and neutral, red in base. Red rose extract: red in acid, no change in neutral, green in base.');
  }
  function figLitmus() {
    var s = strip(30, 18, 16, 60, K.lb, K.lr) + drop(38, 10, '#fff7c2') + N(38, 92, 'blue to red', { s: 9 }) + T(38, 106, 'acid', { s: 10, c: C.bad });
    s += strip(100, 18, 16, 60, K.lr, K.lb) + drop(108, 10, '#ffffff') + N(108, 92, 'red to blue', { s: 9 }) + T(108, 106, 'base', { s: 10, c: C.blue });
    s += strip(160, 18, 12, 60, K.lb) + strip(176, 18, 12, 60, K.lr) + N(174, 92, 'no change', { s: 9 }) + T(174, 106, 'neutral', { s: 10, c: C.mut });
    return F.svg(210, 114, s, 'litmus paper: an acid turns blue litmus red, a base turns red litmus blue, and a neutral substance changes neither strip');
  }
  function figRose() {
    var s = tube(30, 22, 18, 62, { fill: K.roseA, lv: 0.55 }) + N(39, 98, 'red', { s: 9, b: 1, c: K.roseA }) + N(39, 110, 'acidic', { s: 9 });
    s += tube(96, 22, 18, 62, { fill: K.rose, lv: 0.55 }) + N(105, 98, 'extract', { s: 9, b: 1, c: C.navy }) + N(105, 110, 'red rose', { s: 9 });
    s += tube(162, 22, 18, 62, { fill: K.roseB, lv: 0.55 }) + N(171, 98, 'green', { s: 9, b: 1, c: K.roseB }) + N(171, 110, 'basic', { s: 9 });
    s += F.arrow(88, 48, 56, 48, { c: C.mut, w: 1.1, h: 4 }) + F.arrow(122, 48, 154, 48, { c: C.mut, w: 1.1, h: 4 }) + N(72, 38, 'lemon', { s: 8.5 }) + N(138, 38, 'soap', { s: 8.5 });
    return F.svg(210, 118, s, 'red rose extract turns red with lemon juice, an acid, and green with soap solution, a base');
  }
  function figTurmeric() {
    var s = F.rect(14, 14, 84, 56, { fill: K.tur, c: C.navy, w: 1.2, r: 3 }) + F.path('M26 46 Q34 28 42 46 T58 46 T74 46 T86 40', { c: K.turB, w: 3 }) + N(56, 84, 'soap: red', { s: 9.5, b: 1, c: K.turB });
    s += F.rect(116, 14, 84, 56, { fill: K.tur, c: C.navy, w: 1.2, r: 3 }) + F.path('M128 46 Q136 28 144 46 T160 46 T176 46 T188 40', { c: '#e2a90c', w: 3 }) + N(158, 84, 'lemon: stays yellow', { s: 9.5, b: 1, c: C.navy });
    s += N(108, 100, 'turmeric paper', { s: 9, c: C.mut });
    return F.svg(214, 108, s, 'turmeric paper: writing with soap solution, a base, shows up red; writing with lemon juice, an acid, leaves it yellow');
  }
  function figOnion() {
    var s = F.rect(20, 30, 60, 64, { fill: '#f7faff', c: C.navy, w: 1.4, r: 6 }) + F.rect(16, 22, 68, 10, { fill: C.f2, c: C.navy, w: 1.2, r: 3 });
    s += '<ellipse cx="50" cy="80" rx="20" ry="8" fill="#f3e3f0" stroke="' + C.vio + '" stroke-width="1"/>' + F.rect(34, 40, 6, 32, { fill: '#ffffff', c: C.mut, w: 1 }) + F.rect(46, 38, 6, 34, { fill: '#ffffff', c: C.mut, w: 1 }) + F.rect(58, 40, 6, 32, { fill: '#ffffff', c: C.mut, w: 1 });
    s += N(50, 102, 'cloth strips', { s: 8.5 }) + N(50, 112, 'with onion', { s: 8.5 });
    s += T(146, 34, 'acid: smell stays', { s: 9.5, c: C.bad }) + T(146, 60, 'base: smell fades', { s: 9.5, c: C.blue }) + N(146, 84, 'smell, not colour', { s: 9, c: C.mut });
    return F.svg(210, 118, s, 'an olfactory indicator: cloth strips kept overnight with chopped onion keep their smell with an acid and lose it with a base');
  }
  function figChina() {
    var s = tube(34, 18, 18, 60, { fill: K.china, lv: 0.55 }) + N(43, 92, 'dark pink', { s: 9, b: 1, c: K.china }) + N(43, 104, 'acidic', { s: 9 });
    s += tube(118, 18, 18, 60, { fill: K.roseB, lv: 0.55 }) + N(127, 92, 'green', { s: 9, b: 1, c: K.roseB }) + N(127, 104, 'basic', { s: 9 });
    return F.svg(170, 112, s, 'china rose (hibiscus) extract, enrichment from the older NCERT book: dark pink or magenta in acidic solutions, green in basic solutions');
  }
  function figNeut() {
    var s = tube(18, 30, 18, 58, { fill: K.lr, lv: 0.45 }) + N(27, 100, 'red', { s: 9, b: 1, c: K.lr }) + N(27, 112, 'acidic', { s: 8.5 });
    s += F.arrow(44, 60, 88, 60, { c: C.navy, w: 1.2, h: 5 }) + N(66, 48, 'lime water', { s: 8.5 }) + N(66, 72, 'drop by drop', { s: 8, c: C.mut });
    s += tube(96, 30, 18, 58, { fill: K.lb, lv: 0.6 }) + N(105, 100, 'blue', { s: 9, b: 1, c: K.lb }) + N(105, 112, 'neutralised', { s: 8.5 });
    s += F.arrow(122, 60, 166, 60, { c: C.navy, w: 1.2, h: 5 }) + N(144, 48, '1 more drop', { s: 8.5 }) + N(144, 72, 'of lemon', { s: 8, c: C.mut });
    s += tube(174, 30, 18, 58, { fill: K.lr, lv: 0.62 }) + N(183, 100, 'red', { s: 9, b: 1, c: K.lr }) + N(183, 112, 'acidic again', { s: 8.5 });
    s += N(108, 12, 'lemon juice + blue litmus solution', { s: 8.5, c: C.mut });
    return F.svg(216, 120, s, 'lemon juice with blue litmus solution is red; lime water added drop by drop turns it blue when the acid is neutralised; one more drop of lemon juice turns it red again');
  }
  function figLife() {
    var s = F.rect(4, 6, 66, 84, { fill: '#ffffff', c: C.bad, w: 1.1, r: 6 }) + T(37, 18, 'ant bite', { s: 9 }) + N(37, 38, 'formic acid', { s: 8.5, c: C.bad }) + F.arrow(37, 46, 37, 58, { c: C.mut, w: 1, h: 4 }) + N(37, 68, 'baking soda', { s: 8.5, c: C.blue }) + N(37, 80, '(a base)', { s: 8, c: C.mut });
    s += F.rect(76, 6, 66, 84, { fill: '#ffffff', c: C.amber, w: 1.1, r: 6 }) + T(109, 18, 'soil', { s: 9 }) + N(109, 38, 'too acidic:', { s: 8.5, c: C.bad }) + N(109, 50, 'add lime', { s: 8.5 }) + N(109, 66, 'too basic:', { s: 8.5, c: C.blue }) + N(109, 78, 'add compost', { s: 8.5 });
    s += F.rect(148, 6, 66, 84, { fill: '#ffffff', c: C.teal, w: 1.1, r: 6 }) + T(181, 18, 'factory', { s: 9 }) + N(181, 38, 'acidic waste', { s: 8.5, c: C.bad }) + F.arrow(181, 46, 181, 58, { c: C.mut, w: 1, h: 4 }) + N(181, 68, 'add a base', { s: 8.5, c: C.blue }) + N(181, 80, 'then release', { s: 8, c: C.mut });
    return F.svg(218, 96, s, 'neutralisation in daily life: baking soda on a red ant bite, lime for acidic soil and compost for basic soil, and a base added to acidic factory waste before it is released');
  }
  function figSafe() {
    var s = F.poly([[50, 10], [88, 76], [12, 76]], { fill: '#fff1d6', c: C.amber, w: 1.6 }) + T(50, 54, '!', { s: 24, c: C.amber });
    s += N(140, 28, 'never taste', { s: 9.5, b: 1, c: C.bad }) + N(140, 44, 'never touch', { s: 9.5, b: 1, c: C.bad }) + N(140, 60, 'use an indicator', { s: 9.5, b: 1, c: C.ok });
    return F.svg(200, 86, s, 'safety: never taste or touch an unknown substance; test it with an indicator');
  }

  window.SX = {
    studio: 'science7', id: 'ch2',

    sheet: {
      title: 'Exploring Substances: Acidic, Basic, and Neutral',
      sub: 'Indicators and their colours, everyday acids and bases, and neutralisation, on one page.',
      parts: [
        { name: 'Testing with indicators', panels: [
          { name: 'Indicator colour chart', fig: figChart(), wide: true,
            pts: ['An <b>acid-base indicator</b> shows different colours in acidic and basic solutions', 'Natural indicators: litmus (from lichens), red rose extract, turmeric'] },
          { name: 'Litmus', fig: figLitmus(),
            pts: ['Litmus is obtained from <b>lichens</b>; it comes as a solution and as blue and red paper strips', 'Acidic: blue litmus turns red', 'Basic: red litmus turns blue', 'Neutral: neither strip changes'] },
          { name: 'Acidic, basic and neutral', f: ['acidic: lemon juice, amla juice, tamarind water, vinegar', 'basic: soap solution, baking soda solution, lime water, washing powder solution', 'neutral: tap water, sugar solution, salt solution'],
            pts: ['Acids in food: citric acid (lemon), tartaric acid (tamarind), ascorbic acid or vitamin C (amla)', 'Bases feel soapy or slippery'] },
          { name: 'Red rose extract', fig: figRose(),
            pts: ['Use fallen petals. Crush, soak in hot water for 5 to 10 minutes, filter', 'Red in acidic solutions, green in basic solutions', 'Beetroot, purple cabbage and jamun can act as indicators too'] },
          { name: 'Turmeric (haldi)', fig: figTurmeric(),
            pts: ['Yellow turmeric turns <b>red</b> in basic solutions', 'It stays yellow in acidic <b>and</b> neutral solutions, so it cannot tell them apart', 'A curry stain turns red when soap is rubbed on it'] },
          { name: 'Olfactory indicators', fig: figOnion(),
            pts: ['Their <b>smell</b> changes in an acidic or a basic medium', 'Onion strips: the smell stays with an acid and fades with a base', 'Useful for a person who cannot see colours'] },
          { name: 'China rose (enrichment)', fig: figChina(),
            pts: ['China rose is gudhal, a hibiscus. Its petal extract is also an indicator', 'Dark pink (magenta) in acidic solutions, green in basic solutions'] }
        ] },
        { name: 'Neutralisation', panels: [
          { name: 'Acid meets base', fig: figNeut(), f: ['acid + base → salt + water + heat'],
            pts: ['Mixed in the right amounts, the result is neither acidic nor basic', 'This reaction is <b>neutralisation</b>. The tube feels slightly warm', 'One more drop of acid makes it acidic again'] },
          { name: 'Neutralisation in daily life', fig: figLife(),
            pts: ['Red ant bite: the ant injects formic acid; moist baking soda (a base) gives relief', 'Acidic soil (too much chemical fertiliser): add lime. Basic soil: add manure or compost, whose organic matter releases acids', 'Acidic factory waste is neutralised with bases before it goes into a river or lake'] },
          { name: 'Stay safe', fig: figSafe(),
            pts: ['Never taste or touch an unknown substance to test it. Use an indicator', 'Many acids and bases can burn the skin', 'Ask an adult to handle hot water when making an extract'] }
        ] }
      ],
      boxes: [
        { kind: 'trick', title: 'Quick tricks', items: ['Use two litmus strips: blue finds acids, red finds bases', 'Turmeric only answers one question: is it basic?', 'Red rose extract: red for acid, green for base'] },
        { kind: 'mistake', title: 'Common mistakes', items: ['Blue litmus stays blue, so it is neutral: it may be basic; test with red litmus too', 'Turmeric stays yellow, so it is acidic: it may be neutral', 'Lime water is lime fruit juice: it is calcium hydroxide dissolved in water, and basic', 'Everything bitter is basic: karela is bitter but not basic', 'Acid and base vanish when mixed: they form salt and water, and heat is given out'] },
        { kind: 'key', title: 'Words to know', items: ['Neutral: neither acidic nor basic', 'Neutralisation: an acid and a base react to form salt and water, giving out heat', 'Lichen: a fungus and an alga living together; litmus comes from it'] }
      ]
    },

    tips: {
      title: 'Exploring Substances: Acidic, Basic, and Neutral',
      tagline: 'Do not taste it. Test it.',
      about: { text: 'Substances around us are <b>acidic</b>, <b>basic</b> or <b>neutral</b>. An <b>indicator</b> shows which, by its colour or its smell: litmus, red rose extract, turmeric and onion strips. When an acid and a base are mixed in the right amounts they <b>neutralise</b> each other, forming salt and water and giving out heat.', fig: figChart() },
      example: { text: 'Three bottles have lost their labels: vinegar, baking soda solution and sugar solution. Red litmus turns blue only in bottle 2, so bottle 2 is basic: baking soda solution. Blue litmus turns red only in bottle 1, so bottle 1 is acidic: vinegar. Bottle 3 changes neither strip, so it is neutral: sugar solution.', fig: figLitmus() },
      remember: ['Acid: blue litmus turns red. Base: red litmus turns blue', 'Turmeric turns red only with a base', 'Red rose extract: red in acid, green in base', 'Acid + base → salt + water + heat'],
      tips: [
        { icon: 'check', col: 'navy', title: 'Always use both strips', how: 'One strip can only rule one thing in. Blue litmus finds acids, red litmus finds bases. If neither changes, the liquid is neutral.',
          ex: ['Liquid leaves blue litmus blue: acid ruled out only', 'It also leaves red litmus red: neutral', 'It turns red litmus blue: basic'] },
        { icon: 'drop', col: 'amber', title: 'Turmeric answers one question', how: 'Turmeric is a test for bases. Red means basic. Yellow means "not basic", which can be acidic or neutral.', fig: figTurmeric(),
          ex: ['Soap solution on turmeric paper: red, so basic', 'Lemon juice and sugar solution: both stay yellow'] },
        { icon: 'swap', col: 'ok', title: 'Bring the yellow back', how: 'To split acidic from neutral with turmeric alone, first make a red spot with soap. An acid neutralises the base and the spot turns yellow again; a neutral liquid does not.',
          ex: ['Vinegar on the red spot: yellow returns, so vinegar is acidic', 'Sugar solution on the red spot: stays red, so it is neutral'] },
        { icon: 'flask', col: 'or', title: 'Watch the colour flip', how: 'In neutralisation, the indicator changes at the moment the acid is used up. Add the base drop by drop and stop at the change.', fig: figNeut(),
          ex: ['Lemon juice + blue litmus solution: red', 'Lime water drop by drop: turns blue', 'One more drop of lemon juice: red again'] },
        { icon: 'scale', col: 'teal', title: 'Fix it with the opposite', how: 'Too much acid? Add a base. Too much base? Add something acidic. That is how everyday neutralisation works.', fig: figLife(),
          ex: ['Ant bite (formic acid): moist baking soda', 'Acidic soil: lime. Basic soil: manure or compost'] },
        { icon: 'pencil', col: 'vio', title: 'Secret message', how: 'Write on white paper with soap solution; it dries almost invisible. Spray or brush turmeric solution over it and the words appear red.',
          ex: ['Soap is basic, so turmeric turns red only where you wrote', 'Lemon juice writing would stay yellow and stay hidden'] },
        { icon: 'leaf', col: 'navy', title: 'Lime water or lime juice?', how: 'Read the name carefully. Lime water is calcium hydroxide dissolved in water (it is made from chuna) and is basic. Lime (nimbu) juice is acidic.',
          ex: ['Lime water on red litmus: blue (basic)', 'Lime juice on blue litmus: red (acidic)'] }
      ],
      types: { title: 'Natural indicators', items: [
        { name: 'Litmus', note: 'from lichens: blue to red in acid, red to blue in base' },
        { name: 'Red rose extract', note: 'red in acid, green in base', fig: figRose() },
        { name: 'Turmeric', note: 'yellow to red in base; stays yellow in acid and neutral' },
        { name: 'Onion strips', note: 'olfactory: smell stays with acid, fades with base', fig: figOnion() },
        { name: 'China rose (enrichment)', note: 'dark pink in acid, green in base' }
      ] },
      checklist: ['Can you give the colour of each indicator in acidic, neutral and basic solutions?', 'Can you sort ten household liquids into acidic, basic and neutral?', 'Can you explain why turmeric cannot tell an acid from a neutral liquid?', 'Can you write the word equation for neutralisation?', 'Can you give three uses of neutralisation in daily life?', 'Do you remember never to taste or touch an unknown substance?'],
      motto: 'Do not taste it. Test it.'
    }
  };
})();
