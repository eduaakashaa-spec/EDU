/* Science Studio Class 7, Chapter 1: The Ever-Evolving World of Science. Data for science7_core.js. */
(function () {
  var N = '#0E3A8A', O = '#FF6B0A', G = '#1F8B5C', R = '#C23A3A', K = '#5AA9E6', Y = '#F7C948';
  function svg(w, h, label, bg, body) { return '<svg viewBox="0 0 ' + w + ' ' + h + '" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="' + label + '" font-family="Plus Jakarta Sans, Arial, sans-serif"><rect width="' + w + '" height="' + h + '" rx="16" fill="' + bg + '"/>' + body + '</svg>'; }
  function tx(x, y, s, z, f, b, a) { return '<text x="' + x + '" y="' + y + '" font-size="' + (z || 12) + '" fill="' + (f || N) + '" text-anchor="' + (a || 'middle') + '"' + (b ? ' font-weight="700"' : '') + '>' + s + '</text>'; }
  function ln(x1, y1, x2, y2, c, w, d) { return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + (c || N) + '" stroke-width="' + (w || 2) + '"' + (d ? ' stroke-dasharray="' + d + '"' : '') + ' stroke-linecap="round"/>'; }
  function r1(v) { return Math.round(v * 10) / 10; }
  function ar(x1, y1, x2, y2, c, w) { var a = Math.atan2(y2 - y1, x2 - x1), h = 10; c = c || O; return ln(x1, y1, x2, y2, c, w || 3) + '<polygon points="' + x2 + ',' + y2 + ' ' + r1(x2 - h * Math.cos(a - 0.45)) + ',' + r1(y2 - h * Math.sin(a - 0.45)) + ' ' + r1(x2 - h * Math.cos(a + 0.45)) + ',' + r1(y2 - h * Math.sin(a + 0.45)) + '" fill="' + c + '"/>'; }
  function bx(x, y, w, h, f, s, r) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r == null ? 10 : r) + '" fill="' + (f || '#fff') + '" stroke="' + (s || 'none') + '" stroke-width="2"/>'; }
  function ci(cx, cy, r, f, s) { return '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + (f || '#fff') + '" stroke="' + (s || 'none') + '" stroke-width="2"/>'; }
  function el(cx, cy, rx, ry, f, s, rot) { return '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + rx + '" ry="' + ry + '" fill="' + (f || '#fff') + '" stroke="' + (s || 'none') + '" stroke-width="2"' + (rot ? ' transform="rotate(' + rot + ' ' + cx + ' ' + cy + ')"' : '') + '/>'; }
  function plane(x, y, c) { return '<polygon points="' + (x + 26) + ',' + y + ' ' + (x - 14) + ',' + (y - 11) + ' ' + (x - 5) + ',' + y + ' ' + (x - 14) + ',' + (y + 8) + '" fill="' + (c || O) + '" stroke="' + N + '" stroke-width="1.5" stroke-linejoin="round"/>'; }

  /* ---------- topic pictures (360 x 260) ---------- */
  var t1 = svg(360, 260, 'A loop of four steps: wonder, ask, test and learn, with a paper plane in the middle', '#f4f7ff',
    tx(180, 26, 'Science is a way of thinking', 14, N, 1) +
    ar(206, 84, 264, 122) + ar(270, 162, 210, 200) + ar(152, 200, 92, 162) + ar(92, 120, 152, 84) +
    ci(180, 70, 28, '#fff', N) + tx(180, 75, 'Wonder', 12, N, 1) +
    ci(290, 140, 28, '#fff', O) + tx(290, 145, 'Ask', 12, N, 1) +
    ci(180, 212, 28, '#fff', G) + tx(180, 217, 'Test', 12, N, 1) +
    ci(70, 140, 28, '#fff', K) + tx(70, 145, 'Learn', 12, N, 1) +
    plane(176, 130) + tx(180, 160, 'It never stops', 12, N));

  var t2 = svg(360, 260, 'A circuit with a cell, a lamp and a steel spoon. The lamp glows because the metal spoon lets current pass', '#fff8ef',
    tx(180, 26, 'Which materials make a lamp glow?', 14, N, 1) +
    '<path d="M136 77H270M290 97V190H254M120 190H22V77H40" fill="none" stroke="' + N + '" stroke-width="3"/>' +
    bx(40, 60, 90, 34, R, N, 6) + bx(130, 70, 7, 14, '#888', N, 2) + tx(120, 83, '+', 16, '#fff', 1) + tx(52, 82, '−', 16, '#fff', 1) + tx(85, 112, 'cell', 12) +
    ci(290, 77, 30, '#fff3c4') + ci(290, 77, 20, Y, N) + tx(290, 42, 'lamp glows', 12, N, 1) +
    bx(120, 186, 96, 8, '#b9c0cc', N, 4) + el(234, 190, 22, 13, '#b9c0cc', N) + tx(180, 220, 'steel spoon (a metal)', 12) +
    tx(180, 245, 'Metal lets current pass, so the lamp glows.', 12, N, 1));

  var t3 = svg(360, 260, 'Two panels: ice melting to water can be reversed, a raw fruit ripening cannot be reversed', '#f4f7ff',
    tx(180, 26, 'Two kinds of change', 14, N, 1) +
    bx(14, 40, 160, 150, '#fff', G) + tx(94, 62, 'Can be reversed', 13, G, 1) +
    bx(40, 90, 34, 34, '#d8ecfb', K, 4) + ar(82, 100, 104, 100, G, 2.5) + ar(104, 116, 82, 116, G, 2.5) + el(134, 110, 24, 10, K) +
    tx(57, 144, 'ice', 12) + tx(134, 144, 'water', 12) + tx(94, 174, 'melt and freeze', 12) +
    bx(186, 40, 160, 150, '#fff', R) + tx(266, 62, 'Cannot be reversed', 13, R, 1) +
    ci(222, 107, 17, '#7cc26b', G) + ar(246, 107, 284, 107, R, 2.5) + ci(308, 107, 17, Y, O) +
    tx(222, 144, 'raw', 12) + tx(308, 144, 'ripe', 12) + tx(266, 174, 'a fruit ripens', 12) +
    bx(14, 200, 332, 48, '#fff4ea', O) + tx(180, 220, 'A battery runs out. Rocks break into pebbles.', 12) + tx(180, 238, 'Which kind of change is each?', 12, N, 1));

  var t4 = svg(360, 260, 'Water cycle: the heat of the Sun evaporates sea water, clouds give rain, and some rain water seeps underground', '#f4f7ff',
    tx(180, 26, 'Heat keeps water moving', 14, N, 1) +
    bx(14, 190, 150, 56, K, 'none', 12) + '<path d="M150 190H346V234a12 12 0 0 1-12 12H150Z" fill="#cfe8c8"/>' +
    '<polygon points="232,190 286,104 340,190" fill="#9aa5b8"/><polygon points="286,104 272,126 300,126" fill="#fff"/>' +
    ci(50, 60, 18, Y, O) + tx(50, 96, "Sun's heat", 12) +
    el(190, 72, 30, 14, '#fff', N) + el(222, 66, 26, 16, '#fff', N) + el(206, 80, 34, 10, '#fff') +
    ar(110, 184, 163, 98) + tx(18, 138, 'evaporates', 12, N, 0, 'start') +
    ln(196, 96, 190, 112, K, 2.5) + ln(212, 96, 206, 112, K, 2.5) + ln(228, 96, 222, 112, K, 2.5) + ln(204, 122, 198, 138, K, 2.5) + ln(220, 122, 214, 138, K, 2.5) + ln(210, 150, 204, 166, K, 2.5) +
    tx(270, 76, 'rain', 12) + tx(70, 224, 'sea', 13, '#fff', 1) +
    ar(190, 196, 190, 236, N, 2.5) + tx(202, 224, 'seeps underground', 12, N, 0, 'start'));

  var t5 = svg(360, 260, 'A plant with roots, leaves and sunlight next to a list of what animals need to do to grow: eat, breathe and circulate blood', '#fff8ef',
    tx(180, 26, 'Life processes keep living things alive', 14, N, 1) +
    bx(20, 200, 160, 44, '#d9b38c', 'none', 8) + ln(20, 200, 180, 200, '#8a5a2b', 2) +
    ln(100, 200, 100, 108, G, 4) + el(80, 152, 18, 8, '#7cc26b', G, 20) + el(120, 136, 18, 8, '#7cc26b', G, -20) +
    ci(100, 96, 13, Y, O) + ci(100, 96, 5, '#8a5a2b') +
    ln(100, 200, 86, 226, '#8a5a2b', 2) + ln(100, 200, 100, 232, '#8a5a2b', 2) + ln(100, 200, 114, 226, '#8a5a2b', 2) +
    ci(40, 62, 13, Y, O) + tx(44, 92, 'sunlight', 12) +
    ln(137, 131, 148, 124, N, 1.5) + tx(151, 124, 'leaf', 12, N, 0, 'start') + ln(116, 224, 132, 224, N, 1.5) + tx(135, 228, 'roots', 12, N, 0, 'start') +
    tx(268, 62, 'Animals must', 13, N, 1) +
    bx(198, 74, 140, 30, '#fff', O) + tx(268, 94, 'eat food', 12) +
    bx(198, 112, 140, 30, '#fff', K) + tx(268, 132, 'breathe', 12) +
    bx(198, 150, 140, 30, '#fff', R) + tx(268, 170, 'circulate blood', 12) +
    tx(268, 208, 'Plants need food too.', 12, N, 1) + tx(268, 226, 'How do they get it?', 12));

  var t6 = svg(360, 260, 'A stick standing in sunlight. A straight ray from the Sun passes the top of the stick and marks the end of its shadow', '#f4f7ff',
    tx(180, 26, 'Shadows can tell the time', 14, N, 1) +
    ln(30, 200, 330, 200, '#8a5a2b', 3) + ln(60, 200, 180, 200, '#333', 7) +
    ln(300, 60, 60, 200, O, 2, '6 5') + ci(300, 60, 18, Y, O) + tx(300, 98, 'Sun', 12, N, 1) +
    ln(180, 200, 180, 130, N, 6) + tx(192, 172, 'stick', 12, N, 0, 'start') +
    tx(120, 220, 'shadow', 12, N, 1) + tx(108, 132, 'ray of light', 12, O, 1) +
    tx(180, 244, 'As the Sun moves, the shadow moves: a clock.', 12));

  var t7 = svg(360, 260, 'Sunlight falls on the Earth. The side facing the Sun has day, the other side has night. The Moon goes around the Earth. The axis of the Earth is tilted', '#fff8ef',
    tx(180, 26, 'Earth, Moon and Sun', 14, N, 1) +
    ci(40, 140, 30, Y, O) + tx(42, 145, 'Sun', 13, N, 1) +
    ar(84, 112, 180, 112, O, 2) + ar(84, 140, 180, 140, O, 2) + ar(84, 168, 180, 168, O, 2) + tx(132, 100, 'sunlight', 12) +
    el(230, 140, 84, 24, 'none', '#9aa5b8') +
    ci(230, 140, 36, '#1b2a5c') + '<path d="M230 104A36 36 0 0 0 230 176Z" fill="' + K + '"/>' + ci(230, 140, 36, 'none', N) +
    ln(250, 94, 210, 186, R, 2, '5 4') + tx(256, 82, 'axis tilted 23.5°', 12, R, 1) +
    ci(314, 140, 8, '#c9ced8', N) + tx(322, 170, 'Moon', 12) +
    tx(186, 204, 'day side', 12, N, 1) + tx(274, 204, 'night side', 12, N, 1) +
    tx(180, 240, 'Earth spins: day and night. Moon circles Earth.', 12));

  var t8 = svg(360, 260, 'One answer, Just make it half, joined to four different questions that could lead to it', '#f4f7ff',
    tx(180, 26, 'One answer, many questions', 14, N, 1) +
    ln(93, 76, 150, 112, K) + ln(267, 76, 210, 112, K) + ln(93, 184, 150, 150, K) + ln(267, 184, 210, 150, K) +
    bx(16, 46, 154, 30, '#fff', N) + tx(93, 66, 'Equal shares of cake?', 12) +
    bx(190, 46, 154, 30, '#fff', N) + tx(267, 66, 'My essay is too long', 12) +
    bx(16, 184, 154, 30, '#fff', N) + tx(93, 204, "Won't fit the envelope", 12) +
    bx(190, 184, 154, 30, '#fff', N) + tx(267, 204, 'The song is too long', 12) +
    bx(100, 110, 160, 42, O, 'none', 12) + tx(180, 128, 'Answer:', 12, '#fff') + tx(180, 144, 'Just make it half!', 13, '#fff', 1) +
    tx(180, 242, 'Good scientists ask good questions.', 12, N, 1));

  /* ---------- infographics (800 x 520) ---------- */
  function step(x, y, n, title, l1, l2, c) { return bx(x, y, 210, 130, '#fff', c, 14) + ci(x + 28, y + 30, 16, c) + tx(x + 28, y + 36, n, 16, '#fff', 1) + tx(x + 52, y + 36, title, 18, N, 1, 'start') + tx(x + 16, y + 78, l1, 15, '#333', 0, 'start') + tx(x + 16, y + 102, l2, 15, '#333', 0, 'start'); }
  var p1 = svg(800, 520, 'Six steps of a science investigation in a loop: observe, ask, guess, test, look at results, conclude and share, then start again', '#f4f7ff',
    tx(400, 46, 'How science works: a loop that never ends', 22, N, 1) +
    step(40, 80, 1, 'Observe', 'My paper plane dips', 'and falls quickly.', N) +
    step(295, 80, 2, 'Ask a question', 'Why does it fall', 'so soon?', O) +
    step(550, 80, 3, 'Make a guess', 'Maybe the nose', 'is too heavy.', G) +
    step(550, 300, 4, 'Test it', 'Change only the nose.', 'Throw 3 times each.', R) +
    step(295, 300, 5, 'Look at results', 'Measure how far', 'each plane flew.', K) +
    step(40, 300, 6, 'Conclude, share', 'Tell others. Then', 'ask a new question.', N) +
    ar(252, 145, 292, 145) + ar(507, 145, 547, 145) + ar(655, 213, 655, 297) + ar(548, 365, 508, 365) + ar(293, 365, 253, 365) + ar(145, 297, 145, 213) +
    tx(160, 262, 'start again', 15, O, 1, 'start') +
    tx(400, 482, 'Science is a process, not just a list of facts.', 17, N, 1));

  function col(x, c, head, items) { var s = bx(x, 70, 240, 232, '#fff', c, 14) + bx(x, 70, 240, 44, c, c, 14) + tx(x + 120, 99, head, 18, '#fff', 1); items.forEach(function (it, i) { s += ci(x + 22, 143 + i * 36, 5, c) + tx(x + 36, 148 + i * 36, it, 15, '#333', 0, 'start'); }); return s; }
  var p2 = svg(800, 520, 'A fair test with paper planes: change one thing, keep everything else the same, and measure the result', '#fff8ef',
    tx(400, 46, 'A fair test: change one thing only', 22, N, 1) +
    col(30, O, 'Change ONE thing', ['paper clips on the nose:', '0 clips or 1 clip']) +
    col(280, N, 'Keep the same', ['same paper and size', 'same folds', 'same thrower, same push', 'same place, no wind']) +
    col(530, G, 'Measure', ['distance flown', 'in metres', 'repeat 3 times each']) +
    bx(30, 318, 740, 132, '#fff', N, 14) +
    tx(46, 367, 'Plane A: no clip', 15, N, 1, 'start') + plane(206, 362) + ln(244, 362, 596, 362, K, 2, '7 6') + tx(610, 367, 'distance = ? m', 15, N, 0, 'start') +
    tx(46, 422, 'Plane B: 1 clip', 15, N, 1, 'start') + plane(206, 417) + ci(228, 417, 4, R) + ln(244, 417, 596, 417, K, 2, '7 6') + tx(610, 422, 'distance = ? m', 15, N, 0, 'start') +
    tx(400, 486, 'If two things change together, you cannot tell which one made the difference.', 15, N, 1));

  function card(x, y, n, title, ch, l1, l2, c) { return bx(x, y, 170, 170, '#fff', c, 14) + ci(x + 26, y + 28, 16, c) + tx(x + 26, y + 34, n, 16, '#fff', 1) + tx(x + 50, y + 34, ch, 15, c, 1, 'start') + tx(x + 12, y + 74, title, 17, N, 1, 'start') + tx(x + 12, y + 110, l1, 15, '#333', 0, 'start') + tx(x + 12, y + 134, l2, 15, '#333', 0, 'start'); }
  var p3 = svg(800, 520, 'A journey map of the year in eight stops, from materials and electricity to changes, heat and water, life processes, time and motion, light and shadows, and the Earth, Moon and Sun', '#f4f7ff',
    tx(400, 46, "This year's journey in Curiosity", 22, N, 1) +
    card(30, 80, 1, 'Materials', 'Ch 2, 4', 'Why are some', 'fruits sour?', O) +
    card(220, 80, 2, 'Electricity', 'Ch 3', 'What makes a', 'lamp glow?', R) +
    card(410, 80, 3, 'Changes', 'Ch 5', 'Which changes can', 'be reversed?', G) +
    card(600, 80, 4, 'Heat and water', 'Ch 7', 'How does heat', 'flow?', N) +
    card(600, 290, 5, 'Life processes', 'Ch 6, 9, 10', 'How do plants', 'get their food?', G) +
    card(410, 290, 6, 'Time and motion', 'Ch 8', 'How do we', 'measure time?', O) +
    card(220, 290, 7, 'Light, shadows', 'Ch 11', 'How do shadows', 'tell the time?', N) +
    card(30, 290, 8, 'Earth-Moon-Sun', 'Ch 12', 'Why do eclipses', 'happen?', R) +
    ar(202, 165, 218, 165, O, 2) + ar(392, 165, 408, 165, O, 2) + ar(582, 165, 598, 165, O, 2) + ar(685, 253, 685, 287, O, 2) +
    ar(598, 375, 582, 375, O, 2) + ar(408, 375, 392, 375, O, 2) + ar(218, 375, 202, 375, O, 2) +
    tx(400, 494, 'The chapters are connected: an idea in one helps you ask questions in another.', 15, N, 1));

  function pair(y, a, b) { return bx(40, y, 330, 76, '#fff', N, 12) + tx(205, y + 44, a, 16, '#333') + ar(376, y + 38, 424, y + 38) + bx(430, y, 330, 76, '#fff', O, 12) + tx(595, y + 44, b, 16, '#333'); }
  var p4 = svg(800, 520, 'Three examples of an observation on the left and the inference made from it on the right', '#fff8ef',
    tx(400, 46, 'Observation or inference?', 22, N, 1) +
    bx(40, 68, 330, 46, N, N, 12) + tx(205, 97, 'Observation: what I notice', 17, '#fff', 1) +
    bx(430, 68, 330, 46, O, O, 12) + tx(595, 97, 'Inference: what I work out', 17, '#fff', 1) +
    pair(130, 'The ground is wet this morning.', 'It may have rained at night.') +
    pair(226, 'The lamp does not glow.', 'The cell may have run out.') +
    pair(322, "The stick's shadow is very short.", 'It may be close to noon.') +
    tx(400, 448, 'An inference can be wrong. Check it with more observations.', 17, N, 1) +
    tx(400, 484, 'Observing uses senses and instruments. Inferring uses thinking.', 15, '#333'));

  function rays(y) { return ar(150, y - 24, 380, y - 24, O, 2) + ar(150, y + 24, 380, y + 24, O, 2); }
  var p5 = svg(800, 520, 'Two rows. Solar eclipse: the Moon is between the Sun and the Earth and its shadow falls on the Earth. Lunar eclipse: the Earth is between the Sun and the Moon and its shadow falls on the Moon', '#f4f7ff',
    tx(400, 46, 'Shadows in space: eclipses', 22, N, 1) +
    tx(400, 96, "Solar eclipse: the Moon's shadow falls on the Earth", 17, N, 1) +
    ci(90, 180, 50, Y, O) + tx(90, 186, 'Sun', 17, N, 1) + rays(180) +
    '<polygon points="430,168 430,192 612,180" fill="#1b2a5c" opacity="0.45"/>' +
    ci(430, 180, 12, '#c9ced8', N) + tx(430, 222, 'Moon', 16) + ci(640, 180, 30, K, N) + tx(640, 236, 'Earth', 16) +
    ln(30, 268, 770, 268, '#c9d3ea', 2) +
    tx(400, 304, "Lunar eclipse: the Earth's shadow falls on the Moon", 17, N, 1) +
    ci(90, 388, 50, Y, O) + tx(90, 394, 'Sun', 17, N, 1) + rays(388) +
    '<polygon points="430,358 430,418 724,396 724,380" fill="#1b2a5c" opacity="0.45"/>' +
    ci(430, 388, 30, K, N) + tx(430, 444, 'Earth', 16) + ci(640, 388, 10, '#c9ced8', N) + tx(640, 430, 'Moon', 16) +
    tx(400, 494, 'Light travels in straight lines, so the Earth and the Moon cast shadows. Not to scale.', 15, '#333'));

  /* ---------- lab helpers ---------- */
  function mix(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }

  var STEPS = [
    'Observe: a yellow haldi stain turns red when it is washed with soap.',
    'Ask: why did the colour change?',
    "Guess: maybe something in the soap changes haldi's colour.",
    'Test: put soap water on one haldi spot and plain water on another.',
    'Record: note the colour of each spot.',
    'Conclude: say what the test shows, then ask a new question.'
  ];

  var SORT = [
    ['The ice cube became water in ten minutes.', 0, 'You can see this happen and time it with a clock.'],
    ['The room must be warm.', 1, 'Nobody measured the temperature. It is worked out from the melting ice.'],
    ['The lamp in the circuit is not glowing.', 0, 'You notice this directly with your eyes.'],
    ['The cell has probably run out.', 1, 'This is one possible reason. A loose wire could also be the cause, so it needs a test.'],
    ["The stick's shadow is 20 cm long.", 0, 'It is measured with a scale, so it is an observation.'],
    ['It is close to noon, because the shadow is short.', 1, 'The time is worked out from the shadow. It was not read from a clock.'],
    ['The haldi stain turned red where the soap touched it.', 0, 'The colour change is seen directly.'],
    ["Soap has something in it that changes haldi's colour.", 1, 'This explains what was seen. It is an idea that can be tested.'],
    ["The plant's stem leans towards the window.", 0, 'You can see which way the stem leans.'],
    ['The plant leans that way because it needs sunlight.', 1, 'The reason is not seen. It is an explanation worked out from the leaning.'],
    ['Lemon juice tastes sour.', 0, 'Taste is one of the senses, so this is an observation.'],
    ['This mango is ripe, because its skin is yellow.', 1, 'Ripeness is guessed from the colour. Some mangoes stay green when ripe, so the guess can be wrong.']
  ];

  var KEYS = ['clips', 'paper', 'throw'];
  var OPTS = { clips: ['0 clips', '1 clip', '2 clips'], paper: ['thin paper', 'thick paper'], 'throw': ['gentle throw', 'hard throw'] };
  var NAMES = { clips: 'the number of paper clips', paper: 'the paper', 'throw': 'the strength of the throw' };

  window.SCI7 = {
    id: 'ch1',
    big: 'Science is not just a book of facts. It is a <b>way of thinking</b>: stay curious, ask questions, test your ideas with experiments, and be ready for new questions.',
    learn: [
      'Why science is called a process and not a list of facts.',
      'How scientists move from an observation to a question, a test and a conclusion.',
      'How to plan a fair test in which only one thing changes.',
      'How an observation is different from an inference.',
      'What you will explore this year: materials, electricity, changes, heat, water, life processes, time, light, and the Earth, Moon and Sun.',
      'Why asking a good question matters as much as finding an answer.'
    ],
    facts: [
      ['📚', '12', 'chapters in Curiosity, all linked to each other'],
      ['✈️', 'Paper plane', 'a simple toy that connects to real studies of flight'],
      ['🕛', 'Shortest', 'a stick’s shadow is shortest around midday'],
      ['🌍', '23.5°', 'tilt of the Earth’s axis']
    ],
    topics: [
      { id: 'way', icon: '🧠', name: 'Science is a way of thinking',
        idea: 'Science covers everything, small and large, near and far: tiny cells inside a leaf and the movement of the Sun and stars. It is a <b>process</b>. You wonder about something, ask a question, test it and learn, and that leads to new questions.',
        points: ['Science welcomes curiosity and is open to the unknown.', 'In Class 7 we ask deeper questions: How do things work? Why do events happen the way they do?', 'We look for <b>patterns</b> in nature and learn from them.', 'The dream of flying began with simple observations of bird wings and simple experiments.'],
        svg: t1,
        tryit: 'Fold a paper plane and throw it gently five times in a room. Each time, notice one thing about how it flies. Write one question that your observations make you ask.',
        ask: ['Your textbook says it is "not just a textbook with facts". What else is it?', 'It is an invitation to question, to do experiments and to explore. The facts matter, but the habit of asking and testing matters more.'] },
      { id: 'materials', icon: '🍋', name: 'Materials around us',
        idea: 'We use many materials every day without asking questions about them. Why are some fruits sour? What happens when a haldi stain on a school uniform is washed? With cells, lamps and wires we can find other properties of materials too.',
        points: ['Materials have <b>properties</b> such as taste, colour and whether they let electric current pass.', 'Only some materials make the lamp in a circuit glow.', 'Sorting materials by their properties leads us to <b>metals</b> and <b>non-metals</b>.', 'You will study these ideas in Chapters 2, 3 and 4.'],
        svg: t2,
        tryit: 'Collect ten small objects (spoon, eraser, coin, pencil, key, plastic scale and so on). Sort them into "shiny" and "not shiny". Then sort the same objects again by a different property, such as "hard" and "soft". Do the groups change?',
        ask: ['A lamp glows when a steel spoon is placed in a gap in the circuit, but not when a plastic scale is placed there. What does this tell you?', 'Steel lets electric current pass through it and plastic does not. So the lamp is a simple tester for this property of a material.'] },
      { id: 'changes', icon: '🧊', name: 'Changes around us',
        idea: 'Things around us keep changing. A torch battery runs out, ice melts into water, fruits ripen and rocks break into pebbles. Some changes <b>can be reversed</b> and others <b>cannot be reversed</b>.',
        points: ['Ice melts into water, and water can be frozen back into ice.', 'A ripe fruit cannot become raw again.', 'Some changes happen, or happen faster, when things are heated.', 'Chapter 5 looks closely at the kinds of changes.'],
        svg: t3,
        tryit: 'Leave one ice cube in a steel plate and one in a plastic cup on the table. Predict which will melt first, then watch. Put the water back in the freezer afterwards to reverse the change.',
        ask: ['A sheet of paper is folded into a plane. Another sheet is torn into bits. Which change can be reversed?', 'Folding can be reversed by unfolding the sheet. Tearing cannot be undone: the bits will not become one whole sheet again.'] },
      { id: 'heat', icon: '☀️', name: 'Heat and the journey of water',
        idea: 'Heat flows, whether an ice cube melts in a glass or a glacier melts on a mountain. With the heat from the Sun, water evaporates from the seas and falls as rain. Some rain water trickles down into the ground, perhaps far away.',
        points: ['Heating makes ice melt and makes water evaporate.', 'Water that evaporates from the sea can return as rain.', 'Some rain water seeps into the ground and flows there, hidden from us.', 'Chapter 7 explains how heat moves in nature.'],
        svg: t4,
        tryit: 'Wet two same-sized pieces of cloth. Spread one in the sunshine and one in the shade. Feel them every ten minutes. Which dries first, and why?',
        ask: ['After the monsoon rain stops, puddles on the playground slowly disappear. Where does the water go?', 'Some of it evaporates into the air because of heat, and some seeps down into the ground.'] },
      { id: 'life', icon: '🌱', name: 'Life processes',
        idea: 'It is not only materials that change. Our bodies change too, and quite quickly around the middle-school years. All animals need certain <b>life processes</b> to survive. Plants also need food to grow.',
        points: ['To grow, we have to eat and breathe.', 'Blood circulates the nutrients from food all over the body.', 'Plants need food as well. How do they get it? Do they breathe?', 'Chapters 6, 9 and 10 answer these questions.'],
        svg: t5,
        tryit: 'Sit quietly and count how many times you breathe in one minute. Then walk briskly for two minutes and count again. What changed?',
        ask: ['A plant does not walk to a kitchen or a shop. So does it need food at all?', 'Yes. Plants also need food to grow. How they get it is one of the questions you will explore in the chapter on life processes in plants.'] },
      { id: 'time', icon: '⏱️', name: 'Time, motion and light',
        idea: 'A wall clock or a wrist watch tells us the time. But how do we measure time, and how fast does something happen? Long before electric clocks, people watched the <b>shadows</b> of objects in the Sun and used their position to tell the time.',
        points: ['Measuring time lets us say how fast something moves.', 'A shadow changes its length and direction during the day.', 'Light helps us see, and today we can make light in many ways.', 'Asking questions about light has taught us a great deal about the universe.'],
        svg: t6,
        tryit: 'Stand a pencil upright in a lump of atta dough on a sunny windowsill. Mark the tip of its shadow on paper at three different times of the day. Never look at the Sun itself.',
        ask: ['Two friends run the same 100 m track. How can you tell who ran faster without watching the race?', 'Compare the time each one took. The runner who covered the same distance in less time was faster.'] },
      { id: 'space', icon: '🌍', name: 'Earth, Moon and Sun',
        idea: 'Light and shadows are not limited to things at home. Even the Earth and the Moon cast shadows, and this leads to <b>eclipses</b>. Day and night depend on receiving light from the Sun.',
        points: ['The Earth rotates around its axis.', 'The Moon goes around the Earth, and the Earth goes around the Sun.', 'The half of the Earth facing the Sun has day. The other half has night.', 'These movements affect life on our planet. Chapter 12 explores them.'],
        svg: t7,
        tryit: 'In a dim room, shine a torch on a ball. Notice that only half of the ball is lit. Turn the ball slowly and watch a marked spot move from the lit side to the dark side.',
        ask: ['The Sun is always shining. Then why is it dark where you live at night?', 'The Earth rotates. At night your part of the Earth has turned away from the Sun, so sunlight does not reach it.'] },
      { id: 'ask', icon: '❓', name: 'Think like a scientist',
        idea: 'Great scientists do not only answer questions. They ask very good ones. In the activity <b>Question the Answer</b>, you are given an answer and you invent the questions that could lead to it.',
        points: ['"To be a wise person, you must be a whys person."', 'One answer can fit many different questions.', 'Even an experiment that confirms what you expected can raise new questions.', 'Science is also about responsibility: it can help with environmental challenges and a more sustainable world.'],
        svg: t8,
        tryit: 'Play Question the Answer with your family. The answer is "Just add some milk." Who can think of the most surprising question that fits?',
        ask: ['The answer is "Just make it half". Can you give two very different questions for it?', 'Two examples: "How do we share this cake equally?" and "My essay is too long. What should I do?" Many other questions fit the same answer.'] }
    ],
    pics: [
      { title: 'How science works', svg: p1, cap: 'Six steps in a loop, shown with a paper plane that falls too soon.' },
      { title: 'A fair test', svg: p2, cap: 'Change one thing, keep the rest the same, and measure.' },
      { title: 'Observation or inference?', svg: p4, cap: 'What you notice, and what you work out from it.' },
      { title: "This year's journey", svg: p3, cap: 'Eight stops through the Class 7 book and the question each one asks.' },
      { title: 'Shadows in space', svg: p5, cap: 'How the Moon and the Earth cast shadows to cause eclipses.' }
    ],
    labs: [
      { id: 'fair', icon: '✈️', title: 'Fair test designer', desc: 'Set up two paper planes, predict, then fly them. This is a model: the distances are made up for the game, so test real planes too.',
        html: function () {
          function row(p) {
            var s = '<div class="oc-ctl"><label>Plane ' + p + '</label>';
            KEYS.forEach(function (k) { OPTS[k].forEach(function (name, v) { s += '<button type="button" class="s7-btn" data-p="' + p + '" data-k="' + k + '" data-v="' + v + '">' + name + '</button>'; }); s += '<span style="width:10px"></span>'; });
            return s + '</div>';
          }
          return '<div class="oc-note"><b>Question:</b> does one thing (clips on the nose, the paper, or the throw) change how far a paper plane flies? Choose a set-up for each plane.</div>' + row('A') + row('B') +
            '<div class="oc-ctl"><label>Predict: which plane will fly farther?</label><button type="button" class="s7-chipx" data-pred="A">Plane A</button><button type="button" class="s7-chipx" data-pred="B">Plane B</button><button type="button" class="s7-chipx" data-pred="S">About the same</button></div>' +
            '<div class="oc-ctl"><button type="button" class="s7-btn on" data-fly="1">Fly both planes</button><button type="button" class="s7-btn" data-reset="1">Reset</button></div>' +
            '<div data-stage="1" style="width:100%;max-width:560px"></div><div data-msg="1"></div><p class="oc-small">Tip: fly the same set-up twice. The distances are not exactly equal, which is why scientists repeat a test.</p>';
        },
        init: function (root) {
          var st, pred, busy = false, trials = 0;
          var stage = root.querySelector('[data-stage]'), msg = root.querySelector('[data-msg]');
          var raf = window.requestAnimationFrame || function (f) { return setTimeout(f, 16); };
          function fresh() { st = { A: { clips: 0, paper: 0, 'throw': 0 }, B: { clips: 1, paper: 0, 'throw': 0 } }; pred = null; trials = 0; }
          function dist(p) { return [4, 5.5, 3.5][p.clips] * [1, 0.85][p.paper] * [0.8, 1.2][p['throw']] + (Math.random() * 0.3 - 0.15); }
          function paint() {
            [].forEach.call(root.querySelectorAll('[data-k]'), function (b) { b.className = 's7-btn' + (st[b.getAttribute('data-p')][b.getAttribute('data-k')] === +b.getAttribute('data-v') ? ' on' : ''); });
            [].forEach.call(root.querySelectorAll('[data-pred]'), function (b) { b.className = 's7-chipx' + (b.getAttribute('data-pred') === pred ? ' sel' : ''); });
          }
          function draw(dA, dB, f) {
            var s = '', i, X0 = 50, SC = 66;
            function lane(y, name, d, c) {
              var x = X0 + (d || 0) * f * SC, h = d ? 34 * Math.sin(Math.PI * f) : 0, o = ln(X0, y, X0 + 7 * SC, y, '#8a5a2b', 2) + tx(20, y - 6, name, 15, N, 1);
              o += '<g transform="rotate(' + (d && f < 1 ? r1(20 * (f - 0.5)) : 0) + ' ' + r1(x) + ' ' + r1(y - 12 - h) + ')">' + plane(r1(x), r1(y - 12 - h), c) + '</g>';
              if (d && f >= 1) o += tx(Math.min(x + 34, 500), y - 26, d.toFixed(1) + ' m', 15, N, 1, 'start');
              return o;
            }
            for (i = 0; i <= 7; i++) s += ln(X0 + i * SC, 60, X0 + i * SC, 196, '#dbe3f5', 1) + tx(X0 + i * SC, 216, i + ' m', 12, '#555');
            stage.innerHTML = svg(560, 230, 'Two flight lanes showing how far plane A and plane B flew', '#f4f7ff', s + lane(100, 'A', dA, O) + lane(190, 'B', dB, K));
          }
          function result(dA, dB) {
            var diff = KEYS.filter(function (k) { return st.A[k] !== st.B[k]; }), gap = Math.abs(dA - dB), win = gap < 0.4 ? 'S' : dA > dB ? 'A' : 'B';
            var h = '<b>Trial ' + trials + ':</b> A flew ' + dA.toFixed(1) + ' m and B flew ' + dB.toFixed(1) + ' m. Your prediction was ' + (pred === win ? 'right' : 'not right this time') + '.<br>';
            if (diff.length === 1) msg.innerHTML = '<div class="oc-good">' + h + '<b>This is a fair test.</b> Only ' + NAMES[diff[0]] + ' was different, so ' + (win === 'S' ? 'you can say it made little difference in this model.' : 'the difference in distance is due to it.') + ' Repeat it to be sure.</div>';
            else if (!diff.length) msg.innerHTML = '<div class="oc-note">' + h + 'Both planes had the same set-up, so nothing was tested. The small difference is chance. Change one thing on plane B.</div>';
            else msg.innerHTML = '<div class="oc-alert">' + h + '<b>Not a fair test.</b> ' + diff.length + ' things were different (' + diff.map(function (k) { return NAMES[k]; }).join(', ') + '). You cannot tell which one caused the result. Make the planes differ in one thing only.</div>';
          }
          function fly() {
            if (busy) return;
            if (!pred) { msg.innerHTML = '<div class="oc-alert">First make a prediction: tap Plane A, Plane B or About the same.</div>'; return; }
            var dA = dist(st.A), dB = dist(st.B), t0 = null; busy = true; trials++; msg.innerHTML = '';
            function tick(now) {
              if (!document.body.contains(root)) return;
              now = now || Date.now(); if (t0 === null) t0 = now;
              var f = Math.min(1, (now - t0) / 900); draw(dA, dB, f);
              if (f < 1) raf(tick); else { busy = false; result(dA, dB); }
            }
            raf(tick);
          }
          root.addEventListener('click', function (e) {
            var b = e.target.closest ? e.target.closest('button') : null; if (!b || busy) return;
            if (b.hasAttribute('data-k')) { st[b.getAttribute('data-p')][b.getAttribute('data-k')] = +b.getAttribute('data-v'); paint(); draw(0, 0, 0); msg.innerHTML = ''; }
            else if (b.hasAttribute('data-pred')) { pred = b.getAttribute('data-pred'); paint(); }
            else if (b.hasAttribute('data-fly')) fly();
            else if (b.hasAttribute('data-reset')) { fresh(); paint(); draw(0, 0, 0); msg.innerHTML = ''; }
          });
          fresh(); paint(); draw(0, 0, 0);
        } },
      { id: 'order', icon: '🔢', title: 'Order the steps', desc: 'A haldi stain turned red in the wash. Tap the steps in the order a scientist would follow.',
        html: function () {
          return '<div class="oc-ctl"><label>Steps (mixed up): tap the one that comes next</label><div class="s7-drop" data-pool="1" style="width:100%"></div></div>' +
            '<div class="oc-ctl"><label>Your investigation</label><div data-out="1" style="width:100%"></div></div><div data-msg="1"></div>' +
            '<div class="oc-ctl"><button type="button" class="s7-btn" data-reset="1">Start again</button></div>';
        },
        init: function (root) {
          var pool = root.querySelector('[data-pool]'), out = root.querySelector('[data-out]'), msg = root.querySelector('[data-msg]'), order, next, slips;
          function start() { do { order = mix([0, 1, 2, 3, 4, 5]); } while (order[0] === 0); next = 0; slips = 0; msg.innerHTML = ''; show(-1); }
          function show(bad) {
            pool.innerHTML = order.filter(function (i) { return i >= next; }).map(function (i) { return '<button type="button" class="s7-chipx' + (i === bad ? ' no' : '') + '" data-i="' + i + '" style="border-radius:14px;text-align:left">' + STEPS[i] + '</button>'; }).join('') || '<span class="oc-small">All steps placed.</span>';
            var s = ''; for (var i = 0; i < next; i++) s += '<div class="s7-chipx ok" style="display:block;border-radius:14px;margin-bottom:6px;cursor:default"><b>' + (i + 1) + '.</b> ' + STEPS[i] + '</div>';
            out.innerHTML = s || '<span class="oc-small">Nothing here yet.</span>';
          }
          root.addEventListener('click', function (e) {
            var b = e.target.closest ? e.target.closest('button') : null; if (!b) return;
            if (b.hasAttribute('data-reset')) return start();
            if (!b.hasAttribute('data-i')) return;
            var i = +b.getAttribute('data-i');
            if (i === next) {
              next++; show(-1);
              msg.innerHTML = next === 6 ? '<div class="oc-good"><b>Well done.</b> You built the whole investigation with ' + (slips ? slips + ' wrong tap' + (slips > 1 ? 's' : '') : 'no wrong taps') + '. Notice that the last step leads to a new question, so the loop starts again.</div>' : '<div class="oc-good">Yes, that comes next.</div>';
            } else {
              slips++; show(i);
              msg.innerHTML = '<div class="oc-alert">Not yet. ' + (next === 0 ? 'An investigation starts with something you notice.' : next < 3 ? 'You need a question and a possible answer before you can test anything.' : 'Think: you test first, then write down what you see, then decide what it means.') + '</div>';
            }
          });
          start();
        } },
      { id: 'sort', icon: '👀', title: 'Observation or inference?', desc: 'Read each sentence. Is it something noticed directly, or something worked out?',
        html: function () { return '<div data-box="1"></div>'; },
        init: function (root) {
          var box = root.querySelector('[data-box]'), list, i, score, done;
          function start() { list = mix(SORT).slice(0, 8); i = 0; score = 0; done = false; show(''); }
          function show(fb) {
            if (i >= list.length) {
              box.innerHTML = '<div class="' + (score >= 6 ? 'oc-good' : 'oc-note') + '"><b>Score: ' + score + ' / ' + list.length + '.</b> ' + (score >= 6 ? 'You can tell what is seen from what is worked out.' : 'Remember: an observation uses your senses or an instrument. An inference is an explanation or a guess made from it.') + '</div><div class="oc-ctl"><button type="button" class="s7-btn on" data-again="1">Play again with new sentences</button></div>';
              return;
            }
            box.innerHTML = '<p class="oc-small">Sentence ' + (i + 1) + ' of ' + list.length + ' · score ' + score + '</p><div class="s7-drop" style="font-size:17px;padding:16px;display:block">' + list[i][0] + '</div>' +
              '<div class="oc-ctl" style="margin-top:12px"><button type="button" class="s7-btn" data-pick="0"' + (done ? ' disabled' : '') + '>👁️ Observation</button><button type="button" class="s7-btn" data-pick="1"' + (done ? ' disabled' : '') + '>💭 Inference</button></div>' + fb +
              (done ? '<div class="oc-ctl"><button type="button" class="s7-btn on" data-next="1">' + (i + 1 < list.length ? 'Next sentence' : 'See my score') + '</button></div>' : '');
          }
          root.addEventListener('click', function (e) {
            var b = e.target.closest ? e.target.closest('button') : null; if (!b) return;
            if (b.hasAttribute('data-again')) return start();
            if (b.hasAttribute('data-next')) { i++; done = false; return show(''); }
            if (b.hasAttribute('data-pick') && !done) {
              var ok = +b.getAttribute('data-pick') === list[i][1]; if (ok) score++; done = true;
              show('<div class="' + (ok ? 'oc-good' : 'oc-alert') + '"><b>' + (ok ? 'Correct. ' : 'Not quite. ') + 'It is an ' + (list[i][1] ? 'inference' : 'observation') + '.</b> ' + list[i][2] + '</div>');
            }
          });
          start();
        } },
      { id: 'shadow', icon: '🕛', title: 'Shadow clock', desc: 'Move the Sun across the sky and watch the shadow of a 1 m stick. A simple model: here the Sun passes right overhead at noon.',
        html: function () {
          return '<div class="oc-ctl"><label>Predict first: when is the shadow shortest?</label><button type="button" class="s7-chipx" data-g="8">8 in the morning</button><button type="button" class="s7-chipx" data-g="12">12 noon</button><button type="button" class="s7-chipx" data-g="16">4 in the afternoon</button></div><div data-fb="1"></div>' +
            '<div class="oc-ctl"><label>Time of day</label><input type="range" min="7" max="17" step="0.5" value="8" data-time="1" style="flex:1;min-width:200px" aria-label="Time of day"></div>' +
            '<div data-stage="1" style="width:100%;max-width:560px"></div><div class="oc-note" data-read="1"></div>' +
            '<p class="oc-small">In real life the midday Sun is usually not exactly overhead, so the shadow becomes short but does not vanish. Never look at the Sun.</p>';
        },
        init: function (root) {
          var stage = root.querySelector('[data-stage]'), read = root.querySelector('[data-read]'), fb = root.querySelector('[data-fb]'), sl = root.querySelector('[data-time]');
          function label(t) { var h = Math.floor(t), m = t - h ? '30' : '00', h12 = h > 12 ? h - 12 : h; return h12 + ':' + m + (t < 12 ? ' am' : t === 12 ? ' noon' : ' pm'); }
          function draw() {
            var t = +sl.value, th = (t - 6) / 12 * Math.PI, c = Math.cos(th), s = Math.sin(th);
            var sx = r1(280 - 170 * c), sy = r1(200 - 170 * s), tipx = r1(280 + 60 * c / s), len = Math.round(Math.abs(100 * c / s));
            var b = '<rect x="0" y="260" width="560" height="40" fill="#e9d8b8"/>' + ln(0, 260, 560, 260, '#8a5a2b', 3) +
              '<path d="M110 200A170 170 0 0 1 450 200" fill="none" stroke="#c9d3ea" stroke-width="2" stroke-dasharray="4 6"/>' +
              tx(24, 286, 'East', 13, N, 1, 'start') + tx(536, 286, 'West', 13, N, 1, 'end') +
              ln(sx, sy, tipx, 260, O, 2, '6 5') + ci(sx, sy, 16, Y, O) +
              (len > 1 ? ln(280, 260, tipx, 260, '#333', 8) : '') + ln(280, 260, 280, 200, N, 7) +
              tx(280, 286, 'stick 100 cm', 13, N, 1) + tx(20, 32, label(t), 18, N, 1, 'start');
            stage.innerHTML = svg(560, 300, 'A stick, the Sun and the shadow of the stick at ' + label(t), '#eaf4ff', b);
            read.innerHTML = '<b>' + label(t) + ':</b> ' + (len <= 1 ? 'the Sun is overhead and there is almost no shadow.' : 'the shadow is about <b>' + len + ' cm</b> long and points ' + (t < 12 ? 'west, away from the morning Sun.' : 'east, away from the afternoon Sun.'));
          }
          sl.addEventListener('input', draw);
          root.addEventListener('click', function (e) {
            var b = e.target.closest ? e.target.closest('[data-g]') : null; if (!b) return;
            var g = +b.getAttribute('data-g');
            [].forEach.call(root.querySelectorAll('[data-g]'), function (x) { x.className = 's7-chipx' + (x === b ? (g === 12 ? ' ok' : ' no') : ''); });
            fb.innerHTML = g === 12 ? '<div class="oc-good">Good prediction. Now test it: move the slider and read the shadow length at 8 am, noon and 4 pm.</div>' : '<div class="oc-alert">Test your prediction: move the slider to that time and then to noon. Compare the two shadow lengths.</div>';
          });
          draw();
        } }
    ],
    quiz: [
      { q: 'Which sentence describes science best?', o: ['A way of thinking that asks questions and tests ideas', 'A long list of facts to learn by heart', 'A subject only for people who work in laboratories', 'A set of answers that will never change'], a: 0, l: 1, why: 'Science is a process. It welcomes curiosity, asks questions and stays open to the unknown, so its ideas keep growing.' },
      { q: 'The page numbers of your book follow a butterfly and a paper plane. What is the message?', o: ['Insects and planes fly in the same way', 'Learning takes flight when curiosity leads the way', 'Paper planes fly better than butterflies', 'Only pilots need to study science'], a: 1, l: 1, why: 'The dream of flying began with simple observations and experiments. Curiosity about small things can lead to big discoveries.' },
      { q: 'Riya wants to find out if paper clips on the nose change how far a paper plane flies. What should she change between her two planes?', o: ['The paper and the number of clips', 'The thrower and the number of clips', 'Only the number of clips', 'Everything, to make it interesting'], a: 2, l: 2, why: 'In a fair test only one thing is changed. Then any difference in distance must be due to that one thing.' },
      { q: 'Arjun throws plane A (thin paper) hard and plane B (thick paper) gently. A flies farther, so he says thin paper is better. What is the mistake?', o: ['He should have used three planes', 'He threw the planes indoors', 'He measured the distance', 'Two things were different, so he cannot tell which one mattered'], a: 3, l: 3, why: 'Both the paper and the throw changed. The longer flight could be due to the hard throw and not the paper.' },
      { q: 'Which of these is an observation?', o: ['The cell must be used up', 'The lamp in the circuit is not glowing', 'Someone forgot to change the cell', 'The wire is probably broken inside'], a: 1, l: 2, why: 'You can see directly that the lamp is not glowing. The other three are possible explanations that still need testing.' },
      { q: '"The ground is wet, so it must have rained at night." The second part of this sentence is', o: ['an inference', 'an observation', 'a measurement', 'an experiment'], a: 0, l: 2, why: 'Nobody saw the rain. It is worked out from the wet ground, and it could be wrong: a water tanker may have leaked.' },
      { q: 'Which of these changes can be reversed?', o: ['A mango ripening', 'A torch battery running out', 'Ice melting into water', 'A rock breaking into pebbles'], a: 2, l: 1, why: 'Water can be frozen back into ice. A ripe mango cannot turn raw, a used-up torch battery cannot be used again, and pebbles do not join back into a rock.' },
      { q: 'A ripe banana is kept in the fridge for a day. Will it become raw and green again?', o: ['Yes, cooling reverses every change', 'Yes, if it is kept for a week', 'Only if it is peeled first', 'No, ripening cannot be reversed'], a: 3, l: 2, why: 'Ripening is a change that cannot be reversed. Cooling may slow further ripening, but it does not undo it.' },
      { q: 'A lamp in a circuit glows when a steel spoon fills the gap, but not with a wooden pencil body. What does this show?', o: ['Wood is heavier than steel', 'Steel lets electric current pass and wood does not', 'The lamp works only near a kitchen', 'The cell is stronger with a spoon'], a: 1, l: 2, why: 'The lamp glows only when the path is complete. Steel, a metal, lets current pass, so the lamp is a test for this property.' },
      { q: 'Sorting materials by their properties leads us into the world of', o: ['metals and non-metals', 'days and nights', 'plants and animals', 'clocks and watches'], a: 0, l: 1, why: 'Properties such as letting current pass help us group materials. One important grouping is metals and non-metals.' },
      { q: 'What makes water evaporate from the seas?', o: ['The pull of the Moon', 'The salt in the water', 'Heat from the Sun', 'Waves hitting the shore'], a: 2, l: 1, why: 'The heat from the Sun turns water into vapour. Later this water can fall as rain.' },
      { q: 'After rain, some water seems to vanish from a field without flowing away. The chapter says it may', o: ['turn into soil', 'change into air for ever', 'be used up completely by the Sun', 'trickle down into the ground'], a: 3, l: 1, why: 'Rain water can seep underground and flow there, hidden from our eyes. Some also evaporates, but it is not destroyed.' },
      { q: 'Which life process carries nutrients from food to all parts of the body?', o: ['Breathing', 'Circulation of blood', 'Sleeping', 'Blinking'], a: 1, l: 1, why: 'Blood circulates through the body and carries the nutrients from food to every part.' },
      { q: 'Which statement about plants is correct?', o: ['Plants also need food to grow', 'Plants do not need food because they do not move', 'Plants grow only when it rains', 'Plants are not living things'], a: 0, l: 1, why: 'Plants are living and need food to grow. How they get their food is a question for a later chapter.' },
      { q: 'How did early humans tell the time before clocks were made?', o: ['By counting their steps', 'By listening to birds only', 'By the position of shadows in the Sun', 'By the colour of the soil'], a: 2, l: 1, why: 'As the Sun moves across the sky, the shadow of an object changes position. That change was used to tell the time.' },
      { q: 'A pole in the playground has a long shadow at 8 in the morning. Around midday its shadow will be', o: ['longer than in the morning', 'exactly the same length', 'missing because shadows form only in the morning', 'much shorter than in the morning'], a: 3, l: 2, why: 'Around midday the Sun is high in the sky, so the shadow is at its shortest. Low Sun in the morning and evening gives long shadows.' },
      { q: 'Eclipses happen because', o: ['the Sun switches off for a while', 'the Earth and the Moon can cast shadows', 'clouds cover the whole sky', 'the stars come closer to the Earth'], a: 1, l: 1, why: 'The Earth and the Moon block sunlight and cast shadows. When one falls on the other, we see an eclipse.' },
      { q: 'We have day and night because', o: ['the Earth rotates around its axis', 'the Sun moves around the Earth each day', 'the Moon covers the Sun every evening', 'the Sun becomes dim at night'], a: 0, l: 1, why: 'As the Earth rotates, each place turns towards the Sun (day) and then away from it (night).' },
      { q: 'In "Question the Answer", the answer is "Just add some milk." Which question fits it?', o: ['How many days are there in a week?', 'Why is the sky dark at night?', 'My tea is too strong. What should I do?', 'Which is the longest river in India?'], a: 2, l: 2, why: 'Adding milk makes strong tea lighter. Many other questions could fit too, which is the fun of the activity.' },
      { q: 'Your experiment gave exactly the result you expected. What would a scientist do next?', o: ['Stop, because nothing is left to learn', 'Hide the result from others', 'Change the result a little', 'Ask further questions and perhaps do more experiments'], a: 3, l: 2, why: 'Even experiments that confirm what we think can lead to new questions. Science is an ongoing process.' },
      { q: 'Why should a test be repeated a few times?', o: ['To use up more paper', 'To check that the result was not just chance', 'To make the test unfair', 'Because the first result is always wrong'], a: 1, l: 2, why: 'One trial can be affected by a small slip or a puff of wind. If the result repeats, you can trust it more.' },
      { q: 'The chapters cover physics, chemistry, biology and earth science. How are these fields related?', o: ['They are interconnected: ideas in one inspire questions in another', 'They have nothing to do with each other', 'Only biology is about the real world', 'Each must be finished before the next can begin'], a: 0, l: 1, why: 'For example, studying light and shadows helps us understand eclipses, which belong to the study of the Earth and space.' },
      { q: 'Meera wets two same-sized cloths. She spreads one in the sunshine and one in the shade. Which dries first, and why?', o: ['The one in the shade, because shade pulls water out of cloth', 'Both dry at exactly the same moment, because they are the same size', 'The one in the sunshine, because heat makes water evaporate faster', 'Neither dries, because cloth cannot lose water'], a: 2, l: 2, why: 'Heat makes water evaporate. The cloth in the sunshine gets more heat, so its water evaporates sooner.' },
      { q: 'Asha and Bina run the same 100 m track. Asha takes 18 seconds and Bina takes 20 seconds. Who was faster?', o: ['Bina, because 20 is more than 18', 'Asha, because she covered the same distance in less time', 'Both were equally fast, because the distance was the same', 'It cannot be told without watching the race'], a: 1, l: 2, why: 'For the same distance, the runner who takes less time is faster. 18 seconds is less than 20 seconds.' },
      { q: 'Plane A (no clip) flew 4.1 m, 3.9 m and 4.0 m. Plane B (one clip on the nose) flew 5.4 m, 5.6 m and 5.5 m. Everything else was kept the same. What is the best conclusion?', o: ['The clip made no difference, because the three distances of each plane are not exactly equal', 'Plane B flew farther only by chance', 'Adding more and more clips will always make a plane fly farther', 'In this test, one clip on the nose made the plane fly farther'], a: 3, l: 3, why: 'Only the clip was different and B flew farther in all three trials, so the clip is the cause. The test says nothing about two or more clips.' },
      { q: 'The lamp in a circuit does not glow. Sana says, "The cell has run out." What is the best way to check her inference?', o: ['Replace only the cell with a new one and keep everything else the same', 'Change the cell, the lamp and the wires all together', 'Ask her friends to vote on the reason', 'Wait a day and take it that she was right'], a: 0, l: 3, why: 'An inference must be tested. If only the cell is changed and the lamp glows, the cell was the cause. Changing many things at once would not tell her which one mattered.' },
      { q: 'Which pair has an observation first and an inference made from it second?', o: ['It may be close to noon. / The shadow of the stick is short.', 'The plant must need sunlight. / It probably needs more water too.', 'The stem of the plant leans towards the window. / The plant leans that way because it needs light.', 'The ice cube melted in ten minutes. / The shadow of the stick is 20 cm long.'], a: 2, l: 3, why: 'The leaning stem is seen directly, and the reason for it is worked out. The other pairs are in the wrong order, two inferences, or two observations.' },
      { q: 'Ravi measures the shadow of a stick three times on one sunny day. In the order he measured them, the lengths are 60 cm, 15 cm and 45 cm. Which measurement was most likely made closest to midday?', o: ['The first one, 60 cm', 'The second one, 15 cm', 'The third one, 45 cm', 'It cannot be told from shadow lengths'], a: 1, l: 3, why: 'A shadow is shortest around midday, when the Sun is highest. The shortest length here is 15 cm.' },
      { q: 'In a lunar eclipse the shadow of the Earth falls on the Moon. Light travels in straight lines. So how must the three bodies be lined up?', o: ['The Moon between the Sun and the Earth', 'The Sun between the Earth and the Moon', 'The Earth between the Sun and the Moon', 'The Earth and the Moon side by side, at the same distance from the Sun'], a: 2, l: 3, why: 'A shadow forms behind an object, on the side away from the light. For the shadow of the Earth to reach the Moon, the Earth must be in the middle.' },
      { q: 'It is noon in India. For a place on the exactly opposite side of the Earth, which statement must be true?', o: ['It is night there, because that side is turned away from the Sun', 'It is also noon there, because the Sun shines all the time', 'It is night there, because the Sun has stopped shining for a while', 'It is day there, because the Moon lights up that side'], a: 0, l: 3, why: 'Only the half of the Earth facing the Sun has day. The opposite side faces away from the Sun, so it has night. The Sun itself never stops shining.' },
      { q: 'Dev says: "Folding paper into a plane and tearing paper into bits are the same kind of change, because in both the paper only changes shape." What is wrong with this?', o: ['Tearing can be reversed but folding cannot', 'Neither change can ever be reversed', 'Both changes happen only when the paper is heated', 'Folding can be undone by unfolding, but torn bits cannot become one whole sheet again'], a: 3, l: 3, why: 'Folding is a change that can be reversed. Tearing cannot be reversed, so the two are different kinds of change.' },
      { q: 'Rain falls on a hill far from the sea. Which chain of events best explains how sea water could reach that hill?', o: ['Sea water flows uphill along rivers to the hill', 'The heat of the Sun evaporates sea water, clouds form, and the water falls as rain', 'Sea water seeps underground and shoots up from the hill as rain', 'Waves throw liquid sea water high enough to land on the hill'], a: 1, l: 3, why: 'With heat from the Sun, water evaporates from the seas and later falls as rain, sometimes far away.' },
      { q: 'Tara thinks plants need light to stay healthy. She keeps plant A near a sunny window and waters it daily. She keeps plant B in a dark cupboard and does not water it. Which one change would make her test fair?', o: ['Move plant A into the dark cupboard too, and stop watering it', 'Use a much bigger pot for plant B', 'Water plant B daily, just like plant A', 'Move plant B to the sunny window and still give it no water'], a: 2, l: 3, why: 'A fair test changes one thing only. If both plants get the same water, light is the only difference between them.' }
    ],
    cards: [
      ['What is science?', 'A process: a way of thinking that is curious, asks questions and tests ideas.'],
      ['Three deeper questions for Class 7', 'How do things work? Why do events happen the way they do? What can we learn from patterns in nature?'],
      ['Observation', 'Something you notice directly with your senses or measure with an instrument.'],
      ['Inference', 'An explanation or conclusion worked out from observations. It can be wrong.'],
      ['Fair test', 'A test in which only one thing is changed and everything else is kept the same.'],
      ['A change that can be reversed', 'Ice melting into water: the water can be frozen again.'],
      ['A change that cannot be reversed', 'A fruit ripening, or a torch battery running out.'],
      ['How did early humans tell the time?', 'By watching the position of shadows made by the Sun.'],
      ['What causes eclipses?', 'The Earth and the Moon cast shadows on each other.'],
      ['Why do we have day and night?', 'The Earth rotates around its axis, so each place faces the Sun and then turns away.'],
      ['"To be a wise person..."', '"...you must be a whys person." Keep asking why.'],
      ['Question the Answer', 'An activity: you are given an answer and you make up interesting questions that lead to it.']
    ],
    words: [
      ['Curiosity', 'The wish to know more and to find things out. Also the name of your science textbook.'],
      ['Eclipse', 'An event in which the shadow of the Moon falls on the Earth, or the shadow of the Earth falls on the Moon.'],
      ['Experiment', 'A planned test done to answer a question.'],
      ['Fair test', 'A test where only one thing is changed, so you know what caused the result.'],
      ['Inference', 'What you work out from your observations.'],
      ['Life processes', 'Things living beings must do to stay alive and grow, such as taking in food and breathing.'],
      ['Material', 'What an object is made of, such as steel, wood or plastic.'],
      ['Non-reversible change', 'A change that cannot be undone, such as a fruit ripening.'],
      ['Observation', 'What you notice with your senses or measure with an instrument.'],
      ['Pattern', 'Something that repeats in a regular way, such as day following night.'],
      ['Prediction', 'What you think will happen, said before you test it.'],
      ['Property', 'A feature of a material, such as its taste, colour or whether it lets current pass.'],
      ['Reversible change', 'A change that can be undone, such as ice melting and water freezing again.'],
      ['Revolution', 'The movement of one body around another, such as the Earth around the Sun.'],
      ['Rotation', 'The spinning of a body around its own axis, such as the Earth turning once a day.'],
      ['Sustainable', 'Done in a way that does not harm nature, so it can continue for a long time.']
    ],
    mistakes: [
      'Science is a list of facts to memorise → science is a process of asking questions, testing ideas and learning from the results.',
      'An inference is the same as an observation → an observation is what you notice; an inference is what you work out from it, and it may be wrong.',
      'Changing many things at once makes a better experiment → change only one thing at a time, or you cannot tell what caused the result.',
      'If the experiment matched my guess, the work is over → a result that fits your guess can still raise new questions and needs repeating.',
      'Physics, chemistry and biology are separate subjects with no links → they are interconnected, and an idea in one often helps in another.',
      'Night comes because the Sun stops shining → the Sun shines all the time; your part of the Earth has rotated away from it.'
    ]
  };
})();
