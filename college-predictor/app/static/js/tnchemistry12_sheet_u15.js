/* Chemistry Studio (TN Class 12), Unit 15 Chemistry in Everyday Life: quick-reference sheet (drawn by renderInfo in tnchemistry12_core.js). */
(function () {
  var F = window.TC12_FIG, C = F.C;
  function n(v) { return Math.round(v * 10) / 10; }
  function T(x, y, t, o) { return F.lab(x, y, t, o); }
  // a zigzag chain from x0, len long, centred on y; step and amplitude
  function zz(x0, y, len, o) {
    o = o || {};
    var st = o.st || 8, a = o.a || 4, p = [], x, k = 0;
    for (x = x0; x <= x0 + len + 0.01; x += st) { p.push(n(x) + ' ' + n(y + (k % 2 ? -a : a))); k++; }
    return F.path('M' + p.join(' L'), { c: o.c || C.navy, w: o.w || 1.8 });
  }
  function cross(x, y, r) { return F.line(x - r, y - r, x + r, y + r, { c: C.bad, w: 2 }) + F.line(x + r, y - r, x - r, y + r, { c: C.bad, w: 2 }); }

  // 1. therapeutic index: the safe window between the curative and the tolerated dose
  var dose = (function () {
    var s = F.rect(36, 58, 96, 24, { fill: C.ok2, c: 'none', w: 0 });
    s += F.arrow(10, 82, 152, 82, { c: C.mut, w: 1.3, h: 6 });
    s += F.line(36, 50, 36, 88, { c: C.navy, w: 2 }) + F.line(132, 36, 132, 88, { c: C.bad, w: 2 });
    s += T(36, 44, 'min. curative', { s: 10, b: 1, c: C.navy }) + T(152, 30, 'max. tolerated', { s: 10, b: 1, c: C.bad, a: 'end' });
    s += T(84, 70, 'safe range', { s: 10.5, b: 1, c: C.ok });
    s += T(36, 96, '20 mg', { s: 10, c: C.navy }) + T(132, 96, '600 mg', { s: 10, c: C.bad }) + T(158, 74, 'dose', { s: 10, c: C.mut, a: 'end' });
    s += T(80, 118, 'TI = 600 ÷ 20 = 30', { s: 11.5, b: 1, c: C.ink });
    return F.svg(160, 128, s, 'dose line: the safe range runs from the minimum curative dose of 20 mg to the maximum tolerated dose of 600 mg, so the therapeutic index is 30');
  })();

  // 2. enzyme targets: competitive and allosteric inhibition
  var enz = (function () {
    var s = T(6, 10, 'competitive', { s: 10.5, b: 1, c: C.or, a: 'start' });
    s += F.path('M10 22 L40 22 L40 34 L60 34 L60 22 L90 22 L90 46 L10 46 Z', { fill: C.f2, c: C.navy, w: 1.6 });
    s += F.rect(41, 23, 18, 10.5, { fill: C.or, c: C.or, w: 0.8 });
    s += T(50, 54, 'active site', { s: 10, c: C.mut });
    s += F.rect(104, 14, 18, 13, { fill: C.navy, c: C.navy, w: 0.8 }) + cross(113, 20.5, 9);
    s += T(118, 38, 'substrate', { s: 10, c: C.navy }) + T(118, 49, 'kept out', { s: 10, c: C.bad });
    s += T(6, 71, 'allosteric', { s: 10.5, b: 1, c: C.ok, a: 'start' });
    s += F.path('M10 98 L38 98 L50 110 L62 98 L90 98 L90 103 L80 110 L90 117 L90 122 L10 122 Z', { fill: C.f2, c: C.navy, w: 1.6 });
    s += F.poly([[80, 110], [96, 101], [96, 119]], { fill: C.ok, c: C.ok, w: 1 });
    s += T(100, 110, 'other site', { s: 10, c: C.ok, a: 'start' });
    s += F.rect(42, 83, 16, 11, { fill: C.navy, c: C.navy, w: 0.8 }) + cross(50, 88.5, 7);
    return F.svg(160, 128, s, 'competitive inhibitor sitting in the active site keeps the substrate out; an allosteric inhibitor binds at another site and changes the shape of the active site');
  })();

  // 3. histamine acts on two different receptors
  var hist = (function () {
    var s = F.rect(46, 6, 68, 20, { fill: C.f1, c: C.navy, w: 1.3, r: 6 }) + T(80, 16.5, 'histamine', { s: 11, b: 1, c: C.navy });
    s += F.arrow(68, 27, 42, 46, { c: C.navy, w: 1.4, h: 6 }) + F.arrow(92, 27, 118, 46, { c: C.navy, w: 1.4, h: 6 });
    s += F.rect(4, 48, 74, 32, { fill: '#fff', c: C.navy, w: 1.3, r: 6 }) + T(41, 58, 'stomach wall', { s: 10, b: 1 }) + T(41, 71, 'more HCl', { s: 10, c: C.mut });
    s += F.rect(84, 48, 72, 32, { fill: '#fff', c: C.navy, w: 1.3, r: 6 }) + T(120, 58, 'nose and skin', { s: 10, b: 1 }) + T(120, 71, 'allergy', { s: 10, c: C.mut });
    s += F.line(30, 86, 52, 86, { c: C.or, w: 2.2 }) + F.line(41, 80, 41, 86, { c: C.or, w: 2.2 }) + F.line(109, 86, 131, 86, { c: C.or, w: 2.2 }) + F.line(120, 80, 120, 86, { c: C.or, w: 2.2 });
    s += T(41, 97, 'ranitidine,', { s: 10, b: 1, c: C.or }) + T(41, 109, 'cimetidine', { s: 10, b: 1, c: C.or });
    s += T(120, 97, 'cetirizine,', { s: 10, b: 1, c: C.or }) + T(120, 109, 'terfenadine', { s: 10, b: 1, c: C.or });
    s += T(80, 123, 'two different receptors', { s: 10, c: C.mut, it: 1 });
    return F.svg(160, 128, s, 'histamine acts on stomach-wall receptors that release acid, blocked by ranitidine and cimetidine, and on allergy receptors, blocked by antihistamines such as cetirizine');
  })();

  // 4. aspirin
  var asp = (function () {
    var s = F.ring(62, 70, 23, { dbl: [0, 2, 4], subs: { 0: 'COOH', 1: 'OCOCH₃' }, len: 16 });
    s += T(80, 108, 'aspirin', { s: 11.5, b: 1, c: C.navy }) + T(80, 121, 'acetylsalicylic acid', { s: 10, c: C.mut });
    return F.svg(160, 128, s, 'aspirin: a benzene ring with a carboxylic acid group and, on the next carbon, an acetoxy group');
  })();

  // 5. chloroxylenol, the active ingredient of Dettol
  var dettol = (function () {
    var s = F.ring(80, 56, 21, { dbl: [0, 2, 4], subs: { 0: 'OH', 2: 'CH₃', 3: 'Cl', 4: 'H₃C' }, len: 14 });
    s += T(80, 111, 'chloroxylenol', { s: 11, b: 1, c: C.navy }) + T(80, 123, 'Dettol, with terpineol', { s: 10, c: C.mut });
    return F.svg(160, 128, s, 'chloroxylenol, 4-chloro-3,5-dimethylphenol: OH at the top, Cl para to it and two methyl groups beside the Cl');
  })();

  // 6. sweetness ladder on a log scale
  var sweet = (function () {
    var R = [['sugar', 1], ['aspartame', 100], ['saccharin', 550], ['sucralose', 600], ['alitame', 2000]], s = '';
    R.forEach(function (r, i) {
      var y = 14 + i * 21, w = 3 + 20 * Math.log(r[1]) / Math.LN10;
      s += T(56, y, r[0], { s: 10, a: 'end' }) + F.rect(60, y - 6, w, 12, { fill: i ? C.or : C.navy, c: 'none', w: 0, r: 2 }) + T(64 + w, y, String(r[1]), { s: 10, b: 1, a: 'start', c: i ? C.or : C.navy });
    });
    s += F.line(60, 4, 60, 106, { c: C.mut, w: 1 });
    s += T(80, 121, '× sugar, log scale', { s: 10, c: C.mut });
    return F.svg(160, 128, s, 'sweetness compared with sugar: aspartame 100, saccharin 550, sucralose 600, alitame 2000, drawn on a log scale');
  })();

  // 7. micelle round an oil drop
  var mic = (function () {
    var cx = 80, cy = 60, s = '<circle cx="80" cy="60" r="21" fill="' + C.or2 + '" stroke="' + C.or + '" stroke-width="1.3"/>', k;
    for (k = 0; k < 12; k++) {
      var t = k * Math.PI / 6 + 0.26, c = Math.cos(t), si = Math.sin(t);
      s += F.line(cx + 12 * c, cy + 12 * si, cx + 38 * c, cy + 38 * si, { c: C.ink, w: 1.5 });
      s += '<circle cx="' + n(cx + 44 * c) + '" cy="' + n(cy + 44 * si) + '" r="6" fill="' + C.navy + '"/>' + T(cx + 44 * c, cy + 44 * si, '−', { s: 11, b: 1, c: '#fff' });
    }
    s += F.rect(62, 54, 36, 12, { fill: C.or2, c: 'none', w: 0, r: 3 }) + T(80, 60, 'grease', { s: 10, b: 1, c: C.or });
    s += T(4, 10, 'water', { s: 10, c: C.blue, a: 'start', it: 1 });
    s += T(80, 121, 'tails in grease, heads in water', { s: 10, c: C.mut });
    return F.svg(160, 128, s, 'micelle: soap tails point into an oil drop and the negative carboxylate heads face the water');
  })();

  // 8. three kinds of detergent
  var det = (function () {
    var s = '', R = [['anionic', 'R–OSO₃⁻ Na⁺', C.navy, '−'], ['cationic', 'R–N⁺(CH₃)₃ Br⁻', C.or, '+'], ['non-ionic', 'PEG stearate', C.ok, '']];
    R.forEach(function (r, i) {
      var y = 22 + i * 40;
      s += zz(8, y, 42, { st: 6, a: 3.5, c: C.ink, w: 1.5 }) + F.line(50, y + 3.5, 52, y, { c: C.ink, w: 1.5 });
      s += r[3] ? '<circle cx="59" cy="' + y + '" r="7" fill="' + r[2] + '"/>' + T(59, y, r[3], { s: 12, b: 1, c: '#fff' }) : '<rect x="52" y="' + (y - 6) + '" width="14" height="12" rx="6" fill="' + r[2] + '"/>';
      s += T(72, y - 6, r[0], { s: 10.5, b: 1, c: r[2], a: 'start' }) + T(72, y + 7, r[1], { s: 10, c: C.ink, a: 'start' });
    });
    return F.svg(160, 128, s, 'three detergents: anionic with a sulphate head, cationic with a quaternary ammonium head, non-ionic with an uncharged polyether head');
  })();

  // 9. linear, branched and cross-linked chains
  var shape = (function () {
    var s = zz(8, 22, 40) + zz(8, 38, 40) + zz(8, 54, 40);
    s += zz(58, 38, 44) + F.line(66, 34, 62, 18, { c: C.navy, w: 1.8 }) + F.line(82, 34, 88, 16, { c: C.navy, w: 1.8 }) + F.line(74, 42, 70, 60, { c: C.navy, w: 1.8 }) + F.line(90, 42, 96, 58, { c: C.navy, w: 1.8 });
    s += zz(112, 22, 40) + zz(112, 54, 40);
    [120, 136, 152].forEach(function (x) { s += F.line(x, 26, x, 50, { c: C.or, w: 2 }); });
    s += T(28, 76, 'linear', { s: 10.5, b: 1, c: C.navy }) + T(80, 76, 'branched', { s: 10.5, b: 1, c: C.navy }) + T(132, 76, 'network', { s: 10.5, b: 1, c: C.navy });
    s += T(28, 92, 'HDPE', { s: 10 }) + T(28, 104, 'nylon', { s: 10 }) + T(80, 92, 'LDPE', { s: 10 }) + T(132, 92, 'bakelite', { s: 10 }) + T(132, 104, 'melamine', { s: 10 });
    s += T(80, 122, 'orange: cross-links', { s: 10, c: C.or });
    return F.svg(160, 128, s, 'linear chains pack closely, branched chains cannot, cross-linked chains form a network');
  })();

  // 10. Teflon: open the double bond
  var tef = (function () {
    var s = '';
    s += F.bond(64, 26, 96, 26, 2, { g1: 8, g2: 8 }) + F.bond(64, 26, 48, 12, 1, { g1: 8, g2: 7 }) + F.bond(64, 26, 48, 40, 1, { g1: 8, g2: 7 }) + F.bond(96, 26, 112, 12, 1, { g1: 8, g2: 7 }) + F.bond(96, 26, 112, 40, 1, { g1: 8, g2: 7 });
    s += F.atom(64, 26, 'C', { s: 12 }) + F.atom(96, 26, 'C', { s: 12 }) + F.atom(48, 12, 'F', { s: 11, r: 6, c: C.ok }) + F.atom(48, 40, 'F', { s: 11, r: 6, c: C.ok }) + F.atom(112, 12, 'F', { s: 11, r: 6, c: C.ok }) + F.atom(112, 40, 'F', { s: 11, r: 6, c: C.ok });
    s += T(26, 26, 'n', { s: 13, b: 1, it: 1 });
    s += F.arrow(80, 46, 80, 64, { c: C.or, h: 6 }) + T(88, 51, 'O₂, high', { s: 10, a: 'start', c: C.mut }) + T(88, 62, 'pressure', { s: 10, a: 'start', c: C.mut });
    s += F.bond(38, 96, 64, 96, 1, { g2: 8 }) + F.bond(64, 96, 96, 96, 1, { g1: 8, g2: 8 }) + F.bond(96, 96, 122, 96, 1, { g1: 8 });
    s += F.bond(64, 96, 64, 73, 1, { g1: 8, g2: 6 }) + F.bond(64, 96, 64, 119, 1, { g1: 8, g2: 6 }) + F.bond(96, 96, 96, 73, 1, { g1: 8, g2: 6 }) + F.bond(96, 96, 96, 119, 1, { g1: 8, g2: 6 });
    s += F.atom(64, 96, 'C', { s: 12 }) + F.atom(96, 96, 'C', { s: 12 }) + F.atom(64, 73, 'F', { s: 11, r: 6, c: C.ok }) + F.atom(64, 119, 'F', { s: 11, r: 6, c: C.ok }) + F.atom(96, 73, 'F', { s: 11, r: 6, c: C.ok }) + F.atom(96, 119, 'F', { s: 11, r: 6, c: C.ok });
    s += F.path('M46 76 L42 76 L42 116 L46 116', { c: C.ink, w: 1.5 }) + F.path('M114 76 L118 76 L118 116 L114 116', { c: C.ink, w: 1.5 }) + T(124, 118, 'n', { s: 11, b: 1, it: 1 });
    s += T(140, 84, 'Teflon', { s: 10.5, b: 1, c: C.navy });
    return F.svg(160, 128, s, 'n tetrafluoroethylene molecules open their double bonds and join as the Teflon repeat unit, minus CF2 CF2 minus, in brackets with n');
  })();

  // 11. nylon-6,6: two six-carbon monomers and the amide link
  var nyl = (function () {
    var s = T(66, 12, 'HOOC(CH₂)₄COOH', { s: 10.5, b: 1, c: C.navy }) + T(66, 29, '+', { s: 12, b: 1 }) + T(66, 46, 'H₂N(CH₂)₆NH₂', { s: 10.5, b: 1, c: C.navy });
    s += '<circle cx="140" cy="12" r="10" fill="' + C.or2 + '"/>' + T(140, 12, '6 C', { s: 10, b: 1, c: C.or }) + '<circle cx="140" cy="46" r="10" fill="' + C.or2 + '"/>' + T(140, 46, '6 C', { s: 10, b: 1, c: C.or });
    s += F.arrow(66, 58, 66, 80, { c: C.or, h: 6 }) + T(74, 69, 'heat, − H₂O', { s: 10, a: 'start', c: C.mut });
    s += F.rect(30, 86, 72, 22, { fill: C.or2, c: C.or, w: 1.3, r: 6 }) + T(66, 97.5, '–CO–NH–', { s: 12.5, b: 1, c: C.or });
    s += T(80, 121, 'amide link: nylon-6,6', { s: 10, c: C.mut });
    return F.svg(160, 128, s, 'adipic acid and hexamethylenediamine, six carbons each, lose water on heating and join through amide links to give nylon-6,6');
  })();

  // 12. vulcanisation: -S-S- bridges between polyisoprene chains
  var vul = (function () {
    var s = T(80, 9, 'polyisoprene chains', { s: 10, c: C.mut }) + zz(10, 28, 140) + zz(10, 92, 140);
    [42, 114].forEach(function (x) {
      s += F.line(x, 32, x, 88, { c: C.or, w: 2 });
      [50, 70].forEach(function (y) { s += F.rect(x - 7, y - 7, 14, 14, { fill: C.paper, c: C.or, w: 1.2, r: 3 }) + T(x, y, 'S', { s: 10.5, b: 1, c: C.or }); });
    });
    s += T(78, 54, 'heat with', { s: 10, c: C.mut }) + T(78, 66, '3 to 5% S', { s: 10, b: 1, c: C.ink });
    s += T(80, 118, '–S–S– cross-links', { s: 11, b: 1, c: C.or });
    return F.svg(160, 128, s, 'vulcanised rubber: two polyisoprene chains joined by disulphide bridges');
  })();

  window.TC12_SHEET = {
    id: 'u15',
    title: 'Chemistry in Everyday Life',
    sub: 'Drugs and how they act, the main therapeutic classes, food additives, soaps and detergents, and the named polymers with their monomers on one page.',
    parts: [
      { name: 'Part A: Drugs and chemicals in food', panels: [
        { name: 'Drugs and therapeutic index', fig: dose,
          f: ['$\\text{TI} = \\frac{\\text{maximum tolerated dose}}{\\text{minimum curative dose}}$', 'Larger TI, wider safety margin, safer drug'],
          pts: ['Drug: used for diagnosis, prevention, cure or relief of disease', 'Medicine: a drug acting on a macromolecular target; chemotherapy: treatment with medicines', 'Classified by chemical structure, pharmacological effect, target system and site of action (most specific)'] },
        { name: 'How drugs act: enzymes and receptors', fig: enz,
          f: ['Competitive inhibitor: substrate look-alike in the active site', 'Sulphanilamide imitates PABA at DHPS: no folic acid, bacterial growth slows', 'Allosteric inhibitor: binds at another site and changes the active site'],
          pts: ['Receptors are membrane proteins with the active site facing out', 'Agonist switches a receptor on (morphine, opioid receptor)', 'Antagonist blocks it (caffeine, adenosine receptor)'] },
        { name: 'Antacids, antihistamines, tranquilisers', fig: hist,
          f: ['Mg(OH)₂ + 2HCl → MgCl₂ + 2H₂O', 'Al(OH)₃ + 3HCl → AlCl₃ + 3H₂O', 'NaHCO₃ + HCl → NaCl + H₂O + CO₂'],
          pts: ['Too much base makes the stomach alkaline and triggers more acid; ranitidine and cimetidine cut acid at the source; omeprazole and lansoprazole are proton pump inhibitors', 'Antihistamines (brompheniramine, terfenadine, cetirizine) stop allergy, not acidity', 'Tranquilisers: chlordiazepoxide, meprobamate (equanil); barbiturates (veronal, luminal, seconal) are hypnotics'] },
        { name: 'Analgesics, antipyretics, anaesthetics', fig: asp,
          f: ['C₆H₄(OH)COOH + (CH₃CO)₂O → C₆H₄(OCOCH₃)COOH + CH₃COOH', 'Salicylic acid + acetic anhydride, warmed with a few drops of conc. H₂SO₄'],
          pts: ['Non-narcotic (not addictive): aspirin, ibuprofen, diclofenac, paracetamol', 'Narcotic (addictive, sleep-inducing): morphine, codeine, heroin', 'Antipyretics: paracetamol, aspirin, ibuprofen', 'Anaesthetics: general N₂O, isoflurane, propofol; local lidocaine, procaine'] },
        { name: 'Antimicrobials and antifertility drugs', fig: dettol,
          f: ['Dettol = chloroxylenol + terpineol', '0.2% phenol: antiseptic. 1% phenol: disinfectant', 'Chlorine in drinking water: 0.2 to 0.4 ppm'],
          pts: ['Antiseptic on living tissue (Dettol, tincture of iodine, boric acid); disinfectant on objects (Cl₂, SO₂, 1% phenol)', 'Bactericidal: penicillin, ofloxacin. Bacteriostatic: erythromycin, tetracycline', 'Broad spectrum: chloramphenicol, ampicillin. Narrow: penicillin G', 'Antifertility: norethindrone, ethynylestradiol (novestrol)'] },
        { name: 'Food additives and sweeteners', fig: sweet,
          f: ['C₆H₅COOH + NaOH → C₆H₅COONa + H₂O (sodium benzoate)', 'Sweetness, sugar = 1: aspartame 100, saccharin 550, sucralose 600, alitame 2000'],
          pts: ['Preservatives: benzoates, sorbates, parabens, vinegar, sodium metabisulphite', 'Antioxidants BHT and BHA trap free radicals; SO₂ and sulphites also stop microbes and browning', 'Sugar substitutes sorbitol, xylitol, mannitol need no insulin', 'Aspartame breaks down on cooking; sucralose is heat-stable'] }
      ] },
      { name: 'Part B: Cleansing agents and polymers', panels: [
        { name: 'Soaps and the micelle', fig: mic,
          f: ['(C₁₇H₃₅COO)₃C₃H₅ + 3NaOH → 3C₁₇H₃₅COONa + C₃H₅(OH)₃', '2C₁₇H₃₅COONa + Ca²⁺ → (C₁₇H₃₅COO)₂Ca↓ + 2Na⁺', '$\\text{TFM} = \\frac{\\text{mass of fatty matter}}{\\text{mass of soap}}\\times 100$'],
          pts: ['Heat fat with aqueous NaOH, then add NaCl to salt out the soap; glycerol stays in the lye', 'TFM minimum: Grade 1 76%, Grade 2 70%, Grade 3 60%', 'Like charges keep micelles apart; scum forms in hard water and fatty acid in acidic water'] },
        { name: 'Synthetic detergents', fig: det,
          f: ['C₁₁H₂₃CH₂OH + H₂SO₄ → C₁₁H₂₃CH₂OSO₃H + H₂O', 'C₁₁H₂₃CH₂OSO₃H + NaOH → C₁₁H₂₃CH₂OSO₃Na + H₂O'],
          pts: ['Anionic: sodium lauryl sulphate (washing powder, toothpaste). Cationic: cetyltrimethylammonium bromide (hair conditioner). Non-ionic: polyethylene glycol stearate (dishwashing liquid)', 'Work in hard and acidic water: their Ca and Mg salts are soluble', 'Linear chains are biodegradable; branched chains persist and foam'] },
        { name: 'Classification of polymers', fig: shape,
          f: ['Addition: alkene monomers join, no by-product', 'Condensation: bifunctional monomers join, H₂O or NH₃ lost'],
          pts: ['Source: natural (starch), semi-synthetic (cellulose acetate), synthetic (nylon)', 'Forces, weak to strong: elastomers, thermoplastics, fibres; thermosetting are cross-linked', 'Homopolymer: one monomer. Co-polymer: two or more (Buna-S)'] },
        { name: 'Addition polymers', fig: tef,
          f: ['nCH₂=CH₂ → –(CH₂–CH₂)ₙ–', 'nCF₂=CF₂ → –(CF₂–CF₂)ₙ– (Teflon)', 'nCH₂=CHCN → –(CH₂–CH(CN))ₙ– (Orlon, PAN)', 'nCH₂=CHCl → –(CH₂–CHCl)ₙ– (PVC)'],
          pts: ['LDPE: 200 to 300 °C, high pressure, trace O₂; branched. HDPE: 373 K, 6 to 7 atm, TiCl₄ + (C₂H₅)₃Al; linear', 'Free radical steps: initiation (benzoyl peroxide), propagation, termination', 'Teflon: non-stick pans. PAN: wool substitute'] },
        { name: 'Condensation polymers', fig: nyl,
          f: ['nHOOC(CH₂)₄COOH + nH₂N(CH₂)₆NH₂ → –[OC(CH₂)₄CO–NH(CH₂)₆NH]ₙ– + (2n − 1)H₂O', 'Nylon-6: caprolactam, 533 K, inert gas, trace of water', 'Terylene: HOCH₂CH₂OH + terephthalic acid, 500 K, zinc acetate + Sb₂O₃'],
          pts: ['Nylons are polyamides; terylene (Dacron) is a polyester', 'Bakelite: phenol + HCHO → hydroxymethylphenols → novolac (linear) → bakelite (cross-linked)', 'Melamine-formaldehyde: unbreakable crockery'] },
        { name: 'Rubber and biodegradable polymers', fig: vul,
          f: ['nCH₂=C(CH₃)–CH=CH₂ → –[CH₂–C(CH₃)=CH–CH₂]ₙ– (cis)', 'Vulcanisation: 3 to 5% S, 100 to 150 °C', 'nCH₂=C(Cl)–CH=CH₂ → –[CH₂–C(Cl)=CH–CH₂]ₙ– (neoprene)'],
          pts: ['Natural rubber: cis-1,4-polyisoprene. Buna-N: butadiene + acrylonitrile. Buna-S: butadiene + styrene (3 : 1), Na', 'PHBV: 3-hydroxybutanoic + 3-hydroxypentanoic acids. Nylon-2-nylon-6: glycine + ε-aminocaproic acid', 'Biodegradable: ester or amide links that microbes can hydrolyse'] }
      ] }
    ],
    boxes: [
      { kind: 'key', title: 'Know these cold', items: ['TI = maximum tolerated dose ÷ minimum curative dose', 'Dettol: chloroxylenol + terpineol', 'TFM: 76, 70, 60% for Grades 1, 2, 3', 'Sweetness: aspartame 100, saccharin 550, sucralose 600, alitame 2000', 'Natural rubber is cis-1,4-polyisoprene; neoprene comes from chloroprene'] },
      { kind: 'trick', title: 'Tricks and shortcuts', items: ['Agonist turns ON, antagonist turns OFF', 'Living: antiseptic. Non-living: disinfectant', 'Nylon-x,y: x carbons in the diamine, y in the diacid', 'Bu-Na: butadiene with Na; S for styrene, N for nitrile', 'PHBV: B for butanoic, V for valeric (pentanoic)'] },
      { kind: 'tip', title: 'Exam tips', items: ['Every drug class answer needs a definition and two examples', 'Draw the micelle with tails in the grease and heads in the water', 'Write each polymer with its monomer, conditions and one use', 'Show the water lost in every condensation equation'] },
      { kind: 'mistake', title: 'Common mistakes', items: ['Writing TI upside down (curative over tolerated)', 'Calling morphine an antagonist: it is an agonist', 'LDPE is branched, HDPE is linear, not the other way', 'Terylene is a polyester, not a polyamide', 'Using aspartame in baking: it breaks down when heated', 'Branched detergents are not biodegradable'] }
    ]
  };
})();
