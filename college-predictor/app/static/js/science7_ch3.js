/* Science Studio Class 7, Chapter 3: Electricity: Circuits and their Components. Data for science7_core.js. */
(function () {
  var FF = ' font-family="Plus Jakarta Sans, Arial, sans-serif"';
  var NV = '#0E3A8A', OR = '#FF6B0A', GR = '#1F8B5C', RD = '#C23A3A', SK = '#5AA9E6', YL = '#F7C948', GY = '#7a869a';
  function S(w, h, label, bg, body) { return '<svg viewBox="0 0 ' + w + ' ' + h + '" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="' + label + '"><rect x="2" y="2" width="' + (w - 4) + '" height="' + (h - 4) + '" rx="16" fill="' + (bg || '#f4f7ff') + '"/>' + body + '</svg>'; }
  function T(x, y, s, sz, fill, anchor, bold) { return '<text x="' + x + '" y="' + y + '" font-size="' + (sz || 12) + '" fill="' + (fill || NV) + '"' + (anchor ? ' text-anchor="' + anchor + '"' : '') + (bold ? ' font-weight="700"' : '') + FF + '>' + s + '</text>'; }
  function Ln(x1, y1, x2, y2, c, w) { return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + (c || NV) + '" stroke-width="' + (w || 3) + '"/>'; }
  function Ld(x1, y1, x2, y2) { return Ln(x1, y1, x2, y2, GY, 1.2); }
  function P(pts, c, w) { return '<polyline points="' + pts + '" fill="none" stroke="' + (c || NV) + '" stroke-width="' + (w || 3) + '" stroke-linejoin="round"/>'; }
  function R(x, y, w, h, fill, stroke, rx, sw) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (rx || 0) + '" fill="' + fill + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 2) + '"' : '') + '/>'; }
  /* circuit symbols, centred on (x, y), lying on a horizontal wire */
  function cellS(x, y, posLeft, noLab) { var a = posLeft ? -6 : 6; return Ln(x + a, y - 15, x + a, y + 15, NV, 3) + Ln(x - a, y - 8, x - a, y + 8, NV, 6) + (noLab ? '' : T(x + a * 2.7, y - 12, '+', 14, RD, 'middle', 1) + T(x - a * 2.7, y - 12, '−', 14, NV, 'middle', 1)); }
  function batS(x, y) { return Ln(x - 15, y - 15, x - 15, y + 15, NV, 3) + Ln(x - 5, y - 8, x - 5, y + 8, NV, 6) + Ln(x + 5, y - 15, x + 5, y + 15, NV, 3) + Ln(x + 15, y - 8, x + 15, y + 8, NV, 6) + T(x - 26, y - 12, '+', 14, RD, 'middle', 1) + T(x + 26, y - 12, '−', 14, NV, 'middle', 1); }
  function lampS(x, y, on) {
    var s = '', i, a;
    if (on) for (i = 0; i < 8; i++) { a = i * Math.PI / 4 + Math.PI / 8; s += Ln(Math.round(x + 19 * Math.cos(a)), Math.round(y + 19 * Math.sin(a)), Math.round(x + 26 * Math.cos(a)), Math.round(y + 26 * Math.sin(a)), OR, 2.5); }
    return s + '<circle cx="' + x + '" cy="' + y + '" r="15" fill="' + (on ? YL : '#fff') + '" stroke="' + NV + '" stroke-width="2.5"/><path d="M' + (x - 15) + ',' + y + ' h6 a9,9 0 0 1 18,0 h6" fill="none" stroke="' + NV + '" stroke-width="2.5"/>';
  }
  function ledS(x, y, right, on) { return '<g transform="translate(' + x + ',' + y + ')' + (right ? '' : ' scale(-1,1)') + '"><polygon points="-9,-10 -9,10 9,0" fill="' + (on ? OR : '#fff') + '" stroke="' + NV + '" stroke-width="2.5" stroke-linejoin="round"/><line x1="9" y1="-10" x2="9" y2="10" stroke="' + NV + '" stroke-width="3"/><path d="M-2,-14 L6,-24 M1,-24 L6,-24 L6,-19 M8,-14 L16,-24 M11,-24 L16,-24 L16,-19" fill="none" stroke="' + (on ? OR : NV) + '" stroke-width="1.8"/></g>'; }
  function swS(x, y, closed) { return '<circle cx="' + (x - 16) + '" cy="' + y + '" r="3.5" fill="' + NV + '"/><circle cx="' + (x + 16) + '" cy="' + y + '" r="3.5" fill="' + NV + '"/>' + (closed ? Ln(x - 16, y, x + 16, y, NV, 3) : Ln(x - 16, y, x + 12, y - 14, NV, 3)); }
  function tri(x, y, d, c) { var p = d === 'r' ? [x - 6, y - 6, x - 6, y + 6, x + 6, y] : d === 'l' ? [x + 6, y - 6, x + 6, y + 6, x - 6, y] : d === 'd' ? [x - 6, y - 6, x + 6, y - 6, x, y + 6] : [x - 6, y + 6, x + 6, y + 6, x, y - 6]; return '<polygon points="' + p.join(',') + '" fill="' + (c || OR) + '"/>'; }
  function dots(path, n, dur) { var s = '', i; for (i = 0; i < n; i++) s += '<circle r="4" fill="' + OR + '"><animateMotion path="' + path + '" dur="' + dur + 's" begin="-' + (i * dur / n).toFixed(2) + 's" repeatCount="indefinite"/></circle>'; return s; }
  /* wires of a rectangular circuit: cell at cx on top, optional switch at sx on top, device at dx on the bottom */
  function circ(x1, y1, x2, y2, cx, sx, dx, led) { var r = led ? 9 : 15; return P([cx - 6, y1, x1, y1, x1, y2, dx - r, y2].join(' ')) + P([dx + r, y2, x2, y2, x2, y1, (sx ? sx + 16 : cx + 6), y1].join(' ')) + (sx ? Ln(cx + 6, y1, sx - 16, y1) : ''); }
  function hcell(x, y, w, h, posRight) { return R(x, y, w, h, '#FFB066', NV, 5) + R(posRight ? x + w : x - 6, y + h / 2 - 6, 6, 12, '#8a8f9c', NV, 1, 1) + T(posRight ? x + w - 13 : x + 13, y + h / 2 + 5, '+', 15, RD, 'middle', 1) + T(posRight ? x + 13 : x + w - 13, y + h / 2 + 5, '−', 15, NV, 'middle', 1); }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function each(root, sel, fn) { [].slice.call(root.querySelectorAll(sel)).forEach(fn); }
  var STAGE = 'style="width:100%;max-width:560px;margin:8px auto"';

  /* ---------- topic pictures (360 x 260) ---------- */
  var tTorch = S(360, 260, 'Inside a torch: two cells, a lamp and a sliding switch', '#fff8ef',
    T(180, 30, 'Inside a torch', 15, NV, 'middle', 1) +
    '<polygon points="250,90 300,75 300,185 250,170" fill="#ffe9a8" stroke="' + NV + '" stroke-width="2"/>' +
    R(60, 100, 190, 60, '#cfe3f7', NV, 10) + '<circle cx="262" cy="130" r="10" fill="' + YL + '" stroke="' + NV + '" stroke-width="2"/>' +
    hcell(80, 113, 76, 34, true) + hcell(162, 113, 76, 34, true) + P('64,130 67,122 70,138 73,122 76,138 80,130', NV, 2) +
    R(140, 92, 40, 8, RD, NV, 3, 1.5) + Ln(304, 110, 338, 98, OR, 3) + Ln(306, 130, 342, 130, OR, 3) + Ln(304, 150, 338, 162, OR, 3) +
    T(160, 70, 'Switch', 12, NV, 'middle', 1) + Ld(160, 74, 160, 91) + T(262, 58, 'Lamp', 12, NV, 'middle', 1) + Ld(262, 62, 262, 119) +
    T(157, 200, 'Two cells (a battery)', 12, NV, 'middle', 1) + Ld(157, 187, 157, 149) + T(14, 200, 'Spring', 12, NV, '', 1) + Ld(40, 188, 68, 140) +
    T(180, 238, 'Switch ON → path complete → lamp glows', 12, OR, 'middle', 1));

  var tCell = S(360, 260, 'An electric cell with its positive and negative terminals and its symbol', '#f4f7ff',
    T(180, 30, 'An electric cell', 15, NV, 'middle', 1) + R(85, 52, 20, 12, '#8a8f9c', NV, 2) + R(60, 64, 70, 132, '#FFB066', NV, 6) + R(64, 196, 62, 6, '#8a8f9c', NV, 2, 1.5) +
    T(95, 92, '+', 22, RD, 'middle', 1) + T(95, 186, '−', 22, NV, 'middle', 1) +
    Ld(107, 58, 160, 58) + T(165, 56, 'Positive terminal (+)', 12, RD, '', 1) + T(165, 72, 'the small metal cap', 12) +
    Ld(132, 122, 160, 122) + T(165, 120, 'Chemicals stored inside', 12) + T(165, 136, 'give electrical energy', 12) +
    T(165, 172, 'Symbol:', 12, NV, '', 1) + Ln(225, 168, 254, 168) + cellS(260, 168, true) + Ln(266, 168, 295, 168) +
    Ld(128, 199, 160, 207) + T(165, 211, 'Negative terminal (−)', 12, NV, '', 1) + T(165, 227, 'the flat metal disc', 12));

  var tBat = S(360, 260, 'Two cells joined correctly and wrongly to make a battery', '#fff8ef',
    T(180, 28, 'Making a battery', 15, NV, 'middle', 1) +
    hcell(60, 50, 70, 30, true) + hcell(136, 50, 70, 30, true) + T(228, 63, '✔ + touches −', 12, GR, '', 1) + T(228, 79, 'lamp glows', 12, GR) +
    hcell(60, 110, 70, 30, true) + hcell(142, 110, 70, 30, false) + T(228, 123, '✘ + touches +', 12, RD, '', 1) + T(228, 139, 'no glow', 12, RD) +
    hcell(60, 170, 70, 30, false) + hcell(130, 170, 70, 30, true) + T(228, 183, '✘ − touches −', 12, RD, '', 1) + T(228, 199, 'no glow', 12, RD) +
    T(180, 238, 'Battery = two or more cells joined + to −', 12.5, NV, 'middle', 1));

  var tLamps = S(360, 260, 'A filament lamp and an LED side by side', '#f4f7ff',
    T(180, 28, 'Two kinds of lamps', 15, NV, 'middle', 1) + Ln(165, 45, 165, 245, '#d5dcee', 1.5) +
    '<circle cx="95" cy="110" r="38" fill="#fff6cf" stroke="' + NV + '" stroke-width="2"/>' + R(80, 146, 30, 26, '#aab1c0', NV, 3) + R(90, 172, 10, 6, '#4a5265', NV, 1, 1) +
    P('88,146 85,114', NV, 1.5) + P('102,146 105,114', NV, 1.5) + P('85,114 88,108 91,118 94,108 97,118 100,108 103,118 105,114', OR, 2) +
    T(95, 62, 'Filament', 12, NV, 'middle', 1) + Ld(95, 66, 95, 108) + T(95, 198, '2 terminals', 12, NV, 'middle') + T(95, 214, '(case and tip)', 12, NV, 'middle') + T(95, 240, 'Filament lamp', 13, NV, 'middle', 1) +
    '<path d="M215,115 v-20 a20,20 0 0 1 40,0 v20 z" fill="#ff9a9a" stroke="' + NV + '" stroke-width="2"/>' + R(211, 115, 48, 6, '#ff7a7a', NV, 2, 1.5) + Ln(225, 121, 225, 185, '#5b6375', 3) + Ln(245, 121, 245, 160, '#5b6375', 3) +
    T(235, 62, 'No filament', 12, NV, 'middle', 1) + Ld(235, 66, 235, 76) + Ld(247, 155, 262, 155) + T(266, 159, 'short: −', 12, NV, '', 1) + Ld(227, 180, 262, 180) + T(266, 184, 'long: +', 12, RD, '', 1) +
    T(260, 214, 'glows one way only', 12, NV, 'middle') + T(260, 240, 'LED', 13, NV, 'middle', 1));

  var tCirc = S(360, 260, 'A closed circuit: current flows from the positive terminal through the lamp to the negative terminal', '#fff8ef',
    T(180, 28, 'A closed circuit', 15, NV, 'middle', 1) + circ(70, 70, 290, 190, 130, 245, 180) + cellS(130, 70, true) + swS(245, 70, true) + lampS(180, 190, true) +
    tri(70, 130, 'd') + tri(115, 190, 'r') + tri(290, 130, 'u') + tri(188, 70, 'l') + dots('M124,70 L70,70 L70,190 L290,190 L290,70 L136,70', 3, 5) +
    T(130, 102, 'cell', 12, NV, 'middle') + T(245, 96, 'switch (ON)', 12, NV, 'middle') + T(180, 134, 'Current flows from + to −', 12, OR, 'middle', 1) + T(180, 156, 'lamp glows', 12, NV, 'middle') +
    T(180, 238, 'Complete path = closed circuit', 12.5, NV, 'middle', 1));

  var tSw = S(360, 260, 'The same circuit with the switch on and with the switch off', '#f4f7ff',
    T(180, 26, 'A switch opens or closes the path', 14, NV, 'middle', 1) +
    T(95, 52, 'Switch ON', 13, GR, 'middle', 1) + circ(30, 80, 160, 180, 65, 125, 95) + cellS(65, 80, true) + swS(125, 80, true) + lampS(95, 180, true) + T(95, 228, 'closed circuit: glows', 12, GR, 'middle', 1) +
    T(265, 52, 'Switch OFF', 13, RD, 'middle', 1) + circ(200, 80, 330, 180, 235, 295, 265) + cellS(235, 80, true) + swS(295, 80, false) + lampS(265, 180, false) + T(295, 104, 'gap', 12, RD, 'middle', 1) + T(265, 228, 'open circuit: no glow', 12, RD, 'middle', 1));

  var tSym = S(360, 260, 'Circuit symbols for cell, battery, lamp, LED and switch', '#fff8ef',
    T(180, 28, 'Circuit symbols', 15, NV, 'middle', 1) +
    R(20, 47, 150, 54, '#fff', '#d5dcee', 10, 1.5) + Ln(32, 75, 54, 75) + cellS(60, 75, true) + Ln(66, 75, 88, 75) + T(100, 79, 'Cell', 12, NV, '', 1) +
    R(190, 47, 150, 54, '#fff', '#d5dcee', 10, 1.5) + Ln(200, 75, 215, 75) + batS(230, 75) + Ln(245, 75, 260, 75) + T(272, 79, 'Battery', 12, NV, '', 1) +
    R(20, 107, 150, 54, '#fff', '#d5dcee', 10, 1.5) + Ln(30, 135, 45, 135) + lampS(60, 135, false) + Ln(75, 135, 90, 135) + T(100, 139, 'Lamp', 12, NV, '', 1) +
    R(190, 107, 150, 54, '#fff', '#d5dcee', 10, 1.5) + Ln(200, 137, 221, 137) + ledS(230, 137, true, false) + Ln(239, 137, 260, 137) + T(272, 141, 'LED', 12, NV, '', 1) +
    R(20, 167, 150, 54, '#fff', '#d5dcee', 10, 1.5) + Ln(30, 197, 44, 197) + swS(60, 197, true) + Ln(76, 197, 90, 197) + T(100, 201, 'Switch ON', 12, NV, '', 1) +
    R(190, 167, 150, 54, '#fff', '#d5dcee', 10, 1.5) + Ln(200, 199, 214, 199) + swS(230, 199, false) + Ln(246, 199, 260, 199) + T(272, 203, 'Switch OFF', 12, NV, '', 1) +
    T(180, 244, 'A plain line stands for a wire', 12, OR, 'middle', 1));

  var tCond = S(360, 260, 'A tester with a metal key in the gap, and lists of conductors and insulators', '#f4f7ff',
    T(180, 26, 'Conductor or insulator?', 15, NV, 'middle', 1) +
    P('114,60 60,60 60,130 150,130') + P('210,130 300,130 300,60 255,60') + Ln(126, 60, 225, 60) + cellS(120, 60, true) + lampS(240, 60, true) +
    R(150, 124, 60, 12, '#aab1c0', NV, 5) + '<circle cx="150" cy="130" r="4" fill="' + NV + '"/><circle cx="210" cy="130" r="4" fill="' + NV + '"/>' + T(180, 152, 'metal key in the gap', 12, NV, 'middle') +
    R(20, 165, 152, 84, '#eaf7f0', GR, 12, 1.5) + T(96, 185, 'Conductors', 13, GR, 'middle', 1) + T(96, 203, 'copper, iron, steel,', 12, NV, 'middle') + T(96, 219, 'aluminium, coins', 12, NV, 'middle') + T(96, 238, 'lamp glows', 12, GR, 'middle', 1) +
    R(188, 165, 152, 84, '#fdeeee', RD, 12, 1.5) + T(264, 185, 'Insulators', 13, RD, 'middle', 1) + T(264, 203, 'plastic, rubber, wood,', 12, NV, 'middle') + T(264, 219, 'glass, paper, cloth', 12, NV, 'middle') + T(264, 238, 'lamp stays off', 12, RD, 'middle', 1));

  /* ---------- infographics (800 x 520) ---------- */
  var p1 = S(800, 520, 'Cut-away view of a torch showing the path of the current through cells, lamp, metal strip and switch', '#fff8ef',
    T(400, 50, 'Inside a torch: the path of the current', 24, NV, 'middle', 1) +
    '<polygon points="520,180 640,140 640,380 520,340" fill="#ffe9a8" stroke="' + NV + '" stroke-width="3"/>' + R(120, 200, 400, 120, '#cfe3f7', NV, 20, 3) +
    '<circle cx="560" cy="260" r="22" fill="' + YL + '" stroke="' + NV + '" stroke-width="3"/>' +
    hcell(170, 228, 160, 64, true) + hcell(336, 228, 160, 64, true) + Ln(502, 260, 538, 260, GR, 4) +
    P('134,260 140,246 146,274 152,246 158,274 164,246 170,260', NV, 3) + P('134,260 134,212 300,212', GR, 4) + P('360,212 546,212 556,238', GR, 4) + Ln(300, 212, 360, 212, RD, 5) + R(290, 186, 80, 14, RD, NV, 5) +
    tri(520, 260, 'r') + tri(450, 212, 'l') + tri(220, 212, 'l') + tri(134, 236, 'd') +
    Ln(648, 210, 730, 180, OR, 4) + Ln(650, 260, 740, 260, OR, 4) + Ln(648, 310, 730, 340, OR, 4) +
    T(330, 150, 'Switch (ON)', 16, NV, 'middle', 1) + Ld(330, 156, 330, 185) + T(170, 176, 'Metal strip', 16, NV, 'middle', 1) + Ld(170, 181, 170, 210) +
    T(560, 118, 'Lamp', 16, NV, 'middle', 1) + Ld(560, 124, 560, 237) + T(655, 128, 'Reflector', 16, NV, '', 1) + Ld(680, 134, 625, 165) +
    T(335, 358, 'Two cells joined + to − (a battery)', 16, NV, 'middle', 1) + Ld(335, 342, 335, 293) + T(60, 358, 'Spring', 16, NV, '', 1) + Ld(100, 343, 148, 276) +
    T(60, 410, '① Slide the switch ON: the gap in the path closes.', 16) + T(60, 437, '② Current leaves the + terminal of the battery.', 16) +
    T(60, 464, '③ It passes through the lamp, and the lamp glows.', 16) + T(60, 491, '④ It returns along the metal strip and switch to the − terminal.', 16));

  var p2 = S(800, 520, 'Comparison of a closed circuit where the lamp glows and an open circuit where it does not', '#f4f7ff',
    T(400, 50, 'Closed circuit or open circuit?', 24, NV, 'middle', 1) +
    R(30, 78, 360, 362, '#fff', GR, 16) + T(210, 116, 'CLOSED circuit', 20, GR, 'middle', 1) + circ(90, 170, 330, 340, 160, 260, 210) + cellS(160, 170, true) + swS(260, 170, true) + lampS(210, 340, true) +
    tri(90, 255, 'd') + tri(140, 340, 'r') + tri(330, 255, 'u') + tri(205, 170, 'l') + dots('M154,170 L90,170 L90,340 L330,340 L330,170 L166,170', 4, 6) +
    T(260, 204, 'Switch ON', 15, NV, 'middle') + T(210, 262, 'current', 15, OR, 'middle', 1) + T(210, 398, 'The path is complete.', 16, NV, 'middle') + T(210, 423, 'Current flows, the lamp glows.', 16, GR, 'middle', 1) +
    R(410, 78, 360, 362, '#fff', RD, 16) + T(590, 116, 'OPEN circuit', 20, RD, 'middle', 1) + circ(470, 170, 710, 340, 540, 640, 590) + cellS(540, 170, true) + swS(640, 170, false) + lampS(590, 340, false) +
    T(640, 204, 'Switch OFF: a gap', 15, RD, 'middle') + T(590, 262, 'no current', 15, GY, 'middle', 1) + T(590, 398, 'The path is broken.', 16, NV, 'middle') + T(590, 423, 'No current, so no glow.', 16, RD, 'middle', 1) +
    T(400, 482, 'A loose wire, a fused lamp or a missing cell also opens the circuit.', 16, NV, 'middle', 1));

  function card(i, name, sym, note) { var x = 30 + (i % 4) * 187, y = i < 4 ? 80 : 285, cx = x + 87; return R(x, y, 175, 185, '#fff', '#d5dcee', 14) + T(cx, y + 32, name, 17, NV, 'middle', 1) + '<g transform="translate(' + cx + ',' + (y + 100) + ') scale(1.6)">' + sym + '</g>' + T(cx, y + 166, note, 15, OR, 'middle', 1); }
  var p3 = S(800, 520, 'Chart of circuit symbols: cell, battery, lamp, LED, switch off, switch on and wire', '#fff8ef',
    T(400, 50, 'Circuit symbols: a picture language', 24, NV, 'middle', 1) +
    card(0, 'Electric cell', Ln(-34, 0, -6, 0) + cellS(0, 0, true) + Ln(6, 0, 34, 0), 'long line = +') +
    card(1, 'Battery', Ln(-38, 0, -15, 0) + batS(0, 0) + Ln(15, 0, 38, 0), '2 or more cells') +
    card(2, 'Lamp', Ln(-36, 0, -15, 0) + lampS(0, 0, false) + Ln(15, 0, 36, 0), 'filament lamp') +
    card(3, 'LED', Ln(-34, 4, -9, 4) + ledS(0, 4, true, false) + Ln(9, 4, 34, 4), 'current one way') +
    card(4, 'Switch OFF', Ln(-38, 4, -16, 4) + swS(0, 4, false) + Ln(16, 4, 38, 4), 'gap: open') +
    card(5, 'Switch ON', Ln(-38, 0, -16, 0) + swS(0, 0, true) + Ln(16, 0, 38, 0), 'no gap: closed') +
    card(6, 'Wire', Ln(-38, 0, 38, 0), 'a plain line') +
    R(591, 285, 175, 185, '#eaf1ff', NV, 14) + T(678, 317, 'Why symbols?', 17, NV, 'middle', 1) + T(678, 352, 'Quick to draw.', 15, NV, 'middle') + T(678, 380, 'The same for', 15, NV, 'middle') + T(678, 404, 'everyone, so', 15, NV, 'middle') + T(678, 428, 'anyone can read', 15, NV, 'middle') + T(678, 452, 'the diagram.', 15, NV, 'middle') +
    T(400, 500, 'In an LED symbol the triangle points the way the current can pass.', 15, NV, 'middle'));

  var p4 = S(800, 520, 'A filament lamp, an LED, and an LED connected the right way and the wrong way', '#f4f7ff',
    T(400, 50, 'Filament lamp and LED', 24, NV, 'middle', 1) +
    R(30, 80, 240, 410, '#fff', '#d5dcee', 16) + T(150, 114, 'Filament lamp', 18, NV, 'middle', 1) +
    '<circle cx="150" cy="215" r="60" fill="#fff6cf" stroke="' + NV + '" stroke-width="3"/>' + R(122, 270, 56, 50, '#aab1c0', NV, 5) + R(140, 320, 20, 10, '#4a5265', NV, 2, 1.5) +
    P('134,270 130,226', NV, 2) + P('166,270 170,226', NV, 2) + P('130,226 135,216 140,234 145,216 150,234 155,216 160,234 165,216 170,226', OR, 3) + T(150, 196, 'filament', 15, RD, 'middle', 1) +
    T(150, 372, 'A thin wire (filament)', 15, NV, 'middle') + T(150, 396, 'gets hot and glows.', 15, NV, 'middle') + T(150, 432, 'Glows whichever way', 15, GR, 'middle', 1) + T(150, 456, 'the cell is joined.', 15, GR, 'middle', 1) +
    R(280, 80, 240, 410, '#fff', '#d5dcee', 16) + T(400, 114, 'LED', 18, NV, 'middle', 1) +
    '<path d="M370,235 v-40 a30,30 0 0 1 60,0 v40 z" fill="#ff9a9a" stroke="' + NV + '" stroke-width="3"/>' + R(364, 235, 72, 10, '#ff7a7a', NV, 3) + Ln(385, 245, 385, 335, '#5b6375', 4) + Ln(415, 245, 415, 300, '#5b6375', 4) +
    T(376, 332, 'long: +', 15, RD, 'end', 1) + T(424, 298, 'short: −', 15, NV, '', 1) +
    T(400, 372, 'No filament inside.', 15, NV, 'middle') + T(400, 396, 'Uses less electricity.', 15, NV, 'middle') + T(400, 432, 'Glows only when + wire', 15, RD, 'middle', 1) + T(400, 456, 'joins + side of battery.', 15, RD, 'middle', 1) +
    R(530, 80, 240, 410, '#fff', '#d5dcee', 16) + T(650, 114, 'LED with a battery (2 cells)', 17, NV, 'middle', 1) +
    P([635, 160, 580, 160, 580, 240, 641, 240].join(' ')) + P([659, 240, 720, 240, 720, 160, 665, 160].join(' ')) + batS(650, 160) + ledS(650, 240, true, true) + tri(580, 200, 'd') + tri(720, 200, 'u') + T(650, 276, '✔ glows', 16, GR, 'middle', 1) +
    P([635, 330, 580, 330, 580, 410, 641, 410].join(' ')) + P([659, 410, 720, 410, 720, 330, 665, 330].join(' ')) + batS(650, 330) + ledS(650, 410, false, false) + T(650, 446, '✘ no glow', 16, RD, 'middle', 1) + T(650, 472, 'LED is reversed', 15, NV, 'middle'));

  function col(x, list, c) { var s = '', i; for (i = 0; i < list.length; i++) s += T(x + (i % 2 ? 270 : 90), 182 + Math.floor(i / 2) * 36, list[i], 16, c, 'middle'); return s; }
  var p5 = S(800, 520, 'Lists of conductors and insulators, and a wire with copper inside and plastic outside', '#fff8ef',
    T(400, 50, 'Conductors and insulators', 24, NV, 'middle', 1) +
    R(30, 80, 360, 215, '#eaf7f0', GR, 16) + T(210, 116, 'CONDUCTORS', 20, GR, 'middle', 1) + T(210, 142, 'current passes easily', 15, NV, 'middle') + col(30, ['copper wire', 'iron nail', 'steel spoon', 'aluminium foil', 'coin', 'metal key'], NV) +
    R(410, 80, 360, 215, '#fdeeee', RD, 16) + T(590, 116, 'INSULATORS', 20, RD, 'middle', 1) + T(590, 142, 'current cannot pass easily', 15, NV, 'middle') + col(410, ['plastic scale', 'rubber eraser', 'wooden stick', 'glass bangle', 'paper', 'cotton thread'], NV) +
    R(30, 312, 740, 186, '#fff', '#d5dcee', 16) + T(400, 344, 'Both are useful: look at a wire', 18, NV, 'middle', 1) +
    R(80, 395, 280, 40, RD, NV, 20) + R(360, 407, 90, 16, '#d98a3d', NV, 3) +
    T(405, 384, 'Copper = conductor', 15, NV, 'middle', 1) + Ld(405, 389, 405, 406) + T(220, 468, 'Plastic cover = insulator', 15, NV, 'middle', 1) + Ld(220, 452, 220, 436) +
    T(520, 392, 'The metal inside carries the', 15) + T(520, 416, 'current. The plastic outside', 15) + T(520, 440, 'keeps your fingers safe.', 15) + T(520, 472, 'Switches and plugs too.', 15, OR, '', 1));

  /* ---------- labs ---------- */
  var labBuild = {
    id: 'build', icon: '🔌', title: 'Circuit builder', desc: 'A model circuit. Change the parts, predict whether the lamp will glow, then test.',
    html: function () {
      return '<div class="oc-ctl"><label>Change the circuit</label><button type="button" class="s7-btn" data-act="cell">🔋 Turn the cell around</button><button type="button" class="s7-btn" data-act="sw">Switch</button><button type="button" class="s7-btn" data-act="dev">Device</button><button type="button" class="s7-btn" data-act="led">↔ Turn the LED around</button><button type="button" class="s7-btn" data-act="cut">Wire</button></div>' +
        '<div class="c3-stage" ' + STAGE + '></div>' +
        '<div class="oc-ctl"><label>Your prediction</label><button type="button" class="s7-chipx" data-p="1">💡 It will glow</button><button type="button" class="s7-chipx" data-p="0">🌑 It will not glow</button><button type="button" class="s7-btn on" data-act="test">Test it</button></div>' +
        '<div class="c3-msg oc-note">Set up a circuit, choose a prediction, then press Test it.</div><p class="oc-small c3-score"></p><p class="oc-small">Model: a real LED needs a battery of two cells to glow; one cell is not enough.</p>';
    },
    init: function (root) {
      var st = { pos: true, sw: false, led: false, right: true, cut: false }, pred = null, tested = false, tries = 0, right = 0;
      var stage = root.querySelector('.c3-stage'), msg = root.querySelector('.c3-msg'), score = root.querySelector('.c3-score');
      function glows() { return st.sw && !st.cut && (!st.led || st.right === st.pos); }
      function draw() {
        var g = tested && glows(), flow = tested && st.sw && !st.cut && g;
        var b = T(180, 26, tested ? (g ? 'It glows' : 'It does not glow') : 'Will it glow?', 15, tested ? (g ? GR : RD) : NV, 'middle', 1) +
          circ(50, 60, 310, 200, 130, 240, 180, st.led) + cellS(130, 60, st.pos) + swS(240, 60, st.sw) + (st.led ? ledS(180, 200, st.right, g) : lampS(180, 200, g)) +
          T(130, 96, 'cell', 12, NV, 'middle') + T(240, 96, st.sw ? 'switch ON' : 'switch OFF', 12, st.sw ? GR : RD, 'middle', 1) + T(180, 238, st.led ? 'LED' : 'filament lamp', 12, NV, 'middle', 1);
        if (st.cut) b += R(44, 120, 12, 20, '#f4f7ff') + T(62, 134, 'broken wire', 12, RD, '', 1);
        if (flow) b += dots(st.pos ? 'M124,60 L50,60 L50,200 L310,200 L310,60 L136,60' : 'M136,60 L310,60 L310,200 L50,200 L50,60 L124,60', 4, 5) + T(180, 140, 'current: + to −', 12, OR, 'middle', 1);
        else b += T(180, 145, tested ? 'no current' : '?', tested ? 12 : 34, tested ? GY : OR, 'middle', 1);
        stage.innerHTML = S(360, 250, 'Model circuit with a cell, a switch and a ' + (st.led ? 'LED' : 'lamp'), '#f4f7ff', b);
        root.querySelector('[data-act="sw"]').textContent = st.sw ? 'Switch: ON (tap for OFF)' : 'Switch: OFF (tap for ON)';
        root.querySelector('[data-act="dev"]').textContent = st.led ? 'Device: LED (tap for lamp)' : 'Device: lamp (tap for LED)';
        root.querySelector('[data-act="cut"]').textContent = st.cut ? '🩹 Mend the wire' : '✂ Break the wire';
        root.querySelector('[data-act="led"]').disabled = !st.led;
        each(root, '[data-p]', function (c) { c.className = 's7-chipx' + (pred !== null && +c.getAttribute('data-p') === pred ? ' sel' : ''); });
        score.textContent = tries ? 'Correct predictions: ' + right + ' of ' + tries : '';
      }
      function why() {
        if (!st.sw) return 'The switch is OFF, so there is a gap in the path. This is an open circuit and no current flows.';
        if (st.cut) return 'The wire is broken. Even a small gap makes the circuit open, so no current flows.';
        if (st.led && st.right !== st.pos) return 'The path is complete, but the LED is the wrong way round. An LED lets current pass in one direction only: its + wire must be joined to the + side of the cell.';
        if (st.led) return 'Closed circuit, and the + wire of the LED is joined to the + side of the cell. Current flows and the LED glows.';
        return 'Closed circuit: current flows from the + terminal, through the lamp, back to the − terminal. A filament lamp glows whichever way the cell faces.';
      }
      root.addEventListener('click', function (e) {
        var t = e.target.closest('[data-act],[data-p]'); if (!t || !root.contains(t)) return;
        var a = t.getAttribute('data-act');
        if (t.hasAttribute('data-p')) { if (tested) { tested = false; msg.className = 'c3-msg oc-note'; msg.textContent = 'New prediction chosen. Press Test it.'; } pred = +t.getAttribute('data-p'); return draw(); }
        if (a === 'test') {
          if (tested) return;
          if (pred === null) { msg.className = 'c3-msg oc-alert'; msg.textContent = 'First choose a prediction: will it glow or not?'; return; }
          tested = true; tries++; var ok = (pred === 1) === glows(); if (ok) right++;
          msg.className = 'c3-msg ' + (ok ? 'oc-good' : 'oc-alert'); msg.innerHTML = '<b>' + (ok ? '✅ You predicted correctly. ' : '❌ Not what you predicted. ') + '</b>' + why() + ' Now change something and predict again.';
          return draw();
        }
        if (a === 'cell') st.pos = !st.pos; else if (a === 'sw') st.sw = !st.sw; else if (a === 'dev') st.led = !st.led; else if (a === 'led') st.right = !st.right; else if (a === 'cut') st.cut = !st.cut;
        tested = false; pred = null; msg.className = 'c3-msg oc-note'; msg.textContent = 'Circuit changed. Choose a prediction, then press Test it.'; draw();
      });
      draw();
    }
  };

  var OBJ = [['Iron nail', '🔩', 1], ['Rubber eraser', '🧽', 0], ['Copper wire', '🧵', 1], ['Plastic scale', '📏', 0], ['Steel spoon', '🥄', 1], ['Wooden stick', '🥢', 0], ['Coin', '🪙', 1], ['Glass bangle', '⭕', 0], ['Aluminium foil', '✨', 1], ['Paper', '📄', 0], ['Metal key', '🔑', 1], ['Cotton thread', '🧶', 0]];
  var labTest = {
    id: 'tester', icon: '🔑', title: 'Conductor tester', desc: 'A model tester. Put an object in the gap, predict conductor or insulator, and watch the lamp.',
    html: function () {
      return '<div class="c3-stage" ' + STAGE + '></div><div class="oc-ctl"><label>1. Tap an object to put it in the gap</label>' + OBJ.map(function (o, i) { return '<button type="button" class="s7-chipx" data-i="' + i + '">' + o[1] + ' ' + o[0] + '</button>'; }).join('') + '</div>' +
        '<div class="oc-ctl"><label>2. Predict</label><button type="button" class="s7-btn" data-g="1">Conductor: lamp will glow</button><button type="button" class="s7-btn" data-g="0">Insulator: lamp stays off</button><button type="button" class="s7-btn" data-reset="1">🔁 Start again</button></div>' +
        '<div class="c3-msg oc-note">Tap an object first.</div><p class="oc-small c3-score"></p>';
    },
    init: function (root) {
      var cur = -1, shown = false, done = {}, n = 0, right = 0;
      var stage = root.querySelector('.c3-stage'), msg = root.querySelector('.c3-msg'), score = root.querySelector('.c3-score');
      function draw() {
        var o = cur >= 0 ? OBJ[cur] : null, on = !!(o && shown && o[2]);
        var b = T(180, 26, 'Conduction tester', 15, NV, 'middle', 1) + P('114,55 60,55 60,150 145,150') + P('215,150 300,150 300,55 255,55') + Ln(126, 55, 225, 55) + cellS(120, 55, true) + lampS(240, 55, on) +
          '<circle cx="145" cy="150" r="5" fill="' + NV + '"/><circle cx="215" cy="150" r="5" fill="' + NV + '"/>';
        if (o) b += R(145, 135, 70, 30, o[2] ? '#c9cfdb' : '#f3dfc0', NV, 8) + T(180, 157, o[1], 18, NV, 'middle') + T(180, 186, o[0], 13, NV, 'middle', 1);
        else b += T(180, 155, 'gap', 13, RD, 'middle', 1) + T(180, 186, 'nothing in the gap: open circuit', 12, NV, 'middle');
        if (o) b += T(180, 106, shown ? (on ? 'Lamp glows: conductor' : 'Lamp off: insulator') : '?', shown ? 13 : 30, shown ? (on ? GR : RD) : OR, 'middle', 1);
        if (on) b += dots('M114,55 L60,55 L60,150 L300,150 L300,55 L126,55', 4, 5);
        stage.innerHTML = S(360, 205, 'Tester circuit with a cell, a lamp and a gap for objects', '#f4f7ff', b);
        each(root, '[data-i]', function (c) { var i = +c.getAttribute('data-i'); c.className = 's7-chipx' + (done[i] ? (done[i] === 1 ? ' ok' : ' no') : i === cur ? ' sel' : ''); c.disabled = !!done[i]; });
        score.textContent = 'Score: ' + right + ' right out of ' + n + ' tested (' + OBJ.length + ' objects in all)';
      }
      root.addEventListener('click', function (e) {
        var t = e.target.closest('[data-i],[data-g],[data-reset]'); if (!t || !root.contains(t)) return;
        if (t.hasAttribute('data-reset')) { cur = -1; shown = false; done = {}; n = 0; right = 0; msg.className = 'c3-msg oc-note'; msg.textContent = 'Tap an object first.'; return draw(); }
        if (t.hasAttribute('data-i')) { cur = +t.getAttribute('data-i'); shown = false; msg.className = 'c3-msg oc-note'; msg.textContent = OBJ[cur][0] + ' is in the gap. Now predict: conductor or insulator?'; return draw(); }
        if (cur < 0 || shown) { msg.className = 'c3-msg oc-alert'; msg.textContent = 'Tap a new object first.'; return; }
        var o = OBJ[cur], ok = +t.getAttribute('data-g') === o[2]; shown = true; n++; if (ok) right++; done[cur] = ok ? 1 : 2;
        msg.className = 'c3-msg ' + (ok ? 'oc-good' : 'oc-alert');
        msg.innerHTML = '<b>' + (ok ? '✅ Right. ' : '❌ Not quite. ') + '</b>' + o[0] + (o[2] ? ' lets current pass, so the circuit is complete and the lamp glows. It is a conductor.' : ' does not let current pass easily, so the circuit stays open and the lamp stays off. It is an insulator.') +
          (n === OBJ.length ? ' <b>All tested: ' + right + ' of ' + n + ' correct.</b> Notice that the conductors here are all metals.' : '');
        draw();
      });
      draw();
    }
  };

  var labBat = {
    id: 'battery', icon: '🔋', title: 'Battery maker', desc: 'A model cell holder. Flip the two cells and see which arrangements light the lamp, then take the challenge.',
    html: function () {
      return '<div class="oc-ctl"><label>Flip a cell (or tap it in the picture)</label><button type="button" class="s7-btn" data-c="0">↔ Flip cell 1</button><button type="button" class="s7-btn" data-c="1">↔ Flip cell 2</button><button type="button" class="s7-btn on" data-ch="1">🎯 Challenge me</button></div>' +
        '<div class="c3-stage" ' + STAGE + '></div>' +
        '<div class="oc-ctl c3-ask" style="display:none"><label>Will the lamp glow?</label><button type="button" class="s7-chipx" data-y="1">💡 Yes</button><button type="button" class="s7-chipx" data-y="0">🌑 No</button></div>' +
        '<div class="c3-msg oc-note"></div><p class="oc-small c3-score"></p>';
    },
    init: function (root) {
      var pr = [true, true], hidden = false, n = 0, right = 0;
      var stage = root.querySelector('.c3-stage'), msg = root.querySelector('.c3-msg'), score = root.querySelector('.c3-score'), ask = root.querySelector('.c3-ask');
      function glows() { return pr[0] === pr[1]; }
      function why() {
        if (glows()) return 'The + terminal of one cell touches the − terminal of the next. The two cells work together as a battery, so the lamp glows.' + (pr[0] ? '' : ' Both cells are turned around, so the current simply flows the other way. A filament lamp does not mind.');
        return (pr[0] ? 'The two + terminals face each other.' : 'The two − terminals face each other.') + ' The cells push against each other, so no current flows and the lamp stays off.';
      }
      function cellG(i) { var x = 50 + i * 90; return '<g data-c="' + i + '" style="cursor:pointer">' + hcell(x, 80, 84, 44, pr[i]) + T(x + 42, 107, 'cell ' + (i + 1), 12, NV, 'middle') + '</g>'; }
      function draw() {
        var g = !hidden && glows();
        var b = T(180, 26, hidden ? 'Will the lamp glow?' : (g ? 'The lamp glows' : 'The lamp does not glow'), 15, hidden ? NV : (g ? GR : RD), 'middle', 1) +
          R(38, 72, 196, 60, '#e7ecf7', NV, 8) + cellG(0) + cellG(1) + P('38,102 20,102 20,185 165,185') + P('195,185 330,185 330,102 234,102') + lampS(180, 185, g) +
          T(136, 62, 'cell holder', 12, NV, 'middle') + (hidden ? T(180, 160, '?', 26, OR, 'middle', 1) : '') + T(280, 92, 'wire', 12, NV, 'middle');
        if (g) b += dots(pr[0] ? 'M234,102 L330,102 L330,185 L20,185 L20,102 L38,102' : 'M38,102 L20,102 L20,185 L330,185 L330,102 L234,102', 4, 5);
        stage.innerHTML = S(360, 225, 'Two cells in a holder joined to a lamp', '#fff8ef', b);
        ask.style.display = hidden ? '' : 'none';
        score.textContent = n ? 'Challenge score: ' + right + ' of ' + n : '';
      }
      function say() { msg.className = 'c3-msg ' + (glows() ? 'oc-good' : 'oc-alert'); msg.innerHTML = why(); }
      root.addEventListener('click', function (e) {
        var t = e.target.closest('[data-c],[data-ch],[data-y]'); if (!t || !root.contains(t)) return;
        if (t.hasAttribute('data-ch')) { pr = [Math.random() < 0.5, Math.random() < 0.5]; hidden = true; msg.className = 'c3-msg oc-note'; msg.textContent = 'Look at the + and − ends of the two cells. Will the lamp glow?'; return draw(); }
        if (t.hasAttribute('data-y')) {
          if (!hidden) return; var ok = (t.getAttribute('data-y') === '1') === glows(); hidden = false; n++; if (ok) right++;
          msg.className = 'c3-msg ' + (ok ? 'oc-good' : 'oc-alert'); msg.innerHTML = '<b>' + (ok ? '✅ Correct. ' : '❌ Not quite. ') + '</b>' + why() + ' Press Challenge me for another one.'; return draw();
        }
        if (hidden) { msg.className = 'c3-msg oc-alert'; msg.textContent = 'Answer the challenge first: will the lamp glow?'; return; }
        var i = +t.getAttribute('data-c'); pr[i] = !pr[i]; say(); draw();
      });
      say(); draw();
    }
  };

  var SYM = [
    ['Electric cell', function () { return Ln(-40, 0, -6, 0) + cellS(0, 0, true, true) + Ln(6, 0, 40, 0); }],
    ['Battery', function () { return Ln(-40, 0, -15, 0) + Ln(-15, -15, -15, 15, NV, 3) + Ln(-5, -8, -5, 8, NV, 6) + Ln(5, -15, 5, 15, NV, 3) + Ln(15, -8, 15, 8, NV, 6) + Ln(15, 0, 40, 0); }],
    ['Lamp', function () { return Ln(-40, 0, -15, 0) + lampS(0, 0, false) + Ln(15, 0, 40, 0); }],
    ['LED', function () { return Ln(-40, 4, -9, 4) + ledS(0, 4, true, false) + Ln(9, 4, 40, 4); }],
    ['Switch OFF', function () { return Ln(-40, 4, -16, 4) + swS(0, 4, false) + Ln(16, 4, 40, 4); }],
    ['Switch ON', function () { return Ln(-40, 0, -16, 0) + swS(0, 0, true) + Ln(16, 0, 40, 0); }],
    ['Wire', function () { return Ln(-40, 0, 40, 0); }]
  ];
  var labSym = {
    id: 'symbols', icon: '🔣', title: 'Symbol match', desc: 'Tap a symbol, then tap its name. Match all seven with as few mistakes as you can.',
    html: function () {
      return '<div class="oc-ctl"><label>Symbols</label><div class="c3-syms" style="display:flex;flex-wrap:wrap;gap:8px"></div></div><div class="oc-ctl"><label>Names</label><div class="c3-names" style="display:flex;flex-wrap:wrap;gap:8px"></div></div>' +
        '<div class="c3-msg oc-note">Tap a symbol to begin.</div><p class="oc-small c3-score"></p><div class="oc-ctl"><button type="button" class="s7-btn" data-reset="1">🔁 Shuffle and play again</button></div>';
    },
    init: function (root) {
      var sel = -1, found = 0, miss = 0;
      var syms = root.querySelector('.c3-syms'), names = root.querySelector('.c3-names'), msg = root.querySelector('.c3-msg'), score = root.querySelector('.c3-score');
      var order = SYM.map(function (_, i) { return i; });
      function build() {
        sel = -1; found = 0; miss = 0;
        syms.innerHTML = shuffle(order).map(function (i) { return '<button type="button" class="s7-chipx" data-s="' + i + '" aria-label="Symbol to match"><svg viewBox="-46 -28 92 50" width="92" height="50" style="display:block;pointer-events:none">' + SYM[i][1]() + '</svg></button>'; }).join('');
        names.innerHTML = shuffle(order).map(function (i) { return '<button type="button" class="s7-chipx" data-n="' + i + '">' + SYM[i][0] + '</button>'; }).join('');
        msg.className = 'c3-msg oc-note'; msg.textContent = 'Tap a symbol to begin.'; show();
      }
      function show() { score.textContent = 'Matched: ' + found + ' of ' + SYM.length + ' · mistakes: ' + miss; }
      function clearNo() { each(root, '.s7-chipx.no', function (c) { c.classList.remove('no'); }); }
      root.addEventListener('click', function (e) {
        var t = e.target.closest('[data-s],[data-n],[data-reset]'); if (!t || !root.contains(t) || t.disabled) return;
        if (t.hasAttribute('data-reset')) return build();
        clearNo();
        if (t.hasAttribute('data-s')) { each(root, '[data-s].sel', function (c) { c.classList.remove('sel'); }); sel = +t.getAttribute('data-s'); t.classList.add('sel'); msg.className = 'c3-msg oc-note'; msg.textContent = 'Now tap the name of this symbol.'; return; }
        if (sel < 0) { msg.className = 'c3-msg oc-alert'; msg.textContent = 'Tap a symbol first, then its name.'; return; }
        var s = root.querySelector('[data-s="' + sel + '"]');
        if (+t.getAttribute('data-n') === sel) {
          found++; s.classList.remove('sel'); s.classList.add('ok'); t.classList.add('ok'); s.disabled = true; t.disabled = true; sel = -1;
          msg.className = 'c3-msg oc-good'; msg.innerHTML = found === SYM.length ? '<b>🎉 All seven matched with ' + miss + (miss === 1 ? ' mistake' : ' mistakes') + '.</b> ' + (miss === 0 ? 'A perfect round.' : 'Shuffle and try for a perfect round.') : '✅ Correct: that is the symbol for <b>' + t.textContent + '</b>.';
        } else {
          miss++; t.classList.add('no'); msg.className = 'c3-msg oc-alert';
          msg.textContent = 'Not this one. Hint: in a cell the long line is +, a battery has more than one cell, an LED has a triangle with two small arrows, and an OFF switch shows a gap.';
        }
        show();
      });
      build();
    }
  };

  window.SCI7 = {
    id: 'ch3',
    big: 'Electricity can do its work only when it has a <b>complete, unbroken path</b> to travel: from one terminal of a cell, through wires and a lamp, and back to the other terminal. That path is called an <b>electric circuit</b>.',
    learn: [
      'What is inside a torch and what each part does',
      'The two terminals of an electric cell, and how cells are joined to make a battery',
      'How a filament lamp and an LED are different',
      'How to make a lamp glow with a closed circuit, and which way the current flows',
      'How a switch opens and closes a circuit',
      'How to draw a circuit diagram with symbols',
      'Which materials are conductors and which are insulators, and why both are useful'
    ],
    facts: [
      ['🔋', '1.5 V', 'is printed on a common torch cell'],
      ['➕', '2 terminals', 'on every cell and every lamp'],
      ['➡️', '+ to −', 'the direction of current in a circuit'],
      ['✂️', '1 gap', 'anywhere in the path stops the current']
    ],
    topics: [
      { id: 'torch', icon: '🔦', name: 'Electricity around us and the torch', idea: 'We use electricity for lights, fans, phones and much more. It reaches our homes from power stations, but small things like torches, clocks and remotes get it from <b>cells</b>. A torch is a good place to begin: it has only a few parts.',
        points: ['A torch has cells, a lamp, a switch and metal strips that join them.', 'Sliding the switch ON completes the path, and the lamp glows.', 'Sliding it OFF breaks the path, and the lamp goes off.', 'Electricity from wall sockets is dangerous. Never touch or test sockets, mains wires or switches with wet hands. All our activities use only cells.'],
        svg: tTorch, tryit: 'Open a torch and take out the cells. Look for the lamp, the spring and the switch. Note which way each cell faces, then put them back the same way and check that the torch works.',
        ask: ['A torch with new cells does not light up. Name two things you would check.', 'Check that the cells are put in the right way round (+ of one touching − of the next) and that the lamp is not damaged or loose. A dirty or loose contact at the switch or spring can also break the path.'] },
      { id: 'cell', icon: '🔋', name: 'The electric cell', idea: 'An electric cell is a small, handy source of electrical energy. It has two ends called <b>terminals</b>. The end with the small metal cap is the <b>positive (+)</b> terminal and the flat metal disc is the <b>negative (−)</b> terminal.',
        points: ['Chemicals stored inside the cell give the electrical energy.', 'When the chemicals are used up, the cell stops working.', 'Look for the + and − marks printed on the cell.', 'Cells are used in torches, wall clocks, toys and TV remotes.'],
        svg: tCell, tryit: 'Collect three used or new cells of different sizes from clocks, remotes or toys. Find the + and − marks and the metal cap and flat disc on each one.',
        ask: ['Why does a cell have exactly two terminals?', 'Current needs a path that leaves the cell and comes back to it. It leaves from one terminal and returns to the other, so two terminals are needed.'] },
      { id: 'battery', icon: '🪫', name: 'From cells to a battery', idea: 'Many devices need more than one cell. When two or more cells are joined so that the <b>positive terminal of one touches the negative terminal of the next</b>, we get a <b>battery</b>.',
        points: ['In a torch the cells sit in a line, + cap against − disc.', 'In a remote the cells lie side by side. A metal strip or spring joins the + of one to the − of the other.', 'If one cell is put in the wrong way round, the device does not work.', 'The + and − marks inside the cell holder show the right way.'],
        svg: tBat, tryit: 'Open the back of a TV remote or wall clock. Find the + and − marks in the cell holder and trace the metal strip that joins one cell to the next.',
        ask: ['In a remote the two cells lie side by side facing opposite ways. Is that a mistake?', 'No. A metal strip at one end joins the + terminal of one cell to the − terminal of the other, so they are still connected + to − as a battery.'] },
      { id: 'lamps', icon: '💡', name: 'Electric lamps: filament lamp and LED', idea: 'A torch lamp may be an <b>incandescent (filament) lamp</b> or an <b>LED</b>. A filament lamp has a thin wire called a filament that glows when current passes through it. An LED (light emitting diode) has no filament.',
        points: ['Both kinds have two terminals.', 'In a filament lamp the metal case and the metal tip at the base are the terminals.', 'An LED has two wires. The <b>longer wire is positive</b> and the shorter wire is negative.', 'Current can pass through an LED in one direction only.', 'If the filament breaks, the lamp is fused and will not glow.'],
        svg: tLamps, tryit: 'Look closely at a torch bulb or a small LED from an old toy or string of festival lights (not plugged in). Find its two terminals. On an LED, compare the lengths of the two wires.',
        ask: ['Why does a fused filament lamp not glow even with good cells?', 'Its filament is broken, so there is a gap inside the lamp. The path for the current is incomplete, which means the circuit is open.'] },
      { id: 'circuit', icon: '🔁', name: 'Making a lamp glow: the electric circuit', idea: 'A lamp glows only when one of its terminals is joined to the positive terminal of the cell and the other to the negative terminal. This complete path is an <b>electric circuit</b>. The current is taken to flow from the <b>positive terminal to the negative terminal</b> through the circuit.',
        points: ['Complete path: closed circuit, current flows, lamp glows.', 'Gap anywhere in the path: open circuit, no current.', 'A filament lamp glows whichever way the cell is connected.', 'An LED glows only when its longer (+) wire is joined to the + terminal of the battery.'],
        svg: tCirc, tryit: 'With one torch cell, a torch bulb and two pieces of plastic-covered wire, tape one wire to each end of the cell. Touch the free ends to the two terminals of the bulb and see it glow. Do not join the two ends of a cell directly with a wire: the cell gets hot and runs down.',
        ask: ['Both wires from a cell are touched to the same terminal of a lamp. Will it glow?', 'No. The current must pass through the lamp, going in at one terminal and out at the other. Here it has no path through the filament.'] },
      { id: 'switch', icon: '🎚️', name: 'The electric switch', idea: 'Pulling out a wire every time is not handy. A <b>switch</b> is a simple device that either completes the circuit or breaks it. You can make one with a safety pin and two drawing pins on a piece of cardboard.',
        points: ['Switch ON: the gap is closed, the circuit is complete.', 'Switch OFF: there is a gap, the circuit is open.', 'A switch can be placed anywhere in the circuit and it still works.', 'Switches at home do the same job for lights and fans.'],
        svg: tSw, tryit: 'Fix a paper clip to thick cardboard with a metal paper fastener so that it can swing and touch a second fastener. Join it into your cell and bulb circuit and use it to turn the bulb on and off.',
        ask: ['Does it matter whether the switch is placed before the lamp or after it?', 'No. A gap anywhere in the path opens the whole circuit, so the switch works at any place in it.'] },
      { id: 'diagrams', icon: '🔣', name: 'Circuit diagrams and symbols', idea: 'Drawing real cells and lamps takes time and everyone draws them differently. So we use simple <b>symbols</b> for each part. A drawing of a circuit made with symbols is a <b>circuit diagram</b>.',
        points: ['Cell: a long line (+) and a short, thick line (−).', 'Battery: two or more cell symbols in a row.', 'LED: a triangle touching a bar, with two small arrows pointing away.', 'Switch: a gap when OFF, no gap when ON.', 'Wires are drawn as straight lines.'],
        svg: tSym, tryit: 'Draw the circuit diagram of a torch with two cells, a lamp and a switch in the OFF position. Then redraw it with the switch ON.',
        ask: ['In a cell symbol, how do you know which side is positive?', 'The longer line is the positive terminal. The shorter, thicker line is the negative terminal.'] },
      { id: 'conductors', icon: '🧲', name: 'Conductors and insulators', idea: 'Materials that let electric current pass through them easily are <b>conductors</b>. Materials that do not let it pass easily are <b>insulators</b>. You can find out with a tester: a cell and a lamp with a gap in the circuit where you place the object.',
        points: ['Metals such as copper, aluminium and iron are good conductors.', 'Plastic, rubber, wood, glass, paper and cloth are insulators.', 'Wires are made of metal and covered with plastic.', 'Switches, plugs and tool handles are covered with insulators to keep us safe.', 'Our body also conducts electricity, so mains electricity can give a dangerous shock.'],
        svg: tCond, tryit: 'Make a tester with one or two torch cells, a torch bulb and three wires, leaving two free ends. Touch the free ends to a key, an eraser, a steel spoon, a pencil body and a coin, and note when the bulb glows.',
        ask: ['Why is the handle of an electrician screwdriver made of plastic or rubber?', 'Plastic and rubber are insulators. They stop the current from passing into the hand, so the electrician is protected from a shock.'] }
    ],
    pics: [
      { title: 'Inside a torch', svg: p1, cap: 'Follow the current from the + terminal, through the lamp, and back to the − terminal.' },
      { title: 'Closed and open circuits', svg: p2, cap: 'One small gap is the whole difference between a glowing lamp and a dark one.' },
      { title: 'Circuit symbols', svg: p3, cap: 'Seven symbols are enough to draw every circuit in this chapter.' },
      { title: 'Filament lamp and LED', svg: p4, cap: 'A filament lamp works either way round. An LED must be connected the right way.' },
      { title: 'Conductors and insulators', svg: p5, cap: 'Metals carry the current. Plastic and rubber keep it away from us.' }
    ],
    labs: [labBuild, labTest, labBat, labSym],
    quiz: [
      { q: 'The small metal cap on one end of an electric cell is its', o: ['positive terminal', 'negative terminal', 'switch', 'filament'], a: 0, l: 1, why: 'The metal cap is the positive (+) terminal. The flat metal disc at the other end is the negative (−) terminal.' },
      { q: 'A battery is', o: ['a very large cell', 'two or more cells joined + to −', 'a lamp with two filaments', 'a switch with two positions'], a: 1, l: 1, why: 'When the positive terminal of one cell is joined to the negative terminal of the next, the cells together form a battery.' },
      { q: 'Two cells are put in a torch with their + caps facing each other. The lamp', o: ['glows twice as bright', 'glows dimly', 'does not glow', 'glows and then bursts'], a: 2, l: 2, why: 'The cells must be joined + to −. With + facing +, they push against each other and no current flows.' },
      { q: 'The thin wire that glows inside an incandescent lamp is called the', o: ['terminal', 'cell', 'conductor strip', 'filament'], a: 3, l: 1, why: 'Current passing through the thin filament makes it very hot, so it gives out light.' },
      { q: 'An LED has two wires of different lengths. The longer wire is the', o: ['negative terminal', 'positive terminal', 'filament', 'switch'], a: 1, l: 1, why: 'In an LED the longer wire is the positive terminal and the shorter wire is the negative terminal.' },
      { q: 'Meena joins an LED to a battery. All the wires are tight but the LED does not glow. What should she try first?', o: ['Reverse the connections of the LED', 'Remove one cell', 'Cover the wires with paper', 'Shake the battery'], a: 0, l: 2, why: 'Current passes through an LED in one direction only. Its longer (+) wire must be joined to the + terminal of the battery.' },
      { q: 'In a closed circuit, the current is taken to flow', o: ['from the lamp to both terminals', 'from the − terminal to the + terminal through the wires', 'from the + terminal to the − terminal through the circuit', 'only up to the switch'], a: 2, l: 1, why: 'By convention, the direction of current is from the positive terminal of the cell, through the circuit, to the negative terminal.' },
      { q: 'What does a switch in the OFF position do?', o: ['It uses up the current', 'It makes a gap, so the circuit is open', 'It turns the cell around', 'It makes the lamp a conductor'], a: 1, l: 1, why: 'An OFF switch breaks the path. With a gap in the path, no current can flow.' },
      { q: 'In the symbol of an electric cell, the longer line stands for the', o: ['negative terminal', 'wire', 'switch', 'positive terminal'], a: 3, l: 1, why: 'Long line = positive terminal. The shorter, thicker line is the negative terminal.' },
      { q: 'Why do we draw circuits with symbols?', o: ['Symbols are quick to draw and everyone reads them the same way', 'Symbols make the lamp glow brighter', 'Real parts cannot be drawn', 'Symbols save electricity'], a: 0, l: 1, why: 'Symbols are simple, quick and the same for everyone, so a circuit diagram can be understood by anybody.' },
      { q: 'Which group has only conductors?', o: ['Rubber eraser, coin, key', 'Wooden stick, plastic scale, paper', 'Iron nail, copper wire, aluminium foil', 'Glass bangle, steel spoon, thread'], a: 2, l: 2, why: 'Iron, copper and aluminium are metals, and metals are good conductors of electricity.' },
      { q: 'An electrician uses a screwdriver with a plastic handle because plastic', o: ['is a good conductor', 'is an insulator and protects from shock', 'makes the screwdriver heavier', 'makes the current stronger'], a: 1, l: 1, why: 'Plastic does not let current pass easily, so the current cannot reach the hand through the handle.' },
      { q: 'A lamp in a circuit does not glow. Which of these is NOT a possible reason?', o: ['The switch is OFF', 'The filament is broken', 'A wire is loose', 'The wires have a plastic covering'], a: 3, l: 3, why: 'A plastic covering on the outside of wires is normal and safe. The other three all leave a gap in the path.' },
      { q: 'A circuit diagram shows a cell, a lamp and a switch whose arm is lifted away from one dot. The lamp will', o: ['not glow, because the circuit is open', 'glow, because a cell is present', 'glow dimly', 'glow only if the cell is reversed'], a: 0, l: 2, why: 'A lifted arm is the symbol for a switch in the OFF position. There is a gap, so the circuit is open.' },
      { q: 'A filament lamp is glowing. You turn the cell around and connect it again. The lamp', o: ['stops glowing', 'still glows', 'gets fused', 'turns into an LED'], a: 1, l: 2, why: 'A filament lamp glows for either direction of current. Only an LED needs the right direction.' },
      { q: 'Spot the mistake: "The current goes from the cell to the lamp and stops there."', o: ['Nothing is wrong', 'Current goes to the switch, not the lamp', 'Current flows round the whole closed path and returns to the cell', 'Current flows only in open circuits'], a: 2, l: 2, why: 'Current needs a complete loop. It leaves the + terminal, passes through the lamp and returns to the − terminal.' },
      { q: 'Electric wires are usually made of copper because copper', o: ['is an insulator', 'is cheap like plastic', 'glows like a filament', 'is a good conductor of electricity'], a: 3, l: 1, why: 'Copper lets current pass through it very easily, so it is used for wires.' },
      { q: 'You place a rubber eraser across the gap of a tester. The lamp', o: ['stays off, because rubber is an insulator', 'glows, because rubber is a conductor', 'glows dimly, because rubber is soft', 'gets fused'], a: 0, l: 1, why: 'Rubber does not let current pass easily, so the circuit stays open and the lamp does not glow.' },
      { q: 'In the symbol of a battery of two cells you see', o: ['one long line only', 'two long lines and two short lines placed in turn', 'a circle with a triangle', 'two dots joined by a line'], a: 1, l: 1, why: 'A battery symbol is made of cell symbols in a row: long line, short line, long line, short line.' },
      { q: 'Why must you never test wall sockets or mains wires with your home-made tester?', o: ['The lamp will not fit', 'Mains wires are insulators', 'Mains electricity can give a severe, even fatal, shock', 'Cells are stronger than mains'], a: 2, l: 1, why: 'Our body conducts electricity. Mains electricity is far more dangerous than cells, so experiments are done only with cells.' },
      { q: 'In a TV remote the + of one cell is joined to the − of the other by', o: ['a plastic cover', 'a rubber band', 'a paper strip', 'a metal strip or spring'], a: 3, l: 1, why: 'The join must conduct electricity, so a metal strip or spring is used to connect the two cells into a battery.' },
      { q: 'A torch has new cells put in the right way round, but it does not light. Which is the most sensible thing to check next?', o: ['Whether the torch body is the right colour', 'Whether the cells are too new to work', 'Whether the lamp is fused or loose', 'Whether the plastic body of the torch conducts electricity'], a: 2, l: 2, why: 'A fused or loose lamp leaves a gap in the path, so the circuit is open even with good cells.' },
      { q: 'Both wires from a cell are touched to the same terminal of a filament lamp. The lamp', o: ['does not glow, because the current has no path through the filament', 'glows as usual', 'glows more brightly', 'glows only if the cell is new'], a: 0, l: 2, why: 'The current must go in at one terminal of the lamp and come out at the other. Here it cannot pass through the filament.' },
      { q: 'You look closely at a filament lamp and see that its thin wire is broken. This lamp is put in a circuit with good cells and the switch ON. The circuit is', o: ['closed, so the lamp glows', 'closed, but the lamp glows dimly', 'open, but the lamp still glows', 'open, so the lamp does not glow'], a: 3, l: 2, why: 'A broken filament is a gap inside the lamp. A gap anywhere makes the circuit open, so no current flows.' },
      { q: 'In a simple circuit the switch is moved from one side of the lamp to the other. When it is switched ON, the lamp', o: ['does not glow, because the switch must come before the lamp', 'glows just as before, because a switch works anywhere in the circuit', 'glows only if the cell is also turned around', 'glows for a moment and then goes off'], a: 1, l: 2, why: 'A switch only closes or opens a gap in the path. It does this job equally well at any place in the circuit.' },
      { q: 'A circuit has a battery, an LED and a switch. The switch is ON and all wires are tight, yet the LED is dark. Sunil swaps the LED for a filament lamp, changing nothing else, and the lamp glows. What was the most likely problem?', o: ['The switch was really OFF', 'The LED was connected the wrong way round', 'The battery had run out', 'One of the wires was broken inside'], a: 1, l: 3, why: 'The filament lamp glowed, so the battery, switch and wires are fine. An LED lets current pass one way only, so it was most likely connected the wrong way round.' },
      { q: 'In a remote, two cells lie side by side. Cell 1 has its + end at the top. A metal strip joins the top ends of the two cells. For the remote to work, which end of cell 2 must be at the top?', o: ['The + end, so that both cells face the same way', 'Either end, because the strip is made of metal', 'Either end, because cells lying side by side do not form a battery', 'The − end, so that the + of one cell is joined to the − of the other'], a: 3, l: 3, why: 'In a battery the positive terminal of one cell must be joined to the negative terminal of the next. The strip touches the + of cell 1, so it must touch the − of cell 2.' },
      { q: 'Which statement must be true of every circuit in which a lamp is glowing?', o: ['There is a complete path from one terminal of the cell, through the lamp, back to the other terminal', 'The circuit has a switch in it', 'The circuit has at least two cells', 'The wires have no plastic covering anywhere'], a: 0, l: 3, why: 'A lamp glows only in a closed circuit. A switch, a second cell or bare wires are not needed for that.' },
      { q: 'Rina puts a coin across the gap of her tester and the lamp does not glow. She says, "So this coin is an insulator." What should she do before trusting this result?', o: ['Accept it, because a tester can never be wrong', 'Wrap the coin in paper and test it again', 'Touch the two free ends of the tester together to check that the tester itself works', 'Test a rubber eraser next and compare'], a: 2, l: 3, why: 'Coins are metal, and metals are conductors, so the result is surprising. A run-down cell, fused lamp or loose wire in the tester would also keep the lamp off, so the tester must be checked first.' },
      { q: 'Neha tapes a wire to a cell but forgets to remove the plastic covering from that tip of the wire. Everything else is right, yet the lamp does not glow. Why?', o: ['Copper stops conducting when it has a covering', 'Plastic is an insulator, so the path is broken at that joint', 'The plastic has turned the cell the wrong way round', 'The plastic has fused the lamp'], a: 1, l: 3, why: 'Current can pass only where metal touches metal. The plastic at the tip keeps the copper away from the terminal, so the circuit is open.' },
      { q: 'A circuit with a battery of two cells, a filament lamp and a switch (ON) is glowing. Which one change will stop the lamp glowing?', o: ['Reversing the whole battery, so that both cells are turned around together', 'Moving the switch, still ON, to the other side of the lamp', 'Using longer wires of the same kind', 'Turning just one of the two cells around'], a: 3, l: 3, why: 'With one cell reversed, the cells are no longer joined + to −, so the battery does not work. A filament lamp glows whichever way the whole battery is connected.' },
      { q: 'Two circuits are glowing: one has a filament lamp and the other an LED. In each, the battery is now connected the other way round. What happens?', o: ['The filament lamp still glows, but the LED does not', 'Both still glow', 'Neither glows', 'The LED still glows, but the filament lamp does not'], a: 0, l: 3, why: 'A filament lamp glows whichever way the battery is connected. An LED lets current pass in one direction only, so it stops glowing.' },
      { q: 'Which two facts together explain why the handles of an electrician\'s tools are covered with rubber?', o: ['Our body is an insulator, and rubber is a conductor', 'Our body and rubber are both conductors', 'Our body conducts electricity, and rubber is an insulator', 'Our body and rubber are both insulators'], a: 2, l: 3, why: 'Because the body conducts electricity, current could pass through it and give a shock. Rubber does not let current pass, so it protects the hand.' },
      { q: 'A lamp is joined to a cell through a switch, but it does not glow when the switch is ON. Tia joins a spare wire straight across the two contacts of the switch, and the lamp glows. Where was the fault?', o: ['In the lamp: its filament was broken', 'In the switch: it was not closing the gap', 'In the cell: it had run out', 'In the wire between the lamp and the cell'], a: 1, l: 3, why: 'The spare wire made a path around the switch and the lamp glowed. So the cell, lamp and other wires are fine, and the switch was leaving a gap.' }
    ],
    cards: [
      ['Electric circuit', 'A complete path for electric current, from one terminal of a cell through wires and devices back to the other terminal.'],
      ['Which end of a cell is positive?', 'The end with the small metal cap. The flat metal disc is negative.'],
      ['Battery', 'Two or more cells joined together, + of one to − of the next.'],
      ['Filament', 'The thin wire inside an incandescent lamp that glows when current passes.'],
      ['LED: which wire is positive?', 'The longer wire. Current passes through an LED in one direction only.'],
      ['Direction of current', 'From the positive terminal to the negative terminal through the circuit.'],
      ['Closed circuit', 'A complete path with no gap. Current flows and the lamp glows.'],
      ['Open circuit', 'A path with a gap. No current flows.'],
      ['Job of a switch', 'To complete (ON) or break (OFF) the circuit easily.'],
      ['Cell symbol', 'A long line (+) and a short, thick line (−).'],
      ['Conductors', 'Materials that let current pass easily, such as copper, iron and aluminium.'],
      ['Insulators', 'Materials that do not let current pass easily, such as plastic, rubber, wood and glass.']
    ],
    words: [
      ['Battery', 'Two or more cells joined so that the positive terminal of one meets the negative terminal of the next.'],
      ['Circuit diagram', 'A drawing of a circuit that uses symbols in place of pictures of the parts.'],
      ['Closed circuit', 'A circuit with a complete path, so current flows.'],
      ['Conductor', 'A material that lets electric current pass through it easily. Metals are conductors.'],
      ['Electric cell', 'A small, portable source of electrical energy with two terminals.'],
      ['Electric circuit', 'The complete path along which electric current flows.'],
      ['Electric current', 'The flow of electricity through a closed circuit.'],
      ['Filament', 'The thin wire in an incandescent lamp that gets hot and glows.'],
      ['Fused lamp', 'A filament lamp whose filament has broken, so it no longer glows.'],
      ['Incandescent lamp', 'A lamp that gives light from a hot, glowing filament.'],
      ['Insulator', 'A material that does not let electric current pass through it easily, such as plastic or rubber.'],
      ['LED', 'Light emitting diode: a lamp with no filament that lets current pass one way only.'],
      ['Negative terminal', 'The end of a cell marked −. On a common cell it is the flat metal disc.'],
      ['Open circuit', 'A circuit with a gap in it, so no current flows.'],
      ['Positive terminal', 'The end of a cell marked +. On a common cell it is the small metal cap.'],
      ['Switch', 'A device that completes or breaks a circuit.'],
      ['Terminal', 'A point on a cell, lamp or other device where a wire is connected.']
    ],
    mistakes: [
      'Current is used up in the lamp and nothing returns → the current flows round the whole loop and returns to the other terminal of the cell.',
      'One wire from the cell to the lamp is enough → a lamp needs two connections, one to each terminal of the cell, to make a complete path.',
      'A battery is any cells kept together → the cells must be joined + to −. A cell placed the wrong way round stops the battery from working.',
      'An LED works either way round, like a bulb → an LED glows only when its longer (+) wire is joined to the + side of the battery.',
      'A closed switch stops the current, like a closed door → a closed (ON) switch completes the circuit, and an open (OFF) switch breaks it.',
      'Insulators are useless because current cannot pass → insulators cover wires, plugs and switches and keep us safe from shocks.'
    ]
  };
})();
