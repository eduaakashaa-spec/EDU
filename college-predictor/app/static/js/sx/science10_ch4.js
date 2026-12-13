/* Science Studio (CBSE Class 10), Chapter 4 Carbon and its Compounds: Quick sheet, Tips and tricks and Infographic
   (drawn by static/js/studio_extras.js with the figure kit static/js/studio_figs.js; shapes in tools/studio_extras/check.js).
   Scope: the rationalised NCERT chapter and the lesson page static/js/science10_ch4.js. Every equation is balanced; observations
   follow the NCERT activities (alkaline KMnO₄ with warm ethanol, sodium with ethanol, esterification, ethanoic acid with carbonates, soap in hard water). */
(function () {
  var F = window.SX_FIG, C = F.C;
  var K = { oil: '#f9c74f', soot: '#3b3b46', kmno4: '#8a3fa0', blueF: '#9cc3f5', milk: '#eef0f4', na: '#c9ccd6', scum: '#ffffff' };
  function T(x, y, t, o) { return F.lab(x, y, t, Object.assign({ s: 11, c: C.navy, b: 1 }, o || {})); }
  function N(x, y, t, o) { return F.lab(x, y, t, Object.assign({ s: 10, c: C.ink }, o || {})); }
  function r1(v) { return Math.round(v * 10) / 10; }
  function A(x, y, t, o) { return F.atom(x, y, t, Object.assign({ s: 11, r: 8 }, o || {})); }
  function B(x1, y1, x2, y2, k, g) { return F.bond(x1, y1, x2, y2, k || 1, { gap: g || 8 }); }
  function tube(x, y, w, h, o) {
    o = o || {}; var r = w / 2, by = y + h - r, ly = r1(y + h - h * (o.lv == null ? 0.55 : o.lv)), s = '';
    if (o.fill) s += '<path d="M' + x + ' ' + ly + ' L' + x + ' ' + by + ' A' + r + ' ' + r + ' 0 0 0 ' + (x + w) + ' ' + by + ' L' + (x + w) + ' ' + ly + ' Z" fill="' + o.fill + '"/>';
    return s + F.path('M' + (x - 2) + ' ' + y + ' L' + x + ' ' + (y + 2) + ' L' + x + ' ' + by + ' A' + r + ' ' + r + ' 0 0 0 ' + (x + w) + ' ' + by + ' L' + (x + w) + ' ' + (y + 2) + ' L' + (x + w + 2) + ' ' + y, { c: C.navy, w: 1.5 });
  }
  function flame(cx, by, h, fill, edge) { return '<path d="M' + cx + ' ' + by + ' C' + (cx - 7) + ' ' + (by - 5) + ' ' + (cx - 5) + ' ' + r1(by - h * 0.6) + ' ' + cx + ' ' + (by - h) + ' C' + (cx + 5) + ' ' + r1(by - h * 0.6) + ' ' + (cx + 7) + ' ' + (by - 5) + ' ' + cx + ' ' + by + ' Z" fill="' + (fill || C.or2) + '" stroke="' + (edge || C.or) + '" stroke-width="1.3"/>'; }
  function burner(cx, ty, fill, edge) { return flame(cx, ty, 16, fill, edge) + F.rect(cx - 5, ty, 10, 18, { fill: C.f2, c: C.navy, w: 1.3 }) + F.rect(cx - 12, ty + 18, 24, 5, { fill: C.f2, c: C.navy, w: 1.3, r: 2 }); }
  function bubbles(cx, y0, n) { var s = '', i; for (i = 0; i < n; i++) s += F.circ(cx + (i % 2 ? 3 : -3), y0 - i * 7, 2.2, { fill: '#ffffff', c: C.navy, w: 0.9 }); return s; }
  function cross(x, y, c) { return F.line(x - 2.4, y - 2.4, x + 2.4, y + 2.4, { c: c, w: 1.2 }) + F.line(x - 2.4, y + 2.4, x + 2.4, y - 2.4, { c: c, w: 1.2 }); }

  // ---- figures (each a function, so every place gets its own copy)
  function figBonds() {
    var s = A(20, 30, 'H') + B(20, 30, 52, 30, 1) + A(52, 30, 'H') + A(86, 30, 'O', { c: C.bad }) + B(86, 30, 118, 30, 2) + A(118, 30, 'O', { c: C.bad }) + A(152, 30, 'N', { c: C.ok }) + B(152, 30, 184, 30, 3) + A(184, 30, 'N', { c: C.ok });
    s += T(36, 54, 'single', { s: 10 }) + T(102, 54, 'double', { s: 10 }) + T(168, 54, 'triple', { s: 10 }) + N(36, 68, '1 pair') + N(102, 68, '2 pairs') + N(168, 68, '3 pairs');
    return F.svg(204, 76, s, 'covalent bonds: H-H shares one pair (single bond), O=O shares two pairs (double bond), N triple bond N shares three pairs');
  }
  function figMethane() {
    var s = A(50, 48, 'C') + A(50, 14, 'H') + A(50, 82, 'H') + A(16, 48, 'H') + A(84, 48, 'H') + B(50, 48, 50, 14) + B(50, 48, 50, 82) + B(50, 48, 16, 48) + B(50, 48, 84, 48);
    var cx = 154, cy = 48;
    s += F.circ(cx, cy, 14, { c: C.f3, w: 1 }) + T(cx, cy + 0.5, 'C', { s: 12 });
    [[0, -1], [0, 1], [-1, 0], [1, 0]].forEach(function (d) {
      var hx = cx + d[0] * 34, hy = cy + d[1] * 34, px = d[1] * 3.5, py = d[0] * 3.5, mx = cx + d[0] * 18, my = cy + d[1] * 18;
      s += T(hx, hy + 0.5, 'H', { s: 11, c: C.ok }) + F.dot(mx + px, my + py, C.navy, 2) + cross(mx - px, my - py, C.ok);
    });
    return F.svg(204, 98, s + N(154, 92, '• from C, × from H', { s: 9 }), 'methane: carbon forms four single bonds to four hydrogen atoms; in the dot and cross picture each bond is one shared pair, one electron from carbon and one from hydrogen');
  }
  function figChains() {
    var s = '', i;
    for (i = 0; i < 4; i++) { s += A(16 + i * 28, 18, 'C'); if (i) s += B(16 + (i - 1) * 28, 18, 16 + i * 28, 18); }
    s += N(58, 36, 'straight chain');
    for (i = 0; i < 3; i++) { s += A(16 + i * 28, 58, 'C'); if (i) s += B(16 + (i - 1) * 28, 58, 16 + i * 28, 58); }
    s += A(44, 84, 'C') + B(44, 58, 44, 84) + N(44, 100, 'branched chain');
    var p = [], cx = 166, cy = 48, r = 28;
    for (i = 0; i < 6; i++) { var a = -Math.PI / 2 + i * Math.PI / 3; p.push([r1(cx + r * Math.cos(a)), r1(cy + r * Math.sin(a))]); }
    for (i = 0; i < 6; i++) s += B(p[i][0], p[i][1], p[(i + 1) % 6][0], p[(i + 1) % 6][1]);
    for (i = 0; i < 6; i++) s += A(p[i][0], p[i][1], 'C');
    return F.svg(206, 108, s + N(166, 94, 'ring'), 'carbon skeletons: a straight chain of four carbons, a branched chain, and a ring of six carbons (hydrogen atoms not shown)');
  }
  function figUnsat() {
    var s = '';
    [['H₃C', 'CH₃', 1, 'ethane', 'saturated'], ['H₂C', 'CH₂', 2, 'ethene', 'unsaturated'], ['HC', 'CH', 3, 'ethyne', 'unsaturated']].forEach(function (m, i) {
      var y = 16 + i * 28;
      s += A(22, y, m[0], { r: 12 }) + F.bond(22, y, 70, y, m[2], { gap: 15 }) + A(70, y, m[1], { r: 12 }) + T(92, y, m[3], { a: 'start', s: 10.5 }) + N(140, y, m[4], { a: 'start', c: m[2] === 1 ? C.ok : C.or });
    });
    return F.svg(214, 86, s, 'ethane has only a single bond between carbons and is saturated; ethene has a double bond and ethyne a triple bond, so both are unsaturated');
  }
  function figIsomers() {
    var s = '', i;
    for (i = 0; i < 4; i++) { s += A(14 + i * 24, 40, 'C'); if (i) s += B(14 + (i - 1) * 24, 40, 14 + i * 24, 40); }
    for (i = 0; i < 3; i++) { s += A(126 + i * 28, 52, 'C'); if (i) s += B(126 + (i - 1) * 28, 52, 126 + i * 28, 52); }
    s += A(154, 24, 'C') + B(154, 52, 154, 24);
    s += T(50, 64, 'butane', { s: 10 }) + T(154, 76, 'isobutane', { s: 10 }) + N(104, 92, 'both C₄H₁₀: structural isomers', { b: 1, c: C.or });
    return F.svg(206, 100, s, 'butane, a straight chain of four carbons, and isobutane, a chain of three with one carbon branching from the middle: both are C4H10, so they are structural isomers (hydrogen atoms not shown)');
  }
  function figRings() {
    var s = F.ring(50, 42, 26, {}) + F.ring(154, 42, 26, { dbl: [0, 2, 4] });
    s += T(50, 84, 'cyclohexane C₆H₁₂', { s: 10 }) + T(154, 84, 'benzene C₆H₆', { s: 10 }) + N(50, 98, 'single bonds only') + N(154, 98, 'alternate double bonds');
    return F.svg(206, 106, s, 'cyclohexane, C6H12, a ring of six carbons with single bonds only, and benzene, C6H6, a ring with alternate single and double bonds');
  }
  function figHomol() {
    var s = F.grid(6, 4, [62, 54, 40], 16, [['name', 'formula', 'mass'], ['methane', 'CH₄', '16 u'], ['ethane', 'C₂H₆', '30 u'], ['propane', 'C₃H₈', '44 u'], ['butane', 'C₄H₁₀', '58 u']], { s: 10 });
    [0, 1, 2].forEach(function (i) { var y = 28 + i * 16; s += F.curly(166, y, 166, y + 16, { bow: -10, c: C.or }) + N(186, y + 8, '+ 14', { b: 1, c: C.or, s: 9.5 }); });
    return F.svg(206, 104, s + N(103, 96, 'each step adds CH₂ = 12 + 2 = 14 u', { s: 9.5 }), 'the first four alkanes with masses 16, 30, 44 and 58 u: each member has one more CH2 unit, 14 u heavier');
  }
  function figFunc() {
    return F.svg(206, 104, F.grid(5, 4, [58, 50, 88], 16, [['group', 'ending', 'example'], ['halo -Cl', 'chloro-', 'chloropropane'], ['-OH', '-ol', 'propanol'], ['-CHO', '-al', 'propanal'], ['C=O', '-one', 'propanone'], ['-COOH', '-oic acid', 'propanoic acid']], { s: 9.5 }),
      'functional groups and their name parts: halo, prefix chloro or bromo, chloropropane; alcohol, suffix ol, propanol; aldehyde, suffix al, propanal; ketone, suffix one, propanone; carboxylic acid, suffix oic acid, propanoic acid');
  }
  function figFlame() {
    var s = burner(52, 52, K.blueF, C.blue) + burner(152, 52, K.oil, C.or);
    s += '<ellipse cx="149" cy="26" rx="9" ry="5" fill="' + K.soot + '" opacity="0.8"/><ellipse cx="157" cy="16" rx="8" ry="4.5" fill="' + K.soot + '" opacity="0.6"/><ellipse cx="150" cy="7" rx="6" ry="3.5" fill="' + K.soot + '" opacity="0.4"/>';
    s += T(52, 88, 'saturated', { s: 10 }) + N(52, 101, 'clean blue flame') + T(152, 88, 'unsaturated', { s: 10, c: C.or }) + N(152, 101, 'yellow, sooty flame');
    return F.svg(204, 108, s, 'saturated hydrocarbons burn with a clean blue flame; unsaturated hydrocarbons burn with a yellow flame and black smoke (soot)');
  }
  function figKMnO4() {
    var s = tube(44, 22, 22, 70, { fill: C.water, lv: 0.45 }) + '<ellipse cx="55" cy="12" rx="2.6" ry="3.6" fill="' + K.kmno4 + '"/>' + F.arrow(55, 17, 55, 50, { c: K.kmno4, w: 1, h: 4 });
    s += tube(140, 22, 22, 70, { fill: K.kmno4, lv: 0.45 });
    s += F.arrow(84, 66, 118, 66, { c: C.navy, w: 1.4, h: 5 }) + N(101, 56, 'excess', { s: 9.5 });
    s += N(55, 104, 'purple colour goes') + N(151, 104, 'purple stays');
    return F.svg(204, 112, s, 'alkaline potassium permanganate added drop by drop to warm ethanol loses its purple colour as it oxidises ethanol; once it is in excess the purple colour stays');
  }
  function figHydro() {
    var s = A(16, 26, 'H₂C', { r: 11 }) + F.bond(16, 26, 54, 26, 2, { gap: 14 }) + A(54, 26, 'CH₂', { r: 11 }) + T(84, 26, '+ H₂', { s: 10.5 });
    s += F.arrow(104, 26, 134, 26, { c: C.or, w: 1.5, h: 5 }) + N(119, 16, 'Ni', { b: 1, c: C.or, s: 9.5 }) + A(152, 26, 'H₃C', { r: 11 }) + F.bond(152, 26, 190, 26, 1, { gap: 14 }) + A(190, 26, 'CH₃', { r: 11 });
    s += N(102, 56, 'vegetable oil (unsaturated)', { s: 9.5 }) + F.arrow(102, 63, 102, 75, { c: C.mut, w: 1.2, h: 4 }) + N(102, 84, 'vanaspati ghee (saturated)', { s: 9.5 });
    return F.svg(206, 92, s, 'addition of hydrogen: ethene and hydrogen give ethane with a nickel catalyst; in the same way vegetable oils are hydrogenated to vanaspati ghee');
  }
  function figSubst() {
    var s = F.circ(102, 16, 7, { fill: C.or2, c: C.or, w: 1.3 }), i;
    for (i = 0; i < 8; i++) { var a = i * Math.PI / 4; s += F.line(r1(102 + 10 * Math.cos(a)), r1(16 + 10 * Math.sin(a)), r1(102 + 14 * Math.cos(a)), r1(16 + 14 * Math.sin(a)), { c: C.or, w: 1.2 }); }
    s += T(102, 44, 'CH₄ + Cl₂ → CH₃Cl + HCl', { s: 10.5 }) + N(102, 62, 'Cl replaces H, one at a time') + N(102, 76, 'then CH₂Cl₂, CHCl₃, CCl₄', { s: 9.5, c: C.mut });
    return F.svg(204, 84, s, 'substitution: in sunlight chlorine replaces the hydrogen atoms of methane one at a time, giving CH3Cl and HCl first');
  }
  function figNa() {
    var s = tube(40, 20, 24, 76, { fill: C.water, lv: 0.55 }) + F.rect(47, 78, 10, 7, { fill: K.na, c: C.ink, w: 0.8, r: 1 }) + bubbles(52, 70, 4);
    s += flame(52, 16, 12) + N(52, 106, 'ethanol + sodium');
    s += F.line(66, 12, 88, 12, { c: C.mut, w: 1 }) + T(92, 12, 'H₂ burns with a pop', { a: 'start', s: 9.5, c: C.or }) + N(92, 58, 'bubbles of hydrogen', { a: 'start' }) + F.line(62, 58, 88, 58, { c: C.mut, w: 1 }) + N(92, 84, 'sodium ethoxide forms', { a: 'start' });
    return F.svg(214, 114, s, 'a small piece of sodium in ethanol gives bubbles of hydrogen, which burns with a pop; sodium ethoxide is left in solution');
  }
  function figEster() {
    var s = F.beakerFrag(14, 36, 72, 54, { level: 0.7 }) + tube(40, 14, 20, 66, { fill: '#fff1d6', lv: 0.4 }) + burner(50, 108);
    s += F.path('M46 11 q4 -4 0 -8', { c: C.or, w: 1.2 }) + F.path('M54 11 q4 -4 0 -8', { c: C.or, w: 1.2 });
    s += N(100, 14, 'sweet, fruity smell', { a: 'start', c: C.or, b: 1, s: 9 }) + N(100, 46, 'ethanol + ethanoic acid', { a: 'start', s: 9 }) + N(100, 60, '+ few drops conc. H₂SO₄', { a: 'start', s: 9 }) + N(100, 84, 'warm water bath', { a: 'start', s: 9 });
    return F.svg(224, 134, s, 'esterification: ethanol and ethanoic acid with a few drops of concentrated sulphuric acid, warmed in a water bath, give an ester with a sweet smell');
  }
  function figCO2() {
    var s = tube(26, 24, 24, 72, { fill: C.water, lv: 0.45 }) + bubbles(38, 80, 3) + F.rect(24, 18, 28, 7, { fill: '#c9925a', c: C.ink, w: 1, r: 1 });
    s += F.path('M38 18 L38 8 L138 8 L138 74', { c: C.navy, w: 1.6 }) + tube(126, 30, 24, 72, { fill: K.milk, lv: 0.55 }) + bubbles(138, 82, 2);
    s += N(38, 108, 'acid + Na₂CO₃') + N(138, 114, 'lime water milky') + N(88, 20, 'CO₂', { b: 1, c: C.or });
    return F.svg(196, 122, s, 'ethanoic acid with sodium carbonate gives brisk bubbles of carbon dioxide, which turns lime water milky');
  }
  function soapMol(x1, y1, x2, y2, col) {
    var dx = x2 - x1, dy = y2 - y1, L = Math.sqrt(dx * dx + dy * dy), ux = dx / L, uy = dy / L, px = -uy, py = ux, d = 'M' + r1(x1) + ' ' + r1(y1), k, n = 6;
    for (k = 1; k <= n; k++) { var t = k / n * (L - 5), w = k % 2 ? 2.4 : -2.4; d += ' L' + r1(x1 + ux * t + px * w) + ' ' + r1(y1 + uy * t + py * w); }
    return F.path(d, { c: C.ink, w: 1.2 }) + F.circ(x2, y2, 4.2, { fill: col || C.f2, c: C.navy, w: 1.2 });
  }
  function figMicelle() {
    var cx = 60, cy = 54, s = '<circle cx="' + cx + '" cy="' + cy + '" r="17" fill="' + K.oil + '" stroke="' + C.amber + '" stroke-width="1"/>', i;
    for (i = 0; i < 12; i++) { var a = i * Math.PI / 6; s += soapMol(cx + 10 * Math.cos(a), cy + 10 * Math.sin(a), cx + 38 * Math.cos(a), cy + 38 * Math.sin(a)); }
    s += F.line(102, 20, 128, 20, { c: C.mut, w: 1 }) + N(132, 20, 'head in water', { a: 'start', s: 9.5 });
    s += F.line(86, 46, 128, 46, { c: C.mut, w: 1 }) + N(132, 46, 'tail in oil', { a: 'start', s: 9.5 });
    s += F.line(70, 70, 128, 80, { c: C.mut, w: 1 }) + N(132, 80, 'oily dirt', { a: 'start', s: 9.5, b: 1, c: C.amber });
    return F.svg(214, 108, s, 'a soap micelle: the hydrocarbon tails point inwards into a drop of oily dirt and the ionic heads face the water outside');
  }
  function figHard() {
    var s = tube(36, 30, 24, 70, { fill: C.water, lv: 0.5 }) + tube(140, 30, 24, 70, { fill: C.water, lv: 0.5 }), i;
    for (i = 0; i < 9; i++) s += F.circ(40 + (i % 4) * 5.3 + (i > 3 ? 2 : 0), 62 - Math.floor(i / 4) * 6, 3, { fill: '#ffffff', c: C.mut, w: 0.8 });
    s += F.circ(148, 64, 2.6, { fill: '#ffffff', c: C.mut, w: 0.8 }) + F.circ(155, 64, 2.6, { fill: '#ffffff', c: C.mut, w: 0.8 });
    s += F.dot(146, 78, C.mut, 1.6) + F.dot(152, 84, C.mut, 1.6) + F.dot(157, 76, C.mut, 1.6) + F.dot(150, 90, C.mut, 1.6) + F.line(166, 82, 182, 82, { c: C.mut, w: 1 }) + N(186, 82, 'scum', { a: 'start', s: 9.5 });
    s += T(48, 14, 'distilled', { s: 10 }) + T(152, 14, 'hard water', { s: 10 }) + N(48, 114, 'lots of lather') + N(152, 114, 'little lather');
    return F.svg(212, 122, s, 'the same amount of soap shaken with distilled water gives lots of lather; with hard water it gives little lather and a curdy white scum');
  }
  function figHub() {
    var s = '', i, xs = [74, 114, 154], y = 56;
    for (i = 0; i < 3; i++) { s += A(xs[i], y, 'C', { s: 12, r: 9 }) + A(xs[i], y - 34, 'H') + A(xs[i], y + 34, 'H') + B(xs[i], y, xs[i], y - 34, 1, 9) + B(xs[i], y, xs[i], y + 34, 1, 9); if (i) s += B(xs[i - 1], y, xs[i], y, 1, 9); }
    s += A(40, y, 'H') + B(40, y, 74, y, 1, 9) + A(188, y, 'H') + B(154, y, 188, y, 1, 9);
    s += T(114, 106, 'propane C₃H₈', { s: 10 }) + N(114, 120, 'a chain of carbons, four bonds on each', { s: 9.5 });
    return F.svg(230, 128, s, 'propane, C3H8: three carbon atoms joined in a chain, and every carbon forms four covalent bonds');
  }

  window.SX = {
    studio: 'science10', id: 'ch4',

    sheet: {
      title: 'Carbon and its Compounds',
      sub: 'Covalent bonding, chains and rings, functional groups, homologous series, naming, the four reaction types, ethanol, ethanoic acid, soaps and detergents, on one page.',
      parts: [
        { name: 'Bonding and structure', panels: [
          { name: 'Covalent bond', fig: figBonds(),
            pts: ['Carbon is 2, 4: four valence electrons', 'Gaining or losing four electrons is too hard, so carbon shares electrons', 'Covalent bond: a shared pair of electrons between two atoms', 'Covalent compounds: poor conductors, low melting and boiling points'] },
          { name: 'Methane', fig: figMethane(),
            pts: ['CH₄: carbon shares one pair with each of four H atoms', 'Major part of biogas and CNG; used as a fuel', 'Each bond: one electron from C, one from H'] },
          { name: 'Why so many compounds', fig: figChains(),
            pts: ['Catenation: carbon bonds with carbon in long chains, branches and rings', 'Tetravalency: every carbon forms four bonds, to C, H, O, N, S or Cl', 'Carbon is small, so its bonds are strong and stable'] },
          { name: 'Saturated and unsaturated', fig: figUnsat(),
            pts: ['Saturated: only single C-C bonds (alkanes)', 'Unsaturated: a C=C or C≡C bond (alkenes, alkynes); more reactive', 'Alkanes CₙH₂ₙ₊₂, alkenes CₙH₂ₙ, alkynes CₙH₂ₙ₋₂'] },
          { name: 'Isomers and rings', fig: figIsomers(),
            pts: ['Structural isomers: same molecular formula, different structures', 'Cyclohexane C₆H₁₂: saturated ring', 'Benzene C₆H₆: ring with alternate double bonds'] },
          { name: 'Functional groups', fig: figFunc(),
            pts: ['Heteroatom: an atom other than C and H, such as Cl, Br or O', 'The functional group decides the chemical properties', 'Ketone C=O sits inside the chain; aldehyde -CHO at the end'] },
          { name: 'Homologous series', fig: figHomol(),
            pts: ['Same functional group; members differ by -CH₂-, 14 u', 'Chemical properties similar; physical properties change gradually', 'Alcohols: CH₃OH, C₂H₅OH, C₃H₇OH, C₄H₉OH'] }
        ] },
        { name: 'Reactions and uses', panels: [
          { name: 'Naming in three steps',
            pts: ['Stem by the number of C: meth 1, eth 2, prop 3, but 4, pent 5, hex 6', 'Prefix chloro-, bromo-; suffix -ol, -al, -one, -oic acid', 'Drop the final e before a vowel: propanone, not propaneone', 'Ending -ane, -ene, -yne for single, double, triple bonds'] },
          { name: 'Combustion', fig: figFlame(), f: ['CH₄ + 2O₂ → CO₂ + 2H₂O + heat and light', 'C₂H₅OH + 3O₂ → 2CO₂ + 3H₂O'],
            pts: ['Saturated: clean blue flame. Unsaturated: yellow, sooty flame', 'A blackened vessel means the air holes of the stove are blocked'] },
          { name: 'Oxidation', fig: figKMnO4(), f: ['$\\mathrm{CH_3CH_2OH + 2[O] \\xrightarrow{alk.\\ KMnO_4,\\ heat} CH_3COOH + H_2O}$'],
            pts: ['Oxidising agents: alkaline KMnO₄ or acidified K₂Cr₂O₇', '[O] is oxygen supplied by the oxidising agent', 'Purple KMnO₄ loses its colour while it is being used up'] },
          { name: 'Addition and substitution', fig: figHydro(), f: ['$\\mathrm{CH_2{=}CH_2 + H_2 \\xrightarrow{Ni} CH_3{-}CH_3}$', '$\\mathrm{CH_4 + Cl_2 \\xrightarrow{sunlight} CH_3Cl + HCl}$'],
            pts: ['Addition: unsaturated compounds add H₂ with a nickel or palladium catalyst', 'Hydrogenation turns vegetable oils into vanaspati ghee', 'Substitution: saturated compounds swap H for Cl in sunlight'] },
          { name: 'Ethanol', fig: figNa(), f: ['2Na + 2CH₃CH₂OH → 2CH₃CH₂O⁻Na⁺ + H₂', '$\\mathrm{CH_3CH_2OH \\xrightarrow{hot\\ conc.\\ H_2SO_4,\\ 443\\ K} CH_2{=}CH_2 + H_2O}$'],
            pts: ['Liquid, soluble in water in all proportions; used in medicines and as fuel', 'Denatured alcohol: ethanol with methanol and a blue dye, unfit to drink', 'Methanol can cause blindness and death'] },
          { name: 'Ethanoic acid', fig: figEster(), f: ['$\\mathrm{CH_3COOH + CH_3CH_2OH \\xrightarrow{acid} CH_3COOCH_2CH_3 + H_2O}$', 'CH₃COOC₂H₅ + NaOH → C₂H₅OH + CH₃COONa', '2CH₃COOH + Na₂CO₃ → 2CH₃COONa + H₂O + CO₂'],
            pts: ['Vinegar: 5 to 8 percent ethanoic acid; pure acid melts at 290 K (glacial)', 'Weak acid: turns blue litmus red', 'Ester with NaOH gives back the alcohol: saponification'] },
          { name: 'Soaps and detergents', fig: figMicelle(),
            pts: ['Soap: Na or K salt of a long-chain carboxylic acid', 'Ionic head is hydrophilic; hydrocarbon tail is hydrophobic', 'Micelle: tails trap oily dirt inside, heads face the water', 'Hard water (Ca²⁺, Mg²⁺) forms scum with soap; detergents still lather'] }
        ] }
      ],
      boxes: [
        { kind: 'trick', title: 'Quick tricks', items: ['Count four bonds on every carbon before you finish a structure', 'Homologues: + CH₂ and + 14 u each step', 'Sodium with ethanol gives H₂; carbonates with ethanoic acid give CO₂'] },
        { kind: 'mistake', title: 'Common mistakes', items: ['Giving O₂ a single bond: it is O=O', 'Calling hydrogenation substitution: it is addition', 'Writing ethane for the dehydration product: it is ethene', 'Drawing the micelle with tails pointing into the water'] },
        { kind: 'key', title: 'Numbers to know', items: ['CH₂ = 14 u', 'Dehydration of ethanol: 443 K with hot conc. H₂SO₄', 'Glacial ethanoic acid melts at 290 K', 'Vinegar: 5 to 8 percent ethanoic acid'] }
      ]
    },

    tips: {
      title: 'Carbon and its Compounds',
      tagline: 'Four bonds per carbon, one functional group per family.',
      about: { text: 'Carbon has four valence electrons and shares them, so it forms <b>covalent bonds</b>. Because it bonds with itself in chains and rings and always makes four bonds, it forms millions of compounds. They fall into families with the same <b>functional group</b>, and each family reacts in the same way whatever the chain length.', fig: figHub() },
      example: { text: 'NCERT style: give the next homologue of C₃H₇OH and the difference in molecular mass. Add CH₂: C₄H₉OH (butanol). Masses: C₃H₇OH = 3 × 12 + 8 × 1 + 16 = 60 u; C₄H₉OH = 4 × 12 + 10 × 1 + 16 = 74 u. Difference = 74 − 60 = 14 u, the mass of CH₂.', fig: figHomol() },
      remember: ['Carbon: 2, 4; four covalent bonds', 'Each homologue is 14 u heavier', 'Saturated: blue flame; unsaturated: sooty yellow flame'],
      tips: [
        { icon: 'atom', col: 'navy', title: 'Count to four', how: 'After drawing any structure, count the bonds on each carbon. A double bond counts two, a triple bond three. Every carbon must reach exactly four.', fig: figMethane(),
          ex: ['C₂H₄: each C has 2 C-H bonds + C=C (2) = 4', 'CH₃OH: C has 3 C-H bonds + 1 C-O bond = 4'] },
        { icon: 'scale', col: 'or', title: 'Find the family from H', how: 'For a hydrocarbon with n carbons: H = 2n + 2 is an alkane, 2n is an alkene, 2n − 2 is an alkyne.', fig: figUnsat(),
          ex: ['C₅H₁₂: 2 × 5 + 2 = 12, an alkane (pentane)', 'C₄H₆: 2 × 4 − 2 = 6, an alkyne (butyne)'] },
        { icon: 'layers', col: 'teal', title: 'Plus 14 every step', how: 'Successive members of a series differ by CH₂. Add 1 C and 2 H to get the next member, and 14 u to its mass.', fig: figHomol(),
          ex: ['CH₄ 16 u, C₂H₆ 30 u, C₃H₈ 44 u', 'HCOOH 46 u, then CH₃COOH 60 u'] },
        { icon: 'pencil', col: 'vio', title: 'Name in three steps', how: 'Count every carbon (including the one in -CHO or -COOH), pick the stem, then add the prefix or suffix. Drop the final e if the suffix starts with a vowel.', fig: figFunc(),
          ex: ['CH₃CH₂CHO: 3 C, prop + al = propanal', 'CH₃COCH₃: 3 C, prop + one = propanone'] },
        { icon: 'flame', col: 'amber', title: 'Read the flame', how: 'A clean blue flame means a saturated fuel burning fully. A yellow, sooty flame means an unsaturated compound, or too little air.', fig: figFlame(),
          ex: ['Gas stove: blue flame', 'Naphthalene: yellow flame with black smoke'] },
        { icon: 'plus', col: 'ok', title: 'Add or swap', how: 'Unsaturated compounds add atoms across the double bond. Saturated compounds can only swap an H for another atom.', fig: figHydro(),
          ex: ['Ethene + H₂ with Ni: ethane (addition)', 'CH₄ + Cl₂ in sunlight: CH₃Cl + HCl (substitution)'] },
        { icon: 'flask', col: 'or', title: 'Alcohol or acid?', how: 'Add sodium hydrogencarbonate. Ethanoic acid fizzes and the CO₂ turns lime water milky; ethanol does not fizz.', fig: figCO2(),
          ex: ['CH₃COOH + NaHCO₃ → CH₃COONa + H₂O + CO₂', 'Ethanol is neutral to litmus; ethanoic acid turns blue litmus red'] },
        { icon: 'drop', col: 'teal', title: 'Heads out, tails in', how: 'In a micelle the oil-loving tails point to the dirt in the centre and the water-loving heads face the water.', fig: figMicelle(),
          ex: ['Charged heads repel, so micelles stay apart', 'Hard water: soap forms scum, a detergent still lathers'] }
      ],
      types: { title: 'Families by functional group', items: [
        { name: 'Haloalkane', note: '-Cl, -Br: chloromethane CH₃Cl' },
        { name: 'Alcohol', note: '-OH: ethanol CH₃CH₂OH' },
        { name: 'Aldehyde', note: '-CHO: ethanal CH₃CHO' },
        { name: 'Ketone', note: 'C=O in the chain: propanone CH₃COCH₃' },
        { name: 'Carboxylic acid', note: '-COOH: ethanoic acid CH₃COOH', fig: figEster() }
      ] },
      checklist: ['Can you draw electron dot structures for H₂, O₂, N₂ and CH₄?', 'Can you draw the isomers of butane and name both?', 'Can you name compounds with -ol, -al, -one, -oic acid and chloro-?', 'Can you write one equation for each of combustion, oxidation, addition and substitution?', 'Can you explain how a micelle cleans and why soap fails in hard water?'],
      motto: 'Four bonds on every carbon, and the family tells you the rest.'
    },

    map: {
      title: 'Carbon and its Compounds',
      theme: 'Carbon shares four electrons and builds chains',
      big: 'Carbon shares its four valence electrons to form covalent bonds. Because it bonds with itself and always makes four bonds, it forms chains, branches and rings, saturated and unsaturated. A functional group fixes how a whole homologous series reacts, from burning and oxidation to the uses of ethanol, ethanoic acid and soap.',
      hub: { name: 'Carbon: four covalent bonds', fig: figHub(), f: ['C: 2, 4', 'catenation + tetravalency'] },
      nodes: [
        { name: 'Covalent bonds', fig: figBonds(), key: 'a shared pair of electrons', note: 'Single, double and triple bonds.' },
        { name: 'Chains and rings', fig: figChains(), key: 'straight, branched, ring', note: 'Butane and isobutane are isomers.' },
        { name: 'Saturated and unsaturated', fig: figUnsat(), key: 'C-C only, or C=C and C≡C', note: 'Unsaturated compounds are more reactive.' },
        { name: 'Functional groups', fig: figFunc(), key: '-OH, -CHO, C=O, -COOH, -Cl', note: 'They decide the chemical properties.' },
        { name: 'Homologous series', fig: figHomol(), key: '+ CH₂, + 14 u', note: 'Physical properties change gradually.' },
        { name: 'Four reaction types', fig: figFlame(), key: 'combustion, oxidation, addition, substitution', note: 'Flame colour shows saturation.' },
        { name: 'Ethanol and ethanoic acid', fig: figEster(), key: 'acid + alcohol → ester + water', note: 'Ester + NaOH: saponification.' },
        { name: 'Soaps and detergents', fig: figMicelle(), key: 'micelle: tails in, heads out', note: 'Detergents work in hard water.' }
      ],
      links: [[0, 1, 'carbon bonding with carbon gives'], [1, 2, 'chains may be'], [2, 5, 'unsaturated compounds take part in addition, one of the'], [3, 4, 'one group, many chain lengths: a'], [3, 6, '-OH and -COOH are the groups of'], [6, 7, 'saponification links esters to']],
      flow: { title: 'How to name a carbon compound', steps: ['Count all the carbon atoms in the chain', 'Pick the stem: meth, eth, prop, but, pent, hex', 'Find the functional group', 'Add the prefix or suffix', 'Drop the final e before a vowel'] },
      numbers: [['14 u', 'mass of CH₂, the step between homologues'], ['443 K', 'ethanol with hot conc. H₂SO₄ gives ethene'], ['290 K', 'melting point of pure ethanoic acid'], ['5 to 8 percent', 'ethanoic acid in vinegar'], ['4', 'covalent bonds formed by every carbon atom']],
      connect: { before: ['Chapter 1: oxidation and combustion', 'Chapter 2: acids and carbonates', 'Chapter 3: ionic bonding'], after: ['Class 11 Chemistry: hydrocarbons and organic chemistry'] }
    }
  };
})();
