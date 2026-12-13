/* Physics Studio (TN Class 12), Unit 11 Recent Developments in Physics: Quick sheet, Tips and tricks and Infographic
   (drawn by static/js/studio_extras.js with the figure kit static/js/studio_figs.js; shapes in tools/studio_extras/check.js).
   Scope follows the TN +2 textbook unit: nanoscience and nanotechnology (nano versus bulk, nano in nature, top-down and bottom-up,
   applications and harmful effects), robotics (parts, actuators, types, uses, advantages and disadvantages), the eight medical advances
   of 11.4.2 in the book's order, particle physics, gravitational waves and black holes. 11.2.4, 11.4.1 and quantum information theory
   are not for examination and are left out. Every figure is a function, so each use gets fresh SVG with flat fills. */
(function () {
  var F = window.SX_FIG, C = F.C;
  function T(x, y, t, o) { return F.lab(x, y, t, Object.assign({ s: 11, c: C.navy, b: 1 }, o || {})); }
  function M(x, y, t, o) { return F.mlab(x, y, t, o); }

  // ---- figures
  function figScale() {
    // log ruler from 0.1 nm (x = 10) to 100 µm (x = 190): 6 decades, 30 px each
    function X(nm) { return 10 + 30 * (Math.log(nm) / Math.LN10 + 1); }
    var s = F.rect(X(1), 34, X(100) - X(1), 16, { fill: '#fff1e5', c: C.or, w: 1.2 }) + F.line(10, 50, 190, 50, { c: C.navy, w: 1.6 }), i;
    for (i = 0; i <= 6; i++) s += F.line(10 + 30 * i, 46, 10 + 30 * i, 54, { c: C.navy, w: 1.2 });
    s += T(X(10), 42, 'nano', { s: 10, c: C.or }) + T(X(1), 64, '1 nm', { s: 9, b: 0, c: C.ink }) + T(X(100), 64, '100 nm', { s: 9, b: 0, c: C.ink }) + T(196, 64, '100 µm', { s: 9, b: 0, a: 'end', c: C.ink });
    s += F.dot(X(0.1), 50, C.vio, 3) + T(X(0.1) + 4, 22, 'atom', { s: 9, c: C.vio }) + F.dot(X(2), 50, C.vio, 3) + T(X(2), 22, 'DNA', { s: 9, c: C.vio }) +
      F.dot(X(1000), 50, C.teal, 3) + T(X(1000), 84, 'bacterium', { s: 9, c: C.teal }) + F.dot(X(8e4), 50, C.teal, 3) + T(X(8e4) - 6, 22, 'hair', { s: 9, c: C.teal }) +
      F.dot(X(100), 50, C.vio, 3) + T(X(100) + 2, 22, 'virus', { s: 9, c: C.vio }) + T(100, 100, 'each step is 10 times larger', { s: 9, b: 0, c: C.mut });
    return F.svg(200, 108, s, 'a size ruler in powers of ten from the atom to a human hair, with the nanoscale band from 1 nm to 100 nm marked');
  }
  function figBulk() {
    var s = F.rect(14, 18, 56, 56, { fill: C.f2, c: C.navy, w: 1.4 }), i, j;
    for (i = 0; i < 6; i++) for (j = 0; j < 6; j++) s += F.rect(116 + i * 10, 18 + j * 10, 8, 8, { fill: '#fff1e5', c: C.or, w: 1 });
    s += F.arrow(78, 46, 108, 46, { c: C.mut, w: 1.4, h: 5 }) + T(42, 88, 'bulk', { s: 10.5 }) + T(145, 88, 'nano', { s: 10.5, c: C.or }) +
      T(100, 102, 'same stuff, far more surface', { s: 9.5, b: 0, c: C.ink });
    return F.svg(200, 110, s, 'a bulk cube and the same cube cut into many small cubes: the material is the same but the exposed surface is much larger');
  }
  function figSV() {
    var s = F.axes({ w: 180, h: 100, ox: 26, oy: 86, x: 'a', y: 'S/V' }) + F.plot(function (a) { return 6 / a; }, { x: [0.5, 6], y: [0, 12], bx: 26, by: 10, bw: 150, bh: 76 });
    s += M(110, 30, '6/a', { s: 12 }) + T(46, 18, 'nano: huge', { s: 9.5, a: 'start', c: C.or }) + T(150, 72, 'bulk: small', { s: 9.5, c: C.navy });
    return F.svg(200, 112, s, 'the surface to volume ratio 6 over a of a cube grows sharply as the side a becomes small');
  }
  function figLotus() {
    var s = F.path('M8 70 Q100 50 192 70 L192 84 Q100 64 8 84 Z', { fill: '#dff0e4', c: C.ok, w: 1.4 }), i;
    for (i = 0; i < 18; i++) { var x = 14 + i * 10, y = 70 - 10 * (1 - Math.pow((x - 100) / 92, 2)); s += F.circ(x, y - 2.5, 2.2, { fill: '#bfe3c8', c: C.ok, w: 0.8 }); }
    s += F.circ(80, 42, 13, { fill: '#e3ecfb', c: C.navy, w: 1.4 }) + F.circ(132, 48, 8, { fill: '#e3ecfb', c: C.navy, w: 1.4 }) + F.arrow(150, 46, 172, 52, { c: C.navy, w: 1.2, h: 4 }) +
      T(46, 16, 'water beads up', { s: 9.5, c: C.navy }) + T(150, 16, 'rolls off with dirt', { s: 9.5, b: 0, c: C.ink }) + T(100, 100, 'nano bumps on a lotus leaf', { s: 9.5, c: C.ok });
    return F.svg(200, 108, s, 'self-cleaning lotus leaf: nanoscale bumps make water form round drops that roll off and carry the dirt away');
  }
  function figMake() {
    var s = F.rect(14, 10, 40, 24, { fill: C.f2, c: C.navy, w: 1.3 }) + F.arrow(34, 38, 34, 58, { c: C.or, w: 1.6, h: 5 }), i, j;
    for (i = 0; i < 4; i++) s += F.rect(14 + i * 10, 66, 8, 8, { fill: C.f2, c: C.navy, w: 1 });
    for (i = 0; i < 4; i++) s += F.dot(126 + i * 14, 72, C.vio, 3);
    s += F.arrow(146, 60, 146, 40, { c: C.or, w: 1.6, h: 5 });
    for (i = 0; i < 4; i++) for (j = 0; j < 3; j++) s += F.dot(134 + i * 8, 14 + j * 8, C.vio, 3);
    s += T(76, 22, 'top-down', { s: 10, a: 'start' }) + T(76, 36, 'break down', { s: 9, b: 0, a: 'start', c: C.ink }) + T(34, 94, 'bulk to nano', { s: 9, b: 0, c: C.ink }) +
      T(146, 94, 'atoms to nano', { s: 9, b: 0, c: C.ink }) + T(76, 56, 'bottom-up', { s: 10, a: 'start', c: C.vio }) + T(76, 70, 'build up', { s: 9, b: 0, a: 'start', c: C.ink });
    return F.svg(200, 104, s, 'top-down: a bulk solid is broken into nano pieces; bottom-up: atoms and molecules are assembled into a nanostructure');
  }
  function figRobot() {
    var s = F.rect(8, 84, 60, 16, { fill: C.f2, c: C.navy, w: 1.3 }) + F.line(38, 84, 50, 46, { c: C.ink, w: 5 }) + F.line(50, 46, 92, 32, { c: C.ink, w: 5 }) +
      F.circ(50, 46, 5, { fill: '#fff1e5', c: C.or, w: 1.5 }) + F.circ(38, 84, 5, { fill: '#fff1e5', c: C.or, w: 1.5 }) + F.path('M92 32 l10 -8 M92 32 l12 4', { c: C.ink, w: 3 }) +
      F.circ(110, 14, 4, { fill: C.teal, c: C.teal, w: 1 }) + F.rect(126, 74, 66, 26, { fill: C.f1, c: C.navy, w: 1.2, r: 4 });
    s += T(124, 12, 'sensor', { s: 9.5, a: 'start', c: C.teal }) + T(120, 46, 'manipulator', { s: 9.5, a: 'start' }) + T(84, 62, 'actuators', { s: 9.5, a: 'start', c: C.or }) +
      T(159, 83, 'control +', { s: 9, c: C.navy }) + T(159, 94, 'software', { s: 9, c: C.navy }) + T(38, 108, 'power supply', { s: 9, b: 0, c: C.ink });
    return F.svg(200, 114, s, 'parts of a robot arm: a sensor, the manipulator, actuators at the joints, the control system with software, and the power supply');
  }
  function figAct() {
    function bar(y, w0, w1, c, t1, t2) { return F.rect(14, y, w0, 10, { fill: 'none', c: C.mut, w: 1, dash: 1 }) + F.rect(14, y, w1, 10, { fill: c, c: c, w: 1 }) + T(14, y - 6, t1, { s: 9.5, a: 'start', c: C.navy }) + T(14 + w0 + 4, y + 5, t2, { s: 9, a: 'start', b: 0, c: C.ink }); }
    return F.svg(200, 100, bar(22, 120, 72, '#ffd2ad', 'air muscle: about 40%', '30 to 18 cm') + bar(62, 120, 114, '#cfc5f4', 'muscle wire: about 5%', '80 to 76 mm') +
      T(100, 92, 'dashed: relaxed, filled: contracted', { s: 9, b: 0, c: C.mut }),
      'actuators: a pneumatic air muscle contracts by about 40 percent, a shape memory alloy muscle wire by about 5 percent');
  }
  function figMed() {
    return F.svg(210, 104, F.grid(6, 6, [99, 99], 20, [['1 Virtual reality', '5 3D printing'], ['2 Precision medicine', '6 Brain sensors'], ['3 Health wearables', '7 Robotic surgery'], ['4 Artificial organs', '8 Smart inhalers']], { s: 9.5, head: false }) +
      T(105, 98, 'the order of 11.4.2', { s: 9, b: 0, c: C.mut }),
      'the eight recent advances in medical physics in the order of the textbook, from virtual reality to smart inhalers');
  }
  function figQuark() {
    var s = F.circ(60, 52, 40, { fill: '#fff4ec', c: C.or, w: 1.5 });
    var q = [[48, 36, 'u'], [76, 40, 'u'], [58, 70, 'd']], i;
    s += F.path('M48 36 q7 -5 14 0 q7 5 14 4', { c: C.ok, w: 1.4 }) + F.path('M76 40 q4 8 -4 15 q-12 7 -14 15', { c: C.ok, w: 1.4 }) + F.path('M58 70 q-8 -4 -6 -14 q4 -10 -4 -20', { c: C.ok, w: 1.4 });
    for (i = 0; i < 3; i++) s += F.circ(q[i][0], q[i][1], 8, { fill: q[i][2] === 'u' ? '#dde7fb' : '#efe9fd', c: C.navy, w: 1.3 }) + F.lab(q[i][0], q[i][1] + 0.5, q[i][2], { s: 10, b: 1, it: 1, c: C.navy });
    s += T(60, 104, 'proton', { s: 10 }) + T(112, 22, 'quarks', { s: 10, a: 'start', c: C.navy }) + T(112, 46, 'gluons hold them', { s: 9.5, a: 'start', c: C.ok }) +
      T(112, 70, 'Higgs gives mass', { s: 9.5, a: 'start', c: C.vio });
    return F.svg(214, 110, s, 'a proton is made of two up quarks and one down quark held together by gluons; the Higgs particle gives mass to such particles');
  }
  function figGW() {
    var s = '', r;
    for (r = 22; r <= 46; r += 12) s += F.circ(60, 56, r, { fill: 'none', c: C.vio, w: 1, dash: r > 40 ? 1 : 0 });
    s += F.circ(50, 56, 7, { fill: '#26244a', c: '#26244a', w: 1 }) + F.circ(72, 56, 5, { fill: '#26244a', c: '#26244a', w: 1 }) + F.path('M50 44 A14 14 0 0 1 74 48', { c: C.or, w: 1.4 }) +
      T(160, 20, '1915', { s: 10.5 }) + T(160, 34, 'Einstein proposes', { s: 9, b: 0, c: C.ink }) + T(160, 56, '2015', { s: 10.5, c: C.or }) + T(160, 70, 'first detection', { s: 9, b: 0, c: C.ink }) +
      T(160, 92, '2017', { s: 10.5, c: C.ok }) + T(160, 106, 'Nobel Prize', { s: 9, b: 0, c: C.ink });
    return F.svg(210, 112, s, 'two merging black holes send out ripples in space-time; gravitational waves were proposed in 1915, detected in 2015 and won the Nobel Prize in 2017');
  }
  function figBH() {
    var s = F.circ(70, 54, 36, { fill: 'none', c: C.or, w: 1.4, dash: 1 }) + F.circ(70, 54, 22, { fill: '#26244a', c: '#26244a', w: 1 }) +
      F.path('M8 20 Q60 28 62 40', { c: C.amber, w: 1.6 }) + F.path('M8 96 Q90 100 130 70 Q160 50 192 52', { c: C.amber, w: 1.6 }) +
      T(150, 18, 'event horizon', { s: 9.5, c: C.or }) + T(150, 32, 'no light escapes', { s: 9, b: 0, c: C.ink }) + T(136, 88, 'light bent', { s: 9.5, a: 'start', c: C.amber });
    return F.svg(200, 108, s, 'a black hole: inside the event horizon not even light escapes; light passing outside it is bent');
  }
  function figHub() {
    var ev = [[22, '1915', 'GW proposed'], [56, '1954', 'Unimate'], [90, '1961', 'robot at GM'], [124, '2013', 'Higgs Nobel'], [158, '2015', 'GW detected'], [192, '2017', 'GW Nobel']], s = '', i;
    s += F.line(8, 60, 222, 60, { c: C.navy, w: 2 });
    for (i = 0; i < ev.length; i++) {
      var x = ev[i][0] + 8, up = i % 2 === 0;
      s += F.dot(x, 60, i % 2 ? C.or : C.vio, 4) + F.line(x, up ? 54 : 66, x, up ? 40 : 80, { c: C.f3, w: 1 }) +
        T(x, up ? 32 : 90, ev[i][1], { s: 10, c: i % 2 ? C.or : C.vio }) + T(x, up ? 18 : 104, ev[i][2], { s: 8.5, b: 0, c: C.ink });
    }
    return F.svg(230, 114, s, 'a timeline of the unit: gravitational waves proposed 1915, Unimate 1954, first robot at General Motors 1961, Higgs Nobel 2013, gravitational waves detected 2015 and the Nobel 2017');
  }

  window.SX = {
    studio: 'tnphysics12', id: 'u11',

    sheet: {
      title: 'Recent Developments in Physics',
      sub: 'Nanoscience, robotics, physics in medicine, particle physics, gravitational waves and black holes, on one page.',
      parts: [
        { name: 'Nanoscience and nanotechnology', panels: [
          { name: 'The nanoscale', fig: figScale(), f: ['$1\\,\\text{nm} = 10^{-9}\\,\\text{m}$', '$1\\,\\mu\\text{m} = 1000\\,\\text{nm}$'],
            pts: ['Nanoscience: understanding matter at the nanometre scale', 'Nanotechnology: designing, making and using nanomaterials'] },
          { name: 'Nano versus bulk', fig: figBulk(),
            pts: ['Particles below $100$ nm: nano solid; above $100$ nm: bulk solid', 'Same composition, new properties: nano ZnO is clear on the skin, bulk ZnO is white', 'Causes: quantum confinement and surface effects'] },
          { name: 'Surface to volume', fig: figSV(), f: ['Cube: $\\dfrac{6a^2}{a^3} = \\dfrac{6}{a}$', 'Sphere: $\\dfrac{3}{r}$'],
            pts: ['Ten times smaller side: ten times more surface per volume'] },
          { name: 'Nano in nature', fig: figLotus(),
            pts: ['Lotus leaf: self-cleaning', 'Morpho butterfly and peacock feather: colours from nanostructures', 'Parrot fish teeth: model for very hard materials'] },
          { name: 'Making nanomaterials', fig: figMake(),
            pts: ['Top-down: break a bulk solid down (milling, etching)', 'Bottom-up: assemble atoms and molecules', 'Nanotechnology is interdisciplinary'] },
          { name: 'Uses and harmful effects',
            pts: ['Medicine, textiles, sports (ski wax), cars, electronics, energy, cosmetics, construction, food packaging, household', 'Harm: about the size of proteins, so they enter tissues and body fluids and can cross cell membranes'] }
        ] },
        { name: 'Robotics, medicine and the frontier', panels: [
          { name: 'Robotics', fig: figRobot(),
            pts: ['Main parts: sensors, power supply, control system, manipulators, software', 'Word robot: Karel Čapek, 1920', 'Unimate: George Devol, 1954; at General Motors, 1961'] },
          { name: 'Actuators and materials', fig: figAct(),
            pts: ['Actuators turn energy into motion: motors, air muscles, muscle wires, piezo motors', 'Steel is several times stronger; aluminium is softer and easier to work'] },
          { name: 'Types, uses, pros and cons',
            pts: ['Humanoids and industrial robots (Cartesian, SCARA, cylindrical, delta, polar, articulated)', 'Uses: space, industry, military, household', 'Pros: $24 \\times 7$, precise, dangerous jobs; cons: no emotions, unemployment, cannot handle the unexpected'] },
          { name: 'Physics in medicine', fig: figMed(),
            pts: ['Wireless brain sensors dissolve, so no second operation', 'Smart inhalers record each use by Bluetooth'] },
          { name: 'Particle physics', fig: figQuark(),
            pts: ['Quarks found in the 1960s; protons and neutrons are made of quarks', 'Higgs particle: CERN 2012; Nobel 2013 to Higgs and Englert'] },
          { name: 'Gravitational waves', fig: figGW(), f: ['$t = \\dfrac{d}{c}$'],
            pts: ['Ripples in the curvature of space-time, moving at the speed of light', 'Black holes are the strongest sources'] },
          { name: 'Black holes', fig: figBH(),
            pts: ['Dense end stage of massive stars; nothing escapes', 'Milky Way centre: Sagittarius A*', 'Event Horizon Telescope: eight telescopes linked'] }
        ] }
      ],
      boxes: [
        { kind: 'trick', title: 'Quick tricks', items: ['Nano if $1$ to $100$ nm: change everything to nm first', 'Surface per volume goes as $\\dfrac{1}{\\text{size}}$', 'Air muscle $40\\%$, muscle wire $5\\%$', 'Gravitational waves: $1915$, $2015$, $2017$'] },
        { kind: 'mistake', title: 'Common mistakes', items: ['Saying a nanomaterial has a different composition from the bulk', 'Swapping top-down and bottom-up', 'Saying the gluon gives mass (that is the Higgs particle)', 'Writing Newton as the one who proposed gravitational waves'] },
        { kind: 'key', title: 'Not for examination', items: ['11.2.4 and 11.4.1', 'Quantum information theory'] }
      ]
    },

    tips: {
      title: 'Recent Developments in Physics',
      tagline: 'Know the scale, the date and one example for each idea.',
      about: { text: 'This unit is short on formulas and long on <b>ideas</b>: why <b>nano</b> differs from bulk, what makes up a <b>robot</b>, the eight <b>medical</b> advances, and the frontier of <b>quarks</b>, <b>gravitational waves</b> and <b>black holes</b>. Most marks come from definitions, lists and a few sums on size.', fig: figScale() },
      example: { text: 'Gravitational waves travel at $c = 3 \\times 10^{8}$ m s$^{-1}$. From the Sun, $1.5 \\times 10^{11}$ m away, they take $t = \\dfrac{1.5 \\times 10^{11}}{3 \\times 10^{8}} = 500$ s, about $8.3$ minutes, the same as sunlight.', fig: figGW() },
      remember: ['Change every size to nm before you call it nano or bulk', 'Give one book example for every application you list', 'Keep the eight medical advances in the book’s order'],
      tips: [
        { icon: 'ruler', col: 'navy', title: 'Nano or bulk?', how: 'Change the size to nm: $1\\,\\text{nm} = 10^{-9}$ m and $1\\,\\mu\\text{m} = 1000$ nm. Below $100$ nm it is nano.', fig: figScale(),
          ex: ['$30$ nm $= 3 \\times 10^{-8}$ m: nano', '$0.5\\,\\mu$m $= 500$ nm: bulk'] },
        { icon: 'scale', col: 'or', title: 'How many times smaller', how: 'Bring both sizes to the same unit, then divide.', fig: figBulk(),
          ex: ['Hair $80\\,\\mu$m $= 80\\,000$ nm; particle $40$ nm', 'Ratio $= \\dfrac{80\\,000}{40} = 2000$ times'] },
        { icon: 'layers', col: 'teal', title: 'Surface per volume', how: 'Cube: $\\dfrac{6}{a}$; sphere: $\\dfrac{3}{r}$. Keep $a$ and $r$ in the same unit when you compare.', fig: figSV(),
          ex: ['$10$ nm cube: $\\dfrac{6}{10} = 0.6\\ \\text{nm}^{-1}$', '$1$ cm cube: $6\\ \\text{cm}^{-1} = 6 \\times 10^{-7}\\ \\text{nm}^{-1}$, so $10^{6}$ times less'] },
        { icon: 'split', col: 'vio', title: 'Cutting a cube', how: 'Side ratio $k$: number of pieces $k^3$, total surface $k$ times larger.', fig: figMake(),
          ex: ['$1\\,\\mu$m cube into $10$ nm cubes: $k = 100$', '$10^{6}$ cubes; area $6 \\times 10^{6}$ to $6 \\times 10^{8}\\ \\text{nm}^2$, $100$ times'] },
        { icon: 'leaf', col: 'ok', title: 'Nature did it first', how: 'Four examples: lotus leaf, Morpho butterfly, peacock feather, parrot fish. Name the effect with each.', fig: figLotus(),
          ex: ['Lotus: self-cleaning; Morpho and peacock: colour', 'Parrot fish teeth: very hard materials'] },
        { icon: 'bolt', col: 'amber', title: 'Actuator sums', how: 'Pull $=$ fraction $\\times$ length. Air muscle about $40\\%$, muscle wire about $5\\%$.', fig: figAct(),
          ex: ['$30$ cm air muscle: pulls $12$ cm, ends at $18$ cm', 'Wire for a $4$ mm pull: $L = \\dfrac{4}{0.05} = 80$ mm'] },
        { icon: 'clock', col: 'navy', title: 'Dates in order', how: '$1915$ Einstein, $1920$ Čapek, $1954$ Unimate, $1961$ General Motors, $1960$s quarks, $2013$ Higgs Nobel, $2015$ detection, $2017$ Nobel.', fig: figHub(),
          ex: ['Proposed $1915$, detected $2015$: a century later', 'Unimate $1954$ to GM $1961$: $7$ years'] },
        { icon: 'atom', col: 'or', title: 'Zoom into matter', how: 'Atom, nucleus, proton and neutron, quarks held by gluons. The Higgs particle gives the mass.', fig: figQuark(),
          ex: ['Atoms $0.25$ nm across in a $10$ nm row: $\\dfrac{10}{0.25} = 40$ atoms', 'Proton: two up quarks and one down quark'] }
      ],
      types: { title: 'How the +2 paper asks this unit', items: [
        { name: '1 mark', note: 'Nano size range, particle that gives mass, who proposed gravitational waves, Sagittarius A*', fig: figScale() },
        { name: '2 marks', note: 'Nanoscience and nanotechnology, top-down and bottom-up, black holes, subatomic particles', fig: figMake() },
        { name: '3 marks', note: 'Harmful effects of nanoparticles, components of a robot, gravitational waves', fig: figRobot() },
        { name: '5 marks', note: 'Applications of nanotechnology, advantages and disadvantages of robots, advances in medical physics' }
      ] },
      checklist: ['Can you define nanoscience and nanotechnology and give the size range?', 'Can you name four examples of nano in nature?', 'Can you list the parts and key components of a robot?', 'Can you list the eight medical advances in order with one line each?', 'Can you explain gravitational waves and black holes with the dates?'],
      motto: 'Scale, date, example: three things for every idea.'
    },

    map: {
      title: 'Recent Developments in Physics',
      theme: 'Physics at the frontier of new technology',
      big: 'At the nanoscale, surfaces and quantum effects give old materials new powers; robots join mechanics, electronics and computing to do work for us; medicine borrows every tool physics makes; and particle physics and cosmology push our picture of matter and space-time further.',
      hub: { name: 'A century of discoveries', fig: figHub(), f: ['$1\\,\\text{nm} = 10^{-9}\\,\\text{m}$', '$\\dfrac{S}{V} = \\dfrac{6}{a}$'] },
      nodes: [
        { name: 'The nanoscale', fig: figScale(), key: '$1$ to $100$ nm', note: 'Nano below 100 nm.' },
        { name: 'Nano versus bulk', fig: figSV(), key: '$\\dfrac{S}{V} = \\dfrac{6}{a}$', note: 'Quantum and surface effects.' },
        { name: 'Making and using nano', fig: figMake(), key: 'top-down, bottom-up', note: 'Uses everywhere; size of proteins.' },
        { name: 'Robotics', fig: figRobot(), key: 'sensors, control, actuators', note: 'Unimate 1954.' },
        { name: 'Actuators', key: '$40\\%$ and $5\\%$', note: 'Air muscle and muscle wire.' },
        { name: 'Physics in medicine', fig: figMed(), key: 'eight advances', note: 'Virtual reality to smart inhalers.' },
        { name: 'Particle physics', fig: figQuark(), key: 'quarks, gluons, Higgs', note: 'Nobel 2013.' },
        { name: 'Gravitational waves and black holes', fig: figBH(), key: '$1915$, $2015$, $2017$', note: 'Sagittarius A* at our centre.' }
      ],
      links: [[0, 1, 'small size changes properties of'], [1, 2, 'large surface makes useful'], [3, 4, 'moves through'], [2, 5, 'drug delivery links to'], [3, 5, 'robotic surgery joins'], [6, 7, 'physics of the very small and very large']],
      flow: { title: 'How to write an answer in this unit', steps: ['Define the term in one line', 'Give the size, number or date', 'Add one example from the book', 'List uses or features as points', 'End with a limit or harmful effect if asked'] },
      numbers: [['$10^{-9}$ m', 'one nanometre'], ['$100$ nm', 'nano and bulk boundary'], ['$40\\%$, $5\\%$', 'air muscle and muscle wire'], ['$1954$', 'Unimate by George Devol'], ['$2013$', 'Nobel for the Higgs particle'], ['$1915$, $2015$, $2017$', 'gravitational waves']],
      connect: { before: ['Unit 9: atoms and nuclei', 'Unit 10: electronics'], after: ['Higher studies in nanotechnology, robotics and cosmology'] }
    }
  };
})();
