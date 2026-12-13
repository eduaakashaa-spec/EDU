/* Chemistry Studio (TN Class 12), Unit 13 Organic Nitrogen Compounds: tips and tricks page (drawn by renderTips in tnchemistry12_core.js). */
(function () {
  var F = window.TC12_FIG, C = F.C;
  function n(v) { return Math.round(v * 10) / 10; }
  function T(x, y, t, o) { o = o || {}; return F.lab(x, y, t, { c: o.c || C.ink, s: o.s || 11, a: o.a, b: o.b, it: o.it }); }
  function box(x, y, w, h, fill, c, r) { return F.rect(x, y, w, h, { fill: fill || '#fff', c: c || C.navy, w: 1.2, r: r == null ? 5 : r }); }
  // a benzene ring with vertex k at angle rot + 60k degrees (rot 0: vertex 0 on the right; rot -90: vertex 0 at the top)
  function hp(cx, cy, r, rot) { var p = [], k, a; for (k = 0; k < 6; k++) { a = (rot + 60 * k) * Math.PI / 180; p.push([cx + r * Math.cos(a), cy + r * Math.sin(a)]); } return p; }
  function ar(cx, cy, r, rot) { return F.poly(hp(cx, cy, r, rot), { fill: 'none', c: C.ink, w: 1.5 }) + F.circ(cx, cy, r * 0.58, { c: C.ink, w: 1.2 }); }
  // a substituent: bond out of vertex k, label at the end
  function sb(cx, cy, r, rot, k, t, o) {
    o = o || {};
    var v = hp(cx, cy, r, rot)[k], ux = (v[0] - cx) / r, uy = (v[1] - cy) / r, L = o.len || 11, ex = v[0] + ux * L, ey = v[1] + uy * L;
    var a = o.a || (Math.abs(ux) < 0.3 ? 'middle' : ux > 0 ? 'start' : 'end');
    return F.line(v[0], v[1], ex, ey, { c: C.ink, w: 1.5 }) + T(ex + ux * (a === 'middle' ? 0 : 2), ey + uy * 7, t, { s: o.s || 10.5, b: 1, c: o.c || C.navy, a: a });
  }
  function lp(x, y, vert, c) { return vert ? F.dot(x, y - 2.6, c || C.or, 1.7) + F.dot(x, y + 2.6, c || C.or, 1.7) : F.dot(x - 2.6, y, c || C.or, 1.7) + F.dot(x + 2.6, y, c || C.or, 1.7); }

  // 3. stepwise reduction of nitrobenzene
  var redn = (function () {
    var s = '', X = 40, Y = [14, 44, 74, 106], L = ['C₆H₅NO₂', 'C₆H₅NO', 'C₆H₅NHOH', 'C₆H₅NH₂'];
    L.forEach(function (t, i) {
      s += T(X, Y[i], t, { s: 11, b: 1, c: i === 3 ? C.ok : i === 2 ? C.or : C.navy });
      if (i < 3) s += F.arrow(X, Y[i] + 8, X, Y[i + 1] - 8, { c: C.mut, h: 5, w: 1.3 }) + T(X + 6, (Y[i] + Y[i + 1]) / 2, '+2[H]', { s: 10, c: C.mut, a: 'start' });
    });
    s += F.path('M82 44 h6 v30 h-6', { c: C.vio, w: 1.4 }) + T(93, 52, 'alkali: they', { s: 10, c: C.vio, a: 'start' }) + T(93, 65, 'join: azoxy', { s: 10, c: C.vio, a: 'start' });
    s += T(93, 86, 'neutral stops', { s: 10, b: 1, c: C.or, a: 'start' });
    s += T(93, 112, 'acid: to the end', { s: 10, b: 1, c: C.ok, a: 'start' });
    return F.svg(172, 122, s, 'nitrobenzene is reduced in steps; the medium decides where it stops');
  })();

  // 5. carbon count: KCN then reduce adds one carbon; Hoffmann removes one
  var ccount = (function () {
    var s = '', A = 40, B = 128;
    s += T(A, 14, 'R–X', { s: 11.5, b: 1, c: C.navy }) + F.arrow(A, 22, A, 40, { c: C.mut, h: 5, w: 1.3 }) + T(A + 6, 31, 'KCN', { s: 10, c: C.mut, a: 'start' });
    s += T(A, 50, 'R–CN', { s: 11.5, b: 1, c: C.navy }) + F.arrow(A, 58, A, 78, { c: C.mut, h: 5, w: 1.3 }) + T(A + 6, 68, 'Na, C₂H₅OH', { s: 10, c: C.mut, a: 'start' });
    s += T(A, 88, 'R–CH₂NH₂', { s: 11.5, b: 1, c: C.ok });
    s += T(B, 14, 'RCONH₂', { s: 11.5, b: 1, c: C.navy }) + F.arrow(B, 22, B, 78, { c: C.mut, h: 5, w: 1.3 }) + T(B + 6, 50, 'Br₂,', { s: 10, c: C.mut, a: 'start' }) + T(B + 6, 62, 'KOH', { s: 10, c: C.mut, a: 'start' });
    s += T(B, 88, 'R–NH₂', { s: 11.5, b: 1, c: C.ok });
    s += box(A - 22, 102, 44, 18, C.ok2, C.ok, 9) + T(A, 111.5, '+1 C', { s: 11, b: 1, c: C.ok });
    s += box(B - 22, 102, 44, 18, C.or2, C.or, 9) + T(B, 111.5, '−1 C', { s: 11, b: 1, c: C.or });
    return F.svg(172, 124, s, 'a nitrile route adds one carbon; the Hoffmann degradation removes one');
  })();

  // 6. pKb bars
  var pkb = (function () {
    var s = '', R = [['(CH₃)₂NH', 3.27], ['CH₃NH₂', 3.38], ['(CH₃)₃N', 4.22], ['NH₃', 4.74], ['C₆H₅NH₂', 9.38]], x0 = 64, k = 10;
    R.forEach(function (r, i) {
      var y = 10 + i * 20, w = r[1] * k;
      s += T(x0 - 4, y + 7, r[0], { s: 10.5, b: 1, c: C.navy, a: 'end' });
      s += F.rect(x0, y, w, 14, { fill: i === 4 ? C.or : i === 3 ? C.f3 : C.navy, c: 'none', w: 0, r: 2 });
      s += T(x0 + w - 3, y + 7.5, String(r[1]), { s: 10, b: 1, c: '#ffffff', a: 'end' });
    });
    s += F.line(x0, 8, x0, 108, { c: C.mut, w: 1.2 });
    s += T(84, 118, 'smaller pKb, stronger base', { s: 10, c: C.mut });
    return F.svg(166, 126, s, 'pKb values of amines in water: dimethylamine strongest, aniline weakest');
  })();

  // 10. the diazonium salt as a hub
  var hub = (function () {
    var s = '', cx = 90, cy = 74;
    // [group, reagent, label x, label y (group line), line end x, line end y]
    var P = [['–Cl', 'CuCl', 26, 12, 40, 34], ['–Br', 'CuBr', 90, 12, 90, 34], ['–CN', 'CuCN', 154, 12, 140, 34], ['–OH', 'H₂O', 158, 68, 134, 74],
      ['–I', 'KI', 154, 126, 140, 114], ['–H', 'H₃PO₂', 90, 126, 90, 114], ['–F', 'HBF₄, heat', 30, 126, 40, 114], ['azo dye', 'C₆H₅OH', 24, 68, 48, 74]];
    P.forEach(function (p, i) { s += F.line(cx + (p[4] - cx) * 0.3, cy + (p[5] - cy) * 0.3, p[4], p[5], { c: i === 7 ? C.or : C.f3, w: 1.4 }); });
    s += '<ellipse cx="' + cx + '" cy="' + cy + '" rx="27" ry="16" fill="' + C.navy + '"/>' + T(cx, cy, 'ArN₂⁺', { s: 12, b: 1, c: '#ffffff' });
    P.forEach(function (p, i) { s += T(p[2], p[3], p[0], { s: 11, b: 1, c: i === 7 ? C.or : C.navy }) + T(p[2], p[3] + 13, p[1], { s: 10, c: C.mut }); });
    return F.svg(180, 146, s, 'benzenediazonium chloride and the reagent for each group that can replace nitrogen');
  })();

  // 12. KCN gives the cyanide, AgCN the isocyanide
  var cn = (function () {
    var s = '';
    s += T(20, 64, 'R–X', { s: 12, b: 1, c: C.navy });
    s += F.arrow(36, 56, 70, 32, { c: C.navy }) + T(44, 34, 'KCN', { s: 10, b: 1, c: C.navy });
    s += F.arrow(36, 72, 70, 96, { c: C.or }) + T(42, 98, 'AgCN', { s: 10, b: 1, c: C.or });
    s += T(88, 28, 'R', { s: 12, b: 1, c: C.ink }) + F.line(95, 28, 106, 28, { c: C.ink, w: 1.5 }) + F.atom(112, 28, 'C', { s: 12, r: 6.5 }) + F.bond(118, 28, 136, 28, 3, { c: C.ink }) + F.atom(142, 28, 'N', { s: 12, r: 6.5 }) + lp(152, 28, 1);
    s += T(88, 100, 'R', { s: 12, b: 1, c: C.ink }) + F.line(95, 100, 106, 100, { c: C.ink, w: 1.5 }) + F.atom(112, 100, 'N', { s: 12, r: 6.5 }) + F.bond(118, 100, 136, 100, 3, { c: C.ink }) + F.atom(142, 100, 'C', { s: 12, r: 6.5 }) + lp(152, 100, 1);
    s += T(115, 89, '+', { s: 10, b: 1, c: C.navy }) + T(145, 89, '−', { s: 11, b: 1, c: C.navy });
    s += T(118, 48, 'cyanide (nitrile)', { s: 10, c: C.mut }) + T(118, 120, 'isocyanide', { s: 10, c: C.mut });
    return F.svg(164, 128, s, 'alkyl halide with KCN gives a cyanide joined through carbon; with AgCN an isocyanide joined through nitrogen');
  })();

  // about: the backbone of the unit, nitro to amino to diazo to anything
  var map = (function () {
    var s = '';
    function node(x, y, t, fill, c) { return box(x - 28, y - 11, 56, 22, fill, c, 11) + T(x, y + 0.5, t, { s: 11.5, b: 1, c: c }); }
    s += node(34, 22, 'Ar–NO₂', C.f1, C.navy) + node(128, 22, 'Ar–NH₂', C.f1, C.navy) + node(128, 92, 'Ar–N₂⁺', C.or2, C.or) + node(34, 92, 'Ar–X', C.ok2, C.ok);
    s += F.arrow(64, 22, 98, 22, { c: C.mut, h: 5, w: 1.3 }) + T(81, 38, 'Sn/HCl', { s: 10, c: C.mut });
    s += F.arrow(128, 35, 128, 79, { c: C.mut, h: 5, w: 1.3 }) + T(124, 51, 'HNO₂,', { s: 10, c: C.mut, a: 'end' }) + T(124, 64, '273 K', { s: 10, c: C.mut, a: 'end' });
    s += F.arrow(98, 92, 64, 92, { c: C.mut, h: 5, w: 1.3 }) + T(81, 108, 'CuX, KI, H₂O', { s: 10, c: C.mut });
    s += T(34, 124, 'X = Cl, Br, CN, I, F, OH, H', { s: 10, b: 1, c: C.ok, a: 'start' });
    return F.svg(164, 132, s, 'nitro compound to amine to diazonium salt to many products');
  })();
  // example: A aniline, B diazonium salt, C benzonitrile, D benzoic acid
  var abcd = (function () {
    var s = '', r = 14, P = [[40, 42, 'NH₂', 'A', 14, 58], [124, 42, 'N₂⁺Cl⁻', 'B', 152, 58], [124, 124, 'CN', 'C', 152, 140], [40, 124, 'COOH', 'D', 14, 140]];
    P.forEach(function (p) { s += ar(p[0], p[1], r, -90) + sb(p[0], p[1], r, -90, 0, p[2], { len: 8 }) + '<circle cx="' + p[4] + '" cy="' + p[5] + '" r="8" fill="' + C.or + '"/>' + T(p[4], p[5] + 0.5, p[3], { s: 10.5, b: 1, c: '#ffffff' }); });
    s += F.arrow(60, 46, 102, 46, { c: C.mut, h: 5, w: 1.3 }) + T(81, 58, '273 K', { s: 10, c: C.mut });
    s += F.arrow(124, 62, 124, 86, { c: C.mut, h: 5, w: 1.3 }) + T(130, 74, 'CuCN', { s: 10, c: C.mut, a: 'start' });
    s += F.arrow(102, 128, 60, 128, { c: C.mut, h: 5, w: 1.3 }) + T(81, 142, 'H₃O⁺, boil', { s: 10, c: C.mut });
    return F.svg(168, 150, s, 'aniline, benzenediazonium chloride, benzonitrile and benzoic acid');
  })();
  // tip 1: two, one or no H atoms on N
  var hcount = (function () {
    var s = '', X = [32, 92, 152], i;
    function grp(x, nH) {
      var t = F.bond(x, 50, x - 18, 66, 1, { g1: 7 }) + T(x - 22, 72, 'R', { s: 11, b: 1, c: C.ink });
      var arms = [[x + 18, 66], [x, 26]], k;
      for (k = 0; k < 2; k++) {
        t += F.bond(x, 50, arms[k][0], arms[k][1], 1, { g1: 7, g2: 6 });
        t += k < nH ? '<circle cx="' + arms[k][0] + '" cy="' + arms[k][1] + '" r="7" fill="' + C.or + '"/>' + T(arms[k][0], arms[k][1] + 0.5, 'H', { s: 10.5, b: 1, c: '#ffffff' }) : T(arms[k][0] + (k ? 0 : 3), arms[k][1] + (k ? -1 : 4), 'R', { s: 11, b: 1, c: C.ink });
      }
      return t + F.atom(x, 50, 'N', { s: 12.5 });
    }
    for (i = 0; i < 3; i++) s += grp(X[i], 2 - i);
    s += T(X[0], 94, '1°: 2 H', { s: 10.5, b: 1, c: C.or }) + T(X[1], 94, '2°: 1 H', { s: 10.5, b: 1, c: C.or }) + T(X[2], 94, '3°: no H', { s: 10.5, b: 1, c: C.mut });
    s += T(X[0], 110, 'foul smell', { s: 10, c: C.ok }) + T(X[1], 110, 'yellow oil', { s: 10, c: C.amber }) + T(X[2], 110, 'salt only', { s: 10, c: C.mut });
    return F.svg(184, 118, s, 'a primary amine has two H atoms on N, a secondary one, a tertiary none');
  })();
  // tip 6: protect, brominate, deprotect
  var prot = (function () {
    var s = '';
    s += ar(40, 62, 15, -90) + sb(40, 62, 15, -90, 0, 'NHCOCH₃', { len: 9, s: 10 }) + sb(40, 62, 15, -90, 3, 'Br', { len: 8 });
    s += F.arrow(68, 62, 98, 62, { c: C.mut, h: 5, w: 1.3 }) + T(83, 52, 'H₃O⁺', { s: 10, c: C.mut }) + T(83, 74, 'heat', { s: 10, c: C.mut });
    s += ar(126, 62, 15, -90) + sb(126, 62, 15, -90, 0, 'NH₂', { len: 9 }) + sb(126, 62, 15, -90, 3, 'Br', { len: 8 });
    s += T(40, 112, 'protected', { s: 10, c: C.mut }) + T(126, 112, 'p-bromoaniline', { s: 10, b: 1, c: C.navy });
    return F.svg(164, 120, s, 'para-bromoacetanilide is hydrolysed to para-bromoaniline');
  })();
  // types: one small structure for each family
  function fam(body, label) { return F.svg(110, 60, body, label); }
  var tNitro = fam(T(22, 30, 'R', { s: 13, b: 1, c: C.ink }) + F.line(30, 30, 46, 30, { c: C.ink, w: 1.5 }) + F.atom(52, 30, 'N', { s: 13, r: 7 }) + T(46, 20, '+', { s: 10, b: 1, c: C.navy }) +
    F.bond(57, 26, 72, 14, 2, { c: C.ink }) + F.bond(57, 34, 72, 46, 1, { c: C.ink }) + T(79, 12, 'O', { s: 12, b: 1, c: C.bad }) + T(81, 49, 'O⁻', { s: 12, b: 1, c: C.bad }), 'nitro group');
  var tAmine = fam(T(22, 32, 'R', { s: 13, b: 1, c: C.ink }) + F.line(30, 32, 46, 32, { c: C.ink, w: 1.5 }) + F.atom(54, 32, 'N', { s: 13, r: 7 }) + lp(54, 18, 0) +
    F.line(60, 36, 72, 46, { c: C.ink, w: 1.5 }) + F.line(61, 31, 76, 28, { c: C.ink, w: 1.5 }) + T(77, 51, 'H', { s: 12, b: 1, c: C.navy }) + T(83, 27, 'H', { s: 12, b: 1, c: C.navy }), 'amino group with a lone pair');
  var tDiaz = fam(ar(26, 30, 14, 0) + F.line(40, 30, 50, 30, { c: C.ink, w: 1.5 }) + F.atom(56, 30, 'N', { s: 13, r: 7 }) + T(57, 18, '+', { s: 10, b: 1, c: C.navy }) + F.bond(62, 30, 80, 30, 3, { c: C.ink }) + F.atom(86, 30, 'N', { s: 13, r: 7 }), 'diazonium group');
  var tCyan = fam(T(18, 30, 'R', { s: 13, b: 1, c: C.ink }) + F.line(26, 30, 40, 30, { c: C.ink, w: 1.5 }) + F.atom(46, 30, 'C', { s: 13, r: 7 }) + F.bond(52, 30, 72, 30, 3, { c: C.ink }) + F.atom(78, 30, 'N', { s: 13, r: 7 }) + lp(89, 30, 1), 'cyanide');
  var tIso = fam(T(18, 34, 'R', { s: 13, b: 1, c: C.ink }) + F.line(26, 34, 40, 34, { c: C.ink, w: 1.5 }) + F.atom(46, 34, 'N', { s: 13, r: 7 }) + F.bond(52, 34, 72, 34, 3, { c: C.ink }) + F.atom(78, 34, 'C', { s: 13, r: 7 }) + lp(89, 34, 1) +
    T(46, 20, '+', { s: 11, b: 1, c: C.navy }) + T(78, 20, '−', { s: 12, b: 1, c: C.navy }), 'isocyanide');

  window.TC12_TIPS = {
    id: 'u13',
    title: 'Organic Nitrogen Compounds',
    tagline: 'Count the H atoms on N, count the carbons, and keep the diazonium salt cold',
    about: { text: 'This unit is a map of reactions. Nitro compounds are reduced to amines; aromatic amines are diazotised; the diazonium salt is then turned into halides, phenol, nitriles, benzene or azo dyes. Around this backbone sit the basic strength of amines, the tests that tell 1°, 2° and 3° amines apart, and the cyanides and isocyanides.', fig: map },
    example: { text: 'Nitrobenzene with Sn/HCl gives A; A with NaNO₂ and HCl at 273 K gives B; B with CuCN gives C; C boiled with dilute acid gives D, C₇H₆O₂. So A is aniline, B is benzenediazonium chloride, C is benzonitrile and D is benzoic acid. The CuCN step brings in the seventh carbon.', fig: abcd },
    remember: ['Diazotise at 273–278 K and use the salt at once', 'Only 1° amines give the carbylamine and mustard oil tests', 'In water the 2° amine is the strongest base; aniline is weaker than ammonia', 'KCN gives R–CN; AgCN gives R–NC'],
    tips: [
      { icon: 'search', col: 'navy', title: 'Count the H atoms on nitrogen', how: 'Every amine test depends on how many H atoms sit on N. Two (1°): carbylamine, mustard oil, and a Hinsberg sulphonamide that dissolves in KOH. One (2°): a yellow nitrosamine and an insoluble sulphonamide. None (3°): none of these.', fig: hcount,
        ex: ['C₂H₇N gives no foul smell with CHCl₃ and alc. KOH, but a yellow oil with HNO₂', 'So it is not ethylamine (1°); it is the 2° amine (CH₃)₂NH', '(CH₃)₂NH + HNO₂ → (CH₃)₂N–N=O + H₂O'] },
      { icon: 'plus', col: 'ok', title: 'Count the carbons at every step', how: 'Only two kinds of step change the carbon count. A cyanide adds one carbon (KCN on R–X, or CuCN on a diazonium salt; then reduce or hydrolyse the nitrile); the Hoffmann bromamide reaction removes one. Every other step keeps the count, so use it to check each letter.', fig: ccount,
        ex: ['CH₃CH₂Br + KCN → CH₃CH₂CN (A, three C) + KBr', 'A + 4[H] (Na, C₂H₅OH) → CH₃CH₂CH₂NH₂ (B, propan-1-amine)', 'CH₃CH₂CONH₂ + Br₂ + 4KOH → CH₃CH₂NH₂ + K₂CO₃ + 2KBr + 2H₂O (two C)'] },
      { icon: 'layers', col: 'or', title: 'Reduction: the medium sets the stop', how: 'Nitrobenzene gains hydrogen in steps: nitrosobenzene, N-phenylhydroxylamine, aniline. Acid takes it all the way, a neutral medium stops at the hydroxylamine, and in alkali the intermediates join two rings through nitrogen.', fig: redn,
        ex: ['Sn/HCl, then NaOH: C₆H₅NH₂', 'Zn dust and aqueous NH₄Cl: C₆H₅NHOH', 'Zn/NaOH in methanol: C₆H₅N=NC₆H₅; excess Zn/NaOH: C₆H₅NH–NHC₆H₅'] },
      { icon: 'scale', col: 'vio', title: 'Basicity: gas, water, ring', how: 'In the gas phase only the +I effect acts, so 3° > 2° > 1° > NH₃. In water, solvation of the ion and crowding also act, and the 2° amine wins. A ring on N pulls the lone pair away, so aryl amines are weaker than ammonia. Smaller pKb means a stronger base.', fig: pkb,
        ex: ['In water: (CH₃)₂NH > CH₃NH₂ > (CH₃)₃N > NH₃ > C₆H₅NH₂', 'pKb: 3.27, 3.38, 4.22, 4.74, 9.38', 'pKa of C₆H₅NH₃⁺: $14 - 9.38 = 4.62$'] },
      { icon: 'target', col: 'teal', title: 'Diazonium salt: pick the reagent for the group', how: 'Think of ArN₂⁺ as a socket. Copper(I) salts put in Cl, Br or CN (Sandmeyer); KI alone puts in I; HBF₄ and then heat put in F; warm water gives OH; H₃PO₂ puts in H. Cold phenol or aniline keeps both N atoms and gives an azo dye.', fig: hub,
        ex: ['Aniline to iodobenzene: NaNO₂ + HCl at 273 K, then warm KI', 'C₆H₅N₂⁺Cl⁻ + KI → C₆H₅I + N₂ + KCl', 'Aniline to benzene: diazotise, then H₃PO₂'] },
      { icon: 'loop', col: 'amber', title: 'Protect, react, deprotect', how: 'Free –NH₂ makes the ring so reactive that bromine water puts in three Br atoms and nitric acid oxidises it. Acetylate first: –NHCOCH₃ is milder and mainly para directing. Substitute, then hydrolyse the amide back to –NH₂.', fig: prot,
        ex: ['C₆H₅NH₂ + (CH₃CO)₂O → C₆H₅NHCOCH₃ + CH₃COOH', 'C₆H₅NHCOCH₃ + Br₂ → p-Br–C₆H₄–NHCOCH₃ + HBr', 'p-Br–C₆H₄–NHCOCH₃ + H₂O → p-Br–C₆H₄–NH₂ + CH₃COOH (acid or alkali, heat)'] },
      { icon: 'swap', col: 'navy', title: 'Cyanide or isocyanide? Follow the joining atom', how: 'KCN is ionic, so free CN⁻ attacks through carbon and gives R–C≡N. AgCN is mainly covalent, so it attacks through nitrogen and gives R–N≡C. Nitriles hydrolyse to acids and reduce to 1° amines; isocyanides hydrolyse to 1° amines and reduce to 2° amines.', fig: cn,
        ex: ['C₂H₅Br + AgCN → C₂H₅NC (A) + AgBr', 'A + 2H₂O (dilute HCl) → C₂H₅NH₂ (B) + HCOOH', 'A + 4[H] → C₂H₅NHCH₃, a 2° amine'] }
    ],
    types: { title: 'Five families in this unit', items: [
      { name: 'Nitro', note: 'R–NO₂: reduced to amines', fig: tNitro },
      { name: 'Amine', note: 'R–NH₂, R₂NH, R₃N: bases', fig: tAmine },
      { name: 'Diazonium', note: 'Ar–N₂⁺X⁻: made cold', fig: tDiaz },
      { name: 'Cyanide', note: 'R–C≡N: to acids or 1° amines', fig: tCyan },
      { name: 'Isocyanide', note: 'R–N≡C: foul smell', fig: tIso }
    ] },
    checklist: ['Write every conversion with the reagent and temperature over the arrow', 'Know the products of reducing nitrobenzene in acid, neutral and alkaline media', 'Know the basicity orders in the gas phase and in water, with the three reasons', 'Draw the resonance structures of aniline and of the benzenediazonium ion', 'Match each diazonium reaction to its reagent and its name', 'Count the carbons in every “identify A, B, C”'],
    motto: 'Nitro to amino to diazo to <b>anything</b>'
  };
})();
