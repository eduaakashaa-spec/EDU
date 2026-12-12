/* Chemistry Studio (TN Class 12), Unit 8: Ionic Equilibrium (Volume 2). Data for tnchemistry12_core.js. */
(function () {
  'use strict';
  var SUP = { '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹', '-': '⁻' };
  function fm(x, d) { var p = Math.pow(10, d == null ? 2 : d), v = Math.round(x * p) / p; if (v === 0) v = 0; return String(v).replace('-', '−'); }
  function sup(n) { return String(n).split('').map(function (c) { return SUP[c] || c; }).join(''); }
  function sci(x, d) { if (x === 0) return '0'; var e = Math.floor(Math.log(Math.abs(x)) / Math.LN10), m = x / Math.pow(10, e); if (Math.abs(+m.toFixed(d == null ? 2 : d)) >= 10) { m /= 10; e += 1; } return e === 0 ? fm(m, d == null ? 2 : d) : fm(m, d == null ? 2 : d) + ' × 10' + sup(e); }
  function lg(x) { return Math.log(x) / Math.LN10; }
  function cs(c) { return c >= 0.001 ? fm(c, 4) : sci(c, 2); }   /* a concentration as a decimal, or in powers of ten when very small */
  var KW = 1e-14;

  /* drawing helpers (brand palette) */
  var INK = '#071A44', NAVY = '#0E3A8A', OR = '#FF6B0A', MUT = '#5A6278', GRN = '#1F8B5C', RED = '#C23A3A', LINE = '#E8DFC8';
  var F = 'font-family="Plus Jakarta Sans, sans-serif"';
  function frame(w, h) { return '<svg viewBox="0 0 ' + w + ' ' + h + '" xmlns="http://www.w3.org/2000/svg" ' + F + ' font-size="12"><rect x="1" y="1" width="' + (w - 2) + '" height="' + (h - 2) + '" rx="12" fill="#FFFDF7" stroke="' + LINE + '"/>'; }
  function ln(x1, y1, x2, y2, c, w, dash) { return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + (c || INK) + '" stroke-width="' + (w || 2) + '"' + (dash ? ' stroke-dasharray="' + dash + '"' : '') + '/>'; }
  function tx(x, y, s, o) { o = o || {}; return '<text x="' + x + '" y="' + y + '"' + (o.mid ? ' text-anchor="middle"' : '') + (o.end ? ' text-anchor="end"' : '') + (o.b ? ' font-weight="700"' : '') + ' fill="' + (o.c || INK) + '"' + (o.fs ? ' font-size="' + o.fs + '"' : '') + '>' + s + '</text>'; }
  function arr(x1, y1, x2, y2, c, w) {
    var a = Math.atan2(y2 - y1, x2 - x1), h = 8, p1 = (x2 - h * Math.cos(a - 0.45)).toFixed(1) + ',' + (y2 - h * Math.sin(a - 0.45)).toFixed(1), p2 = (x2 - h * Math.cos(a + 0.45)).toFixed(1) + ',' + (y2 - h * Math.sin(a + 0.45)).toFixed(1);
    return ln(x1, y1, x2, y2, c, w) + '<polygon points="' + x2 + ',' + y2 + ' ' + p1 + ' ' + p2 + '" fill="' + (c || INK) + '"/>';
  }
  function box(x, y, w, h, fill, stroke) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="10" fill="' + (fill || '#fff') + '" stroke="' + (stroke || LINE) + '" stroke-width="1.5"/>'; }
  function bracket(x1, x2, y, dy, c) { return '<polyline points="' + x1 + ',' + y + ' ' + x1 + ',' + (y + dy) + ' ' + x2 + ',' + (y + dy) + ' ' + x2 + ',' + y + '" fill="none" stroke="' + c + '" stroke-width="2"/>'; }
  function atom(x, y, s, c) { return tx(x, y + 5, s, { mid: 1, b: 1, c: c || INK, fs: 14 }); }
  function dot(x, y, c) { return '<circle cx="' + x + '" cy="' + y + '" r="2.4" fill="' + (c || OR) + '"/>'; }

  /* 1. Brønsted-Lowry conjugate pairs in two reactions */
  var FIG_CONJ = (function () {
    var s = frame(600, 330), X = [80, 140, 200, 290, 380, 445, 510];
    function row(y, sp, lab, p1, p2, t1, t2) {
      var r = '';
      sp.forEach(function (v, i) { r += tx(X[i], y, v, { mid: 1, b: 1, fs: 16 }); });
      lab.forEach(function (v, i) { if (v) r += tx(X[[0, 2, 4, 6][i]], y + 20, v, { mid: 1, c: MUT, fs: 11 }); });
      r += bracket(X[p1[0]], X[p1[1]], y - 24, -16, OR) + tx((X[p1[0]] + X[p1[1]]) / 2, y - 46, t1, { mid: 1, c: OR, b: 1, fs: 11 });
      r += bracket(X[p2[0]], X[p2[1]], y + 30, 16, NAVY) + tx((X[p2[0]] + X[p2[1]]) / 2, y + 62, t2, { mid: 1, c: NAVY, b: 1, fs: 11 });
      return r;
    }
    s += row(92, ['HCl', '+', 'H₂O', '⇌', 'H₃O⁺', '+', 'Cl⁻'], ['acid₁', 'base₂', 'acid₂', 'base₁'], [0, 6], [2, 4], 'conjugate pair 1: HCl / Cl⁻ (differ by one H⁺)', 'conjugate pair 2: H₃O⁺ / H₂O');
    s += row(246, ['NH₃', '+', 'H₂O', '⇌', 'NH₄⁺', '+', 'OH⁻'], ['base₁', 'acid₂', 'acid₁', 'base₂'], [0, 4], [2, 6], 'conjugate pair 1: NH₄⁺ / NH₃', 'conjugate pair 2: H₂O / OH⁻');
    s += tx(300, 168, 'H₂O is a base towards HCl but an acid towards NH₃: it is amphiprotic.', { mid: 1, c: GRN, b: 1, fs: 12 });
    return s + '</svg>';
  })();

  /* 2. BF₃ + NH₃: Lewis base gives its lone pair to the Lewis acid */
  var FIG_LEWIS = (function () {
    var s = frame(600, 250);
    /* NH3: pyramidal, lone pair on top */
    s += ln(90, 120, 62, 150, INK, 2) + ln(90, 120, 90, 158, INK, 2) + ln(90, 120, 118, 150, INK, 2);
    s += '<circle cx="90" cy="120" r="12" fill="#FFFDF7"/>' + atom(90, 120, 'N', NAVY) + atom(58, 156, 'H') + atom(90, 166, 'H') + atom(122, 156, 'H');
    s += dot(85, 100) + dot(95, 100) + tx(90, 84, 'lone pair', { mid: 1, c: OR, fs: 11 });
    s += tx(160, 126, '+', { mid: 1, b: 1, fs: 18 });
    /* BF3: trigonal planar */
    s += ln(240, 120, 240, 82, INK, 2) + ln(240, 120, 208, 140, INK, 2) + ln(240, 120, 272, 140, INK, 2);
    s += '<circle cx="240" cy="120" r="12" fill="#FFFDF7"/>' + atom(240, 120, 'B', OR) + atom(240, 76, 'F') + atom(202, 146, 'F') + atom(278, 146, 'F');
    s += tx(286, 112, 'empty 2p', { c: OR, fs: 11 });
    s += arr(318, 120, 360, 120, INK, 2.2);
    /* adduct H3N→BF3 */
    s += ln(420, 120, 394, 96, INK, 2) + ln(420, 120, 384, 124, INK, 2) + ln(420, 120, 394, 148, INK, 2);
    s += ln(510, 120, 536, 96, INK, 2) + ln(510, 120, 546, 124, INK, 2) + ln(510, 120, 536, 148, INK, 2);
    s += '<circle cx="420" cy="120" r="12" fill="#FFFDF7"/><circle cx="510" cy="120" r="12" fill="#FFFDF7"/>';
    s += atom(420, 120, 'N', NAVY) + atom(510, 120, 'B', OR) + atom(388, 92, 'H') + atom(374, 124, 'H') + atom(388, 154, 'H') + atom(542, 92, 'F') + atom(556, 124, 'F') + atom(542, 154, 'F');
    s += arr(433, 120, 496, 120, OR, 2.4) + tx(465, 110, 'coordinate bond', { mid: 1, c: OR, fs: 11 });
    s += tx(90, 196, 'NH₃: Lewis base', { mid: 1, b: 1, c: NAVY }) + tx(90, 212, '(donates the pair)', { mid: 1, c: MUT, fs: 11 });
    s += tx(240, 196, 'BF₃: Lewis acid', { mid: 1, b: 1, c: OR }) + tx(240, 212, '(accepts the pair; sp², planar)', { mid: 1, c: MUT, fs: 11 });
    s += tx(468, 196, 'adduct H₃N→BF₃', { mid: 1, b: 1 }) + tx(468, 212, 'B is now sp³, tetrahedral', { mid: 1, c: MUT, fs: 11 });
    s += tx(300, 238, 'The arrow of the coordinate bond points from the donor (N) to the acceptor (B).', { mid: 1, c: MUT, fs: 11 });
    s += tx(300, 30, 'Lewis acid-base reaction: no proton moves, an electron pair is shared', { mid: 1, b: 1, c: NAVY, fs: 13 });
    return s + '</svg>';
  })();

  /* 3. Relative strength of conjugate acid-base pairs */
  var FIG_LADDER = (function () {
    var rows = [['HClO₄', 'ClO₄⁻', ''], ['HCl', 'Cl⁻', ''], ['H₂SO₄', 'HSO₄⁻', ''], ['HNO₃', 'NO₃⁻', ''], ['H₃O⁺', 'H₂O', ''], ['HSO₄⁻', 'SO₄²⁻', '1.99'], ['HF', 'F⁻', '3.17'], ['CH₃COOH', 'CH₃COO⁻', '4.74'], ['H₂CO₃', 'HCO₃⁻', '6.35'], ['NH₄⁺', 'NH₃', '9.25'], ['HCO₃⁻', 'CO₃²⁻', '10.33'], ['H₂O', 'OH⁻', '']];
    var y0 = 74, dy = 21, s = frame(600, 360);
    s += tx(300, 26, 'The stronger the acid, the weaker its conjugate base', { mid: 1, b: 1, c: NAVY, fs: 13 });
    s += tx(220, 58, 'Acid', { mid: 1, b: 1 }) + tx(380, 58, 'Conjugate base', { mid: 1, b: 1 }) + tx(470, 58, 'pKₐ (25 °C)', { mid: 1, b: 1, c: MUT, fs: 11 });
    s += '<rect x="140" y="' + (y0 - 14) + '" width="300" height="' + (4 * dy) + '" fill="rgba(194,58,58,.08)"/>';
    rows.forEach(function (r, i) {
      var y = y0 + i * dy;
      s += tx(220, y, r[0], { mid: 1, b: 1, c: i < 4 ? RED : INK }) + tx(300, y, '⇌ H⁺ +', { mid: 1, c: MUT, fs: 11 }) + tx(380, y, r[1], { mid: 1, b: 1, c: i > 9 ? NAVY : INK });
      if (r[2]) s += tx(470, y, r[2], { mid: 1, c: MUT, fs: 11 });
    });
    s += arr(110, y0 + 11 * dy, 110, y0 - 6, RED, 2.5) + tx(98, 200, 'acid strength increases', { c: RED, b: 1, fs: 11, end: 1 });
    s += arr(520, y0 - 6, 520, y0 + 11 * dy, NAVY, 2.5) + tx(530, 200, 'base strength', { c: NAVY, b: 1, fs: 11 }) + tx(530, 214, 'increases', { c: NAVY, b: 1, fs: 11 });
    s += tx(300, y0 + 12 * dy + 6, 'Shaded rows: strong acids, fully ionised in water; their conjugate bases (ClO₄⁻, Cl⁻, NO₃⁻) are negligibly basic.', { mid: 1, c: MUT, fs: 11 });
    s += tx(300, y0 + 12 * dy + 22, 'For any conjugate pair in water, Kₐ × K_b = K_w, so pKₐ + pK_b = 14 at 25 °C.', { mid: 1, c: MUT, fs: 11 });
    return s + '</svg>';
  })();

  /* 4. The pH scale with everyday solutions */
  var FIG_PH = (function () {
    var s = frame(620, 240), x0 = 40, k = 38, yb = 100;
    s += '<defs><linearGradient id="u8ph" x1="0" x2="1"><stop offset="0" stop-color="#C23A3A"/><stop offset=".3" stop-color="#FF6B0A"/><stop offset=".5" stop-color="#1F8B5C"/><stop offset=".75" stop-color="#2E6BD1"/><stop offset="1" stop-color="#0E3A8A"/></linearGradient></defs>';
    s += '<rect x="' + x0 + '" y="' + yb + '" width="' + (14 * k) + '" height="30" rx="6" fill="url(#u8ph)"/>';
    for (var i = 0; i <= 14; i++) s += tx(x0 + i * k + (i === 0 ? 8 : i === 14 ? -10 : 0), yb + 20, String(i), { mid: 1, b: 1, c: '#fff', fs: 12 });
    var lab = [[1.5, 'Gastric juice ≈ 1.5', 80], [5, 'Black coffee ≈ 5', 80], [7.4, 'Blood 7.35 to 7.45', 60], [10.5, 'Milk of magnesia ≈ 10.5', 80], [14, '1 M NaOH: 14', 60],
      [2.9, 'Vinegar ≈ 2.9', 160], [7, 'Pure water 7', 160], [8.1, 'Sea water ≈ 8.1', 180], [11.5, 'Household ammonia ≈ 11.5', 160]];
    lab.forEach(function (l) {
      var x = x0 + l[0] * k, up = l[2] < yb, anchor = l[0] === 14 ? { end: 1 } : { mid: 1 };
      s += ln(x, up ? l[2] + 4 : yb + 30, x, up ? yb : l[2] - 12, MUT, 1, '3 3');
      anchor.c = INK; anchor.fs = 11; s += tx(x, l[2], l[1], anchor);
    });
    s += tx(x0, 212, '← more acidic: [H₃O⁺] rises ten times per pH unit', { c: RED, b: 1, fs: 11 }) + tx(x0 + 14 * k, 212, 'more basic →', { end: 1, c: NAVY, b: 1, fs: 11 });
    s += tx(310, 30, 'pH = −log₁₀[H₃O⁺]; at 25 °C neutral water has pH 7', { mid: 1, b: 1, c: NAVY, fs: 13 });
    s += tx(310, 230, 'Values are typical, rounded; real samples vary.', { mid: 1, c: MUT, fs: 10 });
    return s + '</svg>';
  })();

  /* 5. Degree of ionisation of acetic acid against concentration (Ostwald's dilution law) */
  var FIG_OST = (function () {
    var s = frame(600, 300), X0 = 70, X1 = 560, Y0 = 250, Y1 = 50, cmax = 0.2, amax = 10, Ka = 1.8e-5, ex = [], ap = [];
    function px(c) { return (X0 + (X1 - X0) * c / cmax).toFixed(1); }
    function py(a) { return (Y0 - (Y0 - Y1) * a / amax).toFixed(1); }
    for (var c = 0.0035; c <= cmax + 1e-9; c += 0.0025) {
      var a = (-Ka + Math.sqrt(Ka * Ka + 4 * Ka * c)) / (2 * c);
      ex.push(px(c) + ',' + py(100 * a)); ap.push(px(c) + ',' + py(Math.min(100 * Math.sqrt(Ka / c), amax)));
    }
    s += ln(X0, Y0, X1, Y0, INK, 1.5) + ln(X0, Y0, X0, Y1, INK, 1.5);
    [0, 0.05, 0.1, 0.15, 0.2].forEach(function (c) { s += ln(px(c), Y0, px(c), Y0 + 5, INK, 1) + tx(px(c), Y0 + 18, String(c), { mid: 1, fs: 11 }); });
    [0, 2, 4, 6, 8, 10].forEach(function (a) { s += ln(X0 - 5, py(a), X0, py(a), INK, 1) + tx(X0 - 9, +py(a) + 4, String(a), { end: 1, fs: 11 }); });
    s += '<polyline points="' + ap.join(' ') + '" fill="none" stroke="' + OR + '" stroke-width="2" stroke-dasharray="6 4"/>';
    s += '<polyline points="' + ex.join(' ') + '" fill="none" stroke="' + NAVY + '" stroke-width="2.6"/>';
    s += tx(315, Y0 + 38, 'concentration C of acetic acid (mol L⁻¹)', { mid: 1, c: MUT }) + tx(22, 150, 'α (%)', { c: MUT, b: 1 });
    s += tx(300, 30, 'Dilution raises the degree of ionisation of a weak acid (Kₐ = 1.8 × 10⁻⁵)', { mid: 1, b: 1, c: NAVY, fs: 13 });
    s += ln(330, 80, 360, 80, NAVY, 2.6) + tx(368, 84, 'exact (solving the quadratic)', { c: NAVY, fs: 11 });
    s += ln(330, 100, 360, 100, OR, 2, '6 4') + tx(368, 104, 'Ostwald approximation α = √(Kₐ/C)', { c: OR, fs: 11 });
    s += tx(368, 124, 'The two agree closely while α stays below ≈ 5%.', { c: MUT, fs: 11 });
    return s + '</svg>';
  })();

  /* 6. Buffer action of the acetic acid and sodium acetate buffer */
  var FIG_BUF = (function () {
    var s = frame(600, 280);
    s += tx(300, 28, 'An acidic buffer has a reserve of both an acid and a base', { mid: 1, b: 1, c: NAVY, fs: 13 });
    s += box(205, 52, 190, 92, '#EEF3FB', NAVY) + tx(300, 76, 'Buffer', { mid: 1, b: 1, c: NAVY }) + tx(300, 98, 'CH₃COOH (acid reserve)', { mid: 1, fs: 12 }) + tx(300, 118, 'CH₃COO⁻ from CH₃COONa', { mid: 1, fs: 12 }) + tx(300, 134, '(base reserve)', { mid: 1, c: MUT, fs: 11 });
    s += arr(205, 98, 130, 160, RED, 2.2) + arr(395, 98, 470, 160, GRN, 2.2);
    s += tx(118, 118, 'add a little H⁺', { end: 1, b: 1, c: RED }) + tx(482, 118, 'add a little OH⁻', { b: 1, c: GRN });
    s += box(20, 164, 260, 70, '#FBEDED', RED) + tx(150, 188, 'CH₃COO⁻ + H₃O⁺ → CH₃COOH + H₂O', { mid: 1, b: 1, fs: 12 }) + tx(150, 208, 'the base reserve mops up H⁺', { mid: 1, c: MUT, fs: 11 }) + tx(150, 224, 'as weakly ionised acetic acid', { mid: 1, c: MUT, fs: 11 });
    s += box(320, 164, 260, 70, '#EAF5EF', GRN) + tx(450, 188, 'CH₃COOH + OH⁻ → CH₃COO⁻ + H₂O', { mid: 1, b: 1, fs: 12 }) + tx(450, 208, 'the acid reserve neutralises OH⁻', { mid: 1, c: MUT, fs: 11 }) + tx(450, 224, 'and turns it into water', { mid: 1, c: MUT, fs: 11 });
    s += tx(300, 262, 'Either way the ratio [CH₃COO⁻]/[CH₃COOH] changes only slightly, so the pH barely moves.', { mid: 1, c: INK, fs: 12 });
    return s + '</svg>';
  })();

  /* 7. Henderson-Hasselbalch line for the acetate buffer */
  var FIG_HH = (function () {
    var s = frame(600, 300), X0 = 90, X1 = 520, Y0 = 250, Y1 = 50, pKa = 4.74;
    function px(r) { return (X0 + (X1 - X0) * (r + 1.5) / 3).toFixed(1); }
    function py(p) { return (Y0 - (Y0 - Y1) * (p - 3) / 3.5).toFixed(1); }
    s += '<rect x="' + px(-1) + '" y="' + Y1 + '" width="' + (px(1) - px(-1)).toFixed(1) + '" height="' + (Y0 - Y1) + '" fill="rgba(31,139,92,.10)"/>';
    s += ln(X0, Y0, X1, Y0, INK, 1.5) + ln(X0, Y0, X0, Y1, INK, 1.5);
    [-1.5, -1, -0.5, 0, 0.5, 1, 1.5].forEach(function (r) { s += ln(px(r), Y0, px(r), Y0 + 5, INK, 1) + tx(px(r), Y0 + 18, String(r).replace('-', '−'), { mid: 1, fs: 11 }); });
    [3, 4, 5, 6].forEach(function (p) { s += ln(X0 - 5, py(p), X0, py(p), INK, 1) + tx(X0 - 9, +py(p) + 4, String(p), { end: 1, fs: 11 }); });
    s += ln(px(-1.5), py(pKa - 1.5), px(1.5), py(pKa + 1.5), NAVY, 2.6);
    s += '<circle cx="' + px(0) + '" cy="' + py(pKa) + '" r="5" fill="' + OR + '"/>' + ln(X0, py(pKa), px(0), py(pKa), OR, 1.2, '4 3');
    s += tx(X0 + 6, +py(pKa) - 6, 'pKₐ = 4.74', { c: OR, b: 1, fs: 11 });
    s += tx(+px(0) + 10, +py(pKa) + 18, '[salt] = [acid]: pH = pKₐ,', { c: OR, fs: 11 }) + tx(+px(0) + 10, +py(pKa) + 32, 'highest buffer capacity', { c: OR, fs: 11 });
    s += tx(px(0), Y1 + 16, 'useful range: pH = pKₐ ± 1', { mid: 1, c: GRN, b: 1, fs: 11 });
    s += tx(305, Y0 + 38, 'log([salt]/[acid])', { mid: 1, c: MUT }) + tx(30, 150, 'pH', { c: MUT, b: 1 });
    s += tx(300, 30, 'pH = pKₐ + log([salt]/[acid]): a straight line of slope 1', { mid: 1, b: 1, c: NAVY, fs: 13 });
    return s + '</svg>';
  })();

  /* 8. Four kinds of salt and the nature of their solutions */
  var FIG_SALT = (function () {
    var s = frame(600, 300), cells = [
      [150, 70, '#F3F1EA', MUT, 'Strong acid + strong base', 'No hydrolysis: neutral, pH = 7', 'NaCl, KNO₃, Na₂SO₄'],
      [370, 70, '#FBEDED', RED, 'Strong acid + weak base', 'Cation hydrolyses: acidic, pH &lt; 7', 'NH₄Cl, CuSO₄, FeCl₃'],
      [150, 170, '#EEF3FB', NAVY, 'Weak acid + strong base', 'Anion hydrolyses: basic, pH &gt; 7', 'CH₃COONa, Na₂CO₃, KCN'],
      [370, 170, '#EAF5EF', GRN, 'Weak acid + weak base', 'Both ions hydrolyse: pH = 7 + ½pKₐ − ½pK_b', 'CH₃COONH₄ (Kₐ = K_b: about 7)']];
    s += tx(300, 28, 'The parent acid and base decide whether a salt solution is acidic, basic or neutral', { mid: 1, b: 1, c: NAVY, fs: 12 });
    s += tx(260, 56, 'parent base strong', { mid: 1, c: MUT, b: 1, fs: 11 }) + tx(480, 56, 'parent base weak', { mid: 1, c: MUT, b: 1, fs: 11 });
    s += tx(46, 112, 'parent', { mid: 1, c: MUT, b: 1, fs: 11 }) + tx(46, 126, 'acid strong', { mid: 1, c: MUT, b: 1, fs: 11 }) + tx(46, 212, 'parent', { mid: 1, c: MUT, b: 1, fs: 11 }) + tx(46, 226, 'acid weak', { mid: 1, c: MUT, b: 1, fs: 11 });
    cells.forEach(function (c) {
      s += box(c[0] - 60, c[1], 220, 90, c[2], c[3]) + tx(c[0] + 50, c[1] + 22, c[4], { mid: 1, b: 1, c: c[3], fs: 12 }) + tx(c[0] + 50, c[1] + 46, c[5], { mid: 1, fs: 11 }) + tx(c[0] + 50, c[1] + 70, c[6], { mid: 1, c: MUT, fs: 11 });
    });
    s += tx(300, 284, 'The ion that comes from the weak partner is the one that reacts with water.', { mid: 1, c: MUT, fs: 11 });
    return s + '</svg>';
  })();

  /* 9. A saturated solution of AgCl: dynamic equilibrium between solid and ions */
  var FIG_KSP = (function () {
    var s = frame(600, 290);
    s += '<path d="M60 60 L60 250 Q60 262 72 262 L248 262 Q260 262 260 250 L260 60" fill="rgba(14,58,138,.06)" stroke="' + INK + '" stroke-width="2.2"/>';
    s += ln(60, 80, 260, 80, NAVY, 1.2, '5 4') + tx(160, 74, 'water level', { mid: 1, c: MUT, fs: 10 });
    s += '<path d="M64 262 L64 236 Q90 222 120 232 Q150 220 180 232 Q210 222 256 236 L256 262 Z" fill="#E8DFC8" stroke="' + MUT + '" stroke-width="1.2"/>';
    s += tx(160, 254, 'solid AgCl', { mid: 1, b: 1, c: INK, fs: 11 });
    [[90, 110, 'Ag⁺', NAVY], [150, 130, 'Cl⁻', OR], [210, 105, 'Ag⁺', NAVY], [120, 170, 'Cl⁻', OR], [190, 165, 'Ag⁺', NAVY], [230, 200, 'Cl⁻', OR], [90, 205, 'Ag⁺', NAVY], [160, 200, 'Cl⁻', OR]].forEach(function (p) {
      s += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="14" fill="#fff" stroke="' + p[3] + '" stroke-width="1.6"/>' + tx(p[0], p[1] + 4, p[2], { mid: 1, b: 1, c: p[3], fs: 11 });
    });
    s += arr(300, 150, 360, 150, GRN, 2.2) + arr(360, 166, 300, 166, RED, 2.2);
    s += tx(330, 140, 'dissolution', { mid: 1, c: GRN, fs: 11 }) + tx(330, 184, 'precipitation', { mid: 1, c: RED, fs: 11 });
    s += tx(380, 100, 'AgCl(s) ⇌ Ag⁺(aq) + Cl⁻(aq)', { b: 1, fs: 13 });
    s += tx(380, 128, 'At saturation the two rates', { c: MUT, fs: 11 }) + tx(380, 143, 'are equal (dynamic equilibrium).', { c: MUT, fs: 11 });
    s += tx(380, 200, 'K_sp = [Ag⁺][Cl⁻] = s²', { b: 1, c: NAVY, fs: 13 }) + tx(380, 222, 'The solid is left out: its', { c: MUT, fs: 11 }) + tx(380, 237, 'concentration is constant.', { c: MUT, fs: 11 });
    s += tx(300, 32, 'Solubility product of a sparingly soluble salt', { mid: 1, b: 1, c: NAVY, fs: 13 });
    return s + '</svg>';
  })();

  /* 10. Ionic product against K_sp: will a precipitate form? */
  var FIG_IP = (function () {
    var s = frame(600, 200), y = 100;
    s += '<rect x="40" y="' + (y - 12) + '" width="250" height="24" rx="6" fill="rgba(31,139,92,.18)"/><rect x="310" y="' + (y - 12) + '" width="250" height="24" rx="6" fill="rgba(194,58,58,.16)"/>';
    s += ln(300, y - 34, 300, y + 34, NAVY, 3) + tx(300, y - 42, 'ionic product = K_sp', { mid: 1, b: 1, c: NAVY });
    s += tx(300, y + 52, 'saturated: equilibrium', { mid: 1, c: NAVY, fs: 11 });
    s += tx(165, y + 5, 'ionic product &lt; K_sp', { mid: 1, b: 1, c: GRN }) + tx(165, y + 34, 'unsaturated: more solid can dissolve,', { mid: 1, c: GRN, fs: 11 }) + tx(165, y + 49, 'no precipitate', { mid: 1, c: GRN, fs: 11 });
    s += tx(435, y + 5, 'ionic product &gt; K_sp', { mid: 1, b: 1, c: RED }) + tx(435, y + 34, 'supersaturated: ions combine', { mid: 1, c: RED, fs: 11 }) + tx(435, y + 49, 'and the salt precipitates', { mid: 1, c: RED, fs: 11 });
    s += tx(300, 180, 'ionic product uses the concentrations just after mixing, before any precipitate forms', { mid: 1, c: MUT, fs: 11 });
    s += tx(300, 30, 'Predicting precipitation', { mid: 1, b: 1, c: NAVY, fs: 13 });
    return s + '</svg>';
  })();

  /* sparingly soluble salts for the K_sp lab: [formula, m, n, cation, anion, molar mass, '', s exponent min, max, K_sp exponent min, max] */
  var SALTS = [
    ['AgCl', 1, 1, 'Ag⁺', 'Cl⁻', 143.32, '', 5, 6, 10, 11], ['AgBr', 1, 1, 'Ag⁺', 'Br⁻', 187.77, '', 6, 7, 12, 13], ['BaSO₄', 1, 1, 'Ba²⁺', 'SO₄²⁻', 233.4, '', 5, 6, 10, 11],
    ['CaCO₃', 1, 1, 'Ca²⁺', 'CO₃²⁻', 100.09, '', 4, 5, 8, 9], ['PbI₂', 1, 2, 'Pb²⁺', 'I⁻', 461.0, '', 3, 4, 8, 9], ['CaF₂', 1, 2, 'Ca²⁺', 'F⁻', 78.08, '', 4, 4, 10, 11],
    ['Mg(OH)₂', 1, 2, 'Mg²⁺', 'OH⁻', 58.32, '', 4, 4, 11, 12], ['PbCl₂', 1, 2, 'Pb²⁺', 'Cl⁻', 278.1, '', 2, 2, 5, 5], ['Ag₂CrO₄', 2, 1, 'Ag⁺', 'CrO₄²⁻', 331.74, '', 5, 5, 12, 12],
    ['Ag₂CO₃', 2, 1, 'Ag⁺', 'CO₃²⁻', 275.75, '', 4, 5, 11, 12], ['Ca₃(PO₄)₂', 3, 2, 'Ca²⁺', 'PO₄³⁻', 310.18, '', 6, 7, 29, 33], ['Al(OH)₃', 1, 3, 'Al³⁺', 'OH⁻', 78.0, '', 9, 10, 32, 33]];
  function kcoef(t) { return Math.pow(t[1], t[1]) * Math.pow(t[2], t[2]); }
  function kspOf(t, s) { return kcoef(t) * Math.pow(s, t[1] + t[2]); }
  function coef(t) { var c = kcoef(t); return c === 1 ? '' : String(c); }

  window.TC12 = {
    id: 'u8', name: 'TN Class 12 Chemistry',
    lead: 'Ionic Equilibrium opens Volume 2 and is the most numerical unit in the book. It starts with three ways of defining acids and bases (Arrhenius, Lowry-Brønsted, Lewis), then measures acidity with K_w and the pH scale, and builds four tools on top: Ostwald’s dilution law for weak acids and bases, the common ion effect, buffers with the Henderson-Hasselbalch equation, and salt hydrolysis. It ends with the solubility product, which tells you when a salt will precipitate. Learn the four derivations thoroughly (they are the 5-mark answers), then practise the pH, buffer, hydrolysis and K_sp sums in the labs until the logarithms feel routine.',
    path: [
      ['Three definitions of acids and bases', 'Learn Arrhenius, Lowry-Brønsted and Lewis with two examples and one limitation each. Mark conjugate pairs in any equation the paper gives you, and sort Lewis acids from Lewis bases in the lab.'],
      ['Strength, K_w and pH', 'Write Kₐ and K_b expressions, learn $K_w = [H_3O^+][OH^-] = 1\\times10^{-14}$ at 25 °C, derive pH + pOH = 14, and do the strong acid, strong base and mixing sums in the pH lab.'],
      ['Weak acids and Ostwald’s law', 'Derive $K_a = \\alpha^2 C$ and $[H^+] = \\sqrt{K_a C}$, then use them for weak acids and weak bases. Put the derivation in order in the Ostwald lab.'],
      ['Common ion effect and buffers', 'Explain the common ion effect with acetic acid and sodium acetate, explain buffer action in words and equations, and derive the Henderson-Hasselbalch equation for both kinds of buffer. Work every question type in the buffer lab.'],
      ['Salt hydrolysis', 'Sort salts into acidic, basic and neutral, then derive $K_h$, h and pH for the salt of a weak acid and strong base, a strong acid and weak base, and a weak acid and weak base. Practise in the hydrolysis lab.'],
      ['Solubility product', 'Write $K_{sp}$ for any salt in terms of s, convert solubility to $K_{sp}$ and back, handle a common ion, and decide whether a precipitate forms. Use the K_sp lab.'],
      ['Practise and revise', 'Answer every practice question on paper, especially the 5-mark derivations with their numericals, then go through the memory cards.']
    ],
    cold: [
      ['Three definitions', 'Arrhenius: acid gives H⁺, base gives OH⁻ in water. Lowry-Brønsted: acid donates a proton, base accepts one. Lewis: acid accepts an electron pair, base donates one.'],
      ['Ionic product of water', '$K_w = [H_3O^+][OH^-] = 1\\times10^{-14}$ at 25 °C, so $pH + pOH = 14$. K_w rises with temperature.'],
      ['Ostwald’s dilution law', '$K_a = \\frac{\\alpha^2 C}{1-\\alpha} \\approx \\alpha^2 C$, so $\\alpha = \\sqrt{\\frac{K_a}{C}}$ and $[H^+] = \\sqrt{K_a C}$: dilution increases α.'],
      ['Henderson-Hasselbalch', '$pH = pK_a + \\log\\frac{[salt]}{[acid]}$ and $pOH = pK_b + \\log\\frac{[salt]}{[base]}$.'],
      ['Salt hydrolysis', 'Weak acid + strong base: $pH = 7 + \\frac{1}{2}pK_a + \\frac{1}{2}\\log C$. Strong acid + weak base: $pH = 7 - \\frac{1}{2}pK_b - \\frac{1}{2}\\log C$. Weak + weak: $pH = 7 + \\frac{1}{2}pK_a - \\frac{1}{2}pK_b$.'],
      ['Solubility product', 'For $X_mY_n$: $K_{sp} = m^m n^n s^{m+n}$. Ionic product greater than $K_{sp}$: precipitate forms.']
    ],
    topics: [
      {
        id: 'theories', icon: '🧪', name: 'Arrhenius and Lowry-Brønsted concepts, conjugate acid-base pairs', sec: '8.1, 8.1.1 and 8.1.2',
        idea: '<p>Acids taste sour, turn blue litmus red and give hydrogen with metals such as zinc; bases taste bitter and turn red litmus blue. These classical properties describe acids and bases but do not explain them, so the book gives three theories, each wider than the one before.</p><p><b>Arrhenius concept.</b> The Swedish chemist Svante Arrhenius defined an <b>acid</b> as a substance that dissociates in water to give <b>hydrogen ions</b> (HCl, H₂SO₄) and a <b>base</b> as one that dissociates in water to give <b>hydroxide ions</b> (NaOH, Ca(OH)₂). A bare H⁺ does not exist in water; it attaches to a water molecule as H₃O⁺, so H⁺ and H₃O⁺ are used to mean the same thing.</p><p>Limitations: (i) it explains acids and bases only in water, not in non-aqueous solvents such as acetone or tetrahydrofuran; (ii) it cannot explain the basicity of substances such as ammonia, which have no OH group.</p><p><b>Lowry-Brønsted (proton) theory, 1923.</b> An <b>acid is a proton donor</b> and a <b>base is a proton acceptor</b>. In HCl + H₂O ⇌ H₃O⁺ + Cl⁻, HCl gives a proton to water, so HCl is the acid and water the base. In NH₃ + H₂O ⇌ NH₄⁺ + OH⁻, water gives a proton to ammonia, so here water is the acid and ammonia the base.</p><p>Every such reaction has the form <b>acid₁ + base₂ ⇌ acid₂ + base₁</b>. Two species that differ by just one proton form a <b>conjugate acid-base pair</b>: HCl and Cl⁻, H₃O⁺ and H₂O. The acid minus a proton is its conjugate base; the base plus a proton is its conjugate acid. Species that can both donate and accept a proton, such as H₂O, HCO₃⁻, HSO₄⁻ and HPO₄²⁻, are called <b>amphiprotic</b>.</p><p>Limitation: substances such as BF₃ and AlCl₃ have no proton to donate, yet they behave as acids. The Lewis concept (next topic) covers them.</p>',
        fig: FIG_CONJ, cap: 'In each equation the orange bracket joins conjugate pair 1 and the navy bracket conjugate pair 2. Each pair differs by exactly one H⁺.',
        f: [
          ['Arrhenius acid', 'gives H⁺ (H₃O⁺) ions in water: HCl, HNO₃, H₂SO₄, CH₃COOH'],
          ['Arrhenius base', 'gives OH⁻ ions in water: NaOH, KOH, Ca(OH)₂, Ba(OH)₂'],
          ['Lowry-Brønsted acid', 'a proton (H⁺) donor; it may be a molecule (HCl) or an ion (NH₄⁺, HSO₄⁻)'],
          ['Lowry-Brønsted base', 'a proton acceptor; it needs a lone pair to take the proton (NH₃, H₂O, OH⁻, CO₃²⁻)'],
          ['Conjugate pair', 'two species that differ by one H⁺: acid ⇌ conjugate base + H⁺'],
          ['General reaction', 'acid₁ + base₂ ⇌ acid₂ + base₁'],
          ['Amphiprotic species', 'can donate or accept a proton: H₂O, HCO₃⁻, HSO₄⁻, H₂PO₄⁻, HPO₄²⁻']
        ],
        rx: [
          ['HCl + H₂O → H₃O⁺ + Cl⁻', 'HCl acid, H₂O base; conjugate pairs HCl/Cl⁻ and H₃O⁺/H₂O'],
          ['NH₃ + H₂O ⇌ NH₄⁺ + OH⁻', 'NH₃ base, H₂O acid; pairs NH₄⁺/NH₃ and H₂O/OH⁻'],
          ['NH₄⁺ + H₂O ⇌ NH₃ + H₃O⁺', 'NH₄⁺ acts as a Brønsted acid (no OH⁻ or Arrhenius picture needed)'],
          ['HCO₃⁻ + H₂O ⇌ CO₃²⁻ + H₃O⁺', 'HCO₃⁻ donates a proton: acid'],
          ['HCO₃⁻ + H₂O ⇌ H₂CO₃ + OH⁻', 'HCO₃⁻ accepts a proton: base; so HCO₃⁻ is amphiprotic']
        ],
        ex: [
          ['Classify HNO₃, Ba(OH)₂, H₃PO₄ and CH₃COOH as Arrhenius acids or bases.', 'HNO₃ → H⁺ + NO₃⁻; H₃PO₄ ⇌ H⁺ + H₂PO₄⁻; CH₃COOH ⇌ H⁺ + CH₃COO⁻: all give H⁺ in water, so they are <b>acids</b>.<br>Ba(OH)₂ → Ba²⁺ + 2OH⁻: gives OH⁻, so it is a <b>base</b>.'],
          ['Write the reaction of each with water and mark the conjugate pairs: (i) NH₄⁺ (ii) H₂SO₄ (iii) CH₃COOH.', '(i) NH₄⁺ + H₂O ⇌ NH₃ + H₃O⁺: pairs NH₄⁺/NH₃ and H₃O⁺/H₂O.<br>(ii) H₂SO₄ + H₂O → HSO₄⁻ + H₃O⁺: pairs H₂SO₄/HSO₄⁻ and H₃O⁺/H₂O.<br>(iii) CH₃COOH + H₂O ⇌ CH₃COO⁻ + H₃O⁺: pairs CH₃COOH/CH₃COO⁻ and H₃O⁺/H₂O.<br>In each case water is the base (proton acceptor).'],
          ['Identify the conjugate acid-base pairs in HPO₄²⁻ + SO₃²⁻ ⇌ PO₄³⁻ + HSO₃⁻.', 'HPO₄²⁻ loses a proton and becomes PO₄³⁻: HPO₄²⁻ is acid₁, PO₄³⁻ its conjugate base (base₁).<br>SO₃²⁻ gains a proton and becomes HSO₃⁻: SO₃²⁻ is base₂, HSO₃⁻ its conjugate acid (acid₂).<br>Pairs: <b>HPO₄²⁻/PO₄³⁻</b> and <b>HSO₃⁻/SO₃²⁻</b>.']
        ],
        rules: [['To find a conjugate base, take away one H⁺ and lower the charge by one; to find a conjugate acid, add one H⁺ and raise the charge by one.', 'Never remove two protons at once: the conjugate base of H₂SO₄ is HSO₄⁻, not SO₄²⁻.'], ['Water is a base towards stronger acids and an acid towards stronger bases.', 'So the same molecule can sit on either side of the label; decide from the direction the proton moves in that equation.']],
        hooks: [['Arrhenius: in water. Brønsted: proton. Lewis: pair.', 'Each theory is wider than the one before; every Arrhenius acid is a Brønsted acid, every Brønsted base is a Lewis base.'], ['Conjugate = one proton apart', 'If two formulas differ by more or less than one H⁺, they are not a conjugate pair.']],
        mist: ['Writing the conjugate base of HCO₃⁻ as H₂CO₃. Removing H⁺ gives CO₃²⁻; H₂CO₃ is its conjugate acid.', 'Saying Arrhenius theory explains why NH₃ is a base. It does not: ammonia has no OH⁻ to give; the Brønsted theory explains it as a proton acceptor.', 'Pairing the acid on the left with the acid on the right (HCl with H₃O⁺). A conjugate pair always links one species on each side that differ by one proton.'],
        board: 'Asked as a 1-mark question (the conjugate base of a species, which species is amphiprotic), a 2-mark question (limitations of the Arrhenius concept) and a 3-mark question (discuss the Lowry-Brønsted concept, or identify conjugate pairs in two or three given equations).',
        ask: ['1 mark: conjugate base of H₂PO₄⁻ or HF', '1 mark: species that is both a Brønsted acid and base', '2 marks: limitations of Arrhenius theory', '3 marks: discuss the Lowry-Brønsted concept with conjugate pairs'],
        lab: 'lewissort'
      },
      {
        id: 'lewis', icon: '🔗', name: 'Lewis concept of acids and bases', sec: '8.1.3',
        idea: '<p>In 1923 G. N. Lewis widened the idea of acids and bases to reactions with no proton at all. A <b>Lewis acid</b> is a species that <b>accepts an electron pair</b>; a <b>Lewis base</b> is a species that <b>donates an electron pair</b>. The product holds the two together by a <b>coordinate covalent bond</b>.</p><p>In BF₃ + NH₃ → H₃N→BF₃, boron has only six electrons and an empty 2p orbital, so it accepts the lone pair on nitrogen. BF₃ is the Lewis acid and NH₃ the Lewis base. In a coordination compound such as [Cr(H₂O)₆]³⁺ the metal ion is the Lewis acid and each ligand is a Lewis base.</p><p><b>Lewis acids</b> are positive ions or electron-deficient molecules:</p><ul><li>electron-deficient molecules: BF₃, AlCl₃, BeF₂</li><li>all metal ions: Fe²⁺, Fe³⁺, Cr³⁺, Cu²⁺</li><li>molecules with a polar double bond: CO₂, SO₂, SO₃</li><li>molecules whose central atom can expand its octet using empty d orbitals: SiF₄, SF₄, FeCl₃</li><li>carbocations (carbonium ions): (CH₃)₃C⁺</li></ul><p><b>Lewis bases</b> are anions or neutral molecules with at least one lone pair:</p><ul><li>molecules with lone pairs: NH₃, H₂O, R-OH, R-O-R, R-NH₂</li><li>all anions: F⁻, Cl⁻, CN⁻, SCN⁻, SO₄²⁻</li><li>molecules with C=C or C≡C π bonds: CH₂=CH₂, CH≡CH</li><li>metal oxides: CaO, MgO, Na₂O</li><li>carbanions: CH₃⁻</li></ul><p>Every Brønsted base is a Lewis base (it uses a lone pair to take H⁺), but many Lewis acids (BF₃, Ag⁺, CO₂) are not Brønsted acids, because they have no proton to give.</p>',
        fig: FIG_LEWIS, cap: 'The lone pair on nitrogen goes into the empty 2p orbital of boron. The arrow in H₃N→BF₃ shows that both electrons of the coordinate bond come from N.',
        f: [
          ['Lewis acid', 'electron-pair acceptor: cations or electron-deficient molecules (BF₃, AlCl₃, Fe³⁺, CO₂)'],
          ['Lewis base', 'electron-pair donor: anions or molecules with a lone pair (NH₃, H₂O, F⁻, CN⁻)'],
          ['Product', 'an adduct or complex held by a coordinate (dative) bond, drawn as an arrow from donor to acceptor'],
          ['In complexes', 'central metal ion = Lewis acid, ligands = Lewis bases'],
          ['Hybridisation change', 'B in BF₃ is sp² and trigonal planar; in H₃N→BF₃ it becomes sp³ and tetrahedral'],
          ['Boric acid', 'B(OH)₃ is a weak monobasic Lewis acid: it accepts OH⁻ from water rather than giving its own proton']
        ],
        rx: [
          ['BF₃ + NH₃ → H₃N→BF₃', 'BF₃ Lewis acid (empty 2p), NH₃ Lewis base (lone pair)'],
          ['Cr³⁺ + 6H₂O → [Cr(H₂O)₆]³⁺', 'Cr³⁺ Lewis acid; six water ligands each donate a lone pair'],
          ['CaO + CO₂ → CaCO₃', 'CaO (O²⁻ in it) Lewis base, CO₂ Lewis acid'],
          ['AlCl₃ + Cl⁻ → [AlCl₄]⁻', 'AlCl₃ accepts a pair from Cl⁻: Lewis acid'],
          ['B(OH)₃ + 2H₂O ⇌ [B(OH)₄]⁻ + H₃O⁺', 'boric acid accepts OH⁻ from water: a Lewis acid'],
          ['(CH₃)₂O + AlCl₃ → (CH₃)₂O→AlCl₃', 'ether oxygen donates a lone pair: Lewis base']
        ],
        ex: [
          ['Identify the Lewis acid and the Lewis base: (i) CaO + CO₂ → CaCO₃ (ii) CH₃-O-CH₃ + AlCl₃ → (CH₃)₂O→AlCl₃.', '(i) The oxide ion O²⁻ of CaO donates a pair to the carbon of CO₂ (a molecule with polar C=O bonds). <b>CaO is the Lewis base, CO₂ the Lewis acid.</b><br>(ii) The ether oxygen has two lone pairs; aluminium in AlCl₃ has an incomplete octet. <b>CH₃-O-CH₃ is the Lewis base, AlCl₃ the Lewis acid.</b>'],
          ['Which is the stronger Lewis base towards Cu²⁺, H₂O or NH₃? Give the reason.', '<b>NH₃.</b> Oxygen is more electronegative than nitrogen and holds its lone pairs more tightly, so the lone pair on N is more readily donated. That is why NH₃ replaces water round Cu²⁺: [Cu(H₂O)₄]²⁺ + 4NH₃ → [Cu(NH₃)₄]²⁺ + 4H₂O (deep blue).'],
          ['PF₃ can act as a Lewis base but BF₃ cannot. Explain.', 'P in PF₃ has a lone pair that it can donate; PF₃ even acts as a ligand towards metals, as in Ni(PF₃)₄. B in BF₃ has no lone pair; it has an empty 2p orbital, so it can only accept a pair: it is a Lewis acid.']
        ],
        rules: [['Positive ions and molecules short of an octet are Lewis acids; anions and lone-pair molecules are Lewis bases.', 'CO₂ and SO₃ have complete octets but still act as Lewis acids, because their polar multiple bonds let the central atom accept a pair.'], ['A Lewis reaction always makes a coordinate bond.', 'No proton need move, so the Lewis concept covers reactions that the Brønsted theory cannot.']],
        hooks: [['Lewis Acid = Lone pair Acceptor', 'Base = lone pair Bringer.'], ['Metals take, ligands give', 'In every complex the metal ion is the Lewis acid.']],
        mist: ['Calling BF₃ a Lewis base because it has fluorine lone pairs. Its chemistry is governed by the empty orbital on boron; it is the classic Lewis acid.', 'Drawing the coordinate bond arrow from B to N. The arrow starts at the donor atom (N) and points to the acceptor (B).', 'Saying boric acid is a protonic acid that gives its own H⁺. It accepts OH⁻ from water; the H₃O⁺ comes from water.'],
        board: 'Usually a 1-mark question (which species can act as a Lewis base or acid), a 2-mark question (define Lewis acids and bases with two examples each) or a 3-mark question (identify the Lewis acid and base in given reactions, explain why NH₃ is a stronger Lewis base than H₂O).',
        ask: ['1 mark: which fluoride acts as a Lewis base', '2 marks: define Lewis acid and base with two examples each', '3 marks: identify Lewis acid and base in given reactions'],
        lab: 'lewissort'
      },
      {
        id: 'strength', icon: '💪', name: 'Strength of acids and bases: Kₐ, K_b and conjugate pairs', sec: '8.2',
        idea: '<p>The <b>strength</b> of an acid is how much H₃O⁺ it produces per mole dissolved in water; for a base, how much OH⁻. A <b>strong acid</b> such as HCl or HNO₃ is almost completely ionised. A <b>weak acid</b> such as acetic acid ionises only partly, so an equilibrium is set up between un-ionised molecules and ions.</p><p>For a weak acid HA + H₂O ⇌ H₃O⁺ + A⁻, water is in large excess and its concentration is taken into the constant, giving the <b>acid dissociation constant</b>:</p><p>$K_a = \\frac{[H_3O^+][A^-]}{[HA]}$</p><p>The larger Kₐ, the stronger the acid. The book quotes Kₐ of HCl as about 2 × 10⁶, formic acid 1.8 × 10⁻⁴ and acetic acid 1.8 × 10⁻⁵ at 25 °C, and takes acids with Kₐ above about 10 as strong and those with Kₐ well below 1 as weak. For a weak base B + H₂O ⇌ BH⁺ + OH⁻, the <b>base dissociation constant</b> is $K_b = \\frac{[BH^+][OH^-]}{[B]}$. Like every equilibrium constant, Kₐ and K_b depend only on temperature.</p><p>Because $pK_a = -\\log K_a$, a <b>smaller pKₐ means a stronger acid</b>.</p><p><b>Conjugate pairs.</b> HCl ionises almost 100%, which means Cl⁻ has practically no tendency to take a proton back: <b>the conjugate base of a strong acid is a very weak base</b>, and the conjugate acid of a strong base is very weak. For any conjugate pair in water the two constants are tied together by $K_a \\times K_b = K_w$, so at 25 °C $pK_a + pK_b = 14$. This relation is used again in salt hydrolysis.</p>',
        fig: FIG_LADDER, cap: 'Acids are listed from strongest to weakest; their conjugate bases run the other way, from negligibly basic Cl⁻ to strongly basic OH⁻. pKₐ values are typical values at 25 °C.',
        f: [
          ['Strong acid', 'ionises almost completely in water: HCl, HBr, HI, HNO₃, HClO₄, H₂SO₄ (first step)'],
          ['Weak acid', 'ionises partly; an equilibrium exists: CH₃COOH, HCOOH, HF, HCN, H₂CO₃'],
          ['Acid dissociation constant', '$K_a = \\frac{[H_3O^+][A^-]}{[HA]}$; larger Kₐ means stronger acid'],
          ['Base dissociation constant', '$K_b = \\frac{[BH^+][OH^-]}{[B]}$; for NH₄OH, $K_b = 1.8\\times10^{-5}$'],
          ['pKₐ and pK_b', '$pK_a = -\\log K_a$, $pK_b = -\\log K_b$; smaller p-value means stronger'],
          ['Conjugate pair relation', '$K_a \\times K_b = K_w$, so $pK_a + pK_b = pK_w = 14$ at 25 °C'],
          ['Typical values (25 °C)', 'acetic acid $K_a = 1.8\\times10^{-5}$ (pKₐ 4.74), formic acid $1.8\\times10^{-4}$ (pKₐ 3.74)']
        ],
        der: [
          {
            kind: 'Derivation', h: 'Show that Kₐ × K_b = K_w for a conjugate acid-base pair',
            steps: [
              'Take a weak acid HA and its conjugate base A⁻ in water.',
              'Ionisation of the acid: HA + H₂O ⇌ H₃O⁺ + A⁻, so $K_a = \\frac{[H_3O^+][A^-]}{[HA]}$.',
              'Reaction of the conjugate base with water: A⁻ + H₂O ⇌ HA + OH⁻, so $K_b = \\frac{[HA][OH^-]}{[A^-]}$.',
              'Multiply the two: $K_a \\times K_b = \\frac{[H_3O^+][A^-]}{[HA]}\\times\\frac{[HA][OH^-]}{[A^-]} = [H_3O^+][OH^-]$.',
              'The right side is the ionic product of water, so $K_a \\times K_b = K_w$. Taking −log: $pK_a + pK_b = pK_w = 14$ at 25 °C.'
            ],
            res: '$K_a K_b = K_w$: the stronger the acid (larger Kₐ), the weaker its conjugate base (smaller K_b).'
          }
        ],
        ex: [
          ['Kₐ of acetic acid is 1.8 × 10⁻⁵ and Kₐ of HF is 6.8 × 10⁻⁴. Find K_b of CH₃COO⁻ and of F⁻, and say which is the stronger base.', '$K_b(CH_3COO^-) = \\frac{K_w}{K_a} = \\frac{1\\times10^{-14}}{1.8\\times10^{-5}} = 5.56\\times10^{-10}$<br>$K_b(F^-) = \\frac{1\\times10^{-14}}{6.8\\times10^{-4}} = 1.47\\times10^{-11}$<br>K_b of acetate is larger, so <b>CH₃COO⁻ is the stronger base</b>. This fits the rule: HF is the stronger acid, so F⁻ is the weaker conjugate base.'],
          ['Explain why HClO₄ is an acid in water, and name its conjugate base. Is the conjugate base strong or weak?', 'HClO₄ + H₂O → H₃O⁺ + ClO₄⁻: HClO₄ donates a proton to water, so it is a Brønsted acid. Its conjugate base is <b>ClO₄⁻</b>. HClO₄ is one of the strongest acids, ionising completely, so ClO₄⁻ has almost no tendency to take back a proton: a <b>very weak base</b>.']
        ],
        rules: [['Strong acid, weak conjugate base; weak acid, stronger conjugate base.', 'Strong is relative: CH₃COO⁻ is a stronger base than Cl⁻, but still a weak base (K_b ≈ 10⁻¹⁰).'], ['Compare acids by Kₐ (bigger is stronger) or by pKₐ (smaller is stronger).', 'Concentration is not strength: 0.001 M HCl is dilute but still a strong acid; 10 M acetic acid is concentrated but still weak.']],
        hooks: [['pKₐ + pK_b = 14', 'Know one, get the other, for any conjugate pair at 25 °C.'], ['Strong gives weak', 'A strong acid hands on a weak base, a strong base hands on a weak acid.']],
        mist: ['Confusing strong with concentrated. Strength is about the fraction ionised; concentration is about how much is dissolved.', 'Writing $K_a = [H_3O^+][A^-]/[HA][H_2O]$ in the final answer. Water is in large excess and is absorbed into the constant.', 'Saying a large pKₐ means a strong acid. It is the other way round.'],
        board: 'Mostly 1-mark questions (conjugate base strength, which acid is stronger from Kₐ or pKₐ) and a step inside hydrolysis derivations, where Kₐ K_b = K_w is used. A 2-mark question may ask why the conjugate base of a strong acid is weak.',
        ask: ['1 mark: which is the stronger acid from given Kₐ', '2 marks: show that Kₐ × K_b = K_w', '2 marks: why is the conjugate base of a strong acid weak?']
      },
      {
        id: 'water', icon: '💧', name: 'Ionisation of water and the ionic product K_w', sec: '8.3',
        idea: '<p>Pure water conducts electricity very slightly, because it ionises a little. One water molecule donates a proton to another; one acts as an acid and the other as a base. This is called <b>self-ionisation</b> or <b>auto-ionisation</b>:</p><p>H₂O + H₂O ⇌ H₃O⁺ + OH⁻</p><p>The equilibrium constant is $K = \\frac{[H_3O^+][OH^-]}{[H_2O]^2}$. The concentration of water in pure water or dilute solutions is practically constant, so it is taken into the constant. This gives the <b>ionic product of water</b>:</p><p>$K_w = [H_3O^+][OH^-]$</p><p>At 25 °C, experiment gives [H₃O⁺] = [OH⁻] = 1 × 10⁻⁷ M in pure water, so $K_w = 1\\times10^{-14}\\,\\text{mol}^2\\,\\text{dm}^{-6}$.</p><p>K_w, like any equilibrium constant, depends only on temperature. Self-ionisation is <b>endothermic</b>, so K_w <b>increases as temperature rises</b> (about 2.9 × 10⁻¹⁴ at 40 °C and 5.5 × 10⁻¹⁴ at 50 °C). At any temperature, pure water stays neutral because [H₃O⁺] = [OH⁻].</p><p>In every aqueous solution at 25 °C the product [H₃O⁺][OH⁻] stays at 10⁻¹⁴:</p><ul><li><b>neutral</b>: [H₃O⁺] = [OH⁻] (NaCl solution)</li><li><b>acidic</b>: [H₃O⁺] &gt; [OH⁻] (aqueous HCl)</li><li><b>basic</b>: [H₃O⁺] &lt; [OH⁻] (aqueous NaOH or NH₃)</li></ul>',
        f: [
          ['Self-ionisation of water', 'H₂O + H₂O ⇌ H₃O⁺ + OH⁻ (one molecule is the acid, the other the base)'],
          ['Ionic product of water', '$K_w = [H_3O^+][OH^-]$'],
          ['Value at 25 °C', '$K_w = 1\\times10^{-14}\\,\\text{mol}^2\\,\\text{dm}^{-6}$; in pure water [H₃O⁺] = [OH⁻] = 10⁻⁷ M'],
          ['Effect of temperature', 'ionisation is endothermic, so K_w increases with temperature'],
          ['Neutral at any temperature', '$[H_3O^+] = [OH^-] = \\sqrt{K_w}$'],
          ['Finding one ion from the other', '$[OH^-] = \\frac{K_w}{[H_3O^+]}$']
        ],
        rx: [
          ['H₂O + H₂O ⇌ H₃O⁺ + OH⁻', 'self-ionisation (auto-protolysis) of water; endothermic']
        ],
        der: [
          {
            kind: 'Derivation', h: 'Obtain the ionic product of water from its ionisation equilibrium',
            steps: [
              'Water ionises slightly: H₂O + H₂O ⇌ H₃O⁺ + OH⁻.',
              'By the law of mass action, $K = \\frac{[H_3O^+][OH^-]}{[H_2O]^2}$.',
              'The concentration of water is very large (about 55.5 M) and practically unchanged by this tiny ionisation, so $[H_2O]^2$ is a constant and is taken to the left side: $K[H_2O]^2 = [H_3O^+][OH^-]$.',
              'The new constant is called the ionic product of water: $K_w = [H_3O^+][OH^-]$.',
              'At 25 °C, [H₃O⁺] = [OH⁻] = 1 × 10⁻⁷ M, so $K_w = (1\\times10^{-7})(1\\times10^{-7}) = 1\\times10^{-14}$.'
            ],
            res: '$K_w = [H_3O^+][OH^-] = 1\\times10^{-14}\\,\\text{mol}^2\\,\\text{dm}^{-6}$ at 25 °C.'
          }
        ],
        ex: [
          ['A sample of fruit juice has [H₃O⁺] = 4 × 10⁻³ M at 25 °C. Find [OH⁻] and say whether it is acidic, basic or neutral.', '$[OH^-] = \\frac{K_w}{[H_3O^+]} = \\frac{1\\times10^{-14}}{4\\times10^{-3}} = 2.5\\times10^{-12}\\,\\text{M}$.<br>[H₃O⁺] (4 × 10⁻³) is far greater than [OH⁻] (2.5 × 10⁻¹²), so the juice is <b>acidic</b>.'],
          ['At a certain temperature K_w = 4 × 10⁻¹⁴. Find [H₃O⁺] and [OH⁻] in a neutral solution.', 'Neutral: [H₃O⁺] = [OH⁻] = x.<br>$x^2 = 4\\times10^{-14}$, so $x = 2\\times10^{-7}\\,\\text{M}$.<br><b>[H₃O⁺] = [OH⁻] = 2 × 10⁻⁷ M.</b> (Its pH is 6.70, yet it is neutral: at this higher temperature neutral water has pH below 7.)']
        ],
        rules: [['At 25 °C, [H₃O⁺] × [OH⁻] = 10⁻¹⁴ in every aqueous solution.', 'At other temperatures use that temperature’s K_w; neutral then means [H₃O⁺] = [OH⁻], not pH = 7.'], ['Neutral means equal ions, not zero ions.', 'Even pure water has 10⁻⁷ M of each at 25 °C.']],
        hooks: [['7 + 7 = 14', 'Pure water at 25 °C: 10⁻⁷ × 10⁻⁷ = 10⁻¹⁴.'], ['Warm water, bigger K_w', 'Ionisation is endothermic, so heat pushes it forward.']],
        mist: ['Saying K_w falls or stays 10⁻¹⁴ when water is heated. It rises, because the ionisation is endothermic.', 'Saying water at 50 °C with pH 6.6 is acidic. It is still neutral, because [H₃O⁺] = [OH⁻].', 'Forgetting the unit of K_w: mol² dm⁻⁶ (mol² L⁻²).'],
        board: 'A favourite 2-mark question: define the ionic product of water and give its value at 25 °C. Also 1-mark questions on how K_w changes with temperature, and short sums that find [OH⁻] from [H₃O⁺].',
        ask: ['1 mark: effect of temperature on K_w', '2 marks: define ionic product of water; value at 25 °C', '2 marks: find [OH⁻] and the nature of a solution from [H₃O⁺]'],
        lab: 'phcalc'
      },
      {
        id: 'ph', icon: '📏', name: 'The pH scale, pOH and pH + pOH = 14', sec: '8.4 and 8.4.1',
        idea: '<p>Acid and base concentrations in water usually lie between about 10⁻¹ M and 10⁻⁷ M, which are awkward numbers to compare. Sørensen proposed a logarithmic scale, the <b>pH scale</b> ("power of hydrogen"). <b>pH is the negative logarithm to base 10 of the molar concentration of hydronium ions</b>:</p><p>$pH = -\\log_{10}[H_3O^+]$, so $[H_3O^+] = 10^{-pH}$ (antilog of −pH).</p><p>In the same way $pOH = -\\log_{10}[OH^-]$.</p><ul><li>Because of the minus sign, <b>pH falls as acidity rises</b>: [H₃O⁺] from 10⁻⁷ M to 10⁻⁵ M takes pH from 7 to 5.</li><li>One pH unit is a <b>tenfold</b> change in [H₃O⁺].</li><li>At 25 °C: neutral pH = 7, acidic pH &lt; 7, basic pH &gt; 7.</li></ul><p><b>Strong acids and bases.</b> Take [H₃O⁺] (or [OH⁻]) equal to the concentration times the number of H⁺ (or OH⁻) each formula unit gives. Water’s own 10⁻⁷ M is negligible unless the acid or base is below about 10⁻⁶ M. For very dilute solutions the book adds water’s contribution: [H₃O⁺] = 10⁻⁷ + [H₃O⁺] from the acid. So 10⁻⁷ M HCl has pH 6.70, not 7, and 10⁻⁸ M HCl is still slightly acidic, not pH 8.</p><p><b>Mixing a strong acid and a strong base.</b> Work in moles: subtract the smaller from the larger, divide the excess by the total volume, then find pH or pOH.</p>',
        fig: FIG_PH, cap: 'The pH scale at 25 °C. Each step to the left is ten times more H₃O⁺. Blood is held at 7.35 to 7.45 by buffers (topic 8).',
        f: [
          ['pH', '$pH = -\\log_{10}[H_3O^+]$'],
          ['Back from pH', '$[H_3O^+] = 10^{-pH}$ = antilog(−pH)'],
          ['pOH', '$pOH = -\\log_{10}[OH^-]$'],
          ['Relation at 25 °C', '$pH + pOH = pK_w = 14$'],
          ['Strong monobasic acid, concentration c', '$[H_3O^+] = c$, $pH = -\\log c$'],
          ['Strong base giving n OH⁻ (Ba(OH)₂: n = 2)', '$[OH^-] = nc$, $pH = 14 + \\log(nc)$'],
          ['Very dilute strong acid (book method)', '$[H_3O^+] = c + 10^{-7}$ when c is below about 10⁻⁶ M']
        ],
        der: [
          {
            kind: 'Derivation', h: 'Show that pH + pOH = 14 at 25 °C',
            steps: [
              'By definition, $pH = -\\log_{10}[H_3O^+]$ and $pOH = -\\log_{10}[OH^-]$.',
              'Add the two: $pH + pOH = -\\log_{10}[H_3O^+] - \\log_{10}[OH^-]$.',
              'Use log a + log b = log ab: $pH + pOH = -\\log_{10}([H_3O^+][OH^-])$.',
              'But $[H_3O^+][OH^-] = K_w$, so $pH + pOH = -\\log_{10}K_w = pK_w$.',
              'At 25 °C, $K_w = 1\\times10^{-14}$, so $pK_w = 14$.'
            ],
            res: '$pH + pOH = 14$ at 25 °C.'
          }
        ],
        ex: [
          ['Find the pH of (i) 0.001 M HCl (ii) 0.005 M H₂SO₄ (iii) 1.5 × 10⁻³ M Ba(OH)₂. Assume complete ionisation.', '(i) [H₃O⁺] = 10⁻³ M; pH = −log 10⁻³ = <b>3</b>.<br>(ii) Each H₂SO₄ gives 2H⁺: [H₃O⁺] = 2 × 0.005 = 0.01 M; pH = <b>2</b>.<br>(iii) Each Ba(OH)₂ gives 2OH⁻: [OH⁻] = 3 × 10⁻³ M; pOH = −log(3 × 10⁻³) = 3 − 0.477 = 2.523; pH = 14 − 2.523 = <b>11.48</b>.'],
          ['Find the pH of 1 × 10⁻⁷ M HCl.', 'If we ignored water we would get pH 7, which cannot be right for an acid. Water’s own ions must be included:<br>[H₃O⁺] = 10⁻⁷ (from HCl) + 10⁻⁷ (from water) = 2 × 10⁻⁷ M.<br>pH = −log(2 × 10⁻⁷) = 7 − 0.301 = <b>6.70</b>.<br>(This is the book’s method. A fuller treatment, which allows for the acid holding back water’s own ionisation, gives 6.79; either way the solution is slightly acidic. Use the book’s method in the exam.)'],
          ['50 mL of 0.2 M HCl is mixed with 50 mL of 0.1 M NaOH. Find the pH.', 'Moles of HCl = 0.2 × 0.050 = 1.0 × 10⁻² mol; moles of NaOH = 0.1 × 0.050 = 5.0 × 10⁻³ mol.<br>Excess HCl = 5.0 × 10⁻³ mol in 100 mL = 0.100 L, so [H₃O⁺] = 5 × 10⁻² M.<br>pH = −log(5 × 10⁻²) = 2 − 0.699 = <b>1.30</b>.'],
          ['A water sample has [OH⁻] = 2.5 × 10⁻⁶ M. Find its pH and nature. Also find [H₃O⁺] of a solution of pH 5.4.', 'pOH = −log(2.5 × 10⁻⁶) = 6 − 0.398 = 5.60; pH = 14 − 5.60 = <b>8.40</b>: basic.<br>[H₃O⁺] = antilog(−5.4) = antilog(−6 + 0.6) = 3.98 × 10⁻⁶ M.']
        ],
        rules: [['Multiply by the number of H⁺ or OH⁻ per formula before taking the log.', 'The book treats H₂SO₄ as giving two H⁺ completely; follow that unless the question says otherwise.'], ['For a strong acid or base, water’s 10⁻⁷ M can be ignored.', 'Not when the acid or base is below about 10⁻⁶ M: then add 10⁻⁷ M from water, or you will get a "pH above 7" for an acid.']],
        hooks: [['p means −log', 'pH, pOH, pKₐ, pK_b, pK_w: each is minus the log of the quantity.'], ['One unit, ten times', 'pH 3 is ten times as acidic as pH 4 and a hundred times as acidic as pH 5.']],
        mist: ['Writing pH = log[H₃O⁺] (forgetting the minus sign).', 'For Ba(OH)₂ or Ca(OH)₂, using [OH⁻] = c instead of 2c.', 'In mixing problems, finding pH from the acid’s original concentration without subtracting the base or allowing for the new total volume.', 'Getting pH 8 for 10⁻⁸ M HCl. An acid can never make water basic.'],
        board: 'Numericals here are among the most frequent questions in the unit: pH of a strong acid or base (2 marks), pH after mixing an acid and a base (2 or 3 marks), and very dilute acids such as 10⁻⁸ M HCl. The derivation of pH + pOH = 14 is a 2-mark question, and the definition of pH a 1 or 2-mark one.',
        ask: ['1 mark: pH of 10⁻⁵ M KOH', '2 marks: define pH; derive pH + pOH = 14', '2 marks: pH of 0.04 M HNO₃ or 1.5 × 10⁻³ M Ba(OH)₂', '3 marks: pH after mixing an acid and a base'],
        lab: 'phcalc'
      },
      {
        id: 'weak', icon: '🌫️', name: 'Ionisation of weak acids and bases: Ostwald’s dilution law', sec: '8.5 and 8.5.1',
        idea: '<p>A weak acid HA ionises only partly: HA + H₂O ⇌ H₃O⁺ + A⁻, written simply as HA ⇌ H⁺ + A⁻. Its dissociation constant is $K_a = \\frac{[H^+][A^-]}{[HA]}$, and for a weak base BOH ⇌ B⁺ + OH⁻, $K_b = \\frac{[B^+][OH^-]}{[BOH]}$.</p><p>The <b>degree of dissociation α</b> is the fraction of the total moles of the electrolyte that is dissociated at equilibrium: $\\alpha = \\frac{\\text{moles dissociated}}{\\text{total moles}}$.</p><p><b>Ostwald’s dilution law</b> links α with Kₐ and the concentration C. For a weak electrolyte $K_a = \\frac{\\alpha^2 C}{1-\\alpha}$; since α is very small, $1-\\alpha \\approx 1$ and</p><p>$K_a = \\alpha^2 C$, so $\\alpha = \\sqrt{\\frac{K_a}{C}}$ and $[H^+] = \\alpha C = \\sqrt{K_a C}$.</p><p>So <b>the degree of dissociation of a weak electrolyte increases on dilution</b>: making the solution 100 times more dilute makes α √100 = 10 times larger. In the same way, for a weak base $\\alpha = \\sqrt{\\frac{K_b}{C}}$ and $[OH^-] = \\sqrt{K_b C}$.</p><p>Limits: the law is for <b>weak</b> electrolytes only (strong electrolytes are almost fully ionised at every concentration), and the shortcut 1 − α ≈ 1 holds only while α stays small, roughly below 5%.</p>',
        fig: FIG_OST, cap: 'For acetic acid, α grows steeply as the solution is diluted. The dashed Ostwald approximation runs slightly above the exact curve and the gap widens at the lowest concentrations, where α is no longer small.',
        f: [
          ['Degree of dissociation', '$\\alpha = \\frac{\\text{moles dissociated}}{\\text{total moles}}$; % ionisation = 100α'],
          ['Ostwald’s law (exact)', '$K_a = \\frac{\\alpha^2 C}{1-\\alpha}$'],
          ['Ostwald’s law (weak acid, α small)', '$K_a = \\alpha^2 C$, $\\alpha = \\sqrt{\\frac{K_a}{C}}$'],
          ['[H⁺] of a weak acid', '$[H^+] = \\sqrt{K_a C}$, so $pH = \\frac{1}{2}pK_a - \\frac{1}{2}\\log C$'],
          ['Weak base', '$\\alpha = \\sqrt{\\frac{K_b}{C}}$, $[OH^-] = \\sqrt{K_b C}$, $pOH = \\frac{1}{2}pK_b - \\frac{1}{2}\\log C$'],
          ['Statement', 'the degree of dissociation of a weak electrolyte is inversely proportional to the square root of its concentration (directly to the square root of dilution)']
        ],
        rx: [
          ['CH₃COOH ⇌ CH₃COO⁻ + H⁺', 'weak acid: only about 1.3% ionised in 0.1 M solution'],
          ['NH₄OH ⇌ NH₄⁺ + OH⁻', 'weak base, K_b = 1.8 × 10⁻⁵']
        ],
        der: [
          {
            kind: 'Derivation', h: 'Derive Ostwald’s dilution law for a weak acid (acetic acid)',
            steps: [
              'Acetic acid ionises partly: CH₃COOH ⇌ CH₃COO⁻ + H⁺, with $K_a = \\frac{[H^+][CH_3COO^-]}{[CH_3COOH]}$.',
              'Let the initial concentration be C mol dm⁻³ and the degree of dissociation α. At equilibrium: [CH₃COOH] = C(1 − α), [CH₃COO⁻] = αC, [H⁺] = αC.',
              'Substitute: $K_a = \\frac{(\\alpha C)(\\alpha C)}{C(1-\\alpha)} = \\frac{\\alpha^2 C}{1-\\alpha}$.',
              'For a weak acid α is very small, so 1 − α ≈ 1 and $K_a = \\alpha^2 C$.',
              'Rearranging, $\\alpha = \\sqrt{\\frac{K_a}{C}}$: α is inversely proportional to √C, so α increases on dilution. This is Ostwald’s dilution law.',
              'The hydrogen ion concentration is $[H^+] = \\alpha C = \\sqrt{\\frac{K_a}{C}}\\times C = \\sqrt{K_a C}$.'
            ],
            res: '$K_a = \\alpha^2 C$, $\\alpha = \\sqrt{\\frac{K_a}{C}}$, $[H^+] = \\sqrt{K_a C}$. For a weak base, $K_b = \\alpha^2 C$, $\\alpha = \\sqrt{\\frac{K_b}{C}}$, $[OH^-] = \\sqrt{K_b C}$.'
          }
        ],
        ex: [
          ['A 0.05 M solution of a weak monobasic acid is 2.0% dissociated at 25 °C. Find Kₐ.', 'α = 2.0/100 = 0.02.<br>$K_a = \\alpha^2 C = (0.02)^2\\times0.05 = 4\\times10^{-4}\\times0.05 = $ <b>2 × 10⁻⁵</b>.'],
          ['Find the pH of 0.1 M acetic acid. (Kₐ = 1.8 × 10⁻⁵)', '$[H^+] = \\sqrt{K_a C} = \\sqrt{1.8\\times10^{-5}\\times0.1} = \\sqrt{1.8\\times10^{-6}} = 1.34\\times10^{-3}\\,\\text{M}$.<br>pH = −log(1.34 × 10⁻³) = 3 − 0.127 = <b>2.87</b>.<br>Check: α = 1.34 × 10⁻³/0.1 = 0.0134 (1.34%), small enough for the approximation.'],
          ['Find the percentage ionisation of 0.06 M NH₄OH. (K_b = 1.8 × 10⁻⁵)', '$\\alpha = \\sqrt{\\frac{K_b}{C}} = \\sqrt{\\frac{1.8\\times10^{-5}}{0.06}} = \\sqrt{3\\times10^{-4}} = 1.732\\times10^{-2}$.<br>Percentage ionisation = <b>1.73%</b>.'],
          ['Acetic acid (Kₐ = 1.8 × 10⁻⁵) is diluted from 0.1 M to 0.01 M. How does α change?', 'At 0.1 M: $\\alpha = \\sqrt{1.8\\times10^{-5}/0.1} = 0.0134$ (1.34%).<br>At 0.01 M: $\\alpha = \\sqrt{1.8\\times10^{-5}/0.01} = 0.0424$ (4.24%).<br>Tenfold dilution raises α by √10 = <b>3.16 times</b>. ([H⁺] itself still falls, from 1.34 × 10⁻³ to 4.24 × 10⁻⁴ M, so the pH rises from 2.87 to 3.37.)']
        ],
        rules: [['Use $[H^+] = \\sqrt{K_a C}$ only for weak acids.', 'For strong acids [H⁺] = C; the square root formula is wrong there.'], ['Dilution raises α but lowers [H⁺].', 'More of the acid ionises, but the ions are spread through more water, so the solution is still less acidic.']],
        hooks: [['Dilute it, it dissociates', 'α grows as √(dilution).'], ['Root of K times C', '[H⁺] of a weak acid is √(KₐC); [OH⁻] of a weak base is √(K_bC).']],
        mist: ['Using % ionisation directly as α. Divide by 100 first.', 'Forgetting the square root: α = Kₐ/C is wrong.', 'Saying the solution becomes more acidic on dilution because α increases. [H⁺] = αC still falls.', 'Applying Ostwald’s law to HCl or NaOH. It holds for weak electrolytes only.'],
        board: 'The derivation of Ostwald’s dilution law is one of the four standard long answers (3 or 5 marks, often with a short numerical attached). Short sums ask for Kₐ from α, pH of a weak acid such as 0.4 M HCN, or percentage ionisation of NH₄OH or pyridine.',
        ask: ['1 mark: % ionisation of 0.1 M pyridine', '2 marks: Kₐ from α and C', '3 marks: pH of a weak acid', '5 marks: derive Ostwald’s dilution law and use it'],
        lab: 'ostorder'
      },
      {
        id: 'common', icon: '🤝', name: 'Common ion effect', sec: '8.6',
        idea: '<p>Acetic acid is weak and sets up the equilibrium CH₃COOH ⇌ H⁺ + CH₃COO⁻. Sodium acetate, a strong electrolyte, dissociates completely: CH₃COONa → Na⁺ + CH₃COO⁻. If sodium acetate is added to acetic acid, the acetate ion is common to both.</p><p>The extra CH₃COO⁻ disturbs the acid’s equilibrium. By <b>Le Chatelier’s principle</b> the equilibrium shifts to the left: acetate ions combine with H⁺ to form un-ionised CH₃COOH. So the ionisation of acetic acid is <b>suppressed further</b>, [H⁺] falls and the pH rises.</p><p><b>The common ion effect</b>: the suppression of the dissociation of a weak electrolyte by adding a strong electrolyte that has an ion in common with it.</p><p>In the same way, NH₄Cl suppresses the ionisation of NH₄OH (common ion NH₄⁺), so [OH⁻] falls.</p><p>Applications you meet in this unit and in the practical:</p><ul><li><b>Buffers</b> work because the salt suppresses the ionisation of the weak acid or base (next topic).</li><li><b>Salt analysis, group II</b>: H₂S is passed in the presence of dilute HCl. The H⁺ from HCl suppresses the ionisation of H₂S, keeping [S²⁻] so low that only sulphides with very small K_sp (Cu²⁺, Pb²⁺, Cd²⁺ and others) precipitate.</li><li><b>Salt analysis, group III</b>: NH₄OH is added in the presence of NH₄Cl. NH₄⁺ suppresses the ionisation of NH₄OH, keeping [OH⁻] low, so Fe(OH)₃, Al(OH)₃ and Cr(OH)₃ precipitate but Mg(OH)₂ and the hydroxides of later groups do not.</li><li><b>Solubility</b> of a sparingly soluble salt is lowered by a common ion (topic 12).</li></ul>',
        f: [
          ['Common ion effect', 'suppression of the ionisation of a weak electrolyte by a strong electrolyte having a common ion'],
          ['Cause', 'Le Chatelier’s principle: extra product ion pushes the equilibrium back'],
          ['Weak acid with its salt (salt concentration $C_s$)', '$[H^+] = K_a\\frac{C_a}{C_s}$ and $\\alpha = \\frac{K_a}{C_s}$'],
          ['Weak base with its salt', '$[OH^-] = K_b\\frac{C_b}{C_s}$'],
          ['Examples', 'CH₃COOH + CH₃COONa (common CH₃COO⁻); NH₄OH + NH₄Cl (common NH₄⁺); H₂S + HCl (common H⁺)']
        ],
        rx: [
          ['CH₃COOH ⇌ CH₃COO⁻ + H⁺', 'weak acid: partly ionised'],
          ['CH₃COONa → CH₃COO⁻ + Na⁺', 'salt: fully ionised; supplies the common ion'],
          ['NH₄OH ⇌ NH₄⁺ + OH⁻ (suppressed by NH₄Cl → NH₄⁺ + Cl⁻)', 'group III reagent: keeps [OH⁻] low'],
          ['H₂S ⇌ 2H⁺ + S²⁻ (suppressed by HCl → H⁺ + Cl⁻)', 'group II reagent: keeps [S²⁻] low']
        ],
        ex: [
          ['Compare the degree of ionisation of 0.1 M acetic acid alone and in a solution that is also 0.1 M in sodium acetate. (Kₐ = 1.8 × 10⁻⁵)', 'Alone: $\\alpha = \\sqrt{\\frac{K_a}{C}} = \\sqrt{1.8\\times10^{-4}} = 0.0134$ (1.34%).<br>With 0.1 M CH₃COO⁻: [CH₃COO⁻] ≈ 0.1 M (almost all from the salt) and [CH₃COOH] ≈ 0.1 M, so $[H^+] = K_a\\frac{0.1}{0.1} = 1.8\\times10^{-5}$ M and $\\alpha = \\frac{1.8\\times10^{-5}}{0.1} = 1.8\\times10^{-4}$ (0.018%).<br>The common ion cuts α about <b>75 times</b>; the pH rises from 2.87 to 4.74.'],
          ['Why is H₂S passed in the presence of dilute HCl in group II of salt analysis?', 'HCl is fully ionised and supplies H⁺, the ion common to H₂S ⇌ 2H⁺ + S²⁻. The equilibrium shifts left and [S²⁻] becomes very small. Only sulphides with very low K_sp (group II) reach an ionic product above K_sp and precipitate; sulphides of later groups (such as ZnS) stay in solution.']
        ],
        rules: [['A common ion always pushes the weak electrolyte’s equilibrium backwards.', 'It does not change Kₐ or K_b; only the position of equilibrium moves.'], ['Adding the salt of a weak acid raises the pH of that acid.', 'Adding the salt of a weak base (NH₄Cl to NH₄OH) lowers the pH.']],
        hooks: [['Same ion, less ionisation', 'Le Chatelier sends the extra ion back into the molecule.'], ['Group II: HCl with H₂S. Group III: NH₄Cl with NH₄OH.', 'Both are the common ion effect at work in your practical.']],
        mist: ['Saying the common ion changes Kₐ. Kₐ depends only on temperature.', 'Choosing NaCl as the salt that suppresses acetic acid. It has no ion in common with CH₃COOH.', 'Saying the solution becomes more acidic when CH₃COONa is added to acetic acid. [H⁺] falls and the pH rises.'],
        board: 'A steady 2 or 3-mark question: explain the common ion effect with an example. It also appears as a reason in assertion-reason items and in the solubility of salts in the presence of a common ion.',
        ask: ['1 mark: effect of CH₃COONa on the pH of acetic acid', '2 marks: what is the common ion effect? Give an example', '3 marks: explain with Le Chatelier’s principle'],
        lab: 'buffercalc'
      },
      {
        id: 'buffer', icon: '🛡️', name: 'Buffer solutions, buffer action and buffer capacity', sec: '8.7, 8.7.1 and 8.7.2',
        idea: '<p>Many processes need a nearly constant pH. Blood stays between pH 7.35 and 7.45, held mainly by the H₂CO₃/HCO₃⁻ pair. A <b>buffer</b> is a solution that <b>resists a change in pH</b> when a small amount of acid or base is added to it. It contains a weak acid and its conjugate base, or a weak base and its conjugate acid.</p><ul><li><b>Acidic buffer</b>: a weak acid and its salt with a strong base, for example CH₃COOH + CH₃COONa.</li><li><b>Basic buffer</b>: a weak base and its salt with a strong acid, for example NH₄OH + NH₄Cl.</li></ul><p><b>Buffer action of the acetate buffer.</b> Acetic acid is only slightly ionised, and its ionisation is further suppressed by the acetate from the salt, so the solution holds a large reserve of CH₃COOH molecules and a large reserve of CH₃COO⁻ ions.</p><ul><li><b>Added acid</b>: the H₃O⁺ is taken up by CH₃COO⁻ to form un-ionised CH₃COOH. CH₃COO⁻ + H₃O⁺ → CH₃COOH + H₂O.</li><li><b>Added base</b>: the OH⁻ is neutralised by CH₃COOH (through its H₃O⁺, which is replaced as more acid ionises). CH₃COOH + OH⁻ → CH₃COO⁻ + H₂O.</li></ul><p><b>Buffer action of the ammonia buffer.</b> Added H⁺ is neutralised by NH₄OH: NH₄OH + H⁺ → NH₄⁺ + H₂O. Added OH⁻ combines with NH₄⁺ to form weakly ionised NH₄OH: NH₄⁺ + OH⁻ → NH₄OH.</p><p>A buffer needs <b>both</b> an acidic and a basic component, so each can remove what is added without using up the other. A strong acid with its salt (HCl + NaCl) is not a buffer, because Cl⁻ cannot take up added H⁺.</p><p><b>Buffer capacity and buffer index.</b> Buffer capacity measures how much acid or base a buffer can absorb before its pH changes appreciably. Van Slyke expressed it as the <b>buffer index</b> β: the number of gram equivalents of acid or base that must be added to 1 litre of the buffer to change its pH by one unit, $\\beta = \\frac{dB}{d(pH)}$. A buffer has its largest capacity when the acid and salt concentrations are equal and are both large.</p>',
        fig: FIG_BUF, cap: 'The acetate ion is the reserve that removes added H⁺; acetic acid is the reserve that removes added OH⁻. Both reactions turn a strong reagent into a weak one.',
        f: [
          ['Buffer', 'a solution that resists a change in pH on adding a small amount of acid or base (or on dilution)'],
          ['Acidic buffer', 'weak acid + its salt with a strong base: CH₃COOH + CH₃COONa; HCOOH + HCOONa'],
          ['Basic buffer', 'weak base + its salt with a strong acid: NH₄OH + NH₄Cl'],
          ['In blood', 'mainly H₂CO₃ / HCO₃⁻; also phosphate and protein buffers; pH 7.35 to 7.45'],
          ['Buffer index (Van Slyke)', '$\\beta = \\frac{dB}{d(pH)}$, dB = gram equivalents of acid or base added per litre'],
          ['Best buffer', '[salt] = [acid], both concentrations high: pH = pKₐ and β is largest']
        ],
        rx: [
          ['CH₃COO⁻ + H₃O⁺ → CH₃COOH + H₂O', 'acetate buffer removes added acid'],
          ['CH₃COOH + OH⁻ → CH₃COO⁻ + H₂O', 'acetate buffer removes added base'],
          ['NH₄OH + H⁺ → NH₄⁺ + H₂O', 'ammonia buffer removes added acid'],
          ['NH₄⁺ + OH⁻ → NH₄OH', 'ammonia buffer removes added base'],
          ['HCO₃⁻ + H⁺ → H₂CO₃ ; H₂CO₃ + OH⁻ → HCO₃⁻ + H₂O', 'bicarbonate buffer in blood']
        ],
        der: [
          {
            h: 'Explain the buffer action of a mixture of NH₄OH and NH₄Cl',
            steps: [
              'NH₄OH is a weak base: NH₄OH ⇌ NH₄⁺ + OH⁻. NH₄Cl is fully ionised: NH₄Cl → NH₄⁺ + Cl⁻.',
              'The NH₄⁺ from the salt suppresses the ionisation of NH₄OH (common ion effect), so the solution holds a large reserve of un-ionised NH₄OH and a large reserve of NH₄⁺.',
              'On adding a little acid: the H⁺ is neutralised by the base reserve, NH₄OH + H⁺ → NH₄⁺ + H₂O. H⁺ does not accumulate, so the pH hardly changes.',
              'On adding a little base: the OH⁻ combines with the NH₄⁺ reserve, NH₄⁺ + OH⁻ → NH₄OH, which is only weakly ionised. OH⁻ does not accumulate, so the pH hardly changes.'
            ],
            res: 'The weak base removes added H⁺ and its conjugate acid NH₄⁺ removes added OH⁻: the pH stays nearly constant.'
          }
        ],
        ex: [
          ['1 L of a buffer is 0.1 M in acetic acid and 0.1 M in sodium acetate (pKₐ = 4.74). Find the pH before and after adding 0.01 mol of HCl, and compare with adding the same HCl to 1 L of pure water.', 'Before: pH = pKₐ + log(0.1/0.1) = <b>4.74</b>.<br>The 0.01 mol H⁺ turns 0.01 mol CH₃COO⁻ into CH₃COOH: [salt] = 0.09 M, [acid] = 0.11 M.<br>After: pH = 4.74 + log(0.09/0.11) = 4.74 − 0.087 = <b>4.65</b> (a fall of less than 0.1).<br>In pure water: pH falls from 7 to −log 0.01 = <b>2</b>, a fall of 5 units.'],
          ['Adding 0.02 gram equivalents of NaOH to 1 litre of a buffer raises its pH by 0.04. Find the buffer index.', '$\\beta = \\frac{dB}{d(pH)} = \\frac{0.02}{0.04} = $ <b>0.5</b> gram equivalent per pH unit per litre.']
        ],
        rules: [['A buffer = a weak partner plus its conjugate, both in good amounts.', 'Equimolar NH₄OH and HCl give only NH₄Cl, which is not a buffer; excess NH₄OH with HCl does give a buffer (NH₄OH + NH₄Cl formed in the flask).'], ['Buffers resist small additions only.', 'Once one reserve is used up, the pH changes sharply: that is the limit of the buffer capacity.']],
        hooks: [['Acid reserve kills base, base reserve kills acid', 'A buffer is a solution with two bodyguards.'], ['Equal and plenty', 'Highest capacity when [salt] = [acid] and both are concentrated.']],
        mist: ['Calling HCl + NaCl or NaOH + NaCl a buffer. A buffer needs a weak acid or a weak base.', 'Writing that added H⁺ reacts with acetic acid in an acetate buffer. It reacts with the acetate ion.', 'Saying a buffer’s pH never changes. It changes a little; the buffer only keeps the change small.'],
        board: 'Buffer action (acetate or ammonia buffer) is a reliable 3-mark question, often written with equations. Definitions of buffer, buffer capacity and buffer index are 2-mark items, and the book-back MCQ on which mixture forms a basic buffer is a favourite 1-mark question.',
        ask: ['1 mark: which mixture forms a basic buffer', '2 marks: define buffer index', '3 marks: explain buffer action of CH₃COOH and CH₃COONa', '3 marks: explain buffer action of NH₄OH and NH₄Cl'],
        lab: 'buffercalc'
      },
      {
        id: 'hh', icon: '⚖️', name: 'Henderson-Hasselbalch equation and buffer calculations', sec: '8.7.3',
        idea: '<p>The pH of a buffer follows from the dissociation constant of its weak acid or base. For an acidic buffer HA + NaA, rearranging $K_a = \\frac{[H^+][A^-]}{[HA]}$ and taking −log gives the <b>Henderson-Hasselbalch equation</b>:</p><p>$pH = pK_a + \\log\\frac{[salt]}{[acid]}$</p><p>and for a basic buffer, $pOH = pK_b + \\log\\frac{[salt]}{[base]}$, then $pH = 14 - pOH$.</p><p>Two <b>assumptions</b> make it work: (i) the weak acid is so slightly ionised, and further suppressed by the common ion, that its equilibrium concentration equals its initial concentration; (ii) all the A⁻ comes from the fully ionised salt, so [A⁻] equals the salt concentration.</p><p>Uses:</p><ul><li>When [salt] = [acid], log 1 = 0 and <b>pH = pKₐ</b>. Mixing equal moles of acetic acid and sodium acetate always gives pH 4.74, whatever the volume.</li><li>Only the <b>ratio</b> matters, so a buffer’s pH hardly changes on dilution.</li><li>To <b>prepare</b> a buffer of a given pH, choose an acid with pKₐ near that pH and set log([salt]/[acid]) = pH − pKₐ. A buffer works well within about pKₐ ± 1.</li><li>After adding a little strong acid or base, update the moles of salt and acid and use the equation again.</li></ul>',
        fig: FIG_HH, cap: 'For the acetate buffer the pH is a straight line against log([salt]/[acid]). The shaded band (ratio 1:10 to 10:1) is the range in which the buffer works well.',
        f: [
          ['Acidic buffer', '$pH = pK_a + \\log\\frac{[salt]}{[acid]}$'],
          ['Basic buffer', '$pOH = pK_b + \\log\\frac{[salt]}{[base]}$; $pH = 14 - pOH$'],
          ['[H⁺] form', '$[H^+] = K_a\\frac{[acid]}{[salt]}$'],
          ['Equal concentrations', '$pH = pK_a$ (acidic buffer), $pOH = pK_b$ (basic buffer)'],
          ['Ratio needed for a target pH', '$\\frac{[salt]}{[acid]} = 10^{(pH - pK_a)}$'],
          ['Working range', 'about pKₐ − 1 to pKₐ + 1'],
          ['Using moles', 'acid and salt share one volume, so the mole ratio can replace the concentration ratio']
        ],
        der: [
          {
            kind: 'Derivation', h: 'Derive the Henderson-Hasselbalch equation for an acidic buffer',
            steps: [
              'Take a buffer of a weak acid HA and its salt NaA. The acid ionises slightly: HA ⇌ H⁺ + A⁻, and $K_a = \\frac{[H^+][A^-]}{[HA]}$.',
              'Rearrange: $[H^+] = K_a\\frac{[HA]}{[A^-]}$.',
              'Take −log of both sides: $-\\log[H^+] = -\\log K_a - \\log\\frac{[HA]}{[A^-]}$, that is $pH = pK_a + \\log\\frac{[A^-]}{[HA]}$.',
              'The weak acid is only slightly ionised, and the common ion A⁻ from the salt suppresses it further, so [HA] at equilibrium = initial concentration of the acid.',
              'The salt is completely ionised and supplies almost all of the A⁻, so [A⁻] = initial concentration of the salt.',
              'Therefore $pH = pK_a + \\log\\frac{[salt]}{[acid]}$.'
            ],
            res: '$pH = pK_a + \\log\\frac{[salt]}{[acid]}$'
          },
          {
            kind: 'Derivation', h: 'Derive the Henderson-Hasselbalch equation for a basic buffer (NH₄OH + NH₄Cl)',
            steps: [
              'NH₄OH ⇌ NH₄⁺ + OH⁻, so $K_b = \\frac{[NH_4^+][OH^-]}{[NH_4OH]}$.',
              'Rearrange: $[OH^-] = K_b\\frac{[NH_4OH]}{[NH_4^+]}$.',
              'Take −log: $pOH = pK_b + \\log\\frac{[NH_4^+]}{[NH_4OH]}$.',
              'NH₄Cl is fully ionised and supplies almost all the NH₄⁺, so [NH₄⁺] = [salt]; NH₄OH is weakly ionised and further suppressed, so [NH₄OH] = [base].',
              'Therefore $pOH = pK_b + \\log\\frac{[salt]}{[base]}$ and $pH = 14 - pOH$.'
            ],
            res: '$pOH = pK_b + \\log\\frac{[salt]}{[base]}$, $pH = 14 - pK_b - \\log\\frac{[salt]}{[base]}$'
          }
        ],
        ex: [
          ['Find the pH of a buffer that is 0.20 M in sodium acetate and 0.18 M in acetic acid. (Kₐ = 1.8 × 10⁻⁵, pKₐ = 4.74)', '$pH = pK_a + \\log\\frac{[salt]}{[acid]} = 4.74 + \\log\\frac{0.20}{0.18}$<br>$= 4.74 + \\log 1.111 = 4.74 + 0.046 = $ <b>4.79</b>.'],
          ['6 g of acetic acid and 8.2 g of sodium acetate are dissolved and made up to 500 mL. Find the pH. (pKₐ = 4.74)', 'Moles of CH₃COOH = 6/60 = 0.1; moles of CH₃COONa = 8.2/82 = 0.1.<br>Both are in the same 500 mL, so [salt]/[acid] = 0.1/0.1 = 1.<br>pH = 4.74 + log 1 = <b>4.74</b>.'],
          ['How much NH₄Cl must be dissolved in 1 L of 0.1 M NH₄OH to make a buffer of pH 9? (pK_b = 4.7)', 'pOH = 14 − 9 = 5.<br>$5 = 4.7 + \\log\\frac{[NH_4Cl]}{0.1}$, so $\\log\\frac{[NH_4Cl]}{0.1} = 0.3$ and $\\frac{[NH_4Cl]}{0.1} = 2.0$.<br>[NH₄Cl] = 0.2 M, so 0.2 mol × 53.5 g mol⁻¹ = <b>10.7 g</b> of NH₄Cl per litre (volume change neglected).'],
          ['What volume of 0.6 M sodium formate must be added to 100 mL of 0.8 M formic acid to get a buffer of pH 4.0? (pKₐ = 3.75)', '$4.0 = 3.75 + \\log\\frac{n_{salt}}{n_{acid}}$, so $\\frac{n_{salt}}{n_{acid}} = 10^{0.25} = 1.778$.<br>n(acid) = 0.8 × 0.100 = 0.080 mol, so n(salt) = 1.778 × 0.080 = 0.1423 mol.<br>Volume = 0.1423/0.6 = 0.237 L = <b>237 mL</b>.'],
          ['Find the pH of a solution 0.1 M in NH₄OH and 0.2 M in NH₄Cl. (pK_b = 4.74)', 'pOH = 4.74 + log(0.2/0.1) = 4.74 + 0.301 = 5.04.<br>pH = 14 − 5.04 = <b>8.96</b>.']
        ],
        rules: [['Salt on top, acid below.', 'For a basic buffer the equation gives pOH, not pH; subtract from 14 at the end.'], ['Moles can replace concentrations, because both share one volume.', 'If acid and salt solutions are mixed, both are diluted by the same total volume, so the ratio of moles is still correct.']],
        hooks: [['pH = pKₐ + log(S/A)', '"Salt over Acid": SA, the order you read it.'], ['Equal means pKₐ', 'Equal moles of acid and salt: pH = pKₐ, in any volume.']],
        mist: ['Turning the ratio upside down: pH = pKₐ + log([acid]/[salt]).', 'Giving pOH as the answer for an ammonia buffer.', 'After adding strong acid, forgetting that the salt goes down and the acid goes up by the same number of moles.', 'Using pKₐ where Kₐ is given without converting: pKₐ = −log(1.8 × 10⁻⁵) = 4.74.'],
        board: 'The derivation of the Henderson-Hasselbalch equation is a standard 5-mark answer, usually with a buffer pH sum. Short sums (2 or 3 marks) ask for the pH of a buffer from concentrations or masses, the ratio needed for a given pH, or the amount of salt to add.',
        ask: ['1 mark: ratio of acid to salt for a pH 4 buffer (Kₐ = 10⁻³)', '2 marks: pH of an equimolar buffer', '3 marks: pH from masses of acid and salt', '5 marks: derive the Henderson-Hasselbalch equation and calculate'],
        lab: 'buffercalc'
      },
      {
        id: 'hydro1', icon: '🧂', name: 'Salt hydrolysis: four types of salt and the nature of their solutions', sec: '8.8 and 8.8.1',
        idea: '<p>Salts are strong electrolytes and dissociate completely in water. If one of the ions then reacts with water, giving H₃O⁺ or OH⁻ and changing the pH, the process is called <b>salt hydrolysis</b>. It is the reverse of neutralisation: salt + water ⇌ acid + base.</p><p>The ion that hydrolyses is always the one that came from the <b>weak</b> parent, because it is a relatively strong conjugate base or acid. The ion from a strong parent (Na⁺, K⁺, Cl⁻, NO₃⁻, SO₄²⁻) is too weak to react with water.</p><ul><li><b>Strong acid + strong base</b> (NaCl, NaNO₃, KCl, Na₂SO₄): neither ion reacts with water. [H⁺] = [OH⁻]; the solution is <b>neutral</b>, pH 7.</li><li><b>Weak acid + strong base</b> (CH₃COONa, Na₂CO₃, KCN, HCOONa): the anion takes H⁺ from water, CH₃COO⁻ + H₂O ⇌ CH₃COOH + OH⁻ (<b>anionic hydrolysis</b>). [OH⁻] &gt; [H⁺]: <b>basic</b>, pH &gt; 7.</li><li><b>Strong acid + weak base</b> (NH₄Cl, NH₄NO₃, CuSO₄, FeCl₃, C₆H₅NH₃Cl): the cation gives H⁺ to water, NH₄⁺ + H₂O ⇌ NH₄OH + H⁺ (<b>cationic hydrolysis</b>). [H⁺] &gt; [OH⁻]: <b>acidic</b>, pH &lt; 7.</li><li><b>Weak acid + weak base</b> (CH₃COONH₄, NH₄CN, HCOONH₄): both ions hydrolyse. The solution is neutral if Kₐ = K_b, acidic if Kₐ &gt; K_b and basic if Kₐ &lt; K_b.</li></ul><p>Hydrated metal ions with high charge or small size, such as Fe³⁺, Al³⁺ and Cu²⁺, pull electron density from their water ligands and release H⁺, which is why solutions of FeCl₃, AlCl₃ and CuSO₄ are acidic.</p>',
        fig: FIG_SALT, cap: 'Read the salt back to its parent acid and base; the weak partner tells you which ion hydrolyses and which way the pH moves.',
        f: [
          ['Salt hydrolysis', 'reaction of a cation or anion of a salt with water, changing [H⁺] or [OH⁻]: the reverse of neutralisation'],
          ['Strong acid + strong base', 'no hydrolysis, neutral, pH = 7 (NaCl, KNO₃, Na₂SO₄)'],
          ['Weak acid + strong base', 'anionic hydrolysis, basic, pH &gt; 7 (CH₃COONa, Na₂CO₃, KCN)'],
          ['Strong acid + weak base', 'cationic hydrolysis, acidic, pH &lt; 7 (NH₄Cl, CuSO₄, FeCl₃)'],
          ['Weak acid + weak base', 'both ions hydrolyse; pH depends on Kₐ against K_b (CH₃COONH₄ about neutral)']
        ],
        rx: [
          ['CH₃COO⁻ + H₂O ⇌ CH₃COOH + OH⁻', 'anionic hydrolysis: sodium acetate is basic'],
          ['CO₃²⁻ + H₂O ⇌ HCO₃⁻ + OH⁻', 'washing soda solution is basic'],
          ['CN⁻ + H₂O ⇌ HCN + OH⁻', 'KCN solution is basic'],
          ['NH₄⁺ + H₂O ⇌ NH₄OH + H⁺', 'cationic hydrolysis: NH₄Cl is acidic'],
          ['[Fe(H₂O)₆]³⁺ + H₂O ⇌ [Fe(H₂O)₅(OH)]²⁺ + H₃O⁺', 'hydrated Fe³⁺ makes FeCl₃ solution acidic'],
          ['CH₃COO⁻ + NH₄⁺ + H₂O ⇌ CH₃COOH + NH₄OH', 'both ions of ammonium acetate hydrolyse']
        ],
        ex: [
          ['Predict whether aqueous solutions of sodium formate, anilinium chloride and potassium cyanide are acidic, basic or neutral.', 'Sodium formate HCOONa: weak acid (HCOOH) + strong base: <b>basic</b>.<br>Anilinium chloride C₆H₅NH₃Cl: strong acid (HCl) + weak base (aniline): <b>acidic</b>.<br>Potassium cyanide KCN: weak acid (HCN) + strong base: <b>basic</b>.'],
          ['Ammonium formate solution is slightly acidic but ammonium cyanide solution is basic. Explain. (Kₐ: HCOOH 1.8 × 10⁻⁴, HCN 4.9 × 10⁻¹⁰; K_b of NH₄OH 1.8 × 10⁻⁵)', 'Both are salts of a weak acid and a weak base, so the result depends on Kₐ against K_b.<br>HCOONH₄: Kₐ (1.8 × 10⁻⁴) &gt; K_b (1.8 × 10⁻⁵), so NH₄⁺ hydrolysis wins: <b>acidic</b> (pH = 7 + ½(3.74) − ½(4.74) = 6.5).<br>NH₄CN: Kₐ (4.9 × 10⁻¹⁰) &lt; K_b, so CN⁻ hydrolysis wins: <b>basic</b> (pH ≈ 9.3).']
        ],
        rules: [['The ion from the weak parent hydrolyses; the strong parent decides nothing.', 'For a weak-weak salt, compare Kₐ and K_b: the one with the larger constant wins (larger Kₐ: acidic).'], ['Salts of Na⁺ or K⁺ with Cl⁻, NO₃⁻ or SO₄²⁻ are neutral.', 'Salts of the same cations with acetate, carbonate, cyanide, formate or phosphate are basic.']],
        hooks: [['Strong wins the pH', 'Strong acid parent: acidic salt. Strong base parent: basic salt. Both strong: neutral.'], ['Weak hydrolyses', 'The ion from the weak partner is the one that reacts with water.']],
        mist: ['Calling sodium acetate solution neutral because it is a salt. It is basic.', 'Saying NH₄Cl hydrolysis gives NH₃ and HCl gas. In solution it gives NH₄OH (or NH₃) and H⁺ ions.', 'Calling every ammonium salt acidic. Ammonium acetate is neutral and ammonium cyanide is basic.'],
        board: 'Very common 1-mark items: the nature of solutions of given salts (sodium acetate, NH₄Cl, NaNO₃, sodium formate, anilinium chloride, KCN) and which salt does not hydrolyse. A 2-mark question may ask you to define hydrolysis and give an example of each type.',
        ask: ['1 mark: nature of aqueous solutions of three given salts', '1 mark: which salt does not hydrolyse', '2 marks: what is salt hydrolysis? Give one example of anionic and one of cationic hydrolysis'],
        lab: 'saltsort'
      },
      {
        id: 'hydro2', icon: '📐', name: 'Hydrolysis constant, degree of hydrolysis and pH of salt solutions', sec: '8.8.2, 8.8.3 and 8.8.4',
        idea: '<p>Each type of hydrolysis has an equilibrium constant, the <b>hydrolysis constant K_h</b>, and a <b>degree of hydrolysis h</b>, the fraction of the salt hydrolysed at equilibrium. Combining them with Kₐ, K_b and K_w gives the pH.</p><p><b>Weak acid + strong base</b> (CH₃COONa, concentration C):</p><ul><li>$K_h = \\frac{K_w}{K_a}$, $h = \\sqrt{\\frac{K_h}{C}} = \\sqrt{\\frac{K_w}{K_a C}}$</li><li>$[OH^-] = \\sqrt{K_h C}$ and $pH = 7 + \\frac{1}{2}pK_a + \\frac{1}{2}\\log C$</li></ul><p><b>Strong acid + weak base</b> (NH₄Cl):</p><ul><li>$K_h = \\frac{K_w}{K_b}$, $h = \\sqrt{\\frac{K_w}{K_b C}}$</li><li>$[H^+] = \\sqrt{K_h C}$ and $pH = 7 - \\frac{1}{2}pK_b - \\frac{1}{2}\\log C$</li></ul><p><b>Weak acid + weak base</b> (CH₃COONH₄):</p><ul><li>$K_h = \\frac{K_w}{K_a K_b}$, $h = \\sqrt{K_h}$ (independent of concentration)</li><li>$pH = 7 + \\frac{1}{2}pK_a - \\frac{1}{2}pK_b$ (also independent of concentration)</li></ul><p>Patterns to notice: the weaker the parent acid (larger pKₐ), the more its salt hydrolyses and the more basic the solution; h rises on dilution for the first two types, like α in Ostwald’s law.</p>',
        f: [
          ['Weak acid + strong base', '$K_h = \\frac{K_w}{K_a}$, $h = \\sqrt{\\frac{K_w}{K_a C}}$, $pH = 7 + \\frac{1}{2}pK_a + \\frac{1}{2}\\log C$'],
          ['Strong acid + weak base', '$K_h = \\frac{K_w}{K_b}$, $h = \\sqrt{\\frac{K_w}{K_b C}}$, $pH = 7 - \\frac{1}{2}pK_b - \\frac{1}{2}\\log C$'],
          ['Weak acid + weak base', '$K_h = \\frac{K_w}{K_a K_b}$, $h = \\sqrt{K_h}$, $pH = 7 + \\frac{1}{2}pK_a - \\frac{1}{2}pK_b$'],
          ['Degree of hydrolysis', 'h = fraction of the salt hydrolysed at equilibrium; % hydrolysis = 100h'],
          ['Effect of dilution', 'h increases on dilution for the first two types; it does not depend on C for weak-weak salts']
        ],
        der: [
          {
            kind: 'Derivation', h: 'Salt of a strong base and a weak acid (CH₃COONa): derive K_h, h and pH',
            steps: [
              'CH₃COONa → CH₃COO⁻ + Na⁺. The acetate ion hydrolyses: CH₃COO⁻ + H₂O ⇌ CH₃COOH + OH⁻, so $K_h = \\frac{[CH_3COOH][OH^-]}{[CH_3COO^-]}$.',
              'Multiply numerator and denominator by [H⁺]: $K_h = \\frac{[CH_3COOH]}{[CH_3COO^-][H^+]}\\times[H^+][OH^-]$. The first factor is $\\frac{1}{K_a}$ and the second is $K_w$, so $K_h = \\frac{K_w}{K_a}$.',
              'Let C be the salt concentration and h the degree of hydrolysis. At equilibrium: [CH₃COO⁻] = C(1 − h), [CH₃COOH] = [OH⁻] = Ch. Then $K_h = \\frac{(Ch)(Ch)}{C(1-h)} \\approx h^2 C$ since h is small.',
              'So $h = \\sqrt{\\frac{K_h}{C}} = \\sqrt{\\frac{K_w}{K_a C}}$ and $[OH^-] = Ch = \\sqrt{K_h C} = \\sqrt{\\frac{K_w C}{K_a}}$.',
              'Take −log: $pOH = \\frac{1}{2}pK_w - \\frac{1}{2}pK_a - \\frac{1}{2}\\log C$.',
              'pH = pK_w − pOH = $\\frac{1}{2}pK_w + \\frac{1}{2}pK_a + \\frac{1}{2}\\log C$, and with $pK_w = 14$: $pH = 7 + \\frac{1}{2}pK_a + \\frac{1}{2}\\log C$.'
            ],
            res: '$K_h = \\frac{K_w}{K_a}$, $h = \\sqrt{\\frac{K_w}{K_a C}}$, $pH = 7 + \\frac{1}{2}pK_a + \\frac{1}{2}\\log C$ (above 7: basic).'
          },
          {
            kind: 'Derivation', h: 'Salt of a strong acid and a weak base (NH₄Cl): derive K_h, h and pH',
            steps: [
              'NH₄Cl → NH₄⁺ + Cl⁻. The ammonium ion hydrolyses: NH₄⁺ + H₂O ⇌ NH₄OH + H⁺, so $K_h = \\frac{[NH_4OH][H^+]}{[NH_4^+]}$.',
              'Multiply numerator and denominator by [OH⁻]: $K_h = \\frac{[NH_4OH]}{[NH_4^+][OH^-]}\\times[H^+][OH^-] = \\frac{K_w}{K_b}$.',
              'With salt concentration C and degree of hydrolysis h: [NH₄⁺] = C(1 − h), [NH₄OH] = [H⁺] = Ch, so $K_h \\approx h^2 C$ and $h = \\sqrt{\\frac{K_w}{K_b C}}$.',
              '$[H^+] = Ch = \\sqrt{K_h C} = \\sqrt{\\frac{K_w C}{K_b}}$.',
              'Take −log: $pH = \\frac{1}{2}pK_w - \\frac{1}{2}pK_b - \\frac{1}{2}\\log C = 7 - \\frac{1}{2}pK_b - \\frac{1}{2}\\log C$.'
            ],
            res: '$K_h = \\frac{K_w}{K_b}$, $h = \\sqrt{\\frac{K_w}{K_b C}}$, $pH = 7 - \\frac{1}{2}pK_b - \\frac{1}{2}\\log C$ (below 7: acidic).'
          },
          {
            kind: 'Derivation', h: 'Salt of a weak acid and a weak base (CH₃COONH₄): derive K_h, h and pH',
            steps: [
              'Both ions hydrolyse: CH₃COO⁻ + NH₄⁺ + H₂O ⇌ CH₃COOH + NH₄OH, so $K_h = \\frac{[CH_3COOH][NH_4OH]}{[CH_3COO^-][NH_4^+]}$.',
              'Multiply numerator and denominator by [H⁺][OH⁻]: $K_h = \\frac{[CH_3COOH]}{[CH_3COO^-][H^+]}\\times\\frac{[NH_4OH]}{[NH_4^+][OH^-]}\\times[H^+][OH^-] = \\frac{K_w}{K_a K_b}$.',
              'With concentration C and degree of hydrolysis h: [CH₃COO⁻] = [NH₄⁺] = C(1 − h), [CH₃COOH] = [NH₄OH] = Ch. So $K_h = \\frac{h^2}{(1-h)^2} \\approx h^2$ and $h = \\sqrt{K_h} = \\sqrt{\\frac{K_w}{K_a K_b}}$.',
              'From the acid equilibrium, $[H^+] = K_a\\frac{[CH_3COOH]}{[CH_3COO^-]} = K_a\\frac{h}{1-h} \\approx K_a h = K_a\\sqrt{\\frac{K_w}{K_a K_b}} = \\sqrt{\\frac{K_w K_a}{K_b}}$.',
              'Take −log: $pH = \\frac{1}{2}pK_w + \\frac{1}{2}pK_a - \\frac{1}{2}pK_b = 7 + \\frac{1}{2}pK_a - \\frac{1}{2}pK_b$.'
            ],
            res: '$K_h = \\frac{K_w}{K_a K_b}$, $h = \\sqrt{K_h}$, $pH = 7 + \\frac{1}{2}pK_a - \\frac{1}{2}pK_b$: neutral when Kₐ = K_b.'
          }
        ],
        ex: [
          ['Find K_h, h and pH of 0.1 M sodium acetate. (pKₐ of acetic acid = 4.74)', 'Kₐ = antilog(−4.74) = 1.82 × 10⁻⁵.<br>$K_h = \\frac{K_w}{K_a} = \\frac{10^{-14}}{1.82\\times10^{-5}} = 5.50\\times10^{-10}$.<br>$h = \\sqrt{\\frac{K_h}{C}} = \\sqrt{5.50\\times10^{-9}} = 7.4\\times10^{-5}$ (0.0074%).<br>pH = 7 + ½(4.74) + ½ log 0.1 = 7 + 2.37 − 0.50 = <b>8.87</b>.'],
          ['Find K_h, h and pH of 0.05 M Na₂CO₃. (pKₐ of HCO₃⁻ = 10.26)', 'CO₃²⁻ + H₂O ⇌ HCO₃⁻ + OH⁻; the parent acid of CO₃²⁻ is HCO₃⁻.<br>Kₐ = antilog(−10.26) = 5.50 × 10⁻¹¹; $K_h = \\frac{10^{-14}}{5.50\\times10^{-11}} = 1.82\\times10^{-4}$.<br>$h = \\sqrt{\\frac{1.82\\times10^{-4}}{0.05}} = 6.0\\times10^{-2}$ (6%).<br>pH = 7 + ½(10.26) + ½ log 0.05 = 7 + 5.13 − 0.65 = <b>11.48</b>.'],
          ['Find K_h, h and pH of 0.1 M NH₄Cl. (K_b = 1.8 × 10⁻⁵, pK_b = 4.74)', '$K_h = \\frac{10^{-14}}{1.8\\times10^{-5}} = 5.56\\times10^{-10}$.<br>$h = \\sqrt{\\frac{5.56\\times10^{-10}}{0.1}} = 7.45\\times10^{-5}$.<br>pH = 7 − ½(4.74) − ½ log 0.1 = 7 − 2.37 + 0.50 = <b>5.13</b>.'],
          ['Find the degree of hydrolysis and pH of 0.1 M ammonium acetate. (Kₐ = K_b = 1.8 × 10⁻⁵)', '$K_h = \\frac{K_w}{K_a K_b} = \\frac{10^{-14}}{(1.8\\times10^{-5})^2} = 3.09\\times10^{-5}$.<br>$h = \\sqrt{K_h} = 5.56\\times10^{-3}$ (0.56%).<br>pH = 7 + ½pKₐ − ½pK_b = <b>7</b>, since pKₐ = pK_b.']
        ],
        rules: [['Weak acid salt: plus signs (7 + ½pKₐ + ½log C). Weak base salt: minus signs (7 − ½pK_b − ½log C).', 'log C is negative for C below 1 M, so the last term lowers the pH of a basic salt and raises the pH of an acidic salt.'], ['For a weak-weak salt, concentration drops out of both h and pH.', 'If a question gives C for ammonium acetate, you do not need it for pH.']],
        hooks: [['K_h = K_w divided by the weak partner’s constant', 'Kₐ for anionic, K_b for cationic, Kₐ K_b for both.'], ['Half of everything', 'Each pH formula is ½pK_w plus or minus halves of pKₐ, pK_b and log C.']],
        mist: ['Writing K_h = K_a/K_w. It is K_w divided by Kₐ.', 'Using pKₐ of H₂CO₃ (6.35) for Na₂CO₃. The ion that hydrolyses is CO₃²⁻, whose parent acid is HCO₃⁻ (pKₐ about 10.3; the book uses 10.26).', 'Mixing the signs: getting pH below 7 for sodium acetate means a sign has gone wrong.', 'For ammonium acetate, taking h = √(K_h/C). For a weak-weak salt h = √K_h.'],
        board: 'One of the four regular long answers: derive K_h, h and pH for one type of salt (5 marks, often with a numerical). The other types come as 3-mark derivations or 2 and 3-mark sums, for example the pH of 0.1 M sodium acetate or K_h of NH₄Cl.',
        ask: ['1 mark: K_h of NH₄Cl from K_b', '2 marks: degree of hydrolysis of ammonium acetate', '3 marks: K_h, h and pH of 0.05 M Na₂CO₃', '5 marks: derive K_h, h and pH for a salt of a strong acid and a weak base'],
        lab: 'hydrocalc'
      },
      {
        id: 'ksp', icon: '🧊', name: 'Solubility product and molar solubility', sec: '8.9 and 8.9.1',
        idea: '<p>A <b>sparingly soluble</b> salt such as AgCl, BaSO₄ or PbI₂ dissolves only slightly. In a saturated solution the undissolved solid is in dynamic equilibrium with its ions: AgCl(s) ⇌ Ag⁺(aq) + Cl⁻(aq). This is a heterogeneous equilibrium; the "concentration" of the pure solid is constant and is left out.</p><p>The <b>solubility product K_sp</b> is the product of the molar concentrations of the ions in a saturated solution, each raised to the power of its coefficient in the balanced dissolution equation. For a salt $X_mY_n$ ⇌ mXⁿ⁺ + nYᵐ⁻:</p><p>$K_{sp} = [X^{n+}]^m[Y^{m-}]^n$</p><p>The <b>molar solubility s</b> is the number of moles of the salt that dissolve in one litre to give a saturated solution. Each mole that dissolves gives m moles of cation and n moles of anion, so [Xⁿ⁺] = ms and [Yᵐ⁻] = ns, and</p><p>$K_{sp} = (ms)^m(ns)^n = m^m n^n s^{m+n}$</p><ul><li>AB type (AgCl, BaSO₄): $K_{sp} = s^2$</li><li>AB₂ or A₂B type (PbI₂, CaF₂, Ag₂CrO₄, Hg₂Cl₂): $K_{sp} = 4s^3$</li><li>AB₃ type (Al(OH)₃): $K_{sp} = 27s^4$</li><li>A₃B₂ type (Ca₃(PO₄)₂): $K_{sp} = 108s^5$</li></ul><p>K_sp is constant at a given temperature. Compare solubilities directly from K_sp only for salts of the same type; for different types, work out s first.</p><p>Solubility is often given in g L⁻¹: divide by the molar mass to get s in mol L⁻¹ before using it.</p>',
        fig: FIG_KSP, cap: 'In a saturated solution, ions leave the solid as fast as they return to it. K_sp is written from the ions only.',
        f: [
          ['Solubility product', 'product of molar ion concentrations in a saturated solution, each raised to its stoichiometric coefficient'],
          ['General form for XₘYₙ', '$K_{sp} = [X^{n+}]^m[Y^{m-}]^n = m^m n^n s^{m+n}$'],
          ['AB (AgCl, BaSO₄, AgBr)', '$K_{sp} = s^2$, $s = \\sqrt{K_{sp}}$'],
          ['AB₂ / A₂B (PbI₂, CaF₂, Ag₂CrO₄)', '$K_{sp} = 4s^3$, $s = \\sqrt[3]{\\frac{K_{sp}}{4}}$'],
          ['A₃B₂ (Ca₃(PO₄)₂)', '$K_{sp} = 108s^5$'],
          ['Hg₂Cl₂', 'gives Hg₂²⁺ (a dimer) + 2Cl⁻, so $K_{sp} = [Hg_2^{2+}][Cl^-]^2 = 4s^3$'],
          ['Units of s', 'mol L⁻¹ = (solubility in g L⁻¹) ÷ (molar mass in g mol⁻¹)']
        ],
        rx: [
          ['AgCl(s) ⇌ Ag⁺(aq) + Cl⁻(aq)', '$K_{sp} = [Ag^+][Cl^-] = s^2$'],
          ['BaSO₄(s) ⇌ Ba²⁺(aq) + SO₄²⁻(aq)', '$K_{sp} = s^2$'],
          ['Ag₂CrO₄(s) ⇌ 2Ag⁺(aq) + CrO₄²⁻(aq)', '$K_{sp} = (2s)^2(s) = 4s^3$'],
          ['PbI₂(s) ⇌ Pb²⁺(aq) + 2I⁻(aq)', '$K_{sp} = s(2s)^2 = 4s^3$'],
          ['Ca₃(PO₄)₂(s) ⇌ 3Ca²⁺(aq) + 2PO₄³⁻(aq)', '$K_{sp} = (3s)^3(2s)^2 = 108s^5$']
        ],
        der: [
          {
            kind: 'Derivation', h: 'Relate K_sp to the molar solubility s for a salt XₘYₙ',
            steps: [
              'The saturated solution has the equilibrium XₘYₙ(s) ⇌ mXⁿ⁺(aq) + nYᵐ⁻(aq).',
              'The solid’s concentration is constant, so $K_{sp} = [X^{n+}]^m[Y^{m-}]^n$.',
              'If s mol of the salt dissolves per litre, it gives ms mol of Xⁿ⁺ and ns mol of Yᵐ⁻: [Xⁿ⁺] = ms, [Yᵐ⁻] = ns.',
              'Substitute: $K_{sp} = (ms)^m(ns)^n = m^m n^n s^{m+n}$.',
              'Examples: BaSO₄ (m = n = 1): $K_{sp} = s^2$. Ag₂CrO₄ (m = 2, n = 1): $K_{sp} = 2^2\\cdot1\\cdot s^3 = 4s^3$. Ca₃(PO₄)₂ (m = 3, n = 2): $K_{sp} = 27\\times4\\times s^5 = 108s^5$.'
            ],
            res: '$K_{sp} = m^m n^n s^{m+n}$'
          }
        ],
        ex: [
          ['The solubility of BaSO₄ in water is 2.42 × 10⁻³ g L⁻¹ at 298 K. Find K_sp. (Molar mass 233.4 g mol⁻¹)', '$s = \\frac{2.42\\times10^{-3}}{233.4} = 1.037\\times10^{-5}$ mol L⁻¹.<br>$K_{sp} = s^2 = (1.037\\times10^{-5})^2 = $ <b>1.08 × 10⁻¹⁰</b>.'],
          ['K_sp of PbI₂ is 3.2 × 10⁻⁸. Find its molar solubility.', 'PbI₂ ⇌ Pb²⁺ + 2I⁻: $K_{sp} = 4s^3$.<br>$s^3 = \\frac{3.2\\times10^{-8}}{4} = 8\\times10^{-9}$, so $s = $ <b>2 × 10⁻³ mol L⁻¹</b>.'],
          ['A saturated solution of CaF₂ has [Ca²⁺] = 3.3 × 10⁻⁴ M. Find K_sp.', 'CaF₂ ⇌ Ca²⁺ + 2F⁻; s = [Ca²⁺] = 3.3 × 10⁻⁴ M and [F⁻] = 2s = 6.6 × 10⁻⁴ M.<br>$K_{sp} = [Ca^{2+}][F^-]^2 = 3.3\\times10^{-4}\\times(6.6\\times10^{-4})^2 = 4s^3 = $ <b>1.44 × 10⁻¹⁰</b>.'],
          ['Write K_sp of Ca₃(PO₄)₂ and of Hg₂Cl₂ in terms of s.', 'Ca₃(PO₄)₂ ⇌ 3Ca²⁺ + 2PO₄³⁻: $K_{sp} = (3s)^3(2s)^2 = 108s^5$.<br>Hg₂Cl₂ ⇌ Hg₂²⁺ + 2Cl⁻: $K_{sp} = (s)(2s)^2 = 4s^3$.']
        ],
        rules: [['Raise each ion’s concentration to its coefficient, and remember that coefficient also multiplies s.', 'For Ag₂CrO₄, [Ag⁺] = 2s, so the Ag⁺ term is (2s)², not 2s².'], ['A smaller K_sp means a less soluble salt, but only among salts of the same formula type.', 'AgCl (K_sp 1.8 × 10⁻¹⁰, s = 1.3 × 10⁻⁵ M) is less soluble than Ag₂CrO₄ (K_sp 1.1 × 10⁻¹², s = 6.5 × 10⁻⁵ M) despite its larger K_sp.']],
        hooks: [['K_sp = mᵐ nⁿ s^(m+n)', 'Count ions: 2 ions gives s², 3 gives 4s³, 4 gives 27s⁴, 5 gives 108s⁵.'], ['Hg₂Cl₂ is mercury(I): Hg₂²⁺ travels as a pair', 'So it is an AB₂ type salt, 4s³, not A₂B₂.']],
        mist: ['Writing K_sp of Ag₂CrO₄ as 2s³ or s³. It is (2s)²·s = 4s³.', 'Putting the solid in the K_sp expression.', 'Using solubility in g L⁻¹ directly without dividing by the molar mass.', 'Treating Hg₂Cl₂ as Hg⁺ + Cl⁻, giving s².'],
        board: 'A dependable source of marks: define solubility product (2 marks), write K_sp in terms of s for given salts (1 or 2 marks), and find K_sp from solubility or solubility from K_sp (2 or 3 marks). Book-back MCQs ask for K_sp of BaSO₄ from g L⁻¹ and the solubility of PbI₂.',
        ask: ['1 mark: relation of K_sp and s for Ag₂CrO₄', '2 marks: define solubility product; K_sp of Ca₃(PO₄)₂ in terms of s', '3 marks: K_sp from solubility in g L⁻¹', '5 marks: derive K_sp = mᵐnⁿs^(m+n) with examples'],
        lab: 'kspcalc'
      },
      {
        id: 'precip', icon: '⬇️', name: 'Ionic product, common ion and predicting precipitation', sec: '8.9 (solubility product and precipitation)',
        idea: '<p>To decide whether a salt will precipitate when two solutions are mixed, compare the <b>ionic product</b> with K_sp. The ionic product has the same form as K_sp but uses the concentrations present at that moment (for example, just after mixing), not the equilibrium values.</p><ul><li><b>Ionic product &gt; K_sp</b>: the solution is supersaturated; the salt <b>precipitates</b> until the product falls to K_sp.</li><li><b>Ionic product = K_sp</b>: saturated; equilibrium, no change.</li><li><b>Ionic product &lt; K_sp</b>: unsaturated; <b>no precipitate</b>, and more solid could dissolve.</li></ul><p><b>Step 1</b> in every mixing problem: find each ion’s concentration in the <b>total volume</b> after mixing (moles of ion ÷ total litres). Then raise to the powers and compare.</p><p><b>Common ion and solubility.</b> A sparingly soluble salt is far less soluble in a solution that already has one of its ions. In 0.1 M NaCl, [Cl⁻] is fixed at about 0.1 M, so AgCl dissolves only until [Ag⁺] = K_sp/0.1. This is the common ion effect applied to solubility; it is why excess precipitant is used in gravimetric analysis.</p><p><b>Precipitating a hydroxide.</b> From K_sp you can find the [OH⁻], and hence the pH, at which a metal hydroxide just starts to precipitate. This is the basis of the separation of group III hydroxides from Mg²⁺ in salt analysis.</p>',
        fig: FIG_IP, cap: 'Compare the ionic product with K_sp. Above the line the solution is supersaturated and the salt comes out of solution.',
        f: [
          ['Ionic product (Q)', 'same form as K_sp, but with the actual (initial) concentrations, for example just after mixing'],
          ['Q &gt; K_sp', 'supersaturated: precipitation occurs'],
          ['Q = K_sp', 'saturated: equilibrium'],
          ['Q &lt; K_sp', 'unsaturated: no precipitation'],
          ['After mixing volumes V₁ and V₂', 'concentration of each ion = (moles of that ion) ÷ (V₁ + V₂)'],
          ['AB salt in a common ion of concentration c', '$s = \\frac{K_{sp}}{c}$ (much smaller than $\\sqrt{K_{sp}}$ in water)']
        ],
        rx: [
          ['Pb(NO₃)₂ + 2NaCl → PbCl₂↓ + 2NaNO₃', 'white PbCl₂ precipitates if [Pb²⁺][Cl⁻]² &gt; K_sp'],
          ['AgNO₃ + NaCl → AgCl↓ + NaNO₃', 'white curdy AgCl; K_sp = 1.8 × 10⁻¹⁰'],
          ['BaCl₂ + Na₂SO₄ → BaSO₄↓ + 2NaCl', 'white BaSO₄; test for sulphate'],
          ['Al³⁺ + 3OH⁻ → Al(OH)₃↓', 'precipitates once [Al³⁺][OH⁻]³ exceeds K_sp']
        ],
        ex: [
          ['1 mL of 0.1 M Pb(NO₃)₂ is mixed with 0.5 mL of 0.2 M NaCl. Will PbCl₂ precipitate? (K_sp = 1.2 × 10⁻⁵)', 'Total volume = 1.5 mL.<br>[Pb²⁺] = (0.1 × 1)/1.5 = 6.67 × 10⁻² M; [Cl⁻] = (0.2 × 0.5)/1.5 = 6.67 × 10⁻² M.<br>Ionic product = [Pb²⁺][Cl⁻]² = (6.67 × 10⁻²)³ = 2.96 × 10⁻⁴ (the book rounds to 6.7 × 10⁻² and gets 3.01 × 10⁻⁴).<br>2.96 × 10⁻⁴ &gt; 1.2 × 10⁻⁵, so <b>PbCl₂ precipitates</b>.'],
          ['0.150 L of 0.10 M Pb(NO₃)₂ is mixed with 0.100 L of 0.20 M NaCl. Will a precipitate form? (K_sp of PbCl₂ = 1.2 × 10⁻⁵)', 'Total volume = 0.250 L.<br>[Pb²⁺] = 0.015 mol/0.250 L = 0.060 M; [Cl⁻] = 0.020 mol/0.250 L = 0.080 M.<br>Ionic product = 0.060 × (0.080)² = 3.84 × 10⁻⁴ &gt; 1.2 × 10⁻⁵: <b>yes, PbCl₂ precipitates</b>.'],
          ['Find the molar solubility of AgCl (K_sp = 1.8 × 10⁻¹⁰) in (i) pure water (ii) 0.1 M NaCl.', '(i) $s = \\sqrt{1.8\\times10^{-10}} = 1.34\\times10^{-5}$ M.<br>(ii) [Cl⁻] ≈ 0.1 M from NaCl: $s\\times0.1 = 1.8\\times10^{-10}$, so $s = $ <b>1.8 × 10⁻⁹ M</b>, about 7500 times less than in water.'],
          ['Find the molar solubility of Ag₂CrO₄ in 0.1 M K₂CrO₄. (K_sp = 1.1 × 10⁻¹²)', '[CrO₄²⁻] ≈ 0.1 M; [Ag⁺] = 2s.<br>$(2s)^2\\times0.1 = 1.1\\times10^{-12}$, so $s^2 = 2.75\\times10^{-12}$ and $s = $ <b>1.66 × 10⁻⁶ M</b>.'],
          ['At what pH does Al(OH)₃ just begin to precipitate from a solution 1.0 × 10⁻³ M in Al³⁺? (K_sp = 1 × 10⁻¹⁵)', '$[Al^{3+}][OH^-]^3 = K_{sp}$: $[OH^-]^3 = \\frac{1\\times10^{-15}}{1\\times10^{-3}} = 1\\times10^{-12}$, so [OH⁻] = 10⁻⁴ M.<br>pOH = 4, so pH = <b>10</b>.<br>(Use the K_sp given in the question. The measured K_sp of Al(OH)₃ is far smaller, about 10⁻³³, so in practice it begins to precipitate near pH 4.)']
        ],
        rules: [['Always dilute first: concentrations after mixing, in the total volume.', 'Forgetting this is the most common reason for a wrong yes or no.'], ['A common ion lowers solubility; K_sp itself is unchanged.', 'Only temperature changes K_sp.']],
        hooks: [['Q over K, it falls out', 'Ionic product above K_sp: precipitate.'], ['Common ion, crumbling solubility', 'AgCl is about 7500 times less soluble in 0.1 M NaCl than in water.']],
        mist: ['Using the concentrations before mixing in the ionic product.', 'Forgetting to square [Cl⁻] for PbCl₂.', 'Saying adding NaCl lowers K_sp of AgCl. It lowers the solubility; K_sp is constant.', 'For Ag₂CrO₄ in K₂CrO₄, writing [Ag⁺] = s instead of 2s.'],
        board: 'Book-back numericals come straight from here: whether PbCl₂ precipitates on mixing, solubility of AgCl or Ag₂CrO₄ in a common ion, and the pH at which Al(OH)₃ precipitates (2 or 3 marks). Part IV may pair the K_sp derivation with a precipitation sum.',
        ask: ['1 mark: when is a solution unsaturated?', '1 mark: solubility of AgCl in 0.1 M NaCl', '3 marks: will PbCl₂ precipitate on mixing?', '3 marks: pH at which a hydroxide precipitates'],
        lab: 'kspcalc'
      }
    ],
    sheet: [
      {
        h: 'Formulas', head: ['Quantity', 'Formula', 'Note'],
        rows: [
          ['Ionic product of water', '$K_w = [H_3O^+][OH^-]$', '$1\\times10^{-14}$ at 25 °C; rises with T'],
          ['pH and pOH', '$pH = -\\log[H_3O^+]$, $pOH = -\\log[OH^-]$', '$pH + pOH = 14$ at 25 °C'],
          ['Conjugate pair', '$K_a K_b = K_w$', '$pK_a + pK_b = 14$'],
          ['Ostwald’s dilution law', '$K_a = \\frac{\\alpha^2 C}{1-\\alpha} \\approx \\alpha^2 C$', '$\\alpha = \\sqrt{K_a/C}$'],
          ['Weak acid', '$[H^+] = \\sqrt{K_a C}$', '$pH = \\frac{1}{2}pK_a - \\frac{1}{2}\\log C$'],
          ['Weak base', '$[OH^-] = \\sqrt{K_b C}$', '$pOH = \\frac{1}{2}pK_b - \\frac{1}{2}\\log C$'],
          ['Acidic buffer', '$pH = pK_a + \\log\\frac{[salt]}{[acid]}$', 'Henderson-Hasselbalch'],
          ['Basic buffer', '$pOH = pK_b + \\log\\frac{[salt]}{[base]}$', '$pH = 14 - pOH$'],
          ['Buffer index', '$\\beta = \\frac{dB}{d(pH)}$', 'Van Slyke'],
          ['Weak acid + strong base salt', '$K_h = \\frac{K_w}{K_a}$, $h = \\sqrt{\\frac{K_h}{C}}$', '$pH = 7 + \\frac{1}{2}pK_a + \\frac{1}{2}\\log C$'],
          ['Strong acid + weak base salt', '$K_h = \\frac{K_w}{K_b}$, $h = \\sqrt{\\frac{K_h}{C}}$', '$pH = 7 - \\frac{1}{2}pK_b - \\frac{1}{2}\\log C$'],
          ['Weak acid + weak base salt', '$K_h = \\frac{K_w}{K_a K_b}$, $h = \\sqrt{K_h}$', '$pH = 7 + \\frac{1}{2}pK_a - \\frac{1}{2}pK_b$'],
          ['Solubility product', '$K_{sp} = m^m n^n s^{m+n}$', 'for XₘYₙ'],
          ['Precipitation', 'ionic product &gt; K_sp', 'precipitate forms']
        ]
      },
      {
        h: 'K_sp in terms of molar solubility s', head: ['Salt type', 'Example', 'K_sp'],
        rows: [
          ['AB', 'AgCl, AgBr, BaSO₄, CaCO₃', '$s^2$'],
          ['AB₂', 'PbI₂, PbCl₂, CaF₂, Mg(OH)₂, Hg₂Cl₂ (Hg₂²⁺ + 2Cl⁻)', '$4s^3$'],
          ['A₂B', 'Ag₂CrO₄, Ag₂CO₃, Ag₂C₂O₄', '$4s^3$'],
          ['AB₃', 'Al(OH)₃, Fe(OH)₃', '$27s^4$'],
          ['A₃B₂', 'Ca₃(PO₄)₂', '$108s^5$']
        ],
        note: 'Convert g L⁻¹ to mol L⁻¹ before using these. In a common ion of concentration c, fix that ion at c and solve for s.'
      },
      {
        h: 'Theories of acids and bases', head: ['Theory', 'Acid', 'Base', 'Limitation'],
        rows: [
          ['Arrhenius', 'gives H⁺ in water (HCl)', 'gives OH⁻ in water (NaOH)', 'water only; cannot explain NH₃ as a base'],
          ['Lowry-Brønsted (1923)', 'proton donor (HCl, NH₄⁺)', 'proton acceptor (NH₃, H₂O)', 'cannot explain BF₃, AlCl₃ as acids'],
          ['Lewis (1923)', 'electron-pair acceptor (BF₃, Fe³⁺, CO₂)', 'electron-pair donor (NH₃, F⁻, CaO)', 'covers reactions with no proton transfer']
        ]
      },
      {
        h: 'Nature of salt solutions', head: ['Parent acid + base', 'Example', 'Ion that hydrolyses', 'Solution'],
        rows: [
          ['Strong + strong', 'NaCl, KNO₃, Na₂SO₄', 'none', 'neutral, pH 7'],
          ['Weak acid + strong base', 'CH₃COONa, Na₂CO₃, KCN, HCOONa', 'anion', 'basic, pH &gt; 7'],
          ['Strong acid + weak base', 'NH₄Cl, CuSO₄, FeCl₃, C₆H₅NH₃Cl', 'cation', 'acidic, pH &lt; 7'],
          ['Weak acid + weak base', 'CH₃COONH₄, NH₄CN, HCOONH₄', 'both', 'neutral if Kₐ = K_b; else by Kₐ against K_b']
        ]
      },
      {
        h: 'Constants used in this unit (25 °C)', head: ['Quantity', 'Value'],
        rows: [
          ['K_w', '1 × 10⁻¹⁴ mol² dm⁻⁶'],
          ['Kₐ of acetic acid', '1.8 × 10⁻⁵ (pKₐ 4.74)'],
          ['Kₐ of formic acid', '1.8 × 10⁻⁴ (pKₐ 3.74)'],
          ['K_b of NH₄OH', '1.8 × 10⁻⁵ (pK_b 4.74)'],
          ['K_sp of AgCl', '1.8 × 10⁻¹⁰'],
          ['K_sp of PbCl₂ (book)', '1.2 × 10⁻⁵'],
          ['log 2, log 3, log 5', '0.301, 0.477, 0.699']
        ],
        note: 'Questions usually give the constants; these are the values the book uses most.'
      }
    ],
    labs: [
      {
        id: 'phcalc', icon: '📏', title: 'pH calculator: strong and weak acids and bases', desc: 'New numbers every time: pH of strong acids and bases, weak acids and bases by Ostwald’s law, percentage ionisation, acid-base mixtures and [H₃O⁺] from pH.', type: 'calc',
        gens: [
          { name: 'Strong acid', gen: function (R) {
            var a = R.pick([['HCl', 1], ['HNO₃', 1], ['HClO₄', 1], ['H₂SO₄', 2]]), c = R.pick([1, 1.5, 2, 2.5, 3, 4, 5, 6, 8]) * Math.pow(10, -R.int(2, 4)), h = a[1] * c, pH = -lg(h);
            return { q: 'Find the pH of <b>' + cs(c) + ' M ' + a[0] + '</b> at 25 °C.' + (a[1] === 2 ? ' Take both protons as fully ionised, as the textbook does.' : ' It ionises completely.'), ans: pH, unit: '', dp: 2, tol: 0.01,
              steps: (a[1] === 2 ? 'Each H₂SO₄ gives 2H⁺: [H₃O⁺] = 2 × ' + cs(c) + ' = ' + cs(h) + ' M.' : '[H₃O⁺] = ' + cs(c) + ' M (complete ionisation).') + '<br>$pH = -\\log[H_3O^+]$ = −log(' + sci(h, 3) + ') = <b>' + fm(pH, 2) + '</b>.' }; } },
          { name: 'Strong base', gen: function (R) {
            var b = R.pick([['NaOH', 1], ['KOH', 1], ['Ba(OH)₂', 2], ['Ca(OH)₂', 2]]), c = R.pick([1, 1.5, 2, 2.5, 3, 4, 5, 6, 8]) * Math.pow(10, -R.int(2, 4) - (b[0] === 'Ca(OH)₂' ? 1 : 0)), oh = b[1] * c, pOH = -lg(oh), pH = 14 - pOH;
            return { q: 'Find the pH of <b>' + cs(c) + ' M ' + b[0] + '</b> at 25 °C (complete dissociation).', ans: pH, unit: '', dp: 2, tol: 0.01,
              steps: (b[1] === 2 ? 'Each formula unit gives 2OH⁻: [OH⁻] = 2 × ' + cs(c) + ' = ' + cs(oh) + ' M.' : '[OH⁻] = ' + cs(c) + ' M.') + '<br>pOH = −log(' + sci(oh, 3) + ') = ' + fm(pOH, 3) + '.<br>pH = 14 − pOH = <b>' + fm(pH, 2) + '</b>.' }; } },
          { name: 'Weak acid', gen: function (R) {
            var a = R.pick([['acetic acid, CH₃COOH', 1.8e-5], ['formic acid, HCOOH', 1.8e-4], ['benzoic acid, C₆H₅COOH', 6.3e-5], ['hydrocyanic acid, HCN', 4.9e-10], ['hypochlorous acid, HOCl', 3.0e-8]]);
            var C = R.pick([0.01, 0.02, 0.05, 0.1, 0.2, 0.25, 0.4, 0.5, 1].filter(function (c) { return a[1] / c <= 0.0025; })), h = Math.sqrt(a[1] * C), pH = -lg(h);
            return { q: 'Find the pH of <b>' + C + ' M ' + a[0] + '</b>. (Kₐ = ' + sci(a[1], 2) + '; use Ostwald’s approximation)', ans: pH, unit: '', dp: 2, tol: 0.01,
              steps: '$[H^+] = \\sqrt{K_a C}$ = √(' + sci(a[1], 2) + ' × ' + C + ') = √(' + sci(a[1] * C, 3) + ') = ' + sci(h, 3) + ' M.<br>pH = −log(' + sci(h, 3) + ') = <b>' + fm(pH, 2) + '</b>.<br>Check: α = [H⁺]/C = ' + fm(100 * h / C, 3) + '%, small enough for 1 − α ≈ 1.' }; } },
          { name: 'Weak base', gen: function (R) {
            var b = R.pick([['aqueous ammonia, NH₄OH', 1.8e-5], ['methylamine, CH₃NH₂', 4.4e-4], ['pyridine, C₅H₅N', 1.7e-9], ['aniline, C₆H₅NH₂', 4.2e-10]]);
            var C = R.pick([0.01, 0.02, 0.05, 0.1, 0.2, 0.25, 0.4, 0.5, 1].filter(function (c) { return b[1] / c <= 0.0025; })), oh = Math.sqrt(b[1] * C), pOH = -lg(oh), pH = 14 - pOH;
            return { q: 'Find the pH of <b>' + C + ' M ' + b[0] + '</b>. (K_b = ' + sci(b[1], 2) + '; use Ostwald’s approximation)', ans: pH, unit: '', dp: 2, tol: 0.01,
              steps: '$[OH^-] = \\sqrt{K_b C}$ = √(' + sci(b[1], 2) + ' × ' + C + ') = ' + sci(oh, 3) + ' M.<br>pOH = −log(' + sci(oh, 3) + ') = ' + fm(pOH, 3) + '.<br>pH = 14 − ' + fm(pOH, 3) + ' = <b>' + fm(pH, 2) + '</b>.' }; } },
          { name: 'Percentage ionisation', gen: function (R) {
            var w = R.pick([['acetic acid', 1.8e-5, 'Kₐ'], ['formic acid', 1.8e-4, 'Kₐ'], ['aqueous ammonia (NH₄OH)', 1.8e-5, 'K_b'], ['pyridine', 1.7e-9, 'K_b'], ['hydrocyanic acid', 4.9e-10, 'Kₐ']]);
            var C = R.pick([0.01, 0.02, 0.05, 0.06, 0.1, 0.2, 0.5, 1].filter(function (c) { return w[1] / c <= 0.0025; })), al = Math.sqrt(w[1] / C), pc = 100 * al;
            return { q: 'Find the percentage ionisation of <b>' + C + ' M ' + w[0] + '</b>. (' + w[2] + ' = ' + sci(w[1], 2) + ')', ans: pc, unit: '%', dp: 4, show: (pc < 0.01 ? sci(pc, 3) : fm(pc, 4)) + ' %',
              steps: '$\\alpha = \\sqrt{\\frac{K}{C}}$ = √(' + sci(w[1], 2) + ' / ' + C + ') = √(' + sci(w[1] / C, 3) + ') = ' + sci(al, 3) + '.<br>Percentage ionisation = 100α = <b>' + (pc < 0.01 ? sci(pc, 3) : fm(pc, 4)) + ' %</b>.' }; } },
          { name: 'Mixing acid and base', gen: function (R) {
            var Va = R.pick([25, 40, 50, 60, 100]), Ca = R.pick([0.05, 0.1, 0.2]), Vb = R.pick([25, 40, 50, 60, 100]), Cb = R.pick([0.05, 0.1, 0.2]);
            if (Math.abs(Va * Ca - Vb * Cb) < 1e-9) Vb += 10;
            var na = Va * Ca / 1000, nb = Vb * Cb / 1000, V = (Va + Vb) / 1000, ex = Math.abs(na - nb) / V, acid = na > nb, pH = acid ? -lg(ex) : 14 + lg(ex);
            return { q: '<b>' + Va + ' mL of ' + Ca + ' M HCl</b> is mixed with <b>' + Vb + ' mL of ' + Cb + ' M NaOH</b>. Find the pH of the mixture.', ans: pH, unit: '', dp: 2, tol: 0.01,
              steps: 'Moles of HCl = ' + Ca + ' × ' + (Va / 1000) + ' = ' + sci(na, 3) + ' mol; moles of NaOH = ' + Cb + ' × ' + (Vb / 1000) + ' = ' + sci(nb, 3) + ' mol.<br>Excess ' + (acid ? 'HCl' : 'NaOH') + ' = ' + sci(Math.abs(na - nb), 3) + ' mol in ' + (Va + Vb) + ' mL, so ' + (acid ? '[H₃O⁺]' : '[OH⁻]') + ' = ' + sci(ex, 3) + ' M.<br>' + (acid ? 'pH = −log(' + sci(ex, 3) + ') = <b>' + fm(pH, 2) + '</b>.' : 'pOH = −log(' + sci(ex, 3) + ') = ' + fm(14 - pH, 3) + '; pH = 14 − pOH = <b>' + fm(pH, 2) + '</b>.') }; } },
          { name: '[H₃O⁺] from pH', gen: function (R) {
            var pH = R.real(1.5, 12.5, 1), h = Math.pow(10, -pH), n = Math.ceil(pH), f = n - pH;
            return { q: 'A solution has <b>pH ' + fm(pH, 1) + '</b>. Find [H₃O⁺] in mol L⁻¹.', ans: h, unit: 'M', dp: 3, show: sci(h, 3) + ' M',
              steps: '[H₃O⁺] = antilog(−' + fm(pH, 1) + ') = antilog(−' + n + ' + ' + fm(f, 1) + ') = ' + fm(Math.pow(10, f), 3) + ' × 10' + sup(-n) + '<br>= <b>' + sci(h, 3) + ' M</b>. Also [OH⁻] = K_w/[H₃O⁺] = ' + sci(KW / h, 3) + ' M, so the solution is ' + (pH < 7 ? 'acidic' : pH > 7 ? 'basic' : 'neutral') + '.' }; } }
        ]
      },
      {
        id: 'buffercalc', icon: '⚖️', title: 'Buffer calculator (Henderson-Hasselbalch)', desc: 'Fresh numbers each time: pH of acidic and basic buffers from concentrations or masses, the pH after adding a little acid or base, and the salt needed for a target pH.', type: 'calc',
        gens: [
          { name: 'Acidic buffer', gen: function (R) {
            var a = R.pick([['acetic acid', 'sodium acetate', 4.74], ['formic acid', 'sodium formate', 3.74], ['benzoic acid', 'sodium benzoate', 4.20]]), L = [0.05, 0.1, 0.15, 0.2, 0.25, 0.3, 0.4, 0.5], Ca = R.pick(L), Cs = R.pick(L), pH = a[2] + lg(Cs / Ca);
            return { q: 'A buffer is <b>' + Ca + ' M in ' + a[0] + '</b> and <b>' + Cs + ' M in ' + a[1] + '</b>. Find its pH. (pKₐ = ' + fm(a[2], 2) + ')', ans: pH, unit: '', dp: 2, tol: 0.006,
              steps: '$pH = pK_a + \\log\\frac{[salt]}{[acid]}$<br>= ' + fm(a[2], 2) + ' + log(' + Cs + '/' + Ca + ') = ' + fm(a[2], 2) + ' + (' + fm(lg(Cs / Ca), 3) + ') = <b>' + fm(pH, 2) + '</b>.' }; } },
          { name: 'From masses', gen: function (R) {
            var ga = R.pick([3, 4.5, 6, 9, 12]), gs = R.pick([4.1, 8.2, 12.3, 16.4, 20.5]), V = R.pick([250, 500, 1000]), na = ga / 60, ns = gs / 82, pH = 4.74 + lg(ns / na);
            return { q: '<b>' + ga + ' g of acetic acid</b> (60 g mol⁻¹) and <b>' + gs + ' g of sodium acetate</b> (82 g mol⁻¹) are dissolved and made up to <b>' + V + ' mL</b>. Find the pH. (pKₐ = 4.74)', ans: pH, unit: '', dp: 2, tol: 0.006,
              steps: 'Moles of acid = ' + ga + '/60 = ' + fm(na, 4) + '; moles of salt = ' + gs + '/82 = ' + fm(ns, 4) + '.<br>Both are in the same ' + V + ' mL, so [salt]/[acid] = ' + fm(ns, 4) + '/' + fm(na, 4) + ' = ' + fm(ns / na, 3) + ' (the volume cancels).<br>pH = 4.74 + log ' + fm(ns / na, 3) + ' = <b>' + fm(pH, 2) + '</b>.' }; } },
          { name: 'Basic buffer', gen: function (R) {
            var L = [0.05, 0.1, 0.15, 0.2, 0.25, 0.3, 0.4, 0.5], Cb = R.pick(L), Cs = R.pick(L), pOH = 4.74 + lg(Cs / Cb), pH = 14 - pOH;
            return { q: 'A solution is <b>' + Cb + ' M in NH₄OH</b> and <b>' + Cs + ' M in NH₄Cl</b>. Find its pH. (pK_b = 4.74)', ans: pH, unit: '', dp: 2, tol: 0.006,
              steps: '$pOH = pK_b + \\log\\frac{[salt]}{[base]}$ = 4.74 + log(' + Cs + '/' + Cb + ') = ' + fm(pOH, 3) + '.<br>pH = 14 − ' + fm(pOH, 3) + ' = <b>' + fm(pH, 2) + '</b>.' }; } },
          { name: 'After adding acid or base', gen: function (R) {
            var Ca = R.pick([0.1, 0.2, 0.3, 0.5]), Cs = R.pick([0.1, 0.2, 0.3, 0.5]), x = R.pick([0.005, 0.01, 0.02]), base = R.int(0, 1), a2 = base ? Ca - x : Ca + x, s2 = base ? Cs + x : Cs - x, p0 = 4.74 + lg(Cs / Ca), p1 = 4.74 + lg(s2 / a2);
            return { q: '1 L of a buffer is <b>' + Ca + ' M in acetic acid</b> and <b>' + Cs + ' M in sodium acetate</b> (pKₐ = 4.74). Find the pH after adding <b>' + x + ' mol of ' + (base ? 'NaOH' : 'HCl') + '</b> (volume change neglected).', ans: p1, unit: '', dp: 2, tol: 0.004,
              steps: 'Before: pH = 4.74 + log(' + Cs + '/' + Ca + ') = ' + fm(p0, 3) + '.<br>' + (base ? 'OH⁻ + CH₃COOH → CH₃COO⁻ + H₂O: the acid falls and the salt rises by ' + x + ' mol.' : 'H⁺ + CH₃COO⁻ → CH₃COOH: the salt falls and the acid rises by ' + x + ' mol.') + '<br>[acid] = ' + fm(a2, 3) + ' M, [salt] = ' + fm(s2, 3) + ' M.<br>After: pH = 4.74 + log(' + fm(s2, 3) + '/' + fm(a2, 3) + ') = <b>' + fm(p1, 2) + '</b>, a change of only ' + fm(Math.abs(p1 - p0), 3) + ' unit.' }; } },
          { name: 'Salt needed for a target pH', gen: function (R) {
            var C = R.pick([0.1, 0.2, 0.5]), pH = R.pick([4.0, 4.2, 4.4, 4.5, 4.8, 5.0, 5.2, 5.5]), r = Math.pow(10, pH - 4.74), n = r * C, g = n * 82;
            return { q: 'How many grams of sodium acetate (82 g mol⁻¹) must be dissolved in <b>1 L of ' + C + ' M acetic acid</b> to make a buffer of <b>pH ' + fm(pH, 1) + '</b>? (pKₐ = 4.74; neglect the volume change)', ans: g, unit: 'g', dp: 2, tol: 0.02,
              steps: '$\\log\\frac{[salt]}{[acid]} = pH - pK_a$ = ' + fm(pH, 1) + ' − 4.74 = ' + fm(pH - 4.74, 2) + '.<br>[salt]/[acid] = 10^(' + fm(pH - 4.74, 2) + ') = ' + fm(r, 3) + '.<br>[salt] = ' + fm(r, 3) + ' × ' + C + ' = ' + fm(n, 4) + ' M, so moles in 1 L = ' + fm(n, 4) + '.<br>Mass = ' + fm(n, 4) + ' × 82 = <b>' + fm(g, 2) + ' g</b>.' }; } }
        ]
      },
      {
        id: 'hydrocalc', icon: '🧂', title: 'Salt hydrolysis calculator', desc: 'New numbers every time: pH of salts of a weak acid and strong base, a strong acid and weak base, and a weak acid and weak base, plus K_h and the degree of hydrolysis.', type: 'calc',
        gens: [
          { name: 'Weak acid + strong base salt', gen: function (R) {
            var s = R.pick([['sodium acetate, CH₃COONa', 'acetic acid', 4.74], ['sodium formate, HCOONa', 'formic acid', 3.74], ['potassium cyanide, KCN', 'HCN', 9.31], ['sodium benzoate, C₆H₅COONa', 'benzoic acid', 4.20], ['sodium hypochlorite, NaOCl', 'HOCl', 7.52]]), C = R.pick([0.01, 0.02, 0.05, 0.1, 0.2, 0.5]), pH = 7 + s[2] / 2 + lg(C) / 2;
            return { q: 'Find the pH of <b>' + C + ' M ' + s[0] + '</b>. (pKₐ of ' + s[1] + ' = ' + fm(s[2], 2) + ')', ans: pH, unit: '', dp: 2, tol: 0.006,
              steps: 'Anionic hydrolysis: the solution is basic.<br>$pH = 7 + \\frac{1}{2}pK_a + \\frac{1}{2}\\log C$<br>= 7 + ½(' + fm(s[2], 2) + ') + ½ log ' + C + ' = 7 + ' + fm(s[2] / 2, 3) + ' + (' + fm(lg(C) / 2, 3) + ') = <b>' + fm(pH, 2) + '</b>.' }; } },
          { name: 'Strong acid + weak base salt', gen: function (R) {
            var s = R.pick([['ammonium chloride, NH₄Cl', 'NH₄OH', 4.74], ['ammonium nitrate, NH₄NO₃', 'NH₄OH', 4.74], ['anilinium chloride, C₆H₅NH₃Cl', 'aniline', 9.38], ['pyridinium chloride, C₅H₅NHCl', 'pyridine', 8.77]]), C = R.pick([0.01, 0.02, 0.05, 0.1, 0.2, 0.5]), pH = 7 - s[2] / 2 - lg(C) / 2;
            return { q: 'Find the pH of <b>' + C + ' M ' + s[0] + '</b>. (pK_b of ' + s[1] + ' = ' + fm(s[2], 2) + ')', ans: pH, unit: '', dp: 2, tol: 0.006,
              steps: 'Cationic hydrolysis: the solution is acidic.<br>$pH = 7 - \\frac{1}{2}pK_b - \\frac{1}{2}\\log C$<br>= 7 − ½(' + fm(s[2], 2) + ') − ½ log ' + C + ' = 7 − ' + fm(s[2] / 2, 3) + ' + ' + fm(-lg(C) / 2, 3) + ' = <b>' + fm(pH, 2) + '</b>.' }; } },
          { name: 'Weak acid + weak base salt', gen: function (R) {
            var s = R.pick([['ammonium acetate', 'acetic acid', 4.74], ['ammonium formate', 'formic acid', 3.74], ['ammonium cyanide', 'HCN', 9.31], ['ammonium benzoate', 'benzoic acid', 4.20], ['ammonium fluoride', 'HF', 3.17]]), C = R.pick([0.01, 0.05, 0.1, 0.2]), pH = 7 + s[2] / 2 - 4.74 / 2;
            return { q: 'Find the pH of <b>' + C + ' M ' + s[0] + '</b>. (pKₐ of ' + s[1] + ' = ' + fm(s[2], 2) + '; pK_b of NH₄OH = 4.74)', ans: pH, unit: '', dp: 2, tol: 0.006,
              steps: 'Both ions hydrolyse; the pH does not depend on C.<br>$pH = 7 + \\frac{1}{2}pK_a - \\frac{1}{2}pK_b$ = 7 + ' + fm(s[2] / 2, 3) + ' − 2.37 = <b>' + fm(pH, 2) + '</b> (' + (Math.abs(pH - 7) < 0.005 ? 'neutral: Kₐ = K_b' : pH < 7 ? 'acidic: Kₐ &gt; K_b' : 'basic: Kₐ &lt; K_b') + ').' }; } },
          { name: 'K_h and degree of hydrolysis', gen: function (R) {
            var cat = R.int(0, 1), s = cat ? R.pick([['NH₄Cl', 'K_b of NH₄OH', 1.8e-5], ['C₆H₅NH₃Cl', 'K_b of aniline', 4.2e-10]]) : R.pick([['CH₃COONa', 'Kₐ of acetic acid', 1.8e-5], ['HCOONa', 'Kₐ of formic acid', 1.8e-4], ['NaOCl', 'Kₐ of HOCl', 3.0e-8]]);
            var C = R.pick([0.01, 0.02, 0.05, 0.1, 0.2, 0.5]), Kh = KW / s[2], h = Math.sqrt(Kh / C), pc = 100 * h;
            return { q: 'Find the percentage hydrolysis of <b>' + C + ' M ' + s[0] + '</b>. (' + s[1] + ' = ' + sci(s[2], 2) + ', K_w = 10⁻¹⁴)', ans: pc, unit: '%', dp: 4, tol: 0.02, show: (pc < 0.01 ? sci(pc, 3) : fm(pc, 4)) + ' %',
              steps: (cat ? 'Cationic hydrolysis: $K_h = \\frac{K_w}{K_b}$' : 'Anionic hydrolysis: $K_h = \\frac{K_w}{K_a}$') + ' = 10⁻¹⁴ / ' + sci(s[2], 2) + ' = ' + sci(Kh, 3) + '.<br>$h = \\sqrt{\\frac{K_h}{C}}$ = √(' + sci(Kh, 3) + ' / ' + C + ') = ' + sci(h, 3) + '.<br>Percentage hydrolysis = 100h = <b>' + (pc < 0.01 ? sci(pc, 3) : fm(pc, 4)) + ' %</b>.' }; } }
        ]
      },
      {
        id: 'kspcalc', icon: '🧊', title: 'Solubility product calculator', desc: 'Fresh numbers every time: K_sp from molar solubility or from g L⁻¹, molar solubility from K_sp, solubility in a common ion, and the ionic product on mixing two solutions.', type: 'calc',
        gens: [
          { name: 'K_sp from s', gen: function (R) {
            var t = R.pick(SALTS), s = R.pick([1.2, 1.5, 2, 2.5, 3, 4, 5, 6.5, 8]) * Math.pow(10, -R.int(t[7], t[8])), k = kspOf(t, s);
            return { q: 'The molar solubility of <b>' + t[0] + '</b> in water is <b>' + sci(s, 2) + ' mol L⁻¹</b>. Find its K_sp.', ans: k, unit: '', dp: 3, show: sci(k, 3),
              steps: t[0] + '(s) ⇌ ' + (t[1] > 1 ? t[1] : '') + t[3] + ' + ' + (t[2] > 1 ? t[2] : '') + t[4] + '.<br>[' + t[3] + '] = ' + (t[1] > 1 ? t[1] + 's' : 's') + ', [' + t[4] + '] = ' + (t[2] > 1 ? t[2] + 's' : 's') + ', so $K_{sp} = ' + coef(t) + 's^{' + (t[1] + t[2]) + '}$.<br>K_sp = ' + (coef(t) ? coef(t) + ' × ' : '') + '(' + sci(s, 2) + ')' + sup(t[1] + t[2]) + ' = <b>' + sci(k, 3) + '</b>.' }; } },
          { name: 's from K_sp', gen: function (R) {
            var t = R.pick(SALTS), k = R.pick([1.1, 1.8, 2.5, 3.2, 4, 5, 6.4, 8.1]) * Math.pow(10, -R.int(t[9], t[10])), n = t[1] + t[2], c = Math.pow(t[1], t[1]) * Math.pow(t[2], t[2]), s = Math.pow(k / c, 1 / n);
            return { q: 'K_sp of <b>' + t[0] + '</b> is <b>' + sci(k, 2) + '</b>. Find its molar solubility in water.', ans: s, unit: 'mol L⁻¹', dp: 3, show: sci(s, 3) + ' mol L⁻¹',
              steps: '$K_{sp} = ' + coef(t) + 's^{' + n + '}$, so $s = ' + (n === 2 ? (c === 1 ? '\\sqrt{K_{sp}}' : '\\sqrt{K_{sp}/' + c + '}') : (c === 1 ? '\\sqrt[' + n + ']{K_{sp}}' : '\\sqrt[' + n + ']{K_{sp}/' + c + '}')) + '$.<br>s = (' + sci(k, 2) + (c === 1 ? '' : ' / ' + c) + ')^(1/' + n + ') = (' + sci(k / c, 3) + ')^(1/' + n + ') = <b>' + sci(s, 3) + ' mol L⁻¹</b>.' }; } },
          { name: 'K_sp from g L⁻¹', gen: function (R) {
            var t = R.pick(SALTS), s0 = R.pick([1.2, 1.5, 2, 2.5, 3, 4, 5, 6.5, 8]) * Math.pow(10, -R.int(t[7], t[8])), g = +(s0 * t[5]).toPrecision(3), s = g / t[5], k = kspOf(t, s);
            return { q: 'A saturated solution of <b>' + t[0] + '</b> (molar mass ' + t[5] + ' g mol⁻¹) contains <b>' + sci(g, 3) + ' g L⁻¹</b>. Find K_sp.', ans: k, unit: '', dp: 3, show: sci(k, 3),
              steps: 's = ' + sci(g, 3) + ' / ' + t[5] + ' = ' + sci(s, 4) + ' mol L⁻¹.<br>$K_{sp} = ' + coef(t) + 's^{' + (t[1] + t[2]) + '}$ = ' + (coef(t) ? coef(t) + ' × ' : '') + '(' + sci(s, 4) + ')' + sup(t[1] + t[2]) + ' = <b>' + sci(k, 3) + '</b>.' }; } },
          { name: 'Solubility in a common ion', gen: function (R) {
            var c = R.pick([0.01, 0.02, 0.05, 0.1, 0.2]), q = R.pick([['AgCl', 1.8e-10, 1, 1, 'NaCl', 'Cl⁻', 0], ['AgCl', 1.8e-10, 1, 1, 'AgNO₃', 'Ag⁺', 1], ['BaSO₄', 1.1e-10, 1, 1, 'Na₂SO₄', 'SO₄²⁻', 0], ['PbI₂', 3.2e-8, 1, 2, 'KI', 'I⁻', 0], ['PbI₂', 3.2e-8, 1, 2, 'Pb(NO₃)₂', 'Pb²⁺', 1], ['Ag₂CrO₄', 1.1e-12, 2, 1, 'K₂CrO₄', 'CrO₄²⁻', 0], ['Ag₂CrO₄', 1.1e-12, 2, 1, 'AgNO₃', 'Ag⁺', 1], ['CaF₂', 3.9e-11, 1, 2, 'NaF', 'F⁻', 0], ['Mg(OH)₂', 1.8e-11, 1, 2, 'NaOH', 'OH⁻', 0]]);
            var m = q[2], n = q[3], s, st;
            if (q[0] === 'PbI₂' && c < 0.05) c = 0.1;
            if (q[6] === 1) { s = Math.pow(q[1] / (Math.pow(c, m) * Math.pow(n, n)), 1 / n); st = 'The cation is fixed at ' + c + ' M; the anion = ' + (n > 1 ? n + 's' : 's') + '.<br>K_sp = (' + c + ')' + (m > 1 ? sup(m) : '') + ' × (' + (n > 1 ? n + 's' : 's') + ')' + (n > 1 ? sup(n) : '') + ', so s = ' + (n > 1 ? '(K_sp / (' + Math.pow(n, n) + ' × ' + sci(Math.pow(c, m), 2) + '))^(1/' + n + ')' : 'K_sp / ' + sci(Math.pow(c, m), 2)) + '.'; }
            else { s = Math.pow(q[1] / (Math.pow(c, n) * Math.pow(m, m)), 1 / m); st = 'The anion is fixed at ' + c + ' M; the cation = ' + (m > 1 ? m + 's' : 's') + '.<br>K_sp = (' + (m > 1 ? m + 's' : 's') + ')' + (m > 1 ? sup(m) : '') + ' × (' + c + ')' + (n > 1 ? sup(n) : '') + ', so s = ' + (m > 1 ? '(K_sp / (' + Math.pow(m, m) + ' × ' + sci(Math.pow(c, n), 2) + '))^(1/' + m + ')' : 'K_sp / ' + sci(Math.pow(c, n), 2)) + '.'; }
            return { q: 'Find the molar solubility of <b>' + q[0] + '</b> (K_sp = ' + sci(q[1], 2) + ') in <b>' + c + ' M ' + q[4] + '</b>.', ans: s, unit: 'mol L⁻¹', dp: 3, show: sci(s, 3) + ' mol L⁻¹',
              steps: q[4] + ' is fully dissociated and supplies the common ion ' + q[5] + '; the small amount from ' + q[0] + ' is neglected.<br>' + st + '<br>s = <b>' + sci(s, 3) + ' mol L⁻¹</b>, far less than in pure water.' }; } },
          { name: 'Ionic product on mixing', gen: function (R) {
            var p = R.pick([
              ['Pb(NO₃)₂', 'NaCl', 'PbCl₂', 1.2e-5, 1, 2, 'Pb²⁺', 'Cl⁻', [0.001, 0.002, 0.005, 0.01, 0.05, 0.1], [0.002, 0.005, 0.01, 0.05, 0.1, 0.2]],
              ['AgNO₃', 'NaCl', 'AgCl', 1.8e-10, 1, 1, 'Ag⁺', 'Cl⁻', [1e-6, 5e-6, 1e-5, 2e-5, 5e-5], [1e-6, 5e-6, 1e-5, 2e-5, 5e-5]],
              ['BaCl₂', 'Na₂SO₄', 'BaSO₄', 1.1e-10, 1, 1, 'Ba²⁺', 'SO₄²⁻', [1e-6, 5e-6, 1e-5, 2e-5, 5e-5], [1e-6, 5e-6, 1e-5, 2e-5, 5e-5]],
              ['Ca(NO₃)₂', 'NaF', 'CaF₂', 3.9e-11, 1, 2, 'Ca²⁺', 'F⁻', [1e-4, 2e-4, 5e-4, 1e-3, 2e-3], [1e-4, 2e-4, 5e-4, 1e-3, 2e-3]]]);
            var c1 = R.pick(p[8]), c2 = R.pick(p[9]), V1 = R.pick([10, 20, 25, 50, 100]), V2 = R.pick([10, 20, 25, 50, 100]), V = V1 + V2, a = c1 * V1 / V, b = c2 * V2 / V, Q = Math.pow(a, p[4]) * Math.pow(b, p[5]), yes = Q > p[3];
            return { q: '<b>' + V1 + ' mL of ' + cs(c1) + ' M ' + p[0] + '</b> is mixed with <b>' + V2 + ' mL of ' + cs(c2) + ' M ' + p[1] + '</b>. Find the ionic product of ' + p[2] + ' just after mixing, and decide whether it precipitates. (K_sp of ' + p[2] + ' = ' + sci(p[3], 2) + ')', ans: Q, unit: '', dp: 3, show: sci(Q, 3) + (yes ? ': precipitate forms' : ': no precipitate'),
              steps: 'Total volume = ' + V + ' mL.<br>[' + p[6] + '] = ' + cs(c1) + ' × ' + V1 + '/' + V + ' = ' + sci(a, 3) + ' M; [' + p[7] + '] = ' + cs(c2) + ' × ' + V2 + '/' + V + ' = ' + sci(b, 3) + ' M.<br>Ionic product = [' + p[6] + '][' + p[7] + ']' + (p[5] > 1 ? '²' : '') + ' = <b>' + sci(Q, 3) + '</b>.<br>' + (yes ? 'This is greater than K_sp (' + sci(p[3], 2) + '), so <b>' + p[2] + ' precipitates</b>.' : 'This is less than K_sp (' + sci(p[3], 2) + '), so <b>no precipitate forms</b>.') }; } }
        ]
      },
      {
        id: 'saltsort', icon: '🧂', title: 'Acidic, basic or neutral salt?', desc: 'Sort each salt by the nature of its aqueous solution. Read it back to its parent acid and base first.', type: 'sort',
        cats: ['Acidic (pH below 7)', 'Basic (pH above 7)', 'Neutral (pH about 7)'],
        items: [
          ['NH₄Cl', 0, 'Strong acid HCl + weak base NH₄OH: NH₄⁺ hydrolyses and releases H⁺.'],
          ['NH₄NO₃', 0, 'Strong acid HNO₃ + weak base: cationic hydrolysis, acidic.'],
          ['(NH₄)₂SO₄', 0, 'Strong acid H₂SO₄ + weak base: the NH₄⁺ ions make it acidic (why it acidifies soil as a fertiliser).'],
          ['CuSO₄', 0, 'Cu(OH)₂ is a weak base; hydrated Cu²⁺ releases H⁺: acidic.'],
          ['FeCl₃', 0, 'Hydrated Fe³⁺ (small, highly charged) releases H⁺ strongly: acidic.'],
          ['Anilinium chloride, C₆H₅NH₃Cl', 0, 'Strong acid HCl + very weak base aniline: acidic.'],
          ['Ammonium formate, HCOONH₄', 0, 'Kₐ of HCOOH (1.8 × 10⁻⁴) is larger than K_b of NH₄OH (1.8 × 10⁻⁵): slightly acidic, pH about 6.5.'],
          ['CH₃COONa', 1, 'Weak acid + strong base: CH₃COO⁻ takes H⁺ from water and leaves OH⁻.'],
          ['Na₂CO₃', 1, 'CO₃²⁻ + H₂O ⇌ HCO₃⁻ + OH⁻: washing soda solution is strongly basic.'],
          ['KCN', 1, 'HCN is a very weak acid, so CN⁻ hydrolyses well: basic.'],
          ['Sodium formate, HCOONa', 1, 'Weak acid HCOOH + strong base NaOH: basic.'],
          ['Na₃PO₄', 1, 'PO₄³⁻ is a fairly strong base (HPO₄²⁻ is a very weak acid): strongly basic.'],
          ['Ammonium cyanide, NH₄CN', 1, 'Kₐ of HCN (4.9 × 10⁻¹⁰) is smaller than K_b of NH₄OH: CN⁻ hydrolysis wins, basic.'],
          ['NaCl', 2, 'Strong acid + strong base: neither ion hydrolyses.'],
          ['KNO₃', 2, 'Strong acid HNO₃ + strong base KOH: no hydrolysis.'],
          ['NaNO₃', 2, 'No ion reacts with water: neutral.'],
          ['K₂SO₄', 2, 'Strong acid + strong base: neutral.'],
          ['Ammonium acetate, CH₃COONH₄', 2, 'Both ions hydrolyse equally because Kₐ = K_b (1.8 × 10⁻⁵): pH = 7.']
        ]
      },
      {
        id: 'lewissort', icon: '🔗', title: 'Lewis acid or Lewis base?', desc: 'Decide whether each species accepts or donates an electron pair.', type: 'sort',
        cats: ['Lewis acid (pair acceptor)', 'Lewis base (pair donor)'],
        items: [
          ['BF₃', 0, 'Boron has only six electrons and an empty 2p orbital.'],
          ['AlCl₃', 0, 'Aluminium has an incomplete octet; it accepts Cl⁻ to form [AlCl₄]⁻.'],
          ['Fe³⁺', 0, 'Every metal ion can accept lone pairs from ligands.'],
          ['Cu²⁺', 0, 'It accepts four lone pairs from NH₃ in [Cu(NH₃)₄]²⁺.'],
          ['CO₂', 0, 'Its polar C=O bonds let carbon accept a pair, as from O²⁻ in CaO + CO₂ → CaCO₃.'],
          ['SO₃', 0, 'A molecule with polar double bonds: sulphur accepts a pair.'],
          ['SiF₄', 0, 'Silicon can expand its octet with empty d orbitals ([SiF₆]²⁻ forms).'],
          ['(CH₃)₃C⁺ (a carbocation)', 0, 'The positive carbon has only six electrons.'],
          ['B(OH)₃ (boric acid)', 0, 'It accepts OH⁻ from water to give [B(OH)₄]⁻.'],
          ['NH₃', 1, 'Nitrogen has a lone pair, given to BF₃ or to metal ions.'],
          ['H₂O', 1, 'Oxygen has two lone pairs; water is a ligand in [Cr(H₂O)₆]³⁺.'],
          ['F⁻', 1, 'All anions have lone pairs to donate.'],
          ['CN⁻', 1, 'A strong ligand; donates the lone pair on carbon.'],
          ['CH₂=CH₂', 1, 'The C=C π electrons can be donated.'],
          ['CaO', 1, 'Metal oxides donate through the O²⁻ ion.'],
          ['CH₃⁻ (a carbanion)', 1, 'The carbon carries a lone pair.'],
          ['PF₃', 1, 'Phosphorus keeps a lone pair (unlike BF₃).'],
          ['C₂H₅-O-C₂H₅ (an ether)', 1, 'The ether oxygen donates a lone pair, for example to AlCl₃.']
        ]
      },
      {
        id: 'ostorder', icon: '🧩', title: 'Ostwald’s dilution law, in order', desc: 'Put the steps of the derivation in the order you would write them in a 5-mark answer.', type: 'order',
        items: [
          'Write the equilibrium for the weak acid: CH₃COOH ⇌ CH₃COO⁻ + H⁺.',
          'Write Kₐ = [H⁺][CH₃COO⁻] / [CH₃COOH].',
          'Let the initial concentration be C and the degree of dissociation α.',
          'At equilibrium: [CH₃COOH] = C(1 − α), [CH₃COO⁻] = [H⁺] = αC.',
          'Substitute: Kₐ = α²C / (1 − α).',
          'For a weak acid α ≪ 1, so 1 − α ≈ 1 and Kₐ = α²C.',
          'Hence α = √(Kₐ/C): α increases on dilution.',
          'Finally [H⁺] = αC = √(Kₐ C).'
        ],
        done: 'That is the whole derivation of Ostwald’s dilution law, ending with [H⁺] = √(KₐC).'
      }
    ],
    quiz: [
      { t: 'MCQ', topic: 'theories', q: 'The Arrhenius concept cannot explain the basic nature of', o: ['NaOH', 'KOH', 'NH₃', 'Ca(OH)₂'], a: 2, why: 'NH₃ has no OH group to release, so the Arrhenius definition (a base gives OH⁻ in water) cannot account for it. The Brønsted theory explains it as a proton acceptor.' },
      { t: 'MCQ', topic: 'theories', q: 'H₂PO₄⁻ is the conjugate base of', o: ['H₃PO₄', 'PO₄³⁻', 'HPO₄²⁻', 'P₂O₅'], a: 0, why: 'H₃PO₄ ⇌ H⁺ + H₂PO₄⁻. Removing one proton from H₃PO₄ gives H₂PO₄⁻, so H₂PO₄⁻ is its conjugate base. (HPO₄²⁻ is the conjugate base of H₂PO₄⁻.)' },
      { t: 'MCQ', topic: 'theories', q: 'Which species can act both as a Lowry-Brønsted acid and as a Lowry-Brønsted base?', o: ['Br⁻', 'SO₄²⁻', 'NH₄⁺', 'HCO₃⁻'], a: 3, why: 'HCO₃⁻ can give a proton (forming CO₃²⁻) or take one (forming H₂CO₃): it is amphiprotic. Br⁻ and SO₄²⁻ can only accept; NH₄⁺ can only donate.' },
      { t: 'MCQ', topic: 'theories', q: 'The conjugate bases of H₂O and HF are', o: ['OH⁻ and H₂F⁺', 'H₃O⁺ and F⁻', 'OH⁻ and F⁻', 'H₃O⁺ and H₂F⁺'], a: 2, why: 'A conjugate base is the acid minus one H⁺: H₂O − H⁺ = OH⁻ and HF − H⁺ = F⁻. H₃O⁺ and H₂F⁺ are conjugate acids.' },
      { t: 'MCQ', topic: 'lewis', q: 'Which of these is not likely to act as a Lewis base?', o: ['PF₃', 'BF₃', 'CO', 'F⁻'], a: 1, why: 'BF₃ has no lone pair on boron; it has an empty 2p orbital and accepts a pair: a Lewis acid. PF₃ (lone pair on P), CO (lone pair on C) and F⁻ (an anion) can donate.' },
      { t: 'MCQ', topic: 'lewis', q: 'In the reaction Cr³⁺ + 6H₂O → [Cr(H₂O)₆]³⁺, the Lewis acid is', o: ['Cr³⁺', 'H₂O', 'both Cr³⁺ and H₂O', '[Cr(H₂O)₆]³⁺'], a: 0, why: 'Each water molecule donates a lone pair to the metal ion, so H₂O is the Lewis base and Cr³⁺, which accepts six pairs, is the Lewis acid.' },
      { t: 'MCQ', topic: 'strength', q: 'Kₐ of acetic acid is 1.8 × 10⁻⁵. K_b of the acetate ion at 25 °C is', o: ['1.8 × 10⁻⁹', '5.6 × 10⁻⁵', '5.6 × 10⁻¹⁰', '1.8 × 10⁻¹⁹'], a: 2, why: '$K_b = \\frac{K_w}{K_a} = \\frac{1\\times10^{-14}}{1.8\\times10^{-5}} = 5.6\\times10^{-10}$.' },
      { t: 'MCQ', topic: 'water', q: 'When the temperature of pure water is raised, its ionic product K_w', o: ['decreases', 'stays at 1 × 10⁻¹⁴', 'increases', 'becomes zero'], a: 2, why: 'The self-ionisation of water is endothermic, so raising the temperature pushes it forward and K_w increases.' },
      { t: 'MCQ', topic: 'ph', q: 'The pH of 10⁻⁵ M KOH solution is', o: ['5', '9', '19', '14'], a: 1, why: '[OH⁻] = 10⁻⁵ M, so pOH = 5 and pH = 14 − 5 = 9.' },
      { t: 'MCQ', topic: 'ph', q: 'A solution of pH 0 is', o: ['slightly acidic', 'strongly acidic', 'neutral', 'basic'], a: 1, why: 'pH 0 means [H₃O⁺] = 10⁰ = 1 M: a strongly acidic solution.' },
      { t: 'MCQ', topic: 'ph', q: 'Equal volumes of 0.1 M NaOH and 0.01 M HCl are mixed. The pH of the mixture is', o: ['2.0', '3.0', '7.0', '12.65'], a: 3, why: 'Excess OH⁻ = (0.1 − 0.01)/2 = 0.045 M (the volume doubles). pOH = −log 0.045 = 1.35, so pH = 14 − 1.35 = 12.65.' },
      { t: 'MCQ', topic: 'weak', q: 'What percentage of pyridine (K_b = 1.7 × 10⁻⁹) forms pyridinium ions in a 0.10 M solution?', o: ['0.006%', '0.77%', '1.6%', '0.013%'], a: 3, why: '$\\alpha = \\sqrt{\\frac{K_b}{C}} = \\sqrt{\\frac{1.7\\times10^{-9}}{0.1}} = 1.3\\times10^{-4}$, that is 0.013%.' },
      { t: 'MCQ', topic: 'weak', q: 'A solution of a weak acid is diluted 100 times. Its degree of ionisation', o: ['increases about 10 times', 'increases 100 times', 'decreases 10 times', 'does not change'], a: 0, why: 'By Ostwald’s law $\\alpha = \\sqrt{\\frac{K_a}{C}}$; C falls 100 times, so α rises √100 = 10 times (while α stays small).' },
      { t: 'MCQ', topic: 'common', q: 'When sodium acetate is added to a solution of acetic acid,', o: ['α of acetic acid increases and the pH falls', 'α of acetic acid decreases and the pH rises', 'Kₐ of acetic acid decreases', 'nothing changes, as no reaction occurs'], a: 1, why: 'The common ion CH₃COO⁻ pushes CH₃COOH ⇌ CH₃COO⁻ + H⁺ to the left: α falls, [H⁺] falls and the pH rises. Kₐ is unchanged.' },
      { t: 'MCQ', topic: 'buffer', q: 'Which mixture forms a basic buffer?', o: ['100 mL of 0.1 M HCl + 200 mL of 0.1 M NH₄OH', '50 mL of 0.1 M NaOH + 25 mL of 0.1 M CH₃COOH', '100 mL of 0.1 M HCl + 100 mL of 0.1 M NaOH', '100 mL of 0.1 M CH₃COOH + 100 mL of 0.1 M NaOH'], a: 0, why: '0.01 mol HCl turns 0.01 mol of the 0.02 mol NH₄OH into NH₄Cl, leaving 0.01 mol NH₄OH with 0.01 mol NH₄Cl: a basic buffer. The others leave a strong base, a neutral salt or a single salt.' },
      { t: 'MCQ', topic: 'hh', q: 'For a buffer of pH 4 made from an acid with Kₐ = 1 × 10⁻³, the ratio [acid] : [salt] is', o: ['10 : 1', '4 : 3', '3 : 4', '1 : 10'], a: 3, why: 'pKₐ = 3. 4 = 3 + log([salt]/[acid]), so [salt]/[acid] = 10, that is [acid] : [salt] = 1 : 10.' },
      { t: 'MCQ', topic: 'hh', q: 'The hydrogen ion concentration of a buffer made of a weak acid and its salt is', o: ['$K_a\\frac{[salt]}{[acid]}$', '$K_a[salt]$', '$K_a\\frac{[acid]}{[salt]}$', '$K_a[acid]$'], a: 2, why: 'From $K_a = \\frac{[H^+][salt]}{[acid]}$, $[H^+] = K_a\\frac{[acid]}{[salt]}$; taking −log gives the Henderson-Hasselbalch equation.' },
      { t: 'MCQ', topic: 'hydro1', q: 'Aqueous solutions of sodium formate, anilinium chloride and potassium cyanide are respectively', o: ['acidic, acidic, basic', 'basic, acidic, basic', 'basic, neutral, basic', 'acidic, basic, acidic'], a: 1, why: 'HCOONa (weak acid + strong base): basic. C₆H₅NH₃Cl (strong acid + weak base): acidic. KCN (weak acid + strong base): basic.' },
      { t: 'MCQ', topic: 'hydro1', q: 'Which salt does not undergo hydrolysis?', o: ['sodium acetate', 'ammonium chloride', 'ammonium acetate', 'sodium nitrate'], a: 3, why: 'NaNO₃ comes from a strong acid (HNO₃) and a strong base (NaOH); neither Na⁺ nor NO₃⁻ reacts with water.' },
      { t: 'MCQ', topic: 'hydro2', q: 'The hydrolysis constant of NH₄Cl, if K_b of NH₄OH is 1.8 × 10⁻⁵, is', o: ['1.8 × 10⁻¹⁹', '5.55 × 10⁻⁵', '5.55 × 10⁻¹⁰', '1.80 × 10⁻⁵'], a: 2, why: '$K_h = \\frac{K_w}{K_b} = \\frac{1\\times10^{-14}}{1.8\\times10^{-5}} = 5.55\\times10^{-10}$.' },
      { t: 'MCQ', topic: 'ksp', q: 'The relation between K_sp and molar solubility s for Ag₂CrO₄ is', o: ['$K_{sp} = s^3$', '$K_{sp} = s^2$', '$K_{sp} = 3s^2$', '$K_{sp} = 4s^3$'], a: 3, why: 'Ag₂CrO₄ ⇌ 2Ag⁺ + CrO₄²⁻: $K_{sp} = (2s)^2(s) = 4s^3$.' },
      { t: 'MCQ', topic: 'ksp', q: 'K_sp of PbI₂ is 3.2 × 10⁻⁸. Its molar solubility is', o: ['2 × 10⁻³ M', '4 × 10⁻⁴ M', '1.6 × 10⁻⁵ M', '1.8 × 10⁻⁵ M'], a: 0, why: '$4s^3 = 3.2\\times10^{-8}$, so $s^3 = 8\\times10^{-9}$ and $s = 2\\times10^{-3}$ M.' },
      { t: 'MCQ', topic: 'ksp', q: 'A saturated solution of Ca(OH)₂ has pH 9. K_sp of Ca(OH)₂ is', o: ['5 × 10⁻¹⁶', '2.5 × 10⁻¹¹', '1.25 × 10⁻¹⁶', '5 × 10⁻¹¹'], a: 0, why: 'pOH = 5, so [OH⁻] = 10⁻⁵ M and [Ca²⁺] = 5 × 10⁻⁶ M. $K_{sp} = 5\\times10^{-6}\\times(10^{-5})^2 = 5\\times10^{-16}$.' },
      { t: 'MCQ', topic: 'precip', q: 'The solubility of AgCl (K_sp = 1.8 × 10⁻¹⁰) in 0.1 M NaCl is', o: ['1.34 × 10⁻⁵ M', '1.8 × 10⁻⁹ M', '1.8 × 10⁻¹¹ M', 'zero'], a: 1, why: '[Cl⁻] ≈ 0.1 M from NaCl, so s = K_sp/0.1 = 1.8 × 10⁻⁹ M. (1.34 × 10⁻⁵ M is the solubility in pure water.)' },
      { t: 'MCQ', topic: 'precip', q: 'A solution of a sparingly soluble salt is unsaturated when', o: ['ionic product &gt; K_sp', 'ionic product &lt; K_sp', 'ionic product = K_sp', 'ionic product ≥ K_sp'], a: 1, why: 'Below K_sp more solid can dissolve and nothing precipitates: the solution is unsaturated. Equal means saturated; greater means precipitation.' },
      { t: 'AR', topic: 'strength', as: 'The conjugate base of a strong acid is a very weak base.', re: 'For a conjugate acid-base pair, Kₐ × K_b = K_w, so a very large Kₐ means a very small K_b.', a: 0, why: 'Both are true and R explains A: since the product is fixed at 10⁻¹⁴, a strong acid (huge Kₐ) must have a conjugate base with a tiny K_b, like Cl⁻.' },
      { t: 'AR', topic: 'hydro1', as: 'An aqueous solution of ammonium acetate is almost neutral.', re: 'Ammonium acetate is a salt of a strong acid and a strong base.', a: 2, why: 'A is true, but R is false: ammonium acetate comes from a weak acid and a weak base. It is neutral because Kₐ of acetic acid equals K_b of NH₄OH, so pH = 7 + ½pKₐ − ½pK_b = 7.' },
      { t: 'AR', topic: 'ph', as: 'The pH of 1 × 10⁻⁸ M HCl is 8.', re: 'In very dilute solutions of acids, the H₃O⁺ from the ionisation of water cannot be neglected.', a: 3, why: 'A is false: an acid cannot make water basic. With water’s 10⁻⁷ M added, [H₃O⁺] = 1.1 × 10⁻⁷ M and pH ≈ 6.96. R is true, and is the reason A is wrong.' },
      { t: 'AR', topic: 'ksp', as: 'K_sp of BaSO₄ is equal to the square of its molar solubility.', re: 'BaSO₄ is a sparingly soluble salt.', a: 1, why: 'Both are true, but R does not explain A. K_sp = s² because BaSO₄ gives one Ba²⁺ and one SO₄²⁻ per formula (an AB salt), not because it is sparingly soluble.' },
      { t: 'AR', topic: 'buffer', as: 'A mixture of HCl and NaCl does not act as a buffer.', re: 'Cl⁻, the conjugate base of a strong acid, cannot take up added H⁺ ions.', a: 0, why: 'Both true, and R explains A: a buffer needs a base reserve to remove added acid. Cl⁻ is far too weak a base, so added H⁺ simply stays in solution.' },
      { t: 'SA', m: 2, topic: 'lewis', q: 'Define Lewis acids and Lewis bases. Give two examples of each.', sol: '<p><b>Lewis acid</b>: a species that accepts an electron pair; it is a positive ion or an electron-deficient molecule. Examples: BF₃, AlCl₃, Fe³⁺, CO₂ (any two).</p><p><b>Lewis base</b>: a species that donates an electron pair; it is an anion or a neutral molecule with at least one lone pair. Examples: NH₃, H₂O, F⁻, CN⁻ (any two).</p>' },
      { t: 'SA', m: 2, topic: 'water', q: 'What is the ionic product of water? Give its value at 25 °C and state how it changes with temperature.', sol: '<p>The product of the molar concentrations of H₃O⁺ and OH⁻ in water (or any aqueous solution): $K_w = [H_3O^+][OH^-]$.</p><p>At 25 °C, $K_w = 1\\times10^{-14}\\,\\text{mol}^2\\,\\text{dm}^{-6}$. The ionisation of water is endothermic, so K_w increases as the temperature rises.</p>' },
      { t: 'SA', m: 2, topic: 'ph', q: 'Find the pH of (i) 0.02 M HNO₃ (ii) 1 × 10⁻³ M Ca(OH)₂, assuming complete dissociation.', sol: '<p>(i) [H₃O⁺] = 0.02 M; pH = −log(2 × 10⁻²) = 2 − 0.301 = <b>1.70</b>.</p><p>(ii) [OH⁻] = 2 × 10⁻³ M; pOH = 3 − 0.301 = 2.70; pH = 14 − 2.70 = <b>11.30</b>.</p>' },
      { t: 'SA', m: 2, topic: 'strength', q: 'Explain, with HCl as the example, why the conjugate base of a strong acid is a weak base.', sol: '<p>HCl + H₂O → H₃O⁺ + Cl⁻. HCl ionises almost completely, so the equilibrium lies about 100% to the right.</p><p>That means Cl⁻ has practically no tendency to take a proton back from H₃O⁺: it is a very weak base. In general $K_a K_b = K_w$, so a very large Kₐ goes with a very small K_b.</p>' },
      { t: 'SA', m: 2, topic: 'buffer', q: 'Define buffer capacity and buffer index.', sol: '<p><b>Buffer capacity</b>: the ability of a buffer to resist a change in pH; a measure of how much acid or base it can take before its pH changes appreciably.</p><p><b>Buffer index</b> (Van Slyke): the number of gram equivalents of acid or base that must be added to 1 litre of the buffer to change its pH by one unit: $\\beta = \\frac{dB}{d(pH)}$.</p>' },
      { t: 'SA', m: 2, topic: 'common', q: 'What is the common ion effect? Give an example.', sol: '<p>The suppression of the dissociation of a weak electrolyte by adding a strong electrolyte that has an ion in common with it.</p><p>Example: CH₃COOH ⇌ CH₃COO⁻ + H⁺. Adding CH₃COONa (→ CH₃COO⁻ + Na⁺) increases [CH₃COO⁻]; by Le Chatelier’s principle the equilibrium shifts left, so acetic acid ionises even less and [H⁺] falls.</p>' },
      { t: 'SA', m: 2, topic: 'ksp', q: 'Define solubility product. Write K_sp of Ag₂CrO₄ and of Ca₃(PO₄)₂ in terms of molar solubility s.', sol: '<p>Solubility product: the product of the molar concentrations of the ions in a saturated solution of a sparingly soluble salt, each raised to the power of its coefficient in the balanced equation.</p><p>Ag₂CrO₄ ⇌ 2Ag⁺ + CrO₄²⁻: $K_{sp} = (2s)^2(s) = 4s^3$.<br>Ca₃(PO₄)₂ ⇌ 3Ca²⁺ + 2PO₄³⁻: $K_{sp} = (3s)^3(2s)^2 = 108s^5$.</p>' },
      { t: 'SA', m: 3, topic: 'theories', q: 'Discuss the Lowry-Brønsted concept of acids and bases. Identify the conjugate acid-base pairs in (i) HF + H₂O ⇌ H₃O⁺ + F⁻ (ii) NH₄⁺ + CO₃²⁻ ⇌ NH₃ + HCO₃⁻.', sol: '<p>An acid is a proton donor and a base is a proton acceptor. When an acid gives a proton it becomes its conjugate base; when a base takes a proton it becomes its conjugate acid: acid₁ + base₂ ⇌ acid₂ + base₁. Example: HCl + H₂O ⇌ H₃O⁺ + Cl⁻.</p><p>(i) HF/F⁻ and H₃O⁺/H₂O.</p><p>(ii) NH₄⁺/NH₃ and HCO₃⁻/CO₃²⁻.</p><p>Limitation: it cannot explain why BF₃ and AlCl₃, which have no proton, behave as acids.</p>' },
      { t: 'SA', m: 3, topic: 'buffer', q: 'Explain the buffer action of a mixture of acetic acid and sodium acetate.', sol: '<p>CH₃COOH ⇌ CH₃COO⁻ + H⁺ (weak, and suppressed further by the common ion); CH₃COONa → CH₃COO⁻ + Na⁺ (complete). So the solution has large reserves of CH₃COOH and of CH₃COO⁻.</p><p><b>Added acid</b>: the H⁺ combines with the acetate reserve to form weakly ionised acetic acid: CH₃COO⁻ + H⁺ → CH₃COOH. [H⁺] hardly changes.</p><p><b>Added base</b>: the OH⁻ is neutralised by acetic acid: CH₃COOH + OH⁻ → CH₃COO⁻ + H₂O. [OH⁻] hardly changes.</p><p>Since the ratio [CH₃COO⁻]/[CH₃COOH] changes only slightly, the pH stays almost constant ($pH = pK_a + \\log\\frac{[salt]}{[acid]}$).</p>' },
      { t: 'SA', m: 3, topic: 'weak', q: 'Calculate the pH and the degree of dissociation of 0.2 M formic acid. (Kₐ = 1.8 × 10⁻⁴)', sol: '<p>$[H^+] = \\sqrt{K_a C} = \\sqrt{1.8\\times10^{-4}\\times0.2} = \\sqrt{3.6\\times10^{-5}} = 6.0\\times10^{-3}$ M.</p><p>pH = −log(6.0 × 10⁻³) = 3 − 0.778 = <b>2.22</b>.</p><p>$\\alpha = \\sqrt{\\frac{K_a}{C}} = \\sqrt{\\frac{1.8\\times10^{-4}}{0.2}} = 0.03$, that is <b>3%</b>.</p>' },
      { t: 'SA', m: 3, topic: 'hydro2', q: 'Calculate the hydrolysis constant, degree of hydrolysis and pH of 0.05 M sodium acetate. (pKₐ of acetic acid = 4.74)', sol: '<p>Kₐ = antilog(−4.74) = 1.82 × 10⁻⁵. $K_h = \\frac{K_w}{K_a} = \\frac{10^{-14}}{1.82\\times10^{-5}} = 5.50\\times10^{-10}$.</p><p>$h = \\sqrt{\\frac{K_h}{C}} = \\sqrt{\\frac{5.50\\times10^{-10}}{0.05}} = 1.05\\times10^{-4}$.</p><p>pH = 7 + ½pKₐ + ½ log C = 7 + 2.37 + ½(−1.301) = 7 + 2.37 − 0.65 = <b>8.72</b>.</p>' },
      { t: 'SA', m: 3, topic: 'precip', q: 'K_sp of Ag₂CrO₄ is 1 × 10⁻¹². Find its molar solubility (i) in water (ii) in 0.01 M AgNO₃.', sol: '<p>Ag₂CrO₄ ⇌ 2Ag⁺ + CrO₄²⁻.</p><p>(i) $4s^3 = 1\\times10^{-12}$, $s^3 = 2.5\\times10^{-13}$, $s = 6.3\\times10^{-5}$ M.</p><p>(ii) [Ag⁺] ≈ 0.01 M from AgNO₃ and [CrO₄²⁻] = s: $(0.01)^2 s = 1\\times10^{-12}$, so $s = 1\\times10^{-8}$ M.</p><p>The common ion Ag⁺ lowers the solubility about 6300 times.</p>' },
      { t: 'SA', m: 3, topic: 'hh', q: '100 mL of 0.2 M acetic acid is mixed with 50 mL of 0.2 M NaOH. Show that the mixture is a buffer and find its pH. (pKₐ = 4.74)', sol: '<p>Moles of CH₃COOH = 0.2 × 0.100 = 0.02; moles of NaOH = 0.2 × 0.050 = 0.01.</p><p>CH₃COOH + NaOH → CH₃COONa + H₂O uses up all the NaOH: 0.01 mol CH₃COONa forms and 0.01 mol CH₃COOH remains. A weak acid with its salt: an acidic buffer.</p><p>pH = pKₐ + log(0.01/0.01) = 4.74 + 0 = <b>4.74</b>.</p>' },
      { t: 'SA', m: 5, topic: 'weak', q: '(a) Derive Ostwald’s dilution law for a weak acid. (b) Find the degree of dissociation and pH of 0.01 M acetic acid. (Kₐ = 1.8 × 10⁻⁵)', sol: '<p><b>(a)</b> CH₃COOH ⇌ CH₃COO⁻ + H⁺; $K_a = \\frac{[H^+][CH_3COO^-]}{[CH_3COOH]}$.</p><ol><li>Initial concentration C, degree of dissociation α.</li><li>At equilibrium: [CH₃COOH] = C(1 − α), [CH₃COO⁻] = [H⁺] = αC.</li><li>$K_a = \\frac{\\alpha C\\cdot\\alpha C}{C(1-\\alpha)} = \\frac{\\alpha^2 C}{1-\\alpha}$.</li><li>For a weak acid α ≪ 1, so 1 − α ≈ 1: $K_a = \\alpha^2 C$.</li><li>$\\alpha = \\sqrt{\\frac{K_a}{C}}$: the degree of dissociation increases on dilution (Ostwald’s dilution law).</li><li>$[H^+] = \\alpha C = \\sqrt{K_a C}$.</li></ol><p><b>(b)</b> $\\alpha = \\sqrt{\\frac{1.8\\times10^{-5}}{0.01}} = \\sqrt{1.8\\times10^{-3}} = 4.24\\times10^{-2}$ (4.24%).</p><p>$[H^+] = \\alpha C = 4.24\\times10^{-4}$ M; pH = 4 − log 4.24 = 4 − 0.627 = <b>3.37</b>.</p>' },
      { t: 'SA', m: 5, topic: 'hh', q: '(a) Derive the Henderson-Hasselbalch equation for an acidic buffer, stating the assumptions. (b) Find the pH of a buffer that is 0.15 M in acetic acid and 0.25 M in sodium acetate. (pKₐ = 4.74)', sol: '<p><b>(a)</b> For HA ⇌ H⁺ + A⁻: $K_a = \\frac{[H^+][A^-]}{[HA]}$, so $[H^+] = K_a\\frac{[HA]}{[A^-]}$.</p><p>Taking −log: $pH = pK_a + \\log\\frac{[A^-]}{[HA]}$.</p><p>Assumptions: (i) the weak acid is only slightly ionised, and its ionisation is further suppressed by the common ion, so [HA] = initial concentration of the acid; (ii) the salt is completely ionised and supplies almost all of A⁻, so [A⁻] = concentration of the salt.</p><p>Hence $pH = pK_a + \\log\\frac{[salt]}{[acid]}$. (For a basic buffer, $pOH = pK_b + \\log\\frac{[salt]}{[base]}$.)</p><p><b>(b)</b> pH = 4.74 + log(0.25/0.15) = 4.74 + log 1.667 = 4.74 + 0.222 = <b>4.96</b>.</p>' },
      { t: 'SA', m: 5, topic: 'hydro2', q: '(a) Derive expressions for the hydrolysis constant, degree of hydrolysis and pH of a salt of a strong acid and a weak base. (b) Use them for 0.05 M NH₄Cl. (K_b = 1.8 × 10⁻⁵, pK_b = 4.74)', sol: '<p><b>(a)</b> NH₄Cl → NH₄⁺ + Cl⁻; NH₄⁺ + H₂O ⇌ NH₄OH + H⁺.</p><ol><li>$K_h = \\frac{[NH_4OH][H^+]}{[NH_4^+]}$. Multiply and divide by [OH⁻]: $K_h = \\frac{[NH_4OH]}{[NH_4^+][OH^-]}\\times[H^+][OH^-] = \\frac{K_w}{K_b}$.</li><li>With concentration C and degree of hydrolysis h: [NH₄⁺] = C(1 − h), [NH₄OH] = [H⁺] = Ch, so $K_h = \\frac{Ch\\cdot Ch}{C(1-h)} \\approx Ch^2$ and $h = \\sqrt{\\frac{K_h}{C}} = \\sqrt{\\frac{K_w}{K_b C}}$.</li><li>$[H^+] = Ch = \\sqrt{K_h C} = \\sqrt{\\frac{K_w C}{K_b}}$.</li><li>$pH = \\frac{1}{2}pK_w - \\frac{1}{2}pK_b - \\frac{1}{2}\\log C = 7 - \\frac{1}{2}pK_b - \\frac{1}{2}\\log C$.</li></ol><p><b>(b)</b> $K_h = \\frac{10^{-14}}{1.8\\times10^{-5}} = 5.56\\times10^{-10}$; $h = \\sqrt{\\frac{5.56\\times10^{-10}}{0.05}} = 1.05\\times10^{-4}$.</p><p>pH = 7 − ½(4.74) − ½ log 0.05 = 7 − 2.37 + 0.65 = <b>5.28</b> (acidic).</p>' },
      { t: 'SA', m: 5, topic: 'ksp', q: '(a) Define solubility product and derive the relation between K_sp and molar solubility s for a salt XₘYₙ. (b) Will a precipitate form when 0.150 L of 0.10 M Pb(NO₃)₂ is mixed with 0.100 L of 0.20 M NaCl? (K_sp of PbCl₂ = 1.2 × 10⁻⁵) (c) A saturated solution of Ag₂C₂O₄ has [Ag⁺] = 2.24 × 10⁻⁴ M. Find K_sp.', sol: '<p><b>(a)</b> Solubility product is the product of the molar concentrations of the ions in a saturated solution of a sparingly soluble salt, each raised to the power of its coefficient.</p><p>XₘYₙ(s) ⇌ mXⁿ⁺ + nYᵐ⁻; $K_{sp} = [X^{n+}]^m[Y^{m-}]^n$. If s mol L⁻¹ dissolves, [Xⁿ⁺] = ms and [Yᵐ⁻] = ns, so $K_{sp} = (ms)^m(ns)^n = m^m n^n s^{m+n}$. Examples: AgCl, $s^2$; Ag₂CrO₄, $4s^3$; Ca₃(PO₄)₂, $108s^5$.</p><p><b>(b)</b> Total volume 0.250 L. [Pb²⁺] = 0.015/0.250 = 0.060 M; [Cl⁻] = 0.020/0.250 = 0.080 M. Ionic product = 0.060 × (0.080)² = 3.84 × 10⁻⁴, greater than 1.2 × 10⁻⁵: <b>PbCl₂ precipitates</b>.</p><p><b>(c)</b> Ag₂C₂O₄ ⇌ 2Ag⁺ + C₂O₄²⁻; [C₂O₄²⁻] = ½[Ag⁺] = 1.12 × 10⁻⁴ M. $K_{sp} = (2.24\\times10^{-4})^2\\times1.12\\times10^{-4} = $ <b>5.62 × 10⁻¹²</b>.</p>' }
    ],
    cards: [
      ['Arrhenius acid and base', 'Acid gives H⁺ (H₃O⁺) in water; base gives OH⁻ in water. Fails for non-aqueous solvents and for NH₃.'],
      ['Lowry-Brønsted acid and base', 'Acid = proton donor, base = proton acceptor. acid₁ + base₂ ⇌ acid₂ + base₁.'],
      ['Conjugate pair', 'Two species differing by one H⁺: HCl/Cl⁻, NH₄⁺/NH₃, H₃O⁺/H₂O, H₂O/OH⁻.'],
      ['Amphiprotic species', 'Can donate or accept H⁺: H₂O, HCO₃⁻, HSO₄⁻, H₂PO₄⁻, HPO₄²⁻.'],
      ['Lewis acid and base', 'Acid accepts an electron pair (BF₃, Fe³⁺, CO₂); base donates one (NH₃, F⁻, CaO).'],
      ['Why NH₃ beats H₂O as a Lewis base', 'N is less electronegative than O, so its lone pair is more available.'],
      ['Kₐ × K_b', '$K_a K_b = K_w$; $pK_a + pK_b = 14$ at 25 °C.'],
      ['Ionic product of water', '$K_w = [H_3O^+][OH^-] = 1\\times10^{-14}$ at 25 °C; increases with temperature.'],
      ['pH and pOH', '$pH = -\\log[H_3O^+]$; $pH + pOH = 14$ at 25 °C.'],
      ['pH of 10⁻⁷ M HCl (book)', '[H₃O⁺] = 10⁻⁷ + 10⁻⁷ = 2 × 10⁻⁷ M; pH = 6.70, not 7.'],
      ['Ostwald’s dilution law', '$K_a = \\alpha^2 C$, $\\alpha = \\sqrt{K_a/C}$: α increases on dilution.'],
      ['[H⁺] of a weak acid', '$[H^+] = \\sqrt{K_a C}$; for a weak base $[OH^-] = \\sqrt{K_b C}$.'],
      ['Common ion effect', 'A strong electrolyte with a common ion suppresses a weak electrolyte’s ionisation (CH₃COONa with CH₃COOH).'],
      ['Buffer', 'Resists pH change: weak acid + its salt (CH₃COOH + CH₃COONa) or weak base + its salt (NH₄OH + NH₄Cl).'],
      ['Buffer index', '$\\beta = \\frac{dB}{d(pH)}$: gram equivalents of acid or base per litre per unit pH change.'],
      ['Henderson-Hasselbalch', '$pH = pK_a + \\log\\frac{[salt]}{[acid]}$; $pOH = pK_b + \\log\\frac{[salt]}{[base]}$.'],
      ['Equal acid and salt', 'pH = pKₐ (4.74 for the acetate buffer), whatever the volume.'],
      ['Which salts are basic?', 'Weak acid + strong base: CH₃COONa, Na₂CO₃, KCN, HCOONa.'],
      ['Which salts are acidic?', 'Strong acid + weak base: NH₄Cl, NH₄NO₃, CuSO₄, FeCl₃, C₆H₅NH₃Cl.'],
      ['pH of CH₃COONa', '$pH = 7 + \\frac{1}{2}pK_a + \\frac{1}{2}\\log C$; $K_h = K_w/K_a$.'],
      ['pH of NH₄Cl', '$pH = 7 - \\frac{1}{2}pK_b - \\frac{1}{2}\\log C$; $K_h = K_w/K_b$.'],
      ['pH of CH₃COONH₄', '$pH = 7 + \\frac{1}{2}pK_a - \\frac{1}{2}pK_b$; $h = \\sqrt{K_h}$, $K_h = \\frac{K_w}{K_a K_b}$.'],
      ['K_sp and s', '$K_{sp} = m^m n^n s^{m+n}$: AgCl s², PbI₂ and Ag₂CrO₄ 4s³, Ca₃(PO₄)₂ 108s⁵.'],
      ['Will it precipitate?', 'Ionic product (after mixing) &gt; K_sp: yes. &lt; K_sp: no. = K_sp: saturated.'],
      ['Solubility with a common ion', 'AgCl in 0.1 M NaCl: s = K_sp/0.1 = 1.8 × 10⁻⁹ M, far below 1.34 × 10⁻⁵ M in water.']
    ],
    exam: {
      intro: 'Ionic Equilibrium is the most calculation-heavy unit of Volume 2, and it pays well: four standard derivations (Ostwald’s law, Henderson-Hasselbalch, hydrolysis of a salt, K_sp and solubility) supply Part IV answers, and short pH, buffer, hydrolysis and K_sp sums turn up in Parts II and III. The definitions and the nature of salt solutions supply sure one-mark answers. Accuracy with logarithms decides most of the marks here.',
      steps: [
        'For every derivation, write the equilibrium first, then the constant, then the table of concentrations (C, α or h), then the approximation, then the final formula in a box.',
        'For a pH sum, decide first which type it is: strong acid or base, weak acid or base, buffer, salt, or mixture. Each type has one formula; write it before you substitute.',
        'Use log 2 = 0.301, log 3 = 0.477, log 5 = 0.699 and log 7 = 0.845; write pH to two decimal places.',
        'For K_sp sums, write the dissolution equation with coefficients, express each ion in s, and only then square or cube.',
        'For mixing problems (acid with base, or two salt solutions), work in moles and divide by the total volume before anything else.',
        'Check every answer for sense: an acid’s pH is below 7, a weak acid salt’s pH is above 7, solubility in a common ion is smaller than in water.'
      ],
      present: [
        'Head each long answer (for example, "Ostwald’s dilution law") and number the steps.',
        'Show the concentration table (initial and at equilibrium) under the equilibrium equation in derivations.',
        'Box the final results: $K_a = \\alpha^2 C$, $pH = pK_a + \\log\\frac{[salt]}{[acid]}$, $K_h = \\frac{K_w}{K_a}$, $K_{sp} = m^m n^n s^{m+n}$.',
        'In numericals, write the formula, substitute with units, and underline the answer with its unit (M, mol L⁻¹, or no unit for pH).'
      ],
      traps: [
        'Turning the Henderson ratio upside down, or giving pOH as the answer for an ammonia buffer.',
        'Forgetting to double [OH⁻] for Ba(OH)₂ or Ca(OH)₂, or [Ag⁺] for Ag₂CrO₄.',
        'Writing K_h = Kₐ/K_w instead of K_w/Kₐ, or using pKₐ of H₂CO₃ for Na₂CO₃.',
        'Getting pH 8 for 10⁻⁸ M HCl: an acid can never give a pH above 7.',
        'Using concentrations before mixing in the ionic product.',
        'Saying a common ion changes Kₐ or K_sp; it changes only the degree of ionisation or the solubility.'
      ],
      plan: [
        ['Day 1', 'Arrhenius, Brønsted and Lewis concepts with conjugate pairs; strength, Kₐ K_b = K_w; the Lewis sorting lab.'],
        ['Day 2', 'K_w, pH and pOH, strong acids and bases, mixtures; Ostwald’s dilution law derivation and weak acid sums; the pH lab and the Ostwald ordering lab.'],
        ['Day 3', 'Common ion effect, buffers, buffer action and the Henderson-Hasselbalch derivation; the buffer lab.'],
        ['Day 4', 'Salt hydrolysis (sorting lab and the three derivations), solubility product and precipitation with the hydrolysis and K_sp labs; then all practice questions and the memory cards.']
      ]
    }
  };
})();
