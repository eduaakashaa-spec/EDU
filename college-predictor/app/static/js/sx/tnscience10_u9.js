/* Science Studio (TN Class 10), Unit 9 Solutions: Tips and tricks and Infographic
   (drawn by static/js/studio_extras.js with the figure kit static/js/studio_figs.js; shapes in tools/studio_extras/check.js).
   Tamil Nadu State Board Science, Class 10, Unit 9, and the lesson page static/js/tnscience10_u9.js: solubility of NaCl 36 g in 100 g of
   water at 25 °C, solubility per 100 g of solvent, mass and volume percentage per 100 of solution, Henry's law, hydrated salts,
   hygroscopic and deliquescent substances. The bars are drawn to scale. In the temperature figure the potassium nitrate and common salt
   curves follow measured values (shape only, no numbers shown) and the gas curve shows the trend only. Every figure is a function. */
(function () {
  var F = window.SX_FIG, C = F.C;
  function n(v) { return Math.round(v * 10) / 10; }
  function T(x, y, t, o) { return F.lab(x, y, t, Object.assign({ s: 11, c: C.navy, b: 1 }, o || {})); }
  function N(x, y, t, o) { return F.lab(x, y, t, Object.assign({ s: 10, c: C.ink }, o || {})); }
  // evenly spread dots inside a box (solute particles)
  function spread(x, y, w, h, nx, ny, c, r) { var s = '', i, j; for (i = 0; i < nx; i++) for (j = 0; j < ny; j++) s += F.dot(x + (i + 0.5 + (j % 2) * 0.35) * w / nx, y + (j + 0.5) * h / ny, c || C.or, r || 1.8); return s; }
  function crystals(x, y, k, c) { var s = '', i; for (i = 0; i < k; i++) s += F.rect(x + (i % 4) * 7 + (i > 3 ? 3 : 0), y - (i > 3 ? 6 : 0), 5, 5, { fill: c || '#ffffff', c: C.mut, w: 0.9 }); return s; }

  // ---- figures (each a function: call it where it is shown)
  function figSolution() {
    var s = crystals(14, 78, 7) + N(28, 96, 'solute', { b: 1, c: C.or }) + T(56, 74, '+', { s: 13 }) +
      F.beakerFrag(70, 40, 50, 46, { level: 0.75 }) + N(95, 96, 'solvent', { b: 1, c: C.blue }) + F.arrow(128, 66, 150, 66, { c: C.or }) +
      F.beakerFrag(160, 40, 56, 46, { level: 0.75 }) + spread(163, 54, 50, 30, 6, 3) + N(188, 96, 'solution', { b: 1, c: C.navy }) +
      N(115, 16, 'a homogeneous mixture', { s: 10.5, b: 1, c: C.navy });
    return F.svg(230, 106, s, 'a solute (salt crystals) added to a solvent (water) gives a solution in which the solute particles are spread evenly: a homogeneous mixture');
  }
  // true solution, colloid, suspension
  function figThree() {
    var s = F.beakerFrag(16, 22, 56, 60, { level: 0.8 }) + spread(19, 38, 50, 40, 7, 4, C.or, 1) +
      F.beakerFrag(92, 22, 56, 60, { level: 0.8, fill: C.f1 }) + spread(95, 38, 50, 40, 5, 3, C.mut, 2.4) +
      F.beakerFrag(168, 22, 56, 60, { level: 0.8 });
    s += F.line(84, 56, 154, 56, { c: C.amber, w: 2, dash: 1 }) + F.arrow(4, 56, 18, 56, { c: C.amber, h: 4, w: 2 });
    var x; for (x = 172; x <= 218; x += 6) s += F.circ(x, 77 - (x % 4) / 2, 2.8, { fill: C.amber, c: C.amber, w: 0.8 });
    s += T(44, 96, 'true solution', { s: 10 }) + T(120, 96, 'colloid', { s: 10 }) + T(196, 96, 'suspension', { s: 10 }) +
      N(44, 110, 'clear', { s: 9.5 }) + N(120, 110, 'scatters light', { s: 9.5 }) + N(196, 110, 'settles', { s: 9.5 }) +
      N(44, 12, '1 to 10 Å', { s: 9.5, c: C.or }) + N(120, 12, '10 to 2000 Å', { s: 9.5, c: C.or }) + N(196, 12, 'above 2000 Å', { s: 9.5, c: C.or });
    return F.svg(240, 118, s, 'a true solution has particles of 1 to 10 angstrom and is clear; a colloid has particles of 10 to 2000 angstrom and scatters a beam of light; a suspension has particles above 2000 angstrom that settle on standing');
  }
  // unsaturated, saturated, supersaturated NaCl solutions at 25 °C
  function figSat() {
    var s = F.beakerFrag(14, 26, 56, 56, { level: 0.75 }) + spread(17, 44, 50, 34, 4, 2) +
      F.beakerFrag(92, 26, 56, 56, { level: 0.75 }) + spread(95, 44, 50, 26, 7, 3) + crystals(104, 76, 7) +
      F.beakerFrag(170, 26, 56, 56, { level: 0.75 }) + spread(173, 44, 50, 34, 8, 4) + crystals(210, 39, 1, C.or2) + F.arrow(213, 16, 213, 35, { c: C.or, h: 5 });
    s += N(42, 14, '15 g', { b: 1, c: C.or }) + N(120, 14, '36 g', { b: 1, c: C.or }) + N(207, 12, 'add a crystal', { s: 9, c: C.or, a: 'end' }) +
      T(42, 96, 'unsaturated', { s: 10 }) + T(120, 96, 'saturated', { s: 10 }) + T(198, 96, 'supersaturated', { s: 10 }) +
      N(120, 112, 'NaCl in 100 g of water at 25 °C', { s: 9.5, c: C.mut });
    return F.svg(240, 118, s, 'common salt in 100 g of water at 25 degrees: with 15 g the solution is unsaturated, with 36 g it is saturated and extra salt stays undissolved, and a supersaturated solution holds more and throws out crystals when one crystal is added');
  }
  // 36 g of salt and 100 g of water, to scale (1.6 px per gram)
  function figSol100() {
    var k = 1.6, s = F.rect(14, 26, 100 * k, 20, { fill: C.water, c: C.blue, w: 1.2 }) + F.rect(14, 56, 36 * k, 20, { fill: '#ffffff', c: C.mut, w: 1.2 });
    s += T(14 + 50 * k, 36.5, 'water 100 g', { s: 10.5, c: C.blue }) + T(14 + 18 * k, 66.5, '36 g', { s: 10, c: C.or }) + N(14 + 36 * k + 6, 66, 'NaCl at most', { a: 'start' }) +
      N(100, 12, 'solubility at 25 °C', { b: 1, c: C.navy }) + N(100, 92, '36 g per 100 g of water: saturated', { s: 9.5 });
    return F.svg(200, 100, s, 'drawn to scale: 100 g of water at 25 degrees holds at most 36 g of common salt, so its solubility is 36 g per 100 g of water');
  }
  // solubility and temperature
  function figCurve() {
    var X = function (t) { return 30 + t * 1.75; }, Y = function (v) { return 116 - v * 0.4; };
    var kno3 = [[0, 13.3], [20, 31.6], [40, 63.9], [60, 110], [80, 169], [100, 246]], nacl = [[0, 35.7], [20, 36], [40, 36.6], [60, 37.3], [80, 38.4], [100, 39.2]],
      gas = [[0, 60], [20, 43], [40, 30.8], [60, 22.1], [80, 15.8], [100, 11.3]], P = function (d) { return d.map(function (p) { return [X(p[0]), Y(p[1])]; }); };
    var ex = F.curve(P(kno3), { c: C.or, w: 2 }) + F.curve(P(nacl), { c: C.navy, w: 2 }) + F.curve(P(gas), { c: C.ok, w: 2, dash: 1 }) +
      T(112, 50, 'KNO₃', { s: 10.5, c: C.or }) + T(196, 91, 'NaCl', { s: 10.5 }) + T(50, 80, 'a gas', { s: 10.5, c: C.ok });
    return F.axes({ w: 220, h: 140, ox: 30, oy: 116, x: 'temperature', y: 'solubility', extra: ex,
      label: 'how solubility changes with temperature: potassium nitrate dissolves much more in hot water, common salt only a little more, and a gas dissolves less as the water warms' });
  }
  // Henry's law: closed bottle under pressure, open bottle fizzing
  function bottle(x, open) {
    var s = F.path('M' + (x + 12) + ' 20 L' + (x + 12) + ' 34 Q' + x + ' 40 ' + x + ' 52 L' + x + ' 104 Q' + x + ' 108 ' + (x + 4) + ' 108 L' + (x + 40) + ' 108 Q' + (x + 44) + ' 108 ' + (x + 44) + ' 104 L' + (x + 44) + ' 52 Q' + (x + 44) + ' 40 ' + (x + 32) + ' 34 L' + (x + 32) + ' 20', { c: C.navy, w: 1.6 });
    s = '<path d="M' + x + ' 56 L' + x + ' 104 Q' + x + ' 108 ' + (x + 4) + ' 108 L' + (x + 40) + ' 108 Q' + (x + 44) + ' 108 ' + (x + 44) + ' 104 L' + (x + 44) + ' 56 Z" fill="' + C.water + '"/>' + s;
    if (!open) s += F.rect(x + 9, 12, 26, 9, { fill: C.bad, c: C.bad, w: 1, r: 2 }) + spread(x + 3, 62, 38, 42, 4, 5, C.ok, 1.8);
    else { s += spread(x + 3, 80, 38, 24, 3, 2, C.ok, 1.8); var i; for (i = 0; i < 7; i++) s += F.circ(x + 10 + (i % 3) * 12, 98 - i * 11, 2.8, { c: C.ok, w: 1.1 }); }
    return s;
  }
  function figHenry() {
    var s = bottle(34, false) + bottle(150, true) + F.arrow(90, 64, 138, 64, { c: C.or }) + N(114, 52, 'open', { s: 9.5, c: C.or, b: 1 });
    s += T(56, 124, 'high pressure', { s: 10 }) + N(56, 138, 'more CO₂ dissolved', { s: 9.5 }) + T(172, 124, 'pressure falls', { s: 10 }) + N(172, 138, 'CO₂ fizzes out', { s: 9.5 });
    return F.svg(234, 146, s, 'Henry\'s law: a closed soda bottle under high pressure holds much dissolved carbon dioxide; when it is opened the pressure falls, the gas becomes less soluble and escapes as bubbles');
  }
  // mass percentage, to scale (4 px per gram)
  function figMassPct() {
    var k = 4, s = F.rect(14, 24, 5 * k, 22, { fill: '#ffffff', c: C.or, w: 1.3 }) + F.rect(14 + 5 * k, 24, 45 * k, 22, { fill: C.water, c: C.blue, w: 1.2 });
    s += F.line(24, 24, 24, 16, { c: C.or, w: 1 }) + N(24, 9, 'salt 5 g', { b: 1, c: C.or, s: 9.5 }) + T(14 + 5 * k + 22.5 * k, 35.5, 'water 45 g', { s: 10.5, c: C.blue }) +
      F.arrow(14, 56, 214, 56, { c: C.mut, both: 1, h: 5, w: 1.2 }) + N(114, 68, 'solution 50 g', { b: 1, c: C.navy }) +
      N(114, 86, 'mass % = 5 ÷ 50 × 100 = 10%', { b: 1, c: C.or, s: 10.5 });
    return F.svg(228, 96, s, 'drawn to scale: 5 g of salt in 45 g of water makes 50 g of solution, so the mass percentage is 5 divided by 50 times 100 = 10 percent');
  }
  // heating blue vitriol
  function figHeat() {
    var x1 = 52, y1 = 48, x2 = 186, y2 = 62, dx = x2 - x1, dy = y2 - y1, L = Math.sqrt(dx * dx + dy * dy), ux = dx / L, uy = dy / L, px = -uy * 8, py = ux * 8;
    var s = '<path d="M' + n(x1 + px) + ' ' + n(y1 + py) + ' L' + n(x2 + px) + ' ' + n(y2 + py) + ' M' + n(x1 - px) + ' ' + n(y1 - py) + ' L' + n(x2 - px) + ' ' + n(y2 - py) +
      ' M' + n(x1 + px) + ' ' + n(y1 + py) + ' A8 8 0 0 1 ' + n(x1 - px) + ' ' + n(y1 - py) + '" fill="none" stroke="' + C.navy + '" stroke-width="1.6"/>';
    var i; for (i = 0; i < 6; i++) s += F.rect(x1 - 2 + i * 6, y1 + 1 + i * 0.6 + (i % 2) * 2, 5, 4, { fill: i < 3 ? C.blue : '#ffffff', c: C.navy, w: 0.8 });
    for (i = 0; i < 4; i++) s += F.circ(150 + i * 9, 64 + i * 0.9, 1.9, { fill: C.water, c: C.blue, w: 0.9 });
    s += '<path d="M66 104 C61 98 62 88 66 80 C70 88 71 98 66 104 Z" fill="' + C.or2 + '" stroke="' + C.or + '" stroke-width="1.3"/>' + F.rect(60, 104, 12, 8, { fill: C.f2, c: C.navy, w: 1.2 });
    s += N(60, 24, 'blue turns white', { b: 1, c: C.blue }) + N(168, 40, 'water drops', { b: 1, c: C.blue }) + N(140, 92, 'mouth kept a little lower', { s: 9.5, c: C.mut }) +
      N(140, 110, 'CuSO₄·5H₂O → CuSO₄ + 5H₂O', { b: 1, c: C.navy, s: 10.5 });
    return F.svg(240, 118, s, 'heating blue copper sulphate crystals in a test tube held with its mouth a little lower: the water of crystallisation is driven off and condenses as drops near the mouth, and the crystals turn into white anhydrous copper sulphate');
  }
  // hygroscopic and deliquescent
  function figDry() {
    var s = F.path('M12 52 Q56 72 100 52', { c: C.navy, w: 1.6 }) + F.path('M130 52 Q174 72 218 52', { c: C.navy, w: 1.6 });
    var i; for (i = 0; i < 9; i++) s += F.circ(36 + (i % 5) * 10 + (i > 4 ? 5 : 0), 54 - (i > 4 ? 6 : 0), 4, { fill: C.f1, c: C.blue, w: 1 });
    s += '<path d="M146 58 Q174 70 202 58 Q174 62 146 58 Z" fill="#f3ead8" stroke="' + C.amber + '" stroke-width="1"/>';
    s += F.dot(160, 30, C.blue, 2) + F.dot(184, 24, C.blue, 2) + F.dot(56, 26, C.blue, 2) + F.dot(76, 30, C.blue, 2) + F.arrow(56, 30, 56, 42, { c: C.blue, h: 4, w: 1 }) + F.arrow(174, 30, 174, 50, { c: C.blue, h: 4, w: 1 });
    s += T(56, 82, 'hygroscopic', { s: 10.5 }) + N(56, 96, 'e.g. silica gel', { s: 9.5 }) + N(56, 110, 'stays solid', { s: 9.5, c: C.mut }) + T(174, 82, 'deliquescent', { s: 10.5, c: C.amber }) + N(174, 96, 'e.g. FeCl₃', { s: 9.5 }) + N(174, 110, 'turns into a solution', { s: 9.5, c: C.mut }) +
      N(115, 10, 'both take water vapour from the air', { s: 9.5, c: C.mut });
    return F.svg(232, 118, s, 'both take moisture from the air: hygroscopic silica gel absorbs it and stays solid, while deliquescent ferric chloride absorbs it and dissolves to form a solution');
  }
  // types of solution by physical state
  function figTypes() {
    return F.svg(224, 106, F.grid(4, 4, [102, 114], 16, [['solute in solvent', 'example'], ['gas in liquid', 'soda water'], ['liquid in liquid', 'alcohol in water'], ['solid in liquid', 'salt in water'], ['solid in solid', 'alloys'], ['gas in gas', 'air']], { s: 10 }),
      'types of solution by state: gas in liquid, soda water; liquid in liquid, alcohol in water; solid in liquid, salt in water; solid in solid, alloys; gas in gas, air');
  }

  window.SX = {
    studio: 'tnscience10', id: 'u9',

    tips: {
      title: 'Solutions',
      tagline: 'Solubility counts per 100 g of solvent; percentage counts per 100 of solution.',
      about: { text: 'A <b>solution</b> is a homogeneous mixture of a <b>solute</b> (smaller amount) in a <b>solvent</b> (larger amount). This unit sorts solutions by state and by how much solute they hold, measures the most that can dissolve (<b>solubility</b>), shows how temperature and pressure change it, and gives the strength of a solution as <b>mass %</b> or <b>volume %</b>. It ends with hydrated salts and substances that take water from the air.', fig: figSolution() },
      example: { text: 'At 25 °C, 100 g of water dissolves at most 36 g of NaCl. So 250 g of water holds $36 \\times \\dfrac{250}{100} = 90$ g. The saturated solution weighs $90 + 250 = 340$ g, and its mass percentage is $\\dfrac{90}{340} \\times 100 = 26.47\\%$.', fig: figSol100() },
      remember: ['Solubility: divide by the solvent; mass %: divide by the solution', 'Most solids dissolve more when hot; gases dissolve less when hot and more under pressure', 'Always give the temperature with a saturated solution or a solubility'],
      tips: [
        { icon: 'scale', col: 'navy', title: 'Solvent is the larger amount', how: 'Decide the solvent by amount, not by the name. Then name the type from the states: state of the solute in state of the solvent.', fig: figTypes(),
          ex: ['Soda water: CO₂ (solute) in water (solvent): gas in liquid', 'Iodine in carbon tetrachloride: a non-aqueous solution, because the solvent is not water'] },
        { icon: 'search', col: 'teal', title: 'Test for saturation', how: 'Add a little more solute at the same temperature and stir. It dissolves: unsaturated. It stays: saturated. Solid comes out: supersaturated.', fig: figSat(),
          ex: ['20 g of NaCl in 50 g of water at 25 °C: 50 g of water holds $36 \\times \\dfrac{50}{100} = 18$ g', 'So 2 g stays undissolved: the solution is saturated'] },
        { icon: 'ruler', col: 'or', title: 'Solubility: scale to 100 g', how: 'Solubility $= \\dfrac{\\text{mass of solute}}{\\text{mass of solvent}} \\times 100$ for a saturated solution. Turn it round to find the water needed.', fig: figSol100(),
          ex: ['$7.5$ g saturates $30$ g of water: $\\dfrac{7.5}{30} \\times 100 = 25$ g per 100 g of water', 'Water to dissolve $18$ g of NaCl at 25 °C: $\\dfrac{18 \\times 100}{36} = 50$ g'] },
        { icon: 'flame', col: 'amber', title: 'Heat helps solids, hurts gases', how: 'A solid that takes in heat as it dissolves (KNO₃) dissolves more when hot. One that gives out heat (CaO) dissolves less. A gas always dissolves less in warm water.', fig: figCurve(),
          ex: ['Cold water holds more dissolved oxygen, so more fish live in cold water', 'Common salt dissolves only a little more in hot water'] },
        { icon: 'bolt', col: 'ok', title: 'Henry\'s law: pressure pushes gas in', how: 'At constant temperature, the solubility of a gas in a liquid is directly proportional to the pressure of the gas over it. Pressure hardly changes the solubility of a solid or a liquid.', fig: figHenry(),
          ex: ['Soda water is bottled with CO₂ under high pressure', 'On opening, the pressure falls, CO₂ becomes less soluble and escapes as fizz'] },
        { icon: 'sigma', col: 'vio', title: 'Mass % divides by the solution', how: 'Add solute and solvent first. Mass % $= \\dfrac{\\text{mass of solute}}{\\text{mass of solution}} \\times 100$. To make a solution, solute $= \\dfrac{\\% \\times \\text{total}}{100}$.', fig: figMassPct(),
          ex: ['$12$ g of sugar in $68$ g of water: $\\dfrac{12}{80} \\times 100 = 15\\%$', '$200$ g of a $5\\%$ salt solution: salt $= \\dfrac{5 \\times 200}{100} = 10$ g, water $= 190$ g'] },
        { icon: 'flask', col: 'navy', title: 'Volume % for liquids in liquids', how: 'Use volumes for a liquid in a liquid, and take the volume of solution as solute plus solvent, as the textbook does. Never mix grams and millilitres in one fraction.',
          ex: ['$30$ mL of alcohol in $120$ mL of water: solution $= 150$ mL', 'Volume % $= \\dfrac{30}{150} \\times 100 = 20\\%$'] },
        { icon: 'atom', col: 'or', title: 'Count the waters after the dot', how: 'The dot in CuSO₄·5H₂O means five water molecules are held in each crystal unit, not a multiplication. Heating drives them off; adding water brings the colour back.', fig: figHeat(),
          ex: ['Blue vitriol CuSO₄·5H₂O 5; gypsum CaSO₄·2H₂O 2; Epsom salt MgSO₄·7H₂O 7; washing soda Na₂CO₃·10H₂O 10', 'With Unit 7 (Cu = 63.5): water in blue vitriol $= \\dfrac{5 \\times 18}{249.5} \\times 100 = 36.07\\%$'] },
        { icon: 'eye', col: 'teal', title: 'Absorbs, or absorbs and dissolves', how: 'A hygroscopic substance takes in moisture but keeps its state. A deliquescent substance takes in so much that it dissolves into a solution.', fig: figDry(),
          ex: ['Hygroscopic: silica gel, conc. H₂SO₄, quicklime CaO (drying agents)', 'Deliquescent: FeCl₃, CaCl₂, MgCl₂, NaOH, KOH (keep in airtight bottles)'] }
      ],
      types: { title: 'How the unit is asked in the SSLC paper', items: [
        { name: '1 mark (Part I)', note: 'The solute or solvent, the type of a solution, a hygroscopic or deliquescent substance, the formula of a hydrated salt' },
        { name: '2 marks (Part II)', note: 'Define solubility or a saturated solution; state Henry\'s law; a two-line mass % or volume % sum' },
        { name: '4 marks (Part III)', note: 'True solution, colloid and suspension; factors affecting solubility; solubility problems', fig: figThree() },
        { name: '7 marks (Part IV)', note: 'Heating copper sulphate crystals with the equation and a diagram, often with a solubility or percentage problem', fig: figHeat() }
      ] },
      checklist: ['Can you define solution, solute, solvent, solubility and a saturated solution?', 'Can you give an example of each type of solution by state?', 'Can you explain the effect of temperature and pressure on solubility, with Henry\'s law?', 'Can you find solubility, mass % and volume % and the masses needed to make a solution?', 'Can you describe heating blue vitriol, with the equation and a diagram?', 'Can you tell hygroscopic and deliquescent substances apart with examples?'],
      motto: 'Solvent at the bottom for solubility; solution at the bottom for percentage.'
    },

    map: {
      title: 'Solutions',
      theme: 'How much dissolves, and how strong',
      big: 'A solution is a homogeneous mixture of a solute in a solvent. The most that can dissolve in 100 g of solvent is the solubility, which depends on the substances, the temperature and, for gases, the pressure. How much is actually dissolved is the concentration, given as a mass or volume percentage.',
      hub: { name: 'Solute + solvent = solution', fig: figSolution(),
        f: ['Solubility $= \\dfrac{\\text{mass of solute}}{\\text{mass of solvent}} \\times 100$', 'Mass % $= \\dfrac{\\text{mass of solute}}{\\text{mass of solution}} \\times 100$', 'NaCl: 36 g in 100 g of water at 25 °C'] },
      nodes: [
        { name: 'True solution, colloid, suspension', fig: figThree(), key: 'True solution: particles 1 to 10 Å', note: 'A colloid scatters light; a suspension settles.' },
        { name: 'Types of solution', fig: figTypes(), key: 'Solute state in solvent state', note: 'Aqueous: water is the solvent; non-aqueous: CS₂, CCl₄.' },
        { name: 'Saturated or not', fig: figSat(), key: 'Saturated: no more dissolves at that temperature', note: 'A supersaturated solution is unstable.' },
        { name: 'Solubility', fig: figSol100(), key: 'Grams per 100 g of solvent', note: 'Always quoted with the temperature.' },
        { name: 'Temperature and nature', fig: figCurve(), key: 'Solids: more when hot; gases: less', note: 'Like dissolves like: salt in water, iodine in CCl₄.' },
        { name: 'Henry\'s law', fig: figHenry(), key: 'Gas solubility $\\propto$ pressure', note: 'At constant temperature; explains the fizz of soda.' },
        { name: 'Concentration', fig: figMassPct(), key: 'Mass % and volume %', note: 'Divide by the solution, not the solvent.' },
        { name: 'Hydrated salts and moisture', fig: figHeat(), key: 'CuSO₄·5H₂O → CuSO₄ + 5H₂O', note: 'Silica gel is hygroscopic; FeCl₃ is deliquescent.' }
      ],
      links: [[0, 1, 'a true solution is sorted by state into'], [1, 2, 'by the amount of solute it is'], [2, 3, 'the saturated amount in 100 g is the'], [4, 3, 'temperature changes the'], [5, 3, 'pressure changes a gas\'s'], [3, 6, 'what is actually dissolved is the'], [2, 7, 'crystals from a saturated solution may hold water, as in']],
      flow: { title: 'How to solve a solution problem', steps: ['Write the masses (or volumes) of solute and solvent', 'Solubility: divide by the solvent and scale to 100 g', 'Mass % or volume %: add solute and solvent, then divide by the solution', 'To make a solution: solute $= \\dfrac{\\% \\times \\text{total}}{100}$, solvent $=$ total $-$ solute', 'Write g per 100 g for solubility and % for concentration'] },
      numbers: [['36 g', 'NaCl in 100 g of water at 25 °C'], ['1 to 10 Å', 'particles of a true solution'], ['above 2000 Å', 'particles of a suspension'], ['5', 'water molecules in blue vitriol'], ['7', 'in Epsom salt and green vitriol'], ['10', 'in washing soda']],
      connect: { before: ['Class 9: matter around us', 'Unit 7: atoms and molecules'], after: ['Unit 10: types of chemical reactions and pH', 'Class 11 Chemistry: solutions'] }
    }
  };
})();
