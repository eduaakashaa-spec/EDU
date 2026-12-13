/* Science Studio (CBSE Class 10), Chapter 13 Our Environment: Quick sheet, Tips and tricks and Infographic
   (drawn by static/js/studio_extras.js with the figure kit static/js/studio_figs.js; shapes in tools/studio_extras/check.js).
   NCERT Science Class 10 (rationalised), Chapter 13. Arrows in food chains and webs point from the eaten to the eater, the way energy flows.
   The pyramid uses the 10 per cent law with round figures; magnification is shown by dot density only, since NCERT gives no figures for it. */
(function () {
  var F = window.SX_FIG, C = F.C;
  function T(x, y, t, o) { return F.lab(x, y, t, Object.assign({ s: 11, c: C.navy, b: 1 }, o || {})); }
  function box(cx, cy, w, h, t, fill, c, o) {
    o = o || {};
    return F.rect(cx - w / 2, cy - h / 2, w, h, { fill: fill, c: c, w: 1.4, r: 6 }) + T(cx, cy + 0.5, t, { s: o.s || 9.5, c: c, b: o.b == null ? 1 : o.b });
  }
  function arr(x1, y1, x2, y2, c, o) { o = o || {}; return F.arrow(x1, y1, x2, y2, { c: c || C.ink, w: o.w || 1.5, h: o.h || 5, dash: o.dash }); }
  var GREEN = '#e3f3ea', AMB = '#fff1d6', RED = '#fbe3e3', BLUE = '#eef3fd';

  // ---- figures (each a function, so every place gets its own copy)
  function figComponents() {
    return F.svg(200, 110, F.grid(4, 4, [96, 96], 18, [['Biotic (living)', 'Abiotic'], ['producers', 'sunlight'], ['consumers', 'temperature'], ['decomposers', 'rainfall, wind'], ['', 'soil, minerals']]) +
      T(100, 104, 'they interact as one ecosystem', { s: 9, b: 0, c: C.ink }), 'components of an ecosystem: biotic producers, consumers and decomposers; abiotic sunlight, temperature, rainfall, wind, soil and minerals');
  }
  function figCycle() {
    var s = '<circle cx="16" cy="16" r="9" fill="#ffd27a" stroke="' + C.amber + '" stroke-width="1.4"/>' + arr(27, 18, 64, 20, C.amber);
    s += box(100, 22, 68, 18, 'producers', GREEN, C.ok) + box(160, 60, 70, 18, 'consumers', AMB, C.amber) + box(100, 98, 76, 18, 'decomposers', BLUE, C.navy) + box(40, 60, 72, 18, 'soil nutrients', '#f3ece2', C.mut, { s: 9 });
    s += arr(130, 31, 150, 50, C.ink) + arr(150, 70, 132, 88, C.ink) + arr(66, 90, 50, 70, C.ink) + arr(50, 50, 68, 32, C.ink) + arr(100, 32, 100, 88, C.mut, { dash: 1 });
    s += T(146, 36, 'eaten', { s: 8.5, b: 0, c: C.ink, a: 'start' }) + T(146, 88, 'remains', { s: 8.5, b: 0, c: C.ink, a: 'start' }) + T(52, 86, 'decay', { s: 8.5, b: 0, c: C.ink, a: 'end' });
    return F.svg(200, 112, s, 'decomposers in an ecosystem: producers are eaten by consumers; decomposers break down the dead remains of both into simple substances that return to the soil and are used again by plants');
  }
  function figChain() {
    var s = '<circle cx="12" cy="30" r="8" fill="#ffd27a" stroke="' + C.amber + '" stroke-width="1.4"/>' + arr(21, 30, 30, 30, C.amber);
    s += box(52, 30, 42, 20, 'grass', GREEN, C.ok) + arr(73, 30, 91, 30) + box(112, 30, 42, 20, 'deer', AMB, C.amber) + arr(133, 30, 151, 30) + box(172, 30, 42, 20, 'lion', RED, C.bad);
    s += T(52, 52, 'T1', { s: 9.5, c: C.ok }) + T(52, 63, 'producer', { s: 8.5, b: 0, c: C.ink }) + T(112, 52, 'T2', { s: 9.5, c: C.amber }) + T(112, 63, 'herbivore', { s: 8.5, b: 0, c: C.ink }) + T(172, 52, 'T3', { s: 9.5, c: C.bad }) + T(172, 63, 'carnivore', { s: 8.5, b: 0, c: C.ink });
    s += T(100, 86, 'arrow: from the eaten to the eater', { s: 9, c: C.navy });
    return F.svg(200, 94, s, 'a food chain: grass, a producer at the first trophic level, is eaten by deer, a herbivore at the second, which is eaten by the lion, a carnivore at the third');
  }
  // energy flow down the levels; each level loses most of its energy as heat; about 1 per cent of sunlight is captured, about 10 per cent passes on
  function figFlow() {
    var s = '<circle cx="18" cy="20" r="10" fill="#ffd27a" stroke="' + C.amber + '" stroke-width="1.4"/>' + arr(30, 20, 52, 20, C.amber) + T(41, 10, '1%', { s: 9.5, c: C.amber });
    var ys = [20, 52, 84], names = ['plants', 'herbivores', 'carnivores'], fills = [GREEN, AMB, RED], cs = [C.ok, C.amber, C.bad];
    ys.forEach(function (y, i) {
      s += box(88, y, 70, 18, names[i], fills[i], cs[i]) + arr(124, y, 150, y, C.bad, { w: 1.3, h: 4.5 }) + T(154, y, 'heat', { s: 9, b: 0, c: C.bad, a: 'start' });
      if (i < 2) s += arr(88, y + 10, 88, ys[i + 1] - 10) + T(80, (y + ys[i + 1]) / 2, '10%', { s: 9.5, c: C.navy, a: 'end' });
    });
    s += box(88, 116, 98, 16, 'decomposers', BLUE, C.navy) + arr(88, 94, 88, 107, C.mut, { dash: 1 }) + T(140, 116, 'dead remains', { s: 8.5, b: 0, c: C.mut, a: 'start' });
    return F.svg(200, 128, s, 'flow of energy: plants capture about 1 per cent of sunlight; about 10 per cent passes from one level to the next and the rest is lost as heat; energy flows one way only');
  }
  function figPyramid() {
    var s = '', ws = [150, 112, 74, 36], cx = 80, fills = [GREEN, AMB, '#fde0cc', RED], cs = [C.ok, C.amber, C.or, C.bad], vals = ['10 000 J', '1000 J', '100 J', '10 J'], i;
    for (i = 0; i < 4; i++) {
      var y = 86 - i * 18;
      s += F.rect(cx - ws[i] / 2, y, ws[i], 18, { fill: fills[i], c: cs[i], w: 1.4 }) + T(cx, y + 9.5, vals[i], { s: 9.5, c: C.ink }) + T(cx + ws[i] / 2 + 6, y + 9.5, 'T' + (i + 1), { s: 9.5, c: cs[i], a: 'start' });
    }
    s += T(100, 14, 'about 10% passes up each step', { s: 9.5, c: C.navy });
    return F.svg(200, 110, s, 'pyramid of energy: producers 10 000 joules, herbivores 1000, carnivores 100, top carnivores 10; about 10 per cent passes up each step');
  }
  function figWeb() {
    var N = { grass: [100, 106], grasshopper: [36, 76], rabbit: [100, 76], mouse: [164, 76], frog: [26, 44], snake: [76, 44], hawk: [100, 12] }, s = '';
    [['grass', 'grasshopper'], ['grass', 'rabbit'], ['grass', 'mouse'], ['grasshopper', 'frog'], ['frog', 'snake'], ['mouse', 'snake'], ['rabbit', 'hawk'], ['snake', 'hawk'], ['mouse', 'hawk']].forEach(function (e) {
      var a = N[e[0]], b = N[e[1]], dx = b[0] - a[0], dy = b[1] - a[1], L = Math.sqrt(dx * dx + dy * dy), k1 = 9 / L, k2 = 9 / L;
      s += arr(a[0] + dx * k1, a[1] + dy * k1, b[0] - dx * k2, b[1] - dy * k2, C.mut, { w: 1.2, h: 4.5 });
    });
    Object.keys(N).forEach(function (k) {
      var c = k === 'grass' ? C.ok : (k === 'hawk' ? C.bad : (k === 'frog' || k === 'snake' ? C.or : C.amber)), w = k.length * 5.4 + 10;
      s += F.rect(N[k][0] - w / 2, N[k][1] - 7, w, 14, { fill: '#ffffff', c: c, w: 1.2, r: 7 }) + T(N[k][0], N[k][1] + 0.5, k, { s: 9, c: c });
    });
    return F.svg(200, 116, s, 'a food web: grass is eaten by grasshoppers, rabbits and mice; frogs eat grasshoppers; snakes eat frogs and mice; the hawk eats rabbits, mice and snakes');
  }
  function figMagnify() {
    var xs = [28, 76, 124, 172], ns = [2, 5, 12, 26], names = ['water', 'plants', 'fish', 'birds'], s = '', i, k;
    for (i = 0; i < 4; i++) {
      var x0 = xs[i] - 18;
      s += F.rect(x0, 18, 36, 62, { fill: i ? '#f7f4ee' : BLUE, c: C.mut, w: 1.2, r: 4 });
      for (k = 0; k < ns[i]; k++) s += F.dot(x0 + 5 + ((k * 13 + i * 7) % 27), 23 + ((k * 19 + i * 5) % 53), C.bad, 2);
      s += T(xs[i], 92, names[i], { s: 9.5, c: C.navy });
      if (i < 3) s += arr(xs[i] + 20, 49, xs[i + 1] - 20, 49, C.ink, { w: 1.3, h: 4.5 });
    }
    s += T(100, 108, 'pesticide builds up at each level', { s: 9.5, c: C.bad });
    return F.svg(200, 114, s, 'biological magnification: a non-biodegradable pesticide becomes more concentrated at each step of the food chain, from water to plants to fish to birds');
  }
  function figOzone() {
    var s = '<path d="M10 120 A150 150 0 0 1 190 120 Z" fill="' + C.ok2 + '" stroke="' + C.ok + '" stroke-width="1.4"/>';
    s += '<path d="M4 93.7 A175 175 0 0 1 196 93.7" fill="none" stroke="' + C.amber + '" stroke-width="9" stroke-opacity="0.55"/>';
    s += '<circle cx="14" cy="14" r="9" fill="#ffd27a" stroke="' + C.amber + '" stroke-width="1.4"/>';
    [[26, 18, 56, 64], [32, 10, 80, 59.6], [44, 6, 104, 58.5]].forEach(function (a) { s += arr(a[0], a[1], a[2], a[3], C.vio, { w: 1.5, h: 5 }); });
    s += T(124, 22, 'UV rays', { s: 9.5, c: C.vio, a: 'start' }) + T(196, 50, 'ozone layer', { s: 9.5, c: C.amber, a: 'end' }) + T(100, 106, 'Earth', { s: 10, c: C.ok });
    return F.svg(200, 120, s, 'the ozone layer high in the atmosphere absorbs most of the harmful ultraviolet radiation from the Sun before it reaches the Earth');
  }
  function figCFC() {
    var s = '<path d="M4 50 Q100 10 196 50" fill="none" stroke="' + C.amber + '" stroke-width="9" stroke-opacity="0.55"/>';
    s += '<path d="M78 34 Q100 28.5 122 34" fill="none" stroke="#ffffff" stroke-width="6"/><path d="M78 34 Q100 28.5 122 34" fill="none" stroke="' + C.amber + '" stroke-width="2" stroke-dasharray="3 4"/>';
    s += T(100, 16, 'thinning', { s: 9.5, c: C.bad });
    s += F.rect(30, 78, 34, 30, { fill: '#e2e6ee', c: C.navy, w: 1.4, r: 3 }) + T(47, 93, 'fridge', { s: 8.5, b: 0, c: C.ink }) + F.rect(140, 82, 20, 26, { fill: '#e2e6ee', c: C.navy, w: 1.4, r: 3 }) + T(150, 74, 'extinguisher', { s: 8.5, b: 0, c: C.ink });
    s += arr(56, 74, 84, 44, C.bad, { dash: 1 }) + arr(146, 66, 116, 44, C.bad, { dash: 1 }) + T(100, 70, 'CFCs', { s: 10.5, c: C.bad });
    return F.svg(200, 112, s, 'ozone depletion: CFCs released from refrigerants and fire extinguishers rise and thin the ozone layer');
  }
  function figBins() {
    var s = '';
    [[14, 'biodegradable', C.ok, GREEN, ['peels', 'paper', 'leaves', 'cotton']], [108, 'non-biodegradable', C.bad, RED, ['plastic', 'glass', 'metal cans', 'DDT']]].forEach(function (b) {
      var x = b[0];
      s += F.poly([[x, 32], [x + 78, 32], [x + 72, 102], [x + 6, 102]], { fill: b[3], c: b[2], w: 1.4 }) + F.rect(x - 3, 26, 84, 6, { fill: b[2], c: b[2], w: 1, r: 2 });
      s += T(x + 39, 14, b[1], { s: 9.5, c: b[2] });
      b[4].forEach(function (t, i) { s += T(x + 39, 48 + i * 14, t, { s: 9.5, b: 0, c: C.ink }); });
    });
    return F.svg(200, 108, s, 'waste sorted into biodegradable (peels, paper, leaves, cotton) and non-biodegradable (plastic, glass, metal cans, DDT)');
  }

  window.SX = {
    studio: 'science10', id: 'ch13',

    sheet: {
      title: 'Our Environment',
      sub: 'Ecosystems, food chains and webs, the flow of energy and the 10 per cent law, biological magnification, the ozone layer and managing waste, on one page.',
      parts: [
        { name: 'Ecosystem and food chains', panels: [
          { name: 'What is an ecosystem?', fig: figComponents(),
            pts: ['All the living things of an area together with its non-living parts', 'Natural: forests, ponds, lakes', 'Human-made (artificial): gardens, crop fields, an aquarium'] },
          { name: 'Producers, consumers, decomposers', fig: figCycle(),
            pts: ['Producers: green plants and blue-green algae make food by photosynthesis', 'Consumers: herbivores, carnivores, omnivores, parasites', 'Decomposers (bacteria, fungi) break dead remains into simple substances', 'Without them, dead matter would pile up and nutrients would not return to the soil'] },
          { name: 'Food chain and trophic levels', fig: figChain(),
            pts: ['A series of organisms each eating the one before', 'Each step is a trophic level: producers are the first', 'Food chains usually have only three or four steps'] },
          { name: 'Flow of energy', fig: figFlow(),
            pts: ['Plants capture about $1\\%$ of the sunlight that falls on their leaves', 'At each level much of the energy is used up or lost as heat', 'Energy flows one way: it never comes back to the plants'] },
          { name: 'The 10 per cent law', fig: figPyramid(), f: ['$E_{n+1} \\approx \\dfrac{E_n}{10}$'],
            pts: ['Only about $10\\%$ of the energy passes to the next level', 'So upper levels have less energy and fewer individuals', 'This is why food chains are short'] },
          { name: 'Food web', fig: figWeb(),
            pts: ['Food chains linked together, since most animals eat more than one kind of food', 'More stable than a single chain (enrichment)'] },
          { name: 'Biological magnification', fig: figMagnify(),
            pts: ['Pesticides wash into soil and water and enter plants and animals', 'They are not degradable, so they build up at each trophic level', 'Humans, at the top of the food chain, get the highest concentration'] }
        ] },
        { name: 'Our activities and the environment', panels: [
          { name: 'The ozone layer', fig: figOzone(), f: ['$\\text{O}_2 \\xrightarrow{\\text{UV}} \\text{O} + \\text{O}$', '$\\text{O} + \\text{O}_2 \\rightarrow \\text{O}_3$'],
            pts: ['Ozone, $\\text{O}_3$, is three atoms of oxygen', 'High in the atmosphere it shields the Earth from the Sun\'s UV radiation', 'UV causes skin cancer; at ground level ozone itself is a deadly poison'] },
          { name: 'Ozone depletion', fig: figCFC(),
            pts: ['Ozone began to drop sharply in the 1980s', 'Linked to CFCs, used as refrigerants and in fire extinguishers', 'In $1987$ UNEP got an agreement to freeze CFC production at $1986$ levels'] },
          { name: 'Biodegradable or not', fig: figBins(),
            pts: ['Biodegradable: broken down by bacteria and other saprophytes', 'Non-biodegradable: plastics, glass, metals, DDT stay for a long time', 'They harm the members of the ecosystem'] },
          { name: 'Managing our garbage',
            pts: ['Sort waste at home into separate bins for biodegradable and non-biodegradable', 'Compost the biodegradable part; send the rest for recycling', 'Disposable clay cups (kulhads) seem harmless, but making millions of them strips fertile topsoil', 'Paper and cloth bags are better than plastic bags'] }
        ] }
      ],
      boxes: [
        { kind: 'trick', title: 'Quick tricks', items: ['Arrow points to the eater: the way energy goes', 'Divide by 10 for each step up; multiply by 10 for each step down', 'Producers are always T1', 'Two ozone steps: split $\\text{O}_2$, then join $\\text{O} + \\text{O}_2$'] },
        { kind: 'mistake', title: 'Common mistakes', items: ['Drawing food-chain arrows from the eater to the eaten', 'Saying energy flows in a cycle: it flows one way; nutrients cycle', 'Calling an aquarium or a crop field a natural ecosystem', 'Saying ozone is useful everywhere: at ground level it is poisonous'] },
        { kind: 'key', title: 'Numbers to know', items: ['About $1\\%$ of sunlight captured by plants', 'About $10\\%$ passed to the next level', '$3$ or $4$ steps in a food chain', '$1987$: UNEP agreement on CFCs'] }
      ]
    },

    tips: {
      title: 'Our Environment',
      tagline: 'Energy flows one way and shrinks tenfold each step; harmful chemicals grow at each step.',
      about: { text: 'An <b>ecosystem</b> is living things together with the non-living world around them. Energy from the Sun enters through <b>producers</b>, passes up <b>food chains</b> and <b>webs</b>, and is lost as heat at each step, so only about <b>10%</b> moves up. <b>Decomposers</b> return nutrients to the soil. Human activity harms the system: pesticides build up in food chains, CFCs thin the <b>ozone layer</b>, and <b>non-biodegradable</b> waste piles up.', fig: figCycle() },
      example: { text: 'Plants store $10\\,000$ J. By the 10 per cent law the herbivores get about $1000$ J, the carnivores about $100$ J and the top carnivores about $10$ J.', fig: figPyramid() },
      remember: ['Plants capture about $1\\%$ of sunlight; about $10\\%$ passes up each step', 'Energy flows one way; nutrients go round through decomposers', 'Ozone high up protects us from UV; CFCs destroy it'],
      tips: [
        { icon: 'scale', col: 'navy', title: 'Divide by ten', how: 'Going up one trophic level, divide the energy by 10. Going down, multiply by 10.', fig: figPyramid(),
          ex: ['$1\\,000\\,000$ J of sunlight on leaves: plants keep about $10\\,000$ J ($1\\%$)', 'A carnivore at T3 has $20$ J: the plants at T1 had about $2000$ J'] },
        { icon: 'swap', col: 'or', title: 'Arrows point to the eater', how: 'An arrow in a food chain shows where the energy goes, so it points from the food to the animal that eats it.', fig: figChain(),
          ex: ['grass $\\rightarrow$ deer $\\rightarrow$ lion', 'Never lion $\\rightarrow$ deer'] },
        { icon: 'layers', col: 'ok', title: 'Counting trophic levels', how: 'Start at the producer as T1 and count each arrow. Herbivores are primary consumers (T2), small carnivores T3, large carnivores T4.', fig: figWeb(),
          ex: ['grass $\\rightarrow$ grasshopper $\\rightarrow$ frog $\\rightarrow$ snake $\\rightarrow$ hawk', 'The frog is T3 and the snake T4'] },
        { icon: 'flame', col: 'vio', title: 'Why chains are short', how: 'About $90\\%$ of the energy is lost at every step, mostly as heat. After three or four steps too little is left to support another level.', fig: figFlow(),
          ex: ['After $4$ levels only $\\dfrac{1}{1000}$ of the plants\' energy is left', 'More individuals at the lower levels'] },
        { icon: 'drop', col: 'teal', title: 'Poisons climb the chain', how: 'A chemical that cannot be broken down stays in the body. Each animal eats many of the level below, so the amount builds up at each step.', fig: figMagnify(),
          ex: ['Pesticide on crops: soil and water, then plants, fish, birds', 'Humans at the top get the most'] },
        { icon: 'globe', col: 'amber', title: 'Two steps make ozone', how: 'UV light splits an oxygen molecule into two atoms; each atom joins another oxygen molecule to give ozone.', fig: figOzone(),
          ex: ['$\\text{O}_2 \\xrightarrow{\\text{UV}} \\text{O} + \\text{O}$, then $\\text{O} + \\text{O}_2 \\rightarrow \\text{O}_3$', 'Protects us high up; poisonous at ground level'] },
        { icon: 'leaf', col: 'navy', title: 'Can microbes eat it?', how: 'If bacteria and other saprophytes can break it down, it is biodegradable. If not, it lasts for years and harms the ecosystem.', fig: figBins(),
          ex: ['Biodegradable: peels, paper, cotton, leather, leaves', 'Non-biodegradable: plastic, glass, aluminium cans, DDT'] },
        { icon: 'check', col: 'or', title: 'Answer with reasons', how: 'Questions on decomposers, ozone and waste carry marks for the reason. Give the effect and the cause together.', fig: figCFC(),
          ex: ['No decomposers: dead matter piles up; nutrients do not return to the soil', 'Ozone loss: more UV reaches us, more skin cancer'] }
      ],
      types: { title: 'Common board questions', items: [
        { name: 'Energy numericals', note: 'Find the energy at a level with the 10 per cent law', fig: figPyramid() },
        { name: 'Food chain and web', note: 'Draw with arrows, name the trophic levels', fig: figChain() },
        { name: 'Ozone and waste', note: 'Equations, CFCs, UNEP 1987, biodegradable or not', fig: figOzone() }
      ] },
      checklist: ['Can you name the biotic and abiotic parts of an ecosystem and give artificial examples?', 'Can you explain the role of decomposers?', 'Can you draw a food chain with trophic levels and use the 10 per cent law?', 'Can you explain why energy flow is one way and why food chains are short?', 'Can you explain biological magnification, ozone formation and depletion, and biodegradable waste?'],
      motto: 'Energy flows one way; share the planet and sort the waste.'
    },

    map: {
      title: 'Our Environment',
      theme: 'Energy flows one way; matter goes round',
      big: 'In an ecosystem, energy from the Sun enters through producers and flows one way up food chains, losing about nine tenths at each step. Matter goes round, returned to the soil by decomposers. Human activities upset the system: pesticides build up in food chains, CFCs thin the ozone layer, and non-biodegradable waste piles up.',
      hub: { name: 'Ecosystem', fig: figFlow(), f: ['Plants capture about $1\\%$ of sunlight', 'About $10\\%$ passes up each level', 'Energy one way; nutrients cycle'] },
      nodes: [
        { name: 'Components', fig: figComponents(), key: 'biotic and abiotic', note: 'Natural and artificial ecosystems.' },
        { name: 'Decomposers', fig: figCycle(), key: 'bacteria and fungi', note: 'Return nutrients to the soil.' },
        { name: 'Food chain', fig: figChain(), key: 'trophic levels', note: 'Usually three or four steps.' },
        { name: 'Food web', fig: figWeb(), key: 'linked chains', note: 'Animals eat more than one food.' },
        { name: '10 per cent law', fig: figPyramid(), key: '$10\\%$ passes on', note: 'Fewer individuals higher up.' },
        { name: 'Biological magnification', fig: figMagnify(), key: 'builds up the chain', note: 'Humans at the top get the most.' },
        { name: 'Ozone layer', fig: figOzone(), key: '$\\text{O}_3$ blocks UV', note: 'Thinned by CFCs; UNEP 1987.' },
        { name: 'Waste', fig: figBins(), key: 'biodegradable or not', note: 'Sort, compost, recycle.' }
      ],
      links: [[2, 3, 'linked into'], [2, 4, 'energy obeys'], [2, 5, 'chemicals build up in'], [0, 1, 'living parts include'], [1, 7, 'can break down only'], [4, 2, 'keeps short']],
      flow: { title: 'How to answer an energy question', steps: ['Draw the food chain with arrows to the eater', 'Label the trophic levels from T1', 'Use $1\\%$ for sunlight to plants', 'Divide by 10 for each step up', 'State the answer with the unit, in joules'] },
      numbers: [['$1\\%$', 'of sunlight captured by plants'], ['$10\\%$', 'passed to the next level'], ['$3$ to $4$', 'steps in a food chain'], ['$1987$', 'UNEP freezes CFC production at $1986$ levels']],
      connect: { before: ['Class 7 and 8: nutrition in plants, microorganisms'], after: ['Class 12 Biology: ecosystems and environmental issues'] }
    }
  };
})();
