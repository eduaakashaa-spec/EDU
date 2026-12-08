/* Science Studio Class 7, Chapter 7: Heat Transfer in Nature. Data for science7_core.js. */
(function () {
  var FF = ' font-family="Plus Jakarta Sans, Arial, sans-serif"';
  var N = '#0E3A8A', O = '#FF6B0A', G = '#1F8B5C', R = '#C23A3A', K = '#5AA9E6', Y = '#F7C948';
  var XM = ' xmlns="http://www.w3.org/2000/svg" role="img" aria-label="';
  function r1(v) { return Math.round(v * 10) / 10; }
  function svg(w, h, label, bg, body) { return '<svg viewBox="0 0 ' + w + ' ' + h + '"' + XM + label + '"><rect width="' + w + '" height="' + h + '" rx="16" fill="' + bg + '"/>' + body + '</svg>'; }
  function stg(w, h, label, body) { return '<svg viewBox="0 0 ' + w + ' ' + h + '"' + XM + label + '" style="width:100%;max-width:560px;display:block;border-radius:14px">' + body + '</svg>'; }
  function tx(x, y, s, o) { o = o || {}; return '<text x="' + x + '" y="' + y + '" font-size="' + (o.z || 12) + '" fill="' + (o.f || N) + '"' + (o.a ? ' text-anchor="' + o.a + '"' : '') + (o.b ? ' font-weight="700"' : '') + FF + '>' + s + '</text>'; }
  function ln(x1, y1, x2, y2, c, w, ex) { return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + c + '" stroke-width="' + (w || 2) + '" stroke-linecap="round"' + (ex || '') + '/>'; }
  function ar(x1, y1, x2, y2, c, w) {
    w = w || 2; var a = Math.atan2(y2 - y1, x2 - x1), h = 6 + 2 * w;
    return ln(x1, y1, r1(x2 - 0.6 * h * Math.cos(a)), r1(y2 - 0.6 * h * Math.sin(a)), c, w) + '<polygon points="' + x2 + ',' + y2 + ' ' + r1(x2 - h * Math.cos(a - 0.45)) + ',' + r1(y2 - h * Math.sin(a - 0.45)) + ' ' + r1(x2 - h * Math.cos(a + 0.45)) + ',' + r1(y2 - h * Math.sin(a + 0.45)) + '" fill="' + c + '"/>';
  }
  function rc(x, y, w, h, f, s, rx, ex) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + (f || 'none') + '"' + (s && s !== 'none' ? ' stroke="' + s + '" stroke-width="2"' : '') + (rx ? ' rx="' + rx + '"' : '') + (ex || '') + '/>'; }
  function ci(x, y, r, f, s, ex) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + (f || 'none') + '"' + (s ? ' stroke="' + s + '" stroke-width="2"' : '') + (ex || '') + '/>'; }
  function pg(p, f, s, ex) { return '<polygon points="' + p + '" fill="' + (f || 'none') + '"' + (s ? ' stroke="' + s + '" stroke-width="2" stroke-linejoin="round"' : '') + (ex || '') + '/>'; }
  function pa(d, s, w, f) { return '<path d="' + d + '" fill="' + (f || 'none') + '" stroke="' + s + '" stroke-width="' + (w || 2) + '" stroke-linecap="round" stroke-linejoin="round"/>'; }
  function flame(x, y, k) { k = k || 1; return '<ellipse cx="' + x + '" cy="' + y + '" rx="' + 5 * k + '" ry="' + 10 * k + '" fill="' + O + '"/><ellipse cx="' + x + '" cy="' + (y + 3 * k) + '" rx="' + 2.5 * k + '" ry="' + 5 * k + '" fill="' + Y + '"/>'; }
  function cloud(x, y, k, f) { var e = function (dx, dy, rx, ry) { return '<ellipse cx="' + (x + dx * k) + '" cy="' + (y + dy * k) + '" rx="' + rx * k + '" ry="' + ry * k + '" fill="' + f + '"/>'; }; return e(-26, 6, 26, 16) + e(0, -6, 30, 22) + e(28, 6, 26, 16) + e(0, 12, 44, 12); }
  function wave(x, y, n, c, w) { var d = 'M' + x + ' ' + y + ' q5 -7 10 0', i; for (i = 1; i < n; i++) d += ' t10 0'; return pa(d, c, w || 2) + pg((x + 10 * n + 9) + ',' + y + ' ' + (x + 10 * n) + ',' + (y - 6) + ' ' + (x + 10 * n) + ',' + (y + 6), c); }
  function badge(x, y, n) { return ci(x, y, 14, O) + tx(x, y + 6, n, { z: 17, f: '#fff', a: 'middle', b: 1 }); }
  function shirt(cx, top, k, f, s) { return pa('M' + (cx - 40 * k) + ' ' + (top + 12 * k) + ' l' + 18 * k + ' ' + (-12 * k) + ' h' + 44 * k + ' l' + 18 * k + ' ' + 12 * k + ' l' + (-10 * k) + ' ' + 14 * k + ' l' + (-8 * k) + ' ' + (-6 * k) + ' v' + 52 * k + ' h' + (-44 * k) + ' v' + (-52 * k) + ' l' + (-8 * k) + ' ' + 6 * k + ' z', s, 2, f); }
  function dots(x0, y0, cols, rows, dx, dy, r, f) { var s = '', i, j; for (j = 0; j < rows; j++) for (i = 0; i < cols; i++) s += '<circle cx="' + (x0 + i * dx + (j % 2 ? dx / 2 : 0)) + '" cy="' + (y0 + j * dy) + '" r="' + r + '" fill="' + f + '"/>'; return s; }
  function btn(k, v, label) { return '<button type="button" class="s7-btn" data-k="' + k + '" data-v="' + v + '">' + label + '</button>'; }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function run(root, ms, onFrame, onEnd) {
    var t0 = null, stopped = false;
    function f(ts) { if (stopped || !document.body.contains(root)) return; if (t0 === null) t0 = ts; var p = Math.min(1, (ts - t0) / ms); onFrame(p); if (p < 1) window.requestAnimationFrame(f); else onEnd(); }
    window.requestAnimationFrame(f);
    return function () { stopped = true; };
  }
  function hit(e, root) { var b = e.target.closest ? e.target.closest('[data-k]') : null; return b && root.contains(b) ? b : null; }

  /* ---------- topic pictures (360 x 260) ---------- */
  var T1 = (function () {
    var s = tx(180, 24, 'Conduction: heat passes along the strip', { z: 13, b: 1, a: 'middle' });
    s += rc(40, 60, 8, 150, '#7a869c', N) + rc(20, 210, 70, 8, '#7a869c', N) + rc(48, 96, 252, 8, '#aab4c8', N) + rc(232, 97, 67, 6, O, 'none', 0, ' opacity="0.6"');
    s += rc(278, 150, 14, 60, Y, N, 2) + flame(285, 132, 1.3) + ln(100, 218, 340, 218, '#7a869c', 2);
    s += ar(290, 70, 122, 70, O, 3) + tx(206, 62, 'heat travels this way', { a: 'middle', f: O, b: 1 });
    [[205, 'II'], [160, 'III'], [115, 'IV']].forEach(function (p) { s += ci(p[0], 107, 4, Y, '#b8860b') + ln(p[0], 110, p[0], 134, '#444', 2) + ci(p[0], 137, 3, '#444') + tx(p[0], 90, p[1], { a: 'middle', b: 1 }); });
    s += tx(250, 90, 'I', { a: 'middle', b: 1 }) + ln(250, 112, 250, 150, '#444', 1, ' stroke-dasharray="3 4"') + ln(250, 160, 250, 184, '#444', 2) + ci(250, 187, 3, '#444');
    s += tx(346, 90, 'metal strip', { a: 'end' }) + tx(26, 238, 'stand') + tx(300, 190, 'candle') + ln(115, 140, 108, 152, N, 1) + tx(100, 166, 'pin held by wax', { a: 'middle' }) + tx(205, 240, 'pin I, nearest the flame, falls first', { a: 'middle', b: 1, f: R });
    return svg(360, 260, 'Metal strip on a stand heated by a candle at one end. Four pins are stuck with wax and the pin nearest the flame falls first.', '#f4f7ff', s);
  })();
  var T2 = (function () {
    var s = tx(180, 24, 'Good and poor conductors of heat', { z: 13, b: 1, a: 'middle' });
    s += rc(14, 36, 160, 110, '#fff', G, 10) + rc(186, 36, 160, 110, '#fff', O, 10);
    s += tx(94, 54, 'Good conductors', { a: 'middle', b: 1, f: G }) + rc(44, 84, 70, 24, '#aab4c8', N, 3) + rc(114, 88, 42, 8, '#6b4423', N, 3) + tx(94, 134, 'steel, iron, aluminium', { a: 'middle' });
    s += tx(266, 54, 'Poor conductors', { a: 'middle', b: 1, f: O }) + pg('236,80 296,80 286,118 246,118', '#c9783f', N) + pa('M256 74 q-5 -5 0 -10', '#7a869c') + pa('M276 74 q-5 -5 0 -10', '#7a869c') + tx(266, 134, 'wood, glass, clay, air', { a: 'middle' });
    s += tx(180, 168, 'Two thin blankets trap a layer of air', { a: 'middle', b: 1 });
    s += rc(60, 176, 240, 14, K, N, 5) + rc(60, 190, 240, 20, '#fff') + dots(72, 196, 16, 2, 14, 8, 1.5, '#b9c4dc') + rc(60, 210, 240, 14, K, N, 5) + rc(120, 192, 120, 16, '#fff') + tx(180, 205, 'trapped air', { a: 'middle', b: 1 });
    s += tx(180, 244, 'Air is a poor conductor, so body heat stays in', { a: 'middle' });
    return svg(360, 260, 'Good conductors such as steel, iron and aluminium; poor conductors such as wood, glass, clay and air; two thin blankets with trapped air between them.', '#fff8ef', s);
  })();
  var T3 = (function () {
    var s = tx(180, 22, 'Warm air expands, becomes lighter and rises', { z: 13, b: 1, a: 'middle' });
    s += ln(150, 32, 150, 72, '#444', 1) + ln(50, 84, 250, 60, '#6b4423', 5) + ln(50, 84, 50, 120, '#444', 1) + ln(250, 60, 250, 96, '#444', 1);
    s += pg('38,120 62,120 70,150 30,150', '#fff', N) + pg('238,96 262,96 270,126 230,126', '#fff', N);
    s += rc(244, 186, 12, 42, Y, N, 2) + flame(250, 172, 1.1) + ln(20, 228, 340, 228, '#7a869c', 2);
    s += ar(242, 156, 242, 134, O, 2) + ar(258, 156, 258, 134, O, 2);
    s += tx(270, 46, 'this cup goes up', { a: 'middle', b: 1, f: R }) + tx(40, 66, 'wooden stick') + tx(50, 168, 'paper cup', { a: 'middle' }) + tx(224, 160, 'warm air rises', { a: 'end', f: O, b: 1 }) + tx(250, 246, 'candle', { a: 'middle' });
    return svg(360, 260, 'Two inverted paper cups hang from a balanced stick. The cup above a candle rises because warm air rises.', '#f4f7ff', s);
  })();
  var T4 = (function () {
    var s = tx(180, 22, 'Convection in water', { z: 13, b: 1, a: 'middle' });
    s += ln(30, 42, 50, 42, O, 3) + tx(56, 46, 'warm water rises') + ln(190, 42, 210, 42, '#2f7fc1', 3) + tx(216, 46, 'cooler water sinks');
    s += rc(111, 92, 138, 98, '#cfe8fb') + pa('M110 62 V190 H250 V62', N, 2);
    s += pa('M180 186 C176 160 186 140 180 112 C176 100 160 100 150 106', '#8e44ad', 3);
    s += ar(192, 178, 192, 108, O, 3) + ar(128, 110, 128, 176, '#2f7fc1', 3) + ar(236, 110, 236, 176, '#2f7fc1', 3) + ar(200, 100, 226, 100, '#7a869c', 2) + ar(226, 184, 202, 184, '#7a869c', 2) + ar(138, 184, 164, 184, '#7a869c', 2);
    s += ln(95, 194, 265, 194, '#444', 3) + ln(100, 194, 90, 250, '#444', 3) + ln(260, 194, 270, 250, '#444', 3) + rc(174, 222, 12, 28, Y, N, 2) + flame(180, 211, 0.9);
    s += tx(262, 136, 'purple', { f: '#8e44ad', b: 1 }) + tx(262, 150, 'streak', { f: '#8e44ad', b: 1 }) + tx(196, 244, 'candle') + tx(100, 130, 'water', { a: 'end' }) + tx(82, 244, 'stand', { a: 'end' });
    return svg(360, 260, 'A beaker of water heated from below. A purple streak rises in the middle and comes down along the sides.', '#fff8ef', s);
  })();
  var T5 = (function () {
    var s = rc(10, 34, 340, 216, '#dff1ff', 'none', 10) + tx(180, 24, 'Sea breeze (daytime)', { z: 13, b: 1, a: 'middle' });
    s += ci(50, 62, 16, Y, O) + rc(10, 198, 170, 52, K) + rc(180, 186, 170, 64, '#e2c08d');
    s += ar(280, 176, 280, 98, O, 3) + ar(268, 88, 108, 88, '#7a869c', 2) + ar(95, 98, 95, 176, '#2f7fc1', 3) + ar(108, 180, 266, 180, N, 4);
    s += tx(290, 130, 'warm air', { f: O, b: 1 }) + tx(290, 144, 'rises', { f: O, b: 1 }) + tx(86, 130, 'cool air', { a: 'end', f: '#2f7fc1', b: 1 }) + tx(86, 144, 'sinks', { a: 'end', f: '#2f7fc1', b: 1 });
    s += tx(188, 80, 'air returns high up', { a: 'middle' }) + tx(188, 170, 'cool sea breeze', { a: 'middle', b: 1 }) + tx(95, 230, 'cooler sea', { a: 'middle', b: 1 }) + tx(265, 226, 'warmer land', { a: 'middle', b: 1 });
    return svg(360, 260, 'Daytime at the coast. Warm air rises over the hotter land and cool air blows in from the sea as a sea breeze.', '#f4f7ff', s);
  })();
  var T6 = (function () {
    var s = tx(180, 24, 'Radiation needs no medium', { z: 13, b: 1, a: 'middle' });
    s += rc(14, 36, 332, 86, '#0b1f4d', 'none', 10) + ci(52, 76, 24, Y, O) + ci(312, 76, 14, K) + pa('M304 72 q6 -6 10 2 q-4 8 -10 -2', G, 1, G);
    s += wave(84, 62, 19, O) + wave(84, 76, 19, O) + wave(84, 90, 19, O) + tx(187, 114, 'heat travels through empty space', { a: 'middle', f: '#fff' });
    s += tx(52, 114, 'Sun', { a: 'middle', f: Y, b: 1 }) + tx(312, 114, 'Earth', { a: 'middle', f: '#fff', b: 1 });
    s += shirt(95, 140, 1, '#fff', N) + shirt(265, 140, 1, '#2b2f3a', N);
    s += ar(26, 138, 52, 158, O, 2) + ar(52, 166, 28, 186, O, 2) + ar(196, 140, 222, 158, O, 2) + ar(194, 176, 222, 176, O, 2);
    s += tx(95, 228, 'light colours', { a: 'middle', b: 1 }) + tx(95, 243, 'reflect most heat', { a: 'middle' }) + tx(265, 228, 'dark colours', { a: 'middle', b: 1 }) + tx(265, 243, 'absorb more heat', { a: 'middle' });
    return svg(360, 260, 'Heat from the Sun crosses empty space to the Earth by radiation. A light shirt reflects most heat and a dark shirt absorbs more.', '#fff8ef', s);
  })();
  var T7 = (function () {
    var s = rc(10, 30, 340, 220, '#e8f4ff', 'none', 10) + tx(180, 22, 'The water cycle', { z: 13, b: 1, a: 'middle' });
    s += ci(45, 62, 16, Y, O) + rc(10, 210, 180, 40, K) + pg('190,250 190,210 240,180 290,165 350,185 350,250', '#bfe3b4', G);
    s += cloud(270, 72, 0.75, '#fff') + tx(270, 44, 'condensation (clouds)', { a: 'middle', b: 1 });
    s += ar(50, 200, 50, 112, O, 3) + tx(60, 150, 'evaporation', { f: O, b: 1 });
    s += ln(262, 96, 250, 150, '#2f7fc1', 2, ' stroke-dasharray="6 5"') + ln(278, 96, 266, 150, '#2f7fc1', 2, ' stroke-dasharray="6 5"') + ln(294, 96, 282, 150, '#2f7fc1', 2, ' stroke-dasharray="6 5"') + tx(240, 128, 'precipitation', { a: 'end', f: '#2f7fc1', b: 1 });
    s += ln(325, 177, 325, 164, '#6b4423', 4) + ci(325, 156, 10, G) + ar(325, 142, 325, 116, G, 2) + tx(342, 216, 'transpiration', { a: 'end', f: G, b: 1 });
    s += pa('M252 180 Q238 200 190 216', '#2f7fc1', 5) + tx(232, 236, 'river', { a: 'middle' }) + tx(100, 236, 'sea', { a: 'middle', b: 1, f: '#fff' });
    return svg(360, 260, 'Water evaporates from the sea, condenses into clouds, falls as precipitation on land and flows back to the sea by a river. A tree adds vapour by transpiration.', '#f4f7ff', s);
  })();
  var T8 = (function () {
    var s = tx(180, 24, 'Which lets water through fastest?', { z: 13, b: 1, a: 'middle' }) + tx(180, 44, '200 mL of water poured into each', { a: 'middle' });
    [[70, 'clay', 'very slow', '#b5651d', 5], [180, 'sand', 'slow', '#e8c872', 20], [290, 'gravel', 'fast', '#c9ced8', 40]].forEach(function (m, i) {
      var c = m[0];
      s += pg((c - 34) + ',84 ' + (c + 34) + ',84 ' + (c + 34) + ',110 ' + (c + 8) + ',135 ' + (c - 8) + ',135 ' + (c - 34) + ',110', m[3]);
      if (i === 1) s += dots(c - 26, 92, 9, 3, 6, 7, 1.2, '#b8860b');
      if (i === 2) s += ci(c - 20, 97, 8, '#8d94a3', '#fff') + ci(c + 2, 96, 8, '#8d94a3', '#fff') + ci(c + 22, 98, 7, '#8d94a3', '#fff') + ci(c - 8, 114, 8, '#8d94a3', '#fff') + ci(c + 11, 115, 7, '#8d94a3', '#fff');
      s += rc(c - 33, 68 + i * 6, 66, 16 - i * 6, K, 'none', 0, ' opacity="0.7"');
      s += pg((c - 34) + ',58 ' + (c + 34) + ',58 ' + (c + 34) + ',110 ' + (c + 8) + ',135 ' + (c + 8) + ',145 ' + (c - 8) + ',145 ' + (c - 8) + ',135 ' + (c - 34) + ',110', 'none', N);
      s += ci(c, 156, 3, '#2f7fc1') + rc(c - 25, 214 - m[4], 50, m[4], K) + pa('M' + (c - 26) + ' 166 V215 H' + (c + 26) + ' V166', N, 2);
      s += tx(c, 233, m[1], { a: 'middle', b: 1 }) + tx(c, 248, m[2], { a: 'middle', f: i === 2 ? G : i ? O : R, b: 1 });
    });
    return svg(360, 260, 'Three inverted bottles filled with clay, sand and gravel. Water collects very slowly under clay, slowly under sand and fast under gravel.', '#fff8ef', s);
  })();

  /* ---------- infographics (800 x 520) ---------- */
  var P1 = (function () {
    var s = tx(400, 40, 'Three ways heat travels', { z: 24, b: 1, a: 'middle' });
    function panel(x, col, n, name, lines) {
      var o = rc(x, 60, 250, 340, '#fff', col, 14) + rc(x, 60, 250, 40, col, 'none', 14) + tx(x + 125, 87, n + '  ' + name, { z: 20, b: 1, f: '#fff', a: 'middle' });
      lines.forEach(function (l, i) { o += tx(x + 14, 300 + i * 22, l, { z: 15, b: i > 2, f: i > 2 ? col : '#243' }); });
      return o;
    }
    s += panel(20, O, 1, 'Conduction', ['Each particle passes heat to', 'its neighbour. The particles', 'stay in their places.', 'Where: mainly in solids', 'Medium needed: yes']);
    s += rc(40, 170, 212, 30, '#eef1f8', N, 6);
    ['#C23A3A', '#d2553a', '#e2703a', '#f08a3a', '#f2a95a', '#c9c9d6', '#8fbbe6', '#5AA9E6'].forEach(function (c, i) { s += ci(55 + i * 26, 185, 10, c); });
    s += flame(55, 222, 1.3) + ar(60, 150, 236, 150, O, 4) + tx(148, 138, 'heat', { z: 15, a: 'middle', b: 1, f: O });
    s += panel(275, '#2f7fc1', 2, 'Convection', ['Warm liquid or gas rises and', 'the cooler part sinks. The', 'particles really move.', 'Where: liquids and gases', 'Medium needed: yes']);
    s += rc(346, 150, 108, 90, '#cfe8fb') + pa('M345 126 V240 H455 V126', N, 3) + ar(400, 230, 400, 164, O, 4) + ar(364, 164, 364, 228, '#2f7fc1', 4) + ar(436, 164, 436, 228, '#2f7fc1', 4) + flame(400, 257, 1.2);
    s += panel(530, G, 3, 'Radiation', ['Heat travels straight out', 'from a hot object, even', 'across empty space.', 'Sun to Earth, fire to you', 'Medium needed: no']);
    s += ci(582, 185, 28, Y, O) + wave(620, 165, 9, O, 3) + wave(620, 185, 9, O, 3) + wave(620, 205, 9, O, 3) + ci(750, 185, 18, '#f2c9a0', N) + ci(744, 181, 2, N) + ci(756, 181, 2, N) + pa('M743 191 q7 6 14 0', N, 2);
    s += rc(20, 412, 760, 94, '#fff', N, 14) + rc(60, 452, 80, 26, '#aab4c8', N, 4) + rc(140, 456, 34, 8, '#6b4423', N, 3) + rc(62, 446, 76, 8, '#cfe8fb') + flame(100, 490, 1);
    s += tx(196, 440, 'All three at once: heating water in a pan', { z: 17, b: 1 }) + tx(196, 466, 'flame to pan: conduction   ·   water in the pan: convection', { z: 15, f: '#243' }) + tx(196, 490, 'warmth you feel near the flame and the pan: radiation', { z: 15, f: '#243' });
    return svg(800, 520, 'Three panels compare conduction, convection and radiation, and a strip shows all three when water is heated in a pan.', '#f4f7ff', s);
  })();
  var P2 = (function () {
    var s = tx(400, 42, 'Sea breeze and land breeze', { z: 24, b: 1, a: 'middle' });
    function panel(x0, day) {
      var ink = day ? N : '#fff', cool = day ? '#2f7fc1' : '#7db9ee', k = day ? 1 : -1, wx = day ? x0 + 300 : x0 + 75, cx = day ? x0 + 75 : x0 + 300;
      var o = rc(x0, 70, 375, 370, day ? '#dff1ff' : '#1b2a5a', 'none', 14) + rc(x0, 360, 180, 80, day ? K : '#2f5f9e') + rc(x0 + 180, 345, 195, 95, day ? '#e2c08d' : '#8a6b45');
      o += day ? ci(x0 + 40, 108, 20, Y, O) : ci(x0 + 335, 108, 18, Y) + ci(x0 + 343, 101, 16, '#1b2a5a');
      o += tx(x0 + 187, 102, day ? 'Day: sea breeze' : 'Night: land breeze', { z: 20, b: 1, a: 'middle', f: ink });
      o += ar(wx, 318, wx, 170, O, 5) + ar(cx, 170, cx, 318, cool, 5) + ar(wx - k * 16, 152, cx + k * 16, 152, day ? '#7a869c' : '#b9c4dc', 3) + ar(cx + k * 16, 334, wx - k * 16, 334, ink, 6);
      o += tx(x0 + 187, 140, 'air returns high up', { z: 15, a: 'middle', f: ink }) + tx(x0 + 187, 312, day ? 'SEA BREEZE' : 'LAND BREEZE', { z: 17, b: 1, a: 'middle', f: ink });
      o += tx(wx - k * 12, 230, 'warm air rises', { z: 15, b: 1, f: O, a: day ? 'end' : 'start' }) + tx(cx + k * 12, 276, 'cool air sinks', { z: 15, b: 1, f: cool, a: day ? 'start' : 'end' });
      o += tx(x0 + 90, 408, day ? 'cooler sea' : 'warmer sea', { z: 16, b: 1, a: 'middle', f: ink }) + tx(x0 + 277, 402, day ? 'warmer land' : 'cooler land', { z: 16, b: 1, a: 'middle', f: ink });
      return o;
    }
    s += panel(20, true) + panel(405, false);
    s += tx(400, 472, 'Land heats up faster and cools down faster than water.', { z: 17, b: 1, a: 'middle' }) + tx(400, 498, 'Near the ground, the breeze blows from the cooler side to the warmer side.', { z: 16, a: 'middle', f: '#243' });
    return svg(800, 520, 'By day the land is warmer, warm air rises over it and a sea breeze blows from sea to land. At night the sea is warmer and a land breeze blows from land to sea.', '#fff8ef', s);
  })();
  var P3 = (function () {
    var s = rc(20, 56, 760, 444, '#e8f4ff', 'none', 14) + tx(400, 40, 'The water cycle', { z: 24, b: 1, a: 'middle' });
    s += ci(100, 110, 28, Y, O) + rc(20, 400, 340, 100, K) + pg('360,500 360,400 470,330 560,250 620,170 700,280 780,330 780,500', '#cfe8c5', G) + pg('620,170 599,198 611,193 622,203 634,192 645,204', '#fff', '#b9c4dc');
    s += pa('M640 262 Q600 320 540 340 T430 385 T360 406', '#2f7fc1', 7);
    s += ar(70, 392, 70, 306, O, 4) + ar(120, 392, 120, 306, O, 4) + ar(170, 392, 170, 306, O, 4);
    s += badge(44, 236, 1) + tx(64, 242, 'Evaporation', { z: 17, b: 1 }) + tx(30, 266, "the Sun's heat turns", { z: 15, f: '#243' }) + tx(30, 286, 'water into vapour', { z: 15, f: '#243' });
    s += ln(420, 362, 420, 336, '#6b4423', 6) + ci(420, 322, 16, G) + ar(420, 300, 420, 240, G, 4);
    s += badge(262, 322, 2) + tx(282, 328, 'Transpiration', { z: 17, b: 1 }) + tx(405, 352, 'plants give out vapour', { z: 15, f: '#243', a: 'end' });
    s += cloud(330, 136, 1.1, '#fff') + badge(256, 80, 3) + tx(276, 86, 'Condensation', { z: 17, b: 1 }) + tx(232, 196, 'vapour cools into tiny drops', { z: 15, f: '#243' }) + tx(232, 216, 'that form clouds', { z: 15, f: '#243' });
    s += ar(398, 128, 506, 118, '#7a869c', 3) + cloud(585, 116, 1.1, '#c5cbd8');
    [548, 566, 584, 602].forEach(function (x) { s += ln(x, 150, x - 8, 186, '#2f7fc1', 3, ' stroke-dasharray="7 6"'); });
    s += badge(530, 66, 4) + tx(550, 72, 'Precipitation', { z: 17, b: 1 }) + tx(772, 150, 'rain, snow', { z: 15, f: '#243', a: 'end' }) + tx(772, 170, 'or hail', { z: 15, f: '#243', a: 'end' });
    s += badge(470, 420, 5) + tx(490, 426, 'Rivers flow back', { z: 17, b: 1 }) + tx(456, 448, 'to lakes and the sea', { z: 15, f: '#243' });
    s += ar(700, 330, 700, 392, '#2f7fc1', 3) + ar(730, 340, 730, 392, '#2f7fc1', 3) + ar(760, 350, 760, 392, '#2f7fc1', 3);
    s += badge(644, 430, 6) + tx(664, 436, 'Infiltration', { z: 17, b: 1 }) + tx(772, 460, 'some water seeps', { z: 15, f: '#243', a: 'end' }) + tx(772, 480, 'into the ground', { z: 15, f: '#243', a: 'end' });
    s += tx(190, 462, 'sea', { z: 20, b: 1, f: '#fff', a: 'middle' });
    return svg(800, 520, 'The water cycle in six numbered steps: evaporation, transpiration, condensation, precipitation, rivers flowing back to the sea and infiltration into the ground.', '#f4f7ff', s);
  })();
  var P4 = (function () {
    var s = tx(400, 40, 'Water under our feet', { z: 24, b: 1, a: 'middle' });
    s += rc(20, 60, 460, 140, '#e8f4ff', 'none', 14) + rc(20, 200, 460, 100, '#e2c08d') + '<defs><pattern id="c7p4-aq" width="15" height="14" patternUnits="userSpaceOnUse"><rect width="15" height="14" fill="#9fd0f0"/><circle cx="7" cy="7" r="3" fill="#6fa8d6"/></pattern><pattern id="c7p4-cl" width="6" height="6" patternUnits="userSpaceOnUse"><rect width="6" height="6" fill="#eef1f8"/><circle cx="3" cy="3" r="2.5" fill="#b5651d"/></pattern></defs>' + rc(20, 300, 460, 120, 'url(#c7p4-aq)') + rc(20, 420, 460, 80, '#8d8d99', 'none', 0);
    s += cloud(130, 100, 1, '#c5cbd8');
    [100, 120, 140, 160].forEach(function (x) { s += ln(x, 128, x - 6, 190, '#2f7fc1', 3, ' stroke-dasharray="7 6"'); });
    s += tx(196, 150, 'rain', { z: 16, b: 1, f: '#2f7fc1' });
    s += ar(70, 210, 70, 290, '#2f7fc1', 4) + ar(120, 210, 120, 290, '#2f7fc1', 4) + ar(170, 210, 170, 290, '#2f7fc1', 4) + tx(186, 256, 'infiltration', { z: 16, b: 1 });
    s += rc(300, 200, 40, 180, '#fff', N) + rc(301, 326, 38, 53, K) + rc(292, 178, 10, 24, '#7a869c', N) + rc(338, 178, 10, 24, '#7a869c', N) + ln(320, 150, 320, 300, '#444', 1) + rc(313, 300, 14, 14, '#7a869c', N, 2) + ln(290, 150, 350, 150, '#6b4423', 5);
    s += tx(320, 136, 'well', { z: 16, b: 1, a: 'middle' }) + ln(340, 350, 356, 350, N, 2) + rc(356, 338, 104, 24, '#fff', 'none', 6, ' opacity="0.85"') + tx(361, 355, 'groundwater', { z: 15, b: 1 });
    s += rc(32, 336, 216, 58, '#fff', 'none', 8, ' opacity="0.85"') + tx(42, 360, 'aquifer: water stored', { z: 15, b: 1 }) + tx(42, 382, 'in the pore spaces', { z: 15, b: 1 });
    s += tx(468, 256, 'soil', { z: 15, a: 'end' }) + tx(250, 468, 'rock layer', { z: 16, b: 1, f: '#fff', a: 'middle' });
    s += ln(430, 200, 430, 176, '#6b4423', 5) + ci(430, 164, 16, G);
    s += rc(500, 60, 280, 440, '#fff', N, 14) + tx(640, 92, 'Seepage race', { z: 19, b: 1, a: 'middle' });
    s += ci(552, 160, 36, '#eef1f8', N) + ci(538, 148, 11, '#8d94a3') + ci(564, 146, 11, '#8d94a3') + ci(550, 172, 11, '#8d94a3') + ci(574, 170, 8, '#8d94a3') + ci(530, 172, 7, '#8d94a3') + tx(604, 156, 'Gravel', { z: 17, b: 1 }) + tx(604, 178, 'wide gaps: fast', { z: 15, f: G, b: 1 });
    s += ci(552, 270, 36, '#eef1f8', N) + dots(530, 250, 5, 5, 10, 10, 4, '#d9a441') + tx(604, 266, 'Sand', { z: 17, b: 1 }) + tx(604, 288, 'small gaps: slow', { z: 15, f: O, b: 1 });
    s += ci(552, 380, 36, 'url(#c7p4-cl)', N) + tx(604, 376, 'Clay', { z: 17, b: 1 }) + tx(604, 398, 'tiny gaps: very slow', { z: 15, f: R, b: 1 });
    s += tx(516, 446, 'Water moves and is stored', { z: 15, f: '#243' }) + tx(516, 467, 'where spaces are wide,', { z: 15, f: '#243' }) + tx(516, 488, 'open and connected.', { z: 15, f: '#243' });
    return svg(800, 520, 'Rain infiltrates through soil into an aquifer whose pore spaces hold groundwater. A well reaches the aquifer. Gravel has wide gaps, sand small gaps and clay tiny gaps.', '#fff8ef', s);
  })();
  var P5 = (function () {
    var s = tx(400, 42, 'Using heat transfer to stay comfortable', { z: 24, b: 1, a: 'middle' });
    function panel(x, y, col, head, lines) {
      var o = rc(x, y, 370, 205, '#fff', col, 14) + tx(x + 150, y + 34, head, { z: 17, b: 1, f: col });
      lines.forEach(function (l, i) { o += tx(x + 150, y + 62 + i * 22, l, { z: 15, f: '#243' }); });
      return o;
    }
    s += panel(20, 65, O, 'Woollens and blankets', ['Wool traps air in its', 'pores. Air is a poor', 'conductor, so body heat', 'stays in. Two thin', 'blankets beat one thick.']);
    s += shirt(90, 120, 1.25, '#f2a95a', N) + dots(72, 150, 4, 5, 11, 11, 2, '#fff');
    s += panel(410, 65, R, 'Hollow bricks', ['Air trapped in the holes', 'is a poor conductor.', 'Walls stay warm in winter', 'and cool in summer.']);
    s += rc(430, 130, 116, 76, '#c8553a', N, 6) + rc(442, 144, 26, 48, '#fbe3da', N, 4) + rc(476, 144, 26, 48, '#fbe3da', N, 4) + rc(510, 144, 26, 48, '#fbe3da', N, 4);
    s += panel(20, 285, G, 'Himalayan double wall', ['Two wooden layers with', 'mud and cow dung between', '(Mori block, Uttarkashi).', 'Wood and mud are poor', 'conductors: heat stays in.']);
    s += rc(52, 330, 20, 140, '#8a5a2b', N) + rc(72, 330, 46, 140, '#d9b17a', N) + rc(118, 330, 20, 140, '#8a5a2b', N) + tx(95, 405, 'mud', { z: 15, b: 1, a: 'middle' });
    s += panel(410, 285, N, 'Colours and heat', ['Light colours reflect', 'most heat: cool in summer.', 'Dark colours absorb more', 'heat: cosy in winter.']);
    s += shirt(462, 345, 0.62, '#fff', N) + shirt(520, 345, 0.62, '#2b2f3a', N) + ar(440, 420, 452, 398, O, 2) + ar(452, 426, 440, 446, O, 2) + ar(520, 448, 520, 400, O, 2);
    return svg(800, 520, 'Four ways people use heat transfer: woollens and blankets trap air, hollow bricks trap air, Himalayan double walls of wood and mud, and light or dark coloured clothes.', '#f4f7ff', s);
  })();

  /* ---------- labs ---------- */
  var SORT = [
    ['The handle of a steel spoon left in hot dal becomes hot', 0, 'Heat passes along the solid spoon from particle to particle.'],
    ['A dosa cooks on a hot tawa', 0, 'The dosa touches the hot metal, and heat passes into it by contact.'],
    ['A hot iron pressed on a shirt warms the cloth', 0, 'The cloth touches the hot metal plate, so heat is conducted into it.'],
    ['Smoke from an agarbatti moves upwards', 1, 'Smoke is warmer than the air around it, so it rises. Moving gas carries the heat.'],
    ['A cool breeze blows in from the sea on a hot afternoon', 1, 'Warm air over the land rises and cooler sea air moves in. This is convection in air.'],
    ['All the water in a pan becomes hot, not just the bottom', 1, 'Warm water rises and cooler water sinks, so the moving water spreads the heat.'],
    ['A paper cup hanging above a candle is pushed up', 1, 'Air warmed by the flame expands, becomes lighter and rises.'],
    ['Heat from the Sun reaches the Earth', 2, 'There is almost nothing between the Sun and the Earth, so only radiation can bring the heat.'],
    ['Your face feels warm when you sit beside a bonfire', 2, 'Warm air goes up, not sideways. The warmth reaching you from the side is radiation.'],
    ['A black umbrella feels hot after standing in sunshine', 2, 'The dark cloth absorbs the heat radiated by the Sun.']
  ];
  var BINS = ['🥄 Conduction', '🌀 Convection', '☀️ Radiation'];
  var CYC = [
    ['☀️', 'The Sun heats the water in seas, rivers and lakes'],
    ['♨️', 'Water evaporates and rises as water vapour (plants add more by transpiration)'],
    ['☁️', 'High up, the vapour cools and condenses into clouds'],
    ['🌧️', 'Water falls as rain, snow or hail: precipitation'],
    ['🏞️', 'Water runs into streams and lakes, and some seeps into the ground'],
    ['🌊', 'Rivers carry the water back to the sea']
  ];

  var LABS = [
    {
      id: 'race', icon: '🔥', title: 'Conduction race',
      desc: 'A model of the pin activity: three strips are heated at one end. Predict which strip drops all its pins first, then test.',
      html: function () {
        return '<div class="oc-ctl"><label>1. Predict: which strip will drop all four pins first?</label>' + btn('p', 'al', 'Aluminium') + btn('p', 'fe', 'Iron') + btn('p', 'wd', 'Wood') + '</div>' +
          '<div class="oc-ctl"><label>2. Test your prediction</label>' + btn('go', '1', '🔥 Start heating') + btn('reset', '1', '↺ Reset') + '</div>' +
          '<div data-stage></div><div data-msg class="oc-note">Choose your prediction, then start heating.</div>' +
          '<p class="oc-small">This is a model. The times are not real measurements, but the order is what you would see. In school this activity is done with a teacher because it uses a flame.</p>';
      },
      init: function (root) {
        var M = [['al', 'Aluminium', 100, '#c3cbdb'], ['fe', 'Iron', 50, '#8f97a6'], ['wd', 'Wood', 3, '#c9955c']], PX = [150, 240, 330, 420], RN = ['I', 'II', 'III', 'IV'];
        var pred = null, t = 0, stop = null, stage = root.querySelector('[data-stage]'), msg = root.querySelector('[data-msg]');
        function say(cls, h) { msg.className = cls; msg.innerHTML = h; }
        function draw() {
          var s = rc(0, 0, 560, 340, '#f4f7ff') + tx(548, 20, 'Time: ' + Math.round(t) + ' s (model)', { a: 'end', b: 1 });
          M.forEach(function (m, i) {
            var y = 50 + i * 100, fr = Math.min(450, m[2] * Math.sqrt(t)), n = 0;
            s += tx(60, y - 12, m[1], { b: 1, z: 13 }) + rc(60, y, 450, 10, m[3], N, 3) + rc(70, y + 30, 10, 26, Y, N, 2);
            if (t > 0) s += rc(60, y + 1, r1(fr), 8, O, 'none', 3, ' opacity="0.7"') + flame(75, y + 21, 0.9);
            PX.forEach(function (px, j) {
              var tf = Math.pow((px - 60) / m[2], 2), off = t >= tf ? Math.min(30, (t - tf) * 40) : -1;
              if (off >= 0) n++;
              s += tx(px, y - 4, RN[j], { a: 'middle' });
              if (off < 0) s += ci(px, y + 12, 3.5, Y, '#b8860b') + ln(px, y + 15, px, y + 32, '#444', 2) + ci(px, y + 34, 3, '#444');
              else if (off < 30) s += ln(px, r1(y + 15 + off), px, r1(y + 32 + off), '#444', 2) + ci(px, r1(y + 34 + off), 3, '#444');
              else s += ln(px - 9, y + 66, px + 9, y + 66, '#444', 2) + ci(px + 11, y + 66, 3, '#444');
            });
            s += tx(548, y - 12, 'pins fallen: ' + n + ' / 4', { a: 'end' });
          });
          stage.innerHTML = stg(560, 340, 'Three strips of aluminium, iron and wood, each with four pins held by wax, heated at the left end', s);
        }
        function mark() { [].forEach.call(root.querySelectorAll('[data-k="p"]'), function (b) { b.classList.toggle('on', b.getAttribute('data-v') === pred); }); }
        root.addEventListener('click', function (e) {
          var b = hit(e, root); if (!b) return; var k = b.getAttribute('data-k');
          if (k === 'p') { if (stop) return; pred = b.getAttribute('data-v'); mark(); if (t === 0) say('oc-note', 'Prediction saved. Now start heating.'); }
          if (k === 'go') {
            if (stop) return;
            if (!pred) return say('oc-alert', 'Make a prediction first: tap Aluminium, Iron or Wood.');
            t = 0; say('oc-note', 'Heating... watch which pin falls first on each strip.');
            stop = run(root, 10000, function (p) { t = p * 60; draw(); }, function () {
              stop = null;
              say(pred === 'al' ? 'oc-good' : 'oc-alert', (pred === 'al' ? '✅ Your prediction was right. ' : '❌ Not this time. ') + 'Aluminium dropped its last pin after about 13 s and iron after about 52 s. Wood dropped none, because wood is a poor conductor. On each metal strip the pins fell in the order I, II, III, IV: heat reaches the pin nearest the flame first.');
            });
          }
          if (k === 'reset') { if (stop) { stop(); stop = null; } t = 0; pred = null; mark(); draw(); say('oc-note', 'Choose your prediction, then start heating.'); }
        });
        draw();
      }
    },
    {
      id: 'breeze', icon: '🌊', title: 'Sea breeze or land breeze?',
      desc: 'A model of a beach. Switch between day and night, predict the wind near the ground, and see the arrows redraw.',
      html: function () {
        return '<div class="oc-ctl"><label>1. Choose the time</label>' + btn('time', 'day', '☀️ Day') + btn('time', 'night', '🌙 Night') + '</div>' +
          '<div class="oc-ctl"><label>2. Predict: near the ground, the breeze will blow...</label>' + btn('g', 's2l', 'from sea to land') + btn('g', 'l2s', 'from land to sea') + '</div>' +
          '<div data-stage></div><div data-msg class="oc-note"></div><p class="oc-small">The temperatures are sample values for a model beach.</p>';
      },
      init: function (root) {
        var time = 'day', ans = null, stage = root.querySelector('[data-stage]'), msg = root.querySelector('[data-msg]');
        function draw() {
          var d = time === 'day', ink = d ? N : '#fff', k = d ? 1 : -1, wx = d ? 430 : 130, cx = d ? 130 : 430, cool = d ? '#2f7fc1' : '#7db9ee';
          var s = rc(0, 0, 560, 300, d ? '#dff1ff' : '#1b2a5a') + (d ? ci(60, 52, 22, Y, O) : ci(60, 52, 20, Y) + ci(69, 45, 18, '#1b2a5a'));
          s += rc(0, 228, 280, 72, d ? K : '#2f5f9e') + rc(280, 212, 280, 88, d ? '#e2c08d' : '#8a6b45');
          s += tx(140, 262, 'Sea: ' + (d ? 28 : 26) + ' °C', { a: 'middle', b: 1, z: 15, f: ink }) + tx(420, 252, 'Land: ' + (d ? 38 : 22) + ' °C', { a: 'middle', b: 1, z: 15, f: ink });
          if (ans) {
            s += tx(140, 282, d ? 'cooler' : 'warmer', { a: 'middle', z: 13, f: ink }) + tx(420, 272, d ? 'warmer' : 'cooler', { a: 'middle', z: 13, f: ink });
            s += ar(wx, 196, wx, 86, O, 5) + ar(cx, 86, cx, 196, cool, 5) + ar(wx - k * 16, 68, cx + k * 16, 68, d ? '#7a869c' : '#b9c4dc', 3) + ar(cx + k * 16, 204, wx - k * 16, 204, ink, 6);
            s += tx(280, 190, d ? 'SEA BREEZE' : 'LAND BREEZE', { a: 'middle', b: 1, z: 15, f: ink });
            s += tx(wx - k * 12, 136, 'warm air rises', { a: d ? 'end' : 'start', b: 1, z: 13, f: O }) + tx(cx + k * 12, 160, 'cool air sinks', { a: d ? 'start' : 'end', b: 1, z: 13, f: cool });
          } else s += tx(280, 150, '?', { a: 'middle', b: 1, z: 60, f: ink });
          stage.innerHTML = stg(560, 300, 'A beach with the sea on the left and land on the right, by ' + time, s);
          [].forEach.call(root.querySelectorAll('[data-k]'), function (b) { var v = b.getAttribute('data-v'); b.classList.toggle('on', v === time || v === ans); });
          if (!ans) { msg.className = 'oc-note'; msg.innerHTML = d ? 'It is afternoon. The Sun has heated the land faster than the sea. Which way will the breeze blow?' : 'It is night. The land has cooled faster than the sea. Which way will the breeze blow?'; }
        }
        root.addEventListener('click', function (e) {
          var b = hit(e, root); if (!b) return; var k = b.getAttribute('data-k'), v = b.getAttribute('data-v');
          if (k === 'time') { time = v; ans = null; draw(); }
          if (k === 'g') {
            ans = v; draw();
            var day = time === 'day', ok = day === (v === 's2l');
            msg.className = ok ? 'oc-good' : 'oc-alert';
            msg.innerHTML = (ok ? '✅ Correct. ' : '❌ Look at the arrows. ') + (day ? 'By day the land is warmer. Warm air above the land rises, and cooler air moves in from the sea: a <b>sea breeze</b>.' : 'At night the sea is warmer. Warm air above the sea rises, and cooler air moves out from the land: a <b>land breeze</b>.') + ' Now switch the time and predict again.';
          }
        });
        draw();
      }
    },
    {
      id: 'sort', icon: '🗂️', title: 'Which way did the heat travel?',
      desc: 'Sort ten everyday situations into conduction, convection or radiation. Tap a situation, then tap its box.',
      html: function () { return '<div data-box></div>'; },
      init: function (root) {
        var box = root.querySelector('[data-box]'), items, sel, placed, missed, score, note;
        function start() { items = shuffle(SORT); sel = -1; placed = {}; missed = {}; score = 0; note = ['oc-note', 'Tap a situation, then tap the box where it belongs. Think about the <b>main</b> way the heat travels.']; draw(); }
        function draw() {
          var left = items.filter(function (_, i) { return !(i in placed); }).length;
          var h = '<div class="oc-ctl"><label>Situations left: ' + left + '</label>' + items.map(function (it, i) { return i in placed ? '' : '<button type="button" style="border-radius:14px;text-align:left" class="s7-chipx' + (sel === i ? ' sel' : '') + '" data-k="chip" data-v="' + i + '">' + it[0] + '</button>'; }).join('') + '</div><div class="oc-grid oc-g3">';
          BINS.forEach(function (name, b) { h += '<div><b>' + name + '</b><div class="s7-drop" data-k="bin" data-v="' + b + '">' + items.map(function (it, i) { return placed[i] === b ? '<span class="s7-chipx ok" style="border-radius:14px;cursor:default">' + it[0] + '</span>' : ''; }).join('') + '</div></div>'; });
          h += '</div><div class="' + note[0] + '" role="status">' + note[1] + '</div><div class="oc-ctl">' + btn('again', '1', '↺ Shuffle and start again') + '</div>';
          box.innerHTML = h;
        }
        root.addEventListener('click', function (e) {
          var b = hit(e, root); if (!b) return; var k = b.getAttribute('data-k'), v = +b.getAttribute('data-v');
          if (k === 'again') return start();
          if (k === 'chip') { sel = sel === v ? -1 : v; return draw(); }
          if (k === 'bin') {
            if (sel < 0) { note = ['oc-note', 'First tap a situation, then tap a box.']; return draw(); }
            var it = items[sel];
            if (it[1] === v) {
              placed[sel] = v; if (!missed[sel]) score++; sel = -1;
              var done = items.every(function (_, i) { return i in placed; });
              note = ['oc-good', '✅ ' + it[2] + (done ? '<br><b>All sorted. Right on the first try: ' + score + ' out of ' + items.length + '.</b> ' + (score >= 9 ? 'Excellent work.' : 'Shuffle and try to beat your score.') : '')];
            } else {
              missed[sel] = true;
              note = ['oc-alert', '❌ Not ' + BINS[v].slice(BINS[v].indexOf(' ') + 1).toLowerCase() + '. Ask yourself: does the heat pass through a solid by contact, is it carried by moving liquid or gas, or does it travel straight across a gap? Try another box.'];
            }
            draw();
          }
        });
        start();
      }
    },
    {
      id: 'cycle', icon: '💧', title: 'Build the water cycle',
      desc: 'Put the six steps in order, starting with the Sun. Tap the step that comes next.',
      html: function () { return '<div data-box></div>'; },
      init: function (root) {
        var box = root.querySelector('[data-box]'), order, next, slips, note;
        function start() { order = shuffle([0, 1, 2, 3, 4, 5]); next = 0; slips = 0; note = ['oc-note', 'Which step comes first? Tap it.']; draw(); }
        function draw() {
          var s = rc(0, 0, 560, 170, '#f4f7ff'), i;
          for (i = 0; i < 6; i++) {
            var x = 50 + i * 92, on = i < next;
            s += ci(x, 66, 30, on ? '#ffe3cc' : '#fff', on ? O : '#b9c4dc', on ? '' : ' stroke-dasharray="5 5"') + (on ? '<text x="' + x + '" y="76" font-size="28" text-anchor="middle">' + CYC[i][0] + '</text>' : tx(x, 73, i + 1, { a: 'middle', z: 20, b: 1, f: '#b9c4dc' }));
            if (i < 5) s += ar(x + 34, 66, x + 56, 66, on && i + 1 < next ? O : '#b9c4dc', 3);
          }
          if (next === 6) s += pa('M510 100 C510 150 50 150 50 104', O, 3) + pg('50,98 43,110 57,110', O) + tx(280, 160, 'and the cycle starts again', { a: 'middle', b: 1, z: 14, f: O });
          var h = stg(560, 170, 'Six circles in a row that fill in as the water cycle steps are placed in order', s);
          h += '<ol class="oc-steps">' + CYC.slice(0, next).map(function (c) { return '<li>' + c[0] + ' ' + c[1] + '</li>'; }).join('') + '</ol>';
          if (next < 6) h += '<div class="oc-ctl"><label>Tap step ' + (next + 1) + '</label>' + order.map(function (j) { return j < next ? '' : '<button type="button" style="border-radius:14px;text-align:left" class="s7-chipx" data-k="step" data-v="' + j + '">' + CYC[j][1] + '</button>'; }).join('') + '</div>';
          h += '<div class="' + note[0] + '" role="status">' + note[1] + '</div><div class="oc-ctl">' + btn('again', '1', '↺ Start again') + '</div>';
          box.innerHTML = h;
        }
        root.addEventListener('click', function (e) {
          var b = hit(e, root); if (!b) return; var k = b.getAttribute('data-k'), v = +b.getAttribute('data-v');
          if (k === 'again') return start();
          if (k === 'step') {
            if (v === next) {
              next++;
              note = next === 6 ? ['oc-good', '✅ Cycle complete with ' + slips + (slips === 1 ? ' slip' : ' slips') + '. The same water keeps moving round, so the total amount of water on the Earth stays the same.'] : ['oc-good', '✅ Right. What happens next?'];
            } else {
              slips++;
              note = ['oc-alert', '❌ Not yet. ' + ['Start with the source of heat.', 'Heated water changes into something that rises.', 'What happens to vapour when it reaches the cold air high up?', 'What comes down from clouds?', 'Where does the fallen water go on land?', 'How does the water get back to where it started?'][next]];
            }
            draw();
          }
        });
        start();
      }
    },
    {
      id: 'seep', icon: '🪨', title: 'Seepage test',
      desc: 'A model of the three-bottle activity. Predict which material lets water through fastest and slowest, then pour 200 mL into each.',
      html: function () {
        return '<div class="oc-ctl"><label>1. Predict: water will seep FASTEST through...</label>' + btn('f', 'clay', 'Clay') + btn('f', 'sand', 'Sand') + btn('f', 'gravel', 'Gravel') + '</div>' +
          '<div class="oc-ctl"><label>2. Predict: water will seep SLOWEST through...</label>' + btn('s', 'clay', 'Clay') + btn('s', 'sand', 'Sand') + btn('s', 'gravel', 'Gravel') + '</div>' +
          '<div class="oc-ctl"><label>3. Test</label>' + btn('go', '1', '💧 Pour 200 mL into each') + btn('reset', '1', '↺ Reset') + '</div>' +
          '<p class="oc-small" data-clock>Time: 0 min of 10 (model)</p><div data-stage></div><div data-msg class="oc-note">Make both predictions, then pour the water.</div>' +
          '<p class="oc-small">This is a model. Real amounts depend on how tightly the material is packed, but the order stays the same.</p>';
      },
      init: function (root) {
        var M = [['clay', 'Clay', '#b5651d', function (t) { return 1.2 * t; }, 200, 0.5], ['sand', 'Sand', '#e8c872', function (t) { return 150 * (1 - Math.exp(-t / 4)); }, 160, 3], ['gravel', 'Gravel', '#c9ced8', function (t) { return 190 * (1 - Math.exp(-t / 0.8)); }, 190, 6]];
        var pf = null, ps = null, t = 0, stop = null, stage = root.querySelector('[data-stage]'), msg = root.querySelector('[data-msg]'), clock = root.querySelector('[data-clock]');
        function say(cls, h) { msg.className = cls; msg.innerHTML = h; }
        function draw() {
          var s = rc(0, 0, 560, 320, '#fff8ef');
          M.forEach(function (m, i) {
            var c = 100 + i * 180, out = m[3](t), top = t > 0 ? 40 * Math.max(0, 1 - out / m[4]) : 0, hh = out / 200 * 88, ph = (t * m[5]) % 1;
            s += tx(c, 26, m[1], { a: 'middle', b: 1, z: 14 });
            s += pg((c - 50) + ',90 ' + (c + 50) + ',90 ' + (c + 50) + ',120 ' + (c + 10) + ',160 ' + (c - 10) + ',160 ' + (c - 50) + ',120', m[2]);
            if (i === 1) s += dots(c - 42, 98, 14, 3, 6, 8, 1.3, '#b8860b');
            if (i === 2) s += ci(c - 32, 104, 9, '#8d94a3', '#fff') + ci(c - 9, 102, 9, '#8d94a3', '#fff') + ci(c + 14, 105, 9, '#8d94a3', '#fff') + ci(c + 35, 103, 8, '#8d94a3', '#fff') + ci(c - 18, 124, 9, '#8d94a3', '#fff') + ci(c + 5, 126, 9, '#8d94a3', '#fff') + ci(c + 26, 123, 8, '#8d94a3', '#fff') + ci(c - 3, 146, 8, '#8d94a3', '#fff');
            if (top > 0.5) s += rc(c - 49, r1(90 - top), 98, r1(top), K, 'none', 0, ' opacity="0.75"');
            s += pg((c - 50) + ',40 ' + (c + 50) + ',40 ' + (c + 50) + ',120 ' + (c + 10) + ',160 ' + (c + 10) + ',175 ' + (c - 10) + ',175 ' + (c - 10) + ',160 ' + (c - 50) + ',120', 'none', N);
            if (t > 0 && t < 10 && out < m[4] - 1) s += ci(c, r1(180 + ph * 16), 3.5, '#2f7fc1');
            if (hh > 0.5) s += rc(c - 39, r1(289 - hh), 78, r1(hh), K);
            s += pa('M' + (c - 40) + ' 200 V290 H' + (c + 40) + ' V200', N, 2) + tx(c, 310, Math.round(out) + ' mL collected', { a: 'middle', b: 1 });
          });
          stage.innerHTML = stg(560, 320, 'Three inverted bottles filled with clay, sand and gravel, each dripping into a beaker', s);
          clock.textContent = 'Time: ' + t.toFixed(1) + ' min of 10 (model)';
        }
        function mark() { [].forEach.call(root.querySelectorAll('[data-k="f"],[data-k="s"]'), function (b) { b.classList.toggle('on', b.getAttribute('data-v') === (b.getAttribute('data-k') === 'f' ? pf : ps)); }); }
        root.addEventListener('click', function (e) {
          var b = hit(e, root); if (!b) return; var k = b.getAttribute('data-k'), v = b.getAttribute('data-v');
          if (k === 'f' || k === 's') { if (stop) return; if (k === 'f') pf = v; else ps = v; mark(); }
          if (k === 'go') {
            if (stop) return;
            if (!pf || !ps) return say('oc-alert', 'Make both predictions first: fastest and slowest.');
            say('oc-note', 'Water is seeping... compare the three beakers.');
            stop = run(root, 7000, function (p) { t = p * 10; draw(); }, function () {
              stop = null; var ok = pf === 'gravel' && ps === 'clay';
              say(ok ? 'oc-good' : 'oc-alert', (ok ? '✅ Both predictions were right. ' : '❌ Check your predictions against the beakers. ') + 'In 10 minutes about 190 mL came through gravel (fast), 138 mL through sand (slow) and only 12 mL through clay (very slow). The spaces between gravel pieces are widest, so water passes easily. Clay particles are packed with tiny spaces. This seeping of water into the ground is called <b>infiltration</b>.');
            });
          }
          if (k === 'reset') { if (stop) { stop(); stop = null; } t = 0; pf = ps = null; mark(); draw(); say('oc-note', 'Make both predictions, then pour the water.'); }
        });
        draw();
      }
    }
  ];

  window.SCI7 = {
    id: 'ch7',
    big: "Heat always moves from a hotter place to a colder place, and it has <b>three ways</b> to travel: conduction, convection and radiation. The Sun's heat also keeps water moving between sea, sky and land in the <b>water cycle</b>.",
    learn: [
      'How heat passes along a metal strip by conduction',
      'Which materials are good conductors and which are poor conductors (insulators)',
      'How warm air and warm water rise and carry heat by convection',
      'Why a sea breeze blows by day and a land breeze by night',
      "How the Sun's heat reaches us by radiation, without any medium",
      'How water moves round and round in the water cycle',
      'How rainwater seeps into the ground and is stored in aquifers'
    ],
    facts: [
      ['☀️', '150 million km', "of nearly empty space is crossed by the Sun's heat to reach us"],
      ['🧣', 'Air', 'trapped air is the poor conductor that makes woollens warm'],
      ['🌊', 'Twice a day', 'the wind at the seashore changes direction'],
      ['🏔️', 'Ice stupa', 'a cone of ice that stores winter water for spring in Ladakh']
    ],
    topics: [
      {
        id: 'conduction', icon: '🥄', name: 'Conduction of heat',
        idea: 'When one end of a metal strip is heated, the heat slowly travels to the other end. Each heated particle passes heat to its neighbour, but the particles do not leave their places. This way of heat transfer is called <b>conduction</b>.',
        points: ['Heat moves from the hotter part of an object to the colder part.', 'In the pin activity, the pin nearest the flame falls first, then the next, and so on.', 'The wax melts only when the heat reaches it.', 'In solids, heat travels mainly by conduction.'],
        svg: T1,
        tryit: 'Stand a steel spoon and a wooden or plastic spoon in a cup of warm tap water. After two minutes, touch both handles. Which one feels warmer?',
        ask: ['Why did the four pins not fall at the same time?', 'Heat takes time to pass from particle to particle along the strip. It reaches the wax of the nearest pin first and the farthest pin last, so the pins fall one after another.']
      },
      {
        id: 'conductors', icon: '🧣', name: 'Good and poor conductors',
        idea: 'Materials that let heat pass through easily, such as metals, are <b>good conductors</b>. Materials that do not, such as wood, glass, clay and air, are <b>poor conductors</b> or <b>insulators</b>. We choose between them depending on whether we want heat to flow or to stay.',
        points: ['Cooking utensils are made of metal so that heat reaches the food quickly.', 'Tea stays hot longer in a clay or porcelain cup.', 'Wool traps air in its pores. Air is a poor conductor, so less body heat escapes.', 'Two thin blankets are warmer than one thick blanket because of the air between them.', 'Hollow bricks, and Himalayan walls of wood with mud and cow dung between, keep houses comfortable.'],
        svg: T2,
        tryit: 'Wrap one ice cube in a woollen sock or cap and leave another ice cube open on a plate. Check after 20 minutes. Which one has melted more, and why?',
        ask: ['A steel tumbler of cold lassi is placed inside a second, slightly bigger tumbler. Will the lassi stay cold longer?', 'Yes. A thin layer of air is trapped between the two tumblers. Air is a poor conductor, so heat from outside reaches the lassi more slowly.']
      },
      {
        id: 'conv-air', icon: '🎈', name: 'Convection in air',
        idea: 'When air is heated, it expands and takes up more space. It becomes lighter and rises, and cooler air moves in to take its place. The moving air carries heat with it. This is <b>convection</b>.',
        points: ['A paper cup hanging above a candle is pushed up by the rising warm air.', 'A partly filled balloon kept in sunlight grows bigger because the air inside expands.', 'Smoke is a mixture of hot gases and tiny solid particles. It is warmer than the air around it, so it rises.', 'In convection the particles themselves move from one place to another.'],
        svg: T3,
        tryit: 'Blow a little air into a balloon, tie it, and measure round it with a thread. Leave it in sunlight for 15 minutes and measure again. What changed?',
        ask: ['An agarbatti is fixed pointing downwards. Which way does its smoke go?', 'The smoke still goes up. It is warmer and lighter than the air around it, so it rises whichever way the stick points.']
      },
      {
        id: 'conv-water', icon: '🫧', name: 'Convection in water',
        idea: 'Water heated at the bottom of a beaker expands, becomes lighter and rises. Cooler, heavier water from the sides comes down to take its place and gets heated in turn. The cycle goes on until all the water is hot.',
        points: ['A grain of potassium permanganate makes the moving water visible as a coloured streak.', 'The streak goes up in the middle and comes down along the sides.', 'Liquids and gases are heated mainly by convection.', 'Convection needs a medium whose particles can move.'],
        svg: T4,
        tryit: 'Freeze water mixed with a few drops of food colour into an ice cube. Float the cube in a glass of plain water and watch from the side. Where does the cold coloured water go?',
        ask: ['Why do we heat a pan of water from below and not from above?', 'Water warmed at the bottom rises and mixes with the rest, so the whole pan heats quickly. Water warmed only at the top would stay on top, and the water below would remain cool for a long time.']
      },
      {
        id: 'breeze', icon: '🌊', name: 'Land breeze and sea breeze',
        idea: 'Land heats up faster than water and also cools down faster. By day the air over the hot land rises and cooler air blows in from the sea: a <b>sea breeze</b>. At night the sea is warmer, so cooler air blows from the land to the sea: a <b>land breeze</b>.',
        points: ['In sunlight, the temperature of soil rises more than that of water in the same time.', 'Indoors, the soil also cools faster than the water.', 'Both breezes are examples of convection in air.', 'The wind near the seashore reverses its direction between day and night.'],
        svg: T5,
        tryit: 'Half fill one bowl with dry soil and another with water. Keep both in sunlight for 20 minutes, then touch each (or use a thermometer). Take them indoors for 20 minutes and compare again.',
        ask: ['Why do houses near the coast often have windows facing the sea?', 'During the hot day a cool sea breeze blows from the sea towards the land. Windows facing the sea let this cool air into the house.']
      },
      {
        id: 'radiation', icon: '☀️', name: 'Radiation',
        idea: 'Sitting near a fire, you feel warm even though you are not touching it. The heat comes straight from the hot object to you. This is <b>radiation</b>, and it needs no medium. The heat of the Sun reaches the Earth in this way.',
        points: ['All objects radiate heat. A hot utensil taken off the flame cools by radiating heat to its surroundings.', 'Light-coloured clothes reflect most of the heat that falls on them, so they suit summer.', 'Dark-coloured clothes absorb more heat, so they suit winter.', 'Heating water in a pan uses all three: flame to pan by conduction, through the water by convection, and the warmth you feel nearby by radiation.', 'The <i>bukhari</i>, an iron room heater of the Himalayan region, also uses all three.'],
        svg: T6,
        tryit: 'Wrap one glass of water in black paper or cloth and another in white. Keep both in sunshine for 30 minutes, then dip a finger in each. Which is warmer?',
        ask: ["Why can the Sun's heat not reach us by conduction or convection?", 'Conduction and convection need a medium made of particles. Most of the space between the Sun and the Earth is empty, so only radiation can carry heat across it.']
      },
      {
        id: 'water-cycle', icon: '💧', name: 'The water cycle',
        idea: "The Sun's heat makes water evaporate from oceans, rivers and lakes. The vapour rises, cools and condenses into clouds, and comes back as rain, snow or hail. This non-stop journey of water is the <b>water cycle</b>.",
        points: ['Water exists as a liquid (oceans, rivers), a solid (snow, ice, glaciers) and a gas (water vapour).', 'Plants also give out water vapour. This is transpiration.', 'Rain, snow and hail falling from clouds is called precipitation.', 'Fallen water flows into ponds, lakes, rivers and oceans, or seeps into the ground.', 'The cycle refills water bodies and keeps the total amount of water on the Earth the same.'],
        svg: T7,
        tryit: 'Put a little water in a bowl, cover it tightly with a clear plate or cling film, and keep it in sunlight for an hour. Look under the cover. Where did the drops come from?',
        ask: ['Does the water cycle make new water?', 'No. It only moves the same water from place to place and from one state to another. That is why it conserves the total amount of water on the Earth.']
      },
      {
        id: 'groundwater', icon: '🪨', name: 'Seepage and groundwater',
        idea: 'Some rainwater seeps down through soil and rocks. This is <b>infiltration</b>. The water collects in the pore spaces of sediments and openings in rocks as <b>groundwater</b>. The underground layers that store it are called <b>aquifers</b>.',
        points: ['Water seeps fastest through gravel, slower through sand and slowest through clay.', 'Wider, open and connected spaces let water pass more easily.', 'Wells and bore wells draw water from aquifers, a few metres to hundreds of metres below.', 'Too much pumping, fewer plants and more concrete are using up groundwater.', 'Rainwater harvesting and recharge pits help refill it. In Ladakh, ice stupas store winter water for spring.'],
        svg: T8,
        tryit: 'Line three tea strainers or funnels with thin cloth. Fill one with small pebbles, one with sand and one with garden clay. Pour one cup of water through each over a glass and compare how fast it drips.',
        ask: ['Why does less rainwater reach the aquifer in a city full of concrete?', 'Concrete has no open spaces for water to pass through, so rain runs off into drains instead of seeping into the soil. With fewer plants and open ground, infiltration becomes less.']
      }
    ],
    pics: [
      { title: 'Three ways heat travels', svg: P1, cap: 'Conduction, convection and radiation compared, and all three at work in one pan.' },
      { title: 'Sea breeze and land breeze', svg: P2, cap: 'The wind at the coast turns around between day and night.' },
      { title: 'The water cycle', svg: P3, cap: 'Follow the numbers 1 to 6 to see how water keeps moving.' },
      { title: 'Water under our feet', svg: P4, cap: 'Infiltration, aquifer and well, and why gravel lets water through fastest.' },
      { title: 'Using heat transfer to stay comfortable', svg: P5, cap: 'Clothes and houses designed with good and poor conductors in mind.' }
    ],
    labs: LABS,
    quiz: [
      { q: 'Heat passes along a metal strip from the hot end to the cold end. What is this process called?', o: ['Convection', 'Conduction', 'Radiation', 'Condensation'], a: 1, why: 'In conduction each particle passes heat to its neighbour, so heat moves along the solid.', l: 1 },
      { q: 'Four pins are stuck with wax along a metal strip, and one end of the strip is heated. Which pin falls first?', o: ['The pin nearest the flame', 'The pin farthest from the flame', 'The pin in the middle', 'All fall together'], a: 0, why: 'Heat reaches the nearest pin first, so its wax melts first.', l: 1 },
      { q: 'What happens to the particles of a solid during conduction?', o: ['They flow from the hot end to the cold end', 'They rise up and sink down', 'They pass heat to their neighbours but stay in place', 'They change into a gas'], a: 2, why: 'In conduction the heat moves along, not the particles. Moving particles carry heat in convection.', l: 1 },
      { q: 'Tea stays hot longer in a clay cup (kulhad) than in a steel tumbler. Why?', o: ['Clay is heavier than steel', 'Clay makes the tea hotter', 'Steel absorbs the tea', 'Clay is a poor conductor of heat'], a: 3, why: 'A poor conductor lets heat escape slowly, so the tea loses its heat more slowly.', l: 2 },
      { q: 'Why do two thin blankets keep you warmer than one thick blanket?', o: ['Two blankets are heavier', 'A layer of air is trapped between them', 'Thin blankets produce more heat', 'They block the cold light'], a: 1, why: 'Air is a poor conductor. The trapped layer slows the flow of heat from your body.', l: 2 },
      { q: 'The metal strip in the pin activity is replaced by a wooden strip. What will you see?', o: ['All pins fall together', 'Pins fall faster than before', 'The pins do not fall', 'Only the farthest pin falls'], a: 2, why: 'Wood is a poor conductor, so heat does not travel along it to melt the wax.', l: 2 },
      { q: 'Why are hollow bricks used for the outer walls of some houses?', o: ['Air trapped inside is a poor conductor of heat', 'Hollow bricks are good conductors', 'They let the breeze pass through the wall', 'They absorb rainwater'], a: 0, why: 'The trapped air slows heat flow, keeping the house cool in summer and warm in winter.', l: 2 },
      { q: 'Two inverted paper cups hang balanced on a stick. A candle is placed below one cup. That cup:', o: ['goes down because the flame pulls it', 'stays where it is', 'goes down because hot air is heavier', 'goes up because warm air rises'], a: 3, why: 'Air heated by the flame expands, becomes lighter and rises, pushing the cup up.', l: 2 },
      { q: 'Where is the best place to fit a smoke detector in a room?', o: ['Near the floor', 'In the middle of a wall', 'On the ceiling', 'Under a table'], a: 2, why: 'Smoke is warmer than the air around it, so it rises and collects near the ceiling first.', l: 2 },
      { q: 'A grain of potassium permanganate lies at the centre of the base of a beaker of water heated from below. How does the coloured streak move?', o: ['Down in the middle and up along the sides', 'Up in the middle and down along the sides', 'It stays at the bottom', 'It spreads only along the surface'], a: 1, why: 'Warm water rises above the flame and cooler water sinks along the sides to replace it.', l: 1 },
      { q: 'In which of these does heat travel mainly by convection?', o: ['Liquids and gases', 'Solids only', 'Empty space', 'Metals only'], a: 0, why: 'Convection needs particles that are free to move, as in liquids and gases.', l: 1 },
      { q: 'Equal bowls of soil and water are kept in sunlight for 20 minutes. What do the thermometers show?', o: ['Both rise by the same amount', 'The water rises more', 'Neither changes', 'The soil rises more'], a: 3, why: 'Soil heats up faster than water. It also cools down faster.', l: 1 },
      { q: 'A sea breeze is the movement of:', o: ['warm air from the land to the sea at night', 'cooler air from the sea to the land during the day', 'cooler air from the land to the sea during the day', 'warm air from the sea to the land at night'], a: 1, why: 'By day the land is hotter. Warm air above it rises and cooler sea air moves in.', l: 1 },
      { q: 'Ravi says, “At night the land stays warmer than the sea, so a land breeze blows.” What is wrong?', o: ['Nothing is wrong', 'A land breeze blows only by day', 'At night the land cools faster, so the sea is warmer', 'Breezes are caused by conduction'], a: 2, why: 'Land cools faster than water. Warm air rises over the sea, and cooler air from the land moves towards the sea.', l: 3 },
      { q: 'How does heat from the Sun reach the Earth?', o: ['By radiation', 'By conduction', 'By convection', 'By evaporation'], a: 0, why: 'Radiation needs no medium, so it can cross the nearly empty space between the Sun and the Earth.', l: 1 },
      { q: 'Why is a white cotton kurta comfortable on a hot afternoon?', o: ['White absorbs most heat', 'White cloth is a good conductor', 'White cloth is thicker', 'Light colours reflect most of the heat falling on them'], a: 3, why: 'Reflected heat does not warm the body. Dark colours absorb more heat.', l: 2 },
      { q: 'Water is being heated in a pan on a stove. How does the heat spread through the water itself?', o: ['By conduction only', 'By convection', 'By radiation only', 'It does not spread'], a: 1, why: 'Hot water rises and cooler water sinks, so the moving water carries heat through the pan.', l: 2 },
      { q: 'Rain, snow and hail falling from clouds are together called:', o: ['evaporation', 'transpiration', 'precipitation', 'infiltration'], a: 2, why: 'Precipitation is water coming down from clouds in any form.', l: 1 },
      { q: 'Plants add water vapour to the air through:', o: ['transpiration', 'condensation', 'precipitation', 'conduction'], a: 0, why: 'Transpiration is the loss of water as vapour from trees and plants.', l: 1 },
      { q: '200 mL of water is poured into equal amounts of clay, sand and gravel. Through which does it seep fastest?', o: ['Clay', 'Sand', 'All the same', 'Gravel'], a: 3, why: 'The spaces between gravel pieces are the widest, so water passes through most easily.', l: 1 },
      { q: 'What is an aquifer?', o: ['A cloud that brings rain', 'An underground layer of sediments and rocks that stores water in its pore spaces', 'A river that flows under a bridge', 'A tank on the roof of a house'], a: 1, why: 'Wells and bore wells draw groundwater out of aquifers.', l: 1 },
      { q: 'Why is groundwater getting used up in many cities?', o: ['The water cycle has stopped', 'Rain no longer falls on cities', 'Too much water is pumped out and concrete stops rain from seeping in', 'Aquifers are made of clay'], a: 2, why: 'More extraction and less infiltration both lower the groundwater. Rainwater harvesting and recharge pits help.', l: 2 },
      { q: 'A steel spoon and a wooden spoon stand in a cup of hot water. After two minutes, which handle feels warmer, and why?', o: ['The wooden one, because wood is a good conductor', 'The steel one, because steel is a good conductor', 'Both the same, because they are in the same water', 'The wooden one, because wood makes heat'], a: 1, why: 'Metals let heat pass easily, so heat travels up the steel spoon. Wood is a poor conductor.', l: 2 },
      { q: 'A partly filled balloon is left in sunlight for 15 minutes and grows bigger. Why?', o: ['More air leaks into it', 'The rubber melts', 'Sunlight is heavy and presses it', 'The air inside is heated and expands'], a: 3, why: 'Heated air expands and takes up more space, so the balloon swells.', l: 2 },
      { q: 'Riya pours one cup of water through equal amounts of three materials. It drips through X in 10 s, through Y in 45 s and through Z in 4 min. Which is most likely?', o: ['X clay, Y sand, Z gravel', 'X sand, Y gravel, Z clay', 'X gravel, Y sand, Z clay', 'X gravel, Y clay, Z sand'], a: 2, why: 'Water seeps fastest through gravel, slower through sand and slowest through clay, because the spaces get smaller.', l: 2 },
      { q: 'Water is heated in a steel pan on a flame. Which row gives, in order, how heat (i) passes through the metal of the pan, (ii) spreads through the water, (iii) reaches your hand held beside the pan?', o: ['Convection, conduction, radiation', 'Radiation, convection, conduction', 'Conduction, convection, radiation', 'Conduction, radiation, convection'], a: 2, why: 'Heat passes through a solid by conduction, spreads through a liquid by convection, and reaches you through the air without contact by radiation.', l: 3 },
      { q: 'An ice cube wrapped in a woollen sock melts more slowly than one left open on a plate. Anil is puzzled: “Wool makes things warm!” What is the right explanation?', o: ['Wool produces cold as well as heat', 'Wool traps air, a poor conductor, so it slows the flow of heat in either direction', 'The sock soaks up the melted water', 'Wool is a good conductor that carries heat away from the ice'], a: 1, why: 'Wool makes no heat. The trapped air slows heat from the warm room reaching the ice, just as it slows body heat escaping.', l: 3 },
      { q: 'On a beach at 2 pm, a flag flutters pointing towards the land. Which way will it most likely point at 2 am, and why?', o: ['Towards the land, because the sea is always cooler', 'Towards the sea, because at night the land is hotter than the sea', 'It will hang still, because breezes need sunlight', 'Towards the sea, because at night the land is cooler than the sea'], a: 3, why: 'By day the sea breeze blows from sea to land. At night the land cools faster, so cooler air moves from the land to the sea: a land breeze.', l: 3 },
      { q: 'Which statement is true of convection but not of conduction?', o: ['Heat moves from a hotter place to a colder place', 'It needs a medium', 'The particles themselves move from place to place and carry the heat', 'It is how heat travels along a metal strip'], a: 2, why: 'In conduction particles pass heat on but stay in place. In convection the warm liquid or gas itself moves. Both need a medium.', l: 3 },
      { q: 'A heating coil is fixed near the top of a tall tank of water instead of near the bottom. What will happen?', o: ['The water near the top gets hot, while the water below stays cool for a long time', 'All the water gets hot very quickly', 'The water at the bottom gets hot first', 'None of the water gets warm'], a: 0, why: 'Warm water is lighter and stays on top, so no convection current carries heat down. That is why water is heated from below.', l: 3 },
      { q: 'Equal bowls of soil and water are warmed in the Sun and then carried indoors. After 20 minutes indoors, which has cooled more, and what does this help to explain?', o: ['The water; it explains the sea breeze', 'The soil; it explains why the land is cooler than the sea at night', 'The soil; it explains why the sea is cooler than the land at night', 'Both cool equally; it explains nothing about breezes'], a: 1, why: 'Soil cools faster than water. So at night the land is cooler than the sea, and a land breeze blows.', l: 3 },
      { q: 'A drop of sea water later falls as rain on a hill and ends up in a well. Which order of processes fits its journey?', o: ['Condensation, evaporation, infiltration, precipitation', 'Precipitation, evaporation, condensation, infiltration', 'Evaporation, precipitation, condensation, infiltration', 'Evaporation, condensation, precipitation, infiltration'], a: 3, why: 'The drop evaporates, the vapour condenses into cloud, it falls as rain (precipitation) and seeps into the ground (infiltration) to join the groundwater.', l: 3 },
      { q: 'A town covers its open playground with concrete and also doubles its number of bore wells. What will happen to the groundwater, and why?', o: ['It will fall, because less rain seeps in and more water is pumped out', 'It will rise, because concrete stores water', 'It will stay the same, because the water cycle refills it at once', 'It will rise, because bore wells add water to the aquifer'], a: 0, why: 'Concrete stops infiltration and bore wells draw water out of the aquifer. Less going in and more coming out lowers the groundwater.', l: 3 },
      { q: 'Kiran says, “If I fix an agarbatti pointing downwards, its smoke will go down, the way the stick points.” Why is she wrong?', o: ['Smoke always follows the sea breeze', 'Smoke is heavier than air, so it only spreads sideways', 'Smoke is warmer and lighter than the air around it, so it rises whichever way the stick points', 'Smoke travels by conduction along the stick'], a: 2, why: 'Smoke is a mixture of hot gases and tiny particles. Being warmer than the surrounding air, it rises by convection.', l: 3 },
      { q: 'You sit beside a bonfire. The hot air above the fire rises straight up, away from you, yet your face feels hot. How does this heat reach your face?', o: ['By conduction through the ground', 'By radiation, which travels straight from the fire and needs no medium', 'By convection, because hot air sinks towards you', 'By evaporation from the wood'], a: 1, why: 'You are not touching the fire, and the hot air is moving upwards. The warmth you feel from the side comes by radiation.', l: 3 }
    ],
    cards: [
      ['Three ways heat is transferred', 'Conduction, convection and radiation'],
      ['Conduction', 'Heat passes from the hotter part to the colder part of an object. Particles stay in place.'],
      ['Convection', 'Heat is carried by the actual movement of particles of a liquid or gas'],
      ['Radiation', 'Heat travels straight from a hot object. No medium is needed.'],
      ['Two good conductors and two poor conductors', 'Good: iron, aluminium. Poor: wood, air (also glass, clay).'],
      ['Why does wool keep us warm?', 'It traps air, and air is a poor conductor of heat'],
      ['Sea breeze', 'Cooler air moving from the sea to the land during the day'],
      ['Land breeze', 'Cooler air moving from the land to the sea at night'],
      ['Which heats and cools faster: land or water?', 'Land'],
      ['Precipitation', 'Rain, snow or hail falling from clouds'],
      ['Infiltration', 'Surface water seeping down through soil and rocks'],
      ['Aquifer', 'Underground layers of sediments and rocks that store water in pore spaces']
    ],
    words: [
      ['Aquifer', 'An underground layer of sediments and rocks that stores water in its pore spaces.'],
      ['Bukhari', 'A traditional iron room heater of the upper Himalayan region that burns wood or charcoal.'],
      ['Condensation', 'Water vapour cooling and changing into tiny drops of water, as in clouds.'],
      ['Conduction', 'Transfer of heat from the hotter part of an object to the colder part, without the particles moving away.'],
      ['Convection', 'Transfer of heat by the actual movement of the particles of a liquid or gas.'],
      ['Evaporation', 'Water changing into water vapour.'],
      ['Good conductor', 'A material that lets heat pass through it easily, such as a metal.'],
      ['Groundwater', 'Water stored under the ground in the pore spaces of sediments and openings in rocks.'],
      ['Ice stupa', 'A tall cone of ice made in winter in Ladakh. It melts slowly in spring and gives water.'],
      ['Infiltration', 'The seeping of surface water down through soil and rocks.'],
      ['Insulator (poor conductor)', 'A material that does not let heat pass through it easily, such as wood, glass, clay or air.'],
      ['Land breeze', 'Cooler air moving from the land towards the sea at night.'],
      ['Precipitation', 'Water falling from clouds as rain, snow or hail.'],
      ['Radiation', 'Transfer of heat from a hot object without the need of any medium.'],
      ['Recharge pit', 'A pit that lets rainwater seep into the ground to refill groundwater.'],
      ['Sea breeze', 'Cooler air moving from the sea towards the land during the day.'],
      ['Transpiration', 'Loss of water as vapour from trees and plants.'],
      ['Water cycle', 'The continuous movement of water: up as vapour, down as precipitation, and back to water bodies.']
    ],
    mistakes: [
      'In conduction the particles travel from the hot end to the cold end → the particles stay in their places and only pass the heat on.',
      'Woollen clothes give out heat → wool makes no heat; it traps air, which slows the loss of your own body heat.',
      'A sea breeze blows at night → a sea breeze blows by day, when the land is hotter; the land breeze blows at night.',
      'Radiation needs air to carry the heat → radiation needs no medium, which is how the heat of the Sun crosses empty space.',
      'Water seeps fastest through clay because clay is fine → clay has the tiniest spaces, so water seeps slowest; gravel is fastest.',
      'The water cycle makes new water every year → it moves the same water round again and again, so the total amount stays the same.'
    ]
  };
})();
