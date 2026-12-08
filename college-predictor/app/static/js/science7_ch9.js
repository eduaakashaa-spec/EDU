/* Science Studio Class 7, Chapter 9: Life Processes in Animals. Data for science7_core.js. */
(function () {
  var N = '#0E3A8A', O = '#FF6B0A', G = '#1F8B5C', R = '#C23A3A', K = '#5AA9E6', Y = '#F7C948', B1 = '#f4f7ff', B2 = '#fff8ef';
  var FF = 'font-family="Plus Jakarta Sans, Arial, sans-serif"';
  function S(w, h, label, bg, body, style) { return '<svg viewBox="0 0 ' + w + ' ' + h + '" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="' + label + '" ' + FF + (style ? ' style="' + style + '"' : '') + '><rect width="' + w + '" height="' + h + '" rx="16" fill="' + bg + '"/>' + body + '</svg>'; }
  function t(x, y, s, z, f, a, b) { return '<text x="' + x + '" y="' + y + '" font-size="' + (z || 12) + '" fill="' + (f || N) + '"' + (a === 'm' ? ' text-anchor="middle"' : a === 'e' ? ' text-anchor="end"' : '') + (b ? ' font-weight="700"' : '') + '>' + s + '</text>'; }
  function ln(x1, y1, x2, y2, c, w, x) { return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + (c || N) + '" stroke-width="' + (w || 1.5) + '"' + (x || '') + '/>'; }
  function rc(x, y, w, h, f, s, r) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r === undefined ? 10 : r) + '" fill="' + f + '"' + (s ? ' stroke="' + s + '" stroke-width="2"' : '') + '/>'; }
  function ci(x, y, r, f, s) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + f + '"' + (s ? ' stroke="' + s + '" stroke-width="2"' : '') + '/>'; }
  function el(x, y, rx, ry, f, s) { return '<ellipse cx="' + x + '" cy="' + y + '" rx="' + rx + '" ry="' + ry + '" fill="' + f + '"' + (s ? ' stroke="' + s + '" stroke-width="2.5"' : '') + '/>'; }
  function pa(d, f, s, w, x) { return '<path d="' + d + '" fill="' + (f || 'none') + '"' + (s ? ' stroke="' + s + '" stroke-width="' + (w || 2.5) + '"' : '') + (x || '') + '/>'; }
  function ar(x1, y1, x2, y2, c, w) { var a = Math.atan2(y2 - y1, x2 - x1), h = 9; function p(d) { return (x2 - h * Math.cos(a + d)).toFixed(1) + ',' + (y2 - h * Math.sin(a + d)).toFixed(1); } return ln(x1, y1, (x2 - 5 * Math.cos(a)).toFixed(1), (y2 - 5 * Math.sin(a)).toFixed(1), c || O, w || 2.5) + '<polygon points="' + x2 + ',' + y2 + ' ' + p(0.45) + ' ' + p(-0.45) + '" fill="' + (c || O) + '"/>'; }
  function ld(x1, y1, x2, y2) { return ln(x1, y1, x2, y2, N, 1.5) + ci(x2, y2, 3, N); }
  function tube(x, top, bot, liq, col, hw) { hw = hw || 18; return pa('M' + (x - hw) + ' ' + liq + ' V' + bot + ' a' + hw + ' ' + hw + ' 0 0 0 ' + (2 * hw) + ' 0 V' + liq + ' Z', col) + pa('M' + (x - hw) + ' ' + top + ' V' + bot + ' a' + hw + ' ' + hw + ' 0 0 0 ' + (2 * hw) + ' 0 V' + top, 'none', N); }
  var RND = ' stroke-linecap="round" stroke-linejoin="round"';

  /* ---------- topic pictures (360 x 260) ---------- */
  var T1 = S(360, 260, 'Iodine test: boiled rice turns blue-black, chewed rice shows little or no change', B1,
    t(180, 28, 'Iodine test: what saliva does', 14, N, 'm', 1) + t(175, 50, '+ iodine drops', 12, O, 'm') + ar(138, 54, 112, 64) + ar(212, 54, 238, 64) +
    tube(100, 66, 165, 112, '#2b2d5c') + tube(250, 66, 165, 112, '#f3dfae') +
    t(100, 205, 'A: boiled rice', 12, N, 'm', 1) + t(100, 222, 'turns blue-black', 12, N, 'm') + t(100, 239, 'starch is present', 12, R, 'm') +
    t(250, 205, 'B: chewed rice', 12, N, 'm', 1) + t(250, 222, 'little or no change', 12, N, 'm') + t(250, 239, 'starch → sugar', 12, G, 'm'));

  var T2 = S(360, 260, 'Food pipe pushing food by wave-like motion into the stomach', B2,
    t(180, 26, 'Food pipe pushes, stomach churns', 14, N, 'm', 1) +
    pa('M80 150 Q40 160 45 200 Q55 240 110 235 Q150 230 150 205 Q150 185 130 180 Q112 170 112 150 Z', '#ffe3cf', N) +
    pa('M80 42 L80 66 Q92 78 80 90 Q70 102 80 116 L80 152', 'none', N, 3) + pa('M112 42 L112 66 Q100 78 112 90 Q122 102 112 116 L112 152', 'none', N, 3) +
    el(96, 102, 11, 10, O) + ar(96, 120, 96, 146) +
    ld(135, 72, 104, 78) + t(139, 76, 'wall squeezes behind', 12) + ld(135, 102, 108, 102) + t(139, 106, 'food', 12, O, '', 1) + ld(135, 132, 113, 130) + t(139, 136, 'wall relaxes ahead', 12) +
    t(96, 208, 'stomach', 12, N, 'm', 1) + ln(150, 205, 174, 205) + rc(174, 160, 176, 86, '#fff', N) +
    t(182, 180, 'Stomach secretion', 12, N, '', 1) + t(182, 199, '• juice: breaks protein', 12) + t(182, 217, '• acid: kills many germs', 12) + t(182, 235, '• mucus: guards lining', 12));

  var T3 = (function () {
    var b = t(180, 26, 'Inside the small intestine', 14, N, 'm', 1) + t(180, 46, 'Thousands of finger-like projections', 12, N, 'm') + t(180, 62, '= much more surface to absorb food', 12, O, 'm') + rc(30, 200, 300, 24, '#f6c9a8', N, 6) + t(180, 217, 'wall of the small intestine', 12, N, 'm');
    for (var i = 0; i < 5; i++) { var x = 45 + 55 * i; b += pa('M' + x + ' 201 V112 a18 18 0 0 1 36 0 V201', '#ffe3cf', N) + ln(x + 18, 200, x + 18, 108, R, 4, RND); if (i < 4) b += ci(x + 45.5, 130, 5, G) + ci(x + 45.5, 168, 5, G) + ar(x + 51, 130, x + 70, 130) + ar(x + 40, 168, x + 21, 168); }
    return S(360, 260, 'Finger-like projections of the small intestine absorbing digested food into blood', B1, b + ci(52, 242, 5, G) + t(62, 246, 'digested food passes into the blood (red)', 12));
  })();

  var T4 = S(360, 260, 'Small intestine is long and narrow, large intestine is short and wide', B2,
    t(180, 26, 'Small or large? Look at the width', 14, N, 'm', 1) +
    t(30, 58, 'Small intestine: about 6 m, narrow', 12) + rc(30, 64, 300, 12, '#f2a0a0', N, 6) +
    t(30, 102, 'Large intestine: about 1.5 m, wider', 12) + rc(30, 108, 75, 30, '#c98a6b', N, 8) +
    rc(18, 160, 100, 54, '#fff', N) + t(68, 182, 'water, salts', 12, N, 'm') + t(68, 200, 'absorbed', 12, N, 'm') + ar(120, 187, 130, 187) +
    rc(130, 160, 100, 54, '#fff', N) + t(180, 182, 'stool waits', 12, N, 'm') + t(180, 200, 'in the rectum', 12, N, 'm') + ar(232, 187, 242, 187) +
    rc(242, 160, 100, 54, '#fff', O) + t(292, 182, 'out at anus:', 12, N, 'm') + t(292, 200, 'egestion', 12, O, 'm', 1) +
    t(180, 240, 'Fibre in fruits and vegetables helps', 12, G, 'm'));

  var T5 = (function () {
    var b = t(180, 24, 'Different animals, different ways', 14, N, 'm', 1) + rc(12, 34, 162, 216, '#fff', N) + rc(186, 34, 162, 216, '#fff', N) + t(93, 56, 'Cow: a ruminant', 13, G, 'm', 1) + t(267, 56, 'Bird: no teeth', 13, G, 'm', 1);
    var L = ['1 quick chew, swallow', '2 rumen: part digested', '3 back to mouth (cud)', '4 chewed well again'];
    for (var i = 0; i < 4; i++) { b += t(20, 84 + 34 * i, L[i], 12); if (i < 3) b += ar(30, 91 + 34 * i, 30, 105 + 34 * i); }
    b += t(93, 216, 'rumination', 13, O, 'm', 1) + t(93, 236, 'chews ~8 hours a day', 12, N, 'm');
    b += ci(267, 142, 36, '#ffe3cf') + '<circle cx="267" cy="142" r="36" fill="none" stroke="#b5651d" stroke-width="9"/>' + ci(255, 135, 6, '#9aa3b2') + ci(276, 130, 5, '#9aa3b2') + ci(280, 152, 6, '#9aa3b2') + ci(258, 156, 5, '#9aa3b2') + ci(267, 144, 4, Y) + ci(250, 147, 3, Y) + ci(271, 160, 3, Y) +
      t(267, 80, 'grit = small stones', 12, N, 'm') + ld(267, 85, 275, 126) + ar(212, 142, 228, 142) + ar(322, 142, 306, 142) + t(267, 204, 'gizzard', 13, O, 'm', 1) + t(267, 224, 'walls squeeze', 12, N, 'm') + t(267, 240, 'and grind the food', 12, N, 'm');
    return S(360, 260, 'A cow chews its food twice; a bird grinds food in its gizzard with grit', B1, b);
  })();

  var T6 = S(360, 260, 'Breathing in: diaphragm moves down, chest gets bigger. Breathing out: diaphragm moves up', B2,
    t(95, 26, 'Breathing in', 14, G, 'm', 1) + t(265, 26, 'Breathing out', 14, R, 'm', 1) + ln(180, 36, 180, 250, '#c9d3ea', 1.5) +
    pa('M38 185 V108 Q38 72 95 72 Q152 72 152 108 V185', 'none', N, 2, ' stroke-dasharray="5 4"') + el(68, 128, 25, 38, '#f7b6c2', R) + el(122, 128, 25, 38, '#f7b6c2', R) +
    pa('M95 44 V86 M95 86 L74 98 M95 86 L116 98', 'none', K, 6, RND) + pa('M38 185 Q95 172 152 185', 'none', O, 5, RND) +
    ar(72, 40, 72, 64) + t(64, 56, 'air in', 12, O, 'e') + ar(95, 188, 95, 208) + t(95, 226, 'diaphragm moves down', 12, N, 'm') + t(95, 244, 'ribs move up and out', 12, N, 'm') +
    pa('M215 185 V112 Q215 80 265 80 Q315 80 315 112 V185', 'none', N, 2, ' stroke-dasharray="5 4"') + el(244, 126, 18, 30, '#f7b6c2', R) + el(286, 126, 18, 30, '#f7b6c2', R) +
    pa('M265 44 V88 M265 88 L248 98 M265 88 L282 98', 'none', K, 6, RND) + pa('M215 185 Q265 150 315 185', 'none', O, 5, RND) +
    ar(242, 64, 242, 40) + t(234, 56, 'air out', 12, O, 'e') + ar(265, 208, 265, 180) + t(265, 226, 'diaphragm moves up', 12, N, 'm') + t(265, 244, 'ribs move down and in', 12, N, 'm'));

  var T7 = S(360, 260, 'Oxygen passes from an alveolus into the blood and carbon dioxide passes out', B1,
    t(180, 24, 'Gas exchange in an alveolus', 14, N, 'm', 1) + rc(97, 36, 16, 30, '#cfe6fa', K, 3) + ar(105, 34, 105, 62, N) +
    pa('M23 150 Q45 184 105 186', 'none', '#8a6fc9', 14, RND) + pa('M105 186 Q165 184 187 150', 'none', R, 14, RND) + ci(105, 117, 55, '#e8f4ff', K) +
    t(105, 100, 'alveolus', 12, N, 'm', 1) + t(105, 116, '(air sac)', 12, N, 'm') + ar(122, 136, 142, 172, G, 3) + ar(66, 174, 84, 140, O, 3) +
    t(200, 70, 'fresh air fills it', 12) + ln(194, 66, 115, 50) + ar(200, 106, 222, 106, G, 3) + t(228, 110, 'O₂ into the blood', 12, G) + ar(200, 134, 222, 134, O, 3) + t(228, 138, 'CO₂ out of blood', 12, O) +
    ld(215, 172, 186, 158) + t(219, 176, 'blood vessel', 12) + rc(10, 216, 340, 30, '#fff', O) + t(180, 236, 'Glucose + Oxygen → Carbon dioxide + Water + Energy', 12, N, 'm'));

  var T8 = (function () {
    var b = t(180, 26, 'Three ways to exchange gases', 14, N, 'm', 1), H = ['Lungs', 'Gills', 'Moist skin'], C = [R, K, G], L = [['humans, cows', 'birds, lizards', 'snakes', 'frog on land'], ['fish', 'tadpoles'], ['earthworms', 'frog in water']];
    for (var i = 0; i < 3; i++) { var x = 10 + 116 * i; b += rc(x, 40, 108, 208, '#fff', C[i]) + t(x + 54, 62, H[i], 13, C[i], 'm', 1); for (var j = 0; j < L[i].length; j++) b += t(x + 54, 150 + 20 * j, L[i][j], 12, N, 'm'); }
    b += el(52, 102, 11, 20, '#f7b6c2', R) + el(76, 102, 11, 20, '#f7b6c2', R) + pa('M64 74 V86 M64 86 L56 92 M64 86 L72 92', 'none', K, 4, RND) +
      el(176, 102, 28, 13, K, N) + pa('M204 102 L220 90 V114 Z', K, N) + ci(160, 98, 2.5, N) + pa('M170 92 Q164 102 170 112', 'none', R, 3) +
      pa('M254 108 Q266 88 280 104 T308 100 T334 98', 'none', '#c98a6b', 9, RND);
    return S(360, 260, 'Animals exchange gases through lungs, gills or moist skin', B2, b);
  })();

  /* ---------- infographics (800 x 520) ---------- */
  var P1 = (function () {
    function lab(x, y, a, name, d1, d2) { return t(x, y, name, 16, N, a, 1) + (d1 ? t(x, y + 20, d1, 15, '#333', a) : '') + (d2 ? t(x, y + 40, d2, 15, '#333', a) : ''); }
    var b = t(400, 40, 'Journey of food through the alimentary canal', 24, N, 'm', 1) +
      pa('M398 272 Q370 290 372 320 V365 H455 V388 H350 V411 H455 V434 H335', 'none', '#f2a0a0', 14, RND) +
      pa('M320 452 V335 H490 V440 Q490 468 450 468 H410 V504', 'none', '#c98a6b', 24, ' stroke-linejoin="round"') + ci(410, 510, 5, N) +
      el(425, 302, 45, 10, Y, N) + pa('M290 200 Q340 180 392 205 Q385 245 340 250 Q295 250 290 200 Z', '#a8553a', N) +
      ln(400, 100, 400, 192, '#e58f6b', 14) + pa('M400 188 Q470 180 482 230 Q486 282 430 286 Q402 286 396 264 Q424 256 422 226 Q420 202 400 204 Z', '#ffb98a', N) + el(400, 88, 30, 14, '#f7a8a8', N) +
      lab(226, 84, 'e', '1 Mouth', 'chewing; saliva on starch') + ld(232, 80, 370, 88) +
      lab(226, 204, 'e', 'Liver', 'makes bile;', 'food does not enter it') + ld(232, 200, 302, 214) +
      lab(226, 372, 'e', '4 Small intestine', 'about 6 m; food digested,', 'nutrients absorbed') + ld(232, 368, 352, 388) +
      lab(226, 480, 'e', '7 Anus', 'waste leaves: egestion') + ld(232, 476, 402, 508) +
      lab(574, 134, '', '2 Food pipe (oesophagus)', 'wave-like push to stomach') + ld(568, 130, 408, 140) +
      lab(574, 204, '', '3 Stomach', 'juice, acid and mucus;', 'protein digestion starts') + ld(568, 200, 478, 222) +
      lab(574, 290, '', 'Pancreas', 'sends pancreatic juice') + ld(568, 286, 468, 300) +
      lab(574, 356, '', '5 Large intestine', 'about 1.5 m; absorbs water') + ld(568, 352, 502, 372) +
      lab(574, 446, '', '6 Rectum', 'stores the stool') + ld(568, 442, 424, 490);
    return S(800, 520, 'Labelled human digestive system showing the path of food from mouth to anus', B2, b);
  })();

  var P2 = (function () {
    var H = ['1 Mouth', '2 Stomach', '3 Small intestine', '4 Large intestine'], C = [R, O, G, '#8a5a2b'],
      L = [['Teeth crush food', '(mechanical', 'digestion)', 'Saliva:', 'starch → sugar', 'Food gets moist,', 'easy to swallow'],
        ['Walls churn food', 'Digestive juice:', 'protein broken', 'Acid: kills many', 'harmful bacteria', 'Mucus: protects', 'the lining'],
        ['Bile (from liver):', 'fat → tiny droplets', 'Pancreatic juice:', 'carbohydrate,', 'protein, fat', 'Intestinal juice:', 'finishes the job', 'Nutrients → blood'],
        ['Absorbs water', 'and some salts', 'Waste becomes', 'semi-solid stool', 'Rectum stores it', 'Anus: egestion']],
      E = ['soft, moist lump', 'semi-liquid mass', 'nutrients absorbed', 'semi-solid waste'];
    var b = t(400, 42, 'Who digests what? Four stops for your food', 24, N, 'm', 1);
    for (var i = 0; i < 4; i++) {
      var x = 20 + 195 * i; b += rc(x, 66, 175, 330, '#fff', C[i], 14) + rc(x, 66, 175, 40, C[i], '', 14) + t(x + 87, 93, H[i], 17, '#fff', 'm', 1);
      for (var j = 0; j < L[i].length; j++) b += t(x + 10, 134 + 30 * j, L[i][j], 15, /:$/.test(L[i][j]) ? C[i] : '#222', '', /:$/.test(L[i][j]));
      if (i < 3) b += ar(x + 177, 230, x + 194, 230, N, 3);
      b += rc(x, 408, 175, 34, B1, C[i], 17) + t(x + 87, 431, E[i], 15, N, 'm', 1);
    }
    b += t(400, 474, 'Bile and pancreatic juice are basic: they neutralise the acid coming from the stomach.', 15, N, 'm') + t(400, 500, 'The same wave-like squeezing moves food all along the canal.', 15, O, 'm');
    return S(800, 520, 'Four panels showing what is digested in the mouth, stomach, small intestine and large intestine', B1, b);
  })();

  var P3 = (function () {
    var b = t(400, 40, 'The path of air and how we breathe', 24, N, 'm', 1), y, i;
    b += el(200, 298, 52, 78, '#f7b6c2', R) + el(320, 298, 52, 78, '#f7b6c2', R);
    for (i = 0; i < 3; i++) { y = 250 + 35 * i; b += pa('M150 ' + y + ' Q200 ' + (y - 14) + ' 250 ' + y + ' M270 ' + y + ' Q320 ' + (y - 14) + ' 370 ' + y, 'none', N, 3, ' opacity=".3"'); }
    b += pa('M260 208 L215 245 M260 208 L305 245', 'none', K, 9, RND) + pa('M215 245 L192 288 M215 245 L226 298 M305 245 L330 288 M305 245 L298 298', 'none', K, 4, RND) +
      rc(252, 120, 16, 90, '#cfe6fa', K, 3) + rc(253, 94, 14, 26, '#ffd9b8', K, 3);
    for (i = 0; i < 5; i++) b += ln(252, 135 + 15 * i, 268, 135 + 15 * i, K, 2);
    b += pa('M250 62 Q260 54 270 62 L274 88 Q260 96 246 88 Z', '#f3c9a5', N) + ci(255, 88, 2.5, N) + ci(265, 88, 2.5, N) +
      ci(334, 304, 7, '#fff', N) + ci(346, 312, 7, '#fff', N) + ci(336, 320, 7, '#fff', N) + ci(348, 327, 7, '#fff', N) +
      pa('M140 408 Q260 372 380 408', 'none', O, 6, RND) +
      t(128, 92, 'Nostrils', 15, N, 'e', 1) + ld(132, 88, 247, 84) + t(128, 166, 'Windpipe', 15, N, 'e', 1) + ld(132, 162, 252, 162) + t(128, 256, 'Rib cage', 15, N, 'e', 1) + ld(132, 252, 152, 250) + t(128, 424, 'Diaphragm', 15, O, 'e', 1) + ld(132, 418, 160, 404) +
      t(392, 112, 'Nasal passage', 15, N, '', 1) + ld(388, 108, 268, 106) + t(392, 256, 'Lung', 15, N, '', 1) + ld(388, 252, 367, 262) + t(392, 336, 'Alveoli', 15, N, '', 1) + ld(388, 332, 354, 322) +
      t(260, 458, 'Hair and mucus in the nose trap dust:', 15, N, 'm') + t(260, 480, 'breathe through the nose.', 15, G, 'm', 1);
    var A = [['Breathing in (inhalation)', G, '#eaf7f0', ['• Ribs move up and outwards', '• Diaphragm moves down', '• Space in the chest grows', '• Air is drawn into the lungs']], ['Breathing out (exhalation)', R, '#fdeeee', ['• Ribs move down and inwards', '• Diaphragm moves up', '• Space in the chest shrinks', '• Air is pushed out']]];
    for (i = 0; i < 2; i++) { y = 70 + 215 * i; b += rc(515, y, 270, 195, A[i][2], A[i][1], 14) + t(527, y + 30, A[i][0], 17, A[i][1], '', 1); for (var j = 0; j < 4; j++) b += t(527, y + 62 + 27 * j, A[i][3][j], 15, '#222'); b += i ? ar(760, y + 180, 760, y + 150, R, 3) : ar(760, y + 150, 760, y + 180, G, 3); }
    return S(800, 520, 'Labelled human respiratory system with the steps of breathing in and breathing out', B2, b);
  })();

  var P4 = S(800, 520, 'Oxygen and carbon dioxide in inhaled and exhaled air, the lime water test and the word equation for respiration', B1,
    t(400, 40, 'What changes in the air we breathe?', 24, N, 'm', 1) +
    t(40, 84, 'Oxygen', 18, G, '', 1) + t(40, 118, 'inhaled', 15) + rc(120, 100, 210, 24, G, '', 4) + t(338, 118, 'nearly 21%', 15, N, '', 1) + t(40, 152, 'exhaled', 15) + rc(120, 134, 165, 24, '#8fd0b0', '', 4) + t(293, 152, 'nearly 16–17%', 15, N, '', 1) +
    t(40, 200, 'Carbon dioxide', 18, R, '', 1) + t(40, 234, 'inhaled', 15) + rc(120, 216, 3, 24, R, '', 0) + t(131, 234, 'nearly 0.04%', 15, N, '', 1) + t(40, 268, 'exhaled', 15) + rc(120, 250, 45, 24, R, '', 4) + t(173, 268, 'nearly 4–5%', 15, N, '', 1) +
    t(40, 312, 'Not all the oxygen is used up.', 15, N) + t(40, 336, 'Exhaled air has more carbon dioxide.', 15, N) +
    ln(470, 70, 470, 345, '#c9d3ea', 2) + t(630, 84, 'Lime water test', 18, N, 'm', 1) +
    tube(560, 104, 236, 150, '#cdeafb', 26) + tube(700, 104, 236, 150, '#efece0', 26) + ln(566, 92, 566, 228, '#888', 4) + ln(706, 92, 706, 228, '#888', 4) + ci(556, 200, 4, '#fff', K) + ci(572, 180, 3, '#fff', K) + ci(696, 200, 4, '#fff', '#aaa') + ci(712, 180, 3, '#fff', '#aaa') +
    t(560, 290, 'A: room air', 15, N, 'm', 1) + t(560, 312, '(pichkari)', 15, N, 'm') + t(560, 336, 'stays clear', 15, K, 'm', 1) + t(700, 290, 'B: breath', 15, N, 'm', 1) + t(700, 312, '(blown with straw)', 15, N, 'm') + t(700, 336, 'turns milky', 15, R, 'm', 1) +
    rc(20, 362, 760, 138, '#fff', O, 14) + t(400, 394, 'Respiration, inside the body:', 16, O, 'm', 1) + t(400, 432, 'Glucose + Oxygen → Carbon dioxide + Water + Energy', 22, N, 'm', 1) +
    t(400, 468, 'Breathing is a physical process. Respiration is a chemical process.', 15, '#222', 'm') + t(400, 490, 'We need both to stay alive.', 15, G, 'm'));

  var P5 = (function () {
    var b = t(400, 40, 'Same job, different body parts', 24, N, 'm', 1) + t(20, 80, 'Breaking down food', 17, O, '', 1) + t(20, 296, 'Exchanging gases', 17, O, '', 1);
    var A = [['Human', '🧒', G, ['Teeth crush the food.', 'One stomach, then the', 'small intestine.']], ['Cow (a ruminant)', '🐄', G, ['Swallows grass quickly.', 'Brings it back as cud', 'and chews it again.']], ['Bird', '🐦', G, ['No teeth at all.', 'The gizzard grinds food', 'with swallowed grit.']],
      ['Lungs', '🐘', R, ['Humans, cows, elephants,', 'birds, lizards, snakes.', 'They take in air.']], ['Gills', '🐟', K, ['Fish and tadpoles.', 'They use oxygen that is', 'dissolved in water.']], ['Moist skin', '', '#8a5a2b', ['Earthworms.', 'Also frogs, when they', 'stay in water.']]];
    for (var i = 0; i < 6; i++) { var x = 20 + 260 * (i % 3), y = i < 3 ? 92 : 308, a = A[i]; b += rc(x, y, 240, 150, '#fff', a[2], 14) + t(x + 14, y + 32, a[0], 17, a[2], '', 1) + (a[1] ? t(x + 226, y + 40, a[1], 30, N, 'e') : ''); for (var j = 0; j < 3; j++) b += t(x + 14, y + 68 + 26 * j, a[3][j], 15, '#222'); }
    b += pa('M700 334 Q712 318 724 334 T748 334', 'none', '#c98a6b', 8, RND) + t(400, 492, 'A frog changes: the tadpole uses gills; the adult uses lungs on land and skin in water.', 15, N, 'm', 1);
    return S(800, 520, 'How humans, cows and birds break down food, and how animals breathe with lungs, gills or moist skin', B2, b);
  })();

  /* ---------- lab data ---------- */
  var STOPS = [
    { n: 'Mouth', x: 160, y: 30, q: 'The bite of roti is in the mouth. What happens here?', o: ['Teeth crush it and saliva starts changing starch into sugar', 'Acid kills germs and protein starts to break down', 'Water is absorbed and stool is formed'], a: 0, tell: 'Teeth crush and chew the roti (mechanical digestion). Saliva makes it moist and starts breaking starch into sugar.' },
    { n: 'Food pipe', x: 160, y: 70, q: 'The soft, moist lump is swallowed. How does it reach the stomach?', o: ['The lungs blow it down with air', 'The walls squeeze and relax in a wave-like motion', 'Saliva carries it down like a river'], a: 1, tell: 'The walls of the food pipe contract and relax in a wave-like motion. The same kind of movement pushes food along the whole canal.' },
    { n: 'Stomach', x: 185, y: 122, q: 'The stomach walls churn the food. What does the stomach add to it?', o: ['Bile and pancreatic juice', 'Only saliva', 'Digestive juice, acid and mucus'], a: 2, tell: 'The juice breaks down proteins. The acid helps and also kills many harmful bacteria. Mucus protects the stomach lining. The food becomes a semi-liquid mass.' },
    { n: 'Small intestine', x: 163, y: 202, q: 'Now the food enters the small intestine, about 6 m long. What is the main thing that happens here?', o: ['Most water is absorbed and stool is stored', 'Food is digested further and nutrients pass into the blood', 'The food is sent back to the mouth to be chewed again'], a: 1, tell: 'Bile from the liver, pancreatic juice and the intestinal juice break the food into simpler forms. Finger-like projections pass the nutrients into the blood.' },
    { n: 'Large intestine', x: 165, y: 162, q: 'Undigested food moves on. What does the large intestine do?', o: ['Absorbs water and some salts', 'Makes bile', 'Breaks starch into sugar'], a: 0, tell: 'It absorbs water and some salts, so the waste becomes semi-solid stool. It is only about 1.5 m long, but wider than the small intestine.' },
    { n: 'Rectum and anus', x: 160, y: 272, q: 'Where is the stool kept until the body is ready to pass it out?', o: ['In the stomach', 'In the rectum', 'In the liver'], a: 1, tell: 'The rectum stores the stool. It leaves the body through the anus. This is called egestion.' }
  ];
  var JL = [['mouth', 190, 34, '', 0], ['food pipe', 172, 74, '', 1], ['stomach', 224, 126, '', 2], ['small intestine', 92, 206, 'e', 3], ['large intestine', 236, 200, '', 4], ['rectum, anus', 174, 284, '', 5]];
  function jsvg(i) {
    var s = STOPS[i], b = '<g transform="translate(50 0)">' + pa('M172 146 V178 H200 V194 H126 V210 H200 V226 H110', 'none', '#f2a0a0', 10, RND) + pa('M106 236 V162 H222 V238 Q222 254 190 254 H160 V284', 'none', '#c98a6b', 14, ' stroke-linejoin="round"') +
      ln(160, 40, 160, 100, '#e58f6b', 10) + el(185, 122, 32, 24, '#ffb98a', N) + el(160, 30, 22, 10, '#f7a8a8', N) + ln(95, 202, 128, 202, N, 1.5);
    for (var k = 0; k < JL.length; k++) b += t(JL[k][1], JL[k][2], JL[k][0], 12, k === i ? O : N, JL[k][3], k === i);
    b += '<circle cx="' + s.x + '" cy="' + s.y + '" r="8" fill="' + O + '" stroke="#fff" stroke-width="2"><animate attributeName="r" values="7;11;7" dur="1.2s" repeatCount="indefinite"/></circle></g>';
    return S(400, 300, 'Model of the alimentary canal. The food is now at: ' + s.n, B2, b, 'width:100%;max-width:560px;display:block;margin:auto');
  }
  var SETS = {
    breathe: { bins: ['Lungs', 'Gills', 'Moist skin'], items: [['🐄 Cow', 0], ['🐦 Sparrow', 0], ['🐘 Elephant', 0], ['🐍 Snake', 0], ['🦎 Lizard', 0], ['🐟 Fish', 1], ['Tadpole', 1], ['Earthworm', 2], ['🐸 Frog sitting on land', 0], ['🐸 Frog staying in water', 2]], tip: 'Animals that live on land mostly use lungs. Fish and tadpoles use gills to take oxygen dissolved in water. Earthworms use moist skin, and so does a frog while it stays in water.' },
    eat: { bins: ['Sucks nectar from flowers', 'Swallows whole animals it hunts', 'Chews the cud (ruminant)', 'Grinds food in a gizzard'], items: [['🐝 Bee', 0], ['🐍 Python', 1], ['🐄 Cow', 2], ['🐃 Buffalo', 2], ['🐐 Goat', 2], ['🐔 Hen', 3], ['🕊️ Pigeon', 3]], tip: 'Ruminants swallow grass quickly, then bring it back to the mouth and chew it well. Birds have no teeth, so the gizzard grinds the food, often with grit.' }
  };

  window.SCI7 = {
    id: 'ch9',
    big: 'Food and air keep every animal alive. <b>Digestion</b> breaks food into simple forms the body can absorb, and <b>respiration</b> uses oxygen to release energy from that food.',
    learn: [
      'How food travels through the alimentary canal, from mouth to anus.',
      'What saliva, stomach juice, bile and pancreatic juice do to food.',
      'How the small intestine absorbs nutrients and the large intestine absorbs water.',
      'Why cows chew the cud and how birds manage without teeth.',
      'How we breathe in and out, and what the diaphragm and ribs do.',
      'What happens in the alveoli, and how breathing differs from respiration.',
      'How fish, frogs and earthworms exchange gases.'
    ],
    facts: [['🧵', 'about 6 m', 'length of your small intestine'], ['🐄', '8 hours', 'a cow spends chewing each day'], ['🌬️', '21% → 16–17%', 'oxygen in inhaled and exhaled air'], ['📏', '1.5 m', 'length of the large intestine']],
    topics: [
      { id: 'mouth', icon: '👄', name: 'Digestion begins in the mouth', idea: 'Food contains complex components such as carbohydrate, protein and fat. They must be broken into simpler forms before the body can use them. This happens in a long tube called the alimentary canal, and it starts in the mouth.',
        points: ['Teeth crush and chew food into fine pieces: this is <b>mechanical digestion</b>.', 'Saliva moistens food and breaks <b>starch into sugar</b>.', 'That is why chapati or rice tastes sweet if you chew it for long.', 'Iodine turns starch blue-black, so it can show whether starch is still there.', 'Brush twice a day and rinse your mouth after meals.'],
        svg: T1, tryit: 'Chew a small piece of plain chapati or a little boiled rice slowly for 30 to 60 seconds before swallowing. Notice how the taste changes.',
        ask: ['Why does chewed boiled rice give little or no blue-black colour with iodine?', 'Saliva has already broken most of the starch into sugar. Iodine gives the blue-black colour only with starch, so little or no colour appears.'] },
      { id: 'stomach', icon: '🥣', name: 'Food pipe and stomach', idea: 'The tongue pushes the soft, chewed food into the food pipe (oesophagus). Its walls squeeze and relax in a wave-like motion and push the food into the stomach. The stomach churns the food and mixes it with its secretion.',
        points: ['The wave-like movement happens all along the alimentary canal.', 'Stomach <b>digestive juice</b> breaks down proteins.', '<b>Acid</b> helps break down proteins and kills many harmful bacteria.', '<b>Mucus</b> protects the stomach lining from the acid.', 'Food leaves the stomach as a semi-liquid mass.'],
        svg: T2, tryit: 'Squeeze a marble or a small ball through a long sock or a cloth tube by pressing just behind it with your fingers. This is how the food pipe moves food.',
        ask: ['Can food reach the stomach if you swallow while lying down?', 'Yes. Food does not just fall down. The walls of the food pipe push it along by contracting and relaxing, so it reaches the stomach anyway. (Still, sit up to eat: it is safer.)'] },
      { id: 'small', icon: '🧵', name: 'Small intestine: digest and absorb', idea: 'The small intestine is almost 6 metres long, the longest part of the alimentary canal. Here the food is broken into its simplest forms, and the nutrients pass into the blood.',
        points: ['The <b>liver</b> makes <b>bile</b>. Bile is mildly basic: it neutralises the acid from the stomach and breaks fat into tiny droplets.', 'The <b>pancreas</b> makes pancreatic juice. It acts on carbohydrates, proteins and fats.', 'The wall of the small intestine adds its own digestive juice.', 'Thousands of finger-like projections increase the surface for <b>absorption</b>.', 'Blood carries the nutrients to all parts of the body.'],
        svg: T3, tryit: 'Dip a flat handkerchief and a fluffy towel of the same size in water and see which soaks up more. The towel has many tiny loops, like the finger-like projections.',
        ask: ['Food never passes through the liver or the pancreas. So how do they help digestion?', 'They send their juices (bile and pancreatic juice) into the small intestine, where these juices act on the food.'] },
      { id: 'large', icon: '🚽', name: 'Large intestine and egestion', idea: 'Food that is not digested moves into the large intestine. It is about 1.5 metres long, shorter than the small intestine but wider. It absorbs water and some salts, and the waste leaves the body.',
        points: ['After water is absorbed, the waste becomes semi-solid: this is <b>stool</b>.', 'Stool is stored in the <b>rectum</b>, the lower part of the large intestine.', 'Passing stool out through the anus is called <b>egestion</b>.', 'Fibre from fruits, vegetables and whole grains makes stool easier to pass.', 'Helpful bacteria live here. Curd, buttermilk and other fermented foods are good for them.'],
        svg: T4, tryit: 'For one day, list everything you eat. Tick the foods rich in fibre (fruits, vegetables, whole grains, millets) and the fermented foods (curd, buttermilk, idli).',
        ask: ['The large intestine is shorter than the small intestine. Why is it called large?', 'Because it is wider. The names describe the width of the tube, not its length.'] },
      { id: 'others', icon: '🐄', name: 'Do all animals digest the same way?', idea: 'No. Animals eat different foods, so their alimentary canals differ. Grass-eaters such as cows and buffaloes chew their food twice. Birds have no teeth, so a strong chamber grinds the food for them.',
        points: ['Cows swallow grass after chewing it only a little. It is partly digested in the stomach.', 'The partly digested food comes back to the mouth and is chewed slowly: this is <b>rumination</b>.', 'Such animals are called <b>ruminants</b>.', 'Birds have a <b>gizzard</b>. Its walls contract and relax to break food, often with grit (small stones) the bird swallows.', 'Bees and sunbirds suck nectar; a python swallows its prey.'],
        svg: T5, tryit: 'Watch a cow, buffalo or goat that is sitting quietly (from a safe distance). Is its jaw moving even though it is not grazing? Watch a hen or pigeon pecking at the ground too.',
        ask: ['Why do hens and pigeons peck at tiny stones?', 'Birds have no teeth. The swallowed grit helps the gizzard grind the food into small pieces.'] },
      { id: 'breathe', icon: '🫁', name: 'How we breathe', idea: 'Taking air in (inhaling) and letting it out (exhaling) is called breathing. Air enters through the nostrils, goes through the nasal passages and the windpipe, and reaches the two lungs. Inside the lungs the tubes branch again and again and end in tiny sacs called alveoli.',
        points: ['Hair and mucus in the nose trap dust, so breathe through your nose.', 'Breathing in: ribs move up and outwards, the <b>diaphragm</b> moves down, the chest space grows and air enters.', 'Breathing out: ribs move down and inwards, the diaphragm moves up, the space shrinks and air is pushed out.', 'The rib cage protects the lungs.', 'In the bottle model, the balloons are the lungs and the rubber sheet is the diaphragm.'],
        svg: T6, tryit: 'Sit still and count your breaths for one minute. Then do 20 jumps on the spot and count again for one minute. Also place your hands on your ribs and feel them move as you breathe deeply.',
        ask: ['Why do you breathe faster after running?', 'Your body needs more energy while running, so it needs more oxygen and must remove more carbon dioxide. Faster breathing does both.'] },
      { id: 'respire', icon: '⚡', name: 'Gas exchange and respiration', idea: 'The alveoli have thin walls and are surrounded by fine blood vessels. Oxygen passes from the alveoli into the blood, and carbon dioxide passes from the blood into the alveoli. In the body, oxygen helps break down glucose to release energy. This is respiration.',
        points: ['Glucose + Oxygen → Carbon dioxide + Water + Energy', 'Inhaled air has nearly 21% oxygen and 0.04% carbon dioxide.', 'Exhaled air has nearly 16–17% oxygen and 4–5% carbon dioxide.', 'Exhaled air turns lime water milky, which shows it has more carbon dioxide.', '<b>Breathing</b> is a physical process; <b>respiration</b> is a chemical process.', 'The heart pumps blood through blood vessels to carry oxygen and nutrients: the circulatory system.'],
        svg: T7,
        ask: ['Is it correct to say "we breathe in oxygen and breathe out carbon dioxide"?', 'Not quite. We breathe in air, which is only about 21% oxygen. The air we breathe out still has 16–17% oxygen, with more carbon dioxide than before.'] },
      { id: 'animals', icon: '🐟', name: 'Do all animals breathe the same way?', idea: 'Different animals have different body parts for exchanging gases, suited to where they live. Land animals such as birds, cows, lizards and snakes have lungs. Fish have gills. Earthworms use their moist skin.',
        points: ['<b>Gills</b> are rich in blood vessels. They exchange gases with the water around them.', 'Fish use the oxygen that is dissolved in water.', 'A tadpole breathes through gills.', 'An adult frog uses lungs on land and its skin when it stays in water.', 'An earthworm exchanges gases through its moist skin.'],
        svg: T8, tryit: 'If there is a fish tank at home or school, watch the flaps on the sides of a fish head. Count how many times they open in half a minute.',
        ask: ['Why can a frog live both on land and in water?', 'It can exchange gases in two ways: with lungs on land and through its skin when it stays in water. Its young one, the tadpole, uses gills.'] }
    ],
    pics: [
      { title: 'Journey of food', svg: P1, cap: 'Seven stops from mouth to anus, with the liver and pancreas helping from the side.' },
      { title: 'Who digests what?', svg: P2, cap: 'What happens to food at each of the four main stops.' },
      { title: 'The path of air', svg: P3, cap: 'From nostrils to alveoli, and what the ribs and diaphragm do.' },
      { title: 'Inhaled and exhaled air', svg: P4, cap: 'The numbers, the lime water test and the word equation for respiration.' },
      { title: 'Same job, different body parts', svg: P5, cap: 'How different animals break down food and exchange gases.' }
    ],
    labs: [
      { id: 'journey', icon: '🫓', title: 'Follow a bite of roti', desc: 'Travel with the food through a model of the alimentary canal. At each stop, predict what happens, then check.',
        html: function () { return '<div class="j-stage"></div><div class="j-q" style="margin-top:10px"></div>'; },
        init: function (root) {
          var st = root.querySelector('.j-stage'), qb = root.querySelector('.j-q'), i = 0, pick = -1, score = 0;
          function draw() {
            if (i >= STOPS.length) {
              st.innerHTML = '';
              qb.innerHTML = '<div class="oc-good"><b>Journey complete: ' + score + ' of ' + STOPS.length + ' right on the first try.</b><br>Order to remember: mouth → food pipe → stomach → small intestine → large intestine → rectum → anus.</div><div class="oc-ctl"><button type="button" class="s7-btn" data-j="again">Start again</button></div>';
              return;
            }
            var s = STOPS[i], h = '<div class="oc-note"><b>Stop ' + (i + 1) + ' of ' + STOPS.length + ': ' + s.n + '.</b> ' + s.q + '</div><div class="oc-ctl">';
            for (var k = 0; k < s.o.length; k++) h += '<button type="button" class="s7-chipx' + (pick < 0 ? '' : k === s.a ? ' ok' : k === pick ? ' no' : '') + '" data-o="' + k + '"' + (pick < 0 ? '' : ' disabled') + '>' + s.o[k] + '</button>';
            h += '</div>';
            if (pick >= 0) h += '<div class="' + (pick === s.a ? 'oc-good' : 'oc-alert') + '"><b>' + (pick === s.a ? 'Yes. ' : 'Not quite. ') + '</b>' + s.tell + '</div><div class="oc-ctl"><button type="button" class="s7-btn on" data-j="next">' + (i + 1 < STOPS.length ? 'Move the food on →' : 'See my result →') + '</button></div>';
            st.innerHTML = jsvg(i); qb.innerHTML = h;
          }
          root.addEventListener('click', function (e) {
            var b = e.target.closest ? e.target.closest('[data-o],[data-j]') : null; if (!b) return;
            if (b.getAttribute('data-o') !== null) { if (pick >= 0) return; pick = +b.getAttribute('data-o'); if (pick === STOPS[i].a) score++; }
            else if (b.getAttribute('data-j') === 'next') { i++; pick = -1; }
            else { i = 0; pick = -1; score = 0; }
            draw();
          });
          draw();
        } },
      { id: 'model', icon: '🎈', title: 'Breathing model', desc: 'A model of the bottle-and-balloon activity. Pull the rubber sheet down and up, or let it breathe at two speeds.',
        html: function () {
          return '<div class="oc-note"><b>Predict first:</b> when the rubber sheet is pulled <b>down</b>, the balloons will…</div><div class="oc-ctl b-pred"><button type="button" class="s7-chipx" data-p="0">fill with air</button><button type="button" class="s7-chipx" data-p="1">get smaller</button><button type="button" class="s7-chipx" data-p="2">stay the same</button></div><div class="b-pmsg"></div>' +
            '<div class="b-stage" style="margin:8px 0"></div><div class="oc-ctl"><label>Pull the rubber sheet down</label><input type="range" class="b-range" min="0" max="100" value="0" style="flex:1;min-width:160px" aria-label="How far the rubber sheet is pulled down"></div>' +
            '<div class="oc-ctl"><label>Or let it breathe</label><button type="button" class="s7-btn" data-rate="18">At rest</button><button type="button" class="s7-btn" data-rate="40">After running</button><button type="button" class="s7-btn" data-rate="0">Stop</button></div><div class="oc-note b-msg"></div>' +
            '<p class="oc-small">This is a model. The breathing speeds are examples: count your own breaths for one minute at rest and after exercise to get your real numbers.</p>';
        },
        init: function (root) {
          var st = root.querySelector('.b-stage'), rg = root.querySelector('.b-range'), msg = root.querySelector('.b-msg'), pm = root.querySelector('.b-pmsg'), p = 0, dir = 0, rate = 0, t0 = null, count = 0, running = false;
          var raf = window.requestAnimationFrame || function (f) { return setTimeout(function () { f(Date.now()); }, 30); };
          function draw() {
            var d = p * 45, rx = 10 + 20 * p, ry = 14 + 26 * p, b = '<g transform="translate(0 34)">' + pa('M130 20 V50 Q70 60 70 95 V222 H230 V95 Q230 60 170 50 V20 Z', '#eef6ff') + pa('M130 20 V50 Q70 60 70 95 V222 M170 20 V50 Q230 60 230 95 V222', 'none', N, 3) +
              pa('M150 6 V100 M150 100 L116 122 M150 100 L184 122', 'none', '#7d8799', 6, RND) + el(112, 120 + ry, rx.toFixed(1), ry.toFixed(1), '#f7b6c2', R) + el(188, 120 + ry, rx.toFixed(1), ry.toFixed(1), '#f7b6c2', R) +
              pa('M70 222 Q150 ' + (222 + 2 * d).toFixed(1) + ' 230 222', 'none', O, 5, RND) + ci(150, (222 + d).toFixed(1), 6, O, '#fff') +
              (dir > 0 ? ar(150, -24, 150, 2, G, 3) + t(162, -8, 'air in', 12, G, '', 1) : dir < 0 ? ar(150, 2, 150, -24, R, 3) + t(162, -8, 'air out', 12, R, '', 1) : '') +
              t(255, 46, 'Space inside the bottle', 12, N, '', 1) + rc(255, 54, (40 + 110 * p).toFixed(0), 14, K, '', 4) +
              t(255, 100, 'Balloons = lungs', 12) + t(255, 120, 'Rubber sheet = diaphragm', 12) + t(255, 140, 'Bottle = chest', 12) + t(255, 160, 'Tube = windpipe', 12) +
              t(255, 200, dir > 0 ? 'Breathing in' : dir < 0 ? 'Breathing out' : 'Move the slider', 14, dir > 0 ? G : dir < 0 ? R : N, '', 1) + '</g>';
            st.innerHTML = S(430, 320, 'Model of breathing: a bottle with two balloons and a rubber sheet', B2, b, 'width:100%;max-width:560px;display:block;margin:auto');
            msg.innerHTML = rate ? 'Breathing <b>' + rate + ' times a minute</b> in this model. Breaths so far: <b>' + count + '</b>. Watch how the sheet and balloons move together.' :
              dir > 0 ? 'Sheet down → more space inside → air rushes <b>in</b> and the balloons fill. This is inhalation.' : dir < 0 ? 'Sheet up → less space inside → air is pushed <b>out</b> and the balloons shrink. This is exhalation.' : 'Pull the slider to move the rubber sheet, or choose a breathing speed.';
          }
          function tick(ts) {
            if (!rate || !document.body.contains(root)) { running = false; return; }
            if (t0 === null) t0 = ts;
            var T = 60000 / rate, ph = ((ts - t0) % T) / T;
            p = (1 - Math.cos(2 * Math.PI * ph)) / 2; dir = ph < 0.5 ? 1 : -1; count = Math.floor((ts - t0) / T); rg.value = Math.round(p * 100); draw(); raf(tick);
          }
          function setRate(r) {
            rate = r; t0 = null; count = 0;
            var bs = root.querySelectorAll('[data-rate]'); for (var k = 0; k < bs.length; k++) bs[k].className = 's7-btn' + (r && +bs[k].getAttribute('data-rate') === r ? ' on' : '');
            if (!r) dir = 0;
            if (r && !running) { running = true; raf(tick); }
            draw();
          }
          rg.addEventListener('input', function () { if (rate) setRate(0); var v = +rg.value / 100; dir = v > p ? 1 : v < p ? -1 : dir; p = v; draw(); });
          root.addEventListener('click', function (e) {
            var b = e.target.closest ? e.target.closest('[data-rate],[data-p]') : null; if (!b) return;
            if (b.getAttribute('data-rate') !== null) return setRate(+b.getAttribute('data-rate'));
            var v = +b.getAttribute('data-p'), cs = root.querySelectorAll('[data-p]');
            for (var k = 0; k < cs.length; k++) cs[k].className = 's7-chipx' + (k === 0 ? ' ok' : k === v ? ' no' : '');
            pm.innerHTML = '<div class="' + (v === 0 ? 'oc-good' : 'oc-alert') + '">' + (v === 0 ? '<b>Good prediction.</b> ' : '<b>Test it and see.</b> ') + 'Pulling the sheet down makes more space inside the bottle, so air enters and the balloons fill. Now move the slider to check.</div>';
          });
          draw();
        } },
      { id: 'lime', icon: '🧪', title: 'What do we breathe out?', desc: 'A model of the lime water test. Predict which test tube turns milky, then send air into both and compare.',
        html: function () {
          return '<div class="oc-note"><b>Predict first:</b> room air goes into tube A, breath from the mouth goes into tube B. Which lime water turns milky?</div><div class="oc-ctl"><button type="button" class="s7-chipx" data-p="0">Only A</button><button type="button" class="s7-chipx" data-p="1">Only B</button><button type="button" class="s7-chipx" data-p="2">Both the same</button><button type="button" class="s7-chipx" data-p="3">Neither</button></div>' +
            '<div class="l-stage" style="margin:8px 0"></div><div class="oc-ctl"><button type="button" class="s7-btn" data-t="a">Push room air into A</button><button type="button" class="s7-btn" data-t="b">Blow breath into B</button><button type="button" class="s7-btn" data-t="r">Reset</button></div><div class="l-msg"></div>' +
            '<p class="oc-small">In school this activity is shown by the teacher. Lime water must not be tasted or sucked up through the straw.</p>';
        },
        init: function (root) {
          var st = root.querySelector('.l-stage'), msg = root.querySelector('.l-msg'), a = 0, b = 0, pred = -1, last = '';
          function mix(f) { return 'rgb(' + Math.round(190 + 40 * f) + ',' + Math.round(230 - 4 * f) + ',' + Math.round(251 - 37 * f) + ')'; }
          function bub(x) { return ci(x - 8, 150, 4, '#fff', '#8fa3bf') + ci(x + 12, 130, 3, '#fff', '#8fa3bf') + ci(x - 2, 112, 3, '#fff', '#8fa3bf'); }
          function draw() {
            var f = Math.min(1, b / 6), s = t(200, 26, 'Lime water in two test tubes', 14, N, 'm', 1) + tube(120, 52, 168, 96, mix(0), 26) + tube(280, 52, 168, 96, mix(f), 26) +
              (f > 0 ? '<path d="M254 96 V168 a26 26 0 0 0 52 0 V96 Z" fill="#fff" opacity="' + (0.5 * f).toFixed(2) + '"/>' + pa('M254 52 V168 a26 26 0 0 0 52 0 V52', 'none', N) : '') +
              ln(128, 36, 128, 170, '#7d8799', 4) + ln(288, 36, 288, 170, '#7d8799', 4) + (last === 'a' ? bub(120) : last === 'b' ? bub(280) : '') +
              t(120, 214, 'A: room air', 12, N, 'm', 1) + t(120, 231, 'puffs: ' + a, 12, N, 'm') + t(120, 248, 'clear', 12, K, 'm', 1) +
              t(280, 214, 'B: breath', 12, N, 'm', 1) + t(280, 231, 'puffs: ' + b, 12, N, 'm') + t(280, 248, f === 0 ? 'clear' : f < 1 ? 'getting cloudy' : 'milky', 12, f === 0 ? K : R, 'm', 1);
            st.innerHTML = S(400, 262, 'Two test tubes of lime water. Tube A gets room air, tube B gets exhaled air', B1, s, 'width:100%;max-width:560px;display:block;margin:auto');
            var cs = root.querySelectorAll('[data-p]'), done = a >= 6 && b >= 6;
            for (var k = 0; k < cs.length; k++) cs[k].className = 's7-chipx' + (done ? (k === 1 ? ' ok' : k === pred ? ' no' : '') : k === pred ? ' sel' : '');
            msg.innerHTML = done ? '<div class="oc-good"><b>Result: only B turned milky.</b> ' + (pred === 1 ? 'Your prediction was right. ' : pred < 0 ? '' : 'Your prediction was different. ') + 'Lime water turns milky when it reacts with carbon dioxide. Exhaled air has nearly 4–5% carbon dioxide, while the air we inhale has only about 0.04%. So exhaled air has more carbon dioxide than inhaled air.</div>' :
              '<div class="oc-note">' + (pred < 0 ? 'Choose your prediction, then ' : 'Now ') + 'give each tube at least 6 puffs of air. A: ' + a + ', B: ' + b + '.</div>';
          }
          root.addEventListener('click', function (e) {
            var x = e.target.closest ? e.target.closest('[data-t],[data-p]') : null; if (!x) return;
            if (x.getAttribute('data-p') !== null) { if (!(a >= 6 && b >= 6)) pred = +x.getAttribute('data-p'); }
            else { var k = x.getAttribute('data-t'); if (k === 'a') { a++; last = 'a'; } else if (k === 'b') { b++; last = 'b'; } else { a = 0; b = 0; pred = -1; last = ''; } }
            draw();
          });
          draw();
        } },
      { id: 'match', icon: '🐸', title: 'Which animal does what?', desc: 'Sort the animals by how they breathe, then by how they eat. Tap an animal, then tap its box.',
        html: function () {
          return '<div class="oc-ctl"><label>Choose a round</label><button type="button" class="s7-btn on" data-m="breathe">How does it breathe?</button><button type="button" class="s7-btn" data-m="eat">How does it eat?</button><button type="button" class="s7-btn" data-m="reset">Start again</button></div>' +
            '<p class="oc-small">Tap an animal to pick it up, then tap the box where it belongs.</p><div class="s7-drop m-items"></div><div class="m-bins"></div><div class="m-msg" style="margin-top:8px"></div>';
        },
        init: function (root) {
          var itemsEl = root.querySelector('.m-items'), binsEl = root.querySelector('.m-bins'), msgEl = root.querySelector('.m-msg'), mode = 'breathe', sel, where, wrong, ever, msg;
          function start() { var n = SETS[mode].items.length; sel = -1; where = []; wrong = []; ever = []; msg = ''; for (var k = 0; k < n; k++) { where.push(-1); wrong.push(false); ever.push(false); } }
          function draw() {
            var S0 = SETS[mode], h = '', left = 0, k, b;
            for (k = 0; k < S0.items.length; k++) if (where[k] < 0) { left++; h += '<button type="button" class="s7-chipx' + (sel === k ? ' sel' : wrong[k] ? ' no' : '') + '" data-i="' + k + '">' + S0.items[k][0] + '</button>'; }
            itemsEl.innerHTML = h || '<span class="oc-small">All the animals are placed.</span>';
            h = '';
            for (b = 0; b < S0.bins.length; b++) {
              h += '<button type="button" class="s7-drop" data-b="' + b + '" style="width:100%;margin-top:8px;font:inherit;background:#fff;cursor:pointer;text-align:left"><b style="width:100%;color:#0E3A8A">' + S0.bins[b] + '</b>';
              for (k = 0; k < S0.items.length; k++) if (where[k] === b) h += '<span class="s7-chipx ok">' + S0.items[k][0] + '</span>';
              h += '</button>';
            }
            binsEl.innerHTML = h;
            if (!left) { var miss = 0; for (k = 0; k < ever.length; k++) if (ever[k]) miss++; msgEl.innerHTML = '<div class="oc-good"><b>All placed: ' + (ever.length - miss) + ' of ' + ever.length + ' right on the first try.</b> ' + S0.tip + '</div>'; }
            else msgEl.innerHTML = msg;
            var ms = root.querySelectorAll('[data-m]'); for (k = 0; k < ms.length; k++) ms[k].className = 's7-btn' + (ms[k].getAttribute('data-m') === mode ? ' on' : '');
          }
          root.addEventListener('click', function (e) {
            var x = e.target.closest ? e.target.closest('[data-m],[data-i],[data-b]') : null; if (!x) return;
            var m = x.getAttribute('data-m'), i = x.getAttribute('data-i'), b = x.getAttribute('data-b');
            if (m !== null) { if (m !== 'reset') mode = m; start(); }
            else if (i !== null) { sel = sel === +i ? -1 : +i; msg = sel < 0 ? '' : '<div class="oc-note">Now tap the box for <b>' + SETS[mode].items[sel][0] + '</b>.</div>'; }
            else if (sel < 0) { msg = '<div class="oc-note">Tap an animal first.</div>'; }
            else if (SETS[mode].items[sel][1] === +b) { where[sel] = +b; wrong[sel] = false; msg = '<div class="oc-good"><b>Right.</b> ' + SETS[mode].items[sel][0] + ' goes in "' + SETS[mode].bins[+b] + '".</div>'; sel = -1; }
            else { wrong[sel] = true; ever[sel] = true; msg = '<div class="oc-alert"><b>Not that box.</b> Think about where ' + SETS[mode].items[sel][0] + ' lives and what its body has, then try another box.</div>'; sel = -1; }
            draw();
          });
          start(); draw();
        } }
    ],
    quiz: [
      { q: 'Which is the correct path of food through the alimentary canal?', o: ['Mouth → stomach → food pipe → small intestine → large intestine → anus', 'Mouth → food pipe → stomach → small intestine → large intestine → anus', 'Mouth → food pipe → small intestine → stomach → large intestine → anus', 'Mouth → food pipe → stomach → large intestine → small intestine → anus'], a: 1, why: 'Food goes from the mouth down the food pipe to the stomach, then through the small intestine and the large intestine, and waste leaves at the anus.', l: 1 },
      { q: 'Riya chews a piece of plain chapati for a full minute and it starts to taste sweet. Why?', o: ['Chapati contains a lot of sugar that melts slowly', 'Teeth squeeze sweet juice out of the wheat', 'Saliva breaks the starch in chapati into sugar', 'Stomach acid comes up into the mouth'], a: 2, why: 'Chapati contains starch. Saliva has a digestive juice that breaks starch into sugar, so the food begins to taste sweet.', l: 2 },
      { q: 'Iodine solution is added to boiled rice in a test tube and it turns blue-black. What does this show?', o: ['Starch is present', 'Sugar is present', 'Protein is present', 'Saliva is present'], a: 0, why: 'Iodine gives a blue-black colour with starch. Boiled rice that has not been chewed still has its starch.', l: 1 },
      { q: 'Crushing and chewing food into fine pieces with the teeth is called', o: ['absorption', 'egestion', 'rumination', 'mechanical digestion'], a: 3, why: 'Breaking food into smaller pieces without changing what it is made of is mechanical digestion. It happens in the mouth.', l: 1 },
      { q: 'How does food move down the food pipe to the stomach?', o: ['It is sucked down by the stomach', 'The walls of the food pipe contract and relax in a wave-like motion', 'It is pushed by the air we breathe in', 'It slides down only because it is wet'], a: 1, why: 'The walls gently contract and relax in a wave-like motion. The same kind of movement pushes food along the whole alimentary canal.', l: 1 },
      { q: 'What protects the lining of the stomach from its own acid?', o: ['Bile', 'Saliva', 'Mucus', 'Pancreatic juice'], a: 2, why: 'The stomach secretes digestive juice, acid and mucus. The mucus covers the lining and protects it from the acid.', l: 1 },
      { q: 'Which food component does the digestive juice of the stomach break down?', o: ['Proteins', 'Starch', 'Fibre', 'Water'], a: 0, why: 'The stomach juice breaks proteins into simpler components, and the acid helps in this.', l: 1 },
      { q: 'Spot the mistake: "The liver makes bile. Bile is acidic and it digests starch."', o: ['The liver does not make bile', 'Bile is made in the stomach', 'Nothing is wrong', 'Bile is mildly basic and it breaks fats into tiny droplets'], a: 3, why: 'Bile from the liver is mildly basic. It neutralises the acid coming from the stomach and breaks fats into tiny droplets so they are easier to digest.', l: 3 },
      { q: 'Why does the inner lining of the small intestine have thousands of finger-like projections?', o: ['To push food forward faster', 'To increase the surface area for absorbing nutrients', 'To kill harmful bacteria', 'To store undigested food'], a: 1, why: 'More surface means more nutrients can pass into the blood at the same time. The blood then carries them around the body.', l: 1 },
      { q: 'The small intestine is about 6 m long and the large intestine about 1.5 m. Why is the shorter one called "large"?', o: ['It is wider', 'It holds more blood', 'It digests larger pieces of food', 'It was discovered first'], a: 0, why: 'The large intestine is wider than the small intestine. The names tell us about width, not length.', l: 2 },
      { q: 'What is the main job of the large intestine?', o: ['To break down proteins', 'To make pancreatic juice', 'To absorb water and some salts from undigested food', 'To chew the food again'], a: 2, why: 'By absorbing water and some salts it turns the waste into semi-solid stool, which is stored in the rectum.', l: 1 },
      { q: 'Passing stool out of the body through the anus is called', o: ['digestion', 'absorption', 'respiration', 'egestion'], a: 3, why: 'Egestion is the removal of undigested waste (stool) from the body through the anus.', l: 1 },
      { q: 'A buffalo is sitting under a tree. It is not grazing, but its jaws keep moving. What is it doing?', o: ['Breathing through its mouth', 'Chewing partly digested food brought back from its stomach', 'Grinding small stones in its gizzard', 'Making saliva to cool down'], a: 1, why: 'This is rumination. Ruminants swallow grass quickly, and later bring the partly digested food back to the mouth to chew it well.', l: 2 },
      { q: 'Birds have no teeth. Where is their food broken into small pieces?', o: ['In the gizzard, often with the help of grit', 'In the beak', 'In the lungs', 'In the rumen'], a: 0, why: 'The walls of the gizzard contract and relax to break the food, often helped by small stones (grit) that the bird swallows.', l: 1 },
      { q: 'What happens when you breathe in?', o: ['Ribs move down and in, diaphragm moves up', 'Ribs move up and out, diaphragm moves up', 'Ribs move up and out, diaphragm moves down', 'Ribs stay still, lungs pull air in by themselves'], a: 2, why: 'Both movements make the space inside the chest bigger, so air is drawn into the lungs.', l: 1 },
      { q: 'In the bottle-and-balloon model of breathing, what does the rubber sheet stand for?', o: ['The lungs', 'The windpipe', 'The rib cage', 'The diaphragm'], a: 3, why: 'Pulling the sheet down makes the balloons (lungs) fill, just as the diaphragm moving down lets air into the lungs.', l: 1 },
      { q: 'Air blown from the mouth turns lime water milky, but room air pushed in with a pichkari does not. What does this tell us?', o: ['Exhaled air has no oxygen', 'Exhaled air has more carbon dioxide than inhaled air', 'Room air has no carbon dioxide at all', 'Lime water turns milky with oxygen'], a: 1, why: 'Lime water turns milky when it reacts with carbon dioxide. Exhaled air has nearly 4–5% carbon dioxide; inhaled air has only about 0.04%.', l: 2 },
      { q: 'Anu says "We inhale air." Shanu says "We inhale only oxygen." Who is right?', o: ['Anu: inhaled air is a mixture with nearly 21% oxygen', 'Shanu: the nose lets in only oxygen', 'Both are right', 'Neither: we inhale carbon dioxide'], a: 0, why: 'We breathe in air, which is a mixture of gases. Only about 21% of it is oxygen, and the exhaled air still has 16–17% oxygen.', l: 2 },
      { q: 'Where does oxygen pass from the air into the blood?', o: ['In the nostrils', 'In the windpipe', 'In the alveoli', 'In the diaphragm'], a: 2, why: 'Alveoli are tiny balloon-like sacs with thin walls, surrounded by fine blood vessels. Oxygen passes into the blood and carbon dioxide passes out.', l: 1 },
      { q: 'Which sentence shows the difference between breathing and respiration correctly?', o: ['They are two names for the same thing', 'Breathing happens in animals and respiration only in plants', 'Breathing releases energy and respiration moves air', 'Breathing moves air in and out; respiration breaks down glucose with oxygen to release energy'], a: 3, why: 'Breathing is a physical process. Respiration is a chemical process: glucose + oxygen → carbon dioxide + water + energy.', l: 2 },
      { q: 'How does a tadpole breathe, and how does the adult frog breathe?', o: ['Tadpole: lungs; adult: gills', 'Tadpole: gills; adult: lungs on land and skin in water', 'Both use only gills', 'Both use only moist skin'], a: 1, why: 'Frogs use different body parts at different stages of life. This helps them live both in water and on land.', l: 1 },
      { q: 'Why is it better to breathe through the nose than through the mouth?', o: ['Hair and mucus in the nose trap dust and dirt', 'The nose adds extra oxygen to the air', 'The mouth cannot take in air', 'Air from the nose skips the windpipe'], a: 0, why: 'Tiny hair and mucus in the nasal passages trap dust and dirt, so cleaner air goes on to the lungs.', l: 1 },
      { q: 'Rohan swallows a bite of banana while lying on his side. Will the food still reach his stomach?', o: ['No, food can only fall straight down', 'Yes, the walls of the food pipe push it along', 'Only if he drinks water straight after', 'Yes, the air he breathes in pushes it'], a: 1, why: 'Food does not simply fall. The walls of the food pipe contract and relax in a wave-like motion and push it to the stomach.', l: 2 },
      { q: 'Meera finds it hard to pass stool. Her doctor tells her to eat more fruits, vegetables and whole grains. How do these foods help?', o: ['They are rich in fibre, which makes stool easier to pass', 'They make more acid in the stomach', 'They are digested fully in the mouth', 'They stop the stomach from churning'], a: 0, why: 'Fruits, vegetables and whole grains are rich in fibre. Fibre makes stool easier to pass.', l: 2 },
      { q: 'After running a race, Arjun breathes much faster than when he sits still. Why?', o: ['His lungs have become smaller', 'Running adds more oxygen to the air around him', 'His body needs more oxygen for energy and must remove more carbon dioxide', 'His diaphragm stops moving while he runs'], a: 2, why: 'Running needs more energy. The body needs more oxygen and has more carbon dioxide to remove, and faster breathing does both.', l: 2 },
      { q: 'In a fish tank, the flaps on the sides of a fish head keep opening and closing. What is the fish doing?', o: ['Chewing its food', 'Swallowing grit for its gizzard', 'Pushing out stool', 'Exchanging gases through its gills, using oxygen dissolved in water'], a: 3, why: 'Fish have gills, which are rich in blood vessels. They take in oxygen dissolved in water and give out carbon dioxide.', l: 2 },
      { q: 'Iodine is added to two test tubes. Tube A has boiled rice. Tube B has boiled rice that was chewed well first. A turns blue-black and B shows almost no change. Which conclusion fits best?', o: ['Chewing adds starch to the rice', 'Iodine does not work on wet food', 'Saliva has changed most of the starch in tube B into sugar', 'Teeth remove the colour from iodine'], a: 2, why: 'Iodine turns blue-black only with starch. In tube B saliva has already broken most of the starch into sugar, so there is little starch left to show.', l: 3 },
      { q: 'Food coming from the stomach is acidic. In the small intestine it meets bile and pancreatic juice, which are basic. What must happen when they mix?', o: ['The acid from the stomach is neutralised', 'The food becomes even more acidic', 'The food turns back into starch', 'The juices stop working'], a: 0, why: 'A basic juice neutralises an acid. Bile and pancreatic juice neutralise the acid coming from the stomach.', l: 3 },
      { q: 'Imagine a small intestine with a smooth inner wall and no finger-like projections. What would most likely happen?', o: ['Food could not enter it at all', 'Much less of the digested food would pass into the blood', 'Much more water would be absorbed', 'Saliva would stop breaking starch'], a: 1, why: 'The projections give a large surface for absorption. A smooth wall has far less surface, so fewer nutrients would be absorbed.', l: 3 },
      { q: 'For one day, a person’s large intestine absorbs much less water than usual. What will the stool be like?', o: ['Harder and drier than usual', 'Full of starch', 'Just the same as usual', 'Loose and watery'], a: 3, why: 'The large intestine absorbs water and makes the waste semi-solid. If less water is absorbed, more water stays in the stool.', l: 3 },
      { q: 'Tara writes: “Starch: digestion starts in the mouth. Protein: digestion starts in the stomach. Fat: digested in the large intestine.” Which part must be corrected?', o: ['Starch: its digestion starts in the stomach', 'Protein: its digestion starts in the mouth', 'Fat: bile and pancreatic juice act on it in the small intestine', 'Nothing needs to be corrected'], a: 2, why: 'Bile breaks fat into tiny droplets and pancreatic juice acts on it, both in the small intestine. The large intestine only absorbs water and some salts.', l: 3 },
      { q: 'In the bottle-and-balloon model, Dev pushes the rubber sheet up into the bottle. What happens, and which step of breathing does it show?', o: ['The balloons fill up: breathing in', 'The balloons shrink: breathing out', 'The balloons fill up: breathing out', 'The balloons shrink: breathing in'], a: 1, why: 'Pushing the sheet up leaves less space in the bottle, so air is pushed out of the balloons. This is like the diaphragm moving up when we breathe out.', l: 3 },
      { q: '100 parts of inhaled air have nearly 21 parts of oxygen. The same air, when exhaled, has nearly 16–17 parts of oxygen. About how much oxygen did the body take up?', o: ['About 4 to 5 parts', 'All 21 parts', 'About 16 to 17 parts', 'About 37 parts'], a: 0, why: '21 − 17 = 4 and 21 − 16 = 5. The body takes up only about 4 to 5 parts; the rest of the oxygen is breathed out again.', l: 3 },
      { q: 'A muscle in your leg needs glucose and oxygen to release energy. How do both reach it?', o: ['Glucose comes down the windpipe and oxygen down the food pipe', 'Both are made inside the muscle', 'Glucose comes from the large intestine and oxygen through the skin', 'Blood carries both: glucose absorbed in the small intestine and oxygen taken in at the alveoli'], a: 3, why: 'Nutrients pass into the blood in the small intestine and oxygen passes into the blood in the alveoli. The blood then carries both around the body.', l: 3 },
      { q: 'A fish taken out of water cannot get the oxygen it needs, yet a frog can sit on land for hours. Which explanation fits best?', o: ['Fish do not need oxygen at all', 'Frogs store oxygen in a gizzard', 'Gills take up oxygen dissolved in water, while the frog has lungs for breathing air', 'Air has much less oxygen than water'], a: 2, why: 'Gills exchange gases with the water around them. A frog on land uses its lungs, which take oxygen from air.', l: 3 }
    ],
    cards: [
      ['Order of the alimentary canal', 'Mouth → food pipe → stomach → small intestine → large intestine → anus'],
      ['What does saliva do?', 'Moistens food and breaks starch into sugar'],
      ['Three things in the stomach secretion', 'Digestive juice, acid and mucus'],
      ['Bile: made where, does what?', 'Made by the liver. Neutralises acid and breaks fats into tiny droplets'],
      ['Where are most nutrients absorbed?', 'In the small intestine, through finger-like projections, into the blood'],
      ['Job of the large intestine', 'Absorbs water and some salts; waste becomes stool'],
      ['Egestion', 'Passing stool out of the body through the anus'],
      ['Rumination', 'Bringing partly digested food back to the mouth to chew it again (cows, buffaloes, goats)'],
      ['Gizzard', 'Chamber in birds that grinds food, often with swallowed grit'],
      ['Breathing in: ribs and diaphragm', 'Ribs move up and out; diaphragm moves down; air enters'],
      ['Word equation for respiration', 'Glucose + Oxygen → Carbon dioxide + Water + Energy'],
      ['How do fish, earthworms and frogs exchange gases?', 'Fish: gills. Earthworm: moist skin. Frog: lungs on land, skin in water (tadpole: gills)']
    ],
    words: [
      ['Absorption', 'Digested nutrients passing from the small intestine into the blood.'],
      ['Alimentary canal', 'The long tube from mouth to anus in which food is digested.'],
      ['Alveoli', 'Tiny balloon-like air sacs in the lungs where gases are exchanged.'],
      ['Bile', 'A mildly basic juice made by the liver. It neutralises acid and breaks fats into tiny droplets.'],
      ['Breathing', 'Taking air into the lungs (inhaling) and sending it out (exhaling). A physical process.'],
      ['Diaphragm', 'A dome-shaped muscle below the lungs that moves down when we breathe in and up when we breathe out.'],
      ['Digestion', 'Breaking complex food components into simpler forms inside the body.'],
      ['Egestion', 'Removing undigested waste (stool) from the body through the anus.'],
      ['Gills', 'Body parts of fish and tadpoles, rich in blood vessels, that exchange gases with water.'],
      ['Gizzard', 'A chamber in birds whose walls grind food, often with grit.'],
      ['Mechanical digestion', 'Breaking food into fine pieces by crushing and chewing.'],
      ['Oesophagus (food pipe)', 'The long, flexible tube that carries food from the mouth to the stomach.'],
      ['Respiration', 'The chemical process in which oxygen helps break down glucose to release energy.'],
      ['Rumination', 'Bringing partly digested food back from the stomach to the mouth to chew it again.'],
      ['Saliva', 'The watery juice in the mouth that moistens food and breaks starch into sugar.'],
      ['Stool', 'Semi-solid waste formed in the large intestine after water is absorbed.'],
      ['Windpipe', 'The tube that carries air from the nasal passages towards the lungs.']
    ],
    mistakes: [
      'Breathing and respiration are the same → breathing only moves air in and out; respiration is the chemical breakdown of glucose with oxygen to release energy.',
      'We breathe in only oxygen and breathe out only carbon dioxide → we breathe in air (about 21% oxygen) and breathe out air that still has 16–17% oxygen and more carbon dioxide.',
      'The small intestine is the shorter one → it is about 6 m long; it is called small because it is narrower than the large intestine.',
      'Food passes through the liver and the pancreas → food never enters them; they send bile and pancreatic juice into the small intestine.',
      'Digestion happens only in the stomach → it starts in the mouth, continues in the stomach and most of it is finished in the small intestine.',
      'The lungs pull air in by themselves → the ribs and the diaphragm change the space in the chest, and that moves air in and out.'
    ]
  };
})();
