/* Chemistry Studio (TN Class 12), Unit 3 p-Block Elements II: tips and tricks page (drawn by renderTips in tnchemistry12_core.js). */
(function () {
  var F = window.TC12_FIG, C = F.C;
  function n(v) { return Math.round(v * 10) / 10; }
  function T(x, y, t, o) { return F.lab(x, y, t, o); }
  // a lone pair: two orange dots at distance d from (x, y) in direction ang (degrees; 0 = right, 90 = down)
  function lp(x, y, ang, d) {
    var a = ang * Math.PI / 180, cx = x + (d || 17) * Math.cos(a), cy = y + (d || 17) * Math.sin(a), px = -Math.sin(a) * 3.2, py = Math.cos(a) * 3.2;
    return F.dot(cx + px, cy + py, C.or, 2) + F.dot(cx - px, cy - py, C.or, 2);
  }
  function cell(x, y, w, h, t, o) { o = o || {}; return F.rect(x, y, w, h, { fill: o.fill || C.f1, c: o.c || C.f3, w: 1, r: 4 }) + T(x + w / 2, y + h / 2 + 0.5, t, { s: o.s || 11, b: o.b, c: o.tc || C.navy }); }
  function tube(x, top, bot, fill, from) {   // a test tube centred at x; liquid or gas (fill) from y = from to the bottom
    var r = 10, s = '';
    if (fill) s += '<path d="M' + (x - r) + ' ' + from + ' L' + (x - r) + ' ' + (bot - r) + ' A' + r + ' ' + r + ' 0 0 0 ' + (x + r) + ' ' + (bot - r) + ' L' + (x + r) + ' ' + from + ' Z" fill="' + fill + '" stroke="none"/>';
    return s + F.path('M' + (x - r - 2) + ' ' + top + ' L' + (x - r) + ' ' + (top + 2) + ' L' + (x - r) + ' ' + (bot - r) + ' A' + r + ' ' + r + ' 0 0 0 ' + (x + r) + ' ' + (bot - r) + ' L' + (x + r) + ' ' + (top + 2) + ' L' + (x + r + 2) + ' ' + top, { c: C.navy, w: 1.6 });
  }

  // about: groups 15 to 18; the first member of each is the odd one out
  var groups = (function () {
    var G = ['15', '16', '17', '18'], R = [['N', 'O', 'F', 'Ne'], ['P', 'S', 'Cl', 'Ar'], ['As', 'Se', 'Br', 'Kr'], ['Sb', 'Te', 'I', 'Xe'], ['Bi', 'Po', 'At', 'Rn']], s = '', i, j;
    for (j = 0; j < 4; j++) s += T(29 + j * 34, 9, G[j], { s: 10.5, b: 1, c: C.mut });
    for (i = 0; i < 5; i++) for (j = 0; j < 4; j++) s += cell(13 + j * 34, 17 + i * 19, 32, 17, R[i][j], { fill: i === 0 ? C.or2 : j === 3 ? '#f4f0ff' : C.f1, c: i === 0 ? C.or : C.f3, tc: i === 0 ? C.or : C.navy, b: 1, s: 11 });
    s += T(80, 121, 'top row: small, no d orbitals', { s: 10, c: C.or, b: 1 });
    return F.svg(160, 128, s, 'groups 15 to 18 of the periodic table; nitrogen, oxygen, fluorine and neon head the groups and behave differently from the rest');
  })();

  // example: XeF4 by VSEPR
  var xef4 = (function () {
    var X = [80, 58], P = [[34, 62], [128, 54], [104, 38], [56, 78]], s = '';
    s += F.poly([P[0], P[2], P[1], P[3]], { fill: C.f1, c: C.f3, w: 1, dash: 1 });
    P.forEach(function (p) { s += F.bond(X[0], X[1], p[0], p[1], 1, { g1: 11, g2: 7 }); });
    s += F.atom(X[0], X[1], 'Xe', { s: 13, r: 11 });
    P.forEach(function (p) { s += F.atom(p[0], p[1], 'F', { s: 12, r: 7 }); });
    s += lp(X[0], X[1], -90, 27) + lp(X[0], X[1], 90, 27);
    s += T(80, 108, '4 bond pairs + 2 lone pairs', { s: 10.5, c: C.navy }) + T(80, 122, 'sp³d², square planar', { s: 11, b: 1, c: C.or });
    return F.svg(160, 128, s, 'xenon tetrafluoride: four fluorine atoms in a square around xenon, with one lone pair above and one below the plane');
  })();

  // tip 1: H3PO3, the two P-OH groups circled
  var h3po3 = (function () {
    var P = [64, 58], s = '';
    s += F.bond(P[0], P[1], 64, 22, 2, { g1: 8, g2: 8 }) + F.bond(P[0], P[1], 42, 58, 1, { g1: 8, g2: 1 }) + F.bond(P[0], P[1], 86, 58, 1, { g1: 8, g2: 1 }) + F.bond(P[0], P[1], 64, 90, 1, { g1: 8, g2: 7 });
    s += F.atom(P[0], P[1], 'P') + F.atom(64, 16, 'O', { s: 12 }) + T(42, 58.5, 'HO', { s: 12, b: 1, a: 'end', c: C.or }) + T(86, 58.5, 'OH', { s: 12, b: 1, a: 'start', c: C.or }) + T(64, 98, 'H', { s: 12, b: 1, c: C.navy });
    s += '<ellipse cx="31" cy="58" rx="16" ry="11" fill="none" stroke="' + C.or + '" stroke-width="1.4" stroke-dasharray="3 2"/><ellipse cx="97" cy="58" rx="16" ry="11" fill="none" stroke="' + C.or + '" stroke-width="1.4" stroke-dasharray="3 2"/>';
    s += T(116, 30, 'acidic', { s: 10.5, b: 1, c: C.or, a: 'start' }) + F.line(122, 36, 108, 49, { c: C.or, w: 1 });
    s += T(76, 98, 'P–H: not acidic', { s: 10, a: 'start', c: C.mut });
    s += T(64, 116, 'H₃PO₃: 2 OH, dibasic', { s: 10.5, b: 1, c: C.navy });
    return F.svg(160, 122, s, 'phosphorous acid: two P–OH groups circled as the acidic ones, and one P–H bond that is not acidic');
  })();

  // tip 2: electron pairs decide the hybridisation
  var pairs = (function () {
    var rows = [['pairs', ['4', '5', '6', '7']], ['lone p.', ['3', '2', '1', '0']], ['hybrid', ['sp³', 'sp³d', 'sp³d²', 'sp³d³']], ['type', ['AX', 'AX₃', 'AX₅', 'AX₇']]], s = '', i, j;
    rows.forEach(function (r, i) {
      var y = 8 + i * 24;
      s += T(2, y + 10, r[0], { s: 10, a: 'start', c: C.mut, b: 1 });
      for (j = 0; j < 4; j++) s += cell(42 + j * 31, y, 30, 20, r[1][j], { s: i === 2 ? 10 : 11, b: i !== 2, fill: i === 1 ? C.or2 : C.f1, c: i === 1 ? C.or : C.f3, tc: i === 1 ? C.or : C.navy });
    });
    s += T(86, 112, 'interhalogens, central atom 7 e⁻', { s: 10, c: C.mut });
    return F.svg(170, 118, s, 'table: 4, 5, 6 and 7 electron pairs give sp3, sp3d, sp3d2 and sp3d3 hybridisation, as in AX, AX3, AX5 and AX7 interhalogens with 3, 2, 1 and 0 lone pairs');
  })();

  // tip 3: how far nitric acid is reduced
  var ladder = (function () {
    var R = [['+5', 'HNO₃', 'the acid', 12], ['+4', 'NO₂', 'conc.', 36], ['+2', 'NO', 'dilute', 60], ['+1', 'N₂O', 'dil., Zn, Mg', 84], ['−3', 'NH₄⁺', 'very dil., Mg', 112]], s = '';
    s += F.line(32, 12, 32, 112, { c: C.f3, w: 2 });
    R.forEach(function (r, i) {
      s += F.circ(32, r[3], 10, { fill: i ? C.or2 : C.f1, c: i ? C.or : C.navy, w: 1.2 }) + T(32, r[3] + 0.5, r[0], { s: 10, b: 1, c: i ? C.or : C.navy });
      s += T(48, r[3], r[1], { s: 11.5, b: 1, a: 'start', c: C.navy }) + T(88, r[3], r[2], { s: 10, a: 'start', c: C.mut });
    });
    s += F.arrow(8, 30, 8, 112, { c: C.or, h: 5, w: 1.4 });
    return F.svg(160, 122, s, 'oxidation state of nitrogen in the products of nitric acid with metals: plus 4 with concentrated acid, plus 2 dilute, plus 1 dilute with zinc or magnesium, minus 3 very dilute');
  })();

  // tip 4: electron bookkeeping for Cu with dilute HNO3
  var books = (function () {
    var s = '';
    s += F.rect(4, 8, 152, 26, { fill: C.f1, c: C.f3, w: 1, r: 6 }) + T(10, 21, 'Cu: 0 → +2', { s: 11, b: 1, a: 'start', c: C.navy }) + T(150, 21, 'loses 2e⁻ × 3', { s: 10.5, a: 'end', c: C.navy });
    s += F.rect(4, 40, 152, 26, { fill: C.or2, c: C.or, w: 1, r: 6 }) + T(10, 53, 'N: +5 → +2', { s: 11, b: 1, a: 'start', c: C.or }) + T(150, 53, 'gains 3e⁻ × 2', { s: 10.5, a: 'end', c: C.or });
    s += T(80, 82, '6 e⁻ lost = 6 e⁻ gained', { s: 11, b: 1, c: C.ink });
    s += T(80, 100, '3Cu + 8HNO₃ →', { s: 10.5, c: C.navy }) + T(80, 114, '3Cu(NO₃)₂ + 2NO + 4H₂O', { s: 10.5, c: C.navy });
    return F.svg(160, 122, s, 'balancing copper with dilute nitric acid: copper loses 2 electrons three times, nitrogen gains 3 electrons twice, 6 electrons each way');
  })();

  // tip 5: how far HX pushes the sulphur of conc. H2SO4 down
  var hxs = (function () {
    var s = '';
    s += F.line(26, 16, 26, 100, { c: C.f3, w: 2 });
    [['+6', 'H₂SO₄', 16], ['+4', 'SO₂', 44], ['−2', 'H₂S', 100]].forEach(function (r, i) {
      s += F.circ(26, r[2], 10, { fill: i ? C.or2 : C.f1, c: i ? C.or : C.navy, w: 1.2 }) + T(26, r[2] + 0.5, r[0], { s: 10, b: 1, c: i ? C.or : C.navy }) + T(42, r[2], r[1], { s: 11.5, b: 1, a: 'start', c: C.navy });
    });
    s += F.arrow(104, 22, 104, 40, { c: C.or, h: 5, w: 1.5 }) + T(110, 31, 'HBr', { s: 10.5, b: 1, a: 'start', c: C.or });
    s += F.arrow(134, 22, 134, 96, { c: C.vio, h: 5, w: 1.5 }) + T(140, 62, 'HI', { s: 10.5, b: 1, a: 'start', c: C.vio });
    s += T(80, 120, 'HCl: no change', { s: 10.5, b: 1, c: C.mut });
    return F.svg(160, 126, s, 'concentrated sulphuric acid with the hydrogen halides: HBr reduces sulphur from plus 6 to plus 4, HI all the way to minus 2, HCl not at all');
  })();

  // tip 6: chlorine oxoacids, acid strength one way, oxidising power the other
  var cloxo = (function () {
    var N = ['HOCl', 'HClO₂', 'HClO₃', 'HClO₄'], O = ['+1', '+3', '+5', '+7'], s = '', i, x;
    s += F.arrow(12, 22, 150, 22, { c: C.ok, h: 6, w: 1.6 }) + T(80, 10, 'acid strength rises', { s: 10.5, b: 1, c: C.ok });
    for (i = 0; i < 4; i++) {
      x = 22 + i * 39;
      s += T(x, 46, N[i], { s: 11, b: 1, c: C.navy }) + F.circ(x, 66, 9, { fill: C.f1, c: C.f3, w: 1 }) + T(x, 66.5, O[i], { s: 10, b: 1, c: C.navy });
    }
    s += F.arrow(150, 88, 12, 88, { c: C.or, h: 6, w: 1.6 }) + T(80, 102, 'oxidising power rises', { s: 10.5, b: 1, c: C.or });
    return F.svg(160, 110, s, 'the four oxoacids of chlorine with oxidation states plus 1 to plus 7: acid strength rises towards perchloric acid, oxidising power rises towards hypochlorous acid');
  })();

  // tip 7: three gas tests in test tubes
  var tests = (function () {
    var s = '', g = F.uid();
    s += '<defs>' + F.lin(g, [[0, '#f08a24'], [0.45, '#f08a24'], [0.55, '#2e9d57'], [1, '#2e9d57']], 0, 1) + '</defs>';
    s += tube(24, 14, 84, 'url(#' + g + ')', 40);
    s += tube(76, 14, 84, null) + '<g fill="#ffffff" stroke="#9aa6bf" stroke-width="1"><circle cx="70" cy="34" r="6"/><circle cx="80" cy="26" r="7"/><circle cx="76" cy="44" r="6"/><circle cx="72" cy="14" r="6"/><circle cx="84" cy="12" r="5"/></g>';
    s += tube(134, 14, 84, 'rgba(160,82,45,0.55)', 14) + '<g fill="rgba(160,82,45,0.5)"><circle cx="128" cy="10" r="5"/><circle cx="139" cy="7" r="5"/></g>';
    s += T(24, 98, 'SO₂', { s: 11, b: 1, c: C.navy }) + T(24, 111, 'green', { s: 10, c: C.ok, b: 1 });
    s += T(76, 98, 'NH₃ + HCl', { s: 11, b: 1, c: C.navy }) + T(76, 111, 'white fumes', { s: 10, c: C.mut, b: 1 });
    s += T(134, 98, 'NO + air', { s: 11, b: 1, c: C.navy }) + T(134, 111, 'brown', { s: 10, c: '#a0522d', b: 1 });
    return F.svg(160, 118, s, 'three gas tests: sulphur dioxide turns acidified dichromate from orange to green; ammonia gives white fumes with hydrogen chloride; nitric oxide turns brown in air');
  })();

  // types strip: four shapes
  var lin = (function () {
    var s = F.bond(55, 50, 55, 12, 1, { g1: 11, g2: 8 }) + F.bond(55, 50, 55, 88, 1, { g1: 11, g2: 8 }) + F.atom(55, 50, 'Xe', { s: 12, r: 10 }) + F.atom(55, 12, 'F') + F.atom(55, 88, 'F');
    s += lp(55, 50, 0, 20) + lp(55, 50, 140, 20) + lp(55, 50, 220, 20);
    return F.svg(110, 100, s, 'XeF2: linear, three lone pairs');
  })();
  var tsh = (function () {
    var s = F.bond(46, 50, 46, 12, 1, { g1: 10, g2: 8 }) + F.bond(46, 50, 46, 88, 1, { g1: 10, g2: 8 }) + F.bond(46, 50, 94, 50, 1, { g1: 10, g2: 8 });
    s += F.atom(46, 50, 'Cl', { s: 12, r: 10 }) + F.atom(46, 12, 'F') + F.atom(46, 88, 'F') + F.atom(94, 50, 'F') + lp(46, 50, 150, 21) + lp(46, 50, 210, 21);
    return F.svg(110, 100, s, 'ClF3: T-shaped, two lone pairs');
  })();
  var sqp = (function () {
    var B = [55, 52], P = [[16, 58], [96, 52], [76, 40], [36, 70]], s = '';
    s += F.poly([P[0], P[2], P[1], P[3]], { fill: C.f1, c: C.f3, w: 1, dash: 1 });
    P.forEach(function (p) { s += F.bond(B[0], B[1], p[0], p[1], 1, { g1: 10, g2: 6 }); });
    s += F.bond(B[0], B[1], 55, 12, 1, { g1: 10, g2: 8 }) + F.atom(B[0], B[1], 'Br', { s: 12, r: 10 }) + F.atom(55, 12, 'F');
    P.forEach(function (p) { s += F.atom(p[0], p[1], 'F', { s: 11, r: 6 }); });
    s += lp(B[0], B[1], 90, 30);
    return F.svg(110, 100, s, 'BrF5: square pyramidal, one lone pair below the base');
  })();
  var pbp = (function () {
    var I = [55, 50], s = '', k, P = [];
    s += '<ellipse cx="55" cy="50" rx="46" ry="16" fill="' + C.f1 + '" stroke="' + C.f3 + '" stroke-width="1" stroke-dasharray="4 3"/>';
    for (k = 0; k < 5; k++) { var a = k * 72 * Math.PI / 180; P.push([55 + 46 * Math.cos(a), 50 + 16 * Math.sin(a)]); }
    P.forEach(function (p) { s += F.bond(I[0], I[1], p[0], p[1], 1, { g1: 7, g2: 6 }); });
    s += F.bond(I[0], I[1], 55, 10, 1, { g1: 9, g2: 8 }) + F.bond(I[0], I[1], 55, 90, 1, { g1: 9, g2: 8 });
    s += F.atom(I[0], I[1], 'I', { s: 13, r: 8 }) + F.atom(55, 10, 'F') + F.atom(55, 90, 'F');
    P.forEach(function (p) { s += F.atom(p[0], p[1], 'F', { s: 10.5, r: 5.5 }); });
    return F.svg(110, 100, s, 'IF7: pentagonal bipyramidal, five fluorines round the middle and one above and below');
  })();

  window.TC12_TIPS = {
    id: 'u3',
    title: 'p-Block Elements II',
    tagline: 'Balance it, give the conditions, draw the shape',
    about: { text: 'Unit 3 finishes the p-block: group 15 (nitrogen, phosphorus), group 16 (oxygen, sulphur), group 17 (the halogens) and group 18 (the noble gases). Marks come from three things: <b>balanced reactions with conditions</b>, <b>industrial processes</b> told step by step, and <b>shapes</b> drawn with lone pairs and hybridisation. The first member of each group (N, O, F) behaves differently from the rest.', fig: groups },
    example: { text: 'Shape of XeF₄: Xe has 8 valence electrons and 4 go into the four Xe–F bonds, so $(8 - 4) \\div 2 = 2$ lone pairs. 4 bond pairs + 2 lone pairs = 6 pairs: sp³d², an octahedral arrangement. The two lone pairs sit opposite each other, above and below, so the atoms form a <b>square planar</b> molecule.', fig: xef4 },
    remember: ['Basicity of a phosphorus oxoacid = number of P–OH groups', 'Lone pairs on the central atom of a fluoride = (valence electrons − bonds) ÷ 2', 'Weaker H–X bond: stronger acid and stronger reducing agent', 'More oxygen on the halogen: stronger acid, weaker oxidising agent'],
    tips: [
      { icon: 'search', col: 'or', title: 'Count OH, not H', fig: h3po3,
        how: 'Only a hydrogen joined to oxygen can leave as H⁺. Draw the acid: P is tetrahedral with one P=O. The number of P–OH groups is the basicity, and any P–H bond makes the acid a reducing agent.',
        ex: ['H₃PO₃: one P=O, two P–OH, one P–H: <b>dibasic</b>; it forms NaH₂PO₃ and Na₂HPO₃ only', 'H₃PO₂: one P–OH, two P–H: <b>monobasic</b> and the strongest reducer', '0.5 mol H₃PO₃ needs 0.5 × 2 = 1 mol NaOH'] },
      { icon: 'atom', col: 'vio', title: 'Shapes by subtraction', fig: pairs,
        how: 'For a halogen or xenon fluoride, take the bonds away from the valence electrons of the central atom and halve: that is the number of lone pairs. Bond pairs + lone pairs give the hybridisation; the shape names only where the atoms are.',
        ex: ['BrF₅: (7 − 5) ÷ 2 = 1 lone pair; 6 pairs: sp³d², square pyramidal', 'ClF₃: (7 − 3) ÷ 2 = 2 lone pairs; 5 pairs: sp³d, T-shaped', 'XeF₂: (8 − 2) ÷ 2 = 3 lone pairs; 5 pairs: sp³d, linear'] },
      { icon: 'flask', col: 'navy', title: 'Nitric acid: more dilute, deeper reduction', fig: ladder,
        how: 'Nitric acid gives no hydrogen with metals (at most a trace with Mg or Mn and very dilute acid): it oxidises it. Concentrated acid takes nitrogen only to +4; the more dilute the acid and the more active the metal, the further nitrogen is pulled down the ladder.',
        ex: ['Cu + conc. HNO₃: N +5 → +4, brown NO₂', 'Cu + dilute HNO₃: N +5 → +2, colourless NO', 'Zn + dilute: N₂O (+1); Mg + very dilute: NH₄NO₃ (−3)'] },
      { icon: 'scale', col: 'teal', title: 'Balance by counting electrons', fig: books,
        how: 'Find the electrons lost and gained from the change in oxidation number and make them equal. Then add the atoms that are not reduced (the nitrate in the salt), and finish with H and O.',
        ex: ['Cu loses 2e⁻ and N gains 3e⁻: take 3Cu and 2NO (6e⁻ each way)', '3Cu(NO₃)₂ needs 6 N more: 6 + 2 = 8HNO₃', '8 H give 4H₂O. Check O: 24 = 18 + 2 + 4'] },
      { icon: 'bolt', col: 'amber', title: 'Weaker H–X bond, stronger reducer', fig: hxs,
        how: 'Down group 17 the H–X bond gets weaker (HF 565 to HI 299 kJ mol⁻¹), so acid strength and reducing power rise from HF to HI. Hot conc. H₂SO₄ shows it: the further HX pushes sulphur down, the stronger the reducer.',
        ex: ['HCl does not reduce conc. H₂SO₄: S stays +6', '2HBr + H₂SO₄ → Br₂ + SO₂ + 2H₂O: S to +4', '8HI + H₂SO₄ → 4I₂ + H₂S + 4H₂O: S right down to −2'] },
      { icon: 'layers', col: 'ok', title: 'Oxoacids: more oxygen, stronger acid', fig: cloxo,
        how: 'For one halogen, each extra O pulls electron density away from O–H and spreads the charge of the anion, so acid strength rises with the oxidation state. The least stable anion gives up oxygen most easily, so oxidising power runs the other way.',
        ex: ['Acid strength: HOCl &lt; HClO₂ &lt; HClO₃ &lt; HClO₄', 'Oxidising power: HOCl &gt; HClO₂ &gt; HClO₃ &gt; HClO₄', 'Same oxidation state, down the group: HOCl &gt; HOBr &gt; HOI in acid strength'] },
      { icon: 'eye', col: 'or', title: 'One sure test for each gas', fig: tests,
        how: '“How will you show” questions want one test with an equation: what you add and what you see. Learn one test per gas and its colour change.',
        ex: ['SO₂: acidified K₂Cr₂O₇ turns from orange to green (Cr³⁺)', 'NH₃: dense white fumes with HCl (NH₃ + HCl → NH₄Cl)', 'NO: colourless, turns brown in air (2NO + O₂ → 2NO₂)', 'Cl₂: frees brown iodine from KI (2KI + Cl₂ → 2KCl + I₂)'] }
    ],
    types: { title: 'Four shapes to draw from memory', items: [
      { name: 'Linear', note: 'XeF₂: 2 bonds, 3 lone pairs', fig: lin },
      { name: 'T-shaped', note: 'ClF₃, BrF₃: 3 bonds, 2 lone pairs', fig: tsh },
      { name: 'Square pyramidal', note: 'BrF₅, IF₅: 5 bonds, 1 lone pair', fig: sqp },
      { name: 'Pentagonal bipyramidal', note: 'IF₇: 7 bonds, no lone pair', fig: pbp }
    ] },
    checklist: ['Write the Haber, Ostwald and contact conditions from memory', 'Balance every equation: atoms on both sides, and charge for ions', 'Draw P₄, PCl₅, H₃PO₃, ClF₃, XeF₂ and XeF₄ with their lone pairs', 'Learn the orders: hydride basicity, HX acid strength, halogen oxidising power', 'Know which bleaching is temporary (SO₂) and which permanent (Cl₂)', 'Use ⇌ and give ΔH for the reversible industrial steps'],
    motto: 'Every compound the same way: make it, react it, <b>draw</b> it, use it'
  };
})();
