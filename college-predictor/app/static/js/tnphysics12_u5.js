/* Physics Studio (TN Class 12), Unit 5: Electromagnetic Waves (Volume 1). Data for tnphysics12_core.js. */
(function () {
  'use strict';
  var SUP = { '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹', '-': '⁻' };
  function fm(x, d) { var p = Math.pow(10, d == null ? 2 : d), v = Math.round(x * p) / p; if (v === 0) v = 0; return String(v).replace('-', '−'); }
  function sup(n) { return String(n).split('').map(function (c) { return SUP[c] || c; }).join(''); }
  function sci(x, d) { if (x === 0) return '0'; var e = Math.floor(Math.log(Math.abs(x)) / Math.LN10), m = x / Math.pow(10, e); if (Math.abs(+m.toFixed(d == null ? 2 : d)) >= 10) { m /= 10; e += 1; } return e === 0 ? fm(m, d == null ? 2 : d) : fm(m, d == null ? 2 : d) + ' × 10' + sup(e); }
  function sig(x, n) { return +x.toPrecision(n); }
  var EPS0 = 8.854e-12, C = 3e8, ME = 9.11e-31, QE = 1.6e-19;

  /* which band of the spectrum a frequency falls in, using the frequency ranges of section 5.2.3 */
  function band(f) {
    if (f < 1e9) return 'radio waves';
    if (f < 1e11) return 'microwaves';
    if (f < 4e14) return 'infrared';
    if (f < 8e14) return 'visible light';
    if (f < 1e17) return 'ultraviolet';
    if (f < 1e18) return 'X-rays';
    if (f <= 1e19) return 'X-rays or gamma rays (the two ranges overlap here)';
    return 'gamma rays';
  }
  function lenStr(m) {
    if (m >= 1000) return fm(m / 1000, 2) + ' km';
    if (m >= 1) return fm(m, 2) + ' m';
    if (m >= 0.01) return fm(m * 100, 2) + ' cm';
    if (m >= 1e-3) return fm(m * 1000, 2) + ' mm';
    if (m >= 1e-6) return fm(m * 1e6, 2) + ' µm';
    if (m >= 1e-9) return fm(m * 1e9, 2) + ' nm';
    return sci(m, 2) + ' m';
  }

  /* drawing helpers (brand palette) */
  var INK = '#0E1B3D', NAVY = '#0E3A8A', OR = '#FF6B0A', MUT = '#5A6278', GRN = '#1F8B5C', RED = '#C23A3A';
  var F = 'font-family="Plus Jakarta Sans, sans-serif"';
  function frame(w, h) { return '<svg viewBox="0 0 ' + w + ' ' + h + '" xmlns="http://www.w3.org/2000/svg" ' + F + ' font-size="12"><rect x="1" y="1" width="' + (w - 2) + '" height="' + (h - 2) + '" rx="12" fill="#FBF7EE" stroke="#E8DFC8"/>'; }
  function ln(x1, y1, x2, y2, c, w, dash) { return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + (c || INK) + '" stroke-width="' + (w || 2) + '"' + (dash ? ' stroke-dasharray="' + dash + '"' : '') + '/>'; }
  function tx(x, y, s, o) { o = o || {}; return '<text x="' + x + '" y="' + y + '"' + (o.mid ? ' text-anchor="middle"' : '') + (o.end ? ' text-anchor="end"' : '') + (o.b ? ' font-weight="700"' : '') + ' fill="' + (o.c || INK) + '"' + (o.fs ? ' font-size="' + o.fs + '"' : '') + '>' + s + '</text>'; }
  function sb(s) { return '<tspan font-size="9" dy="3">' + s + '</tspan><tspan dy="-3">\u200B</tspan>'; }
  function arr(x1, y1, x2, y2, c, w) {
    var a = Math.atan2(y2 - y1, x2 - x1), h = 8, p1 = (x2 - h * Math.cos(a - 0.45)).toFixed(1) + ',' + (y2 - h * Math.sin(a - 0.45)).toFixed(1), p2 = (x2 - h * Math.cos(a + 0.45)).toFixed(1) + ',' + (y2 - h * Math.sin(a + 0.45)).toFixed(1);
    return ln(x1, y1, x2, y2, c, w) + '<polygon points="' + x2 + ',' + y2 + ' ' + p1 + ' ' + p2 + '" fill="' + (c || INK) + '"/>';
  }
  function loop(cx, cy, rx, ry, c, dir) {   /* an elliptical loop with an arrowhead on its near (lower) side; dir 1 points right, −1 left */
    var x = cx, y = cy + ry, d = dir || 1;
    return '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + rx + '" ry="' + ry + '" fill="none" stroke="' + c + '" stroke-width="2.2"/>' +
      '<polygon points="' + (x + 7 * d) + ',' + y + ' ' + (x - 3 * d) + ',' + (y - 6) + ' ' + (x - 3 * d) + ',' + (y + 6) + '" fill="' + c + '"/>';
  }
  function wavePath(x0, x1, y0, amp, lam, dx, dy) {   /* points of amp·sin along a line from x0 to x1; (dx, dy) is the direction the field points */
    var p = [];
    for (var x = x0; x <= x1 + 0.01; x += 4) { var s = amp * Math.sin(2 * Math.PI * (x - x0) / lam); p.push((x + s * dx).toFixed(1) + ',' + (y0 + s * dy).toFixed(1)); }
    return p.join(' ');
  }

  /* 1. Faraday and Maxwell induction, side by side */
  var FIG_IND = (function () {
    var s = frame(560, 280);
    s += tx(140, 26, 'Faraday: changing B makes E', { mid: 1, b: 1, c: NAVY, fs: 13 }) + tx(420, 26, 'Maxwell: changing E makes B', { mid: 1, b: 1, c: NAVY, fs: 13 });
    [100, 125, 155, 180].forEach(function (x) { s += arr(x, 230, x, 62, NAVY, 2); });
    s += loop(140, 150, 82, 22, OR, -1);
    s += tx(140, 252, 'B through the loop is increasing', { mid: 1, c: NAVY }) + tx(226, 128, 'induced E', { c: OR, b: 1 });
    s += tx(140, 272, '∮E·dl = −dΦ' + sb('B') + '/dt', { mid: 1, b: 1 });
    s += ln(360, 66, 480, 66, INK, 5) + ln(360, 226, 480, 226, INK, 5) + tx(492, 70, '+q', { b: 1 }) + tx(492, 230, '−q', { b: 1 });
    [380, 405, 435, 460].forEach(function (x) { s += arr(x, 72, x, 218, OR, 2); });
    s += loop(420, 150, 82, 22, NAVY, -1);
    s += tx(420, 252, 'E between the plates is increasing', { mid: 1, c: OR }) + tx(336, 186, 'induced B', { c: NAVY, b: 1, end: 1 });
    s += tx(420, 272, '∮B·dl = μ₀ε₀ dΦ' + sb('E') + '/dt', { mid: 1, b: 1 });
    return s + '</svg>';
  })();

  /* 2. charging capacitor with the two surfaces S1 and S2 */
  var FIG_CAP = (function () {
    var s = frame(560, 300), y = 150;
    s += ln(20, y, 270, y) + ln(310, y, 540, y);
    s += ln(270, 80, 270, 220, INK, 5) + ln(310, 80, 310, 220, INK, 5) + tx(270, 70, '+q', { mid: 1, b: 1 }) + tx(310, 70, '−q', { mid: 1, b: 1 });
    [100, 130, 170, 200].forEach(function (yy) { s += arr(274, yy, 304, yy, OR, 1.6); });
    s += arr(40, y, 90, y, NAVY, 2.5) + tx(48, 140, 'i', { b: 1, c: NAVY, fs: 14 }) + tx(57, 143, 'c', { c: NAVY, fs: 10 });
    s += arr(480, y, 530, y, NAVY, 2.5) + tx(488, 140, 'i', { b: 1, c: NAVY, fs: 14 }) + tx(497, 143, 'c', { c: NAVY, fs: 10 });
    s += '<ellipse cx="160" cy="150" rx="13" ry="52" fill="rgba(14,58,138,.10)" stroke="' + NAVY + '" stroke-width="2.2"/>';
    s += '<path d="M160 98 C 235 60, 295 70, 290 150 C 295 230, 235 240, 160 202" fill="rgba(255,107,10,.08)" stroke="' + OR + '" stroke-width="2" stroke-dasharray="6 4"/>';
    s += tx(160, 86, 'loop l', { mid: 1, b: 1, c: NAVY }) + tx(100, 228, 'flat surface S₁:', { mid: 1, b: 1, c: NAVY }) + tx(100, 244, 'cut by the wire, i' + sb('c') + ' flows', { mid: 1, c: NAVY });
    s += tx(300, 258, 'balloon surface S₂: passes between', { mid: 1, b: 1, c: OR }) + tx(300, 274, 'the plates, no conduction current', { mid: 1, c: OR });
    s += tx(380, 110, 'E changes as q builds up:', { b: 1, c: OR }) + tx(380, 126, 'displacement current i' + sb('d'), { c: OR });
    s += tx(20, 290, 'Same boundary loop, two surfaces: Ampère gives μ₀i' + sb('c') + ' for S₁ but 0 for S₂ unless i' + sb('d') + ' is added.', { c: MUT, fs: 11 });
    return s + '</svg>';
  })();

  /* 3. Maxwell's four equations as four small pictures */
  var FIG_MAX = (function () {
    var s = frame(560, 320), cells = [[20, 20], [290, 20], [20, 170], [290, 170]];
    cells.forEach(function (c) { s += '<rect x="' + c[0] + '" y="' + c[1] + '" width="250" height="135" rx="10" fill="#fff" stroke="#E8DFC8"/>'; });
    /* Gauss, electricity */
    s += '<circle cx="85" cy="85" r="40" fill="none" stroke="' + MUT + '" stroke-width="1.5" stroke-dasharray="5 4"/><circle cx="85" cy="85" r="9" fill="' + OR + '"/>' + tx(85, 89, '+', { mid: 1, b: 1, c: '#fff' });
    [0, 1, 2, 3, 4, 5, 6, 7].forEach(function (k) { var a = k * Math.PI / 4; s += arr(85 + 12 * Math.cos(a), 85 + 12 * Math.sin(a), 85 + 52 * Math.cos(a), 85 + 52 * Math.sin(a), OR, 1.4); });
    s += tx(150, 60, '1. Gauss (electric)', { b: 1, c: NAVY }) + tx(150, 82, '∮E·dA = Q/ε₀', { b: 1 }) + tx(150, 102, 'lines start on +,', { c: MUT, fs: 11 }) + tx(150, 116, 'end on − charges', { c: MUT, fs: 11 });
    /* Gauss, magnetism */
    s += '<rect x="315" y="78" width="70" height="16" fill="' + RED + '"/><rect x="350" y="78" width="35" height="16" fill="' + NAVY + '"/>' + tx(330, 90, 'N', { mid: 1, b: 1, c: '#fff', fs: 11 }) + tx(368, 90, 'S', { mid: 1, b: 1, c: '#fff', fs: 11 });
    s += '<ellipse cx="350" cy="86" rx="48" ry="28" fill="none" stroke="' + NAVY + '" stroke-width="1.5"/><ellipse cx="350" cy="86" rx="62" ry="44" fill="none" stroke="' + NAVY + '" stroke-width="1.5"/>';
    s += '<circle cx="320" cy="86" r="22" fill="none" stroke="' + MUT + '" stroke-width="1.5" stroke-dasharray="5 4"/>';
    s += tx(418, 60, '2. Gauss (magnetic)', { b: 1, c: NAVY }) + tx(418, 82, '∮B·dA = 0', { b: 1 }) + tx(418, 102, 'lines are closed:', { c: MUT, fs: 11 }) + tx(418, 116, 'no monopole', { c: MUT, fs: 11 });
    /* Faraday */
    [55, 75, 95, 115].forEach(function (x) { s += arr(x, 290, x, 192, NAVY, 1.6); });
    s += loop(85, 245, 48, 13, OR, -1);
    s += tx(150, 210, '3. Faraday', { b: 1, c: NAVY }) + tx(150, 232, '∮E·dl = −dΦ' + sb('B') + '/dt', { b: 1 }) + tx(150, 252, 'changing B gives', { c: MUT, fs: 11 }) + tx(150, 266, 'a circulating E', { c: MUT, fs: 11 });
    /* Ampere-Maxwell */
    s += arr(340, 295, 340, 190, INK, 2.5) + tx(348, 200, 'i' + sb('c'), { b: 1 });
    s += loop(340, 250, 34, 10, NAVY, 1) + loop(340, 225, 24, 7, NAVY, 1);
    s += tx(395, 210, '4. Ampère–Maxwell', { b: 1, c: NAVY }) + tx(395, 230, '∮B·dl = μ₀i' + sb('c'), { b: 1 }) + tx(405, 247, '+ μ₀ε₀ dΦ' + sb('E') + '/dt', { b: 1 }) + tx(395, 268, 'current and changing E', { c: MUT, fs: 11 }) + tx(395, 282, 'both make B', { c: MUT, fs: 11 });
    return s + '</svg>';
  })();

  /* 4. Hertz's apparatus */
  var FIG_HERTZ = (function () {
    var s = frame(560, 280), y = 100;
    s += '<circle cx="50" cy="' + y + '" r="18" fill="#dfe6f3" stroke="' + NAVY + '" stroke-width="2"/>' + ln(68, y, 120, y, NAVY, 3) + '<circle cx="126" cy="' + y + '" r="6" fill="#dfe6f3" stroke="' + NAVY + '" stroke-width="2"/>';
    s += '<circle cx="154" cy="' + y + '" r="6" fill="#dfe6f3" stroke="' + NAVY + '" stroke-width="2"/>' + ln(160, y, 212, y, NAVY, 3) + '<circle cx="230" cy="' + y + '" r="18" fill="#dfe6f3" stroke="' + NAVY + '" stroke-width="2"/>';
    s += '<polyline points="132,94 137,104 141,95 145,105 148,100" fill="none" stroke="' + OR + '" stroke-width="2"/>';
    s += tx(140, 74, 'spark gap', { mid: 1, b: 1, c: OR }) + tx(50, 70, 'large sphere', { mid: 1, c: MUT, fs: 11 }) + tx(230, 70, 'large sphere', { mid: 1, c: MUT, fs: 11 });
    s += ln(95, y, 95, 200) + ln(185, y, 185, 200) + '<rect x="70" y="200" width="140" height="40" rx="6" fill="#fff" stroke="' + INK + '" stroke-width="2"/>';
    [85, 100, 115, 130, 145, 160, 175, 190].forEach(function (x) { s += '<path d="M' + x + ' 206 q 7 14 0 28" fill="none" stroke="' + OR + '" stroke-width="1.5"/>'; });
    s += tx(140, 260, 'induction coil (very high emf)', { mid: 1, b: 1 });
    [0, 1, 2].forEach(function (k) { s += '<path d="M' + (275 + k * 30) + ' 60 q 22 40 0 80" fill="none" stroke="' + OR + '" stroke-width="2"/>'; });
    s += tx(310, 160, 'EM waves', { mid: 1, b: 1, c: OR });
    s += '<path d="M 456 140 A 44 44 0 1 1 476 140" fill="none" stroke="' + NAVY + '" stroke-width="3"/>' + '<circle cx="456" cy="141" r="5" fill="#dfe6f3" stroke="' + NAVY + '" stroke-width="2"/><circle cx="476" cy="141" r="5" fill="#dfe6f3" stroke="' + NAVY + '" stroke-width="2"/>';
    s += '<polyline points="460,138 464,146 468,137 472,144" fill="none" stroke="' + OR + '" stroke-width="1.8"/>';
    s += tx(466, 38, 'ring receiver', { mid: 1, b: 1, c: NAVY }) + tx(466, 172, 'small spark across the gap', { mid: 1, c: OR, fs: 11 });
    s += tx(250, 218, 'Turn the ring through 90°: the spark stops,', { c: MUT }) + tx(250, 234, 'so the waves are transverse.', { c: MUT }) + tx(250, 258, 'Hertz (1888) found their speed = speed of light.', { c: MUT });
    return s + '</svg>';
  })();

  /* 5. plane EM wave: E along x, B along y, travelling along z */
  var FIG_WAVE = (function () {
    var s = frame(580, 300), y0 = 160, x0 = 70, x1 = 510, lam = 220;
    s += arr(30, y0, 555, y0, INK, 2) + tx(548, y0 + 22, 'z', { b: 1, fs: 14 }) + tx(470, y0 + 40, 'direction of travel, speed c', { mid: 1, c: MUT });
    s += arr(x0, y0, x0, 40, OR, 2) + tx(x0 - 12, 44, 'x', { b: 1, fs: 14, c: OR });
    s += arr(x0, y0, x0 - 50, y0 + 75, NAVY, 2) + tx(x0 - 62, y0 + 92, 'y', { b: 1, fs: 14, c: NAVY });
    for (var x = x0; x <= x1; x += 13.75) { var e = 85 * Math.sin(2 * Math.PI * (x - x0) / lam); s += ln(x, y0, x, (y0 - e).toFixed(1), OR, 1, null); }
    s += '<polyline points="' + wavePath(x0, x1, y0, 85, lam, 0, -1) + '" fill="none" stroke="' + OR + '" stroke-width="2.5"/>';
    s += '<polyline points="' + wavePath(x0, x1, y0, 70, lam, -0.55, 0.83) + '" fill="none" stroke="' + NAVY + '" stroke-width="2.5"/>';
    s += tx(140, 62, 'E', { b: 1, c: OR, fs: 14 }) + tx(160, 62, '= E₀ sin(kz − ωt)', { c: OR });
    s += tx(110, 262, 'B', { b: 1, c: NAVY, fs: 14 }) + tx(130, 262, '= B₀ sin(kz − ωt)', { c: NAVY });
    s += ln(125, 30, 345, 30, MUT, 1.2) + ln(125, 24, 125, 36, MUT, 1.2) + ln(345, 24, 345, 36, MUT, 1.2) + tx(235, 22, 'wavelength λ', { mid: 1, c: MUT });
    s += tx(318, 270, 'E and B are in phase, at right angles to', { c: MUT }) + tx(318, 286, 'each other and to z. E₀/B₀ = c.', { c: MUT });
    return s + '</svg>';
  })();

  /* 6. the electromagnetic spectrum with the book's frequency boundaries */
  var FIG_SPEC = (function () {
    var s = frame(600, 250), y = 80, hgt = 52;
    s += '<defs><linearGradient id="u5vis" x1="0" x2="1"><stop offset="0" stop-color="#d7263d"/><stop offset=".25" stop-color="#f49d37"/><stop offset=".45" stop-color="#f6e04b"/><stop offset=".65" stop-color="#3bb273"/><stop offset=".85" stop-color="#2e86de"/><stop offset="1" stop-color="#7b2cbf"/></linearGradient></defs>';
    var B = [['Radio', 20, 110, '#dfe6f3'], ['Micro-', 110, 180, '#e6ecf7'], ['Infrared', 180, 270, '#fbe3d3'], ['', 270, 300, 'url(#u5vis)'], ['Ultra-', 300, 390, '#ece3f6'], ['X-rays', 390, 480, '#e3eef1'], ['Gamma', 480, 580, '#e8e8ee']];
    B.forEach(function (b) { s += '<rect x="' + b[1] + '" y="' + y + '" width="' + (b[2] - b[1]) + '" height="' + hgt + '" fill="' + b[3] + '" stroke="' + INK + '" stroke-width="1.2"/>'; if (b[0]) s += tx((b[1] + b[2]) / 2, y + 24, b[0], { mid: 1, b: 1, fs: 12 }); });
    s += tx(145, y + 40, 'waves', { mid: 1, b: 1 }) + tx(345, y + 40, 'violet', { mid: 1, b: 1 }) + tx(65, y + 40, 'waves', { mid: 1, b: 1 }) + tx(530, y + 40, 'rays', { mid: 1, b: 1 });
    s += tx(285, y - 8, 'visible', { mid: 1, b: 1, c: NAVY });
    [[110, '10⁹'], [180, '10¹¹'], [270, '4×10¹⁴'], [300, '8×10¹⁴'], [390, '10¹⁷'], [480, '10¹⁸ to 10¹⁹']].forEach(function (p, i) { s += ln(p[0], y + hgt, p[0], y + hgt + 10, INK, 1.2) + tx(p[0], y + hgt + 24 + (i === 3 ? 14 : 0), p[1], { mid: 1, fs: 11 }); });
    s += tx(20, y + hgt + 24, 'Hz:', { b: 1, fs: 11 });
    s += arr(60, 200, 560, 200, OR, 2) + tx(310, 194, 'frequency and energy increase', { mid: 1, b: 1, c: OR });
    s += arr(560, 226, 60, 226, NAVY, 2) + tx(310, 242, 'wavelength increases', { mid: 1, b: 1, c: NAVY });
    s += tx(20, 40, 'All bands travel at c = 3 × 10⁸ m s⁻¹ in vacuum and obey c = fλ.', { c: MUT });
    s += tx(20, 58, 'X-ray and gamma ranges overlap: they differ in source.', { c: MUT });
    return s + '</svg>';
  })();

  /* 7. types of spectra */
  var FIG_SPECTRA = (function () {
    var s = frame(580, 300), X = 190, W = 370, H = 34;
    s += '<defs><linearGradient id="u5rb" x1="0" x2="1"><stop offset="0" stop-color="#7b2cbf"/><stop offset=".18" stop-color="#2e86de"/><stop offset=".4" stop-color="#3bb273"/><stop offset=".58" stop-color="#f6e04b"/><stop offset=".75" stop-color="#f49d37"/><stop offset="1" stop-color="#d7263d"/></linearGradient></defs>';
    var rows = [[44, 'Continuous emission', 'filament bulb, carbon arc'], [102, 'Line emission', 'excited atoms (hydrogen)'], [160, 'Band emission', 'excited molecules (ammonia)'], [218, 'Line absorption', 'arc light through sodium vapour']];
    rows.forEach(function (r) { s += tx(20, r[0] + 16, r[1], { b: 1, c: NAVY }) + tx(20, r[0] + 31, r[2], { c: MUT, fs: 11 }); });
    s += '<rect x="' + X + '" y="44" width="' + W + '" height="' + H + '" fill="url(#u5rb)" stroke="' + INK + '"/>';
    s += '<rect x="' + X + '" y="102" width="' + W + '" height="' + H + '" fill="#111" stroke="' + INK + '"/>';
    [[0.13, '#7b2cbf'], [0.22, '#2e86de'], [0.39, '#3bb273'], [0.86, '#d7263d']].forEach(function (p) { s += '<rect x="' + (X + p[0] * W).toFixed(1) + '" y="102" width="4" height="' + H + '" fill="' + p[1] + '"/>'; });
    s += '<rect x="' + X + '" y="160" width="' + W + '" height="' + H + '" fill="#111" stroke="' + INK + '"/>';
    [0.18, 0.46, 0.74].forEach(function (b0) { for (var k = 0; k < 9; k++) s += '<rect x="' + (X + (b0 + k * 0.011) * W).toFixed(1) + '" y="160" width="2.4" height="' + H + '" fill="#f6e04b" opacity="' + (1 - k * 0.1).toFixed(2) + '"/>'; });
    s += '<rect x="' + X + '" y="218" width="' + W + '" height="' + H + '" fill="url(#u5rb)" stroke="' + INK + '"/>';
    [0.585, 0.595].forEach(function (p) { s += '<rect x="' + (X + p * W).toFixed(1) + '" y="218" width="2.5" height="' + H + '" fill="#111"/>'; });
    s += tx(X + 0.59 * W, 268, 'two dark lines in the yellow', { mid: 1, c: INK, fs: 11 });
    s += tx(X, 38, 'violet', { c: MUT, fs: 11 }) + tx(X + W, 38, 'red', { end: 1, c: MUT, fs: 11 }) + tx(20, 290, 'Sharp edge, fading band: band spectra', { c: MUT, fs: 11 });
    return s + '</svg>';
  })();

  window.TP12 = {
    id: 'u5', name: 'TN Class 12 Physics',
    lead: 'This unit closes the electricity and magnetism half of Volume 1. Maxwell noticed that Ampère’s law breaks down for a charging capacitor, fixed it with the displacement current, and his four equations then predicted waves of electric and magnetic field travelling at the speed of light. Learn the displacement current argument and the four equations thoroughly (they are the long answers), then the properties of the waves, and finally the spectrum band by band and the types of spectra, which give many sure one-mark and short answers.',
    path: [
      ['Faraday and Maxwell induction', 'Write Faraday’s law and Maxwell’s law of induction side by side and say in words what each one does: a changing B makes E, a changing E makes B.'],
      ['Displacement current', 'Draw the charging capacitor with surfaces S₁ and S₂, show the inconsistency, and derive $i_d = \\varepsilon_0 \\frac{d\\Phi_E}{dt}$ and the Ampère–Maxwell law until you can do it without notes. Work the displacement current lab.'],
      ['Maxwell’s four equations', 'Write the four equations in integral form, name each, and give the one-line meaning of each.'],
      ['Production and properties', 'Learn how accelerated charges radiate, Hertz’s experiment, and the properties list: speed, E₀/B₀ = c, refractive index, momentum U/c and 2U/c. Practise in the wave calculator.'],
      ['Spectrum and spectra', 'Learn the seven bands in order with their sources and uses, then emission and absorption spectra and Fraunhofer lines. Use the two sorting labs.'],
      ['Practise and revise', 'Answer every practice question on paper, especially the 5-mark ones, then go through the memory cards.']
    ],
    cold: [
      ['Displacement current', '$i_d = \\varepsilon_0 \\frac{d\\Phi_E}{dt}$: the “current” of a changing electric flux, for example between the plates of a charging capacitor. It is zero when nothing changes.'],
      ['Ampère–Maxwell law', '$\\oint \\vec{B}\\cdot d\\vec{l} = \\mu_0 i_c + \\mu_0\\varepsilon_0 \\frac{d\\Phi_E}{dt}$: conduction current and changing electric flux both produce a magnetic field.'],
      ['Maxwell’s four equations', 'Gauss (electric), Gauss (magnetic, $\\oint \\vec{B}\\cdot d\\vec{A} = 0$), Faraday, Ampère–Maxwell. Together they explain all of electricity, magnetism and light.'],
      ['Speed of EM waves', '$c = \\frac{1}{\\sqrt{\\mu_0\\varepsilon_0}} = 3\\times10^{8}\\,\\text{m s}^{-1}$ in vacuum; in a medium $n = \\frac{c}{v} = \\sqrt{\\varepsilon_r\\mu_r}$.'],
      ['Field relation and momentum', '$\\frac{E_0}{B_0} = c$ in vacuum. Energy U absorbed gives momentum $\\frac{U}{c}$; totally reflected gives $\\frac{2U}{c}$.'],
      ['The spectrum, low to high frequency', 'Radio, microwave, infrared, visible, ultraviolet, X-rays, gamma rays. Emission and absorption spectra are each continuous, line or band.']
    ],
    topics: [
      {
        id: 'induct', icon: '🔄', name: 'Faraday’s law and Maxwell’s law of induction', sec: '5.1 and the start of 5.1.1',
        idea: '<p>Light, radio, X-rays and microwaves are all <b>electromagnetic (EM) waves</b>: travelling patterns of electric and magnetic field that move at about $3\\times10^{8}\\,\\text{m s}^{-1}$ in vacuum. To see where they come from, start with two ways a field can make the other one.</p><p><b>Faraday’s law</b> (Unit 4) says a <b>changing magnetic flux produces an electric field</b>. Around any closed loop, $\\oint \\vec{E}\\cdot d\\vec{l} = -\\frac{d\\Phi_B}{dt}$, where $\\Phi_B = \\int \\vec{B}\\cdot d\\vec{A}$ is the magnetic flux through the loop. The line integral of E is the induced emf; the minus sign is Lenz’s law.</p><p>Maxwell asked whether nature works the other way too, and showed that it does. <b>Maxwell’s law of induction</b>: a <b>changing electric flux produces a magnetic field</b> along a closed loop around it, $\\oint \\vec{B}\\cdot d\\vec{l} = \\mu_0\\varepsilon_0 \\frac{d\\Phi_E}{dt}$, with $\\Phi_E = \\int \\vec{E}\\cdot d\\vec{A}$.</p><p>The two laws feed each other: a changing E makes a changing B, which makes a changing E, and so on. This chain, moving out through empty space, is an electromagnetic wave.</p>',
        fig: FIG_IND, cap: 'Left: an increasing magnetic field through a loop drives an electric field round it (Faraday). Right: an increasing electric field between capacitor plates produces a magnetic field round it (Maxwell).',
        f: [
          ['Faraday’s law', '$\\oint \\vec{E}\\cdot d\\vec{l} = -\\frac{d\\Phi_B}{dt}$: a changing magnetic flux induces an electric field (an emf) round the loop'],
          ['Magnetic flux', '$\\Phi_B = \\int \\vec{B}\\cdot d\\vec{A}$, unit weber (Wb) = T m²'],
          ['Maxwell’s law of induction', '$\\oint \\vec{B}\\cdot d\\vec{l} = \\mu_0\\varepsilon_0 \\frac{d\\Phi_E}{dt}$: a changing electric flux induces a magnetic field'],
          ['Electric flux', '$\\Phi_E = \\int \\vec{E}\\cdot d\\vec{A}$, unit N m² C⁻¹ (or V m)'],
          ['$\\mu_0\\varepsilon_0$', '$4\\pi\\times10^{-7}\\times 8.854\\times10^{-12} = 1.11\\times10^{-17}\\,\\text{s}^2\\,\\text{m}^{-2}$, which equals $\\frac{1}{c^2}$']
        ],
        ex: [
          ['A circular loop of area 0.02 m² lies at right angles to a uniform magnetic field that rises steadily from 0.1 T to 0.5 T in 0.2 s. Find the magnitude of $\\oint \\vec{E}\\cdot d\\vec{l}$ round the loop and the induced electric field on the loop.', 'Rate of change of flux: $\\frac{d\\Phi_B}{dt} = A\\frac{\\Delta B}{\\Delta t} = 0.02\\times\\frac{0.4}{0.2} = 0.04\\,\\text{Wb s}^{-1}$.<br>So $|\\oint \\vec{E}\\cdot d\\vec{l}| = 0.04\\,\\text{V}$.<br>Radius: $r = \\sqrt{A/\\pi} = \\sqrt{0.02/\\pi} = 0.0798\\,\\text{m}$. By symmetry E is the same all round: $E\\times 2\\pi r = 0.04$.<br>$E = \\frac{0.04}{2\\pi\\times0.0798} = $ <b>0.080 V m⁻¹</b>.'],
          ['The electric flux through a loop is changing at $3\\times10^{12}\\,\\text{V m s}^{-1}$. Find $\\oint \\vec{B}\\cdot d\\vec{l}$ round the loop.', '$\\oint \\vec{B}\\cdot d\\vec{l} = \\mu_0\\varepsilon_0\\frac{d\\Phi_E}{dt}$<br>$= 4\\pi\\times10^{-7}\\times8.854\\times10^{-12}\\times3\\times10^{12}$<br>$= 1.113\\times10^{-17}\\times3\\times10^{12} = $ <b>3.34 × 10⁻⁵ T m</b>.']
        ],
        rules: [['A changing field makes the other field; a steady one does not.', 'A steady B through a loop induces no E, and a steady E induces no B. Only the rate of change matters.'], ['The factor $\\mu_0\\varepsilon_0$ is tiny.', 'That is why the magnetic effect of a changing E field was never noticed in ordinary experiments; Maxwell found it by reasoning, not by measurement.']],
        hooks: [['Faraday: B changes, E circles. Maxwell: E changes, B circles.', 'The two laws are mirror images; together they keep an EM wave going.'], ['Minus for Faraday only', 'The minus sign (Lenz) sits in Faraday’s law; Maxwell’s induction term has no minus sign.']],
        mist: ['Copying equation 5.2 exactly as the textbook prints it. The book shows Maxwell’s law of induction with a minus sign and without $\\mu_0\\varepsilon_0$, as $\\oint \\vec{B}\\cdot d\\vec{l} = -\\frac{d\\Phi_E}{dt}$. That is a misprint: the two sides do not even have the same unit, and it disagrees with the book’s own Ampère–Maxwell law (equation 5.6), whose displacement term is $+\\mu_0\\varepsilon_0\\frac{d\\Phi_E}{dt}$. In the exam write $\\oint \\vec{B}\\cdot d\\vec{l} = \\mu_0\\varepsilon_0\\frac{d\\Phi_E}{dt}$, with no minus sign; the minus sign belongs to Faraday’s law only.', 'Saying a steady magnetic field induces an electric field. Only a changing flux does.', 'Mixing up the fields: in Faraday’s law the flux is magnetic and the line integral is of E; in Maxwell’s law it is the other way round.'],
        board: 'Usually a one-mark question (which law says a changing electric flux produces a magnetic field?) or part of the 3-mark and 5-mark answers on displacement current and Maxwell’s equations.',
        ask: ['1 mark: a changing electric flux produces ...', '2 marks: state Maxwell’s law of induction', '3 marks: compare Faraday’s law and Maxwell’s law of induction'],
        lab: 'maxorder'
      },
      {
        id: 'disp', icon: '⚡', name: 'Displacement current and Maxwell’s correction to Ampère’s law', sec: '5.1.1',
        idea: '<p><b>Ampère’s circuital law</b> (Unit 3) says $\\oint \\vec{B}\\cdot d\\vec{l} = \\mu_0 i_c$, where $i_c$ is the <b>conduction current</b> through any surface bounded by the loop. Maxwell tested it on a <b>capacitor being charged</b> and found a contradiction.</p><p>Take a loop round the wire leading to one plate. Surface <b>S₁</b> (flat) is crossed by the wire, so the law gives $\\mu_0 i_c$. Surface <b>S₂</b> (a balloon) has the same boundary but passes <b>between the plates</b>, where no charge flows, so the law gives zero. The same loop cannot have two values of $\\oint \\vec{B}\\cdot d\\vec{l}$, so the law is incomplete.</p><p>Maxwell’s fix: while the capacitor charges, the <b>electric field between the plates changes</b>. This changing electric flux acts like a current, the <b>displacement current</b> $i_d = \\varepsilon_0 \\frac{d\\Phi_E}{dt}$. It equals the conduction current in the wire, so both surfaces now give the same answer. The corrected law is the <b>Ampère–Maxwell law</b>: $\\oint \\vec{B}\\cdot d\\vec{l} = \\mu_0(i_c + i_d)$.</p><ul><li>Displacement current exists wherever the electric flux changes with time, even in empty space, where $i_c = 0$. This is what lets EM waves cross a vacuum.</li><li>It is <b>zero for a steady (dc) situation</b>: once the capacitor is fully charged, E stops changing and $i_d = 0$.</li><li>The name is historical: nothing is actually displaced, and no charge crosses the gap.</li></ul>',
        fig: FIG_CAP, cap: 'A loop round the wire bounds two surfaces. S₁ is cut by the conduction current; S₂ passes through the gap, where only the changing electric field (the displacement current) is present.',
        f: [
          ['Ampère’s law (original)', '$\\oint \\vec{B}\\cdot d\\vec{l} = \\mu_0 i_c$, fails for a charging capacitor'],
          ['Displacement current', '$i_d = \\varepsilon_0 \\frac{d\\Phi_E}{dt}$, unit ampere (A)'],
          ['Ampère–Maxwell law', '$\\oint \\vec{B}\\cdot d\\vec{l} = \\mu_0(i_c + i_d) = \\mu_0 i_c + \\mu_0\\varepsilon_0\\frac{d\\Phi_E}{dt}$'],
          ['In empty space', '$i_c = 0$, so $\\oint \\vec{B}\\cdot d\\vec{l} = \\mu_0\\varepsilon_0\\frac{d\\Phi_E}{dt}$'],
          ['Parallel plate capacitor', '$i_d = \\frac{\\varepsilon_0 A}{d}\\frac{dV}{dt} = C\\frac{dV}{dt}$, equal to the conduction current in the leads'],
          ['$\\varepsilon_0$', '$8.854\\times10^{-12}\\,\\text{C}^2\\,\\text{N}^{-1}\\,\\text{m}^{-2}$']
        ],
        der: [
          {
            h: 'Show that Ampère’s circuital law is inconsistent for a charging capacitor',
            fig: FIG_CAP,
            steps: [
              'A capacitor is being charged by a time-varying conduction current $i_c$ in the connecting wire.',
              'Draw a closed loop l round the wire near one plate. Two surfaces can be drawn with this loop as boundary: a flat surface S₁ cut by the wire, and a balloon-shaped surface S₂ that passes between the plates (figure).',
              'For S₁ the current through the surface is $i_c$: $\\oint_{S_1} \\vec{B}\\cdot d\\vec{l} = \\mu_0 i_c$.',
              'For S₂ no conduction current crosses the surface, because no charge flows across the gap between the plates: $\\oint_{S_2} \\vec{B}\\cdot d\\vec{l} = 0$.',
              'Both line integrals are taken round the same loop l, so they must be equal. They are not, so Ampère’s law as it stands is inconsistent when currents change with time.'
            ],
            res: 'Ampère’s law gives $\\mu_0 i_c$ for S₁ and 0 for S₂ round the same loop: a term is missing.'
          },
          {
            h: 'Derive the expression for displacement current and the Ampère–Maxwell law',
            steps: [
              'While the capacitor charges, the charge q on the plates changes, so the electric field E between the plates changes. A changing electric flux exists in the gap.',
              'For plates of area A, the field between them is $E = \\frac{q}{\\varepsilon_0 A}$ (Gauss’s law), so the electric flux through S₂ is $\\Phi_E = EA = \\frac{q}{\\varepsilon_0}$.',
              'Differentiate with respect to time: $\\frac{d\\Phi_E}{dt} = \\frac{1}{\\varepsilon_0}\\frac{dq}{dt}$.',
              'But $\\frac{dq}{dt}$ is the current flowing into the plate. Maxwell called the quantity $\\varepsilon_0\\frac{d\\Phi_E}{dt}$ the displacement current: $i_d = \\frac{dq}{dt} = \\varepsilon_0\\frac{d\\Phi_E}{dt}$.',
              'Through S₂ the current is now $i_d$, which equals $i_c$ in the wire, so S₁ and S₂ give the same result.',
              'In general, the total current through a surface is the sum of conduction and displacement currents: $\\oint \\vec{B}\\cdot d\\vec{l} = \\mu_0(i_c + i_d) = \\mu_0 i_c + \\mu_0\\varepsilon_0\\frac{d\\Phi_E}{dt}$. This is the Ampère–Maxwell law.'
            ],
            res: '$i_d = \\varepsilon_0\\frac{d\\Phi_E}{dt}$ and $\\oint \\vec{B}\\cdot d\\vec{l} = \\mu_0 i_c + \\mu_0\\varepsilon_0\\frac{d\\Phi_E}{dt}$'
          },
          {
            h: 'Displacement current between the plates of a parallel plate capacitor in terms of the voltage (the method of Example 5.1)',
            steps: [
              'For plates of area A, separation d and voltage V, the field in the gap is $E = \\frac{V}{d}$, so $\\Phi_E = EA = \\frac{AV}{d}$.',
              'Then $i_d = \\varepsilon_0\\frac{d\\Phi_E}{dt} = \\frac{\\varepsilon_0 A}{d}\\frac{dV}{dt}$.',
              'Since $C = \\frac{\\varepsilon_0 A}{d}$, $i_d = C\\frac{dV}{dt}$, which is exactly the charging current $\\frac{dq}{dt}$ in the leads, because $q = CV$.',
              'For an ac supply $V = V_0\\sin\\omega t$ with $V_0 = \\sqrt{2}V_{rms}$: $\\frac{dV}{dt} = V_0\\omega\\cos\\omega t$, so the largest displacement current is $i_{d,max} = \\frac{\\varepsilon_0 A}{d}V_0\\omega$.'
            ],
            res: '$i_d = \\frac{\\varepsilon_0 A}{d}\\frac{dV}{dt} = C\\frac{dV}{dt}$; for ac, $i_{d,max} = \\frac{\\varepsilon_0 A}{d}V_0\\omega$'
          }
        ],
        ex: [
          ['A parallel plate capacitor has plates of area 50 cm² separated by 2 mm. The voltage across it is rising at $5\\times10^{6}\\,\\text{V s}^{-1}$. Find the displacement current between the plates.', '$C = \\frac{\\varepsilon_0 A}{d} = \\frac{8.854\\times10^{-12}\\times50\\times10^{-4}}{2\\times10^{-3}} = 2.21\\times10^{-11}\\,\\text{F}$.<br>$i_d = C\\frac{dV}{dt} = 2.2135\\times10^{-11}\\times5\\times10^{6} = 1.11\\times10^{-4}\\,\\text{A}$ = <b>0.111 mA</b>.'],
          ['The electric flux through a surface between capacitor plates changes at $2\\times10^{5}\\,\\text{V m s}^{-1}$. Find the displacement current.', '$i_d = \\varepsilon_0\\frac{d\\Phi_E}{dt} = 8.854\\times10^{-12}\\times2\\times10^{5} = 1.77\\times10^{-6}\\,\\text{A}$ = <b>1.77 µA</b>.'],
          ['A capacitor with plates of area 30 cm² and separation 0.5 mm is connected to a 240 V, 50 Hz ac supply. Find the maximum displacement current between the plates.', '$C = \\frac{\\varepsilon_0 A}{d} = \\frac{8.854\\times10^{-12}\\times30\\times10^{-4}}{0.5\\times10^{-3}} = 5.31\\times10^{-11}\\,\\text{F}$.<br>$V_0 = \\sqrt{2}\\times240 = 339.4\\,\\text{V}$; $\\omega = 2\\pi\\times50 = 314.2\\,\\text{rad s}^{-1}$.<br>$i_{d,max} = CV_0\\omega = 5.31\\times10^{-11}\\times339.4\\times314.2 = 5.66\\times10^{-6}\\,\\text{A}$ = <b>5.66 µA</b>.']
        ],
        rules: [['The displacement current in the gap equals the conduction current in the wire.', 'That is the whole point: the current is continuous across the capacitor, half as moving charge and half as changing field.'], ['No change, no displacement current.', 'In a dc circuit, once the capacitor is fully charged, $i_d = 0$ (and $i_c = 0$ too).'], ['Use the peak voltage for ac.', 'An ac supply is quoted as rms; multiply by √2 before using $V_0\\omega$.']],
        hooks: [['Two surfaces, one loop', 'S₁ through the wire, S₂ through the gap: Ampère gives two answers, Maxwell makes them agree.'], ['$i_d$ = ε₀ × rate of flux', 'Just as $q = \\varepsilon_0\\Phi_E$ (Gauss), so $\\frac{dq}{dt} = \\varepsilon_0\\frac{d\\Phi_E}{dt}$.']],
        mist: ['Saying charge flows across the gap of a capacitor. No charge crosses; only the electric field changes.', 'Writing $i_d = \\varepsilon_0\\Phi_E$ (flux itself) instead of $\\varepsilon_0\\frac{d\\Phi_E}{dt}$ (rate of change of flux).', 'Forgetting to change cm² to m² and mm to m in $\\frac{\\varepsilon_0 A}{d}$.', 'Using the rms voltage of an ac supply as the peak voltage.'],
        board: 'One of the most asked parts of the unit. The 5-mark question “What is displacement current? Explain how Maxwell modified Ampère’s law” is a regular; the definition and a numerical on $i_d$ come as 2 or 3 marks.',
        ask: ['1 mark: unit of displacement current', '2 marks: define displacement current', '3 marks: numerical on i_d for a capacitor', '5 marks: explain Maxwell’s correction to Ampère’s law'],
        lab: 'dispcalc'
      },
      {
        id: 'maxwell', icon: '📜', name: 'Maxwell’s equations in integral form', sec: '5.1.2',
        idea: '<p>Maxwell collected the laws of electricity and magnetism, added his correction, and wrote four equations that <b>completely explain the behaviour of charges, currents and electric and magnetic fields</b>, and light as well. The book uses the integral form (the differential form is beyond the higher secondary level).</p><ol><li><b>Gauss’s law for electricity</b>: $\\oint \\vec{E}\\cdot d\\vec{A} = \\frac{Q_{encl}}{\\varepsilon_0}$. The net electric flux through a closed surface equals the net enclosed charge divided by $\\varepsilon_0$. Electric field lines start on positive charges and end on negative charges, so isolated positive or negative charges can exist.</li><li><b>Gauss’s law for magnetism</b>: $\\oint \\vec{B}\\cdot d\\vec{A} = 0$. The net magnetic flux through any closed surface is zero: magnetic field lines form closed loops, so <b>isolated magnetic monopoles do not exist</b>.</li><li><b>Faraday’s law of electromagnetic induction</b>: $\\oint \\vec{E}\\cdot d\\vec{l} = -\\frac{d\\Phi_B}{dt}$. The line integral of E round a closed path equals the negative rate of change of magnetic flux through it. Generators, transformers and much of modern technology rest on this law.</li><li><b>Ampère–Maxwell law</b>: $\\oint \\vec{B}\\cdot d\\vec{l} = \\mu_0 i_c + \\mu_0\\varepsilon_0\\frac{d}{dt}\\oint \\vec{E}\\cdot d\\vec{A}$. Both conduction current and displacement current produce a magnetic field. This equation ensures the existence of electromagnetic waves.</li></ol>',
        fig: FIG_MAX, cap: 'The four equations as pictures: flux from charges, closed magnetic lines, E induced by changing B, and B made by current and by changing E.',
        f: [
          ['Gauss’s law (electricity)', '$\\oint \\vec{E}\\cdot d\\vec{A} = \\frac{Q_{encl}}{\\varepsilon_0}$: charges are sources of E'],
          ['Gauss’s law (magnetism)', '$\\oint \\vec{B}\\cdot d\\vec{A} = 0$: no magnetic monopoles'],
          ['Faraday’s law', '$\\oint \\vec{E}\\cdot d\\vec{l} = -\\frac{d\\Phi_B}{dt}$: changing B produces E'],
          ['Ampère–Maxwell law', '$\\oint \\vec{B}\\cdot d\\vec{l} = \\mu_0 i_c + \\mu_0\\varepsilon_0\\frac{d\\Phi_E}{dt}$: current and changing E produce B'],
          ['Surface and line integrals', 'The two Gauss laws are over a closed surface (dA); Faraday and Ampère–Maxwell are round a closed loop (dl)']
        ],
        ex: [
          ['A closed surface encloses charges of +4 µC and −1 µC. Find the net electric flux through it. What is the net magnetic flux through the same surface?', 'Net charge $Q = 4 - 1 = 3\\,\\mu\\text{C} = 3\\times10^{-6}\\,\\text{C}$.<br>$\\Phi_E = \\frac{Q}{\\varepsilon_0} = \\frac{3\\times10^{-6}}{8.854\\times10^{-12}} = $ <b>3.39 × 10⁵ N m² C⁻¹</b>.<br>Net magnetic flux through any closed surface is <b>zero</b> (Gauss’s law for magnetism).'],
          ['Which of Maxwell’s equations would change if a magnetic monopole were discovered, and how?', 'Gauss’s law for magnetism, $\\oint \\vec{B}\\cdot d\\vec{A} = 0$. A closed surface round a monopole would have a net magnetic flux, so the right side would no longer be zero; it would be proportional to the enclosed magnetic “charge”, just as Gauss’s law for electricity has $Q/\\varepsilon_0$.'],
          ['Which two of Maxwell’s equations together show that EM waves can exist in empty space? Explain in one or two lines.', 'Faraday’s law (changing B produces E) and the Ampère–Maxwell law with $i_c = 0$ (changing E produces B). Each changing field produces the other, so the disturbance sustains itself and travels, with no charges or currents needed.']
        ],
        rules: [['Closed surface: Gauss; closed loop: Faraday and Ampère–Maxwell.', 'Look at whether the integral has dA or dl to tell the pairs apart.'], ['Only the Ampère–Maxwell law contains $\\mu_0\\varepsilon_0$.', 'Faraday’s law has no constant at all; the Gauss laws have $\\varepsilon_0$ or nothing.']],
        hooks: [['“E-charge, B-zero, E-loop, B-loop”', 'Gauss E (charge), Gauss B (zero), Faraday (E round a loop), Ampère–Maxwell (B round a loop).'], ['Two flux laws, two circulation laws', 'Flux out of a closed surface; circulation round a closed loop.']],
        mist: ['Writing Gauss’s law for magnetism with a charge on the right side. It is zero.', 'Dropping the displacement current term when asked for Maxwell’s fourth equation.', 'Mixing up dA and dl in the integrals.'],
        board: 'A favourite 5-mark question: write Maxwell’s equations in integral form and explain the meaning of each. A 2-mark version asks for any one equation with its meaning, often Gauss’s law for magnetism.',
        ask: ['1 mark: which law shows there are no monopoles', '2 marks: write Gauss’s law for magnetism and its meaning', '5 marks: write and explain Maxwell’s four equations'],
        lab: 'maxorder'
      },
      {
        id: 'hertz', icon: '📡', name: 'Production of EM waves and Hertz’s experiment', sec: '5.2, 5.2.1 (Hertz experiment) and 5.2.2',
        idea: '<p><b>Electromagnetic waves</b> are non-mechanical, transverse waves of electric and magnetic fields that travel at the speed of light in vacuum.</p><p><b>Sources.</b> A charge at rest produces only an electric field. A charge moving with uniform velocity is a steady current, which gives a steady magnetic field as well, but still no wave. Only an <b>accelerated charge</b> produces changing fields that radiate as an EM wave. Oscillating charges are accelerated all the time, so oscillating charges (for example oscillating molecular dipoles, or the charges in an LC circuit or an antenna) are the sources of EM waves. The wave has the <b>same frequency as the oscillating source</b>, and its energy comes from the energy of the oscillating charge.</p><p><b>LC oscillator.</b> An LC circuit with a suitable set-up generates radio waves of frequency $f = \\frac{1}{2\\pi\\sqrt{LC}}$, the frequency of the LC oscillations.</p><p><b>Hertz’s experiment (1888)</b> confirmed Maxwell’s prediction. Two small metal spheres, joined to larger spheres, are connected to an <b>induction coil</b> with a very large number of turns, which builds up a very high emf. The air between the small spheres ionises and a spark jumps across the gap: charge oscillates rapidly back and forth and radiates. A <b>ring-shaped receiver</b> with a small gap, placed far away, shows a spark across its gap, so energy has travelled across the room as EM waves. When the receiver is <b>rotated through 90°</b>, the spark stops, which shows the waves are <b>transverse</b>, as Maxwell said. Hertz also found that these radio waves travel at the speed of light.</p>',
        fig: FIG_HERTZ, cap: 'Hertz’s set-up: sparks across the gap between the spheres launch EM waves, which make a spark jump across the gap of a distant ring receiver.',
        f: [
          ['Source of EM waves', 'accelerated (including oscillating) charges'],
          ['Charge at rest', 'electric field only'],
          ['Charge at uniform velocity', 'electric field and a steady magnetic field; no radiation'],
          ['LC oscillator frequency', '$f = \\frac{1}{2\\pi\\sqrt{LC}}$, the frequency of the waves it emits'],
          ['Wave relation', '$c = f\\lambda$ in vacuum'],
          ['Hertz’s result', 'radio waves exist, are transverse, and travel at $3\\times10^{8}\\,\\text{m s}^{-1}$']
        ],
        ex: [
          ['An LC circuit has L = 2 µH and C = 50 pF. Find the frequency of the radio waves it can generate and their wavelength.', '$f = \\frac{1}{2\\pi\\sqrt{LC}} = \\frac{1}{2\\pi\\sqrt{2\\times10^{-6}\\times50\\times10^{-12}}} = \\frac{1}{2\\pi\\times10^{-8}} = 1.59\\times10^{7}\\,\\text{Hz}$ = <b>15.9 MHz</b>.<br>$\\lambda = \\frac{c}{f} = \\frac{3\\times10^{8}}{1.59\\times10^{7}} = $ <b>18.8 m</b> (radio waves).'],
          ['In the book’s activity, a plate of food is heated in a microwave oven (2450 MHz) without the turntable, and the melted spots are 6.0 cm apart. Find the speed of light.', 'Hot spots are half a wavelength apart: $\\lambda = 2\\times6.0 = 12.0\\,\\text{cm} = 0.12\\,\\text{m}$.<br>$c = f\\lambda = 2450\\times10^{6}\\times0.12 = $ <b>2.94 × 10⁸ m s⁻¹</b>, close to the accepted value.'],
          ['Why does a charge moving with constant velocity not radiate, while an oscillating charge does?', 'A uniformly moving charge produces a steady current and a steady magnetic field that just moves along with it; nothing is sent away. An oscillating charge is accelerating all the time, so its fields keep changing; the changing E and B regenerate each other and travel outwards as an EM wave.']
        ],
        rules: [['Acceleration is the key word.', 'Rest gives only E; uniform motion gives a steady B too; only acceleration gives a wave.'], ['The wave copies the source frequency.', 'A source oscillating at f emits waves of frequency f; the wavelength depends on the medium.']],
        hooks: [['Rest, run, wiggle', 'Rest: E. Run (steady): E and steady B. Wiggle (accelerate): EM wave.'], ['Turn the ring, lose the spark', 'Hertz’s 90° test is the proof that EM waves are transverse.']],
        mist: ['Saying a steady current radiates EM waves. It only produces a steady magnetic field.', 'Saying Hertz’s rotation test proves EM waves need no medium. It shows they are transverse.', 'Using $f = \\frac{1}{2\\pi LC}$ without the square root.'],
        board: 'Hertz’s experiment is a regular 3-mark question (describe it and state the conclusion); “what produces EM waves” and “what is the source of the energy” come as 1 or 2 marks.',
        ask: ['1 mark: EM waves are produced by ...', '2 marks: why an accelerated charge radiates', '3 marks: describe Hertz’s experiment'],
        lab: 'wavecalc'
      },
      {
        id: 'props', icon: '〰️', name: 'Properties of EM waves: speed, E and B, momentum', sec: '5.2.1 (properties) and 5.2.2 (plane wave, E₀/B₀)',
        idea: '<p><b>Properties of electromagnetic waves</b> (learn the list):</p><ol><li>They are produced by any accelerated charge.</li><li>They need <b>no medium</b>: they travel through vacuum.</li><li>They are <b>transverse</b>: the oscillating E, the oscillating B and the direction of propagation are mutually perpendicular.</li><li>In vacuum they travel at $c = \\frac{1}{\\sqrt{\\mu_0\\varepsilon_0}} = 3\\times10^{8}\\,\\text{m s}^{-1}$.</li><li>In a medium of permittivity ε and permeability μ they are slower, $v = \\frac{1}{\\sqrt{\\mu\\varepsilon}} \\lt c$, and the refractive index is $n = \\frac{c}{v} = \\sqrt{\\varepsilon_r\\mu_r}$.</li><li>They are <b>not deflected</b> by electric or magnetic fields (they carry no charge).</li><li>They show <b>interference, diffraction and polarisation</b>.</li><li>They carry <b>energy, linear momentum and angular momentum</b>. Energy U completely absorbed by a surface gives it momentum $p = \\frac{U}{c}$; totally reflected, it gives $\\Delta p = \\frac{2U}{c}$. This push is <b>radiation pressure</b>; it pushes comet tails away from the Sun and is used in optical tweezers.</li></ol><p><b>Plane wave.</b> For a wave travelling along z with E along x and B along y: $E_x = E_0\\sin(kz - \\omega t)$ and $B_y = B_0\\sin(kz - \\omega t)$, where k is the wave number and ω the angular frequency. E and B oscillate <b>in phase</b>, at the frequency of the source, and $\\frac{E_0}{B_0} = c$ in vacuum (in a medium, $\\frac{E_0}{B_0} = v$).</p>',
        fig: FIG_WAVE, cap: 'A plane EM wave moving along z: E (orange) oscillates along x, B (navy) along y, in phase, with E₀/B₀ = c.',
        f: [
          ['Speed in vacuum', '$c = \\frac{1}{\\sqrt{\\mu_0\\varepsilon_0}} = 3\\times10^{8}\\,\\text{m s}^{-1}$'],
          ['Refractive index', '$n = \\frac{c}{v} = \\sqrt{\\frac{\\varepsilon\\mu}{\\varepsilon_0\\mu_0}} = \\sqrt{\\varepsilon_r\\mu_r}$'],
          ['Plane wave', '$E_x = E_0\\sin(kz - \\omega t)$, $B_y = B_0\\sin(kz - \\omega t)$'],
          ['Field ratio', '$\\frac{E_0}{B_0} = c$ in vacuum; $\\frac{E_0}{B_0} = v$ in a medium (also true of the instantaneous values E/B)'],
          ['Momentum, absorbed', '$p = \\frac{U}{c}$'],
          ['Momentum, totally reflected', '$\\Delta p = \\frac{U}{c} - \\left(-\\frac{U}{c}\\right) = \\frac{2U}{c}$'],
          ['Wave number and angular frequency', '$k = \\frac{2\\pi}{\\lambda}$, $\\omega = 2\\pi f$, and $\\frac{\\omega}{k} = f\\lambda$ = speed of the wave']
        ],
        der: [
          {
            h: 'Show that the refractive index of a medium is $n = \\sqrt{\\varepsilon_r\\mu_r}$',
            steps: [
              'In vacuum the speed of EM waves is $c = \\frac{1}{\\sqrt{\\mu_0\\varepsilon_0}}$.',
              'In a medium of permittivity ε and permeability μ the speed is $v = \\frac{1}{\\sqrt{\\mu\\varepsilon}}$.',
              'Refractive index $n = \\frac{c}{v} = \\frac{1/\\sqrt{\\mu_0\\varepsilon_0}}{1/\\sqrt{\\mu\\varepsilon}} = \\sqrt{\\frac{\\mu\\varepsilon}{\\mu_0\\varepsilon_0}}$.',
              'With relative permittivity $\\varepsilon_r = \\frac{\\varepsilon}{\\varepsilon_0}$ and relative permeability $\\mu_r = \\frac{\\mu}{\\mu_0}$: $n = \\sqrt{\\varepsilon_r\\mu_r}$.',
              'Since $\\varepsilon_r\\mu_r \\gt 1$ for a material medium, $n \\gt 1$ and $v \\lt c$.'
            ],
            res: '$n = \\frac{c}{v} = \\sqrt{\\varepsilon_r\\mu_r}$'
          },
          {
            h: 'Momentum delivered by an EM wave to a surface that absorbs it and to one that reflects it',
            steps: [
              'An EM wave carrying energy U also carries linear momentum of magnitude $p = \\frac{U}{c}$ in its direction of travel.',
              'Complete absorption: the wave’s momentum goes from $\\frac{U}{c}$ to zero, so the surface receives momentum $p = \\frac{U}{c}$.',
              'Total reflection: the wave’s momentum changes from $+\\frac{U}{c}$ to $-\\frac{U}{c}$ (it reverses).',
              'Change in the wave’s momentum $= \\frac{U}{c} - \\left(-\\frac{U}{c}\\right) = \\frac{2U}{c}$ in size; by conservation of momentum the surface receives $\\Delta p = \\frac{2U}{c}$.',
              'So a reflecting surface is pushed twice as hard as an absorbing one. The force on the surface is the momentum delivered per second; this push is radiation pressure.'
            ],
            res: 'Absorbed: $p = \\frac{U}{c}$. Totally reflected: $\\Delta p = \\frac{2U}{c}$.'
          }
        ],
        ex: [
          ['The peak electric field of an EM wave in vacuum is 600 N C⁻¹. Find the peak magnetic field.', '$B_0 = \\frac{E_0}{c} = \\frac{600}{3\\times10^{8}} = $ <b>2 × 10⁻⁶ T</b> (2 µT).'],
          ['A medium has relative permittivity 2.25 and relative permeability 2.5 (Example 5.2 data). Find its refractive index and the speed of EM waves in it.', '$n = \\sqrt{\\varepsilon_r\\mu_r} = \\sqrt{2.25\\times2.5} = \\sqrt{5.625} = $ <b>2.37</b>.<br>$v = \\frac{c}{n} = \\frac{3\\times10^{8}}{2.372} = $ <b>1.26 × 10⁸ m s⁻¹</b>.'],
          ['In a medium, an EM wave has $E_0 = 30\\,\\text{N C}^{-1}$ and $B_0 = 1.5\\times10^{-7}\\,\\text{T}$. Find the speed of the wave and the refractive index of the medium.', '$v = \\frac{E_0}{B_0} = \\frac{30}{1.5\\times10^{-7}} = $ <b>2 × 10⁸ m s⁻¹</b>.<br>$n = \\frac{c}{v} = \\frac{3\\times10^{8}}{2\\times10^{8}} = $ <b>1.5</b>.'],
          ['Light carrying 9 J of energy falls on a surface. Find the momentum delivered if the surface (a) absorbs it completely, (b) reflects it totally.', '(a) $p = \\frac{U}{c} = \\frac{9}{3\\times10^{8}} = $ <b>3 × 10⁻⁸ kg m s⁻¹</b>.<br>(b) $\\Delta p = \\frac{2U}{c} = \\frac{18}{3\\times10^{8}} = $ <b>6 × 10⁻⁸ kg m s⁻¹</b>.']
        ],
        rules: [['$E_0 = cB_0$, so B is numerically tiny.', 'A wave with E₀ of hundreds of N C⁻¹ has B₀ of only microtesla; that does not mean the magnetic part is unimportant.'], ['Frequency stays the same in a new medium.', 'Speed and wavelength drop by the factor n; the frequency is set by the source.'], ['Reflection doubles the momentum.', 'Total reflection gives 2U/c; complete absorption gives U/c.']],
        hooks: [['E, B, travel: right angles all round', 'Like the three edges at the corner of a box.'], ['“Bounce back, double the push”', 'A reflected beam reverses its momentum, so the surface receives twice as much.']],
        mist: ['Writing $c = \\sqrt{\\mu_0\\varepsilon_0}$ or $c = \\frac{1}{\\mu_0\\varepsilon_0}$; it is $\\frac{1}{\\sqrt{\\mu_0\\varepsilon_0}}$.', 'Writing $n = \\varepsilon_r\\mu_r$ without the square root.', 'Saying E and B are 90° out of phase. In an EM wave they peak together.', 'Saying the frequency changes when light enters glass.'],
        board: 'The properties list is a regular 3-mark question (“write any three/six properties of EM waves”). Numericals on $E_0/B_0 = c$, on $n = \\sqrt{\\varepsilon_r\\mu_r}$ and on momentum U/c or 2U/c come as 2 or 3 marks.',
        ask: ['1 mark: speed of EM waves in terms of μ₀ and ε₀', '2 marks: find B₀ from E₀', '3 marks: write the properties of EM waves', '3 marks: refractive index from ε_r and μ_r'],
        lab: 'emwave'
      },
      {
        id: 'spectrum', icon: '🌈', name: 'The electromagnetic spectrum', sec: '5.2.3',
        idea: '<p>The <b>electromagnetic spectrum</b> is the orderly distribution of EM waves by wavelength or frequency. Every band is the same kind of wave, with the same speed c in vacuum; they differ only in frequency (and so wavelength, $\\lambda = \\frac{c}{f}$), and so in how they are produced and what they do. In order of <b>increasing frequency</b> (decreasing wavelength):</p><ul><li><b>Radio waves</b> (a few Hz to 10⁹ Hz): from accelerated charges in conducting wires (antennas). Show reflection and diffraction. Used in radio and television; the ultra high frequency band carries voice (mobile) communication.</li><li><b>Microwaves</b> (10⁹ to 10¹¹ Hz): from special vacuum tubes, the <b>klystron, magnetron and Gunn diode</b>. Can be reflected and polarised. Used in <b>radar</b> (aircraft navigation, measuring the speed of vehicles), <b>microwave ovens</b> (strongly absorbed by water in food) and long-distance satellite communication.</li><li><b>Infrared</b> (10¹¹ to 4 × 10¹⁴ Hz): from <b>hot bodies</b> (so called heat waves) and from rotational and vibrational transitions of molecules. Used in solar cells that power satellites, dehydrating fruit, keeping greenhouses warm, heat therapy, TV remote controls, seeing through haze and fog, night vision and infrared photography.</li><li><b>Visible light</b> (4 × 10¹⁴ to 8 × 10¹⁴ Hz): from incandescent bodies and excited gas atoms. Shows reflection, refraction, interference, diffraction, polarisation and the photoelectric effect. Gives us vision; used to study molecular and electron structure.</li><li><b>Ultraviolet</b> (8 × 10¹⁴ to 10¹⁷ Hz): from the Sun, arcs and ionised gases. Low penetrating power; absorbed by the ozone in the atmosphere; harmful to the human body. Used to sterilise surgical instruments, in burglar alarms, to detect invisible writing and fingerprints, and to study atomic structure.</li><li><b>X-rays</b> (10¹⁷ to 10¹⁹ Hz): when high-speed electrons are suddenly stopped by a metal target of high atomic number, and from transitions between the innermost orbits of atoms. More penetrating than UV. Used to detect fractures, diseased organs and stones, to watch bones heal, to study crystal structure and inner electron shells, and to find flaws in metal products.</li><li><b>Gamma rays</b> (10¹⁸ Hz and above): from transitions in radioactive nuclei and the decay of certain elementary particles. Uncharged, more penetrating than X-rays, harmful to the body. Used in radiotherapy for cancer and tumours, and in the food industry to kill pathogenic micro-organisms; they also tell us about the structure of nuclei.</li></ul><p>The X-ray and gamma-ray ranges overlap: the two are told apart by how they are produced (electrons outside the nucleus for X-rays, the nucleus for gamma rays), not by frequency alone.</p>',
        fig: FIG_SPEC, cap: 'The spectrum with the frequency boundaries used in the textbook. Frequency rises to the right and wavelength to the left.',
        f: [
          ['Wave equation', '$c = f\\lambda$, so $\\lambda = \\frac{c}{f}$'],
          ['Radio', 'up to 10⁹ Hz (λ more than about 0.3 m): antennas; radio, TV, communication'],
          ['Microwaves', '10⁹ to 10¹¹ Hz (about 30 cm to 3 mm): klystron, magnetron, Gunn diode; radar, ovens, satellites'],
          ['Infrared', '10¹¹ to 4 × 10¹⁴ Hz: hot bodies, molecular vibrations; remotes, night vision, heat therapy'],
          ['Visible', '4 × 10¹⁴ to 8 × 10¹⁴ Hz: incandescent bodies, excited atoms; vision'],
          ['Ultraviolet', '8 × 10¹⁴ to 10¹⁷ Hz: Sun, arcs; sterilising, fingerprints, burglar alarms'],
          ['X-rays', '10¹⁷ to 10¹⁹ Hz: fast electrons stopped by a target; medical imaging, crystal structure'],
          ['Gamma rays', '10¹⁸ Hz and above: radioactive nuclei; cancer therapy, food sterilisation'],
          ['Magnetron condition (Example 5.4)', 'electrons circle at angular frequency $\\omega = \\frac{|q|B}{m_e}$, so $B = \\frac{m_e\\omega}{|q|} = \\frac{2\\pi f m_e}{|q|}$']
        ],
        ex: [
          ['Find the wavelength of (a) an FM radio signal of 100 MHz, (b) the 2450 MHz microwaves in an oven. Name the band of each.', '(a) $\\lambda = \\frac{c}{f} = \\frac{3\\times10^{8}}{100\\times10^{6}} = $ <b>3 m</b>: radio waves (below 10⁹ Hz).<br>(b) $\\lambda = \\frac{3\\times10^{8}}{2450\\times10^{6}} = 0.122\\,\\text{m}$ = <b>12.2 cm</b>: microwaves (10⁹ to 10¹¹ Hz).'],
          ['A radar magnetron is to produce microwaves of 3.0 GHz. What magnetic field makes electrons circle at this frequency? ($m_e = 9.11\\times10^{-31}\\,\\text{kg}$, $|q| = 1.6\\times10^{-19}\\,\\text{C}$)', '$\\omega = 2\\pi f = 2\\pi\\times3.0\\times10^{9} = 1.885\\times10^{10}\\,\\text{rad s}^{-1}$.<br>$B = \\frac{m_e\\omega}{|q|} = \\frac{9.11\\times10^{-31}\\times1.885\\times10^{10}}{1.6\\times10^{-19}} = $ <b>0.107 T</b>, easily given by a permanent magnet.'],
          ['A radiation has frequency $5\\times10^{15}\\,\\text{Hz}$. Name the band, find its wavelength and give one use.', 'It lies between 8 × 10¹⁴ Hz and 10¹⁷ Hz: <b>ultraviolet</b>.<br>$\\lambda = \\frac{3\\times10^{8}}{5\\times10^{15}} = 6\\times10^{-8}\\,\\text{m}$ = <b>60 nm</b>.<br>Use: sterilising surgical instruments (or detecting fingerprints).']
        ],
        rules: [['Higher frequency, shorter wavelength, more penetrating.', 'Radio waves bend round buildings; gamma rays go through metal. Visible light is the narrow window in the middle.'], ['Same speed for every band in vacuum.', 'Only f and λ change across the spectrum; c is the same for radio waves and gamma rays.'], ['X-rays and gamma rays are named by their source.', 'Their frequency ranges overlap; electrons give X-rays, nuclei give gamma rays.']],
        hooks: [['“Raging Martians Invaded Venus Using X-ray Guns”', 'Radio, Microwave, Infrared, Visible, Ultraviolet, X-rays, Gamma: increasing frequency.'], ['K-M-G makes microwaves', 'Klystron, Magnetron, Gunn diode.']],
        mist: ['Putting microwaves after infrared, or ultraviolet before visible, in the order of frequency.', 'Saying infrared is used to sterilise instruments. That is ultraviolet (and gamma rays for food).', 'Saying the bands travel at different speeds in vacuum.', 'Forgetting to change MHz to Hz (× 10⁶) when finding the wavelength.'],
        board: 'Asked every year in some form: one-mark questions on the order of the bands, the source or a use of a band; 3-mark and 5-mark questions to write the sources, properties and uses of the bands of the spectrum.',
        ask: ['1 mark: radiation used to sterilise instruments', '1 mark: order of bands by frequency', '2 marks: sources of microwaves', '5 marks: explain the EM spectrum band by band'],
        lab: 'bandsort'
      },
      {
        id: 'spectra', icon: '🔬', name: 'Types of spectra and Fraunhofer lines', sec: '5.3',
        idea: '<p>When light from a source is spread out by a prism or grating, the pattern of wavelengths is its <b>spectrum</b>. Spectra are of two kinds.</p><p><b>Emission spectra</b> come from self-luminous sources; each source has its characteristic emission spectrum.</p><ul><li><b>Continuous emission spectrum</b>: an unbroken band of all colours from violet to red. From incandescent solids (a filament bulb) and the carbon arc.</li><li><b>Line emission spectrum</b>: sharp bright lines at definite wavelengths, so it is discontinuous. From <b>excited atoms</b> (atomic hydrogen, helium); characteristic of the element.</li><li><b>Band emission spectrum</b>: many closely spaced lines that merge into bands, separated by dark spaces, each band sharp at one edge and fading at the other. From <b>excited molecules</b> (ammonia gas in a discharge tube); characteristic of the molecule.</li></ul><p><b>Absorption spectra</b> are obtained when white light passes through an absorbing substance; the substance removes certain wavelengths. Each is characteristic of the absorbing substance.</p><ul><li><b>Continuous absorption spectrum</b>: white light through blue glass; everything except blue is absorbed.</li><li><b>Line absorption spectrum</b>: light from an incandescent source through a cold gas. Carbon arc light through sodium vapour shows two dark lines in the yellow region, exactly where sodium emits.</li><li><b>Band absorption spectrum</b>: white light through iodine vapour shows dark bands on a bright background; diluted blood and chlorophyll solutions do the same.</li></ul><p><b>Fraunhofer lines.</b> The spectrum of the Sun shows a large number of dark lines: it is a <b>line absorption spectrum</b>. These are the Fraunhofer lines. Comparing the absorption spectra of known elements with them lets us <b>identify the elements present in the Sun’s atmosphere</b>.</p>',
        fig: FIG_SPECTRA, cap: 'Continuous, line and band emission spectra, and a line absorption spectrum (sodium vapour removes two yellow lines from white light).',
        f: [
          ['Emission spectrum', 'from a self-luminous source; continuous, line or band'],
          ['Continuous emission', 'incandescent solids, carbon arc: all colours, no gaps'],
          ['Line emission', 'excited atoms (hydrogen, helium): sharp bright lines; characteristic of the element'],
          ['Band emission', 'excited molecules (ammonia): bands sharp at one edge; characteristic of the molecule'],
          ['Absorption spectrum', 'white light through an absorbing medium; continuous (blue glass), line (sodium vapour), band (iodine vapour, blood, chlorophyll)'],
          ['Fraunhofer lines', 'dark lines in the solar spectrum: a line absorption spectrum; used to identify elements in the Sun’s atmosphere']
        ],
        ex: [
          ['A sodium vapour lamp gives a bright yellow line spectrum. White light from a carbon arc passed through cool sodium vapour gives dark lines. How are the two related?', 'The dark absorption lines appear at exactly the same wavelengths as the bright emission lines: a substance absorbs the very wavelengths it can emit. This is why absorption lines can identify an element.'],
          ['Distinguish between a line spectrum and a band spectrum.', 'Line spectrum: sharp, separate lines at definite wavelengths; produced by excited <b>atoms</b>; characteristic of the element (hydrogen).<br>Band spectrum: groups of closely spaced lines forming bands with a sharp edge on one side; produced by excited <b>molecules</b>; characteristic of the molecule (ammonia).'],
          ['How do Fraunhofer lines tell us that hydrogen is present in the Sun’s atmosphere?', 'The dark Fraunhofer lines in sunlight are compared with the absorption (or emission) lines of elements measured in the laboratory. Some Fraunhofer lines fall exactly at the wavelengths of hydrogen’s lines, so hydrogen in the Sun’s atmosphere must be absorbing them.']
        ],
        rules: [['Atoms give lines, molecules give bands, hot solids give a continuum.', 'Applies to emission; the same three types appear in absorption.'], ['Dark lines = absorption; bright lines = emission.', 'They sit at the same wavelengths for the same element.']],
        hooks: [['“Atoms Line up, Molecules Band together”', 'Line spectra from atoms, band spectra from molecules.'], ['Fraunhofer = the Sun’s barcode', 'Dark lines in sunlight read like a barcode of the elements in the Sun’s atmosphere.']],
        mist: ['Calling the solar spectrum an emission line spectrum. Fraunhofer lines are dark, so it is a line absorption spectrum.', 'Giving “ammonia” as an example of a line spectrum. It is a band spectrum (molecules).', 'Saying a continuous spectrum comes from excited gas atoms. It comes from incandescent solids and the carbon arc.'],
        board: 'Short questions are common: “What are Fraunhofer lines? How are they useful?” (2 marks), “Explain emission spectra with examples” (3 marks), and occasionally a 5-mark question on emission and absorption spectra together.',
        ask: ['1 mark: Fraunhofer lines are an example of ...', '2 marks: what are Fraunhofer lines?', '3 marks: types of emission spectra', '5 marks: emission and absorption spectra'],
        lab: 'spectrasort'
      }
    ],
    sheet: [
      {
        h: 'Formulas', head: ['Quantity', 'Formula', 'Unit'],
        rows: [
          ['Faraday’s law', '$\\oint \\vec{E}\\cdot d\\vec{l} = -\\frac{d\\Phi_B}{dt}$', 'V'],
          ['Maxwell’s law of induction', '$\\oint \\vec{B}\\cdot d\\vec{l} = \\mu_0\\varepsilon_0\\frac{d\\Phi_E}{dt}$', 'T m'],
          ['Displacement current', '$i_d = \\varepsilon_0\\frac{d\\Phi_E}{dt}$', 'A'],
          ['Capacitor', '$i_d = \\frac{\\varepsilon_0 A}{d}\\frac{dV}{dt} = C\\frac{dV}{dt}$', 'A'],
          ['Ampère–Maxwell law', '$\\oint \\vec{B}\\cdot d\\vec{l} = \\mu_0(i_c + i_d)$', 'T m'],
          ['Speed in vacuum', '$c = \\frac{1}{\\sqrt{\\mu_0\\varepsilon_0}}$', 'm s⁻¹'],
          ['Refractive index', '$n = \\frac{c}{v} = \\sqrt{\\varepsilon_r\\mu_r}$', 'no unit'],
          ['Field ratio', '$\\frac{E_0}{B_0} = c$ (vacuum), $= v$ (medium)', 'm s⁻¹'],
          ['Plane wave', '$E_x = E_0\\sin(kz - \\omega t)$, $B_y = B_0\\sin(kz - \\omega t)$', ''],
          ['Momentum: absorbed, reflected', '$p = \\frac{U}{c}$, $\\Delta p = \\frac{2U}{c}$', 'kg m s⁻¹'],
          ['LC oscillator', '$f = \\frac{1}{2\\pi\\sqrt{LC}}$', 'Hz'],
          ['Wave relation', '$c = f\\lambda$', 'm s⁻¹'],
          ['Magnetron field', '$B = \\frac{2\\pi f m_e}{|q|}$', 'T']
        ]
      },
      {
        h: 'Maxwell’s equations in words', head: ['Equation', 'Integral form', 'What it tells us'],
        rows: [
          ['1. Gauss’s law (electricity)', '$\\oint \\vec{E}\\cdot d\\vec{A} = \\frac{Q_{encl}}{\\varepsilon_0}$', 'Electric flux out of a closed surface comes from the charge inside; isolated charges exist.'],
          ['2. Gauss’s law (magnetism)', '$\\oint \\vec{B}\\cdot d\\vec{A} = 0$', 'Magnetic lines are closed loops; no magnetic monopoles.'],
          ['3. Faraday’s law', '$\\oint \\vec{E}\\cdot d\\vec{l} = -\\frac{d\\Phi_B}{dt}$', 'A changing magnetic flux produces an electric field (induced emf).'],
          ['4. Ampère–Maxwell law', '$\\oint \\vec{B}\\cdot d\\vec{l} = \\mu_0 i_c + \\mu_0\\varepsilon_0\\frac{d\\Phi_E}{dt}$', 'Conduction current and displacement current both produce B; this makes EM waves possible.']
        ]
      },
      {
        h: 'Constants and units', head: ['Constant or quantity', 'Value or unit'],
        rows: [
          ['Permittivity of free space $\\varepsilon_0$', '$8.854\\times10^{-12}\\,\\text{C}^2\\,\\text{N}^{-1}\\,\\text{m}^{-2}$'],
          ['Permeability of free space $\\mu_0$', '$4\\pi\\times10^{-7}\\,\\text{H m}^{-1}$'],
          ['Speed of light c', '$3\\times10^{8}\\,\\text{m s}^{-1}$'],
          ['Electron mass and charge (Example 5.4)', '$9.11\\times10^{-31}\\,\\text{kg}$, $1.6\\times10^{-19}\\,\\text{C}$'],
          ['Electric flux $\\Phi_E$', 'N m² C⁻¹ (= V m)'],
          ['Magnetic flux $\\Phi_B$', 'weber (Wb) = T m²'],
          ['Displacement current', 'ampere (A), dimensions [A]']
        ]
      },
      {
        h: 'The electromagnetic spectrum', head: ['Band', 'Frequency (Hz)', 'Produced by', 'Uses'],
        rows: [
          ['Radio waves', 'a few Hz to 10⁹', 'accelerated charges in conducting wires', 'radio, TV, mobile communication'],
          ['Microwaves', '10⁹ to 10¹¹', 'klystron, magnetron, Gunn diode', 'radar, microwave oven, satellite communication'],
          ['Infrared', '10¹¹ to 4 × 10¹⁴', 'hot bodies, molecular rotation and vibration', 'remote control, night vision, heat therapy, greenhouses, drying fruit'],
          ['Visible', '4 × 10¹⁴ to 8 × 10¹⁴', 'incandescent bodies, excited atoms', 'vision, study of molecular and electronic structure'],
          ['Ultraviolet', '8 × 10¹⁴ to 10¹⁷', 'Sun, arcs, ionised gases', 'sterilising instruments, burglar alarms, fingerprints, invisible writing'],
          ['X-rays', '10¹⁷ to 10¹⁹', 'fast electrons stopped by a high atomic number target; inner-shell transitions', 'fractures and stones, crystal structure, flaws in metals'],
          ['Gamma rays', '10¹⁸ and above', 'radioactive nuclei, particle decays', 'cancer radiotherapy, killing microbes in food, nuclear structure']
        ],
        note: 'Every band travels at 3 × 10⁸ m s⁻¹ in vacuum. Frequency (and penetrating power) increases down the table; wavelength decreases.'
      },
      {
        h: 'Definitions and spectra', head: ['Term', 'Meaning'],
        rows: [
          ['Conduction current', 'current due to moving charges in a conductor'],
          ['Displacement current', 'current that exists wherever the electric flux changes with time: $\\varepsilon_0\\frac{d\\Phi_E}{dt}$'],
          ['Electromagnetic wave', 'a non-mechanical transverse wave of mutually perpendicular E and B fields, travelling at c in vacuum'],
          ['EM spectrum', 'the orderly distribution of EM waves by wavelength or frequency'],
          ['Emission spectrum', 'spectrum of light from a self-luminous source: continuous, line or band'],
          ['Absorption spectrum', 'spectrum of white light after passing through an absorbing medium: continuous, line or band'],
          ['Fraunhofer lines', 'dark lines in the solar spectrum (line absorption); identify elements in the Sun’s atmosphere']
        ]
      }
    ],
    labs: [
      {
        id: 'dispcalc', icon: '⚡', title: 'Displacement current calculator', desc: 'Fresh numbers every time: displacement current from the rate of change of flux, of field, of voltage, and for an ac supply.', type: 'calc',
        gens: [
          { name: 'From dΦ/dt', gen: function (R) { var r = R.pick([0.5, 1, 2, 2.5, 4, 5, 8]) * Math.pow(10, R.pick([5, 6])), i = EPS0 * r;
            return { q: 'The electric flux through a surface between the plates of a capacitor is changing at <b>' + sci(r, 1) + ' V m s⁻¹</b>. Find the displacement current in microampere. (ε₀ = 8.854 × 10⁻¹² C² N⁻¹ m⁻²)', ans: i * 1e6, unit: 'µA', dp: 3,
              steps: '$i_d = \\varepsilon_0\\frac{d\\Phi_E}{dt}$<br>= 8.854 × 10⁻¹² × ' + sci(r, 1) + '<br>= ' + sci(i, 3) + ' A = <b>' + fm(i * 1e6, 3) + ' µA</b>.' }; } },
          { name: 'Capacitor: changing voltage', gen: function (R) { var A = R.pick([10, 20, 25, 40, 50, 100]), d = R.pick([0.5, 1, 2, 4]), r = R.pick([1, 2, 5, 8]) * Math.pow(10, R.pick([5, 6, 7])), Cc = EPS0 * A * 1e-4 / (d * 1e-3), i = Cc * r;
            return { q: 'A parallel plate capacitor has plates of area <b>' + A + ' cm²</b> separated by <b>' + d + ' mm</b> of air. The voltage across it is changing at <b>' + sci(r, 0) + ' V s⁻¹</b>. Find the displacement current between the plates in microampere.', ans: i * 1e6, unit: 'µA', dp: 3,
              steps: 'A = ' + A + ' × 10⁻⁴ m², d = ' + d + ' × 10⁻³ m.<br>$C = \\frac{\\varepsilon_0 A}{d}$ = 8.854 × 10⁻¹² × ' + A + ' × 10⁻⁴ / (' + d + ' × 10⁻³) = ' + sci(Cc, 3) + ' F.<br>$i_d = C\\frac{dV}{dt}$ = ' + sci(Cc, 3) + ' × ' + sci(r, 0) + ' = ' + sci(i, 3) + ' A = <b>' + fm(i * 1e6, 3) + ' µA</b>.' }; } },
          { name: 'AC supply (like Example 5.1)', gen: function (R) { var Vr = R.pick([110, 220, 230, 240]), f = R.pick([50, 60]), A = R.pick([10, 20, 30, 40, 100]), d = R.pick([0.5, 1, 2]), Cc = EPS0 * A * 1e-4 / (d * 1e-3), V0 = Vr * Math.SQRT2, w = 2 * Math.PI * f, i = Cc * V0 * w;
            return { q: 'A capacitor with plates of area <b>' + A + ' cm²</b>, <b>' + d + ' mm</b> apart, is connected to a <b>' + Vr + ' V (rms), ' + f + ' Hz</b> supply. Find the maximum displacement current between the plates in microampere.', ans: i * 1e6, unit: 'µA', dp: 3, tol: 0.01,
              steps: '$C = \\frac{\\varepsilon_0 A}{d}$ = 8.854 × 10⁻¹² × ' + A + ' × 10⁻⁴ / (' + d + ' × 10⁻³) = ' + sci(Cc, 3) + ' F.<br>Peak voltage $V_0 = \\sqrt{2}V_{rms}$ = 1.414 × ' + Vr + ' = ' + fm(V0, 1) + ' V; ω = 2π × ' + f + ' = ' + fm(w, 1) + ' rad s⁻¹.<br>$V = V_0\\sin\\omega t$, so $i_d = C\\frac{dV}{dt} = CV_0\\omega\\cos\\omega t$, largest when cos ωt = 1.<br>$i_{d,max} = CV_0\\omega$ = ' + sci(Cc, 3) + ' × ' + fm(V0, 1) + ' × ' + fm(w, 1) + ' = ' + sci(i, 3) + ' A = <b>' + fm(i * 1e6, 3) + ' µA</b>.' }; } },
          { name: 'From dE/dt', gen: function (R) { var A = R.pick([4, 10, 25, 50, 100]), r = R.pick([1, 2, 3, 5]) * Math.pow(10, R.pick([8, 9, 10])), i = EPS0 * A * 1e-4 * r;
            return { q: 'The uniform electric field between two circular capacitor plates of area <b>' + A + ' cm²</b> is increasing at <b>' + sci(r, 0) + ' V m⁻¹ s⁻¹</b>. Find the displacement current in microampere.', ans: i * 1e6, unit: 'µA', dp: 3,
              steps: '$\\Phi_E = EA$, so $\\frac{d\\Phi_E}{dt} = A\\frac{dE}{dt}$ = ' + A + ' × 10⁻⁴ × ' + sci(r, 0) + ' = ' + sci(A * 1e-4 * r, 2) + ' V m s⁻¹.<br>$i_d = \\varepsilon_0\\frac{d\\Phi_E}{dt}$ = 8.854 × 10⁻¹² × ' + sci(A * 1e-4 * r, 2) + ' = ' + sci(i, 3) + ' A = <b>' + fm(i * 1e6, 3) + ' µA</b>.' }; } }
        ]
      },
      {
        id: 'wavecalc', icon: '📡', title: 'EM wave calculator', desc: 'New numbers each time: wavelength and band, E₀ and B₀, refractive index, momentum of light, LC oscillator frequency, the magnetron field and the microwave-oven speed of light.', type: 'calc',
        gens: [
          { name: 'Wavelength and band', gen: function (R) {
            var s = R.pick([['an AM radio station', R.pick([0.6, 0.8, 1, 1.2, 1.5]) * 1e6], ['an FM radio station', R.pick([88, 91.5, 93.5, 98.3, 100, 104, 106.4]) * 1e6], ['a microwave oven', 2450e6], ['a police radar gun', R.pick([10.5, 24]) * 1e9], ['a TV remote control', R.pick([3, 3.3, 3.5]) * 1e14], ['a green laser', R.pick([5.5, 5.6, 6]) * 1e14], ['an ultraviolet lamp', R.pick([1.2, 1.5, 2.5]) * 1e15], ['an X-ray tube', R.pick([1.5, 2, 3, 5]) * 1e17]]), f = s[1], lam = C / f, u, k;
            if (lam >= 1) { u = 'm'; k = 1; } else if (lam >= 0.01) { u = 'cm'; k = 100; } else if (lam >= 1e-6) { u = 'µm'; k = 1e6; } else { u = 'nm'; k = 1e9; }
            if (lam < 1e-6 && lam >= 3.5e-7) { u = 'nm'; k = 1e9; }
            return { q: 'Radiation from ' + s[0] + ' has frequency <b>' + sci(f, 3) + ' Hz</b>. Find its wavelength in ' + u + ' and name the band it belongs to.', ans: lam * k, unit: u, dp: 3,
              steps: '$\\lambda = \\frac{c}{f}$ = 3 × 10⁸ / ' + sci(f, 3) + ' = ' + sci(lam, 3) + ' m = <b>' + fm(lam * k, 3) + ' ' + u + '</b>.<br>Band: ' + sci(f, 3) + ' Hz lies in the range of <b>' + band(f) + '</b>.' }; } },
          { name: 'E₀, B₀ and speed', gen: function (R) {
            var k = R.int(0, 2), E0 = R.pick([3, 6, 15, 30, 45, 60, 90, 150, 300, 600, 900]);
            if (k === 0) { var B0 = E0 / C; return { q: 'The peak electric field of an EM wave in vacuum is <b>' + E0 + ' N C⁻¹</b>. Find the peak magnetic field in nanotesla.', ans: B0 * 1e9, unit: 'nT', dp: 2, steps: '$B_0 = \\frac{E_0}{c}$ = ' + E0 + ' / (3 × 10⁸) = ' + sci(B0, 3) + ' T = <b>' + fm(B0 * 1e9, 2) + ' nT</b>.' }; }
            if (k === 1) { var Bn = R.pick([5, 10, 20, 40, 50, 100, 200, 500, 1000]); return { q: 'The peak magnetic field of an EM wave in vacuum is <b>' + Bn + ' nT</b>. Find the peak electric field.', ans: C * Bn * 1e-9, unit: 'N C⁻¹', dp: 2, steps: '$E_0 = cB_0$ = 3 × 10⁸ × ' + Bn + ' × 10⁻⁹ = <b>' + fm(C * Bn * 1e-9, 2) + ' N C⁻¹</b>.' }; }
            var v = R.pick([1.5, 2, 2.25, 2.4, 2.5]) * 1e8, Bm = sig(E0 / v, 3), vv = E0 / Bm;
            return { q: 'In a transparent medium an EM wave has <b>E₀ = ' + E0 + ' N C⁻¹</b> and <b>B₀ = ' + sci(Bm, 2) + ' T</b>. Find the speed of the wave in the medium, as a number times 10⁸ m s⁻¹.', ans: vv / 1e8, unit: '× 10⁸ m s⁻¹', dp: 3,
              steps: '$v = \\frac{E_0}{B_0}$ = ' + E0 + ' / ' + sci(Bm, 2) + ' = ' + sci(vv, 3) + ' m s⁻¹ = <b>' + fm(vv / 1e8, 3) + ' × 10⁸ m s⁻¹</b>.<br>(Refractive index n = c/v = ' + fm(C / vv, 3) + '.)' }; } },
          { name: 'Refractive index', gen: function (R) {
            var er = R.pick([1.44, 1.69, 2.25, 2.56, 2.89, 4, 6.25]), mr = R.pick([1, 1, 1, 1.2, 1.5, 2.5]), n = Math.sqrt(er * mr), k = R.int(0, 1);
            if (k === 0) return { q: 'A medium has relative permittivity <b>' + er + '</b> and relative permeability <b>' + mr + '</b>. Find its refractive index for EM waves.', ans: n, unit: '', dp: 3, tol: 0.005,
              steps: '$n = \\sqrt{\\varepsilon_r\\mu_r}$ = √(' + er + ' × ' + mr + ') = √' + fm(er * mr, 4) + ' = <b>' + fm(n, 3) + '</b>.' };
            return { q: 'A medium has relative permittivity <b>' + er + '</b> and relative permeability <b>' + mr + '</b>. Find the speed of EM waves in it, as a number times 10⁸ m s⁻¹.', ans: 3 / n, unit: '× 10⁸ m s⁻¹', dp: 3, tol: 0.005,
              steps: '$n = \\sqrt{\\varepsilon_r\\mu_r}$ = √(' + er + ' × ' + mr + ') = ' + fm(n, 4) + '.<br>$v = \\frac{c}{n}$ = 3 × 10⁸ / ' + fm(n, 4) + ' = <b>' + fm(3 / n, 3) + ' × 10⁸ m s⁻¹</b>.' }; } },
          { name: 'Momentum of light', gen: function (R) {
            var U = R.pick([3, 6, 9, 12, 15, 24, 30, 45, 60, 90]), refl = R.int(0, 1), p = (refl ? 2 : 1) * U / C;
            return { q: 'Light carrying <b>' + U + ' J</b> of energy falls normally on a surface that ' + (refl ? '<b>reflects it totally</b>' : '<b>absorbs it completely</b>') + '. Find the momentum delivered to the surface, as a number times 10⁻⁸ kg m s⁻¹.', ans: p / 1e-8, unit: '× 10⁻⁸ kg m s⁻¹', dp: 2,
              steps: (refl ? '$\\Delta p = \\frac{2U}{c}$ = 2 × ' + U + ' / (3 × 10⁸)' : '$p = \\frac{U}{c}$ = ' + U + ' / (3 × 10⁸)') + ' = ' + sci(p, 2) + ' kg m s⁻¹ = <b>' + fm(p / 1e-8, 2) + ' × 10⁻⁸ kg m s⁻¹</b>.' }; } },
          { name: 'LC oscillator', gen: function (R) {
            var L = R.pick([0.5, 1, 2, 4, 5, 10, 20, 25]), Cp = R.pick([5, 10, 20, 25, 50, 100, 200, 400]), f = 1 / (2 * Math.PI * Math.sqrt(L * 1e-6 * Cp * 1e-12));
            return { q: 'An LC oscillator has <b>L = ' + L + ' µH</b> and <b>C = ' + Cp + ' pF</b>. Find the frequency of the EM waves it radiates, in megahertz.', ans: f / 1e6, unit: 'MHz', dp: 3,
              steps: 'LC = ' + L + ' × 10⁻⁶ × ' + Cp + ' × 10⁻¹² = ' + sci(L * Cp * 1e-18, 3) + ' s²; √(LC) = ' + sci(Math.sqrt(L * Cp * 1e-18), 3) + ' s.<br>$f = \\frac{1}{2\\pi\\sqrt{LC}}$ = 1 / (2π × ' + sci(Math.sqrt(L * Cp * 1e-18), 3) + ') = ' + sci(f, 3) + ' Hz = <b>' + fm(f / 1e6, 3) + ' MHz</b>.<br>Wavelength λ = c/f = ' + fm(C / f, 2) + ' m: ' + band(f) + '.' }; } },
          { name: 'Magnetron field', gen: function (R) {
            var fM = R.pick([2450, 3000, 5800, 9400, 10500]), w = 2 * Math.PI * fM * 1e6, B = ME * w / QE;
            return { q: 'A magnetron must produce microwaves of <b>' + fM + ' MHz</b>. Find the magnetic field (in millitesla) that makes electrons circle at this frequency. (mₑ = 9.11 × 10⁻³¹ kg, |q| = 1.6 × 10⁻¹⁹ C)', ans: B * 1000, unit: 'mT', dp: 2, tol: 0.01,
              steps: '$\\omega = 2\\pi f$ = 2π × ' + fM + ' × 10⁶ = ' + sci(w, 3) + ' rad s⁻¹.<br>$B = \\frac{m_e\\omega}{|q|}$ = 9.11 × 10⁻³¹ × ' + sci(w, 3) + ' / (1.6 × 10⁻¹⁹) = ' + sci(B, 3) + ' T = <b>' + fm(B * 1000, 2) + ' mT</b>.' }; } },
          { name: 'Speed of light from a microwave oven', gen: function (R) {
            var d = R.real(5.8, 6.4, 1), lam = 2 * d / 100, c = 2450e6 * lam;
            return { q: 'In a microwave oven of frequency <b>2450 MHz</b> (turntable removed), melted spots on a slab of chocolate are <b>' + d + ' cm</b> apart. Taking the spots to be half a wavelength apart, find the speed of light as a number times 10⁸ m s⁻¹.', ans: c / 1e8, unit: '× 10⁸ m s⁻¹', dp: 3,
              steps: 'λ = 2 × ' + d + ' = ' + fm(2 * d, 1) + ' cm = ' + fm(lam, 3) + ' m.<br>$c = f\\lambda$ = 2450 × 10⁶ × ' + fm(lam, 3) + ' = ' + sci(c, 3) + ' m s⁻¹ = <b>' + fm(c / 1e8, 3) + ' × 10⁸ m s⁻¹</b>.' }; } }
        ]
      },
      {
        id: 'emwave', icon: '〰️', title: 'EM wave explorer', desc: 'Slide the frequency across the whole spectrum, set the peak electric field and the refractive index of the medium, and watch the band, wavelength, speed and B₀ change.', type: 'custom',
        html: function (S) {
          if (S.lf == null) S.lf = 9.4;
          if (S.e0 == null) S.e0 = 300;
          if (S.n == null) S.n = 1;
          var row = function (k, lab, mn, mx, st, v, u) { return '<label class="oc-mono" style="font-size:12px;display:flex;flex-wrap:wrap;gap:6px 10px;align-items:center;margin:6px 0">' + lab + ' <input type="range" data-k="' + k + '" min="' + mn + '" max="' + mx + '" step="' + st + '" value="' + v + '" style="flex:1;max-width:320px;min-width:140px"><b data-show="' + k + '">' + v + '</b> ' + u + '</label>'; };
          return row('lf', 'Frequency: power of ten, log₁₀ f', 3, 21, 0.1, S.lf, '') + row('e0', 'Peak electric field E₀', 10, 1000, 10, S.e0, 'N C⁻¹') + row('n', 'Refractive index n of the medium', 1, 2.5, 0.05, S.n, '') +
            '<canvas id="u5wave" style="width:100%;height:240px;background:#fff;border:1px solid var(--line);border-radius:14px;display:block"></canvas><div id="u5wout" class="oc-out"></div>' +
            '<p class="oc-small" style="margin-top:6px">Orange: E along x. Navy: B along y, drawn at a smaller height only so both curves can be seen; the two always peak together. The horizontal axis is distance along z in wavelengths.</p>';
        },
        update: function (S, api) {
          var o = api.$('#u5wout'); if (!o) return;
          var lf = +S.lf, f = Math.pow(10, lf), n = +S.n || 1, E0 = +S.e0 || 0, v = C / n, lam = v / f, lam0 = C / f, B0 = E0 / v;
          api.plot('u5wave', { x: [0, 2], y: [-1.2, 1.2], fns: [{ f: function (x) { return Math.sin(2 * Math.PI * x); }, col: '#FF6B0A' }, { f: function (x) { return 0.6 * Math.sin(2 * Math.PI * x); }, col: '#0E3A8A' }] });
          var cell = function (a, b) { return '<tr><td><b style="color:var(--navy)">' + a + '</b></td><td>' + b + '</td></tr>'; };
          o.innerHTML = '<div class="oc-eq">f = ' + sci(f, 2) + ' Hz · band: ' + band(f) + '</div><div class="oc-scroll"><table class="oc-tbl">' +
            cell('Wavelength in vacuum, λ = c/f', lenStr(lam0)) + cell('Speed in the medium, v = c/n', sci(v, 3) + ' m s⁻¹') + cell('Wavelength in the medium, λ/n', lenStr(lam)) +
            cell('Peak magnetic field, B₀ = E₀/v', sci(B0, 3) + ' T') + cell('Frequency in the medium', 'unchanged: ' + sci(f, 2) + ' Hz') + '</table></div>' +
            '<p class="oc-small">Moving right on the frequency slider makes the wavelength shorter and the radiation more penetrating. A larger n slows the wave and shortens its wavelength, but never changes its frequency, and raises B₀ for the same E₀ because E₀/B₀ = v.</p>';
        }
      },
      {
        id: 'bandsort', icon: '🌈', title: 'Which band of the spectrum?', desc: 'Sort each source, property or use to the band it belongs to. Radio waves and visible light are left for the quiz.', type: 'sort',
        cats: ['Microwaves', 'Infrared', 'Ultraviolet', 'X-rays', 'Gamma rays'],
        items: [
          ['Radar for aircraft navigation', 0, 'Radar uses microwaves, which reflect well from aircraft and travel in straight lines.'],
          ['Measuring the speed of vehicles', 0, 'Police radar guns use reflected microwaves.'],
          ['Cooking food at 2450 MHz', 0, '2450 MHz lies between 10⁹ and 10¹¹ Hz; water molecules in food absorb these waves strongly.'],
          ['Produced by a klystron, magnetron or Gunn diode', 0, 'These special vacuum tubes and devices are the sources of microwaves.'],
          ['Long-distance satellite communication', 0, 'The book lists satellite communication among the uses of microwaves.'],
          ['TV remote control', 1, 'Remotes send pulses of infrared.'],
          ['Night vision and seeing through haze or fog', 1, 'Warm objects emit infrared, which also passes through haze better than visible light.'],
          ['Dehydrating fruit and keeping greenhouses warm', 1, 'Infrared is absorbed as heat.'],
          ['Called heat waves; given out by hot bodies', 1, 'Hot bodies radiate strongly in the infrared.'],
          ['Sterilising surgical instruments', 2, 'Ultraviolet kills micro-organisms on surfaces.'],
          ['Detecting fingerprints and invisible writing', 2, 'Some substances glow under ultraviolet.'],
          ['Absorbed by the ozone in the atmosphere', 2, 'Ozone shields us from most of the Sun’s ultraviolet.'],
          ['Burglar alarms', 2, 'The book lists burglar alarms among the uses of ultraviolet.'],
          ['Detecting bone fractures and stones', 3, 'X-rays pass through flesh but are stopped more by bone.'],
          ['Studying crystal structure', 3, 'X-ray wavelengths are comparable to the spacing of atoms in a crystal.'],
          ['Fast electrons suddenly stopped by a high atomic number target', 3, 'This is how an X-ray tube works.'],
          ['Finding flaws in metal products', 3, 'X-ray images reveal hidden cracks and gaps.'],
          ['Radiotherapy for cancer and tumours', 4, 'Gamma rays from radioactive sources destroy cancer cells.'],
          ['Killing pathogenic micro-organisms in food', 4, 'Food irradiation uses gamma rays.'],
          ['Emitted in transitions of radioactive nuclei', 4, 'Gamma rays come from the nucleus; X-rays come from the electrons.']
        ]
      },
      {
        id: 'spectrasort', icon: '🔬', title: 'Continuous, line or band?', desc: 'Sort each source or absorber by the type of spectrum it gives, emission and absorption alike.', type: 'sort',
        cats: ['Continuous spectrum', 'Line spectrum', 'Band spectrum'],
        items: [
          ['Light from the filament of an electric bulb', 0, 'An incandescent solid emits all wavelengths: continuous emission.'],
          ['Light from a carbon arc', 0, 'The book gives the carbon arc as a source of a continuous emission spectrum.'],
          ['White light through blue glass', 0, 'All colours except blue are absorbed: a continuous absorption spectrum.'],
          ['Hydrogen gas in a discharge tube', 1, 'Excited atoms give sharp lines characteristic of the element.'],
          ['Helium gas in a discharge tube', 1, 'Atomic helium gives a line emission spectrum.'],
          ['Carbon arc light passed through sodium vapour', 1, 'Sodium atoms absorb two yellow lines: a line absorption spectrum.'],
          ['Sunlight (Fraunhofer lines)', 1, 'The dark lines in sunlight form a line absorption spectrum.'],
          ['Ammonia gas in a discharge tube', 2, 'Excited molecules give a band emission spectrum.'],
          ['White light through iodine vapour', 2, 'Dark bands on a bright background: band absorption.'],
          ['White light through diluted blood or chlorophyll solution', 2, 'These give band absorption spectra.'],
          ['Any substance whose spectrum comes from excited molecules', 2, 'Molecules give bands; atoms give lines.']
        ]
      },
      {
        id: 'maxorder', icon: '🧩', title: 'Maxwell’s argument, in order', desc: 'Put the steps of Maxwell’s correction to Ampère’s law in the order you would write them in a 5-mark answer.', type: 'order',
        items: [
          'A capacitor is charged by a time-varying conduction current i_c in the wire.',
          'Draw a loop round the wire; take a flat surface S₁ cut by the wire and a balloon surface S₂ passing between the plates.',
          'Ampère’s law gives μ₀i_c for S₁ but zero for S₂, for the same loop: an inconsistency.',
          'While charging, the electric field between the plates changes, so the electric flux there changes.',
          'Gauss’s law gives Φ_E = q/ε₀ for the gap.',
          'Differentiating, ε₀ dΦ_E/dt = dq/dt: this is the displacement current i_d, equal to i_c.',
          'Adding i_d to Ampère’s law gives the Ampère–Maxwell law: ∮B·dl = μ₀(i_c + i_d).'
        ],
        done: 'That is the full chain, from the contradiction to the Ampère–Maxwell law.'
      }
    ],
    quiz: [
      { t: 'MCQ', topic: 'disp', q: 'Displacement current exists in a region where', o: ['charges flow through a conductor', 'the electric flux changes with time', 'the magnetic field is steady', 'a steady current flows'], a: 1, why: '$i_d = \\varepsilon_0\\frac{d\\Phi_E}{dt}$: it is set up wherever the electric flux (electric field) changes with time, even with no charges moving there.' },
      { t: 'MCQ', topic: 'disp', q: 'In a dc circuit, after a capacitor is fully charged, the displacement current between its plates is', o: ['zero', 'equal to the initial charging current', 'at its maximum value', 'very large'], a: 0, why: 'Once fully charged, the field between the plates no longer changes, so $\\frac{d\\Phi_E}{dt} = 0$ and $i_d = 0$.' },
      { t: 'MCQ', topic: 'disp', q: 'The SI unit of $\\varepsilon_0\\frac{d\\Phi_E}{dt}$ is', o: ['volt', 'tesla', 'weber', 'ampere'], a: 3, why: '$\\varepsilon_0\\frac{d\\Phi_E}{dt}$ is the displacement current, so its unit is the ampere.' },
      { t: 'MCQ', topic: 'induct', q: 'According to Maxwell’s law of induction, a magnetic field is produced by', o: ['a changing magnetic flux', 'a charge at rest', 'a changing electric flux', 'a magnetic monopole'], a: 2, why: '$\\oint \\vec{B}\\cdot d\\vec{l} = \\mu_0\\varepsilon_0\\frac{d\\Phi_E}{dt}$: a changing electric flux induces a magnetic field. A changing magnetic flux induces an electric field (Faraday).' },
      { t: 'MCQ', topic: 'maxwell', q: 'Which of Maxwell’s equations shows that isolated magnetic poles do not exist?', o: ['$\\oint \\vec{E}\\cdot d\\vec{A} = \\frac{Q}{\\varepsilon_0}$', '$\\oint \\vec{B}\\cdot d\\vec{A} = 0$', '$\\oint \\vec{E}\\cdot d\\vec{l} = -\\frac{d\\Phi_B}{dt}$', '$\\oint \\vec{B}\\cdot d\\vec{l} = \\mu_0 i_c + \\mu_0\\varepsilon_0\\frac{d\\Phi_E}{dt}$'], a: 1, why: 'Gauss’s law for magnetism: the net magnetic flux through any closed surface is zero, so magnetic lines are closed and there is no monopole.' },
      { t: 'MCQ', topic: 'maxwell', q: 'Which of Maxwell’s equations, according to the textbook, ensures the existence of electromagnetic waves?', o: ['Gauss’s law for electricity', 'Gauss’s law for magnetism', 'Coulomb’s law', 'Ampère–Maxwell law'], a: 3, why: 'The displacement current term in the Ampère–Maxwell law lets a changing E produce B in empty space; with Faraday’s law this gives self-sustaining waves.' },
      { t: 'MCQ', topic: 'props', q: 'The speed of electromagnetic waves in vacuum is', o: ['$\\frac{1}{\\sqrt{\\mu_0\\varepsilon_0}}$', '$\\sqrt{\\mu_0\\varepsilon_0}$', '$\\mu_0\\varepsilon_0$', '$\\sqrt{\\frac{\\mu_0}{\\varepsilon_0}}$'], a: 0, why: '$c = \\frac{1}{\\sqrt{\\mu_0\\varepsilon_0}} = \\frac{1}{\\sqrt{1.113\\times10^{-17}}} \\approx 3\\times10^{8}\\,\\text{m s}^{-1}$.' },
      { t: 'MCQ', topic: 'props', q: 'The peak electric field of an EM wave in vacuum is 120 N C⁻¹. Its peak magnetic field is', o: ['$4\\times10^{-7}$ T', '$3.6\\times10^{10}$ T', '$2.5\\times10^{6}$ T', '$4\\times10^{-8}$ T'], a: 0, why: '$B_0 = \\frac{E_0}{c} = \\frac{120}{3\\times10^{8}} = 4\\times10^{-7}\\,\\text{T}$.' },
      { t: 'MCQ', topic: 'props', q: 'An EM wave travels along the +z direction with its electric field along the x axis. Its magnetic field is along the', o: ['x axis', 'y axis', 'z axis', 'direction making 45° with x and z'], a: 1, why: 'E, B and the direction of travel are mutually perpendicular. With E along x and travel along z, B must be along y ($\\hat{x}\\times\\hat{y} = \\hat{z}$).' },
      { t: 'MCQ', topic: 'props', q: 'A non-magnetic medium ($\\mu_r = 1$) has relative permittivity 4. Its refractive index is', o: ['4', '0.5', '2', '16'], a: 2, why: '$n = \\sqrt{\\varepsilon_r\\mu_r} = \\sqrt{4\\times1} = 2$.' },
      { t: 'MCQ', topic: 'props', q: 'An EM wave carrying energy U is totally reflected by a surface. The momentum delivered to the surface is', o: ['$\\frac{U}{c}$', '$\\frac{2U}{c}$', '$\\frac{U}{2c}$', 'zero'], a: 1, why: 'The wave’s momentum reverses from $+\\frac{U}{c}$ to $-\\frac{U}{c}$, a change of $\\frac{2U}{c}$, which the surface receives.' },
      { t: 'MCQ', topic: 'props', q: 'Electromagnetic waves are not deflected by electric or magnetic fields because', o: ['they are longitudinal', 'they carry no energy', 'they travel only in vacuum', 'they are not streams of charged particles'], a: 3, why: 'EM waves are oscillating fields, not charged particles, so electric and magnetic fields exert no deflecting force on them.' },
      { t: 'MCQ', topic: 'hertz', q: 'Electromagnetic waves are produced by', o: ['charges at rest', 'charges moving with uniform velocity', 'accelerated charges', 'neutral atoms at rest'], a: 2, why: 'A charge at rest gives only E; uniform motion adds a steady B; only accelerated (including oscillating) charges radiate EM waves.' },
      { t: 'MCQ', topic: 'hertz', q: 'In Hertz’s experiment, the spark in the ring receiver stops when the ring is turned through 90°. This shows that EM waves are', o: ['longitudinal', 'mechanical', 'stationary', 'transverse'], a: 3, why: 'The receiver responds only when it lines up with the direction of the oscillating field; losing the spark on rotation shows the field is across the direction of travel: transverse waves.' },
      { t: 'MCQ', topic: 'hertz', q: 'An LC circuit with L = 1 µH and C = 1 nF radiates EM waves of frequency about', o: ['5.03 MHz', '31.6 MHz', '0.503 MHz', '159 MHz'], a: 0, why: '$f = \\frac{1}{2\\pi\\sqrt{LC}} = \\frac{1}{2\\pi\\sqrt{10^{-6}\\times10^{-9}}} = \\frac{1}{2\\pi\\times3.16\\times10^{-8}} = 5.03\\times10^{6}\\,\\text{Hz}$.' },
      { t: 'MCQ', topic: 'spectrum', q: 'Which set is in increasing order of frequency?', o: ['radio, infrared, microwave, ultraviolet', 'microwave, radio, visible, X-rays', 'radio, microwave, visible, gamma rays', 'gamma rays, X-rays, ultraviolet, infrared'], a: 2, why: 'The full order of increasing frequency is radio, microwave, infrared, visible, ultraviolet, X-rays, gamma rays; only option (c) follows it.' },
      { t: 'MCQ', topic: 'spectrum', q: 'The radiation used to sterilise surgical instruments is', o: ['infrared', 'microwaves', 'radio waves', 'ultraviolet'], a: 3, why: 'Ultraviolet kills micro-organisms on surfaces, so it is used to sterilise surgical instruments.' },
      { t: 'MCQ', topic: 'spectrum', q: 'Klystrons and magnetrons are used to produce', o: ['microwaves', 'X-rays', 'gamma rays', 'ultraviolet'], a: 0, why: 'Microwaves are produced by special vacuum tubes such as the klystron and magnetron, and by the Gunn diode.' },
      { t: 'MCQ', topic: 'spectrum', q: 'The radiation also called heat waves is', o: ['ultraviolet', 'infrared', 'X-rays', 'gamma rays'], a: 1, why: 'Infrared is given out strongly by hot bodies and is felt as heat, so it is called heat waves.' },
      { t: 'MCQ', topic: 'spectrum', q: 'The wavelength of the 2450 MHz microwaves used in a microwave oven is about', o: ['12.2 cm', '1.22 m', '1.22 cm', '122 m'], a: 0, why: '$\\lambda = \\frac{c}{f} = \\frac{3\\times10^{8}}{2.45\\times10^{9}} = 0.122\\,\\text{m} = 12.2\\,\\text{cm}$.' },
      { t: 'MCQ', topic: 'spectra', q: 'A line emission spectrum is obtained from', o: ['an incandescent solid', 'excited ammonia molecules', 'excited hydrogen atoms', 'white light through blue glass'], a: 2, why: 'Line spectra come from excited atoms (hydrogen, helium). Incandescent solids give a continuous spectrum, ammonia molecules a band spectrum, and blue glass a continuous absorption spectrum.' },
      { t: 'MCQ', topic: 'spectra', q: 'The Fraunhofer lines in the solar spectrum are an example of', o: ['a line emission spectrum', 'a band absorption spectrum', 'a continuous emission spectrum', 'a line absorption spectrum'], a: 3, why: 'They are dark lines on the bright solar spectrum, produced by absorption at definite wavelengths: a line absorption spectrum.' },
      { t: 'AR', topic: 'disp', as: 'Ampère’s circuital law in its original form fails for a capacitor that is being charged.', re: 'For a surface passing between the plates, no conduction current crosses the surface, although a magnetic field exists round the boundary loop.', a: 0, why: 'Both are true, and R is exactly why the law fails: the same loop gives $\\mu_0 i_c$ for one surface and zero for the other.' },
      { t: 'AR', topic: 'props', as: 'Electromagnetic waves can travel through vacuum.', re: 'Electromagnetic waves are transverse waves.', a: 1, why: 'Both statements are true, but being transverse is not why they cross a vacuum. They need no medium because changing E and B fields regenerate each other without matter.' },
      { t: 'AR', topic: 'props', as: 'For an EM wave in glass, the ratio $\\frac{E_0}{B_0}$ is less than $3\\times10^{8}\\,\\text{m s}^{-1}$.', re: 'The frequency of an EM wave changes when it enters glass.', a: 2, why: 'A is true: in a medium $\\frac{E_0}{B_0} = v \\lt c$. R is false: the frequency is set by the source and stays the same; the speed and wavelength change.' },
      { t: 'AR', topic: 'maxwell', as: 'The net magnetic flux through a closed surface drawn round the north pole of a bar magnet is not zero.', re: 'Magnetic field lines form continuous closed loops.', a: 3, why: 'A is false: every line that leaves the surface also enters it, so the net flux is zero ($\\oint \\vec{B}\\cdot d\\vec{A} = 0$). R is true, and is the reason the flux is zero.' },
      { t: 'SA', m: 2, topic: 'disp', q: 'What is displacement current? Write an expression for it.', sol: '<p>Displacement current is the current that comes into play in a region where the electric field (electric flux) changes with time, for example between the plates of a capacitor that is being charged. No charge flows there.</p><p>$i_d = \\varepsilon_0\\frac{d\\Phi_E}{dt}$, where $\\Phi_E$ is the electric flux. Unit: ampere.</p>' },
      { t: 'SA', m: 2, topic: 'induct', q: 'State Maxwell’s law of induction and write it in equation form. How does it differ from Faraday’s law?', sol: '<p>Maxwell’s law of induction: a magnetic field is induced along a closed loop by a changing electric flux through the region the loop encloses: $\\oint \\vec{B}\\cdot d\\vec{l} = \\mu_0\\varepsilon_0\\frac{d\\Phi_E}{dt}$.</p><p>Faraday’s law is the reverse: a changing magnetic flux induces an electric field, $\\oint \\vec{E}\\cdot d\\vec{l} = -\\frac{d\\Phi_B}{dt}$.</p>' },
      { t: 'SA', m: 2, topic: 'maxwell', q: 'Write Gauss’s law for magnetism in integral form. What does it tell us?', sol: '<p>$\\oint \\vec{B}\\cdot d\\vec{A} = 0$: the net magnetic flux through any closed surface is zero.</p><p>Magnetic field lines form continuous closed loops (as many lines enter a closed surface as leave it), so an isolated magnetic pole (monopole) does not exist.</p>' },
      { t: 'SA', m: 2, topic: 'hertz', q: 'Why does an oscillating charge radiate electromagnetic waves, while a charge moving with uniform velocity does not?', sol: '<p>A charge moving with uniform velocity forms a steady current, which produces only a steady magnetic field (besides its electric field); the fields do not change, so nothing is radiated.</p><p>An oscillating charge is continuously accelerated, so its electric and magnetic fields change with time. The changing fields regenerate each other and travel outwards as an EM wave with the frequency of the oscillation.</p>' },
      { t: 'SA', m: 2, topic: 'props', q: 'The peak electric field of an EM wave in vacuum is 45 N C⁻¹. Find the peak magnetic field.', sol: '<p>$B_0 = \\frac{E_0}{c}$</p><p>$= \\frac{45}{3\\times10^{8}}$</p><p>$= 1.5\\times10^{-7}\\,\\text{T}$.</p>' },
      { t: 'SA', m: 2, topic: 'props', q: 'A medium has relative permittivity 2.56 and relative permeability 1. Find its refractive index and the speed of light in it.', sol: '<p>$n = \\sqrt{\\varepsilon_r\\mu_r} = \\sqrt{2.56\\times1} = 1.6$.</p><p>$v = \\frac{c}{n} = \\frac{3\\times10^{8}}{1.6} = 1.875\\times10^{8}\\,\\text{m s}^{-1}$.</p>' },
      { t: 'SA', m: 2, topic: 'spectrum', q: 'Write any two uses of X-rays and the way they are produced.', sol: '<p>Production: when high-speed electrons are suddenly stopped by a metal target of high atomic number (also by transitions between the innermost orbits of atoms).</p><p>Uses (any two): detecting fractures, diseased organs and stones in the body; watching bones heal; studying crystal structure; finding flaws and cracks in metal products.</p>' },
      { t: 'SA', m: 2, topic: 'spectra', q: 'Distinguish between an emission spectrum and an absorption spectrum.', sol: '<p>Emission spectrum: produced by light from a self-luminous source (hot solid, excited gas); it may be continuous, line or band; bright on dark for line and band types.</p><p>Absorption spectrum: produced when white light passes through an absorbing substance, which removes certain wavelengths; it shows dark lines or bands on a bright background (or a continuous absorption, as with blue glass).</p>' },
      { t: 'SA', m: 2, topic: 'spectra', q: 'What are Fraunhofer lines? Give their use.', sol: '<p>The spectrum of the Sun shows a large number of dark lines; these are the Fraunhofer lines. They form a line absorption spectrum.</p><p>Use: comparing the absorption spectra of known elements with the Fraunhofer lines identifies the elements present in the Sun’s atmosphere.</p>' },
      { t: 'SA', m: 3, topic: 'disp', q: 'A parallel plate capacitor with plates of area 40 cm² and separation 1 mm is being charged so that the voltage across it rises at $2\\times10^{6}\\,\\text{V s}^{-1}$. Calculate (i) its capacitance and (ii) the displacement current between the plates.', sol: '<p>(i) $C = \\frac{\\varepsilon_0 A}{d} = \\frac{8.854\\times10^{-12}\\times40\\times10^{-4}}{1\\times10^{-3}} = 3.54\\times10^{-11}\\,\\text{F}$ (35.4 pF).</p><p>(ii) $i_d = \\varepsilon_0\\frac{d\\Phi_E}{dt} = \\frac{\\varepsilon_0 A}{d}\\frac{dV}{dt} = C\\frac{dV}{dt}$</p><p>$= 3.5416\\times10^{-11}\\times2\\times10^{6} = 7.08\\times10^{-5}\\,\\text{A} = 70.8\\,\\mu\\text{A}$.</p><p>This equals the conduction current in the connecting wires.</p>' },
      { t: 'SA', m: 3, topic: 'hertz', q: 'Describe Hertz’s experiment and state what it proved.', sol: '<p>(Draw the apparatus: two spheres with a spark gap joined to an induction coil, and a distant ring receiver with a gap.)</p><p>Two small metal spheres, connected to larger spheres, are joined to an induction coil with a very large number of turns, which gives a very high emf. The air between the small spheres ionises and sparks pass: charges oscillate rapidly across the gap and radiate.</p><p>A ring-shaped receiver with a small gap, kept far away, shows sparks across its gap: energy has travelled to it as EM waves.</p><p>Conclusions: (i) EM waves predicted by Maxwell exist (1888); (ii) when the ring is rotated through 90°, no spark appears, so the waves are transverse; (iii) Hertz found their speed equal to the speed of light.</p>' },
      { t: 'SA', m: 3, topic: 'props', q: 'Write any six properties of electromagnetic waves.', sol: '<ol><li>They are produced by accelerated charges.</li><li>They need no medium; they travel through vacuum.</li><li>They are transverse: E, B and the direction of propagation are mutually perpendicular.</li><li>In vacuum they travel at $c = \\frac{1}{\\sqrt{\\mu_0\\varepsilon_0}} = 3\\times10^{8}\\,\\text{m s}^{-1}$; in a medium they are slower, with $n = \\sqrt{\\varepsilon_r\\mu_r}$.</li><li>They are not deflected by electric or magnetic fields.</li><li>They show interference, diffraction and polarisation.</li><li>They carry energy, linear momentum and angular momentum (momentum U/c when absorbed, 2U/c when reflected).</li></ol><p>(Any six.)</p>' },
      { t: 'SA', m: 3, topic: 'props', q: 'Show that a totally reflecting surface receives twice the momentum that a totally absorbing surface receives from the same light. Find both momenta for 30 J of light energy.', sol: '<p>EM radiation of energy U carries momentum $\\frac{U}{c}$.</p><p>Absorbed: the momentum goes from $\\frac{U}{c}$ to 0, so the surface receives $p = \\frac{U}{c}$.</p><p>Reflected: the momentum goes from $+\\frac{U}{c}$ to $-\\frac{U}{c}$; the change is $\\frac{U}{c} - (-\\frac{U}{c}) = \\frac{2U}{c}$, twice as much.</p><p>For U = 30 J: absorbed $p = \\frac{30}{3\\times10^{8}} = 1\\times10^{-7}\\,\\text{kg m s}^{-1}$; reflected $\\Delta p = 2\\times10^{-7}\\,\\text{kg m s}^{-1}$.</p>' },
      { t: 'SA', m: 3, topic: 'spectrum', q: 'A magnetron in an industrial microwave heater emits waves of 5800 MHz. (i) Find the wavelength. (ii) Find the magnetic field that makes electrons circle at this frequency ($m_e = 9.11\\times10^{-31}$ kg, $|q| = 1.6\\times10^{-19}$ C).', sol: '<p>(i) $\\lambda = \\frac{c}{f} = \\frac{3\\times10^{8}}{5.8\\times10^{9}} = 0.0517\\,\\text{m} = 5.17\\,\\text{cm}$ (microwaves).</p><p>(ii) $\\omega = 2\\pi f = 2\\pi\\times5.8\\times10^{9} = 3.644\\times10^{10}\\,\\text{rad s}^{-1}$.</p><p>$B = \\frac{m_e\\omega}{|q|} = \\frac{9.11\\times10^{-31}\\times3.644\\times10^{10}}{1.6\\times10^{-19}} = 0.207\\,\\text{T}$.</p>' },
      { t: 'SA', m: 3, topic: 'spectra', q: 'Explain the three types of emission spectra with one example each.', sol: '<p>(i) Continuous emission spectrum: an unbroken band of all colours from violet to red, with no gaps. From incandescent solids, e.g. the filament of a bulb, or the carbon arc.</p><p>(ii) Line emission spectrum: sharp bright lines at definite wavelengths on a dark background. From excited atoms; characteristic of the element, e.g. atomic hydrogen or helium in a discharge tube.</p><p>(iii) Band emission spectrum: many closely spaced lines forming bands, separated by dark spaces, each band sharp at one edge and fading at the other. From excited molecules; characteristic of the molecule, e.g. ammonia gas in a discharge tube.</p>' },
      { t: 'SA', m: 3, topic: 'maxwell', q: 'Write Faraday’s law and the Ampère–Maxwell law in integral form and give the physical meaning of each.', sol: '<p>Faraday’s law: $\\oint \\vec{E}\\cdot d\\vec{l} = -\\frac{d\\Phi_B}{dt}$. The line integral of the electric field round a closed path (the induced emf) equals the negative rate of change of magnetic flux through it: a changing magnetic field produces an electric field.</p><p>Ampère–Maxwell law: $\\oint \\vec{B}\\cdot d\\vec{l} = \\mu_0 i_c + \\mu_0\\varepsilon_0\\frac{d\\Phi_E}{dt}$. A magnetic field is produced both by conduction current and by displacement current (a changing electric field).</p><p>Together they show that changing E and B fields generate each other, which leads to EM waves.</p>' },
      { t: 'SA', m: 5, topic: 'disp', q: 'What is displacement current? Explain how Maxwell modified Ampère’s circuital law, and derive the expression for displacement current.', sol: '<p><b>Displacement current</b> is the current that exists in a region where the electric flux changes with time: $i_d = \\varepsilon_0\\frac{d\\Phi_E}{dt}$.</p><p><b>Inconsistency.</b> (Draw a capacitor connected to a source, a loop round the wire, a flat surface S₁ cut by the wire and a balloon surface S₂ passing between the plates.) A time-varying current $i_c$ charges the capacitor.</p><ol><li>For S₁: $\\oint \\vec{B}\\cdot d\\vec{l} = \\mu_0 i_c$.</li><li>For S₂: no conduction current crosses the gap, so $\\oint \\vec{B}\\cdot d\\vec{l} = 0$.</li><li>Both are round the same loop, so Ampère’s law is inconsistent.</li></ol><p><b>Maxwell’s correction.</b> While charging, the field between the plates changes.</p><ol><li>By Gauss’s law, for plates of area A: $E = \\frac{q}{\\varepsilon_0 A}$, so $\\Phi_E = EA = \\frac{q}{\\varepsilon_0}$.</li><li>Differentiating: $\\frac{d\\Phi_E}{dt} = \\frac{1}{\\varepsilon_0}\\frac{dq}{dt}$.</li><li>So $\\frac{dq}{dt} = \\varepsilon_0\\frac{d\\Phi_E}{dt} = i_d$, the displacement current, equal to $i_c$ in the wire.</li><li>Through S₂ the current is $i_d = i_c$, so both surfaces now agree.</li><li>Ampère–Maxwell law: $\\oint \\vec{B}\\cdot d\\vec{l} = \\mu_0(i_c + i_d) = \\mu_0 i_c + \\mu_0\\varepsilon_0\\frac{d\\Phi_E}{dt}$.</li></ol><p>In empty space $i_c = 0$ and $\\oint \\vec{B}\\cdot d\\vec{l} = \\mu_0\\varepsilon_0\\frac{d\\Phi_E}{dt}$: a changing electric field produces a magnetic field, which makes EM waves possible. In a steady state, $i_d = 0$.</p>' },
      { t: 'SA', m: 5, topic: 'maxwell', q: 'Write down Maxwell’s equations in integral form and explain the significance of each.', sol: '<ol><li><b>Gauss’s law for electricity</b>: $\\oint \\vec{E}\\cdot d\\vec{A} = \\frac{Q_{encl}}{\\varepsilon_0}$. The net electric flux through a closed surface equals the net enclosed charge divided by $\\varepsilon_0$. Electric field lines start on positive charges and end on negative charges, so isolated charges exist.</li><li><b>Gauss’s law for magnetism</b>: $\\oint \\vec{B}\\cdot d\\vec{A} = 0$. The net magnetic flux through any closed surface is zero; magnetic lines form closed loops, so isolated magnetic monopoles do not exist.</li><li><b>Faraday’s law</b>: $\\oint \\vec{E}\\cdot d\\vec{l} = -\\frac{d\\Phi_B}{dt}$. The line integral of E round a closed path equals the negative rate of change of magnetic flux through it: a changing magnetic field produces an electric field. Generators and transformers work on this.</li><li><b>Ampère–Maxwell law</b>: $\\oint \\vec{B}\\cdot d\\vec{l} = \\mu_0 i_c + \\mu_0\\varepsilon_0\\frac{d}{dt}\\oint \\vec{E}\\cdot d\\vec{A}$. Both conduction current and displacement current produce a magnetic field. This equation ensures the existence of electromagnetic waves.</li></ol><p>Together these four equations completely describe the behaviour of charges, currents and electric and magnetic fields, and predict EM waves travelling at $c = \\frac{1}{\\sqrt{\\mu_0\\varepsilon_0}}$.</p>' },
      { t: 'SA', m: 5, topic: 'spectrum', q: 'Explain the electromagnetic spectrum. Give the source and two uses of each band.', sol: '<p>The EM spectrum is the orderly distribution of EM waves by frequency or wavelength. All bands travel at $3\\times10^{8}\\,\\text{m s}^{-1}$ in vacuum. In increasing order of frequency:</p><ol><li><b>Radio waves</b> (up to 10⁹ Hz): accelerated charges in conducting wires. Uses: radio and TV broadcasting, mobile (voice) communication.</li><li><b>Microwaves</b> (10⁹ to 10¹¹ Hz): klystron, magnetron, Gunn diode. Uses: radar for aircraft navigation and vehicle speed, microwave ovens, satellite communication.</li><li><b>Infrared</b> (10¹¹ to 4 × 10¹⁴ Hz): hot bodies, molecular rotation and vibration. Uses: TV remote, night vision, heat therapy, greenhouses, drying fruit, solar cells for satellites.</li><li><b>Visible</b> (4 × 10¹⁴ to 8 × 10¹⁴ Hz): incandescent bodies, excited atoms. Uses: vision; study of molecular and electronic structure.</li><li><b>Ultraviolet</b> (8 × 10¹⁴ to 10¹⁷ Hz): Sun, arcs, ionised gases. Uses: sterilising surgical instruments, burglar alarms, detecting fingerprints and invisible writing.</li><li><b>X-rays</b> (10¹⁷ to 10¹⁹ Hz): fast electrons suddenly stopped by a high atomic number target; inner-orbit transitions. Uses: detecting fractures and stones, crystal structure, flaws in metal products.</li><li><b>Gamma rays</b> (10¹⁸ Hz and above): transitions in radioactive nuclei. Uses: radiotherapy for cancer, killing micro-organisms in food.</li></ol><p>(A labelled spectrum chart with frequency increasing and wavelength decreasing can be drawn.)</p>' },
      { t: 'SA', m: 5, topic: 'spectra', q: 'Explain emission and absorption spectra with their types and examples. What are Fraunhofer lines?', sol: '<p><b>Emission spectra</b>: from self-luminous sources; characteristic of the source.</p><ol><li>Continuous: all colours violet to red without gaps; incandescent solids, carbon arc.</li><li>Line: sharp bright lines at definite wavelengths; excited atoms (hydrogen, helium); characteristic of the element.</li><li>Band: closely spaced lines forming bands with a sharp edge on one side and dark spaces between; excited molecules (ammonia); characteristic of the molecule.</li></ol><p><b>Absorption spectra</b>: white light passed through an absorbing medium; characteristic of the absorber.</p><ol><li>Continuous: white light through blue glass, which absorbs all but blue.</li><li>Line: light from an incandescent source through a cold gas, e.g. carbon arc light through sodium vapour gives two dark lines in the yellow.</li><li>Band: white light through iodine vapour, diluted blood or chlorophyll gives dark bands on a bright background.</li></ol><p><b>Fraunhofer lines</b>: the many dark lines in the solar spectrum, a line absorption spectrum. Comparing them with the absorption spectra of known elements identifies the elements in the Sun’s atmosphere.</p>' },
      { t: 'SA', m: 5, topic: 'props', q: 'A plane EM wave of frequency $6\\times10^{8}$ Hz travels along the z direction in a non-magnetic medium ($\\mu_r = 1$) of relative permittivity 2.25. The peak electric field, along x, is 48 N C⁻¹. Find (i) the refractive index, (ii) the speed of the wave, (iii) its wavelength in the medium, (iv) the peak magnetic field and its direction, and (v) write the equations for E and B with numerical values of k and ω.', sol: '<p>(i) $n = \\sqrt{\\varepsilon_r\\mu_r} = \\sqrt{2.25\\times1} = 1.5$.</p><p>(ii) $v = \\frac{c}{n} = \\frac{3\\times10^{8}}{1.5} = 2\\times10^{8}\\,\\text{m s}^{-1}$.</p><p>(iii) $\\lambda = \\frac{v}{f} = \\frac{2\\times10^{8}}{6\\times10^{8}} = 0.333\\,\\text{m}$ (the frequency is unchanged in the medium).</p><p>(iv) $B_0 = \\frac{E_0}{v} = \\frac{48}{2\\times10^{8}} = 2.4\\times10^{-7}\\,\\text{T}$, along the y axis (perpendicular to both E and the direction of travel).</p><p>(v) $\\omega = 2\\pi f = 2\\pi\\times6\\times10^{8} = 3.77\\times10^{9}\\,\\text{rad s}^{-1}$; $k = \\frac{2\\pi}{\\lambda} = \\frac{2\\pi}{0.333} = 18.85\\,\\text{rad m}^{-1}$.</p><p>$E_x = 48\\sin(18.85z - 3.77\\times10^{9}t)\\,\\text{N C}^{-1}$; $B_y = 2.4\\times10^{-7}\\sin(18.85z - 3.77\\times10^{9}t)\\,\\text{T}$.</p>' }
    ],
    cards: [
      ['Faraday’s law (integral form)', '$\\oint \\vec{E}\\cdot d\\vec{l} = -\\frac{d\\Phi_B}{dt}$: changing magnetic flux produces an electric field.'],
      ['Maxwell’s law of induction', '$\\oint \\vec{B}\\cdot d\\vec{l} = \\mu_0\\varepsilon_0\\frac{d\\Phi_E}{dt}$: changing electric flux produces a magnetic field.'],
      ['Displacement current', '$i_d = \\varepsilon_0\\frac{d\\Phi_E}{dt}$; exists where electric flux changes; unit ampere.'],
      ['Why Ampère’s law needed correcting', 'For a charging capacitor, the same loop gives $\\mu_0 i_c$ through S₁ (wire) and 0 through S₂ (gap).'],
      ['Ampère–Maxwell law', '$\\oint \\vec{B}\\cdot d\\vec{l} = \\mu_0 i_c + \\mu_0\\varepsilon_0\\frac{d\\Phi_E}{dt}$'],
      ['$i_d$ for a parallel plate capacitor', '$\\frac{\\varepsilon_0 A}{d}\\frac{dV}{dt} = C\\frac{dV}{dt}$, equal to the current in the leads.'],
      ['Gauss’s law for magnetism', '$\\oint \\vec{B}\\cdot d\\vec{A} = 0$: no magnetic monopoles.'],
      ['Gauss’s law for electricity', '$\\oint \\vec{E}\\cdot d\\vec{A} = \\frac{Q_{encl}}{\\varepsilon_0}$'],
      ['Source of EM waves', 'Accelerated (including oscillating) charges.'],
      ['Hertz’s 90° test', 'Rotating the ring receiver by 90° stops the spark: EM waves are transverse.'],
      ['Speed of EM waves in vacuum', '$c = \\frac{1}{\\sqrt{\\mu_0\\varepsilon_0}} = 3\\times10^{8}\\,\\text{m s}^{-1}$'],
      ['Refractive index from ε_r and μ_r', '$n = \\frac{c}{v} = \\sqrt{\\varepsilon_r\\mu_r}$'],
      ['E₀ and B₀', '$\\frac{E_0}{B_0} = c$ in vacuum, $= v$ in a medium; E and B in phase.'],
      ['Momentum of radiation', 'Absorbed: $\\frac{U}{c}$. Totally reflected: $\\frac{2U}{c}$.'],
      ['LC oscillator frequency', '$f = \\frac{1}{2\\pi\\sqrt{LC}}$'],
      ['Spectrum order (increasing f)', 'Radio, microwave, infrared, visible, ultraviolet, X-rays, gamma rays.'],
      ['Sources of microwaves', 'Klystron, magnetron, Gunn diode.'],
      ['Heat waves', 'Infrared: from hot bodies; used in remotes, night vision, heat therapy.'],
      ['Sterilising instruments', 'Ultraviolet (also burglar alarms, fingerprints, invisible writing).'],
      ['X-rays are produced by', 'Fast electrons suddenly stopped by a high atomic number target.'],
      ['Gamma rays: two uses', 'Radiotherapy for cancer; killing pathogens in food.'],
      ['Line vs band spectrum', 'Lines from excited atoms (hydrogen); bands from excited molecules (ammonia).'],
      ['Fraunhofer lines', 'Dark lines in the solar spectrum: line absorption; identify elements in the Sun’s atmosphere.']
    ],
    exam: {
      intro: 'Electromagnetic Waves is a short unit with a high return: two reliable long answers (displacement current, Maxwell’s equations), a list question (properties), and the spectrum and spectra, which supply many one-mark and short questions. The numericals are short and formula-direct.',
      steps: [
        'For the displacement current answer, always draw the capacitor with the loop, S₁ and S₂, then go in order: inconsistency, Gauss’s law, differentiate, $i_d$, Ampère–Maxwell law.',
        'For Maxwell’s equations, write all four in integral form with names, then one or two lines of meaning under each.',
        'For numericals, write the formula first, substitute with units in SI (cm² to m², mm to m, MHz to Hz), then give the answer with its unit.',
        'For the spectrum, learn the seven bands in order with one source and two uses each; draw a quick spectrum chart in long answers.',
        'For spectra, learn the three emission and three absorption types with one example each, and the line about Fraunhofer lines.'
      ],
      present: [
        'Head the long answer clearly (“Displacement current and Ampère–Maxwell law”) and number the steps.',
        'Label the capacitor figure: +q, −q, i_c, loop, S₁, S₂, E between plates.',
        'Box the final results: $i_d = \\varepsilon_0\\frac{d\\Phi_E}{dt}$, $c = \\frac{1}{\\sqrt{\\mu_0\\varepsilon_0}}$, $n = \\sqrt{\\varepsilon_r\\mu_r}$.',
        'In list questions (properties, uses), write short numbered points rather than a paragraph.'
      ],
      traps: [
        'Writing Maxwell’s law of induction with a minus sign or without $\\mu_0\\varepsilon_0$ (the textbook’s equation 5.2 is misprinted this way; write the correct form).',
        'Saying charge crosses the gap of a capacitor as displacement current.',
        'Mixing the order of infrared and microwaves, or ultraviolet and visible.',
        'Calling Fraunhofer lines an emission spectrum.',
        'Forgetting the square root in $n = \\sqrt{\\varepsilon_r\\mu_r}$ or in $c = \\frac{1}{\\sqrt{\\mu_0\\varepsilon_0}}$.'
      ],
      plan: [
        ['Day 1', 'Faraday and Maxwell induction, displacement current: learn the figure and derivation; do the displacement current lab.'],
        ['Day 2', 'Maxwell’s four equations in words; Hertz’s experiment and sources of EM waves.'],
        ['Day 3', 'Properties, E₀/B₀, refractive index and momentum; the EM wave calculator and explorer.'],
        ['Day 4', 'Spectrum and types of spectra with both sorting labs; then all practice questions and the memory cards.']
      ]
    }
  };
})();
