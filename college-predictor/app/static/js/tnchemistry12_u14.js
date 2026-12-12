/* Chemistry Studio (TN Class 12), Unit 14: Biomolecules (Volume 2). Data for tnchemistry12_core.js.
   Section numbers follow the Tamil Nadu Class 12 Chemistry textbook, Volume 2, Unit 14 (14.1 Carbohydrates to 14.6 Hormones). */
(function () {
  'use strict';
  var SUP = { '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹', '-': '⁻' };
  function fm(x, d) { var p = Math.pow(10, d == null ? 2 : d), v = Math.round(x * p) / p; if (v === 0) v = 0; return String(v).replace('-', '−'); }
  function sup(n) { return String(n).split('').map(function (c) { return SUP[c] || c; }).join(''); }
  function sgn(x, d) { var s = fm(Math.abs(x), d); return (x < 0 ? '−' : '+') + s; }

  /* drawing helpers (brand palette) */
  var INK = '#071A44', NAVY = '#0E3A8A', OR = '#FF6B0A', MUT = '#5A6278', GRN = '#1F8B5C', RED = '#C23A3A', HAIR = '#E8DFC8', PAPER = '#FFFDF7';
  var F = 'font-family="Plus Jakarta Sans, sans-serif"';
  function frame(w, h) { return '<svg viewBox="0 0 ' + w + ' ' + h + '" xmlns="http://www.w3.org/2000/svg" ' + F + ' font-size="12"><rect x="1" y="1" width="' + (w - 2) + '" height="' + (h - 2) + '" rx="12" fill="' + PAPER + '" stroke="' + HAIR + '"/>'; }
  function ln(x1, y1, x2, y2, c, w, dash) { return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + (c || INK) + '" stroke-width="' + (w || 1.8) + '" stroke-linecap="round"' + (dash ? ' stroke-dasharray="' + dash + '"' : '') + '/>'; }
  function tx(x, y, s, o) { o = o || {}; return '<text x="' + x + '" y="' + y + '"' + (o.mid ? ' text-anchor="middle"' : '') + (o.end ? ' text-anchor="end"' : '') + (o.b ? ' font-weight="700"' : '') + ' fill="' + (o.c || INK) + '"' + (o.fs ? ' font-size="' + o.fs + '"' : '') + '>' + s + '</text>'; }
  function arr(x1, y1, x2, y2, c, w) {
    var a = Math.atan2(y2 - y1, x2 - x1), h = 8, p1 = (x2 - h * Math.cos(a - 0.45)).toFixed(1) + ',' + (y2 - h * Math.sin(a - 0.45)).toFixed(1), p2 = (x2 - h * Math.cos(a + 0.45)).toFixed(1) + ',' + (y2 - h * Math.sin(a + 0.45)).toFixed(1);
    return ln(x1, y1, x2, y2, c, w) + '<polygon points="' + x2 + ',' + y2 + ' ' + p1 + ' ' + p2 + '" fill="' + (c || INK) + '"/>';
  }
  function eqm(x1, x2, y, c) { /* equilibrium half-arrows ⇌ drawn as two arrows */ return arr(x1, y - 4, x2, y - 4, c || INK, 1.6) + arr(x2, y + 4, x1, y + 4, c || INK, 1.6); }
  function box(x, y, w, h, c, fill) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="8" fill="' + (fill || '#fff') + '" stroke="' + (c || HAIR) + '" stroke-width="1.4"/>'; }
  function poly(pts, c, w, fill) { return '<polygon points="' + pts.map(function (p) { return p[0] + ',' + p[1]; }).join(' ') + '" fill="' + (fill || 'none') + '" stroke="' + (c || INK) + '" stroke-width="' + (w || 1.8) + '" stroke-linejoin="round"/>'; }
  function oat(x, y, c) { /* a ring or bridging oxygen: a paper-coloured disc so bond lines stop short of the letter */ return '<circle cx="' + x + '" cy="' + y + '" r="7" fill="' + PAPER + '"/>' + tx(x, y + 4.5, 'O', { mid: 1, b: 1, c: c || RED, fs: 13 }); }

  /* Haworth pyranose ring. Vertices: C5 back-left, O back-right, C1 right, C2 front-right, C3 front-left, C4 left.
     subs: { c1: 'up'|'down', c4: 'up'|'down' } positions of the OH groups that change between sugars; C2 OH is down, C3 OH is up,
     C5 carries CH₂OH up (D-sugars). H atoms on ring carbons are left out to keep the drawing readable. */
  function pyr(ox, oy, o) {
    o = o || {};
    var P = { c5: [ox + 35, oy], O: [ox + 105, oy], c1: [ox + 140, oy + 22], c2: [ox + 105, oy + 44], c3: [ox + 35, oy + 44], c4: [ox, oy + 22] }, s = '', L = 20;
    s += ln(P.c5[0], P.c5[1], P.O[0] - 8, P.O[1]) + ln(P.O[0] + 6, P.O[1] + 4, P.c1[0], P.c1[1]) + ln(P.c1[0], P.c1[1], P.c2[0], P.c2[1], INK, 2.4) + ln(P.c2[0], P.c2[1], P.c3[0], P.c3[1], INK, 4) + ln(P.c3[0], P.c3[1], P.c4[0], P.c4[1], INK, 2.4) + ln(P.c4[0], P.c4[1], P.c5[0], P.c5[1]);
    s += oat(P.O[0], P.O[1]);
    if (o.num) { s += tx(P.c1[0] - 12, P.c1[1] + 4, '1', { c: MUT, fs: 10 }) + tx(P.c2[0] - 4, P.c2[1] - 6, '2', { c: MUT, fs: 10 }) + tx(P.c3[0] + 1, P.c3[1] - 6, '3', { c: MUT, fs: 10 }) + tx(P.c4[0] + 9, P.c4[1] + 4, '4', { c: MUT, fs: 10 }) + tx(P.c5[0] + 2, P.c5[1] + 13, '5', { c: MUT, fs: 10 }); }
    /* C5: CH₂OH up */
    s += ln(P.c5[0], P.c5[1], P.c5[0], P.c5[1] - L) + tx(P.c5[0], P.c5[1] - L - 4, o.c6 || 'CH₂OH', { mid: 1 });
    /* C2: OH down */
    if (o.c2 !== false) s += ln(P.c2[0], P.c2[1], P.c2[0], P.c2[1] + L) + tx(P.c2[0], P.c2[1] + L + 13, 'OH', { mid: 1 });
    /* C3: OH up (drawn short so the label stays clear of the ring edges) */
    s += ln(P.c3[0], P.c3[1], P.c3[0], P.c3[1] - 16) + tx(P.c3[0], P.c3[1] - 20, 'OH', { mid: 1, fs: 11 });
    /* C4 */
    if (o.c4 !== 'link') {
      if (o.c4 === 'up') s += ln(P.c4[0], P.c4[1], P.c4[0], P.c4[1] - L) + tx(P.c4[0], P.c4[1] - L - 4, 'HO', { mid: 1 });
      else s += ln(P.c4[0], P.c4[1], P.c4[0], P.c4[1] + L) + tx(P.c4[0], P.c4[1] + L + 13, 'HO', { mid: 1 });
    }
    /* C1 */
    if (o.c1 === 'up') s += ln(P.c1[0], P.c1[1], P.c1[0], P.c1[1] - L) + tx(P.c1[0], P.c1[1] - L - 4, 'OH', { mid: 1, c: o.c1c || INK, b: !!o.c1c });
    else if (o.c1 === 'down') s += ln(P.c1[0], P.c1[1], P.c1[0], P.c1[1] + L) + tx(P.c1[0], P.c1[1] + L + 13, 'OH', { mid: 1, c: o.c1c || INK, b: !!o.c1c });
    return { s: s, P: P };
  }

  /* Haworth furanose ring in the usual view (O at the back): O back, C2 right, C3 front-right, C4 front-left, C5 left.
     Drawn for β-D-fructofuranose: C2 has OH up and CH₂OH (C1) down; C3 OH up; C4 OH down; C5 CH₂OH (C6) up. */
  function fur(ox, oy, o) {
    o = o || {};
    var P = { O: [ox + 62, oy], c2: [ox + 128, oy + 24], c3: [ox + 100, oy + 56], c4: [ox + 28, oy + 56], c5: [ox, oy + 24] }, s = '', L = 20;
    s += ln(P.c5[0], P.c5[1], P.O[0] - 7, P.O[1] + 3) + ln(P.O[0] + 7, P.O[1] + 3, P.c2[0], P.c2[1]) + ln(P.c2[0], P.c2[1], P.c3[0], P.c3[1], INK, 2.4) + ln(P.c3[0], P.c3[1], P.c4[0], P.c4[1], INK, 4) + ln(P.c4[0], P.c4[1], P.c5[0], P.c5[1], INK, 2.4);
    s += oat(P.O[0], P.O[1]);
    if (o.num) s += tx(P.c2[0] - 14, P.c2[1] + 4, '2', { c: MUT, fs: 10 }) + tx(P.c3[0] + 5, P.c3[1] + 13, '3', { c: MUT, fs: 10 }) + tx(P.c4[0] - 12, P.c4[1] + 13, '4', { c: MUT, fs: 10 }) + tx(P.c5[0] + 9, P.c5[1] + 4, '5', { c: MUT, fs: 10 });
    s += ln(P.c5[0], P.c5[1], P.c5[0], P.c5[1] - L) + tx(P.c5[0], P.c5[1] - L - 4, 'HOH₂C', { mid: 1 });
    s += ln(P.c2[0], P.c2[1], P.c2[0], P.c2[1] - L) + tx(P.c2[0], P.c2[1] - L - 4, 'OH', { mid: 1, c: o.c2c || INK, b: !!o.c2c });
    s += ln(P.c2[0], P.c2[1], P.c2[0], P.c2[1] + L) + tx(P.c2[0] - 10, P.c2[1] + L + 13, 'CH₂OH');
    s += ln(P.c3[0], P.c3[1], P.c3[0], P.c3[1] - 16) + tx(P.c3[0], P.c3[1] - 20, 'OH', { mid: 1, fs: 11 });
    s += ln(P.c4[0], P.c4[1], P.c4[0], P.c4[1] + L) + tx(P.c4[0], P.c4[1] + L + 13, 'OH', { mid: 1 });
    return { s: s, P: P };
  }

  /* Fischer projection: rows of [left, right] groups on a vertical chain; top and bottom are written as text */
  function fischer(cx, top, rows, bottom, o) {
    o = o || {};
    var s = '', y = top, dy = o.dy || 34, w = o.w || 30;
    s += tx(cx, y, rows.head, { mid: 1, b: 1, c: o.headc || INK });
    var yy = y + 6;
    rows.list.forEach(function (r, i) {
      var cy = y + dy * (i + 1);
      s += ln(cx, yy, cx, cy) + ln(cx - w, cy, cx + w, cy);
      s += tx(cx - w - 4, cy + 4, r[0], { end: 1, c: r[2] || INK, b: !!r[2] }) + tx(cx + w + 4, cy + 4, r[1], { c: r[3] || INK, b: !!r[3] });
      if (o.num) s += tx(cx + 5, cy - 5, String(i + (o.num)), { c: MUT, fs: 10 });
      yy = cy;
    });
    var by = y + dy * (rows.list.length + 1);
    s += ln(cx, yy, cx, by - 13) + tx(cx, by, bottom, { mid: 1, b: 1 });
    return s;
  }

  /* 1. Classification of carbohydrates */
  var FIG_CLASS = (function () {
    var s = frame(640, 270);
    s += box(250, 16, 140, 32, NAVY, '#EEF3FF') + tx(320, 37, 'Carbohydrates', { mid: 1, b: 1, c: NAVY, fs: 13 });
    s += tx(320, 64, 'classified by what they give on hydrolysis', { mid: 1, c: MUT, fs: 11 });
    s += ln(320, 70, 320, 80, MUT, 1.4) + ln(110, 80, 530, 80, MUT, 1.4) + ln(110, 80, 110, 92, MUT, 1.4) + ln(320, 80, 320, 92, MUT, 1.4) + ln(530, 80, 530, 92, MUT, 1.4);
    s += box(30, 92, 160, 46, OR, '#FFF1E6') + tx(110, 112, 'Monosaccharides', { mid: 1, b: 1, c: OR }) + tx(110, 128, 'cannot be hydrolysed', { mid: 1, fs: 11 });
    s += box(240, 92, 160, 46, OR, '#FFF1E6') + tx(320, 112, 'Oligosaccharides', { mid: 1, b: 1, c: OR }) + tx(320, 128, 'give 2 to 10 units', { mid: 1, fs: 11 });
    s += box(450, 92, 160, 46, OR, '#FFF1E6') + tx(530, 112, 'Polysaccharides', { mid: 1, b: 1, c: OR }) + tx(530, 128, 'give many units', { mid: 1, fs: 11 });
    s += tx(110, 160, 'by C=O group:', { mid: 1, b: 1, c: NAVY, fs: 11 }) + tx(110, 176, 'aldoses (glucose)', { mid: 1, fs: 11 }) + tx(110, 191, 'ketoses (fructose)', { mid: 1, fs: 11 });
    s += tx(110, 211, 'by number of C:', { mid: 1, b: 1, c: NAVY, fs: 11 }) + tx(110, 227, 'trioses to hexoses', { mid: 1, fs: 11 }) + tx(110, 242, 'e.g. aldohexose, ketohexose', { mid: 1, fs: 11 });
    s += tx(320, 160, 'disaccharides:', { mid: 1, b: 1, c: NAVY, fs: 11 }) + tx(320, 176, 'sucrose, maltose, lactose', { mid: 1, fs: 11 }) + tx(320, 196, 'C₁₂H₂₂O₁₁ + H₂O → 2C₆H₁₂O₆', { mid: 1, fs: 11 });
    s += tx(320, 216, 'sweet, crystalline, water', { mid: 1, c: MUT, fs: 11 }) + tx(320, 231, 'soluble: called sugars', { mid: 1, c: MUT, fs: 11 });
    s += tx(530, 160, 'homopolysaccharides:', { mid: 1, b: 1, c: NAVY, fs: 11 }) + tx(530, 176, 'starch, cellulose, glycogen', { mid: 1, fs: 11 }) + tx(530, 196, 'heteropolysaccharides:', { mid: 1, b: 1, c: NAVY, fs: 11 }) + tx(530, 212, 'more than one kind of unit', { mid: 1, fs: 11 });
    s += tx(530, 231, 'not sweet: called non-sugars', { mid: 1, c: MUT, fs: 11 });
    s += tx(320, 262, 'Hydrolysis: polysaccharide → oligosaccharide → monosaccharide', { mid: 1, c: MUT, fs: 11 });
    return s + '</svg>';
  })();

  /* 2. D- and L-glyceraldehyde */
  var FIG_GLY = (function () {
    var s = frame(420, 200);
    s += fischer(110, 44, { head: 'CHO', list: [['H', 'OH', null, GRN]] }, 'CH₂OH');
    s += fischer(300, 44, { head: 'CHO', list: [['HO', 'H', GRN, null]] }, 'CH₂OH');
    s += tx(110, 150, 'D(+)-glyceraldehyde', { mid: 1, b: 1, c: NAVY }) + tx(110, 166, 'OH on the right', { mid: 1, c: MUT, fs: 11 });
    s += tx(300, 150, 'L(−)-glyceraldehyde', { mid: 1, b: 1, c: NAVY }) + tx(300, 166, 'OH on the left', { mid: 1, c: MUT, fs: 11 });
    s += tx(210, 190, 'D or L is decided by the OH on the chiral C farthest from C=O', { mid: 1, c: MUT, fs: 11 });
    return s + '</svg>';
  })();

  /* 3. D-glucose, open chain (Fischer) with what each test proves */
  var FIG_GLU = (function () {
    var s = frame(640, 300);
    s += fischer(130, 36, { head: 'CHO', list: [['H', 'OH'], ['HO', 'H'], ['H', 'OH'], ['H', 'OH']] }, 'CH₂OH', { num: 2 });
    s += tx(152, 32, '1', { c: MUT, fs: 10 }) + tx(158, 210, '6', { c: MUT, fs: 10 });
    s += tx(130, 236, 'D(+)-glucose', { mid: 1, b: 1, c: NAVY }) + tx(130, 252, 'C₆H₁₂O₆, an aldohexose', { mid: 1, c: MUT, fs: 11 }) + tx(130, 268, '4 chiral C: 2⁴ = 16 isomers', { mid: 1, c: MUT, fs: 11 });
    var notes = [
      ['HI, red P, heat → n-hexane', 'six C in a straight chain'],
      ['NH₂OH → oxime; HCN → cyanohydrin', 'a carbonyl (C=O) group'],
      ['Br₂ water → gluconic acid (C₆)', 'C=O is an aldehyde, −CHO'],
      ['conc. HNO₃ → glucaric (saccharic) acid', 'a 1° alcohol, −CH₂OH, at C6'],
      ['(CH₃CO)₂O → pentaacetate', 'five −OH groups'],
      ['no easy dehydration', 'each OH on a different carbon']
    ];
    notes.forEach(function (n, i) { var y = 40 + i * 40; s += box(260, y - 16, 360, 34, HAIR, '#fff') + tx(272, y, n[0], { b: 1, c: NAVY, fs: 12 }) + tx(272, y + 14, 'proves: ' + n[1], { c: GRN, fs: 11 }); });
    s += tx(440, 286, 'Configuration from Fischer: OH right, left, right, right (D)', { mid: 1, c: MUT, fs: 11 });
    return s + '</svg>';
  })();

  /* 4. Ring formation and mutarotation: α-D-glucopyranose ⇌ open chain ⇌ β-D-glucopyranose */
  var FIG_RING = (function () {
    var s = frame(700, 290);
    var a = pyr(30, 92, { c1: 'down', c1c: OR, num: 1 }), b = pyr(520, 92, { c1: 'up', c1c: OR, num: 1 });
    s += a.s + b.s;
    s += tx(100, 206, 'α-D-(+)-glucopyranose', { mid: 1, b: 1, c: NAVY }) + tx(100, 222, '[α]D = +112°', { mid: 1, c: OR, fs: 12 }) + tx(100, 238, 'C1−OH down (trans to CH₂OH)', { mid: 1, c: MUT, fs: 11 });
    s += tx(590, 206, 'β-D-(+)-glucopyranose', { mid: 1, b: 1, c: NAVY }) + tx(590, 222, '[α]D = +18.7°', { mid: 1, c: OR, fs: 12 }) + tx(590, 238, 'C1−OH up (cis to CH₂OH)', { mid: 1, c: MUT, fs: 11 });
    /* open chain in the middle */
    s += fischer(350, 40, { head: 'CHO', list: [['H', 'OH'], ['HO', 'H'], ['H', 'OH'], ['H', 'OH', null, OR]] }, 'CH₂OH', { dy: 28, w: 24 });
    s += tx(350, 196, 'open chain', { mid: 1, b: 1, c: NAVY }) + tx(350, 212, '(a trace, under 1%)', { mid: 1, c: MUT, fs: 11 });
    s += eqm(188, 300, 120, NAVY) + eqm(400, 508, 120, NAVY);
    s += tx(244, 104, 'ring closes', { mid: 1, c: MUT, fs: 11 }) + tx(454, 104, 'ring closes', { mid: 1, c: MUT, fs: 11 });
    s += tx(350, 254, 'C5−OH adds to C1=O: a cyclic hemiacetal. C1 becomes a new chiral centre (the anomeric carbon).', { mid: 1, fs: 11 });
    s += tx(350, 274, 'In water each form changes until [α]D is steady at +52.5° (about +53°): mutarotation. H atoms on ring C omitted.', { mid: 1, c: MUT, fs: 11 });
    return s + '</svg>';
  })();

  /* 5. Fructose: Fischer and β-D-fructofuranose */
  var FIG_FRU = (function () {
    var s = frame(560, 260);
    s += fischer(110, 40, { head: 'CH₂OH', list: [['', '', null, null], ['HO', 'H'], ['H', 'OH'], ['H', 'OH']] }, 'CH₂OH', { num: 2 });
    /* replace the C2 cross with C=O: draw a white patch and the carbonyl */
    s += '<rect x="70" y="58" width="80" height="24" fill="' + PAPER + '"/>' + ln(110, 46, 110, 66) + tx(110, 79, 'C=O', { mid: 1, b: 1, c: OR }) + tx(134, 79, '2', { c: MUT, fs: 10 }) + ln(110, 84, 110, 108);
    s += tx(110, 232, 'D(−)-fructose', { mid: 1, b: 1, c: NAVY }) + tx(110, 248, 'ketohexose, C=O at C2', { mid: 1, c: MUT, fs: 11 });
    var f = fur(326, 90, { num: 1, c2c: OR });
    s += f.s;
    s += tx(390, 220, 'β-D-fructofuranose', { mid: 1, b: 1, c: NAVY }) + tx(390, 236, 'five-membered ring: C5−OH adds to C2=O', { mid: 1, c: MUT, fs: 11 });
    s += arr(190, 130, 290, 130, NAVY, 1.8) + tx(240, 120, 'ring closes', { mid: 1, c: MUT, fs: 11 });
    return s + '</svg>';
  })();

  /* 6. Sucrose: α-D-glucopyranose C1 linked to β-D-fructofuranose C2. The fructose ring is turned about the vertical axis
     (ring O now in front), which keeps up as up: C2 has the bridge O up and CH₂OH down, C3 OH up, C4 OH down, C5 CH₂OH up. */
  var FIG_SUC = (function () {
    var s = frame(560, 300), gx = 40, gy = 74;
    var g = pyr(gx, gy, { c1: false, num: 1 });
    s += g.s;
    var c1 = g.P.c1, bo = [c1[0] + 16, c1[1] + 34], fx = c1[0] + 34, fy = bo[1] + 22;
    var Q = { c2: [fx, fy + 20], c3: [fx + 28, fy], c4: [fx + 85, fy], c5: [fx + 120, fy + 20], O: [fx + 60, fy + 46] };
    s += ln(c1[0], c1[1], bo[0] - 4, bo[1] - 6, OR, 2) + ln(bo[0] + 4, bo[1] + 6, Q.c2[0], Q.c2[1], OR, 2) + oat(bo[0], bo[1], OR);
    s += ln(Q.c3[0], Q.c3[1], Q.c4[0], Q.c4[1]) + ln(Q.c4[0], Q.c4[1], Q.c5[0], Q.c5[1], INK, 2.4) + ln(Q.c5[0], Q.c5[1], Q.O[0] + 7, Q.O[1] - 3, INK, 4) + ln(Q.O[0] - 7, Q.O[1] - 3, Q.c2[0], Q.c2[1], INK, 4) + ln(Q.c2[0], Q.c2[1], Q.c3[0], Q.c3[1], INK, 2.4) + oat(Q.O[0], Q.O[1]);
    s += tx(Q.c2[0] + 10, Q.c2[1] + 4, '2', { c: MUT, fs: 10 }) + tx(Q.c3[0] + 3, Q.c3[1] + 13, '3', { c: MUT, fs: 10 }) + tx(Q.c4[0] - 9, Q.c4[1] + 13, '4', { c: MUT, fs: 10 }) + tx(Q.c5[0] - 16, Q.c5[1] - 3, '5', { c: MUT, fs: 10 });
    s += ln(Q.c2[0], Q.c2[1], Q.c2[0], Q.c2[1] + 22) + tx(Q.c2[0], Q.c2[1] + 35, 'CH₂OH', { mid: 1 });
    s += ln(Q.c3[0], Q.c3[1], Q.c3[0], Q.c3[1] - 18) + tx(Q.c3[0], Q.c3[1] - 22, 'OH', { mid: 1 });
    s += ln(Q.c4[0], Q.c4[1], Q.c4[0], Q.c4[1] + 14) + tx(Q.c4[0], Q.c4[1] + 26, 'OH', { mid: 1, fs: 11 });
    s += ln(Q.c5[0], Q.c5[1], Q.c5[0], Q.c5[1] - 22) + tx(Q.c5[0], Q.c5[1] - 26, 'CH₂OH', { mid: 1 });
    s += tx(110, 26, 'α-D-glucopyranose unit', { mid: 1, b: 1, c: NAVY });
    s += tx(fx + 60, fy + 92, 'β-D-fructofuranose unit', { mid: 1, b: 1, c: NAVY });
    s += tx(bo[0] + 40, bo[1] - 26, 'α(1→2) glycosidic link', { c: OR, b: 1, fs: 11 });
    s += tx(280, 272, 'Both anomeric carbons (glucose C1 and fructose C2) are used in the link,', { mid: 1, c: MUT, fs: 11 }) + tx(280, 288, 'so no free hemiacetal is left: sucrose is a non-reducing sugar. H atoms on ring C omitted.', { mid: 1, c: MUT, fs: 11 });
    return s + '</svg>';
  })();

  /* 7. Maltose: two α-D-glucopyranose units, α(1→4) */
  var FIG_MAL = (function () {
    var s = frame(420, 220), g1 = pyr(18, 70, { c1: false }), g2 = pyr(242, 70, { c1: 'down', c4: 'link', c1c: GRN });
    s += g1.s + g2.s;
    var a = g1.P.c1, b = g2.P.c4, mo = [(a[0] + b[0]) / 2, a[1] + 34];
    s += ln(a[0], a[1], mo[0] - 6, mo[1] - 5, OR, 2) + ln(mo[0] + 6, mo[1] - 5, b[0], b[1], OR, 2) + oat(mo[0], mo[1], OR);
    s += tx(mo[0], mo[1] + 24, 'α(1→4)', { mid: 1, b: 1, c: OR, fs: 11 });
    s += tx(210, 20, 'Maltose (malt sugar)', { mid: 1, b: 1, c: NAVY }) + tx(210, 206, 'C1 of the right unit is a free hemiacetal (green): reducing sugar', { mid: 1, c: MUT, fs: 11 });
    return s + '</svg>';
  })();

  /* 8. Lactose: β-D-galactopyranose C1 to glucose C4, β(1→4) */
  var FIG_LAC = (function () {
    var s = frame(420, 220), g1 = pyr(18, 80, { c1: false, c4: 'up' }), g2 = pyr(242, 80, { c1: 'up', c4: 'link', c1c: GRN });
    s += g1.s + g2.s;
    var a = g1.P.c1, b = g2.P.c4, top = [a[0] + 14, a[1] - 26], bot = [b[0] - 14, b[1] + 26];
    s += ln(a[0], a[1], top[0] - 4, top[1] + 6, OR, 2) + oat(top[0], top[1], OR) + ln(top[0] + 5, top[1] + 6, bot[0], bot[1], OR, 2) + ln(bot[0], bot[1], b[0], b[1], OR, 2);
    s += tx(top[0] + 10, top[1] - 8, 'β(1→4)', { b: 1, c: OR, fs: 11 });
    s += tx(100, 26, 'β-D-galactose unit', { mid: 1, b: 1, c: NAVY, fs: 11 }) + tx(312, 26, 'D-glucose unit', { mid: 1, b: 1, c: NAVY, fs: 11 });
    s += tx(210, 210, 'Lactose (milk sugar): glucose C1 is free (green), so it is reducing', { mid: 1, c: MUT, fs: 11 });
    return s + '</svg>';
  })();

  /* 9. Polysaccharides as chains of glucose units */
  var FIG_POLY = (function () {
    var s = frame(660, 316);
    function hex(x, y, c) { return poly([[x - 12, y - 8], [x, y - 14], [x + 12, y - 8], [x + 12, y + 6], [x, y + 12], [x - 12, y + 6]], c, 1.6, '#fff'); }
    function chain(x0, y, n, c, link) { var t = ''; for (var i = 0; i < n; i++) { var x = x0 + i * 42; t += hex(x, y, c); if (i < n - 1) t += ln(x + 12, y, x + 30, y, c, 1.6); } return t; }
    s += tx(20, 34, 'Amylose (about 20% of starch): unbranched, α(1→4), soluble in water, blue with iodine', { b: 1, c: NAVY, fs: 12 });
    s += chain(40, 62, 13, NAVY);
    s += tx(20, 104, 'Amylopectin (about 80%): α(1→4) chains with α(1→6) branches every 24 to 30 units, purple with iodine', { b: 1, c: NAVY, fs: 12 });
    s += chain(40, 160, 13, NAVY) + chain(250, 128, 6, OR);
    s += ln(208, 154, 238, 132, OR, 1.6) + tx(200, 192, '↑ α(1→6) branch point', { c: OR, fs: 11, b: 1 });
    s += tx(20, 216, 'Cellulose: unbranched β(1→4) chains, held side by side by H-bonds; humans cannot digest it', { b: 1, c: GRN, fs: 12 });
    s += chain(40, 244, 13, GRN);
    s += tx(20, 288, 'Glycogen (animal starch, in liver and muscle) is like amylopectin but more branched: a branch every 8 to 14 units.', { c: MUT, fs: 11 });
    s += tx(20, 304, 'Each hexagon is one glucose unit (C₆H₁₀O₅); the formula of the chain is written (C₆H₁₀O₅)ₙ.', { c: MUT, fs: 11 });
    return s + '</svg>';
  })();

  /* 10. Amino acid in acid, at the isoelectric point and in alkali */
  var FIG_ZW = (function () {
    var s = frame(660, 220);
    function aa(cx, y, left, right, c) {
      var t = tx(cx, y - 30, 'R', { mid: 1, b: 1 }) + ln(cx, y - 26, cx, y - 12);
      t += tx(cx - 8, y + 4, left + '−', { end: 1, b: 1, c: c[0] }) + tx(cx, y + 4, 'C', { mid: 1, b: 1 }) + tx(cx + 8, y + 4, '−' + right, { b: 1, c: c[1] });
      t += ln(cx, y + 9, cx, y + 22) + tx(cx, y + 36, 'H', { mid: 1, b: 1 });
      return t;
    }
    s += aa(110, 92, 'H₃N⁺', 'COOH', [NAVY, INK]) + aa(330, 92, 'H₃N⁺', 'COO⁻', [NAVY, RED]) + aa(550, 92, 'H₂N', 'COO⁻', [INK, RED]);
    s += tx(110, 154, 'cation', { mid: 1, b: 1, c: NAVY }) + tx(110, 170, 'low pH (acid)', { mid: 1, c: MUT, fs: 11 }) + tx(110, 186, 'moves to the cathode', { mid: 1, c: MUT, fs: 11 });
    s += tx(330, 154, 'zwitterion (dipolar ion)', { mid: 1, b: 1, c: OR }) + tx(330, 170, 'at the isoelectric point', { mid: 1, c: MUT, fs: 11 }) + tx(330, 186, 'net charge zero: no migration', { mid: 1, c: MUT, fs: 11 });
    s += tx(550, 154, 'anion', { mid: 1, b: 1, c: RED }) + tx(550, 170, 'high pH (alkali)', { mid: 1, c: MUT, fs: 11 }) + tx(550, 186, 'moves to the anode', { mid: 1, c: MUT, fs: 11 });
    s += eqm(188, 252, 92, NAVY) + eqm(408, 472, 92, NAVY);
    s += tx(220, 76, '+ OH⁻', { mid: 1, fs: 11 }) + tx(220, 116, '+ H⁺', { mid: 1, fs: 11 }) + tx(440, 76, '+ OH⁻', { mid: 1, fs: 11 }) + tx(440, 116, '+ H⁺', { mid: 1, fs: 11 });
    s += tx(330, 210, 'An amino acid accepts H⁺ at −COO⁻ and gives H⁺ from −NH₃⁺: it is amphoteric.', { mid: 1, c: MUT, fs: 11 });
    return s + '</svg>';
  })();

  /* 11. Peptide bond: glycine + alanine → glycylalanine (Gly-Ala) + water */
  var FIG_PEP = (function () {
    var s = frame(720, 250), y = 74;
    function g(x, t, c) { return tx(x, y, t, { mid: 1, b: 1, fs: 14, c: c || INK }); }
    function bd(x1, x2, c) { return ln(x1, y - 5, x2, y - 5, c || INK, 1.8); }
    function co(x) { return ln(x - 2, y - 17, x - 2, y - 33) + ln(x + 2, y - 17, x + 2, y - 33) + tx(x, y - 37, 'O', { mid: 1, b: 1, fs: 13, c: RED }); }
    function me(x) { return ln(x, y + 4, x, y + 18) + tx(x, y + 33, 'CH₃', { mid: 1, b: 1, fs: 12 }); }
    /* glycine */
    s += tx(20, 24, 'Glycine', { b: 1, c: NAVY }) + g(36, 'H₂N') + bd(54, 66) + g(84, 'CH₂') + bd(102, 114) + g(122, 'C') + co(122) + bd(130, 142) + g(158, 'OH', RED);
    s += '<rect x="143" y="56" width="31" height="24" rx="5" fill="none" stroke="' + RED + '" stroke-dasharray="4 3"/>';
    s += tx(196, y, '+', { mid: 1, b: 1, fs: 16 });
    /* alanine */
    s += tx(214, 24, 'Alanine', { b: 1, c: NAVY }) + g(222, 'H', RED) + '<rect x="213" y="56" width="18" height="24" rx="5" fill="none" stroke="' + RED + '" stroke-dasharray="4 3"/>' + bd(232, 242) + g(256, 'NH') + bd(271, 283) + g(298, 'CH') + me(298) + bd(313, 325) + g(350, 'COOH');
    s += tx(190, 134, 'lost as H₂O', { mid: 1, c: RED, fs: 11 }) + ln(160, 84, 182, 120, RED, 1, '3 3') + ln(222, 84, 198, 120, RED, 1, '3 3');
    s += arr(384, 68, 432, 68, NAVY, 2) + tx(408, 58, '− H₂O', { mid: 1, c: NAVY, fs: 11 });
    /* glycylalanine */
    s += tx(448, 18, 'Glycylalanine (Gly-Ala)', { b: 1, c: NAVY }) + g(464, 'H₂N') + bd(482, 494) + g(512, 'CH₂') + bd(530, 542) + g(550, 'C') + co(550) + bd(558, 570) + g(585, 'NH') + bd(600, 612) + g(627, 'CH') + me(627) + bd(642, 654) + g(679, 'COOH');
    s += '<rect x="539" y="25" width="64" height="57" rx="8" fill="rgba(255,107,10,.10)" stroke="' + OR + '" stroke-width="1.6"/>';
    s += tx(571, 138, 'peptide bond', { mid: 1, b: 1, c: OR }) + tx(571, 154, '−CO−NH− (an amide link)', { mid: 1, c: OR, fs: 11 });
    s += tx(448, 186, 'N-terminal end (free −NH₂) on the left,', { c: MUT, fs: 11 }) + tx(448, 201, 'C-terminal end (free −COOH) on the right.', { c: MUT, fs: 11 });
    s += tx(20, 172, 'The −COOH of one amino acid and the −NH₂', { c: MUT, fs: 11 }) + tx(20, 187, 'of the next lose a molecule of water.', { c: MUT, fs: 11 });
    s += tx(360, 226, 'Joining them the other way round gives a different dipeptide, alanylglycine (Ala-Gly).', { mid: 1, fs: 11 });
    s += tx(360, 242, 'Two amino acids give a dipeptide, three a tripeptide, many a polypeptide.', { mid: 1, c: MUT, fs: 11 });
    return s + '</svg>';
  })();

  /* 12. Four levels of protein structure */
  var FIG_PROT = (function () {
    var s = frame(700, 250), cols = ['#FF6B0A', '#0E3A8A', '#1F8B5C', '#C23A3A', '#5A6278'];
    /* primary: beads */
    s += tx(85, 30, 'Primary', { mid: 1, b: 1, c: NAVY, fs: 13 });
    for (var i = 0; i < 7; i++) { var y = 52 + i * 20; s += (i ? ln(85, y - 12, 85, y - 8, MUT, 1.4) : '') + '<circle cx="85" cy="' + y + '" r="8" fill="' + cols[i % 5] + '"/>'; }
    s += tx(85, 210, 'sequence of amino', { mid: 1, fs: 11 }) + tx(85, 224, 'acids (peptide bonds)', { mid: 1, fs: 11 });
    /* secondary: helix */
    s += tx(255, 30, 'Secondary', { mid: 1, b: 1, c: NAVY, fs: 13 });
    var p = []; for (var t = 0; t <= 6 * Math.PI; t += 0.2) p.push((255 + 26 * Math.sin(t)).toFixed(1) + ',' + (48 + t * 7.5).toFixed(1));
    s += '<polyline points="' + p.join(' ') + '" fill="none" stroke="' + NAVY + '" stroke-width="3"/>';
    [80, 128, 175].forEach(function (yy) { s += ln(233, yy - 6, 233, yy + 14, OR, 1.4, '3 3'); });
    s += tx(255, 210, 'α-helix or β-sheet,', { mid: 1, fs: 11 }) + tx(255, 224, 'held by C=O···H−N H-bonds', { mid: 1, fs: 11 });
    /* tertiary: folded chain */
    s += tx(440, 30, 'Tertiary', { mid: 1, b: 1, c: NAVY, fs: 13 });
    s += '<path d="M400 70 C 470 40, 500 90, 450 110 S 380 140, 430 165 S 500 170, 480 135 S 420 95, 470 75" fill="none" stroke="' + GRN + '" stroke-width="3"/>';
    s += ln(452, 110, 478, 134, OR, 1.6, '3 3') + tx(486, 124, 'S−S', { c: OR, fs: 11, b: 1 });
    s += tx(440, 210, 'whole chain folded in 3D', { mid: 1, fs: 11 }) + tx(440, 224, '(S−S, ionic, H-bonds, hydrophobic)', { mid: 1, fs: 11 });
    /* quaternary: four subunits */
    s += tx(615, 30, 'Quaternary', { mid: 1, b: 1, c: NAVY, fs: 13 });
    [[595, 90, RED], [637, 90, NAVY], [595, 135, NAVY], [637, 135, RED]].forEach(function (b) { s += '<ellipse cx="' + b[0] + '" cy="' + b[1] + '" rx="22" ry="21" fill="' + b[2] + '" fill-opacity="0.75"/>'; });
    s += tx(615, 210, 'several chains (subunits)', { mid: 1, fs: 11 }) + tx(615, 224, 'e.g. haemoglobin: 4', { mid: 1, fs: 11 });
    s += tx(350, 244, 'Denaturation destroys secondary, tertiary and quaternary structure; the primary structure stays.', { mid: 1, c: MUT, fs: 11 });
    return s + '</svg>';
  })();

  /* 13. Enzyme action: E + S ⇌ ES → E + P (lock and key) */
  var FIG_LOCK = (function () {
    var s = frame(680, 230);
    function enz(x, y) { return '<path d="M' + x + ' ' + (y + 40) + ' L' + x + ' ' + (y - 20) + ' L' + (x + 40) + ' ' + (y - 20) + ' L' + (x + 40) + ' ' + y + ' L' + (x + 70) + ' ' + y + ' L' + (x + 70) + ' ' + (y - 20) + ' L' + (x + 110) + ' ' + (y - 20) + ' L' + (x + 110) + ' ' + (y + 40) + ' Z" fill="#EEF3FF" stroke="' + NAVY + '" stroke-width="2"/>'; }
    s += '<rect x="20" y="74" width="30" height="34" rx="4" fill="' + OR + '"/>' + tx(35, 60, 'S', { mid: 1, b: 1, c: OR }) + tx(35, 132, 'substrate', { mid: 1, c: OR, fs: 11 });
    s += tx(68, 98, '+', { mid: 1, b: 1, fs: 16 });
    s += enz(86, 110) + tx(141, 138, 'enzyme (E)', { mid: 1, b: 1, c: NAVY }) + tx(141, 172, 'active site: the notch', { mid: 1, c: MUT, fs: 11 });
    s += eqm(210, 262, 92, INK);
    s += enz(278, 110) + '<rect x="318" y="70" width="30" height="40" rx="4" fill="' + OR + '"/>' + tx(333, 138, 'ES complex', { mid: 1, b: 1, c: NAVY }) + tx(333, 172, 'S fits the site like', { mid: 1, c: MUT, fs: 11 }) + tx(333, 186, 'a key in a lock', { mid: 1, c: MUT, fs: 11 });
    s += arr(402, 92, 454, 92, INK, 1.8) + tx(428, 82, 'reacts', { mid: 1, c: MUT, fs: 11 });
    s += enz(470, 110) + tx(525, 138, 'E (unchanged)', { mid: 1, b: 1, c: NAVY }) + tx(525, 172, 'free to act again', { mid: 1, c: MUT, fs: 11 });
    s += tx(600, 98, '+', { mid: 1, b: 1, fs: 16 });
    s += '<rect x="616" y="76" width="16" height="30" rx="4" fill="' + GRN + '"/><rect x="640" y="76" width="16" height="30" rx="4" fill="' + GRN + '"/>' + tx(636, 60, 'P', { mid: 1, b: 1, c: GRN }) + tx(636, 132, 'products', { mid: 1, c: GRN, fs: 11 });
    s += tx(340, 216, 'E + S ⇌ [ES] → E + P. Only a substrate of the right shape fits, so each enzyme is specific.', { mid: 1, fs: 11 });
    return s + '</svg>';
  })();

  /* 14. A triglyceride (fat): glycerol esterified with three fatty acids */
  var FIG_TRI = (function () {
    var s = frame(600, 220);
    s += tx(30, 30, 'Glycerol + 3 fatty acids → triglyceride + 3H₂O', { b: 1, c: NAVY, fs: 13 });
    var ys = [70, 120, 170], ls = ['CH₂', 'CH', 'CH₂'];
    ys.forEach(function (y, i) {
      s += tx(90, y + 5, ls[i], { end: 1, b: 1, fs: 14 }) + ln(94, y, 112, y) + tx(116, y + 5, 'O', { b: 1, c: RED, fs: 14 }) + ln(130, y, 148, y);
      s += tx(152, y + 5, 'C', { b: 1, fs: 14 }) + ln(157, y - 8, 157, y - 20) + ln(161, y - 8, 161, y - 20) + tx(159, y - 23, 'O', { mid: 1, b: 1, c: RED, fs: 12 });
      s += ln(166, y, 186, y) + tx(190, y + 5, ['R₁', 'R₂', 'R₃'][i], { b: 1, c: OR, fs: 14 });
      if (i < 2) s += ln(80, y + 9, 80, ys[i + 1] - 13);
    });
    s += '<rect x="108" y="52" width="72" height="134" rx="8" fill="none" stroke="' + OR + '" stroke-dasharray="5 4"/>' + tx(144, 204, 'ester groups', { mid: 1, c: OR, fs: 11 });
    s += tx(260, 70, 'R = long hydrocarbon chain of a fatty acid,', { fs: 12 }) + tx(260, 88, 'e.g. C₁₇H₃₅ (stearic acid), C₁₅H₃₁ (palmitic acid)', { c: MUT, fs: 11 });
    s += tx(260, 118, 'Fats: solid at room temperature (mostly saturated R)', { fs: 12 }) + tx(260, 136, 'Oils: liquid (more unsaturated R, C=C)', { fs: 12 });
    s += tx(260, 166, 'Waxes: esters of fatty acids with long-chain', { fs: 12 }) + tx(260, 184, 'monohydric alcohols (e.g. bees wax)', { fs: 12 });
    return s + '</svg>';
  })();

  /* 15. Nucleoside and nucleotide */
  var FIG_NUC = (function () {
    var s = frame(640, 262), ox = 250, oy = 120;
    var P = { O: [ox + 50, oy - 8], c1: [ox + 100, oy + 14], c2: [ox + 82, oy + 52], c3: [ox + 18, oy + 52], c4: [ox, oy + 14] };
    s += '<rect x="14" y="14" width="612" height="220" rx="12" fill="none" stroke="' + OR + '" stroke-dasharray="6 4"/>' + tx(26, 36, 'nucleotide = phosphate + sugar + base', { b: 1, c: OR, fs: 12 });
    s += '<rect x="214" y="50" width="400" height="176" rx="12" fill="none" stroke="' + NAVY + '" stroke-dasharray="6 4"/>' + tx(604, 70, 'nucleoside = sugar + base', { end: 1, b: 1, c: NAVY, fs: 12 });
    s += ln(P.c4[0], P.c4[1], P.O[0] - 7, P.O[1] + 3) + ln(P.O[0] + 7, P.O[1] + 3, P.c1[0], P.c1[1]) + ln(P.c1[0], P.c1[1], P.c2[0], P.c2[1], INK, 2.4) + ln(P.c2[0], P.c2[1], P.c3[0], P.c3[1], INK, 4) + ln(P.c3[0], P.c3[1], P.c4[0], P.c4[1], INK, 2.4) + oat(P.O[0], P.O[1]);
    s += tx(P.c1[0] - 16, P.c1[1] + 4, '1′', { c: MUT, fs: 10 }) + tx(P.c2[0] + 6, P.c2[1] - 4, '2′', { c: MUT, fs: 10 }) + tx(P.c3[0] - 16, P.c3[1] - 4, '3′', { c: MUT, fs: 10 }) + tx(P.c4[0] + 8, P.c4[1] + 4, '4′', { c: MUT, fs: 10 });
    /* base on C1′ */
    s += ln(P.c1[0], P.c1[1], P.c1[0] + 40, P.c1[1] - 20, GRN, 2) + box(P.c1[0] + 40, P.c1[1] - 54, 130, 44, GRN, '#E8F5EE') + tx(P.c1[0] + 105, P.c1[1] - 36, 'Base', { mid: 1, b: 1, c: GRN }) + tx(P.c1[0] + 105, P.c1[1] - 20, 'A, G, C, T or U', { mid: 1, c: GRN, fs: 11 });
    /* C2′ and C3′ */
    s += ln(P.c2[0], P.c2[1], P.c2[0], P.c2[1] + 20) + tx(P.c2[0] - 8, P.c2[1] + 34, 'OH in RNA, H in DNA', { fs: 11 });
    s += ln(P.c3[0], P.c3[1], P.c3[0], P.c3[1] + 20) + tx(P.c3[0] + 8, P.c3[1] + 34, '3′−OH', { end: 1, fs: 11 });
    /* C5′ and the phosphate */
    var y5 = P.c4[1] - 30;
    s += ln(P.c4[0], P.c4[1], P.c4[0], y5 + 4) + tx(P.c4[0], y5, 'CH₂', { mid: 1, b: 1 }) + tx(P.c4[0] + 14, y5 - 8, '5′', { c: MUT, fs: 10 });
    s += ln(P.c4[0] - 16, y5 - 4, P.c4[0] - 42, y5 - 4) + tx(P.c4[0] - 50, y5, 'O', { mid: 1, b: 1, c: RED }) + ln(P.c4[0] - 58, y5 - 4, P.c4[0] - 78, y5 - 4);
    s += '<circle cx="' + (P.c4[0] - 100) + '" cy="' + (y5 - 4) + '" r="22" fill="#FFF1E6" stroke="' + OR + '" stroke-width="2"/>' + tx(P.c4[0] - 100, y5 + 1, 'P', { mid: 1, b: 1, c: OR, fs: 14 }) + tx(P.c4[0] - 100, y5 + 36, 'phosphate', { mid: 1, c: OR, fs: 11 });
    s += tx(P.c4[0] - 100, y5 + 54, 'phosphoester', { mid: 1, c: MUT, fs: 10 }) + tx(P.c4[0] - 100, y5 + 66, 'link at 5′−OH', { mid: 1, c: MUT, fs: 10 });
    s += tx(320, 252, 'pentose (β-furanose): D-ribose in RNA, 2′-deoxy-D-ribose in DNA. Base joined at C1′.', { mid: 1, c: MUT, fs: 11 });
    return s + '</svg>';
  })();

  /* 16. DNA: antiparallel strands and complementary base pairs */
  var FIG_DNA = (function () {
    var s = frame(560, 300), pairs = [['A', 'T', 2], ['G', 'C', 3], ['T', 'A', 2], ['C', 'G', 3], ['A', 'T', 2]];
    s += tx(110, 30, '5′', { mid: 1, b: 1, c: NAVY }) + tx(330, 30, '3′', { mid: 1, b: 1, c: NAVY }) + tx(110, 288, '3′', { mid: 1, b: 1, c: NAVY }) + tx(330, 288, '5′', { mid: 1, b: 1, c: NAVY });
    s += arr(80, 50, 80, 264, NAVY, 1.4) + arr(360, 264, 360, 50, NAVY, 1.4);
    s += ln(110, 40, 110, 272, NAVY, 5) + ln(330, 40, 330, 272, NAVY, 5);
    pairs.forEach(function (p, i) {
      var y = 66 + i * 46, c1 = (p[0] === 'A' || p[0] === 'G') ? OR : GRN, c2 = (p[1] === 'A' || p[1] === 'G') ? OR : GRN;
      s += ln(110, y, 150, y, MUT, 2) + box(150, y - 13, 44, 26, c1, '#fff') + tx(172, y + 5, p[0], { mid: 1, b: 1, c: c1, fs: 14 });
      s += ln(290, y, 330, y, MUT, 2) + box(246, y - 13, 44, 26, c2, '#fff') + tx(268, y + 5, p[1], { mid: 1, b: 1, c: c2, fs: 14 });
      for (var k = 0; k < p[2]; k++) { var yy = y - (p[2] - 1) * 4 + k * 8; s += ln(196, yy, 244, yy, RED, 1.4, '4 3'); }
    });
    s += tx(390, 66, 'A and T: 2 H-bonds', { b: 1, c: RED }) + tx(390, 86, 'G and C: 3 H-bonds', { b: 1, c: RED });
    s += tx(390, 120, 'Purines (orange): A, G', { c: OR, fs: 12 }) + tx(390, 138, 'Pyrimidines (green): C, T', { c: GRN, fs: 12 }) + tx(390, 156, '(U replaces T in RNA)', { c: MUT, fs: 11 });
    s += tx(390, 186, 'Sugar-phosphate backbone', { fs: 12 }) + tx(390, 202, 'outside, bases inside', { fs: 12 });
    s += tx(390, 232, 'Right-handed double helix:', { fs: 12 }) + tx(390, 248, '3.4 Å between base pairs,', { c: MUT, fs: 11 }) + tx(390, 263, 'about 10.5 pairs per turn', { c: MUT, fs: 11 });
    return s + '</svg>';
  })();

  /* 17. How hormones reach their target cells */
  var FIG_HORM = (function () {
    var s = frame(640, 210);
    function cell(x, y, c, l) { return '<circle cx="' + x + '" cy="' + y + '" r="20" fill="' + c + '" fill-opacity="0.18" stroke="' + c + '" stroke-width="2"/>' + (l ? tx(x, y + 4, l, { mid: 1, b: 1, c: c, fs: 11 }) : ''); }
    s += tx(110, 30, 'Endocrine', { mid: 1, b: 1, c: NAVY, fs: 13 }) + cell(50, 90, OR, 'gland') + '<path d="M72 90 C 110 60, 140 120, 168 90" fill="none" stroke="' + RED + '" stroke-width="2.4"/>' + tx(120, 70, 'blood', { mid: 1, c: RED, fs: 11 }) + cell(190, 90, NAVY, 'target');
    s += tx(110, 140, 'acts on distant cells', { mid: 1, fs: 11 }) + tx(110, 156, 'e.g. insulin, epinephrine', { mid: 1, c: MUT, fs: 11 });
    s += tx(330, 30, 'Paracrine', { mid: 1, b: 1, c: NAVY, fs: 13 }) + cell(300, 90, OR, '') + arr(322, 90, 338, 90, OR, 1.8) + cell(362, 90, NAVY, '');
    s += tx(330, 140, 'acts on nearby cells', { mid: 1, fs: 11 }) + tx(330, 156, 'e.g. interleukin-1 (IL-1)', { mid: 1, c: MUT, fs: 11 });
    s += tx(530, 30, 'Autocrine', { mid: 1, b: 1, c: NAVY, fs: 13 }) + cell(530, 90, OR, '') + '<path d="M548 80 C 590 50, 600 120, 550 102" fill="none" stroke="' + OR + '" stroke-width="2"/>' + '<polygon points="550,102 560,97 558,108" fill="' + OR + '"/>';
    s += tx(530, 140, 'acts on the cell that made it', { mid: 1, fs: 11 }) + tx(530, 156, 'e.g. interleukin-2 (IL-2)', { mid: 1, c: MUT, fs: 11 });
    s += tx(320, 194, 'A hormone is made in one tissue and causes a response in another: an intercellular signalling molecule.', { mid: 1, c: MUT, fs: 11 });
    return s + '</svg>';
  })();

  window.TC12 = {
    id: 'u14', name: 'Class 12 Chemistry (TN)',
    lead: 'Biomolecules is the chemistry of living things: carbohydrates, proteins, enzymes, lipids, vitamins, nucleic acids and hormones. It is a descriptive unit with very little calculation, so marks come from exact facts, neat structures and clear comparisons. Learn glucose thoroughly first (preparation, the evidence for its open-chain structure, the pyranose ring, anomers and mutarotation), because it is the most asked part. Then learn the disaccharides by their linkages, the polysaccharides by their branching, the four levels of protein structure, the vitamin table, and DNA versus RNA. Draw every structure here at least twice on paper.',
    path: [
      ['Classification and configuration', 'Learn mono-, oligo- and polysaccharides with examples, aldoses and ketoses, and how D and L are fixed from glyceraldehyde. Sort the sugars in the reducing sugar lab.'],
      ['Glucose and fructose', 'Write the two preparations of glucose, then each reaction of glucose with the fact it proves (HI, NH₂OH, HCN, Br₂ water, HNO₃, acetic anhydride, Tollens and Fehling). Draw the Fischer projection and the α and β pyranose rings, and explain mutarotation. Then fructose and its furanose ring.'],
      ['Disaccharides and polysaccharides', 'Learn sucrose (α1→β2, non-reducing, invert sugar), maltose (α1→4) and lactose (β1→4), then starch (amylose and amylopectin), cellulose and glycogen. Do the specific rotation and mutarotation problems in the calculator.'],
      ['Proteins and enzymes', 'Amino acids and the zwitterion, essential amino acids (PVT TIM HALL), the peptide bond with glycine and alanine, fibrous and globular proteins, the four levels of structure (order lab), denaturation, and enzyme action E + S ⇌ ES → E + P.'],
      ['Lipids, vitamins, nucleic acids and hormones', 'Learn the lipid classes, the vitamin table with sources and deficiency diseases (vitamin lab), nucleoside versus nucleotide, the double helix with A=T and G≡C pairing, the three RNAs, and the three ways hormones act.'],
      ['Practise and revise', 'Answer every practice question on paper, especially the 3-mark and 5-mark ones, balance the equations in the balancing lab, then go through the memory cards.']
    ],
    cold: [
      ['Evidence for the open chain of glucose', 'HI → n-hexane (straight chain of 6 C); NH₂OH and HCN (C=O present); Br₂ water → gluconic acid (−CHO); HNO₃ → glucaric acid (−CH₂OH at the other end); acetic anhydride → pentaacetate (five −OH).'],
      ['Anomers and mutarotation', 'α-D-glucopyranose (+112°) and β-D-glucopyranose (+18.7°) differ only at C1. In water either changes to an equilibrium mixture with [α]D about +52.5°: mutarotation.'],
      ['Disaccharide links', 'Sucrose: α-glucose C1 to β-fructose C2 (non-reducing). Maltose: α(1→4) glucose units (reducing). Lactose: β-galactose C1 to glucose C4 (reducing).'],
      ['Polysaccharides', 'Starch = about 20% amylose (α1→4, unbranched) + 80% amylopectin (α1→6 branch every 24 to 30 units). Cellulose: β(1→4), unbranched. Glycogen: branch every 8 to 14 units.'],
      ['Proteins', 'Amino acids exist as zwitterions H₃N⁺−CHR−COO⁻; joined by peptide bonds −CO−NH−. Structure: primary (sequence), secondary (α-helix, β-sheet by H-bonds), tertiary (3D fold), quaternary (subunits).'],
      ['DNA and vitamins', 'DNA: deoxyribose, bases A, G, C, T; double helix, A=T (2 H-bonds), G≡C (3). RNA: ribose, U for T, single strand; mRNA, tRNA, rRNA. Vitamins A, D, E, K are fat soluble; B and C are water soluble.']
    ],
    topics: [
      {
        id: 'carbclass', icon: '🍬', name: 'Carbohydrates: configuration and classification', sec: '14.1, 14.1.1 and 14.1.2',
        idea: '<p><b>Carbohydrates</b> are optically active polyhydroxy aldehydes or polyhydroxy ketones, or compounds that give these on hydrolysis. Many have the general formula $C_x(H_2O)_y$, which gave them the old name “hydrates of carbon”, but the formula is not a definition: rhamnose, C₆H₁₂O₅, is a carbohydrate that does not fit it, and formaldehyde, HCHO, fits it but is not a carbohydrate. Plants make carbohydrates by photosynthesis; we eat them as our main source of energy.</p><p><b>Configuration (14.1.1).</b> Almost all carbohydrates contain chiral carbons, so they are optically active. A molecule with n different chiral carbons has $2^n$ optical isomers. Sugars are given the <b>D or L</b> label by comparing them with <b>glyceraldehyde</b>: in the Fischer projection, if the −OH on the chiral carbon farthest from the carbonyl group (the one next to the bottom −CH₂OH) is on the <b>right</b>, the sugar is <b>D</b>; on the left, it is <b>L</b>. The signs (+) and (−) are separate: they say whether the sugar turns plane-polarised light to the right (dextrorotatory) or left (laevorotatory), which is found only by experiment. So D-glucose is (+) but D-fructose is (−).</p><p><b>Classification (14.1.2)</b>, by what they give on hydrolysis:</p><ul><li><b>Monosaccharides</b>: cannot be hydrolysed into simpler sugars. About 20 occur in nature. They are named by the carbonyl group (<b>aldoses</b> have −CHO, <b>ketoses</b> have C=O) and by the number of carbons (triose, tetrose, pentose, hexose). Glucose is an aldohexose; fructose is a ketohexose; ribose is an aldopentose.</li><li><b>Oligosaccharides</b>: give 2 to 10 monosaccharide units. The common ones are <b>disaccharides</b> (sucrose, maltose, lactose), general formula $C_n(H_2O)_{n-1}$, for example C₁₂H₂₂O₁₁.</li><li><b>Polysaccharides</b>: give a large number of units: starch, cellulose, glycogen. They are not sweet and are called <b>non-sugars</b>; mono- and disaccharides are sweet, crystalline and water soluble and are called <b>sugars</b>.</li></ul><p>Sugars are also grouped as <b>reducing</b> (they reduce Tollens’ reagent and Fehling’s solution because they have a free aldehyde or keto group, or a free hemiacetal carbon) and <b>non-reducing</b> (sucrose). All monosaccharides are reducing sugars.</p>',
        fig: FIG_CLASS, cap: 'Carbohydrates are classified by the number of units they give on hydrolysis; monosaccharides are further named as aldoses or ketoses and by their number of carbons.',
        figs: [{ svg: FIG_GLY, cap: 'Glyceraldehyde is the reference for D and L. A sugar is D when the −OH on its lowest chiral carbon points to the right in the Fischer projection.' }],
        f: [
          ['Carbohydrate', 'An optically active polyhydroxy aldehyde or ketone, or a compound that gives one on hydrolysis'],
          ['Monosaccharide', 'Cannot be hydrolysed further: glucose, fructose, galactose, ribose'],
          ['Disaccharide', 'Gives two monosaccharide units: sucrose, maltose, lactose; $C_n(H_2O)_{n-1}$'],
          ['Polysaccharide', 'Gives many units: starch, cellulose, glycogen; non-sugars'],
          ['Aldose and ketose', 'Aldose: −CHO group (glucose). Ketose: C=O within the chain (fructose)'],
          ['Number of optical isomers', '$2^n$ for n different chiral carbons; an aldohexose has 4, so 16 isomers'],
          ['D and L', 'Position of −OH on the chiral C farthest from C=O, compared with glyceraldehyde; not the direction of rotation'],
          ['Reducing sugar', 'Reduces Tollens’ reagent and Fehling’s solution: has a free −CHO, C=O or hemiacetal carbon']
        ],
        ex: [
          ['Classify the following as monosaccharide, disaccharide or polysaccharide: starch, fructose, sucrose, lactose, maltose.', 'Monosaccharide: <b>fructose</b>. Disaccharides: <b>sucrose, lactose, maltose</b> (each gives two units on hydrolysis). Polysaccharide: <b>starch</b> (gives many glucose units).'],
          ['How many optical isomers are possible for (a) an aldohexose, (b) a ketohexose, (c) an aldopentose, all in the open-chain form?', '(a) An aldohexose CHO−(CHOH)₄−CH₂OH has 4 chiral carbons (C2 to C5): $2^4 = 16$.<br>(b) A ketohexose CH₂OH−CO−(CHOH)₃−CH₂OH has 3 chiral carbons (C3 to C5): $2^3 = 8$.<br>(c) An aldopentose CHO−(CHOH)₃−CH₂OH has 3 chiral carbons: $2^3 = 8$.'],
          ['Why are carbohydrates generally optically active?', 'They contain one or more chiral (asymmetric) carbon atoms, each bonded to four different groups (H, OH and two different carbon chains). Such molecules are not superimposable on their mirror images, so they rotate the plane of polarised light.']
        ],
        rules: [['D or L comes from the bottom chiral carbon, not from the sign of rotation.', 'D-fructose is laevorotatory, D(−). The letter is configuration; the sign is measured.'], ['Every monosaccharide is a reducing sugar.', 'Even the ketose fructose reduces Tollens and Fehling, because in alkali it changes partly into aldoses.']],
        hooks: [['Mono can’t split, Oligo gives a few, Poly gives plenty', 'The classes follow the number of units obtained on hydrolysis.'], ['Right is D (D for dexter, right)', 'OH on the right at the last chiral carbon: D-sugar.']],
        mist: ['Defining carbohydrates only as compounds of formula $C_x(H_2O)_y$. Rhamnose does not fit, and HCHO and CH₃COOH fit but are not carbohydrates.', 'Taking D to mean dextrorotatory. D-fructose is laevorotatory.', 'Calling starch or cellulose a sugar. Polysaccharides are non-sugars.'],
        board: 'Usually a one-mark question (which compound rotates light to the left, which is a non-reducing sugar, which pair are epimers) or a 2-mark question (classify the given carbohydrates, why carbohydrates are optically active, what are reducing sugars).',
        ask: ['1 mark: identify the laevorotatory sugar or the polysaccharide', '2 marks: classify starch, fructose, sucrose, lactose and maltose', '2 marks: why are carbohydrates optically active?', '2 marks: what are reducing and non-reducing sugars?'],
        lab: 'redsort'
      },
      {
        id: 'glucose', icon: '🧪', name: 'Glucose: preparation and open-chain structure', sec: '14.1.3 (preparation and structure of glucose)',
        idea: '<p><b>Glucose</b>, C₆H₁₂O₆, is the most common monosaccharide. It occurs free in grapes (grape sugar), honey and sweet fruits, and in the blood (blood sugar), and combined in sucrose, starch, cellulose and glycogen.</p><p><b>Preparation.</b> (1) <b>From sucrose</b>: boiling sucrose with dilute H₂SO₄ (or HCl) in alcoholic solution hydrolyses it to equal amounts of glucose and fructose; glucose, being less soluble in alcohol, crystallises out first. (2) <b>Commercially, from starch</b>: starch is hydrolysed with dilute HCl at 393 K under 2 to 3 atm pressure.</p><p><b>Structure.</b> The open-chain structure was worked out from a set of reactions, each proving one feature:</p><ol><li>Analysis and molar mass give the formula <b>C₆H₁₂O₆</b>.</li><li>Prolonged heating with <b>HI and red phosphorus</b> (373 K) gives <b>n-hexane</b> (with some 2-iodohexane): the six carbons are in a <b>straight chain</b>.</li><li>It forms an <b>oxime</b> with hydroxylamine and a <b>cyanohydrin</b> with HCN: it has a <b>carbonyl</b> group.</li><li><b>Bromine water</b>, a mild oxidant, gives <b>gluconic acid</b> with the same six carbons: the carbonyl is an <b>aldehyde</b> group at the end of the chain. Tollens’ reagent (silver mirror) and Fehling’s solution (red Cu₂O) confirm the aldehyde.</li><li><b>Concentrated nitric acid</b> oxidises both ends to give <b>glucaric acid (saccharic acid)</b>, a dicarboxylic acid with six carbons: the other end carries a <b>primary alcohol</b> group, −CH₂OH.</li><li><b>Acetic anhydride</b> gives a <b>pentaacetate</b>: there are <b>five −OH groups</b>. Glucose is stable and does not lose water easily, so the five −OH groups are on <b>five different carbons</b> (two −OH on one carbon would lose water).</li></ol><p>So glucose is <b>CHO−(CHOH)₄−CH₂OH</b>, a 2,3,4,5,6-pentahydroxyhexanal. Its four chiral carbons allow 16 isomers; Fischer fixed the arrangement of glucose as shown in the figure: the −OH groups at C2, C3, C4 and C5 point right, left, right, right. The −OH at C5 is on the right, so it is <b>D-glucose</b>, and it is dextrorotatory: <b>D(+)-glucose</b>.</p><p>A classic book problem: glucose with HCN gives the cyanohydrin; hydrolysis of −CN gives a seven-carbon hydroxy acid; heating that with HI and red P removes all the −OH groups and gives <b>heptanoic acid</b>, CH₃(CH₂)₅COOH. This also proves the straight chain and the position of the carbonyl at C1.</p>',
        fig: FIG_GLU, cap: 'The Fischer projection of D(+)-glucose, carbons numbered from the aldehyde end, with each reaction and the structural fact it proves.',
        f: [
          ['Molecular formula', 'C₆H₁₂O₆; open chain CHO−(CHOH)₄−CH₂OH'],
          ['From sucrose', 'C₁₂H₂₂O₁₁ + H₂O → C₆H₁₂O₆ (glucose) + C₆H₁₂O₆ (fructose), dil. H₂SO₄, alcohol, boil'],
          ['From starch', '(C₆H₁₀O₅)ₙ + nH₂O → nC₆H₁₂O₆, dil. HCl, 393 K, 2 to 3 atm'],
          ['HI and red P', 'n-hexane: straight chain of six carbons'],
          ['NH₂OH, HCN', 'Oxime and cyanohydrin: carbonyl group present'],
          ['Br₂ water', 'Gluconic acid, HOCH₂(CHOH)₄COOH: aldehyde group'],
          ['Conc. HNO₃', 'Glucaric (saccharic) acid, HOOC(CHOH)₄COOH: −CH₂OH at C6'],
          ['Acetic anhydride', 'Glucose pentaacetate: five −OH groups'],
          ['Fischer configuration', 'OH at C2 right, C3 left, C4 right, C5 right: D(+)-glucose']
        ],
        rx: [
          ['C₁₂H₂₂O₁₁ + H₂O → C₆H₁₂O₆ (glucose) + C₆H₁₂O₆ (fructose)', 'Sucrose boiled with dilute H₂SO₄ in alcoholic solution'],
          ['(C₆H₁₀O₅)ₙ + nH₂O → nC₆H₁₂O₆', 'Starch with dilute HCl, 393 K, 2 to 3 atm (commercial method)'],
          ['C₆H₁₂O₆ + 14HI → CH₃(CH₂)₄CH₃ + 6H₂O + 7I₂', 'Prolonged heating with HI and red P (373 K): n-hexane, with some 2-iodohexane'],
          ['HOCH₂(CHOH)₄CHO + NH₂OH → HOCH₂(CHOH)₄CH=NOH + H₂O', 'Hydroxylamine: glucose oxime'],
          ['HOCH₂(CHOH)₄CHO + HCN → HOCH₂(CHOH)₄CH(OH)CN', 'Addition of HCN: glucose cyanohydrin'],
          ['HOCH₂(CHOH)₄CHO + Br₂ + H₂O → HOCH₂(CHOH)₄COOH + 2HBr', 'Bromine water (mild oxidation): gluconic acid'],
          ['HOCH₂(CHOH)₄CHO + 3[O] → HOOC(CHOH)₄COOH + H₂O', 'Concentrated HNO₃ (strong oxidation): glucaric (saccharic) acid'],
          ['HOCH₂(CHOH)₄CHO + 5(CH₃CO)₂O → CH₃COOCH₂(CHOCOCH₃)₄CHO + 5CH₃COOH', 'Acetic anhydride, warm: glucose pentaacetate'],
          ['HOCH₂(CHOH)₄CHO + 2[Ag(NH₃)₂]⁺ + 3OH⁻ → HOCH₂(CHOH)₄COO⁻ + 2Ag + 4NH₃ + 2H₂O', 'Tollens’ reagent, warm: silver mirror'],
          ['HOCH₂(CHOH)₄CHO + 2Cu²⁺ + 5OH⁻ → HOCH₂(CHOH)₄COO⁻ + Cu₂O + 3H₂O', 'Fehling’s solution, warm: red precipitate of Cu₂O'],
          ['HOCH₂(CHOH)₄CH(OH)CN + 2H₂O → HOCH₂(CHOH)₅COOH + NH₃', 'Hydrolysis of the cyanohydrin (H⁺, so NH₃ appears as NH₄⁺): a seven-carbon hydroxy acid'],
          ['HOCH₂(CHOH)₅COOH + 12HI → CH₃(CH₂)₅COOH + 6H₂O + 6I₂', 'HI and red P, heat: heptanoic acid (book question)']
        ],
        der: [
          {
            kind: 'Preparation', h: 'Preparation of glucose from sucrose and from starch',
            steps: [
              '<b>From sucrose (laboratory).</b> Sucrose is boiled with dilute H₂SO₄ (or HCl) in alcoholic solution.',
              'It is hydrolysed into equal amounts of glucose and fructose: C₁₂H₂₂O₁₁ + H₂O → C₆H₁₂O₆ (glucose) + C₆H₁₂O₆ (fructose).',
              'Glucose is much less soluble in alcohol than fructose, so it crystallises out on cooling and is filtered off.',
              '<b>From starch (commercial).</b> Starch is heated with dilute HCl at 393 K under a pressure of 2 to 3 atm: (C₆H₁₀O₅)ₙ + nH₂O → nC₆H₁₂O₆.',
              'The acid is neutralised (for example with chalk), the solution is decolourised and concentrated, and glucose crystallises.'
            ],
            res: 'Sucrose gives glucose + fructose; starch gives glucose only.'
          },
          {
            kind: 'Derivation', h: 'Elucidation of the open-chain structure of glucose',
            fig: FIG_GLU,
            steps: [
              'Elemental analysis and molar mass determination give the molecular formula C₆H₁₂O₆.',
              'On prolonged heating with HI and red phosphorus at 373 K, glucose gives n-hexane (with some 2-iodohexane). So the six carbon atoms are joined in a straight chain.',
              'Glucose reacts with hydroxylamine to form an oxime and adds HCN to form a cyanohydrin. So it contains a carbonyl group (C=O).',
              'Mild oxidation with bromine water gives gluconic acid, a monocarboxylic acid with six carbons. A carbonyl that is oxidised without loss of carbon is an aldehyde group, −CHO. Reduction of Tollens’ reagent and Fehling’s solution confirms this.',
              'Oxidation with concentrated nitric acid gives glucaric (saccharic) acid, a dicarboxylic acid with six carbons. So besides −CHO, the chain ends in a primary alcohol group, −CH₂OH, which is also oxidised to −COOH.',
              'With acetic anhydride glucose forms a pentaacetate, so it has five −OH groups. Since glucose is stable and does not dehydrate easily, no carbon carries two −OH groups: the five −OH groups are on five different carbons (C2 to C6).',
              'Putting these facts together: OHC−CHOH−CHOH−CHOH−CHOH−CH₂OH. The spatial arrangement of the four chiral carbons was fixed by Fischer: −OH at C2, C4 and C5 on the right and at C3 on the left, so the compound is D(+)-glucose.'
            ],
            res: 'Glucose is 2,3,4,5,6-pentahydroxyhexanal, CHO−(CHOH)₄−CH₂OH, configured as D(+)-glucose.'
          }
        ],
        ex: [
          ['Glucose reacts with HCN to give A. A on hydrolysis gives B, and B on heating with HI and red phosphorus gives C. Identify A, B and C and say what this shows.', 'A: glucose cyanohydrin, HOCH₂(CHOH)₄CH(OH)CN.<br>B: the seven-carbon hydroxy acid HOCH₂(CHOH)₅COOH (the −CN becomes −COOH).<br>C: <b>heptanoic acid</b>, CH₃(CH₂)₅COOH: HI and red P replace every −OH on the chain by H.<br>Since C is the straight-chain acid, the six carbons of glucose are in a straight chain and the carbonyl is at C1 (the new carbon joins C1, at the end).'],
          ['What does the formation of glucose pentaacetate prove? Why do we conclude that the five −OH groups are on different carbons?', 'Pentaacetate formation proves there are <b>five −OH groups</b>. A carbon with two −OH groups is unstable and loses water to form C=O; glucose is a stable compound that does not dehydrate easily, so each −OH must be on a different carbon.'],
          ['Calculate the mass of glucose obtained by complete hydrolysis of 34.2 g of sucrose. (C = 12, H = 1, O = 16)', 'Molar mass of sucrose C₁₂H₂₂O₁₁ = 144 + 22 + 176 = 342 g mol⁻¹, so 34.2 g = 0.100 mol.<br>C₁₂H₂₂O₁₁ + H₂O → C₆H₁₂O₆ (glucose) + C₆H₁₂O₆ (fructose): 1 mol sucrose gives 1 mol glucose.<br>Glucose formed = 0.100 × 180 = <b>18.0 g</b> (and also 18.0 g of fructose).']
        ],
        rules: [['Bromine water oxidises only −CHO; nitric acid oxidises −CHO and −CH₂OH.', 'So gluconic acid has one −COOH and glucaric acid has two. Secondary −OH groups are left alone by both.'], ['Each test proves exactly one thing.', 'In a 5-mark answer write the reagent, the product and the conclusion for every step; marks are given for the conclusion.']],
        hooks: [['Hexane = chain, Oxime = carbonyl, Gluconic = aldehyde, Glucaric = alcohol end, Pentaacetate = five OH', 'Five tests, five facts: the open chain of glucose.'], ['Right, left, right, right', 'Direction of the −OH groups at C2 to C5 in the Fischer projection of D-glucose. Some students remember “Ta, ta, tum, ta”.']],
        mist: ['Writing glucaric acid as the bromine water product. Bromine water gives gluconic acid (one −COOH).', 'Saying HI reduction gives cyclohexane. It gives open-chain n-hexane.', 'Saying glucose gives Schiff’s test and a bisulphite compound. It does not, and this is the evidence for the ring structure (next topic).'],
        board: 'A favourite long answer: elucidate the open-chain structure of glucose (5 marks, or part of an either-or question). Also asked as one-mark questions (the product of glucose with HI, Br₂ water or HNO₃; which reaction glucose does not give) and 2-mark preparation questions.',
        ask: ['1 mark: glucose + HCN, hydrolysis, HI gives ...', '2 marks: how is glucose prepared from starch commercially?', '3 marks: what do the reactions with Br₂ water, HNO₃ and acetic anhydride prove?', '5 marks: elucidate the structure of glucose'],
        lab: 'biobal'
      },
      {
        id: 'cyclic', icon: '💍', name: 'Cyclic structure of glucose, anomers, mutarotation and epimers', sec: '14.1.3 (cyclic structure; epimers and epimerisation)',
        idea: '<p>The open chain does not explain everything. Although it has an aldehyde group, glucose <b>does not give Schiff’s test</b> and <b>does not form a crystalline bisulphite compound</b> with NaHSO₃; its pentaacetate does not react with hydroxylamine; and glucose exists in <b>two crystalline forms</b> with different specific rotations. These facts show that the −CHO group is not free in most molecules.</p><p><b>The pyranose ring.</b> The −OH on C5 adds to the C1 aldehyde group to form a six-membered ring of five carbons and one oxygen: a <b>cyclic hemiacetal</b>. The ring resembles pyran, so the form is called <b>glucopyranose</b>. The ring is shown by the <b>Haworth projection</b>: a flat hexagon seen edge-on, with the ring oxygen at the back right. Groups on the right in the Fischer projection point down in the Haworth ring; the −CH₂OH (C6) of a D-sugar points up.</p><p><b>Anomers.</b> Closing the ring turns C1 into a new chiral carbon (the <b>anomeric carbon</b>), so two forms arise: <b>α-D-glucopyranose</b> (C1−OH down, on the side opposite to −CH₂OH) and <b>β-D-glucopyranose</b> (C1−OH up, on the same side as −CH₂OH). Isomers that differ only in the configuration at C1 (the carbonyl carbon) are <b>anomers</b>.</p><p><b>Mutarotation.</b> Pure α-glucose has $[\\alpha]_D = +112°$ and pure β-glucose has $+18.7°$. When either is dissolved in water, the specific rotation changes slowly until it reaches a steady value of about $+52.5°$ (the book rounds it to +53°). The ring opens to the tiny amount of open chain and closes again, so both forms reach an equilibrium mixture (about 36% α and 64% β, with a trace of open chain). This change of specific rotation with time is <b>mutarotation</b>. Because the ring can open, glucose still gives the aldehyde reactions such as Tollens, Fehling and oxime formation.</p><p><b>Epimers (14.1.3).</b> Sugars that differ in configuration at only <b>one</b> chiral carbon (other than the anomeric one) are <b>epimers</b>. Glucose and <b>mannose</b> are C2 epimers; glucose and <b>galactose</b> are C4 epimers. The change of one sugar into its epimer is <b>epimerisation</b>; in the body it needs the enzyme <b>epimerase</b>, for example galactose is changed into glucose this way.</p>',
        fig: FIG_RING, cap: 'Haworth projections of α- and β-D-glucopyranose, which interconvert through a trace of the open-chain form. H atoms on ring carbons are not shown.',
        f: [
          ['Evidence for the ring', 'No Schiff’s test, no NaHSO₃ adduct, pentaacetate does not react with NH₂OH, two forms (α and β), mutarotation'],
          ['Pyranose', 'Six-membered ring of five C and one O, like pyran; formed when C5−OH adds to C1=O'],
          ['Hemiacetal', 'C1 carries both −OH and −OR (the ring O): a cyclic hemiacetal'],
          ['Anomers', 'Differ only at C1: α (C1−OH down) and β (C1−OH up) in the Haworth ring of a D-sugar'],
          ['Specific rotations', 'α-D-glucose $+112°$, β-D-glucose $+18.7°$, equilibrium mixture about $+52.5°$'],
          ['Mutarotation', 'The slow change of specific rotation of a freshly made sugar solution to a constant value'],
          ['Epimers', 'Differ at one chiral carbon: glucose and mannose (C2), glucose and galactose (C4)'],
          ['Specific rotation', '$[\\alpha] = \\frac{\\alpha_{obs}}{l\\times c}$, l in dm, c in g mL⁻¹']
        ],
        der: [
          {
            kind: 'Mechanism', h: 'Formation of the pyranose ring (cyclic hemiacetal) of glucose',
            fig: FIG_RING,
            steps: [
              'In the open chain, C5 carries an −OH group and C1 is the aldehyde carbon. Free rotation about the C−C single bonds lets the chain curl round so that the C5 oxygen comes close to C1.',
              'A lone pair on the C5 oxygen attacks the electron-poor carbonyl carbon C1 (curly arrow from the O lone pair to C1). At the same time the π electrons of C=O move onto the carbonyl oxygen (curly arrow from the C=O bond to O).',
              'This gives an intermediate with a positive charge on the ring oxygen and a negative charge on the former carbonyl oxygen.',
              'A proton moves from the ring oxygen to the negative oxygen (proton transfer), giving a neutral cyclic hemiacetal: C1 now carries −OH and the ring −O−.',
              'The O can attack C1 from either face of the flat C=O group. Attack from one face puts the new −OH below the ring (α-anomer); from the other face, above the ring (β-anomer).',
              'The ring opens by the reverse steps, so in water the α and β forms interconvert through the open chain: this is the cause of mutarotation.'
            ],
            res: 'C5−OH adds to C1=O to give α- and β-D-glucopyranose, which differ only at the new chiral centre C1.'
          }
        ],
        ex: [
          ['Freshly prepared α-D-glucose solution has a specific rotation of +112° which changes to +52.5° on standing. Calculate the percentage of α and β forms in the equilibrium mixture. ([α] of β-form = +18.7°; ignore the open chain.)', 'Let x = fraction of β. Then $112(1 - x) + 18.7x = 52.5$.<br>$112 - 93.3x = 52.5$, so $x = \\frac{59.5}{93.3} = 0.638$.<br>Equilibrium mixture: <b>about 64% β and 36% α</b>. The β-form is favoured because its C1−OH lies in the less crowded position.'],
          ['A solution containing 0.10 g mL⁻¹ of a sugar in a 2 dm tube rotates plane-polarised light by +10.5°. Find its specific rotation.', '$[\\alpha] = \\frac{\\alpha_{obs}}{l\\times c} = \\frac{10.5}{2\\times0.10} = +52.5°$. This is the equilibrium value for glucose.'],
          ['Glucose has an aldehyde group, yet it does not give Schiff’s test. Explain.', 'In solution almost all glucose molecules are in the cyclic hemiacetal (pyranose) form, in which C1 is not a free −CHO group. Only a trace of the open chain is present, too little for Schiff’s reagent (and NaHSO₃) to show a reaction. Reagents such as Tollens and Fehling, which react with the open chain and pull the equilibrium, do react.']
        ],
        rules: [['Right in Fischer means down in Haworth.', 'For D-sugars this gives: C2 −OH down, C3 −OH up, C4 −OH down for glucose; −CH₂OH at C5 up.'], ['α is down, β is up (D-sugars, Haworth).', 'α: anomeric −OH trans to −CH₂OH. β: cis to it. The β-form has the smaller rotation for glucose (+18.7°).']],
        hooks: [['“Alpha Down, Beta Up” (like a bird: the β flies up)', 'Position of C1−OH in the Haworth projection.'], ['112, 18.7, 52.5', 'α, β, equilibrium rotations of glucose: the equilibrium lies between, nearer to β.']],
        mist: ['Calling α- and β-glucose enantiomers. They are anomers (diastereomers differing only at C1), not mirror images.', 'Saying mutarotation is a change from dextro to laevo. Glucose stays dextrorotatory; only the size of the rotation changes.', 'Calling glucose and fructose epimers. They are functional isomers (aldose and ketose); epimers are glucose and mannose, or glucose and galactose.'],
        board: 'Asked as one-mark questions (α- and β-D-glucose are ...; which pair are epimers), 2-mark questions (draw D-glucopyranose; what is mutarotation; define anomers) and as part of the 5-mark structure of glucose answer.',
        ask: ['1 mark: α- and β-D-glucose are (anomers)', '2 marks: draw the structure of α-D-glucopyranose', '2 marks: what is mutarotation?', '3 marks: what evidence shows that glucose has a cyclic structure?'],
        lab: 'biocalc'
      },
      {
        id: 'fructose', icon: '🍯', name: 'Fructose', sec: '14.1.4',
        idea: '<p><b>Fructose</b> (fruit sugar), C₆H₁₂O₆, is the sweetest natural sugar. It occurs free in fruits and honey, and combined with glucose in sucrose.</p><p><b>Preparation.</b> (1) Hydrolysis of <b>sucrose</b> with dilute H₂SO₄ or with the enzyme <b>invertase</b> gives equal amounts of glucose and fructose; fructose is separated by crystallisation. The equimolar mixture of glucose and fructose is called <b>invert sugar</b>. (2) Commercially, fructose is made by acid hydrolysis of <b>inulin</b>, a polysaccharide of fructose found in dahlia tubers.</p><p><b>Structure.</b> Fructose has the same molecular formula as glucose (they are functional isomers). It is a <b>ketohexose</b>: reactions similar to those of glucose show a straight chain of six carbons, a <b>keto group at C2</b>, five −OH groups and primary alcohol groups at C1 and C6. Its open chain is CH₂OH−CO−(CHOH)₃−CH₂OH. Its configuration at C3, C4 and C5 is the same as glucose at those carbons, and C5−OH is on the right, so it is <b>D-fructose</b>; it is laevorotatory: <b>D(−)-fructose</b>. A fresh solution has $[\\alpha]_D = -133°$, which changes by mutarotation to $-92°$.</p><p><b>Cyclic structure.</b> The C5−OH adds to the C2 keto group to give a <b>five-membered ring</b> (four carbons and one oxygen), called a <b>furanose</b> because it resembles furan. As with glucose there are α and β anomers, now at C2. In sucrose, fructose is present as <b>β-D-fructofuranose</b>.</p><p>Fructose reduces Tollens’ reagent and Fehling’s solution, although it has no aldehyde group: in alkaline solution it changes partly into aldoses (an α-hydroxy ketone is easily oxidised). It is not oxidised by bromine water, which is used to tell glucose (an aldose) from fructose (a ketose).</p>',
        fig: FIG_FRU, cap: 'D(−)-fructose in the Fischer projection and as β-D-fructofuranose: C5−OH adds to the C2 keto group to close a five-membered ring.',
        f: [
          ['Fructose', 'C₆H₁₂O₆, a ketohexose: CH₂OH−CO−(CHOH)₃−CH₂OH'],
          ['Invert sugar', 'Equimolar mixture of glucose and fructose from hydrolysis of sucrose'],
          ['Commercial source', 'Acid hydrolysis of inulin: (C₆H₁₀O₅)ₙ + nH₂O → nC₆H₁₂O₆'],
          ['Specific rotation', 'Fresh $-133°$, at equilibrium $-92°$ (the book gives −92.4° in sucrose inversion)'],
          ['Furanose', 'Five-membered ring of four C and one O; C5−OH adds to C2=O'],
          ['Hybridisation in open-chain fructose', 'One sp² carbon (C2, the C=O) and five sp³ carbons'],
          ['Bromine water test', 'Oxidises glucose (aldose) but not fructose (ketose)']
        ],
        rx: [
          ['C₁₂H₂₂O₁₁ + H₂O → C₆H₁₂O₆ (glucose) + C₆H₁₂O₆ (fructose)', 'Dilute H₂SO₄ or the enzyme invertase: invert sugar'],
          ['(C₆H₁₀O₅)ₙ + nH₂O → nC₆H₁₂O₆ (fructose)', 'Inulin, dilute acid: commercial preparation of fructose']
        ],
        ex: [
          ['How can you distinguish glucose from fructose by a chemical test?', 'Add <b>bromine water</b>. Glucose (an aldose) is oxidised to gluconic acid and decolourises the bromine water. Fructose (a ketose) does not react, so the colour stays. (Both reduce Tollens and Fehling, so those tests do not distinguish them.)'],
          ['How many sp² and sp³ hybridised carbon atoms are present in the open-chain form of fructose?', 'Only C2, the keto carbon, is sp². The other five carbons (C1, C3, C4, C5, C6) are sp³. Answer: <b>1 and 5</b>.']
        ],
        rules: [['Glucose forms a pyranose (6-ring), fructose a furanose (5-ring).', 'In both, the −OH at C5 closes the ring; for fructose it attacks C2, so only four ring carbons.'], ['Fructose is D but laevorotatory.', 'D refers to C5 configuration; (−) is the measured rotation.']],
        hooks: [['Glucose: Pyranose, six. Fructose: Furanose, five.', 'Ring sizes of the two hexoses.'], ['Fructose = fruit and Fehling positive', 'It is a reducing sugar even without −CHO.']],
        mist: ['Saying fructose is non-reducing because it has no −CHO. It reduces Tollens and Fehling.', 'Drawing fructose as a pyranose in sucrose. In sucrose it is β-D-fructofuranose.', 'Writing the inversion product as glucose only. Sucrose gives glucose and fructose; inulin gives fructose.'],
        board: 'Mostly one-mark questions (which sugar is laevorotatory, number of sp² carbons in fructose, the ring size) and 2-mark questions on preparation or the distinction from glucose.',
        ask: ['1 mark: number of sp² and sp³ carbons in fructose', '2 marks: how is fructose prepared from sucrose and from inulin?', '2 marks: draw the furanose structure of fructose']
      },
      {
        id: 'disacch', icon: '🔗', name: 'Disaccharides: sucrose, maltose and lactose', sec: '14.1.5',
        idea: '<p>A <b>disaccharide</b> gives two monosaccharide units on hydrolysis. The two units are joined through an oxygen atom by a <b>glycosidic linkage</b>, formed when the anomeric (hemiacetal) −OH of one sugar condenses with an −OH of the other and water is lost. The link is named by the anomer and the carbons joined, for example α(1→4).</p><p>Whether a disaccharide is reducing depends on the link. If the anomeric carbon of one unit is left free (a hemiacetal that can open to −CHO), the sugar is <b>reducing</b>. If both anomeric carbons are used in the link, it is <b>non-reducing</b>.</p><ul><li><b>Sucrose</b> (cane sugar, from sugar cane and sugar beet), C₁₂H₂₂O₁₁: <b>α-D-glucopyranose</b> and <b>β-D-fructofuranose</b> joined between <b>C1 of glucose and C2 of fructose</b>, an α,β(1→2) link. Both anomeric carbons are used, so sucrose is a <b>non-reducing sugar</b> and shows no mutarotation.</li><li><b>Inversion of sucrose.</b> Sucrose is dextrorotatory ($+66.6°$). Hydrolysis by dilute acid or the enzyme invertase gives glucose ($+52.5°$) and fructose ($-92.4°$). Fructose is more strongly laevorotatory than glucose is dextrorotatory, so the mixture is laevorotatory. The sign of rotation changes from dextro to laevo, so the process is called <b>inversion</b> and the product <b>invert sugar</b>.</li><li><b>Maltose</b> (malt sugar), formed when the enzyme diastase (α-amylase) acts on starch: two <b>α-D-glucose</b> units joined by an <b>α(1→4)</b> link (C1 of one to C4 of the other). The C1 of the second unit is free, so maltose is a <b>reducing sugar</b>. Hydrolysis (acid or maltase) gives two glucose molecules.</li><li><b>Lactose</b> (milk sugar), in the milk of mammals: <b>β-D-galactose</b> and <b>β-D-glucose</b> joined by a <b>β(1→4)</b> link (C1 of galactose to C4 of glucose). The glucose C1 is free, so lactose is a <b>reducing sugar</b>. Hydrolysis (acid or lactase) gives glucose and galactose.</li></ul>',
        fig: FIG_SUC, cap: 'Sucrose: the glucose unit (C1, α) is linked through oxygen to the fructose unit (C2, β). The fructose ring is drawn turned round, so its ring oxygen is at the front. H atoms on ring carbons are not shown.',
        figs: [{ svg: FIG_MAL, cap: 'Maltose: two α-D-glucopyranose units, α(1→4). The right unit keeps a free hemiacetal C1, so maltose is reducing.' }, { svg: FIG_LAC, cap: 'Lactose: β-D-galactose (C4−OH up, unlike glucose) linked β(1→4) to glucose. The glucose C1 is free, so lactose is reducing.' }],
        f: [
          ['Glycosidic linkage', 'C−O−C link between the anomeric carbon of one sugar and a carbon of another, with loss of H₂O'],
          ['Sucrose', 'α-D-glucose C1 to β-D-fructose C2; non-reducing; $+66.6°$'],
          ['Maltose', 'α-D-glucose C1 to C4 of another glucose, α(1→4); reducing'],
          ['Lactose', 'β-D-galactose C1 to C4 of glucose, β(1→4); reducing; milk sugar'],
          ['Invert sugar', 'Glucose (+52.5°) + fructose (−92.4°): the equimolar mixture is laevorotatory'],
          ['Enzymes', 'Invertase (sucrase) for sucrose, maltase for maltose, lactase for lactose, diastase (amylase) for starch to maltose']
        ],
        rx: [
          ['C₁₂H₂₂O₁₁ (sucrose) + H₂O → C₆H₁₂O₆ (glucose) + C₆H₁₂O₆ (fructose)', 'Dilute acid or invertase: inversion of cane sugar'],
          ['C₁₂H₂₂O₁₁ (maltose) + H₂O → 2C₆H₁₂O₆ (glucose)', 'Dilute acid or maltase'],
          ['C₁₂H₂₂O₁₁ (lactose) + H₂O → C₆H₁₂O₆ (glucose) + C₆H₁₂O₆ (galactose)', 'Dilute acid or lactase'],
          ['2(C₆H₁₀O₅)ₙ + nH₂O → nC₁₂H₂₂O₁₁ (maltose)', 'Starch with diastase (α-amylase), for example in germinating barley (malt)']
        ],
        ex: [
          ['Why is sucrose a non-reducing sugar while maltose is a reducing sugar?', 'In <b>sucrose</b> the glycosidic link joins C1 of glucose to C2 of fructose: both anomeric (hemiacetal) carbons are used, so neither ring can open to give a free −CHO or C=O. It cannot reduce Tollens or Fehling.<br>In <b>maltose</b> the link joins C1 of one glucose to C4 of the other, so the C1 of the second glucose is a free hemiacetal; it opens to −CHO and reduces Tollens and Fehling.'],
          ['Explain why the hydrolysis of sucrose is called inversion. Estimate the specific rotation of the invert sugar (per gram of mixture).', 'Sucrose is dextrorotatory, +66.6°. Hydrolysis gives equal masses of glucose (+52.5°) and fructose (−92.4°). For equal masses the mixture has $[\\alpha] = \\frac{52.5 + (-92.4)}{2} = -19.95 \\approx -20°$.<br>The rotation changes sign from (+) to (−): the direction is <b>inverted</b>, hence inversion and invert sugar.']
        ],
        rules: [['Reducing if one anomeric carbon is free.', 'Maltose and lactose have a free C1 on the glucose unit; sucrose ties up both glucose C1 and fructose C2.'], ['A non-reducing sugar becomes reducing after hydrolysis.', 'Invert sugar (glucose + fructose) reduces Tollens and Fehling, though sucrose does not.']],
        hooks: [['Sucrose: “1-2, no reduce”', 'α1→β2 link uses both anomeric carbons.'], ['Maltose = malt = two glucose; Lactose = milk = galactose + glucose', 'Units of the two reducing disaccharides.']],
        mist: ['Writing the sucrose link as α(1→4). It is between glucose C1 and fructose C2.', 'Saying lactose has an α link. It is β(1→4), which is why some adults (lacking lactase) cannot digest it.', 'Saying invert sugar is dextrorotatory. It is laevorotatory because fructose (−92.4°) outweighs glucose (+52.5°).'],
        board: 'Frequent: the assertion-reason on inversion of sucrose, one-mark questions on the non-reducing sugar, 2-mark and 3-mark questions on the structure and links of sucrose, maltose and lactose.',
        ask: ['1 mark: which is a non-reducing sugar?', '1 mark (AR): sucrose hydrolysis changes the sign of rotation', '3 marks: write the structure of sucrose and explain why it is non-reducing', '3 marks: compare maltose and lactose'],
        lab: 'redsort'
      },
      {
        id: 'polysacch', icon: '🌾', name: 'Polysaccharides and the importance of carbohydrates', sec: '14.1.6 and 14.1.7',
        idea: '<p><b>Polysaccharides</b> are high-molecular-mass polymers of monosaccharide units joined by glycosidic links. They may be linear or branched. Those made of one kind of monosaccharide are <b>homopolysaccharides</b> (starch, cellulose and glycogen, all made of glucose); those with more than one kind are <b>heteropolysaccharides</b>. They are not sweet and are called <b>non-sugars</b>.</p><ul><li><b>Starch</b>, (C₆H₁₀O₅)ₙ, is the energy store of plants (cereals, potatoes, rice). It is a mixture of two glucose polymers:<br><b>Amylose</b> (about 20%): an unbranched chain of up to about 4000 α-D-glucose units joined by <b>α(1→4)</b> links; soluble in water; gives a <b>blue</b> colour with iodine.<br><b>Amylopectin</b> (about 80%): α(1→4) chains with <b>α(1→6) branches</b> every 24 to 30 glucose units; up to about 10000 units; insoluble in water; gives a <b>purple</b> colour with iodine.</li><li><b>Cellulose</b> is the main structural material of plant cell walls; cotton is almost pure cellulose. It is an <b>unbranched</b> chain of glucose units joined by <b>β(1→4)</b> links. The straight chains lie side by side, held by hydrogen bonds, which gives fibres their strength. Humans lack the enzyme (cellulase) to break β(1→4) links, so cellulose is not digested by us, though cattle and termites digest it with the help of microbes. Complete hydrolysis gives D-glucose.</li><li><b>Glycogen</b> is the storage carbohydrate of animals (<b>animal starch</b>), kept in the liver and muscles. Its structure is like amylopectin but <b>more highly branched</b>: a branch every 8 to 14 glucose units. When the body needs glucose, enzymes break glycogen down.</li></ul><p><b>Importance of carbohydrates (14.1.7).</b> They are the main source of energy (glucose gives quick energy); they are stored as glycogen in animals and starch in plants; cellulose is used for paper, wooden furniture and cotton cloth; ribose and deoxyribose are parts of RNA and DNA; and modified carbohydrates such as hyaluronate act as shock absorbers and lubricants in joints.</p>',
        fig: FIG_POLY, cap: 'Each hexagon stands for one glucose unit. Amylose is unbranched α(1→4); amylopectin and glycogen carry α(1→6) branches; cellulose is unbranched β(1→4).',
        f: [
          ['Starch', 'Plant store: amylose (about 20%) + amylopectin (about 80%)'],
          ['Amylose', 'Unbranched, α(1→4), up to about 4000 units, water soluble, blue with iodine'],
          ['Amylopectin', 'α(1→4) with α(1→6) branches every 24 to 30 units, water insoluble, purple with iodine'],
          ['Cellulose', 'Unbranched β(1→4) glucose chain; plant cell walls; not digested by humans'],
          ['Glycogen', 'Animal starch, in liver and muscle; branch every 8 to 14 units'],
          ['Homopolysaccharide', 'Made of one kind of monosaccharide (all three above are made of glucose)']
        ],
        rx: [
          ['(C₆H₁₀O₅)ₙ + nH₂O → nC₆H₁₂O₆ (D-glucose)', 'Complete hydrolysis of starch, cellulose or glycogen with dilute acid'],
          ['Starch + I₂ → blue colour (amylose) or purple (amylopectin)', 'Iodine test for starch; the colour goes on heating and returns on cooling']
        ],
        ex: [
          ['Compare starch and cellulose.', '<b>Same:</b> both are polymers of glucose, formula (C₆H₁₀O₅)ₙ, and both give D-glucose on complete hydrolysis.<br><b>Different:</b> starch has α-glucose units (α1→4, with α1→6 branches in amylopectin), is a food store in plants, gives blue with iodine and is digested by humans. Cellulose has β-glucose units joined β(1→4) in long straight chains, is the structural material of cell walls, gives no blue colour with iodine and is not digested by humans.'],
          ['Why is glycogen called animal starch? How is it different from amylopectin?', 'Glycogen stores glucose in animals (liver and muscle) just as starch does in plants, and like amylopectin it has α(1→4) chains with α(1→6) branches. It is more highly branched: a branch every 8 to 14 units instead of every 24 to 30.']
        ],
        rules: [['α link = food, β link = fibre (for humans).', 'We have enzymes for α(1→4) and α(1→6) links (starch, glycogen) but not for β(1→4) links (cellulose).'], ['Branching rises: amylose (none), amylopectin (every 24 to 30), glycogen (every 8 to 14).', 'The more branches, the more chain ends for enzymes to work on, so glycogen releases glucose fast.']],
        hooks: [['Amylose is “A Line” (unbranched), amylopectin is “Pectin bushy” (branched)', 'Shapes of the two parts of starch.'], ['Blue for amylose, purple for amylopectin', 'Iodine colours as given in the book.']],
        mist: ['Saying cellulose is made of fructose or of α-glucose. It is β-D-glucose.', 'Swapping the percentages: amylose is the minor part (about 20%), amylopectin the major part (about 80%).', 'Calling glycogen a plant polysaccharide. It is the animal storage form.'],
        board: 'One-mark questions (complete hydrolysis of cellulose gives ...; animal starch) and 2-mark or 3-mark questions comparing starch, cellulose and glycogen or listing the importance of carbohydrates.',
        ask: ['1 mark: complete hydrolysis of cellulose gives', '2 marks: what is glycogen? How does it differ from starch?', '3 marks: describe the structures of amylose and amylopectin']
      },
      {
        id: 'amino', icon: '🧬', name: 'Amino acids: classification, properties and the zwitterion', sec: '14.2, 14.2.1 to 14.2.3',
        idea: '<p><b>Proteins</b> (from the Greek proteios, of first importance) are polymers of <b>α-amino acids</b>. An α-amino acid has an amino group and a carboxylic acid group on the same carbon (the α-carbon): <b>H₂N−CHR−COOH</b>. About <b>20 α-amino acids</b> occur commonly in proteins; each has a trivial name, a three-letter code and a one-letter code, for example glycine (Gly, G), alanine (Ala, A).</p><p><b>Classification (14.2.2).</b></p><ul><li>By the side chain R: <b>neutral</b> (one −NH₂ and one −COOH: glycine, alanine, valine), <b>acidic</b> (an extra −COOH: aspartic acid, glutamic acid), <b>basic</b> (an extra basic group: lysine, arginine, histidine). Side chains are also grouped as polar or non-polar (hydrophobic).</li><li>By whether the body can make them: <b>non-essential</b> amino acids are synthesised in the body (Gly, Ala, Glu, Asp, Gln, Asn, Ser, Cys, Tyr, Pro); <b>essential</b> amino acids must come from the diet. The ten essential ones are remembered as <b>PVT TIM HALL</b>: Phenylalanine, Valine, Threonine, Tryptophan, Isoleucine, Methionine, Histidine, Arginine, Leucine, Lysine.</li><li>Some amino acids are not found in proteins, for example ornithine and citrulline (in the urea cycle).</li></ul><p><b>Properties (14.2.3).</b> Amino acids are colourless, crystalline, water-soluble solids with high melting points (they usually decompose on melting). In water and in the solid they exist as <b>zwitterions</b> (dipolar ions): the acidic −COOH gives its proton to the basic −NH₂, giving <b>H₃N⁺−CHR−COO⁻</b>. This ionic form explains their high melting points and solubility in water (and insolubility in non-polar solvents).</p><p>The zwitterion is <b>amphoteric</b>: its −COO⁻ accepts a proton from acids and its −NH₃⁺ gives a proton to bases. In acid the amino acid is a cation (moves to the cathode in an electric field); in alkali it is an anion (moves to the anode). The pH at which it carries no net charge and does not move is its <b>isoelectric point</b>. Above that pH it is negatively charged; below it, positively charged.</p><p>Except <b>glycine</b> (R = H), every α-amino acid has a chiral α-carbon and is optically active. Proteins contain almost only <b>L-amino acids</b>.</p>',
        fig: FIG_ZW, cap: 'An amino acid in acid (cation), at its isoelectric point (zwitterion) and in alkali (anion).',
        f: [
          ['α-amino acid', 'H₂N−CHR−COOH: −NH₂ and −COOH on the same carbon'],
          ['Zwitterion', 'H₃N⁺−CHR−COO⁻: a dipolar ion, neutral overall'],
          ['Isoelectric point', 'pH at which the net charge is zero and the amino acid does not move in an electric field'],
          ['Amphoteric', 'Reacts with both acids (−COO⁻ takes H⁺) and bases (−NH₃⁺ gives H⁺)'],
          ['Essential amino acids', 'PVT TIM HALL: Phe, Val, Thr, Trp, Ile, Met, His, Arg, Leu, Lys (from the diet)'],
          ['Non-essential', 'Made in the body: Gly, Ala, Glu, Asp, Gln, Asn, Ser, Cys, Tyr, Pro'],
          ['Optical activity', 'All except glycine are chiral; proteins contain L-amino acids'],
          ['Glycine and alanine', 'Glycine H₂N−CH₂−COOH (achiral); alanine H₂N−CH(CH₃)−COOH']
        ],
        rx: [
          ['H₂N−CHR−COOH → H₃N⁺−CHR−COO⁻', 'Internal proton transfer: the zwitterion (in water and in the solid)'],
          ['H₃N⁺−CHR−COO⁻ + H⁺ → H₃N⁺−CHR−COOH', 'In acid: the cation'],
          ['H₃N⁺−CHR−COO⁻ + OH⁻ → H₂N−CHR−COO⁻ + H₂O', 'In alkali: the anion']
        ],
        ex: [
          ['Draw the zwitterion of alanine and explain why amino acids have high melting points.', 'Alanine: H₂N−CH(CH₃)−COOH. Zwitterion: <b>H₃N⁺−CH(CH₃)−COO⁻</b>.<br>In the solid the molecules are dipolar ions held by strong electrostatic attractions, like an ionic lattice. A lot of energy is needed to separate them, so the melting point is high (and the solid often decomposes before it melts).'],
          ['Which of these is achiral: 2-ethylalanine, 2-methylglycine, 2-hydroxymethylserine, tryptophan?', 'Serine is HOCH₂−CH(NH₂)−COOH. 2-Hydroxymethylserine has a second −CH₂OH on the α-carbon: (HOCH₂)₂C(NH₂)COOH. Two identical groups on that carbon, so it is <b>achiral</b>. (2-Methylglycine is alanine, chiral; 2-ethylalanine has CH₃, C₂H₅, NH₂ and COOH, chiral; tryptophan is chiral.)']
        ],
        rules: [['Glycine is the only achiral common amino acid.', 'Its α-carbon carries two H atoms.'], ['Below the isoelectric point: cation; above it: anion.', 'Low pH adds H⁺ (positive), high pH removes H⁺ (negative).']],
        hooks: [['PVT TIM HALL', 'Phe, Val, Thr, Trp, Ile, Met, His, Arg, Leu, Lys: the ten essential amino acids.'], ['Zwitter is German for hybrid', 'A zwitterion carries both + and − charges.']],
        mist: ['Writing the zwitterion as H₂N−CHR−COOH. That is the neutral form; the zwitterion is H₃N⁺−CHR−COO⁻.', 'Saying an amino acid has no charge at the isoelectric point because it has no ions. It has both charges; the net charge is zero.', 'Calling glycine optically active.'],
        board: 'One-mark questions (form of amino acids in water; the achiral amino acid; essential or not) and 2-mark questions (draw the zwitterion of alanine; what is the isoelectric point; classify amino acids).',
        ask: ['1 mark: amino acids in aqueous solution exist as', '1 mark: the achiral amino acid', '2 marks: draw the zwitterion of alanine', '2 marks: what are essential amino acids? Give two examples'],
        lab: 'aminosort'
      },
      {
        id: 'peptide', icon: '⛓️', name: 'Peptide bond and classification of proteins', sec: '14.2.4 and 14.2.5',
        idea: '<p><b>Peptide bond (14.2.4).</b> The −COOH group of one amino acid reacts with the −NH₂ group of another, with loss of a water molecule, to form an amide link <b>−CO−NH−</b>, called the <b>peptide bond</b>. The product of two amino acids is a <b>dipeptide</b>; a third gives a <b>tripeptide</b>, then tetrapeptide, pentapeptide and so on. A chain of many amino acids is a <b>polypeptide</b>; a large polypeptide with a definite biological function (usually more than about 100 amino acids, molar mass above about 10000) is called a <b>protein</b>.</p><p>Every peptide chain has a direction: the end with the free −NH₂ is the <b>N-terminal</b> (written on the left) and the end with the free −COOH is the <b>C-terminal</b> (written on the right). Peptides are named from the N-terminal end, changing the ending of each residue except the last to -yl: H₂N−CH₂−CO−NH−CH(CH₃)−COOH is <b>glycylalanine (Gly-Ala)</b>. Joined the other way, H₂N−CH(CH₃)−CO−NH−CH₂−COOH is <b>alanylglycine (Ala-Gly)</b>, a different compound. From glycine and alanine, four dipeptides are possible: Gly-Gly, Ala-Ala, Gly-Ala and Ala-Gly.</p><p>The C−N bond of the peptide link has partial double-bond character (the N lone pair is delocalised onto the C=O), so the peptide unit is flat and rotation about the C−N bond is restricted.</p><p><b>Classification of proteins (14.2.5)</b>, by overall shape:</p><ul><li><b>Fibrous proteins</b>: long, thread-like chains lying side by side, held by hydrogen bonds and disulphide bridges; generally <b>insoluble in water</b>; structural roles. Examples: <b>keratin</b> (hair, nails, wool), <b>collagen</b> (tendons), myosin (muscle), fibroin (silk).</li><li><b>Globular proteins</b>: chains folded into compact, roughly spherical shapes; usually <b>soluble in water</b>; often catalytic or regulatory. Examples: <b>myoglobin</b>, <b>insulin</b>, albumin, haemoglobin and most enzymes.</li></ul>',
        fig: FIG_PEP, cap: 'Glycine and alanine lose a molecule of water to form glycylalanine. The boxed −CO−NH− group is the peptide bond.',
        f: [
          ['Peptide bond', '−CO−NH−, an amide link between −COOH of one amino acid and −NH₂ of the next, with loss of H₂O'],
          ['Dipeptide, tripeptide, polypeptide', 'Made of 2, 3 and many amino acids; n amino acids have n − 1 peptide bonds'],
          ['N-terminal and C-terminal', 'Free −NH₂ end (left) and free −COOH end (right)'],
          ['Gly-Ala and Ala-Gly', 'Different dipeptides: the N-terminal residue is named first'],
          ['Fibrous proteins', 'Linear, water insoluble, structural: keratin, collagen, myosin'],
          ['Globular proteins', 'Spherical, water soluble, functional: insulin, myoglobin, albumin, enzymes'],
          ['Molar mass of a peptide', 'Sum of the amino acids minus 18 g mol⁻¹ for each peptide bond formed']
        ],
        rx: [
          ['H₂N−CH₂−COOH + H₂N−CH(CH₃)−COOH → H₂N−CH₂−CO−NH−CH(CH₃)−COOH + H₂O', 'Glycine + alanine: glycylalanine (Gly-Ala), peptide bond formation'],
          ['H₂N−CH(CH₃)−COOH + H₂N−CH₂−COOH → H₂N−CH(CH₃)−CO−NH−CH₂−COOH + H₂O', 'Alanine + glycine: alanylglycine (Ala-Gly)'],
          ['H₂N−CH₂−CO−NH−CH(CH₃)−COOH + H₂O → H₂N−CH₂−COOH + H₂N−CH(CH₃)−COOH', 'Hydrolysis of a peptide bond (acid, alkali or the enzyme in digestion)']
        ],
        der: [
          {
            h: 'Writing all possible dipeptides from glycine and alanine',
            steps: [
              'A dipeptide joins the −COOH of one amino acid (the N-terminal residue) to the −NH₂ of the other (the C-terminal residue), so the order matters.',
              'Gly + Gly: H₂N−CH₂−CO−NH−CH₂−COOH, glycylglycine (Gly-Gly).',
              'Ala + Ala: H₂N−CH(CH₃)−CO−NH−CH(CH₃)−COOH, alanylalanine (Ala-Ala).',
              'Gly first: H₂N−CH₂−CO−NH−CH(CH₃)−COOH, glycylalanine (Gly-Ala).',
              'Ala first: H₂N−CH(CH₃)−CO−NH−CH₂−COOH, alanylglycine (Ala-Gly).'
            ],
            res: 'Four dipeptides: Gly-Gly, Ala-Ala, Gly-Ala and Ala-Gly (two if each amino acid must be used once: Gly-Ala and Ala-Gly).'
          }
        ],
        ex: [
          ['Calculate the molar mass of the tripeptide Gly-Ala-Gly. (Glycine 75, alanine 89, water 18 g mol⁻¹)', 'Sum of amino acids = 75 + 89 + 75 = 239 g mol⁻¹.<br>A tripeptide has 2 peptide bonds, so 2 H₂O are lost: 2 × 18 = 36.<br>Molar mass = 239 − 36 = <b>203 g mol⁻¹</b>.'],
          ['Write a short note on the peptide bond.', 'The peptide bond is the amide link −CO−NH− formed when the carboxyl group of one α-amino acid condenses with the amino group of another, with loss of water: for example glycine + alanine → Gly-Ala + H₂O. It joins amino acids into peptides and proteins. The C−N bond has partial double-bond character, so the peptide unit is planar. Peptide bonds are broken by hydrolysis, as in digestion.']
        ],
        rules: [['Name from the N-terminal end.', 'The amino acid whose −NH₂ is free is written first and gets the -yl ending.'], ['n amino acids, n − 1 peptide bonds, n − 1 water molecules.', 'Use it to find the molar mass of any peptide.']],
        hooks: [['N on the left, C on the right, like reading “NC” in order', 'Direction of a peptide chain.'], ['Fibrous = Fibre (keratin, collagen); Globular = Globe (insulin, myoglobin)', 'Shape tells you the class and the solubility.']],
        mist: ['Writing the peptide bond as −CO−O− (that is an ester) or −NH−NH−.', 'Treating Gly-Ala and Ala-Gly as the same compound.', 'Calling insulin a fibrous protein. It is globular and water soluble.'],
        board: 'Frequent 2-mark questions: short note on the peptide bond; write the dipeptides possible from glycine and alanine; give one example each of fibrous and globular proteins. One-mark: the bond joining amino acids.',
        ask: ['1 mark: amino acids in a protein are linked by', '2 marks: write a short note on the peptide bond', '3 marks: write the structures of all dipeptides from glycine and alanine', '2 marks: distinguish fibrous and globular proteins']
      },
      {
        id: 'protstruct', icon: '🧶', name: 'Structure of proteins, denaturation and importance', sec: '14.2.6, 14.2.7 and 14.2.8',
        idea: '<p>A protein’s shape decides its function. The structure is described at four levels.</p><ul><li><b>Primary structure</b>: the <b>sequence</b> of amino acids in the polypeptide chain, joined by peptide bonds, written from the N-terminal end. Even one change can alter the shape and function: in sickle-cell anaemia one amino acid (glutamic acid) in each β-chain of haemoglobin is replaced by valine.</li><li><b>Secondary structure</b>: the regular local folding of the backbone, held by <b>hydrogen bonds between the C=O oxygen and the N−H hydrogen of peptide groups</b>. Two common forms:<br><b>α-Helix</b>: the chain coils into a <b>right-handed</b> spiral; each C=O is hydrogen-bonded to the N−H four residues further along, so the H-bonds run along the helix axis. There are about <b>3.6 amino acid residues per turn</b>, and one turn is about <b>5.4 Å</b> long. <b>Proline</b> cannot fit and acts as a <b>helix breaker</b>. Example: keratin of hair.<br><b>β-Pleated sheet (β-strands)</b>: extended chains lie side by side and are hydrogen-bonded to neighbouring strands, giving a pleated sheet. Example: fibroin of silk.</li><li><b>Tertiary structure</b>: the overall <b>three-dimensional folding</b> of the whole polypeptide chain, bringing helices and sheets together. It is held by side-chain interactions: <b>disulphide bridges</b> (−S−S− between cysteine units), ionic (electrostatic) attractions, hydrogen bonds, hydrophobic interactions and van der Waals forces. It gives fibrous or globular shapes.</li><li><b>Quaternary structure</b>: the arrangement of <b>two or more polypeptide chains (subunits)</b> in one protein. <b>Haemoglobin</b> has four chains (two α and two β); DNA polymerase has ten subunits.</li></ul><p><b>Denaturation (14.2.7).</b> When a protein is heated, or treated with chemicals such as urea, or with a change of pH or ionic strength, the hydrogen bonds and other interactions holding the higher structure are broken. The chain unfolds and loses its <b>secondary, tertiary and quaternary structure</b>, while the <b>primary structure (the peptide bonds) is unchanged</b>. The protein loses its <b>biological activity</b>. Examples: <b>coagulation of egg white</b> on boiling; curdling of milk by acid formed by bacteria. Some denaturation is reversible: when the cause is removed, the protein may fold back (renaturation), sometimes helped by proteins called chaperones. Most, like a boiled egg, is not.</p><p><b>Importance of proteins (14.2.8).</b> Enzymes (catalysts); structural materials (keratin, collagen); transport (haemoglobin carries O₂; kinesins carry loads in cells); antibodies (defence); messengers (insulin and glucagon control blood glucose); receptors; and storage (ferritin stores iron).</p>',
        fig: FIG_PROT, cap: 'Primary: sequence. Secondary: helix or sheet from backbone H-bonds. Tertiary: 3D fold held by side-chain forces. Quaternary: several chains together.',
        f: [
          ['Primary structure', 'Sequence of amino acids joined by peptide bonds'],
          ['Secondary structure', 'α-helix and β-pleated sheet, held by H-bonds between backbone C=O and N−H'],
          ['α-Helix', 'Right-handed; about 3.6 residues per turn; about 5.4 Å per turn; proline breaks it'],
          ['Tertiary structure', '3D fold of the whole chain: −S−S−, ionic, H-bonds, hydrophobic, van der Waals'],
          ['Quaternary structure', 'Two or more subunits: haemoglobin has four chains'],
          ['Denaturation', 'Loss of 2°, 3°, 4° structure and of biological activity; 1° structure (peptide bonds) remains'],
          ['Causes of denaturation', 'Heat, urea and other chemicals, change of pH, change of ionic strength'],
          ['Example', 'Coagulation of egg white on boiling; curdling of milk']
        ],
        ex: [
          ['Differentiate between the primary and secondary structure of proteins.', '<b>Primary</b>: the sequence of amino acids in the chain; held by covalent peptide bonds; it is not destroyed by denaturation.<br><b>Secondary</b>: the local folding of the chain into an α-helix or β-pleated sheet; held by hydrogen bonds between C=O and N−H of the backbone; it is destroyed by denaturation.'],
          ['Write a note on the formation of the α-helix.', 'In the α-helix the polypeptide chain coils into a right-handed spiral. The C=O group of each amino acid residue forms a hydrogen bond with the N−H group of the residue four places further along the chain, so the H-bonds lie roughly parallel to the axis and hold the coil in shape. There are about 3.6 residues per turn and each turn is about 5.4 Å long. The side chains point outwards. Proline, which has no N−H and a rigid ring, breaks the helix.'],
          ['What happens when egg white is boiled? Is the primary structure affected?', 'Heat breaks the hydrogen bonds and other forces that hold the globular protein (albumin) in its folded shape. The chains unfold and tangle together, so the soluble protein coagulates into a white solid: denaturation. The peptide bonds are not broken, so the <b>primary structure is unchanged</b>, but the protein loses its biological activity.']
        ],
        rules: [['Denaturation spares only the primary structure.', 'Covalent peptide bonds survive; H-bonds, ionic links and hydrophobic forces do not.'], ['Hydrogen bonds: backbone for secondary, side chains (plus others) for tertiary.', 'Use this to say which forces hold which level.']],
        hooks: [['“Sequence, Spiral, Shape, Subunits”', 'Primary, secondary, tertiary, quaternary.'], ['3.6 and 5.4', 'Residues per turn and Å per turn of the α-helix.']],
        mist: ['Saying denaturation breaks peptide bonds. That is hydrolysis; denaturation leaves the sequence intact.', 'Saying denaturation makes a protein more active. It destroys biological activity.', 'Calling the α-helix left-handed.'],
        board: 'Common 2-mark questions: difference between primary and secondary structure; note on denaturation; note on the α-helix. One-mark: secondary structure refers to; denaturation leaves which structure intact. Parts of 5-mark questions on proteins.',
        ask: ['1 mark: secondary structure of a protein refers to', '2 marks: write a note on denaturation of proteins', '2 marks: differentiate primary and secondary structure', '5 marks: explain the structure of proteins with the forces at each level'],
        lab: 'protorder'
      },
      {
        id: 'enzyme', icon: '🔑', name: 'Enzymes and the mechanism of enzyme action', sec: '14.2.9 and 14.2.10',
        idea: '<p><b>Enzymes</b> are biological catalysts: mostly globular proteins that speed up particular biochemical reactions in living cells. They increase reaction rates enormously (by many orders of magnitude) under mild conditions (body temperature, near-neutral pH), and they are <b>highly specific</b>: each enzyme acts on one substrate or one type of reaction. Examples from the book:</p><ul><li><b>Carbonic anhydrase</b>: H₂CO₃ ⇌ H₂O + CO₂ (removes CO₂ from the blood in the lungs).</li><li><b>Sucrase (invertase)</b>: sucrose + H₂O → glucose + fructose.</li><li><b>Lactase</b>: lactose + H₂O → glucose + galactose.</li></ul><p>Other familiar ones: maltase (maltose to glucose), diastase or amylase (starch to maltose), zymase (glucose to ethanol), pepsin and trypsin (proteins to peptides). Most enzyme names end in <b>-ase</b> and come from the substrate or the reaction.</p><p><b>Mechanism (14.2.10).</b> Like any catalyst, an enzyme gives the reaction a path of <b>lower activation energy</b>, by binding and stabilising the transition state. The enzyme E binds the substrate S reversibly at a small region called the <b>active site</b>, forming an <b>enzyme-substrate complex</b> ES. The substrate is converted into product P while bound, and the product is released, leaving the enzyme unchanged and free to act again:</p><p style="text-align:center"><b>E + S ⇌ [ES] → E + P</b></p><p>The fit between the active site and the substrate is often pictured by the <b>lock and key</b> model: only a substrate of the right shape fits the active site, as only the right key fits a lock. This explains specificity. (Unit 10, Surface Chemistry, treats enzyme catalysis as a type of catalysis in more detail.)</p><p>Enzyme activity depends on temperature and pH: each enzyme has an optimum, and high temperatures denature it. Some enzymes need a non-protein partner (coenzyme), often made from a vitamin.</p>',
        fig: FIG_LOCK, cap: 'The substrate fits the active site, forms the ES complex, reacts, and the products leave the enzyme unchanged.',
        f: [
          ['Enzyme', 'A biological catalyst, mostly a globular protein, highly specific'],
          ['Active site', 'The region of the enzyme where the substrate binds'],
          ['Enzyme action', 'E + S ⇌ [ES] → E + P'],
          ['How enzymes speed reactions', 'They lower the activation energy by stabilising the transition state'],
          ['Lock and key model', 'Only a substrate of matching shape fits the active site: explains specificity'],
          ['Examples', 'Carbonic anhydrase, sucrase (invertase), lactase, maltase, amylase, zymase'],
          ['Conditions', 'Optimum temperature (about 310 K in the body) and optimum pH; heat denatures enzymes']
        ],
        rx: [
          ['E + S ⇌ [ES] → E + P', 'General scheme of enzyme catalysis'],
          ['H₂CO₃ ⇌ H₂O + CO₂', 'Carbonic anhydrase'],
          ['C₁₂H₂₂O₁₁ (sucrose) + H₂O → C₆H₁₂O₆ (glucose) + C₆H₁₂O₆ (fructose)', 'Sucrase (invertase)'],
          ['C₆H₁₂O₆ → 2C₂H₅OH + 2CO₂', 'Zymase (from yeast): alcoholic fermentation of glucose']
        ],
        der: [
          {
            kind: 'Mechanism', h: 'Mechanism of enzyme action (enzyme-substrate complex)',
            fig: FIG_LOCK,
            steps: [
              'Binding: the substrate S diffuses to the enzyme E and fits into its active site, held by weak forces (hydrogen bonds, ionic and hydrophobic interactions). Only a substrate of complementary shape fits (lock and key).',
              'Formation of the enzyme-substrate complex: E + S ⇌ [ES]. This step is reversible.',
              'Catalytic step: groups in the active site strain or polarise the bonds of the substrate and stabilise the transition state, lowering the activation energy, so S is changed into the product while bound: [ES] → [EP].',
              'Release: the product P leaves the active site because it no longer fits well: [EP] → E + P.',
              'The enzyme comes out unchanged and binds another substrate molecule, so a small amount of enzyme converts a large amount of substrate.'
            ],
            res: 'E + S ⇌ [ES] → E + P; the enzyme lowers the activation energy and is regenerated.'
          }
        ],
        ex: [
          ['Define enzymes. Give two examples with the reactions they catalyse.', 'Enzymes are biological catalysts, mostly proteins, that speed up specific biochemical reactions. Examples: <b>lactase</b> hydrolyses lactose to glucose and galactose; <b>carbonic anhydrase</b> converts H₂CO₃ into H₂O and CO₂ (also invertase: sucrose to glucose and fructose).'],
          ['Why does an enzyme stop working at high temperature or extreme pH?', 'An enzyme is a protein whose active site depends on its folded (tertiary) shape. High temperature or extreme pH denatures the protein: the H-bonds and ionic links break and the active site loses its shape, so the substrate no longer fits and catalysis stops.']
        ],
        rules: [['Enzymes are specific; ordinary catalysts are not.', 'Platinum catalyses many reactions; urease acts only on urea.'], ['An enzyme changes the rate, not the equilibrium.', 'It lowers the activation energy of both forward and backward reactions equally.']],
        hooks: [['ES complex: E meets S, then lets go of P', 'E + S ⇌ ES → E + P.'], ['“-ase” means enzyme', 'Lactase, maltase, sucrase, amylase, protease.']],
        mist: ['Saying the enzyme is used up. It is regenerated after each cycle.', 'Saying enzymes raise the activation energy or supply energy. They lower the activation energy.', 'Writing E + S → EP in one irreversible step, without the ES complex.'],
        board: 'One-mark and 2-mark questions: define enzymes; give examples; write the mechanism E + S ⇌ ES → E + P. Sometimes combined with enzyme catalysis from Surface Chemistry in a 3-mark question.',
        ask: ['1 mark: the enzyme that converts sucrose into glucose and fructose', '2 marks: define enzymes with an example', '3 marks: explain the mechanism of enzyme action']
      },
      {
        id: 'lipids', icon: '🧈', name: 'Lipids', sec: '14.3, 14.3.1 and 14.3.2',
        idea: '<p><b>Lipids</b> are organic molecules that are <b>soluble in organic solvents</b> such as chloroform and methanol and <b>insoluble in water</b>. They are major components of cell membranes and an important energy source: fats give about 2 to 3 times more energy per gram than carbohydrates or proteins (about 37 kJ g⁻¹ against about 17 kJ g⁻¹).</p><p><b>Classification (14.3.1).</b></p><ul><li><b>Simple lipids</b>: esters of fatty acids with alcohols.<br><b>Fats and oils</b> are esters of long-chain fatty acids with glycerol, called <b>triglycerides</b>. Fats are solid at room temperature (mostly saturated fatty acids, such as stearic and palmitic acids); oils are liquid (more unsaturated acids, such as oleic acid).<br><b>Waxes</b> are esters of fatty acids with long-chain monohydric alcohols, for example <b>bees wax</b>.</li><li><b>Compound lipids</b>: lipids with an extra group.<br><b>Phospholipids</b> contain a phosphate ester link (a phosphoric acid part); they form the double layer of cell membranes.<br><b>Glycolipids</b> carry a sugar molecule.<br><b>Lipoproteins</b> are complexes of lipids with proteins (they carry fats in the blood).</li><li><b>Derived lipids</b>: substances obtained by hydrolysis of the above, such as fatty acids, glycerol and steroids (cholesterol).</li></ul><p><b>Biological importance (14.3.2).</b> Lipids are structural components of cell membranes; they are the energy reserve of animals; they form a protective coating in aquatic organisms; fat in connective tissue protects internal organs; they help absorb and transport the fat-soluble vitamins A, D, E and K; they activate enzymes such as lipases; and they act as emulsifiers in fat metabolism.</p>',
        fig: FIG_TRI, cap: 'A triglyceride: each −OH of glycerol is esterified by a fatty acid R−COOH.',
        f: [
          ['Lipids', 'Soluble in organic solvents (chloroform, methanol), insoluble in water'],
          ['Triglyceride', 'Ester of glycerol with three fatty acids: fats (solid) and oils (liquid)'],
          ['Wax', 'Ester of a fatty acid with a long-chain monohydric alcohol, e.g. bees wax'],
          ['Phospholipid', 'Contains a phosphate ester link; forms the double layer of cell membranes'],
          ['Glycolipid and lipoprotein', 'Lipid with a sugar; lipid with a protein'],
          ['Energy', 'Fat gives about 2 to 3 times as much energy per gram as carbohydrate or protein']
        ],
        rx: [
          ['C₃H₅(OH)₃ + 3C₁₇H₃₅COOH → (C₁₇H₃₅COO)₃C₃H₅ + 3H₂O', 'Glycerol + stearic acid: tristearin, a triglyceride (esterification)'],
          ['(C₁₇H₃₅COO)₃C₃H₅ + 3NaOH → C₃H₅(OH)₃ + 3C₁₇H₃₅COONa', 'Saponification: boiling a fat with NaOH gives glycerol and soap (sodium stearate)'],
          ['Triglyceride + 3H₂O → glycerol + 3 fatty acids', 'Hydrolysis by the enzyme lipase in digestion']
        ],
        ex: [
          ['What are the functions of lipids in living organisms?', 'Any four: (1) structural components of cell membranes (phospholipids); (2) energy reserve in animals; (3) protective coating in aquatic organisms; (4) protect internal organs as fat in connective tissue; (5) help absorb and transport fat-soluble vitamins A, D, E, K; (6) activate enzymes such as lipases; (7) act as emulsifiers in fat metabolism.'],
          ['How are fats different from waxes?', 'Both are simple lipids (esters). A <b>fat</b> is an ester of <b>glycerol</b> (a trihydric alcohol) with three fatty acids: a triglyceride. A <b>wax</b> is an ester of a fatty acid with a <b>long-chain monohydric alcohol</b>, for example bees wax.']
        ],
        rules: [['Fats are solid, oils are liquid, both are triglycerides.', 'The difference is in the fatty acids: more C=C (unsaturation) lowers the melting point.'], ['Glycerol in fats, a monohydric alcohol in waxes.', 'That single difference separates the two simple lipids.']],
        hooks: [['Simple, Compound, Derived', 'Three classes of lipids: esters; esters plus something (phosphate, sugar, protein); hydrolysis products.'], ['“Phospho, Glyco, Lipo”', 'The three compound lipids: phosphate, sugar, protein.']],
        mist: ['Saying lipids are polymers. They are not built from repeating monomer units like proteins or starch.', 'Calling a wax an ester of glycerol.', 'Saying lipids dissolve in water.'],
        board: 'Usually a 2-mark question on the functions of lipids or the classification, or a one-mark question (bees wax is a ...).',
        ask: ['1 mark: bees wax is an example of', '2 marks: what are the functions of lipids?', '3 marks: classify lipids with examples']
      },
      {
        id: 'vitamins', icon: '🥕', name: 'Vitamins', sec: '14.4 and 14.4.1',
        idea: '<p><b>Vitamins</b> are small organic compounds that <b>cannot be synthesised by our body</b> (or not in enough amounts) but are essential in small amounts for particular functions. They must come from the diet. Most act as <b>coenzymes</b>; they are not sources of energy. The name comes from “vital amines”, though not all vitamins are amines.</p><p><b>Classification (14.4.1)</b>, by solubility:</p><ul><li><b>Fat-soluble vitamins: A, D, E and K.</b> They are absorbed best with fatty food and are <b>stored</b> in the liver and fatty tissues, so very large doses can build up and become harmful.</li><li><b>Water-soluble vitamins: the B group (B₁, B₂, B₃, B₅, B₆, B₇, B₉, B₁₂) and C.</b> They are not stored; any excess is lost in urine, so they must be taken in regularly. (B₁₂ is an exception that the liver does store.)</li></ul><div class="oc-scroll"><table class="oc-tbl"><tr><th>Vitamin</th><th>Chemical name</th><th>Main sources</th><th>Deficiency disease</th></tr><tr><td>A</td><td>Retinol</td><td>Fish liver oil, carrots, milk, butter, green leafy vegetables</td><td>Night blindness, xerophthalmia (dry, hardened cornea)</td></tr><tr><td>D</td><td>Calciferol</td><td>Sunlight on the skin, fish liver oil, milk, egg yolk</td><td>Rickets (children), osteomalacia (adults)</td></tr><tr><td>E</td><td>Tocopherol</td><td>Vegetable oils (wheat germ, sunflower), nuts, green vegetables</td><td>Fragile red blood cells, muscular weakness</td></tr><tr><td>K</td><td>Phylloquinone</td><td>Green leafy vegetables (also made by gut bacteria)</td><td>Delayed blood clotting, bleeding (haemorrhage)</td></tr><tr><td>B₁</td><td>Thiamine</td><td>Yeast, whole cereals, milk, green vegetables</td><td>Beri-beri</td></tr><tr><td>B₂</td><td>Riboflavin</td><td>Milk, eggs, liver, yeast</td><td>Cheilosis (cracks at the corners of the mouth), digestive disorders, burning skin</td></tr><tr><td>B₃</td><td>Niacin (nicotinic acid)</td><td>Meat, fish, cereals, groundnuts</td><td>Pellagra</td></tr><tr><td>B₆</td><td>Pyridoxine</td><td>Yeast, cereals, egg yolk, milk</td><td>Convulsions</td></tr><tr><td>B₉</td><td>Folic acid</td><td>Green leafy vegetables, pulses, liver</td><td>Megaloblastic anaemia</td></tr><tr><td>B₁₂</td><td>Cyanocobalamin (contains cobalt)</td><td>Meat, fish, eggs, milk and curd (not in plants)</td><td>Pernicious anaemia</td></tr><tr><td>C</td><td>Ascorbic acid</td><td>Citrus fruits, amla, tomatoes, green leafy vegetables</td><td>Scurvy (bleeding gums)</td></tr></table></div><p>B₅ (pantothenic acid) and B₇ (biotin) are found in many foods, so deficiency is rare. Vitamin C is destroyed by cooking, so fresh fruit is the best source. Vitamin B₁₂ is the only vitamin that contains a metal (cobalt); vegetarians who avoid milk products need a supplement.</p><p><b>Vitamins and hormones compared.</b> Vitamins are taken in food and the body cannot make them; hormones are made by the body’s own endocrine glands. Vitamins mostly act as coenzymes; hormones act as chemical messengers.</p>',
        f: [
          ['Vitamins', 'Organic compounds needed in small amounts that the body cannot make; mostly coenzymes'],
          ['Fat-soluble', 'A, D, E, K: stored in the liver and fatty tissue'],
          ['Water-soluble', 'B group and C: not stored; excess excreted in urine'],
          ['Rickets', 'Vitamin D deficiency (children); osteomalacia in adults'],
          ['Scurvy', 'Vitamin C (ascorbic acid) deficiency'],
          ['Night blindness', 'Vitamin A deficiency'],
          ['Beri-beri, pellagra', 'B₁ (thiamine) and B₃ (niacin) deficiency'],
          ['Pernicious anaemia', 'B₁₂ (cyanocobalamin) deficiency; B₁₂ contains cobalt'],
          ['Delayed blood clotting', 'Vitamin K deficiency']
        ],
        ex: [
          ['Which vitamin deficiencies cause rickets and scurvy? Name one source of each vitamin.', 'Rickets: deficiency of <b>vitamin D</b> (calciferol); sources: sunlight on the skin, fish liver oil, milk, egg yolk.<br>Scurvy: deficiency of <b>vitamin C</b> (ascorbic acid); sources: citrus fruits, amla, tomatoes.'],
          ['How are vitamins classified? Why must water-soluble vitamins be taken regularly?', 'By solubility: fat-soluble (A, D, E, K) and water-soluble (B group and C). Water-soluble vitamins are not stored in the body; any excess passes out in urine, so they must be supplied regularly in the diet. Fat-soluble ones are stored in the liver and fatty tissue.'],
          ['Give two differences between hormones and vitamins.', '(1) Hormones are produced in the body by endocrine glands; vitamins cannot be made by the body and must come from food.<br>(2) Hormones act as chemical messengers that regulate body processes; vitamins mostly act as coenzymes helping enzymes work. (Lack of a hormone causes a disorder such as diabetes; lack of a vitamin causes a deficiency disease such as scurvy.)']
        ],
        rules: [['“All Dogs Eat Kibble”: A, D, E, K are fat soluble.', 'Everything else (B group, C) is water soluble.'], ['B₁₂ is the odd one out among B vitamins.', 'It contains cobalt, comes only from animal foods, and is stored in the liver.']],
        hooks: [['A for eyes (night blindness), D for bones (rickets), K for clotting', 'The three fat-soluble vitamins whose deficiency diseases are asked most.'], ['B₁ Beri-beri, B₃ Pellagra, B₁₂ Pernicious anaemia, C sCurvy', 'The water-soluble vitamins and their diseases.']],
        mist: ['Calling vitamin K water soluble. K is fat soluble; among A, D, K and B, the water-soluble option is vitamin B.', 'Saying vitamins give energy. They do not; carbohydrates and fats do.', 'Matching rickets with vitamin A or scurvy with vitamin D.'],
        board: 'Very frequent one-mark questions (vitamin B₂ is also called ...; which vitamin is water soluble; which is not produced by the body) and 2-mark questions (rickets and scurvy; classification; hormones versus vitamins).',
        ask: ['1 mark: vitamin B₂ is also known as (riboflavin)', '1 mark: which of these is water soluble?', '2 marks: which vitamin deficiency causes rickets and scurvy?', '2 marks: how are vitamins classified?'],
        lab: 'vitsort'
      },
      {
        id: 'nucleic', icon: '🧫', name: 'Nucleic acids: composition, nucleosides and nucleotides', sec: '14.5 and 14.5.1',
        idea: '<p><b>Nucleic acids</b> are the molecules of heredity, found in the nuclei of all living cells. There are two kinds: <b>deoxyribonucleic acid (DNA)</b>, which stores genetic information, and <b>ribonucleic acid (RNA)</b>, which helps use it to make proteins. Both are long polymers called <b>polynucleotides</b>.</p><p><b>Composition (14.5.1).</b> Controlled hydrolysis of a nucleic acid gives three kinds of compound:</p><ul><li>a <b>nitrogenous base</b>: the <b>purines</b> adenine (A) and guanine (G) (two fused rings), and the <b>pyrimidines</b> cytosine (C), thymine (T) and uracil (U) (one ring). DNA contains A, G, C and <b>T</b>; RNA contains A, G, C and <b>U</b>.</li><li>a <b>pentose sugar</b>: <b>2′-deoxy-D-ribose</b> in DNA (no −OH at C2′) and <b>D-ribose</b> in RNA, both in the β-furanose form.</li><li><b>phosphoric acid</b> (phosphate group).</li></ul><p><b>Nucleoside</b>: a base joined to C1′ of the sugar (sugar + base), for example adenosine. <b>Nucleotide</b>: a nucleoside with a phosphate esterified usually at the <b>5′−OH</b> of the sugar (phosphate + sugar + base), for example adenosine 5′-monophosphate (AMP). Primes (′) number the sugar carbons, to keep them apart from the base atoms.</p><p>Nucleotides are joined into a chain by <b>phosphodiester links</b> between the 5′−OH of one sugar and the 3′−OH of the next. The chain has a <b>5′ end</b> and a <b>3′ end</b>, and the order of bases along it carries the genetic code. So the linkage that holds the monomers of DNA together is the <b>phosphodiester bond</b>.</p><p>The flow of genetic information is <b>DNA → RNA → protein</b> (the central dogma): DNA is copied into RNA (transcription), and RNA directs protein synthesis (translation).</p>',
        fig: FIG_NUC, cap: 'A nucleotide: phosphate esterified at C5′ of the pentose, with the base at C1′. Without the phosphate it is a nucleoside.',
        f: [
          ['Components', 'Nitrogenous base + pentose sugar + phosphate'],
          ['Purines', 'Adenine (A), guanine (G): in DNA and RNA'],
          ['Pyrimidines', 'Cytosine (C) in both; thymine (T) in DNA; uracil (U) in RNA'],
          ['Sugars', '2′-deoxy-D-ribose in DNA; D-ribose in RNA (β-furanose)'],
          ['Nucleoside', 'Sugar + base (joined at C1′)'],
          ['Nucleotide', 'Sugar + base + phosphate (phosphate usually at C5′)'],
          ['Phosphodiester link', 'Joins 5′−OH of one nucleotide to 3′−OH of the next'],
          ['Central dogma', 'DNA → RNA → protein']
        ],
        rx: [
          ['Base + pentose → nucleoside + H₂O', 'Base joined at C1′ of the sugar (N-glycosidic link)'],
          ['Nucleoside + H₃PO₄ → nucleotide + H₂O', 'Phosphate esterified at the 5′−OH'],
          ['Nucleic acid + H₂O (controlled hydrolysis) → nucleotides → bases + pentose + H₃PO₄', 'Hydrolysis shows the composition']
        ],
        ex: [
          ['Distinguish a nucleoside from a nucleotide with an example.', 'A <b>nucleoside</b> is a nitrogenous base joined to a pentose sugar (sugar + base), e.g. adenosine (adenine + ribose). A <b>nucleotide</b> is a nucleoside with a phosphate group on the sugar, usually at C5′ (phosphate + sugar + base), e.g. adenosine monophosphate (AMP).'],
          ['What linkages hold the monomers of DNA together?', 'The nucleotides are joined by <b>phosphodiester linkages</b>: a phosphate group forms an ester with the 3′−OH of one deoxyribose and the 5′−OH of the next, making the sugar-phosphate backbone. (The two strands are held together by hydrogen bonds between bases.)']
        ],
        rules: [['Nucleo-S-ide: Sugar and base only; nucleo-T-ide adds a phosphaTe.', 'The extra letter reminds you of the extra phosphate.'], ['Purines are the big ones (A, G); pyrimidines the small ones (C, T, U).', 'A purine always pairs with a pyrimidine in DNA.']],
        hooks: [['“Pure As Gold”: purines are A and G', 'The rest, C, T, U, are pyrimidines.'], ['T in DNA, U in RNA', 'Thymine is replaced by uracil in RNA.']],
        mist: ['Saying DNA contains ribose. It contains 2′-deoxyribose.', 'Writing “thiamine” for thymine. Thiamine is vitamin B₁; thymine is the DNA base.', 'Calling a nucleoside a sugar + phosphate.'],
        board: 'One-mark questions (sugars in RNA and DNA; pyrimidine bases in DNA; central dogma) and 2-mark questions (linkages in DNA; nucleoside versus nucleotide).',
        ask: ['1 mark: the sugar component of RNA and DNA', '1 mark: pyrimidine bases present in DNA', '2 marks: what linkages hold the monomers of DNA together?', '2 marks: differentiate a nucleoside and a nucleotide']
      },
      {
        id: 'dna', icon: '🧬', name: 'DNA double helix, types of RNA and functions of nucleic acids', sec: '14.5.2, 14.5.3 and 14.5.4',
        idea: '<p><b>Double helix (14.5.2).</b> Using X-ray diffraction pictures from Rosalind Franklin and Maurice Wilkins, <b>Watson and Crick (1953)</b> proposed that DNA is made of <b>two polynucleotide strands</b> wound round a common axis as a <b>right-handed double helix</b>.</p><ul><li>The two strands are <b>antiparallel</b>: one runs 5′ → 3′ and the other 3′ → 5′.</li><li>The sugar-phosphate backbones are on the <b>outside</b>; the bases are stacked <b>inside</b>, at right angles to the axis.</li><li>The bases on the two strands pair by <b>hydrogen bonds</b> in a fixed way (<b>complementary base pairing</b>): <b>adenine with thymine (A=T), joined by two hydrogen bonds</b>, and <b>guanine with cytosine (G≡C), joined by three hydrogen bonds</b>. A purine always pairs with a pyrimidine, which keeps the width of the helix constant.</li><li>Adjacent base pairs are <b>3.4 Å</b> apart; the book gives about <b>10.5 base pairs per turn</b> and a pitch of about <b>36 Å</b>.</li><li>The helix is held together by hydrogen bonding between pairs and, mainly, by <b>stacking interactions</b> between the flat bases.</li></ul><p>Because pairing is fixed, the sequence of one strand decides the other: for 5′-ATGCTTGA-3′ the complementary strand is 3′-TACGAACT-5′. In double-stranded DNA the amount of A equals T and G equals C.</p><p><b>Types of RNA (14.5.3).</b> RNA is usually a single strand containing ribose and uracil. Cells contain up to about eight times as much RNA as DNA. Three types:</p><ul><li><b>Ribosomal RNA (rRNA)</b>: the most abundant; with proteins it makes up the ribosomes (about 60% RNA, 40% protein), where proteins are made.</li><li><b>Messenger RNA (mRNA)</b>: present in small amounts and short-lived; single-stranded; copied from DNA (transcription), it carries the genetic message to the ribosomes for protein synthesis (translation).</li><li><b>Transfer RNA (tRNA)</b>: the smallest nucleic acid (73 to 94 nucleotides); it carries specific amino acids to the ribosome.</li></ul><p><b>Functions (14.5.4).</b> DNA stores the genetic information and passes it to new cells by replication; RNA directs protein synthesis. Nucleotides also act as energy carriers (<b>ATP</b>), parts of enzyme cofactors (coenzyme A, NAD⁺, FAD) and chemical messengers (<b>cyclic AMP</b>).</p><p><b>DNA fingerprinting</b> (Sir Alec Jeffreys, 1984): DNA from a sample is cut by restriction enzymes, the fragments are separated by size by gel electrophoresis, transferred to a nylon sheet (blotting), and shown up with radioactive probes (autoradiography). The band pattern is different for every person except identical twins, so it is used in forensic work and to settle parentage.</p>',
        fig: FIG_DNA, cap: 'Two antiparallel strands with sugar-phosphate backbones outside and complementary bases inside: A pairs with T by two H-bonds, G with C by three.',
        f: [
          ['Double helix', 'Two antiparallel strands, right-handed, Watson and Crick (1953)'],
          ['Base pairing', 'A=T (2 H-bonds), G≡C (3 H-bonds); purine with pyrimidine'],
          ['Dimensions (book)', '3.4 Å between base pairs; about 10.5 pairs per turn; pitch about 36 Å'],
          ['Stability', 'H-bonds between pairs and base-stacking interactions (stacking the larger share)'],
          ['rRNA', 'Most abundant; in ribosomes, the site of protein synthesis'],
          ['mRNA', 'Copied from DNA; carries the message to ribosomes; short-lived'],
          ['tRNA', 'Smallest (73 to 94 nucleotides); brings amino acids to ribosomes'],
          ['Other roles of nucleotides', 'ATP (energy), coenzyme A, NAD⁺, FAD (cofactors), cyclic AMP (messenger)']
        ],
        ex: [
          ['Write the complementary strand for the DNA sequence 5′-ATGCTTGA-3′.', 'Pair A with T, T with A, G with C, C with G, and run the new strand the other way: <b>3′-TACGAACT-5′</b>.'],
          ['Give three differences between DNA and RNA.', '(1) Sugar: DNA has 2′-deoxyribose; RNA has ribose.<br>(2) Bases: DNA has thymine; RNA has uracil in its place (A, G, C are common).<br>(3) Structure: DNA is a double-stranded helix; RNA is usually single-stranded.<br>(4) Function: DNA stores genetic information and replicates; RNA carries out protein synthesis.<br>(5) DNA is found mainly in the nucleus; RNA mostly in the cytoplasm.'],
          ['A double-stranded DNA sample contains 30% adenine. What are the percentages of thymine, guanine and cytosine?', 'A pairs with T, so T = A = 30%. Together A + T = 60%, leaving 40% for G + C. G pairs with C, so <b>G = C = 20%</b> each. Answer: T 30%, G 20%, C 20%.']
        ],
        rules: [['Two for AT, three for GC.', 'The G≡C pair is held more strongly, so DNA rich in G and C needs more heat to separate its strands.'], ['Antiparallel: write the complementary strand with 3′ and 5′ swapped.', 'Without the end labels the answer is incomplete.']],
        hooks: [['“AT Two, GC Three”', 'Number of hydrogen bonds in each base pair.'], ['m for message, t for transfer, r for ribosome', 'The three types of RNA by their jobs.']],
        mist: ['Joining A with C or G with T.', 'Saying the two strands run in the same direction.', 'Calling mRNA the most abundant RNA. rRNA is the most abundant; tRNA is the smallest.'],
        board: 'A frequent 3-mark or 5-mark part: explain the double helix structure of DNA, or differences between DNA and RNA. One-mark: complementary strand of a given sequence; central dogma. 2-mark: types of RNA.',
        ask: ['1 mark: the complementary strand of ATGCTTGA', '2 marks: what types of RNA are found in cells?', '3 marks: give three differences between DNA and RNA', '5 marks: describe the double helix structure of DNA'],
        lab: 'biocalc'
      },
      {
        id: 'hormones', icon: '📡', name: 'Hormones', sec: '14.6',
        idea: '<p>A <b>hormone</b> is an organic substance (for example a peptide or a steroid) that is secreted by one tissue, passes into the blood stream or nearby fluid, and produces a physiological response in other tissues. Hormones are <b>intercellular signalling molecules</b>: chemical messengers that control growth, metabolism, reproduction and the balance of the body.</p><p>They are made mainly by the <b>endocrine (ductless) glands</b>: the pituitary, pineal, thymus, thyroid, adrenal glands and pancreas, together with the testes in men and the ovaries in women.</p><p><b>Chemical types.</b> Many hormones are <b>proteins or peptides</b> (insulin, glucagon); some are <b>steroids</b> (estrogen, androgens such as testosterone, cortisol); some are derived from single amino acids (epinephrine, also called adrenaline, and thyroxine come from tyrosine). The textbook lists epinephrine with insulin under protein hormones; strictly, epinephrine is a small molecule made from the amino acid tyrosine, so if asked for a protein hormone, insulin is the safe example.</p><p><b>By where they act:</b></p><ul><li><b>Endocrine hormones</b> travel in the blood and act on <b>distant</b> target cells: insulin, epinephrine.</li><li><b>Paracrine hormones</b> act on <b>nearby</b> cells: interleukin-1 (IL-1).</li><li><b>Autocrine hormones</b> act on the <b>same cell</b> that released them: interleukin-2 (IL-2), a protein growth factor of immune cells.</li></ul><div class="oc-scroll"><table class="oc-tbl"><tr><th>Hormone</th><th>Gland</th><th>Main action</th></tr><tr><td>Insulin (protein)</td><td>Pancreas (β-cells)</td><td>Lowers blood glucose; too little causes diabetes mellitus</td></tr><tr><td>Glucagon (peptide)</td><td>Pancreas (α-cells)</td><td>Raises blood glucose (breaks down glycogen)</td></tr><tr><td>Epinephrine (adrenaline)</td><td>Adrenal medulla</td><td>“Fight or flight”: raises heart rate and blood glucose</td></tr><tr><td>Thyroxine</td><td>Thyroid</td><td>Controls the rate of metabolism; iodine deficiency causes goitre</td></tr><tr><td>Estrogen, testosterone (steroids)</td><td>Ovary, testes</td><td>Sex characteristics and reproduction</td></tr></table></div><p>Insulin and glucagon work as a pair to keep blood glucose in a narrow range, an example of the messenger role of proteins mentioned in 14.2.8.</p>',
        fig: FIG_HORM, cap: 'Endocrine hormones travel in the blood to distant cells; paracrine hormones act on neighbours; autocrine hormones act on the cell that made them.',
        f: [
          ['Hormone', 'Organic substance secreted by one tissue that causes a response in another; an intercellular signalling molecule'],
          ['Endocrine glands', 'Pituitary, pineal, thymus, thyroid, adrenal, pancreas; testes and ovaries'],
          ['Chemical types', 'Proteins and peptides (insulin, glucagon), steroids (estrogen, androgen), amino acid derivatives (epinephrine, thyroxine)'],
          ['Endocrine', 'Acts on distant cells through the blood: insulin, epinephrine'],
          ['Paracrine', 'Acts on nearby cells: interleukin-1'],
          ['Autocrine', 'Acts on the cell that secreted it: interleukin-2'],
          ['Insulin', 'Protein hormone from the pancreas; lowers blood glucose']
        ],
        ex: [
          ['What are hormones? Give examples.', 'Hormones are organic substances, such as peptides or steroids, secreted by one tissue (an endocrine gland) into the blood, that produce a physiological response in other tissues: they are chemical messengers. Examples: insulin and glucagon (pancreas), epinephrine (adrenal), thyroxine (thyroid), estrogen and testosterone (sex hormones).'],
          ['Distinguish endocrine, paracrine and autocrine hormones with one example each.', 'Endocrine: carried by blood to act on distant target cells, e.g. insulin. Paracrine: act on cells near the secreting cell, e.g. interleukin-1. Autocrine: act on the very cell that secreted them, e.g. interleukin-2.']
        ],
        rules: [['Insulin is chemically a protein.', 'A common one-mark question; estrogen and testosterone are steroids.'], ['Hormones are made in the body; vitamins are not.', 'The basic difference asked in 2-mark questions.']],
        hooks: [['Endo far, Para near, Auto self', 'Where each type of hormone acts.'], ['Insulin In (glucose goes into cells), Glucagon Gone (glucose released)', 'The opposite actions of the two pancreatic hormones.']],
        mist: ['Calling insulin a steroid or a vitamin.', 'Saying hormones are supplied by food. They are made by endocrine glands.', 'Mixing paracrine (nearby cells) with autocrine (same cell).'],
        board: 'Usually a one-mark question (insulin is chemically a ...) or a 2-mark question (what are hormones, give examples; hormones versus vitamins).',
        ask: ['1 mark: insulin is chemically a', '2 marks: what are hormones? Give examples', '2 marks: give two differences between hormones and vitamins']
      }
    ],
    sheet: [
      {
        h: 'Reactions of glucose and what they prove', head: ['Reagent and condition', 'Product', 'What it shows'],
        rows: [
          ['HI + red P, 373 K, prolonged heating', 'n-hexane (with 2-iodohexane)', 'Six C in a straight chain'],
          ['NH₂OH', 'Glucose oxime', 'Carbonyl group'],
          ['HCN', 'Glucose cyanohydrin', 'Carbonyl group'],
          ['Br₂ water (mild oxidant)', 'Gluconic acid, HOCH₂(CHOH)₄COOH', 'The carbonyl is −CHO'],
          ['Conc. HNO₃ (strong oxidant)', 'Glucaric (saccharic) acid, HOOC(CHOH)₄COOH', '−CH₂OH at C6'],
          ['Acetic anhydride', 'Glucose pentaacetate', 'Five −OH groups'],
          ['Tollens’ reagent', 'Silver mirror', 'Reducing sugar (−CHO)'],
          ['Fehling’s solution', 'Red Cu₂O', 'Reducing sugar (−CHO)'],
          ['Schiff’s reagent, NaHSO₃', 'No reaction', 'Cyclic (hemiacetal) structure'],
          ['HCN, then hydrolysis, then HI + red P', 'Heptanoic acid', 'Straight chain, C=O at C1']
        ]
      },
      {
        h: 'Sugars at a glance', head: ['Sugar', 'Units and link', 'Reducing?'],
        rows: [
          ['Glucose', 'Aldohexose; pyranose ring; α +112°, β +18.7°, equilibrium +52.5°', 'Yes'],
          ['Fructose', 'Ketohexose; furanose ring; −92° at equilibrium', 'Yes'],
          ['Sucrose', 'α-D-glucose C1 to β-D-fructose C2; +66.6°', 'No'],
          ['Maltose', 'Two α-D-glucose, α(1→4)', 'Yes'],
          ['Lactose', 'β-D-galactose C1 to glucose C4, β(1→4)', 'Yes'],
          ['Amylose', 'α(1→4), unbranched, about 20% of starch, blue with I₂', 'No (non-sugar)'],
          ['Amylopectin', 'α(1→4) + α(1→6) branch every 24 to 30 units, about 80%, purple with I₂', 'No (non-sugar)'],
          ['Cellulose', 'β(1→4), unbranched', 'No (non-sugar)'],
          ['Glycogen', 'Like amylopectin, branch every 8 to 14 units', 'No (non-sugar)']
        ]
      },
      {
        h: 'Proteins, enzymes and nucleic acids', head: ['Term', 'Key fact'],
        rows: [
          ['Zwitterion', 'H₃N⁺−CHR−COO⁻; net charge zero at the isoelectric point'],
          ['Essential amino acids', 'PVT TIM HALL: Phe, Val, Thr, Trp, Ile, Met, His, Arg, Leu, Lys'],
          ['Peptide bond', '−CO−NH−; n amino acids give n − 1 peptide bonds and lose n − 1 H₂O'],
          ['Protein structure', 'Primary (sequence), secondary (α-helix 3.6 residues per turn, β-sheet), tertiary (3D fold), quaternary (subunits)'],
          ['Denaturation', 'Heat, urea, pH, ionic strength; 2°, 3°, 4° lost, 1° kept, activity lost'],
          ['Enzyme action', 'E + S ⇌ [ES] → E + P; lower activation energy; specific'],
          ['Nucleoside, nucleotide', 'Sugar + base; sugar + base + phosphate'],
          ['DNA', '2′-deoxyribose; A, G, C, T; double helix; A=T (2 H-bonds), G≡C (3)'],
          ['RNA', 'Ribose; A, G, C, U; single strand; rRNA, mRNA, tRNA'],
          ['Hormones', 'Endocrine (distant), paracrine (nearby), autocrine (same cell)']
        ]
      },
      {
        h: 'Vitamins', head: ['Vitamin', 'Deficiency disease', 'Solubility'],
        rows: [
          ['A (retinol)', 'Night blindness, xerophthalmia', 'Fat'],
          ['D (calciferol)', 'Rickets, osteomalacia', 'Fat'],
          ['E (tocopherol)', 'Fragile red cells, muscular weakness', 'Fat'],
          ['K (phylloquinone)', 'Delayed blood clotting', 'Fat'],
          ['B₁ (thiamine)', 'Beri-beri', 'Water'],
          ['B₂ (riboflavin)', 'Cheilosis, digestive disorders', 'Water'],
          ['B₃ (niacin)', 'Pellagra', 'Water'],
          ['B₆ (pyridoxine)', 'Convulsions', 'Water'],
          ['B₉ (folic acid)', 'Megaloblastic anaemia', 'Water'],
          ['B₁₂ (cyanocobalamin)', 'Pernicious anaemia', 'Water'],
          ['C (ascorbic acid)', 'Scurvy', 'Water']
        ]
      },
      {
        h: 'Formulas used in problems', head: ['Quantity', 'Formula'],
        rows: [
          ['Specific rotation', '$[\\alpha] = \\frac{\\alpha_{obs}}{l\\times c}$ (l in dm, c in g mL⁻¹)'],
          ['Rotation of a mixture', '$[\\alpha]_{mix} = x_1[\\alpha]_1 + x_2[\\alpha]_2$ (mass fractions)'],
          ['Optical isomers', '$2^n$ for n different chiral carbons'],
          ['Molar mass of a peptide', '$M = \\sum M_{amino\\,acids} - 18(n-1)$'],
          ['Base pairing in DNA', '%A = %T, %G = %C, so %G = (100 − 2 × %A)/2'],
          ['Length of DNA', 'Length = number of base pairs × 0.34 nm']
        ]
      }
    ],
    labs: [
      {
        id: 'redsort', icon: '🧪', title: 'Reducing or non-reducing sugar?', desc: 'Sort each carbohydrate by whether it reduces Tollens’ reagent and Fehling’s solution. The reason appears after each answer.', type: 'sort',
        cats: ['Reducing sugar', 'Non-reducing'],
        items: [
          ['Glucose', 0, 'An aldose: the ring opens to give a free −CHO group, which reduces Tollens and Fehling.'],
          ['Fructose', 0, 'A ketose, yet reducing: in alkaline solution it changes partly into aldoses, and its α-hydroxy ketone group is easily oxidised.'],
          ['Galactose', 0, 'A monosaccharide (aldohexose, the C4 epimer of glucose); every monosaccharide is reducing.'],
          ['Ribose', 0, 'An aldopentose with a free hemiacetal carbon: reducing, like all monosaccharides.'],
          ['Maltose', 0, 'α(1→4) link: the C1 of the second glucose unit is a free hemiacetal.'],
          ['Lactose', 0, 'β(1→4) link from galactose C1 to glucose C4: the glucose C1 is free.'],
          ['Invert sugar', 0, 'An equimolar mixture of glucose and fructose, both reducing, although the sucrose it came from is not.'],
          ['Sucrose', 1, 'Glucose C1 is linked to fructose C2: both anomeric carbons are tied up, so no ring can open.'],
          ['Starch', 1, 'A polysaccharide: only one free reducing end among thousands of units, so it does not give the tests; it is a non-sugar.'],
          ['Cellulose', 1, 'A polysaccharide of β-glucose units; it does not reduce Tollens or Fehling.'],
          ['Glycogen', 1, 'A highly branched polysaccharide: practically non-reducing.']
        ]
      },
      {
        id: 'vitsort', icon: '🥕', title: 'Vitamin to deficiency disease', desc: 'Match each disease, chemical name or fact to its vitamin. The reason appears after each answer.', type: 'sort',
        cats: ['Vitamin A', 'Vitamin B group', 'Vitamin C', 'Vitamin D', 'Vitamin K'],
        items: [
          ['Night blindness', 0, 'Vitamin A (retinol) is needed for the light-sensitive pigment of the eye.'],
          ['Xerophthalmia (dry, hardened cornea)', 0, 'A severe result of vitamin A deficiency.'],
          ['Retinol', 0, 'The chemical name of vitamin A; sources are fish liver oil and carrots.'],
          ['Beri-beri', 1, 'Deficiency of vitamin B₁, thiamine.'],
          ['Pellagra', 1, 'Deficiency of vitamin B₃, niacin.'],
          ['Pernicious anaemia', 1, 'Deficiency of vitamin B₁₂, cyanocobalamin.'],
          ['Contains cobalt', 1, 'Vitamin B₁₂ is the only vitamin with a metal atom (cobalt).'],
          ['Cheilosis (cracks at the corners of the mouth)', 1, 'Deficiency of vitamin B₂, riboflavin.'],
          ['Scurvy', 2, 'Deficiency of vitamin C, ascorbic acid.'],
          ['Bleeding, spongy gums', 2, 'A sign of scurvy: vitamin C is needed to make collagen.'],
          ['Ascorbic acid, in amla and citrus fruits', 2, 'The chemical name of vitamin C and its best sources.'],
          ['Rickets', 3, 'Vitamin D deficiency in children: soft, bent bones.'],
          ['Osteomalacia', 3, 'Vitamin D deficiency in adults: soft bones.'],
          ['Made in the skin in sunlight', 3, 'Sunlight on the skin produces vitamin D (calciferol).'],
          ['Delayed blood clotting', 4, 'Vitamin K (phylloquinone) is needed to make clotting factors.'],
          ['Phylloquinone, in green leafy vegetables', 4, 'The chemical name of vitamin K and its main source.']
        ]
      },
      {
        id: 'protorder', icon: '🧶', title: 'Build a protein, level by level', desc: 'Put the steps from a single amino acid to a working protein with subunits in the right order.', type: 'order',
        items: [
          'α-Amino acid, H₂N−CHR−COOH: the monomer',
          'Two amino acids join by a peptide bond, −CO−NH−, losing water: a dipeptide',
          'Primary structure: a long polypeptide with a definite sequence of amino acids',
          'Secondary structure: the backbone coils into an α-helix or forms β-pleated sheets, held by C=O···H−N hydrogen bonds',
          'Tertiary structure: the whole chain folds into a 3D shape held by disulphide bridges, ionic links, H-bonds and hydrophobic forces',
          'Quaternary structure: two or more folded chains (subunits) come together, as in haemoglobin with four chains'
        ],
        done: 'Correct. Denaturation undoes the last three levels; only the primary structure (the peptide bonds) survives.'
      },
      {
        id: 'biocalc', icon: '🔢', title: 'Biomolecules calculator', desc: 'Fresh numbers each time: specific rotation, mutarotation mixtures, sucrose hydrolysis, peptide molar mass, DNA base composition and length, and the number of optical isomers.', type: 'calc',
        gens: [
          { name: 'Observed rotation', gen: function (R) {
            var s = R.pick([['glucose (equilibrium mixture)', 52.5], ['sucrose', 66.6], ['fructose (equilibrium mixture)', -92.4], ['α-D-glucose (freshly dissolved)', 112], ['β-D-glucose (freshly dissolved)', 18.7]]), l = R.pick([1, 2, 2, 1.5]), c = R.pick([0.04, 0.05, 0.08, 0.1, 0.12, 0.15, 0.2]), a = s[1] * l * c;
            return { q: 'A solution of <b>' + s[0] + '</b> ([α] = ' + sgn(s[1], 1) + '°) contains <b>' + c + ' g mL⁻¹</b> and is placed in a polarimeter tube <b>' + l + ' dm</b> long. Find the observed angle of rotation in degrees (use − for laevorotation).', ans: a, unit: '°', dp: 2,
              steps: '$[\\alpha] = \\frac{\\alpha_{obs}}{l\\times c}$, so $\\alpha_{obs} = [\\alpha]\\times l\\times c$<br>= ' + sgn(s[1], 1) + ' × ' + l + ' × ' + c + ' = <b>' + sgn(a, 2) + '°</b>.' }; } },
          { name: 'Specific rotation from a reading', gen: function (R) {
            var s = R.pick([['glucose', 52.5], ['sucrose', 66.6], ['fructose', -92.4]]), l = R.pick([1, 2]), c = R.pick([0.05, 0.08, 0.1, 0.12, 0.15, 0.2]), a = Math.round(s[1] * l * c * 100) / 100, sp = a / (l * c);
            return { q: 'An unknown sugar solution of concentration <b>' + c + ' g mL⁻¹</b> in a <b>' + l + ' dm</b> tube gives an observed rotation of <b>' + sgn(a, 2) + '°</b> after it stops changing. Find its specific rotation, and say which sugar it could be (glucose +52.5°, sucrose +66.6°, fructose −92.4°).', ans: sp, unit: '°', dp: 1, tol: 0.01,
              steps: '$[\\alpha] = \\frac{\\alpha_{obs}}{l\\times c}$ = ' + sgn(a, 2) + ' / (' + l + ' × ' + c + ') = <b>' + sgn(sp, 1) + '°</b>.<br>This matches <b>' + s[0] + '</b>.' }; } },
          { name: 'Rotation of an α/β glucose mixture', gen: function (R) {
            var pa = R.pick([10, 20, 25, 30, 36, 40, 50, 60, 70, 75, 80, 90]), r = (pa * 112 + (100 - pa) * 18.7) / 100;
            return { q: 'At one moment during mutarotation, a glucose solution contains <b>' + pa + '% α-D-glucose</b> ([α] = +112°) and <b>' + (100 - pa) + '% β-D-glucose</b> ([α] = +18.7°). Ignoring the open chain, find the specific rotation of the solution.', ans: r, unit: '°', dp: 2,
              steps: '$[\\alpha]_{mix} = x_\\alpha(112) + x_\\beta(18.7)$<br>= ' + fm(pa / 100, 2) + ' × 112 + ' + fm((100 - pa) / 100, 2) + ' × 18.7<br>= ' + fm(pa * 1.12, 2) + ' + ' + fm((100 - pa) * 0.187, 3) + ' = <b>+' + fm(r, 2) + '°</b>.' + (pa === 36 ? '<br>This is the equilibrium mixture (about 36% α), so the value is the familiar +52.5°.' : '') }; } },
          { name: 'Percentage of α from the rotation', gen: function (R) {
            var r = R.pick([30, 40, 45, 52.5, 60, 70, 80, 95, 100]), x = (r - 18.7) / (112 - 18.7) * 100;
            return { q: 'A glucose solution (a mixture of α-form, +112°, and β-form, +18.7°, ignoring the open chain) has a specific rotation of <b>+' + r + '°</b>. Find the percentage of the α-form.', ans: x, unit: '% α', dp: 1, tol: 0.01,
              steps: 'Let x = fraction of α. $112x + 18.7(1 - x) = ' + r + '$<br>$93.3x = ' + fm(r - 18.7, 1) + '$, so x = ' + fm(r - 18.7, 1) + ' / 93.3 = ' + fm(x / 100, 4) + '.<br>Percentage of α = <b>' + fm(x, 1) + '%</b> (β = ' + fm(100 - x, 1) + '%).' }; } },
          { name: 'Glucose from sucrose', gen: function (R) {
            var m = R.pick([17.1, 34.2, 68.4, 85.5, 171, 342, 513, 684]), n = m / 342, g = n * 180;
            return { q: 'Find the mass of glucose formed by complete hydrolysis of <b>' + m + ' g</b> of sucrose (C = 12, H = 1, O = 16).', ans: g, unit: 'g', dp: 1,
              steps: 'M(C₁₂H₂₂O₁₁) = 12 × 12 + 22 × 1 + 11 × 16 = 342 g mol⁻¹; M(C₆H₁₂O₆) = 180 g mol⁻¹.<br>C₁₂H₂₂O₁₁ + H₂O → C₆H₁₂O₆ (glucose) + C₆H₁₂O₆ (fructose): 1 mol sucrose gives 1 mol glucose.<br>Moles of sucrose = ' + m + ' / 342 = ' + fm(n, 3) + ' mol.<br>Mass of glucose = ' + fm(n, 3) + ' × 180 = <b>' + fm(g, 1) + ' g</b> (and the same mass of fructose).' }; } },
          { name: 'Molar mass of a peptide', gen: function (R) {
            var A = [['Gly', 75], ['Ala', 89], ['Ser', 105], ['Val', 117], ['Cys', 121], ['Leu', 131], ['Asp', 133], ['Lys', 146], ['Glu', 147], ['Phe', 165]], k = R.int(2, 5), seq = [], sum = 0;
            for (var i = 0; i < k; i++) { var a = R.pick(A); seq.push(a); sum += a[1]; }
            var M = sum - 18 * (k - 1), names = ['', '', 'dipeptide', 'tripeptide', 'tetrapeptide', 'pentapeptide'];
            return { q: 'Find the molar mass of the ' + names[k] + ' <b>' + seq.map(function (a) { return a[0]; }).join('-') + '</b>. Molar masses (g mol⁻¹): ' + seq.map(function (a) { return a[0] + ' ' + a[1]; }).filter(function (v, j, arr) { return arr.indexOf(v) === j; }).join(', ') + '; water 18.', ans: M, unit: 'g mol⁻¹', dp: 0, tol: 0.001,
              steps: 'Sum of the amino acids = ' + seq.map(function (a) { return a[1]; }).join(' + ') + ' = ' + sum + '.<br>' + k + ' amino acids form ' + (k - 1) + ' peptide bond' + (k > 2 ? 's' : '') + ', losing ' + (k - 1) + ' H₂O = ' + 18 * (k - 1) + ' g mol⁻¹.<br>Molar mass = ' + sum + ' − ' + 18 * (k - 1) + ' = <b>' + M + ' g mol⁻¹</b>.' }; } },
          { name: 'DNA base composition', gen: function (R) {
            var b = R.pick(['A', 'T', 'G', 'C']), p = R.int(12, 38), pair = { A: 'T', T: 'A', G: 'C', C: 'G' }[b], other = (100 - 2 * p) / 2, o1 = (b === 'A' || b === 'T') ? 'G' : 'A', o2 = { A: 'T', G: 'C' }[o1];
            return { q: 'A sample of double-stranded DNA contains <b>' + p + '% ' + { A: 'adenine', T: 'thymine', G: 'guanine', C: 'cytosine' }[b] + '</b>. What percentage of its bases is ' + { A: 'adenine', T: 'thymine', G: 'guanine', C: 'cytosine' }[o1] + '?', ans: other, unit: '%', dp: 1,
              steps: 'Base pairing: A pairs with T and G with C, so %' + pair + ' = %' + b + ' = ' + p + '%.<br>' + b + ' + ' + pair + ' = ' + 2 * p + '%, leaving 100 − ' + 2 * p + ' = ' + (100 - 2 * p) + '% for ' + o1 + ' + ' + o2 + '.<br>%' + o1 + ' = %' + o2 + ' = ' + (100 - 2 * p) + ' / 2 = <b>' + fm(other, 1) + '%</b>.' }; } },
          { name: 'Length of a DNA molecule', gen: function (R) {
            var N = R.pick([210, 420, 1050, 2100, 4200, 10500, 21000]), L = N * 0.34, t = N / 10.5;
            return { q: 'A DNA double helix has <b>' + N + ' base pairs</b>. Using the textbook values (3.4 Å between base pairs, about 10.5 base pairs per turn), find its length in nanometres. (1 nm = 10 Å)', ans: L, unit: 'nm', dp: 1,
              steps: 'Length = number of base pairs × 3.4 Å = ' + N + ' × 3.4 = ' + fm(N * 3.4, 0) + ' Å = <b>' + fm(L, 1) + ' nm</b>.<br>Number of turns = ' + N + ' / 10.5 = ' + fm(t, 0) + ' turns.' }; } },
          { name: 'Number of optical isomers', gen: function (R) {
            var s = R.pick([['an aldotriose (glyceraldehyde)', 1, 'C2'], ['an aldotetrose', 2, 'C2 and C3'], ['an aldopentose (open chain)', 3, 'C2 to C4'], ['an aldohexose (open chain)', 4, 'C2 to C5'], ['a ketohexose (open chain)', 3, 'C3 to C5'], ['a ketopentose (open chain)', 2, 'C3 and C4'], ['the pyranose ring of an aldohexose', 5, 'C1 to C5']]);
            return { q: 'How many optical isomers are possible for <b>' + s[0] + '</b>?', ans: Math.pow(2, s[1]), unit: 'isomers', dp: 0, tol: 0.001,
              steps: 'Chiral carbons: ' + s[2] + ', so n = ' + s[1] + '.<br>Number of optical isomers = $2^{' + s[1] + '}$ = <b>' + Math.pow(2, s[1]) + '</b>.' }; } }
        ]
      },
      {
        id: 'biobal', icon: '⚖️', title: 'Balance the biomolecule equations', desc: 'Balance hydrolysis, oxidation, reduction, esterification, saponification and peptide-forming reactions. Count each element on both sides.', type: 'balance',
        eqs: [
          { s: [['C₁₂H₂₂O₁₁ (sucrose)', { C: 12, H: 22, O: 11 }], ['H₂O', { H: 2, O: 1 }]], p: [['C₆H₁₂O₆ (glucose)', { C: 6, H: 12, O: 6 }], ['C₆H₁₂O₆ (fructose)', { C: 6, H: 12, O: 6 }]], ans: [1, 1, 1, 1], note: 'Inversion of cane sugar: dilute acid or invertase.' },
          { s: [['C₁₂H₂₂O₁₁ (maltose)', { C: 12, H: 22, O: 11 }], ['H₂O', { H: 2, O: 1 }]], p: [['C₆H₁₂O₆ (glucose)', { C: 6, H: 12, O: 6 }]], ans: [1, 1, 2], note: 'Maltose gives two glucose units (maltase).' },
          { s: [['C₆H₁₂O₆', { C: 6, H: 12, O: 6 }], ['HI', { H: 1, I: 1 }]], p: [['C₆H₁₄ (n-hexane)', { C: 6, H: 14 }], ['H₂O', { H: 2, O: 1 }], ['I₂', { I: 2 }]], ans: [1, 14, 1, 6, 7], note: 'HI and red P, prolonged heating: proof of the straight chain.' },
          { s: [['C₆H₁₂O₆', { C: 6, H: 12, O: 6 }], ['Br₂', { Br: 2 }], ['H₂O', { H: 2, O: 1 }]], p: [['C₆H₁₂O₇ (gluconic acid)', { C: 6, H: 12, O: 7 }], ['HBr', { H: 1, Br: 1 }]], ans: [1, 1, 1, 1, 2], note: 'Bromine water oxidises −CHO to −COOH.' },
          { s: [['C₆H₁₂O₆', { C: 6, H: 12, O: 6 }], ['(CH₃CO)₂O', { C: 4, H: 6, O: 3 }]], p: [['C₁₆H₂₂O₁₁ (pentaacetate)', { C: 16, H: 22, O: 11 }], ['CH₃COOH', { C: 2, H: 4, O: 2 }]], ans: [1, 5, 1, 5], note: 'Acetylation of the five −OH groups.' },
          { s: [['C₆H₁₂O₆', { C: 6, H: 12, O: 6 }]], p: [['C₂H₅OH', { C: 2, H: 6, O: 1 }], ['CO₂', { C: 1, O: 2 }]], ans: [1, 2, 2], note: 'Alcoholic fermentation by the enzyme zymase (yeast).' },
          { s: [['C₆H₁₂O₆', { C: 6, H: 12, O: 6 }], ['O₂', { O: 2 }]], p: [['CO₂', { C: 1, O: 2 }], ['H₂O', { H: 2, O: 1 }]], ans: [1, 6, 6, 6], note: 'Oxidation of glucose in respiration: the source of energy.' },
          { s: [['C₂H₅NO₂ (glycine)', { C: 2, H: 5, N: 1, O: 2 }], ['C₃H₇NO₂ (alanine)', { C: 3, H: 7, N: 1, O: 2 }]], p: [['C₅H₁₀N₂O₃ (Gly-Ala)', { C: 5, H: 10, N: 2, O: 3 }], ['H₂O', { H: 2, O: 1 }]], ans: [1, 1, 1, 1], note: 'One peptide bond, one water molecule lost.' },
          { s: [['C₂H₅NO₂ (glycine)', { C: 2, H: 5, N: 1, O: 2 }]], p: [['C₆H₁₁N₃O₄ (Gly-Gly-Gly)', { C: 6, H: 11, N: 3, O: 4 }], ['H₂O', { H: 2, O: 1 }]], ans: [3, 1, 2], note: 'A tripeptide has two peptide bonds.' },
          { s: [['C₃H₈O₃ (glycerol)', { C: 3, H: 8, O: 3 }], ['C₁₈H₃₆O₂ (stearic acid)', { C: 18, H: 36, O: 2 }]], p: [['C₅₇H₁₁₀O₆ (tristearin)', { C: 57, H: 110, O: 6 }], ['H₂O', { H: 2, O: 1 }]], ans: [1, 3, 1, 3], note: 'Formation of a triglyceride (fat).' },
          { s: [['C₅₇H₁₁₀O₆ (tristearin)', { C: 57, H: 110, O: 6 }], ['NaOH', { Na: 1, O: 1, H: 1 }]], p: [['C₃H₈O₃ (glycerol)', { C: 3, H: 8, O: 3 }], ['C₁₇H₃₅COONa (soap)', { C: 18, H: 35, O: 2, Na: 1 }]], ans: [1, 3, 1, 3], note: 'Saponification of a fat.' }
        ]
      },
      {
        id: 'aminosort', icon: '🍳', title: 'Essential or non-essential amino acid?', desc: 'Sort the amino acids as the textbook does: essential ones must come from the diet; non-essential ones are made in the body.', type: 'sort',
        cats: ['Essential (from the diet)', 'Non-essential (made in the body)'],
        items: [
          ['Phenylalanine (Phe)', 0, 'The P of PVT TIM HALL.'],
          ['Valine (Val)', 0, 'The V of PVT TIM HALL.'],
          ['Threonine (Thr)', 0, 'The first T of PVT TIM HALL.'],
          ['Tryptophan (Trp)', 0, 'The second T of PVT TIM HALL.'],
          ['Isoleucine (Ile)', 0, 'The I of PVT TIM HALL.'],
          ['Methionine (Met)', 0, 'The M of PVT TIM HALL.'],
          ['Histidine (His)', 0, 'The H of PVT TIM HALL.'],
          ['Arginine (Arg)', 0, 'The A of PVT TIM HALL.'],
          ['Leucine (Leu)', 0, 'The first L of PVT TIM HALL.'],
          ['Lysine (Lys)', 0, 'The second L of PVT TIM HALL.'],
          ['Glycine (Gly)', 1, 'Made in the body; also the only achiral amino acid.'],
          ['Alanine (Ala)', 1, 'Made in the body from pyruvate.'],
          ['Glutamic acid (Glu)', 1, 'An acidic amino acid made in the body.'],
          ['Aspartic acid (Asp)', 1, 'An acidic amino acid made in the body.'],
          ['Serine (Ser)', 1, 'Made in the body.'],
          ['Cysteine (Cys)', 1, 'Made in the body; forms −S−S− bridges in proteins.'],
          ['Tyrosine (Tyr)', 1, 'Made in the body (from phenylalanine).'],
          ['Proline (Pro)', 1, 'Made in the body; it breaks α-helices.']
        ]
      }
    ],
    quiz: [
      { t: 'MCQ', topic: 'carbclass', q: 'Which of the following rotates plane-polarised light to the left?', o: ['D(+)-glucose', 'L(+)-glucose', 'D(−)-fructose', 'D(+)-galactose'], a: 2, why: 'The sign in brackets gives the direction of rotation: (−) means laevorotatory. D(−)-fructose turns the plane to the left even though it is a D-sugar.' },
      { t: 'MCQ', topic: 'disacch', q: 'Which one of the following is a non-reducing sugar?', o: ['Glucose', 'Maltose', 'Lactose', 'Sucrose'], a: 3, why: 'In sucrose, glucose C1 is linked to fructose C2, so both anomeric carbons are used and neither ring can open to a free carbonyl group.' },
      { t: 'MCQ', topic: 'glucose', q: 'Glucose reacts with HCN to give a product which on hydrolysis and then heating with HI and red phosphorus gives', o: ['heptanoic acid', '2-iodohexane', 'heptane', 'heptanol'], a: 0, why: 'HCN adds a seventh carbon at C1 as −CN; hydrolysis gives −COOH; HI and red P remove all the −OH groups: CH₃(CH₂)₅COOH, heptanoic acid.' },
      { t: 'MCQ', topic: 'glucose', q: 'Glucose on oxidation with bromine water gives', o: ['glucaric acid', 'gluconic acid', 'n-hexane', 'oxalic acid'], a: 1, why: 'Bromine water is a mild oxidant: it oxidises only the −CHO group, giving gluconic acid HOCH₂(CHOH)₄COOH. Nitric acid gives glucaric acid.' },
      { t: 'MCQ', topic: 'cyclic', q: 'Which of these is not shown by glucose?', o: ['Formation of an oxime with hydroxylamine', 'Reduction of Tollens’ reagent', 'Addition of HCN', 'Formation of a crystalline bisulphite compound'], a: 3, why: 'Almost all glucose is in the cyclic hemiacetal form, so it does not give Schiff’s test or a bisulphite (NaHSO₃) compound. This is part of the evidence for the ring.' },
      { t: 'MCQ', topic: 'cyclic', q: 'α-D-glucose and β-D-glucose are', o: ['enantiomers', 'anomers', 'functional isomers', 'chain isomers'], a: 1, why: 'They differ only in the configuration at C1, the carbonyl carbon of the open chain: such isomers are anomers.' },
      { t: 'MCQ', topic: 'cyclic', q: 'Which of the following pairs are epimers?', o: ['Glucose and fructose', 'Glucose and galactose', 'Glucose and sucrose', 'Fructose and ribose'], a: 1, why: 'Glucose and galactose differ only at C4. (Glucose and mannose, differing at C2, are also epimers.) Glucose and fructose are functional isomers.' },
      { t: 'MCQ', topic: 'fructose', q: 'The numbers of sp² and sp³ hybridised carbon atoms in the open-chain form of fructose are', o: ['1 and 5', '2 and 4', '5 and 1', '0 and 6'], a: 0, why: 'Only C2, the keto carbon (C=O), is sp². The other five carbons have four single bonds and are sp³.' },
      { t: 'MCQ', topic: 'polysacch', q: 'Complete hydrolysis of cellulose gives', o: ['D-fructose', 'D-ribose', 'D-glucose', 'L-glucose'], a: 2, why: 'Cellulose is a β(1→4) polymer of D-glucose, so complete hydrolysis gives D-glucose.' },
      { t: 'MCQ', topic: 'amino', q: 'In aqueous solution, amino acids mostly exist as', o: ['H₂N−CHR−COOH', 'H₃N⁺−CHR−COO⁻', 'H₂N−CHR−COO⁻ only', 'H₃N⁺−CHR−COOH only'], a: 1, why: 'The −COOH group gives its proton to the −NH₂ group, forming the dipolar ion (zwitterion) H₃N⁺−CHR−COO⁻.' },
      { t: 'MCQ', topic: 'amino', q: 'Which of these amino acids is achiral?', o: ['Alanine', 'Leucine', 'Proline', 'Glycine'], a: 3, why: 'Glycine, H₂N−CH₂−COOH, has two H atoms on its α-carbon, so it has no chiral centre.' },
      { t: 'MCQ', topic: 'peptide', q: 'The amino acids in a protein are joined by', o: ['peptide bonds', 'dative bonds', 'α-glycosidic bonds', 'β-glycosidic bonds'], a: 0, why: 'The −COOH of one amino acid and the −NH₂ of the next form an amide link −CO−NH−, the peptide bond. Glycosidic bonds join sugars.' },
      { t: 'MCQ', topic: 'protstruct', q: 'The secondary structure of a protein refers to', o: ['the sequence of amino acids', 'the folding of the backbone into an α-helix or β-pleated sheet', 'the three-dimensional folding of the whole chain', 'the number of polypeptide subunits'], a: 1, why: 'Secondary structure is the regular local folding (α-helix, β-sheet) held by hydrogen bonds between backbone C=O and N−H groups.' },
      { t: 'MCQ', topic: 'vitamins', q: 'Vitamin B₂ is also known as', o: ['thiamine', 'pyridoxine', 'riboflavin', 'ascorbic acid'], a: 2, why: 'B₁ is thiamine, B₂ riboflavin, B₆ pyridoxine; ascorbic acid is vitamin C.' },
      { t: 'MCQ', topic: 'vitamins', q: 'Which one of the following vitamins is water soluble?', o: ['Vitamin A', 'Vitamin D', 'Vitamin K', 'Vitamin C'], a: 3, why: 'A, D, E and K are fat soluble. The B group and C are water soluble.' },
      { t: 'MCQ', topic: 'nucleic', q: 'The sugar components of RNA and DNA respectively are', o: ['ribose and 2′-deoxyribose', '2′-deoxyribose and ribose', 'glucose and ribose', 'ribose and fructose'], a: 0, why: 'RNA (ribonucleic acid) contains D-ribose; DNA (deoxyribonucleic acid) contains 2′-deoxy-D-ribose, which lacks the −OH at C2′.' },
      { t: 'MCQ', topic: 'dna', q: 'The complementary strand of the DNA sequence 5′-ATGCTTGA-3′ is', o: ['5′-ATGCTTGA-3′', '3′-UACGAACU-5′', '3′-TACGAACT-5′', '3′-GCATCCAG-5′'], a: 2, why: 'A pairs with T and G with C, and the strands are antiparallel: 3′-TACGAACT-5′. U is found only in RNA.' },
      { t: 'MCQ', topic: 'hormones', q: 'Insulin is chemically a', o: ['steroid', 'vitamin', 'protein', 'carbohydrate'], a: 2, why: 'Insulin is a small protein (two polypeptide chains joined by disulphide bridges) secreted by the pancreas.' },
      { t: 'MCQ', topic: 'enzyme', q: 'The enzyme that hydrolyses sucrose into glucose and fructose is', o: ['lactase', 'zymase', 'carbonic anhydrase', 'invertase'], a: 3, why: 'Invertase (sucrase) catalyses the inversion of cane sugar. Lactase acts on lactose; zymase ferments glucose.' },
      { t: 'MCQ', topic: 'lipids', q: 'Bees wax is', o: ['a triglyceride', 'an ester of a fatty acid with a long-chain monohydric alcohol', 'a phospholipid', 'a glycolipid'], a: 1, why: 'Waxes are simple lipids: esters of fatty acids with long-chain monohydric alcohols. Fats are esters of glycerol.' },
      { t: 'AR', topic: 'disacch', as: 'Hydrolysis of sucrose is called inversion of cane sugar.', re: 'Sucrose is dextrorotatory, but the equimolar mixture of glucose and fructose it gives is laevorotatory because fructose (−92.4°) is more strongly laevorotatory than glucose (+52.5°) is dextrorotatory.', a: 0, why: 'Both statements are true, and the change in the sign of rotation explained in R is exactly why the process is called inversion.' },
      { t: 'AR', topic: 'amino', as: 'Glycine is optically inactive.', re: 'Glycine is the simplest α-amino acid.', a: 1, why: 'Both are true, but glycine is inactive because its α-carbon carries two H atoms and so is not chiral, not because it is the simplest.' },
      { t: 'AR', topic: 'protstruct', as: 'When egg white is boiled, its protein is denatured but its primary structure is not affected.', re: 'Denaturation breaks the peptide bonds of the protein.', a: 2, why: 'A is true. R is false: denaturation breaks hydrogen bonds and other weak forces, not the covalent peptide bonds, which is why the primary structure survives.' },
      { t: 'AR', topic: 'disacch', as: 'Sucrose reduces Fehling’s solution.', re: 'In sucrose, both anomeric carbons are involved in the glycosidic link.', a: 3, why: 'A is false: sucrose is non-reducing. R is true and is the very reason sucrose cannot reduce Fehling’s solution.' },
      { t: 'SA', m: 2, topic: 'carbclass', q: 'What are reducing and non-reducing sugars? Give one example of each.', sol: '<ol><li><b>Reducing sugars</b> reduce Tollens’ reagent (silver mirror) and Fehling’s solution (red Cu₂O) because they have a free aldehyde or keto group, or a free hemiacetal carbon that can open to one. Examples: glucose, fructose, maltose, lactose.</li><li><b>Non-reducing sugars</b> do not reduce these reagents because their anomeric carbons are tied up in the glycosidic link. Example: sucrose.</li></ol>' },
      { t: 'SA', m: 2, topic: 'vitamins', q: 'Which vitamin deficiencies cause rickets and scurvy? Give one source of each vitamin.', sol: '<ol><li><b>Rickets</b>: deficiency of <b>vitamin D</b> (calciferol). Sources: sunlight on the skin, fish liver oil, milk, egg yolk.</li><li><b>Scurvy</b>: deficiency of <b>vitamin C</b> (ascorbic acid). Sources: citrus fruits, amla, tomatoes, green leafy vegetables.</li></ol>' },
      { t: 'SA', m: 2, topic: 'amino', q: 'Draw the zwitterion of alanine. What is meant by the isoelectric point?', sol: '<ol><li>Alanine is H₂N−CH(CH₃)−COOH; its zwitterion is <b>H₃N⁺−CH(CH₃)−COO⁻</b>, formed by transfer of H⁺ from −COOH to −NH₂.</li><li>The <b>isoelectric point</b> is the pH at which the amino acid exists as the zwitterion with zero net charge, so it does not move in an electric field. Below this pH it is a cation; above it, an anion.</li></ol>' },
      { t: 'SA', m: 2, topic: 'nucleic', q: 'Distinguish between a nucleoside and a nucleotide. What linkages hold the nucleotides of DNA together?', sol: '<ol><li><b>Nucleoside</b> = nitrogenous base + pentose sugar (base at C1′), e.g. adenosine. <b>Nucleotide</b> = nucleoside + phosphate group (usually at C5′), e.g. AMP.</li><li>Nucleotides in DNA are joined by <b>phosphodiester linkages</b> between the 5′−OH of one deoxyribose and the 3′−OH of the next.</li></ol>' },
      { t: 'SA', m: 2, topic: 'hormones', q: 'Give two differences between hormones and vitamins.', sol: '<ol><li><b>Source</b>: hormones are produced in the body by endocrine glands; vitamins cannot be made by the body and must come from the diet.</li><li><b>Role</b>: hormones are chemical messengers that regulate body functions (insulin controls blood glucose); vitamins mostly act as coenzymes that help enzymes (lack of them causes deficiency diseases such as scurvy).</li></ol>' },
      { t: 'SA', m: 3, topic: 'cyclic', q: 'What evidence shows that glucose has a cyclic structure? What is mutarotation?', sol: '<ol><li>Although it has an aldehyde group, glucose does not give Schiff’s test and does not form a crystalline bisulphite compound with NaHSO₃.</li><li>Glucose pentaacetate does not react with hydroxylamine, so in it there is no free −CHO group.</li><li>Glucose exists in two crystalline forms, α ([α] = +112°) and β (+18.7°), which the open chain cannot explain. These facts are explained by a six-membered cyclic hemiacetal (pyranose) formed by addition of the C5−OH to C1=O, which creates the new chiral centre C1.</li><li><b>Mutarotation</b>: when either α- or β-glucose is dissolved in water, its specific rotation changes slowly until it reaches a constant value of about +52.5°, because the two forms interconvert through the open chain to an equilibrium mixture.</li></ol>' },
      { t: 'SA', m: 3, topic: 'peptide', q: 'Write the structures of all possible dipeptides that can be formed from glycine and alanine, and name them.', sol: '<ol><li>Glycylglycine (Gly-Gly): H₂N−CH₂−CO−NH−CH₂−COOH</li><li>Alanylalanine (Ala-Ala): H₂N−CH(CH₃)−CO−NH−CH(CH₃)−COOH</li><li>Glycylalanine (Gly-Ala): H₂N−CH₂−CO−NH−CH(CH₃)−COOH</li><li>Alanylglycine (Ala-Gly): H₂N−CH(CH₃)−CO−NH−CH₂−COOH</li></ol><p>In each, the −CO−NH− group is the peptide bond, formed with loss of a water molecule. If each amino acid is used once, only Gly-Ala and Ala-Gly are possible; they are different compounds because the N-terminal residue differs.</p>' },
      { t: 'SA', m: 3, topic: 'dna', q: 'Give three differences between DNA and RNA.', sol: '<table class="oc-tbl"><tr><th>DNA</th><th>RNA</th></tr><tr><td>Sugar is 2′-deoxy-D-ribose</td><td>Sugar is D-ribose</td></tr><tr><td>Bases A, G, C and thymine (T)</td><td>Bases A, G, C and uracil (U)</td></tr><tr><td>Double-stranded helix</td><td>Usually single-stranded</td></tr><tr><td>Stores genetic information; replicates itself</td><td>Directs protein synthesis (mRNA, tRNA, rRNA)</td></tr><tr><td>Mainly in the nucleus</td><td>Mainly in the cytoplasm</td></tr></table><p>Any three correct pairs earn full marks.</p>' },
      { t: 'SA', m: 3, topic: 'enzyme', q: 'Define enzymes and explain the mechanism of enzyme action.', sol: '<ol><li><b>Enzymes</b> are biological catalysts, mostly globular proteins, that speed up specific biochemical reactions, e.g. invertase (sucrose → glucose + fructose).</li><li>The enzyme E binds the substrate S at its active site, forming an enzyme-substrate complex: E + S ⇌ [ES]. Only a substrate of the right shape fits (lock and key), which explains specificity.</li><li>In the complex the enzyme stabilises the transition state and lowers the activation energy, so S is converted into product, which is released: [ES] → E + P. The enzyme is regenerated unchanged and can act again.</li></ol>' },
      { t: 'SA', m: 3, topic: 'polysacch', q: 'Describe the structures of amylose and amylopectin. How does glycogen differ from amylopectin?', sol: '<ol><li><b>Amylose</b> (about 20% of starch): an unbranched chain of α-D-glucose units joined by α(1→4) glycosidic links; up to about 4000 units; water soluble; blue colour with iodine.</li><li><b>Amylopectin</b> (about 80%): α(1→4) chains with α(1→6) branches every 24 to 30 glucose units; up to about 10000 units; water insoluble; purple with iodine.</li><li><b>Glycogen</b> (animal starch, in liver and muscle) has the same kind of links as amylopectin but is more highly branched, with a branch every 8 to 14 glucose units.</li></ol>' },
      { t: 'SA', m: 5, topic: 'glucose', q: 'How is glucose prepared from sucrose? Explain how the open-chain structure of glucose was established.', sol: '<p><b>Preparation.</b> Sucrose is boiled with dilute H₂SO₄ in alcoholic solution: C₁₂H₂₂O₁₁ + H₂O → C₆H₁₂O₆ (glucose) + C₆H₁₂O₆ (fructose). Glucose is less soluble in alcohol and crystallises out first. (Commercially: starch + dilute HCl at 393 K, 2 to 3 atm.)</p><p><b>Structure.</b></p><ol><li>Analysis and molar mass: molecular formula C₆H₁₂O₆.</li><li>Prolonged heating with HI and red P gives n-hexane: the six carbons form a straight chain.</li><li>It forms an oxime with NH₂OH and a cyanohydrin with HCN: a carbonyl group is present.</li><li>Bromine water oxidises it to gluconic acid, HOCH₂(CHOH)₄COOH, with six carbons: the carbonyl is an aldehyde group. Tollens and Fehling tests confirm this.</li><li>Nitric acid oxidises it to glucaric (saccharic) acid, HOOC(CHOH)₄COOH: the other end is a primary alcohol group −CH₂OH.</li><li>Acetic anhydride gives a pentaacetate: five −OH groups. Glucose is stable, so they are on different carbons.</li><li>Hence glucose is OHC−(CHOH)₄−CH₂OH; Fischer’s configuration, with −OH at C2, C4, C5 on the right and C3 on the left, is D(+)-glucose (draw the Fischer projection).</li></ol>' },
      { t: 'SA', m: 5, topic: 'disacch', q: 'Describe the structures of sucrose, maltose and lactose, stating which of them are reducing sugars. Why is the hydrolysis of sucrose called inversion?', sol: '<ol><li><b>Sucrose</b>: α-D-glucopyranose and β-D-fructofuranose joined by a glycosidic link between C1 of glucose and C2 of fructose. Both anomeric carbons are used, so sucrose is <b>non-reducing</b> (draw the Haworth structure).</li><li><b>Maltose</b>: two α-D-glucopyranose units joined by an α(1→4) link (C1 of one to C4 of the other). The second unit has a free hemiacetal C1, so maltose is <b>reducing</b>. It is formed from starch by diastase.</li><li><b>Lactose</b>: β-D-galactopyranose joined by a β(1→4) link to C4 of D-glucose. The glucose C1 is free, so lactose is <b>reducing</b>. It is milk sugar.</li><li><b>Inversion</b>: sucrose is dextrorotatory ($+66.6°$). On hydrolysis with dilute acid or invertase it gives equal amounts of glucose ($+52.5°$) and fructose ($-92.4°$). Since fructose is more strongly laevorotatory, the mixture is laevorotatory. The sign of rotation changes from dextro to laevo, so the reaction is called inversion and the product invert sugar.</li></ol>' },
      { t: 'SA', m: 5, topic: 'protstruct', q: 'Explain the primary, secondary, tertiary and quaternary structures of proteins. What is denaturation?', sol: '<ol><li><b>Primary</b>: the sequence of amino acids in the polypeptide chain, joined by peptide bonds. A change of even one amino acid can change the function (sickle-cell haemoglobin).</li><li><b>Secondary</b>: local folding of the backbone held by hydrogen bonds between C=O and N−H of peptide groups. <b>α-Helix</b>: right-handed coil, about 3.6 residues per turn, about 5.4 Å per turn, each C=O bonded to the N−H four residues along; proline breaks it. <b>β-Pleated sheet</b>: extended chains side by side, hydrogen-bonded to neighbouring chains.</li><li><b>Tertiary</b>: overall 3D folding of the whole chain, held by disulphide bridges, ionic attractions, hydrogen bonds, hydrophobic and van der Waals interactions; it gives fibrous or globular shapes.</li><li><b>Quaternary</b>: arrangement of two or more polypeptide subunits; haemoglobin has four chains.</li><li><b>Denaturation</b>: heat, urea, change of pH or ionic strength breaks the forces holding the 2°, 3° and 4° structures; the protein unfolds and loses its biological activity, but its primary structure is unchanged. Example: coagulation of egg white on boiling.</li></ol>' },
      { t: 'SA', m: 5, topic: 'dna', q: 'Describe the double helix structure of DNA. Name the types of RNA and give the function of each.', sol: '<ol><li>Proposed by Watson and Crick (1953) from X-ray studies by Franklin and Wilkins: two polynucleotide strands wound into a right-handed double helix.</li><li>The strands are antiparallel (5′ → 3′ and 3′ → 5′). The sugar-phosphate backbones, linked by phosphodiester bonds, are outside; the bases are stacked inside.</li><li>Bases pair by hydrogen bonds in a complementary way: A with T (two H-bonds) and G with C (three H-bonds); a purine always faces a pyrimidine. Base pairs are 3.4 Å apart, with about 10.5 pairs per turn. Stacking and hydrogen bonding stabilise the helix.</li><li>Types of RNA: <b>rRNA</b>, the most abundant, forms the ribosomes where proteins are made; <b>mRNA</b>, copied from DNA, carries the genetic message to the ribosomes; <b>tRNA</b>, the smallest, brings specific amino acids to the ribosomes during protein synthesis.</li></ol>' }
    ],
    cards: [
      ['Carbohydrate', 'Optically active polyhydroxy aldehyde or ketone, or a compound that gives one on hydrolysis.'],
      ['D or L sugar', 'Decided by the −OH on the chiral carbon farthest from C=O: right is D, left is L (compared with glyceraldehyde).'],
      ['Glucose from starch (commercial)', 'Dilute HCl, 393 K, 2 to 3 atm: (C₆H₁₀O₅)ₙ + nH₂O → nC₆H₁₂O₆.'],
      ['Glucose + HI, red P', 'n-hexane: straight chain of six carbons.'],
      ['Glucose + Br₂ water', 'Gluconic acid: proves −CHO.'],
      ['Glucose + conc. HNO₃', 'Glucaric (saccharic) acid: proves −CH₂OH at C6.'],
      ['Glucose + acetic anhydride', 'Pentaacetate: five −OH groups.'],
      ['Evidence for the ring of glucose', 'No Schiff’s test, no NaHSO₃ adduct, two forms α and β, mutarotation.'],
      ['Anomers', 'Differ only at C1 (the anomeric carbon): α-D-glucose (+112°) and β-D-glucose (+18.7°).'],
      ['Mutarotation', 'Change of specific rotation in solution to a constant value (+52.5° for glucose).'],
      ['Epimers', 'Differ at one chiral carbon: glucose and galactose (C4), glucose and mannose (C2).'],
      ['Fructose ring', 'Five-membered furanose: C5−OH adds to C2=O; β-D-fructofuranose in sucrose.'],
      ['Sucrose link', 'α-D-glucose C1 to β-D-fructose C2: non-reducing; +66.6°.'],
      ['Invert sugar', 'Glucose + fructose from sucrose hydrolysis: laevorotatory.'],
      ['Maltose and lactose links', 'Maltose α(1→4) glucose units; lactose β-galactose C1 to glucose C4. Both reducing.'],
      ['Starch', 'Amylose about 20% (α1→4, blue with I₂) + amylopectin about 80% (α1→6 branches every 24 to 30 units, purple).'],
      ['Cellulose', 'Unbranched β(1→4) glucose; plant cell walls; not digested by humans.'],
      ['Glycogen', 'Animal starch in liver and muscle; branch every 8 to 14 units.'],
      ['Zwitterion', 'H₃N⁺−CHR−COO⁻: amphoteric; zero net charge at the isoelectric point.'],
      ['Essential amino acids', 'PVT TIM HALL: Phe, Val, Thr, Trp, Ile, Met, His, Arg, Leu, Lys.'],
      ['Peptide bond', '−CO−NH−: −COOH of one amino acid + −NH₂ of the next, minus H₂O.'],
      ['Fibrous vs globular proteins', 'Fibrous: keratin, collagen (insoluble). Globular: insulin, myoglobin (soluble).'],
      ['α-Helix', 'Right-handed; 3.6 residues per turn; 5.4 Å per turn; H-bonds C=O to N−H; proline breaks it.'],
      ['Denaturation', 'Loss of 2°, 3°, 4° structure and activity; primary structure intact; e.g. boiled egg white.'],
      ['Enzyme action', 'E + S ⇌ [ES] → E + P; lowers activation energy; lock and key specificity.'],
      ['Lipids', 'Soluble in chloroform, insoluble in water; simple (fats, waxes), compound (phospho-, glyco-, lipoproteins), derived.'],
      ['Fat-soluble vitamins', 'A, D, E, K. All others (B group, C) are water soluble.'],
      ['Nucleoside vs nucleotide', 'Sugar + base; sugar + base + phosphate.'],
      ['DNA base pairs', 'A=T (2 H-bonds), G≡C (3 H-bonds); strands antiparallel.'],
      ['Three RNAs', 'rRNA (ribosomes, most abundant), mRNA (message from DNA), tRNA (carries amino acids, smallest).'],
      ['Types of hormone action', 'Endocrine: distant cells (insulin). Paracrine: nearby (IL-1). Autocrine: same cell (IL-2).']
    ],
    exam: {
      intro: 'Biomolecules is a high-scoring, low-risk unit: almost no calculation, and the questions repeat closely from the book-back exercise. Expect one-mark questions (often two or three), short answers on vitamins, proteins, sugars and nucleic acids, and a long answer on the structure of glucose, the disaccharides, protein structure or DNA. Marks are lost mainly on wrong structures and on swapped facts (α and β links, A=T and G≡C, which vitamin causes which disease).',
      steps: [
        'For the structure of glucose, write each test in three parts: reagent, product (with its formula), and what it proves. End with the Fischer projection of D(+)-glucose.',
        'For ring structures, draw the Haworth hexagon with the ring O at the back right, −CH₂OH up at C5, and label α (C1−OH down) or β (C1−OH up). Draw fructose as a five-membered furanose.',
        'For disaccharides, name the two units, the carbons joined and α or β, then say whether an anomeric carbon is free (reducing) or not.',
        'For proteins, go level by level: what each level is, the bond or force that holds it, and one example. Add denaturation at the end.',
        'For DNA, give the Watson-Crick points in order: two antiparallel strands, right-handed helix, backbone outside, bases inside, A=T (2), G≡C (3), 3.4 Å spacing. Then the three RNAs with jobs.',
        'For vitamins, learn the table as vitamin, chemical name, one source, deficiency disease. Two-mark questions usually ask two of these.'
      ],
      present: [
        'Draw structures with a pencil and ruler, label carbon numbers on Fischer and Haworth structures, and mark the glycosidic or peptide bond clearly.',
        'Use tables for comparisons (DNA and RNA, starch and cellulose, fibrous and globular proteins, hormones and vitamins).',
        'Write formulas with correct subscripts: C₆H₁₂O₆, C₁₂H₂₂O₁₁, H₃N⁺−CHR−COO⁻.',
        'In list questions (functions of lipids, importance of proteins) write numbered short points, one fact each.'
      ],
      traps: [
        'Bromine water gives gluconic acid; nitric acid gives glucaric (saccharic) acid. Do not swap them.',
        'Sucrose is α1→β2 and non-reducing; maltose is α(1→4); lactose is β(1→4). Both maltose and lactose are reducing.',
        'D does not mean dextrorotatory: D-fructose is laevorotatory.',
        'Denaturation does not break peptide bonds; the primary structure stays.',
        'Thymine (DNA base) and thiamine (vitamin B₁) are different. U replaces T in RNA.',
        'Two book-back answers to be sure of: the achiral amino acid is glycine, and the water-soluble vitamin among A, D, K and B is vitamin B.'
      ],
      plan: [
        ['Day 1', 'Classification, D and L, glucose preparation and structure evidence; draw the Fischer projection; balance the glucose equations in the balancing lab.'],
        ['Day 2', 'Pyranose ring, anomers, mutarotation, epimers, fructose; then sucrose, maltose, lactose and the polysaccharides. Do the reducing sugar sort and the rotation problems.'],
        ['Day 3', 'Amino acids, zwitterion, essential amino acids, peptide bond, protein structure and denaturation, enzymes. Do the amino acid sort and the protein order lab.'],
        ['Day 4', 'Lipids, the vitamin table (vitamin lab), nucleic acids and DNA, RNA types, hormones; then all practice questions and the memory cards.']
      ]
    }
  };
})();
