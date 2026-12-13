/* Chemistry Studio (Class 11), Chapter 4 Chemical Bonding and Molecular Structure: Quick sheet, Tips and tricks and Infographic
   (drawn by static/js/studio_extras.js with the figure kit static/js/studio_figs.js; shapes in tools/studio_extras/check.js).
   Scope: the rationalised NCERT chapter and CBSE 2025-26 Unit 4, as on the lesson page static/js/chemistry11_ch4.js.
   Data (NCERT values, as on the lesson page): H-H 74 pm and 435.8 kJ mol⁻¹; O₂ 498 and N₂ 946 kJ mol⁻¹; O-O 148, O=O 121 and ozone 128 pm;
   PCl₅ axial 240 pm, equatorial 202 pm; dipole moments in debye (1 D = 3.336 × 10⁻³⁰ C m); NaCl lattice enthalpy 788 kJ mol⁻¹.
   The Born-Haber diagram, the bond-length bars, the boiling-point bars and the H₂ energy curve are drawn to scale; the water molecule is drawn
   at its true 104.5° angle. MO diagrams show the valence (n = 2) levels only, in the NCERT order. */
(function () {
  var F = window.SX_FIG, C = F.C;
  function T(x, y, t, o) { return F.lab(x, y, t, Object.assign({ s: 11, c: C.navy, b: 1 }, o || {})); }
  function P(cx, cy, a, r) { var q = a * Math.PI / 180; return [cx + r * Math.cos(q), cy - r * Math.sin(q)]; }
  function op(s, v) { return s.replace(/^<([a-z]+) /, '<$1 opacity="' + v + '" '); }
  // a lobe of an orbital from (cx, cy) along screen angle a (degrees, 0 = +x, 90 = up), length L, half-width W
  function lobe(cx, cy, a, L, W, fill, c) {
    var q = -a * Math.PI / 180, cs = Math.cos(q), sn = Math.sin(q);
    function Q(x, y) { return (cx + x * cs - y * sn).toFixed(1) + ' ' + (cy + x * sn + y * cs).toFixed(1); }
    return F.path('M' + Q(0, 0) + ' C' + Q(L * 0.2, -W) + ' ' + Q(L, -W * 1.05) + ' ' + Q(L, 0) + ' C' + Q(L, W * 1.05) + ' ' + Q(L * 0.2, W) + ' ' + Q(0, 0) + ' Z', { fill: fill || C.f2, c: c || C.navy, w: 1.2 });
  }
  // a pair of dots (a lone pair) at distance d from (x, y) in direction a
  function pair(x, y, a, d, c) {
    var p = P(x, y, a, d || 11), q = (a + 90) * Math.PI / 180, dx = 2.6 * Math.cos(q), dy = -2.6 * Math.sin(q);
    return F.dot(p[0] + dx, p[1] + dy, c || C.ink, 1.5) + F.dot(p[0] - dx, p[1] - dy, c || C.ink, 1.5);
  }
  // a lone pair drawn as a small lobe with two dots
  function lp(cx, cy, a, L) { var p = P(cx, cy, a, L * 0.62); return lobe(cx, cy, a, L, L * 0.38, C.or2, C.or) + pair(p[0], p[1], a, 0, C.or); }
  // a crossed arrow for a bond dipole: tail (positive end) carries the cross, head points to the negative end
  function dip(x1, y1, x2, y2, c, w) {
    var a = Math.atan2(y2 - y1, x2 - x1), tx = x1 + (x2 - x1) * 0.22, ty = y1 + (y2 - y1) * 0.22, px = -Math.sin(a) * 3.5, py = Math.cos(a) * 3.5;
    return F.arrow(x1, y1, x2, y2, { c: c || C.or, w: w || 1.5, h: 5.5 }) + F.line(tx + px, ty + py, tx - px, ty - py, { c: c || C.or, w: w || 1.5 });
  }
  // a VSEPR sketch: central atom at (cx, cy), bonds lig = [[angle, 'p' plain | 'w' wedge | 'h' hash, length factor]], lone pairs lps = [angle, ...]
  function shape(cx, cy, R, lig, lps) {
    var s = '';
    (lps || []).forEach(function (a) { s += lp(cx, cy, a, R * 0.78); });
    lig.forEach(function (l) {
      var p = P(cx, cy, l[0], R * (l[2] || 1));
      s += F.bond(cx, cy, p[0], p[1], 1, { c: C.ink, wedge: l[1] === 'w', hash: l[1] === 'h', g1: 4, g2: 3 });
    });
    lig.forEach(function (l) { var p = P(cx, cy, l[0], R * (l[2] || 1)); s += F.circ(p[0], p[1], 3.6, { fill: l[1] === 'h' ? C.f1 : C.f2, c: C.navy, w: 1.1 }); });
    return s + F.circ(cx, cy, 4.6, { fill: C.or2, c: C.or, w: 1.3 });
  }
  var TBP = { a1: [90, 'p'], a2: [270, 'p'], e1: [180, 'p'], e2: [330, 'w', 0.85], e3: [30, 'h', 0.8] };
  var OCT = { a1: [90, 'p'], a2: [270, 'p'], e1: [180, 'p'], e2: [0, 'p'], e3: [220, 'w', 0.75], e4: [40, 'h', 0.7] };
  var TET = { a: [90, 'p'], b: [200, 'p'], c: [330, 'w', 0.85], d: [262, 'h', 0.75] };

  // ---- figures (each a function, so every place gets its own copy)
  function fKossel() {
    var s = T(22, 34, 'Na', { s: 13 }) + F.dot(36, 34, C.or, 2) + T(50, 34, '+', { s: 13, c: C.ink }) + T(78, 34, 'Cl', { s: 13 });
    s += F.dot(75, 23, C.ink, 1.8) + F.dot(81, 23, C.ink, 1.8) + F.dot(75, 45, C.ink, 1.8) + F.dot(81, 45, C.ink, 1.8) + F.dot(91, 31, C.ink, 1.8) + F.dot(91, 37, C.ink, 1.8) + F.dot(65, 34, C.ink, 1.8);
    s += F.arrow(100, 34, 122, 34, { c: C.or, w: 1.6, h: 6 }) + T(140, 34, 'Na⁺', { s: 13 });
    s += F.path('M166 20 L161 20 L161 48 L166 48', { c: C.ink, w: 1.3 }) + F.path('M200 20 L205 20 L205 48 L200 48', { c: C.ink, w: 1.3 }) + T(183, 34, 'Cl', { s: 13 });
    s += F.dot(180, 23, C.ink, 1.8) + F.dot(186, 23, C.ink, 1.8) + F.dot(180, 45, C.ink, 1.8) + F.dot(186, 45, C.ink, 1.8) + F.dot(196, 31, C.ink, 1.8) + F.dot(196, 37, C.ink, 1.8) + F.dot(170, 31, C.ink, 1.8) + F.dot(170, 37, C.or, 2);
    s += T(211, 19, '−', { s: 11 }) + T(112, 64, 'Na gives 1 e⁻ to Cl: both get an octet', { s: 8.5, b: 0, c: C.ink });
    return F.svg(224, 72, s, 'Lewis symbols: a sodium atom with one valence electron gives it to a chlorine atom with seven, forming Na plus and Cl minus, each with an octet');
  }
  function fFC() {
    var l = [52, 60], c = [100, 34], r = [148, 60], s = '';
    s += F.bond(l[0], l[1], c[0], c[1], 2, { c: C.ink, gap: 9 }) + F.bond(c[0], c[1], r[0], r[1], 1, { c: C.ink, gap: 9 });
    s += F.atom(l[0], l[1], 'O') + F.atom(c[0], c[1], 'O') + F.atom(r[0], r[1], 'O');
    s += pair(c[0], c[1], 90) + pair(l[0], l[1], 160) + pair(l[0], l[1], 250) + pair(r[0], r[1], 30) + pair(r[0], r[1], 290) + pair(r[0], r[1], 210);
    s += T(66, 76, '0', { s: 10, c: C.or }) + T(118, 24, '+1', { s: 10, c: C.or }) + T(128, 76, '−1', { s: 10, c: C.or });
    s += T(100, 8, 'centre: 6 − 2 − 3 = +1', { s: 8.5, b: 0, c: C.ink }) + T(52, 88, '6 − 4 − 2 = 0', { s: 8.5, b: 0, c: C.ink }) + T(150, 88, '6 − 6 − 1 = −1', { s: 8.5, b: 0, c: C.ink });
    return F.svg(200, 96, s, 'Lewis structure of ozone with formal charges: the double-bonded oxygen 0, the central oxygen plus 1, the single-bonded oxygen minus 1');
  }
  function fBornHaber() {
    var Y = function (E) { return 18 + (725 - E) * 0.105; }, s = '';
    [[725.4, 'Na⁺(g) + Cl(g) + e⁻'], [376.8, 'Na⁺(g) + Cl⁻(g)'], [229.4, 'Na(g) + Cl(g)'], [108.4, 'Na(g) + ½Cl₂(g)'], [0, 'Na(s) + ½Cl₂(g)'], [-411.2, 'NaCl(s)']].forEach(function (L) {
      s += F.line(12, Y(L[0]), 128, Y(L[0]), { c: C.mut, w: 0.9, dash: 1 }) + T(132, Y(L[0]), L[1], { s: 8, b: 0, c: C.ink, a: 'start' });
    });
    function st(x, e1, e2, t, c) { var y1 = Y(e1), y2 = Y(e2); return F.arrow(x, y1, x, y2, { c: c || C.navy, w: 1.5, h: 5 }) + T(x + 3, (y1 + y2) / 2, t, { s: 8, c: c || C.navy, a: 'start' }); }
    s += st(20, 0, 108.4, '+108.4') + st(48, 108.4, 229.4, '+121') + st(76, 229.4, 725.4, '+496') + st(102, 725.4, 376.8, '−348.6');
    s += st(36, 0, -411.2, '−411.2', C.ok) + F.arrow(120, Y(-411.2), 120, Y(376.8), { c: C.or, w: 2, h: 6 }) + T(117, 104, 'lattice 788', { s: 8, c: C.or, a: 'end' });
    return F.svg(224, 146, s, 'Born-Haber cycle for sodium chloride drawn to scale in kJ per mol: sublimation 108.4, half bond enthalpy 121, ionisation 496, electron gain minus 348.6, formation minus 411.2, so the lattice enthalpy is 788');
  }
  function fBondLen() {
    var d = [[148, 'order 1', 1], [128, 'order 1.5', 1.5], [121, 'order 2', 2]], s = '';
    d.forEach(function (e, i) {
      var y = 20 + i * 26, x0 = 56, x1 = x0 + e[0] * 0.75;
      if (e[2] === 1) s += F.line(x0, y, x1, y, { c: C.ink, w: 1.6 });
      else if (e[2] === 2) s += F.bond(x0, y, x1, y, 2, { c: C.ink });
      else s += F.line(x0, y - 2.4, x1, y - 2.4, { c: C.ink, w: 1.5 }) + F.line(x0, y + 2.4, x1, y + 2.4, { c: C.ink, w: 1.3, dash: 1 });
      s += F.circ(x0, y, 6.5, { fill: C.f2, c: C.navy, w: 1.2 }) + F.circ(x1, y, 6.5, { fill: C.f2, c: C.navy, w: 1.2 }) + T(x0, y + 0.5, 'O', { s: 7.5 }) + T(x1, y + 0.5, 'O', { s: 7.5 });
      s += T(4, y, e[1], { s: 8.5, b: 0, c: C.ink, a: 'start' }) + T(x1 + 12, y, e[0] + ' pm', { s: 9, c: i === 1 ? C.or : C.navy, a: 'start' });
    });
    s += T(107, 92, 'O-O, ozone, O=O: higher order, shorter bond', { s: 8.5, b: 0, c: C.mut });
    return F.svg(214, 100, s, 'oxygen to oxygen bond lengths drawn to scale: single bond 148 pm, ozone 128 pm with bond order 1.5, double bond 121 pm');
  }
  function fCO3() {
    var c = [100, 50], s = '', o = [P(100, 50, 90, 32), P(100, 50, 210, 32), P(100, 50, 330, 32)];
    o.forEach(function (p) {
      var dx = p[0] - c[0], dy = p[1] - c[1], L = Math.sqrt(dx * dx + dy * dy), ux = dx / L, uy = dy / L, nx = -uy * 3, ny = ux * 3, a = 8, b = L - 8;
      s += F.line(c[0] + ux * a - nx * 0.4, c[1] + uy * a - ny * 0.4, c[0] + ux * b - nx * 0.4, c[1] + uy * b - ny * 0.4, { c: C.ink, w: 1.5 }) +
        F.line(c[0] + ux * a + nx, c[1] + uy * a + ny, c[0] + ux * b + nx, c[1] + uy * b + ny, { c: C.ink, w: 1.3, dash: 1 });
    });
    s += F.atom(c[0], c[1], 'C') + o.map(function (p) { return F.atom(p[0], p[1], 'O'); }).join('');
    s += F.path('M62 12 L56 12 L56 80 L62 80', { c: C.ink, w: 1.3 }) + F.path('M138 12 L144 12 L144 80 L138 80', { c: C.ink, w: 1.3 }) + T(156, 12, '2−', { s: 10 });
    s += T(100, 94, 'each C-O bond: order 4/3, all equal', { s: 8.5, b: 0, c: C.or });
    return F.svg(200, 102, s, 'resonance hybrid of the carbonate ion: three equal carbon to oxygen bonds, each one full bond plus one third of a bond, overall charge 2 minus');
  }
  function fDipole() {
    var o = [60, 38], h1 = P(60, 38, 270 - 52.25, 30), h2 = P(60, 38, 270 + 52.25, 30), s = '';
    s += lp(60, 38, 125, 15) + lp(60, 38, 55, 15);
    s += F.bond(o[0], o[1], h1[0], h1[1], 1, { c: C.ink, gap: 8, g2: 6 }) + F.bond(o[0], o[1], h2[0], h2[1], 1, { c: C.ink, gap: 8, g2: 6 });
    s += F.atom(o[0], o[1], 'O') + F.atom(h1[0], h1[1], 'H', { s: 11, r: 6 }) + F.atom(h2[0], h2[1], 'H', { s: 11, r: 6 });
    s += dip(h1[0] - 9, h1[1] - 1, o[0] - 13, o[1] + 5) + dip(h2[0] + 9, h2[1] - 1, o[0] + 13, o[1] + 5);
    s += dip(60, 92, 60, 62, C.ok, 2) + T(16, 12, 'H₂O', { s: 10 }) + T(98, 96, 'μ = 1.85 D', { s: 9, c: C.ok });
    s += F.bond(146, 46, 176, 46, 2, { c: C.ink, gap: 8 }) + F.bond(176, 46, 206, 46, 2, { c: C.ink, gap: 8 });
    s += F.atom(146, 46, 'O') + F.atom(176, 46, 'C') + F.atom(206, 46, 'O');
    s += dip(170, 30, 150, 30) + dip(182, 30, 202, 30) + T(176, 14, 'CO₂', { s: 10 }) + T(176, 66, 'μ = 0', { s: 9, c: C.ok });
    return F.svg(220, 104, s, 'dipole moments: in bent water at 104.5 degrees the two O to H bond dipoles add to give 1.85 D; in linear carbon dioxide the two bond dipoles cancel, so mu is zero');
  }
  function fNH3NF3() {
    var s = '';
    function mol(cx, X, bondUp) {
      var t = '', cy = 54, ps = [[225, 26], [315, 26], [262, 19]];
      t += lp(cx, cy, 90, 18);
      ps.forEach(function (q, i) { var p = P(cx, cy, q[0], q[1]); t += F.bond(cx, cy, p[0], p[1], 1, { c: C.ink, wedge: i === 2, g1: 7, g2: 6 }); });
      t += F.atom(cx, cy, 'N');
      ps.forEach(function (q) { var p = P(cx, cy, q[0], q[1]); t += F.atom(p[0], p[1], X, { s: 10, r: 6 }); });
      t += F.arrow(cx + 38, 72, cx + 38, 40, { c: C.ok, w: 2, h: 6 }) + (bondUp ? F.arrow(cx + 48, 72, cx + 48, 40, { c: C.or, w: 2, h: 6 }) : F.arrow(cx + 48, 40, cx + 48, 72, { c: C.or, w: 2, h: 6 }));
      return t;
    }
    s += mol(48, 'H', true) + mol(148, 'F', false);
    s += T(62, 92, 'NH₃: add, 1.47 D', { s: 9 }) + T(162, 92, 'NF₃: oppose, 0.23 D', { s: 9 });
    s += T(66, 107, 'lone pair', { s: 8.5, c: C.ok }) + T(150, 107, 'bond dipoles', { s: 8.5, c: C.or });
    return F.svg(220, 114, s, 'ammonia and nitrogen trifluoride: in NH3 the lone-pair moment and the N to H bond moments point the same way and add to 1.47 D; in NF3 the N to F bond moments oppose the lone pair, leaving 0.23 D');
  }
  function fVSEPR(big) {
    var d = [
      ['2: sp', [[180, 'p'], [0, 'p']], 'linear', '', '180°'],
      ['3: sp²', [[90, 'p'], [210, 'p'], [330, 'p']], 'trigonal', 'planar', '120°'],
      ['4: sp³', [TET.a, TET.b, TET.c, TET.d], 'tetrahedral', '', '109.5°'],
      ['5: sp³d', [TBP.a1, TBP.a2, TBP.e1, TBP.e2, TBP.e3], 'trigonal', 'bipyramidal', '120°, 90°'],
      ['6: sp³d²', [OCT.a1, OCT.a2, OCT.e1, OCT.e2, OCT.e3, OCT.e4], 'octahedral', '', '90°']], s = '';
    d.forEach(function (g, i) {
      var x = 24 + i * 48;
      s += T(x, 8, g[0], { s: 8.5, c: C.or }) + shape(x, 34, 16, g[1]) + T(x, 62, g[2], { s: 7.5, b: 0, c: C.navy }) + (g[3] ? T(x, 72, g[3], { s: 7.5, b: 0, c: C.navy }) : '') + T(x, 83, g[4], { s: 7.5, c: C.ink });
    });
    var label = 'VSEPR shapes for 2 to 6 electron pairs with their hybridisation: linear 180 degrees sp, trigonal planar 120 sp2, tetrahedral 109.5 sp3, trigonal bipyramidal 120 and 90 sp3d, octahedral 90 sp3d2';
    return big ? F.svg(288, 108, '<g transform="scale(1.2)">' + s + '</g>', label) : F.svg(240, 90, s, label);
  }
  function fLonePair() {
    var d = [['CH₄', '109.5°', []], ['NH₃', '107°', [90]], ['H₂O', '104.5°', [90, 262]]], s = '';
    d.forEach(function (m, i) {
      var cx = 40 + i * 70, cy = 38, lig = [TET.a, TET.b, TET.c, TET.d].filter(function (l) { return m[2].indexOf(l[0]) < 0; });
      var A = P(cx, cy, 200, 10), B = P(cx, cy, 330, 10);
      s += shape(cx, cy, 24, lig, m[2]) + F.path('M' + A[0].toFixed(1) + ' ' + A[1].toFixed(1) + ' A10 10 0 0 0 ' + B[0].toFixed(1) + ' ' + B[1].toFixed(1), { c: C.ok, w: 1.3 });
      s += T(cx, 74, m[0] + (i ? ', ' + i + ' lp' : ', 0 lp'), { s: 9 }) + T(cx, 87, m[1], { s: 9.5, c: C.ok });
    });
    return F.svg(220, 96, s, 'methane 109.5 degrees, ammonia 107 degrees with one lone pair, water 104.5 degrees with two lone pairs: each lone pair squeezes the bond angle');
  }
  function fShapesLP() {
    var d = [
      ['SF₄', [TBP.a1, TBP.a2, TBP.e2, TBP.e3], [180], 'see-saw', ''],
      ['ClF₃', [TBP.a1, TBP.a2, TBP.e1], [330, 30], 'T-shaped', ''],
      ['XeF₂', [TBP.a1, TBP.a2], [180, 330, 30], 'linear', '(JEE)'],
      ['BrF₅', [OCT.a1, OCT.e1, OCT.e2, OCT.e3, OCT.e4], [270], 'square', 'pyramidal'],
      ['XeF₄', [OCT.e1, OCT.e2, OCT.e3, OCT.e4], [90, 270], 'square', 'planar']], s = '';
    d.forEach(function (g, i) {
      var x = 24 + i * 46;
      s += shape(x, 28, 16, g[1], g[2]) + T(x, 54, g[0], { s: 9 }) + T(x, 65, g[3], { s: 7.5, b: 0, c: C.ink }) + (g[4] ? T(x, 75, g[4], { s: 7.5, b: 0, c: C.ink }) : '');
    });
    return F.svg(232, 82, s, 'shapes with lone pairs: SF4 see-saw, ClF3 T-shaped and XeF2 linear (JEE), with lone pairs in equatorial places of a trigonal bipyramid; BrF5 square pyramidal and XeF4 square planar from an octahedron');
  }
  function fPE() {
    var Dm = 435.8, re = 74, al = 0.0194, X = function (r) { return 30 + (r - 36) / 264 * 172; }, Y = function (E) { return 106 - (E + 540) * 96 / 700; };
    var s = F.line(30, Y(0), 202, Y(0), { c: C.mut, w: 0.9, dash: 1 }) + T(200, Y(0) - 8, 'E = 0: atoms far apart', { s: 8, b: 0, c: C.mut, a: 'end' });
    s += F.plot(function (r) { var e = 1 - Math.exp(-al * (r - re)); return Dm * e * e - Dm; }, { x: [36, 300], y: [-540, 160], bx: 30, by: 10, bw: 172, bh: 96, c: C.or });
    s += F.line(X(74), Y(-435.8), X(74), 106, { c: C.navy, w: 0.9, dash: 1 }) + F.dot(X(74), Y(-435.8), C.navy, 2.6) + T(X(74) + 4, 100, '74 pm, −435.8 kJ mol⁻¹', { s: 8, c: C.navy, a: 'start' }) + T(46, 16, 'repulsion', { s: 8, b: 0, c: C.or, a: 'start' });
    return F.axes({ w: 212, h: 128, ox: 30, oy: 106, x: 'distance between nuclei', y: 'energy', label: 'potential energy of two hydrogen atoms against distance: the energy falls to a minimum of minus 435.8 kJ per mol at 74 pm, the H to H bond, and rises steeply when the nuclei come closer', extra: s });
  }
  function fOverlap() {
    var s = T(55, 10, 'σ: head-on', { s: 9.5, c: C.navy }) + T(165, 10, 'π: sideways', { s: 9.5, c: C.or });
    s += op(F.circ(32, 36, 13, { fill: C.f2, c: C.navy, w: 1.2 }), 0.75) + op(F.circ(52, 36, 13, { fill: C.f2, c: C.navy, w: 1.2 }), 0.75) + T(76, 36, 's-s', { s: 8.5, b: 0, c: C.ink, a: 'start' });
    s += op(lobe(26, 76, 180, 15, 7), 0.75) + op(lobe(26, 76, 0, 15, 7), 0.75) + op(lobe(52, 76, 180, 15, 7), 0.75) + op(lobe(52, 76, 0, 15, 7), 0.75) + F.dot(26, 76, C.navy, 1.8) + F.dot(52, 76, C.navy, 1.8) + T(76, 76, 'p-p', { s: 8.5, b: 0, c: C.ink, a: 'start' });
    s += F.line(102, 14, 102, 96, { c: C.f3, w: 1 });
    s += op(F.ell(164, 38, 22, 7, C.or2, C.or), 0.8) + op(F.ell(164, 70, 22, 7, C.or2, C.or), 0.8);
    s += op(lobe(150, 54, 90, 20, 8), 0.8) + op(lobe(150, 54, 270, 20, 8), 0.8) + op(lobe(178, 54, 90, 20, 8), 0.8) + op(lobe(178, 54, 270, 20, 8), 0.8);
    s += F.line(132, 54, 196, 54, { c: C.mut, w: 0.9, dash: 1 }) + F.dot(150, 54, C.navy, 1.8) + F.dot(178, 54, C.navy, 1.8) + T(165, 92, 'above and below the axis', { s: 8, b: 0, c: C.ink });
    return F.svg(220, 100, s, 'sigma bonds form by head-on overlap along the internuclear axis, s with s or p with p; a pi bond forms by sideways overlap of two parallel p orbitals above and below the axis');
  }
  function fHybrid() {
    var d = [['sp, 180°', 'BeCl₂', [0, 180]], ['sp², 120°', 'BF₃', [90, 210, 330]], ['sp³, 109.5°', 'CH₄', [90, 205, 335]]], s = '';
    d.forEach(function (h, i) {
      var cx = 38 + i * 72, cy = 42;
      if (i === 2) s += lobe(cx, cy, 262, 17, 7, C.f1);
      h[2].forEach(function (a) { s += lobe(cx, cy, a, 24, 9, C.f2); });
      s += F.dot(cx, cy, C.or, 2.4) + T(cx, 78, h[0], { s: 9 }) + T(cx, 90, h[1], { s: 8.5, b: 0, c: C.mut });
    });
    return F.svg(220, 98, s, 'hybrid orbitals: two sp orbitals at 180 degrees as in BeCl2, three sp2 orbitals at 120 degrees as in BF3, four sp3 orbitals at 109.5 degrees as in CH4');
  }
  function fEthene() {
    var c1 = [86, 52], c2 = [134, 52], s = '', hs = [P(86, 52, 150, 26), P(86, 52, 210, 26), P(134, 52, 30, 26), P(134, 52, 330, 26)];
    s += op(F.ell(110, 34, 34, 8, C.or2, C.or), 0.75) + op(F.ell(110, 70, 34, 8, C.or2, C.or), 0.75);
    [c1, c2].forEach(function (c) { s += op(lobe(c[0], c[1], 90, 24, 7), 0.7) + op(lobe(c[0], c[1], 270, 24, 7), 0.7); });
    s += F.bond(c1[0], c1[1], c2[0], c2[1], 1, { c: C.ink, gap: 8 });
    hs.forEach(function (h, i) { var c = i < 2 ? c1 : c2; s += F.bond(c[0], c[1], h[0], h[1], 1, { c: C.ink, g1: 8, g2: 6 }) + F.atom(h[0], h[1], 'H', { s: 10, r: 6 }); });
    s += F.atom(c1[0], c1[1], 'C') + F.atom(c2[0], c2[1], 'C') + T(110, 34, 'π', { s: 10, c: C.or }) + T(110, 59, 'σ', { s: 10, c: C.navy });
    s += T(110, 96, 'C₂H₄: 5 σ bonds and 1 π bond', { s: 9, b: 0, c: C.ink });
    return F.svg(220, 104, s, 'ethene: each carbon is sp2 hybridised and forms three sigma bonds in a plane; the unhybridised p orbitals overlap sideways above and below to give one pi bond');
  }
  function fPCl5() {
    var p = [90, 62], s = '', L = [[90, 42, 'p'], [270, 42, 'p'], [180, 42 * 202 / 240, 'p'], [330, 30, 'w'], [30, 28, 'h']];
    L.forEach(function (l) { var q = P(p[0], p[1], l[0], l[1]); s += F.bond(p[0], p[1], q[0], q[1], 1, { c: C.ink, wedge: l[2] === 'w', hash: l[2] === 'h', g1: 7, g2: 8 }); });
    L.forEach(function (l) { var q = P(p[0], p[1], l[0], l[1]); s += F.atom(q[0], q[1], 'Cl', { s: 10, r: 8 }); });
    s += F.atom(p[0], p[1], 'P') + T(84, 40, '240 pm', { s: 8, c: C.or, a: 'end' }) + T(72, 54, '202 pm', { s: 8, c: C.navy });
    s += T(146, 22, 'axial', { s: 8.5, b: 0, c: C.or, a: 'start' }) + T(132, 88, 'equatorial', { s: 8.5, b: 0, c: C.navy, a: 'start' });
    s += T(100, 118, 'axial bonds longer: more repulsion', { s: 8.5, b: 0, c: C.ink });
    return F.svg(200, 124, s, 'PCl5 is trigonal bipyramidal, sp3d: the two axial P to Cl bonds are 240 pm, longer than the three equatorial bonds of 202 pm');
  }
  function fMO(k) {
    var O = k === 'O2', s = '';
    function eu(x, y) { return F.line(x, y + 5, x, y - 5, { c: C.or, w: 1.4 }) + F.line(x, y - 5, x - 3, y - 1, { c: C.or, w: 1.4 }); }
    function ed(x, y) { return F.line(x, y - 5, x, y + 5, { c: C.navy, w: 1.4 }) + F.line(x, y + 5, x + 3, y + 1, { c: C.navy, w: 1.4 }); }
    function lev(x1, x2, y, n) { var m = (x1 + x2) / 2; return F.line(x1, y, x2, y, { c: C.ink, w: 1.8 }) + (n === 2 ? eu(m - 3, y) + ed(m + 3, y) : n === 1 ? eu(m, y) : ''); }
    var p2 = O ? [2, 1, 1] : [1, 1, 1], at = O ? 'O' : 'N';
    s += lev(14, 30, 148, 2) + lev(10, 22, 84, p2[0]) + lev(25, 37, 84, p2[1]) + lev(40, 52, 84, p2[2]);
    s += lev(210, 226, 148, 2) + lev(188, 200, 84, p2[0]) + lev(203, 215, 84, p2[1]) + lev(218, 230, 84, p2[2]);
    s += T(22, 159, '2s', { s: 8, b: 0, c: C.mut }) + T(31, 95, '2p', { s: 8, b: 0, c: C.mut }) + T(218, 159, '2s', { s: 8, b: 0, c: C.mut }) + T(209, 95, '2p', { s: 8, b: 0, c: C.mut });
    s += T(31, 10, at, { s: 10 }) + T(120, 10, at + '₂', { s: 10, c: C.or }) + T(209, 10, at, { s: 10 });
    var y = O ? { s: 160, ss: 136, sp: 108, pp: 96, ps: 64, sps: 40 } : { s: 160, ss: 136, pp: 106, sp: 94, ps: 62, sps: 40 };
    var pi = O ? [2, 2] : [2, 2], pis = O ? [1, 1] : [0, 0];
    s += lev(108, 132, y.s, 2) + lev(108, 132, y.ss, 2) + lev(108, 132, y.sp, 2) + lev(108, 132, y.sps, 0);
    s += lev(92, 114, y.pp, pi[0]) + lev(126, 148, y.pp, pi[1]) + lev(92, 114, y.ps, pis[0]) + lev(126, 148, y.ps, pis[1]);
    [[y.s, 'σ2s'], [y.ss, 'σ*2s'], [y.sp, 'σ2p'], [y.pp, 'π2p'], [y.ps, 'π*2p'], [y.sps, 'σ*2p']].forEach(function (q) { s += T(153, q[0], q[1], { s: 8, c: q[1].indexOf('*') > 0 ? C.or : C.navy, a: 'start' }); });
    s += F.arrow(4, 170, 4, 26, { c: C.mut, w: 1.1, h: 5 }) + T(4, 18, 'E', { s: 8, b: 0, c: C.mut });
    s += T(120, 178, O ? 'bond order (8 − 4) ÷ 2 = 2, paramagnetic' : 'bond order (8 − 2) ÷ 2 = 3, diamagnetic', { s: 8.5, c: C.ok });
    var label = O ? 'molecular orbital diagram of O2, valence electrons only: sigma 2p lies below the pi 2p pair; the two pi star orbitals hold one electron each, so O2 is paramagnetic with bond order 2'
      : 'molecular orbital diagram of N2, valence electrons only: the pi 2p pair lies below sigma 2p; all ten electrons are paired, so N2 is diamagnetic with bond order 3';
    return F.svg(240, 186, s, label);
  }
  function fBp() {
    var d = [['H₂O', 373, 'H₂S', 213], ['HF', 293, 'HCl', 188], ['NH₃', 240, 'PH₃', 185]], s = F.line(10, 96, 210, 96, { c: C.mut, w: 1.2 });
    d.forEach(function (g, i) {
      var gc = 40 + i * 70;
      [[g[0], g[1], gc - 20, true], [g[2], g[3], gc + 2, false]].forEach(function (b) {
        var h = b[1] * 0.2;
        s += F.rect(b[2], 96 - h, 18, h, { fill: b[3] ? C.or2 : C.f1, c: b[3] ? C.or : C.navy, w: 1.2 }) + T(b[2] + 9, 96 - h - 6, String(b[1]), { s: 8, b: 0, c: C.ink }) + T(b[2] + 9, 106, b[0], { s: 8.5, c: b[3] ? C.or : C.navy });
      });
    });
    s += T(110, 119, 'boiling point in K: H-bonded ones much higher', { s: 8.5, b: 0, c: C.mut });
    return F.svg(220, 126, s, 'boiling points drawn to scale: water 373 K against hydrogen sulfide 213 K, HF 293 K against HCl 188 K, ammonia 240 K against phosphine 185 K');
  }
  function fHbond() {
    var s = '', i;
    for (i = 0; i < 4; i++) {
      var fx = 18 + i * 48, hx = fx + 22;
      s += F.bond(fx, 36, hx, 56, 1, { c: C.ink, g1: 7, g2: 6 });
      if (i < 3) s += F.line(hx + 5, 52, fx + 43, 40, { c: C.or, w: 1.6, dash: 1 });
      s += F.atom(fx, 36, 'F', { s: 11 }) + F.atom(hx, 56, 'H', { s: 10, r: 6 }) + T(fx, 22, 'δ−', { s: 8, b: 0, c: C.ink }) + T(hx, 70, 'δ+', { s: 8, b: 0, c: C.ink });
    }
    s += T(102, 86, 'dotted: hydrogen bonds between HF molecules', { s: 8, b: 0, c: C.or });
    return F.svg(204, 92, s, 'hydrogen bonding in hydrogen fluoride: the partly positive H of one molecule is attracted to the partly negative F of the next, giving zig-zag chains');
  }

  window.SX = {
    studio: 'chemistry11', id: 'ch4',

    sheet: {
      title: 'Chemical Bonding and Molecular Structure',
      sub: 'Lewis structures, ionic bonds, bond parameters, polarity, VSEPR shapes, hybridisation, molecular orbitals and the hydrogen bond.',
      parts: [
        { name: 'Ionic and covalent bonds', panels: [
          { name: 'Octet rule and Lewis symbols', fig: fKossel(),
            pts: ['Kossel-Lewis: atoms lose, gain or share electrons to reach 8 (H: a duplet of 2)', 'Lewis symbol: one dot per valence electron; valence = dots or 8 − dots', 'Exceptions: LiCl, BeH₂, BCl₃ (fewer than 8); NO, NO₂ (odd); PF₅, SF₆, H₂SO₄ (more than 8)'] },
          { name: 'Lewis structures and formal charge', fig: fFC(), f: ['$\\text{FC} = V - L - \\dfrac{B}{2}$'],
            pts: ['V: valence electrons of the free atom; L: non-bonding electrons; B: shared electrons', 'Total electrons: add one per negative charge, remove one per positive charge', 'Best structure has the smallest formal charges; O₃: 0, +1, −1'] },
          { name: 'Ionic bond and lattice enthalpy', given: 'NaCl, kJ mol⁻¹', fig: fBornHaber(), f: ['$\\text{NaCl(s)} \\rightarrow \\text{Na}^{+}\\text{(g)} + \\text{Cl}^{-}\\text{(g)}$', '$\\Delta_{\\text{lattice}}H = +788\\ \\text{kJ mol}^{-1}$'],
            pts: ['Favoured by low IE of the metal, negative EGE of the non-metal and a large lattice enthalpy', 'Born-Haber (NCERT data): 108.4 + 121 + 496 − 348.6 + 411.2 = 788 kJ mol⁻¹', 'Fajans: a small, highly charged cation and a large anion give covalent character'] }
        ] },
        { name: 'Bond parameters, polarity and shape', panels: [
          { name: 'Bond parameters', fig: fBondLen(), f: ['bond order up: length down, enthalpy up'],
            pts: ['Bond order = shared pairs: H₂ 1, O₂ 2, N₂ 3; isoelectronic N₂, CO, NO⁺ all 3', 'H-H 74 pm, 435.8 kJ mol⁻¹; O=O 498, N≡N 946 kJ mol⁻¹', 'Bond angle from spectroscopy: H-O-H 104.5°'] },
          { name: 'Resonance', fig: fCO3(),
            pts: ['When one Lewis structure fails, the molecule is a hybrid of canonical forms', 'O₃: both O-O bonds 128 pm, between O-O 148 and O=O 121 pm', 'CO₃²⁻: three equal C-O bonds; CO₂: C-O 115 pm', 'Canonical forms have no real existence'] },
          { name: 'Polarity and dipole moment', fig: fDipole(), f: ['$\\mu = Q \\times r$', '$1\\ \\text{D} = 3.336 \\times 10^{-30}\\ \\text{C m}$'],
            pts: ['Crossed arrow: cross at the positive end, head at the more electronegative atom', 'Vector sum: BeF₂, BF₃, CO₂, CH₄, CCl₄ have μ = 0', 'H₂O 1.85 D; NH₃ 1.47 D but NF₃ only 0.23 D'] },
          { name: 'VSEPR: electron pairs repel', fig: fVSEPR(), f: ['repulsion: lp-lp > lp-bp > bp-bp'],
            pts: ['Count bond pairs and lone pairs on the central atom; a multiple bond counts as one', 'Pairs keep as far apart as possible, giving the five shapes shown', 'Name the shape from the atoms only'] },
          { name: 'Shapes with lone pairs', fig: fShapesLP(),
            pts: ['CH₄ 109.5° > NH₃ 107° > H₂O 104.5°; SO₂ bent', 'In a trigonal bipyramid lone pairs take equatorial places', 'SF₄ see-saw, ClF₃ T-shaped, BrF₅ square pyramidal, XeF₄ square planar'] }
        ] },
        { name: 'Bonding theories and the hydrogen bond', panels: [
          { name: 'Valence bond theory', fig: fPE(),
            pts: ['A bond forms by overlap of half-filled orbitals with opposite spins', 'H₂: energy falls to a minimum at 74 pm; 435.8 kJ mol⁻¹ released', 'Closer still, nuclear repulsion makes the energy rise steeply'] },
          { name: 'Sigma and pi bonds', fig: fOverlap(),
            pts: ['σ: head-on overlap along the axis (s-s, s-p, p-p); stronger', 'π: sideways p-p overlap above and below the axis; weaker', 'Single = σ; double = σ + π; triple = σ + 2π'] },
          { name: 'Hybridisation', fig: fHybrid(), f: ['steric number 2, 3, 4, 5, 6: sp, sp², sp³, sp³d, sp³d²'],
            pts: ['Orbitals of similar energy mix to give equal hybrid orbitals', 'BeCl₂ sp; BF₃, C₂H₄ sp²; CH₄, NH₃, H₂O sp³; C₂H₂ sp', 'PCl₅ sp³d (axial 240 pm, equatorial 202 pm); SF₆ sp³d²'] },
          { name: 'Molecular orbital theory', fig: fMO('N2'), f: ['$\\text{bond order} = \\dfrac{N_b - N_a}{2}$'],
            pts: ['Atomic orbitals combine (LCAO): bonding MO lower, antibonding MO higher', 'Up to N₂: π2p lies below σ2p. N₂: bond order 3, diamagnetic', 'Bond order 0: no molecule (He₂, Be₂, Ne₂)'] },
          { name: 'O₂ and its ions', fig: fMO('O2'),
            pts: ['From O₂ on, σ2p lies below π2p', 'O₂: two unpaired π* electrons, paramagnetic, bond order 2', 'O₂⁺ 2.5 > O₂ 2 > O₂⁻ 1.5 > O₂²⁻ 1: higher order, shorter, stronger bond'] },
          { name: 'Hydrogen bond', fig: fHbond(),
            pts: ['H bonded to F, O or N is attracted to a lone pair on another such atom', 'Intermolecular: HF, H₂O, NH₃ boil far above HCl, H₂S, PH₃', 'Intramolecular in o-nitrophenol'] }
        ] }
      ],
      boxes: [
        { kind: 'trick', title: 'Quick tricks', items: ['Steric number = bonded atoms + lone pairs; it gives the hybridisation directly', 'Diatomics with 14 or fewer electrons: π2p below σ2p', 'Unpaired electrons in π or π* make a molecule paramagnetic'] },
        { kind: 'mistake', title: 'Common mistakes', items: ['Counting a double bond as two pairs in VSEPR', 'Calling NH₃ tetrahedral: its shape is pyramidal', 'Saying O₂ is diamagnetic because its Lewis structure has all electrons paired', 'Giving NF₃ a larger dipole moment than NH₃'] },
        { kind: 'key', title: 'Exam focus', items: ['CBSE: shapes with hybridisation, MO diagrams of N₂ and O₂, bond order and magnetism, dipole reasons', 'JEE Main and NEET: VSEPR shapes, bond order of ions, σ and π count, hydrogen bond effects'] }
      ]
    },

    tips: {
      title: 'Chemical Bonding and Molecular Structure',
      tagline: 'Count the electron pairs first: shape, polarity and hybridisation follow.',
      about: { text: 'Atoms bond because the bonded state has a lower energy. Two hydrogen atoms attract as they approach, and the energy falls to a minimum at 74 pm: that is the H-H bond. Electrons are either transferred (ionic bond) or shared in pairs (covalent bond). The pairs around an atom decide its shape, and how the pairs fill molecular orbitals decides bond order and magnetism.', fig: fPE() },
      example: { text: 'Find the shape of ClF₃. Cl has 7 valence electrons; 3 form Cl-F bonds and 4 remain as 2 lone pairs. Steric number 3 + 2 = 5: trigonal bipyramidal arrangement, sp³d. Both lone pairs take equatorial places, so the three F atoms form a T shape with F-Cl-F angles a little under 90°.', fig: fShapesLP() },
      remember: ['Shape is named from the atoms; hybridisation comes from all the pairs', 'Higher bond order: shorter and stronger bond', 'μ = 0 only for symmetric shapes with identical outer atoms', 'Hydrogen bonds need H on F, O or N'],
      tips: [
        { icon: 'pencil', col: 'navy', title: 'Formal charge in three numbers', how: 'For each atom: valence electrons, minus lone-pair electrons, minus half the shared electrons. The charges add up to the charge on the species.', fig: fFC(),
          ex: ['O₃: 6 − 4 − 2 = 0, 6 − 2 − 3 = +1, 6 − 6 − 1 = −1', 'CO (:C≡O:): C is 4 − 2 − 3 = −1; O is 6 − 2 − 3 = +1'] },
        { icon: 'layers', col: 'teal', title: 'Steric number gives the shape', how: 'For single bonds, lone pairs on the central atom = (valence electrons − bonded atoms − charge) ÷ 2. Steric number = bonded atoms + lone pairs.', fig: fVSEPR(),
          ex: ['SF₆: (6 − 6) ÷ 2 = 0 lone pairs; 6 + 0 = 6, octahedral, sp³d²', 'XeF₄: (8 − 4) ÷ 2 = 2 lone pairs; 4 + 2 = 6, square planar'] },
        { icon: 'compass', col: 'ok', title: 'Lone pairs squeeze the angle', how: 'A lone pair repels more than a bond pair, so each lone pair closes the bond angle a little.', fig: fLonePair(),
          ex: ['CH₄ 109.5°, NH₃ 107°, H₂O 104.5°', 'lp-lp > lp-bp > bp-bp'] },
        { icon: 'split', col: 'vio', title: 'Lone pairs go equatorial', how: 'In a trigonal bipyramid an equatorial place has two neighbours at 90°; an axial place has three. Lone pairs choose the roomier equatorial places.', fig: fShapesLP(),
          ex: ['SF₄ (4 bp, 1 lp): see-saw', 'ClF₃ (3 bp, 2 lp): T-shaped; XeF₂ (2 bp, 3 lp): linear (JEE)'] },
        { icon: 'scale', col: 'or', title: 'Add bond dipoles as arrows', how: 'Draw each bond dipole towards the more electronegative atom. Add them as vectors, together with any lone-pair moment.', fig: fNH3NF3(),
          ex: ['CO₂ and BF₃: the arrows cancel, μ = 0', 'NH₃ 1.47 D: bond and lone-pair moments add; NF₃ 0.23 D: they oppose'] },
        { icon: 'plus', col: 'amber', title: 'Count σ and π', how: 'Every bond between two atoms has one σ bond. Each extra bond in a double or triple bond is a π bond.', fig: fEthene(),
          ex: ['C₂H₄: 5σ and 1π; C₂H₂: 3σ and 2π', 'CH₂=CH-C≡N: 6σ and 3π'] },
        { icon: 'atom', col: 'navy', title: 'Bond order from the MO diagram', how: 'Fill the MOs in order of energy, two electrons each. Bond order = (bonding − antibonding) ÷ 2. Counting only valence electrons gives the same answer.', fig: fMO('N2'),
          ex: ['N₂: (8 − 2) ÷ 2 = 3; N₂⁺: (7 − 2) ÷ 2 = 2.5', 'He₂: (2 − 2) ÷ 2 = 0, so He₂ does not exist'] },
        { icon: 'magnet', col: 'or', title: 'Unpaired means paramagnetic', how: 'Hund’s rule applies to the two equal-energy π or π* orbitals. One electron in each makes the molecule paramagnetic.', fig: fMO('O2'),
          ex: ['O₂: π*2p¹ π*2p¹, two unpaired electrons, paramagnetic', 'B₂: π2p¹ π2p¹, paramagnetic; C₂: π2p⁴, diamagnetic'] },
        { icon: 'drop', col: 'teal', title: 'Hydrogen bonds raise boiling points', how: 'Molecules held by hydrogen bonds need extra energy to separate, so they boil far above similar molecules without them.', fig: fBp(),
          ex: ['H₂O 373 K, but H₂S only 213 K', 'HF 293 K against HCl 188 K; NH₃ 240 K against PH₃ 185 K'] }
      ],
      types: { title: 'Kinds of bond in this chapter', items: [
        { name: 'Ionic', note: 'electron transfer; held by lattice enthalpy (NaCl 788 kJ mol⁻¹)', fig: fBornHaber() },
        { name: 'Non-polar covalent', note: 'equal sharing between identical atoms: H₂, Cl₂, O₂' },
        { name: 'Polar covalent', note: 'unequal sharing: HCl, H₂O; has a dipole moment' },
        { name: 'Hydrogen bond', note: 'H on F, O or N attracted to a lone pair; inter- or intramolecular' }
      ] },
      checklist: ['Can you write Lewis structures and formal charges for O₃, CO and NH₄⁺?', 'Can you find a lattice enthalpy from a Born-Haber cycle?', 'Can you predict shape and hybridisation from the steric number?', 'Can you explain why NH₃ has a larger dipole moment than NF₃?', 'Can you count σ and π bonds in a molecule?', 'Can you draw the MO diagrams of N₂ and O₂ and find bond order and magnetism?', 'Can you explain the high boiling points of H₂O, HF and NH₃?'],
      motto: 'Count the pairs, then let them repel.'
    },

    map: {
      title: 'Chemical Bonding and Molecular Structure',
      theme: 'Electron pairs decide bonds and shapes',
      big: 'Atoms bond to reach a lower energy, by transferring electrons (ionic bond) or sharing pairs (covalent bond). The number and arrangement of electron pairs decide bond order, polarity and shape, and the filling of molecular orbitals explains bond strength and magnetism.',
      hub: { name: 'Electron pairs', fig: fVSEPR(true),
        f: ['Steric number 2 to 6: linear to octahedral', 'lp-lp > lp-bp > bp-bp', '$\\text{bond order} = \\dfrac{N_b - N_a}{2}$'] },
      nodes: [
        { name: 'Octet and Lewis structures', fig: fKossel(), key: 'Lose, gain or share to reach 8', note: 'Formal charge picks the best structure.' },
        { name: 'Ionic bond', fig: fBornHaber(), key: 'NaCl lattice enthalpy 788 kJ mol⁻¹', note: 'Born-Haber cycle; Fajans rules for covalent character.' },
        { name: 'Bond parameters', fig: fBondLen(), key: 'Higher order: shorter, stronger', note: 'Resonance gives in-between lengths: O₃ 128 pm.' },
        { name: 'Polarity', fig: fDipole(), key: '$\\mu = Q \\times r$', note: 'Symmetric shapes cancel: CO₂, BF₃, CCl₄.' },
        { name: 'VSEPR shapes', fig: fShapesLP(), key: 'Lone pairs squeeze, and go equatorial', note: 'CH₄ 109.5°, NH₃ 107°, H₂O 104.5°.' },
        { name: 'VBT and hybridisation', fig: fHybrid(), key: 'sp, sp², sp³, sp³d, sp³d²', note: 'σ by head-on overlap, π sideways.' },
        { name: 'MO theory', fig: fMO('O2'), key: 'O₂: bond order 2, paramagnetic', note: 'Up to N₂, π2p lies below σ2p.' },
        { name: 'Hydrogen bond', fig: fHbond(), key: 'H on F, O or N', note: 'Raises the boiling points of HF, H₂O, NH₃.' }
      ],
      links: [[0, 1, 'electron transfer gives'], [0, 2, 'shared pairs give'], [2, 3, 'unequal sharing gives'], [0, 4, 'pairs on the central atom set'], [4, 3, 'shape decides the net dipole'], [4, 5, 'shape matches the hybrid'], [5, 6, 'overlap refined as'], [3, 7, 'a strongly δ+ H gives']],
      flow: { title: 'How to work out a molecule', steps: ['Count valence electrons and draw the Lewis structure', 'Count bond pairs and lone pairs on the central atom', 'Steric number gives the geometry and hybridisation', 'Name the shape from the atoms; lone pairs squeeze angles', 'Add bond dipoles to decide polarity'] },
      numbers: [['788 kJ mol⁻¹', 'lattice enthalpy of NaCl'], ['74 pm', 'H-H bond length'], ['435.8 kJ mol⁻¹', 'H-H bond enthalpy'], ['104.5°', 'H-O-H angle in water'], ['1.85 D', 'dipole moment of water'], ['3', 'bond order of N₂, CO and NO⁺']],
      connect: { before: ['Chapter 2: electronic configuration', 'Chapter 3: ionisation enthalpy and electronegativity'], after: ['Chapter 5: bond enthalpies in thermochemistry', 'Class 12: p-block structures and coordination compounds'] }
    }
  };
})();
