/* Science Studio (Class 7, NCERT Curiosity), Chapter 7 Heat Transfer in Nature: Quick sheet and Tips and tricks
   (drawn by static/js/studio_extras.js with the figure kit static/js/studio_figs.js; shapes in tools/studio_extras/check.js).
   Scope: the Curiosity chapter and the lesson page static/js/science7_ch7.js: conduction (the pin activity), good and poor conductors,
   convection in air and water, sea and land breezes, radiation and colours, the water cycle, infiltration, groundwater and aquifers.
   Arrows in the breeze figures: by day the ground-level breeze blows from sea to land (land is warmer); at night from land to sea.
   Convection in a beaker heated at the centre of its base: up in the middle, down along the sides. Plain text only (no KaTeX). */
(function () {
  var F = window.SX_FIG, C = F.C;
  var K = { metal: '#b9c1cf', wood: '#c99a63', sea: '#bcdcf7', land: '#d9c49b', hot: '#f6c9a8', pm: '#8a4fb0', wax: '#fff6dc', clay: '#b07a5a', sand: '#e7cf8f', gravel: '#9aa0ad', cloud: '#eef2f8', leaf: '#7cc08e' };
  function T(x, y, t, o) { return F.lab(x, y, t, Object.assign({ s: 11, c: C.navy, b: 1 }, o || {})); }
  function N(x, y, t, o) { return F.lab(x, y, t, Object.assign({ s: 10, c: C.ink }, o || {})); }
  function r1(v) { return Math.round(v * 10) / 10; }
  function flame(cx, by, h) { return '<path d="M' + cx + ' ' + by + ' C' + (cx - 8) + ' ' + (by - 5) + ' ' + (cx - 6) + ' ' + r1(by - h * 0.6) + ' ' + cx + ' ' + (by - h) + ' C' + (cx + 6) + ' ' + r1(by - h * 0.6) + ' ' + (cx + 8) + ' ' + (by - 5) + ' ' + cx + ' ' + by + ' Z" fill="' + C.or2 + '" stroke="' + C.or + '" stroke-width="1.3"/>'; }
  function candle(cx, ty, by) { return F.rect(cx - 7, ty, 14, by - ty, { fill: K.wax, c: C.navy, w: 1.2, r: 2 }) + F.line(cx, ty, cx, ty - 5, { c: C.ink, w: 1.3 }) + flame(cx, ty - 4, 18); }
  function sun(cx, cy, r) {
    var s = F.circ(cx, cy, r, { fill: '#fff1d6', c: C.amber, w: 1.4 }), k;
    for (k = 0; k < 8; k++) { var a = k * Math.PI / 4; s += F.line(cx + (r + 3) * Math.cos(a), cy + (r + 3) * Math.sin(a), cx + (r + 8) * Math.cos(a), cy + (r + 8) * Math.sin(a), { c: C.amber, w: 1.3 }); }
    return s;
  }
  function moon(cx, cy) { return '<path d="M' + (cx + 4) + ' ' + (cy - 10) + ' A10 10 0 1 0 ' + (cx + 4) + ' ' + (cy + 10) + ' A8 8 0 1 1 ' + (cx + 4) + ' ' + (cy - 10) + ' Z" fill="#fff6c8" stroke="' + C.amber + '" stroke-width="1.2"/>'; }
  function cloud(cx, cy, k) { k = k || 1; return '<path d="M' + r1(cx - 22 * k) + ' ' + r1(cy + 6 * k) + ' a' + r1(9 * k) + ' ' + r1(9 * k) + ' 0 0 1 ' + r1(6 * k) + ' ' + r1(-14 * k) + ' a' + r1(12 * k) + ' ' + r1(12 * k) + ' 0 0 1 ' + r1(22 * k) + ' ' + r1(-4 * k) + ' a' + r1(9 * k) + ' ' + r1(9 * k) + ' 0 0 1 ' + r1(16 * k) + ' ' + r1(10 * k) + ' a' + r1(7 * k) + ' ' + r1(7 * k) + ' 0 0 1 ' + r1(-2 * k) + ' ' + r1(8 * k) + ' Z" fill="' + K.cloud + '" stroke="' + C.mut + '" stroke-width="1.1"/>'; }
  function burner(cx, ty) { return flame(cx, ty, 16) + F.rect(cx - 5, ty, 10, 16, { fill: C.f2, c: C.navy, w: 1.2 }) + F.rect(cx - 12, ty + 16, 24, 4, { fill: C.f2, c: C.navy, w: 1.2, r: 2 }); }

  // ---- figures (each a function, so every place gets its own copy)
  function figStrip() {
    var s = F.rect(30, 30, 190, 7, { fill: K.metal, c: C.navy, w: 1.2 }) + F.rect(214, 30, 10, 60, { fill: C.f2, c: C.navy, w: 1.1 }) + F.rect(200, 88, 38, 5, { fill: C.f2, c: C.navy, w: 1.1, r: 2 });
    s += candle(34, 62, 92);
    ['I', 'II', 'III', 'IV'].forEach(function (t, i) {
      var x = 66 + i * 38;
      s += '<ellipse cx="' + x + '" cy="40" rx="5" ry="3" fill="' + K.wax + '" stroke="' + C.amber + '" stroke-width="0.9"/>' + F.line(x, 42, x, 56, { c: C.ink, w: 1.4 }) + N(x, 66, t, { s: 9.5, b: 1, c: C.navy });
    });
    s += F.arrow(60, 16, 190, 16, { c: C.or, w: 1.5, h: 6 }) + N(125, 7, 'heat travels along the strip', { s: 9.5, c: C.or, b: 1 });
    s += N(122, 78, 'pin I falls first, pin IV last', { s: 9.5 });
    return F.svg(242, 98, s, 'a metal strip heated at one end by a candle; pins stuck with wax fall one after another, starting with pin I nearest the flame');
  }
  function figPan() {
    var s = F.path('M30 40 L36 74 Q38 80 46 80 L114 80 Q122 80 124 74 L130 40 Z', { c: C.navy, w: 1.5, fill: K.metal });
    s += F.rect(130, 44, 70, 9, { fill: K.wood, c: '#7a5a34', w: 1.2, r: 4 }) + burner(80, 98);
    s += N(80, 28, 'metal pan', { b: 1, c: C.navy }) + N(80, 16, 'good conductor', { s: 9.5, c: C.or, b: 1 });
    s += N(176, 66, 'wooden handle', { b: 1, c: '#7a5a34' }) + N(176, 79, 'poor conductor', { s: 9.5 });
    return F.svg(222, 122, s, 'a cooking pan: the metal body is a good conductor so heat reaches the food quickly; the wooden handle is a poor conductor so it stays cool to hold');
  }
  function figBlanket() {
    var s = F.rect(20, 20, 160, 12, { fill: C.f2, c: C.navy, w: 1.2, r: 4 }) + F.rect(20, 46, 160, 12, { fill: C.f2, c: C.navy, w: 1.2, r: 4 });
    var k; for (k = 0; k < 9; k++) s += F.circ(32 + k * 17, 39, 2.2, { fill: '#ffffff', c: C.mut, w: 0.8 });
    s += N(200, 26, 'blanket', { a: 'start', s: 9.5 }) + N(200, 39, 'air layer', { a: 'start', s: 9.5, b: 1, c: C.or }) + N(200, 52, 'blanket', { a: 'start', s: 9.5 });
    s += F.rect(20, 66, 160, 10, { fill: K.hot, c: C.bad, w: 1, r: 4 }) + N(100, 71, 'body heat', { s: 9, c: C.bad });
    return F.svg(256, 84, s, 'two thin blankets with a layer of air trapped between them; air is a poor conductor, so body heat stays in');
  }
  function figCups() {
    var s = F.line(120, 8, 120, 22, { c: C.ink, w: 1.2 }) + F.line(40, 30, 200, 14, { c: '#7a5a34', w: 3 });
    s += F.line(50, 29, 50, 38, { c: C.ink, w: 1 }) + F.line(190, 15, 190, 24, { c: C.ink, w: 1 });
    s += F.poly([[38, 58], [62, 58], [57, 38], [43, 38]], { fill: '#ffffff', c: C.navy, w: 1.2 }) + F.poly([[178, 44], [202, 44], [197, 24], [183, 24]], { fill: '#ffffff', c: C.navy, w: 1.2 });
    s += candle(190, 84, 112) + F.arrow(190, 62, 190, 48, { c: C.or, w: 1.4, h: 5 }) + F.arrow(178, 66, 182, 52, { c: C.or, w: 1.2, h: 4 }) + F.arrow(202, 66, 198, 52, { c: C.or, w: 1.2, h: 4 });
    s += N(120, 50, 'this cup goes up', { s: 9.5, b: 1, c: C.navy }) + N(140, 96, 'warm air rises', { s: 9.5, c: C.or, a: 'end' });
    return F.svg(236, 118, s, 'two paper cups hang upside down from a balanced stick; the cup above a candle goes up because warm air rises');
  }
  function figBeaker() {
    var s = F.beakerFrag(40, 18, 100, 80, { level: 0.82 }) + burner(90, 118);
    s += F.path('M90 88 L90 46', { c: K.pm, w: 1.6 }) + F.arrow(90, 70, 90, 42, { c: K.pm, w: 1.6, h: 6 });
    s += F.path('M90 40 Q90 36 98 36 L122 36 Q132 36 132 46 L132 80 Q132 90 122 90 L100 90', { c: K.pm, w: 1.4, dash: 1 }) + F.arrow(132, 56, 132, 72, { c: K.pm, w: 1.4, h: 5 });
    s += F.path('M90 40 Q90 36 82 36 L58 36 Q48 36 48 46 L48 80 Q48 90 58 90 L80 90', { c: K.pm, w: 1.4, dash: 1 }) + F.arrow(48, 56, 48, 72, { c: K.pm, w: 1.4, h: 5 });
    s += N(160, 40, 'warm water', { a: 'start', s: 9.5, b: 1, c: C.or }) + N(160, 52, 'rises', { a: 'start', s: 9.5 });
    s += N(160, 76, 'cooler water', { a: 'start', s: 9.5, b: 1, c: C.navy }) + N(160, 88, 'sinks', { a: 'start', s: 9.5 });
    s += F.line(96, 52, 156, 44, { c: C.mut, w: 0.8 }) + F.line(136, 70, 156, 80, { c: C.mut, w: 0.8 });
    return F.svg(236, 142, s, 'water heated at the bottom of a beaker: a coloured streak rises in the middle and the cooler water comes down along the sides');
  }
  function figBreeze(day) {
    var s = '<rect x="0" y="0" width="240" height="120" fill="' + (day ? '#f4f9ff' : '#e8edf7') + '"/>';
    s += '<path d="M0 92 L118 92 L118 120 L0 120 Z" fill="' + K.sea + '"/>' + '<path d="M118 92 L118 88 L240 84 L240 120 L118 120 Z" fill="' + K.land + '"/>';
    s += N(56, 108, 'sea', { b: 1, c: C.navy }) + N(180, 108, 'land', { b: 1, c: '#7a5a34' });
    s += day ? sun(206, 20, 9) : moon(206, 20);
    var hot = day ? 180 : 56, cool = day ? 56 : 180, dir = day ? 1 : -1;
    s += F.arrow(cool - dir * 6, 80, hot - dir * 18, 80, { c: C.blue, w: 2, h: 7 });
    s += F.arrow(hot, 74, hot, 40, { c: C.or, w: 1.6, h: 6 }) + F.arrow(hot - dir * 10, 32, cool + dir * 10, 32, { c: C.mut, w: 1.3, h: 5, dash: 1 }) + F.arrow(cool, 40, cool, 70, { c: C.blue, w: 1.4, h: 5 });
    s += N(hot + dir * 8, 54, 'warm air', { s: 9, a: day ? 'start' : 'end', c: C.or }) + N(cool - dir * 8, 54, 'cool air', { s: 9, a: day ? 'end' : 'start', c: C.blue });
    s += T(120, 66, day ? 'sea breeze' : 'land breeze', { s: 10, c: C.blue }) + T(120, 12, day ? 'Day' : 'Night', { s: 10.5 });
    return F.svg(240, 120, s, day ? 'daytime at the coast: the land is warmer, warm air rises over it, and cool air blows from the sea to the land as a sea breeze' : 'night at the coast: the sea is warmer, warm air rises over it, and cool air blows from the land to the sea as a land breeze');
  }
  function figRad() {
    var s = sun(28, 40, 16);
    s += F.wave(52, 40, 150, 4, { cycles: 4, c: C.or, w: 1.6 }) + '<path d="M150 40 l-7 -4 v8 z" fill="' + C.or + '"/>';
    s += F.circ(172, 40, 14, { fill: '#cfe3f7', c: C.navy, w: 1.4 }) + '<path d="M164 34 q6 -4 10 2 q4 6 -4 10 z" fill="' + K.leaf + '"/>';
    s += N(100, 22, 'no medium needed', { s: 9.5, b: 1, c: C.or }) + N(100, 58, 'nearly empty space', { s: 9.5, c: C.mut });
    s += N(28, 72, 'Sun', { s: 9.5, b: 1, c: C.amber }) + N(172, 72, 'Earth', { s: 9.5, b: 1, c: C.navy });
    return F.svg(200, 80, s, 'heat from the Sun crosses nearly empty space to the Earth by radiation, which needs no medium');
  }
  function figShirts() {
    function shirt(x, fill, c) { return F.path('M' + x + ' 34 L' + (x + 14) + ' 26 L' + (x + 22) + ' 30 L' + (x + 30) + ' 26 L' + (x + 44) + ' 34 L' + (x + 38) + ' 44 L' + (x + 34) + ' 41 L' + (x + 34) + ' 74 L' + (x + 10) + ' 74 L' + (x + 10) + ' 41 L' + (x + 6) + ' 44 Z', { c: c, w: 1.4, fill: fill }); }
    var s = sun(110, 18, 7) + shirt(24, '#ffffff', C.navy) + shirt(152, '#3b3b46', C.ink);
    s += F.arrow(98, 20, 62, 30, { c: C.amber, w: 1.3, h: 5 }) + F.arrow(58, 36, 86, 46, { c: C.amber, w: 1.3, h: 5, dash: 1 }) + F.arrow(122, 20, 168, 34, { c: C.amber, w: 1.3, h: 5 });
    s += N(46, 88, 'light colour', { s: 9.5, b: 1, c: C.navy }) + N(46, 100, 'reflects most heat', { s: 9 });
    s += N(174, 88, 'dark colour', { s: 9.5, b: 1, c: C.ink }) + N(174, 100, 'absorbs more heat', { s: 9 });
    return F.svg(222, 108, s, 'a light shirt reflects most of the heat from the Sun, so it suits summer; a dark shirt absorbs more heat, so it suits winter');
  }
  function figThree() {
    var s = F.path('M60 46 L64 74 Q65 78 70 78 L130 78 Q135 78 136 74 L140 46 Z', { c: C.navy, w: 1.5, fill: K.metal }) + '<path d="M62 54 L138 54 L136 74 Q135 78 130 78 L70 78 Q65 78 64 74 Z" fill="' + C.water + '"/>';
    s += F.rect(140, 48, 34, 7, { fill: K.wood, c: '#7a5a34', w: 1, r: 3 }) + burner(100, 96);
    s += F.path('M88 72 Q84 62 92 58', { c: C.or, w: 1.3 }) + F.path('M112 72 Q116 62 108 58', { c: C.or, w: 1.3 });
    s += F.wave(146, 92, 178, 2.5, { cycles: 2, c: C.bad, w: 1.3 });
    s += N(22, 92, 'conduction', { a: 'start', s: 9.5, b: 1, c: C.navy }) + N(22, 104, 'flame to pan', { a: 'start', s: 9 }) + F.line(76, 92, 92, 88, { c: C.mut, w: 0.8 });
    s += N(100, 22, 'convection', { s: 9.5, b: 1, c: C.or }) + N(100, 34, 'water moves round', { s: 9 }) + F.line(100, 40, 100, 58, { c: C.mut, w: 0.8 });
    s += N(184, 92, 'radiation', { a: 'start', s: 9.5, b: 1, c: C.bad }) + N(184, 104, 'warmth nearby', { a: 'start', s: 9 });
    return F.svg(250, 122, s, 'heating water in a pan uses all three: heat passes from the flame through the pan by conduction, spreads through the water by convection, and warms you nearby by radiation');
  }
  function figCycle() {
    var s = '<path d="M0 100 L120 100 L120 124 L0 124 Z" fill="' + K.sea + '"/>' + '<path d="M120 100 L150 70 L178 44 L206 70 L240 92 L240 124 L120 124 Z" fill="' + K.land + '" stroke="#a88a5a" stroke-width="1"/>';
    s += sun(22, 22, 9) + cloud(92, 30, 1) + cloud(196, 26, 0.9);
    s += F.arrow(40, 94, 50, 62, { c: C.or, w: 1.4, h: 5 }) + F.arrow(70, 94, 76, 62, { c: C.or, w: 1.4, h: 5 });
    s += F.arrow(118, 26, 166, 22, { c: C.mut, w: 1.2, h: 5, dash: 1 });
    [186, 196, 206].forEach(function (x) { s += F.line(x, 42, x - 4, 54, { c: C.blue, w: 1.4 }); });
    s += F.path('M210 74 Q170 96 128 104', { c: C.blue, w: 2.2 }) + '<path d="M128 104 l7 -5 l1 7 z" fill="' + C.blue + '"/>';
    s += F.rect(146, 82, 3, 12, { fill: '#7a5a34', c: 'none', w: 0 }) + F.circ(147.5, 78, 7, { fill: K.leaf, c: C.ok, w: 1 });
    s += N(62, 112, 'evaporation', { s: 9, b: 1, c: C.or }) + N(92, 46, 'condensation', { s: 9, b: 1, c: C.navy });
    s += N(236, 8, 'precipitation', { s: 9, b: 1, c: C.blue, a: 'end' }) + N(184, 116, 'river back to the sea', { s: 9, c: C.navy });
    s += N(10, 112, 'sea', { s: 9.5, b: 1, c: C.navy, a: 'start' }) + N(140, 64, 'transpiration', { s: 8.5, c: C.ok, a: 'end' });
    return F.svg(240, 124, s, 'the water cycle: water evaporates from the sea, plants add vapour by transpiration, vapour condenses into clouds, falls as precipitation, and rivers carry it back to the sea');
  }
  function figSeep() {
    var m = [['gravel', K.gravel, 'fast', 0.9], ['sand', K.sand, 'slow', 0.6], ['clay', K.clay, 'very slow', 0.1]], s = '';
    m.forEach(function (p, i) {
      var x = 14 + i * 74;
      s += F.poly([[x, 10], [x + 48, 10], [x + 48, 44], [x + 30, 58], [x + 18, 58], [x, 44]], { fill: p[1], c: C.navy, w: 1.3 });
      if (p[0] === 'gravel') { var k; for (k = 0; k < 6; k++) s += F.circ(x + 8 + (k % 3) * 16, 20 + Math.floor(k / 3) * 14, 5, { fill: '#c3c8d2', c: C.mut, w: 0.8 }); }
      s += F.circ(x + 24, 66, 2, { fill: C.blue, c: C.blue, w: 0.6 });
      s += F.beakerFrag(x + 8, 74, 32, 30, { level: p[3] * 0.85 + 0.03 });
      s += N(x + 24, 114, p[0], { s: 9.5, b: 1, c: C.navy }) + N(x + 24, 126, p[2], { s: 9 });
    });
    return F.svg(236, 132, s, 'three funnels of gravel, sand and clay with the same water poured in: water passes through gravel fast, sand slowly and clay very slowly');
  }
  function figAquifer() {
    var s = '<rect x="0" y="30" width="240" height="22" fill="' + K.land + '"/>' + '<rect x="0" y="52" width="240" height="34" fill="#cfe0f2"/>' + '<rect x="0" y="86" width="240" height="18" fill="' + K.gravel + '"/>';
    var k; for (k = 0; k < 18; k++) s += F.dot(12 + k * 13, 62 + (k % 3) * 9, C.blue, 1.8);
    [40, 70, 100].forEach(function (x) { s += F.line(x, 6, x - 4, 18, { c: C.blue, w: 1.3 }); });
    s += F.arrow(70, 34, 70, 56, { c: C.blue, w: 1.4, h: 5 });
    s += F.rect(176, 20, 16, 68, { fill: '#ffffff', c: C.navy, w: 1.3 }) + F.rect(178, 60, 12, 27, { fill: C.water, c: 'none', w: 0 }) + F.rect(170, 16, 28, 5, { fill: C.f2, c: C.navy, w: 1.1 });
    s += N(96, 42, 'infiltration', { s: 9.5, b: 1, c: C.navy, a: 'start' }) + N(120, 96, 'rock', { s: 9, c: '#ffffff', b: 1 });
    s += F.rect(30, 69, 48, 14, { fill: '#ffffff', c: 'none', w: 0, r: 4 }) + N(34, 76, 'aquifer', { s: 9.5, b: 1, c: C.navy, a: 'start' }) + N(184, 10, 'well', { s: 9.5, b: 1, c: C.navy });
    return F.svg(240, 106, s, 'rain seeps down through the soil by infiltration and is stored as groundwater in the pore spaces of an aquifer; a well reaches the aquifer');
  }

  window.SX = {
    studio: 'science7', id: 'ch7',

    sheet: {
      title: 'Heat Transfer in Nature',
      sub: 'Conduction, convection and radiation, sea and land breezes, the water cycle, and how rain becomes groundwater.',
      parts: [
        { name: 'Three ways heat travels', panels: [
          { name: 'Conduction', fig: figStrip(),
            pts: ['Heat moves from the hotter part of an object to the colder part', 'Each particle passes heat to its neighbour; the particles stay in their places', 'In solids, heat travels mainly by conduction', 'Pin activity: the pin nearest the flame falls first'] },
          { name: 'Good and poor conductors', fig: figPan(),
            pts: ['Good conductors let heat pass easily: metals such as steel, iron, aluminium', 'Poor conductors (insulators): wood, glass, clay, air', 'Tea stays hot longer in a clay cup (kulhad)', 'Wool traps air; two thin blankets beat one thick blanket', 'Hollow bricks and Himalayan walls of wood and mud keep houses comfortable'] },
          { name: 'Convection in air', fig: figCups(),
            pts: ['Heated air expands, becomes lighter and rises; cooler air moves in', 'The moving air carries the heat', 'Smoke is warmer than the air around it, so it rises', 'In convection the particles themselves move'] },
          { name: 'Convection in water', fig: figBeaker(),
            pts: ['Water heated at the bottom rises; cooler water comes down to take its place', 'A grain of potassium permanganate shows the moving water', 'Liquids and gases are heated mainly by convection; it needs a medium'] },
          { name: 'Radiation', fig: figRad(),
            pts: ['Heat travels straight from a hot object, with no medium: Sun to Earth, fire to you', 'All objects radiate heat; a hot utensil cools this way', 'Light colours reflect most heat (summer); dark colours absorb more (winter)'] },
          { name: 'All three at once', fig: figThree(),
            pts: ['Flame to pan: conduction. Through the water: convection. Warmth nearby: radiation', 'The bukhari, an iron room heater of the Himalayan region, uses all three'] }
        ] },
        { name: 'Heat and water in nature', panels: [
          { name: 'Sea breeze (day)', fig: figBreeze(true),
            pts: ['Land heats up faster than water', 'Warm air over the land rises; cool air blows from sea to land'] },
          { name: 'Land breeze (night)', fig: figBreeze(false),
            pts: ['Land also cools down faster than water', 'The sea is warmer; cool air blows from land to sea', 'Both breezes are convection in air'] },
          { name: 'The water cycle', fig: figCycle(),
            pts: ['Sun heats water: evaporation. Plants give out vapour: transpiration', 'Vapour cools high up into clouds: condensation', 'Rain, snow, hail: precipitation; rivers carry water back to the sea', 'No new water is made: the total amount on the Earth stays the same'] },
          { name: 'Seepage and groundwater', fig: figAquifer(),
            pts: ['Infiltration: rainwater seeps down through soil and rocks', 'Groundwater collects in pore spaces; the layers that store it are aquifers', 'Wells and bore wells draw water from aquifers', 'Water passes fastest through gravel, slower through sand, slowest through clay'] }
        ] }
      ],
      boxes: [
        { kind: 'key', title: 'Which one?', items: ['Through a solid by contact: conduction', 'Carried by moving liquid or gas: convection', 'Straight across a gap, even empty space: radiation (no medium)'] },
        { kind: 'mistake', title: 'Common mistakes', items: ['Saying particles travel along the spoon in conduction: only the heat moves', 'Saying the sea breeze blows at night: it blows by day, from sea to land', 'Saying heat from the Sun comes by convection: space is nearly empty, so only radiation works', 'Calling wool warm in itself: it is the trapped air that keeps heat in'] },
        { kind: 'trick', title: 'Quick tricks', items: ['Warm goes up, cool comes down', 'Breeze near the ground blows from the cooler place to the warmer place', 'Wider, connected gaps: faster seepage'] }
      ]
    },

    tips: {
      title: 'Heat Transfer in Nature',
      tagline: 'Touch, flow or rays: find how the heat travels.',
      about: { text: 'Heat always moves from a hotter place to a colder one. It travels in three ways. In <b>conduction</b> heat passes from particle to particle through a solid. In <b>convection</b> warm liquid or gas rises and carries the heat with it. In <b>radiation</b> heat travels straight out from a hot object and needs no medium. These same ideas explain sea breezes, warm blankets and the water cycle.', fig: figThree() },
      example: { text: 'A coastal town at 2 pm on a sunny day. Which way does the breeze blow? Land heats up faster than water, so the land is warmer. Warm air over the land rises, and cooler air from the sea moves in to take its place. So a sea breeze blows from the sea to the land. At night the land cools faster, the sea is warmer, and the breeze turns round: a land breeze from land to sea.', fig: figBreeze(true) },
      remember: ['Conduction: solids, particles stay put', 'Convection: liquids and gases, particles move', 'Radiation: no medium needed', 'Air is a poor conductor: trapped air keeps things warm'],
      tips: [
        { icon: 'search', col: 'navy', title: 'Ask how it got there', how: 'Did the heat pass through a solid by touch? Conduction. Was it carried by moving water or air? Convection. Did it cross a gap with nothing touching? Radiation.', fig: figStrip(),
          ex: ['Steel spoon handle in hot dal gets hot: conduction', 'Agarbatti smoke goes up: convection', 'Face warm beside a bonfire: radiation'] },
        { icon: 'layers', col: 'teal', title: 'Trapped air is the secret', how: 'Air is a poor conductor. Anything that traps still air slows the flow of heat: wool, two blankets, hollow bricks, a double-walled tumbler.', fig: figBlanket(),
          ex: ['Two thin blankets warmer than one thick: air layer between them', 'Cold lassi in a tumbler inside a bigger tumbler stays cold longer'] },
        { icon: 'scale', col: 'ok', title: 'Pick the right material', how: 'Want heat to flow? Use a good conductor (metal). Want heat to stay? Use a poor conductor (wood, clay, plastic, air).', fig: figPan(),
          ex: ['Pan body: metal, to cook fast', 'Pan handle: wood or plastic, to hold safely', 'Kulhad keeps tea hot longer than a steel tumbler'] },
        { icon: 'wave', col: 'or', title: 'Warm rises, cool sinks', how: 'Heated air or water expands, becomes lighter and goes up. Cooler fluid moves in below. That is why we heat a pan from below.', fig: figBeaker(),
          ex: ['Paper cup above a candle goes up', 'Smoke rises even from an agarbatti pointing down'] },
        { icon: 'compass', col: 'vio', title: 'Breeze: cool side to warm side', how: 'Near the ground, the breeze blows from the cooler place to the warmer place. By day the land is warmer; at night the sea is warmer.', fig: figBreeze(false),
          ex: ['Afternoon: sea breeze, sea to land', 'Night: land breeze, land to sea'] },
        { icon: 'eye', col: 'amber', title: 'Light reflects, dark absorbs', how: 'Light colours reflect most of the heat that falls on them. Dark colours absorb more. Choose clothes by the season.', fig: figShirts(),
          ex: ['White cotton kurta on a hot afternoon: stays cool', 'Black umbrella in sunshine feels hot'] },
        { icon: 'drop', col: 'navy', title: 'Follow the water', how: 'Say the water cycle as a loop: evaporation and transpiration, condensation, precipitation, then flow back by rivers or seepage into the ground.', fig: figCycle(),
          ex: ['Drops under a cover on a bowl in sunlight: evaporation, then condensation', 'Concrete city: little infiltration, so less groundwater'] },
        { icon: 'split', col: 'teal', title: 'Big gaps, fast water', how: 'Water seeps fastest where spaces are wide, open and connected. Gravel is fastest, then sand, and clay is slowest.', fig: figSeep(),
          ex: ['Same water through gravel, sand and clay: gravel empties first', 'Recharge pits and rainwater harvesting help refill aquifers'] }
      ],
      checklist: ['Can you explain the pin activity and why the pins fall one by one?', 'Can you name three good and three poor conductors of heat?', 'Can you draw convection currents in a beaker heated from below?', 'Can you draw the sea breeze and the land breeze with arrows the right way?', 'Can you say why the Sun’s heat reaches us only by radiation?', 'Can you name the six steps of the water cycle?', 'Can you explain infiltration, groundwater and an aquifer?'],
      motto: 'Heat flows from hot to cold: through, with, or across.'
    }
  };
})();
