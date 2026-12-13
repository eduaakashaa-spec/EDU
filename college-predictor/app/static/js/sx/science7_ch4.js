/* Science Studio (CBSE Class 7), Chapter 4 The World of Metals and Non-metals: Quick sheet and Tips and tricks
   (drawn by static/js/studio_extras.js with the figure kit static/js/studio_figs.js; shapes in tools/studio_extras/check.js).
   Scope: NCERT Curiosity Class 7, Chapter 4, and the lesson page static/js/science7_ch4.js. Spelling "sulfur" as in the book.
   Properties: lustre, hardness, malleability, ductility, sonority, conduction of heat and electricity; non-metals brittle and dull.
   Rusting needs both air and water (three-bottle test). Metal oxides are generally basic (magnesium oxide turns red litmus blue);
   non-metal oxides are acidic (sulfur dioxide in water turns blue litmus red). Burning magnesium and sulfur are teacher
   demonstrations: the magnesium flame is dazzling and sulfur dioxide is harmful. Only elements are metals or non-metals. No TeX. */
(function () {
  var F = window.SX_FIG, C = F.C;
  var K = { metal: '#b9c0cc', metal2: '#e6eaf1', coal: '#3b3b46', sulfur: '#f2d43d', wood: '#c99a63', rust: '#b5562a', lb: '#3f6fd8', lr: '#e0566b', copper: '#d9a066', glow: '#fff1b8', glass: '#f7faff' };
  function T(x, y, t, o) { return F.lab(x, y, t, Object.assign({ s: 11, c: C.navy, b: 1 }, o || {})); }
  function N(x, y, t, o) { return F.lab(x, y, t, Object.assign({ s: 10, c: C.ink }, o || {})); }
  function W(x1, y1, x2, y2) { return F.line(x1, y1, x2, y2, { c: C.ink, w: 1.5 }); }
  function lump(cx, cy, r, col) { return F.poly([[cx - r, cy + r * 0.3], [cx - r * 0.6, cy - r * 0.7], [cx + r * 0.2, cy - r], [cx + r, cy - r * 0.3], [cx + r * 0.8, cy + r * 0.6], [cx - r * 0.1, cy + r * 0.8]], { fill: col, c: C.navy, w: 1.1 }); }
  function hammer(x, y) { return F.rect(x - 4, y - 30, 8, 30, { fill: K.wood, c: C.navy, w: 1.1, r: 2 }) + F.rect(x - 14, y, 28, 11, { fill: K.metal, c: C.navy, w: 1.2, r: 2 }); }
  function shine(x, y) { return F.line(x - 5, y, x + 5, y, { c: '#ffffff', w: 1.6 }) + F.line(x, y - 5, x, y + 5, { c: '#ffffff', w: 1.6 }); }
  function strip(x, y, col, tip) { return F.rect(x, y, 12, 44, { fill: col, c: C.navy, w: 1, r: 2 }) + (tip ? F.rect(x, y + 30, 12, 14, { fill: tip, c: C.navy, w: 1, r: 2 }) : ''); }
  function bottle(x, y, w, h) { return F.path('M' + (x + w * 0.3) + ' ' + y + ' L' + (x + w * 0.3) + ' ' + (y + 10) + ' Q' + x + ' ' + (y + 14) + ' ' + x + ' ' + (y + 26) + ' L' + x + ' ' + (y + h - 4) + ' Q' + x + ' ' + (y + h) + ' ' + (x + 4) + ' ' + (y + h) + ' L' + (x + w - 4) + ' ' + (y + h) + ' Q' + (x + w) + ' ' + (y + h) + ' ' + (x + w) + ' ' + (y + h - 4) + ' L' + (x + w) + ' ' + (y + 26) + ' Q' + (x + w) + ' ' + (y + 14) + ' ' + (x + w * 0.7) + ' ' + (y + 10) + ' L' + (x + w * 0.7) + ' ' + y, { c: C.navy, w: 1.4 }); }
  function nail(x, y1, y2, rusty) {
    var s = F.rect(x - 2, y1, 4, y2 - y1, { fill: K.metal, c: C.ink, w: 0.8 }) + F.rect(x - 5, y1 - 3, 10, 3, { fill: K.metal, c: C.ink, w: 0.8 });
    if (rusty) [[0.3, -1], [0.5, 1], [0.7, -1], [0.85, 1]].forEach(function (p) { s += '<ellipse cx="' + (x + p[1]) + '" cy="' + Math.round(y1 + (y2 - y1) * p[0]) + '" rx="3.4" ry="2.4" fill="' + K.rust + '"/>'; });
    return s;
  }

  // ---- figures (each a function, so every place gets its own copy)
  function figShine() {
    var s = F.rect(23, 24, 70, 40, { fill: K.metal, c: C.navy, w: 1.3, r: 3 }) + F.line(33, 56, 57, 30, { c: '#ffffff', w: 3 }) + F.line(45, 58, 67, 34, { c: K.metal2, w: 2 }) + shine(79, 32);
    s += N(58, 78, 'copper, iron, aluminium', { s: 8.5 }) + T(58, 92, 'lustrous', { s: 10 });
    s += lump(148, 44, 20, K.coal) + N(148, 78, 'coal, sulfur', { s: 8.5 }) + T(148, 92, 'dull', { s: 10, c: C.mut });
    return F.svg(200, 100, s, 'metals such as copper, iron and aluminium are lustrous (shiny); coal and sulfur are dull');
  }
  function figHammer() {
    var s = hammer(50, 34) + F.rect(18, 58, 64, 6, { fill: K.metal, c: C.navy, w: 1.2, r: 1 }) + N(50, 78, 'spreads into a sheet', { s: 8.5 }) + T(50, 92, 'malleable', { s: 10, c: C.ok });
    s += hammer(150, 34) + lump(132, 60, 6, K.coal) + lump(150, 62, 5, K.coal) + lump(166, 59, 6, K.coal) + lump(178, 63, 4, K.coal) + N(150, 78, 'breaks into pieces', { s: 8.5 }) + T(150, 92, 'brittle', { s: 10, c: C.bad });
    return F.svg(200, 100, s, 'a metal hammered spreads into a thin sheet, so it is malleable; coal hammered breaks into pieces, so it is brittle');
  }
  function figWire() {
    var s = F.rect(30, 20, 50, 50, { fill: K.copper, c: C.navy, w: 1.3, r: 4 }), i;
    for (i = 0; i < 6; i++) s += F.line(30, 26 + i * 8, 80, 26 + i * 8, { c: '#b07a45', w: 1 });
    s += F.path('M80 60 Q110 66 120 48 T170 40', { c: '#b07a45', w: 2 });
    s += N(55, 84, 'drawn into wires', { s: 9 }) + T(140, 70, 'ductile', { s: 10, c: C.ok }) + N(140, 84, 'copper, aluminium', { s: 8.5 });
    return F.svg(200, 96, s, 'metals such as copper and aluminium can be drawn into long thin wires, so they are ductile');
  }
  function figBell() {
    var s = '<path d="M40 64 L40 40 Q40 18 60 18 Q80 18 80 40 L80 64 Z" fill="#e2c069" stroke="' + C.navy + '" stroke-width="1.4"/>';
    s += F.rect(34, 64, 52, 6, { fill: '#e2c069', c: C.navy, w: 1.2, r: 2 }) + F.circ(60, 76, 4, { fill: C.navy, c: C.navy, w: 1 });
    s += F.path('M90 30 q8 10 0 20', { c: C.or, w: 1.4 }) + F.path('M97 25 q11 15 0 30', { c: C.or, w: 1.4 });
    s += T(60, 92, 'rings: sonorous', { s: 9.5, c: C.ok });
    s += F.rect(130, 44, 50, 22, { fill: K.wood, c: C.navy, w: 1.2, r: 3 }) + N(155, 32, 'thud', { s: 9.5, b: 1, c: C.mut }) + T(155, 92, 'wood: dull sound', { s: 9.5, c: C.mut });
    return F.svg(200, 100, s, 'a metal bell rings when struck, so metals are sonorous; a wooden block only gives a dull thud');
  }
  function figSpoons() {
    var s = F.beakerFrag(50, 40, 80, 56, { fill: C.water, level: 0.6 });
    s += F.line(70, 90, 56, 14, { c: '#8b93a3', w: 4 }) + F.line(110, 90, 126, 14, { c: K.wood, w: 5 });
    s += F.circ(56, 14, 5, { fill: '#f6c0c0', c: C.bad, w: 1.2 }) + N(36, 14, 'hot', { s: 9.5, b: 1, c: C.bad, a: 'end' }) + N(132, 14, 'cool', { s: 9.5, b: 1, c: C.blue, a: 'start' });
    s += N(36, 52, 'steel', { s: 9, a: 'end' }) + N(140, 52, 'wood', { s: 9, a: 'start' }) + N(90, 108, 'hot water', { s: 9, c: C.mut });
    return F.svg(190, 116, s, 'a steel spoon and a wooden spoon in the same hot water: after a few minutes the top of the steel spoon is hot and the wooden one stays cool');
  }
  function figTester() {
    var s = W(26, 22, 56, 22) + F.cellSym(60, 22) + W(64, 22, 120, 22) + W(140, 22, 180, 22) + W(26, 22, 26, 66) + W(180, 22, 180, 66) + W(26, 66, 80, 66) + W(126, 66, 180, 66);
    var k, a; for (k = 0; k < 8; k++) { a = k * Math.PI / 4 + Math.PI / 8; s += F.line(130 + 13 * Math.cos(a), 22 + 13 * Math.sin(a), 130 + 17 * Math.cos(a), 22 + 17 * Math.sin(a), { c: C.amber, w: 1.3 }); }
    s += F.circ(130, 22, 10, { fill: K.glow, c: C.ink, w: 1.5 }) + F.line(122.9, 14.9, 137.1, 29.1, { c: C.ink, w: 1.4 }) + F.line(122.9, 29.1, 137.1, 14.9, { c: C.ink, w: 1.4 });
    s += F.dot(80, 66, C.ink, 2.6) + F.dot(126, 66, C.ink, 2.6) + F.rect(82, 62, 42, 8, { fill: K.copper, c: C.navy, w: 1, r: 3 });
    s += N(103, 84, 'copper wire in the gap', { s: 9 }) + T(103, 100, 'metals: lamp glows', { s: 9.5, c: C.ok });
    return F.svg(210, 108, s, 'a tester circuit: copper wire placed across the gap makes the lamp glow; metals are good conductors of electricity');
  }
  function figTable() {
    var rows = [['property', 'metals', 'non-metals'], ['shine', 'lustrous', 'dull'], ['hammer', 'malleable', 'brittle'], ['pull', 'ductile', 'not ductile'], ['strike', 'sonorous', 'dull sound'], ['heat, current', 'good conductors', 'poor conductors'], ['oxide', 'basic', 'acidic']];
    return F.svg(240, 124, F.grid(6, 4, [64, 84, 84], 16.5, rows, { s: 9 }), 'metals and non-metals compared: metals are lustrous, malleable, ductile, sonorous, good conductors with basic oxides; non-metals are dull, brittle, not ductile, not sonorous, poor conductors with acidic oxides');
  }
  function figRust() {
    var s = '', X = [14, 84, 154];
    // A: dry air (a drying agent at the bottom)
    s += bottle(X[0], 16, 44, 70) + nail(X[0] + 22, 30, 66, false);
    for (var i = 0; i < 7; i++) s += F.circ(X[0] + 6 + i * 5.3, 81, 2.2, { fill: '#ffffff', c: C.mut, w: 0.8 });
    // B: boiled water under a layer of oil (no air)
    s += '<path d="M' + X[1] + ' 54 L' + X[1] + ' 82 Q' + X[1] + ' 86 ' + (X[1] + 4) + ' 86 L' + (X[1] + 40) + ' 86 Q' + (X[1] + 44) + ' 86 ' + (X[1] + 44) + ' 82 L' + (X[1] + 44) + ' 54 Z" fill="' + C.water + '"/>' + F.rect(X[1], 48, 44, 6, { fill: '#f3d27a', c: 'none', w: 0 }) + bottle(X[1], 16, 44, 70) + nail(X[1] + 22, 30, 78, false);
    // C: water and air
    s += '<path d="M' + X[2] + ' 64 L' + X[2] + ' 82 Q' + X[2] + ' 86 ' + (X[2] + 4) + ' 86 L' + (X[2] + 40) + ' 86 Q' + (X[2] + 44) + ' 86 ' + (X[2] + 44) + ' 82 L' + (X[2] + 44) + ' 64 Z" fill="' + C.water + '"/>' + bottle(X[2], 16, 44, 70) + nail(X[2] + 22, 30, 78, true);
    s += N(36, 98, 'dry air', { s: 9 }) + N(106, 98, 'water, no air', { s: 9 }) + N(176, 98, 'water + air', { s: 9 });
    s += T(36, 112, 'no rust', { s: 9.5, c: C.ok }) + T(106, 112, 'no rust', { s: 9.5, c: C.ok }) + T(176, 112, 'rust', { s: 9.5, c: K.rust });
    s += N(118, 6, 'oil layer', { s: 8.5, a: 'start', c: C.amber }) + F.line(116, 9, 110, 48, { c: C.amber, w: 0.8 });
    return F.svg(214, 120, s, 'three bottles: a nail in dry air does not rust; a nail in boiled water under a layer of oil, with no air, does not rust; a nail in contact with both water and air rusts');
  }
  function figMg() {
    var s = F.line(14, 56, 48, 32, { c: '#9aa0ad', w: 3 }) + F.circ(52, 29, 7, { fill: '#ffffff', c: C.amber, w: 1.4 });
    var k, a; for (k = 0; k < 8; k++) { a = k * Math.PI / 4; s += F.line(52 + 9 * Math.cos(a), 29 + 9 * Math.sin(a), 52 + 14 * Math.cos(a), 29 + 14 * Math.sin(a), { c: C.amber, w: 1.2 }); }
    s += N(50, 76, 'burns with a', { s: 8.5 }) + N(50, 88, 'dazzling white flame', { s: 8.5 });
    s += F.arrow(98, 40, 118, 40, { c: C.mut, w: 1.2, h: 5 }) + '<ellipse cx="140" cy="46" rx="16" ry="5" fill="#ffffff" stroke="' + C.navy + '" stroke-width="1.1"/>' + N(140, 62, 'white powder', { s: 8.5 }) + N(140, 74, '(magnesium oxide)', { s: 8, c: C.mut });
    s += F.arrow(170, 40, 186, 40, { c: C.mut, w: 1.2, h: 5 }) + strip(196, 18, K.lr, K.lb) + N(202, 74, 'red to', { s: 8.5 }) + N(202, 86, 'blue', { s: 8.5, b: 1, c: K.lb });
    return F.svg(222, 96, s, 'magnesium ribbon burns with a dazzling white flame and leaves a white powder, magnesium oxide; its solution in water turns red litmus blue, so it is basic');
  }
  function figS() {
    var s = F.rect(20, 30, 50, 60, { fill: K.glass, c: C.navy, w: 1.4, r: 4 }) + F.line(45, 6, 45, 64, { c: C.ink, w: 1.4 }) + '<path d="M37 64 Q45 72 53 64 Z" fill="' + K.sulfur + '" stroke="' + C.navy + '" stroke-width="1"/>';
    s += '<path d="M40 60 Q36 48 44 42 Q50 50 47 60 Z" fill="' + C.or2 + '" stroke="' + C.or + '" stroke-width="1"/>' + N(45, 100, 'sulfur burns', { s: 8.5 });
    s += F.arrow(78, 50, 100, 50, { c: C.mut, w: 1.2, h: 5 }) + N(124, 38, 'sulfur dioxide', { s: 8.5, b: 1, c: C.navy }) + N(124, 50, '+ water', { s: 8.5 }) + N(124, 62, '→ sulfurous acid', { s: 8.5 });
    s += F.arrow(150, 76, 166, 76, { c: C.mut, w: 1.2, h: 5 }) + strip(176, 30, K.lb, K.lr) + N(182, 86, 'blue to', { s: 8.5 }) + N(182, 98, 'red', { s: 8.5, b: 1, c: K.lr });
    return F.svg(206, 106, s, 'sulfur burns to form sulfur dioxide gas; dissolved in water it forms sulfurous acid, which turns blue litmus red, so it is acidic');
  }
  function figNeither() {
    var s = F.rect(6, 8, 92, 70, { fill: '#ffffff', c: C.navy, w: 1.2, r: 6 }) + T(52, 20, 'elements', { s: 9.5 }) + N(52, 40, 'metals: iron, gold', { s: 8.5 }) + N(52, 56, 'non-metals: sulfur,', { s: 8.5 }) + N(52, 68, 'oxygen, carbon', { s: 8.5 });
    s += F.rect(108, 8, 92, 70, { fill: C.or2, c: C.or, w: 1.2, r: 6 }) + T(154, 20, 'not elements', { s: 9.5, c: C.or }) + N(154, 40, 'wood, plastic,', { s: 8.5 }) + N(154, 56, 'glass, rubber', { s: 8.5 }) + N(154, 68, 'paper', { s: 8.5 });
    s += N(103, 92, 'only elements are metals or non-metals', { s: 8.5, b: 1, c: C.navy });
    return F.svg(206, 100, s, 'only elements are sorted into metals and non-metals; wood, plastic, glass, rubber and paper are not elements, so they are neither');
  }

  window.SX = {
    studio: 'science7', id: 'ch4',

    sheet: {
      title: 'The World of Metals and Non-metals',
      sub: 'Properties of metals and non-metals, rusting, oxides and uses, on one page.',
      parts: [
        { name: 'Properties', panels: [
          { name: 'Lustre and hardness', fig: figShine(),
            pts: ['Metals such as copper, aluminium and iron are <b>lustrous</b> (shiny) and hard', 'Non-metals such as coal and sulfur are dull', 'Not every metal is hard: sodium can be cut with a knife; mercury is a liquid'] },
          { name: 'Malleable or brittle', fig: figHammer(),
            pts: ['<b>Malleable</b>: can be beaten into thin sheets. Gold and silver are the most malleable', '<b>Brittle</b>: breaks into pieces when hammered, like coal and sulfur', 'An ironsmith beats red-hot iron into an axe'] },
          { name: 'Ductility', fig: figWire(),
            pts: ['<b>Ductile</b>: can be drawn into wires', 'Copper and aluminium wires carry electricity; steel wire ropes hold up bridges', 'Strings of the veena, sitar and guitar are metal wires'] },
          { name: 'Sonority', fig: figBell(),
            pts: ['Metals make a ringing sound when struck: they are <b>sonorous</b>', 'School bells, temple bells and ghungroos are made of metal'] },
          { name: 'Conduction of heat', fig: figSpoons(),
            pts: ['Transfer of heat from one point of a material to another is <b>conduction</b>', 'Metals are good conductors of heat; wood is a poor conductor', 'So pans are metal and their handles are wood or plastic'] },
          { name: 'Conduction of electricity', fig: figTester(),
            pts: ['Aluminium foil, an iron nail and copper wire make the lamp glow', 'Sulfur, coal, dry wood, rubber and nylon do not', 'Metals are good conductors of electricity'] },
          { name: 'Metals and non-metals compared', fig: figTable(), wide: true,
            pts: ['Non-metals are generally dull, brittle, not sonorous and poor conductors', 'Most non-metals do not react with water'] }
        ] },
        { name: 'Reactions and uses', panels: [
          { name: 'Rusting', fig: figRust(),
            pts: ['Iron needs <b>both air and water</b> (moist air) to rust', 'Rust is a brown deposit on iron', 'Corrosion: slow damage of a metal surface by air, water or other substances. Copper turns green, silver turns black'] },
          { name: 'Stopping rust', f: ['paint · oil · grease · zinc coating (galvanisation)'],
            pts: ['Each one keeps air and water away from the iron', 'The Iron Pillar of Delhi, over 1600 years old, has barely any rust'] },
          { name: 'Metal oxides are basic', given: 'teacher demonstration', fig: figMg(), f: ['magnesium + oxygen → magnesium oxide'],
            pts: ['The solution of magnesium oxide in water turns red litmus blue', 'Oxides of metals are generally <b>basic</b>', 'Do not stare at the dazzling flame'] },
          { name: 'Non-metal oxides are acidic', given: 'teacher demonstration', fig: figS(), f: ['sulfur + oxygen → sulfur dioxide', 'sulfur dioxide + water → sulfurous acid'],
            pts: ['Oxides of non-metals are <b>acidic</b>: blue litmus turns red', 'Sulfur dioxide is harmful: burn sulfur only in a well-ventilated place'] },
          { name: 'Storing reactive elements',
            pts: ['Sodium reacts vigorously with air and water, so it is stored in <b>kerosene</b>', 'Phosphorus catches fire in air, so it is stored in <b>water</b>'] },
          { name: 'Elements, and what is neither', fig: figNeither(),
            pts: ['An <b>element</b> cannot be broken down into simpler substances; 118 are known', 'Wood, plastic and glass are not elements, so they are neither metals nor non-metals'] },
          { name: 'Non-metals we need',
            pts: ['Oxygen: we breathe it. Carbon: in all living things', 'Nitrogen: fertilisers for plants. Chlorine: purifies water. Iodine: antiseptic for wounds'] }
        ] }
      ],
      boxes: [
        { kind: 'trick', title: 'Quick tricks', items: ['Malleable: think mallet, a hammer, so sheets. Ductile: drawn into wires', 'Metal oxide: basic. Non-metal oxide: acidic', 'Rust needs two things: air AND water. Take either away and iron stays safe'] },
        { kind: 'mistake', title: 'Common mistakes', items: ['Mixing up malleable (sheets) and ductile (wires)', 'Saying iron rusts in water alone: boiled water under oil gives no rust', 'Calling wood, plastic or glass non-metals: they are not elements', 'Saying all metals are hard solids: sodium is soft and mercury is a liquid', 'Saying metal oxides are acidic: they are generally basic'] },
        { kind: 'key', title: 'Words to know', items: ['Lustre: shine', 'Sonorous: makes a ringing sound when struck', 'Galvanisation: coating iron with zinc to stop rust'] }
      ]
    },

    tips: {
      title: 'The World of Metals and Non-metals',
      tagline: 'Shine it, hammer it, ring it, heat it, test it.',
      about: { text: '<b>Metals</b> such as iron, copper, aluminium and gold are lustrous, malleable, ductile and sonorous, and they conduct heat and electricity well. <b>Non-metals</b> such as sulfur, carbon and oxygen are usually dull and brittle, and conduct poorly. Iron rusts in moist air. Metal oxides are generally basic; non-metal oxides are acidic.', fig: figTable() },
      example: { text: 'Sort four objects: an iron nail, a lump of coal, a copper wire and a piece of sulfur. Hammer test: the nail and wire bend and flatten; coal and sulfur break, so they are brittle. Tester: the nail and wire make the lamp glow; coal and sulfur do not. So the iron nail and copper wire are metals; coal (carbon) and sulfur are non-metals.', fig: figHammer() },
      remember: ['Metals: lustrous, malleable, ductile, sonorous, good conductors', 'Rusting needs air and water together', 'Metal oxides basic; non-metal oxides acidic', 'Only elements are metals or non-metals'],
      tips: [
        { icon: 'scale', col: 'navy', title: 'Five quick tests', how: 'Use simple tests one by one. A metal passes almost all of them; a non-metal fails almost all.', fig: figShine(),
          ex: ['Shine? Hammer: sheet or pieces? Ring when dropped? Warm end in hot water? Lamp glows in a tester?', 'Iron nail: yes to all. Coal: no to all'] },
        { icon: 'ruler', col: 'or', title: 'Sheets or wires?', how: 'Malleable means beaten into sheets (think of a mallet). Ductile means drawn into wires.', fig: figWire(),
          ex: ['Aluminium foil for food: malleable', 'Copper wire in cables: ductile'] },
        { icon: 'drop', col: 'teal', title: 'Rust needs both', how: 'Ask two questions: is there air? is there water? Rust forms only when the answer to both is yes.', fig: figRust(),
          ex: ['Nail in dry air: no rust', 'Nail in boiled water under oil: no rust', 'Nail in water open to air: rust'] },
        { icon: 'layers', col: 'ok', title: 'Block air or water', how: 'Every way of stopping rust puts a layer between the iron and moist air.',
          ex: ['Paint on gates and grills; oil or grease on cycle chains', 'Zinc coating on iron buckets and pipes: galvanisation'] },
        { icon: 'flask', col: 'vio', title: 'Oxide plus litmus', how: 'Burn it, dissolve the oxide in water, test with litmus. Red litmus turning blue means a metal oxide; blue litmus turning red means a non-metal oxide.', fig: figMg(),
          ex: ['Magnesium oxide solution: red litmus turns blue (basic)', 'Sulfur dioxide in water: blue litmus turns red (acidic)'] },
        { icon: 'target', col: 'amber', title: 'Property matches use', how: 'For any use, name the property that makes it work.', fig: figSpoons(),
          ex: ['Cooking pan: metal conducts heat. Pan handle: wood conducts poorly', 'Bell: sonorous. Electric wire: ductile and a good conductor'] },
        { icon: 'search', col: 'navy', title: 'Is it an element?', how: 'Before calling something a metal or a non-metal, check that it is an element. Plastic is not, so it is neither.', fig: figNeither(),
          ex: ['Plastic scale: dull and does not conduct, but not a non-metal', 'Sulfur: an element and a non-metal'] },
        { icon: 'star', col: 'or', title: 'Know the odd ones', how: 'A few elements break the usual pattern, and exam questions love them.',
          ex: ['Mercury: a metal that is liquid at room temperature', 'Sodium: a metal soft enough to cut with a knife; kept in kerosene', 'Phosphorus: a non-metal kept in water'] }
      ],
      types: { title: 'Ways metals are useful', items: [
        { name: 'Malleable', note: 'foil, sheets, silver foil on sweets' },
        { name: 'Ductile', note: 'electric wires, musical strings, steel ropes' },
        { name: 'Sonorous', note: 'bells and ghungroos', fig: figBell() },
        { name: 'Good conductor', note: 'pans (heat), wires (electricity)' }
      ] },
      checklist: ['Can you define lustre, malleable, ductile, sonorous and brittle?', 'Can you describe the three-bottle rusting test and its result?', 'Can you give four ways to prevent rusting?', 'Can you say why metal oxides are basic and non-metal oxides acidic, with an example of each?', 'Can you explain why wood and plastic are neither metals nor non-metals?', 'Can you name three non-metals we need and their uses?'],
      motto: 'Shine, sheet, wire, ring, conduct: that is a metal.'
    }
  };
})();
