/* Science Studio (TN Class 10), Unit 21 Health and Diseases: Tips and tricks and Infographic
   (drawn by static/js/studio_extras.js with the figure kit static/js/studio_figs.js; shapes in tools/studio_extras/check.js).
   Tamil Nadu State Board Science, Class 10, Unit 21: abuse and child protection, drug, tobacco and alcohol abuse and rehabilitation, and the
   lifestyle disorders diabetes, obesity, heart disease, cancer and AIDS, with the textbook's figures (diabetes types 10 to 20% and 80 to 90%,
   fasting glucose above 140 mg/dl, cholesterol below 200 mg/dl, carcinomas 85% of tumours). The textbook judges obesity by weight above the
   standard (10% overweight, 20% obese) and gives the BMI formula; the adult BMI bands are WHO values and are marked (enrichment).
   Every figure is a function, so each place that shows it gets a fresh copy. */
(function () {
  var F = window.SX_FIG, C = F.C;
  function n(v) { return Math.round(v * 10) / 10; }
  function T(x, y, t, o) { return F.lab(x, y, t, Object.assign({ s: 11, c: C.navy, b: 1 }, o || {})); }
  function S(x, y, t, o) { return F.lab(x, y, t, Object.assign({ s: 10, c: C.ink, b: 0 }, o || {})); }
  var PINK = '#fbeaea', BLOOD = '#ffdede', FAT = '#fff6d6';
  function box(x, y, w, h, t, o) { o = o || {}; return F.rect(x, y, w, h, { r: 6, fill: o.fill || '#eef3fd', c: o.c || C.navy, w: 1.1 }) + S(x + w / 2, y + h / 2, t, { s: o.s || 9.5, b: 1, c: o.tc || C.navy }); }
  function liver(x, y, fill) { return F.path('M' + (x - 30) + ' ' + (y - 6) + ' Q' + (x - 28) + ' ' + (y - 20) + ' ' + x + ' ' + (y - 18) + ' Q' + (x + 30) + ' ' + (y - 18) + ' ' + (x + 30) + ' ' + (y - 6) + ' Q' + (x + 20) + ' ' + (y + 14) + ' ' + (x - 10) + ' ' + (y + 12) + ' Q' + (x - 30) + ' ' + (y + 8) + ' ' + (x - 30) + ' ' + (y - 6) + ' Z', { c: C.bad, w: 1.4, fill: fill }); }
  function virus(x, y, r) { var s = '', k; for (k = 0; k < 8; k++) { var a = k * Math.PI / 4; s += F.line(x + r * Math.cos(a), y + r * Math.sin(a), x + (r + 4) * Math.cos(a), y + (r + 4) * Math.sin(a), { c: C.bad, w: 1.2 }); } return s + F.circ(x, y, r, { fill: PINK, c: C.bad, w: 1.3 }); }
  function cellT(x, y, r, o) { o = o || {}; return F.circ(x, y, r, { fill: o.fill || '#eef3fd', c: o.c || C.navy, w: 1.4, dash: o.dash }) + F.circ(x - 2, y + 1, r * 0.4, { fill: C.f2, c: C.navy, w: 1 }); }

  // ---- figures
  function figBody() {
    var cx = 150, s = '';
    s += '<circle cx="' + cx + '" cy="22" r="15" fill="#fff" stroke="' + C.navy + '" stroke-width="1.5"/>' + '<ellipse cx="' + cx + '" cy="19" rx="9" ry="6" fill="#e7dcf8" stroke="' + C.vio + '" stroke-width="1"/>';
    s += F.rect(cx - 24, 40, 48, 66, { r: 14, fill: '#fff', c: C.navy, w: 1.5 }) + F.line(cx - 24, 50, cx - 40, 96, { c: C.navy, w: 4 }) + F.line(cx + 24, 50, cx + 40, 96, { c: C.navy, w: 4 });
    s += F.line(cx - 12, 106, cx - 16, 146, { c: C.navy, w: 5 }) + F.line(cx + 12, 106, cx + 16, 146, { c: C.navy, w: 5 });
    s += '<ellipse cx="' + (cx - 10) + '" cy="58" rx="8" ry="12" fill="#eef3fd" stroke="' + C.blue + '" stroke-width="1"/><ellipse cx="' + (cx + 10) + '" cy="58" rx="8" ry="12" fill="#eef3fd" stroke="' + C.blue + '" stroke-width="1"/>';
    s += '<circle cx="' + (cx + 4) + '" cy="64" r="5" fill="' + C.bad + '"/>' + F.path('M' + (cx - 20) + ' 82 Q' + (cx - 18) + ' 74 ' + (cx - 4) + ' 75 Q' + (cx + 8) + ' 76 ' + (cx + 6) + ' 82 Q' + (cx - 2) + ' 90 ' + (cx - 14) + ' 89 Q' + (cx - 21) + ' 87 ' + (cx - 20) + ' 82 Z', { c: C.bad, w: 1, fill: '#f6d2d2' });
    s += '<ellipse cx="' + (cx + 10) + '" cy="92" rx="9" ry="3" fill="' + FAT + '" stroke="' + C.amber + '" stroke-width="1"/>';
    var L = [[19, 'brain: drugs, alcohol', -1, cx - 8], [52, 'lungs: tobacco', -1, cx - 16], [84, 'liver: alcohol', -1, cx - 12], [64, 'heart: fats, smoking', 1, cx + 8], [92, 'pancreas: diabetes', 1, cx + 18], [126, 'immunity: HIV', 1, cx + 16]];
    L.forEach(function (l) { var x2 = l[2] < 0 ? 118 : 182; s += F.line(l[3], l[0], x2, l[0], { c: C.mut, w: 0.9 }) + S(x2 + l[2] * 4, l[0], l[1], { s: 9.5, a: l[2] < 0 ? 'end' : 'start' }); });
    return F.svg(296, 150, s, 'the body and the harm in this unit: the brain from drugs and alcohol, the lungs from tobacco, the liver from alcohol, the heart from fats and smoking, the pancreas in diabetes, and immunity from HIV');
  }
  function figSmoke() {
    var s = F.rect(14, 64, 100, 14, { r: 2, fill: '#fff', c: C.mut, w: 1.2 }) + F.rect(14, 64, 26, 14, { r: 2, fill: C.or2, c: C.amber, w: 1.2 }) + F.rect(110, 64, 8, 14, { r: 2, fill: C.bad, c: C.bad, w: 1 });
    s += F.path('M116 62 C106 50 128 42 116 30 C106 20 124 14 118 6', { c: C.f3, w: 2 }) + F.path('M122 62 C134 52 116 42 130 32', { c: C.f3, w: 1.6 });
    [[14, 'nicotine: addictive stimulant'], [44, 'carbon monoxide: less oxygen'], [74, 'benzopyrene: causes cancer']].forEach(function (l, i) { s += F.line(126, l[0], 136, l[0], { c: C.mut, w: 0.9 }) + S(140, l[0], l[1], { s: 9.5, a: 'start', c: i === 0 ? C.navy : i === 1 ? C.vio : C.bad, b: 1 }); });
    return F.svg(312, 92, s, 'tobacco smoke: nicotine is an addictive stimulant, carbon monoxide binds haemoglobin so less oxygen is carried, and benzopyrene and other hydrocarbons cause cancer');
  }
  function figLiver() {
    var s = liver(40, 40, PINK) + liver(120, 40, PINK) + liver(200, 40, '#f6d2d2'), k;
    for (k = 0; k < 7; k++) s += '<circle cx="' + (104 + (k % 4) * 10) + '" cy="' + (32 + Math.floor(k / 4) * 12) + '" r="3.2" fill="' + FAT + '" stroke="' + C.amber + '" stroke-width="0.8"/>';
    s += F.path('M176 32 l12 6 l10 -8 l12 6 M180 46 l10 -4 l12 6 l10 -6', { c: C.ink, w: 1.1 });
    s += S(40, 72, 'healthy', { b: 1, c: C.navy }) + S(120, 72, 'fatty liver', { b: 1, c: C.amber }) + S(200, 72, 'cirrhosis', { b: 1, c: C.bad }) + F.arrow(74, 40, 86, 40, { c: C.mut, w: 1.2, h: 4 }) + F.arrow(154, 40, 166, 40, { c: C.mut, w: 1.2, h: 4 });
    return F.svg(240, 86, s + S(200, 82, 'fibrous scars', { s: 9, c: C.mut }), 'alcohol and the liver: a healthy liver becomes a fatty liver and then, with fibrous scar tissue, cirrhosis');
  }
  function figRehab() {
    var B = ['detoxification', 'psychotherapy', 'family counselling', 'vocational rehabilitation'], s = '';
    B.forEach(function (b, i) { s += box(20, 6 + i * 28, 170, 20, (i + 1) + '. ' + b, { fill: i === 0 ? FAT : '#eef3fd', c: i === 0 ? C.amber : C.navy }); if (i < 3) s += F.arrow(105, 27 + i * 28, 105, 33 + i * 28, { c: C.or, w: 1.2, h: 4 }); });
    return F.svg(210, 120, s, 'treating drug dependence in order: detoxification with withdrawal managed by medicines, psychotherapy, family counselling, then vocational rehabilitation');
  }
  function figDiab() {
    var s = '', P = [[44, 'normal', 1, 1], [134, 'type 1', 0, 1], [224, 'type 2', 1, 0]];
    P.forEach(function (p) {
      var x = p[0], y = 48, k;
      s += F.circ(x, y, 24, { fill: '#eef3fd', c: C.navy, w: 1.4 }) + F.rect(x - 4, y - 28, 8, 6, { fill: C.navy, c: 'none', w: 0 });
      if (p[2]) s += F.poly([[x - 5, y - 38], [x + 5, y - 38], [x, y - 30]], { fill: C.or, c: C.or, w: 1 });
      if (!p[3]) s += F.path('M' + (x + 8) + ' ' + (y - 38) + ' l8 8 M' + (x + 16) + ' ' + (y - 38) + ' l-8 8', { c: C.bad, w: 1.6 });
      for (k = 0; k < 4; k++) { var a = k * 1.4 + 0.4; s += p[2] && p[3] ? F.dot(x + 12 * Math.cos(a), y + 12 * Math.sin(a), C.ok, 3) : F.dot(x + 32 * Math.cos(a + 0.5), y + 30 * Math.sin(a + 0.5), C.ok, 3); }
      s += S(x, 92, p[1], { b: 1, c: C.navy });
    });
    s += S(44, 106, 'glucose enters', { s: 9 }) + S(134, 106, 'no insulin made', { s: 9 }) + S(224, 106, 'cells resist it', { s: 9 });
    return F.svg(268, 116, s, 'insulin and glucose: normally insulin, orange, fits the cell and glucose, green, goes in; in type 1 no insulin is made; in type 2 insulin is made but the cells resist it, so glucose stays in the blood');
  }
  function figBMI(v) {
    function X(b) { return 10 + (b - 15) * 11; }
    var s = '', B = [[15, 18.5, '#eef3fd', 'under'], [18.5, 25, C.ok2, 'normal'], [25, 30, FAT, 'over'], [30, 35, PINK, 'obese']];
    B.forEach(function (b) { s += F.rect(X(b[0]), 30, X(b[1]) - X(b[0]), 20, { fill: b[2], c: C.navy, w: 0.8 }) + S((X(b[0]) + X(b[1])) / 2, 40, b[3], { s: 9 }); });
    [18.5, 25, 30].forEach(function (b) { s += S(X(b), 58, String(b), { s: 9, c: C.mut }); });
    s += F.arrow(X(v), 14, X(v), 28, { c: C.or, w: 1.8, h: 5 }) + S(X(v), 8, 'BMI ' + v, { s: 9.5, b: 1, c: C.or });
    return F.svg(240, 76, s + S(120, 70, 'adult bands in kg/m² (WHO, enrichment)', { s: 9, c: C.mut }), 'a body mass index scale for adults with the WHO bands below 18.5 underweight, 18.5 to 25 normal, 25 to 30 overweight, 30 and above obese; an arrow marks ' + v);
  }
  function figArtery() {
    var s = '';
    s += F.circ(54, 46, 32, { fill: PINK, c: C.bad, w: 1.4 }) + F.circ(54, 46, 22, { fill: BLOOD, c: C.bad, w: 1 });
    s += F.circ(170, 46, 32, { fill: PINK, c: C.bad, w: 1.4 }) + F.circ(170, 46, 22, { fill: FAT, c: C.amber, w: 1 }) + F.circ(176, 52, 9, { fill: BLOOD, c: C.bad, w: 1 });
    s += S(54, 90, 'healthy artery', { b: 1, c: C.navy }) + S(170, 90, 'atherosclerosis', { b: 1, c: C.bad }) + F.line(150, 30, 120, 14, { c: C.mut, w: 0.9 }) + S(98, 10, 'cholesterol plaque', { s: 9.5, c: C.amber });
    return F.svg(220, 100, s, 'cross sections of an artery: a healthy artery has a wide passage; in atherosclerosis a plaque of cholesterol narrows it, so less blood reaches the heart muscle');
  }
  function figTumour() {
    var s = F.rect(6, 10, 268, 70, { r: 6, fill: '#fff1e5', c: C.f3, w: 1 }), k, o = 30;
    s += F.circ(58, 44, 20, { fill: PINK, c: C.navy, w: 2 }); for (k = 0; k < 5; k++) s += F.dot(50 + (k % 3) * 8, 38 + Math.floor(k / 3) * 12, C.bad, 2.6);
    s += F.path('M' + (140 + o) + ' 28 C' + (156 + o) + ' 18 ' + (170 + o) + ' 34 ' + (162 + o) + ' 42 C' + (176 + o) + ' 46 ' + (168 + o) + ' 64 ' + (152 + o) + ' 58 C' + (146 + o) + ' 70 ' + (126 + o) + ' 62 ' + (130 + o) + ' 50 C' + (118 + o) + ' 44 ' + (128 + o) + ' 26 ' + (140 + o) + ' 28 Z', { c: C.bad, w: 1.4, fill: PINK });
    s += F.line(180 + o, 16, 214 + o, 74, { c: C.bad, w: 6 }) + F.line(180 + o, 16, 214 + o, 74, { c: BLOOD, w: 3.4 }); for (k = 0; k < 3; k++) s += F.dot(165 + o + k * 8, 44 + k * 4, C.bad, 2.6) + F.dot(190 + o + k * 8, 32 + k * 14, C.bad, 2.6);
    s += S(60, 92, 'benign: in a capsule', { s: 9, b: 1, c: C.navy }) + S(192, 92, 'malignant: invades, spreads', { s: 9, b: 1, c: C.bad }) + S(250, 20, 'blood', { s: 9, c: C.mut });
    return F.svg(280, 100, s, 'a benign tumour stays inside a capsule; a malignant tumour invades nearby tissue and its cells enter the blood and spread, metastasis');
  }
  function figHIV() {
    var s = virus(18, 40, 7) + F.arrow(30, 40, 44, 40, { c: C.mut, w: 1.2, h: 4 }) + cellT(64, 40, 16) + virus(70, 36, 4);
    s += F.arrow(84, 40, 98, 40, { c: C.mut, w: 1.2, h: 4 }) + cellT(118, 40, 16, { dash: 1, fill: PINK, c: C.bad }) + virus(106, 22, 4) + virus(130, 22, 4) + virus(134, 52, 4);
    s += F.arrow(140, 40, 154, 40, { c: C.mut, w: 1.2, h: 4 }) + F.path('M162 18 L162 58 L222 58', { c: C.mut, w: 1 }) + F.path('M164 22 C184 26 196 44 220 52', { c: C.bad, w: 2 });
    s += S(18, 70, 'HIV', { b: 1, c: C.bad }) + S(64, 70, 'helper T cell', { s: 9 }) + S(118, 70, 'destroyed', { s: 9, c: C.bad }) + S(192, 70, 'T cells fall', { s: 9 }) + S(118, 88, 'weak immunity: TB, pneumonia', { s: 9.5, b: 1, c: C.navy });
    return F.svg(232, 96, s, 'HIV enters a helper T lymphocyte, multiplies and destroys it; the number of helper T cells falls over years, immunity weakens and infections such as tuberculosis and pneumonia follow');
  }
  function figHelp() {
    var s = F.rect(14, 10, 46, 76, { r: 8, fill: '#eef3fd', c: C.navy, w: 1.6 }) + F.rect(20, 20, 34, 46, { r: 2, fill: '#fff', c: C.f3, w: 1 }) + F.circ(37, 76, 4, { c: C.navy, w: 1.2 }) + T(37, 43, '1098', { s: 10, c: C.or });
    s += T(74, 22, 'Childline 1098', { a: 'start', s: 10.5 }) + S(74, 38, 'free, day and night', { a: 'start', s: 9.5 }) + T(74, 58, 'POCSO Act, 2012', { a: 'start', s: 10.5, c: C.vio }) + S(74, 74, 'say no, get away, tell', { a: 'start', s: 9.5 }) + S(74, 88, 'a trusted adult', { a: 'start', s: 9.5 });
    return F.svg(220, 98, s, 'child protection: Childline 1098 is a free helpline; the POCSO Act of 2012 protects children; say no, get away and tell a trusted adult');
  }

  window.SX = {
    studio: 'tnscience10', id: 'u21',

    tips: {
      title: 'Health and Diseases',
      tagline: 'For each problem learn the cause, the harm and the prevention: three lines per answer.',
      about: { text: 'The unit begins with <b>abuse</b> and how children are protected, then the abuse of <b>drugs, tobacco and alcohol</b> and how addicts are helped back to health. The second half is the <b>lifestyle disorders</b>, diabetes, obesity, heart disease and cancer, which come from how we eat, move and live, and <b>AIDS</b>, which is caused by a virus.', fig: figBody() },
      example: { text: 'Diabetes mellitus in two types. <b>Type 1 (IDDM)</b>: 10 to 20% of diabetics, starts young, the beta cells are destroyed so little insulin is made. <b>Type 2 (NIDDM)</b>: 80 to 90%, starts in adults, insulin is made but the cells respond poorly; linked to obesity, inactivity and overeating.', fig: figDiab() },
      remember: ['Childline 1098; POCSO Act 2012; say no, get away and tell a trusted adult', 'Nicotine: addictive stimulant. Carbon monoxide: binds haemoglobin. Benzopyrene: carcinogen', 'Alcohol: fatty liver, then cirrhosis', 'HIV destroys helper T lymphocytes; tested by ELISA; World AIDS Day 1 December'],
      tips: [
        { icon: 'target', col: 'vio', title: 'Abuse: know the help', how: 'Any act that hurts a child’s body or mind is abuse. A child should say no, move away and tell a trusted adult. The law and a free helpline protect children.', fig: figHelp(),
          ex: ['Childline 1098 is free and works day and night', 'POCSO Act, 2012; the NCPCR protects child rights'] },
        { icon: 'flame', col: 'or', title: 'Tobacco: three harmful parts', how: 'Name each part with its effect. Nicotine makes it addictive and raises blood pressure; carbon monoxide starves tissues of oxygen; benzopyrene and other hydrocarbons cause cancer.', fig: figSmoke(),
          ex: ['Smoking: lung cancer, bronchitis, emphysema, heart disease. Chewing: oral cancer', 'World No Tobacco Day: 31 May. Anti Tobacco Act: 1 May 2004'] },
        { icon: 'drop', col: 'amber', title: 'Alcohol: follow the liver', how: 'Alcohol depresses the nervous system: poor coordination and blurred vision lead to accidents. Over years the liver turns fatty, then scarred (cirrhosis).', fig: figLiver(),
          ex: ['Rehabilitation: counselling, sports, yoga and meditation, support of parents and friends', 'Medical help from psychologists and psychiatrists'] },
        { icon: 'loop', col: 'teal', title: 'De-addiction in four steps', how: 'Drugs that act on the brain (psychotropic drugs) cause physical and psychological dependence. Treatment goes in order, starting with detoxification.', fig: figRehab(),
          ex: ['Detoxification: the drug is stopped slowly and withdrawal symptoms are treated with medicines', 'International Day against Drug Abuse: 26 June; NDPS Act: 1985'] },
        { icon: 'search', col: 'navy', title: 'Diabetes: the poly words', how: 'High blood glucose (hyperglycaemia) shows as poly-uria (much urine), poly-dipsia (much thirst), poly-phagia (much hunger) and glycosuria (sugar in urine).', fig: figDiab(),
          ex: ['Diabetic (textbook, WHO): fasting glucose above $140$ mg/dl or random above $200$ mg/dl', 'Diet: carbohydrate $50$ to $55\\%$, protein $10$ to $15\\%$, fat $15$ to $25\\%$ of calories'] },
        { icon: 'scale', col: 'ok', title: 'Obesity: weight above the standard', how: 'The textbook rule: $10\\%$ above the standard weight is overweight, $20\\%$ above is obese. BMI $=$ weight (kg) $\\div$ height² (m²).', fig: figBMI(27.7),
          ex: ['Standard weight $50$ kg: overweight from $55$ kg, obese from $60$ kg', '$80$ kg, $1.70$ m: BMI $= \\dfrac{80}{1.70^2} = \\dfrac{80}{2.89} = 27.7$ kg/m², overweight on the WHO adult bands (enrichment)'] },
        { icon: 'bolt', col: 'or', title: 'Heart disease starts in the artery', how: 'Cholesterol builds up as fatty streaks, then plaques that narrow the coronary arteries (atherosclerosis). Too little blood to the heart muscle leads to a heart attack (myocardial infarction).', fig: figArtery(),
          ex: ['Desirable blood cholesterol: below $200$ mg/dl', 'HDL is the good cholesterol, LDL the bad'] },
        { icon: 'split', col: 'vio', title: 'Cancer: name it by its tissue', how: 'Carcinoma from epithelium, sarcoma from connective tissue and muscle, leukaemia from blood-forming tissue. Benign tumours stay put; malignant ones spread (metastasis).', fig: figTumour(),
          ex: ['Carcinomas about $85\\%$ of tumours, sarcomas about $1\\%$; leukaemia is common in children under 15', 'Treatment: surgery, radiation, chemotherapy, immunotherapy (interferons). World Cancer Day: 4 February'] },
        { icon: 'check', col: 'navy', title: 'AIDS: four routes only', how: 'HIV spreads by sexual contact, infected blood, shared needles and syringes, and from mother to child. It does not spread by touch or by living together.', fig: figHIV(),
          ex: ['Tests: ELISA (Enzyme Linked Immunosorbent Assay) and Western blot', 'Anti-retroviral drugs prolong life; screened blood and disposable syringes prevent spread'] }
      ],
      types: { title: 'How the unit is asked in the SSLC paper', items: [
        { name: '1 mark (Part I)', note: 'Organ hit by alcohol, test for HIV, constituent of tobacco, carcinoma, Childline number' },
        { name: '2 marks (Part II)', note: 'Expand IDDM, NIDDM or ELISA; benign against malignant; what is detoxification' },
        { name: '4 marks (Part III)', note: 'Effects of tobacco, rehabilitation of alcoholics, causes and prevention of obesity or heart disease', fig: figArtery() },
        { name: '7 marks (Part IV)', note: 'Diabetes types, symptoms and treatment; cancer types, causes and treatment; AIDS', fig: figDiab() }
      ] },
      checklist: ['Can you explain how children are protected, with Childline 1098 and the POCSO Act?', 'Can you list the steps of treatment for drug dependence?', 'Can you give the harmful constituents of tobacco and the effects of alcohol on the liver?', 'Can you compare type 1 and type 2 diabetes and give the symptoms?', 'Can you work out BMI and state the textbook rule for obesity?', 'Can you name the types of cancer and the routes by which HIV spreads?'],
      motto: 'Cause, harm, prevention.'
    },

    map: {
      title: 'Health and Diseases',
      theme: 'How we live decides how well we stay',
      big: 'Abuse, drugs, tobacco and alcohol harm the body and the mind, and lifestyle disorders such as diabetes, obesity, heart disease and cancer grow from unhealthy habits. Most of them can be prevented by a good diet, exercise, avoiding tobacco and alcohol, and early help; AIDS is prevented by blocking its four routes.',
      hub: { name: 'Habits and the body', fig: figBody(), f: ['Lifestyle disorders: diabetes, obesity, heart disease, cancer', 'BMI $= \\dfrac{\\text{weight (kg)}}{\\text{height (m)}^{2}}$', 'HIV attacks helper T lymphocytes'] },
      nodes: [
        { name: 'Abuse and protection', fig: figHelp(), key: 'Childline 1098; POCSO Act 2012', note: 'Counselling, family support, legal aid, rehabilitation.' },
        { name: 'Drug abuse', fig: figRehab(), key: 'Psychotropic drugs cause dependence', note: 'Detoxification, psychotherapy, counselling, rehabilitation.' },
        { name: 'Tobacco and alcohol', fig: figSmoke(), key: 'Nicotine, carbon monoxide, benzopyrene', note: 'Alcohol: fatty liver, then cirrhosis.' },
        { name: 'Diabetes mellitus', fig: figDiab(), key: 'Type 1 (IDDM) 10 to 20%; type 2 (NIDDM) 80 to 90%', note: 'Polyuria, polydipsia, polyphagia, glycosuria.' },
        { name: 'Obesity', fig: figBMI(32.4), key: '10% above standard weight overweight, 20% obese', note: 'Hazards: hypertension, diabetes, heart disease, arthritis.' },
        { name: 'Heart disease', fig: figArtery(), key: 'Atherosclerosis narrows the arteries', note: 'Cholesterol below 200 mg/dl; HDL good, LDL bad.' },
        { name: 'Cancer', fig: figTumour(), key: 'Carcinoma, sarcoma, leukaemia, lymphoma', note: 'Carcinogens: tobacco, radiation, chemicals, viruses.' },
        { name: 'AIDS', fig: figHIV(), key: 'HIV destroys helper T lymphocytes', note: 'ELISA test; World AIDS Day, 1 December.' }
      ],
      links: [[1, 2, 'tobacco and alcohol are the commonest'], [2, 5, 'smoking and alcohol raise the risk of'], [2, 6, 'tar and benzopyrene cause'], [4, 3, 'obesity leads to type 2'], [4, 5, 'extra fat and cholesterol lead to'], [1, 7, 'shared needles spread']],
      flow: { title: 'How to write a disease answer', steps: ['Name and define the disease', 'Give the cause or the risk factors', 'List the main symptoms or effects', 'State the treatment', 'End with how to prevent it'] },
      numbers: [['1098', 'Childline, free helpline'], ['140 mg/dl', 'fasting glucose limit for diabetes'], ['200 mg/dl', 'desirable cholesterol is below this'], ['80 to 90%', 'diabetics with type 2'], ['85%', 'tumours that are carcinomas'], ['1 December', 'World AIDS Day']],
      connect: { before: ['Unit 16: insulin and the pancreas', 'Unit 14: heart and blood vessels'], after: ['Unit 22: a clean environment for health'] }
    }
  };
})();
