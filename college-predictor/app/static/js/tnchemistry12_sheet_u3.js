/* Chemistry Studio (TN Class 12), Unit 3 p-Block Elements II: quick-reference sheet (drawn by renderInfo in tnchemistry12_core.js). */
(function () {
  var F = window.TC12_FIG, C = F.C;
  function n(v) { return Math.round(v * 10) / 10; }
  function T(x, y, t, o) { return F.lab(x, y, t, o); }
  // a lone pair: two orange dots at distance d from (x, y) in direction ang (degrees; 0 = right, 90 = down)
  function lp(x, y, ang, d) {
    var a = ang * Math.PI / 180, cx = x + (d || 17) * Math.cos(a), cy = y + (d || 17) * Math.sin(a), px = -Math.sin(a) * 3.2, py = Math.cos(a) * 3.2;
    return F.dot(cx + px, cy + py, C.or, 2) + F.dot(cx - px, cy - py, C.or, 2);
  }
  // a rounded box with one or two centred lines of text
  function bx(x, y, w, h, lines, o) {
    o = o || {}; var s = F.rect(x, y, w, h, { fill: o.fill || C.f1, c: o.c || C.navy, w: 1.2, r: 6 }), k = lines.length, i;
    for (i = 0; i < k; i++) s += T(x + w / 2, y + h / 2 + (i - (k - 1) / 2) * 12, lines[i], { s: o.s || 10.5, b: i === 0 ? 1 : 0, c: o.tc || C.navy });
    return s;
  }
  function down(x, y1, y2, c) { return F.arrow(x, y1, x, y2, { c: c || C.or, h: 5, w: 1.4 }); }

  // 1. NH3 and PH3: pyramidal, one lone pair, 107 and 93.5 degrees
  var hyd = (function () {
    function pyr(cx, el, sp, ang, nm) {
      var y = 46, s = '', H = [[cx - sp, 80], [cx + sp, 80], [cx + 3, 92]];
      s += F.bond(cx, y, H[0][0], H[0][1], 1, { g1: 8, g2: 6 }) + F.bond(cx, y, H[1][0], H[1][1], 1, { g1: 8, g2: 6, hash: 1 }) + F.bond(cx, y, H[2][0], H[2][1], 1, { g1: 8, g2: 6, wedge: 1 });
      s += F.atom(cx, y, el) + T(H[0][0] - 2, H[0][1] + 3, 'H', { s: 11.5, b: 1 }) + T(H[1][0] + 2, H[1][1] + 3, 'H', { s: 11.5, b: 1 }) + T(H[2][0] + 2, H[2][1] + 9, 'H', { s: 11.5, b: 1 });
      s += lp(cx, y, -90, 15);
      s += T(cx, 112, ang, { s: 11, b: 1, c: C.or }) + T(cx, 125, nm, { s: 10.5, c: C.mut });
      return s;
    }
    var s = pyr(42, 'N', 26, 'H–N–H 107°', 'NH₃') + pyr(120, 'P', 19, 'H–P–H 93.5°', 'PH₃');
    s += F.line(80, 14, 80, 102, { c: C.f2, w: 1, dash: 1 });
    return F.svg(160, 132, s, 'ammonia and phosphine: both pyramidal with one lone pair; the bond angle falls from 107 degrees in ammonia to 93.5 degrees in phosphine');
  })();

  // 2. Haber process flow
  var haber = (function () {
    var s = bx(6, 4, 112, 20, ['N₂ + 3H₂ (1 : 3)']) + down(62, 24, 37) + T(68, 30.5, '200 atm', { s: 10, a: 'start', c: C.mut });
    s += bx(6, 38, 112, 30, ['Fe catalyst', 'K₂O, Al₂O₃; 750 K']) + down(62, 68, 81);
    s += bx(6, 82, 112, 20, ['NH₃ liquefied out'], { fill: '#fff' }) + down(62, 102, 115);
    s += bx(22, 116, 80, 18, ['liquid NH₃'], { fill: C.or2, c: C.or, tc: C.or });
    s += F.path('M118 92 L136 92 L136 53', { c: C.teal, w: 1.5 }) + F.arrow(136, 53, 120, 53, { c: C.teal, h: 5, w: 1.5 });
    s += '<text x="150" y="72" fill="' + C.teal + '" font-size="10" font-weight="700" text-anchor="middle" dominant-baseline="middle" transform="rotate(-90 150 72)">recycle N₂, H₂</text>';
    return F.svg(160, 138, s, 'Haber process: nitrogen and hydrogen 1 to 3, compressed to 200 atm, passed over iron at 750 K; ammonia liquefied out and the unreacted gases recycled');
  })();

  // 3. Ostwald process: oxidation state of N climbs -3, +2, +4, +5
  var ost = (function () {
    var X = 52, Y = [12, 46, 80, 114], N = ['NH₃', 'NO', 'NO₂', 'HNO₃'], OX = ['−3', '+2', '+4', '+5'], L = ['Pt gauze, 1275 K', '+ O₂ (air)', '+ H₂O'], s = '', i;
    for (i = 0; i < 4; i++) {
      s += T(X, Y[i], N[i], { s: 12.5, b: 1, c: C.navy });
      s += F.circ(92, Y[i], 9, { fill: C.or2, c: C.or, w: 1 }) + T(92, Y[i] + 0.5, OX[i], { s: 10, b: 1, c: C.or });
      if (i < 3) s += down(X, Y[i] + 9, Y[i + 1] - 9) + T(X + 8, (Y[i] + Y[i + 1]) / 2, L[i], { s: 10, a: 'start', c: C.mut });
    }
    s += F.path('M38 97 L18 97 L18 46', { c: C.teal, w: 1.5 }) + F.arrow(18, 46, 34, 46, { c: C.teal, h: 5, w: 1.5 });
    s += T(108, 12, 'ox. state', { s: 10, a: 'start', c: C.or });
    s += T(4, 128, 'NO recycled', { s: 10, a: 'start', b: 1, c: C.teal });
    return F.svg(160, 134, s, 'Ostwald process: ammonia over platinum to nitric oxide, then nitrogen dioxide, then nitric acid; the oxidation state of nitrogen rises from minus 3 to plus 5 and the nitric oxide formed in the last step is recycled');
  })();

  // 4. white phosphorus: P4 tetrahedron
  var p4 = (function () {
    var A = [66, 18], B = [28, 90], Cc = [106, 94], D = [78, 62], s = '';
    s += F.bond(A[0], A[1], D[0], D[1], 1, { gap: 9, c: C.mut }).replace('stroke-linecap', 'stroke-dasharray="4 3" stroke-linecap') + F.bond(B[0], B[1], D[0], D[1], 1, { gap: 9, c: C.mut }).replace('stroke-linecap', 'stroke-dasharray="4 3" stroke-linecap') + F.bond(Cc[0], Cc[1], D[0], D[1], 1, { gap: 9, c: C.mut }).replace('stroke-linecap', 'stroke-dasharray="4 3" stroke-linecap');
    s += F.bond(A[0], A[1], B[0], B[1], 1, { gap: 9 }) + F.bond(A[0], A[1], Cc[0], Cc[1], 1, { gap: 9 }) + F.bond(B[0], B[1], Cc[0], Cc[1], 1, { gap: 9 });
    s += F.atom(A[0], A[1], 'P') + F.atom(B[0], B[1], 'P') + F.atom(Cc[0], Cc[1], 'P') + F.atom(D[0], D[1], 'P', { c: C.mut });
    s += F.path('M90 93 Q89 84 97 80', { c: C.or, w: 1.4 }) + T(84, 82, '60°', { s: 11, b: 1, c: C.or, a: 'end' });
    s += T(126, 30, 'white P', { s: 11, b: 1, c: C.navy }) + T(126, 44, 'P₄', { s: 11, c: C.navy });
    s += T(80, 114, 'strained: very reactive', { s: 10.5, c: C.mut }) + T(80, 127, 'red P: P₄ units in chains', { s: 10.5, c: C.mut });
    return F.svg(160, 134, s, 'white phosphorus: four phosphorus atoms at the corners of a tetrahedron with 60 degree bond angles');
  })();

  // 5. PCl5: trigonal bipyramid
  var pcl5 = (function () {
    var P = [62, 64], ax1 = [62, 14], ax2 = [62, 114], e1 = [118, 64], e2 = [30, 84], e3 = [36, 44], s = '';
    s += F.bond(P[0], P[1], e3[0], e3[1], 1, { g1: 8, g2: 8, hash: 1 }) + F.bond(P[0], P[1], e2[0], e2[1], 1, { g1: 8, g2: 8, wedge: 1 });
    s += F.bond(P[0], P[1], ax1[0], ax1[1], 1, { g1: 8, g2: 9, c: C.or }) + F.bond(P[0], P[1], ax2[0], ax2[1], 1, { g1: 8, g2: 9, c: C.or }) + F.bond(P[0], P[1], e1[0], e1[1], 1, { g1: 8, g2: 10 });
    s += F.atom(P[0], P[1], 'P') + F.atom(ax1[0], ax1[1], 'Cl', { s: 12, r: 9, c: C.or }) + F.atom(ax2[0], ax2[1], 'Cl', { s: 12, r: 9, c: C.or });
    s += F.atom(e1[0], e1[1], 'Cl', { s: 12, r: 9 }) + F.atom(e2[0], e2[1], 'Cl', { s: 12, r: 9 }) + F.atom(e3[0], e3[1], 'Cl', { s: 12, r: 9 });
    s += T(70, 36, 'axial 240 pm', { s: 10, a: 'start', c: C.or, b: 1 }) + T(86, 76, '202 pm', { s: 10, a: 'start', c: C.navy, b: 1 });
    s += T(136, 104, 'sp³d', { s: 10.5, b: 1, c: C.navy }) + T(136, 118, 'TBP', { s: 10.5, c: C.mut });
    return F.svg(160, 126, s, 'phosphorus pentachloride: trigonal bipyramidal; two longer axial bonds of 240 picometres and three equatorial bonds of 202 picometres');
  })();

  // 6. H3PO2 and H3PO3: count the P-OH groups
  var poxo = (function () {
    function acid(cx, right, bottom, nm, bas) {
      var y = 60, s = '';
      s += F.bond(cx, y, cx, 28, 2, { g1: 8, g2: 7 }) + F.bond(cx, y, cx - 22, y, 1, { g1: 8, g2: 1 }) + F.bond(cx, y, cx + 22, y, 1, { g1: 8, g2: 1 }) + F.bond(cx, y, cx, 86, 1, { g1: 8, g2: 7 });
      s += F.atom(cx, y, 'P') + F.atom(cx, 22, 'O', { s: 12 });
      s += T(cx - 22, y + 0.5, 'HO', { s: 11.5, b: 1, a: 'end', c: C.or });
      s += T(cx + 22, y + 0.5, right, { s: 11.5, b: 1, a: 'start', c: right === 'OH' ? C.or : C.navy });
      s += T(cx, 94, bottom, { s: 11.5, b: 1, c: C.navy });
      s += T(cx, 112, nm, { s: 11, b: 1, c: C.navy }) + T(cx, 125, bas, { s: 10.5, b: 1, c: C.or });
      return s;
    }
    var s = acid(40, 'H', 'H', 'H₃PO₂', 'monobasic') + acid(120, 'OH', 'H', 'H₃PO₃', 'dibasic');
    s += F.line(80, 10, 80, 100, { c: C.f2, w: 1, dash: 1 });
    return F.svg(160, 132, s, 'hypophosphorous acid has one P–OH and two P–H bonds; phosphorous acid has two P–OH and one P–H bond; only the OH hydrogens are acidic');
  })();

  // 7. ozone: two resonance forms, bent
  var o3 = (function () {
    function form(cx, left) {
      var c = [cx, 36], a = [cx - 24, 70], b = [cx + 24, 70], s = '';
      s += F.bond(c[0], c[1], a[0], a[1], left ? 2 : 1, { gap: 8 }) + F.bond(c[0], c[1], b[0], b[1], left ? 1 : 2, { gap: 8 });
      s += F.atom(c[0], c[1], 'O') + F.atom(a[0], a[1], 'O') + F.atom(b[0], b[1], 'O');
      s += T(c[0] + 10, c[1] - 8, '+', { s: 11, b: 1, c: C.or }) + (left ? T(b[0] + 1, b[1] + 13, '−', { s: 13, b: 1, c: C.or }) : T(a[0] - 1, a[1] + 13, '−', { s: 13, b: 1, c: C.or }));
      s += lp(c[0], c[1], -90, 13);
      return s;
    }
    var s = form(38, 1) + form(122, 0) + F.arrow(70, 54, 90, 54, { c: C.ink, both: 1, h: 5, w: 1.3 });
    s += T(80, 100, 'bent, about 117°', { s: 11, b: 1, c: C.navy }) + T(80, 114, 'both O–O 128 pm', { s: 10.5, c: C.mut }) + T(80, 127, 'central O: sp², 1 lone pair', { s: 10, c: C.mut });
    return F.svg(160, 136, s, 'ozone: two resonance forms of a bent molecule; both oxygen–oxygen bonds are 128 picometres');
  })();

  // 8. SO2: bent, 119.5 degrees, lone pair on S
  var so2 = (function () {
    var S = [80, 46], A = [42, 80], B = [118, 80], s = '';
    s += F.bond(S[0], S[1], A[0], A[1], 2, { gap: 9 }) + F.bond(S[0], S[1], B[0], B[1], 2, { gap: 9 });
    s += F.atom(S[0], S[1], 'S', { s: 14, r: 9 }) + F.atom(A[0], A[1], 'O') + F.atom(B[0], B[1], 'O') + lp(S[0], S[1], -90, 16);
    s += F.path('M66 59 Q80 66 94 59', { c: C.or, w: 1.3 }) + T(80, 76, '119.5°', { s: 11, b: 1, c: C.or });
    s += T(80, 104, 'S: sp², 1 lone pair', { s: 10.5, b: 1, c: C.navy }) + T(80, 119, 'both S–O 143 pm', { s: 10.5, c: C.mut });
    return F.svg(160, 126, s, 'sulphur dioxide: bent molecule, 119.5 degrees, with one lone pair on sulphur');
  })();

  // 9. contact process
  var contact = (function () {
    var X = 34, Y = [10, 40, 70, 100, 130], N = ['S or FeS₂', 'SO₂', 'SO₃', 'H₂S₂O₇', 'H₂SO₄'], L = [['burn in air'], ['V₂O₅, 720 K', '2 bar'], ['into 98% H₂SO₄'], ['+ H₂O']], s = '', i;
    for (i = 0; i < 5; i++) {
      s += T(X, Y[i], N[i], { s: 12, b: 1, c: i === 4 ? C.or : C.navy });
      if (i < 4) {
        s += down(X, Y[i] + 8, Y[i + 1] - 8);
        s += L[i].length === 1 ? T(X + 26, (Y[i] + Y[i + 1]) / 2, L[i][0], { s: 10, a: 'start', c: C.mut }) : T(X + 26, (Y[i] + Y[i + 1]) / 2 - 6, L[i][0], { s: 10, a: 'start', c: C.mut, b: 1 }) + T(X + 26, (Y[i] + Y[i + 1]) / 2 + 6, L[i][1], { s: 10, a: 'start', c: C.mut, b: 1 });
      }
    }
    s += T(X + 32, 100, 'oleum', { s: 10, a: 'start', b: 1, c: C.or });
    return F.svg(160, 138, s, 'contact process: sulphur or pyrites burnt to sulphur dioxide, oxidised over vanadium pentoxide at 720 K and 2 bar to sulphur trioxide, absorbed in 98 percent sulphuric acid as oleum, diluted to sulphuric acid');
  })();

  // 10. halogens: bond enthalpy and electron affinity, chlorine on top in both (bars to scale)
  var halo = (function () {
    var s = '', El = ['F', 'Cl', 'Br', 'I'], BE = [159, 243, 193, 151], EA = [328, 349, 325, 295], base = 96, i, h, x;
    function grp(x0, V, max, ttl) {
      var t = '';
      for (i = 0; i < 4; i++) {
        h = V[i] / max * 66; x = x0 + i * 17;
        t += F.rect(x, base - h, 13, h, { fill: i === 1 ? C.or : i === 0 ? C.f3 : C.f2, c: i === 1 ? C.or : C.navy, w: 1, r: 1.5 }) + T(x + 6.5, base + 9, El[i], { s: 10, b: 1, c: i === 1 ? C.or : C.navy });
      }
      return t + T(x0 + 31, 122, ttl, { s: 10, b: 1, c: C.mut });
    }
    s += F.line(6, base, 154, base, { c: C.mut, w: 1 });
    s += grp(10, BE, 250, 'X–X bond') + grp(88, EA, 360, 'e⁻ affinity');
    s += T(80, 10, 'Cl tops both; F is low', { s: 10.5, b: 1, c: C.navy });
    return F.svg(160, 128, s, 'bar charts of the halogen bond enthalpy and electron affinity: chlorine is highest in both, fluorine lower than expected');
  })();

  // 11. hydrogen halides: bond enthalpy falls, acid strength rises (book values)
  var hx = (function () {
    var s = '', N = ['HF', 'HCl', 'HBr', 'HI'], V = [565, 431, 366, 299], base = 92, i, h, x;
    s += F.line(6, base, 126, base, { c: C.mut, w: 1 });
    for (i = 0; i < 4; i++) {
      h = V[i] / 565 * 70; x = 12 + i * 28;
      s += F.rect(x, base - h, 20, h, { fill: i === 0 ? C.f3 : C.f2, c: C.navy, w: 1, r: 2 }) + T(x + 10, base - h - 6, String(V[i]), { s: 10, b: 1, c: C.navy }) + T(x + 10, base + 10, N[i], { s: 10.5, b: 1, c: C.navy });
    }
    s += F.arrow(16, 116, 120, 116, { c: C.or, h: 6, w: 1.6 }) + T(68, 127, 'acid strength rises', { s: 10, b: 1, c: C.or });
    s += T(144, 40, 'H–X', { s: 10, b: 1, c: C.mut }) + T(144, 53, 'kJ', { s: 10, c: C.mut }) + T(144, 65, 'mol⁻¹', { s: 10, c: C.mut });
    return F.svg(160, 132, s, 'bond enthalpy of the hydrogen halides, 565, 431, 366 and 299 kilojoules per mole: the weaker the bond, the stronger the acid');
  })();

  // 12. ClF3: T-shaped, lone pairs equatorial
  var clf3 = (function () {
    var Cl = [62, 62], s = '';
    s += F.bond(Cl[0], Cl[1], 62, 16, 1, { g1: 9, g2: 8 }) + F.bond(Cl[0], Cl[1], 62, 108, 1, { g1: 9, g2: 8 }) + F.bond(Cl[0], Cl[1], 112, 62, 1, { g1: 9, g2: 8 });
    s += F.atom(Cl[0], Cl[1], 'Cl', { s: 13, r: 10 }) + F.atom(62, 16, 'F') + F.atom(62, 108, 'F') + F.atom(112, 62, 'F');
    s += lp(Cl[0], Cl[1], 150, 21) + lp(Cl[0], Cl[1], 210, 21);
    s += T(124, 24, 'sp³d', { s: 11, b: 1, c: C.navy }) + T(124, 38, 'T-shaped', { s: 11, b: 1, c: C.or });
    s += T(80, 125, 'lone pairs: equatorial', { s: 10, c: C.mut });
    return F.svg(160, 132, s, 'chlorine trifluoride: T-shaped, with two lone pairs in equatorial positions');
  })();

  // 13. XeF2 linear and XeF4 square planar
  var xef = (function () {
    var s = '', X1 = [32, 56], X2 = [110, 60];
    s += F.bond(X1[0], X1[1], 32, 16, 1, { g1: 10, g2: 8 }) + F.bond(X1[0], X1[1], 32, 96, 1, { g1: 10, g2: 8 });
    s += F.atom(X1[0], X1[1], 'Xe', { s: 12, r: 10 }) + F.atom(32, 16, 'F') + F.atom(32, 96, 'F');
    s += lp(X1[0], X1[1], 0, 19) + lp(X1[0], X1[1], 140, 19) + lp(X1[0], X1[1], 220, 19);
    var P = [[72, 62], [148, 58], [130, 42], [90, 78]];
    s += F.poly([P[0], P[2], P[1], P[3]], { fill: C.f1, c: C.f3, w: 1, dash: 1 });
    P.forEach(function (p) { s += F.bond(X2[0], X2[1], p[0], p[1], 1, { g1: 10, g2: 7 }); });
    s += F.atom(X2[0], X2[1], 'Xe', { s: 12, r: 10 });
    P.forEach(function (p) { s += F.atom(p[0], p[1], 'F', { s: 11.5, r: 6.5 }); });
    s += lp(X2[0], X2[1], -90, 25) + lp(X2[0], X2[1], 90, 25);
    s += T(32, 112, 'XeF₂', { s: 11, b: 1, c: C.navy }) + T(32, 124, 'linear', { s: 10.5, b: 1, c: C.or }) + T(32, 136, '3 lone pairs', { s: 10, c: C.mut });
    s += T(110, 112, 'XeF₄', { s: 11, b: 1, c: C.navy }) + T(110, 124, 'square planar', { s: 10.5, b: 1, c: C.or }) + T(110, 136, '2 lone pairs', { s: 10, c: C.mut });
    return F.svg(160, 142, s, 'xenon difluoride is linear with three lone pairs round the middle; xenon tetrafluoride is square planar with lone pairs above and below the plane');
  })();

  window.TC12_SHEET = {
    id: 'u3',
    title: 'p-Block Elements II',
    sub: 'Groups 15, 16, 17 and 18 on one page: the industrial processes, the reactions you must balance, and the shapes you must draw. Lone pairs on the central atom are shown as orange dots.',
    parts: [
      { name: 'Part A: Group 15 (nitrogen and phosphorus)', panels: [
        { name: 'Group 15 trends and nitrogen', given: 'ns² np³', fig: hyd,
          f: ['Oxidation states −3, +3, +5; down the group +3 grows more stable (inert pair effect)', 'NH₃ &gt; PH₃ &gt; AsH₃ &gt; SbH₃ &gt; BiH₃ in bond angle, basicity and stability; reducing power the reverse', '2NaN₃ → 2Na + 3N₂ (heat, about 575 K): very pure N₂', 'N≡N bond enthalpy 946 kJ mol⁻¹: N₂ is inert at room temperature'],
          pts: ['Nitrogen is anomalous: small, very electronegative, no d orbitals', 'N forms pπ–pπ multiple bonds (N₂ is a gas); P forms single bonds (P₄)', 'Covalency of N is at most 4: no NCl₅, but PCl₅ exists'] },
        { name: 'Ammonia: the Haber process', fig: haber,
          f: ['N₂ + 3H₂ ⇌ 2NH₃, ΔH = −92.4 kJ', '2NH₄Cl + CaO → CaCl₂ + 2NH₃ + H₂O (laboratory, heat)', '3CuO + 2NH₃ → 3Cu + N₂ + 3H₂O', '8NH₃ + 3Cl₂ → 6NH₄Cl + N₂ (excess NH₃); NH₃ + 3Cl₂ → NCl₃ + 3HCl (excess Cl₂)'],
          pts: ['High pressure favours NH₃ (4 volumes → 2); 750 K is a compromise between yield and rate', 'NH₃: sp³, pyramidal, 107°; deep blue [Cu(NH₃)₄]²⁺ with Cu²⁺', 'Liquid NH₃ self-ionises: 2NH₃ ⇌ NH₄⁺ + NH₂⁻'] },
        { name: 'Nitric acid: Ostwald process and metals', fig: ost,
          f: ['4NH₃ + 5O₂ → 4NO + 6H₂O (Pt gauze, about 1275 K)', '2NO + O₂ → 2NO₂;  3NO₂ + H₂O → 2HNO₃ + NO', 'Cu + 4HNO₃ (conc.) → Cu(NO₃)₂ + 2NO₂ + 2H₂O', '3Cu + 8HNO₃ (dilute) → 3Cu(NO₃)₂ + 2NO + 4H₂O', '4Zn + 10HNO₃ (dilute) → 4Zn(NO₃)₂ + N₂O + 5H₂O'],
          pts: ['Laboratory: KNO₃ + H₂SO₄ → KHSO₄ + HNO₃ (gentle heat, glass retort)', 'No H₂ is given off: nitric acid oxidises it', 'Al, Fe, Co, Ni, Cr are made passive by conc. HNO₃ (oxide film)', 'Aqua regia: 3 parts conc. HCl + 1 part conc. HNO₃; dissolves Au, Pt'] },
        { name: 'Phosphorus and phosphine', fig: p4,
          f: ['P₄ + 3NaOH + 3H₂O → 3NaH₂PO₂ + PH₃ (boil, inert gas)', 'Ca₃P₂ + 6H₂O → 3Ca(OH)₂ + 2PH₃', 'PH₄I + NaOH → NaI + PH₃ + H₂O (pure phosphine)', '3AgNO₃ + PH₃ → Ag₃P + 3HNO₃'],
          pts: ['White P glows, catches fire in air, is poisonous: stored under water', 'Red P (heat white P without air) is safe: used in matches; black P is the most stable', 'Holmes signal: CaC₂ and Ca₃P₂ in water; PH₃ (with P₂H₄) lights the C₂H₂', 'PH₃: pyramidal, 93.5°, rotten-fish smell, very weak base'] },
        { name: 'Phosphorus trichloride and pentachloride', fig: pcl5,
          f: ['P₄ + 6Cl₂ → 4PCl₃;  PCl₃ + Cl₂ → PCl₅', 'PCl₃ + 3H₂O → H₃PO₃ + 3HCl', 'PCl₅ + H₂O → POCl₃ + 2HCl;  PCl₅ + 4H₂O → H₃PO₄ + 5HCl', 'PCl₅ ⇌ PCl₃ + Cl₂ (heat)', 'CH₃COOH + PCl₅ → CH₃COCl + POCl₃ + HCl'],
          pts: ['PCl₃: sp³, pyramidal (one lone pair)', 'Axial bonds are longer: each has three bond pairs at 90°', 'Solid PCl₅ is ionic: [PCl₄]⁺[PCl₆]⁻'] },
        { name: 'Oxides and oxoacids of phosphorus', fig: poxo,
          f: ['P₄O₆ + 6H₂O → 4H₃PO₃;  P₄O₁₀ + 6H₂O → 4H₃PO₄', '2H₃PO₄ → H₄P₂O₇ + H₂O (heat)', '4H₃PO₃ → 3H₃PO₄ + PH₃ (heat: disproportionation)', 'P: H₃PO₂ +1, H₃PO₃ +3, H₄P₂O₆ +4, H₃PO₄ +5, H₄P₂O₇ +5'],
          pts: ['Basicity = number of P–OH: H₃PO₂ 1, H₃PO₃ 2, H₃PO₄ 3, H₄P₂O₆ and H₄P₂O₇ 4', 'P–H bonds make H₃PO₂ and H₃PO₃ reducing agents', 'H₄P₂O₆ has a P–P bond; H₄P₂O₇ a P–O–P bridge'] }
      ] },
      { name: 'Part B: Groups 16, 17 and 18', panels: [
        { name: 'Oxygen and ozone', given: 'ns² np⁴', fig: o3,
          f: ['2KClO₃ → 2KCl + 3O₂ (heat, MnO₂ catalyst)', '3O₂ ⇌ 2O₃ (silent electric discharge; endothermic)', 'O₃ + 2KI + H₂O → 2KOH + I₂ + O₂', 'PbS + 4O₃ → PbSO₄ + 4O₂'],
          pts: ['Ozone oxidises by giving up one O atom: O₃ → O₂ + [O]', 'O₂ is paramagnetic (two unpaired electrons)', 'H₂O is a liquid, H₂S a gas: hydrogen bonding'] },
        { name: 'Sulphur and sulphur dioxide', fig: so2,
          f: ['Rhombic ⇌ monoclinic sulphur at 96 °C (369 K); both are S₈ rings', 'Cu + 2H₂SO₄ → CuSO₄ + SO₂ + 2H₂O (laboratory, heat)', '2KMnO₄ + 5SO₂ + 2H₂O → K₂SO₄ + 2MnSO₄ + 2H₂SO₄', 'K₂Cr₂O₇ + 3SO₂ + H₂SO₄ → K₂SO₄ + Cr₂(SO₄)₃ + H₂O (orange → green)', '2H₂S + SO₂ → 3S + 2H₂O (SO₂ as oxidant)'],
          pts: ['Moist SO₂ bleaches by reduction: temporary, the colour returns in air', 'Plastic sulphur: molten sulphur poured into cold water'] },
        { name: 'Sulphuric acid: the contact process', fig: contact,
          f: ['2SO₂ + O₂ ⇌ 2SO₃, ΔH = −196.6 kJ (V₂O₅, 720 K, 2 bar)', 'SO₃ + H₂SO₄ → H₂S₂O₇;  H₂S₂O₇ + H₂O → 2H₂SO₄', 'C₁₂H₂₂O₁₁ → 12C + 11H₂O (conc. acid chars sugar)', 'C + 2H₂SO₄ → CO₂ + 2SO₂ + 2H₂O (hot conc. acid)'],
          pts: ['Dust and arsenic compounds poison the catalyst: purify SO₂ first', 'SO₃ is not absorbed in water: it forms an acid mist', 'Test for SO₄²⁻: white BaSO₄ with BaCl₂, insoluble in HCl'] },
        { name: 'Halogens and chlorine', given: 'ns² np⁵', fig: halo,
          f: ['MnO₂ + 4HCl → MnCl₂ + Cl₂ + 2H₂O (heat)', '4HCl + O₂ → 2Cl₂ + 2H₂O (Deacon: copper chloride, about 400 °C)', 'Cl₂ + 2NaOH (cold, dilute) → NaCl + NaOCl + H₂O', '3Cl₂ + 6NaOH (hot, conc.) → 5NaCl + NaClO₃ + 3H₂O', 'Ca(OH)₂ + Cl₂ → CaOCl₂ + H₂O (bleaching powder)'],
          pts: ['Electron affinity Cl &gt; F &gt; Br &gt; I; bond enthalpy Cl₂ &gt; Br₂ &gt; F₂ &gt; I₂', 'Oxidising power F₂ &gt; Cl₂ &gt; Br₂ &gt; I₂: each displaces those below it', 'Moist Cl₂ bleaches by oxidation (HOCl → HCl + [O]): permanent'] },
        { name: 'Hydrogen halides and halogen oxoacids', fig: hx,
          f: ['NaCl + H₂SO₄ → NaHSO₄ + HCl (420 K);  NaHSO₄ + NaCl → Na₂SO₄ + HCl (823 K)', 'SiO₂ + 4HF → SiF₄ + 2H₂O (HF etches glass)', 'HF &lt; HCl &lt; HBr &lt; HI in acid strength and reducing power', 'HOCl (+1) &lt; HClO₂ (+3) &lt; HClO₃ (+5) &lt; HClO₄ (+7) in acid strength'],
          pts: ['HF has the highest boiling point: hydrogen bonding', 'Oxidising power of the Cl oxoacids runs the other way: HOCl is the strongest', 'Fluorine forms only HOF: it shows no positive oxidation state'] },
        { name: 'Interhalogen compounds', given: 'AXₙ: A is the larger halogen', fig: clf3,
          f: ['AX: sp³, linear (ClF, ICl)', 'AX₃: sp³d, T-shaped (ClF₃, BrF₃)', 'AX₅: sp³d², square pyramidal (BrF₅, IF₅)', 'AX₇: sp³d³, pentagonal bipyramidal (IF₇)', 'BrF₅ + 3H₂O → HBrO₃ + 5HF;  U + 3ClF₃ → UF₆ + 3ClF'],
          pts: ['More reactive than the halogens (except F₂): the A–X bond is weaker', 'Hydrolysis: the smaller halogen gives HX, the larger gives the oxoacid'] },
        { name: 'Noble gases and xenon compounds', given: 'ns² np⁶', fig: xef,
          f: ['Xe + F₂ → XeF₂;  Xe + 2F₂ → XeF₄;  Xe + 3F₂ → XeF₆ (Ni, 400 °C)', 'XeF₆ + 3H₂O → XeO₃ + 6HF', 'XeF₆: sp³d³, distorted octahedral (1 lone pair)', 'XeO₃: sp³, pyramidal; XeOF₄: sp³d², square pyramidal'],
          pts: ['Bartlett, 1962: IE of O₂ (1175) ≈ IE of Xe (1170 kJ mol⁻¹), so Xe⁺[PtF₆]⁻', 'Uses: He diving and balloons, Ne signs, Ar bulbs, Kr airport lights, Rn radiotherapy'] }
      ] }
    ],
    boxes: [
      { kind: 'key', title: 'Know these cold', items: ['Haber: Fe, 750 K, 200 atm. Contact: V₂O₅, 720 K, 2 bar. Ostwald: Pt gauze, about 1275 K', 'Basicity: H₃PO₂ 1, H₃PO₃ 2, H₃PO₄ 3, H₄P₂O₇ 4', 'Angles: NH₃ 107°, PH₃ 93.5°, O₃ about 117°, SO₂ 119.5°', 'Highest electron affinity: Cl. Highest electronegativity: F', 'XeF₂, XeF₄, XeF₆ carry 3, 2 and 1 lone pairs'] },
      { kind: 'trick', title: 'Tricks and shortcuts', items: ['“Three stays three, five stays five”: PCl₃ → H₃PO₃, PCl₅ → H₃PO₄', '“Count OH, not H” for the basicity of the phosphorus acids', 'Lone pairs on A = (valence electrons − bonds) ÷ 2: ClF₃ (7 − 3) ÷ 2 = 2', '“Cold gives OCl⁻, hot gives ClO₃⁻” when Cl₂ meets NaOH', '“SO₂ borrows colour, Cl₂ burns it”: temporary against permanent bleaching'] },
      { kind: 'tip', title: 'Exam tips', items: ['Processes (Haber, Ostwald, contact, chlorine) earn 3 to 5 marks: numbered steps, one balanced equation each, conditions on the arrow', 'Use ⇌ for the Haber, contact and ozone reactions and give ΔH', 'For a shape: draw it, mark the lone pairs, write the hybridisation beside it', '“Give reason” answers start with size, electronegativity, bond enthalpy or d orbitals'] },
      { kind: 'mistake', title: 'Common mistakes', items: ['K₂O and Al₂O₃ called the catalyst: iron is the catalyst, they are promoters', 'H₃PO₃ called tribasic: it is dibasic', 'ClF₃ drawn trigonal planar or XeF₄ tetrahedral: they are T-shaped and square planar', 'SO₃ absorbed directly in water: it goes into 98% H₂SO₄ as oleum', 'Copper with conc. HNO₃ giving NO or H₂: it gives NO₂'] }
    ]
  };
})();
