/* Science Studio (CBSE Class 10), Chapter 2 Acids, Bases and Salts: Quick sheet, Tips and tricks and Infographic
   (drawn by static/js/studio_extras.js with the figure kit static/js/studio_figs.js; shapes in tools/studio_extras/check.js).
   Scope: the rationalised NCERT chapter and the lesson page static/js/science10_ch2.js. Indicator colours and observations are the ones
   NCERT gives in its activities; pH values of common substances are NCERT's approximate values. Universal indicator colours are drawn
   as the usual red (strong acid) through green (neutral) to violet (strong base). */
(function () {
  var F = window.SX_FIG, C = F.C;
  var K = { red: '#e46a6a', blue: '#2a6be0', pink: '#f4a6c4', yellow: '#f9c74f', brown: '#b5562a', milky: '#e9ecf2', cuso4: '#8fb8ee', bluegreen: '#7cc7b8', zn: '#9aa6bf' };
  var UI = ['#d62828', '#e0452b', '#ea6a2e', '#f08a32', '#f4a93a', '#f9c74f', '#c8d64a', '#2e9e57', '#2a9d8f', '#2a7bd6', '#2a6be0', '#4f53d1', '#6a3fc9', '#7b2cbf', '#6a1fa8'];
  function T(x, y, t, o) { return F.lab(x, y, t, Object.assign({ s: 11, c: C.navy, b: 1 }, o || {})); }
  function N(x, y, t, o) { return F.lab(x, y, t, Object.assign({ s: 10, c: C.ink }, o || {})); }
  function r1(v) { return Math.round(v * 10) / 10; }
  function tube(x, y, w, h, o) {
    o = o || {}; var r = w / 2, by = y + h - r, ly = r1(y + h - h * (o.lv == null ? 0.55 : o.lv)), s = '';
    if (o.fill) s += '<path d="M' + x + ' ' + ly + ' L' + x + ' ' + by + ' A' + r + ' ' + r + ' 0 0 0 ' + (x + w) + ' ' + by + ' L' + (x + w) + ' ' + ly + ' Z" fill="' + o.fill + '"/>';
    return s + F.path('M' + (x - 2) + ' ' + y + ' L' + x + ' ' + (y + 2) + ' L' + x + ' ' + by + ' A' + r + ' ' + r + ' 0 0 0 ' + (x + w) + ' ' + by + ' L' + (x + w) + ' ' + (y + 2) + ' L' + (x + w + 2) + ' ' + y, { c: C.navy, w: 1.5 });
  }
  function flame(cx, by, h) { return '<path d="M' + cx + ' ' + by + ' C' + (cx - 7) + ' ' + (by - 5) + ' ' + (cx - 5) + ' ' + r1(by - h * 0.6) + ' ' + cx + ' ' + (by - h) + ' C' + (cx + 5) + ' ' + r1(by - h * 0.6) + ' ' + (cx + 7) + ' ' + (by - 5) + ' ' + cx + ' ' + by + ' Z" fill="' + C.or2 + '" stroke="' + C.or + '" stroke-width="1.3"/>'; }
  function burner(cx, ty) { return flame(cx, ty, 16) + F.rect(cx - 5, ty, 10, 18, { fill: C.f2, c: C.navy, w: 1.3 }) + F.rect(cx - 12, ty + 18, 24, 5, { fill: C.f2, c: C.navy, w: 1.3, r: 2 }); }
  function bubbles(cx, y0, n) { var s = '', i; for (i = 0; i < n; i++) s += F.circ(cx + (i % 2 ? 3 : -3), y0 - i * 7, 2.2, { fill: '#ffffff', c: C.navy, w: 0.9 }); return s; }
  function swatch(x, y, col, t) { return F.rect(x, y, 30, 13, { fill: col, c: C.mut, w: 0.8, r: 3 }) + (t ? F.lab(x + 15, y + 7, t, { s: 8, c: C.ink }) : ''); }
  // the pH scale as a coloured bar from x0 to x0 + w at height y; o.marks = [[pH, 'label', row]] put labels below
  function phBar(x0, y, w, o) {
    o = o || {}; var u = w / 15, s = '', i;
    for (i = 0; i <= 14; i++) s += '<rect x="' + r1(x0 + i * u) + '" y="' + y + '" width="' + r1(u + 0.3) + '" height="14" fill="' + UI[i] + '"/>';
    s += F.rect(x0, y, w, 14, { c: C.navy, w: 1.2, r: 2 });
    [0, 7, 14].concat(o.ticks || []).forEach(function (p) { s += F.lab(x0 + (p + 0.5) * u, y + 7.5, String(p), { s: 8.5, b: 1, c: '#ffffff' }); });
    (o.marks || []).forEach(function (m) { var x = x0 + (m[0] + 0.5) * u, yy = y + 24 + (m[2] || 0) * 11; s += F.line(x, y + 14, x, y + 18, { c: C.ink, w: 1.4 }) + N(x, yy, m[1], { s: 8.5 }); });
    return s;
  }

  // ---- figures (each a function, so every place gets its own copy)
  function figInd() {
    var s = T(128, 10, 'acid', { s: 10, c: C.bad }) + T(172, 10, 'base', { s: 10, c: C.blue });
    [['blue litmus', K.red, 'red', K.blue, 'blue'], ['red litmus', K.red, 'red', K.blue, 'blue'], ['phenolphthalein', '#ffffff', '', K.pink, ''], ['methyl orange', K.red, '', K.yellow, ''], ['turmeric', K.yellow, '', K.brown, '']].forEach(function (r, i) {
      var y = 22 + i * 19; s += N(8, y + 7, r[0], { a: 'start' }) + swatch(113, y, r[1], r[2]) + swatch(157, y, r[3], r[4]);
    });
    return F.svg(196, 120, s, 'indicator colours: litmus is red in acid and blue in base; phenolphthalein is colourless in acid and pink in base; methyl orange is red in acid and yellow in base; turmeric is yellow in acid and reddish-brown in base');
  }
  function figZn() {
    var s = tube(40, 26, 22, 70, { fill: C.water, lv: 0.6 }), k;
    [[46, 84], [54, 87], [50, 79], [57, 80]].forEach(function (p) { s += F.circ(p[0], p[1], 3, { fill: K.zn, c: C.ink, w: 0.8 }); });
    s += bubbles(51, 70, 3) + F.path('M51 20 L51 12 L120 12 L120 40', { c: C.mut, w: 2.4 });
    s += F.circ(120, 50, 10, { fill: '#ffffff', c: C.navy, w: 1.2 }) + T(120, 50.5, 'H₂', { s: 9 }) + flame(160, 70, 18) + F.rect(155, 70, 10, 26, { fill: '#ffffff', c: C.navy, w: 1.2 });
    s += T(160, 40, 'pop!', { c: C.or }) + N(51, 108, 'zinc + dilute acid') + N(160, 108, 'burning candle');
    return F.svg(200, 116, s, 'zinc granules in dilute acid give bubbles of hydrogen, which burns with a pop sound when a burning candle is brought near');
  }
  function figLime() {
    var s = tube(40, 22, 22, 72, { fill: C.water, lv: 0.6 }) + F.circ(48, 84, 4, { fill: '#ffffff', c: C.ink, w: 0.8 }) + F.circ(55, 86, 4, { fill: '#ffffff', c: C.ink, w: 0.8 }) + bubbles(51, 66, 2);
    s += F.path('M51 18 L51 8 L153 8 L153 70', { c: C.mut, w: 2.4 }) + tube(142, 26, 22, 72, { fill: K.milky, lv: 0.6 });
    for (var i = 0; i < 6; i++) s += F.dot(146 + (i % 3) * 7, 74 + Math.floor(i / 3) * 8, '#ffffff', 1.8);
    s += bubbles(153, 86, 2) + N(51, 108, 'carbonate + acid') + N(153, 108, 'lime water milky') + T(102, 20, 'CO₂', { s: 10 });
    return F.svg(200, 116, s, 'a metal carbonate and dilute acid give carbon dioxide, which turns lime water milky');
  }
  function figNeut() {
    var s = F.beakerFrag(18, 34, 56, 56, { fill: K.pink, level: 0.6 }) + F.arrow(84, 64, 112, 64, { c: C.or, w: 1.5, h: 5 }) + F.beakerFrag(124, 34, 56, 56, { fill: C.water, level: 0.6 });
    s += F.rect(148, 8, 8, 18, { fill: '#ffffff', c: C.navy, w: 1.2, r: 2 }) + F.path('M150 26 L152 31 L154 26', { c: C.navy, w: 1.2 }) + F.dot(152, 38, C.navy, 1.8);
    s += N(46, 102, 'NaOH: pink') + N(152, 102, 'add HCl: colourless') + T(98, 54, 'HCl', { s: 9.5, c: C.or });
    return F.svg(214, 110, s, 'sodium hydroxide with phenolphthalein is pink; adding dilute hydrochloric acid drop by drop makes the pink colour disappear');
  }
  function figBulb() {
    var s = F.beakerFrag(56, 52, 80, 56, { fill: C.water, level: 0.65 }) + F.rect(76, 44, 5, 52, { fill: C.mut, c: C.ink, w: 0.8 }) + F.rect(111, 44, 5, 52, { fill: C.mut, c: C.ink, w: 0.8 });
    s += F.path('M78.5 44 L78.5 20 L87 20', { c: C.ink, w: 1.2 }) + F.path('M105 20 L146 20', { c: C.ink, w: 1.2 }) + F.path('M154 20 L170 20 L170 34 L113.5 34 L113.5 44', { c: C.ink, w: 1.2 }) + F.cellSym(150, 20) + F.circ(96, 20, 9, { fill: '#fff1d6', c: C.amber, w: 1.4 });
    [[-16, -6], [16, -6], [0, -16]].forEach(function (d) { s += F.line(96 + d[0] * 0.75, 20 + d[1] * 0.75, 96 + d[0] * 1.15, 20 + d[1] * 1.15, { c: C.amber, w: 1.3 }); });
    s += N(72, 12, 'bulb glows', { a: 'end' }) + N(96, 118, 'dilute HCl: ions carry current');
    return F.svg(200, 126, s, 'two electrodes in dilute hydrochloric acid in a circuit with a bulb and a battery: the bulb glows because the acid solution has ions');
  }
  function figPh(w, big) {
    var x0 = 10, bw = w - 20, s = phBar(x0, 26, bw, { marks: big ? [[1.2, 'gastric juice', 0], [2.2, 'lemon juice', 1], [7, 'pure water', 0], [7.4, 'blood', 2], [10, 'milk of magnesia', 1], [14, 'NaOH', 0]] : [] });
    s += F.arrow(x0 + bw * 0.45, 12, x0, 12, { c: C.bad, w: 1.4, h: 5 }) + F.arrow(x0 + bw * 0.55, 12, x0 + bw, 12, { c: C.vio, w: 1.4, h: 5 });
    s += N(x0 + bw * 0.22, 4.5, 'more acidic', { s: 8.5, c: C.bad, b: 1 }) + N(x0 + bw * 0.78, 4.5, 'more basic', { s: 8.5, c: C.vio, b: 1 });
    if (!big) s += N(w / 2, 52, 'pH 7 is neutral (green)');
    return F.svg(w, big ? 72 + 26 : 60, s, 'the pH scale from 0 to 14: below 7 acidic, 7 neutral, above 7 basic' + (big ? '; gastric juice about 1.2, lemon juice about 2.2, pure water 7, blood about 7.4, milk of magnesia about 10 and sodium hydroxide solution about 14' : ''));
  }
  function figSalt() {
    var s = '';
    [['NH₄Cl', '#f4a93a', 'below 7'], ['NaCl', '#2e9e57', '7'], ['Na₂CO₃', '#2a6be0', 'above 7']].forEach(function (b, i) {
      var x = 14 + i * 62; s += F.beakerFrag(x, 22, 44, 50, { fill: b[1], level: 0.6 }) + T(x + 22, 12, b[0], { s: 10 }) + N(x + 22, 86, 'pH ' + b[2]);
    });
    return F.svg(196, 96, s, 'salt solutions with universal indicator: ammonium chloride is acidic, sodium chloride is neutral and sodium carbonate is basic');
  }
  function figChlor() {
    var s = F.rect(30, 34, 140, 66, { fill: C.water, c: C.navy, w: 1.6 }) + F.line(100, 34, 100, 100, { c: C.mut, w: 1.2, dash: 1 });
    s += F.rect(56, 28, 6, 60, { fill: C.mut, c: C.ink, w: 0.8 }) + F.rect(138, 28, 6, 60, { fill: C.mut, c: C.ink, w: 0.8 }) + bubbles(66, 80, 3) + bubbles(134, 80, 3);
    s += T(59, 8, 'Cl₂', { s: 10, c: C.ok }) + N(59, 20, 'anode (+)', { s: 9 }) + T(141, 8, 'H₂', { s: 10 }) + N(141, 20, 'cathode (−)', { s: 9 });
    s += N(60, 112, 'brine (NaCl)') + N(142, 112, 'NaOH forms here');
    return F.svg(200, 120, s, 'the chlor-alkali process: electricity through brine gives chlorine at the anode, hydrogen at the cathode and sodium hydroxide near the cathode');
  }
  function figCuSO4() {
    function heap(x, col) { return F.path('M' + (x - 22) + ' 52 Q' + x + ' 26 ' + (x + 22) + ' 52 Z', { fill: col, c: C.mut, w: 0.9 }); }
    var s = heap(32, K.cuso4) + F.arrow(60, 42, 84, 42, { c: C.or, w: 1.4, h: 5 }) + heap(112, '#ffffff') + F.arrow(140, 42, 164, 42, { c: C.blue, w: 1.4, h: 5 }) + heap(182, K.cuso4);
    s += N(72, 30, 'heat', { s: 9 }) + N(152, 30, 'water', { s: 9 }) + N(32, 66, 'blue') + N(112, 66, 'white') + N(182, 66, 'blue') + N(107, 82, 'CuSO₄·5H₂O loses its 5H₂O');
    return F.svg(214, 90, s, 'blue copper sulphate crystals turn white on heating as they lose their water of crystallisation and turn blue again when water is added');
  }
  function figPop() {
    var s = T(44, 42, 'CaSO₄·2H₂O', { s: 10.5 }) + T(170, 42, 'CaSO₄·½H₂O', { s: 10.5, c: C.or });
    s += F.arrow(88, 34, 128, 34, { c: C.or, w: 1.5, h: 5 }) + F.arrow(128, 50, 88, 50, { c: C.blue, w: 1.5, h: 5 });
    s += N(108, 20, 'heat, 373 K', { s: 9.5 }) + N(108, 64, 'add water', { s: 9.5 }) + N(44, 80, 'gypsum') + N(170, 80, 'plaster of Paris');
    return F.svg(214, 90, s, 'gypsum heated at 373 K gives plaster of Paris; with water plaster of Paris sets back into gypsum');
  }
  function figDilute() {
    var s = F.beakerFrag(70, 40, 70, 62, { fill: C.water, level: 0.6 }) + F.path('M40 10 L66 10 L70 18 L44 18 Z', { c: C.navy, w: 1.2, fill: '#ffe3e3' }) + F.path('M70 18 Q76 30 88 66', { c: C.bad, w: 1.4, dash: 1 });
    s += F.line(124, 24, 112, 96, { c: C.ink, w: 2 }) + T(44, 34, 'acid', { s: 10, c: C.bad }) + N(170, 50, 'slowly,') + N(170, 64, 'stirring');
    return F.svg(216, 118, s + N(108, 112, 'acid into water, never water into acid'), 'dilute an acid by adding it slowly to water with constant stirring, because the mixing gives out a lot of heat');
  }
  function figSting() {
    var s = F.path('M20 70 Q60 52 100 70 Q140 88 180 70', { c: C.navy, w: 1.6 }) + F.path('M70 30 L88 62', { c: C.bad, w: 2 }) + T(60, 22, 'methanoic acid', { s: 9.5, c: C.bad });
    s += F.circ(134, 44, 10, { fill: '#ffffff', c: C.blue, w: 1.3 }) + N(150, 22, 'baking soda', { c: C.blue, b: 1 }) + F.arrow(134, 56, 124, 70, { c: C.blue, w: 1.2, h: 4 });
    return F.svg(200, 96, s + N(100, 88, 'a mild base neutralises the sting'), 'an ant or nettle sting injects methanoic acid; rubbing a mild base such as baking soda neutralises it');
  }

  window.SX = {
    studio: 'science10', id: 'ch2',

    sheet: {
      title: 'Acids, Bases and Salts',
      sub: 'Indicators, reactions of acids and bases, ions in water, the pH scale, and the salts of daily life, on one page.',
      parts: [
        { name: 'Acids and bases', panels: [
          { name: 'Indicators', fig: figInd(),
            pts: ['Acids taste sour and turn blue litmus red; bases taste bitter, feel soapy and turn red litmus blue', 'Litmus comes from lichen; it is purple in a neutral solution', 'Natural: litmus, turmeric, red cabbage, coloured petals. Synthetic: phenolphthalein, methyl orange'] },
          { name: 'Olfactory indicators',
            pts: ['Onion, vanilla essence and clove oil change smell with a base', 'Their smell is lost in a base (NaOH) and stays in an acid (HCl)'] },
          { name: 'Acids and bases with metals', fig: figZn(), f: ['Zn + H₂SO₄ → ZnSO₄ + H₂', '2NaOH + Zn → Na₂ZnO₂ + H₂ (warm)'],
            pts: ['Acid + metal → salt + hydrogen', 'Hydrogen burns with a pop sound', 'Sodium zincate forms; not every metal reacts with a base'] },
          { name: 'Carbonates and hydrogencarbonates', fig: figLime(), f: ['Na₂CO₃ + 2HCl → 2NaCl + H₂O + CO₂', 'NaHCO₃ + HCl → NaCl + H₂O + CO₂', 'Ca(OH)₂ + CO₂ → CaCO₃ + H₂O', 'CaCO₃ + H₂O + CO₂ → Ca(HCO₃)₂'],
            pts: ['Acid + carbonate → salt + water + CO₂ (brisk effervescence)', 'CO₂ turns lime water milky; excess CO₂ clears it (soluble hydrogencarbonate)'] },
          { name: 'Neutralisation and oxides', fig: figNeut(), f: ['NaOH + HCl → NaCl + H₂O', 'CuO + 2HCl → CuCl₂ + H₂O', 'Ca(OH)₂ + CO₂ → CaCO₃ + H₂O'],
            pts: ['Acid + base → salt + water', 'Metal oxides are basic: CuO in HCl gives a blue-green solution', 'Non-metal oxides are acidic: they react with bases'] },
          { name: 'Acids and bases in water', fig: figBulb(), f: ['HCl + H₂O → H₃O⁺ + Cl⁻', 'NaOH(s) → Na⁺(aq) + OH⁻(aq)'],
            pts: ['Acids give H⁺ ions, which exist as H₃O⁺; bases give OH⁻ ions', 'Dry HCl gas does not change dry blue litmus', 'Alkali: a base that dissolves in water. All alkalis are bases, not all bases are alkalis', 'Glucose and alcohol solutions do not conduct'] },
          { name: 'Dilution', fig: figDilute(),
            pts: ['Mixing an acid or base with water is highly exothermic', 'Add acid slowly to water with stirring, never water to acid', 'Dilution lowers the concentration of H₃O⁺ or OH⁻ per unit volume'] }
        ] },
        { name: 'pH and salts', panels: [
          { name: 'The pH scale', fig: figPh(200, 0), f: ['pH 7: neutral', 'below 7: acidic; above 7: basic'],
            pts: ['Universal indicator shows a different colour at each pH', 'More H⁺ ions means a lower pH', 'Strong acids (HCl, H₂SO₄, HNO₃) give many H⁺ ions; acetic acid is weak'] },
          { name: 'pH in daily life', fig: figSting(),
            pts: ['Our body works within pH 7.0 to 7.8', 'Acid rain: pH below 5.6', 'Tooth decay starts below pH 5.5; basic toothpaste helps', 'Antacid: milk of magnesia, Mg(OH)₂', 'Ant and nettle stings: methanoic acid; treat with a mild base such as baking soda'] },
          { name: 'pH of salts', fig: figSalt(),
            pts: ['Strong acid + strong base: neutral (NaCl, KNO₃, Na₂SO₄)', 'Strong acid + weak base: acidic (NH₄Cl, CuSO₄)', 'Strong base + weak acid: basic (Na₂CO₃, CH₃COONa)'] },
          { name: 'Chlor-alkali process', fig: figChlor(), f: ['2NaCl(aq) + 2H₂O(l) → 2NaOH(aq) + Cl₂(g) + H₂(g)'],
            pts: ['Cl₂ at the anode, H₂ at the cathode, NaOH near the cathode', 'Uses: H₂ for fuels, margarine and ammonia; Cl₂ for water treatment and PVC; NaOH for soaps, paper and degreasing'] },
          { name: 'Bleaching powder and baking soda', f: ['Ca(OH)₂ + Cl₂ → CaOCl₂ + H₂O', 'NaCl + H₂O + CO₂ + NH₃ → NH₄Cl + NaHCO₃', '2NaHCO₃ → Na₂CO₃ + H₂O + CO₂ (heat)'],
            pts: ['Bleaching powder: bleaching cotton, linen and wood pulp; disinfecting drinking water', 'Baking soda: baking powder (with tartaric acid), antacid, soda-acid fire extinguisher'] },
          { name: 'Washing soda and water of crystallisation', fig: figCuSO4(), f: ['Na₂CO₃ + 10H₂O → Na₂CO₃·10H₂O'],
            pts: ['Washing soda: glass, soap and paper industries, borax, cleaning, removing permanent hardness', 'CuSO₄·5H₂O is blue; heating removes the water and leaves a white solid'] },
          { name: 'Plaster of Paris', fig: figPop(), f: ['CaSO₄·½H₂O + 1½H₂O → CaSO₄·2H₂O'],
            pts: ['Made by heating gypsum at 373 K', 'Sets into hard gypsum with water, so it is stored in moisture-proof containers', 'Used for fractured bones, toys, decorations and smooth surfaces'] }
        ] }
      ],
      boxes: [
        { kind: 'trick', title: 'Quick tricks', items: ['Acid + carbonate always gives CO₂; acid + metal gives H₂', 'Salt from a strong parent and a weak parent takes the side of the strong one', 'Lower pH, more H⁺, stronger acid'] },
        { kind: 'mistake', title: 'Common mistakes', items: ['Phenolphthalein turns pink in acid: no, it stays colourless', 'Adding water to concentrated acid', 'Writing CaSO₄·2H₂O for plaster of Paris: that is gypsum', 'Mixing up NaHCO₃ (baking soda) and Na₂CO₃·10H₂O (washing soda)'] },
        { kind: 'key', title: 'Numbers to know', items: ['Neutral pH 7; body 7.0 to 7.8', 'Acid rain below 5.6; tooth decay below 5.5', 'Plaster of Paris: gypsum at 373 K', 'Water of crystallisation: CuSO₄ 5, Na₂CO₃ 10, gypsum 2'] }
      ]
    },

    tips: {
      title: 'Acids, Bases and Salts',
      tagline: 'Follow the H⁺ and the OH⁻: every reaction and every pH comes from them.',
      about: { text: 'Acids give <b>H⁺ ions</b> (as H₃O⁺) in water and bases give <b>OH⁻ ions</b>. Indicators show which is present, and the <b>pH scale</b> shows how much. When an acid meets a base they cancel to give a <b>salt and water</b>. A few salts, such as baking soda, washing soda, bleaching powder and plaster of Paris, are used every day.', fig: figPh(200, 0) },
      example: { text: 'Five solutions have pH A 4, B 1, C 11, D 7 and E 9 (an NCERT exercise). D is neutral, C is strongly alkaline, B is strongly acidic, A is weakly acidic and E is weakly alkaline. In order of increasing H⁺ concentration: C (11) &lt; E (9) &lt; D (7) &lt; A (4) &lt; B (1).',
        fig: F.svg(200, 60, phBar(10, 20, 180, { marks: [[1, 'B', 0], [4, 'A', 0], [7, 'D', 0], [9, 'E', 0], [11, 'C', 0]] }) + N(100, 8, 'lower pH, more H⁺', { s: 9.5 }), 'the five solutions placed on the pH scale: B at 1, A at 4, D at 7, E at 9 and C at 11') },
      remember: ['Blue litmus turns red in acid; red litmus turns blue in base', 'Acid + carbonate gives CO₂; acid + metal gives H₂', 'Always add acid to water, slowly, with stirring', 'Formulae: NaHCO₃, Na₂CO₃·10H₂O, CaOCl₂, CaSO₄·½H₂O'],
      tips: [
        { icon: 'eye', col: 'navy', title: 'Read the indicator', how: 'Match the colour to acid or base. Litmus: red in acid, blue in base. Phenolphthalein: colourless in acid, pink in base. Methyl orange: red in acid, yellow in base.', fig: figInd(),
          ex: ['A solution turns red litmus blue: it is basic', 'Phenolphthalein stays colourless: the solution is acidic or neutral'] },
        { icon: 'flask', col: 'or', title: 'Name the gas', how: 'Acid with a metal gives hydrogen (pop with a burning candle). Acid with a carbonate or hydrogencarbonate gives carbon dioxide (lime water turns milky).', fig: figLime(),
          ex: ['Eggshell (CaCO₃) in HCl: brisk effervescence of CO₂', 'CaCO₃ + 2HCl → CaCl₂ + H₂O + CO₂'] },
        { icon: 'split', col: 'ok', title: 'A salt has two parents', how: 'Find the acid and the base a salt came from. If both are strong, the solution is neutral. Otherwise it follows the strong parent.', fig: figSalt(),
          ex: ['NH₄Cl: HCl (strong) + NH₄OH (weak): acidic', 'Na₂CO₃: NaOH (strong) + H₂CO₃ (weak): basic'] },
        { icon: 'graph', col: 'vio', title: 'pH runs backwards', how: 'The more H⁺ ions, the lower the pH. A fall in pH means the solution has become more acidic.',
          ex: ['Fresh milk (pH 6) turns to curd: lactic acid forms, so the pH falls', 'pH 2 is more acidic than pH 5'] },
        { icon: 'drop', col: 'teal', title: 'Acid into water', how: 'Diluting is highly exothermic. Water poured into concentrated acid can boil and splash. Pour the acid slowly into water while stirring.', fig: figDilute(),
          ex: ['Diluting lowers H₃O⁺ per unit volume, so pH rises towards 7'] },
        { icon: 'leaf', col: 'amber', title: 'Cancel with the opposite', how: 'For extra acid, use a mild base. For a basic problem, use a mild acid. This is neutralisation in daily life.', fig: figSting(),
          ex: ['Indigestion: milk of magnesia, Mg(OH)₂', 'Ant sting (methanoic acid): baking soda'] },
        { icon: 'atom', col: 'navy', title: 'Count the water', how: 'Learn the water of crystallisation with each formula. It is part of the crystal, and heating drives it off.', fig: figCuSO4(),
          ex: ['CuSO₄·5H₂O: 5', 'Na₂CO₃·10H₂O: 10', 'Gypsum CaSO₄·2H₂O: 2; plaster of Paris: ½'] },
        { icon: 'bolt', col: 'or', title: 'Brine gives three products', how: 'Electrolysis of brine gives chlorine at the anode, hydrogen at the cathode and sodium hydroxide near the cathode. Chlorine with dry slaked lime then gives bleaching powder.', fig: figChlor(),
          ex: ['2NaCl + 2H₂O → 2NaOH + Cl₂ + H₂', 'Ca(OH)₂ + Cl₂ → CaOCl₂ + H₂O'] }
      ],
      types: { title: 'Salts of daily life', items: [
        { name: 'Baking soda', note: 'NaHCO₃: baking, antacid, fire extinguisher' },
        { name: 'Washing soda', note: 'Na₂CO₃·10H₂O: cleaning, hard water, glass' },
        { name: 'Bleaching powder', note: 'CaOCl₂: bleaching, disinfecting water' },
        { name: 'Plaster of Paris', note: 'CaSO₄·½H₂O: casts for bones, toys', fig: figPop() },
        { name: 'Sodium hydroxide', note: 'NaOH: soaps, paper, degreasing', fig: figChlor() }
      ] },
      checklist: ['Can you give the colours of litmus, phenolphthalein, methyl orange and turmeric in acid and base?', 'Can you write the equations for acid + metal, carbonate, base and metal oxide?', 'Can you explain why dry HCl gas does not change dry litmus?', 'Can you place common substances on the pH scale?', 'Can you write the preparation and two uses of each of the four everyday salts?'],
      motto: 'H⁺ makes it acid, OH⁻ makes it base, water makes it happen.'
    },

    map: {
      title: 'Acids, Bases and Salts',
      theme: 'H⁺ against OH⁻ in water',
      big: 'In water, acids give H⁺ ions and bases give OH⁻ ions. Indicators and the pH scale tell us which ions are present and how many. When acids and bases meet they neutralise each other into salts and water, and some salts are made on a large scale for daily use.',
      hub: { name: 'The pH scale', fig: figPh(230, 1), f: ['acid: H⁺ (H₃O⁺) in water', 'base: OH⁻ in water', 'acid + base → salt + water'] },
      nodes: [
        { name: 'Indicators', fig: figInd(), key: 'litmus, phenolphthalein, methyl orange', note: 'Colour or smell shows acid or base.' },
        { name: 'Acids with metals and carbonates', fig: figLime(), key: 'gives H₂ or CO₂', note: 'Lime water milky means CO₂.' },
        { name: 'Neutralisation', fig: figNeut(), key: 'NaOH + HCl → NaCl + H₂O', note: 'Metal oxides behave as bases.' },
        { name: 'Ions in water', fig: figBulb(), key: 'H₃O⁺ and OH⁻', note: 'Acid solutions conduct electricity.' },
        { name: 'pH in daily life', fig: figSting(), key: 'body 7.0 to 7.8', note: 'Digestion, teeth, soil, stings, acid rain.' },
        { name: 'pH of salts', fig: figSalt(), key: 'strong parent decides', note: 'NaCl neutral, NH₄Cl acidic, Na₂CO₃ basic.' },
        { name: 'Chlor-alkali products', fig: figChlor(), key: 'NaOH, Cl₂, H₂', note: 'Chlorine gives bleaching powder.' },
        { name: 'Salts with water', fig: figPop(), key: 'water of crystallisation', note: 'Washing soda, blue vitriol, plaster of Paris.' }
      ],
      links: [[0, 3, 'colours depend on'], [1, 2, 'acids and bases cancel in'], [2, 5, 'the salt formed decides'], [3, 4, 'H⁺ concentration sets the pH in'], [6, 7, 'brine and chlorine lead to other salts in'], [1, 4, 'antacids and stings use']],
      flow: { title: 'How to identify an unknown solution', steps: ['Test with blue and red litmus', 'Add phenolphthalein: pink means a base', 'Add a carbonate: CO₂ means an acid', 'Use universal indicator to read the pH', 'Strong or weak: compare pH at the same concentration'] },
      numbers: [['7', 'pH of a neutral solution'], ['7.0 to 7.8', 'pH range our body works in'], ['5.6', 'rain below this pH is acid rain'], ['5.5', 'tooth decay starts below this pH'], ['373 K', 'gypsum to plaster of Paris'], ['10', 'water molecules in washing soda']],
      connect: { before: ['Chapter 1: neutralisation as double displacement'], after: ['Chapter 3: metal oxides and metals with acids', 'Chapter 4: ethanoic acid and soaps'] }
    }
  };
})();
