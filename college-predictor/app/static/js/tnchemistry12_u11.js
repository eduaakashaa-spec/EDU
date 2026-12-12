/* Chemistry Studio (TN Class 12), Unit 11: Hydroxy Compounds and Ethers (Volume 2). Data for tnchemistry12_core.js. */
(function () {
  'use strict';
  var SUP = { '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹', '-': '⁻' };
  function fm(x, d) { var p = Math.pow(10, d == null ? 2 : d), v = Math.round(x * p) / p; if (v === 0) v = 0; return String(v).replace('-', '−'); }
  var SUB = { '0': '₀', '1': '₁', '2': '₂', '3': '₃', '4': '₄', '5': '₅', '6': '₆', '7': '₇', '8': '₈', '9': '₉' };
  function sb(n) { return String(n).split('').map(function (c) { return SUB[c] || c; }).join(''); }
  function sup(n) { return String(n).split('').map(function (c) { return SUP[c] || c; }).join(''); }

  /* ------------------------------------------------------------------ drawing helpers (brand palette) */
  var INK = '#071A44', NAVY = '#0E3A8A', OR = '#FF6B0A', MUT = '#5A6278', GRN = '#1F8B5C', RED = '#C23A3A', LINE = '#E8DFC8', PAPER = '#FFFDF7';
  var F = 'font-family="Plus Jakarta Sans, sans-serif"';
  function frame(w, h) { return '<svg viewBox="0 0 ' + w + ' ' + h + '" xmlns="http://www.w3.org/2000/svg" ' + F + ' font-size="12"><rect x="1" y="1" width="' + (w - 2) + '" height="' + (h - 2) + '" rx="12" fill="' + PAPER + '" stroke="' + LINE + '"/>'; }
  function ln(x1, y1, x2, y2, c, w, dash) { return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + (c || INK) + '" stroke-width="' + (w || 1.8) + '"' + (dash ? ' stroke-dasharray="' + dash + '"' : '') + ' stroke-linecap="round"/>'; }
  function tx(x, y, s, o) { o = o || {}; return '<text x="' + x + '" y="' + y + '"' + (o.mid ? ' text-anchor="middle"' : '') + (o.end ? ' text-anchor="end"' : '') + (o.b ? ' font-weight="700"' : '') + ' fill="' + (o.c || INK) + '"' + (o.fs ? ' font-size="' + o.fs + '"' : '') + (o.it ? ' font-style="italic"' : '') + '>' + s + '</text>'; }
  function head(a, b, c) { return '<polygon points="' + a + ' ' + b + ' ' + c + '" fill="' + arguments[3] + '"/>'; }
  function tip(x2, y2, ang, c) {
    var h = 8, p1 = (x2 - h * Math.cos(ang - 0.45)).toFixed(1) + ',' + (y2 - h * Math.sin(ang - 0.45)).toFixed(1), p2 = (x2 - h * Math.cos(ang + 0.45)).toFixed(1) + ',' + (y2 - h * Math.sin(ang + 0.45)).toFixed(1);
    return head(x2 + ',' + y2, p1, p2, c || INK);
  }
  function arr(x1, y1, x2, y2, c, w) { return ln(x1, y1, x2, y2, c, w) + tip(x2, y2, Math.atan2(y2 - y1, x2 - x1), c); }
  function eqm(x1, x2, y, c) { return ln(x1, y - 3, x2, y - 3, c, 1.6) + head(x2 + ',' + (y - 3), (x2 - 7) + ',' + (y - 8), (x2 - 7) + ',' + (y - 3), c || INK) + ln(x1, y + 3, x2, y + 3, c, 1.6) + head(x1 + ',' + (y + 3), (x1 + 7) + ',' + (y + 8), (x1 + 7) + ',' + (y + 3), c || INK); }
  function both(x1, x2, y, c) { return ln(x1, y, x2, y, c || INK, 1.6) + tip(x2, y, 0, c) + tip(x1, y, Math.PI, c); }
  /* curly arrow: quadratic curve from (x1, y1) to (x2, y2) with control point (cx, cy), head at the end */
  function curly(x1, y1, cx, cy, x2, y2, c) { c = c || RED; return '<path d="M' + x1 + ' ' + y1 + ' Q' + cx + ' ' + cy + ' ' + x2 + ' ' + y2 + '" fill="none" stroke="' + c + '" stroke-width="1.6"/>' + tip(x2, y2, Math.atan2(y2 - cy, x2 - cx), c); }
  function box(x, y, w, h, fill, stroke) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="9" fill="' + (fill || '#FFFFFF') + '" stroke="' + (stroke || LINE) + '" stroke-width="1.4"/>'; }
  /* an atom label with a paper patch behind it, so bonds drawn first look as if they end at the symbol */
  function at(x, y, s, o) { o = o || {}; var n = String(s).replace(/<[^>]+>/g, '').length, w = (o.w || 7.6) * n + 6; return '<rect x="' + (x - w / 2).toFixed(1) + '" y="' + (y - 10) + '" width="' + w.toFixed(1) + '" height="18" fill="' + PAPER + '"/>' + tx(x, y + 4.5, s, { mid: 1, c: o.c || INK, b: o.b, fs: o.fs || 13 }); }
  function lp(x, y, vert, c) { c = c || NAVY; return vert ? '<circle cx="' + x + '" cy="' + (y - 2.6) + '" r="1.5" fill="' + c + '"/><circle cx="' + x + '" cy="' + (y + 2.6) + '" r="1.5" fill="' + c + '"/>' : '<circle cx="' + (x - 2.6) + '" cy="' + y + '" r="1.5" fill="' + c + '"/><circle cx="' + (x + 2.6) + '" cy="' + y + '" r="1.5" fill="' + c + '"/>'; }
  function neg(x, y, c) { c = c || RED; return '<circle cx="' + x + '" cy="' + y + '" r="6.5" fill="#FFFFFF" stroke="' + c + '" stroke-width="1.3"/>' + ln(x - 3.5, y, x + 3.5, y, c, 1.5); }
  function pos(x, y, c) { c = c || NAVY; return '<circle cx="' + x + '" cy="' + y + '" r="6.5" fill="#FFFFFF" stroke="' + c + '" stroke-width="1.3"/>' + ln(x - 3.5, y, x + 3.5, y, c, 1.5) + ln(x, y - 3.5, x, y + 3.5, c, 1.5); }

  /* benzene ring, pointy top: vertex k sits at angle −90° + 60°k (0 top, 1 upper right, 2 lower right, 3 bottom, 4 lower left, 5 upper left).
     dbl lists the edges k (vertex k to vertex k+1) drawn as double bonds, with the second line inside the ring. */
  function V(cx, cy, r, k) { var a = (-90 + 60 * k) * Math.PI / 180; return [cx + r * Math.cos(a), cy + r * Math.sin(a)]; }
  function ring(cx, cy, r, dbl, c) {
    c = c || INK; var s = '';
    for (var k = 0; k < 6; k++) {
      var p = V(cx, cy, r, k), q = V(cx, cy, r, (k + 1) % 6);
      s += ln(p[0].toFixed(1), p[1].toFixed(1), q[0].toFixed(1), q[1].toFixed(1), c, 1.8);
      if (dbl.indexOf(k) >= 0) {
        var pi = [p[0] + (cx - p[0]) * 0.2, p[1] + (cy - p[1]) * 0.2], qi = [q[0] + (cx - q[0]) * 0.2, q[1] + (cy - q[1]) * 0.2];
        var dx = qi[0] - pi[0], dy = qi[1] - pi[1];
        s += ln((pi[0] + dx * 0.14).toFixed(1), (pi[1] + dy * 0.14).toFixed(1), (qi[0] - dx * 0.14).toFixed(1), (qi[1] - dy * 0.14).toFixed(1), c, 1.6);
      }
    }
    return s;
  }
  /* a substituent on ring vertex k: a radial bond of length L, then the label just beyond it */
  function sub(cx, cy, r, k, label, o) {
    o = o || {}; var L = o.L || 16, p = V(cx, cy, r, k), u = [(p[0] - cx) / r, (p[1] - cy) / r], e = [p[0] + u[0] * L, p[1] + u[1] * L];
    var s = ln(p[0].toFixed(1), p[1].toFixed(1), e[0].toFixed(1), e[1].toFixed(1), o.c || INK, 1.8);
    if (o.dbl) { var nx = -u[1] * 3.2, ny = u[0] * 3.2; s = ln((p[0] + nx).toFixed(1), (p[1] + ny).toFixed(1), (e[0] + nx).toFixed(1), (e[1] + ny).toFixed(1), o.c || INK, 1.8) + ln((p[0] - nx).toFixed(1), (p[1] - ny).toFixed(1), (e[0] - nx).toFixed(1), (e[1] - ny).toFixed(1), o.c || INK, 1.8); }
    var tx0 = e[0] + u[0] * 4, ty0 = e[1] + u[1] * 4, opt = { c: o.tc || INK, b: o.b, fs: o.fs || 12 };
    if (u[0] > 0.3) { tx0 += 1; ty0 += 4; } else if (u[0] < -0.3) { opt.end = 1; tx0 -= 1; ty0 += 4; } else { opt.mid = 1; ty0 += u[1] < 0 ? -1 : 11; }
    return s + tx(tx0.toFixed(1), ty0.toFixed(1), label, opt);
  }

  /* ------------------------------------------------------------------ figures */
  /* 1. classification of alcohols */
  var FIG_CLASS = (function () {
    var s = frame(680, 330);
    s += box(240, 14, 200, 34, '#EEF3FB', NAVY) + tx(340, 36, 'Hydroxy compounds', { mid: 1, b: 1, c: NAVY, fs: 14 });
    s += ln(340, 48, 340, 62, MUT) + ln(110, 62, 570, 62, MUT) + ln(110, 62, 110, 74, MUT) + ln(340, 62, 340, 74, MUT) + ln(570, 62, 570, 74, MUT);
    s += box(20, 74, 180, 48) + tx(110, 93, 'Monohydric: one OH', { mid: 1, b: 1 }) + tx(110, 112, 'CH₃CH₂OH, ethanol', { mid: 1, c: MUT });
    s += box(250, 74, 180, 48) + tx(340, 93, 'Dihydric: two OH', { mid: 1, b: 1 }) + tx(340, 112, 'HOCH₂CH₂OH, glycol', { mid: 1, c: MUT });
    s += box(480, 74, 180, 48) + tx(570, 93, 'Trihydric: three OH', { mid: 1, b: 1 }) + tx(570, 112, 'HOCH₂CH(OH)CH₂OH, glycerol', { mid: 1, c: MUT, fs: 11 });
    s += ln(110, 122, 110, 140, MUT) + ln(110, 140, 554, 140, MUT) + tx(300, 135, 'monohydric compounds, sorted by the carbon that carries OH', { mid: 1, c: MUT, fs: 11 });
    s += ln(226, 140, 226, 150, MUT) + ln(554, 140, 554, 150, MUT);
    s += box(16, 150, 420, 34, '#FFF4EC', OR) + tx(226, 172, 'OH on an sp³ carbon', { mid: 1, b: 1, c: OR });
    s += box(444, 150, 220, 34, '#EAF5EF', GRN) + tx(554, 172, 'OH on an sp² carbon', { mid: 1, b: 1, c: GRN });
    var cols = [[16, '1° alcohol', 'RCH₂OH', '1 C bonded', 80], [98, '2° alcohol', 'R₂CHOH', '2 C bonded', 80], [180, '3° alcohol', 'R₃COH', '3 C bonded', 80], [262, 'Allylic', 'CH₂=CHCH₂OH', 'next to C=C', 92], [356, 'Benzylic', 'C₆H₅CH₂OH', 'next to a ring', 80]];
    cols.forEach(function (c) { var m = c[0] + c[4] / 2; s += ln(m, 184, m, 196, MUT) + box(c[0], 196, c[4], 80) + tx(m, 214, c[1], { mid: 1, b: 1, fs: 11 }) + tx(m, 236, c[2], { mid: 1, c: NAVY, fs: 11 }) + tx(m, 258, c[3], { mid: 1, c: MUT, fs: 11 }); });
    s += ln(497, 184, 497, 196, MUT) + ln(611, 184, 611, 196, MUT);
    s += box(444, 196, 106, 80) + tx(497, 214, 'Vinylic', { mid: 1, b: 1, fs: 11 }) + tx(497, 236, 'CH₂=CH–OH', { mid: 1, c: NAVY, fs: 11 }) + tx(497, 258, 'unstable', { mid: 1, c: MUT, fs: 11 });
    s += box(558, 196, 106, 80) + tx(611, 214, 'Phenols', { mid: 1, b: 1, fs: 11 }) + tx(611, 236, 'C₆H₅OH', { mid: 1, c: NAVY, fs: 11 }) + tx(611, 258, 'OH on a ring', { mid: 1, c: MUT, fs: 11 });
    s += tx(340, 304, 'R = alkyl group. Count the carbons bonded to the carbon that carries the OH: one gives 1°, two give 2°, three give 3°.', { mid: 1, c: MUT, fs: 11 });
    s += tx(340, 320, 'Methanol, CH₃OH, has no carbon on that carbon and is grouped with the primary alcohols.', { mid: 1, c: MUT, fs: 11 });
    return s + '</svg>';
  })();

  /* 2. shape of the functional group: methanol and methoxymethane */
  var FIG_SHAPE = (function () {
    var s = frame(600, 250);
    s += tx(150, 26, 'Methanol: C–O–H angle 108.9°', { mid: 1, b: 1, c: NAVY, fs: 13 }) + tx(450, 26, 'Methoxymethane: C–O–C angle 111.7°', { mid: 1, b: 1, c: NAVY, fs: 13 });
    /* methanol: O at (170, 100); C lower left, H lower right, both 54.45° from the downward vertical */
    var O = [170, 100], C = [O[0] - 57, O[1] + 41], H = [O[0] + 47, O[1] + 34];
    s += ln(O[0], O[1], C[0], C[1]) + ln(O[0], O[1], H[0], H[1]);
    s += ln(C[0], C[1], C[0] - 40, C[1] - 12) + ln(C[0], C[1], C[0] - 22, C[1] + 38) + ln(C[0], C[1], C[0] + 16, C[1] + 40);
    s += at(O[0], O[1], 'O', { b: 1, c: RED }) + at(C[0], C[1], 'C') + at(H[0], H[1], 'H') + at(C[0] - 40, C[1] - 12, 'H') + at(C[0] - 22, C[1] + 38, 'H') + at(C[0] + 16, C[1] + 40, 'H');
    s += lp(O[0] - 10, O[1] - 12, false, RED) + lp(O[0] + 10, O[1] - 12, false, RED);
    s += '<path d="M' + (O[0] - 14) + ' ' + (O[1] + 10) + ' Q' + O[0] + ' ' + (O[1] + 22) + ' ' + (O[0] + 13) + ' ' + (O[1] + 10) + '" fill="none" stroke="' + OR + '" stroke-width="1.5"/>';
    s += tx(O[0] + 2, O[1] + 40, '108.9°', { mid: 1, b: 1, c: OR });
    s += tx(250, 84, 'two lone pairs', { c: RED, fs: 11 }) + tx(250, 99, 'on sp³ oxygen', { c: RED, fs: 11 });
    s += tx(150, 210, 'Lone pair–lone pair repulsion closes the angle', { mid: 1, c: MUT, fs: 11 }) + tx(150, 225, 'a little below the tetrahedral 109.5°.', { mid: 1, c: MUT, fs: 11 });
    /* methoxymethane: O at (450, 100), two CH3 groups, 55.85° from the downward vertical */
    var O2 = [450, 100], A = [O2[0] - 58, O2[1] + 39], B = [O2[0] + 58, O2[1] + 39];
    s += ln(O2[0], O2[1], A[0], A[1]) + ln(O2[0], O2[1], B[0], B[1]);
    s += at(O2[0], O2[1], 'O', { b: 1, c: RED }) + at(A[0], A[1], 'CH₃') + at(B[0], B[1], 'CH₃');
    s += lp(O2[0] - 10, O2[1] - 12, false, RED) + lp(O2[0] + 10, O2[1] - 12, false, RED);
    s += '<path d="M' + (O2[0] - 14) + ' ' + (O2[1] + 10) + ' Q' + O2[0] + ' ' + (O2[1] + 22) + ' ' + (O2[0] + 14) + ' ' + (O2[1] + 10) + '" fill="none" stroke="' + OR + '" stroke-width="1.5"/>';
    s += tx(O2[0], O2[1] + 40, '111.7°', { mid: 1, b: 1, c: OR });
    s += tx(450, 210, 'The two bulky methyl groups push apart,', { mid: 1, c: MUT, fs: 11 }) + tx(450, 225, 'so the angle opens a little above 109.5°.', { mid: 1, c: MUT, fs: 11 });
    return s + '</svg>';
  })();

  /* 3. hydration and hydroboration of propene */
  var FIG_ADD = (function () {
    var s = frame(620, 230);
    s += box(20, 92, 130, 46, '#EEF3FB', NAVY) + tx(85, 112, 'CH₃–CH=CH₂', { mid: 1, b: 1 }) + tx(85, 129, 'propene', { mid: 1, c: MUT, fs: 11 });
    s += ln(150, 104, 172, 104, OR, 2) + ln(172, 104, 172, 53, OR, 2) + arr(172, 53, 360, 53, OR, 2) + ln(150, 126, 172, 126, GRN, 2) + ln(172, 126, 172, 179, GRN, 2) + arr(172, 179, 360, 179, GRN, 2);
    s += tx(266, 45, 'H₂O, conc. H₂SO₄ (acid)', { mid: 1, c: OR, b: 1, fs: 11 }) + tx(266, 70, 'Markovnikov: H to CH₂, OH to CH', { mid: 1, c: OR, fs: 11 });
    s += tx(266, 171, '(i) B₂H₆  (ii) H₂O₂, OH⁻', { mid: 1, c: GRN, b: 1, fs: 11 }) + tx(266, 196, 'anti-Markovnikov: OH to CH₂', { mid: 1, c: GRN, fs: 11 });
    s += box(362, 28, 240, 50, '#FFF4EC', OR) + tx(482, 49, 'CH₃–CH(OH)–CH₃', { mid: 1, b: 1 }) + tx(482, 67, 'propan-2-ol (2° alcohol)', { mid: 1, c: MUT, fs: 11 });
    s += box(362, 154, 240, 50, '#EAF5EF', GRN) + tx(482, 175, 'CH₃–CH₂–CH₂–OH', { mid: 1, b: 1 }) + tx(482, 193, 'propan-1-ol (1° alcohol)', { mid: 1, c: MUT, fs: 11 });
    s += tx(482, 120, 'Same alkene, two different alcohols:', { mid: 1, c: NAVY, fs: 11 }) + tx(482, 136, 'the reagent decides where OH goes.', { mid: 1, c: NAVY, fs: 11 });
    return s + '</svg>';
  })();

  /* 4. hydrogen bonding in ethanol and between ethanol and water */
  var FIG_HB = (function () {
    var s = frame(620, 240);
    s += tx(160, 26, 'Ethanol molecules (association)', { mid: 1, b: 1, c: NAVY, fs: 13 }) + tx(470, 26, 'Ethanol with water (solubility)', { mid: 1, b: 1, c: NAVY, fs: 13 });
    /* three ethanol molecules in a zig-zag chain: R on top, O, H pointing to the next O */
    var mols = [[60, 110], [160, 150], [260, 110]];
    mols.forEach(function (m, i) {
      var O = m, R = [m[0] - 22, m[1] - 40], H = [m[0] + 34, m[1] + (i % 2 ? -22 : 22)];
      s += ln(O[0], O[1], R[0], R[1]) + ln(O[0], O[1], H[0], H[1]);
      s += at(R[0], R[1], 'C₂H₅') + at(O[0], O[1], 'O', { b: 1, c: RED }) + at(H[0], H[1], 'H', { c: NAVY });
    });
    s += ln(103, 135, 145, 147, OR, 2, '3 3') + ln(203, 125, 245, 113, OR, 2, '3 3') + ln(303, 135, 318, 140, OR, 2, '3 3');
    s += tx(160, 205, 'O–H···O hydrogen bonds hold the molecules together:', { mid: 1, c: MUT, fs: 11 }) + tx(160, 221, 'extra energy is needed to boil an alcohol.', { mid: 1, c: MUT, fs: 11 });
    /* ethanol and water */
    s += ln(400, 110, 378, 70) + ln(400, 110, 434, 132) + at(378, 70, 'C₂H₅') + at(400, 110, 'O', { b: 1, c: RED }) + at(434, 132, 'H', { c: NAVY });
    s += ln(475, 140, 505, 120) + ln(475, 140, 470, 178) + at(475, 140, 'O', { b: 1, c: RED }) + at(505, 120, 'H', { c: NAVY }) + at(470, 178, 'H', { c: NAVY });
    s += ln(443, 135, 464, 139, OR, 2, '3 3');
    s += ln(513, 113, 545, 92, OR, 2, '3 3') + at(560, 84, 'O', { b: 1, c: RED }) + ln(560, 84, 590, 70) + at(590, 70, 'H', { c: NAVY }) + ln(560, 84, 578, 115) + at(578, 115, 'H', { c: NAVY });
    s += tx(470, 205, 'Lower alcohols H-bond with water and dissolve;', { mid: 1, c: MUT, fs: 11 }) + tx(470, 221, 'a longer alkyl chain lowers solubility.', { mid: 1, c: MUT, fs: 11 });
    return s + '</svg>';
  })();

  /* 5. E1 dehydration of 2-methylpropan-2-ol, three steps with curly arrows */
  var FIG_E1 = (function () {
    var s = frame(680, 280);
    s += tx(340, 24, 'Acid-catalysed dehydration of 2-methylpropan-2-ol (E1, through a carbocation)', { mid: 1, b: 1, c: NAVY, fs: 13 });
    /* step 1: alcohol and H+ */
    s += ln(75, 130, 75, 90) + ln(75, 130, 36, 130) + ln(75, 130, 75, 170) + ln(75, 130, 116, 130) + ln(116, 130, 148, 130);
    s += at(75, 90, 'CH₃') + at(34, 130, 'H₃C') + at(75, 170, 'CH₃') + at(75, 130, 'C') + at(116, 130, 'O', { b: 1, c: RED }) + at(148, 130, 'H');
    s += lp(116, 116, false, RED) + lp(116, 144, false, RED);
    s += tx(150, 80, 'H', { b: 1, c: NAVY, fs: 13 }) + pos(163, 73);
    s += curly(118, 112, 122, 82, 143, 79);
    s += eqm(178, 208, 130);
    /* step 2: oxonium ion loses water */
    s += ln(274, 130, 274, 90) + ln(274, 130, 235, 130) + ln(274, 130, 274, 170) + ln(274, 130, 315, 130) + ln(315, 130, 345, 110) + ln(315, 130, 345, 150);
    s += at(274, 90, 'CH₃') + at(233, 130, 'H₃C') + at(274, 170, 'CH₃') + at(274, 130, 'C') + at(315, 130, 'O', { b: 1, c: RED }) + at(350, 108, 'H') + at(350, 152, 'H');
    s += pos(305, 113) + lp(315, 144, false, RED);
    s += curly(293, 133, 296, 160, 311, 147);
    s += arr(366, 130, 402, 130) + tx(384, 120, 'slow', { mid: 1, c: OR, fs: 11 }) + tx(384, 148, '− H₂O', { mid: 1, c: MUT, fs: 11 });
    /* step 3: carbocation loses a beta hydrogen to a water molecule */
    s += ln(462, 130, 462, 172) + ln(462, 130, 423, 130) + ln(462, 130, 506, 130) + ln(506, 130, 506, 92) + ln(506, 130, 506, 170) + ln(506, 130, 546, 130);
    s += at(421, 130, 'H₃C') + at(462, 172, 'CH₃') + at(462, 130, 'C') + at(506, 130, 'C') + at(506, 92, 'H', { c: NAVY }) + at(506, 170, 'H') + at(546, 130, 'H');
    s += pos(450, 114, OR);
    s += at(578, 66, 'H₂O', { c: RED }) + lp(565, 55, false, RED);
    s += curly(562, 60, 535, 66, 514, 86);
    s += curly(506, 112, 486, 104, 484, 125);
    s += tx(90, 212, 'Step 1: O takes up H⁺', { mid: 1, b: 1, fs: 11 }) + tx(90, 228, 'oxonium ion forms (fast)', { mid: 1, c: MUT, fs: 11 });
    s += tx(280, 212, 'Step 2: C–O bond breaks', { mid: 1, b: 1, fs: 11 }) + tx(280, 228, '3° carbocation + H₂O (slow step)', { mid: 1, c: MUT, fs: 11 });
    s += tx(500, 212, 'Step 3: water removes a β-H', { mid: 1, b: 1, fs: 11 }) + tx(500, 228, 'C=C forms, H⁺ is given back', { mid: 1, c: MUT, fs: 11 });
    s += tx(340, 262, 'Overall: (CH₃)₃C–OH → (CH₃)₂C=CH₂ + H₂O   (2-methylpropene; the acid is regenerated)', { mid: 1, b: 1, c: GRN, fs: 12 });
    return s + '</svg>';
  })();

  /* 6. Victor Meyer test flow chart */
  var FIG_VM = (function () {
    var s = frame(640, 360), xs = [110, 320, 530], ys = [62, 120, 178, 240, 306];
    s += tx(320, 26, 'Victor Meyer test: the same four steps, three different endings', { mid: 1, b: 1, c: NAVY, fs: 13 });
    var col = [
      ['1° alcohol', 'R–CH₂–OH', 'R–CH₂–I', 'R–CH₂–NO₂', ['R–C(=N–OH)–NO₂', 'nitrolic acid'], 'Blood-red colour', RED],
      ['2° alcohol', 'R₂CH–OH', 'R₂CH–I', 'R₂CH–NO₂', ['R₂C(NO)–NO₂', 'pseudonitrole'], 'Blue colour', NAVY],
      ['3° alcohol', 'R₃C–OH', 'R₃C–I', 'R₃C–NO₂', ['no α-hydrogen:', 'no reaction'], 'Colourless', MUT]
    ];
    var rg = ['P / I₂', 'AgNO₂', 'HNO₂', 'KOH'];
    col.forEach(function (c, i) {
      var x = xs[i];
      s += tx(x, 46, c[0], { mid: 1, b: 1, c: c[6], fs: 12 });
      s += box(x - 85, ys[0] - 4, 170, 30) + tx(x, ys[0] + 15, c[1], { mid: 1, b: 1 });
      s += box(x - 85, ys[1] - 4, 170, 30) + tx(x, ys[1] + 15, c[2], { mid: 1 });
      s += box(x - 85, ys[2] - 4, 170, 30) + tx(x, ys[2] + 15, c[3], { mid: 1 });
      s += box(x - 85, ys[3] - 4, 170, 40) + tx(x, ys[3] + 12, c[4][0], { mid: 1 }) + tx(x, ys[3] + 29, c[4][1], { mid: 1, c: MUT, fs: 11 });
      s += box(x - 85, ys[4] - 4, 170, 30, i === 2 ? '#FFFFFF' : (i === 0 ? '#FBEAEA' : '#EAF0FB'), c[6]) + tx(x, ys[4] + 15, c[5], { mid: 1, b: 1, c: c[6] });
      [[ys[0] + 26, ys[1] - 4], [ys[1] + 26, ys[2] - 4], [ys[2] + 26, ys[3] - 4], [ys[3] + 36, ys[4] - 4]].forEach(function (p, k) { s += arr(x, p[0], x, p[1], MUT, 1.5) + tx(x + 8, (p[0] + p[1]) / 2 + 4, rg[k], { c: OR, fs: 11 }); });
    });
    return s + '</svg>';
  })();

  /* 7. reactions of glycerol, as a wheel */
  var FIG_GLY = (function () {
    var s = frame(660, 330), cx = 330, cy = 165;
    var spokes = [
      [120, 52, 'Glyceryl trinitrate (TNG)', 'conc. HNO₃ + conc. H₂SO₄'],
      [540, 52, 'Acrolein, CH₂=CH–CHO', 'KHSO₄ or conc. H₂SO₄, heat'],
      [110, 165, 'Glyceric + tartronic acid', 'dilute HNO₃'],
      [550, 165, 'Glycerose', 'bromine water (mild oxidation)'],
      [120, 280, 'Mesoxalic acid', 'bismuth nitrate'],
      [540, 280, 'HCHO + HCOOH', 'HIO₄ or lead tetra-acetate'],
      [330, 300, 'Oxalic acid', 'acidified KMnO₄']
    ];
    spokes.forEach(function (p) { s += ln(cx, cy, p[0], p[1], LINE, 2); });
    spokes.forEach(function (p) { s += box(p[0] - 100, p[1] - 22, 200, 44) + tx(p[0], p[1] - 3, p[2], { mid: 1, b: 1, fs: 11.5 }) + tx(p[0], p[1] + 14, p[3], { mid: 1, c: OR, fs: 11 }); });
    s += box(cx - 95, cy - 34, 190, 64, '#EEF3FB', NAVY) + tx(cx, cy - 12, 'Glycerol', { mid: 1, b: 1, c: NAVY, fs: 14 }) + tx(cx, cy + 6, 'HOCH₂–CH(OH)–CH₂OH', { mid: 1, fs: 12 }) + tx(cx, cy + 22, 'propane-1,2,3-triol', { mid: 1, c: MUT, fs: 11 });
    return s + '</svg>';
  })();

  /* 8. the cumene process */
  var FIG_CUM = (function () {
    var s = frame(660, 250);
    s += tx(330, 24, 'Cumene process: phenol and acetone from benzene, propene and air', { mid: 1, b: 1, c: NAVY, fs: 13 });
    s += box(20, 50, 180, 54) + tx(110, 72, 'C₆H₆ + CH₂=CH–CH₃', { mid: 1, b: 1 }) + tx(110, 92, 'benzene + propene', { mid: 1, c: MUT, fs: 11 });
    s += arr(200, 77, 262, 77, OR, 2) + tx(231, 68, 'H₃PO₄', { mid: 1, c: OR, fs: 11 }) + tx(231, 96, '523 K', { mid: 1, c: OR, fs: 11 });
    s += box(264, 50, 170, 54) + tx(349, 72, 'C₆H₅–CH(CH₃)₂', { mid: 1, b: 1 }) + tx(349, 92, 'cumene (isopropylbenzene)', { mid: 1, c: MUT, fs: 11 });
    s += arr(434, 77, 476, 77, OR, 2) + tx(455, 68, 'O₂', { mid: 1, c: OR, fs: 11 }) + tx(455, 96, '(air)', { mid: 1, c: OR, fs: 11 });
    s += box(478, 50, 162, 54) + tx(559, 72, 'C₆H₅–C(CH₃)₂–O–O–H', { mid: 1, b: 1, fs: 11.5 }) + tx(559, 92, 'cumene hydroperoxide', { mid: 1, c: MUT, fs: 11 });
    s += arr(559, 104, 559, 150, OR, 2) + tx(550, 132, 'dilute H₂SO₄ (H⁺, H₂O)', { end: 1, c: OR, fs: 11 });
    s += box(300, 152, 340, 54, '#EAF5EF', GRN) + tx(470, 174, 'C₆H₅OH  +  CH₃COCH₃', { mid: 1, b: 1, c: GRN }) + tx(470, 194, 'phenol  +  acetone (useful by-product)', { mid: 1, c: MUT, fs: 11 });
    s += tx(150, 168, 'The hydroperoxide rearranges in acid:', { mid: 1, c: MUT, fs: 11 }) + tx(150, 184, 'the phenyl group moves from C to O,', { mid: 1, c: MUT, fs: 11 }) + tx(150, 200, 'then the product splits into two.', { mid: 1, c: MUT, fs: 11 });
    s += tx(330, 234, 'Three cheap raw materials, two saleable products: the main industrial route to phenol.', { mid: 1, c: NAVY, fs: 11 });
    return s + '</svg>';
  })();

  /* 9. resonance structures of the phenoxide ion */
  var FIG_RES = (function () {
    var s = frame(680, 230), r = 26, cy = 124, xs = [72, 206, 340, 474, 608];
    s += tx(340, 24, 'Phenoxide ion: the negative charge is spread over O and the ortho and para carbons', { mid: 1, b: 1, c: NAVY, fs: 13 });
    var defs = [[[1, 3, 5], 'O'], [[1, 3], 5], [[1, 4], 3], [[2, 4], 1], [[0, 2, 4], 'O']];
    defs.forEach(function (d, i) {
      var cx = xs[i], top = cy - r, oy = cy - r - 22;
      s += ring(cx, cy, r, d[0]);
      if (d[1] === 'O') {
        s += ln(cx, top, cx, oy + 8) + at(cx, oy, 'O', { b: 1, c: RED });
        s += lp(cx - 11, oy, true, RED) + lp(cx + 11, oy, true, RED) + lp(cx, oy - 12, false, RED) + neg(cx + 21, oy - 12);
      } else {
        s += ln(cx - 3, top, cx - 3, oy + 8) + ln(cx + 3, top, cx + 3, oy + 8) + at(cx, oy, 'O', { b: 1, c: RED });
        s += lp(cx - 11, oy, true, RED) + lp(cx + 11, oy, true, RED);
        var p = V(cx, cy, r, d[1]), u = [(p[0] - cx) / r, (p[1] - cy) / r];
        s += neg(+(p[0] + u[0] * 12).toFixed(1), +(p[1] + u[1] * 12).toFixed(1));
      }
      s += tx(cx, 186, ['I', 'II', 'III', 'IV', 'V'][i], { mid: 1, b: 1, c: MUT });
      if (i < 4) s += both(cx + 44, xs[i + 1] - 44, cy, NAVY);
    });
    s += tx(340, 210, 'I and V: charge on oxygen.  II, III, IV: charge on the two ortho carbons and the para carbon.', { mid: 1, c: MUT, fs: 11 });
    return s + '</svg>';
  })();

  /* 10. products of electrophilic substitution of phenol */
  var FIG_PHP = (function () {
    var s = frame(680, 210), r = 24, cy = 104, k = [1, 3, 5];
    s += tx(340, 22, 'Four products to draw from memory', { mid: 1, b: 1, c: NAVY, fs: 13 });
    s += ring(90, cy, r, k) + sub(90, cy, r, 0, 'OH', { tc: RED, b: 1 }) + sub(90, cy, r, 1, 'COOH', { tc: NAVY, b: 1 });
    s += ring(255, cy, r, k) + sub(255, cy, r, 0, 'OH', { tc: RED, b: 1 }) + sub(255, cy, r, 1, 'CHO', { tc: NAVY, b: 1 });
    s += ring(420, cy, r, k) + sub(420, cy, r, 0, 'OH', { tc: RED, b: 1 }) + sub(420, cy, r, 1, 'Br', { tc: NAVY, b: 1 }) + sub(420, cy, r, 3, 'Br', { tc: NAVY, b: 1 }) + sub(420, cy, r, 5, 'Br', { tc: NAVY, b: 1 });
    s += ring(590, cy, r, k) + sub(590, cy, r, 0, 'OH', { tc: RED, b: 1 }) + sub(590, cy, r, 1, 'NO₂', { tc: NAVY, b: 1 }) + sub(590, cy, r, 3, 'NO₂', { tc: NAVY, b: 1 }) + sub(590, cy, r, 5, 'O₂N', { tc: NAVY, b: 1 });
    s += tx(90, 180, 'Salicylic acid', { mid: 1, b: 1, fs: 11.5 }) + tx(90, 196, 'Kolbe reaction', { mid: 1, c: OR, fs: 11 });
    s += tx(255, 180, 'Salicylaldehyde', { mid: 1, b: 1, fs: 11.5 }) + tx(255, 196, 'Reimer–Tiemann reaction', { mid: 1, c: OR, fs: 11 });
    s += tx(420, 180, '2,4,6-Tribromophenol', { mid: 1, b: 1, fs: 11.5 }) + tx(420, 196, 'bromine water: white ppt', { mid: 1, c: OR, fs: 11 });
    s += tx(590, 180, 'Picric acid', { mid: 1, b: 1, fs: 11.5 }) + tx(590, 196, 'conc. HNO₃ + conc. H₂SO₄', { mid: 1, c: OR, fs: 11 });
    return s + '</svg>';
  })();

  /* 11. Williamson synthesis: SN2 attack of an alkoxide on a primary halide */
  var FIG_SN2 = (function () {
    var s = frame(680, 240);
    s += tx(340, 24, 'Williamson synthesis: CH₃O⁻ + CH₃CH₂–Br → CH₃–O–CH₂CH₃ + Br⁻ (SN2, one step)', { mid: 1, b: 1, c: NAVY, fs: 13 });
    /* nucleophile */
    s += ln(42, 120, 78, 120) + at(36, 120, 'H₃C') + at(82, 120, 'O', { b: 1, c: RED });
    s += lp(82, 106, false, RED) + lp(82, 134, false, RED) + lp(94, 120, true, RED) + neg(96, 101);
    /* substrate: carbon with H, H, CH3 on the near side and Br leaving to the right */
    s += ln(190, 120, 168, 88) + ln(190, 120, 166, 152) + ln(190, 120, 214, 88) + ln(190, 120, 238, 120);
    s += at(190, 120, 'C') + at(166, 86, 'H') + at(164, 154, 'H') + at(218, 84, 'CH₃') + at(250, 120, 'Br', { b: 1, c: NAVY });
    s += curly(98, 118, 140, 104, 179, 118);
    s += curly(214, 122, 226, 148, 246, 132);
    s += arr(276, 120, 306, 120);
    /* transition state */
    s += '<path d="M327 106 L319 106 L319 164 L327 164 M513 106 L521 106 L521 164 L513 164" fill="none" stroke="' + MUT + '" stroke-width="1.8"/>' + tx(532, 100, '‡', { b: 1, c: MUT, fs: 14 }) + neg(538, 108, MUT);
    s += ln(366, 120, 404, 120, INK, 1.6, '4 3') + ln(420, 120, 462, 120, INK, 1.6, '4 3') + ln(412, 120, 412, 86) + ln(412, 120, 396, 152) + ln(412, 120, 430, 152);
    s += at(352, 120, 'CH₃O', { c: RED }) + at(412, 120, 'C') + at(412, 84, 'CH₃') + at(394, 156, 'H') + at(432, 156, 'H') + at(476, 120, 'Br', { c: NAVY });
    s += tx(352, 102, 'δ−', { mid: 1, c: RED, fs: 11 }) + tx(476, 102, 'δ−', { mid: 1, c: NAVY, fs: 11 });
    s += arr(552, 120, 580, 120);
    s += tx(628, 116, 'CH₃OCH₂CH₃', { mid: 1, b: 1, c: GRN, fs: 12 }) + tx(628, 134, '+ Br⁻', { mid: 1, b: 1, c: GRN, fs: 12 });
    s += tx(140, 196, 'Back-side attack on the carbon', { mid: 1, b: 1, fs: 11 }) + tx(140, 212, 'that carries the halogen', { mid: 1, c: MUT, fs: 11 });
    s += tx(415, 196, 'Transition state: O–C forming, C–Br breaking;', { mid: 1, b: 1, fs: 11 }) + tx(415, 212, 'H, H and CH₃ lie in one plane', { mid: 1, c: MUT, fs: 11 });
    s += tx(620, 196, 'Ether', { mid: 1, b: 1, fs: 11 }) + tx(620, 212, 'methoxyethane', { mid: 1, c: MUT, fs: 11 });
    return s + '</svg>';
  })();

  /* 12. cleavage of ethers by HI: which side becomes the iodide */
  var FIG_HI = (function () {
    var s = frame(660, 250);
    s += tx(330, 24, 'Ether + HI: protonate the oxygen, then decide where I⁻ goes', { mid: 1, b: 1, c: NAVY, fs: 13 });
    var rows = [
      [64, 'CH₃–O–CH₂CH₃', 'methoxyethane (1° and methyl)', 'CH₃–I  +  CH₃CH₂–OH', 'SN2: I⁻ attacks the less hindered CH₃'],
      [130, '(CH₃)₃C–O–CH₃', 'tert-butyl methyl ether', '(CH₃)₃C–I  +  CH₃–OH', 'SN1: the stable 3° carbocation forms'],
      [196, 'C₆H₅–O–CH₃', 'anisole (methoxybenzene)', 'C₆H₅–OH  +  CH₃–I', 'aryl C–O bond is not broken']
    ];
    rows.forEach(function (rw) {
      var y = rw[0];
      s += box(20, y - 20, 200, 50) + tx(120, y + 1, rw[1], { mid: 1, b: 1 }) + tx(120, y + 19, rw[2], { mid: 1, c: MUT, fs: 11 });
      s += arr(222, y + 5, 300, y + 5, OR, 2) + tx(261, y - 3, 'HI', { mid: 1, c: OR, b: 1, fs: 11 }) + tx(261, y + 21, 'heat', { mid: 1, c: OR, fs: 11 });
      s += box(302, y - 20, 336, 50, '#EAF5EF', GRN) + tx(470, y + 1, rw[3], { mid: 1, b: 1, c: GRN }) + tx(470, y + 19, rw[4], { mid: 1, c: MUT, fs: 11 });
    });
    s += tx(330, 240, 'With excess HI the alcohol formed (not a phenol) is also turned into its iodide.', { mid: 1, c: NAVY, fs: 11 });
    return s + '</svg>';
  })();

  window.TC12 = {
    id: 'u11', name: 'Class 12 Chemistry (TN)',
    lead: 'This unit opens the organic half of Volume 2. One functional group, –OH, runs through it: on an sp³ carbon it makes an alcohol, on a benzene ring a phenol, and with a second carbon in place of the H an ether. Learn to classify and name first, then the preparations (each reagent decides where the OH goes), then the reactions grouped by the bond that breaks: O–H (acidity, esters), C–O (halides, dehydration with Saytzeff’s rule) and oxidation. The tests (Lucas, Victor Meyer, ferric chloride) and the phenol name reactions (Kolbe, Reimer–Tiemann, coupling, phthalein) are sure marks in Part I and Part II. Close with ethers: Williamson synthesis and cleavage by HI, both asked with their mechanisms.',
    path: [
      ['Classify and name', 'Sort alcohols into 1°, 2° and 3°, allylic, benzylic and phenols, and name them by IUPAC rules. Work the naming lab until every answer is right on the first try.'],
      ['Preparations', 'Learn the five ways to make an alcohol with one example each, and which one gives Markovnikov or anti-Markovnikov products. Practise Grignard planning: which carbonyl gives a 1°, 2° or 3° alcohol.'],
      ['Reactions of alcohols', 'Group them by the bond that breaks: O–H (sodium, esters), C–O (HX, PCl₅, SOCl₂, dehydration) and oxidation. Write the E1 mechanism and Saytzeff’s rule until you can do them without notes.'],
      ['Tests, glycol and glycerol', 'Learn Lucas and Victor Meyer as tables of observations; learn the glycol and glycerol reactions as two reaction wheels. Use the test-identification lab and the balancing lab.'],
      ['Phenols', 'Four preparations (cumene, Dow, sulphonic acid, aniline), the resonance argument for acidity with substituent effects, and the reactions: Kolbe, Reimer–Tiemann, bromination, nitration, coupling, phthalein, ferric chloride and Liebermann. Do the acidity order lab.'],
      ['Ethers', 'Williamson synthesis with its SN2 mechanism and the right choice of halide; cleavage by HI (which side becomes the iodide); anisole substitution; uses. Then practise every question here on paper and finish with the memory cards.']
    ],
    cold: [
      ['Who is 1°, 2°, 3°', 'Count the carbons attached to the carbon that carries OH: one (1°), two (2°), three (3°). Phenol has OH on an sp² ring carbon.'],
      ['Markovnikov or not', 'H₂O with acid puts OH on the more substituted carbon (propene gives propan-2-ol); B₂H₆ then H₂O₂/OH⁻ puts OH on the less substituted carbon (propan-1-ol).'],
      ['Grignard rule', 'HCHO gives a 1° alcohol, any other aldehyde a 2° alcohol, a ketone a 3° alcohol (in dry ether, then H₃O⁺).'],
      ['Saytzeff’s rule', 'In dehydration the more substituted (more stable) alkene is the major product: butan-2-ol gives mainly but-2-ene. Ease of dehydration: 3° > 2° > 1°.'],
      ['Acid strengths', 'Carboxylic acid > phenol (pKa 10, phenoxide resonance) > water > ethanol. −NO₂ at o or p makes phenol much stronger; −CH₃ makes it weaker. Alcohols: 1° > 2° > 3°.'],
      ['Ethers', 'Williamson: alkoxide + 1° halide (SN2). With HI the iodide forms on the smaller group (SN2) or on the 3° group (SN1); anisole always gives phenol + CH₃I.']
    ],
    topics: [
      {
        id: 'classify', icon: '🏷️', name: 'Classification, IUPAC names and structure of alcohols', sec: '11.1 and 11.2, with the structure of the functional group',
        idea: '<p>Hydroxy compounds carry one or more <b>–OH (hydroxyl) groups</b>. The textbook classifies them in two ways.</p><ul><li><b>By the number of OH groups</b>: <b>monohydric</b> (one OH, ethanol), <b>dihydric</b> (two, ethane-1,2-diol or glycol), <b>trihydric</b> (three, propane-1,2,3-triol or glycerol).</li><li><b>By the carbon that carries the OH</b> (monohydric compounds). On an <b>sp³ carbon</b>: <b>primary (1°)</b> RCH₂OH, <b>secondary (2°)</b> R₂CHOH, <b>tertiary (3°)</b> R₃COH, <b>allylic</b> (OH on the carbon next to a C=C, CH₂=CH–CH₂OH) and <b>benzylic</b> (OH on the carbon next to a ring, C₆H₅CH₂OH). On an <b>sp² carbon</b>: <b>vinylic</b> (CH₂=CH–OH, which is unstable and changes to ethanal) and <b>phenols</b> (OH on a benzene ring).</li></ul><p><b>IUPAC names.</b> Prefix (substituents) + root word (longest chain that contains the carbon bearing OH) + primary suffix (-ane, -ene) + secondary suffix <b>-ol</b>. Number the chain so the OH carbon gets the <b>lowest number</b>, even ahead of a double bond or a substituent. Drop the final e of the alkane only before a vowel: propan-1-ol, but propane-1,2-diol.</p><p><b>Structure.</b> The oxygen of an alcohol is <b>sp³ hybridised</b>: two of its hybrid orbitals make σ bonds (to C and to H) and two hold lone pairs. Lone pair–lone pair repulsion squeezes the <b>C–O–H angle to 108.9°</b> in methanol, slightly below the tetrahedral 109.5°. In an ether, the two bulky alkyl groups push the C–O–C angle open to 111.7° in methoxymethane. In phenol, the C–O bond is shorter than in methanol because the lone pair on O is partly shared with the ring.</p>',
        fig: FIG_CLASS, cap: 'How the textbook classifies hydroxy compounds: by the number of OH groups, then (for monohydric compounds) by the kind of carbon that carries the OH.',
        figs: [{ svg: FIG_SHAPE, cap: 'Shape at oxygen. The sp³ oxygen of methanol carries two lone pairs and closes the C–O–H angle to 108.9°; in methoxymethane the two methyl groups open the angle to 111.7°.' }],
        f: [
          ['Primary (1°)', 'OH on a carbon bonded to one other carbon: CH₃CH₂OH ethanol, (CH₃)₂CHCH₂OH 2-methylpropan-1-ol (methanol is grouped with them)'],
          ['Secondary (2°)', 'OH on a carbon bonded to two carbons: CH₃CH(OH)CH₃ propan-2-ol, CH₃CH(OH)CH₂CH₃ butan-2-ol'],
          ['Tertiary (3°)', 'OH on a carbon bonded to three carbons: (CH₃)₃COH 2-methylpropan-2-ol (tert-butyl alcohol)'],
          ['Allylic, benzylic', 'CH₂=CH–CH₂OH prop-2-en-1-ol (allyl alcohol); C₆H₅CH₂OH phenylmethanol (benzyl alcohol)'],
          ['Common and IUPAC names', 'isopropyl alcohol = propan-2-ol; sec-butyl alcohol = butan-2-ol; neopentyl alcohol = 2,2-dimethylpropan-1-ol; ethylene glycol = ethane-1,2-diol; glycerol = propane-1,2,3-triol'],
          ['Numbering rule', 'the carbon carrying OH gets the lowest possible number; the chain must contain that carbon'],
          ['Structure', 'O is sp³; C–O–H angle 108.9° in methanol (lone pair repulsion); C–O–C 111.7° in methoxymethane']
        ],
        ex: [
          ['Name and classify: (i) CH₃CH(CH₃)CH(OH)CH₃ (ii) (CH₃)₂C(OH)CH₂CH₃ (iii) CH₂=CHCH(OH)CH₃ (iv) HOCH₂CH(OH)CH₃.', '(i) Longest chain with the OH carbon: four carbons; number from the end nearer OH: C2 has OH, C3 has CH₃. <b>3-methylbutan-2-ol</b>, a 2° alcohol.<br>(ii) Chain of four carbons, OH and CH₃ both on C2: <b>2-methylbutan-2-ol</b>, a 3° alcohol.<br>(iii) OH gets the lowest number: C2; the double bond starts at C3: <b>but-3-en-2-ol</b>, a 2° alcohol that is also allylic.<br>(iv) Two OH groups on C1 and C2 of a propane chain: <b>propane-1,2-diol</b>, a dihydric alcohol (the e of propane is kept because -diol starts with a consonant).'],
          ['Write the structures and IUPAC names of all alcohols of molecular formula C₅H₁₂O and classify each.', 'Eight alcohols:<br>1° (four): CH₃(CH₂)₃CH₂OH pentan-1-ol; CH₃CH₂CH(CH₃)CH₂OH 2-methylbutan-1-ol; (CH₃)₂CHCH₂CH₂OH 3-methylbutan-1-ol; (CH₃)₃CCH₂OH 2,2-dimethylpropan-1-ol.<br>2° (three): CH₃CH(OH)CH₂CH₂CH₃ pentan-2-ol; CH₃CH₂CH(OH)CH₂CH₃ pentan-3-ol; (CH₃)₂CHCH(OH)CH₃ 3-methylbutan-2-ol.<br>3° (one): (CH₃)₂C(OH)CH₂CH₃ 2-methylbutan-2-ol.']
        ],
        rules: [['The OH carbon decides the class, not the size of the molecule.', 'Neopentyl alcohol, (CH₃)₃CCH₂OH, has a bulky tert-butyl group but its OH carbon carries only one carbon: it is primary.'], ['Lowest number to the OH, before the double bond.', 'CH₂=CHCH(OH)CH₃ is but-3-en-2-ol, not but-1-en-3-ol.']],
        hooks: [['Count the carbon friends of the C–OH carbon.', 'One friend: 1°. Two: 2°. Three: 3°. Hydrogens do not count.'], ['Allylic sits next to the alkene, vinylic sits on it.', 'CH₂=CH–CH₂OH is allylic (stable); CH₂=CH–OH is vinylic (an enol, unstable).']],
        mist: ['Calling benzyl alcohol a phenol. Its OH is on the CH₂ (sp³) carbon, not on the ring: it is a primary benzylic alcohol.', 'Writing propan-1,2-diol. Before a consonant (d of diol) keep the e: propane-1,2-diol.', 'Choosing the longest chain even when it does not contain the carbon that carries OH.'],
        board: 'Part I asks the IUPAC name of a drawn alcohol (the book-back has 4-chloro-2,3-dimethylpentan-1-ol) or the class of a given alcohol. Part II asks to classify given alcohols, or to write the isomeric alcohols of C₄H₁₀O or C₅H₁₂O with names.',
        ask: ['1 mark: IUPAC name of a given alcohol', '1 mark: which of these is a 3° alcohol?', '2 marks: classify the alcohols as 1°, 2° or 3° and name them', '3 marks: write all the isomeric alcohols of C₅H₁₂O with IUPAC names'],
        lab: 'namesort'
      },
      {
        id: 'prep', icon: '⚗️', name: 'Preparation of alcohols', sec: 'Preparation of alcohols (methods 1 to 5)',
        idea: '<p>The textbook gives five general methods. For each, know the reagent, an example, and what kind of alcohol it gives.</p><ol><li><b>From alkyl halides</b>: heating with <b>aqueous NaOH</b> replaces X by OH. Primary halides react by SN2; secondary and tertiary mostly by SN1 (through a carbocation).</li><li><b>From alkenes (acid-catalysed hydration)</b>: water adds across C=C in the presence of <b>conc. H₂SO₄</b>, following <b>Markovnikov’s rule</b>: H goes to the carbon with more hydrogens, OH to the more substituted carbon. Propene gives propan-2-ol.</li><li><b>From Grignard reagents</b>: RMgX adds to a carbonyl compound in <b>dry ether</b>; acid hydrolysis then gives the alcohol. <b>Methanal gives a 1° alcohol, other aldehydes give 2°, ketones give 3°</b>. An ester with two moles of RMgX also gives a 3° alcohol.</li><li><b>Hydroboration–oxidation</b>: diborane adds to the alkene to give a trialkylborane, which <b>H₂O₂ in NaOH</b> oxidises to the alcohol. The result is <b>anti-Markovnikov</b>: propene gives propan-1-ol.</li><li><b>Reduction of carbonyl compounds</b>: aldehydes give 1°, ketones 2° alcohols; acids and esters give 1° alcohols with LiAlH₄. <b>LiAlH₄</b> (in ether or THF, then hydrolysis) does <b>not reduce C=C</b>, so it turns an unsaturated aldehyde into an unsaturated alcohol. NaBH₄ and H₂/Ni (or Pt, Pd) also reduce C=O.</li></ol>',
        fig: FIG_ADD, cap: 'The same alkene, two products: acid-catalysed hydration follows Markovnikov’s rule, hydroboration–oxidation does the opposite.',
        f: [
          ['Hydrolysis', 'R–X + NaOH(aq) → R–OH + NaX (heat)'],
          ['Hydration', 'Markovnikov: OH ends on the more substituted carbon of the C=C; acid catalyst (conc. H₂SO₄), carbocation intermediate'],
          ['Hydroboration–oxidation', 'anti-Markovnikov: OH ends on the less substituted carbon; no carbocation, so no rearrangement'],
          ['Grignard + HCHO', '1° alcohol with one more carbon than R: RCH₂OH'],
          ['Grignard + RCHO', '2° alcohol R′CH(OH)R; HCOOC₂H₅ (an ester of formic acid) with 2 RMgX gives R₂CHOH with two identical groups'],
          ['Grignard + ketone or ester', '3° alcohol; an ester R′COOR″ needs two moles of RMgX and gives R′C(OH)R₂'],
          ['LiAlH₄', 'reduces CHO, C=O, COOH and COOR to alcohols; leaves C=C untouched']
        ],
        rx: [
          ['CH₃CH₂Br + NaOH(aq) → CH₃CH₂OH + NaBr', 'hydrolysis of bromoethane; heat'],
          ['C₆H₅CH₂Cl + NaOH(aq) → C₆H₅CH₂OH + NaCl', 'benzyl chloride to benzyl alcohol (book-back conversion)'],
          ['CH₃CH=CH₂ + H₂O → CH₃CH(OH)CH₃', 'conc. H₂SO₄ catalyst: Markovnikov hydration of propene, propan-2-ol'],
          ['(CH₃)₂C=CH₂ + H₂O → (CH₃)₃C–OH', 'acid-catalysed hydration of 2-methylpropene: 2-methylpropan-2-ol (3°)'],
          ['6CH₃CH=CH₂ + B₂H₆ → 2(CH₃CH₂CH₂)₃B', 'hydroboration (in ether or THF): tripropylborane'],
          ['(CH₃CH₂CH₂)₃B + 3H₂O₂ → 3CH₃CH₂CH₂OH + B(OH)₃', 'oxidation with H₂O₂ in NaOH: propan-1-ol, anti-Markovnikov'],
          ['HCHO + CH₃MgBr → CH₃CH₂OMgBr; CH₃CH₂OMgBr + H₂O → CH₃CH₂OH + Mg(OH)Br', 'dry ether, then acid hydrolysis: methanal gives ethanol (1°)'],
          ['CH₃CHO + CH₃MgBr → (CH₃)₂CHOMgBr → (CH₃)₂CHOH', 'ethanal gives propan-2-ol (2°); hydrolysis with dilute acid'],
          ['CH₃COCH₃ + CH₃MgBr → (CH₃)₃COMgBr → (CH₃)₃COH', 'propanone gives 2-methylpropan-2-ol (3°)'],
          ['C₆H₅COOCH₃ + 2C₂H₅MgBr → C₆H₅C(OH)(C₂H₅)₂', 'then H₃O⁺: methyl benzoate gives 3-phenylpentan-3-ol (3°); the first mole makes propiophenone, the second adds to it'],
          ['CH₃CH₂CH=CHCHO + 2[H] → CH₃CH₂CH=CHCH₂OH', 'LiAlH₄ then hydrolysis: pent-2-enal gives pent-2-en-1-ol, the C=C is untouched'],
          ['CH₃COCH₃ + 2[H] → CH₃CH(OH)CH₃', 'LiAlH₄ or NaBH₄ or H₂/Ni: a ketone gives a 2° alcohol']
        ],
        der: [
          {
            kind: 'Mechanism', h: 'Acid-catalysed hydration of propene (Markovnikov addition)',
            steps: [
              'Step 1 (protonation of the alkene): the π electrons of C=C attack H⁺ (from H₃O⁺). The H goes to the CH₂ end, so the positive charge stays on the middle carbon: the more stable <b>2° carbocation</b> CH₃–C⁺H–CH₃ forms. This is the slow step.',
              'The alternative, H to the middle carbon, would give the less stable 1° carbocation CH₃CH₂CH₂⁺, so it does not happen to any extent. This choice is the reason for Markovnikov’s rule.',
              'Step 2 (attack of water): a lone pair on the oxygen of H₂O attacks the carbocation, giving a protonated alcohol (an oxonium ion), CH₃–CH(O⁺H₂)–CH₃.',
              'Step 3 (deprotonation): a water molecule removes H⁺ from the oxonium ion, giving propan-2-ol and regenerating H₃O⁺ (the acid is a catalyst).'
            ],
            res: 'CH₃CH=CH₂ + H₂O → CH₃CH(OH)CH₃ (propan-2-ol), through the 2° carbocation.'
          },
          {
            kind: 'Preparation', h: 'Primary, secondary and tertiary alcohols from Grignard reagents',
            steps: [
              'Prepare the Grignard reagent: R–X + Mg → R–MgX in dry ether. Moisture must be kept out, because water destroys RMgX (R–MgX + H₂O → R–H + Mg(OH)X).',
              'Addition: the carbon of R (negative end of the C–Mg bond) attacks the carbon of C=O; the oxygen takes the MgX, giving a magnesium alkoxide R–C–OMgX.',
              'Hydrolysis with dilute acid: R–C–OMgX + H₂O → R–C–OH + Mg(OH)X.',
              'Methanal (H on both sides of C=O) gives a 1° alcohol RCH₂OH; any other aldehyde R′CHO gives a 2° alcohol R′CH(OH)R; a ketone R′COR″ gives a 3° alcohol R′R″C(OH)R.',
              'To plan a synthesis, break one C–C bond at the carbon that carries OH: that carbon came from the C=O, the group you broke off came from RMgX.'
            ],
            res: 'HCHO → 1°, RCHO → 2°, R₂CO → 3°; an ester needs two moles of RMgX and also gives a 3° alcohol.'
          }
        ],
        ex: [
          ['Give the major alcohol from 2-methylbut-2-ene by (i) acid-catalysed hydration (ii) hydroboration–oxidation (iii) hydroxylation with Baeyer’s reagent.', '2-Methylbut-2-ene is (CH₃)₂C=CHCH₃.<br>(i) Markovnikov: OH goes to the more substituted carbon (C2): <b>2-methylbutan-2-ol</b>, (CH₃)₂C(OH)CH₂CH₃ (3°).<br>(ii) Anti-Markovnikov: OH goes to C3: <b>3-methylbutan-2-ol</b>, (CH₃)₂CHCH(OH)CH₃ (2°).<br>(iii) Cold dilute alkaline KMnO₄ adds OH to both carbons: <b>2-methylbutane-2,3-diol</b>, (CH₃)₂C(OH)CH(OH)CH₃.'],
          ['Using a Grignard reagent, how would you prepare (i) 2-methylpropan-2-ol (ii) prop-2-en-1-ol (allyl alcohol)?', '(i) 3° alcohol: a ketone with a Grignard reagent. CH₃COCH₃ + CH₃MgBr → (CH₃)₃C–OMgBr; hydrolysis with dilute acid gives <b>(CH₃)₃C–OH</b>.<br>(ii) A 1° alcohol, so use methanal with vinylmagnesium bromide: HCHO + CH₂=CHMgBr → CH₂=CH–CH₂–OMgBr; hydrolysis gives <b>CH₂=CH–CH₂OH</b>.'],
          ['Which carbonyl compound would you reduce with LiAlH₄ to get pent-2-en-1-ol? Why not H₂/Ni?', 'Pent-2-en-1-ol is CH₃CH₂CH=CHCH₂OH, a 1° alcohol, so start from the aldehyde <b>pent-2-enal</b>, CH₃CH₂CH=CHCHO (the acid or its ester also work with LiAlH₄).<br>LiAlH₄ reduces only the C=O and leaves the C=C. H₂/Ni would also hydrogenate the C=C and give pentan-1-ol.']
        ],
        rules: [['Markovnikov needs a carbocation.', 'Hydroboration goes through no carbocation, so its product is anti-Markovnikov and never rearranged.'], ['Grignard reagents need dry conditions and no acidic H.', 'Water, alcohols, acids and even terminal alkynes destroy RMgX by giving R–H.']],
        hooks: [['One H, two H, no H next to C=O.', 'Methanal (two H) gives 1°, other aldehydes (one H) give 2°, ketones (no H) give 3°.'], ['Boron to the terminal carbon.', 'Hydroboration: B, then OH, ends up on the CH₂ end.']],
        mist: ['Giving propan-1-ol from acid-catalysed hydration of propene. Markovnikov gives propan-2-ol; propan-1-ol needs hydroboration.', 'Forgetting the hydrolysis step in a Grignard synthesis: the addition product is a magnesium alkoxide, not the alcohol.', 'Saying LiAlH₄ reduces C=C. It does not; that is exactly why it is used for unsaturated alcohols.'],
        board: 'A favourite source of one-mark questions (which reagent gives a 3° alcohol with CH₃MgBr: methyl propanoate) and of 2- and 3-mark “how will you prepare” and “predict the products” questions on hydration versus hydroboration.',
        ask: ['1 mark: hydroboration of propene gives ...', '1 mark: which compound with CH₃MgBr gives a 3° alcohol?', '2 marks: how will you prepare ethanol from a Grignard reagent?', '3 marks: products of 2-methylbut-2-ene by hydration, hydroboration and Baeyer’s reagent'],
        lab: 'rxsort'
      },
      {
        id: 'phys', icon: '🌡️', name: 'Physical properties and uses of alcohols', sec: 'Physical properties of alcohols; uses of alcohols',
        idea: '<p>The polar O–H bond makes alcohols <b>hydrogen bond</b> with one another (association) and with water. That one fact explains the physical properties.</p><ul><li><b>Boiling point</b>: alcohols boil much higher than alkanes, aldehydes and ethers of similar mass, because the intermolecular H-bonds must be broken. Ethanol boils at 78 °C; its isomer methoxymethane, which cannot H-bond to itself, boils at −24 °C.</li><li><b>Among isomeric alcohols</b>, primary alcohols boil highest and tertiary lowest: branching makes the molecule more compact, reducing the surface area for van der Waals attraction. Butan-1-ol (118 °C) > butan-2-ol (100 °C) > 2-methylpropan-2-ol (82 °C).</li><li><b>More OH groups, higher boiling point</b>: propane-1,2,3-triol (glycerol, 290 °C) > propane-1,3-diol (214 °C) > propan-1-ol (97 °C) > propan-2-ol (82 °C).</li><li><b>Solubility</b>: lower alcohols are miscible with water because they H-bond with it. As the alkyl (hydrophobic) part grows, solubility falls.</li></ul><p><b>Uses</b> (textbook list): methanol as a solvent for paints, varnishes, shellac and gums, and as a starting material for methanal; ethanol in beverages, as a solvent for paints, dyes and transparent soaps, as power alcohol (fuel) and as a preservative for biological specimens; ethylene glycol as antifreeze in car radiators and (as its dinitrate) in explosives; glycerol as a sweetener in confectionery and beverages, in cosmetics, transparent soaps, printing inks and watch lubricants, and (as TNG) in dynamite and cordite.</p>',
        fig: FIG_HB, cap: 'Left: ethanol molecules associate through O–H···O hydrogen bonds, which raises the boiling point. Right: ethanol hydrogen bonds with water, which makes it miscible.',
        f: [
          ['Hydrogen bonding', 'O–H···O attraction between molecules (association): raises boiling point'],
          ['Ethanol vs methoxymethane', 'same formula C₂H₆O; 78 °C vs −24 °C, because the ether has no O–H to H-bond with'],
          ['Isomeric alcohols', 'b.p. 1° > 2° > 3°: butan-1-ol 118 °C, butan-2-ol 100 °C, 2-methylpropan-2-ol 82 °C'],
          ['Number of OH groups', 'glycerol 290 °C > propane-1,3-diol 214 °C > propan-1-ol 97 °C > propan-2-ol 82 °C'],
          ['Solubility', 'lower alcohols mix with water (H-bonds); solubility falls as the carbon chain grows'],
          ['Power alcohol', 'ethanol blended with petrol and used as a motor fuel']
        ],
        ex: [
          ['Arrange in increasing order of boiling point and explain: butan-2-ol, butan-1-ol, 2-methylpropan-2-ol.', 'All three are C₄H₁₀O alcohols and H-bond to the same extent; the difference is branching. More branching makes the molecule more nearly spherical, so the surface area and the van der Waals attraction fall.<br>Increasing b.p.: <b>2-methylpropan-2-ol (3°) &lt; butan-2-ol (2°) &lt; butan-1-ol (1°)</b>.'],
          ['Why is ethanol miscible with water while pentan-1-ol is only slightly soluble?', 'Both form H-bonds with water through their OH. In ethanol the small C₂H₅ group barely disturbs the water network, so it mixes in all proportions. In pentan-1-ol the larger hydrophobic C₅H₁₁ chain breaks more water–water H-bonds than the single OH can make up for, so solubility is small.']
        ],
        rules: [['More OH means higher boiling point and greater solubility.', 'Glycerol is a thick, high-boiling liquid that mixes with water in all proportions.'], ['Among isomers, branching lowers the boiling point.', 'Compare isomers only: across different masses, the heavier alcohol usually boils higher.']],
        hooks: [['Alcohols hold hands.', 'H-bonded alcohols must let go of each other to boil; ethers cannot hold hands with each other.'], ['Straight chains stack, balls roll.', 'Straight 1° alcohols pack closer (higher b.p.) than ball-shaped 3° alcohols.']],
        mist: ['Saying ethers H-bond with each other. They cannot: ether has no H on oxygen. They can accept H-bonds from water, which is why lower ethers are slightly soluble.', 'Explaining the 1° > 2° > 3° b.p. order by H-bonding strength. All three H-bond; the difference is branching and surface area.'],
        board: 'Part II and Part III ask “arrange in order of boiling point and give reasons” (the book-back uses the butanols and the C₃ alcohols), “why do alcohols have higher boiling points than ethers” and the uses of glycol and glycerol in one-mark questions.',
        ask: ['1 mark: which is used as antifreeze?', '2 marks: why is the b.p. of ethanol higher than that of methoxymethane?', '3 marks: arrange the given alcohols in order of b.p. and explain'],
        lab: 'bporder'
      },
      {
        id: 'acidity', icon: '🧪', name: 'Acidity of alcohols, reaction with metals and esterification', sec: 'Chemical properties of alcohols: acidity, comparison of 1°, 2° and 3° alcohols, esterification',
        idea: '<p>The O–H bond is polar, so an alcohol can give up H⁺: <b>R–O–H ⇌ R–O⁻ + H⁺</b>. Alcohols are therefore <b>very weak Brønsted acids</b>. Their Ka values lie between about 10⁻¹⁸ and 10⁻¹⁶; water has Ka = 1.8 × 10⁻¹⁶. <b>Except methanol, all alcohols are weaker acids than water</b>.</p><ul><li><b>With active metals</b> (Na, K, and Al on heating) alcohols give <b>alkoxides</b> and hydrogen gas: 2C₂H₅OH + 2Na → 2C₂H₅ONa + H₂. This is how the number of OH groups and the molar mass of an alcohol are found from the volume of H₂ (the calculator lab).</li><li>They do <b>not</b> react appreciably with NaOH. The alkoxide ion is a stronger base than OH⁻, so sodium ethoxide reacts with water to give back ethanol and NaOH.</li><li><b>1° > 2° > 3°</b> in acid strength. Alkyl groups release electrons (+I effect). More alkyl groups on the carbon bearing OH push more electron density towards the O–H bond, making it less polar, and destabilise the alkoxide ion. Methanol (no alkyl group on that carbon) is the strongest.</li><li>The lone pairs on oxygen also let alcohols act as <b>weak bases</b>: strong acids protonate them to R–OH₂⁺. This step starts the reactions with HX and dehydration.</li></ul><p><b>Esterification</b>: alcohols react with carboxylic acids in the presence of an acid catalyst (conc. H₂SO₄) to give <b>esters</b> with a pleasant fruity smell. The reaction is reversible; removing water as it forms drives it forward. Acid chlorides (in pyridine) and acid anhydrides give esters faster and irreversibly.</p>',
        f: [
          ['Ka of water', '1.8 × 10⁻¹⁶ (pKa 15.7); alcohols about 10⁻¹⁸ to 10⁻¹⁶'],
          ['pKa values (textbook table)', 'methanol 15.5, ethanol 15.9, propan-2-ol 16.5, 2-methylpropan-2-ol 18.0'],
          ['Acid order', 'CH₃OH > 1° > 2° > 3°; only methanol is a stronger acid than water'],
          ['Alkoxide', 'RO⁻Na⁺, a strong base: RO⁻ + H₂O → ROH + OH⁻'],
          ['H₂ from sodium', 'one OH group gives ½ H₂: 1 mol of a monohydric alcohol gives 11.2 L of H₂ at STP'],
          ['CH₄ from CH₃MgI', 'each OH group gives one CH₄: ROH + CH₃MgI → CH₄ + ROMgI (22.4 L per mol of OH at STP)'],
          ['Esterification', 'RCOOH + R′OH ⇌ RCOOR′ + H₂O, conc. H₂SO₄ catalyst, reversible']
        ],
        rx: [
          ['2CH₃CH₂OH + 2Na → 2CH₃CH₂ONa + H₂', 'sodium ethoxide and hydrogen gas (effervescence)'],
          ['CH₃CH₂ONa + H₂O → CH₃CH₂OH + NaOH', 'ethoxide is a stronger base than hydroxide'],
          ['6(CH₃)₂CHOH + 2Al → 2[(CH₃)₂CHO]₃Al + 3H₂', 'heat: aluminium isopropoxide'],
          ['CH₃COOH + C₂H₅OH ⇌ CH₃COOC₂H₅ + H₂O', 'conc. H₂SO₄, heat: ethyl ethanoate (Fischer esterification)'],
          ['CH₃COCl + C₂H₅OH → CH₃COOC₂H₅ + HCl', 'pyridine removes the HCl'],
          ['(CH₃CO)₂O + C₂H₅OH → CH₃COOC₂H₅ + CH₃COOH', 'acetic anhydride also gives the ester']
        ],
        ex: [
          ['An alcohol X gives a blue colour in the Victor Meyer test. 3.7 g of X liberates 560 mL of H₂ at STP with sodium. Identify X (textbook book-back).', 'Moles of H₂ = 0.560 L ÷ 22.4 L mol⁻¹ = 0.025 mol.<br>2ROH + 2Na → 2RONa + H₂, so moles of X = 2 × 0.025 = 0.050 mol.<br>Molar mass = 3.7 g ÷ 0.050 mol = 74 g mol⁻¹. For CₙH₂ₙ₊₁OH, 14n + 18 = 74, so n = 4: C₄H₉OH.<br>Blue in Victor Meyer means a 2° alcohol. The only 2° C₄ alcohol is <b>butan-2-ol</b>, CH₃CH(OH)CH₂CH₃.'],
          ['0.44 g of a monohydric alcohol gives 112 cm³ of methane at STP with CH₃MgI. On oxidation with PCC it gives a compound that forms a silver mirror with Tollens’ reagent. Identify the alcohol.', 'ROH + CH₃MgI → CH₄ + ROMgI: 1 mol of alcohol gives 1 mol of CH₄.<br>Moles of CH₄ = 0.112 ÷ 22.4 = 0.005 mol, so molar mass = 0.44 ÷ 0.005 = 88 g mol⁻¹.<br>14n + 18 = 88 gives n = 5: C₅H₁₁OH.<br>PCC stops at the aldehyde stage, and a silver mirror shows an aldehyde, so the alcohol is <b>primary</b>: for example <b>pentan-1-ol</b>, CH₃(CH₂)₄OH. (The data fit any of the four 1° C₅ alcohols; pentan-1-ol is the usual answer.)'],
          ['Arrange in increasing acid strength: propan-2-ol, methanol, 2-methylpropan-2-ol, ethanol.', 'Each extra alkyl group on the carbon bearing OH releases electrons (+I), weakens the O–H polarity and destabilises the alkoxide.<br><b>2-methylpropan-2-ol (pKa 18.0) &lt; propan-2-ol (16.5) &lt; ethanol (15.9) &lt; methanol (15.5)</b>.']
        ],
        rules: [['Alcohols react with sodium but not with NaOH.', 'That is a quick way to tell an alcohol from a phenol: phenol dissolves in NaOH.'], ['More alkyl groups, weaker acid.', 'Tertiary alcohols are the weakest; methanol the strongest.']],
        hooks: [['Sodium fizzes with OH.', 'Bubbles of H₂ with sodium show an O–H group (alcohols, phenols, acids, water: so dry the sample first).'], ['Half a hydrogen per OH.', 'n OH groups give n/2 molecules of H₂ with sodium, but n molecules of CH₄ with CH₃MgI.']],
        mist: ['Saying ethanol is more acidic than water. Only methanol is; ethanol (pKa 15.9) is slightly weaker than water (15.7).', 'Forgetting the factor 2 in H₂ problems: one mole of H₂ comes from two moles of a monohydric alcohol.', 'Writing esterification as a one-way reaction; it is an equilibrium.'],
        board: 'Part I asks the acid order of alcohols or which alcohol is more acidic than water. The identification numerical (moles of H₂ or CH₄ to molar mass) is a favourite 3-mark question and appears in the book-back exercises.',
        ask: ['1 mark: which alcohol is the most acidic?', '2 marks: why are 3° alcohols less acidic than 1° alcohols?', '3 marks: identify an alcohol from the volume of H₂ it liberates and its Victor Meyer colour'],
        lab: 'alccalc'
      },
      {
        id: 'subst', icon: '🔁', name: 'Replacing the OH group: alkyl halides from alcohols', sec: 'Chemical properties of alcohols: nucleophilic substitution (HX, PCl₃, PCl₅, PBr₃, SOCl₂)',
        idea: '<p>OH⁻ is a strong base and therefore a <b>poor leaving group</b>. To replace it, the OH must first be turned into something that leaves easily.</p><ul><li><b>With hydrogen halides</b>, the acid protonates the OH to –OH₂⁺; water is an excellent leaving group. A halide ion then substitutes. <b>Primary</b> alcohols react by <b>SN2</b> (attack and loss of water in one step); <b>tertiary</b> alcohols by <b>SN1</b> (water leaves first to give a carbocation; tertiary alcohols react even without heating, primary ones need heat). Reactivity: <b>HI > HBr > HCl</b> and <b>3° > 2° > 1°</b>. HCl needs anhydrous ZnCl₂ for 1° and 2° alcohols (this mixture is the Lucas reagent).</li><li><b>Phosphorus halides</b>: PCl₃ and PBr₃ (often made in place from red P and Br₂) convert three moles of alcohol; PCl₅ gives RCl, POCl₃ and HCl (the HCl fumes are a test for OH).</li><li><b>Thionyl chloride</b> in pyridine gives RCl with only gases (SO₂, HCl) as by-products, so the alkyl chloride is obtained pure.</li></ul><p>Strongly basic nucleophiles such as CH₃O⁻ or NH₃ cannot replace the OH directly: CH₃O⁻ simply removes the O–H proton, and in the acid needed to protonate OH, NH₃ itself becomes NH₄⁺ and stops being a nucleophile.</p>',
        f: [
          ['Leaving group', 'OH⁻ leaves badly; H₂O (after protonation) leaves well'],
          ['Order of HX', 'HI > HBr > HCl'],
          ['Order of alcohols', '3° > 2° > 1° (carbocation stability): the basis of the Lucas test'],
          ['1° alcohol + HX', 'SN2: one step, back-side attack, heat needed'],
          ['3° alcohol + HX', 'SN1: carbocation, fast even at room temperature; some alkene by elimination'],
          ['SOCl₂', 'by-products SO₂ and HCl are gases: pure alkyl chloride; pyridine absorbs HCl']
        ],
        rx: [
          ['CH₃CH₂OH + HBr → CH₃CH₂Br + H₂O', 'heat (HBr from NaBr + conc. H₂SO₄): SN2'],
          ['(CH₃)₃COH + HCl → (CH₃)₃CCl + H₂O', 'room temperature, conc. HCl: SN1 through the tert-butyl carbocation'],
          ['3CH₃CH₂OH + PCl₃ → 3CH₃CH₂Cl + H₃PO₃', 'chloroethane; phosphorous acid by-product'],
          ['3CH₃CH₂OH + PBr₃ → 3CH₃CH₂Br + H₃PO₃', 'red P + Br₂ gives PBr₃ in place'],
          ['CH₃CH₂OH + PCl₅ → CH₃CH₂Cl + POCl₃ + HCl', 'white fumes of HCl: a test for the OH group'],
          ['CH₃OH + SOCl₂ → CH₃Cl + SO₂ + HCl', 'pyridine; both by-products escape as gases']
        ],
        der: [
          {
            kind: 'Mechanism', h: 'SN2 reaction of a primary alcohol with HBr (ethanol to bromoethane)',
            steps: [
              'Step 1 (protonation, fast and reversible): a lone pair on the oxygen of ethanol takes H⁺ from HBr: CH₃CH₂–OH + H⁺ ⇌ CH₃CH₂–O⁺H₂ (an oxonium ion). OH has become –OH₂⁺, whose leaving group is a neutral water molecule.',
              'Step 2 (substitution, one step): Br⁻ attacks the CH₂ carbon from the side opposite to the C–O bond (back-side attack). Curly arrows: from a lone pair of Br⁻ to the carbon; from the C–O bond to the oxygen.',
              'In the transition state the C–Br bond is forming while the C–O bond is breaking; the other three groups on carbon lie in a plane.',
              'Water leaves and CH₃CH₂Br forms. Both the oxonium ion and Br⁻ take part in the rate-determining step, so this is SN2.'
            ],
            res: 'CH₃CH₂OH + HBr → CH₃CH₂Br + H₂O, by SN2 (no carbocation).'
          },
          {
            kind: 'Mechanism', h: 'SN1 reaction of a tertiary alcohol with HBr (2-methylpropan-2-ol)',
            steps: [
              'Step 1 (protonation, fast): (CH₃)₃C–OH + H⁺ ⇌ (CH₃)₃C–O⁺H₂.',
              'Step 2 (slow, rate-determining): the C–O bond breaks heterolytically, both electrons going to oxygen; water leaves and the stable tertiary carbocation (CH₃)₃C⁺ forms.',
              'Step 3 (fast): Br⁻ attacks the planar carbocation: (CH₃)₃C⁺ + Br⁻ → (CH₃)₃C–Br.',
              'Only the oxonium ion takes part in the slow step, so this is SN1. The carbocation can also lose H⁺ to give 2-methylpropene, which adds HBr to give the same product.'
            ],
            res: '(CH₃)₃COH + HBr → (CH₃)₃CBr + H₂O, by SN1 through (CH₃)₃C⁺.'
          }
        ],
        ex: [
          ['Can a nucleophile such as NH₃ or CH₃O⁻ replace the OH group of an alcohol directly? Explain.', 'No. OH⁻ is a strong base and a very poor leaving group, so it is not displaced directly.<br>CH₃O⁻ is itself a strong base: it removes the proton of the O–H group (an acid–base reaction) instead of substituting.<br>To make OH leave, it must be protonated by a strong acid, but in that acid NH₃ is converted into NH₄⁺, which has no lone pair and is not a nucleophile. So substitution needs a reagent such as HX, PCl₅ or SOCl₂.'],
          ['Why is SOCl₂ preferred to PCl₅ for converting an alcohol into an alkyl chloride?', 'ROH + SOCl₂ → RCl + SO₂↑ + HCl↑. Both by-products are gases and escape, so the alkyl chloride left behind is pure. With PCl₅, the liquid POCl₃ (b.p. 106 °C) has to be separated from the product.']
        ],
        rules: [['Protonate first, then substitute.', 'Every substitution of OH by X starts by turning OH into a better leaving group (OH₂⁺, or an O–P or O–S ester).'], ['3° fast and SN1; 1° slow and SN2.', 'The same order explains the Lucas test.']],
        hooks: [['SOCl₂ leaves no mess.', 'Thionyl chloride: the two by-products fly off as gases.'], ['P halides: three for one.', 'One PCl₃ or PBr₃ converts three ROH; one PCl₅ converts one ROH.']],
        mist: ['Writing ROH + PCl₃ → RCl + POCl₃. POCl₃ comes from PCl₅; PCl₃ gives H₃PO₃.', 'Saying 1° alcohols react with HX by SN1. They form no carbocation; the textbook gives SN2.'],
        board: 'Part I asks the order of reactivity with HX or the by-products of SOCl₂. The SN1 and SN2 mechanisms with HBr and the book-back question on NH₃ or CH₃O⁻ appear as 2- and 3-mark answers.',
        ask: ['1 mark: SOCl₂ is preferred because ...', '2 marks: can CH₃O⁻ replace the OH of an alcohol?', '3 marks: mechanism of the reaction of 2-methylpropan-2-ol with HBr']
      },
      {
        id: 'dehyd', icon: '🔥', name: 'Dehydration of alcohols, carbocation mechanism and Saytzeff’s rule', sec: 'Chemical properties of alcohols: elimination (dehydration) and Saytzeff’s rule',
        idea: '<p>Heating an alcohol with a dehydrating agent removes H from one carbon and OH from the next, forming a <b>C=C bond</b> (β-elimination). Dehydrating agents: <b>conc. H₂SO₄</b>, phosphoric acid, anhydrous ZnCl₂ or alumina. Ethanol with conc. H₂SO₄ at <b>443 K</b> gives ethene; at the lower temperature of 413 K substitution competes and ethoxyethane forms instead (see Ethers).</p><ul><li><b>Ease of dehydration: 3° > 2° > 1°</b>, because tertiary alcohols give the most stable carbocation. Tertiary alcohols dehydrate under the mildest conditions.</li><li><b>Mechanism</b>: tertiary (and secondary) alcohols react by <b>E1</b>: protonation, loss of water to a carbocation (slow), loss of a β-H⁺. The textbook states that <b>primary alcohols react by E2</b>: after protonation, the base removes a β-H at the same moment as water leaves, because a primary carbocation is too unstable to form.</li><li><b>Saytzeff’s rule</b>: when the double bond can form in more than one place, the preferred product is the <b>more substituted (more stable) alkene</b>. Butan-2-ol gives mainly but-2-ene, not but-1-ene.</li><li><b>Rearrangement</b>: a carbocation can rearrange to a more stable one by a 1,2-shift of H or CH₃. 3,3-Dimethylbutan-2-ol first gives a 2° carbocation, which rearranges to a 3° carbocation; the major product is 2,3-dimethylbut-2-ene.</li></ul>',
        fig: FIG_E1, cap: 'E1 dehydration of 2-methylpropan-2-ol: protonation of O, loss of water to the 3° carbocation (slow step), then loss of a β-hydrogen to give 2-methylpropene.',
        f: [
          ['Conditions', 'ethanol + conc. H₂SO₄ at 443 K → ethene; other agents: H₃PO₄, anhydrous ZnCl₂, Al₂O₃'],
          ['Ease of dehydration', '3° > 2° > 1° (carbocation stability: 3° > 2° > 1°)'],
          ['E1 (3° and 2°)', 'three steps; carbocation intermediate; the slow step is loss of water'],
          ['E2 (1°, as in the textbook)', 'protonation, then one step in which the β-H and water leave together'],
          ['Saytzeff’s rule', 'the more highly substituted alkene is the major product'],
          ['Carbocation stability', '3° > 2° > 1° > CH₃⁺ (+I and hyperconjugation of alkyl groups)'],
          ['1,2-shift', 'H or CH₃ moves with its bonding pair to the next carbon to give a more stable carbocation']
        ],
        rx: [
          ['CH₃CH₂OH → CH₂=CH₂ + H₂O', 'conc. H₂SO₄, 443 K (or Al₂O₃, heat)'],
          ['(CH₃)₃COH → (CH₃)₂C=CH₂ + H₂O', 'acid, gentle heat: E1 through (CH₃)₃C⁺'],
          ['CH₃CH(OH)CH₂CH₃ → CH₃CH=CHCH₃ (major) + CH₂=CHCH₂CH₃ (minor) + H₂O', 'conc. H₂SO₄, heat: Saytzeff product but-2-ene'],
          ['(CH₃)₃CCH(OH)CH₃ → (CH₃)₂C=C(CH₃)₂ (major) + H₂O', 'conc. H₂SO₄: methyl shift from the 2° to the 3° carbocation; 2,3-dimethylbut-2-ene'],
          ['2CH₃CH₂OH → CH₃CH₂OCH₂CH₃ + H₂O', 'conc. H₂SO₄ at 413 K: substitution wins at the lower temperature']
        ],
        der: [
          {
            kind: 'Mechanism', h: 'E1 dehydration of a tertiary alcohol (2-methylpropan-2-ol to 2-methylpropene)', fig: FIG_E1,
            steps: [
              'Step 1, protonation (fast): a lone pair on oxygen takes up H⁺ from the acid: (CH₃)₃C–OH + H⁺ ⇌ (CH₃)₃C–O⁺H₂ (oxonium ion). Curly arrow from the O lone pair to H⁺.',
              'Step 2, formation of the carbocation (slow, rate-determining): the C–O bond breaks, both electrons moving to oxygen; a water molecule leaves: (CH₃)₃C–O⁺H₂ → (CH₃)₃C⁺ + H₂O.',
              'Step 3, loss of a proton (fast): a base (H₂O or HSO₄⁻) removes H⁺ from a carbon next to C⁺ (a β-hydrogen). The electrons of the C–H bond form the π bond: (CH₃)₃C⁺ → (CH₃)₂C=CH₂ + H⁺.',
              'The H⁺ used in step 1 is given back in step 3, so the acid acts as a catalyst. Only one species takes part in the slow step: unimolecular elimination, E1.'
            ],
            res: '(CH₃)₃C–OH → (CH₃)₂C=CH₂ + H₂O by E1, through the 3° carbocation.'
          },
          {
            kind: 'Mechanism', h: 'Dehydration of ethanol to ethene (primary alcohol, E2 as stated in the textbook)',
            steps: [
              'Conditions: ethanol heated with conc. H₂SO₄ at 443 K.',
              'Step 1, protonation (fast): CH₃CH₂–OH + H₂SO₄ ⇌ CH₃CH₂–O⁺H₂ + HSO₄⁻.',
              'Step 2, elimination (one step): the base HSO₄⁻ removes a hydrogen from the CH₃ carbon while the electrons of that C–H bond move in to form C=C and the C–O bond breaks, releasing water.',
              'Curly arrows in step 2: base lone pair to the β-H; C–H bond to the C–C bond; C–O bond to oxygen. No CH₃CH₂⁺ is formed, because a primary carbocation is very unstable.',
              'Products: CH₂=CH₂ + H₂O + H₂SO₄ (the acid is regenerated).'
            ],
            res: 'CH₃CH₂OH → CH₂=CH₂ + H₂O (conc. H₂SO₄, 443 K).'
          },
          {
            kind: 'Mechanism', h: 'Dehydration with rearrangement: 3,3-dimethylbutan-2-ol to 2,3-dimethylbut-2-ene',
            steps: [
              'Protonation: (CH₃)₃C–CH(OH)–CH₃ + H⁺ → (CH₃)₃C–CH(O⁺H₂)–CH₃.',
              'Loss of water gives a secondary carbocation: (CH₃)₃C–C⁺H–CH₃.',
              '1,2-methyl shift: a CH₃ group on the neighbouring quaternary carbon moves, with its bonding pair, to the positive carbon. The positive charge moves to the carbon that lost the methyl, giving the more stable tertiary carbocation (CH₃)₂C⁺–CH(CH₃)₂.',
              'Loss of H⁺ from the neighbouring CH gives the tetrasubstituted alkene (CH₃)₂C=C(CH₃)₂, 2,3-dimethylbut-2-ene, the major product (Saytzeff). Loss of H⁺ from a CH₃ instead gives 2,3-dimethylbut-1-ene (minor).'
            ],
            res: 'Major product: (CH₃)₂C=C(CH₃)₂, tetramethylethylene, formed through a rearranged 3° carbocation.'
          }
        ],
        ex: [
          ['Predict the major product when 2,3-dimethylpentan-3-ol is heated with conc. H₂SO₄.', 'The alcohol is CH₃–CH(CH₃)–C(OH)(CH₃)–CH₂–CH₃; it is 3°, so it forms the 3° carbocation at C3 directly (no rearrangement needed).<br>H⁺ can be lost from C2, from C4 or from the CH₃ on C3:<br>from C2: (CH₃)₂C=C(CH₃)CH₂CH₃, 2,3-dimethylpent-2-ene (tetrasubstituted);<br>from C4: (CH₃)₂CH–C(CH₃)=CH–CH₃, 3,4-dimethylpent-2-ene (trisubstituted);<br>from the methyl: a disubstituted alkene.<br>By Saytzeff’s rule the major product is <b>2,3-dimethylpent-2-ene</b>.'],
          ['Why does 2-methylpropan-2-ol dehydrate more easily than ethanol?', 'Dehydration of a 3° alcohol goes through the tertiary carbocation (CH₃)₃C⁺, stabilised by the +I effect and hyperconjugation of three methyl groups. Its formation needs little energy, so mild acid and gentle heat are enough. Ethanol would have to form the very unstable CH₃CH₂⁺ (or react by the harder E2 path), so it needs conc. H₂SO₄ at 443 K.']
        ],
        rules: [['Saytzeff: the alkene with fewer H on its double-bond carbons wins.', 'Tetrasubstituted > trisubstituted > disubstituted > monosubstituted.'], ['Carbocations can rearrange; check the neighbour.', 'If a 1,2-shift of H or CH₃ turns a 2° carbocation into a 3° one, it will happen before the H⁺ is lost.']],
        hooks: [['Poor get poorer.', 'In elimination the H is removed from the carbon that has fewer hydrogens (Saytzeff), the opposite of Markovnikov addition.'], ['Hot acid: alkene. Cooler acid: ether.', 'Ethanol + conc. H₂SO₄: 443 K gives ethene, 413 K gives diethyl ether.']],
        mist: ['Drawing CH₃CH₂⁺ in the dehydration of ethanol without comment. The textbook says primary alcohols react by E2.', 'Giving but-1-ene as the major product from butan-2-ol.', 'Missing the methyl shift in 3,3-dimethylbutan-2-ol and giving 3,3-dimethylbut-1-ene as the major product.'],
        board: 'Very often asked: the book-back MCQ on (CH₃)₃CCH(OH)CH₃ with conc. H₂SO₄, a 3-mark mechanism of acid-catalysed dehydration (ethanol or a tertiary alcohol), and Saytzeff’s rule in Part II. The rearrangement mechanism is a strong 5-mark part.',
        ask: ['1 mark: major product of dehydration of butan-2-ol', '2 marks: state Saytzeff’s rule with an example', '3 marks: mechanism of acid-catalysed dehydration of ethanol', '5 marks: explain the formation of tetramethylethylene from 3,3-dimethylbutan-2-ol']
      },
      {
        id: 'oxid', icon: '🌀', name: 'Oxidation and dehydrogenation of alcohols', sec: 'Chemical properties of alcohols: oxidation, catalytic dehydrogenation, biological oxidation',
        idea: '<p>Oxidation removes the H of the O–H and an H from the carbon bearing OH (the α-hydrogen). The number of α-hydrogens decides the product.</p><ul><li><b>Primary alcohols</b> (two α-H) give an <b>aldehyde</b>, which is oxidised further to a <b>carboxylic acid</b> with the same number of carbons. The common reagent is <b>acidified sodium (or potassium) dichromate</b>; its orange colour turns green as Cr₂O₇²⁻ becomes Cr³⁺. To stop at the aldehyde, use a mild reagent: <b>pyridinium chlorochromate (PCC)</b>, or <b>Swern oxidation</b> (DMSO and oxalyl chloride, then triethylamine).</li><li><b>Secondary alcohols</b> (one α-H) give a <b>ketone</b>, which resists further oxidation.</li><li><b>Tertiary alcohols</b> (no α-H) are <b>not oxidised under normal conditions</b>. Under drastic conditions their C–C bonds break, giving a mixture of carboxylic acids with fewer carbons.</li><li><b>Catalytic dehydrogenation</b>: alcohol vapour over <b>heated copper at 573 K</b>. 1° gives an aldehyde, 2° a ketone (with H₂), but a 3° alcohol, having no α-H, is dehydrated to an alkene.</li><li><b>Biological oxidation</b>: in the liver, the enzyme <b>alcohol dehydrogenase (ADH)</b> with the coenzyme NAD⁺ oxidises ethanol to ethanal. Methanol is oxidised the same way to methanal (formaldehyde), which is highly toxic.</li></ul>',
        f: [
          ['1° alcohol', 'RCH₂OH → RCHO → RCOOH (acidified Na₂Cr₂O₇ or K₂Cr₂O₇, or KMnO₄)'],
          ['Stop at the aldehyde', 'PCC, or Swern oxidation (DMSO, (COCl)₂, then Et₃N)'],
          ['2° alcohol', 'R₂CHOH → R₂C=O, a ketone'],
          ['3° alcohol', 'no α-H: no oxidation normally; drastic conditions break C–C bonds'],
          ['Cu at 573 K', '1° → aldehyde + H₂; 2° → ketone + H₂; 3° → alkene + H₂O'],
          ['Colour change', 'orange Cr₂O₇²⁻ → green Cr³⁺: shows an oxidisable (1° or 2°) alcohol'],
          ['ADH and NAD⁺', 'liver enzyme oxidises ethanol to ethanal; methanol to toxic methanal']
        ],
        rx: [
          ['3CH₃CH₂OH + K₂Cr₂O₇ + 4H₂SO₄ → 3CH₃CHO + K₂SO₄ + Cr₂(SO₄)₃ + 7H₂O', 'ethanal is distilled off as it forms; orange to green'],
          ['CH₃CH₂OH + 2[O] → CH₃COOH + H₂O', 'excess acidified dichromate, reflux: ethanoic acid'],
          ['(CH₃)₂CHOH + [O] → (CH₃)₂C=O + H₂O', 'acidified dichromate: propanone (ketone)'],
          ['CH₃CH₂CH₂OH → CH₃CH₂CHO', 'PCC in CH₂Cl₂: stops at propanal'],
          ['CH₃CH₂OH → CH₃CHO + H₂', 'Cu, 573 K: catalytic dehydrogenation'],
          ['(CH₃)₂CHOH → (CH₃)₂CO + H₂', 'Cu, 573 K: propanone'],
          ['(CH₃)₃COH → (CH₃)₂C=CH₂ + H₂O', 'Cu, 573 K: a 3° alcohol is dehydrated, not dehydrogenated'],
          ['CH₃CH₂OH + NAD⁺ → CH₃CHO + NADH + H⁺', 'alcohol dehydrogenase (liver)'],
          ['C₆H₅CH₂OH → C₆H₅COOH', 'alkaline KMnO₄, heat, then dilute acid: benzyl alcohol to benzoic acid']
        ],
        ex: [
          ['Can tert-butyl alcohol be oxidised to a carbonyl compound with acidified dichromate? Explain.', 'No. Oxidation to a carbonyl compound removes the H of the O–H group and one H from the carbon carrying OH. In (CH₃)₃C–OH that carbon carries no hydrogen, so no C=O can form without breaking a C–C bond. Under normal conditions there is no reaction (the dichromate stays orange); only drastic conditions break the molecule into smaller acids.'],
          ['What happens when 1-phenylethanol is treated with acidified KMnO₄?', '1-Phenylethanol, C₆H₅CH(OH)CH₃, is a secondary alcohol; oxidation removes two hydrogens to give the ketone <b>acetophenone</b> (1-phenylethan-1-one), C₆H₅COCH₃.<br>C₆H₅CH(OH)CH₃ + [O] → C₆H₅COCH₃ + H₂O.'],
          ['Three alcohols A, B and C of formula C₄H₁₀O are passed over copper at 573 K. A gives an aldehyde, B a ketone and C an alkene. Identify them (any suitable set).', 'A must be 1°: butan-1-ol (or 2-methylpropan-1-ol), giving butanal.<br>B must be 2°: <b>butan-2-ol</b>, giving butan-2-one.<br>C must be 3°: <b>2-methylpropan-2-ol</b>, giving 2-methylpropene and water.']
        ],
        rules: [['Count α-hydrogens.', 'Two: aldehyde then acid. One: ketone. None: no oxidation (and an alkene over hot copper).'], ['PCC is the brake.', 'Use PCC (or Swern) when the question asks for the aldehyde, not the acid.']],
        hooks: [['Orange to green means 1° or 2°.', 'A 3° alcohol leaves acidified dichromate orange.'], ['Copper: H₂ for 1° and 2°, H₂O for 3°.', 'Dehydrogenation versus dehydration over hot copper.']],
        mist: ['Writing a ketone as the oxidation product of a 1° alcohol.', 'Saying 3° alcohols give ketones with oxidising agents.', 'Forgetting that excess dichromate takes ethanal on to ethanoic acid.'],
        board: 'One-mark questions on PCC, Swern and copper at 573 K; 2-mark “can tert-butyl alcohol be oxidised” and “what happens when” questions; the copper test of 1°, 2° and 3° alcohols in 3-mark answers.',
        ask: ['1 mark: the reagent that oxidises a 1° alcohol only to an aldehyde', '2 marks: can tert-butyl alcohol be oxidised with acidified dichromate?', '3 marks: action of heated copper on the three classes of alcohols']
      },
      {
        id: 'tests', icon: '🔍', name: 'Distinguishing tests: Lucas, Victor Meyer and the tests for phenol', sec: 'Methods to differentiate 1°, 2° and 3° alcohols; tests to differentiate alcohols and phenol',
        idea: '<p><b>Lucas test</b>. Lucas reagent is <b>conc. HCl with anhydrous ZnCl₂</b>. Alcohols react to form alkyl chlorides, which are insoluble in the reagent and appear as <b>turbidity (cloudiness)</b>. The rate follows carbocation stability: <b>3°: turbidity immediately</b>; <b>2°: turbidity in about 5 to 10 minutes</b>; <b>1°: no turbidity at room temperature</b> (only on heating).</p><p><b>Victor Meyer test</b>. (1) Convert the alcohol to the alkyl iodide with <b>red P and I₂</b>; (2) treat with <b>silver nitrite</b> to get the nitroalkane; (3) treat with <b>nitrous acid</b> (NaNO₂ + HCl); (4) make <b>alkaline with KOH</b>. A 1° nitroalkane (two α-H) gives a <b>nitrolic acid</b>, whose solution in KOH is <b>blood red</b>. A 2° nitroalkane (one α-H) gives a <b>pseudonitrole</b>, which is <b>blue</b>. A 3° nitroalkane has no α-H and does not react: <b>colourless</b>.</p><p><b>Phenol versus alcohol</b> (the textbook’s tests, plus Liebermann’s nitroso test, a standard laboratory test for phenol):</p><ul><li><b>Neutral FeCl₃</b>: phenol gives a <b>violet (purple)</b> colour; alcohols give none.</li><li><b>NaOH</b>: phenol dissolves, forming sodium phenoxide; ethanol does not react.</li><li><b>Benzene diazonium chloride</b> in alkali: phenol gives a <b>red-orange dye</b> (p-hydroxyazobenzene); ethanol does not.</li><li><b>Bromine water</b>: phenol decolourises it and gives a <b>white precipitate</b> of 2,4,6-tribromophenol.</li><li><b>Liebermann’s nitroso test</b> (based on the nitrosation of phenol): warm phenol with a crystal of NaNO₂ and conc. H₂SO₄: a <b>deep green or blue</b> colour appears; poured into water it turns <b>red</b>; made alkaline with NaOH it turns <b>deep blue or green</b> again.</li></ul><p><b>Iodoform test</b>: alcohols with the CH₃CH(OH)– group (ethanol, propan-2-ol, butan-2-ol) give a yellow precipitate of iodoform (CHI₃) with I₂ and NaOH; methanol and propan-1-ol do not.</p>',
        fig: FIG_VM, cap: 'Victor Meyer test: the same four reagents for every alcohol; the number of α-hydrogens on the nitroalkane decides the colour.',
        f: [
          ['Lucas reagent', 'conc. HCl + anhydrous ZnCl₂'],
          ['Lucas results', '3°: immediate turbidity; 2°: in 5 to 10 min; 1°: none at room temperature'],
          ['Victor Meyer reagents', 'P/I₂, then AgNO₂, then HNO₂, then KOH'],
          ['Victor Meyer colours', '1° blood red (nitrolic acid); 2° blue (pseudonitrole); 3° colourless'],
          ['Neutral FeCl₃', 'violet with phenol (enols also give colours); no colour with alcohols'],
          ['Liebermann’s test', 'phenol + NaNO₂ + conc. H₂SO₄: deep green or blue; water: red; NaOH: blue or green again'],
          ['Iodoform test', 'CH₃CH(OH)– group: yellow CHI₃ with I₂ + NaOH (ethanol is the only 1° alcohol that gives it)']
        ],
        rx: [
          ['(CH₃)₃COH + HCl → (CH₃)₃CCl + H₂O', 'Lucas reagent (anhydrous ZnCl₂): immediate turbidity, 3° alcohol'],
          ['RCH₂OH → RCH₂I → RCH₂NO₂ → RC(=NOH)NO₂', 'P/I₂; AgNO₂; HNO₂: nitrolic acid, blood red in KOH (1° alcohol)'],
          ['R₂CHOH → R₂CHI → R₂CHNO₂ → R₂C(NO)NO₂', 'P/I₂; AgNO₂; HNO₂: pseudonitrole, blue (2° alcohol)'],
          ['C₆H₅OH + NaOH → C₆H₅ONa + H₂O', 'phenol dissolves in aqueous alkali; alcohols do not react'],
          ['CH₃CH₂OH + 4I₂ + 6NaOH → CHI₃ + HCOONa + 5NaI + 5H₂O', 'iodoform test: yellow precipitate'],
          ['C₆H₅OH + 3Br₂ → C₆H₂Br₃OH + 3HBr', 'bromine water: decolourised, white precipitate']
        ],
        ex: [
          ['Give three tests to distinguish phenol from ethanol.', '<b>Neutral FeCl₃</b>: phenol gives a violet colour; ethanol gives none.<br><b>Aqueous NaOH</b>: phenol dissolves (sodium phenoxide); ethanol does not react.<br><b>Bromine water</b>: phenol gives a white precipitate of 2,4,6-tribromophenol; ethanol does not.<br>(Also: benzene diazonium chloride gives an orange dye with phenol only; iodoform test is positive for ethanol only.)'],
          ['How will you distinguish propan-1-ol, propan-2-ol and 2-methylpropan-2-ol by the Lucas test?', 'Shake each with Lucas reagent (conc. HCl + anhydrous ZnCl₂) at room temperature.<br>2-Methylpropan-2-ol (3°): turbidity appears <b>immediately</b>.<br>Propan-2-ol (2°): turbidity appears in <b>about 5 to 10 minutes</b>.<br>Propan-1-ol (1°): <b>no turbidity</b> at room temperature.'],
          ['A compound A (C₃H₈O) reacts with two moles of HI to give X and Y. Y boiled with aqueous alkali gives Z, which gives the iodoform test. Identify A, X, Y and Z (book-back).', 'Two moles of HI and two different iodides show an ether, CH₃–O–C₂H₅ (methoxyethane, A).<br>CH₃OC₂H₅ + 2HI → CH₃I + C₂H₅I + H₂O: X = iodomethane, Y = iodoethane.<br>C₂H₅I + NaOH(aq) → C₂H₅OH + NaI: Z = ethanol, which has CH₃CH(OH)– (with H as the third group) and gives a yellow iodoform precipitate.']
        ],
        rules: [['Lucas: the faster the cloud, the more substituted the alcohol.', 'It measures how easily the carbocation forms.'], ['Victor Meyer: count α-hydrogens on the nitroalkane.', 'Two H: red. One H: blue. None: colourless.']],
        hooks: [['Red, blue, nothing: 1, 2, 3.', 'Victor Meyer colours in the order of the classes.'], ['Phenol paints things.', 'Violet with FeCl₃, orange with diazonium salt, blue-red-blue in Liebermann’s test, pink in phenolphthalein.']],
        mist: ['Reversing Victor Meyer colours (blue for 1°). 1° is blood red, 2° is blue.', 'Saying a 1° alcohol gives turbidity slowly with Lucas reagent at room temperature. It gives none until heated.', 'Using FeCl₃ to distinguish 1°, 2° and 3° alcohols. FeCl₃ only tells phenols from alcohols.'],
        board: 'Lucas and Victor Meyer appear almost every year: one-mark colour questions (the book-back alcohol that gives blue), 2-mark “distinguish” questions and 3-mark answers describing the steps. Phenol versus ethanol tests are a standard 3-mark question.',
        ask: ['1 mark: colour given by a 2° alcohol in Victor Meyer’s test', '2 marks: what is Lucas reagent? How does it distinguish 1°, 2° and 3° alcohols?', '3 marks: describe the Victor Meyer test', '3 marks: give three tests to distinguish phenol and ethanol'],
        lab: 'testsort'
      },
      {
        id: 'polyol', icon: '🧴', name: 'Ethylene glycol and glycerol: preparation, reactions and uses', sec: 'Preparation of glycol and glycerol; reactions of glycol; reactions of glycerol',
        idea: '<p><b>Ethylene glycol</b> (ethane-1,2-diol, HOCH₂CH₂OH) is made by <b>hydroxylation of ethene with cold, dilute alkaline KMnO₄ (Baeyer’s reagent)</b>, which adds an OH to each carbon. (Another route: ethene + HOCl gives 2-chloroethan-1-ol, which NaHCO₃ hydrolyses to glycol.) Each OH behaves like a primary alcohol, so glycol shows every alcohol reaction twice, plus some of its own:</p><ul><li><b>Sodium</b>: monosodium glycolate, then (more Na, higher temperature) disodium glycolate.</li><li><b>PCl₅ or SOCl₂</b>: 1,2-dichloroethane. <b>HI or P/I₂</b>: 1,2-diiodoethane, which is unstable and loses I₂ to give ethene.</li><li><b>Conc. HNO₃ + conc. H₂SO₄</b>: ethylene glycol dinitrate (dinitroglycol), an explosive.</li><li><b>Dehydration depends on conditions</b>: heated to 773 K it gives ethylene oxide (an epoxide); with dilute H₂SO₄ or anhydrous ZnCl₂ under pressure, ethanal; distilled with conc. H₂SO₄, the cyclic diether <b>1,4-dioxane</b>.</li><li><b>Periodic acid (HIO₄)</b> cuts the C–C bond between the two OH carbons (through a cyclic periodate ester) to give two molecules of methanal. Strong oxidising agents (conc. HNO₃, alkaline KMnO₄) oxidise glycol stepwise; oxalic acid is the end product.</li></ul><p><b>Glycerol</b> (propane-1,2,3-triol) is obtained by the <b>alkaline hydrolysis (saponification) of oils and fats</b> (triglycerides): the by-product of soap making. Its main reactions are shown in the wheel: nitration to <b>glyceryl trinitrate (nitroglycerine, TNG)</b>, dehydration with KHSO₄ to <b>acrolein</b> (pungent smell, a test for glycerol and fats), and oxidation, whose product depends on the oxidising agent.</p><p><b>Uses</b>: glycol as antifreeze in car radiators and its dinitrate as an explosive (with TNG); glycerol as a sweetener, in cosmetics, transparent soaps, printing inks and watch lubricants, and as TNG in dynamite and cordite (the textbook says TNG is mixed with china clay; Nobel’s dynamite used the absorbent kieselguhr).</p>',
        fig: FIG_GLY, cap: 'Glycerol: one triol, many products. The reagent decides which product forms; HIO₄ and lead tetra-acetate cut the C–C bonds between OH carbons; glycerose is the mixture of glyceraldehyde and dihydroxyacetone.',
        f: [
          ['Glycol', 'ethane-1,2-diol, HOCH₂CH₂OH; antifreeze'],
          ['Glycerol', 'propane-1,2,3-triol, HOCH₂CH(OH)CH₂OH; by-product of soap making'],
          ['Baeyer’s reagent', 'cold, dilute alkaline KMnO₄: adds two OH groups to C=C (its purple colour disappears, a test for unsaturation)'],
          ['Glycol dehydration', '773 K: epoxide; dil. H₂SO₄ or ZnCl₂: ethanal; conc. H₂SO₄ (distil): 1,4-dioxane'],
          ['HIO₄ on a vicinal diol', 'C–C bond between the two OH carbons is cut: glycol gives 2HCHO; glycerol gives 2HCHO + HCOOH'],
          ['TNG', 'glyceryl trinitrate C₃H₅(ONO₂)₃: explosive (dynamite) and a heart medicine'],
          ['Acrolein test', 'glycerol (or fat) heated with KHSO₄ gives CH₂=CHCHO, with a pungent smell']
        ],
        rx: [
          ['3CH₂=CH₂ + 2KMnO₄ + 4H₂O → 3HOCH₂CH₂OH + 2MnO₂ + 2KOH', 'cold, dilute alkaline KMnO₄ (Baeyer’s reagent)'],
          ['ClCH₂CH₂OH + NaHCO₃ → HOCH₂CH₂OH + NaCl + CO₂', '2-chloroethan-1-ol (from ethene + HOCl) hydrolysed by NaHCO₃'],
          ['2HOCH₂CH₂OH + 2Na → 2HOCH₂CH₂ONa + H₂', 'monosodium glycolate; excess Na gives NaOCH₂CH₂ONa'],
          ['HOCH₂CH₂OH + 2PCl₅ → ClCH₂CH₂Cl + 2POCl₃ + 2HCl', '1,2-dichloroethane'],
          ['HOCH₂CH₂OH + 2HI → ICH₂CH₂I + 2H₂O; ICH₂CH₂I → CH₂=CH₂ + I₂', 'the diiodide is unstable and loses iodine'],
          ['HOCH₂CH₂OH + 2HNO₃ → O₂NOCH₂CH₂ONO₂ + 2H₂O', 'conc. H₂SO₄: ethylene glycol dinitrate'],
          ['2HOCH₂CH₂OH → C₄H₈O₂ + 2H₂O', 'distilled with conc. H₂SO₄: 1,4-dioxane'],
          ['HOCH₂CH₂OH → CH₃CHO + H₂O', 'dilute H₂SO₄ or anhydrous ZnCl₂, under pressure'],
          ['HOCH₂CH₂OH + HIO₄ → 2HCHO + HIO₃ + H₂O', 'periodic acid cleavage'],
          ['(C₁₇H₃₅COO)₃C₃H₅ + 3NaOH → C₃H₅(OH)₃ + 3C₁₇H₃₅COONa', 'saponification of glyceryl tristearate: glycerol + soap'],
          ['C₃H₅(OH)₃ + 3HNO₃ → C₃H₅(ONO₂)₃ + 3H₂O', 'conc. H₂SO₄: glyceryl trinitrate (TNG)'],
          ['C₃H₅(OH)₃ → CH₂=CHCHO + 2H₂O', 'KHSO₄ or conc. H₂SO₄, heat: acrolein'],
          ['C₃H₈O₃ + 2HIO₄ → 2HCHO + HCOOH + 2HIO₃ + H₂O', 'periodic acid (or lead tetra-acetate): methanal and methanoic acid'],
          ['HOCH₂CH(OH)CH₂OH → HOCH₂CH(OH)COOH', 'dilute or conc. HNO₃: glyceric acid (dilute acid also gives tartronic acid, HOOCCH(OH)COOH)']
        ],
        ex: [
          ['What happens when ethylene glycol is (i) heated with periodic acid (ii) distilled with conc. H₂SO₄ (iii) heated with HI?', '(i) The C–C bond between the two OH carbons is cleaved: HOCH₂CH₂OH + HIO₄ → <b>2HCHO</b> + HIO₃ + H₂O (methanal).<br>(ii) Two molecules lose two water molecules to form the cyclic ether <b>1,4-dioxane</b>, C₄H₈O₂.<br>(iii) Both OH groups are replaced by I; 1,2-diiodoethane is unstable and loses I₂, so the product is <b>ethene</b>.'],
          ['Starting from ethene, how is ethane-1,2-diol obtained through 2-chloroethan-1-ol (book-back)?', 'CH₂=CH₂ + HOCl → ClCH₂CH₂OH (2-chloroethan-1-ol, ethylene chlorohydrin).<br>ClCH₂CH₂OH + NaHCO₃ → HOCH₂CH₂OH + NaCl + CO₂.<br>So A = 2-chloroethan-1-ol and X = NaHCO₃.'],
          ['How many moles of HIO₄ does one mole of glycerol consume? Name the products.', 'Glycerol has two adjacent pairs of OH carbons (C1–C2 and C2–C3); each C–C cleavage uses one HIO₄, so <b>2 mol HIO₄</b>.<br>The end carbons become <b>methanal</b> (2 mol) and the middle carbon becomes <b>methanoic acid</b> (1 mol).']
        ],
        rules: [['HIO₄ only cuts between two neighbouring OH carbons.', 'Propane-1,3-diol, with its OH groups not adjacent, is not cleaved.'], ['Same reagent, different products: check the condition.', 'Glycol with acid: epoxide (773 K), ethanal (dilute acid) or dioxane (conc. acid, distil).']],
        hooks: [['Glycol cools cars, glycerol sweetens sweets.', 'Antifreeze versus sweetener, cosmetics and TNG.'], ['Acrolein smells of burnt fat.', 'KHSO₄ dehydrates glycerol to acrolein: the test for glycerol and fats.']],
        mist: ['Writing glycerol + HIO₄ → 3HCHO. The middle carbon carries two cleaved bonds and becomes methanoic acid.', 'Calling Baeyer’s reagent acidified KMnO₄. It is cold, dilute and alkaline.', 'Writing TNG as a nitro compound. It is a nitrate ester: C–O–NO₂ bonds.'],
        board: 'One-mark questions: glycol with periodic acid (methanal), antifreeze, Baeyer’s reagent, acrolein. Two- and three-mark “what happens when glycol or glycerol is treated with ...” questions, often three reagents in one question.',
        ask: ['1 mark: heating glycol with periodic acid gives ...', '2 marks: how is glycerol obtained from fats?', '3 marks: action of conc. HNO₃/H₂SO₄, KHSO₄ and HIO₄ on glycerol'],
        lab: 'balance'
      },
      {
        id: 'phenprep', icon: '🏭', name: 'Phenols: classification, names and preparation', sec: 'Phenols: classification, nomenclature and preparation (Dow’s process, benzene sulphonic acid, aniline, cumene)',
        idea: '<p>In <b>phenols</b> the OH is attached <b>directly to an sp² carbon of a benzene ring</b>. By the number of OH groups: <b>monohydric</b> (phenol, the cresols), <b>dihydric</b> (catechol: benzene-1,2-diol; resorcinol: benzene-1,3-diol; quinol: benzene-1,4-diol), <b>trihydric</b> (pyrogallol: benzene-1,2,3-triol; phloroglucinol: benzene-1,3,5-triol). Phenol is also called <b>carbolic acid</b>; its methyl derivatives are the cresols: o-cresol is 2-methylphenol, m-cresol 3-methylphenol, p-cresol 4-methylphenol.</p><p><b>Preparations</b> (textbook):</p><ol><li><b>From chlorobenzene (Dow’s process)</b>: chlorobenzene is hydrolysed with <b>6–8% NaOH at 300 bar and 633 K</b> in a closed vessel; sodium phenoxide forms, and dilute HCl liberates phenol. Severe conditions are needed because the C–Cl bond of an aryl halide has partial double-bond character.</li><li><b>From benzene sulphonic acid</b>: benzene is sulphonated with oleum; the benzene sulphonic acid is fused with <b>molten NaOH at 623 K</b> to give sodium phenoxide; acidification gives phenol.</li><li><b>From aniline</b>: aniline is diazotised with nitrous acid (NaNO₂ + HCl) at <b>273–278 K</b>; warming the benzene diazonium chloride with water (and a mineral acid) gives phenol and N₂.</li><li><b>From cumene</b> (the main industrial method): benzene and propene heated at <b>523 K</b> with <b>H₃PO₄</b> in a closed vessel give cumene (isopropylbenzene); air oxidises it to <b>cumene hydroperoxide</b>; dilute acid splits this into <b>phenol and acetone</b>.</li></ol>',
        fig: FIG_CUM, cap: 'The cumene process makes phenol and acetone from three cheap raw materials: benzene, propene and air.',
        f: [
          ['Phenol', 'C₆H₅OH: OH on a ring carbon (sp²); also called carbolic acid'],
          ['Cresols', 'methylphenols: 2-, 3- and 4-methylphenol (o-, m-, p-cresol)'],
          ['Dihydric phenols', 'catechol (1,2), resorcinol (1,3), quinol or hydroquinone (1,4)'],
          ['Dow’s process', 'C₆H₅Cl + 6–8% NaOH, 633 K, 300 bar; then dilute HCl'],
          ['Sulphonic acid route', 'C₆H₅SO₃H fused with NaOH at 623 K; then acid'],
          ['From aniline', 'diazotisation at 273–278 K, then warm water'],
          ['Cumene process', 'benzene + propene (H₃PO₄, 523 K) → cumene → (air) hydroperoxide → (H⁺) phenol + acetone']
        ],
        rx: [
          ['C₆H₅Cl + 2NaOH → C₆H₅ONa + NaCl + H₂O', 'Dow’s process: 6–8% NaOH, 633 K, 300 bar'],
          ['C₆H₅ONa + HCl → C₆H₅OH + NaCl', 'dilute HCl liberates phenol'],
          ['C₆H₆ + H₂SO₄ → C₆H₅SO₃H + H₂O', 'oleum (fuming sulphuric acid): sulphonation'],
          ['C₆H₅SO₃H + 2NaOH → C₆H₅ONa + NaHSO₃ + H₂O', 'fused with NaOH at 623 K'],
          ['C₆H₅NH₂ + NaNO₂ + 2HCl → C₆H₅N₂Cl + NaCl + 2H₂O', 'diazotisation at 273–278 K'],
          ['C₆H₅N₂Cl + H₂O → C₆H₅OH + N₂ + HCl', 'warm with water (dilute acid)'],
          ['C₆H₆ + CH₂=CHCH₃ → C₆H₅CH(CH₃)₂', 'H₃PO₄, 523 K, closed vessel: cumene'],
          ['C₆H₅CH(CH₃)₂ + O₂ → C₆H₅C(CH₃)₂OOH', 'air oxidation: cumene hydroperoxide'],
          ['C₆H₅C(CH₃)₂OOH → C₆H₅OH + CH₃COCH₃', 'dilute acid (H⁺, H₂O): phenol and acetone']
        ],
        der: [
          {
            kind: 'Process', h: 'Manufacture of phenol from cumene', fig: FIG_CUM,
            steps: [
              'Alkylation: a mixture of benzene and propene is heated at 523 K in a closed vessel with phosphoric acid as catalyst. The propene is protonated to the isopropyl carbocation, which substitutes into the ring: C₆H₆ + CH₂=CHCH₃ → C₆H₅CH(CH₃)₂ (cumene, isopropylbenzene).',
              'Oxidation: air is passed through cumene. The tertiary benzylic C–H is oxidised to a hydroperoxide: C₆H₅CH(CH₃)₂ + O₂ → C₆H₅C(CH₃)₂–O–O–H (cumene hydroperoxide).',
              'Acid cleavage: the hydroperoxide is treated with dilute acid. It rearranges (the phenyl group moves from carbon to oxygen) and is hydrolysed: C₆H₅C(CH₃)₂OOH → C₆H₅OH + CH₃COCH₃.',
              'Phenol and acetone are separated by distillation. Acetone is a valuable by-product, which makes the process economical.'
            ],
            res: 'Benzene + propene + air → phenol + acetone (the major industrial source of phenol).'
          },
          {
            kind: 'Preparation', h: 'Phenol from chlorobenzene (Dow’s process) and from benzene sulphonic acid',
            steps: [
              'Dow’s process: chlorobenzene is heated with 6–8% aqueous NaOH at 633 K and 300 bar in a closed vessel: C₆H₅Cl + 2NaOH → C₆H₅ONa + NaCl + H₂O.',
              'The high temperature and pressure are needed because the C–Cl bond in chlorobenzene is strengthened by resonance (partial double-bond character), so it resists substitution.',
              'Sulphonic acid route: benzene is sulphonated with oleum to C₆H₅SO₃H; this is fused with molten NaOH at 623 K: C₆H₅SO₃H + 2NaOH → C₆H₅ONa + NaHSO₃ + H₂O.',
              'In both routes the product is sodium phenoxide (phenol, being acidic, stays as its salt in the alkali). Acidification with dilute HCl liberates phenol: C₆H₅ONa + HCl → C₆H₅OH + NaCl.'
            ],
            res: 'C₆H₅Cl or C₆H₅SO₃H → C₆H₅ONa → C₆H₅OH.'
          }
        ],
        ex: [
          ['How is phenol prepared from (i) chlorobenzene (ii) isopropylbenzene (cumene)? (book-back)', '(i) Dow’s process: C₆H₅Cl + 2NaOH (6–8%, 633 K, 300 bar) → C₆H₅ONa + NaCl + H₂O; then C₆H₅ONa + HCl → C₆H₅OH + NaCl.<br>(ii) Cumene is oxidised by air to cumene hydroperoxide, C₆H₅C(CH₃)₂OOH, which with dilute acid gives <b>phenol + acetone</b>.'],
          ['Why must phenol be liberated from its sodium salt by acid in the Dow and sulphonic acid routes?', 'Phenol is an acid (pKa 10), so in the strongly alkaline mixture it exists as sodium phenoxide, C₆H₅O⁻Na⁺. Adding dilute HCl (a stronger acid) protonates the phenoxide: C₆H₅ONa + HCl → C₆H₅OH + NaCl.']
        ],
        rules: [['Every alkaline route ends with an acid step.', 'Dow’s process and fusion with NaOH give the phenoxide first.'], ['Aryl C–X is hard to substitute.', 'Hence 633 K and 300 bar in Dow’s process; an alkyl halide needs only warm aqueous NaOH.']],
        hooks: [['Cumene gives two for one.', 'Phenol and acetone from one hydroperoxide.'], ['Diazonium salts are made cold and broken warm.', '273–278 K to make C₆H₅N₂Cl; warm water to turn it into phenol.']],
        mist: ['Calling benzyl alcohol, C₆H₅CH₂OH, a phenol.', 'Giving benzoic acid or acetophenone as the product of air oxidation of cumene in dilute acid. The book-back answer is phenol (with acetone).', 'Forgetting acetone in the cumene process.'],
        board: 'The cumene process and Dow’s process are frequent 2- and 3-mark questions; the book-back MCQ asks the product of air oxidation of isopropylbenzene in dilute acid (phenol). Conditions (633 K, 300 bar, 523 K) are worth learning.',
        ask: ['1 mark: product of cumene oxidation in dilute acid', '2 marks: what is Dow’s process?', '3 marks: how is phenol prepared from cumene? Write the equations']
      },
      {
        id: 'phenacid', icon: '⚖️', name: 'Acidity of phenol and the effect of substituents', sec: 'Acidity of phenol',
        idea: '<p>Phenol ionises in water, <b>C₆H₅OH ⇌ C₆H₅O⁻ + H⁺</b>, with <b>Ka = 1 × 10⁻¹⁰</b> (pKa 10.0) at 25 °C. It is far <b>more acidic than alcohols</b> (pKa 15.5–18) and water (15.7), so unlike alcohols it reacts with <b>NaOH</b> to form sodium phenoxide. It is weaker than carbonic acid and carboxylic acids, so it does <b>not</b> liberate CO₂ from NaHCO₃.</p><p><b>Why: resonance.</b> In the phenoxide ion the negative charge is delocalised from oxygen into the ring, onto the two ortho carbons and the para carbon (structures I to V in the figure). Phenol itself is also resonance-stabilised, but its ring structures need <b>separation of charge</b> (O⁺ and C⁻), which costs energy. So the phenoxide is stabilised more than phenol, and ionisation is favoured. In an alkoxide ion the charge stays on one oxygen, and the alkyl group pushes more electron density onto it, so alcohols are weaker acids.</p><p><b>Substituents</b>:</p><ul><li><b>Electron-withdrawing groups</b> (–NO₂, –Cl, –CN) <b>increase acidity</b> by spreading the negative charge further. The effect is largest at the <b>ortho and para</b> positions, where –NO₂ withdraws by resonance (–R) as well as by induction (–I). At the meta position only –I operates.</li><li><b>Electron-releasing groups</b> (–CH₃, the cresols; –OCH₃) <b>decrease acidity</b> (+I and hyperconjugation).</li><li>More nitro groups, stronger acid: 2,4,6-trinitrophenol (<b>picric acid</b>, pKa about 0.4) is strong enough to react with NaHCO₃.</li><li>o-Nitrophenol (7.2) is slightly weaker than p-nitrophenol (7.1) because its intramolecular H-bond holds the proton.</li></ul>',
        fig: FIG_RES, cap: 'Resonance in the phenoxide ion: two Kekulé structures with the charge on oxygen (I, V) and three with the charge on the ortho and para carbons (II, III, IV). No charge separation is involved, so the ion is strongly stabilised.',
        f: [
          ['Ka of phenol', '1 × 10⁻¹⁰ at 25 °C (pKa 10.0)'],
          ['Acid order', 'RCOOH (pKa about 4 to 5) > H₂CO₃ (6.4) > phenol (10.0) > water (15.7) > ethanol (15.9)'],
          ['pKa (textbook table)', 'p-nitrophenol 7.1, o-nitrophenol 7.2, m-nitrophenol 8.3, phenol 10.0, m-cresol 10.1, o- and p-cresol 10.2'],
          ['Electron-withdrawing group', 'increases acidity, most at o and p (–R and –I); at m only –I'],
          ['Electron-releasing group', '–CH₃ decreases acidity (+I, hyperconjugation)'],
          ['Picric acid', '2,4,6-trinitrophenol, pKa about 0.4: dissolves in NaHCO₃ with effervescence'],
          ['Phenol and bases', 'reacts with NaOH, not with NaHCO₃']
        ],
        rx: [
          ['C₆H₅OH + H₂O ⇌ C₆H₅O⁻ + H₃O⁺', 'Ka = 1 × 10⁻¹⁰'],
          ['C₆H₅OH + NaOH → C₆H₅ONa + H₂O', 'phenol dissolves in alkali'],
          ['2C₆H₅OH + 2Na → 2C₆H₅ONa + H₂', 'like alcohols, phenol liberates H₂ with sodium'],
          ['C₆H₅ONa + CO₂ + H₂O → C₆H₅OH + NaHCO₃', 'carbonic acid is stronger, so CO₂ liberates phenol from its salt']
        ],
        ex: [
          ['Arrange in increasing order of acid strength: propan-1-ol, phenol, 4-methylphenol, 3-nitrophenol, 3,5-dinitrophenol, 2,4,6-trinitrophenol (textbook Evaluate Yourself).', 'Propan-1-ol has no resonance-stabilised anion (pKa about 16). 4-Methylphenol is weakened by the +I methyl group (10.2). Each nitro group increases acidity; meta nitro groups act only by –I, while the three o/p nitro groups of picric acid act by –R as well.<br><b>propan-1-ol &lt; 4-methylphenol &lt; phenol &lt; 3-nitrophenol &lt; 3,5-dinitrophenol &lt; 2,4,6-trinitrophenol</b>.'],
          ['Which is the strongest acid: 2-nitrophenol, 4-chlorophenol, 4-nitrophenol or 3-nitrophenol? (book-back)', '–NO₂ is a stronger electron-withdrawing group than –Cl. At the para position it withdraws by both –R and –I and has no intramolecular H-bond holding the proton (unlike the ortho isomer); at meta it acts only by –I.<br>Strongest: <b>4-nitrophenol</b> (pKa 7.1).'],
          ['Why is phenol more acidic than ethanol? Explain with resonance structures.', 'Phenoxide ion: the negative charge on O is delocalised into the ring (draw the five structures: two with charge on O, three with charge on the ortho and para carbons). This delocalisation needs no charge separation and stabilises the anion strongly.<br>Ethoxide ion: the charge is localised on one O and is intensified by the +I effect of C₂H₅. So phenol ionises more readily (Ka 10⁻¹⁰ against about 10⁻¹⁶).']
        ],
        rules: [['Pull electrons, raise acidity; push electrons, lower it.', 'NO₂ and Cl strengthen phenol; CH₃ weakens it.'], ['Ortho and para feel resonance; meta feels only induction.', 'p-nitrophenol is much stronger than m-nitrophenol.']],
        hooks: [['NaOH yes, NaHCO₃ no.', 'Phenol dissolves in NaOH but gives no fizz with NaHCO₃; carboxylic acids (and picric acid) fizz.'], ['O-P-NO₂ power.', 'Nitro groups at ortho and para turn phenol into a strong acid: picric acid.']],
        mist: ['Saying phenol is more acidic because phenol itself is resonance-stabilised. The point is that the phenoxide ion is stabilised more, without charge separation.', 'Putting the negative charge on the meta carbons in resonance structures. It goes only to ortho and para.', 'Saying o-nitrophenol is the strongest nitrophenol. Intramolecular H-bonding makes it slightly weaker than the para isomer.'],
        board: 'Very often asked: the AR “phenol is more acidic than ethanol; phenoxide is resonance-stabilised”, the book-back MCQ on the strongest acid among substituted phenols, 2- or 3-mark questions asking for resonance structures, and order-of-acidity questions.',
        ask: ['1 mark: the strongest acid among the given phenols', '2 marks: why is phenol more acidic than ethanol?', '3 marks: explain the effect of –NO₂ and –CH₃ groups on the acidity of phenol', '3 marks: arrange the given compounds in order of acid strength'],
        lab: 'acidorder'
      },
      {
        id: 'phenrx', icon: '🧬', name: 'Reactions of phenol: Kolbe, Reimer–Tiemann, substitution, coupling and phthalein', sec: 'Chemical properties of phenol: reactions of the OH group and electrophilic aromatic substitution',
        idea: '<p><b>Reactions of the OH group</b> (textbook): heating with <b>zinc dust</b> removes the oxygen (benzene); <b>NH₃ with anhydrous ZnCl₂</b> gives aniline; <b>acetyl or benzoyl chloride in NaOH</b> gives esters (phenyl acetate, phenyl benzoate: the <b>Schotten–Baumann reaction</b>); an <b>alkyl halide in alkali</b> gives an ether (Williamson); <b>air or acidified K₂Cr₂O₇</b> oxidises phenol to <b>1,4-benzoquinone</b>; catalytic <b>hydrogenation</b> gives cyclohexanol.</p><p><b>Reactions of the ring.</b> The OH group feeds its lone pair into the ring (+R effect), so the ring is <b>strongly activated</b> and substitution goes to the <b>ortho and para</b> positions. The intermediate arenium ion is more stabilised than in benzene, so phenol reacts under much milder conditions.</p><ul><li><b>Nitrosation</b>: HNO₂ at low temperature gives nitrosophenol (mainly para).</li><li><b>Nitration</b>: 20% HNO₃ at room temperature gives <b>o- and p-nitrophenol</b>. The ortho isomer has an <b>intramolecular H-bond</b>, so it is more volatile and less water-soluble: it is separated by steam distillation. Conc. HNO₃ + conc. H₂SO₄ gives <b>picric acid</b>.</li><li><b>Sulphonation</b>: conc. H₂SO₄ at 280 K gives mainly o-phenolsulphonic acid; at 373 K mainly the para acid.</li><li><b>Bromination</b>: <b>bromine water</b> gives an immediate <b>white precipitate of 2,4,6-tribromophenol</b>; Br₂ in CS₂ or CCl₄ at 278 K gives a mixture of o- and p-bromophenol.</li><li><b>Kolbe’s (Kolbe–Schmitt) reaction</b>: sodium phenoxide heated with <b>CO₂ at 400 K and 4–7 bar</b>, then acidified, gives <b>salicylic acid</b> (2-hydroxybenzoic acid).</li><li><b>Reimer–Tiemann reaction</b>: phenol with <b>CHCl₃ and NaOH</b> introduces a –CHO group at the ortho position through a substituted benzal chloride; acidification gives <b>salicylaldehyde</b>.</li><li><b>Phthalein reaction</b>: phenol heated with <b>phthalic anhydride and conc. H₂SO₄</b> gives <b>phenolphthalein</b> (colourless in acid, pink in alkali).</li><li><b>Coupling</b>: with <b>benzene diazonium chloride in alkaline solution</b> (cold), phenol gives <b>p-hydroxyazobenzene</b>, a red-orange dye.</li></ul>',
        fig: FIG_PHP, cap: 'Products of four ring reactions of phenol. Each substituent enters ortho or para to the OH group.',
        f: [
          ['OH group', 'strongly activating, ortho/para directing (+R effect of the O lone pair)'],
          ['Kolbe', 'C₆H₅ONa + CO₂ (400 K, 4–7 bar), then H⁺ → salicylic acid'],
          ['Reimer–Tiemann', 'CHCl₃ + NaOH, then H⁺ → salicylaldehyde; electrophile dichlorocarbene :CCl₂'],
          ['Bromine water', 'white precipitate of 2,4,6-tribromophenol (no catalyst needed)'],
          ['Nitration', 'dil. (20%) HNO₃, room temperature: o- and p-nitrophenol; conc. HNO₃ + H₂SO₄: picric acid'],
          ['Schotten–Baumann', 'acetylation or benzoylation of phenol in aqueous NaOH'],
          ['Coupling', 'C₆H₅N₂⁺Cl⁻ + phenol in alkali (cold) → p-hydroxyazobenzene, red-orange dye'],
          ['Phthalein', 'phthalic anhydride + 2 phenol (conc. H₂SO₄) → phenolphthalein']
        ],
        rx: [
          ['C₆H₅OH + Zn → C₆H₆ + ZnO', 'heat with zinc dust'],
          ['C₆H₅OH + NH₃ → C₆H₅NH₂ + H₂O', 'anhydrous ZnCl₂, heat: aniline'],
          ['C₆H₅OH + CH₃COCl → C₆H₅OCOCH₃ + HCl', 'aqueous NaOH (Schotten–Baumann): phenyl acetate'],
          ['C₆H₅OH + C₆H₅COCl → C₆H₅OCOC₆H₅ + HCl', 'aqueous NaOH: phenyl benzoate'],
          ['C₆H₅ONa + CH₃I → C₆H₅OCH₃ + NaI', 'Williamson: anisole'],
          ['C₆H₅OH + 3H₂ → C₆H₁₁OH', 'Ni catalyst, heat: cyclohexanol'],
          ['C₆H₅OH + 3HNO₃ → C₆H₂(NO₂)₃OH + 3H₂O', 'conc. HNO₃ + conc. H₂SO₄: picric acid'],
          ['C₆H₅OH + 3Br₂ → C₆H₂Br₃OH + 3HBr', 'bromine water: white precipitate'],
          ['C₆H₅ONa + CO₂ → o-HOC₆H₄COONa', '400 K, 4–7 bar: sodium salicylate; dil. HCl then gives salicylic acid (Kolbe)'],
          ['C₆H₅OH + CHCl₃ + 3NaOH → o-HOC₆H₄CHO + 3NaCl + 2H₂O', 'warm, then acidify: salicylaldehyde (Reimer–Tiemann)'],
          ['C₆H₅N₂Cl + C₆H₅OH → p-HOC₆H₄N=NC₆H₅ + HCl', 'alkaline, 273–278 K: p-hydroxyazobenzene (coupling)'],
          ['C₈H₄O₃ + 2C₆H₅OH → C₂₀H₁₄O₄ + H₂O', 'phthalic anhydride, conc. H₂SO₄, heat: phenolphthalein']
        ],
        der: [
          {
            kind: 'Mechanism', h: 'Reimer–Tiemann reaction: phenol to salicylaldehyde',
            steps: [
              'Formation of the electrophile: OH⁻ removes the proton of chloroform, CHCl₃ + OH⁻ → :CCl₃⁻ + H₂O; the trichloromethyl anion loses Cl⁻ to give <b>dichlorocarbene</b>, :CCl₂, an electron-deficient carbon (only six valence electrons).',
              'Phenol is converted by NaOH into the phenoxide ion, whose ortho carbon is electron-rich (resonance structure with the negative charge at ortho).',
              'The ortho carbon of phenoxide attacks :CCl₂. A proton shift restores the aromatic ring and gives the o-(dichloromethyl)phenoxide ion, a substituted benzal chloride (the intermediate named in the textbook).',
              'Hydrolysis: OH⁻ replaces the two Cl atoms of –CHCl₂; the gem-diol –CH(OH)₂ formed loses water to give –CHO (as the phenoxide).',
              'Acidification with dilute acid gives salicylaldehyde (2-hydroxybenzaldehyde). Some p-hydroxybenzaldehyde also forms; the ortho isomer is the major product.'
            ],
            res: 'C₆H₅OH + CHCl₃ + NaOH, then H⁺ → o-HOC₆H₄CHO (salicylaldehyde), via :CCl₂ and a substituted benzal chloride.'
          },
          {
            kind: 'Mechanism', h: 'Kolbe’s reaction: sodium phenoxide and CO₂ to salicylic acid',
            steps: [
              'Phenol is converted to sodium phenoxide with NaOH. The phenoxide ion is more reactive than phenol towards weak electrophiles because of its full negative charge, delocalised onto the ortho and para carbons.',
              'CO₂ is a weak electrophile (its carbon is δ+). At 400 K and 4–7 bar, the ortho carbon of the phenoxide ion attacks the carbon of CO₂.',
              'The intermediate (a non-aromatic cyclohexadienone) undergoes a proton shift from the ring carbon, restoring the aromatic ring: sodium salicylate (sodium 2-hydroxybenzoate) forms.',
              'Acidification with dilute HCl gives salicylic acid, o-HOC₆H₄COOH (used to make aspirin).'
            ],
            res: 'C₆H₅ONa + CO₂ (400 K, 4–7 bar) → o-HOC₆H₄COONa; + HCl → salicylic acid.'
          }
        ],
        ex: [
          ['Phenol is distilled with zinc dust to give A. A is alkylated with propyl chloride and anhydrous AlCl₃ to give B, which is oxidised to C. Identify A, B and C (book-back).', 'A: zinc dust removes the OH: <b>benzene</b>.<br>B: in Friedel–Crafts alkylation the 1° propyl carbocation rearranges by a hydride shift to the 2° isopropyl carbocation, so the main product is <b>isopropylbenzene (cumene)</b>, C₆H₅CH(CH₃)₂.<br>C: oxidation of cumene: with air followed by dilute acid it gives <b>phenol</b> (and acetone) by the cumene process; with hot alkaline KMnO₄ the side chain is oxidised to <b>benzoic acid</b>.'],
          ['Why is o-nitrophenol steam volatile while p-nitrophenol is not?', 'In o-nitrophenol the OH and NO₂ groups are close, so the H-bond forms within the molecule (intramolecular). The molecules do not associate with each other or with water, so it has a lower boiling point and is volatile in steam.<br>In p-nitrophenol the groups are far apart and form H-bonds between molecules (intermolecular) and with water; the molecules are associated, so it is not steam volatile.'],
          ['What happens when phenol reacts with (i) bromine water (ii) Br₂ in CS₂ at 278 K?', '(i) The highly activated ring is substituted at all three o/p positions at once: a white precipitate of <b>2,4,6-tribromophenol</b>. C₆H₅OH + 3Br₂ → C₆H₂Br₃OH + 3HBr.<br>(ii) In a non-polar solvent at low temperature phenol is less ionised and reacts more slowly: <b>monobromophenols</b> form, a mixture of o- and p-bromophenol (para major).']
        ],
        rules: [['Water as solvent: three bromines; CS₂ at low temperature: one.', 'Polar solvents ionise phenol to the very reactive phenoxide and polarise Br₂.'], ['CHCl₃ gives CHO; CO₂ gives COOH.', 'Reimer–Tiemann puts an aldehyde ortho; Kolbe puts a carboxylic acid ortho.']],
        hooks: [['Kolbe adds CO₂, Reimer–Tiemann adds CHCl₃.', 'Kolbe: CO₂ gives salicylic acid (the parent of aspirin); Reimer–Tiemann: CHCl₃ gives salicylaldehyde.'], ['Three chlorines in, one aldehyde out.', 'The carbon of CHCl₃ becomes the CHO carbon of salicylaldehyde.']],
        mist: ['Writing p-hydroxybenzoic acid as the Kolbe product. The ortho acid, salicylic acid, is the major product.', 'Forgetting the acidification step in Kolbe and Reimer–Tiemann reactions: the alkaline product is the salt.', 'Writing CH₂Cl₂ or CCl₄ as the reagent for salicylaldehyde. It is chloroform, CHCl₃ (book-back MCQ).'],
        board: 'The most asked part of the unit after the tests: one-mark questions on Kolbe, Reimer–Tiemann (CHCl₃), coupling and phthalein; 2-mark “what is Kolbe’s reaction”; 3-mark equations for bromination, nitration and coupling; the Reimer–Tiemann mechanism in 5-mark questions.',
        ask: ['1 mark: the reagent that converts phenol to salicylaldehyde', '2 marks: what is Kolbe’s reaction?', '3 marks: write the action of bromine water, conc. HNO₃ and benzene diazonium chloride on phenol', '5 marks: Reimer–Tiemann reaction with mechanism']
      },
      {
        id: 'ethprep', icon: '🔗', name: 'Ethers: classification, names, structure and preparation', sec: 'Ethers: classification, nomenclature, structure and preparation (dehydration, Williamson synthesis, diazomethane)',
        idea: '<p>Ethers have the general formula <b>R–O–R′</b>. <b>Simple (symmetrical)</b> ethers have two identical groups (C₂H₅–O–C₂H₅); <b>mixed (unsymmetrical)</b> ethers have different groups (CH₃–O–C₂H₅, C₆H₅–O–CH₃). Ethers are aliphatic or aromatic (anisole, phenetole, diphenyl ether).</p><p><b>IUPAC names</b>: alkoxyalkanes. The larger group is the parent alkane; the smaller one, with the oxygen, is the alkoxy prefix: CH₃OCH₂CH₃ methoxyethane, CH₃OCH(CH₃)₂ 2-methoxypropane, C₆H₅OCH₃ methoxybenzene (anisole). Ethers with the same molecular formula but different alkyl groups on the two sides of oxygen are <b>metamers</b>: 1-methoxypropane, 2-methoxypropane and ethoxyethane.</p><p><b>Structure</b>: oxygen is sp³; the C–O–C angle is 111.7° in methoxymethane (the bulky groups repel). The two C–O dipoles do not cancel, so ethers are polar (diethyl ether 1.18 D).</p><p><b>Preparation</b>:</p><ol><li><b>Intermolecular dehydration of alcohols</b>: ethanol with conc. H₂SO₄ at <b>413 K</b> gives ethoxyethane (at 443 K, ethene). It suits only simple ethers from 1° alcohols: two different alcohols give a mixture of three ethers that is hard to separate, and 2° and 3° alcohols give alkenes.</li><li><b>Williamson synthesis</b>: an alkyl halide is heated with an alcoholic solution of a <b>sodium alkoxide</b>; the reaction is <b>SN2</b>. Because SN2 works best on methyl and 1° halides, a mixed ether with a 3° group is made from the <b>3° alkoxide and the 1° (or methyl) halide</b>. A 3° halide with an alkoxide gives an alkene by elimination instead.</li><li><b>Methylation with diazomethane</b>: an alcohol with CH₂N₂ and a fluoroboric acid (HBF₄) catalyst gives the methyl ether and N₂.</li></ol><p>Aryl ethers are made from a <b>phenoxide and an alkyl halide</b>; an aryl halide cannot be used, because its C–X bond resists SN2.</p>',
        fig: FIG_SN2, cap: 'Williamson synthesis by SN2: the alkoxide oxygen attacks the carbon from the side opposite the bromine; in the transition state both bonds are partial, and the product is formed in one step.',
        f: [
          ['Simple and mixed ethers', 'R–O–R (diethyl ether) and R–O–R′ (methoxyethane, anisole)'],
          ['IUPAC', 'alkoxyalkane; larger group is the parent: CH₃OC₂H₅ methoxyethane'],
          ['Metamerism', 'same formula, different groups on either side of O: C₄H₁₀O ethers are 1-methoxypropane, 2-methoxypropane, ethoxyethane'],
          ['Structure', 'O sp³; C–O–C 111.7° in methoxymethane; polar (diethyl ether 1.18 D)'],
          ['Dehydration', '2ROH → ROR + H₂O, conc. H₂SO₄, 413 K (simple ethers from 1° alcohols only)'],
          ['Williamson synthesis', 'RONa + R′X → ROR′ + NaX; SN2; R′X must be methyl or 1°'],
          ['Diazomethane', 'ROH + CH₂N₂ → ROCH₃ + N₂ (HBF₄ catalyst)']
        ],
        rx: [
          ['2CH₃CH₂OH → CH₃CH₂OCH₂CH₃ + H₂O', 'conc. H₂SO₄, 413 K: ethoxyethane'],
          ['CH₃ONa + C₂H₅Br → CH₃OC₂H₅ + NaBr', 'heat in alcohol: Williamson synthesis of methoxyethane'],
          ['(CH₃)₃CONa + CH₃Br → (CH₃)₃COCH₃ + NaBr', 'the right choice for tert-butyl methyl ether (SN2 on CH₃Br)'],
          ['(CH₃)₃CBr + CH₃ONa → (CH₃)₂C=CH₂ + CH₃OH + NaBr', 'the wrong choice: elimination gives 2-methylpropene'],
          ['C₆H₅ONa + C₂H₅Br → C₆H₅OC₂H₅ + NaBr', 'phenetole (ethoxybenzene)'],
          ['CH₃CH₂OH + CH₂N₂ → CH₃CH₂OCH₃ + N₂', 'HBF₄ catalyst: methoxyethane']
        ],
        der: [
          {
            kind: 'Mechanism', h: 'Williamson ether synthesis (SN2): sodium methoxide and bromoethane', fig: FIG_SN2,
            steps: [
              'The alkoxide is made from the alcohol and sodium: 2CH₃OH + 2Na → 2CH₃ONa + H₂. The methoxide ion CH₃O⁻ is a strong nucleophile.',
              'The oxygen of CH₃O⁻ attacks the carbon bonded to Br from the side opposite the C–Br bond (back-side attack). Curly arrows: from an O lone pair to the carbon; from the C–Br bond to Br.',
              'Transition state: [CH₃O···CH₂(CH₃)···Br]⁻, with the O–C bond half formed and the C–Br bond half broken; the three other groups on carbon lie in one plane.',
              'Br⁻ leaves and methoxyethane forms in this single step. The rate depends on both the alkoxide and the halide: SN2.',
              'Because SN2 is hindered at a tertiary carbon, the halide must be methyl or primary; with a tertiary halide the alkoxide acts as a base and gives an alkene.'
            ],
            res: 'CH₃O⁻Na⁺ + CH₃CH₂Br → CH₃OCH₂CH₃ + NaBr (one-step SN2).'
          },
          {
            kind: 'Mechanism', h: 'Formation of ethoxyethane from ethanol with conc. H₂SO₄ at 413 K',
            steps: [
              'Protonation: CH₃CH₂–OH + H⁺ ⇌ CH₃CH₂–O⁺H₂.',
              'Nucleophilic attack (SN2): the oxygen of a second ethanol molecule attacks the CH₂ carbon of the protonated alcohol, and water leaves: CH₃CH₂–OH + CH₃CH₂–O⁺H₂ → CH₃CH₂–O⁺(H)–CH₂CH₃ + H₂O.',
              'Deprotonation: the protonated ether loses H⁺ to give ethoxyethane, and the acid is regenerated.',
              'At 413 K substitution wins; at the higher temperature of 443 K elimination wins and ethene forms. Excess alcohol also favours the ether.'
            ],
            res: '2C₂H₅OH → C₂H₅OC₂H₅ + H₂O (conc. H₂SO₄, 413 K).'
          }
        ],
        ex: [
          ['Give the Williamson synthesis of 2-ethoxy-2-methylpentane from ethanol and 2-methylpentan-2-ol (book-back).', 'The ether is CH₃CH₂CH₂C(CH₃)₂–O–CH₂CH₃: one tertiary and one primary group. The halide must be the primary one.<br>Alkoxide from the 3° alcohol: 2CH₃CH₂CH₂C(CH₃)₂OH + 2Na → 2CH₃CH₂CH₂C(CH₃)₂ONa + H₂.<br>Halide from ethanol: CH₃CH₂OH + HBr → CH₃CH₂Br + H₂O (or PBr₃).<br>Williamson: CH₃CH₂CH₂C(CH₃)₂ONa + CH₃CH₂Br → <b>CH₃CH₂CH₂C(CH₃)₂OCH₂CH₃</b> + NaBr.'],
          ['What is metamerism? Give the metamers of 2-methoxypropane with names.', 'Metamerism: isomerism due to different alkyl groups on either side of a polyvalent functional group (here –O–).<br>2-Methoxypropane, CH₃OCH(CH₃)₂, has formula C₄H₁₀O. Its metamers: <b>CH₃OCH₂CH₂CH₃, 1-methoxypropane</b> and <b>C₂H₅OC₂H₅, ethoxyethane</b>.'],
          ['Why is tert-butyl methyl ether not made from tert-butyl bromide and sodium methoxide?', 'SN2 at a tertiary carbon is blocked by the three methyl groups, so CH₃O⁻ acts as a base instead: it removes a β-hydrogen and Br⁻ leaves (elimination), giving <b>2-methylpropene</b>. The ether is made from sodium tert-butoxide and bromomethane, where SN2 occurs on the unhindered CH₃.']
        ],
        rules: [['In Williamson, the halide is the small one.', 'Put the bulky group on the alkoxide; keep the halide methyl or primary.'], ['Dehydration makes only simple ethers.', 'Two different alcohols give three ethers; 2° and 3° alcohols give alkenes.']],
        hooks: [['413 for ether, 443 for ethene.', 'Ethanol and conc. H₂SO₄: the cooler temperature gives the ether.'], ['Williamson: alkoxide attacks, halide leaves.', 'Nucleophile = RO⁻, leaving group = X⁻, one step.']],
        mist: ['Using a 3° halide in the Williamson synthesis.', 'Calling the Williamson synthesis SN1. The book-back answer is SN2.', 'Naming CH₃OC₂H₅ as ethoxymethane. The larger group is the parent: methoxyethane.'],
        board: 'Williamson synthesis with its SN2 mechanism and the right choice of reactants is a top 3- and 5-mark question; the book-back MCQ asks its mechanism (SN2). Naming ethers and metamers is a 2-mark favourite.',
        ask: ['1 mark: the Williamson synthesis is a/an ... reaction', '2 marks: give the metamers of 2-methoxypropane', '3 marks: Williamson synthesis with mechanism', '5 marks: preparation of ethers by dehydration and Williamson synthesis, with mechanisms and limitations']
      },
      {
        id: 'ethrx', icon: '✂️', name: 'Properties, reactions and uses of ethers (HI cleavage, Zeisel method, anisole)', sec: 'Physical and chemical properties of ethers; uses of ethers',
        idea: '<p><b>Physical properties</b>: ethers boil slightly higher than alkanes of similar mass and much lower than alcohols, because they cannot form hydrogen bonds with each other (no O–H). Their oxygen can accept H-bonds from water, so lower ethers dissolve to some extent (diethyl ether about as much as butan-1-ol). They dissolve a wide range of polar and non-polar substances, which makes them good solvents.</p><p><b>Chemical properties</b>: ethers are fairly unreactive (they do not react with sodium, so dry ether is used as a solvent for Grignard reagents). Their characteristic reactions:</p><ul><li><b>Cleavage by HI or HBr</b> (HI is more reactive): the oxygen is protonated, then X⁻ attacks. With a <b>methyl or 1° group, SN2</b>: the halide attacks the <b>less hindered</b> group, so CH₃OC₂H₅ gives CH₃I + C₂H₅OH. With a <b>3° group, SN1</b>: the stable carbocation forms, so (CH₃)₃COCH₃ gives (CH₃)₃CI + CH₃OH. With <b>excess HX</b> the alcohol formed is also converted to its halide. <b>Aryl alkyl ethers always give the phenol and the alkyl halide</b>: the aryl C–O bond is strong, and phenol is not converted to an aryl halide.</li><li><b>Zeisel method</b> (an analytical use of the HI reaction, beyond the textbook text): a compound containing methoxy groups is boiled with HI; the CH₃I formed is distilled into alcoholic AgNO₃, and the AgI precipitated is weighed. Each OCH₃ group gives one CH₃I and hence one AgI.</li><li><b>Autoxidation</b>: on standing in air and light, ethers slowly form <b>hydroperoxides and dialkyl peroxides</b>, which are explosive. Old ether must never be distilled to dryness.</li><li><b>Anisole</b>: –OCH₃ is activating and ortho/para directing. Br₂ in ethanoic acid, even without a catalyst, gives mainly <b>p-bromoanisole</b>; conc. HNO₃ + H₂SO₄ gives o- and p-nitroanisole; Friedel–Crafts alkylation and acylation (anhydrous AlCl₃) go to o and p.</li></ul><p><b>Uses</b>: diethyl ether as a surgical anaesthetic (historically), a solvent for oils, fats and Grignard reactions, a refrigerant and a starting fluid for diesel and petrol engines; anisole as a precursor of perfumes and insecticide pheromones, and as a pharmaceutical agent.</p>',
        fig: FIG_HI, cap: 'Where does the iodine go? SN2 attack on the smaller group for methyl and primary ethers, SN1 on the tertiary group, and always on the alkyl side of an aryl alkyl ether.',
        f: [
          ['HI vs HBr', 'HI is more reactive (I⁻ is the better nucleophile, HI the stronger acid)'],
          ['1° or methyl ether + HI', 'SN2: iodide on the less hindered (smaller) group'],
          ['3° alkyl ether + HI', 'SN1: iodide on the tertiary group'],
          ['Aryl alkyl ether + HI', 'phenol + alkyl iodide; never aryl iodide'],
          ['Excess HI', 'ROR′ + 2HI → RI + R′I + H₂O'],
          ['Zeisel method', 'number of OCH₃ groups = (mass of AgI ÷ 235) ÷ (mass of sample ÷ M)'],
          ['Autoxidation', 'peroxides form in air and light; explosive on concentration'],
          ['Anisole substitution', 'o/p directing: p-bromoanisole is the major product with Br₂ in ethanoic acid']
        ],
        rx: [
          ['CH₃OC₂H₅ + HI → CH₃I + C₂H₅OH', 'one mole of HI: SN2 on the methyl group'],
          ['CH₃OC₂H₅ + 2HI → CH₃I + C₂H₅I + H₂O', 'excess HI, heat'],
          ['(CH₃)₃COCH₃ + HI → (CH₃)₃CI + CH₃OH', 'SN1 through (CH₃)₃C⁺'],
          ['C₆H₅OCH₃ + HI → C₆H₅OH + CH₃I', 'anisole: phenol and iodomethane'],
          ['CH₃OCH₂CH₂CH₃ + 2HI → CH₃I + CH₃CH₂CH₂I + H₂O', 'excess HI: 1-methoxypropane (book-back)'],
          ['CH₃I + AgNO₃ → AgI + CH₃ONO₂', 'Zeisel method: CH₃I in alcoholic AgNO₃; AgI weighed'],
          ['C₆H₅OCH₃ + Br₂ → p-BrC₆H₄OCH₃ + HBr', 'Br₂ in ethanoic acid, no catalyst: p-bromoanisole (major)'],
          ['C₆H₅OCH₃ + HNO₃ → o- and p-O₂NC₆H₄OCH₃ + H₂O', 'conc. H₂SO₄: o- and p-nitroanisole'],
          ['C₆H₅OCH₃ + CH₃COCl → p-CH₃COC₆H₄OCH₃ + HCl', 'anhydrous AlCl₃: 4-methoxyacetophenone (major) with some ortho isomer']
        ],
        der: [
          {
            kind: 'Mechanism', h: 'Cleavage of methoxyethane by HI (SN2) and of tert-butyl methyl ether (SN1)',
            fig: FIG_HI,
            steps: [
              'Step 1, protonation: the ether oxygen takes up H⁺ from HI: CH₃–O–C₂H₅ + HI ⇌ CH₃–O⁺(H)–C₂H₅ + I⁻. The good leaving group is now a neutral alcohol molecule.',
              'Step 2 (SN2, methyl and 1° groups): I⁻ attacks the less hindered carbon, here the CH₃, from the back side; the C–O bond breaks at the same time: I⁻ + CH₃–O⁺(H)–C₂H₅ → CH₃I + C₂H₅OH.',
              'With excess HI, the ethanol is protonated in turn and attacked by I⁻: C₂H₅OH + HI → C₂H₅I + H₂O.',
              'For tert-butyl methyl ether (SN1): after protonation, the C–O bond to the tertiary carbon breaks first, giving the stable (CH₃)₃C⁺ and CH₃OH; then I⁻ combines with the carbocation: (CH₃)₃C⁺ + I⁻ → (CH₃)₃CI.',
              'Anisole: after protonation, I⁻ attacks the CH₃ (SN2); attack on the ring carbon is impossible because the sp² C–O bond is strong and back-side attack is blocked by the ring. Products: phenol + CH₃I.'
            ],
            res: 'Methyl/1°: halide on the smaller group (SN2). 3°: halide on the tertiary group (SN1). Aryl: phenol + alkyl halide.'
          }
        ],
        ex: [
          ['Predict the products and give the mechanism when 1-methoxypropane is heated with excess HI (book-back).', 'Protonation: CH₃–O⁺(H)–CH₂CH₂CH₃. I⁻ attacks the less hindered CH₃ (SN2): CH₃I + CH₃CH₂CH₂OH.<br>With excess HI the propan-1-ol is converted (protonation, SN2 by I⁻): CH₃CH₂CH₂I + H₂O.<br>Overall: CH₃OCH₂CH₂CH₃ + 2HI → <b>CH₃I + CH₃CH₂CH₂I + H₂O</b> (both steps SN2).'],
          ['1 mol of HI reacts with tert-butyl methyl ether. Give the products and the mechanism (textbook Evaluate Yourself).', 'The ether has a 3° group, so the reaction goes by SN1: protonation, then the C–O bond to the tertiary carbon breaks to give (CH₃)₃C⁺ and CH₃OH; I⁻ then combines with the carbocation.<br>Products: <b>(CH₃)₃C–I (2-iodo-2-methylpropane) and CH₃OH</b>.'],
          ['In a Zeisel determination, 0.304 g of vanillin (M = 152 g mol⁻¹) gave 0.470 g of AgI. How many methoxy groups does vanillin have? (AgI = 235 g mol⁻¹)', 'Moles of vanillin = 0.304 ÷ 152 = 0.00200 mol.<br>Moles of AgI = 0.470 ÷ 235 = 0.00200 mol = moles of CH₃I = moles of OCH₃.<br>Number of OCH₃ groups = 0.00200 ÷ 0.00200 = <b>1</b>.']
        ],
        rules: [['Small or tertiary.', 'The iodide forms on the smaller group (SN2) unless the other group is tertiary (SN1).'], ['Phenol stays phenol.', 'HI never converts a phenol into an aryl iodide.']],
        hooks: [['HI cuts, I⁻ picks the easy target.', 'Least hindered carbon for SN2; the most stable carbocation for SN1.'], ['Old ether can explode.', 'Peroxides from autoxidation: store in dark bottles, never distil to dryness.']],
        mist: ['Giving iodobenzene from anisole and HI.', 'Putting the iodide on the ethyl group of methoxyethane with one mole of HI.', 'Saying ethers H-bond with each other.'],
        board: 'Ether + HI is asked every year in some form: one-mark (which ether gives methanol with hot HI; C₃H₈O ether identification), 2- and 3-mark predictions with mechanisms (1-methoxypropane, tert-butyl methyl ether, anisole). Anisole substitution and uses of ethers give one-mark questions.',
        ask: ['1 mark: products of anisole with HI', '2 marks: why does anisole give phenol and not iodobenzene with HI?', '3 marks: products and mechanism of 1-methoxypropane with excess HI', '5 marks: chemical properties of ethers']
      }
    ],
    sheet: [
      {
        h: 'Preparing alcohols', head: ['Method', 'Reagent and conditions', 'Example and class'],
        rows: [
          ['From alkyl halides', 'aqueous NaOH, heat (1° SN2; 2° and 3° SN1)', 'C₂H₅Br → C₂H₅OH'],
          ['Hydration of alkenes', 'H₂O, conc. H₂SO₄; Markovnikov', 'propene → propan-2-ol (2°)'],
          ['Hydroboration–oxidation', '(i) B₂H₆ (ii) H₂O₂, NaOH; anti-Markovnikov', 'propene → propan-1-ol (1°)'],
          ['Grignard + HCHO', 'RMgX in dry ether, then H₃O⁺', 'CH₃MgBr → ethanol (1°)'],
          ['Grignard + RCHO', 'as above', 'CH₃CHO → propan-2-ol (2°)'],
          ['Grignard + ketone or ester', 'as above (ester: 2 mol RMgX)', 'propanone → 2-methylpropan-2-ol (3°)'],
          ['Reduction', 'LiAlH₄ (keeps C=C), NaBH₄, H₂/Ni', 'aldehyde → 1°, ketone → 2°'],
          ['Glycol', 'cold dilute alkaline KMnO₄ (Baeyer’s reagent)', 'ethene → ethane-1,2-diol'],
          ['Glycerol', 'saponification of fats with NaOH', 'triglyceride → glycerol + soap']
        ]
      },
      {
        h: 'Alcohols by class', head: ['Reagent or test', '1° alcohol', '2° alcohol', '3° alcohol'],
        rows: [
          ['Lucas reagent (conc. HCl + ZnCl₂)', 'no turbidity at room temperature', 'turbidity in 5 to 10 min', 'turbidity at once'],
          ['Victor Meyer test', 'blood red', 'blue', 'colourless'],
          ['Acidified dichromate', 'aldehyde, then acid', 'ketone', 'no reaction (stays orange)'],
          ['PCC', 'aldehyde', 'ketone', 'no reaction'],
          ['Cu at 573 K', 'aldehyde + H₂', 'ketone + H₂', 'alkene + H₂O'],
          ['Ease of dehydration', 'hardest (E2, 443 K)', 'intermediate', 'easiest (E1)'],
          ['Acid strength', 'highest', 'middle', 'lowest'],
          ['Boiling point (isomers)', 'highest', 'middle', 'lowest']
        ]
      },
      {
        h: 'Phenol: preparations and name reactions', head: ['Reaction', 'Reagents and conditions', 'Product'],
        rows: [
          ['Dow’s process', 'C₆H₅Cl, 6–8% NaOH, 633 K, 300 bar; then HCl', 'phenol'],
          ['Sulphonic acid route', 'C₆H₅SO₃H, molten NaOH, 623 K; then acid', 'phenol'],
          ['From aniline', 'NaNO₂ + HCl, 273–278 K; then warm water', 'phenol + N₂'],
          ['Cumene process', 'benzene + propene (H₃PO₄, 523 K); air; dilute acid', 'phenol + acetone'],
          ['Kolbe (Kolbe–Schmitt)', 'C₆H₅ONa + CO₂, 400 K, 4–7 bar; then H⁺', 'salicylic acid'],
          ['Reimer–Tiemann', 'CHCl₃ + NaOH; then H⁺', 'salicylaldehyde'],
          ['Bromination', 'bromine water / Br₂ in CS₂ at 278 K', '2,4,6-tribromophenol / o- and p-bromophenol'],
          ['Nitration', '20% HNO₃, room temp / conc. HNO₃ + H₂SO₄', 'o- and p-nitrophenol / picric acid'],
          ['Sulphonation', 'conc. H₂SO₄ at 280 K / 373 K', 'o- / p-phenolsulphonic acid'],
          ['Coupling', 'C₆H₅N₂Cl in alkali, cold', 'p-hydroxyazobenzene (red-orange)'],
          ['Phthalein', 'phthalic anhydride, conc. H₂SO₄, heat', 'phenolphthalein'],
          ['Schotten–Baumann', 'CH₃COCl or C₆H₅COCl in NaOH', 'phenyl acetate / phenyl benzoate'],
          ['Oxidation', 'air or K₂Cr₂O₇ + conc. H₂SO₄', '1,4-benzoquinone'],
          ['Zinc dust / NH₃ + ZnCl₂', 'heat', 'benzene / aniline']
        ]
      },
      {
        h: 'Ethers', head: ['Reaction', 'Rule', 'Example'],
        rows: [
          ['Dehydration of alcohol', 'conc. H₂SO₄, 413 K; simple ethers only', '2C₂H₅OH → C₂H₅OC₂H₅ + H₂O'],
          ['Williamson synthesis', 'RONa + R′X; SN2; R′X methyl or 1°', 'CH₃ONa + C₂H₅Br → CH₃OC₂H₅'],
          ['Diazomethane', 'CH₂N₂, HBF₄ catalyst', 'C₂H₅OH → C₂H₅OCH₃ + N₂'],
          ['HI, methyl or 1°', 'SN2: I on the smaller group', 'CH₃OC₂H₅ → CH₃I + C₂H₅OH'],
          ['HI, 3° group', 'SN1: I on the 3° group', '(CH₃)₃COCH₃ → (CH₃)₃CI + CH₃OH'],
          ['HI, aryl alkyl ether', 'phenol + alkyl iodide', 'C₆H₅OCH₃ → C₆H₅OH + CH₃I'],
          ['Anisole + Br₂', 'ethanoic acid, no catalyst', 'p-bromoanisole (major)'],
          ['Autoxidation', 'air and light', 'explosive peroxides']
        ]
      },
      {
        h: 'Tests to tell them apart', head: ['Test', 'Positive result', 'Shows'],
        rows: [
          ['Sodium metal', 'effervescence (H₂)', 'O–H group (alcohol, phenol; not ether)'],
          ['Neutral FeCl₃', 'violet colour', 'phenol'],
          ['Bromine water', 'white precipitate', 'phenol'],
          ['Aqueous NaOH', 'dissolves', 'phenol (not alcohol)'],
          ['NaHCO₃', 'effervescence', 'carboxylic acid or picric acid (not phenol)'],
          ['Benzene diazonium chloride', 'red-orange dye', 'phenol'],
          ['Liebermann’s test', 'green or blue, red on dilution, blue again with NaOH', 'phenol'],
          ['I₂ + NaOH (iodoform)', 'yellow precipitate', 'CH₃CH(OH)– group (ethanol, propan-2-ol)'],
          ['KHSO₄, heat', 'pungent acrolein smell', 'glycerol (and fats)']
        ]
      },
      {
        h: 'Numbers to remember', head: ['Quantity', 'Value'],
        rows: [
          ['C–O–H angle in methanol; C–O–C in methoxymethane', '108.9°; 111.7°'],
          ['Ka of phenol; of water', '1 × 10⁻¹⁰; 1.8 × 10⁻¹⁶'],
          ['pKa: methanol, ethanol, propan-2-ol, 2-methylpropan-2-ol', '15.5, 15.9, 16.5, 18.0'],
          ['pKa: phenol, p-, o-, m-nitrophenol, p-cresol', '10.0, 7.1, 7.2, 8.3, 10.2'],
          ['Dipole moment of diethyl ether', '1.18 D'],
          ['Ethanol with conc. H₂SO₄', '413 K: ether; 443 K: ethene'],
          ['Molar volume at STP (for H₂ and CH₄ problems)', '22.4 L mol⁻¹'],
          ['b.p.: ethanol, methoxymethane, glycerol', '78 °C, −24 °C, 290 °C']
        ]
      }
    ],
    labs: [
      {
        id: 'namesort', icon: '🏷️', title: 'Classify and name', desc: 'Sort each compound: primary, secondary or tertiary alcohol, phenol or ether. The explanation gives its IUPAC name, so check the name each time.', type: 'sort',
        cats: ['1° alcohol', '2° alcohol', '3° alcohol', 'Phenol', 'Ether'],
        items: [
          ['CH₃CH₂CH₂OH', 0, 'Propan-1-ol: the OH carbon carries one carbon.'],
          ['(CH₃)₂CHCH₂OH', 0, '2-Methylpropan-1-ol (isobutyl alcohol): the branch is away from the OH carbon, which carries one carbon.'],
          ['(CH₃)₃CCH₂OH', 0, '2,2-Dimethylpropan-1-ol (neopentyl alcohol): bulky, but the OH carbon has only one carbon attached.'],
          ['C₆H₅CH₂OH', 0, 'Phenylmethanol (benzyl alcohol): OH on the CH₂, not on the ring, so a 1° benzylic alcohol, not a phenol.'],
          ['CH₂=CHCH₂OH', 0, 'Prop-2-en-1-ol (allyl alcohol): a 1° allylic alcohol.'],
          ['CH₃CH(OH)CH₂CH₃', 1, 'Butan-2-ol (sec-butyl alcohol): the OH carbon carries two carbons.'],
          ['(CH₃)₂CHCH(OH)CH₃', 1, '3-Methylbutan-2-ol: number from the end nearer OH; the OH carbon carries two carbons.'],
          ['Cyclohexanol, C₆H₁₁OH', 1, 'Cyclohexanol: the OH carbon is bonded to two ring carbons, so it is secondary.'],
          ['C₆H₅CH(OH)CH₃', 1, '1-Phenylethan-1-ol: the OH carbon carries the ring and a CH₃.'],
          ['CH₂=CHCH(OH)CH₃', 1, 'But-3-en-2-ol: OH gets the lower number; a 2° allylic alcohol.'],
          ['(CH₃)₃COH', 2, '2-Methylpropan-2-ol (tert-butyl alcohol): three carbons on the OH carbon.'],
          ['(CH₃)₂C(OH)CH₂CH₃', 2, '2-Methylbutan-2-ol: OH and CH₃ on C2 of a four-carbon chain.'],
          ['CH₃CH₂C(CH₃)(OH)CH₂CH₃', 2, '3-Methylpentan-3-ol: the OH carbon carries three carbons.'],
          ['C₆H₅OH', 3, 'Phenol (carbolic acid): OH on a ring carbon.'],
          ['p-CH₃C₆H₄OH', 3, '4-Methylphenol (p-cresol): OH on the ring; the methyl does not change the class.'],
          ['m-C₆H₄(OH)₂', 3, 'Benzene-1,3-diol (resorcinol): a dihydric phenol.'],
          ['CH₃OCH₂CH₃', 4, 'Methoxyethane (ethyl methyl ether): the larger group is the parent.'],
          ['C₆H₅OCH₃', 4, 'Methoxybenzene (anisole): an aryl alkyl ether.'],
          ['CH₃OCH(CH₃)₂', 4, '2-Methoxypropane: a metamer of ethoxyethane and 1-methoxypropane.'],
          ['C₂H₅OC₂H₅', 4, 'Ethoxyethane (diethyl ether): a simple (symmetrical) ether.']
        ]
      },
      {
        id: 'rxsort', icon: '⚗️', title: 'Reagent to product', desc: 'Each card is a starting compound with its reagent. Decide what kind of main organic product forms. The explanation names the product.', type: 'sort',
        cats: ['Alcohol', 'Alkene', 'Ether', 'Carbonyl compound or acid', 'Alkyl or aryl halide'],
        items: [
          ['Propene + H₂O, conc. H₂SO₄', 0, 'Markovnikov hydration: propan-2-ol.'],
          ['Propene + B₂H₆, then H₂O₂/NaOH', 0, 'Anti-Markovnikov: propan-1-ol.'],
          ['HCHO + CH₃MgBr in dry ether, then H₃O⁺', 0, 'Methanal gives a 1° alcohol: ethanol.'],
          ['Propanone + LiAlH₄, then water', 0, 'A ketone is reduced to a 2° alcohol: propan-2-ol.'],
          ['Bromoethane + aqueous NaOH, heat', 0, 'Hydrolysis: ethanol.'],
          ['Ethanol + conc. H₂SO₄ at 443 K', 1, 'Dehydration: ethene.'],
          ['2-Methylpropan-2-ol over Cu at 573 K', 1, 'A 3° alcohol is dehydrated: 2-methylpropene.'],
          ['Ethylene glycol + HI', 1, '1,2-Diiodoethane forms and loses I₂: ethene.'],
          ['Ethanol + conc. H₂SO₄ at 413 K', 2, 'Intermolecular dehydration: ethoxyethane.'],
          ['Sodium phenoxide + CH₃I', 2, 'Williamson synthesis: anisole (methoxybenzene).'],
          ['Ethanol + CH₂N₂, HBF₄', 2, 'Methylation: methoxyethane.'],
          ['Propan-1-ol + PCC', 3, 'Mild oxidation stops at the aldehyde: propanal.'],
          ['Ethanol + excess acidified K₂Cr₂O₇, reflux', 3, 'Full oxidation: ethanoic acid.'],
          ['Ethylene glycol + HIO₄', 3, 'C–C cleavage: two molecules of methanal.'],
          ['Phenol + CHCl₃/NaOH, then H⁺', 3, 'Reimer–Tiemann: salicylaldehyde.'],
          ['Sodium phenoxide + CO₂ at 400 K, 4–7 bar, then H⁺', 3, 'Kolbe: salicylic acid.'],
          ['Ethanol + SOCl₂, pyridine', 4, 'Chloroethane, with SO₂ and HCl as gases.'],
          ['(CH₃)₃COH + conc. HCl, room temperature', 4, 'SN1: 2-chloro-2-methylpropane.'],
          ['Anisole + HI, heat', 4, 'Iodomethane (with phenol); the aryl C–O bond stays.'],
          ['Phenol + bromine water', 4, '2,4,6-Tribromophenol, a white precipitate (an aryl halide).']
        ]
      },
      {
        id: 'testsort', icon: '🔍', title: 'Which compound gave this result?', desc: 'Each card is an observation from a test. Decide which class of compound it points to.', type: 'sort',
        cats: ['1° alcohol', '2° alcohol', '3° alcohol', 'Phenol', 'Ether'],
        items: [
          ['No turbidity with Lucas reagent at room temperature', 0, 'Primary alcohols react with Lucas reagent only on heating.'],
          ['Blood-red colour at the end of the Victor Meyer test', 0, 'The 1° nitroalkane forms a nitrolic acid, red in KOH.'],
          ['Vapour over Cu at 573 K gives a product that forms a silver mirror', 0, 'Dehydrogenation of a 1° alcohol gives an aldehyde, which reduces Tollens’ reagent.'],
          ['PCC gives a compound that reduces Tollens’ reagent', 0, 'PCC stops at the aldehyde, so the alcohol was primary.'],
          ['Turbidity with Lucas reagent after about 5 to 10 minutes', 1, 'The 2° carbocation forms at a moderate rate.'],
          ['Blue colour at the end of the Victor Meyer test', 1, 'The 2° nitroalkane forms a pseudonitrole, which is blue.'],
          ['Vapour over Cu at 573 K gives a ketone and H₂', 1, 'Dehydrogenation of a 2° alcohol gives a ketone.'],
          ['Immediate turbidity with Lucas reagent', 2, 'The stable 3° carbocation forms at once.'],
          ['Solution stays colourless at the end of the Victor Meyer test', 2, 'A 3° nitroalkane has no α-H and does not react with HNO₂.'],
          ['Acidified dichromate stays orange', 2, 'No α-H on the carbon bearing OH, so no oxidation.'],
          ['Vapour over Cu at 573 K gives an alkene and water', 2, 'A 3° alcohol is dehydrated, not dehydrogenated.'],
          ['Violet colour with neutral FeCl₃', 3, 'The ferric chloride test for phenols.'],
          ['Dissolves in NaOH but gives no effervescence with NaHCO₃', 3, 'Acid stronger than water but weaker than carbonic acid: phenol.'],
          ['Decolourises bromine water with a white precipitate', 3, '2,4,6-Tribromophenol forms.'],
          ['Red-orange dye with benzene diazonium chloride in alkali', 3, 'Coupling gives p-hydroxyazobenzene.'],
          ['Deep green or blue with NaNO₂ and conc. H₂SO₄, red on dilution', 3, 'Liebermann’s nitroso test.'],
          ['No H₂ with sodium; split into two products by hot HI', 4, 'No O–H group; the C–O–C bond is cleaved by HI.'],
          ['Used dry as the solvent for preparing Grignard reagents', 4, 'Ethers have no acidic H and do not react with RMgX or sodium.'],
          ['Gives CH₃I with boiling HI, collected as AgI (Zeisel)', 4, 'A methyl ether: each OCH₃ gives one CH₃I.']
        ]
      },
      {
        id: 'acidorder', icon: '⚖️', title: 'Acid strength, strongest first', desc: 'Put these in order from the strongest acid to the weakest. Think about resonance, the position of nitro groups and the +I effect of alkyl groups.', type: 'order',
        items: ['2,4,6-Trinitrophenol (picric acid)', 'Ethanoic acid', '4-Nitrophenol', '3-Nitrophenol', 'Phenol', '4-Methylphenol (p-cresol)', 'Water', 'Ethanol', '2-Methylpropan-2-ol'],
        done: 'Correct. pKa values: picric acid about 0.4, ethanoic acid 4.76, 4-nitrophenol 7.1, 3-nitrophenol 8.3, phenol 10.0, p-cresol 10.2, water 15.7, ethanol 15.9, 2-methylpropan-2-ol 18.0.'
      },
      {
        id: 'bporder', icon: '🌡️', title: 'Boiling point, highest first', desc: 'Put these in order from the highest boiling point to the lowest. Count OH groups first, then think about chain length and branching.', type: 'order',
        items: ['Propane-1,2,3-triol (glycerol)', 'Ethane-1,2-diol (glycol)', 'Butan-1-ol', 'Propan-1-ol', '2-Methylpropan-2-ol', 'Ethanol', 'Ethoxyethane', 'Methoxymethane'],
        done: 'Correct. Boiling points: glycerol 290 °C, glycol 197 °C, butan-1-ol 118 °C, propan-1-ol 97 °C, 2-methylpropan-2-ol 82 °C, ethanol 78 °C, ethoxyethane 35 °C, methoxymethane −24 °C. More OH groups mean more hydrogen bonds; ethers have none of their own.'
      },
      {
        id: 'alccalc', icon: '🧮', title: 'Alcohol and ether calculator', desc: 'Fresh numbers every time: molar mass of an alcohol from H₂ or CH₄, the number of OH groups, the Zeisel methoxy count and the mass of tribromophenol. Gas volumes are at STP (22.4 L mol⁻¹).', type: 'calc',
        gens: [
          { name: 'Molar mass from H₂ with sodium', gen: function (R) {
            var a = R.pick([[32, 1], [46, 2], [60, 3], [74, 4], [88, 5]]), M = a[0], x = R.pick([0.01, 0.02, 0.04, 0.05, 0.1]), m = x * M, V = x / 2 * 22400;
            return { q: '<b>' + fm(m, 2) + ' g</b> of a saturated monohydric alcohol liberates <b>' + fm(V, 0) + ' mL</b> of hydrogen at STP with excess sodium. Find the molar mass of the alcohol.', ans: M, unit: 'g mol⁻¹', dp: 0, tol: 0.01,
              steps: '2ROH + 2Na → 2RONa + H₂, so moles of alcohol = 2 × moles of H₂.<br>Moles of H₂ = ' + fm(V, 0) + ' ÷ 22400 = ' + fm(x / 2, 4) + ' mol; moles of alcohol = ' + fm(x, 4) + ' mol.<br>Molar mass = ' + fm(m, 2) + ' ÷ ' + fm(x, 4) + ' = <b>' + M + ' g mol⁻¹</b>.<br>For CₙH₂ₙ₊₁OH, 14n + 18 = ' + M + ', so n = ' + a[1] + ': C' + (a[1] > 1 ? sb(a[1]) : '') + 'H' + sb(2 * a[1] + 1) + 'OH.' }; } },
          { name: 'Molar mass from CH₄ with CH₃MgI', gen: function (R) {
            var a = R.pick([[32, 1], [46, 2], [60, 3], [74, 4], [88, 5], [102, 6]]), M = a[0], x = R.pick([0.002, 0.004, 0.005, 0.01]), m = x * M, V = x * 22400;
            return { q: '<b>' + fm(m, 3) + ' g</b> of a saturated monohydric alcohol gives <b>' + fm(V, 1) + ' cm³</b> of methane at STP with excess CH₃MgI. Find the molar mass of the alcohol.', ans: M, unit: 'g mol⁻¹', dp: 0, tol: 0.01,
              steps: 'ROH + CH₃MgI → CH₄ + ROMgI: one mole of CH₄ per mole of alcohol.<br>Moles of CH₄ = ' + fm(V, 1) + ' ÷ 22400 = ' + fm(x, 4) + ' mol = moles of alcohol.<br>Molar mass = ' + fm(m, 3) + ' ÷ ' + fm(x, 4) + ' = <b>' + M + ' g mol⁻¹</b>.<br>14n + 18 = ' + M + ' gives n = ' + a[1] + '.' }; } },
          { name: 'Number of OH groups', gen: function (R) {
            var c = R.pick([['ethanol', 46, 1], ['ethane-1,2-diol', 62, 2], ['propane-1,2,3-triol', 92, 3], ['pentaerythritol, C(CH₂OH)₄,', 136, 4], ['sorbitol, C₆H₁₄O₆,', 182, 6]]), x = R.pick([0.01, 0.02, 0.05]), m = x * c[1], V = x * c[2] / 2 * 22400;
            return { q: '<b>' + fm(m, 2) + ' g</b> of ' + c[0] + ' (molar mass ' + c[1] + ' g mol⁻¹) reacts completely with sodium and gives <b>' + fm(V, 0) + ' mL</b> of H₂ at STP. How many OH groups does one molecule contain?', ans: c[2], unit: 'OH groups', dp: 0, tol: 0.001,
              steps: 'Moles of compound = ' + fm(m, 2) + ' ÷ ' + c[1] + ' = ' + fm(x, 3) + ' mol.<br>Moles of H₂ = ' + fm(V, 0) + ' ÷ 22400 = ' + fm(x * c[2] / 2, 4) + ' mol.<br>Each OH gives ½ H₂, so moles of OH = 2 × ' + fm(x * c[2] / 2, 4) + ' = ' + fm(x * c[2], 3) + ' mol.<br>OH groups per molecule = ' + fm(x * c[2], 3) + ' ÷ ' + fm(x, 3) + ' = <b>' + c[2] + '</b>.' }; } },
          { name: 'Zeisel method: methoxy groups', gen: function (R) {
            var c = R.pick([['anisole, C₇H₈O', 108, 1], ['guaiacol, C₇H₈O₂', 124, 1], ['vanillin, C₈H₈O₃', 152, 1], ['veratrole, C₈H₁₀O₂', 138, 2], ['1,3,5-trimethoxybenzene, C₉H₁₂O₃', 168, 3], ['3,4,5-trimethoxybenzaldehyde, C₁₀H₁₂O₄', 196, 3]]), x = R.pick([0.001, 0.0015, 0.002, 0.0025]), m = x * c[1], w = x * c[2] * 235;
            return { q: 'In a Zeisel determination, <b>' + fm(m, 4) + ' g</b> of ' + c[0] + ' (M = ' + c[1] + ' g mol⁻¹) is boiled with HI and the CH₃I is absorbed in alcoholic AgNO₃. The AgI formed weighs <b>' + fm(w, 4) + ' g</b> (AgI = 235 g mol⁻¹). How many methoxy groups are in one molecule?', ans: c[2], unit: 'OCH₃ groups', dp: 0, tol: 0.001,
              steps: 'Each OCH₃ gives one CH₃I and so one AgI.<br>Moles of compound = ' + fm(m, 4) + ' ÷ ' + c[1] + ' = ' + fm(x, 5) + ' mol.<br>Moles of AgI = ' + fm(w, 4) + ' ÷ 235 = ' + fm(x * c[2], 5) + ' mol.<br>Methoxy groups = ' + fm(x * c[2], 5) + ' ÷ ' + fm(x, 5) + ' = <b>' + c[2] + '</b>.' }; } },
          { name: 'Mass of 2,4,6-tribromophenol', gen: function (R) {
            var mp = R.pick([0.47, 0.94, 1.41, 1.88, 2.35, 4.7]), x = mp / 94, t = x * 331;
            return { q: '<b>' + fm(mp, 2) + ' g</b> of phenol is treated with excess bromine water. What mass of 2,4,6-tribromophenol is precipitated? (C₆H₅OH = 94, C₆H₂Br₃OH = 331 g mol⁻¹)', ans: t, unit: 'g', dp: 2,
              steps: 'C₆H₅OH + 3Br₂ → C₆H₂Br₃OH + 3HBr: one mole of phenol gives one mole of precipitate.<br>Moles of phenol = ' + fm(mp, 2) + ' ÷ 94 = ' + fm(x, 3) + ' mol.<br>Mass of tribromophenol = ' + fm(x, 3) + ' × 331 = <b>' + fm(t, 2) + ' g</b>.' }; } }
        ]
      },
      {
        id: 'balance', icon: '⚖️', title: 'Balance the equations of this unit', desc: 'Find the smallest whole-number coefficients. Formulas are written as molecular formulas where the structure does not matter for counting.', type: 'balance',
        eqs: [
          { s: [['C₂H₅OH', { C: 2, H: 6, O: 1 }], ['Na', { Na: 1 }]], p: [['C₂H₅ONa', { C: 2, H: 5, O: 1, Na: 1 }], ['H₂', { H: 2 }]], ans: [2, 2, 2, 1], note: 'Sodium ethoxide and hydrogen: the basis of the H₂ volume problems.' },
          { s: [['C₂H₅OH', { C: 2, H: 6, O: 1 }], ['O₂', { O: 2 }]], p: [['CO₂', { C: 1, O: 2 }], ['H₂O', { H: 2, O: 1 }]], ans: [1, 3, 2, 3], note: 'Combustion of ethanol (power alcohol).' },
          { s: [['CH₃OH', { C: 1, H: 4, O: 1 }], ['O₂', { O: 2 }]], p: [['CO₂', { C: 1, O: 2 }], ['H₂O', { H: 2, O: 1 }]], ans: [2, 3, 2, 4], note: 'Combustion of methanol.' },
          { s: [['C₃H₆', { C: 3, H: 6 }], ['B₂H₆', { B: 2, H: 6 }]], p: [['(C₃H₇)₃B', { C: 9, H: 21, B: 1 }]], ans: [6, 1, 2], note: 'Hydroboration of propene: tripropylborane.' },
          { s: [['C₂H₄', { C: 2, H: 4 }], ['KMnO₄', { K: 1, Mn: 1, O: 4 }], ['H₂O', { H: 2, O: 1 }]], p: [['C₂H₆O₂', { C: 2, H: 6, O: 2 }], ['MnO₂', { Mn: 1, O: 2 }], ['KOH', { K: 1, O: 1, H: 1 }]], ans: [3, 2, 4, 3, 2, 2], note: 'Baeyer’s reagent turns ethene into ethylene glycol.' },
          { s: [['C₃H₈O₃', { C: 3, H: 8, O: 3 }], ['HNO₃', { H: 1, N: 1, O: 3 }]], p: [['C₃H₅N₃O₉', { C: 3, H: 5, N: 3, O: 9 }], ['H₂O', { H: 2, O: 1 }]], ans: [1, 3, 1, 3], note: 'Glycerol to glyceryl trinitrate (conc. H₂SO₄).' },
          { s: [['C₆H₆O', { C: 6, H: 6, O: 1 }], ['Br₂', { Br: 2 }]], p: [['C₆H₃Br₃O', { C: 6, H: 3, Br: 3, O: 1 }], ['HBr', { H: 1, Br: 1 }]], ans: [1, 3, 1, 3], note: 'Phenol with bromine water.' },
          { s: [['C₃H₈O', { C: 3, H: 8, O: 1 }], ['HI', { H: 1, I: 1 }]], p: [['CH₃I', { C: 1, H: 3, I: 1 }], ['C₂H₅I', { C: 2, H: 5, I: 1 }], ['H₂O', { H: 2, O: 1 }]], ans: [1, 2, 1, 1, 1], note: 'Methoxyethane with excess HI.' },
          { s: [['C₂H₆O', { C: 2, H: 6, O: 1 }], ['K₂Cr₂O₇', { K: 2, Cr: 2, O: 7 }], ['H₂SO₄', { H: 2, S: 1, O: 4 }]], p: [['C₂H₄O', { C: 2, H: 4, O: 1 }], ['K₂SO₄', { K: 2, S: 1, O: 4 }], ['Cr₂(SO₄)₃', { Cr: 2, S: 3, O: 12 }], ['H₂O', { H: 2, O: 1 }]], ans: [3, 1, 4, 3, 1, 1, 7], note: 'Ethanol to ethanal with acidified dichromate: orange to green.' },
          { s: [['C₆H₅Cl', { C: 6, H: 5, Cl: 1 }], ['NaOH', { Na: 1, O: 1, H: 1 }]], p: [['C₆H₅ONa', { C: 6, H: 5, O: 1, Na: 1 }], ['NaCl', { Na: 1, Cl: 1 }], ['H₂O', { H: 2, O: 1 }]], ans: [1, 2, 1, 1, 1], note: 'Dow’s process (633 K, 300 bar).' }
        ]
      }
    ],
    quiz: [
      { t: 'MCQ', topic: 'classify', q: 'Which of the following is a tertiary alcohol?', o: ['(CH₃)₂CHCH₂OH', 'CH₃CH(OH)CH₂CH₃', '(CH₃)₂C(OH)CH₂CH₃', '(CH₃)₃CCH₂OH'], a: 2, why: 'In 2-methylbutan-2-ol the carbon bearing OH is bonded to three carbons. (CH₃)₃CCH₂OH looks bulky but its OH carbon carries only one carbon: it is primary.' },
      { t: 'MCQ', topic: 'classify', q: 'The IUPAC name of CH₂=CH–CH(OH)–CH₃ is', o: ['but-1-en-3-ol', 'but-3-en-2-ol', '2-hydroxybut-3-ene', 'but-3-en-1-ol'], a: 1, why: 'The OH group gets the lowest number (C2), ahead of the double bond, which then starts at C3: but-3-en-2-ol.' },
      { t: 'MCQ', topic: 'prep', q: 'Which of the following compounds, on reaction with CH₃MgBr followed by hydrolysis, gives a tertiary alcohol?', o: ['Benzaldehyde', 'Propanoic acid', 'Methyl propanoate', 'Acetaldehyde'], a: 2, why: 'An ester takes two moles of CH₃MgBr: methyl propanoate gives CH₃CH₂C(OH)(CH₃)₂, a 3° alcohol. Aldehydes give 2° alcohols; propanoic acid only destroys the reagent (CH₄ is given off).' },
      { t: 'MCQ', topic: 'prep', q: 'Hydroboration–oxidation of propene gives', o: ['propan-2-ol', 'propan-1-ol', 'propanal', 'propane-1,2-diol'], a: 1, why: 'B₂H₆ followed by H₂O₂/NaOH adds water in the anti-Markovnikov way: OH goes to the terminal carbon, giving propan-1-ol.' },
      { t: 'MCQ', topic: 'phys', q: 'Which of the following is used as an antifreeze in automobile radiators?', o: ['Phenol', 'Diethyl ether', 'Neopentyl alcohol', 'Ethane-1,2-diol'], a: 3, why: 'Ethylene glycol (ethane-1,2-diol) lowers the freezing point of the radiator water; it is the antifreeze named in the textbook.' },
      { t: 'MCQ', topic: 'acidity', q: 'Which of these alcohols is a stronger acid than water?', o: ['Methanol', 'Ethanol', 'Propan-2-ol', '2-Methylpropan-2-ol'], a: 0, why: 'Methanol (pKa 15.5) is slightly more acidic than water (15.7); every other alcohol is weaker, because alkyl groups release electrons.' },
      { t: 'MCQ', topic: 'subst', q: 'Thionyl chloride is preferred for converting an alcohol into an alkyl chloride because', o: ['it reacts only with tertiary alcohols', 'its by-products SO₂ and HCl are gases', 'it needs no heating or base at all', 'it gives alkyl iodides as well'], a: 1, why: 'ROH + SOCl₂ → RCl + SO₂ + HCl: both by-products escape as gases, leaving the alkyl chloride pure.' },
      { t: 'MCQ', topic: 'dehyd', q: '(CH₃)₃C–CH(OH)–CH₃ heated with conc. H₂SO₄ gives the major product', o: ['(CH₃)₃C–CH=CH₂', '(CH₃)₂C=C(CH₃)₂', 'CH₂=C(CH₃)–CH(CH₃)₂', '(CH₃)₃C–CH₂–CH₂OH'], a: 1, why: 'The 2° carbocation rearranges by a methyl shift to the 3° carbocation (CH₃)₂C⁺–CH(CH₃)₂; loss of H⁺ gives the tetrasubstituted alkene 2,3-dimethylbut-2-ene (Saytzeff).' },
      { t: 'MCQ', topic: 'oxid', q: 'Propan-1-ol is oxidised by pyridinium chlorochromate (PCC) to', o: ['propanal', 'propanoic acid', 'propanone', 'propene'], a: 0, why: 'PCC is a mild oxidising agent that stops a primary alcohol at the aldehyde stage.' },
      { t: 'MCQ', topic: 'tests', q: 'An alcohol X gives a blue colour in the Victor Meyer test. 3.7 g of X liberates 560 mL of H₂ at STP with sodium. X is', o: ['CH₃CH(OH)CH₂CH₃', 'CH₃CH(OH)CH₃', '(CH₃)₃C–OH', 'CH₃CH₂CH(OH)CH₂CH₃'], a: 0, why: 'Moles of alcohol = 2 × 0.560/22.4 = 0.05; M = 3.7/0.05 = 74, so C₄H₉OH. Blue means 2°: butan-2-ol.' },
      { t: 'MCQ', topic: 'tests', q: 'Phenol gives the following colour with neutral ferric chloride solution:', o: ['red', 'violet', 'dark green', 'no colour'], a: 1, why: 'Neutral FeCl₃ gives a violet (purple) colour with phenol; alcohols give no colour.' },
      { t: 'MCQ', topic: 'polyol', q: 'Heating ethane-1,2-diol with periodic acid gives', o: ['methanoic acid', 'glyoxal', 'methanal', 'carbon dioxide'], a: 2, why: 'HIO₄ cleaves the C–C bond between the two OH carbons: HOCH₂CH₂OH → 2HCHO.' },
      { t: 'MCQ', topic: 'phenprep', q: 'Isopropylbenzene, on air oxidation followed by treatment with dilute acid, gives', o: ['benzoic acid', 'acetophenone', 'benzophenone', 'phenol'], a: 3, why: 'The cumene process: cumene hydroperoxide splits in dilute acid into phenol and acetone.' },
      { t: 'MCQ', topic: 'phenacid', q: 'Which is the strongest acid?', o: ['2-nitrophenol', '4-chlorophenol', '4-nitrophenol', '3-nitrophenol'], a: 2, why: 'Para –NO₂ withdraws electrons by –R and –I and has no intramolecular H-bond (pKa 7.1). The ortho isomer is held back by its intramolecular H-bond (7.2); meta acts only by –I (8.3); –Cl is weaker.' },
      { t: 'MCQ', topic: 'phenrx', q: 'Which reagent reacts with phenol to give salicylaldehyde after acidification?', o: ['Dichloromethane', 'Trichloroethane', 'Trichloromethane', 'Carbon dioxide'], a: 2, why: 'Reimer–Tiemann reaction: CHCl₃ (trichloromethane) with NaOH introduces –CHO at the ortho position. CO₂ (Kolbe) gives salicylic acid.' },
      { t: 'MCQ', topic: 'phenrx', q: 'Phenol reacts with bromine water to give', o: ['2,4,6-tribromophenol', 'o-bromophenol', 'p-bromophenol', 'bromobenzene'], a: 0, why: 'In water the ring is so activated that all three ortho and para positions are brominated at once: a white precipitate of 2,4,6-tribromophenol.' },
      { t: 'MCQ', topic: 'phenrx', q: 'Sodium phenoxide heated with CO₂ at 400 K and 4–7 bar, followed by acidification, gives', o: ['benzoic acid', 'p-hydroxybenzoic acid', 'phenyl acetate', 'salicylic acid'], a: 3, why: 'Kolbe’s reaction: CO₂ substitutes at the ortho position; acid liberates salicylic acid (2-hydroxybenzoic acid).' },
      { t: 'MCQ', topic: 'phenrx', q: 'Phenol couples with benzene diazonium chloride in alkaline solution to give', o: ['aniline', 'chlorobenzene', 'benzene', 'p-hydroxyazobenzene'], a: 3, why: 'Coupling at the para position gives p-hydroxyazobenzene, a red-orange azo dye.' },
      { t: 'MCQ', topic: 'tests', q: 'Lucas reagent is', o: ['conc. HCl and anhydrous ZnCl₂', 'conc. HNO₃ and conc. H₂SO₄', 'I₂ and NaOH', 'acidified Na₂Cr₂O₇'], a: 0, why: 'A mixture of conc. HCl and anhydrous ZnCl₂; it converts alcohols to insoluble alkyl chlorides at a rate 3° > 2° > 1°.' },
      { t: 'MCQ', topic: 'ethprep', q: 'The Williamson synthesis of dimethyl ether is an example of', o: ['an SN1 reaction', 'an SN2 reaction', 'electrophilic addition', 'electrophilic substitution'], a: 1, why: 'The alkoxide attacks the carbon of the alkyl halide from the back while the halide leaves, in one step: bimolecular nucleophilic substitution.' },
      { t: 'MCQ', topic: 'ethprep', q: 'Ethanol heated with conc. H₂SO₄ at 413 K gives mainly', o: ['ethene', 'ethanal', 'ethoxyethane', 'ethanoic acid'], a: 2, why: 'At 413 K substitution wins: one ethanol attacks a protonated ethanol to give diethyl ether. At 443 K elimination gives ethene.' },
      { t: 'MCQ', topic: 'ethrx', q: 'Anisole on heating with HI gives', o: ['iodobenzene and methanol', 'phenol and iodomethane', 'iodobenzene and iodomethane', 'benzene and methanol'], a: 1, why: 'I⁻ attacks the methyl carbon (SN2); the aryl C–O bond is not broken, and phenol is not converted to iodobenzene.' },
      { t: 'MCQ', topic: 'ethrx', q: 'Compound A (C₃H₈O) reacts with two moles of HI to give two different iodides X and Y. Y, boiled with aqueous alkali, gives Z, which gives the iodoform test. A is', o: ['propan-2-ol', 'propan-1-ol', 'ethoxyethane', 'methoxyethane'], a: 3, why: 'CH₃OC₂H₅ + 2HI → CH₃I + C₂H₅I + H₂O. C₂H₅I hydrolyses to ethanol, which gives iodoform. (Ethoxyethane is C₄H₁₀O.)' },
      { t: 'AR', topic: 'phenacid', as: 'Phenol is more acidic than ethanol.', re: 'The phenoxide ion is stabilised by resonance.', a: 0, why: 'Both are true, and the resonance stabilisation of phenoxide (charge spread to o and p carbons) is exactly why phenol ionises more readily than ethanol.' },
      { t: 'AR', topic: 'phenrx', as: 'o-Nitrophenol is steam volatile, but p-nitrophenol is not.', re: 'p-Nitrophenol is a slightly stronger acid than o-nitrophenol.', a: 1, why: 'Both are true, but steam volatility is explained by the intramolecular H-bond of o-nitrophenol (no association), not by acid strength.' },
      { t: 'AR', topic: 'oxid', as: 'tert-Butyl alcohol is oxidised to a ketone by acidified sodium dichromate.', re: 'In tert-butyl alcohol the carbon bearing OH has no hydrogen atom.', a: 3, why: 'A is false: with no α-hydrogen, a 3° alcohol is not oxidised under normal conditions. R is true (and is the reason A is false).' },
      { t: 'AR', topic: 'ethprep', as: 'tert-Butyl methyl ether is prepared from sodium tert-butoxide and bromomethane.', re: 'SN2 reactions take place readily at a tertiary carbon.', a: 2, why: 'A is true: the halide must be the unhindered CH₃Br. R is false: SN2 at a tertiary carbon is blocked by crowding, which is why the tertiary group is put on the alkoxide.' },
      { t: 'AR', topic: 'phys', as: 'Ethanol has a much higher boiling point than its isomer methoxymethane.', re: 'Ethanol molecules are associated through intermolecular hydrogen bonds.', a: 0, why: 'Both true, and R explains A: methoxymethane has no O–H and cannot hydrogen bond to itself, so it boils at −24 °C against 78 °C.' },
      { t: 'SA', m: 2, topic: 'dehyd', q: 'State Saytzeff’s rule. Illustrate it with an example.', sol: '<p>Saytzeff’s rule: in an elimination (dehydration) reaction, when the double bond can form in more than one position, the preferred product is the more highly substituted (more stable) alkene.</p><p>Example: butan-2-ol with conc. H₂SO₄ gives but-2-ene, CH₃CH=CHCH₃ (major), rather than but-1-ene, CH₂=CHCH₂CH₃ (minor).</p>' },
      { t: 'SA', m: 2, topic: 'tests', q: 'What is Lucas reagent? How does it distinguish primary, secondary and tertiary alcohols?', sol: '<p>Lucas reagent is a mixture of conc. HCl and anhydrous ZnCl₂. It converts alcohols into alkyl chlorides, which are insoluble and appear as turbidity.</p><p>3° alcohol: turbidity immediately. 2° alcohol: turbidity in about 5 to 10 minutes. 1° alcohol: no turbidity at room temperature (only on heating).</p>' },
      { t: 'SA', m: 2, topic: 'phenrx', q: 'What is Kolbe’s reaction? Write the equation.', sol: '<p>When sodium phenoxide is heated with carbon dioxide at 400 K under 4–7 bar pressure, sodium salicylate is formed; acidification gives salicylic acid (2-hydroxybenzoic acid).</p><p>C₆H₅ONa + CO₂ → o-HOC₆H₄COONa; o-HOC₆H₄COONa + HCl → o-HOC₆H₄COOH + NaCl.</p>' },
      { t: 'SA', m: 2, topic: 'ethprep', q: 'What is metamerism? Write the structures and IUPAC names of the metamers of 2-methoxypropane.', sol: '<p>Metamerism is isomerism due to different alkyl groups attached on either side of the same polyvalent functional group (here –O–).</p><p>2-Methoxypropane, CH₃–O–CH(CH₃)₂ (C₄H₁₀O), has the metamers CH₃–O–CH₂CH₂CH₃ (1-methoxypropane) and CH₃CH₂–O–CH₂CH₃ (ethoxyethane).</p>' },
      { t: 'SA', m: 2, topic: 'phys', q: 'Why is the boiling point of ethanol higher than that of methoxymethane, though both have the formula C₂H₆O?', sol: '<p>Ethanol has an O–H group, so its molecules are associated through intermolecular hydrogen bonds; extra energy is needed to separate them (b.p. 78 °C).</p><p>Methoxymethane has no hydrogen on oxygen and cannot hydrogen bond to itself; only weak dipole–dipole and van der Waals forces act, so it boils at −24 °C.</p>' },
      { t: 'SA', m: 2, topic: 'subst', q: 'Can a nucleophile such as CH₃O⁻ or NH₃ replace the OH group of an alcohol directly? Explain.', sol: '<p>No. OH⁻ is a strong base and a very poor leaving group, so it is not displaced directly. CH₃O⁻, being strongly basic, only removes the proton of the O–H group.</p><p>For OH to leave it must be protonated by a strong acid, but in acid NH₃ becomes NH₄⁺, which is not a nucleophile. Hence reagents like HX, PCl₅ or SOCl₂ are used.</p>' },
      { t: 'SA', m: 3, topic: 'acidity', q: '0.44 g of a monohydric alcohol liberates 112 cm³ of methane at STP with CH₃MgI. Its oxidation with PCC gives a compound that forms a silver mirror with Tollens’ reagent. Identify the alcohol.', sol: '<p>ROH + CH₃MgI → CH₄ + ROMgI: one mole of alcohol gives one mole of CH₄.</p><p>Moles of CH₄ = 112 ÷ 22400 = 0.005 mol. Molar mass = 0.44 ÷ 0.005 = 88 g mol⁻¹.</p><p>For CₙH₂ₙ₊₁OH: 14n + 18 = 88, n = 5, so C₅H₁₁OH.</p><p>PCC gives an aldehyde (silver mirror), so the alcohol is primary: for example pentan-1-ol, CH₃CH₂CH₂CH₂CH₂OH.</p>' },
      { t: 'SA', m: 3, topic: 'tests', q: 'Describe the Victor Meyer test for distinguishing primary, secondary and tertiary alcohols.', sol: '<ol><li>The alcohol is converted to the alkyl iodide with red P and I₂.</li><li>The iodide is treated with AgNO₂ to give the nitroalkane.</li><li>The nitroalkane is treated with nitrous acid (NaNO₂ + HCl) and the solution is made alkaline with KOH.</li></ol><p>1°: RCH₂NO₂ forms a nitrolic acid, RC(=NOH)NO₂: <b>blood-red</b> colour in KOH.</p><p>2°: R₂CHNO₂ forms a pseudonitrole, R₂C(NO)NO₂: <b>blue</b> colour.</p><p>3°: R₃CNO₂ has no α-hydrogen and does not react: <b>colourless</b>.</p>' },
      { t: 'SA', m: 3, topic: 'phenprep', q: 'How is phenol manufactured from cumene? Write the equations. What is the by-product?', sol: '<p>(i) Benzene and propene are heated at 523 K with H₃PO₄ in a closed vessel: C₆H₆ + CH₂=CHCH₃ → C₆H₅CH(CH₃)₂ (cumene).</p><p>(ii) Air oxidation: C₆H₅CH(CH₃)₂ + O₂ → C₆H₅C(CH₃)₂OOH (cumene hydroperoxide).</p><p>(iii) Treatment with dilute acid: C₆H₅C(CH₃)₂OOH → C₆H₅OH + CH₃COCH₃.</p><p>The by-product is acetone (propanone), which is itself valuable.</p>' },
      { t: 'SA', m: 3, topic: 'phenacid', q: 'Explain why phenol is more acidic than ethanol. How do a nitro group and a methyl group at the para position affect the acidity of phenol?', sol: '<p>Phenol loses H⁺ to give the phenoxide ion, in which the negative charge is delocalised over the oxygen and the ortho and para carbons (five resonance structures, no charge separation). This strongly stabilises the ion, so phenol ionises readily (Ka 1 × 10⁻¹⁰). In ethoxide the charge stays on one oxygen and is intensified by the +I effect of C₂H₅, so ethanol is a much weaker acid.</p><p>p-NO₂ withdraws electrons by –R and –I, spreading the charge further: p-nitrophenol (pKa 7.1) is more acidic than phenol.</p><p>p-CH₃ releases electrons (+I, hyperconjugation), destabilising the phenoxide: p-cresol (pKa 10.2) is less acidic than phenol.</p>' },
      { t: 'SA', m: 3, topic: 'ethrx', q: 'Predict the products, with the mechanism, when (i) methoxyethane is heated with one mole of HI (ii) anisole is heated with HI.', sol: '<p>(i) Protonation: CH₃–O–C₂H₅ + HI ⇌ CH₃–O⁺(H)–C₂H₅ + I⁻. I⁻ attacks the less hindered CH₃ group by SN2, breaking the CH₃–O bond: products CH₃I + C₂H₅OH.</p><p>(ii) Anisole is protonated in the same way; I⁻ attacks the methyl carbon (SN2). The aryl C–O bond is strong (partial double-bond character) and cannot be attacked, so the products are phenol and iodomethane: C₆H₅OCH₃ + HI → C₆H₅OH + CH₃I.</p>' },
      { t: 'SA', m: 3, topic: 'polyol', q: 'What happens when glycerol is treated with (i) conc. HNO₃ in the presence of conc. H₂SO₄ (ii) KHSO₄ on heating (iii) periodic acid?', sol: '<p>(i) Nitration gives glyceryl trinitrate (nitroglycerine, TNG): C₃H₅(OH)₃ + 3HNO₃ → C₃H₅(ONO₂)₃ + 3H₂O.</p><p>(ii) Dehydration gives acrolein, with a pungent smell: C₃H₅(OH)₃ → CH₂=CHCHO + 2H₂O.</p><p>(iii) C–C cleavage between OH carbons gives methanal and methanoic acid: C₃H₈O₃ + 2HIO₄ → 2HCHO + HCOOH + 2HIO₃ + H₂O.</p>' },
      { t: 'SA', m: 5, topic: 'dehyd', q: '(a) Explain the mechanism of acid-catalysed dehydration of 2-methylpropan-2-ol. (b) Explain, with mechanism, why 3,3-dimethylbutan-2-ol gives 2,3-dimethylbut-2-ene as the major product with conc. H₂SO₄.', sol: '<p><b>(a) E1 mechanism.</b></p><ol><li>Protonation (fast): (CH₃)₃C–OH + H⁺ ⇌ (CH₃)₃C–O⁺H₂.</li><li>Loss of water (slow): (CH₃)₃C–O⁺H₂ → (CH₃)₃C⁺ + H₂O; a stable 3° carbocation forms.</li><li>Loss of a β-proton (fast): (CH₃)₃C⁺ → (CH₃)₂C=CH₂ + H⁺. The acid is regenerated.</li></ol><p><b>(b) Rearrangement.</b></p><ol><li>Protonation and loss of water give the 2° carbocation (CH₃)₃C–C⁺H–CH₃.</li><li>A methyl group on the neighbouring carbon shifts with its bonding pair (1,2-methyl shift), giving the more stable 3° carbocation (CH₃)₂C⁺–CH(CH₃)₂.</li><li>Loss of H⁺ from the adjacent CH gives (CH₃)₂C=C(CH₃)₂, 2,3-dimethylbut-2-ene (tetramethylethylene). It is the major product by Saytzeff’s rule, being the most substituted alkene; 2,3-dimethylbut-1-ene forms in smaller amount.</li></ol>' },
      { t: 'SA', m: 5, topic: 'phenrx', q: '(a) Explain the Reimer–Tiemann reaction with its mechanism. (b) Write equations for the phthalein reaction and the coupling reaction of phenol.', sol: '<p><b>(a)</b> Phenol warmed with CHCl₃ and aqueous NaOH, followed by acidification, gives salicylaldehyde.</p><ol><li>CHCl₃ + OH⁻ → :CCl₃⁻ + H₂O; :CCl₃⁻ → :CCl₂ + Cl⁻ (dichlorocarbene, the electrophile).</li><li>C₆H₅OH + NaOH → C₆H₅O⁻Na⁺; the ortho carbon of phenoxide is electron-rich.</li><li>The ortho carbon attacks :CCl₂; a proton shift restores the ring, giving o-(dichloromethyl)phenoxide, a substituted benzal chloride.</li><li>OH⁻ hydrolyses –CHCl₂ to –CH(OH)₂, which loses water to give –CHO.</li><li>Acidification gives salicylaldehyde, o-HOC₆H₄CHO.</li></ol><p><b>(b)</b> Phthalein reaction: phthalic anhydride + 2C₆H₅OH (conc. H₂SO₄, heat) → phenolphthalein + H₂O; C₈H₄O₃ + 2C₆H₆O → C₂₀H₁₄O₄ + H₂O.</p><p>Coupling: C₆H₅N₂⁺Cl⁻ + C₆H₅OH (NaOH, 273–278 K) → p-HOC₆H₄–N=N–C₆H₅ (p-hydroxyazobenzene, red-orange dye) + HCl.</p>' },
      { t: 'SA', m: 5, topic: 'ethprep', q: '(a) Explain the Williamson ether synthesis with its mechanism. (b) Which pair of reactants would you choose to prepare tert-butyl methyl ether, and why? (c) Give one limitation of preparing ethers by dehydration of alcohols.', sol: '<p><b>(a)</b> When an alkyl halide is heated with an alcoholic solution of a sodium alkoxide, an ether is formed: CH₃ONa + C₂H₅Br → CH₃OC₂H₅ + NaBr.</p><p>Mechanism (SN2, one step): the alkoxide oxygen attacks the carbon bonded to Br from the back side; in the transition state [CH₃O···CH₂(CH₃)···Br]⁻ the O–C bond is forming as the C–Br bond breaks; Br⁻ leaves and the ether forms.</p><p><b>(b)</b> Sodium tert-butoxide and bromomethane: (CH₃)₃CONa + CH₃Br → (CH₃)₃COCH₃ + NaBr. SN2 occurs easily at the unhindered methyl carbon. The other pair, (CH₃)₃CBr + CH₃ONa, gives 2-methylpropene by elimination, because SN2 at a tertiary carbon is blocked and the alkoxide acts as a base.</p><p><b>(c)</b> Dehydration (conc. H₂SO₄, 413 K) suits only simple ethers from primary alcohols: two different alcohols give a mixture of three ethers that is difficult to separate, and 2° or 3° alcohols give alkenes.</p>' },
      { t: 'SA', m: 5, topic: 'prep', q: 'How are alcohols prepared by (a) acid-catalysed hydration of alkenes (b) hydroboration–oxidation (c) Grignard reagents? Show how the Grignard method gives primary, secondary and tertiary alcohols.', sol: '<p><b>(a)</b> Water adds to an alkene in the presence of conc. H₂SO₄ by Markovnikov’s rule: CH₃CH=CH₂ + H₂O → CH₃CH(OH)CH₃ (propan-2-ol), through the 2° carbocation.</p><p><b>(b)</b> Diborane adds to the alkene and the trialkylborane is oxidised by H₂O₂ in NaOH; the product is anti-Markovnikov: 6CH₃CH=CH₂ + B₂H₆ → 2(CH₃CH₂CH₂)₃B; (CH₃CH₂CH₂)₃B + 3H₂O₂ → 3CH₃CH₂CH₂OH + B(OH)₃.</p><p><b>(c)</b> A Grignard reagent adds to a carbonyl compound in dry ether, and the magnesium alkoxide is hydrolysed with dilute acid:</p><ul><li>Methanal → 1°: HCHO + CH₃MgBr → CH₃CH₂OMgBr → CH₃CH₂OH.</li><li>Other aldehydes → 2°: CH₃CHO + CH₃MgBr → (CH₃)₂CHOMgBr → (CH₃)₂CHOH.</li><li>Ketones → 3°: CH₃COCH₃ + CH₃MgBr → (CH₃)₃COMgBr → (CH₃)₃COH.</li></ul><p>Hydrolysis: R–OMgBr + H₂O → R–OH + Mg(OH)Br.</p>' }
    ],
    cards: [
      ['Classes of alcohol', '1°, 2°, 3° by the number of carbons on the carbon bearing OH; allylic, benzylic (sp³); vinylic and phenols (sp²).'],
      ['C–O–H angle in methanol', '108.9° (lone pair repulsion); C–O–C in methoxymethane 111.7°.'],
      ['Hydration vs hydroboration of propene', 'H₂O/H⁺: propan-2-ol (Markovnikov). B₂H₆ then H₂O₂/OH⁻: propan-1-ol (anti-Markovnikov).'],
      ['Grignard products', 'HCHO → 1°; RCHO → 2°; ketone or ester → 3° (then H₃O⁺).'],
      ['LiAlH₄', 'reduces C=O, COOH, COOR; leaves C=C: makes unsaturated alcohols.'],
      ['Acid order of alcohols', 'CH₃OH > 1° > 2° > 3°; only methanol beats water.'],
      ['SOCl₂ advantage', 'by-products SO₂ and HCl are gases: pure alkyl chloride.'],
      ['Ease of dehydration', '3° > 2° > 1°; 3° by E1 (carbocation), 1° by E2 (textbook).'],
      ['Saytzeff’s rule', 'the more substituted alkene is the major elimination product.'],
      ['Ethanol + conc. H₂SO₄', '443 K: ethene. 413 K: ethoxyethane.'],
      ['Cu at 573 K', '1° → aldehyde, 2° → ketone, 3° → alkene.'],
      ['Lucas test', 'conc. HCl + ZnCl₂: 3° at once, 2° in 5–10 min, 1° none at room temperature.'],
      ['Victor Meyer colours', '1° blood red (nitrolic acid), 2° blue (pseudonitrole), 3° colourless.'],
      ['Glycol + HIO₄', '2HCHO. Glycerol + 2HIO₄: 2HCHO + HCOOH.'],
      ['Glycerol + KHSO₄', 'acrolein, CH₂=CHCHO (pungent).'],
      ['Dow’s process', 'C₆H₅Cl + 6–8% NaOH, 633 K, 300 bar → sodium phenoxide → phenol.'],
      ['Cumene process', 'benzene + propene → cumene → hydroperoxide → phenol + acetone.'],
      ['Ka of phenol', '1 × 10⁻¹⁰; reacts with NaOH, not with NaHCO₃.'],
      ['Why phenol is acidic', 'phenoxide ion is resonance-stabilised: charge on O, o and p carbons.'],
      ['Kolbe’s reaction', 'C₆H₅ONa + CO₂ (400 K, 4–7 bar), then H⁺ → salicylic acid.'],
      ['Reimer–Tiemann', 'phenol + CHCl₃ + NaOH, then H⁺ → salicylaldehyde (via :CCl₂).'],
      ['Phenol + bromine water', 'white precipitate of 2,4,6-tribromophenol.'],
      ['Tests for phenol', 'violet with neutral FeCl₃; orange dye with C₆H₅N₂Cl; Liebermann: green-blue, red, blue.'],
      ['Williamson synthesis', 'RONa + R′X (methyl or 1°) → ROR′; SN2.'],
      ['Ether + HI', 'SN2: I on the smaller group; SN1: I on the 3° group; anisole → phenol + CH₃I.'],
      ['Zeisel method', 'OCH₃ + HI → CH₃I → AgI (weighed): counts methoxy groups.']
    ],
    exam: {
      intro: 'Hydroxy Compounds and Ethers is one of the highest-scoring organic units in Volume 2. Questions come from three places: name reactions and tests (one-mark and 2-mark), “what happens when” and conversion questions (2- and 3-mark), and mechanisms (dehydration, Williamson, Reimer–Tiemann, ether cleavage) in 3- and 5-mark answers. The book-back MCQs and Evaluate Yourself questions are a reliable guide to the style.',
      steps: [
        'For every reaction, learn three things together: reagent, condition (temperature, pressure, catalyst) and product with its name. Most marks are lost on a missing condition.',
        'Write mechanisms as numbered steps: name the step (protonation, loss of water, attack of nucleophile), describe each curly arrow in words, name the intermediate (oxonium ion, carbocation, dichlorocarbene) and state which step is slow.',
        'For “predict the product” questions, first classify the alcohol or ether (1°, 2°, 3°, aryl), then apply the rule: Markovnikov or not, Saytzeff, SN1 or SN2 for HI.',
        'For identification numericals, write the equation, convert gas volume to moles at 22.4 L mol⁻¹, apply the mole ratio, then use 14n + 18 for a saturated monohydric alcohol.',
        'For order questions (acidity, boiling point, reactivity), give the order and one line of reason for each comparison.',
        'Draw phenol products (salicylic acid, salicylaldehyde, tribromophenol, picric acid) and the phenoxide resonance structures from memory at least twice before the exam.'
      ],
      present: [
        'Write the full balanced equation with conditions over the arrow; give the IUPAC name and the common name of the product.',
        'In distinguishing tests, present a small table: test, observation with compound A, observation with compound B.',
        'For resonance, draw all five phenoxide structures with charges and double-headed arrows between them.',
        'Box the final answer in numericals and name the compound, not just its formula.'
      ],
      traps: [
        'Giving propan-1-ol for acid-catalysed hydration of propene, or propan-2-ol for hydroboration.',
        'Reversing the Victor Meyer colours (1° is blood red, 2° is blue).',
        'Writing iodobenzene from anisole and HI, or putting the iodide on the larger group of a primary ether.',
        'Using a tertiary halide in the Williamson synthesis.',
        'Forgetting acidification in Kolbe and Reimer–Tiemann reactions, or using CCl₄ or CH₂Cl₂ in place of CHCl₃.',
        'Missing the methyl shift in 3,3-dimethylbutan-2-ol, and writing glycerol + HIO₄ → 3HCHO.'
      ],
      plan: [
        ['Day 1', 'Classification, naming, structure and preparations of alcohols; the naming lab and the reagent-to-product lab.'],
        ['Day 2', 'Acidity, substitution, dehydration (mechanisms and Saytzeff), oxidation; the calculator lab and the boiling point order lab.'],
        ['Day 3', 'Lucas and Victor Meyer tests, glycol and glycerol; phenol preparations, acidity with resonance and its reactions; the test lab, acidity order and balancing lab.'],
        ['Day 4', 'Ethers: Williamson synthesis, HI cleavage, anisole, uses; then every practice question on paper, the 5-mark mechanisms twice, and the memory cards.']
      ]
    }
  };
})();
