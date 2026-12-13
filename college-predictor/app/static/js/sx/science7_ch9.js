/* Science Studio (Class 7), Chapter 9 Life Processes in Animals: Quick sheet and Tips and tricks
   (drawn by static/js/studio_extras.js with the figure kit static/js/studio_figs.js; shapes in tools/studio_extras/check.js).
   Scope: NCERT Curiosity Class 7, Chapter 9, and the lesson page static/js/science7_ch9.js. Numbers are the book's own:
   small intestine almost 6 m, large intestine about 1.5 m, inhaled air nearly 21% oxygen and 0.04% carbon dioxide,
   exhaled air nearly 16 to 17% oxygen and 4 to 5% carbon dioxide, a cow chews about 8 hours a day.
   The air bar chart is drawn to scale (4 px for each per cent). Class 7 pages load no KaTeX: plain text only. */
(function () {
  var F = window.SX_FIG, C = F.C;
  var K = { starch: '#2b2d5c', sugar: '#f3dfae', flesh: '#ffe2cc', grit: '#9aa6bf' };
  function T(x, y, t, o) { return F.lab(x, y, t, Object.assign({ s: 11, c: C.navy, b: 1 }, o || {})); }
  function N(x, y, t, o) { return F.lab(x, y, t, Object.assign({ s: 10, c: C.ink }, o || {})); }
  function r1(v) { return Math.round(v * 10) / 10; }
  // a test tube: left x, top y, width w, height h; o.fill liquid colour, o.lv level 0..1
  function tube(x, y, w, h, o) {
    o = o || {}; var r = w / 2, by = y + h - r, ly = r1(y + h - h * (o.lv == null ? 0.55 : o.lv)), s = '';
    if (o.fill) s += '<path d="M' + x + ' ' + ly + ' L' + x + ' ' + by + ' A' + r + ' ' + r + ' 0 0 0 ' + (x + w) + ' ' + by + ' L' + (x + w) + ' ' + ly + ' Z" fill="' + o.fill + '"/>';
    return s + F.path('M' + (x - 2) + ' ' + y + ' L' + x + ' ' + (y + 2) + ' L' + x + ' ' + by + ' A' + r + ' ' + r + ' 0 0 0 ' + (x + w) + ' ' + by + ' L' + (x + w) + ' ' + (y + 2) + ' L' + (x + w + 2) + ' ' + y, { c: C.navy, w: 1.5 });
  }
  function box(x, y, w, h, t, o) { o = o || {}; return F.rect(x, y, w, h, { fill: o.fill || C.f1, c: o.c || C.navy, w: 1.3, r: 4 }) + F.lab(x + w / 2, y + h / 2 + 0.5, t, { s: o.s || 10, b: 1, c: o.tc || C.navy }); }

  // ---- figures (each a function, so every place gets its own copy)
  function figJourney() {
    var steps = ['Mouth', 'Food pipe', 'Stomach', 'Small intestine', 'Large intestine', 'Anus'], s = '', i;
    for (i = 0; i < steps.length; i++) {
      var y = 8 + i * 23;
      s += box(14, y, 100, 15, steps[i], { fill: i === 3 ? C.or2 : C.f1, c: i === 3 ? C.or : C.navy });
      if (i < steps.length - 1) s += F.arrow(64, y + 15, 64, y + 23, { c: C.mut, w: 1.3, h: 5 });
    }
    s += box(140, 40, 52, 15, 'Liver', { fill: C.ok2, c: C.ok, tc: C.ok }) + box(140, 108, 52, 15, 'Pancreas', { fill: C.ok2, c: C.ok, tc: C.ok });
    s += F.arrow(140, 50, 116, 80, { c: C.ok, w: 1.3, h: 5 }) + F.arrow(140, 112, 116, 89, { c: C.ok, w: 1.3, h: 5 });
    s += N(166, 70, 'bile', { s: 9.5, c: C.ok }) + N(166, 97, 'juice', { s: 9.5, c: C.ok });
    return F.svg(200, 148, s, 'the path of food: mouth, food pipe, stomach, small intestine, large intestine, anus; the liver and the pancreas send juices into the small intestine');
  }
  function figIodine() {
    var s = tube(45, 12, 22, 66, { fill: K.starch, lv: 0.55 }) + tube(143, 12, 22, 66, { fill: K.sugar, lv: 0.55 });
    s += N(56, 92, 'A: boiled rice', { b: 1, c: C.navy }) + N(56, 105, 'turns blue-black') + N(154, 92, 'B: chewed rice', { b: 1, c: C.navy }) + N(154, 105, 'little or no change');
    return F.svg(210, 114, s, 'iodine test: boiled rice turns blue-black because starch is present; rice chewed well shows little or no change because saliva has turned the starch into sugar');
  }
  function figPipe() {
    var top = [[20, 32], [38, 33], [52, 40], [66, 33], [88, 29], [110, 32], [150, 32]], bot = top.map(function (p) { return [p[0], 88 - p[1]]; });
    var s = F.curve(top, { c: C.navy, w: 1.6 }) + F.curve(bot, { c: C.navy, w: 1.6 });
    s += F.ell(88, 44, 11, 10, C.or2, C.or) + F.arrow(104, 44, 128, 44, { c: C.or, w: 1.6, h: 6 });
    s += F.arrow(52, 20, 52, 34, { c: C.navy, w: 1.3, h: 5 }) + F.arrow(52, 70, 52, 54, { c: C.navy, w: 1.3, h: 5 });
    s += N(52, 10, 'walls squeeze') + N(132, 20, 'relaxed ahead') + N(98, 84, 'food moves on to the stomach', { b: 1, c: C.navy });
    return F.svg(190, 92, s, 'the walls of the food pipe squeeze behind the food and relax ahead of it, so a wave-like motion pushes the food to the stomach');
  }
  function figFingers() {
    var s = F.rect(15, 80, 160, 12, { fill: K.flesh, c: C.navy, w: 1.3, r: 3 }), i;
    for (i = 0; i < 4; i++) {
      var x = 25 + i * 40;
      s += F.path('M' + x + ' 81 V46 a12 12 0 0 1 24 0 V81', { fill: K.flesh, c: C.navy, w: 1.3 }) + F.line(x + 12, 80, x + 12, 42, { c: C.bad, w: 2.4 });
      if (i < 3) s += F.dot(x + 32, 52, C.ok, 3.2) + F.dot(x + 32, 68, C.ok, 3.2);
    }
    s += N(95, 12, 'digested food passes into blood', { c: C.navy }) + N(95, 103, 'finger-like projections');
    return F.svg(190, 110, s, 'the inner wall of the small intestine has finger-like projections with blood vessels (red); digested food (green dots) passes into the blood');
  }
  function figWidth() {
    // lengths to scale: 25 px for each metre (6 m is 150 px, 1.5 m is 37.5 px); widths only show narrow and wide
    var s = N(12, 12, 'small intestine, about 6 m', { a: 'start', b: 1, c: C.navy }) + F.rect(12, 20, 150, 6, { fill: C.or2, c: C.navy, w: 1.2, r: 3 });
    s += N(12, 42, 'large intestine, about 1.5 m', { a: 'start', b: 1, c: C.navy }) + F.rect(12, 50, 37.5, 18, { fill: '#d9a066', c: C.navy, w: 1.2, r: 6 });
    s += F.arrow(56, 59, 78, 59, { c: C.mut, w: 1.3, h: 5 }) + N(84, 54, 'absorbs water', { a: 'start' }) + N(84, 66, 'and some salts', { a: 'start' });
    return F.svg(180, 78, s, 'lengths drawn to scale: the small intestine is about 6 m long and narrow; the large intestine is about 1.5 m long but wider, and absorbs water and some salts');
  }
  function figOthers() {
    var s = T(46, 10, 'cow (ruminant)', { s: 10 }) + box(16, 20, 60, 16, 'mouth') + box(16, 64, 60, 16, 'stomach');
    s += F.arrow(30, 37, 30, 63, { c: C.navy, w: 1.4, h: 5 }) + F.arrow(62, 63, 62, 37, { c: C.or, w: 1.4, h: 5 });
    s += N(46, 92, 'chewed twice', { s: 9.5 });
    s += T(165, 10, 'bird (no teeth)', { s: 10 }) + '<ellipse cx="165" cy="50" rx="34" ry="22" fill="' + C.or2 + '" stroke="' + C.or + '" stroke-width="1.5"/>';
    [[132, 46], [142, 58], [156, 42], [164, 56], [148, 50], [170, 46], [136, 58]].forEach(function (p, k) { s += F.dot(p[0] + 15, p[1], k % 2 ? K.grit : C.amber, 3); });
    s += N(165, 86, 'gizzard and grit', { s: 9.5 });
    return F.svg(220, 100, s, 'a cow swallows grass and later brings it back to the mouth to chew again; a bird has no teeth and its gizzard grinds food with swallowed grit');
  }
  function figChest() {
    function chest(cx, inn) {
      var s = '', lr = inn ? 22 : 16, ly = inn ? 60 : 56, dy = inn ? 92 : 88, peak = inn ? 86 : 62;
      s += F.path('M' + (cx - 22) + ' 30 Q' + (cx - (inn ? 40 : 34)) + ' 60 ' + (cx - 30) + ' ' + dy, { c: C.mut, w: 1.5 }) + F.path('M' + (cx + 22) + ' 30 Q' + (cx + (inn ? 40 : 34)) + ' 60 ' + (cx + 30) + ' ' + dy, { c: C.mut, w: 1.5 });
      s += F.line(cx, 20, cx, 36, { c: C.navy, w: 2 }) + F.line(cx, 36, cx - 12, 42, { c: C.navy, w: 1.6 }) + F.line(cx, 36, cx + 12, 42, { c: C.navy, w: 1.6 });
      s += F.ell(cx - 13, ly, inn ? 12 : 10, lr, C.or2, C.bad) + F.ell(cx + 13, ly, inn ? 12 : 10, lr, C.or2, C.bad);
      s += F.path('M' + (cx - 30) + ' ' + dy + ' Q' + cx + ' ' + peak + ' ' + (cx + 30) + ' ' + dy, { c: C.or, w: 2.2 });
      if (inn) s += F.arrow(cx, 4, cx, 18, { c: C.ok, w: 1.6, h: 5 }) + F.arrow(cx, 93, cx, 104, { c: C.or, w: 1.4, h: 5 }) + F.arrow(cx - 34, 48, cx - 42, 40, { c: C.mut, w: 1.2, h: 4 }) + F.arrow(cx + 34, 48, cx + 42, 40, { c: C.mut, w: 1.2, h: 4 });
      else s += F.arrow(cx, 18, cx, 4, { c: C.ok, w: 1.6, h: 5 }) + F.arrow(cx, 98, cx, 84, { c: C.or, w: 1.4, h: 5 }) + F.arrow(cx - 36, 40, cx - 29, 48, { c: C.mut, w: 1.2, h: 4 }) + F.arrow(cx + 36, 40, cx + 29, 48, { c: C.mut, w: 1.2, h: 4 });
      return s;
    }
    var s = chest(55, true) + chest(165, false);
    s += T(55, 114, 'breathing in') + N(55, 126, 'ribs up and out') + N(55, 138, 'diaphragm down') + T(165, 114, 'breathing out') + N(165, 126, 'ribs down and in') + N(165, 138, 'diaphragm up');
    return F.svg(220, 146, s, 'breathing in: the ribs move up and out and the diaphragm (orange) moves down, so the chest space grows and air enters; breathing out: the ribs move down and in and the diaphragm moves up, so air is pushed out');
  }
  function figAir() {
    // drawn to scale: 4 px for each per cent of the air, baseline at y = 100
    var b = 100, k = 4, s = F.line(18, b, 186, b, { c: C.mut, w: 1.2 });
    s += F.rect(30, b - 21 * k, 22, 21 * k, { fill: C.navy, c: C.navy, w: 1 }) + F.rect(56, b - 16.5 * k, 22, 16.5 * k, { fill: C.or, c: C.or, w: 1 });
    s += F.rect(120, b - 1, 22, 1, { fill: C.navy, c: C.navy, w: 0.8 }) + F.rect(146, b - 4.5 * k, 22, 4.5 * k, { fill: C.or, c: C.or, w: 1 });
    s += N(41, b - 21 * k - 7, '21%', { b: 1, c: C.navy }) + N(67, b - 16.5 * k - 7, '16-17%', { b: 1, c: C.or }) + N(131, b - 9, '0.04%', { b: 1, c: C.navy }) + N(157, b - 4.5 * k - 7, '4-5%', { b: 1, c: C.or });
    s += N(54, b + 11, 'oxygen', { b: 1 }) + N(144, b + 11, 'carbon dioxide', { b: 1 });
    s += F.rect(108, 7, 9, 9, { fill: C.navy, c: C.navy, w: 1 }) + N(122, 12, 'breathed in', { a: 'start' }) + F.rect(108, 21, 9, 9, { fill: C.or, c: C.or, w: 1 }) + N(122, 26, 'breathed out', { a: 'start' });
    return F.svg(200, 118, s, 'bar chart drawn to scale: air breathed in has nearly 21% oxygen and 0.04% carbon dioxide; air breathed out has nearly 16 to 17% oxygen and 4 to 5% carbon dioxide');
  }
  function figAlveolus() {
    var s = F.circ(48, 54, 34, { fill: C.f1, c: C.navy, w: 1.6 }) + N(48, 54, 'alveolus', { b: 1, c: C.navy });
    s += F.line(118, 8, 118, 98, { c: C.bad, w: 1.6 }) + F.line(134, 8, 134, 98, { c: C.bad, w: 1.6 });
    [20, 40, 62, 84].forEach(function (y) { s += F.dot(126, y, C.bad, 3); });
    s += F.arrow(84, 38, 114, 38, { c: C.navy, w: 1.6, h: 6 }) + F.arrow(114, 70, 84, 70, { c: C.or, w: 1.6, h: 6 });
    s += N(140, 38, 'oxygen into blood', { a: 'start', b: 1, c: C.navy }) + N(140, 70, 'carbon dioxide out', { a: 'start', b: 1, c: C.or }) + N(126, 108, 'blood vessel', { c: C.bad });
    return F.svg(252, 116, s, 'an alveolus in the lung: oxygen passes from the air in the alveolus into the blood, and carbon dioxide passes from the blood into the alveolus');
  }
  function figJuices() {
    return F.svg(212, 104, F.grid(3, 4, [74, 84, 48], 16, [['where', 'juice', 'acts on'], ['mouth', 'saliva', 'starch'], ['stomach', 'juice and acid', 'protein'], ['from liver', 'bile', 'fat'], ['pancreas', 'pancreatic juice', 'all three'], ['intestine wall', 'its own juice', 'food']], { s: 9 }), 'a table of digestive juices: saliva acts on starch, stomach juice and acid on protein, bile breaks fat into droplets, pancreatic juice acts on carbohydrates, proteins and fats');
  }
  function figBreathers() {
    return F.svg(224, 88, F.grid(5, 4, [66, 150], 16, [['animal', 'exchanges gases through'], ['fish', 'gills'], ['tadpole', 'gills'], ['adult frog', 'lungs on land, skin in water'], ['earthworm', 'moist skin']], { s: 9.5 }), 'a table: fish and tadpoles use gills, the adult frog uses lungs on land and its skin in water, the earthworm uses its moist skin');
  }

  window.SX = {
    studio: 'science7', id: 'ch9',

    sheet: {
      title: 'Life Processes in Animals',
      sub: 'How food is digested and absorbed, how we breathe, and how oxygen helps release energy, on one page.',
      parts: [
        { name: 'Digestion', panels: [
          { name: 'The journey of food', fig: figJourney(), f: ['Mouth → food pipe → stomach → small intestine → large intestine → anus'],
            pts: ['This long tube is the <b>alimentary canal</b>', 'Digestion: breaking complex food (carbohydrate, protein, fat) into simple forms', 'Food never passes through the liver or the pancreas: they only send juices'] },
          { name: 'Mouth: teeth and saliva', fig: figIodine(), f: ['Saliva: starch → sugar'],
            pts: ['Teeth crush and chew food: <b>mechanical digestion</b>', 'Saliva moistens food and breaks starch into sugar', 'Chew chapati or rice for 30 to 60 seconds: it tastes sweet', 'Iodine turns starch <b>blue-black</b>'] },
          { name: 'Food pipe and stomach', fig: figPipe(),
            pts: ['The food pipe (oesophagus) pushes food by a <b>wave-like motion</b>', 'The stomach churns food with digestive juice, acid and mucus', 'Juice and acid break down <b>proteins</b>; acid kills many harmful bacteria', 'Mucus protects the stomach lining from the acid'] },
          { name: 'Small intestine', given: 'almost 6 m long', fig: figFingers(),
            pts: ['<b>Bile</b> from the liver is mildly basic: it neutralises stomach acid and breaks fats into tiny droplets', '<b>Pancreatic juice</b> is basic: it acts on carbohydrates, proteins and fats', 'Its own wall adds a juice too', 'Finger-like projections absorb digested food into the blood: <b>absorption</b>'] },
          { name: 'Large intestine', given: 'about 1.5 m long', fig: figWidth(),
            pts: ['Shorter but <b>wider</b> than the small intestine', 'Absorbs water and some salts; the waste becomes semi-solid <b>stool</b>', 'Stool waits in the <b>rectum</b> and leaves through the anus: <b>egestion</b>', 'Fibre (fruits, vegetables, whole grains) makes stool easier to pass'] },
          { name: 'Other animals, other ways', fig: figOthers(),
            pts: ['Cows and buffaloes swallow grass quickly, then bring it back to chew: <b>rumination</b> (they are <b>ruminants</b>)', 'A cow spends about 8 hours a day just chewing', 'Birds have no teeth: the <b>gizzard</b> grinds food, often with grit (small stones)'] }
        ] },
        { name: 'Breathing and respiration', panels: [
          { name: 'The path of air',
            f: ['Nostrils → nasal passages → windpipe → lungs → alveoli'],
            pts: ['Hair and mucus in the nose trap dust: breathe through your nose', 'In the lungs the tubes branch again and again and end in tiny sacs, the <b>alveoli</b>', 'The rib cage protects the lungs'] },
          { name: 'Breathing in and out', fig: figChest(),
            pts: ['In: ribs up and out, diaphragm down, chest space grows, air enters', 'Out: ribs down and in, diaphragm up, space shrinks, air is pushed out', 'Bottle model: balloons = lungs, rubber sheet = diaphragm'] },
          { name: 'Air in, air out', fig: figAir(),
            pts: ['We breathe in <b>air</b>, not pure oxygen', 'Exhaled air still has about 16 to 17% oxygen', 'Exhaled air turns lime water milky: it has more carbon dioxide'] },
          { name: 'Gas exchange and respiration', fig: figAlveolus(), f: ['Glucose + Oxygen → Carbon dioxide + Water + Energy'],
            pts: ['Alveoli have thin walls and fine blood vessels around them', '<b>Breathing</b> (moving air) is a physical process', '<b>Respiration</b> (releasing energy from glucose) is a chemical process', 'The heart pumps blood to carry oxygen and nutrients everywhere'] },
          { name: 'How other animals exchange gases',
            pts: ['Birds, cows, lizards and snakes: <b>lungs</b>', 'Fish: <b>gills</b>, rich in blood vessels, using oxygen dissolved in water', 'Tadpole: gills. Adult frog: lungs on land, skin in water', 'Earthworm: its <b>moist skin</b>'] }
        ] }
      ],
      boxes: [
        { kind: 'trick', title: 'Quick tricks', items: ['Order of the canal: "My Friend Sam Sells Lemons Always" (Mouth, Food pipe, Stomach, Small intestine, Large intestine, Anus)', 'Small and large describe the <b>width</b>, not the length', 'Breathing in: ribs and diaphragm move in opposite directions (ribs up, diaphragm down)'] },
        { kind: 'mistake', title: 'Common mistakes', items: ['Saying breathing and respiration are the same thing', 'Saying we breathe in only oxygen and breathe out only carbon dioxide', 'Calling the small intestine the shorter one: it is about 6 m long', 'Saying food passes through the liver or the pancreas', 'Saying bile is acidic or that it digests starch: it is mildly basic and works on fat'] },
        { kind: 'key', title: 'Words to know', items: ['Absorption: digested food passing from the small intestine into the blood', 'Egestion: passing stool out through the anus', 'Rumination: chewing partly digested food again', 'Alveoli: tiny air sacs where gases are exchanged'] }
      ]
    },

    tips: {
      title: 'Life Processes in Animals',
      tagline: 'Food is broken down, air is breathed in, and oxygen helps release energy.',
      about: { text: 'Food has to be broken into simple forms before the body can use it. This is <b>digestion</b>, and it happens in a long tube from the mouth to the anus. The digested food passes into the blood. We also <b>breathe</b> air into our lungs, and oxygen passes into the blood at the alveoli. In the body, oxygen helps break down glucose to release energy: this is <b>respiration</b>.', fig: figJourney() },
      example: { text: 'Out of every 100 parts of air we breathe in, nearly 21 parts are oxygen. The air we breathe out still has nearly 16 to 17 parts of oxygen. How much did the body take up? 21 − 17 = 4 and 21 − 16 = 5, so only about <b>4 to 5 parts</b>. Most of the oxygen goes back out, so "we breathe out only carbon dioxide" is wrong.', fig: figAir() },
      remember: ['Mouth → food pipe → stomach → small intestine → large intestine → anus', 'Most digestion and absorption happen in the small intestine', 'Breathing moves air; respiration releases energy from glucose'],
      tips: [
        { icon: 'book', col: 'navy', title: 'Say the order with a sentence', how: 'Take the first letters of the six parts and make a silly sentence. Then draw a short arrow between each pair as you write.', fig: figJourney(),
          ex: ['My Friend Sam Sells Lemons Always', 'Mouth, Food pipe, Stomach, Small intestine, Large intestine, Anus'] },
        { icon: 'drop', col: 'ok', title: 'Match each juice to its job', how: 'Ask two questions for every juice: where does it come from, and what does it act on? Bile is the odd one: it breaks fat into tiny droplets and neutralises acid.', fig: figJuices(),
          ex: ['Saliva: starch into sugar (mouth)', 'Stomach juice and acid: proteins', 'Bile (liver) and pancreatic juice (pancreas): in the small intestine'] },
        { icon: 'ruler', col: 'amber', title: 'Small means narrow', how: 'The names tell you the width of the tube. The small intestine is long and narrow; the large intestine is short and wide.', fig: figWidth(),
          ex: ['Small intestine: almost 6 m', 'Large intestine: about 1.5 m', '6 ÷ 1.5 = 4, so the small intestine is about 4 times as long'] },
        { icon: 'flask', col: 'or', title: 'Read the iodine test', how: 'Blue-black means starch is still there. Little or no colour means the starch has gone, for example changed into sugar by saliva.', fig: figIodine(),
          ex: ['Boiled rice + iodine: blue-black (starch present)', 'Rice chewed well + iodine: little or no change (saliva acted)'] },
        { icon: 'swap', col: 'teal', title: 'Ribs and diaphragm move opposite ways', how: 'Breathing in makes the chest bigger: ribs go up and out while the diaphragm goes down. Breathing out reverses both.', fig: figChest(),
          ex: ['Push the rubber sheet up in the bottle model: less space, balloons shrink: breathing out', 'Pull it down: more space, balloons fill: breathing in'] },
        { icon: 'bolt', col: 'navy', title: 'Breathing or respiration?', how: 'If air is moving in or out, it is breathing (physical). If glucose and oxygen give energy, it is respiration (chemical).', fig: figAlveolus(),
          ex: ['Your chest rising and falling: breathing', 'Glucose + Oxygen → Carbon dioxide + Water + Energy: respiration'] },
        { icon: 'leaf', col: 'ok', title: 'Where does the animal live?', how: 'Water animals take oxygen dissolved in water through gills. Land animals use lungs. An earthworm uses its moist skin. A frog switches with its stage of life.', fig: figBreathers(),
          ex: ['Fish out of water cannot get oxygen through gills', 'Frog on land: lungs. Frog in water: skin. Tadpole: gills'] }
      ],
      checklist: ['Can you write the six parts of the alimentary canal in order?', 'Can you say what saliva, stomach juice, bile and pancreatic juice each do?', 'Can you explain why the large intestine is called large?', 'Can you describe what the ribs and diaphragm do when you breathe in and out?', 'Can you give the oxygen and carbon dioxide figures for inhaled and exhaled air?', 'Can you write the word equation for respiration?'],
      motto: 'Digest, absorb, breathe, release: food plus oxygen gives energy.'
    }
  };
})();
