/* Chemistry Studio (TN Class 12), Unit 2 p-Block Elements I: tips and tricks page (drawn by renderTips in tnchemistry12_core.js). */
(function () {
  var F = window.TC12_FIG, C = F.C;
  function n(v) { return Math.round(v * 10) / 10; }
  function T(x, y, t, o) { return F.lab(x, y, t, o); }
  function cell(x, y, w, h, t, o) { o = o || {}; return F.rect(x, y, w, h, { fill: o.fill || C.f1, c: o.c || C.f3, w: 1, r: 4 }) + T(x + w / 2, y + h / 2 + 0.5, t, { s: o.s || 11, b: o.b, c: o.tc || C.navy }); }
  // a lone pair: two orange dots at distance d from (x, y) in direction ang (degrees; 0 = right, 90 = down)
  function lp(x, y, ang, d) {
    var a = ang * Math.PI / 180, cx = x + (d || 14) * Math.cos(a), cy = y + (d || 14) * Math.sin(a), px = -Math.sin(a) * 3, py = Math.cos(a) * 3;
    return F.dot(cx + px, cy + py, C.or, 1.9) + F.dot(cx - px, cy - py, C.or, 1.9);
  }
  function tube(x, top, bot, fill, from) {   // a test tube centred at x; contents (fill) from y = from to the bottom
    var r = 10, s = '';
    if (fill) s += '<path d="M' + (x - r) + ' ' + from + ' L' + (x - r) + ' ' + (bot - r) + ' A' + r + ' ' + r + ' 0 0 0 ' + (x + r) + ' ' + (bot - r) + ' L' + (x + r) + ' ' + from + ' Z" fill="' + fill + '" stroke="none"/>';
    return s + F.path('M' + (x - r - 2) + ' ' + top + ' L' + (x - r) + ' ' + (top + 2) + ' L' + (x - r) + ' ' + (bot - r) + ' A' + r + ' ' + r + ' 0 0 0 ' + (x + r) + ' ' + (bot - r) + ' L' + (x + r) + ' ' + (top + 2) + ' L' + (x + r + 2) + ' ' + top, { c: C.navy, w: 1.6 });
  }
  // an SiO₄ tetrahedron seen from above: a triangle of three basal O (orange when shared) with Si (and the apex O) in the middle
  function tet(P, sh, ro) {
    var cx = (P[0][0] + P[1][0] + P[2][0]) / 3, cy = (P[0][1] + P[1][1] + P[2][1]) / 3, s = F.poly(P, { fill: C.f1, c: C.navy, w: 1.2 });
    s += F.dot(cx, cy, C.navy, ro ? 1.8 : 2.6);
    P.forEach(function (p, i) { s += '<circle cx="' + n(p[0]) + '" cy="' + n(p[1]) + '" r="' + (ro || 3.4) + '" fill="' + (sh && sh[i] ? C.or : '#ffffff') + '" stroke="' + (sh && sh[i] ? C.or : C.navy) + '" stroke-width="1"/>'; });
    return s;
  }
  function tri(cx, cy, r, a0) { var P = [], k, a; for (k = 0; k < 3; k++) { a = (a0 + 120 * k) * Math.PI / 180; P.push([cx + r * Math.cos(a), cy + r * Math.sin(a)]); } return P; }

  // about: groups 13 and 14, metals, metalloids and non-metals
  var groups = (function () {
    var R = [['B', 'C'], ['Al', 'Si'], ['Ga', 'Ge'], ['In', 'Sn'], ['Tl', 'Pb']], K = [['md', 'nm'], ['m', 'md'], ['m', 'md'], ['m', 'm'], ['m', 'm']], s = '', i, j;
    var FILL = { m: [C.f1, C.f3, C.navy], md: [C.or2, C.or, C.or], nm: [C.ok2, C.ok, C.ok] };
    s += T(40, 9, '13', { s: 10.5, b: 1, c: C.mut }) + T(78, 9, '14', { s: 10.5, b: 1, c: C.mut });
    for (i = 0; i < 5; i++) for (j = 0; j < 2; j++) { var f = FILL[K[i][j]]; s += cell(22 + j * 38, 17 + i * 20, 36, 18, R[i][j], { fill: f[0], c: f[1], tc: f[2], b: 1, s: 11.5 }); }
    s += F.rect(108, 24, 10, 10, { fill: C.ok2, c: C.ok, w: 1, r: 2 }) + T(122, 29.5, 'non-metal', { s: 10, a: 'start', c: C.ink });
    s += F.rect(108, 46, 10, 10, { fill: C.or2, c: C.or, w: 1, r: 2 }) + T(122, 51.5, 'metalloid', { s: 10, a: 'start', c: C.ink });
    s += F.rect(108, 68, 10, 10, { fill: C.f1, c: C.f3, w: 1, r: 2 }) + T(122, 73.5, 'metal', { s: 10, a: 'start', c: C.ink });
    s += F.arrow(12, 22, 12, 112, { c: C.or, h: 5, w: 1.4 }) + T(80, 124, 'more metallic going down', { s: 10, b: 1, c: C.or });
    return F.svg(178, 130, s, 'groups 13 and 14: boron a metalloid and aluminium to thallium metals; carbon a non-metal, silicon and germanium metalloids, tin and lead metals');
  })();

  // example: water attacks SiCl₄ through the empty 3d orbitals of silicon
  var sicl4 = (function () {
    var S = [58, 60], L = [[58, 22], [24, 78], [92, 78], [58, 98]], s = '';
    L.forEach(function (p, i) { s += F.bond(S[0], S[1], p[0], p[1], 1, { g1: 9, g2: 8, hash: i === 3 }); });
    s += F.atom(S[0], S[1], 'Si', { s: 13, r: 10 });
    L.forEach(function (p) { s += F.atom(p[0], p[1], 'Cl', { s: 11.5, r: 9 }); });
    s += F.bond(132, 56, 150, 72, 1, { g1: 7, g2: 6 }) + F.bond(132, 56, 150, 40, 1, { g1: 7, g2: 6 }) + F.atom(132, 56, 'O', { s: 12.5 }) + T(154, 76, 'H', { s: 11, b: 1, c: C.navy }) + T(154, 37, 'H', { s: 11, b: 1, c: C.navy });
    s += lp(132, 56, 180, 13);
    s += F.curly(116, 58, 72, 54, { bow: 14 });
    s += T(100, 30, 'empty 3d', { s: 10.5, b: 1, c: C.or });
    s += T(85, 120, 'CCl₄: no d orbital, no attack', { s: 10.5, b: 1, c: C.mut });
    return F.svg(170, 128, s, 'a water molecule gives a lone pair to the empty 3d orbitals of silicon in silicon tetrachloride; carbon tetrachloride has no d orbitals and is not attacked');
  })();

  // tip 1: the stable state down group 14
  var inert = (function () {
    var E = ['C', 'Si', 'Ge', 'Sn', 'Pb'], s = '', j, st;
    s += T(14, 30, '+4', { s: 11, b: 1, c: C.navy }) + T(14, 58, '+2', { s: 11, b: 1, c: C.navy });
    for (j = 0; j < 5; j++) {
      st = j < 4 ? 0 : 1;
      s += T(42 + j * 27, 9, E[j], { s: 11.5, b: 1, c: C.navy });
      s += F.rect(30 + j * 27, 19, 24, 22, { fill: st === 0 ? C.or : C.f1, c: st === 0 ? C.or : C.f3, w: 1, r: 4 });
      s += F.rect(30 + j * 27, 47, 24, 22, { fill: st === 1 ? C.or : C.f1, c: st === 1 ? C.or : C.f3, w: 1, r: 4 });
    }
    s += F.arrow(32, 80, 160, 80, { c: C.or, h: 5, w: 1.4 }) + T(96, 91, '+2 grows more stable down', { s: 10, b: 1, c: C.or });
    s += F.rect(44, 101, 10, 10, { fill: C.or, c: C.or, w: 1, r: 2 }) + T(60, 106.5, 'the stable state', { s: 10, a: 'start', c: C.ink });
    s += T(96, 122, 'SnCl₂: a reducer', { s: 10.5, b: 1, c: C.navy }) + T(96, 136, 'PbO₂: an oxidiser', { s: 10.5, b: 1, c: C.navy });
    return F.svg(170, 144, s, 'group 14: carbon, silicon, germanium and tin are most stable in the plus 4 state, lead in the plus 2 state; so tin(II) chloride is a reducing agent and lead dioxide an oxidising agent');
  })();

  // tip 2: pπ–pπ back bonding in BF₃
  var back = (function () {
    var B = [80, 62], Fa = [30, 62], F2 = [97, 32.6], F3 = [97, 91.4], s = '';
    function lobes(x, y, fill, c, dash) {
      return '<ellipse cx="' + x + '" cy="' + (y - 12) + '" rx="5.5" ry="10" fill="' + fill + '" stroke="' + c + '" stroke-width="1.2"' + (dash ? ' stroke-dasharray="3 2"' : '') + '/>' +
        '<ellipse cx="' + x + '" cy="' + (y + 12) + '" rx="5.5" ry="10" fill="' + fill + '" stroke="' + c + '" stroke-width="1.2"' + (dash ? ' stroke-dasharray="3 2"' : '') + '/>';
    }
    s += lobes(Fa[0], Fa[1], C.f2, C.navy, 0) + lobes(B[0], B[1], '#ffffff', C.or, 1);
    s += F.bond(Fa[0], Fa[1], B[0], B[1], 1, { g1: 8, g2: 8 }) + F.bond(B[0], B[1], F2[0], F2[1], 1, { g1: 8, g2: 8 }) + F.bond(B[0], B[1], F3[0], F3[1], 1, { g1: 8, g2: 8 });
    s += F.atom(Fa[0], Fa[1], 'F', { s: 12, r: 6.5 }) + F.atom(B[0], B[1], 'B', { s: 12, r: 6.5 }) + F.atom(F2[0], F2[1], 'F', { s: 12, r: 7 }) + F.atom(F3[0], F3[1], 'F', { s: 12, r: 7 });
    s += F.dot(28, 47, C.navy, 1.8) + F.dot(32, 47, C.navy, 1.8);
    s += F.curly(34, 41, 76, 41, { bow: -14 });
    s += T(30, 96, 'filled 2p', { s: 10, b: 1, c: C.navy }) + T(140, 56, 'empty', { s: 10, b: 1, c: C.or }) + T(140, 68, '2p on B', { s: 10, b: 1, c: C.or });
    s += T(85, 116, 'pπ–pπ back bond', { s: 10.5, b: 1, c: C.or });
    return F.svg(170, 124, s, 'back bonding in boron trifluoride: a filled 2p orbital of fluorine gives electron density into the empty 2p orbital of boron, which lies side by side with it');
  })();

  // tip 3: the Al₂Cl₆ dimer, bridged by ordinary bonds
  var al2cl6 = (function () {
    var A1 = [56, 58], A2 = [108, 58], B1 = [82, 30], B2 = [82, 86], s = '';
    [[22, 32], [22, 84]].forEach(function (p) { s += F.bond(A1[0], A1[1], p[0], p[1], 1, { g1: 9, g2: 8 }); });
    [[142, 32], [142, 84]].forEach(function (p) { s += F.bond(A2[0], A2[1], p[0], p[1], 1, { g1: 9, g2: 8 }); });
    s += F.bond(A1[0], A1[1], B1[0], B1[1], 1, { g1: 9, g2: 8 }) + F.bond(A2[0], A2[1], B2[0], B2[1], 1, { g1: 9, g2: 8 });
    s += F.arrow(B1[0] + 6, B1[1] + 6, A2[0] - 7, A2[1] - 7, { c: C.or, h: 5, w: 1.6 }) + F.arrow(B2[0] - 6, B2[1] - 6, A1[0] + 7, A1[1] + 7, { c: C.or, h: 5, w: 1.6 });
    s += F.atom(A1[0], A1[1], 'Al', { s: 12, r: 9 }) + F.atom(A2[0], A2[1], 'Al', { s: 12, r: 9 });
    [[22, 32], [22, 84], [142, 32], [142, 84]].forEach(function (p) { s += F.atom(p[0], p[1], 'Cl', { s: 11, r: 8.5 }); });
    s += F.atom(B1[0], B1[1], 'Cl', { s: 11.5, r: 8.5, c: C.or }) + F.atom(B2[0], B2[1], 'Cl', { s: 11.5, r: 8.5, c: C.or });
    s += T(82, 108, 'arrow: Cl lone pair to Al', { s: 10, c: C.or, b: 1 }) + T(82, 121, 'each Al sp³, 8 electrons', { s: 10, c: C.navy });
    return F.svg(164, 128, s, 'aluminium chloride dimer: each bridging chlorine gives a lone pair to the second aluminium, so every bridge bond is an ordinary two-electron bond');
  })();

  // tip 4: balancing borax, boron first and oxygen for the water
  var borax = (function () {
    var s = '';
    s += cell(4, 6, 66, 22, 'Na₂B₄O₇', { s: 11.5, b: 1 }) + F.arrow(74, 17, 92, 17, { c: C.navy, h: 5, w: 1.4 }) + cell(96, 6, 60, 22, '4H₃BO₃', { s: 11.5, b: 1, fill: C.or2, c: C.or, tc: C.or });
    [['1', 'B: 4 = 4'], ['2', 'Na: 2HCl → 2NaCl'], ['3', 'O: 12 − 7 = 5H₂O']].forEach(function (r, i) {
      var y = 46 + i * 22;
      s += F.circ(14, y, 8, { fill: C.f1, c: C.navy, w: 1.1 }) + T(14, y + 0.5, r[0], { s: 10, b: 1, c: C.navy }) + T(28, y, r[1], { s: 11, b: 1, a: 'start', c: C.ink });
    });
    s += T(80, 114, 'check H: 2 + 10 = 12 = 4 × 3', { s: 10.5, b: 1, c: C.ok });
    return F.svg(160, 122, s, 'balancing borax with hydrochloric acid: four boron atoms give four boric acid, sodium goes to sodium chloride, and the oxygen count gives five water molecules');
  })();

  // tip 5: oxygen and charge per silicon from the corners shared
  var sil = (function () {
    var rows = [['shared s', ['0', '1', '2', '3', '4']], ['O per Si', ['4', '3.5', '3', '2.5', '2']], ['charge', ['4−', '3−', '2−', '1−', '0']]], s = '', j;
    rows.forEach(function (r, i) {
      var y = 8 + i * 26;
      s += T(2, y + 11, r[0], { s: 10, a: 'start', c: C.mut, b: 1 });
      for (j = 0; j < 5; j++) s += cell(52 + j * 22, y, 21, 22, r[1][j], { s: 10.5, b: 1, fill: i === 0 ? C.or2 : C.f1, c: i === 0 ? C.or : C.f3, tc: i === 0 ? C.or : C.navy });
    });
    s += T(83, 98, 'per SiO₄ tetrahedron', { s: 10, c: C.mut });
    s += T(83, 114, 'charge = 4 − s', { s: 11, b: 1, c: C.navy });
    return F.svg(166, 122, s, 'table: a tetrahedron sharing 0, 1, 2, 3 or 4 corners has 4, 3.5, 3, 2.5 or 2 oxygen atoms and a charge of 4, 3, 2, 1 or 0 minus per silicon');
  })();

  // tip 6: mole ratio from the hydrolysis of diborane
  var ratio = (function () {
    var s = '', k;
    s += cell(4, 30, 46, 24, 'B₂H₆', { s: 11.5, b: 1 }) + T(27, 66, '1 mol', { s: 10, b: 1, c: C.navy }) + F.arrow(54, 42, 66, 42, { c: C.navy, h: 5, w: 1.4 });
    for (k = 0; k < 6; k++) s += F.circ(82 + (k % 3) * 24, 13 + Math.floor(k / 3) * 23, 10.5, { fill: C.or2, c: C.or, w: 1 }) + T(82 + (k % 3) * 24, 13.5 + Math.floor(k / 3) * 23, 'H₂', { s: 10, b: 1, c: C.or });
    for (k = 0; k < 2; k++) s += cell(72 + k * 44, 54, 42, 18, 'H₃BO₃', { s: 10, b: 1 });
    s += T(80, 94, '0.1 mol → 0.6 mol H₂', { s: 10.5, b: 1, c: C.ink }) + T(80, 110, '0.6 × 22.4 = 13.44 L', { s: 10.5, b: 1, c: C.or });
    return F.svg(162, 118, s, 'one mole of diborane with water gives six moles of hydrogen and two moles of boric acid; 0.1 mole gives 0.6 mole of hydrogen, 13.44 litres at STP');
  })();

  // tip 7: three tests side by side
  var tests = (function () {
    var s = '', g = F.uid();
    s += tube(26, 14, 84, 'rgba(232,236,244,0.95)', 38) + '<g fill="#ffffff" stroke="#b8c2d6" stroke-width="0.8"><circle cx="21" cy="56" r="2.5"/><circle cx="29" cy="64" r="2.5"/><circle cx="24" cy="72" r="2.5"/><circle cx="31" cy="50" r="2"/></g>';
    s += '<defs>' + F.lin(g, [[0, '#2e9d57'], [1, '#b9e8a0']], 0, 1) + '</defs>';
    s += F.path('M68 84 L102 84', { c: C.navy, w: 1.6 }) + F.path('M70 84 Q72 92 85 92 Q98 92 100 84', { c: C.navy, w: 1.4, fill: C.f1 });
    s += '<path d="M85 18 Q99 44 96 64 Q94 80 85 82 Q76 80 74 64 Q71 44 85 18 Z" fill="url(#' + g + ')" stroke="#2e9d57" stroke-width="1"/>';
    s += tube(138, 30, 84, 'rgba(14,58,138,0.12)', 54) + '<g fill="#ffffff" stroke="#9aa6bf" stroke-width="1"><circle cx="132" cy="24" r="6"/><circle cx="143" cy="16" r="6"/><circle cx="136" cy="9" r="4.5"/></g>';
    s += T(26, 98, 'CO₂', { s: 11, b: 1, c: C.navy }) + T(26, 111, 'milky', { s: 10, b: 1, c: C.mut });
    s += T(85, 104, 'borate', { s: 11, b: 1, c: C.navy }) + T(85, 117, 'green edge', { s: 10, b: 1, c: C.ok });
    s += T(138, 98, 'SiCl₄', { s: 11, b: 1, c: C.navy }) + T(138, 111, 'fumes', { s: 10, b: 1, c: C.mut });
    return F.svg(166, 124, s, 'three tests: carbon dioxide turns lime water milky; ethyl borate burns with a green-edged flame; silicon tetrachloride fumes in moist air');
  })();

  // types strip: silicates by the corners each tetrahedron shares (seen from above)
  function strip(body, cap, label) { return F.svg(120, 96, body + T(60, 88, cap, { s: 10.5, b: 1, c: C.or }), label); }
  var ortho = strip(tet(tri(60, 42, 26, -90), [0, 0, 0]), '0 shared', 'orthosilicate: one SiO4 tetrahedron that shares no oxygen');
  var pyro = strip(tet(tri(36, 42, 22, 0), [1, 0, 0]) + tet(tri(80, 42, 22, 180), [1, 0, 0]), '1 shared', 'pyrosilicate: two tetrahedra sharing one corner oxygen');
  var cyc = (function () {
    // six tetrahedra round a ring (Si₆O₁₈, as in beryl): the shared O sit on a hexagon, the unshared corner of each points outward
    var c = [60, 40], R = 18, V = [], s = '', k;
    for (k = 0; k < 6; k++) V.push([c[0] + R * Math.cos(k * Math.PI / 3), c[1] + R * Math.sin(k * Math.PI / 3)]);
    for (k = 0; k < 6; k++) {
      var p = V[k], q = V[(k + 1) % 6], am = (k * 60 + 30) * Math.PI / 180, d = R * Math.sqrt(3);
      s += tet([p, q, [c[0] + d * Math.cos(am), c[1] + d * Math.sin(am)]], [1, 1, 0], 2.4);
    }
    return strip(s, '2 shared', 'cyclic silicate as in beryl: six tetrahedra in a ring, each sharing two corners');
  })();
  var chain = (function () {
    var s = '', k, a = 24, h = a * Math.sqrt(3) / 2, x0 = 12, y = 44;
    for (k = 0; k < 4; k++) {
      var up = k % 2 === 0, p = [x0 + k * a, y], q = [x0 + (k + 1) * a, y], t = [x0 + (k + 0.5) * a, up ? y - h : y + h];
      s += tet([p, q, t], [1, 1, 0]);
    }
    s += T(4, y, '·', { s: 14, b: 1, c: C.mut }) + T(116, y, '·', { s: 14, b: 1, c: C.mut });
    return strip(s, '2 shared', 'single chain silicate: tetrahedra in a line, each sharing two corners');
  })();
  var sheet = (function () {
    // a patch of the sheet: corner-sharing triangles round rings of six (lattice spacing 2a; each lattice triangle gives one small triangle)
    var s = '', a = 15, h = a * Math.sqrt(3) / 2, i, j, L = [];
    for (j = -2; j <= 3; j++) for (i = -3; i <= 4; i++) {
      var px = 2 * a * i + a * j, py = 2 * h * j;
      L.push([[px + a, py], [px + a / 2, py + h], [px + 3 * a / 2, py + h]]);
      L.push([[px + 3 * a / 2, py + h], [px + 2 * a, py + 2 * h], [px + 5 * a / 2, py + h]]);
    }
    L.forEach(function (P) {
      var cx = (P[0][0] + P[1][0] + P[2][0]) / 3, cy = (P[0][1] + P[1][1] + P[2][1]) / 3;
      if (cx > 4 && cx < 92 && cy > 4 && cy < 60) s += tet(P.map(function (p) { return [p[0] + 12, p[1] + 6]; }), [1, 1, 1], 2.4);
    });
    return strip(s, '3 shared', 'sheet silicate: every tetrahedron shares three corners, making rings of six');
  })();

  window.TC12_TIPS = {
    id: 'u2',
    title: 'p-Block Elements I',
    tagline: 'Count the electrons, count the corners, then balance',
    about: { text: 'Unit 2 opens the p-block with group 13 (boron to thallium) and group 14 (carbon to lead). Most marks come from four things: the <b>inert pair effect</b>, <b>electron-deficient boron</b> (borax, boric acid, diborane, BF₃), <b>balanced reactions with conditions</b>, and the structures of <b>carbon allotropes, silicones and silicates</b>. The first member of each group (B, C) behaves differently from the rest.', fig: groups },
    example: { text: 'Why does SiCl₄ fume in moist air while CCl₄ does not? Silicon has <b>empty 3d orbitals</b>, so a water molecule can give its lone pair to Si and the Si–Cl bonds are replaced one by one: SiCl₄ + 4H₂O → Si(OH)₄ + 4HCl. The HCl formed is the fume. Carbon has <b>no d orbitals</b> in its valence shell, so water cannot attack CCl₄ and it does not hydrolyse.', fig: sicl4 },
    remember: ['Six electrons round B or Al in MX₃: it accepts a lone pair (Lewis acid)', 'A bridging H makes a 3c-2e bond; a bridging Cl makes ordinary 2c-2e bonds', 'Silicates: O per Si = 4 − s ÷ 2 and charge per Si = 4 − s (s = corners shared)', 'Molar masses with B = 10.8: B₂H₆ 27.6, H₃BO₃ 61.8 g mol⁻¹'],
    tips: [
      { icon: 'swap', col: 'or', title: 'Inert pair: who oxidises, who reduces', fig: inert,
        how: 'Down groups 13 and 14 the state two below the group valency gets more stable. So a heavy element in its group state wants to come down: it is an <b>oxidising agent</b>. A lighter element in the lower state wants to go up: it is a <b>reducing agent</b>.',
        ex: ['PbO₂ oxidises conc. HCl to Cl₂ (Pb +4 → +2); SnO₂ does not, because +4 is tin’s stable state', 'SnCl₂ reduces HgCl₂ (Sn +2 → +4); PbCl₂ is stable, because +2 is lead’s stable state', 'TlCl is more stable than TlCl₃: Tl(III) is an oxidising agent'] },
      { icon: 'split', col: 'vio', title: 'Back bonding turns the order round', fig: back,
        how: 'Electronegativity alone would make BF₃ the strongest acceptor. But a filled 2p orbital of F overlaps well with the empty 2p of B (same size), so F gives some electron density back: <b>pπ–pπ back bonding</b>. Larger Cl and Br overlap poorly, so their boron stays more electron deficient.',
        ex: ['Lewis acid strength: BF₃ &lt; BCl₃ &lt; BBr₃', 'F: 2p with 2p, best overlap, most back bonding', 'Br: 4p with 2p, poor overlap, so BBr₃ takes a lone pair most readily'] },
      { icon: 'search', col: 'teal', title: 'Count the electrons to find the bridge bond', fig: al2cl6,
        how: 'Add up the valence electrons and give two to every link. If too few are left for the bridges, the bridges are three-centre two-electron (3c-2e) bonds. A bridging Cl has lone pairs to spare, so its bridges are ordinary bonds: one normal and one coordinate.',
        ex: ['B₂H₆: 2 × 3 + 6 × 1 = 12 electrons; four terminal B–H use 8', '4 electrons left for two B–H–B bridges: two 3c-2e banana bonds', 'Al₂Cl₆: 2 × 3 + 6 × 7 = 48 electrons, enough for eight 2c-2e Al–Cl bonds and the Cl lone pairs'] },
      { icon: 'scale', col: 'navy', title: 'Borax: boron first, oxygen gives the water', fig: borax,
        how: 'One Na₂B₄O₇ holds four boron atoms, so write 4H₃BO₃ (or, on heating, 2NaBO₂ + B₂O₃) first. Balance sodium next. Then count oxygen: the shortfall is the number of water molecules, and hydrogen checks itself.',
        ex: ['Na₂B₄O₇ + 2HCl + 5H₂O → 2NaCl + 4H₃BO₃ (O: 7 + 5 = 12)', 'In water: Na₂B₄O₇ + 7H₂O → 4H₃BO₃ + 2NaOH (O: 7 + 7 = 12 + 2)', 'NaOH formed is a strong base, so borax solution is alkaline'] },
      { icon: 'layers', col: 'ok', title: 'Silicate formula from the corners shared', fig: sil,
        how: 'Each SiO₄ tetrahedron has four O; a shared corner counts half to each Si. With s corners shared, $\\text{O per Si} = 4 - \\frac{s}{2}$ and the charge per Si is 4 − s. Scale up to whole numbers.',
        ex: ['Pyro, s = 1: 3.5 O and 3− per Si, so two Si give Si₂O₇⁶⁻', 'Sheet, s = 3: 2.5 O and 1− per Si, so (Si₂O₅)ₙ²ⁿ⁻', 'Double chain, half share 2 and half 3: 2.75 O and 1.5− per Si, so (Si₄O₁₁)ₙ⁶ⁿ⁻'] },
      { icon: 'target', col: 'amber', title: 'Problems: grams to moles, ratio, litres', fig: ratio,
        how: 'Write the balanced equation and read the mole ratio from it. Turn grams into moles with the book’s masses (B = 10.8, H = 1, O = 16), multiply by the ratio, then use 22.4 L mol⁻¹ for a gas at STP.',
        ex: ['2.76 g B₂H₆ ÷ 27.6 g mol⁻¹ = 0.100 mol', 'B₂H₆ + 6H₂O → 2H₃BO₃ + 6H₂: H₂ = 0.600 mol, volume 0.600 × 22.4 = 13.44 L', 'H₃BO₃ = 0.200 mol × 61.8 = 12.36 g'] },
      { icon: 'eye', col: 'or', title: 'One test to tell them apart', fig: tests,
        how: '“How will you distinguish” wants what you add, what you see and an equation. Learn one sure test for each compound in the unit.',
        ex: ['CO₂ turns lime water milky: Ca(OH)₂ + CO₂ → CaCO₃ + H₂O; CO does not', 'Borate: heat with C₂H₅OH and conc. H₂SO₄; the vapour burns with a green-edged flame', 'SiCl₄ fumes in moist air (HCl); CCl₄ does not react with water', 'Borax solution turns red litmus blue; alum solution turns blue litmus red'] }
    ],
    types: { title: 'Silicates by the corners each tetrahedron shares', items: [
      { name: 'Ortho', note: '[SiO₄]⁴⁻, olivine', fig: ortho },
      { name: 'Pyro', note: '[Si₂O₇]⁶⁻, thortveitite', fig: pyro },
      { name: 'Cyclic', note: '[Si₆O₁₈]¹²⁻ ring, beryl', fig: cyc },
      { name: 'Chain', note: '(SiO₃)ₙ²ⁿ⁻, spodumene', fig: chain },
      { name: 'Sheet', note: '(Si₂O₅)ₙ²ⁿ⁻, talc, mica', fig: sheet }
    ] },
    checklist: ['Draw diborane and Al₂Cl₆ and say which bridges are 3c-2e', 'Balance every borax and diborane equation by counting B, then O', 'Write the silicone steps: Si + CH₃Cl, hydrolysis, condensation', 'Give the inert pair reason for PbO₂, SnCl₂ and TlCl₃', 'Learn the Lewis acid order of the boron halides with its reason', 'Find a silicate’s formula from the corners it shares'],
    motto: 'Boron is short of electrons: <b>count</b> them and the structure follows'
  };
})();
