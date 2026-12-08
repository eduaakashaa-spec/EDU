/* Science Studio Class 7, Chapter 2: Exploring Substances: Acidic, Basic, and Neutral. Data for science7_core.js. */
(function () {
  var NAVY = '#0E3A8A', OR = '#FF6B0A', GRN = '#1F8B5C', RED = '#C23A3A', YEL = '#F7C948';
  var LB = '#3F6FD8', LR = '#E0566B', ROSE = '#E79AB0', ROSEA = '#D9264F', ROSEB = '#3DA35D', TUR = '#F2B90F', TURB = '#B5341F', CLOTH = '#F3E9D2';
  var BG1 = '#f4f7ff', BG2 = '#fff8ef';
  function S(w, h, label, bg, body) { return '<svg viewBox="0 0 ' + w + ' ' + h + '" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="' + label + '" font-family="Plus Jakarta Sans, Arial, sans-serif"><rect width="' + w + '" height="' + h + '" rx="16" fill="' + bg + '"/>' + body + '</svg>'; }
  function T(x, y, s, z, c, b, a) { return '<text x="' + x + '" y="' + y + '" font-size="' + (z || 12) + '" fill="' + (c || NAVY) + '" text-anchor="' + (a || 'middle') + '"' + (b ? ' font-weight="700"' : '') + '>' + s + '</text>'; }
  function R(x, y, w, h, f, rx, st) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (rx || 0) + '" fill="' + f + '"' + (st ? ' stroke="' + st + '" stroke-width="2"' : '') + '/>'; }
  function C(x, y, r, f, st) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + f + '"' + (st ? ' stroke="' + st + '" stroke-width="2"' : '') + '/>'; }
  function AR(x1, y1, x2, y2, c) {
    c = c || OR; var a = Math.atan2(y2 - y1, x2 - x1), s = 10;
    function p(d) { return (x2 - s * Math.cos(a) + d * s * 0.55 * Math.sin(a)).toFixed(1) + ',' + (y2 - s * Math.sin(a) - d * s * 0.55 * Math.cos(a)).toFixed(1); }
    return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + (x2 - 6 * Math.cos(a)).toFixed(1) + '" y2="' + (y2 - 6 * Math.sin(a)).toFixed(1) + '" stroke="' + c + '" stroke-width="3"/><polygon points="' + x2 + ',' + y2 + ' ' + p(1) + ' ' + p(-1) + '" fill="' + c + '"/>';
  }
  function TUBE(cx, top, h, w, col, level) {
    var r = w / 2, x = cx - r, bot = top + h, ly = top + (h - r) * (1 - level);
    return '<path d="M' + x + ',' + ly + ' L' + x + ',' + (bot - r) + ' A' + r + ',' + r + ' 0 0 0 ' + (x + w) + ',' + (bot - r) + ' L' + (x + w) + ',' + ly + ' Z" fill="' + col + '"/>' +
      '<path d="M' + x + ',' + top + ' L' + x + ',' + (bot - r) + ' A' + r + ',' + r + ' 0 0 0 ' + (x + w) + ',' + (bot - r) + ' L' + (x + w) + ',' + top + '" fill="none" stroke="' + NAVY + '" stroke-width="2.5"/>' +
      '<line x1="' + (x - 5) + '" y1="' + top + '" x2="' + (x + w + 5) + '" y2="' + top + '" stroke="' + NAVY + '" stroke-width="2.5" stroke-linecap="round"/>';
  }
  function WAVE(x, y, c) { return '<path d="M' + x + ',' + y + ' q7,-6 0,-12 q-7,-6 0,-12" fill="none" stroke="' + (c || OR) + '" stroke-width="2.5" stroke-linecap="round"/>'; }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }

  /* ---------- topic pictures (360 x 260) ---------- */
  function litmusCol(cx, name, spotB, spotR, res, nat, natCol) {
    return T(cx, 58, name, 12, NAVY, 1) + R(cx - 34, 70, 26, 90, LB, 4, NAVY) + R(cx + 8, 70, 26, 90, LR, 4, NAVY) +
      C(cx - 21, 115, 9, spotB) + C(cx + 21, 115, 9, spotR) + T(cx, 180, res, 12) + T(cx, 198, nat, 13, natCol, 1);
  }
  var svgLitmus = S(360, 260, 'Blue and red litmus strips tested with lemon juice, soap solution and sugar solution', BG1,
    T(180, 30, 'The litmus test', 15, NAVY, 1) +
    litmusCol(70, 'Lemon juice', LR, '#C9405A', 'Blue turns red', 'Acidic', RED) +
    litmusCol(180, 'Soap solution', '#2F58B8', LB, 'Red turns blue', 'Basic', LB) +
    litmusCol(290, 'Sugar solution', '#2F58B8', '#C9405A', 'No change', 'Neutral', GRN) +
    T(180, 236, 'Left strip: blue litmus. Right strip: red litmus.', 12, '#44506b'));

  function natCard(x, head, col, l1, l2, l3, e1, e2, icon) {
    return R(x, 44, 104, 200, '#fff', 12, col) + T(x + 52, 66, head, 14, col, 1) + icon +
      T(x + 52, 136, l1, 12) + T(x + 52, 154, l2, 12) + T(x + 52, 170, l3, 12) +
      R(x + 6, 184, 92, 50, BG1, 8) + T(x + 52, 204, e1, 12, '#44506b') + T(x + 52, 222, e2, 12, '#44506b');
  }
  var svgNature = S(360, 260, 'Three cards comparing acidic, basic and neutral substances', BG2,
    T(180, 28, 'Three kinds of substances', 15, NAVY, 1) +
    natCard(12, 'Acidic', RED, 'Tastes sour', 'Blue litmus', 'turns red', 'lemon, amla,', 'vinegar',
      '<ellipse cx="64" cy="96" rx="24" ry="16" fill="' + YEL + '" stroke="' + NAVY + '" stroke-width="2"/><path d="M40,96 l-6,-3 M88,96 l6,3" stroke="' + NAVY + '" stroke-width="2"/>') +
    natCard(128, 'Basic', LB, 'Feels slippery', 'Red litmus', 'turns blue', 'soap, baking', 'soda, chuna',
      R(154, 94, 52, 24, '#BFE3F7', 8, NAVY) + C(162, 88, 4, '#fff', LB) + C(174, 85, 6, '#fff', LB) + C(189, 88, 4, '#fff', LB)) +
    natCard(244, 'Neutral', GRN, 'Neither one', 'Litmus stays', 'the same', 'tap water,', 'sugar, salt',
      '<path d="M276,78 L282,116 L310,116 L316,78" fill="none" stroke="' + NAVY + '" stroke-width="2.5"/><path d="M279,92 L282,115 L310,115 L313,92 Z" fill="#CFE8FA"/>'));

  var svgRose = S(360, 260, 'Red rose extract alone, with lemon juice and with soap solution', BG1,
    T(180, 28, 'Red rose extract as an indicator', 15, NAVY, 1) +
    T(70, 58, 'Rose extract', 12, NAVY, 1) + T(180, 58, '+ lemon juice', 12, NAVY, 1) + T(290, 58, '+ soap solution', 12, NAVY, 1) +
    TUBE(70, 70, 110, 36, ROSE, 0.6) + TUBE(180, 70, 110, 36, ROSEA, 0.75) + TUBE(290, 70, 110, 36, ROSEB, 0.75) +
    T(70, 202, 'Its own colour', 12) + T(180, 202, 'Red: acidic', 13, RED, 1) + T(290, 202, 'Green: basic', 13, GRN, 1) +
    T(180, 240, 'Neutral liquids leave its colour unchanged.', 12, '#44506b'));

  function turCol(cx, name, spot, res, nat, col) {
    return T(cx, 78, name, 12, NAVY, 1) + R(cx - 45, 90, 90, 34, TUR, 5, NAVY) + C(cx, 107, 11, spot) + T(cx, 146, res, 13, col, 1) + T(cx, 163, nat, 12, '#44506b');
  }
  var svgTur = S(360, 260, 'Turmeric paper tested with lemon juice, sugar solution and soap solution', BG2,
    T(180, 30, 'Turmeric paper', 15, NAVY, 1) +
    turCol(65, 'Lemon juice', '#E0A800', 'Stays yellow', '(acidic)', NAVY) +
    turCol(180, 'Sugar solution', '#E0A800', 'Stays yellow', '(neutral)', NAVY) +
    turCol(295, 'Soap solution', TURB, 'Turns red', '(basic)', RED) +
    R(20, 182, 320, 60, '#fff', 12, OR) + T(180, 207, 'Turmeric paper spots bases only.', 13, NAVY, 1) + T(180, 228, 'It cannot tell acidic from neutral.', 12, '#44506b'));

  var svgSmell = S(360, 260, 'Onion-scented cloth strips keep their smell with tamarind water and lose it with baking soda solution', BG1,
    T(180, 28, 'Olfactory indicator: onion strips', 15, NAVY, 1) +
    R(20, 60, 98, 12, NAVY, 4) + R(24, 72, 90, 108, '#fff', 10, NAVY) +
    C(48, 162, 9, '#C9A2D6', NAVY) + C(70, 166, 8, '#C9A2D6', NAVY) + C(92, 161, 9, '#C9A2D6', NAVY) +
    R(42, 96, 14, 50, CLOTH, 3, NAVY) + R(64, 100, 14, 50, CLOTH, 3, NAVY) + R(86, 94, 14, 50, CLOTH, 3, NAVY) +
    T(69, 200, 'Cloth strips kept', 12) + T(69, 216, 'with chopped onion', 12) +
    AR(120, 108, 170, 88) + AR(120, 140, 170, 172) +
    R(176, 74, 70, 24, CLOTH, 4, NAVY) + WAVE(192, 68) + WAVE(211, 68) + WAVE(230, 68) +
    T(254, 82, '+ tamarind', 12, NAVY, 0, 'start') + T(254, 97, 'water (acid)', 12, NAVY, 0, 'start') + T(254, 115, 'Smell stays', 13, GRN, 1, 'start') +
    R(176, 164, 70, 24, CLOTH, 4, NAVY) +
    T(254, 166, '+ baking soda', 12, NAVY, 0, 'start') + T(254, 181, 'solution (base)', 12, NAVY, 0, 'start') + T(254, 199, 'Smell fades', 13, RED, 1, 'start') +
    T(180, 244, 'Here the nose, not the eye, is the detector.', 12, '#44506b'));

  var svgNeut = S(360, 260, 'Lemon juice with blue litmus is red and turns blue after enough lime water is added', BG2,
    T(180, 26, 'Neutralisation', 15, NAVY, 1) +
    T(90, 50, 'Lemon juice +', 12, NAVY, 1) + T(90, 65, 'blue litmus', 12, NAVY, 1) + T(270, 50, 'After enough', 12, NAVY, 1) + T(270, 65, 'lime water', 12, NAVY, 1) +
    TUBE(90, 78, 110, 40, LR, 0.45) + TUBE(270, 78, 110, 40, LB, 0.8) +
    AR(125, 133, 235, 133) + T(180, 122, '+ lime water', 12, OR, 1) + T(180, 152, 'drop by drop', 12, OR) +
    T(90, 208, 'Red: acidic', 13, RED, 1) + T(270, 208, 'Blue: not acidic now', 13, LB, 1) +
    T(180, 242, 'Acid + Base → Salt + Water + Heat', 14, NAVY, 1));

  function lifeRow(y, a1, a2, b1, b2) {
    return R(14, y, 150, 52, '#FDE3E6', 10, RED) + T(89, y + 22, a1, 12, NAVY, 1) + T(89, y + 40, a2, 12, '#44506b') +
      AR(166, y + 26, 194, y + 26) + R(196, y, 150, 52, '#DCE8FB', 10, LB) + T(271, y + 22, b1, 12, NAVY, 1) + T(271, y + 40, b2, 12, '#44506b');
  }
  var svgLife = S(360, 260, 'Three everyday problems caused by acids and the basic substance that treats each', BG1,
    T(180, 28, 'Neutralisation at work', 15, NAVY, 1) +
    lifeRow(46, 'Red ant bite', 'formic acid in skin', 'Moist baking soda', 'a base') +
    lifeRow(112, 'Acidic soil', 'too much fertiliser', 'Lime (chuna)', 'a base') +
    lifeRow(178, 'Acidic factory waste', 'harms fish in a lake', 'Add a base first', 'before release') +
    T(180, 250, 'Acid problem → basic remedy', 12, OR, 1));

  /* ---------- infographics (800 x 520) ---------- */
  function chartRow(i, name, cells) {
    var y = 120 + 70 * i, xs = [280, 450, 620];
    return T(30, y + 33, name, 17, NAVY, 1, 'start') + cells.map(function (c, k) { return R(xs[k], y, 150, 52, c[0], 12, NAVY) + T(xs[k] + 75, y + 32, c[1], 16, c[2] || '#fff', 1); }).join('');
  }
  var pic1 = S(800, 520, 'Chart of the colours five indicators show in acidic, neutral and basic liquids', BG1,
    T(400, 44, 'Indicator colour chart', 24, NAVY, 1) +
    T(30, 100, 'Indicator', 18, OR, 1, 'start') + T(355, 100, 'Acidic', 18, RED, 1) + T(525, 100, 'Neutral', 18, GRN, 1) + T(695, 100, 'Basic', 18, LB, 1) +
    chartRow(0, 'Blue litmus paper', [[LR, 'turns red'], [LB, 'stays blue'], [LB, 'stays blue']]) +
    chartRow(1, 'Red litmus paper', [[LR, 'stays red'], [LR, 'stays red'], [LB, 'turns blue']]) +
    chartRow(2, 'Red rose extract', [[ROSEA, 'red'], [ROSE, 'no change', NAVY], [ROSEB, 'green']]) +
    chartRow(3, 'Turmeric paper', [[TUR, 'stays yellow', NAVY], [TUR, 'stays yellow', NAVY], [TURB, 'turns red']]) +
    chartRow(4, 'Onion strip (smell)', [[CLOTH, 'smell stays', NAVY], [CLOTH, 'smell stays', NAVY], ['#fff', 'smell fades', RED]]) +
    T(400, 500, 'An indicator behaves differently in acidic and basic liquids.', 16, '#44506b'));

  function groupPanel(x, head, sub, col, tint, items) {
    return R(x, 70, 240, 400, '#fff', 16, col) + T(x + 120, 102, head, 19, col, 1) + T(x + 120, 128, sub, 15, '#44506b') +
      items.map(function (n, i) { return R(x + 14, 150 + 62 * i, 212, 44, tint, 22) + T(x + 120, 178 + 62 * i, n, 15, NAVY, 1); }).join('');
  }
  var pic2 = S(800, 520, 'Eleven household samples sorted into acidic, basic and neutral groups using litmus', BG2,
    T(400, 44, 'Eleven samples, three groups', 24, NAVY, 1) +
    groupPanel(20, 'Group A: Acidic', 'blue litmus turns red', RED, '#FDE3E6', ['Lemon juice', 'Amla juice', 'Tamarind water', 'Vinegar']) +
    groupPanel(280, 'Group B: Basic', 'red litmus turns blue', LB, '#DCE8FB', ['Soap solution', 'Baking soda solution', 'Lime water', 'Washing powder solution']) +
    groupPanel(540, 'Group C: Neutral', 'neither litmus changes', GRN, '#E3F4EA', ['Tap water', 'Sugar solution', 'Salt solution']) +
    T(400, 502, 'Neutral means neither acidic nor basic.', 16, '#44506b'));

  function stepBox(i, lines, art) {
    var x = 20 + 154 * i, cx = x + 70;
    return R(x, 64, 140, 336, '#fff', 14, NAVY) + C(cx, 92, 16, OR) + T(cx, 98, String(i + 1), 17, '#fff', 1) + art(cx) +
      lines.map(function (l, k) { return T(cx, 326 + 22 * k, l, 15); }).join('') + (i < 4 ? AR(x + 142, 230, x + 153, 230) : '');
  }
  var pic3 = S(800, 520, 'Five steps to make a red rose indicator and the colours it gives with lemon juice and soap solution', BG1,
    T(400, 42, 'Making a red rose indicator', 24, NAVY, 1) +
    stepBox(0, ['Collect fallen', 'rose petals', 'and wash them'], function (cx) {
      return '<ellipse cx="' + (cx - 24) + '" cy="200" rx="19" ry="11" fill="' + ROSEA + '" transform="rotate(-25 ' + (cx - 24) + ' 200)"/><ellipse cx="' + (cx + 8) + '" cy="176" rx="19" ry="11" fill="#E0566B" transform="rotate(20 ' + (cx + 8) + ' 176)"/><ellipse cx="' + (cx + 24) + '" cy="218" rx="19" ry="11" fill="' + ROSEA + '" transform="rotate(-10 ' + (cx + 24) + ' 218)"/><ellipse cx="' + (cx - 6) + '" cy="240" rx="19" ry="11" fill="#E0566B" transform="rotate(35 ' + (cx - 6) + ' 240)"/>';
    }) +
    stepBox(1, ['Crush them', 'with mortar', 'and pestle'], function (cx) {
      return '<path d="M' + (cx - 44) + ',190 Q' + cx + ',290 ' + (cx + 44) + ',190 Z" fill="#B9C2D3" stroke="' + NAVY + '" stroke-width="2.5"/>' + C(cx - 10, 210, 6, ROSEA) + C(cx + 6, 218, 6, '#E0566B') + C(cx - 2, 204, 5, ROSEA) +
        '<line x1="' + (cx + 8) + '" y1="206" x2="' + (cx + 40) + '" y2="146" stroke="' + NAVY + '" stroke-width="10" stroke-linecap="round"/>';
    }) +
    stepBox(2, ['Cover with', 'hot water', '(adult helps)'], function (cx) {
      return '<path d="M' + (cx - 28) + ',185 L' + (cx - 24) + ',270 L' + (cx + 24) + ',270 L' + (cx + 28) + ',185 Z" fill="' + ROSE + '"/><path d="M' + (cx - 30) + ',160 L' + (cx - 24) + ',270 L' + (cx + 24) + ',270 L' + (cx + 30) + ',160" fill="none" stroke="' + NAVY + '" stroke-width="2.5"/>' + WAVE(cx - 14, 152, '#9aa5b8') + WAVE(cx + 2, 152, '#9aa5b8') + WAVE(cx + 18, 152, '#9aa5b8');
    }) +
    stepBox(3, ['Wait 5 to 10', 'minutes, then', 'filter'], function (cx) {
      return '<polygon points="' + (cx - 32) + ',146 ' + (cx + 32) + ',146 ' + (cx + 5) + ',190 ' + (cx + 5) + ',212 ' + (cx - 5) + ',212 ' + (cx - 5) + ',190" fill="#fff" stroke="' + NAVY + '" stroke-width="2.5"/>' + C(cx, 226, 3.5, ROSEA) + R(cx - 23, 250, 46, 28, ROSE) + '<path d="M' + (cx - 24) + ',222 L' + (cx - 24) + ',280 L' + (cx + 24) + ',280 L' + (cx + 24) + ',222" fill="none" stroke="' + NAVY + '" stroke-width="2.5"/>';
    }) +
    stepBox(4, ['The filtrate', 'is your', 'indicator'], function (cx) { return TUBE(cx, 150, 130, 38, ROSE, 0.6); }) +
    R(20, 416, 760, 88, '#fff', 14, OR) + T(40, 466, 'Test your extract:', 17, NAVY, 1, 'start') +
    C(250, 460, 22, ROSEA, NAVY) + T(284, 454, '+ lemon juice', 15, NAVY, 0, 'start') + T(284, 476, 'red: acidic', 16, RED, 1, 'start') +
    C(520, 460, 22, ROSEB, NAVY) + T(554, 454, '+ soap solution', 15, NAVY, 0, 'start') + T(554, 476, 'green: basic', 16, GRN, 1, 'start'));

  function neutStep(i, c1, c2, col, lvl, r1, r2, rc) {
    var cx = 110 + 190 * i;
    return C(cx, 66, 15, OR) + T(cx, 72, String(i + 1), 16, '#fff', 1) + T(cx, 102, c1, 15) + T(cx, 122, c2, 15) + TUBE(cx, 140, 190, 50, col, lvl) +
      T(cx, 360, r1, 16, rc, 1) + T(cx, 381, r2, 15, rc) + (i < 3 ? AR(cx + 48, 235, cx + 142, 235) : '');
  }
  var pic4 = S(800, 520, 'Four test tubes showing lemon juice with litmus turning from red to blue with lime water and red again with more lemon juice', BG2,
    T(400, 36, 'Neutralisation, step by step', 24, NAVY, 1) +
    neutStep(0, '1 drop lemon juice', '+ 20 drops water', '#F3F0CF', 0.4, 'Almost colourless', '', NAVY) +
    neutStep(1, 'Add 1 drop of', 'blue litmus solution', LR, 0.42, 'Turns red', 'the liquid is acidic', RED) +
    neutStep(2, 'Add lime water', 'drop by drop, swirl', LB, 0.7, 'Turns blue', 'acid is neutralised', LB) +
    neutStep(3, 'Add 1 more drop', 'of lemon juice', LR, 0.72, 'Red again', 'acidic once more', RED) +
    R(120, 400, 560, 62, NAVY, 16) + T(400, 440, 'Acid + Base → Salt + Water + Heat', 24, '#fff', 1) +
    T(400, 498, 'Salt and water form, and a little heat is given out.', 16, '#44506b'));

  function lifeBig(y, a, b, c) {
    function box(x, t, tint, col) { return R(x, y, 230, 104, tint, 14, col) + T(x + 115, y + 46, t[0], 16, NAVY, 1) + T(x + 115, y + 70, t[1], 15, '#44506b'); }
    return box(20, a, '#fff', NAVY) + AR(252, y + 52, 283, y + 52) + box(285, b, '#FDE3E6', RED) + AR(517, y + 52, 548, y + 52) + box(550, c, '#DCE8FB', LB);
  }
  var pic5 = S(800, 520, 'Three daily-life problems, the acid that causes each and the basic remedy', BG1,
    T(400, 40, 'Neutralisation in daily life', 24, NAVY, 1) +
    T(135, 78, 'Problem', 18, NAVY, 1) + T(400, 78, 'Cause', 18, RED, 1) + T(665, 78, 'Remedy', 18, LB, 1) +
    lifeBig(92, ['Red ant bite', 'skin red, stinging pain'], ['Ant injects formic acid', '(an acidic liquid)'], ['Rub moist baking soda', '(a base)']) +
    lifeBig(212, ['Plants growing poorly', 'after too much fertiliser'], ['Soil has become', 'too acidic'], ['Treat soil with lime', '(a base)']) +
    lifeBig(332, ['Fish dying in a lake', 'near factories'], ['Factory waste', 'is acidic'], ['Add a basic substance', 'before releasing waste']) +
    T(400, 474, 'If soil is too basic, add manure or compost:', 16, '#44506b') + T(400, 498, 'organic matter releases acids that neutralise it.', 16, '#44506b'));

  /* ---------- lab data ---------- */
  var SUBS = [['Lemon juice', 'a'], ['Amla juice', 'a'], ['Tamarind water', 'a'], ['Vinegar', 'a'], ['Soap solution', 'b'], ['Baking soda solution', 'b'], ['Lime water', 'b'], ['Washing powder solution', 'b'], ['Tap water', 'n'], ['Sugar solution', 'n'], ['Salt solution', 'n']];
  var INDS = [
    { n: 'Blue litmus paper', o: ['Turns red', 'Stays blue'] },
    { n: 'Red litmus paper', o: ['Turns blue', 'Stays red'] },
    { n: 'Red rose extract', o: ['A shade of red', 'A shade of green', 'No change'] },
    { n: 'Turmeric paper', o: ['Turns red', 'Stays yellow'] },
    { n: 'Onion strip (smell)', o: ['Smell stays', 'Smell fades'] }
  ];
  function outcome(ind, nat) { /* returns [prediction index, colour, what it tells] */
    if (ind === 0) return nat === 'a' ? [0, LR, 'So it is <b>acidic</b>.'] : [1, '#2F58B8', 'So it is not acidic. It could be basic or neutral: test it with red litmus to find out.'];
    if (ind === 1) return nat === 'b' ? [0, LB, 'So it is <b>basic</b>.'] : [1, '#C9405A', 'So it is not basic. It could be acidic or neutral: test it with blue litmus to find out.'];
    if (ind === 2) return nat === 'a' ? [0, ROSEA, 'So it is <b>acidic</b>.'] : nat === 'b' ? [1, ROSEB, 'So it is <b>basic</b>.'] : [2, ROSE, 'So it is <b>neutral</b>.'];
    if (ind === 3) return nat === 'b' ? [0, TURB, 'So it is <b>basic</b>.'] : [1, '#E0A800', 'So it is not basic. Turmeric paper cannot tell acidic from neutral.'];
    return nat === 'b' ? [1, '', 'So it is <b>basic</b>.'] : [0, '', 'So it is not basic.'];
  }
  function testerSvg(ind, sub, done) {
    var out = outcome(ind, SUBS[sub][1]), body = T(180, 26, INDS[ind].n + (done ? ' + ' + SUBS[sub][0].toLowerCase() : ''), 12, NAVY, 1);
    if (ind === 2) body += TUBE(180, 40, 104, 44, done ? out[1] : ROSE, done ? 0.75 : 0.55);
    else if (ind === 4) body += R(100, 84, 160, 40, CLOTH, 6, NAVY) + (done ? C(180, 104, 14, '#E2D3B0') : '') + (!done || out[0] === 0 ? WAVE(150, 76) + WAVE(180, 76) + WAVE(210, 76) : T(180, 70, 'no onion smell', 12, RED, 1));
    else body += R(80, 62, 200, 56, [LB, LR, '', TUR][ind], 6, NAVY) + (done ? C(180, 90, 19, out[1]) : '');
    body += T(180, 160, done ? INDS[ind].o[out[0]] : 'Predict, then press Test', 13, done ? OR : '#44506b', 1);
    return S(360, 172, 'Indicator test stage', BG1, body);
  }

  var SORT = SUBS.concat([['Orange juice', 'a']]);
  var GN = { a: 'Acidic', b: 'Basic', n: 'Neutral' };

  var LIFE = [
    { s: 'A red ant bites Keerthi. Her skin turns red and stings.', o: ['Rub moist baking soda on the spot', 'Rub lemon juice on the spot', 'Dab vinegar on the spot', 'Sprinkle sugar on the spot'], a: 0, why: 'The ant injects formic acid. Baking soda is a base, so it neutralises the acid and the pain eases.' },
    { s: 'A farmer used too much chemical fertiliser. The soil is now too acidic and the plants look weak.', o: ['Add more chemical fertiliser', 'Treat the soil with lime (chuna)', 'Pour vinegar on the soil', 'Add common salt to the soil'], a: 1, why: 'Lime is a base. It neutralises the extra acid in the soil.' },
    { s: 'A garden soil is tested and found to be too basic.', o: ['Add lime (chuna)', 'Add washing powder solution', 'Add manure or composted leaves', 'Add baking soda'], a: 2, why: 'Organic matter such as manure and compost releases acids, which neutralise the basic soil.' },
    { s: 'A factory makes acidic waste. Fish in the nearby lake are dying.', o: ['Release the waste only at night', 'Add more acid to the waste', 'Add sugar to the lake', 'Add a basic substance to the waste before it is released'], a: 3, why: 'A base neutralises the acid in the waste, so it does less harm to life in the lake.' },
    { s: 'The soil is tested and found to be neutral, yet the plants still look unhealthy.', o: ['Check for missing nutrients in the soil', 'Add lime to make it basic', 'Add vinegar to make it acidic', 'Add baking soda and vinegar together'], a: 0, why: 'Neutral soil needs no neutralising. Poor growth can also come from a shortage of nutrients.' }
  ];

  window.SCI7 = {
    id: 'ch2',
    big: 'Substances around us can be <b>acidic</b>, <b>basic</b> or <b>neutral</b>. <b>Indicators</b> such as litmus, red rose extract and turmeric tell us which is which, and an acid and a base can <b>neutralise</b> each other.',
    learn: [
      'How blue and red litmus paper sort substances into acidic, basic and neutral.',
      'What acidic and basic substances are like, and which acids are found in common foods.',
      'How to make indicators from red rose petals and turmeric, and what colours they show.',
      'What an olfactory indicator is and how onion strips work.',
      'What happens when an acid and a base are mixed: neutralisation.',
      'How neutralisation helps with ant bites, soil and factory waste.'
    ],
    facts: [['🌿', 'Lichens', 'the living source of litmus'], ['🎨', '2 colours', 'litmus paper comes in blue and red'], ['🐜', 'Formic acid', 'what a red ant injects when it bites'], ['🇮🇳', '1901', 'P.C. Ray set up India\'s first pharmaceutical company']],
    topics: [
      { id: 'litmus', icon: '🧪', name: 'Litmus, a natural indicator',
        idea: 'Litmus is a natural substance obtained from lichens. It comes as a solution and as blue and red paper strips. A drop of a sample on each strip tells us the nature of that sample.',
        points: ['<b>Acidic</b> substances turn blue litmus red.', '<b>Basic</b> substances turn red litmus blue.', '<b>Neutral</b> substances change neither strip.', 'Because litmus shows different colours in acidic and basic solutions, it is called an <b>acid-base indicator</b>.', 'Lichens are a fungus and an alga living together. They grow where there is plenty of rain and clean air.'],
        svg: svgLitmus,
        ask: ['A liquid leaves blue litmus blue. Can you say it is neutral?', 'Not yet. Blue litmus stays blue in both basic and neutral liquids. Test it with red litmus too: if red turns blue it is basic, and if neither strip changes it is neutral.'] },
      { id: 'nature', icon: '🍋', name: 'Acidic, basic and neutral substances',
        idea: 'Lemon juice, amla juice, tamarind water and vinegar are acidic. Soap solution, baking soda solution, lime water and washing powder solution are basic. Tap water, sugar solution and salt solution are neutral.',
        points: ['Sour-tasting foods tend to contain acids: citric acid in lemon, tartaric acid in tamarind, ascorbic acid (vitamin C) in amla.', 'Basic substances such as baking soda solution feel soapy or slippery.', 'Bases generally taste bitter, but not every bitter thing is basic. Karela is bitter and yet not basic.', 'Lime water is a solution of calcium hydroxide (chuna in water). It has nothing to do with the lime fruit.', 'Never taste or touch an unknown substance to test it. Use an indicator.'],
        svg: svgNature,
        ask: ['Why is tasting a bad way to find out if something is acidic?', 'Many acidic and basic substances are harmful, and taste can mislead: karela is bitter but not basic. An indicator gives a safe and clear answer.'] },
      { id: 'rose', icon: '🌹', name: 'Red rose as an indicator',
        idea: 'Crushed red rose petals soaked in hot water give a coloured extract. This extract turns a shade of red in acidic solutions and a shade of green in basic solutions.',
        points: ['Use fallen petals. Do not pluck flowers.', 'Wash, crush, soak in hot water for 5 to 10 minutes, then filter. The filtrate is the indicator.', 'Lemon juice makes it red; soap solution makes it green.', 'Beetroot, purple cabbage, jamun and red hibiscus (gudhal) can also act as indicators.', 'Hydrangea plants show the soil: blue flowers in acidic soil, pink or red flowers in basic soil.'],
        svg: svgRose,
        tryit: 'Collect fallen red rose or hibiscus petals. Wash and crush them, and ask the adult to pour warm water over them. After 10 minutes strain the liquid. Add a few drops of lemon juice to one spoonful and soap solution to another, and compare the colours.',
        ask: ['Grape juice mixed with rose extract looks reddish. What happens if you keep adding baking soda?', 'Grape juice is acidic, so the extract is red. Baking soda is a base: it first neutralises the acid, and with more of it the mixture becomes basic and the extract turns green.'] },
      { id: 'turmeric', icon: '🟡', name: 'Turmeric as an indicator',
        idea: 'Filter paper dipped in turmeric (haldi) paste and dried becomes yellow turmeric paper. Basic substances turn it red. Acidic and neutral substances leave it yellow.',
        points: ['Turmeric paper can test for <b>basic</b> substances.', 'It cannot tell an acidic substance from a neutral one.', 'A curry stain on a white shirt turns red when soap is rubbed on it, because soap is basic.', 'Write on turmeric paper with soap solution and the writing appears red: a secret message.'],
        svg: svgTur,
        tryit: 'Mix a spoon of haldi with a little water and paint it on white paper. Let it dry. Dip a cotton bud in soap solution and write your name. Then try writing with lemon juice and see the difference. Turmeric stains, so cover the table with newspaper.',
        ask: ['You have vinegar, baking soda solution and sugar solution. Can turmeric paper alone identify all three?', 'It finds the baking soda solution at once (red). Vinegar and sugar solution both leave it yellow. But add each of them to the red spot: vinegar is acidic, neutralises the base and brings the yellow back, while sugar solution does not.'] },
      { id: 'smell', icon: '🧅', name: 'Olfactory indicators',
        idea: 'Some substances change their odour in an acidic or basic medium. They are called olfactory indicators. Cloth strips kept overnight with chopped onion are one example.',
        points: ['Keep clean cotton strips with chopped onion in a closed container overnight.', 'Put tamarind water (acidic) on one strip and baking soda solution (basic) on another.', 'The onion smell stays with the acid but fades with the base.', 'Such indicators let a person test substances without seeing colours.'],
        svg: svgSmell,
        ask: ['Manya is blindfolded and must tell an acidic solution from a basic one. Which indicator should she use?', 'An olfactory indicator such as onion strips. She cannot see a colour change, but she can notice that the onion smell fades with the basic solution and stays with the acidic one.'] },
      { id: 'neutral', icon: '⚗️', name: 'Mixing an acid with a base',
        idea: 'Lemon juice with a drop of blue litmus solution looks red. As lime water is added drop by drop, a stage comes when the colour changes from red to blue. The lime water has neutralised the acid.',
        points: ['When an acid and a base are mixed in the right amounts, the result is neither acidic nor basic.', 'This reaction is called <b>neutralisation</b>.', 'Acid + Base → Salt + Water + Heat.', 'Add one more drop of lemon juice and the solution turns red again: it is acidic once more.'],
        svg: svgNeut,
        tryit: 'Put a little soap solution on a strip of home-made turmeric paper so that it turns red. Now add lemon juice drop by drop on the red spot and watch the yellow colour return as the acid neutralises the base.',
        ask: ['After neutralisation the test tube feels slightly warm. Why?', 'Neutralisation gives out heat along with forming salt and water. That released heat warms the mixture a little.'] },
      { id: 'life', icon: '🐜', name: 'Neutralisation in daily life',
        idea: 'Many everyday problems are caused by too much acid or too much base. The remedy is often to add a substance of the opposite nature.',
        points: ['<b>Ant bite:</b> the ant injects formic acid. Moist baking soda, a base, relieves the sting.', '<b>Acidic soil:</b> too much chemical fertiliser can make soil acidic. It is treated with lime, a base.', '<b>Basic soil:</b> manure and composted leaves are added. Organic matter releases acids.', '<b>Factory waste:</b> acidic waste is neutralised with basic substances before it is released into a lake or river.', 'Plants may also grow poorly in neutral soil if nutrients are missing.'],
        svg: svgLife,
        ask: ['At the science fair, words appeared on a white sheet when a liquid was sprayed. How could that work?', 'One way: write the words with soap solution, which dries almost invisible, then spray turmeric solution. The sheet turns yellow, but where the basic soap is, the turmeric turns red and the words show up.'] }
    ],
    pics: [
      { title: 'Indicator colour chart', svg: pic1, cap: 'What each indicator shows in acidic, neutral and basic liquids.' },
      { title: 'Eleven samples, three groups', svg: pic2, cap: 'The samples of Activity 2.1 sorted by what they do to litmus.' },
      { title: 'Making a red rose indicator', svg: pic3, cap: 'From fallen petals to a working acid-base indicator in five steps.' },
      { title: 'Neutralisation, step by step', svg: pic4, cap: 'Lemon juice, litmus and lime water: red to blue and back to red.' },
      { title: 'Neutralisation in daily life', svg: pic5, cap: 'An ant bite, acidic soil and factory waste, each with its remedy.' }
    ],
    labs: [
      { id: 'tester', icon: '🧪', title: 'Indicator tester', desc: 'Pick a sample and an indicator, predict what you will see, then test. This is a model of Activities 2.1 to 2.6.',
        html: function () { return '<div data-lab="tester"></div>'; },
        init: function (root) {
          var box = root.querySelector('[data-lab="tester"]'), st = { sub: 0, ind: 0, pred: -1, done: false, right: 0, tries: 0 };
          function draw() {
            var out = outcome(st.ind, SUBS[st.sub][1]), h = '<div class="oc-ctl"><label>1. Sample</label>' + SUBS.map(function (s, i) { return '<button type="button" class="s7-chipx' + (i === st.sub ? ' sel' : '') + '" data-k="sub" data-i="' + i + '">' + s[0] + '</button>'; }).join('') + '</div>' +
              '<div class="oc-ctl"><label>2. Indicator</label>' + INDS.map(function (d, i) { return '<button type="button" class="s7-btn' + (i === st.ind ? ' on' : '') + '" data-k="ind" data-i="' + i + '">' + d.n + '</button>'; }).join('') + '</div>' +
              '<div class="oc-ctl"><label>3. Your prediction</label>' + INDS[st.ind].o.map(function (o, i) { return '<button type="button" class="s7-chipx' + (i === st.pred ? (st.done ? (i === out[0] ? ' ok' : ' no') : ' sel') : (st.done && i === out[0] ? ' ok' : '')) + '" data-k="pred" data-i="' + i + '"' + (st.done ? ' disabled' : '') + '>' + o + '</button>'; }).join('') +
              '<button type="button" class="s7-btn" data-k="test"' + (st.pred < 0 || st.done ? ' disabled' : '') + '>Test</button></div>' +
              '<div style="width:100%;max-width:560px;margin:10px auto">' + testerSvg(st.ind, st.sub, st.done) + '</div>';
            if (st.done) h += '<div class="' + (st.pred === out[0] ? 'oc-good' : 'oc-alert') + '" role="status"><b>' + (st.pred === out[0] ? 'Your prediction was right. ' : 'Not what you predicted. ') + '</b>' + INDS[st.ind].n + ' with ' + SUBS[st.sub][0].toLowerCase() + ': ' + INDS[st.ind].o[out[0]].toLowerCase() + '. ' + out[2] + '</div>';
            else h += '<div class="oc-note">Choose a prediction, then press <b>Test</b>.</div>';
            h += '<div class="oc-ctl"><span class="oc-small">Right predictions: ' + st.right + ' of ' + st.tries + '</span><button type="button" class="s7-btn" data-k="reset">Reset score</button></div>';
            box.innerHTML = h;
          }
          root.addEventListener('click', function (e) {
            var b = e.target.closest ? e.target.closest('[data-k]') : null; if (!b || !root.contains(b) || b.disabled) return;
            var k = b.getAttribute('data-k'), i = +b.getAttribute('data-i');
            if (k === 'sub') { st.sub = i; st.done = false; st.pred = -1; }
            else if (k === 'ind') { st.ind = i; st.done = false; st.pred = -1; }
            else if (k === 'pred') { st.pred = i; }
            else if (k === 'test') { st.done = true; st.tries++; if (st.pred === outcome(st.ind, SUBS[st.sub][1])[0]) st.right++; }
            else if (k === 'reset') { st.right = 0; st.tries = 0; st.done = false; st.pred = -1; }
            draw();
          });
          draw();
        } },
      { id: 'mixer', icon: '⚗️', title: 'Neutralisation mixer', desc: 'Add lime water to lemon juice that has blue litmus in it and stop exactly when it is neutral. This is a simple model of Activity 2.7.',
        html: function () {
          return '<div class="oc-ctl mx-pred"><label>First predict: lemon juice with litmus is red. What happens as you keep adding lime water?</label><button type="button" class="s7-chipx" data-p="0">It stays red</button><button type="button" class="s7-chipx" data-p="1">It turns blue</button><button type="button" class="s7-chipx" data-p="2">It turns green</button></div>' +
            '<div class="mx-stage" style="width:100%;max-width:560px;margin:10px auto"></div>' +
            '<div class="mx-ctl" style="display:none"><div class="oc-ctl"><label>Drops of lime water added (slide back to undo)</label><input type="range" class="mx-range" min="0" max="45" step="1" value="0" style="flex:1;min-width:180px" aria-label="Drops of lime water"></div>' +
            '<div class="oc-ctl"><button type="button" class="s7-btn mx-lemon">Add 1 drop of lemon juice</button><button type="button" class="s7-btn mx-new">New mixture</button></div></div>' +
            '<div class="oc-note mx-msg" role="status">Choose your prediction to start.</div><p class="oc-small">Model: each new mixture needs a different number of drops, because lemon juice and lime water are not always equally strong.</p>';
        },
        init: function (root) {
          var stage = root.querySelector('.mx-stage'), msg = root.querySelector('.mx-msg'), range = root.querySelector('.mx-range'), ctl = root.querySelector('.mx-ctl'), lemonBtn = root.querySelector('.mx-lemon');
          var st = { need: 0, lemon: 1, lime: 0, pred: -1, seenBlue: false };
          function fresh() { st.need = 6 + Math.floor(Math.random() * 5); st.lemon = 1; st.lime = 0; st.seenBlue = false; range.value = 0; }
          function draw() {
            var net = st.lime - st.need * st.lemon, col = net < 0 ? LR : net === 0 ? '#8A5BC4' : LB, lvl = Math.min(0.92, 0.3 + (st.lime + 2 * st.lemon) / 85);
            var word = net < 0 ? 'ACIDIC' : net === 0 ? 'NEUTRAL' : 'BASIC';
            stage.innerHTML = S(360, 220, 'Test tube with litmus showing the mixture is ' + word.toLowerCase(), BG2,
              TUBE(180, 24, 176, 60, col, lvl) + T(16, 60, 'Lemon juice:', 12, NAVY, 0, 'start') + T(16, 78, st.lemon + (st.lemon === 1 ? ' drop' : ' drops'), 14, RED, 1, 'start') +
              T(16, 112, 'Lime water:', 12, NAVY, 0, 'start') + T(16, 130, st.lime + (st.lime === 1 ? ' drop' : ' drops'), 14, LB, 1, 'start') +
              T(344, 60, 'Litmus shows:', 12, NAVY, 0, 'end') + T(344, 80, net < 0 ? 'red' : net === 0 ? 'purple' : 'blue', 15, col, 1, 'end') + T(344, 112, 'Mixture is:', 12, NAVY, 0, 'end') + T(344, 132, word, 15, col, 1, 'end'));
            if (st.pred < 0) return;
            if (net >= 0) st.seenBlue = true;
            var m = net < 0 ? 'Still acidic: the litmus is red. Keep adding lime water, one drop at a time near the end.'
              : net === 0 ? '<b>Exactly neutral.</b> The acid and the base have used each other up. Salt and water have formed and a little heat was given out. Litmus is purple, in between red and blue.'
              : 'Now basic: you added ' + net + (net === 1 ? ' drop' : ' drops') + ' more lime water than needed, so the litmus is blue. Slide back, or add a drop of lemon juice and see red return.';
            if (st.seenBlue) m += '<br>' + (st.pred === 1 ? 'Your prediction was right: ' : 'Your prediction was not right: ') + 'enough lime water turns the litmus from red to blue.';
            msg.className = (net === 0 ? 'oc-good' : net > 0 ? 'oc-note' : 'oc-alert') + ' mx-msg'; msg.innerHTML = m;
            lemonBtn.disabled = st.lemon >= 4;
          }
          root.addEventListener('click', function (e) {
            var t = e.target; if (!t.getAttribute) return;
            if (t.getAttribute('data-p') !== null) {
              if (st.pred >= 0) return; st.pred = +t.getAttribute('data-p');
              [].slice.call(root.querySelectorAll('[data-p]')).forEach(function (b) { b.disabled = true; if (b === t) b.className = 's7-chipx sel'; });
              ctl.style.display = ''; draw();
            } else if (t === lemonBtn) { if (st.lemon < 4) { st.lemon++; draw(); } }
            else if (t.className && String(t.className).indexOf('mx-new') >= 0) { fresh(); draw(); }
          });
          range.addEventListener('input', function () { st.lime = +range.value; draw(); });
          fresh(); draw();
        } },
      { id: 'sort', icon: '🗂️', title: 'Sort the samples', desc: 'Tap a sample, then tap the group it belongs to. Try to finish with no wrong taps.',
        html: function () { return '<div data-lab="sort"></div>'; },
        init: function (root) {
          var box = root.querySelector('[data-lab="sort"]'), st;
          function fresh() { st = { items: shuffle(SORT).map(function (s) { return { n: s[0], g: s[1], at: '' }; }), sel: -1, bad: -1, wrong: 0, hint: '' }; }
          function draw() {
            var left = st.items.filter(function (x) { return !x.at; }).length;
            var h = '<div class="oc-ctl"><label>Samples to sort (' + left + ' left)</label>' + st.items.map(function (x, i) { return x.at ? '' : '<button type="button" class="s7-chipx' + (i === st.bad ? ' no' : i === st.sel ? ' sel' : '') + '" data-k="it" data-i="' + i + '">' + x.n + '</button>'; }).join('') + '</div>' +
              '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:10px;margin:10px 0">' + ['a', 'b', 'n'].map(function (g) {
                return '<div class="s7-drop" role="button" tabindex="0" data-k="bin" data-g="' + g + '" style="cursor:pointer"><b style="width:100%;color:' + NAVY + '">' + GN[g] + '</b>' + st.items.map(function (x) { return x.at === g ? '<span class="s7-chipx ok">' + x.n + '</span>' : ''; }).join('') + '</div>';
              }).join('') + '</div>';
            if (!left) h += '<div class="oc-good" role="status"><b>All ' + st.items.length + ' sorted.</b> ' + (st.wrong ? 'Wrong taps: ' + st.wrong + '. Play again and try for zero.' : 'No wrong taps at all. Well done.') + '</div>';
            else if (st.hint) h += '<div class="oc-alert" role="status">' + st.hint + '</div>';
            else h += '<div class="oc-note">' + (st.sel >= 0 ? 'Now tap the group for <b>' + st.items[st.sel].n + '</b>.' : 'Tap a sample to pick it up.') + '</div>';
            h += '<div class="oc-ctl"><span class="oc-small">Wrong taps: ' + st.wrong + '</span><button type="button" class="s7-btn" data-k="reset">Start again</button></div>';
            box.innerHTML = h;
          }
          function act(b) {
            var k = b.getAttribute('data-k');
            if (k === 'reset') fresh();
            else if (k === 'it') { st.sel = +b.getAttribute('data-i'); st.bad = -1; st.hint = ''; }
            else if (k === 'bin') {
              if (st.sel < 0) { st.hint = 'First tap a sample, then tap a group.'; }
              else {
                var x = st.items[st.sel], g = b.getAttribute('data-g');
                if (x.g === g) { x.at = g; st.sel = -1; st.bad = -1; st.hint = ''; }
                else { st.wrong++; st.bad = st.sel; st.hint = '<b>' + x.n + '</b> is not ' + GN[g].toLowerCase() + '. Think about what it does to blue and red litmus, then try another group.'; }
              }
            }
            draw();
          }
          root.addEventListener('click', function (e) { var b = e.target.closest ? e.target.closest('[data-k]') : null; if (b && root.contains(b)) act(b); });
          root.addEventListener('keydown', function (e) { if ((e.key === 'Enter' || e.key === ' ') && e.target.getAttribute && e.target.getAttribute('data-k') === 'bin') { e.preventDefault(); act(e.target); } });
          fresh(); draw();
        } },
      { id: 'life', icon: '🐜', title: 'Pick the remedy', desc: 'Read each daily-life problem and choose the remedy that works. Five situations from Section 2.3.',
        html: function () { return '<div data-lab="life"></div>'; },
        init: function (root) {
          var box = root.querySelector('[data-lab="life"]'), st;
          function fresh() { st = { list: shuffle(LIFE).map(function (q) { var ord = shuffle([0, 1, 2, 3]); return { s: q.s, o: ord.map(function (i) { return q.o[i]; }), a: ord.indexOf(q.a), why: q.why }; }), i: 0, pick: -1, score: 0 }; }
          function draw() {
            var n = st.list.length, h;
            if (st.i >= n) {
              h = '<div class="' + (st.score === n ? 'oc-good' : 'oc-note') + '" role="status"><b>You chose the right remedy ' + st.score + ' times out of ' + n + '.</b> ' + (st.score === n ? 'You can spot where neutralisation helps.' : 'Remember: an acid problem needs a base, and a base problem needs an acid.') + '</div><div class="oc-ctl"><button type="button" class="s7-btn" data-k="again">Play again</button></div>';
            } else {
              var q = st.list[st.i], done = st.pick >= 0;
              h = '<p class="oc-small">Situation ' + (st.i + 1) + ' of ' + n + ' · score ' + st.score + '</p><div class="oc-note"><b>' + q.s + '</b><br>What should be done?</div>' +
                '<div class="oc-ctl">' + q.o.map(function (o, i) { return '<button type="button" class="s7-chipx' + (done ? (i === q.a ? ' ok' : i === st.pick ? ' no' : '') : '') + '" data-k="opt" data-i="' + i + '"' + (done ? ' disabled' : '') + '>' + o + '</button>'; }).join('') + '</div>';
              if (done) h += '<div class="' + (st.pick === q.a ? 'oc-good' : 'oc-alert') + '" role="status"><b>' + (st.pick === q.a ? 'Right. ' : 'Not this one. ') + '</b>' + q.why + '</div><div class="oc-ctl"><button type="button" class="s7-btn on" data-k="next">' + (st.i + 1 < n ? 'Next situation' : 'See my score') + '</button></div>';
            }
            box.innerHTML = h;
          }
          root.addEventListener('click', function (e) {
            var b = e.target.closest ? e.target.closest('[data-k]') : null; if (!b || !root.contains(b) || b.disabled) return;
            var k = b.getAttribute('data-k');
            if (k === 'again') fresh();
            else if (k === 'opt') { if (st.pick >= 0) return; st.pick = +b.getAttribute('data-i'); if (st.pick === st.list[st.i].a) st.score++; }
            else if (k === 'next') { st.i++; st.pick = -1; }
            draw();
          });
          fresh(); draw();
        } }
    ],
    quiz: [
      { q: 'A drop of tamarind water is put on blue litmus paper. What do you see?', o: ['The paper turns red', 'The paper stays blue', 'The paper turns green', 'The paper turns yellow'], a: 0, l: 1, why: 'Tamarind water is acidic, and acidic substances turn blue litmus red.' },
      { q: 'Which list contains only basic substances?', o: ['Lemon juice, vinegar, amla juice', 'Soap solution, lime water, baking soda solution', 'Tap water, sugar solution, salt solution', 'Vinegar, soap solution, tap water'], a: 1, l: 1, why: 'Soap solution, lime water and baking soda solution all turn red litmus blue, so all three are basic.' },
      { q: 'Litmus is obtained from', o: ['rose petals', 'turmeric', 'lichens', 'onions'], a: 2, l: 1, why: 'Litmus is a natural substance taken from lichens, which are a fungus and an alga living together.' },
      { q: 'A liquid changes neither blue litmus nor red litmus. The liquid is', o: ['acidic', 'basic', 'both acidic and basic', 'neutral'], a: 3, l: 1, why: 'A substance that affects neither litmus paper is neither acidic nor basic. Such a substance is neutral.' },
      { q: 'Why can turmeric paper not tell vinegar from sugar solution?', o: ['It stays yellow with both', 'It turns red with both', 'It turns green with both', 'It dissolves in both'], a: 0, l: 2, why: 'Turmeric turns red only with bases. Acidic and neutral substances both leave it yellow.' },
      { q: 'Red rose extract turns green when added to liquid X. What is the nature of X?', o: ['Acidic', 'Basic', 'Neutral', 'It cannot be known'], a: 1, l: 1, why: 'Red rose extract gives a red colour in acidic solutions and a green colour in basic solutions.' },
      { q: 'A curry stain on a white shirt turns red when soap is rubbed on it. Why?', o: ['Soap is acidic and turmeric turns red in acids', 'Soap is neutral and warms the stain', 'Soap is basic and turmeric turns red in bases', 'The stain reacts with the cloth'], a: 2, l: 2, why: 'Curry contains turmeric. Soap is basic, and the yellow colour of turmeric turns red in a basic substance.' },
      { q: 'Manya is blindfolded and has to tell an acidic solution from a basic one. Which indicator suits her best?', o: ['Blue litmus paper', 'Turmeric paper', 'Red rose extract', 'Onion strips, an olfactory indicator'], a: 3, l: 2, why: 'An olfactory indicator works by smell, not colour, so it can be used without seeing.' },
      { q: 'What is formed in a neutralisation reaction?', o: ['Salt and water, with heat given out', 'Only an acid', 'Only a base', 'Sugar and water, with cooling'], a: 0, l: 1, why: 'Acid + Base → Salt + Water + Heat. The acid and the base cancel each other.' },
      { q: 'A red ant bites your hand. Rubbing moist baking soda helps because', o: ['baking soda is an acid that kills the ant', 'baking soda is a base that neutralises the formic acid', 'baking soda is neutral and cools the skin', 'baking soda is a salt that dries the skin'], a: 1, l: 1, why: 'The ant injects formic acid. Baking soda is basic, so it neutralises the effect of the acid.' },
      { q: 'Too much chemical fertiliser has made a field acidic. What should the farmer add?', o: ['Vinegar', 'More fertiliser', 'Lime (chuna)', 'Common salt'], a: 2, l: 1, why: 'Lime is a base. It neutralises the extra acid in the soil so that plants can grow well again.' },
      { q: 'Soil that is too basic is treated with', o: ['lime', 'baking soda', 'soap solution', 'manure or composted leaves'], a: 3, l: 1, why: 'Organic matter such as manure and compost releases acids, which neutralise the basic nature of the soil.' },
      { q: 'Lemon juice with blue litmus solution is red. Lime water is added until it just turns blue. One more drop of lemon juice is then added. The colour becomes', o: ['red again', 'darker blue', 'green', 'colourless'], a: 0, l: 3, why: 'The extra drop of acid makes the solution acidic again, so the litmus goes back to red.' },
      { q: 'Spot the mistake: "Karela tastes bitter, so karela must be basic."', o: ['There is no mistake', 'Not every bitter substance is basic', 'Karela is actually sour', 'Bases always taste sweet'], a: 1, l: 2, why: 'Bases generally taste bitter, but bitter taste alone does not prove a substance is basic. Karela is bitter and not basic.' },
      { q: 'What is lime water?', o: ['Juice of the lime fruit', 'Water with lemon and salt', 'A solution of calcium hydroxide made from chuna and water', 'Rainwater collected on limestone'], a: 2, l: 1, why: 'Lime (chuna) mixed in water, left to stand and filtered gives lime water. It is basic and has nothing to do with the lime fruit.' },
      { q: 'Which acid is the most common one in tamarind?', o: ['Citric acid', 'Lactic acid', 'Acetic acid', 'Tartaric acid'], a: 3, l: 1, why: 'Tamarind contains tartaric acid. Lemon has citric acid, curd has lactic acid and vinegar has acetic acid.' },
      { q: 'You rub a little baking soda solution between your fingers. It feels', o: ['soapy or slippery', 'rough and sandy', 'sticky like honey', 'very cold'], a: 0, l: 1, why: 'Basic substances are generally slippery to touch, and baking soda solution is basic.' },
      { q: 'A solution has turned red litmus blue. Adding plenty of which liquid would turn the litmus red again?', o: ['Lime water', 'Vinegar', 'Baking soda solution', 'Common salt solution'], a: 1, l: 2, why: 'The solution is basic. Vinegar is acidic, so enough of it neutralises the base and then makes the mixture acidic.' },
      { q: 'A white sheet shows red words when turmeric solution is sprayed on it. The words were most likely written with', o: ['lemon juice', 'sugar solution', 'soap solution', 'tap water'], a: 2, l: 2, why: 'Soap solution is basic. Turmeric turns red wherever it meets the base and stays yellow everywhere else.' },
      { q: 'A hydrangea plant growing in acidic soil gives flowers that are', o: ['pink', 'red', 'white', 'blue'], a: 3, l: 1, why: 'Hydrangea flowers are blue in acidic soil and pink or red in basic soil, so the plant acts like a soil indicator.' },
      { q: 'What is the best way to find out whether a floor-cleaning liquid is acidic or basic?', o: ['Test a drop with an indicator such as litmus', 'Taste a tiny drop', 'Smell it deeply', 'Rub it on your skin'], a: 0, l: 2, why: 'Never taste or touch unknown substances. An indicator shows the nature safely by its colour change.' },
      { q: 'Who is known as the Father of Modern Indian Chemistry?', o: ['C.V. Raman', 'Acharya Prafulla Chandra Ray', 'Homi Bhabha', 'Jagadish Chandra Bose'], a: 1, l: 1, why: 'Acharya P.C. Ray advanced chemistry research in India and set up the first Indian pharmaceutical company in 1901.' },
      { q: 'A drop of soap solution is put on a blue litmus strip and on a red litmus strip. What do you see?', o: ['The blue strip turns red and the red strip stays red', 'The blue strip stays blue and the red strip turns blue', 'Both strips stay just as they were', 'The blue strip turns red and the red strip turns blue'], a: 1, l: 2, why: 'Soap solution is basic. A base turns red litmus blue and does not change blue litmus.' },
      { q: 'A few drops of amla juice are added to red rose extract. The extract shows', o: ['a shade of green', 'a blue colour', 'a bright yellow colour', 'a shade of red'], a: 3, l: 2, why: 'Amla juice is acidic, and red rose extract turns a shade of red in acidic solutions.' },
      { q: 'Waste water from a factory turns blue litmus red. Before it is released into a river it should be treated with', o: ['a basic substance', 'more of an acidic substance', 'sugar solution', 'common salt solution'], a: 0, l: 2, why: 'Blue litmus turning red shows the waste is acidic. A basic substance neutralises it. Sugar and salt solutions are neutral and would not help.' },
      { q: 'A liquid leaves blue litmus paper blue. Which conclusion is correct?', o: ['It is surely neutral', 'It is surely basic', 'It may be basic or neutral, so red litmus must be tried too', 'It is surely acidic'], a: 2, l: 3, why: 'Blue litmus stays blue in both basic and neutral liquids. Only the red litmus test can tell these two apart.' },
      { q: 'Bottles P, Q and R hold vinegar, baking soda solution and sugar solution, but the labels are lost. P turns turmeric paper red. A drop of Q on that red spot brings the yellow back. A drop of R on a red spot changes nothing. What are P, Q and R?', o: ['P is baking soda solution, Q is vinegar, R is sugar solution', 'P is vinegar, Q is baking soda solution, R is sugar solution', 'P is baking soda solution, Q is sugar solution, R is vinegar', 'P is sugar solution, Q is vinegar, R is baking soda solution'], a: 0, l: 3, why: 'Only a base turns turmeric red, so P is baking soda solution. Vinegar is acidic and neutralises the base, bringing back the yellow, so Q is vinegar. Sugar solution is neutral and changes nothing.' },
      { q: 'Sample X changes neither blue nor red litmus. Sample Y turns blue litmus red. Sample Z turns red litmus blue. Which set could X, Y and Z be?', o: ['X is lemon juice, Y is salt solution, Z is lime water', 'X is lime water, Y is lemon juice, Z is sugar solution', 'X is sugar solution, Y is soap solution, Z is vinegar', 'X is salt solution, Y is lemon juice, Z is lime water'], a: 3, l: 3, why: 'X is neutral (salt solution), Y is acidic (lemon juice) and Z is basic (lime water).' },
      { q: 'You may use only one indicator, and it must show one clear colour for an acid and a different clear colour for a base. Which should you choose?', o: ['Turmeric paper', 'Red rose extract', 'Blue litmus paper only', 'Red litmus paper only'], a: 1, l: 3, why: 'Red rose extract turns red in acids and green in bases. Turmeric paper and red litmus change only with bases, and blue litmus changes only with acids.' },
      { q: 'Grape juice mixed with red rose extract looks red. Baking soda is added little by little until the colour turns green. Which statement must be true at the end?', o: ['The mixture is exactly neutral', 'The mixture is still acidic', 'More base was added than was needed to neutralise the acid, so the mixture is now basic', 'The rose extract has stopped working as an indicator'], a: 2, l: 3, why: 'Rose extract is green only in a basic solution. So the baking soda has first neutralised the acid of the grape juice and then made the mixture basic.' },
      { q: 'Anu says: "When an acid and a base neutralise each other, both simply vanish and nothing is left." What is wrong with this?', o: ['New substances, salt and water, are formed and heat is given out', 'Only the acid vanishes, and the base stays unchanged', 'The acid and the base both stay as they were, and only the colour changes', 'Sugar and water are formed and the mixture becomes cold'], a: 0, l: 3, why: 'Acid + Base → Salt + Water + Heat. The acid and the base react to form new substances.' },
      { q: 'The plants in a field grow poorly. Soil from the field, shaken with water, turns red litmus blue. A neighbour says, "Add lime to the soil." Is this good advice?', o: ['Yes. Lime will neutralise this soil', 'Yes. Lime improves every kind of soil', 'No. The soil is acidic, so vinegar should be added', 'No. The soil is basic, so manure or composted leaves should be added'], a: 3, l: 3, why: 'Red litmus turning blue shows the soil is basic. Lime is also a base and would make it worse. Organic matter such as manure releases acids that neutralise basic soil.' },
      { q: 'Kiran needs lime water. She squeezes a lime fruit into water and puts a drop on blue litmus paper, which turns red. What does this show?', o: ['Her lime water is right, because lime water is acidic', 'Her liquid is acidic, so it is not lime water. Real lime water is basic and is made from chuna', 'Her litmus paper is spoilt, because lime water is neutral', 'Lime water turns every indicator red'], a: 1, l: 3, why: 'Lime water is a basic solution of calcium hydroxide (chuna in water). It has nothing to do with the lime fruit, whose juice is acidic.' },
      { q: 'A hydrangea bush gives pink flowers. A little of its soil is shaken with water and tested with litmus. What result would you expect?', o: ['Blue litmus turns red', 'Neither strip changes colour', 'Red litmus turns blue', 'Both strips turn green'], a: 2, l: 3, why: 'Hydrangea flowers are pink or red in basic soil and blue in acidic soil. Basic soil would turn red litmus blue.' }
    ],
    cards: [
      ['Acid on blue litmus?', 'Blue litmus turns red.'],
      ['Base on red litmus?', 'Red litmus turns blue.'],
      ['What does neutral mean?', 'Neither acidic nor basic. Neither litmus paper changes colour.'],
      ['Where does litmus come from?', 'Lichens: a fungus and an alga living together.'],
      ['Red rose extract in acid and in base?', 'A shade of red in acid, a shade of green in base.'],
      ['Turmeric paper with a base?', 'Yellow turns red. It stays yellow with acidic and neutral substances.'],
      ['What is an olfactory indicator?', 'A substance whose odour changes in an acidic or basic medium, such as onion strips.'],
      ['What is neutralisation?', 'An acid and a base react so the result is neither acidic nor basic.'],
      ['Word equation for neutralisation', 'Acid + Base → Salt + Water + Heat'],
      ['Remedy for a red ant bite', 'Moist baking soda (a base) neutralises the formic acid.'],
      ['Soil too acidic? Soil too basic?', 'Acidic: add lime. Basic: add manure or compost.'],
      ['Acids in lemon, tamarind, amla', 'Citric acid, tartaric acid, ascorbic acid (vitamin C).']
    ],
    words: [
      ['Acid', 'A substance that turns blue litmus red. Foods that contain acids taste sour.'],
      ['Acid-base indicator', 'A substance that shows different colours in acidic and basic solutions.'],
      ['Base', 'A substance that turns red litmus blue. Its solution usually feels slippery.'],
      ['Filtrate', 'The clear liquid that passes through the filter during filtration.'],
      ['Formic acid', 'The acid a red ant injects into the skin when it bites.'],
      ['Lichen', 'A fungus and an alga living together on rocks and trees. Litmus is made from lichens.'],
      ['Lime water', 'A basic solution of calcium hydroxide, made by mixing chuna in water and filtering.'],
      ['Litmus', 'A natural indicator from lichens, used as a solution or as blue and red paper strips.'],
      ['Natural indicator', 'An indicator obtained from plants or other living things, such as litmus, red rose or turmeric.'],
      ['Neutral', 'Neither acidic nor basic, like tap water, sugar solution and salt solution.'],
      ['Neutralisation', 'The reaction of an acid with a base that forms salt and water and gives out heat.'],
      ['Olfactory indicator', 'A substance whose smell changes in an acidic or basic medium.'],
      ['Organic matter', 'Material from plants and animals, such as manure and composted leaves.'],
      ['Salt', 'A substance formed, along with water, when an acid and a base neutralise each other.'],
      ['Synthetic indicator', 'An indicator made in a laboratory, not taken from nature.'],
      ['Turmeric paper', 'Paper coated with haldi. It turns red with bases and stays yellow otherwise.']
    ],
    mistakes: [
      'Lime water is the juice of the lime fruit → lime water is chuna (calcium oxide) mixed in water and filtered; it is basic, while lime fruit juice is acidic.',
      'Everything bitter is basic → bases generally taste bitter, but karela is bitter and not basic, so taste is not a proof.',
      'Turmeric paper can test acids → turmeric turns red only with bases and stays yellow with both acidic and neutral substances.',
      'If blue litmus stays blue, the liquid is neutral → it may be basic too; you must also check with red litmus.',
      'Neutralisation makes the acid and base disappear into nothing → they react to form new substances, salt and water, and heat is given out.',
      'Tasting is a quick way to test a substance → never taste or touch unknown substances; use an indicator.'
    ]
  };
})();
