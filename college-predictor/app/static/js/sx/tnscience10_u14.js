/* Science Studio (TN Class 10), Unit 14 Transportation in Plants and Circulation in Animals: Tips and tricks and Infographic
   (drawn by static/js/studio_extras.js with the figure kit static/js/studio_figs.js; shapes in tools/studio_extras/check.js).
   Samacheer Kalvi Class 10 Science, Unit 14. The figures are simplified schematics. The blood tube is to scale (plasma 55 of 100 parts);
   the cardiac cycle bar is to scale (250 px per second, so 0.1 s, 0.3 s and 0.4 s are 25, 75 and 100 px); the pressure trace runs
   between 80 and 120 mm Hg on a true scale. The heart is seen from the front, so its right side is on your left.
   Stroke volume and cardiac output are left out: they are beyond the textbook. Every figure is a function, so each place gets a fresh copy. */
(function () {
  var F = window.SX_FIG, C = F.C;
  function r1(v) { return Math.round(v * 10) / 10; }
  function T(x, y, t, o) { return F.lab(x, y, t, Object.assign({ s: 9.5, c: C.ink }, o || {})); }
  function B(x, y, t, o) { return F.lab(x, y, t, Object.assign({ s: 10.5, c: C.navy, b: 1 }, o || {})); }
  function lead(px, py, lx, ly, t, a, o) {
    o = o || {}; a = a || 'start';
    var ey = a === 'middle' ? ly - (ly > py ? 6 : -6) : ly;
    return F.line(px, py, lx, ey, { c: C.mut, w: 0.8 }) + F.dot(px, py, C.ink, 1.5) + F.lab(lx + (a === 'start' ? 2 : a === 'end' ? -2 : 0), ly, t, { s: o.s || 9, c: o.c || C.ink, a: a, b: o.b });
  }

  // ---- plants
  function figRootPath() {
    var s = '', cells = [[30, 62, 'root hair', 92], [64, 92, 'cortex', 104], [94, 122, '', 0], [124, 150, 'endodermis', 92], [152, 176, 'pericycle', 104], [178, 214, 'xylem', 92]];
    s += F.rect(8, 50, 26, 12, { r: 6, fill: C.paper, c: C.ok, w: 1.2 });
    cells.forEach(function (c, k) {
      var x = c[0], w = c[1] - c[0];
      s += F.rect(x, 30, w, 50, { r: k === 5 ? 2 : 6, fill: k === 5 ? C.water : C.paper, c: k === 5 ? C.navy : C.ok, w: k === 5 ? 2.4 : 1.2 });
      if (c[2]) s += T(k === 1 ? 93 : (c[0] + c[1]) / 2, c[3], c[2], { s: 9 });
    });
    s += F.rect(20, 52, 14, 8, { fill: C.paper, c: 'none' });
    s += F.rect(133, 27, 8, 6, { fill: C.ink, c: C.ink, w: 0.6 }) + F.rect(133, 77, 8, 6, { fill: C.ink, c: C.ink, w: 0.6 });
    s += F.line(34, 25, 126, 25, { c: C.blue, w: 1.6 }) + F.line(129, 21, 129, 30, { c: C.bad, w: 2 }) + F.arrow(126, 25, 137, 46, { c: C.blue, w: 1.4, h: 5 });
    s += F.line(10, 56, 170, 56, { c: C.blue, w: 1.6, dash: 1 }) + F.arrow(170, 56, 192, 56, { c: C.blue, w: 1.6, h: 6 });
    s += T(34, 12, 'soil water', { a: 'start', s: 9, c: C.mut }) + lead(137, 28, 150, 12, 'Casparian strip', 'start');
    s += F.line(30, 120, 46, 120, { c: C.blue, w: 1.6 }) + T(50, 120, 'apoplast: walls', { a: 'start', s: 9 });
    s += F.line(132, 120, 148, 120, { c: C.blue, w: 1.6, dash: 1 }) + T(152, 120, 'symplast: cytoplasm', { a: 'start', s: 9 });
    return F.svg(256, 128, s, 'water crossing a root from the root hair through the cortex, the endodermis and the pericycle to the xylem: along the cell walls (apoplast) until the Casparian strip of the endodermis turns it into the cell, and from cytoplasm to cytoplasm (symplast)');
  }
  function figAscent() {
    var s = '', k, x0 = 100, x1 = 116;
    s += F.ell(108, 22, 44, 11, C.ok2, C.ok) + F.line(70, 22, 146, 22, { c: C.ok, w: 0.8 });
    [[132, 10], [142, 14], [122, 8]].forEach(function (p) { s += F.arrow(p[0], p[1], p[0] + 6, p[1] - 8, { c: C.blue, w: 1, h: 4 }); });
    s += F.rect(x0, 30, x1 - x0, 98, { fill: C.water, c: C.navy, w: 1.6 });
    for (k = 0; k < 10; k++) { var y = 36 + k * 9.6; s += F.circ(108, y, 3.2, { fill: C.blue, c: C.blue, w: 0.6 }); if (k) s += F.line(108, y - 6.4, 108, y - 3.2, { c: C.navy, w: 1 }); }
    s += F.line(111, 94.4, 116, 94.4, { c: C.navy, w: 1 });
    s += F.path('M100 128 Q90 138 80 142 M108 128 L108 144 M116 128 Q126 138 138 142', { c: C.amber, w: 2 });
    s += F.arrow(86, 80, 86, 40, { c: C.ok, w: 2.4, h: 7 }) + F.arrow(86, 136, 86, 104, { c: C.or, w: 2.4, h: 7 });
    s += T(4, 34, 'transpiration', { a: 'start', s: 9, c: C.ok }) + T(4, 46, 'pull, by day', { a: 'start', s: 9, c: C.ok });
    s += T(4, 98, 'root pressure,', { a: 'start', s: 9, c: C.or }) + T(4, 110, 'mostly at night', { a: 'start', s: 9, c: C.or });
    s += lead(140, 12, 160, 10, 'water vapour out', 'start') + lead(108, 69.2, 150, 58, 'cohesion:', 'start') + T(152, 69, 'water to water', { a: 'start', s: 9 });
    s += lead(116, 94.4, 150, 86, 'adhesion:', 'start') + T(152, 97, 'water to wall', { a: 'start', s: 9 }) + lead(116, 116, 150, 118, 'xylem vessel', 'start') + lead(130, 139, 150, 140, 'root', 'start');
    return F.svg(256, 150, s, 'ascent of sap: in the xylem an unbroken column of water held together by cohesion and stuck to the walls by adhesion is pulled up from above by transpiration at the leaf, mainly by day, and pushed from below by root pressure, mainly at night');
  }
  function guard(cx, open, side) {
    var bow = open ? 48 : 30, inner = open ? 20 : 0;
    var oX = cx + side * bow, iX = cx + side * inner;
    return F.path('M' + cx + ' 22 Q' + oX + ' 57 ' + cx + ' 92 Q' + iX + ' 57 ' + cx + ' 22 Z', { c: C.ok, w: 1.2, fill: C.ok2 }) +
      F.path('M' + cx + ' 22 Q' + iX + ' 57 ' + cx + ' 92', { c: C.ok, w: 3.2 });
  }
  function figStoma() {
    var s = '', a = 62, b = 190;
    s += guard(a, 1, -1) + guard(a, 1, 1) + guard(b, 0, -1) + guard(b, 0, 1);
    [[a - 13, 40], [a - 16, 60], [a - 12, 78], [a + 13, 40], [a + 16, 60], [a + 12, 78], [b - 10, 44], [b - 11, 62], [b + 10, 44], [b + 11, 62]].forEach(function (p) { s += F.dot(p[0], p[1], C.ok, 1.8); });
    s += lead(a, 57, 100, 104, 'pore open', 'start') + lead(a - 14, 68, 4, 104, 'guard cell', 'start');
    s += lead(a + 20 * 0.42, 43, 100, 14, 'thick inner wall', 'start') + lead(b, 82, 196, 104, 'pore shut', 'start');
    s += B(a, 120, 'turgid: open', { s: 10, c: C.ok }) + B(b, 120, 'flaccid: closed', { s: 10, c: C.bad });
    return F.svg(244, 128, s, 'a stoma with its two kidney-shaped guard cells, which have chloroplasts and a thick inner wall: turgid guard cells bow apart and open the pore; flaccid guard cells straighten and close it');
  }
  function figFactors() {
    return F.svg(236, 132, F.grid(4, 4, [96, 132], 18, [['Factor goes up', 'Transpiration'], ['light', 'faster (stomata open)'], ['temperature', 'faster'], ['wind', 'faster'], ['humidity', 'slower'], ['water in soil falls', 'slower']], { s: 9 }) + T(118, 124, 'humidity works the other way round', { s: 9, c: C.bad }),
      'factors that change the rate of transpiration: more light, a higher temperature and more wind make it faster; higher humidity and a dry soil make it slower');
  }
  function figSource() {
    var s = '';
    s += F.line(96, 22, 96, 116, { c: C.blue, w: 3 }) + F.line(108, 22, 108, 116, { c: C.or, w: 3 });
    s += F.ell(102, 16, 9, 7, C.ok2, C.ok) + F.path('M108 64 Q150 40 186 56 Q150 76 108 64 Z', { c: C.ok, w: 1.2, fill: C.ok2 });
    s += F.path('M96 116 Q80 130 64 136 M102 116 L102 140 M108 116 Q124 130 140 136', { c: C.amber, w: 2 }) + F.ell(102, 128, 10, 8, C.or2, C.amber);
    s += F.arrow(96, 104, 96, 80, { c: C.blue, w: 1.4, h: 5 }) + F.arrow(96, 56, 96, 32, { c: C.blue, w: 1.4, h: 5 });
    s += F.arrow(108, 58, 108, 30, { c: C.or, w: 1.4, h: 5 }) + F.arrow(108, 72, 108, 108, { c: C.or, w: 1.4, h: 5 });
    s += lead(170, 56, 168, 26, 'source: leaf', 'start') + lead(102, 10, 120, 8, 'sink: growing bud', 'start') + lead(110, 130, 150, 134, 'sink: storage root', 'start');
    s += lead(96, 92, 90, 100, 'xylem: water up', 'end') + lead(108, 90, 120, 100, 'phloem: food both ways', 'start');
    return F.svg(244, 144, s, 'translocation: sucrose made in a leaf (the source) moves in the phloem both up to the growing bud and down to a storage root (the sinks), while water moves only up in the xylem');
  }

  // ---- blood and vessels
  function figTube() {
    var s = '';
    s += F.rect(30, 12, 40, 55, { fill: C.or2, c: 'none' }) + F.rect(30, 67, 40, 45, { fill: C.bad, c: 'none' }) + F.rect(30, 12, 40, 100, { r: 3, c: C.navy, w: 1.4 });
    s += T(50, 40, '55', { s: 10, b: 1, c: C.amber }) + T(50, 90, '45', { s: 10, b: 1, c: '#fff' });
    s += lead(70, 30, 80, 26, 'plasma', 'start') + lead(70, 84, 80, 96, 'formed elements', 'start');
    s += T(50, 124, 'parts per 100', { s: 8.5, c: C.mut });
    var x = 176;
    s += F.path('M' + (x - 14) + ' 22 Q' + x + ' 10 ' + (x + 14) + ' 22 Q' + (x + 18) + ' 28 ' + (x + 14) + ' 34 Q' + x + ' 46 ' + (x - 14) + ' 34 Q' + (x - 18) + ' 28 ' + (x - 14) + ' 22 Z', { c: C.bad, w: 1.2, fill: C.or2 });
    s += F.ell(x, 28, 5, 2.5, C.bad, C.bad);
    s += T(x + 26, 28, 'RBC', { a: 'start', s: 9, b: 1, c: C.bad });
    s += F.circ(x, 66, 13, { fill: C.f1, c: C.vio, w: 1.2 }) + F.circ(x - 4, 63, 4, { fill: C.vio, c: C.vio, w: 0.6 }) + F.circ(x + 4, 66, 4, { fill: C.vio, c: C.vio, w: 0.6 }) + F.circ(x - 1, 71, 3.6, { fill: C.vio, c: C.vio, w: 0.6 });
    s += T(x + 26, 66, 'WBC', { a: 'start', s: 9, b: 1, c: C.vio });
    [[x - 8, 100], [x, 104], [x + 7, 98]].forEach(function (p) { s += F.ell(p[0], p[1], 3.4, 2, C.amber, C.amber); });
    s += T(x + 26, 101, 'platelets', { a: 'start', s: 9, b: 1, c: C.amber });
    s += T(x, 50, 'no nucleus', { s: 8.5, c: C.mut }) + T(x, 88, 'has a nucleus', { s: 8.5, c: C.mut }) + T(x, 118, 'clotting', { s: 8.5, c: C.mut });
    return F.svg(256, 130, s, 'blood: in a settled tube about 55 parts in 100 are straw-coloured plasma and 45 parts are formed elements; red blood cells are biconcave with no nucleus, white blood cells have a nucleus, and platelets are small fragments that help clotting');
  }
  function figGroups() {
    return F.svg(236, 112, F.grid(4, 4, [56, 76, 96], 18, [['Group', 'on the RBC', 'in the plasma'], ['A', 'antigen A', 'anti-B'], ['B', 'antigen B', 'anti-A'], ['AB', 'A and B', 'none'], ['O', 'none', 'anti-A, anti-B']], { s: 9 }) +
      T(32, 104, 'O gives', { s: 9, b: 1, c: C.ok }) + T(118, 104, 'AB takes', { s: 9, b: 1, c: C.ok }) + T(198, 104, 'Rh: + or minus', { s: 9, c: C.mut }),
      'ABO blood groups: group A has antigen A and anti-B antibody, group B has antigen B and anti-A, group AB has both antigens and no antibody (universal recipient), group O has no antigen and both antibodies (universal donor)');
  }
  function figVessels() {
    var s = '', y = 48;
    s += F.circ(44, y, 30, { fill: C.or2, c: C.bad, w: 1.6 }) + F.circ(44, y, 21, { c: C.bad, w: 0.8 }) + F.circ(44, y, 9, { fill: C.bad, c: C.bad, w: 1 });
    s += F.ell(128, y, 34, 24, C.f1, C.blue) + F.ell(128, y, 29, 19, C.blue, C.blue);
    s += F.circ(208, y, 11, { fill: C.paper, c: C.ink, w: 1.2 }) + F.ell(208, y, 5, 3, C.bad, C.bad);
    [[208, y - 11], [198.5, y + 5.5], [217.5, y + 5.5]].forEach(function (p) { s += F.dot(p[0], p[1], C.navy, 1.6); });
    s += B(44, 90, 'artery', { s: 10, c: C.bad }) + T(44, 102, 'thick wall', { s: 9 }) + T(44, 113, 'narrow lumen', { s: 9 });
    s += B(128, 90, 'vein', { s: 10, c: C.blue }) + T(128, 102, 'thin wall', { s: 9 }) + T(128, 113, 'wide lumen, valves', { s: 9 });
    s += B(208, 90, 'capillary', { s: 10, c: C.ink }) + T(208, 102, 'wall one', { s: 9 }) + T(208, 113, 'cell thick', { s: 9 });
    return F.svg(244, 120, s, 'cross sections of an artery with a thick muscular, elastic wall and a narrow lumen, a vein with a thin wall and a wide lumen, and a capillary whose wall is only one cell thick; veins have valves');
  }

  // ---- the heart
  function figHeart() {
    var s = '';
    function tube(d, c, f) { return F.path(d, { c: c, w: 10 }) + F.path(d, { c: f, w: 7 }); }
    s += F.rect(80, 22, 12, 30, { fill: C.water, c: C.blue, w: 1.2 });
    s += tube('M60 150 L60 80 L78 80', C.blue, C.water);
    s += tube('M172 98 L172 22 Q172 10 186 10 L238 10', C.bad, C.or2);
    s += tube('M144 98 L144 34', C.blue, C.water) + tube('M120 34 L162 34', C.blue, C.water);
    s += tube('M244 62 L262 62', C.bad, C.or2) + tube('M244 78 L262 78', C.bad, C.or2);
    s += F.rect(76, 50, 60, 42, { r: 8, fill: C.water, c: C.navy, w: 1.2 }) + F.rect(188, 50, 56, 42, { r: 8, fill: C.or2, c: C.navy, w: 1.2 });
    s += F.rect(76, 98, 77, 52, { r: 10, fill: C.water, c: C.navy, w: 2 }) + F.rect(157, 98, 87, 52, { r: 10, fill: C.or2, c: C.navy, w: 4 });
    s += F.line(155, 98, 155, 150, { c: C.navy, w: 2 });
    s += T(106, 65, 'right', { s: 9 }) + T(106, 77, 'atrium', { s: 9 }) + T(216, 65, 'left', { s: 9 }) + T(216, 77, 'atrium', { s: 9 });
    s += T(108, 118, 'right', { s: 9 }) + T(108, 130, 'ventricle', { s: 9 }) + T(198, 118, 'left', { s: 9 }) + T(198, 130, 'ventricle', { s: 9 });
    [86, 100, 114].forEach(function (x) { s += F.poly([[x - 5, 92], [x + 5, 92], [x, 99]], { fill: C.navy, c: C.navy, w: 0.6 }); });
    [208, 228].forEach(function (x) { s += F.poly([[x - 5, 92], [x + 5, 92], [x, 99]], { fill: C.navy, c: C.navy, w: 0.6 }); });
    s += F.path('M139 100 Q144 94 149 100', { c: C.ink, w: 1.6 }) + F.path('M167 100 Q172 94 177 100', { c: C.ink, w: 1.6 });
    s += lead(80, 30, 76, 26, 'superior', 'end', { s: 8.5 }) + T(74, 37, 'vena cava', { a: 'end', s: 8.5 });
    s += lead(60, 122, 52, 118, 'inferior', 'end', { s: 8.5 }) + T(50, 129, 'vena cava', { a: 'end', s: 8.5 });
    s += lead(124, 34, 104, 14, 'pulmonary artery', 'end', { s: 8.5 }) + lead(238, 10, 242, 22, 'aorta', 'start', { s: 8.5 });
    s += lead(256, 62, 268, 42, 'pulmonary veins', 'end', { s: 8.5 });
    s += lead(86, 98, 86, 168, 'tricuspid', 'middle', { s: 8.5 }) + lead(228, 98, 232, 168, 'bicuspid', 'start', { s: 8.5 });
    s += lead(144, 98, 152, 168, 'semilunar valves', 'middle', { s: 8.5 }) + F.line(172, 98, 152, 162, { c: C.mut, w: 0.8 }) + F.dot(172, 98, C.ink, 1.5);
    return F.svg(276, 176, s, 'the human heart seen from the front: the superior and inferior venae cavae bring deoxygenated blood to the right atrium; the tricuspid valve leads to the right ventricle, which pumps into the pulmonary artery; the pulmonary veins bring oxygenated blood to the left atrium; the bicuspid valve leads to the thick-walled left ventricle, which pumps into the aorta; semilunar valves guard the bases of both arteries and a septum divides the two sides');
  }
  function figConduct() {
    var s = '';
    s += F.path('M40 40 Q40 28 56 28 L176 28 Q196 28 196 48 L196 86 Q196 136 120 162 Q44 136 40 86 Z', { c: C.navy, w: 1.4, fill: C.f1 });
    s += F.line(40, 74, 196, 74, { c: C.f3, w: 1 }) + F.line(118, 28, 118, 158, { c: C.f3, w: 1 });
    s += F.path('M62 44 Q86 56 106 68', { c: C.or, w: 1.4, dash: 1 }) + F.path('M58 44 Q48 58 52 70 M62 42 Q150 32 180 56', { c: C.or, w: 1, dash: 1 });
    s += F.path('M114 74 L118 80 L118 120', { c: C.or, w: 2.4 }) + F.path('M118 120 Q92 134 70 112 L58 88 M118 120 Q148 134 170 112 L182 88', { c: C.or, w: 1.6 });
    s += F.circ(58, 40, 5, { fill: C.or, c: C.or, w: 1 }) + F.circ(110, 70, 5, { fill: C.or, c: C.or, w: 1 });
    s += T(80, 52, 'RA', { s: 9, c: C.mut }) + T(158, 52, 'LA', { s: 9, c: C.mut }) + T(90, 96, 'RV', { s: 9, c: C.mut }) + T(148, 96, 'LV', { s: 9, c: C.mut });
    s += lead(58, 40, 50, 12, 'SA node: pacemaker', 'start') + lead(110, 70, 200, 62, 'AV node', 'start');
    s += lead(118, 100, 200, 100, 'bundle of His', 'start', { s: 8.5 }) + lead(62, 100, 10, 166, 'Purkinje fibres', 'start');
    return F.svg(268, 172, s, 'the path of each heart beat: it starts at the SA node (the pacemaker) in the wall of the right atrium, spreads over both atria to the AV node, then runs down the septum in the bundle of His and through the ventricle walls in the Purkinje fibres');
  }
  function figCycle() {
    var s = '', x0 = 26, k = 250, y1 = 22, y2 = 52;
    function X(t) { return x0 + t * k; }
    function bar(t0, t1, y, on, txt) { var w = (t1 - t0) * k; return F.rect(X(t0), y, w, 20, { fill: on ? C.or : C.f1, c: C.navy, w: 1 }) + (txt ? T(X(t0) + w / 2, y + 10, txt, { s: 9, b: on ? 1 : 0, c: on ? '#fff' : C.navy }) : ''); }
    s += T(x0 - 4, y1 + 10, 'A', { a: 'end', s: 10, b: 1, c: C.navy }) + T(x0 - 4, y2 + 10, 'V', { a: 'end', s: 10, b: 1, c: C.navy });
    s += bar(0, 0.1, y1, 1, '') + bar(0.1, 0.8, y1, 0, '') + T(X(0.25), y1 + 10, 'atria relax', { s: 9, c: C.navy });
    s += bar(0, 0.1, y2, 0, '') + bar(0.1, 0.4, y2, 1, 'systole') + bar(0.4, 0.8, y2, 0, '');
    s += F.rect(X(0.4), 17, 0.4 * k, 60, { c: C.ok, w: 1.4, dash: 1 }) + T(X(0.6), 10, 'joint diastole 0.4 s', { s: 9, b: 1, c: C.ok }) + T(X(0.6), 47, 'all relax', { s: 9, c: C.ok });
    s += T(X(0.05), 10, '0.1 s', { s: 8.5, c: C.or }) + T(X(0.25), 47, '0.3 s', { s: 8.5, c: C.or });
    s += F.line(X(0.1), 72, X(0.1), 79, { c: C.bad, w: 1.4 }) + T(X(0.1), 86, 'lubb', { s: 9, b: 1, c: C.bad });
    s += F.line(X(0.4), 72, X(0.4), 79, { c: C.bad, w: 1.4 }) + T(X(0.4), 86, 'dubb', { s: 9, b: 1, c: C.bad });
    s += F.line(x0, 96, X(0.8), 96, { c: C.mut, w: 0.8 });
    [0, 0.1, 0.4, 0.8].forEach(function (t) { s += F.line(X(t), 96, X(t), 101, { c: C.mut, w: 0.8 }) + T(X(t), 108, t === 0.8 ? '0.8 s' : String(t), { s: 8.5, c: C.mut }); });
    s += T(4, 122, 'lubb: AV (tricuspid, bicuspid) valves close', { a: 'start', s: 8.5 }) + T(4, 134, 'dubb: semilunar valves close', { a: 'start', s: 8.5 });
    return F.svg(240, 142, s, 'one cardiac cycle of 0.8 s drawn to scale: atrial systole 0.1 s, ventricular systole 0.3 s and joint diastole 0.4 s; the lubb sound comes as the AV valves close at the start of ventricular systole and the dubb as the semilunar valves close at its end');
  }
  function figBP() {
    var s = '', x0 = 40, y0 = 108, ky = 1.2, kx = 220;
    function Y(p) { return y0 - (p - 60) * ky; }
    s += F.line(x0, Y(60), x0, Y(140), { c: C.mut, w: 0.8 }) + F.line(x0, Y(60), 236, Y(60), { c: C.mut, w: 0.8 });
    [80, 120].forEach(function (p) { s += F.line(x0, Y(p), 236, Y(p), { c: C.f3, w: 0.8, dash: 1 }) + T(x0 - 4, Y(p), String(p), { a: 'end', s: 9, c: C.navy }); });
    var d = '', t, i;
    for (i = 0; i <= 160; i++) { t = i / 160 * 0.85; var ph = (t % 0.8) / 0.8, p = ph < 0.2 ? 80 + 40 * Math.sin(ph / 0.2 * Math.PI / 2) : 80 + 40 * Math.pow(1 - (ph - 0.2) / 0.8, 1.6); d += (i ? 'L' : 'M') + r1(x0 + 4 + t * kx) + ' ' + r1(Y(p)); }
    s += F.path(d, { c: C.bad, w: 2 });
    s += T(4, 20, 'mm Hg', { a: 'start', s: 9, c: C.mut });
    s += lead(x0 + 4 + 0.16 * kx, Y(120), 104, 14, 'systolic 120', 'start') + T(106, 26, 'ventricles contract', { a: 'start', s: 8.5, c: C.mut });
    s += lead(x0 + 4 + 0.8 * kx, Y(80), 200, 124, 'diastolic 80', 'middle') + T(110, 124, 'ventricles relax', { s: 8.5, c: C.mut });
    return F.svg(244, 132, s, 'blood pressure in an artery rises to about 120 mm Hg (systolic) when the ventricles contract and falls to about 80 mm Hg (diastolic) when they relax, written 120/80 mm Hg');
  }
  function figHub() {
    var s = '';
    s += F.line(50, 22, 50, 104, { c: C.blue, w: 3 }) + F.line(60, 22, 60, 104, { c: C.or, w: 3 });
    s += F.path('M60 52 Q92 32 116 46 Q92 64 60 52 Z', { c: C.ok, w: 1.2, fill: C.ok2 }) + F.path('M50 64 Q20 46 4 56 Q22 74 50 64 Z', { c: C.ok, w: 1.2, fill: C.ok2 });
    s += F.path('M50 104 Q38 116 26 120 M55 104 L55 122 M60 104 Q72 116 84 120', { c: C.amber, w: 2 });
    s += F.arrow(50, 96, 50, 72, { c: C.blue, w: 1.4, h: 5 }) + F.arrow(60, 46, 60, 26, { c: C.or, w: 1.4, h: 5 }) + F.arrow(60, 60, 60, 96, { c: C.or, w: 1.4, h: 5 });
    s += B(56, 136, 'plant: pipes', { s: 10 });
    var hx = 170;
    s += F.rect(hx - 26, 6, 52, 16, { r: 5, fill: C.f1, c: C.navy, w: 1 }) + T(hx, 14, 'lungs', { s: 9, b: 1, c: C.navy });
    s += F.rect(hx - 26, 104, 52, 16, { r: 5, fill: C.f1, c: C.navy, w: 1 }) + T(hx, 112, 'body', { s: 9, b: 1, c: C.navy });
    s += F.rect(hx - 22, 46, 21, 34, { r: 4, fill: C.water, c: C.navy, w: 1.2 }) + F.rect(hx + 1, 46, 21, 34, { r: 4, fill: C.or2, c: C.navy, w: 1.2 });
    s += F.path('M' + (hx - 26) + ' 14 L' + (hx - 40) + ' 14 L' + (hx - 40) + ' 63 L' + (hx - 22) + ' 63', { c: C.blue, w: 1.6 });
    s += F.path('M' + (hx + 26) + ' 14 L' + (hx + 40) + ' 14 L' + (hx + 40) + ' 56 L' + (hx + 22) + ' 56', { c: C.bad, w: 1.6 });
    s += F.path('M' + (hx + 22) + ' 72 L' + (hx + 48) + ' 72 L' + (hx + 48) + ' 112 L' + (hx + 26) + ' 112', { c: C.bad, w: 1.6 });
    s += F.path('M' + (hx - 26) + ' 112 L' + (hx - 48) + ' 112 L' + (hx - 48) + ' 72 L' + (hx - 22) + ' 72', { c: C.blue, w: 1.6 });
    s += T(hx - 11, 63, 'R', { s: 9, b: 1, c: C.navy }) + T(hx + 11, 63, 'L', { s: 9, b: 1, c: C.navy });
    s += B(hx, 136, 'human: a pump', { s: 10 });
    return F.svg(236, 144, s, 'two transport systems: in a plant the xylem carries water up and the phloem carries food up and down; in a human a four-chambered heart pumps blood round two loops, one to the lungs and one to the body');
  }

  window.SX = {
    studio: 'tnscience10', id: 'u14',

    tips: {
      title: 'Transportation in Plants and Circulation in Animals',
      tagline: 'Pipes in plants, a pump in people.',
      about: { text: 'A plant has no pump: water rises in the <b>xylem</b> by root pressure and transpiration pull, and food moves in the <b>phloem</b> from source to sink. Humans have a <b>heart</b> that pumps blood through arteries, capillaries and veins in a double circulation. Questions ask for the path, the mechanism and a labelled diagram.', fig: figHub() },
      example: { text: 'One cardiac cycle lasts $0.8$ s: $0.1 + 0.3 + 0.4 = 0.8$ s. Beats in one minute $= \\frac{60}{0.8} = 75$. At the usual resting rate of $72$ beats a minute, one cycle lasts $\\frac{60}{72} \\approx 0.83$ s. Joint diastole is $\\frac{0.4}{0.8} = \\frac{1}{2}$ of every cycle, the heart\'s rest.', fig: figCycle() },
      remember: ['Arteries carry blood away from the heart, veins carry it to the heart, whatever its oxygen', 'Turgid guard cells open the stoma; flaccid guard cells close it', 'Antigens sit on the red cells; antibodies are in the plasma', 'The left ventricle has the thickest wall: it pumps to the whole body'],
      tips: [
        { icon: 'drop', col: 'teal', title: 'Hair, cortex, endo, peri, xylem', how: 'Water enters the root hair by osmosis and crosses the root in this order. It goes by two routes: through the walls (apoplast) or from cytoplasm to cytoplasm (symplast). The Casparian strip at the endodermis closes the wall route.', fig: figRootPath(),
          ex: ['Apoplast: away from the cytoplasm, in walls and spaces', 'Symplast: shared cytoplasm, through plasmodesmata', 'Minerals enter actively, using ATP'] },
        { icon: 'swap', col: 'navy', title: 'Push at night, pull by day', how: 'Root pressure pushes water a little way up from below, mostly at night. Transpiration pull lifts it from above, mostly by day, and is the main force. Cohesion and adhesion keep the column unbroken (Dixon and Joly).', fig: figAscent(),
          ex: ['Sap oozing from a cut stump: root pressure', 'Drinking through a straw: transpiration pull'] },
        { icon: 'eye', col: 'ok', title: 'Turgid opens, flaccid closes', how: 'Guard cells have a thick inner wall and a thin outer wall. When they take in water the thin wall stretches more, the cells bow apart and the pore opens. When they lose water they straighten and the pore shuts.', fig: figStoma(),
          ex: ['Stomata usually open in light and close in the dark', 'Guard cells are the only epidermal cells with chloroplasts'] },
        { icon: 'wave', col: 'amber', title: 'SCL, and humidity is the odd one', how: 'Three types, largest first: stomatal, cuticular, lenticular. Light, heat and wind speed transpiration up; high humidity and dry soil slow it down.', fig: figFactors(),
          ex: ['Lenticels: pores in the bark of woody stems', 'A necessary evil: it lifts water and cools the leaf, but wastes water'] },
        { icon: 'leaf', col: 'or', title: 'Source to sink, not top to bottom', how: 'Food (mainly sucrose) moves in the phloem from where it is made or released (source) to where it is used or stored (sink). Sinks can be above or below, so phloem flows both ways; xylem flows only up.', fig: figSource(),
          ex: ['Loading sugar into sieve tubes uses ATP', 'A sprouting potato is a source for the new shoot'] },
        { icon: 'target', col: 'vio', title: 'O gives, AB takes', how: 'Write each group with its antigen and its antibody. A group never carries the antibody against its own antigen. Group O has no antigen (universal donor); group AB has no antibody (universal recipient).', fig: figGroups(),
          ex: ['Blood groups were found by Karl Landsteiner', 'Rh factor present on the red cells: Rh positive'] },
        { icon: 'split', col: 'teal', title: 'A for away, V for valves', how: 'Arteries take blood away from the heart under high pressure: thick elastic walls, narrow lumen. Veins bring it back at low pressure: thin walls, wide lumen and valves. Capillaries have walls one cell thick for exchange.', fig: figVessels(),
          ex: ['Pulmonary artery: the only artery with deoxygenated blood', 'Pulmonary veins: the only veins with oxygenated blood'] },
        { icon: 'layers', col: 'navy', title: 'Tricuspid right, bicuspid left', how: 'Atria accept, ventricles vent. Right side: venae cavae, right atrium, tricuspid, right ventricle, pulmonary artery. Left side: pulmonary veins, left atrium, bicuspid, left ventricle, aorta. Right to the lungs, left to the lot.', fig: figHeart(),
          ex: ['On a diagram the heart\'s right is on your left', 'Semilunar valves sit at the bases of the pulmonary artery and the aorta'] },
        { icon: 'clock', col: 'or', title: '1, 3, 4 adds to 8', how: 'Atrial systole $0.1$ s, ventricular systole $0.3$ s, joint diastole $0.4$ s: one cycle of $0.8$ s. Lubb is the AV valves closing as the ventricles start to contract; dubb is the semilunar valves closing as they stop.', fig: figCycle(),
          ex: ['$0.1 + 0.3 + 0.4 = 0.8$ s', 'Beat order: SA node, atria, AV node, bundle of His, Purkinje fibres'] }
      ],
      types: { title: 'How the unit is asked in the SSLC paper', items: [
        { name: '1 mark (Part I)', note: 'The pacemaker, the universal donor, the type of transpiration through stomata, the valve on the left side' },
        { name: '2 marks (Part II)', note: 'Arteries versus veins, root pressure, apoplast versus symplast, why the left ventricle is thicker', fig: figVessels() },
        { name: '4 marks (Part III)', note: 'Structure of the heart, the cardiac cycle, opening and closing of stomata, the ascent of sap', fig: figConduct() },
        { name: '7 marks (Part IV)', note: 'The human heart with a labelled diagram, or transport of water and food in plants', fig: figHeart() }
      ] },
      checklist: ['Can you trace water from the soil to the xylem and name both routes?', 'Can you explain root pressure and transpiration pull, with cohesion and adhesion?', 'Can you draw a stoma and say why it opens and closes?', 'Can you draw and label the heart and trace both circulations?', 'Can you give the cardiac cycle in seconds and say what makes lubb and dubb?'],
      motto: 'Plants pull, hearts push.'
    },

    map: {
      title: 'Transportation in Plants and Circulation in Animals',
      theme: 'Pipes in plants, a pump in people',
      big: 'Every cell needs water, food and oxygen brought in and wastes taken away. A plant moves water up its xylem by physical forces and food in its phloem from source to sink. Humans pump blood round a closed double circulation driven by a four-chambered heart.',
      hub: { name: 'Transport systems', fig: figHub(), f: ['Xylem: water up; phloem: food both ways', 'Heart: right side to the lungs, left side to the body'] },
      nodes: [
        { name: 'Absorption by the root', fig: figRootPath(), key: 'Osmosis through root hairs', note: 'Apoplast and symplast; Casparian strip at the endodermis.' },
        { name: 'Ascent of sap', fig: figAscent(), key: 'Root pressure and transpiration pull', note: 'Cohesion and adhesion hold the column (Dixon and Joly).' },
        { name: 'Transpiration', fig: figStoma(), key: 'Stomatal, cuticular, lenticular', note: 'Turgid guard cells open the pore; a necessary evil.' },
        { name: 'Translocation', fig: figSource(), key: 'Phloem: source to sink', note: 'Sucrose, sieve tubes, uses ATP.' },
        { name: 'Blood', fig: figTube(), key: 'Plasma 55, cells 45', note: 'RBC, WBC, platelets; groups A, B, AB, O.' },
        { name: 'Vessels and lymph', fig: figVessels(), key: 'Artery, capillary, vein', note: 'Lymph returns tissue fluid and filters germs.' },
        { name: 'The heart', fig: figHeart(), key: 'Four chambers, double circulation', note: 'Tricuspid right, bicuspid left; coronary arteries feed it.' },
        { name: 'Heart beat and pressure', fig: figBP(), key: 'SA node, 0.8 s, 120/80', note: 'Lubb and dubb; sphygmomanometer.' }
      ],
      links: [[0, 1, 'water absorbed is lifted by'], [1, 2, 'pulled from above by'], [3, 1, 'compare: food both ways, water up'], [4, 5, 'flows in'], [5, 6, 'arteries leave and veins enter'], [6, 7, 'each contraction gives'], [2, 3, 'leaves make food for']],
      flow: { title: 'The path of a water drop through a plant', steps: ['Soil water enters the root hair by osmosis', 'It crosses the cortex, endodermis and pericycle', 'It rises in the xylem as an unbroken column', 'It reaches the leaf cells around the stomata', 'It leaves through the stomata as vapour'] },
      numbers: [['0.8 s', 'one cardiac cycle (0.1 + 0.3 + 0.4)'], ['72', 'heart beats a minute at rest'], ['120/80', 'normal blood pressure, mm Hg'], ['55 per cent', 'of blood is plasma'], ['120 days', 'life of a red blood cell'], ['4', 'chambers in the human heart']],
      connect: { before: ['Unit 12: xylem, phloem and the leaf', 'Unit 13: the rabbit heart and double circulation'], after: ['Higher classes: transport in plants, body fluids and circulation'] }
    }
  };
})();
