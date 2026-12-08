/* Science Studio Class 7, Chapter 5: Changes Around Us: Physical and Chemical. Data for science7_core.js. */
(function () {
  var NV = '#0E3A8A', OR = '#FF6B0A', GR = '#1F8B5C', RD = '#C23A3A', SK = '#5AA9E6', YL = '#F7C948', BR = '#a0522d', ROCK = '#8d7b6a', SAND = '#b9a58f';
  function n(x) { return Math.round(x * 10) / 10; }
  function S(w, h, label, body, bg) { return '<svg viewBox="0 0 ' + w + ' ' + h + '" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="' + label + '" font-family="Plus Jakarta Sans, Arial, sans-serif"><rect x="2" y="2" width="' + (w - 4) + '" height="' + (h - 4) + '" rx="16" fill="' + (bg || '#f4f7ff') + '"/>' + body + '</svg>'; }
  function T(x, y, s, o) { o = o || {}; return '<text x="' + x + '" y="' + y + '" font-size="' + (o.z || 12) + '" fill="' + (o.f || NV) + '"' + (o.a ? ' text-anchor="' + o.a + '"' : '') + (o.b ? ' font-weight="700"' : '') + (o.r ? ' transform="rotate(' + o.r + ')"' : '') + '>' + s + '</text>'; }
  function L(x1, y1, x2, y2, c, w, ex) { return '<line x1="' + n(x1) + '" y1="' + n(y1) + '" x2="' + n(x2) + '" y2="' + n(y2) + '" stroke="' + (c || NV) + '" stroke-width="' + (w || 1) + '"' + (ex || '') + '/>'; }
  function A(x1, y1, x2, y2, c, w) { var g = Math.atan2(y2 - y1, x2 - x1), h = 9; c = c || OR; return L(x1, y1, x2, y2, c, w || 2.5) + '<polygon points="' + n(x2 + 3 * Math.cos(g)) + ',' + n(y2 + 3 * Math.sin(g)) + ' ' + n(x2 - h * Math.cos(g - 0.5)) + ',' + n(y2 - h * Math.sin(g - 0.5)) + ' ' + n(x2 - h * Math.cos(g + 0.5)) + ',' + n(y2 - h * Math.sin(g + 0.5)) + '" fill="' + c + '"/>'; }
  function C(cx, cy, r, f, s, sw) { return '<circle cx="' + n(cx) + '" cy="' + n(cy) + '" r="' + n(r) + '" fill="' + (f || 'none') + '"' + (s ? ' stroke="' + s + '" stroke-width="' + (sw || 1.5) + '"' : '') + '/>'; }
  function R(x, y, w, h, f, s, rx, sw) { return '<rect x="' + n(x) + '" y="' + n(y) + '" width="' + n(w) + '" height="' + n(h) + '" fill="' + (f || 'none') + '"' + (s ? ' stroke="' + s + '" stroke-width="' + (sw || 1.5) + '"' : '') + (rx ? ' rx="' + rx + '"' : '') + '/>'; }
  function P(d, f, s, sw, ex) { return '<path d="' + d + '" fill="' + (f || 'none') + '"' + (s ? ' stroke="' + s + '" stroke-width="' + (sw || 1.5) + '"' : '') + (ex || '') + '/>'; }
  function PG(pts, f, s, sw) { return '<polygon points="' + pts + '" fill="' + (f || 'none') + '"' + (s ? ' stroke="' + s + '" stroke-width="' + (sw || 1.5) + '"' : '') + '/>'; }
  function flame(x, y, k) { /* tip at (x, y), height about 50k */
    return P('M' + x + ' ' + y + ' C' + n(x + 20 * k) + ' ' + n(y + 30 * k) + ' ' + n(x + 22 * k) + ' ' + n(y + 48 * k) + ' ' + x + ' ' + n(y + 70 * k) + ' C' + n(x - 22 * k) + ' ' + n(y + 48 * k) + ' ' + n(x - 20 * k) + ' ' + n(y + 30 * k) + ' ' + x + ' ' + y + 'Z', OR) +
      P('M' + x + ' ' + n(y + 28 * k) + ' C' + n(x + 9 * k) + ' ' + n(y + 42 * k) + ' ' + n(x + 10 * k) + ' ' + n(y + 54 * k) + ' ' + x + ' ' + n(y + 66 * k) + ' C' + n(x - 10 * k) + ' ' + n(y + 54 * k) + ' ' + n(x - 9 * k) + ' ' + n(y + 42 * k) + ' ' + x + ' ' + n(y + 28 * k) + 'Z', YL);
  }
  function numc(x, y, k, r) { r = r || 13; return C(x, y, r, NV) + T(x, y + 5, k, { z: 15, f: '#fff', b: 1, a: 'middle' }); }
  function shuf(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }

  /* ---------- topic pictures (360 x 260) ---------- */
  var t1 = S(360, 260, 'Three everyday changes: ice to water, bud to flower, yellow banana to spotted banana',
    T(180, 28, 'Spot the change', { z: 15, b: 1, a: 'middle' }) +
    R(50, 56, 34, 34, '#cfe8fb', NV, 4) + T(67, 106, 'ice', { a: 'middle' }) + A(112, 74, 160, 74) + '<ellipse cx="208" cy="84" rx="28" ry="8" fill="' + SK + '"/>' + T(208, 106, 'water', { a: 'middle' }) + T(252, 78, 'state changes', { b: 1, f: OR }) +
    L(67, 166, 67, 136, GR, 3) + '<ellipse cx="67" cy="130" rx="6" ry="10" fill="' + RD + '"/>' + T(67, 180, 'bud', { a: 'middle' }) + A(112, 146, 160, 146) +
    L(208, 166, 208, 144, GR, 3) + C(208, 122, 8, RD) + C(220, 132, 8, RD) + C(196, 132, 8, RD) + C(214, 144, 8, RD) + C(202, 144, 8, RD) + C(208, 134, 6, YL) + T(208, 180, 'flower', { a: 'middle' }) + T(252, 144, 'size and shape', { b: 1, f: OR }) + T(252, 159, 'change', { b: 1, f: OR }) +
    P('M46 200 Q68 226 94 204', 'none', YL, 11, ' stroke-linecap="round"') + T(70, 244, 'fresh banana', { a: 'middle' }) + A(112, 212, 160, 212) +
    P('M184 200 Q206 226 232 204', 'none', YL, 11, ' stroke-linecap="round"') + C(194, 208, 2.5, BR) + C(205, 214, 3, BR) + C(216, 212, 2.5, BR) + C(225, 207, 2, BR) + T(208, 244, 'after a few days', { a: 'middle' }) + T(252, 208, 'colour and smell', { b: 1, f: OR }) + T(252, 223, 'change', { b: 1, f: OR }));

  var t2 = S(360, 260, 'Physical changes: paper folded into a boat and unfolded, chalk crushed into powder. The substance stays the same',
    T(180, 28, 'Physical change', { z: 15, b: 1, a: 'middle' }) +
    R(40, 52, 48, 60, '#fff', NV) + T(64, 130, 'paper', { a: 'middle' }) + A(104, 72, 164, 72) + T(134, 65, 'fold', { a: 'middle' }) + A(164, 94, 104, 94, SK) + T(134, 110, 'unfold', { a: 'middle' }) +
    PG('180,94 250,94 236,112 194,112', '#fff', NV) + PG('215,58 215,92 242,92', '#fff', NV) + PG('215,66 215,92 194,92', '#eef2fb', NV) + T(215, 130, 'paper boat', { a: 'middle' }) + T(305, 88, 'Still paper', { b: 1, f: GR, a: 'middle', z: 13 }) +
    R(40, 166, 60, 14, '#fff', NV, 6) + T(70, 202, 'chalk', { a: 'middle' }) + A(114, 173, 164, 173) + T(139, 166, 'crush', { a: 'middle' }) +
    P('M180 188 Q215 150 250 188Z', '#fff', NV, 1.5, ' stroke-dasharray="3 3"') + C(200, 182, 1.5, NV) + C(214, 176, 1.5, NV) + C(226, 182, 1.5, NV) + C(212, 184, 1.5, NV) + T(215, 205, 'chalk powder', { a: 'middle' }) + T(305, 176, 'Still chalk', { b: 1, f: GR, a: 'middle', z: 13 }) +
    R(20, 220, 320, 28, NV, null, 14) + T(180, 239, 'Only shape, size or state changes', { z: 13, b: 1, f: '#fff', a: 'middle' }));

  function tumbler(x, fill) { return P('M' + (x + 5) + ' 150 L' + (x + 8) + ' 190 L' + (x + 72) + ' 190 L' + (x + 75) + ' 150Z', fill) + P('M' + x + ' 80 L' + (x + 8) + ' 190 L' + (x + 72) + ' 190 L' + (x + 80) + ' 80', 'none', NV, 2) + L(x + 65, 55, x + 35, 180, OR, 5, ' stroke-linecap="round"') + C(x + 38, 168, 3, '#fff', NV, 1) + C(x + 46, 160, 2.5, '#fff', NV, 1) + C(x + 30, 158, 2.5, '#fff', NV, 1); }
  var t3 = S(360, 260, 'Blowing air through a straw: tap water in tumbler A stays clear, lime water in tumbler B turns milky and a white solid settles',
    T(180, 28, 'Blow into lime water', { z: 15, b: 1, a: 'middle' }) +
    tumbler(30, '#cfe8fb') + tumbler(150, '#e9e9e4') + '<ellipse cx="190" cy="186" rx="28" ry="3.5" fill="#fff" stroke="#8a93a3"/>' +
    T(101, 56, 'straw') + T(221, 56, 'straw') +
    T(70, 210, 'A: tap water', { a: 'middle', b: 1 }) + T(70, 226, 'stays clear', { a: 'middle', f: GR }) + T(190, 210, 'B: lime water', { a: 'middle', b: 1 }) + T(190, 226, 'turns milky', { a: 'middle', f: RD, b: 1 }) +
    T(248, 118, 'CO₂ from your') + T(248, 133, 'breath goes in') + L(246, 126, 200, 160) + T(250, 170, 'new white') + T(250, 185, 'solid settles') + L(248, 180, 218, 186) +
    T(180, 250, 'Something new formed in B: a chemical change', { a: 'middle', b: 1, f: OR }), '#fff8ef');

  var t4 = S(360, 260, 'Two chemical changes: an iron nail rusting slowly in air and water, and a magnesium ribbon burning to a white powder with heat and light',
    T(180, 26, 'Two chemical changes', { z: 15, b: 1, a: 'middle' }) + R(16, 36, 156, 190, '#fff', '#d5def0', 12) + R(188, 36, 156, 190, '#fff', '#d5def0', 12) +
    T(94, 56, 'Rusting', { z: 13, b: 1, a: 'middle', f: OR }) + T(266, 56, 'Combustion', { z: 13, b: 1, a: 'middle', f: OR }) +
    R(34, 70, 6, 18, '#9aa3ad', NV, 0, 1) + R(40, 75, 90, 8, '#9aa3ad', NV, 0, 1) + PG('130,75 143,79 130,83', '#9aa3ad', NV, 1) + T(94, 104, 'iron nail', { a: 'middle' }) +
    A(50, 110, 50, 128) + T(60, 124, 'air + water') +
    R(34, 136, 6, 18, BR, NV, 0, 1) + R(40, 141, 90, 8, BR, NV, 0, 1) + PG('130,141 143,145 130,149', BR, NV, 1) + C(60, 144, 3, '#7a3415') + C(85, 146, 3, '#7a3415') + C(110, 144, 3, '#7a3415') + T(94, 170, 'rust (iron oxide)', { a: 'middle' }) +
    T(94, 196, 'new brown substance', { a: 'middle', b: 1, f: RD }) + T(94, 212, 'slow, no flame', { a: 'middle' }) +
    T(266, 74, 'magnesium ribbon', { a: 'middle' }) + L(262, 78, 256, 106) + L(200, 84, 238, 100, NV, 3) + L(238, 100, 276, 122, '#9aa3ad', 4) +
    PG('284,104 289,119 304,114 296,127 310,134 295,138 300,152 287,144 280,157 277,142 262,144 272,133 262,122 277,122', YL, OR) + C(285, 130, 7, '#fff') +
    T(266, 174, 'heat + bright light', { a: 'middle', b: 1, f: RD }) + P('M246 204 Q266 184 286 204Z', '#fff', NV) + T(266, 219, 'magnesium oxide', { a: 'middle' }) +
    T(180, 246, 'In both, a new substance is formed', { a: 'middle', b: 1, z: 13 }));

  var t5 = S(360, 260, 'The fire triangle: fuel, oxygen and heat are the three sides. A flame burns in the middle',
    T(180, 26, 'The fire triangle', { z: 15, b: 1, a: 'middle' }) +
    L(180, 46, 70, 211, OR, 9, ' stroke-linecap="round"') + L(180, 46, 290, 211, SK, 9, ' stroke-linecap="round"') + L(70, 211, 290, 211, GR, 9, ' stroke-linecap="round"') + flame(180, 108, 1.1) +
    T(108, 112, 'Heat', { z: 15, b: 1, a: 'end', f: OR }) + T(100, 128, 'to reach the', { a: 'end' }) + T(92, 143, 'ignition', { a: 'end' }) + T(82, 158, 'temperature', { a: 'end' }) +
    T(252, 112, 'Oxygen', { z: 15, b: 1, f: '#2b7fc4' }) + T(262, 128, 'from the air') +
    T(180, 234, 'Fuel: something that can burn', { z: 13, b: 1, a: 'middle', f: GR }) + T(180, 251, 'Take away any one side and the fire goes out', { a: 'middle' }), '#fff8ef');

  var t6 = S(360, 260, 'A burning candle: solid wax melts, liquid wax climbs the wick, wax vapour burns in the flame giving heat and light',
    T(180, 26, 'A burning candle: both changes', { z: 15, b: 1, a: 'middle' }) +
    R(70, 232, 80, 8, NV, null, 3) + R(85, 132, 50, 100, '#fff3c4', NV) + '<ellipse cx="110" cy="132" rx="25" ry="6" fill="' + YL + '" stroke="' + NV + '"/>' + L(110, 130, 110, 108, '#333', 2.5) + flame(110, 56, 0.8) +
    L(88, 76, 76, 70, OR, 2) + L(86, 90, 72, 90, OR, 2) + L(88, 104, 76, 110, OR, 2) + T(40, 86, 'heat', { a: 'middle', b: 1, f: OR }) + T(40, 101, '+ light', { a: 'middle', b: 1, f: OR }) +
    T(170, 66, 'wax vapour burns:') + T(170, 81, 'chemical change', { b: 1, f: RD }) + L(166, 70, 122, 86) +
    T(170, 116, 'liquid wax climbs the wick') + L(166, 112, 113, 120) +
    T(170, 146, 'solid wax melts:') + T(170, 161, 'physical change', { b: 1, f: GR }) + L(166, 142, 132, 133) +
    T(170, 200, 'solid wax') + L(166, 196, 137, 190));

  var t7 = S(360, 260, 'Four ways to sort changes: can be reversed (ice and water), cannot be reversed (corn to popcorn), desirable (milk to curd), undesirable (iron to rust)',
    T(180, 28, 'Sorting changes', { z: 15, b: 1, a: 'middle' }) +
    R(16, 40, 160, 98, '#fff', '#d5def0', 12) + R(184, 40, 160, 98, '#fff', '#d5def0', 12) + R(16, 146, 160, 98, '#fff', '#d5def0', 12) + R(184, 146, 160, 98, '#fff', '#d5def0', 12) +
    T(96, 58, 'Can be reversed', { b: 1, a: 'middle', f: GR }) + R(36, 72, 26, 26, '#cfe8fb', NV, 3) + A(72, 80, 106, 80) + A(106, 92, 72, 92, SK) + P('M127 68 C139 84 137 98 127 98 C117 98 115 84 127 68Z', SK) + T(96, 126, 'ice ⇄ water', { a: 'middle' }) +
    T(264, 58, 'Cannot be reversed', { b: 1, a: 'middle', f: RD }) + '<ellipse cx="214" cy="86" rx="8" ry="11" fill="' + YL + '" stroke="' + NV + '"/>' + A(232, 86, 262, 86) + C(284, 90, 9, '#fff', NV) + C(296, 82, 9, '#fff', NV) + C(300, 94, 8, '#fff', NV) + C(290, 86, 4, YL) + T(264, 126, 'corn → popcorn', { a: 'middle' }) +
    T(96, 164, 'Desirable', { b: 1, a: 'middle', f: GR }) + P('M42 176 L46 206 L60 206 L64 176Z', '#fff', NV) + A(74, 192, 104, 192) + P('M112 188 Q131 216 150 188Z', '#fffdf2', NV) + T(96, 234, 'milk → curd', { a: 'middle' }) +
    T(264, 164, 'Undesirable', { b: 1, a: 'middle', f: RD }) + L(200, 192, 236, 192, '#9aa3ad', 6) + A(244, 192, 272, 192) + L(282, 192, 320, 192, BR, 6) + T(264, 234, 'iron → rust', { a: 'middle' }), '#fff8ef');

  var t8 = S(360, 260, 'Weathering breaks a cliff into pieces, sediments collect at the base, erosion by water carries them to a lake where they settle',
    T(180, 26, 'Weathering and erosion', { z: 15, b: 1, a: 'middle' }) +
    PG('16,240 16,74 110,60 132,122 150,240', ROCK) + P('M100 66 L108 96 L98 118 L112 150', 'none', '#3b2f25', 2) + P('M76 70 L84 100 L72 130', 'none', '#3b2f25', 2) + P('M118 130 L104 160 L120 190', 'none', '#3b2f25', 2) +
    R(46, 50, 5, 22, BR) + C(48, 44, 13, GR) + P('M48 72 L42 92 M48 72 L56 96', 'none', BR, 2) +
    PG('150,240 150,240 138,190 200,240', SAND) + C(160, 226, 4, ROCK) + C(172, 232, 3.5, ROCK) + C(152, 214, 3.5, ROCK) + C(184, 234, 3, ROCK) +
    R(150, 240, 196, 8, '#c9b79c') + PG('262,214 346,214 346,240 262,240', SK) + R(262, 232, 84, 8, SAND) + PG('196,235 262,229 262,240 196,240', SK) +
    T(160, 62, 'weathering: rock cracks') + T(160, 77, 'and breaks into pieces') + L(158, 66, 116, 100) +
    T(186, 156, 'sediments') + L(190, 160, 172, 204) +
    T(204, 188, 'erosion: water carries', { f: OR, b: 1 }) + A(204, 200, 256, 216) +
    T(346, 208, 'pieces settle', { a: 'end' }), '#eef6fd');

  /* ---------- infographics (800 x 520) ---------- */
  var p1 = S(800, 520, 'Comparison of physical change and chemical change with three examples of each',
    T(400, 44, 'Physical change or chemical change?', { z: 24, b: 1, a: 'middle' }) +
    R(20, 70, 370, 430, '#fff', GR, 14, 2) + R(20, 70, 370, 46, GR, null, 14) + T(205, 100, 'PHYSICAL CHANGE', { z: 19, b: 1, f: '#fff', a: 'middle' }) +
    T(205, 146, 'No new substance is formed', { z: 16, b: 1, a: 'middle' }) + T(205, 168, 'Only shape, size or state changes', { z: 15, a: 'middle' }) +
    R(45, 192, 36, 36, '#cfe8fb', NV, 4) + T(100, 208, 'Ice melts to water', { z: 16, b: 1 }) + T(100, 230, 'state changes, still water', { z: 15 }) +
    PG('42,296 84,296 74,308 52,308', '#fff', NV) + PG('63,262 63,294 82,294', '#fff', NV) + T(100, 278, 'Paper is folded or torn', { z: 16, b: 1 }) + T(100, 300, 'shape changes, still paper', { z: 15 }) +
    R(40, 340, 30, 10, '#fff', NV, 5) + C(74, 358, 2, NV) + C(80, 352, 2, NV) + C(84, 360, 2, NV) + C(68, 362, 2, NV) + T(100, 348, 'Chalk is crushed', { z: 16, b: 1 }) + T(100, 370, 'size changes, still chalk', { z: 15 }) +
    R(40, 420, 330, 54, '#eaf7f0', null, 12) + T(205, 444, 'Clue: the substance itself', { z: 15, b: 1, a: 'middle', f: GR }) + T(205, 464, 'stays the same', { z: 15, b: 1, a: 'middle', f: GR }) +
    R(410, 70, 370, 430, '#fff', RD, 14, 2) + R(410, 70, 370, 46, RD, null, 14) + T(595, 100, 'CHEMICAL CHANGE', { z: 19, b: 1, f: '#fff', a: 'middle' }) +
    T(595, 146, 'One or more new substances form', { z: 16, b: 1, a: 'middle' }) + T(595, 168, 'It happens by a chemical reaction', { z: 15, a: 'middle' }) +
    L(434, 210, 472, 210, BR, 7) + T(490, 208, 'Iron rusts', { z: 16, b: 1 }) + T(490, 230, 'iron → brown iron oxide', { z: 15 }) +
    flame(453, 256, 0.75) + T(490, 278, 'Wood burns', { z: 16, b: 1 }) + T(490, 300, 'wood → ash, smoke and gases', { z: 15 }) +
    P('M432 342 Q453 374 474 342Z', '#fffdf2', NV) + T(490, 348, 'Milk turns into curd', { z: 16, b: 1 }) + T(490, 370, 'milk → thick, sour curd', { z: 15 }) +
    R(430, 420, 330, 54, '#fdeeee', null, 12) + T(595, 444, 'Clues: a gas, a new colour,', { z: 15, b: 1, a: 'middle', f: RD }) + T(595, 464, 'heat or light, a new smell', { z: 15, b: 1, a: 'middle', f: RD }));

  function bottle(x, y, liq, top) { return R(x + 20, y - 25, 20, 27, '#fff', NV, 3, 2) + R(x, y, 60, 110, '#fff', NV, 8, 2) + R(x + 2, y + top, 56, 108 - top, liq, null, 6); }
  var p2 = S(800, 520, 'Three steps of the lime water test: baking soda fizzes in vinegar, the gas is passed into clear lime water, the lime water turns milky showing carbon dioxide',
    T(400, 46, 'The lime water test for carbon dioxide', { z: 24, b: 1, a: 'middle' }) +
    R(20, 76, 240, 330, '#fff', '#f0d9bf', 14) + R(280, 76, 240, 330, '#fff', '#f0d9bf', 14) + R(540, 76, 240, 330, '#fff', '#f0d9bf', 14) + A(262, 240, 277, 240) + A(522, 240, 537, 240) +
    numc(46, 102, '1') + bottle(60, 170, '#fde3b5', 60) + C(78, 250, 4, '#fff', NV, 1) + C(92, 240, 5, '#fff', NV, 1) + C(104, 254, 3.5, '#fff', NV, 1) + C(88, 262, 3, '#fff', NV, 1) +
    L(96, 118, 124, 106, NV, 3) + '<ellipse cx="94" cy="120" rx="9" ry="4" fill="#fff" stroke="' + NV + '"/>' + C(90, 132, 1.8, NV) + C(92, 140, 1.8, NV) +
    T(140, 124, 'baking soda', { z: 15 }) + L(137, 120, 106, 120) + T(140, 222, 'bubbles of gas', { z: 15 }) + L(137, 218, 108, 240) + T(140, 268, 'vinegar', { z: 15 }) + L(137, 264, 121, 268) +
    T(36, 334, 'Add baking soda to vinegar.', { z: 15 }) + T(36, 356, 'It fizzes: a new gas', { z: 15 }) + T(36, 378, 'is being made.', { z: 15 }) +
    numc(306, 102, '2') + bottle(300, 170, '#fde3b5', 60) + C(318, 250, 4, '#fff', NV, 1) + C(334, 242, 4, '#fff', NV, 1) + bottle(420, 170, '#e3f1fb', 40) +
    P('M330 158 L330 122 L450 122 L450 262', 'none', OR, 5, ' stroke-linejoin="round"') + C(444, 250, 3, '#fff', NV, 1) + C(458, 242, 3.5, '#fff', NV, 1) + C(446, 232, 3, '#fff', NV, 1) +
    T(390, 112, 'gas', { z: 15, b: 1, a: 'middle', f: OR }) + T(450, 302, 'clear lime water', { z: 15, a: 'middle' }) +
    T(296, 334, 'Lead the gas through a tube', { z: 15 }) + T(296, 356, 'into clear lime water.', { z: 15 }) +
    numc(566, 102, '3') + bottle(600, 170, '#e9e9e4', 40) + '<ellipse cx="630" cy="274" rx="24" ry="4" fill="#fff" stroke="#8a93a3"/>' +
    T(676, 228, 'turns milky', { z: 15, b: 1, f: RD }) + L(673, 224, 658, 232) + T(676, 262, 'white solid', { z: 15 }) + T(676, 282, 'settles', { z: 15 }) + L(673, 266, 654, 274) +
    T(556, 334, 'Lime water turns milky.', { z: 15 }) + T(556, 356, 'The gas is carbon dioxide.', { z: 15, b: 1 }) +
    R(20, 422, 760, 84, '#fff', OR, 14, 2) +
    T(150, 456, 'Calcium hydroxide', { z: 17, b: 1, a: 'middle' }) + T(245, 456, '+', { z: 17, b: 1, a: 'middle' }) + T(330, 456, 'Carbon dioxide', { z: 17, b: 1, a: 'middle' }) + T(420, 456, '→', { z: 20, b: 1, a: 'middle', f: OR }) + T(520, 456, 'Calcium carbonate', { z: 17, b: 1, a: 'middle' }) + T(615, 456, '+', { z: 17, b: 1, a: 'middle' }) + T(665, 456, 'Water', { z: 17, b: 1, a: 'middle' }) +
    T(150, 482, '(lime water)', { z: 15, a: 'middle' }) + T(520, 482, '(white solid, insoluble)', { z: 15, a: 'middle', f: RD }), '#fff8ef');

  var p3 = S(800, 520, 'The fire triangle with sides heat, oxygen and fuel, and three ways to put out a fire by removing one side',
    T(400, 46, 'The fire triangle: three things a fire needs', { z: 24, b: 1, a: 'middle' }) +
    L(200, 100, 50, 400, OR, 16, ' stroke-linecap="round"') + L(200, 100, 350, 400, SK, 16, ' stroke-linecap="round"') + L(50, 400, 350, 400, GR, 16, ' stroke-linecap="round"') + flame(200, 215, 2) +
    T(103, 240, 'HEAT', { z: 18, b: 1, a: 'middle', f: OR, r: '-63.4 103 240' }) + T(297, 240, 'OXYGEN', { z: 18, b: 1, a: 'middle', f: '#2b7fc4', r: '63.4 297 240' }) + T(200, 432, 'FUEL', { z: 18, b: 1, a: 'middle', f: GR }) +
    T(200, 458, 'Fuel: something that can burn', { z: 15, a: 'middle' }) + T(200, 480, 'Oxygen: comes from the air', { z: 15, a: 'middle' }) + T(200, 502, 'Heat: to reach the ignition temperature', { z: 15, a: 'middle' }) +
    R(410, 80, 370, 104, '#fff', GR, 12, 2) + R(410, 80, 12, 104, GR, null, 6) + T(436, 108, 'Take away the fuel', { z: 17, b: 1, f: GR }) + T(436, 134, 'Move wood, paper and cloth away.', { z: 15 }) + T(436, 158, 'Nothing is left to burn.', { z: 15 }) +
    R(410, 196, 370, 104, '#fff', SK, 12, 2) + R(410, 196, 12, 104, SK, null, 6) + T(436, 224, 'Cut off the oxygen', { z: 17, b: 1, f: '#2b7fc4' }) + T(436, 250, 'A tumbler over a candle, or a cotton', { z: 15 }) + T(436, 274, 'blanket round burning clothes, stops air.', { z: 15 }) +
    R(410, 312, 370, 104, '#fff', OR, 12, 2) + R(410, 312, 12, 104, OR, null, 6) + T(436, 340, 'Take away the heat', { z: 17, b: 1, f: OR }) + T(436, 366, 'Cooling the fuel below its ignition', { z: 15 }) + T(436, 390, 'temperature stops the burning.', { z: 15 }) +
    R(410, 430, 370, 72, '#fff4ea', null, 12) + T(424, 458, 'Paper lying in air does not burn. It must', { z: 15, b: 1 }) + T(424, 482, 'first get as hot as its ignition temperature.', { z: 15, b: 1 }), '#fff8ef');

  var p4 = S(800, 520, 'Labelled burning candle: heat melts solid wax, liquid wax climbs the wick, turns to vapour, and the vapour burns. Melting and evaporation are physical, burning is chemical',
    T(400, 44, 'What happens in a burning candle', { z: 24, b: 1, a: 'middle' }) +
    R(120, 466, 160, 12, NV, null, 4) + R(150, 250, 100, 216, '#fff3c4', NV, 0, 2) + P('M250 290 q12 2 12 30 q0 14 -12 14Z', '#f7e7a6', NV) + '<ellipse cx="200" cy="250" rx="50" ry="12" fill="' + YL + '" stroke="' + NV + '" stroke-width="2"/>' + L(200, 250, 200, 198, '#333', 4) + flame(200, 96, 1.7) +
    L(158, 140, 136, 128, OR, 3) + L(154, 165, 130, 165, OR, 3) + L(158, 190, 136, 202, OR, 3) + T(74, 160, 'heat and', { z: 16, b: 1, a: 'middle', f: OR }) + T(74, 180, 'light', { z: 16, b: 1, a: 'middle', f: OR }) +
    T(200, 84, 'carbon dioxide forms', { z: 15, a: 'middle', f: RD }) +
    numc(346, 115, '4') + T(370, 120, 'Wax vapour burns with oxygen from the air', { z: 16, b: 1 }) + T(370, 142, 'chemical change: new substances form', { z: 15, f: RD, b: 1 }) + L(331, 116, 224, 158) +
    numc(346, 180, '3') + T(370, 185, 'Hot liquid wax turns into wax vapour', { z: 16, b: 1 }) + T(370, 207, 'physical change (evaporation)', { z: 15, f: GR, b: 1 }) + L(331, 181, 207, 202) +
    numc(346, 245, '2') + T(370, 250, 'Liquid wax climbs up the wick', { z: 16, b: 1 }) + L(331, 246, 205, 232) +
    numc(346, 295, '1') + T(370, 300, 'Heat of the flame melts the solid wax', { z: 16, b: 1 }) + T(370, 322, 'physical change (melting)', { z: 15, f: GR, b: 1 }) + L(331, 296, 252, 254) +
    numc(346, 360, '5') + T(370, 365, 'Wax that drips down turns solid again', { z: 16, b: 1 }) + T(370, 387, 'physical change (solidification)', { z: 15, f: GR, b: 1 }) + L(331, 360, 264, 326) +
    R(330, 414, 450, 80, '#fff', OR, 14, 2) + T(350, 446, 'Melting and evaporation: physical changes.', { z: 16, b: 1, f: GR }) + T(350, 474, 'Burning of the wax vapour: a chemical change.', { z: 16, b: 1, f: RD }));

  function card5(i, h, a, b, c) { var x = 20 + i * 153.5; return R(x, 392, 146, 114, '#fff', '#c9d6ee', 12) + numc(x + 20, 414, String(i + 1), 12) + T(x + 38, 420, h, { z: 16, b: 1, f: OR }) + T(x + 10, 446, a, { z: 15 }) + T(x + 10, 468, b, { z: 15 }) + T(x + 10, 490, c, { z: 15 }); }
  var p5 = S(800, 520, 'A cliff weathers into pieces, sediments pile at its base, wind and a river carry them away, they settle in a lake and harden into new rock',
    T(400, 44, 'From rock to soil to new rock: very slow changes', { z: 24, b: 1, a: 'middle' }) + R(20, 64, 760, 318, '#e2f0fb', null, 14) +
    PG('20,380 20,150 120,104 200,130 240,220 300,380', ROCK) + PG('200,130 240,220 230,226 190,134', '#b5482f') +
    P('M150 116 L160 160 L146 196 L166 240', 'none', '#3b2f25', 3) + P('M100 118 L112 170 L96 214', 'none', '#3b2f25', 3) + P('M210 200 L190 250 L214 300', 'none', '#3b2f25', 3) +
    R(56, 104, 8, 32, BR) + C(60, 96, 22, GR) + P('M60 136 L50 168 M60 136 L74 172', 'none', BR, 3) +
    PG('300,380 380,330 540,318 540,380', '#c9b79c') + PG('262,380 296,300 384,334 384,380', SAND) + C(300, 362, 6, ROCK) + C(322, 345, 5, ROCK) + C(344, 364, 6, ROCK) + C(304, 330, 4, ROCK) + C(366, 356, 4, ROCK) +
    P('M384 330 Q460 316 540 318 L540 328 Q460 326 384 339Z', SK) + C(430, 326, 3.5, ROCK) + C(480, 323, 3, ROCK) + C(520, 323, 2.5, ROCK) +
    PG('540,318 780,318 780,380 540,380', SK) + R(540, 352, 240, 14, SAND) + R(540, 366, 240, 14, ROCK) + T(650, 342, 'lake', { z: 16, b: 1, f: '#fff', a: 'middle' }) +
    T(262, 98, 'cracks made by roots, heat, cold and ice', { z: 15 }) + L(258, 94, 164, 150) +
    T(280, 152, 'red layer on basalt rock: iron oxide', { z: 15, f: RD, b: 1 }) + T(280, 172, '(a chemical change)', { z: 15, f: RD }) + L(276, 150, 226, 184) +
    P('M380 236 q20 -14 40 0 t40 0 t40 0', 'none', OR, 3) + A(498, 236, 518, 234) + T(450, 214, 'wind', { z: 15, b: 1, a: 'middle', f: OR }) +
    numc(130, 220, '1') + numc(322, 280, '2') + numc(410, 296, '3') + T(430, 301, 'flowing water', { z: 15 }) + numc(585, 298, '4') + numc(562, 366, '5', 11) + T(770, 304, 'layers of sediment', { z: 15, a: 'end' }) + L(730, 308, 730, 358) +
    card5(0, 'Weathering', 'Heat, cold, roots', 'and ice break', 'the rock.') + card5(1, 'Sediments', 'Broken pieces', 'pile up at the', 'base.') + card5(2, 'Erosion', 'Water and wind', 'carry the pieces', 'away.') + card5(3, 'Settling', 'Slow water drops', 'them in a lake', 'or sea.') + card5(4, 'New rock', 'Layers harden', 'over a very', 'long time.'));

  /* ---------- lab data ---------- */
  var SORT = {
    pc: { t: 'Physical or chemical?', a: ['Physical change', 'Chemical change'], it: [
      ['An ice cube melting in a glass of nimbu pani', 0, 'Only the state changes, from solid to liquid. It is still water.'],
      ['Tearing a page out of an old notebook', 0, 'Only the size and shape change. Every piece is still paper.'],
      ['Crushing a piece of chalk into powder', 0, 'The powder is still chalk. No new substance is formed.'],
      ['Wet school uniform drying on the line', 0, 'Water evaporates from the cloth. Water vapour is still water.'],
      ['Folding a handkerchief', 0, 'Only the shape changes, and you can unfold it again.'],
      ['Blowing up a balloon for a birthday', 0, 'The rubber stretches and changes size. It is still rubber, and the air is still air.'],
      ['Rolling dough into a round chapati (before cooking)', 0, 'Only the shape of the dough changes.'],
      ['A landslide carrying rocks down a hill', 0, 'The rocks only move and break. Erosion like this is a physical change.'],
      ['The handle of a cycle getting brown deposits in the monsoon', 1, 'Iron changes into rust (iron oxide), a new brown substance.'],
      ['Milk turning into curd overnight', 1, 'Curd is a new substance with a different taste and smell.'],
      ['Wood burning in a bonfire on Lohri', 1, 'Wood reacts with oxygen. Ash, smoke and gases are new substances, and heat and light are given out.'],
      ['Baking soda fizzing in lemon juice', 1, 'A new gas, carbon dioxide, is formed.'],
      ['A green mango ripening to yellow', 1, 'New substances form inside the fruit, changing its colour, taste and smell.'],
      ['Lime water turning milky when you blow into it', 1, 'Carbon dioxide reacts with lime water to form calcium carbonate, a new white solid.'],
      ['Vegetable peels turning into compost', 1, 'Bacteria and fungi break the peels down into new substances.'],
      ['Steaming idli batter into idlis', 1, 'Cooking forms new substances. You cannot get the batter back.'],
      ['A magnesium ribbon burning with a bright white light', 1, 'Magnesium reacts with oxygen to form magnesium oxide, a white powder.']
    ] },
    rev: { t: 'Can it be reversed?', a: ['Can be reversed', 'Cannot be reversed'], it: [
      ['Ice melting into water', 0, 'Put the water in the freezer and it becomes ice again.'],
      ['Water boiling into steam', 0, 'Steam can be cooled (condensed) back into liquid water.'],
      ['Folding a sheet of paper into an aeroplane', 0, 'Unfold it and you have the sheet again.'],
      ['Blowing up a balloon and then letting the air out', 0, 'The balloon goes back to its small size.'],
      ['Rolling up a mat', 0, 'You can simply unroll it.'],
      ['Twisting a straight string', 0, 'You can untwist the string.'],
      ['Dissolving sugar in water', 0, 'If the water evaporates, the sugar is left behind.'],
      ['Chopping vegetables for sabzi', 1, 'The pieces cannot be joined back into the whole vegetable.'],
      ['Making popcorn from corn', 1, 'Popped corn cannot go back to being a hard kernel.'],
      ['Bursting a balloon with a pin', 1, 'The torn rubber cannot become a whole balloon again.'],
      ['Crushing chalk into powder', 1, 'You cannot press the powder back into the same chalk stick. A physical change is not always reversible.'],
      ['Grinding wheat grains into atta', 1, 'Flour cannot be turned back into grains.'],
      ['A banana ripening', 1, 'A ripe fruit cannot become raw again.'],
      ['Burning a piece of paper', 1, 'Ash and smoke cannot be turned back into paper.'],
      ['Soil forming from rocks', 1, 'This takes thousands of years and cannot be undone.']
    ] },
    des: { t: 'Desirable or undesirable?', a: ['Desirable', 'Undesirable'], it: [
      ['Milk changing into curd for lunch', 0, 'We want this change. It gives us curd.'],
      ['Fruits ripening on the tree', 0, 'Ripe fruits are sweet and ready to eat.'],
      ['Cooking rice and dal', 0, 'Cooking makes food soft, tasty and easy to digest.'],
      ['Cutting fruits for a fruit chaat', 0, 'A useful change that we make on purpose.'],
      ['Kitchen waste decomposing in a compost pit', 0, 'Here decomposition is useful: it gives compost for plants.'],
      ['An iron gate rusting in the rain', 1, 'Rust weakens iron, so we try to prevent it.'],
      ['Cooked food decaying in a lunch box left for days', 1, 'Spoilt food is wasted and can make us ill.'],
      ['More carbon dioxide in the air from burning fuels in vehicles', 1, 'Over many years this harms the environment.'],
      ['Substances from drying paint entering the air of a room', 1, 'They evaporate into the air and add to air pollution.'],
      ['A landslide breaking up a hill road', 1, 'It damages life and property.']
    ] }
  };
  var SIGNS = ['A new gas bubbles out', 'The colour changes', 'You can notice heat or light', 'A new substance is formed'];
  var EXPS = [
    { n: 'Blow into lime water', s: [0, 1, 0, 1], see: 'The clear lime water turns milky white. Later a white solid settles at the bottom.', v: 1, why: 'Carbon dioxide in your breath reacts with lime water to make calcium carbonate, a new white substance. The bubbles are only the air you blew in, not a new gas.' },
    { n: 'Baking soda + vinegar', s: [1, 0, 0, 1], see: 'It fizzes loudly and bubbles rise. The liquid stays the same colour.', v: 1, why: 'The bubbles are carbon dioxide, a new substance made in the reaction. You can prove it by passing the gas into lime water.' },
    { n: 'Baking soda + water', s: [0, 0, 0, 0], see: 'The powder slowly dissolves. No fizz, no bubbles, no new colour.', v: 0, why: 'The baking soda only dissolves in the water. No new substance is formed.' },
    { n: 'Burn magnesium ribbon', s: [0, 1, 1, 1], see: 'The silvery ribbon burns with a dazzling white light and leaves a white powder.', v: 1, why: 'Magnesium reacts with oxygen from the air to form magnesium oxide. Heat and light are given out. This is combustion.' },
    { n: 'Iron nail in damp air', s: [0, 1, 0, 1], see: 'After some days the grey nail has a flaky brown coat.', v: 1, why: 'Iron slowly changes into rust (iron oxide), a new brown substance. It is so slow that you notice no heat or light.' },
    { n: 'Ice cube on a plate', s: [0, 0, 0, 0], see: 'The ice slowly becomes a small pool of colourless water.', v: 0, why: 'Only the state changes. Ice and water are the same substance, so nothing new is formed.' }
  ];
  var CRACKS = ['M150 96 L158 130 L146 160', 'M110 84 L120 126 L106 150', 'M168 150 L156 190 L172 220', 'M80 92 L88 140 L76 176', 'M128 160 L140 200 L126 240', 'M182 196 L170 232 L186 258', 'M54 110 L62 160 L50 200', 'M100 190 L112 230 L98 262'];

  window.SCI7 = {
    id: 'ch5',
    big: 'Things around us keep changing. In a <b>physical change</b> the substance stays the same and only its look changes. In a <b>chemical change</b> one or more <b>new substances</b> are formed.',
    learn: [
      'How to notice changes with your senses and describe them',
      'What makes a change physical and what makes it chemical',
      'How lime water shows that carbon dioxide has formed',
      'Why rusting and burning (combustion) are chemical changes',
      'The three things a fire needs: fuel, oxygen and heat',
      'How one process, like a burning candle, can have both kinds of change',
      'Which changes can be reversed, which are desirable, and how rocks slowly become soil'
    ],
    facts: [
      ['🔥', '3 things', 'every fire needs: fuel, oxygen and heat'],
      ['✨', 'Cold light', 'fireflies glow by a chemical change, without heat'],
      ['🕯️', '1861', 'Faraday’s candle lectures were printed as a book'],
      ['⛰️', '1000s of years', 'for rock to weather into soil']
    ],
    topics: [
      { id: 'observe', icon: '👀', name: 'Changes all around us', idea: 'An ice cube becomes water. A bud opens into a flower. A banana gets brown spots and a strong smell. In every change, something about the object is different from before.',
        points: ['A change can be in <b>size, shape, colour, smell, state</b> or some other property.', 'We notice changes with our senses: sight, smell, touch, hearing and taste.', 'Some changes are fast (popcorn popping). Some are slow (a fruit ripening).', 'Scientists sort changes into groups to understand them better.'],
        svg: t1, tryit: 'Keep a banana on the kitchen shelf. Each day for four days, write what you see and smell. Which properties changed?',
        ask: ['Wet clothes dry on the line. What has changed, and which sense tells you?', 'The water has left the cloth and gone into the air. You know by touch (the cloth is no longer damp) and by sight (it looks lighter in colour).'] },
      { id: 'physical', icon: '📄', name: 'Physical change: same substance, new look', idea: 'Fold paper into a boat, blow up a balloon, or crush chalk into powder. The paper is still paper, the rubber is still rubber and the chalk is still chalk. Only the appearance has changed.',
        points: ['In a <b>physical change</b>, only physical properties such as shape, size or state change.', '<b>No new substance</b> is formed.', 'Water changing to ice or to steam is a physical change: it is water in all three states.', 'Many physical changes can be reversed (unfold the paper), but not all (crushed chalk, a burst balloon).'],
        svg: t2, tryit: 'Fold a sheet of paper into a boat, then unfold it. Blow up a balloon and let the air out. In each case, did you get the same material back?',
        ask: ['A burst balloon cannot be made whole again. Is bursting still a physical change?', 'Yes. The pieces are still the same rubber and no new substance is formed. A physical change does not have to be reversible.'] },
      { id: 'chemical', icon: '🧪', name: 'Chemical change: something new is formed', idea: 'Blow through a straw into tap water and you only get bubbles. Blow into clear lime water and it turns milky, because a new white substance forms. A change that makes one or more new substances is a chemical change.',
        points: ['New substances are formed through a <b>chemical reaction</b>.', 'Carbon dioxide from your breath reacts with lime water: <b>Calcium hydroxide + Carbon dioxide → Calcium carbonate + Water</b>.', 'Calcium carbonate is white and insoluble, so the lime water looks milky. This is the <b>test for carbon dioxide</b>.', 'Vinegar or lemon juice with baking soda fizzes: <b>Vinegar + Baking soda → Carbon dioxide + Other substances</b>.', 'A short way of writing a reaction like this is called a <b>chemical equation</b>.'],
        svg: t3, tryit: 'Put a teaspoon of vinegar or lemon juice in a glass and add a pinch of baking soda. Watch and listen. Then try baking soda in plain water. Which one made a new gas?',
        ask: ['Blowing into tap water also makes bubbles. Why is that not a chemical change?', 'Those bubbles are just the air you blew in. The water looks the same afterwards and no new substance is formed.'] },
      { id: 'rust-burn', icon: '🔩', name: 'Rusting and combustion', idea: 'An iron nail left in damp air gets a brown, flaky coat called rust. A magnesium ribbon burns with a dazzling white light and leaves a white powder. Both are chemical changes because a new substance is formed.',
        points: ['<b>Rust</b> is iron oxide, a new brown substance. Rusting is slow.', '<b>Magnesium + Oxygen → Magnesium oxide + Heat + Light</b>.', '<b>Combustion</b>: a substance reacts with oxygen and gives out heat and/or light.', 'Substances that can burn are <b>combustible</b>: wood, paper, cotton, kerosene.', 'Fireflies make light by a chemical change without heat. This is called bioluminescence.'],
        svg: t4, tryit: 'Place one iron bolt or nut in a dry closed jar and another on wet cotton in an open dish. Look at both every day for a week. Which one turns brown?',
        ask: ['Rusting has no flame. Why do we still call it a chemical change, like burning?', 'Because in both a new substance is formed. Iron becomes iron oxide in rusting, just as magnesium becomes magnesium oxide in burning. A flame is not needed for a chemical change.'] },
      { id: 'fire', icon: '🔥', name: 'What does a fire need?', idea: 'A candle covered with a glass tumbler soon goes out, because it gets no fresh air. Paper can lie in air for years without burning, until it is made hot enough. So burning needs three things together.',
        points: ['A <b>fuel</b>: a combustible substance.', '<b>Oxygen</b>: the part of air that supports combustion.', '<b>Heat</b>: enough to take the fuel to its <b>ignition temperature</b>, the lowest temperature at which it catches fire.', 'These three make the <b>fire triangle</b>. Remove any one and the fire stops.', 'If clothes catch fire, wrapping the person in a cotton blanket cuts off air. Never use a synthetic blanket: it can melt and stick to the skin.'],
        svg: t5,
        ask: ['Sunlight focused by a magnifying glass can set paper on fire with no matchstick. How?', 'The focused sunlight heats one spot of the paper more and more. When that spot reaches the ignition temperature of paper, it starts to burn. Fuel and oxygen were already there; only heat was missing.'] },
      { id: 'candle', icon: '🕯️', name: 'Both changes in one candle', idea: 'When a candle burns, the wax first melts, climbs up the wick and turns into vapour. Then the wax vapour burns in the flame. So one process can include physical and chemical changes together.',
        points: ['Melting of wax, its evaporation and its turning solid again are <b>physical changes</b>.', 'Burning of wax vapour is a <b>chemical change</b>: carbon dioxide is one of the new substances formed.', 'Lime water in the dish under a covered candle turns milky, showing carbon dioxide.', 'Michael Faraday used a candle to explain science in his lectures, <i>Chemical History of a Candle</i>.'],
        svg: t6,
        ask: ['Is melting of wax necessary for a candle to burn?', 'Yes. Solid wax cannot travel up the wick. It must melt, rise up the wick and become vapour. It is the vapour that burns.'] },
      { id: 'sorting', icon: '🔁', name: 'Reversible? Desirable?', idea: 'Melted ice can be frozen again, but popcorn can never become corn again. Milk turning into curd is useful, but an iron gate rusting is not. We can sort changes in these two more ways.',
        points: ['<b>Can be reversed</b>: melting ice, boiling water (steam condenses back), folding paper.', '<b>Cannot be reversed</b>: chopping vegetables, making popcorn, ripening of fruit.', '<b>Desirable</b>: milk to curd, ripening, cooking. <b>Undesirable</b>: rusting, food decaying in storage.', 'The same change can be both: decay spoils stored food, but it turns food waste into useful compost.', 'Burning more fuel in vehicles adds carbon dioxide to the air, which affects the environment over many years.'],
        svg: t7, tryit: 'Watch the kitchen for one evening. List five changes you see. Mark each as "can be reversed" or "cannot be reversed", and say whether it is physical or chemical.',
        ask: ['Is every change that cannot be reversed a chemical change?', 'No. Chopping vegetables and grinding wheat cannot be reversed, yet no new substance is formed. They are physical changes.'] },
      { id: 'rocks', icon: '⛰️', name: 'Slow natural changes: weathering and erosion', idea: 'Big rocks slowly break into stones, sand and soil. The broken pieces are carried away by wind and flowing water and settle somewhere else. These changes take thousands of years.',
        points: ['<b>Weathering</b>: rocks break down by physical changes (heat and cold, growing roots, water freezing in cracks) and by chemical changes.', 'Black basalt rock that contains iron can get a red layer of iron oxide: a chemical change.', 'The broken pieces are <b>sediments</b>. Weathering finally leads to the formation of soil.', '<b>Erosion</b>: wind and flowing water break and carry pieces from one place to another. It is a physical change.', 'Where water slows down, sediments settle, harden over time and become new rock.'],
        svg: t8, tryit: 'Put a few small pieces of chalk in a plastic bottle half full of water. Close it tightly and shake for two minutes. Look at the edges of the pieces and at the water. This is a small model of erosion.',
        ask: ['Why are pebbles in a river bed smooth and round, while stones on a hillside are sharp?', 'Flowing water keeps rolling the pebbles and rubbing them against each other. Over a long time this erosion wears away their sharp edges.'] }
    ],
    pics: [
      { title: 'Physical or chemical?', svg: p1, cap: 'Ask one question: has a new substance been formed?' },
      { title: 'The lime water test', svg: p2, cap: 'Lime water turning milky tells you the gas is carbon dioxide.' },
      { title: 'The fire triangle', svg: p3, cap: 'Fuel, oxygen and heat: remove any one to put out a fire.' },
      { title: 'Inside a burning candle', svg: p4, cap: 'Physical changes come first, then the chemical change in the flame.' },
      { title: 'From rock to soil to new rock', svg: p5, cap: 'Weathering breaks rock, erosion carries it, and layers settle and harden.' }
    ],
    labs: [
      { id: 'fire', icon: '🔥', title: 'Fire triangle', desc: 'A model: set the fuel, air and heat, predict whether the paper will burn, then check.',
        html: function () {
          return '<div class="oc-ctl"><label>1. Set up the experiment</label><button type="button" class="s7-btn" data-k="fuel"></button><button type="button" class="s7-btn" data-k="air"></button></div>' +
            '<div class="oc-ctl"><label>Heat the paper: <span class="c5-hv"></span></label><input type="range" min="0" max="100" value="30" class="c5-heat" aria-label="Heat" style="flex:1;min-width:200px"></div>' +
            '<div class="c5-pic" style="width:100%;max-width:560px;margin:0 auto"></div>' +
            '<div class="oc-ctl"><label>2. Predict, then see what happens</label><button type="button" class="s7-chipx" data-p="1">It will burn</button><button type="button" class="s7-chipx" data-p="0">It will not burn</button><button type="button" class="s7-btn" data-k="reset">Reset</button></div>' +
            '<div class="c5-msg"></div><p class="oc-small">This is a model. Never test fire yourself: real fire experiments are done only by a teacher.</p>';
        },
        init: function (root) {
          var st = { fuel: true, air: true, heat: 30, shown: false, pick: null, right: 0, tries: 0 }, IGN = 70;
          var pic = root.querySelector('.c5-pic'), msg = root.querySelector('.c5-msg'), hv = root.querySelector('.c5-hv'), sl = root.querySelector('.c5-heat');
          function burns() { return st.fuel && st.air && st.heat >= IGN; }
          function draw() {
            var b = st.shown && burns(), off = '#c5ccd9', hy = 210 - st.heat * 1.6, s = '';
            s += L(110, 44, 26, 196, st.heat >= IGN ? OR : off, 9, ' stroke-linecap="round"' + (st.heat >= IGN ? '' : ' stroke-dasharray="2 14"'));
            s += L(110, 44, 194, 196, st.air ? SK : off, 9, ' stroke-linecap="round"' + (st.air ? '' : ' stroke-dasharray="2 14"'));
            s += L(26, 196, 194, 196, st.fuel ? GR : off, 9, ' stroke-linecap="round"' + (st.fuel ? '' : ' stroke-dasharray="2 14"'));
            s += T(110, 28, 'Fire triangle', { z: 13, b: 1, a: 'middle' }) + T(52, 112, 'Heat', { b: 1, a: 'end', f: st.heat >= IGN ? OR : '#8a93a3' }) + T(166, 112, 'Oxygen', { b: 1, f: st.air ? '#2b7fc4' : '#8a93a3' }) + T(110, 220, 'Fuel', { b: 1, a: 'middle', f: st.fuel ? GR : '#8a93a3' });
            s += !st.shown ? T(110, 160, '?', { z: 40, b: 1, a: 'middle', f: '#8a93a3' }) : b ? flame(110, 100, 1) : T(110, 150, 'no fire', { z: 14, b: 1, a: 'middle', f: RD });
            s += R(235, 50, 14, 160, '#fff', NV, 7) + R(237, hy, 10, 210 - hy, st.heat >= IGN ? RD : OR, null, 5) + L(228, 98, 256, 98, RD, 2.5) + T(262, 94, 'ignition', { f: RD }) + T(262, 108, 'temperature', { f: RD }) + T(242, 230, 'how hot', { a: 'middle' }) + T(242, 244, 'the paper is', { a: 'middle' });
            s += L(360, 212, 540, 212, NV, 4) + T(450, 28, st.air ? 'Open to the air' : 'Covered with a glass tumbler', { z: 13, b: 1, a: 'middle' });
            if (st.fuel) s += b ? R(410, 198, 80, 12, '#5b4636', NV, 2) + flame(450, 118, 1.15) + T(450, 240, 'paper burning', { a: 'middle' }) : R(410, 192, 80, 18, '#fff', NV, 2) + L(420, 198, 480, 198, '#c5ccd9') + L(420, 204, 470, 204, '#c5ccd9') + T(450, 240, 'paper (fuel)', { a: 'middle' });
            else s += T(450, 240, 'no paper: no fuel', { a: 'middle', f: '#8a93a3' });
            if (!st.air) s += P('M385 212 L385 70 Q385 56 399 56 L501 56 Q515 56 515 70 L515 212', 'rgba(90,169,230,.15)', SK, 3);
            pic.innerHTML = S(560, 260, 'Fire triangle model with a thermometer and a piece of paper', s, '#fff8ef');
            hv.textContent = st.heat < 35 ? 'cool' : st.heat < IGN ? 'warm, but below the ignition temperature' : 'at or above the ignition temperature';
            var bs = root.querySelectorAll('[data-k]');
            bs[0].textContent = st.fuel ? 'Paper (fuel): present' : 'Paper (fuel): removed'; bs[0].className = 's7-btn' + (st.fuel ? ' on' : '');
            bs[1].textContent = st.air ? 'Air: open' : 'Air: covered with a tumbler'; bs[1].className = 's7-btn' + (st.air ? ' on' : '');
            [].forEach.call(root.querySelectorAll('[data-p]'), function (c) { var v = c.getAttribute('data-p') === '1'; c.className = 's7-chipx' + (st.shown && st.pick === v ? (v === burns() ? ' ok' : ' no') : ''); });
            if (!st.shown) { msg.innerHTML = '<div class="oc-note">Change the setup, then tap your prediction.' + (st.tries ? ' Predictions right so far: <b>' + st.right + ' of ' + st.tries + '</b>.' : '') + '</div>'; return; }
            var why = burns() ? 'It burns. Fuel, oxygen and enough heat are all present, so the fire triangle is complete.' :
              'It does not burn. ' + [!st.fuel ? 'There is no fuel, so there is nothing to burn.' : '', !st.air ? 'The tumbler cuts off fresh air. The paper may flare for a moment, but the little oxygen inside is soon used up, so the fire cannot keep going.' : '', st.heat < IGN ? 'The paper has not reached its ignition temperature.' : ''].filter(function (x) { return x; }).join(' ');
            msg.innerHTML = '<div class="' + (st.pick === burns() ? 'oc-good' : 'oc-alert') + '" role="status"><b>' + (st.pick === burns() ? '✅ Your prediction was right. ' : '❌ Not what you predicted. ') + '</b>' + why + ' Predictions right so far: <b>' + st.right + ' of ' + st.tries + '</b>. Change something and predict again.</div>';
          }
          function change() { st.shown = false; st.pick = null; draw(); }
          sl.addEventListener('input', function () { st.heat = +sl.value; change(); });
          root.addEventListener('click', function (e) {
            var b = e.target.closest ? e.target.closest('button') : null; if (!b || !root.contains(b)) return;
            var k = b.getAttribute('data-k'), p = b.getAttribute('data-p');
            if (k === 'fuel') { st.fuel = !st.fuel; change(); }
            else if (k === 'air') { st.air = !st.air; change(); }
            else if (k === 'reset') { st = { fuel: true, air: true, heat: 30, shown: false, pick: null, right: 0, tries: 0 }; sl.value = 30; draw(); }
            else if (p !== null && !st.shown) { st.pick = p === '1'; st.shown = true; st.tries++; if (st.pick === burns()) st.right++; draw(); }
          });
          draw();
        } },
      { id: 'sort', icon: '🗂️', title: 'Sort the change', desc: 'Read each change, choose its group, and check your reason. Three games, eight cards each.',
        html: function () {
          return '<div class="oc-ctl"><label>Choose a game</label>' + ['pc', 'rev', 'des'].map(function (m) { return '<button type="button" class="s7-btn" data-m="' + m + '">' + SORT[m].t + '</button>'; }).join('') + '</div><div class="c5-stage"></div>';
        },
        init: function (root) {
          var stage = root.querySelector('.c5-stage'), mode, list, i, score, picked;
          function start(m) { mode = m; list = shuf(SORT[m].it).slice(0, 8); i = 0; score = 0; picked = null; [].forEach.call(root.querySelectorAll('[data-m]'), function (b) { b.className = 's7-btn' + (b.getAttribute('data-m') === m ? ' on' : ''); }); draw(); }
          function draw() {
            var G = SORT[mode];
            if (i >= list.length) {
              stage.innerHTML = '<div class="' + (score >= 6 ? 'oc-good' : 'oc-note') + '" role="status"><b>You sorted ' + score + ' of ' + list.length + ' correctly.</b> ' + (score === list.length ? 'Perfect sorting.' : score >= 6 ? 'Good work. Play again for new cards.' : 'Remember the key question for this game and try again.') + '</div><div class="oc-ctl"><button type="button" class="s7-btn on" data-act="again">Play again</button></div>';
              return;
            }
            var x = list[i], h = '<p class="oc-small">Card ' + (i + 1) + ' of ' + list.length + ' · score ' + score + '</p><div class="s7-drop" style="align-items:center;justify-content:center;font-size:17px;font-weight:600;text-align:center;padding:18px">' + x[0] + '</div><div class="oc-ctl">';
            G.a.forEach(function (lab, k) { h += '<button type="button" class="s7-chipx' + (picked === null ? '' : k === x[1] ? ' ok' : k === picked ? ' no' : '') + '" data-ans="' + k + '"' + (picked === null ? '' : ' disabled') + '>' + lab + '</button>'; });
            h += '</div>';
            if (picked !== null) h += '<div class="' + (picked === x[1] ? 'oc-good' : 'oc-alert') + '" role="status"><b>' + (picked === x[1] ? '✅ Correct. ' : '❌ It is: ' + G.a[x[1]] + '. ') + '</b>' + x[2] + '</div><div class="oc-ctl"><button type="button" class="s7-btn on" data-act="next">' + (i + 1 < list.length ? 'Next card →' : 'See my score →') + '</button></div>';
            stage.innerHTML = h;
          }
          root.addEventListener('click', function (e) {
            var b = e.target.closest ? e.target.closest('button') : null; if (!b || !root.contains(b)) return;
            var m = b.getAttribute('data-m'), a = b.getAttribute('data-ans'), act = b.getAttribute('data-act');
            if (m) start(m);
            else if (a !== null && picked === null) { picked = +a; if (picked === list[i][1]) score++; draw(); }
            else if (act === 'next') { i++; picked = null; draw(); }
            else if (act === 'again') start(mode);
          });
          start('pc');
        } },
      { id: 'signs', icon: '🔎', title: 'Spot the signs', desc: 'Pick an experiment, predict which signs of a chemical change you will see, then test it.',
        html: function () {
          return '<div class="oc-ctl"><label>1. Pick an experiment</label>' + EXPS.map(function (x, k) { return '<button type="button" class="s7-btn" data-x="' + k + '">' + x.n + '</button>'; }).join('') + '</div>' +
            '<div class="oc-ctl"><label>2. Tap every sign you expect (you may tap none)</label>' + SIGNS.map(function (s, k) { return '<button type="button" class="s7-chipx" data-s="' + k + '">' + s + '</button>'; }).join('') + '</div>' +
            '<div class="oc-ctl"><button type="button" class="s7-btn on" data-act="test">3. Test it</button><button type="button" class="s7-btn" data-act="clear">Try again</button></div><div class="c5-out"></div>';
        },
        init: function (root) {
          var cur = 0, sel = [0, 0, 0, 0], done = false, out = root.querySelector('.c5-out');
          function draw() {
            var X = EXPS[cur];
            [].forEach.call(root.querySelectorAll('[data-x]'), function (b, k) { b.className = 's7-btn' + (k === cur ? ' on' : ''); });
            [].forEach.call(root.querySelectorAll('[data-s]'), function (c, k) { c.className = 's7-chipx' + (done ? (sel[k] === X.s[k] ? ' ok' : ' no') : sel[k] ? ' sel' : ''); });
            if (!done) { out.innerHTML = '<div class="oc-note"><b>' + X.n + '.</b> What do you think you will observe? Choose the signs, then tap <b>Test it</b>.</div>'; return; }
            var right = 0, rows = SIGNS.map(function (s, k) { if (sel[k] === X.s[k]) right++; return '<li>' + (X.s[k] ? '✔️ ' : '✖️ ') + s + ': <b>' + (X.s[k] ? 'yes' : 'no') + '</b>' + (sel[k] === X.s[k] ? '' : ' (you said ' + (sel[k] ? 'yes' : 'no') + ')') + '</li>'; }).join('');
            out.innerHTML = '<div class="' + (right === 4 ? 'oc-good' : 'oc-alert') + '" role="status"><b>You got ' + right + ' of 4 signs right.</b><br><b>What you see:</b> ' + X.see + '<ul style="margin:8px 0 8px 18px">' + rows + '</ul><b>' + (X.v ? 'Chemical change. ' : 'Physical change. ') + '</b>' + X.why + '</div>';
          }
          root.addEventListener('click', function (e) {
            var b = e.target.closest ? e.target.closest('button') : null; if (!b || !root.contains(b)) return;
            var x = b.getAttribute('data-x'), s = b.getAttribute('data-s'), act = b.getAttribute('data-act');
            if (x !== null) { cur = +x; sel = [0, 0, 0, 0]; done = false; }
            else if (s !== null) { if (done) return; sel[+s] = sel[+s] ? 0 : 1; }
            else if (act === 'test') done = true;
            else if (act === 'clear') { sel = [0, 0, 0, 0]; done = false; }
            draw();
          });
          draw();
        } },
      { id: 'rock', icon: '⛰️', title: 'Rock through time', desc: 'A model with time speeded up: predict where the broken rock will go, then slide through thousands of years.',
        html: function () {
          return '<div class="oc-ctl"><label>1. Predict: after thousands of years, where will most of the broken rock pieces be?</label><button type="button" class="s7-chipx" data-p="0">Still on top of the cliff</button><button type="button" class="s7-chipx" data-p="1">At the cliff base and in the lake</button><button type="button" class="s7-chipx" data-p="2">Gone: they simply vanish</button></div>' +
            '<div class="oc-ctl"><label>2. Move time forward: <span class="c5-yr"></span></label><input type="range" min="0" max="100" value="0" class="c5-time" aria-label="Time" style="flex:1;min-width:200px" disabled><button type="button" class="s7-btn" data-act="reset">Reset</button></div>' +
            '<div class="c5-pic" style="width:100%;max-width:560px;margin:0 auto"></div><div class="c5-msg"></div>';
        },
        init: function (root) {
          var t = 0, pred = null, pic = root.querySelector('.c5-pic'), msg = root.querySelector('.c5-msg'), yr = root.querySelector('.c5-yr'), sl = root.querySelector('.c5-time');
          function draw() {
            var Fx = 200 - 0.5 * t, hh = 8 + 0.7 * t, hw = 24 + 0.9 * t, sd = 3 + 0.4 * t, s = '', k, nc = Math.min(CRACKS.length, Math.floor(t / 12));
            s += PG('2,272 2,96 100,62 ' + n(Fx) + ',80 250,272', ROCK);
            s += '<polygon points="' + n(Fx) + ',80 250,272 240,272 ' + n(Fx - 9) + ',84" fill="#b5482f" opacity="' + n(Math.min(0.9, t / 110)) + '"/>';
            for (k = 0; k < nc; k++) s += P(CRACKS[k], 'none', '#3b2f25', 2);
            s += R(46, 54, 6, 26, BR) + C(49, 46, 16, GR) + (t > 20 ? P('M49 80 L42 ' + n(90 + t * 0.3) + ' M49 80 L58 ' + n(92 + t * 0.3), 'none', BR, 2) : '');
            s += R(2, 270, 556, 28, '#c9b79c', null, 0) + PG('236,272 ' + '256,' + n(272 - hh) + ' ' + n(256 + hw) + ',272', SAND);
            for (k = 0; k < Math.floor(t / 14); k++) s += C(256 + (k * 13) % Math.max(10, hw - 14), 266 - (k * 7) % Math.max(6, hh / 2.5), 3, ROCK);
            s += R(300, 263, 110, 9, SK) + PG('400,236 558,236 558,296 400,296', SK) + R(400, 296 - sd, 158, sd, SAND);
            for (k = 10; k < sd; k += 10) s += L(400, 296 - k, 558, 296 - k, ROCK, 1);
            for (k = 0; k < 4; k++) s += R(312 + k * 24, 259, 9, 9, ROCK, null, n(0.5 + t * 0.04));
            s += T(548, 28, 'Time passed: ' + t + ' thousand years', { z: 13, b: 1, a: 'end' }) + T(110, 250, 'cliff', { f: '#fff', b: 1, a: 'middle' }) + T(300, 150, 'sediments') + L(304, 154, 262, n(272 - hh + 8)) + T(386, 252, 'river', { a: 'middle' }) + T(480, 256, 'lake', { f: '#fff', b: 1, a: 'middle' });
            if (t >= 40) s += T(548, 216, 'layers of sediment', { a: 'end' }) + L(520, 220, 520, 292 - sd / 2);
            if (t >= 50) s += T(262, 74, 'red layer: iron oxide', { f: RD }) + L(260, 78, n(Fx + 14), 110);
            pic.innerHTML = S(560, 300, 'A cliff weathering over time, with sediments collecting at its base and in a lake', s, '#e2f0fb');
            yr.textContent = t + ' thousand years';
            [].forEach.call(root.querySelectorAll('[data-p]'), function (c, i) { c.className = 's7-chipx' + (pred === i ? (t >= 60 ? (i === 1 ? ' ok' : ' no') : ' sel') : ''); });
            if (pred === null) { msg.innerHTML = '<div class="oc-note">First tap your prediction. Then the time slider will unlock.</div>'; return; }
            var stage = t === 0 ? 'A fresh cliff of hard rock. Slide to the right to let time pass.' :
              t < 30 ? '<b>Weathering begins.</b> Heat and cold, growing roots and water freezing in cracks break the rock. This is a physical change.' :
              t < 60 ? '<b>Sediments pile up.</b> Broken pieces collect at the base. Water and air also react with iron in the rock and give it a red layer of iron oxide: a chemical change.' :
              '<b>Erosion and settling.</b> The river has carried pieces away and worn the pebbles smooth. In the still lake they settle in layers, which slowly harden into new rock.';
            msg.innerHTML = (t >= 60 ? '<div class="' + (pred === 1 ? 'oc-good' : 'oc-alert') + '" role="status"><b>' + (pred === 1 ? '✅ Your prediction was right. ' : '❌ Look at the picture again. ') + '</b>The pieces do not vanish or stay on top. Weathering breaks them off, they fall to the base, and erosion carries them to the lake. These changes cannot be reversed.</div>' : '') + '<div class="oc-note">' + stage + '</div>';
          }
          sl.addEventListener('input', function () { t = +sl.value; draw(); });
          root.addEventListener('click', function (e) {
            var b = e.target.closest ? e.target.closest('button') : null; if (!b || !root.contains(b)) return;
            var p = b.getAttribute('data-p');
            if (p !== null) { if (t < 60) { pred = +p; sl.disabled = false; } }
            else if (b.getAttribute('data-act') === 'reset') { t = 0; pred = null; sl.value = 0; sl.disabled = true; }
            draw();
          });
          draw();
        } }
    ],
    quiz: [
      { q: 'Which of these is a physical change?', o: ['Tearing a sheet of paper', 'Burning a sheet of paper', 'Rusting of an iron gate', 'Milk turning into curd'], a: 0, why: 'Torn paper is still paper. In the other three, a new substance is formed.', l: 1 },
      { q: 'What tells you for sure that a chemical change has taken place?', o: ['The shape of the object changed', 'A new substance was formed', 'The object became smaller', 'The substance changed its state'], a: 1, why: 'Shape, size and state can change in a physical change too. Only the formation of a new substance makes a change chemical.', l: 1 },
      { q: 'Rahul blows through a straw into clear lime water. What will he see?', o: ['The lime water turns blue', 'The lime water starts to boil', 'The lime water turns milky', 'Nothing changes at all'], a: 2, why: 'Carbon dioxide in his breath reacts with lime water to form white, insoluble calcium carbonate, which makes it look milky.', l: 1 },
      { q: 'Which new white substance makes lime water milky?', o: ['Calcium hydroxide', 'Magnesium oxide', 'Iron oxide', 'Calcium carbonate'], a: 3, why: 'Calcium hydroxide (lime water) + carbon dioxide → calcium carbonate + water. Calcium carbonate does not dissolve, so it shows as a white cloud.', l: 1 },
      { q: 'Baking soda is added to vinegar and it fizzes. Which gas is formed?', o: ['Carbon dioxide', 'Oxygen', 'Water vapour', 'Nitrogen'], a: 0, why: 'Vinegar + baking soda → carbon dioxide + other substances. A new gas means a chemical change.', l: 1 },
      { q: 'How can you check that a gas is carbon dioxide?', o: ['Smell it carefully', 'See if it has a colour', 'Pass it through lime water', 'Collect it in a balloon'], a: 2, why: 'Carbon dioxide turns clear lime water milky. This is the test for carbon dioxide.', l: 1 },
      { q: 'Baking soda is stirred into plain water. There are no bubbles. What kind of change is this?', o: ['A chemical change, because two things were mixed', 'A physical change, because no new substance is formed', 'Combustion, because it is a reaction', 'No change at all, because nothing happened'], a: 1, why: 'The baking soda only dissolves. Without a new substance there is no chemical change.', l: 2 },
      { q: 'Nalini finds brown deposits on the handle of her cycle. What are they?', o: ['Dust that has stuck to the iron', 'Paint that has dried up', 'Iron that has melted', 'Rust, a new substance formed from iron'], a: 3, why: 'Rust is iron oxide. Because a new substance is formed, rusting is a chemical change.', l: 2 },
      { q: 'What is formed when a magnesium ribbon burns in air?', o: ['Magnesium carbonate, a brown solid', 'Magnesium oxide, a white powder', 'Magnesium vapour, a gas', 'Nothing, the ribbon just disappears'], a: 1, why: 'Magnesium + oxygen → magnesium oxide + heat + light. The white powder is the new substance.', l: 1 },
      { q: 'Which sentence describes combustion correctly?', o: ['A substance reacts with oxygen and gives out heat and/or light', 'A substance melts when it is heated', 'A substance dissolves in water and disappears', 'A substance breaks into smaller pieces'], a: 0, why: 'Combustion is a chemical reaction with oxygen in which heat and/or light are produced.', l: 1 },
      { q: 'A burning candle is covered with a glass tumbler. It goes out after a short time. Why?', o: ['The tumbler makes the wax too cold', 'The wick becomes wet', 'The supply of fresh air (oxygen) is cut off', 'The glass presses on the flame'], a: 2, why: 'Combustion needs oxygen. Once the oxygen inside the tumbler is used, the flame cannot continue.', l: 2 },
      { q: 'What is the ignition temperature of a substance?', o: ['The temperature at which it melts', 'The highest temperature it can reach', 'The temperature of a matchstick flame', 'The lowest temperature at which it catches fire'], a: 3, why: 'A fuel starts to burn only when it is heated to at least its ignition temperature.', l: 1 },
      { q: 'A newspaper lies on a table in a room full of air, but it does not burn. Which side of the fire triangle is missing?', o: ['Heat', 'Fuel', 'Oxygen', 'Nothing is missing'], a: 0, why: 'The paper (fuel) and oxygen are present. The paper has not been heated to its ignition temperature.', l: 2 },
      { q: 'A person’s clothes catch fire. What is the best thing to do?', o: ['Wrap a synthetic blanket around the person', 'Wrap a cotton blanket or cloth around the person', 'Fan the flames to blow them out', 'Ask the person to run fast'], a: 1, why: 'A blanket cuts off the air supply. A synthetic one must not be used because it can melt and stick to the skin. Fanning or running gives the fire more air.', l: 2 },
      { q: 'A fire-triangle poster shows the sides Fuel and Heat. The label on the third side is rubbed off. What should it say?', o: ['Smoke', 'Water', 'Carbon dioxide', 'Oxygen'], a: 3, why: 'The three sides are fuel, oxygen and heat. Smoke and carbon dioxide are produced by burning; they are not needed for it.', l: 1 },
      { q: 'In a burning candle, which step is a chemical change?', o: ['Solid wax melting near the flame', 'Liquid wax turning into vapour', 'Wax vapour burning in the flame', 'Dripping wax turning solid again'], a: 2, why: 'Burning forms new substances such as carbon dioxide. Melting, evaporation and solidification only change the state of the wax.', l: 2 },
      { q: 'Asha says, "Boiling water is a chemical change because steam is a new substance." What is wrong with this?', o: ['Nothing is wrong with it', 'Steam is still water, only in the gas state', 'Steam is air, not water', 'Boiling is chemical only in an open pan'], a: 1, why: 'Ice, water and steam are the same substance in three states. A change of state is a physical change.', l: 3 },
      { q: 'Which of these changes cannot be reversed?', o: ['Melting an ice cube', 'Folding a handkerchief', 'Rolling up a mat', 'Making popcorn from corn'], a: 3, why: 'Popcorn cannot go back to being a corn kernel. The other three can be undone.', l: 1 },
      { q: 'Which change is undesirable in a food store but useful in a compost pit?', o: ['Decomposition of food', 'Melting of ice', 'Folding of clothes', 'Rusting of iron'], a: 0, why: 'Decay spoils stored food, but the same change turns food waste into compost. Whether a change is desirable depends on the situation.', l: 2 },
      { q: 'What is weathering?', o: ['The carrying away of sand by rivers', 'The settling of sand at the bottom of a lake', 'The breaking down of rocks by physical and chemical changes', 'The daily change in heat and rain'], a: 2, why: 'Weathering breaks rocks down and finally leads to soil. Carrying the pieces away is erosion.', l: 1 },
      { q: 'A black basalt rock has a red layer on its surface. What is the red layer?', o: ['Red paint left by people', 'Iron oxide formed by a chemical change', 'Sand carried by the wind', 'A layer of dried clay'], a: 1, why: 'Iron in the rock reacts with water, or with air containing water vapour, over a long time to form red iron oxide.', l: 1 },
      { q: 'Pebbles in a river are smooth and round mainly because', o: ['flowing water keeps wearing away their edges', 'they melt a little in summer', 'fish polish them', 'they were formed round inside the rock'], a: 0, why: 'During erosion, flowing water rolls the pebbles and rubs them, slowly smoothing them. This is a physical change.', l: 2 },
      { q: 'An iron bolt kept on wet cotton in an open dish turns brown in a week. A bolt kept in a dry closed jar stays grey. What does this show?', o: ['Iron rusts when it is in contact with both air and water', 'Iron rusts only in the dark', 'Cotton changes iron into rust', 'Iron rusts faster when it is kept dry'], a: 0, why: 'The dry bolt had air but no water and did not rust. Rust forms when iron meets air and water together.', l: 2 },
      { q: 'Chalk pieces are shaken in a bottle of water for two minutes. Their edges become rounded and the water turns cloudy. This is a small model of', o: ['weathering by growing roots', 'combustion', 'erosion', 'rusting'], a: 2, why: 'The moving water rubs the pieces and carries tiny bits away, just as flowing water wears down and carries rock pieces in erosion.', l: 2 },
      { q: 'Firefighters spray water on burning wood. Which side of the fire triangle does this mainly take away, and how?', o: ['Fuel, because the water removes the wood', 'Oxygen, because water turns into air', 'Fuel, because wet wood becomes ash', 'Heat, because the water cools the wood below its ignition temperature'], a: 3, why: 'Cooling a fuel below its ignition temperature stops the burning. The wood is still there, but it is no longer hot enough.', l: 2 },
      { q: 'Kavya says, “Crushed chalk cannot be made into a stick again, so crushing chalk is a chemical change.” What is wrong with her reasoning?', o: ['Nothing is wrong with it', 'Crushed chalk can easily be pressed back into the same stick', 'A change is chemical only if a new substance forms, and the powder is still chalk', 'Crushing is a chemical change only for coloured chalk'], a: 2, why: 'Not being reversible does not make a change chemical. No new substance is formed, so crushing chalk is a physical change.', l: 3 },
      { q: 'Rusting has no flame, burning magnesium gives a dazzling light, and lime water quietly turns milky when you blow into it. What do all three have in common?', o: ['Heat and light are given out', 'A new gas bubbles out', 'They are over in a few seconds', 'A new substance is formed'], a: 3, why: 'Iron oxide, magnesium oxide and calcium carbonate are all new substances. That is the one thing every chemical change must have.', l: 3 },
      { q: 'Steps in a burning candle: P: wax vapour burns. Q: solid wax melts. R: liquid wax climbs the wick. S: liquid wax turns into vapour. Which is the right order?', o: ['Q, S, R, P', 'Q, R, S, P', 'P, Q, R, S', 'R, Q, S, P'], a: 1, why: 'Heat first melts the wax (Q), the liquid rises up the wick (R), it turns into vapour (S), and the vapour burns (P).', l: 3 },
      { q: 'A candle stands in a dish of clear lime water and is covered with a glass tumbler. The flame soon goes out, and the lime water turns milky. Which two things does this show?', o: ['Burning needs carbon dioxide, and it forms oxygen', 'Wax melts, and lime water is a fuel', 'Glass removes heat, and lime water cools the flame', 'Burning needs oxygen, and burning wax forms carbon dioxide'], a: 3, why: 'The flame dies when the oxygen under the tumbler is used up. Milky lime water is the test that shows carbon dioxide was formed.', l: 3 },
      { q: 'A sheet of paper lies in a sunny room and does not burn. When a magnifying glass focuses sunlight on one spot of it, that spot starts to burn. Which conclusion is correct?', o: ['The magnifying glass adds extra oxygen', 'The magnifying glass adds fuel to the paper', 'The focused sunlight heats the spot to the ignition temperature of paper', 'Sunlight is the fuel that burns'], a: 2, why: 'Fuel (paper) and oxygen (air) were already present. Only the heat side of the fire triangle was missing, and the focused sunlight supplied it.', l: 3 },
      { q: 'Ravi lists four changes: melting ice, chopping carrots, a mango ripening, paper burning. Which one is a physical change that cannot be reversed?', o: ['Melting ice', 'Chopping carrots', 'A mango ripening', 'Paper burning'], a: 1, why: 'Chopped carrot is still carrot, so the change is physical, but the pieces cannot be joined again. Melting ice can be reversed, and the other two are chemical changes.', l: 3 },
      { q: 'Which pair has one physical change and one chemical change?', o: ['Folding paper and crushing chalk', 'Rusting of iron and burning of wood', 'Milk turning into curd and a mango ripening', 'Melting of wax and burning of wax vapour'], a: 3, why: 'Melted wax is still wax (physical), but burning wax vapour forms new substances such as carbon dioxide (chemical). The first pair is physical and physical; the other two are chemical and chemical.', l: 3 },
      { q: 'Sara adds a white powder to a colourless liquid and it fizzes. She passes the gas into clear lime water, but the lime water stays clear. What can she conclude?', o: ['The gas is not carbon dioxide', 'The gas is carbon dioxide', 'No gas was formed at all', 'Lime water never changes with any gas'], a: 0, why: 'Carbon dioxide would have turned the lime water milky. The fizzing shows a gas was formed, so it must be some other gas.', l: 3 },
      { q: 'Tree roots grow into a rock and crack it. Later, the iron in its surface turns into a red layer. Then rain washes the broken pieces down to a river. What kinds of change are these, in order?', o: ['Chemical, physical, chemical', 'Physical, physical, chemical', 'Physical, chemical, physical', 'Chemical, chemical, physical'], a: 2, why: 'Cracking by roots only breaks the rock (physical). The red layer is new iron oxide (chemical). Carrying pieces away is erosion (physical).', l: 3 },
      { q: 'Bubbles are seen when (1) you blow air into tap water and when (2) baking soda is added to lemon juice. Why is only (2) a chemical change?', o: ['In (1) the bubbles are bigger', 'In (2) the bubbles are a new gas made in the reaction, but in (1) they are only the air blown in', 'Lemon juice comes from a plant', 'In (1) the water becomes warm'], a: 1, why: 'Bubbles alone prove nothing. In (2) carbon dioxide, a new substance, is formed. In (1) nothing new is made.', l: 3 }
    ],
    cards: [
      ['Physical change', 'A change in shape, size or state in which no new substance is formed.'],
      ['Chemical change', 'A change in which one or more new substances are formed.'],
      ['Test for carbon dioxide', 'Pass the gas through lime water. It turns milky.'],
      ['Lime water + carbon dioxide →', 'Calcium carbonate (white, insoluble) + water.'],
      ['Vinegar + baking soda →', 'Carbon dioxide + other substances. You see fizzing.'],
      ['What is rust?', 'Iron oxide, a new brown substance formed on iron.'],
      ['Magnesium + oxygen →', 'Magnesium oxide (white powder) + heat + light.'],
      ['Combustion', 'A reaction of a substance with oxygen that gives out heat and/or light.'],
      ['Three sides of the fire triangle', 'Fuel, oxygen and heat.'],
      ['Ignition temperature', 'The lowest temperature at which a substance catches fire.'],
      ['Changes in a burning candle', 'Melting and evaporation of wax: physical. Burning of wax vapour: chemical.'],
      ['Weathering and erosion', 'Weathering breaks rocks down. Erosion carries the pieces away.']
    ],
    words: [
      ['Bioluminescence', 'Light made by living things, such as fireflies, through a chemical change without heat.'],
      ['Chemical change', 'A change in which one or more new substances are formed.'],
      ['Chemical equation', 'A short way of writing a chemical reaction, such as Magnesium + Oxygen → Magnesium oxide.'],
      ['Chemical reaction', 'The process by which new substances are formed.'],
      ['Combustible substance', 'A substance that can burn, such as wood, paper, cotton or kerosene.'],
      ['Combustion', 'Burning: a substance reacts with oxygen and gives out heat and/or light.'],
      ['Erosion', 'The breaking and carrying away of rock pieces, soil and sediments by wind and flowing water.'],
      ['Fire triangle', 'A picture showing the three things a fire needs: fuel, oxygen and heat.'],
      ['Fuel', 'A combustible substance that burns in a fire.'],
      ['Ignition temperature', 'The lowest temperature at which a substance catches fire.'],
      ['Insoluble', 'Does not dissolve in water.'],
      ['Lime water', 'A clear solution of calcium hydroxide in water. It turns milky with carbon dioxide.'],
      ['Physical change', 'A change in physical properties such as shape, size or state, with no new substance formed.'],
      ['Rust', 'The brown substance (iron oxide) that forms on iron.'],
      ['Sediments', 'Sand, soil and stones formed when rocks break up.'],
      ['Weathering', 'The physical and chemical changes that break rocks down and finally form soil.']
    ],
    mistakes: [
      'If something looks different, a new substance must have formed → a new look alone is not enough: ice, water and steam look different but are all water.',
      'Bubbles always mean a chemical change → blowing air into tap water makes bubbles too; it is chemical only if a new gas or other new substance is formed.',
      'All physical changes can be reversed → crushed chalk, chopped vegetables and a burst balloon cannot be put back, yet no new substance is formed.',
      'Anything will burn if there is air around it → a fuel must also be heated to its ignition temperature before it catches fire.',
      'A burning candle shows only a chemical change → wax melting and evaporating are physical changes; only the burning of wax vapour is chemical.',
      'Weathering and erosion are the same thing → weathering breaks rocks down where they are; erosion carries the broken pieces away.'
    ]
  };
})();
