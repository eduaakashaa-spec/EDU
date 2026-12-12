/* Chemistry Studio (TN Class 12), Unit 12: Carbonyl Compounds and Carboxylic Acids (Volume 2). Data for tnchemistry12_core.js. */
(function () {
  'use strict';
  var SUP = { '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹', '-': '⁻' };
  function fm(x, d) { var p = Math.pow(10, d == null ? 2 : d), v = Math.round(x * p) / p; if (v === 0) v = 0; return String(v).replace('-', '−'); }
  function sup(n) { return String(n).split('').map(function (c) { return SUP[c] || c; }).join(''); }
  function sci(x, d) { if (x === 0) return '0'; var e = Math.floor(Math.log(Math.abs(x)) / Math.LN10), m = x / Math.pow(10, e); if (Math.abs(+m.toFixed(d == null ? 2 : d)) >= 10) { m /= 10; e += 1; } return e === 0 ? fm(m, d == null ? 2 : d) : fm(m, d == null ? 2 : d) + ' × 10' + sup(e); }
  function texsci(x, d) { if (x === 0) return '0'; var e = Math.floor(Math.log(Math.abs(x)) / Math.LN10), m = x / Math.pow(10, e); if (Math.abs(+m.toFixed(d == null ? 2 : d)) >= 10) { m /= 10; e += 1; } return e === 0 ? fm(m, d == null ? 2 : d).replace('−', '-') : fm(m, d == null ? 2 : d).replace('−', '-') + '\\times10^{' + e + '}'; }

  /* drawing helpers (brand palette) */
  var INK = '#071A44', NAVY = '#0E3A8A', OR = '#FF6B0A', MUT = '#5A6278', GRN = '#1F8B5C', RED = '#C23A3A', HAIR = '#E8DFC8';
  var F = 'font-family="Plus Jakarta Sans, sans-serif"';
  function frame(w, h) { return '<svg viewBox="0 0 ' + w + ' ' + h + '" xmlns="http://www.w3.org/2000/svg" ' + F + ' font-size="12"><rect x="1" y="1" width="' + (w - 2) + '" height="' + (h - 2) + '" rx="12" fill="#FFFDF7" stroke="' + HAIR + '"/>'; }
  function ln(x1, y1, x2, y2, c, w, dash) { return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + (c || INK) + '" stroke-width="' + (w || 2) + '"' + (dash ? ' stroke-dasharray="' + dash + '"' : '') + ' stroke-linecap="round"/>'; }
  function tx(x, y, s, o) { o = o || {}; return '<text x="' + x + '" y="' + y + '"' + (o.mid ? ' text-anchor="middle"' : '') + (o.end ? ' text-anchor="end"' : '') + (o.b ? ' font-weight="700"' : '') + ' fill="' + (o.c || INK) + '"' + (o.fs ? ' font-size="' + o.fs + '"' : '') + '>' + s + '</text>'; }
  function at(x, y, s, c, fs) { return tx(x, y + 5, s, { mid: 1, b: 1, c: c || INK, fs: fs || 14 }); }   /* an atom label centred on (x, y) */
  function bond(x1, y1, x2, y2, n, s1, s2, c) {   /* n = 1, 2 or 3 lines between two atom centres, trimmed s1 and s2 px at the ends */
    var dx = x2 - x1, dy = y2 - y1, L = Math.sqrt(dx * dx + dy * dy), ux = dx / L, uy = dy / L, a = s1 == null ? 11 : s1, b = s2 == null ? 11 : s2;
    var ax = x1 + ux * a, ay = y1 + uy * a, bx = x2 - ux * b, by = y2 - uy * b, px = -uy, py = ux, out = '', offs = n === 2 ? [-2.6, 2.6] : n === 3 ? [-4, 0, 4] : [0];
    offs.forEach(function (o) { out += ln((ax + px * o).toFixed(1), (ay + py * o).toFixed(1), (bx + px * o).toFixed(1), (by + py * o).toFixed(1), c || INK, 1.8); });
    return out;
  }
  function head(x2, y2, ang, c) { var h = 8, p1 = (x2 - h * Math.cos(ang - 0.45)).toFixed(1) + ',' + (y2 - h * Math.sin(ang - 0.45)).toFixed(1), p2 = (x2 - h * Math.cos(ang + 0.45)).toFixed(1) + ',' + (y2 - h * Math.sin(ang + 0.45)).toFixed(1); return '<polygon points="' + x2 + ',' + y2 + ' ' + p1 + ' ' + p2 + '" fill="' + c + '"/>'; }
  function arr(x1, y1, x2, y2, c, w) { return ln(x1, y1, x2, y2, c || INK, w || 2) + head(x2, y2, Math.atan2(y2 - y1, x2 - x1), c || INK); }
  function curly(x1, y1, cx, cy, x2, y2, c) { c = c || OR; return '<path d="M' + x1 + ' ' + y1 + ' Q' + cx + ' ' + cy + ' ' + x2 + ' ' + y2 + '" fill="none" stroke="' + c + '" stroke-width="1.8"/>' + head(x2, y2, Math.atan2(y2 - cy, x2 - cx), c); }
  function lp(x, y, vert) { return vert ? '<circle cx="' + x + '" cy="' + (y - 3) + '" r="1.7" fill="' + INK + '"/><circle cx="' + x + '" cy="' + (y + 3) + '" r="1.7" fill="' + INK + '"/>' : '<circle cx="' + (x - 3) + '" cy="' + y + '" r="1.7" fill="' + INK + '"/><circle cx="' + (x + 3) + '" cy="' + y + '" r="1.7" fill="' + INK + '"/>'; }
  function box(x, y, w, h, fill, stroke) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="10" fill="' + (fill || '#FFFFFF') + '" stroke="' + (stroke || HAIR) + '" stroke-width="1.4"/>'; }

  /* 1. the carbonyl group: sigma framework, pi bond, polarity and resonance */
  var FIG_CO = (function () {
    var s = frame(560, 270);
    s += tx(150, 26, 'The C=O group', { mid: 1, b: 1, c: NAVY, fs: 13 }) + tx(425, 26, 'Polarity and resonance', { mid: 1, b: 1, c: NAVY, fs: 13 });
    s += '<ellipse cx="190" cy="118" rx="32" ry="11" fill="#FF6B0A" fill-opacity="0.22" stroke="' + OR + '" stroke-width="1.2"/>';
    s += '<ellipse cx="190" cy="162" rx="32" ry="11" fill="#FF6B0A" fill-opacity="0.22" stroke="' + OR + '" stroke-width="1.2"/>';
    s += bond(140, 140, 240, 140, 2) + bond(140, 140, 88, 110, 1) + bond(140, 140, 88, 170, 1);
    s += at(140, 140, 'C') + at(240, 140, 'O', RED) + at(84, 108, 'R') + at(84, 172, 'R′');
    s += lp(253, 124) + lp(253, 156);
    s += tx(190, 98, 'π bond: side-on 2p overlap', { mid: 1, c: OR, fs: 11 });
    s += tx(140, 176, 'δ+', { mid: 1, b: 1, c: NAVY }) + tx(240, 180, 'δ−', { mid: 1, b: 1, c: RED });
    s += tx(112, 145, '120°', { mid: 1, c: MUT, fs: 11 });
    s += tx(190, 200, 'σ bond (sp²–sp²) + π bond = C=O', { mid: 1, c: INK, fs: 11 });
    s += tx(150, 226, 'sp² carbon, trigonal planar, angles about 120°', { mid: 1, c: MUT, fs: 11 });
    s += tx(150, 246, 'R, R′ = alkyl, aryl or H; oxygen has two lone pairs', { mid: 1, c: MUT, fs: 11 });
    s += ln(290, 42, 290, 252, HAIR, 1.4);
    s += bond(340, 100, 390, 100, 2) + bond(340, 100, 314, 82, 1) + bond(340, 100, 314, 118, 1);
    s += at(340, 100, 'C') + at(390, 100, 'O', RED) + at(310, 80, 'R', INK, 12) + at(310, 120, 'R′', INK, 12);
    s += tx(415, 105, '↔', { mid: 1, b: 1, c: MUT, fs: 16 });
    s += bond(470, 100, 520, 100, 1) + bond(470, 100, 444, 82, 1) + bond(470, 100, 444, 118, 1);
    s += at(470, 100, 'C') + at(520, 100, 'O', RED) + at(440, 80, 'R', INK, 12) + at(440, 120, 'R′', INK, 12);
    s += tx(479, 88, '+', { b: 1, c: NAVY, fs: 13 }) + tx(529, 88, '−', { b: 1, c: RED, fs: 13 });
    s += tx(425, 158, 'The polar form shows why the carbon', { mid: 1, fs: 11 });
    s += tx(425, 176, 'is electron-poor (δ+) and oxygen δ−.', { mid: 1, fs: 11 });
    s += tx(425, 204, 'Nucleophiles (CN⁻, HSO₃⁻, R⁻, ROH, NH₃)', { mid: 1, c: NAVY, fs: 11 });
    s += tx(425, 220, 'attack the carbon;', { mid: 1, c: NAVY, fs: 11 });
    s += tx(425, 242, 'H⁺ and other electrophiles attack oxygen.', { mid: 1, c: RED, fs: 11 });
    return s + '</svg>';
  })();

  /* 2. reductive ozonolysis of propene */
  var FIG_OZ = (function () {
    var s = frame(600, 220);
    s += tx(300, 26, 'Reductive ozonolysis of propene', { mid: 1, b: 1, c: NAVY, fs: 13 });
    s += tx(72, 118, 'CH₃–CH=CH₂', { mid: 1, b: 1 }) + tx(72, 140, '+ O₃', { mid: 1, b: 1 });
    s += arr(132, 114, 182, 114, INK, 2) + tx(157, 104, 'cold', { mid: 1, c: MUT, fs: 11 });
    s += bond(255, 120, 300, 85, 1) + bond(300, 85, 345, 120, 1) + bond(345, 120, 328, 165, 1) + bond(328, 165, 272, 165, 1) + bond(272, 165, 255, 120, 1);
    s += at(255, 120, 'C') + at(300, 85, 'O', RED) + at(345, 120, 'C') + at(328, 165, 'O', RED) + at(272, 165, 'O', RED);
    s += bond(255, 120, 218, 100, 1, 11, 16) + at(206, 96, 'CH₃', INK, 12) + bond(255, 120, 228, 146, 1, 11, 8) + at(222, 150, 'H', INK, 12);
    s += bond(345, 120, 378, 100, 1, 11, 8) + at(384, 96, 'H', INK, 12) + bond(345, 120, 372, 146, 1, 11, 8) + at(378, 150, 'H', INK, 12);
    s += tx(300, 196, 'propene ozonide (five-membered ring)', { mid: 1, c: MUT, fs: 11 });
    s += arr(404, 114, 460, 114, INK, 2) + tx(432, 104, 'Zn, H₂O', { mid: 1, c: MUT, fs: 11 });
    s += tx(528, 118, 'CH₃CHO', { mid: 1, b: 1, c: NAVY }) + tx(528, 140, '+ HCHO', { mid: 1, b: 1, c: NAVY });
    s += tx(528, 168, 'ethanal + methanal', { mid: 1, c: MUT, fs: 11 }) + tx(528, 186, 'Zn removes H₂O₂', { mid: 1, c: MUT, fs: 11 });
    return s + '</svg>';
  })();

  /* 3. general mechanism of nucleophilic addition */
  var FIG_NUC = (function () {
    var s = frame(620, 250);
    s += tx(310, 26, 'Nucleophilic addition to C=O: the general mechanism', { mid: 1, b: 1, c: NAVY, fs: 13 });
    s += at(50, 148, 'Nu⁻', OR) + lp(50, 132);
    s += bond(130, 150, 130, 80, 2) + bond(130, 150, 100, 185, 1) + bond(130, 150, 160, 185, 1);
    s += at(130, 150, 'C') + at(130, 80, 'O', RED) + at(96, 190, 'R', INK, 12) + at(164, 190, 'R′', INK, 12);
    s += tx(108, 78, 'δ−', { mid: 1, c: RED, fs: 11 }) + tx(153, 153, 'δ+', { mid: 1, c: NAVY, fs: 11 });
    s += curly(64, 138, 92, 112, 118, 143, OR) + curly(137, 120, 166, 108, 142, 88, OR);
    s += tx(110, 220, 'Step 1 (slow): Nu⁻ adds to C;', { mid: 1, fs: 11 }) + tx(110, 236, 'π electrons move onto O', { mid: 1, fs: 11 });
    s += arr(200, 140, 245, 140, INK, 2);
    s += bond(330, 150, 330, 80, 1) + bond(330, 150, 280, 150, 1, 11, 14) + bond(330, 150, 300, 185, 1) + bond(330, 150, 360, 185, 1);
    s += at(330, 150, 'C') + at(330, 80, 'O', RED) + tx(342, 74, '−', { b: 1, c: RED, fs: 13 }) + at(272, 150, 'Nu', OR) + at(296, 190, 'R', INK, 12) + at(364, 190, 'R′', INK, 12);
    s += lp(318, 72, 1);
    s += tx(320, 220, 'Tetrahedral alkoxide ion', { mid: 1, fs: 11 }) + tx(320, 236, '(carbon is now sp³)', { mid: 1, fs: 11 });
    s += arr(395, 140, 445, 140, INK, 2) + tx(420, 128, '+ H⁺', { mid: 1, c: GRN, fs: 11 }) + tx(420, 160, 'fast', { mid: 1, c: MUT, fs: 11 });
    s += bond(530, 150, 530, 80, 1, 11, 13) + bond(530, 150, 480, 150, 1, 11, 14) + bond(530, 150, 500, 185, 1) + bond(530, 150, 560, 185, 1);
    s += at(530, 150, 'C') + at(536, 80, 'OH', RED) + at(472, 150, 'Nu', OR) + at(496, 190, 'R', INK, 12) + at(564, 190, 'R′', INK, 12);
    s += tx(525, 220, 'Addition product', { mid: 1, fs: 11 }) + tx(525, 236, '(Nu on C, H on O)', { mid: 1, fs: 11 });
    return s + '</svg>';
  })();

  /* 4. tests for aldehydes and methyl ketones */
  var FIG_TEST = (function () {
    var s = frame(620, 270), cols = [
      [70, 'Tollens', 'silver mirror', 'all aldehydes', '#E9EEF5', 'mirror'],
      [190, 'Fehling', 'red Cu₂O ppt', 'aliphatic aldehydes', '#3B6FD8', '#B5462B'],
      [310, 'Schiff', 'pink colour back', 'aldehydes', '#D23C8C', ''],
      [430, '2,4-DNP', 'orange-yellow ppt', 'aldehydes, ketones', '#FFF3D6', '#F2A01F'],
      [550, 'I₂ + NaOH', 'yellow CHI₃ ppt', 'CH₃CO– compounds', '#FFF8E0', '#E3B814']];
    s += tx(310, 26, 'What a positive test looks like', { mid: 1, b: 1, c: NAVY, fs: 13 });
    cols.forEach(function (c) {
      var x = c[0];
      s += '<path d="M' + (x - 17) + ' 70 L' + (x - 17) + ' 170 Q' + (x - 17) + ' 188 ' + x + ' 188 Q' + (x + 17) + ' 188 ' + (x + 17) + ' 170 L' + (x + 17) + ' 70 Z" fill="' + c[4] + '" fill-opacity="0.85" stroke="none"/>';
      if (c[5] === 'mirror') s += '<path d="M' + (x - 15) + ' 76 L' + (x - 15) + ' 170 Q' + (x - 15) + ' 186 ' + x + ' 186 Q' + (x + 15) + ' 186 ' + (x + 15) + ' 170 L' + (x + 15) + ' 76" fill="none" stroke="#8C96A3" stroke-width="5"/>';
      else if (c[5]) s += '<path d="M' + (x - 16) + ' 168 Q' + (x - 16) + ' 187 ' + x + ' 187 Q' + (x + 16) + ' 187 ' + (x + 16) + ' 168 Z" fill="' + c[5] + '"/>';
      s += '<path d="M' + (x - 19) + ' 46 L' + (x - 19) + ' 170 Q' + (x - 19) + ' 190 ' + x + ' 190 Q' + (x + 19) + ' 190 ' + (x + 19) + ' 170 L' + (x + 19) + ' 46" fill="none" stroke="' + INK + '" stroke-width="2"/>';
      s += tx(x, 214, c[1], { mid: 1, b: 1, c: NAVY }) + tx(x, 232, c[2], { mid: 1, fs: 11 }) + tx(x, 250, c[3], { mid: 1, c: MUT, fs: 11 });
    });
    return s + '</svg>';
  })();

  /* 5. aldol condensation of ethanal: the three steps */
  var FIG_ALDOL = (function () {
    var s = frame(620, 330);
    s += tx(310, 26, 'Aldol reaction of ethanal (dilute NaOH)', { mid: 1, b: 1, c: NAVY, fs: 13 });
    s += box(20, 42, 580, 74) + tx(36, 62, 'Step 1', { b: 1, c: OR }) + tx(310, 64, 'HO⁻ + H–CH₂–CHO  ⇌  ⁻CH₂–CHO + H₂O', { mid: 1, b: 1 });
    s += tx(310, 84, 'OH⁻ removes an α-hydrogen. The carbanion is resonance-stabilised:', { mid: 1, c: MUT, fs: 11 }) + tx(310, 102, '⁻CH₂–CH=O  ↔  CH₂=CH–O⁻ (enolate ion)', { mid: 1, fs: 11 });
    s += arr(310, 118, 310, 132, INK, 1.6);
    s += box(20, 134, 580, 74) + tx(36, 154, 'Step 2', { b: 1, c: OR }) + tx(310, 156, 'CH₃–CHO + ⁻CH₂–CHO  →  CH₃–CH(O⁻)–CH₂–CHO', { mid: 1, b: 1 });
    s += tx(310, 176, 'The carbanion (nucleophile) adds to the δ+ carbonyl carbon of a second', { mid: 1, c: MUT, fs: 11 }) + tx(310, 194, 'ethanal molecule: a new C–C bond and an alkoxide ion form.', { mid: 1, c: MUT, fs: 11 });
    s += arr(310, 210, 310, 224, INK, 1.6);
    s += box(20, 226, 580, 88) + tx(36, 246, 'Step 3', { b: 1, c: OR }) + tx(310, 248, 'CH₃–CH(O⁻)–CH₂–CHO + H₂O  →  CH₃–CH(OH)–CH₂–CHO + OH⁻', { mid: 1, b: 1 });
    s += tx(310, 268, 'Water protonates the alkoxide; OH⁻ is given back (it is a catalyst).', { mid: 1, c: MUT, fs: 11 });
    s += tx(310, 290, 'On heating with acid: CH₃–CH(OH)–CH₂–CHO → CH₃–CH=CH–CHO + H₂O', { mid: 1, c: GRN, fs: 11 }) + tx(310, 306, '(3-hydroxybutanal, the aldol, gives but-2-enal, crotonaldehyde)', { mid: 1, c: MUT, fs: 11 });
    return s + '</svg>';
  })();

  /* 6. Cannizzaro: hydride transfer */
  var FIG_CANN = (function () {
    var s = frame(640, 290);
    s += tx(320, 26, 'Cannizzaro reaction: the hydride transfer step', { mid: 1, b: 1, c: NAVY, fs: 13 });
    s += bond(150, 140, 150, 75, 1) + bond(150, 140, 92, 165, 1, 11, 14) + bond(150, 140, 150, 200, 1, 11, 12) + bond(150, 140, 210, 140, 1, 11, 8);
    s += at(150, 140, 'C') + at(150, 75, 'O', RED) + tx(162, 68, '−', { b: 1, c: RED, fs: 13 }) + at(82, 168, 'HO', RED, 13) + at(150, 210, 'C₆H₅', INK, 12) + at(216, 140, 'H', GRN);
    s += lp(138, 70, 1);
    s += bond(330, 140, 330, 75, 2) + bond(330, 140, 368, 168, 1, 11, 15) + bond(330, 140, 294, 168, 1, 11, 8);
    s += at(330, 140, 'C') + at(330, 75, 'O', RED) + at(384, 176, 'C₆H₅', INK, 12) + at(288, 174, 'H', INK, 12);
    s += curly(138, 84, 118, 104, 144, 112, OR);
    s += curly(184, 134, 250, 96, 317, 132, GRN);
    s += curly(337, 117, 362, 100, 341, 84, OR);
    s += tx(252, 88, 'H⁻ moves', { mid: 1, b: 1, c: GRN, fs: 11 });
    s += tx(150, 238, 'adduct of C₆H₅CHO and OH⁻', { mid: 1, c: MUT, fs: 11 }) + tx(330, 210, 'second C₆H₅CHO', { mid: 1, c: MUT, fs: 11 });
    s += ln(440, 44, 440, 270, HAIR, 1.4);
    s += tx(456, 62, 'Step 1', { b: 1, c: OR }) + tx(456, 80, 'OH⁻ adds to the C=O carbon', { fs: 11 }) + tx(456, 96, 'of one C₆H₅CHO.', { fs: 11 });
    s += tx(456, 124, 'Step 2 (slow)', { b: 1, c: OR }) + tx(456, 142, 'C=O re-forms and pushes H⁻', { fs: 11 }) + tx(456, 158, 'onto the second molecule:', { fs: 11 }) + tx(456, 174, 'C₆H₅COOH + C₆H₅CH₂O⁻', { fs: 11, b: 1 });
    s += tx(456, 202, 'Step 3 (fast)', { b: 1, c: OR }) + tx(456, 220, 'proton transfer (acid-base):', { fs: 11 }) + tx(456, 236, 'C₆H₅COO⁻ + C₆H₅CH₂OH', { fs: 11, b: 1 });
    s += tx(456, 262, 'one oxidised, one reduced', { fs: 11, c: GRN });
    return s + '</svg>';
  })();

  /* 7. carboxylic acid dimer and carboxylate resonance */
  var FIG_COOH = (function () {
    var s = frame(600, 260);
    s += tx(180, 26, 'Hydrogen-bonded dimer', { mid: 1, b: 1, c: NAVY, fs: 13 }) + tx(480, 26, 'Carboxylate ion resonance', { mid: 1, b: 1, c: NAVY, fs: 13 });
    s += bond(50, 140, 100, 140, 1) + bond(100, 140, 135, 100, 2) + bond(100, 140, 135, 180, 1) + bond(135, 180, 175, 180, 1, 11, 8);
    s += at(46, 140, 'R') + at(100, 140, 'C') + at(135, 100, 'O', RED) + at(135, 180, 'O', RED) + at(181, 180, 'H', GRN);
    s += bond(290, 140, 330, 140, 1) + bond(290, 140, 255, 100, 1) + bond(290, 140, 255, 180, 2) + bond(255, 100, 215, 100, 1, 11, 8);
    s += at(334, 140, 'R') + at(290, 140, 'C') + at(255, 100, 'O', RED) + at(255, 180, 'O', RED) + at(209, 100, 'H', GRN);
    s += ln(190, 180, 244, 180, GRN, 1.8, '4 4') + ln(146, 100, 200, 100, GRN, 1.8, '4 4');
    s += tx(173, 88, 'H-bond', { mid: 1, c: GRN, fs: 11 }) + tx(217, 202, 'H-bond', { mid: 1, c: GRN, fs: 11 });
    s += tx(180, 230, 'Cyclic dimer: why acids boil so high', { mid: 1, c: MUT, fs: 11 });
    s += ln(360, 42, 360, 245, HAIR, 1.4);
    s += bond(405, 120, 372, 120, 1) + bond(405, 120, 432, 86, 2) + bond(405, 120, 432, 154, 1);
    s += at(368, 120, 'R') + at(405, 120, 'C') + at(432, 86, 'O', RED) + at(432, 154, 'O', RED) + tx(444, 148, '−', { b: 1, c: RED, fs: 13 });
    s += tx(470, 125, '↔', { mid: 1, b: 1, c: MUT, fs: 16 });
    s += bond(530, 120, 497, 120, 1) + bond(530, 120, 557, 86, 1) + bond(530, 120, 557, 154, 2);
    s += at(493, 120, 'R') + at(530, 120, 'C') + at(557, 86, 'O', RED) + at(557, 154, 'O', RED) + tx(569, 80, '−', { b: 1, c: RED, fs: 13 });
    s += tx(480, 196, 'Both C–O bonds become equal;', { mid: 1, fs: 11 }) + tx(480, 212, 'the − charge is shared by two O atoms.', { mid: 1, fs: 11 }) + tx(480, 232, 'A stable anion means a stronger acid.', { mid: 1, c: GRN, fs: 11 });
    return s + '</svg>';
  })();

  /* 8. pKa values from the textbook table (298 K) */
  var PKA = [['Cl₃CCOOH', 0.64, 1], ['Cl₂CHCOOH', 1.26, 1], ['FCH₂COOH', 2.59, 1], ['ClCH₂COOH', 2.87, 1], ['BrCH₂COOH', 2.90, 1], ['ICH₂COOH', 3.17, 1], ['HCOOH', 3.75, 0], ['C₆H₅COOH', 4.20, 0], ['CH₃COOH', 4.76, 0], ['CH₃CH₂COOH', 4.88, 0]];
  var FIG_PKA = (function () {
    var s = frame(600, 340), x0 = 200, k = 70;
    s += tx(300, 26, 'pKa at 298 K: the shorter the bar, the stronger the acid', { mid: 1, b: 1, c: NAVY, fs: 13 });
    PKA.forEach(function (a, i) {
      var y = 48 + i * 26;
      s += tx(x0 - 8, y + 14, a[0], { end: 1, b: 1, fs: 12 });
      s += '<rect x="' + x0 + '" y="' + (y + 2) + '" width="' + (a[1] * k).toFixed(1) + '" height="16" rx="4" fill="' + (a[2] ? OR : NAVY) + '" fill-opacity="0.85"/>';
      s += tx((x0 + a[1] * k + 6).toFixed(1), y + 14, a[1].toFixed(2), { fs: 11, c: MUT });
    });
    s += ln(x0, 310, x0 + 5 * k, 310, MUT, 1.2);
    for (var i = 0; i <= 5; i++) s += ln(x0 + i * k, 310, x0 + i * k, 315, MUT, 1.2) + tx(x0 + i * k, 328, String(i), { mid: 1, fs: 11, c: MUT });
    s += tx(x0 + 5 * k + 10, 328, 'pKa', { fs: 11, c: MUT });
    s += '<rect x="420" y="52" width="12" height="12" rx="3" fill="' + OR + '"/>' + tx(438, 62, 'halogen on the α-carbon', { fs: 11 });
    s += '<rect x="420" y="74" width="12" height="12" rx="3" fill="' + NAVY + '"/>' + tx(438, 84, 'no halogen', { fs: 11 });
    return s + '</svg>';
  })();

  /* 9. the four acid derivatives and their order of reactivity */
  var FIG_DER = (function () {
    var s = frame(620, 260);
    s += tx(310, 26, 'Acid derivatives: the leaving group decides the reactivity', { mid: 1, b: 1, c: NAVY, fs: 13 });
    s += bond(80, 115, 80, 66, 2) + bond(80, 115, 48, 140, 1) + bond(80, 115, 112, 140, 1);
    s += at(80, 115, 'C') + at(80, 62, 'O', RED) + at(44, 144, 'R') + at(118, 144, 'Cl', GRN);
    s += bond(200, 115, 200, 66, 2) + bond(200, 115, 168, 140, 1) + bond(200, 115, 238, 140, 1) + bond(238, 140, 276, 115, 1) + bond(276, 115, 276, 66, 2) + bond(276, 115, 308, 140, 1);
    s += at(200, 115, 'C') + at(200, 62, 'O', RED) + at(164, 144, 'R') + at(238, 140, 'O', GRN) + at(276, 115, 'C') + at(276, 62, 'O', RED) + at(312, 144, 'R');
    s += bond(400, 115, 400, 66, 2) + bond(400, 115, 368, 140, 1) + bond(400, 115, 432, 140, 1) + bond(432, 140, 466, 140, 1, 11, 11);
    s += at(400, 115, 'C') + at(400, 62, 'O', RED) + at(364, 144, 'R') + at(432, 140, 'O', GRN) + at(472, 140, 'R′');
    s += bond(550, 115, 550, 66, 2) + bond(550, 115, 518, 140, 1) + bond(550, 115, 580, 140, 1, 11, 14);
    s += at(550, 115, 'C') + at(550, 62, 'O', RED) + at(514, 144, 'R') + at(592, 144, 'NH₂', GRN, 13);
    s += tx(80, 182, 'acid chloride', { mid: 1, b: 1, c: NAVY }) + tx(238, 182, 'acid anhydride', { mid: 1, b: 1, c: NAVY }) + tx(418, 182, 'ester', { mid: 1, b: 1, c: NAVY }) + tx(550, 182, 'amide', { mid: 1, b: 1, c: NAVY });
    s += tx(80, 200, 'leaves as Cl⁻', { mid: 1, fs: 11, c: MUT }) + tx(238, 200, 'leaves as RCOO⁻', { mid: 1, fs: 11, c: MUT }) + tx(418, 200, 'leaves as R′O⁻', { mid: 1, fs: 11, c: MUT }) + tx(550, 200, 'leaves as NH₂⁻', { mid: 1, fs: 11, c: MUT });
    s += arr(40, 226, 590, 226, OR, 2.4) + tx(315, 246, 'reactivity towards nucleophiles falls; the leaving group becomes a stronger base', { mid: 1, fs: 11 });
    return s + '</svg>';
  })();

  /* data for the labs */
  var ACIDS = [['trichloroethanoic acid', 0.64], ['dichloroethanoic acid', 1.26], ['fluoroethanoic acid', 2.59], ['chloroethanoic acid', 2.87], ['bromoethanoic acid', 2.90],
    ['iodoethanoic acid', 3.17], ['methanoic acid', 3.75], ['benzoic acid', 4.20], ['ethanoic acid', 4.76], ['propanoic acid', 4.88]];
  var WEAK = [['ethanoic acid', 4.76], ['propanoic acid', 4.88], ['benzoic acid', 4.20], ['methanoic acid', 3.75]];
  var TESTS = [
    ['dnp', '2,4-DNP', 'an orange-yellow precipitate forms', 'no precipitate'],
    ['tol', 'Tollens’ reagent, warm', 'a silver mirror forms on the wall of the tube', 'no mirror; the solution stays colourless'],
    ['feh', 'Fehling’s solution, boil', 'a red precipitate of Cu₂O forms', 'the deep blue colour stays'],
    ['sch', 'Schiff’s reagent', 'a pink colour appears quickly', 'stays colourless'],
    ['iod', 'I₂ + NaOH, warm', 'a yellow precipitate of iodoform (CHI₃) with an antiseptic smell', 'no yellow precipitate'],
    ['bic', 'NaHCO₃ solution', 'brisk effervescence; the gas turns lime water milky', 'no effervescence']
  ];
  var UNK = [
    { n: 'methanal', r: { dnp: 1, tol: 1, feh: 1, sch: 1, iod: 0, bic: 0 }, why: 'Methanal is an aldehyde, so it reduces Tollens’ and Fehling’s reagents and restores Schiff’s colour, but it has no CH₃CO– group, so no iodoform.' },
    { n: 'ethanal', r: { dnp: 1, tol: 1, feh: 1, sch: 1, iod: 1, bic: 0 }, why: 'Ethanal is an aliphatic aldehyde with a CH₃CO– group: every carbonyl and aldehyde test is positive, and so is iodoform. It is the only aldehyde that gives iodoform.' },
    { n: 'propanone', r: { dnp: 1, tol: 0, feh: 0, sch: 0, iod: 1, bic: 0 }, note: { sch: 'a faint pink appears only slowly' }, why: 'Propanone is a methyl ketone: 2,4-DNP and iodoform are positive, but it does not reduce Tollens’ or Fehling’s reagent.' },
    { n: 'benzaldehyde', r: { dnp: 1, tol: 1, feh: 0, sch: 1, iod: 0, bic: 0 }, why: 'Benzaldehyde is an aromatic aldehyde: it gives the silver mirror and Schiff’s test but does not reduce Fehling’s solution, and it has no CH₃CO– group.' },
    { n: 'benzophenone', r: { dnp: 1, tol: 0, feh: 0, sch: 0, iod: 0, bic: 0 }, why: 'Benzophenone is a ketone with no CH₃CO– group: only the 2,4-DNP test is positive.' },
    { n: 'ethanoic acid', r: { dnp: 0, tol: 0, feh: 0, sch: 0, iod: 0, bic: 1 }, why: 'Ethanoic acid is a carboxylic acid: only it releases CO₂ from NaHCO₃. Its C=O is part of –COOH and does not give the 2,4-DNP test.' },
    { n: 'ethanol', r: { dnp: 0, tol: 0, feh: 0, sch: 0, iod: 1, bic: 0 }, why: 'Ethanol has a CH₃CH(OH)– unit, which iodine oxidises to CH₃CO–, so it gives iodoform; but it has no C=O, so 2,4-DNP is negative.' }
  ];


  window.TC12 = {
    id: 'u12', name: 'Class 12 Chemistry (TN)',
    lead: 'Unit 12 is the biggest organic unit of Volume 2 and one of the highest-scoring units of the paper. It has two halves. The first is about aldehydes and ketones: the polar C=O group, how to make them, nucleophilic addition, the condensations that build new C–C bonds (aldol, Claisen-Schmidt, Cannizzaro, benzoin, Perkin, Knoevenagel) and the tests that tell them apart. The second is about carboxylic acids and their derivatives: preparation, reactions, why they are acidic and how substituents change that, and the reactivity order acid chloride, anhydride, ester, amide. Learn the named reactions as equations with conditions, practise the three mechanisms the board asks (nucleophilic addition, aldol, Cannizzaro), then drill the conversions and the identify-A-B-C questions, which carry the 3-mark and 5-mark answers.',
    path: [
      ['Names and the C=O group', 'Name aldehydes and ketones by the common and IUPAC systems, then draw the carbonyl group: sp² carbon, the π bond, the δ+ carbon and δ− oxygen. Every reaction in this unit follows from that polarity.'],
      ['Preparations', 'Write each preparation with its reagent and condition: ozonolysis, hydration of alkynes, calcium salts, Rosenmund, Stephen, DIBAL-H, Etard, Gattermann-Koch, benzal chloride, Friedel-Crafts acylation, dialkyl cadmium.'],
      ['Nucleophilic addition and its mechanism', 'Learn the general mechanism (attack on carbon, alkoxide, protonation), then HCN, NaHSO₃, Grignard, alcohols (acetals) and the ammonia derivatives (oxime, hydrazone, phenylhydrazone, semicarbazone, urotropine, Schiff base).'],
      ['Redox, haloform and condensations', 'Oxidation (and Popoff’s rule), reduction to alcohols and to hydrocarbons (Clemmensen, Wolff-Kishner), haloform, then the aldol and Cannizzaro mechanisms and the benzaldehyde reactions. Use the reagent sort lab.'],
      ['Tests for aldehydes', 'Tollens, Fehling, Benedict, Schiff, 2,4-DNP and iodoform: which compound gives which. Work through the unknown-bottle lab until every bottle is easy.'],
      ['Carboxylic acids', 'Naming, structure (resonance), six preparations, the dimer, then the reactions: salts, acid chloride, ester (with mechanism), reduction, decarboxylation, Kolbe, amide, anhydride, HVZ, ring substitution, formic acid as a reducing agent.'],
      ['Acidity and derivatives', 'Learn the pKa table and the substituent effects, then the four derivatives with their reactivity order and the reasons. Do the two order labs, the balancing lab and the acidity calculator.'],
      ['Practise and revise', 'Answer every practice question on paper, especially the identify-A-to-E and conversion questions, then go through the memory cards.']
    ],
    cold: [
      ['The carbonyl group is polar', 'C is sp², planar, δ+; O is δ−. Nucleophiles attack carbon, H⁺ attacks oxygen. Aldehydes react faster than ketones (less +I effect, less crowding).'],
      ['α-hydrogen decides aldol or Cannizzaro', 'With α-H and dilute alkali: aldol. With no α-H (HCHO, C₆H₅CHO) and concentrated alkali: Cannizzaro, one molecule oxidised, one reduced.'],
      ['C=O to CH₂', 'Clemmensen: Zn-Hg and conc. HCl. Wolff-Kishner: NH₂NH₂, then a strong base (sodium ethoxide in the TN book) and heat.'],
      ['Tests', 'Tollens (silver mirror) for all aldehydes; Fehling and Benedict (red Cu₂O) for aliphatic aldehydes only; iodoform (yellow CHI₃) for CH₃CO– compounds and CH₃CH(OH)– alcohols.'],
      ['Acidity', 'Electron-withdrawing groups raise acidity, +I alkyl groups lower it. Cl₃CCOOH > Cl₂CHCOOH > ClCH₂COOH > HCOOH > C₆H₅COOH > CH₃COOH. Smaller pKa means a stronger acid.'],
      ['Derivatives', 'Reactivity: acid chloride > anhydride > ester > amide, because Cl⁻ is the best leaving group (weakest base) and the amide is the most resonance-stabilised.']
    ],
    topics: [
      {
        id: 'nomen', icon: '🏷️', name: 'Naming aldehydes and ketones', sec: '12.1',
        idea: '<p>Compounds with the <b>carbonyl group</b> C=O are called carbonyl compounds. In an <b>aldehyde</b> the carbonyl carbon carries at least one hydrogen: R–CHO (in methanal, HCHO, it carries two). In a <b>ketone</b> it carries two carbon groups: R–CO–R′. When R and R′ are the same the ketone is <b>simple (symmetrical)</b>, otherwise it is <b>mixed (unsymmetrical)</b>.</p><p><b>Common names.</b> An aldehyde takes the common name of the acid it gives on oxidation, with “-ic acid” changed to “-aldehyde”: formic acid gives formaldehyde, acetic acid gives acetaldehyde, propionic acid gives propionaldehyde, butyric acid gives butyraldehyde, benzoic acid gives benzaldehyde. Positions on the chain are shown by Greek letters, counting from the carbon <b>next to</b> the C=O: α, β, γ. A ketone is named by its two alkyl groups in alphabetical order followed by “ketone”: CH₃COC₂H₅ is ethyl methyl ketone; CH₃COCH₃ is dimethyl ketone, better known as acetone.</p><p><b>IUPAC names.</b> Choose the longest chain that contains the C=O carbon. Replace the final “e” of the alkane by <b>-al</b> for an aldehyde and <b>-one</b> for a ketone.</p><ul><li>For an aldehyde the CHO carbon is always C-1, so no locant is needed for it: CH₃CH(CH₃)CHO is 2-methylpropanal.</li><li>For a ketone number from the end that gives the C=O carbon the lower number: CH₃COCH₂CH₂CH₃ is pentan-2-one.</li><li>When a –CHO is joined to a ring, use the suffix <b>-carbaldehyde</b>: C₆H₁₁CHO is cyclohexanecarbaldehyde. Benzaldehyde keeps its common name (IUPAC accepts it; the systematic name is benzenecarbaldehyde).</li><li>Aromatic ketones: C₆H₅COCH₃ is acetophenone (methyl phenyl ketone, 1-phenylethan-1-one); C₆H₅COC₆H₅ is benzophenone (diphenylmethanone).</li><li>Two carbonyl groups: OHC–CHO is ethanedial (glyoxal); CH₃COCOCH₃ is butane-2,3-dione.</li></ul><p>Aldehydes and ketones with the same molecular formula are <b>functional isomers</b> of each other: C₃H₆O is both propanal and propanone.</p>',
        f: [
          ['Aldehyde', 'R–CHO (–CHO is the formyl group); suffix -al; HCHO methanal, CH₃CHO ethanal, CH₃CH₂CHO propanal, C₆H₅CHO benzaldehyde'],
          ['Ketone', 'R–CO–R′; suffix -one; CH₃COCH₃ propanone (acetone), CH₃COCH₂CH₃ butan-2-one (ethyl methyl ketone), CH₃CH₂COCH₂CH₃ pentan-3-one (diethyl ketone)'],
          ['Unsaturated names', 'CH₂=CHCHO prop-2-enal (acrolein); CH₃CH=CHCHO but-2-enal (crotonaldehyde); C₆H₅CH=CHCHO 3-phenylprop-2-enal (cinnamaldehyde)'],
          ['Aromatic ketones', 'C₆H₅COCH₃ acetophenone, 1-phenylethan-1-one; C₆H₅COC₆H₅ benzophenone, diphenylmethanone'],
          ['Greek letters (common system)', 'The carbon next to C=O is α, the next is β: CH₃CH(Cl)CHO is α-chloropropionaldehyde (IUPAC: 2-chloropropanal)'],
          ['Isomerism', 'Aldehydes and ketones of the same formula are functional isomers; ketones also show position and chain isomerism']
        ],
        ex: [
          ['Give the IUPAC names: (a) (CH₃)₂C(OH)CH₂CHO (b) CH₃CH(CH₃)CH₂COCH₃ (c) C₆H₅CH₂CHO (d) OHC–CH₂–CH₂–CHO', '(a) Longest chain with CHO: C1 is CHO, C2 is CH₂, C3 carries OH and CH₃, C4 is the other CH₃: <b>3-hydroxy-3-methylbutanal</b>.<br>(b) Number from the end nearer C=O: C1 CH₃, C2 C=O, C3 CH₂, C4 CH(CH₃), C5 CH₃: <b>4-methylpentan-2-one</b>.<br>(c) Two-carbon chain ending in CHO with a phenyl group on C2: <b>2-phenylethanal</b> (phenylacetaldehyde).<br>(d) Four-carbon chain with CHO at both ends: <b>butanedial</b>.'],
          ['Write all the carbonyl isomers of C₅H₁₀O that are ketones, and name them. How many aldehydes share this formula?', 'Ketones: CH₃COCH₂CH₂CH₃ <b>pentan-2-one</b>; CH₃CH₂COCH₂CH₃ <b>pentan-3-one</b>; CH₃COCH(CH₃)₂ <b>3-methylbutan-2-one</b>.<br>Pentan-2-one and pentan-3-one are position isomers; 3-methylbutan-2-one is a chain isomer of both.<br>Aldehydes: pentanal, 2-methylbutanal, 3-methylbutanal and 2,2-dimethylpropanal, so <b>four</b>. Each of them is a functional isomer of each ketone.']
        ],
        rules: [['The CHO carbon is C-1 and needs no number.', 'In a ketone the C=O carbon is inside the chain, so it needs the lowest locant (pentan-2-one, not pentan-4-one).'], ['Common names of aldehydes come from the acids they oxidise to.', 'Ketones are the exception: they are named by their two alkyl or aryl groups plus the word ketone.']],
        hooks: [['“Al for aldehyde, one for ketone”', 'propanal (aldehyde) and propanone (ketone) are the two C₃H₆O isomers.'], ['α is next door', 'In common names α is the carbon right next to C=O; in IUPAC names that carbon is C-2 for an aldehyde.']],
        mist: ['Numbering a ketone from the wrong end, as in “pentan-4-one”.', 'Counting the CHO carbon twice: CH₃CH₂CHO is propanal (three carbons), not ethanal plus a CHO group.', 'Calling C₆H₅COCH₃ “benzyl methyl ketone”: C₆H₅ is phenyl; benzyl is C₆H₅CH₂.'],
        board: 'A one-mark question gives a structure and four names, or the reverse. In Part II or III you may be asked to name three or four compounds, or to write the isomers of a formula such as C₅H₁₀O. Names also earn marks inside every identify-A-to-E answer.',
        ask: ['1 mark: the IUPAC name of CH₃CH=CHCHO', '2 marks: name two isomers of C₄H₈O that are functional isomers', '3 marks: write the structural and position isomers of the ketone C₅H₁₀O']
      },
      {
        id: 'struct', icon: '🔬', name: 'Structure of the carbonyl group and physical properties', sec: '12.2 and 12.4',
        idea: '<p><b>Structure.</b> The carbonyl carbon is <b>sp² hybridised</b>. Its three sp² orbitals form three σ bonds (to O and to two other atoms), which lie in one plane at about <b>120°</b>: the group is <b>trigonal planar</b>. The unhybridised 2p orbital on carbon overlaps sideways with a 2p orbital on oxygen to form the <b>π bond</b>, with electron density above and below the plane. So C=O, like C=C, is one σ bond plus one π bond. Oxygen also carries two lone pairs.</p><p><b>Polarity.</b> Oxygen is much more electronegative than carbon, so the π electrons are pulled towards oxygen. The group is a resonance hybrid of C=O and C⁺–O⁻: carbon is <b>electrophilic (δ+)</b> and oxygen is <b>nucleophilic and basic (δ−)</b>. This polarity explains the whole chemistry of the unit: nucleophiles add to the carbon, and acids (H⁺, Lewis acids) bind to the oxygen. It also gives aldehydes and ketones fairly large dipole moments.</p><p><b>Physical properties.</b></p><ul><li><b>State:</b> methanal is a gas at room temperature; ethanal is a volatile liquid; other aldehydes and ketones up to about C₁₁ are colourless liquids, and higher ones are solids.</li><li><b>Boiling points</b> are higher than those of hydrocarbons and ethers of similar molar mass, because of dipole-dipole attraction between the polar C=O groups, but lower than those of alcohols and acids, because aldehydes and ketones cannot form hydrogen bonds with one another (they have no O–H).</li><li><b>Solubility:</b> methanal, ethanal and propanone mix with water in all proportions, because the C=O oxygen accepts hydrogen bonds from water. Solubility falls as the carbon chain grows.</li><li><b>Smell:</b> lower aldehydes have a sharp, pungent smell; higher aldehydes and ketones often smell pleasant and are used in perfumes and flavours.</li></ul>',
        fig: FIG_CO, cap: 'Left: the sp² carbon forms three σ bonds in a plane; the π bond lies above and below it, and oxygen holds two lone pairs. Right: the polar resonance form explains why nucleophiles attack the carbon.',
        f: [
          ['Hybridisation', 'Carbonyl carbon sp², trigonal planar, bond angles about 120°'],
          ['C=O bond', 'One σ bond (sp² overlap) and one π bond (side-on 2p overlap); polar, with C δ+ and O δ−'],
          ['Resonance', 'C=O ↔ C⁺–O⁻: the carbon is an electrophile, the oxygen a Lewis base'],
          ['Boiling points of compounds of molar mass 72 to 74 (TN book)', 'pentane 309 K < butanal 349 K < butan-2-one 353 K < butan-1-ol 391 K < propanoic acid 414 K'],
          ['Why that order', 'Hydrocarbon: only weak dispersion forces. Aldehyde, ketone: dipole-dipole attraction. Alcohol, acid: hydrogen bonding (strongest for acids, which form dimers)'],
          ['Solubility', 'HCHO, CH₃CHO and CH₃COCH₃ are miscible with water (H-bonds from water to C=O); higher members are much less soluble']
        ],
        ex: [
          ['Arrange in increasing order of boiling point and explain: butan-1-ol, butanal, pentane, butan-2-one, propanoic acid.', 'Order (TN book values): <b>pentane (309 K) < butanal (349 K) < butan-2-one (353 K) < butan-1-ol (391 K) < propanoic acid (414 K)</b>.<br>Pentane has only weak dispersion forces. Butanal and butan-2-one are polar, so dipole-dipole attraction raises their boiling points; the ketone is slightly higher because its C=O is more polar. Butan-1-ol forms intermolecular hydrogen bonds. Propanoic acid forms even stronger hydrogen bonds and exists as dimers, so it boils highest.'],
          ['Propanone is miscible with water, but pentan-3-one is only partly soluble. Explain.', 'Both have a C=O oxygen that accepts hydrogen bonds from water molecules. In propanone the small hydrocarbon part (two CH₃ groups) is easily accommodated, so it mixes in all proportions. In pentan-3-one the two ethyl groups make a larger non-polar (hydrophobic) part, which breaks the hydrogen-bonded structure of water, so solubility drops.']
        ],
        rules: [['Aldehydes and ketones boil higher than hydrocarbons but lower than alcohols of similar mass.', 'They are polar but have no O–H, so they cannot hydrogen-bond to each other; they can still accept hydrogen bonds from water.'], ['The carbonyl carbon is attacked by nucleophiles, not electrophiles.', 'Electrophiles (H⁺) go to the oxygen, which is why acids catalyse additions to C=O.']],
        hooks: [['“Planar three, π above and below”', 'sp² carbon, three σ bonds at 120°, and a π cloud above and below the plane.'], ['Bp ladder: P B B B P', 'Pentane, Butanal, Butanone, Butanol, Propanoic acid: rising boiling points for similar molar masses.']],
        mist: ['Saying aldehydes and ketones form hydrogen bonds with each other. They cannot: they have no H on oxygen.', 'Writing the carbonyl carbon as sp³. It is sp² until a nucleophile adds; only then does it become sp³.', 'Saying the oxygen is δ+ because it has lone pairs. Oxygen is the more electronegative atom, so it is δ−.'],
        board: 'Asked for 2 or 3 marks: “Explain the structure of the carbonyl group” (draw it, state sp², σ and π bonds, polarity) or “Why do aldehydes have lower boiling points than alcohols?” Boiling-point order appears in Part I.',
        ask: ['1 mark: the hybridisation of the carbonyl carbon', '2 marks: why are lower aldehydes soluble in water?', '3 marks: describe the structure of the carbonyl group with a diagram']
      },
      {
        id: 'prepak', icon: '🧪', name: 'Preparing aldehydes and ketones', sec: '12.3 (A, B and D.1)',
        idea: '<p>The TN book groups the methods in four sets: general methods, methods only for aldehydes, methods for benzaldehyde, and methods for ketones. This topic covers the general methods, the aldehyde-only methods and the dialkyl cadmium route to ketones.</p><p><b>1. Oxidation and dehydrogenation of alcohols.</b> A primary alcohol gives an aldehyde, a secondary alcohol a ketone. Acidified Na₂Cr₂O₇ or KMnO₄ can carry an aldehyde on to the acid, so the aldehyde is distilled off as it forms; <b>PCC</b> (pyridinium chlorochromate) stops at the aldehyde. Passing alcohol vapour over heated <b>copper (or silver) at about 573 K</b> removes H₂ (dehydrogenation) and gives the same products without over-oxidation.</p><p><b>2. Ozonolysis of alkenes.</b> Ozone adds across C=C to give an <b>ozonide</b>; warming with <b>zinc dust and water</b> splits it into two carbonyl compounds. Zinc removes the H₂O₂ formed, so the aldehydes are not oxidised further. Each C=C carbon becomes a C=O carbon, and a terminal =CH₂ gives methanal.</p><p><b>3. Hydration of alkynes.</b> With <b>40% H₂SO₄ and 1% HgSO₄</b>, water adds to C≡C (Markovnikov). The enol formed first changes at once to the carbonyl compound (keto-enol tautomerism). Ethyne gives ethanal; every other alkyne gives a ketone.</p><p><b>4. Dry distillation of calcium salts.</b> Heating a calcium carboxylate gives a symmetrical ketone and CaCO₃. Heating it with calcium formate gives an aldehyde.</p><p><b>5. Rosenmund reduction</b> (aldehydes only). An acid chloride is hydrogenated over <b>palladium on barium sulphate</b>. BaSO₄ acts as a catalytic poison, so the aldehyde is not reduced on to the alcohol. Methanal cannot be made this way (HCOCl is unstable), and neither can ketones.</p><p><b>6. From nitriles</b> (aldehydes only). In <b>Stephen’s reaction</b>, an alkyl cyanide is reduced by SnCl₂ and HCl to an imine, which hydrolyses to the aldehyde. <b>DIBAL-H</b> (diisobutylaluminium hydride) does the same selective reduction of a cyanide to the imine stage; hydrolysis then gives the aldehyde.</p><p><b>7. Acid chloride and dialkyl cadmium</b> (ketones only). A dialkyl cadmium, made from a Grignard reagent and CdCl₂, converts an acid chloride into a ketone. It is less reactive than a Grignard reagent, so it stops at the ketone.</p>',
        fig: FIG_OZ, cap: 'Ozone adds across the C=C bond of propene to give the ozonide; zinc and water split it into ethanal and methanal. Each doubly bonded carbon becomes a carbonyl carbon.',
        f: [
          ['Primary alcohol → aldehyde', 'PCC, or K₂Cr₂O₇/H⁺ with the aldehyde distilled off, or Cu at 573 K (dehydrogenation)'],
          ['Secondary alcohol → ketone', 'K₂Cr₂O₇/H⁺, or Cu at 573 K'],
          ['Reductive ozonolysis', 'O₃, then Zn and H₂O: each C=C carbon becomes C=O; =CH₂ gives HCHO'],
          ['Alkyne hydration', '40% H₂SO₄ + 1% HgSO₄: ethyne gives ethanal, other alkynes give ketones (via the enol)'],
          ['Rosenmund reduction', 'RCOCl + H₂ over Pd/BaSO₄ → RCHO; BaSO₄ poisons the catalyst'],
          ['Stephen’s reaction', 'RCN + SnCl₂/HCl → RCH=NH → (H₂O) RCHO'],
          ['DIBAL-H', 'RCN → (DIBAL-H) imine → (H₂O) RCHO'],
          ['Dialkyl cadmium', '2RCOCl + R′₂Cd → 2RCOR′ + CdCl₂']
        ],
        rx: [
          ['CH₃CH₂OH + [O] → CH₃CHO + H₂O', 'PCC, or acidified K₂Cr₂O₇ with the ethanal distilled off as it forms'],
          ['CH₃CH₂OH → CH₃CHO + H₂', 'Catalytic dehydrogenation: vapour over Cu (or Ag) at about 573 K'],
          ['(CH₃)₂CHOH → CH₃COCH₃ + H₂', 'Propan-2-ol over Cu at 573 K gives propanone'],
          ['CH₃CH=CH₂ + O₃ → propene ozonide; ozonide + H₂O → CH₃CHO + HCHO + H₂O₂', 'Reductive ozonolysis: zinc dust removes H₂O₂ (Zn + H₂O₂ → ZnO + H₂O)'],
          ['HC≡CH + H₂O → CH₃CHO', '40% H₂SO₄, 1% HgSO₄, about 333 K; via vinyl alcohol CH₂=CHOH'],
          ['CH₃C≡CH + H₂O → CH₃COCH₃', 'Same reagents; Markovnikov addition, then the enol CH₃C(OH)=CH₂ tautomerises'],
          ['(CH₃COO)₂Ca → CH₃COCH₃ + CaCO₃', 'Dry distillation of calcium acetate'],
          ['(HCOO)₂Ca + (CH₃COO)₂Ca → 2CH₃CHO + 2CaCO₃', 'Distilled with calcium formate: an aldehyde forms'],
          ['CH₃COCl + H₂ → CH₃CHO + HCl', 'Rosenmund reduction: Pd/BaSO₄ (poisoned palladium)'],
          ['CH₃C≡N + 2[H] → CH₃CH=NH; CH₃CH=NH + H₂O → CH₃CHO + NH₃', 'Stephen’s reaction: SnCl₂/HCl, then hydrolysis'],
          ['2CH₃MgBr + CdCl₂ → (CH₃)₂Cd + 2MgBrCl', 'Making dimethyl cadmium from a Grignard reagent'],
          ['2CH₃COCl + (CH₃)₂Cd → 2CH₃COCH₃ + CdCl₂', 'Acid chloride with dialkyl cadmium gives a ketone']
        ],
        der: [
          {
            kind: 'Preparation', h: 'Ethanal from ethyne: hydration of an alkyne',
            steps: [
              'Pass ethyne into <b>40% sulphuric acid containing 1% mercuric sulphate</b>, kept at about 333 K. Hg²⁺ catalyses the addition of water.',
              'Water adds across the triple bond: H goes to one carbon and OH to the other, giving <b>vinyl alcohol</b>, CH₂=CHOH (an enol).',
              'An enol with OH on a C=C carbon is unstable. A hydrogen moves from oxygen to carbon and the double bond shifts to C=O (<b>keto-enol tautomerism</b>): CH₂=CHOH → CH₃CHO.',
              'For propyne, Markovnikov addition puts OH on the middle carbon: CH₃C(OH)=CH₂, which tautomerises to <b>propanone</b>. So only ethyne gives an aldehyde.'
            ],
            res: 'HC≡CH + H₂O → (40% H₂SO₄, 1% HgSO₄) [CH₂=CHOH] → CH₃CHO'
          }
        ],
        ex: [
          ['Give the products of reductive ozonolysis of (a) propene (b) but-1-ene (c) 2-methylpropene (isobutylene).', 'Cut each C=C and put =O on both carbons.<br>(a) CH₃CH=CH₂ → <b>CH₃CHO + HCHO</b> (ethanal and methanal).<br>(b) CH₃CH₂CH=CH₂ → <b>CH₃CH₂CHO + HCHO</b> (propanal and methanal).<br>(c) (CH₃)₂C=CH₂ → <b>CH₃COCH₃ + HCHO</b> (propanone and methanal).'],
          ['An alkene A gives equal amounts of propanone and ethanal on ozonolysis. Identify A and the product B of A with HCl.', 'Join the two carbonyl carbons by a double bond: (CH₃)₂C=O + O=CHCH₃ comes from <b>(CH₃)₂C=CHCH₃, 2-methylbut-2-ene (A)</b>.<br>With HCl, Markovnikov addition puts Cl on the carbon with fewer H atoms: (CH₃)₂CCl–CH₂CH₃, <b>2-chloro-2-methylbutane (B)</b>.'],
          ['Why can methanal not be prepared by Rosenmund reduction?', 'Rosenmund reduction needs the acid chloride of the acid with the same carbon skeleton. For methanal that would be formyl chloride, HCOCl, which is unstable and breaks down to CO and HCl, so it cannot be used.']
        ],
        rules: [['Only ethyne gives an aldehyde on hydration.', 'Every other alkyne gives a ketone, because Markovnikov addition puts the OH on an inner carbon.'], ['Rosenmund and Stephen give aldehydes only.', 'Ketones are made from acid chlorides with dialkyl cadmium instead; a Grignard reagent would go on to the tertiary alcohol.'], ['Strong oxidants overshoot.', 'K₂Cr₂O₇/H⁺ or KMnO₄ turn a primary alcohol all the way to the acid unless the aldehyde is distilled out; PCC stops at the aldehyde.']],
        hooks: [['“Rosenmund: Reduce RCOCl, poisoned Pd”', 'H₂ over Pd/BaSO₄ stops at the aldehyde.'], ['“Stephen uses Stannous”', 'SnCl₂/HCl reduces RCN to the imine, which water turns into RCHO.'], ['Ozonolysis: snip and add O', 'Cut the C=C and put an oxygen on each end.']],
        mist: ['Writing ozonolysis products with the ozonide still attached, or forgetting that a terminal =CH₂ gives HCHO.', 'Saying propyne gives propanal on hydration. It gives propanone.', 'Leaving BaSO₄ out of the Rosenmund catalyst: plain Pd would reduce the aldehyde to the alcohol.', 'Using KMnO₄ to make an aldehyde from a primary alcohol and not saying how over-oxidation is avoided.'],
        board: 'A favourite source of 2-mark questions (“What is Rosenmund reduction?”, “How is acetaldehyde prepared from ethyne?”) and of steps inside identify-A-to-E problems, especially ozonolysis (find the alkene) and Stephen’s reaction. Ozonolysis also appears as a one-mark MCQ.',
        ask: ['1 mark: the catalyst in Rosenmund reduction', '2 marks: write Stephen’s reaction', '3 marks: identify the alkene that gives propanone and ethanal on ozonolysis, and its product with HCl']
      },
      {
        id: 'prepar', icon: '⌬', name: 'Preparing benzaldehyde and aromatic ketones', sec: '12.3 (C and D.2)',
        idea: '<p><b>Benzaldehyde from toluene.</b> Strong oxidants (KMnO₄) oxidise the side chain of toluene all the way to benzoic acid. To stop at the aldehyde the oxidation must be controlled:</p><ul><li><b>Etard reaction:</b> toluene is treated with <b>chromyl chloride, CrO₂Cl₂</b>, in CS₂ (or CCl₄). A brown chromium complex (the Etard complex) separates; hydrolysis gives benzaldehyde. The complex protects the aldehyde from further oxidation.</li><li><b>Chromic oxide in acetic anhydride:</b> CrO₃ with (CH₃CO)₂O converts toluene into <b>benzylidene diacetate</b>, C₆H₅CH(OCOCH₃)₂, which is hydrolysed by aqueous acid to benzaldehyde.</li><li><b>Commercial method:</b> side-chain chlorination of boiling toluene (Cl₂ in sunlight) gives <b>benzal chloride</b>, C₆H₅CHCl₂, which is hydrolysed to benzaldehyde. Two Cl on one carbon give a gem-diol, which loses water.</li></ul><p><b>Gattermann-Koch reaction.</b> Benzene is treated with <b>carbon monoxide and HCl</b> in the presence of anhydrous AlCl₃ (with a little CuCl). CO and HCl behave like formyl chloride, HCOCl, and the reaction is a variant of Friedel-Crafts acylation: the electrophile is the formyl cation, HC≡O⁺. The product is benzaldehyde.</p><p><b>Friedel-Crafts acylation.</b> The best way to make an <b>alkyl aryl ketone or a diaryl ketone</b>: benzene and an acid chloride (or anhydride) with <b>anhydrous AlCl₃</b>. The electrophile is the acylium ion, RC≡O⁺. Benzene with ethanoyl chloride gives acetophenone; with benzoyl chloride it gives benzophenone. The reaction works only with benzene and activated benzene derivatives; deactivated rings such as nitrobenzene do not react. The product ketone is itself deactivated, so a second acyl group does not go in.</p>',
        f: [
          ['Etard reaction', 'C₆H₅CH₃ + CrO₂Cl₂ (in CS₂) → Etard complex → (H₃O⁺) C₆H₅CHO'],
          ['CrO₃ in acetic anhydride', 'C₆H₅CH₃ → C₆H₅CH(OCOCH₃)₂ (benzylidene diacetate) → (H₃O⁺) C₆H₅CHO'],
          ['Commercial benzaldehyde', 'C₆H₅CH₃ → (Cl₂, hν) C₆H₅CHCl₂ → (H₂O, 373 K) C₆H₅CHO'],
          ['Gattermann-Koch', 'C₆H₆ + CO + HCl, anhydrous AlCl₃/CuCl → C₆H₅CHO'],
          ['Friedel-Crafts acylation', 'C₆H₆ + RCOCl, anhydrous AlCl₃ → C₆H₅COR + HCl; electrophile RC≡O⁺'],
          ['Over-oxidation', 'C₆H₅CH₃ + KMnO₄ (strong) → C₆H₅COOH: the reason controlled methods are needed']
        ],
        rx: [
          ['C₆H₅CH₃ + 2Cl₂ → C₆H₅CHCl₂ + 2HCl', 'Side-chain chlorination of boiling toluene in sunlight (free radical)'],
          ['C₆H₅CHCl₂ + H₂O → C₆H₅CHO + 2HCl', 'Hydrolysis of benzal chloride at about 373 K (commercial method)'],
          ['C₆H₆ + CO → C₆H₅CHO', 'Gattermann-Koch reaction: HCl, anhydrous AlCl₃ and a little CuCl'],
          ['C₆H₆ + CH₃COCl → C₆H₅COCH₃ + HCl', 'Friedel-Crafts acylation, anhydrous AlCl₃: acetophenone'],
          ['C₆H₆ + C₆H₅COCl → C₆H₅COC₆H₅ + HCl', 'Friedel-Crafts acylation, anhydrous AlCl₃: benzophenone']
        ],
        der: [
          {
            kind: 'Preparation', h: 'Benzaldehyde from toluene by the Etard reaction',
            steps: [
              'Dissolve toluene in carbon disulphide (or CCl₄) and add a solution of <b>chromyl chloride, CrO₂Cl₂</b>.',
              'The methyl group is attacked and a brown, insoluble <b>chromium complex (the Etard complex)</b> separates. In this complex the side-chain carbon is held at the oxidation level of an aldehyde.',
              'Filter the complex and <b>hydrolyse it with water (dilute acid)</b>. Benzaldehyde is released.',
              'Because the aldehyde is locked in the complex until hydrolysis, it is <b>not oxidised further</b> to benzoic acid, which is what KMnO₄ would give.'
            ],
            res: 'C₆H₅CH₃ → (CrO₂Cl₂, CS₂) Etard complex → (H₃O⁺) C₆H₅CHO'
          },
          {
            kind: 'Process', h: 'Commercial manufacture of benzaldehyde from toluene',
            steps: [
              'Chlorine is passed into <b>boiling toluene in sunlight</b> (no Lewis acid, so the ring is not attacked). Free-radical substitution replaces side-chain hydrogens.',
              'Chlorination is stopped at the dichloro stage: C₆H₅CH₃ + 2Cl₂ → C₆H₅CHCl₂ + 2HCl. The product is <b>benzal chloride</b> (benzylidene chloride).',
              'Benzal chloride is heated with water at about 373 K (an alkali such as Ca(OH)₂ may be used to take up the HCl). Both Cl atoms are replaced by OH, giving the gem-diol C₆H₅CH(OH)₂.',
              'Two OH groups on one carbon are unstable: the gem-diol loses water to give <b>benzaldehyde</b>.'
            ],
            res: 'C₆H₅CH₃ → C₆H₅CHCl₂ → [C₆H₅CH(OH)₂] → C₆H₅CHO + H₂O'
          }
        ],
        ex: [
          ['Convert benzene into acetophenone and acetophenone into ethylbenzene. Name each reaction.', 'Benzene + CH₃COCl, anhydrous AlCl₃ → <b>C₆H₅COCH₃</b> + HCl (Friedel-Crafts acylation).<br>C₆H₅COCH₃ + 4[H] → (Zn-Hg, conc. HCl, heat) <b>C₆H₅CH₂CH₃</b> + H₂O (Clemmensen reduction).<br>This two-step route gives a clean straight-chain alkylbenzene, which direct Friedel-Crafts alkylation often does not.'],
          ['Why is benzaldehyde not made by oxidising toluene with KMnO₄?', 'KMnO₄ is a strong oxidant: it oxidises the whole side chain to –COOH, giving benzoic acid. Benzaldehyde is itself easily oxidised, so it cannot survive. Controlled methods (chromyl chloride, CrO₃ in acetic anhydride) hold the aldehyde as a complex or as benzylidene diacetate until hydrolysis.']
        ],
        rules: [['Friedel-Crafts acylation needs an activated or plain benzene ring.', 'Nitrobenzene, benzoic acid and other strongly deactivated rings do not react.'], ['Side-chain chlorination needs light and heat, ring chlorination needs a Lewis acid.', 'Cl₂ in sunlight on boiling toluene gives benzal chloride; Cl₂ with FeCl₃ in the cold would chlorinate the ring.']],
        hooks: [['“Etard: chromyl chloride stops at CHO”', 'CrO₂Cl₂ in CS₂, then water.'], ['“Gattermann-Koch: CO + HCl = HCOCl”', 'Carbon monoxide and HCl act like formyl chloride on benzene.']],
        mist: ['Writing Friedel-Crafts acylation without “anhydrous” AlCl₃. Water destroys the catalyst.', 'Confusing the Etard reaction (CrO₂Cl₂) with the Gattermann-Koch reaction (CO, HCl).', 'Saying Gattermann-Koch works on nitrobenzene. Like other Friedel-Crafts reactions, it fails on deactivated rings.'],
        board: 'Etard reaction and Gattermann-Koch reaction are classic 2-mark questions (“Write a note on ...”). Friedel-Crafts acylation turns up in conversions (benzene to acetophenone, benzaldehyde to benzophenone) and in identify-A-to-E chains.',
        ask: ['1 mark: the reagent in the Etard reaction', '2 marks: what is the Gattermann-Koch reaction?', '3 marks: how is benzaldehyde manufactured from toluene?']
      },
      {
        id: 'nucadd', icon: '🎯', name: 'Nucleophilic addition: HCN, NaHSO₃, Grignard and alcohols', sec: '12.5 (A, items 1 to 3)',
        idea: '<p>The typical reaction of the carbonyl group is <b>nucleophilic addition</b>. A nucleophile attacks the δ+ carbon; the π electrons of C=O move onto oxygen, giving a <b>tetrahedral alkoxide ion</b> in which the carbon has changed from <b>sp² to sp³</b>. The alkoxide then takes up a proton. The first step is the slow, rate-deciding step.</p><p><b>Aldehydes are more reactive than ketones</b>, for two reasons:</p><ul><li><b>Electronic (+I effect):</b> alkyl groups push electrons towards the carbonyl carbon and reduce its δ+ charge. A ketone has two alkyl groups, an aldehyde one, methanal none.</li><li><b>Steric:</b> two groups round the carbon crowd the incoming nucleophile and the tetrahedral product more than one group and a small hydrogen do.</li></ul><p>So the order is HCHO > CH₃CHO > CH₃COCH₃. Aromatic aldehydes and ketones are less reactive than aliphatic ones, because the ring releases electrons to the carbonyl carbon by resonance.</p><p><b>1. HCN: cyanohydrins.</b> HCN adds slowly on its own; a trace of base speeds it up by making CN⁻, the real nucleophile. The product is a <b>cyanohydrin</b>, which carries one more carbon. Acid hydrolysis turns the –CN into –COOH (an α-hydroxy acid such as lactic acid); reduction turns it into –CH₂NH₂ (a hydroxy amine).</p><p><b>2. Sodium bisulphite.</b> Aldehydes and most methyl ketones add saturated NaHSO₃ to give crystalline, water-soluble <b>bisulphite addition compounds</b>. Mineral acid (or alkali) gives back the carbonyl compound, so the reaction is used to <b>separate and purify</b> aldehydes and ketones from other organic compounds. Bulky ketones do not react, for steric reasons.</p><p><b>3. Grignard reagents</b> (from Unit 11). RMgX adds R⁻ to the carbonyl carbon; hydrolysis of the magnesium alkoxide gives an alcohol. Methanal gives a <b>primary</b> alcohol, any other aldehyde a <b>secondary</b> alcohol, a ketone a <b>tertiary</b> alcohol. This builds a new C–C bond.</p><p><b>4. Alcohols: hemiacetals and acetals.</b> In the presence of dry HCl, an aldehyde adds one molecule of alcohol to give an unstable <b>hemiacetal</b>, which reacts with a second molecule to give an <b>acetal</b> (a gem-diether) and water. Ethanal and two molecules of methanol give 1,1-dimethoxyethane. Ketones react poorly with simple alcohols but readily with <b>ethane-1,2-diol</b> to give a cyclic ketal. Acetals are stable to bases and are hydrolysed back by aqueous acid, so they are used to <b>protect</b> a carbonyl group during a synthesis.</p>',
        fig: FIG_NUC, cap: 'The nucleophile adds to the δ+ carbon while the π electrons move onto oxygen (slow step); the alkoxide ion then takes up a proton (fast step). The carbon changes from sp² (planar) to sp³ (tetrahedral).',
        f: [
          ['General change', 'R₂C=O + H–Nu → R₂C(OH)Nu; carbon goes from sp² to sp³'],
          ['Reactivity', 'HCHO > CH₃CHO > CH₃COCH₃ > C₆H₅COCH₃ > C₆H₅COC₆H₅ (electronic and steric reasons)'],
          ['Cyanohydrin', 'R₂C=O + HCN → R₂C(OH)CN (base catalyst); one more carbon in the chain'],
          ['Bisulphite compound', 'R₂C=O + NaHSO₃ → R₂C(OH)SO₃Na; crystalline; acid or alkali regenerates the carbonyl compound'],
          ['Grignard', 'HCHO → 1° alcohol; RCHO → 2° alcohol; R₂CO → 3° alcohol (after H₃O⁺)'],
          ['Acetal', 'RCHO + 2R′OH ⇌ RCH(OR′)₂ + H₂O (dry HCl); hemiacetal RCH(OH)OR′ is the intermediate']
        ],
        rx: [
          ['CH₃CHO + HCN → CH₃CH(OH)CN', 'Base catalyst (trace of OH⁻ or KCN): ethanal cyanohydrin, 2-hydroxypropanenitrile'],
          ['CH₃CH(OH)CN + 2H₂O + H⁺ → CH₃CH(OH)COOH + NH₄⁺', 'Acid hydrolysis: lactic acid (2-hydroxypropanoic acid)'],
          ['CH₃COCH₃ + HCN → (CH₃)₂C(OH)CN', 'Acetone cyanohydrin, 2-hydroxy-2-methylpropanenitrile'],
          ['CH₃COCH₃ + NaHSO₃ → (CH₃)₂C(OH)SO₃Na', 'Bisulphite addition compound (white crystals); used to purify the ketone'],
          ['HCHO + CH₃MgBr → CH₃CH₂OMgBr; then + H₂O → CH₃CH₂OH + Mg(OH)Br', 'Grignard addition, then hydrolysis: methanal gives a primary alcohol'],
          ['CH₃COCH₃ + CH₃MgBr → (CH₃)₃COMgBr; then + H₂O → (CH₃)₃COH + Mg(OH)Br', 'A ketone gives a tertiary alcohol (2-methylpropan-2-ol)'],
          ['CH₃CHO + 2CH₃OH ⇌ CH₃CH(OCH₃)₂ + H₂O', 'Dry HCl: 1,1-dimethoxyethane (an acetal)'],
          ['CH₃COCH₃ + HOCH₂CH₂OH ⇌ cyclic ketal (2,2-dimethyl-1,3-dioxolane) + H₂O', 'Dry HCl: protection of a ketone group']
        ],
        der: [
          {
            kind: 'Mechanism', h: 'General mechanism of nucleophilic addition to a carbonyl group',
            fig: FIG_NUC,
            steps: [
              'The carbonyl group is polar: C is δ+, O is δ−. The nucleophile (Nu⁻) approaches the carbon from above or below the plane of the planar sp² group.',
              '<b>Step 1 (slow):</b> a curly arrow from the lone pair of Nu⁻ to the carbonyl carbon forms the C–Nu bond; at the same time a second curly arrow moves the π electrons of C=O onto oxygen. A <b>tetrahedral alkoxide ion</b> forms, and the carbon changes from sp² to sp³.',
              '<b>Step 2 (fast):</b> the negatively charged oxygen takes a proton (from H–Nu, water or the acid present), giving the neutral addition product R₂C(OH)Nu.',
              'Because step 1 decides the rate, anything that makes the carbon more δ+ or less crowded (fewer or smaller alkyl groups) speeds the reaction: aldehydes react faster than ketones.'
            ],
            res: 'R₂C=O + Nu⁻ → R₂C(O⁻)Nu (slow); R₂C(O⁻)Nu + H⁺ → R₂C(OH)Nu (fast)'
          },
          {
            kind: 'Mechanism', h: 'Base-catalysed addition of HCN (formation of a cyanohydrin)',
            steps: [
              'HCN is a weak acid and CN⁻ is the real nucleophile. A trace of base produces it: <b>HCN + OH⁻ ⇌ CN⁻ + H₂O</b>.',
              '<b>Slow step:</b> CN⁻ attacks the δ+ carbonyl carbon; the π electrons move to oxygen. The tetrahedral intermediate is the alkoxide ion R₂C(O⁻)CN.',
              '<b>Fast step:</b> the alkoxide takes a proton from HCN (or water), giving the cyanohydrin R₂C(OH)CN and regenerating CN⁻ (or OH⁻), so a trace of base is enough.',
              'Without base the reaction is very slow, because HCN itself is only slightly ionised and the neutral HCN molecule is a poor nucleophile.'
            ],
            res: 'R₂C=O + HCN → (OH⁻ catalyst) R₂C(OH)CN'
          },
          {
            kind: 'Mechanism', h: 'Acid-catalysed formation of an acetal from an aldehyde and an alcohol',
            steps: [
              'H⁺ (from dry HCl) protonates the carbonyl oxygen, giving RCH=OH⁺; the carbon becomes much more electrophilic.',
              'The oxygen of an alcohol molecule (a weak nucleophile) attacks the carbon; loss of H⁺ gives the <b>hemiacetal</b> RCH(OH)OR′.',
              'The –OH of the hemiacetal is protonated and leaves as <b>water</b>, giving a carbocation RCH⁺–OR′ that is stabilised by the lone pair on the neighbouring oxygen.',
              'A second alcohol molecule attacks this cation, and loss of H⁺ gives the <b>acetal</b> RCH(OR′)₂. Every step is reversible: removing water drives it forward; excess water and acid reverse it.'
            ],
            res: 'RCHO + 2R′OH ⇌ (dry HCl) RCH(OR′)₂ + H₂O'
          }
        ],
        ex: [
          ['What is the action of HCN on (a) propanone (b) ethanal (c) 2,4-dichlorobenzaldehyde? Name the products.', 'In each case HCN adds across C=O (base catalyst) to give a cyanohydrin:<br>(a) CH₃COCH₃ + HCN → <b>(CH₃)₂C(OH)CN</b>, 2-hydroxy-2-methylpropanenitrile (acetone cyanohydrin).<br>(b) CH₃CHO + HCN → <b>CH₃CH(OH)CN</b>, 2-hydroxypropanenitrile (acetaldehyde cyanohydrin).<br>(c) Cl₂C₆H₃CHO + HCN → <b>Cl₂C₆H₃CH(OH)CN</b>, 2-(2,4-dichlorophenyl)-2-hydroxyethanenitrile.'],
          ['Convert benzaldehyde into α-hydroxyphenylacetic acid (mandelic acid).', 'C₆H₅CHO + HCN → C₆H₅CH(OH)CN (benzaldehyde cyanohydrin).<br>C₆H₅CH(OH)CN + 2H₂O + H⁺ → <b>C₆H₅CH(OH)COOH</b> + NH₄⁺ (acid hydrolysis of the nitrile).<br>The extra carbon comes from HCN.'],
          ['Ethanoic acid is converted by PCl₅ into A; A with benzene and anhydrous AlCl₃ gives B; B with CH₃MgBr followed by H₃O⁺ gives C. Identify A, B and C.', 'A: CH₃COOH + PCl₅ → <b>CH₃COCl</b> (ethanoyl chloride) + POCl₃ + HCl.<br>B: C₆H₆ + CH₃COCl → (AlCl₃) <b>C₆H₅COCH₃</b> (acetophenone) + HCl.<br>C: a ketone with a Grignard reagent gives a tertiary alcohol: C₆H₅C(OH)(CH₃)₂, <b>2-phenylpropan-2-ol</b>.']
        ],
        rules: [['Aldehydes add nucleophiles faster than ketones.', 'Methanal is the most reactive of all; aromatic carbonyl compounds are slower than aliphatic ones because the ring feeds electrons to the carbonyl carbon.'], ['A cyanohydrin has one carbon more than the carbonyl compound.', 'That is why HCN followed by hydrolysis is the way to lengthen the chain and make α-hydroxy acids.'], ['Bisulphite addition works for aldehydes and methyl ketones.', 'Ketones with two large groups (and most aromatic ketones) do not form it, for steric reasons.']],
        hooks: [['“Nu goes to C, H goes to O”', 'Every nucleophilic addition puts the nucleophile on carbon and the hydrogen on oxygen.'], ['Grignard ladder: H₂CO one, RCHO two, R₂CO three', 'Methanal, other aldehydes and ketones give 1°, 2° and 3° alcohols.']],
        mist: ['Writing HCN adding with CN on oxygen. The carbon of CN⁻ bonds to the carbonyl carbon; H goes to O.', 'Saying the addition is electrophilic because an acid catalyst is sometimes used. The key step is attack by a nucleophile on carbon.', 'Forgetting that a cyanohydrin must be hydrolysed (H₃O⁺) to become a hydroxy acid.'],
        board: 'The mechanism of nucleophilic addition (with curly arrows) is a regular 3-mark question. “Why are aldehydes more reactive than ketones?” and “What is the action of HCN on ...?” are common 2-mark questions. Cyanohydrins and Grignard steps appear in conversion and identify-A-to-C questions.',
        ask: ['1 mark: cyanohydrin formation from acetone is an example of which reaction?', '2 marks: why are aldehydes more reactive than ketones towards nucleophiles?', '3 marks: explain the mechanism of nucleophilic addition with an example'],
        lab: 'cnorder'
      },
      {
        id: 'nderiv', icon: '🧬', name: 'Ammonia and its derivatives: oximes, hydrazones, urotropine, Schiff bases', sec: '12.5 (A, items 4 to 6)',
        idea: '<p>Compounds of the type <b>H₂N–G</b> (ammonia derivatives) add to the carbonyl group, and the addition product then <b>loses a molecule of water</b>, so the overall result is C=O → C=N–G. This is called <b>addition-elimination</b> (or condensation). The reaction is carried out in weakly acidic solution: acid protonates the carbonyl oxygen and helps the final loss of water, but too much acid would protonate the nitrogen of H₂N–G and stop it acting as a nucleophile.</p><table class="oc-tbl"><tr><th>Reagent H₂N–G</th><th>Product</th><th>With propanone</th></tr><tr><td>Hydroxylamine, H₂N–OH</td><td>Oxime</td><td>(CH₃)₂C=N–OH, acetoxime</td></tr><tr><td>Hydrazine, H₂N–NH₂</td><td>Hydrazone</td><td>(CH₃)₂C=N–NH₂</td></tr><tr><td>Phenylhydrazine, H₂N–NHC₆H₅</td><td>Phenylhydrazone</td><td>(CH₃)₂C=N–NHC₆H₅</td></tr><tr><td>Semicarbazide, H₂N–NHCONH₂</td><td>Semicarbazone</td><td>(CH₃)₂C=N–NHCONH₂</td></tr><tr><td>2,4-Dinitrophenylhydrazine (Brady’s reagent)</td><td>2,4-DNP derivative</td><td>orange-yellow precipitate</td></tr></table><p>These products are crystalline solids with sharp melting points, so they are used to <b>identify</b> aldehydes and ketones. The orange-yellow precipitate with 2,4-DNP is the general test for a carbonyl group.</p><p><b>Reaction with ammonia</b> depends on the compound:</p><ul><li>Aliphatic aldehydes (except methanal) with ethereal ammonia give <b>aldimines</b>, RCH=NH (they polymerise easily).</li><li>Methanal gives a cage compound, <b>hexamethylenetetramine (urotropine)</b>, (CH₂)₆N₄. Urotropine is used as a urinary antiseptic, and its controlled nitration gives the explosive <b>RDX (cyclonite)</b>.</li><li>Propanone gives <b>diacetone amine</b>, (CH₃)₂C(NH₂)CH₂COCH₃.</li><li>Benzaldehyde gives a complex condensation product (hydrobenzamide).</li></ul><p><b>Schiff bases.</b> Aldehydes, especially aromatic ones, condense with <b>primary amines</b> (aliphatic or aromatic) in the presence of a little acid to give imines R–CH=N–R′, called <b>Schiff bases</b>. Benzaldehyde and aniline give benzylideneaniline, C₆H₅CH=N–C₆H₅.</p>',
        f: [
          ['Overall change', 'R₂C=O + H₂N–G → R₂C=N–G + H₂O (addition, then elimination of water)'],
          ['Oxime', 'with NH₂OH: R₂C=N–OH'],
          ['Hydrazone and phenylhydrazone', 'with NH₂NH₂: R₂C=N–NH₂; with C₆H₅NHNH₂: R₂C=N–NHC₆H₅'],
          ['Semicarbazone', 'with NH₂NHCONH₂: R₂C=N–NHCONH₂ (only the free NH₂ next to NH reacts)'],
          ['Urotropine', '6HCHO + 4NH₃ → (CH₂)₆N₄ + 6H₂O; urinary antiseptic; nitration gives RDX'],
          ['Schiff base', 'ArCHO + R′NH₂ → ArCH=N–R′ + H₂O (acid catalyst)'],
          ['Best pH', 'weakly acidic (about pH 4 to 5): enough H⁺ to activate C=O, not so much that the amine is protonated']
        ],
        rx: [
          ['CH₃COCH₃ + NH₂OH → (CH₃)₂C=NOH + H₂O', 'Propanone oxime (acetoxime); weakly acidic medium'],
          ['CH₃CHO + NH₂NH₂ → CH₃CH=NNH₂ + H₂O', 'Ethanal hydrazone'],
          ['C₆H₅CHO + C₆H₅NHNH₂ → C₆H₅CH=NNHC₆H₅ + H₂O', 'Benzaldehyde phenylhydrazone'],
          ['CH₃COCH₃ + NH₂NHCONH₂ → (CH₃)₂C=NNHCONH₂ + H₂O', 'Propanone semicarbazone'],
          ['CH₃CHO + NH₃ → CH₃CH=NH + H₂O', 'Ethereal ammonia: acetaldimine'],
          ['6HCHO + 4NH₃ → (CH₂)₆N₄ + 6H₂O', 'Hexamethylenetetramine (urotropine)'],
          ['2CH₃COCH₃ + NH₃ → (CH₃)₂C(NH₂)CH₂COCH₃ + H₂O', 'Diacetone amine'],
          ['C₆H₅CHO + C₆H₅NH₂ → C₆H₅CH=NC₆H₅ + H₂O', 'Schiff base: benzylideneaniline (acid catalyst)']
        ],
        der: [
          {
            kind: 'Mechanism', h: 'Addition-elimination of an ammonia derivative H₂N–G (acid catalysed)',
            steps: [
              'In weakly acidic solution H⁺ protonates the carbonyl oxygen: R₂C=O + H⁺ ⇌ R₂C=OH⁺. The carbon becomes more strongly δ+.',
              'The lone pair on the nitrogen of H₂N–G attacks the carbonyl carbon (<b>addition</b>). Loss of H⁺ from nitrogen gives the neutral addition product R₂C(OH)–NH–G, a carbinolamine.',
              'The –OH group is protonated (–OH₂⁺) and leaves as a molecule of <b>water</b>; the nitrogen lone pair forms the C=N bond (<b>elimination</b>).',
              'Loss of H⁺ from nitrogen gives the final product R₂C=N–G (oxime, hydrazone, semicarbazone ...). If the medium is too acidic, H₂N–G is protonated to H₃N⁺–G, which has no free lone pair, and the reaction slows down.'
            ],
            res: 'R₂C=O + H₂N–G → R₂C(OH)NH–G → R₂C=N–G + H₂O'
          }
        ],
        ex: [
          ['Ethene is ozonised and the product, after treatment with zinc and water, is warmed with ammonia. Identify the products.', 'Ozonolysis: CH₂=CH₂ → (O₃, then Zn/H₂O) <b>2HCHO</b> (methanal, X).<br>Methanal with ammonia: 6HCHO + 4NH₃ → <b>(CH₂)₆N₄</b> + 6H₂O, hexamethylenetetramine or urotropine (Y).'],
          ['Write the structures and names of the products of ethanal with (a) hydroxylamine (b) phenylhydrazine (c) semicarbazide.', '(a) CH₃CH=N–OH, <b>ethanal oxime</b> (acetaldoxime).<br>(b) CH₃CH=N–NHC₆H₅, <b>ethanal phenylhydrazone</b>.<br>(c) CH₃CH=N–NHCONH₂, <b>ethanal semicarbazone</b>.<br>Each forms with loss of one H₂O.']
        ],
        rules: [['Addition is followed by loss of water.', 'With ammonia derivatives the product has C=N, not C(OH)NH; write H₂O on the product side.'], ['Methanal and ammonia do not give an aldimine.', 'Six HCHO and four NH₃ give the cage compound urotropine; propanone gives diacetone amine.']],
        hooks: [['“OX HY PH SEMI”', 'Hydroxylamine → oxime, hydrazine → hydrazone, phenylhydrazine → phenylhydrazone, semicarbazide → semicarbazone.'], ['6 and 4 make urotropine', '6HCHO + 4NH₃ → (CH₂)₆N₄ + 6H₂O.']],
        mist: ['Forgetting the water in the equation, or writing the product as an addition compound with OH still present.', 'Writing urotropine as CH₂=NH. Methanal gives the cage (CH₂)₆N₄.', 'Joining the carbonyl carbon to the wrong nitrogen of semicarbazide. Only the terminal NH₂ of the –NHNH₂ end reacts.'],
        board: 'One-mark MCQs ask which reagent gives addition followed by elimination, or the product of methanal with ammonia (urotropine, with its uses). Two-mark questions ask for a Schiff base or the reactions of propanone with the ammonia derivatives.',
        ask: ['1 mark: the product of methanal with ammonia', '2 marks: what is a Schiff base? Give an example', '3 marks: write the reactions of propanone with hydroxylamine, hydrazine and phenylhydrazine']
      },
      {
        id: 'redox', icon: '⚗️', name: 'Oxidation, reduction and the haloform reaction', sec: '12.5 (B, C and D)',
        idea: '<p><b>Oxidation.</b> Aldehydes are oxidised easily, because the carbonyl carbon carries a hydrogen. Acidified K₂Cr₂O₇, acidic or alkaline KMnO₄ or chromic oxide turn an aldehyde into the <b>carboxylic acid with the same number of carbon atoms</b>. Even mild oxidants (Tollens’, Fehling’s) work, which is the basis of the tests in 12.6.</p><p><b>Ketones resist oxidation</b>, since a C–C bond must be broken. Under drastic conditions (conc. HNO₃, KMnO₄/H⁺, K₂Cr₂O₇/H⁺) the C–C bond next to the C=O breaks and a mixture of acids with <b>fewer carbon atoms</b> forms. <b>Popoff’s rule:</b> in the oxidation of an unsymmetrical ketone, the keto group stays with the <b>smaller</b> alkyl group (the bond on the side of the larger group is the one that breaks).</p><p><b>Reduction to alcohols.</b> LiAlH₄ or NaBH₄ (or H₂ with Ni, Pt or Pd) reduce aldehydes to <b>primary</b> and ketones to <b>secondary</b> alcohols. LiAlH₄ and NaBH₄ deliver hydride (H⁻) to the carbonyl carbon, so they do not touch an isolated C=C or a benzene ring; with an α,β-unsaturated carbonyl compound LiAlH₄ reduces only the C=O.</p><p><b>Reduction to hydrocarbons</b> (C=O → CH₂):</p><ul><li><b>Clemmensen reduction:</b> heat with <b>zinc amalgam and conc. HCl</b>. Suitable for compounds stable to acid.</li><li><b>Wolff-Kishner reduction:</b> the carbonyl compound is converted into its <b>hydrazone</b> with hydrazine; heating the hydrazone with a strong base (<b>sodium ethoxide</b> in the TN book; KOH in ethylene glycol is also common) gives the hydrocarbon and N₂. Suitable for compounds stable to base.</li></ul><p><b>Pinacol formation.</b> Ketones reduced with <b>magnesium amalgam and water</b> couple to give symmetrical 1,2-diols (pinacols): propanone gives 2,3-dimethylbutane-2,3-diol.</p><p><b>Haloform reaction.</b> Ethanal and methyl ketones (compounds with the <b>CH₃CO–</b> group) react with a halogen in alkali (NaOX, i.e. X₂ + NaOH) to give the <b>haloform</b> CHX₃ and the salt of an acid with one carbon fewer. With iodine the yellow precipitate of <b>iodoform</b>, CHI₃, with its typical smell, is the <b>iodoform test</b>. Alcohols with the CH₃CH(OH)– group (ethanol, propan-2-ol) also give it, because the reagent first oxidises them to CH₃CO– compounds.</p>',
        f: [
          ['Aldehyde oxidation', 'RCHO + [O] → RCOOH (same carbon count); K₂Cr₂O₇/H⁺, KMnO₄, CrO₃'],
          ['Ketone oxidation', 'drastic conditions only; C–C cleavage gives acids with fewer carbons'],
          ['Popoff’s rule', 'the keto group stays with the smaller alkyl group during cleavage'],
          ['To alcohols', 'LiAlH₄, NaBH₄ or H₂/Ni: RCHO → RCH₂OH (1°), R₂CO → R₂CHOH (2°)'],
          ['Clemmensen', 'C=O → CH₂ with Zn-Hg and conc. HCl (acid conditions)'],
          ['Wolff-Kishner', 'C=O → C=N–NH₂ → CH₂ + N₂ with NH₂NH₂, then C₂H₅ONa (or KOH) and heat (base conditions)'],
          ['Pinacol', '2R₂CO → R₂C(OH)–C(OH)R₂ with Mg-Hg and H₂O'],
          ['Haloform', 'CH₃COR + 3X₂ + 4NaOH → CHX₃ + RCOONa + 3NaX + 3H₂O']
        ],
        rx: [
          ['CH₃CHO + [O] → CH₃COOH', 'K₂Cr₂O₇/H⁺ or KMnO₄: ethanal to ethanoic acid'],
          ['CH₃COCH₂CH₃ + 3[O] → 2CH₃COOH', 'Strong oxidation of butanone (KMnO₄/H⁺, heat); by Popoff’s rule the C=O stays with the CH₃ side'],
          ['CH₃COCH₃ + 2[H] → CH₃CH(OH)CH₃', 'LiAlH₄ or NaBH₄ (or H₂/Ni): propanone to propan-2-ol'],
          ['CH₃COCH₃ + 4[H] → CH₃CH₂CH₃ + H₂O', 'Clemmensen reduction: Zn-Hg, conc. HCl, heat'],
          ['(CH₃)₂C=O + NH₂NH₂ → (CH₃)₂C=NNH₂ + H₂O; (CH₃)₂C=NNH₂ → CH₃CH₂CH₃ + N₂', 'Wolff-Kishner reduction: hydrazone, then sodium ethoxide and heat'],
          ['2CH₃COCH₃ + 2[H] → (CH₃)₂C(OH)C(OH)(CH₃)₂', 'Mg-Hg and H₂O: pinacol (2,3-dimethylbutane-2,3-diol)'],
          ['CH₃COCH₃ + 3I₂ + 4NaOH → CHI₃ + CH₃COONa + 3NaI + 3H₂O', 'Iodoform reaction: yellow precipitate of CHI₃'],
          ['CH₃CHO + 3I₂ + 4NaOH → CHI₃ + HCOONa + 3NaI + 3H₂O', 'Ethanal is the only aldehyde that gives the iodoform test']
        ],
        der: [
          {
            kind: 'Mechanism', h: 'The haloform reaction of a methyl ketone (iodoform from propanone)',
            steps: [
              'OH⁻ removes an <b>α-hydrogen</b> from the CH₃ next to C=O, giving a resonance-stabilised enolate ion: CH₃COCH₃ + OH⁻ → CH₃COCH₂⁻ + H₂O.',
              'The enolate attacks a molecule of iodine: CH₃COCH₂⁻ + I₂ → CH₃COCH₂I + I⁻. Each iodine pulls electrons away and makes the remaining α-hydrogens <b>more acidic</b>, so the same CH₃ is iodinated twice more, quickly: CH₃COCI₃.',
              'OH⁻ now adds to the carbonyl carbon (nucleophilic addition), giving a tetrahedral alkoxide.',
              'The C=O re-forms and expels <b>CI₃⁻</b>, a good leaving group here because three iodine atoms stabilise its negative charge. The other product is CH₃COOH.',
              'A proton passes from CH₃COOH to CI₃⁻ (acid-base reaction): <b>CHI₃</b> (iodoform, yellow precipitate) and CH₃COO⁻ (as CH₃COONa).'
            ],
            res: 'CH₃COCH₃ + 3I₂ + 4NaOH → CHI₃ + CH₃COONa + 3NaI + 3H₂O'
          }
        ],
        ex: [
          ['A compound A (C₅H₁₀O) forms a bisulphite addition compound and gives a positive iodoform test, but does not reduce Fehling’s solution. Identify A and write the iodoform reaction.', 'Bisulphite adduct: A is an aldehyde or a (methyl) ketone. No Fehling: not an aliphatic aldehyde, so a ketone. Iodoform positive: it has CH₃CO–. So A is a methyl ketone C₃H₇COCH₃: <b>pentan-2-one</b>, CH₃COCH₂CH₂CH₃ (the textbook answer; 3-methylbutan-2-one would also fit these three tests).<br>CH₃COCH₂CH₂CH₃ + 3I₂ + 4NaOH → CHI₃ + CH₃CH₂CH₂COONa + 3NaI + 3H₂O.'],
          ['Convert (a) propanone into propane by two different methods (b) propanal into propan-1-ol.', '(a) Clemmensen: CH₃COCH₃ + 4[H] → (Zn-Hg, conc. HCl) CH₃CH₂CH₃ + H₂O.<br>Wolff-Kishner: CH₃COCH₃ + NH₂NH₂ → (CH₃)₂C=NNH₂ + H₂O; then (CH₃)₂C=NNH₂ → (C₂H₅ONa, heat) CH₃CH₂CH₃ + N₂.<br>(b) CH₃CH₂CHO + 2[H] → (NaBH₄ or LiAlH₄) <b>CH₃CH₂CH₂OH</b>.'],
          ['Which of these give the iodoform test: ethanol, methanol, propan-2-ol, pentan-3-one, acetophenone, ethanal?', 'Positive: <b>ethanol</b> (oxidised to CH₃CHO), <b>propan-2-ol</b> (oxidised to CH₃COCH₃), <b>acetophenone</b> (C₆H₅COCH₃), <b>ethanal</b>.<br>Negative: methanol (no CH₃ next to the C–OH carbon) and pentan-3-one (CH₃CH₂COCH₂CH₃ has no CH₃CO– group).']
        ],
        rules: [['Aldehydes oxidise without losing carbon; ketones lose carbon when forced.', 'That difference is the chemical basis of every test that separates aldehydes from ketones.'], ['Clemmensen in acid, Wolff-Kishner in base.', 'Choose Wolff-Kishner when the molecule has an acid-sensitive group, and Clemmensen when it has a base-sensitive one.'], ['Iodoform needs CH₃CO– or CH₃CH(OH)–.', 'Methanal, methanol, pentan-3-one and benzaldehyde do not give it.']],
        hooks: [['“Clemmensen: Clean acid; Wolff-Kishner: Kind base”', 'Zn-Hg/conc. HCl, or hydrazine then strong base: both turn C=O into CH₂.'], ['Popoff keeps the keto with the small one', 'The carbonyl carbon ends up in the acid from the smaller alkyl group.']],
        mist: ['Saying NaBH₄ reduces C=C double bonds. It reduces only the C=O.', 'Writing iodoform as CH₃I. Iodoform is CHI₃.', 'Saying all ketones give the iodoform test. Only methyl ketones do.', 'Writing NH₃ as a product of Wolff-Kishner reduction. The nitrogen leaves as N₂.'],
        board: 'Clemmensen and Wolff-Kishner reductions are frequent 2-mark questions and steps in conversions. The iodoform test appears in Part I and in identify-A questions (“A gives a yellow precipitate with I₂ and NaOH”). Popoff’s rule and pinacol formation give occasional 2-mark questions.',
        ask: ['1 mark: the reagent for Clemmensen reduction', '2 marks: state Popoff’s rule with an example', '3 marks: explain the iodoform reaction with an equation; which alcohols give it?'],
        lab: 'rxsort'
      },
      {
        id: 'aldol', icon: '🔗', name: 'Aldol, crossed aldol and Claisen-Schmidt condensation', sec: '12.5 (E), with Claisen-Schmidt from 12.5 (F)',
        idea: '<p>A hydrogen on the carbon next to C=O (an <b>α-hydrogen</b>) is weakly acidic, because the anion left behind is stabilised by resonance with the C=O group (the <b>enolate ion</b>). This gives aldehydes and ketones a second family of reactions, in which a new <b>C–C bond</b> forms.</p><p><b>Aldol condensation.</b> Two molecules of an aldehyde or ketone that has α-hydrogens combine in the presence of <b>dilute alkali (NaOH, KOH, Ba(OH)₂)</b> to give a <b>β-hydroxy aldehyde (aldol)</b> or a <b>β-hydroxy ketone (ketol)</b>. On heating, especially with acid, the product loses water to give an <b>α,β-unsaturated</b> aldehyde or ketone. Ethanal gives 3-hydroxybutanal (acetaldol), then but-2-enal (crotonaldehyde). Propanone gives 4-hydroxy-4-methylpentan-2-one (diacetone alcohol), then 4-methylpent-3-en-2-one (mesityl oxide).</p><p>The mechanism has three steps (figure): OH⁻ removes an α-hydrogen to form a carbanion; the carbanion adds to the carbonyl carbon of a second molecule; water protonates the alkoxide. The alkali is not used up.</p><p><b>Crossed aldol condensation</b> is an aldol reaction between two <b>different</b> carbonyl compounds. If both have α-hydrogens, each can act as the carbanion donor and as the acceptor, so <b>four products</b> form (two self, two crossed) and the mixture is hard to separate; the TN book notes that such a crossed aldol is not of much use.</p><p><b>Claisen-Schmidt condensation.</b> The crossed aldol becomes useful when one partner has <b>no α-hydrogen</b> and can only accept. Benzaldehyde with ethanal or a methyl ketone in <b>dilute alkali at room temperature</b> gives an α,β-unsaturated product directly, because the double bond is conjugated with the benzene ring. Benzaldehyde and ethanal give <b>cinnamaldehyde</b> (3-phenylprop-2-enal); benzaldehyde and propanone give <b>benzalacetone</b> (4-phenylbut-3-en-2-one), and with two molecules of benzaldehyde, dibenzalacetone.</p>',
        fig: FIG_ALDOL, cap: 'The aldol reaction of ethanal: an α-hydrogen is removed (step 1), the carbanion adds to a second molecule (step 2), and water protonates the alkoxide (step 3). Heating the aldol removes water to give but-2-enal.',
        f: [
          ['Condition for aldol', 'At least one α-hydrogen; dilute NaOH, KOH or Ba(OH)₂'],
          ['Aldol from ethanal', '2CH₃CHO ⇌ CH₃CH(OH)CH₂CHO (3-hydroxybutanal) → CH₃CH=CHCHO (but-2-enal) + H₂O'],
          ['Ketol from propanone', '2CH₃COCH₃ ⇌ (CH₃)₂C(OH)CH₂COCH₃ (diacetone alcohol) → (CH₃)₂C=CHCOCH₃ (mesityl oxide) + H₂O'],
          ['Crossed aldol', 'two different carbonyl compounds; both with α-H gives four products'],
          ['Claisen-Schmidt', 'ArCHO + CH₃CHO or CH₃COR, dilute alkali, room temperature → ArCH=CHCHO or ArCH=CHCOR'],
          ['Why α-H is acidic', 'the carbanion is stabilised by resonance: ⁻CH₂–CH=O ↔ CH₂=CH–O⁻']
        ],
        rx: [
          ['2CH₃CHO ⇌ CH₃CH(OH)CH₂CHO', 'Dilute NaOH, warm: aldol (3-hydroxybutanal)'],
          ['CH₃CH(OH)CH₂CHO → CH₃CH=CHCHO + H₂O', 'Heat (acid): crotonaldehyde (but-2-enal)'],
          ['2CH₃COCH₃ ⇌ (CH₃)₂C(OH)CH₂COCH₃', 'Ba(OH)₂: diacetone alcohol (4-hydroxy-4-methylpentan-2-one)'],
          ['(CH₃)₂C(OH)CH₂COCH₃ → (CH₃)₂C=CHCOCH₃ + H₂O', 'Heat with acid (I₂ or H⁺): mesityl oxide'],
          ['C₆H₅CHO + CH₃CHO → C₆H₅CH=CHCHO + H₂O', 'Claisen-Schmidt: dilute NaOH, room temperature; cinnamaldehyde'],
          ['C₆H₅CHO + CH₃COCH₃ → C₆H₅CH=CHCOCH₃ + H₂O', 'Claisen-Schmidt: benzalacetone (4-phenylbut-3-en-2-one)'],
          ['2C₆H₅CHO + CH₃COCH₃ → C₆H₅CH=CHCOCH=CHC₆H₅ + 2H₂O', 'Excess benzaldehyde: dibenzalacetone']
        ],
        der: [
          {
            kind: 'Mechanism', h: 'Mechanism of the aldol condensation of ethanal',
            fig: FIG_ALDOL,
            steps: [
              '<b>Step 1: formation of the carbanion.</b> OH⁻ removes an α-hydrogen from ethanal: HO⁻ + H–CH₂CHO ⇌ ⁻CH₂CHO + H₂O. The carbanion is stabilised by resonance with the C=O group (⁻CH₂–CH=O ↔ CH₂=CH–O⁻, the enolate ion).',
              '<b>Step 2: nucleophilic addition.</b> The carbanion attacks the δ+ carbonyl carbon of a second ethanal molecule; the π electrons move onto oxygen. A new C–C bond and an alkoxide ion form: CH₃CH(O⁻)CH₂CHO.',
              '<b>Step 3: protonation.</b> The alkoxide takes a proton from water: CH₃CH(O⁻)CH₂CHO + H₂O → CH₃CH(OH)CH₂CHO + OH⁻. OH⁻ is regenerated, so it acts as a catalyst.',
              '<b>Dehydration.</b> On heating with acid, the aldol loses water between the OH on the β-carbon and an H on the α-carbon, giving the conjugated α,β-unsaturated aldehyde CH₃CH=CHCHO.'
            ],
            res: '2CH₃CHO → (dil. NaOH) CH₃CH(OH)CH₂CHO → (heat, H⁺) CH₃CH=CHCHO + H₂O'
          }
        ],
        ex: [
          ['Which of these undergo aldol condensation: methanal, ethanal, benzaldehyde, propanone, 2,2-dimethylpropanal, phenylethanal (C₆H₅CH₂CHO)? Give reasons.', 'Count α-hydrogens.<br>Aldol: <b>ethanal</b> (3 α-H), <b>propanone</b> (6 α-H), <b>phenylethanal</b> (2 α-H on the CH₂).<br>No aldol: methanal (no α-carbon), benzaldehyde (the α-carbon is a ring carbon with no H), 2,2-dimethylpropanal (the α-carbon carries three CH₃ groups and no H). These three undergo the Cannizzaro reaction instead.'],
          ['Ethanoic acid is converted by SOCl₂ into A, which with H₂ over Pd/BaSO₄ gives B. B warmed with dilute NaOH gives C, which on heating gives D. Identify A to D.', 'A: CH₃COOH + SOCl₂ → <b>CH₃COCl</b> (ethanoyl chloride) + SO₂ + HCl.<br>B: Rosenmund reduction → <b>CH₃CHO</b> (ethanal).<br>C: aldol condensation → <b>CH₃CH(OH)CH₂CHO</b> (3-hydroxybutanal).<br>D: dehydration → <b>CH₃CH=CHCHO</b> (but-2-enal, crotonaldehyde).'],
          ['Give the main product of the condensation of benzaldehyde with propanone in dilute alkali.', 'Only propanone has α-hydrogens, so its carbanion adds to benzaldehyde, and the product dehydrates at once because the new C=C is conjugated with the ring:<br>C₆H₅CHO + CH₃COCH₃ → <b>C₆H₅CH=CHCOCH₃</b> + H₂O, benzalacetone (4-phenylbut-3-en-2-one). With excess benzaldehyde both CH₃ groups react, giving dibenzalacetone, C₆H₅CH=CHCOCH=CHC₆H₅.']
        ],
        rules: [['No α-hydrogen, no aldol.', 'HCHO, C₆H₅CHO and (CH₃)₃CCHO cannot form the carbanion; with concentrated alkali they give the Cannizzaro reaction.'], ['Dilute alkali for aldol, concentrated alkali for Cannizzaro.', 'An aldehyde with α-H still gives aldol chemistry in concentrated alkali, never Cannizzaro.'], ['In a crossed aldol, the partner without α-H is always the acceptor.', 'That is why benzaldehyde gives one clean Claisen-Schmidt product.']],
        hooks: [['“Count the α-H first”', 'It decides aldol or Cannizzaro in every question.'], ['Aldol = ALDehyde + alcOHoL', 'The product has both groups: a β-hydroxy aldehyde.']],
        mist: ['Putting the OH on the α-carbon. The OH of an aldol is on the β-carbon (3-hydroxybutanal).', 'Writing the Cannizzaro reaction for ethanal. Ethanal has α-hydrogens, so it gives aldol.', 'Forgetting the dehydration step when the question says “condensation” and “heat”.', 'Saying crossed aldol between two enolisable aldehydes gives one product. It gives a mixture of four.'],
        board: 'The aldol mechanism is one of the three mechanisms most often asked (3 or 5 marks). Questions also ask what aldol condensation is, the product of benzaldehyde with acetone, and why benzaldehyde does not undergo aldol condensation.',
        ask: ['1 mark: which compound does not undergo aldol condensation?', '2 marks: what is Claisen-Schmidt condensation?', '5 marks: explain aldol condensation with mechanism; write the crossed aldol reaction']
      },
      {
        id: 'benz', icon: '🌸', name: 'Cannizzaro, benzoin, Perkin and Knoevenagel: reactions of benzaldehyde', sec: '12.5 (F)',
        idea: '<p>Benzaldehyde has no α-hydrogen, so it cannot give the aldol reaction. It has its own set of reactions, which the TN book lists separately.</p><p><b>1. Cannizzaro reaction.</b> Aldehydes <b>without α-hydrogen</b> (HCHO, C₆H₅CHO, (CH₃)₃CCHO) undergo <b>disproportionation</b> when treated with <b>concentrated (50%) aqueous or alcoholic alkali</b>: one molecule is <b>oxidised</b> to the carboxylate salt and the other <b>reduced</b> to the alcohol. Benzaldehyde gives sodium benzoate and benzyl alcohol. The mechanism has three steps: OH⁻ adds to the carbonyl carbon; the adduct transfers a <b>hydride ion (H⁻)</b> to a second aldehyde molecule (the slow step); a final proton transfer gives the alcohol and the carboxylate.</p><p><b>Crossed Cannizzaro reaction</b> is between two different aldehydes, neither with α-H. The <b>more reactive aldehyde is oxidised</b> and the less reactive one reduced. With methanal and benzaldehyde, methanal (the more reactive) is oxidised to sodium formate and benzaldehyde is reduced to benzyl alcohol, a useful way to make the alcohol.</p><p><b>2. Benzoin condensation.</b> Aromatic aldehydes heated with <b>aqueous ethanolic KCN</b> form α-hydroxy ketones: two benzaldehyde molecules give <b>benzoin</b>, C₆H₅CH(OH)COC₆H₅ (2-hydroxy-1,2-diphenylethanone). CN⁻ acts as a catalyst.</p><p><b>3. Perkin’s reaction.</b> An aromatic aldehyde heated with the <b>anhydride of an aliphatic acid</b> and the <b>sodium salt of the same acid</b> gives an α,β-unsaturated acid. Benzaldehyde, acetic anhydride and sodium acetate give <b>cinnamic acid</b> (3-phenylprop-2-enoic acid).</p><p><b>4. Knoevenagel reaction.</b> Benzaldehyde heated with <b>malonic acid in pyridine</b> (a basic catalyst) also gives <b>cinnamic acid</b>; the intermediate dicarboxylic acid loses CO₂.</p><p><b>5. Condensation with tertiary aromatic amines.</b> Benzaldehyde with two molecules of N,N-dimethylaniline in the presence of conc. H₂SO₄ gives the colourless leuco base of <b>malachite green</b>, a triphenylmethane dye; oxidation gives the green dye.</p><p><b>6. Electrophilic substitution.</b> The –CHO group withdraws electrons from the ring, so it is <b>deactivating and meta-directing</b>. Nitration of benzaldehyde gives m-nitrobenzaldehyde; nitration of acetophenone gives m-nitroacetophenone. Benzaldehyde also forms Schiff bases with primary amines (see the ammonia derivatives topic).</p>',
        fig: FIG_CANN, cap: 'In the slow step, the negative oxygen of the OH⁻ adduct re-forms C=O and pushes a hydride ion (H⁻) onto the carbonyl carbon of a second benzaldehyde molecule. One molecule ends up as benzoate, the other as benzyl alcohol.',
        f: [
          ['Cannizzaro', '2RCHO (no α-H) + conc. NaOH → RCH₂OH + RCOONa; disproportionation'],
          ['Crossed Cannizzaro', 'HCHO + ArCHO + NaOH → HCOONa + ArCH₂OH: methanal is the one oxidised'],
          ['Benzoin condensation', '2C₆H₅CHO → (ethanolic KCN) C₆H₅CH(OH)COC₆H₅'],
          ['Perkin reaction', 'C₆H₅CHO + (CH₃CO)₂O → (CH₃COONa, heat) C₆H₅CH=CHCOOH + CH₃COOH'],
          ['Knoevenagel reaction', 'C₆H₅CHO + CH₂(COOH)₂ → (pyridine) C₆H₅CH=CHCOOH + CO₂ + H₂O'],
          ['Ring substitution', '–CHO and –COR are deactivating, meta-directing: nitration gives the m-nitro compound']
        ],
        rx: [
          ['2C₆H₅CHO + NaOH → C₆H₅CH₂OH + C₆H₅COONa', 'Cannizzaro reaction: 50% NaOH; benzyl alcohol and sodium benzoate'],
          ['2HCHO + NaOH → CH₃OH + HCOONa', 'Cannizzaro reaction of methanal: methanol and sodium formate'],
          ['C₆H₅CHO + HCHO + NaOH → C₆H₅CH₂OH + HCOONa', 'Crossed Cannizzaro: methanal is oxidised, benzaldehyde reduced'],
          ['2C₆H₅CHO → C₆H₅CH(OH)COC₆H₅', 'Benzoin condensation: ethanolic KCN, heat'],
          ['C₆H₅CHO + (CH₃CO)₂O → C₆H₅CH=CHCOOH + CH₃COOH', 'Perkin reaction: CH₃COONa, heat; cinnamic acid'],
          ['C₆H₅CHO + CH₂(COOH)₂ → C₆H₅CH=CHCOOH + CO₂ + H₂O', 'Knoevenagel reaction: pyridine, heat'],
          ['C₆H₅CHO + 2C₆H₅N(CH₃)₂ → C₆H₅CH[C₆H₄N(CH₃)₂]₂ + H₂O', 'Conc. H₂SO₄: leuco base of malachite green (para positions of the amine)'],
          ['C₆H₅CHO + HNO₃ → m-O₂NC₆H₄CHO + H₂O', 'Nitrating mixture (conc. HNO₃ + conc. H₂SO₄), cold: m-nitrobenzaldehyde']
        ],
        der: [
          {
            kind: 'Mechanism', h: 'Mechanism of the Cannizzaro reaction of benzaldehyde',
            fig: FIG_CANN,
            steps: [
              '<b>Step 1: attack of OH⁻.</b> The hydroxide ion adds to the carbonyl carbon of one benzaldehyde molecule (nucleophilic addition), giving the anion C₆H₅CH(OH)O⁻.',
              '<b>Step 2: hydride ion transfer (slow).</b> The lone pair on O⁻ moves back to re-form C=O; this pushes out the hydrogen on that carbon <b>with its bonding pair</b>, as H⁻, onto the carbonyl carbon of a second benzaldehyde molecule, whose π electrons move to oxygen. Products: C₆H₅COOH and the alkoxide C₆H₅CH₂O⁻.',
              '<b>Step 3: acid-base reaction (fast).</b> The acid gives its proton to the strongly basic alkoxide: C₆H₅COOH + C₆H₅CH₂O⁻ → C₆H₅COO⁻ + C₆H₅CH₂OH.',
              'The molecule that lost H⁻ has been <b>oxidised</b> (to benzoate); the one that gained H⁻ has been <b>reduced</b> (to benzyl alcohol). Acidifying the solution gives benzoic acid from sodium benzoate.'
            ],
            res: '2C₆H₅CHO + NaOH (conc.) → C₆H₅CH₂OH + C₆H₅COONa'
          }
        ],
        ex: [
          ['Benzaldehyde with concentrated NaOH gives X and Y. X liberates hydrogen with sodium metal. Identify X and Y and name the reaction.', 'This is the <b>Cannizzaro reaction</b>: 2C₆H₅CHO + NaOH → C₆H₅CH₂OH + C₆H₅COONa.<br>X reacts with sodium to give H₂, so it has an O–H group: <b>X = benzyl alcohol, C₆H₅CH₂OH</b> (2C₆H₅CH₂OH + 2Na → 2C₆H₅CH₂ONa + H₂).<br><b>Y = sodium benzoate, C₆H₅COONa</b>.'],
          ['Convert benzaldehyde into (a) benzoin (b) cinnamic acid (c) benzoic acid. Name each reaction.', '(a) 2C₆H₅CHO → (ethanolic KCN) <b>C₆H₅CH(OH)COC₆H₅</b>: benzoin condensation.<br>(b) C₆H₅CHO + (CH₃CO)₂O → (CH₃COONa, heat) <b>C₆H₅CH=CHCOOH</b> + CH₃COOH: Perkin reaction (or with malonic acid in pyridine: Knoevenagel reaction).<br>(c) C₆H₅CHO + [O] → (KMnO₄ or K₂Cr₂O₇/H⁺) <b>C₆H₅COOH</b>: oxidation.'],
          ['Why is benzyl alcohol, and not benzoate, the main organic product from benzaldehyde in a crossed Cannizzaro reaction with methanal?', 'In a crossed Cannizzaro reaction the more reactive aldehyde is the one attacked by OH⁻ and it becomes the hydride donor, so it is oxidised. Methanal has no alkyl or aryl group to reduce the δ+ of its carbon or to crowd it, so it is far more reactive than benzaldehyde: methanal goes to formate and benzaldehyde is reduced to <b>benzyl alcohol</b>.']
        ],
        rules: [['Cannizzaro needs an aldehyde with no α-H and concentrated alkali.', 'Ketones never give Cannizzaro, and aldehydes with α-H give aldol instead.'], ['In crossed Cannizzaro, methanal is always the one oxidised.', 'It is the most reactive aldehyde, so it ends up as formate.'], ['Perkin and Knoevenagel both give cinnamic acid from benzaldehyde.', 'Perkin uses acetic anhydride and sodium acetate; Knoevenagel uses malonic acid in pyridine and loses CO₂.']],
        hooks: [['“Cannizzaro: one up, one down”', 'One molecule oxidised to the acid salt, one reduced to the alcohol.'], ['“Benzoin needs Cyanide”', 'KCN in aqueous ethanol joins two ArCHO into ArCH(OH)COAr.'], ['“Perkin pairs anhydride with its salt”', '(CH₃CO)₂O with CH₃COONa.']],
        mist: ['Writing benzoic acid instead of sodium benzoate as the Cannizzaro product in alkali. The acid appears only after acidification.', 'Saying the hydride ion comes from NaOH. It comes from the carbon of the aldehyde adduct.', 'Calling the benzoin reaction an aldol. Benzaldehyde has no α-H; the cyanide-catalysed route is different.', 'Saying the –CHO group is ortho-para directing. It is meta-directing.'],
        board: 'The Cannizzaro reaction with mechanism is a favourite 3-mark or 5-mark question (“What happens when benzaldehyde is treated with conc. NaOH? Explain the mechanism.”). Benzoin, Perkin and Knoevenagel reactions are asked as 2-mark notes and in conversions such as benzaldehyde to cinnamic acid.',
        ask: ['1 mark: which reaction is an example of disproportionation?', '2 marks: write the Perkin reaction', '5 marks: explain the Cannizzaro reaction with mechanism; what is the crossed Cannizzaro reaction?']
      },
      {
        id: 'tests', icon: '🔎', name: 'Tests for aldehydes, and uses of aldehydes and ketones', sec: '12.6 and 12.7',
        idea: '<p>Aldehydes are reducing agents: the H on the carbonyl carbon lets mild oxidants turn them into acids, while ketones resist. The tests below use this, together with the general carbonyl test and the iodoform test.</p><ul><li><b>Tollens’ test (silver mirror test).</b> Tollens’ reagent is <b>ammoniacal silver nitrate</b>, [Ag(NH₃)₂]⁺. Warming an aldehyde with it reduces Ag⁺ to metallic silver, which deposits as a <b>bright silver mirror</b> on the inside of a clean test tube. <b>All aldehydes</b>, aliphatic and aromatic, give it; ketones do not.</li><li><b>Fehling’s test.</b> Fehling’s solution is made just before use by mixing <b>Fehling’s A</b> (aqueous CuSO₄) and <b>Fehling’s B</b> (alkaline sodium potassium tartrate, Rochelle salt). The tartrate keeps Cu²⁺ in solution as a deep blue complex. An aliphatic aldehyde reduces Cu²⁺ to a <b>red precipitate of cuprous oxide, Cu₂O</b>. Aromatic aldehydes such as benzaldehyde do <b>not</b> give this test.</li><li><b>Benedict’s test.</b> Benedict’s solution (CuSO₄, sodium citrate and sodium carbonate; the TN book writes NaOH as the alkali) works like Fehling’s: aliphatic aldehydes give a red precipitate of Cu₂O.</li><li><b>Schiff’s test.</b> Schiff’s reagent is a dilute solution of rosaniline hydrochloride (magenta) whose colour has been discharged by SO₂. Dilute aldehydes <b>restore the pink-red colour</b>. Ketones do not, although propanone restores it slowly.</li><li><b>2,4-DNP test</b> (general carbonyl test). Both aldehydes and ketones give an orange-yellow precipitate of the 2,4-dinitrophenylhydrazone.</li><li><b>Iodoform test.</b> I₂ and NaOH give yellow CHI₃ with CH₃CO– compounds (ethanal and methyl ketones) and with CH₃CH(OH)– alcohols.</li></ul><p>Methanoic (formic) acid, which contains an aldehyde-like H–C=O, also reduces Tollens’ reagent and Fehling’s solution.</p><p><b>Uses (12.7).</b></p><ul><li><b>Methanal:</b> its 40% aqueous solution, <b>formalin</b>, preserves biological specimens; used in tanning and in making bakelite (with phenol); urotropine.</li><li><b>Ethanal:</b> silvering of mirrors; making paraldehyde (a hypnotic), ethanoic acid and ethyl ethanoate.</li><li><b>Propanone:</b> a common solvent and nail-polish remover; used in making cordite, the hypnotic sulphonal and the plastic perspex.</li><li><b>Benzaldehyde:</b> flavouring agent, perfumes, dye intermediates; starting material for cinnamaldehyde, cinnamic acid and benzoyl chloride.</li><li><b>Acetophenone (hypnone)</b> is used in perfumery and as a hypnotic; <b>benzophenone</b> in perfumery and in making benzhydrol for eye drops.</li></ul>',
        fig: FIG_TEST, cap: 'Positive results: a silver mirror (Tollens), red Cu₂O under blue solution (Fehling), the pink colour coming back (Schiff), an orange-yellow precipitate (2,4-DNP) and yellow iodoform.',
        f: [
          ['Tollens’ reagent', 'ammoniacal AgNO₃, [Ag(NH₃)₂]⁺: silver mirror with all aldehydes'],
          ['Fehling’s solution', 'A (CuSO₄) + B (alkaline sodium potassium tartrate): red Cu₂O with aliphatic aldehydes only'],
          ['Benedict’s solution', 'CuSO₄ + sodium citrate + Na₂CO₃ (TN book: NaOH): red Cu₂O with aliphatic aldehydes'],
          ['Schiff’s reagent', 'rosaniline hydrochloride decolourised by SO₂: pink colour restored by aldehydes'],
          ['2,4-DNP', 'orange-yellow precipitate with aldehydes and ketones (general carbonyl test)'],
          ['Iodoform', 'I₂ + NaOH: yellow CHI₃ with CH₃CO– and CH₃CH(OH)– compounds'],
          ['Formalin', '40% aqueous methanal: preserving specimens']
        ],
        rx: [
          ['RCHO + 2[Ag(NH₃)₂]⁺ + 3OH⁻ → RCOO⁻ + 2Ag + 4NH₃ + 2H₂O', 'Tollens’ test: silver mirror'],
          ['RCHO + 2Cu²⁺ + 5OH⁻ → RCOO⁻ + Cu₂O + 3H₂O', 'Fehling’s or Benedict’s test: red precipitate of Cu₂O (aliphatic aldehydes)']
        ],
        ex: [
          ['How will you distinguish (a) ethanal from benzaldehyde (b) ethanal from propanone (c) propanone from pentan-3-one?', '(a) <b>Fehling’s solution:</b> ethanal gives a red precipitate of Cu₂O; benzaldehyde does not. (The iodoform test also works: ethanal positive, benzaldehyde negative.)<br>(b) <b>Tollens’ reagent:</b> ethanal gives a silver mirror; propanone does not.<br>(c) <b>Iodoform test:</b> propanone (CH₃CO–) gives yellow CHI₃; pentan-3-one has no CH₃CO– group and does not.'],
          ['An organic liquid gives an orange precipitate with 2,4-DNP and a yellow precipitate with I₂ and NaOH, but no silver mirror with Tollens’ reagent. What kind of compound is it? Give one example.', '2,4-DNP positive: a carbonyl compound. Tollens negative: not an aldehyde, so a ketone. Iodoform positive: it has a CH₃CO– group. So it is a <b>methyl ketone</b>, for example propanone CH₃COCH₃ or acetophenone C₆H₅COCH₃.']
        ],
        rules: [['Tollens catches every aldehyde; Fehling misses aromatic ones.', 'So Fehling’s solution (or Benedict’s) separates ethanal from benzaldehyde.'], ['2,4-DNP does not separate aldehydes from ketones.', 'It only shows that a C=O group is present; use Tollens or Fehling next.']],
        hooks: [['“Tollens shines, Fehling blushes”', 'Silver mirror for Tollens; red Cu₂O for Fehling.'], ['“Fehling forgets the ring”', 'Aromatic aldehydes such as benzaldehyde do not reduce Fehling’s solution.']],
        mist: ['Saying benzaldehyde gives Fehling’s test.', 'Writing CuO or Cu as the Fehling product. The red precipitate is Cu₂O.', 'Saying ketones give a silver mirror. Simple ketones do not reduce Tollens’ reagent.'],
        board: 'Part I often asks which reagent distinguishes two compounds (“acetaldehyde and benzaldehyde”) or which compound reduces Tollens’ reagent. Two-mark questions: describe Tollens’ or Fehling’s test, and give two uses of formaldehyde or acetone.',
        ask: ['1 mark: which reagent distinguishes ethanal from benzaldehyde?', '2 marks: describe the silver mirror test', '3 marks: give one test each to distinguish ethanal, propanone and benzaldehyde'],
        lab: 'testid'
      },
      {
        id: 'acids', icon: '🍋', name: 'Carboxylic acids: naming, structure, preparation and physical properties', sec: '12.8, 12.9, 12.10 and 12.11',
        idea: '<p>Carboxylic acids contain the <b>carboxyl group</b>, –COOH (carbonyl + hydroxyl). They are widespread in nature: methanoic acid in ant stings, ethanoic acid in vinegar, citric acid in lemons.</p><p><b>Names (12.8).</b> Replace the final “e” of the alkane by <b>-oic acid</b>; the COOH carbon is C-1. Two COOH groups give <b>-dioic acid</b>. HCOOH methanoic (formic), CH₃COOH ethanoic (acetic), (CH₃)₂CHCOOH 2-methylpropanoic (isobutyric), C₆H₅CH₂COOH 2-phenylethanoic (phenylacetic), HOOC–COOH ethanedioic (oxalic), HOOC–CH₂–COOH propanedioic (malonic), HOOC(CH₂)₂COOH butanedioic (succinic), HOOC(CH₂)₃COOH pentanedioic (glutaric), HOOC(CH₂)₄COOH hexanedioic (adipic). C₆H₅COOH is benzoic acid.</p><p><b>Structure (12.9).</b> The carboxyl carbon and both oxygens are <b>sp²</b> and the group is <b>planar</b>. The p orbitals of C and both O overlap, so the π electrons are delocalised over O=C–O: RCOOH is a resonance hybrid in which a lone pair of the –OH oxygen is shared with the C=O. As a result the carboxyl carbon is <b>less electrophilic</b> than a carbonyl carbon, and acids do not give the usual addition reactions of aldehydes and ketones (no oxime, no bisulphite compound).</p><p><b>Preparation (12.10).</b></p><ol><li>Oxidation of <b>primary alcohols and aldehydes</b> with KMnO₄ (acid or alkaline) or K₂Cr₂O₇/H⁺.</li><li><b>Hydrolysis of nitriles</b> with dilute acid or alkali (the –CN carbon becomes –COOH).</li><li><b>Acid hydrolysis of esters</b> with dilute mineral acid.</li><li><b>Grignard reagent and dry ice (CO₂)</b>, then acidification. The acid has one carbon more than the alkyl group, so methanoic acid cannot be made this way.</li><li><b>Hydrolysis of acid chlorides and anhydrides</b> with water.</li><li><b>Side-chain oxidation of alkylbenzenes</b> with chromic acid or KMnO₄: the <b>whole side chain</b>, whatever its length, becomes –COOH. Toluene and n-propylbenzene both give benzoic acid.</li></ol><p><b>Physical properties (12.11).</b> Acids up to C₉ are colourless liquids with a pungent smell; higher ones are odourless, waxy solids. Boiling points are higher than those of aldehydes, ketones and even alcohols of similar molar mass, because two acid molecules hold each other by <b>two hydrogen bonds</b> in a <b>cyclic dimer</b>; most acids exist as dimers even in the vapour. Acids up to C₄ mix with water (hydrogen bonding); solubility then falls, and benzoic acid is nearly insoluble in cold water. Vinegar is 6 to 8% ethanoic acid. Pure ethanoic acid freezes at 289.5 K to an ice-like solid, so it is called <b>glacial acetic acid</b>; it is purified by repeatedly freezing a concentrated solution and draining off the liquid.</p>',
        fig: FIG_COOH, cap: 'Left: two acid molecules hold each other by two hydrogen bonds in a cyclic dimer, which is why acids boil so high. Right: in the carboxylate ion the negative charge is shared equally by both oxygen atoms.',
        f: [
          ['Suffix', '-oic acid; -dioic acid for two COOH; COOH carbon is C-1'],
          ['Structure', 'C and both O sp²; planar; π electrons delocalised over O=C–O; carbon less electrophilic than in C=O compounds'],
          ['From nitriles', 'RCN + 2H₂O + H⁺ → RCOOH + NH₄⁺'],
          ['From Grignard', 'RMgX + CO₂ → RCOOMgX → (H₃O⁺) RCOOH (one carbon added)'],
          ['Side-chain oxidation', 'C₆H₅–R (any alkyl) → (KMnO₄ or chromic acid) C₆H₅COOH'],
          ['Dimer', 'two hydrogen bonds per pair of molecules: high boiling points'],
          ['Glacial acetic acid', 'pure CH₃COOH, freezes at 289.5 K']
        ],
        rx: [
          ['CH₃CH₂CH₂OH + 2[O] → CH₃CH₂COOH + H₂O', 'KMnO₄/H⁺ or K₂Cr₂O₇/H⁺: propan-1-ol to propanoic acid'],
          ['CH₃CN + 2H₂O + HCl → CH₃COOH + NH₄Cl', 'Acid hydrolysis of ethanenitrile'],
          ['CH₃COOC₂H₅ + H₂O ⇌ CH₃COOH + C₂H₅OH', 'Dilute H₂SO₄, heat: hydrolysis of ethyl ethanoate'],
          ['C₆H₅MgBr + CO₂ → C₆H₅COOMgBr; C₆H₅COOMgBr + H₂O → C₆H₅COOH + Mg(OH)Br', 'Grignard reagent with dry ice, then dilute acid: benzoic acid'],
          ['CH₃COCl + H₂O → CH₃COOH + HCl', 'Hydrolysis of an acid chloride'],
          ['(CH₃CO)₂O + H₂O → 2CH₃COOH', 'Hydrolysis of an acid anhydride'],
          ['C₆H₅CH₃ + 3[O] → C₆H₅COOH + H₂O', 'Alkaline KMnO₄, heat, then acidify: toluene to benzoic acid']
        ],
        der: [
          {
            kind: 'Preparation', h: 'Benzoic acid from bromobenzene through a Grignard reagent',
            steps: [
              'Bromobenzene reacts with dry magnesium in dry ether to give phenylmagnesium bromide: C₆H₅Br + Mg → C₆H₅MgBr. Moisture must be kept out, or the Grignard reagent is destroyed.',
              'The ether solution is poured onto <b>dry ice</b> (solid CO₂). The carbanion-like C₆H₅⁻ adds to the carbon of CO₂ (nucleophilic addition): C₆H₅MgBr + CO₂ → C₆H₅COOMgBr.',
              'The magnesium salt is <b>hydrolysed with dilute acid</b>: C₆H₅COOMgBr + H₂O → C₆H₅COOH + Mg(OH)Br.',
              'The acid has one carbon more than the Grignard reagent’s organic group, which is why methanoic acid (one carbon) cannot be made this way.'
            ],
            res: 'C₆H₅Br → (Mg, dry ether) C₆H₅MgBr → (CO₂, then H₃O⁺) C₆H₅COOH'
          }
        ],
        ex: [
          ['Prepare propanoic acid from (a) an alcohol (b) an alkyl halide (c) an alkene.', '(a) CH₃CH₂CH₂OH + 2[O] → (KMnO₄/H⁺) <b>CH₃CH₂COOH</b> + H₂O.<br>(b) CH₃CH₂Br + KCN → CH₃CH₂CN + KBr; CH₃CH₂CN + 2H₂O + H⁺ → <b>CH₃CH₂COOH</b> + NH₄⁺. (Or CH₃CH₂Br + Mg → CH₃CH₂MgBr, then CO₂ and H₃O⁺.)<br>(c) CH₃CH₂CH=CHCH₂CH₃ (hex-3-ene) + KMnO₄/H⁺ (oxidative cleavage) → <b>2CH₃CH₂COOH</b>. Alternatively, ethene + HBr → CH₃CH₂Br, then route (b).'],
          ['What happens when n-propylbenzene is oxidised with acidified KMnO₄?', 'The whole side chain is oxidised, however long it is; the carbon attached to the ring becomes –COOH: C₆H₅CH₂CH₂CH₃ → <b>C₆H₅COOH</b> (benzoic acid). The other two carbons are lost (as CO₂ and water).'],
          ['Methyl bromide is treated with KCN to give A; A is hydrolysed to B; B with PCl₅ gives C. Identify A, B and C.', 'A: CH₃Br + KCN → <b>CH₃CN</b> (ethanenitrile) + KBr.<br>B: CH₃CN + 2H₂O + H⁺ → <b>CH₃COOH</b> (ethanoic acid) + NH₄⁺.<br>C: CH₃COOH + PCl₅ → <b>CH₃COCl</b> (ethanoyl chloride) + POCl₃ + HCl.']
        ],
        rules: [['Nitrile hydrolysis and the Grignard route both add one carbon.', 'Use them to step up the chain: CH₃Br → CH₃CN → CH₃COOH.'], ['Side-chain oxidation keeps only the carbon on the ring.', 'Ethylbenzene, propylbenzene and toluene all give benzoic acid; a carbon with no H on it (tert-butyl) resists.']],
        hooks: [['Dimer = double hydrogen bond', 'Two H-bonds per pair: higher boiling point than an alcohol of similar mass.'], ['“Glacial: freezes at 289.5 K”', 'Pure acetic acid freezes just below room temperature into ice-like crystals.']],
        mist: ['Saying formic acid can be prepared from a Grignard reagent and CO₂.', 'Writing the product of side-chain oxidation of ethylbenzene as phenylacetic acid. It is benzoic acid.', 'Forgetting the acidification step: the Grignard route and alkaline KMnO₄ give the salt first.'],
        board: 'Common questions: methods of preparation (2 marks each), how benzoic acid is prepared from a Grignard reagent, why carboxylic acids have higher boiling points than alcohols, and what glacial acetic acid is. Preparations are also links in identify-A-to-E chains.',
        ask: ['1 mark: why do carboxylic acids have high boiling points?', '2 marks: how is benzoic acid prepared from a Grignard reagent?', '3 marks: prepare propanoic acid from an alcohol, an alkyl halide and an alkene']
      },
      {
        id: 'acidrx', icon: '🔥', name: 'Reactions of carboxylic acids', sec: '12.12',
        idea: '<p>The TN book sorts the reactions by the bond that breaks.</p><p><b>A. O–H bond breaks (acidic reactions).</b> Acids turn blue litmus red. They react with active metals (Na, Mg, Zn) to give a salt and <b>hydrogen</b>, with alkalis to give a salt and water, and with carbonates and <b>hydrogencarbonates</b> to give a salt, water and <b>CO₂ with brisk effervescence</b>. The last one is the <b>test for the carboxyl group</b>: phenols do not liberate CO₂ from NaHCO₃.</p><p><b>B. C–OH bond breaks (the OH is replaced).</b></p><ul><li>With <b>PCl₅, PCl₃ or SOCl₂</b> the –OH is replaced by –Cl, giving an acid chloride. SOCl₂ is preferred: its by-products SO₂ and HCl are gases and escape.</li><li><b>Esterification:</b> heating with an alcohol and a little conc. H₂SO₄ (or dry HCl) gives an ester and water. The reaction is reversible and reaches equilibrium; excess alcohol or removal of water drives it forward. Labelling the alcohol oxygen with ¹⁸O shows that the label ends up in the <b>ester</b>, so it is the C–OH bond of the acid, not the O–H, that breaks.</li><li>With <b>ammonia</b> the acid first forms an ammonium salt; strong heating removes water to give an <b>amide</b>.</li><li>With <b>P₂O₅</b> on heating, two molecules lose water to give an <b>acid anhydride</b>.</li></ul><p><b>C. Reactions of the –COOH group as a whole.</b></p><ul><li><b>Reduction:</b> LiAlH₄ (or H₂ with copper chromite) reduces an acid to a <b>primary alcohol</b>; NaBH₄ does not reduce –COOH. HI and red phosphorus reduce it right down to the <b>alkane</b> with the same number of carbons.</li><li><b>Decarboxylation:</b> the sodium salt heated with <b>soda lime</b> (NaOH and CaO, 3:1) loses CO₂ and gives an alkane with <b>one carbon fewer</b>.</li><li><b>Kolbe’s electrolytic decarboxylation:</b> electrolysis of a concentrated aqueous solution of the sodium or potassium salt gives an alkane (with twice the alkyl group) at the anode, together with CO₂, and H₂ at the cathode. Sodium formate gives hydrogen.</li></ul><p><b>D. Substitution in the hydrocarbon part.</b></p><ul><li><b>Hell-Volhard-Zelinsky (HVZ) reaction:</b> an acid with an <b>α-hydrogen</b> reacts with Cl₂ or Br₂ in the presence of a little <b>red phosphorus</b> to give the α-halo acid; further halogenation replaces the other α-hydrogens. An acid with no α-H, such as 2,2-dimethylpropanoic acid, does not react.</li><li><b>Ring substitution in benzoic acid:</b> –COOH is deactivating and <b>meta-directing</b>, so nitration, sulphonation and halogenation give the meta product. Benzoic acid does not undergo Friedel-Crafts reactions, because the ring is too deactivated (and –COOH binds AlCl₃).</li></ul><p><b>E. Reducing action of methanoic acid.</b> HCOOH has both a carboxyl group and an aldehyde-like H–C=O, so it reduces Tollens’ reagent to silver and Fehling’s solution to red Cu₂O; other acids do not.</p><p><b>Tests for –COOH:</b> blue litmus turns red; brisk effervescence with NaHCO₃; warming with ethanol and conc. H₂SO₄ gives a fruity smell (ester).</p>',
        f: [
          ['Bicarbonate test', 'RCOOH + NaHCO₃ → RCOONa + H₂O + CO₂ (brisk effervescence)'],
          ['Acid chloride', 'PCl₅, PCl₃ or SOCl₂ replace –OH by –Cl; SOCl₂ is best (gaseous by-products)'],
          ['Esterification', 'RCOOH + R′OH ⇌ RCOOR′ + H₂O (conc. H₂SO₄, heat); acyl-oxygen (C–OH) bond breaks'],
          ['Reduction', 'LiAlH₄: RCOOH → RCH₂OH; HI + red P: RCOOH → RCH₃; NaBH₄: no reaction'],
          ['Decarboxylation', 'RCOONa + NaOH → (CaO, heat) RH + Na₂CO₃; one carbon fewer'],
          ['Kolbe electrolysis', '2RCOONa + 2H₂O → R–R + 2CO₂ + 2NaOH + H₂'],
          ['HVZ', 'RCH₂COOH + X₂ → (red P) RCHXCOOH + HX; needs an α-H'],
          ['Methanoic acid', 'reduces Tollens’ and Fehling’s reagents (has H–C=O)']
        ],
        rx: [
          ['2CH₃COOH + 2Na → 2CH₃COONa + H₂', 'Active metal: hydrogen gas'],
          ['CH₃COOH + NaHCO₃ → CH₃COONa + H₂O + CO₂', 'Brisk effervescence: test for the carboxyl group'],
          ['CH₃COOH + PCl₅ → CH₃COCl + POCl₃ + HCl', 'Phosphorus pentachloride'],
          ['3CH₃COOH + PCl₃ → 3CH₃COCl + H₃PO₃', 'Phosphorus trichloride'],
          ['CH₃COOH + SOCl₂ → CH₃COCl + SO₂ + HCl', 'Thionyl chloride: by-products are gases'],
          ['CH₃COOH + C₂H₅OH ⇌ CH₃COOC₂H₅ + H₂O', 'Esterification: conc. H₂SO₄, heat'],
          ['CH₃COOH + 4[H] → CH₃CH₂OH + H₂O', 'LiAlH₄, then H₃O⁺'],
          ['CH₃COOH + 6HI → CH₃CH₃ + 2H₂O + 3I₂', 'HI and red phosphorus: complete reduction to ethane'],
          ['CH₃COONa + NaOH → CH₄ + Na₂CO₃', 'Soda lime (NaOH + CaO), heat: decarboxylation'],
          ['2CH₃COONa + 2H₂O → C₂H₆ + 2CO₂ + 2NaOH + H₂', 'Kolbe electrolysis: ethane and CO₂ at the anode, H₂ at the cathode'],
          ['CH₃COOH + NH₃ → CH₃COONH₄; CH₃COONH₄ → CH₃CONH₂ + H₂O', 'Ammonium salt, then strong heating: ethanamide'],
          ['2CH₃COOH → (CH₃CO)₂O + H₂O', 'P₂O₅, heat: ethanoic anhydride'],
          ['CH₃COOH + Cl₂ → ClCH₂COOH + HCl', 'HVZ reaction, red P; further Cl₂ gives Cl₂CHCOOH and Cl₃CCOOH'],
          ['CH₃COOH + Br₂ → BrCH₂COOH + HBr', 'HVZ reaction with bromine and red P: 2-bromoethanoic acid'],
          ['C₆H₅COOH + HNO₃ → m-O₂NC₆H₄COOH + H₂O', 'Conc. HNO₃ + conc. H₂SO₄: m-nitrobenzoic acid']
        ],
        der: [
          {
            kind: 'Mechanism', h: 'Mechanism of acid-catalysed esterification',
            steps: [
              '<b>Protonation:</b> H⁺ from conc. H₂SO₄ protonates the carbonyl oxygen of the acid. The carbonyl carbon becomes strongly δ+ (the cation is stabilised by resonance).',
              '<b>Nucleophilic attack:</b> a lone pair on the oxygen of the alcohol attacks the carbonyl carbon, giving a tetrahedral intermediate with a positive charge on the alcohol oxygen.',
              '<b>Proton transfer:</b> a proton moves from the alcohol oxygen to one of the –OH groups, turning it into –OH₂⁺, a good leaving group.',
              '<b>Loss of water:</b> the –OH₂⁺ leaves as H₂O and the C=O⁺H is re-formed (protonated ester).',
              '<b>Deprotonation:</b> loss of H⁺ gives the ester and regenerates the catalyst. Because the acid loses its –OH, an ¹⁸O label in the alcohol appears in the ester, not in the water.'
            ],
            res: 'RCOOH + R′OH ⇌ (H⁺) RCOOR′ + H₂O'
          },
          {
            kind: 'Process', h: 'Kolbe’s electrolysis of sodium ethanoate',
            steps: [
              'A concentrated aqueous solution of sodium ethanoate is electrolysed with platinum electrodes. It contains CH₃COO⁻ and Na⁺ ions.',
              '<b>At the anode</b>, ethanoate ions lose electrons: 2CH₃COO⁻ → 2CH₃COO· + 2e⁻. The radicals lose CO₂ at once: 2CH₃COO· → 2CH₃· + 2CO₂.',
              'Two methyl radicals join: CH₃· + CH₃· → CH₃–CH₃. So ethane and CO₂ are given off at the anode.',
              '<b>At the cathode</b>, water is reduced: 2H₂O + 2e⁻ → H₂ + 2OH⁻; with Na⁺ the solution becomes NaOH.'
            ],
            res: '2CH₃COONa + 2H₂O → C₂H₆ + 2CO₂ (anode) + H₂ (cathode) + 2NaOH'
          }
        ],
        ex: [
          ['Benzoic acid is heated with ammonia to give A. A with bromine and NaOH (NaOBr) gives B, which with NaNO₂ and HCl at 273 K gives C. Identify A, B and C.', 'A: C₆H₅COOH + NH₃ → C₆H₅COONH₄ → (heat) <b>C₆H₅CONH₂</b> (benzamide) + H₂O.<br>B: Hoffmann degradation removes one carbon: C₆H₅CONH₂ + Br₂ + 4NaOH → <b>C₆H₅NH₂</b> (aniline) + Na₂CO₃ + 2NaBr + 2H₂O.<br>C: diazotisation: C₆H₅NH₂ + NaNO₂ + 2HCl → <b>C₆H₅N₂Cl</b> (benzenediazonium chloride) + NaCl + 2H₂O.'],
          ['How will you convert ethanoic acid into (a) methane (b) ethane (c) ethanol? Name each reaction.', '(a) CH₃COOH + NaOH → CH₃COONa + H₂O; CH₃COONa + NaOH → (CaO, heat) <b>CH₄</b> + Na₂CO₃: decarboxylation (one carbon fewer).<br>(b) 2CH₃COONa + 2H₂O → (electrolysis) <b>C₂H₆</b> + 2CO₂ + 2NaOH + H₂: Kolbe electrolysis. (Or CH₃COOH + 6HI → (red P) C₂H₆ + 2H₂O + 3I₂.)<br>(c) CH₃COOH + 4[H] → (LiAlH₄) <b>CH₃CH₂OH</b> + H₂O: reduction.'],
          ['2,2-Dimethylpropanoic acid does not give the HVZ reaction. Why?', '(CH₃)₃C–COOH: the carbon next to COOH (the α-carbon) carries three CH₃ groups and <b>no hydrogen</b>. The HVZ reaction replaces an α-hydrogen by halogen, so with no α-H there is nothing to substitute.']
        ],
        rules: [['NaHCO₃ separates carboxylic acids from phenols.', 'Both are acidic, but only carboxylic acids are strong enough to release CO₂ from hydrogencarbonate.'], ['NaBH₄ cannot reduce an acid; LiAlH₄ can.', 'NaBH₄ reduces aldehydes and ketones only.'], ['Soda lime removes one carbon; Kolbe doubles the alkyl group.', 'CH₃COONa gives CH₄ with soda lime but C₂H₆ by Kolbe electrolysis.']],
        hooks: [['“HVZ puts Halogen next door”', 'Cl₂ or Br₂ with red P substitutes the α-hydrogen.'], ['Kolbe: Krazy radicals pair up', 'Carboxylate → radical → loses CO₂ → two alkyl radicals join.'], ['“Formic acid is half aldehyde”', 'H–COOH has H–C=O, so it gives Tollens’ and Fehling’s tests.']],
        mist: ['Saying the O–H bond of the acid breaks in esterification. Isotope labelling shows the C–OH bond breaks.', 'Writing soda-lime decarboxylation of sodium ethanoate as giving ethane. It gives methane.', 'Saying benzoic acid undergoes Friedel-Crafts acylation.', 'Writing H₂ at the anode in Kolbe electrolysis. The alkane and CO₂ form at the anode; H₂ forms at the cathode.'],
        board: 'Very high-yield topic: HVZ reaction, Kolbe electrolysis and decarboxylation are 2-mark favourites; the esterification mechanism can be a 3-mark question; reactions with PCl₅, SOCl₂, NH₃ and P₂O₅ appear in identify-A-to-E questions. Part I: “the name of the reaction converting ethanoic acid into 2-bromoethanoic acid”.',
        ask: ['1 mark: the reagent used in the HVZ reaction', '2 marks: write Kolbe’s electrolysis with equations at each electrode', '5 marks: describe five reactions of ethanoic acid with equations; write the mechanism of esterification'],
        lab: 'rxbal'
      },
      {
        id: 'acidity', icon: '⚖️', name: 'Acidity of carboxylic acids and the effect of substituents', sec: '12.13',
        idea: '<p>A carboxylic acid ionises in water: RCOOH + H₂O ⇌ RCOO⁻ + H₃O⁺. It is a far stronger acid than an alcohol because the <b>carboxylate ion is stabilised by resonance</b>: the negative charge is shared <b>equally by two oxygen atoms</b> and both C–O bonds become the same length. In an alkoxide ion the charge sits on one oxygen. (A phenoxide ion is also resonance-stabilised, but there the charge spreads onto less electronegative carbon atoms, so phenols are weaker acids than carboxylic acids.)</p><p>The strength of an acid is measured by its dissociation constant $K_a = \\frac{[RCOO^-][H_3O^+]}{[RCOOH]}$, or by $pK_a = -\\log K_a$. <b>A stronger acid has a larger Ka and a smaller pKa.</b> A difference of one pKa unit means a tenfold difference in Ka.</p><p><b>Effect of substituents.</b> Anything that <b>stabilises the carboxylate ion</b> (spreads out its negative charge) increases acidity; anything that destabilises it decreases acidity.</p><ul><li><b>Electron-releasing groups (+I), such as alkyl groups, decrease acidity.</b> They push electron density into the already negative carboxylate. So HCOOH (3.75) > CH₃COOH (4.76) > CH₃CH₂COOH (4.88).</li><li><b>Electron-withdrawing groups (−I) increase acidity</b>, and the more electronegative the group, the larger the effect: FCH₂COOH > ClCH₂COOH > BrCH₂COOH > ICH₂COOH.</li><li><b>More withdrawing groups give a stronger acid:</b> Cl₃CCOOH > Cl₂CHCOOH > ClCH₂COOH > CH₃COOH.</li><li>The effect <b>falls off with distance</b>: a halogen on the α-carbon has much more effect than one on the β- or γ-carbon (an inductive effect weakens along a chain).</li><li>Order of electron-withdrawing power: –NO₂ > –CN > –F > –Cl > –Br > –I > –C₆H₅.</li><li><b>Benzoic acid</b> (4.20) is stronger than ethanoic acid (4.76), because the sp² ring carbon attached to COOH is more electronegative than an sp³ CH₃ carbon. A nitro group makes it stronger still: o-nitro (2.17), p-nitro (3.44), m-nitro (3.49), all stronger than benzoic acid.</li></ul><p>Relative acidity of familiar compounds: <b>RCOOH > ArOH (phenol) > H₂O > ROH > RC≡CH</b>.</p><p>To practise Ka, pKa, pH and degree of ionisation with fresh numbers each time, use the acid strength calculator.</p><button type="button" class="oc-btn ghost" style="margin-top:4px" data-openlab="acidcalc">🧮 Open the lab: Acid strength calculator</button>',
        fig: FIG_PKA, cap: 'pKa values from the TN textbook (298 K). Halogens on the α-carbon (orange) strengthen the acid; more halogens and more electronegative halogens strengthen it more. Alkyl groups weaken it.',
        f: [
          ['Dissociation constant', '$K_a = \\frac{[RCOO^-][H_3O^+]}{[RCOOH]}$; larger Ka means a stronger acid'],
          ['pKa', '$pK_a = -\\log K_a$; smaller pKa means a stronger acid; 1 unit = a factor of 10 in Ka'],
          ['Why acids are acidic', 'the carboxylate ion is resonance-stabilised: charge shared equally by two O atoms'],
          ['+I groups', 'alkyl groups decrease acidity: HCOOH > CH₃COOH > CH₃CH₂COOH'],
          ['−I groups', 'increase acidity: F > Cl > Br > I; more halogens, stronger; nearer the COOH, stronger'],
          ['Withdrawing power', '–NO₂ > –CN > –F > –Cl > –Br > –I > –C₆H₅'],
          ['Acidity series', 'RCOOH > ArOH > H₂O > ROH > RC≡CH']
        ],
        ex: [
          ['Arrange in decreasing order of acid strength and explain: CH₃COOH, ClCH₂COOH, FCH₂COOH, BrCH₂COOH.', '<b>FCH₂COOH > ClCH₂COOH > BrCH₂COOH > CH₃COOH</b> (pKa 2.59, 2.87, 2.90, 4.76).<br>A halogen on the α-carbon withdrawing electrons (−I effect) spreads out the negative charge of the carboxylate ion and stabilises it. Fluorine is the most electronegative, so its −I effect is largest. Ethanoic acid has an electron-releasing CH₃ group (+I) and is the weakest.'],
          ['The pKa of ethanoic acid is 4.76 and of chloroethanoic acid 2.87. Find their Ka values and how many times stronger chloroethanoic acid is.', '$K_a = 10^{-pK_a}$.<br>Ethanoic acid: $K_a = 10^{-4.76} = 1.74\\times10^{-5}$.<br>Chloroethanoic acid: $K_a = 10^{-2.87} = 1.35\\times10^{-3}$.<br>Ratio: $\\frac{1.35\\times10^{-3}}{1.74\\times10^{-5}} = 10^{4.76-2.87} = 10^{1.89} \\approx$ <b>78 times</b> stronger.'],
          ['Calculate the pH of 0.1 M ethanoic acid (Ka = 1.74 × 10⁻⁵) and its degree of ionisation.', 'For a weak acid, $[H_3O^+] = \\sqrt{K_a C} = \\sqrt{1.74\\times10^{-5}\\times0.1} = \\sqrt{1.74\\times10^{-6}} = 1.32\\times10^{-3}$ M.<br>$pH = -\\log(1.32\\times10^{-3}) = $ <b>2.88</b>.<br>Degree of ionisation $\\alpha = \\frac{1.32\\times10^{-3}}{0.1} = 0.0132$, about <b>1.3%</b>: most of the acid stays un-ionised.']
        ],
        rules: [['Withdraw electrons, stabilise the anion, strengthen the acid.', 'Release electrons (alkyl groups) and the acid gets weaker.'], ['Distance kills the inductive effect.', '2-chlorobutanoic acid is much stronger than 4-chlorobutanoic acid.'], ['Smaller pKa, stronger acid.', 'Do not compare pKa values as if bigger were stronger.']],
        hooks: [['“Fluorine first, iodine last”', 'FCH₂COOH > ClCH₂COOH > BrCH₂COOH > ICH₂COOH.'], ['“Three chlorines beat one”', 'Cl₃CCOOH (pKa 0.64) is almost a strong acid.'], ['Acid ladder: Carboxylic, Phenol, Water, Alcohol, Alkyne', 'RCOOH > ArOH > H₂O > ROH > RC≡CH.']],
        mist: ['Saying a larger pKa means a stronger acid.', 'Saying alkyl groups increase acidity. They decrease it (+I effect).', 'Explaining acidity by the stability of the acid molecule. It is the stability of the anion (carboxylate) that matters.', 'Putting benzoic acid below ethanoic acid. Benzoic acid (4.20) is stronger.'],
        board: 'Almost every paper has an acidity-order MCQ (e.g. fluoro-, chloro-, bromoacetic and acetic acid) and a 2-mark or 3-mark “Explain the effect of substituents on the acidity of carboxylic acids” or “Why is chloroacetic acid stronger than acetic acid?”.',
        ask: ['1 mark: the correct order of acidity of halo-acetic acids', '2 marks: why is formic acid stronger than acetic acid?', '3 marks: explain how electron-withdrawing and electron-releasing groups affect acidity'],
        lab: 'acidorder'
      },
      {
        id: 'derivs', icon: '🧴', name: 'Functional derivatives: acid chlorides, anhydrides, esters and amides', sec: '12.14 (12.14.1 to 12.14.5) and 12.15',
        idea: '<p>Acid chlorides, acid anhydrides, esters and amides differ from the acid only in the group that has replaced the –OH. All contain the <b>acyl group</b> RCO–, and all react by <b>nucleophilic acyl substitution</b>: a nucleophile adds to the carbonyl carbon to give a tetrahedral intermediate, and the C=O then re-forms by pushing out the leaving group.</p><p><b>Names (12.14.1).</b> CH₃COCl ethanoyl chloride (acetyl chloride); C₆H₅COCl benzoyl chloride; (CH₃CO)₂O ethanoic anhydride; CH₃COOC₂H₅ ethyl ethanoate (alkyl name first, then -oate); CH₃CONH₂ ethanamide; CH₃CONHCH₃ N-methylethanamide.</p><p><b>Reactivity order: acid chloride > acid anhydride > ester > amide.</b> Two reasons:</p><ol><li><b>Basicity of the leaving group:</b> a weaker base is a better leaving group. Cl⁻ is the weakest base of the four, then RCOO⁻, then RO⁻, and NH₂⁻ is the strongest.</li><li><b>Resonance:</b> the lone pair on the atom joined to the acyl group is shared with the C=O. The less electronegative that atom, the more readily it shares, and the more stable (less reactive) the derivative. Electronegativity order –Cl > –OCOR > –OR > –NH₂, so the amide is the most stabilised and the acid chloride the least.</li></ol><p>A more reactive derivative can be turned into a less reactive one, but not the other way round in one step.</p><p><b>Acid chlorides (12.14.2).</b> Made from the acid with SOCl₂ (best), PCl₅ or PCl₃. They fume in moist air (HCl) and are hydrolysed by water. With water they give the acid, with alcohols esters, with ammonia amides, with primary and secondary amines N-substituted amides. Rosenmund reduction (H₂, Pd/BaSO₄) gives aldehydes; LiAlH₄ gives primary alcohols. Acetyl chloride is an acetylating agent used to detect and estimate –OH and –NH₂ groups.</p><p><b>Acid anhydrides (12.14.3).</b> Made by heating the acid with P₂O₅, or an acid chloride with the sodium salt of the acid. They are hydrolysed slowly to the acid and react with alcohols (esters), ammonia (amides) and PCl₅ (acid chlorides). Acetic anhydride is the preferred acetylating agent in industry (aspirin, phenacetin, cellulose acetate): it is less violent and less moisture-sensitive than acetyl chloride, and its by-product is ethanoic acid instead of corrosive HCl.</p><p><b>Esters (12.14.4).</b> Made by esterification (acid + alcohol, conc. H₂SO₄; excess of one reactant or removal of water drives it) or by alcoholysis of an acid chloride or anhydride. Colourless liquids or solids with fruity smells (amyl acetate banana, ethyl butyrate pineapple, octyl acetate orange, isobutyl formate raspberry, amyl butyrate apricot). Reactions: hydrolysis to acid and alcohol (with alkali, the salt of the acid: saponification); <b>transesterification</b> with another alcohol and an acid catalyst; slow ammonolysis to amides; <b>Claisen condensation</b> with sodium ethoxide (esters with an α-H give a β-keto ester: ethyl acetoacetate from ethyl acetate); with PCl₅, a mixture of acid chloride and alkyl chloride.</p><p><b>Amides (12.14.5).</b> Made by ammonolysis of acid chlorides or anhydrides, by heating ammonium salts, or by partial hydrolysis of nitriles with cold conc. HCl. Amides are <b>amphoteric</b>: as a base, ethanamide forms a salt with HCl; as an acid, it reacts with sodium to give a sodium salt and hydrogen. They are hydrolysed on prolonged heating with acid or alkali, dehydrated by P₂O₅ to nitriles, reduced (LiAlH₄, or Na and ethanol) to amines, and converted by Br₂ and NaOH into a primary amine with <b>one carbon fewer</b> (<b>Hoffmann degradation</b>).</p><p><b>Uses (12.15).</b> Methanoic acid: dehydrating hides, coagulating rubber latex, treating gout, preserving fruit juice. Ethanoic acid: vinegar, coagulating latex, cellulose acetate and polyvinyl acetate. Benzoic acid: food preservative (as sodium benzoate), urinary antiseptic, dyes. Ethyl acetate: artificial fruit essences, solvent for lacquers, making ethyl acetoacetate.</p>',
        fig: FIG_DER, cap: 'The four derivatives share the acyl group RCO–. Reactivity falls from left to right as the leaving group becomes a stronger base and resonance stabilisation of the derivative increases.',
        f: [
          ['Reactivity order', 'RCOCl > (RCO)₂O > RCOOR′ > RCONH₂'],
          ['Leaving group basicity', 'Cl⁻ < RCOO⁻ < R′O⁻ < NH₂⁻: weaker base, better leaving group'],
          ['Acid chloride', 'RCOOH + SOCl₂ → RCOCl + SO₂ + HCl; reacts with H₂O, R′OH, NH₃, amines'],
          ['Anhydride', '2RCOOH → (P₂O₅) (RCO)₂O + H₂O; or RCOCl + RCOONa → (RCO)₂O + NaCl'],
          ['Transesterification', 'RCOOR′ + R″OH ⇌ (H⁺) RCOOR″ + R′OH'],
          ['Claisen condensation', '2CH₃COOC₂H₅ → (C₂H₅ONa) CH₃COCH₂COOC₂H₅ + C₂H₅OH'],
          ['Hoffmann degradation', 'RCONH₂ + Br₂ + 4NaOH → RNH₂ + Na₂CO₃ + 2NaBr + 2H₂O'],
          ['Amide amphoteric', 'with HCl a salt; with Na a sodium salt and H₂']
        ],
        rx: [
          ['CH₃COCl + C₂H₅OH → CH₃COOC₂H₅ + HCl', 'Alcoholysis of an acid chloride (often with pyridine to take up HCl)'],
          ['CH₃COCl + 2NH₃ → CH₃CONH₂ + NH₄Cl', 'Ammonolysis: ethanamide'],
          ['CH₃COCl + CH₃NH₂ → CH₃CONHCH₃ + HCl', 'With a primary amine: N-methylethanamide'],
          ['CH₃COCl + CH₃COONa → (CH₃CO)₂O + NaCl', 'Preparation of ethanoic anhydride'],
          ['(CH₃CO)₂O + C₂H₅OH → CH₃COOC₂H₅ + CH₃COOH', 'Anhydride with an alcohol'],
          ['(CH₃CO)₂O + 2NH₃ → CH₃CONH₂ + CH₃COONH₄', 'Anhydride with ammonia'],
          ['(CH₃CO)₂O + PCl₅ → 2CH₃COCl + POCl₃', 'Anhydride with PCl₅'],
          ['CH₃COOC₂H₅ + NaOH → CH₃COONa + C₂H₅OH', 'Alkaline hydrolysis (saponification)'],
          ['CH₃COOCH₃ + C₂H₅OH ⇌ CH₃COOC₂H₅ + CH₃OH', 'Transesterification, acid catalyst'],
          ['CH₃COOC₂H₅ + NH₃ → CH₃CONH₂ + C₂H₅OH', 'Ammonolysis of an ester (slow)'],
          ['2CH₃COOC₂H₅ → CH₃COCH₂COOC₂H₅ + C₂H₅OH', 'Claisen condensation, C₂H₅ONa: ethyl acetoacetate'],
          ['CH₃COOC₂H₅ + PCl₅ → CH₃COCl + C₂H₅Cl + POCl₃', 'Ester with PCl₅'],
          ['CH₃C≡N + H₂O → CH₃CONH₂', 'Partial hydrolysis with cold conc. HCl'],
          ['2CH₃CONH₂ + 2Na → 2CH₃CONHNa + H₂', 'Acidic nature of the amide'],
          ['CH₃CONH₂ → CH₃C≡N + H₂O', 'P₂O₅, heat: dehydration to ethanenitrile'],
          ['CH₃CONH₂ + Br₂ + 4NaOH → CH₃NH₂ + Na₂CO₃ + 2NaBr + 2H₂O', 'Hoffmann degradation: methylamine (one carbon fewer)'],
          ['CH₃CONH₂ + 4[H] → CH₃CH₂NH₂ + H₂O', 'LiAlH₄ (or Na/C₂H₅OH): ethylamine']
        ],
        der: [
          {
            kind: 'Mechanism', h: 'Nucleophilic acyl substitution, and why the reactivity order is RCOCl > (RCO)₂O > RCOOR′ > RCONH₂',
            fig: FIG_DER,
            steps: [
              '<b>Addition:</b> the nucleophile (H₂O, R′OH, NH₃) attacks the δ+ carbonyl carbon of RCO–L; the π electrons move onto oxygen and a <b>tetrahedral intermediate</b> R–C(O⁻)(Nu)–L forms.',
              '<b>Elimination:</b> the lone pair on O⁻ re-forms C=O and the leaving group L⁻ is expelled. The overall result is substitution of L by Nu; the acyl group is kept.',
              '<b>Leaving group:</b> the step is easier when L⁻ is a weak base. Basicity rises Cl⁻ < RCOO⁻ < R′O⁻ < NH₂⁻, so the acid chloride reacts fastest and the amide slowest.',
              '<b>Resonance in the starting material:</b> the lone pair on L is shared with the C=O (R–C(=O)–L ↔ R–C(–O⁻)=L⁺). This is strongest for –NH₂ (least electronegative) and weakest for –Cl, so the amide is the most stabilised and least reactive.'
            ],
            res: 'RCO–L + Nu–H → RCO–Nu + H–L; reactivity RCOCl > (RCO)₂O > RCOOR′ > RCONH₂'
          }
        ],
        ex: [
          ['Why is acetic anhydride preferred to acetyl chloride for acetylation?', 'Acetyl chloride reacts violently, fumes in moist air and gives corrosive HCl. Acetic anhydride is <b>less reactive</b>, so the reaction is easier to control; it is less sensitive to moisture; its by-product is ethanoic acid, which is harmless and easily removed; and it is cheaper. It is used, for example, to make aspirin from salicylic acid.'],
          ['How are the following prepared? (a) acetic anhydride (b) ethyl acetate (c) acetamide. Give one equation each.', '(a) CH₃COCl + CH₃COONa → <b>(CH₃CO)₂O</b> + NaCl (or 2CH₃COOH → (P₂O₅, heat) (CH₃CO)₂O + H₂O).<br>(b) CH₃COOH + C₂H₅OH ⇌ (conc. H₂SO₄) <b>CH₃COOC₂H₅</b> + H₂O.<br>(c) CH₃COONH₄ → (heat) <b>CH₃CONH₂</b> + H₂O (or CH₃COCl + 2NH₃ → CH₃CONH₂ + NH₄Cl).'],
          ['Identify A to E: CH₃C≡N (C₂H₃N) with H₃O⁺ gives A; A with SOCl₂ gives B; B with benzene and anhydrous AlCl₃ gives C; C with Zn-Hg and conc. HCl gives D. A with NH₃ and heat gives E.', 'A: CH₃CN + 2H₂O + H⁺ → <b>CH₃COOH</b> (ethanoic acid).<br>B: CH₃COOH + SOCl₂ → <b>CH₃COCl</b> (ethanoyl chloride) + SO₂ + HCl.<br>C: Friedel-Crafts acylation → <b>C₆H₅COCH₃</b> (acetophenone).<br>D: Clemmensen reduction → <b>C₆H₅CH₂CH₃</b> (ethylbenzene).<br>E: CH₃COONH₄ → (heat) <b>CH₃CONH₂</b> (ethanamide).']
        ],
        rules: [['You can go down the reactivity ladder in one step, not up.', 'Acid chloride → anhydride, ester or amide is easy; amide → acid chloride needs hydrolysis to the acid first.'], ['Hoffmann degradation loses one carbon.', 'Ethanamide gives methylamine, benzamide gives aniline.'], ['Claisen condensation needs an α-H on the ester.', 'Ethyl benzoate and ethyl formate cannot form the carbanion themselves.']],
        hooks: [['“Clever Ants Eat Ants”', 'Chloride > Anhydride > Ester > Amide.'], ['Weak base, good leaver', 'Cl⁻ is the weakest base, so acid chlorides are the most reactive.']],
        mist: ['Writing the reactivity order with esters above anhydrides.', 'Saying amides are basic like amines. They are only very weakly basic and also weakly acidic (amphoteric).', 'Forgetting that alkaline hydrolysis of an ester gives the salt, not the free acid.', 'Writing the Hoffmann product with the same number of carbons as the amide.'],
        board: 'Reactivity order with reasons is a 3-mark question; preparations of acetic anhydride, ethyl acetate and acetamide are asked in the long “how are the following prepared” question; Claisen condensation, transesterification and Hoffmann degradation are 2-mark notes. Derivatives also appear in conversion chains.',
        ask: ['1 mark: the most reactive acid derivative towards hydrolysis', '2 marks: what is transesterification?', '3 marks: explain the order of reactivity of acid derivatives'],
        lab: 'derivorder'
      }
    ],
    sheet: [
      {
        h: 'Named reactions of aldehydes and ketones', head: ['Reaction', 'Reagent and conditions', 'What it does'],
        rows: [
          ['Reductive ozonolysis', 'O₃, then Zn and H₂O', 'C=C → two C=O; terminal =CH₂ gives HCHO'],
          ['Hydration of alkynes', '40% H₂SO₄, 1% HgSO₄', 'ethyne → ethanal; other alkynes → ketones'],
          ['Rosenmund reduction', 'H₂, Pd/BaSO₄', 'RCOCl → RCHO'],
          ['Stephen’s reaction', 'SnCl₂/HCl, then H₂O', 'RCN → RCH=NH → RCHO'],
          ['Etard reaction', 'CrO₂Cl₂ in CS₂, then H₃O⁺', 'toluene → benzaldehyde'],
          ['Gattermann-Koch', 'CO + HCl, anhydrous AlCl₃/CuCl', 'benzene → benzaldehyde'],
          ['Friedel-Crafts acylation', 'RCOCl, anhydrous AlCl₃', 'benzene → aryl ketone'],
          ['Clemmensen reduction', 'Zn-Hg, conc. HCl, heat', 'C=O → CH₂'],
          ['Wolff-Kishner reduction', 'NH₂NH₂, then C₂H₅ONa (or KOH), heat', 'C=O → CH₂ + N₂'],
          ['Haloform (iodoform)', 'I₂ + NaOH', 'CH₃CO– → CHI₃ + RCOO⁻'],
          ['Aldol condensation', 'dilute NaOH; heat to dehydrate', 'two molecules with α-H → β-hydroxy carbonyl → α,β-unsaturated'],
          ['Claisen-Schmidt', 'dilute NaOH, room temperature', 'ArCHO + CH₃CHO or CH₃COR → ArCH=CHCHO or ArCH=CHCOR'],
          ['Cannizzaro', '50% NaOH', '2RCHO (no α-H) → RCH₂OH + RCOONa'],
          ['Benzoin condensation', 'ethanolic KCN', '2C₆H₅CHO → C₆H₅CH(OH)COC₆H₅'],
          ['Perkin reaction', '(CH₃CO)₂O + CH₃COONa, heat', 'C₆H₅CHO → cinnamic acid'],
          ['Knoevenagel reaction', 'CH₂(COOH)₂, pyridine', 'C₆H₅CHO → cinnamic acid + CO₂'],
          ['Pinacol formation', 'Mg-Hg, H₂O', '2R₂CO → R₂C(OH)C(OH)R₂']
        ]
      },
      {
        h: 'Named reactions of acids and derivatives', head: ['Reaction', 'Reagent and conditions', 'What it does'],
        rows: [
          ['Esterification', 'R′OH, conc. H₂SO₄, heat', 'RCOOH ⇌ RCOOR′ (C–OH bond breaks)'],
          ['Decarboxylation', 'soda lime (NaOH + CaO), heat', 'RCOONa → RH (one carbon fewer)'],
          ['Kolbe electrolysis', 'electrolysis of aqueous RCOONa', '2RCOO⁻ → R–R + 2CO₂ (anode)'],
          ['Hell-Volhard-Zelinsky', 'Cl₂ or Br₂, red P', 'α-H → α-halogen'],
          ['Reduction', 'LiAlH₄; or HI + red P', 'RCOOH → RCH₂OH; or → RCH₃'],
          ['Transesterification', 'R″OH, H⁺', 'RCOOR′ → RCOOR″'],
          ['Claisen condensation', 'C₂H₅ONa', '2CH₃COOC₂H₅ → CH₃COCH₂COOC₂H₅'],
          ['Hoffmann degradation', 'Br₂ + NaOH', 'RCONH₂ → RNH₂ (one carbon fewer)'],
          ['Dehydration of amides', 'P₂O₅, heat', 'RCONH₂ → RCN']
        ]
      },
      {
        h: 'Tests', head: ['Test', 'Reagent', 'Positive result', 'Given by'],
        rows: [
          ['Tollens', 'ammoniacal AgNO₃', 'silver mirror', 'all aldehydes, HCOOH'],
          ['Fehling', 'CuSO₄ + alkaline Rochelle salt', 'red Cu₂O', 'aliphatic aldehydes, HCOOH'],
          ['Benedict', 'CuSO₄ + sodium citrate + Na₂CO₃ (TN book: NaOH)', 'red Cu₂O', 'aliphatic aldehydes'],
          ['Schiff', 'rosaniline hydrochloride + SO₂', 'pink colour restored', 'aldehydes (propanone slowly)'],
          ['2,4-DNP', '2,4-dinitrophenylhydrazine', 'orange-yellow precipitate', 'aldehydes and ketones'],
          ['Iodoform', 'I₂ + NaOH', 'yellow CHI₃', 'CH₃CO– and CH₃CH(OH)– compounds'],
          ['NaHCO₃', 'aqueous NaHCO₃', 'brisk effervescence (CO₂)', 'carboxylic acids (not phenols)'],
          ['Ester test', 'ethanol + conc. H₂SO₄, warm', 'fruity smell', 'carboxylic acids']
        ]
      },
      {
        h: 'pKa values at 298 K (TN book)', head: ['Acid', 'pKa'],
        rows: [['Cl₃CCOOH', '0.64'], ['Cl₂CHCOOH', '1.26'], ['o-nitrobenzoic acid', '2.17'], ['FCH₂COOH', '2.59'], ['ClCH₂COOH', '2.87'], ['BrCH₂COOH', '2.90'], ['ICH₂COOH', '3.17'], ['p-nitrobenzoic acid', '3.44'], ['m-nitrobenzoic acid', '3.49'], ['HCOOH', '3.75'], ['C₆H₅COOH', '4.20'], ['CH₃COOH', '4.76'], ['CH₃CH₂COOH', '4.88']],
        note: 'Smaller pKa means a stronger acid. $pK_a = -\\log K_a$, so $K_a = 10^{-pK_a}$.'
      },
      {
        h: 'Orders and formulas',
        rows: [
          ['Nucleophilic addition', 'HCHO > CH₃CHO > CH₃COCH₃ > C₆H₅COCH₃ > C₆H₅COC₆H₅'],
          ['Boiling points (similar mass)', 'alkane < aldehyde < ketone < alcohol < carboxylic acid'],
          ['Acidity', 'RCOOH > ArOH > H₂O > ROH > RC≡CH'],
          ['Electron-withdrawing power', '–NO₂ > –CN > –F > –Cl > –Br > –I > –C₆H₅'],
          ['Derivatives', 'RCOCl > (RCO)₂O > RCOOR′ > RCONH₂'],
          ['Weak acid', '$[H_3O^+] = \\sqrt{K_a C}$, $\\alpha = \\sqrt{\\frac{K_a}{C}}$, $pH = -\\log[H_3O^+]$'],
          ['Grignard products', 'HCHO → 1° alcohol; RCHO → 2°; R₂CO → 3°; CO₂ → RCOOH']
        ]
      }
    ],
    labs: [
      {
        id: 'rxsort', icon: '🧩', title: 'Reagent to product sort', desc: 'Each card gives a starting compound and a reagent. Decide what kind of product forms: an alcohol, a hydrocarbon, an acid or its salt, a C=N compound, or a condensation product with a new C–C bond.', type: 'sort',
        cats: ['Alcohol', 'Hydrocarbon', 'Acid or its salt', 'C=N compound', 'New C–C bond (condensation)'],
        items: [
          ['Propanone + Zn-Hg / conc. HCl, heat', 1, 'Clemmensen reduction turns C=O into CH₂: propane.'],
          ['Propanone + NH₂NH₂, then C₂H₅ONa and heat', 1, 'Wolff-Kishner reduction: the hydrazone loses N₂ and gives propane.'],
          ['Ethanal + LiAlH₄, then H₂O', 0, 'Hydride reduction of an aldehyde gives a primary alcohol, ethanol.'],
          ['Butanal + NaBH₄', 0, 'NaBH₄ reduces the aldehyde to butan-1-ol.'],
          ['Methanal + CH₃MgBr, then H₃O⁺', 0, 'Grignard addition to methanal gives a primary alcohol, ethanol.'],
          ['Propanone + CH₃MgBr, then H₃O⁺', 0, 'A ketone with a Grignard reagent gives a tertiary alcohol, 2-methylpropan-2-ol.'],
          ['Ethanoic acid + LiAlH₄, then H₃O⁺', 0, 'LiAlH₄ reduces –COOH to –CH₂OH: ethanol.'],
          ['Sodium ethanoate + soda lime, heat', 1, 'Decarboxylation removes CO₂: methane.'],
          ['Ethanoic acid + HI / red phosphorus, heat', 1, 'Complete reduction gives ethane.'],
          ['Ethanal + Tollens’ reagent, warm', 2, 'The aldehyde is oxidised to the ethanoate ion while silver deposits.'],
          ['Toluene + alkaline KMnO₄, heat, then H₃O⁺', 2, 'Side-chain oxidation gives benzoic acid.'],
          ['Ethanenitrile + dilute HCl, heat', 2, 'Hydrolysis of a nitrile gives ethanoic acid (and NH₄Cl).'],
          ['Propanone + hydroxylamine (weak acid)', 3, 'Addition then loss of water: the oxime (CH₃)₂C=N–OH.'],
          ['Benzaldehyde + aniline, trace of acid', 3, 'Schiff base: C₆H₅CH=N–C₆H₅.'],
          ['Ethanal + semicarbazide', 3, 'Semicarbazone CH₃CH=N–NHCONH₂.'],
          ['Ethanal + dilute NaOH, warm', 4, 'Aldol: two molecules join by a new C–C bond to give 3-hydroxybutanal.'],
          ['Benzaldehyde + ethanal, dilute NaOH', 4, 'Claisen-Schmidt condensation: cinnamaldehyde, C₆H₅CH=CHCHO.'],
          ['Benzaldehyde + ethanolic KCN', 4, 'Benzoin condensation joins two benzaldehyde molecules by a C–C bond.']
        ]
      },
      {
        id: 'testid', icon: '🧫', title: 'Identify the unknown bottle', desc: 'A bottle holds one of seven compounds. Run the laboratory tests one at a time, read what you see, then decide which compound it is. Use as few tests as you can.', type: 'custom',
        html: function (S) {
          if (S.tu == null) { S.tu = Math.floor(Math.random() * UNK.length); S.tr = {}; S.gu = null; }
          var u = UNK[S.tu], n = Object.keys(S.tr).length;
          var h = '<p class="oc-small">This bench uses textbook results for pure compounds. In a real laboratory, add the reagent to a few drops of the sample, warm where the test needs it, and compare with a blank.</p>';
          h += '<div class="oc-ctl"><label>Run a test</label>' + TESTS.map(function (t) { return '<button type="button" class="oc-pill" data-act="t:' + t[0] + '" aria-pressed="' + (S.tr[t[0]] != null) + '">' + t[1] + '</button>'; }).join('') + '</div>';
          h += '<div class="oc-out">' + (n ? TESTS.filter(function (t) { return S.tr[t[0]] != null; }).map(function (t) {
            var r = u.r[t[0]], obs = (u.note && u.note[t[0]]) || (r ? t[2] : t[3]);
            return '<p style="margin:4px 0;color:var(--ink)"><b>' + t[1] + ':</b> ' + obs + '</p>'; }).join('') : '<p class="oc-small" style="margin:0">No tests run yet. Start with the test that splits the seven compounds best.</p>') + '</div>';
          h += '<div class="oc-ctl" style="margin-top:10px"><label>The bottle holds</label>' + UNK.map(function (x, i) { return '<button type="button" class="oc-pill' + (S.gu === i ? (i === S.tu ? ' ok' : ' or') : '') + '" data-act="g:' + i + '"' + (S.gu === S.tu ? ' disabled' : '') + '>' + x.n + '</button>'; }).join('') + '</div>';
          if (S.gu != null) h += S.gu === S.tu ? '<div class="oc-good">✓ Right: it is ' + u.n + ' (you used ' + n + ' test' + (n === 1 ? '' : 's') + '). ' + u.why + '</div>' : '<div class="oc-alert">✗ Not ' + UNK[S.gu].n + '. ' + UNK[S.gu].why + ' Check which result does not fit, or run another test.</div>';
          return h + '<div class="oc-btns" style="margin-top:12px"><button type="button" class="oc-btn ghost" data-act="new">↻ New bottle</button></div>';
        },
        act: function (a, S) {
          if (a === 'new') { S.tu = Math.floor(Math.random() * UNK.length); S.tr = {}; S.gu = null; return; }
          var p = a.split(':');
          if (p[0] === 't') S.tr[p[1]] = 1;
          if (p[0] === 'g') S.gu = +p[1];
        }
      },
      {
        id: 'acidorder', icon: '📶', title: 'Acidity ladder', desc: 'Tap the acids from the strongest to the weakest. Think about the number of halogens, their electronegativity, the phenyl group and alkyl groups. The pKa values are in the formula sheet if you get stuck.', type: 'order',
        items: ['Cl₃CCOOH (trichloroethanoic acid)', 'Cl₂CHCOOH (dichloroethanoic acid)', 'FCH₂COOH (fluoroethanoic acid)', 'ClCH₂COOH (chloroethanoic acid)', 'BrCH₂COOH (bromoethanoic acid)', 'ICH₂COOH (iodoethanoic acid)', 'HCOOH (methanoic acid)', 'C₆H₅COOH (benzoic acid)', 'CH₃COOH (ethanoic acid)', 'CH₃CH₂COOH (propanoic acid)'],
        done: 'Strongest to weakest: more and more electronegative halogens on the α-carbon stabilise the carboxylate ion; the phenyl ring withdraws slightly; alkyl groups release electrons and weaken the acid. pKa runs 0.64, 1.26, 2.59, 2.87, 2.90, 3.17, 3.75, 4.20, 4.76, 4.88.'
      },
      {
        id: 'derivorder', icon: '🪜', title: 'Acid derivatives: most to least reactive', desc: 'Tap the four derivatives in order of reactivity towards nucleophiles such as water, starting with the most reactive.', type: 'order',
        items: ['CH₃COCl (ethanoyl chloride): leaving group Cl⁻', '(CH₃CO)₂O (ethanoic anhydride): leaving group CH₃COO⁻', 'CH₃COOC₂H₅ (ethyl ethanoate): leaving group C₂H₅O⁻', 'CH₃CONH₂ (ethanamide): leaving group NH₂⁻'],
        done: 'RCOCl > (RCO)₂O > RCOOR′ > RCONH₂. The leaving group gets more basic (worse at leaving) down the list, and resonance from the lone pair on N makes the amide the most stable.'
      },
      {
        id: 'cnorder', icon: '🎯', title: 'Carbonyl compounds: most to least reactive', desc: 'Tap the five carbonyl compounds in order of reactivity towards nucleophilic addition (for example with HCN), starting with the most reactive.', type: 'order',
        items: ['HCHO (methanal)', 'CH₃CHO (ethanal)', 'CH₃COCH₃ (propanone)', 'C₆H₅COCH₃ (acetophenone)', 'C₆H₅COC₆H₅ (benzophenone)'],
        done: 'Each alkyl group releases electrons (+I) and crowds the carbonyl carbon, so methanal > ethanal > propanone. A benzene ring also feeds electrons to the C=O by resonance and is bulky, so the aromatic ketones come last, benzophenone with two rings the slowest.'
      },
      {
        id: 'rxbal', icon: '⚖️', title: 'Balance the unit’s equations', desc: 'Nine equations from this unit: iodoform, Kolbe electrolysis, Hoffmann degradation, urotropine, HI reduction, PCl₃, calcium salts, Claisen condensation and benzal chloride. Enter the smallest whole-number coefficients.', type: 'balance',
        eqs: [
          { s: [['CH₃COCH₃', { C: 3, H: 6, O: 1 }], ['I₂', { I: 2 }], ['NaOH', { Na: 1, O: 1, H: 1 }]], p: [['CHI₃', { C: 1, H: 1, I: 3 }], ['CH₃COONa', { C: 2, H: 3, O: 2, Na: 1 }], ['NaI', { Na: 1, I: 1 }], ['H₂O', { H: 2, O: 1 }]], ans: [1, 3, 4, 1, 1, 3, 3], note: 'The iodoform reaction: three α-hydrogens are replaced, then CI₃⁻ is cut off.' },
          { s: [['CH₃COONa', { C: 2, H: 3, O: 2, Na: 1 }], ['H₂O', { H: 2, O: 1 }]], p: [['C₂H₆', { C: 2, H: 6 }], ['CO₂', { C: 1, O: 2 }], ['NaOH', { Na: 1, O: 1, H: 1 }], ['H₂', { H: 2 }]], ans: [2, 2, 1, 2, 2, 1], note: 'Kolbe electrolysis: ethane and CO₂ at the anode, H₂ at the cathode.' },
          { s: [['CH₃CONH₂', { C: 2, H: 5, O: 1, N: 1 }], ['Br₂', { Br: 2 }], ['NaOH', { Na: 1, O: 1, H: 1 }]], p: [['CH₃NH₂', { C: 1, H: 5, N: 1 }], ['Na₂CO₃', { Na: 2, C: 1, O: 3 }], ['NaBr', { Na: 1, Br: 1 }], ['H₂O', { H: 2, O: 1 }]], ans: [1, 1, 4, 1, 1, 2, 2], note: 'Hoffmann degradation: the amide loses its carbonyl carbon as carbonate.' },
          { s: [['HCHO', { C: 1, H: 2, O: 1 }], ['NH₃', { N: 1, H: 3 }]], p: [['(CH₂)₆N₄', { C: 6, H: 12, N: 4 }], ['H₂O', { H: 2, O: 1 }]], ans: [6, 4, 1, 6], note: 'Urotropine (hexamethylenetetramine).' },
          { s: [['CH₃COOH', { C: 2, H: 4, O: 2 }], ['HI', { H: 1, I: 1 }]], p: [['C₂H₆', { C: 2, H: 6 }], ['H₂O', { H: 2, O: 1 }], ['I₂', { I: 2 }]], ans: [1, 6, 1, 2, 3], note: 'Complete reduction of ethanoic acid by HI and red phosphorus.' },
          { s: [['CH₃COOH', { C: 2, H: 4, O: 2 }], ['PCl₃', { P: 1, Cl: 3 }]], p: [['CH₃COCl', { C: 2, H: 3, O: 1, Cl: 1 }], ['H₃PO₃', { H: 3, P: 1, O: 3 }]], ans: [3, 1, 3, 1], note: 'Phosphorus trichloride makes three molecules of acid chloride.' },
          { s: [['(HCOO)₂Ca', { C: 2, H: 2, O: 4, Ca: 1 }], ['(CH₃COO)₂Ca', { C: 4, H: 6, O: 4, Ca: 1 }]], p: [['CH₃CHO', { C: 2, H: 4, O: 1 }], ['CaCO₃', { Ca: 1, C: 1, O: 3 }]], ans: [1, 1, 2, 2], note: 'Dry distillation of calcium acetate with calcium formate gives ethanal.' },
          { s: [['CH₃COOC₂H₅', { C: 4, H: 8, O: 2 }]], p: [['CH₃COCH₂COOC₂H₅', { C: 6, H: 10, O: 3 }], ['C₂H₅OH', { C: 2, H: 6, O: 1 }]], ans: [2, 1, 1], note: 'Claisen condensation (sodium ethoxide): ethyl acetoacetate.' },
          { s: [['C₆H₅CH₃', { C: 7, H: 8 }], ['Cl₂', { Cl: 2 }]], p: [['C₆H₅CHCl₂', { C: 7, H: 6, Cl: 2 }], ['HCl', { H: 1, Cl: 1 }]], ans: [1, 2, 1, 2], note: 'Side-chain chlorination of toluene gives benzal chloride.' }
        ]
      },
      {
        id: 'acidcalc', icon: '🧮', title: 'Acid strength calculator', desc: 'Fresh numbers each time, using the TN book’s pKa values: Ka from pKa, pKa from Ka, how many times stronger one acid is, and the pH and degree of ionisation of a weak acid solution.', type: 'calc',
        gens: [
          { name: 'Ka from pKa', gen: function (R) { var a = R.pick(ACIDS), Ka = Math.pow(10, -a[1]);
            return { q: 'The pKa of <b>' + a[0] + '</b> at 298 K is <b>' + a[1].toFixed(2) + '</b>. Find its acid dissociation constant Ka.', ans: Ka, unit: '', dp: 6, show: sci(Ka, 2), tol: 0.02,
              steps: '$K_a = 10^{-pK_a}$<br>$= 10^{-' + a[1].toFixed(2) + '}$<br>= <b>' + sci(Ka, 2) + '</b>.<br>(You can type it as ' + Ka.toExponential(2) + '.)' }; } },
          { name: 'pKa from Ka', gen: function (R) { var a = R.pick(ACIDS), Ka = +Math.pow(10, -a[1]).toPrecision(3), p = -Math.log(Ka) / Math.LN10;
            return { q: 'An acid has Ka = <b>' + sci(Ka, 2) + '</b> at 298 K. Find its pKa. (This is the value for ' + a[0] + '.)', ans: p, unit: '', dp: 2, tol: 0.006 / p,
              steps: '$pK_a = -\\log K_a$<br>$= -\\log(' + texsci(Ka, 2) + ')$<br>= <b>' + fm(p, 2) + '</b>.<br>A smaller pKa means a stronger acid.' }; } },
          { name: 'How many times stronger?', gen: function (R) { var i = R.int(0, ACIDS.length - 2), j = R.int(i + 1, ACIDS.length - 1), a = ACIDS[i], b = ACIDS[j], d = b[1] - a[1], r = Math.pow(10, d);
            return { q: 'pKa values: <b>' + a[0] + '</b> ' + a[1].toFixed(2) + ', <b>' + b[0] + '</b> ' + b[1].toFixed(2) + '. How many times larger is the Ka of ' + a[0] + ' than that of ' + b[0] + '?', ans: r, unit: 'times', dp: 2, tol: 0.02,
              steps: '$\\frac{K_{a1}}{K_{a2}} = 10^{pK_{a2} - pK_{a1}}$<br>$= 10^{' + b[1].toFixed(2) + ' - ' + a[1].toFixed(2) + '} = 10^{' + d.toFixed(2) + '}$<br>= <b>' + fm(r, 2) + '</b> times.<br>' + a[0].charAt(0).toUpperCase() + a[0].slice(1) + ' is the stronger acid: its pKa is smaller.' }; } },
          { name: 'pH of a weak acid', gen: function (R) { var a = R.pick(WEAK), C = R.pick([0.02, 0.05, 0.1, 0.2, 0.25, 0.5]), Ka = Math.pow(10, -a[1]), h = Math.sqrt(Ka * C), pH = -Math.log(h) / Math.LN10;
            return { q: 'Find the pH of a <b>' + C + ' M</b> solution of <b>' + a[0] + '</b> (pKa = ' + a[1].toFixed(2) + ') at 298 K, using $[H_3O^+] = \\sqrt{K_a C}$.', ans: pH, unit: '', dp: 2, tol: 0.005,
              steps: 'Ka = $10^{-' + a[1].toFixed(2) + '}$ = ' + sci(Ka, 3) + '.<br>$[H_3O^+] = \\sqrt{K_a C}$ = √(' + sci(Ka, 3) + ' × ' + C + ') = √(' + sci(Ka * C, 3) + ') = ' + sci(h, 3) + ' M.<br>$pH = -\\log[H_3O^+]$ = <b>' + fm(pH, 2) + '</b>.' }; } },
          { name: 'Degree of ionisation', gen: function (R) { var a = R.pick(WEAK), C = R.pick([0.02, 0.05, 0.1, 0.2, 0.25, 0.5]), Ka = Math.pow(10, -a[1]), al = Math.sqrt(Ka / C);
            return { q: 'Find the percentage ionisation of <b>' + a[0] + '</b> (pKa = ' + a[1].toFixed(2) + ') in a <b>' + C + ' M</b> solution, using $\\alpha = \\sqrt{\\frac{K_a}{C}}$.', ans: al * 100, unit: '%', dp: 2, tol: 0.02,
              steps: 'Ka = $10^{-' + a[1].toFixed(2) + '}$ = ' + sci(Ka, 3) + '.<br>$\\alpha = \\sqrt{\\frac{K_a}{C}}$ = √(' + sci(Ka, 3) + ' / ' + C + ') = ' + fm(al, 4) + '.<br>Percentage ionised = <b>' + fm(al * 100, 2) + '%</b>. A dilute solution is ionised more than a concentrated one (Ostwald’s dilution law, Unit 8).' }; } }
        ]
      }
    ],
    quiz: [
      { t: 'MCQ', topic: 'nucadd', q: 'The formation of a cyanohydrin from propanone is an example of', o: ['electrophilic substitution', 'nucleophilic substitution', 'nucleophilic addition', 'electrophilic addition'], a: 2, why: 'CN⁻ (from HCN with a trace of base) attacks the carbonyl carbon and H⁺ then goes to oxygen: a nucleophile adds across C=O.' },
      { t: 'MCQ', topic: 'nderiv', q: 'Methanal reacts with ammonia to give', o: ['hexamethylenetetramine (urotropine)', 'ethanal ammonia', 'methanamide', 'methanamine'], a: 0, why: '6HCHO + 4NH₃ → (CH₂)₆N₄ + 6H₂O. Methanal gives urotropine; other aldehydes give aldimines or aldehyde-ammonia adducts.' },
      { t: 'MCQ', topic: 'redox', q: 'The reagent used in Clemmensen reduction is', o: ['NH₂NH₂ followed by C₂H₅ONa', 'Zn-Hg and concentrated HCl', 'LiAlH₄', 'H₂ with Pd/BaSO₄'], a: 1, why: 'Zinc amalgam and concentrated HCl reduce C=O to CH₂. Hydrazine with a base is Wolff-Kishner; Pd/BaSO₄ is Rosenmund.' },
      { t: 'MCQ', topic: 'aldol', q: 'Which of these does not undergo aldol condensation?', o: ['ethanal', 'propanone', '2,2-dimethylpropanal', 'propanal'], a: 2, why: '(CH₃)₃C–CHO has no α-hydrogen, so no carbanion (enolate) can form. It undergoes the Cannizzaro reaction instead.' },
      { t: 'MCQ', topic: 'benz', q: 'Which reaction is an example of disproportionation?', o: ['aldol condensation', 'Perkin reaction', 'benzoin condensation', 'Cannizzaro reaction'], a: 3, why: 'In the Cannizzaro reaction one molecule of the aldehyde is oxidised to the acid salt and another is reduced to the alcohol.' },
      { t: 'MCQ', topic: 'tests', q: 'Which reagent distinguishes ethanal from benzaldehyde?', o: ['Tollens’ reagent', 'Fehling’s solution', '2,4-dinitrophenylhydrazine', 'Schiff’s reagent'], a: 1, why: 'Ethanal reduces Fehling’s solution to red Cu₂O; benzaldehyde does not. Both give the other three tests.' },
      { t: 'MCQ', topic: 'prepak', q: 'Rosenmund reduction converts', o: ['an acid chloride into an aldehyde', 'a nitrile into an aldehyde', 'a carboxylic acid into an alcohol', 'an aldehyde into an alkane'], a: 0, why: 'RCOCl + H₂ → RCHO + HCl over Pd poisoned with BaSO₄, which stops the reduction at the aldehyde.' },
      { t: 'MCQ', topic: 'prepar', q: 'The Etard reagent is', o: ['CrO₃ in acetic anhydride', 'CrO₂Cl₂ in CS₂', 'SnCl₂ and HCl', 'CO and HCl with anhydrous AlCl₃'], a: 1, why: 'Chromyl chloride in carbon disulphide oxidises toluene to a brown complex that hydrolyses to benzaldehyde.' },
      { t: 'MCQ', topic: 'prepak', q: 'Propyne with dilute H₂SO₄ and HgSO₄ gives', o: ['propanal', 'propanone', 'propan-1-ol', 'propanoic acid'], a: 1, why: 'Water adds by Markovnikov’s rule to give the enol CH₃C(OH)=CH₂, which tautomerises to propanone. Only ethyne gives an aldehyde.' },
      { t: 'MCQ', topic: 'prepak', q: 'Reductive ozonolysis of 2-methylbut-2-ene gives', o: ['butanone and methanal', 'propanal and ethanal', 'propanone and ethanal', 'two molecules of propanone'], a: 2, why: '(CH₃)₂C=CHCH₃: cut the double bond and put O on each carbon. The left carbon gives (CH₃)₂C=O, the right gives CH₃CHO.' },
      { t: 'MCQ', topic: 'acidrx', q: 'The reagent used in the Hell-Volhard-Zelinsky reaction is', o: ['Br₂ with FeBr₃', 'Br₂ with NaOH', 'Br₂ in CCl₄ in the dark', 'Br₂ with red phosphorus'], a: 3, why: 'Halogen with red phosphorus replaces an α-hydrogen of the acid. Br₂/FeBr₃ substitutes the ring; Br₂/NaOH is Hoffmann degradation.' },
      { t: 'MCQ', topic: 'acidity', q: 'Which is the strongest acid?', o: ['CH₃COOH', 'ClCH₂COOH', 'Cl₂CHCOOH', 'FCH₂COOH'], a: 2, why: 'Two chlorine atoms withdraw more electron density than one fluorine. pKa: Cl₂CHCOOH 1.26, FCH₂COOH 2.59, ClCH₂COOH 2.87, CH₃COOH 4.76.' },
      { t: 'MCQ', topic: 'derivs', q: 'Which acid derivative is hydrolysed fastest by water?', o: ['CH₃COCl', '(CH₃CO)₂O', 'CH₃COOC₂H₅', 'CH₃CONH₂'], a: 0, why: 'Cl⁻ is the weakest base and the best leaving group, and Cl gives the least resonance stabilisation. Order: acid chloride > anhydride > ester > amide.' },
      { t: 'MCQ', topic: 'acidrx', q: 'Sodium ethanoate heated with soda lime gives', o: ['ethane', 'methane', 'ethene', 'propane'], a: 1, why: 'Decarboxylation: CH₃COONa + NaOH → CH₄ + Na₂CO₃ (CaO). The product has one carbon fewer.' },
      { t: 'MCQ', topic: 'acidrx', q: 'Kolbe electrolysis of aqueous sodium propanoate gives at the anode', o: ['ethane', 'propane', 'butane', 'hexane'], a: 2, why: '2C₂H₅COO⁻ → 2C₂H₅• + 2CO₂ + 2e⁻; two ethyl radicals join to give C₂H₅–C₂H₅, butane.' },
      { t: 'MCQ', topic: 'nucadd', q: 'CH₃COOH with PCl₅ gives A; A with benzene and anhydrous AlCl₃ gives B; B with CH₃MgBr followed by hydrolysis gives C. C is', o: ['1-phenylethanol', '1-phenylpropan-1-ol', '2-phenylpropan-1-ol', '2-phenylpropan-2-ol'], a: 3, why: 'A is CH₃COCl, B is acetophenone C₆H₅COCH₃, and a Grignard reagent turns a ketone into a tertiary alcohol: C₆H₅C(OH)(CH₃)₂, 2-phenylpropan-2-ol.' },
      { t: 'MCQ', topic: 'benz', q: 'Benzaldehyde heated with acetic anhydride and sodium acetate gives', o: ['benzoin', 'cinnamaldehyde', 'cinnamic acid', 'benzyl alcohol'], a: 2, why: 'This is the Perkin reaction: C₆H₅CHO + (CH₃CO)₂O → C₆H₅CH=CHCOOH + CH₃COOH.' },
      { t: 'MCQ', topic: 'struct', q: 'The hybridisation of the carbonyl carbon is', o: ['sp²', 'sp', 'sp³', 'sp³d'], a: 0, why: 'The carbonyl carbon forms three σ bonds in a plane at about 120° and one π bond with oxygen through its unhybridised p orbital.' },
      { t: 'MCQ', topic: 'nomen', q: 'The IUPAC name of (CH₃)₂CHCH₂CHO is', o: ['2-methylbutanal', '3-methylbutanal', '3-methylbutan-2-one', '2-methylbutan-4-al'], a: 1, why: 'Number from the CHO carbon (C1). The methyl group is on C3 of a four-carbon chain: 3-methylbutanal.' },
      { t: 'MCQ', topic: 'acids', q: 'Carboxylic acids boil at higher temperatures than alcohols of similar molar mass because they', o: ['ionise completely', 'have only a C=O dipole', 'are non-polar', 'exist as hydrogen-bonded dimers'], a: 3, why: 'Two hydrogen bonds hold a pair of acid molecules together as a cyclic dimer, even in the vapour, so more energy is needed to separate them.' },
      { t: 'AR', topic: 'acidrx', as: '2,2-Dimethylpropanoic acid does not undergo the Hell-Volhard-Zelinsky reaction.', re: 'It has no hydrogen atom on the α-carbon.', a: 0, why: 'HVZ replaces an α-hydrogen. In (CH₃)₃C–COOH the α-carbon carries three methyl groups and no hydrogen, so R explains A.' },
      { t: 'AR', topic: 'acidity', as: 'Benzoic acid is a stronger acid than ethanoic acid.', re: 'The phenyl group releases electrons by its +I effect.', a: 2, why: 'A is true (pKa 4.20 against 4.76). R is false: the sp² carbons of the phenyl ring withdraw electrons (–I), which stabilises the benzoate ion.' },
      { t: 'AR', topic: 'aldol', as: 'Methanal undergoes aldol condensation with dilute NaOH.', re: 'Methanal has no α-hydrogen atom.', a: 3, why: 'R is true, and that is exactly why A is false: with no α-hydrogen, methanal cannot form an enolate. With concentrated alkali it gives the Cannizzaro reaction.' },
      { t: 'AR', topic: 'redox', as: 'Propanone gives a yellow precipitate with iodine and sodium hydroxide.', re: 'Propanone is a ketone.', a: 1, why: 'Both are true, but being a ketone is not the reason: the test needs a CH₃CO– group. Pentan-3-one is a ketone and gives no iodoform.' },
      { t: 'SA', m: 2, topic: 'nomen', q: 'Write the IUPAC names of (a) CH₃COCH₂CH₃ and (b) C₆H₅COCH₃.', sol: '(a) The chain has four carbons with C=O at C2: <b>butan-2-one</b> (butanone; common name ethyl methyl ketone).<br>(b) Two-carbon chain with the ketone carbon at C1 carrying a phenyl group: <b>1-phenylethan-1-one</b> (acetophenone).' },
      { t: 'SA', m: 2, topic: 'prepak', q: 'What is Rosenmund reduction? Why is the catalyst poisoned with BaSO₄?', sol: 'An acid chloride is reduced to an aldehyde by hydrogen over palladium supported on barium sulphate: CH₃COCl + H₂ → CH₃CHO + HCl (Pd/BaSO₄).<br>BaSO₄ (often with a little sulphur or quinoline) poisons the catalyst so that the aldehyde is not reduced further to the alcohol.' },
      { t: 'SA', m: 2, topic: 'tests', q: 'How will you distinguish ethanal from propanone? Give one test with the observation.', sol: '<b>Tollens’ test:</b> warm each with ammoniacal silver nitrate. Ethanal gives a silver mirror (CH₃CHO is oxidised to CH₃COO⁻ and Ag⁺ is reduced to Ag). Propanone gives no mirror.<br>Fehling’s test works the same way: ethanal gives a red precipitate of Cu₂O, propanone does not.' },
      { t: 'SA', m: 2, topic: 'acidrx', q: 'Write Kolbe’s electrolysis of sodium ethanoate with the reactions at each electrode.', sol: 'Overall: 2CH₃COONa + 2H₂O → C₂H₆ + 2CO₂ + 2NaOH + H₂.<br>Anode: 2CH₃COO⁻ → 2CH₃COO• + 2e⁻; 2CH₃COO• → 2CH₃• + 2CO₂; 2CH₃• → CH₃–CH₃ (ethane).<br>Cathode: 2H₂O + 2e⁻ → H₂ + 2OH⁻ (the OH⁻ stays with Na⁺ as NaOH).' },
      { t: 'SA', m: 2, topic: 'redox', q: 'What is the iodoform test? Which of methanol and ethanol gives it?', sol: 'A compound with a CH₃CO– group (or a CH₃CH(OH)– group, which is oxidised to it) warmed with I₂ and NaOH gives a yellow precipitate of iodoform, CHI₃, with an antiseptic smell.<br>CH₃COCH₃ + 3I₂ + 4NaOH → CHI₃ + CH₃COONa + 3NaI + 3H₂O.<br><b>Ethanol</b> gives it (CH₃CH₂OH is oxidised to CH₃CHO); methanol does not.' },
      { t: 'SA', m: 2, topic: 'acidrx', q: 'What is the Hell-Volhard-Zelinsky reaction? Give an example.', sol: 'A carboxylic acid with an α-hydrogen, heated with chlorine or bromine in the presence of red phosphorus, has its α-hydrogen replaced by a halogen.<br>CH₃COOH + Cl₂ → ClCH₂COOH + HCl (red P); with more chlorine, Cl₂CHCOOH and then Cl₃CCOOH form.' },
      { t: 'SA', m: 3, topic: 'nucadd', q: 'Write the mechanism of the addition of HCN to propanone.', sol: '<b>Step 1:</b> a trace of base generates the nucleophile: HCN + OH⁻ → CN⁻ + H₂O.<br><b>Step 2 (slow):</b> CN⁻ attacks the electron-poor carbonyl carbon; the π electrons move onto oxygen, giving a tetrahedral alkoxide ion (CH₃)₂C(O⁻)CN.<br><b>Step 3 (fast):</b> the alkoxide takes H⁺ from HCN (or water), giving the cyanohydrin (CH₃)₂C(OH)CN, acetone cyanohydrin (2-hydroxy-2-methylpropanenitrile), and regenerating CN⁻.<br>The reaction is a nucleophilic addition.' },
      { t: 'SA', m: 3, topic: 'benz', q: 'What is the Cannizzaro reaction? Write its mechanism with benzaldehyde.', sol: 'An aldehyde with no α-hydrogen, with concentrated (50%) NaOH, disproportionates: 2C₆H₅CHO + NaOH → C₆H₅CH₂OH + C₆H₅COONa.<br><b>Step 1:</b> OH⁻ adds to the carbonyl carbon of one molecule, giving the anion C₆H₅CH(OH)O⁻.<br><b>Step 2:</b> this anion transfers a hydride ion (H⁻) to the carbonyl carbon of a second molecule: the first becomes C₆H₅COOH and the second C₆H₅CH₂O⁻.<br><b>Step 3:</b> proton exchange gives C₆H₅COO⁻ (as the sodium salt) and C₆H₅CH₂OH. One molecule is oxidised and the other reduced.' },
      { t: 'SA', m: 3, topic: 'acidity', q: 'How do substituents affect the acidity of carboxylic acids? Explain with examples.', sol: 'Acidity depends on how stable the carboxylate ion is.<br><b>Electron-withdrawing groups</b> (–I: halogens, –NO₂, –CN) pull electron density from the COO⁻ group, spread its negative charge and increase acidity. The effect grows with the number of groups (Cl₃CCOOH pKa 0.64 > Cl₂CHCOOH 1.26 > ClCH₂COOH 2.87), with electronegativity (F > Cl > Br > I) and as the group comes nearer the COOH.<br><b>Electron-releasing groups</b> (+I: alkyl) intensify the negative charge and decrease acidity: HCOOH 3.75 > CH₃COOH 4.76 > CH₃CH₂COOH 4.88.' },
      { t: 'SA', m: 3, topic: 'prepar', q: 'How is benzaldehyde prepared by (a) the Etard reaction (b) the Gattermann-Koch reaction (c) from benzal chloride?', sol: '(a) <b>Etard:</b> toluene with chromyl chloride in CS₂ forms a brown chromium complex, which is hydrolysed by water to benzaldehyde: C₆H₅CH₃ + CrO₂Cl₂ → complex → C₆H₅CHO.<br>(b) <b>Gattermann-Koch:</b> benzene with carbon monoxide and HCl under pressure, with anhydrous AlCl₃ (and a little CuCl). CO and HCl act like formyl chloride: C₆H₆ + CO → C₆H₅CHO.<br>(c) Toluene is chlorinated in the side chain (Cl₂, light) to C₆H₅CHCl₂, which on hydrolysis (water at about 373 K) gives C₆H₅CH(OH)₂ → C₆H₅CHO + H₂O.' },
      { t: 'SA', m: 3, topic: 'nderiv', q: 'Write the products when propanone reacts with (a) hydroxylamine (b) hydrazine (c) phenylhydrazine.', sol: 'Each is an addition followed by loss of water (addition-elimination), in weakly acidic solution.<br>(a) (CH₃)₂C=O + NH₂OH → (CH₃)₂C=N–OH + H₂O: <b>acetone oxime</b>.<br>(b) (CH₃)₂C=O + NH₂NH₂ → (CH₃)₂C=N–NH₂ + H₂O: <b>acetone hydrazone</b>.<br>(c) (CH₃)₂C=O + C₆H₅NHNH₂ → (CH₃)₂C=N–NHC₆H₅ + H₂O: <b>acetone phenylhydrazone</b>.' },
      { t: 'SA', m: 5, topic: 'aldol', q: 'Explain the aldol condensation of ethanal with its mechanism. What is crossed aldol condensation? Give an example.', sol: '<b>Aldol condensation:</b> two molecules of an aldehyde or ketone with an α-hydrogen combine in dilute alkali to give a β-hydroxy aldehyde or ketone (an aldol), which on heating loses water to give an α,β-unsaturated compound.<br>2CH₃CHO → CH₃CH(OH)CH₂CHO (3-hydroxybutanal) → CH₃CH=CHCHO (but-2-enal) + H₂O.<br><b>Mechanism.</b> Step 1: OH⁻ removes an α-hydrogen: CH₃CHO + OH⁻ ⇌ ⁻CH₂CHO + H₂O (enolate ion, stabilised by resonance).<br>Step 2: the carbanion attacks the carbonyl carbon of a second ethanal molecule, forming a C–C bond and an alkoxide ion CH₃CH(O⁻)CH₂CHO.<br>Step 3: the alkoxide takes H⁺ from water to give the aldol, regenerating OH⁻. On heating, the aldol loses water to give but-2-enal.<br><b>Crossed aldol:</b> the condensation between two different carbonyl compounds. If both have α-hydrogens, a mixture of four products forms. With one partner lacking α-hydrogen it is useful: C₆H₅CHO + CH₃CHO → C₆H₅CH=CHCHO (cinnamaldehyde) + H₂O (Claisen-Schmidt condensation).' },
      { t: 'SA', m: 5, topic: 'derivs', q: 'Arrange the acid derivatives in order of reactivity and explain the order. Give the preparation of acetyl chloride and two of its reactions.', sol: '<b>Order:</b> RCOCl > (RCO)₂O > RCOOR′ > RCONH₂.<br><b>Reason:</b> all react by nucleophilic acyl substitution (addition to C=O, then loss of the leaving group). The better the leaving group (the weaker its basicity: Cl⁻ > RCOO⁻ > R′O⁻ > NH₂⁻), the faster the reaction. Also, the lone pair on the atom attached to C=O is delocalised into it, reducing its reactivity; this resonance is weakest for Cl and strongest for N.<br><b>Preparation:</b> CH₃COOH + PCl₅ → CH₃COCl + POCl₃ + HCl; or 3CH₃COOH + PCl₃ → 3CH₃COCl + H₃PO₃; or CH₃COOH + SOCl₂ → CH₃COCl + SO₂ + HCl.<br><b>Reactions:</b> hydrolysis: CH₃COCl + H₂O → CH₃COOH + HCl. Ammonolysis: CH₃COCl + 2NH₃ → CH₃CONH₂ + NH₄Cl. Also with ethanol: CH₃COCl + C₂H₅OH → CH₃COOC₂H₅ + HCl; Rosenmund reduction gives CH₃CHO; Friedel-Crafts with benzene gives acetophenone.' },
      { t: 'SA', m: 5, topic: 'acidrx', q: 'An organic compound A (C₂H₄O₂) gives brisk effervescence with NaHCO₃. A with PCl₅ gives B. B on Rosenmund reduction gives C, which reduces Tollens’ reagent. C with dilute NaOH gives D. Identify A, B, C and D with equations.', sol: 'A releases CO₂ from NaHCO₃, so it is a carboxylic acid: <b>A = CH₃COOH</b> (ethanoic acid). CH₃COOH + NaHCO₃ → CH₃COONa + H₂O + CO₂.<br>CH₃COOH + PCl₅ → CH₃COCl + POCl₃ + HCl: <b>B = CH₃COCl</b> (ethanoyl chloride).<br>CH₃COCl + H₂ → CH₃CHO + HCl (Pd/BaSO₄): <b>C = CH₃CHO</b> (ethanal), an aldehyde, so it gives the silver mirror.<br>2CH₃CHO → CH₃CH(OH)CH₂CHO (dilute NaOH): <b>D = 3-hydroxybutanal</b> (aldol), by aldol condensation.' },
      { t: 'SA', m: 5, topic: 'redox', q: 'Explain with equations: (a) Clemmensen reduction (b) Wolff-Kishner reduction (c) the haloform reaction (d) Tollens’ test (e) pinacol formation.', sol: '(a) <b>Clemmensen:</b> C=O → CH₂ with zinc amalgam and concentrated HCl: CH₃COCH₃ + 4[H] → CH₃CH₂CH₃ + H₂O.<br>(b) <b>Wolff-Kishner:</b> the hydrazone formed with hydrazine is heated with sodium ethoxide (or KOH); N₂ is lost: (CH₃)₂C=O + NH₂NH₂ → (CH₃)₂C=NNH₂ → CH₃CH₂CH₃ + N₂.<br>(c) <b>Haloform:</b> a methyl ketone with halogen and alkali gives a haloform and the salt of an acid with one carbon fewer: CH₃COCH₃ + 3I₂ + 4NaOH → CHI₃ + CH₃COONa + 3NaI + 3H₂O.<br>(d) <b>Tollens’:</b> an aldehyde reduces ammoniacal silver nitrate to a silver mirror: CH₃CHO + 2[Ag(NH₃)₂]⁺ + 3OH⁻ → CH₃COO⁻ + 2Ag + 4NH₃ + 2H₂O.<br>(e) <b>Pinacol:</b> propanone with magnesium amalgam and water gives 2,3-dimethylbutane-2,3-diol: 2(CH₃)₂CO → (CH₃)₂C(OH)C(OH)(CH₃)₂.' }
    ],
    cards: [
      ['Why is the carbonyl carbon attacked by nucleophiles?', 'Oxygen is more electronegative, so C=O is polar (Cδ+, Oδ−). The electron-poor carbon is attacked by nucleophiles.'],
      ['Aldehydes or ketones: which add nucleophiles faster?', 'Aldehydes: one electron-releasing alkyl group instead of two, and less crowding round the carbonyl carbon.'],
      ['Rosenmund reduction', 'RCOCl + H₂ → RCHO + HCl, Pd/BaSO₄ (poisoned catalyst stops at the aldehyde).'],
      ['Stephen’s reaction', 'RCN + SnCl₂/HCl → RCH=NH (imine, as its salt); hydrolysis gives RCHO.'],
      ['Etard reaction', 'Toluene + CrO₂Cl₂ in CS₂ → brown complex; H₃O⁺ → benzaldehyde.'],
      ['Gattermann-Koch reaction', 'Benzene + CO + HCl, anhydrous AlCl₃ (with CuCl) → benzaldehyde.'],
      ['Hydration of alkynes', 'Ethyne + H₂O (40% H₂SO₄, 1% HgSO₄) → ethanal. Any other alkyne → a ketone.'],
      ['Clemmensen and Wolff-Kishner', 'Both reduce C=O to CH₂. Clemmensen: Zn-Hg/conc. HCl (acid). Wolff-Kishner: NH₂NH₂ then C₂H₅ONa or KOH and heat (base).'],
      ['Which compounds give iodoform?', 'Those with CH₃CO– (ethanal, methyl ketones) or CH₃CH(OH)– (ethanol, propan-2-ol).'],
      ['Aldol condensation needs…', 'An α-hydrogen and dilute alkali. Product: β-hydroxy aldehyde or ketone; heating gives the α,β-unsaturated compound.'],
      ['Cannizzaro reaction needs…', 'No α-hydrogen and concentrated (50%) alkali. Products: the alcohol and the acid salt. Key step: hydride transfer.'],
      ['Crossed Cannizzaro with HCHO', 'HCHO is oxidised to HCOO⁻; the other aldehyde (C₆H₅CHO) is reduced to the alcohol.'],
      ['Benzoin condensation', '2C₆H₅CHO with ethanolic KCN → C₆H₅CH(OH)COC₆H₅ (benzoin).'],
      ['Perkin reaction', 'C₆H₅CHO + (CH₃CO)₂O with CH₃COONa, heat → cinnamic acid C₆H₅CH=CHCOOH.'],
      ['Knoevenagel reaction', 'C₆H₅CHO + CH₂(COOH)₂ in pyridine → C₆H₅CH=CHCOOH + CO₂ + H₂O.'],
      ['Tollens’ and Fehling’s', 'Tollens: all aldehydes give a silver mirror. Fehling: only aliphatic aldehydes give red Cu₂O. Ketones give neither.'],
      ['Urotropine', '6HCHO + 4NH₃ → (CH₂)₆N₄ + 6H₂O. Hexamethylenetetramine: a urinary antiseptic.'],
      ['Grignard reagent with C=O', 'HCHO → primary alcohol; other aldehydes → secondary; ketones → tertiary. CO₂ → carboxylic acid.'],
      ['Esterification: which bond breaks?', 'The C–OH bond of the acid (shown by ¹⁸O labelling of the alcohol: the label ends up in the ester).'],
      ['HVZ reaction', 'RCH₂COOH + X₂ (red P) → RCHXCOOH + HX. Needs an α-hydrogen.'],
      ['Decarboxylation and Kolbe', 'Soda lime: RCOONa → RH (one carbon fewer). Kolbe: 2RCOO⁻ → R–R + 2CO₂ (twice the alkyl group).'],
      ['Acid strength rule', 'Anything that stabilises RCOO⁻ (–I groups, more of them, closer, more electronegative) makes the acid stronger.'],
      ['Acid derivatives order', 'RCOCl > (RCO)₂O > RCOOR′ > RCONH₂: the better the leaving group, the faster the nucleophilic acyl substitution.'],
      ['Hoffmann degradation', 'RCONH₂ + Br₂ + 4NaOH → RNH₂ + Na₂CO₃ + 2NaBr + 2H₂O: an amine with one carbon fewer.'],
      ['NaHCO₃ test', 'Carboxylic acids release CO₂ (brisk effervescence); phenols are too weak to do so.']
    ],
    exam: {
      intro: 'Unit 12 carries more marks than most units of Volume 2 because it feeds every part of the paper: one-mark questions on reagents and products, 2-mark named reactions, 3-mark mechanisms, and 5-mark conversion puzzles (identify A, B, C). The good news is that it is pattern-based: about thirty reactions and five mechanisms cover almost everything.',
      steps: [
        'Learn the named reactions as pairs: the name, the reagent, one equation with real compounds. The formula sheet is your checklist.',
        'Master the five mechanisms the board asks: nucleophilic addition (HCN), aldol, Cannizzaro, esterification and nucleophilic acyl substitution. Draw curly arrows from electrons to atoms.',
        'Make a “has it got an α-hydrogen?” habit. It decides aldol or Cannizzaro, HVZ or no HVZ, and which crossed reactions are clean.',
        'Learn the test table: what each of 2,4-DNP, Tollens, Fehling, Schiff, iodoform and NaHCO₃ shows, and practise identifying unknowns from results.',
        'Memorise the acidity data and orders (halo-acids, formic > acetic > propanoic, benzoic > acetic) with the reason: stability of the carboxylate ion.',
        'Solve book-back conversion problems: work backwards from the molecular formula and the tests to the structure, and write every equation.'
      ],
      present: [
        'Write every reaction with real formulas, the reagent above the arrow and the name of the reaction underneath.',
        'In mechanisms, show the slow step, the intermediate (alkoxide, enolate, tetrahedral ion) and where the regenerated catalyst goes.',
        'In identification problems, give the name and the formula of each lettered compound, then the equations that link them.',
        'For orders of acidity or reactivity, write the order and one line of reason; the reason carries half the marks.'
      ],
      traps: [
        'Writing Cannizzaro for an aldehyde with α-hydrogen, or aldol for methanal or benzaldehyde alone.',
        'Saying benzaldehyde reduces Fehling’s solution. It gives Tollens’ mirror but not Fehling’s red precipitate.',
        'Forgetting that ethanol and ethanal both give iodoform, while methanol, methanal and pentan-3-one do not.',
        'Calling the phenyl group electron-releasing: in benzoic acid it withdraws electrons, so benzoic acid is stronger than ethanoic acid.',
        'Mixing up decarboxylation (one carbon fewer) and Kolbe electrolysis (alkyl group doubled).'
      ],
      plan: [
        ['Day 1', 'Naming, the carbonyl group and preparations (12.1 to 12.4). Make your own reagent cards and do the reagent-to-product sort.'],
        ['Day 2', 'Nucleophilic addition, ammonia derivatives and the redox reactions. Write the HCN and acetal mechanisms twice from memory.'],
        ['Day 3', 'Aldol, Cannizzaro, benzoin, Perkin and Knoevenagel; the tests. Do the unknown-bottle lab until you need three tests or fewer.'],
        ['Day 4', 'Carboxylic acids and derivatives: reactions, acidity and orders. Do the order and balancing labs, then all the 5-mark questions here.']
      ]
    }
  };
})();
