/* Science Studio (Class 7, NCERT Curiosity), Chapter 6 Adolescence: A Stage of Growth and Change: Quick sheet and Tips and tricks
   (drawn by static/js/studio_extras.js with the figure kit static/js/studio_figs.js; shapes in tools/studio_extras/check.js).
   Scope: exactly what the Curiosity chapter and the lesson page static/js/science7_ch6.js cover, in the same factual, respectful tone:
   the stages of life, changes in adolescence and their different timing, puberty, the menstrual cycle as a natural process, emotions,
   nutrition, hygiene, exercise, a balanced social life, saying NO to harmful substances, and hormones in general terms.
   Figures are timelines, charts and lists only; no body diagrams. Numbers: adolescence about 10 to 19 years; cycle generally 28 to 30
   days (21 to 35 days can be healthy); menstruation 3 to 7 days; it stops naturally at about 45 to 55 years; helpline 14446. */
(function () {
  var F = window.SX_FIG, C = F.C;
  var K = { pink: '#fde4ea', rose: '#c2456b', red: '#d64545', calm: '#e8f1fb', mint: '#dff3e8', sun: '#fff1d6' };
  function T(x, y, t, o) { return F.lab(x, y, t, Object.assign({ s: 11, c: C.navy, b: 1 }, o || {})); }
  function N(x, y, t, o) { return F.lab(x, y, t, Object.assign({ s: 10, c: C.ink }, o || {})); }
  function r1(v) { return Math.round(v * 10) / 10; }
  function pill(x, y, w, h, fill, c) { return F.rect(x, y, w, h, { fill: fill, c: c || C.navy, w: 1.3, r: h / 2 }); }

  // ---- figures (each a function, so every place gets its own copy)
  function figStages() {
    var st = [['infancy', C.f1], ['childhood', C.f1], ['adolescence', C.or2], ['adulthood', C.f1], ['old age', C.f1]], x = 6, w = [40, 48, 66, 52, 40], s = '';
    st.forEach(function (p, i) {
      var hi = i === 2;
      s += F.rect(x, 30, w[i], 26, { fill: p[1], c: hi ? C.or : C.navy, w: hi ? 1.8 : 1.2, r: 5 });
      s += N(x + w[i] / 2, 43, p[0], { s: hi ? 9.5 : 8.5, b: hi ? 1 : 0, c: hi ? C.or : C.navy });
      x += w[i] + 4;
    });
    s += F.arrow(6, 68, 266, 68, { c: C.mut, w: 1.3, h: 6 }) + N(136, 80, 'age', { s: 9, c: C.mut });
    s += F.line(104, 22, 104, 30, { c: C.or, w: 1 }) + F.line(164, 22, 164, 30, { c: C.or, w: 1 }) + F.line(104, 22, 164, 22, { c: C.or, w: 1 });
    s += T(134, 12, 'about 10 to 19 years', { s: 10, c: C.or });
    return F.svg(272, 88, s, 'the five stages of human life: infancy, childhood, adolescence from about 10 to 19 years, adulthood and old age');
  }
  function figChanges() {
    function col(x, w, head, fill, c, lines) {
      var s = F.rect(x, 6, w, 112, { fill: fill, c: c, w: 1.3, r: 8 }) + T(x + w / 2, 19, head, { s: 9.5, c: c });
      lines.forEach(function (t, i) { s += N(x + w / 2, 38 + i * 16, t, { s: 9 }); });
      return s;
    }
    var s = col(4, 84, 'in both', C.f1, C.navy, ['grow taller fast', 'more weight', 'more strength', 'pimples (acne)', 'body hair', 'voice box grows']);
    s += col(92, 84, 'often in boys', C.calm, C.blue, ['voice hoarse', 'Adam’s apple', 'moustache, beard', 'wider shoulders']);
    s += col(180, 84, 'often in girls', K.pink, K.rose, ['breasts develop', 'periods begin', 'voice changes', 'only slightly']);
    return F.svg(268, 124, s, 'changes of adolescence seen in both boys and girls, changes often seen in boys and changes often seen in girls; timing differs for everyone');
  }
  function figCycle() {
    var cx = 62, cy = 62, R = 46, s = '', i;
    for (i = 0; i < 28; i++) {
      var a = -Math.PI / 2 + i * 2 * Math.PI / 28;
      s += F.circ(cx + R * Math.cos(a), cy + R * Math.sin(a), 4, { fill: i < 5 ? K.red : '#ffffff', c: i < 5 ? K.red : C.f3, w: 1 });
    }
    s += T(cx, cy - 7, 'one cycle', { s: 10 }) + N(cx, cy + 8, 'about 28 days', { s: 9.5 });
    s += F.circ(132, 24, 4, { fill: K.red, c: K.red, w: 1 }) + N(142, 24, 'period: 3 to 7 days', { a: 'start', s: 9.5 });
    s += F.circ(132, 44, 4, { fill: '#ffffff', c: C.f3, w: 1 }) + N(142, 44, 'rest of the cycle', { a: 'start', s: 9.5 });
    s += N(132, 74, 'healthy range:', { a: 'start', s: 9.5, b: 1, c: C.navy }) + N(132, 88, '21 to 35 days', { a: 'start', s: 9.5 });
    s += N(132, 108, 'then it repeats', { a: 'start', s: 9.5, c: C.mut });
    return F.svg(252, 120, s, 'a ring of 28 dots for one menstrual cycle; the first five red dots are the days of the period, which may last 3 to 7 days; 21 to 35 days can be healthy');
  }
  function figFeel() {
    var rows = [['strong emotions', 'music, dance, sports'], ['more sensitive', 'kindness, social work'], ['new curiosity', 'create, explore'], ['feeling low', 'talk to a trusted adult']], s = '';
    s += T(61, 10, 'feeling', { s: 10, c: C.mut }) + T(198, 10, 'a positive way', { s: 10, c: C.ok });
    rows.forEach(function (r, i) {
      var y = 22 + i * 26;
      s += pill(6, y, 110, 20, K.calm, C.navy) + N(61, y + 10, r[0], { s: 9 }) + F.arrow(120, y + 10, 136, y + 10, { c: C.or, w: 1.3, h: 5 });
      s += pill(140, y, 116, 20, K.mint, C.ok) + N(198, y + 10, r[1], { s: 9 });
    });
    return F.svg(262, 128, s, 'four feelings of adolescence, each matched with a positive way to handle it: music and sports, kindness, creating and exploring, and talking to a trusted adult');
  }
  function figPlate() {
    var cx = 62, cy = 58, r = 46, s = '';
    s += F.circ(cx, cy, r + 6, { fill: '#ffffff', c: C.f3, w: 1.4 });
    s += '<path d="M' + cx + ' ' + cy + ' L' + cx + ' ' + (cy - r) + ' A' + r + ' ' + r + ' 0 0 1 ' + (cx + r) + ' ' + cy + ' Z" fill="' + K.sun + '" stroke="' + C.navy + '" stroke-width="1"/>';
    s += '<path d="M' + cx + ' ' + cy + ' L' + (cx + r) + ' ' + cy + ' A' + r + ' ' + r + ' 0 0 1 ' + cx + ' ' + (cy + r) + ' Z" fill="' + K.mint + '" stroke="' + C.navy + '" stroke-width="1"/>';
    s += '<path d="M' + cx + ' ' + cy + ' L' + cx + ' ' + (cy + r) + ' A' + r + ' ' + r + ' 0 0 1 ' + (cx - r) + ' ' + cy + ' Z" fill="' + C.or2 + '" stroke="' + C.navy + '" stroke-width="1"/>';
    s += '<path d="M' + cx + ' ' + cy + ' L' + (cx - r) + ' ' + cy + ' A' + r + ' ' + r + ' 0 0 1 ' + cx + ' ' + (cy - r) + ' Z" fill="' + C.f1 + '" stroke="' + C.navy + '" stroke-width="1"/>';
    s += N(cx + 21, cy - 18, 'roti,', { s: 9 }) + N(cx + 21, cy - 8, 'rice', { s: 9 }) + N(cx + 21, cy + 16, 'fruit,', { s: 9 }) + N(cx + 21, cy + 26, 'veg', { s: 9 });
    s += N(cx - 21, cy + 16, 'dal,', { s: 9 }) + N(cx - 21, cy + 26, 'egg', { s: 9 }) + N(cx - 21, cy - 18, 'milk,', { s: 9 }) + N(cx - 21, cy - 8, 'curd', { s: 9 });
    s += N(132, 24, 'energy', { a: 'start', b: 1, c: C.amber }) + N(132, 40, 'vitamins, minerals', { a: 'start', b: 1, c: C.ok });
    s += N(132, 56, 'protein', { a: 'start', b: 1, c: C.or }) + N(132, 72, 'calcium', { a: 'start', b: 1, c: C.navy }) + N(132, 96, 'plus clean water', { a: 'start', s: 9.5, c: C.mut });
    return F.svg(240, 116, s, 'a balanced plate in four parts: roti or rice for energy, fruit and vegetables for vitamins and minerals, dal or egg for protein, and milk or curd for calcium');
  }
  function figFood() {
    return F.svg(250, 112, F.grid(4, 4, [70, 100, 72], 21, [['nutrient', 'foods', 'helps'], ['protein', 'dal, rajma, egg', 'growth'], ['calcium', 'milk, curd, millets', 'bones'], ['iron', 'spinach, rajma, figs', 'blood'], ['carbohydrates', 'roti, rice, millets', 'energy']], { s: 9 }),
      'a table: protein from dal, rajma and egg helps growth; calcium from milk, curd and millets helps bones; iron from spinach, rajma and figs helps form blood; carbohydrates from roti, rice and millets give energy');
  }
  function figHormone() {
    var s = F.rect(6, 24, 66, 34, { fill: C.f1, c: C.navy, w: 1.3, r: 8 }) + T(39, 35, 'brain', { s: 10 }) + N(39, 48, 'sends a signal', { s: 8.5 });
    s += F.arrow(76, 41, 96, 41, { c: C.or, w: 1.5, h: 6 });
    s += F.rect(100, 24, 66, 34, { fill: C.or2, c: C.or, w: 1.3, r: 8 }) + T(133, 35, 'hormones', { s: 10, c: C.or }) + N(133, 48, 'are released', { s: 8.5 });
    s += F.arrow(170, 41, 190, 41, { c: C.or, w: 1.5, h: 6 });
    s += F.rect(194, 10, 60, 18, { fill: '#ffffff', c: C.navy, w: 1.1, r: 6 }) + N(224, 19, 'growth', { s: 9 });
    s += F.rect(194, 32, 60, 18, { fill: '#ffffff', c: C.navy, w: 1.1, r: 6 }) + N(224, 41, 'puberty', { s: 9 });
    s += F.rect(194, 54, 60, 18, { fill: '#ffffff', c: C.navy, w: 1.1, r: 6 }) + N(224, 63, 'mood', { s: 9 });
    s += N(130, 86, 'hormones are chemicals made in our own body', { s: 9.5, c: C.mut });
    return F.svg(260, 94, s, 'the brain sends a signal, hormones are released at the right time, and they bring growth, the changes of puberty and changes in mood');
  }
  function figNo() {
    var cx = 50, cy = 50, r = 38, pts = [], i;
    for (i = 0; i < 8; i++) { var a = Math.PI / 8 + i * Math.PI / 4; pts.push([r1(cx + r * Math.cos(a)), r1(cy + r * Math.sin(a))]); }
    var s = F.poly(pts, { fill: C.bad, c: '#8f2020', w: 1.6 }) + F.lab(cx, cy + 1, 'NO', { s: 22, b: 1, c: '#ffffff' });
    ['tobacco, gutka, beedi', 'cigarettes', 'alcohol', 'illegal drugs'].forEach(function (t, k) {
      var y = 18 + k * 18, w = t.length * 5.2;
      s += N(104, y, t, { a: 'start', s: 9.5 }) + F.line(102, y, 106 + w, y, { c: C.bad, w: 1.3 });
    });
    s += N(104, 94, 'the first time and every time', { a: 'start', s: 9.5, b: 1, c: C.navy });
    return F.svg(278, 104, s, 'a red stop sign saying NO beside tobacco, gutka, beedi, cigarettes, alcohol and illegal drugs, each crossed out: say no the first time and every time');
  }
  function figSlide() {
    var steps = [['curiosity', 'or peer', 'pressure'], ['“just one', 'time”'], ['strong urge', 'to take it', 'again'], ['regular use:', 'substance', 'abuse']], s = '';
    steps.forEach(function (p, i) {
      var x = 4 + i * 66, y = 6 + i * 16, hi = i === 3, top = y + 21 - (p.length - 1) * 5.5;
      s += F.rect(x, y, 58, 42, { fill: hi ? '#fde4e4' : C.f1, c: hi ? C.bad : C.navy, w: 1.3, r: 6 });
      p.forEach(function (t, k) { s += N(x + 29, top + k * 11, t, { s: 8.5, c: hi ? C.bad : C.ink }); });
      if (i < 3) s += F.arrow(x + 58, y + 26, x + 66, y + 36, { c: C.or, w: 1.3, h: 5 });
    });
    s += N(135, 110, 'best place to stop: before the first time', { s: 9.5, b: 1, c: C.ok });
    return F.svg(270, 120, s, 'four steps going down: curiosity or peer pressure, just one time, a strong urge to take it again, and regular use called substance abuse; the best place to stop is before the first time');
  }
  function figOnline() {
    var s = F.rect(6, 6, 116, 92, { fill: C.ok2, c: C.ok, w: 1.3, r: 8 }) + F.rect(128, 6, 116, 92, { fill: '#fde4e4', c: C.bad, w: 1.3, r: 8 });
    s += T(64, 20, 'do', { c: C.ok }) + T(186, 20, 'do not', { c: C.bad });
    ['be polite, respectful', 'think before posting', 'protect your privacy', 'tell a trusted adult'].forEach(function (t, i) { s += N(64, 40 + i * 16, t, { s: 9 }); });
    ['photos to strangers', 'share passwords', 'spread rumours', 'hide bullying'].forEach(function (t, i) { s += N(186, 40 + i * 16, t, { s: 9 }); });
    return F.svg(250, 104, s, 'social media dos and do nots: be polite, think before posting, protect your privacy and tell a trusted adult; do not send photos to strangers, share passwords, spread rumours or hide bullying');
  }
  function figHygiene() {
    var items = [['bathe daily', K.calm], ['clean clothes', K.calm], ['brush twice', K.calm], ['clean pads (periods)', K.pink], ['play, exercise', K.mint], ['enough sleep', K.mint]], s = '';
    items.forEach(function (p, i) {
      var x = 6 + (i % 2) * 134, y = 8 + Math.floor(i / 2) * 28;
      s += pill(x, y, 128, 22, p[1], C.navy) + F.path('M' + (x + 10) + ' ' + (y + 11) + ' l4 4 l8 -8', { c: C.ok, w: 2 }) + N(x + 26, y + 11, p[0], { a: 'start', s: 9 });
    });
    return F.svg(276, 94, s, 'six healthy habits: bathe daily, wear clean clothes, brush twice, use clean pads during periods, play and exercise, and get enough sleep');
  }

  window.SX = {
    studio: 'science7', id: 'ch6',

    sheet: {
      title: 'Adolescence: A Stage of Growth and Change',
      sub: 'The stages of life, the changes of adolescence, the menstrual cycle, feelings, healthy habits, saying NO, and what hormones do.',
      parts: [
        { name: 'Growing up', panels: [
          { name: 'Stages of life', fig: figStages(),
            pts: ['Infancy, childhood, adolescence, adulthood, old age', 'Adolescence: a period of rapid growth and development, usually 10 to 19 years', 'The body gets ready for adulthood', 'Each person goes through the stages at their own pace'] },
          { name: 'Changes you can see', fig: figChanges(),
            pts: ['Height increases fast; weight and strength go up', 'The voice box grows: the voice turns hoarse in boys, changes slightly in girls', 'More oil from the skin can clog pores: acne (pimples)', 'Timing and extent differ from person to person: early or late, both are normal'] },
          { name: 'Puberty', pts: ['Puberty: the stage when outer and inner changes turn the body into an adult body capable of reproduction', 'Facial hair, a deeper voice and breast development are secondary sexual characteristics', 'They are natural signs that puberty has begun'] },
          { name: 'The menstrual cycle', fig: figCycle(),
            pts: ['A natural process in girls and a sign of good reproductive health', 'It generally repeats every 28 to 30 days; 21 to 35 days can be healthy', 'Menstruation (the period) may last 3 to 7 days', 'It stops naturally at about 45 to 55 years', 'Myths such as keeping girls apart have no scientific basis'] },
          { name: 'Hormones: the why', fig: figHormone(),
            pts: ['Hormones are chemicals made in our own body', 'They are made in different parts of the body and released in response to signals from the brain', 'They regulate growth and development; many changes of puberty are mainly due to hormones', 'Some hormones also influence mood'] }
        ] },
        { name: 'Living well', panels: [
          { name: 'Feelings and behaviour', fig: figFeel(),
            pts: ['Mood swings, stronger emotions and more sensitivity are common', 'They can also bring compassion, creativity and new interests', 'Music, dance and sports are healthy outlets'] },
          { name: 'Food for growing years', fig: figFood(),
            pts: ['Proteins help growth; carbohydrates and fats give energy', 'Calcium helps bones grow; iron helps to form blood', 'Girls lose some blood in each period, so they need enough iron', 'Too little iron or vitamin B12 can cause blood-related health problems'] },
          { name: 'Hygiene and exercise', fig: figHygiene(),
            pts: ['Bathe daily; keep the armpits and pubic region clean to avoid infections', 'During periods use a sanitary pad or a clean cloth pad; wrap a used pad in paper and put it in a dustbin', 'Exercise and sports build stamina and lift the mood'] },
          { name: 'A balanced social life', fig: figOnline(),
            pts: ['Politeness and respect make a safe, friendly place', 'Cyberbullying: harassing others online with false rumours, misleading messages or personal information shared without consent', 'If you are bullied, do not feel scared or helpless: tell parents and teachers'] },
          { name: 'Say NO to harmful substances', fig: figNo(),
            pts: ['Tobacco, gutka, cigarettes, beedi, alcohol and illegal drugs harm the body and mind', 'Addictive: a strong urge to take it again and again', 'Regular use is called substance abuse; it can cause breathing difficulties, memory loss and lung damage', 'Help: family, teachers, counsellors, doctors; national helpline 14446'] }
        ] }
      ],
      boxes: [
        { kind: 'key', title: 'Numbers to know', items: ['Adolescence: about 10 to 19 years', 'Menstrual cycle: generally 28 to 30 days; 21 to 35 days can be healthy', 'Period: 3 to 7 days. De-addiction helpline: 14446'] },
        { kind: 'mistake', title: 'Myths and mistakes', items: ['Everyone changes at the same age: no, timing differs and that is normal', 'Periods are an illness: no, they are a natural process', 'Only boys have a voice box that grows: girls too, but less', 'Adolescence brings only body changes: feelings and behaviour change too', 'Just once is harmless: these substances are addictive'] },
        { kind: 'tip', title: 'When in doubt', items: ['Talk to a parent, teacher or doctor you trust', 'Do not buy pills that promise fast growth: good food, play and patience work'] }
      ]
    },

    tips: {
      title: 'Adolescence: A Stage of Growth and Change',
      tagline: 'Every body has its own clock. Look after it with care.',
      about: { text: '<b>Adolescence</b> is the stage between childhood and adulthood, usually from about 10 to 19 years. The body grows fast, feelings become stronger and new interests appear. Most of these changes are guided by <b>hormones</b>, chemicals made in our own body. The changes come at different times for different people, and all of that is normal. Good food, cleanliness, play, kindness and a firm NO to harmful substances help you grow well.', fig: figStages() },
      example: { text: 'Riya is 12. Her friend has grown taller and has started her periods, but Riya has not, and she worries. What is true? The timing of changes differs from person to person, so Riya is not behind. When periods start, a cycle of about 28 to 30 days is common, and anything from 21 to 35 days can be healthy. If she still worries, she can talk to a parent, a teacher or a doctor.', fig: figCycle() },
      remember: ['Adolescence: about 10 to 19 years; everyone grows at their own pace', 'Hormones are chemicals made in our body; they guide growth and affect mood', 'Menstruation is natural, not an illness', 'Say NO the first time and every time'],
      tips: [
        { icon: 'clock', col: 'navy', title: 'Your own clock', how: 'Do not compare your growth with your friends. Some start early, some late. Both are normal. Ask a trusted adult if you are worried.', fig: figChanges(),
          ex: ['Friends have deeper voices and yours has not changed yet: normal', 'Ramesh, 11, has pimples: wash the face gently, do not squeeze them'] },
        { icon: 'search', col: 'teal', title: 'Fact or myth? Ask science', how: 'When you hear a rule about periods or growing up, ask: is there a scientific reason? Many old beliefs have none.', fig: figCycle(),
          ex: ['"Girls must be kept apart during periods": myth, no scientific basis', '"Every cycle must be exactly 28 days": myth, 21 to 35 days can be healthy'] },
        { icon: 'leaf', col: 'ok', title: 'Fill the plate', how: 'Check each meal for four things: energy, protein, calcium and iron, plus fruit or vegetables for vitamins. Swap chips and fizzy drinks for real food.', fig: figPlate(),
          ex: ['Roti + dal + curd + spinach + a guava: all covered', 'Iron: spinach, rajma, raisins, figs'] },
        { icon: 'drop', col: 'vio', title: 'Clean every day', how: 'A growing body sweats more and the skin makes more oil. Bathe daily, wear clean clothes and keep the armpits and pubic region clean.', fig: figHygiene(),
          ex: ['During periods: change pads, wrap the used pad in paper, put it in a dustbin', 'Acne: gentle washing with clean water helps'] },
        { icon: 'star', col: 'amber', title: 'Use strong feelings well', how: 'Mood swings are common. Name the feeling, then pick a healthy outlet: play, music, dance, drawing, or a talk with someone you trust.', fig: figFeel(),
          ex: ['Angry after low marks: go out to play, then say sorry if you shouted', 'Feeling low: talk to a parent or teacher'] },
        { icon: 'target', col: 'or', title: 'NO, the first time', how: 'Tobacco, gutka, alcohol and drugs are addictive. Many addictions start with "just one time". Say a clear NO, look at the person, and walk away. Tell an adult if they keep pushing.', fig: figSlide(),
          ex: ['"Just once, everyone does it": NO, and walk away', 'Help to stop: family, teachers, doctors, helpline 14446'] },
        { icon: 'eye', col: 'navy', title: 'Think before you click', how: 'Never send photos or personal details to strangers or virtual friends. Do not forward hurtful jokes. Keep rude messages and show them to an adult.', fig: figOnline(),
          ex: ['An unknown gamer asks for your photo and school: do not share, tell an adult', 'Classmate teased in the group chat: do not forward, ask the group to stop'] }
      ],
      checklist: ['Can you name the five stages of life and the age range of adolescence?', 'Can you list changes seen in both boys and girls, and say why timing differs?', 'Can you explain what puberty is and what hormones do?', 'Can you give the usual length of a menstrual cycle and of a period?', 'Can you link protein, calcium and iron to foods and to what they do?', 'Can you say what cyberbullying is and what to do about it?', 'Can you explain why "just one time" is risky?'],
      motto: 'Grow at your own pace, care for your body, and say NO when it matters.'
    }
  };
})();
