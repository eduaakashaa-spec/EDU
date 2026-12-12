/* Physics Studio (TN Class 12), Unit 2: Current Electricity (Volume 1). Data for tnphysics12_core.js. */
(function () {
  'use strict';
  var SUP = { '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹', '-': '⁻' };
  function fm(x, d) { var p = Math.pow(10, d == null ? 2 : d), v = Math.round(x * p) / p; if (v === 0) v = 0; return String(v).replace('-', '−'); }
  function sup(n) { return String(n).split('').map(function (c) { return SUP[c] || c; }).join(''); }
  function sci(x, d) { if (x === 0) return '0'; var e = Math.floor(Math.log(Math.abs(x)) / Math.LN10), m = x / Math.pow(10, e); if (Math.abs(m) >= 9.995) { m /= 10; e += 1; } return fm(m, d == null ? 2 : d) + ' × 10' + sup(e); }
  function sg(x, n) { return String(+x.toPrecision(n || 3)).replace('-', '−'); }
  var QE = 1.6e-19, ME = 9.11e-31;

  /* drawing helpers (brand palette: ink, navy, orange, muted) */
  var INK = '#0E1B3D', NAVY = '#0E3A8A', OR = '#FF6B0A', MUT = '#5A6278', GRN = '#1F8B5C', RED = '#C23A3A', CU = '#B8732E';
  var F = 'font-family="Plus Jakarta Sans, sans-serif"';
  function frame(w, h) { return '<svg viewBox="0 0 ' + w + ' ' + h + '" xmlns="http://www.w3.org/2000/svg" ' + F + ' font-size="12"><rect x="1" y="1" width="' + (w - 2) + '" height="' + (h - 2) + '" rx="12" fill="#FBF7EE" stroke="#E8DFC8"/>'; }
  function ln(x1, y1, x2, y2, c, w, dash) { return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + (c || INK) + '" stroke-width="' + (w || 2) + '"' + (dash ? ' stroke-dasharray="' + dash + '"' : '') + '/>'; }
  function tx(x, y, s, o) { o = o || {}; return '<text x="' + x + '" y="' + y + '"' + (o.mid ? ' text-anchor="middle"' : o.end ? ' text-anchor="end"' : '') + (o.b ? ' font-weight="700"' : '') + ' fill="' + (o.c || INK) + '"' + (o.fs ? ' font-size="' + o.fs + '"' : '') + '>' + s + '</text>'; }
  function sb(s) { return '<tspan dy="3" font-size="11">' + s + '</tspan><tspan dy="-3"> </tspan>'; }
  function zz(x1, x2, y, c) { var w = (x2 - x1) / 6, p = [x1 + ',' + y]; for (var i = 0; i < 6; i++) p.push((x1 + w * (i + 0.5)) + ',' + (y + (i % 2 ? 7 : -7))); p.push(x2 + ',' + y); return '<polyline points="' + p.join(' ') + '" fill="none" stroke="' + (c || OR) + '" stroke-width="2.2"/>'; }
  function cell(x, y) { return ln(x - 4, y - 14, x - 4, y + 14) + ln(x + 4, y - 7, x + 4, y + 7, INK, 5); }
  function batt(x, y) { return cell(x - 8, y) + ln(x - 4, y, x + 4, y) + cell(x + 8, y); }
  function key(x, y) { return '<circle cx="' + x + '" cy="' + y + '" r="9" fill="#fff" stroke="' + INK + '" stroke-width="2"/><circle cx="' + x + '" cy="' + y + '" r="3" fill="' + INK + '"/>'; }
  function meter(x, y, L) { return '<circle cx="' + x + '" cy="' + y + '" r="13" fill="#fff" stroke="' + NAVY + '" stroke-width="2"/>' + tx(x, y + 5, L, { mid: 1, b: 1, c: NAVY }); }
  function dot(x, y, c) { return '<circle cx="' + x + '" cy="' + y + '" r="3.5" fill="' + (c || INK) + '"/>'; }
  function arr(x1, y1, x2, y2, c, w) {
    var a = Math.atan2(y2 - y1, x2 - x1), s = 9, p1 = (x2 - s * Math.cos(a - 0.4)) + ',' + (y2 - s * Math.sin(a - 0.4)), p2 = (x2 - s * Math.cos(a + 0.4)) + ',' + (y2 - s * Math.sin(a + 0.4));
    return ln(x1, y1, x2, y2, c || NAVY, w || 2) + '<polygon points="' + x2 + ',' + y2 + ' ' + p1 + ' ' + p2 + '" fill="' + (c || NAVY) + '"/>';
  }
  function dim(x1, x2, y, lab, c) { return arr((x1 + x2) / 2, y, x1, y, c || MUT, 1.4) + arr((x1 + x2) / 2, y, x2, y, c || MUT, 1.4) + tx((x1 + x2) / 2, y + 16, lab, { mid: 1, b: 1, c: c || MUT }); }
  function slantR(x1, y1, x2, y2) {
    var mx = (x1 + x2) / 2, my = (y1 + y2) / 2, ang = Math.atan2(y2 - y1, x2 - x1) * 180 / Math.PI;
    return ln(x1, y1, x2, y2) + '<rect x="' + (mx - 28) + '" y="' + (my - 8) + '" width="56" height="16" rx="3" fill="#fff" stroke="' + OR + '" stroke-width="2.2" transform="rotate(' + ang.toFixed(1) + ' ' + mx + ' ' + my + ')"/>';
  }

  /* drift of electrons in a wire */
  var FIG_DRIFT = (function () {
    var s = frame(560, 250), x, y;
    s += tx(20, 24, 'Free electrons in a metal wire with a field E across it', { b: 1, c: NAVY, fs: 13 });
    s += arr(170, 46, 390, 46, NAVY) + tx(280, 40, 'electric field E', { mid: 1, b: 1, c: NAVY });
    s += '<rect x="40" y="60" width="480" height="110" rx="8" fill="#fff" stroke="' + INK + '" stroke-width="2"/>';
    for (x = 72; x < 520; x += 54) for (y = 85; y < 160; y += 30) s += '<circle cx="' + x + '" cy="' + y + '" r="6" fill="#E8DFC8" stroke="' + MUT + '" stroke-width="1.2"/>';
    s += '<polyline points="470,100 432,138 400,92 352,128 318,84 272,140 236,96 190,132 150,90 104,124" fill="none" stroke="' + OR + '" stroke-width="2.2"/>' + dot(470, 100, OR) + dot(104, 124, OR);
    s += tx(478, 96, 'e⁻', { b: 1, c: OR });
    s += tx(24, 121, '+', { b: 1, c: RED, fs: 16 }) + tx(528, 121, '−', { b: 1, fs: 16 });
    s += arr(390, 192, 170, 192, OR) + tx(280, 212, 'electrons drift opposite to E with drift velocity v' + sb('d'), { mid: 1, b: 1, c: OR });
    s += tx(280, 236, 'Grey circles: positive ions of the lattice. Conventional current I is along E.', { mid: 1, c: MUT });
    return s + '</svg>';
  })();

  /* slice of a conductor for I = neAvd */
  var FIG_CYL = (function () {
    var s = frame(560, 240);
    s += tx(20, 24, 'Charge crossing area A in time dt', { b: 1, c: NAVY, fs: 13 });
    s += ln(50, 60, 510, 60) + ln(50, 170, 510, 170);
    s += '<rect x="170" y="60" width="220" height="110" fill="#FFE8D6"/>' + ln(170, 60, 390, 60) + ln(170, 170, 390, 170);
    s += '<ellipse cx="170" cy="115" rx="20" ry="55" fill="none" stroke="' + INK + '" stroke-width="2" stroke-dasharray="5 4"/>';
    s += '<ellipse cx="390" cy="115" rx="20" ry="55" fill="#FFF3E8" stroke="' + INK + '" stroke-width="2"/>';
    [[205, 85], [240, 135], [275, 95], [310, 140], [345, 88], [225, 105], [330, 118], [290, 150]].forEach(function (p) { s += dot(p[0], p[1], OR); });
    s += arr(360, 112, 210, 112, OR, 2.4) + tx(285, 104, 'v' + sb('d'), { mid: 1, b: 1, c: OR });
    s += tx(418, 92, 'area of', { c: INK }) + tx(418, 107, 'cross-section A', { b: 1 });
    s += dim(170, 390, 196, 'dx = v' + sb('d') + ' dt');
    s += arr(440, 150, 520, 150, NAVY) + tx(480, 142, 'I', { mid: 1, b: 1, c: NAVY });
    s += tx(280, 48, 'n free electrons in each cubic metre', { mid: 1, c: MUT });
    s += tx(280, 232, 'Electrons in the slice = n A dx; all cross the left (dashed) face in time dt.', { mid: 1, c: MUT });
    return s + '</svg>';
  })();

  /* colour code of a carbon resistor */
  var FIG_COLOUR = (function () {
    var s = frame(560, 215);
    s += ln(60, 105, 150, 105, INK, 3) + ln(410, 105, 500, 105, INK, 3);
    s += '<rect x="150" y="75" width="260" height="60" rx="26" fill="#E9D3A6" stroke="' + INK + '" stroke-width="2"/>';
    [[185, '#F2C200'], [220, '#7B3FB5'], [255, '#D62828'], [370, '#C9A227']].forEach(function (b) { s += '<rect x="' + b[0] + '" y="76" width="14" height="58" fill="' + b[1] + '"/>'; });
    s += ln(192, 75, 150, 50, MUT, 1.2) + tx(150, 44, '1st digit: yellow = 4', { mid: 1, b: 1 });
    s += ln(227, 135, 200, 160, MUT, 1.2) + tx(200, 176, '2nd digit: violet = 7', { mid: 1, b: 1 });
    s += ln(262, 75, 330, 50, MUT, 1.2) + tx(340, 44, 'multiplier: red = 10²', { mid: 1, b: 1 });
    s += ln(377, 135, 420, 160, MUT, 1.2) + tx(430, 176, 'tolerance: gold = ±5%', { mid: 1, b: 1 });
    s += tx(280, 202, 'R = 47 × 10² Ω = 4.7 kΩ, ± 5%', { mid: 1, b: 1, c: NAVY, fs: 14 });
    s += tx(30, 70, 'read from', { c: MUT }) + tx(30, 86, 'this end', { c: MUT });
    return s + '</svg>';
  })();

  /* series and parallel */
  var FIG_SERPAR = (function () {
    var s = frame(560, 320), T = 80, B = 220, X1 = 300, X2 = 530;
    s += tx(20, 28, 'Series', { b: 1, c: NAVY, fs: 14 }) + tx(300, 28, 'Parallel', { b: 1, c: NAVY, fs: 14 });
    s += ln(30, T, 86, T) + cell(90, T) + ln(94, T, 171, T) + key(180, T) + ln(189, T, 260, T) + ln(30, T, 30, B) + ln(260, T, 260, B);
    s += ln(30, B, 45, B) + zz(45, 95, B) + ln(95, B, 120, B) + zz(120, 170, B) + ln(170, B, 195, B) + zz(195, 245, B) + ln(245, B, 260, B);
    s += tx(70, 204, 'R₁', { mid: 1, b: 1 }) + tx(145, 204, 'R₂', { mid: 1, b: 1 }) + tx(220, 204, 'R₃', { mid: 1, b: 1 });
    s += tx(70, 246, 'V₁', { mid: 1, c: NAVY }) + tx(145, 246, 'V₂', { mid: 1, c: NAVY }) + tx(220, 246, 'V₃', { mid: 1, c: NAVY });
    s += '<path d="M24 136 L30 150 L36 136 z" fill="' + NAVY + '"/>' + tx(40, 148, 'I', { b: 1, c: NAVY });
    s += tx(90, 60, 'V', { mid: 1, b: 1 });
    s += tx(20, 282, 'Same current I in each.', { c: MUT }) + tx(20, 302, 'R' + sb('s') + '= R₁ + R₂ + R₃', { b: 1 });
    s += ln(X1, T, 376, T) + cell(380, T) + ln(384, T, 451, T) + key(460, T) + ln(469, T, X2, T) + ln(X1, T, X1, 240) + ln(X2, T, X2, 240);
    [140, 190, 240].forEach(function (y, i) { s += ln(X1, y, 385, y) + zz(385, 445, y) + ln(445, y, X2, y) + tx(355, y - 8, 'R' + ['₁', '₂', '₃'][i], { mid: 1, b: 1 }) + tx(490, y - 8, 'I' + ['₁', '₂', '₃'][i], { mid: 1, c: NAVY }); });
    s += tx(380, 60, 'V', { mid: 1, b: 1 });
    s += tx(300, 282, 'Same V across each; currents add.', { c: MUT }) + tx(300, 302, '1/R' + sb('p') + '= 1/R₁ + 1/R₂ + 1/R₃', { b: 1 });
    return s + '</svg>';
  })();

  /* resistivity against temperature */
  var FIG_TEMP = (function () {
    var s = frame(560, 255);
    [[40, 'Metal (α &gt; 0)'], [220, 'Semiconductor (α &lt; 0)'], [400, 'Superconductor']].forEach(function (p) {
      var o = p[0];
      s += tx(o + 70, 36, p[1], { mid: 1, b: 1, c: NAVY });
      s += arr(o + 10, 190, o + 150, 190, INK, 1.6) + arr(o + 10, 190, o + 10, 52, INK, 1.6);
      s += tx(o + 150, 208, 'T', { b: 1, end: 1 }) + tx(o + 18, 62, 'ρ', { b: 1 });
    });
    s += ln(50, 160, 175, 82, NAVY, 2.6);
    s += '<path d="M232 68 Q 262 160 372 172" fill="none" stroke="' + OR + '" stroke-width="2.6"/>';
    s += ln(410, 190, 450, 190, GRN, 4) + ln(450, 190, 450, 158, GRN, 2.6) + '<path d="M450 158 Q 500 140 545 104" fill="none" stroke="' + GRN + '" stroke-width="2.6"/>';
    s += ln(450, 190, 450, 196, INK, 1.4) + tx(450, 208, 'T' + sb('c'), { mid: 1, b: 1, c: GRN });
    s += tx(110, 230, 'ρ rises as T rises', { mid: 1, c: MUT }) + tx(290, 230, 'ρ falls as T rises', { mid: 1, c: MUT }) + tx(475, 230, 'ρ = 0 below T' + sb('c'), { mid: 1, c: MUT });
    s += tx(280, 248, 'Sketches only, not to scale.', { mid: 1, c: MUT, fs: 11 });
    return s + '</svg>';
  })();

  /* cell with internal resistance and a voltmeter */
  var FIG_CELL = (function () {
    var s = frame(560, 250);
    s += '<rect x="170" y="44" width="220" height="56" rx="8" fill="none" stroke="' + MUT + '" stroke-width="1.5" stroke-dasharray="6 4"/>';
    s += ln(80, 72, 226, 72) + cell(230, 72) + ln(234, 72, 290, 72) + zz(290, 350, 72) + ln(350, 72, 480, 72);
    s += tx(230, 96, 'ε', { mid: 1, b: 1, fs: 14 }) + tx(320, 96, 'r', { mid: 1, b: 1, c: OR, fs: 14 }) + tx(213, 60, '+', { b: 1, c: RED });
    s += ln(150, 72, 150, 22) + ln(150, 22, 267, 22) + meter(280, 22, 'V') + ln(293, 22, 410, 22) + ln(410, 22, 410, 72) + dot(150, 72) + dot(410, 72);
    s += ln(480, 72, 480, 190) + ln(80, 72, 80, 190) + ln(80, 190, 230, 190) + zz(230, 310, 190) + ln(310, 190, 371, 190) + key(380, 190) + ln(389, 190, 480, 190);
    s += tx(270, 214, 'external resistance R', { mid: 1, b: 1, c: OR }) + tx(380, 214, 'key K', { mid: 1, b: 1 });
    s += '<path d="M74 124 L80 138 L86 124 z" fill="' + NAVY + '"/>' + tx(92, 136, 'I', { b: 1, c: NAVY });
    s += tx(280, 122, 'the cell: emf ε with internal resistance r', { mid: 1, c: MUT });
    s += tx(280, 240, 'K open: V reads ε.  K closed: V reads V = IR = ε − Ir.', { mid: 1, b: 1, c: NAVY });
    return s + '</svg>';
  })();

  /* Wheatstone's bridge */
  var FIG_WB = (function () {
    var s = frame(560, 320), A = [90, 150], B = [280, 50], C = [470, 150], D = [280, 250];
    s += slantR(A[0], A[1], B[0], B[1]) + slantR(B[0], B[1], C[0], C[1]) + slantR(A[0], A[1], D[0], D[1]) + slantR(D[0], D[1], C[0], C[1]);
    s += ln(280, 50, 280, 137) + meter(280, 150, 'G') + ln(280, 163, 280, 250);
    s += ln(90, 150, 40, 150) + ln(40, 150, 40, 290) + ln(40, 290, 251, 290) + cell(255, 290) + ln(259, 290, 361, 290) + key(370, 290) + ln(379, 290, 520, 290) + ln(520, 290, 520, 150) + ln(520, 150, 470, 150);
    [A, B, C, D].forEach(function (p) { s += dot(p[0], p[1]); });
    s += tx(78, 144, 'A', { b: 1, end: 1, fs: 14 }) + tx(280, 40, 'B', { mid: 1, b: 1, fs: 14 }) + tx(482, 144, 'C', { b: 1, fs: 14 }) + tx(296, 266, 'D', { b: 1, fs: 14 });
    s += tx(160, 86, 'P', { b: 1, c: OR, fs: 14 }) + tx(392, 86, 'Q', { b: 1, c: OR, fs: 14 }) + tx(160, 226, 'R', { b: 1, c: OR, fs: 14 }) + tx(392, 226, 'S', { b: 1, c: OR, fs: 14 });
    s += tx(150, 142, 'I₁', { b: 1, c: NAVY }) + tx(398, 142, 'I₃', { b: 1, c: NAVY }) + tx(130, 188, 'I₂', { b: 1, c: NAVY }) + tx(420, 188, 'I₄', { b: 1, c: NAVY }) + tx(290, 108, 'I' + sb('G'), { b: 1, c: NAVY });
    s += tx(255, 312, 'cell', { mid: 1, c: MUT }) + tx(370, 312, 'key', { mid: 1, c: MUT });
    s += tx(20, 24, 'Balanced when I' + sb('G') + '= 0: then P/Q = R/S', { b: 1, c: NAVY });
    return s + '</svg>';
  })();

  /* metre bridge */
  var FIG_MB = (function () {
    var s = frame(560, 300), k;
    s += '<polyline points="60,200 60,90 180,90" fill="none" stroke="' + CU + '" stroke-width="6"/><polyline points="250,90 310,90" fill="none" stroke="' + CU + '" stroke-width="6"/><polyline points="380,90 500,90 500,200" fill="none" stroke="' + CU + '" stroke-width="6"/>';
    s += zz(180, 250, 90) + tx(215, 70, 'P (unknown)', { mid: 1, b: 1, c: OR });
    s += ln(310, 90, 316, 90) + ln(374, 90, 380, 90) + '<rect x="316" y="80" width="58" height="20" rx="3" fill="#fff" stroke="' + INK + '" stroke-width="2"/>' + tx(345, 95, 'Q', { mid: 1, b: 1 }) + tx(345, 70, 'Q (resistance box)', { mid: 1, b: 1 });
    s += tx(215, 112, 'gap G₁', { mid: 1, c: MUT }) + tx(345, 118, 'gap G₂', { mid: 1, c: MUT });
    s += ln(60, 200, 500, 200, MUT, 3);
    for (k = 0; k <= 10; k++) s += ln(60 + 44 * k, 200, 60 + 44 * k, 207, MUT, 1);
    s += ln(280, 90, 280, 127) + meter(280, 140, 'G') + ln(280, 153, 236, 199, NAVY, 2) + dot(236, 200, NAVY) + tx(224, 190, 'J', { b: 1, c: NAVY, end: 1 });
    s += tx(400, 190, '1 m wire on a metre scale', { mid: 1, c: MUT });
    s += tx(48, 206, 'A', { b: 1, end: 1, fs: 14 }) + tx(512, 206, 'B', { b: 1, fs: 14 });
    s += dim(60, 236, 224, 'l₁') + dim(236, 500, 224, 'l₂');
    s += ln(60, 200, 60, 268) + ln(60, 268, 251, 268) + cell(255, 268) + ln(259, 268, 341, 268) + key(350, 268) + ln(359, 268, 500, 268) + ln(500, 268, 500, 200);
    s += tx(255, 292, 'cell', { mid: 1, c: MUT }) + tx(350, 292, 'key', { mid: 1, c: MUT });
    s += tx(20, 28, 'Balance: P/Q = l₁/l₂, with l₂ = 100 cm − l₁', { b: 1, c: NAVY });
    return s + '</svg>';
  })();

  /* potentiometer: comparison of emfs */
  var FIG_POT = (function () {
    var s = frame(560, 290);
    s += ln(60, 150, 500, 150, MUT, 3) + dot(60, 150) + dot(500, 150);
    s += ln(60, 150, 60, 70) + ln(60, 70, 151, 70) + cell(155, 70) + ln(159, 70, 241, 70) + key(250, 70) + ln(259, 70, 320, 70) + zz(320, 390, 70) + ln(390, 70, 500, 70) + ln(500, 70, 500, 150);
    s += arr(326, 86, 386, 56, NAVY, 1.6);
    s += tx(155, 48, 'Bt', { mid: 1, b: 1 }) + tx(250, 48, 'K', { mid: 1, b: 1 }) + tx(355, 48, 'Rh', { mid: 1, b: 1 }) + tx(139, 60, '+', { b: 1, c: RED });
    s += tx(48, 156, 'C', { b: 1, end: 1, fs: 14 }) + tx(512, 156, 'D', { b: 1, fs: 14 }) + tx(420, 142, 'potentiometer wire', { mid: 1, c: MUT });
    s += ln(60, 150, 60, 235) + ln(60, 235, 121, 235) + cell(125, 235) + ln(129, 235, 207, 235) + meter(220, 235, 'G') + ln(233, 235, 280, 235);
    s += '<rect x="280" y="227" width="56" height="16" rx="3" fill="#fff" stroke="' + OR + '" stroke-width="2.2"/>' + tx(308, 262, 'HR', { mid: 1, b: 1, c: OR });
    s += ln(336, 235, 350, 235) + ln(350, 235, 332, 153, NAVY, 2) + dot(332, 150, NAVY) + tx(342, 140, 'J', { b: 1, c: NAVY });
    s += tx(125, 262, 'ε₁ or ε₂', { mid: 1, b: 1 }) + tx(125, 278, '(through a DPDT switch)', { mid: 1, c: MUT, fs: 11 }) + tx(113, 223, '+', { b: 1, c: RED });
    s += dim(60, 332, 170, 'balancing length l');
    s += tx(20, 26, 'At balance, G shows no current: ε = I r l', { b: 1, c: NAVY });
    return s + '</svg>';
  })();

  /* thermocouple */
  var FIG_THERMO = (function () {
    var s = frame(560, 245);
    s += '<polyline points="110,130 110,70 267,70" fill="none" stroke="' + CU + '" stroke-width="4"/><polyline points="293,70 450,70 450,130" fill="none" stroke="' + CU + '" stroke-width="4"/>' + meter(280, 70, 'G');
    s += '<polyline points="110,130 110,180 450,180 450,130" fill="none" stroke="' + NAVY + '" stroke-width="4"/>';
    s += '<circle cx="110" cy="130" r="7" fill="' + OR + '"/><circle cx="450" cy="130" r="7" fill="#7FB3E6"/>';
    s += tx(190, 58, 'copper (Cu)', { mid: 1, b: 1, c: CU }) + tx(280, 200, 'iron (Fe)', { mid: 1, b: 1, c: NAVY });
    s += tx(98, 126, 'hot junction', { b: 1, end: 1, c: OR }) + tx(98, 142, '(heated)', { end: 1, c: MUT });
    s += tx(462, 126, 'cold junction', { b: 1, c: '#2E6DB4' }) + tx(462, 142, '(kept in ice)', { c: MUT });
    s += tx(280, 104, 'G deflects: a thermo-emf drives a current', { mid: 1, c: MUT });
    s += tx(280, 222, 'Seebeck effect: two different metals, two junctions at different temperatures.', { mid: 1, c: MUT });
    s += tx(20, 26, 'A thermocouple', { b: 1, c: NAVY, fs: 13 });
    return s + '</svg>';
  })();

  window.TP12 = {
    id: 'u2', name: 'TN Class 12 Physics',
    lead: 'Current Electricity takes the charges of Unit 1 and sets them moving. It begins inside a metal wire, with drift velocity, mobility, current density and the microscopic form of Ohm’s law, then builds up to resistivity, its change with temperature, series and parallel networks, cells with internal resistance, Kirchhoff’s rules and the bridge and potentiometer circuits used in the laboratory. It ends with Joule heating and the three thermoelectric effects. Most 5-mark questions here are derivations or experiment descriptions with a circuit diagram, and most problems are short calculations, so learn each derivation with its figure and practise the numbers in the labs.',
    path: [
      ['Current and drift', 'Learn I = dQ/dt, conventional current, and derive the drift velocity and mobility. Then derive I = neAv<sub>d</sub> and J = σE, and get V = IR from it.'],
      ['Resistance in detail', 'Learn R = ρl/A, the colour code, series and parallel (both derivations), and how resistivity changes with temperature. Work the resistance calculator.'],
      ['Power and cells', 'Derive P = VI and its other forms. Learn emf, terminal voltage and internal resistance, and when cells should be joined in series or in parallel. Try the cells graph lab.'],
      ['Kirchhoff and the bridges', 'State both Kirchhoff rules with their sign conventions, solve two-loop circuits, then derive the Wheatstone bridge balance and learn the metre bridge and potentiometer experiments with their diagrams.'],
      ['Heating and thermoelectricity', 'Derive Joule’s law, learn the applications (heater, fuse, breaker, furnace, bulb), then the Seebeck, Peltier and Thomson effects with examples.'],
      ['Practise and revise', 'Write out every derivation once from memory with its diagram, answer the practice questions on paper, and finish with the memory cards and the formula sheet.']
    ],
    cold: [
      ['$I = neAv_d$', 'Current from the number density n, the charge e, the area A and the drift velocity. Current density $J = nev_d$.'],
      ['$\\vec{J} = \\sigma\\vec{E}$', 'Microscopic form of Ohm’s law, with conductivity $\\sigma = \\frac{ne^2\\tau}{m}$. Its large-scale form is V = IR with $R = \\frac{\\rho l}{A}$.'],
      ['$R_T = R_0[1 + \\alpha(T - T_0)]$', 'Resistance of a metal rises with temperature (α positive); for a semiconductor α is negative.'],
      ['$V = \\varepsilon - Ir$', 'Terminal voltage of a cell that is giving current. Internal resistance $r = \\left(\\frac{\\varepsilon - V}{V}\\right)R$.'],
      ['$\\frac{P}{Q} = \\frac{R}{S}$', 'Wheatstone bridge balance. Metre bridge: $P = Q\\frac{l_1}{l_2}$. Potentiometer: $\\frac{\\varepsilon_1}{\\varepsilon_2} = \\frac{l_1}{l_2}$.'],
      ['$H = I^2Rt$', 'Joule’s law of heating. Power $P = VI = I^2R = \\frac{V^2}{R}$; 1 kWh = 3.6 × 10⁶ J.']
    ],
    topics: [
      {
        id: 'current', icon: '⚡', name: 'Electric current and drift velocity', sec: '2.1, 2.1.1 and 2.1.2',
        idea: '<p><b>Electric current</b> is the rate of flow of charge through a cross-section of a conductor. If a charge ΔQ passes in a time Δt, the average current is $I_{avg} = \\frac{\\Delta Q}{\\Delta t}$, and the current at an instant is $I = \\frac{dQ}{dt}$. The SI unit is the <b>ampere</b>: 1 A is the current when 1 coulomb of charge crosses a cross-section in 1 second. Current has a direction along the wire, but it is a <b>scalar</b>, because currents meeting at a junction add as ordinary numbers, not by the vector law.</p>' +
          '<p><b>Conventional current</b> is taken in the direction in which positive charge would move: from the positive terminal of the source, through the outer circuit, to the negative terminal. In a metal the charges that really move are free electrons, so the electron flow is opposite to the conventional current.</p>' +
          '<p>Without a field, free electrons move at random with large speeds, and their average velocity is zero, so there is no current. When a field <b>E</b> is applied, each electron feels a force $-e\\vec{E}$ and gains a small velocity against E between collisions with the lattice ions. The average velocity they acquire is the <b>drift velocity</b> $v_d$, typically only about $10^{-4}\\,\\text{m s}^{-1}$. The average time between two collisions is the <b>mean free time</b> (relaxation time) τ.</p>' +
          '<p><b>Mobility</b> μ is the magnitude of the drift velocity per unit electric field: $\\mu = \\frac{|v_d|}{E} = \\frac{e\\tau}{m}$, unit $\\text{m}^2\\,\\text{V}^{-1}\\,\\text{s}^{-1}$.</p>',
        fig: FIG_DRIFT, cap: 'Between collisions with the ions, each free electron gains a little velocity against E. Its average velocity is the drift velocity.',
        f: [['$I = \\frac{dQ}{dt}$', 'current at an instant; average current $I_{avg} = \\frac{\\Delta Q}{\\Delta t}$'], ['1 ampere', '1 coulomb of charge crossing a cross-section in 1 second'], ['$\\vec{a} = -\\frac{e\\vec{E}}{m}$', 'acceleration of an electron in a field E (negative sign: opposite to E)'], ['$\\vec{v}_d = -\\frac{e\\tau}{m}\\vec{E} = -\\mu\\vec{E}$', 'drift velocity; τ is the mean free time'], ['$\\mu = \\frac{e\\tau}{m}$', 'mobility, in $\\text{m}^2\\,\\text{V}^{-1}\\,\\text{s}^{-1}$'], ['$e = 1.6\\times10^{-19}\\,\\text{C}$, $m = 9.11\\times10^{-31}\\,\\text{kg}$', 'charge and mass of an electron used in this unit']],
        der: [{
          h: 'Drift velocity and mobility of free electrons',
          fig: FIG_DRIFT,
          steps: [
            'Let a uniform electric field $\\vec{E}$ act along a conductor. A free electron of charge −e feels a force $\\vec{F} = -e\\vec{E}$.',
            'By Newton’s second law its acceleration is $\\vec{a} = \\frac{\\vec{F}}{m} = -\\frac{e\\vec{E}}{m}$, where m is the mass of the electron.',
            'The electron gains velocity only between collisions; at each collision with a lattice ion its velocity is scattered at random. Let τ be the average time between collisions (mean free time).',
            'The average velocity gained in time τ is the drift velocity: $\\vec{v}_d = \\vec{a}\\,\\tau = -\\frac{e\\tau}{m}\\vec{E}$.',
            'Write this as $\\vec{v}_d = -\\mu\\vec{E}$, where $\\mu = \\frac{e\\tau}{m}$ is the mobility. The negative sign shows that electrons drift opposite to the field.',
            'Mobility is the magnitude of drift velocity per unit field: $\\mu = \\frac{|v_d|}{E}$, with SI unit $\\text{m}^2\\,\\text{V}^{-1}\\,\\text{s}^{-1}$.'
          ],
          res: '$\\vec{v}_d = -\\frac{e\\tau}{m}\\vec{E}$ and $\\mu = \\frac{e\\tau}{m} = \\frac{|v_d|}{E}$'
        }],
        ex: [
          ['A charge of 90 C flows through a wire in 1.5 minutes. Find the current and the number of electrons that pass a cross-section.', 't = 1.5 × 60 = 90 s.<br>$I = \\frac{Q}{t} = \\frac{90}{90} = 1\\,\\text{A}$.<br>$n = \\frac{Q}{e} = \\frac{90}{1.6\\times10^{-19}} = 5.625\\times10^{20}$ electrons.'],
          ['In a metal, the mean free time of electrons is $2.5\\times10^{-14}\\,\\text{s}$. A field of 0.5 V m⁻¹ is applied. Find the acceleration of an electron, its drift speed and the mobility.', '$a = \\frac{eE}{m} = \\frac{1.6\\times10^{-19}\\times0.5}{9.11\\times10^{-31}} = 8.78\\times10^{10}\\,\\text{m s}^{-2}$.<br>$v_d = a\\tau = 8.78\\times10^{10}\\times2.5\\times10^{-14} = 2.20\\times10^{-3}\\,\\text{m s}^{-1}$.<br>$\\mu = \\frac{e\\tau}{m} = \\frac{1.6\\times10^{-19}\\times2.5\\times10^{-14}}{9.11\\times10^{-31}} = 4.39\\times10^{-3}\\,\\text{m}^2\\,\\text{V}^{-1}\\,\\text{s}^{-1}$.<br>(Check: $\\mu = \\frac{v_d}{E} = \\frac{2.20\\times10^{-3}}{0.5} = 4.39\\times10^{-3}$.)'],
          ['Electrons in a wire drift at $7.5\\times10^{-5}\\,\\text{m s}^{-1}$ in a field of 0.025 V m⁻¹. Find their mobility.', '$\\mu = \\frac{v_d}{E} = \\frac{7.5\\times10^{-5}}{0.025} = 3\\times10^{-3}\\,\\text{m}^2\\,\\text{V}^{-1}\\,\\text{s}^{-1}$.']
        ],
        rules: [['Electrons drift against E; current flows along E.', 'The minus sign in $\\vec{v}_d = -\\mu\\vec{E}$ is about electrons. For the direction of current always use conventional current, from + to − outside the source.'], ['Current has a direction but is a scalar.', 'Do not add currents at a junction with the parallelogram law; add them with signs (Kirchhoff’s first rule). Current density J, however, is a vector.']],
        hooks: [['Drift is a crawl, the signal is fast', 'Electrons drift about 10⁻⁴ m s⁻¹ (a few cm an hour), yet a bulb lights at once because the field travels along the whole wire almost instantly.'], ['μ = eτ/m: longer free time, faster drift', 'More time between collisions means more speed gained, so mobility grows with τ.']],
        mist: ['Saying that electrons move from the positive to the negative terminal through the outer circuit.', 'Calling current a vector because it has a direction.', 'Using 9.1 × 10⁻³¹ kg when the question gives 9.11 × 10⁻³¹ kg: use the value given.', 'Forgetting that τ is an average time, not the time for one particular electron.'],
        board: 'Part I asks the unit of mobility, why current is a scalar, or the direction of drift. Part II asks you to define drift velocity and mobility or to tell them apart. The drift velocity derivation is often the first part of the 5-mark microscopic model question.',
        ask: ['1 mark: SI unit of mobility', '2 marks: define drift velocity and mobility', '2 marks: why is current a scalar?', '3 marks: derive the expression for drift velocity'],
        lab: 'driftlab'
      },
      {
        id: 'micro', icon: '🔬', name: 'Microscopic model and Ohm’s law', sec: '2.1.3 and 2.2',
        idea: '<p>Take a conductor of cross-sectional area A with <b>n</b> free electrons per unit volume, all drifting with speed $v_d$. In a time dt each electron moves $dx = v_d\\,dt$, so all the electrons in a slice of volume $A\\,dx$ cross the end face. Counting their charge gives the <b>microscopic model of current</b>: $I = neAv_d$.</p>' +
          '<p><b>Current density</b> J is the current per unit area of cross-section: $J = \\frac{I}{A} = nev_d$, unit $\\text{A m}^{-2}$. Unlike current, J is a <b>vector</b>, because it is defined at each point and has the direction of the field there. Putting in the drift velocity gives $\\vec{J} = \\sigma\\vec{E}$, the <b>microscopic form of Ohm’s law</b>, with conductivity $\\sigma = \\frac{ne^2\\tau}{m}$ and resistivity $\\rho = \\frac{1}{\\sigma} = \\frac{m}{ne^2\\tau}$.</p>' +
          '<p>For a wire of length l with a potential difference V across it, E = V/l, and J = σE becomes <b>V = IR</b>, the <b>macroscopic form of Ohm’s law</b>, with $R = \\frac{l}{\\sigma A} = \\frac{\\rho l}{A}$. The unit of resistance is the ohm (Ω).</p>' +
          '<p>Devices that obey Ohm’s law (a straight-line I–V graph through the origin) are <b>ohmic</b>, such as metal wires at constant temperature. Devices whose I–V graph is not a straight line are <b>non-ohmic</b>, such as a diode. That is the limitation of Ohm’s law: it is not a universal law, only a property of some materials under steady conditions.</p>',
        fig: FIG_CYL, cap: 'All the free electrons in the shaded slice of length $v_d\\,dt$ cross the end face in time dt.',
        f: [['$I = neAv_d$', 'microscopic model of current'], ['$J = \\frac{I}{A} = nev_d$', 'current density, in $\\text{A m}^{-2}$; a vector, along E'], ['$\\vec{J} = \\sigma\\vec{E}$', 'microscopic form of Ohm’s law'], ['$\\sigma = \\frac{ne^2\\tau}{m}$', 'conductivity, in $\\Omega^{-1}\\,\\text{m}^{-1}$ (siemens per metre)'], ['$\\rho = \\frac{1}{\\sigma} = \\frac{m}{ne^2\\tau}$', 'resistivity, in Ω m'], ['$V = IR$, $R = \\frac{\\rho l}{A}$', 'macroscopic form of Ohm’s law']],
        der: [{
          h: 'Microscopic model of current: I = neAv<sub>d</sub> and J = σE',
          fig: FIG_CYL,
          steps: [
            'Consider a conductor of area of cross-section A, with n free electrons per unit volume, each drifting with speed $v_d$.',
            'In a small time dt, each electron moves a distance $dx = v_d\\,dt$.',
            'All the electrons in the slice of length dx cross the end face in time dt. Their number is $n \\times A\\,dx = nAv_d\\,dt$.',
            'The charge crossing the face is $dQ = e\\,(nAv_d\\,dt)$.',
            'So the current is $I = \\frac{dQ}{dt} = neAv_d$.',
            'Current density: $J = \\frac{I}{A} = nev_d$; in vector form $\\vec{J} = ne\\vec{v}_d$ (with the sign of the charge carried by the direction).',
            'Substitute $\\vec{v}_d = -\\frac{e\\tau}{m}\\vec{E}$: $\\vec{J} = -\\frac{ne^2\\tau}{m}\\vec{E} = -\\sigma\\vec{E}$.',
            'Since the conventional current is taken along E, the magnitude form is written $\\vec{J} = \\sigma\\vec{E}$, where $\\sigma = \\frac{ne^2\\tau}{m}$ is the conductivity and $\\rho = \\frac{1}{\\sigma} = \\frac{m}{ne^2\\tau}$ is the resistivity.'
          ],
          res: '$I = neAv_d$, $J = nev_d$, and the microscopic form of Ohm’s law $\\vec{J} = \\sigma\\vec{E}$ with $\\sigma = \\frac{ne^2\\tau}{m}$'
        }, {
          h: 'Macroscopic form of Ohm’s law (V = IR) from J = σE',
          steps: [
            'Take a wire of length l and area A with a potential difference V across its ends. If the field inside is uniform, $E = \\frac{V}{l}$.',
            'From the microscopic form, $J = \\sigma E = \\sigma\\frac{V}{l}$.',
            'Since $J = \\frac{I}{A}$: $\\frac{I}{A} = \\sigma\\frac{V}{l}$.',
            'Rearrange: $V = I\\,\\frac{l}{\\sigma A}$.',
            'The quantity $\\frac{l}{\\sigma A}$ depends only on the wire, so call it the resistance R: $V = IR$.',
            'Using $\\rho = \\frac{1}{\\sigma}$: $R = \\frac{\\rho l}{A}$. Ohm’s law holds as long as R stays constant (constant temperature); it fails for non-ohmic devices such as diodes.'
          ],
          res: '$V = IR$ with $R = \\frac{l}{\\sigma A} = \\frac{\\rho l}{A}$'
        }],
        ex: [
          ['A copper wire of cross-section 1.0 mm² carries 1.5 A. The number density of free electrons is $8.5\\times10^{28}\\,\\text{m}^{-3}$. Find the current density and the drift velocity.', '$A = 1.0\\times10^{-6}\\,\\text{m}^2$.<br>$J = \\frac{I}{A} = \\frac{1.5}{1.0\\times10^{-6}} = 1.5\\times10^{6}\\,\\text{A m}^{-2}$.<br>$v_d = \\frac{J}{ne} = \\frac{1.5\\times10^{6}}{8.5\\times10^{28}\\times1.6\\times10^{-19}} = 1.10\\times10^{-4}\\,\\text{m s}^{-1}$.'],
          ['For the same copper, the mean free time is $2.5\\times10^{-14}\\,\\text{s}$. Find its conductivity and resistivity.', '$\\sigma = \\frac{ne^2\\tau}{m} = \\frac{8.5\\times10^{28}\\times(1.6\\times10^{-19})^2\\times2.5\\times10^{-14}}{9.11\\times10^{-31}} = 5.97\\times10^{7}\\,\\Omega^{-1}\\,\\text{m}^{-1}$.<br>$\\rho = \\frac{1}{\\sigma} = 1.67\\times10^{-8}\\,\\Omega\\,\\text{m}$, close to the table value for copper.'],
          ['A 9 V battery is joined across a resistor of 36 Ω. Find the current.', '$I = \\frac{V}{R} = \\frac{9}{36} = 0.25\\,\\text{A}$.']
        ],
        rules: [['J is a vector, I is a scalar.', 'J is defined at a point and points along E. Current is J times area summed over the cross-section, so it carries no direction of its own: $I = \\vec{J}\\cdot\\vec{A}$, and its sign depends on the chosen normal.'], ['Thinner wire, faster drift.', 'For the same current, $v_d = \\frac{I}{neA}$, so halving the area doubles the drift speed. The current itself is the same in every part of a series circuit.']],
        hooks: [['“I NEAV” (I = neAv)', 'Say it as “I need a v”: n, e, A and v<sub>d</sub> multiply to give I.'], ['Micro to macro: divide and multiply', 'J = σE becomes V = IR by putting J = I/A and E = V/l.']],
        mist: ['Writing A in mm² in $I = neAv_d$ without changing to m² (1 mm² = 10⁻⁶ m²).', 'Saying J has the direction of electron flow; J is along E, the conventional current.', 'Claiming Ohm’s law holds for every device; a diode is non-ohmic.'],
        board: 'This is a favourite 5-mark question: describe the microscopic model of current and obtain the microscopic form of Ohm’s law, or obtain the macroscopic form from it and state its limitation. Part II asks for current density, or ohmic and non-ohmic devices. Part III has drift velocity problems with n, A and I.',
        ask: ['1 mark: microscopic form of Ohm’s law', '2 marks: define current density; is it a vector?', '3 marks: find J and v<sub>d</sub> for a copper wire', '5 marks: describe the microscopic model of current and obtain J = σE'],
        lab: 'driftlab'
      },
      {
        id: 'resist', icon: '🟫', name: 'Resistivity, colour code and combinations', sec: '2.2.1, 2.2.2 and 2.2.3',
        idea: '<p>The resistance of a uniform conductor is $R = \\frac{\\rho l}{A}$. It grows with length and falls with area. The <b>resistivity</b> ρ depends only on the material and its temperature, not on its shape: it is the resistance of a conductor of unit length and unit area of cross-section, in ohm metre. Its reciprocal is the conductivity σ. Conductors such as copper have ρ near $10^{-8}\\,\\Omega\\,\\text{m}$, semiconductors such as silicon and germanium lie in between, and insulators such as glass reach $10^{10}$ to $10^{14}\\,\\Omega\\,\\text{m}$.</p>' +
          '<p>When a wire is stretched, its volume stays the same, so if its length becomes k times, its area becomes 1/k times and its resistance becomes $k^2$ times.</p>' +
          '<p>In <b>series</b>, one current flows through all the resistors and the voltages add: $R_s = R_1 + R_2 + R_3$, more than the largest one. In <b>parallel</b>, all have the same voltage and the currents add: $\\frac{1}{R_p} = \\frac{1}{R_1} + \\frac{1}{R_2} + \\frac{1}{R_3}$, less than the smallest one.</p>' +
          '<p>Carbon resistors carry <b>colour rings</b>. Hold the resistor with the rings on the left. The first two rings are the first two digits, the third ring is the multiplier (power of ten) and the fourth ring is the tolerance: gold ±5%, silver ±10%, and no fourth ring ±20%. Black 0, brown 1, red 2, orange 3, yellow 4, green 5, blue 6, violet 7, grey 8, white 9; gold as a multiplier is $10^{-1}$ and silver $10^{-2}$.</p>',
        fig: FIG_COLOUR, cap: 'Reading a four-ring carbon resistor: two digits, a multiplier and a tolerance.',
        f: [['$R = \\frac{\\rho l}{A}$', 'resistance of a uniform wire; ρ in Ω m'], ['$\\sigma = \\frac{1}{\\rho}$', 'conductivity, in $\\Omega^{-1}\\,\\text{m}^{-1}$'], ['$R_s = R_1 + R_2 + R_3$', 'series: same current, voltages add'], ['$\\frac{1}{R_p} = \\frac{1}{R_1} + \\frac{1}{R_2} + \\frac{1}{R_3}$', 'parallel: same voltage, currents add'], ['$R_p = \\frac{R_1R_2}{R_1 + R_2}$', 'two resistors in parallel: product over sum'], ['Stretched k times', 'new resistance $k^2R$ (volume stays the same)'], ['Colour code', 'digit, digit, multiplier, tolerance (gold 5%, silver 10%, none 20%)']],
        der: [{
          h: 'Effective resistance of resistors in series',
          fig: FIG_SERPAR,
          steps: [
            'Join $R_1$, $R_2$ and $R_3$ end to end across a source of voltage V. Charge cannot pile up anywhere, so the same current I flows through all three.',
            'By Ohm’s law the voltages across them are $V_1 = IR_1$, $V_2 = IR_2$, $V_3 = IR_3$.',
            'The source voltage is shared: $V = V_1 + V_2 + V_3 = I(R_1 + R_2 + R_3)$.',
            'If a single resistor $R_s$ draws the same current from V, then $V = IR_s$.',
            'Comparing: $R_s = R_1 + R_2 + R_3$. The effective resistance is greater than the largest of them; for n equal resistors R it is nR.'
          ],
          res: '$R_s = R_1 + R_2 + R_3$'
        }, {
          h: 'Effective resistance of resistors in parallel',
          fig: FIG_SERPAR,
          steps: [
            'Join $R_1$, $R_2$ and $R_3$ between the same two points, across a source of voltage V. Each resistor has the same voltage V across it.',
            'The total current divides among the branches (charge is conserved): $I = I_1 + I_2 + I_3$.',
            'By Ohm’s law, $I_1 = \\frac{V}{R_1}$, $I_2 = \\frac{V}{R_2}$, $I_3 = \\frac{V}{R_3}$.',
            'So $I = V\\left(\\frac{1}{R_1} + \\frac{1}{R_2} + \\frac{1}{R_3}\\right)$.',
            'For a single equivalent resistor $R_p$, $I = \\frac{V}{R_p}$. Comparing: $\\frac{1}{R_p} = \\frac{1}{R_1} + \\frac{1}{R_2} + \\frac{1}{R_3}$. $R_p$ is less than the smallest resistance; for n equal resistors R it is R/n.'
          ],
          res: '$\\frac{1}{R_p} = \\frac{1}{R_1} + \\frac{1}{R_2} + \\frac{1}{R_3}$'
        }],
        ex: [
          ['A wire of resistance 12 Ω is stretched to three times its length. Find its new resistance.', 'Volume is constant: $l\' = 3l$, so $A\' = \\frac{A}{3}$.<br>$R\' = \\frac{\\rho(3l)}{A/3} = 9\\frac{\\rho l}{A} = 9\\times12 = 108\\,\\Omega$.'],
          ['A 3 Ω and a 6 Ω resistor are joined in parallel, and this pair is joined in series with a 4 Ω resistor across a 12 V battery. Find the current from the battery and the current in the 3 Ω resistor.', '$R_p = \\frac{3\\times6}{3 + 6} = 2\\,\\Omega$; total $R = 4 + 2 = 6\\,\\Omega$.<br>$I = \\frac{12}{6} = 2\\,\\text{A}$.<br>Voltage across the pair $= 2\\times2 = 4\\,\\text{V}$, so current in 3 Ω $= \\frac{4}{3} = 1.33\\,\\text{A}$ (and 0.67 A in 6 Ω).'],
          ['Two resistors give 25 Ω in series and 6 Ω in parallel. Find them.', '$R_1 + R_2 = 25$ and $\\frac{R_1R_2}{R_1 + R_2} = 6$, so $R_1R_2 = 150$.<br>The numbers with sum 25 and product 150 are 10 and 15: <b>10 Ω and 15 Ω</b>.'],
          ['Find the values of carbon resistors with rings (a) red, red, brown, gold and (b) brown, black, yellow, silver.', '(a) 2, 2, ×10¹: $22\\times10 = 220\\,\\Omega$, ±5%.<br>(b) 1, 0, ×10⁴: $10\\times10^{4} = 100\\,\\text{k}\\Omega$, ±10%.']
        ],
        rules: [['Series total beats the biggest; parallel total is below the smallest.', 'Use this to check every answer. If your parallel answer is bigger than the smallest resistor, you added instead of adding reciprocals.'], ['Product over sum works for two resistors only.', 'For three in parallel, add the reciprocals; do not write $\\frac{R_1R_2R_3}{R_1 + R_2 + R_3}$.']],
        hooks: [['Colour order', 'Black, brown, red, orange, yellow, green, blue, violet, grey, white: 0 to 9. Make your own sentence from the first letters B B R O Y G B V G W.'], ['Stretch k, resistance k²', 'Longer and thinner at once, so the factor k counts twice.']],
        mist: ['Forgetting that a stretched wire also gets thinner, and writing 3R instead of 9R.', 'Reading the colour bands from the gold or silver end.', 'Taking the third band as a digit instead of the multiplier.', 'Giving $\\frac{1}{R_p}$ as the final answer without taking the reciprocal.'],
        board: 'A 5-mark question asks you to explain the equivalent resistance of series and parallel networks (both derivations, with diagrams). Part I asks colour codes, the effect of stretching, or the least and greatest resistance possible with given resistors. Part III gives mixed networks and asks for currents.',
        ask: ['1 mark: value from colour bands', '1 mark: resistance after stretching', '3 marks: current in a mixed network', '5 marks: derive series and parallel combinations'],
        lab: 'rescalc'
      },
      {
        id: 'temp', icon: '🌡️', name: 'Temperature dependence of resistivity', sec: '2.2.4',
        idea: '<p>Resistivity changes with temperature. Over a moderate range it changes almost linearly: $\\rho_T = \\rho_0[1 + \\alpha(T - T_0)]$, where $\\rho_0$ is the resistivity at a reference temperature $T_0$ (usually 20 °C) and α is the <b>temperature coefficient of resistivity</b>. Since $R = \\frac{\\rho l}{A}$, the same law holds for resistance: $R_T = R_0[1 + \\alpha(T - T_0)]$.</p>' +
          '<p>α is the increase in resistance per unit resistance per degree rise of temperature: $\\alpha = \\frac{1}{R_0}\\frac{\\Delta R}{\\Delta T}$, unit per °C (or per K).</p>' +
          '<ul><li><b>Metals</b>: α is positive. As temperature rises, the ions vibrate more, electrons collide more often, τ falls and ρ rises. Copper has α ≈ 3.9 × 10⁻³ per °C.</li><li><b>Semiconductors</b>: α is negative. More charge carriers are freed as temperature rises, so ρ falls. Silicon has α ≈ −75 × 10⁻³ per °C. Resistors made to have a large negative α are called <b>thermistors</b>.</li><li><b>Alloys</b> such as nichrome have a very small α (about 0.4 × 10⁻³ per °C), so their resistance hardly changes. That is why they are used in standard resistors and heating elements.</li><li><b>Superconductors</b>: some materials lose all resistance below a <b>critical (transition) temperature</b> $T_c$. Kamerlingh Onnes found this in 1911 for mercury at 4.2 K. In a superconducting loop a current keeps flowing without any potential difference.</li></ul>',
        fig: FIG_TEMP, cap: 'How resistivity varies with temperature for a metal, a semiconductor and a superconductor.',
        f: [['$\\rho_T = \\rho_0[1 + \\alpha(T - T_0)]$', 'resistivity at temperature T'], ['$R_T = R_0[1 + \\alpha(T - T_0)]$', 'resistance at temperature T'], ['$\\alpha = \\frac{1}{R_0}\\frac{\\Delta R}{\\Delta T} = \\frac{\\Delta\\rho}{\\rho_0\\Delta T}$', 'temperature coefficient, per °C'], ['α > 0', 'metals: resistance rises with temperature'], ['α < 0', 'semiconductors, carbon, thermistors: resistance falls'], ['$T_c$', 'critical temperature below which a superconductor has zero resistance']],
        der: [{
          h: 'Expression for the temperature coefficient of resistance',
          steps: [
            'Experiments show that over a moderate range, resistivity varies linearly with temperature: $\\rho_T = \\rho_0[1 + \\alpha(T - T_0)]$, where $\\rho_0$ is the value at the reference temperature $T_0$.',
            'Rearranging: $\\rho_T - \\rho_0 = \\alpha\\rho_0(T - T_0)$, so $\\alpha = \\frac{\\rho_T - \\rho_0}{\\rho_0(T - T_0)} = \\frac{\\Delta\\rho}{\\rho_0\\Delta T}$.',
            'Multiply the resistivity law by $\\frac{l}{A}$ (with $R = \\frac{\\rho l}{A}$, ignoring the small change in size): $R_T = R_0[1 + \\alpha(T - T_0)]$.',
            'Rearranging in the same way: $\\alpha = \\frac{R_T - R_0}{R_0(T - T_0)} = \\frac{1}{R_0}\\frac{\\Delta R}{\\Delta T}$.',
            'So α is the change in resistance per unit resistance per degree change of temperature. It is positive for metals and negative for semiconductors.'
          ],
          res: '$R_T = R_0[1 + \\alpha(T - T_0)]$ and $\\alpha = \\frac{1}{R_0}\\frac{\\Delta R}{\\Delta T}$'
        }],
        ex: [
          ['A copper coil has a resistance of 50 Ω at 20 °C. Find its resistance at 80 °C. (α = 3.9 × 10⁻³ per °C)', '$R_T = R_0[1 + \\alpha(T - T_0)] = 50[1 + 3.9\\times10^{-3}\\times(80 - 20)]$<br>$= 50[1 + 0.234] = 50\\times1.234 = 61.7\\,\\Omega$.'],
          ['A platinum wire has a resistance of 10 Ω at 20 °C. At what temperature will it be 12.5 Ω? (α = 3.92 × 10⁻³ per °C)', '$12.5 = 10[1 + 3.92\\times10^{-3}(T - 20)]$<br>$T - 20 = \\frac{0.25}{3.92\\times10^{-3}} = 63.8$<br>$T = 83.8$ °C.'],
          ['A resistor reads 20 Ω at 25 °C and 24 Ω at 125 °C. Find α.', '$\\alpha = \\frac{R_T - R_0}{R_0(T - T_0)} = \\frac{24 - 20}{20\\times(125 - 25)} = \\frac{4}{2000} = 2\\times10^{-3}$ per °C.']
        ],
        rules: [['Use R₀ at the reference temperature.', 'If R is given at 20 °C and you want it at 80 °C, put $R_0$ = value at 20 °C and $T - T_0 = 60$. Do not use 80 alone.'], ['A temperature difference is the same in °C and K.', 'α per °C equals α per K, but a single temperature must not be mixed: 4.2 K is −268.95 °C.']],
        hooks: [['Metals get “lazy” when hot', 'More shaking ions, more collisions, more resistance: α positive.'], ['Semiconductors wake up when hot', 'Heat frees more carriers, so resistance drops: α negative.']],
        mist: ['Writing $R_T = R_0\\alpha\\Delta T$ and forgetting the 1 in the bracket.', 'Saying the resistance of every material rises with temperature.', 'Saying a superconductor has very small resistance; below $T_c$ it is exactly zero.'],
        board: 'Part I asks the sign of α for a semiconductor, the material with negative α, or the superconductor of Onnes. Part II asks you to define α or superconductivity. Part III gives a resistance at one temperature and asks it at another, or asks α from two readings.',
        ask: ['1 mark: sign of α for germanium', '2 marks: define the temperature coefficient of resistance', '2 marks: what is a superconductor?', '3 marks: find R at a new temperature'],
        lab: 'rescalc'
      },
      {
        id: 'power', icon: '💡', name: 'Energy and power in electric circuits', sec: '2.3',
        idea: '<p>When a charge dQ moves through a potential difference V, the electric field does work and the charge loses potential energy $dU = V\\,dQ$. In a resistor this energy becomes heat; in a motor it becomes mechanical work.</p>' +
          '<p><b>Electric power</b> is the rate at which this energy is delivered: $P = \\frac{dU}{dt} = V\\frac{dQ}{dt} = VI$. With Ohm’s law it can also be written $P = I^2R = \\frac{V^2}{R}$. The SI unit is the <b>watt</b>: 1 W is the power when 1 A flows through a potential difference of 1 V.</p>' +
          '<p><b>Electric energy</b> used in a time t is $W = Pt$. The commercial unit is the <b>kilowatt hour</b>: 1 kWh = 1000 W × 3600 s = 3.6 × 10⁶ J. The electricity board charges for energy (kWh, called units), not for power.</p>' +
          '<p>Use the right form: in <b>series</b>, I is common, so $P = I^2R$ shows that the larger resistance takes more power. In <b>parallel</b>, V is common, so $P = \\frac{V^2}{R}$ shows that the smaller resistance takes more power. A bulb of lower wattage rating has the higher resistance ($R = \\frac{V^2}{P}$), so in series with a higher-rated bulb it glows <b>brighter</b>.</p>',
        f: [['$dU = V\\,dQ$', 'energy delivered when charge dQ moves through V'], ['$P = VI$', 'electric power, in watt'], ['$P = I^2R = \\frac{V^2}{R}$', 'other forms, from V = IR'], ['$W = Pt$', 'energy used in time t'], ['1 kWh = 3.6 × 10⁶ J', 'one unit of electrical energy'], ['$R = \\frac{V^2}{P}$', 'resistance of an appliance from its rating (V, P)']],
        der: [{
          h: 'Electric power P = VI and its other forms',
          steps: [
            'Let a charge dQ move through a potential difference V in a time dt. The energy given up is $dU = V\\,dQ$.',
            'Power is the rate of delivery of energy: $P = \\frac{dU}{dt} = V\\frac{dQ}{dt}$.',
            'Since $I = \\frac{dQ}{dt}$, $P = VI$.',
            'Using V = IR: $P = (IR)I = I^2R$.',
            'Using $I = \\frac{V}{R}$: $P = V\\frac{V}{R} = \\frac{V^2}{R}$. The unit of power is the watt (1 W = 1 V × 1 A = 1 J s⁻¹).'
          ],
          res: '$P = VI = I^2R = \\frac{V^2}{R}$'
        }],
        ex: [
          ['A bulb is rated 60 W, 220 V. Find its resistance and the current it draws.', '$R = \\frac{V^2}{P} = \\frac{220^2}{60} = \\frac{48400}{60} = 806.7\\,\\Omega$.<br>$I = \\frac{P}{V} = \\frac{60}{220} = 0.273\\,\\text{A}$.'],
          ['A 100 W bulb and a 40 W bulb, both rated for 220 V, are joined in series across 220 V. Which glows brighter? Find the power in each.', '$R_{100} = \\frac{220^2}{100} = 484\\,\\Omega$, $R_{40} = \\frac{220^2}{40} = 1210\\,\\Omega$.<br>$I = \\frac{220}{484 + 1210} = \\frac{220}{1694} = 0.130\\,\\text{A}$.<br>$P_{100} = I^2\\times484 = 8.16\\,\\text{W}$; $P_{40} = I^2\\times1210 = 20.4\\,\\text{W}$.<br>The <b>40 W bulb glows brighter</b> in series, because it has the larger resistance and the current is common.'],
          ['A 1.5 kW heater runs 2 hours a day for 30 days. Find the energy used and its cost at ₹5 per unit.', 'Energy $= 1.5\\times2\\times30 = 90\\,\\text{kWh}$ = 90 units.<br>Cost $= 90\\times5 = $ ₹450.']
        ],
        rules: [['Series: pick $I^2R$. Parallel: pick $\\frac{V^2}{R}$.', 'Choose the form in which the common quantity appears; then the comparison is one look.'], ['Lower rating, higher resistance.', 'For the same rated voltage, $R = \\frac{V^2}{P}$; a 40 W bulb has more resistance than a 100 W bulb. In parallel the 100 W bulb is brighter; in series the 40 W bulb is brighter.']],
        hooks: [['1 kWh = 36 lakh joule', '3.6 × 10⁶ J: 1000 J each second for 3600 seconds.'], ['VI, I²R, V²/R', 'One power, three faces: use the face that matches what you know.']],
        mist: ['Treating kWh as a unit of power; it is a unit of energy.', 'Assuming the higher-wattage bulb is always brighter, even in series.', 'Using the rated current of a bulb when it is placed in a different circuit; use its resistance instead.'],
        board: 'Part II asks you to derive P = VI or to give the forms of power. Part I asks the conversion of kWh to joule. Part III gives two bulbs in series and parallel and asks which is brighter, or asks the cost of energy.',
        ask: ['1 mark: 1 kWh in joule', '2 marks: derive P = VI', '3 marks: two rated bulbs in series', '2 marks: distinguish electric power and electric energy'],
        lab: 'cellcalc'
      },
      {
        id: 'cells', icon: '🔋', name: 'Cells, emf and internal resistance', sec: '2.4, 2.4.1 to 2.4.4',
        idea: '<p>An electric cell turns chemical energy into electrical energy. Its <b>electromotive force (emf)</b> ε is the potential difference between its terminals when no current is drawn (open circuit). It is the work done by the cell in moving unit charge round the whole circuit, so it is measured in volt.</p>' +
          '<p>The electrolyte inside the cell also opposes the flow of charge. This opposition is the <b>internal resistance</b> r. When the cell drives a current I through an external resistance R, a part Ir of its emf is used inside the cell, so the <b>terminal voltage</b> is $V = \\varepsilon - Ir$, less than ε. The current is $I = \\frac{\\varepsilon}{R + r}$, and the power given by the cell, $I\\varepsilon = I^2R + I^2r$, is shared between the external resistor and the heat wasted inside the cell. A good cell has a small r. (That is also why car headlights dim for a moment when the starter motor draws a large current.)</p>' +
          '<p><b>Measuring r with a voltmeter</b>: with the key open, a high-resistance voltmeter across the cell reads ε. With a known R in circuit it reads V. Then $r = \\left(\\frac{\\varepsilon - V}{V}\\right)R$.</p>' +
          '<p><b>Cells in series</b> (n cells of emf ε and internal resistance r): total emf nε, total internal resistance nr, so $I = \\frac{n\\varepsilon}{nr + R}$. This helps only when $r \\ll R$. <b>Cells in parallel</b>: emf stays ε, internal resistance becomes r/n, so $I = \\frac{n\\varepsilon}{r + nR}$. This helps only when $R \\ll r$. (If R = r the two give the same current.)</p>',
        fig: FIG_CELL, cap: 'Finding the internal resistance of a cell with a voltmeter and a known resistance R.',
        f: [['$V = \\varepsilon - Ir$', 'terminal voltage of a cell giving current I'], ['$I = \\frac{\\varepsilon}{R + r}$', 'current from one cell'], ['$r = \\left(\\frac{\\varepsilon - V}{V}\\right)R$', 'internal resistance from voltmeter readings'], ['$P = I\\varepsilon = I^2R + I^2r$', 'power of the cell, shared between R and r'], ['$I = \\frac{n\\varepsilon}{nr + R}$', 'n identical cells in series'], ['$I = \\frac{n\\varepsilon}{r + nR}$', 'n identical cells in parallel ($r_{eq} = \\frac{r}{n}$)']],
        der: [{
          h: 'Internal resistance of a cell using a voltmeter',
          fig: FIG_CELL,
          steps: [
            'Connect a high-resistance voltmeter across the cell, and a known resistance R with a key K across the cell (figure).',
            'With K open, no current is drawn from the cell (the voltmeter draws almost none), so the voltmeter reads the emf ε.',
            'With K closed, a current I flows through R. The voltmeter now reads the terminal voltage $V = IR$ ... (1).',
            'Part of the emf is used inside the cell: $V = \\varepsilon - Ir$, so $Ir = \\varepsilon - V$ ... (2).',
            'Divide (2) by (1): $\\frac{Ir}{IR} = \\frac{\\varepsilon - V}{V}$.',
            'So $r = \\left(\\frac{\\varepsilon - V}{V}\\right)R$. Knowing ε, V and R, r is found. The power of the cell, $I\\varepsilon = I^2R + I^2r$, shows that $I^2r$ is lost as heat inside the cell.'
          ],
          res: '$r = \\left(\\frac{\\varepsilon - V}{V}\\right)R$'
        }, {
          h: 'Current from n identical cells joined in series',
          steps: [
            'Join n cells, each of emf ε and internal resistance r, in series (positive of one to negative of the next) across an external resistance R.',
            'The emfs add: total emf = nε. The internal resistances are in series: total internal resistance = nr.',
            'Total resistance of the circuit = nr + R, so $I = \\frac{n\\varepsilon}{nr + R}$.',
            'Case (a), $r \\ll R$: $I \\approx \\frac{n\\varepsilon}{R} = nI_1$, where $I_1 = \\frac{\\varepsilon}{R}$ is the current from one cell. The current is n times larger.',
            'Case (b), $r \\gg R$: $I \\approx \\frac{n\\varepsilon}{nr} = \\frac{\\varepsilon}{r}$, the same as from one cell. So series is useful only when the internal resistance is small compared with R.'
          ],
          res: '$I = \\frac{n\\varepsilon}{nr + R}$: series helps when $r \\ll R$'
        }, {
          h: 'Current from n identical cells joined in parallel',
          steps: [
            'Join n cells, each of emf ε and internal resistance r, in parallel (all positive terminals together, all negative terminals together) across an external resistance R.',
            'The emf across the combination is still ε.',
            'The internal resistances are in parallel: $\\frac{1}{r_{eq}} = \\frac{1}{r} + \\frac{1}{r} + \\cdots = \\frac{n}{r}$, so $r_{eq} = \\frac{r}{n}$.',
            'Total resistance $= R + \\frac{r}{n}$, so $I = \\frac{\\varepsilon}{R + \\frac{r}{n}} = \\frac{n\\varepsilon}{r + nR}$.',
            'Case (a), $r \\gg R$: $I \\approx \\frac{n\\varepsilon}{r} = nI_1$, with $I_1 = \\frac{\\varepsilon}{r}$: n times the current of one cell.',
            'Case (b), $r \\ll R$: $I \\approx \\frac{\\varepsilon}{R}$, no gain. So parallel is useful only when R is small compared with r.'
          ],
          res: '$I = \\frac{n\\varepsilon}{r + nR}$: parallel helps when $R \\ll r$'
        }],
        ex: [
          ['A cell of emf 1.5 V is joined to a 4 Ω resistor, and the voltmeter across the cell then reads 1.2 V. Find the internal resistance and the current.', '$r = \\left(\\frac{\\varepsilon - V}{V}\\right)R = \\frac{1.5 - 1.2}{1.2}\\times4 = 1\\,\\Omega$.<br>$I = \\frac{V}{R} = \\frac{1.2}{4} = 0.3\\,\\text{A}$. (Check: $\\frac{\\varepsilon}{R + r} = \\frac{1.5}{5} = 0.3\\,\\text{A}$.)'],
          ['Six cells, each of emf 1.5 V and internal resistance 0.5 Ω, drive a 12 Ω resistor. Find the current (a) in series and (b) in parallel. Which is better here?', '(a) $I = \\frac{n\\varepsilon}{nr + R} = \\frac{6\\times1.5}{3 + 12} = \\frac{9}{15} = 0.6\\,\\text{A}$.<br>(b) $I = \\frac{n\\varepsilon}{r + nR} = \\frac{9}{0.5 + 72} = 0.124\\,\\text{A}$.<br>R (12 Ω) is much larger than r (0.5 Ω), so the <b>series</b> combination gives far more current.'],
          ['In (a) above, find the terminal voltage of the battery and the power wasted inside the cells.', 'Terminal voltage $= IR = 0.6\\times12 = 7.2\\,\\text{V}$ (emf 9 V, so 1.8 V is lost inside).<br>Power wasted $= I^2(nr) = 0.6^2\\times3 = 1.08\\,\\text{W}$; power in R $= 0.6^2\\times12 = 4.32\\,\\text{W}$.']
        ],
        rules: [['Series when R is large, parallel when R is small.', 'The exact dividing line for identical cells is R = r: then both give the same current.'], ['A voltmeter across a cell reads ε only when no current flows.', 'Once the cell gives current, the reading is the terminal voltage $V = \\varepsilon - Ir$. (When a cell is being charged, the terminal voltage is more than ε.)']],
        hooks: [['The cell keeps a little for itself', 'Of every ε volt it makes, the cell keeps Ir inside and hands V = ε − Ir to the circuit.'], ['Series adds push, parallel shares the load', 'Series adds the emfs (and the r’s); parallel keeps ε but divides r by n.']],
        mist: ['Writing the parallel combination’s emf as nε.', 'Forgetting that internal resistances also add in series (nr).', 'Calling emf a force; it is energy per unit charge, in volt.'],
        board: 'A 5-mark question asks the determination of internal resistance using a voltmeter. Part II asks you to define internal resistance or emf. Part III asks the current from cells in series or parallel, or the internal resistance from two readings.',
        ask: ['2 marks: what is the internal resistance of a cell?', '3 marks: find r from currents with two resistors', '5 marks: determine r of a cell with a voltmeter', '3 marks: cells in series and parallel: when is each useful?'],
        lab: 'cellgraph'
      },
      {
        id: 'kirch', icon: '🔀', name: 'Kirchhoff’s rules and Wheatstone’s bridge', sec: '2.5, 2.5.1 to 2.5.3',
        idea: '<p>Series and parallel rules cannot solve every network. <b>Kirchhoff’s rules</b> can.</p>' +
          '<ul><li><b>First rule (current rule, junction rule)</b>: the algebraic sum of the currents at any junction is zero, $\\sum I = 0$. Currents entering are taken positive and currents leaving negative. It follows from the <b>conservation of charge</b>: charge cannot pile up at a junction.</li><li><b>Second rule (voltage rule, loop rule)</b>: in any closed loop, the algebraic sum of the products of current and resistance equals the algebraic sum of the emfs, $\\sum IR = \\sum\\varepsilon$. It follows from the <b>conservation of energy</b>. Sign convention: an IR term is positive when you go round the loop along the current, negative against it; an emf is positive when you go through the cell from its negative to its positive terminal. The rule holds once the currents are steady.</li></ul>' +
          '<p>If a current comes out negative, it simply flows the other way from the direction you assumed.</p>' +
          '<p><b>Wheatstone’s bridge</b> has four resistances P, Q, R and S joined as a loop ABCD, with a galvanometer G between B and D and a cell between A and C. When the bridge is <b>balanced</b>, no current flows through G, B and D are at the same potential, and $\\frac{P}{Q} = \\frac{R}{S}$. So if three are known, the fourth is found. The balance does not depend on the emf of the cell or the resistance of the galvanometer.</p>',
        fig: FIG_WB, cap: 'Wheatstone’s bridge: P on AB, Q on BC, R on AD, S on DC, galvanometer between B and D.',
        f: [['$\\sum I = 0$', 'Kirchhoff’s first (junction) rule: conservation of charge'], ['$\\sum IR = \\sum\\varepsilon$', 'Kirchhoff’s second (loop) rule: conservation of energy'], ['Signs (loop)', 'IR positive along the current; emf positive from − to + inside the cell'], ['$\\frac{P}{Q} = \\frac{R}{S}$', 'balance condition of Wheatstone’s bridge ($I_G = 0$)'], ['$S = \\frac{QR}{P}$', 'unknown resistance from a balanced bridge']],
        der: [{
          h: 'Condition for balance of Wheatstone’s bridge',
          fig: FIG_WB,
          steps: [
            'P, Q, R and S form the loop ABCD (P on AB, Q on BC, R on AD, S on DC). A galvanometer of resistance G is between B and D, and a cell between A and C. Let the currents be $I_1$ in P, $I_3$ in Q, $I_2$ in R, $I_4$ in S and $I_G$ in G (from B to D).',
            'Kirchhoff’s first rule at B: $I_1 - I_G - I_3 = 0$. At D: $I_2 + I_G - I_4 = 0$.',
            'Second rule for loop ABDA: $I_1P + I_GG - I_2R = 0$.',
            'Second rule for loop ABCDA: $I_1P + I_3Q - I_4S - I_2R = 0$.',
            'At balance, $I_G = 0$. Then the junction equations give $I_1 = I_3$ and $I_2 = I_4$, and loop ABDA gives $I_1P = I_2R$ ... (1).',
            'Put $I_1P = I_2R$, $I_3 = I_1$ and $I_4 = I_2$ into loop ABCDA: $I_1Q = I_2S$ ... (2).',
            'Divide (1) by (2): $\\frac{P}{Q} = \\frac{R}{S}$. This is the balance condition; B and D are then at the same potential.'
          ],
          res: '$\\frac{P}{Q} = \\frac{R}{S}$ when $I_G = 0$'
        }],
        ex: [
          ['At a junction, currents of 3 A and 2 A flow in, and a current of 1.5 A flows out along one wire. Find the current in the fourth wire.', '$\\sum I = 0$: $3 + 2 - 1.5 - I = 0$, so $I = 3.5\\,\\text{A}$, flowing <b>out</b> of the junction.'],
          ['Two cells sit in the outer branches of a network: on the left, a 6 V cell in series with 2 Ω; on the right, a 2 V cell in series with 4 Ω; a 4 Ω resistor forms the middle branch. Both positive terminals face the top junction. Find all three currents.', 'Let $I_1$ (left) and $I_2$ (right) flow up into the top junction, and $I_3$ flow down the middle 4 Ω.<br>Junction: $I_3 = I_1 + I_2$.<br>Left loop: $2I_1 + 4I_3 = 6$. Right loop: $4I_2 + 4I_3 = 2$.<br>So $I_1 = 3 - 2I_3$ and $I_2 = 0.5 - I_3$. Then $I_3 = 3.5 - 3I_3$, giving $I_3 = 0.875\\,\\text{A}$.<br>$I_1 = 1.25\\,\\text{A}$, $I_2 = -0.375\\,\\text{A}$. The minus sign means 0.375 A actually flows <b>down</b> through the 2 V cell (it is being charged).'],
          ['A Wheatstone bridge is balanced with P = 10 Ω, Q = 30 Ω and R = 15 Ω. Find S.', '$\\frac{P}{Q} = \\frac{R}{S}$, so $S = \\frac{QR}{P} = \\frac{30\\times15}{10} = 45\\,\\Omega$.']
        ],
        rules: [['Choose directions, write equations, trust the signs.', 'A negative answer is not an error; it means the current flows opposite to your arrow.'], ['Balance does not need the cell’s emf.', 'P/Q = R/S holds whatever the emf, the internal resistance or the galvanometer resistance; those matter only when the bridge is not balanced.']],
        hooks: [['Junction = charge, loop = energy', 'First rule conserves charge; second rule conserves energy.'], ['Bridge ratios go side by side', 'P over Q (top pair) equals R over S (bottom pair).']],
        mist: ['Taking an emf as positive whenever you meet it; its sign depends on the direction you cross the cell.', 'Writing the balance as P/R = S/Q by mixing up which arms are adjacent; check with PS = QR.', 'Applying the loop rule while currents are still changing.'],
        board: 'Part II and Part III ask you to state Kirchhoff’s rules or solve a two-loop network. A 5-mark question asks you to state and explain Kirchhoff’s rules, or to obtain the balance condition of Wheatstone’s bridge with the diagram.',
        ask: ['1 mark: Kirchhoff’s first rule is based on ...', '2 marks: state Kirchhoff’s voltage rule', '3 marks: find branch currents in a two-loop circuit', '5 marks: obtain the balance condition of Wheatstone’s bridge'],
        lab: 'bridgecalc'
      },
      {
        id: 'bridge', icon: '📏', name: 'Metre bridge and potentiometer', sec: '2.5.4 to 2.5.7',
        idea: '<p>The <b>metre bridge</b> is a practical Wheatstone bridge. A uniform manganin wire AB, 1 m long, lies along a metre scale between thick copper strips. The unknown resistance P goes in gap G₁ and a known resistance Q (resistance box) in gap G₂. A galvanometer joins the middle strip to a jockey J that slides on the wire. At the balance point J, with $AJ = l_1$ and $JB = l_2 = 100\\,\\text{cm} - l_1$, the two parts of the wire act as R and S, so $\\frac{P}{Q} = \\frac{l_1}{l_2}$. The experiment is repeated with P and Q interchanged and the mean is taken, to cancel the end resistances at the contacts. From P, the length l and the radius a of the wire used as P, its <b>specific resistance</b> is $\\rho = \\frac{P\\pi a^2}{l}$.</p>' +
          '<p>The <b>potentiometer</b> is a long uniform wire CD carrying a steady current I from a battery Bt (the primary circuit, with a key and rheostat Rh). If r is the resistance per unit length, the potential drop along a length l is Irl. A cell of emf ε in the secondary circuit (positive terminal to C, the other through a galvanometer and high resistance HR to the jockey) is balanced at length l when $\\varepsilon = Irl$, so $\\varepsilon \\propto l$. At balance <b>no current is drawn from the cell</b>, so the potentiometer measures its true emf, which a voltmeter cannot do.</p>' +
          '<ul><li><b>Comparing two emfs</b>: balancing lengths $l_1$ and $l_2$ give $\\frac{\\varepsilon_1}{\\varepsilon_2} = \\frac{l_1}{l_2}$.</li><li><b>Internal resistance</b>: balance the cell alone ($l_1$, key K₂ open), then with a resistance R across it ($l_2$, K₂ closed): $r = R\\left(\\frac{l_1 - l_2}{l_2}\\right)$.</li></ul>',
        fig: FIG_MB, cap: 'Metre bridge: unknown P in gap G₁, known Q in gap G₂, galvanometer to the jockey J.',
        f: [['$P = Q\\frac{l_1}{l_2}$', 'metre bridge balance, $l_2 = 100 - l_1$ (in cm)'], ['$\\rho = \\frac{P\\pi a^2}{l}$', 'specific resistance of the wire used as P'], ['$\\varepsilon = Irl$, $\\varepsilon \\propto l$', 'principle of the potentiometer'], ['$\\frac{\\varepsilon_1}{\\varepsilon_2} = \\frac{l_1}{l_2}$', 'comparison of emfs'], ['$r = R\\left(\\frac{l_1 - l_2}{l_2}\\right)$', 'internal resistance by potentiometer'], ['Potential gradient', 'Ir: fall of potential per unit length of the wire, in V m⁻¹']],
        der: [{
          h: 'Metre bridge: unknown resistance and specific resistance',
          fig: FIG_MB,
          steps: [
            'Place the unknown resistance P in gap G₁ and a known resistance Q in gap G₂. Join a cell and key across the ends A and B of the 1 m wire, and a galvanometer from the middle strip to the jockey (figure).',
            'Slide the jockey until the galvanometer shows no deflection, at J. Let $AJ = l_1$ and $JB = l_2$.',
            'If r is the resistance per unit length of the wire, the resistance of AJ is $R = rl_1$ and of JB is $S = rl_2$. The circuit is a Wheatstone bridge with arms P, Q, R and S.',
            'At balance $\\frac{P}{Q} = \\frac{R}{S} = \\frac{rl_1}{rl_2} = \\frac{l_1}{l_2}$, so $P = Q\\frac{l_1}{l_2}$.',
            'To remove the error due to end resistances, interchange P and Q, find the new balance and take the mean of the two values of P.',
            'If the wire used as P has length l and radius a, its area is $\\pi a^2$, and from $P = \\frac{\\rho l}{\\pi a^2}$ the specific resistance is $\\rho = \\frac{P\\pi a^2}{l}$.'
          ],
          res: '$P = Q\\frac{l_1}{l_2}$ and $\\rho = \\frac{P\\pi a^2}{l}$'
        }, {
          h: 'Potentiometer: principle and comparison of emfs of two cells',
          fig: FIG_POT,
          steps: [
            'A battery Bt, key and rheostat Rh send a steady current I through the uniform potentiometer wire CD. Let r be the resistance per unit length of the wire.',
            'The positive terminals of Bt and of the cell under test go to C. The other terminal of the cell goes through a galvanometer and high resistance HR to the jockey J.',
            'When J is at the balancing length l (CJ = l), the potential drop along CJ equals the emf and G shows no deflection: $\\varepsilon = Irl$, so $\\varepsilon \\propto l$. This is the principle of the potentiometer.',
            'Using a DPDT switch, bring cell 1 into the circuit and find its balancing length $l_1$: $\\varepsilon_1 = Irl_1$.',
            'Switch to cell 2 and find $l_2$: $\\varepsilon_2 = Irl_2$.',
            'Divide: $\\frac{\\varepsilon_1}{\\varepsilon_2} = \\frac{l_1}{l_2}$. The current I must stay the same for both readings. Repeat with different rheostat settings and take the mean.'
          ],
          res: '$\\frac{\\varepsilon_1}{\\varepsilon_2} = \\frac{l_1}{l_2}$'
        }, {
          h: 'Internal resistance of a cell using a potentiometer',
          steps: [
            'Set up the potentiometer with the cell of emf ε in the secondary circuit, and a resistance box R with a key K₂ across the cell.',
            'With K₂ open, the cell gives no current. Its emf is balanced at length $l_1$: $\\varepsilon \\propto l_1$ ... (1).',
            'With K₂ closed, a current $I = \\frac{\\varepsilon}{R + r}$ flows through R, and the voltage across the cell is $V = IR = \\frac{\\varepsilon R}{R + r}$. It is balanced at a shorter length $l_2$: $\\frac{\\varepsilon R}{R + r} \\propto l_2$ ... (2).',
            'Divide (1) by (2): $\\frac{R + r}{R} = \\frac{l_1}{l_2}$, so $1 + \\frac{r}{R} = \\frac{l_1}{l_2}$.',
            'Hence $r = R\\left(\\frac{l_1 - l_2}{l_2}\\right)$. Repeat for different values of R.'
          ],
          res: '$r = R\\left(\\frac{l_1 - l_2}{l_2}\\right)$'
        }],
        ex: [
          ['In a metre bridge, Q = 12 Ω and the balance point is 40 cm from end A. Find P.', '$l_1 = 40\\,\\text{cm}$, $l_2 = 100 - 40 = 60\\,\\text{cm}$.<br>$P = Q\\frac{l_1}{l_2} = 12\\times\\frac{40}{60} = 8\\,\\Omega$.'],
          ['The 8 Ω coil above is a wire 1.5 m long and 0.2 mm in radius. Find its specific resistance.', '$\\rho = \\frac{P\\pi a^2}{l} = \\frac{8\\times3.14\\times(0.2\\times10^{-3})^2}{1.5} = 6.70\\times10^{-7}\\,\\Omega\\,\\text{m}$.'],
          ['A standard cell of emf 1.018 V balances at 50.9 cm on a potentiometer. Another cell balances at 75 cm. Find its emf.', '$\\varepsilon_2 = \\varepsilon_1\\frac{l_2}{l_1} = 1.018\\times\\frac{75}{50.9} = 1.5\\,\\text{V}$.'],
          ['A cell balances at 80 cm on a potentiometer. When an 8 Ω resistor is joined across it, the balance moves to 64 cm. Find its internal resistance.', '$r = R\\left(\\frac{l_1 - l_2}{l_2}\\right) = 8\\times\\frac{80 - 64}{64} = 8\\times0.25 = 2\\,\\Omega$.'],
          ['A 4 m potentiometer wire of resistance 8 Ω is in series with a 12 Ω resistor and a 2 V cell of negligible internal resistance. Find the potential gradient.', '$I = \\frac{2}{8 + 12} = 0.1\\,\\text{A}$; drop across the wire $= 0.1\\times8 = 0.8\\,\\text{V}$.<br>Potential gradient $= \\frac{0.8}{4} = 0.2\\,\\text{V m}^{-1}$.']
        ],
        rules: [['Measure $l_1$ from the end where P is joined.', 'In the metre bridge, $\\frac{P}{Q} = \\frac{l_1}{l_2}$ only if $l_1$ is the length on P’s side (from A).'], ['A balance point must exist on the wire.', 'In a potentiometer, the fall of potential along the whole wire (the driver cell’s voltage across it) must be more than the emf being measured, and the positive terminals must go to the same end C. Otherwise there is no balance point.']],
        hooks: [['Potentiometer: a voltmeter that takes nothing', 'At balance the cell gives zero current, so you read its true emf.'], ['Longer wire, more sensitive', 'A smaller potential gradient means a longer balancing length for the same emf, so the reading is more precise.']],
        mist: ['Measuring $l_2$ from A instead of from B.', 'Using $\\frac{\\varepsilon_1}{\\varepsilon_2} = \\frac{l_2}{l_1}$ (upside down).', 'In the internal-resistance method, writing $r = R\\frac{l_1 - l_2}{l_1}$; the denominator is $l_2$.', 'Forgetting to interchange P and Q in the metre bridge.'],
        board: 'Two of the textbook’s long questions are here: the metre bridge and the comparison of emfs with a potentiometer, each with a labelled circuit diagram. Part II asks the principle of the potentiometer. Part III gives balancing lengths and asks an emf, an unknown resistance or an internal resistance.',
        ask: ['2 marks: principle of the potentiometer', '3 marks: internal resistance from balancing lengths', '5 marks: unknown resistance by metre bridge', '5 marks: compare the emfs of two cells using a potentiometer'],
        lab: 'bridgecalc'
      },
      {
        id: 'joule', icon: '🔥', name: 'Heating effect of current and its uses', sec: '2.6, 2.6.1 and 2.6.2',
        idea: '<p>When current flows through a resistor, the free electrons keep colliding with the ions and pass on the energy they gain from the field. The ions vibrate more and the resistor gets hot. This is the <b>heating effect</b> (Joule heating).</p>' +
          '<p><b>Joule’s law</b>: the heat produced in a resistor is directly proportional to the square of the current, to the resistance and to the time for which the current flows: $H = I^2Rt$. It follows from the work done by the source, $W = VIt$, all of which becomes heat when there is no other effect.</p>' +
          '<p><b>Applications</b>:</p><ul><li><b>Electric heater, iron, toaster</b>: the element is <b>nichrome</b> (an alloy of nickel and chromium), which has a high resistivity and does not oxidise easily when red hot.</li><li><b>Fuse</b>: a short wire of low melting point joined in <b>series</b> with the circuit. A current larger than its rating melts it and breaks the circuit. Fuses for currents below 15 A are of lead and tin alloy; above 15 A, copper wire is used.</li><li><b>Circuit breaker (tripper)</b>: switches off by itself when the current is too large, and can be reset after the fault is cleared, so nothing needs replacing.</li><li><b>Electric furnace</b>: a molybdenum-nichrome wire wound on a silica tube reaches about 1500 °C; a carbon arc furnace reaches about 3000 °C.</li><li><b>Electric bulb</b>: a <b>tungsten</b> filament (melting point 3380 °C) glows white hot. Only about 5% of the energy becomes light; the rest is heat.</li></ul>',
        f: [['$W = VIt$', 'work done by the source in time t'], ['$H = VIt = I^2Rt = \\frac{V^2}{R}t$', 'Joule’s law of heating, H in joule'], ['$H \\propto I^2$', 'doubling the current makes four times the heat'], ['Nichrome', 'heating element: high resistivity, resists oxidation'], ['Fuse', 'low melting point, in series; lead-tin below 15 A, copper above'], ['Tungsten', 'bulb filament, melting point 3380 °C; about 5% of energy becomes light']],
        der: [{
          h: 'Joule’s law of heating, H = I²Rt',
          steps: [
            'A source of potential difference V sends a steady current I through a resistor R for a time t. The charge that flows is Q = It.',
            'Work done by the source in moving this charge through V: $W = VQ = VIt$.',
            'If the resistor does no mechanical or chemical work, all of this energy appears as heat: $H = VIt$.',
            'Using Ohm’s law V = IR: $H = (IR)It = I^2Rt$ (or $H = \\frac{V^2}{R}t$).',
            'So the heat produced is proportional to $I^2$, to R and to t. This is Joule’s law; H is in joule.'
          ],
          res: '$H = I^2Rt$'
        }],
        ex: [
          ['A current of 2 A flows through a 50 Ω coil for 3 minutes. Find the heat produced.', 't = 3 × 60 = 180 s.<br>$H = I^2Rt = 2^2\\times50\\times180 = 36000\\,\\text{J} = 36\\,\\text{kJ}$.'],
          ['A 1000 W electric kettle holds 1.5 kg of water at 25 °C. How long does it take to bring the water to 100 °C, if no heat is lost? (Specific heat of water 4200 J kg⁻¹ K⁻¹)', 'Heat needed $= ms\\Delta T = 1.5\\times4200\\times75 = 472500\\,\\text{J}$.<br>$t = \\frac{H}{P} = \\frac{472500}{1000} = 472.5\\,\\text{s}$, about 7.9 minutes.'],
          ['A 2 kW heater works on 220 V mains. Would a 5 A fuse be suitable?', '$I = \\frac{P}{V} = \\frac{2000}{220} = 9.09\\,\\text{A}$.<br>This is more than 5 A, so a 5 A fuse would melt at once. A fuse rated a little above 9.1 A (such as 10 A) is needed.']
        ],
        rules: [['Heat goes as the square of current.', 'Double I and the heat is four times; this is why short circuits are so dangerous. But at fixed V, $H = \\frac{V^2}{R}t$: a smaller R gives more heat.'], ['A fuse is always in series, in the live wire.', 'A fuse in parallel would carry almost no current and would never protect anything.']],
        hooks: [['Nichrome heats, tungsten glows, lead-tin melts', 'Heater element, bulb filament and fuse wire, each chosen for one property.'], ['Joule = I²Rt, “I square R t”', 'Say it as a chant; the square is on the current only.']],
        mist: ['Using minutes instead of seconds in H = I²Rt.', 'Saying the fuse wire must have a high melting point.', 'Saying a heater element should have low resistivity.'],
        board: 'Part II asks you to state Joule’s law. Part III asks the applications of Joule heating, or a heating problem with water. Part I asks the material of a heater element, a fuse or a filament.',
        ask: ['1 mark: material of the heating element', '2 marks: state Joule’s law of heating', '3 marks: applications of Joule’s heating effect', '3 marks: time to heat water with a given heater'],
        lab: 'cellcalc'
      },
      {
        id: 'thermo', icon: '🌡️', name: 'Thermoelectric effects', sec: '2.7, 2.7.1 to 2.7.3',
        idea: '<p>Heat and electricity can be turned into each other directly at the junctions of different metals. These are the <b>thermoelectric effects</b>.</p>' +
          '<ul><li><b>Seebeck effect</b>: in a closed circuit made of two different metals, if the two junctions are kept at different temperatures, an emf appears and a current flows. The emf is the <b>thermo-emf</b>, the current is the <b>thermoelectric current</b>, and the pair of metals is a <b>thermocouple</b>. The emf depends on the two metals and on the temperature difference between the junctions. If the hot and cold junctions are interchanged, the direction of the current reverses.</li><li><b>Peltier effect</b> (1834): when a current is passed through a thermocouple, heat is given out at one junction and taken in at the other. It is reversible: reverse the current, and the hot and cold junctions change places. Example: a copper-iron thermocouple.</li><li><b>Thomson effect</b>: if two points of the <b>same</b> conductor are at different temperatures, the density of electrons differs, and a potential difference appears between them. When current flows, heat is taken in along one part and given out along the other. In the <b>positive Thomson effect</b> (copper, also silver, zinc, cadmium) heat flows along the direction of the current; in the <b>negative Thomson effect</b> (iron, also platinum, nickel, cobalt, mercury) heat flows against it. This effect is also reversible.</li></ul>' +
          '<p><b>Uses of the Seebeck effect</b>: thermoelectric generators that turn waste heat of power plants into electricity, automotive thermoelectric generators that improve fuel efficiency, and thermocouples and thermopiles that measure temperature differences.</p>',
        fig: FIG_THERMO, cap: 'A copper-iron thermocouple: junctions at different temperatures produce a thermo-emf.',
        f: [['Seebeck effect', 'two metals, junctions at different temperatures, so an emf and a current'], ['Peltier effect', 'current through a thermocouple: heat out at one junction, in at the other'], ['Thomson effect', 'temperature difference along one conductor gives a potential difference; heat taken in or given out along it'], ['Positive Thomson effect', 'Cu, Ag, Zn, Cd: heat flows along the current'], ['Negative Thomson effect', 'Fe, Pt, Ni, Co, Hg: heat flows against the current'], ['Reversible', 'all three thermoelectric effects reverse with the current or the temperatures; Joule heating does not']],
        ex: [
          ['In a copper-iron thermocouple, the hot and cold junctions are interchanged. What happens?', 'The thermo-emf, and so the thermoelectric current, reverses its direction. The size depends on the temperature difference, which is the same, so the magnitude stays the same.'],
          ['How is Peltier heating different from Joule heating?', 'Peltier heat is given out or taken in only at a junction of two different metals, and it reverses when the current reverses (reversible). Joule heat is produced all along a resistor, whatever the direction of current, and is always given out (irreversible), proportional to I².'],
          ['Name the effect: (a) a temperature difference along a single iron rod gives a potential difference; (b) a current through a Cu-Fe pair cools one junction.', '(a) Thomson effect (iron shows the negative Thomson effect). (b) Peltier effect.']
        ],
        rules: [['Seebeck: heat in, emf out. Peltier: current in, heat moves.', 'Thomson is the one effect inside a single conductor; the other two need a junction of two metals.'], ['Thermoelectric effects are reversible.', 'Joule heating is the odd one out: it is irreversible and happens for either direction of current.']],
        hooks: [['S P T: See, Push, Through', 'Seebeck: see an emf from heat. Peltier: push a current, heat moves at junctions. Thomson: heat through one conductor.'], ['Copper positive, iron negative', 'Remember one example of each Thomson sign: Cu (+), Fe (−).']],
        mist: ['Saying the Seebeck effect needs only one metal.', 'Confusing Peltier heat at the junctions with Joule heat in the wire.', 'Listing iron under the positive Thomson effect.'],
        board: 'Part II asks you to explain the Seebeck, Peltier or Thomson effect, or the applications of the Seebeck effect. Part I asks which metal shows a positive or negative Thomson effect, or what a thermocouple produces.',
        ask: ['1 mark: example of negative Thomson effect', '2 marks: what is the Seebeck effect?', '2 marks: applications of the Seebeck effect', '3 marks: distinguish Peltier and Thomson effects'],
        lab: 'sortlab'
      }
    ],
    sheet: [
      { h: 'Formulas', head: ['Quantity', 'Formula', 'Unit'], rows: [
        ['Current', '$I = \\frac{dQ}{dt}$', 'ampere (A)'],
        ['Drift velocity', '$\\vec{v}_d = -\\frac{e\\tau}{m}\\vec{E}$', 'm s⁻¹'],
        ['Mobility', '$\\mu = \\frac{|v_d|}{E} = \\frac{e\\tau}{m}$', 'm² V⁻¹ s⁻¹'],
        ['Microscopic current', '$I = neAv_d$', 'A'],
        ['Current density', '$J = \\frac{I}{A} = nev_d$, $\\vec{J} = \\sigma\\vec{E}$', 'A m⁻²'],
        ['Conductivity, resistivity', '$\\sigma = \\frac{ne^2\\tau}{m}$, $\\rho = \\frac{1}{\\sigma}$', 'Ω⁻¹ m⁻¹, Ω m'],
        ['Ohm’s law', '$V = IR$, $R = \\frac{\\rho l}{A}$', 'ohm (Ω)'],
        ['Series, parallel', '$R_s = R_1 + R_2 + R_3$, $\\frac{1}{R_p} = \\frac{1}{R_1} + \\frac{1}{R_2} + \\frac{1}{R_3}$', 'Ω'],
        ['Temperature', '$R_T = R_0[1 + \\alpha(T - T_0)]$', 'α in per °C'],
        ['Power', '$P = VI = I^2R = \\frac{V^2}{R}$', 'watt (W)'],
        ['Cell', '$V = \\varepsilon - Ir$, $r = \\left(\\frac{\\varepsilon - V}{V}\\right)R$', 'V, Ω'],
        ['n cells', 'series $I = \\frac{n\\varepsilon}{nr + R}$; parallel $I = \\frac{n\\varepsilon}{r + nR}$', 'A'],
        ['Wheatstone, metre bridge', '$\\frac{P}{Q} = \\frac{R}{S}$; $P = Q\\frac{l_1}{l_2}$; $\\rho = \\frac{P\\pi a^2}{l}$', 'Ω, Ω m'],
        ['Potentiometer', '$\\frac{\\varepsilon_1}{\\varepsilon_2} = \\frac{l_1}{l_2}$; $r = R\\frac{l_1 - l_2}{l_2}$', 'V, Ω'],
        ['Joule’s law', '$H = I^2Rt$', 'joule (J)']] },
      { h: 'Units and dimensions', head: ['Quantity', 'SI unit', 'Dimensions'], rows: [
        ['Current I', 'ampere (A)', '[A]'],
        ['Current density J', 'A m⁻²', '[L⁻² A]'],
        ['Drift velocity', 'm s⁻¹', '[L T⁻¹]'],
        ['Mobility μ', 'm² V⁻¹ s⁻¹', '[M⁻¹ T² A]'],
        ['Resistance R', 'ohm (Ω)', '[M L² T⁻³ A⁻²]'],
        ['Resistivity ρ', 'ohm metre (Ω m)', '[M L³ T⁻³ A⁻²]'],
        ['Conductivity σ', 'Ω⁻¹ m⁻¹ (S m⁻¹)', '[M⁻¹ L⁻³ T³ A²]'],
        ['emf, potential difference', 'volt (V)', '[M L² T⁻³ A⁻¹]'],
        ['Power P', 'watt (W)', '[M L² T⁻³]'],
        ['Temperature coefficient α', 'per °C (K⁻¹)', '[K⁻¹]']] },
      { h: 'Constants and typical values', rows: [
        ['Charge of an electron', 'e = 1.6 × 10⁻¹⁹ C'], ['Mass of an electron', 'm = 9.11 × 10⁻³¹ kg'], ['Drift velocity in a wire', 'about 10⁻⁴ m s⁻¹'],
        ['Resistivity at 20 °C', 'silver 1.6 × 10⁻⁸, copper 1.7 × 10⁻⁸, aluminium 2.7 × 10⁻⁸, tungsten 5.6 × 10⁻⁸, iron 10 × 10⁻⁸ Ω m; germanium 0.46, silicon 640 Ω m; glass 10¹⁰ to 10¹⁴ Ω m'],
        ['α (per °C)', 'copper 3.9 × 10⁻³, tungsten 4.5 × 10⁻³, nichrome 0.4 × 10⁻³, carbon −0.5 × 10⁻³, silicon −75 × 10⁻³'],
        ['1 kWh', '3.6 × 10⁶ J'], ['Specific heat of water', '4200 J kg⁻¹ K⁻¹'], ['Mercury superconductor', 'critical temperature 4.2 K (Onnes, 1911)']] },
      { h: 'Colour code of carbon resistors', head: ['Colour', 'Digit', 'Multiplier', 'Tolerance'], rows: [
        ['Black', '0', '1', '-'], ['Brown', '1', '10¹', '-'], ['Red', '2', '10²', '-'], ['Orange', '3', '10³', '-'], ['Yellow', '4', '10⁴', '-'],
        ['Green', '5', '10⁵', '-'], ['Blue', '6', '10⁶', '-'], ['Violet', '7', '10⁷', '-'], ['Grey', '8', '10⁸', '-'], ['White', '9', '10⁹', '-'],
        ['Gold', '-', '10⁻¹', '±5%'], ['Silver', '-', '10⁻²', '±10%'], ['No colour', '-', '-', '±20%']],
        note: 'Hold the resistor with the rings to the left: first two rings are digits, the third is the multiplier, the fourth is the tolerance.' },
      { h: 'Definitions and laws', rows: [
        ['Ampere', 'the current when 1 C of charge crosses a cross-section of a conductor in 1 s'],
        ['Drift velocity', 'the average velocity acquired by free electrons in a conductor under an electric field'],
        ['Mobility', 'the magnitude of the drift velocity per unit electric field'],
        ['Current density', 'current per unit area of cross-section, $J = \\frac{I}{A}$; a vector along E'],
        ['Ohm’s law', 'at constant temperature, the current through a conductor is proportional to the potential difference across it: V = IR'],
        ['Resistivity', 'resistance of a conductor of unit length and unit area of cross-section'],
        ['Temperature coefficient', 'increase in resistance per unit resistance per degree rise in temperature'],
        ['Superconductor', 'a material whose resistance becomes zero below a critical temperature $T_c$'],
        ['Emf', 'the potential difference across a cell on open circuit; work done per unit charge by the cell'],
        ['Internal resistance', 'the resistance offered by the electrolyte of a cell to the flow of charge'],
        ['Kirchhoff’s first rule', 'the algebraic sum of currents at any junction is zero (conservation of charge)'],
        ['Kirchhoff’s second rule', 'in a closed loop, the algebraic sum of IR products equals the algebraic sum of emfs (conservation of energy)'],
        ['Principle of potentiometer', 'the emf balanced is proportional to the balancing length, $\\varepsilon \\propto l$, for a steady current in a uniform wire'],
        ['Joule’s law', 'heat produced is proportional to the square of the current, the resistance and the time: $H = I^2Rt$'],
        ['Seebeck, Peltier, Thomson', 'emf from unequal junction temperatures; heat at junctions from a current; heat and pd along one conductor with a temperature difference']] }
    ],
    labs: [
      {
        id: 'driftlab', icon: '🏃', title: 'Drift velocity and current density calculator', type: 'calc',
        desc: 'Fresh numbers every time: electrons per second, current density, drift velocity from the current or from the field, and mobility.',
        gens: [
          { name: 'Electrons per second', gen: function (R) { var I = R.pick([0.5, 0.8, 1, 1.6, 2, 3.2, 4, 5, 8, 16]), n = I / QE, ans = n / 1e18;
            return { q: 'A wire carries a steady current of <b>' + I + ' A</b>. How many electrons pass a cross-section each second? Give the answer as a number times 10¹⁸.', ans: ans, unit: '× 10¹⁸ per second', dp: 3,
              steps: 'In one second, Q = I × 1 s = ' + I + ' C.<br>n = Q/e = ' + I + ' / (1.6 × 10⁻¹⁹) = ' + sci(n, 3) + ' = <b>' + fm(ans, 3) + ' × 10¹⁸ electrons per second</b>.' }; } },
          { name: 'Current density', gen: function (R) { var I = R.pick([0.5, 1, 1.5, 2, 2.5, 3, 4, 5, 6]), A = R.pick([0.5, 1, 1.5, 2, 2.5]), J = I / A;
            return { q: 'A wire of cross-section <b>' + A + ' mm²</b> carries <b>' + I + ' A</b>. Find the current density. Give it as a number times 10⁶ A m⁻².', ans: J, unit: '× 10⁶ A m⁻²', dp: 3,
              steps: 'A = ' + A + ' mm² = ' + A + ' × 10⁻⁶ m².<br>J = I/A = ' + I + ' / (' + A + ' × 10⁻⁶) = <b>' + fm(J, 3) + ' × 10⁶ A m⁻²</b>.' }; } },
          { name: 'Drift velocity from current', gen: function (R) { var I = R.pick([0.5, 1, 1.5, 2, 3, 4, 5]), A = R.pick([0.5, 1, 1.5, 2, 2.5]), n = R.pick([8.4, 8.5]), v = I / (n * 1e28 * QE * A * 1e-6), ans = v / 1e-5;
            return { q: 'A copper wire of cross-section <b>' + A + ' mm²</b> carries <b>' + I + ' A</b>. The number of free electrons per m³ is <b>' + n + ' × 10²⁸</b>. Find the drift velocity. Give it as a number times 10⁻⁵ m s⁻¹.', ans: ans, unit: '× 10⁻⁵ m s⁻¹', dp: 2,
              steps: '$v_d = \\frac{I}{neA}$<br>= ' + I + ' / (' + n + ' × 10²⁸ × 1.6 × 10⁻¹⁹ × ' + A + ' × 10⁻⁶)<br>= ' + I + ' / ' + fm(n * 1e28 * QE * A * 1e-6, 1) + ' = ' + sci(v, 3) + ' m s⁻¹ = <b>' + fm(ans, 2) + ' × 10⁻⁵ m s⁻¹</b>.' }; } },
          { name: 'Mobility from τ', gen: function (R) { var t = R.pick([1, 1.5, 2, 2.5, 3, 4]), mu = QE * t * 1e-14 / ME, ans = mu / 1e-3;
            return { q: 'The mean free time of electrons in a metal is <b>' + t + ' × 10⁻¹⁴ s</b>. Find their mobility (e = 1.6 × 10⁻¹⁹ C, m = 9.11 × 10⁻³¹ kg). Give it as a number times 10⁻³ m² V⁻¹ s⁻¹.', ans: ans, unit: '× 10⁻³ m² V⁻¹ s⁻¹', dp: 2,
              steps: '$\\mu = \\frac{e\\tau}{m}$ = 1.6 × 10⁻¹⁹ × ' + t + ' × 10⁻¹⁴ / (9.11 × 10⁻³¹)<br>= ' + sci(mu, 3) + ' = <b>' + fm(ans, 2) + ' × 10⁻³ m² V⁻¹ s⁻¹</b>.' }; } },
          { name: 'Drift velocity from field', gen: function (R) { var E = R.pick([0.1, 0.2, 0.5, 1, 2]), t = R.pick([1, 2, 2.5, 3, 4]), a = QE * E / ME, v = a * t * 1e-14;
            return { q: 'A field of <b>' + E + ' V m⁻¹</b> acts in a metal in which the mean free time is <b>' + t + ' × 10⁻¹⁴ s</b>. Find the drift speed of the electrons in mm s⁻¹.', ans: v * 1000, unit: 'mm s⁻¹', dp: 3,
              steps: 'a = eE/m = 1.6 × 10⁻¹⁹ × ' + E + ' / (9.11 × 10⁻³¹) = ' + sci(a, 3) + ' m s⁻².<br>$v_d = a\\tau$ = ' + sci(a, 3) + ' × ' + t + ' × 10⁻¹⁴ = ' + sci(v, 3) + ' m s⁻¹ = <b>' + fm(v * 1000, 3) + ' mm s⁻¹</b>.' }; } }
        ]
      },
      {
        id: 'rescalc', icon: '🧮', title: 'Resistance calculator', type: 'calc',
        desc: 'New numbers each time: resistance from resistivity, a stretched wire, a mixed network, resistance at a new temperature, and the colour code.',
        gens: [
          { name: 'Resistance from ρ', gen: function (R) { var m = R.pick([['copper', 1.7], ['aluminium', 2.7], ['tungsten', 5.6], ['iron', 10]]), l = R.pick([2, 5, 10, 20, 50, 100]), A = R.pick([0.1, 0.2, 0.5, 1, 2]), Rw = m[1] * 1e-8 * l / (A * 1e-6);
            return { q: 'Find the resistance of a ' + m[0] + ' wire <b>' + l + ' m</b> long with a cross-section of <b>' + A + ' mm²</b>. (ρ = ' + m[1] + ' × 10⁻⁸ Ω m)', ans: Rw, unit: 'Ω', show: sg(Rw, 3) + ' Ω',
              steps: 'A = ' + A + ' × 10⁻⁶ m².<br>$R = \\frac{\\rho l}{A}$ = ' + m[1] + ' × 10⁻⁸ × ' + l + ' / (' + A + ' × 10⁻⁶) = <b>' + sg(Rw, 3) + ' Ω</b>.' }; } },
          { name: 'Stretched wire', gen: function (R) { var r0 = R.pick([2, 4, 5, 8, 10, 12, 15, 20]), k = R.pick([1.5, 2, 2.5, 3, 4]), Rn = r0 * k * k;
            return { q: 'A wire of resistance <b>' + r0 + ' Ω</b> is stretched uniformly to <b>' + k + ' times</b> its length. Find its new resistance.', ans: Rn, unit: 'Ω', dp: 2,
              steps: 'Volume is constant, so A becomes A/' + k + ' when l becomes ' + k + 'l.<br>R′ = k²R = ' + k + '² × ' + r0 + ' = ' + fm(k * k, 2) + ' × ' + r0 + ' = <b>' + fm(Rn, 2) + ' Ω</b>.' }; } },
          { name: 'Mixed network', gen: function (R) { var r1 = R.pick([1, 2, 3, 4, 5, 8]), pr = R.pick([[6, 3], [12, 6], [4, 4], [6, 12], [10, 10], [12, 4], [20, 5], [3, 6]]), V = R.pick([6, 9, 12, 18, 24]), rp = pr[0] * pr[1] / (pr[0] + pr[1]), tot = r1 + rp, I = V / tot, Vp = I * rp, Ia = Vp / pr[0];
            return { q: 'A <b>' + r1 + ' Ω</b> resistor is in series with a parallel pair of <b>' + pr[0] + ' Ω and ' + pr[1] + ' Ω</b>, across a <b>' + V + ' V</b> supply of negligible internal resistance. Find the current in the ' + pr[0] + ' Ω resistor.', ans: Ia, unit: 'A', dp: 3,
              steps: '$R_p$ = ' + pr[0] + ' × ' + pr[1] + ' / (' + pr[0] + ' + ' + pr[1] + ') = ' + fm(rp, 3) + ' Ω; total R = ' + r1 + ' + ' + fm(rp, 3) + ' = ' + fm(tot, 3) + ' Ω.<br>I = ' + V + ' / ' + fm(tot, 3) + ' = ' + fm(I, 3) + ' A.<br>Voltage across the pair = ' + fm(I, 3) + ' × ' + fm(rp, 3) + ' = ' + fm(Vp, 3) + ' V.<br>Current in ' + pr[0] + ' Ω = ' + fm(Vp, 3) + ' / ' + pr[0] + ' = <b>' + fm(Ia, 3) + ' A</b>.' }; } },
          { name: 'Resistance at a new temperature', gen: function (R) { var m = R.pick([['copper', 3.9], ['tungsten', 4.5], ['iron', 5.0], ['silver', 3.8], ['aluminium', 3.9]]), r0 = R.pick([5, 10, 20, 25, 40, 50, 100]), T = R.pick([50, 60, 80, 100, 120, 150, 200]), RT = r0 * (1 + m[1] * 1e-3 * (T - 20));
            return { q: 'A ' + m[0] + ' coil has a resistance of <b>' + r0 + ' Ω at 20 °C</b>. Find its resistance at <b>' + T + ' °C</b>. (α = ' + m[1] + ' × 10⁻³ per °C)', ans: RT, unit: 'Ω', dp: 2,
              steps: '$R_T = R_0[1 + \\alpha(T - T_0)]$<br>= ' + r0 + ' [1 + ' + m[1] + ' × 10⁻³ × (' + T + ' − 20)]<br>= ' + r0 + ' × ' + fm(1 + m[1] * 1e-3 * (T - 20), 4) + ' = <b>' + fm(RT, 2) + ' Ω</b>.' }; } },
          { name: 'Colour code', gen: function (R) { var C = ['black', 'brown', 'red', 'orange', 'yellow', 'green', 'blue', 'violet', 'grey', 'white'], a = R.int(1, 9), b = R.int(0, 9), mlt = R.int(0, 5), tl = R.pick([['gold', '±5%'], ['silver', '±10%']]), val = (10 * a + b) * Math.pow(10, mlt), kilo = val >= 1000;
            return { q: 'A carbon resistor has the rings <b>' + C[a] + ', ' + C[b] + ', ' + C[mlt] + ', ' + tl[0] + '</b>. Find its resistance in ' + (kilo ? 'kΩ' : 'Ω') + '.', ans: kilo ? val / 1000 : val, unit: kilo ? 'kΩ' : 'Ω', dp: 3,
              steps: 'First digit: ' + C[a] + ' = ' + a + '; second digit: ' + C[b] + ' = ' + b + '; multiplier: ' + C[mlt] + ' = 10' + sup(mlt) + '.<br>R = ' + (10 * a + b) + ' × 10' + sup(mlt) + ' Ω = <b>' + (kilo ? fm(val / 1000, 3) + ' kΩ' : val + ' Ω') + '</b>, tolerance ' + tl[1] + ' (' + tl[0] + ').' }; } }
        ]
      },
      {
        id: 'cellcalc', icon: '🔋', title: 'Cells, power and heating calculator', type: 'calc',
        desc: 'New numbers each time: internal resistance, cells in series and in parallel, power of a rated appliance, Joule heat and the time to heat water.',
        gens: [
          { name: 'Internal resistance', gen: function (R) { var e = R.pick([1.5, 2, 6, 9, 12]), Rr = R.pick([2, 3, 4, 5, 6, 8, 10]), r = R.pick([0.2, 0.25, 0.4, 0.5, 0.8, 1]), V = +(e * Rr / (Rr + r)).toFixed(2), ans = (e - V) / V * Rr;
            return { q: 'A cell of emf <b>' + e + ' V</b> is joined to a <b>' + Rr + ' Ω</b> resistor. A voltmeter across the cell now reads <b>' + V + ' V</b>. Find the internal resistance.', ans: ans, unit: 'Ω', dp: 3, tol: 0.03,
              steps: '$r = \\left(\\frac{\\varepsilon - V}{V}\\right)R$ = (' + e + ' − ' + V + ') / ' + V + ' × ' + Rr + '<br>= ' + fm(e - V, 2) + ' / ' + V + ' × ' + Rr + ' = <b>' + fm(ans, 3) + ' Ω</b>.' }; } },
          { name: 'Cells in series', gen: function (R) { var n = R.int(2, 8), e = R.pick([1.2, 1.5, 2]), r = R.pick([0.1, 0.2, 0.25, 0.5, 1]), Rr = R.pick([2, 4, 5, 10, 12, 20]), I = n * e / (n * r + Rr);
            return { q: '<b>' + n + '</b> cells, each of emf <b>' + e + ' V</b> and internal resistance <b>' + r + ' Ω</b>, are joined in series across a <b>' + Rr + ' Ω</b> resistor. Find the current.', ans: I, unit: 'A', dp: 3,
              steps: '$I = \\frac{n\\varepsilon}{nr + R}$ = ' + n + ' × ' + e + ' / (' + n + ' × ' + r + ' + ' + Rr + ')<br>= ' + fm(n * e, 2) + ' / ' + fm(n * r + Rr, 2) + ' = <b>' + fm(I, 3) + ' A</b>.' }; } },
          { name: 'Cells in parallel', gen: function (R) { var n = R.int(2, 6), e = R.pick([1.2, 1.5, 2]), r = R.pick([0.5, 1, 2, 3, 4]), Rr = R.pick([0.2, 0.5, 1, 2, 5]), I = n * e / (r + n * Rr);
            return { q: '<b>' + n + '</b> cells, each of emf <b>' + e + ' V</b> and internal resistance <b>' + r + ' Ω</b>, are joined in parallel across a <b>' + Rr + ' Ω</b> resistor. Find the current in the resistor.', ans: I, unit: 'A', dp: 3,
              steps: '$I = \\frac{n\\varepsilon}{r + nR}$ = ' + n + ' × ' + e + ' / (' + r + ' + ' + n + ' × ' + Rr + ')<br>= ' + fm(n * e, 2) + ' / ' + fm(r + n * Rr, 2) + ' = <b>' + fm(I, 3) + ' A</b>. (Each cell gives ' + fm(I / n, 3) + ' A.)' }; } },
          { name: 'Rated appliance', gen: function (R) { var P = R.pick([25, 40, 60, 100, 500, 750, 1000, 1500, 2000]), V = R.pick([220, 230]), k = R.int(0, 1), Rr = V * V / P, I = P / V;
            if (k === 0) return { q: 'An appliance is rated <b>' + P + ' W, ' + V + ' V</b>. Find its resistance when working.', ans: Rr, unit: 'Ω', dp: 1, steps: '$R = \\frac{V^2}{P}$ = ' + V + '² / ' + P + ' = ' + (V * V) + ' / ' + P + ' = <b>' + fm(Rr, 1) + ' Ω</b>.' };
            return { q: 'An appliance is rated <b>' + P + ' W, ' + V + ' V</b>. Find the current it draws.', ans: I, unit: 'A', dp: 3, steps: 'P = VI, so I = P/V = ' + P + ' / ' + V + ' = <b>' + fm(I, 3) + ' A</b>.' }; } },
          { name: 'Joule heat', gen: function (R) { var I = R.pick([0.5, 1, 1.5, 2, 2.5, 3, 4, 5]), Rr = R.pick([5, 10, 20, 25, 40, 50, 100]), mn = R.pick([1, 2, 3, 5, 10]), t = mn * 60, H = I * I * Rr * t;
            return { q: 'A current of <b>' + I + ' A</b> flows through a <b>' + Rr + ' Ω</b> coil for <b>' + mn + ' minute' + (mn > 1 ? 's' : '') + '</b>. Find the heat produced in kJ.', ans: H / 1000, unit: 'kJ', dp: 3,
              steps: 't = ' + mn + ' × 60 = ' + t + ' s.<br>$H = I^2Rt$ = ' + I + '² × ' + Rr + ' × ' + t + ' = ' + fm(H, 0) + ' J = <b>' + fm(H / 1000, 3) + ' kJ</b>.' }; } },
          { name: 'Heating water', gen: function (R) { var P = R.pick([500, 750, 1000, 1500, 2000, 3000]), m = R.pick([0.5, 1, 1.5, 2]), T1 = R.pick([20, 25, 30]), T2 = R.pick([60, 80, 100]), H = m * 4200 * (T2 - T1), t = H / P;
            return { q: 'A <b>' + P + ' W</b> heater warms <b>' + m + ' kg</b> of water from <b>' + T1 + ' °C to ' + T2 + ' °C</b>. If no heat is lost, how long does it take? (s = 4200 J kg⁻¹ K⁻¹)', ans: t, unit: 's', dp: 1,
              steps: 'Heat needed = m s ΔT = ' + m + ' × 4200 × ' + (T2 - T1) + ' = ' + fm(H, 0) + ' J.<br>t = H/P = ' + fm(H, 0) + ' / ' + P + ' = <b>' + fm(t, 1) + ' s</b> (about ' + fm(t / 60, 1) + ' minutes).' }; } }
        ]
      },
      {
        id: 'bridgecalc', icon: '🌉', title: 'Bridge and potentiometer calculator', type: 'calc',
        desc: 'New numbers each time: Wheatstone bridge, metre bridge, specific resistance, comparison of emfs, internal resistance by potentiometer and potential gradient.',
        gens: [
          { name: 'Wheatstone bridge', gen: function (R) { var P = R.pick([10, 20, 50, 100, 200, 500]), Q = R.pick([10, 20, 40, 100, 300, 1000]), Rr = R.pick([5, 8, 12, 15, 30, 40, 60]), S = Q * Rr / P;
            return { q: 'A Wheatstone bridge is balanced with <b>P = ' + P + ' Ω, Q = ' + Q + ' Ω and R = ' + Rr + ' Ω</b>. Find S.', ans: S, unit: 'Ω', show: sg(S, 4) + ' Ω',
              steps: '$\\frac{P}{Q} = \\frac{R}{S}$, so $S = \\frac{QR}{P}$ = ' + Q + ' × ' + Rr + ' / ' + P + ' = <b>' + sg(S, 4) + ' Ω</b>.' }; } },
          { name: 'Metre bridge', gen: function (R) { var Q = R.pick([2, 4, 5, 6, 10, 12, 15, 20]), l1 = R.int(25, 75), l2 = 100 - l1, P = Q * l1 / l2;
            return { q: 'In a metre bridge, the known resistance Q = <b>' + Q + ' Ω</b> and the balance point is <b>' + l1 + ' cm</b> from the end on the side of the unknown P. Find P.', ans: P, unit: 'Ω', dp: 3,
              steps: '$l_2 = 100 - l_1$ = 100 − ' + l1 + ' = ' + l2 + ' cm.<br>$P = Q\\frac{l_1}{l_2}$ = ' + Q + ' × ' + l1 + ' / ' + l2 + ' = <b>' + fm(P, 3) + ' Ω</b>.' }; } },
          { name: 'Specific resistance', gen: function (R) { var P = R.pick([2, 3, 4, 5, 6, 8, 10]), a = R.pick([0.1, 0.15, 0.2, 0.25, 0.3]), l = R.pick([0.5, 1, 1.5, 2]), rho = P * Math.PI * a * a * 1e-6 / l, ans = rho / 1e-7;
            return { q: 'A metre bridge gives the resistance of a wire as <b>' + P + ' Ω</b>. The wire is <b>' + l + ' m</b> long with a radius of <b>' + a + ' mm</b>. Find its specific resistance as a number times 10⁻⁷ Ω m.', ans: ans, unit: '× 10⁻⁷ Ω m', dp: 3,
              steps: 'a = ' + a + ' × 10⁻³ m, so πa² = 3.1416 × (' + a + ' × 10⁻³)² = ' + sci(Math.PI * a * a * 1e-6, 3) + ' m².<br>$\\rho = \\frac{P\\pi a^2}{l}$ = ' + P + ' × ' + sci(Math.PI * a * a * 1e-6, 3) + ' / ' + l + ' = ' + sci(rho, 3) + ' Ω m = <b>' + fm(ans, 3) + ' × 10⁻⁷ Ω m</b>.' }; } },
          { name: 'Comparing emfs', gen: function (R) { var e1 = R.pick([1.018, 1.08, 1.5, 2]), l1 = R.int(30, 60), l2 = R.int(35, 95), e2 = e1 * l2 / l1;
            return { q: 'A cell of emf <b>' + e1 + ' V</b> balances at <b>' + l1 + ' cm</b> on a potentiometer. A second cell balances at <b>' + l2 + ' cm</b>. Find the emf of the second cell.', ans: e2, unit: 'V', dp: 3,
              steps: '$\\frac{\\varepsilon_1}{\\varepsilon_2} = \\frac{l_1}{l_2}$, so $\\varepsilon_2 = \\varepsilon_1\\frac{l_2}{l_1}$ = ' + e1 + ' × ' + l2 + ' / ' + l1 + ' = <b>' + fm(e2, 3) + ' V</b>.' }; } },
          { name: 'Internal resistance by potentiometer', gen: function (R) { var l1 = R.pick([60, 75, 80, 90, 100, 120, 125]), Rr = R.pick([2, 4, 5, 8, 10]), f = R.pick([0.6, 0.7, 0.75, 0.8, 0.9]), l2 = Math.round(l1 * f), r = Rr * (l1 - l2) / l2;
            return { q: 'A cell balances at <b>' + l1 + ' cm</b> on a potentiometer. With a <b>' + Rr + ' Ω</b> resistor joined across the cell, it balances at <b>' + l2 + ' cm</b>. Find the internal resistance.', ans: r, unit: 'Ω', dp: 3,
              steps: '$r = R\\left(\\frac{l_1 - l_2}{l_2}\\right)$ = ' + Rr + ' × (' + l1 + ' − ' + l2 + ') / ' + l2 + ' = ' + Rr + ' × ' + (l1 - l2) + ' / ' + l2 + ' = <b>' + fm(r, 3) + ' Ω</b>.' }; } },
          { name: 'Potential gradient', gen: function (R) { var L = R.pick([1, 2, 4, 5, 10]), Rw = R.pick([2, 4, 5, 8, 10]), Rs = R.pick([0, 5, 10, 15, 20]), E = R.pick([2, 3, 4, 6]), I = E / (Rw + Rs), k = I * Rw / L;
            return { q: 'A potentiometer wire <b>' + L + ' m</b> long has a resistance of <b>' + Rw + ' Ω</b>. It is joined in series with ' + (Rs ? 'a <b>' + Rs + ' Ω</b> resistor and ' : '') + 'a <b>' + E + ' V</b> cell of negligible internal resistance. Find the potential gradient along the wire in mV m⁻¹.', ans: k * 1000, unit: 'mV m⁻¹', dp: 2,
              steps: 'I = ' + E + ' / (' + Rw + (Rs ? ' + ' + Rs : '') + ') = ' + fm(I, 4) + ' A.<br>Drop across the wire = I × ' + Rw + ' = ' + fm(I * Rw, 4) + ' V.<br>Gradient = ' + fm(I * Rw, 4) + ' / ' + L + ' = ' + fm(k, 5) + ' V m⁻¹ = <b>' + fm(k * 1000, 2) + ' mV m⁻¹</b>.' }; } }
        ]
      },
      {
        id: 'cellgraph', icon: '📈', title: 'Series or parallel cells? (moving graph)', type: 'custom',
        desc: 'Move the number of cells, their internal resistance and the external resistance. The graph shows the current against R for one cell, n cells in series and n cells in parallel.',
        html: function (S) {
          if (S.n == null) { S.n = 4; S.e = 1.5; S.r = 1; S.R = 5; }
          var sl = function (k, lab, min, max, st, unit) { return '<label class="oc-mono" style="font-size:12px;display:flex;flex-wrap:wrap;gap:6px 10px;align-items:center;margin:6px 0">' + lab + ' <input type="range" data-k="' + k + '" min="' + min + '" max="' + max + '" step="' + st + '" value="' + S[k] + '" style="flex:1;max-width:320px;min-width:140px"><b data-show="' + k + '">' + S[k] + '</b> ' + unit + '</label>'; };
          return sl('n', 'Number of cells n', 1, 10, 1, '') + sl('e', 'emf of each cell ε', 1, 2, 0.1, 'V') + sl('r', 'internal resistance of each cell r', 0.1, 5, 0.1, 'Ω') + sl('R', 'external resistance R', 0.1, 20, 0.1, 'Ω') +
            '<canvas id="cgcv" style="width:100%;height:320px;display:block;border:1px solid var(--line);border-radius:12px;background:#fff;margin-top:8px" aria-label="Current against external resistance"></canvas><div class="oc-out" id="cgout"></div>';
        },
        update: function (S, api) {
          var o = api.$('#cgout'); if (!o) return;
          var n = S.n, e = S.e, r = S.r, Rx = S.R;
          var f1 = function (x) { return e / (r + x); }, fs = function (x) { return n * e / (n * r + x); }, fp = function (x) { return n * e / (r + n * x); };
          var I1 = f1(Rx), Is = fs(Rx), Ip = fp(Rx), top = Math.max(I1, Is, Ip) * 1.6;
          api.plot('cgcv', { x: [0, 20], y: [0, top], fns: [{ f: f1, col: '#5A6278' }, { f: fs, col: '#0E3A8A' }, { f: fp, col: '#FF6B0A' }], segs: [{ x1: Rx, y1: 0, x2: Rx, y2: top, col: '#C9CFDD', dash: [4, 4] }],
            pts: [{ x: Rx, y: Is, col: '#0E3A8A', label: 'series' }, { x: Rx, y: Ip, col: '#FF6B0A', label: 'parallel' }, { x: Rx, y: I1, col: '#5A6278' }] });
          var verdict = n === 1 ? 'With one cell there is nothing to combine: all three curves are the same.' : Math.abs(Rx - r) < 0.05 ? 'Here R = r, so series and parallel give the same current.' : Rx > r ? 'Here R is larger than r, so the <b>series</b> combination gives the larger current.' : 'Here R is smaller than r, so the <b>parallel</b> combination gives the larger current.';
          o.innerHTML = '<div class="oc-eq">One cell: I = ε/(r + R) = ' + api.num(I1, 3) + ' A &nbsp;·&nbsp; Series: I = nε/(nr + R) = ' + api.num(Is, 3) + ' A &nbsp;·&nbsp; Parallel: I = nε/(r + nR) = ' + api.num(Ip, 3) + ' A</div>' +
            '<p style="margin-top:6px;color:var(--ink)">' + verdict + ' Terminal voltage across R in series: ' + api.num(Is * Rx, 2) + ' V; in parallel: ' + api.num(Ip * Rx, 2) + ' V.</p>' +
            '<p class="oc-small">Grey curve: one cell. Navy curve: n cells in series. Orange curve: n cells in parallel. The dashed line marks your R. The two curves cross where R = r.</p>';
        }
      },
      {
        id: 'sortlab', icon: '🗂️', title: 'Seebeck, Peltier or Thomson?', type: 'sort',
        desc: 'Sort each statement to the thermoelectric effect it describes.',
        cats: ['Seebeck effect', 'Peltier effect', 'Thomson effect'],
        items: [
          ['Two junctions of different metals kept at different temperatures give an emf', 0, 'That is the Seebeck effect: a thermo-emf from a temperature difference between junctions.'],
          ['A current through a Cu-Fe pair heats one junction and cools the other', 1, 'Heat given out at one junction and taken in at the other when current flows: the Peltier effect.'],
          ['A potential difference appears between the hot and cold ends of one iron rod', 2, 'A temperature difference along a single conductor: the Thomson effect.'],
          ['It is the working principle of a thermocouple thermometer', 0, 'A thermocouple measures temperature from the thermo-emf, which is the Seebeck effect.'],
          ['In a copper rod heated at the middle, the current carries heat along its own direction', 2, 'Copper shows the positive Thomson effect: heat is carried in the direction of the current.'],
          ['Waste heat in a power plant is turned into electricity by a thermoelectric generator', 0, 'Turning a temperature difference into electrical energy uses the Seebeck effect.'],
          ['Reversing the current makes the hot junction the cold junction', 1, 'The Peltier effect is reversible with the direction of current.'],
          ['Iron, platinum and nickel show it with a negative sign', 2, 'These metals show the negative Thomson effect.'],
          ['Discovered in 1834 using a junction of two metals and a current', 1, 'The Peltier effect was discovered in 1834.']
        ]
      }
    ],
    quiz: [
      { t: 'MCQ', topic: 'current', q: 'The SI unit of mobility of electrons is', o: ['m² V⁻¹ s⁻¹', 'm s⁻¹ V⁻¹', 'V m⁻¹ s⁻¹', 'm² V s⁻¹'], a: 0, why: '$\\mu = \\frac{v_d}{E}$: (m s⁻¹)/(V m⁻¹) = m² V⁻¹ s⁻¹.' },
      { t: 'MCQ', topic: 'current', q: 'When the temperature of a metal wire is raised, the mean free time τ of its free electrons', o: ['increases', 'decreases', 'stays the same', 'first increases, then decreases'], a: 1, why: 'The ions vibrate more strongly, so collisions are more frequent and the time between them falls. That is why the resistivity of a metal rises with temperature.' },
      { t: 'MCQ', topic: 'micro', q: 'A wire of cross-section 1 mm² carries a current of 2 A. The current density is', o: ['2 × 10⁻⁶ A m⁻²', '2 A m⁻²', '2 × 10⁶ A m⁻²', '2 × 10³ A m⁻²'], a: 2, why: '$J = \\frac{I}{A} = \\frac{2}{1\\times10^{-6}} = 2\\times10^{6}\\,\\text{A m}^{-2}$.' },
      { t: 'MCQ', topic: 'micro', q: 'The same current flows through two wires of the same metal. The second wire has twice the diameter of the first. The ratio of drift velocities $v_2 : v_1$ is', o: ['2', '1/2', '4', '1/4'], a: 3, why: '$v_d = \\frac{I}{neA}$ and A goes as the square of the diameter. Doubling the diameter makes A four times, so $v_d$ becomes one-fourth.' },
      { t: 'MCQ', topic: 'micro', q: 'The microscopic form of Ohm’s law is', o: ['$\\vec{J} = \\sigma\\vec{E}$', '$V = IR$', '$\\vec{E} = \\sigma\\vec{J}$', '$I = neAv_d$'], a: 0, why: 'At each point inside the conductor, the current density is the conductivity times the field. V = IR is the macroscopic form.' },
      { t: 'MCQ', topic: 'resist', q: 'A wire of resistance R is stretched uniformly to twice its length. Its new resistance is', o: ['R/2', '4R', '2R', 'R/4'], a: 1, why: 'Length doubles and, since the volume is constant, the area halves: $R\' = \\frac{\\rho(2l)}{A/2} = 4R$.' },
      { t: 'MCQ', topic: 'resist', q: 'A carbon resistor has the rings brown, black, red, gold. Its resistance is', o: ['10 Ω ± 5%', '100 Ω ± 10%', '1 kΩ ± 5%', '10 kΩ ± 5%'], a: 2, why: 'Brown 1, black 0, red multiplier 10²: 10 × 10² = 1000 Ω = 1 kΩ. Gold means ±5%.' },
      { t: 'MCQ', topic: 'resist', q: 'Using all three of three 6 Ω resistors, which effective resistance can NOT be obtained?', o: ['2 Ω', '4 Ω', '9 Ω', '12 Ω'], a: 3, why: 'All parallel: 2 Ω. Two in series, then parallel with the third: 12 × 6/18 = 4 Ω. Two in parallel (3 Ω) in series with the third: 9 Ω. All series: 18 Ω. 12 Ω is not possible.' },
      { t: 'MCQ', topic: 'temp', q: 'Which of these has a negative temperature coefficient of resistance?', o: ['germanium', 'copper', 'tungsten', 'nichrome'], a: 0, why: 'Germanium is a semiconductor: more carriers are freed as it warms, so its resistance falls (α ≈ −48 × 10⁻³ per °C).' },
      { t: 'MCQ', topic: 'temp', q: 'Superconductivity was first observed by Kamerlingh Onnes in', o: ['lead at 7.2 K', 'mercury at 4.2 K', 'copper at 77 K', 'tin at 3.7 K'], a: 1, why: 'In 1911 Onnes found that the resistance of mercury vanished at 4.2 K.' },
      { t: 'MCQ', topic: 'power', q: 'One kilowatt hour is equal to', o: ['3.6 × 10³ J', '3.6 × 10⁵ J', '3.6 × 10⁶ J', '36 × 10⁶ J'], a: 2, why: '1 kWh = 1000 W × 3600 s = 3.6 × 10⁶ J.' },
      { t: 'MCQ', topic: 'power', q: 'A 25 W bulb and a 100 W bulb, both rated for 220 V, are joined in series across 220 V. Which one glows brighter?', o: ['the 100 W bulb', 'both equally', 'neither glows at all', 'the 25 W bulb'], a: 3, why: 'The 25 W bulb has the larger resistance ($R = \\frac{V^2}{P}$). In series the current is common, so $P = I^2R$ is larger for it.' },
      { t: 'MCQ', topic: 'cells', q: 'When a cell is supplying current to a resistor, its terminal voltage is', o: ['less than its emf', 'equal to its emf', 'more than its emf', 'zero'], a: 0, why: '$V = \\varepsilon - Ir$: part of the emf is used to drive the current through the internal resistance.' },
      { t: 'MCQ', topic: 'cells', q: 'n identical cells, each of internal resistance r, are joined in parallel. The internal resistance of the combination is', o: ['nr', 'r/n', 'r', 'n/r'], a: 1, why: 'The internal resistances are in parallel: $\\frac{1}{r_{eq}} = \\frac{n}{r}$, so $r_{eq} = \\frac{r}{n}$.' },
      { t: 'MCQ', topic: 'kirch', q: 'Kirchhoff’s first (junction) rule is a consequence of the conservation of', o: ['energy', 'momentum', 'charge', 'mass'], a: 2, why: 'Charge cannot collect at a junction, so whatever flows in must flow out. The loop rule comes from conservation of energy.' },
      { t: 'MCQ', topic: 'kirch', q: 'A Wheatstone bridge is balanced with P = 4 Ω, Q = 8 Ω and R = 6 Ω. The value of S is', o: ['3 Ω', '8 Ω', '16 Ω', '12 Ω'], a: 3, why: '$S = \\frac{QR}{P} = \\frac{8\\times6}{4} = 12\\,\\Omega$.' },
      { t: 'MCQ', topic: 'bridge', q: 'A potentiometer measures the true emf of a cell because', o: ['at balance no current is drawn from the cell', 'its wire has a very high resistance', 'it uses a very sensitive galvanometer', 'its wire is made of copper'], a: 0, why: 'At the balance point the galvanometer shows zero current, so there is no Ir drop inside the cell and the potentiometer reads ε itself.' },
      { t: 'MCQ', topic: 'bridge', q: 'In a metre bridge, the known resistance is 6 Ω and the balance point is 60 cm from the end on the side of the unknown resistance. The unknown resistance is', o: ['4 Ω', '9 Ω', '6 Ω', '10 Ω'], a: 1, why: '$P = Q\\frac{l_1}{l_2} = 6\\times\\frac{60}{40} = 9\\,\\Omega$.' },
      { t: 'MCQ', topic: 'joule', q: 'The wire of an electric fuse should have', o: ['a high resistance and a high melting point', 'a low resistance and a high melting point', 'a low melting point', 'a high melting point and a high resistivity'], a: 2, why: 'A fuse must melt quickly when the current exceeds its rating, so its wire has a low melting point (lead-tin alloy for small currents).' },
      { t: 'MCQ', topic: 'thermo', q: 'Which metal shows the positive Thomson effect?', o: ['iron', 'platinum', 'nickel', 'copper'], a: 3, why: 'Copper (and silver, zinc, cadmium) show the positive Thomson effect; iron, platinum, nickel, cobalt and mercury show the negative one.' },
      { t: 'AR', topic: 'current', as: 'Electric current is a scalar quantity, though it has a direction.', re: 'Currents meeting at a junction add algebraically, not by the law of vector addition.', a: 0, why: 'Both are true, and the reason is exactly why current is a scalar: a quantity is a vector only if it adds by the vector law.' },
      { t: 'AR', topic: 'temp', as: 'The resistance of a metal increases when its temperature rises.', re: 'The number of free electrons per unit volume in a metal increases sharply with temperature.', a: 2, why: 'A is true. R is false: in a metal n hardly changes; the resistance rises because collisions become more frequent and τ falls.' },
      { t: 'AR', topic: 'cells', as: 'To get a large current through a very small external resistance, cells should be joined in series.', re: 'In a series combination of cells, both the emfs and the internal resistances add.', a: 3, why: 'A is false: when R is much smaller than r, series gives about ε/r, no better than one cell; parallel should be used. R is a true statement.' },
      { t: 'AR', topic: 'kirch', as: 'The balance condition of a Wheatstone bridge does not depend on the emf of the cell used.', re: 'A sensitive galvanometer is used in a Wheatstone bridge.', a: 1, why: 'Both statements are true, but the reason for A is that P/Q = R/S follows from $I_G = 0$ alone; the galvanometer’s sensitivity only helps find the balance point.' },
      { t: 'SA', m: 2, topic: 'current', q: 'Distinguish between drift velocity and mobility.', sol: '<b>Drift velocity</b>: the average velocity acquired by the free electrons of a conductor in the direction opposite to an applied field; $\\vec{v}_d = -\\frac{e\\tau}{m}\\vec{E}$, unit m s⁻¹.<br><b>Mobility</b>: the magnitude of the drift velocity per unit electric field; $\\mu = \\frac{|v_d|}{E} = \\frac{e\\tau}{m}$, unit m² V⁻¹ s⁻¹. Drift velocity depends on the field; mobility does not.' },
      { t: 'SA', m: 2, topic: 'micro', q: 'Define current density. Why is it a vector, while current is a scalar?', sol: 'Current density is the current flowing per unit area of cross-section of a conductor: $J = \\frac{I}{A}$, unit A m⁻².<br>J is defined at each point and points along the electric field there, so it is a vector ($\\vec{J} = \\sigma\\vec{E}$). Current $I = \\vec{J}\\cdot\\vec{A}$ is the result of a dot product and adds algebraically at junctions, so it is a scalar.' },
      { t: 'SA', m: 2, topic: 'micro', q: 'What are ohmic and non-ohmic devices? Give one example of each.', sol: '<b>Ohmic devices</b> obey Ohm’s law: their I–V graph is a straight line through the origin, so R is constant. Example: a metal wire (nichrome) at constant temperature.<br><b>Non-ohmic devices</b> do not obey Ohm’s law: their I–V graph is curved, so V/I changes with V. Example: a diode.' },
      { t: 'SA', m: 2, topic: 'micro', q: 'A copper wire of cross-section 2 mm² carries a current of 4 A. If there are 8 × 10²⁸ free electrons per m³, find the current density and the drift velocity.', sol: '$J = \\frac{I}{A} = \\frac{4}{2\\times10^{-6}} = 2\\times10^{6}\\,\\text{A m}^{-2}$.<br>$v_d = \\frac{J}{ne} = \\frac{2\\times10^{6}}{8\\times10^{28}\\times1.6\\times10^{-19}} = \\frac{2\\times10^{6}}{1.28\\times10^{10}} = 1.56\\times10^{-4}\\,\\text{m s}^{-1}$.' },
      { t: 'SA', m: 2, topic: 'temp', q: 'What is a superconductor? Who first observed superconductivity?', sol: 'A superconductor is a material whose resistance becomes exactly zero when it is cooled below a certain temperature, called the critical or transition temperature $T_c$. A current set up in a superconducting loop keeps flowing without any potential difference.<br>Kamerlingh Onnes first observed it in 1911, in mercury at 4.2 K.' },
      { t: 'SA', m: 2, topic: 'power', q: 'Distinguish between electric power and electric energy, with units.', sol: '<b>Electric power</b> is the rate at which electrical energy is delivered or used: $P = VI$; SI unit watt (W).<br><b>Electric energy</b> is the total work done by the source in a time t: $W = Pt = VIt$; SI unit joule; commercial unit kilowatt hour (1 kWh = 3.6 × 10⁶ J). The electricity board bills energy, not power.' },
      { t: 'SA', m: 2, topic: 'joule', q: 'State Joule’s law of heating.', sol: 'When a current I flows through a resistor R for a time t, the heat produced is directly proportional to (i) the square of the current, (ii) the resistance and (iii) the time:<br>$H = I^2Rt$ (H in joule).' },
      { t: 'SA', m: 2, topic: 'bridge', q: 'State the principle of the potentiometer.', sol: 'When a steady current I flows through a wire of uniform cross-section, the potential drop across any length l is proportional to that length: $V = Irl$, where r is the resistance per unit length. So the emf balanced on the wire is proportional to the balancing length: $\\varepsilon = Irl$, $\\varepsilon \\propto l$.' },
      { t: 'SA', m: 2, topic: 'thermo', q: 'What is the Seebeck effect? Give two applications.', sol: 'In a closed circuit of two different metals, when the two junctions are kept at different temperatures, an emf (thermo-emf) is produced and a thermoelectric current flows. This is the Seebeck effect; the pair is a thermocouple.<br>Applications: (i) thermoelectric generators that turn waste heat of power plants into electricity; (ii) thermocouples and thermopiles to measure temperature differences. (Also: automotive thermoelectric generators to improve fuel efficiency.)' },
      { t: 'SA', m: 3, topic: 'power', q: 'Derive the expression for electric power and write it in two other forms.', sol: '1. A charge dQ moving through a potential difference V in time dt gives up energy $dU = V\\,dQ$.<br>2. Power $P = \\frac{dU}{dt} = V\\frac{dQ}{dt}$.<br>3. Since $I = \\frac{dQ}{dt}$, $P = VI$.<br>4. With V = IR: $P = I^2R$. With $I = \\frac{V}{R}$: $P = \\frac{V^2}{R}$.<br>Unit: watt (1 W = 1 V × 1 A).' },
      { t: 'SA', m: 3, topic: 'resist', q: 'A carbon resistor has the rings orange, white, brown and silver. Find its value and the range within which its true value lies.', sol: 'Orange = 3, white = 9, brown = multiplier 10¹, silver = ±10%.<br>$R = 39\\times10^{1} = 390\\,\\Omega$.<br>10% of 390 = 39 Ω, so the true value lies between 390 − 39 = <b>351 Ω</b> and 390 + 39 = <b>429 Ω</b>.' },
      { t: 'SA', m: 3, topic: 'temp', q: 'A tungsten filament has a resistance of 30 Ω at 20 °C. When glowing, its resistance is 300 Ω. Estimate its temperature, assuming the linear law holds. (α = 4.5 × 10⁻³ per °C)', sol: '$R_T = R_0[1 + \\alpha(T - T_0)]$<br>$300 = 30[1 + 4.5\\times10^{-3}(T - 20)]$<br>$10 - 1 = 4.5\\times10^{-3}(T - 20)$, so $T - 20 = \\frac{9}{4.5\\times10^{-3}} = 2000$<br>$T = 2020$ °C (an estimate, since α itself changes at such high temperatures).' },
      { t: 'SA', m: 3, topic: 'cells', q: 'A cell sends a current of 0.5 A through a 2 Ω resistor and 0.25 A through a 5 Ω resistor. Find its emf and internal resistance.', sol: '$\\varepsilon = I(R + r)$.<br>Case 1: $\\varepsilon = 0.5(2 + r) = 1 + 0.5r$. Case 2: $\\varepsilon = 0.25(5 + r) = 1.25 + 0.25r$.<br>Equate: $1 + 0.5r = 1.25 + 0.25r$, so $0.25r = 0.25$ and $r = 1\\,\\Omega$.<br>$\\varepsilon = 0.5(2 + 1) = 1.5\\,\\text{V}$.' },
      { t: 'SA', m: 3, topic: 'kirch', q: 'In a network, a 12 V cell in series with 2 Ω forms the left branch, a 6 V cell in series with 2 Ω forms the right branch, and a 4 Ω resistor forms the middle branch. Both positive terminals face the top junction. Use Kirchhoff’s rules to find the current in each branch.', sol: 'Let $I_1$ and $I_2$ flow up the left and right branches into the top junction, and $I_3$ flow down the 4 Ω.<br>Junction rule: $I_3 = I_1 + I_2$.<br>Left loop: $2I_1 + 4I_3 = 12$. Right loop: $2I_2 + 4I_3 = 6$.<br>So $I_1 = 6 - 2I_3$ and $I_2 = 3 - 2I_3$. Then $I_3 = 9 - 4I_3$, giving $I_3 = 1.8\\,\\text{A}$.<br>$I_1 = 6 - 3.6 = 2.4\\,\\text{A}$ and $I_2 = 3 - 3.6 = -0.6\\,\\text{A}$: 0.6 A actually flows down through the 6 V cell, charging it.' },
      { t: 'SA', m: 3, topic: 'bridge', q: 'A cell balances at 125 cm on a potentiometer wire. When a 10 Ω resistor is joined across the cell, the balance point moves to 100 cm. Find the internal resistance of the cell.', sol: '$r = R\\left(\\frac{l_1 - l_2}{l_2}\\right)$<br>$= 10\\times\\frac{125 - 100}{100} = 10\\times0.25$<br>$= 2.5\\,\\Omega$.' },
      { t: 'SA', m: 3, topic: 'joule', q: 'Explain any three applications of Joule’s heating effect.', sol: '(i) <b>Electric heater, iron</b>: a nichrome element (high resistivity, does not oxidise when red hot) produces heat $I^2Rt$.<br>(ii) <b>Fuse</b>: a wire of low melting point (lead-tin alloy below 15 A, copper above 15 A) in series with the circuit melts when the current exceeds its rating, breaking the circuit and protecting appliances.<br>(iii) <b>Electric bulb</b>: a tungsten filament (melting point 3380 °C) is heated until it glows; only about 5% of the energy becomes light.<br>(Also: circuit breakers that trip on excess current and can be reset; electric furnaces reaching about 1500 °C.)' },
      { t: 'SA', m: 3, topic: 'thermo', q: 'Distinguish between the Peltier effect and the Thomson effect.', sol: '<b>Peltier effect</b>: when a current passes through a junction of two different metals (a thermocouple), heat is given out at one junction and taken in at the other. It needs two metals; example: Cu-Fe.<br><b>Thomson effect</b>: when the two ends of a single conductor are at different temperatures, a potential difference appears along it, and heat is taken in or given out along its length when current flows. It needs only one metal; positive in copper, negative in iron.<br>Both are reversible with the direction of current.' },
      { t: 'SA', m: 5, topic: 'micro', q: 'Describe the microscopic model of current and obtain the microscopic form of Ohm’s law. Hence obtain V = IR.', sol: '<b>Figure</b>: a conductor of area A, with a slice of length $dx = v_d\\,dt$ shaded.' + FIG_CYL + '<br>1. Let n be the number of free electrons per unit volume, each drifting with speed $v_d$, in a conductor of area A.<br>2. In time dt each electron moves $dx = v_d\\,dt$; the electrons in volume $A\\,dx$ cross the end face. Number $= nAv_d\\,dt$.<br>3. Charge crossing: $dQ = enAv_d\\,dt$, so $I = \\frac{dQ}{dt} = neAv_d$.<br>4. Current density $J = \\frac{I}{A} = nev_d$.<br>5. Drift velocity $\\vec{v}_d = -\\frac{e\\tau}{m}\\vec{E}$, so $\\vec{J} = -\\frac{ne^2\\tau}{m}\\vec{E}$. Taking the conventional current along E, $\\vec{J} = \\sigma\\vec{E}$, the <b>microscopic form of Ohm’s law</b>, with $\\sigma = \\frac{ne^2\\tau}{m}$ and $\\rho = \\frac{m}{ne^2\\tau}$.<br>6. For a wire of length l with voltage V, $E = \\frac{V}{l}$ and $J = \\frac{I}{A}$: $\\frac{I}{A} = \\sigma\\frac{V}{l}$, so $V = I\\frac{l}{\\sigma A} = IR$, with $R = \\frac{\\rho l}{A}$ (macroscopic form).' },
      { t: 'SA', m: 5, topic: 'resist', q: 'Explain the equivalent resistance of resistors joined (a) in series and (b) in parallel, with diagrams.', sol: '<b>Figure</b>: three resistors in series and in parallel across a cell.' + FIG_SERPAR + '<br><b>(a) Series</b>: 1. The same current I flows through $R_1$, $R_2$, $R_3$ (charge cannot accumulate). 2. $V_1 = IR_1$, $V_2 = IR_2$, $V_3 = IR_3$. 3. $V = V_1 + V_2 + V_3 = I(R_1 + R_2 + R_3)$. 4. With $V = IR_s$: $R_s = R_1 + R_2 + R_3$, more than the largest resistance.<br><b>(b) Parallel</b>: 1. The same V is across each resistor. 2. $I = I_1 + I_2 + I_3$ (charge conservation). 3. $I_1 = \\frac{V}{R_1}$, $I_2 = \\frac{V}{R_2}$, $I_3 = \\frac{V}{R_3}$, so $I = V\\left(\\frac{1}{R_1} + \\frac{1}{R_2} + \\frac{1}{R_3}\\right)$. 4. With $I = \\frac{V}{R_p}$: $\\frac{1}{R_p} = \\frac{1}{R_1} + \\frac{1}{R_2} + \\frac{1}{R_3}$, less than the smallest resistance.' },
      { t: 'SA', m: 5, topic: 'cells', q: 'Explain the determination of the internal resistance of a cell using a voltmeter.', sol: '<b>Figure</b>: cell with a voltmeter across it, and a resistance R with key K.' + FIG_CELL + '<br>1. Connect a high-resistance voltmeter across the cell, and a known resistance R through a key K.<br>2. With K open, no current flows; the voltmeter reads the emf ε.<br>3. With K closed, current I flows through R; the voltmeter reads the terminal voltage $V = IR$ ... (1).<br>4. Inside the cell there is a drop Ir: $V = \\varepsilon - Ir$, so $Ir = \\varepsilon - V$ ... (2).<br>5. (2) ÷ (1): $\\frac{r}{R} = \\frac{\\varepsilon - V}{V}$, so $r = \\left(\\frac{\\varepsilon - V}{V}\\right)R$.<br>6. The power of the cell is $I\\varepsilon = I^2R + I^2r$; the part $I^2r$ is wasted as heat inside, so a good cell should have a small r. Repeat with different R and take the mean.' },
      { t: 'SA', m: 5, topic: 'kirch', q: 'State and explain Kirchhoff’s rules.', sol: '<b>First rule (current or junction rule)</b>: the algebraic sum of the currents meeting at any junction is zero, $\\sum I = 0$. Currents entering are taken positive, those leaving negative. Example: if $I_1$ and $I_2$ enter and $I_3$, $I_4$ leave, $I_1 + I_2 - I_3 - I_4 = 0$. It follows from the conservation of charge: charge cannot pile up at a junction.<br><b>Second rule (voltage or loop rule)</b>: in any closed loop of a circuit, the algebraic sum of the products of current and resistance equals the algebraic sum of the emfs, $\\sum IR = \\sum\\varepsilon$. It follows from the conservation of energy.<br><b>Sign convention</b>: going round the loop, an IR term is positive if you move along the current and negative against it; an emf is positive if you pass through the cell from its negative to its positive terminal, negative otherwise. The rule holds for steady currents.<br><b>Example</b>: a loop with emf ε and resistors $R_1$, $R_2$ carrying the same current I in the direction of travel gives $IR_1 + IR_2 = \\varepsilon$. (Draw a small loop with a cell and two resistors, marking the current direction.)' },
      { t: 'SA', m: 5, topic: 'kirch', q: 'Obtain the condition for bridge balance in Wheatstone’s bridge.', sol: '<b>Figure</b>: P on AB, Q on BC, R on AD, S on DC; galvanometer between B and D; cell between A and C.' + FIG_WB + '<br>1. Let the currents be $I_1$ (P), $I_3$ (Q), $I_2$ (R), $I_4$ (S) and $I_G$ (G, from B to D).<br>2. Junction rule at B: $I_1 - I_G - I_3 = 0$; at D: $I_2 + I_G - I_4 = 0$.<br>3. Loop ABDA: $I_1P + I_GG - I_2R = 0$.<br>4. Loop ABCDA: $I_1P + I_3Q - I_4S - I_2R = 0$.<br>5. At balance $I_G = 0$: $I_1 = I_3$, $I_2 = I_4$, and $I_1P = I_2R$ ... (1).<br>6. Then loop ABCDA gives $I_1Q = I_2S$ ... (2).<br>7. (1) ÷ (2): $\\frac{P}{Q} = \\frac{R}{S}$. This is the balance condition; B and D are then at the same potential, and the unknown S = QR/P.' },
      { t: 'SA', m: 5, topic: 'bridge', q: 'Explain the determination of an unknown resistance using a metre bridge.', sol: '<b>Figure</b>: metre bridge with P in gap G₁, Q in gap G₂, galvanometer to the jockey.' + FIG_MB + '<br>1. A metre bridge has a 1 m uniform manganin wire AB on a metre scale, fixed to thick copper strips with two gaps G₁ and G₂.<br>2. Put the unknown resistance P in G₁ and a known resistance Q (resistance box) in G₂. Join a cell and key across A and B, and a galvanometer between the middle strip and a jockey.<br>3. Slide the jockey to the point J where the galvanometer shows no deflection. Let $AJ = l_1$, $JB = l_2 = 100 - l_1$ (cm).<br>4. With r the resistance per unit length, AJ and JB have resistances $rl_1$ and $rl_2$; the circuit is a Wheatstone bridge, so $\\frac{P}{Q} = \\frac{rl_1}{rl_2} = \\frac{l_1}{l_2}$.<br>5. Hence $P = Q\\frac{l_1}{l_2}$.<br>6. Interchange P and Q, find the balance again and take the mean, to remove the error from end resistances.<br>7. Specific resistance of the wire used as P (length l, radius a): $\\rho = \\frac{P\\pi a^2}{l}$.' },
      { t: 'SA', m: 5, topic: 'bridge', q: 'How are the emfs of two cells compared using a potentiometer?', sol: '<b>Figure</b>: potentiometer with driver cell Bt, key, rheostat Rh; test cells through a DPDT switch, galvanometer G, high resistance HR and jockey J.' + FIG_POT + '<br>1. The primary circuit (Bt, key K, rheostat Rh) sends a steady current I through the uniform wire CD; r is its resistance per unit length.<br>2. The positive terminals of Bt, ε₁ and ε₂ are joined to C. Through a DPDT switch, either cell is joined via the galvanometer and HR to the jockey.<br>3. Principle: at balance the drop along CJ = l equals the emf, so $\\varepsilon = Irl$.<br>4. With cell 1 in circuit, find the balancing length $l_1$: $\\varepsilon_1 = Irl_1$.<br>5. With cell 2, find $l_2$: $\\varepsilon_2 = Irl_2$.<br>6. Dividing: $\\frac{\\varepsilon_1}{\\varepsilon_2} = \\frac{l_1}{l_2}$.<br>7. Repeat for different currents (by changing Rh) and take the mean. No current is drawn from the cells at balance, so the true emfs are compared.' }
    ],
    cards: [
      ['Define 1 ampere.', 'The current when 1 C of charge crosses a cross-section of a conductor in 1 s.'],
      ['Why is current a scalar?', 'Currents add algebraically at a junction, not by the vector law.'],
      ['Drift velocity formula', '$\\vec{v}_d = -\\frac{e\\tau}{m}\\vec{E}$; about 10⁻⁴ m s⁻¹ in a wire.'],
      ['Mobility', '$\\mu = \\frac{|v_d|}{E} = \\frac{e\\tau}{m}$, unit m² V⁻¹ s⁻¹.'],
      ['Microscopic current', '$I = neAv_d$; current density $J = nev_d$.'],
      ['Microscopic form of Ohm’s law', '$\\vec{J} = \\sigma\\vec{E}$, $\\sigma = \\frac{ne^2\\tau}{m}$.'],
      ['Resistance of a wire', '$R = \\frac{\\rho l}{A}$; stretched k times: $k^2R$.'],
      ['Colour code digits', 'Black 0, brown 1, red 2, orange 3, yellow 4, green 5, blue 6, violet 7, grey 8, white 9.'],
      ['Tolerance rings', 'Gold ±5%, silver ±10%, no ring ±20%.'],
      ['Series and parallel', '$R_s = R_1 + R_2 + R_3$; $\\frac{1}{R_p} = \\frac{1}{R_1} + \\frac{1}{R_2} + \\frac{1}{R_3}$.'],
      ['Resistance and temperature', '$R_T = R_0[1 + \\alpha(T - T_0)]$; α > 0 metals, α < 0 semiconductors.'],
      ['Superconductor', 'Zero resistance below $T_c$; Onnes, 1911, mercury at 4.2 K.'],
      ['Electric power', '$P = VI = I^2R = \\frac{V^2}{R}$; 1 kWh = 3.6 × 10⁶ J.'],
      ['Terminal voltage', '$V = \\varepsilon - Ir$; $r = \\left(\\frac{\\varepsilon - V}{V}\\right)R$.'],
      ['n cells in series / parallel', 'Series $\\frac{n\\varepsilon}{nr + R}$ (use when $r \\ll R$); parallel $\\frac{n\\varepsilon}{r + nR}$ (use when $R \\ll r$).'],
      ['Kirchhoff’s rules', 'Junction: $\\sum I = 0$ (charge). Loop: $\\sum IR = \\sum\\varepsilon$ (energy).'],
      ['Wheatstone bridge balance', '$\\frac{P}{Q} = \\frac{R}{S}$ when no current flows through G.'],
      ['Metre bridge', '$P = Q\\frac{l_1}{l_2}$; $\\rho = \\frac{P\\pi a^2}{l}$; interchange P and Q to cancel end resistance.'],
      ['Potentiometer', '$\\varepsilon \\propto l$; $\\frac{\\varepsilon_1}{\\varepsilon_2} = \\frac{l_1}{l_2}$; $r = R\\frac{l_1 - l_2}{l_2}$.'],
      ['Joule’s law', '$H = I^2Rt$; heater nichrome, fuse lead-tin, filament tungsten.'],
      ['Seebeck, Peltier, Thomson', 'Emf from hot and cold junctions; heat at junctions from current; pd and heat along one conductor.'],
      ['Thomson effect signs', 'Positive: Cu, Ag, Zn, Cd. Negative: Fe, Pt, Ni, Co, Hg.']
    ],
    exam: {
      intro: 'Current Electricity is one of the heaviest units of the +2 Physics paper. Expect a one-mark question or two, short definitions and statements, a numerical problem in Part III, and very often a 5-mark derivation or experiment with a circuit diagram.',
      steps: [
        'Learn the eight long answers of the unit as numbered steps with their figures: microscopic model and J = σE, V = IR from it, series and parallel, internal resistance by voltmeter, Kirchhoff’s rules, Wheatstone bridge, metre bridge, comparison of emfs.',
        'Draw each circuit from memory: the cell with internal resistance, the bridge with P, Q, R, S and G, the metre bridge with gaps G₁ and G₂, and the potentiometer with primary and secondary circuits.',
        'Make a one-page list of statements to write word for word: Ohm’s law, Joule’s law, both Kirchhoff rules, the principle of the potentiometer, and the three thermoelectric effects.',
        'Practise the problem types in the labs: drift velocity, stretched wires, colour code, R at a new temperature, cells in series and parallel, bridges and balancing lengths.',
        'In the last week, solve one two-loop Kirchhoff problem a day and check every sign.'
      ],
      present: [
        'Start a numerical answer with the formula, then substitute with units, then box the answer with its unit.',
        'In a derivation, number the steps and label the equations (1), (2) so you can write “dividing (2) by (1)”.',
        'Draw circuit diagrams with a pencil and a scale: mark the + terminal, the current direction and every label used in the steps.',
        'For a sign that comes out negative in a Kirchhoff problem, write one line saying the current flows the other way.'
      ],
      traps: [
        'Converting mm² to m² (× 10⁻⁶) in drift velocity and resistivity problems.',
        'Writing $l_2$ from the wrong end in a metre bridge, or turning $\\frac{\\varepsilon_1}{\\varepsilon_2} = \\frac{l_1}{l_2}$ upside down.',
        'Forgetting the k² factor when a wire is stretched.',
        'Using the higher-watt bulb as the brighter one in a series circuit.',
        'Mixing up which metals show the positive and negative Thomson effect.'
      ],
      plan: [
        ['Week 1', 'Current, drift velocity, the microscopic model and Ohm’s law; resistivity, colour code, series and parallel.'],
        ['Week 2', 'Temperature dependence, power, cells and internal resistance, cells in series and parallel.'],
        ['Week 3', 'Kirchhoff’s rules, Wheatstone’s bridge, metre bridge and potentiometer, with all diagrams.'],
        ['Week 4', 'Joule heating and thermoelectric effects; then all practice questions, the labs and the formula sheet.']
      ]
    }
  };
})();
