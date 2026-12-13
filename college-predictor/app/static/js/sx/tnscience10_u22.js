/* Science Studio (TN Class 10), Unit 22 Environmental Management: Tips and tricks and Infographic
   (drawn by static/js/studio_extras.js with the figure kit static/js/studio_figs.js; shapes in tools/studio_extras/check.js).
   Tamil Nadu State Board Science, Class 10, Unit 22: conservation of resources, forests and deforestation (Chipko 1973), wildlife and the
   Wildlife Protection Act 1972, soil erosion, renewable and non-renewable energy, fossil fuels, solar energy, biogas, shale gas, wind,
   water and tidal energy, rainwater harvesting (eris, ooranis, Kallanai), electrical energy management, e-waste, sewage treatment and solid
   waste management with the textbook's 4R (Reduce, Reuse, Recovery, Recycle). The rain-volume rule is marked (enrichment).
   Every figure is a function, so each place that shows it gets a fresh copy. */
(function () {
  var F = window.SX_FIG, C = F.C;
  function T(x, y, t, o) { return F.lab(x, y, t, Object.assign({ s: 11, c: C.navy, b: 1 }, o || {})); }
  function S(x, y, t, o) { return F.lab(x, y, t, Object.assign({ s: 10, c: C.ink, b: 0 }, o || {})); }
  var LEAF = '#e6f4ee', SOIL = '#f6d9b4', SKY = '#eef6fd', GREY = '#e2e6ee';
  function box(x, y, w, h, t, o) { o = o || {}; return F.rect(x, y, w, h, { r: 6, fill: o.fill || '#eef3fd', c: o.c || C.navy, w: 1.1 }) + S(x + w / 2, y + h / 2, t, { s: o.s || 9.5, b: 1, c: o.tc || C.navy }); }
  function tree(x, yb, h, col) { return F.line(x, yb, x, yb - h * 0.45, { c: '#7a4a2a', w: 3 }) + F.circ(x, yb - h * 0.68, h * 0.32, { fill: LEAF, c: col || C.ok, w: 1.3 }); }
  function sun(x, y, r) { var s = '', k; for (k = 0; k < 8; k++) { var a = k * Math.PI / 4; s += F.line(x + (r + 3) * Math.cos(a), y + (r + 3) * Math.sin(a), x + (r + 8) * Math.cos(a), y + (r + 8) * Math.sin(a), { c: C.amber, w: 1.4 }); } return s + F.circ(x, y, r, { fill: C.or2, c: C.amber, w: 1.4 }); }
  function drops(x, y, n, dx) { var s = '', k; for (k = 0; k < n; k++) s += F.line(x + k * dx, y, x + k * dx - 3, y + 8, { c: C.blue, w: 1.3 }); return s; }

  // ---- figures
  function figRes() {
    var s = T(70, 12, 'Renewable', { c: C.ok }) + T(210, 12, 'Non-renewable', { c: C.bad });
    s += F.rect(8, 22, 124, 104, { r: 8, fill: '#e6f4ee', c: C.ok, w: 1.2 }) + F.rect(148, 22, 124, 104, { r: 8, fill: '#fbe3e3', c: C.bad, w: 1.2 });
    s += sun(34, 46, 8) + tree(70, 66, 40) + F.path('M96 40 q6 -6 12 0 t12 0 M96 50 q6 -6 12 0 t12 0', { c: C.teal, w: 1.6 });
    s += S(70, 82, 'forests, crops, wildlife', { s: 9 }) + S(70, 96, 'groundwater, wind, solar', { s: 9 }) + S(70, 114, 'renew by themselves', { s: 9, c: C.ok, b: 1 });
    s += F.poly([[166, 64], [176, 44], [194, 50], [200, 64]], { fill: '#3b3b46', c: '#3b3b46', w: 1 }) + F.rect(214, 36, 22, 28, { r: 3, fill: '#6b5a45', c: C.ink, w: 1 }) + F.rect(244, 46, 18, 18, { r: 2, fill: '#c8ccd6', c: C.mut, w: 1 });
    s += S(210, 82, 'coal, petroleum', { s: 9 }) + S(210, 96, 'mineral ores', { s: 9 }) + S(210, 114, 'run out with use', { s: 9, c: C.bad, b: 1 });
    return F.svg(280, 132, s, 'renewable resources such as forests, crops, wildlife, groundwater, wind and solar energy renew themselves; non-renewable resources such as coal, petroleum and mineral ores run out with continuous use');
  }
  function figForest() {
    var s = F.rect(0, 104, 280, 30, { fill: SOIL, c: 'none' }) + tree(140, 104, 84, C.ok) + tree(96, 104, 54) + tree(184, 104, 54);
    s += F.path('M120 106 l-10 16 M140 106 l0 20 M160 106 l10 16', { c: '#7a4a2a', w: 1.4 });
    s += F.ell(232, 18, 26, 10, { fill: SKY, c: C.blue, w: 1.2 }) + drops(216, 32, 5, 8);
    s += F.arrow(30, 30, 108, 52, { c: C.mut, w: 1.3, h: 5 }) + S(26, 20, 'CO₂ in', { a: 'start', s: 9.5, b: 1, c: C.mut });
    s += S(238, 54, 'more rainfall', { s: 9.5, b: 1, c: C.blue }) + S(228, 120, 'roots hold the soil', { s: 9, b: 1, c: '#7a4a2a' }) + S(54, 120, 'carbon sink', { s: 9.5, b: 1, c: C.ok });
    return F.svg(280, 134, s, 'what forests do: they take in carbon dioxide and act as a carbon sink, bring more rainfall, and their roots hold the soil, which prevents floods and erosion');
  }
  function figWild() {
    return F.svg(244, 130, F.grid(6, 6, [52, 180], 17, [['Year', 'Step for wildlife'], ['1936', 'first national park, Jim Corbett'], ['1972', 'Wildlife Protection Act'], ['1973', 'Project Tiger'], ['1976', 'Crocodile Conservation Project'], ['1992', 'Project Elephant'], ['1999', 'Sea Turtle Conservation Project']], { s: 9.5 }),
      'steps for wildlife in India: the first national park, Jim Corbett, in 1936; the Wildlife Protection Act in 1972; Project Tiger in 1973; the crocodile project in 1976; Project Elephant in 1992; the sea turtle project in 1999');
  }
  function figSoil() {
    var s = '', k;
    // terraces on a slope
    s += F.path('M8 110 L8 90 L34 90 L34 72 L60 72 L60 54 L86 54 L86 36 L112 36 L112 110 Z', { fill: SOIL, c: '#7a4a2a', w: 1.2 });
    for (k = 0; k < 4; k++) s += F.line(10 + k * 26, 89 - k * 18, 32 + k * 26, 89 - k * 18, { c: C.ok, w: 2.4 });
    s += S(60, 124, 'terracing', { b: 1, c: C.navy });
    // shelter belt
    s += F.rect(140, 96, 132, 14, { fill: SOIL, c: 'none' }) + tree(214, 96, 40) + tree(232, 96, 46) + tree(250, 96, 40);
    s += F.arrow(144, 72, 196, 72, { c: C.teal, w: 2, h: 5 }) + F.arrow(144, 84, 196, 84, { c: C.teal, w: 2, h: 5 }) + F.arrow(268, 78, 276, 78, { c: C.teal, w: 1, h: 3 });
    s += S(170, 62, 'strong wind', { s: 9, c: C.teal }) + S(206, 124, 'shelter belt', { b: 1, c: C.navy });
    return F.svg(280, 132, s, 'two ways to check soil erosion: terraces on a hill slope slow down running water; a shelter belt of trees breaks the speed of the wind');
  }
  function figFossil() {
    var s = F.rect(10, 20, 44, 76, { r: 6, fill: '#3b3b46', c: C.ink, w: 1.2 }) + S(32, 108, 'crude oil', { s: 9.5, b: 1 });
    var P = ['LPG', 'petrol', 'kerosene', 'diesel'];
    P.forEach(function (p, i) { var y = 22 + i * 22; s += F.arrow(58, 58, 118, y + 6, { c: C.mut, w: 1.1, h: 4 }) + box(122, y, 74, 14, p, { fill: i % 2 ? '#fff6d6' : '#eef3fd' }); });
    s += F.rect(214, 40, 56, 40, { r: 4, fill: GREY, c: C.navy, w: 1.2 }) + F.rect(222, 20, 10, 20, { fill: GREY, c: C.navy, w: 1 }) + F.path('M227 18 q-6 -8 2 -14', { c: C.f3, w: 1.4 });
    s += S(242, 92, 'coal: thermal', { s: 9 }) + S(242, 104, 'power plant', { s: 9 });
    return F.svg(280, 116, s, 'petroleum, crude oil, is refined into LPG, petrol, kerosene and diesel; coal is burnt in thermal power plants to make electricity');
  }
  function figCooker() {
    var s = F.poly([[40, 60], [220, 60], [200, 108], [60, 108]], { fill: '#3b3b46', c: C.ink, w: 1.4 }) + F.rect(36, 52, 188, 8, { fill: SKY, c: C.blue, w: 1.2 });
    s += F.line(220, 52, 262, 12, { c: C.navy, w: 3 }) + sun(30, 18, 9);
    s += F.arrow(46, 26, 252, 22, { c: C.amber, w: 1.2, h: 4 }) + F.arrow(248, 28, 160, 54, { c: C.amber, w: 1.2, h: 4 }) + F.rect(110, 74, 40, 22, { r: 4, fill: '#8c93a3', c: C.ink, w: 1 });
    s += S(130, 122, 'box painted black inside', { s: 9.5, b: 1 }) + S(92, 46, 'glass cover', { s: 9.5, c: C.blue, b: 1 }) + S(250, 46, 'mirror', { s: 9.5, c: C.navy, b: 1 });
    return F.svg(280, 130, s, 'a box type solar cooker: a plane mirror reflects sunlight through a thick glass cover into an insulated box painted black inside, where the food vessel is heated');
  }
  function figBiogas() {
    var s = F.rect(0, 50, 280, 74, { fill: SOIL, c: 'none' });
    s += F.rect(14, 36, 40, 18, { r: 2, fill: '#d9a066', c: '#7a4a2a', w: 1.2 }) + F.line(48, 54, 92, 98, { c: C.mut, w: 4 });
    s += F.path('M90 60 L90 112 L190 112 L190 60 Q140 22 90 60 Z', { fill: '#f3ead8', c: '#7a4a2a', w: 1.4 }) + F.rect(92, 80, 96, 30, { fill: '#d9a066', c: 'none' });
    s += F.line(140, 34, 140, 16, { c: C.navy, w: 2.4 }) + F.line(140, 16, 178, 16, { c: C.navy, w: 2.4 }) + F.ell(186, 16, 8, 4, { fill: C.or2, c: C.or, w: 1.2 });
    s += F.line(188, 98, 226, 56, { c: C.mut, w: 4 }) + F.rect(224, 38, 44, 18, { r: 2, fill: '#d9a066', c: '#7a4a2a', w: 1.2 });
    s += S(34, 28, 'dung + water', { s: 9 }) + S(140, 64, 'gas', { s: 9.5, b: 1, c: C.or }) + S(140, 96, 'digester', { s: 9.5, b: 1 }) + S(246, 28, 'slurry: manure', { s: 9 }) + S(198, 16, 'to the stove', { s: 9, a: 'start', c: C.navy });
    return F.svg(280, 124, s, 'a biogas plant: cow dung and water go into the digester, anaerobic bacteria give off gas that collects under the dome and is piped to the stove, and the spent slurry flows out to be used as manure');
  }
  function figPie() {
    var cx = 62, cy = 58, r = 44, a = 0.75 * 2 * Math.PI;
    var x1 = cx + r * Math.sin(a), y1 = cy - r * Math.cos(a);
    var s = F.path('M' + cx + ' ' + cy + ' L' + cx + ' ' + (cy - r) + ' A' + r + ' ' + r + ' 0 1 1 ' + x1.toFixed(1) + ' ' + y1.toFixed(1) + ' Z', { fill: C.or2, c: C.or, w: 1.4 });
    s += F.path('M' + cx + ' ' + cy + ' L' + x1.toFixed(1) + ' ' + y1.toFixed(1) + ' A' + r + ' ' + r + ' 0 0 1 ' + cx + ' ' + (cy - r) + ' Z', { fill: GREY, c: C.mut, w: 1.2 });
    s += T(70, 72, '75%', { c: C.or }) + S(40, 36, 'rest', { s: 9, c: C.mut });
    s += S(118, 40, 'methane, nearly 75%', { a: 'start', s: 9.5, b: 1, c: C.or }) + S(118, 60, 'rest: carbon dioxide,', { a: 'start', s: 9.5 }) + S(118, 74, 'hydrogen sulphide,', { a: 'start', s: 9.5 }) + S(118, 88, 'hydrogen', { a: 'start', s: 9.5 });
    return F.svg(240, 112, s, 'biogas drawn to scale: methane is nearly three quarters of it; the rest is carbon dioxide, hydrogen sulphide and hydrogen');
  }
  function figWind() {
    var s = F.poly([[66, 48], [72, 48], [76, 124], [62, 124]], { fill: GREY, c: C.navy, w: 1.2 }), k;
    for (k = 0; k < 3; k++) { var a = k * 2 * Math.PI / 3 - Math.PI / 2; s += F.line(69, 46, 69 + 38 * Math.cos(a), 46 + 38 * Math.sin(a), { c: C.navy, w: 3.4 }); }
    s += F.circ(69, 46, 4, { fill: C.navy, c: C.navy, w: 1 });
    s += F.path('M150 124 L150 74 L178 60 L178 124 Z', { fill: GREY, c: C.navy, w: 1.2 }) + F.rect(120, 74, 30, 50, { fill: '#dcecfb', c: C.blue, w: 1 }) + F.rect(178, 108, 60, 16, { fill: '#dcecfb', c: C.blue, w: 1 });
    s += F.circ(196, 112, 7, { fill: '#fff', c: C.or, w: 1.4 }) + F.arrow(160, 112, 186, 112, { c: C.blue, w: 1.6, h: 4 });
    s += S(69, 138, 'wind', { b: 1, c: C.navy }) + S(184, 138, 'water in a dam', { b: 1, c: C.blue }) + S(220, 96, 'turbine', { s: 9, c: C.or });
    return F.svg(270, 146, s, 'a wind turbine turns the kinetic energy of wind into electricity; water stored in a dam falls through a pipe and turns a turbine to make hydroelectricity');
  }
  function figRWH() {
    var s = F.rect(0, 100, 290, 46, { fill: SOIL, c: 'none' }) + drops(40, 4, 8, 14);
    s += F.poly([[30, 40], [100, 18], [170, 40]], { fill: '#f6d2d2', c: C.bad, w: 1.3 }) + F.rect(42, 40, 116, 60, { fill: '#fff', c: C.navy, w: 1.3 });
    s += F.line(170, 42, 186, 42, { c: C.mut, w: 3 }) + F.line(184, 42, 184, 106, { c: C.mut, w: 3 }) + F.line(184, 106, 204, 106, { c: C.mut, w: 3 });
    s += F.rect(204, 102, 56, 34, { r: 2, fill: SKY, c: C.blue, w: 1.3 }) + F.rect(206, 118, 52, 16, { fill: '#dcecfb', c: 'none' });
    var k; for (k = 0; k < 6; k++) s += F.circ(214 + k * 8, 110, 2.4, { fill: '#c8ccd6', c: C.mut, w: 0.6 });
    s += F.arrow(232, 138, 232, 146, { c: C.blue, w: 1.3, h: 3 });
    s += S(100, 66, 'house', { b: 1, c: C.navy }) + S(232, 92, 'recharge pit', { s: 9.5, b: 1, c: C.blue }) + S(212, 34, 'pipe from roof', { s: 9 }) + S(100, 122, 'water soaks down to the', { s: 9 }) + S(100, 136, 'groundwater', { s: 9, b: 1, c: C.blue });
    return F.svg(290, 146, s, 'rainwater harvesting: rain on the roof flows down a pipe into a recharge pit filled with pebbles and sand, and soaks down to recharge the groundwater');
  }
  function figEri() {
    var s = '', X = [40, 130, 220], k;
    X.forEach(function (x, i) { s += F.ell(x, 50, 34, 16, { fill: '#dcecfb', c: C.blue, w: 1.3 }) + S(x, 78, 'eri, village ' + (i + 1), { s: 9 }); if (i < 2) s += F.arrow(x + 36, 50, x + 54, 50, { c: C.blue, w: 1.4, h: 4 }); });
    s += S(130, 18, 'the overflow of one eri fills the next', { s: 9.5, b: 1, c: C.navy });
    for (k = 0; k < 3; k++) s += drops(26 + k * 90, 26, 3, 8);
    return F.svg(260, 88, s, 'the traditional eri system of Tamil Nadu: interconnected village tanks, where the overflow of one eri goes to the eri of the next village');
  }
  function figEw() {
    var D = [['computer parts', 66], ['telecom', 12], ['biomedical', 7], ['other', 6], ['electronic', 5]], s = '', x0 = 96, k = 2.3;
    D.forEach(function (d, i) { var y = 8 + i * 18; s += S(x0 - 6, y + 6, d[0], { a: 'end', s: 9.5 }) + F.rect(x0, y, d[1] * k, 12, { fill: i === 0 ? C.or2 : '#eef3fd', c: i === 0 ? C.or : C.navy, w: 1 }) + S(x0 + d[1] * k + 4, y + 6, d[1] + '%', { a: 'start', s: 9.5, b: 1 }); });
    return F.svg(280, 100, s + S(140, 96, 'only 5% of e-waste is recycled', { s: 9.5, b: 1, c: C.bad }), 'e-waste by source, bars to scale: computer parts 66%, telecommunication 12%, biomedical 7%, other 6%, electronic 5%; only 5% of e-waste is recycled');
  }
  function figSewage() {
    var B = ['pre-screening', 'aeration', 'sedimentation', 'sludge removal', 'disinfection', 'water recycling'], s = '';
    B.forEach(function (b, i) { var c = i % 2, r = Math.floor(i / 2), x = 8 + r * 92, y = c ? 52 : 8; s += box(x, y, 84, 22, (i + 1) + '. ' + b, { s: 8.5, fill: i === 4 ? '#e6f4ee' : '#eef3fd' }); });
    s += F.arrow(50, 32, 50, 50, { c: C.or, w: 1.2, h: 4 }) + F.arrow(94, 63, 98, 19, { c: C.or, w: 1.1, h: 4 }) + F.arrow(142, 32, 142, 50, { c: C.or, w: 1.2, h: 4 }) + F.arrow(186, 63, 190, 19, { c: C.or, w: 1.1, h: 4 }) + F.arrow(234, 32, 234, 50, { c: C.or, w: 1.2, h: 4 });
    return F.svg(284, 84, s, 'sewage treatment in six steps: pre-screening, aeration, sedimentation, sludge removal, disinfection by chlorine and ultraviolet rays, and water recycling');
  }
  function fig4R() {
    var R = [['Reduce', 'make less waste'], ['Reuse', 'use again'], ['Recovery', 'get materials back'], ['Recycle', 'make new things']], s = '';
    R.forEach(function (r, i) { var w = 230 - i * 36, x = (250 - w) / 2, y = 8 + i * 26; s += F.rect(x, y, w, 22, { r: 5, fill: i === 0 ? '#e6f4ee' : '#eef3fd', c: i === 0 ? C.ok : C.navy, w: 1.2 }) + S(125, y + 11, r[0] + ': ' + r[1], { s: 9.5, b: 1, c: i === 0 ? C.ok : C.navy }); });
    return F.svg(250, 114, s, 'the 4R approach to waste in the textbook: reduce, reuse, recovery and recycle');
  }

  window.SX = {
    studio: 'tnscience10', id: 'u22',

    tips: {
      title: 'Environmental Management',
      tagline: 'Use, save, replace: every topic in this unit is about making resources last.',
      about: { text: 'Environmental management is the careful use of nature so that it lasts. The unit covers <b>forests, wildlife and soil</b>, the <b>energy</b> we get from fossil fuels and from the sun, wind, water and biogas, <b>rainwater harvesting</b>, and the handling of <b>e-waste, sewage and solid waste</b>.', fig: figRes() },
      example: { text: 'Biogas (gobar gas) is made when cow dung and plant waste decompose without air. It is nearly <b>75% methane</b>, with hydrogen sulphide, carbon dioxide and hydrogen. It burns without smoke, and the slurry left behind is a manure rich in nitrogen and phosphorus.', fig: figBiogas() },
      remember: ['Renewable: renew themselves (forests, wind, solar). Non-renewable: run out (coal, petroleum, ores)', 'Chipko movement 1973; Wildlife Protection Act 1972; Project Tiger 1973', 'Kallanai (Grand Anicut) on the Kaveri, built by Karikala Chola', '4R: Reduce, Reuse, Recovery, Recycle'],
      tips: [
        { icon: 'leaf', col: 'ok', title: 'Forests: list the jobs, then the losses', how: 'Forests are a carbon sink, bring rain, check floods and landslides and shelter wildlife. Deforestation undoes each one: floods, drought, soil erosion and loss of species.', fig: figForest(),
          ex: ['India loses about 1.5 million hectares of forest cover every year', 'Chipko movement, 1973, Chamoli: villagers hugged trees to save them'] },
        { icon: 'book', col: 'vio', title: 'Wildlife: tie each step to its year', how: 'Learn the Act and the projects as a short timeline. The Wildlife Protection Act of 1972 bans hunting of listed animals and sets up sanctuaries and national parks.', fig: figWild(),
          ex: ['National park: for all wildlife, plants and animals. Sanctuary: for animals only', 'India has 15 biosphere reserves; in Tamil Nadu, the Nilgiris'] },
        { icon: 'layers', col: 'amber', title: 'Soil erosion: slow the water, break the wind', how: 'Wind and running water remove the top soil, with its humus and nutrients. Every control either keeps plant cover or slows water and wind.', fig: figSoil(),
          ex: ['Agents: wind, flowing water, landslides, deforestation, mining, overgrazing', 'Controls: plant cover, controlled grazing, crop rotation, terracing, contour ploughing, shelter belts'] },
        { icon: 'flame', col: 'or', title: 'Fossil fuels: know the products', how: 'Coal and petroleum formed from buried organisms over millions of years. Coal runs thermal power plants; crude oil is refined into petrol, diesel, kerosene and LPG.', fig: figFossil(),
          ex: ['India is the third largest consumer of crude oil, after the USA and China', 'Save them: save power, cycle short trips, use pressure and solar cookers, fuel-efficient engines'] },
        { icon: 'bulb', col: 'amber', title: 'Solar energy: name the part and its job', how: 'A solar cell (silicon) turns sunlight straight into electricity. In a solar cooker the black box absorbs heat, the glass traps it and the mirror sends in more sunlight.', fig: figCooker(),
          ex: ['A 100 litre solar water heater can save up to 1500 units of electricity a year', 'Uses of solar cells: street lights, signals, pumps, satellites, calculators'] },
        { icon: 'drop', col: 'teal', title: 'Biogas: three out of four parts methane', how: 'Learn the mixture, the raw material, the process (anaerobic decomposition) and the two products: fuel gas and manure.', fig: figPie(),
          ex: ['Uses: cooking, running motors and pumps, making electricity', 'Shale gas comes from soft layered rock by hydraulic fracturing; it uses and can spoil much water'] },
        { icon: 'wave', col: 'navy', title: 'Wind, water and tides: moving things turn turbines', how: 'Each of these turns a turbine, which drives a generator. None needs fuel and none gives off smoke.', fig: figWind(),
          ex: ['One wind turbine can power about 300 homes (textbook)', 'Tides are caused by gravity; tidal power is predictable and works at low speeds because water is dense'] },
        { icon: 'globe', col: 'teal', title: 'Rainwater harvesting: store it or sink it', how: 'Rooftop harvesting stores roof water in a tank; a recharge pit sends it down to the groundwater. Villages use eris (tanks) and ooranis (ponds).', fig: figRWH(),
          ex: ['Kallanai (Grand Anicut): 2nd century CE, Karikala Chola, about 20 km from Tiruchirappalli', 'Rain from a $50$ m² roof in $10$ mm of rain: $50 \\times 10 = 500$ litres, since $1$ mm on $1$ m² is $1$ litre (enrichment)'] },
        { icon: 'loop', col: 'or', title: 'Waste: sort it, then treat it', how: 'Segregate biodegradable from non-biodegradable waste. Then landfill, incinerate (medical waste) or compost it, and follow the 4R order.', fig: figSewage(),
          ex: ['E-waste holds lead, cadmium, chromium and mercury; only 5% is recycled', 'Sanitary landfill waste settles in about 2 to 12 months'] }
      ],
      types: { title: 'How the unit is asked in the SSLC paper', items: [
        { name: '1 mark (Part I)', note: 'Main gas in biogas, Chipko, Kallanai, a renewable resource, first national park' },
        { name: '2 marks (Part II)', note: 'National park against sanctuary; what is e-waste; two advantages of rainwater harvesting' },
        { name: '4 marks (Part III)', note: 'Effects of deforestation, control of soil erosion, steps of sewage treatment', fig: figSewage() },
        { name: '7 marks (Part IV)', note: 'Rainwater harvesting methods; solar energy or biogas with advantages; solid waste management', fig: figRWH() }
      ] },
      checklist: ['Can you sort resources into renewable and non-renewable?', 'Can you give the causes and effects of deforestation and the Chipko movement?', 'Can you list the aims of wildlife management and the main projects with years?', 'Can you explain solar cells, the solar cooker, biogas and wind energy?', 'Can you describe rooftop harvesting, recharge pits and eris?', 'Can you give the sewage treatment steps and the 4R approach?'],
      motto: 'Use less, save more, replace what you take.'
    },

    map: {
      title: 'Environmental Management',
      theme: 'Use nature so that it lasts',
      big: 'Forests, wildlife, soil, water and energy are conserved by using them judiciously and replacing what we take. Clean energy from the sun, wind, water and biogas, rainwater harvesting, and the proper treatment of e-waste, sewage and solid waste keep the environment healthy for future generations.',
      hub: { name: 'Resources', fig: figRes(), f: ['Renewable: forests, wildlife, groundwater, wind, solar', 'Non-renewable: coal, petroleum, mineral ores', '4R: Reduce, Reuse, Recovery, Recycle'] },
      nodes: [
        { name: 'Forests', fig: figForest(), key: 'Carbon sink, rain, flood control', note: 'Chipko 1973; Forest Conservation Act 1980.' },
        { name: 'Wildlife', fig: figWild(), key: 'Wildlife Protection Act, 1972', note: 'Jim Corbett, the first national park, 1936.' },
        { name: 'Soil', fig: figSoil(), key: 'Erosion by wind and water', note: 'Terracing, contour ploughing, shelter belts.' },
        { name: 'Fossil fuels', fig: figFossil(), key: 'Coal, petroleum, natural gas', note: 'Formed over millions of years; save them.' },
        { name: 'Alternative energy', fig: figPie(), key: 'Solar, biogas, wind, water, tides', note: 'Biogas: nearly 75% methane.' },
        { name: 'Rainwater harvesting', fig: figRWH(), key: 'Rooftop, recharge pit, eris, ooranis', note: 'Main purpose: recharge groundwater.' },
        { name: 'E-waste', fig: figEw(), key: 'Lead, cadmium, chromium, mercury', note: 'Only 5% recycled.' },
        { name: 'Sewage and solid waste', fig: fig4R(), key: 'Six steps of sewage treatment', note: 'Landfill, incineration, composting, 4R.' }
      ],
      links: [[0, 1, 'forests are the home of'], [0, 2, 'roots hold the'], [0, 5, 'forests bring rain for'], [3, 4, 'fossil fuels are replaced by'], [4, 7, 'cow dung and organic waste make biogas from'], [6, 7, 'e-waste is a kind of solid']],
      flow: { title: 'How to write a conservation answer', steps: ['Say why the resource matters', 'Give the causes of its loss', 'Give the effects of the loss', 'List the ways to conserve it', 'Add a law, project or Tamil Nadu example'] },
      numbers: [['1973', 'Chipko movement and Project Tiger'], ['1972', 'Wildlife Protection Act'], ['1936', 'first national park, Jim Corbett'], ['75%', 'methane in biogas'], ['5%', 'e-waste that is recycled'], ['15', 'biosphere reserves in India']],
      connect: { before: ['Unit 21: health and a clean environment', 'Unit 20: biotechnology and crops'], after: ['Higher classes: ecology and environmental issues'] }
    }
  };
})();
