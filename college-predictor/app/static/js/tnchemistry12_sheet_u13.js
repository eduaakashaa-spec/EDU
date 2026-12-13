/* Chemistry Studio (TN Class 12), Unit 13 Organic Nitrogen Compounds: quick-reference sheet (drawn by renderInfo in tnchemistry12_core.js). */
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

  // 1. nitro form and aci form of nitroethane
  var tauto = (function () {
    var s = '';
    function grp(y, aci) {
      var t = T(28, y, aci ? 'CH₃CH' : 'CH₃CH₂', { s: 11, b: 1, c: C.ink });
      t += F.bond(aci ? 46 : 52, y, 66, y, aci ? 2 : 1, { c: C.ink });
      t += F.atom(72, y, 'N', { s: 12, r: 7 }) + T(65, y - 9, '+', { s: 10, b: 1, c: C.navy });
      t += F.bond(77, y - 5, 92, y - 17, aci ? 1 : 2, { c: C.ink }) + F.bond(77, y + 5, 92, y + 17, 1, { c: C.ink });
      t += T(99, y - 20, aci ? 'O⁻' : 'O', { s: 11, b: 1, c: C.bad }) + T(aci ? 101 : 99, y + 20, aci ? 'OH' : 'O⁻', { s: 11, b: 1, c: C.bad });
      return t;
    }
    s += grp(30, 0) + grp(104, 1);
    s += T(32, 50, 'α-H', { s: 10, b: 1, c: C.or });
    s += F.arrow(40, 58, 40, 80, { eq: 1, c: C.navy });
    s += T(52, 69, 'H moves C → O', { s: 10, c: C.or, a: 'start' });
    s += T(140, 30, 'nitro', { s: 10.5, b: 1, c: C.navy }) + T(140, 104, 'aci', { s: 10.5, b: 1, c: C.navy });
    return F.svg(160, 132, s, 'nitroethane in the nitro form and the aci form');
  })();

  // 2. nitration of benzene, and the meta positions of nitrobenzene
  var nitr = (function () {
    var s = '', r = 16, cx = 116, cy = 70;
    s += ar(28, 70, 15, -90);
    s += F.arrow(50, 70, 86, 70, { c: C.or }) + T(68, 60, 'NO₂⁺', { s: 10.5, b: 1, c: C.or }) + T(68, 82, '330 K', { s: 10, c: C.mut });
    s += ar(cx, cy, r, -90) + sb(cx, cy, r, -90, 0, 'NO₂', { s: 11 });
    var p = hp(cx, cy, r, -90);
    [2, 4].forEach(function (k) { s += '<circle cx="' + n(p[k][0]) + '" cy="' + n(p[k][1]) + '" r="4.5" fill="' + C.or + '"/>'; });
    s += T(84, 112, 'next NO₂ goes meta', { s: 10, b: 1, c: C.or });
    s += T(28, 100, 'benzene', { s: 10, c: C.mut });
    return F.svg(160, 122, s, 'benzene is nitrated by the nitronium ion; nitrobenzene directs the next group meta');
  })();

  // 3. stepwise reduction of nitrobenzene
  var redn = (function () {
    var s = '', X = 40, Y = [14, 44, 74, 106], L = ['C₆H₅NO₂', 'C₆H₅NO', 'C₆H₅NHOH', 'C₆H₅NH₂'];
    L.forEach(function (t, i) {
      s += T(X, Y[i], t, { s: 11, b: 1, c: i === 3 ? C.ok : i === 2 ? C.or : C.navy });
      if (i < 3) s += F.arrow(X, Y[i] + 8, X, Y[i + 1] - 8, { c: C.mut, h: 5, w: 1.3 }) + T(X + 6, (Y[i] + Y[i + 1]) / 2, '+2[H]', { s: 10, c: C.mut, a: 'start' });
    });
    s += F.path('M82 44 h6 v30 h-6', { c: C.vio, w: 1.4 }) + T(93, 52, 'alkali: these', { s: 10, c: C.vio, a: 'start' }) + T(93, 65, 'two join: azo', { s: 10, c: C.vio, a: 'start' });
    s += T(93, 86, 'neutral stops', { s: 10, b: 1, c: C.or, a: 'start' });
    s += T(93, 112, 'acid: to the end', { s: 10, b: 1, c: C.ok, a: 'start' });
    return F.svg(172, 122, s, 'nitrobenzene is reduced in steps; the medium decides where it stops');
  })();

  // 4. pyramidal trimethylamine
  var pyr = (function () {
    var s = '', N = [80, 50];
    s += '<ellipse cx="80" cy="26" rx="8" ry="13" fill="' + C.or2 + '" stroke="' + C.or + '" stroke-width="1.2"/>' + lp(80, 26, 1);
    s += F.bond(N[0], N[1], 38, 84, 1, { g1: 8, g2: 10 }) + F.bond(N[0], N[1], 122, 84, 1, { g1: 8, wedge: 1 }) + F.bond(N[0], N[1], 84, 98, 1, { g1: 8, g2: 8, hash: 1 });
    s += F.atom(N[0], N[1], 'N', { s: 13 });
    s += T(32, 92, 'H₃C', { s: 11, b: 1, c: C.navy }) + T(130, 92, 'CH₃', { s: 11, b: 1, c: C.navy }) + T(88, 108, 'CH₃', { s: 11, b: 1, c: C.navy });
    s += T(30, 26, 'lone pair', { s: 10, c: C.or }) + T(80, 124, 'sp³ N, pyramidal', { s: 10.5, b: 1, c: C.navy }) + T(80, 138, 'C–N–C 108°', { s: 10.5, b: 1, c: C.or });
    return F.svg(160, 146, s, 'trimethylamine: a pyramidal sp3 nitrogen with a lone pair');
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

  // 7. aniline and bromine water
  var brom = (function () {
    var s = '';
    s += ar(26, 70, 14, -90) + sb(26, 70, 14, -90, 0, 'NH₂', { s: 10.5, len: 9 });
    s += F.arrow(46, 70, 76, 70, { c: C.or }) + T(61, 82, 'Br₂ water', { s: 10, b: 1, c: C.or });
    s += ar(110, 70, 17, -90) + sb(110, 70, 17, -90, 0, 'NH₂', { len: 9 }) + sb(110, 70, 17, -90, 1, 'Br', { len: 9 }) + sb(110, 70, 17, -90, 3, 'Br', { len: 8 }) + sb(110, 70, 17, -90, 5, 'Br', { len: 9 });
    s += T(80, 122, 'white ppt at once', { s: 10.5, b: 1, c: C.navy });
    return F.svg(160, 128, s, 'aniline and bromine water give 2,4,6-tribromoaniline');
  })();

  // 8. nitrous acid with 1°, 2°, 3° aliphatic amines: gas, oil, salt
  var tubes = (function () {
    var s = '', X = [28, 80, 132], i;
    function tube(x, fill) {
      return '<path d="M' + (x - 11) + ' 34 L' + (x - 11) + ' 86 Q' + (x - 11) + ' 98 ' + x + ' 98 Q' + (x + 11) + ' 98 ' + (x + 11) + ' 86 L' + (x + 11) + ' 34" fill="none" stroke="' + C.navy + '" stroke-width="1.6"/>' +
        '<path d="M' + (x - 9.5) + ' 56 L' + (x - 9.5) + ' 86 Q' + (x - 9.5) + ' 96.5 ' + x + ' 96.5 Q' + (x + 9.5) + ' 96.5 ' + (x + 9.5) + ' 86 L' + (x + 9.5) + ' 56 Z" fill="' + (fill || C.water) + '"/>';
    }
    s += T(80, 12, '+ nitrous acid, HNO₂', { s: 10.5, b: 1, c: C.navy });
    s += tube(X[0]);
    for (i = 0; i < 6; i++) s += F.circ(X[0] - 4 + (i % 3) * 4, 88 - i * 7, 1.8, { c: C.navy, w: 1 });
    s += T(X[0], 26, 'N₂ ↑', { s: 10, b: 1, c: C.navy });
    s += tube(X[1]) + '<rect x="' + (X[1] - 9.5) + '" y="56" width="19" height="10" fill="' + C.amber + '" opacity=".75"/>';
    s += tube(X[2], C.water);
    s += T(X[0], 110, '1°: gas', { s: 10.5, b: 1, c: C.ink }) + T(X[1], 110, '2°: oil', { s: 10.5, b: 1, c: C.amber }) + T(X[2], 110, '3°: salt', { s: 10.5, b: 1, c: C.ink });
    s += T(X[1], 124, 'yellow nitrosamine', { s: 10, c: C.mut });
    return F.svg(160, 130, s, 'nitrous acid with aliphatic amines: 1 degree gives nitrogen gas, 2 degree a yellow oil, 3 degree a soluble salt');
  })();

  // 9. benzenediazonium ion, made ice cold
  var diaz = (function () {
    var s = '', cx = 44, cy = 90, r = 17;
    s += ar(cx, cy, r, -90);
    s += F.line(cx, cy - r, cx, 58, { c: C.ink, w: 1.5 }) + F.atom(cx, 50, 'N', { s: 12, r: 7 }) + T(cx + 9, 43, '+', { s: 10, b: 1, c: C.navy });
    s += F.bond(cx, 42, cx, 24, 3, { c: C.ink }) + F.atom(cx, 16, 'N', { s: 12, r: 7 });
    s += T(cx + 13, 16, 'Cl⁻', { s: 11, b: 1, c: C.or, a: 'start' });
    var bx = 100, by = 46;
    s += F.beakerFrag(bx, by, 46, 50, { level: 0.75 });
    [[106, 64], [120, 72], [133, 62], [110, 80], [128, 84]].forEach(function (q) { s += F.rect(q[0], q[1], 8, 8, { fill: '#ffffff', c: C.blue, w: 1, r: 1.5 }); });
    s += T(123, 108, '273–278 K', { s: 10.5, b: 1, c: C.blue }) + T(123, 121, 'use at once', { s: 10, c: C.mut });
    return F.svg(160, 128, s, 'the benzenediazonium ion is made in an ice bath at 273 to 278 K');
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

  // 11. p-hydroxyazobenzene
  var azo = (function () {
    var s = '', r = 15;
    s += ar(30, 60, r, 0) + ar(116, 60, r, 0);
    s += F.line(45, 60, 56, 68, { c: C.ink, w: 1.5 }) + F.atom(61, 70, 'N', { s: 12, r: 6.5 });
    s += F.bond(66, 66, 80, 54, 2, { c: C.ink }) + F.atom(85, 50, 'N', { s: 12, r: 6.5 });
    s += F.line(90, 53, 101, 60, { c: C.ink, w: 1.5 });
    s += F.line(131, 60, 140, 60, { c: C.ink, w: 1.5 }) + T(143, 60.5, 'OH', { s: 11, b: 1, c: C.bad, a: 'start' });
    s += T(116, 32, 'para', { s: 10, b: 1, c: C.or }) + F.arrow(129, 36, 135, 50, { c: C.or, h: 4.5, w: 1.1 });
    s += T(80, 100, 'p-hydroxyazobenzene', { s: 10.5, b: 1, c: C.navy }) + T(80, 114, 'orange dye, –N=N– kept', { s: 10, c: C.amber });
    return F.svg(164, 122, s, 'para-hydroxyazobenzene: two rings joined by an azo group');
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

  window.TC12_SHEET = {
    id: 'u13',
    title: 'Organic Nitrogen Compounds',
    sub: 'Nitro compounds, amines, diazonium salts, cyanides and isocyanides: structures, reactions with their conditions, the tests that tell amines apart and the order of basic strength.',
    parts: [
      { name: 'Part A: Nitro compounds and amines', panels: [
        { name: 'Nitro group and tautomerism', given: 'R–NO₂, joined through N', fig: tauto,
          f: ['CH₃CH₂NO₂ ⇌ CH₃CH=N(O)OH (nitro form ⇌ aci form)', 'CH₃CH₂NO₂ + NaOH → [CH₃CH=NO₂]⁻Na⁺ + H₂O', 'Acidity: CH₃NO₂ > CH₃CH₂NO₂ > (CH₃)₂CHNO₂'],
          pts: ['Needs an α-H: only 1° and 2° nitroalkanes. (CH₃)₃C–NO₂ shows no tautomerism and no salt', 'Aci form: dissolves in NaOH at once, reddish-brown with FeCl₃', 'Functional isomer: alkyl nitrite R–O–N=O (joined through O)'] },
        { name: 'Preparing nitro compounds', fig: nitr,
          f: ['CH₃CH₂Br + KNO₂ → CH₃CH₂NO₂ + KBr (ethanolic, heat; some C₂H₅–O–N=O too)', 'CH₄ + HNO₃ → CH₃NO₂ + H₂O (vapour phase, about 673 K)', '(CH₃)₃C–NH₂ + 3[O] → (CH₃)₃C–NO₂ + H₂O (aq. KMnO₄)', 'C₆H₆ + HNO₃ → C₆H₅NO₂ + H₂O (conc. H₂SO₄, about 330 K)'],
          pts: ['The electrophile is the nitronium ion, NO₂⁺', '–NO₂ deactivates the ring and directs meta: m-dinitrobenzene next', 'A nitroalkane boils higher than the isomeric alkyl nitrite (more polar)'] },
        { name: 'Reduction of nitrobenzene', given: 'the medium decides the product', fig: redn,
          f: ['C₆H₅NO₂ + 6[H] → C₆H₅NH₂ + 2H₂O (Sn/HCl or Fe/HCl, then NaOH; or H₂/Ni)', 'C₆H₅NO₂ + 4[H] → C₆H₅NHOH + H₂O (Zn dust + aq. NH₄Cl, neutral)', '2C₆H₅NO₂ + 8[H] → C₆H₅N=NC₆H₅ + 4H₂O (Zn/NaOH in methanol)'],
          pts: ['Alkaline: azoxybenzene (Na₃AsO₃ or glucose, NaOH), azobenzene, hydrazobenzene (Zn/NaOH in excess)', 'Electrolytic, conc. H₂SO₄: p-aminophenol', '(NH₄)₂S reduces one –NO₂ of m-dinitrobenzene: m-nitroaniline'] },
        { name: 'Amines: classes and shape', fig: pyr,
          f: ['1° R–NH₂, 2° R₂NH, 3° R₃N, quaternary R₄N⁺X⁻', 'The class is the number of carbon groups on N', 'IUPAC: alkanamine; CH₃CH₂N(CH₃)₂ is N,N-dimethylethanamine'],
          pts: ['N is sp³ and pyramidal, with one lone pair', 'H–N–H 107° in NH₃; C–N–C 108° in (CH₃)₃N', '(CH₃)₃C–NH₂ is a 1° amine; benzylamine C₆H₅CH₂NH₂ behaves as an aliphatic amine'] },
        { name: 'Preparing amines', given: 'watch the carbon count', fig: ccount,
          f: ['CH₃C≡N + 4[H] → CH₃CH₂NH₂ (Na + C₂H₅OH: Mendius)', 'CH₃CONH₂ + Br₂ + 4KOH → CH₃NH₂ + K₂CO₃ + 2KBr + 2H₂O (Hoffmann)', 'Gabriel: phthalimide + KOH, then R–X, then hydrolysis → R–NH₂', 'C₂H₅Br + 2NH₃ → C₂H₅NH₂ + NH₄Br (alc. NH₃, sealed tube)'],
          pts: ['Gabriel gives only pure 1° aliphatic amines, never aniline', 'Hoffmann works only on RCONH₂, not on RCONHR′', 'Ammonolysis gives a mixture of 1°, 2°, 3° amines and R₄N⁺X⁻'] },
        { name: 'Basic strength', given: 'smaller pKb, stronger base', fig: pkb,
          f: ['Gas phase: (CH₃)₃N > (CH₃)₂NH > CH₃NH₂ > NH₃', 'Water: (CH₃)₂NH > CH₃NH₂ > (CH₃)₃N > NH₃', 'Water: (C₂H₅)₂NH > (C₂H₅)₃N > C₂H₅NH₂ > NH₃', '$pK_a + pK_b = 14$ for RNH₃⁺ and RNH₂ at 298 K'],
          pts: ['In water: +I effect, solvation of the ion and crowding all act', 'Aniline (pKb 9.38) is weaker than NH₃ (4.74): its lone pair is delocalised into the ring', '–CH₃ or –OCH₃ on the ring raise basicity; –NO₂ or –Cl lower it'] },
        { name: 'Substitution in aniline', fig: brom,
          f: ['C₆H₅NH₂ + 3Br₂ → 2,4,6-Br₃C₆H₂NH₂ + 3HBr (bromine water)', 'C₆H₅NH₂ + (CH₃CO)₂O → C₆H₅NHCOCH₃ + CH₃COOH (protects –NH₂)', 'C₆H₅NH₃⁺HSO₄⁻ → p-H₂N–C₆H₄–SO₃H + H₂O (453–473 K: sulphanilic acid)'],
          pts: ['–NH₂ is strongly activating, o/p directing; –NHCOCH₃ only moderately, mainly para', 'Direct nitration gives much m-nitroaniline (from the anilinium ion) and tar', 'No Friedel–Crafts: N gives its lone pair to AlCl₃'] }
      ] },
      { name: 'Part B: Tests, diazonium salts and cyanides', panels: [
        { name: 'Telling 1°, 2° and 3° amines apart', given: 'count the H atoms on N', fig: tubes,
          f: ['C₂H₅NH₂ + HNO₂ → C₂H₅OH + N₂ + H₂O', '(C₂H₅)₂NH + HNO₂ → (C₂H₅)₂N–N=O + H₂O', '(CH₃)₃N + HNO₂ → [(CH₃)₃NH]⁺NO₂⁻', 'C₂H₅NH₂ + CHCl₃ + 3KOH → C₂H₅NC + 3KCl + 3H₂O (alc. KOH, warm)'],
          pts: ['Carbylamine (foul smell) and mustard oil (CS₂, then HgCl₂): 1° amines only', 'Hinsberg, C₆H₅SO₂Cl: the 1° product dissolves in KOH, the 2° does not, 3° does not react', 'Acylation and Schotten–Baumann (C₆H₅COCl, aq. NaOH): 1° and 2° only', '3° aromatic amine + HNO₂: a green p-nitroso compound'] },
        { name: 'Diazotisation', fig: diaz,
          f: ['C₆H₅NH₂ + NaNO₂ + 2HCl → C₆H₅N₂⁺Cl⁻ + NaCl + 2H₂O (273–278 K)'],
          pts: ['Kept ice cold: above about 278 K it gives phenol and N₂', 'The aryl ion is stabilised by resonance with the ring; alkyl ones lose N₂ at once', 'Benzylamine gives no stable salt: benzyl alcohol and N₂', 'Excess HNO₂ turns starch-iodide paper blue'] },
        { name: 'Replacing the –N₂⁺ group', given: 'N₂ is lost', fig: hub,
          f: ['C₆H₅N₂⁺Cl⁻ → C₆H₅Cl + N₂ (CuCl/HCl: Sandmeyer)', 'C₆H₅N₂⁺Cl⁻ + CuCN → C₆H₅CN + N₂ + CuCl (CuCN/KCN)', 'C₆H₅N₂⁺Cl⁻ + KI → C₆H₅I + N₂ + KCl (warm)', 'C₆H₅N₂⁺BF₄⁻ → C₆H₅F + N₂ + BF₃ (heat: Balz–Schiemann)', 'C₆H₅N₂⁺Cl⁻ + H₃PO₂ + H₂O → C₆H₆ + N₂ + H₃PO₃ + HCl', 'C₆H₅N₂⁺Cl⁻ + H₂O → C₆H₅OH + N₂ + HCl (warm)'],
          pts: ['Gattermann: Cu powder with HCl or HBr (lower yield)', 'Gomberg: with C₆H₆ and NaOH gives biphenyl'] },
        { name: 'Coupling: azo dyes', given: 'both N atoms stay', fig: azo,
          f: ['C₆H₅N₂⁺Cl⁻ + C₆H₅OH + NaOH → p-HO–C₆H₄–N=N–C₆H₅ + NaCl + H₂O', 'C₆H₅N₂⁺Cl⁻ + C₆H₅NH₂ → p-H₂N–C₆H₄–N=N–C₆H₅ + HCl (yellow)'],
          pts: ['Attack mainly para; ortho if para is taken', 'Phenol in mild alkali, aniline in weak acid, both at 273–278 K', 'β-Naphthol gives an orange-red dye: the test for a 1° aromatic amine', 'SnCl₂/HCl reduces the salt to phenylhydrazine'] },
        { name: 'Cyanides and isocyanides', fig: cn,
          f: ['C₂H₅Br + KCN → C₂H₅CN + KBr (ethanolic)', 'C₂H₅Br + AgCN → C₂H₅NC + AgBr', 'CH₃CN + 2H₂O + HCl → CH₃COOH + NH₄Cl (boil)', 'CH₃NC + 2H₂O → CH₃NH₂ + HCOOH (dilute acid only)'],
          pts: ['Reduction: R–CN gives R–CH₂NH₂ (1°); R–NC gives R–NH–CH₃ (2°)', 'Isocyanides: foul smell, more poisonous, lower bp; rearrange to cyanides at about 250 °C', 'Names count the –CN carbon: CH₃CH₂CN is propanenitrile'] }
      ] }
    ],
    boxes: [
      { kind: 'key', title: 'Know these cold', items: [
        'Diazotisation: NaNO₂ + HCl at 273–278 K',
        'Basicity in the gas phase: 3° > 2° > 1° > NH₃; in water the 2° amine is strongest',
        'Hoffmann: one carbon fewer. KCN, then reduce: one carbon more',
        'pKb: aniline 9.38, ammonia 4.74',
        'Sandmeyer uses copper(I) salts: CuCl, CuBr, CuCN' ] },
      { kind: 'trick', title: 'Memory tricks', items: [
        'Reduction: acid goes all the way, neutral stops halfway, alkali joins two rings',
        'In alkali, “A-Z-H”: azoxy, azo, hydrazo',
        'HNO₂ with 1°, 2°, 3° aliphatic amines: “gas, oil, salt”',
        '“Silver goes through N”: AgCN gives the isocyanide',
        '“Two is the winner in water”: 2° amines are the strongest bases in water' ] },
      { kind: 'tip', title: 'Exam tips', items: [
        'In every conversion write the reagent and the temperature over the arrow',
        'For “why is aniline a weaker base than ammonia”, draw the resonance structures with N⁺',
        'Identify A, B, C: count carbons at every step and name every letter',
        'Write the diazonium salt as ionic: C₆H₅N₂⁺Cl⁻' ] },
      { kind: 'mistake', title: 'Common mistakes', items: [
        'Zn/NH₄Cl gives N-phenylhydroxylamine, not aniline',
        'Bromine water on aniline gives 2,4,6-tribromoaniline, not p-bromoaniline',
        'Isocyanides hydrolyse to an amine and HCOOH, not to a carboxylic acid',
        'tert-Butylamine, (CH₃)₃C–NH₂, is a 1° amine',
        'The Sandmeyer reagent is CuCl, not CuCl₂' ] }
    ]
  };
})();
