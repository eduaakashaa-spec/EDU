/* Physics Studio (TN Class 12), Unit 11: Recent Developments in Physics (Volume 2). Data for tnphysics12_core.js. */
(function () {
  'use strict';
  var SUP = { '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹', '-': '⁻' };
  function fm(x, d) { var p = Math.pow(10, d == null ? 2 : d), v = Math.round(x * p) / p; if (v === 0) v = 0; return String(v).replace('-', '−'); }
  function sup(n) { return String(n).split('').map(function (c) { return SUP[c] || c; }).join(''); }
  function sci(x, d) { if (x === 0) return '0'; var e = Math.floor(Math.log(Math.abs(x)) / Math.LN10 + 1e-9), m = x / Math.pow(10, e); if (Math.abs(m) >= 9.995) { m /= 10; e += 1; } return fm(m, d == null ? 2 : d) + ' × 10' + sup(e); }

  /* drawing helpers (brand palette) */
  var INK = '#0E1B3D', NAVY = '#0E3A8A', OR = '#FF6B0A', MUT = '#5A6278', GRN = '#1F8B5C', RED = '#C23A3A';
  var F = 'font-family="Plus Jakarta Sans, sans-serif"';
  function r1(v) { return Math.round(v * 10) / 10; }
  function ln(x1, y1, x2, y2, c, w, dash) { return '<line x1="' + r1(x1) + '" y1="' + r1(y1) + '" x2="' + r1(x2) + '" y2="' + r1(y2) + '" stroke="' + (c || INK) + '" stroke-width="' + (w || 2) + '"' + (dash ? ' stroke-dasharray="5 4"' : '') + '/>'; }
  function tx(x, y, s, o) { o = o || {}; return '<text x="' + r1(x) + '" y="' + r1(y) + '"' + (o.mid ? ' text-anchor="middle"' : '') + (o.end ? ' text-anchor="end"' : '') + (o.b ? ' font-weight="700"' : '') + ' fill="' + (o.c || INK) + '" font-size="' + (o.fs || 12) + '">' + s + '</text>'; }
  function arr(x1, y1, x2, y2, c, w, dash) {
    var a = Math.atan2(y2 - y1, x2 - x1), h = 9;
    var p1 = r1(x2 - h * Math.cos(a - 0.42)) + ',' + r1(y2 - h * Math.sin(a - 0.42)), p2 = r1(x2 - h * Math.cos(a + 0.42)) + ',' + r1(y2 - h * Math.sin(a + 0.42));
    return ln(x1, y1, x2 - 6 * Math.cos(a), y2 - 6 * Math.sin(a), c, w, dash) + '<polygon points="' + r1(x2) + ',' + r1(y2) + ' ' + p1 + ' ' + p2 + '" fill="' + (c || INK) + '"/>';
  }
  function box(x, y, w, h, lines, c, fill) {
    var s = '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="8" fill="' + (fill || '#fff') + '" stroke="' + (c || NAVY) + '" stroke-width="2"/>', n = lines.length, y0 = y + h / 2 - (n - 1) * 8 + 4;
    lines.forEach(function (t, i) { s += tx(x + w / 2, y0 + i * 16, t, { mid: 1, b: i === 0, c: i === 0 ? (c || NAVY) : INK, fs: i === 0 ? 13 : 11 }); });
    return s;
  }
  function dot(x, y, r, c) { return '<circle cx="' + r1(x) + '" cy="' + r1(y) + '" r="' + r + '" fill="' + (c || NAVY) + '"/>'; }
  function ring(x, y, r, c, fill) { return '<circle cx="' + r1(x) + '" cy="' + r1(y) + '" r="' + r + '" fill="' + (fill || '#fff') + '" stroke="' + (c || INK) + '" stroke-width="2"/>'; }
  function frame(w, h) { return '<svg viewBox="0 0 ' + w + ' ' + h + '" xmlns="http://www.w3.org/2000/svg" ' + F + ' font-size="12"><rect x="1" y="1" width="' + (w - 2) + '" height="' + (h - 2) + '" rx="12" fill="#FBF7EE" stroke="#E8DFC8"/>'; }

  /* size scale from an atom to a hair, on a log scale */
  var FIG_SCALE = (function () {
    var s = frame(620, 300), Y = 170;
    function X(nm) { return 40 + 90 * (Math.log(nm) / Math.LN10 + 1); }
    s += tx(310, 30, 'Sizes on a log scale: each step to the right is 10 times bigger', { mid: 1, b: 1, c: NAVY, fs: 13 });
    s += '<rect x="' + X(1) + '" y="48" width="' + (X(100) - X(1)) + '" height="' + (Y - 48) + '" fill="#FFE8D6" stroke="' + OR + '" stroke-width="1.5" stroke-dasharray="5 4"/>';
    s += tx((X(1) + X(100)) / 2, 66, 'nanoscale: 1 nm to 100 nm', { mid: 1, b: 1, c: OR, fs: 13 });
    s += ln(30, Y, 595, Y, INK, 2);
    [[0.1, '0.1 nm'], [1, '1 nm'], [10, '10 nm'], [100, '100 nm'], [1000, '1 µm'], [10000, '10 µm'], [100000, '100 µm']].forEach(function (t) {
      s += ln(X(t[0]), Y - 6, X(t[0]), Y + 6, INK, 2) + tx(X(t[0]), Y + 22, t[1], { mid: 1, fs: 11 });
    });
    [[0.2, 'atom, about 0.2 nm', 148, 'mid'], [2, 'DNA width, 2 nm', 126, 'end'], [5, 'protein, about 5 nm', 104, 'mid'], [100, 'virus, about 100 nm', 84, 'mid'], [2000, 'bacterium, about 2 µm', 222, 'mid'], [7000, 'red blood cell, 7 µm', 148, 'mid'], [80000, 'hair, about 80 µm', 248, 'end']].forEach(function (o) {
      var x = X(o[0]), up = o[2] < Y, tox = o[3] === 'end' ? x + (o[0] > 1000 ? 30 : 0) : x;
      s += ln(x, Y, x, up ? o[2] + 4 : o[2] - 13, MUT, 1, true) + dot(x, Y, 5, up && o[0] <= 100 && o[0] >= 1 ? OR : NAVY) + tx(tox, o[2], o[1], { mid: o[3] === 'mid', end: o[3] === 'end', fs: 11, b: 1 });
    });
    s += tx(310, 282, 'Smaller than 100 nm: a nano solid. Bigger than 100 nm: a bulk solid. 1 nm = 10⁻⁹ m.', { mid: 1, c: MUT, fs: 12 });
    return s + '</svg>';
  })();

  /* top-down and bottom-up */
  var FIG_TDBU = (function () {
    var s = frame(600, 310), i;
    s += tx(150, 30, 'Top-down: break big into small', { mid: 1, b: 1, c: NAVY, fs: 13 }) + tx(450, 30, 'Bottom-up: build small into big', { mid: 1, b: 1, c: OR, fs: 13 });
    s += ln(300, 44, 300, 290, '#E8DFC8', 2);
    s += '<rect x="105" y="48" width="90" height="56" rx="4" fill="#DCE5F6" stroke="' + NAVY + '" stroke-width="2"/>' + tx(150, 81, 'bulk solid', { mid: 1, b: 1, c: NAVY });
    s += arr(150, 108, 150, 142, NAVY) + tx(160, 130, 'grind, mill, etch', { c: MUT, fs: 11 });
    [[110, 150], [134, 156], [158, 148], [182, 154], [122, 172], [148, 176], [172, 170]].forEach(function (p) { s += '<rect x="' + p[0] + '" y="' + p[1] + '" width="16" height="14" rx="2" fill="#DCE5F6" stroke="' + NAVY + '" stroke-width="1.5"/>'; });
    s += tx(215, 170, 'small pieces', { c: MUT, fs: 11 });
    s += arr(150, 196, 150, 228, NAVY);
    for (i = 0; i < 9; i++) s += dot(114 + i * 9, 240 + (i % 2) * 8, 3.5, NAVY);
    s += tx(150, 272, 'nanoparticles', { mid: 1, b: 1, c: NAVY });
    for (i = 0; i < 12; i++) s += dot(400 + (i % 6) * 20, 238 + Math.floor(i / 6) * 16, 3, OR);
    s += tx(450, 284, 'atoms and molecules', { mid: 1, b: 1, c: OR });
    s += arr(450, 224, 450, 190, OR) + tx(462, 212, 'join and grow', { c: MUT, fs: 11 });
    [[415, 165], [450, 160], [485, 166]].forEach(function (c) { s += dot(c[0] - 5, c[1], 3, OR) + dot(c[0] + 5, c[1], 3, OR) + dot(c[0], c[1] - 8, 3, OR) + dot(c[0], c[1] + 6, 3, OR); });
    s += tx(450, 148, 'clusters', { mid: 1, c: MUT, fs: 11 });
    s += arr(450, 138, 450, 106, OR);
    for (i = 0; i < 19; i++) { var a = i * 2 * Math.PI / 19, rr = i % 2 ? 10 : 20; s += dot(450 + rr * Math.cos(a), 72 + rr * Math.sin(a), 3, OR); }
    s += dot(450, 72, 3, OR) + tx(490, 76, 'nanostructure', { b: 1, c: OR });
    s += tx(300, 302, 'Both routes end with particles of 1 nm to 100 nm.', { mid: 1, c: MUT, fs: 11 });
    return s + '</svg>';
  })();

  /* the parts of a robot */
  var FIG_ROBOT = (function () {
    var s = frame(620, 320);
    s += tx(310, 26, 'How the parts of a robot work together', { mid: 1, b: 1, c: NAVY, fs: 13 });
    s += box(225, 42, 170, 48, ['Power conversion', 'battery, solar, hydraulics'], OR, '#FFF4EC');
    s += box(30, 130, 140, 60, ['Sensors', 'camera, touch, heat'], NAVY);
    s += box(240, 130, 140, 60, ['Control system', 'processor + software'], NAVY);
    s += box(450, 130, 140, 60, ['Actuators', 'motors, air muscles,', 'muscle wires'], NAVY);
    s += box(30, 240, 140, 50, ['Surroundings', 'the task, objects'], GRN, '#EEF7F1');
    s += box(400, 240, 100, 50, ['Manipulator', 'arm, gripper'], NAVY);
    s += box(510, 240, 92, 50, ['Locomotion', 'legs, wheels'], NAVY);
    s += arr(100, 240, 100, 192, GRN) + tx(108, 222, 'senses', { c: GRN, fs: 11 });
    s += arr(170, 160, 238, 160, NAVY) + tx(204, 152, 'data', { mid: 1, c: MUT, fs: 11 });
    s += arr(380, 160, 448, 160, NAVY) + tx(414, 152, 'commands', { mid: 1, c: MUT, fs: 11 });
    s += arr(500, 190, 455, 238, NAVY) + arr(540, 190, 556, 238, NAVY);
    s += arr(400, 268, 172, 268, GRN, 2, true) + tx(286, 260, 'acts on', { mid: 1, c: GRN, fs: 11 });
    s += arr(310, 90, 310, 128, OR, 2, true) + arr(395, 66, 520, 128, OR, 2, true) + arr(225, 66, 100, 128, OR, 2, true);
    s += tx(310, 308, 'Orange dashed lines: energy. Solid lines: information and motion.', { mid: 1, c: MUT, fs: 11 });
    return s + '</svg>';
  })();

  /* inside the atom */
  var FIG_PART = (function () {
    var s = frame(620, 280), i;
    s += tx(310, 26, 'Zooming into matter: atom, nucleus, proton, quarks', { mid: 1, b: 1, c: NAVY, fs: 13 });
    s += ring(95, 130, 62, MUT, '#fff') + dot(95, 130, 7, OR);
    [[0.3, 62], [2.2, 62], [4.1, 62]].forEach(function (e) { s += dot(95 + e[1] * Math.cos(e[0]), 130 + e[1] * Math.sin(e[0]), 5, NAVY); });
    s += tx(95, 216, 'atom', { mid: 1, b: 1 }) + tx(95, 232, 'electrons around', { mid: 1, c: MUT, fs: 11 }) + tx(95, 246, 'a tiny nucleus', { mid: 1, c: MUT, fs: 11 });
    s += arr(162, 130, 198, 130, INK);
    s += ring(255, 130, 46, MUT, '#fff');
    [[-14, -12, 1], [8, -16, 0], [16, 4, 1], [-4, 4, 0], [-18, 10, 0], [4, 20, 1], [-8, -28, 1], [24, -10, 0]].forEach(function (p) { s += dot(255 + p[0], 130 + p[1], 9, p[2] ? OR : NAVY); });
    s += tx(255, 202, 'nucleus', { mid: 1, b: 1 }) + tx(255, 218, 'protons (orange)', { mid: 1, c: OR, fs: 11 }) + tx(255, 232, 'neutrons (navy)', { mid: 1, c: NAVY, fs: 11 });
    s += arr(306, 130, 346, 130, INK);
    s += ring(410, 130, 54, OR, '#FFF4EC');
    var q = [[410, 100, 'u'], [384, 150, 'u'], [436, 150, 'd']];
    for (i = 0; i < 3; i++) {
      var a = q[i], b = q[(i + 1) % 3], n = 8, d = 'M' + a[0] + ' ' + a[1];
      for (var k = 1; k <= n; k++) { var t = k / n, x = a[0] + (b[0] - a[0]) * t, y = a[1] + (b[1] - a[1]) * t, nx = -(b[1] - a[1]), ny = b[0] - a[0], L = Math.sqrt(nx * nx + ny * ny), w = (k % 2 ? 5 : -5); d += ' L' + r1(x + w * nx / L) + ' ' + r1(y + w * ny / L); }
      s += '<path d="' + d + '" fill="none" stroke="' + GRN + '" stroke-width="1.6"/>';
    }
    q.forEach(function (p) { s += dot(p[0], p[1], 11, NAVY) + tx(p[0], p[1] + 4, p[2], { mid: 1, b: 1, c: '#fff' }); });
    s += tx(410, 204, 'proton', { mid: 1, b: 1 }) + tx(410, 220, 'three quarks (u, u, d)', { mid: 1, c: NAVY, fs: 11 }) + tx(410, 234, 'held by gluons (green)', { mid: 1, c: GRN, fs: 11 });
    s += box(486, 80, 120, 100, ['Higgs particle', 'gives mass to', 'particles such as', 'protons, neutrons'], OR, '#FFF4EC');
    s += tx(310, 266, 'A neutron is also three quarks (u, d, d). Quarks were discovered in the 1960s.', { mid: 1, c: MUT, fs: 11 });
    return s + '</svg>';
  })();

  window.TP12 = {
    id: 'u11', name: 'TN Class 12 Physics',
    lead: 'Unit 11 is the short reading unit at the end of Volume 2: it shows how the physics of the earlier units now drives nanotechnology, robots, modern medicine, particle physics and cosmology. There are no derivations and very few formulas here, so the marks come from exact definitions, named examples, dates and neat lists. Learn the book’s lists in order (robot components, advantages, disadvantages, the eight medical advances), and use the size and surface-to-volume labs to make the word nano feel real.',
    path: [
      ['Nanoscience basics', 'Learn what nano means (10⁻⁹ m), the 100 nm line between nano and bulk solids, the two effects that change properties, and four examples of nano in nature. Do the nano scale lab.'],
      ['Making and using nanomaterials', 'Compare top-down and bottom-up, learn applications field by field, and the possible harmful effects with the reason (size close to proteins). Work the surface-to-volume lab.'],
      ['Robotics', 'Learn the definition, the 1954 to 1961 history, the five main parts, the key components with what each does, the types, the uses, and the seven advantages and nine disadvantages.'],
      ['Physics in medicine', 'Learn the eight recent advances, in the book’s order, with one line on what each does.'],
      ['Particle physics and cosmology', 'Learn quarks, gluons and the Higgs particle, then gravitational waves, black holes and the Event Horizon Telescope, with their dates.'],
      ['Practise and revise', 'Answer every practice question on paper, especially the 3-mark and 5-mark lists, then go through the memory cards and the timeline lab.']
    ],
    cold: [
      ['Nano', '1 nm = 10⁻⁹ m. Nanoscience studies structures from about 1 nm to 100 nm.'],
      ['Nano vs bulk', 'A solid with particles smaller than 100 nm is a nano solid; bigger than 100 nm, a bulk solid. Same material, very different properties (ZnO).'],
      ['Two methods', 'Top-down breaks a bulk solid down to nano size; bottom-up assembles atoms and molecules into nanostructures.'],
      ['Robot', 'A programmable machine with electronic circuits. Parts: sensors, power supply, control system, manipulators, software. Unimate, 1954.'],
      ['Eight medical advances', 'Virtual reality, precision medicine, health wearables, artificial organs, 3D printing, wireless brain sensors, robotic surgery, smart inhalers.'],
      ['Particles and the cosmos', 'Protons and neutrons are made of quarks held by gluons; the Higgs particle gives mass. Gravitational waves: predicted 1915, detected 2015, strongest from black holes.']
    ],
    topics: [
      {
        id: 'nano', icon: '🔬', name: 'Nanoscience: size, nano versus bulk, nano in nature', sec: '11.1, 11.2, 11.2.2 and 11.2.3 (11.2.4 is not for examination)',
        idea: '<p>Physics is the base on which engineering, technology and medicine are built (11.1). The first new field in this unit is <b>nanoscience</b>, the study of structures and materials on the scale of nanometres. <b>Nano</b> means one-billionth: $1\\,\\text{nm} = 10^{-9}\\,\\text{m}$. <b>Nanotechnology</b> is the design, making, characterisation and use of materials that are structured at this scale. Nanoscience is about understanding; nanotechnology is about making and using.</p>' +
          '<p>When a solid is divided into very small pieces, its mechanical, electrical, optical and magnetic properties change. A solid whose particles are <b>smaller than 100 nm</b> is a <b>nano solid</b>; if they are bigger than 100 nm it is a <b>bulk solid</b>. Zinc oxide is the book’s example: nano ZnO and bulk ZnO have the same chemical composition but very different properties (bulk ZnO is a white powder, while nano ZnO in a sunscreen looks clear on the skin yet still blocks ultraviolet).</p>' +
          '<p>Two effects cause these changes: <b>quantum confinement</b> (electrons squeezed into a tiny space behave differently) and <b>surface effects</b> (a much bigger share of the atoms sit on the surface). Their detailed explanation comes in higher studies; for now, name them.</p>' +
          '<p>Nanotechnology is <b>interdisciplinary</b> (11.2.2): physics, chemistry, biology, materials science, engineering and medicine all meet in it. Nature also made nanostructures long before laboratories did (11.2.3): the self-cleaning <b>lotus leaf</b>, the bright blue wings of the <b>Morpho butterfly</b> and the shimmering <b>peacock feather</b> get their effects from nanostructures, and the very hard teeth of the <b>parrot fish</b> are the blueprint for ultra-durable synthetic materials.</p>',
        fig: FIG_SCALE,
        cap: 'From an atom to a hair on a log scale. The shaded band, 1 nm to 100 nm, is the nanoscale. A virus sits near its top edge; a red blood cell is about 70 times bigger than 100 nm.',
        f: [['$1\\,\\text{nm} = 10^{-9}\\,\\text{m}$', 'one nanometre is one-billionth of a metre'], ['$1\\,\\mu\\text{m} = 10^{-6}\\,\\text{m} = 1000\\,\\text{nm}$', 'one micrometre is a thousand nanometres'], ['Nanoscience', 'study of structures and materials on the nanometre scale'], ['Nanotechnology', 'design, production, characterisation and application of nanostructured materials'], ['Nano solid', 'particle size less than 100 nm'], ['Bulk solid', 'particle size more than 100 nm'], ['Why properties change', 'quantum confinement effects and surface effects'], ['Nano in nature', 'lotus leaf, Morpho butterfly, peacock feather, parrot fish']],
        ex: [
          ['Zinc oxide particles are 30 nm across. Express this in metre and classify the material.', 'Size = 30 nm = 30 × 10⁻⁹ m = <b>3 × 10⁻⁸ m</b>.<br>30 nm is less than 100 nm, so it is a <b>nano solid (nanomaterial)</b>.'],
          ['A human hair is about 80 µm thick. How many times thicker is it than a nanoparticle 40 nm across?', 'Hair = 80 µm = 80 × 1000 nm = 80 000 nm.<br>Ratio = 80 000 / 40 = <b>2000 times</b>.'],
          ['Distinguish between nanoscience and nanotechnology. (2 marks)', '<b>Nanoscience</b> is the study of structures and materials at the nanometre scale, about 1 nm to 100 nm, and why their properties change.<br><b>Nanotechnology</b> is the design, production, characterisation and application of nanostructured materials, that is, putting that knowledge to use.'],
          ['Give two examples of nano in nature. (2 marks)', '1. <b>Lotus leaf</b>: nanostructures on its surface make water roll off, carrying dirt with it (self-cleaning).<br>2. <b>Peacock feather</b> (or Morpho butterfly wing): the bright colours come from nanostructures, not from pigments.']
        ],
        rules: [['Nano means 10⁻⁹, and the line is 100 nm.', 'The 100 nm line is about particle size, not about the chemical. The same ZnO can be nano or bulk.'], ['Change the unit before comparing sizes.', '1 µm = 1000 nm and 1 mm = 10⁶ nm. Convert both sizes to nm, then divide.']],
        hooks: [['Nano = dwarf', 'The word comes from the Greek for dwarf: a nanometre is about the width of a few atoms in a row.'], ['Lotus, Morpho, Peacock, Parrot', 'LMPP: the four nature examples from the book. Lotus cleans, Morpho and Peacock shine, Parrot fish is tough.']],
        mist: ['Writing 1 nm = 10⁻⁶ m (that is a micrometre).', 'Saying nano ZnO and bulk ZnO have different chemical formulas; only the particle size and the properties differ.', 'Mixing up nanoscience (study) and nanotechnology (making and using).', 'Naming a grain of sand as a natural nanomaterial.'],
        board: 'Part I asks the value of a nanometre, the classification of a 30 nm or 150 nm particle, or a natural nanomaterial. Part II asks you to distinguish nanoscience from nanotechnology, nano from bulk materials, or to give two examples of nano in nature.',
        ask: ['1 mark: value of 1 nm', '1 mark: classify a 30 nm ZnO particle', '1 mark: which is a natural nanomaterial', '2 marks: nanoscience vs nanotechnology', '2 marks: nano materials vs bulk materials'],
        lab: 'nanocalc'
      },
      {
        id: 'nanolab', icon: '⚗️', name: 'Making nanomaterials, applications and harmful effects', sec: '11.2.5, 11.2.6 and 11.2.7',
        idea: '<p>Laboratories now copy what nature does, but working at this scale needs special methods (11.2.5). There are two routes. In the <b>top-down</b> approach a bulk solid is broken down into smaller and smaller pieces until they reach nano size (for example by grinding in a ball mill, or by etching patterns into a larger piece). In the <b>bottom-up</b> approach nanostructures are built up by assembling atoms and molecules (for example by growing particles from a solution or from a vapour, or by letting molecules self-assemble).</p>' +
          '<p>Why does size matter so much? Take a cube of side $a$: its surface area is $6a^2$ and its volume $a^3$, so the surface area per unit volume is $\\frac{6}{a}$. Make the cube 10 times smaller and this ratio becomes 10 times larger. Nanoparticles are almost all surface, which is why they react, absorb and stick so strongly.</p>' +
          '<p><b>Applications</b> (11.2.6) reach nearly every field: medicine (targeted drug delivery, silver nanoparticles in wound dressings), textiles (stain-repellent, wrinkle-free and antibacterial cloth), sports (ski wax, light and strong rackets), automobiles (scratch-resistant paint, lighter and stronger parts), electronics (smaller and faster chips), energy (better solar cells and batteries), cosmetics (sunscreens, skin creams), construction (thermal insulation, flame retardants, facade coatings), food and drinks (packaging, shelf-life sensors) and the household (ceramic coatings for irons, cleaners for glass and floors).</p>' +
          '<p><b>Possible harmful effects</b> (11.2.7): nanoparticles are about the size of biological molecules such as proteins, so they can be absorbed onto the surfaces of living organisms and enter tissues and body fluids. Particles a few nanometres across can get inside biomolecules and cross cell membranes. Inhaled nanoparticles can reach the blood and organs such as the liver and the heart, and blood cells. The same property can be used for good: a nanoparticle whose surface is designed to bind to one kind of cell can carry a drug to that cell alone. Scientists are still studying how living things respond to nanoparticles of different size, shape, chemical make-up and surface.</p>',
        fig: FIG_TDBU,
        cap: 'Top-down (left) breaks a bulk solid down to nanoparticles. Bottom-up (right) builds nanostructures from atoms and molecules. In the book’s evaluation, making a nanomaterial by assembling atoms is the bottom-up approach.',
        f: [['Top-down approach', 'bulk solid broken down to nano size (grinding, milling, etching)'], ['Bottom-up approach', 'atoms and molecules assembled into nanostructures'], ['Cube: $\\frac{\\text{surface area}}{\\text{volume}} = \\frac{6a^2}{a^3} = \\frac{6}{a}$', 'the smaller the side a, the larger the share of surface'], ['Sphere: $\\frac{4\\pi r^2}{\\frac{4}{3}\\pi r^3} = \\frac{3}{r}$', 'same idea for a round particle of radius r'], ['Ski wax', 'a nano product used in sports'], ['Targeted drug delivery', 'surface of the nanoparticle designed to bind to a chosen cell'], ['Reason for harm', 'size similar to proteins: absorbed, enters tissues, crosses cell membranes']],
        ex: [
          ['Find the surface area to volume ratio of a cube of side 1 cm and of a cube of side 10 nm. How many times larger is the second?', '1 cm cube: ratio = 6/a = 6 cm⁻¹. Since 1 cm = 10⁷ nm, this is 6 × 10⁻⁷ nm⁻¹.<br>10 nm cube: ratio = 6/10 = 0.6 nm⁻¹.<br>Factor = 0.6 / (6 × 10⁻⁷) = <b>10⁶ times larger</b>.'],
          ['A cube of side 1 µm is cut into small cubes of side 10 nm. Find the number of small cubes and the factor by which the total surface area increases.', 'Side ratio = 1 µm / 10 nm = 1000 nm / 10 nm = 100.<br>Number of cubes = 100³ = <b>10⁶</b>.<br>Old area = 6 × (1000 nm)² = 6 × 10⁶ nm². New area = 10⁶ × 6 × (10 nm)² = 6 × 10⁸ nm².<br>Factor = 6 × 10⁸ / 6 × 10⁶ = <b>100</b> (equal to the side ratio).'],
          ['Why can nanoparticles be harmful? (3 marks)', '1. Their size is similar to that of proteins and other biomolecules, so they are absorbed onto the surfaces of living organisms and enter tissues and body fluids.<br>2. Particles of a few nanometres can get inside biomolecules and cross cell membranes.<br>3. Inhaled nanoparticles can reach the blood and organs such as the liver and the heart.<br>So their effects depend on size, shape, chemical composition and surface, which are still being studied.']
        ],
        rules: [['Assembling atoms is bottom-up; breaking bulk is top-down.', 'Both give nanomaterials of the same size range; only the direction of the route differs.'], ['Smaller particle, larger surface per volume.', 'The ratio 6/a only compares shapes of the same kind; the total surface area grows by the factor by which the side shrinks.']],
        hooks: [['Top-down is a sculptor, bottom-up is a bricklayer', 'A sculptor chips a big block down; a bricklayer builds up from small bricks (atoms).'], ['Small is sticky', 'More surface per volume means more atoms exposed, so nanoparticles react and stick to cells easily.']],
        mist: ['Calling assembling atoms the top-down approach.', 'Writing only “nanoparticles are harmful” without the reason (size close to proteins, crossing cell membranes).', 'Listing applications without naming the field, such as ski wax with no mention of sports.', 'Forgetting that surface design can be used for good, in targeted drug delivery.', 'Trusting the method list in the book’s top-down and bottom-up figure as printed: copies of it put sol-gel under top-down and plasma etching under bottom-up. In standard usage sol-gel (particles grown from a solution) is bottom-up and etching (removing material from a larger piece) is top-down; ball milling and lithography are top-down and chemical vapour deposition is bottom-up. If a question names one of these methods, go by the rule: breaking down is top-down, building up from atoms is bottom-up.'],
        board: 'Part I asks which approach assembles atoms or the field of ski wax. Part III or IV asks the possible harmful effects of nanoparticles and why, or the applications of nanomaterials in various fields (write the field, then one or two examples each).',
        ask: ['1 mark: bottom-up approach', '1 mark: ski wax is used in which field', '3 marks: harmful effects of nanoparticles', '5 marks: applications of nanomaterials in various fields'],
        lab: 'savcalc'
      },
      {
        id: 'robot', icon: '🤖', name: 'Robotics: parts, types, uses, advantages and disadvantages', sec: '11.3 (11.3.1 to 11.3.6)',
        idea: '<p><b>Robotics</b> brings together mechanical, electronic and computer engineering with science. A <b>robot</b> is a mechanical device with electronic circuits, programmed to do a particular job. Robots stand in for people in dangerous places: defusing bombs, searching unstable ruins, exploring mines and shipwrecks. The word robot comes from Karel Čapek’s 1920 play <i>Rossum’s Universal Robots</i> (from <i>rabota</i>, work). <b>George Devol</b> invented <b>Unimate</b>, the first digitally operated programmable robot, in <b>1954</b>; with <b>Joseph Engelberger</b>, the father of the modern robotics industry, he started the first robot company in <b>1956</b>, and Unimate began moving car parts at a General Motors plant in New Jersey in <b>1961</b>.</p>' +
          '<p>The main <b>parts</b> of a robot (11.3.2) are sensors, power supplies, control systems, manipulators and the software that runs them. The <b>key components</b> are: (1) the <b>power conversion unit</b> (batteries, solar power, hydraulics); (2) <b>actuators</b>, which turn energy into motion, usually rotary or straight-line; (3) <b>electric motors</b> (AC, brushed DC, brushless DC, geared DC); (4) <b>pneumatic air muscles</b>, which contract by about <b>40%</b> as air is pumped in and out; (5) <b>muscle wires</b> of shape memory alloy, which contract by about <b>5%</b> when a current passes; (6) <b>piezo and ultrasonic motors</b>, used mainly in industrial robots; (7) <b>sensors</b>, which give real-time information about the surroundings; and (8) <b>locomotion</b>: legged, wheeled, legged and wheeled, or tracked (slip and skid).</p>' +
          '<p><b>Types</b>: <b>human robots</b> (humanoids) look like people and copy walking, lifting and sensing; <b>industrial robots</b> come in six main types: Cartesian, SCARA, cylindrical, delta, polar and vertically articulated. With <b>artificial intelligence</b>, robots recognise faces, respond to players in computer games, take decisions from earlier actions, regulate traffic by reading road density, and translate languages.</p>' +
          '<p><b>Uses</b> (11.3.4): outer space (studying rock and soil on Mars), industry (welding, cutting, lifting, sorting, assembling, packing, handling nuclear waste), military, household (vacuuming, lawn mowing, pool cleaning) and, in future, nano-robots in the bloodstream. Robots are built mostly from <b>aluminium and steel</b>: aluminium is softer and easier to work, while <b>steel is several times stronger</b>.</p>' +
          '<p><b>Advantages</b> (11.3.5): cheaper than people over time, work 24 × 7, precise and error-free, stronger and faster, work in extreme heat, cold, space and under water and in dangerous jobs, save lives in war, handle chemical and nuclear materials. <b>Disadvantages</b> (11.3.6): no emotions or conscience, no empathy, health hazards for people who monitor them, unemployment, cannot handle the unexpected, a small fault can cause a large loss, diagnosis and reprogramming take time, cannot replace human decision-making, and people may leave such jobs.</p>',
        fig: FIG_ROBOT,
        cap: 'Sensors read the surroundings, the control system (with its software) decides, actuators move the manipulator or the legs and wheels, and the power conversion unit feeds them all.',
        f: [['Robot', 'mechanical device with electronic circuitry, programmed for a specific task'], ['Main parts', 'sensors, power supplies, control systems, manipulators, software'], ['Actuator', 'converts energy into motion (rotary or linear)'], ['Pneumatic air muscle', 'contracts by about 40% when air is pumped in and out'], ['Muscle wire', 'shape memory alloy; contracts by about 5% when current passes'], ['Locomotion', 'legged, wheeled, legged and wheeled, tracked (slip or skid)'], ['Materials', 'aluminium (soft, easy to work) and steel (several times stronger)'], ['Unimate', 'first digitally operated programmable robot, George Devol, 1954']],
        ex: [
          ['A pneumatic air muscle is 30 cm long and contracts by about 40% of its length. How far does it pull, and what is its length when fully contracted?', 'Shortening = 40% of 30 cm = 0.40 × 30 = <b>12 cm</b>.<br>Contracted length = 30 − 12 = <b>18 cm</b>.'],
          ['A muscle wire contracts by about 5% of its length. What length of wire is needed to lift a lever through 4 mm?', 'Shortening = 0.05 × L, so L = 4 / 0.05 = <b>80 mm</b>.'],
          ['Why is steel preferred in making robots? (2 marks)', 'Robots are mostly built from aluminium and steel. Aluminium is softer and easier to work with, but <b>steel is several times stronger</b>, so it is chosen for the frame and the parts that carry loads.'],
          ['Mention two advantages and two disadvantages of robotics. (2 marks)', 'Advantages: robots can work 24 × 7 without tiring; they work in dangerous places such as nuclear plants, space or bomb disposal.<br>Disadvantages: they cannot handle unexpected situations; they increase unemployment.']
        ],
        rules: [['Air muscle about 40%, muscle wire about 5%.', 'The air muscle moves far but needs an air supply; the muscle wire moves only a little but is tiny and silent.'], ['Steel for strength, aluminium for easy working.', 'Aluminium is lighter and softer, so it is still used where weight matters more than strength.']],
        hooks: [['SPCMS', 'Sensors, Power supply, Control system, Manipulators, Software: the five main parts.'], ['Devol 54, company 56, GM 61', 'Unimate was invented in 1954, the first robot company came in 1956 and the robot went to work in 1961.']],
        mist: ['Saying Karel Čapek invented the first robot; he only introduced the word in his play.', 'Swapping the contractions: writing 5% for air muscles and 40% for muscle wires.', 'Listing sensors as actuators: sensors gather information, actuators produce motion.', 'Writing aluminium and silver, or copper and gold, as robot materials.'],
        board: 'Part I asks the robot materials, the alloy in muscle wires or who invented Unimate. Part II asks why steel is preferred or two advantages and disadvantages. Part IV asks the functions of the key components, or two types of robots with examples.',
        ask: ['1 mark: materials used in robots', '1 mark: alloy used in muscle wires', '2 marks: why steel is preferred', '5 marks: functions of the key components of a robot', '5 marks: two types of robots with examples'],
        lab: 'robocalc'
      },
      {
        id: 'med', icon: '🩺', name: 'Physics in medical diagnosis and therapy', sec: '11.4 and 11.4.2 (11.4.1 is not for examination)',
        idea: '<p>Medicine leans heavily on physics: X-rays, ultrasound, lasers, MRI and electronics all came from physics, and technology-based diagnosis and treatment have helped people live longer. Section 11.4.2 lists <b>eight recent advances</b>. Learn them in this order.</p>' +
          '<ol><li><b>Virtual reality</b>: a computer-made 3D world seen through a headset. It trains surgeons and helps patients manage pain, because a brain absorbed in the virtual world processes less pain.</li>' +
          '<li><b>Precision medicine</b>: prevention and treatment fitted to each person’s genes, environment and lifestyle, instead of one treatment for everyone.</li>' +
          '<li><b>Health wearables</b>: devices worn on the body, such as fitness bands and smart watches, that track vital signs, health, fitness and location; with artificial intelligence and big data they help in diagnosis, treatment, monitoring and prevention.</li>' +
          '<li><b>Artificial organs</b>: engineered devices or tissues implanted in or joined to the body to replace or support the work of an organ.</li>' +
          '<li><b>3D printing</b>: building objects layer by layer, used in audiology (hearing-aid shells), dentistry and orthopaedics (implants made to fit one patient).</li>' +
          '<li><b>Wireless brain sensors</b>: tiny sensors that monitor the pressure and temperature inside the skull and are then absorbed by the body, so no second operation is needed to remove them.</li>' +
          '<li><b>Robotic surgery</b>: the surgeon controls robotic arms that overcome the limits of minimally invasive (small-cut) operations and add precision in open surgery.</li>' +
          '<li><b>Smart inhalers</b>: inhalers are the main treatment for asthma; smart ones use Bluetooth to record each use, remind the patient to take the medicine and collect data for better care.</li></ol>',
        f: [['Virtual reality', 'trains surgeons; distracts the brain from processing pain'], ['Precision medicine', 'treatment tailored to the individual’s genes, environment and lifestyle'], ['Health wearables', 'track vital signs, health, fitness and location'], ['Artificial organs', 'engineered devices or tissues that replace or augment an organ’s function'], ['3D printing', 'custom parts in audiology, dentistry, orthopaedics'], ['Wireless brain sensors', 'measure pressure and temperature in the skull, then dissolve'], ['Robotic surgery', 'robot arms extend minimally invasive and open surgery'], ['Smart inhalers', 'Bluetooth inhalers for asthma: record use, send reminders']],
        ex: [
          ['How does virtual reality help in medicine? (2 marks)', '1. Surgeons practise operations in a safe virtual world before working on real patients.<br>2. A patient immersed in a virtual world is distracted, so the brain processes less pain; it is used to reduce pain without extra medicine.'],
          ['What are smart inhalers? (2 marks)', 'Inhalers are the main treatment for asthma. <b>Smart inhalers</b> connect by Bluetooth to a phone: they record when the inhaler is used, remind the patient to take the dose and collect data that helps the doctor plan care.'],
          ['What is special about wireless brain sensors? (2 marks)', 'They monitor the pressure and temperature inside the skull after an injury or operation, send the readings without wires, and are then <b>absorbed by the body</b>, so no extra surgery is needed to remove them.']
        ],
        rules: [['Eight advances, one line each.', 'In a 5-mark answer, any five with a clear line each scores better than eight bare names.'], ['Wearables track; brain sensors dissolve.', 'Do not mix them up: wearables are worn outside the body, wireless brain sensors sit inside the skull.']],
        hooks: [['VP-HAT-WRS', 'Virtual reality, Precision medicine, Health wearables, Artificial organs, 3D printing, Wireless brain sensors, Robotic surgery, Smart inhalers.'], ['Distract to subtract pain', 'Virtual reality fills the brain with sights and sounds, leaving less room to process pain.']],
        mist: ['Naming radiology or precision medicine as the technology that stops the brain processing pain; the book’s answer is virtual reality.', 'Saying wireless brain sensors must be removed by surgery.', 'Describing precision medicine as robot-assisted precise cutting; it is about tailoring treatment to the person.'],
        board: 'Part I asks which technology stops the brain from processing pain (virtual reality). Part IV asks you to comment on recent advances in medical diagnosis and therapy: name them and explain each in a line.',
        ask: ['1 mark: technology that reduces pain processing', '2 marks: what are smart inhalers', '3 marks: any three recent medical advances', '5 marks: recent advancements in medical diagnosis and therapy']
      },
      {
        id: 'cosmos', icon: '🌌', name: 'Particle physics, cosmology, gravitational waves and black holes', sec: 'Other recent developments: particle physics and cosmology (quantum information theory is not for examination)',
        idea: '<p><b>Particle physics.</b> The atom was once thought to be the basic unit of matter. In the 1930s it was known to be made of <b>electrons, protons and neutrons</b>. In the 1960s <b>quarks</b> were discovered, and protons and neutrons were found to be made of quarks; the quarks interact through <b>gluons</b>. The <b>Higgs particle</b> gives mass to particles such as protons and neutrons. Its discovery was announced at CERN in 2012, and Peter Higgs and François Englert shared the Nobel Prize in Physics in <b>2013</b>, the year the book links with it.</p>' +
          '<p><b>Cosmology</b> is the study of the origin and evolution of the universe. <b>Gravitational waves</b> are disturbances (ripples) in the curvature of space-time that travel at the speed of light. Any accelerated mass gives them out, but they are very weak, so only huge events can be detected; <b>black holes</b> are the strongest sources. <b>Albert Einstein</b> proposed them in theory in <b>1915</b>; they were detected in <b>2015</b> from two merging black holes, and the discovery won the Nobel Prize in <b>2017</b>.</p>' +
          '<p><b>Black holes</b> are very dense, massive objects formed at the end stage of massive stars; nothing, not even light, can escape from them. The book quotes masses from about 20 to a million times that of the Sun (write this in the exam); real black holes range more widely, from a few solar masses to billions, and Sagittarius A* itself is about 4 million solar masses. Every galaxy is believed to have one at its centre: ours is <b>Sagittarius A*</b> in the Milky Way. The <b>Event Horizon Telescope</b> linked eight telescopes on different continents with supercomputers to image a black hole, and the result again agreed with Einstein’s general theory of relativity. Stephen Hawking is famous for his work on black holes.</p>',
        fig: FIG_PART,
        cap: 'Zooming into matter: an atom has a tiny nucleus of protons and neutrons; each proton is three quarks held together by gluons. The Higgs particle is what gives such particles their mass.',
        f: [['Quarks', 'make up protons and neutrons (discovered in the 1960s)'], ['Gluons', 'carry the interaction between quarks'], ['Higgs particle', 'gives mass to particles such as protons and neutrons; Nobel Prize 2013 (Higgs, Englert)'], ['Cosmology', 'study of the origin and evolution of the universe'], ['Gravitational waves', 'disturbances in the curvature of space-time, moving at the speed of light'], ['Gravitational wave dates', 'proposed by Einstein 1915, detected 2015, Nobel Prize 2017'], ['Black hole', 'dense end-stage object from which not even light escapes'], ['Sagittarius A*', 'the black hole at the centre of the Milky Way']],
        ex: [
          ['Gravitational waves travel at the speed of light, $c = 3\\times10^{8}\\,\\text{m s}^{-1}$. How long would a gravitational wave take to reach the Earth from the Sun, $1.5\\times10^{11}$ m away?', 't = d / c = 1.5 × 10¹¹ / 3 × 10⁸ = <b>500 s</b>, which is about <b>8.3 minutes</b>, the same as sunlight.'],
          ['What are black holes? (2 marks)', 'Black holes are extremely dense, massive objects formed at the end stage of massive stars. Their gravity is so strong that <b>no particle, not even light, can escape</b>. Every galaxy is thought to have one at its centre; the Milky Way’s is Sagittarius A*.'],
          ['What are subatomic particles? (2 marks)', 'Particles smaller than the atom: <b>electrons, protons and neutrons</b>. Protons and neutrons are themselves made of <b>quarks</b>, which are held together by <b>gluons</b>.']
        ],
        rules: [['Einstein predicted it, detectors found it a century later.', 'Proposed 1915, detected 2015, Nobel 2017: three different years for three different events.'], ['Black holes are the strongest sources of gravitational waves.', 'Every accelerated mass emits them, but ordinary masses give waves far too weak to detect.']],
        hooks: [['15, 15, 17', 'Gravitational waves: predicted 1915, detected 2015, Nobel 2017.'], ['Higgs gives heft', 'The Higgs particle is the one that gives mass (heft) to particles.']],
        mist: ['Saying the Higgs particle is made of quarks, or that it holds quarks together (that is the gluon).', 'Saying light can escape from a black hole if it is fast enough.', 'Writing Newton or Marie Curie as the one who proposed gravitational waves.', 'Writing quantum information theory in an answer as a main point; it is not for examination.'],
        board: 'Part I asks the particle that gives mass, who proposed gravitational waves, or the black hole at the centre of the Milky Way. Part II asks what black holes are or what subatomic particles are. Part III may ask about gravitational waves.',
        ask: ['1 mark: particle that gives mass to protons', '1 mark: gravitational waves were proposed by', '2 marks: what are black holes', '2 marks: what are subatomic particles', '3 marks: gravitational waves'],
        lab: 'timeline'
      }
    ],
    sheet: [
      { h: 'Size, scale and units', head: ['Quantity', 'Value', 'Note'], rows: [
        ['1 nanometre', '$1\\,\\text{nm} = 10^{-9}\\,\\text{m}$', 'one-billionth of a metre'],
        ['1 micrometre', '$1\\,\\mu\\text{m} = 10^{-6}\\,\\text{m} = 1000\\,\\text{nm}$', 'size of a bacterium'],
        ['1 millimetre', '$1\\,\\text{mm} = 10^{6}\\,\\text{nm}$', 'a million nanometres'],
        ['Nanoscale', '1 nm to 100 nm', 'range studied in nanoscience'],
        ['Nano solid / bulk solid', 'less than 100 nm / more than 100 nm', 'same composition, different properties'],
        ['Cube', '$\\frac{\\text{surface area}}{\\text{volume}} = \\frac{6}{a}$', 'smaller cube, more surface per volume'],
        ['Sphere', '$\\frac{\\text{surface area}}{\\text{volume}} = \\frac{3}{r}$', 'r is the radius'],
        ['Speed of gravitational waves', '$c = 3\\times10^{8}\\,\\text{m s}^{-1}$', 'the speed of light']
      ] },
      { h: 'Definitions', rows: [
        ['Nanoscience', 'Study of structures and materials on the scale of nanometres.'],
        ['Nanotechnology', 'Design, production, characterisation and application of nanostructured materials.'],
        ['Top-down approach', 'Making nanomaterials by breaking a bulk solid down to nano size.'],
        ['Bottom-up approach', 'Making nanomaterials by assembling atoms and molecules.'],
        ['Robotics', 'Integration of mechanical, electronic and computer engineering with science to build robots.'],
        ['Robot', 'Mechanical device with electronic circuitry, programmed for a specific task.'],
        ['Actuator', 'Part of a robot that converts energy into motion.'],
        ['Cosmology', 'Study of the origin and evolution of the universe.'],
        ['Gravitational waves', 'Disturbances in the curvature of space-time, travelling at the speed of light.'],
        ['Black hole', 'Dense, massive end-stage object from which nothing, not even light, can escape.']
      ] },
      { h: 'Robots at a glance', rows: [
        ['Main parts', 'sensors, power supplies, control systems, manipulators, software'],
        ['Power conversion unit', 'batteries, solar power, hydraulics'],
        ['Electric motors', 'AC, brushed DC, brushless DC, geared DC'],
        ['Pneumatic air muscle', 'contracts about 40%'],
        ['Muscle wire (shape memory alloy)', 'contracts about 5% when current passes'],
        ['Piezo and ultrasonic motors', 'mainly industrial robots'],
        ['Locomotion', 'legged, wheeled, legged and wheeled, tracked'],
        ['Industrial robot types', 'Cartesian, SCARA, cylindrical, delta, polar, vertically articulated'],
        ['Materials', 'aluminium and steel (steel several times stronger)']
      ] },
      { h: 'Eight recent advances in medicine (11.4.2)', rows: [
        ['1. Virtual reality', 'training; pain relief by distraction'], ['2. Precision medicine', 'treatment tailored to the individual'], ['3. Health wearables', 'track vital signs, fitness, location'], ['4. Artificial organs', 'replace or support organ function'],
        ['5. 3D printing', 'audiology, dentistry, orthopaedics'], ['6. Wireless brain sensors', 'pressure and temperature in the skull; dissolve'], ['7. Robotic surgery', 'precision in small-cut and open surgery'], ['8. Smart inhalers', 'Bluetooth, reminders, data for asthma care']
      ] },
      { h: 'Names and dates', head: ['Year', 'Event'], rows: [
        ['1915', 'Einstein proposes gravitational waves'], ['1920', 'Karel Čapek introduces the word robot in a play'], ['1954', 'George Devol invents Unimate'], ['1956', 'Devol and Engelberger start the first robot company'], ['1961', 'Unimate works at General Motors, New Jersey'],
        ['1960s', 'quarks discovered'], ['2013', 'Nobel Prize to Higgs and Englert for the Higgs particle'], ['2015', 'gravitational waves detected from merging black holes'], ['2017', 'Nobel Prize for gravitational waves']
      ], note: 'The Higgs particle was announced at CERN in 2012; the textbook gives 2013, the year of the Nobel Prize.' }
    ],
    labs: [
      {
        id: 'nanocalc', icon: '📏', title: 'Nano scale calculator', desc: 'Fresh numbers every time: change sizes to nanometres, compare sizes, count atoms across a particle and decide nano or bulk.', type: 'calc',
        gens: [
          { name: 'Change to nanometres', gen: function (R) {
            var o = R.pick([['a red blood cell', [6, 7, 8], 'µm'], ['a bacterium', [1, 2, 3, 5], 'µm'], ['a strand of human hair', [50, 60, 80, 100], 'µm'], ['a virus', [0.03, 0.05, 0.08, 0.12], 'µm'], ['a zinc oxide particle', [0.02, 0.03, 0.08, 0.25, 0.5], 'µm'], ['a fine dust grain', [0.002, 0.01, 0.05], 'mm'], ['a silver nanoparticle', [0.01, 0.04], 'µm']]),
              v = R.pick(o[1]), k = o[2] === 'mm' ? 1e6 : 1000, nm = Math.round(v * k * 1000) / 1000;
            return { q: 'The size of ' + o[0] + ' is <b>' + v + ' ' + o[2] + '</b>. Express it in nanometres and say whether a particle of this size counts as nano.', ans: nm, unit: 'nm', dp: 1,
              steps: '1 ' + o[2] + ' = ' + (o[2] === 'mm' ? '10⁻³ m = 10⁶ nm' : '10⁻⁶ m = 1000 nm') + '.<br>Size = ' + v + ' × ' + (o[2] === 'mm' ? '10⁶' : '1000') + ' = <b>' + fm(nm, 1) + ' nm</b>.<br>' + (nm < 100 ? 'Less than 100 nm: nanoscale.' : 'More than 100 nm: bulk, not nano.') }; } },
          { name: 'How many times bigger', gen: function (R) {
            var b = R.pick([['a human hair', 80000, '80 µm'], ['a red blood cell', 7000, '7 µm'], ['a bacterium', 2000, '2 µm'], ['a pollen grain', 25000, '25 µm']]), d = R.pick([10, 20, 25, 40, 50, 80]), ratio = b[1] / d;
            return { q: 'How many times larger is ' + b[0] + ' (<b>' + b[2] + '</b>) than a nanoparticle <b>' + d + ' nm</b> across?', ans: ratio, unit: 'times', dp: 1,
              steps: b[2] + ' = ' + b[1] + ' nm (1 µm = 1000 nm).<br>Ratio = ' + b[1] + ' / ' + d + ' = <b>' + fm(ratio, 1) + ' times</b>.' }; } },
          { name: 'Atoms across a particle', gen: function (R) {
            var a = R.pick([0.1, 0.2, 0.25, 0.3]), d = R.pick([3, 5, 10, 15, 20, 30, 60]), n = d / a;
            return { q: 'Take an atom to be about <b>' + a + ' nm</b> across. About how many atoms fit side by side across a nanoparticle <b>' + d + ' nm</b> wide?', ans: n, unit: 'atoms', dp: 0, tol: 0.02,
              steps: 'Number = particle width / atom width = ' + d + ' / ' + a + ' = <b>' + fm(n, 0) + ' atoms</b>.<br>A nanoparticle is only tens to hundreds of atoms across, which is why so many of its atoms are on the surface.' }; } },
          { name: 'Nano or bulk?', gen: function (R) {
            var m = R.pick([1.2, 2, 2.5, 3, 4.5, 6, 8]), e = R.pick([-9, -8, -7]), nm = Math.round(m * Math.pow(10, e + 9) * 100) / 100;
            return { q: 'A powder has particles <b>' + m + ' × 10' + sup(e) + ' m</b> across. Give the size in nanometres. Is it a nano solid or a bulk solid?', ans: nm, unit: 'nm', dp: 1,
              steps: '1 m = 10⁹ nm, so size = ' + m + ' × 10' + sup(e) + ' × 10⁹ = ' + (e + 9 === 0 ? '' : m + ' × 10' + sup(e + 9) + ' = ') + '<b>' + fm(nm, 1) + ' nm</b>.<br>' + (nm < 100 ? 'Less than 100 nm, so it is a <b>nano solid</b>.' : 'More than 100 nm, so it is a <b>bulk solid</b>.') }; } }
        ]
      },
      {
        id: 'savcalc', icon: '🧊', title: 'Surface area to volume lab', desc: 'See why small particles are all surface: the ratio for cubes and spheres, cutting a cube into nanocubes, and comparing two particles.', type: 'calc',
        gens: [
          { name: 'Cube: surface to volume', gen: function (R) {
            var a = R.pick([1, 2, 4, 5, 8, 10, 20, 25, 40, 50, 100]), ratio = 6 / a;
            return { q: 'Find the ratio of surface area to volume of a cube of side <b>' + a + ' nm</b>.', ans: ratio, unit: 'nm⁻¹', dp: 3,
              steps: 'Surface area = 6a² = 6 × ' + a + '² = ' + 6 * a * a + ' nm².<br>Volume = a³ = ' + a * a * a + ' nm³.<br>Ratio = 6a²/a³ = 6/a = 6/' + a + ' = <b>' + fm(ratio, 3) + ' nm⁻¹</b>.' }; } },
          { name: 'Sphere: surface to volume', gen: function (R) {
            var d = R.pick([2, 4, 6, 10, 12, 20, 30, 40, 60, 100, 200]), r = d / 2, ratio = 3 / r;
            return { q: 'A spherical nanoparticle has a diameter of <b>' + d + ' nm</b>. Find the ratio of its surface area to its volume.', ans: ratio, unit: 'nm⁻¹', dp: 3,
              steps: 'Radius r = ' + d + '/2 = ' + r + ' nm.<br>Ratio = 4πr² / (4/3 πr³) = 3/r = 3/' + r + ' = <b>' + fm(ratio, 3) + ' nm⁻¹</b>.' }; } },
          { name: 'Cutting a cube into nanocubes', gen: function (R) {
            var L = R.pick([1, 2, 5, 10]), a = R.pick([10, 20, 50, 100]), k = L * 1000 / a;
            return { q: 'A cube of side <b>' + L + ' µm</b> is cut into small cubes of side <b>' + a + ' nm</b>. By what factor does the total surface area increase?', ans: k, unit: 'times', dp: 0,
              steps: 'Side ratio k = ' + L + ' µm / ' + a + ' nm = ' + L * 1000 + ' / ' + a + ' = ' + k + '.<br>Number of small cubes = k³ = ' + (k * k * k < 1e5 ? k * k * k : sci(k * k * k, 2)) + '.<br>Old area = 6L²; new area = k³ × 6(L/k)² = k × 6L².<br>So the area grows by <b>' + k + ' times</b>.' }; } },
          { name: 'Comparing two particles', gen: function (R) {
            var a1 = R.pick([2, 5, 10, 20]), a2 = R.pick([50, 100, 200, 500, 1000]), f = a2 / a1;
            return { q: 'Cube A has side <b>' + a1 + ' nm</b> and cube B has side <b>' + a2 + ' nm</b>. How many times larger is the surface-to-volume ratio of A than that of B?', ans: f, unit: 'times', dp: 1,
              steps: 'For a cube the ratio is 6/a.<br>A: 6/' + a1 + ' = ' + fm(6 / a1, 3) + ' nm⁻¹. B: 6/' + a2 + ' = ' + fm(6 / a2, 4) + ' nm⁻¹.<br>Factor = (6/' + a1 + ') / (6/' + a2 + ') = ' + a2 + '/' + a1 + ' = <b>' + fm(f, 1) + ' times</b>.' }; } }
        ]
      },
      {
        id: 'robocalc', icon: '🦾', title: 'Robot actuator calculator', desc: 'Use the book’s figures, about 40% for air muscles and about 5% for muscle wires, to find how far an actuator pulls and how long it must be.', type: 'calc',
        gens: [
          { name: 'Air muscle', gen: function (R) {
            var L = R.pick([10, 15, 20, 25, 30, 40, 50, 60]), k = R.int(0, 1), sh = 0.4 * L;
            if (k === 0) return { q: 'A pneumatic air muscle <b>' + L + ' cm</b> long contracts by 40% of its length. How far does it pull?', ans: sh, unit: 'cm', dp: 1, steps: 'Shortening = 40% of L = 0.40 × ' + L + ' = <b>' + fm(sh, 1) + ' cm</b>.' };
            return { q: 'A pneumatic air muscle <b>' + L + ' cm</b> long contracts by 40% of its length. What is its length when fully contracted?', ans: L - sh, unit: 'cm', dp: 1, steps: 'Shortening = 0.40 × ' + L + ' = ' + fm(sh, 1) + ' cm.<br>Contracted length = ' + L + ' − ' + fm(sh, 1) + ' = <b>' + fm(L - sh, 1) + ' cm</b> (that is 60% of ' + L + ' cm).' }; } },
          { name: 'Muscle wire', gen: function (R) {
            var L = R.pick([40, 50, 60, 80, 100, 120, 150, 200]), sh = 0.05 * L;
            return { q: 'A shape memory alloy muscle wire is <b>' + L + ' mm</b> long. When a current passes it contracts by 5% of its length. How far does it pull?', ans: sh, unit: 'mm', dp: 2, steps: 'Shortening = 5% of L = 0.05 × ' + L + ' = <b>' + fm(sh, 2) + ' mm</b>.' }; } },
          { name: 'Length needed for a pull', gen: function (R) {
            var air = R.int(0, 1), s, p, L, u;
            if (air) { s = R.pick([2, 4, 6, 8, 10, 12]); p = 0.4; u = 'cm'; } else { s = R.pick([1, 2, 3, 4, 5, 6, 8]); p = 0.05; u = 'mm'; }
            L = s / p;
            return { q: 'A robot needs a pull of <b>' + s + ' ' + u + '</b> from ' + (air ? 'a pneumatic air muscle (contracts by 40%)' : 'a muscle wire (contracts by 5%)') + '. What length of ' + (air ? 'air muscle' : 'wire') + ' is needed?', ans: L, unit: u, dp: 1,
              steps: 'Pull = ' + (air ? '0.40' : '0.05') + ' × L, so L = ' + s + ' / ' + (air ? '0.40' : '0.05') + ' = <b>' + fm(L, 1) + ' ' + u + '</b>.' }; } }
        ]
      },
      {
        id: 'nanosort', icon: '🦋', title: 'Natural, top-down or bottom-up?', desc: 'Sort each nanostructure or method: made by nature, made top-down in a laboratory, or built bottom-up.', type: 'sort',
        cats: ['Natural nanostructure', 'Top-down (laboratory)', 'Bottom-up (laboratory)'],
        items: [
          ['Water-repelling, self-cleaning surface of a lotus leaf', 0, 'Tiny bumps on the leaf make water roll off and carry dirt away. Nature made it.'],
          ['Bright blue wings of the Morpho butterfly', 0, 'The colour comes from nanostructures in the wing scales, not from a pigment.'],
          ['Shimmering colours of a peacock feather', 0, 'Nanoscale structures in the feather produce the colours: a natural nanomaterial.'],
          ['Very hard, wear-resistant teeth of the parrot fish', 0, 'Their nanostructure is the blueprint for ultra-durable synthetic materials.'],
          ['Grinding a bulk powder in a ball mill until the grains are nano-sized', 1, 'A bulk solid is broken down into smaller pieces: top-down.'],
          ['Etching a tiny circuit pattern out of a larger silicon wafer', 1, 'Material is removed from a big piece to leave nanoscale features: top-down.'],
          ['Breaking a lump of material into smaller and smaller pieces', 1, 'Going from big to small is the top-down route.'],
          ['Placing atoms one at a time to build a structure', 2, 'Assembling atoms is the bottom-up approach, as the book’s evaluation says.'],
          ['Growing nanoparticles from atoms and molecules that come together in a solution', 2, 'The particles are built up from atoms: bottom-up.'],
          ['Molecules arranging themselves into a regular pattern (self-assembly)', 2, 'Small units join to form a larger structure: bottom-up.'],
          ['Depositing a thin film one atomic layer at a time from a vapour', 2, 'The film is built up atom by atom: bottom-up.']
        ]
      },
      {
        id: 'robosort', icon: '⚙️', title: 'Which robot component is it?', desc: 'Sort each part into the key component of a robot it belongs to.', type: 'sort',
        cats: ['Power conversion unit', 'Actuator or motor', 'Sensor', 'Locomotion'],
        items: [
          ['Rechargeable battery pack', 0, 'Batteries supply the energy: power conversion unit.'],
          ['Solar panel on a Mars rover', 0, 'Solar power is one of the book’s power sources.'],
          ['Hydraulic power pack', 0, 'The book lists hydraulics with batteries and solar power as power conversion.'],
          ['Brushless DC motor that turns a joint', 1, 'Electric motors turn electrical energy into rotary motion: an actuator.'],
          ['Pneumatic air muscle that contracts by about 40%', 1, 'It converts the energy of compressed air into a straight-line pull.'],
          ['Shape memory alloy muscle wire', 1, 'It contracts by about 5% when a current passes: an actuator.'],
          ['Piezo motor in an industrial arm', 1, 'Piezo and ultrasonic motors are actuators used mainly in industrial robots.'],
          ['Camera that lets the robot see objects', 2, 'It gathers real-time information about the surroundings: a sensor.'],
          ['Touch pad that tells the gripper it is holding something', 2, 'It reports contact: a sensor.'],
          ['Temperature probe on a fire-fighting robot', 2, 'It measures the surroundings: a sensor.'],
          ['Six legs for walking over rubble', 3, 'Legged locomotion.'],
          ['Tank-like tracks that slip and skid', 3, 'Tracked (slip or skid) locomotion.'],
          ['Four wheels driven by geared motors', 3, 'Wheeled locomotion (the motors themselves are actuators).']
        ]
      },
      {
        id: 'timeline', icon: '🗓️', title: 'Timeline of recent physics', desc: 'Put the events of this unit in the order they happened, from the earliest.', type: 'order',
        items: [
          '1915: Albert Einstein proposes gravitational waves in theory',
          '1920: Karel Čapek introduces the word robot in a play',
          '1954: George Devol invents Unimate, the first digitally operated programmable robot',
          '1956: Devol and Engelberger start the first robot company',
          '1961: Unimate moves car parts at a General Motors plant',
          '2013: Peter Higgs and François Englert receive the Nobel Prize for the Higgs particle',
          '2015: Gravitational waves are detected from two merging black holes',
          '2017: The Nobel Prize is awarded for the detection of gravitational waves'
        ],
        done: 'Right order. Learn the robot dates (1954, 1956, 1961) and the gravitational wave dates (1915, 2015, 2017) as two sets.'
      }
    ],
    quiz: [
      { t: 'MCQ', q: 'One nanometre is equal to', o: ['$10^{-6}$ m', '$10^{-9}$ m', '$10^{-10}$ m', '$10^{-12}$ m'], a: 1, why: 'Nano means one-billionth, so 1 nm = 10⁻⁹ m. 10⁻⁶ m is a micrometre.', topic: 'nano' },
      { t: 'MCQ', q: 'Zinc oxide particles of size 45 nm are classified as a', o: ['nano solid', 'bulk solid', 'soft material', 'magnetic material'], a: 0, why: 'The size is less than 100 nm, so it is a nano solid (nanomaterial).', topic: 'nano' },
      { t: 'MCQ', q: 'The two effects responsible for the special properties of nano solids are', o: ['Doppler and Compton effects', 'photoelectric and thermionic effects', 'quantum confinement and surface effects', 'Joule and Peltier effects'], a: 2, why: 'The book names quantum confinement effects and surface effects as the reasons nanoscale properties differ.', topic: 'nano' },
      { t: 'MCQ', q: 'Which of these is NOT a natural nanostructure?', o: ['Lotus leaf', 'Morpho butterfly wing', 'Peacock feather', 'Grain of sand'], a: 3, why: 'A grain of sand is a bulk object, far bigger than 100 nm. The other three owe their properties to nanostructures.', topic: 'nano' },
      { t: 'MCQ', q: 'Self-cleaning, water-repelling surfaces copy the nanostructure of', o: ['the lotus leaf', 'the parrot fish', 'the whale skin', 'the peacock beak'], a: 0, why: 'Water rolls off the nano-rough surface of a lotus leaf and carries dirt with it.', topic: 'nano' },
      { t: 'MCQ', q: 'Making nanoparticles by grinding a bulk solid in a ball mill is an example of the', o: ['bottom-up approach', 'top-down approach', 'self-assembly method', 'diagonal approach'], a: 1, why: 'Breaking a bulk solid down to nano size is top-down. Assembling atoms is bottom-up.', topic: 'nanolab' },
      { t: 'MCQ', q: 'Nanoparticles can enter body tissues and cross cell membranes mainly because', o: ['they are always magnetic', 'they are heavier than cells', 'their size is close to that of proteins', 'they carry a large charge'], a: 2, why: 'They are similar in size to biological molecules such as proteins, so they are absorbed and pass through membranes.', topic: 'nanolab' },
      { t: 'MCQ', q: 'A nanoparticle whose surface is designed to bind only to one kind of cell is useful for', o: ['making steel stronger', 'ski wax', 'solar cells', 'targeted drug delivery'], a: 3, why: 'Designing the surface controls what the particle sticks to, so a drug can be carried to the chosen cells.', topic: 'nanolab' },
      { t: 'MCQ', q: 'The first digitally operated programmable robot was', o: ['ASIMO', 'Sophia', 'Curiosity', 'Unimate'], a: 3, why: 'George Devol invented Unimate in 1954.', topic: 'robot' },
      { t: 'MCQ', q: 'The word robot was introduced by', o: ['George Devol', 'Karel Čapek', 'Joseph Engelberger', 'Isaac Asimov'], a: 1, why: 'Karel Čapek used it in his 1920 play Rossum’s Universal Robots, from the Slavic word rabota.', topic: 'robot' },
      { t: 'MCQ', q: 'Who is called the father of the modern robotics industry?', o: ['Joseph Engelberger', 'George Devol', 'Karel Čapek', 'Stephen Hawking'], a: 0, why: 'Engelberger formed the first robot company with Devol in 1956.', topic: 'robot' },
      { t: 'MCQ', q: 'The component of a robot that converts energy into motion is the', o: ['sensor', 'power conversion unit', 'actuator', 'software'], a: 2, why: 'Actuators convert energy into rotary or linear motion; sensors only gather information.', topic: 'robot' },
      { t: 'MCQ', q: 'Muscle wires made of shape memory alloy contract by about', o: ['40%', '5%', '50%', '0.5%'], a: 1, why: 'Muscle wires contract by about 5% when a current passes. About 40% is the figure for pneumatic air muscles.', topic: 'robot' },
      { t: 'MCQ', q: 'Pneumatic air muscles in robots work by', o: ['changing shape when heated by a current', 'the piezoelectric effect', 'air being pumped in and out, contracting up to about 40%', 'magnetic levitation'], a: 2, why: 'Air muscles expand and contract with air; option (a) describes muscle wires.', topic: 'robot' },
      { t: 'MCQ', q: 'Which of these is a disadvantage of robots, not an advantage?', o: ['They cannot handle unexpected situations', 'They can work 24 × 7', 'They are precise and error-free', 'They can handle nuclear materials'], a: 0, why: 'Robots handle only the tasks they are programmed for; the other three are advantages listed in 11.3.5.', topic: 'robot' },
      { t: 'MCQ', q: 'A sensor that monitors pressure and temperature inside the skull and is then absorbed by the body is a', o: ['smart inhaler', 'wireless brain sensor', 'health wearable', 'artificial organ'], a: 1, why: 'Wireless brain sensors dissolve after use, so no surgery is needed to remove them.', topic: 'med' },
      { t: 'MCQ', q: 'Treatment designed for each person’s genes, environment and lifestyle is called', o: ['virtual reality', '3D printing', 'precision medicine', 'robotic surgery'], a: 2, why: 'Precision medicine tailors treatment to the individual instead of giving one treatment to all.', topic: 'med' },
      { t: 'MCQ', q: 'Smart inhalers for asthma record each use and send reminders using', o: ['X-rays', 'ultrasound', 'Bluetooth', 'gamma rays'], a: 2, why: 'They connect to a phone by Bluetooth to track use and remind the patient.', topic: 'med' },
      { t: 'MCQ', q: 'Protons and neutrons are made of', o: ['electrons', 'photons', 'Higgs particles', 'quarks'], a: 3, why: 'Since the 1960s we know protons and neutrons are made of quarks, held together by gluons.', topic: 'cosmos' },
      { t: 'MCQ', q: 'The particle that gives mass to protons and neutrons is the', o: ['gluon', 'Higgs particle', 'electron', 'nanoparticle'], a: 1, why: 'The Higgs particle gives mass; Higgs and Englert won the 2013 Nobel Prize.', topic: 'cosmos' },
      { t: 'MCQ', q: 'The strongest sources of gravitational waves are', o: ['black holes', 'moving cars', 'falling apples', 'radio antennas'], a: 0, why: 'Every accelerated mass emits gravitational waves, but they are very weak; black holes give the strongest ones.', topic: 'cosmos' },
      { t: 'MCQ', q: 'The black hole at the centre of the Milky Way is', o: ['Andromeda', 'Proxima Centauri', 'Sirius B', 'Sagittarius A*'], a: 3, why: 'Sagittarius A* sits at the centre of our galaxy. Andromeda is another galaxy, and the other two are stars.', topic: 'cosmos' },
      { t: 'AR', as: 'Nanoparticles can cross cell membranes and enter body tissues.', re: 'Nanoparticles a few nanometres across are comparable in size to biological molecules such as proteins.', a: 0, why: 'Both are true, and their small size, close to that of biomolecules, is exactly why they can enter cells.', topic: 'nanolab' },
      { t: 'AR', as: 'Robots are used to handle materials in nuclear plants.', re: 'Robots have no emotions or conscience.', a: 1, why: 'Both are true, but robots are used in nuclear plants because they reduce health hazards to people, not because they lack emotions.', topic: 'robot' },
      { t: 'AR', as: 'The gravitational waves given out by a moving car are easily detected.', re: 'Gravitational waves are disturbances in the curvature of space-time.', a: 3, why: 'Accelerated masses do emit gravitational waves, but those from ordinary objects are far too weak to detect, so A is false. R is the correct definition.', topic: 'cosmos' },
      { t: 'SA', m: 2, q: 'Distinguish between nanoscience and nanotechnology.', sol: '<p><b>Nanoscience</b> is the study of structures and materials on the scale of nanometres (about 1 nm to 100 nm, where 1 nm = 10⁻⁹ m) and of how their properties change.</p><p><b>Nanotechnology</b> is the technology of designing, producing, characterising and applying nanostructured materials.</p>', topic: 'nano' },
      { t: 'SA', m: 2, q: 'What is the difference between nanomaterials and bulk materials? Give an example.', sol: '<p>If the particles of a solid are <b>smaller than 100 nm</b>, it is a nano solid (nanomaterial); if they are <b>larger than 100 nm</b>, it is a bulk solid.</p><p>Example: <b>zinc oxide</b> exists as both. Nano ZnO and bulk ZnO have the same composition but very different properties (nano ZnO is transparent in sunscreens, bulk ZnO is a white powder).</p>', topic: 'nano' },
      { t: 'SA', m: 2, q: 'Give any two examples of nano in nature.', sol: '<p>1. <b>Lotus leaf</b>: its nanostructured surface repels water, which rolls off carrying dirt (self-cleaning).</p><p>2. <b>Peacock feather</b>: its bright colours come from nanostructures. (Other answers: Morpho butterfly wings, teeth of the parrot fish.)</p>', topic: 'nano' },
      { t: 'SA', m: 2, q: 'The particles of a powder are 2.5 × 10⁻⁷ m across. Express this in nanometres and say whether it is a nano solid.', sol: '<p>Size = 2.5 × 10⁻⁷ m = 2.5 × 10⁻⁷ × 10⁹ nm = <b>250 nm</b>.</p><p>Since 250 nm is more than 100 nm, it is a <b>bulk solid</b>, not a nano solid.</p>', topic: 'nano' },
      { t: 'SA', m: 2, q: 'What are the top-down and bottom-up approaches?', sol: '<p><b>Top-down</b>: a bulk solid is broken down into smaller and smaller pieces until nanoparticles are obtained (for example by grinding or etching).</p><p><b>Bottom-up</b>: nanostructures are built by assembling atoms and molecules (for example by growing particles from a solution or vapour).</p>', topic: 'nanolab' },
      { t: 'SA', m: 2, q: 'Why is steel preferred in making robots?', sol: '<p>Aluminium and steel are the most common metals in robots. Aluminium is softer and easier to work, but <b>steel is several times stronger</b>, so it is preferred for the body and parts that carry loads.</p>', topic: 'robot' },
      { t: 'SA', m: 2, q: 'What are pneumatic air muscles and muscle wires?', sol: '<p><b>Pneumatic air muscles</b> are actuators that contract and expand as air is pumped in and out; they contract by about <b>40%</b>.</p><p><b>Muscle wires</b> are thin wires of a <b>shape memory alloy</b> that contract by about <b>5%</b> when an electric current passes through them.</p>', topic: 'robot' },
      { t: 'SA', m: 2, q: 'What are smart inhalers?', sol: '<p>Inhalers are the main treatment for asthma. <b>Smart inhalers</b> use <b>Bluetooth</b> to detect and record each use, remind the patient to take the medicine and gather data that helps the doctor manage the illness.</p>', topic: 'med' },
      { t: 'SA', m: 2, q: 'What are black holes?', sol: '<p>Black holes are extremely <b>dense, massive objects</b> formed at the end stage of massive stars. Their gravity is so strong that <b>no particle, not even light, can escape</b>. Every galaxy is thought to have one at its centre; the Milky Way has Sagittarius A*.</p>', topic: 'cosmos' },
      { t: 'SA', m: 3, q: 'What are the possible harmful effects of nanoparticles? Why?', sol: '<p>1. Nanoparticles are similar in size to biological molecules such as <b>proteins</b>, so they can be absorbed onto the surfaces of living organisms and enter tissues and body fluids.</p><p>2. Particles only a few nanometres across can get <b>inside biomolecules</b> and can <b>cross cell membranes</b>.</p><p>3. <b>Inhaled</b> nanoparticles can reach the <b>blood</b> and organs such as the <b>liver and heart</b>, and blood cells.</p><p>Why: their tiny size and large surface let them interact strongly with living cells. Their effects depend on size, shape, chemical composition and surface, and are still being studied. (The same surface control is used for good in targeted drug delivery.)</p>', topic: 'nanolab' },
      { t: 'SA', m: 3, q: 'A cube of side 1 µm is cut into cubes of side 20 nm. Find (i) the number of small cubes, (ii) the factor by which the total surface area increases, (iii) the surface-to-volume ratio before and after.', sol: '<p>Side ratio k = 1 µm / 20 nm = 1000 / 20 = 50.</p><p>(i) Number of cubes = k³ = 50³ = <b>125 000</b>.</p><p>(ii) Old area = 6 × 1000² = 6 × 10⁶ nm². New area = 125 000 × 6 × 20² = 3 × 10⁸ nm². Factor = 3 × 10⁸ / 6 × 10⁶ = <b>50</b>.</p><p>(iii) Before: 6/a = 6/1000 = <b>0.006 nm⁻¹</b>. After: 6/20 = <b>0.3 nm⁻¹</b>, which is 50 times larger.</p>', topic: 'nanolab' },
      { t: 'SA', m: 3, q: 'Write any three advantages and three disadvantages of robots.', sol: '<p><b>Advantages</b>: (1) they can work 24 × 7, reducing absenteeism; (2) they are more precise and error-free, stronger and faster; (3) they can work in extreme conditions and dangerous tasks, such as space, under water, bomb disposal and nuclear plants.</p><p><b>Disadvantages</b>: (1) they have no emotions, conscience or empathy; (2) they increase unemployment; (3) they cannot handle unexpected situations, and a small fault can cause a large loss.</p>', topic: 'robot' },
      { t: 'SA', m: 3, q: 'Write any three uses of artificial intelligence in robots and machines.', sol: '<p>1. <b>Face recognition</b>.</p><p>2. Responding to the player’s actions in <b>computer games</b>, and taking <b>decisions based on earlier actions</b>.</p><p>3. <b>Regulating traffic</b> by analysing the density of traffic on roads, and <b>translating</b> from one language to another.</p>', topic: 'robot' },
      { t: 'SA', m: 3, q: 'Write any three recent advances in medical diagnosis and therapy.', sol: '<p>1. <b>Virtual reality</b>: trains surgeons and reduces pain by keeping the brain busy with a virtual world.</p><p>2. <b>Wireless brain sensors</b>: monitor pressure and temperature inside the skull and are then absorbed by the body.</p><p>3. <b>Robotic surgery</b>: robot arms controlled by the surgeon give precision in minimally invasive and open operations.</p><p>(Any three of the eight: also precision medicine, health wearables, artificial organs, 3D printing, smart inhalers.)</p>', topic: 'med' },
      { t: 'SA', m: 3, q: 'What are gravitational waves? Write their source and the key dates.', sol: '<p>Gravitational waves are <b>disturbances in the curvature of space-time</b> that travel at the speed of light.</p><p><b>Source</b>: every accelerated mass emits them, but they are very weak; <b>black holes</b> are the strongest sources, and the waves detected came from two merging black holes.</p><p><b>Dates</b>: proposed by <b>Albert Einstein in 1915</b>, detected in <b>2015</b>, Nobel Prize in <b>2017</b>.</p>', topic: 'cosmos' },
      { t: 'SA', m: 3, q: 'Write a short note on subatomic particles and the Higgs particle.', sol: '<p>Once the atom was thought to be the basic unit of matter. It was later found to contain <b>electrons, protons and neutrons</b>.</p><p>In the 1960s <b>quarks</b> were discovered: protons and neutrons are made of quarks, which interact through <b>gluons</b>.</p><p>The <b>Higgs particle</b> gives mass to particles such as protons and neutrons. Peter Higgs and François Englert received the <b>2013</b> Nobel Prize in Physics for it.</p>', topic: 'cosmos' },
      { t: 'SA', m: 5, q: 'Discuss the applications of nanomaterials in various fields.', sol: '<p>Nanomaterials have new mechanical, electrical, optical and magnetic properties, so they are used in almost every field:</p><p>1. <b>Medicine</b>: targeted drug delivery (surface designed to bind to chosen cells), better imaging, silver nanoparticles in antibacterial wound dressings.</p><p>2. <b>Textiles</b>: stain-repellent, wrinkle-free, antibacterial and UV-protective fabrics.</p><p>3. <b>Sports</b>: ski wax, lighter and stronger rackets and bats, longer-lasting balls.</p><p>4. <b>Automobiles</b>: scratch-resistant paint, lighter and stronger parts that save fuel.</p><p>5. <b>Electronics</b>: smaller, faster chips and memory, better displays.</p><p>6. <b>Energy</b>: more efficient solar cells and longer-lasting batteries.</p><p>7. <b>Cosmetics</b>: sunscreens with nano zinc oxide that block ultraviolet but look clear.</p><p>8. <b>Construction and household</b>: thermal insulation, flame retardants and facade coatings; ceramic coatings for irons and cleaners for glass and floors.</p><p>(The book also names the chemical industry, engineering (scratch-resistant and wear-resistant coatings) and food and drinks (packaging, shelf-life sensors).) Write at least five fields, each with an example.</p>', topic: 'nanolab' },
      { t: 'SA', m: 5, q: 'Discuss the functions of the key components of a robot.', sol: '<p>Draw the block diagram: power conversion unit feeding the sensors, control system and actuators; sensors → control system → actuators → manipulator and locomotion.</p><p>1. <b>Power conversion unit</b>: supplies energy from batteries, solar power or hydraulics.</p><p>2. <b>Actuators</b>: convert energy into motion, usually rotary or linear.</p><p>3. <b>Electric motors</b>: AC, brushed DC, brushless DC and geared DC motors drive wheels and joints.</p><p>4. <b>Pneumatic air muscles</b>: contract and expand with air, by about 40%.</p><p>5. <b>Muscle wires</b>: shape memory alloy wires that contract by about 5% when current passes.</p><p>6. <b>Piezo and ultrasonic motors</b>: precise motors used mainly in industrial robots.</p><p>7. <b>Sensors</b>: give real-time information about the surroundings, such as sight, touch and temperature.</p><p>8. <b>Locomotion</b>: legged, wheeled, combined legged and wheeled, or tracked (slip or skid).</p>', topic: 'robot' },
      { t: 'SA', m: 5, q: 'Elaborate any two types of robots with relevant examples.', sol: '<p><b>1. Human robots (humanoids)</b>: made to look like people and copy human actions such as walking, lifting and sensing. They have sensors for sight, sound and touch, a control system with artificial intelligence, and legged locomotion. Uses: receptionists and guides, care helpers, research on walking machines, and work in places that were built for people.</p><p><b>2. Industrial robots</b>: programmable arms fixed in factories. The six main types are Cartesian, SCARA, cylindrical, delta, polar and vertically articulated. Example: Unimate, the first programmable robot, moved hot car parts at General Motors in 1961; today vertically articulated arms weld and paint car bodies, and SCARA and delta robots pick, sort and pack small items quickly. They use electric motors or piezo motors as actuators and work 24 × 7 with high precision.</p><p>(Other types that may be described: space robots such as Mars rovers, military robots for bomb disposal, household robots such as vacuum cleaners and lawn mowers, and nano-robots being developed for the bloodstream.)</p>', topic: 'robot' },
      { t: 'SA', m: 5, q: 'Comment on the recent advancements in medical diagnosis and therapy.', sol: '<p>Medicine depends on physics, and new technology has improved diagnosis and treatment. The eight recent advances are:</p><p>1. <b>Virtual reality</b>: trains surgeons; distracts the brain from processing pain.</p><p>2. <b>Precision medicine</b>: treatment tailored to the person’s genes, environment and lifestyle.</p><p>3. <b>Health wearables</b>: track vital signs, fitness and location; with AI and big data they help diagnose, treat, monitor and prevent illness.</p><p>4. <b>Artificial organs</b>: engineered devices or tissues implanted or connected to the body to replace or support an organ.</p><p>5. <b>3D printing</b>: custom-made parts in audiology, dentistry and orthopaedics.</p><p>6. <b>Wireless brain sensors</b>: monitor pressure and temperature in the skull and are absorbed by the body, so no removal surgery.</p><p>7. <b>Robotic surgery</b>: overcomes the limits of minimally invasive surgery and adds precision in open surgery.</p><p>8. <b>Smart inhalers</b>: Bluetooth inhalers that record use and remind asthma patients.</p>', topic: 'med' }
    ],
    cards: [
      ['1 nanometre', '10⁻⁹ m, one-billionth of a metre'], ['Nanoscale', 'about 1 nm to 100 nm'], ['Nano solid vs bulk solid', 'particles smaller than 100 nm vs larger than 100 nm'],
      ['Nanoscience vs nanotechnology', 'study at the nanoscale vs design, production, characterisation and application of nanomaterials'], ['Why nano properties differ', 'quantum confinement effects and surface effects'], ['Nano in nature', 'lotus leaf, Morpho butterfly, peacock feather, parrot fish'],
      ['Top-down', 'break a bulk solid down to nano size'], ['Bottom-up', 'assemble atoms and molecules'], ['Ski wax', 'a nano product used in sports'],
      ['Why nanoparticles may harm', 'size close to proteins: enter tissues, cross cell membranes, reach blood, liver, heart'], ['Surface to volume of a cube', '6/a: smaller cube, more surface'], ['Robot', 'mechanical device with electronic circuitry, programmed for a task'],
      ['Unimate', 'first digitally operated programmable robot, George Devol, 1954'], ['Father of the robotics industry', 'Joseph Engelberger'], ['Word robot', 'Karel Čapek, 1920, from rabota (work)'],
      ['Air muscle vs muscle wire', 'about 40% vs about 5% contraction'], ['Robot materials', 'aluminium and steel; steel several times stronger'], ['Pain and virtual reality', 'VR keeps the brain busy so it processes less pain'],
      ['Wireless brain sensors', 'monitor pressure and temperature in the skull, then dissolve'], ['Higgs particle', 'gives mass to protons and neutrons; Nobel 2013'], ['Gravitational waves', 'ripples in space-time; Einstein 1915, detected 2015, Nobel 2017'],
      ['Black hole', 'nothing, not even light, escapes; Sagittarius A* at the centre of the Milky Way']
    ],
    exam: {
      intro: 'Unit 11 is a short reading unit with no derivations, so its marks come from exact definitions, named examples, dates and well-ordered lists. Expect one-mark questions on nano sizes, robot materials, the Higgs particle and gravitational waves, two-mark answers such as nanoscience versus nanotechnology or why steel is used, and long answers built from the book’s lists: applications and harmful effects of nanoparticles, robot components and types, and the eight medical advances.',
      steps: ['For a definition, give the exact meaning in one sentence and add one example (ZnO for nano versus bulk, lotus leaf for nano in nature).', 'For a difference question, write two matched lines, one for each side, so the examiner can tick both.', 'For a list answer, number the points and give one line of explanation for each; five explained points beat eight bare names.', 'For a size question, change every size into nanometres first (1 µm = 1000 nm), then compare with 100 nm.', 'For gravitational waves and the Higgs particle, write the dates and names exactly: Einstein 1915, detected 2015, Nobel 2017; Higgs and Englert, 2013.', 'For robot components, draw the small block diagram (power, sensors, control, actuators, locomotion) before the list.'],
      present: ['Number the points of every 3-mark and 5-mark answer and underline the key word in each.', 'Write units with sizes: 30 nm, 3 × 10⁻⁸ m, never a bare number.', 'In the robot components answer, a neat labelled block diagram earns attention and organises the points.'],
      traps: ['Writing 1 nm = 10⁻⁶ m (that is a micrometre).', 'Calling assembling atoms the top-down approach.', 'Swapping the 40% (air muscle) and 5% (muscle wire) contractions.', 'Saying Čapek invented the first robot; he introduced the word, Devol invented Unimate.', 'Answering radiology or precision medicine for the technology that stops the brain processing pain; it is virtual reality.', 'Writing about quantum information theory, 11.2.4 or 11.4.1 as main points; they are not for examination.'],
      plan: [['Day 1', 'Nanoscience: definitions, nano versus bulk, nature examples, top-down and bottom-up, applications and harmful effects; the nano scale and surface-to-volume labs and the nano sort.'], ['Day 2', 'Robotics: definition, history, parts, key components, types, uses, advantages and disadvantages; the actuator calculator and the component sort.'], ['Day 3', 'Medical advances (all eight, in order), particle physics, gravitational waves and black holes; the timeline lab.'], ['Day 4', 'All practice questions on paper, especially the 3-mark and 5-mark lists, then the memory cards twice.']]
    }
  };
})();
