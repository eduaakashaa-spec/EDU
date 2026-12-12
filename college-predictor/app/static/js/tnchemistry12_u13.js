/* Chemistry Studio (TN Class 12), Unit 13: Organic Nitrogen Compounds (Volume 2). Data for tnchemistry12_core.js.
   Sections follow the Tamil Nadu textbook: 13.1 Nitro compounds, 13.2 Amines, 13.3 Diazonium salts, 13.4 Cyanides and isocyanides. */
(function () {
  'use strict';
  var SUP = { '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹', '-': '⁻' };
  function fm(x, d) { var p = Math.pow(10, d == null ? 2 : d), v = Math.round(x * p) / p; if (v === 0) v = 0; return String(v).replace('-', '−'); }
  function sup(n) { return String(n).split('').map(function (c) { return SUP[c] || c; }).join(''); }
  function sci(x, d) { if (x === 0) return '0'; var e = Math.floor(Math.log(Math.abs(x)) / Math.LN10), m = x / Math.pow(10, e); if (Math.abs(+m.toFixed(d == null ? 2 : d)) >= 10) { m /= 10; e += 1; } return e === 0 ? fm(m, d == null ? 2 : d) : fm(m, d == null ? 2 : d) + ' × 10' + sup(e); }

  /* drawing helpers (brand palette) */
  var NAVY = '#0E3A8A', DEEP = '#071A44', OR = '#FF6B0A', MUT = '#5A6278', LINE = '#E8DFC8', GRN = '#1F8B5C', RED = '#C23A3A', PAPER = '#FFFDF7';
  var F = 'font-family="Plus Jakarta Sans, sans-serif"';
  function frame(w, h) { return '<svg viewBox="0 0 ' + w + ' ' + h + '" xmlns="http://www.w3.org/2000/svg" ' + F + ' font-size="12"><rect x="1" y="1" width="' + (w - 2) + '" height="' + (h - 2) + '" rx="12" fill="' + PAPER + '" stroke="' + LINE + '"/>'; }
  function r1(v) { return Math.round(v * 10) / 10; }
  function ln(x1, y1, x2, y2, c, w, dash) { return '<line x1="' + r1(x1) + '" y1="' + r1(y1) + '" x2="' + r1(x2) + '" y2="' + r1(y2) + '" stroke="' + (c || DEEP) + '" stroke-width="' + (w || 1.8) + '"' + (dash ? ' stroke-dasharray="' + dash + '"' : '') + ' stroke-linecap="round"/>'; }
  function tx(x, y, s, o) { o = o || {}; return '<text x="' + r1(x) + '" y="' + r1(y) + '"' + (o.mid ? ' text-anchor="middle"' : '') + (o.end ? ' text-anchor="end"' : '') + (o.b ? ' font-weight="700"' : '') + ' fill="' + (o.c || DEEP) + '" font-size="' + (o.fs || 12) + '">' + s + '</text>'; }
  function arr(x1, y1, x2, y2, c, w) {
    var a = Math.atan2(y2 - y1, x2 - x1), h = 8, p1 = r1(x2 - h * Math.cos(a - 0.45)) + ',' + r1(y2 - h * Math.sin(a - 0.45)), p2 = r1(x2 - h * Math.cos(a + 0.45)) + ',' + r1(y2 - h * Math.sin(a + 0.45));
    return ln(x1, y1, x2, y2, c || DEEP, w || 1.8) + '<polygon points="' + r1(x2) + ',' + r1(y2) + ' ' + p1 + ' ' + p2 + '" fill="' + (c || DEEP) + '"/>';
  }
  function eqm(x1, x2, y, c) {   /* equilibrium half-arrows ⇌ */
    c = c || DEEP;
    return ln(x1, y - 3, x2, y - 3, c, 1.6) + '<polygon points="' + x2 + ',' + (y - 3) + ' ' + (x2 - 8) + ',' + (y - 8) + ' ' + (x2 - 8) + ',' + (y - 3) + '" fill="' + c + '"/>' +
      ln(x1, y + 3, x2, y + 3, c, 1.6) + '<polygon points="' + x1 + ',' + (y + 3) + ' ' + (x1 + 8) + ',' + (y + 8) + ' ' + (x1 + 8) + ',' + (y + 3) + '" fill="' + c + '"/>';
  }
  function res(x1, x2, y, c) { return arr(x1 + 6, y, x2, y, c || MUT, 1.4) + arr(x2 - 6, y, x1, y, c || MUT, 1.4); }   /* resonance ↔ */
  function box(x, y, w, h, fill, stroke, rx) { return '<rect x="' + r1(x) + '" y="' + r1(y) + '" width="' + w + '" height="' + h + '" rx="' + (rx == null ? 8 : rx) + '" fill="' + (fill || '#fff') + '" stroke="' + (stroke || LINE) + '" stroke-width="1.5"/>'; }
  function dot(x, y, c) { return '<circle cx="' + r1(x) + '" cy="' + r1(y) + '" r="1.9" fill="' + (c || DEEP) + '"/>'; }
  function lpH(x, y, c) { return dot(x - 3, y, c) + dot(x + 3, y, c); }    /* lone pair drawn as two dots side by side */
  function lpV(x, y, c) { return dot(x, y - 3, c) + dot(x, y + 3, c); }    /* lone pair as two dots one above the other */
  /* benzene ring: rot −90 puts vertex 0 at the top, rot 0 puts vertex 0 at the right; dbl lists bond k (vertex k to k+1) drawn double */
  function ringPts(cx, cy, r, rot) { var p = []; for (var k = 0; k < 6; k++) { var a = (rot + 60 * k) * Math.PI / 180; p.push([cx + r * Math.cos(a), cy + r * Math.sin(a)]); } return p; }
  function ring(cx, cy, r, rot, dbl, c) {
    var p = ringPts(cx, cy, r, rot), s = '';
    for (var k = 0; k < 6; k++) {
      var a = p[k], b = p[(k + 1) % 6];
      s += ln(a[0], a[1], b[0], b[1], c);
      if (dbl.indexOf(k) >= 0) {
        var ai = [a[0] + (cx - a[0]) * 0.2, a[1] + (cy - a[1]) * 0.2], bi = [b[0] + (cx - b[0]) * 0.2, b[1] + (cy - b[1]) * 0.2];
        s += ln(ai[0] + (bi[0] - ai[0]) * 0.14, ai[1] + (bi[1] - ai[1]) * 0.14, bi[0] - (bi[0] - ai[0]) * 0.14, bi[1] - (bi[1] - ai[1]) * 0.14, c);
      }
    }
    return s;
  }
  function vOut(cx, cy, r, rot, k, f) { var p = ringPts(cx, cy, r, rot)[k]; return [cx + (p[0] - cx) * f, cy + (p[1] - cy) * f]; }

  /* 1. nitro and aci forms of nitroethane, and the two resonance forms of the nitro group */
  var FIG_TAUT = (function () {
    var s = frame(700, 300);
    s += tx(350, 26, 'Nitro form and aci form: tautomerism of a 1° nitroalkane', { mid: 1, b: 1, c: NAVY, fs: 14 });
    /* nitro form */
    s += tx(40, 110, 'CH₃', { b: 1 }) + ln(68, 106, 84, 106) + tx(88, 110, 'CH₂', { b: 1 }) + ln(116, 106, 134, 106);
    s += tx(140, 110, 'N', { b: 1, c: NAVY, fs: 14 }) + tx(131, 95, '+', { c: NAVY, fs: 12, b: 1 });
    s += ln(150, 98, 168, 76) + ln(155, 101, 173, 79) + tx(170, 72, 'O', { b: 1, c: RED, fs: 14 });
    s += ln(151, 113, 170, 134) + tx(170, 148, 'O', { b: 1, c: RED, fs: 14 }) + tx(182, 140, '−', { c: RED, fs: 13 });
    s += tx(102, 82, 'α-H', { mid: 1, c: OR, b: 1, fs: 11 }) + arr(102, 86, 100, 98, OR, 1.2);
    s += tx(110, 190, 'nitro form', { mid: 1, b: 1, c: NAVY }) + tx(110, 206, 'neutral, dissolves slowly in NaOH', { mid: 1, c: MUT, fs: 11 }) + tx(110, 221, 'no colour with FeCl₃', { mid: 1, c: MUT, fs: 11 });
    s += eqm(236, 300, 108, DEEP) + tx(268, 96, 'H shifts', { mid: 1, c: OR, fs: 11 }) + tx(268, 132, 'from C to O', { mid: 1, c: OR, fs: 11 });
    /* aci form */
    s += tx(330, 110, 'CH₃', { b: 1 }) + ln(358, 106, 374, 106) + tx(378, 110, 'CH', { b: 1 });
    s += ln(400, 103, 420, 103) + ln(400, 109, 420, 109);
    s += tx(424, 110, 'N', { b: 1, c: NAVY, fs: 14 }) + tx(424, 128, '+', { c: NAVY, fs: 12, b: 1 });
    s += ln(434, 98, 452, 77) + tx(454, 72, 'OH', { b: 1, c: RED, fs: 14 });
    s += ln(435, 113, 454, 134) + tx(454, 148, 'O', { b: 1, c: RED, fs: 14 }) + tx(466, 140, '−', { c: RED, fs: 13 });
    s += tx(420, 190, 'aci form (a nitronic acid)', { mid: 1, b: 1, c: NAVY }) + tx(420, 206, 'acidic, dissolves at once in NaOH', { mid: 1, c: MUT, fs: 11 }) + tx(420, 221, 'reddish-brown colour with FeCl₃', { mid: 1, c: MUT, fs: 11 });
    /* resonance of the nitro group */
    s += box(488, 58, 196, 124, '#fff', LINE);
    s += tx(586, 76, 'the –NO₂ group', { mid: 1, b: 1, c: NAVY, fs: 11 });
    function nform(x, upDbl) {
      var o = tx(x, 126, 'R–N', { b: 1, fs: 13 }) + tx(x + 17, 108, '+', { b: 1, c: NAVY, fs: 11 });
      o += ln(x + 27, 114, x + 41, 98) + (upDbl ? ln(x + 31, 117, x + 45, 101) : '') + tx(x + 44, 94, upDbl ? 'O' : 'O⁻', { b: 1, c: RED, fs: 12 });
      o += ln(x + 27, 128, x + 41, 144) + (upDbl ? '' : ln(x + 31, 125, x + 45, 141)) + tx(x + 44, 158, upDbl ? 'O⁻' : 'O', { b: 1, c: RED, fs: 12 });
      return o;
    }
    s += nform(496, 1) + res(560, 592, 122) + nform(600, 0);
    s += tx(586, 174, 'both N–O bonds equal', { mid: 1, c: MUT, fs: 10 });
    s += tx(20, 258, 'Only 1° and 2° nitroalkanes have an α-hydrogen, so only they show this tautomerism. A 3° nitroalkane such as', { c: MUT, fs: 11 });
    s += tx(20, 276, '(CH₃)₃C–NO₂ has no α-H: no aci form, no solubility in NaOH. Formal charges: N⁺ and O⁻ in both forms.', { c: MUT, fs: 11 });
    return s + '</svg>';
  })();

  /* 2. the reduction ladder of nitrobenzene in different media */
  var FIG_RED = (function () {
    var s = frame(740, 360), y = 62, W = 150, H = 46, X = [14, 196, 378, 560];
    s += tx(370, 26, 'Reduction of nitrobenzene: the product depends on the reagent and the pH', { mid: 1, b: 1, c: NAVY, fs: 14 });
    var top = [['C₆H₅NO₂', 'nitrobenzene'], ['C₆H₅N=O', 'nitrosobenzene'], ['C₆H₅NHOH', 'N-phenylhydroxylamine'], ['C₆H₅NH₂', 'aniline']];
    top.forEach(function (b, i) { s += box(X[i], y, W, H, i === 3 ? '#E7F4EC' : i === 2 ? '#EEF2FA' : '#fff', i === 3 ? GRN : LINE) + tx(X[i] + W / 2, y + 20, b[0], { mid: 1, b: 1, fs: 13 }) + tx(X[i] + W / 2, y + 37, b[1], { mid: 1, c: MUT, fs: 11 }); });
    var lose = ['−H₂O', '', '−H₂O'];
    for (var i = 0; i < 3; i++) { s += arr(X[i] + W + 3, y + 23, X[i + 1] - 3, y + 23, DEEP, 1.6) + tx((X[i] + W + X[i + 1]) / 2, y + 14, '+2[H]', { mid: 1, c: OR, b: 1, fs: 11 }) + (lose[i] ? tx((X[i] + W + X[i + 1]) / 2, y + 40, lose[i], { mid: 1, c: MUT, fs: 10 }) : ''); }
    s += tx(X[3] + W / 2, y + 66, 'acidic: Sn/HCl, Fe/HCl', { mid: 1, c: GRN, b: 1, fs: 11 }) + tx(X[3] + W / 2, y + 81, 'also H₂ with Ni or Pt', { mid: 1, c: GRN, fs: 11 });
    s += tx(X[2] + W / 2 + 20, y + 66, 'neutral: Zn dust + NH₄Cl', { mid: 1, c: NAVY, b: 1, fs: 11 }) + tx(X[2] + W / 2 + 20, y + 81, 'stops here', { mid: 1, c: NAVY, fs: 11 });
    /* alkaline branch */
    var y2 = 206, X2 = [40, 290, 540], W2 = 170;
    var bot = [['C₆H₅N(O)=NC₆H₅', 'azoxybenzene'], ['C₆H₅N=NC₆H₅', 'azobenzene'], ['C₆H₅NH–NHC₆H₅', 'hydrazobenzene']];
    bot.forEach(function (b, i) { s += box(X2[i], y2, W2, H, '#FFF3EA', OR) + tx(X2[i] + W2 / 2, y2 + 20, b[0], { mid: 1, b: 1, fs: 12 }) + tx(X2[i] + W2 / 2, y2 + 37, b[1], { mid: 1, c: MUT, fs: 11 }); });
    s += arr(X[1] + 50, y + H + 2, X2[0] + 80, y2 - 4, OR, 1.4) + arr(X[2] + 14, y + H + 2, X2[0] + 120, y2 - 4, OR, 1.4);
    s += tx(16, 160, 'alkaline: the two', { c: OR, b: 1, fs: 11 }) + tx(16, 175, 'intermediates', { c: OR, fs: 11 }) + tx(16, 190, 'condense (−H₂O)', { c: OR, fs: 11 });
    s += arr(X2[0] + W2 + 3, y2 + 23, X2[1] - 3, y2 + 23, DEEP, 1.6) + arr(X2[1] + W2 + 3, y2 + 23, X2[2] - 3, y2 + 23, DEEP, 1.6);
    s += tx((X2[0] + W2 + X2[1]) / 2, y2 + 14, '+2[H]', { mid: 1, c: OR, b: 1, fs: 11 }) + tx((X2[0] + W2 + X2[1]) / 2, y2 + 40, '−H₂O', { mid: 1, c: MUT, fs: 10 }) + tx((X2[1] + W2 + X2[2]) / 2, y2 + 14, '+2[H]', { mid: 1, c: OR, b: 1, fs: 11 });
    s += tx(20, 284, 'Alkaline reagents: Na₃AsO₃ in NaOH, or glucose in NaOH → azoxybenzene;  Zn and NaOH in methanol → azobenzene;', { c: DEEP, fs: 11 });
    s += tx(20, 300, 'Zn and NaOH in excess → hydrazobenzene.', { c: DEEP, fs: 11 });
    s += tx(20, 322, 'Electrolytic reduction: weakly acidic medium → aniline; strongly acidic medium (conc. H₂SO₄) → p-aminophenol,', { c: MUT, fs: 11 });
    s += tx(20, 338, 'because the C₆H₅NHOH formed first rearranges in strong acid.', { c: MUT, fs: 11 });
    return s + '</svg>';
  })();

  /* 3. pyramidal nitrogen in ammonia and trimethylamine */
  var FIG_AMINE = (function () {
    var s = frame(600, 290);
    s += tx(300, 26, 'sp³ nitrogen: a pyramid with the lone pair on top', { mid: 1, b: 1, c: NAVY, fs: 14 });
    function pyr(cx, cy, labs, ang, title) {
      var o = '';
      o += '<ellipse cx="' + cx + '" cy="' + (cy - 38) + '" rx="15" ry="26" fill="rgba(255,107,10,.14)" stroke="' + OR + '" stroke-width="1.4"/>' + lpH(cx, cy - 44, OR);
      o += tx(cx + 22, cy - 52, 'lone pair', { c: OR, fs: 11 });
      var ends = [[cx - 62, cy + 48], [cx + 62, cy + 48], [cx, cy + 74]];
      o += ln(cx, cy + 4, ends[0][0] + 10, ends[0][1] - 8, DEEP, 2) + ln(cx, cy + 4, ends[1][0] - 10, ends[1][1] - 8, DEEP, 2);
      o += '<polygon points="' + cx + ',' + (cy + 6) + ' ' + (cx - 6) + ',' + (cy + 62) + ' ' + (cx + 6) + ',' + (cy + 62) + '" fill="' + DEEP + '"/>';
      o += '<circle cx="' + cx + '" cy="' + cy + '" r="13" fill="' + NAVY + '"/>' + tx(cx, cy + 5, 'N', { mid: 1, b: 1, c: '#fff', fs: 13 });
      o += tx(ends[0][0] - 2, ends[0][1] + 8, labs, { mid: 1, b: 1, fs: 13 }) + tx(ends[1][0] + 2, ends[1][1] + 8, labs, { mid: 1, b: 1, fs: 13 }) + tx(ends[2][0], ends[2][1] + 10, labs, { mid: 1, b: 1, fs: 13 });
      o += '<path d="M ' + (cx - 30) + ' ' + (cy + 26) + ' Q ' + cx + ' ' + (cy + 40) + ' ' + (cx + 30) + ' ' + (cy + 26) + '" fill="none" stroke="' + GRN + '" stroke-width="1.4"/>';
      o += tx(cx, cy + 108, ang, { mid: 1, b: 1, c: GRN }) + tx(cx, cy + 126, title, { mid: 1, c: MUT, fs: 11 });
      return o;
    }
    s += pyr(150, 110, 'H', 'H–N–H = 107°', 'ammonia, NH₃');
    s += pyr(430, 110, 'CH₃', 'C–N–C = 108°', 'trimethylamine, (CH₃)₃N');
    s += tx(300, 256, 'Both angles are below 109.5° because the lone pair repels the bond pairs;', { mid: 1, c: MUT, fs: 11 }) + tx(300, 272, 'the bulky CH₃ groups push the C–N–C angle a little wider than H–N–H.', { mid: 1, c: MUT, fs: 11 });
    return s + '</svg>';
  })();

  /* 4. phthalimide and the Gabriel synthesis */
  function phthal(cx, cy, nLab) {
    var r = 30, s = ring(cx, cy, r, -90, [0, 2, 4]), p = ringPts(cx, cy, r, -90), v1 = p[1], v2 = p[2];
    var side = v2[1] - v1[1], pc = [v1[0] + side / (2 * Math.tan(36 * Math.PI / 180)), cy], R = side / (2 * Math.sin(36 * Math.PI / 180));
    function pv(deg) { var a = deg * Math.PI / 180; return [pc[0] + R * Math.cos(a), pc[1] + R * Math.sin(a)]; }
    var ca = pv(-72), n = pv(0), cb = pv(72);
    s += ln(v1[0], v1[1], ca[0], ca[1]) + ln(ca[0], ca[1], n[0] - 7, n[1] - 4) + ln(n[0] - 7, n[1] + 4, cb[0], cb[1]) + ln(cb[0], cb[1], v2[0], v2[1]);
    var oa = [ca[0] + 20 * Math.cos(-72 * Math.PI / 180), ca[1] + 20 * Math.sin(-72 * Math.PI / 180)], ob = [cb[0] + 20 * Math.cos(72 * Math.PI / 180), cb[1] + 20 * Math.sin(72 * Math.PI / 180)];
    s += ln(ca[0] - 2.4, ca[1], oa[0] - 2.4, oa[1] + 4) + ln(ca[0] + 2.4, ca[1] + 1, oa[0] + 2.4, oa[1] + 5) + tx(oa[0], oa[1] - 2, 'O', { mid: 1, b: 1, c: RED, fs: 13 });
    s += ln(cb[0] - 2.4, cb[1], ob[0] - 2.4, ob[1] - 4) + ln(cb[0] + 2.4, cb[1] - 1, ob[0] + 2.4, ob[1] - 5) + tx(ob[0], ob[1] + 10, 'O', { mid: 1, b: 1, c: RED, fs: 13 });
    s += tx(n[0] - 4, n[1] + 5, 'N', { b: 1, c: NAVY, fs: 13 }) + tx(n[0] + 7, n[1] + 5, nLab, { b: 1, fs: 12 });
    return s;
  }
  var FIG_GAB = (function () {
    var s = frame(740, 250);
    s += tx(370, 26, 'Gabriel phthalimide synthesis: a clean route to 1° aliphatic amines only', { mid: 1, b: 1, c: NAVY, fs: 14 });
    s += phthal(64, 118, '–H');
    s += arr(196, 118, 262, 118, DEEP, 1.6) + tx(229, 106, 'KOH', { mid: 1, b: 1, c: OR, fs: 11 }) + tx(229, 136, '(ethanol)', { mid: 1, c: MUT, fs: 10 });
    s += phthal(306, 118, '⁻ K⁺');
    s += arr(444, 118, 506, 118, DEEP, 1.6) + tx(475, 106, 'R–X, Δ', { mid: 1, b: 1, c: OR, fs: 11 }) + tx(475, 136, '(SN2, −KX)', { mid: 1, c: MUT, fs: 10 });
    s += phthal(550, 118, '–R');
    s += tx(100, 190, 'phthalimide', { mid: 1, b: 1, c: NAVY }) + tx(100, 205, 'N–H is acidic (two C=O)', { mid: 1, c: MUT, fs: 11 });
    s += tx(342, 190, 'potassium phthalimide', { mid: 1, b: 1, c: NAVY }) + tx(342, 205, 'N⁻ is a good nucleophile', { mid: 1, c: MUT, fs: 11 });
    s += tx(590, 190, 'N-alkylphthalimide', { mid: 1, b: 1, c: NAVY }) + tx(590, 205, 'only one R can attach', { mid: 1, c: MUT, fs: 11 });
    s += tx(370, 234, 'then: N-alkylphthalimide + 2NaOH (aq), heat → R–NH₂ + C₆H₄(COONa)₂ (disodium phthalate)', { mid: 1, b: 1, c: GRN, fs: 12 });
    return s + '</svg>';
  })();

  /* 5. resonance in aniline */
  var FIG_ANIL = (function () {
    var s = frame(720, 250), cy = 140, r = 28, xs = [72, 212, 352, 504, 648];
    var pats = [[0, 2, 4], [1, 3, 5], [2, 4], [1, 4], [1, 3]], neg = [null, null, 1, 3, 5], names = ['I', 'II', 'III (ortho)', 'IV (para)', 'V (ortho)'];
    s += tx(360, 26, 'Resonance in aniline: the N lone pair spreads into the ring', { mid: 1, b: 1, c: NAVY, fs: 14 });
    xs.forEach(function (cx, i) {
      s += ring(cx, cy, r, -90, pats[i]);
      var top = cy - r;
      if (neg[i] == null) {
        s += ln(cx, top, cx, top - 20) + tx(cx, top - 26, 'NH₂', { mid: 1, b: 1, c: NAVY, fs: 13 }) + lpH(cx - 2, top - 44, OR);
      } else {
        s += ln(cx - 2.5, top, cx - 2.5, top - 20) + ln(cx + 2.5, top, cx + 2.5, top - 20) + tx(cx, top - 26, 'NH₂', { mid: 1, b: 1, c: NAVY, fs: 13 }) + tx(cx + 18, top - 36, '+', { b: 1, c: NAVY, fs: 13 });
        var q = vOut(cx, cy, r, -90, neg[i], 1.42);
        s += tx(q[0], q[1] + 5, '−', { mid: 1, b: 1, c: RED, fs: 16 }) + (function () { var d = vOut(cx, cy, r, -90, neg[i], 1.18); return dot(d[0] - 2.5, d[1], RED) + dot(d[0] + 2.5, d[1], RED); })();
      }
      s += tx(cx, 214, names[i], { mid: 1, b: 1, c: i < 2 ? MUT : OR, fs: 12 });
      if (i < 4) s += res(cx + 40, xs[i + 1] - (i === 2 ? 52 : 40), cy, MUT);
    });
    s += tx(360, 236, 'III to V put negative charge at the ortho and para carbons and a positive charge on N, so the lone pair is less free to take H⁺.', { mid: 1, c: MUT, fs: 11 });
    return s + '</svg>';
  })();

  /* 6. Hinsberg test flow */
  var FIG_HINS = (function () {
    var s = frame(700, 290);
    s += tx(350, 26, 'Hinsberg test: amine + benzenesulphonyl chloride (C₆H₅SO₂Cl), then aqueous KOH', { mid: 1, b: 1, c: NAVY, fs: 14 });
    var X = [30, 250, 470], W = 200;
    var head = ['1° amine, R–NH₂', '2° amine, R₂NH', '3° amine, R₃N'];
    var prod = ['C₆H₅SO₂–NHR', 'C₆H₅SO₂–NR₂', 'no reaction'];
    var why = ['N–H left on N is acidic', 'no H left on N', 'no H on N to replace'];
    var res2 = ['dissolves in KOH (forms a salt)', 'insoluble in KOH (a solid)', 'amine dissolves in dil. HCl'];
    var col = [GRN, NAVY, MUT];
    X.forEach(function (x, i) {
      s += box(x, 50, W, 40, '#fff', col[i]) + tx(x + W / 2, 75, head[i], { mid: 1, b: 1, c: col[i], fs: 13 });
      s += arr(x + W / 2, 92, x + W / 2, 118, DEEP, 1.5);
      s += box(x, 122, W, 52, '#EEF2FA', LINE) + tx(x + W / 2, 143, prod[i], { mid: 1, b: 1, fs: 13 }) + tx(x + W / 2, 162, why[i], { mid: 1, c: MUT, fs: 11 });
      s += arr(x + W / 2, 176, x + W / 2, 202, DEEP, 1.5);
      s += box(x, 206, W, 40, i === 0 ? '#E7F4EC' : '#fff', col[i]) + tx(x + W / 2, 231, res2[i], { mid: 1, b: 1, c: col[i], fs: 12 });
    });
    s += tx(350, 272, 'The 1° sulphonamide is acidic enough to dissolve in KOH; acidifying that solution brings the solid back.', { mid: 1, c: MUT, fs: 11 });
    return s + '</svg>';
  })();

  /* 7. resonance in the benzenediazonium ion */
  var FIG_DIAZ = (function () {
    var s = frame(640, 280), cy = 190, r = 28, xs = [110, 320, 530];
    s += tx(320, 26, 'Benzenediazonium ion: the + charge is spread into the ring', { mid: 1, b: 1, c: NAVY, fs: 14 });
    var pats = [[0, 2, 4], [2, 4], [1, 4]], pos = [null, 1, 3], names = ['A: + on nitrogen', 'B: + at ortho', 'C: + at para'];
    xs.forEach(function (cx, i) {
      s += ring(cx, cy, r, -90, pats[i]);
      var top = cy - r, n1 = top - 30, n2 = top - 80;
      if (i === 0) {
        s += ln(cx, top, cx, n1 + 6);
        s += tx(cx, n1, 'N', { mid: 1, b: 1, c: NAVY, fs: 14 }) + tx(cx + 12, n1 - 8, '+', { b: 1, c: NAVY, fs: 12 });
        s += ln(cx - 4, n1 - 16, cx - 4, n2 + 6) + ln(cx, n1 - 16, cx, n2 + 6) + ln(cx + 4, n1 - 16, cx + 4, n2 + 6);
        s += tx(cx, n2, 'N', { mid: 1, b: 1, c: NAVY, fs: 14 }) + lpH(cx, n2 - 16, OR);
      } else {
        s += ln(cx - 2.5, top, cx - 2.5, n1 + 6) + ln(cx + 2.5, top, cx + 2.5, n1 + 6);
        s += tx(cx, n1, 'N', { mid: 1, b: 1, c: NAVY, fs: 14 }) + tx(cx + 12, n1 - 8, '+', { b: 1, c: NAVY, fs: 12 });
        s += ln(cx - 2.5, n1 - 16, cx - 2.5, n2 + 6) + ln(cx + 2.5, n1 - 16, cx + 2.5, n2 + 6);
        s += tx(cx, n2, 'N', { mid: 1, b: 1, c: NAVY, fs: 14 }) + tx(cx + 12, n2 - 8, '−', { b: 1, c: RED, fs: 13 }) + lpH(cx, n2 - 16, OR) + lpV(cx - 12, n2 - 5, OR);
        var q = vOut(cx, cy, r, -90, pos[i], 1.45);
        s += tx(q[0], q[1] + 5, '+', { mid: 1, b: 1, c: OR, fs: 16 });
      }
      s += tx(cx, 252, names[i], { mid: 1, b: 1, c: i ? OR : NAVY, fs: 12 });
      if (i < 2) s += res(cx + 55, xs[i + 1] - 55, cy - 40, MUT);
    });
    s += tx(320, 272, 'Aliphatic diazonium ions have no ring to share the charge, so they lose N₂ at once.', { mid: 1, c: MUT, fs: 11 });
    return s + '</svg>';
  })();

  /* 8. what benzenediazonium chloride can be turned into */
  var FIG_DMAP = (function () {
    var s = frame(740, 380), cx = 370, cy = 196;
    s += tx(370, 26, 'Benzenediazonium chloride: one intermediate, many products', { mid: 1, b: 1, c: NAVY, fs: 14 });
    var items = [
      ['C₆H₅OH, phenol', 'H₂O, warm', 0], ['C₆H₅Cl', 'CuCl/HCl (Sandmeyer)', 0], ['C₆H₅Br', 'CuBr/HBr (Sandmeyer)', 0], ['C₆H₅CN', 'CuCN/KCN (Sandmeyer)', 0], ['C₆H₅I', 'KI, warm', 0],
      ['C₆H₅F', 'HBF₄, then heat', 0], ['C₆H₆, benzene', 'H₃PO₂ or C₂H₅OH', 0], ['C₆H₅–C₆H₅', 'C₆H₆, NaOH (Gomberg)', 0], ['C₆H₅NHNH₂', 'SnCl₂/HCl (N kept)', 1], ['azo dye', 'phenol/OH⁻ (N kept)', 1]
    ];
    var n = items.length, RX = 268, RY = 140, pts = [];
    items.forEach(function (it, i) { var a = (-90 + 360 * i / n) * Math.PI / 180; pts.push([cx + RX * Math.cos(a), cy + RY * Math.sin(a)]); });
    pts.forEach(function (p) { s += ln(cx, cy, p[0], p[1], LINE, 2); });
    pts.forEach(function (p, i) { var it = items[i], w = 150, h = 40; s += box(p[0] - w / 2, p[1] - h / 2, w, h, it[2] ? '#FFF3EA' : '#fff', it[2] ? OR : NAVY) + tx(p[0], p[1] - 3, it[0], { mid: 1, b: 1, fs: 12 }) + tx(p[0], p[1] + 13, it[1], { mid: 1, c: it[2] ? OR : MUT, fs: 10 }); });
    s += box(cx - 82, cy - 26, 164, 52, NAVY, NAVY, 12) + tx(cx, cy - 3, 'C₆H₅N₂⁺Cl⁻', { mid: 1, b: 1, c: '#fff', fs: 14 }) + tx(cx, cy + 15, 'made at 273–278 K', { mid: 1, c: '#fff', fs: 10 });
    s += tx(370, 370, 'Navy boxes: N₂ is lost and a group takes its place. Orange boxes: both nitrogen atoms stay in the product.', { mid: 1, c: MUT, fs: 11 });
    return s + '</svg>';
  })();

  /* 9. coupling of benzenediazonium chloride with phenol */
  var FIG_AZO = (function () {
    var s = frame(640, 210), cy = 104, r = 26;
    s += tx(320, 26, 'Coupling: the diazonium ion attacks the para position of phenol', { mid: 1, b: 1, c: NAVY, fs: 14 });
    s += tx(18, cy + 5, 'C₆H₅N₂⁺Cl⁻', { b: 1, c: NAVY, fs: 13 }) + tx(116, cy + 5, '+', { b: 1, fs: 16 });
    var c1 = 172; s += ring(c1, cy, r, 0, [0, 2, 4]);
    s += ln(c1 + r, cy, c1 + r + 12, cy) + tx(c1 + r + 14, cy + 5, 'OH', { b: 1, c: RED, fs: 13 });
    s += '<circle cx="' + (c1 - r) + '" cy="' + cy + '" r="5" fill="none" stroke="' + OR + '" stroke-width="1.8"/>' + tx(c1 - r - 4, cy + 34, 'para to –OH', { mid: 1, c: OR, fs: 10 });
    s += arr(250, cy, 322, cy, DEEP, 1.6) + tx(286, cy - 10, 'NaOH', { mid: 1, b: 1, c: OR, fs: 11 }) + tx(286, cy + 20, '273–278 K', { mid: 1, c: MUT, fs: 10 });
    var a = 362; s += ring(a, cy, r, 0, [0, 2, 4]);
    s += ln(a + r, cy, a + r + 10, cy) + tx(a + r + 12, cy + 5, 'N', { b: 1, c: NAVY, fs: 13 });
    s += ln(a + r + 24, cy - 2.5, a + r + 40, cy - 2.5, NAVY) + ln(a + r + 24, cy + 2.5, a + r + 40, cy + 2.5, NAVY);
    s += tx(a + r + 42, cy + 5, 'N', { b: 1, c: NAVY, fs: 13 }) + ln(a + r + 54, cy, a + r + 66, cy);
    var b2 = a + r + 66 + r; s += ring(b2, cy, r, 0, [0, 2, 4]);
    s += ln(b2 + r, cy, b2 + r + 12, cy) + tx(b2 + r + 14, cy + 5, 'OH', { b: 1, c: RED, fs: 13 });
    s += tx(470, cy + 52, 'p-hydroxyazobenzene', { mid: 1, b: 1, c: OR, fs: 12 }) + tx(470, cy + 68, 'an orange dye (+ NaCl + H₂O)', { mid: 1, c: MUT, fs: 11 });
    s += tx(320, 196, '–N=N– (azo group) joins two rings; the long conjugated system absorbs visible light, so azo compounds are coloured.', { mid: 1, c: MUT, fs: 11 });
    return s + '</svg>';
  })();

  /* 10. cyanide and isocyanide */
  var FIG_CN = (function () {
    var s = frame(620, 230);
    s += tx(310, 26, 'Alkyl cyanide (nitrile) and alkyl isocyanide (carbylamine)', { mid: 1, b: 1, c: NAVY, fs: 14 });
    function tri(x1, x2, y, c) { return ln(x1, y - 4, x2, y - 4, c) + ln(x1, y, x2, y, c) + ln(x1, y + 4, x2, y + 4, c); }
    var y = 100;
    s += tx(40, y + 5, 'CH₃', { b: 1, fs: 14 }) + ln(70, y, 92, y) + tx(96, y + 5, 'C', { b: 1, fs: 15 }) + tri(110, 140, y, DEEP) + tx(144, y + 5, 'N', { b: 1, c: NAVY, fs: 15 }) + lpV(162, y, OR);
    s += tx(110, 150, 'ethanenitrile (methyl cyanide)', { mid: 1, b: 1, c: NAVY }) + tx(110, 167, 'carbon bonded to the alkyl group', { mid: 1, c: MUT, fs: 11 }) + tx(110, 183, 'sp carbon: C–C–N in a straight line', { mid: 1, c: MUT, fs: 11 });
    var o = 340;
    s += tx(o, y + 5, 'CH₃', { b: 1, fs: 14 }) + ln(o + 30, y, o + 52, y) + tx(o + 56, y + 5, 'N', { b: 1, c: NAVY, fs: 15 }) + tx(o + 66, y - 8, '+', { b: 1, c: NAVY, fs: 11 }) + tri(o + 72, o + 102, y, DEEP) + tx(o + 106, y + 5, 'C', { b: 1, fs: 15 }) + tx(o + 116, y - 8, '−', { b: 1, c: RED, fs: 12 }) + lpV(o + 124, y, OR);
    s += tx(o + 70, 150, 'methyl isocyanide (methyl carbylamine)', { mid: 1, b: 1, c: NAVY }) + tx(o + 70, 167, 'nitrogen bonded to the alkyl group', { mid: 1, c: MUT, fs: 11 }) + tx(o + 70, 183, 'lone pair on the terminal carbon', { mid: 1, c: MUT, fs: 11 });
    s += tx(310, 214, 'Nitriles hydrolyse to carboxylic acids; isocyanides hydrolyse (dilute acid) to a 1° amine and HCOOH.', { mid: 1, c: MUT, fs: 11 });
    return s + '</svg>';
  })();

  window.TC12 = {
    id: 'u13', name: 'TN Class 12 Chemistry',
    lead: 'Unit 13 brings together the organic compounds that contain nitrogen: nitro compounds (R–NO₂, Ar–NO₂), amines (R–NH₂ and its relatives), diazonium salts (Ar–N₂⁺X⁻), and cyanides and isocyanides (R–CN, R–NC). It is a reactions unit. Almost every board question here is a named reaction, a test to tell compounds apart, a reason (why is aniline a weaker base than ammonia?) or a chain of conversions where you identify A, B and C. Learn it as a map: nitrobenzene is reduced to aniline, aniline is diazotised, and the diazonium salt turns into a dozen other compounds. Study in the order of the textbook, write every equation by hand at least once, and use the labs to drill the tests and the conversions.',
    path: [
      ['Nitro compounds first', 'Classify, name and draw nitroalkanes; learn nitro–aci tautomerism and why only 1° and 2° nitroalkanes are acidic. Then the preparations, and the reduction of nitrobenzene in acidic, neutral and alkaline media. Drill the reduction sorting lab.'],
      ['Amines: structure and preparation', 'Classification (1°, 2°, 3°, quaternary), IUPAC names, the pyramidal N. Then each preparation with its equation: reduction of nitro compounds, nitriles (Mendius), amides, Hoffmann degradation, Gabriel phthalimide synthesis, ammonolysis.'],
      ['Basicity', 'Learn the reasons (+I effect, solvation, steric hindrance, resonance in aniline) and the orders in the gas phase and in water. Draw the five resonance structures of aniline. Work the basicity order lab and the pKb calculator.'],
      ['Reactions and tests of amines', 'Alkylation, acylation, Schotten–Baumann, nitrous acid with 1°, 2° and 3° amines, carbylamine, mustard oil, Hinsberg, and the substitution reactions of aniline. Use the test-identification lab until you get every item right.'],
      ['Diazonium salts', 'Diazotisation at 273–278 K, why aryl diazonium salts are stable, then every replacement reaction (Sandmeyer, Gattermann, KI, Balz–Schiemann, H₃PO₂, water, Gomberg) and coupling to azo dyes. Drill the reagent-to-product lab.'],
      ['Cyanides, isocyanides and conversions', 'Preparations and reactions of both, the table that compares them, and the uses. Finish with the conversion lab and every “identify A, B, C” question, then the practice questions and memory cards.']
    ],
    cold: [
      ['Reduction of nitrobenzene', 'Acidic (Sn/HCl, Fe/HCl) or H₂/Ni → aniline; neutral (Zn/NH₄Cl) → N-phenylhydroxylamine; alkaline → azoxybenzene, azobenzene, hydrazobenzene; electrolytic in strong acid → p-aminophenol.'],
      ['Hoffmann degradation', 'RCONH₂ + Br₂ + 4KOH → RNH₂ + K₂CO₃ + 2KBr + 2H₂O: a 1° amine with one carbon fewer than the amide.'],
      ['Basicity order', 'Gas phase: 3° > 2° > 1° > NH₃. In water: (CH₃)₂NH > CH₃NH₂ > (CH₃)₃N > NH₃ and (C₂H₅)₂NH > (C₂H₅)₃N > C₂H₅NH₂ > NH₃. Aniline (pKb 9.38) is far weaker than NH₃ (pKb 4.74) because its lone pair is delocalised into the ring.'],
      ['Nitrous acid tells amines apart', '1° aliphatic: N₂ gas and an alcohol; 1° aromatic at 273–278 K: a diazonium salt; 2°: a yellow oily N-nitrosamine; 3° aliphatic: a soluble nitrite salt; 3° aromatic: a p-nitroso compound.'],
      ['Carbylamine test', 'Only 1° amines (aliphatic or aromatic): RNH₂ + CHCl₃ + 3KOH → RNC + 3KCl + 3H₂O, an isocyanide with an offensive smell.'],
      ['Diazonium salts', 'C₆H₅NH₂ + NaNO₂ + 2HCl → C₆H₅N₂⁺Cl⁻ + NaCl + 2H₂O at 273–278 K. N₂ is replaced by Cl, Br, CN (Sandmeyer), I (KI), F (HBF₄), H (H₃PO₂), OH (water); with phenol or aniline it couples to azo dyes.']
    ],
    topics: [
      {
        id: 'nitro', icon: '🧪', name: 'Nitro compounds: classification, naming, isomerism, tautomerism and acidity', sec: '13.1, 13.1.1 to 13.1.4',
        idea: '<p><b>Nitro compounds</b> are hydrocarbons in which a hydrogen atom is replaced by a <b>nitro group, –NO₂</b>, joined to carbon through its <b>nitrogen</b> atom. If R is an alkyl group they are <b>nitroalkanes</b> (R–NO₂); if the group is on a benzene ring they are <b>nitroarenes</b> (Ar–NO₂).</p><p><b>Classification.</b> A nitroalkane is <b>primary (1°)</b>, <b>secondary (2°)</b> or <b>tertiary (3°)</b> according to the carbon that carries the –NO₂ group: CH₃CH₂NO₂ (1°, nitroethane; nitromethane is grouped with the 1° compounds), (CH₃)₂CH–NO₂ (2°, 2-nitropropane), (CH₃)₃C–NO₂ (3°, 2-methyl-2-nitropropane). Nitroarenes are <b>nuclear</b> (–NO₂ on the ring: nitrobenzene, m-dinitrobenzene, 2,4,6-trinitrotoluene) or <b>side-chain</b> (–NO₂ on an alkyl side chain: phenylnitromethane, C₆H₅CH₂NO₂, which behaves like a nitroalkane).</p><p><b>Nomenclature.</b> In IUPAC names <b>nitro</b> is always a prefix, with a number for its position: CH₃CH₂CH₂NO₂ is 1-nitropropane, CH₃CH(NO₂)CH₃ is 2-nitropropane, and o-nitrotoluene is 1-methyl-2-nitrobenzene.</p><p><b>Isomerism.</b> Nitroalkanes show <b>chain</b> and <b>position</b> isomerism, <b>functional isomerism</b> with <b>alkyl nitrites</b> (R–O–N=O, joined through oxygen: nitroethane CH₃CH₂–NO₂ and ethyl nitrite CH₃CH₂–O–N=O are both C₂H₅NO₂), and <b>tautomerism</b>.</p><p><b>Tautomerism and acidity.</b> The strongly electron-withdrawing –NO₂ group makes the <b>α-hydrogen</b> (H on the carbon carrying –NO₂) acidic. A 1° or 2° nitroalkane exists in equilibrium with its <b>aci form</b> (a nitronic acid), made by moving the α-H to an oxygen: CH₃CH₂–NO₂ ⇌ CH₃CH=N(O)OH. The aci form is the more acidic form. Because of this α-H, 1° and 2° nitroalkanes <b>dissolve in NaOH</b>, forming the salt of the aci form, and they are more acidic than aldehydes, ketones, esters and cyanides. A <b>3° nitroalkane has no α-H</b>, so it shows no tautomerism and does not dissolve in alkali. Each alkyl group on the α-carbon (+I effect) lowers the acidity: CH₃NO₂ > CH₃CH₂NO₂ > (CH₃)₂CHNO₂.</p>',
        fig: FIG_TAUT, cap: 'Left: nitroethane in its nitro form; the α-H shifts from carbon to oxygen to give the aci form. Right: the nitro group is a resonance hybrid, with N carrying a positive and the oxygens sharing a negative charge.',
        f: [
          ['Nitro group', '–NO₂ bonded through N; resonance hybrid, N⁺ with one N=O and one N–O⁻, both N–O bonds equal in length'],
          ['1°, 2°, 3° nitroalkane', 'the –NO₂ group is on a 1°, 2° or 3° carbon: RCH₂NO₂, R₂CHNO₂, R₃CNO₂'],
          ['Nitroalkane vs alkyl nitrite', 'R–NO₂ (C–N bond) and R–O–N=O (C–O bond) have the same formula: functional isomers'],
          ['Nitro–aci tautomerism', 'R–CH₂–NO₂ ⇌ R–CH=N(O)OH; needs an α-H, so only 1° and 2° nitroalkanes'],
          ['Aci form vs nitro form', 'aci: more acidic, dissolves in NaOH at once, reddish-brown with FeCl₃, high conductivity; nitro: dissolves slowly, decolourises FeCl₃, low conductivity'],
          ['Salt formation', 'CH₃CH₂NO₂ + NaOH → [CH₃CH=NO₂]⁻Na⁺ + H₂O (sodium salt of the aci form)'],
          ['Acidity order', 'CH₃NO₂ > CH₃CH₂NO₂ > (CH₃)₂CHNO₂; (CH₃)₃CNO₂ is not acidic (no α-H)']
        ],
        ex: [
          ['Write the possible isomers of C₄H₉NO₂ that are nitroalkanes and give their IUPAC names. Which of them is a 3° nitroalkane?', '<ol><li>CH₃CH₂CH₂CH₂–NO₂: <b>1-nitrobutane</b> (1°)</li><li>CH₃CH₂CH(NO₂)CH₃: <b>2-nitrobutane</b> (2°; its C-2 is chiral, so it also has two optical isomers)</li><li>(CH₃)₂CHCH₂–NO₂: <b>2-methyl-1-nitropropane</b> (1°)</li><li>(CH₃)₃C–NO₂: <b>2-methyl-2-nitropropane</b> (3°)</li></ol><p>The functional isomers are the four butyl nitrites, C₄H₉–O–N=O (butyl, butan-2-yl, 2-methylpropyl and tert-butyl nitrite). The 3° nitroalkane is 2-methyl-2-nitropropane, which has no α-H and does not dissolve in NaOH.</p>'],
          ['How can you distinguish between the two isomers of formula CH₃NO₂?', '<p>The isomers are <b>nitromethane</b>, CH₃–NO₂, and <b>methyl nitrite</b>, CH₃–O–N=O.</p><ol><li><b>Reduction with Sn/HCl</b>: nitromethane gives a 1° amine, CH₃NO₂ + 6[H] → CH₃NH₂ + 2H₂O (the product gives the carbylamine test); methyl nitrite gives an alcohol and hydroxylamine, CH₃ONO + 4[H] → CH₃OH + NH₂OH.</li><li><b>NaOH</b>: nitromethane has α-H atoms and dissolves to form a salt; methyl nitrite is hydrolysed instead, CH₃ONO + NaOH → CH₃OH + NaNO₂.</li><li><b>Boiling point</b>: nitromethane, a polar liquid, boils at 374 K; methyl nitrite boils at about 261 K (a gas at room temperature).</li></ol>'],
          ['Arrange in decreasing order of acidity and give the reason: (CH₃)₂CHNO₂, CH₃NO₂, (CH₃)₃CNO₂, CH₃CH₂NO₂.', '<p>CH₃NO₂ > CH₃CH₂NO₂ > (CH₃)₂CHNO₂ > (CH₃)₃CNO₂.</p><p>The acidity comes from the α-H, made acidic by the electron-withdrawing –NO₂ group. Each alkyl group on the α-carbon releases electrons (+I) and destabilises the anion left after the H⁺ leaves, so acidity falls. 2-methyl-2-nitropropane has no α-H at all and is not acidic.</p><p>Note: this +I order is the one the textbook states and the board expects. Measured pKa values in water actually run the other way (nitromethane about 10.2, nitroethane about 8.5, 2-nitropropane about 7.7), because alkyl groups stabilise the C=N bond of the anion. Write the textbook order in the exam.</p>']
        ],
        rules: [['No α-H, no tautomerism, no salt with NaOH.', 'This is the quick test for a 3° nitroalkane such as (CH₃)₃C–NO₂.'], ['In a nitro compound N is joined to carbon; in a nitrite O is joined to carbon.', 'Same formula, different properties: nitro compounds reduce to amines, nitrites to alcohols.']],
        hooks: [['“Aci = acid”', 'The aci form is the acidic tautomer: it dissolves in NaOH at once and colours FeCl₃ reddish-brown.'], ['Nitro N wears a plus', 'Draw –NO₂ as N⁺(=O)–O⁻. A neutral N with two double bonds to O would have five bonds, which is impossible.']],
        mist: ['Drawing –NO₂ with two N=O double bonds and no charges. Nitrogen cannot have five bonds: show N⁺, one N=O and one N–O⁻.', 'Writing that 3° nitroalkanes show tautomerism or dissolve in NaOH. They have no α-hydrogen.', 'Confusing nitroethane (C–NO₂) with ethyl nitrite (C–O–N=O). They are functional isomers, not the same compound.', 'Calling 2-methyl-2-nitropropane a 1° compound because it is “made from a 1° amine”. The class depends on the carbon that carries –NO₂.'],
        board: 'One-mark questions on which nitro compound shows tautomerism or does not react, the colour with FeCl₃, and the isomer count. Two- and three-mark questions: distinguish nitro and aci forms, distinguish the two isomers of CH₃NO₂, write the isomers of C₄H₉NO₂ with IUPAC names.',
        ask: ['1 mark: which nitroalkane has no aci form?', '2 marks: distinguish between the nitro and aci forms of nitroethane', '3 marks: isomers of C₄H₉NO₂ with IUPAC names', '3 marks: how will you distinguish nitromethane from methyl nitrite?']
      },
      {
        id: 'nitroprep', icon: '⚗️', name: 'Preparation and physical properties of nitroalkanes and nitroarenes', sec: '13.1.5, 13.1.6 and 13.1.7',
        idea: '<p><b>Nitroalkanes</b> are made in five ways in the textbook.</p><ol><li><b>From alkyl halides (laboratory method)</b>: an alkyl bromide or iodide is heated with <b>ethanolic potassium nitrite</b>; NO₂⁻ attacks by an SN2 path. Because the nitrite ion can bond through N or through O, some alkyl nitrite also forms (silver nitrite gives more of the nitroalkane). Nitrobenzene cannot be made this way: the C–X bond of an aryl halide resists substitution.</li><li><b>Vapour-phase nitration of alkanes (industrial method)</b>: methane and nitric acid vapour are passed through a red-hot metal tube (about 673 K). Higher alkanes give mixtures, because C–C bonds also break, so the products are separated by fractional distillation.</li><li><b>From α-halocarboxylic acids</b>: chloroacetic acid boiled with aqueous sodium nitrite gives nitroacetic acid, which loses CO₂ to give nitromethane.</li><li><b>Oxidation of tert-alkylamines</b> with aqueous KMnO₄ gives 3° nitroalkanes (the convenient route to them).</li><li><b>Oxidation of oximes</b> with trifluoroperoxyacetic acid (CF₃CO₃H): an aldoxime gives a 1° nitroalkane, a ketoxime a 2° nitroalkane.</li></ol><p><b>Nitroarenes.</b> Benzene is nitrated by the <b>nitrating mixture</b> (conc. HNO₃ + conc. H₂SO₄) at about <b>330 K</b>, an electrophilic substitution by the nitronium ion NO₂⁺. Nitrobenzene (once sold as <b>oil of mirbane</b>) is further nitrated, at a higher temperature, to <b>m-dinitrobenzene</b>, because –NO₂ deactivates the ring and directs meta. p-Dinitrobenzene cannot be made by direct nitration; it is made <b>indirectly</b> from p-nitroaniline, by oxidising its –NH₂ to –NO₂ (Caro’s acid H₂SO₅, persulphuric acid H₂S₂O₈ or peroxytrifluoroacetic acid), or through its diazonium fluoroborate and NaNO₂/Cu.</p><p><b>Physical properties.</b> Lower nitroalkanes are colourless liquids with a pleasant smell, sparingly soluble in water and freely soluble in organic solvents such as benzene and acetone. They are highly polar, so they boil much higher than the isomeric alkyl nitrites (nitromethane 374 K, methyl nitrite about 261 K). Nitrobenzene is a pale yellow, oily, toxic liquid, heavier than water, smelling of bitter almonds. Nitroethane is suspected of causing genetic damage and harming the nervous system, so nitro compounds are handled with care.</p>',
        f: [
          ['Lab method', 'R–X + KNO₂ (ethanolic, heat) → R–NO₂ + KX; some R–O–N=O also forms'],
          ['Industrial method', 'vapour-phase nitration of alkanes, about 673 K'],
          ['3° nitroalkane', 'oxidise a tert-alkylamine with KMnO₄: (CH₃)₃C–NH₂ → (CH₃)₃C–NO₂'],
          ['Oxime oxidation', 'CF₃CO₃H: aldoxime → 1° nitroalkane, ketoxime → 2° nitroalkane'],
          ['Nitrating mixture', 'conc. HNO₃ + conc. H₂SO₄; electrophile NO₂⁺ (nitronium ion)'],
          ['Nitrobenzene', 'pale yellow liquid, bitter almond smell, bp about 484 K, oil of mirbane'],
          ['Boiling point', 'nitroalkane > isomeric alkyl nitrite, because R–NO₂ is far more polar']
        ],
        rx: [
          ['CH₃CH₂Br + KNO₂ → CH₃CH₂NO₂ + KBr', 'ethanolic KNO₂, heat (laboratory method, SN2); a little ethyl nitrite C₂H₅–O–N=O also forms'],
          ['CH₄ + HNO₃ → CH₃NO₂ + H₂O', 'vapour-phase nitration through a red-hot metal tube, about 673 K (industrial method)'],
          ['ClCH₂COOH + NaNO₂ → O₂NCH₂COOH + NaCl', 'chloroacetic acid boiled with aqueous NaNO₂'],
          ['O₂NCH₂COOH → CH₃NO₂ + CO₂', 'nitroacetic acid loses CO₂ on boiling: nitromethane'],
          ['(CH₃)₃C–NH₂ + 3[O] → (CH₃)₃C–NO₂ + H₂O', 'tert-butylamine with aqueous KMnO₄ → 2-methyl-2-nitropropane'],
          ['CH₃CH=NOH + [O] → CH₃CH₂NO₂', 'acetaldoxime with CF₃CO₃H (trifluoroperoxyacetic acid) → nitroethane, a 1° nitroalkane'],
          ['(CH₃)₂C=NOH + [O] → (CH₃)₂CH–NO₂', 'acetone oxime with CF₃CO₃H → 2-nitropropane, a 2° nitroalkane'],
          ['C₆H₆ + HNO₃ → C₆H₅NO₂ + H₂O', 'conc. HNO₃ + conc. H₂SO₄, about 330 K (electrophilic substitution)'],
          ['C₆H₅NO₂ + HNO₃ → m-C₆H₄(NO₂)₂ + H₂O', 'nitrating mixture at a higher temperature (about 353 to 373 K): –NO₂ directs meta'],
          ['p-O₂N–C₆H₄–NH₂ + 3[O] → p-C₆H₄(NO₂)₂ + H₂O', 'indirect route to p-dinitrobenzene: oxidise –NH₂ with CF₃CO₃H, H₂SO₅ or H₂S₂O₈']
        ],
        der: [
          {
            kind: 'Mechanism', h: 'Mechanism of the nitration of benzene',
            steps: [
              '<b>Forming the electrophile.</b> Sulphuric acid, the stronger acid, protonates nitric acid; the protonated acid loses water to give the <b>nitronium ion</b>, NO₂⁺. Overall: HNO₃ + 2H₂SO₄ ⇌ NO₂⁺ + H₃O⁺ + 2HSO₄⁻.',
              '<b>Attack on the ring (slow step).</b> A pair of π electrons of the benzene ring attacks the nitrogen of NO₂⁺ (curly arrow from the ring to N). A C–N bond forms and the ring loses its aromatic sextet.',
              '<b>The arenium ion.</b> The intermediate is a carbocation (σ-complex, arenium ion) in which the carbon joined to –NO₂ is sp³. Its positive charge is spread by resonance over the two ortho carbons and the para carbon relative to that sp³ carbon.',
              '<b>Loss of H⁺ (fast step).</b> HSO₄⁻ removes the H⁺ from the sp³ carbon; the C–H bond pair moves back into the ring (curly arrow from C–H into the ring), restoring aromaticity. H₂SO₄ is regenerated, so it acts as a catalyst.'
            ],
            res: 'C₆H₆ + NO₂⁺ → C₆H₅NO₂ + H⁺: electrophilic aromatic substitution through an arenium ion.'
          }
        ],
        ex: [
          ['Predict the products: (i) oxidation of tert-butylamine with KMnO₄; (ii) oxidation of acetone oxime with trifluoroperoxyacetic acid.', '<p>(i) (CH₃)₃C–NH₂ + 3[O] → (CH₃)₃C–NO₂ + H₂O: <b>2-methyl-2-nitropropane</b>, a 3° nitroalkane.</p><p>(ii) (CH₃)₂C=NOH + [O] → (CH₃)₂CH–NO₂: <b>2-nitropropane</b>, a 2° nitroalkane.</p>'],
          ['Why is nitrobenzene not prepared by heating bromobenzene with potassium nitrite?', '<p>The C–Br bond in bromobenzene has partial double-bond character (the lone pair of Br is delocalised into the ring), and the sp² carbon cannot be attacked from the back side, so the SN2 replacement of Br by NO₂⁻ does not take place. Nitrobenzene is made by direct nitration of benzene with the nitrating mixture instead.</p>'],
          ['39 g of benzene is nitrated and nitrobenzene is obtained in 80% yield. Find the mass of nitrobenzene (C = 12, H = 1, N = 14, O = 16).', '<p>Molar masses: C₆H₆ = 78 g mol⁻¹, C₆H₅NO₂ = 123 g mol⁻¹.</p><p>Moles of benzene = 39/78 = 0.5 mol; C₆H₆ + HNO₃ → C₆H₅NO₂ + H₂O is 1 : 1, so 0.5 mol nitrobenzene in theory = 0.5 × 123 = 61.5 g.</p><p>At 80% yield: 61.5 × 0.80 = <b>49.2 g</b>.</p>']
        ],
        rules: [['Aryl halides do not do SN2.', 'So nitrobenzene, aniline (Gabriel) and benzonitrile cannot be made from halobenzenes in the simple way; use nitration, reduction and the diazonium route.'], ['–NO₂ on a ring sends the next group meta and slows it down.', 'That is why nitrobenzene gives m-dinitrobenzene and needs a higher temperature.']],
        hooks: [['“KMnO₄ for the tertiary”', 'A 3° nitroalkane is made by oxidising a tert-alkylamine, not by substitution.'], ['Nitronium is the knight', 'NO₂⁺ is the electrophile in every nitration; H₂SO₄ only makes it.']],
        mist: ['Writing NO₂ (neutral) or NO₃⁻ as the attacking species in nitration. The electrophile is NO₂⁺.', 'Claiming p-dinitrobenzene forms on nitrating nitrobenzene. Nitration gives the meta isomer.', 'Forgetting that the alkyl halide method gives some alkyl nitrite as a by-product.'],
        board: 'Usually 2- and 3-mark questions: methods of preparing nitroalkanes with equations, predict the product (oxidation of tert-butylamine, of an oxime), and the mechanism of nitration as part of a longer answer. One-mark: the electrophile in nitration, oil of mirbane, the product of nitrating nitrobenzene.',
        ask: ['1 mark: the product of nitrating nitrobenzene at 353–373 K', '2 marks: how is nitromethane prepared from chloroacetic acid?', '3 marks: any three methods of preparing nitroalkanes', '3 marks: mechanism of nitration of benzene'],
        lab: 'amcalc'
      },
      {
        id: 'nitrorx', icon: '🔻', name: 'Chemical properties of nitroalkanes and nitrobenzene: reduction in different media', sec: '13.1.8 and chemical properties of nitrobenzene',
        idea: '<p><b>Reduction</b> is the most important reaction of nitro compounds. As the textbook stresses, the final product depends on <b>the reducing agent and the pH of the medium</b>. Nitrobenzene picks up hydrogen in stages: C₆H₅NO₂ → C₆H₅N=O (nitrosobenzene) → C₆H₅NHOH (N-phenylhydroxylamine) → C₆H₅NH₂ (aniline).</p><ul><li><b>Acidic medium</b> (Sn/HCl, Fe/HCl) or catalytic hydrogenation (H₂ with Ni, Pt or Pd): all the way to <b>aniline</b>. With Sn/HCl the aniline is held as its salt; NaOH sets it free.</li><li><b>Neutral medium</b> (zinc dust and aqueous NH₄Cl): stops at <b>N-phenylhydroxylamine</b>.</li><li><b>Alkaline medium</b>: the nitroso compound and the hydroxylamine formed on the way condense together, so two rings end up joined through nitrogen: <b>azoxybenzene</b> (Na₃AsO₃/NaOH or glucose/NaOH), <b>azobenzene</b> (Zn/NaOH in methanol), <b>hydrazobenzene</b> (Zn/NaOH in excess).</li><li><b>Electrolytic reduction</b>: in weakly acidic medium, aniline; in strongly acidic medium (conc. H₂SO₄), the N-phenylhydroxylamine formed first rearranges to <b>p-aminophenol</b>.</li><li><b>Selective reduction</b>: ammonium sulphide (or NaHS) reduces only one of the two –NO₂ groups of m-dinitrobenzene, giving <b>m-nitroaniline</b>.</li></ul><p>Nitroalkanes are reduced the same way: Sn/HCl or H₂/Ni gives the 1° amine, and Zn/NH₄Cl gives the N-alkylhydroxylamine. An alkyl <b>nitrite</b> reduced by Sn/HCl gives an <b>alcohol</b> and hydroxylamine, which is how it is told apart from its nitro isomer.</p><p><b>Other reactions of nitroalkanes.</b> <b>Hydrolysis</b> with boiling conc. HCl or H₂SO₄: a 1° nitroalkane gives a carboxylic acid and hydroxylamine; a 2° nitroalkane gives a ketone; a 3° nitroalkane does not react. <b>Halogenation</b>: in NaOH, the α-hydrogens of 1° and 2° nitroalkanes are replaced one by one by Cl or Br (nitromethane gives chloropicrin, CCl₃NO₂). <b>Nef carbonyl synthesis</b>: the sodium salt of the aci form, poured into cold 50% H₂SO₄, gives an aldehyde (from a 1° nitroalkane) or a ketone (from a 2°). With <b>nitrous acid</b>, a 1° nitroalkane gives a nitrolic acid (red solution in NaOH), a 2° gives a pseudonitrole (blue), and a 3° does not react: a classical test for the three classes.</p><p><b>Nitrobenzene in substitution.</b> The –NO₂ group strongly <b>deactivates</b> the ring and <b>directs meta</b>, so nitration, halogenation and sulphonation of nitrobenzene are slow, need vigorous conditions and give m-products. <b>Friedel–Crafts reactions do not occur</b> on nitrobenzene; it is even used as a solvent for them.</p>',
        fig: FIG_RED, cap: 'Top row: the stepwise reduction; the neutral medium stops at N-phenylhydroxylamine, the acidic medium goes on to aniline. Bottom row: in alkali the nitroso compound and the hydroxylamine condense, and the products have two rings joined through nitrogen.',
        f: [
          ['Acidic medium', 'Sn/HCl or Fe/HCl → aniline (as the anilinium salt; NaOH frees the amine)'],
          ['Catalytic', 'H₂ with Ni, Pt or Pd → aniline'],
          ['Neutral medium', 'Zn dust + NH₄Cl (aq) → N-phenylhydroxylamine, C₆H₅NHOH'],
          ['Alkaline medium', 'azoxybenzene (Na₃AsO₃ or glucose, NaOH); azobenzene (Zn/NaOH, methanol); hydrazobenzene (Zn/NaOH, excess)'],
          ['Electrolytic', 'weak acid → aniline; strong acid (conc. H₂SO₄) → p-aminophenol'],
          ['Selective', '(NH₄)₂S or NaHS: m-dinitrobenzene → m-nitroaniline'],
          ['Hydrolysis (conc. HCl)', '1° → RCOOH + NH₂OH; 2° → ketone; 3° → no reaction'],
          ['Nitrous acid test', '1° → nitrolic acid (red in NaOH); 2° → pseudonitrole (blue); 3° → no change']
        ],
        rx: [
          ['C₆H₅NO₂ + 6[H] → C₆H₅NH₂ + 2H₂O', 'Sn/HCl or Fe/HCl (acidic), then NaOH; or H₂/Ni, Pt'],
          ['C₆H₅NO₂ + 4[H] → C₆H₅NHOH + H₂O', 'Zn dust and aqueous NH₄Cl (neutral): N-phenylhydroxylamine'],
          ['2C₆H₅NO₂ + 6[H] → C₆H₅N(O)=NC₆H₅ + 3H₂O', 'Na₃AsO₃/NaOH or glucose/NaOH (alkaline): azoxybenzene'],
          ['2C₆H₅NO₂ + 8[H] → C₆H₅N=NC₆H₅ + 4H₂O', 'Zn/NaOH in methanol (alkaline): azobenzene'],
          ['2C₆H₅NO₂ + 10[H] → C₆H₅NH–NHC₆H₅ + 4H₂O', 'Zn/NaOH in excess (alkaline): hydrazobenzene'],
          ['C₆H₅NO₂ + 4[H] → p-HO–C₆H₄–NH₂ + H₂O', 'electrolytic reduction in conc. H₂SO₄: C₆H₅NHOH rearranges to p-aminophenol'],
          ['m-C₆H₄(NO₂)₂ + 3(NH₄)₂S → m-O₂N–C₆H₄–NH₂ + 6NH₃ + 3S + 2H₂O', 'selective reduction with ammonium sulphide: m-nitroaniline'],
          ['CH₃CH₂NO₂ + 6[H] → CH₃CH₂NH₂ + 2H₂O', 'Sn/HCl or H₂/Ni: ethylamine'],
          ['CH₃CH₂NO₂ + H₂O + HCl → CH₃COOH + NH₂OH·HCl', 'boiling conc. HCl: a 1° nitroalkane gives a carboxylic acid and hydroxylamine hydrochloride'],
          ['2(CH₃)₂CH–NO₂ → 2(CH₃)₂C=O + N₂O + H₂O', 'hot conc. HCl: a 2° nitroalkane gives a ketone (acetone)'],
          ['CH₃NO₂ + 3Cl₂ + 3NaOH → CCl₃NO₂ + 3NaCl + 3H₂O', 'halogenation in alkali: chloropicrin (trichloronitromethane)'],
          ['2CH₃CH₂NO₂ → 2CH₃CHO + N₂O + H₂O', 'Nef carbonyl synthesis (net change): NaOH gives the aci salt, which is added to cold 50% H₂SO₄'],
          ['C₂H₅–O–N=O + 4[H] → C₂H₅OH + NH₂OH', 'Sn/HCl on ethyl nitrite: ethanol and hydroxylamine (as its hydrochloride)']
        ],
        der: [
          {
            kind: 'Process', h: 'Reduction of nitrobenzene stage by stage, and why the medium decides the product',
            fig: FIG_RED,
            steps: [
              'Stage 1: C₆H₅NO₂ + 2[H] → C₆H₅N=O + H₂O (nitrosobenzene).',
              'Stage 2: C₆H₅N=O + 2[H] → C₆H₅NHOH (N-phenylhydroxylamine).',
              'Stage 3: C₆H₅NHOH + 2[H] → C₆H₅NH₂ + H₂O (aniline). In an <b>acidic</b> medium (Sn/HCl, Fe/HCl) all three stages run quickly, and aniline is obtained as C₆H₅NH₃⁺Cl⁻; adding NaOH and steam-distilling gives free aniline.',
              'In a <b>neutral</b> medium (Zn dust and NH₄Cl solution) the reducing power is lower and the reaction stops after stage 2, giving N-phenylhydroxylamine.',
              'In an <b>alkaline</b> medium the two intermediates meet and condense: C₆H₅N=O + C₆H₅NHOH → C₆H₅N(O)=NC₆H₅ + H₂O (azoxybenzene). Further reduction gives azobenzene, C₆H₅N=NC₆H₅, and then hydrazobenzene, C₆H₅NH–NHC₆H₅.',
              'In <b>electrolytic</b> reduction in strongly acidic medium, the N-phenylhydroxylamine rearranges before it can be reduced further, giving p-aminophenol.'
            ],
            res: 'Acidic → aniline; neutral → N-phenylhydroxylamine; alkaline → azoxybenzene, azobenzene, hydrazobenzene; electrolytic in strong acid → p-aminophenol.'
          }
        ],
        ex: [
          ['How will you convert nitrobenzene into (i) aniline, (ii) N-phenylhydroxylamine, (iii) azoxybenzene, (iv) hydrazobenzene, (v) m-nitroaniline?', '<ol><li>Sn/HCl (or Fe/HCl), then NaOH: C₆H₅NO₂ + 6[H] → C₆H₅NH₂ + 2H₂O.</li><li>Zn dust and NH₄Cl solution: C₆H₅NO₂ + 4[H] → C₆H₅NHOH + H₂O.</li><li>Na₃AsO₃ (or glucose) in NaOH: 2C₆H₅NO₂ + 6[H] → C₆H₅N(O)=NC₆H₅ + 3H₂O.</li><li>Zn and NaOH in excess: 2C₆H₅NO₂ + 10[H] → C₆H₅NH–NHC₆H₅ + 4H₂O.</li><li>Nitrate further with the nitrating mixture to m-dinitrobenzene, then reduce one group selectively with (NH₄)₂S or NaHS: m-nitroaniline.</li></ol>'],
          ['How will you convert nitrobenzene into (i) 1,3,5-trinitrobenzene, (ii) o- and p-nitrophenol?', '<p>(i) Nitrate to m-dinitrobenzene with the nitrating mixture, then heat it for a long time with fuming HNO₃ and conc. H₂SO₄; the third –NO₂ goes meta to both, giving 1,3,5-trinitrobenzene (slowly and in low yield, because the ring is strongly deactivated).</p><p>(ii) Reduce to aniline (Sn/HCl), diazotise (NaNO₂ + HCl, 273–278 K), warm with water to get phenol, then nitrate with dilute HNO₃ at about 298 K: a mixture of o-nitrophenol and p-nitrophenol.</p>'],
          ['Predict the products: (i) 2-nitropropane boiled with conc. HCl; (ii) electrolytic reduction of nitrobenzene in strongly acidic medium; (iii) nitroethane with Cl₂ in NaOH (excess Cl₂).', '<p>(i) Acetone: 2(CH₃)₂CHNO₂ → 2(CH₃)₂CO + N₂O + H₂O.</p><p>(ii) p-Aminophenol, HO–C₆H₄–NH₂ (para), from rearrangement of C₆H₅NHOH.</p><p>(iii) Both α-H atoms are replaced: CH₃CCl₂NO₂ (1,1-dichloro-1-nitroethane).</p>']
        ],
        rules: [['Acid takes it all the way; neutral stops halfway; alkali joins two rings.', 'Aniline; N-phenylhydroxylamine; azoxy-, azo- and hydrazobenzene.'], ['Hydrolysis follows the class.', '1° nitroalkane → acid, 2° → ketone, 3° → no reaction (the same pattern as the nitrous acid test: red, blue, nothing).']],
        hooks: [['“A-Z-H” in alkali', 'Azoxy → Azo → Hydrazo: each step adds hydrogen and removes oxygen.'], ['“Red-Blue-Nothing” (1°, 2°, 3°)', 'Nitrous acid with nitroalkanes: nitrolic acid gives red in NaOH, pseudonitrole is blue, a 3° nitroalkane does nothing.']],
        mist: ['Writing aniline as the product of Zn/NH₄Cl. The neutral medium gives N-phenylhydroxylamine.', 'Using LiAlH₄ to make aniline from nitrobenzene in your own conversions. The textbook lists LiAlH₄ beside Ni and Pt, but with nitroarenes LiAlH₄ mainly gives azobenzene (it does reduce nitroalkanes to amines). If a book-back question asks for it, give the book’s answer; in your own answers use Sn/HCl, Fe/HCl or H₂/Ni.', 'Saying nitrobenzene undergoes Friedel–Crafts alkylation. The ring is too deactivated.', 'Forgetting NaOH after Sn/HCl: the product is the anilinium salt until the base is added.'],
        board: 'A favourite. One mark: the product of a given reagent (Zn/NH₄Cl, Sn/HCl, Zn/NaOH). Two or three marks: reduction of nitrobenzene in acidic, neutral and alkaline media with equations; convert nitrobenzene into several compounds. Five marks: often paired with Gabriel or Hoffmann in an either-or question.',
        ask: ['1 mark: product of nitrobenzene with Zn/NH₄Cl', '2 marks: what happens when 2-nitropropane is boiled with conc. HCl?', '3 marks: reduction of nitrobenzene in acidic, neutral and alkaline media', '5 marks: convert nitrobenzene into azoxybenzene, hydrazobenzene, N-phenylhydroxylamine, aniline and m-nitroaniline'],
        lab: 'redsort'
      },
      {
        id: 'amines', icon: '🐟', name: 'Amines: classification, nomenclature and structure', sec: '13.2, 13.2.1 and 13.2.2',
        idea: '<p><b>Amines</b> are derivatives of ammonia in which one, two or three hydrogen atoms are replaced by alkyl or aryl groups.</p><ul><li><b>Primary (1°)</b>, R–NH₂: one H replaced (CH₃NH₂, C₆H₅NH₂).</li><li><b>Secondary (2°)</b>, R₂NH: two H replaced ((CH₃)₂NH).</li><li><b>Tertiary (3°)</b>, R₃N: all three H replaced ((CH₃)₃N).</li><li><b>Quaternary ammonium salts</b>, R₄N⁺X⁻: four groups on a positive nitrogen ((CH₃)₄N⁺I⁻).</li></ul><p>Amines are <b>aliphatic</b> (N joined only to alkyl groups), <b>aromatic</b> or <b>aryl amines</b> (N joined directly to a benzene ring: aniline) and <b>aralkyl amines</b> (N on a side chain: benzylamine C₆H₅CH₂NH₂, which behaves like an aliphatic amine). They are <b>simple</b> when the groups are alike ((C₂H₅)₂NH) and <b>mixed</b> when different (C₂H₅NHCH₃).</p><p>Note the difference from alcohols: the class of an amine is set by the <b>number of carbon groups on nitrogen</b>, not by the carbon atom that carries N. tert-Butylamine, (CH₃)₃C–NH₂, is a <b>1° amine</b>.</p><p><b>Nomenclature.</b> <i>Common system</i>: name the alkyl groups in one word followed by <b>amine</b> (methylamine, ethyldimethylamine), with di-, tri- for identical groups (triethylamine). <i>IUPAC system</i>: replace the final -e of the alkane by <b>-amine</b> (methanamine, propan-1-amine, propan-2-amine). In 2° and 3° amines the longest chain is the parent and the other groups get the locant <b>N</b> (N-methylethanamine, N,N-dimethylmethanamine). Aniline is benzenamine; its derivatives are named from aniline (N-methylaniline, 4-methylaniline or p-toluidine).</p><p><b>Structure.</b> The nitrogen is <b>sp³ hybridised</b>, as in ammonia: three sp³ orbitals form σ bonds to H or C, and the fourth holds the <b>lone pair</b>. The shape is <b>pyramidal</b>. The lone pair squeezes the bond angles below 109.5°: H–N–H in NH₃ is 107°, while in trimethylamine the bulky methyl groups open C–N–C to 108°.</p>',
        fig: FIG_AMINE, cap: 'The lone pair on the sp³ nitrogen sits above a pyramid of three bonds. Ammonia (H–N–H 107°) and trimethylamine (C–N–C 108°).',
        f: [
          ['Primary amine', 'R–NH₂: N carries one carbon group'],
          ['Secondary amine', 'R₂NH: N carries two carbon groups'],
          ['Tertiary amine', 'R₃N: N carries three carbon groups'],
          ['Quaternary ammonium salt', 'R₄N⁺X⁻, e.g. tetramethylammonium iodide'],
          ['Aryl vs aralkyl amine', 'aniline C₆H₅NH₂ (N on the ring) vs benzylamine C₆H₅CH₂NH₂ (N on the side chain)'],
          ['IUPAC rule', 'alkanamine; other groups on N get the locant N: CH₃CH₂N(CH₃)₂ is N,N-dimethylethanamine'],
          ['Structure', 'sp³ N, pyramidal; H–N–H 107° in NH₃, C–N–C 108° in (CH₃)₃N']
        ],
        ex: [
          ['Write the structures and IUPAC names of all the amines of formula C₄H₁₁N and classify each.', '<p><b>Primary (4):</b> CH₃CH₂CH₂CH₂NH₂ butan-1-amine; CH₃CH₂CH(NH₂)CH₃ butan-2-amine; (CH₃)₂CHCH₂NH₂ 2-methylpropan-1-amine; (CH₃)₃CNH₂ 2-methylpropan-2-amine.</p><p><b>Secondary (3):</b> CH₃CH₂CH₂NHCH₃ N-methylpropan-1-amine; (CH₃)₂CHNHCH₃ N-methylpropan-2-amine; CH₃CH₂NHCH₂CH₃ N-ethylethanamine.</p><p><b>Tertiary (1):</b> CH₃CH₂N(CH₃)₂ N,N-dimethylethanamine.</p><p>Eight structural isomers in all (butan-2-amine also has two optical isomers).</p>'],
          ['Draw the structures of (i) neopentylamine, (ii) tert-butylamine, (iii) α-aminopropionaldehyde, (iv) tribenzylamine, (v) N-ethyl-N-methylhexan-3-amine.', '<ol><li>(CH₃)₃C–CH₂–NH₂ (2,2-dimethylpropan-1-amine)</li><li>(CH₃)₃C–NH₂ (2-methylpropan-2-amine, a 1° amine)</li><li>CH₃–CH(NH₂)–CHO (2-aminopropanal)</li><li>(C₆H₅CH₂)₃N</li><li>CH₃CH₂–CH(N(CH₃)CH₂CH₃)–CH₂CH₂CH₃: the N, carrying a methyl and an ethyl group, sits on C-3 of a six-carbon chain.</li></ol>'],
          ['Give the IUPAC names: (i) (CH₃)₂CHNH₂, (ii) C₆H₅N(CH₃)₂, (iii) H₂N–CH₂CH₂–NH₂, (iv) CH₃NHCH₂CH₃.', '<p>(i) propan-2-amine; (ii) N,N-dimethylaniline (N,N-dimethylbenzenamine); (iii) ethane-1,2-diamine; (iv) N-methylethanamine.</p>']
        ],
        rules: [['Count carbons on N, not on the carbon.', 'tert-Butylamine is 1°; (CH₃)₂NH is 2° though both its carbons are methyls.'], ['In 2° and 3° amines, the biggest group gives the parent name.', 'The smaller groups become N-substituents, listed alphabetically.']],
        hooks: [['“Ammonia with costumes”', 'Each H of NH₃ swapped for a carbon group moves the amine up one class: 1°, 2°, 3°, and a fourth group gives a quaternary salt.'], ['107 and 108', 'H–N–H 107° (NH₃), C–N–C 108° ((CH₃)₃N): both under the tetrahedral 109.5°.']],
        mist: ['Calling tert-butylamine a 3° amine. It has one carbon on N, so it is 1°.', 'Treating benzylamine as an aromatic amine. N is on a CH₂ group, so it behaves like an aliphatic amine (and is a much stronger base than aniline).', 'Drawing amines as flat (sp²) molecules. The nitrogen is sp³ and pyramidal.'],
        board: 'One-mark questions on the class of a named amine, the hybridisation of N, the bond angle in trimethylamine. Two-mark: IUPAC names and structures. Three-mark: the isomers of C₃H₉N or C₄H₁₁N with names and classes.',
        ask: ['1 mark: hybridisation and shape at N in trimethylamine', '2 marks: classify and name given amines', '3 marks: write all isomers of C₄H₁₁N and classify them']
      },
      {
        id: 'amprep', icon: '🛠️', name: 'General methods of preparation of amines', sec: '13.2.3',
        idea: '<p>The textbook gives five groups of methods.</p><ol><li><b>From nitro compounds</b>: reduction with H₂/Ni, Pd/H₂ or Sn/HCl gives 1° amines (nitrobenzene → aniline). This is the main source of aniline.</li><li><b>From nitriles and isocyanides</b>: alkyl or aryl cyanides are reduced by H₂/Ni, LiAlH₄ or <b>sodium and ethanol</b> to 1° amines; the sodium/ethanol reduction is the <b>Mendius reaction</b>. The amine has one more carbon than the alkyl halide used to make the nitrile (a <b>step-up</b>). Isocyanides reduced with sodium amalgam and ethanol give <b>2° amines</b>.</li><li><b>From amides</b>: LiAlH₄ reduces RCONH₂ to RCH₂NH₂ (same number of carbons). In the <b>Hoffmann degradation</b> (bromamide reaction), the amide is warmed with Br₂ and aqueous or ethanolic KOH, giving a 1° amine with <b>one carbon fewer</b> (a <b>step-down</b>). Only 1° amides (–CONH₂) react; an N-substituted amide such as CH₃CONHCH₃ does not.</li><li><b>From alkyl halides</b>: (a) <b>Gabriel phthalimide synthesis</b>: the potassium salt of phthalimide is heated with an alkyl halide and the N-alkylphthalimide is hydrolysed; only pure <b>1° aliphatic amines</b> result, and aniline cannot be made because aryl halides do not undergo the substitution. (b) <b>Hoffmann ammonolysis</b>: an alkyl or benzyl halide heated with alcoholic NH₃ in a sealed tube gives a <b>mixture</b> of 1°, 2°, 3° amines and the quaternary salt, because each amine formed is itself a nucleophile; excess NH₃ favours the 1° amine. Reactivity: RI > RBr > RCl. (c) R–X with sodium azide, then LiAlH₄: R–N₃ → R–NH₂. (d) Chlorobenzene heated with ammonia under pressure (Cu₂O catalyst) gives aniline.</li><li><b>Ammonolysis of hydroxy compounds</b>: alcohol vapour and NH₃ over alumina (or W₂O₅, silica) at 400 °C (<b>Sabatier–Mailhe method</b>) give all three classes; phenol and NH₃ at 300 °C with anhydrous ZnCl₂ give aniline.</li></ol>',
        fig: FIG_GAB, cap: 'Gabriel synthesis: KOH removes the acidic N–H of phthalimide; the phthalimide anion substitutes R–X; hydrolysis releases the 1° amine. Only one alkyl group can go on, so no 2° or 3° amine forms.',
        f: [
          ['Mendius reaction', 'R–C≡N + 4[H] → R–CH₂NH₂ (Na/C₂H₅OH): 1° amine, one C more than R–X'],
          ['Isocyanide reduction', 'R–N≡C + 4[H] → R–NH–CH₃ (Na–Hg/C₂H₅OH): 2° amine'],
          ['Hoffmann degradation', 'RCONH₂ + Br₂ + 4KOH → RNH₂ + K₂CO₃ + 2KBr + 2H₂O: one C fewer'],
          ['Amide + LiAlH₄', 'RCONH₂ → RCH₂NH₂: same number of carbons'],
          ['Gabriel synthesis', 'phthalimide → KOH → R–X → hydrolysis: pure 1° aliphatic amine; no aniline'],
          ['Hoffmann ammonolysis', 'R–X + alc. NH₃, sealed tube: mixture of 1°, 2°, 3° and R₄N⁺X⁻; reactivity RI > RBr > RCl'],
          ['Sabatier–Mailhe', 'ROH + NH₃ over Al₂O₃ at 400 °C → amines']
        ],
        rx: [
          ['C₆H₅NO₂ + 3H₂ → C₆H₅NH₂ + 2H₂O', 'H₂ with Ni or Pd (Sn/HCl also used)'],
          ['CH₃C≡N + 4[H] → CH₃CH₂NH₂', 'Mendius reaction: Na and C₂H₅OH (also H₂/Ni or LiAlH₄)'],
          ['CH₃N≡C + 4[H] → CH₃NHCH₃', 'sodium amalgam and C₂H₅OH: an isocyanide gives a 2° amine'],
          ['CH₃CONH₂ + 4[H] → CH₃CH₂NH₂ + H₂O', 'LiAlH₄ in dry ether, then water'],
          ['CH₃CONH₂ + Br₂ + 4KOH → CH₃NH₂ + K₂CO₃ + 2KBr + 2H₂O', 'Hoffmann degradation (bromamide reaction): methylamine, one C fewer than acetamide'],
          ['C₂H₅Br + 2NH₃ → C₂H₅NH₂ + NH₄Br', 'Hoffmann ammonolysis: alcoholic NH₃ (excess), heated in a sealed tube; 2°, 3° and quaternary products also form'],
          ['C₂H₅Br + NaN₃ → C₂H₅N₃ + NaBr', 'sodium azide; then C₂H₅N₃ + 2[H] → C₂H₅NH₂ + N₂ with LiAlH₄'],
          ['C₆H₅Cl + 2NH₃ → C₆H₅NH₂ + NH₄Cl', 'NH₃ under pressure, Cu₂O catalyst, about 473 K'],
          ['CH₃OH + NH₃ → CH₃NH₂ + H₂O', 'Sabatier–Mailhe: vapours over Al₂O₃ at 400 °C (2° and 3° amines also form)'],
          ['C₆H₅OH + NH₃ → C₆H₅NH₂ + H₂O', 'anhydrous ZnCl₂, 300 °C']
        ],
        der: [
          {
            kind: 'Preparation', h: 'Gabriel phthalimide synthesis of a primary amine',
            steps: [
              'Phthalimide has an N–H between two C=O groups, so it is acidic. Ethanolic KOH removes this H: phthalimide + KOH → potassium phthalimide + H₂O.',
              'The phthalimide anion is a good nucleophile. Heated with an alkyl halide, it displaces the halide (SN2): potassium phthalimide + R–X → N-alkylphthalimide + KX.',
              'Only one alkyl group can go onto the nitrogen, because N now has no H left to lose. So no 2° or 3° amine can form.',
              'The N-alkylphthalimide is hydrolysed by heating with aqueous NaOH (alkaline hydrolysis): N-alkylphthalimide + 2NaOH → R–NH₂ + C₆H₄(COONa)₂ (disodium phthalate). The amine is distilled off.',
              'Limitation: aryl halides do not undergo the SN2 step with the phthalimide anion, so aniline and other aryl amines cannot be prepared this way.'
            ],
            res: 'A pure 1° aliphatic amine, R–NH₂, free of 2° and 3° amines.'
          },
          {
            kind: 'Mechanism', h: 'Mechanism of the Hoffmann degradation (bromamide reaction)',
            steps: [
              '<b>N-Bromination.</b> The amide reacts with Br₂ in alkali: RCONH₂ + Br₂ + OH⁻ → RCONHBr + Br⁻ + H₂O (an N-bromoamide).',
              '<b>Deprotonation.</b> The remaining N–H is now quite acidic (flanked by C=O and Br); OH⁻ removes it to give the anion RCON⁻Br.',
              '<b>Rearrangement.</b> The anion loses Br⁻ while the group R moves, with its bond pair, from the carbonyl carbon to the nitrogen. This gives an <b>isocyanate</b>, R–N=C=O. This is the step in which the carbon chain loses a carbon atom from the backbone.',
              '<b>Hydrolysis.</b> The isocyanate adds water (OH⁻/H₂O) to give a carbamic acid, R–NH–COOH, which is unstable and loses CO₂: R–NH–COOH → R–NH₂ + CO₂. In the alkali the CO₂ ends up as K₂CO₃.',
              'Overall: RCONH₂ + Br₂ + 4KOH → RNH₂ + K₂CO₃ + 2KBr + 2H₂O.'
            ],
            res: 'A 1° amine with one carbon atom fewer than the amide, through an isocyanate intermediate.'
          }
        ],
        ex: [
          ['How would you prepare propan-1-amine from (i) butanenitrile, (ii) propanamide, (iii) 1-nitropropane?', '<p>(i) Butanenitrile has four carbons, one too many. Partially hydrolyse it to butanamide (conc. H₂SO₄, or alkaline H₂O₂), CH₃CH₂CH₂CN + H₂O → CH₃CH₂CH₂CONH₂, then apply the Hoffmann degradation: CH₃CH₂CH₂CONH₂ + Br₂ + 4KOH → CH₃CH₂CH₂NH₂ + K₂CO₃ + 2KBr + 2H₂O.</p><p>(ii) Reduce propanamide with LiAlH₄ (same carbon count): CH₃CH₂CONH₂ + 4[H] → CH₃CH₂CH₂NH₂ + H₂O.</p><p>(iii) Reduce with Sn/HCl or H₂/Ni: CH₃CH₂CH₂NO₂ + 6[H] → CH₃CH₂CH₂NH₂ + 2H₂O.</p>'],
          ['Gabriel phthalimide synthesis is preferred for preparing aliphatic primary amines. Give the reason.', '<p>In ammonolysis the 1° amine formed is itself a nucleophile, so it reacts further with R–X and gives a mixture of 1°, 2°, 3° amines and the quaternary salt that is hard to separate. In the Gabriel synthesis the nitrogen of the phthalimide anion can take only <b>one</b> alkyl group, so the product, after hydrolysis, is the pure 1° amine.</p>'],
          ['An amide A (C₃H₇NO) gives an amine B (C₂H₇N) with Br₂ and KOH. B gives the carbylamine test. Identify A and B.', '<p>The loss of one carbon shows a Hoffmann degradation. B is a 1° amine (carbylamine test) with two carbons: <b>ethylamine</b>, CH₃CH₂NH₂. A is <b>propanamide</b>, CH₃CH₂CONH₂.</p><p>CH₃CH₂CONH₂ + Br₂ + 4KOH → CH₃CH₂NH₂ + K₂CO₃ + 2KBr + 2H₂O.</p>']
        ],
        rules: [['Need one carbon more? Go through a nitrile. One carbon fewer? Hoffmann.', 'R–X → R–CN → R–CH₂NH₂ adds a carbon; RCONH₂ → RNH₂ removes one.'], ['Gabriel: aliphatic 1° only.', 'It never gives aniline, and never 2° or 3° amines.']],
        hooks: [['“Hoffmann takes one away”', 'Bromamide degradation: the amine has one carbon less than the amide; CO₂ (as carbonate) carries the lost carbon.'], ['Mendius: Na meets the nitrile', 'Sodium and ethanol reduce R–C≡N to R–CH₂–NH₂.']],
        mist: ['Writing the Hoffmann product with the same number of carbons as the amide. One carbon is lost as carbonate.', 'Trying the Hoffmann degradation on an N-substituted amide (CH₃CONHCH₃). Only RCONH₂ reacts, because the mechanism needs two N–H hydrogens.', 'Saying Gabriel synthesis can give aniline.', 'Reducing an isocyanide and writing a 1° amine. Isocyanides give 2° amines (R–NH–CH₃).'],
        board: 'Gabriel synthesis and Hoffmann degradation are among the most frequently set 2- and 3-mark “write a note” questions in this unit, and the Hoffmann mechanism can appear in a 5-mark answer. One-mark questions ask which amide will not undergo the bromamide reaction, or which method cannot give aniline.',
        ask: ['1 mark: which method cannot be used to prepare aniline?', '2 marks: write a note on the Mendius reaction', '3 marks: Gabriel phthalimide synthesis with equations', '5 marks: Hoffmann degradation with mechanism, and preparation of a given amine by three routes'],
        lab: 'nbal'
      },
      {
        id: 'basic', icon: '⚖️', name: 'Physical properties and basic strength of amines', sec: '13.2.4 and 13.2.5',
        idea: '<p><b>Physical properties.</b> The lower aliphatic amines (C1, C2) are colourless gases smelling of ammonia; the higher ones are volatile liquids with a fishy smell. Aniline and other aryl amines are colourless when pure but darken in air as they oxidise. 1° and 2° amines form <b>intermolecular hydrogen bonds</b> (N–H···N), so they boil higher than alkanes of similar mass; 3° amines have no N–H and boil lowest among isomers (butan-1-amine 351 K, diethylamine 329 K, N,N-dimethylethanamine about 310 K). Amines boil lower than alcohols of similar mass because N is less electronegative than O, so N–H···N bonds are weaker than O–H···O. Lower amines dissolve in water by hydrogen bonding with it; solubility falls as the hydrophobic alkyl part grows, and aniline is only slightly soluble.</p><p><b>Basic character.</b> The <b>lone pair on N</b> makes amines bases (and nucleophiles). They form salts with acids: C₂H₅NH₂ + HCl → C₂H₅NH₃⁺Cl⁻. In water: R–NH₂ + H₂O ⇌ R–NH₃⁺ + OH⁻, with $K_b = \\frac{[RNH_3^{+}][OH^{-}]}{[RNH_2]}$ and $pK_b = -\\log K_b$. A larger Kb, or a smaller pKb, means a stronger base. NH₃ has pKb 4.74; aniline 9.38.</p><p><b>Effect of structure.</b> Alkyl groups push electrons onto N (<b>+I effect</b>) and stabilise the ammonium ion, so aliphatic amines are stronger bases than ammonia. In the <b>gas phase</b>, where only this effect acts, the order is <b>3° > 2° > 1° > NH₃</b>. In <b>water</b> two more factors act: the ammonium ion is stabilised by <b>hydrogen bonding with water (solvation)</b>, which is greatest for RNH₃⁺ (three N–H) and least for R₃NH⁺ (one N–H), and bulky groups <b>sterically hinder</b> both solvation and the approach of H⁺. The balance makes the <b>2° amine the strongest</b>: (CH₃)₂NH > CH₃NH₂ > (CH₃)₃N > NH₃, and (C₂H₅)₂NH > (C₂H₅)₃N > C₂H₅NH₂ > NH₃.</p><p><b>Aniline.</b> The lone pair on N is <b>delocalised into the benzene ring</b> (five resonance structures, three of which carry N⁺), so it is less available for H⁺. The anilinium ion, C₆H₅NH₃⁺, has no such resonance, so protonation costs aniline its extra stability. Aniline is therefore a much <b>weaker base than ammonia</b>. Electron-releasing groups on the ring (–CH₃, –OCH₃, –NH₂) raise the basicity; electron-withdrawing groups (–NO₂, halogens, –COOH) lower it. The overall order: <b>alkylamines > aralkylamines > ammonia > N-aralkylamines > arylamines</b>.</p><p><b>Amides</b> are far weaker bases than amines, because the N lone pair is delocalised onto the C=O oxygen.</p>',
        fig: FIG_ANIL, cap: 'Five resonance structures of aniline. In III, IV and V the nitrogen lone pair has moved into the ring, leaving N positive and the ortho or para carbon negative. This delocalisation is lost on protonation.',
        f: [
          ['Basic strength', '$K_b = \\frac{[RNH_3^{+}][OH^{-}]}{[RNH_2]}$, $pK_b = -\\log K_b$; smaller pKb, stronger base'],
          ['Conjugate pair (298 K)', '$pK_a + pK_b = 14$ for RNH₃⁺ and RNH₂'],
          ['Gas phase order', '(CH₃)₃N > (CH₃)₂NH > CH₃NH₂ > NH₃ (+I effect only)'],
          ['Aqueous, methyl', '(CH₃)₂NH > CH₃NH₂ > (CH₃)₃N > NH₃'],
          ['Aqueous, ethyl', '(C₂H₅)₂NH > (C₂H₅)₃N > C₂H₅NH₂ > NH₃'],
          ['pKb values', 'NH₃ 4.74; CH₃NH₂ 3.38; (CH₃)₂NH 3.27; (CH₃)₃N 4.22; C₂H₅NH₂ 3.29; (C₂H₅)₂NH 3.00; (C₂H₅)₃N 3.25; C₆H₅CH₂NH₂ 4.70; C₆H₅NH₂ 9.38'],
          ['Substituted anilines (pKb)', 'p-CH₃ 8.92 and p-OCH₃ 8.66 (stronger than aniline); p-Cl 10.0 and p-NO₂ 13.0 (weaker)'],
          ['Boiling points', '1° > 2° > 3° for isomers; amine < alcohol of similar mass']
        ],
        ex: [
          ['Aniline has a higher pKb than methylamine. Explain.', '<p>A higher pKb means a weaker base. In methylamine the CH₃ group pushes electrons onto N (+I), so the lone pair is readily given to H⁺ (pKb 3.38). In aniline the lone pair is delocalised into the benzene ring by resonance, so it is less available; also aniline is stabilised by resonance that the anilinium ion lacks. So aniline is a much weaker base (pKb 9.38) and has the higher pKb.</p>'],
          ['Arrange: (i) in increasing order of basic strength in water: C₂H₅NH₂, (C₂H₅)₂NH, (C₂H₅)₃N, NH₃; (ii) in the gas phase, the same four; (iii) increasing basic strength: aniline, p-nitroaniline, p-toluidine.', '<p>(i) NH₃ < C₂H₅NH₂ < (C₂H₅)₃N < (C₂H₅)₂NH (+I, solvation and steric effects together).</p><p>(ii) NH₃ < C₂H₅NH₂ < (C₂H₅)₂NH < (C₂H₅)₃N (+I effect alone).</p><p>(iii) p-nitroaniline < aniline < p-toluidine: –NO₂ withdraws electrons from N, –CH₃ releases them.</p>'],
          ['Ethylamine is soluble in water whereas aniline is not. Why? And why are amines more basic than amides?', '<p>Ethylamine forms hydrogen bonds with water through its N–H and lone pair, and its small ethyl group is only weakly hydrophobic. Aniline can also hydrogen-bond, but its large hydrophobic C₆H₅ group outweighs this, so it is only slightly soluble.</p><p>In an amide, RCONH₂, the N lone pair is delocalised onto the carbonyl oxygen (O=C–NH₂ ↔ ⁻O–C=NH₂⁺), so it is hardly available for H⁺. In an amine the lone pair is localised on N.</p>'],
          ['The pKb of methylamine is 3.38. Find its Kb and the pH of a 0.1 M solution (use the usual approximation).', '<p>$K_b = 10^{-3.38} = 4.17\\times10^{-4}$.</p><p>$[OH^-] = \\sqrt{K_b C} = \\sqrt{4.17\\times10^{-4}\\times0.1} = 6.46\\times10^{-3}$ M.</p><p>pOH = −log(6.46 × 10⁻³) = 2.19; pH = 14 − 2.19 = <b>11.81</b>.</p>']
        ],
        rules: [['Gas phase follows +I; water follows +I, solvation and crowding.', 'So 3° is strongest in the gas but drops below 2° (and for methyl, below 1°) in water.'], ['A ring on N lowers basicity; a CH₂ between ring and N almost removes the effect.', 'Aniline pKb 9.38, benzylamine 4.70, ammonia 4.74.']],
        hooks: [['“Two is the winner in water”', 'For both methyl and ethyl amines, the 2° amine is the strongest base in water.'], ['Pull lowers, push raises', 'Electron-withdrawing –NO₂ pulls the lone pair (weaker base); electron-releasing –CH₃ pushes (stronger).']],
        mist: ['Giving 3° > 2° > 1° as the order in water. That is the gas-phase order.', 'Saying aniline is more basic than ammonia because of its larger size. The resonance makes it weaker.', 'Mixing pKb and Kb: a stronger base has the larger Kb but the smaller pKb.', 'Forgetting that the methyl and ethyl orders in water differ at the 3° and 1° positions.'],
        board: 'Very common. One mark: the most basic of a set, the order in water. Two or three marks: why aniline is less basic than ammonia (with resonance structures), why 2° amines are most basic in water, arrange compounds by pKb or boiling point. A 5-mark either-or may ask for the basic strength of amines with all three factors.',
        ask: ['1 mark: the strongest base in water among methylamines', '2 marks: why is aniline a weaker base than ammonia?', '3 marks: arrange in order of basic strength and justify', '3 marks: compare the boiling points of 1°, 2° and 3° isomeric amines'],
        lab: 'basorder'
      },
      {
        id: 'amrx', icon: '🔍', name: 'Reactions of amines and the tests that tell 1°, 2° and 3° apart', sec: '13.2.6 (reactions 1 to 6)',
        idea: '<p>The lone pair on N makes amines <b>nucleophiles</b>. Each reaction below either uses that lone pair or replaces an H on nitrogen, which is why <b>the number of H atoms on N</b> (two, one or none) decides how 1°, 2° and 3° amines behave.</p><ol><li><b>Alkylation</b>: amines react with alkyl halides to give, step by step, 2° and 3° amines and finally a <b>quaternary ammonium salt</b>, R₄N⁺X⁻.</li><li><b>Acylation</b>: 1° and 2° amines (aliphatic or aromatic) react with acetyl chloride or acetic anhydride, in the presence of pyridine (which removes the HCl), to give <b>N-substituted amides</b>. 3° amines have no H on N and are not acylated. Acylation is a nucleophilic substitution at the C=O carbon.</li><li><b>Benzoylation (Schotten–Baumann reaction)</b>: aniline shaken with <b>benzoyl chloride</b> in aqueous <b>NaOH</b> gives <b>N-phenylbenzamide</b> (benzanilide).</li><li><b>Nitrous acid</b> (made in situ from NaNO₂ + HCl) gives a different result for each class: 1° aliphatic, an unstable diazonium salt that loses <b>N₂</b> and gives an <b>alcohol</b>; 1° aromatic at 273–278 K, a stable <b>diazonium salt</b> (diazotisation); 2° alkyl or aryl, an <b>N-nitrosamine</b>, a <b>yellow oily</b> liquid insoluble in water (<b>Liebermann’s nitroso test</b>: warmed with phenol and a few drops of conc. H₂SO₄ it gives a deep green-blue colour, red on dilution, blue-green again with alkali); 3° aliphatic, a soluble <b>trialkylammonium nitrite</b>; 3° aromatic, at 273 K, a <b>p-nitroso</b> compound (C-nitrosation of the activated ring).</li><li><b>Carbylamine reaction</b>: a 1° amine, aliphatic or aromatic, warmed with <b>chloroform and alcoholic KOH</b> gives an <b>isocyanide</b> (carbylamine) with a very unpleasant smell. 2° and 3° amines do not react: this is the <b>test for 1° amines</b>.</li><li><b>Mustard oil reaction</b>: a 1° aliphatic amine with CS₂ gives an N-alkyldithiocarbamic acid, which with HgCl₂ gives an <b>alkyl isothiocyanate</b> (smell of mustard oil). Aniline heated with CS₂ gives N,N′-diphenylthiourea, which boiled with conc. HCl gives phenyl isothiocyanate. Also a test for 1° amines.</li></ol><p><b>Hinsberg test.</b> Not in the textbook’s list, but widely used: benzenesulphonyl chloride, C₆H₅SO₂Cl, with the amine and aqueous KOH. A 1° amine gives a sulphonamide with one acidic N–H that <b>dissolves in KOH</b>; a 2° amine gives a sulphonamide with no N–H, <b>insoluble in KOH</b>; a 3° amine does not react. For the board, the nitrous acid and carbylamine tests are the expected answers.</p><p>Primary amines also condense with aldehydes to give <b>Schiff’s bases</b> (imines, R–N=CH–R′).</p>',
        fig: FIG_HINS, cap: 'Hinsberg test: the number of H atoms on N decides whether a sulphonamide forms and whether it is acidic enough to dissolve in KOH.',
        f: [
          ['Alkylation', 'RNH₂ → R₂NH → R₃N → R₄N⁺X⁻ with excess R–X'],
          ['Acylation', '1° and 2° amines + CH₃COCl or (CH₃CO)₂O, pyridine → N-substituted amide; 3° no reaction'],
          ['Schotten–Baumann', 'C₆H₅NH₂ + C₆H₅COCl, aqueous NaOH → C₆H₅NHCOC₆H₅ (N-phenylbenzamide)'],
          ['HNO₂ + 1° aliphatic', 'N₂ gas + alcohol'],
          ['HNO₂ + 1° aromatic', 'diazonium salt at 273–278 K'],
          ['HNO₂ + 2°', 'N-nitrosamine, yellow oil (Liebermann’s nitroso test)'],
          ['HNO₂ + 3°', 'aliphatic: soluble R₃NH⁺NO₂⁻; aromatic: p-nitroso compound'],
          ['Carbylamine test', 'RNH₂ + CHCl₃ + 3KOH (alc.) → RNC + 3KCl + 3H₂O; only 1° amines'],
          ['Mustard oil test', 'RNH₂ + CS₂, then HgCl₂ → R–N=C=S; only 1° amines'],
          ['Hinsberg reagent', 'C₆H₅SO₂Cl: 1° product dissolves in KOH, 2° product does not, 3° no reaction']
        ],
        rx: [
          ['C₂H₅NH₂ + C₂H₅Br → (C₂H₅)₂NH + HBr', 'alkylation; the HBr is taken up by the amine; further steps give (C₂H₅)₃N'],
          ['(C₂H₅)₃N + C₂H₅Br → (C₂H₅)₄N⁺Br⁻', 'tetraethylammonium bromide, a quaternary ammonium salt'],
          ['C₂H₅NH₂ + CH₃COCl → C₂H₅NHCOCH₃ + HCl', 'acylation in pyridine: N-ethylacetamide'],
          ['C₆H₅NH₂ + (CH₃CO)₂O → C₆H₅NHCOCH₃ + CH₃COOH', 'acetic anhydride: acetanilide (N-phenylacetamide)'],
          ['C₆H₅NH₂ + C₆H₅COCl → C₆H₅NHCOC₆H₅ + HCl', 'Schotten–Baumann reaction: aqueous NaOH (takes up the HCl); N-phenylbenzamide'],
          ['NaNO₂ + HCl → HNO₂ + NaCl', 'nitrous acid is unstable, so it is made in the reaction mixture'],
          ['C₂H₅NH₂ + HNO₂ → C₂H₅OH + N₂ + H₂O', '1° aliphatic amine: brisk evolution of N₂ (through unstable C₂H₅N₂⁺)'],
          ['C₆H₅NH₂ + NaNO₂ + 2HCl → C₆H₅N₂⁺Cl⁻ + NaCl + 2H₂O', '1° aromatic amine: diazotisation, 273–278 K'],
          ['(C₂H₅)₂NH + HNO₂ → (C₂H₅)₂N–N=O + H₂O', '2° amine: N-nitrosodiethylamine, a yellow oil'],
          ['(CH₃)₃N + HNO₂ → [(CH₃)₃NH]⁺NO₂⁻', '3° aliphatic amine: trimethylammonium nitrite, soluble in water'],
          ['C₆H₅N(CH₃)₂ + HNO₂ → p-ON–C₆H₄–N(CH₃)₂ + H₂O', '3° aromatic amine at 273 K: p-nitroso-N,N-dimethylaniline (green)'],
          ['C₂H₅NH₂ + CHCl₃ + 3KOH → C₂H₅NC + 3KCl + 3H₂O', 'carbylamine reaction (alcoholic KOH, warm): ethyl isocyanide'],
          ['C₆H₅NH₂ + CHCl₃ + 3KOH → C₆H₅NC + 3KCl + 3H₂O', 'carbylamine reaction: phenyl isocyanide'],
          ['C₂H₅NH₂ + CS₂ → C₂H₅NH–CS–SH', 'mustard oil reaction, step 1: N-ethyldithiocarbamic acid'],
          ['C₂H₅NH–CS–SH + HgCl₂ → C₂H₅N=C=S + HgS + 2HCl', 'step 2: ethyl isothiocyanate (mustard-oil smell)'],
          ['2C₆H₅NH₂ + CS₂ → (C₆H₅NH)₂C=S + H₂S', 'aniline heated with CS₂: N,N′-diphenylthiourea'],
          ['(C₆H₅NH)₂C=S + HCl → C₆H₅N=C=S + C₆H₅NH₃⁺Cl⁻', 'boiled with conc. HCl: phenyl isothiocyanate (phenyl mustard oil)'],
          ['C₂H₅NH₂ + C₆H₅SO₂Cl → C₆H₅SO₂NHC₂H₅ + HCl', 'Hinsberg reagent: N-ethylbenzenesulphonamide, dissolves in KOH'],
          ['(C₂H₅)₂NH + C₆H₅SO₂Cl → C₆H₅SO₂N(C₂H₅)₂ + HCl', 'N,N-diethylbenzenesulphonamide, insoluble in KOH'],
          ['C₆H₅NH₂ + C₆H₅CHO → C₆H₅CH=NC₆H₅ + H₂O', 'condensation with an aldehyde: a Schiff’s base (benzylideneaniline)']
        ],
        der: [
          {
            kind: 'Mechanism', h: 'Mechanism of the carbylamine reaction (through dichlorocarbene)',
            steps: [
              'The base removes the acidic H of chloroform: CHCl₃ + OH⁻ ⇌ CCl₃⁻ + H₂O. The three Cl atoms make this H acidic.',
              'The trichloromethyl anion loses a chloride ion: CCl₃⁻ → :CCl₂ + Cl⁻. Dichlorocarbene has only six electrons round carbon, so it is an electrophile.',
              'The lone pair of the 1° amine nitrogen attacks the carbene carbon (curly arrow from N to C), and a proton shift gives R–NH–CHCl₂.',
              'The base removes HCl twice (the H atoms on N leave with the Cl atoms): R–NH–CHCl₂ → R–N=CHCl → R–N⁺≡C⁻, the isocyanide.',
              'Two N–H hydrogens are needed for the two eliminations, so only 1° amines give the reaction. Overall: RNH₂ + CHCl₃ + 3KOH → RNC + 3KCl + 3H₂O.'
            ],
            res: 'A 1° amine gives an isocyanide with an offensive smell; 2° and 3° amines do not.'
          }
        ],
        ex: [
          ['How will you distinguish 1°, 2° and 3° aliphatic amines?', '<p><b>Nitrous acid</b> (NaNO₂ + dil. HCl, cold):</p><ul><li>1°: N₂ gas is given off briskly and an alcohol forms: C₂H₅NH₂ + HNO₂ → C₂H₅OH + N₂ + H₂O.</li><li>2°: a yellow oily N-nitrosamine separates: (C₂H₅)₂NH + HNO₂ → (C₂H₅)₂N–N=O + H₂O; it gives Liebermann’s nitroso test.</li><li>3°: no gas and no oil; a clear solution of the nitrite salt: (CH₃)₃N + HNO₂ → [(CH₃)₃NH]⁺NO₂⁻.</li></ul><p><b>Carbylamine test</b> confirms the 1° amine (offensive smell of isocyanide). The <b>Hinsberg test</b> can also be used: 1° product dissolves in KOH, 2° product is insoluble, 3° does not react.</p>'],
          ['How would you convert diethylamine into (i) N,N-diethylacetamide, (ii) N-nitrosodiethylamine?', '<p>(i) Acetylation with acetyl chloride in pyridine: (C₂H₅)₂NH + CH₃COCl → CH₃CON(C₂H₅)₂ + HCl.</p><p>(ii) Nitrous acid (NaNO₂ + HCl, cold): (C₂H₅)₂NH + HNO₂ → (C₂H₅)₂N–N=O + H₂O.</p>'],
          ['A compound C₅H₁₃N, one of pentan-1-amine, pentan-2-amine, N,N-dimethylpropan-2-amine and N,N-diethylmethanamine (diethylmethylamine), reacts with nitrous acid to give an optically active alcohol. Which is it?', '<p>Only a 1° amine gives an alcohol (with N₂); the two 3° amines give salts. Pentan-1-amine gives pentan-1-ol, which has no chiral carbon. <b>Pentan-2-amine</b> gives pentan-2-ol, CH₃CH(OH)CH₂CH₂CH₃, whose C-2 carries four different groups, so it is optically active.</p>'],
          ['Triethylamine does not undergo acetylation, but diethylamine does. Why?', '<p>Acetylation replaces an H on nitrogen by CH₃CO–. Diethylamine has one N–H; triethylamine has none, so after its lone pair attacks the acyl chloride there is no H on N to lose, and no stable amide forms.</p>']
        ],
        rules: [['Two H on N: carbylamine, mustard oil, sulphonamide soluble in KOH.', 'These need the two N–H hydrogens, so they are tests for 1° amines.'], ['No H on N: no acylation, no Hinsberg, no nitrosamine.', '3° amines only form salts with acids (and quaternary salts with R–X).']],
        hooks: [['“Gas, Oil, Salt”', 'Nitrous acid with 1°, 2°, 3° aliphatic amines: N₂ gas, yellow oil, soluble salt.'], ['Carbylamine is the stink test', 'Foul isocyanide smell means a 1° amine.']],
        mist: ['Saying 2° amines give the carbylamine test. Only 1° amines do.', 'Writing that a 1° aliphatic amine gives a stable diazonium salt. It loses N₂ at once and gives an alcohol (and some alkene).', 'Forgetting that a 3° aromatic amine reacts with nitrous acid at the ring (p-nitroso), unlike a 3° aliphatic amine.', 'Using alcoholic KOH without chloroform, or aqueous KOH, in the carbylamine reaction. Write CHCl₃ and alcoholic KOH.'],
        board: 'High-yield. One mark: which amine is not acetylated, the product of Schotten–Baumann, which amine gives the carbylamine test. Two marks: write notes on carbylamine, mustard oil, Schotten–Baumann. Three and five marks: distinguish 1°, 2°, 3° amines; the action of nitrous acid on all classes.',
        ask: ['1 mark: the reaction of aniline with benzoyl chloride in NaOH is called ...', '2 marks: carbylamine reaction with equation', '3 marks: how do 1°, 2° and 3° amines react with nitrous acid?', '5 marks: distinguish 1°, 2° and 3° amines with three tests'],
        lab: 'testsort'
      },
      {
        id: 'aniline', icon: '💠', name: 'Electrophilic substitution in aniline', sec: '13.2.6 (7. Electrophilic substitution reactions)',
        idea: '<p>The –NH₂ group is a <b>strongly activating, ortho- and para-directing</b> group: its lone pair is fed into the ring (structures III to V of aniline), raising the electron density at the ortho and para carbons. Aniline therefore reacts with electrophiles very easily, often too easily.</p><ul><li><b>Bromination</b>: aniline and bromine water give at once a <b>white precipitate of 2,4,6-tribromoaniline</b>; all three activated positions are substituted. To get a <b>monobromo</b> product the –NH₂ is first <b>acetylated</b>. In acetanilide, C₆H₅NHCOCH₃, the N lone pair is also delocalised onto the C=O oxygen, so it is fed less into the ring: the group is still o,p-directing but only moderately activating, and its bulk favours para. Bromination then gives <b>p-bromoacetanilide</b>, and hydrolysis gives <b>p-bromoaniline</b>.</li><li><b>Nitration</b>: direct nitration is a poor reaction. Nitric acid oxidises much of the aniline to <b>tarry products</b>, and in the strong acid much of the aniline is protonated to the <b>anilinium ion</b>, C₆H₅NH₃⁺, whose –NH₃⁺ group deactivates and directs <b>meta</b>. So a large amount of <b>m-nitroaniline</b> forms along with the o- and p-isomers (roughly 47% meta, 51% para, 2% ortho). For <b>p-nitroaniline</b>, protect –NH₂ by acetylation, nitrate, then hydrolyse.</li><li><b>Sulphonation</b>: aniline with conc. H₂SO₄ forms <b>anilinium hydrogen sulphate</b>; heating this at 453–473 K gives <b>sulphanilic acid</b> (p-aminobenzenesulphonic acid) as the main product. It exists as a dipolar ion (zwitterion), H₃N⁺–C₆H₄–SO₃⁻.</li><li><b>Friedel–Crafts reactions</b>: aniline does <b>not</b> undergo them. The basic N gives its lone pair to the Lewis acid AlCl₃, forming an adduct with a positive N that strongly deactivates the ring.</li></ul>',
        f: [
          ['–NH₂ in aniline', 'strongly activating, ortho/para directing'],
          ['Bromine water', 'C₆H₅NH₂ + 3Br₂ → 2,4,6-tribromoaniline (white precipitate) + 3HBr'],
          ['Protection', 'acetylation turns –NH₂ into –NHCOCH₃: moderately activating, o/p (mainly p)'],
          ['Direct nitration', 'o-, m- and p-nitroaniline plus tarry oxidation products; m from anilinium ion'],
          ['Anilinium ion', 'C₆H₅NH₃⁺: –NH₃⁺ deactivates and directs meta'],
          ['Sulphonation', 'anilinium hydrogen sulphate, 453–473 K → sulphanilic acid (zwitterion)'],
          ['Friedel–Crafts', 'fails: C₆H₅NH₂ + AlCl₃ → adduct with N⁺, ring deactivated']
        ],
        rx: [
          ['C₆H₅NH₂ + 3Br₂ → 2,4,6-Br₃C₆H₂NH₂ + 3HBr', 'bromine water, room temperature: white precipitate of 2,4,6-tribromoaniline'],
          ['C₆H₅NHCOCH₃ + Br₂ → p-Br–C₆H₄–NHCOCH₃ + HBr', 'acetanilide in ethanoic acid: mainly p-bromoacetanilide'],
          ['p-Br–C₆H₄–NHCOCH₃ + H₂O → p-Br–C₆H₄–NH₂ + CH₃COOH', 'hydrolysis (acid or alkali, heat): p-bromoaniline'],
          ['C₆H₅NHCOCH₃ + HNO₃ → p-O₂N–C₆H₄–NHCOCH₃ + H₂O', 'conc. HNO₃ + conc. H₂SO₄, kept cold: p-nitroacetanilide'],
          ['p-O₂N–C₆H₄–NHCOCH₃ + H₂O → p-O₂N–C₆H₄–NH₂ + CH₃COOH', 'acid hydrolysis, then neutralise: p-nitroaniline'],
          ['C₆H₅NH₂ + H₂SO₄ → C₆H₅NH₃⁺HSO₄⁻', 'conc. H₂SO₄: anilinium hydrogen sulphate'],
          ['C₆H₅NH₃⁺HSO₄⁻ → p-H₂N–C₆H₄–SO₃H + H₂O', 'heated at 453–473 K: sulphanilic acid'],
          ['C₆H₅NH₂ + AlCl₃ → C₆H₅NH₂⁺–AlCl₃⁻', 'Lewis acid–base adduct: the reason aniline does not undergo Friedel–Crafts reactions']
        ],
        der: [
          {
            kind: 'Preparation', h: 'Preparation of p-nitroaniline from aniline by protecting the –NH₂ group',
            steps: [
              '<b>Protect.</b> Acetylate aniline with acetic anhydride (or acetyl chloride in pyridine): C₆H₅NH₂ + (CH₃CO)₂O → C₆H₅NHCOCH₃ + CH₃COOH. The –NHCOCH₃ group is not protonated by acid and is less easily oxidised.',
              '<b>Nitrate.</b> Treat acetanilide with the nitrating mixture, kept cold: C₆H₅NHCOCH₃ + HNO₃ → p-O₂N–C₆H₄–NHCOCH₃ + H₂O. The bulky group directs mainly para; little ortho forms.',
              '<b>Deprotect.</b> Hydrolyse p-nitroacetanilide by heating with dilute acid: p-O₂N–C₆H₄–NHCOCH₃ + H₂O → p-O₂N–C₆H₄–NH₂ + CH₃COOH (as its salt in acid).',
              '<b>Isolate.</b> Neutralise with NaOH; yellow p-nitroaniline separates.'
            ],
            res: 'Protection by acetylation stops oxidation and meta substitution, giving p-nitroaniline as the main product.'
          }
        ],
        ex: [
          ['Nitration of aniline gives a considerable amount of m-nitroaniline, though –NH₂ is o,p-directing. Explain.', '<p>Nitration is done in a strongly acidic mixture. Aniline is a base, so much of it is protonated to the anilinium ion, C₆H₅NH₃⁺. The –NH₃⁺ group has no lone pair and is electron-withdrawing, so it deactivates the ring and directs meta. The anilinium ion therefore gives m-nitroaniline, while the free aniline left gives o- and p-nitroaniline.</p>'],
          ['Aniline does not undergo the Friedel–Crafts reaction. Why?', '<p>The catalyst AlCl₃ is a Lewis acid and aniline is a Lewis base. The nitrogen lone pair forms a bond to AlCl₃ (C₆H₅NH₂⁺–AlCl₃⁻). The nitrogen now carries a positive charge, which strongly withdraws electrons from the ring and deactivates it, and the catalyst is used up.</p>'],
          ['How will you prepare (i) 2,4,6-tribromoaniline and (ii) p-bromoaniline from aniline?', '<p>(i) Add bromine water to aniline at room temperature: C₆H₅NH₂ + 3Br₂ → 2,4,6-Br₃C₆H₂NH₂ + 3HBr (white precipitate).</p><p>(ii) Acetylate to acetanilide, brominate (Br₂ in ethanoic acid) to p-bromoacetanilide, then hydrolyse to p-bromoaniline.</p>']
        ],
        rules: [['Free –NH₂: too reactive. –NHCOCH₃: just right.', 'Protect by acetylation whenever you want only one substituent or need to avoid oxidation.'], ['In strong acid, aniline is the anilinium ion.', 'And –NH₃⁺ directs meta: the source of m-nitroaniline.']],
        hooks: [['“Tri with water”', 'Bromine water gives tribromoaniline; for mono, acetylate first.'], ['Protect, react, deprotect', 'The three-step pattern for p-bromo- and p-nitroaniline.']],
        mist: ['Writing p-bromoaniline as the product of aniline and bromine water. The product is 2,4,6-tribromoaniline.', 'Saying m-nitroaniline forms because –NH₂ directs meta. It is the anilinium ion that directs meta.', 'Writing aniline + AlCl₃ + CH₃Cl → p-toluidine. The Friedel–Crafts reaction fails.'],
        board: 'One mark: the product of aniline with bromine water, why aniline does not give Friedel–Crafts reactions. Two and three marks: the reasons for m-nitroaniline in nitration, the use of acetylation, sulphanilic acid.',
        ask: ['1 mark: the white precipitate with bromine water', '2 marks: why is aniline acetylated before nitration?', '3 marks: explain nitration of aniline and how p-nitroaniline is obtained'],
        lab: 'convorder'
      },
      {
        id: 'diazo', icon: '🧊', name: 'Diazonium salts: preparation, structure and properties', sec: '13.3, 13.3.1 to 13.3.4',
        idea: '<p><b>Diazonium salts</b> have the general formula <b>Ar–N₂⁺X⁻</b> (X = Cl, Br, HSO₄, BF₄ and so on). They are named by adding <b>diazonium</b> to the name of the parent hydrocarbon and then the anion: C₆H₅N₂⁺Cl⁻ is <b>benzenediazonium chloride</b>, C₆H₅N₂⁺BF₄⁻ benzenediazonium tetrafluoroborate.</p><p><b>Preparation (diazotisation).</b> A 1° aromatic amine is dissolved in excess dilute HCl and cooled to <b>273–278 K</b> in ice; an ice-cold solution of NaNO₂ is added slowly. Nitrous acid forms in the mixture and converts the amine into the diazonium salt. The salt is not isolated: the cold solution is used at once.</p><ul><li><b>Low temperature</b>: above about 278 K the diazonium salt reacts with water, giving phenol and N₂.</li><li><b>Excess acid</b>: keeps the medium acidic so that HNO₂ forms and the diazonium ion does not couple with unreacted aniline.</li><li><b>End point</b>: a slight excess of HNO₂ turns starch-iodide paper blue.</li></ul><p><b>Why aryl diazonium salts are stable.</b> The positive charge of –N₂⁺ is spread by <b>resonance</b> into the benzene ring (ortho and para positions). An alkyl diazonium ion has no ring to share the charge with, so it breaks down at once, giving N₂ and a carbocation (hence an alcohol): the reason 1° aliphatic amines give N₂ with nitrous acid.</p><p><b>Physical properties.</b> Benzenediazonium chloride is a <b>colourless crystalline solid</b>, readily soluble in water. It is stable in cold water but reacts with warm water. Its solution is <b>neutral to litmus</b> and <b>conducts electricity</b> (it is ionic). The dry chloride is explosive, which is another reason it is kept in solution. Benzenediazonium <b>tetrafluoroborate</b> is stable at room temperature and can be isolated.</p>',
        fig: FIG_DIAZ, cap: 'Three resonance structures of the benzenediazonium ion. Structures B and C (and one with + at the other ortho carbon) carry the positive charge on the ring, which stabilises the ion.',
        f: [
          ['General formula', 'Ar–N₂⁺X⁻; C₆H₅N₂⁺Cl⁻ is benzenediazonium chloride'],
          ['Diazotisation', 'C₆H₅NH₂ + NaNO₂ + 2HCl → C₆H₅N₂⁺Cl⁻ + NaCl + 2H₂O at 273–278 K'],
          ['Why cold', 'above about 278 K it decomposes to phenol and N₂'],
          ['Stability', 'aryl > alkyl: + charge delocalised over the ring by resonance'],
          ['Properties', 'colourless crystalline solid, water-soluble, neutral to litmus, conducts in solution'],
          ['Stable salt', 'C₆H₅N₂⁺BF₄⁻ is stable at room temperature'],
          ['Test for excess HNO₂', 'starch-iodide paper turns blue']
        ],
        rx: [
          ['NaNO₂ + HCl → HNO₂ + NaCl', 'nitrous acid made in situ, ice cold'],
          ['C₆H₅NH₂ + NaNO₂ + 2HCl → C₆H₅N₂⁺Cl⁻ + NaCl + 2H₂O', 'diazotisation, 273–278 K'],
          ['C₆H₅N₂⁺Cl⁻ + HBF₄ → C₆H₅N₂⁺BF₄⁻ + HCl', 'fluoroboric acid: the tetrafluoroborate precipitates and is stable at room temperature'],
          ['2HNO₂ + 2KI + 2HCl → I₂ + 2NO + 2KCl + 2H₂O', 'excess nitrous acid liberates iodine: starch-iodide paper turns blue']
        ],
        der: [
          {
            kind: 'Mechanism', h: 'Mechanism of diazotisation',
            steps: [
              'Nitrous acid is formed: NaNO₂ + HCl → HNO₂ + NaCl. In the acid it is protonated and loses water, giving the <b>nitrosonium ion</b>: HNO₂ + H⁺ ⇌ H₂O⁺–N=O → NO⁺ + H₂O.',
              'The lone pair of the amine nitrogen attacks NO⁺ (curly arrow from N to the N of NO⁺): C₆H₅NH₂ + NO⁺ → C₆H₅NH₂⁺–N=O.',
              'Loss of H⁺ gives the N-nitrosamine, C₆H₅NH–N=O, which tautomerises (H moves from N to O) to the diazohydroxide, C₆H₅N=N–OH.',
              'The –OH is protonated (C₆H₅N=N–OH₂⁺) and leaves as water; the lone pair on the N next to the ring forms the third N–N bond, giving C₆H₅–N⁺≡N.'
            ],
            res: 'C₆H₅NH₂ + HNO₂ + H⁺ → C₆H₅N₂⁺ + 2H₂O: the electrophile is NO⁺, and the amine N ends up joined to it by a triple bond.'
          },
          {
            kind: 'Preparation', h: 'Laboratory preparation of a solution of benzenediazonium chloride',
            steps: [
              'Dissolve aniline in about two and a half times its molar amount of dilute HCl (anilinium chloride forms) and cool the beaker in an ice bath to 273–278 K.',
              'Add an ice-cold solution of NaNO₂ slowly, drop by drop, with stirring, keeping the temperature below 278 K.',
              'Test with starch-iodide paper; add NaNO₂ until the paper just turns blue, which shows a slight excess of nitrous acid and that all the aniline has reacted.',
              'Keep the solution cold and use it immediately for the next reaction (replacement or coupling).'
            ],
            res: 'A cold, clear solution of C₆H₅N₂⁺Cl⁻, ready for use.'
          }
        ],
        ex: [
          ['Aromatic diazonium salts are more stable than aliphatic diazonium salts. Why?', '<p>In C₆H₅N₂⁺ the positive charge is delocalised over the benzene ring by resonance (structures with + at the ortho and para carbons), which lowers its energy. An alkyl diazonium ion has no such delocalisation; since N₂ is a very stable leaving group, it breaks down at once into N₂ and a carbocation, so it cannot be kept even in the cold.</p>'],
          ['Why is diazotisation carried out at 273–278 K and why is the salt used at once?', '<p>Above about 278 K the diazonium salt reacts with water: C₆H₅N₂⁺Cl⁻ + H₂O → C₆H₅OH + N₂ + HCl. Even in the cold it decomposes slowly, and the dry solid is explosive, so it is never stored; its cold solution is used immediately.</p>'],
          ['Which of these gives a stable diazonium salt with NaNO₂ and HCl at 273 K: ethylamine, aniline, benzylamine, N-methylaniline?', '<p><b>Aniline</b> only. Ethylamine and benzylamine have N on an sp³ carbon, so their diazonium ions decompose to N₂ and alcohols (benzylamine gives benzyl alcohol). N-Methylaniline is a 2° amine and gives an N-nitrosamine.</p>']
        ],
        rules: [['Only a 1° amine with N on the ring gives a stable diazonium salt.', 'Benzylamine looks aromatic but behaves like an aliphatic amine here.'], ['Ice bath, excess acid, slow NaNO₂, use at once.', 'The four conditions of diazotisation.']],
        hooks: [['“273 to 278: keep it cool, don’t wait”', 'Diazonium salts are made cold and used at once.'], ['NO⁺ is the attacker', 'The nitrosonium ion from HNO₂ is the electrophile in diazotisation.']],
        mist: ['Writing the diazonium salt as C₆H₅N=NCl (covalent). It is ionic: C₆H₅N₂⁺Cl⁻.', 'Saying 1° aliphatic amines give stable diazonium salts in the cold.', 'Giving “room temperature” for diazotisation. It is 273–278 K.'],
        board: 'One mark: the temperature of diazotisation, the formula or name of the salt, why benzylamine gives no stable salt. Two marks: write a note on diazotisation; why aryl diazonium salts are stable. Three marks: preparation with conditions and resonance.',
        ask: ['1 mark: temperature for diazotisation', '2 marks: what is diazotisation? Give the equation', '3 marks: why are aromatic diazonium salts more stable than aliphatic ones?']
      },
      {
        id: 'diazrx', icon: '🎨', name: 'Reactions of diazonium salts: replacement reactions and coupling to azo dyes', sec: '13.3.5',
        idea: '<p>Benzenediazonium chloride is a key intermediate because <b>N₂ is an excellent leaving group</b>. Its reactions fall into two groups.</p><p><b>A. Replacement reactions, with loss of N₂</b> (–N₂⁺ is replaced by another group):</p><ol><li><b>By H</b>: mild reducing agents, hypophosphorous acid (H₃PO₂) or ethanol, give <b>benzene</b> (a free-radical chain helped by Cu⁺). This is used to remove an –NH₂ group after it has done its directing job.</li><li><b>By Cl, Br, CN</b>: the <b>Sandmeyer reaction</b> uses the freshly prepared diazonium solution with <b>CuCl</b> (in HCl), <b>CuBr</b> (in HBr) or <b>CuCN</b> (in KCN) to give chlorobenzene, bromobenzene or <b>benzonitrile</b>. The <b>Gattermann reaction</b> uses <b>copper powder</b> with HCl or HBr instead; its yields are lower than Sandmeyer’s.</li><li><b>By I</b>: warming with aqueous <b>KI</b> gives <b>iodobenzene</b>; no copper is needed.</li><li><b>By F</b> (<b>Balz–Schiemann</b>): fluoroboric acid precipitates benzenediazonium tetrafluoroborate, which on heating gives <b>fluorobenzene</b>, N₂ and BF₃.</li><li><b>By OH</b>: the diazonium solution added slowly to a large volume of <b>boiling water</b> gives <b>phenol</b>.</li><li><b>By NO₂</b>: the fluoroborate heated with aqueous NaNO₂ and copper gives <b>nitrobenzene</b>.</li><li><b>By an aryl group</b> (<b>Gomberg reaction</b>): with benzene in the presence of NaOH, <b>biphenyl</b> forms.</li><li><b>By –COOH</b>: the textbook lists this replacement too. The dependable exam route is in two steps: Sandmeyer with CuCN to benzonitrile, then acid hydrolysis to benzoic acid.</li></ol><p>These reactions put F, I, CN, OH and NO₂ on a ring in places where direct substitution would fail: iodine and fluorine cannot be introduced by direct halogenation in a useful way, and CN cannot be put in by replacing Cl of chlorobenzene.</p><p><b>B. Reactions in which both N atoms stay</b>:</p><ol start="9"><li><b>Reduction</b> with SnCl₂/HCl (or Zn/CH₃COOH, sodium sulphite) gives <b>phenylhydrazine</b>, C₆H₅NHNH₂.</li><li><b>Coupling</b>: the diazonium ion is a weak electrophile and attacks very electron-rich rings such as phenol and aniline, giving brightly coloured <b>azo compounds</b> (–N=N– joining two rings). Coupling takes place mainly <b>para</b> to the –OH or –NH₂ group, or <b>ortho</b> if para is occupied. Phenol couples in <b>mildly alkaline</b> solution (as the phenoxide ion) and aniline in <b>weakly acidic</b> solution, both at 273–278 K. The products are used as <b>dyes</b>: p-hydroxyazobenzene is orange, p-aminoazobenzene (aniline yellow) is yellow, and β-naphthol gives an orange-red dye, a well-known test for 1° aromatic amines.</li></ol>',
        fig: FIG_DMAP, cap: 'Benzenediazonium chloride as a hub. In the navy boxes N₂ is lost and another group takes its place; in the orange boxes both nitrogen atoms stay.',
        figs: [{ svg: FIG_AZO, cap: 'Coupling with phenol: the para carbon of the phenoxide ion attacks the terminal N of the diazonium ion, giving the orange azo dye p-hydroxyazobenzene.' }],
        f: [
          ['Sandmeyer', 'CuCl/HCl, CuBr/HBr, CuCN/KCN: ArN₂⁺ → ArCl, ArBr, ArCN + N₂'],
          ['Gattermann', 'Cu powder + HCl or HBr: ArCl or ArBr (lower yield than Sandmeyer)'],
          ['Iodobenzene', 'warm with KI (no catalyst)'],
          ['Balz–Schiemann', 'HBF₄, then heat the dry ArN₂⁺BF₄⁻: ArF + N₂ + BF₃'],
          ['Replacement by H', 'H₃PO₂ or C₂H₅OH: benzene'],
          ['Phenol', 'warm or boil with water: ArOH + N₂ + HCl'],
          ['Gomberg', 'C₆H₆ + NaOH: biphenyl'],
          ['Reduction', 'SnCl₂/HCl: phenylhydrazine (N kept)'],
          ['Coupling', 'phenol (mild alkali) or aniline (weak acid), 273–278 K, mainly para: azo dyes']
        ],
        rx: [
          ['C₆H₅N₂⁺Cl⁻ + H₃PO₂ + H₂O → C₆H₆ + N₂ + H₃PO₃ + HCl', 'replacement by H: hypophosphorous acid (Cu⁺ helps)'],
          ['C₆H₅N₂⁺Cl⁻ + CH₃CH₂OH → C₆H₆ + N₂ + CH₃CHO + HCl', 'replacement by H with ethanol'],
          ['C₆H₅N₂⁺Cl⁻ → C₆H₅Cl + N₂', 'Sandmeyer reaction: CuCl in HCl'],
          ['C₆H₅N₂⁺Br⁻ → C₆H₅Br + N₂', 'Sandmeyer reaction: CuBr in HBr'],
          ['C₆H₅N₂⁺Cl⁻ + CuCN → C₆H₅CN + N₂ + CuCl', 'Sandmeyer reaction: CuCN in KCN solution, benzonitrile'],
          ['C₆H₅N₂⁺X⁻ → C₆H₅X + N₂ (X = Cl, Br)', 'Gattermann reaction: copper powder with HCl or HBr'],
          ['C₆H₅N₂⁺Cl⁻ + KI → C₆H₅I + N₂ + KCl', 'warm aqueous KI: iodobenzene'],
          ['C₆H₅N₂⁺BF₄⁻ → C₆H₅F + N₂ + BF₃', 'Balz–Schiemann reaction: heat the dry tetrafluoroborate'],
          ['C₆H₅N₂⁺Cl⁻ + H₂O → C₆H₅OH + N₂ + HCl', 'added slowly to boiling water: phenol'],
          ['C₆H₅N₂⁺BF₄⁻ + NaNO₂ → C₆H₅NO₂ + N₂ + NaBF₄', 'heated with aqueous NaNO₂ and copper: nitrobenzene'],
          ['C₆H₅N₂⁺Cl⁻ + C₆H₆ + NaOH → C₆H₅–C₆H₅ + N₂ + NaCl + H₂O', 'Gomberg reaction: biphenyl'],
          ['C₆H₅N₂⁺Cl⁻ + 4[H] → C₆H₅NHNH₂·HCl', 'SnCl₂/HCl: phenylhydrazine hydrochloride (both N kept)'],
          ['C₆H₅N₂⁺Cl⁻ + C₆H₅OH + NaOH → p-HO–C₆H₄–N=N–C₆H₅ + NaCl + H₂O', 'coupling with phenol, mildly alkaline, 273–278 K: p-hydroxyazobenzene (orange)'],
          ['C₆H₅N₂⁺Cl⁻ + C₆H₅NH₂ → p-H₂N–C₆H₄–N=N–C₆H₅ + HCl', 'coupling with aniline, weakly acidic, 273–278 K: p-aminoazobenzene (yellow)']
        ],
        der: [
          {
            kind: 'Mechanism', h: 'Mechanism of the coupling of benzenediazonium chloride with phenol',
            steps: [
              'In mildly alkaline solution phenol is converted to the <b>phenoxide ion</b>, C₆H₅O⁻, whose ring is far more electron-rich than that of phenol.',
              'The diazonium ion is a weak electrophile, with its terminal nitrogen as the electrophilic end. A lone pair on O⁻ pushes electrons into the ring, and the para carbon attacks the terminal N (curly arrows from O⁻ into the ring and from the para C=C to N).',
              'The intermediate (a σ-complex, here a cyclohexadienone) has an sp³ para carbon carrying H and –N=N–C₆H₅.',
              'Loss of H⁺ from that carbon restores the aromatic ring, and the oxygen takes back its electrons: p-hydroxyazobenzene forms.',
              'pH matters: in strong acid the phenol is not ionised and coupling is very slow; in strong alkali the diazonium ion is converted into a diazotate (Ar–N=N–O⁻), which does not couple. Hence mildly alkaline for phenols and weakly acidic for amines.'
            ],
            res: 'Electrophilic aromatic substitution at the para position: C₆H₅N₂⁺ + C₆H₅O⁻ → p-HO–C₆H₄–N=N–C₆H₅.'
          }
        ],
        ex: [
          ['How will you convert (i) benzene into fluorobenzene, (ii) nitrobenzene into iodobenzene, (iii) aniline into benzoic acid?', '<p>(i) Nitrate (HNO₃/H₂SO₄) → nitrobenzene; reduce (Sn/HCl, then NaOH) → aniline; diazotise (NaNO₂ + HCl, 273–278 K) → C₆H₅N₂⁺Cl⁻; add HBF₄ → C₆H₅N₂⁺BF₄⁻; heat → C₆H₅F.</p><p>(ii) Reduce to aniline, diazotise, warm with KI: C₆H₅N₂⁺Cl⁻ + KI → C₆H₅I + N₂ + KCl.</p><p>(iii) Diazotise; CuCN (Sandmeyer) → C₆H₅CN; boil with dilute acid: C₆H₅CN + 2H₂O + HCl → C₆H₅COOH + NH₄Cl.</p>'],
          ['How will you prepare 1,3,5-tribromobenzene from aniline?', '<p>Bromine water: C₆H₅NH₂ + 3Br₂ → 2,4,6-tribromoaniline. Diazotise this amine (NaNO₂ + HCl, 273–278 K), then treat with H₃PO₂: the –N₂⁺ group is replaced by H. The three Br atoms, put in by the o,p-directing –NH₂, are left 1,3,5 to one another.</p><p>This shows why replacement by H is useful: the amino group directs the bromines and is then removed.</p>'],
          ['Benzenediazonium chloride is used to make aryl fluorides, iodides and nitriles. Why can these not be made by direct substitution?', '<p>Direct fluorination is violent and uncontrolled; direct iodination is reversible and does not give a useful yield. A cyano group cannot be put on by treating chlorobenzene with KCN, because aryl halides do not undergo nucleophilic substitution easily. The diazonium salt solves all three: N₂ leaves very readily and is replaced by F (Balz–Schiemann), I (KI) or CN (CuCN).</p>']
        ],
        rules: [['Copper(I) salt: Sandmeyer. Copper powder: Gattermann.', 'Both give ArCl and ArBr; Sandmeyer also gives ArCN.'], ['Coupling: para first, ortho if para is blocked.', 'Phenols in mild alkali, amines in weak acid, always ice cold.']],
        hooks: [['“KI needs no Cu, F needs BF₄”', 'Iodobenzene with KI alone; fluorobenzene by Balz–Schiemann.'], ['“Hypo takes N off”', 'H₃PO₂ replaces –N₂⁺ by H, removing the amino group after it has steered the reaction.']],
        mist: ['Writing CuCl₂ or Cu²⁺ for the Sandmeyer reaction. It uses copper(I) salts: CuCl, CuBr, CuCN.', 'Saying fluorobenzene is made with KF. It is made by heating the tetrafluoroborate.', 'Writing ortho-coupling first. Coupling is mainly para.', 'Forgetting that both N atoms stay in coupling and reduction; they are not replacement reactions.'],
        board: 'Very high-yield. One mark: name the reaction or reagent (Sandmeyer, Gattermann, Gomberg, Balz–Schiemann), the product with H₃PO₂ or KI. Two marks: write notes on Sandmeyer, Gattermann, Gomberg, coupling. Three and five marks: conversions through the diazonium salt and “identify A, B, C”.',
        ask: ['1 mark: the product of benzenediazonium chloride with H₃PO₂', '2 marks: what is the Gomberg reaction?', '3 marks: Sandmeyer and Gattermann reactions compared', '5 marks: preparation of benzenediazonium chloride and any four of its reactions'],
        lab: 'diazsort'
      },
      {
        id: 'cyan', icon: '🧬', name: 'Cyanides and isocyanides, and uses of organic nitrogen compounds', sec: '13.4 (13.4.1 to 13.4.9)',
        idea: '<p>Hydrogen cyanide can be thought of in two tautomeric forms, H–C≡N and H–N≡C. Replacing H by an alkyl group gives two families: <b>alkyl cyanides (nitriles), R–C≡N</b>, joined through carbon, and <b>alkyl isocyanides (carbylamines), R–N≡C</b>, joined through nitrogen.</p><p><b>Nomenclature.</b> IUPAC names cyanides as <b>alkanenitriles</b>, counting the C of –CN in the chain: CH₃CN is ethanenitrile, CH₃CH₂CN propanenitrile. Aryl cyanides are <b>arenecarbonitriles</b>: C₆H₅CN is benzenecarbonitrile (benzonitrile). Isocyanides are named as alkyl isocyanides (methyl isocyanide, CH₃NC); the textbook also uses the name alkylcarbylamine.</p><p><b>Preparation of cyanides.</b> (1) An alkyl halide with NaCN or KCN (a new C–C bond, so the chain grows by one carbon); aryl cyanides cannot be made this way and come from the <b>Sandmeyer</b> reaction. (2) Dehydration of 1° amides or aldoximes with P₂O₅. (3) Dehydration of ammonium carboxylates with P₂O₅, suitable for large-scale work. (4) A Grignard reagent with cyanogen chloride.</p><p><b>Properties of cyanides.</b> The lower members are colourless liquids with a strong sweet smell; higher ones are crystalline solids. They are moderately soluble in water (the lower ones), freely soluble in organic solvents, and poisonous. They are highly polar, so they boil higher than hydrocarbons of similar molar mass. Reactions: <b>hydrolysis</b> (boiling with dilute acid or alkali) to carboxylic acids, through the amide; <b>reduction</b> (LiAlH₄, H₂/Ni, or Na/ethanol, the Mendius reaction) to 1° amines; and two condensations that use the acidic α-H: the <b>Thorpe nitrile condensation</b> (sodium; two nitrile molecules give an iminonitrile) and the <b>Levine and Hauser acetylation</b> (sodamide in ether; a nitrile and an ester give a β-ketonitrile, the –OC₂H₅ of the ester being replaced by –CH₂CN, called cyanomethylation).</p><p><b>Preparation of isocyanides.</b> (1) The <b>carbylamine reaction</b> of a 1° amine with CHCl₃ and KOH. (2) An alkyl halide heated with ethanolic <b>silver cyanide</b>: the isocyanide is the main product, with a little cyanide. KCN is ionic and its free CN⁻ attacks through carbon; AgCN is mainly covalent, so its carbon is tied to silver and the attack is through the lone pair on nitrogen. (3) Dehydration of an N-alkylformamide with POCl₃ in pyridine.</p><p><b>Properties of isocyanides.</b> Colourless, volatile liquids with a highly <b>unpleasant smell</b>, <b>much more poisonous</b> than cyanides, slightly soluble in water. They are less polar than cyanides, so they boil lower. They are <b>not hydrolysed by alkalis</b>; dilute mineral acids hydrolyse them to a <b>1° amine and formic acid</b>. Reduction gives <b>2° amines</b>. On heating at about 250 °C they <b>rearrange to the more stable cyanides</b>. They add halogens, sulphur and oxygen (for example R–N=C=S with sulphur).</p><p><b>Uses of organic nitrogen compounds.</b> Nitro compounds: explosives (TNT, picric acid), solvents, and nitrobenzene as the starting material for aniline. Amines: aniline for dyes, drugs (sulpha drugs) and rubber chemicals; quaternary ammonium salts as surfactants. Diazonium salts: azo dyes. Nitriles: acetonitrile as a solvent, acrylonitrile for acrylic fibres; and nitriles are intermediates for acids, amides and amines.</p>',
        fig: FIG_CN, cap: 'A nitrile is joined to R through carbon; an isocyanide is joined through nitrogen, with N⁺ and a lone pair on the terminal carbon (C⁻).',
        f: [
          ['Alkyl cyanide (nitrile)', 'R–C≡N, IUPAC alkanenitrile; CH₃CN = ethanenitrile'],
          ['Alkyl isocyanide', 'R–N≡C (R–N⁺≡C⁻), carbylamine; CH₃NC = methyl isocyanide'],
          ['KCN vs AgCN', 'R–X + KCN → R–CN (major); R–X + AgCN → R–NC (major)'],
          ['Hydrolysis', 'R–CN → R–COOH (acid or alkali); R–NC → R–NH₂ + HCOOH (dilute acid only)'],
          ['Reduction', 'R–CN → R–CH₂NH₂ (1°); R–NC → R–NH–CH₃ (2°)'],
          ['Heating', 'R–NC → R–CN at about 250 °C (more stable isomer)'],
          ['Thorpe condensation', '2 R–CH₂–CN (Na) → iminonitrile'],
          ['Levine and Hauser', 'ester + nitrile (NaNH₂, ether) → β-ketonitrile (cyanomethylation)'],
          ['Smell and toxicity', 'cyanides: sweet smell, poisonous; isocyanides: offensive smell, much more poisonous']
        ],
        rx: [
          ['CH₃Br + KCN → CH₃CN + KBr', 'ethanolic KCN, heat: ethanenitrile (chain longer by one C)'],
          ['CH₃CONH₂ → CH₃CN + H₂O', 'P₂O₅, heat: dehydration of a 1° amide'],
          ['CH₃CH=NOH → CH₃CN + H₂O', 'P₂O₅: dehydration of an aldoxime'],
          ['CH₃COONH₄ → CH₃CN + 2H₂O', 'P₂O₅, heat: from the ammonium salt (large-scale method)'],
          ['CH₃MgBr + ClCN → CH₃CN + Mg(Br)Cl', 'Grignard reagent with cyanogen chloride'],
          ['CH₃CN + 2H₂O + HCl → CH₃COOH + NH₄Cl', 'boiling dilute HCl: complete hydrolysis (through the amide)'],
          ['CH₃CN + H₂O → CH₃CONH₂', 'partial hydrolysis (conc. H₂SO₄, or alkaline H₂O₂): acetamide'],
          ['CH₃CN + 4[H] → CH₃CH₂NH₂', 'LiAlH₄, H₂/Ni or Na/C₂H₅OH (Mendius): ethylamine'],
          ['2CH₃CH₂CN → CH₃CH₂C(=NH)CH(CH₃)CN', 'Thorpe nitrile condensation (sodium): 3-imino-2-methylpentanenitrile'],
          ['CH₃COOC₂H₅ + CH₃CN → CH₃COCH₂CN + C₂H₅OH', 'Levine and Hauser acetylation (NaNH₂, ether): 3-oxobutanenitrile'],
          ['C₂H₅Br + AgCN → C₂H₅NC + AgBr', 'ethanolic AgCN, heat: ethyl isocyanide (main product)'],
          ['HCONHCH₃ → CH₃NC + H₂O', 'POCl₃ in pyridine: dehydration of N-methylformamide'],
          ['CH₃NC + 2H₂O → CH₃NH₂ + HCOOH', 'dilute mineral acid; alkalis do not hydrolyse isocyanides'],
          ['CH₃NC + 4[H] → CH₃NHCH₃', 'H₂/Ni or nascent hydrogen: N-methylmethanamine, a 2° amine'],
          ['CH₃NC → CH₃CN', 'heat at about 250 °C: isomerisation to the more stable nitrile'],
          ['CH₃NC + S → CH₃N=C=S', 'addition of sulphur: methyl isothiocyanate']
        ],
        ex: [
          ['Two isomers A and B have formula C₂H₃N. On reduction A gives ethylamine and B gives N-methylmethanamine. On hydrolysis A gives acetic acid, while B gives methylamine and formic acid. Identify A and B.', '<p>A is <b>ethanenitrile</b> (methyl cyanide), CH₃–C≡N: CH₃CN + 4[H] → CH₃CH₂NH₂; CH₃CN + 2H₂O + HCl → CH₃COOH + NH₄Cl.</p><p>B is <b>methyl isocyanide</b>, CH₃–N≡C: CH₃NC + 4[H] → CH₃NHCH₃; CH₃NC + 2H₂O → CH₃NH₂ + HCOOH.</p>'],
          ['An alkyl bromide A (C₂H₅Br) reacts with KCN to give B. B on hydrolysis gives a monobasic acid C of molar mass 74 g mol⁻¹, and on reduction with sodium and ethanol gives D. Identify A to D.', '<p>A: <b>bromoethane</b>, C₂H₅Br. B: <b>propanenitrile</b>, C₂H₅CN (C₂H₅Br + KCN → C₂H₅CN + KBr).</p><p>C: <b>propanoic acid</b>, C₂H₅COOH, molar mass 3(12) + 6(1) + 2(16) = 74 g mol⁻¹ (C₂H₅CN + 2H₂O + HCl → C₂H₅COOH + NH₄Cl).</p><p>D: <b>propan-1-amine</b>, CH₃CH₂CH₂NH₂ (Mendius reaction: C₂H₅CN + 4[H] → C₃H₇NH₂).</p>'],
          ['Why does an alkyl halide give mainly a cyanide with KCN but mainly an isocyanide with AgCN?', '<p>KCN is ionic; the free cyanide ion attacks through carbon (the C–C bond formed is stronger), giving R–C≡N. AgCN is largely covalent (Ag–C≡N): the carbon is already bonded to silver, so the only free electron pair is on nitrogen, and the attack takes place through N, giving R–N≡C.</p>']
        ],
        rules: [['Ionic cyanide → nitrile; covalent cyanide → isocyanide.', 'KCN/NaCN give R–CN; AgCN gives R–NC.'], ['Cyanide steps the chain up by one carbon.', 'R–X → R–CN → R–COOH or R–CH₂NH₂: every product has one more carbon than R–X.']],
        hooks: [['“Iso is nasty”', 'Isocyanides smell foul, are more poisonous, boil lower, give 2° amines on reduction and amines (not acids) on hydrolysis.'], ['“Silver goes through N”', 'AgCN gives the isocyanide.']],
        mist: ['Writing the hydrolysis of an isocyanide as giving a carboxylic acid. It gives a 1° amine and formic acid.', 'Reducing a nitrile to a 2° amine. Nitriles give 1° amines; isocyanides give 2°.', 'Naming CH₃CH₂CN as ethanenitrile. Count the –CN carbon: it is propanenitrile.', 'Saying isocyanides are hydrolysed by NaOH. Only dilute acids hydrolyse them.'],
        board: 'One mark: the product of AgCN with an alkyl halide, the hydrolysis product of an isocyanide, the name of the Thorpe or Levine–Hauser reaction. Two and three marks: differences between cyanides and isocyanides, preparation methods with equations, identify A and B from reactions. A part of a 5-mark question.',
        ask: ['1 mark: the main product of C₂H₅Br with AgCN', '2 marks: what happens when methyl isocyanide is hydrolysed?', '3 marks: any three differences between alkyl cyanides and alkyl isocyanides', '3 marks: Thorpe nitrile condensation and Levine–Hauser acetylation']
      },
      {
        id: 'convert', icon: '🔄', name: 'Conversions and “identify A, B, C”: putting the unit together', sec: 'Book-back evaluation (all sections of Unit 13)',
        idea: '<p>Many Part III and Part IV questions in this unit give a chain of reagents and ask you to identify A, B, C (and D, E), or ask you to convert one compound into another. Work them with a small toolkit:</p><ul><li><b>Nitro to amine</b>: Sn/HCl or Fe/HCl (then NaOH), or H₂/Ni.</li><li><b>Amine to diazonium</b>: NaNO₂ + HCl at 273–278 K (aromatic 1° amines only). From there: –OH (water), –Cl/–Br/–CN (CuX), –I (KI), –F (HBF₄, heat), –H (H₃PO₂), azo dyes (phenol or aniline).</li><li><b>One carbon more</b>: R–X + KCN → R–CN, then hydrolyse (acid) or reduce (amine).</li><li><b>One carbon less</b>: RCOOH → RCOONH₄ → RCONH₂ → Hoffmann (Br₂/KOH) → RNH₂.</li><li><b>Amine to alcohol</b> (aliphatic 1°): HNO₂, N₂ is given off.</li><li><b>Protecting –NH₂</b>: acetylate, substitute, hydrolyse.</li><li><b>Clues</b>: a foul smell means an isocyanide (from a 1° amine, or the carbylamine reaction); N₂ gas with HNO₂ means a 1° aliphatic amine; a yellow oil means a 2° amine; a molar mass of 74 for a monobasic acid means propanoic acid; a loss of one carbon means Hoffmann.</li></ul><p>Always write each step as an equation with the reagent and condition over the arrow, and name every compound.</p>',
        f: [
          ['C₆H₅NO₂ → C₆H₅NH₂', 'Sn/HCl, then NaOH (or Fe/HCl, H₂/Ni)'],
          ['C₆H₅NH₂ → C₆H₅N₂⁺Cl⁻', 'NaNO₂ + HCl, 273–278 K'],
          ['C₆H₅N₂⁺Cl⁻ → C₆H₅OH / C₆H₅Cl / C₆H₅CN / C₆H₅I / C₆H₅F / C₆H₆', 'H₂O warm / CuCl / CuCN / KI / HBF₄ then heat / H₃PO₂'],
          ['R–X → R–CH₂NH₂ (C + 1)', 'KCN, then Na/C₂H₅OH (Mendius)'],
          ['RCONH₂ → RNH₂ (C − 1)', 'Br₂ + KOH (Hoffmann)'],
          ['RCOONH₄ → RCN', 'P₂O₅, heat (dehydration)'],
          ['R–CH₂NH₂ → R–CH₂OH', 'NaNO₂ + HCl (N₂ evolved)'],
          ['RNH₂ → RNC', 'CHCl₃ + alcoholic KOH']
        ],
        ex: [
          ['Identify A, B and C: C₆H₅NO₂ →(Fe/HCl) A →(NaNO₂/HCl, 273 K) B →(H₂O, warm) C.', '<p>A: <b>aniline</b>, C₆H₅NH₂ (reduction). B: <b>benzenediazonium chloride</b>, C₆H₅N₂⁺Cl⁻ (diazotisation). C: <b>phenol</b>, C₆H₅OH (C₆H₅N₂⁺Cl⁻ + H₂O → C₆H₅OH + N₂ + HCl).</p>'],
          ['Ammonium benzoate is heated with P₂O₅ to give A. A is reduced with sodium and ethanol to give B. B with NaNO₂ and HCl gives C with evolution of a gas. Identify A, B and C.', '<p>A: <b>benzonitrile</b>, C₆H₅CN (C₆H₅COONH₄ → C₆H₅CN + 2H₂O).</p><p>B: <b>benzylamine</b>, C₆H₅CH₂NH₂ (Mendius reduction; N is on a CH₂ group, so it behaves as an aliphatic 1° amine).</p><p>C: <b>benzyl alcohol</b>, C₆H₅CH₂OH (C₆H₅CH₂NH₂ + HNO₂ → C₆H₅CH₂OH + N₂ + H₂O); the gas is N₂.</p>'],
          ['Identify A to D: CH₃CH₂Br →(KCN) A →(H₃O⁺, boil) B →(NH₃, then heat) C →(Br₂/KOH) D.', '<p>A: <b>propanenitrile</b>, CH₃CH₂CN. B: <b>propanoic acid</b>, CH₃CH₂COOH. C: <b>propanamide</b>, CH₃CH₂CONH₂ (the ammonium salt loses water on heating: CH₃CH₂COONH₄ → CH₃CH₂CONH₂ + H₂O). D: <b>ethylamine</b>, CH₃CH₂NH₂ (Hoffmann degradation).</p><p>Note: the chain went up by one carbon (cyanide) and then down by one (Hoffmann), so D has the same number of carbons as the starting bromide.</p>'],
          ['Convert benzoic acid into phenyl isocyanide.', '<p>(1) C₆H₅COOH + NH₃ → C₆H₅COONH₄; heat → C₆H₅CONH₂ + H₂O (benzamide).</p><p>(2) Hoffmann degradation: C₆H₅CONH₂ + Br₂ + 4KOH → C₆H₅NH₂ + K₂CO₃ + 2KBr + 2H₂O (aniline).</p><p>(3) Carbylamine reaction: C₆H₅NH₂ + CHCl₃ + 3KOH → C₆H₅NC + 3KCl + 3H₂O (phenyl isocyanide).</p>']
        ],
        rules: [['Count carbons at every step.', 'KCN adds one, Hoffmann removes one, everything else keeps the count.'], ['Name every letter and write every equation.', 'Examiners give marks for each correct identification and each correct equation.']],
        hooks: [['Nitro → amino → diazo → anything', 'The backbone of most aromatic conversions in this unit.'], ['74 means propanoic', 'A monobasic acid of molar mass 74 g mol⁻¹ is C₂H₅COOH.']],
        mist: ['Diazotising benzylamine as if it were an aryl amine. It gives benzyl alcohol and N₂.', 'Forgetting the NaOH step after Sn/HCl when the next step needs free aniline.', 'Losing count of carbons across a KCN step or a Hoffmann step.'],
        board: 'Expect at least one “identify A, B, C” in Part III or Part IV from this unit, often mixing nitro reduction, diazotisation and replacement, or cyanide and Hoffmann steps. Each correctly identified compound and equation earns marks, so write all of them even if one step is uncertain.',
        ask: ['3 marks: identify A, B, C in a three-step chain', '5 marks: identify A to E and write all the equations', '3 marks: convert benzoic acid into aniline / phenyl isocyanide'],
        lab: 'convorder'
      }
    ],
    sheet: [
      {
        h: 'Named reactions and tests', head: ['Name', 'Reagent and conditions', 'Change'],
        rows: [
          ['Gabriel phthalimide synthesis', 'phthalimide + alc. KOH; then R–X; then hydrolysis', 'R–X → R–NH₂ (pure 1° aliphatic amine; no aniline)'],
          ['Hoffmann degradation', 'Br₂ + KOH (aq), warm', 'RCONH₂ → RNH₂ (one carbon fewer)'],
          ['Mendius reaction', 'Na + C₂H₅OH', 'R–C≡N → R–CH₂NH₂'],
          ['Schotten–Baumann reaction', 'C₆H₅COCl + aq. NaOH', 'C₆H₅NH₂ → C₆H₅NHCOC₆H₅'],
          ['Carbylamine reaction', 'CHCl₃ + alc. KOH, warm', 'RNH₂ → RNC (foul smell; 1° only)'],
          ['Mustard oil reaction', 'CS₂, then HgCl₂', 'RNH₂ → R–N=C=S (1° only)'],
          ['Liebermann’s nitroso test', 'phenol + conc. H₂SO₄ on the nitrosamine', 'green-blue, red on dilution, blue-green with alkali (2° amines)'],
          ['Diazotisation', 'NaNO₂ + HCl, 273–278 K', 'ArNH₂ → ArN₂⁺Cl⁻'],
          ['Sandmeyer reaction', 'CuCl/HCl, CuBr/HBr, CuCN/KCN', 'ArN₂⁺ → ArCl, ArBr, ArCN'],
          ['Gattermann reaction', 'Cu powder + HCl or HBr', 'ArN₂⁺ → ArCl, ArBr'],
          ['Balz–Schiemann reaction', 'HBF₄, then heat', 'ArN₂⁺ → ArF + N₂ + BF₃'],
          ['Gomberg reaction', 'C₆H₆ + NaOH', 'ArN₂⁺ → Ar–C₆H₅ (biphenyl)'],
          ['Coupling', 'phenol (mild alkali) or aniline (weak acid), 273–278 K', 'azo dye, –N=N– para'],
          ['Nef carbonyl synthesis', 'NaOH, then cold 50% H₂SO₄', '1° nitroalkane → aldehyde; 2° → ketone'],
          ['Thorpe nitrile condensation', 'Na', '2 R–CH₂–CN → iminonitrile'],
          ['Levine and Hauser acetylation', 'NaNH₂ in ether', 'ester + nitrile → β-ketonitrile']
        ]
      },
      {
        h: 'Reduction of nitrobenzene', head: ['Medium and reagent', 'Product'],
        rows: [
          ['Acidic: Sn/HCl or Fe/HCl, then NaOH', 'aniline, C₆H₅NH₂'],
          ['Catalytic: H₂ with Ni, Pt or Pd', 'aniline'],
          ['Neutral: Zn dust + aqueous NH₄Cl', 'N-phenylhydroxylamine, C₆H₅NHOH'],
          ['Alkaline: Na₃AsO₃ or glucose in NaOH', 'azoxybenzene, C₆H₅N(O)=NC₆H₅'],
          ['Alkaline: Zn/NaOH in methanol', 'azobenzene, C₆H₅N=NC₆H₅'],
          ['Alkaline: Zn/NaOH (excess)', 'hydrazobenzene, C₆H₅NH–NHC₆H₅'],
          ['Electrolytic, weakly acidic', 'aniline'],
          ['Electrolytic, conc. H₂SO₄', 'p-aminophenol'],
          ['(NH₄)₂S or NaHS on m-dinitrobenzene', 'm-nitroaniline (one group only)']
        ]
      },
      {
        h: 'Basic strength (pKb in water, about 298 K)', head: ['Base', 'pKb', 'Note'],
        rows: [
          ['(C₂H₅)₂NH', '3.00', 'strongest of the ethyl series in water'],
          ['(C₂H₅)₃N', '3.25', '3° weaker than 2° in water (solvation, crowding)'],
          ['C₂H₅NH₂', '3.29', ''],
          ['(CH₃)₂NH', '3.27', 'methyl series: 2° > 1° > 3° > NH₃'],
          ['CH₃NH₂', '3.38', ''],
          ['(CH₃)₃N', '4.22', ''],
          ['NH₃', '4.74', 'reference'],
          ['C₆H₅NH₂', '9.38', 'lone pair delocalised into the ring'],
          ['p-nitroaniline', 'about 13.0', '–NO₂ withdraws electrons: very weak base']
        ],
        note: 'Smaller pKb, stronger base. $pK_b = -\\log K_b$ and, for a conjugate pair in water at 298 K, $pK_a + pK_b = 14$.'
      },
      {
        h: 'Telling amines apart', head: ['Test', '1° amine', '2° amine', '3° amine'],
        rows: [
          ['HNO₂ (aliphatic)', 'N₂ gas, alcohol', 'yellow oily nitrosamine', 'soluble nitrite salt'],
          ['HNO₂ (aromatic, 273 K)', 'diazonium salt (couples with β-naphthol)', 'yellow nitrosamine', 'p-nitroso compound (green)'],
          ['CHCl₃ + alc. KOH', 'foul-smelling isocyanide', 'no reaction', 'no reaction'],
          ['CS₂ then HgCl₂', 'mustard-oil smell', 'no isothiocyanate', 'no reaction'],
          ['C₆H₅SO₂Cl + KOH (Hinsberg)', 'sulphonamide, soluble in KOH', 'sulphonamide, insoluble', 'no reaction'],
          ['CH₃COCl / pyridine', 'N-alkyl amide', 'N,N-dialkyl amide', 'no reaction']
        ]
      },
      {
        h: 'Alkyl cyanides and isocyanides', head: ['Property', 'Cyanide R–C≡N', 'Isocyanide R–N≡C'],
        rows: [
          ['Joined to R through', 'carbon', 'nitrogen'],
          ['From R–X with', 'KCN or NaCN (ionic)', 'AgCN (covalent)'],
          ['Smell and toxicity', 'pleasant, poisonous', 'offensive, far more poisonous'],
          ['Polarity, boiling point', 'more polar, higher', 'less polar, lower'],
          ['Hydrolysis', 'acid or alkali → RCOOH + NH₃', 'dilute acid only → RNH₂ + HCOOH'],
          ['Reduction', '1° amine, RCH₂NH₂', '2° amine, RNHCH₃'],
          ['On heating', 'stable', 'rearranges to the cyanide (about 250 °C)']
        ]
      }
    ],
    labs: [
      {
        id: 'basorder', icon: '⚖️', title: 'Basic strength ladder', type: 'order',
        desc: 'Put these bases in order of basic strength in water, strongest first. Think of the +I effect, solvation and crowding for the ethylamines, and of resonance and ring substituents for the anilines.',
        items: ['(C₂H₅)₂NH, diethylamine (pKb 3.00)', '(C₂H₅)₃N, triethylamine (pKb 3.25)', 'C₂H₅NH₂, ethylamine (pKb 3.29)', 'NH₃, ammonia (pKb 4.74)', 'p-CH₃C₆H₄NH₂, p-toluidine (pKb 8.92)', 'C₆H₅NH₂, aniline (pKb 9.38)', 'p-O₂NC₆H₄NH₂, p-nitroaniline (pKb about 13)'],
        done: 'Correct. In water the ethylamines run 2° > 3° > 1° > NH₃. Every arylamine is weaker than ammonia because the lone pair is shared with the ring; –CH₃ on the ring helps a little, –NO₂ makes it far weaker.'
      },
      {
        id: 'testsort', icon: '🧪', title: 'Which kind of amine is it?', type: 'sort',
        desc: 'Each card is an observation or a compound. Sort it into the class of amine that fits. 1° aliphatic includes amines like benzylamine, whose N sits on an sp³ carbon.',
        cats: ['1° aliphatic amine', '1° aromatic amine', '2° amine', '3° amine'],
        items: [
          ['With NaNO₂ + HCl at room temperature, bubbles of N₂ appear and an alcohol forms.', 0, 'The alkyl diazonium ion is unstable and breaks down at once into N₂ and a carbocation, which takes up water.'],
          ['With NaNO₂ + HCl at 273 K gives a solution that couples with alkaline β-naphthol to an orange-red dye.', 1, 'Only an aryl amine gives a diazonium salt stable enough to couple: the test for 1° aromatic amines.'],
          ['With nitrous acid, a yellow oil separates that gives Liebermann’s nitroso test.', 2, 'R₂NH + HNO₂ → R₂N–N=O + H₂O: N-nitrosamines are yellow oils.'],
          ['Dissolves in cold nitrous acid with no gas and no oil.', 3, 'A 3° aliphatic amine just forms a soluble trialkylammonium nitrite.'],
          ['With nitrous acid at 273 K gives a green p-nitroso compound.', 3, 'In N,N-dialkylanilines the ring, not the nitrogen, is nitrosated at the para position.'],
          ['Gives a mustard-oil smell after warming with CS₂ and then HgCl₂.', 0, 'The mustard oil reaction: RNH₂ + CS₂ → RNHCSSH, then HgCl₂ gives R–N=C=S.'],
          ['Heated with CS₂ gives a diarylthiourea, which boiled with conc. HCl gives an aryl isothiocyanate.', 1, 'This is how aniline gives phenyl mustard oil.'],
          ['Its product with benzenesulphonyl chloride does not dissolve in KOH.', 2, 'R₂N–SO₂C₆H₅ has no N–H, so it is not acidic and stays insoluble in alkali.'],
          ['Does not react with benzenesulphonyl chloride, acetyl chloride or chloroform and KOH.', 3, 'With no H on N, a 3° amine cannot be sulphonylated, acylated or turned into an isocyanide.'],
          ['Is acetylated by acetyl chloride but gives no carbylamine smell.', 2, 'It has one N–H (so it is acylated) but not the two needed for the carbylamine reaction.'],
          ['Benzylamine, C₆H₅CH₂NH₂', 0, 'The N is on a CH₂ group, not on the ring, so it behaves as a 1° aliphatic amine (N₂ and benzyl alcohol with HNO₂).'],
          ['p-Toluidine, p-CH₃C₆H₄NH₂', 1, '–NH₂ on a ring carbon with two H on N: a 1° aromatic amine.'],
          ['N-Methylaniline, C₆H₅NHCH₃', 2, 'Two groups (phenyl and methyl) on N and one N–H: a 2° amine.'],
          ['N,N-Dimethylaniline, C₆H₅N(CH₃)₂', 3, 'Three groups on N, no N–H: a 3° amine.']
        ]
      },
      {
        id: 'diazsort', icon: '🎯', title: 'Benzenediazonium chloride: reagent to product', type: 'sort',
        desc: 'Each card is what benzenediazonium chloride is treated with. Sort it by the main organic product.',
        cats: ['Benzene', 'Halobenzene', 'Phenol', 'Benzonitrile', 'Azo compound'],
        items: [
          ['H₃PO₂ and water', 0, 'Hypophosphorous acid replaces –N₂⁺ by H, giving benzene, N₂ and H₃PO₃.'],
          ['Ethanol', 0, 'Ethanol is a mild reducing agent: benzene forms and ethanol is oxidised to ethanal.'],
          ['CuCl in HCl', 1, 'Sandmeyer reaction: chlorobenzene.'],
          ['CuBr in HBr', 1, 'Sandmeyer reaction: bromobenzene.'],
          ['Copper powder and HBr', 1, 'Gattermann reaction: bromobenzene.'],
          ['Aqueous KI, warm', 1, 'Iodide is a good nucleophile; iodobenzene forms without a copper catalyst.'],
          ['HBF₄, then the dry salt is heated', 1, 'Balz–Schiemann reaction: fluorobenzene, N₂ and BF₃.'],
          ['Warm or boiling water', 2, 'Water replaces –N₂⁺ by –OH: phenol, N₂ and HCl.'],
          ['CuCN in KCN solution', 3, 'Sandmeyer reaction with copper(I) cyanide: benzonitrile.'],
          ['Phenol in NaOH at 273 K', 4, 'Coupling at the para position: p-hydroxyazobenzene, an orange dye.'],
          ['Aniline in weak acid at 273 K', 4, 'Coupling para to –NH₂: p-aminoazobenzene (aniline yellow).'],
          ['β-Naphthol in NaOH at 273 K', 4, 'Coupling gives an orange-red azo dye.']
        ]
      },
      {
        id: 'redsort', icon: '🔋', title: 'Reducing nitrobenzene: medium to product', type: 'sort',
        desc: 'Each card is a reducing agent and medium. Sort it by the main product it gives with nitrobenzene.',
        cats: ['Aniline', 'N-phenylhydroxylamine', 'Azoxybenzene', 'Azobenzene', 'Hydrazobenzene'],
        items: [
          ['Sn and conc. HCl, then NaOH', 0, 'Acidic medium takes the reduction all the way: 6[H] per molecule.'],
          ['Fe and HCl, then NaOH', 0, 'The industrial acidic reduction: aniline.'],
          ['H₂ with Ni or Pt', 0, 'Catalytic hydrogenation gives aniline.'],
          ['Electrolytic reduction in weakly acidic solution', 0, 'In weak acid the electrolytic reduction stops at aniline.'],
          ['Zinc dust and aqueous NH₄Cl', 1, 'The neutral medium stops at C₆H₅NHOH (4[H]).'],
          ['Sodium arsenite (Na₃AsO₃) in NaOH', 2, 'A mild alkaline reducing agent: nitroso and hydroxylamine intermediates join to give azoxybenzene.'],
          ['Glucose in NaOH', 2, 'Also a mild alkaline reducing agent: azoxybenzene.'],
          ['Zn and NaOH in methanol', 3, 'Further alkaline reduction removes the O of azoxybenzene: azobenzene.'],
          ['Zn and NaOH in excess', 4, 'Most complete reduction in alkali: hydrazobenzene, C₆H₅NH–NHC₆H₅.']
        ]
      },
      {
        id: 'convorder', icon: '🧭', title: 'Benzene to p-nitroaniline: put the steps in order', type: 'order',
        desc: 'Arrange the steps that turn benzene into p-nitroaniline, using protection of the –NH₂ group.',
        items: ['Nitrate benzene with conc. HNO₃ + conc. H₂SO₄ at about 330 K → nitrobenzene', 'Reduce with Sn and HCl → anilinium chloride', 'Add NaOH to free the base → aniline', 'Acetylate with acetic anhydride → acetanilide (–NH₂ protected)', 'Nitrate acetanilide with the cold nitrating mixture → p-nitroacetanilide', 'Hydrolyse with dilute acid, then neutralise with NaOH → p-nitroaniline'],
        done: 'Correct: nitrate, reduce, free the base, protect, nitrate again, deprotect. Without the protection step, direct nitration of aniline would give tars and a lot of m-nitroaniline.'
      },
      {
        id: 'nbal', icon: '⚗️', title: 'Balance the equations of Unit 13', type: 'balance',
        desc: 'Enter the smallest whole-number coefficients. Ionic salts are written as formula units (C₆H₅N₂Cl is benzenediazonium chloride).',
        eqs: [
          { s: [['CH₃CONH₂', { C: 2, H: 5, N: 1, O: 1 }], ['Br₂', { Br: 2 }], ['KOH', { K: 1, O: 1, H: 1 }]], p: [['CH₃NH₂', { C: 1, H: 5, N: 1 }], ['K₂CO₃', { K: 2, C: 1, O: 3 }], ['KBr', { K: 1, Br: 1 }], ['H₂O', { H: 2, O: 1 }]], ans: [1, 1, 4, 1, 1, 2, 2], note: 'Hoffmann degradation: one carbon is lost as carbonate.' },
          { s: [['C₂H₅NH₂', { C: 2, H: 7, N: 1 }], ['CHCl₃', { C: 1, H: 1, Cl: 3 }], ['KOH', { K: 1, O: 1, H: 1 }]], p: [['C₂H₅NC', { C: 3, H: 5, N: 1 }], ['KCl', { K: 1, Cl: 1 }], ['H₂O', { H: 2, O: 1 }]], ans: [1, 1, 3, 1, 3, 3], note: 'Carbylamine reaction.' },
          { s: [['C₆H₅NH₂', { C: 6, H: 7, N: 1 }], ['NaNO₂', { Na: 1, N: 1, O: 2 }], ['HCl', { H: 1, Cl: 1 }]], p: [['C₆H₅N₂Cl', { C: 6, H: 5, N: 2, Cl: 1 }], ['NaCl', { Na: 1, Cl: 1 }], ['H₂O', { H: 2, O: 1 }]], ans: [1, 1, 2, 1, 1, 2], note: 'Diazotisation at 273–278 K.' },
          { s: [['C₆H₅NO₂', { C: 6, H: 5, N: 1, O: 2 }], ['Sn', { Sn: 1 }], ['HCl', { H: 1, Cl: 1 }]], p: [['C₆H₅NH₂', { C: 6, H: 7, N: 1 }], ['SnCl₄', { Sn: 1, Cl: 4 }], ['H₂O', { H: 2, O: 1 }]], ans: [2, 3, 12, 2, 3, 4], note: 'Reduction of nitrobenzene with tin and hydrochloric acid.' },
          { s: [['C₆H₅NH₂', { C: 6, H: 7, N: 1 }], ['Br₂', { Br: 2 }]], p: [['C₆H₂Br₃NH₂', { C: 6, H: 4, Br: 3, N: 1 }], ['HBr', { H: 1, Br: 1 }]], ans: [1, 3, 1, 3], note: 'Bromine water: 2,4,6-tribromoaniline.' },
          { s: [['CH₃CN', { C: 2, H: 3, N: 1 }], ['H₂O', { H: 2, O: 1 }], ['HCl', { H: 1, Cl: 1 }]], p: [['CH₃COOH', { C: 2, H: 4, O: 2 }], ['NH₄Cl', { N: 1, H: 4, Cl: 1 }]], ans: [1, 2, 1, 1, 1], note: 'Acid hydrolysis of ethanenitrile.' },
          { s: [['CH₃NC', { C: 2, H: 3, N: 1 }], ['H₂O', { H: 2, O: 1 }]], p: [['CH₃NH₂', { C: 1, H: 5, N: 1 }], ['HCOOH', { C: 1, H: 2, O: 2 }]], ans: [1, 2, 1, 1], note: 'Acid hydrolysis of methyl isocyanide.' },
          { s: [['C₂H₅NO₂', { C: 2, H: 5, N: 1, O: 2 }]], p: [['CH₃CHO', { C: 2, H: 4, O: 1 }], ['N₂O', { N: 2, O: 1 }], ['H₂O', { H: 2, O: 1 }]], ans: [2, 2, 1, 1], note: 'Nef carbonyl synthesis, net change.' },
          { s: [['C₂H₅NHCSSH', { C: 3, H: 7, N: 1, S: 2 }], ['HgCl₂', { Hg: 1, Cl: 2 }]], p: [['C₂H₅NCS', { C: 3, H: 5, N: 1, S: 1 }], ['HgS', { Hg: 1, S: 1 }], ['HCl', { H: 1, Cl: 1 }]], ans: [1, 1, 1, 1, 2], note: 'Mustard oil reaction, second step.' },
          { s: [['CH₃COONH₄', { C: 2, H: 7, N: 1, O: 2 }]], p: [['CH₃CN', { C: 2, H: 3, N: 1 }], ['H₂O', { H: 2, O: 1 }]], ans: [1, 1, 2], note: 'Dehydration of ammonium acetate with P₂O₅.' }
        ]
      },
      {
        id: 'amcalc', icon: '🧮', title: 'Amines by numbers', type: 'calc',
        desc: 'New numbers each time: Kb from pKb and back, the pH of an amine solution, yields in the reduction of nitrobenzene and in the Hoffmann degradation, and the volume of nitrogen from a 1° amine and nitrous acid.',
        gens: [
          { name: 'pKb and Kb', gen: function (R) {
            var b = R.pick([['methylamine', 3.38], ['ethylamine', 3.29], ['dimethylamine', 3.27], ['trimethylamine', 4.22], ['ammonia', 4.74], ['aniline', 9.38], ['p-toluidine', 8.92], ['diethylamine', 3.00]]), k = R.int(0, 1), Kb = Math.pow(10, -b[1]);
            if (k === 0) return { q: 'The pKb of ' + b[0] + ' is <b>' + b[1].toFixed(2) + '</b>. Find its Kb.', ans: Kb, show: sci(Kb, 2), unit: '', dp: 2,
              steps: '$K_b = 10^{-pK_b}$ = 10^(−' + b[1].toFixed(2) + ') = <b>' + sci(Kb, 2) + '</b>.' };
            var Kr = +sci(Kb, 2).replace(/ × 10.*/, ''), e = Math.floor(Math.log(Kb) / Math.LN10), K2 = Kr * Math.pow(10, e), p = -Math.log(K2) / Math.LN10;
            return { q: 'The Kb of ' + b[0] + ' is <b>' + Kr + ' × 10' + sup(e) + '</b>. Find its pKb.', ans: p, unit: '', dp: 2, tol: 0.005,
              steps: '$pK_b = -\\log K_b$ = −log(' + Kr + ' × 10' + sup(e) + ') = ' + (-e) + ' − log ' + Kr + ' = <b>' + fm(p, 2) + '</b>.' }; } },
          { name: 'pH of an amine solution', gen: function (R) {
            var b = R.pick([['methylamine', 3.38], ['ethylamine', 3.29], ['dimethylamine', 3.27], ['ammonia', 4.74]]), c = R.pick([0.05, 0.1, 0.2, 0.25, 0.5]), Kb = Math.pow(10, -b[1]), oh = Math.sqrt(Kb * c), pOH = -Math.log(oh) / Math.LN10, pH = 14 - pOH;
            return { q: 'Find the pH of a <b>' + c + ' M</b> aqueous solution of ' + b[0] + ' (pKb = ' + b[1].toFixed(2) + ') at 298 K. Take the degree of ionisation as small.', ans: pH, unit: '', dp: 2, tol: 0.003,
              steps: '$K_b = 10^{-pK_b}$ = ' + sci(Kb, 3) + '.<br>$[OH^-] = \\sqrt{K_b C}$ = √(' + sci(Kb, 3) + ' × ' + c + ') = ' + sci(oh, 3) + ' M.<br>pOH = −log[OH⁻] = ' + fm(pOH, 2) + '; pH = 14 − pOH = <b>' + fm(pH, 2) + '</b>.' }; } },
          { name: 'Aniline from nitrobenzene', gen: function (R) {
            var m = R.pick([12.3, 24.6, 30, 36.9, 50, 61.5, 100]), y = R.pick([60, 65, 70, 75, 80, 85, 90]), n = m / 123, ma = n * 93 * y / 100;
            return { q: '<b>' + m + ' g</b> of nitrobenzene is reduced with Sn and HCl and the aniline is freed with NaOH. If the yield is <b>' + y + '%</b>, what mass of aniline is obtained? (C = 12, H = 1, N = 14, O = 16)', ans: ma, unit: 'g', dp: 2,
              steps: 'C₆H₅NO₂ → C₆H₅NH₂, one mole gives one mole.<br>M(C₆H₅NO₂) = 72 + 5 + 14 + 32 = 123 g mol⁻¹; M(C₆H₅NH₂) = 72 + 7 + 14 = 93 g mol⁻¹.<br>Moles = ' + m + ' / 123 = ' + fm(n, 4) + ' mol; theoretical mass = ' + fm(n, 4) + ' × 93 = ' + fm(n * 93, 2) + ' g.<br>Actual = ' + fm(n * 93, 2) + ' × ' + y + '/100 = <b>' + fm(ma, 2) + ' g</b>.' }; } },
          { name: 'Hoffmann degradation', gen: function (R) {
            var a = R.pick([['acetamide (CH₃CONH₂)', 59, 'methylamine (CH₃NH₂)', 31], ['propanamide (CH₃CH₂CONH₂)', 73, 'ethylamine (C₂H₅NH₂)', 45], ['benzamide (C₆H₅CONH₂)', 121, 'aniline (C₆H₅NH₂)', 93]]), m = R.pick([5, 7.3, 10, 11.8, 12.1, 14.6, 20, 24.2]), y = R.pick([50, 60, 70, 80, 90, 100]), n = m / a[1], mm = n * a[3] * y / 100;
            return { q: '<b>' + m + ' g</b> of ' + a[0] + ' is warmed with Br₂ and KOH. What mass of ' + a[2] + ' forms at <b>' + y + '%</b> yield? (C = 12, H = 1, N = 14, O = 16)', ans: mm, unit: 'g', dp: 2,
              steps: 'RCONH₂ + Br₂ + 4KOH → RNH₂ + K₂CO₃ + 2KBr + 2H₂O: one mole of amide gives one mole of amine.<br>M(amide) = ' + a[1] + ', M(amine) = ' + a[3] + ' g mol⁻¹.<br>Moles = ' + m + ' / ' + a[1] + ' = ' + fm(n, 4) + ' mol; mass = ' + fm(n, 4) + ' × ' + a[3] + ' × ' + y + '/100 = <b>' + fm(mm, 2) + ' g</b>.' }; } },
          { name: 'Nitrogen from a 1° amine', gen: function (R) {
            var a = R.pick([['ethylamine (C₂H₅NH₂)', 45], ['propan-1-amine (C₃H₇NH₂)', 59], ['butan-1-amine (C₄H₉NH₂)', 73]]), m = R.pick([0.45, 0.59, 0.73, 0.9, 1.18, 1.46, 2, 4.5]), n = m / a[1], V = n * 22.4 * 1000;
            return { q: '<b>' + m + ' g</b> of ' + a[0] + ' reacts completely with nitrous acid. What volume of N₂, in mL at 273 K and 1 atm, is given off? (C = 12, H = 1, N = 14; one mole of gas occupies 22.4 L under these conditions)', ans: V, unit: 'mL', dp: 1,
              steps: 'RNH₂ + HNO₂ → ROH + N₂ + H₂O (some alkene also forms, but every mole of amine still gives one mole of N₂).<br>Moles = ' + m + ' / ' + a[1] + ' = ' + fm(n, 5) + ' mol.<br>V = ' + fm(n, 5) + ' × 22.4 L = ' + fm(V / 1000, 4) + ' L = <b>' + fm(V, 1) + ' mL</b>.' }; } }
        ]
      }
    ],
    quiz: [
      { t: 'MCQ', topic: 'nitro', q: 'The IUPAC name of (CH₃)₂CH–NO₂ is', o: ['1-nitropropane', '2-nitropropane', 'isopropyl nitrite', '2-methylnitroethane'], a: 1, why: 'The longest chain has three carbons and –NO₂ is on C-2: 2-nitropropane. A nitrite would be R–O–N=O.' },
      { t: 'MCQ', topic: 'nitro', q: 'Which nitroalkane does not dissolve in aqueous NaOH, because it cannot form an aci-nitro form?', o: ['nitromethane', 'nitroethane', '2-nitropropane', '2-methyl-2-nitropropane'], a: 3, why: 'Tautomerism and acidity need an α-hydrogen. In (CH₃)₃C–NO₂ the carbon carrying –NO₂ has no H.' },
      { t: 'MCQ', topic: 'nitrorx', q: 'A secondary nitroalkane is treated with nitrous acid and the mixture is then made alkaline with NaOH. The colour seen is', o: ['red', 'blue', 'no colour, no reaction', 'green precipitate'], a: 1, why: 'A 2° nitroalkane gives a pseudonitrole, which is blue. A 1° nitroalkane gives a nitrolic acid (red in NaOH); a 3° does not react.' },
      { t: 'MCQ', topic: 'nitrorx', q: 'Nitrobenzene on reduction with Sn and HCl, followed by NaOH, gives', o: ['azobenzene', 'N-phenylhydroxylamine', 'hydrazobenzene', 'aniline'], a: 3, why: 'In acidic medium the reduction goes all the way (6[H]): C₆H₅NO₂ + 6[H] → C₆H₅NH₂ + 2H₂O.' },
      { t: 'MCQ', topic: 'nitrorx', q: 'Nitrobenzene reduced with zinc dust and aqueous NH₄Cl gives', o: ['aniline', 'azoxybenzene', 'N-phenylhydroxylamine', 'p-aminophenol'], a: 2, why: 'In the neutral medium the reduction stops after 4[H]: C₆H₅NO₂ + 4[H] → C₆H₅NHOH + H₂O.' },
      { t: 'MCQ', topic: 'nitrorx', q: 'Ethyl nitrite on reduction with Sn and HCl gives', o: ['ethylamine and water', 'ethanol and hydroxylamine hydrochloride', 'nitroethane', 'ethanal and ammonia'], a: 1, why: 'In a nitrite, C is joined to O, not N, so reduction breaks the O–N bond: C₂H₅–O–N=O + 4[H] → C₂H₅OH + NH₂OH (as its hydrochloride).' },
      { t: 'MCQ', topic: 'nitroprep', q: 'Nitration of nitrobenzene with fuming HNO₃ and conc. H₂SO₄ gives mainly', o: ['1,3-dinitrobenzene', '1,2-dinitrobenzene', '1,4-dinitrobenzene', '1,3,5-trinitrobenzene'], a: 0, why: '–NO₂ is a deactivating, meta-directing group, so the second –NO₂ enters the meta position.' },
      { t: 'MCQ', topic: 'nitroprep', q: 'The electrophile in the nitration of benzene is', o: ['NO⁺', 'NO₃⁻', 'NO₂⁻', 'NO₂⁺'], a: 3, why: 'Conc. H₂SO₄ protonates HNO₃, which loses water to give the nitronium ion: HNO₃ + 2H₂SO₄ ⇌ NO₂⁺ + H₃O⁺ + 2HSO₄⁻.' },
      { t: 'MCQ', topic: 'amines', q: 'Which of these is a secondary amine?', o: ['(CH₃)₃N', 'C₆H₅N(CH₃)₂', 'CH₃NHC₂H₅', '(CH₃)₃CNH₂'], a: 2, why: 'The class of an amine depends on the number of groups on N, not on the carbon. CH₃NHC₂H₅ has two groups on N. (CH₃)₃CNH₂ is a 1° amine.' },
      { t: 'MCQ', topic: 'amines', q: 'The C–N–C bond angle in trimethylamine is about', o: ['90°', '120°', '180°', '108°'], a: 3, why: 'N is sp³ hybridised with one lone pair, giving a pyramid; the lone pair squeezes the angle slightly below 109.5° to about 108°.' },
      { t: 'MCQ', topic: 'amprep', q: 'Aniline cannot be prepared by', o: ['Sn/HCl reduction of nitrobenzene', 'Hoffmann degradation of benzamide', 'Gabriel phthalimide synthesis', 'catalytic hydrogenation of nitrobenzene'], a: 2, why: 'Gabriel synthesis needs the phthalimide anion to displace a halide; aryl halides do not undergo this substitution.' },
      { t: 'MCQ', topic: 'amprep', q: 'Which of these does not undergo the Hoffmann degradation?', o: ['CH₃CONH₂', 'C₆H₅CONH₂', 'CH₃CH₂CONH₂', 'CH₃CONHCH₃'], a: 3, why: 'The reaction needs two H atoms on the amide N (one to form the N-bromoamide, one to lose as HBr). N-methylacetamide has only one.' },
      { t: 'MCQ', topic: 'amprep', q: 'In the Mendius reaction, R–C≡N reduced with sodium and ethanol gives', o: ['R–CH₂NH₂', 'R–NH–CH₃', 'R–COOH', 'R–CONH₂'], a: 0, why: 'R–C≡N + 4[H] → R–CH₂–NH₂, a 1° amine with one carbon more than R.' },
      { t: 'MCQ', topic: 'basic', q: 'The strongest base in aqueous solution is', o: ['(CH₃)₂NH', 'NH₃', 'CH₃NH₂', '(CH₃)₃N'], a: 0, why: 'In water the +I effect, solvation of the ammonium ion and crowding balance out to give 2° > 1° > 3° > NH₃ for the methylamines.' },
      { t: 'MCQ', topic: 'basic', q: 'The weakest base among these is', o: ['aniline', 'p-toluidine', 'p-nitroaniline', 'benzylamine'], a: 2, why: 'The –NO₂ group withdraws electron density from the ring and from the N lone pair, making p-nitroaniline a very weak base.' },
      { t: 'MCQ', topic: 'basic', q: 'In the gas phase the order of basic strength of the methylamines is', o: ['3° > 2° > 1° > NH₃', '2° > 1° > 3° > NH₃', '1° > 2° > 3° > NH₃', 'NH₃ > 1° > 2° > 3°'], a: 0, why: 'In the gas phase there is no solvation, so only the +I effect counts: more alkyl groups, stronger base.' },
      { t: 'MCQ', topic: 'amrx', q: 'Which amine does not undergo acetylation?', o: ['triethylamine', 'diethylamine', 'ethylamine', 'aniline'], a: 0, why: 'Acetylation replaces an H on N; triethylamine has no N–H.' },
      { t: 'MCQ', topic: 'amrx', q: 'Which compound gives the carbylamine test?', o: ['N-methylaniline', 'N,N-dimethylaniline', 'p-toluidine', 'triethylamine'], a: 2, why: 'Only 1° amines (aliphatic or aromatic) give an isocyanide with CHCl₃ and alcoholic KOH. p-Toluidine is a 1° aromatic amine.' },
      { t: 'MCQ', topic: 'amrx', q: 'Aniline shaken with benzoyl chloride in aqueous NaOH gives N-phenylbenzamide. This is called the', o: ['Hoffmann reaction', 'Schotten–Baumann reaction', 'Gattermann reaction', 'Mendius reaction'], a: 1, why: 'Benzoylation in aqueous alkali is the Schotten–Baumann reaction.' },
      { t: 'MCQ', topic: 'amrx', q: 'Aniline condenses with benzaldehyde to give', o: ['a Schiff’s base', 'an azo dye', 'an isocyanide', 'a benzamide'], a: 0, why: 'C₆H₅NH₂ + C₆H₅CHO → C₆H₅CH=NC₆H₅ + H₂O: an imine, called a Schiff’s base.' },
      { t: 'MCQ', topic: 'aniline', q: 'Aniline reacts with bromine water at room temperature to give', o: ['o-bromoaniline', 'p-bromoaniline', '2,4,6-tribromoaniline', 'm-bromoaniline'], a: 2, why: '–NH₂ activates the ring so strongly that all three ortho and para positions are substituted at once (white precipitate).' },
      { t: 'MCQ', topic: 'aniline', q: 'Aniline does not undergo Friedel–Crafts alkylation because', o: ['aniline is a strong acid', 'AlCl₃ bonds to the basic N, and the positive N deactivates the ring', 'the ring is too unreactive to begin with', 'aniline is insoluble in organic solvents'], a: 1, why: 'Aniline, a Lewis base, forms an adduct with the Lewis acid AlCl₃. The resulting N⁺ withdraws electrons and deactivates the ring.' },
      { t: 'MCQ', topic: 'diazo', q: 'Diazotisation of aniline is carried out at', o: ['273–278 K', '298–303 K', '323–333 K', '373 K'], a: 0, why: 'The diazonium salt decomposes above about 278 K (to phenol and N₂), so it is made in an ice bath.' },
      { t: 'MCQ', topic: 'diazo', q: 'Which amine gives a stable diazonium salt with NaNO₂ and HCl at 273 K?', o: ['benzylamine', 'ethylamine', 'aniline', 'N-methylaniline'], a: 2, why: 'Only a 1° aromatic amine does; the charge of ArN₂⁺ is spread over the ring. Benzylamine and ethylamine give N₂ and alcohols; N-methylaniline gives a nitrosamine.' },
      { t: 'MCQ', topic: 'diazrx', q: 'In the Gattermann reaction, benzenediazonium chloride is converted to chlorobenzene using', o: ['CuCl and HCl', 'copper powder and HCl', 'KI', 'H₃PO₂'], a: 1, why: 'Gattermann uses copper powder with HCl or HBr; the Sandmeyer reaction uses copper(I) salts.' },
      { t: 'MCQ', topic: 'diazrx', q: 'Fluorobenzene is obtained from benzenediazonium chloride by', o: ['warming with KF', 'heating with CuF₂', 'passing F₂ gas', 'adding HBF₄, then heating the dry salt'], a: 3, why: 'The Balz–Schiemann reaction: C₆H₅N₂⁺BF₄⁻ → C₆H₅F + N₂ + BF₃ on heating.' },
      { t: 'MCQ', topic: 'diazrx', q: 'Benzenediazonium chloride couples with phenol', o: ['at the ortho position in strong acid', 'at the meta position', 'at the para position in mildly alkaline solution', 'on the oxygen atom only'], a: 2, why: 'The phenoxide ion (mild alkali) is the reactive species; the weak diazonium electrophile attacks its para carbon, giving p-hydroxyazobenzene.' },
      { t: 'MCQ', topic: 'cyan', q: 'Bromoethane heated with ethanolic AgCN gives mainly', o: ['ethanol', 'ethylamine', 'ethyl cyanide', 'ethyl isocyanide'], a: 3, why: 'AgCN is largely covalent, so the attack is through the lone pair on N: C₂H₅Br + AgCN → C₂H₅NC + AgBr.' },
      { t: 'MCQ', topic: 'cyan', q: 'Methyl isocyanide on hydrolysis with dilute HCl gives', o: ['acetic acid and NH₄Cl', 'methylamine and formic acid', 'methanol and HCN', 'acetamide'], a: 1, why: 'CH₃NC + 2H₂O → CH₃NH₂ + HCOOH: the N stays on the methyl group, the terminal carbon becomes formic acid.' },
      { t: 'MCQ', topic: 'cyan', q: 'Ethyl acetate and acetonitrile react with sodamide in ether to give a β-ketonitrile. The reaction is the', o: ['Gomberg reaction', 'Nef reaction', 'Thorpe nitrile condensation', 'Levine and Hauser acetylation'], a: 3, why: 'CH₃COOC₂H₅ + CH₃CN → CH₃COCH₂CN + C₂H₅OH: the acetyl group is put on the α-carbon of the nitrile.' },
      { t: 'MCQ', topic: 'convert', q: 'Ammonium benzoate is heated with P₂O₅ to give A; A is reduced with Na/C₂H₅OH to B; B reacts with NaNO₂ and HCl to give C. C is', o: ['benzyl alcohol', 'phenol', 'benzoic acid', 'aniline'], a: 0, why: 'A = C₆H₅CN, B = C₆H₅CH₂NH₂ (an aliphatic-type 1° amine), C = C₆H₅CH₂OH with loss of N₂.' },
      { t: 'AR', topic: 'basic', as: 'Aniline is a weaker base than ammonia.', re: 'The lone pair on the nitrogen of aniline is delocalised over the benzene ring.', a: 0, why: 'Both are true, and the delocalisation of the lone pair (resonance) is exactly why it is less available for a proton.' },
      { t: 'AR', topic: 'diazo', as: 'Aryl diazonium salts are more stable than alkyl diazonium salts.', re: 'Diazonium salts are ionic and dissolve readily in water.', a: 1, why: 'Both statements are true, but the stability comes from resonance delocalisation of the positive charge into the ring, not from solubility.' },
      { t: 'AR', topic: 'amprep', as: 'Gabriel phthalimide synthesis gives pure primary amines.', re: 'Aryl halides react readily with potassium phthalimide.', a: 2, why: 'The assertion is true: only one alkyl group can be put on the phthalimide N. The reason is false: aryl halides do not undergo this nucleophilic substitution, which is why aniline cannot be made this way.' },
      { t: 'AR', topic: 'cyan', as: 'Alkyl isocyanides are hydrolysed by aqueous NaOH to amines and sodium formate.', re: 'Alkyl isocyanides are hydrolysed by dilute mineral acids to primary amines and formic acid.', a: 3, why: 'Isocyanides are not attacked by alkalis, so the assertion is false. Acid hydrolysis, RNC + 2H₂O → RNH₂ + HCOOH, is correct.' },

      { t: 'SA', m: 2, topic: 'nitro', q: 'Nitroalkanes with an α-hydrogen dissolve in NaOH. Explain, using nitroethane.', sol: '<p>The –NO₂ group strongly withdraws electrons, so an α-hydrogen is acidic. Nitroethane shows tautomerism with its aci-nitro form (nitronic acid): CH₃CH₂–NO₂ ⇌ CH₃CH=N(O)OH. In NaOH the H is removed and a soluble sodium salt of the aci form, CH₃CH=NO₂⁻Na⁺, forms, stabilised by resonance.</p>' },
      { t: 'SA', m: 2, topic: 'nitrorx', q: 'What happens when nitrobenzene is reduced with zinc dust and aqueous ammonium chloride? Give the equation.', sol: '<p>In this neutral medium the reduction stops at N-phenylhydroxylamine: C₆H₅NO₂ + 4[H] → C₆H₅NHOH + H₂O. (In acid it would go on to aniline.)</p>' },
      { t: 'SA', m: 2, topic: 'amprep', q: 'Write the equations of the Gabriel phthalimide synthesis of ethylamine.', sol: '<p>(1) Phthalimide + alcoholic KOH → potassium phthalimide + H₂O.<br>(2) Potassium phthalimide + C₂H₅I → N-ethylphthalimide + KI.<br>(3) N-ethylphthalimide + 2H₂O (acid or alkaline hydrolysis) → phthalic acid + C₂H₅NH₂.</p>' },
      { t: 'SA', m: 2, topic: 'basic', q: 'Trimethylamine is a weaker base than dimethylamine in water, though it has more alkyl groups. Why?', sol: '<p>In water the ammonium ion is stabilised by hydrogen bonding with water. (CH₃)₂NH₂⁺ has two N–H to bond with water, (CH₃)₃NH⁺ only one, and its three methyl groups also crowd out water and H⁺. Weaker solvation outweighs the extra +I effect, so trimethylamine is the weaker base.</p>' },
      { t: 'SA', m: 2, topic: 'amrx', q: 'What is the carbylamine reaction? Why is it used as a test?', sol: '<p>A 1° amine warmed with chloroform and alcoholic KOH gives an isocyanide with an offensive smell: C₆H₅NH₂ + CHCl₃ + 3KOH → C₆H₅NC + 3KCl + 3H₂O. 2° and 3° amines do not react, so the smell shows the amine is primary.</p>' },
      { t: 'SA', m: 2, topic: 'diazrx', q: 'Write a note on the Gomberg reaction.', sol: '<p>Benzenediazonium chloride treated with benzene in the presence of NaOH gives biphenyl, the –N₂⁺ group being replaced by an aryl group: C₆H₅N₂⁺Cl⁻ + C₆H₆ + NaOH → C₆H₅–C₆H₅ + N₂ + NaCl + H₂O.</p>' },
      { t: 'SA', m: 2, topic: 'cyan', q: 'Why does an alkyl halide give mainly an isocyanide with silver cyanide?', sol: '<p>Silver cyanide is mainly covalent (Ag–C≡N). Its carbon is already bonded to silver, so the free lone pair available is on nitrogen, and the alkyl group bonds to N: C₂H₅Br + AgCN → C₂H₅NC + AgBr. Ionic KCN gives free CN⁻, which attacks through carbon.</p>' },
      { t: 'SA', m: 2, topic: 'aniline', q: 'Why is aniline acetylated before it is nitrated?', sol: '<p>Direct nitration oxidises aniline to tars, and in the acid much of it becomes the anilinium ion, which gives m-nitroaniline. The –NHCOCH₃ group resists oxidation, is not protonated and is a moderate o,p-director, so p-nitroacetanilide forms; hydrolysis then gives p-nitroaniline.</p>' },

      { t: 'SA', m: 3, topic: 'nitrorx', q: 'How do 1°, 2° and 3° nitroalkanes behave with nitrous acid? How does this help to tell them apart?', sol: '<p>1° nitroalkane: its α-carbon has two H atoms, so it forms a nitrolic acid, R–C(=NOH)–NO₂, which dissolves in NaOH giving a <b>red</b> solution.</p><p>2° nitroalkane: one α-H; it forms a pseudonitrole, R₂C(NO)–NO₂, which gives a <b>blue</b> colour.</p><p>3° nitroalkane: no α-H, so <b>no reaction</b> and no colour.</p><p>Red, blue or nothing therefore identifies the class.</p>' },
      { t: 'SA', m: 3, topic: 'amprep', q: 'Explain the Hoffmann degradation with an example. Why is it called a degradation?', sol: '<p>A 1° amide warmed with bromine and aqueous KOH gives a 1° amine with one carbon fewer: CH₃CONH₂ + Br₂ + 4KOH → CH₃NH₂ + K₂CO₃ + 2KBr + 2H₂O.</p><p>Steps: the N-bromoamide (CH₃CONHBr) forms; the base removes the second N–H and Br⁻ leaves; the alkyl group migrates from C to N, giving methyl isocyanate (CH₃N=C=O), which is hydrolysed to CH₃NH₂ and CO₂ (as carbonate).</p><p>The chain is shortened by one carbon, hence “degradation”.</p>' },
      { t: 'SA', m: 3, topic: 'amrx', q: 'How do ethylamine, diethylamine and triethylamine react with nitrous acid?', sol: '<p>Ethylamine (1°): N₂ is given off and ethanol forms: C₂H₅NH₂ + HNO₂ → C₂H₅OH + N₂ + H₂O.</p><p>Diethylamine (2°): a yellow oily N-nitrosamine forms: (C₂H₅)₂NH + HNO₂ → (C₂H₅)₂N–N=O + H₂O.</p><p>Triethylamine (3°): it only forms a soluble salt, triethylammonium nitrite: (C₂H₅)₃N + HNO₂ → [(C₂H₅)₃NH]⁺NO₂⁻.</p>' },
      { t: 'SA', m: 3, topic: 'diazrx', q: 'Compare the Sandmeyer and Gattermann reactions with equations.', sol: '<p><b>Sandmeyer</b>: the cold diazonium solution is treated with a copper(I) salt in the matching acid: CuCl/HCl gives C₆H₅Cl; CuBr/HBr gives C₆H₅Br; CuCN/KCN gives C₆H₅CN. For example C₆H₅N₂⁺Cl⁻ → C₆H₅Cl + N₂ (CuCl, HCl).</p><p><b>Gattermann</b>: copper powder with HCl or HBr is used instead: C₆H₅N₂⁺Cl⁻ → C₆H₅Cl + N₂ (Cu, HCl).</p><p>Sandmeyer gives better yields and also gives benzonitrile.</p>' },
      { t: 'SA', m: 3, topic: 'cyan', q: 'Give three differences between alkyl cyanides and alkyl isocyanides, with equations where possible.', sol: '<p>(1) <b>Hydrolysis</b>: CH₃CN + 2H₂O + HCl → CH₃COOH + NH₄Cl (acid or alkali); CH₃NC + 2H₂O → CH₃NH₂ + HCOOH (dilute acid only).</p><p>(2) <b>Reduction</b>: CH₃CN + 4[H] → CH₃CH₂NH₂ (1° amine); CH₃NC + 4[H] → CH₃NHCH₃ (2° amine).</p><p>(3) <b>Smell, toxicity and boiling point</b>: cyanides smell pleasant and boil higher (more polar); isocyanides smell offensive, are far more poisonous and boil lower. On heating, isocyanides rearrange to cyanides.</p>' },
      { t: 'SA', m: 3, topic: 'convert', q: 'Identify A, B and C: nitrobenzene →(Fe/HCl, then NaOH) A →(NaNO₂/HCl, 273 K) B →(CuCN) C.', sol: '<p>A: aniline, C₆H₅NO₂ + 6[H] → C₆H₅NH₂ + 2H₂O.</p><p>B: benzenediazonium chloride, C₆H₅NH₂ + NaNO₂ + 2HCl → C₆H₅N₂⁺Cl⁻ + NaCl + 2H₂O.</p><p>C: benzonitrile (Sandmeyer), C₆H₅N₂⁺Cl⁻ + CuCN → C₆H₅CN + N₂ + CuCl.</p>' },

      { t: 'SA', m: 5, topic: 'nitrorx', q: 'Explain the reduction of nitrobenzene in acidic, neutral and alkaline media, and by electrolysis, with equations.', sol: '<p><b>Acidic medium</b> (Sn/HCl or Fe/HCl, then NaOH): complete reduction to aniline: C₆H₅NO₂ + 6[H] → C₆H₅NH₂ + 2H₂O. Catalytic hydrogenation (H₂, Ni or Pt) gives the same product.</p><p><b>Neutral medium</b> (Zn dust + aqueous NH₄Cl): C₆H₅NO₂ + 4[H] → C₆H₅NHOH + H₂O (N-phenylhydroxylamine).</p><p><b>Alkaline medium</b>: the intermediates nitrosobenzene and N-phenylhydroxylamine join to give bimolecular products. Na₃AsO₃ or glucose in NaOH: 2C₆H₅NO₂ + 6[H] → C₆H₅N(O)=NC₆H₅ + 3H₂O (azoxybenzene). Zn/NaOH in methanol: 2C₆H₅NO₂ + 8[H] → C₆H₅N=NC₆H₅ + 4H₂O (azobenzene). Zn/NaOH in excess: 2C₆H₅NO₂ + 10[H] → C₆H₅NH–NHC₆H₅ + 4H₂O (hydrazobenzene).</p><p><b>Electrolytic reduction</b>: in weakly acidic solution, aniline; in conc. H₂SO₄ the N-phenylhydroxylamine first formed rearranges to p-aminophenol.</p><p><b>Selective reduction</b>: (NH₄)₂S reduces only one –NO₂ of m-dinitrobenzene, giving m-nitroaniline.</p>' },
      { t: 'SA', m: 5, topic: 'basic', q: 'Discuss the basic character of amines: why they are basic, the order in the gas phase and in water, and why aniline is a weaker base than ammonia.', sol: '<p><b>Why basic</b>: the N atom has a lone pair that accepts a proton: RNH₂ + H₂O ⇌ RNH₃⁺ + OH⁻. Strength is measured by $K_b$ or $pK_b = -\\log K_b$; smaller pKb, stronger base. Amines form salts with acids: RNH₂ + HCl → RNH₃⁺Cl⁻.</p><p><b>Inductive effect</b>: alkyl groups release electrons (+I), making the lone pair more available and stabilising RNH₃⁺. So aliphatic amines are stronger bases than NH₃. In the <b>gas phase</b>, where only this acts: 3° > 2° > 1° > NH₃.</p><p><b>In water</b>, solvation by hydrogen bonding stabilises the ammonium ion, most for RNH₃⁺ (three N–H), least for R₃NH⁺ (one N–H); bulky groups also hinder solvation. The result: (CH₃)₂NH > CH₃NH₂ > (CH₃)₃N > NH₃ and (C₂H₅)₂NH > (C₂H₅)₃N > C₂H₅NH₂ > NH₃.</p><p><b>Aniline</b> (pKb 9.38 against 4.74 for NH₃): the lone pair is delocalised into the ring (five resonance structures), so it is less available, and aniline loses this resonance stabilisation on protonation, since the anilinium ion has none. Electron-donating ring groups raise, and electron-withdrawing groups lower, the basicity: p-toluidine > aniline > p-nitroaniline.</p>' },
      { t: 'SA', m: 5, topic: 'amrx', q: 'How will you distinguish primary, secondary and tertiary amines? Give three tests with equations.', sol: '<p><b>1. Nitrous acid</b> (NaNO₂ + HCl, cold). 1° aliphatic: N₂ gas and an alcohol, C₂H₅NH₂ + HNO₂ → C₂H₅OH + N₂ + H₂O (1° aromatic at 273 K gives a diazonium salt that couples with β-naphthol to an orange-red dye). 2°: yellow oily nitrosamine, (C₂H₅)₂NH + HNO₂ → (C₂H₅)₂N–N=O + H₂O, which gives Liebermann’s nitroso test. 3° aliphatic: soluble salt, (CH₃)₃N + HNO₂ → [(CH₃)₃NH]⁺NO₂⁻.</p><p><b>2. Carbylamine test</b>: only a 1° amine gives a foul-smelling isocyanide: RNH₂ + CHCl₃ + 3KOH → RNC + 3KCl + 3H₂O.</p><p><b>3. Hinsberg test</b> (C₆H₅SO₂Cl + KOH): 1° gives C₆H₅SO₂NHR, soluble in KOH (acidic N–H); 2° gives C₆H₅SO₂NR₂, insoluble in KOH; 3° does not react.</p><p>Also: acetyl chloride acylates 1° and 2° but not 3° amines; the mustard oil reaction (CS₂, then HgCl₂) is given only by 1° amines.</p>' },
      { t: 'SA', m: 5, topic: 'diazrx', q: 'How is benzenediazonium chloride prepared? Give any four of its reactions with equations.', sol: '<p><b>Preparation</b>: aniline in excess dilute HCl is cooled to 273–278 K and ice-cold NaNO₂ solution is added slowly: C₆H₅NH₂ + NaNO₂ + 2HCl → C₆H₅N₂⁺Cl⁻ + NaCl + 2H₂O. The cold solution is used at once.</p><p><b>Reactions</b>:</p><ol><li>With H₃PO₂: C₆H₅N₂⁺Cl⁻ + H₃PO₂ + H₂O → C₆H₆ + N₂ + H₃PO₃ + HCl.</li><li>Sandmeyer: C₆H₅N₂⁺Cl⁻ + CuCN → C₆H₅CN + N₂ + CuCl.</li><li>With KI: C₆H₅N₂⁺Cl⁻ + KI → C₆H₅I + N₂ + KCl.</li><li>With warm water: C₆H₅N₂⁺Cl⁻ + H₂O → C₆H₅OH + N₂ + HCl.</li><li>Coupling with phenol in NaOH at 273 K: C₆H₅N₂⁺Cl⁻ + C₆H₅OH + NaOH → p-HO–C₆H₄–N=N–C₆H₅ + NaCl + H₂O (orange dye).</li></ol>' },
      { t: 'SA', m: 5, topic: 'amprep', q: 'Describe any five methods of preparing amines with equations.', sol: '<ol><li><b>Reduction of nitro compounds</b>: C₆H₅NO₂ + 6[H] → C₆H₅NH₂ + 2H₂O (Sn/HCl, then NaOH; or H₂/Ni).</li><li><b>Gabriel phthalimide synthesis</b>: potassium phthalimide + R–X → N-alkylphthalimide, which on hydrolysis gives R–NH₂ and phthalic acid. Gives pure 1° aliphatic amines.</li><li><b>Hoffmann degradation</b>: RCONH₂ + Br₂ + 4KOH → RNH₂ + K₂CO₃ + 2KBr + 2H₂O (one carbon fewer).</li><li><b>Reduction of nitriles (Mendius)</b>: R–C≡N + 4[H] → R–CH₂NH₂ (Na/C₂H₅OH, or LiAlH₄); one carbon more.</li><li><b>Reduction of amides</b>: RCONH₂ + 4[H] → RCH₂NH₂ + H₂O (LiAlH₄), same number of carbons.</li><li><b>Ammonolysis of alkyl halides</b>: R–X + NH₃ → R–NH₂ + HX; with excess R–X, 2° and 3° amines and a quaternary salt also form.</li></ol>' }
    ],
    cards: [
      ['Tautomer of nitromethane', 'aci-nitro form (nitronic acid), CH₂=N(O)OH'],
      ['Nitrobenzene + Sn/HCl', 'aniline (after NaOH)'],
      ['Nitrobenzene + Zn/NH₄Cl', 'N-phenylhydroxylamine'],
      ['Nitrobenzene + Zn/NaOH in methanol', 'azobenzene'],
      ['Selective reduction of m-dinitrobenzene', '(NH₄)₂S → m-nitroaniline'],
      ['Nitrous acid on 1°, 2°, 3° nitroalkanes', 'nitrolic acid (red), pseudonitrole (blue), no reaction'],
      ['Gabriel synthesis gives', 'pure 1° aliphatic amines; not aniline'],
      ['Hoffmann degradation', 'RCONH₂ + Br₂ + 4KOH → RNH₂ + K₂CO₃ + 2KBr + 2H₂O'],
      ['Mendius reaction', 'R–CN + Na/C₂H₅OH → R–CH₂NH₂'],
      ['Basicity of methylamines in water', '2° > 1° > 3° > NH₃'],
      ['Basicity in the gas phase', '3° > 2° > 1° > NH₃'],
      ['pKb of NH₃ and aniline', '4.74 and 9.38'],
      ['Carbylamine test', 'CHCl₃ + alc. KOH; foul isocyanide; 1° amines only'],
      ['Schotten–Baumann reaction', 'aniline + C₆H₅COCl in aq. NaOH → N-phenylbenzamide'],
      ['Nitrous acid with 2° amines', 'yellow oily N-nitrosamine (Liebermann’s test)'],
      ['Aniline + bromine water', '2,4,6-tribromoaniline, white precipitate'],
      ['Why m-nitroaniline in nitration', 'the anilinium ion, –NH₃⁺, directs meta'],
      ['Sulphonation of aniline', 'anilinium hydrogen sulphate, 453–473 K → sulphanilic acid'],
      ['Diazotisation', 'NaNO₂ + HCl, 273–278 K'],
      ['Sandmeyer vs Gattermann', 'Cu(I) salts vs Cu powder with HX'],
      ['Balz–Schiemann reaction', 'ArN₂⁺BF₄⁻, heat → ArF + N₂ + BF₃'],
      ['ArN₂⁺ + H₃PO₂', 'benzene (–N₂⁺ replaced by H)'],
      ['Gomberg reaction', 'ArN₂⁺ + C₆H₆ + NaOH → biphenyl'],
      ['Coupling with phenol', 'mildly alkaline, para: p-hydroxyazobenzene (orange)'],
      ['R–X + KCN vs R–X + AgCN', 'cyanide vs isocyanide'],
      ['Hydrolysis of CH₃NC', 'CH₃NH₂ + HCOOH (acid only)'],
      ['Thorpe nitrile condensation', '2 R–CH₂CN, Na → iminonitrile'],
      ['Levine and Hauser acetylation', 'ester + nitrile, NaNH₂ → β-ketonitrile']
    ],
    exam: {
      intro: 'Organic Nitrogen Compounds is a reaction-heavy unit. It supplies many one-mark questions (products, named reactions, basic strength orders), short notes on named reactions for Part II and Part III, and a reliable 5-mark either-or on the reduction of nitrobenzene, the basic strength of amines, distinguishing amines, or diazonium salt chemistry. “Identify A, B, C” chains from this unit are common in Part III and Part IV.',
      steps: [
        'Make one page of named reactions (Gabriel, Hoffmann, Mendius, Schotten–Baumann, carbylamine, mustard oil, Sandmeyer, Gattermann, Balz–Schiemann, Gomberg, coupling, Nef, Thorpe, Levine–Hauser) with reagent, condition and one equation each.',
        'Learn the reduction of nitrobenzene as a ladder: nitroso, hydroxylamine, aniline in acid; azoxy, azo, hydrazo in alkali; and which reagent stops where.',
        'For basic strength, learn the three factors (+I, solvation, crowding) and the two water orders word for word; then the resonance of aniline with the five structures.',
        'For every test, write the observation as well as the equation: N₂ gas, yellow oil, foul smell, orange dye, red or blue colour.',
        'Practise conversions by counting carbons: KCN adds one, Hoffmann removes one; nitro → amine → diazonium → product is the aromatic backbone.'
      ],
      present: [
        'Write every reaction as a balanced equation with the reagent and condition over or after the arrow (273–278 K, alcoholic KOH, Br₂/KOH).',
        'Name every compound you identify, both common and IUPAC names where you know them (aniline, benzenamine).',
        'In mechanism answers, number the steps and name each intermediate (N-bromoamide, isocyanate, nitrosonium ion, dichlorocarbene).',
        'Draw the resonance structures of aniline or of the benzenediazonium ion when the question asks why; one clear diagram earns marks.'
      ],
      traps: [
        'Writing that 1° aliphatic amines give stable diazonium salts, or that benzylamine diazotises like aniline.',
        'Saying aniline can be made by Gabriel synthesis, or that a 2° amide undergoes Hoffmann degradation.',
        'Mixing up the products of cyanide and isocyanide on hydrolysis (acid vs amine + formic acid) and on reduction (1° vs 2° amine).',
        'Writing p-bromoaniline as the product of aniline and bromine water.',
        'Giving the gas-phase order of basic strength when the question asks about aqueous solution.',
        'Using CuCl₂ for the Sandmeyer reaction, or KF for fluorobenzene.'
      ],
      plan: [
        ['Day 1', 'Nitro compounds: naming, tautomerism, preparation and all reductions; do the nitrobenzene reduction sort and the balance lab.'],
        ['Day 2', 'Amines: naming, preparation (Gabriel, Hoffmann, Mendius), basic strength with the ladder lab and the pKb calculator.'],
        ['Day 3', 'Reactions of amines, tests, electrophilic substitution in aniline; do the amine identification sort and the conversion order lab.'],
        ['Day 4', 'Diazonium salts and cyanides/isocyanides; do the reagent-to-product sort, then all practice questions and the memory cards.']
      ]
    }
  };
})();
