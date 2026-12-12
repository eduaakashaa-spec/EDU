/* Physics Studio (TN Class 12), Unit 10: Electronics and Communication (Volume 2). Data for tnphysics12_core.js. */
(function () {
  'use strict';
  var SUP = { '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹', '-': '⁻' };
  function fm(x, d) { var p = Math.pow(10, d == null ? 2 : d), v = Math.round(x * p) / p; if (v === 0) v = 0; return String(v).replace('-', '−'); }
  function sup(n) { return String(n).split('').map(function (c) { return SUP[c] || c; }).join(''); }
  function sci(x, d) { if (x === 0) return '0'; var e = Math.floor(Math.log(Math.abs(x)) / Math.LN10), m = x / Math.pow(10, e); if (Math.abs(m) >= 9.995) { m /= 10; e += 1; } return fm(m, d == null ? 2 : d) + ' × 10' + sup(e); }
  var HC = 6.6e-34 * 3e8, QE = 1.6e-19, RE = 6.4e6;

  /* drawing helpers (brand palette) */
  var INK = '#0E1B3D', NAVY = '#0E3A8A', OR = '#FF6B0A', MUT = '#5A6278', GRN = '#1F8B5C', RED = '#C23A3A';
  var F = 'font-family="Plus Jakarta Sans, sans-serif"';
  function frame(w, h) { return '<svg viewBox="0 0 ' + w + ' ' + h + '" xmlns="http://www.w3.org/2000/svg" ' + F + ' font-size="12"><rect x="1" y="1" width="' + (w - 2) + '" height="' + (h - 2) + '" rx="12" fill="#FBF7EE" stroke="#E8DFC8"/>'; }
  function ln(x1, y1, x2, y2, c, w, dash) { return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + (c || INK) + '" stroke-width="' + (w || 2) + '"' + (dash ? ' stroke-dasharray="' + dash + '"' : '') + '/>'; }
  function tx(x, y, s, o) { o = o || {}; s = String(s).replace(/_\{([^}]*)\}([^_]*)/g, function (m, a, b) { return '<tspan dy="4" font-size="11">' + a + '</tspan>' + (b ? '<tspan dy="-4">' + b + '</tspan>' : ''); }); return '<text x="' + x + '" y="' + y + '"' + (o.mid ? ' text-anchor="middle"' : o.end ? ' text-anchor="end"' : '') + (o.b ? ' font-weight="700"' : '') + ' fill="' + (o.c || INK) + '"' + (o.fs ? ' font-size="' + o.fs + '"' : '') + '>' + s + '</text>'; }
  function ar(x1, y1, x2, y2, c, w) {
    var a = Math.atan2(y2 - y1, x2 - x1), L = 9, p1 = (x2 - L * Math.cos(a - 0.4)).toFixed(1) + ',' + (y2 - L * Math.sin(a - 0.4)).toFixed(1), p2 = (x2 - L * Math.cos(a + 0.4)).toFixed(1) + ',' + (y2 - L * Math.sin(a + 0.4)).toFixed(1);
    return ln(x1, y1, x2, y2, c || NAVY, w || 1.8) + '<polygon points="' + x2 + ',' + y2 + ' ' + p1 + ' ' + p2 + '" fill="' + (c || NAVY) + '"/>';
  }
  function rc(x, y, w, h, fill, st, r) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 0) + '" fill="' + (fill || '#fff') + '" stroke="' + (st || INK) + '" stroke-width="1.8"/>'; }
  function ci(x, y, r, fill, st) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + (fill || '#fff') + '" stroke="' + (st || INK) + '" stroke-width="1.6"/>'; }
  function pl(pts, c, w, dash) { return '<polyline points="' + pts.map(function (p) { return p[0].toFixed(1) + ',' + p[1].toFixed(1); }).join(' ') + '" fill="none" stroke="' + (c || OR) + '" stroke-width="' + (w || 2) + '"' + (dash ? ' stroke-dasharray="' + dash + '"' : '') + '/>'; }
  /* diode pointing right (anode at x, cathode bar at x + 22), centred on y */
  function dR(x, y, c) { return '<polygon points="' + x + ',' + (y - 10) + ' ' + x + ',' + (y + 10) + ' ' + (x + 20) + ',' + y + '" fill="' + (c || INK) + '"/>' + ln(x + 21, y - 11, x + 21, y + 11, c || INK, 2.5); }
  /* diode pointing up (anode at bottom y + 10, cathode bar at y − 10); zener bar has bent ends */
  function dU(x, y, zen, c) { c = c || INK; return '<polygon points="' + (x - 10) + ',' + (y + 10) + ' ' + (x + 10) + ',' + (y + 10) + ' ' + x + ',' + (y - 10) + '" fill="' + c + '"/>' + ln(x - 11, y - 11, x + 11, y - 11, c, 2.5) + (zen ? ln(x - 11, y - 11, x - 15, y - 5, c, 2.5) + ln(x + 11, y - 11, x + 15, y - 17, c, 2.5) : ''); }
  function zzV(x, y1, y2, c) { var h = (y2 - y1) / 6, p = [[x, y1]]; for (var i = 0; i < 6; i++) p.push([x + (i % 2 ? 7 : -7), y1 + h * (i + 0.5)]); p.push([x, y2]); return pl(p, c || OR, 2.2); }
  function zzH(x1, x2, y, c) { var w = (x2 - x1) / 6, p = [[x1, y]]; for (var i = 0; i < 6; i++) p.push([x1 + w * (i + 0.5), y + (i % 2 ? 7 : -7)]); p.push([x2, y]); return pl(p, c || OR, 2.2); }
  function wave(x0, x1, yc, f) { var p = []; for (var i = 0; i <= 160; i++) { var t = i / 160; p.push([x0 + (x1 - x0) * t, yc - f(t)]); } return p; }
  function dot(x, y, c) { return '<circle cx="' + x + '" cy="' + y + '" r="3" fill="' + (c || INK) + '"/>'; }

  /* energy bands of an insulator, a semiconductor and a conductor */
  var FIG_BANDS = (function () {
    var s = frame(540, 270);
    s += ar(24, 220, 24, 40, MUT, 1.6) + tx(16, 34, 'Energy', { c: MUT });
    s += rc(50, 40, 130, 40, '#FFE3CF', OR) + rc(50, 175, 130, 45, '#D7E1F5', NAVY) + tx(115, 64, 'conduction band', { mid: 1 }) + tx(115, 202, 'valence band', { mid: 1 });
    s += ar(115, 90, 115, 82, INK, 1.4) + ar(115, 165, 115, 173, INK, 1.4) + ln(115, 90, 115, 165, INK, 1.4, '4 3') + tx(122, 132, 'E_{g} ≈ 6 eV', {});
    s += rc(215, 60, 130, 45, '#FFE3CF', OR) + rc(215, 150, 130, 45, '#D7E1F5', NAVY) + tx(280, 87, 'conduction band', { mid: 1 }) + tx(280, 177, 'valence band', { mid: 1 });
    s += ln(280, 110, 280, 145, INK, 1.4, '4 3') + tx(287, 132, 'E_{g} ≤ 3 eV', {});
    s += rc(380, 55, 130, 75, 'rgba(255,107,10,.25)', OR) + rc(380, 110, 130, 80, 'rgba(14,58,138,.22)', NAVY) + tx(445, 80, 'conduction band', { mid: 1 }) + tx(445, 172, 'valence band', { mid: 1 }) + tx(445, 124, 'overlap', { mid: 1, b: 1, c: RED });
    s += tx(115, 245, 'Insulator', { mid: 1, b: 1, c: NAVY, fs: 13 }) + tx(280, 245, 'Semiconductor', { mid: 1, b: 1, c: NAVY, fs: 13 }) + tx(445, 245, 'Conductor', { mid: 1, b: 1, c: NAVY, fs: 13 });
    s += tx(280, 262, 'Si: 1.1 eV, Ge: 0.7 eV', { mid: 1, c: MUT, fs: 11 });
    return s + '</svg>';
  })();

  /* p-n junction at equilibrium */
  var FIG_PN = (function () {
    var s = frame(540, 260), i, j;
    s += '<rect x="225" y="50" width="90" height="120" fill="rgba(255,107,10,.14)"/>';
    s += rc(30, 50, 480, 120, 'none', INK) + ln(270, 50, 270, 170, INK, 2);
    for (i = 0; i < 4; i++) for (j = 0; j < 3; j++) s += ci(55 + i * 45, 75 + j * 35, 6, '#fff', NAVY);
    for (i = 0; i < 4; i++) for (j = 0; j < 3; j++) s += dot(335 + i * 45, 75 + j * 35, OR).replace('r="3"', 'r="5"');
    for (j = 0; j < 3; j++) s += ci(245, 75 + j * 35, 8, '#fff', NAVY) + tx(245, 79 + j * 35, '−', { mid: 1, b: 1, c: NAVY }) + ci(295, 75 + j * 35, 8, '#fff', OR) + tx(295, 79 + j * 35, '+', { mid: 1, b: 1, c: OR });
    s += tx(120, 40, 'p-type', { mid: 1, b: 1, c: NAVY, fs: 14 }) + tx(420, 40, 'n-type', { mid: 1, b: 1, c: OR, fs: 14 });
    s += ar(300, 190, 240, 190, RED, 2) + tx(270, 206, 'field E (n to p)', { mid: 1, c: RED });
    s += ln(225, 172, 225, 222, MUT, 1, '3 3') + ln(315, 172, 315, 222, MUT, 1, '3 3') + ar(250, 222, 226, 222, MUT, 1.2) + ar(290, 222, 314, 222, MUT, 1.2) + tx(270, 240, 'depletion region (barrier V_{b})', { mid: 1, b: 1 });
    s += ci(48, 216, 6, '#fff', NAVY) + tx(60, 220, 'hole', { c: MUT }) + dot(48, 238, OR).replace('r="3"', 'r="5"') + tx(60, 242, 'free electron', { c: MUT });
    s += tx(420, 205, 'ions in the depletion', { mid: 1, c: MUT }) + tx(420, 221, 'region cannot move', { mid: 1, c: MUT });
    return s + '</svg>';
  })();

  /* V-I characteristics of a silicon diode */
  var FIG_VI = (function () {
    var s = frame(540, 300), ox = 300, oy = 170, i, p = [];
    s += ar(40, oy, 520, oy, INK, 1.6) + ar(ox, 285, ox, 22, INK, 1.6);
    s += tx(512, oy - 8, 'V_{F}', { end: 1, b: 1 }) + tx(ox + 8, 34, 'I_{F} (mA)', { b: 1 });
    s += tx(46, oy - 8, 'V_{R}', { b: 1 }) + tx(ox + 8, 282, 'I_{R} (µA)', { b: 1 });
    for (i = 0; i <= 60; i++) { var v = 0.8 * i / 60, I = 1e-6 * (Math.exp(v / 0.04) - 1); var y = oy - Math.min(I * 4.6, 140); p.push([ox + v * 230, y]); if (y <= oy - 140) break; }
    s += pl(p, OR, 2.6);
    s += pl([[ox, oy], [ox - 60, oy + 6], [ox - 190, oy + 9], [ox - 200, oy + 14], [ox - 206, oy + 40], [ox - 210, oy + 110]], NAVY, 2.4);
    s += ln(ox + 161, oy, ox + 161, oy + 12, MUT, 1.2, '3 3') + tx(ox + 161, oy + 26, '0.7 V', { mid: 1, c: MUT }) + tx(ox + 150, oy + 42, 'knee (cut-in) voltage', { mid: 1, c: MUT });
    s += tx(ox + 40, 70, 'forward bias:', { b: 1, c: OR }) + tx(ox + 40, 86, 'current rises', { c: OR }) + tx(ox + 40, 102, 'exponentially', { c: OR });
    s += tx(ox - 90, oy + 30, 'reverse saturation', { mid: 1, c: NAVY }) + tx(ox - 90, oy + 46, 'current (tiny, µA)', { mid: 1, c: NAVY });
    s += tx(ox - 180, oy + 100, 'breakdown', { b: 1, c: RED });
    s += tx(70, 60, 'Scales differ:', { c: MUT }) + tx(70, 76, 'mA above the axis,', { c: MUT }) + tx(70, 92, 'µA below it.', { c: MUT });
    return s + '</svg>';
  })();

  /* centre-tap full-wave rectifier with input and output waves */
  var FIG_FWR = (function () {
    var s = frame(560, 300), k;
    for (k = 0; k < 6; k++) s += '<path d="M60 ' + (80 + k * 25) + ' a 10 12.5 0 0 1 0 25" fill="none" stroke="' + INK + '" stroke-width="2"/>';
    for (k = 0; k < 6; k++) s += '<path d="M110 ' + (80 + k * 25) + ' a 10 12.5 0 0 0 0 25" fill="none" stroke="' + INK + '" stroke-width="2"/>';
    s += ln(82, 70, 82, 240, MUT, 2) + ln(88, 70, 88, 240, MUT, 2);
    s += ln(30, 80, 60, 80) + ln(30, 230, 60, 230) + tx(14, 160, 'AC in', { c: MUT });
    s += ln(110, 80, 110, 60) + ln(110, 60, 170, 60) + dR(170, 60) + ln(192, 60, 330, 60) + ln(330, 60, 330, 155);
    s += ln(110, 230, 110, 250) + ln(110, 250, 170, 250) + dR(170, 250) + ln(192, 250, 330, 250) + ln(330, 250, 330, 155);
    s += ln(110, 155, 160, 155) + ln(160, 155, 200, 155) + zzH(200, 290, 155) + ln(290, 155, 330, 155) + dot(330, 155) + dot(200, 155);
    s += tx(120, 52, 'M', { b: 1 }) + tx(120, 272, 'N', { b: 1 }) + tx(118, 150, 'C', { b: 1 }) + tx(181, 44, 'D₁', { mid: 1, b: 1 }) + tx(181, 278, 'D₂', { mid: 1, b: 1 });
    s += tx(340, 152, 'A', { b: 1 }) + tx(196, 146, 'B', { b: 1 }) + tx(245, 140, 'R_{L}', { mid: 1, b: 1, c: OR }) + tx(245, 194, 'output V_{o}', { mid: 1, c: OR });
    s += ar(300, 172, 220, 172, GRN, 1.4) + tx(260, 212, 'same direction both halves', { mid: 1, c: GRN, fs: 11 });
    s += tx(116, 172, 'centre tap', { c: MUT, fs: 11 });
    s += tx(455, 40, 'input (one half of secondary)', { mid: 1, c: NAVY, fs: 11 }) + ln(375, 95, 540, 95, '#c8cfdd', 1) + pl(wave(375, 540, 95, function (t) { return 35 * Math.sin(4 * Math.PI * t); }), NAVY, 2);
    s += tx(455, 165, 'output across R_{L}', { mid: 1, c: OR, fs: 11 }) + ln(375, 255, 540, 255, '#c8cfdd', 1) + pl(wave(375, 540, 255, function (t) { return 60 * Math.abs(Math.sin(4 * Math.PI * t)); }), OR, 2.2);
    s += tx(396, 285, 'D₁', { mid: 1, c: MUT, fs: 11 }) + tx(437, 285, 'D₂', { mid: 1, c: MUT, fs: 11 }) + tx(478, 285, 'D₁', { mid: 1, c: MUT, fs: 11 }) + tx(519, 285, 'D₂', { mid: 1, c: MUT, fs: 11 });
    return s + '</svg>';
  })();

  /* Zener voltage regulator */
  var FIG_ZEN = (function () {
    var s = frame(540, 250), T = 60, B = 200;
    s += ci(60, 130, 18, '#fff', NAVY) + tx(60, 126, '+', { mid: 1, b: 1, c: NAVY }) + tx(60, 142, '−', { mid: 1, b: 1, c: NAVY }) + tx(18, 134, 'V_{i}', { b: 1 });
    s += ln(60, 112, 60, T) + ln(60, T, 130, T) + zzH(130, 210, T) + ln(210, T, 420, T) + ln(60, 148, 60, B) + ln(60, B, 420, B);
    s += tx(170, 42, 'R_{s}', { mid: 1, b: 1, c: OR }) + tx(170, 90, '(dropping resistor)', { mid: 1, c: MUT, fs: 11 });
    s += ln(290, T, 290, 118) + dU(290, 130, 1, NAVY) + ln(290, 140, 290, B) + tx(318, 120, 'Zener', { b: 1, c: NAVY }) + tx(318, 136, 'V_{Z}', { b: 1, c: NAVY }) + tx(318, 152, '(reverse biased)', { c: MUT, fs: 11 });
    s += ln(420, T, 420, 95) + zzV(420, 95, 165) + ln(420, 165, 420, B) + tx(436, 134, 'R_{L}', { b: 1, c: OR });
    s += dot(290, T) + dot(290, B) + ar(232, 48, 268, 48, GRN, 1.4) + tx(250, 40, 'I', { mid: 1, b: 1, c: GRN });
    s += ar(276, 84, 276, 110, GRN, 1.4) + tx(270, 100, 'I_{Z}', { end: 1, b: 1, c: GRN });
    s += ar(406, 80, 406, 108, GRN, 1.4) + tx(400, 98, 'I_{L}', { end: 1, b: 1, c: GRN });
    s += ln(470, T, 495, T, MUT, 1) + ln(470, B, 495, B, MUT, 1) + ar(488, 118, 488, T + 4, MUT, 1) + ar(488, 142, 488, B - 4, MUT, 1) + tx(500, 134, 'V_{o}', { b: 1 });
    s += tx(270, 232, 'I = I_{Z} + I_{L}', { mid: 1, b: 1 }) + tx(420, 232, 'V_{o} = V_{Z}', { mid: 1, b: 1 });
    return s + '</svg>';
  })();

  /* optoelectronic devices */
  var FIG_OPTO = (function () {
    var s = frame(560, 260);
    s += ln(30, 80, 70, 80) + dR(70, 80, NAVY) + ln(92, 80, 140, 80) + ar(80, 60, 96, 40, OR, 1.6) + ar(92, 64, 108, 44, OR, 1.6);
    s += tx(85, 120, 'LED', { mid: 1, b: 1, c: NAVY, fs: 13 }) + tx(85, 138, 'forward biased,', { mid: 1, c: MUT, fs: 11 }) + tx(85, 152, 'arrows point out:', { mid: 1, c: MUT, fs: 11 }) + tx(85, 166, 'light is emitted', { mid: 1, c: MUT, fs: 11 });
    s += ln(200, 80, 240, 80) + dR(240, 80, NAVY) + ln(262, 80, 310, 80) + ar(266, 40, 252, 60, OR, 1.6) + ar(280, 42, 266, 62, OR, 1.6);
    s += tx(255, 120, 'Photodiode', { mid: 1, b: 1, c: NAVY, fs: 13 }) + tx(255, 138, 'reverse biased,', { mid: 1, c: MUT, fs: 11 }) + tx(255, 152, 'arrows point in:', { mid: 1, c: MUT, fs: 11 }) + tx(255, 166, 'light is detected', { mid: 1, c: MUT, fs: 11 });
    s += rc(370, 70, 160, 22, '#FFE3CF', OR) + rc(370, 92, 160, 70, '#D7E1F5', NAVY) + rc(370, 162, 160, 10, '#9aa3b8', INK);
    [395, 435, 475, 515].forEach(function (x) { s += '<rect x="' + (x - 4) + '" y="64" width="8" height="8" fill="' + INK + '"/>'; });
    s += ar(410, 22, 425, 56, OR, 1.6) + ar(450, 22, 465, 56, OR, 1.6) + ar(490, 22, 505, 56, OR, 1.6) + tx(540, 36, 'sunlight', { end: 1, c: OR, fs: 11 });
    s += tx(450, 85, 'n-type Si (thin)', { mid: 1, fs: 11 }) + tx(450, 130, 'p-type Si', { mid: 1, fs: 11 }) + tx(450, 190, 'back contact', { mid: 1, c: MUT, fs: 11 }) + tx(450, 212, 'metal fingers on top collect electrons', { mid: 1, c: MUT, fs: 11 });
    s += tx(450, 236, 'Solar cell: light makes electron-hole', { mid: 1, c: NAVY, fs: 11 }) + tx(450, 250, 'pairs; the junction field drives them apart', { mid: 1, c: NAVY, fs: 11 });
    s += tx(170, 214, 'Photon energy hν ≥ E_{g}', { mid: 1, c: INK, fs: 12 }) + tx(170, 234, 'for pair creation; LED colour set by E_{g}', { mid: 1, c: MUT, fs: 11 });
    return s + '</svg>';
  })();

  /* NPN and PNP symbols with currents */
  function bjtSym(cx, cy, npn) {
    var s = ln(cx - 60, cy, cx - 12, cy) + ln(cx - 12, cy - 28, cx - 12, cy + 28, INK, 4) + ln(cx - 12, cy - 12, cx + 22, cy - 40) + ln(cx + 22, cy - 40, cx + 22, cy - 70) + ln(cx - 12, cy + 12, cx + 22, cy + 40) + ln(cx + 22, cy + 40, cx + 22, cy + 70);
    s += '<circle cx="' + (cx + 2) + '" cy="' + cy + '" r="40" fill="none" stroke="' + MUT + '" stroke-width="1.2"/>';
    var a = Math.atan2(28, 34), hx = npn ? cx + 18 : cx - 4, hy = npn ? cy + 37 : cy + 19, d = npn ? 1 : -1;
    var bx = hx - d * 10 * Math.cos(a), by = hy - d * 10 * Math.sin(a), px = -Math.sin(a) * 5, py = Math.cos(a) * 5;
    s += '<polygon points="' + hx.toFixed(1) + ',' + hy.toFixed(1) + ' ' + (bx + px).toFixed(1) + ',' + (by + py).toFixed(1) + ' ' + (bx - px).toFixed(1) + ',' + (by - py).toFixed(1) + '" fill="' + OR + '"/>';
    s += tx(cx + 14, cy - 56, 'C', { b: 1, end: 1 }) + tx(cx - 64, cy - 8, 'B', { b: 1 }) + tx(cx + 14, cy + 66, 'E', { b: 1, end: 1 });
    return s;
  }
  var FIG_BJT = (function () {
    var s = frame(560, 260);
    s += bjtSym(140, 120, true) + bjtSym(410, 120, false);
    s += tx(140, 24, 'NPN', { mid: 1, b: 1, c: NAVY, fs: 14 }) + tx(410, 24, 'PNP', { mid: 1, b: 1, c: NAVY, fs: 14 });
    s += ar(178, 30, 178, 52, GRN, 1.4) + tx(186, 46, 'I_{C}', { b: 1, c: GRN });
    s += ar(84, 104, 104, 104, GRN, 1.4) + tx(86, 98, 'I_{B}', { b: 1, c: GRN });
    s += ar(178, 168, 178, 190, GRN, 1.4) + tx(186, 186, 'I_{E}', { b: 1, c: GRN });
    s += ar(448, 52, 448, 30, GRN, 1.4) + tx(456, 46, 'I_{C}', { b: 1, c: GRN });
    s += ar(374, 104, 354, 104, GRN, 1.4) + tx(356, 98, 'I_{B}', { b: 1, c: GRN });
    s += ar(448, 190, 448, 168, GRN, 1.4) + tx(456, 186, 'I_{E}', { b: 1, c: GRN });
    s += tx(280, 228, 'Arrow on the emitter: from p to n, the way conventional current flows.', { mid: 1, c: MUT, fs: 11 });
    s += tx(280, 248, 'In both: I_{E} = I_{B} + I_{C}', { mid: 1, b: 1 });
    return s + '</svg>';
  })();

  /* oscillator: tank circuit, amplifier and feedback */
  var FIG_OSC = (function () {
    var s = frame(560, 230);
    s += rc(40, 60, 120, 60, '#fff', NAVY, 10) + tx(100, 86, 'Tank circuit', { mid: 1, b: 1, c: NAVY }) + tx(100, 104, 'L and C', { mid: 1, c: MUT });
    s += rc(220, 60, 120, 60, '#fff', OR, 10) + tx(280, 86, 'Amplifier', { mid: 1, b: 1, c: OR }) + tx(280, 104, 'gain A', { mid: 1, c: MUT });
    s += ar(160, 90, 218, 90, INK, 1.8) + ar(340, 90, 500, 90, INK, 1.8) + tx(500, 80, 'AC output', { end: 1, b: 1 });
    s += rc(220, 150, 120, 50, '#fff', GRN, 10) + tx(280, 172, 'Feedback network', { mid: 1, b: 1, c: GRN }) + tx(280, 189, 'fraction β', { mid: 1, c: MUT });
    s += ln(420, 90, 420, 175, GRN, 1.8) + ar(420, 175, 342, 175, GRN, 1.8) + ln(218, 175, 100, 175, GRN, 1.8) + ar(100, 175, 100, 122, GRN, 1.8);
    s += tx(30, 30, 'DC supply powers the amplifier; no input signal is applied from outside.', { c: MUT, fs: 11 });
    s += tx(30, 218, 'Barkhausen: positive feedback, loop phase 0 or 2nπ, loop gain |Aβ| = 1', { b: 1, fs: 11 });
    return s + '</svg>';
  })();

  /* phase reversal in a CE amplifier */
  var FIG_PHASE = (function () {
    var s = frame(460, 200);
    s += tx(20, 36, 'input signal (base)', { b: 1, c: NAVY }) + ln(20, 70, 440, 70, '#c8cfdd', 1) + pl(wave(20, 440, 70, function (t) { return 22 * Math.sin(4 * Math.PI * t); }), NAVY, 2);
    s += tx(20, 126, 'output signal (collector)', { b: 1, c: OR }) + ln(20, 160, 440, 160, '#c8cfdd', 1) + pl(wave(20, 440, 160, function (t) { return -30 * Math.sin(4 * Math.PI * t); }), OR, 2.2);
    s += ln(72.5, 40, 72.5, 96, MUT, 1, '3 3') + ln(72.5, 132, 72.5, 192, MUT, 1, '3 3') + tx(80, 108, 'input crest meets output trough: 180° apart', { c: MUT, fs: 11 });
    return s + '</svg>';
  })();

  /* logic gate symbols */
  function gAnd(x, y, bub) { return '<path d="M' + x + ' ' + y + ' h22 a20 20 0 0 1 0 40 h-22 z" fill="#fff" stroke="' + NAVY + '" stroke-width="2"/>' + (bub ? ci(x + 47, y + 20, 4.5, '#fff', NAVY) : ''); }
  function gOr(x, y, bub, xo) { return (xo ? '<path d="M' + (x - 7) + ' ' + y + ' q14 20 0 40" fill="none" stroke="' + NAVY + '" stroke-width="2"/>' : '') + '<path d="M' + x + ' ' + y + ' q14 20 0 40 q34 0 46 -20 q-12 -20 -46 -20 z" fill="#fff" stroke="' + NAVY + '" stroke-width="2"/>' + (bub ? ci(x + 51, y + 20, 4.5, '#fff', NAVY) : ''); }
  function gNot(x, y) { return '<path d="M' + x + ' ' + (y + 2) + ' l34 18 l-34 18 z" fill="#fff" stroke="' + NAVY + '" stroke-width="2"/>' + ci(x + 39, y + 20, 4.5, '#fff', NAVY); }
  var FIG_GATES = (function () {
    var s = frame(560, 300), cols = [40, 220, 400], rows = [40, 170];
    var G = [['AND', 'and', 0, 'Y = A·B', 0], ['OR', 'or', 0, 'Y = A + B', 0], ['NOT', 'not', 0, 'Y = ', 'A'], ['NAND', 'and', 1, 'Y = ', 'A·B'], ['NOR', 'or', 1, 'Y = ', 'A + B'], ['EX-OR', 'xor', 0, 'Y = A ⊕ B', 0]];
    G.forEach(function (g, i) {
      var x = cols[i % 3] + 40, y = rows[i < 3 ? 0 : 1] + 20, outx = g[1] === 'not' ? x + 44 : g[1] === 'and' ? (g[2] ? x + 52 : x + 42) : (g[2] ? x + 56 : x + 46);
      if (g[1] === 'not') s += ln(x - 30, y + 20, x, y + 20) + gNot(x, y) + tx(x - 34, y + 24, 'A', { end: 1, b: 1 });
      else s += ln(x - 30, y + 12, x + 4, y + 12) + ln(x - 30, y + 28, x + 4, y + 28) + (g[1] === 'and' ? gAnd(x, y, g[2]) : gOr(x, y, g[2], g[1] === 'xor')) + tx(x - 34, y + 16, 'A', { end: 1, b: 1 }) + tx(x - 34, y + 32, 'B', { end: 1, b: 1 });
      s += ln(outx, y + 20, x + 90, y + 20) + tx(x + 94, y + 24, 'Y', { b: 1 });
      s += tx(x + 20, y - 8, g[0], { mid: 1, b: 1, c: OR, fs: 13 });
      s += '<text x="' + (x + 20) + '" y="' + (y + 64) + '" text-anchor="middle" fill="' + INK + '">' + g[3] + (g[4] ? '<tspan style="text-decoration:overline">' + g[4] + '</tspan>' : '') + '</text>';
    });
    s += tx(280, 288, 'A bubble at the output means NOT. NAND = AND + NOT; NOR = OR + NOT.', { mid: 1, c: MUT, fs: 11 });
    return s + '</svg>';
  })();

  /* baseband, carrier, AM and FM waves */
  var FIG_MOD = (function () {
    var s = frame(560, 330), X0 = 130, X1 = 540;
    var m = function (t) { return Math.sin(2 * Math.PI * 2 * t); };
    s += tx(20, 50, 'Baseband', { b: 1, c: NAVY }) + tx(20, 64, 'signal', { c: MUT, fs: 11 }) + pl(wave(X0, X1, 52, function (t) { return 22 * m(t); }), NAVY, 2);
    s += tx(20, 122, 'Carrier', { b: 1, c: GRN }) + tx(20, 136, 'wave', { c: MUT, fs: 11 }) + pl((function () { var p = []; for (var i = 0; i <= 600; i++) { var t = i / 600; p.push([X0 + (X1 - X0) * t, 124 - 20 * Math.sin(2 * Math.PI * 24 * t)]); } return p; })(), GRN, 1.4);
    s += tx(20, 196, 'AM', { b: 1, c: OR }) + tx(20, 210, 'amplitude varies', { c: MUT, fs: 11 }) + pl((function () { var p = []; for (var i = 0; i <= 600; i++) { var t = i / 600; p.push([X0 + (X1 - X0) * t, 200 - (20 + 12 * m(t)) * Math.sin(2 * Math.PI * 24 * t)]); } return p; })(), OR, 1.4);
    s += pl(wave(X0, X1, 200, function (t) { return 20 + 12 * m(t); }), MUT, 1, '3 3') + pl(wave(X0, X1, 200, function (t) { return -(20 + 12 * m(t)); }), MUT, 1, '3 3');
    s += tx(20, 278, 'FM', { b: 1, c: RED }) + tx(20, 292, 'frequency varies', { c: MUT, fs: 11 }) + pl((function () { var p = [], ph = 0; for (var i = 0; i <= 900; i++) { var t = i / 900; ph += 2 * Math.PI * (24 + 12 * m(t)) / 900; p.push([X0 + (X1 - X0) * t, 280 - 22 * Math.sin(ph)]); } return p; })(), RED, 1.3);
    s += tx(335, 322, 'FM waves crowd where the baseband is high and spread where it is low.', { mid: 1, c: MUT, fs: 11 });
    return s + '</svg>';
  })();

  /* block diagram of a communication system */
  var FIG_COMM = (function () {
    var s = frame(560, 250);
    var box = function (x, y, w, t1, t2, c) { return rc(x, y, w, 46, '#fff', c || NAVY, 8) + tx(x + w / 2, y + 20, t1, { mid: 1, b: 1, c: c || NAVY, fs: 11 }) + (t2 ? tx(x + w / 2, y + 36, t2, { mid: 1, c: MUT, fs: 11 }) : ''); };
    s += box(20, 40, 100, 'Information', 'source') + box(150, 40, 100, 'Input', 'transducer') + box(280, 40, 110, 'Transmitter', 'amp, osc, modulator') + ar(120, 63, 148, 63, INK, 1.6) + ar(250, 63, 278, 63, INK, 1.6) + ar(390, 63, 440, 63, INK, 1.6);
    s += ln(450, 63, 450, 30) + '<path d="M440 22 L450 34 L460 22 z" fill="none" stroke="' + INK + '" stroke-width="2"/>' + tx(468, 30, 'transmitting', { fs: 11 }) + tx(468, 44, 'antenna', { fs: 11 });
    s += rc(470, 95, 70, 70, 'rgba(255,107,10,.12)', OR, 8) + tx(505, 125, 'Channel', { mid: 1, b: 1, c: OR, fs: 11 }) + tx(505, 141, 'wire or air', { mid: 1, c: MUT, fs: 11 }) + ar(450, 70, 480, 95, OR, 1.6) + ar(505, 165, 470, 190, OR, 1.6);
    s += ar(420, 135, 466, 132, RED, 1.4) + tx(416, 130, 'noise', { end: 1, b: 1, c: RED });
    s += ln(450, 200, 450, 186) + '<path d="M440 178 L450 190 L460 178 z" fill="none" stroke="' + INK + '" stroke-width="2"/>' + tx(462, 200, 'receiving', { fs: 11 }) + tx(462, 213, 'antenna', { fs: 11 });
    s += box(280, 190, 110, 'Receiver', 'demodulator, amp') + box(150, 190, 100, 'Output', 'transducer') + box(20, 190, 100, 'Destination', 'speaker, screen', GRN);
    s += ar(440, 213, 392, 213, INK, 1.6) + ar(280, 213, 252, 213, INK, 1.6) + ar(150, 213, 122, 213, INK, 1.6);
    s += tx(200, 150, 'Repeaters on the way boost a weak signal.', { mid: 1, c: MUT, fs: 11 });
    return s + '</svg>';
  })();

  /* ground, sky and space waves */
  var FIG_PROP = (function () {
    var s = frame(560, 290), ey = function (x) { var t = (x - 20) / 520; return 262 - 110 * t * (1 - t); }, iy = function (x) { var t = (x - 20) / 520; return 88 - 120 * t * (1 - t); };
    s += '<path d="M20 262 Q280 207 540 262 L540 288 L20 288 z" fill="#E4EEDC" stroke="' + GRN + '" stroke-width="2"/>';
    s += '<path d="M20 88 Q280 28 540 88 L540 64 Q280 4 20 64 z" fill="rgba(14,58,138,.12)" stroke="' + NAVY + '" stroke-width="1"/>' + tx(280, 40, 'ionosphere (about 50 km to 400 km up)', { mid: 1, c: NAVY, fs: 11 });
    var tX = 70, tY = ey(70) - 50, rX = 215, rY = ey(215) - 40;
    s += ln(tX, ey(tX), tX, tY, INK, 3) + tx(tX - 6, tY - 6, 'T', { end: 1, b: 1 }) + ln(rX, ey(rX), rX, rY, INK, 3) + tx(rX + 6, rY - 4, 'R', { b: 1 });
    s += ar(tX, tY, rX, rY, OR, 2) + tx(150, rY - 18, 'space wave (line of sight)', { mid: 1, c: OR, fs: 11 });
    var gp = []; for (var x = tX; x <= 170; x += 4) gp.push([x, ey(x) - 6]); s += pl(gp, GRN, 2.2, '6 3') + tx(120, ey(120) + 18, 'ground wave', { mid: 1, c: GRN, fs: 11 });
    s += ar(tX, tY, 290, iy(290) + 2, RED, 1.8) + ar(290, iy(290) + 2, 500, ey(500) - 2, RED, 1.8) + tx(380, 120, 'sky wave', { mid: 1, b: 1, c: RED, fs: 12 });
    s += ln(tX, ey(tX) + 6, tX, 286, MUT, 1, '3 3') + ln(500, ey(500), 500, 286, MUT, 1, '3 3') + tx(290, 282, 'skip distance', { mid: 1, c: MUT, fs: 11 });
    s += tx(335, Math.round(ey(335) - 8), 'skip zone: no wave', { mid: 1, c: MUT, fs: 11 });
    return s + '</svg>';
  })();

  /* line-of-sight range from the antenna height */
  var FIG_LOS = (function () {
    var s = frame(400, 270), O = [140, 260], R = 150, T = [140, 70], th = Math.acos(R / 190), Q = [140 + R * Math.sin(th), 260 - R * Math.cos(th)];
    s += '<circle cx="140" cy="260" r="150" fill="#E4EEDC" stroke="' + GRN + '" stroke-width="2"/>';
    s += ln(140, 110, 140, 70, INK, 3) + ln(T[0], T[1], Q[0], Q[1], OR, 2.4) + ln(O[0], O[1], Q[0], Q[1], NAVY, 1.8) + ln(O[0], O[1], 140, 110, NAVY, 1.8, '4 3');
    s += dot(140, 260) + tx(128, 256, 'O', { b: 1 }) + tx(128, 66, 'T', { b: 1 }) + tx(Q[0] + 6, Q[1] + 2, 'Q', { b: 1 }) + tx(126, 114, 'P', { b: 1 });
    s += tx(150, 94, 'h', { b: 1, c: INK }) + tx(196, 92, 'd', { b: 1, c: OR, fs: 14 }) + tx(196, 202, 'R', { b: 1, c: NAVY }) + tx(122, 190, 'R', { b: 1, c: NAVY });
    s += tx(236, 40, 'The radius OQ meets', { c: MUT, fs: 11 }) + tx(236, 54, 'the tangent TQ at 90°.', { c: MUT, fs: 11 });
    s += tx(298, 176, 'OT = R + h', { b: 1, fs: 12 }) + tx(298, 194, 'OQ = R', { b: 1, fs: 12 }) + tx(298, 212, 'TQ = d', { b: 1, fs: 12 });
    return s + '</svg>';
  })();

  window.TP12 = {
    id: 'u10', name: 'TN Class 12 Physics',
    lead: 'This unit has two halves. The first is semiconductor electronics: energy bands, doping, the p-n junction diode and its uses (rectifier, Zener regulator, LED, photodiode, solar cell), the transistor as a switch, an amplifier and an oscillator, and digital logic with gates, Boolean algebra and De Morgan’s theorems. The second is communication: modulation, the parts of a communication system, how radio waves travel, and the systems we use every day, from satellites and optical fibres to RADAR, mobile phones, the internet and GPS. There are only a few derivations, so marks come from clear diagrams, neat truth tables, correct definitions and short numericals done step by step.',
    path: [
      ['Bands and doping first', 'Learn the band picture of insulators, semiconductors and conductors, and which dopant makes n-type or p-type. Everything after this builds on majority and minority carriers.'],
      ['Diodes with diagrams', 'Draw the p-n junction, the V-I curve, the two rectifiers and the Zener regulator until you can do them from memory. Then work the diode and Zener problems in the Diode lab.'],
      ['Transistor in three jobs', 'Learn the symbols and $I_E = I_B + I_C$, derive the α and β relation, then the switch, the CE amplifier (with its 180° phase change) and the oscillator with the Barkhausen conditions.'],
      ['Logic on paper', 'Write the truth table and Boolean expression of each gate, prove both De Morgan theorems by truth table, and simplify small expressions with the Boolean laws. Use the Logic gate lab to test yourself.'],
      ['Communication as lists', 'Make one page each for modulation (AM, FM, PM with merits and limits), the block diagram, the three propagation modes and the applications (satellite, fibre, RADAR, mobile, internet, GPS, agriculture, fisheries, mining).'],
      ['Practise like the paper', 'Do every question in the Practise tab on paper, especially the 3-mark explanations and the 5-mark diagram answers, then the memory cards twice.']
    ],
    cold: [
      ['$E_g = E_c - E_V$', 'Band gap: about 6 eV for an insulator, below 3 eV for a semiconductor (Si 1.1 eV, Ge 0.7 eV), zero (bands overlap) for a conductor.'],
      ['0.7 V and 0.3 V', 'Barrier potential and knee voltage of silicon and germanium diodes. Subtract it in a circuit problem unless the diode is ideal.'],
      ['40.6% and 81.2%', 'Maximum efficiency of the half-wave and the full-wave rectifier.'],
      ['$I_E = I_B + I_C$, $\\alpha = \\frac{\\beta}{1+\\beta}$', 'The transistor current relation and the link between the CB gain α and the CE gain β.'],
      ['$\\overline{A+B} = \\overline{A}\\cdot\\overline{B}$, $\\overline{A\\cdot B} = \\overline{A}+\\overline{B}$', 'De Morgan’s first and second theorems, proved by truth table.'],
      ['$d = \\sqrt{2Rh}$', 'Line-of-sight range of a space wave from an antenna of height h. For two antennas add the two ranges.']
    ],
    topics: [
      {
        id: 'bands', icon: '🧱', name: 'Energy bands and semiconductors', sec: '10.1.1, 10.1.2, 10.2.1 and 10.2.2',
        idea: '<p>In a single atom an electron has sharp energy levels. In a solid, millions of atoms sit close together and these levels spread into <b>bands</b>. The band filled by the valence electrons is the <b>valence band</b> (top edge $E_V$). The empty band above it, which electrons can jump into when they gain energy, is the <b>conduction band</b> (bottom edge $E_c$). The gap between them is the <b>forbidden energy gap</b> $E_g = E_c - E_V$: no electron can have an energy inside it.</p>' +
          '<p>The gap decides the material. An <b>insulator</b> has a wide gap (about 6 eV), so no electron can cross it at room temperature. In a <b>conductor</b> the two bands overlap, so there are always free electrons. A <b>semiconductor</b> has a narrow gap, less than 3 eV (1.1 eV for silicon, 0.7 eV for germanium at room temperature), so heat lifts a few electrons across. As temperature rises more electrons cross, so the resistance of a semiconductor <b>falls</b> with temperature: it has a negative temperature coefficient of resistance.</p>' +
          '<p>A pure semiconductor is <b>intrinsic</b>. Each Si atom makes four covalent bonds. When heat breaks a bond, a free electron goes to the conduction band and leaves a <b>hole</b> in the valence band, which behaves like a positive charge. So the number of electrons equals the number of holes, and the current is $I = I_e + I_h$. At 0 K it is an insulator.</p>' +
          '<p>Adding a tiny amount of impurity (about 100 ppm) is <b>doping</b>, and the result is an <b>extrinsic</b> semiconductor. A pentavalent dopant (P, As, Sb) gives a spare electron: a <b>donor</b> level just below the conduction band, so the material is <b>n-type</b> with electrons as majority carriers. A trivalent dopant (B, Al, Ga, In) leaves a hole: an <b>acceptor</b> level just above the valence band, so the material is <b>p-type</b> with holes as majority carriers. Both types are still electrically neutral, because neutral atoms are added.</p>',
        fig: FIG_BANDS, cap: 'Band diagrams. The size of the forbidden gap, E<sub>g</sub>, separates insulators, semiconductors and conductors.',
        f: [['$E_g = E_c - E_V$', 'forbidden energy gap: bottom of the conduction band minus top of the valence band'], ['Insulator', 'E<sub>g</sub> about 6 eV; resistivity 10¹¹ to 10¹⁹ Ω m'], ['Semiconductor', 'E<sub>g</sub> below 3 eV (Si 1.1 eV, Ge 0.7 eV); resistivity 10⁻⁵ to 10⁶ Ω m'], ['Conductor', 'bands overlap; resistivity 10⁻⁸ to 10⁻² Ω m'], ['$I = I_e + I_h$', 'current in a semiconductor is carried by electrons and holes together'], ['n-type', 'pentavalent dopant (P, As, Sb), donor level below the conduction band (about 0.01 eV in Ge, 0.05 eV in Si), majority carriers electrons'], ['p-type', 'trivalent dopant (B, Al, Ga, In), acceptor level above the valence band, majority carriers holes']],
        ex: [
          ['Find the longest wavelength of light that can create an electron-hole pair in silicon (E<sub>g</sub> = 1.1 eV). Take h = 6.6 × 10⁻³⁴ J s.', 'The photon energy must be at least E<sub>g</sub>: $E_g = \\frac{hc}{\\lambda}$, so $\\lambda = \\frac{hc}{E_g}$.<br>E<sub>g</sub> = 1.1 × 1.6 × 10⁻¹⁹ = 1.76 × 10⁻¹⁹ J.<br>λ = (6.6 × 10⁻³⁴ × 3 × 10⁸) / (1.76 × 10⁻¹⁹) = 1.125 × 10⁻⁶ m = <b>1125 nm</b> (infrared). Longer wavelengths cannot break a bond.'],
          ['In an intrinsic semiconductor the electron current is 2 mA and the hole current is 1.2 mA. Find the total current.', 'I = I<sub>e</sub> + I<sub>h</sub> = 2 + 1.2 = <b>3.2 mA</b>. Both carriers add, because electrons move one way and holes the other, and both make conventional current in the same direction.'],
          ['Pure germanium is doped with arsenic. Name the type of semiconductor, its majority carriers and its net charge.', 'Arsenic is pentavalent (Group V), so it donates an electron: <b>n-type</b>. Majority carriers: <b>electrons</b>; minority carriers: holes. The crystal is <b>electrically neutral</b>, since each donor atom that gives an electron becomes a fixed positive ion.']
        ],
        rules: [['Pentavalent makes n, trivalent makes p.', 'Count the valence electrons: five means an extra electron (n), three means a missing one (p). Do not go by the letter of the element.'], ['Heat lowers the resistance of a semiconductor.', 'The opposite of a metal: more carriers are freed, so its temperature coefficient of resistance is negative.']],
        hooks: [['Donor gives, acceptor takes.', 'Donor atoms give electrons (n-type); acceptor atoms take electrons, creating holes (p-type).'], ['1.1 for Si, 0.7 for Ge', 'Band gaps in eV at room temperature. The barrier potentials 0.7 V and 0.3 V are different numbers: do not mix them.']],
        mist: ['Saying an n-type semiconductor is negatively charged. It is neutral.', 'Writing the band gap of germanium as 0.3 eV (that is its barrier potential in volts).', 'Saying electrons can sit in the forbidden gap of a pure crystal.', 'Calling the conduction band empty in a conductor: in a conductor the bands overlap.'],
        board: 'Part I asks band gap values, dopant types and majority carriers. Part II asks you to distinguish intrinsic and extrinsic semiconductors or to explain why resistance falls with temperature. Part III may ask the band classification of solids with diagrams.',
        ask: ['1 mark: majority carriers in p-type', '1 mark: band gap of silicon', '2 marks: intrinsic and extrinsic', '3 marks: classify solids by energy bands']
      },
      {
        id: 'pn', icon: '➡️', name: 'P-N junction diode and its characteristics', sec: '10.3.1, 10.3.2 and 10.3.3',
        idea: '<p>When a p region and an n region are made in one crystal, electrons diffuse from n to p and holes from p to n: this is the <b>diffusion current</b> of majority carriers. Near the junction they recombine and leave behind fixed ions: negative ions on the p side and positive ions on the n side. This thin layer with no free carriers is the <b>depletion region</b>. The ions set up an electric field from n to p, which pushes minority carriers across as a <b>drift current</b> in the opposite direction. At equilibrium the two are equal, so no net current flows. The potential difference across the depletion layer is the <b>barrier potential</b> $V_b$: about 0.7 V for Si and 0.3 V for Ge at 25 °C.</p>' +
          '<p><b>Forward bias</b>: p to the positive terminal, n to the negative. The barrier and the depletion width shrink, and once the applied voltage passes the <b>knee (threshold, cut-in) voltage</b> (0.7 V for Si, 0.3 V for Ge) the current rises exponentially. The curve is non-linear, so a diode does not obey Ohm’s law. Its <b>forward resistance</b> is $r_F = \\frac{\\Delta V_F}{\\Delta I_F}$.</p>' +
          '<p><b>Reverse bias</b>: n to positive, p to negative. The barrier and depletion width grow, majority carriers are stopped, and only a tiny <b>reverse saturation current</b> (µA) of thermally made minority carriers flows. It hardly depends on the voltage but strongly on temperature (it doubles for every 10 °C rise in a Si diode). At the <b>breakdown voltage</b> the reverse current rises sharply and may destroy the junction. An <b>ideal diode</b> is a perfect conductor in forward bias and a perfect insulator in reverse bias.</p>',
        fig: FIG_PN, cap: 'P-N junction at equilibrium. The fixed ions in the depletion region set up a field from n to p, and the barrier potential V<sub>b</sub>.',
        f: [['$V_b \\approx 0.7\\,\\text{V}$ (Si), $0.3\\,\\text{V}$ (Ge)', 'barrier potential at 25 °C; equal to the knee voltage of the forward curve'], ['Forward bias', 'p to +, n to −: depletion layer narrows, large current (mA)'], ['Reverse bias', 'p to −, n to +: depletion layer widens, tiny reverse saturation current (µA)'], ['$r_F = \\frac{\\Delta V_F}{\\Delta I_F}$', 'forward resistance from the slope of the forward curve'], ['$I = \\frac{V - V_{knee}}{R}$', 'current in a series circuit with a real diode (use V<sub>knee</sub> = 0 for an ideal diode)'], ['Reverse saturation current', 'set by minority carriers; doubles for every 10 °C rise (Si)']],
        ex: [
          ['A silicon diode is joined in forward bias in series with a 2 kΩ resistor across a 5.7 V supply. Find the current.', 'Drop across the diode = 0.7 V, so the voltage across R is 5.7 − 0.7 = 5.0 V.<br>$I = \\frac{V - 0.7}{R} = \\frac{5.0}{2000}$ = 2.5 × 10⁻³ A = <b>2.5 mA</b>.'],
          ['An ideal diode is in series with a 10 Ω resistor and a 12 V battery. Find the current (a) in forward bias and (b) when the diode is reversed.', '(a) An ideal diode has no drop: I = V/R = 12/10 = <b>1.2 A</b>.<br>(b) Reverse biased, the ideal diode is an open switch: I = <b>0</b>.'],
          ['On the forward curve of a diode, the current rises from 10 mA to 30 mA when the voltage rises from 0.70 V to 0.75 V. Find the forward resistance.', '$r_F = \\frac{\\Delta V_F}{\\Delta I_F} = \\frac{0.75 - 0.70}{(30 - 10)\\times10^{-3}} = \\frac{0.05}{0.02}$ = <b>2.5 Ω</b>.'],
          ['A germanium diode joins point A (at +4.3 V) to point B (at −1.0 V) through a 500 Ω resistor, with its anode towards A. Find the current.', 'Total voltage = 4.3 − (−1.0) = 5.3 V. The Ge diode takes 0.3 V, so V across R = 5.0 V.<br>I = 5.0 / 500 = 0.01 A = <b>10 mA</b>.']
        ],
        rules: [['Subtract the knee voltage.', 'Only for a real diode. If the question says ideal, the diode drop is zero.'], ['Reverse current hardly depends on voltage.', 'But it rises fast with temperature, because it comes from thermally made minority carriers.']],
        hooks: [['P to Positive is forward.', 'p side to the positive terminal: the barrier is pushed down and current flows.'], ['Diffusion by majority, drift by minority.', 'Diffusion current is caused by the carrier crowd; drift current is caused by the junction field.']],
        mist: ['Forgetting to subtract 0.7 V (Si) or 0.3 V (Ge) in a circuit problem.', 'Saying the depletion region is full of free carriers; it has only fixed ions.', 'Writing that the diode obeys Ohm’s law.', 'Taking the reverse saturation current to grow steadily with reverse voltage.'],
        board: 'Part I asks the barrier potential, what happens to the depletion layer, or a one-line diode circuit. Part III asks the formation of the p-n junction or forward and reverse characteristics with a graph. Part IV can ask the full explanation of the p-n junction and its characteristics.',
        ask: ['1 mark: depletion width in reverse bias', '2 marks: define barrier potential', '3 marks: formation of a p-n junction', '5 marks: V-I characteristics with graph', 'Numerical: current through a Si diode'],
        lab: 'diodecalc'
      },
      {
        id: 'rect', icon: '〰️', name: 'Rectifiers, breakdown and the Zener regulator', sec: '10.3.4, 10.3.5 and 10.3.6',
        idea: '<p>A <b>rectifier</b> changes AC into DC using the one-way action of a diode. In a <b>half-wave rectifier</b> (transformer, one diode, load $R_L$) the diode conducts only in the positive half cycle; in the negative half it is reverse biased and the output is zero. Its maximum efficiency is <b>40.6%</b>.</p>' +
          '<p>A <b>full-wave rectifier</b> uses a centre-tap transformer and two diodes. In the positive half cycle M is positive and N negative with respect to the centre tap C, so D₁ conducts along M, D₁, A, B, C. In the negative half N is positive, so D₂ conducts along N, D₂, A, B, C. The current through $R_L$ flows the same way in both halves, so both halves appear at the output. Its maximum efficiency is <b>81.2%</b>, twice the half-wave value. Both outputs are pulsating DC, so a filter and a regulator follow in a real power supply.</p>' +
          '<p><b>Breakdown</b> in reverse bias happens in two ways. <b>Avalanche breakdown</b> is in lightly doped junctions with a wide depletion layer: carriers are accelerated and knock out more carriers by collision. <b>Zener breakdown</b> is in heavily doped junctions with a thin depletion layer: the field (about 3 × 10⁷ V m⁻¹) breaks covalent bonds directly, at a lower reverse voltage.</p>' +
          '<p>A <b>Zener diode</b> is a heavily doped Si diode made to work in reverse breakdown, where its voltage $V_Z$ stays almost constant over a wide range of current. As a <b>voltage regulator</b> it is placed in reverse bias across the load, with a series <b>dropping resistor</b> $R_s$. If the input rises, the Zener takes more current, the extra voltage drops across $R_s$, and the output stays $V_Z$; if the input falls, the Zener takes less current. This works as long as the input is above $V_Z$.</p>',
        fig: FIG_FWR, cap: 'Centre-tap full-wave rectifier. D₁ conducts in one half cycle and D₂ in the other; the current through R<sub>L</sub> keeps one direction.',
        f: [['Half-wave: efficiency 40.6%', 'only one half cycle reaches the load'], ['Full-wave: efficiency 81.2%', 'both half cycles reach the load, through D₁ and D₂ in turn'], ['$I = \\frac{V_i - V_Z}{R_s}$', 'current through the dropping resistor in a Zener regulator'], ['$I_L = \\frac{V_Z}{R_L}$, $I_Z = I - I_L$', 'load current and Zener current'], ['Avalanche breakdown', 'light doping, wide depletion layer, carrier multiplication by collision'], ['Zener breakdown', 'heavy doping, thin depletion layer, strong field breaks covalent bonds']],
        ex: [
          ['A Zener diode of V<sub>Z</sub> = 6 V is used with a 500 Ω dropping resistor, a 12 V input and a 1.5 kΩ load. Find the current through the resistor, the load current and the Zener current.', 'Drop across R<sub>s</sub> = 12 − 6 = 6 V, so $I = \\frac{6}{500}$ = 0.012 A = <b>12 mA</b>.<br>$I_L = \\frac{V_Z}{R_L} = \\frac{6}{1500}$ = <b>4 mA</b>.<br>$I_Z = I - I_L$ = 12 − 4 = <b>8 mA</b>.'],
          ['A 12 V Zener regulator must give a load current of 20 mA with a Zener current of 5 mA from a 20 V supply. Find the dropping resistance.', 'I = I<sub>Z</sub> + I<sub>L</sub> = 5 + 20 = 25 mA.<br>$R_s = \\frac{V_i - V_Z}{I} = \\frac{20 - 12}{0.025}$ = <b>320 Ω</b>.'],
          ['The AC power fed to a rectifier is 50 W. Find the greatest DC power it can deliver if it is (a) half-wave, (b) full-wave.', '(a) P = 0.406 × 50 = <b>20.3 W</b>.<br>(b) P = 0.812 × 50 = <b>40.6 W</b>.'],
          ['The secondary of a centre-tap transformer has 240 V across its two ends. What voltage does each diode of a full-wave rectifier see from its half of the winding?', 'The centre tap is at zero, so each end is ±120 V with respect to it. Each diode works from <b>120 V</b>, half the full secondary voltage.']
        ],
        rules: [['Zener in reverse, LED in forward.', 'A Zener regulates only in reverse breakdown; in forward bias it behaves like an ordinary diode (about 0.7 V).'], ['I = I<sub>Z</sub> + I<sub>L</sub>.', 'Find the current in R<sub>s</sub> from the voltage across R<sub>s</sub>, not from the input voltage.']],
        hooks: [['Full wave doubles: 40.6 to 81.2', 'The full-wave efficiency is exactly twice the half-wave one.'], ['Z for Zener, Z for zero change', 'The voltage across a Zener in breakdown hardly changes.']],
        mist: ['Using the input voltage instead of V<sub>i</sub> − V<sub>Z</sub> to find the current in R<sub>s</sub>.', 'Drawing the Zener in forward bias in the regulator circuit.', 'Saying the full-wave output is pure DC; it is still pulsating.', 'Swapping avalanche (light doping) and Zener (heavy doping) breakdown.'],
        board: 'Part III often asks the half-wave rectifier or Zener regulator with a diagram. Part IV asks the full-wave rectifier with circuit and waveforms. Part II asks avalanche versus Zener breakdown, and a Zener current problem.',
        ask: ['1 mark: efficiency of a full-wave rectifier', '2 marks: avalanche and Zener breakdown', '3 marks: Zener as voltage regulator', '5 marks: full-wave rectifier with diagram', 'Numerical: Zener current'],
        lab: 'rectlab'
      },
      {
        id: 'opto', icon: '💡', name: 'Optoelectronic devices', sec: '10.3.7',
        idea: '<p>Optoelectronic devices turn electrical energy into light or light into electrical energy. All three in the book are p-n junctions.</p>' +
          '<p>A <b>light emitting diode (LED)</b> is <b>forward biased</b>. Electrons from the n side and holes from the p side cross the junction and recombine. When the recombination is radiative, the energy is given out as a photon of energy close to the band gap: this is <b>electroluminescence</b>. The colour depends on the band gap: SiC gives blue, AlGaP green, GaAsP red, and GaInN is used for white LEDs. Uses: indicator lamps, seven-segment displays, traffic signals, emergency vehicle lights and the infrared LEDs of TV and AC remote controls.</p>' +
          '<p>A <b>photodiode</b> works the other way: it turns light into current. It is <b>reverse biased</b> and has a small window. A photon with energy at least $E_g$ makes an electron-hole pair in the depletion region; the field sweeps them apart and a <b>photocurrent</b> flows that grows with the light intensity. With no light only a tiny <b>dark current</b> flows. Uses: alarms, counting items on a conveyor belt, CD players, smoke detectors and CT scan detectors.</p>' +
          '<p>A <b>solar cell</b> (photovoltaic cell) makes an emf with no bias at all. Light makes electron-hole pairs near the junction; the junction field sends electrons to the thin n-type layer (collected by the front metal fingers) and holes to the p-type layer (collected by the back contact). Cells are joined into panels and arrays. Uses: calculators, watches, satellites, portable supplies and power stations.</p>',
        fig: FIG_OPTO, cap: 'Symbols of the LED (arrows out) and photodiode (arrows in), and the layers of a silicon solar cell.',
        f: [['$E_g = h\\nu = \\frac{hc}{\\lambda}$', 'photon energy from an LED is about the band gap'], ['$\\lambda = \\frac{hc}{E_g}$', 'wavelength of the LED light; larger band gap gives shorter wavelength'], ['LED', 'forward biased; electroluminescence'], ['Photodiode', 'reverse biased; photocurrent rises with intensity; dark current with no light'], ['Solar cell', 'no bias; photovoltaic effect gives an emf'], ['LED colours', 'SiC blue, AlGaP green, GaAsP red, GaInN white']],
        ex: [
          ['An LED is made of a material with band gap 2.3 eV. Find the wavelength of its light and its colour. (h = 6.6 × 10⁻³⁴ J s)', '$\\lambda = \\frac{hc}{E_g}$; E<sub>g</sub> = 2.3 × 1.6 × 10⁻¹⁹ = 3.68 × 10⁻¹⁹ J.<br>λ = (6.6 × 10⁻³⁴ × 3 × 10⁸) / (3.68 × 10⁻¹⁹) = 5.38 × 10⁻⁷ m = <b>538 nm</b>, which is <b>green</b>.'],
          ['A red LED gives light of wavelength 620 nm. Find the band gap of its material in eV.', '$E_g = \\frac{hc}{\\lambda} = \\frac{6.6\\times10^{-34}\\times3\\times10^{8}}{620\\times10^{-9}}$ = 3.19 × 10⁻¹⁹ J.<br>In eV: 3.19 × 10⁻¹⁹ / 1.6 × 10⁻¹⁹ = <b>2.0 eV</b>.'],
          ['Why is a photodiode used in reverse bias?', 'In reverse bias the dark current is tiny, so the current is almost all photocurrent, made by light in the depletion region. A small change in light then gives a clear change in current. In forward bias the large forward current would swamp the photocurrent.']
        ],
        rules: [['Arrows out for LED, arrows in for photodiode.', 'The solar cell needs no external bias at all.'], ['Bigger band gap, bluer light.', 'λ = hc/E<sub>g</sub>: blue SiC has a larger gap than red GaAsP.']],
        hooks: [['LED: Light Exits; photodiode: Photons Drive it', 'An LED gives out light; a photodiode is driven by light falling on it.'], ['hc ≈ 1.98 × 10⁻²⁵ J m', 'With h = 6.6 × 10⁻³⁴ and c = 3 × 10⁸. Divide by the gap in joules.']],
        mist: ['Forward biasing a photodiode.', 'Forgetting to change eV into joules (× 1.6 × 10⁻¹⁹) before λ = hc/E.', 'Saying the solar cell needs a battery to work.'],
        board: 'Part II asks the principle of an LED or photodiode and their uses. Part III asks the working of a solar cell or photodiode with a diagram. A numerical on λ = hc/E<sub>g</sub> is common.',
        ask: ['1 mark: bias of a photodiode', '2 marks: what is electroluminescence', '3 marks: working of a solar cell', 'Numerical: wavelength from band gap'],
        lab: 'diodecalc'
      },
      {
        id: 'bjt', icon: '🔺', name: 'Bipolar junction transistor and its characteristics', sec: '10.4, 10.4.1 to 10.4.5',
        idea: '<p>A <b>bipolar junction transistor</b> has three regions, the <b>emitter</b>, <b>base</b> and <b>collector</b>, and two junctions. It is NPN (a thin p base between two n regions) or PNP. The emitter is heavily doped to supply carriers, the base is thin and lightly doped so that few carriers recombine there, and the collector is larger to collect them. The arrow on the emitter shows conventional current, from p to n: out of the emitter in NPN, into it in PNP.</p>' +
          '<p>For amplification the transistor is in <b>forward active bias</b>: the emitter-base junction forward biased and the collector-base junction reverse biased. Carriers from the emitter cross the thin base; a small part leaves through the base and the rest reach the collector, so $I_E = I_B + I_C$. It can be connected in <b>common base</b> (CB), <b>common emitter</b> (CE) or <b>common collector</b> (CC, the emitter follower). The CB current gain is $\\alpha = \\frac{I_C}{I_E}$ (0.95 to 0.99) and the CE current gain is $\\beta = \\frac{\\Delta I_C}{\\Delta I_B}$ (50 to 200). A small base current controls a large collector current: the transistor is a <b>current controlled device</b>.</p>' +
          '<p>The <b>CE static characteristics</b>: the <b>input</b> curve is I<sub>B</sub> against V<sub>BE</sub> at constant V<sub>CE</sub> (like a diode, knee 0.7 V for Si), giving input impedance $r_i = \\frac{\\Delta V_{BE}}{\\Delta I_B}$. The <b>output</b> curves are I<sub>C</sub> against V<sub>CE</sub> at constant I<sub>B</sub>, with saturation, active, cut-off and breakdown regions, giving output impedance $r_o = \\frac{\\Delta V_{CE}}{\\Delta I_C}$. The <b>transfer</b> curve is I<sub>C</sub> against I<sub>B</sub>, whose slope is β.</p>' +
          '<p>The <b>DC load line</b> on the output curves joins $(V_{CC}, 0)$ and $(0, \\frac{V_{CC}}{R_C})$, from $V_{CE} = V_{CC} - I_C R_C$. The point where it meets the curve for the chosen I<sub>B</sub> is the <b>operating point (Q point)</b>; for an amplifier Q is kept near the middle of the line.</p>',
        fig: FIG_BJT, cap: 'Symbols of NPN and PNP transistors with the directions of conventional current. The emitter arrow points from p to n.',
        f: [['$I_E = I_B + I_C$', 'emitter current splits into base and collector currents'], ['$\\alpha = \\frac{I_C}{I_E}$', 'CB current gain, 0.95 to 0.99, always less than 1'], ['$\\beta = \\frac{\\Delta I_C}{\\Delta I_B}$', 'CE current gain, typically 50 to 200'], ['$\\alpha = \\frac{\\beta}{1+\\beta}$, $\\beta = \\frac{\\alpha}{1-\\alpha}$', 'link between the two gains'], ['$r_i = \\frac{\\Delta V_{BE}}{\\Delta I_B}$, $r_o = \\frac{\\Delta V_{CE}}{\\Delta I_C}$', 'input and output impedance in CE'], ['$V_{CE} = V_{CC} - I_C R_C$', 'DC load line; ends at V<sub>CC</sub> on the V<sub>CE</sub> axis and V<sub>CC</sub>/R<sub>C</sub> on the I<sub>C</sub> axis']],
        der: [{
          h: 'Relation between α and β',
          steps: ['Write the current relation of a transistor: $I_E = I_B + I_C$.', 'Divide every term by $I_C$: $\\frac{I_E}{I_C} = \\frac{I_B}{I_C} + 1$.', 'Use the definitions $\\alpha = \\frac{I_C}{I_E}$ and $\\beta = \\frac{I_C}{I_B}$, so $\\frac{I_E}{I_C} = \\frac{1}{\\alpha}$ and $\\frac{I_B}{I_C} = \\frac{1}{\\beta}$. (The same steps with small changes, $\\Delta I_E = \\Delta I_B + \\Delta I_C$, give the same result for the book’s $\\beta = \\frac{\\Delta I_C}{\\Delta I_B}$.)', 'Substitute: $\\frac{1}{\\alpha} = \\frac{1}{\\beta} + 1 = \\frac{1+\\beta}{\\beta}$.', 'Invert both sides: $\\alpha = \\frac{\\beta}{1+\\beta}$.', 'Rearrange for β: $\\alpha(1+\\beta) = \\beta$, so $\\alpha = \\beta(1-\\alpha)$ and $\\beta = \\frac{\\alpha}{1-\\alpha}$.', 'Since α is a little less than 1, 1 − α is small and β is large (α = 0.99 gives β = 99).'],
          res: '$\\alpha = \\frac{\\beta}{1+\\beta}$ and $\\beta = \\frac{\\alpha}{1-\\alpha}$'
        }],
        ex: [
          ['In a transistor α = 0.98 and the emitter current is 5 mA. Find I<sub>C</sub>, I<sub>B</sub> and β.', '$I_C = \\alpha I_E$ = 0.98 × 5 = <b>4.9 mA</b>.<br>$I_B = I_E - I_C$ = 5 − 4.9 = <b>0.1 mA</b>.<br>$\\beta = \\frac{\\alpha}{1-\\alpha} = \\frac{0.98}{0.02}$ = <b>49</b> (check: 4.9/0.1 = 49).'],
          ['The current gain of a transistor in CE mode is 100. Find its gain α in CB mode.', '$\\alpha = \\frac{\\beta}{1+\\beta} = \\frac{100}{101}$ = <b>0.990</b>.'],
          ['When the base current changes from 20 µA to 40 µA, the collector current changes from 2 mA to 4.2 mA. Find β.', '$\\beta = \\frac{\\Delta I_C}{\\Delta I_B} = \\frac{(4.2-2)\\times10^{-3}}{(40-20)\\times10^{-6}} = \\frac{2.2\\times10^{-3}}{20\\times10^{-6}}$ = <b>110</b>.'],
          ['A CE circuit has V<sub>CC</sub> = 12 V and R<sub>C</sub> = 2 kΩ. Find the ends of the DC load line, and V<sub>CE</sub> when I<sub>C</sub> = 3 mA.', 'When I<sub>C</sub> = 0: V<sub>CE</sub> = V<sub>CC</sub> = <b>12 V</b>. When V<sub>CE</sub> = 0: I<sub>C</sub> = V<sub>CC</sub>/R<sub>C</sub> = 12/2000 = <b>6 mA</b>.<br>At I<sub>C</sub> = 3 mA: $V_{CE} = V_{CC} - I_C R_C$ = 12 − 3 × 10⁻³ × 2000 = <b>6 V</b>, the middle of the load line.']
        ],
        rules: [['α is below 1, β is large.', 'If you get α greater than 1 or β less than 1, you have swapped the formulas.'], ['Emitter-base forward, collector-base reverse.', 'This is the active region used for amplifiers; for a switch the transistor is driven into saturation or cut-off instead.']],
        hooks: [['NPN: Not Pointing iN', 'In an NPN symbol the emitter arrow points outwards; in PNP it points in.'], ['Everything comes from the emitter.', 'I<sub>E</sub> is the biggest current; I<sub>C</sub> is nearly as big; I<sub>B</sub> is tiny.']],
        mist: ['Writing I<sub>C</sub> = I<sub>E</sub> + I<sub>B</sub>.', 'Drawing the emitter arrow the wrong way for NPN or PNP.', 'Mixing up the output characteristic (I<sub>C</sub> against V<sub>CE</sub> at constant I<sub>B</sub>) with the input one.', 'Saying the base is heavily doped.'],
        board: 'Part I asks α from β, or which junction is forward biased. Part III asks the α and β relation. Part IV asks the static characteristics of a transistor in CE mode with the three graphs, often with a load-line or current problem.',
        ask: ['1 mark: α when β is given', '2 marks: define α and β', '3 marks: derive the relation between α and β', '5 marks: CE characteristics', 'Numerical: currents and Q point'],
        lab: 'bjtcalc'
      },
      {
        id: 'bjtuse', icon: '🔁', name: 'Transistor as switch, amplifier and oscillator', sec: '10.4.6, 10.4.7 and 10.4.8',
        idea: '<p><b>As a switch</b> (CE, with R<sub>B</sub> and R<sub>C</sub>): when the input is low (0 V), I<sub>B</sub> = 0, the transistor is in <b>cut-off</b>, I<sub>C</sub> = 0, nothing drops across R<sub>C</sub> and the output is high (about V<sub>CC</sub>): an <b>open switch</b>. When the input is high, I<sub>B</sub> is large, the transistor is in <b>saturation</b>, I<sub>C</sub> is at its maximum and $V_o = V_{CC} - I_C R_C$ is nearly zero: a <b>closed switch</b>. High in gives low out, so the circuit is an <b>inverter</b> (a NOT gate).</p>' +
          '<p><b>As an amplifier</b>: a single-stage CE amplifier uses resistors R₁, R₂ and R<sub>E</sub> to fix the Q point near the middle of the load line, coupling capacitors to pass only AC, and a bypass capacitor across R<sub>E</sub>. A small AC signal at the base changes I<sub>B</sub>; I<sub>C</sub> changes β times as much, and the change in $I_C R_C$ appears as a large change in V<sub>CE</sub>. Because $V_{CE} = V_{CC} - I_C R_C$, a rise in input makes the output fall: the output is <b>180° out of phase</b> with the input.</p>' +
          '<p><b>As an oscillator</b>: an oscillator turns DC into AC with no input signal. It has a <b>tank circuit</b> (L and C, which oscillates at $f = \\frac{1}{2\\pi\\sqrt{LC}}$), an <b>amplifier</b> that makes up for the energy lost, and a <b>feedback network</b> that sends part of the output back to the input in phase. The <b>Barkhausen conditions</b> for steady oscillations: the feedback must be positive, the total phase shift round the loop must be 0 or a whole multiple of 2π, and the loop gain must be one, $|A\\beta| = 1$ (here β is the feedback fraction, not the current gain).</p>',
        fig: FIG_OSC, cap: 'Parts of a transistor oscillator. The feedback network returns part of the output, in phase, to keep the tank circuit oscillating.',
        f: [['Cut-off', 'I<sub>B</sub> = 0, I<sub>C</sub> = 0, V<sub>o</sub> ≈ V<sub>CC</sub>: open switch'], ['Saturation', 'I<sub>C</sub> maximum ≈ V<sub>CC</sub>/R<sub>C</sub>, V<sub>o</sub> ≈ 0: closed switch'], ['$V_o = V_{CC} - I_C R_C$', 'output of the CE switch and amplifier'], ['$I_C = \\beta I_B$', 'in the active region'], ['$f = \\frac{1}{2\\pi\\sqrt{LC}}$', 'frequency of the tank circuit'], ['$|A\\beta| = 1$', 'Barkhausen gain condition, with positive feedback and loop phase 0 or 2nπ']],
        der: [{
          h: 'Show that the output of a CE amplifier is 180° out of phase with the input',
          fig: FIG_PHASE,
          steps: ['In the CE amplifier the collector-emitter voltage is $V_{CE} = V_{CC} - I_C R_C$, and in the active region $I_C = \\beta I_B$.', 'Positive half cycle of the input: it adds to the forward bias of the emitter-base junction, so I<sub>B</sub> increases.', 'I<sub>C</sub> then increases β times, so the drop $I_C R_C$ increases.', 'From $V_{CE} = V_{CC} - I_C R_C$, V<sub>CE</sub> decreases: the output goes through a negative half cycle.', 'Negative half cycle of the input: the forward bias decreases, I<sub>B</sub> and I<sub>C</sub> decrease, the drop $I_C R_C$ falls and V<sub>CE</sub> increases: the output goes through a positive half cycle.', 'So when the input is at a crest the output is at a trough, and the other way round.'],
          res: 'The amplified output is inverted: there is a phase reversal of 180° between input and output in a CE amplifier.'
        }],
        ex: [
          ['In a transistor switch, V<sub>CC</sub> = 10 V, R<sub>C</sub> = 2 kΩ and R<sub>B</sub> = 200 kΩ. A 10 V input drives it into saturation. Taking V<sub>BE</sub> and V<sub>CE</sub> as zero, find I<sub>B</sub>, I<sub>C</sub> and β.', '$I_B = \\frac{V_i}{R_B} = \\frac{10}{200\\times10^{3}}$ = <b>50 µA</b>.<br>$I_C = \\frac{V_{CC}}{R_C} = \\frac{10}{2\\times10^{3}}$ = <b>5 mA</b>.<br>$\\beta = \\frac{I_C}{I_B} = \\frac{5\\times10^{-3}}{50\\times10^{-6}}$ = <b>100</b>.'],
          ['A transistor with β = 150 has R<sub>B</sub> = 500 kΩ, V<sub>CC</sub> = 15 V and R<sub>C</sub> = 2 kΩ (base fed from V<sub>CC</sub>, V<sub>BE</sub> neglected). Find the Q point.', '$I_B = \\frac{V_{CC}}{R_B} = \\frac{15}{500\\times10^{3}}$ = 30 µA.<br>$I_C = \\beta I_B$ = 150 × 30 µA = 4.5 mA.<br>$V_{CE} = V_{CC} - I_C R_C$ = 15 − 4.5 × 10⁻³ × 2000 = 6 V.<br>Q point: <b>(V<sub>CE</sub> = 6 V, I<sub>C</sub> = 4.5 mA)</b>.'],
          ['A tank circuit has L = 100 µH and C = 250 pF. Find the frequency of the oscillator.', '$f = \\frac{1}{2\\pi\\sqrt{LC}} = \\frac{1}{2\\pi\\sqrt{100\\times10^{-6}\\times250\\times10^{-12}}}$.<br>LC = 2.5 × 10⁻¹⁴, √LC = 1.581 × 10⁻⁷ s.<br>f = 1 / (2π × 1.581 × 10⁻⁷) = 1.007 × 10⁶ Hz ≈ <b>1.01 MHz</b>.'],
          ['An oscillator’s amplifier has a gain of 50. What fraction of the output must be fed back for steady oscillations?', 'Barkhausen: $|A\\beta| = 1$, so $\\beta = \\frac{1}{A} = \\frac{1}{50}$ = <b>0.02</b>, fed back in phase (positive feedback).']
        ],
        rules: [['Low in, high out.', 'A transistor switch inverts, like a NOT gate. Cut-off is the open switch, saturation the closed one.'], ['Oscillator: no input signal.', 'It still needs a DC supply; it only converts DC energy into AC.']],
        hooks: [['Tank, amp, feedback', 'The three parts of an oscillator, in the order the signal goes round.'], ['Barkhausen: plus, zero, one', 'Positive feedback, zero (or 2nπ) loop phase, loop gain one.']],
        mist: ['Calling saturation the open switch.', 'Saying the CE output is in phase with the input.', 'Writing |Aβ| greater than 1 as the steady condition.', 'Using β (current gain) and β (feedback fraction) as the same thing.'],
        board: 'Part II asks the Barkhausen conditions or the transistor as a switch. Part III asks the switch with diagram, or a switch or Q point problem. Part IV asks the CE amplifier with phase reversal, or the oscillator with its block diagram.',
        ask: ['1 mark: phase shift in CE amplifier', '2 marks: Barkhausen conditions', '3 marks: transistor as a switch', '5 marks: CE amplifier and phase reversal', 'Numerical: LC frequency'],
        lab: 'bjtcalc'
      },
      {
        id: 'gates', icon: '🔢', name: 'Digital signals and logic gates', sec: '10.5, 10.5.1 and 10.5.2',
        idea: '<p>An <b>analog</b> signal varies continuously with time, like a sine wave. A <b>digital</b> signal has only two levels, high and low, written <b>1</b> and <b>0</b>. In <b>positive logic</b>, 1 means high (for example 5 V) and 0 means low (0 V); in negative logic it is the other way round.</p>' +
          '<p>A <b>logic gate</b> is a circuit with one or more inputs and one output, whose output follows a fixed logical rule. Its behaviour is written as a <b>truth table</b> and as a <b>Boolean expression</b>.</p>' +
          '<ul><li><b>Basic gates</b>: <b>AND</b>, $Y = A\\cdot B$, output 1 only when all inputs are 1. <b>OR</b>, $Y = A + B$, output 1 when any input is 1. <b>NOT</b>, $Y = \\overline{A}$, output is the complement of the input.</li>' +
          '<li><b>Derived gates</b>: <b>NAND</b>, $Y = \\overline{A\\cdot B}$, the complement of AND, output 0 only when all inputs are 1. <b>NOR</b>, $Y = \\overline{A+B}$, the complement of OR, output 1 only when all inputs are 0. <b>EX-OR</b>, $Y = A\\oplus B = A\\cdot\\overline{B} + \\overline{A}\\cdot B$, output 1 when the inputs are different (for more inputs, when an odd number of inputs are 1).</li></ul>' +
          '<p>Gates are joined to make logic circuits. To find the output of a circuit, write the expression at the output of each gate in turn, then fill a truth table column by column.</p>',
        fig: FIG_GATES, cap: 'Symbols and Boolean expressions of the six gates. The small circle (bubble) at an output means NOT.',
        f: [['AND: $Y = A\\cdot B$', 'truth table 0, 0, 0, 1 for AB = 00, 01, 10, 11'], ['OR: $Y = A + B$', '0, 1, 1, 1'], ['NOT: $Y = \\overline{A}$', 'A = 0 gives 1; A = 1 gives 0'], ['NAND: $Y = \\overline{A\\cdot B}$', '1, 1, 1, 0'], ['NOR: $Y = \\overline{A+B}$', '1, 0, 0, 0'], ['EX-OR: $Y = A\\cdot\\overline{B} + \\overline{A}\\cdot B$', '0, 1, 1, 0'], ['Positive logic', '1 = high (5 V), 0 = low (0 V)']],
        ex: [
          ['For inputs A = 1 and B = 0, give the outputs of the AND, OR, NAND, NOR and EX-OR gates.', 'AND: 1·0 = <b>0</b>. OR: 1 + 0 = <b>1</b>. NAND: complement of 0 = <b>1</b>. NOR: complement of 1 = <b>0</b>. EX-OR: inputs differ, so <b>1</b>.'],
          ['The output of a NOR gate is fed to a NOT gate. Show that the pair works as an OR gate.', 'NOR output: $\\overline{A+B}$. The NOT gate complements it: $Y = \\overline{\\overline{A+B}} = A + B$ (double complement).<br>Truth table: AB = 00, 01, 10, 11 gives NOR 1, 0, 0, 0 and Y = <b>0, 1, 1, 1</b>, the OR table.'],
          ['Find the output Y = A·B + C for A = 0, B = 1, C = 1, and for A = 1, B = 1, C = 0.', 'First: A·B = 0·1 = 0; Y = 0 + 1 = <b>1</b>.<br>Second: A·B = 1·1 = 1; Y = 1 + 0 = <b>1</b>.']
        ],
        rules: [['NAND and NOR are the opposites of AND and OR.', 'Write the AND or OR column first and flip every entry; do not build them from scratch.'], ['EX-OR: 1 when the inputs differ.', 'With three or more inputs it is 1 when an odd number of inputs are 1.']],
        hooks: [['AND is strict, OR is generous.', 'AND needs every input to be 1; OR needs just one.'], ['Bubble means NOT.', 'A small circle at a gate output complements it.']],
        mist: ['Giving EX-OR an output of 1 when both inputs are 1.', 'Swapping the NAND and NOR truth tables.', 'Leaving out the overline (bar) in the NAND and NOR expressions.'],
        board: 'Part I asks which gate gives a stated output, or the output of a small circuit. Part II asks the symbol, expression and truth table of a gate. Part III asks you to find the output of a two- or three-gate circuit.',
        ask: ['1 mark: gate with output 1 only if inputs differ', '2 marks: NAND gate, symbol and truth table', '3 marks: output of a logic circuit', '2 marks: positive and negative logic'],
        lab: 'gatelab'
      },
      {
        id: 'bool', icon: '🧮', name: 'Boolean algebra, De Morgan’s theorems and ICs', sec: '10.6, 10.7.1, 10.7.2 and 10.7.3',
        idea: '<p><b>Boolean algebra</b> is the algebra of variables that can be only 0 or 1, with three operations: complement (NOT, a bar), OR (+) and AND (·). Its laws let us simplify a logic expression, and so build the circuit with fewer gates.</p>' +
          '<ul><li><b>Complement law</b>: $\\overline{0} = 1$, $\\overline{1} = 0$, $\\overline{\\overline{A}} = A$.</li>' +
          '<li><b>OR laws</b>: $A + 0 = A$, $A + 1 = 1$, $A + A = A$, $A + \\overline{A} = 1$.</li>' +
          '<li><b>AND laws</b>: $A\\cdot0 = 0$, $A\\cdot1 = A$, $A\\cdot A = A$, $A\\cdot\\overline{A} = 0$.</li>' +
          '<li><b>Commutative, associative and distributive laws</b>: $A + B = B + A$, $A\\cdot B = B\\cdot A$; $A + (B + C) = (A + B) + C$, $A\\cdot(B\\cdot C) = (A\\cdot B)\\cdot C$; $A(B + C) = AB + AC$ and $A + BC = (A + B)(A + C)$.</li></ul>' +
          '<p><b>De Morgan’s first theorem</b>: the complement of a sum equals the product of the complements, $\\overline{A+B} = \\overline{A}\\cdot\\overline{B}$. So a NOR gate is the same as an AND gate with bubbled (inverted) inputs. <b>De Morgan’s second theorem</b>: the complement of a product equals the sum of the complements, $\\overline{A\\cdot B} = \\overline{A}+\\overline{B}$. So a NAND gate is the same as a bubbled OR gate. Both are proved by truth tables.</p>' +
          '<p>An <b>integrated circuit (IC)</b> or chip holds thousands to millions of transistors, resistors and capacitors on one small piece of semiconductor (VLSI made this possible). ICs are cheap, small, fast and reliable. <b>Digital ICs</b> work with the two levels 0 and 1 (logic gates, microprocessors, memory); <b>analog (linear) ICs</b> handle continuous signals (audio and radio amplifiers). ICs are used as amplifiers, oscillators, timers, microprocessors and memories.</p>',
        f: [['$A + \\overline{A} = 1$, $A\\cdot\\overline{A} = 0$', 'a variable OR its complement is 1; AND its complement is 0'], ['$A + 1 = 1$, $A\\cdot 0 = 0$', 'the dominant values'], ['$A + A = A$, $A\\cdot A = A$', 'repeating a variable changes nothing'], ['$\\overline{A+B} = \\overline{A}\\cdot\\overline{B}$', 'De Morgan’s first theorem: NOR = bubbled AND'], ['$\\overline{A\\cdot B} = \\overline{A}+\\overline{B}$', 'De Morgan’s second theorem: NAND = bubbled OR'], ['$A + BC = (A+B)(A+C)$', 'the second distributive law, which has no partner in ordinary algebra']],
        der: [
          {
            h: 'Prove De Morgan’s first theorem, $\\overline{A+B} = \\overline{A}\\cdot\\overline{B}$, by truth table',
            steps: ['Statement: the complement of the sum of two variables equals the product of their complements.', 'List all four input combinations of A and B: 00, 01, 10, 11.', 'Left side: find A + B (0, 1, 1, 1) and complement it: $\\overline{A+B}$ = 1, 0, 0, 0.', 'Right side: find $\\overline{A}$ (1, 1, 0, 0) and $\\overline{B}$ (1, 0, 1, 0), then AND them: $\\overline{A}\\cdot\\overline{B}$ = 1, 0, 0, 0.', '<table class="oc-tbl"><tr><th>A</th><th>B</th><th>A + B</th><th>LHS</th><th>Ā</th><th>B̄</th><th>RHS</th></tr><tr><td>0</td><td>0</td><td>0</td><td>1</td><td>1</td><td>1</td><td>1</td></tr><tr><td>0</td><td>1</td><td>1</td><td>0</td><td>1</td><td>0</td><td>0</td></tr><tr><td>1</td><td>0</td><td>1</td><td>0</td><td>0</td><td>1</td><td>0</td></tr><tr><td>1</td><td>1</td><td>1</td><td>0</td><td>0</td><td>0</td><td>0</td></tr></table>', 'The LHS and RHS columns are the same for every input, so the theorem is proved. In gates: a NOR gate equals an AND gate with both inputs bubbled.'],
            res: '$\\overline{A+B} = \\overline{A}\\cdot\\overline{B}$ (NOR = bubbled AND)'
          },
          {
            h: 'Prove De Morgan’s second theorem, $\\overline{A\\cdot B} = \\overline{A}+\\overline{B}$, by truth table',
            steps: ['Statement: the complement of the product of two variables equals the sum of their complements.', 'List the four input combinations of A and B.', 'Left side: A·B = 0, 0, 0, 1, so $\\overline{A\\cdot B}$ = 1, 1, 1, 0.', 'Right side: $\\overline{A}$ = 1, 1, 0, 0 and $\\overline{B}$ = 1, 0, 1, 0, so $\\overline{A}+\\overline{B}$ = 1, 1, 1, 0.', '<table class="oc-tbl"><tr><th>A</th><th>B</th><th>A·B</th><th>LHS</th><th>Ā</th><th>B̄</th><th>RHS</th></tr><tr><td>0</td><td>0</td><td>0</td><td>1</td><td>1</td><td>1</td><td>1</td></tr><tr><td>0</td><td>1</td><td>0</td><td>1</td><td>1</td><td>0</td><td>1</td></tr><tr><td>1</td><td>0</td><td>0</td><td>1</td><td>0</td><td>1</td><td>1</td></tr><tr><td>1</td><td>1</td><td>1</td><td>0</td><td>0</td><td>0</td><td>0</td></tr></table>', 'The two columns agree in every row, so the theorem is proved. In gates: a NAND gate equals an OR gate with both inputs bubbled.'],
            res: '$\\overline{A\\cdot B} = \\overline{A}+\\overline{B}$ (NAND = bubbled OR)'
          }
        ],
        ex: [
          ['Simplify $Y = A\\cdot B + A\\cdot\\overline{B}$.', 'Take A out (distributive law): $Y = A(B + \\overline{B})$.<br>OR law: $B + \\overline{B} = 1$, so $Y = A\\cdot1$ = <b>A</b>. The output depends on A alone.'],
          ['Prove that $AB + ABC = AB$.', '$AB + ABC = AB(1 + C)$ (distributive law).<br>OR law: $1 + C = 1$, so it becomes $AB\\cdot1 = AB$ (AND law). Proved.'],
          ['Simplify $Y = \\overline{\\overline{A}+\\overline{B}}$ and name the single gate it equals.', 'By De Morgan’s first theorem, $\\overline{\\overline{A}+\\overline{B}} = \\overline{\\overline{A}}\\cdot\\overline{\\overline{B}}$.<br>Double complement: $= A\\cdot B$. It is an <b>AND gate</b>.']
        ],
        rules: [['Break the bar, change the sign.', 'In De Morgan’s theorems, splitting a long bar turns + into · and · into +.'], ['Plus 1 swallows everything.', '1 + anything = 1 in Boolean algebra, unlike ordinary algebra. But A·1 = A.']],
        hooks: [['NOR = bubbled AND, NAND = bubbled OR', 'The gate name tells you what is outside; the bubbles move inside and the gate changes.'], ['Two bars cancel.', 'The complement of a complement gives back the variable.']],
        mist: ['Writing $\\overline{A+B} = \\overline{A}+\\overline{B}$ (forgetting to change the sign).', 'Using 1 + 1 = 2 in Boolean algebra.', 'Leaving out a row of the truth table in a proof.', 'Saying analog ICs work with only 0 and 1.'],
        board: 'Part II asks to state De Morgan’s theorems or a Boolean law. Part III asks a proof by truth table or a simplification. Part I asks the result of A + Ā or of a short expression.',
        ask: ['1 mark: value of A + Ā', '2 marks: state De Morgan’s theorems', '3 marks: prove De Morgan’s first theorem', '3 marks: simplify a Boolean expression', '2 marks: advantages of ICs'],
        lab: 'gatelab'
      },
      {
        id: 'mod', icon: '📡', name: 'Modulation and the communication system', sec: '10.8, 10.9 (10.9.1 to 10.9.3), 10.10 and 10.10.1',
        idea: '<p>Communication is sending information from one place to another. A sound or picture signal turned into an electrical signal is the <b>baseband signal</b> (audio is 20 Hz to 20 kHz). It cannot be sent far by itself, so it is loaded onto a high-frequency <b>carrier wave</b> $e_c = E_c\\sin(2\\pi\\nu_c t + \\phi)$. Changing a property of the carrier according to the baseband signal is <b>modulation</b>. One reason is <b>antenna size</b>: a practical antenna must be at least about a quarter of a wavelength, $\\frac{\\lambda}{4}$, long (this antenna-size argument is extra reading: the textbook does not work it out). For a 10 kHz baseband signal λ = 30 km and λ/4 = 7.5 km, impossible to build; for a 1 MHz carrier λ/4 = 75 m, which is practical.</p>' +
          '<ul><li><b>Amplitude modulation (AM)</b>: the amplitude of the carrier varies with the instantaneous amplitude of the baseband signal; frequency and phase stay the same. Merits: easy to transmit and receive, less bandwidth, low cost. Limits: more noise, low efficiency, short range.</li>' +
          '<li><b>Frequency modulation (FM)</b>: the frequency of the carrier varies with the instantaneous amplitude of the baseband signal (around its centre frequency); the amplitude stays the same. Merits: very low noise (better signal to noise ratio), high efficiency, nearly all the transmitted power is useful, better sound quality. Limits: much wider bandwidth, costly and complex equipment, smaller area of reception than AM.</li>' +
          '<li><b>Phase modulation (PM)</b>: the phase of the carrier varies with the instantaneous amplitude of the baseband signal; amplitude and frequency stay the same. It is close to FM and is used to generate FM.</li></ul>' +
          '<p>The <b>elements of a communication system</b>: information source, input transducer (microphone), transmitter (amplifier, oscillator, modulator, power amplifier), transmitting antenna, channel (wire or free space), receiving antenna, receiver (demodulator and amplifier), output transducer (loudspeaker, screen), and repeaters on long links. Basic terms: <b>range</b> (largest distance at which the signal is strong enough), <b>noise</b> (unwanted signal, man-made or natural, which can be reduced but not removed), <b>attenuation</b> (loss of strength in the medium), and <b>bandwidth</b> $\\nu_2 - \\nu_1$ of a signal; the band a system needs for a message is the <b>channel bandwidth</b>.</p>',
        fig: FIG_MOD, cap: 'A baseband signal and a carrier, and the two ways of combining them: in AM the amplitude follows the signal, in FM the frequency does.',
        f: [['$e_c = E_c\\sin(2\\pi\\nu_c t + \\phi)$', 'carrier wave: amplitude E<sub>c</sub>, frequency ν<sub>c</sub>, initial phase φ'], ['AM', 'amplitude of the carrier follows the baseband signal'], ['FM', 'frequency of the carrier follows the baseband signal'], ['PM', 'phase of the carrier follows the baseband signal'], ['Antenna height $= \\frac{\\lambda}{4}$, $\\lambda = \\frac{c}{\\nu}$', 'reason high-frequency carriers need small antennas'], ['Bandwidth $= \\nu_2 - \\nu_1$', 'upper minus lower frequency of the signal']],
        ex: [
          ['Compare the antenna height needed for a 10 kHz baseband signal and a 1 MHz modulated signal.', '10 kHz: $\\lambda = \\frac{c}{\\nu} = \\frac{3\\times10^{8}}{10^{4}}$ = 3 × 10⁴ m; height = λ/4 = <b>7500 m (7.5 km)</b>.<br>1 MHz: λ = 3 × 10⁸/10⁶ = 300 m; height = λ/4 = <b>75 m</b>.<br>Only the second can be built, so the signal is modulated onto a high-frequency carrier.'],
          ['A telephone voice signal spans 300 Hz to 3400 Hz. Find its bandwidth.', 'Bandwidth = ν₂ − ν₁ = 3400 − 300 = <b>3100 Hz = 3.1 kHz</b>.'],
          ['Find the quarter-wave antenna length for an FM station at 100 MHz.', 'λ = 3 × 10⁸ / (100 × 10⁶) = 3 m. Antenna = λ/4 = <b>0.75 m</b>.']
        ],
        rules: [['Name what changes, and what stays.', 'AM: amplitude changes, frequency and phase stay. FM: frequency changes, amplitude stays. PM: phase changes, amplitude and frequency stay.'], ['FM sounds better but needs more bandwidth.', 'Its area of reception is also smaller than that of AM.']],
        hooks: [['A for amplitude, F for frequency, P for phase', 'The first letter says which property of the carrier is changed.'], ['Source, transducer, transmitter, channel, receiver, transducer', 'The block diagram in order, from the speaker’s mouth to the listener’s ear.']],
        mist: ['Saying the baseband signal is modulated by the carrier (it is the carrier that is modulated by the signal).', 'Saying FM has less bandwidth than AM.', 'Forgetting to divide λ by 4 for the antenna height.', 'Calling noise something that can be removed completely.'],
        board: 'Part I asks which quantity varies in AM, FM or PM. Part II asks definitions (modulation, bandwidth, noise, attenuation, range). Part III asks merits and limitations of AM or FM. Part IV asks the elements of a communication system with the block diagram.',
        ask: ['1 mark: quantity varied in FM', '2 marks: define modulation, bandwidth', '3 marks: merits and limits of AM or FM', '5 marks: block diagram of a communication system', 'Numerical: bandwidth'],
        lab: 'commcalc'
      },
      {
        id: 'prop', icon: '🛰️', name: 'Propagation of EM waves and communication systems', sec: '10.11 and 10.12',
        idea: '<p>Radio waves travel from the transmitting antenna to the receiver in three ways. <b>Ground (surface) waves</b>, about 2 kHz to 2 MHz, glide along the surface of the earth; both antennas are near the ground. Used for local broadcasting, maritime navigation, ship communication and mobile radio. <b>Sky waves</b>, about 3 MHz to 30 MHz, are sent upward and reflected back to earth by the <b>ionosphere</b> (about 50 km to 400 km up), so they reach far. The shortest distance from the transmitter at which the sky wave comes back to earth is the <b>skip distance</b>; the region between the end of the ground wave and the return of the sky wave, where no signal is received, is the <b>skip zone</b>. <b>Space waves</b>, about 30 MHz to 400 GHz, go in straight lines (<b>line of sight</b>) and are used for TV, satellite and RADAR. The range of an antenna of height h is $d = \\sqrt{2Rh}$.</p>' +
          '<ul><li><b>Satellite communication</b>: the earth station sends the signal up on the <b>uplink</b> (6 GHz band); the satellite’s <b>transponder</b> amplifies it and sends it down on the <b>downlink</b> (4 GHz band). Weather satellites track clouds and storms, communication satellites carry TV, radio and internet, navigation satellites locate ships and aircraft.</li>' +
          '<li><b>Fibre optic communication</b>: information goes as light pulses through an optical fibre by total internal reflection. Advantages: thin and light, huge bandwidth, no electrical interference, cheaper than copper. Disadvantages: fragile, costly technology. Used for international and inter-city links, data links, plant and traffic control, defence.</li>' +
          '<li><b>RADAR</b> (radio detection and ranging): a pulse is sent out and its echo from a target is received; the time delay gives the range, and the angle and speed can also be found. Used in the military, navigation (ships, aircraft, missile guidance), meteorology (rainfall, wind speed) and rescue.</li>' +
          '<li><b>Mobile communication</b> (2G to 5G, GSM, CDMA): talk and data without wires, while moving. <b>Internet</b>: the largest computer network, used for search engines, communication (e-mail, chat, social media) and e-commerce. <b>GPS</b>: satellites send signals from which a receiver finds its position and time; used for fleet tracking, wildlife management and engineering.</li>' +
          '<li><b>ICT in agriculture, fisheries and mining</b>: farm management, saving water, seeds and fertiliser with sensors, aerial images and GPS; satellite vessel monitoring to find fishing zones and bar codes to record the catch; remote monitoring of mines, warnings to miners underground and links to remote sites.</li></ul>',
        fig: FIG_PROP, cap: 'Ground wave along the surface, sky wave reflected by the ionosphere, and space wave in a straight line between tall antennas. No signal reaches the skip zone.',
        f: [['Ground wave', 'about 2 kHz to 2 MHz, along the earth’s surface'], ['Sky wave', 'about 3 MHz to 30 MHz, reflected by the ionosphere'], ['Space wave', 'about 30 MHz to 400 GHz, line of sight'], ['$d = \\sqrt{2Rh}$', 'line-of-sight range of an antenna of height h; R = 6.4 × 10⁶ m'], ['$d = \\sqrt{2Rh_T} + \\sqrt{2Rh_R}$', 'largest distance between a transmitting and a receiving antenna'], ['Uplink 6 GHz, downlink 4 GHz', 'satellite communication bands'], ['Distance to target $= \\frac{ct}{2}$', 'RADAR: the pulse goes there and back in time t']],
        der: [{
          h: 'Range of a space wave: $d = \\sqrt{2Rh}$',
          fig: FIG_LOS,
          steps: ['Let a transmitting antenna PT of height h stand on the earth (radius R, centre O). The farthest point it can reach in a straight line is Q, where the line from T just touches the earth (a tangent).', 'A radius meets a tangent at 90°, so triangle OQT is right angled at Q, with OQ = R, OT = R + h and TQ = d.', 'By Pythagoras: $(R + h)^2 = R^2 + d^2$.', 'Expand: $R^2 + 2Rh + h^2 = R^2 + d^2$, so $d^2 = 2Rh + h^2$.', 'The height of an antenna (tens of metres) is tiny compared with R (6.4 × 10⁶ m), so $h^2 \\ll 2Rh$ and can be neglected.', 'Hence $d^2 = 2Rh$ and $d = \\sqrt{2Rh}$. For a transmitting antenna of height h<sub>T</sub> and a receiving antenna of height h<sub>R</sub>, the two ranges add: $d = \\sqrt{2Rh_T} + \\sqrt{2Rh_R}$.'],
          res: '$d = \\sqrt{2Rh}$; taller antennas reach farther, as the square root of their height.'
        }],
        ex: [
          ['A TV transmitting antenna is 125 m tall. Find the distance up to which it can send signals by space waves. (R = 6.4 × 10⁶ m)', '$d = \\sqrt{2Rh} = \\sqrt{2\\times6.4\\times10^{6}\\times125} = \\sqrt{1.6\\times10^{9}}$ = 4 × 10⁴ m = <b>40 km</b>.'],
          ['A transmitting antenna is 45 m tall and a receiving antenna is 80 m tall. Find the largest distance between them for line-of-sight communication.', '$d = \\sqrt{2R}(\\sqrt{h_T} + \\sqrt{h_R})$; √(2R) = √(1.28 × 10⁷) = 3577.7.<br>√45 + √80 = 6.708 + 8.944 = 15.652.<br>d = 3577.7 × 15.652 = 5.60 × 10⁴ m = <b>56 km</b>.'],
          ['A RADAR pulse returns from an aircraft after 200 µs. How far away is the aircraft?', 'The pulse goes there and back: distance = $\\frac{ct}{2} = \\frac{3\\times10^{8}\\times200\\times10^{-6}}{2}$ = 3 × 10⁴ m = <b>30 km</b>.']
        ],
        rules: [['Ground below 2 MHz, sky 3 to 30 MHz, space above 30 MHz.', 'The ranges in the book are approximate; give them with the word "about".'], ['The skip zone gets nothing.', 'The ground wave has died out there and the sky wave has not yet come down.']],
        hooks: [['Up on 6, down on 4', 'Satellite uplink about 6 GHz, downlink about 4 GHz.'], ['Ground, sky, space: low, middle, high', 'The propagation modes in order of rising frequency.']],
        mist: ['Saying space waves are reflected by the ionosphere.', 'Using h in kilometres with R in metres in $d = \\sqrt{2Rh}$.', 'Forgetting to halve the RADAR time (the pulse goes and returns).', 'Mixing up skip distance (a length) and skip zone (a region).'],
        board: 'Part I asks frequency ranges, uplink and downlink, or which wave TV uses. Part II asks skip distance and skip zone, or uses of RADAR, GPS, mobile or the internet. Part III asks fibre optic merits, or a line-of-sight problem. Part IV asks the three propagation modes with a diagram.',
        ask: ['1 mark: frequency range of sky waves', '2 marks: skip distance and skip zone', '3 marks: advantages of fibre optics', '5 marks: propagation of EM waves', 'Numerical: line-of-sight range'],
        lab: 'propsort'
      }
    ],
    sheet: [
      { h: 'Formulas', head: ['Formula', 'Meaning'], rows: [
        ['$E_g = E_c - E_V$', 'forbidden energy gap'],
        ['$I = I_e + I_h$', 'current in a semiconductor'],
        ['$r_F = \\frac{\\Delta V_F}{\\Delta I_F}$', 'forward resistance of a diode'],
        ['$I = \\frac{V - V_{knee}}{R}$', 'current in a series diode circuit (V<sub>knee</sub> 0.7 V Si, 0.3 V Ge, 0 ideal)'],
        ['$I = \\frac{V_i - V_Z}{R_s}$, $I_L = \\frac{V_Z}{R_L}$, $I_Z = I - I_L$', 'Zener regulator currents'],
        ['$\\lambda = \\frac{hc}{E_g}$', 'wavelength of LED light'],
        ['$I_E = I_B + I_C$', 'transistor currents'],
        ['$\\alpha = \\frac{I_C}{I_E}$, $\\beta = \\frac{\\Delta I_C}{\\Delta I_B}$', 'CB and CE current gains'],
        ['$\\alpha = \\frac{\\beta}{1+\\beta}$, $\\beta = \\frac{\\alpha}{1-\\alpha}$', 'relation between the gains'],
        ['$r_i = \\frac{\\Delta V_{BE}}{\\Delta I_B}$, $r_o = \\frac{\\Delta V_{CE}}{\\Delta I_C}$', 'input and output impedance (CE)'],
        ['$V_{CE} = V_{CC} - I_C R_C$', 'load line, switch and amplifier output'],
        ['$f = \\frac{1}{2\\pi\\sqrt{LC}}$', 'frequency of an LC oscillator'],
        ['$|A\\beta| = 1$', 'Barkhausen gain condition'],
        ['$e_c = E_c\\sin(2\\pi\\nu_c t + \\phi)$', 'carrier wave'],
        ['Antenna height $= \\frac{\\lambda}{4}$', 'with $\\lambda = \\frac{c}{\\nu}$'],
        ['Bandwidth $= \\nu_2 - \\nu_1$', 'range of frequencies of a signal'],
        ['$d = \\sqrt{2Rh}$, $d = \\sqrt{2Rh_T} + \\sqrt{2Rh_R}$', 'line-of-sight range'],
        ['RADAR range $= \\frac{ct}{2}$', 'echo returns after time t']
      ] },
      { h: 'Values to remember', head: ['Quantity', 'Value'], rows: [
        ['Band gap', 'insulator about 6 eV; Si 1.1 eV; Ge 0.7 eV; semiconductors below 3 eV'],
        ['Barrier potential and knee voltage', 'Si 0.7 V, Ge 0.3 V (at 25 °C)'],
        ['Donor ionisation energy', 'about 0.01 eV (Ge), 0.05 eV (Si)'],
        ['Doping level', 'about 100 ppm'],
        ['Rectifier efficiency', 'half-wave 40.6%, full-wave 81.2%'],
        ['Zener breakdown field', 'about 3 × 10⁷ V m⁻¹'],
        ['α and β', 'α 0.95 to 0.99; β 50 to 200'],
        ['Audio baseband', '20 Hz to 20 kHz'],
        ['Ground, sky, space waves', 'about 2 kHz to 2 MHz; 3 MHz to 30 MHz; 30 MHz to 400 GHz'],
        ['Ionosphere', 'about 50 km to 400 km above the earth'],
        ['Satellite links', 'uplink 6 GHz band, downlink 4 GHz band'],
        ['Constants', 'h = 6.6 × 10⁻³⁴ J s (as in the book’s LED example), c = 3 × 10⁸ m s⁻¹, e = 1.6 × 10⁻¹⁹ C, R = 6.4 × 10⁶ m']
      ] },
      { h: 'Logic gates and Boolean laws', head: ['Gate or law', 'Expression', 'Output for AB = 00, 01, 10, 11'], rows: [
        ['AND', '$Y = A\\cdot B$', '0, 0, 0, 1'],
        ['OR', '$Y = A + B$', '0, 1, 1, 1'],
        ['NOT', '$Y = \\overline{A}$', 'A = 0 gives 1, A = 1 gives 0'],
        ['NAND', '$Y = \\overline{A\\cdot B}$', '1, 1, 1, 0'],
        ['NOR', '$Y = \\overline{A+B}$', '1, 0, 0, 0'],
        ['EX-OR', '$Y = A\\cdot\\overline{B} + \\overline{A}\\cdot B$', '0, 1, 1, 0'],
        ['OR laws', '$A+0 = A$, $A+1 = 1$, $A+A = A$, $A+\\overline{A} = 1$', 'true for A = 0 and A = 1'],
        ['AND laws', '$A\\cdot0 = 0$, $A\\cdot1 = A$, $A\\cdot A = A$, $A\\cdot\\overline{A} = 0$', 'true for A = 0 and A = 1'],
        ['De Morgan 1', '$\\overline{A+B} = \\overline{A}\\cdot\\overline{B}$', 'NOR = bubbled AND'],
        ['De Morgan 2', '$\\overline{A\\cdot B} = \\overline{A}+\\overline{B}$', 'NAND = bubbled OR']
      ] },
      { h: 'Definitions', head: ['Term', 'Definition'], rows: [
        ['Forbidden energy gap', 'energy gap between the top of the valence band and the bottom of the conduction band, where no electron can exist'],
        ['Doping', 'adding a small amount of impurity to a pure semiconductor to increase its conductivity'],
        ['Depletion region', 'region near the junction with no free carriers, only fixed ions'],
        ['Barrier potential', 'potential difference across the depletion layer that carriers must overcome'],
        ['Rectification', 'conversion of AC into pulsating DC'],
        ['Electroluminescence', 'emission of light when electrons and holes recombine in a forward-biased junction'],
        ['Modulation', 'varying the amplitude, frequency or phase of a carrier according to the baseband signal'],
        ['Skip distance', 'shortest distance from the transmitter at which the sky wave returns to the earth'],
        ['Skip zone', 'region between the end of the ground wave and the return of the sky wave, where no signal is received'],
        ['Attenuation', 'loss of strength of a signal as it travels through a medium'],
        ['Range', 'largest distance from the source at which the signal can be received with enough strength']
      ] },
      { h: 'Biasing at a glance', head: ['Device', 'How it is biased', 'What it does'], rows: [
        ['P-N diode (rectifier)', 'forward to conduct, reverse to block', 'one-way valve for current'],
        ['Zener diode', 'reverse, in breakdown', 'holds the voltage at V<sub>Z</sub>'],
        ['LED', 'forward', 'emits light'],
        ['Photodiode', 'reverse', 'current grows with light'],
        ['Solar cell', 'no bias', 'gives an emf in light'],
        ['Transistor amplifier', 'E-B forward, C-B reverse (active)', 'small I<sub>B</sub> controls large I<sub>C</sub>'],
        ['Transistor switch', 'cut-off or saturation', 'open or closed switch, inverter']
      ] }
    ],
    labs: [
      {
        id: 'diodecalc', icon: '🔌', title: 'Diode, Zener and LED calculator', desc: 'Fresh numbers every time: current through a real diode, the three currents of a Zener regulator, the wavelength of an LED and forward resistance.', type: 'calc',
        gens: [
          { name: 'Diode circuit', gen: function (R) { var si = R.int(0, 1) === 1, vk = si ? 0.7 : 0.3, V = R.pick([3, 4.5, 5, 6, 9, 10, 12]), Rk = R.pick([0.5, 1, 1.5, 2, 2.2, 4.7, 10]), I = (V - vk) / Rk;
            return { q: 'A ' + (si ? 'silicon' : 'germanium') + ' diode is forward biased in series with a <b>' + Rk + ' kΩ</b> resistor across a <b>' + V + ' V</b> supply. Find the current.', ans: I, unit: 'mA', dp: 3,
              steps: 'Knee voltage of ' + (si ? 'Si' : 'Ge') + ' = ' + vk + ' V, so the voltage across R = ' + V + ' − ' + vk + ' = ' + fm(V - vk, 2) + ' V.<br>I = (V − V<sub>knee</sub>)/R = ' + fm(V - vk, 2) + ' / ' + Rk + ' kΩ = <b>' + fm(I, 3) + ' mA</b>.' }; } },
          { name: 'Zener regulator', gen: function (R) { var Vz, Vi, Rs, RL, I, IL, k = 0;
            do { Vz = R.pick([5, 6, 9, 12]); Vi = Vz + R.pick([3, 4, 5, 6, 8, 10]); Rs = R.pick([200, 250, 400, 500, 1000]); RL = R.pick([1000, 1500, 2000, 3000, 5000]); I = (Vi - Vz) / Rs * 1000; IL = Vz / RL * 1000; k++; } while (I - IL < 0.5 && k < 50);
            var w = R.int(0, 2), names = ['the current through the dropping resistor', 'the load current', 'the Zener current'], ans = [I, IL, I - IL][w];
            return { q: 'A Zener diode with <b>V<sub>Z</sub> = ' + Vz + ' V</b> regulates an input of <b>' + Vi + ' V</b> through a dropping resistor of <b>' + Rs + ' Ω</b>. The load is <b>' + RL + ' Ω</b>. Find ' + names[w] + '.', ans: ans, unit: 'mA', dp: 2,
              steps: 'Drop across R<sub>s</sub> = ' + Vi + ' − ' + Vz + ' = ' + (Vi - Vz) + ' V, so I = ' + (Vi - Vz) + '/' + Rs + ' = ' + fm(I, 2) + ' mA.<br>I<sub>L</sub> = V<sub>Z</sub>/R<sub>L</sub> = ' + Vz + '/' + RL + ' = ' + fm(IL, 2) + ' mA.<br>I<sub>Z</sub> = I − I<sub>L</sub> = ' + fm(I - IL, 2) + ' mA.<br>Answer: <b>' + fm(ans, 2) + ' mA</b>.' }; } },
          { name: 'LED wavelength', gen: function (R) { var Eg = R.pick([1.8, 1.9, 2.0, 2.1, 2.2, 2.3, 2.5, 2.7, 2.8]), lam = HC / (Eg * QE) * 1e9;
            return { q: 'The band gap of an LED material is <b>' + Eg + ' eV</b>. Find the wavelength of the light it gives. (h = 6.6 × 10⁻³⁴ J s, c = 3 × 10⁸ m s⁻¹)', ans: lam, unit: 'nm', dp: 1,
              steps: 'E<sub>g</sub> = ' + Eg + ' × 1.6 × 10⁻¹⁹ = ' + sci(Eg * QE, 3) + ' J.<br>λ = hc/E<sub>g</sub> = (6.6 × 10⁻³⁴ × 3 × 10⁸) / ' + sci(Eg * QE, 3) + ' = ' + sci(lam * 1e-9, 3) + ' m = <b>' + fm(lam, 1) + ' nm</b>.' }; } },
          { name: 'Forward resistance', gen: function (R) { var V1 = R.pick([0.65, 0.68, 0.7, 0.72]), dV = R.pick([0.02, 0.04, 0.05, 0.06, 0.1]), I1 = R.pick([5, 10, 15, 20]), dI = R.pick([10, 20, 25, 40, 50]), r = dV / (dI / 1000);
            return { q: 'On the forward curve of a diode, the voltage rises from <b>' + V1 + ' V</b> to <b>' + fm(V1 + dV, 2) + ' V</b> while the current rises from <b>' + I1 + ' mA</b> to <b>' + (I1 + dI) + ' mA</b>. Find the forward resistance.', ans: r, unit: 'Ω', dp: 2,
              steps: 'r<sub>F</sub> = ΔV<sub>F</sub>/ΔI<sub>F</sub> = ' + fm(dV, 2) + ' V / (' + dI + ' × 10⁻³ A) = <b>' + fm(r, 2) + ' Ω</b>.' }; } }
        ]
      },
      {
        id: 'bjtcalc', icon: '🔺', title: 'Transistor calculator', desc: 'Fresh numbers each time: α and β, the three currents, the Q point of a CE circuit, and the frequency of an LC oscillator.', type: 'calc',
        gens: [
          { name: 'α and β', gen: function (R) { if (R.int(0, 1)) { var b = R.pick([19, 24, 49, 50, 80, 99, 100, 120, 150, 199, 200]), a = b / (1 + b);
              return { q: 'A transistor has a CE current gain <b>β = ' + b + '</b>. Find α.', ans: a, unit: '', dp: 4, tol: 0.002, steps: 'α = β/(1 + β) = ' + b + '/' + (b + 1) + ' = <b>' + fm(a, 4) + '</b>.' }; }
            var al = R.pick([0.95, 0.96, 0.975, 0.98, 0.99, 0.995]), be = al / (1 - al);
            return { q: 'A transistor has a CB current gain <b>α = ' + al + '</b>. Find β.', ans: be, unit: '', dp: 1, steps: 'β = α/(1 − α) = ' + al + '/' + fm(1 - al, 3) + ' = <b>' + fm(be, 1) + '</b>.' }; } },
          { name: 'Currents from α', gen: function (R) { var al = R.pick([0.95, 0.96, 0.97, 0.98, 0.99]), IE = R.pick([1, 2, 2.5, 4, 5, 8, 10]), IC = al * IE, IB = IE - IC, w = R.int(0, 1);
            return { q: 'In a transistor <b>α = ' + al + '</b> and the emitter current is <b>' + IE + ' mA</b>. Find ' + (w ? 'the base current in µA' : 'the collector current in mA') + '.', ans: w ? IB * 1000 : IC, unit: w ? 'µA' : 'mA', dp: w ? 1 : 3,
              steps: 'I<sub>C</sub> = αI<sub>E</sub> = ' + al + ' × ' + IE + ' = ' + fm(IC, 3) + ' mA.<br>I<sub>B</sub> = I<sub>E</sub> − I<sub>C</sub> = ' + IE + ' − ' + fm(IC, 3) + ' = ' + fm(IB, 3) + ' mA = ' + fm(IB * 1000, 1) + ' µA.<br>Answer: <b>' + (w ? fm(IB * 1000, 1) + ' µA' : fm(IC, 3) + ' mA') + '</b>.' }; } },
          { name: 'Q point', gen: function (R) { var b, RB, VCC, RC, IB, IC, VCE, k = 0;
            do { b = R.pick([50, 80, 100, 120, 150, 200]); RB = R.pick([200, 300, 470, 500, 1000]); VCC = R.pick([9, 10, 12, 15, 20, 25]); RC = R.pick([1, 1.5, 2, 2.2, 3, 4.7]); IB = VCC / RB; IC = b * IB; VCE = VCC - IC * RC; k++; } while ((VCE < 1 || VCE > VCC - 1) && k < 80);
            var w = R.int(0, 2), names = ['the base current I<sub>B</sub> (in µA)', 'the collector current I<sub>C</sub> (in mA)', 'the collector-emitter voltage V<sub>CE</sub>'], ans = [IB * 1000, IC, VCE][w], unit = ['µA', 'mA', 'V'][w];
            return { q: 'In a CE circuit the base is fed from <b>V<sub>CC</sub> = ' + VCC + ' V</b> through <b>R<sub>B</sub> = ' + RB + ' kΩ</b>; <b>R<sub>C</sub> = ' + RC + ' kΩ</b> and <b>β = ' + b + '</b>. Neglecting V<sub>BE</sub>, find ' + names[w] + '.', ans: ans, unit: unit, dp: 2,
              steps: 'I<sub>B</sub> = V<sub>CC</sub>/R<sub>B</sub> = ' + VCC + ' V / ' + RB + ' kΩ = ' + fm(IB * 1000, 2) + ' µA.<br>I<sub>C</sub> = βI<sub>B</sub> = ' + b + ' × ' + fm(IB * 1000, 2) + ' µA = ' + fm(IC, 3) + ' mA.<br>V<sub>CE</sub> = V<sub>CC</sub> − I<sub>C</sub>R<sub>C</sub> = ' + VCC + ' − ' + fm(IC, 3) + ' × ' + RC + ' = ' + fm(VCE, 2) + ' V.<br>Answer: <b>' + fm(ans, 2) + ' ' + unit + '</b>.' }; } },
          { name: 'LC oscillator', gen: function (R) { var L = R.pick([50, 100, 150, 200, 250, 400, 500]), C = R.pick([50, 75, 100, 150, 200, 250, 400, 500]), f = 1 / (2 * Math.PI * Math.sqrt(L * 1e-6 * C * 1e-12)) / 1000;
            return { q: 'The tank circuit of an oscillator has <b>L = ' + L + ' µH</b> and <b>C = ' + C + ' pF</b>. Find the frequency of oscillation in kHz.', ans: f, unit: 'kHz', dp: 1,
              steps: 'f = 1/(2π√(LC)); LC = ' + L + ' × 10⁻⁶ × ' + C + ' × 10⁻¹² = ' + sci(L * C * 1e-18, 3) + ' s².<br>√(LC) = ' + sci(Math.sqrt(L * C * 1e-18), 3) + ' s.<br>f = 1/(2π × ' + sci(Math.sqrt(L * C * 1e-18), 3) + ') = ' + sci(f * 1000, 3) + ' Hz = <b>' + fm(f, 1) + ' kHz</b>.' }; } }
        ]
      },
      {
        id: 'commcalc', icon: '📶', title: 'Communication calculator', desc: 'Line-of-sight range from antenna heights, quarter-wave antennas, bandwidth and RADAR distances, with new numbers every time.', type: 'calc',
        gens: [
          { name: 'Range of one antenna', gen: function (R) { var h = R.pick([20, 32, 45, 50, 80, 100, 125, 160, 200, 245, 320]), d = Math.sqrt(2 * RE * h) / 1000;
            return { q: 'A transmitting antenna is <b>' + h + ' m</b> tall. Find the distance it covers by space waves. (R = 6.4 × 10⁶ m)', ans: d, unit: 'km', dp: 2,
              steps: 'd = √(2Rh) = √(2 × 6.4 × 10⁶ × ' + h + ') = √(' + sci(2 * RE * h, 3) + ') = ' + fm(d * 1000, 0) + ' m = <b>' + fm(d, 2) + ' km</b>.' }; } },
          { name: 'Two antennas', gen: function (R) { var h1 = R.pick([20, 30, 40, 45, 50, 60]), h2 = R.pick([60, 80, 100, 120, 150, 180]), s = Math.sqrt(2 * RE), d = s * (Math.sqrt(h1) + Math.sqrt(h2)) / 1000;
            return { q: 'A transmitting antenna is <b>' + h1 + ' m</b> tall and the receiving antenna is <b>' + h2 + ' m</b> tall. Find the largest distance between them for line-of-sight communication. (R = 6.4 × 10⁶ m)', ans: d, unit: 'km', dp: 2,
              steps: 'd = √(2R)(√h<sub>T</sub> + √h<sub>R</sub>); √(2R) = √(1.28 × 10⁷) = ' + fm(s, 1) + '.<br>√' + h1 + ' + √' + h2 + ' = ' + fm(Math.sqrt(h1), 3) + ' + ' + fm(Math.sqrt(h2), 3) + ' = ' + fm(Math.sqrt(h1) + Math.sqrt(h2), 3) + '.<br>d = ' + fm(s, 1) + ' × ' + fm(Math.sqrt(h1) + Math.sqrt(h2), 3) + ' = ' + fm(d * 1000, 0) + ' m = <b>' + fm(d, 2) + ' km</b>.' }; } },
          { name: 'Quarter-wave antenna', gen: function (R) { var f = R.pick([[10, 'kHz', 1e4], [50, 'kHz', 5e4], [500, 'kHz', 5e5], [1, 'MHz', 1e6], [3, 'MHz', 3e6], [10, 'MHz', 1e7], [100, 'MHz', 1e8], [150, 'MHz', 1.5e8], [300, 'MHz', 3e8]]), lam = 3e8 / f[2], h = lam / 4;
            return { q: 'Find the height of a quarter-wave antenna for a signal of frequency <b>' + f[0] + ' ' + f[1] + '</b>.', ans: h, unit: 'm', dp: 2,
              steps: 'λ = c/ν = 3 × 10⁸ / ' + sci(f[2], 2) + ' = ' + fm(lam, 2) + ' m.<br>Height = λ/4 = ' + fm(lam, 2) + '/4 = <b>' + fm(h, 2) + ' m</b>.' }; } },
          { name: 'RADAR distance', gen: function (R) { var t = R.pick([20, 50, 80, 100, 150, 200, 250, 400, 500, 800]), d = 3e8 * t * 1e-6 / 2 / 1000;
            return { q: 'A RADAR pulse comes back from a target <b>' + t + ' µs</b> after it was sent. How far away is the target?', ans: d, unit: 'km', dp: 2,
              steps: 'The pulse travels there and back, so distance = ct/2 = 3 × 10⁸ × ' + t + ' × 10⁻⁶ / 2 = ' + fm(d * 1000, 0) + ' m = <b>' + fm(d, 2) + ' km</b>.' }; } },
          { name: 'Bandwidth', gen: function (R) { var lo = R.pick([20, 50, 100, 200, 300]), hi = R.pick([3400, 4000, 5000, 8000, 15000, 20000]), bw = (hi - lo) / 1000;
            return { q: 'A signal contains frequencies from <b>' + lo + ' Hz</b> to <b>' + hi + ' Hz</b>. Find its bandwidth in kHz.', ans: bw, unit: 'kHz', dp: 2,
              steps: 'Bandwidth = ν₂ − ν₁ = ' + hi + ' − ' + lo + ' = ' + (hi - lo) + ' Hz = <b>' + fm(bw, 2) + ' kHz</b>.' }; } }
        ]
      },
      {
        id: 'rectlab', icon: '〰️', title: 'Rectifier wave explorer', desc: 'Switch between half-wave and full-wave rectifiers, ideal and silicon diodes, and change the peak voltage. Watch the output follow the input.', type: 'custom',
        html: function (S) {
          if (S.w == null) S.w = 'half';
          if (S.dio == null) S.dio = 'si';
          if (S.vm == null) S.vm = 10;
          var pill = function (a, v, lab) { return '<button type="button" class="oc-pill" data-act="' + a + ':' + v + '" aria-pressed="' + (S[a] === v) + '">' + lab + '</button>'; };
          return '<div class="oc-ctl"><label>Rectifier</label>' + pill('w', 'half', 'Half-wave') + pill('w', 'full', 'Full-wave (centre tap)') + '</div>' +
            '<div class="oc-ctl"><label>Diode</label>' + pill('dio', 'ideal', 'Ideal') + pill('dio', 'si', 'Silicon (0.7 V)') + pill('dio', 'ge', 'Germanium (0.3 V)') + '</div>' +
            '<label class="oc-mono" style="font-size:12px;display:flex;flex-wrap:wrap;gap:6px 10px;align-items:center;margin:6px 0">Peak input V<sub>m</sub> <input type="range" data-k="vm" min="2" max="20" step="1" value="' + S.vm + '" style="flex:1;max-width:320px;min-width:140px"><b data-show="vm">' + S.vm + '</b> V</label>' +
            '<canvas id="rectcv" style="width:100%;height:280px;background:#fff;border:1px solid var(--line);border-radius:14px;display:block"></canvas><div id="rectout" class="oc-out"></div>' +
            '<p class="oc-small" style="margin-top:6px">Time in ms on the x axis (50 Hz mains, two cycles); volts on the y axis. Navy: input across one half of the secondary. Orange: output across R<sub>L</sub>.</p>';
        },
        update: function (S, api) {
          var vm = +S.vm || 10, vk = S.dio === 'si' ? 0.7 : S.dio === 'ge' ? 0.3 : 0, w = 2 * Math.PI / 20;
          var vin = function (t) { return vm * Math.sin(w * t); };
          var vout = function (t) { var v = vin(t); if (S.w === 'full') v = Math.abs(v); return Math.max(0, v - vk); };
          api.plot('rectcv', { x: [0, 40], y: [-vm - 2, vm + 2], fns: [{ f: vin, col: '#0E3A8A', w: 1.6 }, { f: vout, col: '#FF6B0A', w: 2.6 }] });
          var o = api.$('#rectout'); if (!o) return;
          o.innerHTML = '<div class="oc-eq">Peak output = V<sub>m</sub> − V<sub>knee</sub> = ' + vm + ' − ' + vk + ' = ' + api.num(vm - vk, 1) + ' V &nbsp;·&nbsp; output pulses per cycle: ' + (S.w === 'full' ? 2 : 1) + ' &nbsp;·&nbsp; maximum efficiency ' + (S.w === 'full' ? '81.2%' : '40.6%') + '</div>' +
            '<p style="margin-top:6px;color:var(--ink)">' + (S.w === 'full' ? 'D₁ conducts in the positive half cycle and D₂ in the negative one, so both halves reach the load in the same direction.' : 'The diode conducts only in the positive half cycle; in the negative half it is reverse biased and the output is zero.') + (vk ? ' A real diode starts to conduct only after the input passes ' + vk + ' V, so each pulse is a little shorter and lower.' : ' An ideal diode has no voltage drop.') + ' The output is pulsating DC: a filter is needed to smooth it.</p>';
        },
        act: function (a, S) { var p = a.split(':'); if (p[0] === 'w' || p[0] === 'dio') S[p[0]] = p[1]; }
      },
      {
        id: 'gatelab', icon: '🔢', title: 'Logic gate lab', desc: 'Pick a gate and flip the inputs to see the output and the truth table, check De Morgan’s theorems row by row, or find a hidden mystery gate from its outputs.', type: 'custom',
        html: function (S) {
          var G = { AND: [function (a, b) { return a & b; }, '$Y = A\\cdot B$'], OR: [function (a, b) { return a | b; }, '$Y = A + B$'], NOT: [function (a) { return 1 - a; }, '$Y = \\overline{A}$'], NAND: [function (a, b) { return 1 - (a & b); }, '$Y = \\overline{A\\cdot B}$'], NOR: [function (a, b) { return 1 - (a | b); }, '$Y = \\overline{A+B}$'], XOR: [function (a, b) { return a ^ b; }, '$Y = A\\oplus B$'] };
          var names = ['AND', 'OR', 'NOT', 'NAND', 'NOR', 'XOR'];
          if (!S.mode) S.mode = 'gate';
          if (!S.gate) S.gate = 'AND';
          if (S.a == null) { S.a = 0; S.b = 0; }
          if (S.hid == null) S.hid = Math.floor(Math.random() * 6);
          var tab = function (fn, one, hi) {
            var rows = one ? [[0], [1]] : [[0, 0], [0, 1], [1, 0], [1, 1]];
            return '<div class="oc-scroll"><table class="oc-tbl"><tr><th>A</th>' + (one ? '' : '<th>B</th>') + '<th>Y</th></tr>' + rows.map(function (r) { var on = r[0] === S.a && (one || r[1] === S.b); return '<tr' + (on && hi ? ' style="background:#FFE3CF"' : '') + '><td>' + r[0] + '</td>' + (one ? '' : '<td>' + r[1] + '</td>') + '<td>' + (hi === 'hide' && !on ? '?' : fn(r[0], r[1])) + '</td></tr>'; }).join('') + '</table></div>';
          };
          var mode = '<div class="oc-ctl"><label>Mode</label>' + [['gate', 'Explore a gate'], ['dm', 'De Morgan check'], ['mys', 'Mystery gate']].map(function (m) { return '<button type="button" class="oc-pill" data-act="mode:' + m[0] + '" aria-pressed="' + (S.mode === m[0]) + '">' + m[1] + '</button>'; }).join('') + '</div>';
          var one = S.mode === 'gate' && S.gate === 'NOT';
          var inp = '<div class="oc-ctl"><label>Inputs</label><button type="button" class="oc-pill' + (S.a ? ' ok' : '') + '" data-act="a">A = ' + S.a + '</button>' + (one ? '' : '<button type="button" class="oc-pill' + (S.b ? ' ok' : '') + '" data-act="b">B = ' + S.b + '</button>') + '</div>';
          var lamp = function (y, lab) { return '<div class="oc-eq" style="font-size:18px">' + lab + ' <b style="color:' + (y ? '#1F8B5C' : '#C23A3A') + '">' + y + '</b> ' + (y ? '(high)' : '(low)') + '</div>'; };
          if (S.mode === 'gate') {
            var g = G[S.gate], y = g[0](S.a, S.b);
            return mode + '<div class="oc-ctl"><label>Gate</label>' + names.map(function (n) { return '<button type="button" class="oc-pill" data-act="gate:' + n + '" aria-pressed="' + (S.gate === n) + '">' + (n === 'XOR' ? 'EX-OR' : n) + '</button>'; }).join('') + '</div>' + inp +
              '<div class="oc-out">' + lamp(y, 'Output Y =') + '<p style="margin:6px 0;color:var(--ink)">' + (S.gate === 'XOR' ? 'EX-OR' : S.gate) + ' gate: ' + g[1] + '. The highlighted row is the input you set.</p>' + tab(g[0], one, true) + '</div>';
          }
          if (S.mode === 'dm') {
            var l1 = 1 - (S.a | S.b), r1 = (1 - S.a) & (1 - S.b), l2 = 1 - (S.a & S.b), r2 = (1 - S.a) | (1 - S.b);
            return mode + inp + '<div class="oc-out"><div class="oc-eq">First theorem: $\\overline{A+B}$ = ' + l1 + ' and $\\overline{A}\\cdot\\overline{B}$ = ' + r1 + (l1 === r1 ? ' ✓ equal' : '') + '</div>' +
              '<div class="oc-eq" style="margin-top:6px">Second theorem: $\\overline{A\\cdot B}$ = ' + l2 + ' and $\\overline{A}+\\overline{B}$ = ' + r2 + (l2 === r2 ? ' ✓ equal' : '') + '</div>' +
              '<p style="margin-top:6px;color:var(--ink)">Flip A and B through all four combinations: the two sides agree every time. That is exactly how the truth-table proof works. So a NOR gate is a bubbled AND gate, and a NAND gate is a bubbled OR gate.</p></div>';
          }
          var hg = G[names[S.hid]], yy = hg[0](S.a, S.b), guess = S.guess;
          return mode + '<p class="oc-small">A gate is hidden (it has two inputs, A and B; if it is NOT, only A counts). Flip the inputs, watch the output, then name the gate.</p>' + inp +
            '<div class="oc-out">' + lamp(yy, 'Mystery output Y =') + tab(hg[0], false, 'hide') +
            '<div class="oc-ctl" style="margin-top:8px"><label>Your answer</label>' + names.map(function (n) { return '<button type="button" class="oc-pill" data-act="guess:' + n + '">' + (n === 'XOR' ? 'EX-OR' : n) + '</button>'; }).join('') + '</div>' +
            (guess ? (guess === names[S.hid] ? '<div class="oc-good">✓ Right: it is the ' + (guess === 'XOR' ? 'EX-OR' : guess) + ' gate, ' + hg[1] + '.</div>' : '<div class="oc-alert">Not ' + (guess === 'XOR' ? 'EX-OR' : guess) + '. Try all four input pairs and compare with the truth tables.</div>') : '') +
            '<div class="oc-btns" style="margin-top:8px"><button type="button" class="oc-btn ghost" data-act="new">New mystery gate →</button></div></div>';
        },
        act: function (a, S) {
          var p = a.split(':');
          if (p[0] === 'mode') { S.mode = p[1]; S.guess = null; }
          else if (p[0] === 'gate') S.gate = p[1];
          else if (a === 'a') S.a = 1 - S.a;
          else if (a === 'b') S.b = 1 - S.b;
          else if (p[0] === 'guess') S.guess = p[1];
          else if (a === 'new') { var o = S.hid; while (S.hid === o) S.hid = Math.floor(Math.random() * 6); S.guess = null; S.a = 0; S.b = 0; }
        }
      },
      {
        id: 'propsort', icon: '🛰️', title: 'Ground, sky or space wave?', desc: 'Sort each fact or use into the way the radio wave travels: along the ground, by the ionosphere, or in a straight line.', type: 'sort',
        cats: ['Ground wave', 'Sky wave', 'Space wave'],
        items: [
          ['Frequencies of about 2 kHz to 2 MHz', 0, 'Ground (surface) waves are the low-frequency band in the book.'],
          ['Frequencies of about 3 MHz to 30 MHz', 1, 'This is the sky wave (ionospheric) band.'],
          ['Frequencies of about 30 MHz to 400 GHz', 2, 'Above 30 MHz the waves travel as space waves in straight lines.'],
          ['Reflected back to the earth by the ionosphere', 1, 'That reflection is what makes a sky wave.'],
          ['Glides along the surface of the earth', 0, 'A ground wave follows the curved surface between antennas close to the ground.'],
          ['Its range is d = √(2Rh), set by the antenna height', 2, 'Line-of-sight range depends on how tall the antennas are.'],
          ['Television broadcasting from a tall tower', 2, 'TV uses space waves, so towers are built tall.'],
          ['Satellite communication', 2, 'Uplink and downlink at GHz frequencies pass straight through the ionosphere: space waves.'],
          ['RADAR', 2, 'RADAR works by line of sight at high frequency.'],
          ['Has a skip distance and a skip zone', 1, 'The sky wave returns to earth only beyond the skip distance.'],
          ['Local broadcasting and ship communication', 0, 'The book lists these as ground wave uses.'],
          ['Both antennas must be close to the earth’s surface', 0, 'Ground waves need antennas near the ground.']
        ]
      }
    ],
    quiz: [
      { t: 'MCQ', topic: 'bands', q: 'The forbidden energy gap of silicon at room temperature is about', o: ['0.3 eV', '0.7 eV', '1.1 eV', '6 eV'], a: 2, why: 'Silicon: 1.1 eV. Germanium: 0.7 eV. An insulator: about 6 eV. 0.3 V is the barrier potential of Ge, a voltage, not a band gap.' },
      { t: 'MCQ', topic: 'bands', q: 'Which impurity added to pure silicon makes a p-type semiconductor?', o: ['Boron', 'Phosphorus', 'Arsenic', 'Antimony'], a: 0, why: 'Boron is trivalent (Group III), so it leaves a hole and acts as an acceptor. P, As and Sb are pentavalent donors that make n-type.' },
      { t: 'MCQ', topic: 'bands', q: 'The majority charge carriers in an n-type semiconductor are', o: ['holes', 'electrons', 'positive donor ions', 'negative acceptor ions'], a: 1, why: 'Each pentavalent donor atom gives a free electron, so electrons are the majority carriers. The donor ions are fixed and do not carry current.' },
      { t: 'MCQ', topic: 'pn', q: 'When a p-n junction is reverse biased, its depletion layer', o: ['becomes narrower', 'disappears', 'stays the same', 'becomes wider'], a: 3, why: 'In reverse bias the applied field adds to the junction field, pulling majority carriers away from the junction, so the depletion layer and the barrier grow.' },
      { t: 'MCQ', topic: 'pn', q: 'A silicon diode is forward biased in series with a 1 kΩ resistor across a 5.7 V supply. The current is', o: ['5.7 mA', '0.7 mA', '5 mA', '6.4 mA'], a: 2, why: 'I = (5.7 − 0.7) V / 1 kΩ = 5 mA. The 0.7 V knee voltage of Si is used up across the diode.' },
      { t: 'MCQ', topic: 'rect', q: 'The maximum efficiency of a full-wave rectifier is', o: ['81.2%', '40.6%', '100%', '50%'], a: 0, why: 'Both half cycles reach the load, so the efficiency is twice the half-wave value of 40.6%, that is 81.2%.' },
      { t: 'MCQ', topic: 'rect', q: 'Zener breakdown takes place in a junction that is', o: ['lightly doped, with a wide depletion layer', 'heavily doped, with a narrow depletion layer', 'forward biased', 'made of an intrinsic semiconductor'], a: 1, why: 'Heavy doping gives a thin depletion layer, where a modest reverse voltage makes a very strong field (about 3 × 10⁷ V m⁻¹) that breaks covalent bonds. Light doping gives avalanche breakdown.' },
      { t: 'MCQ', topic: 'rect', q: 'In a Zener regulator, V<sub>i</sub> = 15 V, V<sub>Z</sub> = 10 V, R<sub>s</sub> = 1 kΩ and R<sub>L</sub> = 5 kΩ. The Zener current is', o: ['5 mA', '2 mA', '7 mA', '3 mA'], a: 3, why: 'I = (15 − 10)/1000 = 5 mA; I<sub>L</sub> = 10/5000 = 2 mA; I<sub>Z</sub> = 5 − 2 = 3 mA.' },
      { t: 'MCQ', topic: 'opto', q: 'A photodiode is operated in', o: ['forward bias', 'zero bias only', 'reverse bias', 'either bias, with the same result'], a: 2, why: 'In reverse bias the dark current is tiny, so the photocurrent made by light in the depletion region stands out clearly.' },
      { t: 'MCQ', topic: 'opto', q: 'An LED material has a band gap of 2.48 eV. The wavelength of its light is about (h = 6.6 × 10⁻³⁴ J s)', o: ['250 nm', '660 nm', '1000 nm', '500 nm'], a: 3, why: 'λ = hc/E<sub>g</sub> = (6.6 × 10⁻³⁴ × 3 × 10⁸)/(2.48 × 1.6 × 10⁻¹⁹) = 4.99 × 10⁻⁷ m ≈ 500 nm.' },
      { t: 'MCQ', topic: 'opto', q: 'Light is given out by an LED because of', o: ['radiative recombination of electrons and holes', 'thermionic emission', 'the photoelectric effect', 'reverse breakdown'], a: 0, why: 'In a forward-biased LED, electrons and holes recombine at the junction and the energy is given out as photons: electroluminescence.' },
      { t: 'MCQ', topic: 'bjt', q: 'If the CB current gain of a transistor is α = 0.99, its CE current gain β is', o: ['0.99', '99', '100', '9.9'], a: 1, why: 'β = α/(1 − α) = 0.99/0.01 = 99.' },
      { t: 'MCQ', topic: 'bjt', q: 'The output characteristics of a transistor in CE mode are graphs of', o: ['I<sub>B</sub> against V<sub>BE</sub> at constant V<sub>CE</sub>', 'I<sub>C</sub> against I<sub>B</sub> at constant V<sub>CE</sub>', 'I<sub>C</sub> against V<sub>CE</sub> at constant I<sub>B</sub>', 'I<sub>E</sub> against V<sub>CB</sub> at constant I<sub>B</sub>'], a: 2, why: 'Output: I<sub>C</sub> against V<sub>CE</sub> with I<sub>B</sub> fixed. The first option is the input characteristic and the second is the transfer characteristic.' },
      { t: 'MCQ', topic: 'bjt', q: 'In a bipolar junction transistor, the most heavily doped region is the', o: ['emitter', 'base', 'collector', 'none: all three are doped equally'], a: 0, why: 'The emitter supplies the charge carriers, so it is heavily doped. The base is thin and lightly doped.' },
      { t: 'MCQ', topic: 'bjtuse', q: 'The phase difference between the input and the output of a CE amplifier is', o: ['0°', '90°', '270°', '180°'], a: 3, why: 'A rise in input raises I<sub>C</sub>, which raises the drop I<sub>C</sub>R<sub>C</sub> and lowers V<sub>CE</sub> = V<sub>CC</sub> − I<sub>C</sub>R<sub>C</sub>. The output is inverted.' },
      { t: 'MCQ', topic: 'bjtuse', q: 'For steady oscillations, the Barkhausen condition on the loop gain Aβ is that it should be', o: ['zero', 'one', 'less than one', 'infinite'], a: 1, why: 'With positive feedback and zero loop phase, |Aβ| = 1 makes the fed-back signal exactly replace what is lost each cycle.' },
      { t: 'MCQ', topic: 'bjtuse', q: 'A transistor acting as a closed switch works in the', o: ['cut-off region', 'active region', 'saturation region', 'breakdown region'], a: 2, why: 'In saturation I<sub>C</sub> is at its maximum and V<sub>CE</sub> is nearly zero, like a closed switch. Cut-off is the open switch.' },
      { t: 'MCQ', topic: 'gates', q: 'Which gate gives an output 1 only when its two inputs are different?', o: ['EX-OR', 'NAND', 'NOR', 'AND'], a: 0, why: 'EX-OR: Y = A·B̄ + Ā·B, which is 1 for inputs 01 and 10 and 0 for 00 and 11.' },
      { t: 'MCQ', topic: 'bool', q: 'By De Morgan’s second theorem, $\\overline{A\\cdot B}$ is equal to', o: ['$\\overline{A}\\cdot\\overline{B}$', '$A + B$', '$A\\cdot B$', '$\\overline{A}+\\overline{B}$'], a: 3, why: 'The complement of a product is the sum of the complements: break the bar and change · into +.' },
      { t: 'MCQ', topic: 'mod', q: 'In frequency modulation, what is changed according to the baseband signal?', o: ['The amplitude of the carrier', 'The phase of the baseband signal', 'The frequency of the baseband signal', 'The frequency of the carrier'], a: 3, why: 'In FM the frequency of the carrier varies with the instantaneous amplitude of the baseband signal; the carrier’s amplitude stays the same.' },
      { t: 'MCQ', topic: 'prop', q: 'Sky wave propagation is used for frequencies of about', o: ['2 kHz to 2 MHz', '3 MHz to 30 MHz', '30 MHz to 400 GHz', '4 GHz to 6 GHz'], a: 1, why: 'The ionosphere reflects waves of about 3 MHz to 30 MHz. Lower bands go as ground waves and higher ones as space waves.' },
      { t: 'MCQ', topic: 'prop', q: 'In satellite communication the uplink frequency band is about', o: ['4 GHz', '6 GHz', '30 MHz', '100 MHz'], a: 1, why: 'The earth station sends up on the 6 GHz band; the transponder sends down on the 4 GHz band.' },
      { t: 'AR', topic: 'bands', as: 'The resistance of a semiconductor decreases when its temperature rises.', re: 'A rise in temperature breaks more covalent bonds and frees more electrons and holes.', a: 0, why: 'Both are true, and the larger number of carriers is exactly why the resistance falls (a negative temperature coefficient).' },
      { t: 'AR', topic: 'bands', as: 'An n-type semiconductor carries a net negative charge.', re: 'In an n-type semiconductor the majority carriers are electrons.', a: 3, why: 'The assertion is false: doping adds neutral atoms, and each donor that gives an electron becomes a fixed positive ion, so the crystal stays neutral. The reason is true.' },
      { t: 'AR', topic: 'prop', as: 'Space waves are used for television broadcasting.', re: 'Space waves are reflected back to the earth by the ionosphere.', a: 2, why: 'TV does use space waves, so A is true. But space waves pass through the ionosphere and travel in straight lines (line of sight); it is sky waves that are reflected. R is false.' },
      { t: 'AR', topic: 'bjtuse', as: 'The output of a CE amplifier is 180° out of phase with its input.', re: 'A transistor is a current controlled device.', a: 1, why: 'Both are true, but the phase reversal comes from V<sub>CE</sub> = V<sub>CC</sub> − I<sub>C</sub>R<sub>C</sub>: a larger I<sub>C</sub> gives a smaller V<sub>CE</sub>. Being current controlled does not explain the inversion.' },
      { t: 'SA', m: 2, topic: 'bands', q: 'Distinguish between intrinsic and extrinsic semiconductors.', sol: '<ul><li><b>Intrinsic</b>: a pure semiconductor (Si or Ge) with no impurity. Electrons and holes are equal in number and are made only by heat; conductivity is low.</li><li><b>Extrinsic</b>: a semiconductor doped with a small amount of impurity (about 100 ppm). Pentavalent impurity gives n-type (electrons majority), trivalent gives p-type (holes majority); conductivity is much higher and is controlled by doping.</li></ul>' },
      { t: 'SA', m: 2, topic: 'pn', q: 'What is meant by barrier potential? Give its value for silicon and germanium.', sol: 'When a p-n junction forms, the fixed ions on either side of the depletion layer set up a potential difference across it. Carriers must overcome this <b>barrier potential</b> to cross the junction.<br>At 25 °C it is about <b>0.7 V for Si</b> and <b>0.3 V for Ge</b>.' },
      { t: 'SA', m: 2, topic: 'rect', q: 'Distinguish between avalanche breakdown and Zener breakdown.', sol: '<ul><li><b>Avalanche</b>: occurs in lightly doped junctions with a wide depletion layer, at higher reverse voltage. Minority carriers gain energy in the field and knock out more carriers by collision, and the current grows like an avalanche.</li><li><b>Zener</b>: occurs in heavily doped junctions with a narrow depletion layer, at lower reverse voltage. The strong field (about 3 × 10⁷ V m⁻¹) breaks covalent bonds directly and frees many carriers.</li></ul>' },
      { t: 'SA', m: 2, topic: 'opto', q: 'What is an LED? State its principle and give two uses.', sol: 'An LED is a p-n junction diode that gives out light when it is <b>forward biased</b>.<br>Principle: electrons and holes recombine at the junction and the energy is given out as photons (<b>electroluminescence</b>); the colour depends on the band gap.<br>Uses (any two): indicator lamps, seven-segment displays, traffic signals, emergency vehicle lights, TV and AC remote controls.' },
      { t: 'SA', m: 2, topic: 'bjt', q: 'Define the current gains α and β of a transistor. Find β when α = 0.95.', sol: 'α (CB current gain) = I<sub>C</sub>/I<sub>E</sub>, the ratio of collector current to emitter current.<br>β (CE current gain) = ΔI<sub>C</sub>/ΔI<sub>B</sub>, the ratio of the change in collector current to the change in base current.<br>$\\beta = \\frac{\\alpha}{1-\\alpha} = \\frac{0.95}{0.05}$ = <b>19</b>.' },
      { t: 'SA', m: 2, topic: 'bjtuse', q: 'State the Barkhausen conditions for sustained oscillations.', sol: '<ol><li>The feedback must be <b>positive</b>.</li><li>The total phase shift round the loop (amplifier and feedback) must be <b>0° or an integral multiple of 2π</b>.</li><li>The loop gain must be <b>unity</b>: $|A\\beta| = 1$, where A is the amplifier gain and β the feedback fraction.</li></ol>' },
      { t: 'SA', m: 2, topic: 'gates', q: 'Give the logic symbol, Boolean expression and truth table of a NOR gate.', sol: 'Symbol: an OR gate with a bubble at its output (draw it). Expression: $Y = \\overline{A+B}$.<br><table class="oc-tbl"><tr><th>A</th><th>B</th><th>Y</th></tr><tr><td>0</td><td>0</td><td>1</td></tr><tr><td>0</td><td>1</td><td>0</td></tr><tr><td>1</td><td>0</td><td>0</td></tr><tr><td>1</td><td>1</td><td>0</td></tr></table>The output is 1 only when both inputs are 0.' },
      { t: 'SA', m: 2, topic: 'mod', q: 'What is modulation? Name its three types.', sol: '<b>Modulation</b> is the process of varying a property (amplitude, frequency or phase) of a high-frequency carrier wave according to the instantaneous amplitude of the baseband (message) signal, so that the message can be sent over long distances.<br>Types: <b>amplitude modulation (AM)</b>, <b>frequency modulation (FM)</b> and <b>phase modulation (PM)</b>.' },
      { t: 'SA', m: 2, topic: 'prop', q: 'Define skip distance and skip zone.', sol: '<b>Skip distance</b>: the shortest distance from the transmitter, measured along the earth’s surface, at which a sky wave returns to the earth.<br><b>Skip zone</b>: the region between the point where the ground wave dies out and the point where the sky wave first returns; neither wave is received there.' },
      { t: 'SA', m: 2, topic: 'prop', q: 'Give two applications each of RADAR and GPS.', sol: '<b>RADAR</b> (any two): locating and detecting targets in the military; navigation of ships and aircraft and missile guidance; meteorology (rainfall rate, wind speed); locating people in emergency rescue.<br><b>GPS</b> (any two): tracking fleets of cars, trucks and buses; wildlife management, such as counting wild animals; engineering works such as tunnels and bridges.' },
      { t: 'SA', m: 3, topic: 'rect', q: 'Explain the working of a half-wave rectifier with a circuit diagram.', sol: '[Diagram: transformer secondary, one diode D in series with the load R<sub>L</sub>; input sine wave and output with only positive halves.]<br><b>Positive half cycle</b>: the end of the secondary joined to the diode’s p side is positive, so the diode is forward biased and conducts. Current flows through R<sub>L</sub> and the output follows the input.<br><b>Negative half cycle</b>: the diode is reverse biased and does not conduct, so no current flows and the output is zero.<br>The output is pulsating DC with one pulse per cycle; its maximum efficiency is <b>40.6%</b>. A filter is needed to smooth it.' },
      { t: 'SA', m: 3, topic: 'rect', q: 'Explain how a Zener diode works as a voltage regulator.', sol: FIG_ZEN + '<br>The Zener is reverse biased in its breakdown region, where its voltage stays nearly constant at V<sub>Z</sub>. So V<sub>o</sub> = V<sub>Z</sub> as long as V<sub>i</sub> is greater than V<sub>Z</sub>.<br><b>If V<sub>i</sub> rises</b>: the Zener current rises, the current and drop across R<sub>s</sub> rise, and the extra voltage is taken up by R<sub>s</sub>; V<sub>o</sub> stays V<sub>Z</sub>.<br><b>If V<sub>i</sub> falls</b>: the Zener current falls, the drop across R<sub>s</sub> falls, and V<sub>o</sub> again stays V<sub>Z</sub>.<br>Currents: $I = \\frac{V_i - V_Z}{R_s}$, $I = I_Z + I_L$.' },
      { t: 'SA', m: 3, topic: 'bjt', q: 'Derive the relation between the current gains α and β of a transistor.', sol: '1. $I_E = I_B + I_C$.<br>2. Divide by I<sub>C</sub>: $\\frac{I_E}{I_C} = \\frac{I_B}{I_C} + 1$.<br>3. With $\\alpha = \\frac{I_C}{I_E}$ and $\\beta = \\frac{I_C}{I_B}$: $\\frac{1}{\\alpha} = \\frac{1}{\\beta} + 1 = \\frac{1+\\beta}{\\beta}$.<br>4. So $\\alpha = \\frac{\\beta}{1+\\beta}$.<br>5. Rearranging, $\\alpha + \\alpha\\beta = \\beta$, so $\\beta(1-\\alpha) = \\alpha$ and $\\beta = \\frac{\\alpha}{1-\\alpha}$.' },
      { t: 'SA', m: 3, topic: 'bjtuse', q: 'Explain the action of a transistor as a switch.', sol: '[Diagram: NPN in CE mode, input V<sub>i</sub> through R<sub>B</sub> to the base, R<sub>C</sub> from collector to V<sub>CC</sub>, output V<sub>o</sub> at the collector.]<br>$V_o = V_{CC} - I_C R_C$.<br><b>Input low (0 V)</b>: I<sub>B</sub> = 0, the transistor is in <b>cut-off</b>, I<sub>C</sub> = 0, no drop across R<sub>C</sub>, so V<sub>o</sub> ≈ V<sub>CC</sub> (high). It acts as an <b>open switch</b>.<br><b>Input high</b>: I<sub>B</sub> is large, the transistor goes into <b>saturation</b>, I<sub>C</sub> is maximum and V<sub>o</sub> ≈ 0 (low). It acts as a <b>closed switch</b>.<br>High input gives low output, so it also works as an <b>inverter (NOT gate)</b>.' },
      { t: 'SA', m: 3, topic: 'bool', q: 'State and prove De Morgan’s first theorem.', sol: 'Statement: the complement of the sum of two variables equals the product of their complements, $\\overline{A+B} = \\overline{A}\\cdot\\overline{B}$.<br><table class="oc-tbl"><tr><th>A</th><th>B</th><th>A + B</th><th>LHS</th><th>Ā</th><th>B̄</th><th>RHS</th></tr><tr><td>0</td><td>0</td><td>0</td><td>1</td><td>1</td><td>1</td><td>1</td></tr><tr><td>0</td><td>1</td><td>1</td><td>0</td><td>1</td><td>0</td><td>0</td></tr><tr><td>1</td><td>0</td><td>1</td><td>0</td><td>0</td><td>1</td><td>0</td></tr><tr><td>1</td><td>1</td><td>1</td><td>0</td><td>0</td><td>0</td><td>0</td></tr></table>The LHS and RHS columns agree for every input, so the theorem is proved. A NOR gate is equivalent to an AND gate with bubbled inputs.' },
      { t: 'SA', m: 3, topic: 'prop', q: 'A transmitting antenna is 32 m tall and a receiving antenna is 50 m tall. Find the largest distance between them for space wave communication. (R = 6.4 × 10⁶ m)', sol: 'Formula: $d = \\sqrt{2Rh_T} + \\sqrt{2Rh_R}$.<br>$\\sqrt{2Rh_T} = \\sqrt{2\\times6.4\\times10^{6}\\times32} = \\sqrt{4.096\\times10^{8}}$ = 20 239 m.<br>$\\sqrt{2Rh_R} = \\sqrt{2\\times6.4\\times10^{6}\\times50} = \\sqrt{6.4\\times10^{8}}$ = 25 298 m.<br>d = 20 239 + 25 298 = 45 537 m ≈ <b>45.5 km</b>.' },
      { t: 'SA', m: 3, topic: 'prop', q: 'Give the advantages and disadvantages of fibre optic communication.', sol: 'Principle: information goes as light pulses through an optical fibre, kept inside by total internal reflection.<br><b>Advantages</b>: the cables are thin and lighter than copper; much greater bandwidth, so more information is carried; immune to electrical and electromagnetic interference; cheaper than copper cables.<br><b>Disadvantages</b>: the fibres are more fragile than copper wires; the technology is expensive.' },
      { t: 'SA', m: 3, topic: 'mod', q: 'Write the advantages and limitations of frequency modulation.', sol: '<b>Advantages</b>: very low noise, giving a better signal to noise ratio; high efficiency and range; nearly all the transmitted power is useful; covers the whole audible range, so the sound quality is better than AM.<br><b>Limitations</b>: needs a much wider bandwidth; transmitting and receiving equipment is complex and costly; the area of reception is smaller than for AM.' },
      { t: 'SA', m: 5, topic: 'pn', q: 'Explain the formation of a p-n junction. Describe the forward and reverse characteristics of a junction diode with a graph.', sol: '<b>Formation</b>: when p and n regions are made in one crystal, electrons diffuse from n to p and holes from p to n (diffusion current). They recombine near the junction, leaving fixed negative ions on the p side and fixed positive ions on the n side. This carrier-free layer is the <b>depletion region</b>. The ions set up a field from n to p that drives minority carriers the other way (drift current). At equilibrium drift equals diffusion and there is no net current. The p.d. across the layer is the <b>barrier potential</b>: 0.7 V (Si), 0.3 V (Ge).<br>' + FIG_PN + '<br><b>Forward bias</b> (p to +, n to −): the barrier and depletion width fall. Current is negligible until the <b>knee voltage</b> (0.7 V Si, 0.3 V Ge), then rises exponentially (mA). The curve is non-linear, so Ohm’s law is not obeyed; forward resistance $r_F = \\frac{\\Delta V_F}{\\Delta I_F}$.<br><b>Reverse bias</b> (p to −, n to +): the barrier and depletion width grow; only a small <b>reverse saturation current</b> (µA) of minority carriers flows, nearly independent of voltage. At the <b>breakdown voltage</b> the reverse current rises sharply.<br>' + FIG_VI + '<br>The graph has the forward curve in the first quadrant (mA scale) and the reverse curve in the third quadrant (µA scale) with breakdown at the end.' },
      { t: 'SA', m: 5, topic: 'rect', q: 'With a neat circuit diagram, explain the working of a full-wave rectifier. Draw the input and output waveforms.', sol: FIG_FWR + '<br>Parts: a <b>centre-tap transformer</b> (ends M and N, centre tap C, usually earthed), two diodes D₁ and D₂, and the load R<sub>L</sub> between A and B.<br><b>Positive half cycle</b>: M is positive and N negative with respect to C. D₁ is forward biased and conducts along M, D₁, A, B, C; D₂ is reverse biased.<br><b>Negative half cycle</b>: N is positive and M negative. D₂ conducts along N, D₂, A, B, C; D₁ is reverse biased.<br>In both halves the current through R<sub>L</sub> flows from A to B, so both halves of the input appear at the output as pulses of one sign: two pulses per cycle.<br>The output is pulsating DC and needs a filter. The maximum efficiency is <b>81.2%</b>, twice that of the half-wave rectifier (40.6%).' },
      { t: 'SA', m: 5, topic: 'bjt', q: 'Describe the static characteristics of an NPN transistor in common emitter mode.', sol: '[Diagram: NPN in CE; V<sub>BB</sub> with a rheostat and microammeter in the base circuit, voltmeter for V<sub>BE</sub>; V<sub>CC</sub> with a rheostat and milliammeter in the collector circuit, voltmeter for V<sub>CE</sub>.]<br><b>1. Input characteristic</b>: I<sub>B</sub> against V<sub>BE</sub> at constant V<sub>CE</sub>. It looks like a diode’s forward curve: I<sub>B</sub> is nearly zero until the knee voltage (0.7 V for Si, 0.3 V for Ge) and then rises quickly. Input impedance $r_i = \\left(\\frac{\\Delta V_{BE}}{\\Delta I_B}\\right)_{V_{CE}}$, which is fairly high.<br><b>2. Output characteristic</b>: I<sub>C</sub> against V<sub>CE</sub> at constant I<sub>B</sub>, a family of curves for different I<sub>B</sub>. Regions: <b>saturation</b> (small V<sub>CE</sub>, I<sub>C</sub> rises steeply), <b>active</b> (I<sub>C</sub> nearly flat, set by I<sub>B</sub>; used for amplifiers), <b>cut-off</b> (I<sub>B</sub> = 0, I<sub>C</sub> nearly zero) and <b>breakdown</b> (large V<sub>CE</sub>). Output impedance $r_o = \\left(\\frac{\\Delta V_{CE}}{\\Delta I_C}\\right)_{I_B}$.<br><b>3. Transfer characteristic</b>: I<sub>C</sub> against I<sub>B</sub> at constant V<sub>CE</sub>, a nearly straight line. Its slope is the current gain $\\beta = \\left(\\frac{\\Delta I_C}{\\Delta I_B}\\right)_{V_{CE}}$, typically 50 to 200.' },
      { t: 'SA', m: 5, topic: 'bjtuse', q: 'Explain the working of a single-stage CE amplifier and show that its output is 180° out of phase with the input.', sol: '[Diagram: NPN transistor; R₁ and R₂ as a potential divider for the base; R<sub>C</sub> to V<sub>CC</sub>; R<sub>E</sub> with bypass capacitor C<sub>E</sub>; input through coupling capacitor C<sub>in</sub>; output through coupling capacitor C<sub>C</sub>.]<br><b>Biasing</b>: R₁, R₂ and R<sub>E</sub> set the Q point near the middle of the load line, with the emitter-base junction forward biased and the collector-base junction reverse biased. The coupling capacitors pass only AC; C<sub>E</sub> bypasses the AC around R<sub>E</sub>.<br><b>Action</b>: $V_{CE} = V_{CC} - I_C R_C$ and $I_C = \\beta I_B$. A small input signal changes I<sub>B</sub>; I<sub>C</sub> changes β times as much, and the large change in I<sub>C</sub>R<sub>C</sub> appears as a large change in V<sub>CE</sub>: the signal is amplified.<br><b>Phase</b>: in the positive half cycle of the input, the forward bias rises, I<sub>B</sub> and I<sub>C</sub> rise, I<sub>C</sub>R<sub>C</sub> rises and V<sub>CE</sub> falls: a negative half cycle at the output. In the negative half cycle I<sub>B</sub> and I<sub>C</sub> fall, I<sub>C</sub>R<sub>C</sub> falls and V<sub>CE</sub> rises: a positive half cycle at the output.<br>' + FIG_PHASE + '<br>So the amplified output is inverted: a <b>phase reversal of 180°</b>.' },
      { t: 'SA', m: 5, topic: 'prop', q: 'Explain ground wave, sky wave and space wave propagation. Show that the range of a space wave is $d = \\sqrt{2Rh}$.', sol: FIG_PROP + '<br><b>Ground wave</b> (about 2 kHz to 2 MHz): travels along the earth’s surface between antennas close to the ground; used for local broadcasting, maritime navigation and ship communication.<br><b>Sky wave</b> (about 3 MHz to 30 MHz): sent upward and reflected back by the ionosphere (about 50 km to 400 km high), so it reaches long distances. It returns only beyond the <b>skip distance</b>; the <b>skip zone</b> between the end of the ground wave and the return of the sky wave receives nothing.<br><b>Space wave</b> (about 30 MHz to 400 GHz): travels in a straight line (line of sight); used for TV, satellite communication and RADAR.<br><b>Range</b>: for an antenna PT of height h on the earth (radius R, centre O), the line TQ just touches the earth at Q, so OQ ⟂ TQ. With OT = R + h, OQ = R and TQ = d: $(R+h)^2 = R^2 + d^2$, so $d^2 = 2Rh + h^2$. Since h ≪ R, h² is negligible and $d = \\sqrt{2Rh}$. For transmitting and receiving antennas, $d = \\sqrt{2Rh_T} + \\sqrt{2Rh_R}$.' },
      { t: 'SA', m: 5, topic: 'mod', q: 'With a block diagram, explain the elements of an electronic communication system.', sol: FIG_COMM + '<br><b>Information source</b>: produces the message (speech, music, picture, data).<br><b>Input transducer</b>: turns the message into an electrical signal, the baseband signal (for example, a microphone).<br><b>Transmitter</b>: amplifies the signal, produces the high-frequency carrier with an oscillator, modulates the carrier with the signal, and boosts it with a power amplifier.<br><b>Transmitting antenna</b>: radiates the modulated wave.<br><b>Channel</b>: the path, wired (cables, fibres) or wireless (free space). Noise is added here, and the signal is attenuated.<br><b>Receiving antenna and receiver</b>: picks up the signal; the receiver amplifies it and <b>demodulates</b> it to recover the baseband signal.<br><b>Repeaters</b>: on long links, they pick up, amplify and resend the weak signal.<br><b>Output transducer</b>: turns the electrical signal back into the original form (loudspeaker, screen).' }
    ],
    cards: [
      ['Band gap of Si and Ge', 'Si 1.1 eV, Ge 0.7 eV (room temperature). Insulator about 6 eV.'],
      ['Donor and acceptor impurities', 'Donor: pentavalent P, As, Sb (n-type). Acceptor: trivalent B, Al, Ga, In (p-type).'],
      ['Is an n-type crystal charged?', 'No. It is electrically neutral.'],
      ['Barrier potential', 'About 0.7 V for Si, 0.3 V for Ge at 25 °C.'],
      ['Depletion layer in reverse bias', 'Becomes wider; only a tiny reverse saturation current flows.'],
      ['Rectifier efficiencies', 'Half-wave 40.6%, full-wave 81.2%.'],
      ['Avalanche or Zener?', 'Avalanche: light doping, wide layer. Zener: heavy doping, thin layer, about 3 × 10⁷ V m⁻¹.'],
      ['Zener regulator currents', 'I = (V<sub>i</sub> − V<sub>Z</sub>)/R<sub>s</sub>, I<sub>L</sub> = V<sub>Z</sub>/R<sub>L</sub>, I<sub>Z</sub> = I − I<sub>L</sub>.'],
      ['Bias of LED, photodiode, solar cell', 'Forward, reverse, none.'],
      ['LED wavelength', 'λ = hc/E<sub>g</sub>.'],
      ['Transistor currents', 'I<sub>E</sub> = I<sub>B</sub> + I<sub>C</sub>; α = I<sub>C</sub>/I<sub>E</sub>; β = ΔI<sub>C</sub>/ΔI<sub>B</sub>.'],
      ['α and β', 'α = β/(1 + β); β = α/(1 − α).'],
      ['Switch regions', 'Cut-off: open switch, output high. Saturation: closed switch, output low.'],
      ['CE amplifier phase', '180°, because V<sub>CE</sub> = V<sub>CC</sub> − I<sub>C</sub>R<sub>C</sub>.'],
      ['Barkhausen conditions', 'Positive feedback; loop phase 0 or 2nπ; |Aβ| = 1.'],
      ['EX-OR', 'Y = A·B̄ + Ā·B: output 1 when inputs differ.'],
      ['De Morgan’s theorems', 'Complement of A + B = Ā·B̄ (NOR = bubbled AND). Complement of A·B = Ā + B̄ (NAND = bubbled OR).'],
      ['AM, FM, PM', 'The carrier’s amplitude, frequency or phase follows the baseband signal.'],
      ['Ground, sky, space waves', 'About 2 kHz to 2 MHz; 3 MHz to 30 MHz; 30 MHz to 400 GHz.'],
      ['Line-of-sight range', 'd = √(2Rh); two antennas: add √(2Rh<sub>T</sub>) and √(2Rh<sub>R</sub>).'],
      ['Satellite bands', 'Uplink about 6 GHz, downlink about 4 GHz; the transponder amplifies.'],
      ['RADAR', 'Radio detection and ranging: range = ct/2 from the echo time.']
    ],
    exam: {
      intro: 'Electronics and Communication is the most descriptive unit of Volume 2: few derivations, many diagrams, truth tables, definitions and lists. Part I takes values (band gaps, efficiencies, frequency bands), gate outputs and α or β. Part II and Part III ask definitions, comparisons, Barkhausen conditions, De Morgan proofs, the switch, the Zener regulator and short numericals. Part IV asks the big diagram answers: p-n junction characteristics, full-wave rectifier, CE characteristics or amplifier, propagation of EM waves and the communication block diagram.',
      steps: ['For a diagram answer, draw first: label every part (M, N, C, D₁, D₂, R<sub>L</sub>; E, B, C; R<sub>s</sub>, V<sub>Z</sub>, R<sub>L</sub>) and show the current direction.', 'For a working answer, write it half cycle by half cycle (or input low, input high), saying which junction is forward or reverse biased each time.', 'For a truth-table proof, list all four input rows, build the columns step by step, then compare the LHS and RHS columns in one line.', 'For a numerical, write the formula, substitute with units, and box the answer: subtract 0.7 V or 0.3 V for real diodes, change eV to J, use R in metres.', 'For lists (merits of FM, uses of RADAR, ICT in fisheries), give at least as many points as the marks, each as a short line.'],
      present: ['Draw characteristic graphs with labelled axes and units: I<sub>F</sub> in mA and I<sub>R</sub> in µA, I<sub>C</sub> in mA against V<sub>CE</sub> in V.', 'Write Boolean expressions with clear bars over the whole term, and keep truth tables in the standard order 00, 01, 10, 11.', 'Under a block diagram, write one line for each block in the order the signal flows.'],
      traps: ['Using the input voltage instead of V<sub>i</sub> − V<sub>Z</sub> for the current in the dropping resistor.', 'Writing $\\overline{A+B} = \\overline{A}+\\overline{B}$, without changing the sign.', 'Calling saturation the open switch, or saying the CE output is in phase with the input.', 'Saying an n-type semiconductor is negatively charged.', 'Saying space waves are reflected by the ionosphere.', 'Forgetting to halve the RADAR echo time.'],
      plan: [['Day 1', 'Energy bands, doping, the p-n junction and its characteristics, optoelectronic devices; the Diode lab and the first ten questions.'], ['Day 2', 'Rectifiers and the Zener regulator, then the transistor: α and β relation, CE characteristics, switch, amplifier, oscillator; the Rectifier and Transistor labs.'], ['Day 3', 'Logic gates, Boolean laws and both De Morgan proofs; modulation, the block diagram, propagation and all the applications; the Logic gate lab and the propagation sort.'], ['Day 4', 'Every practice question on paper, especially the 5-mark diagram answers, then the memory cards twice.']]
    }
  };
})();
