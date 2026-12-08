/* Science Studio Class 7, Chapter 6: Adolescence: A Stage of Growth and Change. Data for science7_core.js. */
(function () {
  var NAVY = '#0E3A8A', OR = '#FF6B0A', GR = '#1F8B5C', RED = '#C23A3A', SKY = '#5AA9E6', YEL = '#F7C948';
  var F = ' font-family="Plus Jakarta Sans, Arial, sans-serif"';
  function S(w, h, label, bg, body) { return '<svg viewBox="0 0 ' + w + ' ' + h + '" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="' + label + '"' + F + '><rect width="' + w + '" height="' + h + '" rx="16" fill="' + bg + '"/>' + body + '</svg>'; }
  function T(x, y, s, z, c, a, b) { return '<text x="' + x + '" y="' + y + '" font-size="' + (z || 12) + '" fill="' + (c || NAVY) + '"' + (a ? ' text-anchor="' + a + '"' : '') + (b ? ' font-weight="700"' : '') + '>' + s + '</text>'; }
  function B(x, y, w, h, f, rx, st, sw) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (rx === undefined ? 10 : rx) + '" fill="' + f + '"' + (st ? ' stroke="' + st + '" stroke-width="' + (sw || 2) + '"' : '') + '/>'; }
  function C(x, y, r, f, st, sw) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + f + '"' + (st ? ' stroke="' + st + '" stroke-width="' + (sw || 2) + '"' : '') + '/>'; }
  function L(x1, y1, x2, y2, c, w) { return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + (c || NAVY) + '" stroke-width="' + (w || 2) + '" stroke-linecap="round"/>'; }
  function AR(x1, y1, x2, y2, c, w) {
    c = c || OR; var a = Math.atan2(y2 - y1, x2 - x1), h = 9, r = function (n) { return Math.round(n * 10) / 10; };
    return L(x1, y1, x2, y2, c, w || 3) + '<path d="M' + x2 + ' ' + y2 + ' L' + r(x2 - h * Math.cos(a - 0.5)) + ' ' + r(y2 - h * Math.sin(a - 0.5)) + ' L' + r(x2 - h * Math.cos(a + 0.5)) + ' ' + r(y2 - h * Math.sin(a + 0.5)) + ' Z" fill="' + c + '"/>';
  }
  function E(x, y, e, z) { return '<text x="' + x + '" y="' + y + '" font-size="' + z + '" text-anchor="middle">' + e + '</text>'; }
  function ring(cx, cy, r, dot) { var s = '', i, a; for (i = 0; i < 28; i++) { a = (i / 28) * 2 * Math.PI - Math.PI / 2; s += C(Math.round(cx + r * Math.cos(a)), Math.round(cy + r * Math.sin(a)), dot, i < 5 ? RED : SKY); } return s; }
  function mix(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }

  /* ---------- topic pictures (360 x 260) ---------- */
  var tStages = (function () {
    var xs = [40, 110, 180, 250, 320], em = ['👶', '🧒', '🧑', '👩', '👵'], nm = ['Infancy', 'Childhood', 'Adolescence', 'Adulthood', 'Old age'], s = T(180, 30, 'Stages of human life', 15, NAVY, 'middle', 1) + L(40, 100, 320, 100, SKY, 4), i;
    for (i = 0; i < 5; i++) s += C(xs[i], 100, i === 2 ? 30 : 24, '#fff', i === 2 ? OR : NAVY, i === 2 ? 4 : 2) + E(xs[i], i === 2 ? 112 : 109, em[i], i === 2 ? 32 : 26) + T(xs[i], 152, nm[i], 12, i === 2 ? OR : NAVY, 'middle', 1);
    s += '<path d="M146 164 v8 h68 v-8" fill="none" stroke="' + OR + '" stroke-width="2"/>' + T(180, 190, 'about 10 to 19 years', 13, OR, 'middle', 1);
    s += B(20, 204, 320, 44, '#fff', 10, '#d5def5', 1) + T(180, 222, 'Each person moves through the stages', 12, NAVY, 'middle') + T(180, 239, 'at their own pace.', 12, NAVY, 'middle');
    return S(360, 260, 'Five stages of human life with adolescence, about 10 to 19 years, highlighted', '#f4f7ff', s);
  })();
  var tChanges = (function () {
    var it = [['📏', 'Grows taller', 'quickly'], ['💪', 'More weight', 'and strength'], ['🗣️', 'Voice', 'changes'], ['🧴', 'Oily skin,', 'pimples'], ['✨', 'New body', 'hair'], ['🧔', 'Facial hair', 'in boys']], s = T(180, 28, 'Changes you can see', 15, NAVY, 'middle', 1), i, x, y;
    for (i = 0; i < 6; i++) { x = 20 + (i % 3) * 110; y = 40 + Math.floor(i / 3) * 94; s += B(x, y, 100, 86, '#fff', 12, i === 5 ? SKY : '#d5def5', 2) + E(x + 50, y + 34, it[i][0], 26) + T(x + 50, y + 58, it[i][1], 12, NAVY, 'middle', 1) + T(x + 50, y + 74, it[i][2], 12, NAVY, 'middle', 1); }
    s += T(180, 246, 'Timing differs for everyone. That is normal.', 12, OR, 'middle', 1);
    return S(360, 260, 'Six visible changes of adolescence: height, weight and strength, voice, pimples, body hair and facial hair in boys', '#fff8ef', s);
  })();
  var tCycle = S(360, 260, 'A ring of 28 dots showing one menstrual cycle; the first five dots are red for the days of menstruation', '#f4f7ff',
    T(180, 28, 'The menstrual cycle', 15, NAVY, 'middle', 1) + C(105, 140, 82, '#fff', '#d5def5', 1) + ring(105, 140, 68, 5) +
    T(105, 136, '28 to 30', 17, NAVY, 'middle', 1) + T(105, 154, 'days', 13, NAVY, 'middle') +
    C(208, 76, 6, RED) + T(220, 80, 'Period:', 12, RED, '', 1) + T(220, 96, '3 to 7 days', 12, NAVY) +
    C(208, 126, 6, SKY) + T(220, 130, 'Rest of the cycle', 12, NAVY, '', 1) +
    L(204, 148, 346, 148, '#d5def5', 1) + T(204, 170, 'Healthy range:', 12, NAVY, '', 1) + T(204, 186, '21 to 35 days', 12, NAVY) +
    T(204, 212, 'Stops naturally at', 12, NAVY, '', 1) + T(204, 228, '45 to 55 years', 12, NAVY) + T(105, 246, 'One cycle, then it repeats', 12, OR, 'middle', 1));
  var tFeel = (function () {
    var rows = [['🎭', 'Mood swings', 'Talk to a trusted adult'], ['🔥', 'Strong emotions', 'Music, dance or sports'], ['💗', 'More sensitive', 'Kindness, social work'], ['🔍', 'New curiosity', 'Explore, create, invent']], s = T(180, 26, 'Feelings and good ways to use them', 14, NAVY, 'middle', 1) + T(86, 46, 'Change', 12, OR, 'middle', 1) + T(265, 46, 'Positive way', 12, GR, 'middle', 1), i, y;
    for (i = 0; i < 4; i++) { y = 54 + i * 50; s += B(14, y, 144, 40, '#fff', 20, OR, 2) + E(34, y + 27, rows[i][0], 18) + T(50, y + 25, rows[i][1], 12, NAVY, '', 1) + AR(162, y + 20, 180, y + 20, NAVY, 2) + B(186, y, 160, 40, '#eaf7f0', 20, GR, 2) + T(266, y + 25, rows[i][2], 12, NAVY, 'middle'); }
    return S(360, 260, 'Four emotional changes of adolescence, each matched with a positive way to handle it', '#fff8ef', s);
  })();
  var tHealthy = S(360, 260, 'A balanced plate in four parts with a glass of milk, next to three habits: balanced diet, daily hygiene, play and exercise', '#f4f7ff',
    T(180, 28, 'Three habits for healthy growth', 15, NAVY, 'middle', 1) +
    '<path d="M105 145 L105 70 A75 75 0 0 1 180 145 Z" fill="#FBE39A"/><path d="M105 145 L180 145 A75 75 0 0 1 105 220 Z" fill="#FFCFA8"/><path d="M105 145 L105 220 A75 75 0 0 1 30 145 Z" fill="#BFE5CF"/><path d="M105 145 L30 145 A75 75 0 0 1 105 70 Z" fill="#F6C1C1"/>' + C(105, 145, 75, 'none', NAVY, 3) +
    E(135, 116, '🍚', 22) + T(135, 134, 'Grains', 12, NAVY, 'middle', 1) + E(135, 176, '🥚', 22) + T(135, 194, 'Protein', 12, NAVY, 'middle', 1) +
    E(75, 176, '🥬', 22) + T(75, 194, 'Veg', 12, NAVY, 'middle', 1) + E(75, 116, '🍌', 22) + T(75, 134, 'Fruit', 12, NAVY, 'middle', 1) +
    E(105, 248, '🥛', 20) + T(122, 246, 'plus milk or curd', 12, NAVY, '', 1) +
    B(200, 62, 148, 44, '#fff', 12, OR, 2) + E(220, 91, '🍽️', 20) + T(238, 89, 'Balanced diet', 12, NAVY, '', 1) +
    B(200, 120, 148, 44, '#fff', 12, SKY, 2) + E(220, 149, '🧼', 20) + T(238, 147, 'Daily hygiene', 12, NAVY, '', 1) +
    B(200, 178, 148, 44, '#fff', 12, GR, 2) + E(220, 207, '🏃', 20) + T(238, 205, 'Play, exercise', 12, NAVY, '', 1));
  var tSocial = (function () {
    var d = ['Be respectful, kind', 'Think before posting', 'Protect privacy', 'Tell a trusted adult'], n = ['Photos to strangers', 'Spreading rumours', 'Sharing passwords', 'Hiding bullying'], s = T(180, 28, 'Social media: dos and don’ts', 15, NAVY, 'middle', 1) + B(12, 42, 164, 206, '#eaf7f0', 14, GR, 2) + B(184, 42, 164, 206, '#fdeeee', 14, RED, 2) + T(94, 66, '👍 Do', 14, GR, 'middle', 1) + T(266, 66, '👎 Don’t', 14, RED, 'middle', 1), i;
    for (i = 0; i < 4; i++) s += B(18, 78 + i * 41, 152, 33, '#fff', 8) + T(24, 99 + i * 41, '✓ ' + d[i], 12, NAVY) + B(190, 78 + i * 41, 152, 33, '#fff', 8) + T(196, 99 + i * 41, '✗ ' + n[i], 12, NAVY);
    return S(360, 260, 'Two lists for social media: four things to do and four things not to do', '#f4f7ff', s);
  })();
  var tNo = (function () {
    var it = [['🚬', 'Tobacco, gutka, beedi'], ['🍺', 'Alcohol'], ['💊', 'Illegal drugs']], s = T(180, 28, 'Learn to say NO', 15, NAVY, 'middle', 1) + '<polygon points="60,62 110,62 145,97 145,147 110,182 60,182 25,147 25,97" fill="' + RED + '" stroke="#fff" stroke-width="4"/>' + T(85, 137, 'NO', 40, '#fff', 'middle', 1), i, y;
    for (i = 0; i < 3; i++) { y = 62 + i * 42; s += B(158, y, 194, 34, '#fff', 10, '#f0c9c9', 2) + E(176, y + 24, it[i][0], 18) + T(194, y + 22, it[i][1], 12, NAVY, '', 1) + L(164, y + 6, 188, y + 28, RED, 3); }
    s += B(20, 200, 320, 46, '#fff', 12, OR, 2) + T(180, 219, 'Say NO the first time and every time.', 13, OR, 'middle', 1) + T(180, 237, 'De-addiction helpline: 14446', 12, NAVY, 'middle', 1);
    return S(360, 260, 'A red stop sign saying NO beside tobacco, alcohol and illegal drugs, each crossed out', '#fff8ef', s);
  })();
  var tHorm = (function () {
    var bx = [['🧠', 'Brain sends', 'a signal'], ['🧪', 'Body makes', 'hormones'], ['📈', 'Growth and', 'puberty begin']], s = T(180, 30, 'Why do these changes happen?', 15, NAVY, 'middle', 1), i, x;
    for (i = 0; i < 3; i++) { x = 8 + i * 119; s += B(x, 62, 106, 110, '#fff', 14, i === 1 ? OR : NAVY, 2) + E(x + 53, 104, bx[i][0], 30) + T(x + 53, 132, bx[i][1], 12, NAVY, 'middle', 1) + T(x + 53, 150, bx[i][2], 12, NAVY, 'middle', 1); }
    s += AR(115, 117, 126, 117, OR, 3) + AR(234, 117, 245, 117, OR, 3);
    s += B(20, 192, 320, 52, '#fff', 12, '#d5def5', 1) + T(180, 213, 'Hormones are chemicals made in our body.', 12, NAVY, 'middle', 1) + T(180, 231, 'They guide growth and also affect mood.', 12, NAVY, 'middle');
    return S(360, 260, 'Flow chart: the brain sends a signal, the body makes hormones, and hormones bring growth, puberty and mood changes', '#f4f7ff', s);
  })();

  /* ---------- infographics (800 x 520) ---------- */
  var p1 = (function () {
    var xs = [100, 250, 400, 550, 700], em = ['👶', '🧒', '🧑', '👩', '👵'], nm = ['Infancy', 'Childhood', 'Adolescence', 'Adulthood', 'Old age'],
      ds = [['Baby stage'], ['Height and', 'weight increase'], ['Rapid growth; body', 'gets ready for', 'adulthood'], ['Fully grown;', 'able to reproduce'], ['Later years', 'of life']],
      s = T(400, 46, 'The journey of human life', 26, NAVY, 'middle', 1) + T(400, 74, 'Five stages. Everyone moves through them at their own pace.', 16, NAVY, 'middle') + L(100, 170, 700, 170, SKY, 6), i, j;
    s += B(322, 96, 156, 262, '#fff1e4', 18, OR, 3) + T(400, 118, '10 to 19 years', 16, OR, 'middle', 1);
    for (i = 0; i < 5; i++) {
      s += C(xs[i], 170, 40, '#fff', i === 2 ? OR : NAVY, i === 2 ? 5 : 3) + E(xs[i], 185, em[i], 42) + T(xs[i], 240, nm[i], 18, i === 2 ? OR : NAVY, 'middle', 1);
      for (j = 0; j < ds[i].length; j++) s += T(xs[i], 266 + j * 20, ds[i][j], 15, NAVY, 'middle');
      if (i < 4) s += AR(xs[i] + 50, 170, xs[i] + 98, 170, OR, 3);
    }
    s += B(40, 384, 720, 116, '#fff', 14, GR, 2) + T(400, 410, 'A plant takes the same kind of journey', 17, GR, 'middle', 1);
    var pe = ['🌰', '🌱', '🌿', '🌸', '🍎'], pn = ['seed', 'sapling', 'young plant', 'flowers', 'fruit and seeds'];
    for (i = 0; i < 5; i++) { s += E(140 + i * 130, 446, pe[i], 28) + T(140 + i * 130, 468, pn[i], 15, NAVY, 'middle'); if (i < 4) s += AR(180 + i * 130, 438, 228 + i * 130, 438, GR, 3); }
    s += T(400, 490, 'A living thing must grow and mature before it can reproduce.', 15, NAVY, 'middle', 1);
    return S(800, 520, 'Timeline of five stages of human life, with adolescence from 10 to 19 years highlighted, compared with the growth of a plant from seed to fruit', '#f4f7ff', s);
  })();
  var p2 = (function () {
    var cols = [['Seen in boys', SKY, ['Moustache and beard', 'Voice turns hoarse', 'Adam’s apple may show', 'Broader shoulders', 'Wider chest']],
      ['Common to both', OR, ['Fast increase in height', 'More weight, strength', 'Hair in the armpits', 'Hair in the pubic region', 'Pimples (acne)', 'Voice box grows']],
      ['Seen in girls', GR, ['Breasts develop', 'Menstrual cycle begins', 'Only a slight change', 'in the voice']]],
      s = T(400, 44, 'Body changes during adolescence', 26, NAVY, 'middle', 1) + T(400, 70, 'The timing and extent differ from person to person. All of it is normal.', 16, NAVY, 'middle'), i, j, x;
    for (i = 0; i < 3; i++) {
      x = 20 + i * 260; s += B(x, 88, 240, 340, '#fff', 16, cols[i][1], 3) + B(x, 88, 240, 44, cols[i][1], 16) + T(x + 120, 117, cols[i][0], 18, '#fff', 'middle', 1);
      for (j = 0; j < cols[i][2].length; j++) { if (!(i === 2 && j === 3)) s += C(x + 22, 160 + j * 44, 6, cols[i][1]); s += T(x + 38, 166 + j * 44 - (i === 2 && j === 3 ? 22 : 0), cols[i][2][j], 15, NAVY); }
    }
    s += B(20, 442, 760, 64, '#fff8ef', 14, NAVY, 2) + T(400, 468, 'Facial hair, a deeper voice and breast development are secondary sexual', 15, NAVY, 'middle', 1) + T(400, 490, 'characteristics. They are natural signs that puberty has begun.', 15, NAVY, 'middle', 1);
    return S(800, 520, 'Three panels listing body changes seen in boys, changes common to both, and changes seen in girls during adolescence', '#f4f7ff', s);
  })();
  var p3 = (function () {
    var mf = [['Periods are a sickness.', 'A natural sign of good health.'], ['Girls must be kept apart.', 'This has no scientific basis.'], ['It must not be talked about.', 'Talking removes fear and shame.'], ['Every cycle must be 28 days.', '21 to 35 days can be healthy.']],
      s = T(400, 44, 'The menstrual cycle: facts, not fear', 26, NAVY, 'middle', 1) + C(200, 262, 128, '#fff', '#d5def5', 2) + ring(200, 262, 108, 8) +
        T(200, 250, 'One cycle', 17, NAVY, 'middle') + T(200, 280, '28 to 30 days', 24, NAVY, 'middle', 1) +
        L(244, 152, 236, 106, RED, 2) + T(205, 98, 'Period: 3 to 7 days', 16, RED, 'middle', 1) +
        T(200, 426, 'Healthy range: 21 to 35 days', 16, NAVY, 'middle', 1) + T(200, 452, 'Stops naturally at 45 to 55 years', 16, NAVY, 'middle', 1), i, y;
    for (i = 0; i < 4; i++) { y = 76 + i * 96; s += B(400, y, 384, 86, '#fff', 14, '#d5def5', 2) + T(414, y + 32, '✗ Myth: ' + mf[i][0], 15, RED, '', 1) + T(414, y + 64, '✓ Fact: ' + mf[i][1], 15, GR, '', 1); }
    s += B(20, 474, 760, 34, '#fff8ef', 12, OR, 2) + T(400, 497, 'Hygiene: use clean pads. Wrap a used pad in paper and put it in a dustbin.', 15, NAVY, 'middle', 1);
    return S(800, 520, 'A ring of 28 dots for one menstrual cycle with the first five in red for the period, beside four myths each corrected by a fact', '#f4f7ff', s);
  })();
  var p4 = (function () {
    var rows = [['🥛', 'Milk, curd, paneer,', 'cheese, millets', 'Calcium', '', 'Helps bones grow well', SKY],
      ['🥚', 'Dal, rajma, chana, egg,', 'paneer, groundnuts', 'Proteins', '', 'Growth and strength', OR],
      ['🥬', 'Spinach, rajma,', 'raisins, figs', 'Iron', '', 'Helps to form blood', RED],
      ['🍚', 'Roti, rice, millets;', 'a little oil, ghee, nuts', 'Carbohydrates', 'and fats', 'Energy for study and play', YEL],
      ['🍌', 'Fruits and', 'vegetables', 'Vitamins and', 'minerals', 'Keep the body working well', GR]],
      s = T(400, 42, 'Food for the growing years', 26, NAVY, 'middle', 1) + B(20, 60, 760, 36, NAVY, 10) + T(185, 84, 'Food', 16, '#fff', 'middle', 1) + T(450, 84, 'Nutrient', 16, '#fff', 'middle', 1) + T(665, 84, 'What it does', 16, '#fff', 'middle', 1), i, y, r;
    for (i = 0; i < 5; i++) {
      y = 104 + i * 74; r = rows[i];
      s += B(20, y, 330, 66, '#fff', 12, r[6], 2) + E(52, y + 44, r[0], 30) + T(84, y + 29, r[1], 15, NAVY) + T(84, y + 50, r[2], 15, NAVY) + AR(354, y + 33, 368, y + 33, NAVY, 2) +
        B(372, y, 156, 66, '#fff', 12, r[6], 2) + T(450, y + (r[4] ? 29 : 39), r[3], 16, NAVY, 'middle', 1) + (r[4] ? T(450, y + 50, r[4], 16, NAVY, 'middle', 1) : '') + AR(532, y + 33, 546, y + 33, NAVY, 2) +
        B(550, y, 230, 66, '#fff', 12, r[6], 2) + T(665, y + 39, r[5], 15, NAVY, 'middle');
    }
    s += T(400, 500, 'Too little iron or vitamin B12 can cause blood-related health problems.', 15, RED, 'middle', 1);
    return S(800, 520, 'A table of five rows linking foods to the nutrient they give and what that nutrient does for a growing body', '#fff8ef', s);
  })();
  var p5 = (function () {
    var st = [['Curiosity or', 'peer pressure'], ['“Just one', 'time”'], ['Strong urge to', 'take it again'], ['Regular use:', 'substance abuse']], s = T(400, 44, 'How “just one time” becomes a habit', 26, NAVY, 'middle', 1) + T(400, 70, 'Tobacco, gutka, alcohol and drugs are addictive. The slide is easy; climbing back is hard.', 15, NAVY, 'middle'), i, x, y;
    for (i = 0; i < 4; i++) {
      x = 30 + i * 190; y = 92 + i * 56;
      s += B(x, y, 170, 70, '#fff', 14, i === 0 ? OR : RED, 3) + C(x + 22, y + 22, 13, i === 0 ? OR : RED) + T(x + 22, y + 27, String(i + 1), 15, '#fff', 'middle', 1) + T(x + 100, y + 30, st[i][0], 15, NAVY, 'middle', 1) + T(x + 100, y + 52, st[i][1], 15, NAVY, 'middle', 1);
      if (i < 3) s += AR(x + 172, y + 50, x + 188, y + 76, RED, 3);
    }
    s += C(96, 262, 40, RED, '#fff', 4) + T(96, 273, 'NO', 28, '#fff', 'middle', 1) + T(150, 256, 'Best place to stop:', 16, NAVY, '', 1) + T(150, 280, 'before the first time', 16, OR, '', 1);
    s += B(30, 362, 355, 138, '#fdeeee', 14, RED, 2) + T(207, 390, '⚠ Harm to body and mind', 17, RED, 'middle', 1) + T(207, 418, 'Breathing difficulties', 15, NAVY, 'middle') + T(207, 442, 'Memory loss', 15, NAVY, 'middle') + T(207, 466, 'Damage to the lungs', 15, NAVY, 'middle') + T(207, 488, '(depends on the substance)', 15, NAVY, 'middle');
    s += B(415, 362, 355, 138, '#eaf7f0', 14, GR, 2) + T(592, 390, '🤝 The way out', 17, GR, 'middle', 1) + T(592, 418, 'Ask family and friends for support', 15, NAVY, 'middle') + T(592, 442, 'Talk to parents or teachers', 15, NAVY, 'middle') + T(592, 466, 'Counselling and medical advice', 15, NAVY, 'middle') + T(592, 488, 'National helpline: 14446', 15, NAVY, 'middle', 1);
    return S(800, 520, 'Four steps going down from curiosity to just one time, to a strong urge, to substance abuse, with the harm it causes and the ways to get help', '#f4f7ff', s);
  })();

  /* ---------- lab data ---------- */
  var FOODS = [['roti', '🥞', 'Roti', 'e'], ['rice', '🍚', 'Rice', 'e'], ['ragi', '🌾', 'Ragi (millet)', 'e ca fe'], ['dal', '🍲', 'Dal', 'p'], ['rajma', '🥘', 'Rajma', 'p fe'], ['paneer', '🧀', 'Paneer', 'p ca'],
    ['curd', '🥣', 'Curd', 'ca p'], ['milk', '🥛', 'Milk', 'ca p'], ['egg', '🥚', 'Egg', 'p'], ['palak', '🥬', 'Spinach (palak)', 'fe v'], ['raisin', '🍇', 'Raisins and figs', 'fe'],
    ['fruit', '🍌', 'Banana or guava', 'v'], ['salad', '🥕', 'Carrot, cucumber', 'v'], ['nuts', '🥜', 'Groundnuts', 'p'], ['chips', '🍟', 'Packet of chips', 'j'], ['cola', '🥤', 'Fizzy drink', 'j']];
  var GROUPS = [['e', 'Energy', '#F7C948', 'roti, rice or ragi'], ['p', 'Protein', '#FF9A4D', 'dal, rajma, egg or paneer'], ['ca', 'Calcium', '#5AA9E6', 'milk, curd, paneer or ragi'], ['fe', 'Iron', '#C23A3A', 'spinach, rajma, raisins or ragi'], ['v', 'Vitamins', '#1F8B5C', 'fruit or vegetables']];
  var TINT = { e: '#FBE39A', p: '#FFCFA8', ca: '#CFE6F8', fe: '#F6C1C1', v: '#BFE5CF', j: '#DADADA' };
  var MYTHS = [
    ['Everyone starts changing at exactly the same age.', 0, 'The timing, nature and extent of the changes differ from person to person. Early or late, both are normal.'],
    ['Adolescence usually lasts from about 10 to 19 years of age.', 1, 'It is the stage between childhood and adulthood, and it usually covers these years.'],
    ['A girl should be kept apart from others during her period.', 0, 'This is a taboo with no scientific basis. Menstruation is a natural process, and isolation only causes fear and shame.'],
    ['The menstrual cycle is one of the signs of good reproductive health.', 1, 'It is an important natural process of the body, not an illness.'],
    ['Only boys have a voice box that grows during adolescence.', 0, 'The voice box grows in girls too, but less, so their voice changes only slightly.'],
    ['Pimples appear because the skin makes more oil, which can clog the pores.', 1, 'More oily secretions during adolescence can block skin pores and lead to infection. This skin condition is called acne.'],
    ['Trying gutka or a cigarette just once is harmless because you can stop any time.', 0, 'These substances are addictive: they create a strong urge to take them again. Many addictions began with “just one time”.'],
    ['Adolescence brings only physical changes.', 0, 'It also brings emotional and behavioural changes, such as mood swings, stronger emotions and new interests.'],
    ['Hormones are chemicals made in our body that control many changes of adolescence.', 1, 'They are released at the right time in response to signals from the brain. Some also influence mood.'],
    ['A healthy menstrual cycle can be anywhere from 21 to 35 days long.', 1, 'Most cycles repeat every 28 to 30 days, but many healthy girls have shorter or longer ones.'],
    ['Spinach, rajma, raisins and figs give us iron, which helps to form blood.', 1, 'Too little iron can cause blood-related health problems, so iron-rich food matters during adolescence.'],
    ['It is safe to send personal photos to online friends you have never met.', 0, 'Be cautious with pictures and personal information online. Protect your privacy and ask elders when unsure.']
  ];
  var CASES = [
    ['After a cricket match, an older boy holds out a pouch of gutka and says, “Just once. Everyone does it.”', [
      ['Try a little so that they stop teasing you.', 0, '“Just one time” is exactly how many addictions begin. Gutka is addictive and harms the body.'],
      ['Say a clear, firm NO and walk away. If he keeps pushing, tell a parent or teacher.', 2, 'A firm NO the first time and every time keeps you safe. Getting an adult’s help is wise, not weak.'],
      ['Take the pouch and plan to throw it away later.', 1, 'You did not use it, which is good. But taking it tells them you might say yes next time. A clear NO works better.']]],
    ['Someone you have never met chats with you in an online game. They ask for your photo and the name of your school.', [
      ['Do not share anything, stop the chat and tell a parent or teacher.', 2, 'Photos and personal details should not go to strangers or virtual friends. Elders can guide you.'],
      ['Send the photo but keep the school name secret.', 0, 'A photo is personal information too. Once sent, you cannot take it back.'],
      ['Ignore the message and tell nobody.', 1, 'Not sharing is right. Telling a trusted adult is even better, because they can help if it happens again.']]],
    ['A classmate is being teased in the class group chat about his pimples and his cracking voice.', [
      ['Forward the joke. It is only fun.', 0, 'Pimples and voice changes are a normal part of growing up. Making fun of them online is a form of cyberbullying.'],
      ['Stay silent and keep out of it.', 1, 'You did not add to the hurt, but silence does not help your classmate.'],
      ['Do not forward it, ask the group to stop, and be kind to your classmate. Tell a teacher if it continues.', 2, 'Being respectful and kind makes a safe space for everyone, online and in person.']]],
    ['For a week, an unknown number has been sending you rude and false messages.', [
      ['Reply with even ruder messages.', 0, 'Fighting back the same way usually makes things worse.'],
      ['Do not reply. Keep the messages and show them to a parent or teacher.', 2, 'You need not feel scared or helpless. Handle it wisely and seek help from parents and teachers.'],
      ['Delete everything and keep it a secret.', 1, 'Not replying is sensible, but hiding it leaves you alone with the problem. Ask for help.']]],
    ['A friend gets her period at school and is worried. A few students nearby start giggling.', [
      ['Laugh along with the others.', 0, 'Menstruation is a natural process. Laughing adds to shame that has no reason to exist.'],
      ['Pretend that you did not notice.', 1, 'You did not tease her, but a little support would help her a lot.'],
      ['Quietly help her reach a teacher who can give her a pad, and tell the others there is nothing to laugh at.', 2, 'Kind support and a scientific outlook reduce stigma. Schools should have the facilities she needs.']]],
    ['You scored low marks, felt angry all evening and shouted at your little sister.', [
      ['Talk to someone you trust, go out to play or listen to music, and say sorry to your sister.', 2, 'Strong emotions are common at this age. Sports, music, and talking help you respond thoughtfully.'],
      ['Stay on the phone till late at night to forget about it.', 0, 'This hides the feeling for a while and costs you sleep, so the next day feels worse.'],
      ['Keep it all inside and hope it passes.', 1, 'Feelings do pass, but sharing them with a trusted person makes them easier to handle.']]],
    ['Most of your friends have grown taller and their voices have changed. Yours has not, and you feel left out.', [
      ['Decide that something is wrong with you and stop going out to play.', 0, 'Nothing is wrong. The timing of these changes is different for each person.'],
      ['Remember that everyone grows at their own pace. If you are still worried, talk to a parent or a doctor.', 2, 'Variation in timing is completely normal, and asking a trusted adult clears doubts.'],
      ['Search the internet for pills that promise fast growth.', 0, 'Such products can be useless or unsafe. Good food, play and patience are what the body needs.']]]
  ];

  window.SCI7 = {
    id: 'ch6',
    big: '<b>Adolescence</b> is the stage between childhood and adulthood, from about 10 to 19 years. The body, the feelings and the behaviour all change, and good habits help us handle these changes with responsibility.',
    learn: [
      'The stages of human life and where adolescence fits',
      'The body changes of adolescence and why their timing differs from person to person',
      'What puberty and secondary sexual characteristics mean',
      'The menstrual cycle as a natural process, and why the myths about it are wrong',
      'Emotional and behavioural changes and positive ways to handle them',
      'Healthy habits: nutritious food, personal hygiene, physical activity and a balanced social life',
      'How to say NO to harmful substances, stay safe online, and what hormones do'
    ],
    facts: [['🌱', '10 to 19', 'years: the usual span of adolescence'], ['📅', '28 to 30', 'days: the usual length of one menstrual cycle'], ['📞', '14446', 'National De-addiction Helpline'], ['🏅', '1964', 'Dorothy Hodgkin, who studied vitamin B12, wins the Nobel Prize']],
    topics: [
      { id: 'stages', icon: '🌱', name: 'Growing with age', idea: 'A seed cannot make new seeds the day it sprouts. It must grow first. Humans are the same: life moves through infancy, childhood, adolescence, adulthood and old age.',
        points: ['Until about 10 to 12 years, most changes are in height and weight.', '<b>Adolescence</b> is a period of rapid growth and development, usually between 10 and 19 years.', 'During adolescence the body prepares for adulthood.', 'Each person goes through the stages at their own pace.'],
        svg: tStages, tryit: 'Ask a parent for photos of you at ages 2, 6 and now. List three things that changed and one thing that stayed the same.',
        ask: ['Why can a human baby not reproduce, just as a seedling cannot make seeds?', 'The body must first grow and reach maturity. Adolescence is the stage in which the body gets ready for this.'] },
      { id: 'changes', icon: '📏', name: 'Changes you can see', idea: 'Devyani has grown tall. Venkatesh has a new voice and a thin moustache. Such changes show that adolescence has begun. Some of them are called secondary sexual characteristics.',
        points: ['Height increases quickly. Weight and strength go up; boys’ shoulders and chest may broaden, and girls’ breasts develop.', 'The <b>voice box</b> grows. In boys the voice turns hoarse and a bump, the <b>Adam’s apple</b>, may show in the throat. In girls the change is slight.', 'More oil from the skin can clog pores and cause <b>acne</b> (pimples).', 'Hair grows in the armpits and pubic region in both; boys often get facial hair.', '<b>Puberty</b> is the stage when these outer and inner changes turn an adolescent’s body into an adult body capable of reproduction.'],
        svg: tChanges, tryit: 'Mark your height on a door frame with a pencil today and write the date. Measure again every three months and see how fast you grow.',
        ask: ['Ramesh, 11, has a few pimples. What can he do?', 'Pimples come from extra oil that clogs skin pores. He can wash his face gently with clean water, avoid touching or squeezing them, eat healthy food and see a doctor if they get worse.'] },
      { id: 'cycle', icon: '📅', name: 'The menstrual cycle', idea: 'Some changes of adolescence happen inside the body. In girls, an important one is the start of the menstrual cycle, commonly called “the period”. It is a natural process and a sign of good reproductive health.',
        points: ['The cycle generally repeats every <b>28 to 30 days</b>. From 21 to 35 days can be healthy.', '<b>Menstruation</b> is the part of the cycle when blood is discharged. It may last 3 to 7 days.', 'Some girls feel pain or discomfort in the lower abdomen on these days.', 'It usually stops naturally between 45 and 55 years of age.', 'Myths and taboos, such as keeping girls apart, have no scientific basis.'],
        svg: tCycle,
        ask: ['Why is it wrong to isolate a girl during her period?', 'Menstruation is a natural body process, not something unclean or an illness. Isolation is a taboo with no scientific basis, and it only causes fear, shame and guilt.'] },
      { id: 'feelings', icon: '🎭', name: 'Feelings and behaviour', idea: 'Adolescence is not only about the body. Emotions become stronger than in childhood. You may feel very happy on one day and low on another. These feelings can be exciting, confusing, or both.',
        points: ['Common changes: mood swings, strong emotions and increased sensitivity.', 'They can lead to good things: compassion, social work, creativity and new interests.', 'Music, dance, sports and other activities are healthy outlets.', 'Knowing how emotions affect our actions helps us make better choices.'],
        svg: tFeel, tryit: 'For one week, draw a face (happy, calm, low, angry) in a notebook each night and write one line about what helped you that day.',
        ask: ['Shalu says, “Adolescence brings only physical changes.” Is she right?', 'No. Along with growing taller or getting body hair, adolescents also go through emotional and behavioural changes such as mood swings, stronger feelings and new interests.'] },
      { id: 'healthy', icon: '🍽️', name: 'Food, hygiene and exercise', idea: 'A fast-growing body needs good care. A nutritious diet, a clean body and regular play keep the body and mind fit during adolescence.',
        points: ['<b>Proteins</b> (dal, rajma, egg, paneer) help growth and strength. <b>Carbohydrates</b> and <b>fats</b> give energy.', '<b>Calcium</b> (milk, curd, paneer, millets) helps bones grow. <b>Iron</b> (spinach, rajma, raisins, figs) helps to form blood.', 'Bathe daily and keep the armpits and pubic region clean to avoid infections.', 'During periods, use a sanitary pad or a clean reusable cloth pad. Wrap a used pad in paper and put it in a dustbin.', 'Exercise, games and sports build stamina and lift the mood.'],
        svg: tHealthy, tryit: 'Look at tonight’s dinner plate. Name one food on it for energy, one for protein, one for calcium and one for iron. If one is missing, suggest a food to add tomorrow.',
        ask: ['Why do adolescents, especially girls, need enough iron?', 'Iron helps to form blood. Girls also lose some blood during each period, so they need enough iron to make up for it. Too little iron (or vitamin B12) can cause blood-related health problems, so foods like spinach, rajma, raisins and figs are important.'] },
      { id: 'social', icon: '🤝', name: 'A balanced social life', idea: 'We live with others, so we should be polite and respectful. Adolescents often copy their friends and spend time online. Being thoughtful, in person and on social media, keeps everyone safe.',
        points: ['Politeness and respect create a safe and friendly environment.', 'Use online platforms responsibly. Ask elders and teachers for guidance.', '<b>Cyberbullying</b> is using phones or online platforms to harass others with misleading messages, false rumours or personal information shared without consent.', 'If you are bullied, do not feel scared or helpless. Tell parents and teachers.', 'Be careful about uploading pictures or sharing personal information with strangers.'],
        svg: tSocial, tryit: 'With your family, make a small poster of three dos and three don’ts for using the phone and paste it near the charging point.',
        ask: ['A “virtual friend” you have never met asks for your photo. What should you do?', 'Do not send it. Personal photos and details should not be shared with strangers or virtual friends. Tell a parent or teacher about the request.'] },
      { id: 'sayno', icon: '🚫', name: 'Say NO to harmful substances', idea: 'Some people, even friends, may tempt or pressure you to try tobacco, gutka, cigarettes, beedi, alcohol or illegal drugs. These harm the body and mind, and they are addictive.',
        points: ['<b>Addictive</b> means that once people start, they feel a strong urge to take the substance again and again.', 'Using such substances regularly is called <b>substance abuse</b>.', 'They can cause breathing difficulties, memory loss and damage to the lungs.', 'Stay firm and confident: say NO the first time and every time.', 'To overcome addiction, seek help from family, teachers, counsellors and doctors. The national helpline is 14446.'],
        svg: tNo, tryit: 'Practise with a family member: they offer a pretend “harmful thing” in three different ways, and you say NO clearly each time while looking at them and standing straight.',
        ask: ['“If someone tries a harmful substance once, they can stop any time they want.” What is wrong with this?', 'These substances are addictive. They create a strong urge to use them again, so stopping is hard. Someone who is addicted today may have started with “just one time”.'] },
      { id: 'hormones', icon: '🧪', name: 'The “why”: hormones', idea: 'Why do all these changes begin at this age? The main reason is <b>hormones</b>: chemicals produced in our own bodies.',
        points: ['Hormones regulate growth and development and help the body work properly.', 'They are made in different parts of the body.', 'They are released at the right time in response to signals from the brain.', 'Many changes of puberty, including menstruation, are mainly due to hormones.', 'Some hormones also influence mood and behaviour.'],
        svg: tHorm,
        ask: ['Manoj, 12, has a new bump on the front of his throat and the doctor says it is part of growing up. Why?', 'It is the Adam’s apple: his voice box has grown, which is a normal change of adolescence brought on by hormones. (A swelling caused by too little iodine in the diet is a different thing and needs treatment.)'] }
    ],
    pics: [
      { title: 'The journey of human life', svg: p1, cap: 'Five stages of life, with adolescence (10 to 19 years) as the bridge to adulthood.' },
      { title: 'Body changes during adolescence', svg: p2, cap: 'Changes seen in boys, in girls and in both. The timing differs for everyone.' },
      { title: 'The menstrual cycle: facts, not fear', svg: p3, cap: 'One cycle in numbers, and four myths replaced by facts.' },
      { title: 'Food for the growing years', svg: p4, cap: 'Which foods give which nutrient, and what each nutrient does.' },
      { title: 'How “just one time” becomes a habit', svg: p5, cap: 'The slide into addiction, the harm it does, and where to find help.' }
    ],
    labs: [
      { id: 'plate', icon: '🍽️', title: 'Build a balanced plate', desc: 'Pick up to 6 foods for one meal, predict which nutrients you have covered, then check. This is a simple model of a meal, not a diet chart.',
        html: function () {
          return '<div class="oc-ctl"><label>Tap foods to put them on the plate</label>' + FOODS.map(function (f) { return '<button type="button" class="s7-chipx pl-food" data-f="' + f[0] + '">' + f[1] + ' ' + f[2] + '</button>'; }).join('') + '</div>' +
            '<div class="pl-stage" style="width:100%;max-width:560px;margin:10px auto"></div><div class="oc-ctl"><button type="button" class="s7-btn pl-check">Check my plate</button><button type="button" class="s7-btn pl-reset">Clear plate</button></div><div class="pl-out"><p class="oc-small">Aim for all five: energy, protein, calcium, iron and vitamins.</p></div>';
        },
        init: function (root) {
          var sel = [], checked = false, stage = root.querySelector('.pl-stage'), out = root.querySelector('.pl-out');
          function food(id) { for (var i = 0; i < FOODS.length; i++) if (FOODS[i][0] === id) return FOODS[i]; }
          function count(k) { var n = 0; sel.forEach(function (id) { if ((' ' + food(id)[3] + ' ').indexOf(' ' + k + ' ') >= 0) n++; }); return n; }
          function draw() {
            var n = sel.length, cx = 120, cy = 125, R = 95, s = C(cx, cy, R + 8, '#fff', NAVY, 3), i, a0, a1, am, f, k;
            for (i = 0; i < n; i++) {
              f = food(sel[i]); k = f[3].split(' ')[0]; a0 = (i / n) * 2 * Math.PI - Math.PI / 2; a1 = ((i + 1) / n) * 2 * Math.PI - Math.PI / 2; am = (a0 + a1) / 2;
              s += n === 1 ? C(cx, cy, R, TINT[k]) : '<path d="M' + cx + ' ' + cy + ' L' + (cx + R * Math.cos(a0)).toFixed(1) + ' ' + (cy + R * Math.sin(a0)).toFixed(1) + ' A' + R + ' ' + R + ' 0 ' + (a1 - a0 > Math.PI ? 1 : 0) + ' 1 ' + (cx + R * Math.cos(a1)).toFixed(1) + ' ' + (cy + R * Math.sin(a1)).toFixed(1) + ' Z" fill="' + TINT[k] + '" stroke="#fff" stroke-width="2"/>';
              s += E(n === 1 ? cx : Math.round(cx + 58 * Math.cos(am)), (n === 1 ? cy : Math.round(cy + 58 * Math.sin(am))) + 11, f[1], 30);
            }
            if (!n) s += T(cx, cy - 4, 'Empty plate', 14, NAVY, 'middle', 1) + T(cx, cy + 16, 'Tap a food above', 12, NAVY, 'middle');
            s += T(300, 34, checked ? 'Nutrients covered' : 'Your prediction?', 13, NAVY, 'middle', 1);
            GROUPS.forEach(function (g, j) {
              var y = 50 + j * 38, c = Math.min(count(g[0]), 2);
              s += T(244, y + 12, g[1], 12, NAVY, '', 1) + B(244, y + 17, 112, 12, '#e8ecf7', 6) + (checked ? (c ? B(244, y + 17, 56 * c, 12, g[2], 6) : '') + T(356, y + 12, c ? '✓' : '✗', 13, c ? GR : RED, 'end', 1) : T(356, y + 12, '?', 13, OR, 'end', 1));
            });
            stage.innerHTML = S(370, 250, 'A plate showing the foods you chose, with five nutrient bars beside it', '#f4f7ff', s);
            [].slice.call(root.querySelectorAll('.pl-food')).forEach(function (b) { b.className = 's7-chipx pl-food' + (sel.indexOf(b.getAttribute('data-f')) >= 0 ? ' sel' : ''); });
          }
          function check() {
            if (!sel.length) { out.innerHTML = '<div class="oc-note">Put at least one food on the plate first.</div>'; return; }
            checked = true; draw();
            var miss = GROUPS.filter(function (g) { return !count(g[0]); }), junk = count('j'), score = Math.max(0, (5 - miss.length) * 20 - junk * 10), msg;
            if (!miss.length && !junk) msg = '<div class="oc-good"><b>Balanced plate: 100 / 100.</b> Energy, protein, calcium, iron and vitamins are all here. This is the kind of meal a growing body needs.</div>';
            else msg = '<div class="' + (score >= 60 ? 'oc-note' : 'oc-alert') + '"><b>Plate score: ' + score + ' / 100.</b> ' + (miss.length ? 'Missing: ' + miss.map(function (g) { return '<b>' + g[1].toLowerCase() + '</b> (try ' + g[3] + ')'; }).join('; ') + '. ' : 'All five nutrient groups are covered. ') + (junk ? 'Chips and fizzy drinks fill the plate but add mostly fat, salt or sugar, so each one costs 10 points. Keep them for rare treats.' : '') + '</div>';
            out.innerHTML = msg + '<p class="oc-small">Change the plate and check again. Can you reach 100 with only four foods?</p>';
          }
          root.addEventListener('click', function (e) {
            var b = e.target.closest ? e.target.closest('button') : null; if (!b || !root.contains(b)) return;
            if (b.classList.contains('pl-food')) {
              var id = b.getAttribute('data-f'), i = sel.indexOf(id);
              if (i >= 0) sel.splice(i, 1); else if (sel.length >= 6) { out.innerHTML = '<div class="oc-note">The plate is full. Tap a chosen food to remove it first.</div>'; return; } else sel.push(id);
              checked = false; out.innerHTML = '<p class="oc-small">Predict: which of the five bars will be filled? Then tap Check my plate.</p>'; draw();
            } else if (b.classList.contains('pl-check')) check();
            else if (b.classList.contains('pl-reset')) { sel = []; checked = false; out.innerHTML = '<p class="oc-small">Aim for all five: energy, protein, calcium, iron and vitamins.</p>'; draw(); }
          });
          draw();
        } },
      { id: 'day', icon: '⏰', title: 'Healthy-habit day planner', desc: 'Plan a school day with the sliders and watch the 24-hour bar and your score change. A model: the targets are common health guidelines (going further than the textbook).',
        html: function () {
          return '<div class="oc-ctl"><label>😴 Sleep: <b class="d-v1"></b></label><input type="range" class="d-sleep" min="5" max="11" step="0.5" value="7" aria-label="Hours of sleep"></div>' +
            '<div class="oc-ctl"><label>🏃 Play and exercise: <b class="d-v2"></b></label><input type="range" class="d-play" min="0" max="120" step="10" value="20" aria-label="Minutes of play and exercise"></div>' +
            '<div class="oc-ctl"><label>📱 Screen time for fun: <b class="d-v3"></b></label><input type="range" class="d-scr" min="0" max="6" step="0.5" value="4" aria-label="Hours of screen time for fun"></div>' +
            '<div class="oc-ctl"><label>🧼 Hygiene done today (tap)</label><button type="button" class="s7-chipx d-hy">🚿 Bath</button><button type="button" class="s7-chipx d-hy">🪥 Brushed twice</button><button type="button" class="s7-chipx d-hy">👕 Clean clothes</button><button type="button" class="s7-chipx d-hy">🙌 Washed hands before meals</button></div>' +
            '<div class="d-stage" style="width:100%;max-width:560px;margin:10px auto"></div><div class="d-out"></div><div class="oc-ctl"><button type="button" class="s7-btn d-reset">Reset the day</button></div>' +
            '<p class="oc-small">First set the sliders to your usual day and note the score. Then change one habit at a time. Which change helps the most?</p>';
        },
        init: function (root) {
          var q = function (s) { return root.querySelector(s); }, sl = q('.d-sleep'), pl = q('.d-play'), sc = q('.d-scr'), stage = q('.d-stage'), out = q('.d-out');
          function h(x) { return (Math.round(x * 10) / 10) + ' h'; }
          function draw() {
            var sleep = +sl.value, play = +pl.value, scr = +sc.value, hy = root.querySelectorAll('.d-hy.sel').length, school = 6, other = 24 - sleep - school - play / 60 - scr;
            q('.d-v1').textContent = h(sleep); q('.d-v2').textContent = play + ' min'; q('.d-v3').textContent = h(scr);
            var pS = sleep >= 9 ? 30 : sleep >= 8 ? 24 : sleep >= 7 ? 15 : 5, pP = Math.round(30 * Math.min(play, 60) / 60), pC = scr <= 2 ? 20 : scr <= 3 ? 12 : scr <= 4 ? 6 : 0, pH = hy * 5, score = pS + pP + pC + pH;
            var seg = [['Sleep', sleep, NAVY], ['School', school, '#9AA6C4'], ['Play', play / 60, GR], ['Screen', scr, RED], ['Other', Math.max(other, 0), YEL]], x = 20, s = T(20, 26, 'Your 24 hours', 14, NAVY, '', 1), col = score >= 85 ? GR : score >= 60 ? OR : RED;
            seg.forEach(function (g, i) { var w = 480 * g[1] / 24; if (w > 0) s += B(Math.round(x), 36, Math.max(Math.round(w), 1), 38, g[2], 0); x += w; s += B(20 + i * 98, 88, 14, 14, g[2], 3) + T(40 + i * 98, 100, g[0] + ' ' + h(g[1]), 12, NAVY); });
            s += B(20, 36, 480, 38, 'none', 6, NAVY, 2) + T(20, 142, 'Healthy-day score', 14, NAVY, '', 1) + T(500, 144, score + ' / 100', 20, col, 'end', 1) + B(20, 154, 480, 14, '#e8ecf7', 7) + (score ? B(20, 154, Math.round(4.8 * score), 14, col, 7) : '') +
              T(20, 190, 'Sleep ' + pS + '/30 · Play ' + pP + '/30 · Screen ' + pC + '/20 · Hygiene ' + pH + '/20', 12, NAVY);
            stage.innerHTML = S(520, 204, 'A bar showing how 24 hours are shared between sleep, school, play, screen time and other things, with a healthy-day score', '#f4f7ff', s);
            var tips = [];
            if (pS < 30) tips.push('sleep about 9 hours or more');
            if (pP < 30) tips.push('play or exercise for at least 60 minutes');
            if (pC < 20) tips.push('keep fun screen time to 2 hours or less');
            if (pH < 20) tips.push('finish all four hygiene habits');
            out.innerHTML = other < 0 ? '<div class="oc-alert"><b>A day has only 24 hours.</b> This plan needs ' + h(24 - other) + '. Reduce something.</div>' :
              score >= 85 ? '<div class="oc-good"><b>A healthy day.</b> Enough sleep, active play, limited screen time and good hygiene keep body and mind fit.' + (tips.length ? ' To reach 100: ' + tips.join('; ') + '.' : '') + '</div>' :
              '<div class="' + (score >= 60 ? 'oc-note' : 'oc-alert') + '"><b>' + (score >= 60 ? 'Getting there.' : 'This day needs a rethink.') + '</b> Try this: ' + tips.join('; ') + '.</div>';
          }
          root.addEventListener('input', draw);
          root.addEventListener('click', function (e) {
            var b = e.target.closest ? e.target.closest('button') : null; if (!b || !root.contains(b)) return;
            if (b.classList.contains('d-hy')) { b.classList.toggle('sel'); draw(); }
            else if (b.classList.contains('d-reset')) { sl.value = 7; pl.value = 20; sc.value = 4; [].slice.call(root.querySelectorAll('.d-hy')).forEach(function (c) { c.classList.remove('sel'); }); draw(); }
          });
          draw();
        } },
      { id: 'myth', icon: '🔎', title: 'Myth or fact?', desc: 'Read each statement, decide if it is a myth or a fact, and see the reason.',
        html: function () { return '<div class="mf-box"></div>'; },
        init: function (root) {
          var box = root.querySelector('.mf-box'), list, i, score, done;
          function start() { list = mix(MYTHS); i = 0; score = 0; done = null; show(); }
          function show() {
            if (i >= list.length) {
              var n = list.length;
              box.innerHTML = '<div class="' + (score >= n - 2 ? 'oc-good' : 'oc-note') + '"><b>You sorted ' + score + ' of ' + n + ' correctly.</b> ' + (score === n ? 'No myth can fool you.' : score >= n - 2 ? 'Very good. A scientific outlook beats myths.' : 'Read the ideas again and have another go.') + '</div><div class="oc-ctl"><button type="button" class="s7-btn mf-again">Play again</button></div>';
              return;
            }
            var x = list[i], ok = done !== null && done === x[1];
            box.innerHTML = '<p class="oc-small">Statement ' + (i + 1) + ' of ' + list.length + ' · score ' + score + '</p><div class="oc-note" style="font-size:17px"><b>“' + x[0] + '”</b></div>' +
              '<div class="oc-ctl"><button type="button" class="s7-chipx mf-b' + (done === null ? '' : x[1] === 0 ? ' ok' : done === 0 ? ' no' : '') + '" data-v="0"' + (done === null ? '' : ' disabled') + '>❌ Myth</button><button type="button" class="s7-chipx mf-b' + (done === null ? '' : x[1] === 1 ? ' ok' : done === 1 ? ' no' : '') + '" data-v="1"' + (done === null ? '' : ' disabled') + '>✅ Fact</button></div>' +
              (done === null ? '' : '<div class="' + (ok ? 'oc-good' : 'oc-alert') + '"><b>' + (ok ? 'Right. ' : 'Not quite. ') + 'It is a ' + (x[1] ? 'fact' : 'myth') + '.</b> ' + x[2] + '</div><div class="oc-ctl"><button type="button" class="s7-btn mf-next">' + (i + 1 < list.length ? 'Next statement →' : 'See my score →') + '</button></div>');
          }
          root.addEventListener('click', function (e) {
            var b = e.target.closest ? e.target.closest('button') : null; if (!b || !root.contains(b)) return;
            if (b.classList.contains('mf-b') && done === null) { done = +b.getAttribute('data-v'); if (done === list[i][1]) score++; show(); }
            else if (b.classList.contains('mf-next')) { i++; done = null; show(); }
            else if (b.classList.contains('mf-again')) start();
          });
          start();
        } },
      { id: 'choices', icon: '🧭', title: 'What would you do?', desc: 'Seven real-life situations about friends, pressure and the internet. Choose what you would do and see how wise the choice is.',
        html: function () { return '<div class="wc-box"></div>'; },
        init: function (root) {
          var box = root.querySelector('.wc-box'), i, score, pick, opts;
          function start() { i = 0; score = 0; next(); }
          function next() { pick = null; if (i < CASES.length) opts = mix(CASES[i][1]); show(); }
          function show() {
            var n = CASES.length;
            if (i >= n) {
              box.innerHTML = '<div class="' + (score >= 11 ? 'oc-good' : 'oc-note') + '"><b>Wise-choice points: ' + score + ' / ' + (2 * n) + '.</b> ' + (score >= 13 ? 'You think before you act and you know when to ask for help.' : score >= 11 ? 'Good judgement. Look again at the choices that earned 1 point.' : 'Try again and notice the pattern: say a firm NO, be kind, protect your privacy, and tell a trusted adult.') + '</div><div class="oc-ctl"><button type="button" class="s7-btn wc-again">Start again</button></div>';
              return;
            }
            box.innerHTML = '<p class="oc-small">Situation ' + (i + 1) + ' of ' + n + ' · points ' + score + '</p><div class="oc-note" style="font-size:16px">' + CASES[i][0] + '</div><div style="display:grid;gap:8px;margin:10px 0">' +
              opts.map(function (o, j) { return '<button type="button" class="s7-chipx wc-o' + (pick === null ? '' : o[1] === 2 ? ' ok' : j === pick ? ' no' : '') + '" data-j="' + j + '" style="text-align:left;border-radius:14px"' + (pick === null ? '' : ' disabled') + '>' + o[0] + '</button>'; }).join('') + '</div>' +
              (pick === null ? '<p class="oc-small">Think first: what could happen next after each choice?</p>' : '<div class="' + (opts[pick][1] === 2 ? 'oc-good' : opts[pick][1] === 1 ? 'oc-note' : 'oc-alert') + '"><b>' + (opts[pick][1] === 2 ? 'Wise choice (+2). ' : opts[pick][1] === 1 ? 'Partly right (+1). ' : 'Risky choice (0). ') + '</b>' + opts[pick][2] + '</div><div class="oc-ctl"><button type="button" class="s7-btn wc-next">' + (i + 1 < n ? 'Next situation →' : 'See my points →') + '</button></div>');
          }
          root.addEventListener('click', function (e) {
            var b = e.target.closest ? e.target.closest('button') : null; if (!b || !root.contains(b)) return;
            if (b.classList.contains('wc-o') && pick === null) { pick = +b.getAttribute('data-j'); score += opts[pick][1]; show(); }
            else if (b.classList.contains('wc-next')) { i++; next(); }
            else if (b.classList.contains('wc-again')) start();
          });
          start();
        } }
    ],
    quiz: [
      { q: 'Adolescence usually covers which ages?', o: ['About 10 to 19 years', 'About 2 to 9 years', 'About 20 to 30 years', 'About 45 to 55 years'], a: 0, why: 'It begins around 10 years and can continue up to 19. It is the stage between childhood and adulthood.', l: 1 },
      { q: 'Which is the correct order of the stages of human life?', o: ['Childhood, infancy, adolescence, adulthood, old age', 'Infancy, adolescence, childhood, adulthood, old age', 'Infancy, childhood, adolescence, adulthood, old age', 'Infancy, childhood, adulthood, adolescence, old age'], a: 2, why: 'A baby (infancy) becomes a child, then an adolescent, then an adult, and finally reaches old age.', l: 1 },
      { q: 'Until about 10 to 12 years of age, most changes in the body are in', o: ['voice and facial hair', 'height and weight', 'mood and behaviour only', 'the menstrual cycle'], a: 1, why: 'Before adolescence the main changes are in height and weight. After that, other noticeable changes begin.', l: 1 },
      { q: 'Venkatesh’s voice now sounds hoarse. What is the reason?', o: ['He has a throat infection', 'He shouted too much at a match', 'His lungs have become smaller', 'His voice box has grown'], a: 3, why: 'In adolescent boys the voice box grows larger, which makes the voice hoarse for some time.', l: 1 },
      { q: 'What is the Adam’s apple?', o: ['A bump in the throat caused by the grown voice box', 'A fruit rich in iron', 'A pimple on the neck', 'A swelling that always needs medicine'], a: 0, why: 'The larger voice box can be seen as a bump in the throat. It is normal and is not noticeable in everyone.', l: 1 },
      { q: 'Acne (pimples) is common in adolescence because', o: ['adolescents drink too little milk', 'hair grows on the face', 'the skin makes more oil, which can clog pores', 'the voice box grows'], a: 2, why: 'Extra oily secretions can block the skin pores and lead to infection, which shows up as pimples.', l: 1 },
      { q: 'Which of these is a secondary sexual characteristic?', o: ['Feeling hungry more often', 'Growth of a moustache', 'Losing milk teeth', 'Learning to ride a cycle'], a: 1, why: 'Features like facial hair, a deeper voice and breast development help to tell males from females but are not directly involved in reproduction.', l: 2 },
      { q: 'Puberty is the stage in which', o: ['a baby learns to walk', 'a person stops growing in old age', 'only the height of a child increases', 'the body changes to become an adult body capable of reproduction'], a: 3, why: 'During puberty, outer and inner changes prepare the adolescent’s body for adulthood and reproduction.', l: 1 },
      { q: 'The menstrual cycle generally repeats every', o: ['28 to 30 days', '3 to 7 days', '45 to 55 days', '10 to 19 days'], a: 0, why: 'Most cycles are 28 to 30 days long. Menstruation itself lasts 3 to 7 days within each cycle.', l: 1 },
      { q: 'Rekha notices that her cycle is 33 days long. What does this mean?', o: ['She is certainly ill', 'Her cycle has stopped for ever', 'It is within the healthy range of 21 to 35 days', 'She must stay away from school'], a: 2, why: 'Many healthy girls have cycles that are shorter or longer than 28 to 30 days. From 21 to 35 days is normal.', l: 2 },
      { q: 'A picture shows a ring of 28 dots for one cycle. The first few dots are red. What do the red dots stand for?', o: ['Days of fever', 'The days of menstruation, about 3 to 7', 'Days without food', 'The days when hormones stop'], a: 1, why: 'Menstruation is the phase of the cycle when blood is discharged from the body. It may last 3 to 7 days.', l: 2 },
      { q: 'At about what age does menstruation usually stop naturally?', o: ['10 to 12 years', '19 to 21 years', '28 to 30 years', '45 to 55 years'], a: 3, why: 'It generally ends by 45 to 55 years, which marks the end of the reproductive capability in a woman’s life.', l: 1 },
      { q: 'Spot the mistake: “During her period a girl is unclean, so she must sit in a separate room.”', o: ['Nothing is wrong with it', 'The room should be on another floor', 'It is a myth with no scientific basis; menstruation is natural', 'It is true only in summer'], a: 2, why: 'Physical isolation is a taboo. Menstruation is a natural process and a sign of good reproductive health.', l: 2 },
      { q: 'What is the right way to dispose of a used sanitary pad?', o: ['Wrap it in paper and put it in a dustbin', 'Flush it down the toilet', 'Leave it near the bin', 'Throw it in an open field'], a: 0, why: 'Wrapping it and using a dustbin protects community health and keeps the surroundings clean.', l: 1 },
      { q: 'Spinach, rajma, raisins and figs are valued in an adolescent’s diet mainly because they give', o: ['calcium for bones', 'iron, which helps to form blood', 'only water', 'fats for energy'], a: 1, why: 'These foods are sources of iron. A shortage of iron can lead to blood-related health problems.', l: 1 },
      { q: 'Which meal is the better choice for a growing 12-year-old?', o: ['Chips, a fizzy drink and a chocolate', 'Only plain rice', 'A burger and an ice cream', 'Roti, dal, palak sabzi, curd and a fruit'], a: 3, why: 'It supplies carbohydrates, proteins, iron, calcium and vitamins. The others are mostly fat, salt or sugar, or lack variety.', l: 2 },
      { q: 'Milk, curd, paneer and millets help bones grow well because they contain', o: ['calcium', 'iron', 'vitamin B12 only', 'no nutrients'], a: 0, why: 'Calcium is needed for good bone growth, which is important when height is increasing fast.', l: 1 },
      { q: 'Asha has mood swings: cheerful one day, low the next. Which is a healthy way to handle them?', o: ['Stop talking to everyone', 'Skip meals', 'Take part in music, dance or sports and talk to a trusted person', 'Stay online all night'], a: 2, why: 'Stronger emotions are normal in adolescence. Activities and sharing feelings turn that energy in a positive direction.', l: 2 },
      { q: 'Someone keeps spreading false rumours about you online. What is the wisest response?', o: ['Spread rumours about them', 'Do not feel helpless; tell your parents and teachers', 'Share their phone number publicly', 'Keep it a secret from everyone'], a: 1, why: 'This is cyberbullying. It should be handled wisely, with help from trusted adults, not with more bullying.', l: 2 },
      { q: 'A substance is called addictive when', o: ['it tastes bitter', 'it is sold in small packets', 'it is used by adults', 'a person feels a strong urge to take it again and again'], a: 3, why: 'That repeated urge leads to regular use, which is called substance abuse.', l: 1 },
      { q: 'A friend offers you a beedi and says, “Just one puff, nothing will happen.” What is the best thing to do?', o: ['Say a firm NO and move away', 'Take one puff to keep the friendship', 'Take it home to try alone', 'Say yes now and no the next time'], a: 0, why: 'Many addictions begin with “just one time”. Say NO the first time and every time.', l: 2 },
      { q: 'Hormones are', o: ['germs that cause pimples', 'foods rich in protein', 'chemicals made in our body that regulate growth and development', 'bones in the throat'], a: 2, why: 'Hormones are produced in different parts of the body and released at the right time on signals from the brain. They bring about the changes of puberty.', l: 1 },
      { q: 'Devyani, 12, has grown much taller this year. Her friend of the same age has not yet. What is the best explanation?', o: ['Her friend must be unwell', 'Each person goes through the changes of adolescence at their own pace', 'Devyani eats too much', 'Her friend will never grow taller'], a: 1, why: 'The timing and extent of changes differ from person to person, and that is normal.', l: 2 },
      { q: 'Tonight’s dinner is rice, potato sabzi and roti. Which food would best add protein to this plate?', o: ['More rice', 'A fizzy drink', 'Dal', 'A spoon of sugar'], a: 2, why: 'Dal, rajma, egg and paneer are sources of protein, which helps growth and strength. Rice, roti and potato mainly give carbohydrates.', l: 2 },
      { q: 'Which statement about the menstrual cycle and menstruation is correct?', o: ['They are two names for the same 3 to 7 days', 'The cycle lasts 3 to 7 days and menstruation lasts 28 to 30 days', 'Menstruation happens only once a year', 'Menstruation is the 3 to 7 days of blood discharge within a cycle of about 28 to 30 days'], a: 3, why: 'The cycle is the whole repeating period of about 28 to 30 days. Menstruation is only the part of it when blood is discharged.', l: 2 },
      { q: 'A message with a classmate’s photo is being forwarded in a class group without her consent. It reaches you. What should you do?', o: ['Not forward it, and tell a parent or teacher', 'Forward it to just one close friend', 'Add a funny comment like the others did', 'Save it to share later'], a: 0, why: 'Sharing someone’s personal information without consent is cyberbullying. Stop the chain and get help from a trusted adult.', l: 2 },
      { q: 'A girl’s period begins on 3 March, and her next period begins on 2 April. How long was this cycle, and what does it tell us?', o: ['20 days, which is too short to be healthy', '30 days, which is too long to be healthy', '30 days, which is within the healthy range of 21 to 35 days', '40 days, which is too long to be healthy'], a: 2, why: 'March has 31 days, so 3 March to 31 March is 28 days and 2 more days reach 2 April: 30 days. Cycles of 21 to 35 days can be healthy.', l: 3 },
      { q: 'Rohan says, “Only boys’ voices change in adolescence, because only boys have a voice box.” Which correction is right?', o: ['Rohan is right', 'Girls have a voice box too; it grows less, so their voice changes only slightly', 'Girls’ voices change much more than boys’ voices', 'The voice changes because of pimples, not the voice box'], a: 1, why: 'The voice box grows in both. In boys it grows more, so the voice turns hoarse and an Adam’s apple may show.', l: 3 },
      { q: 'Which set has only changes that are seen in both boys and girls during adolescence?', o: ['Facial hair, Adam’s apple, hoarse voice', 'Breast development, menstrual cycle, increase in height', 'Moustache, acne, menstrual cycle', 'Rapid increase in height, hair in the armpits, acne'], a: 3, why: 'Height, underarm hair and acne are common to both. Each of the other sets has at least one change seen mainly in boys only or in girls only.', l: 3 },
      { q: 'A doctor tells Anu that her body is not forming enough blood. Which nutrient does she most likely need more of, and which food gives it?', o: ['Calcium, from milk and curd', 'Iron, from milk and curd', 'Calcium, from spinach and figs', 'Iron, from spinach and rajma'], a: 3, why: 'Iron helps to form blood, and spinach, rajma, raisins and figs are sources of iron. Milk and curd are valued for calcium, which helps bones.', l: 3 },
      { q: 'Mood swings, a growing voice box and the start of the menstrual cycle look like very different changes. What one cause links them all?', o: ['Hormones released in the body', 'Eating too much oily food', 'Too little sleep', 'Playing too many sports'], a: 0, why: 'Hormones, released on signals from the brain, bring about the changes of puberty, and some also influence mood and behaviour.', l: 3 },
      { q: 'One line of this food chart is wrong. Which one?', o: ['Proteins: growth and strength', 'Iron: gives energy for play', 'Calcium: bone growth', 'Carbohydrates and fats: energy'], a: 1, why: 'Iron helps to form blood. Energy comes from carbohydrates and fats.', l: 3 },
      { q: 'These steps show how a harmful habit grows. P: a strong urge to take it again. Q: “just one time” because friends press. R: regular use, called substance abuse. S: damage to the lungs and memory. Which is the usual order?', o: ['P, Q, R, S', 'R, Q, P, S', 'Q, P, R, S', 'S, R, P, Q'], a: 2, why: 'It begins with one try (Q). The substance is addictive, so an urge follows (P), then regular use (R), and finally harm to the body and mind (S).', l: 3 },
      { q: 'Seema’s last four cycles were 26, 29, 31 and 34 days long. Which statement is correct?', o: ['Only the 29-day cycle is healthy', 'All four are within the healthy range of 21 to 35 days', 'The 34-day cycle shows that she is ill', 'A cycle is healthy only if every one has the same length'], a: 1, why: 'Cycles generally repeat every 28 to 30 days, but anything from 21 to 35 days can be healthy. All four numbers lie in that range.', l: 3 },
      { q: 'A girl of 9 has not started her periods, and a woman of 50 finds that hers have stopped. Which statement is correct?', o: ['Both need medicine at once', 'Only the girl’s case is normal', 'Only the woman’s case is normal', 'Both are normal: periods begin during adolescence and usually stop naturally between 45 and 55 years'], a: 3, why: 'The menstrual cycle starts as part of the changes of adolescence (about 10 to 19 years) and ends naturally at about 45 to 55 years.', l: 3 },
      { q: 'Until he was 10, Arjun mainly grew in height and weight. Now, at 13, his voice is hoarse, he has a thin moustache and he feels emotions more strongly. Which conclusion fits best?', o: ['He has entered adolescence, which brings both body changes and emotional changes', 'He is ill and needs medicine', 'Only the moustache is due to adolescence', 'Only the stronger emotions are due to adolescence'], a: 0, why: 'Before about 10 to 12 years, most changes are in height and weight. A hoarse voice, facial hair and stronger feelings together are signs of adolescence.', l: 3 }
    ],
    cards: [
      ['Adolescence', 'The stage of rapid growth between childhood and adulthood, about 10 to 19 years.'],
      ['Puberty', 'The stage when outer and inner changes turn an adolescent’s body into an adult body capable of reproduction.'],
      ['Secondary sexual characteristics', 'Features such as facial hair, a deeper voice and breast development that tell males from females but are not directly used in reproduction.'],
      ['Why does a boy’s voice turn hoarse?', 'His voice box grows. The bump it may form in the throat is the Adam’s apple.'],
      ['What causes acne?', 'More oily secretions from the skin clog the pores and can lead to infection.'],
      ['How long is one menstrual cycle?', 'Generally 28 to 30 days. From 21 to 35 days can be healthy.'],
      ['Menstruation', 'The phase of the cycle when blood is discharged from the body. It lasts 3 to 7 days.'],
      ['Which nutrient helps to form blood? Name two sources.', 'Iron. Spinach, rajma, raisins and figs.'],
      ['Which nutrient helps bones grow? Name two sources.', 'Calcium. Milk, curd, paneer, cheese and millets.'],
      ['Cyberbullying', 'Using phones or online platforms to harass others with misleading messages, false rumours or private information.'],
      ['Substance abuse', 'Regular use of harmful, addictive substances such as tobacco, alcohol or drugs.'],
      ['Hormones', 'Chemicals made in the body that regulate growth and development and cause the changes of puberty.']
    ],
    words: [
      ['Acne', 'A skin condition of adolescence in which small reddish pimples appear, mostly on the face.'],
      ['Adam’s apple', 'The bump seen in the throat of many adolescent boys when the voice box grows.'],
      ['Addiction', 'A strong urge to take a harmful substance again and again.'],
      ['Adolescence', 'The stage of life between childhood and adulthood, usually from 10 to 19 years.'],
      ['Balanced diet', 'Food that gives all the nutrients the body needs in the right amounts.'],
      ['Cyberbullying', 'Troubling or hurting someone using phones, computers or online platforms.'],
      ['Hormones', 'Chemicals produced in our body that control growth, development and many changes of adolescence.'],
      ['Menstrual cycle', 'A natural monthly process in girls and women that generally repeats every 28 to 30 days.'],
      ['Menstruation', 'The days of the menstrual cycle when blood is discharged from the body; also called the period.'],
      ['Mood swings', 'Quick changes in feelings, such as being cheerful at one time and low at another.'],
      ['Peer pressure', 'Feeling pushed to do something because friends or people of your age are doing it.'],
      ['Personal hygiene', 'Keeping your body clean to stay healthy and avoid infections.'],
      ['Puberty', 'The stage when the body changes, outside and inside, to become capable of reproduction.'],
      ['Sanitary pad', 'A clean absorbent pad used during menstruation to stay comfortable and healthy.'],
      ['Secondary sexual characteristics', 'Body features that help to tell males and females apart but take no direct part in reproduction.'],
      ['Substance abuse', 'Regular use of harmful, addictive substances such as tobacco, gutka, alcohol or drugs.'],
      ['Voice box', 'The structure in the throat that helps us speak. It grows during adolescence.']
    ],
    mistakes: [
      'Adolescence is only about body changes → it also brings emotional and behavioural changes.',
      'Everyone should change at the same age → the timing, nature and extent of changes differ from person to person, and that is normal.',
      'Menstruation is an illness or something unclean → it is a natural process and a sign of good reproductive health.',
      'The menstrual cycle and menstruation mean the same thing → the cycle is the whole 28 to 30 days; menstruation is the 3 to 7 days of blood discharge within it.',
      'Only boys’ voices change → the voice box grows in girls too, but less, so the change is slight.',
      'Trying a harmful substance once does no harm → these substances are addictive, and many addictions began with “just one time”.'
    ]
  };
})();
