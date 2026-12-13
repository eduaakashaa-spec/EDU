/* Science Studio (CBSE Class 7), Chapter 1 The Ever-Evolving World of Science: Quick sheet and Tips and tricks
   (drawn by static/js/studio_extras.js with the figure kit static/js/studio_figs.js; shapes in tools/studio_extras/check.js).
   Scope: NCERT Curiosity Class 7, Chapter 1, and the lesson page static/js/science7_ch1.js. The chapter is a short opening chapter:
   science as a process, the big questions of the year (materials, electricity, changes, heat and water, life processes, time,
   light and shadows, the Earth, Moon and Sun) and the activity Question the Answer. The fair test and observation versus inference
   come from the lesson page, not from the book's text, so they are marked (enrichment). No TeX: Class 7 pages load no KaTeX. */
(function () {
  var F = window.SX_FIG, C = F.C;
  var K = { sun: '#fff1d6', haldi: '#f2b90f', red: '#c23a3a', cloth: '#fbf6ea', sea: '#bcd9f5', land: '#dff3e8', rock: '#9aa6bf', ice: '#e3effd' };
  function T(x, y, t, o) { return F.lab(x, y, t, Object.assign({ s: 11, c: C.navy, b: 1 }, o || {})); }
  function N(x, y, t, o) { return F.lab(x, y, t, Object.assign({ s: 10, c: C.ink }, o || {})); }
  function sun(cx, cy, r) {
    var s = '', k, a;
    for (k = 0; k < 8; k++) { a = k * Math.PI / 4; s += F.line(cx + (r + 3) * Math.cos(a), cy + (r + 3) * Math.sin(a), cx + (r + 7) * Math.cos(a), cy + (r + 7) * Math.sin(a), { c: C.amber, w: 1.3 }); }
    return s + F.circ(cx, cy, r, { fill: K.sun, c: C.amber, w: 1.4 });
  }
  function plane(x, y, col) { return F.poly([[x + 22, y], [x - 12, y - 9], [x - 4, y], [x - 12, y + 7]], { fill: col || C.f1, c: C.navy, w: 1.2 }); }
  function bubble(x, y, w, h, t, col, fill) { return F.rect(x, y, w, h, { fill: fill || '#ffffff', c: col || C.navy, w: 1.2, r: 6 }) + N(x + w / 2, y + h / 2, t, { s: 9.5 }); }
  // the lamp symbol as in the book's table of symbols (a circle with a cross inside) centred at (x, y) on a horizontal wire
  function lampSym(x, y, on) {
    return F.circ(x, y, 10, { fill: on ? '#fff1b8' : '#ffffff', c: C.ink, w: 1.5 }) + F.line(x - 7.1, y - 7.1, x + 7.1, y + 7.1, { c: C.ink, w: 1.4 }) + F.line(x - 7.1, y + 7.1, x + 7.1, y - 7.1, { c: C.ink, w: 1.4 });
  }

  // ---- figures (each a function, so every place gets its own copy)
  function figLoop() {
    var P = [[100, 22, 'wonder', C.navy], [164, 58, 'ask', C.or], [100, 94, 'test', C.ok], [36, 58, 'learn', C.blue]], s = '';
    s += F.arrow(122, 28, 146, 42, { c: C.mut, w: 1.3, h: 5 }) + F.arrow(146, 74, 122, 88, { c: C.mut, w: 1.3, h: 5 }) + F.arrow(78, 88, 54, 74, { c: C.mut, w: 1.3, h: 5 }) + F.arrow(54, 42, 78, 28, { c: C.mut, w: 1.3, h: 5 });
    P.forEach(function (p) { s += F.rect(p[0] - 26, p[1] - 10, 52, 20, { fill: '#ffffff', c: p[3], w: 1.4, r: 10 }) + T(p[0], p[1], p[2], { s: 10, c: p[3] }); });
    s += plane(96, 58, C.or2);
    return F.svg(200, 116, s, 'science as a loop: wonder, ask a question, test it, learn, and the learning leads to new wonder');
  }
  function figSteps() {
    var L = ['observe', 'ask', 'guess', 'test', 'conclude'], s = '', i, x;
    for (i = 0; i < 5; i++) {
      x = 8 + i * 40;
      s += F.rect(x, 30, 34, 34, { fill: i === 3 ? C.or2 : C.f1, c: i === 3 ? C.or : C.navy, w: 1.2, r: 6 }) + T(x + 17, 47, String(i + 1), { s: 12, c: i === 3 ? C.or : C.navy });
      s += N(x + 17, 76, L[i], { s: 8.5 });
      if (i < 4) s += F.arrow(x + 35, 47, x + 40, 47, { c: C.mut, w: 1.1, h: 4 });
    }
    s += F.path('M181 30 Q181 12 100 12 Q25 12 25 26', { c: C.or, w: 1.2, dash: 1 }) + F.arrow(25, 24, 25, 29, { c: C.or, w: 1.2, h: 4 }) + N(100, 21, 'a new question', { s: 8.5, c: C.or });
    return F.svg(210, 88, s, 'five steps of an investigation: observe, ask a question, make a guess, test it, conclude, and the conclusion leads to a new question');
  }
  function figFair() {
    var s = T(105, 10, 'change one thing only', { s: 10 });
    s += N(26, 34, 'A', { b: 1, c: C.navy, s: 11 }) + plane(48, 34, C.f1) + F.line(74, 34, 154, 34, { c: C.blue, w: 1.2, dash: 1 }) + N(178, 34, '4.0 m', { s: 9.5 });
    s += N(26, 64, 'B', { b: 1, c: C.navy, s: 11 }) + plane(48, 64, C.f1) + F.circ(69, 64, 2.6, { fill: C.bad, c: C.bad, w: 1 }) + F.line(74, 64, 184, 64, { c: C.blue, w: 1.2, dash: 1 }) + N(200, 76, '5.5 m', { s: 9.5 });
    s += N(105, 90, 'same paper, folds, thrower and room', { s: 9, c: C.mut });
    return F.svg(220, 100, s, 'a fair test with two paper planes: plane B has one clip on its nose and flies 5.5 m, plane A has none and flies 4.0 m; everything else is the same');
  }
  function figInfer() {
    var s = bubble(8, 30, 82, 34, 'wet ground', C.navy, C.f1) + F.arrow(94, 47, 118, 47, { c: C.or, w: 1.4, h: 5 }) + bubble(122, 30, 82, 34, 'it rained?', C.or, C.or2);
    s += T(49, 16, 'I see', { s: 10 }) + T(163, 16, 'I work out', { s: 10, c: C.or }) + N(106, 80, 'an inference can be wrong', { s: 9, c: C.mut });
    return F.svg(212, 92, s, 'an observation, wet ground, leads to an inference, it may have rained; the inference can be wrong');
  }
  function figQA() {
    var s = F.rect(62, 40, 96, 26, { fill: C.or2, c: C.or, w: 1.4, r: 8 }) + T(110, 53, 'Just make it half!', { s: 9.5, c: C.or });
    s += bubble(4, 4, 96, 22, 'share a cake?', C.navy) + bubble(120, 4, 96, 22, 'essay too long?', C.navy) + bubble(4, 80, 96, 22, 'song too long?', C.navy) + bubble(120, 80, 96, 22, 'too much rice?', C.navy);
    s += F.line(70, 26, 86, 40, { c: C.f3, w: 1.2 }) + F.line(150, 26, 134, 40, { c: C.f3, w: 1.2 }) + F.line(70, 80, 86, 66, { c: C.f3, w: 1.2 }) + F.line(150, 80, 134, 66, { c: C.f3, w: 1.2 });
    return F.svg(220, 106, s, 'Question the Answer: one answer, just make it half, fits many different questions');
  }
  function figMaterials() {
    var s = F.line(20, 26, 20, 70, { c: C.ink, w: 1.4 }) + F.line(20, 26, 52, 26, { c: C.ink, w: 1.4 }) + F.cellSym(56, 26) + F.line(60, 26, 100, 26, { c: C.ink, w: 1.4 }) + lampSym(110, 26, true) + F.line(120, 26, 150, 26, { c: C.ink, w: 1.4 }) + F.line(150, 26, 150, 70, { c: C.ink, w: 1.4 });
    s += F.line(20, 70, 58, 70, { c: C.ink, w: 1.4 }) + F.line(112, 70, 150, 70, { c: C.ink, w: 1.4 });
    s += F.rect(58, 66, 42, 8, { fill: C.f2, c: C.navy, w: 1.1, r: 4 }) + '<ellipse cx="104" cy="70" rx="9" ry="6" fill="' + C.f2 + '" stroke="' + C.navy + '" stroke-width="1.1"/>';
    s += N(85, 86, 'steel spoon in the gap', { s: 9 }) + N(110, 8, 'glows', { s: 9, c: C.amber, b: 1 });
    s += F.rect(170, 18, 34, 26, { fill: K.cloth, c: C.mut, w: 1, r: 3 }) + F.circ(187, 31, 7, { fill: K.haldi, c: 'none', w: 0 }) + F.arrow(187, 47, 187, 59, { c: C.mut, w: 1.1, h: 4 }) + N(208, 53, 'soap', { s: 8.5, a: 'start' });
    s += F.rect(170, 62, 34, 26, { fill: K.cloth, c: C.mut, w: 1, r: 3 }) + F.circ(187, 75, 7, { fill: K.red, c: 'none', w: 0 }) + N(187, 98, 'haldi turns red', { s: 8.5 });
    return F.svg(236, 106, s, 'two questions about materials: a lamp glows when a steel spoon fills the gap in a circuit, and a yellow haldi stain turns red when it is washed with soap');
  }
  function figChange() {
    var s = F.rect(4, 4, 104, 84, { fill: '#ffffff', c: C.ok, w: 1.2, r: 8 }) + T(56, 16, 'can be reversed', { s: 9, c: C.ok });
    s += F.rect(16, 36, 22, 22, { fill: K.ice, c: C.blue, w: 1.2, r: 3 }) + F.arrow(44, 42, 62, 42, { c: C.ok, w: 1.2, h: 4 }) + F.arrow(62, 52, 44, 52, { c: C.ok, w: 1.2, h: 4 }) + '<ellipse cx="84" cy="50" rx="16" ry="6" fill="' + C.water + '" stroke="' + C.blue + '" stroke-width="1.2"/>';
    s += N(27, 72, 'ice', { s: 9 }) + N(84, 72, 'water', { s: 9 });
    s += F.rect(116, 4, 104, 84, { fill: '#ffffff', c: C.bad, w: 1.2, r: 8 }) + T(168, 16, 'cannot be reversed', { s: 9, c: C.bad });
    s += F.circ(136, 46, 11, { fill: '#9fd38f', c: C.ok, w: 1.2 }) + F.arrow(152, 46, 182, 46, { c: C.bad, w: 1.2, h: 4 }) + F.circ(198, 46, 11, { fill: '#fde68a', c: C.amber, w: 1.2 });
    s += N(136, 72, 'raw', { s: 9 }) + N(198, 72, 'ripe', { s: 9 });
    return F.svg(224, 92, s, 'two kinds of change: ice melting to water can be reversed by freezing; a raw fruit ripening cannot be reversed');
  }
  function figWater() {
    var s = F.rect(4, 80, 92, 24, { fill: K.sea, c: 'none', w: 0, r: 4 }) + F.rect(96, 80, 120, 24, { fill: K.land, c: 'none', w: 0, r: 0 }) + F.poly([[150, 80], [178, 40], [206, 80]], { fill: K.rock, c: C.navy, w: 1 });
    s += sun(24, 22, 9) + N(50, 94, 'sea', { s: 9, b: 1, c: C.navy });
    s += F.arrow(56, 76, 92, 40, { c: C.or, w: 1.3, h: 5, dash: 1 }) + N(48, 52, 'evaporates', { s: 8.5, a: 'end' });
    s += '<ellipse cx="114" cy="26" rx="20" ry="9" fill="#ffffff" stroke="' + C.navy + '" stroke-width="1.1"/><ellipse cx="132" cy="22" rx="16" ry="10" fill="#ffffff" stroke="' + C.navy + '" stroke-width="1.1"/>';
    s += F.line(112, 40, 109, 50, { c: C.blue, w: 1.3 }) + F.line(124, 40, 121, 50, { c: C.blue, w: 1.3 }) + F.line(136, 40, 133, 50, { c: C.blue, w: 1.3 }) + F.line(118, 56, 115, 66, { c: C.blue, w: 1.3 }) + F.line(130, 56, 127, 66, { c: C.blue, w: 1.3 });
    s += N(156, 22, 'rain', { s: 9, a: 'start' }) + F.arrow(122, 84, 122, 100, { c: C.navy, w: 1.2, h: 4 }) + N(128, 113, 'seeps underground', { s: 8.5, a: 'start' });
    return F.svg(220, 120, s, 'heat from the Sun evaporates sea water; it falls as rain, sometimes far away, and some of it seeps underground');
  }
  function figShadow() {
    // to scale: the ray from the Sun (166, 16) through the top of the stick (130, 40) reaches the ground (y = 90) at the end of the shadow, x = 55
    var s = F.line(10, 90, 210, 90, { c: C.ink, w: 1.4 }) + F.line(55, 90, 130, 90, { c: C.ink, w: 5 }) + F.line(130, 90, 130, 40, { c: '#8a5a2b', w: 4 });
    s += sun(166, 16, 6) + F.line(161, 19.3, 55, 90, { c: C.or, w: 1.2, dash: 1 });
    s += N(92, 102, 'shadow', { s: 9.5, b: 1, c: C.navy }) + N(138, 66, 'stick', { s: 9, a: 'start' }) + N(84, 58, 'straight ray', { s: 9, c: C.or });
    return F.svg(220, 110, s, 'a stick in sunlight: the straight ray from the Sun past the top of the stick marks the end of its shadow; as the Sun moves, the shadow moves');
  }
  function figDayNight() {
    var s = sun(22, 54, 13) + F.arrow(44, 34, 96, 34, { c: C.amber, w: 1.2, h: 5 }) + F.arrow(44, 54, 96, 54, { c: C.amber, w: 1.2, h: 5 }) + F.arrow(44, 74, 96, 74, { c: C.amber, w: 1.2, h: 5 });
    s += F.circ(134, 54, 28, { fill: '#2b3a67', c: 'none', w: 0 }) + '<path d="M134 26 A28 28 0 0 0 134 82 Z" fill="' + C.water + '"/>' + F.circ(134, 54, 28, { c: C.navy, w: 1.4 });
    s += N(118, 96, 'day', { s: 9.5, b: 1, c: C.navy }) + N(152, 96, 'night', { s: 9.5, b: 1, c: C.navy });
    s += F.circ(190, 30, 6, { fill: '#d9dde6', c: C.navy, w: 1.1 }) + N(190, 46, 'Moon', { s: 9 });
    s += F.path('M120 18 Q134 10 148 18', { c: C.or, w: 1.2 }) + F.arrow(146, 17, 150, 20, { c: C.or, w: 1.2, h: 4 }) + N(134, 6, 'Earth spins', { s: 8.5, c: C.or });
    return F.svg(210, 106, s, 'the half of the Earth facing the Sun has day and the other half has night; the Earth spins on its axis and the Moon goes around the Earth');
  }
  function figPattern() {
    // shadow lengths of one stick on one day, bars to scale: 1 cm of shadow = 1 px
    var D = [['8 am', 60], ['noon', 15], ['3 pm', 45]], s = F.line(30, 96, 200, 96, { c: C.mut, w: 1.2 }), i;
    for (i = 0; i < 3; i++) {
      var x = 50 + i * 55, h = D[i][1];
      s += F.rect(x, 96 - h, 26, h, { fill: i === 1 ? C.or2 : C.f2, c: i === 1 ? C.or : C.navy, w: 1.2, r: 2 }) + N(x + 13, 106, D[i][0], { s: 9 }) + N(x + 13, 96 - h - 8, h + ' cm', { s: 9, b: 1, c: C.navy });
    }
    return F.svg(220, 114, s, 'a pattern in shadow lengths: 60 cm at 8 am, 15 cm at noon and 45 cm at 3 pm; the shadow is shortest around midday');
  }

  window.SX = {
    studio: 'science7', id: 'ch1',

    sheet: {
      title: 'The Ever-Evolving World of Science',
      sub: 'Science as a way of thinking, and the big questions you will explore in Curiosity this year.',
      parts: [
        { name: 'Science is a process', panels: [
          { name: 'A way of thinking', fig: figLoop(),
            pts: ['Science is not just a book of facts. It is a <b>process</b>', 'It welcomes curiosity and stays open to the unknown', 'Class 7 asks deeper questions: How do things work? Why do events happen the way they do?', 'We look for <b>patterns</b> in nature and learn from them'] },
          { name: 'Steps of an investigation', given: 'from Class 6', fig: figSteps(),
            pts: ['Observe, ask a question, make a guess, test it, then conclude', 'A conclusion often leads to a new question', 'Even a result you expected can raise new questions'] },
          { name: 'A fair test (enrichment)', fig: figFair(),
            pts: ['Change only <b>one</b> thing; keep everything else the same', 'Measure the result and repeat each test a few times', 'If two things change together, you cannot tell which one made the difference'] },
          { name: 'Observation or inference (enrichment)', fig: figInfer(),
            pts: ['<b>Observation</b>: what you notice with your senses or measure with an instrument', '<b>Inference</b>: what you work out from it. It can be wrong, so test it'] },
          { name: 'Question the Answer', fig: figQA(),
            pts: ['You get an answer and invent questions that could lead to it', '"To be a wise person, you must be a whys person."', 'Good scientists ask good questions, not only find answers'] }
        ] },
        { name: 'Your journey this year', panels: [
          { name: 'Materials and electricity', given: 'Ch 2, 3, 4', fig: figMaterials(),
            pts: ['Why are some fruits sour? Why does a haldi stain turn red when washed with soap?', 'With cells, lamps and wires we find other properties of materials', 'Sorting materials leads to <b>metals</b> and <b>non-metals</b>'] },
          { name: 'Changes around us', given: 'Ch 5', fig: figChange(),
            pts: ['A torch battery runs out, ice melts, fruits ripen, rocks break into pebbles', 'Some changes can be reversed; others cannot'] },
          { name: 'Heat and the journey of water', given: 'Ch 7', fig: figWater(),
            pts: ['Heat flows: an ice cube melts in a glass, a glacier melts on a mountain', 'With the heat of the Sun, sea water evaporates and later falls as rain', 'Some rain water seeps into the ground, perhaps far away'] },
          { name: 'Life processes', given: 'Ch 6, 9, 10',
            pts: ['Our bodies change, quite quickly in the middle-school years', 'To grow, we eat and breathe; blood circulates nutrients all over the body', 'Plants need food too. How do they get it? Do they breathe?'] },
          { name: 'Time, motion and shadows', given: 'Ch 8, 11', fig: figShadow(),
            pts: ['How do we measure time? How fast does something happen?', 'Early humans used the position of shadows in the Sun to tell the time', 'Light travels in straight lines, so objects cast shadows'] },
          { name: 'Earth, Moon and Sun', given: 'Ch 12', fig: figDayNight(),
            pts: ['Day and night depend on receiving light from the Sun', 'The Earth and the Moon cast shadows too, and this leads to <b>eclipses</b>', 'These movements affect life on our planet'] },
          { name: 'Science and responsibility',
            pts: ['The fields of science are linked: an idea in one helps you ask questions in another', 'Science can help us meet environmental challenges and live in a more sustainable way'] }
        ] }
      ],
      boxes: [
        { kind: 'trick', title: 'Ask a better question', items: ['Turn "I wonder" into "What happens if I change...?"', 'A good question can be tested', 'Ask "how" and "why", then "how do I know?"'] },
        { kind: 'mistake', title: 'Common mistakes', items: ['Thinking science is only facts to learn by heart: it is a way of asking and testing', 'Calling an inference an observation: "it rained" was not seen, it was worked out (enrichment)', 'Changing two things in one test, then saying which one mattered (enrichment)', 'Stopping when a result matches your guess: repeat it and ask the next question', 'Saying night comes because the Sun stops shining: your side of the Earth has turned away'] },
        { kind: 'key', title: 'Words to know', items: ['Pattern: something that repeats in a regular way, such as day after night', 'Property: a feature of a material, such as taste or whether it lets current pass'] }
      ]
    },

    tips: {
      title: 'The Ever-Evolving World of Science',
      tagline: 'Wonder, ask, test, learn, and wonder again.',
      about: { text: 'This opening chapter shows that science is a <b>process</b>, not a list of facts. You notice something, ask a question, test your idea and learn, and what you learn leads to new questions. The chapter also gives a first look at the year: materials, electricity, changes, heat and water, life processes, time, light and shadows, and the Earth, Moon and Sun.', fig: figLoop() },
      example: { text: 'Worked example (enrichment). Riya tests paper planes. Plane A has no clip; plane B has one clip on its nose. Everything else is the same. A flies 4.1 m, 3.9 m and 4.0 m. B flies 5.4 m, 5.6 m and 5.5 m. B flew farther in every throw, and the clip was the only difference, so in this test the clip made the plane fly farther. The test says nothing about two or more clips.', fig: figFair() },
      remember: ['Science is a process: it keeps asking new questions', 'A fair test changes one thing only (enrichment)', '"To be a wise person, you must be a whys person."', 'The chapters are linked: shadows lead to eclipses, materials lead to circuits'],
      tips: [
        { icon: 'search', col: 'navy', title: 'Turn a wonder into a question', how: 'Start from something you notice. Then ask a question you could test with simple things at home or in school.', fig: figSteps(),
          ex: ['Notice: my paper plane dips and falls quickly', 'Question: does a heavier nose make it fall sooner?', 'Test: change only the nose and throw each plane three times'] },
        { icon: 'scale', col: 'or', title: 'Change one thing only', how: 'Choose the one thing you will change. Keep the paper, the folds, the thrower and the room the same. Then any difference comes from that one thing. (enrichment)',
          ex: ['Arjun throws plane A (thin paper) hard and plane B (thick paper) gently', 'Two things changed, so he cannot say thin paper is better'] },
        { icon: 'loop', col: 'ok', title: 'Repeat before you decide', how: 'One throw can be spoilt by a slip or a puff of wind. Repeat each test a few times and see if the result holds. (enrichment)',
          ex: ['A: 4.1, 3.9, 4.0 m. B: 5.4, 5.6, 5.5 m', 'B is ahead in all three throws, so the result is not just chance'] },
        { icon: 'eye', col: 'vio', title: 'Seen or worked out?', how: 'Ask: did I notice this with my senses or an instrument, or did I work it out? Worked-out ideas are inferences and may be wrong. (enrichment)', fig: figInfer(),
          ex: ['"The lamp does not glow": observation', '"The cell has run out": inference. A loose wire could also be the reason'] },
        { icon: 'graph', col: 'teal', title: 'Look for a pattern', how: 'Write your readings in order and look at how they change. A pattern lets you make a sensible guess.', fig: figPattern(),
          ex: ['Shadow of one stick: 60 cm at 8 am, 15 cm at noon, 45 cm at 3 pm', 'Shortest at noon, when the Sun is highest in the sky'] },
        { icon: 'star', col: 'amber', title: 'Question the Answer', how: 'Take an answer and invent questions that lead to it. It trains you to ask many kinds of questions.', fig: figQA(),
          ex: ['Answer: "Just add some milk."', 'Questions: "My tea is too strong. What should I do?" "How do I make the dough softer?"'] },
        { icon: 'layers', col: 'navy', title: 'Link the chapters', how: 'An idea from one chapter helps in another. Use what you know about light to explain things in the sky.', fig: figDayNight(),
          ex: ['Light travels in straight lines, so objects cast shadows', 'The Earth and the Moon cast shadows too: eclipses (Chapter 12)'] }
      ],
      types: { title: 'Two kinds of change', items: [
        { name: 'Can be reversed', note: 'ice melts into water; water freezes back into ice', fig: figChange() },
        { name: 'Cannot be reversed', note: 'a fruit ripens; a torch battery runs out; a rock breaks into pebbles' }
      ] },
      checklist: ['Can you say why science is called a process?', 'Can you name the steps of an investigation in order?', 'Can you plan a test that changes only one thing? (enrichment)', 'Can you tell an observation from an inference? (enrichment)', 'Can you give one question from each big area of the year?', 'Can you play Question the Answer with a friend?'],
      motto: 'To be a wise person, be a whys person.'
    }
  };
})();
