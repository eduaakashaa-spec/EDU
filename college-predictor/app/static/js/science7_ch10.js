/* Science Studio Class 7, Chapter 10: Life Processes in Plants. Data for science7_core.js. */
(function () {
  var NV = '#0E3A8A', OR = '#FF6B0A', GR = '#1F8B5C', RD = '#C23A3A', SK = '#5AA9E6', YL = '#F7C948';
  var LG = '#3fa35b', BB = '#1b2340', IO = '#d9b45f', BL = '#2f7fc1', GOLD = '#e0a800', BRN = '#8f6b3a';
  function r1(v) { return Math.round(v * 10) / 10; }
  function S(w, h, label, bg, body) { return '<svg viewBox="0 0 ' + w + ' ' + h + '" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="' + label + '" font-family="Plus Jakarta Sans, Arial, sans-serif"><rect width="' + w + '" height="' + h + '" rx="16" fill="' + bg + '"/>' + body + '</svg>'; }
  function tx(x, y, s, z, c, a, b) { return '<text x="' + x + '" y="' + y + '" font-size="' + (z || 12) + '" fill="' + (c || NV) + '"' + (a ? ' text-anchor="' + a + '"' : '') + (b ? ' font-weight="700"' : '') + '>' + s + '</text>'; }
  function ml(x, y, arr, z, c, a, b, lh) { return arr.map(function (s, i) { return tx(x, y + i * (lh || 20), s, z, c, a, b); }).join(''); }
  function ln(x1, y1, x2, y2, c, w, d) { return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + (c || NV) + '" stroke-width="' + (w || 1.5) + '" stroke-linecap="round"' + (d ? ' stroke-dasharray="' + d + '"' : '') + '/>'; }
  function rc(x, y, w, h, f, s, r, sw) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 0) + '" fill="' + (f || 'none') + '"' + (s ? ' stroke="' + s + '" stroke-width="' + (sw || 2) + '"' : '') + '/>'; }
  function ci(x, y, r, f, s, sw) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + (f || 'none') + '"' + (s ? ' stroke="' + s + '" stroke-width="' + (sw || 2) + '"' : '') + '/>'; }
  function el(x, y, rx, ry, f, s) { return '<ellipse cx="' + x + '" cy="' + y + '" rx="' + rx + '" ry="' + ry + '" fill="' + f + '"' + (s ? ' stroke="' + s + '" stroke-width="2"' : '') + '/>'; }
  function ar(x1, y1, x2, y2, c, w) {
    w = w || 3; var a = Math.atan2(y2 - y1, x2 - x1), s = w * 3 + 3, bx = x2 - s * Math.cos(a), by = y2 - s * Math.sin(a), px = s * 0.55 * Math.sin(a), py = s * 0.55 * Math.cos(a);
    return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + r1(bx) + '" y2="' + r1(by) + '" stroke="' + c + '" stroke-width="' + w + '" stroke-linecap="round"/><polygon points="' + x2 + ',' + y2 + ' ' + r1(bx + px) + ',' + r1(by - py) + ' ' + r1(bx - px) + ',' + r1(by + py) + '" fill="' + c + '"/>';
  }
  function lf(cx, cy, w, h, f, s, rot) {
    var a = cx - w / 2, b = cx + w / 2; s = s || GR;
    return '<g' + (rot ? ' transform="rotate(' + rot + ' ' + cx + ' ' + cy + ')"' : '') + '><path d="M' + a + ' ' + cy + 'Q' + cx + ' ' + (cy - h) + ' ' + b + ' ' + cy + 'Q' + cx + ' ' + (cy + h) + ' ' + a + ' ' + cy + 'ZH' + b + '" fill="' + f + '" stroke="' + s + '" stroke-width="1.5"/></g>';
  }
  /* leaf in two halves: left fill fl, right fill fr */
  function hl(cx, cy, w, h, fl, fr) {
    var a = cx - w / 2, b = cx + w / 2, t = cy - h / 2, u = cy + h / 2;
    return '<path d="M' + a + ' ' + cy + 'Q' + (cx - w / 4) + ' ' + t + ' ' + cx + ' ' + t + 'V' + u + 'Q' + (cx - w / 4) + ' ' + u + ' ' + a + ' ' + cy + 'Z" fill="' + fl + '" stroke="' + BRN + '" stroke-width="1.5"/>' +
      '<path d="M' + b + ' ' + cy + 'Q' + (cx + w / 4) + ' ' + t + ' ' + cx + ' ' + t + 'V' + u + 'Q' + (cx + w / 4) + ' ' + u + ' ' + b + ' ' + cy + 'Z" fill="' + fr + '" stroke="#0b1025" stroke-width="1.5"/>';
  }
  /* variegated leaf: k 0 = fresh, 1 = after iodine (had light), 2 = after iodine (kept in dark) */
  function vl(cx, cy, k, w) {
    w = w || 100; var f = [LG, BB, IO][k], p = ['#f6efcf', IO, '#e8d39a'][k];
    return lf(cx, cy, w, w * 0.44, f, k ? BRN : GR) + el(cx - w * 0.2, cy - 3, w * 0.12, w * 0.06, p) + el(cx + w * 0.2, cy + 4, w * 0.1, w * 0.05, p);
  }
  function sun(cx, cy, r) {
    var s = ci(cx, cy, r, YL, '#e6a700'), i, a;
    for (i = 0; i < 8; i++) { a = i * Math.PI / 4; s += ln(r1(cx + r * 1.25 * Math.cos(a)), r1(cy + r * 1.25 * Math.sin(a)), r1(cx + r * 1.55 * Math.cos(a)), r1(cy + r * 1.55 * Math.sin(a)), '#e6a700', 2); }
    return s;
  }
  function pot(cx, top, w, h) { return '<polygon points="' + (cx - w / 2) + ',' + top + ' ' + (cx + w / 2) + ',' + top + ' ' + (cx + w / 2 - 5) + ',' + (top + h) + ' ' + (cx - w / 2 + 5) + ',' + (top + h) + '" fill="#c8743c" stroke="#8f4a1e" stroke-width="1.5"/>' + rc(cx - w / 2 - 3, top - 5, w + 6, 7, '#d98a52', '#8f4a1e', 2, 1); }
  function num(cx, cy, n, r) { r = r || 13; return ci(cx, cy, r, OR) + '<text x="' + cx + '" y="' + (cy + r * 0.4) + '" font-size="' + r1(r * 1.15) + '" fill="#fff" text-anchor="middle" font-weight="700">' + n + '</text>'; }
  function path(d, c, w, f) { return '<path d="' + d + '" fill="' + (f || 'none') + '" stroke="' + c + '" stroke-width="' + (w || 2) + '" stroke-linecap="round" stroke-linejoin="round"/>'; }
  function clamp(v) { return v < 0 ? 0 : v > 1 ? 1 : v; }
  function mix(a, b, t) { var o = '#', i, x, y; for (i = 1; i < 7; i += 2) { x = parseInt(a.substr(i, 2), 16); y = parseInt(b.substr(i, 2), 16); o += ('0' + Math.round(x + (y - x) * t).toString(16)).slice(-2); } return o; }
  /* three small plants: healthy, dried, pale */
  function plantA(x, base, h) { return ln(x, base, x, base - h, GR, 4) + lf(x - 15, base - h * 0.35, 30, 16, LG, GR, 20) + lf(x + 15, base - h * 0.55, 30, 16, LG, GR, -20) + lf(x - 14, base - h * 0.78, 26, 14, LG, GR, 20) + lf(x + 13, base - h * 0.95, 24, 14, LG, GR, -20); }
  function plantB(x, base) { return path('M' + x + ' ' + base + 'Q' + x + ' ' + (base - 32) + ' ' + (x + 16) + ' ' + (base - 38), '#9a7b4f', 4) + lf(x + 20, base - 30, 22, 10, '#c9a36b', '#9a7b4f', 60) + lf(x - 9, base - 16, 20, 10, '#c9a36b', '#9a7b4f', 120); }
  function plantC(x, base, h) { return ln(x, base, x, base - h, '#c9c36a', 3) + lf(x - 12, base - h * 0.5, 24, 12, '#f1e08a', '#c2a93a', 20) + lf(x + 12, base - h * 0.8, 22, 12, '#f1e08a', '#c2a93a', -20); }
  function beaker(x, y) { /* water plant giving off oxygen; x,y = top-left of a 104 x 150 drawing */
    return rc(x, y + 38, 104, 112, '#e6f3fc', NV, 6) + lf(x + 32, y + 134, 26, 10, LG, GR, -30) + lf(x + 53, y + 132, 26, 10, LG, GR, -90) + lf(x + 74, y + 134, 26, 10, LG, GR, 30) +
      '<polygon points="' + (x + 18) + ',' + (y + 142) + ' ' + (x + 88) + ',' + (y + 142) + ' ' + (x + 57) + ',' + (y + 103) + ' ' + (x + 49) + ',' + (y + 103) + '" fill="none" stroke="' + NV + '" stroke-width="2"/>' +
      rc(x + 49, y + 78, 8, 25, 'none', NV, 0, 2) + rc(x + 42, y, 22, 92, '#e6f3fc', NV, 9) + rc(x + 44, y + 2, 18, 22, '#fff', null, 8) + ci(x + 53, y + 88, 2.5, '#fff', SK, 1.5) + ci(x + 53, y + 66, 3, '#fff', SK, 1.5) + ci(x + 53, y + 42, 3, '#fff', SK, 1.5);
  }

  /* ---------- topic pictures (360 x 260) ---------- */
  var T1 = S(360, 260, 'Three potted saplings: A in sunlight with water grows best, B in sunlight without water dries up, C in the dark with water is pale and weak', '#f4f7ff',
    tx(180, 26, 'Three pots, two weeks', 14, NV, 'middle', 1) + sun(60, 62, 10) + sun(180, 62, 10) + rc(252, 40, 96, 166, '#2b3558', null, 10) + tx(300, 60, 'dark', 12, '#fff', 'middle', 1) +
    plantA(60, 168, 78) + plantB(180, 168) + plantC(300, 168, 56) + pot(60, 168, 44, 34) + pot(180, 168, 44, 34) + pot(300, 168, 44, 34) +
    tx(60, 226, 'A: sun + water', 12, NV, 'middle') + tx(180, 226, 'B: sun, no water', 12, NV, 'middle') + tx(300, 226, 'C: dark + water', 12, NV, 'middle') +
    tx(60, 244, 'grows best', 12, GR, 'middle', 1) + tx(180, 244, 'dries up', 12, RD, 'middle', 1) + tx(300, 244, 'pale and weak', 12, OR, 'middle', 1));

  var T2 = S(360, 260, 'Starch test on a leaf in four steps: boil in water, warm in alcohol until colourless, add iodine drops, blue-black colour shows starch', '#fff8ef',
    tx(180, 26, 'Starch test on a leaf', 14, NV, 'middle', 1) +
    lf(50, 100, 62, 34, LG, GR) + lf(137, 100, 62, 34, '#f3ecd0', '#b9b08a') + lf(224, 100, 62, 34, '#f3ecd0', '#b9b08a') + lf(311, 100, 62, 34, BB, '#0b1025') +
    rc(220, 50, 8, 24, '#b5651d', null, 2) + ci(224, 82, 3, '#b5651d') +
    ar(86, 100, 101, 100, OR) + ar(173, 100, 188, 100, OR) + ar(260, 100, 275, 100, OR) +
    ml(50, 140, ['1 Boil in', 'water'], 12, NV, 'middle', 0, 15) + ml(137, 140, ['2 Warm in', 'alcohol'], 12, NV, 'middle', 0, 15) + ml(224, 140, ['3 Add iodine', 'drops'], 12, NV, 'middle', 0, 15) + ml(311, 140, ['4 Blue-black', '= starch'], 12, NV, 'middle', 1, 15) +
    rc(20, 176, 320, 70, '#fff', '#f0d9bd', 10, 1.5) + tx(180, 196, 'Why remove the green? So that the', 12, NV, 'middle') + tx(180, 212, 'blue-black colour is easy to see.', 12, NV, 'middle') + tx(180, 234, 'Teacher only: alcohol catches fire easily.', 12, RD, 'middle', 1));

  var T3 = S(360, 260, 'Leaves with green and pale patches before and after the iodine test: only green patches of the leaf kept in sunlight turn blue-black', '#f4f7ff',
    tx(180, 26, 'Bhaskar tests two leaves', 14, NV, 'middle', 1) + tx(165, 54, 'Before test', 12, NV, 'middle', 1) + tx(290, 54, 'After iodine', 12, NV, 'middle', 1) +
    ml(14, 98, ['Plant in', 'sunlight'], 12, OR, 'start', 1, 15) + ml(14, 178, ['Plant in', 'the dark'], 12, NV, 'start', 1, 15) +
    vl(165, 102, 0) + vl(290, 102, 1) + vl(165, 182, 0) + vl(290, 182, 2) + ar(219, 102, 236, 102, OR) + ar(219, 182, 236, 182, OR) +
    tx(180, 232, 'Blue-black (starch) appears only where the', 12, NV, 'middle') + tx(180, 248, 'leaf had chlorophyll and got sunlight.', 12, NV, 'middle'));

  var T4 = S(360, 260, 'Left: half a leaf inside a bottle with caustic soda makes no starch. Right: a water plant in sunlight gives off bubbles of oxygen into an inverted test tube', '#fff8ef',
    tx(92, 46, 'CO₂ is needed', 13, NV, 'middle', 1) + rc(22, 112, 80, 50, '#eef6ff', NV, 8) + rc(24, 150, 76, 10, '#cfd8e6', null, 4) + rc(102, 125, 14, 24, '#b5651d', '#7a4212', 2, 1) +
    hl(118, 137, 84, 30, IO, BB) + ln(160, 137, 174, 137, GR, 3) +
    tx(62, 182, 'caustic soda', 12, NV, 'middle') + tx(62, 197, 'absorbs CO₂', 12, NV, 'middle') + tx(92, 224, 'inside: no starch', 12, RD, 'middle', 1) + tx(92, 240, 'outside: blue-black', 12, GR, 'middle', 1) +
    ln(182, 40, 182, 246, '#e3c9a6', 1.5, '4 4') +
    tx(270, 46, 'O₂ is given out', 13, NV, 'middle', 1) + beaker(218, 62) + tx(246, 76, 'oxygen', 12, RD, 'end', 1) + ln(248, 72, 262, 74, RD) + sun(342, 72, 8) +
    tx(270, 232, 'water plant in sunlight:', 12, NV, 'middle') + tx(270, 248, 'bubbles of oxygen collect', 12, NV, 'middle'));

  var T5 = S(360, 260, 'A green leaf takes in sunlight, carbon dioxide from the air and water from the roots, makes glucose and gives out oxygen', '#f4f7ff',
    tx(180, 24, 'Photosynthesis in one picture', 14, NV, 'middle', 1) + sun(48, 60, 12) + tx(76, 44, 'Sunlight', 12, OR, 'start', 1) + ar(68, 72, 126, 98, GOLD) +
    path('M100 118Q88 140 84 170', GR, 5) + lf(185, 118, 170, 64, LG, GR) + tx(185, 122, 'glucose made here', 12, '#fff', 'middle', 1) +
    ar(72, 196, 83, 166, SK) + tx(40, 210, 'Water from roots', 12, BL, 'start', 1) +
    ar(312, 166, 258, 136, NV) + tx(346, 184, 'CO₂ from air', 12, NV, 'end', 1) + ar(262, 100, 316, 76, GR) + tx(346, 64, 'Oxygen out', 12, GR, 'end', 1) +
    tx(158, 238, 'Carbon dioxide + Water', 12, NV, 'end') + ar(164, 234, 214, 234, OR) + tx(189, 227, 'sunlight', 12, OR, 'middle') + tx(189, 251, 'chlorophyll', 12, GR, 'middle') + tx(222, 238, 'Glucose + Oxygen', 12, NV, 'start'));

  function stoma(x, y, rot) { return '<g transform="rotate(' + rot + ' ' + x + ' ' + y + ')">' + el(x, y, 14, 9, '#58b56f', GR) + el(x, y, 8, 2.6, NV) + '</g>'; }
  var T6 = S(360, 260, 'A leaf peel seen under a microscope showing several stomata, the tiny pores through which gases pass', '#fff8ef',
    tx(180, 26, 'Leaf peel under a microscope', 14, NV, 'middle', 1) + ci(118, 146, 86, '#e3f4e3', NV, 3) +
    path('M40 130Q80 118 118 136T198 126M52 186Q96 200 130 190T190 196M96 66Q104 110 92 150T100 226M150 68Q142 104 152 146T142 224', '#9fd0a6', 1.5) +
    stoma(82, 106, 20) + stoma(152, 112, -30) + stoma(118, 160, 70) + stoma(164, 178, 10) + stoma(70, 182, -40) +
    ln(220, 86, 166, 108) + tx(224, 86, 'Stoma:', 12, NV, 'start', 1) + tx(224, 102, 'a tiny pore', 12) + tx(224, 136, 'Many pores', 12, NV, 'start', 1) + tx(224, 152, '= stomata', 12) + tx(224, 186, 'Gases go in', 12, GR, 'start', 1) + tx(224, 202, 'and out here', 12, GR, 'start', 1));

  var T7 = S(360, 260, 'A plant with two sets of tubes: xylem carries water and minerals up from the roots, phloem carries food from the leaves to all parts', '#f4f7ff',
    tx(180, 24, 'Two sets of tubes', 14, NV, 'middle', 1) + rc(70, 190, 220, 42, '#ecd9b8', null, 8) + path('M180 190Q160 205 148 222M180 190V228M180 190Q200 204 214 220', BRN, 3) +
    ln(177, 190, 177, 84, SK, 5) + ln(183, 190, 183, 84, OR, 5) + lf(145, 110, 64, 30, LG, GR, 20) + lf(216, 128, 64, 30, LG, GR, -20) + lf(180, 62, 44, 24, LG, GR, -90) +
    ar(158, 184, 158, 142, SK) + ar(202, 150, 202, 186, OR) + ar(198, 112, 198, 82, OR) +
    tx(14, 150, 'Xylem:', 12, BL, 'start', 1) + tx(14, 166, 'water and', 12, BL) + tx(14, 182, 'minerals up', 12, BL) +
    tx(240, 152, 'Phloem:', 12, OR, 'start', 1) + tx(240, 168, 'food from leaves', 12, '#c25200') + tx(240, 184, 'to all parts', 12, '#c25200') +
    tx(180, 250, 'Roots take in water and minerals', 12, NV, 'middle'));

  var T8 = S(360, 260, 'Soaked moong seeds in a flask are joined by a pipe to a test tube of lime water, which turns milky because the seeds give out carbon dioxide', '#fff8ef',
    tx(180, 24, 'Seeds respire too', 14, NV, 'middle', 1) + tx(180, 44, 'Glucose + Oxygen → Carbon dioxide + Water + Energy', 12, NV, 'middle') +
    '<polygon points="55,205 155,205 120,130 120,105 90,105 90,130" fill="#eef6ff" stroke="' + NV + '" stroke-width="2"/>' + rc(64, 191, 82, 11, '#fff', '#bbb', 5, 1) +
    [78, 92, 106, 120, 134].map(function (x, i) { return ci(x, 186 - (i % 2) * 2, 5, '#7fb24a', '#4d7a22', 1) + path('M' + x + ' ' + (181 - (i % 2) * 2) + 'q3 -6 0 -10', '#4d7a22', 1.5); }).join('') +
    rc(234, 110, 32, 104, '#f8f8f2', NV, 12) + rc(236, 142, 28, 70, '#e4e1d2', null, 10) + path('M105 100V72H250V184', NV, 4) + rc(88, 98, 34, 10, '#b5651d', '#7a4212', 2, 1) +
    tx(178, 64, 'CO₂', 12, RD, 'middle', 1) + ar(150, 86, 206, 86, RD, 2) +
    tx(105, 226, 'soaked moong seeds', 12, NV, 'middle') + tx(105, 242, 'on wet cotton', 12, NV, 'middle') + tx(250, 232, 'lime water', 12, NV, 'middle') + tx(250, 248, 'turns milky', 12, RD, 'middle', 1));

  /* ---------- infographics (800 x 520) ---------- */
  function steps(x, y, items, gap) { return items.map(function (it, i) { return num(x + 25, y + i * gap - 5, i + 1) + ml(x + 48, y + i * gap, it, 15, NV, 'start', 0, 20); }).join(''); }

  var P1 = S(800, 520, 'How a plant makes its food: roots take in water, carbon dioxide enters the leaf, chlorophyll captures sunlight, glucose is made and oxygen goes out', '#f4f7ff',
    tx(400, 40, 'How a plant makes its food', 24, NV, 'middle', 1) + rc(30, 350, 440, 72, '#ecd9b8', null, 12) + path('M250 350Q232 372 220 400M250 350V410M250 350Q270 372 285 398', BRN, 4) +
    ln(250, 350, 250, 170, GR, 8) + lf(175, 235, 140, 56, LG, GR, 15) + lf(330, 210, 150, 60, LG, GR, -15) + lf(250, 128, 90, 50, LG, GR, -90) +
    sun(90, 112, 28) + tx(90, 58, 'sunlight', 15, OR, 'middle', 1) + ar(128, 114, 218, 126, GOLD, 4) + ar(118, 140, 150, 208, GOLD, 4) +
    ar(232, 340, 232, 272, SK, 4) + tx(300, 396, 'water + minerals', 15, BL, 'start', 1) + tx(436, 166, 'CO₂', 15, NV, 'start', 1) + ar(432, 176, 392, 194, NV, 4) +
    tx(330, 215, 'glucose', 15, '#fff', 'middle', 1) + ar(105, 222, 55, 250, GR, 4) + tx(34, 282, 'oxygen', 15, GR, 'start', 1) +
    num(196, 378, 1) + num(452, 198, 2) + num(68, 174, 3) + num(322, 165, 4) + num(52, 220, 5) +
    rc(485, 70, 295, 355, '#fff', '#d5def5', 14) + steps(485, 110, [['Roots take in water and', 'minerals from the soil.'], ['Carbon dioxide enters', 'through tiny stomata.'], ['Chlorophyll in the leaf', 'captures sunlight.'], ['The leaf makes glucose.', 'Extra is stored as starch.'], ['Oxygen goes out into', 'the air.']], 65) +
    rc(30, 438, 750, 64, NV, null, 14) + tx(400, 466, 'Carbon dioxide + Water  →  Glucose + Oxygen', 17, '#fff', 'middle', 1) + tx(400, 489, 'in the presence of sunlight and chlorophyll', 15, YL, 'middle'));

  function pn(x, y, head, draw, lines, concl) { return rc(x, y, 375, 215, '#fff', '#d5def5', 14) + tx(x + 15, y + 28, head, 16, OR, 'start', 1) + draw + ml(x + 150, y + 60, lines, 15, NV, 'start', 0, 20) + ml(x + 150, y + 172, concl, 15, GR, 'start', 1, 20); }
  var P2 = S(800, 520, 'Four experiments that show what photosynthesis needs and gives: sunlight and water, chlorophyll, carbon dioxide, and the release of oxygen', '#fff8ef',
    tx(400, 40, 'Four experiments, four clues', 24, NV, 'middle', 1) +
    pn(20, 60, '1  Three pots', sun(75, 116, 8) + rc(118, 138, 34, 100, '#2b3558', null, 6) + plantA(55, 210, 62) + plantB(95, 210) + plantC(135, 210, 44) + pot(55, 210, 30, 24) + pot(95, 210, 30, 24) + pot(135, 210, 30, 24) + tx(55, 258, 'A', 15, NV, 'middle', 1) + tx(95, 258, 'B', 15, NV, 'middle', 1) + tx(135, 258, 'C', 15, NV, 'middle', 1),
      ['Three similar saplings:', 'A sun + water,', 'B sun, no water,', 'C dark + water.', 'Only A grows well.'], ['Clue: plants need both', 'sunlight and water.']) +
    pn(405, 60, '2  Patchy leaf', vl(480, 140, 0, 110) + ar(480, 170, 480, 188, OR) + tx(490, 185, 'iodine', 15, NV, 'start') + vl(480, 220, 1, 110),
      ['A leaf with green and', 'pale patches is tested.', 'Only green parts that', 'got light turn', 'blue-black.'], ['Clue: chlorophyll', 'is needed.']) +
    pn(20, 290, '3  Leaf in a bottle', rc(32, 385, 62, 44, '#eef6ff', NV, 8) + rc(34, 417, 58, 10, '#cfd8e6', null, 4) + rc(94, 397, 10, 20, '#b5651d', '#7a4212', 2, 1) + hl(104, 407, 84, 30, IO, BB) + tx(62, 452, 'no starch', 15, RD, 'middle', 1) + tx(134, 452, 'starch', 15, GR, 'middle', 1),
      ['Half of a leaf is kept', 'in a bottle with caustic', 'soda, which absorbs', 'carbon dioxide. That', 'half makes no starch.'], ['Clue: carbon dioxide', 'is needed.']) +
    pn(405, 290, '4  Bubbles in water', beaker(428, 340),
      ['A water plant in', 'sunlight gives off', 'bubbles. A lit matchstick', 'burns brighter in', 'this gas.'], ['Clue: oxygen is', 'released.']));

  var P3 = S(800, 520, 'Two pipelines inside a plant: xylem carries water and minerals up from the roots, phloem carries food from the leaves to all parts', '#f4f7ff',
    tx(400, 40, 'Two pipelines inside a plant', 24, NV, 'middle', 1) +
    rc(20, 70, 250, 335, '#e8f3fd', '#b9d6f0', 14) + tx(35, 105, 'XYLEM', 20, BL, 'start', 1) + ml(35, 135, ['Thin tubes in the root,', 'stem, branches and leaves.'], 15, NV, 'start', 0, 22) + ml(35, 195, ['Carries: water and', 'dissolved minerals'], 15, NV, 'start', 0, 22) + ml(35, 255, ['Direction: up from the', 'roots to every part'], 15, NV, 'start', 0, 22) + ml(35, 315, ['Seen as: red lines in a', 'stem kept in red ink water'], 15, NV, 'start', 0, 22) +
    rc(530, 70, 250, 335, '#fff0e3', '#f3cfae', 14) + tx(545, 105, 'PHLOEM', 20, OR, 'start', 1) + ml(545, 135, ['Another set of thin', 'tubes beside the xylem.'], 15, NV, 'start', 0, 22) + ml(545, 195, ['Carries: food made in', 'the leaves'], 15, NV, 'start', 0, 22) + ml(545, 255, ['Direction: from leaves', 'to all parts of the plant'], 15, NV, 'start', 0, 22) + ml(545, 315, ['Stored in: roots, seeds', 'and other parts'], 15, NV, 'start', 0, 22) +
    rc(290, 360, 220, 46, '#ecd9b8', null, 10) + path('M400 360Q378 378 362 398M400 360V402M400 360Q422 378 440 396', BRN, 4) +
    rc(388, 130, 24, 230, '#d9efdc', GR, 4) + ln(395, 358, 395, 134, SK, 5) + ln(405, 358, 405, 134, OR, 5) +
    lf(336, 175, 110, 50, LG, GR, 20) + lf(464, 205, 110, 50, LG, GR, -20) + lf(400, 100, 80, 44, LG, GR, -90) +
    ar(372, 310, 372, 245, SK, 4) + ar(428, 250, 428, 312, OR, 4) + ln(270, 335, 392, 335, BL, 2, '5 4') + ln(530, 335, 408, 335, OR, 2, '5 4') +
    rc(20, 420, 760, 86, '#fff', '#d5def5', 14) + tx(40, 448, 'Try the red ink test', 16, RD, 'start', 1) + tx(40, 472, 'Stand a white-flowered twig (balsam or sadabahar) in water with a few drops of red ink.', 15) + tx(40, 494, 'Next day the stem, leaf veins and petals show red: the xylem carried it up.', 15));

  function row(i, lab, a, b) {
    var t = 118 + 62 * i, c = function (x, v) { return v.length > 1 ? ml(x, t + 24, v, 15, NV, 'middle', 0, 20) : tx(x, t + 34, v[0], 15, NV, 'middle'); };
    return rc(20, t, 180, 56, NV, null, 10) + tx(110, t + 34, lab, 16, '#fff', 'middle', 1) + rc(210, t, 280, 56, '#e6f5ec', null, 10) + c(350, a) + rc(500, t, 280, 56, '#fff0e3', null, 10) + c(640, b);
  }
  var P4 = S(800, 520, 'Comparison of photosynthesis and respiration: what each uses, makes, does with energy, where and when it happens', '#fff8ef',
    tx(400, 40, 'Photosynthesis and respiration: two partners', 24, NV, 'middle', 1) + rc(210, 62, 280, 48, GR, null, 10) + tx(350, 93, 'Photosynthesis', 20, '#fff', 'middle', 1) + rc(500, 62, 280, 48, OR, null, 10) + tx(640, 93, 'Respiration', 20, '#fff', 'middle', 1) +
    row(0, 'Uses up', ['Carbon dioxide + water'], ['Glucose + oxygen']) + row(1, 'Makes', ['Glucose + oxygen'], ['Carbon dioxide + water']) +
    row(2, 'Energy', ['Captures energy of sunlight', 'and stores it in food'], ['Releases energy from food', 'for growth']) + row(3, 'Where', ['Only green parts', '(with chlorophyll)'], ['All parts, green or', 'non-green']) + row(4, 'When', ['Only when there is light'], ['All the time, day and night']) +
    rc(20, 438, 760, 68, '#fff', '#f0d9bd', 14) + tx(400, 465, 'Photosynthesis makes glucose and oxygen. Respiration uses them to release energy,', 15, NV, 'middle') + tx(400, 488, 'and gives back carbon dioxide and water. Each process supplies the other.', 15, NV, 'middle'));

  var P5 = S(800, 520, 'The journey of food from leaf to potato: leaves make glucose, phloem carries it down, the potato stores it as starch, iodine turns a potato slice blue-black', '#f4f7ff',
    tx(400, 40, 'From sunlight to a potato', 24, NV, 'middle', 1) + rc(30, 300, 370, 195, '#ecd9b8', null, 12) + sun(70, 100, 22) + ar(106, 112, 150, 138, GOLD, 4) +
    path('M220 300Q190 330 150 362M220 300Q224 350 238 392M220 300Q262 322 305 356', BRN, 4) + el(140, 375, 36, 24, '#c9a36b', BRN) + el(240, 412, 38, 25, '#c9a36b', BRN) + el(315, 368, 34, 22, '#c9a36b', BRN) +
    ln(220, 300, 220, 135, GR, 7) + lf(170, 205, 90, 44, LG, GR, 20) + lf(272, 185, 90, 44, LG, GR, -20) + lf(175, 148, 80, 40, LG, GR, 25) + lf(262, 128, 80, 40, LG, GR, -25) + lf(220, 100, 60, 34, LG, GR, -90) +
    ar(204, 236, 204, 292, OR, 4) + num(332, 138, 1) + num(180, 266, 2) + num(374, 388, 3) +
    rc(420, 70, 360, 290, '#fff', '#d5def5', 14) + steps(420, 110, [['Leaves make glucose by', 'photosynthesis.'], ['Phloem carries the food down', 'the stem.'], ['The potato stores the food', 'as starch.'], ['A drop of iodine on a potato', 'slice turns blue-black.']], 65) +
    rc(420, 375, 360, 120, '#fff', '#d5def5', 14) + num(446, 400, 4) + el(505, 440, 52, 36, '#f6e9bd', BRN) + el(508, 443, 24, 15, BB) + rc(500, 384, 8, 26, '#b5651d', null, 2) + ci(504, 418, 3.5, '#b5651d') +
    tx(580, 428, 'Blue-black colour', 16, NV, 'start', 1) + tx(580, 450, 'means starch is', 15) + tx(580, 470, 'present.', 15));

  /* ---------- labs ---------- */
  var STG = 'style="width:100%;max-width:560px;margin:10px auto"';
  function live(svg) { return svg.replace('<svg ', '<svg style="width:100%;height:auto;display:block" '); }
  function on(el, yes, cls) { if (yes) el.classList.add(cls); else el.classList.remove(cls); }
  function each(root, sel, fn) { [].slice.call(root.querySelectorAll(sel)).forEach(fn); }

  /* Lab 1: photosynthesis factory */
  var FK = [['sun', '☀️ Sunlight', 'sunlight'], ['water', '💧 Water', 'water'], ['co2', '🌬️ Carbon dioxide', 'carbon dioxide'], ['chl', '🟢 Chlorophyll', 'chlorophyll']];
  function facSvg(s, tested) {
    var all = s.sun && s.water && s.co2 && s.chl, fill = tested ? (all ? BB : IO) : (s.chl ? LG : '#f1e9c4'), b = rc(0, 0, 360, 178, s.sun ? '#e8f6ff' : '#2b3558', null, 16);
    function pill(x, y, w, t, c) { return rc(x, y, w, 22, '#fff', c, 11, 1.5) + tx(x + w / 2, y + 15, t, 12, c, 'middle', 1); }
    if (s.sun) b += sun(46, 40, 14) + ar(66, 54, 104, 78, GOLD); else b += ci(46, 40, 13, '#f4f0d0') + ci(52, 35, 12, '#2b3558');
    b += path('M82 108Q62 128 50 160', s.water ? GR : '#a8996a', 6) + lf(182, 100, 200, 96, fill, tested ? BRN : (s.chl ? GR : '#b9b08a'));
    if (s.water) b += ci(52, 150, 4, SK) + ci(60, 134, 4, SK) + ci(70, 120, 4, SK) + pill(4, 150, 40, 'H₂O', BL);
    if (s.co2) b += pill(296, 118, 50, 'CO₂', NV) + ar(294, 126, 268, 114, s.sun ? NV : '#9cc4ff');
    if (all && !tested) b += ar(262, 80, 296, 56, GR) + pill(288, 30, 44, 'O₂', GR);
    if (tested) b += tx(182, 105, all ? 'blue-black: starch' : 'no blue-black: no starch', 12, all ? '#fff' : NV, 'middle', 1);
    else b += tx(182, 105, s.chl ? (all ? 'making glucose' : 'green leaf') : 'pale patch, no chlorophyll', 12, s.chl ? '#fff' : NV, 'middle', 1);
    b += rc(0, 184, 360, 36, '#fff', null, 10) + FK.map(function (k, i) { return tx([44, 128, 200, 296][i], 207, (s[k[0]] ? '✓ ' : '✗ ') + ['Sunlight', 'Water', 'CO₂', 'Chlorophyll'][i], 12, s[k[0]] ? GR : RD, 'middle', 1); }).join('');
    return live(S(360, 220, 'Model leaf showing which of sunlight, water, carbon dioxide and chlorophyll are present', '#f4f7ff', b));
  }
  var labFactory = {
    id: 'factory', icon: '🏭', title: 'Photosynthesis factory', desc: 'A model leaf. Switch sunlight, water, carbon dioxide and chlorophyll on or off, predict, then do the iodine test.',
    html: function () {
      return '<div class="oc-ctl"><label>Switch each thing on or off</label>' + FK.map(function (k) { return '<button type="button" class="s7-btn on" data-k="' + k[0] + '">' + k[1] + '</button>'; }).join('') + '</div>' +
        '<div class="oc-ctl"><label>Predict: will this leaf make starch?</label><button type="button" class="s7-chipx" data-p="1">Yes, starch</button><button type="button" class="s7-chipx" data-p="0">No starch</button><button type="button" class="s7-btn" data-act="test">🧪 Do the iodine test</button><button type="button" class="s7-btn" data-act="reset">Reset</button></div>' +
        '<div data-stage ' + STG + '>' + facSvg({ sun: 1, water: 1, co2: 1, chl: 1 }, false) + '</div><div data-msg class="oc-note">Choose your settings, make a prediction, then do the iodine test.</div>' +
        '<p class="oc-small">This is a model. In the real experiment the plant is first kept in the dark for two to three days so that old starch is used up, and only a teacher does the iodine test on a leaf.</p>';
    },
    init: function (root) {
      var s = { sun: 1, water: 1, co2: 1, chl: 1 }, pred = null, tested = false, right = 0, tries = 0, stage = root.querySelector('[data-stage]'), msg = root.querySelector('[data-msg]');
      function say(c, t) { msg.className = c; msg.innerHTML = t; }
      function draw() {
        each(root, '[data-k]', function (b) { on(b, s[b.getAttribute('data-k')], 'on'); });
        each(root, '[data-p]', function (b) { on(b, pred !== null && +b.getAttribute('data-p') === pred, 'sel'); });
        stage.innerHTML = facSvg(s, tested);
      }
      root.addEventListener('click', function (e) {
        var b = e.target.closest('button'); if (!b || !root.contains(b)) return;
        var k = b.getAttribute('data-k'), p = b.getAttribute('data-p'), act = b.getAttribute('data-act');
        if (k) { s[k] = s[k] ? 0 : 1; tested = false; pred = null; say('oc-note', 'Settings changed. Predict again, then do the iodine test.'); }
        else if (p !== null) { if (tested) { tested = false; } pred = +p; say('oc-note', 'Prediction noted. Now do the iodine test.'); }
        else if (act === 'reset') { s = { sun: 1, water: 1, co2: 1, chl: 1 }; pred = null; tested = false; right = 0; tries = 0; say('oc-note', 'Choose your settings, make a prediction, then do the iodine test.'); }
        else if (act === 'test') {
          if (tested) return;
          if (pred === null) { say('oc-alert', 'First predict: will this leaf make starch, yes or no?'); return; }
          var miss = FK.filter(function (x) { return !s[x[0]]; }).map(function (x) { return x[2]; }), made = miss.length === 0 ? 1 : 0, ok = pred === made;
          tested = true; tries++; if (ok) right++;
          say(ok ? 'oc-good' : 'oc-alert', '<b>' + (ok ? '✅ You predicted correctly. ' : '❌ Not this time. ') + '</b>' +
            (made ? 'All four are present, so the leaf makes glucose, stores it as starch and gives out oxygen. Iodine turns the leaf blue-black.' : 'No starch is made because ' + miss.join(' and ') + (miss.length > 1 ? ' are' : ' is') + ' missing. Photosynthesis needs all four: sunlight, water, carbon dioxide and chlorophyll.') +
            ' <b>Score: ' + right + ' out of ' + tries + '.</b> Change a switch to test again.');
        } else return;
        draw();
      });
      draw();
    }
  };

  /* Lab 2: red ink climbing a twig */
  function stemSvg(tum, h) {
    var B = tum === 'B', f = Math.min(1, h / 16), pp = B ? clamp((h - 16) / 8) : 0, v1 = B ? clamp((f - 0.5) / 0.15) : 0, v2 = B ? clamp((f - 0.7) / 0.15) : 0, pet = mix('#ffffff', '#f08a8a', pp), b = '', i, a;
    b += tx(20, 36, 'Hour ' + h, 14, NV, 'start', 1) + rc(137, 240, 86, 48, B ? '#f3b3b3' : '#cfe6f7') + ln(180, 282, 180, 78, '#7cc68d', 8);
    if (B && f > 0) b += ln(180, 282, 180, r1(282 - f * 204), RD, 3);
    b += lf(140, 170, 70, 30, LG, GR, 15) + lf(222, 130, 70, 30, LG, GR, -15);
    if (v1 > 0) b += '<g opacity="' + r1(v1) + '">' + ln(173.8, 179.1, 106.2, 160.9, RD, 2.5) + '</g>';
    if (v2 > 0) b += '<g opacity="' + r1(v2) + '">' + ln(188.2, 139.1, 255.8, 120.9, RD, 2.5) + '</g>';
    for (i = 0; i < 5; i++) { a = (i * 72 - 90) * Math.PI / 180; b += ci(r1(180 + 15 * Math.cos(a)), r1(62 + 15 * Math.sin(a)), 13, pet, '#c9c9d6', 1.5); }
    b += ci(180, 62, 7, YL, '#e6a700', 1) + path('M135 215V290H225V215', NV, 3) + tx(125, 262, 'Tumbler ' + tum, 12, NV, 'end', 1);
    b += ln(264, 207, 188, 200, NV, 1.5, '4 3') + ci(300, 212, 36, '#dff0e0', NV, 2);
    for (i = 0; i < 8; i++) { a = i * Math.PI / 4; b += ci(r1(300 + 20 * Math.cos(a)), r1(212 + 20 * Math.sin(a)), 4, B && f >= 0.4 ? RD : '#b9d8bd'); }
    b += tx(300, 266, 'cut end of stem', 12, NV, 'middle') + tx(300, 282, '(magnified)', 12, NV, 'middle');
    return live(S(360, 300, 'Model of a white-flowered twig standing in a tumbler, hour ' + h, '#f4f7ff', b));
  }
  var labStem = {
    id: 'stem', icon: '🌷', title: 'Red ink in a twig', desc: 'A model of Activity 10.7. Predict, then slide time forward and watch where the red colour goes.',
    html: function () {
      return '<div class="oc-ctl"><label>Which tumbler?</label><button type="button" class="s7-btn" data-t="A">A: plain water</button><button type="button" class="s7-btn on" data-t="B">B: water + red ink</button></div>' +
        '<div class="oc-ctl"><label>Predict: tumbler B after one day</label><button type="button" class="s7-chipx" data-p="0">Only the part under water is red</button><button type="button" class="s7-chipx" data-p="1">Stem, leaf veins and petals show red</button><button type="button" class="s7-chipx" data-p="2">Nothing changes</button></div>' +
        '<div class="oc-ctl"><label>Time passed: <b data-h>0</b> hours</label><input type="range" min="0" max="24" step="1" value="0" data-range aria-label="Hours passed" style="flex:1;min-width:180px"><button type="button" class="s7-btn" data-act="reset">Reset</button></div>' +
        '<div data-stage ' + STG + '>' + stemSvg('B', 0) + '</div><div data-msg class="oc-note">The twig has just been placed in red ink water. Predict, then move the slider to let time pass.</div>' +
        '<p class="oc-small">This is a model. In a real twig the time taken changes with the plant and the weather.</p>';
    },
    init: function (root) {
      var tum = 'B', h = 0, pred = null, stage = root.querySelector('[data-stage]'), msg = root.querySelector('[data-msg]'), rng = root.querySelector('[data-range]'), hv = root.querySelector('[data-h]');
      function draw() {
        var f = Math.min(1, h / 16), c = 'oc-note', t;
        each(root, '[data-t]', function (b) { on(b, b.getAttribute('data-t') === tum, 'on'); });
        each(root, '[data-p]', function (b) { on(b, pred !== null && +b.getAttribute('data-p') === pred, 'sel'); });
        hv.textContent = h; stage.innerHTML = stemSvg(tum, h);
        if (tum === 'A') t = 'Tumbler A has plain water. Water still moves up through the xylem, but you cannot see it. That is why tumbler B has red ink: the colour shows the path.';
        else if (h === 0) t = 'The twig has just been placed in red ink water. Predict, then move the slider to let time pass.';
        else if (f < 0.5) t = 'The red colour is climbing up the stem through thin tubes called xylem. Look at the cut end: do the dots turn red?';
        else if (f < 1) t = 'The red colour has reached the leaf veins. Xylem runs through the stem, the branches and the leaves.';
        else if (h < 24) t = 'The red colour has reached the flower. The white petals are slowly turning pink.';
        else {
          t = 'Next day: the stem, leaf veins and petals all show red. Water and the minerals dissolved in it travel the same way, through the xylem.';
          if (pred === 1) { c = 'oc-good'; t = '<b>✅ Your prediction was right. </b>' + t; }
          else if (pred !== null) { c = 'oc-alert'; t = '<b>❌ Your prediction did not match. </b>' + t; }
        }
        msg.className = c; msg.innerHTML = t;
      }
      root.addEventListener('input', function (e) { if (e.target === rng) { h = +rng.value; draw(); } });
      root.addEventListener('click', function (e) {
        var b = e.target.closest('button'); if (!b || !root.contains(b)) return;
        if (b.getAttribute('data-t')) tum = b.getAttribute('data-t');
        else if (b.getAttribute('data-p') !== null) pred = +b.getAttribute('data-p');
        else if (b.getAttribute('data-act') === 'reset') { tum = 'B'; h = 0; pred = null; rng.value = 0; }
        else return;
        draw();
      });
      draw();
    }
  };

  /* Lab 3: word equation builder */
  var TILES = ['Carbon dioxide', 'Water', 'Glucose', 'Oxygen', 'Energy', 'Sunlight', 'Chlorophyll', 'Soil'];
  var ANS = { ph: { 'Carbon dioxide': 'L', 'Water': 'L', 'Sunlight': 'M', 'Chlorophyll': 'M', 'Glucose': 'R', 'Oxygen': 'R' }, re: { 'Glucose': 'L', 'Oxygen': 'L', 'Carbon dioxide': 'R', 'Water': 'R', 'Energy': 'R' } };
  function eqHtml(st) {
    function zone(z) {
      return '<div class="s7-drop" data-zone="' + z + '">' + TILES.map(function (n, i) {
        if ((st.place[i] || 'T') !== z) return '';
        var c = st.sel === i ? ' sel' : '';
        if (st.checked && z !== 'T') c += (ANS[st.mode][n] === z) ? ' ok' : ' no';
        return '<button type="button" class="s7-chipx' + c + '" data-tile="' + i + '">' + n + '</button>';
      }).join('') + '</div>';
    }
    function box(z, h) { return '<div><div class="oc-small" style="font-weight:700;margin-bottom:4px">' + h + '</div>' + zone(z) + '</div>'; }
    return '<div class="oc-ctl"><label>Which process?</label><button type="button" class="s7-btn' + (st.mode === 'ph' ? ' on' : '') + '" data-mode="ph">Photosynthesis</button><button type="button" class="s7-btn' + (st.mode === 're' ? ' on' : '') + '" data-mode="re">Respiration</button></div>' +
      '<p class="oc-small">Tap a tile, then tap the box where it belongs. To take a tile back, tap it and then tap the tray. Not every tile is needed, and a box may stay empty.</p>' +
      box('T', 'Tray of tiles') +
      '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:10px;margin-top:10px">' + box('L', 'Used up (before the arrow)') + box('M', 'Needed on the arrow →') + box('R', 'Made (after the arrow)') + '</div>' +
      '<div class="oc-ctl"><button type="button" class="s7-btn on" data-act="check">Check my equation</button><button type="button" class="s7-btn" data-act="reset">Reset</button></div>' +
      '<div class="' + st.cls + '">' + st.msg + '</div>';
  }
  function eqNew(mode) { return { mode: mode, place: {}, sel: null, checked: false, cls: 'oc-note', msg: 'Build the word equation for <b>' + (mode === 'ph' ? 'photosynthesis' : 'respiration') + '</b>.' }; }
  var labEq = {
    id: 'equation', icon: '🧩', title: 'Build the word equation', desc: 'Tap tiles into place to build the word equations for photosynthesis and for respiration.',
    html: function () { return eqHtml(eqNew('ph')); },
    init: function (root) {
      var st = eqNew('ph');
      root.addEventListener('click', function (e) {
        var t = e.target.closest('[data-tile],[data-zone],[data-mode],[data-act]'); if (!t || !root.contains(t)) return;
        var i, wrong = 0;
        if (t.getAttribute('data-tile') !== null) { i = +t.getAttribute('data-tile'); st.sel = st.sel === i ? null : i; }
        else if (t.getAttribute('data-zone')) {
          if (st.sel === null) return;
          st.place[st.sel] = t.getAttribute('data-zone'); st.sel = null; st.checked = false; st.cls = 'oc-note'; st.msg = 'Keep going, then press Check.';
        }
        else if (t.getAttribute('data-mode')) st = eqNew(t.getAttribute('data-mode'));
        else if (t.getAttribute('data-act') === 'reset') st = eqNew(st.mode);
        else {
          TILES.forEach(function (n, k) { if ((st.place[k] || 'T') !== (ANS[st.mode][n] || 'T')) wrong++; });
          st.checked = true; st.sel = null;
          if (!wrong) {
            st.cls = 'oc-good';
            st.msg = st.mode === 'ph' ? '<b>✅ Correct.</b> Carbon dioxide + Water → Glucose + Oxygen, in the presence of sunlight and chlorophyll. Sunlight and chlorophyll sit on the arrow because they are needed but are not raw materials. Now try respiration.'
              : '<b>✅ Correct.</b> Glucose + Oxygen → Carbon dioxide + Water + Energy. Nothing sits on the arrow: respiration needs no sunlight or chlorophyll, so it goes on in every part of the plant. Now try photosynthesis.';
          } else {
            st.cls = 'oc-alert';
            st.msg = '<b>' + wrong + (wrong === 1 ? ' tile is' : ' tiles are') + ' not in the right place yet.</b> Tiles marked red are in the wrong box. Also check whether a needed tile is still in the tray' + (st.mode === 'ph' ? '. Hint: in this equation the energy comes in as sunlight.' : '. Hint: does a seed in the dark need sunlight to respire?');
          }
        }
        root.innerHTML = eqHtml(st);
      });
    }
  };

  /* Lab 4: day and night gas exchange */
  function gasSvg(L) {
    var P = L / 25, net = P - 1, sky = mix('#1d2a4d', '#dff1ff', Math.sqrt(L / 100)), g = 3 + L * 0.15, b = rc(0, 0, 360, 240, sky, null, 16), w = r1(2 + Math.abs(net) * 2), inC = net > 0;
    if (L > 0) b += '<g opacity="' + r1(0.35 + 0.65 * L / 100) + '">' + sun(48, 40, 15) + '</g>'; else b += ci(48, 40, 13, '#f4f0d0') + ci(54, 35, 12, sky);
    b += rc(150, 14, 196, 24, '#fff', null, 12) + tx(248, 31, 'Photosynthesis: ' + (L === 0 ? 'OFF' : L < 50 ? 'slow' : 'fast'), 12, L === 0 ? RD : GR, 'middle', 1) + rc(150, 44, 196, 24, '#fff', null, 12) + tx(248, 61, 'Respiration: ON', 12, OR, 'middle', 1);
    b += rc(20, 82, r1(160 - g / 2 - 16), 48, LG) + rc(r1(180 + g / 2 + 16), 82, r1(160 - g / 2 - 16), 48, LG) + rc(r1(180 - g / 2 - 18), 82, r1(g + 36), 30, LG) +
      el(r1(180 - g / 2 - 9), 128, 9, 15, '#8fd19e', GR) + el(r1(180 + g / 2 + 9), 128, 9, 15, '#8fd19e', GR) + tx(30, 110, 'inside the leaf', 12, '#fff', 'start', 1) + tx(216, 110, 'stoma', 12, '#fff', 'start', 1);
    b += rc(20, 152, 320, 78, '#fff', null, 10);
    if (Math.abs(net) < 0.05) b += tx(180, 186, 'Balanced: gas made = gas used', 12, NV, 'middle', 1) + tx(180, 206, 'almost nothing passes in or out', 12, NV, 'middle');
    else b += (inC ? ar(120, 206, 120, 162, NV, w) : ar(120, 162, 120, 206, NV, w)) + (inC ? ar(240, 162, 240, 206, GR, w) : ar(240, 206, 240, 162, GR, w)) +
      tx(120, 224, inC ? 'CO₂ goes in' : 'CO₂ comes out', 12, NV, 'middle', 1) + tx(240, 224, inC ? 'O₂ comes out' : 'O₂ goes in', 12, GR, 'middle', 1);
    return live(S(360, 240, 'Model of a leaf with one stoma showing which gas goes in and which comes out at this light level', '#f4f7ff', b));
  }
  var labGas = {
    id: 'daynight', icon: '🌗', title: 'Day and night gases', desc: 'A model of one leaf. Change the light and see which gas the leaf takes in and gives out.',
    html: function () {
      function bar(k, c, lab) { return '<div class="oc-small" style="margin-top:6px">' + lab + '</div><div style="background:#e8ecf7;border-radius:999px;height:12px;overflow:hidden"><div data-bar="' + k + '" style="height:100%;width:25%;background:' + c + ';border-radius:999px"></div></div>'; }
      return '<div class="oc-ctl"><label>Predict: what does a leaf do at night?</label><button type="button" class="s7-chipx" data-p="0">It stops respiring</button><button type="button" class="s7-chipx" data-p="1">It respires but cannot photosynthesise</button><button type="button" class="s7-chipx" data-p="2">It photosynthesises using moonlight</button></div><div data-pm></div>' +
        '<div class="oc-ctl"><label>Light: <b data-lv>bright day</b></label><input type="range" min="0" max="100" step="5" value="100" data-range aria-label="Amount of light" style="flex:1;min-width:180px"><button type="button" class="s7-btn" data-set="0">🌙 Night</button><button type="button" class="s7-btn" data-set="100">☀️ Bright day</button></div>' +
        '<div data-stage ' + STG + '>' + gasSvg(100) + '</div><div style="max-width:560px;margin:0 auto">' + bar('p', GR, 'Oxygen made by photosynthesis') + bar('r', OR, 'Oxygen used in respiration') + '</div>' +
        '<div data-msg class="oc-note" style="margin-top:10px"></div>' +
        '<p class="oc-small"><b>Going further:</b> the numbers here are only a model. In most plants the stomata open wider in light and nearly close in the dark, which the picture shows. Your textbook says stomata help exchange gases in both photosynthesis and respiration.</p>';
    },
    init: function (root) {
      var L = 100, stage = root.querySelector('[data-stage]'), msg = root.querySelector('[data-msg]'), rng = root.querySelector('[data-range]'), lv = root.querySelector('[data-lv]'), pm = root.querySelector('[data-pm]');
      function draw() {
        var P = L / 25, net = P - 1, t;
        stage.innerHTML = gasSvg(L); lv.textContent = L === 0 ? 'night' : L < 25 ? 'very dim' : L === 25 ? 'dim (balance point)' : L < 70 ? 'daylight' : 'bright day';
        root.querySelector('[data-bar="p"]').style.width = (P / 4 * 100) + '%'; root.querySelector('[data-bar="r"]').style.width = '25%';
        each(root, '[data-set]', function (b) { on(b, +b.getAttribute('data-set') === L, 'on'); });
        if (L === 0) t = '<b>Night.</b> There is no light, so no photosynthesis. Respiration goes on. The leaf takes in oxygen and gives out carbon dioxide.';
        else if (net < -0.05) t = '<b>Very dim light.</b> A little photosynthesis happens, but respiration uses more oxygen than is made. The leaf still takes in a little oxygen.';
        else if (net < 0.05) t = '<b>Balance point.</b> The oxygen made in photosynthesis is about equal to the oxygen used in respiration, and the same is true for carbon dioxide.';
        else t = '<b>' + (L < 70 ? 'Daylight.' : 'Bright day.') + '</b> Photosynthesis is faster than respiration. The leaf takes in carbon dioxide and gives out the extra oxygen. Respiration has not stopped.';
        msg.innerHTML = t;
      }
      root.addEventListener('input', function (e) { if (e.target === rng) { L = +rng.value; draw(); } });
      root.addEventListener('click', function (e) {
        var b = e.target.closest('button'); if (!b || !root.contains(b)) return;
        if (b.getAttribute('data-set') !== null) { L = +b.getAttribute('data-set'); rng.value = L; draw(); }
        else if (b.getAttribute('data-p') !== null) {
          var p = +b.getAttribute('data-p');
          each(root, '[data-p]', function (x) { x.classList.remove('ok'); x.classList.remove('no'); });
          b.classList.add(p === 1 ? 'ok' : 'no');
          pm.className = p === 1 ? 'oc-good' : 'oc-alert';
          pm.innerHTML = p === 1 ? '<b>✅ Right.</b> Respiration never stops, but photosynthesis needs sunlight. Press Night to see it in the model.' : '<b>❌ Not quite.</b> Press Night and look at which process is still ON. Then choose again.';
        }
      });
      draw();
    }
  };

  window.SCI7 = {
    id: 'ch10',
    big: 'Plants do not eat food: they <b>make</b> it. Green leaves use sunlight, water, carbon dioxide and chlorophyll to make glucose, tiny tubes carry water and food around the plant, and every part respires to release energy.',
    learn: [
      'What a plant needs in order to grow well',
      'Why leaves are called the food factories of a plant',
      'How experiments show that sunlight, chlorophyll, carbon dioxide and water are all needed',
      'The word equation for photosynthesis, and where oxygen comes in',
      'What stomata are and what they do',
      'How xylem carries water and minerals, and phloem carries food',
      'That plants respire all the time, and the word equation for respiration'
    ],
    facts: [
      ['🧪', 'Blue-black', 'the colour iodine gives when starch is present'],
      ['🌿', '4 needs', 'sunlight, water, carbon dioxide and chlorophyll'],
      ['💧', '2 pipelines', 'xylem for water and minerals, phloem for food'],
      ['📜', 'Vrikshayurveda', 'an ancient Indian text on caring for plants']
    ],
    topics: [
      { id: 'grow', icon: '🌱', name: 'What do plants need to grow?',
        idea: 'As a plant grows, new leaves and branches appear, it gets taller and its stem gets thicker. To find out what it needs, we change one thing at a time and compare. Three pots of chilli or tomato saplings give the answer.',
        points: ['Pot A: sunlight and water. It grows the best.', 'Pot B: sunlight but no water. It may dry up and die.', 'Pot C: water but kept in the dark. It grows poorly and its leaves turn pale or yellow.', 'So plants need <b>both</b> sunlight and water to grow.'],
        svg: T1,
        tryit: 'Sow moong or chilli seeds in three small pots or cups of soil. Once they sprout, keep A in sunlight with water, B in sunlight without water and C in a dark cupboard with water. Each day for two weeks note the height, number of leaves and leaf colour in a table.',
        ask: ['Why must the three saplings be of the same kind and about the same size at the start?', 'So that the test is fair. If only sunlight or water is different between the pots, we can be sure that any difference in growth is caused by that one thing.'] },
      { id: 'leaf', icon: '🍃', name: 'Leaves: the food factories',
        idea: 'Plants store food as <b>starch</b>, a kind of carbohydrate, and it is made in the leaves. Leaves are usually broad, flat and green. The green colour comes from a pigment called <b>chlorophyll</b>, which helps capture sunlight.',
        points: ['The iodine test tells us if starch is present: iodine turns starch <b>blue-black</b>.', 'The leaf is first boiled in water to soften it.', 'It is then warmed in alcohol (in a water bath) until it loses its green colour.', 'Without the green colour, the blue-black colour is easy to see.', 'Alcohol catches fire easily, so only a teacher does this test.'],
        svg: T2,
        tryit: 'Ask an adult for a few drops of diluted tincture of iodine from the first-aid box. Put one drop on a piece of bread, a few grains of cooked rice and a slice of cucumber on a plate. Which ones turn blue-black? Do not taste anything used in the test, and wash your hands after.',
        ask: ['Why are most leaves broad and flat rather than thick and round?', 'A broad, flat leaf has a large surface facing the Sun, so it can capture more sunlight. It also has more surface for taking in carbon dioxide. Both help photosynthesis.'] },
      { id: 'light', icon: '☀️', name: 'Sunlight and chlorophyll are both needed',
        idea: 'Bhaskar took leaves with green and non-green patches from two similar plants. One plant stood in sunlight; the other was kept in the dark for 36 hours. He traced the patches and then did the iodine test.',
        points: ['Leaf from the plant in sunlight: only the <b>green</b> patches turned blue-black.', 'Leaf from the plant in the dark: no blue-black colour anywhere, even on green patches.', 'So starch is made only where there is chlorophyll <b>and</b> sunlight.', 'The pale patches have too little chlorophyll to make enough starch to detect.', 'Red, violet or brown leaves still have chlorophyll. Other pigments hide the green.'],
        svg: T3,
        tryit: 'Look for plants with patchy leaves such as money plant, croton or coleus. Sketch one leaf and shade the green parts. Mark where you think starch would be found if the plant has been in sunlight.',
        ask: ['A croton leaf is mostly red and yellow. Can it still make food?', 'Yes. It has chlorophyll too, but the other coloured pigments hide the green. An iodine test on such a leaf shows starch, which means photosynthesis has taken place.'] },
      { id: 'air', icon: '🌬️', name: 'Air plays a part: carbon dioxide in, oxygen out',
        idea: 'Two more experiments complete the picture. In one, half of a leaf is kept in a bottle where there is no carbon dioxide. In the other, a water plant in sunlight gives off bubbles of a gas.',
        points: ['The plant is first <b>destarched</b>: kept in the dark for two to three days so its stored starch is used up.', 'Caustic soda in the bottle absorbs carbon dioxide from the air inside.', 'The half of the leaf inside the bottle makes no starch. The half outside does.', 'So <b>carbon dioxide</b> from the air is needed to make starch.', 'The gas from the water plant makes a lit matchstick burn brighter: it is rich in <b>oxygen</b>.'],
        svg: T4,
        ask: ['The water plant kept in the dark gives off no bubbles. What does that tell you?', 'Oxygen is given out only during photosynthesis, and photosynthesis happens only when there is light. In the dark the plant makes no food, so no oxygen bubbles appear.'] },
      { id: 'photo', icon: '🏭', name: 'Photosynthesis in a nutshell',
        idea: '<b>Photosynthesis</b> is the process by which plants make food in the presence of sunlight and chlorophyll. Carbon dioxide and water are the raw materials. The food made is glucose, and oxygen is released.',
        points: ['Word equation: Carbon dioxide + Water → Glucose + Oxygen (in the presence of sunlight and chlorophyll).', 'Glucose is a simple carbohydrate. It gives the plant energy straight away.', 'Extra glucose is later changed into starch and stored.', 'A leaf is the main site of photosynthesis, but any green part with chlorophyll can do it.', 'Rustom Hormusji Dastur, an Indian plant scientist, studied how water, temperature and the colour of light affect photosynthesis.'],
        svg: T5,
        ask: ['If all the organisms that do photosynthesis disappeared, what would happen to animals?', 'Animals get food from plants, directly or by eating other animals that eat plants. With no photosynthesis there would be no new food and no fresh supply of oxygen, so animals could not survive for long.'] },
      { id: 'stomata', icon: '🔬', name: 'Stomata: tiny doors for gases',
        idea: 'Carbon dioxide has to get into the leaf and oxygen has to get out. A thin peel from the lower surface of a leaf, seen under a microscope, shows many tiny pores. These pores are called <b>stomata</b>.',
        points: ['Stomata are on the surface of leaves. They are far too small to see without a microscope.', 'They help in the exchange of gases: carbon dioxide and oxygen pass through them.', 'Stomata are used in both photosynthesis and respiration.', 'Good leaves for the activity: rhoeo, money plant, onion, hibiscus, coleus or any grass.', 'One pore is a stoma. Many are stomata.'],
        svg: T6,
        tryit: 'Put a fresh leaf in a bowl of warm (not hot) water and hold it under with a spoon. Wait a few minutes and look for tiny air bubbles on the leaf. On which surface do you see more?',
        ask: ['In many plants, why is it useful to have most stomata on the lower surface of the leaf?', 'The lower surface is shaded from direct sunlight and is less likely to be covered by dust. The pores stay clear and the leaf loses less water through them.'] },
      { id: 'transport', icon: '🚰', name: 'Transport: xylem and phloem',
        idea: 'Roots take in water and minerals from the soil, but the leaves need the water. Leaves make food, but the roots, stem and fruits need it too. Two sets of thin tubes do the carrying.',
        points: ['<b>Xylem</b> carries water and dissolved minerals up from the roots to the stem, branches and leaves.', 'A twig kept in red ink water shows red in its stem, leaves and flowers the next day.', '<b>Phloem</b> carries food made in the leaves to all parts of the plant.', 'Some of this food is stored, for example in seeds and roots.'],
        svg: T7,
        tryit: 'Stand a white flower with its stalk (balsam, white sadabahar or tuberose) in a glass of water with a few drops of red or blue food colour. Ask an adult to trim the stalk. Look at the petals the next day.',
        ask: ['A potato slice gives a blue-black colour with iodine. The potato grows under the soil. Where did its starch come from?', 'The food was made in the green leaves by photosynthesis. The phloem carried it down to the potato, where it was stored as starch.'] },
      { id: 'respire', icon: '⚡', name: 'Plants respire too',
        idea: 'Making food is not enough. A plant must also get energy out of the food. In <b>respiration</b>, glucose is broken down using oxygen. Carbon dioxide and water are given out, and energy is released.',
        points: ['Word equation: Glucose + Oxygen → Carbon dioxide + Water + Energy.', 'Soaked moong seeds kept in a flask give out carbon dioxide, which turns lime water milky.', 'The plant uses the energy for growth and development.', '<b>All</b> parts of a plant respire, green or non-green.', 'Kamala Sohonie, an Indian scientist, earned her Ph.D. at Cambridge for work on respiration in plants.'],
        svg: T8,
        tryit: 'Soak a handful of moong overnight, drain it and keep it on wet cotton in a covered bowl for two days. Watch the seeds sprout. They are living and respiring even though they have no leaves yet.',
        ask: ['Why can the moong seeds in the flask respire but not photosynthesise?', 'The seeds have no green leaves with chlorophyll yet, so they cannot make food. They respire using the food already stored inside them.'] }
    ],
    pics: [
      { title: 'How a plant makes its food', svg: P1, cap: 'Follow the five numbered steps from roots and air to glucose and oxygen.' },
      { title: 'Four experiments, four clues', svg: P2, cap: 'Each experiment proves one thing about photosynthesis.' },
      { title: 'Two pipelines inside a plant', svg: P3, cap: 'Xylem takes water and minerals up; phloem takes food to all parts.' },
      { title: 'Photosynthesis and respiration', svg: P4, cap: 'Compare the two processes row by row.' },
      { title: 'From sunlight to a potato', svg: P5, cap: 'How food made in a leaf ends up stored under the soil.' }
    ],
    labs: [labFactory, labStem, labEq, labGas],
    quiz: [
      { q: 'A drop of iodine solution is put on a decolourised leaf. Which colour shows that starch is present?', o: ['Blue-black', 'Bright green', 'Milky white', 'Pink'], a: 0, why: 'Iodine turns starch blue-black. That is why the iodine test is used to find out where a leaf has made and stored food.', l: 1 },
      { q: 'In the three-pot activity, pot B is kept in direct sunlight but is never watered. What is most likely to happen?', o: ['It grows the tallest', 'It turns dark green', 'It dries up and may die', 'It grows just like pot A'], a: 2, why: 'Sunlight alone is not enough. Without water the plant cannot grow or make food, so it wilts and may die.', l: 1 },
      { q: 'Why is a leaf warmed in alcohol before the iodine test?', o: ['To add starch to the leaf', 'To remove the green colour so the colour change is easy to see', 'To make the leaf grow', 'To kill germs on the leaf'], a: 1, why: 'Alcohol removes chlorophyll and leaves the leaf almost colourless. The blue-black colour of starch then shows up clearly.', l: 1 },
      { q: 'Which green pigment in leaves helps capture sunlight?', o: ['Starch', 'Glucose', 'Xylem', 'Chlorophyll'], a: 3, why: 'Chlorophyll is the green pigment in leaves. It captures sunlight, and without it a leaf cannot make starch.', l: 1 },
      { q: 'Bhaskar tested a leaf with green and pale patches from a plant kept in the dark for 36 hours. What did he find?', o: ['The whole leaf turned blue-black', 'Only the pale patches turned blue-black', 'No part turned blue-black', 'Only the green patches turned blue-black'], a: 2, why: 'Without sunlight no starch was made, not even in the green patches. Chlorophyll alone is not enough: light is needed too.', l: 2 },
      { q: 'In the bottle experiment, what is the job of the caustic soda?', o: ['It absorbs carbon dioxide from the air in the bottle', 'It gives the leaf extra water', 'It adds oxygen to the bottle', 'It removes chlorophyll from the leaf'], a: 0, why: 'Caustic soda absorbs carbon dioxide, so the half of the leaf inside the bottle gets none and makes no starch.', l: 1 },
      { q: 'Gas collects in a test tube placed over a water plant kept in sunlight. A lit matchstick burns with an intense flame in it. The gas is rich in', o: ['carbon dioxide', 'oxygen', 'nitrogen', 'water vapour'], a: 1, why: 'Things burn more strongly in oxygen. This shows that oxygen is released during photosynthesis.', l: 2 },
      { q: 'Which word equation for photosynthesis is correct?', o: ['Glucose + Oxygen → Carbon dioxide + Water', 'Carbon dioxide + Oxygen → Glucose + Water', 'Water + Oxygen → Glucose + Carbon dioxide', 'Carbon dioxide + Water → Glucose + Oxygen'], a: 3, why: 'Carbon dioxide and water are the raw materials; glucose and oxygen are the products. Sunlight and chlorophyll must be present.', l: 1 },
      { q: 'In which form is food first produced during photosynthesis?', o: ['Glucose', 'Starch', 'Protein', 'Minerals'], a: 0, why: 'Food is first made as glucose, a simple carbohydrate. Later the plant changes extra glucose into starch for storage.', l: 1 },
      { q: 'What are stomata?', o: ['Tubes that carry water up the stem', 'Green pigments in the leaf', 'Tiny pores on the surface of leaves', 'Stored grains of starch'], a: 2, why: 'Stomata are tiny pores, seen under a microscope, through which carbon dioxide and oxygen pass in and out of the leaf.', l: 1 },
      { q: 'A twig with white flowers stands overnight in water with red ink. The upper stem is cut and seen through a magnifying glass. What does the red colour inside show?', o: ['Food moving down in the phloem', 'Water moving up through the xylem', 'Starch stored in the stem', 'Chlorophyll leaving the leaves'], a: 1, why: 'The red ink travels with the water through thin tubes called xylem, which run through the stem, branches and leaves.', l: 2 },
      { q: 'What does the phloem carry?', o: ['Water from the roots to the leaves', 'Oxygen from the leaves to the roots', 'Minerals from the soil to the flowers', 'Food from the leaves to all parts of the plant'], a: 3, why: 'Leaves make the food. Phloem tubes carry it to every part, and some of it is stored in parts such as seeds and roots.', l: 1 },
      { q: 'Air from a flask of soaked moong seeds is passed into lime water, and the lime water turns milky. Why?', o: ['The seeds give out oxygen', 'The seeds absorb the lime water', 'The seeds give out carbon dioxide as they respire', 'The seeds carry out photosynthesis'], a: 2, why: 'Carbon dioxide turns lime water milky. The seeds are respiring, so extra carbon dioxide builds up in the flask.', l: 2 },
      { q: 'X + Y → Carbon dioxide + Z + Energy. In respiration, what are X, Y and Z?', o: ['Glucose, oxygen and water', 'Water, oxygen and glucose', 'Starch, sunlight and water', 'Glucose, water and oxygen'], a: 0, why: 'In respiration glucose is broken down using oxygen. Carbon dioxide, water and energy are released.', l: 2 },
      { q: 'Which parts of a plant respire?', o: ['Only the leaves', 'All parts, green or non-green', 'Only the roots', 'Only the green parts'], a: 1, why: 'Every living part needs energy, so every part respires. Only photosynthesis is limited to parts that have chlorophyll.', l: 1 },
      { q: 'A potato slice shows starch with iodine. How did the starch get into the potato?', o: ['The potato made it from soil', 'Xylem carried it up from the roots', 'The potato made it using sunlight under the soil', 'Leaves made the food and phloem carried it to the potato'], a: 3, why: 'Food is made in the green leaves. Phloem carries it down, and the potato stores it as starch.', l: 2 },
      { q: 'Spot the mistake: "Plants take in their food from the soil through their roots."', o: ['Nothing is wrong with it', 'Roots take in sunlight, not food', 'Roots take in water and minerals; the food is made in the leaves', 'Plants take food from the air through stomata'], a: 2, why: 'Plants do not take in ready-made food. Roots absorb water and minerals, and leaves make the food by photosynthesis.', l: 2 },
      { q: 'A plant has dark red leaves. Can it carry out photosynthesis?', o: ['Yes, it has chlorophyll hidden by other pigments', 'No, only green leaves have chlorophyll', 'Only at night', 'Only if it is painted green'], a: 0, why: 'Red, violet or brown leaves contain more of other pigments, which hide the green chlorophyll. An iodine test still shows starch.', l: 2 },
      { q: 'Vani keeps four well-watered potted plants in: (a) sunlight with carbon dioxide, (b) sunlight without carbon dioxide, (c) dark with carbon dioxide, (d) dark without carbon dioxide. In which will starch form?', o: ['Only (b)', 'Only (a)', '(a) and (c)', 'All four'], a: 1, why: 'Starch forms only when sunlight and carbon dioxide are both present, along with water and chlorophyll. Only set-up (a) has everything.', l: 3 },
      { q: 'Before the bottle experiment the potted plant is kept in the dark for two to three days. Why?', o: ['To make its leaves greener', 'To let it take in more carbon dioxide', 'To make it grow taller', 'To use up the starch already stored in its leaves'], a: 3, why: 'This is called destarching. If old starch stayed in the leaf, we could not tell whether new starch was made during the experiment.', l: 2 },
      { q: 'Why does the broad, flat shape of a leaf help the plant?', o: ['It keeps the leaf cool at night', 'It stores more water for the roots', 'It gives a large surface to capture sunlight', 'It stops the leaf from respiring'], a: 2, why: 'A larger surface catches more sunlight and has room for more stomata, so the leaf can make more food.', l: 1 },
      { q: 'A money plant leaf has green patches and pale yellow patches. The plant has been standing in sunlight. After the iodine test, where will the blue-black colour appear?', o: ['Only on the pale patches', 'On the whole leaf', 'Nowhere on the leaf', 'Only on the green patches'], a: 3, why: 'Starch is made only where there is chlorophyll and sunlight. The pale patches have too little chlorophyll to make enough starch to detect.', l: 2 },
      { q: 'A fresh leaf is held under warm water. Tiny air bubbles appear on it, many more on the lower surface than on the upper one. What does this suggest?', o: ['The lower surface has more stomata', 'The leaf is making starch under water', 'The upper surface has more chlorophyll', 'Water is moving up through the xylem'], a: 0, why: 'Air leaves the leaf through its tiny pores, the stomata. More bubbles on the lower surface suggest more stomata there.', l: 2 },
      { q: 'Which is the correct order of steps for testing a leaf for starch?', o: ['Add iodine → boil in water → warm in alcohol', 'Warm in alcohol → add iodine → boil in water', 'Boil in water → warm in alcohol → add iodine', 'Boil in water → add iodine → warm in alcohol'], a: 2, why: 'The leaf is boiled in water to soften it, then warmed in alcohol to remove the green colour, and only then is iodine added.', l: 2 },
      { q: 'Ravi wants to check whether plants need water. He keeps pot A in sunlight with water and pot B in a dark cupboard without water. Pot B dies. What is wrong with his test?', o: ['Nothing: it proves that plants need water', 'He changed two things at once, so he cannot tell which one caused the result', 'He should have used bigger pots', 'He should not have watered pot A'], a: 1, why: 'In a fair test only one thing is changed. Pot B had no water and no sunlight, so either of them could be the reason it died.', l: 3 },
      { q: 'Sana does the bottle experiment with caustic soda but forgets to keep the plant in the dark first. Both halves of the leaf turn blue-black. What is the most likely reason?', o: ['Caustic soda makes starch', 'Carbon dioxide is not needed to make starch', 'Iodine turns every leaf blue-black', 'Starch made earlier was still stored in the leaf'], a: 3, why: 'The plant was not destarched. Old starch was still in the whole leaf, so the test could not show whether new starch was made.', l: 3 },
      { q: 'A plant with green-and-white patchy leaves is destarched and then kept in sunlight for a day. Half of one leaf was covered with black paper. Which part of that leaf turns blue-black with iodine?', o: ['The green parts that were not covered', 'All the green parts, covered or not', 'The white parts that were not covered', 'All the uncovered parts, green or white'], a: 0, why: 'Starch forms only where there is both chlorophyll and sunlight. Only the uncovered green parts had both.', l: 3 },
      { q: 'A water plant in a beaker gives off bubbles in sunlight. The beaker is moved into a dark room. What happens to the bubbles, and why?', o: ['More bubbles appear, because the plant respires faster', 'The same number appear, because light does not matter', 'The bubbles stop, because photosynthesis needs light and no oxygen is released', 'The bubbles stop, because the plant stops respiring'], a: 2, why: 'The bubbles are oxygen from photosynthesis. Without light there is no photosynthesis, so no oxygen bubbles appear. The plant still respires.', l: 3 },
      { q: 'Which statement is true for both photosynthesis and respiration in a leaf?', o: ['Both need sunlight', 'Both release oxygen', 'The gases for both pass through the stomata', 'Both happen only where there is chlorophyll'], a: 2, why: 'Stomata let carbon dioxide and oxygen pass in and out for both processes. Only photosynthesis needs sunlight and chlorophyll and releases oxygen.', l: 3 },
      { q: 'Compare the word equations for photosynthesis and respiration. Which statement is correct?', o: ['The glucose and oxygen made in photosynthesis are what respiration uses up', 'Both processes use up carbon dioxide', 'Both processes release oxygen', 'Respiration makes glucose and photosynthesis breaks it down'], a: 0, why: 'Photosynthesis: carbon dioxide + water → glucose + oxygen. Respiration: glucose + oxygen → carbon dioxide + water + energy. One uses what the other makes.', l: 3 },
      { q: 'The roots of a mango tree are under the soil, with no light and no chlorophyll. Which statement about the roots is true?', o: ['They neither respire nor photosynthesise', 'They photosynthesise but do not respire', 'They respire, using food brought to them by the phloem', 'They respire, using food carried to them by the xylem'], a: 2, why: 'All parts of a plant respire, green or not. Roots cannot make food, so they use food made in the leaves and carried down by the phloem.', l: 3 },
      { q: 'In a plant, the tubes that carry food are damaged all round the lower stem, but the tubes that carry water are unharmed. What is most likely to happen first?', o: ['The leaves dry up at once because no water reaches them', 'The leaves still get water, but the roots stop getting food', 'The roots get food but the leaves get no minerals', 'Nothing changes, because xylem carries food too'], a: 1, why: 'Xylem still carries water and minerals up to the leaves. The damaged tubes are phloem, so food from the leaves can no longer reach the roots.', l: 3 },
      { q: 'Anil writes: “Plants photosynthesise during the day and respire only at night.” What should he correct?', o: ['Plants respire only during the day', 'Plants never respire', 'Plants photosynthesise at night too', 'Plants respire all the time, day and night'], a: 3, why: 'Every living part needs energy all the time, so plants respire day and night. Photosynthesis happens only when there is light.', l: 3 }
    ],
    cards: [
      ['What four things does photosynthesis need?', 'Sunlight, water, carbon dioxide and chlorophyll.'],
      ['Word equation for photosynthesis', 'Carbon dioxide + Water → Glucose + Oxygen (in the presence of sunlight and chlorophyll).'],
      ['Word equation for respiration', 'Glucose + Oxygen → Carbon dioxide + Water + Energy.'],
      ['Which test shows starch, and what is the result?', 'The iodine test. Starch turns blue-black.'],
      ['Chlorophyll', 'The green pigment in leaves that helps capture sunlight.'],
      ['Stomata', 'Tiny pores on the surface of leaves that help in the exchange of gases.'],
      ['Xylem', 'Thin tubes that carry water and minerals up from the roots.'],
      ['Phloem', 'Thin tubes that carry food from the leaves to all parts of the plant.'],
      ['Which gas is released in photosynthesis?', 'Oxygen.'],
      ['What turns lime water milky?', 'Carbon dioxide, for example from respiring seeds.'],
      ['Why are leaves called food factories?', 'Because the plant\'s food is made in them by photosynthesis.'],
      ['Which parts of a plant respire?', 'All parts, green or non-green.']
    ],
    words: [
      ['Carbon dioxide', 'A gas present in small amounts in air. Plants use it to make food and give it out when they respire.'],
      ['Caustic soda', 'Sodium hydroxide, a strong chemical that absorbs carbon dioxide. Only teachers handle it.'],
      ['Chlorophyll', 'The green pigment in leaves that helps capture sunlight.'],
      ['Destarch', 'To keep a plant in the dark for two to three days so that the starch stored in its leaves is used up.'],
      ['Glucose', 'A simple carbohydrate. It is the food made in photosynthesis and the fuel used in respiration.'],
      ['Iodine test', 'A test for starch. Iodine solution turns starch blue-black.'],
      ['Lime water', 'A clear liquid that turns milky when carbon dioxide passes through it.'],
      ['Minerals', 'Nutrients from the soil that roots take in along with water.'],
      ['Oxygen', 'A gas released in photosynthesis and used up in respiration.'],
      ['Phloem', 'Thin tube-like structures that carry food from the leaves to all parts of the plant.'],
      ['Photosynthesis', 'The process by which plants make food from carbon dioxide and water in the presence of sunlight and chlorophyll.'],
      ['Pigment', 'A substance that gives colour. Chlorophyll is a green pigment.'],
      ['Respiration', 'The process in which glucose is broken down using oxygen to release energy.'],
      ['Starch', 'A carbohydrate. Plants store their extra food in this form.'],
      ['Stomata', 'Tiny pores on the surface of leaves through which gases pass in and out.'],
      ['Xylem', 'Thin tube-like structures that carry water and minerals up from the roots.']
    ],
    mistakes: [
      'Plants eat food from the soil → roots take in only water and minerals; the food is made in the leaves by photosynthesis.',
      'Plants respire only at night → plants respire all the time; in daylight photosynthesis also goes on, so the leaf gives out more oxygen than it uses.',
      'Xylem and phloem do the same job → xylem carries water and minerals up from the roots, while phloem carries food from the leaves to all parts.',
      'Red or purple leaves cannot make food → they have chlorophyll too; other pigments only hide the green colour.',
      'Photosynthesis makes starch directly → it makes glucose first, and the extra glucose is later stored as starch.',
      'Only leaves respire → every part of a plant, green or non-green, respires to get energy.'
    ]
  };
})();
