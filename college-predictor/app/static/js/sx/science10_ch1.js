/* Science Studio (CBSE Class 10), Chapter 1 Chemical Reactions and Equations: Quick sheet, Tips and tricks and Infographic
   (drawn by static/js/studio_extras.js with the figure kit static/js/studio_figs.js; shapes in tools/studio_extras/check.js).
   Scope: the rationalised NCERT chapter and the lesson page static/js/science10_ch1.js. Every equation is balanced and its observations
   are the ones NCERT gives in its activities. Substance colours in the figures: blue copper sulphate, pale green iron sulphate,
   brown copper, yellow lead iodide, white barium sulphate, black copper oxide, brown nitrogen dioxide. */
(function () {
  var F = window.SX_FIG, C = F.C;
  var K = { cuso4: '#8fb8ee', feso4: '#cfeedd', cu: '#d9a066', fe: '#9aa6bf', rust: '#b5562a', pbi2: '#f9c74f', ba: '#ffffff', cuo: '#3b3b46', no2: '#b5562a', glass: '#f7faff' };
  function T(x, y, t, o) { return F.lab(x, y, t, Object.assign({ s: 11, c: C.navy, b: 1 }, o || {})); }
  function N(x, y, t, o) { return F.lab(x, y, t, Object.assign({ s: 10, c: C.ink }, o || {})); }
  function r1(v) { return Math.round(v * 10) / 10; }
  // a test tube: left x, top y, width w, height h; o.fill liquid colour, o.lv level 0..1, o.ppt colour of a precipitate settled at the bottom
  function tube(x, y, w, h, o) {
    o = o || {}; var r = w / 2, by = y + h - r, ly = r1(y + h - h * (o.lv == null ? 0.55 : o.lv)), s = '';
    if (o.fill) s += '<path d="M' + x + ' ' + ly + ' L' + x + ' ' + by + ' A' + r + ' ' + r + ' 0 0 0 ' + (x + w) + ' ' + by + ' L' + (x + w) + ' ' + ly + ' Z" fill="' + o.fill + '"/>';
    if (o.ppt) {
      s += '<path d="M' + x + ' ' + (by - 7) + ' L' + x + ' ' + by + ' A' + r + ' ' + r + ' 0 0 0 ' + (x + w) + ' ' + by + ' L' + (x + w) + ' ' + (by - 7) + ' Z" fill="' + o.ppt + '" stroke="' + C.mut + '" stroke-width="0.6"/>';
      for (var i = 0; i < 5; i++) s += F.dot(x + w * (0.2 + 0.15 * i), by - 10 - (i % 2) * 5, o.ppt === K.ba ? C.f3 : o.ppt, 1.4);
    }
    return s + F.path('M' + (x - 2) + ' ' + y + ' L' + x + ' ' + (y + 2) + ' L' + x + ' ' + by + ' A' + r + ' ' + r + ' 0 0 0 ' + (x + w) + ' ' + by + ' L' + (x + w) + ' ' + (y + 2) + ' L' + (x + w + 2) + ' ' + y, { c: C.navy, w: 1.5 });
  }
  function flame(cx, by, h) { return '<path d="M' + cx + ' ' + by + ' C' + (cx - 8) + ' ' + (by - 5) + ' ' + (cx - 6) + ' ' + r1(by - h * 0.6) + ' ' + cx + ' ' + (by - h) + ' C' + (cx + 6) + ' ' + r1(by - h * 0.6) + ' ' + (cx + 8) + ' ' + (by - 5) + ' ' + cx + ' ' + by + ' Z" fill="' + C.or2 + '" stroke="' + C.or + '" stroke-width="1.3"/>'; }
  function burner(cx, ty) { return flame(cx, ty, 18) + F.rect(cx - 5, ty, 10, 20, { fill: C.f2, c: C.navy, w: 1.3 }) + F.rect(cx - 13, ty + 20, 26, 5, { fill: C.f2, c: C.navy, w: 1.3, r: 2 }); }
  function bubbles(cx, y0, n) { var s = '', i; for (i = 0; i < n; i++) s += F.circ(cx + (i % 2 ? 3 : -3), y0 - i * 7, 2.2, { fill: '#ffffff', c: C.navy, w: 0.9 }); return s; }
  // small coloured squares for the general forms A + B → AB: mols = [['A'], ['B']] on the left, [['A', 'B']] on the right
  var BOX = { A: [C.f2, C.navy], B: [C.or2, C.or], C: [C.ok2, C.ok], D: ['#fff1d6', C.amber] };
  function blocks(left, right, w, h) {
    var u = 16, gap = 14, aw = 30;
    function wid(ms) { return ms.reduce(function (a, m) { return a + m.length * u; }, 0) + (ms.length - 1) * gap; }
    var total = wid(left) + aw + 16 + wid(right), x = (w - total) / 2, y = h / 2, s = '';
    function draw(ms) {
      ms.forEach(function (m, k) {
        if (k) { s += T(x + gap / 2, y, '+', { s: 12, c: C.mut }); x += gap; }
        m.forEach(function (L) { s += F.rect(x, y - u / 2, u, u, { fill: BOX[L][0], c: BOX[L][1], w: 1.3, r: 2 }) + F.lab(x + u / 2, y + 0.5, L, { s: 10, b: 1, c: BOX[L][1] }); x += u; });
      });
    }
    draw(left); s += F.arrow(x + 8, y, x + 8 + aw, y, { c: C.or, w: 1.6, h: 6 }); x += aw + 16; draw(right);
    return s;
  }
  function typeFig(left, right, label, w) { w = w || 180; return F.svg(w, 40, blocks(left, right, w, 40), label); }

  // ---- figures (each a function, so every place gets its own copy)
  function figSigns() {
    var s = tube(18, 14, 14, 54, { fill: C.water, lv: 0.6 }) + bubbles(25, 52, 4) + T(25, 82, 'gas', { s: 10 });
    s += tube(56, 22, 10, 46, { fill: K.cuso4, lv: 0.6 }) + F.arrow(69, 48, 79, 48, { c: C.or, w: 1.3, h: 4 }) + tube(83, 22, 10, 46, { fill: K.feso4, lv: 0.6 }) + T(75, 82, 'colour', { s: 10 });
    s += F.rect(122, 14, 6, 44, { fill: '#ffffff', c: C.navy, w: 1.3, r: 3 }) + F.rect(123.5, 30, 3, 30, { fill: C.bad, c: 'none', w: 0 }) + F.circ(125, 62, 6, { fill: C.bad, c: C.navy, w: 1.3 }) +
      F.arrow(136, 44, 136, 24, { c: C.bad, w: 1.3, h: 4 }) + T(125, 82, 'heat', { s: 10 });
    s += tube(168, 14, 14, 54, { fill: C.water, lv: 0.6, ppt: K.pbi2 }) + T(175, 82, 'state', { s: 10 });
    return F.svg(200, 104, s + N(100, 97, 'four signs of a chemical change'), 'four signs of a chemical reaction: a gas is given off, the colour changes, the temperature changes, and a solid (precipitate) forms');
  }
  function figMg() {
    function at(x, y, t, col) { return F.circ(x, y, 9, { fill: col === C.or ? C.or2 : C.f1, c: col, w: 1.3 }) + F.lab(x, y + 0.5, t, { s: 8.5, b: 1, c: col }); }
    var s = T(100, 11, '2Mg + O₂ → 2MgO', { s: 11 });
    s += at(22, 38, 'Mg', C.navy) + at(22, 62, 'Mg', C.navy) + T(42, 50, '+', { c: C.mut }) + at(58, 50, 'O', C.or) + at(75, 50, 'O', C.or);
    s += F.arrow(92, 50, 116, 50, { c: C.or, w: 1.6, h: 6 });
    s += at(134, 38, 'Mg', C.navy) + at(152, 38, 'O', C.or) + at(134, 62, 'Mg', C.navy) + at(152, 62, 'O', C.or);
    s += N(48, 86, 'Mg 2, O 2') + N(144, 86, 'Mg 2, O 2');
    return F.svg(200, 96, s, 'two magnesium atoms and one oxygen molecule rearrange into two units of magnesium oxide: 2 Mg and 2 O on each side');
  }
  function figCount() {
    return F.svg(200, 96, T(100, 11, '3Fe + 4H₂O → Fe₃O₄ + 4H₂', { s: 10.5 }) +
      F.grid(25, 24, [50, 50, 50], 16, [['atom', 'left', 'right'], ['Fe', '3', '3'], ['H', '8', '8'], ['O', '4', '4']], { s: 10 }), 'an atom count for iron and steam: 3 iron, 8 hydrogen and 4 oxygen atoms on each side');
  }
  function figExo() {
    var s = F.beakerFrag(30, 30, 76, 70, { fill: C.water, level: 0.55 }) + F.rect(48, 80, 40, 14, { fill: '#ffffff', c: C.mut, w: 1, r: 4 }) + N(68, 87, 'CaO', { s: 9, b: 1 });
    s += F.rect(118, 18, 7, 68, { fill: '#ffffff', c: C.navy, w: 1.3, r: 3 }) + F.rect(120, 34, 3, 54, { fill: C.bad, c: 'none', w: 0 }) + F.circ(121.5, 90, 6.5, { fill: C.bad, c: C.navy, w: 1.3 });
    s += F.wave(42, 20, 62, 3, { cycles: 1.5, c: C.bad, w: 1.3 }) + F.wave(72, 20, 92, 3, { cycles: 1.5, c: C.bad, w: 1.3 }) + N(158, 40, 'hisses') + N(158, 56, 'gets hot') + F.arrow(134, 70, 134, 40, { c: C.bad, w: 1.3, h: 5 });
    return F.svg(190, 118, s + N(68, 110, 'quicklime + water'), 'water added to quicklime: the mixture hisses and the beaker gets hot, so heat is given out');
  }
  function figCombine() { return F.svg(190, 66, blocks([['A'], ['B']], [['A', 'B']], 190, 44) + N(95, 56, 'two or more reactants, one product'), 'combination: A and B join to give a single product AB'); }
  function figHeatPb() {
    var s = tube(60, 18, 18, 64, { ppt: '#ffffff' }) + burner(69, 90);
    s += '<path d="M64 14 C58 4 74 2 70 10 C80 2 90 10 82 16" fill="' + K.no2 + '" opacity=".55" stroke="none"/>';
    s += T(128, 20, 'brown fumes', { s: 10, c: K.no2 }) + T(128, 33, 'of NO₂', { s: 10, c: K.no2 }) + F.line(82, 12, 92, 18, { c: K.no2, w: 1 });
    s += N(128, 62, 'lead nitrate') + N(128, 75, 'heated') + F.line(80, 70, 102, 66, { c: C.mut, w: 1 });
    return F.svg(190, 120, s, 'lead nitrate heated in a boiling tube gives off brown fumes of nitrogen dioxide');
  }
  function figElec() {
    var s = F.rect(50, 40, 110, 72, { fill: C.water, c: 'none', w: 0 });
    s += '<path d="M62 70 L62 29 A9 9 0 0 1 80 29 L80 70 Z" fill="#ffffff"/><path d="M120 45 L120 29 A9 9 0 0 1 138 29 L138 45 Z" fill="#ffffff"/>';
    s += F.path('M62 96 L62 29 A9 9 0 0 1 80 29 L80 96', { c: C.navy, w: 1.4 }) + F.path('M120 96 L120 29 A9 9 0 0 1 138 29 L138 96', { c: C.navy, w: 1.4 });
    s += F.path('M46 36 L50 40 L50 112 L160 112 L160 40 L164 36', { c: C.navy, w: 1.6 });
    s += F.rect(69, 84, 4, 28, { fill: C.mut, c: C.ink, w: 0.8 }) + F.rect(127, 84, 4, 28, { fill: C.mut, c: C.ink, w: 0.8 }) + bubbles(71, 80, 2) + bubbles(129, 80, 2);
    s += T(71, 50, 'H₂', { s: 10.5 }) + T(129, 37, 'O₂', { s: 10.5, c: C.or });
    s += T(71, 10, 'H₂: 2 vol', { s: 10 }) + T(129, 10, 'O₂: 1 vol', { s: 10, c: C.or }) + N(100, 104, 'water', { s: 9 });
    s += F.path('M71 112 L71 128 L96 128', { c: C.ink, w: 1.2 }) + F.path('M129 112 L129 128 L104 128', { c: C.ink, w: 1.2 });
    s += F.line(96, 123, 96, 133, { c: C.ink, w: 3 }) + F.line(104, 119, 104, 137, { c: C.ink, w: 1.5 }) + F.lab(89, 118, '−', { s: 11, b: 1, c: C.navy }) + F.lab(111, 116, '+', { s: 11, b: 1, c: C.bad });
    s += N(64, 144, 'cathode (−)') + N(136, 144, 'anode (+)');
    return F.svg(200, 152, s, 'electrolysis of water: hydrogen collects over the cathode, twice the volume of oxygen collected over the anode');
  }
  function figSun() {
    var s = F.circ(34, 30, 11, { fill: '#fff1d6', c: C.amber, w: 1.4 }), k;
    for (k = 0; k < 8; k++) { var a = k * Math.PI / 4; s += F.line(34 + 15 * Math.cos(a), 30 + 15 * Math.sin(a), 34 + 20 * Math.cos(a), 30 + 20 * Math.sin(a), { c: C.amber, w: 1.3 }); }
    s += F.path('M76 62 Q100 76 124 62', { c: C.navy, w: 1.5 }) + '<ellipse cx="100" cy="64" rx="14" ry="4" fill="#ffffff" stroke="' + C.mut + '" stroke-width="0.8"/>';
    s += F.path('M136 62 Q160 76 184 62', { c: C.navy, w: 1.5 }) + '<ellipse cx="160" cy="64" rx="14" ry="4" fill="#9aa0ad" stroke="' + C.mut + '" stroke-width="0.8"/>';
    s += F.arrow(48, 40, 82, 56, { c: C.amber, w: 1.3, h: 5 }) + N(100, 86, 'white AgCl') + N(160, 86, 'grey Ag');
    return F.svg(196, 96, s, 'white silver chloride in a watch glass turns grey in sunlight as silver forms');
  }
  function figNails() {
    var s = tube(36, 14, 22, 80, { fill: K.cuso4, lv: 0.6 }) + tube(106, 14, 22, 80, { fill: K.feso4, lv: 0.6 });
    s += F.rect(113, 30, 3, 56, { fill: K.cu, c: '#7a4a2a', w: 0.8 }) + F.rect(119, 34, 3, 52, { fill: K.cu, c: '#7a4a2a', w: 0.8 }) + F.line(110, 30, 124, 30, { c: C.ink, w: 1.1 });
    s += F.rect(160, 48, 3, 44, { fill: K.fe, c: C.ink, w: 0.8 }) + F.rect(157, 46, 9, 3, { fill: K.fe, c: C.ink, w: 0.8 });
    s += N(47, 110, 'no nails') + N(47, 122, 'stays blue') + N(117, 110, 'two nails') + N(117, 122, 'blue fades') + N(162, 110, 'kept') + N(162, 122, 'aside');
    s += T(170, 24, 'brown', { s: 10, c: '#7a4a2a' }) + T(170, 36, 'coat', { s: 10, c: '#7a4a2a' }) + F.line(124, 46, 150, 36, { c: C.mut, w: 0.8, dash: 1 });
    return F.svg(196, 130, s, 'after about 20 minutes the copper sulphate with the iron nails has faded to pale green and the nails have a brown coat; the tube without nails stays blue');
  }
  function figPpt() {
    var s = tube(34, 12, 22, 78, { fill: C.water, lv: 0.6, ppt: K.ba }) + tube(124, 12, 22, 78, { fill: C.water, lv: 0.6, ppt: K.pbi2 });
    s += N(45, 104, 'white BaSO₄') + N(135, 104, 'yellow PbI₂');
    return F.svg(190, 112, s, 'two precipitates: white barium sulphate and yellow lead iodide settle at the bottom of the test tubes');
  }
  function figRedox() {
    var s = T(28, 50, 'CuO', { s: 12.5 }) + T(52, 50, '+', { s: 12, c: C.mut }) + T(70, 50, 'H₂', { s: 12.5 }) + F.arrow(88, 50, 112, 50, { c: C.mut, w: 1.5, h: 6 }) +
      T(130, 50, 'Cu', { s: 12.5 }) + T(150, 50, '+', { s: 12, c: C.mut }) + T(172, 50, 'H₂O', { s: 12.5 });
    s += F.curly(28, 38, 128, 38, { bow: -24, c: C.navy }) + N(78, 12, 'loses O: reduced', { c: C.navy, b: 1 });
    s += F.curly(70, 62, 170, 62, { bow: 24, c: C.or }) + N(120, 90, 'gains O: oxidised', { c: C.or, b: 1 });
    return F.svg(200, 100, s, 'copper oxide loses oxygen and is reduced to copper while hydrogen gains oxygen and is oxidised to water');
  }
  function figCuHeat() {
    var s = F.path('M48 40 Q75 62 102 40', { c: C.navy, w: 1.6 }) + '<ellipse cx="75" cy="44" rx="17" ry="4.5" fill="' + K.cuo + '"/>' + burner(75, 72);
    s += T(146, 30, 'brown Cu', { s: 10, c: '#7a4a2a' }) + F.arrow(146, 40, 146, 56, { c: C.mut, w: 1.2, h: 5 }) + T(146, 66, 'black CuO', { s: 10, c: K.cuo });
    return F.svg(190, 112, s + N(75, 106, 'heat in a china dish'), 'copper powder heated in a china dish gets a black coating of copper oxide');
  }
  function figPacket() {
    var s = F.path('M44 18 L136 18 L130 30 L136 42 L130 54 L136 66 L130 78 L136 90 L44 90 L50 78 L44 66 L50 54 L44 42 L50 30 Z', { c: C.navy, w: 1.5, fill: C.f1 });
    [[64, 36], [96, 34], [80, 56], [112, 58], [66, 76], [104, 78]].forEach(function (p) { s += F.circ(p[0] - 3, p[1], 4, { fill: '#ffffff', c: C.teal, w: 1 }) + F.circ(p[0] + 4, p[1], 4, { fill: '#ffffff', c: C.teal, w: 1 }); });
    s += T(162, 40, 'N₂', { c: C.teal }) + N(162, 56, 'keeps O₂') + N(162, 70, 'away');
    return F.svg(196, 112, s + N(90, 102, 'chips packet'), 'a chips packet is flushed with nitrogen so oxygen cannot reach the oil and make it rancid');
  }
  function figRust() {
    var s = F.rect(30, 46, 120, 10, { fill: K.fe, c: C.ink, w: 1 }) + F.rect(24, 40, 8, 22, { fill: K.fe, c: C.ink, w: 1 }) + F.path('M150 46 L166 51 L150 56', { c: C.ink, w: 1, fill: K.fe });
    [[50, 48], [70, 53], [92, 47], [116, 52], [134, 48]].forEach(function (p) { s += '<ellipse cx="' + p[0] + '" cy="' + p[1] + '" rx="7" ry="3" fill="' + K.rust + '"/>'; });
    s += N(95, 20, 'air (O₂) + water') + F.arrow(80, 26, 80, 40, { c: C.mut, w: 1.1, h: 4 }) + F.arrow(110, 26, 110, 40, { c: C.mut, w: 1.1, h: 4 }) + N(95, 76, 'reddish-brown rust', { c: K.rust, b: 1 });
    return F.svg(190, 88, s, 'an iron nail in moist air gets a reddish-brown coating of rust');
  }
  function figHub() {
    function at(x, y, t, col) { return F.circ(x, y, 9, { fill: col === C.or ? C.or2 : C.f1, c: col, w: 1.3 }) + F.lab(x, y + 0.5, t, { s: 9, b: 1, c: col }); }
    var s = T(115, 12, '2H₂ + O₂ → 2H₂O', { s: 12 });
    s += at(20, 38, 'H', C.navy) + at(36, 38, 'H', C.navy) + at(20, 60, 'H', C.navy) + at(36, 60, 'H', C.navy) + T(54, 49, '+', { c: C.mut }) + at(70, 49, 'O', C.or) + at(86, 49, 'O', C.or);
    s += F.arrow(102, 49, 126, 49, { c: C.or, w: 1.8, h: 6 });
    s += at(136, 54, 'H', C.navy) + at(160, 54, 'H', C.navy) + at(148, 40, 'O', C.or) + at(184, 54, 'H', C.navy) + at(208, 54, 'H', C.navy) + at(196, 40, 'O', C.or);
    s += F.line(115, 90, 115, 132, { c: C.navy, w: 2 }) + F.poly([[103, 140], [127, 140], [115, 130]], { fill: C.f2 }) + F.line(55, 90, 175, 90, { c: C.navy, w: 2.2 });
    s += F.path('M55 90 L45 108 L65 108 Z', { c: C.navy, w: 1.2, fill: C.f1 }) + F.path('M175 90 L165 108 L185 108 Z', { c: C.navy, w: 1.2, fill: C.or2 });
    s += N(55, 120, 'reactants') + N(175, 120, 'products') + N(115, 80, 'same mass', { b: 1, c: C.or });
    return F.svg(230, 148, s, 'four hydrogen atoms and two oxygen atoms rearrange into two water molecules; the mass of reactants equals the mass of products');
  }

  window.SX = {
    studio: 'science10', id: 'ch1',

    sheet: {
      title: 'Chemical Reactions and Equations',
      sub: 'Signs of a reaction, balanced equations, the five reaction families, redox, corrosion and rancidity, on one page.',
      parts: [
        { name: 'Writing reactions', panels: [
          { name: 'Signs of a chemical reaction', fig: figSigns(),
            pts: ['Change in state, change in colour, evolution of a gas, change in temperature', 'Magnesium ribbon (cleaned with sandpaper) burns with a dazzling white flame and leaves white MgO powder', 'Lead nitrate + potassium iodide solutions: yellow precipitate', 'Zinc + dilute acid: bubbles of hydrogen; the flask gets warm'] },
          { name: 'Word, skeletal, balanced', fig: figMg(), f: ['magnesium + oxygen → magnesium oxide', 'Mg + O₂ → MgO (skeletal)', '2Mg + O₂ → 2MgO (balanced)'],
            pts: ['Law of conservation of mass: atoms are only rearranged', 'Same number of atoms of each element on both sides'] },
          { name: 'Balancing step by step', given: 'iron and steam', fig: figCount(), f: ['3Fe(s) + 4H₂O(g) → Fe₃O₄(s) + 4H₂(g)'],
            pts: ['Start with the formula that has the most atoms (Fe₃O₄)', 'Change only the coefficients, never the subscripts', 'Count every element again at the end'] },
          { name: 'State symbols and conditions', f: ['(s) solid, (l) liquid, (g) gas, (aq) in water', '$\\mathrm{CO(g) + 2H_2(g) \\xrightarrow{340\\ atm} CH_3OH(l)}$'],
            pts: ['Heat, pressure, light or a catalyst is written above or below the arrow', 'A precipitate is shown as (s)'] },
          { name: 'Heat given out or taken in', fig: figExo(), f: ['CaO(s) + H₂O(l) → Ca(OH)₂(aq) + heat', 'CH₄(g) + 2O₂(g) → CO₂(g) + 2H₂O(g)'],
            pts: ['Exothermic: heat given out (burning natural gas, respiration, vegetable matter rotting into compost)', 'Endothermic: energy taken in; most decompositions'] },
          { name: 'Respiration', f: ['C₆H₁₂O₆(aq) + 6O₂(aq) → 6CO₂(aq) + 6H₂O(l) + energy'],
            pts: ['Glucose from food combines with oxygen in our cells', 'Energy is released, so respiration is exothermic'] }
        ] },
        { name: 'Types of reactions', panels: [
          { name: 'Combination', fig: figCombine(), f: ['CaO + H₂O → Ca(OH)₂', 'C + O₂ → CO₂', '2H₂ + O₂ → 2H₂O'],
            pts: ['Slaked lime is used for whitewashing', 'Ca(OH)₂ + CO₂ → CaCO₃ + H₂O: a shiny CaCO₃ layer forms after 2 to 3 days'] },
          { name: 'Decomposition by heat', fig: figHeatPb(), f: ['2FeSO₄(s) → Fe₂O₃(s) + SO₂(g) + SO₃(g)', 'CaCO₃(s) → CaO(s) + CO₂(g)', '2Pb(NO₃)₂(s) → 2PbO(s) + 4NO₂(g) + O₂(g)'],
            pts: ['Green FeSO₄ crystals change colour; smell of burning sulphur', 'Lead nitrate gives brown fumes of NO₂', 'Quicklime from limestone is used to make cement'] },
          { name: 'By electricity and by light', fig: figElec(), f: ['$\\mathrm{2H_2O(l) \\xrightarrow{electric\\ current} 2H_2(g) + O_2(g)}$', '$\\mathrm{2AgCl(s) \\xrightarrow{sunlight} 2Ag(s) + Cl_2(g)}$'],
            pts: ['Hydrogen at the cathode is twice the volume of oxygen at the anode', 'White AgCl turns grey in sunlight; AgBr is used in black and white photography'] },
          { name: 'Displacement', fig: figNails(), f: ['Fe(s) + CuSO₄(aq) → FeSO₄(aq) + Cu(s)', 'Zn + CuSO₄ → ZnSO₄ + Cu', 'Pb + CuCl₂ → PbCl₂ + Cu'],
            pts: ['A more reactive metal pushes a less reactive one out of its salt', 'Iron nails turn brownish and the blue colour fades (about 20 minutes)'] },
          { name: 'Double displacement', fig: figPpt(), f: ['Na₂SO₄(aq) + BaCl₂(aq) → BaSO₄(s) + 2NaCl(aq)', 'Pb(NO₃)₂(aq) + 2KI(aq) → PbI₂(s) + 2KNO₃(aq)'],
            pts: ['Two compounds exchange their ions', 'An insoluble solid forms: a precipitation reaction'] },
          { name: 'Oxidation and reduction', fig: figRedox(), f: ['2Cu + O₂ → 2CuO (heat)', 'CuO + H₂ → Cu + H₂O (heat)', 'ZnO + C → Zn + CO', 'MnO₂ + 4HCl → MnCl₂ + 2H₂O + Cl₂'],
            pts: ['Oxidation: gain of oxygen or loss of hydrogen', 'Reduction: loss of oxygen or gain of hydrogen', 'Both happen together: a redox reaction'] },
          { name: 'Corrosion and rancidity', fig: figPacket(),
            pts: ['Corrosion: a metal attacked by moisture, air or acids. Iron: reddish-brown rust; silver: black; copper: green', 'Rancidity: fats and oils are oxidised, so smell and taste change', 'Slow it with antioxidants, airtight containers and nitrogen in chips packets'] }
        ] }
      ],
      boxes: [
        { kind: 'trick', title: 'Quick tricks', items: ['Balance the biggest formula first and free elements (O₂, H₂, Fe) last', 'One reactant in, many out: decomposition. Many in, one out: combination', 'Element + compound gives element + compound: displacement'] },
        { kind: 'mistake', title: 'Common mistakes', items: ['Changing a subscript to balance (writing MgO₂)', 'Calling the brown coat on the nail rust: it is copper', 'Saying the iron sulphate solution is colourless: it is pale green', 'Saying oxygen collects at the cathode: hydrogen does'] },
        { kind: 'key', title: 'Colours to remember', items: ['Lead iodide: yellow precipitate. Barium sulphate: white precipitate', 'NO₂: brown fumes. Copper oxide: black', 'Silver chloride: white, turns grey in sunlight'] }
      ]
    },

    tips: {
      title: 'Chemical Reactions and Equations',
      tagline: 'Count the atoms, name the family, say what you see.',
      about: { text: 'A chemical reaction makes new substances, and you can tell it has happened from a gas, a colour change, a temperature change or a change of state. We write it as a <b>balanced chemical equation</b>: atoms are only rearranged, so each element must count the same on both sides. Then we sort it into a family: combination, decomposition, displacement, double displacement or redox.', fig: figMg() },
      example: { text: 'Balance BaCl₂ + Al₂(SO₄)₃ → BaSO₄ + AlCl₃ (an NCERT exercise). Keep SO₄ as one unit: there are 3 on the left, so write 3BaSO₄, then 3BaCl₂. Now 6 Cl, so 2AlCl₃. Answer: 3BaCl₂ + Al₂(SO₄)₃ → 3BaSO₄ + 2AlCl₃. Check: Ba 3, Al 2, SO₄ 3, Cl 6 on each side.',
        fig: F.svg(220, 108, T(110, 11, '3BaCl₂ + Al₂(SO₄)₃ → 3BaSO₄ + 2AlCl₃', { s: 9.5 }) + F.grid(35, 24, [50, 50, 50], 16, [['unit', 'left', 'right'], ['Ba', '3', '3'], ['Al', '2', '2'], ['SO₄', '3', '3']], { s: 10 }) + N(110, 100, 'and Cl: 6 = 6'), 'an atom count for barium chloride and aluminium sulphate: barium 3, aluminium 2, sulphate 3 and chlorine 6 on each side') },
      remember: ['Balance with coefficients only; never touch a subscript', 'Learn the NCERT activities with what you see: colour, gas, precipitate, heat', 'Oxidation and reduction always happen together'],
      tips: [
        { icon: 'scale', col: 'navy', title: 'Biggest formula first', how: 'Start with the compound that has the most atoms, then balance the elements that appear in only one place on each side. Leave free elements such as O₂, H₂ and metals to the end.', fig: figCount(),
          ex: ['Fe + H₂O → Fe₃O₄ + H₂', 'Fe₃O₄ has 4 O: 4H₂O. Then 8 H: 4H₂. Then 3Fe', '3Fe + 4H₂O → Fe₃O₄ + 4H₂'] },
        { icon: 'layers', col: 'or', title: 'Keep ions in one piece', how: 'If a group such as SO₄, NO₃ or OH goes across unchanged, count it as one unit instead of counting its atoms one by one.',
          ex: ['Pb(NO₃)₂ + KI → PbI₂ + KNO₃', '2 NO₃ on the left, so 2KNO₃, then 2KI', 'Pb(NO₃)₂ + 2KI → PbI₂ + 2KNO₃'] },
        { icon: 'loop', col: 'ok', title: 'Odd oxygen? Double it', how: 'When one side needs an odd number of O and O₂ only gives even numbers, double every coefficient you have so far and finish from there.',
          ex: ['Pb(NO₃)₂ → PbO + 2NO₂ + O₂: O is 6 on the left, 1 + 4 + 2 = 7 on the right', 'Double the rest and keep one O₂: 2Pb(NO₃)₂ → 2PbO + 4NO₂ + O₂', 'Check: Pb 2, N 4, O 12 = 2 + 8 + 2'] },
        { icon: 'split', col: 'vio', title: 'Name the family by counting', how: 'Count the substances on each side. One in and many out is decomposition. Many in and one out is combination. Element in and element out is displacement. Two compounds swapping partners is double displacement.', fig: typeFig([['A', 'B']], [['A'], ['B']], 'decomposition: AB breaks into A and B'),
          ex: ['CaCO₃ → CaO + CO₂: one in, two out, decomposition', '2H₂ + O₂ → 2H₂O: two in, one out, combination'] },
        { icon: 'swap', col: 'teal', title: 'Will it displace?', how: 'A free metal displaces another metal from its salt only if it is more reactive. Zinc, iron and lead displace copper; copper cannot displace iron or zinc.', fig: figNails(),
          ex: ['Zn + CuSO₄ → ZnSO₄ + Cu: yes', 'Cu + FeSO₄: no reaction'] },
        { icon: 'flame', col: 'amber', title: 'Follow the oxygen', how: 'The substance that gains oxygen (or loses hydrogen) is oxidised. The one that loses oxygen (or gains hydrogen) is reduced. The one reduced is the oxidising agent.', fig: figRedox(),
          ex: ['ZnO + C → Zn + CO', 'ZnO loses O: reduced. C gains O: oxidised'] },
        { icon: 'bolt', col: 'navy', title: 'Three ways to break a compound', how: 'Decomposition needs energy. Heat gives thermal decomposition, electricity gives electrolysis and light gives photolytic decomposition.', fig: figElec(),
          ex: ['2H₂O → 2H₂ + O₂ by electricity: H₂ : O₂ = 2 : 1 by volume', '2AgCl → 2Ag + Cl₂ in sunlight'] },
        { icon: 'eye', col: 'or', title: 'Observation answers', how: 'For "what do you observe", give what you see, not the name of the product: colour, gas, precipitate, heat or smell. Then write the equation.', fig: figPpt(),
          ex: ['Na₂SO₄ + BaCl₂: a white precipitate forms', 'Heating FeSO₄ crystals: green colour changes; smell of burning sulphur'] }
      ],
      types: { title: 'The reaction families', items: [
        { name: 'Combination', note: 'A + B → AB', fig: typeFig([['A'], ['B']], [['A', 'B']], 'combination: A and B join into AB') },
        { name: 'Decomposition', note: 'AB → A + B', fig: typeFig([['A', 'B']], [['A'], ['B']], 'decomposition: AB breaks into A and B') },
        { name: 'Displacement', note: 'A + BC → AC + B', fig: typeFig([['A'], ['B', 'C']], [['A', 'C'], ['B']], 'displacement: A takes the place of B in BC') },
        { name: 'Double displacement', note: 'AB + CD → AD + CB', fig: typeFig([['A', 'B'], ['C', 'D']], [['A', 'D'], ['C', 'B']], 'double displacement: two compounds swap partners', 214) },
        { name: 'Redox', note: 'one substance oxidised, another reduced', fig: figCuHeat() }
      ] },
      checklist: ['Can you balance every NCERT equation and add state symbols?', 'Can you give the observations for the four reactions of CBSE practical 2?', 'Can you name the gas at each electrode in the electrolysis of water?', 'Can you say which substance is oxidised and which is reduced in any equation?', 'Can you define corrosion and rancidity with two ways to prevent each?'],
      motto: 'Atoms in, atoms out: count them every time.'
    },

    map: {
      title: 'Chemical Reactions and Equations',
      theme: 'Atoms rearrange, mass stays the same',
      big: 'In every reaction the atoms of the reactants are rearranged into new substances; none are made or lost. So we write a balanced equation, then sort the reaction by what happens: substances join, break apart, swap places, or gain and lose oxygen.',
      hub: { name: 'The balanced equation', fig: figHub(), f: ['mass of reactants = mass of products', 'balance with coefficients, never subscripts'] },
      nodes: [
        { name: 'Signs of a reaction', fig: figSigns(), key: 'gas, colour, temperature, state', note: 'How you know a new substance has formed.' },
        { name: 'Balancing', fig: figCount(), key: '3Fe + 4H₂O → Fe₃O₄ + 4H₂', note: 'Equal atoms of each element on both sides.' },
        { name: 'Combination', fig: figExo(), key: 'CaO + H₂O → Ca(OH)₂ + heat', note: 'Many reactants, one product; often exothermic.' },
        { name: 'Decomposition', fig: figHeatPb(), key: '2FeSO₄ → Fe₂O₃ + SO₂ + SO₃', note: 'Heat, electricity or light breaks one reactant.' },
        { name: 'Displacement', fig: figNails(), key: 'Fe + CuSO₄ → FeSO₄ + Cu', note: 'The more reactive metal takes the place.' },
        { name: 'Double displacement', fig: figPpt(), key: 'Na₂SO₄ + BaCl₂ → BaSO₄ + 2NaCl', note: 'Ions swap; often a precipitate forms.' },
        { name: 'Oxidation and reduction', fig: figRedox(), key: 'CuO + H₂ → Cu + H₂O', note: 'Gain of O is oxidation; loss of O is reduction.' },
        { name: 'Corrosion and rancidity', fig: figRust(), key: 'slow oxidation in daily life', note: 'Rust on iron; stale smell in oily food.' }
      ],
      links: [[0, 1, 'a reaction is written as'], [2, 3, 'run backwards, combination becomes'], [4, 5, 'one swap becomes two in'], [6, 7, 'slow oxidation in air causes'], [5, 0, 'a precipitate is one of the'], [1, 6, 'balanced redox equations show']],
      flow: { title: 'How to answer a reaction question', steps: ['Write the correct formula of every substance', 'Balance by changing coefficients only', 'Add state symbols and conditions', 'Name the type of reaction', 'Say what you observe: colour, gas, precipitate or heat'] },
      numbers: [['2 : 1', 'volume of hydrogen to oxygen from water'], ['20 min', 'iron nails in copper sulphate (NCERT)'], ['2 to 3 days', 'for whitewash to turn shiny'], ['340 atm', 'for CO + 2H₂ → CH₃OH']],
      connect: { before: ['Atoms and molecules, valency and formulae (Class 9)'], after: ['Chapter 2: acids, bases and salts', 'Chapter 3: the reactivity series of metals'] }
    }
  };
})();
