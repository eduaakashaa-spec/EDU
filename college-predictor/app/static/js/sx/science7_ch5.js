/* Science Studio (Class 7, NCERT Curiosity), Chapter 5 Changes Around Us: Physical and Chemical: Quick sheet and Tips and tricks
   (drawn by static/js/studio_extras.js with the figure kit static/js/studio_figs.js; shapes in tools/studio_extras/check.js).
   Scope: the Curiosity chapter and the lesson page static/js/science7_ch5.js: physical and chemical changes, the lime water test,
   vinegar and baking soda, rusting, burning of magnesium, combustion and the fire triangle, the burning candle, reversible and
   desirable changes, weathering and erosion. Plain text only (Class 7 pages load no KaTeX). Colours: clear lime water pale blue,
   milky lime water white, rust reddish brown, magnesium oxide white. */
(function () {
  var F = window.SX_FIG, C = F.C;
  var K = { milk: '#f6f6f2', rust: '#b5562a', iron: '#9aa6bf', wax: '#fff6dc', rock: '#b9a58f', rock2: '#8d7b6a', soil: '#c9b28f', basalt: '#4a4a55', green: '#cfeedd', glass: '#f7faff' };
  function T(x, y, t, o) { return F.lab(x, y, t, Object.assign({ s: 11, c: C.navy, b: 1 }, o || {})); }
  function N(x, y, t, o) { return F.lab(x, y, t, Object.assign({ s: 10, c: C.ink }, o || {})); }
  function r1(v) { return Math.round(v * 10) / 10; }
  // a drinking tumbler: left x, top y, width w, height h, liquid colour and level 0..1
  function tumbler(x, y, w, h, fill, lv) {
    var k = 5, ly = r1(y + h - h * (lv == null ? 0.6 : lv)), kl = r1(k * (ly - y) / h), s = '';
    s += '<path d="M' + r1(x + kl) + ' ' + ly + ' L' + (x + k) + ' ' + (y + h) + ' L' + (x + w - k) + ' ' + (y + h) + ' L' + r1(x + w - kl) + ' ' + ly + ' Z" fill="' + (fill || C.water) + '"/>';
    return s + F.path('M' + x + ' ' + y + ' L' + (x + k) + ' ' + (y + h) + ' L' + (x + w - k) + ' ' + (y + h) + ' L' + (x + w) + ' ' + y, { c: C.navy, w: 1.5 });
  }
  function bubbles(cx, y0, n, c) { var s = '', i; for (i = 0; i < n; i++) s += F.circ(cx + (i % 2 ? 3 : -3), y0 - i * 7, 2.2, { fill: '#ffffff', c: c || C.navy, w: 0.9 }); return s; }
  function specks(x, y, w, n) { var s = '', i; for (i = 0; i < n; i++) s += F.dot(x + w * ((i * 37) % 100) / 100, y + (i % 3) * 3, '#c9ccd6', 1.3); return s; }
  // a flame with its base at (cx, by) and height h
  function flame(cx, by, h) { return '<path d="M' + cx + ' ' + by + ' C' + (cx - 8) + ' ' + (by - 5) + ' ' + (cx - 6) + ' ' + r1(by - h * 0.6) + ' ' + cx + ' ' + (by - h) + ' C' + (cx + 6) + ' ' + r1(by - h * 0.6) + ' ' + (cx + 8) + ' ' + (by - 5) + ' ' + cx + ' ' + by + ' Z" fill="' + C.or2 + '" stroke="' + C.or + '" stroke-width="1.3"/>'; }
  // a candle: centre x, top of the wax ty, bottom by
  function candle(cx, ty, by, lit) {
    return F.rect(cx - 9, ty, 18, by - ty, { fill: K.wax, c: C.navy, w: 1.3, r: 2 }) + F.line(cx, ty, cx, ty - 7, { c: C.ink, w: 1.4 }) + (lit ? flame(cx, ty - 5, 22) : '');
  }
  function nail(x, y, len, rusty) {
    var s = F.rect(x, y - 2.5, len, 5, { fill: K.iron, c: C.ink, w: 1 }) + F.rect(x - 3, y - 7, 4, 14, { fill: K.iron, c: C.ink, w: 1 }) + F.path('M' + (x + len) + ' ' + (y - 2.5) + ' L' + (x + len + 9) + ' ' + y + ' L' + (x + len) + ' ' + (y + 2.5), { c: C.ink, w: 1, fill: K.iron });
    if (rusty) [0.15, 0.35, 0.55, 0.75].forEach(function (t, i) { s += '<ellipse cx="' + r1(x + len * t) + '" cy="' + (y + (i % 2 ? 1 : -1)) + '" rx="5" ry="2.6" fill="' + K.rust + '"/>'; });
    return s;
  }

  // ---- figures (each a function, so every place gets its own copy)
  function figAsk() {
    var s = F.rect(20, 6, 200, 26, { fill: C.f1, c: C.navy, w: 1.4, r: 8 }) + T(120, 19, 'Has a new substance formed?', { s: 11 });
    s += F.arrow(90, 32, 62, 52, { c: C.mut, w: 1.4, h: 6 }) + F.arrow(150, 32, 178, 52, { c: C.mut, w: 1.4, h: 6 });
    s += N(64, 40, 'No', { b: 1, c: C.mut, a: 'end' }) + N(176, 40, 'Yes', { b: 1, c: C.mut, a: 'start' });
    s += F.rect(8, 56, 108, 24, { fill: '#ffffff', c: C.navy, w: 1.3, r: 6 }) + T(62, 68, 'physical change', { s: 10.5 });
    s += F.rect(124, 56, 108, 24, { fill: C.or2, c: C.or, w: 1.3, r: 6 }) + T(178, 68, 'chemical change', { s: 10.5, c: C.or });
    s += N(62, 92, 'ice melts, paper folds', { s: 9.5 }) + N(178, 92, 'rusting, burning, curd', { s: 9.5 });
    return F.svg(240, 102, s, 'one question sorts every change: if no new substance forms it is a physical change, if a new substance forms it is a chemical change');
  }
  function figPhys() {
    var s = F.rect(14, 22, 40, 30, { fill: '#ffffff', c: C.navy, w: 1.3 }) + F.arrow(60, 37, 80, 37, { c: C.or, w: 1.4, h: 5 });
    s += F.poly([[86, 44], [134, 44], [126, 54], [94, 54]], { fill: '#ffffff', c: C.navy, w: 1.3 }) + F.poly([[110, 20], [110, 44], [96, 44]], { fill: '#ffffff', c: C.navy, w: 1.2 }) + F.poly([[112, 24], [112, 44], [126, 44]], { fill: '#ffffff', c: C.navy, w: 1.2 });
    s += N(74, 66, 'still paper', { b: 1, c: C.navy });
    s += F.rect(150, 30, 34, 10, { fill: '#ffffff', c: C.navy, w: 1.2, r: 3 }) + F.arrow(190, 35, 206, 35, { c: C.or, w: 1.4, h: 5 });
    s += '<path d="M210 42 Q222 26 234 42 Z" fill="#ffffff" stroke="' + C.mut + '" stroke-width="1"/>' + specks(214, 35, 18, 6);
    s += N(194, 66, 'still chalk', { b: 1, c: C.navy });
    return F.svg(246, 76, s + N(123, 8, 'only shape, size or state changes', { s: 9.5, c: C.mut }), 'physical changes: a sheet of paper folded into a boat is still paper, and a chalk stick crushed to powder is still chalk');
  }
  function figLime() {
    var s = tumbler(24, 34, 46, 58, C.water, 0.7) + tumbler(118, 34, 46, 58, K.milk, 0.7) + specks(128, 84, 26, 8);
    s += F.line(40, 12, 50, 80, { c: C.bad, w: 2.4 }) + F.line(134, 12, 144, 80, { c: C.bad, w: 2.4 });
    s += bubbles(51, 74, 3) + bubbles(145, 74, 3);
    s += T(47, 104, 'A: tap water', { s: 10 }) + T(141, 104, 'B: lime water', { s: 10 });
    s += N(47, 118, 'stays clear') + N(141, 118, 'turns milky', { b: 1, c: C.or });
    return F.svg(190, 126, s, 'blowing air through a straw: tap water in tumbler A stays clear, while lime water in tumbler B turns milky because a new white substance forms');
  }
  function figFizz() {
    var s = tumbler(16, 40, 50, 56, '#fff3d6', 0.55) + bubbles(32, 86, 4, C.amber) + bubbles(48, 84, 4, C.amber);
    s += F.path('M41 40 L41 22 L132 22 L132 72', { c: C.ink, w: 2 }) + tumbler(108, 46, 48, 50, K.milk, 0.7) + specks(118, 88, 26, 7) + bubbles(132, 80, 2);
    s += N(41, 108, 'vinegar +') + N(41, 120, 'baking soda') + N(132, 108, 'lime water') + N(132, 120, 'turns milky', { b: 1, c: C.or });
    s += N(86, 12, 'carbon dioxide', { b: 1, c: C.navy, s: 9.5 });
    return F.svg(176, 128, s, 'baking soda fizzes in vinegar; the gas led through a tube turns clear lime water milky, so the gas is carbon dioxide');
  }
  function figRust() {
    var s = nail(26, 30, 100, false) + nail(26, 70, 100, true);
    s += N(160, 30, 'grey, shiny', { a: 'start' }) + N(160, 70, 'brown, flaky', { a: 'start', b: 1, c: K.rust });
    s += F.arrow(76, 40, 76, 58, { c: C.mut, w: 1.2, h: 5 }) + N(84, 49, 'air + water, some days', { a: 'start', s: 9.5, c: C.mut });
    return F.svg(236, 92, s + N(118, 86, 'rust = iron oxide, a new substance', { s: 9.5, b: 1, c: C.navy }), 'an iron nail left in damp air gets a brown, flaky coat of rust, which is iron oxide, a new substance');
  }
  function figMg() {
    var s = F.line(30, 70, 110, 40, { c: '#b9c1cf', w: 3.4 }) + F.line(30, 70, 46, 64, { c: C.mut, w: 1.5 }) + F.rect(10, 64, 22, 12, { fill: C.f2, c: C.navy, w: 1, r: 3 });
    s += F.circ(112, 39, 9, { fill: '#ffffff', c: C.amber, w: 1.4 });
    for (var k = 0; k < 8; k++) { var a = k * Math.PI / 4; s += F.line(112 + 13 * Math.cos(a), 39 + 13 * Math.sin(a), 112 + 19 * Math.cos(a), 39 + 19 * Math.sin(a), { c: C.amber, w: 1.3 }); }
    s += '<path d="M90 92 Q112 100 134 92 Z" fill="' + C.f1 + '" stroke="' + C.navy + '" stroke-width="1.2"/>' + '<ellipse cx="112" cy="93" rx="10" ry="2.5" fill="#ffffff" stroke="' + C.mut + '" stroke-width="0.8"/>';
    s += N(146, 26, 'dazzling white', { a: 'start' }) + N(146, 39, 'light + heat', { a: 'start' }) + N(146, 92, 'white powder', { a: 'start', b: 1, c: C.navy });
    s += N(146, 105, '(magnesium oxide)', { a: 'start', s: 9 }) + N(40, 92, 'tongs', { s: 9, c: C.mut });
    return F.svg(236, 112, s, 'a magnesium ribbon held in tongs burns with a dazzling white light and heat and leaves a white powder of magnesium oxide');
  }
  function figTriangle() {
    var A = [110, 14], B = [32, 112], D = [188, 112];
    var s = F.poly([A, B, D], { fill: '#fffaf2', c: C.navy, w: 2.2 }) + flame(110, 94, 34);
    s += T(56, 56, 'Fuel', { a: 'end' }) + T(164, 56, 'Oxygen', { a: 'start' }) + T(110, 126, 'Heat', {});
    s += N(110, 140, 'to reach the ignition temperature', { s: 9.5, c: C.mut });
    return F.svg(240, 148, s, 'the fire triangle: fuel, oxygen and heat are its three sides; take away any one side and the fire goes out');
  }
  function figCandle() {
    var s = candle(60, 54, 120, true) + '<path d="M51 54 Q60 60 69 54 Z" fill="#ffe9b0" stroke="' + C.navy + '" stroke-width="1"/>';
    s += F.path('M69 62 Q71 72 69 80', { c: '#e8c46a', w: 3 });
    function tag(y, t1, t2, col) { return F.line(72, y, 100, y, { c: C.mut, w: 0.9 }) + N(104, y - 6, t1, { a: 'start', b: 1, c: col }) + N(104, y + 7, t2, { a: 'start', s: 9.5 }); }
    s += tag(28, 'vapour burns', 'chemical change', C.or) + tag(58, 'wax melts', 'physical change', C.navy) + tag(88, 'drips go solid', 'physical change', C.navy);
    s += N(60, 134, 'liquid wax climbs the wick', { s: 9.5, c: C.mut, a: 'start' });
    return F.svg(220, 142, s, 'a burning candle: the wax melts and climbs the wick (physical), turns into vapour, and the vapour burns in the flame (chemical)');
  }
  function figCover() {
    var s = '<rect x="20" y="104" width="120" height="10" rx="3" fill="' + K.milk + '" stroke="' + C.navy + '" stroke-width="1.2"/>' + specks(30, 106, 100, 9);
    s += candle(80, 66, 104, false) + F.path('M80 59 Q84 50 79 44 Q75 38 81 30', { c: C.mut, w: 1.2, dash: 1 });
    s += F.path('M46 104 L46 22 Q46 14 54 14 L106 14 Q114 14 114 22 L114 104', { c: C.navy, w: 1.8 });
    s += N(186, 30, 'flame goes out:') + N(186, 43, 'oxygen used up') + N(190, 80, 'lime water', { b: 1, c: C.navy }) + N(190, 93, 'turns milky: CO₂');
    return F.svg(240, 122, s, 'a candle covered with a glass tumbler goes out when the oxygen is used up, and the lime water around it turns milky, showing carbon dioxide');
  }
  function figBolts() {
    var s = F.rect(18, 26, 64, 60, { fill: K.glass, c: C.navy, w: 1.5, r: 6 }) + F.rect(14, 18, 72, 9, { fill: C.f2, c: C.navy, w: 1.3, r: 3 });
    s += F.rect(36, 66, 28, 12, { fill: K.iron, c: C.ink, w: 1, r: 2 }) + N(50, 100, 'dry, closed jar') + N(50, 113, 'stays grey', { b: 1, c: C.navy });
    s += '<path d="M118 70 Q160 92 202 70 Z" fill="' + C.f1 + '" stroke="' + C.navy + '" stroke-width="1.4"/>' + '<ellipse cx="160" cy="72" rx="26" ry="5" fill="#ffffff" stroke="' + C.water + '" stroke-width="2"/>';
    s += F.rect(146, 58, 28, 12, { fill: K.iron, c: C.ink, w: 1, r: 2 }) + '<ellipse cx="152" cy="62" rx="5" ry="3" fill="' + K.rust + '"/><ellipse cx="166" cy="66" rx="5" ry="2.6" fill="' + K.rust + '"/>';
    s += N(160, 100, 'wet cotton, open dish') + N(160, 113, 'turns brown', { b: 1, c: K.rust });
    return F.svg(224, 120, s, 'an iron bolt in a dry closed jar stays grey, while a bolt on wet cotton in an open dish turns brown: rusting needs air and water together');
  }
  function figSort() {
    return F.svg(240, 104, F.grid(4, 6, [60, 88, 88], 23, [['', 'reversible', 'not reversible'], ['physical', 'ice ↔ water', 'chalk crushed'], ['physical', 'paper folded', 'balloon burst'], ['chemical', '', 'paper burnt']], { s: 9 }),
      'a table: some physical changes can be reversed, like ice and water or folded paper, and some cannot, like crushed chalk or a burst balloon; burnt paper is a chemical change that cannot be reversed');
  }
  function figGood() {
    var s = F.rect(8, 8, 108, 70, { fill: C.ok2, c: C.ok, w: 1.3, r: 8 }) + F.rect(124, 8, 108, 70, { fill: '#fde4e4', c: C.bad, w: 1.3, r: 8 });
    s += T(62, 22, 'desirable', { c: C.ok }) + T(178, 22, 'undesirable', { c: C.bad });
    s += N(62, 42, 'milk → curd') + N(62, 56, 'fruit ripening') + N(62, 70, 'cooking food');
    s += N(178, 42, 'iron → rust') + N(178, 56, 'stored food decays') + N(178, 70, 'paint fumes in air', { s: 9.5 });
    return F.svg(240, 86, s, 'desirable changes such as milk to curd, ripening and cooking, and undesirable changes such as rusting, food decaying in storage and paint fumes in the air');
  }
  function figWeather() {
    var s = F.poly([[8, 112], [8, 26], [30, 18], [52, 30], [62, 112]], { fill: K.rock, c: K.rock2, w: 1.4 });
    s += F.path('M24 30 L32 52 L26 70', { c: K.rock2, w: 1.4 }) + F.path('M44 40 L40 60', { c: K.rock2, w: 1.2 });
    s += F.poly([[62, 112], [66, 100], [74, 104], [80, 112]], { fill: K.rock2, c: K.rock2, w: 1 }) + F.circ(86, 108, 3, { fill: K.rock2, c: K.rock2, w: 1 });
    s += '<path d="M80 112 Q130 104 170 110 L236 110 L236 120 L80 120 Z" fill="' + C.water + '"/>' + F.arrow(110, 115, 150, 115, { c: C.blue, w: 1.4, h: 5 });
    s += F.rect(180, 112, 52, 4, { fill: K.soil, c: 'none', w: 0 }) + F.rect(180, 116, 52, 4, { fill: K.rock, c: 'none', w: 0 });
    s += N(36, 8, 'weathering', { b: 1, c: C.navy }) + N(122, 84, 'erosion: water', { b: 1, c: C.navy }) + N(122, 96, 'carries pieces', { s: 9.5 });
    s += N(204, 84, 'pieces settle', { s: 9.5 }) + N(204, 96, 'as layers', { s: 9.5 });
    return F.svg(240, 124, s, 'a rock cliff cracks and breaks by weathering, flowing water carries the pieces away by erosion, and they settle as layers in a lake');
  }

  window.SX = {
    studio: 'science7', id: 'ch5',

    sheet: {
      title: 'Changes Around Us: Physical and Chemical',
      sub: 'Physical and chemical changes, the lime water test, rusting and burning, the fire triangle, the candle, and slow changes in nature.',
      parts: [
        { name: 'Two kinds of change', panels: [
          { name: 'Noticing a change', pts: ['A change can be in size, shape, colour, smell, state or another property', 'We notice changes with our senses: sight, smell, touch, hearing and taste', 'Some changes are fast (popcorn popping), some are slow (a fruit ripening)'] },
          { name: 'Physical change', fig: figPhys(),
            pts: ['Only physical properties such as shape, size or state change', 'No new substance is formed', 'Ice, water and steam are the same substance: melting and boiling are physical changes', 'Folding paper, blowing up a balloon, crushing chalk'] },
          { name: 'Chemical change', fig: figAsk(),
            pts: ['One or more new substances are formed', 'This happens through a chemical reaction', 'Signs to look for: a gas, a new colour, heat or light, a new smell'] },
          { name: 'The lime water test', fig: figLime(), f: ['Calcium hydroxide + Carbon dioxide → Calcium carbonate + Water'],
            pts: ['Lime water is a solution of calcium hydroxide', 'Calcium carbonate is white and does not dissolve, so the lime water turns milky', 'Milky lime water is the test for carbon dioxide'] },
          { name: 'Vinegar and baking soda', fig: figFizz(), f: ['Vinegar + Baking soda → Carbon dioxide + Other substances'],
            pts: ['It fizzes: a new gas forms, so it is a chemical change', 'Baking soda in plain water only dissolves: no new substance', 'A short way of writing a reaction is a chemical equation'] },
          { name: 'Rusting', fig: figRust(),
            pts: ['Iron left in damp air gets a brown, flaky coat: rust (iron oxide)', 'Rusting needs air and water together', 'It is slow and gives no flame, but it is still a chemical change'] }
        ] },
        { name: 'Burning and slow changes', panels: [
          { name: 'Burning magnesium', fig: figMg(), f: ['Magnesium + Oxygen → Magnesium oxide + Heat + Light'],
            pts: ['A dazzling white light and a white powder', 'Do not look straight at the flame; your teacher shows this'] },
          { name: 'Combustion and the fire triangle', fig: figTriangle(),
            pts: ['Combustion: a substance reacts with oxygen and gives out heat and/or light', 'Combustible substances: wood, paper, cotton, kerosene', 'Ignition temperature: the lowest temperature at which a substance catches fire', 'Fuel, oxygen and heat: take away any one and the fire stops'] },
          { name: 'A burning candle: both changes', fig: figCandle(),
            pts: ['Wax melts, climbs the wick and turns into vapour: physical changes', 'The wax vapour burns: a chemical change; carbon dioxide forms', 'Under a tumbler the flame goes out and lime water turns milky'] },
          { name: 'Reversible? Desirable?', fig: figGood(),
            pts: ['Can be reversed: melting ice, boiling water, folding paper', 'Cannot be reversed: chopping vegetables, popcorn, ripening, burning paper', 'The same change can be good or bad: decay spoils stored food but makes compost'] },
          { name: 'Weathering and erosion', fig: figWeather(),
            pts: ['Weathering: rocks break down by heat and cold, roots and ice in cracks (physical) and by chemical changes', 'Black basalt with iron gets a red layer of iron oxide: a chemical change', 'Erosion: wind and water carry the pieces (sediments) away: a physical change', 'It takes thousands of years; weathering finally makes soil'] }
        ] }
      ],
      boxes: [
        { kind: 'key', title: 'The one question', items: ['Has a new substance formed? Yes: chemical. No: physical', 'Test for carbon dioxide: clear lime water turns milky', 'Fire needs fuel, oxygen and heat'] },
        { kind: 'mistake', title: 'Common mistakes', items: ['Saying a change that cannot be reversed must be chemical: crushed chalk and chopped carrots are physical', 'Calling boiling water chemical because steam looks new: it is still water', 'Thinking any bubbles mean a chemical change: blowing into tap water makes nothing new', 'Thinking a chemical change needs a flame: rusting has none'] },
        { kind: 'tip', title: 'Safety', items: ['Fire experiments are done only by a teacher', 'If clothes catch fire, wrap the person in a cotton blanket, never a synthetic one', 'Do not fan a fire or run: it gives the fire more air'] }
      ]
    },

    tips: {
      title: 'Changes Around Us: Physical and Chemical',
      tagline: 'One question decides it: is something new formed?',
      about: { text: 'Things around us keep changing. In a <b>physical change</b> only the shape, size or state changes, and the substance stays the same. In a <b>chemical change</b> one or more <b>new substances</b> are formed by a chemical reaction. Rusting, burning, curd setting and lime water turning milky are chemical. Melting, folding, tearing and crushing are physical.', fig: figAsk() },
      example: { text: 'A candle burns. Sort each step. Heat melts the solid wax: physical (only the state changes). The liquid wax climbs the wick and turns into vapour: physical. The wax vapour burns with oxygen and gives carbon dioxide, heat and light: chemical. Drips cool and turn solid: physical. So one process can have both kinds of change.', fig: figCandle() },
      remember: ['New substance formed means chemical change; nothing new means physical change', 'Lime water turns milky with carbon dioxide', 'Rust is iron oxide; it needs air and water', 'Combustion needs fuel, oxygen and the ignition temperature'],
      tips: [
        { icon: 'search', col: 'navy', title: 'Ask the one question', how: 'Do not look at how big or how fast the change is. Ask only: has a new substance formed? If yes, it is chemical. If no, it is physical.', fig: figPhys(),
          ex: ['Tearing paper: still paper, so physical', 'Milk to curd: curd is new (new taste and smell), so chemical'] },
        { icon: 'eye', col: 'or', title: 'Look for the signs', how: 'A new gas, a new colour, heat or light, or a new smell are clues that a new substance may have formed. Then check that something new really is there.',
          ex: ['Magnesium burns: light, heat and a white powder: chemical', 'Ice melting: no new colour, no gas, still water: physical'] },
        { icon: 'flask', col: 'teal', title: 'Prove the gas with lime water', how: 'Fizzing tells you a gas is made, but not which gas. Pass the gas into clear lime water. If it turns milky, the gas is carbon dioxide.', fig: figFizz(),
          ex: ['Baking soda + lemon juice fizzes; lime water turns milky: CO₂', 'Fizzing but lime water stays clear: some other gas'] },
        { icon: 'loop', col: 'ok', title: 'Reversible is a different question', how: 'Asking "can it be undone?" is not the same as asking "is it chemical?". Many physical changes cannot be reversed. Sort a change both ways, one question at a time.', fig: figSort(),
          ex: ['Crushed chalk: cannot be reversed, still physical', 'Burnt paper: cannot be reversed, chemical'] },
        { icon: 'flame', col: 'amber', title: 'Fire triangle: remove one side', how: 'Every fire needs fuel, oxygen and heat. To put out a fire, take away one of them: move the fuel away, cut off the air, or cool the fuel below its ignition temperature.', fig: figTriangle(),
          ex: ['Tumbler over a candle: cuts off oxygen', 'Water on burning wood: takes away heat', 'Paper in a room does not burn: it is not hot enough yet'] },
        { icon: 'drop', col: 'vio', title: 'Rust needs air and water', how: 'Compare two iron bolts: one in a dry closed jar, one on wet cotton in an open dish. Only the one with air and water together turns brown in a week.', fig: figBolts(),
          ex: ['Brown deposits on a cycle handle in the monsoon: rust', 'Rust weakens iron, so it is an undesirable change'] },
        { icon: 'globe', col: 'navy', title: 'Slow changes in nature', how: 'Weathering breaks rocks; erosion carries the pieces. Breaking and carrying are physical. A red iron oxide layer forming on rock is chemical.', fig: figWeather(),
          ex: ['River pebbles are smooth: water rolls and rubs them (erosion)', 'Roots cracking a rock: physical weathering'] }
      ],
      types: { title: 'Ways to sort a change', items: [
        { name: 'Physical or chemical', note: 'is a new substance formed?', fig: figAsk() },
        { name: 'Reversible or not', note: 'can we get the starting material back?' },
        { name: 'Desirable or undesirable', note: 'do we want it here?', fig: figGood() },
        { name: 'Fast or slow', note: 'popcorn popping in seconds; rock to soil in thousands of years' }
      ] },
      checklist: ['Can you give three physical and three chemical changes from your home?', 'Can you write the word equation for lime water and carbon dioxide?', 'Can you explain why rusting is chemical though it has no flame?', 'Can you name the three sides of the fire triangle and one way to remove each?', 'Can you sort the steps of a burning candle into physical and chemical?', 'Can you tell weathering from erosion?'],
      motto: 'Something new? Chemical. Same stuff, new look? Physical.'
    }
  };
})();
