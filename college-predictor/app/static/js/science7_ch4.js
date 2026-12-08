/* Science Studio Class 7, Chapter 4: The World of Metals and Non-metals. Data for science7_core.js. */
(function () {
  var N = '#0E3A8A', O = '#FF6B0A', G = '#1F8B5C', R = '#C23A3A', K = '#5AA9E6', Y = '#F7C948', BL = '#3b6fd4';
  var CU = '#c9773a', AL = '#cfd6dd', FE = '#8a94a3', WD = '#b98a55', CO = '#2b2b2b', RU = '#9a4a1c';
  function rd(v) { return Math.round(v * 10) / 10; }
  function S(w, h, label, bg, body) { return '<svg viewBox="0 0 ' + w + ' ' + h + '" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="' + label + '" font-family="Plus Jakarta Sans, Arial, sans-serif"><rect width="' + w + '" height="' + h + '" rx="16" fill="' + bg + '"/>' + body + '</svg>'; }
  function t(x, y, s, z, c, a, b) { return '<text x="' + x + '" y="' + y + '" font-size="' + (z || 12) + '" fill="' + (c || N) + '"' + (a ? ' text-anchor="' + (a === 'm' ? 'middle' : 'end') + '"' : '') + (b ? ' font-weight="700"' : '') + '>' + s + '</text>'; }
  function r(x, y, w, h, f, s, rx, sw) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + (f || 'none') + '"' + (s ? ' stroke="' + s + '" stroke-width="' + (sw || 2) + '"' : '') + (rx ? ' rx="' + rx + '"' : '') + '/>'; }
  function l(x1, y1, x2, y2, c, w, d) { return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + (c || N) + '" stroke-width="' + (w || 1.5) + '" stroke-linecap="round"' + (d ? ' stroke-dasharray="' + d + '"' : '') + '/>'; }
  function c(x, y, q, f, s, sw) { return '<circle cx="' + x + '" cy="' + y + '" r="' + q + '" fill="' + (f || 'none') + '"' + (s ? ' stroke="' + s + '" stroke-width="' + (sw || 2) + '"' : '') + '/>'; }
  function e(x, y, a, b, f, s, sw) { return '<ellipse cx="' + x + '" cy="' + y + '" rx="' + a + '" ry="' + b + '" fill="' + (f || 'none') + '"' + (s ? ' stroke="' + s + '" stroke-width="' + (sw || 2) + '"' : '') + '/>'; }
  function p(d, f, s, sw) { return '<path d="' + d + '" fill="' + (f || 'none') + '"' + (s ? ' stroke="' + s + '" stroke-width="' + (sw || 2) + '" stroke-linecap="round" stroke-linejoin="round"' : '') + '/>'; }
  function ar(x1, y1, x2, y2, col, w) { var a = Math.atan2(y2 - y1, x2 - x1), h = 9; return l(x1, y1, x2, y2, col, w || 2.5) + '<polygon points="' + x2 + ',' + y2 + ' ' + rd(x2 - h * Math.cos(a - 0.45)) + ',' + rd(y2 - h * Math.sin(a - 0.45)) + ' ' + rd(x2 - h * Math.cos(a + 0.45)) + ',' + rd(y2 - h * Math.sin(a + 0.45)) + '" fill="' + col + '"/>'; }
  function fl(x, y, s, f, st) { return p('M' + x + ' ' + (y - s) + ' C' + rd(x + 0.8 * s) + ' ' + rd(y - 0.1 * s) + ' ' + rd(x + 0.5 * s) + ' ' + rd(y + 0.7 * s) + ' ' + x + ' ' + rd(y + 0.7 * s) + ' C' + rd(x - 0.5 * s) + ' ' + rd(y + 0.7 * s) + ' ' + rd(x - 0.8 * s) + ' ' + rd(y - 0.1 * s) + ' ' + x + ' ' + (y - s) + ' Z', f, st, 2); }
  function rays(x, y, q, n, col) { var o = '', i, a; for (i = 0; i < n; i++) { a = i * 2 * Math.PI / n; o += l(rd(x + q * Math.cos(a)), rd(y + q * Math.sin(a)), rd(x + (q + 7) * Math.cos(a)), rd(y + (q + 7) * Math.sin(a)), col, 2); } return o; }
  function nl(x, y, len, col) { return r(x - 7, y, 14, 4, col, N, 1, 1) + r(x - 2.5, y + 4, 5, len - 14, col, N, 0, 1) + '<polygon points="' + (x - 2.5) + ',' + (y + len - 10) + ' ' + (x + 2.5) + ',' + (y + len - 10) + ' ' + x + ',' + (y + len) + '" fill="' + col + '" stroke="' + N + '" stroke-width="1"/>'; }
  function lit(x, y, h, top, bot) { return r(x, y, 14, h / 2, top, N, 0, 1) + r(x, y + h / 2, 14, h / 2, bot, N, 0, 1); }
  function ham(x, y) { return l(x + 6, y + 4, x + 34, y - 28, '#8a5a2b', 6) + r(x - 15, y, 30, 16, '#5b6472', N, 3, 1.5); }
  function bits(x, y, col) { var o = '', a = [[-34, 4, 9], [-18, -4, 7], [-4, 5, 10], [12, -3, 6], [24, 5, 8], [38, 0, 6]], i; for (i = 0; i < a.length; i++) { o += '<polygon points="' + (x + a[i][0]) + ',' + (y + a[i][1]) + ' ' + (x + a[i][0] + a[i][2]) + ',' + (y + a[i][1] - 3) + ' ' + (x + a[i][0] + a[i][2] - 2) + ',' + (y + a[i][1] + 6) + ' ' + (x + a[i][0] - 2) + ',' + (y + a[i][1] + 5) + '" fill="' + col + '"/>'; } return o; }
  function pill(x, y, w, h, f, s, z) { return r(x, y, w, h, f, null, h / 2) + t(x + w / 2, y + h / 2 + (z || 12) * 0.36, s, z || 12, '#fff', 'm', 1); }

  /* ---------- topic pictures (360 x 260) ---------- */
  var T1 = S(360, 260, 'Hammer test: copper flattens, coal breaks, wood does neither', '#f4f7ff',
    t(180, 24, 'The hammer test', 14, N, 'm', 1) +
    ham(65, 64) + ham(180, 64) + ham(295, 64) +
    e(65, 118, 42, 6, CU, N, 1.2) + l(40, 116, 70, 116, '#f1b58a', 2) +
    bits(180, 116, CO) +
    r(270, 100, 50, 24, WD, N, 3, 1.2) + l(276, 108, 314, 108, '#8a5a2b', 1) + l(276, 116, 314, 116, '#8a5a2b', 1) +
    r(15, 126, 100, 6, '#9aa3b5') + r(130, 126, 100, 6, '#9aa3b5') + r(245, 126, 100, 6, '#9aa3b5') +
    t(65, 154, 'Copper', 13, N, 'm', 1) + t(180, 154, 'Coal', 13, N, 'm', 1) + t(295, 154, 'Wood', 13, N, 'm', 1) +
    t(65, 172, 'flattens into', 12, N, 'm') + t(65, 187, 'a thin sheet', 12, N, 'm') +
    t(180, 172, 'breaks into', 12, N, 'm') + t(180, 187, 'pieces', 12, N, 'm') +
    t(295, 172, 'does not flatten', 12, N, 'm') + t(295, 187, 'or break', 12, N, 'm') +
    pill(18, 198, 94, 22, G, 'MALLEABLE') + pill(133, 198, 94, 22, R, 'BRITTLE') + pill(248, 198, 94, 22, '#6b7280', 'NEITHER') +
    t(180, 244, 'Metals also shine: that is metallic lustre', 12, N, 'm'));

  var T2 = S(360, 260, 'Ductility: a metal block drawn into a wire. Sonority: a metal bell rings, coal gives a dull sound', '#fff8ef',
    r(10, 10, 166, 240, '#fff', '#f0dcc3', 12, 1.5) + r(184, 10, 166, 240, '#fff', '#f0dcc3', 12, 1.5) +
    t(93, 32, 'Ductility', 14, N, 'm', 1) + t(267, 32, 'Sonority', 14, N, 'm', 1) +
    r(20, 70, 34, 26, Y, N, 3, 1.5) + p('M60 58 L74 70 L74 96 L60 108 Z', '#9aa3b5', N, 1.5) +
    p('M74 83 H100 q6 -12 12 0 q6 12 12 0 q6 -12 12 0 q6 12 12 0 H166', 'none', Y, 3) +
    t(37, 122, 'metal', 12, N, 'm') + t(37, 136, 'block', 12, N, 'm') + t(125, 62, 'thin wire', 12, N, 'm') + ar(100, 108, 150, 108, O, 2) + t(125, 124, 'pull', 12, O, 'm') +
    t(93, 164, '1 gram of gold makes', 12, N, 'm') + t(93, 180, 'a wire 2 km long', 12, O, 'm', 1) +
    t(93, 212, 'Uses: electric wires,', 12, N, 'm') + t(93, 228, 'sitar strings, bangles', 12, N, 'm') +
    p('M247 104 Q247 62 267 56 Q287 62 287 104 Z', Y, N, 2) + c(267, 109, 5, N) + l(267, 46, 267, 56, N, 3) +
    p('M236 70 q-9 14 0 28', 'none', O, 2.5) + p('M225 64 q-13 20 0 40', 'none', O, 2.5) + p('M298 70 q9 14 0 28', 'none', O, 2.5) + p('M309 64 q13 20 0 40', 'none', O, 2.5) +
    t(267, 136, 'Metal bell: rings', 12, G, 'm', 1) + t(267, 152, '(sonorous)', 12, N, 'm') +
    p('M247 196 l8 -12 l14 -4 l14 8 l4 12 l-12 8 h-18 Z', CO) + l(225, 210, 309, 210, '#9aa3b5', 3) +
    t(267, 228, 'Coal: dull sound', 12, R, 'm', 1) + t(267, 243, '(not sonorous)', 12, N, 'm'));

  var T3 = S(360, 260, 'A metal spoon and a wooden spoon in a tumbler of hot water. The metal spoon gets hot at the top', '#f4f7ff',
    t(180, 24, 'Which spoon gets hot?', 14, N, 'm', 1) +
    p('M118 112 L128 226 H232 L242 112', 'none', N, 2.5) + p('M121 140 L128.5 224 H231.5 L239 140 Z', '#ffd9c7') +
    l(160, 212, 131, 52, '#8f99a8', 7) + e(162, 214, 9, 6, '#8f99a8', N, 1) + l(200, 212, 230, 52, WD, 7) + e(198, 214, 9, 6, WD, N, 1) +
    ar(144, 198, 140, 172, R, 2.5) + ar(138, 150, 134, 124, R, 2.5) + ar(131, 102, 127, 76, R, 2.5) +
    t(14, 52, 'Metal spoon', 12, N, null, 1) + t(14, 68, 'top feels HOT', 12, R, null, 1) + l(92, 48, 126, 54, N, 1) +
    t(346, 52, 'Wooden spoon', 12, N, 'e', 1) + t(346, 68, 'top stays cool', 12, BL, 'e', 1) + l(262, 48, 234, 54, N, 1) +
    t(346, 176, 'hot water', 12, N, 'e') + l(288, 172, 238, 172, N, 1) +
    t(14, 150, 'heat', 12, R) + t(14, 165, 'travels up', 12, R) + l(74, 152, 128, 148, R, 1) +
    t(180, 248, 'Metal conducts heat well. Wood does not.', 12, N, 'm', 1));

  var T4 = S(360, 260, 'Tester circuit with a cell, a bulb and an iron nail in the gap. The bulb glows', '#fff8ef',
    t(150, 22, 'The tester circuit', 14, N, 'm', 1) +
    p('M60 108 V60 H134 M166 60 H240 V170 H182 M118 170 H60 V122', 'none', N, 2.5) +
    l(44, 108, 76, 108, N, 2.5) + l(52, 122, 68, 122, N, 5) + t(84, 106, '+', 15, R, null, 1) + t(84, 130, '−', 15, N, null, 1) + t(12, 120, 'Cell', 12, N, null, 1) +
    rays(150, 60, 19, 10, O) + c(150, 60, 16, Y, N, 2.5) + l(139, 49, 161, 71, N, 2) + l(161, 49, 139, 71, N, 2) + t(182, 46, 'Bulb glows', 12, O, null, 1) +
    r(122, 166, 56, 8, FE, N, 2, 1) + r(116, 161, 6, 18, FE, N, 1, 1) + c(118, 170, 3, N) + c(182, 170, 3, N) +
    t(150, 196, 'Test object: iron nail', 12, N, 'm', 1) +
    '<g fill="' + O + '"><circle r="4"><animateMotion dur="5s" repeatCount="indefinite" path="M60 108 V60 H240 V170 H60 V122"/></circle><circle r="4"><animateMotion dur="5s" begin="-2.5s" repeatCount="indefinite" path="M60 108 V60 H240 V170 H60 V122"/></circle></g>' +
    t(256, 84, 'Bulb glows:', 12, G, null, 1) + t(256, 100, 'aluminium foil', 12) + t(256, 116, 'iron nail', 12) + t(256, 132, 'copper wire', 12) +
    t(256, 160, 'No glow:', 12, R, null, 1) + t(256, 176, 'sulfur, coal,', 12) + t(256, 192, 'dry wood,', 12) + t(256, 208, 'rubber eraser', 12) +
    t(150, 240, 'Metals let electricity pass through', 12, N, 'm', 1));

  var T5 = S(360, 260, 'Iron with water and air turns into brown rust. Paint, oil, grease or a zinc coat prevent it', '#f4f7ff',
    t(180, 24, 'How rust forms', 14, N, 'm', 1) +
    nl(42, 48, 70, FE) + t(42, 138, 'shiny iron', 12, N, 'm') +
    t(80, 92, '+', 20, N, 'm', 1) + p('M112 62 C128 84 126 100 112 100 C98 100 96 84 112 62 Z', K, N, 1.5) + t(112, 138, 'water', 12, N, 'm') +
    t(144, 92, '+', 20, N, 'm', 1) + c(170, 84, 5, 'none', K, 1.5) + c(184, 74, 4, 'none', K, 1.5) + c(186, 92, 6, 'none', K, 1.5) + c(172, 100, 4, 'none', K, 1.5) + t(178, 138, 'air', 12, N, 'm') +
    ar(214, 86, 252, 86, O, 3) +
    nl(292, 48, 70, RU) + c(289, 70, 3, '#c9773a') + c(295, 86, 3, '#c9773a') + c(290, 98, 2.5, '#c9773a') + t(292, 138, 'brown rust', 12, RU, 'm', 1) +
    t(180, 170, 'Stop rust: keep air and water away', 13, N, 'm', 1) +
    pill(12, 184, 78, 26, N, 'Paint') + pill(98, 184, 78, 26, N, 'Oil') + pill(184, 184, 78, 26, N, 'Grease') + pill(270, 184, 78, 26, G, 'Zinc coat') +
    t(180, 238, 'A zinc coat on iron is called galvanisation', 12, N, 'm'));

  function flow(label, title, bg, B, lines) {
    var xs = [12, 130, 248], o = t(180, 26, title, 14, N, 'm', 1), i;
    for (i = 0; i < 3; i++) { o += r(xs[i], 40, 100, 120, '#fff', '#c9d4ee', 10, 1.5) + c(xs[i] + 13, 53, 9, O) + t(xs[i] + 13, 57, i + 1, 12, '#fff', 'm', 1) + B[i][0](xs[i] + 50) + t(xs[i] + 50, 134, B[i][1], 12, N, 'm', 1) + t(xs[i] + 50, 150, B[i][2], 12, N, 'm'); }
    o += ar(114, 100, 128, 100, O, 2.5) + ar(232, 100, 246, 100, O, 2.5) + t(180, 190, lines[0], 13, N, 'm', 1) + t(180, 212, lines[1], 12, N, 'm') + t(180, 234, lines[2], 12, N, 'm');
    return S(360, 260, label, bg, o);
  }
  function dish(x, y, f) { return p('M' + (x - 30) + ' ' + y + ' Q' + x + ' ' + (y + 22) + ' ' + (x + 30) + ' ' + y, f || 'none', N, 2); }
  function jar(x, y, w, h, f) { return r(x - w / 2, y, w, h, f || '#eef3ff', N, 4, 2) + l(x - w / 2 - 4, y, x + w / 2 + 4, y, N, 3); }
  var T6 = flow('Magnesium ribbon burns to a white powder, magnesium oxide. With water it turns red litmus blue', 'Metal oxide: basic', '#fff8ef', [
    [function (x) { return l(x - 26, 112, x + 2, 90, '#9aa3b5', 4) + rays(x + 8, 76, 17, 8, Y) + fl(x + 8, 76, 15, '#fff', Y); }, 'Magnesium', 'ribbon burns'],
    [function (x) { return dish(x, 96) + p('M' + (x - 16) + ' 103 Q' + x + ' 82 ' + (x + 16) + ' 103 Z', '#fff', '#8f99a8', 1.5); }, 'White powder:', 'magnesium oxide'],
    [function (x) { return lit(x - 7, 56, 46, R, BL) + dish(x, 96, '#cfe6fb'); }, 'Add water:', 'red litmus → blue']
  ], ['Metal + oxygen → metal oxide', 'Oxides of metals are generally basic.', 'Sodium is so reactive that it is kept in kerosene.']);
  var T7 = flow('Sulfur burns in a gas jar to form sulfur dioxide gas. With water it turns blue litmus red', 'Non-metal oxide: acidic', '#f4f7ff', [
    [function (x) { return jar(x, 62, 44, 52) + l(x, 50, x, 98, '#5b6472', 2.5) + r(x - 8, 98, 16, 5, '#5b6472') + r(x - 6, 94, 12, 4, Y) + fl(x, 84, 9, K, BL); }, 'Sulfur burns', 'in a gas jar'],
    [function (x) { return jar(x, 62, 44, 52) + c(x - 10, 76, 3, '#9aa3b5') + c(x + 8, 82, 3, '#9aa3b5') + c(x - 4, 94, 3, '#9aa3b5') + c(x + 12, 102, 3, '#9aa3b5') + c(x - 13, 104, 3, '#9aa3b5') + c(x + 2, 70, 3, '#9aa3b5'); }, 'Gas formed:', 'sulfur dioxide'],
    [function (x) { return jar(x, 62, 44, 52) + r(x - 20, 92, 40, 20, '#cfe6fb') + lit(x - 7, 48, 56, BL, R); }, 'Add water:', 'blue litmus → red']
  ], ['Non-metal + oxygen → non-metal oxide', 'Oxides of non-metals are acidic.', 'Sulfur dioxide + water → sulfurous acid']);

  function tile(x, y, ic, nm, a, b, dash) { return '<rect x="' + x + '" y="' + y + '" width="104" height="92" rx="12" fill="#fff" stroke="' + (dash ? R : '#c9d4ee') + '" stroke-width="1.5"' + (dash ? ' stroke-dasharray="5 4"' : '') + '/>' + t(x + 52, y + 30, ic, 22, N, 'm') + t(x + 52, y + 50, nm, 13, dash ? R : N, 'm', 1) + t(x + 52, y + 66, a, 12, N, 'm') + t(x + 52, y + 81, b, 12, N, 'm'); }
  var T8 = S(360, 260, 'Uses of non-metals: oxygen, carbon, nitrogen, chlorine and iodine. Wood, plastic and glass are neither metals nor non-metals', '#fff8ef',
    t(180, 24, 'Non-metals we cannot do without', 14, N, 'm', 1) +
    tile(12, 36, '🫁', 'Oxygen', 'we breathe', 'it in') + tile(128, 36, '🌱', 'Carbon', 'in all living', 'things') + tile(244, 36, '🌾', 'Nitrogen', 'in fertilisers', 'for plants') +
    tile(12, 138, '🚰', 'Chlorine', 'purifies', 'water') + tile(128, 138, '🩹', 'Iodine', 'antiseptic', 'for wounds') + tile(244, 138, '🪵', 'Neither kind', 'wood, plastic,', 'glass, paper', 1) +
    t(180, 250, 'Non-metals matter as much as metals', 12, N, 'm', 1));

  /* ---------- infographics (800 x 520) ---------- */
  var rows = [['✨ Look', 'Lustrous (shiny)', 'Dull, non-lustrous'], ['💪 Hardness', 'Generally hard', 'Usually soft'], ['🔨 Hammer it', 'Flattens: malleable', 'Breaks: brittle'], ['🧵 Pull it', 'Draws into wire: ductile', 'Cannot form wires'], ['🔔 Strike it', 'Rings: sonorous', 'Dull sound'], ['🔥 Heat', 'Good conductor', 'Poor conductor'], ['⚡ Electricity', 'Good conductor', 'Poor conductor'], ['🧪 Oxide in water', 'Basic: red litmus → blue', 'Acidic: blue litmus → red']];
  var P1 = S(800, 520, 'Table comparing eight properties of metals and non-metals', '#f4f7ff',
    t(400, 38, 'Metals and non-metals: how they differ', 22, N, 'm', 1) +
    r(30, 54, 200, 38, '#6b7280', null, 8) + r(238, 54, 272, 38, N, null, 8) + r(518, 54, 252, 38, O, null, 8) +
    t(130, 79, 'Test', 16, '#fff', 'm', 1) + t(374, 79, 'Metals (iron, copper, gold)', 16, '#fff', 'm', 1) + t(644, 79, 'Non-metals (sulfur)', 16, '#fff', 'm', 1) +
    rows.map(function (w, i) { var y = 98 + 48 * i; return r(30, y, 200, 42, '#fff', '#c9d4ee', 8, 1.5) + r(238, y, 272, 42, '#e9efff', null, 8) + r(518, y, 252, 42, '#fff0e3', null, 8) + t(44, y + 27, w[0], 16, N, null, 1) + t(374, y + 27, w[1], 16, N, 'm') + t(644, y + 27, w[2], 16, N, 'm'); }).join('') +
    t(400, 505, 'These are general rules: mercury is a liquid metal, and sodium is a soft one.', 15, N, 'm'));

  function bot(x, cap) { return p('M' + (x - 55) + ' 110 V300 Q' + (x - 55) + ' 310 ' + (x - 45) + ' 310 H' + (x + 45) + ' Q' + (x + 55) + ' 310 ' + (x + 55) + ' 300 V110', '#fff', N, 3) + (cap ? r(x - 34, 94, 68, 18, N, null, 5) : l(x - 24, 110, x + 24, 110, '#8a5a2b', 4)); }
  var gel = ''; (function () { for (var i = 0; i < 8; i++) gel += c(108 + i * 12, 300 - (i % 2) * 6, 6, '#dfe9ff', K, 1.5); })();
  var P2 = S(800, 520, 'Rusting experiment with three bottles. A has dry air, B has boiled water under oil, C has water and air. Only the nail in C rusts', '#fff8ef',
    t(400, 38, 'The rusting experiment: which nail rusts?', 22, N, 'm', 1) +
    t(150, 80, 'A', 24, O, 'm', 1) + t(400, 80, 'B', 24, O, 'm', 1) + t(650, 80, 'C', 24, O, 'm', 1) +
    bot(150, 1) + bot(400, 1) + bot(650, 0) + gel + l(150, 112, 150, 170, '#6b7280', 1.5) + nl(150, 170, 80, FE) +
    r(348, 150, 104, 157, '#cfe6fb', null, 8) + r(348, 138, 104, 12, Y) + l(400, 112, 400, 185, '#6b7280', 1.5) + nl(400, 185, 80, FE) +
    r(598, 235, 104, 72, '#cfe6fb', null, 8) + l(650, 110, 650, 180, '#6b7280', 1.5) + nl(650, 180, 80, RU) + c(647, 200, 3, CU) + c(653, 218, 3, CU) + c(648, 232, 3, CU) + c(652, 244, 2.5, CU) +
    t(216, 140, 'thread', 15) + l(212, 135, 153, 135, N, 1) + t(216, 215, 'iron nail', 15) + l(212, 210, 157, 210, N, 1) + t(216, 290, 'silica gel', 15) + l(212, 288, 198, 296, N, 1) +
    t(466, 150, 'oil layer', 15) + l(462, 145, 452, 145, N, 1) + t(466, 250, 'boiled water', 15) + l(462, 245, 452, 245, N, 1) +
    t(612, 165, 'air', 15) + t(716, 225, 'rust', 15, RU, null, 1) + l(712, 220, 657, 220, RU, 1) + t(716, 285, 'water', 15) + l(712, 280, 702, 280, N, 1) +
    t(150, 338, 'Dry air only', 17, N, 'm', 1) + t(150, 360, '(silica gel dries the air)', 15, N, 'm') +
    t(400, 338, 'Water only, no air', 17, N, 'm', 1) + t(400, 360, '(oil keeps the air out)', 15, N, 'm') +
    t(650, 338, 'Water and air', 17, N, 'm', 1) + t(650, 360, '(open bottle, nail half dipped)', 15, N, 'm') +
    pill(60, 376, 180, 36, G, 'Day 10: no rust', 16) + pill(310, 376, 180, 36, G, 'Day 10: no rust', 16) + pill(560, 376, 180, 36, R, 'Day 10: RUST', 16) +
    r(30, 430, 740, 72, '#fff', O, 12, 2) + t(400, 459, 'Rusting needs BOTH water and air. Moist air makes iron rust.', 17, N, 'm', 1) + t(400, 485, 'Prevent it with paint, oil, grease or a zinc coat (galvanisation).', 16, N, 'm'));

  function sbox(x, y, n, draw, a, b, col) { return r(x, y, 150, 162, '#fff', col, 12, 2) + c(x + 18, y + 18, 12, col) + t(x + 18, y + 23, n, 15, '#fff', 'm', 1) + draw(x + 75, y + 58) + t(x + 75, y + 124, a, 15, N, 'm', 1) + t(x + 75, y + 146, b, 15, N, 'm'); }
  function bjar(x, y, f) { return r(x - 26, y - 34, 52, 68, f || '#eef3ff', N, 5, 2) + l(x - 31, y - 34, x + 31, y - 34, N, 3); }
  function gas(x, y) { return c(x - 12, y - 16, 3.5, '#9aa3b5') + c(x + 10, y - 8, 3.5, '#9aa3b5') + c(x - 4, y + 6, 3.5, '#9aa3b5') + c(x + 14, y + 16, 3.5, '#9aa3b5') + c(x - 15, y + 20, 3.5, '#9aa3b5') + c(x + 2, y - 24, 3.5, '#9aa3b5'); }
  var P3 = S(800, 520, 'Two rows of four steps. Magnesium burns to magnesium oxide, which is basic. Sulfur burns to sulfur dioxide, which is acidic in water', '#f4f7ff',
    t(400, 36, 'Burn it, dissolve it, test it: two opposite results', 22, N, 'm', 1) +
    t(40, 68, 'A metal: magnesium', 17, N, null, 1) + t(40, 292, 'A non-metal: sulfur', 17, O, null, 1) +
    sbox(40, 78, 1, function (x, y) { return l(x - 40, y + 30, x - 4, y + 4, '#9aa3b5', 5) + rays(x + 6, y - 12, 22, 10, Y) + fl(x + 6, y - 12, 20, '#fff', Y); }, 'Burn magnesium', 'ribbon in air', N) +
    sbox(230, 78, 2, function (x, y) { return p('M' + (x - 44) + ' ' + (y + 10) + ' Q' + x + ' ' + (y + 40) + ' ' + (x + 44) + ' ' + (y + 10), 'none', N, 2.5) + p('M' + (x - 24) + ' ' + (y + 21) + ' Q' + x + ' ' + (y - 14) + ' ' + (x + 24) + ' ' + (y + 21) + ' Z', '#fff', '#8f99a8', 2); }, 'White powder:', 'magnesium oxide', N) +
    sbox(420, 78, 3, function (x, y) { return p('M' + (x - 44) + ' ' + (y + 10) + ' Q' + x + ' ' + (y + 40) + ' ' + (x + 44) + ' ' + (y + 10) + ' Z', '#cfe6fb', N, 2.5) + p('M' + x + ' ' + (y - 34) + ' c10 14 8 22 0 22 c-8 0 -10 -8 0 -22 Z', K, N, 1.5); }, 'Add warm water', 'and stir', N) +
    sbox(610, 78, 4, function (x, y) { return p('M' + (x - 44) + ' ' + (y + 10) + ' Q' + x + ' ' + (y + 40) + ' ' + (x + 44) + ' ' + (y + 10) + ' Z', '#cfe6fb', N, 2.5) + lit(x - 9, y - 40, 60, R, BL); }, 'Red litmus turns', 'BLUE: basic', N) +
    sbox(40, 302, 1, function (x, y) { return bjar(x, y) + l(x, y - 46, x, y + 12, '#5b6472', 3) + r(x - 10, y + 12, 20, 6, '#5b6472') + r(x - 8, y + 7, 16, 5, Y) + fl(x, y - 6, 12, K, BL); }, 'Burn sulfur', 'in a gas jar', O) +
    sbox(230, 302, 2, function (x, y) { return bjar(x, y) + gas(x, y); }, 'Gas formed:', 'sulfur dioxide', O) +
    sbox(420, 302, 3, function (x, y) { return bjar(x, y) + r(x - 24, y + 4, 48, 28, '#cfe6fb') + p('M' + (x - 44) + ' ' + (y - 2) + ' q6 -6 0 -12 M' + (x + 44) + ' ' + (y - 2) + ' q-6 -6 0 -12', 'none', O, 2.5); }, 'Add water, shake:', 'sulfurous acid', O) +
    sbox(610, 302, 4, function (x, y) { return bjar(x, y) + r(x - 24, y + 4, 48, 28, '#cfe6fb') + lit(x - 7, y - 46, 76, BL, R); }, 'Blue litmus turns', 'RED: acidic', O) +
    ar(194, 159, 226, 159, N, 3) + ar(384, 159, 416, 159, N, 3) + ar(574, 159, 606, 159, N, 3) + ar(194, 383, 226, 383, O, 3) + ar(384, 383, 416, 383, O, 3) + ar(574, 383, 606, 383, O, 3) +
    t(400, 500, 'Metal oxides are generally basic. Non-metal oxides are acidic.', 17, N, 'm', 1));

  function pan(x, y, ic, h, a, b) { return r(x, y, 236, 196, '#fff', '#f0dcc3', 14, 2) + ic(x + 118, y + 58) + t(x + 118, y + 132, h, 17, O, 'm', 1) + t(x + 118, y + 156, a, 15, N, 'm') + t(x + 118, y + 178, b, 15, N, 'm'); }
  var P4 = S(800, 520, 'Six panels linking a property of metals to its everyday use', '#fff8ef',
    t(400, 38, 'Why we use metals where we do', 22, N, 'm', 1) +
    pan(30, 60, function (x, y) { return '<polygon points="' + (x - 56) + ',' + (y + 24) + ' ' + (x + 30) + ',' + (y + 24) + ' ' + (x + 56) + ',' + (y - 24) + ' ' + (x - 30) + ',' + (y - 24) + '" fill="#dfe5ec" stroke="' + N + '" stroke-width="2"/>' + l(x - 20, y + 24, x + 6, y - 24, '#9aa3b5', 1.5) + l(x + 14, y + 10, x + 26, y - 12, '#fff', 3); }, 'Malleable', 'aluminium foil for food,', 'silver foil on sweets') +
    pan(282, 60, function (x, y) { var o = l(x - 70, y, x - 50, y, CU, 3.5) + l(x + 50, y, x + 70, y, CU, 3.5), i; for (i = 0; i < 6; i++) o += e(x - 40 + i * 16, y, 10, 24, 'none', CU, 3.5); return o; }, 'Ductile', 'copper wires, sitar strings,', 'tea strainers, bangles') +
    pan(534, 60, function (x, y) { return p('M' + (x - 28) + ' ' + (y + 18) + ' Q' + (x - 28) + ' ' + (y - 26) + ' ' + x + ' ' + (y - 32) + ' Q' + (x + 28) + ' ' + (y - 26) + ' ' + (x + 28) + ' ' + (y + 18) + ' Z', Y, N, 2.5) + c(x, y + 25, 6, N) + p('M' + (x - 42) + ' ' + (y - 14) + ' q-10 12 0 24 M' + (x - 56) + ' ' + (y - 22) + ' q-16 20 0 40 M' + (x + 42) + ' ' + (y - 14) + ' q10 12 0 24 M' + (x + 56) + ' ' + (y - 22) + ' q16 20 0 40', 'none', O, 3); }, 'Sonorous', 'school bells, ghungroos,', 'temple bells') +
    pan(30, 272, function (x, y) { return p('M' + (x - 50) + ' ' + (y - 4) + ' Q' + x + ' ' + (y + 50) + ' ' + (x + 50) + ' ' + (y - 4) + ' Z', '#5b6472', N, 2.5) + r(x + 48, y - 9, 40, 9, WD, N, 4, 1.5) + p('M' + (x - 20) + ' ' + (y - 14) + ' q-8 -10 0 -20 M' + x + ' ' + (y - 14) + ' q-8 -10 0 -20 M' + (x + 20) + ' ' + (y - 14) + ' q-8 -10 0 -20', 'none', R, 2.5); }, 'Conducts heat', 'tawas and kadhais, with', 'handles of wood or plastic') +
    pan(282, 272, function (x, y) { return r(x - 70, y - 2, 96, 20, G, N, 10, 1.5) + r(x + 26, y + 3, 40, 10, CU, N, 2, 1.5) + t(x - 22, y - 12, 'plastic cover', 15, G, 'm') + t(x + 48, y + 36, 'copper', 15, CU, 'm', 1); }, 'Conducts electricity', 'copper wire inside, plastic', 'outside to keep you safe') +
    pan(534, 272, function (x, y) { var o = l(x - 78, y + 22, x + 78, y + 22, N, 5) + r(x - 38, y - 32, 7, 54, N) + r(x + 31, y - 32, 7, 54, N) + p('M' + (x - 78) + ' ' + (y + 20) + ' L' + (x - 34) + ' ' + (y - 32) + ' Q' + x + ' ' + (y + 22) + ' ' + (x + 34) + ' ' + (y - 32) + ' L' + (x + 78) + ' ' + (y + 20), 'none', O, 2.5), i; for (i = -2; i <= 2; i++) o += l(x + i * 11, y + 22, x + i * 11, y - 3 - Math.abs(i) * 5, O, 1.5); return o; }, 'Strong', 'ploughs, axes, and steel', 'ropes for bridges and cranes') +
    t(400, 498, 'Pick the material whose properties fit the job.', 16, N, 'm', 1));

  function lst(x, y, a, z) { return a.map(function (s, i) { var bold = s.charAt(0) === '*'; return t(x, y + i * 27, bold ? s.slice(1) : s, z || 15, bold ? O : N, null, bold); }).join(''); }
  var P5 = S(800, 520, 'Sorting map. Elements split into metals and non-metals. Wood, plastic, glass, rubber and paper are not elements, so they are neither', '#f4f7ff',
    t(400, 38, 'Where does each material belong?', 22, N, 'm', 1) +
    r(290, 54, 220, 40, N, null, 10) + t(400, 80, 'Materials around us', 17, '#fff', 'm', 1) +
    p('M400 94 V110 M300 110 H665 M300 110 V124 M665 110 V124', 'none', N, 2.5) +
    r(160, 124, 280, 40, '#fff', N, 10, 2) + t(300, 150, 'Elements (118 known)', 17, N, 'm', 1) +
    r(560, 124, 210, 40, '#fff', R, 10, 2) + t(665, 150, 'Not elements', 17, R, 'm', 1) +
    p('M300 164 V180 M165 180 H430 M165 180 V194 M430 180 V194 M665 164 V194', 'none', N, 2.5) +
    r(30, 194, 270, 270, '#e9efff', N, 12, 2) + r(320, 194, 220, 270, '#fff0e3', O, 12, 2) + '<rect x="560" y="194" width="210" height="270" rx="12" fill="#fff" stroke="' + R + '" stroke-width="2" stroke-dasharray="7 5"/>' +
    t(165, 222, 'METALS', 18, N, 'm', 1) + lst(46, 250, ['iron, copper, aluminium,', 'gold, silver, zinc,', 'magnesium, sodium', '*Surprises', 'mercury is a liquid', 'sodium and potassium are', 'soft: a knife can cut them', 'sodium is kept in kerosene']) +
    t(430, 222, 'NON-METALS', 18, O, 'm', 1) + lst(336, 250, ['sulfur, carbon,', 'oxygen, hydrogen,', 'nitrogen, chlorine,', 'iodine, phosphorus', '*Surprise', 'phosphorus is kept', 'under water: it catches', 'fire in air']) +
    t(665, 222, 'NEITHER KIND', 18, R, 'm', 1) + lst(576, 250, ['wood, plastic, glass,', 'rubber, paper', '*Why?', 'They are not elements,', 'so we do not call them', 'metals or non-metals.', '*Also', 'steel = iron + carbon']) +
    t(400, 498, 'An element cannot be broken down into simpler substances.', 16, N, 'm', 1));

  /* ---------- labs ---------- */
  var MATS = [['cu', 'Copper piece', CU, 1], ['al', 'Aluminium piece', AL, 1], ['fe', 'Iron nail', FE, 1], ['s', 'Sulfur lump', Y, 0], ['coal', 'Coal piece', CO, 0], ['wood', 'Wood block', WD, 0]];
  var TESTS = [['ham', '🔨', 'Hammer it', 'Will it flatten into a sheet?'], ['wire', '🧵', 'Pull into wire', 'Can it be drawn into a wire?'], ['ring', '🔔', 'Drop it', 'Will it make a ringing sound?'], ['heat', '🔥', 'Pass heat', 'Will the far end get hot quickly?'], ['elec', '⚡', 'Pass current', 'Will the bulb glow?']];
  function find(a, id) { for (var i = 0; i < a.length; i++) if (a[i][0] === id) return a[i]; return null; }
  function labSvg(w, h, body) { return '<svg viewBox="0 0 ' + w + ' ' + h + '" xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:560px;display:block;margin:10px auto" font-family="Plus Jakarta Sans, Arial, sans-serif"><rect width="' + w + '" height="' + h + '" rx="14" fill="#f4f7ff"/>' + body + '</svg>'; }
  function scene(m, tt, shown) {
    var col = m[2], yes = !!m[3], o = '', i;
    if (tt === 'ham') {
      o += r(150, 182, 260, 8, '#9aa3b5', null, 3);
      if (!shown) o += r(250, 146, 60, 36, col, N, 8, 1.5) + ham(280, 70);
      else if (yes) o += e(280, 176, 100, 6, col, N, 1.5) + ham(280, 150) + t(430, 160, 'flat sheet', 13, G, null, 1);
      else if (m[0] === 'wood') o += r(250, 146, 60, 36, col, N, 8, 1.5) + ham(280, 126) + t(430, 160, 'no change', 13, '#6b7280', null, 1);
      else o += bits(250, 172, col) + bits(318, 174, col) + ham(280, 130) + t(430, 160, 'broken pieces', 13, R, null, 1);
    } else if (tt === 'wire') {
      o += p('M150 70 L170 92 L170 128 L150 150 Z', '#9aa3b5', N, 1.5) + t(160, 172, 'die', 13, N, 'm');
      if (!shown) o += r(70, 90, 64, 40, col, N, 8, 1.5) + ar(190, 110, 260, 110, O, 3) + t(225, 96, 'pull', 13, O, 'm', 1);
      else if (yes) o += r(96, 94, 40, 32, col, N, 8, 1.5) + p('M170 110 H300 q8 -16 16 0 q8 16 16 0 q8 -16 16 0 q8 16 16 0 H520', 'none', m[0] === 'al' ? '#9aa3b5' : col, 4) + t(350, 150, 'long thin wire', 13, G, 'm', 1);
      else o += r(96, 94, 40, 32, col, N, 8, 1.5) + (m[0] === 'wood' ? t(330, 114, 'cannot be pulled through', 13, '#6b7280', 'm', 1) : bits(230, 128, col) + bits(300, 140, col) + t(300, 100, 'crumbles: no wire', 13, R, 'm', 1));
    } else if (tt === 'ring') {
      o += r(100, 178, 360, 8, '#9aa3b5', null, 3);
      if (!shown) o += c(280, 60, 22, col, N, 1.5) + ar(280, 92, 280, 160, O, 3);
      else {
        o += c(280, 156, 22, col, N, 1.5);
        if (yes) { for (i = 1; i <= 3; i++) o += p('M' + (250 - i * 16) + ' ' + (140 - i * 8) + ' q' + (-8 - i * 2) + ' ' + (16 + i * 8) + ' 0 ' + (32 + i * 16), 'none', O, 2.5) + p('M' + (310 + i * 16) + ' ' + (140 - i * 8) + ' q' + (8 + i * 2) + ' ' + (16 + i * 8) + ' 0 ' + (32 + i * 16), 'none', O, 2.5); o += t(280, 90, '♪ ting ♪', 20, O, 'm', 1); }
        else o += t(280, 100, 'thud', 16, '#6b7280', 'm', 1);
      }
    } else if (tt === 'heat') {
      o += r(70, 86, 70, 90, '#ffd9c7', N, 8, 2) + t(105, 194, 'hot water', 13, R, 'm', 1) + r(120, 104, 340, 18, col, N, 4, 1.5);
      if (shown) { var n = yes ? 10 : 2; for (i = 0; i < n; i++) o += r(121 + i * 34, 105, 34, 16, R).replace('/>', ' opacity="' + rd(yes ? 0.75 - i * 0.04 : 0.6 - i * 0.3) + '"/>'); }
      o += t(456, 92, 'touch here', 13, N, 'e') + ar(440, 148, 440, 128, N, 2) + (shown ? t(440, 168, yes ? 'HOT' : 'still cool', 15, yes ? R : BL, 'm', 1) : t(440, 168, '?', 18, O, 'm', 1));
    } else {
      o += p('M120 104 V50 H262 M298 50 H440 V170 H322 M238 170 H120 V118', 'none', N, 2.5) + l(102, 104, 138, 104, N, 2.5) + l(111, 118, 129, 118, N, 5) + t(146, 102, '+', 15, R, null, 1) + t(70, 116, 'cell', 13, N) +
        (shown && yes ? rays(280, 50, 21, 12, O) : '') + c(280, 50, 18, shown ? (yes ? Y : '#d5d9e2') : '#fff', N, 2.5) + l(268, 38, 292, 62, N, 2) + l(292, 38, 268, 62, N, 2) +
        r(240, 161, 80, 18, col, N, 6, 1.5) + c(238, 170, 3.5, N) + c(322, 170, 3.5, N) + t(280, 100, shown ? (yes ? 'bulb glows' : 'bulb does not glow') : 'bulb: ?', 14, shown ? (yes ? G : R) : O, 'm', 1);
    }
    return labSvg(560, 220, o + t(280, 212, m[1] + ' · ' + find(TESTS, tt)[2], 13, N, 'm', 1));
  }
  function verdict(m, tt) {
    var n = '<b>' + m[1] + '</b>', yes = !!m[3];
    if (tt === 'ham') return yes ? n + ' flattens into a thin sheet. It is <b>malleable</b>.' : m[0] === 'wood' ? n + ' does not flatten into a sheet and does not break into pieces. Wood is neither malleable nor brittle.' : n + ' breaks into pieces. It is <b>brittle</b>, not malleable.';
    if (tt === 'wire') return yes ? n + ' can be drawn into a long thin wire. It is <b>ductile</b>.' : n + ' cannot be drawn into a wire. It is not ductile.';
    if (tt === 'ring') return yes ? n + ' gives a clear ringing sound. It is <b>sonorous</b>.' : n + ' gives only a dull sound. It is not sonorous.';
    if (tt === 'heat') return yes ? 'The far end of the ' + n.toLowerCase() + ' soon gets hot. It is a <b>good conductor of heat</b>.' : 'The far end stays cool. ' + n + ' is a <b>poor conductor of heat</b>.';
    return yes ? 'The bulb glows. ' + n + ' is a <b>good conductor of electricity</b>.' : 'The bulb does not glow. ' + n + ' is a <b>poor conductor of electricity</b>.';
  }

  var labTester = {
    id: 'tester', icon: '🔨', title: 'Property tester', desc: 'Pick a material and a test, predict the result, then run the test. This is a model of Activities 4.1 to 4.4.',
    html: function () {
      return '<div class="oc-ctl"><label>1. Pick a material</label>' + MATS.map(function (m) { return '<button type="button" class="s7-btn" data-m="' + m[0] + '">' + m[1] + '</button>'; }).join('') + '</div>' +
        '<div class="oc-ctl"><label>2. Pick a test</label>' + TESTS.map(function (x) { return '<button type="button" class="s7-btn" data-t="' + x[0] + '">' + x[1] + ' ' + x[2] + '</button>'; }).join('') + '</div>' +
        '<div class="oc-ctl"><label>3. Predict</label><span data-q style="font-weight:600">Choose a material and a test first.</span> <button type="button" class="s7-btn" data-p="1">Yes</button><button type="button" class="s7-btn" data-p="0">No</button></div>' +
        '<div data-stage></div><div data-msg class="oc-note">Your observation table fills up as you test.</div>' +
        '<div style="overflow-x:auto"><table style="border-collapse:collapse;width:100%;max-width:560px;margin:10px auto;font-size:13.5px;text-align:center"><tr><th style="text-align:left;padding:4px">Material</th>' + TESTS.map(function (x) { return '<th style="padding:4px" title="' + x[2] + '">' + x[1] + '</th>'; }).join('') + '</tr>' +
        MATS.map(function (m) { return '<tr><td style="text-align:left;padding:4px;border-top:1px solid #dde3f3">' + m[1] + '</td>' + TESTS.map(function (x) { return '<td data-cell="' + m[0] + '-' + x[0] + '" style="padding:4px;border-top:1px solid #dde3f3;color:#9aa3b5">·</td>'; }).join('') + '</tr>'; }).join('') + '</table></div>' +
        '<div class="oc-ctl"><span data-sc class="oc-small">Predictions right: 0 of 0</span><button type="button" class="s7-btn" data-reset="1">🔁 Start again</button></div>';
    },
    init: function (root) {
      var m = null, tt = null, done = {}, right = 0, tries = 0;
      function q(s) { return root.querySelector(s); }
      function each(s, f) { [].slice.call(root.querySelectorAll(s)).forEach(f); }
      function paint() {
        each('[data-m]', function (b) { b.classList.toggle('on', !!m && b.getAttribute('data-m') === m[0]); });
        each('[data-t]', function (b) { b.classList.toggle('on', b.getAttribute('data-t') === tt); });
        var key = m && tt ? m[0] + '-' + tt : null, shown = key && done[key] !== undefined;
        q('[data-q]').innerHTML = !m || !tt ? 'Choose a material and a test first.' : shown ? 'Already tested. Pick another pair.' : find(TESTS, tt)[3];
        each('[data-p]', function (b) { b.disabled = !key || shown; b.style.opacity = !key || shown ? 0.45 : 1; });
        q('[data-stage]').innerHTML = m && tt ? scene(m, tt, shown) : '';
        var msg = q('[data-msg]');
        if (shown) { msg.className = done[key] ? 'oc-good' : 'oc-alert'; msg.innerHTML = (done[key] ? '✅ You predicted correctly. ' : '❌ Not what you predicted. ') + verdict(m, tt) + (Object.keys(done).length === 30 ? '<br><b>Table complete.</b> Copper, aluminium and iron behave alike in every test: they are metals. Sulfur, coal and wood do not behave like metals.' : ''); }
        else { msg.className = 'oc-note'; msg.innerHTML = key ? 'Make your prediction: Yes or No.' : 'Your observation table fills up as you test.'; }
        q('[data-sc]').textContent = 'Predictions right: ' + right + ' of ' + tries;
      }
      root.addEventListener('click', function (ev) {
        var b = ev.target.closest('[data-m],[data-t],[data-p],[data-reset]'); if (!b || !root.contains(b)) return;
        if (b.hasAttribute('data-m')) m = find(MATS, b.getAttribute('data-m'));
        else if (b.hasAttribute('data-t')) tt = b.getAttribute('data-t');
        else if (b.hasAttribute('data-reset')) { m = null; tt = null; done = {}; right = 0; tries = 0; each('[data-cell]', function (td) { td.textContent = '·'; td.style.color = '#9aa3b5'; }); }
        else if (m && tt && done[m[0] + '-' + tt] === undefined) {
          var ok = (b.getAttribute('data-p') === '1') === !!m[3], cell = q('[data-cell="' + m[0] + '-' + tt + '"]');
          done[m[0] + '-' + tt] = ok; tries++; if (ok) right++;
          cell.textContent = m[3] ? '✔' : '✘'; cell.style.color = m[3] ? G : R;
        }
        paint();
      });
      paint();
    }
  };

  function mix(a, b, f) { var o = '#', i, x, y; for (i = 1; i < 7; i += 2) { x = parseInt(a.substr(i, 2), 16); y = parseInt(b.substr(i, 2), 16); o += ('0' + Math.round(x + (y - x) * f).toString(16)).slice(-2); } return o; }
  function rustSvg(day, coat) {
    var f = coat ? 0 : Math.max(0, Math.min(1, (day - 1) / 8)), o = '', xs = [100, 280, 460], i, n = Math.round(f * 9), sp = [[-2, 20], [2, 34], [-1, 48], [2, 12], [-2, 58], [1, 27], [0, 41], [-2, 6], [2, 52]];
    function b(x, cap) { return p('M' + (x - 45) + ' 62 V220 Q' + (x - 45) + ' 230 ' + (x - 35) + ' 230 H' + (x + 35) + ' Q' + (x + 45) + ' 230 ' + (x + 45) + ' 220 V62', '#fff', N, 2.5) + (cap ? r(x - 28, 48, 56, 15, N, null, 4) : l(x - 20, 62, x + 20, 62, '#8a5a2b', 4)); }
    o += t(540, 26, 'Day ' + day, 16, O, 'e', 1) + t(100, 40, 'A', 16, N, 'm', 1) + t(280, 40, 'B', 16, N, 'm', 1) + t(460, 40, 'C', 16, N, 'm', 1);
    o += b(100, 1) + b(280, 1) + b(460, 0);
    for (i = 0; i < 6; i++) o += c(68 + i * 13, 222 - (i % 2) * 5, 5, '#dfe9ff', K, 1.2);
    o += l(100, 63, 100, 110, '#6b7280', 1.2) + nl(100, 110, 70, FE);
    o += r(237, 100, 86, 128, '#cfe6fb', null, 7) + r(237, 90, 86, 10, Y) + l(280, 63, 280, 125, '#6b7280', 1.2) + nl(280, 125, 70, FE) + t(330, 98, 'oil', 12);
    o += r(417, 165, 86, 63, f > 0.5 ? mix('#cfe6fb', '#e3c9a8', (f - 0.5) * 1.2) : '#cfe6fb', null, 7) + l(460, 62, 460, 120, '#6b7280', 1.2) + nl(460, 120, 70, coat ? R : mix(FE, RU, f));
    for (i = 0; i < n; i++) o += c(460 + sp[i][0], 126 + sp[i][1] * 0.9, 2.4, CU);
    if (coat) o += t(510, 150, 'paint', 12, R);
    o += t(100, 252, 'Dry air only', 13, N, 'm', 1) + t(280, 252, 'Water, no air', 13, N, 'm', 1) + t(460, 252, 'Water + air', 13, N, 'm', 1) +
      t(100, 272, 'no rust', 13, G, 'm') + t(280, 272, 'no rust', 13, G, 'm') + t(460, 272, f === 0 ? 'no rust' : f < 1 ? 'rusting…' : 'covered in rust', 13, f === 0 ? G : RU, 'm', f > 0);
    return labSvg(560, 286, o);
  }
  var labRust = {
    id: 'rust', icon: '🧫', title: 'Rusting experiment', desc: 'A model of Activity 4.5. Predict which nail will rust, then move time forward to day 10.',
    html: function () {
      return '<div class="oc-ctl"><label>1. Predict: which nail will rust?</label>' + [['A', 'Only A (dry air)'], ['B', 'Only B (water, no air)'], ['C', 'Only C (water + air)'], ['ALL', 'All three']].map(function (x) { return '<button type="button" class="s7-chipx" data-g="' + x[0] + '">' + x[1] + '</button>'; }).join('') + '</div>' +
        '<div class="oc-ctl"><label>2. Let time pass</label><input type="range" min="0" max="10" step="1" value="0" data-day disabled aria-label="Day"> <b data-dl>Day 0</b></div>' +
        '<div data-stage>' + rustSvg(0, false) + '</div><div data-msg class="oc-note">All three nails are shiny on day 0. First make your prediction.</div>' +
        '<div class="oc-ctl"><button type="button" class="s7-btn" data-coat="1">🎨 Paint the nail in bottle C</button><button type="button" class="s7-btn" data-reset="1">🔁 Start again</button></div>';
    },
    init: function (root) {
      var guess = null, coat = false, sl = root.querySelector('[data-day]');
      function draw() {
        var d = +sl.value, msg = root.querySelector('[data-msg]'), s;
        root.querySelector('[data-dl]').textContent = 'Day ' + d;
        root.querySelector('[data-stage]').innerHTML = rustSvg(d, coat);
        root.querySelector('[data-coat]').classList.toggle('on', coat);
        [].slice.call(root.querySelectorAll('[data-g]')).forEach(function (b) { var g = b.getAttribute('data-g'); b.className = 's7-chipx' + (g === guess ? ' sel' : '') + (d >= 8 && guess ? (g === 'C' ? ' ok' : g === guess ? ' no' : '') : ''); });
        if (!guess) { msg.className = 'oc-note'; s = 'All three nails are shiny on day 0. First make your prediction.'; }
        else if (coat) { msg.className = d >= 8 ? 'oc-good' : 'oc-note'; s = d >= 8 ? 'With a coat of paint, even the nail in bottle C does not rust. Paint keeps water and air away from the iron. Oil, grease and a zinc coat (galvanisation) work in the same way.' : 'Nail C is now painted. Move the slider to day 10 and watch.'; }
        else if (d === 0) { msg.className = 'oc-note'; s = 'Prediction noted. Now move the slider slowly to day 10.'; }
        else if (d < 3) { msg.className = 'oc-note'; s = 'Day ' + d + ': a few brown specks may be starting on nail C. Nails A and B look the same as before.'; }
        else if (d < 8) { msg.className = 'oc-note'; s = 'Day ' + d + ': the brown deposit on nail C keeps growing. A and B are still shiny. Keep going.'; }
        else { msg.className = guess === 'C' ? 'oc-good' : 'oc-alert'; s = (guess === 'C' ? '✅ Your prediction was right. ' : '❌ Your prediction was different. ') + 'Only nail <b>C</b> rusts. Dry air alone (A) does not rust iron, and water without air (B) does not either. Iron needs <b>both water and air</b> to rust. Now try painting nail C.'; }
        msg.innerHTML = s;
      }
      root.addEventListener('click', function (ev) {
        var b = ev.target.closest('[data-g],[data-coat],[data-reset]'); if (!b || !root.contains(b)) return;
        if (b.hasAttribute('data-g')) { if (guess && +sl.value >= 8) return; guess = b.getAttribute('data-g'); sl.disabled = false; }
        else if (b.hasAttribute('data-coat')) { coat = !coat; sl.value = 0; }
        else { guess = null; coat = false; sl.value = 0; sl.disabled = true; }
        draw();
      });
      sl.addEventListener('input', draw);
      draw();
    }
  };

  var POOL = [['Iron', 'm', 'Iron is a hard, lustrous metal.'], ['Copper', 'm', 'Copper is a metal used in electric wires.'], ['Aluminium', 'm', 'Aluminium is a metal: think of aluminium foil.'], ['Gold', 'm', 'Gold is one of the most malleable and ductile metals.'], ['Silver', 'm', 'Silver is a metal: thin silver foil is put on sweets.'], ['Magnesium', 'm', 'Magnesium is a metal. Its oxide is basic.'], ['Sodium', 'm', 'Sodium is a metal, though it is soft enough to cut with a knife.'], ['Mercury', 'm', 'Mercury is a metal, though it is liquid at room temperature.'], ['Zinc', 'm', 'Zinc is a metal used to coat iron (galvanisation).'],
    ['Sulfur', 'n', 'Sulfur is a non-metal: dull, brittle, and its oxide is acidic.'], ['Oxygen', 'n', 'Oxygen is a non-metal. We breathe it in.'], ['Carbon', 'n', 'Carbon is a non-metal, the building block of all life forms.'], ['Nitrogen', 'n', 'Nitrogen is a non-metal used in fertilisers.'], ['Chlorine', 'n', 'Chlorine is a non-metal used to purify water.'], ['Iodine', 'n', 'Iodine is a non-metal. Its solution is an antiseptic.'], ['Phosphorus', 'n', 'Phosphorus is a non-metal. It is stored in water.'], ['Hydrogen', 'n', 'Hydrogen is a non-metal.'],
    ['Wood', 'x', 'Wood is not an element, so it is neither a metal nor a non-metal.'], ['Plastic', 'x', 'Plastic is not an element, so it is neither.'], ['Glass', 'x', 'Glass is not an element, so it is neither.'], ['Rubber', 'x', 'Rubber is not an element, so it is neither.'], ['Paper', 'x', 'Paper is not an element, so it is neither.']];
  var labSort = {
    id: 'sort', icon: '🗂️', title: 'Sorting game', desc: 'Tap a material, then tap the box where it belongs: metal, non-metal, or neither.',
    html: function () {
      return '<div class="oc-ctl"><label>Materials to sort</label></div><div class="s7-drop" data-pool style="border-style:solid"></div>' +
        '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:10px;margin-top:12px">' + [['m', '🔩 Metals'], ['n', '💨 Non-metals'], ['x', '🪵 Neither (not an element)']].map(function (b) { return '<div><b style="color:#0E3A8A;font-size:14px">' + b[1] + '</b><div class="s7-drop" data-bin="' + b[0] + '" role="button" tabindex="0" style="cursor:pointer;min-height:90px"></div></div>'; }).join('') + '</div>' +
        '<div data-msg class="oc-note" style="margin-top:10px">Tap a material to pick it up.</div><div class="oc-ctl"><span data-sc class="oc-small"></span><button type="button" class="s7-btn" data-new="1">🔁 New round</button></div>';
    },
    init: function (root) {
      var items, sel, placed, wrong, miss;
      function q(s) { return root.querySelector(s); }
      function say(cls, s) { var m = q('[data-msg]'); m.className = cls; m.innerHTML = s; }
      function score() { q('[data-sc]').textContent = 'Placed ' + placed + ' of ' + items.length + ' · wrong taps: ' + wrong; }
      function start() {
        var a = POOL.slice(), i, j, x; for (i = a.length - 1; i > 0; i--) { j = Math.floor(Math.random() * (i + 1)); x = a[i]; a[i] = a[j]; a[j] = x; }
        items = a.slice(0, 12); sel = null; placed = 0; wrong = 0; miss = {};
        q('[data-pool]').innerHTML = items.map(function (it, k) { return '<button type="button" class="s7-chipx" data-it="' + k + '">' + it[0] + '</button>'; }).join('');
        [].slice.call(root.querySelectorAll('[data-bin]')).forEach(function (b) { b.innerHTML = ''; });
        say('oc-note', 'Tap a material to pick it up.'); score();
      }
      function place(bin) {
        if (sel === null) return say('oc-note', 'First tap a material in the top box, then tap a box here.');
        var it = items[sel], chip = q('[data-it="' + sel + '"]');
        if (it[1] === bin.getAttribute('data-bin')) {
          chip.className = 's7-chipx ok'; chip.disabled = true; bin.appendChild(chip); placed++; sel = null;
          if (placed === items.length) { var first = items.length - Object.keys(miss).length; say('oc-good', '🎉 All sorted. You placed <b>' + first + ' of ' + items.length + '</b> correctly on the first try. ' + (first === items.length ? 'Perfect round.' : 'Play a new round to beat that.')); }
          else say('oc-good', '✅ ' + it[2]);
        } else { wrong++; miss[sel] = 1; chip.className = 's7-chipx no'; say('oc-alert', '❌ Not that box. Hint: ' + (it[1] === 'x' ? 'is it an element at all?' : it[1] === 'm' ? 'think of shine, wires, sheets and a ringing sound.' : 'it is an element, but it does not behave like iron or copper.') + ' Tap the right box.'); }
        score();
      }
      root.addEventListener('click', function (ev) {
        var b = ev.target.closest('[data-it],[data-bin],[data-new]'); if (!b || !root.contains(b)) return;
        if (b.hasAttribute('data-new')) return start();
        if (b.hasAttribute('data-it')) {
          if (b.disabled) return;
          [].slice.call(root.querySelectorAll('[data-pool] .s7-chipx')).forEach(function (x) { x.className = 's7-chipx'; });
          sel = +b.getAttribute('data-it'); b.className = 's7-chipx sel'; return say('oc-note', '<b>' + items[sel][0] + '</b> picked. Now tap the box where it belongs.');
        }
        place(b);
      });
      root.addEventListener('keydown', function (ev) { if ((ev.key === 'Enter' || ev.key === ' ') && ev.target.hasAttribute && ev.target.hasAttribute('data-bin')) { ev.preventDefault(); place(ev.target); } });
      start();
    }
  };

  var SUBS = [
    { id: 'mg', name: 'Magnesium ribbon', kind: 'a metal', res: 'b', burn: 'It burns with a dazzling white flame and leaves a white powder: <b>magnesium oxide</b>.', sol: 'The powder is stirred with a few drops of warm water.', end: 'Red litmus turns <b>blue</b>, so the solution is <b>basic</b>. Oxides of metals are generally basic.' },
    { id: 's', name: 'Sulfur powder', kind: 'a non-metal', res: 'a', burn: 'It burns in the gas jar and forms a gas: <b>sulfur dioxide</b>.', sol: 'Water is added and the jar is shaken. The gas dissolves to form <b>sulfurous acid</b>.', end: 'Blue litmus turns <b>red</b>, so the solution is <b>acidic</b>. Oxides of non-metals are acidic.' },
    { id: 'c', name: 'Charcoal (going further)', kind: 'mostly carbon, a non-metal', res: 'a', burn: 'It glows red and forms a gas: <b>carbon dioxide</b>.', sol: 'Water is added and the jar is shaken. A little of the gas dissolves.', end: 'Blue litmus slowly turns <b>light red</b>: the solution is <b>weakly acidic</b>. This fits the rule for non-metal oxides. (Going further: this is not in your chapter.)' }
  ];
  function oxSvg(s, st) {
    var o = '', x = 170, isMg = s.id === 'mg', cap = ['Step 1: the substance', 'Step 2: burning in air', 'Step 3: water added', 'Step 4: litmus test'][st];
    o += t(170, 26, cap, 14, N, 'm', 1);
    if (isMg) {
      if (st === 0) o += l(x - 50, 150, x + 30, 90, '#9aa3b5', 6) + t(x, 190, 'magnesium ribbon', 13, N, 'm');
      else if (st === 1) o += l(x - 50, 150, x - 5, 116, '#9aa3b5', 6) + rays(x + 6, 96, 26, 12, Y) + fl(x + 6, 96, 24, '#fff', Y) + p('M' + (x + 30) + ' 168 q16 -22 32 0 Z', '#fff', '#8f99a8', 1.5) + t(x, 196, 'white flame, white powder', 13, N, 'm');
      else o += p('M' + (x - 60) + ' 130 Q' + x + ' 180 ' + (x + 60) + ' 130 Z', '#cfe6fb', N, 2.5) + p('M' + (x - 18) + ' 150 q18 -18 36 0 Z', '#fff', '#8f99a8', 1.5) + t(x, 196, 'magnesium oxide in water', 13, N, 'm');
    } else {
      o += r(x - 45, 60, 90, 110, '#eef3ff', N, 8, 2.5) + l(x - 52, 60, x + 52, 60, N, 4);
      if (st < 2) o += l(x, 44, x, 132, '#5b6472', 3) + r(x - 14, 132, 28, 7, '#5b6472') + (s.id === 's' ? r(x - 11, 126, 22, 6, Y) : e(x, 127, 11, 6, CO));
      if (st === 1) o += (s.id === 's' ? fl(x, 108, 16, K, BL) : c(x, 126, 8, O)) ;
      if (st >= 1) o += c(x - 28, 80, 4, '#9aa3b5') + c(x + 26, 92, 4, '#9aa3b5') + c(x - 22, 112, 4, '#9aa3b5') + c(x + 30, 126, 4, '#9aa3b5') + c(x + 14, 74, 4, '#9aa3b5');
      if (st >= 2) o += r(x - 43, 130, 86, 38, '#cfe6fb', null, 6);
      o += t(x, 196, st === 0 ? (s.id === 's' ? 'sulfur in a deflagrating spoon' : 'charcoal in a deflagrating spoon') : st === 1 ? (s.id === 's' ? 'sulfur dioxide gas forms' : 'carbon dioxide gas forms') : 'gas dissolved in water', 13, N, 'm');
    }
    var red2 = st === 3 && s.res === 'b' ? BL : R, blue2 = st === 3 && s.res === 'a' ? (s.id === 'c' ? '#d98a8a' : R) : BL;
    o += l(340, 40, 340, 200, '#c9d4ee', 1.5, '5 5') + t(450, 26, 'Litmus papers', 14, N, 'm', 1) +
      r(400, 50, 20, 50, R, N, 0, 1.5) + r(400, 100, 20, 50, red2, N, 0, 1.5) + r(480, 50, 20, 50, BL, N, 0, 1.5) + r(480, 100, 20, 50, blue2, N, 0, 1.5) +
      t(410, 170, 'red', 13, R, 'm', 1) + t(490, 170, 'blue', 13, BL, 'm', 1) + t(450, 196, st === 3 ? 'lower half was dipped' : 'not dipped yet', 13, N, 'm');
    return labSvg(560, 214, o);
  }
  var labOxide = {
    id: 'oxide', icon: '🧪', title: 'Oxide tester', desc: 'Burn a substance, dissolve what forms, predict the litmus result, then test. A model: in real life only your teacher does this.',
    html: function () {
      return '<div class="oc-ctl"><label>1. Choose a substance</label>' + SUBS.map(function (s) { return '<button type="button" class="s7-btn" data-s="' + s.id + '">' + s.name + '</button>'; }).join('') + '</div>' +
        '<div class="oc-ctl"><label>2. Do the steps</label><button type="button" class="s7-btn" data-go="1">🔥 Burn in air</button><button type="button" class="s7-btn" data-go="2">💧 Add water</button></div>' +
        '<div class="oc-ctl"><label>3. Predict the litmus test</label><button type="button" class="s7-chipx" data-pr="b">Red litmus turns blue (basic)</button><button type="button" class="s7-chipx" data-pr="a">Blue litmus turns red (acidic)</button><button type="button" class="s7-chipx" data-pr="n">No change (neutral)</button></div>' +
        '<div data-stage></div><div data-msg class="oc-note"></div><div class="oc-ctl"><span data-sc class="oc-small"></span><button type="button" class="s7-btn" data-reset="1">🔁 Start again</button></div>';
    },
    init: function (root) {
      var s = null, st = 0, pick = null, res = {};
      function q(x) { return root.querySelector(x); }
      function each(x, f) { [].slice.call(root.querySelectorAll(x)).forEach(f); }
      function draw() {
        var msg = q('[data-msg]'), n = Object.keys(res).length, ok = 0, k;
        for (k in res) if (res[k]) ok++;
        each('[data-s]', function (b) { b.classList.toggle('on', !!s && b.getAttribute('data-s') === s.id); });
        each('[data-go]', function (b) { var on = !!s && st === +b.getAttribute('data-go') - 1; b.disabled = !on; b.style.opacity = on ? 1 : 0.45; });
        each('[data-pr]', function (b) { var v = b.getAttribute('data-pr'), on = !!s && st === 2; b.disabled = !on; b.style.opacity = on || st === 3 ? 1 : 0.45; b.className = 's7-chipx' + (st === 3 ? (v === s.res ? ' ok' : v === pick ? ' no' : '') : ''); });
        q('[data-stage]').innerHTML = s ? oxSvg(s, st) : '';
        msg.className = 'oc-note';
        if (!s) msg.innerHTML = 'Choose a substance to begin.';
        else if (st === 0) msg.innerHTML = '<b>' + s.name + '</b> is ' + s.kind + '. Press <b>Burn in air</b>.';
        else if (st === 1) msg.innerHTML = s.burn + ' Now press <b>Add water</b>.';
        else if (st === 2) msg.innerHTML = s.sol + ' Before testing, <b>predict</b> what the litmus papers will show.';
        else { msg.className = pick === s.res ? 'oc-good' : 'oc-alert'; msg.innerHTML = (pick === s.res ? '✅ Good prediction. ' : '❌ Not quite. ') + s.end + (n === SUBS.length ? '<br><b>All three tested.</b> Metal oxide: basic. Non-metal oxides: acidic.' : ' Choose another substance.'); }
        q('[data-sc]').textContent = 'Predictions right: ' + ok + ' of ' + n;
      }
      root.addEventListener('click', function (ev) {
        var b = ev.target.closest('[data-s],[data-go],[data-pr],[data-reset]'), i; if (!b || !root.contains(b) || b.disabled) return;
        if (b.hasAttribute('data-s')) { for (i = 0; i < SUBS.length; i++) if (SUBS[i].id === b.getAttribute('data-s')) s = SUBS[i]; st = 0; pick = null; }
        else if (b.hasAttribute('data-go')) st = +b.getAttribute('data-go');
        else if (b.hasAttribute('data-pr')) { if (st !== 2) return; pick = b.getAttribute('data-pr'); st = 3; if (res[s.id] === undefined) res[s.id] = pick === s.res; }
        else { s = null; st = 0; pick = null; res = {}; }
        draw();
      });
      draw();
    }
  };

  window.SCI7 = {
    id: 'ch4',
    big: 'Materials like iron, copper and gold share a set of properties: they shine, bend into sheets and wires, ring when struck and carry heat and electricity. We call them <b>metals</b>. Materials like sulfur and oxygen behave very differently: they are <b>non-metals</b>, and we need both kinds every day.',
    learn: [
      'Tell a metal from a non-metal by testing its properties.',
      'Use the words lustre, malleable, ductile, sonorous and brittle correctly.',
      'Explain why cooking pans are metal but their handles are not.',
      'Find out what iron needs in order to rust, and how to stop it.',
      'See why metal oxides are basic and non-metal oxides are acidic.',
      'Know why wood, plastic and glass are neither metals nor non-metals.',
      'Name non-metals that life depends on, such as oxygen and carbon.'
    ],
    facts: [['🥇', '2 km', 'length of wire that 1 gram of gold can be drawn into'], ['🗼', '1600+ years', 'age of the Iron Pillar of Delhi, which has barely any rust'], ['🧱', '118', 'elements are known at present'], ['🌡️', 'Mercury', 'a metal that is liquid at room temperature']],
    topics: [
      { id: 'malleable', icon: '🔨', name: 'Lustre, hardness and malleability',
        idea: 'An ironsmith heats iron until it is red hot and beats it into the shape of an axe. Iron does not break under the hammer: it spreads out. Shiny, hard materials that can be beaten into thin sheets are metals.',
        points: ['Copper, aluminium and iron are <b>lustrous</b> (shiny) and hard. This shine is called metallic lustre.', 'A material that can be beaten into thin sheets is <b>malleable</b>. Gold and silver are the most malleable metals.', 'Coal and sulfur break into pieces when hammered. They are <b>brittle</b>.', 'Wood does not flatten into a sheet and does not break into pieces: it is neither malleable nor brittle.', 'Not every metal is hard: sodium and potassium can be cut with a knife, and mercury is a liquid.'],
        svg: T1,
        tryit: 'Tear off a small piece of aluminium kitchen foil. Crumple it, then press it flat again with your thumb. It bends and flattens without breaking into bits. Now snap a piece of chalk gently: it breaks, because chalk is brittle.',
        ask: ['Thin silver foil is placed on some sweets. Which property of silver makes this possible?', 'Malleability. Silver can be beaten into sheets so thin that they are almost as light as paper.'] },
      { id: 'ductile', icon: '🧵', name: 'Ductility and sonority',
        idea: 'Metals can be pulled into long, thin wires. They also give a clear ringing sound when struck or dropped. Coal and wood can do neither.',
        points: ['The property of being drawn into wires is called <b>ductility</b>. It is mainly found in metals.', 'Copper and aluminium wires carry electricity. Metal wires are also used in the veena, sitar, violin and guitar.', 'Steel wire ropes are strong enough to hold up suspension bridges and to lift loads in cranes.', 'A metal spoon or coin rings when it falls. This property is <b>sonority</b>, and metals are <b>sonorous</b>.', 'School bells and ghungroos are made of metal for this reason.'],
        svg: T2,
        tryit: 'Hold a steel spoon and a wooden spoon about a hand-width above a doormat or folded towel and let them drop, one at a time. Listen. Which one rings and which one gives a dull sound?',
        ask: ['Why are temple bells never made of wood?', 'Wood is not sonorous: it gives only a dull sound when struck. Metals are sonorous, so a metal bell rings loudly and clearly.'] },
      { id: 'heat', icon: '🔥', name: 'Conduction of heat',
        idea: 'Dip a metal spoon and a wooden spoon in the same hot water. After a few minutes the top of the metal spoon feels hot, but the wooden one does not. Heat has travelled along the metal.',
        points: ['The transfer of heat from one point of a material to another is called <b>conduction</b>.', 'Materials that transfer heat are called conductors. Metals are <b>good conductors of heat</b>.', 'Wood is a <b>poor conductor of heat</b>.', 'That is why cooking vessels are made of metal, while their handles are made of wood or other materials that do not conduct heat.'],
        svg: T3,
        tryit: 'Fill a glass with warm tap water (not boiling). Stand a steel spoon and a wooden or plastic spoon in it. After two minutes, touch the top of each spoon. Which one has warmed up?',
        ask: ['A steel kadhai often has handles covered with wood or plastic. Why?', 'Steel conducts heat well, so a bare steel handle would get too hot to hold. Wood and plastic are poor conductors of heat, so the handle stays cool enough to touch.'] },
      { id: 'electric', icon: '⚡', name: 'Conduction of electricity',
        idea: 'Put different objects in the gap of a tester circuit. With some objects the bulb glows, with others it stays dark. Every object that makes the bulb glow turns out to be a metal.',
        points: ['Aluminium foil, an iron nail and a copper wire make the bulb glow.', 'Sulfur, coal, dry wood, stone, a rubber eraser and nylon rope do not.', 'Materials that let electricity flow through them easily are <b>good conductors of electricity</b>.', 'Materials that do not let electricity pass are <b>poor conductors of electricity</b>.', 'Plastic screwdriver handles and rubber gloves protect an electrician from electric shock.'],
        svg: T4,
        tryit: 'Without touching any socket or plug point, look around your home and list five places where a metal part is covered with plastic or rubber (wire covers, plug bodies, tool handles). What job is the covering doing?',
        ask: ['Why is the wire inside a cable made of copper but its covering made of plastic?', 'Copper is a good conductor, so electricity flows through it easily. Plastic is a poor conductor, so it stops the electricity from reaching your hand.'] },
      { id: 'rust', icon: '🧫', name: 'Iron in air and water: rusting',
        idea: 'Iron objects left in the open get a brown deposit called rust. An experiment with three bottles shows what iron needs to rust: water and air together.',
        points: ['Nail in dry air only: no rust. Nail in boiled water under a layer of oil (no air): no rust.', 'Nail in contact with both water and air: brown <b>rust</b> forms. So moist air causes <b>rusting</b>.', 'Copper slowly gets a green coating and silver a black coating. The slow damage of metal surfaces by air, water or other substances is called <b>corrosion</b>.', 'Rusting is prevented by painting, oiling, greasing, or coating iron with zinc (<b>galvanisation</b>).', 'The Iron Pillar of Delhi, over 1600 years old, has barely any rust: proof of the skill of ancient Indian metal workers.'],
        svg: T5,
        tryit: 'Take three iron paper clips or washers. Keep one dry in a closed jar, put one in a saucer with a little water, and rub cooking oil on the third before putting it in another saucer of water. Look at them every day for a week.',
        ask: ['Why do iron gates and grills rust faster in the monsoon?', 'Rusting needs both water and air. In the monsoon the air is very moist and the iron often stays wet, so rust forms quickly unless the iron is painted.'] },
      { id: 'metaloxide', icon: '✨', name: 'Metals and oxygen: basic oxides',
        idea: 'A magnesium ribbon burns in air with a dazzling white flame and leaves a white powder. The powder is magnesium oxide. Mixed with water, it turns red litmus blue.',
        points: ['Magnesium + oxygen (from air) → <b>magnesium oxide</b>, a white powder.', 'The solution of magnesium oxide in water turns red litmus blue, so it is <b>basic</b>.', 'Generally, oxides of metals are basic in nature.', 'Sodium reacts vigorously with oxygen and water and gives out a lot of heat, so it is stored in kerosene.', 'This burning is a teacher demonstration: the flame is too bright to look at closely.'],
        svg: T6,
        ask: ['Sodium is a metal. What would you expect the nature of its oxide to be?', 'Basic. Oxides of metals are generally basic, so a solution of sodium oxide would turn red litmus blue.'] },
      { id: 'nonmetal', icon: '🟡', name: 'Non-metals behave differently',
        idea: 'Sulfur burns in air to form a gas, sulfur dioxide. When this gas dissolves in water, the solution turns blue litmus red. Sulfur itself does not react with water at all.',
        points: ['Sulfur + oxygen → <b>sulfur dioxide</b> gas. Sulfur dioxide + water → <b>sulfurous acid</b>.', 'Oxides of non-metals are <b>acidic</b> in nature.', 'Non-metals such as sulfur and phosphorus are usually soft and dull. They are not malleable, ductile or sonorous, and are poor conductors of heat and electricity.', 'Generally, non-metals do not react with water. Phosphorus is even stored in water, because it catches fire in air.', 'Burning sulfur gives off a harmful gas, so only a teacher does this, in a well-ventilated place.'],
        svg: T7,
        ask: ['Zinc is used to coat iron and protect it from rust. Sulfur does not react with water, so could a sulfur coating do the same job?', 'No. Sulfur is brittle and not malleable, so it cannot be spread as a thin, strong layer on iron. It would crack and fall off, letting air and water reach the iron.'] },
      { id: 'uses', icon: '🌱', name: 'Elements, and why non-metals matter',
        idea: 'Metals and non-metals are two groups of elements. An element is a substance that cannot be broken down into simpler substances. Metals are easy to notice, but life itself runs on non-metals.',
        points: ['118 elements are known at present. They are the building blocks of all matter.', '<b>Oxygen</b>: we breathe it in. <b>Carbon</b>: the building block of all life forms, found in proteins, fats and carbohydrates.', '<b>Nitrogen</b>: used to make fertilisers; plants need it to grow. <b>Chlorine</b>: used to purify water. <b>Iodine</b>: its solution is an antiseptic for wounds.', 'Wood, plastic, glass, rubber and paper are <b>not elements</b>, so they are not called metals or non-metals.', 'In India, metals such as iron and aluminium are recycled to cut down waste.'],
        svg: T8,
        tryit: 'Go on a non-metal hunt at home. Find the word "iodised" on a salt packet, look at a pencil lead or a piece of charcoal (carbon), and take a deep breath (oxygen). Write down what each non-metal is doing for you.',
        ask: ['A plastic scale does not conduct electricity and is not lustrous. Is plastic a non-metal?', 'No. Metals and non-metals are groups of elements, and plastic is not an element. So plastic is neither a metal nor a non-metal, even though it shares some properties with non-metals.'] }
    ],
    pics: [
      { title: 'Metals and non-metals at a glance', svg: P1, cap: 'Eight tests that separate metals from non-metals.' },
      { title: 'The three-bottle rusting experiment', svg: P2, cap: 'Only the nail that meets both water and air rusts.' },
      { title: 'Two burnings, two opposite oxides', svg: P3, cap: 'Magnesium gives a basic oxide; sulfur gives an acidic one.' },
      { title: 'Property to use', svg: P4, cap: 'Each use of a metal depends on one of its properties.' },
      { title: 'Metal, non-metal, or neither?', svg: P5, cap: 'Only elements are sorted into metals and non-metals.' }
    ],
    labs: [labTester, labRust, labSort, labOxide],
    quiz: [
      { q: 'Which property allows a metal to be beaten into thin sheets?', o: ['Ductility', 'Malleability', 'Sonority', 'Lustre'], a: 1, l: 1, why: 'Malleability is the property of being beaten into thin sheets, as in aluminium foil. Ductility is about wires, not sheets.' },
      { q: 'A piece of coal is hit with a hammer and breaks into small pieces. Coal is therefore…', o: ['brittle', 'malleable', 'ductile', 'sonorous'], a: 0, l: 1, why: 'A material that breaks into pieces when hammered is brittle. A malleable material would spread into a sheet instead.' },
      { q: 'What happens when a block of wood is beaten with a hammer in Activity 4.1?', o: ['It flattens into a thin sheet', 'It breaks into small pieces like coal', 'It turns lustrous', 'It neither flattens into a sheet nor breaks into pieces'], a: 3, l: 1, why: 'Wood is neither malleable nor brittle. It does not behave like a metal or like coal and sulfur under the hammer.' },
      { q: 'One gram of gold can be drawn into a wire about how long?', o: ['2 metres', '20 metres', '2 kilometres', '200 kilometres'], a: 2, l: 1, why: 'Gold is so ductile that one gram can be drawn into a wire about 2 kilometres long.' },
      { q: 'A school bell is made of metal mainly because metals are…', o: ['good conductors of heat', 'sonorous', 'malleable', 'lustrous'], a: 1, l: 1, why: 'Sonorous materials give a ringing sound when struck. That clear ring is exactly what a bell needs.' },
      { q: 'A metal spoon and a wooden spoon stand in the same hot water for a few minutes. What do you find?', o: ['Both tops are equally hot', 'The wooden spoon top is hotter', 'The metal spoon top is hotter', 'Neither spoon warms at all'], a: 2, l: 1, why: 'Metal is a good conductor of heat, so heat travels up the metal spoon. Wood conducts heat poorly, so its top stays much cooler.' },
      { q: 'Spot the mistake: "Copper vessels are used for boiling water because copper is a good conductor of electricity."', o: ['Copper is not a metal', 'The reason should be that copper is a good conductor of heat', 'Copper vessels cannot hold water', 'Copper is a poor conductor of electricity'], a: 1, l: 2, why: 'Copper does conduct electricity, but that is not why we cook in it. A vessel must pass heat from the flame to the water, so heat conduction is the right reason.' },
      { q: 'Why does an electrician use a screwdriver with a plastic handle?', o: ['Plastic is a poor conductor of electricity', 'Plastic is sonorous', 'Plastic is a good conductor of heat', 'Plastic is malleable'], a: 0, l: 1, why: 'Plastic does not let electricity pass, so it protects the electrician from an electric shock.' },
      { q: 'Which object, placed in the gap of a tester circuit, will make the bulb glow?', o: ['A rubber eraser', 'A piece of dry wood', 'A piece of nylon rope', 'A piece of aluminium foil'], a: 3, l: 1, why: 'Aluminium is a metal and a good conductor of electricity. Rubber, dry wood and nylon are poor conductors.' },
      { q: 'Bottle A: nail in dry air. Bottle B: nail in boiled water under oil. Bottle C: nail half in water, open to air. After 10 days, which nail has rust?', o: ['Only the nail in A', 'Only the nail in B', 'Only the nail in C', 'The nails in A and B'], a: 2, l: 2, why: 'Rusting needs both water and air. Only bottle C gives the nail both, so only that nail rusts.' },
      { q: 'In the rusting experiment, why is a layer of oil poured over the boiled water in bottle B?', o: ['To make the nail shine', 'To stop air from dissolving in the water', 'To heat the water', 'To make the nail rust faster'], a: 1, l: 2, why: 'Boiling removes dissolved gases from the water, and the oil layer stops air from dissolving in it again. So the nail meets water but no air.' },
      { q: 'What is the job of the silica gel in bottle A?', o: ['It keeps the air dry', 'It removes the air', 'It gives out oxygen', 'It coats the nail with zinc'], a: 0, l: 1, why: 'Silica gel takes up moisture and keeps the air dry. The same small pouches are found in shoe boxes and medicine bottles.' },
      { q: 'A copper vessel slowly gets a green coating and silver jewellery turns black. This gradual damage of metal surfaces is called…', o: ['galvanisation', 'conduction', 'corrosion', 'sonority'], a: 2, l: 1, why: 'Corrosion is the gradual deterioration of metal surfaces caused by air, water or other substances. Rusting of iron is one example.' },
      { q: 'What is galvanisation?', o: ['Beating iron into sheets', 'Painting iron with oil paint', 'Drawing iron into wires', 'Applying a protective layer of zinc on iron'], a: 3, l: 1, why: 'In galvanisation a layer of zinc is put on iron. It keeps air and water away from the iron, so the iron does not rust.' },
      { q: 'When a magnesium ribbon burns in air, the white powder left behind is…', o: ['magnesium oxide', 'sulfur dioxide', 'rust', 'silica gel'], a: 0, l: 1, why: 'Magnesium combines with oxygen from the air to form magnesium oxide, a white powder.' },
      { q: 'The white powder from burnt magnesium is stirred with water. What does this solution do to litmus paper?', o: ['Turns blue litmus red', 'Turns red litmus blue', 'Turns both papers green', 'Changes neither paper'], a: 1, l: 2, why: 'Magnesium oxide in water is basic, and bases turn red litmus blue. Oxides of metals are generally basic.' },
      { q: 'Why is sodium metal stored in kerosene?', o: ['Kerosene makes it shinier', 'It dissolves in water without reacting', 'It reacts vigorously with oxygen and water', 'It is a liquid at room temperature'], a: 2, l: 1, why: 'Sodium reacts vigorously with oxygen and water, giving out a lot of heat. Kerosene keeps air and moisture away from it.' },
      { q: 'Sulfur is burnt in a gas jar and a little water is shaken with the gas formed. The solution will…', o: ['turn red litmus blue', 'have no effect on litmus', 'turn into rust', 'turn blue litmus red'], a: 3, l: 2, why: 'Sulfur dioxide dissolves in water to form sulfurous acid. Acids turn blue litmus red, and oxides of non-metals are acidic.' },
      { q: 'Which of these is NOT classified as a metal or a non-metal?', o: ['Wood', 'Oxygen', 'Sulfur', 'Iron'], a: 0, l: 2, why: 'Metals and non-metals are groups of elements. Wood is not an element, so it is neither. Oxygen and sulfur are non-metals and iron is a metal.' },
      { q: 'Which non-metal is commonly used to purify water?', o: ['Nitrogen', 'Chlorine', 'Carbon', 'Iodine'], a: 1, l: 1, why: 'Chlorine is used in water purification. Nitrogen goes into fertilisers, and iodine solution is an antiseptic.' },
      { q: 'Which metal is found in a liquid state at room temperature?', o: ['Sodium', 'Aluminium', 'Mercury', 'Magnesium'], a: 2, l: 1, why: 'Mercury is a metal that is liquid at room temperature. Sodium is soft, but it is still a solid.' },
      { q: 'Three iron nails are dipped, one each, in oil, in water and in vinegar, and left in the open. Which nail will not rust?', o: ['The nail dipped in water', 'The nail dipped in vinegar', 'All three will rust equally', 'The nail dipped in oil'], a: 3, l: 2, why: 'Oil forms a layer on the iron that keeps water and air away, so that nail does not rust. Water and vinegar both leave the iron wet and open to air.' },
      { q: 'Very thin silver foil is placed on some sweets. Which property of silver makes such foil possible?', o: ['Ductility', 'Sonority', 'Malleability', 'Conduction of heat'], a: 2, l: 2, why: 'Silver is highly malleable, so it can be beaten into sheets almost as thin and light as paper.' },
      { q: 'A steel kadhai has handles covered with wood. Why?', o: ['Wood is a poor conductor of heat, so the handle stays cool enough to hold', 'Wood is a good conductor of heat, so the food cooks faster', 'Wood is sonorous, so the kadhai rings less', 'Wood keeps the steel from rusting'], a: 0, l: 2, why: 'Steel conducts heat well, so a bare handle would get too hot. Wood is a poor conductor of heat.' },
      { q: 'Iron gates and grills rust faster in the monsoon mainly because', o: ['there is less air around in the monsoon', 'rainwater puts a layer of zinc on iron', 'the paint on iron works better in the rain', 'the air is moist, so the iron gets both water and air'], a: 3, l: 2, why: 'Rusting needs water and air together. In the monsoon the air is moist and the iron often stays wet.' },
      { q: 'Material Y is dull and breaks into pieces when hammered. It does not make a tester bulb glow. It burns to form a gas, and the solution of this gas in water turns blue litmus red. Which of these could Y be?', o: ['Magnesium', 'Sulfur', 'Iron', 'Aluminium'], a: 1, l: 3, why: 'Y is brittle, a poor conductor and forms an acidic oxide, so it is a non-metal. Sulfur fits. The other three are metals.' },
      { q: 'The oxide of element Z, mixed with water, turns red litmus blue. Which other property is Z most likely to have?', o: ['It can be beaten into thin sheets', 'It breaks into pieces when hammered', 'It does not let electricity pass', 'It gives a dull sound when struck'], a: 0, l: 3, why: 'A basic oxide tells us Z is most likely a metal. Metals are generally malleable, good conductors and sonorous.' },
      { q: 'Rohan says: "A plastic scale is dull and does not conduct electricity, so plastic is a non-metal." What is wrong with this?', o: ['Plastic is actually a good conductor of electricity', 'Plastic is a metal, because it can be bent', 'Plastic is not an element, and only elements are sorted into metals and non-metals', 'Plastic is lustrous, so it cannot be a non-metal'], a: 2, l: 3, why: 'Metals and non-metals are groups of elements. Plastic shares some properties with non-metals, but it is not an element.' },
      { q: 'In the rusting experiment, the nail in bottle B lies fully under boiled water with a layer of oil on top, and it does not rust. What does this result show?', o: ['Air without water is enough to make iron rust', 'Oil makes iron rust more slowly than zinc does', 'Iron can never rust when it is under water', 'Water without air is not enough to make iron rust'], a: 3, l: 3, why: 'Bottle B has water but no air, and there is no rust. So water alone does not cause rusting: air is needed too.' },
      { q: 'Priya repeats bottle B with boiled water but forgets the layer of oil and leaves the bottle open. After many days the nail has rust. What is the best explanation?', o: ['Boiled water can rust iron all by itself', 'Air slowly dissolved in the water again, so the nail had both water and air', 'Boiling adds zinc to the water', 'The glass of the bottle reacted with the nail'], a: 1, l: 3, why: 'Boiling removes dissolved air, and the oil layer keeps new air out. Without the oil, air gets back into the water and the nail rusts.' },
      { q: 'Zinc is coated on iron to stop rusting. Sulfur does not react with water, yet a coating of sulfur could not do the same job. Why?', o: ['Sulfur is brittle, so the layer would crack and let air and water reach the iron', 'Sulfur is a good conductor of electricity', 'Sulfur is too lustrous to stick to iron', 'Sulfur reacts vigorously with water'], a: 0, l: 3, why: 'Sulfur is not malleable. It cannot be spread as a thin, strong layer, so it would crack and fall off.' },
      { q: 'Sodium is stored in kerosene, but phosphorus is stored in water. Which statement explains both?', o: ['Both react with water, and neither reacts with air', 'Sodium is a non-metal and phosphorus is a metal', 'Sodium reacts with air and with water, while phosphorus catches fire in air but does not react with water', 'Kerosene and water both make these substances harder'], a: 2, l: 3, why: 'Sodium reacts vigorously with oxygen and water, so kerosene keeps both away. Phosphorus catches fire in air, and non-metals generally do not react with water, so water keeps the air away safely.' },
      { q: 'Copper is used for the wire inside a cable and also for cooking vessels. Which pair of properties explains these two uses, in that order?', o: ['Good conductor of heat, then sonorous', 'Lustrous, then good conductor of electricity', 'Sonorous, then lustrous', 'Good conductor of electricity, then good conductor of heat'], a: 3, l: 3, why: 'A cable wire must let electricity flow easily. A cooking vessel must pass heat from the flame to the food.' },
      { q: 'Steel wire ropes hold up a suspension bridge, and ghungroos ring when a dancer moves. Which pair of properties do these two uses depend on, in that order?', o: ['Malleability, then sonority', 'Ductility, then sonority', 'Sonority, then ductility', 'Ductility, then lustre'], a: 1, l: 3, why: 'Wires are made by drawing a metal out, which is ductility. The ringing sound of metal is sonority.' },
      { q: 'P makes the tester bulb glow and flattens when hammered. Q does not make the bulb glow and breaks into pieces when hammered. R does not make the bulb glow and neither flattens nor breaks. Which set could P, Q and R be?', o: ['P is aluminium, Q is coal, R is wood', 'P is coal, Q is aluminium, R is wood', 'P is wood, Q is coal, R is aluminium', 'P is aluminium, Q is wood, R is coal'], a: 0, l: 3, why: 'Aluminium is a metal: it conducts and is malleable. Coal is brittle and a poor conductor. Wood is a poor conductor and is neither malleable nor brittle.' }
    ],
    cards: [
      ['Malleability', 'The property by which a material can be beaten into thin sheets.'],
      ['Ductility', 'The property by which a material can be drawn into wires.'],
      ['Sonority', 'The property of metals of producing a ringing sound.'],
      ['What does brittle mean?', 'It breaks into pieces when hammered, like coal or sulfur.'],
      ['What two things does iron need to rust?', 'Water and air, together (moist air).'],
      ['Four ways to prevent rusting', 'Painting, oiling, greasing, and coating with zinc (galvanisation).'],
      ['Nature of metal oxides', 'Generally basic: they turn red litmus blue.'],
      ['Nature of non-metal oxides', 'Acidic: they turn blue litmus red.'],
      ['Magnesium + oxygen →', 'Magnesium oxide, a white powder.'],
      ['Where is sodium stored? Where is phosphorus stored?', 'Sodium in kerosene. Phosphorus in water.'],
      ['Why is wood not a non-metal?', 'Wood is not an element. Only elements are sorted into metals and non-metals.'],
      ['Name three useful non-metals', 'Oxygen (breathing), nitrogen (fertilisers), chlorine (water purification). Also carbon and iodine.']
    ],
    words: [
      ['Alloy', 'A mixture of two or more metals, or of a metal and a non-metal. Steel is iron mixed with carbon.'],
      ['Brittle', 'Breaks into pieces when hit, instead of flattening.'],
      ['Conduction', 'The transfer of heat from one point of a material to another.'],
      ['Corrosion', 'The slow damage of a metal surface by air, water or other substances.'],
      ['Ductility', 'The property of being drawn into wires.'],
      ['Element', 'A substance that cannot be broken down into simpler substances.'],
      ['Galvanisation', 'Putting a protective layer of zinc on iron to stop rusting.'],
      ['Good conductor', 'A material that lets heat or electricity pass through it easily.'],
      ['Lustre', 'Shine. The shine of metals is called metallic lustre.'],
      ['Malleability', 'The property of being beaten into thin sheets.'],
      ['Metal', 'An element that is generally hard, lustrous, malleable, ductile, sonorous and a good conductor of heat and electricity.'],
      ['Non-metal', 'An element that does not behave like a metal: usually dull, not malleable or ductile, and a poor conductor.'],
      ['Oxide', 'The substance formed when a material combines with oxygen, for example magnesium oxide.'],
      ['Poor conductor', 'A material that does not let heat or electricity pass through it easily.'],
      ['Rust', 'The brown deposit that forms on iron in moist air.'],
      ['Silica gel', 'A substance that keeps air dry. It comes in small pouches in shoe boxes and bottles.'],
      ['Sonorous', 'Able to make a ringing sound when struck.']
    ],
    mistakes: [
      'Malleable and ductile mean the same → Malleable means it can be beaten into sheets; ductile means it can be drawn into wires.',
      'Iron rusts in water alone → Iron needs both water and air: a nail under boiled water sealed with oil does not rust.',
      'Wood, plastic and glass are non-metals → They are not elements, so they are neither metals nor non-metals.',
      'All metals are hard solids → Sodium and potassium are soft enough to cut with a knife, and mercury is a liquid.',
      'Metal oxides are acidic → Metal oxides are generally basic (red litmus turns blue); non-metal oxides are acidic (blue litmus turns red).',
      'Non-metals are not important → We breathe oxygen, our bodies are built on carbon, and plants need nitrogen.'
    ]
  };
})();
