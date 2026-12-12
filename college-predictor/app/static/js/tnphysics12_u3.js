/* Physics Studio (TN Class 12), Unit 3: Magnetism and Magnetic Effects of Electric Current (Volume 1). Data for tnphysics12_core.js. */
(function () {
  'use strict';
  var SUP = { '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹', '-': '⁻' };
  function fm(x, d) { var p = Math.pow(10, d == null ? 2 : d), v = Math.round(x * p) / p; if (v === 0) v = 0; return String(v).replace('-', '−'); }
  function sup(n) { return String(n).split('').map(function (c) { return SUP[c] || c; }).join(''); }
  function sci(x, d) { if (x === 0) return '0'; var e = Math.floor(Math.log(Math.abs(x)) / Math.LN10), m = x / Math.pow(10, e); if (Math.abs(m) >= 9.995) { m /= 10; e += 1; } return fm(m, d == null ? 2 : d) + ' × 10' + sup(e); }
  var MU0 = 4 * Math.PI * 1e-7, QE = 1.6e-19, ME = 9.11e-31, MP = 1.67e-27;
  function rad(d) { return d * Math.PI / 180; }

  /* SVG helpers: ink, navy and orange from the brand palette */
  var INK = '#0E1B3D', NAVY = '#0E3A8A', OR = '#FF6B0A', MUT = '#5A6278', GRN = '#1F8B5C', RED = '#C23A3A';
  var F = 'font-family="Plus Jakarta Sans, sans-serif"';
  function frame(w, h) { return '<svg viewBox="0 0 ' + w + ' ' + h + '" xmlns="http://www.w3.org/2000/svg" ' + F + ' font-size="12"><rect x="1" y="1" width="' + (w - 2) + '" height="' + (h - 2) + '" rx="12" fill="#FBF7EE" stroke="#E8DFC8"/>'; }
  function ln(x1, y1, x2, y2, c, w, dash) { return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + (c || INK) + '" stroke-width="' + (w || 2) + '"' + (dash ? ' stroke-dasharray="' + dash + '"' : '') + '/>'; }
  function tx(x, y, s, o) { o = o || {}; return '<text x="' + x + '" y="' + y + '"' + (o.mid ? ' text-anchor="middle"' : o.end ? ' text-anchor="end"' : '') + (o.b ? ' font-weight="700"' : '') + (o.i ? ' font-style="italic"' : '') + ' fill="' + (o.c || INK) + '"' + (o.fs ? ' font-size="' + o.fs + '"' : '') + '>' + String(s).replace(/_([A-Za-z0-9]+)/g, '<tspan baseline-shift="sub" font-size="9">$1</tspan>') + '</text>'; }
  function head(x, y, ang, c, s) { s = s || 9; x = +x; y = +y; var a1 = ang + 2.7, a2 = ang - 2.7; return '<path d="M' + x + ' ' + y + ' L' + (x + s * Math.cos(a1)).toFixed(1) + ' ' + (y + s * Math.sin(a1)).toFixed(1) + ' L' + (x + s * Math.cos(a2)).toFixed(1) + ' ' + (y + s * Math.sin(a2)).toFixed(1) + ' z" fill="' + (c || INK) + '"/>'; }
  function arr(x1, y1, x2, y2, c, w, dash) { return ln(x1, y1, x2, y2, c, w, dash) + head(x2, y2, Math.atan2(y2 - y1, x2 - x1), c); }
  function circ(x, y, r, c, fill, w, dash) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + (fill || 'none') + '" stroke="' + (c || INK) + '" stroke-width="' + (w || 2) + '"' + (dash ? ' stroke-dasharray="' + dash + '"' : '') + '/>'; }
  function dotOut(x, y, c) { return circ(x, y, 8, c || INK, '#fff') + '<circle cx="' + x + '" cy="' + y + '" r="2.6" fill="' + (c || INK) + '"/>'; }
  function crossIn(x, y, c) { return circ(x, y, 8, c || INK, '#fff') + ln(x - 5, y - 5, x + 5, y + 5, c, 1.8) + ln(x - 5, y + 5, x + 5, y - 5, c, 1.8); }
  function xmark(x, y, c) { return ln(x - 4, y - 4, x + 4, y + 4, c || MUT, 1.3) + ln(x - 4, y + 4, x + 4, y - 4, c || MUT, 1.3); }
  function arc(cx, cy, r, a1, a2, c) { var x1 = cx + r * Math.cos(a1), y1 = cy + r * Math.sin(a1), x2 = cx + r * Math.cos(a2), y2 = cy + r * Math.sin(a2); return '<path d="M' + x1.toFixed(1) + ' ' + y1.toFixed(1) + ' A' + r + ' ' + r + ' 0 0 ' + (a2 > a1 ? 1 : 0) + ' ' + x2.toFixed(1) + ' ' + y2.toFixed(1) + '" fill="none" stroke="' + (c || MUT) + '" stroke-width="1.5"/>'; }
  function magnet(x1, x2, y, h) { var m = (x1 + x2) / 2; h = h || 26; return '<rect x="' + x1 + '" y="' + (y - h / 2) + '" width="' + (m - x1) + '" height="' + h + '" fill="#DCE6F7" stroke="' + NAVY + '" stroke-width="2"/><rect x="' + m + '" y="' + (y - h / 2) + '" width="' + (x2 - m) + '" height="' + h + '" fill="#FFE1CC" stroke="' + OR + '" stroke-width="2"/>' + tx(x1 + 12, y + 5, 'S', { b: 1, c: NAVY }) + tx(x2 - 12, y + 5, 'N', { b: 1, c: OR, end: 0, mid: 1 }); }
  function res(x1, x2, y, c) { var w = (x2 - x1) / 6, p = [x1 + ',' + y]; for (var i = 0; i < 6; i++) p.push((x1 + w * (i + 0.5)) + ',' + (y + (i % 2 ? 7 : -7))); p.push(x2 + ',' + y); return '<polyline points="' + p.join(' ') + '" fill="none" stroke="' + (c || OR) + '" stroke-width="2.2"/>'; }
  function meter(x, y, L) { return '<circle cx="' + x + '" cy="' + y + '" r="14" fill="#fff" stroke="' + NAVY + '" stroke-width="2"/>' + tx(x, y + 5, L, { mid: 1, b: 1, c: NAVY }); }

  /* 3.1.1 elements of the Earth's field */
  var FIG_EARTH = (function () {
    var s = frame(560, 300), O = [70, 90];
    s += tx(20, 30, 'In the magnetic meridian (vertical plane)', { b: 1, c: NAVY, fs: 13 });
    s += ln(30, 90, 290, 90, MUT, 1.2, '5 4') + tx(286, 84, 'horizontal', { end: 1, c: MUT });
    s += arr(O[0], O[1], 260, 90, NAVY, 2.6) + tx(165, 82, 'B_H = B_E cos I', { mid: 1, b: 1, c: NAVY });
    s += arr(O[0], O[1], 70, 220, GRN, 2.6) + tx(78, 250, 'B_V = B_E sin I', { b: 1, c: GRN });
    s += arr(O[0], O[1], 260, 220, OR, 2.8) + tx(200, 205, 'B_E', { b: 1, c: OR, fs: 14 });
    s += ln(260, 90, 260, 220, MUT, 1, '4 4') + ln(70, 220, 260, 220, MUT, 1, '4 4');
    s += arc(70, 90, 46, 0, Math.atan2(130, 190), OR) + tx(124, 115, 'I (dip)', { b: 1, c: OR });
    s += tx(30, 282, 'tan I = B_V / B_H', { b: 1 });
    var X = 420, Y = 170;
    s += tx(340, 30, 'Seen from above', { b: 1, c: NAVY, fs: 13 });
    s += arr(X, Y + 90, X, 58, INK, 2) + tx(X, 50, 'geographic north', { mid: 1, b: 1 });
    var a = rad(-90 - 14), xe = X + 125 * Math.cos(a), ye = Y + 90 + 125 * Math.sin(a);
    s += arr(X, Y + 90, xe.toFixed(1), ye.toFixed(1), NAVY, 2.4) + tx((xe - 6).toFixed(1), (ye - 10).toFixed(1), 'magnetic north', { end: 1, b: 1, c: NAVY });
    s += arc(X, Y + 90, 70, rad(-104), rad(-90), OR) + tx(X - 12, Y + 6, 'D', { b: 1, c: OR, fs: 14 });
    s += tx(X + 10, Y + 40, 'geographic', { c: MUT }) + tx(X + 10, Y + 54, 'meridian', { c: MUT });
    s += tx(320, 272, 'D (declination): angle between', { c: MUT }) + tx(320, 288, 'the two meridians', { c: MUT });
    return s + '</svg>';
  })();

  /* 3.2.1 and 3.2.2 axial and equatorial points */
  var FIG_DIPOLE = (function () {
    var s = frame(560, 320), S = [110, 210], N = [250, 210], O = [180, 210], C = [460, 210], P = [180, 90];
    s += magnet(110, 250, 210) + circ(O[0], O[1], 3, INK, INK);
    s += tx(O[0], 238, 'O', { mid: 1, b: 1 }) + tx(145, 260, 'l', { mid: 1, i: 1 }) + tx(215, 260, 'l', { mid: 1, i: 1 }) + ln(110, 250, 250, 250, MUT, 1) + ln(180, 244, 180, 256, MUT, 1);
    s += ln(250, 210, 540, 210, MUT, 1.2, '5 4') + circ(C[0], C[1], 4, INK, INK) + tx(C[0], 236, 'C (axial point)', { mid: 1, b: 1 });
    s += arr(C[0], C[1], 535, 210, OR, 2.6) + tx(535, 200, 'B_N', { end: 1, b: 1, c: OR });
    s += arr(C[0], C[1], 425, 210, NAVY, 2.4) + tx(420, 200, 'B_S', { end: 1, b: 1, c: NAVY });
    s += ln(180, 290, 460, 290, MUT, 1) + tx(320, 306, 'r (from O to C)', { mid: 1, c: MUT });
    s += ln(N[0], N[1], P[0], P[1], MUT, 1, '4 4') + ln(S[0], S[1], P[0], P[1], MUT, 1, '4 4') + ln(O[0], O[1], P[0], P[1], MUT, 1.2, '5 4');
    s += circ(P[0], P[1], 4, INK, INK) + tx(P[0] + 10, P[1] - 6, 'P (equatorial point)', { b: 1 });
    var dNP = Math.hypot(P[0] - N[0], P[1] - N[1]), u1 = [(P[0] - N[0]) / dNP, (P[1] - N[1]) / dNP];
    s += arr(P[0], P[1], (P[0] + 55 * u1[0]).toFixed(1), (P[1] + 55 * u1[1]).toFixed(1), OR, 2.4) + tx(P[0] - 62, P[1] - 30, 'B_N', { b: 1, c: OR });
    var u2 = [(S[0] - P[0]) / dNP, (S[1] - P[1]) / dNP];
    s += arr(P[0], P[1], (P[0] + 55 * u2[0]).toFixed(1), (P[1] + 55 * u2[1]).toFixed(1), NAVY, 2.4) + tx(P[0] - 64, P[1] + 58, 'B_S', { b: 1, c: NAVY });
    s += arr(P[0], P[1], P[0] - 85, P[1], GRN, 2.8) + tx(P[0] - 90, P[1] + 4, 'B', { end: 1, b: 1, c: GRN, fs: 14 });
    s += tx(186, 160, 'r', { i: 1, c: MUT }) + arc(N[0], N[1], 30, rad(180), Math.atan2(P[1] - N[1], P[0] - N[0]) + 2 * Math.PI, OR) + tx(206, 190, 'θ', { b: 1, c: OR });
    s += tx(290, 120, 'Axial: B_N and B_S add along the axis.', { c: MUT }) + tx(290, 136, 'Equatorial: the sin θ parts cancel,', { c: MUT }) + tx(290, 152, 'the cos θ parts add, opposite to p_m.', { c: MUT });
    return s + '</svg>';
  })();

  /* 3.3 couple on a bar magnet */
  var FIG_TORQUE = (function () {
    var s = frame(540, 290);
    [50, 110, 170, 230].forEach(function (y) { s += arr(30, y, 510, y, '#B9C3D9', 1.4); });
    s += tx(505, 40, 'uniform B', { end: 1, b: 1, c: NAVY });
    var O = [270, 140], a = rad(-35), L = 95, Nx = O[0] + L * Math.cos(a), Ny = O[1] + L * Math.sin(a), Sx = O[0] - L * Math.cos(a), Sy = O[1] - L * Math.sin(a);
    s += '<g transform="rotate(-35 ' + O[0] + ' ' + O[1] + ')">' + magnet(O[0] - L, O[0] + L, O[1], 22) + '</g>';
    s += circ(O[0], O[1], 3, INK, INK) + tx(O[0] - 4, O[1] + 22, 'O', { b: 1 });
    s += arr(Nx.toFixed(1), Ny.toFixed(1), (Nx + 90).toFixed(1), Ny.toFixed(1), OR, 2.8) + tx((Nx + 92).toFixed(1), (Ny - 8).toFixed(1), 'F = q_m B', { b: 1, c: OR });
    s += arr(Sx.toFixed(1), Sy.toFixed(1), (Sx - 90).toFixed(1), Sy.toFixed(1), NAVY, 2.8) + tx((Sx - 92).toFixed(1), (Sy + 20).toFixed(1), 'F = q_m B', { end: 1, b: 1, c: NAVY });
    s += ln(O[0], O[1], O[0] + 120, O[1], MUT, 1, '5 4') + arc(O[0], O[1], 48, a, 0, OR) + tx(O[0] + 56, O[1] - 10, 'θ', { b: 1, c: OR, fs: 14 });
    s += tx(20, 258, 'Equal and opposite forces: net force zero, but a couple acts.', { c: MUT }) + tx(20, 276, 'τ = p_m B sin θ turns p_m towards B.', { c: MUT });
    return s + '</svg>';
  })();

  /* 3.6 hysteresis loop */
  var FIG_HYST = (function () {
    var s = frame(540, 300), cx = 270, cy = 150;
    s += arr(60, cy, 490, cy, INK, 1.6) + tx(490, cy + 20, 'H', { b: 1, end: 1 }) + arr(cx, 280, cx, 22, INK, 1.6) + tx(cx + 10, 30, 'B', { b: 1 });
    s += '<path d="M270 150 C300 140 330 100 420 50" fill="none" stroke="' + MUT + '" stroke-width="2" stroke-dasharray="6 4"/>';
    s += '<path d="M420 50 C360 60 300 70 270 80 C240 90 210 115 200 150 C190 190 160 235 120 250" fill="none" stroke="' + OR + '" stroke-width="2.6"/>';
    s += '<path d="M120 250 C180 240 240 230 270 220 C300 210 330 185 340 150 C350 115 380 65 420 50" fill="none" stroke="' + NAVY + '" stroke-width="2.6"/>';
    [[420, 50, 'C', 8, -6], [270, 80, 'D', -16, -4], [200, 150, 'E', -16, -6], [120, 250, 'F', -14, 14], [270, 220, 'G', 8, 16], [340, 150, 'K', 6, -6], [270, 150, 'A', 6, 16]].forEach(function (p) { s += circ(p[0], p[1], 3.5, INK, INK) + tx(p[0] + p[3], p[1] + p[4], p[2], { b: 1 }); });
    s += tx(430, 66, 'saturation', { c: MUT }) + tx(40, 50, 'AD: retentivity', { b: 1, c: OR }) + tx(40, 66, '(B left when H = 0)', { c: MUT }) + tx(40, 96, 'AE: coercivity', { b: 1, c: NAVY }) + tx(40, 112, '(reverse H to make B = 0)', { c: MUT });
    s += tx(140, 292, 'Area of the loop = energy lost per unit volume per cycle', { c: MUT });
    return s + '</svg>';
  })();

  /* 3.8.2 Biot-Savart law for a straight conductor */
  var FIG_WIRE = (function () {
    var s = frame(540, 300), X = 120, O = [120, 160], P = [380, 160];
    s += ln(X, 30, X, 280, INK, 4) + arr(X, 250, X, 205, OR, 3) + tx(X - 14, 230, 'I', { b: 1, c: OR, fs: 14, end: 1 });
    s += tx(X - 10, 40, 'Y', { b: 1, end: 1 }) + tx(X - 10, 276, 'Y′', { b: 1, end: 1 });
    s += circ(O[0], O[1], 3, INK, INK) + tx(X - 10, O[1] + 4, 'O', { b: 1, end: 1 }) + ln(O[0], O[1], P[0], P[1], MUT, 1.4, '5 4') + tx(250, 152, 'a', { b: 1, i: 1, c: MUT });
    s += circ(P[0], P[1], 4, INK, INK) + tx(P[0] + 10, P[1] - 8, 'P', { b: 1 }) + crossIn(P[0] + 40, P[1] + 30, NAVY) + tx(P[0] + 40, P[1] + 58, 'dB into the page', { c: NAVY, mid: 1 });
    s += ln(X, 60, P[0], P[1], MUT, 1, '4 4') + ln(X, 250, P[0], P[1], MUT, 1, '4 4');
    s += arc(P[0], P[1], 60, rad(180 + 21), rad(180), OR) + tx(P[0] - 78, P[1] - 12, 'φ₂', { b: 1, c: OR }) + arc(P[0], P[1], 60, rad(180), rad(180 - 19), OR) + tx(P[0] - 78, P[1] + 22, 'φ₁', { b: 1, c: OR });
    s += ln(X, 90, X, 112, OR, 6) + tx(X + 10, 100, 'dl (element AB)', { b: 1, c: OR }) + ln(X, 101, P[0], P[1], NAVY, 1.6) + tx(250, 120, 'r', { b: 1, i: 1, c: NAVY });
    s += arc(X, 101, 22, rad(-90), rad(13), NAVY) + tx(X + 18, 84, 'θ', { b: 1, c: NAVY });
    s += tx(20, 292, 'φ₁, φ₂: angles that the two ends of the wire make at P with OP.', { c: MUT });
    return s + '</svg>';
  })();

  /* 3.8.3 field on the axis of a circular coil */
  var FIG_COIL = (function () {
    var s = frame(560, 320), O = [140, 150], P = [400, 150];
    s += '<ellipse cx="140" cy="150" rx="34" ry="100" fill="none" stroke="' + OR + '" stroke-width="3"/>';
    s += arr(170, 105, 168, 120, OR, 2) + tx(184, 92, 'I', { b: 1, c: OR, fs: 14 });
    s += ln(60, 150, 520, 150, MUT, 1.2, '5 4') + circ(O[0], O[1], 3, INK, INK) + tx(O[0] - 14, O[1] + 18, 'O', { b: 1 }) + ln(O[0], O[1], 140, 50, MUT, 1) + tx(146, 98, 'R', { b: 1, i: 1, c: MUT });
    s += circ(140, 50, 4, INK, INK) + tx(130, 42, 'C', { b: 1, end: 1 }) + circ(140, 250, 4, INK, INK) + tx(130, 266, 'D', { b: 1, end: 1 });
    s += ln(140, 50, P[0], P[1], NAVY, 1.2, '4 4') + ln(140, 250, P[0], P[1], NAVY, 1.2, '4 4') + tx(270, 92, 'r', { b: 1, i: 1, c: NAVY }) + tx(270, 140, 'z', { b: 1, i: 1, c: MUT });
    s += circ(P[0], P[1], 4, INK, INK) + tx(P[0] - 8, P[1] + 20, 'P', { b: 1 });
    s += arr(P[0], P[1], P[0] + 22, P[1] - 62, GRN, 2.2) + tx(P[0] + 26, P[1] - 64, 'dB (from C)', { b: 1, c: GRN });
    s += arr(P[0], P[1], P[0] + 22, P[1] + 62, GRN, 2.2) + tx(P[0] + 26, P[1] + 72, 'dB (from D)', { b: 1, c: GRN });
    s += arr(P[0], P[1], P[0] + 110, P[1], OR, 3) + tx(P[0] + 112, P[1] - 8, 'B', { b: 1, c: OR, fs: 14 });
    s += arc(P[0], P[1], 46, rad(180 + 21), rad(180), MUT) + tx(P[0] - 62, P[1] - 6, 'φ', { b: 1, c: MUT });
    s += tx(30, 292, 'Parts across the axis (dB cos φ) cancel in pairs;', { c: MUT }) + tx(30, 308, 'parts along the axis (dB sin φ) add.', { c: MUT });
    return s + '</svg>';
  })();

  /* 3.8.4 tangent law */
  var FIG_TAN = (function () {
    var s = frame(480, 260), O = [150, 200];
    s += arr(O[0], O[1], O[0], 40, NAVY, 2.6) + tx(O[0] - 8, 34, 'B_H (along the magnetic meridian)', { b: 1, c: NAVY });
    s += arr(O[0], O[1], 330, 200, OR, 2.6) + tx(300, 222, 'B (field of the coil)', { b: 1, c: OR, mid: 1 });
    s += ln(330, 200, 330, 40, MUT, 1, '4 4') + ln(O[0], 40, 330, 40, MUT, 1, '4 4');
    s += arr(O[0], O[1], 330, 40, GRN, 2.6) + tx(250, 110, 'resultant', { b: 1, c: GRN });
    s += '<g transform="rotate(48.4 150 200)"><polygon points="150,140 145,200 150,260 155,200" fill="#FFE1CC" stroke="' + RED + '" stroke-width="1.5"/></g>';
    s += arc(O[0], O[1], 60, rad(-90), rad(-41.6), RED) + tx(170, 128, 'θ', { b: 1, c: RED, fs: 14 });
    s += tx(20, 248, 'The needle rests along the resultant: B = B_H tan θ.', { c: MUT });
    return s + '</svg>';
  })();

  /* 3.9.3 Ampere's law for a long solenoid */
  var FIG_SOL = (function () {
    var s = frame(560, 280), i;
    for (i = 0; i < 12; i++) { s += dotOut(70 + i * 38, 70, NAVY) + crossIn(70 + i * 38, 190, NAVY); }
    s += tx(30, 22, 'current out of the page (top row)', { c: NAVY }) + tx(30, 222, 'current into the page (bottom row)', { c: NAVY });
    [110, 150].forEach(function (y) { s += arr(60, y, 500, y, OR, 1.8); });
    s += tx(505, 134, 'B', { b: 1, c: OR, fs: 14 });
    s += '<rect x="180" y="34" width="180" height="96" fill="none" stroke="' + GRN + '" stroke-width="2.4" stroke-dasharray="7 4"/>';
    s += tx(176, 140, 'a', { b: 1, c: GRN, end: 1 }) + tx(366, 140, 'b', { b: 1, c: GRN }) + tx(366, 46, 'c', { b: 1, c: GRN }) + tx(176, 46, 'd', { b: 1, c: GRN, end: 1 });
    s += tx(270, 126, 'ab = L (inside, along B)', { mid: 1, b: 1, c: GRN });
    s += tx(30, 250, 'Inside: B uniform along the axis. Outside: B ≈ 0.', { c: MUT }) + tx(30, 268, 'Sides bc and da are perpendicular to B.', { c: MUT });
    return s + '</svg>';
  })();

  /* 3.9.4 toroid */
  var FIG_TOR = (function () {
    var s = frame(440, 360), C = [220, 160], k;
    s += circ(C[0], C[1], 120, NAVY, '#EEF2FA', 2) + circ(C[0], C[1], 70, NAVY, '#FBF7EE', 2);
    for (k = 0; k < 16; k++) { var a = k * Math.PI / 8; s += ln((C[0] + 66 * Math.cos(a)).toFixed(1), (C[1] + 66 * Math.sin(a)).toFixed(1), (C[0] + 124 * Math.cos(a)).toFixed(1), (C[1] + 124 * Math.sin(a)).toFixed(1), OR, 2); }
    s += circ(C[0], C[1], 40, GRN, 'none', 1.8, '5 4') + circ(C[0], C[1], 95, GRN, 'none', 2.2, '5 4') + circ(C[0], C[1], 140, GRN, 'none', 1.8, '5 4');
    s += tx(C[0], C[1] + 5, 'loop 1', { mid: 1, b: 1, c: GRN }) + tx(C[0] + 100, C[1] + 4, 'loop 2', { b: 1, c: GRN }) + tx(20, 24, 'loop 3 (outside)', { b: 1, c: GRN });
    s += tx(20, 328, 'Only loop 2 (radius r₂, in the winding) encloses', { c: MUT }) + tx(20, 346, 'current: B = μ₀NI / 2πr₂. Loops 1 and 3: B = 0.', { c: MUT });
    return s + '</svg>';
  })();

  /* 3.10.2 circular motion of a positive charge */
  var FIG_CIRC = (function () {
    var s = frame(520, 320), C = [260, 160], R = 100, i, j;
    for (i = 0; i < 9; i++) for (j = 0; j < 5; j++) s += xmark(40 + i * 55, 40 + j * 58);
    s += tx(20, 22, 'B into the page (×)', { b: 1, c: MUT });
    s += circ(C[0], C[1], R, NAVY, 'none', 2, '6 4') + circ(C[0], C[1], 3, INK, INK) + ln(C[0], C[1], C[0], C[1] - R, MUT, 1.4) + tx(C[0] - 8, C[1] - 30, 'r', { b: 1, i: 1, c: MUT, end: 1 });
    s += '<circle cx="' + C[0] + '" cy="' + (C[1] - R) + '" r="11" fill="' + OR + '"/>' + tx(C[0], C[1] - R + 5, '+', { mid: 1, b: 1, c: '#fff', fs: 14 });
    s += arr(C[0] - 12, C[1] - R, C[0] - 95, C[1] - R, GRN, 2.8) + tx(C[0] - 100, C[1] - R - 8, 'v', { b: 1, c: GRN, fs: 14, end: 1 });
    s += arr(C[0], C[1] - R + 12, C[0], C[1] - R + 62, RED, 2.8) + tx(C[0] + 8, C[1] - R + 60, 'F = qvB', { b: 1, c: RED });
    s += tx(20, 296, 'The force always points to the centre: qvB = mv²/r,', { c: MUT }) + tx(20, 312, 'so r = mv/qB. Here +q goes round anticlockwise.', { c: MUT });
    return s + '</svg>';
  })();

  /* 3.10.4 cyclotron */
  var FIG_CYC = (function () {
    var s = frame(540, 300), cx = 230, cy = 150;
    s += '<path d="M222 40 A110 110 0 0 0 222 260 Z" fill="#DCE6F7" stroke="' + NAVY + '" stroke-width="2.4"/><path d="M238 40 A110 110 0 0 1 238 260 Z" fill="#FFE1CC" stroke="' + OR + '" stroke-width="2.4"/>';
    s += tx(160, 155, 'D₁', { b: 1, c: NAVY, fs: 14 }) + tx(290, 155, 'D₂', { b: 1, c: OR, fs: 14 });
    s += '<path d="M230 150 A10 10 0 0 1 230 170 A16 16 0 0 1 230 138 A22 22 0 0 1 230 182 A30 30 0 0 1 230 122 A40 40 0 0 1 230 202 A52 52 0 0 1 230 98 A66 66 0 0 1 230 230 A84 84 0 0 1 230 62 A100 100 0 0 1 305 85" fill="none" stroke="' + GRN + '" stroke-width="2"/>';
    s += circ(230, 150, 3, RED, RED) + tx(242, 146, 'S', { b: 1, c: RED });
    s += ln(300, 72, 330, 98, INK, 3) + tx(338, 114, 'deflector plate', { c: INK }) + arr(305, 88, 430, 50, GRN, 2) + circ(440, 46, 8, RED, '#fff') + tx(452, 40, 'T (target)', { b: 1, c: RED });
    s += ln(222, 260, 222, 278, INK, 1.6) + ln(238, 260, 238, 278, INK, 1.6) + ln(222, 278, 197, 278, INK, 1.6) + ln(238, 278, 238, 292, INK, 1.6) + ln(238, 292, 160, 292, INK, 1.6) + ln(160, 292, 160, 278, INK, 1.6) + ln(160, 278, 173, 278, INK, 1.6);
    s += circ(185, 278, 12, INK, '#fff', 1.6) + '<path d="M177 278 Q181 270 185 278 Q189 286 193 278" fill="none" stroke="' + INK + '" stroke-width="1.4"/>' + tx(250, 290, 'high-frequency oscillator across the gap', { c: MUT });
    s += tx(372, 160, 'Uniform B,', { c: MUT }) + tx(372, 176, 'perpendicular', { c: MUT }) + tx(372, 192, 'to the dees', { c: MUT });
    return s + '</svg>';
  })();

  /* 3.11.2 two parallel conductors */
  var FIG_PAR = (function () {
    var s = frame(500, 300), X1 = 170, X2 = 330;
    s += ln(X1, 56, X1, 270, INK, 4) + ln(X2, 56, X2, 270, INK, 4);
    s += arr(X1, 250, X1, 200, OR, 3) + tx(X1 - 12, 232, 'I₁', { b: 1, c: OR, end: 1, fs: 14 }) + arr(X2, 250, X2, 200, OR, 3) + tx(X2 + 12, 232, 'I₂', { b: 1, c: OR, fs: 14 });
    s += crossIn(X2 - 26, 110, NAVY) + tx(X2 - 26, 92, 'B₁', { mid: 1, b: 1, c: NAVY }) + dotOut(X1 + 26, 110, NAVY) + tx(X1 + 26, 92, 'B₂', { mid: 1, b: 1, c: NAVY });
    s += arr(X2, 150, X2 - 60, 150, RED, 2.8) + tx(X2 - 30, 140, 'F on 2', { b: 1, c: RED, mid: 1 }) + arr(X1, 150, X1 + 60, 150, RED, 2.8) + tx(X1 + 30, 172, 'F on 1', { b: 1, c: RED, mid: 1 });
    s += ln(X1, 285, X2, 285, MUT, 1) + tx(250, 280, 'r', { mid: 1, b: 1, i: 1, c: MUT });
    s += tx(20, 24, 'Currents in the same direction attract;', { c: MUT }) + tx(20, 40, 'opposite currents repel.', { c: MUT });
    s += tx(344, 80, 'F/l = μ₀I₁I₂ / 2πr', { b: 1 });
    return s + '</svg>';
  })();

  /* 3.11.3 torque on a rectangular loop (side view) */
  var FIG_LOOP = (function () {
    var s = frame(520, 320), O = [260, 150], a = rad(-60), hb = 80;
    [50, 100, 200, 250].forEach(function (y) { s += arr(30, y, 490, y, '#B9C3D9', 1.3); });
    s += tx(486, 40, 'B', { end: 1, b: 1, c: NAVY, fs: 14 });
    var x1 = O[0] + hb * Math.cos(a), y1 = O[1] + hb * Math.sin(a), x2 = O[0] - hb * Math.cos(a), y2 = O[1] - hb * Math.sin(a);
    s += ln(x1.toFixed(1), y1.toFixed(1), x2.toFixed(1), y2.toFixed(1), OR, 3) + dotOut(x1.toFixed(1), y1.toFixed(1), INK) + crossIn(x2.toFixed(1), y2.toFixed(1), INK);
    s += arr(x1.toFixed(1), (y1 - 10).toFixed(1), x1.toFixed(1), (y1 - 60).toFixed(1), RED, 2.6) + tx((x1 + 8).toFixed(1), (y1 - 50).toFixed(1), 'F = BIl', { b: 1, c: RED });
    s += arr(x2.toFixed(1), (y2 + 10).toFixed(1), x2.toFixed(1), (y2 + 60).toFixed(1), RED, 2.6) + tx((x2 + 8).toFixed(1), (y2 + 56).toFixed(1), 'F = BIl', { b: 1, c: RED });
    s += arr(O[0], O[1], (O[0] + 70 * Math.cos(a + Math.PI / 2)).toFixed(1), (O[1] + 70 * Math.sin(a + Math.PI / 2)).toFixed(1), GRN, 2.4) + tx(O[0] + 66, O[1] + 46, 'n̂ (normal)', { b: 1, c: GRN });
    s += ln(O[0], O[1], O[0] + 90, O[1], MUT, 1, '5 4') + arc(O[0], O[1], 30, 0, rad(30), GRN) + tx(O[0] + 36, O[1] + 18, 'θ', { b: 1, c: GRN });
    s += tx(O[0] - 60, O[1] - 8, 'b', { b: 1, i: 1, c: OR });
    s += tx(20, 298, 'Side view: the forces BIl on the two long sides form a couple', { c: MUT }) + tx(20, 314, 'with arm b sin θ, so τ = BIl × b sin θ = IAB sin θ.', { c: MUT });
    return s + '</svg>';
  })();

  /* 3.11.4 radial field in a moving coil galvanometer */
  var FIG_MCG = (function () {
    var s = frame(540, 300), C = [270, 150], k;
    s += '<path d="M60 40 L170 40 L170 80 A80 80 0 0 0 170 220 L170 260 L60 260 Z" fill="#DCE6F7" stroke="' + NAVY + '" stroke-width="2.4"/>' + tx(110, 155, 'N', { b: 1, c: NAVY, fs: 18, mid: 1 });
    s += '<path d="M480 40 L370 40 L370 80 A80 80 0 0 1 370 220 L370 260 L480 260 Z" fill="#FFE1CC" stroke="' + OR + '" stroke-width="2.4"/>' + tx(430, 155, 'S', { b: 1, c: OR, fs: 18, mid: 1 });
    s += circ(C[0], C[1], 48, MUT, '#E9E4D6', 2) + tx(C[0], C[1] + 4, 'soft iron', { mid: 1, c: INK, fs: 11 }) + tx(C[0], C[1] + 18, 'core', { mid: 1, c: INK, fs: 11 });
    for (k = -2; k <= 2; k++) { var a = k * 0.32; s += arr((C[0] - 115 * Math.cos(a)).toFixed(1), (C[1] + 115 * Math.sin(a)).toFixed(1), (C[0] - 55 * Math.cos(a)).toFixed(1), (C[1] + 55 * Math.sin(a)).toFixed(1), GRN, 1.4) + arr((C[0] + 55 * Math.cos(a)).toFixed(1), (C[1] + 55 * Math.sin(a)).toFixed(1), (C[0] + 115 * Math.cos(a)).toFixed(1), (C[1] + 115 * Math.sin(a)).toFixed(1), GRN, 1.4); }
    s += dotOut(C[0] - 62, C[1] - 4, RED) + crossIn(C[0] + 62, C[1] - 4, RED);
    s += tx(C[0], 26, 'radial magnetic field', { mid: 1, b: 1, c: GRN }) + tx(C[0], 282, 'Coil sides always move perpendicular to B: torque = NBIA at every deflection.', { mid: 1, c: MUT });
    s += tx(70, 30, 'concave pole piece', { c: NAVY }) + tx(C[0] - 62, C[1] + 26, 'coil', { mid: 1, b: 1, c: RED });
    return s + '</svg>';
  })();

  /* 3.11.4 conversion into an ammeter and a voltmeter */
  var FIG_AMM = (function () {
    var s = frame(520, 200);
    s += tx(20, 28, 'Ammeter: low shunt S in parallel', { b: 1, c: NAVY });
    s += ln(30, 90, 80, 90) + ln(80, 90, 80, 60) + ln(80, 60, 140, 60) + meter(155, 60, 'G') + ln(169, 60, 230, 60) + ln(230, 60, 230, 90) + ln(230, 90, 270, 90);
    s += ln(80, 90, 80, 130) + ln(80, 130, 120, 130) + res(120, 190, 130) + ln(190, 130, 230, 130) + ln(230, 130, 230, 90);
    s += tx(155, 155, 'S', { b: 1, c: OR, mid: 1 }) + tx(110, 54, 'I_g', { b: 1, c: NAVY, mid: 1 }) + tx(212, 150, 'I − I_g', { c: OR }) + tx(40, 82, 'I', { b: 1 });
    s += tx(30, 186, 'I_g R_g = (I − I_g) S', { b: 1 });
    s += tx(290, 28, 'Voltmeter: high R in series', { b: 1, c: NAVY });
    s += ln(290, 90, 320, 90) + meter(335, 90, 'G') + ln(349, 90, 380, 90) + res(380, 460, 90) + ln(460, 90, 500, 90);
    s += tx(420, 76, 'R_h', { b: 1, c: OR, mid: 1 }) + ln(290, 90, 290, 130, MUT, 1) + ln(500, 90, 500, 130, MUT, 1) + arr(395, 130, 290, 130, MUT, 1) + arr(395, 130, 500, 130, MUT, 1) + tx(395, 150, 'V', { b: 1, mid: 1 });
    s += tx(290, 186, 'V = I_g (R_g + R_h)', { b: 1 });
    return s + '</svg>';
  })();

  /* 3.8.6 revolving electron */
  var FIG_ORB = (function () {
    var s = frame(440, 260), C = [200, 140];
    s += '<ellipse cx="200" cy="140" rx="120" ry="44" fill="none" stroke="' + NAVY + '" stroke-width="2"/>' + circ(C[0], C[1], 9, RED, '#FFE1CC') + tx(C[0], C[1] + 4, '+', { mid: 1, b: 1, c: RED });
    s += circ(320, 140, 7, NAVY, NAVY) + tx(330, 132, 'e (−)', { b: 1, c: NAVY }) + arr(316, 120, 300, 104, NAVY, 2) + tx(290, 104, 'v', { b: 1, c: NAVY, end: 1 });
    s += arr(C[0], C[1] - 10, C[0], 30, GRN, 2.6) + tx(C[0] + 8, 74, 'L (angular momentum)', { b: 1, c: GRN });
    s += arr(C[0], C[1] + 10, C[0], 245, OR, 2.6) + tx(C[0] + 8, 240, 'μ_L (opposite to L)', { b: 1, c: OR });
    s += tx(20, 30, 'Electron orbit as a current loop', { b: 1, c: NAVY }) + tx(20, 48, '(current opposite to its motion)', { c: MUT });
    return s + '</svg>';
  })();

  window.TP12 = {
    id: 'u3', name: 'TN Class 12 Physics',
    lead: 'This unit has two halves. The first half is magnetism itself: the Earth’s field, the bar magnet as a dipole, its field and torque, and how materials respond to a magnetising field. The second half is the magnetic effect of current: Biot–Savart and Ampère’s laws give the field of wires, coils, solenoids and toroids, and the Lorentz force explains the cyclotron, the force between wires and the moving coil galvanometer. It is the longest unit in Volume 1 and one of the richest in 5-mark derivations, so learn each derivation with its diagram and practise the numerical problems in the labs.',
    path: [
      ['Magnets and the Earth', 'Learn the three elements of the Earth’s field, the properties of a bar magnet, magnetic flux and Gauss’s law for magnetism (3.1).'],
      ['The bar magnet as a dipole', 'Derive the axial and equatorial fields, the torque and the potential energy (3.2, 3.3). Draw each figure from memory.'],
      ['Magnetic materials', 'Learn H, M, χ and μ<sub>r</sub> and how they connect, the table of dia, para and ferro properties, Curie’s laws and the hysteresis loop (3.4 to 3.6). Use the sorting lab.'],
      ['Fields of currents', 'Biot–Savart law for a straight wire and the axis of a coil, the tangent galvanometer, the loop as a dipole and the Bohr magneton, then Ampère’s law for a wire, solenoid and toroid (3.7 to 3.9). Work the field calculator.'],
      ['Forces on charges and currents', 'Lorentz force, circular and helical paths, the velocity selector and the cyclotron, the force on a conductor and between parallel wires (3.10), then the torque on a loop and the moving coil galvanometer (3.11). Work the force and galvanometer labs.'],
      ['Practise and revise', 'Answer every practice question on paper, timing the 5-mark derivations, then go through the memory cards and the formula sheet.']
    ],
    cold: [
      ['Earth’s elements', 'Declination D, dip I and $B_H$. $B_H = B_E\\cos I$, $B_V = B_E\\sin I$, $\\tan I = B_V/B_H$.'],
      ['Short dipole fields', 'Axial $B = \\frac{\\mu_0}{4\\pi}\\frac{2p_m}{r^3}$, equatorial $B = \\frac{\\mu_0}{4\\pi}\\frac{p_m}{r^3}$ (opposite to $\\vec p_m$). Axial is twice equatorial.'],
      ['Torque and energy', '$\\vec\\tau = \\vec p_m\\times\\vec B$ and $U = -\\vec p_m\\cdot\\vec B$. The same forms hold for a current loop with $p_m = IA$.'],
      ['Fields of currents', 'Long wire $\\frac{\\mu_0 I}{2\\pi a}$; centre of a coil $\\frac{\\mu_0 NI}{2R}$; solenoid $\\mu_0 nI$; toroid $\\frac{\\mu_0 NI}{2\\pi r}$.'],
      ['Charge in a field', '$\\vec F = q(\\vec v\\times\\vec B)$; $r = \\frac{mv}{qB}$; $f = \\frac{qB}{2\\pi m}$ (independent of speed); velocity selector $v = E/B$.'],
      ['Wires and meters', '$F/l = \\frac{\\mu_0 I_1 I_2}{2\\pi r}$; $\\tau = NIAB\\sin\\theta$; shunt $S = \\frac{I_g R_g}{I - I_g}$; series $R_h = \\frac{V}{I_g} - R_g$.']
    ],
    topics: [
      {
        id: 'earth', icon: '🌍', name: 'Earth’s magnetic field and properties of magnets', sec: '3.1, 3.1.1 and 3.1.2',
        idea: '<p>Magnetism takes its name from magnetite (Fe₃O₄), a natural magnet. In 1820 Oersted found that a current deflects a compass needle, which joined electricity and magnetism into <b>electromagnetism</b>. This unit deals with steady currents only.</p>' +
          '<p>The Earth behaves like a huge magnet. At any place its field is described by three <b>magnetic elements</b>: the <b>declination D</b>, the angle between the geographic meridian and the magnetic meridian; the <b>dip (inclination) I</b>, the angle that the total field $B_E$ makes with the horizontal in the magnetic meridian; and the <b>horizontal component</b> $B_H$. At the magnetic equator the dip is 0° and $B_H = B_E$; at the magnetic poles the dip is 90° and $B_H = 0$. In Chennai the declination is about 1°16′ west (taken as negative) and the dip about 14°28′.</p>' +
          '<p>A bar magnet is a <b>magnetic dipole</b>: two poles of equal pole strength $q_m$ a distance 2l apart. Its <b>magnetic dipole moment</b> $\\vec p_m = q_m\\vec d$ points from the south pole to the north pole, so $p_m = 2q_m l$ (unit A m²). The magnetic length is about 5/6 of the geometrical length. A freely suspended magnet points north to south, the force of a magnet is strongest near its ends, and breaking a magnet gives smaller magnets, each with two poles.</p>' +
          '<p>The <b>magnetic field</b> at a point is the force on a unit north pole there, $\\vec B = \\vec F/q_m$, measured in tesla (T). The <b>magnetic flux</b> through an area is $\\Phi_B = \\vec B\\cdot\\vec A = BA\\cos\\theta$, in weber (Wb); so 1 T = 1 Wb m⁻². Because isolated magnetic poles (monopoles) do not exist, the net flux through any closed surface is zero: <b>Gauss’s law for magnetism</b>, $\\oint\\vec B\\cdot d\\vec A = 0$.</p>',
        fig: FIG_EARTH, cap: 'Left: the total field B<sub>E</sub> resolved in the magnetic meridian into B<sub>H</sub> and B<sub>V</sub>, with the dip I. Right: the declination D between the geographic and the magnetic meridian.',
        f: [['$B_H = B_E\\cos I$', 'horizontal component of the Earth’s field'], ['$B_V = B_E\\sin I$', 'vertical component'], ['$\\tan I = \\frac{B_V}{B_H}$', 'dip from the two components; also $B_E = \\sqrt{B_H^2 + B_V^2}$'], ['$\\vec p_m = q_m\\vec d$, $p_m = 2q_m l$', 'magnetic dipole moment, from S to N; unit A m²'], ['$\\vec B = \\frac{\\vec F}{q_m}$', 'magnetic field: force per unit pole strength; unit tesla (T) = N A⁻¹ m⁻¹'], ['$\\Phi_B = \\vec B\\cdot\\vec A = BA\\cos\\theta$', 'magnetic flux; unit weber (Wb); 1 Wb = 10⁸ maxwell'], ['$\\oint\\vec B\\cdot d\\vec A = 0$', 'Gauss’s law for magnetism: no magnetic monopoles'], ['Pole strength $q_m$', 'scalar, equal for the two poles; unit A m (= N T⁻¹); dimensions $[M^0LT^0A]$, that is $[LA]$'], ['Magnetic length', 'about 5/6 of the geometrical length; 1 gauss = 10⁻⁴ T']],
        ex: [
          ['At a place the Earth’s total field is 0.4 G and the dip is 30°. Find B<sub>H</sub> and B<sub>V</sub>.', '$B_H = B_E\\cos I = 0.4\\times\\cos 30^\\circ = 0.4\\times 0.866 = $ <b>0.346 G</b>.<br>$B_V = B_E\\sin I = 0.4\\times 0.5 = $ <b>0.2 G</b>.<br>Check: $\\tan I = 0.2/0.346 = 0.577$, so I = 30°.'],
          ['A bar magnet has a geometrical length of 18 cm and pole strength 25 A m. Find its magnetic length and its magnetic dipole moment.', 'Magnetic length = (5/6) × 18 = <b>15 cm</b> = 0.15 m.<br>$p_m = q_m\\times 2l = 25\\times 0.15 = $ <b>3.75 A m²</b>.'],
          ['A uniform field of 0.2 T passes through a flat coil of area 50 cm². The field makes 60° with the normal to the coil. Find the flux.', '$A = 50\\times 10^{-4} = 5\\times10^{-3}\\,\\text{m}^2$.<br>$\\Phi_B = BA\\cos\\theta = 0.2\\times 5\\times10^{-3}\\times\\cos 60^\\circ = $ <b>5 × 10⁻⁴ Wb</b>.']
        ],
        rules: [['The angle in the flux formula is between B and the normal to the area.', 'If the question gives the angle between B and the plane of the coil, use the complement: cos(90° − α) = sin α.'], ['Cutting a magnet halves the moment.', 'Cut along its length: pole strength halves, length stays. Cut across: length halves, pole strength stays. Either way p<sub>m</sub> becomes p<sub>m</sub>/2.']],
        hooks: [['D, I and H', 'Declination (horizontal angle), Inclination or dip (vertical angle), Horizontal component: the three numbers on a field map.'], ['Equator flat, pole straight down', 'Dip is 0° at the magnetic equator and 90° at the magnetic poles.']],
        mist: ['Drawing the dipole moment from N to S. It points from S to N inside the magnet.', 'Using the geometrical length instead of the magnetic length (5/6 of it) when the question asks for p<sub>m</sub>.', 'Saying the flux through a closed surface around a magnet is non-zero because a pole is inside: N and S always come together, so it is zero.', 'Writing the dimensions of pole strength as [MLTA]. The book prints $[M^0LT^0A]$: the zeros are powers, so it is $[LA]$, matching the unit A m. Some online copies lose the zeros.'],
        board: 'Part I asks the unit of flux or dipole moment, the dip at the equator or the effect of cutting a magnet. Part II asks you to define declination and dip or state Gauss’s law for magnetism. A 3-mark problem finds B<sub>H</sub>, B<sub>V</sub> and dip from given values.',
        ask: ['1 mark: unit of magnetic dipole moment', '1 mark: dip at the magnetic equator', '2 marks: define declination and dip', '2 marks: Gauss’s law for magnetism', '3 marks: find B<sub>E</sub> and I from B<sub>H</sub> and B<sub>V</sub>'],
        lab: 'fieldcalc'
      },
      {
        id: 'dipole', icon: '🧲', name: 'Coulomb’s law of magnetism and the field of a bar magnet', sec: '3.2, 3.2.1 and 3.2.2',
        idea: '<p><b>Coulomb’s inverse square law of magnetism</b>: the force between two magnetic poles is directly proportional to the product of their pole strengths and inversely proportional to the square of the distance between them: $\\vec F = k\\frac{q_{mA}q_{mB}}{r^2}\\hat r$, where in free space $k = \\frac{\\mu_0}{4\\pi} = 10^{-7}\\,\\text{H m}^{-1}$. Like poles repel and unlike poles attract.</p>' +
          '<p>Using this law for each pole of a bar magnet, and adding the two fields as vectors, gives the field at two special places. On the <b>axial line</b> (the line through both poles) the two fields lie along the axis and the field points along $\\vec p_m$. On the <b>equatorial line</b> (the perpendicular bisector of the magnet) the components across the axis cancel and the field points opposite to $\\vec p_m$.</p>' +
          '<p>For a short magnet ($r \\gg l$) both fields fall off as $1/r^3$, and the axial field is <b>twice</b> the equatorial field at the same distance. This is why a compass deflects more when a short magnet is placed end-on than when it is placed broadside-on at the same distance.</p>',
        fig: FIG_DIPOLE, cap: 'Bar magnet NS of length 2l with centre O. At the axial point C the fields of the poles add along the axis. At the equatorial point P the sin θ parts cancel and the cos θ parts add, opposite to p<sub>m</sub>.',
        f: [['$F = \\frac{\\mu_0}{4\\pi}\\frac{q_{mA}q_{mB}}{r^2}$', 'Coulomb’s law of magnetism; $\\frac{\\mu_0}{4\\pi} = 10^{-7}\\,\\text{H m}^{-1}$'], ['$B_{axial} = \\frac{\\mu_0}{4\\pi}\\frac{2rp_m}{(r^2-l^2)^2}$', 'exact field on the axial line, along $\\vec p_m$'], ['$B_{axial} = \\frac{\\mu_0}{4\\pi}\\frac{2p_m}{r^3}$', 'short magnet, $r \\gg l$'], ['$B_{eq} = \\frac{\\mu_0}{4\\pi}\\frac{p_m}{(r^2+l^2)^{3/2}}$', 'exact field on the equatorial line, opposite to $\\vec p_m$'], ['$\\vec B_{eq} = -\\frac{\\mu_0}{4\\pi}\\frac{\\vec p_m}{r^3}$', 'short magnet'], ['$B_{axial} = 2B_{eq}$', 'same r, short magnet; directions opposite']],
        der: [
          { h: 'Magnetic field at a point on the axial line of a bar magnet', fig: FIG_DIPOLE, steps: [
            'Let NS be a bar magnet of pole strength $q_m$ and length 2l, with centre O. Let C be a point on the axial line at distance r from O. Place a unit north pole at C.',
            'Distance of C from N is (r − l). Field due to N (away from N, along $\\hat i$): $\\vec B_N = \\frac{\\mu_0}{4\\pi}\\frac{q_m}{(r-l)^2}\\hat i$.',
            'Distance of C from S is (r + l). Field due to S (towards S): $\\vec B_S = -\\frac{\\mu_0}{4\\pi}\\frac{q_m}{(r+l)^2}\\hat i$.',
            'Both lie along the axis, so the net field is $\\vec B = \\vec B_N + \\vec B_S = \\frac{\\mu_0 q_m}{4\\pi}\\left[\\frac{1}{(r-l)^2} - \\frac{1}{(r+l)^2}\\right]\\hat i$.',
            'Simplify the bracket: $\\frac{(r+l)^2 - (r-l)^2}{(r^2-l^2)^2} = \\frac{4rl}{(r^2-l^2)^2}$. So $\\vec B = \\frac{\\mu_0}{4\\pi}\\frac{2r\\,q_m(2l)}{(r^2-l^2)^2}\\hat i$.',
            'With $p_m = q_m(2l)$: $\\vec B_{axial} = \\frac{\\mu_0}{4\\pi}\\frac{2rp_m}{(r^2-l^2)^2}\\hat i$.',
            'For a short magnet, $r \\gg l$, so $(r^2-l^2)^2 \\approx r^4$ and $\\vec B_{axial} = \\frac{\\mu_0}{4\\pi}\\frac{2\\vec p_m}{r^3}$.'
          ], res: '$\\vec B_{axial} = \\frac{\\mu_0}{4\\pi}\\frac{2\\vec p_m}{r^3}$, directed from S to N along the axis (along $\\vec p_m$).' },
          { h: 'Magnetic field at a point on the equatorial line of a bar magnet', steps: [
            'Let C be a point on the equatorial line at distance r from the centre O of the magnet NS. The distance of C from each pole is $r\' = \\sqrt{r^2 + l^2}$. Let θ be the angle that NC (and SC) makes with the axis.',
            'Magnitudes are equal: $B_N = B_S = \\frac{\\mu_0}{4\\pi}\\frac{q_m}{r^2 + l^2}$. $\\vec B_N$ points away from N and $\\vec B_S$ points towards S.',
            'Resolve: $\\vec B_N = -B_N\\cos\\theta\\,\\hat i + B_N\\sin\\theta\\,\\hat j$ and $\\vec B_S = -B_S\\cos\\theta\\,\\hat i - B_S\\sin\\theta\\,\\hat j$.',
            'The $\\hat j$ (sin θ) components are equal and opposite and cancel. The $\\hat i$ (cos θ) components add: $\\vec B = -\\frac{2\\mu_0}{4\\pi}\\frac{q_m}{r^2+l^2}\\cos\\theta\\,\\hat i$.',
            'From the right triangle NOC, $\\cos\\theta = \\frac{l}{\\sqrt{r^2+l^2}}$. So $\\vec B = -\\frac{\\mu_0}{4\\pi}\\frac{q_m(2l)}{(r^2+l^2)^{3/2}}\\hat i = -\\frac{\\mu_0}{4\\pi}\\frac{p_m}{(r^2+l^2)^{3/2}}\\hat i$.',
            'For a short magnet, $r \\gg l$: $\\vec B_{eq} = -\\frac{\\mu_0}{4\\pi}\\frac{\\vec p_m}{r^3}$.',
            'Comparing with the axial result at the same r: $B_{axial} = 2B_{eq}$, and the two point in opposite directions.'
          ], res: '$\\vec B_{eq} = -\\frac{\\mu_0}{4\\pi}\\frac{\\vec p_m}{r^3}$: half the axial value, directed from N to S (opposite to $\\vec p_m$).' }
        ],
        ex: [
          ['Two like magnetic poles of strengths 20 A m and 40 A m are 5 cm apart in air. Find the force between them.', '$F = \\frac{\\mu_0}{4\\pi}\\frac{q_{mA}q_{mB}}{r^2} = 10^{-7}\\times\\frac{20\\times40}{(0.05)^2}$<br>$= 10^{-7}\\times\\frac{800}{0.0025} = $ <b>3.2 × 10⁻² N</b>, repulsive (like poles).'],
          ['A short bar magnet has p<sub>m</sub> = 1.2 A m². Find the field at 20 cm from its centre (a) on the axial line (b) on the equatorial line.', '(a) $B_{axial} = 10^{-7}\\times\\frac{2\\times1.2}{(0.2)^3} = 10^{-7}\\times\\frac{2.4}{0.008} = $ <b>3 × 10⁻⁵ T</b>, along $\\vec p_m$ (S to N).<br>(b) $B_{eq} = 10^{-7}\\times\\frac{1.2}{0.008} = $ <b>1.5 × 10⁻⁵ T</b>, opposite to $\\vec p_m$.'],
          ['A bar magnet of magnetic length 10 cm has p<sub>m</sub> = 2 A m². Find the field on its axis 15 cm from the centre, using the exact formula, and compare with the short-magnet value.', 'l = 0.05 m, r = 0.15 m. $r^2 - l^2 = 0.0225 - 0.0025 = 0.02\\,\\text{m}^2$.<br>$B = 10^{-7}\\times\\frac{2\\times0.15\\times2}{(0.02)^2} = 10^{-7}\\times\\frac{0.6}{0.0004} = $ <b>1.5 × 10⁻⁴ T</b>.<br>Short-magnet formula: $10^{-7}\\times\\frac{4}{(0.15)^3} = 1.19\\times10^{-4}$ T. The magnet is not short compared with 15 cm, so the approximation is about 21% low.']
        ],
        rules: [['Use $\\frac{\\mu_0}{4\\pi} = 10^{-7}$ directly.', 'Do not multiply by 4π again: the 4π is already cancelled in this constant.'], ['Short magnet means r much larger than l.', 'If the magnet length is comparable with r, use the exact $(r^2 - l^2)^2$ or $(r^2 + l^2)^{3/2}$ forms.']],
        hooks: [['Axial is twice', '“End-on is double, broadside is single”: on the axis $2p_m/r^3$, on the equator $p_m/r^3$.'], ['Minus on the equator', 'The equatorial field runs N to S, against $\\vec p_m$: that is the minus sign.']],
        mist: ['Writing $(r^2+l^2)^2$ in the equatorial formula. The power is 3/2.', 'Forgetting that the equatorial field is opposite to the dipole moment.', 'Converting centimetres to metres only in the numerator.'],
        board: 'The axial and equatorial field derivations are favourite 5-mark questions (often “derive the field at a point on the axial line”). Part I asks the ratio of axial to equatorial fields; Part III asks short-magnet numericals.',
        ask: ['1 mark: ratio of axial and equatorial fields', '2 marks: state Coulomb’s law of magnetism', '3 marks: field of a short magnet on both lines', '5 marks: derive the field on the axial line', '5 marks: derive the field on the equatorial line'],
        lab: 'fieldcalc'
      },
      {
        id: 'torque', icon: '🔄', name: 'Torque and potential energy of a bar magnet', sec: '3.3 and 3.3.1',
        idea: '<p>Place a bar magnet in a <b>uniform</b> field $\\vec B$ at an angle θ to it. The north pole feels $q_m\\vec B$ and the south pole $-q_m\\vec B$. These are equal and opposite, so the <b>net force is zero</b> and the magnet does not move as a whole. But the forces act along different lines and form a <b>couple</b>, which turns the magnet to line up with the field.</p>' +
          '<p>The torque is $\\vec\\tau = \\vec p_m\\times\\vec B$, of magnitude $p_m B\\sin\\theta$. It is maximum ($p_m B$) when the magnet is at right angles to the field and zero when it is parallel or anti-parallel. A freely suspended magnet in the laboratory only turns, because the Earth’s field is uniform over that small region; in a non-uniform field it would feel both a net force and a torque.</p>' +
          '<p>Work must be done to turn the magnet against this torque, and it is stored as <b>potential energy</b>. Taking the energy as zero when the magnet is at 90° to the field, $U = -\\vec p_m\\cdot\\vec B = -p_m B\\cos\\theta$. The energy is least ($-p_m B$, stable equilibrium) when the magnet is parallel to the field and greatest ($+p_m B$, unstable equilibrium) when it is anti-parallel.</p>',
        fig: FIG_TORQUE, cap: 'Forces q<sub>m</sub> B on N and −q<sub>m</sub> B on S form a couple; θ is the angle between p<sub>m</sub> and B.',
        f: [['$\\vec F_N = q_m\\vec B$, $\\vec F_S = -q_m\\vec B$', 'forces on the poles; net force zero in a uniform field'], ['$\\vec\\tau = \\vec p_m\\times\\vec B$', 'torque on a dipole; $\\tau = p_m B\\sin\\theta$, unit N m'], ['$U = -p_m B(\\cos\\theta - \\cos\\theta\')$', 'work done turning from θ′ to θ'], ['$U = -\\vec p_m\\cdot\\vec B = -p_m B\\cos\\theta$', 'potential energy with $U = 0$ at θ = 90°'], ['θ = 0°: $U = -p_m B$; θ = 180°: $U = +p_m B$', 'stable and unstable equilibrium'], ['$W_{0\\to180} = 2p_m B$', 'work needed to turn from parallel to anti-parallel']],
        der: [
          { h: 'Torque on a bar magnet in a uniform magnetic field', fig: FIG_TORQUE, steps: [
            'Consider a bar magnet NS of pole strength $q_m$ and length 2l in a uniform field $\\vec B$, its axis making an angle θ with the field. O is the centre.',
            'Force on the north pole: $\\vec F_N = q_m\\vec B$ (along B). Force on the south pole: $\\vec F_S = -q_m\\vec B$ (against B).',
            'Net force $\\vec F_N + \\vec F_S = 0$, so there is no translation. The two forces form a couple about O.',
            'Torque about O: $\\vec\\tau = \\vec{ON}\\times\\vec F_N + \\vec{OS}\\times\\vec F_S$. Each term has magnitude $l\\,q_mB\\sin\\theta$ and both turn the magnet the same way.',
            'So $\\tau = 2l\\,q_mB\\sin\\theta = p_m B\\sin\\theta$, since $p_m = q_m(2l)$.',
            'In vector form $\\vec\\tau = \\vec p_m\\times\\vec B$; the torque tends to align $\\vec p_m$ with $\\vec B$.'
          ], res: '$\\vec\\tau = \\vec p_m\\times\\vec B$, $\\tau = p_m B\\sin\\theta$: maximum $p_m B$ at 90°, zero at 0° and 180°.' },
          { h: 'Potential energy of a bar magnet in a uniform magnetic field', steps: [
            'At angle θ the magnetic torque on the magnet is $\\tau = p_m B\\sin\\theta$. To turn the magnet slowly (no angular acceleration) an equal and opposite external torque is applied.',
            'Work done by the external torque in turning through a small angle dθ: $dW = \\tau\\,d\\theta = p_m B\\sin\\theta\\,d\\theta$.',
            'Total work in turning from θ′ to θ: $W = \\int_{\\theta\'}^{\\theta}p_m B\\sin\\theta\\,d\\theta = -p_m B(\\cos\\theta - \\cos\\theta\')$.',
            'This work is stored as potential energy: $U = -p_m B(\\cos\\theta - \\cos\\theta\')$.',
            'Choose the reference θ′ = 90° (cos 90° = 0): $U = -p_m B\\cos\\theta = -\\vec p_m\\cdot\\vec B$.',
            'Cases: θ = 0° gives $U = -p_m B$ (minimum, stable); θ = 180° gives $U = +p_m B$ (maximum, unstable).'
          ], res: '$U = -\\vec p_m\\cdot\\vec B = -p_m B\\cos\\theta$.' }
        ],
        ex: [
          ['A bar magnet of moment 2.5 A m² is placed in a uniform field of 0.04 T at 30° to the field. Find the torque on it.', '$\\tau = p_m B\\sin\\theta = 2.5\\times0.04\\times\\sin30^\\circ = 0.1\\times0.5 = $ <b>0.05 N m</b>.'],
          ['For the same magnet and field, find (a) its potential energy at 60° (b) the work needed to turn it from the parallel to the anti-parallel position.', '(a) $U = -p_m B\\cos\\theta = -0.1\\times\\cos60^\\circ = $ <b>−0.05 J</b>.<br>(b) $W = U_{180} - U_0 = (+p_m B) - (-p_m B) = 2p_m B = 2\\times0.1 = $ <b>0.2 J</b>.'],
          ['A magnet in a field of 0.02 T feels a maximum torque of 0.06 N m. Find its magnetic moment.', 'Maximum torque at 90°: $\\tau_{max} = p_m B$.<br>$p_m = \\frac{\\tau_{max}}{B} = \\frac{0.06}{0.02} = $ <b>3 A m²</b>.']
        ],
        rules: [['θ is the angle between p<sub>m</sub> and B.', 'Not the angle between the magnet and a line perpendicular to B: read the question carefully.'], ['Uniform field: only torque. Non-uniform field: torque and a net force.', 'That is why a magnet near another magnet’s pole is also pulled bodily.']],
        hooks: [['Torque likes sin, energy likes minus cos', '$\\tau = p_m B\\sin\\theta$; $U = -p_m B\\cos\\theta$.'], ['Lined up is lowest', 'Parallel to B: lowest energy, stable. Anti-parallel: highest, unstable.']],
        mist: ['Saying the magnet has no energy at θ = 0. It has the minimum energy, −p<sub>m</sub> B.', 'Writing W = p<sub>m</sub> B for turning from 0° to 180°. It is 2p<sub>m</sub>B.', 'Concluding that zero net force means zero torque.'],
        board: 'Part II asks the torque on a magnet or why a suspended magnet only rotates. The potential energy derivation is a 3-mark question; the torque derivation appears in 3-mark and 5-mark questions, often with a figure.',
        ask: ['1 mark: unit of torque on a dipole', '2 marks: why a freely suspended magnet does not translate', '3 marks: derive the potential energy U = −p<sub>m</sub> · B', '3 marks: torque on a bar magnet with a diagram', '2 marks: work to turn a magnet through 180°'],
        lab: 'fieldcalc'
      },
      {
        id: 'materials', icon: '🧪', name: 'Magnetic properties, magnetic materials and hysteresis', sec: '3.4, 3.5 and 3.6',
        idea: '<p>When a material is placed in an external field it becomes magnetised. The <b>magnetising field</b> $\\vec H$ (unit A m⁻¹) is the field that magnetises the material. The <b>intensity of magnetisation</b> $\\vec M$ is the net dipole moment per unit volume, $\\vec M = \\vec p_m/V$, also in A m⁻¹. The total field inside is $\\vec B = \\mu_0(\\vec H + \\vec M)$. The <b>magnetic susceptibility</b> $\\chi_m = M/H$ tells how easily a material is magnetised, and the <b>relative permeability</b> $\\mu_r = \\mu/\\mu_0$ compares its permeability with that of free space. Both have no unit, and $\\chi_m = \\mu_r - 1$.</p>' +
          '<p><b>Diamagnetic</b> materials (bismuth, copper, water) have small negative χ and $\\mu_r$ slightly less than 1; they are repelled from strong fields, field lines are pushed out, and χ hardly depends on temperature. A superconductor is a perfect diamagnet: it expels all field lines (the <b>Meissner effect</b>). <b>Paramagnetic</b> materials (aluminium, platinum, chromium, oxygen) have small positive χ, $\\mu_r$ slightly more than 1, and obey <b>Curie’s law</b> $\\chi_m = C/T$. <b>Ferromagnetic</b> materials (iron, nickel, cobalt) have large positive χ and large $\\mu_r$ because of <b>domains</b>; above the <b>Curie temperature</b> $T_C$ they become paramagnetic and obey the <b>Curie–Weiss law</b> $\\chi_m = C/(T - T_C)$.</p>' +
          '<p><b>Hysteresis</b> means lagging behind: in a ferromagnet, B lags behind H as H is taken round a cycle. The B–H loop shows the <b>retentivity (remanence)</b>, the B left when H is brought back to zero, and the <b>coercivity</b>, the reverse H needed to bring B to zero. The <b>area of the loop</b> is the energy lost as heat per unit volume per cycle. <b>Soft</b> materials (soft iron, mumetal, stalloy) have thin loops, low retentivity and coercivity and small loss: use them for transformer cores and electromagnets. <b>Hard</b> materials (carbon steel, alnico, lodestone) have fat loops with high retentivity and coercivity: use them for permanent magnets.</p>',
        fig: FIG_HYST, cap: 'Hysteresis loop. AC: first magnetisation to saturation; CDEF and FGKC: one full cycle. AD is the retentivity and AE the coercivity.',
        f: [['$\\vec M = \\frac{\\vec p_m}{V}$', 'intensity of magnetisation; unit A m⁻¹'], ['$\\vec B = \\mu_0(\\vec H + \\vec M)$', 'total field inside the material'], ['$\\chi_m = \\frac{M}{H}$', 'magnetic susceptibility, no unit'], ['$\\mu_r = \\frac{\\mu}{\\mu_0}$, $\\mu = \\mu_0\\mu_r$', 'relative permeability, no unit; $B = \\mu H$'], ['$\\chi_m = \\mu_r - 1$', 'link between susceptibility and permeability'], ['$\\chi_m = \\frac{C}{T}$', 'Curie’s law (paramagnets); C is the Curie constant, T in kelvin'], ['$\\chi_m = \\frac{C}{T - T_C}$', 'Curie–Weiss law (ferromagnet above $T_C$)'], ['Loop area', 'hysteresis loss per unit volume per cycle']],
        der: [
          { h: 'Relation between susceptibility and relative permeability', steps: [
            'The total field inside a magnetised material is $B = \\mu_0(H + M)$.',
            'Using $M = \\chi_m H$: $B = \\mu_0(H + \\chi_m H) = \\mu_0(1 + \\chi_m)H$.',
            'But also $B = \\mu H = \\mu_0\\mu_r H$.',
            'Comparing the two: $\\mu_0\\mu_r H = \\mu_0(1 + \\chi_m)H$, so $\\mu_r = 1 + \\chi_m$.'
          ], res: '$\\chi_m = \\mu_r - 1$' }
        ],
        ex: [
          ['An iron bar of mass 150 g has a magnetic moment of 3 A m². The density of iron is 7.5 g cm⁻³. Find the intensity of magnetisation.', 'Volume $V = \\frac{m}{\\rho} = \\frac{150}{7.5} = 20\\,\\text{cm}^3 = 2\\times10^{-5}\\,\\text{m}^3$.<br>$M = \\frac{p_m}{V} = \\frac{3}{2\\times10^{-5}} = $ <b>1.5 × 10⁵ A m⁻¹</b>.'],
          ['A specimen in a magnetising field of 1500 A m⁻¹ acquires M = 6 × 10⁵ A m⁻¹. Find χ, μr and B inside it. What kind of material is it?', '$\\chi_m = \\frac{M}{H} = \\frac{6\\times10^5}{1500} = $ <b>400</b>.<br>$\\mu_r = 1 + \\chi_m = $ <b>401</b>.<br>$B = \\mu_0(H + M) = 4\\pi\\times10^{-7}\\times(1500 + 600000) = 4\\pi\\times10^{-7}\\times601500 = $ <b>0.756 T</b>.<br>Large positive χ: <b>ferromagnetic</b>.'],
          ['A paramagnetic salt has χ = 3.6 × 10⁻⁴ at 300 K. Find its susceptibility at 200 K.', 'Curie’s law: $\\chi \\propto \\frac{1}{T}$, so $\\frac{\\chi_2}{\\chi_1} = \\frac{T_1}{T_2}$.<br>$\\chi_2 = 3.6\\times10^{-4}\\times\\frac{300}{200} = $ <b>5.4 × 10⁻⁴</b>.']
        ],
        rules: [['The sign of χ decides the class.', 'Negative: diamagnetic. Small positive: paramagnetic. Large positive: ferromagnetic.'], ['Curie’s law is for paramagnets; Curie–Weiss is for a ferromagnet above $T_C$.', 'Diamagnetic χ hardly changes with temperature at all.']],
        hooks: [['Dia: dislikes the field', 'Diamagnets move from strong to weak field; para and ferro move from weak to strong.'], ['Soft for switching, hard for holding', 'Soft iron in transformers and electromagnets; steel and alnico in permanent magnets.']],
        mist: ['Giving M or H the unit tesla. Both are in A m⁻¹; only B is in tesla.', 'Saying a superconductor is strongly paramagnetic. It is a perfect diamagnet (χ = −1).', 'Calling the B axis value at H = 0 the coercivity. That is retentivity; coercivity is on the H axis.'],
        board: 'Part I asks the sign of χ for a class, the unit of M or the Meissner effect. Part II asks Curie’s law, define retentivity or coercivity, or χ = μr − 1. Part III asks the properties of dia, para and ferro materials or soft versus hard materials; Part IV may ask hysteresis with the loop.',
        ask: ['1 mark: unit of intensity of magnetisation', '2 marks: show χ = μr − 1', '2 marks: state Curie’s law', '3 marks: compare dia, para and ferro materials', '3 marks: hysteresis loop; soft versus hard materials'],
        lab: 'matsort'
      },
      {
        id: 'biot', icon: '⚡', name: 'Oersted, Biot–Savart law and the field of a straight conductor', sec: '3.7 (3.7.1 to 3.7.4), 3.8, 3.8.1 and 3.8.2',
        idea: '<p><b>Oersted’s experiment</b> (1820): a compass needle placed below a wire is deflected when a current flows, and the deflection reverses when the current reverses. A current produces a magnetic field. Around a long straight conductor the field lines are <b>concentric circles</b> in planes perpendicular to the wire, getting weaker with distance.</p>' +
          '<p>Two rules give the direction. <b>Right-hand thumb rule</b>: hold the conductor in the right hand with the thumb along the current; the curled fingers give the field. <b>Maxwell’s right-hand cork screw rule</b>: if a right-handed screw advances along the current, its direction of rotation gives the field.</p>' +
          '<p>The <b>Biot–Savart law</b> gives the field of a small current element $I\\,d\\vec l$ at a point at distance r: $d\\vec B = \\frac{\\mu_0}{4\\pi}\\frac{I\\,d\\vec l\\times\\hat r}{r^2}$, of magnitude $\\frac{\\mu_0}{4\\pi}\\frac{I\\,dl\\sin\\theta}{r^2}$. The field is zero at points on the line of the element (θ = 0) and largest at right angles to it (θ = 90°). Like Coulomb’s law it is an inverse-square law and linear in its source, but the field depends on angle and its source is a vector element.</p>' +
          '<p>Adding the contributions of all elements of a straight wire gives $B = \\frac{\\mu_0 I}{4\\pi a}(\\sin\\phi_1 + \\sin\\phi_2)$ at perpendicular distance a. For an infinitely long wire both angles are 90°, so $B = \\frac{\\mu_0 I}{2\\pi a}$.</p>',
        fig: FIG_WIRE, cap: 'Long straight conductor YY′ with current I; P is at perpendicular distance a. The element dl at distance r makes angle θ with r; φ₁ and φ₂ are the angles the ends make at P.',
        f: [['$d\\vec B = \\frac{\\mu_0}{4\\pi}\\frac{I\\,d\\vec l\\times\\hat r}{r^2}$', 'Biot–Savart law for a current element'], ['$dB = \\frac{\\mu_0}{4\\pi}\\frac{I\\,dl\\sin\\theta}{r^2}$', 'magnitude; zero along the wire, largest at 90°'], ['$B = \\frac{\\mu_0 I}{4\\pi a}(\\sin\\phi_1 + \\sin\\phi_2)$', 'finite straight conductor'], ['$B = \\frac{\\mu_0 I}{2\\pi a}$', 'infinitely long straight conductor'], ['$\\mu_0 = 4\\pi\\times10^{-7}\\,\\text{H m}^{-1}$', 'permeability of free space; $\\frac{\\mu_0}{2\\pi} = 2\\times10^{-7}$'], ['Right-hand thumb rule', 'thumb along I, fingers curl along B']],
        der: [
          { h: 'Magnetic field due to a long straight current-carrying conductor (Biot–Savart law)', fig: FIG_WIRE, steps: [
            'Let YY′ be a long straight conductor carrying current I, and P a point at perpendicular distance a from it (OP = a, O on the wire). Take a small element dl (AB) of the wire at distance r from P, making an angle θ with the line joining it to P.',
            'By the Biot–Savart law, the field at P due to dl is $dB = \\frac{\\mu_0}{4\\pi}\\frac{I\\,dl\\sin\\theta}{r^2}$, directed into the page (perpendicular to the plane of the wire and P) for every element.',
            'Draw AC perpendicular to BP. Then $AC = dl\\sin\\theta$. If dφ is the small angle APB, $AC = r\\,d\\phi$. So $dl\\sin\\theta = r\\,d\\phi$.',
            'Let φ be the angle between AP and OP. Then $\\cos\\phi = a/r$, so $r = \\frac{a}{\\cos\\phi}$.',
            'Substitute: $dB = \\frac{\\mu_0 I}{4\\pi}\\frac{r\\,d\\phi}{r^2} = \\frac{\\mu_0 I}{4\\pi}\\frac{d\\phi}{r} = \\frac{\\mu_0 I}{4\\pi a}\\cos\\phi\\,d\\phi$.',
            'All elements give fields in the same direction, so integrate from $-\\phi_1$ to $\\phi_2$: $B = \\frac{\\mu_0 I}{4\\pi a}\\int_{-\\phi_1}^{\\phi_2}\\cos\\phi\\,d\\phi = \\frac{\\mu_0 I}{4\\pi a}(\\sin\\phi_1 + \\sin\\phi_2)$.',
            'For an infinitely long conductor, $\\phi_1 = \\phi_2 = 90^\\circ$: $B = \\frac{\\mu_0 I}{4\\pi a}\\times 2 = \\frac{\\mu_0 I}{2\\pi a}$.'
          ], res: '$B = \\frac{\\mu_0 I}{2\\pi a}$ for an infinitely long wire, its direction given by the right-hand thumb rule.' }
        ],
        ex: [
          ['A long straight wire carries 5 A. Find the magnetic field 10 cm from it.', '$B = \\frac{\\mu_0 I}{2\\pi a} = \\frac{4\\pi\\times10^{-7}\\times5}{2\\pi\\times0.1} = 2\\times10^{-7}\\times\\frac{5}{0.1} = $ <b>1 × 10⁻⁵ T</b>.'],
          ['A straight wire 20 cm long carries 4 A. Find the field at a point 10 cm from its midpoint, on its perpendicular bisector.', 'Each half is 10 cm long and a = 10 cm, so $\\phi_1 = \\phi_2 = 45^\\circ$.<br>$B = \\frac{\\mu_0 I}{4\\pi a}(\\sin\\phi_1 + \\sin\\phi_2) = 10^{-7}\\times\\frac{4}{0.1}\\times(0.707 + 0.707)$<br>$= 4\\times10^{-6}\\times1.414 = $ <b>5.66 × 10⁻⁶ T</b>.'],
          ['A current element of length 1 cm carrying 2 A lies at the origin along +x. Find the field it produces at a point 0.5 m away on the +y axis.', 'θ = 90° between $d\\vec l$ and $\\hat r$.<br>$dB = \\frac{\\mu_0}{4\\pi}\\frac{I\\,dl\\sin\\theta}{r^2} = 10^{-7}\\times\\frac{2\\times0.01\\times1}{(0.5)^2} = $ <b>8 × 10⁻⁹ T</b>.<br>Direction: $\\hat i\\times\\hat j = \\hat k$, along +z.']
        ],
        rules: [['$\\frac{\\mu_0}{2\\pi} = 2\\times10^{-7}$ makes the long-wire field quick.', 'For a finite wire use the sin φ form; the long-wire formula overestimates the field.'], ['No field on the line of the wire’s own element.', 'A point on the extended line of a straight wire gets zero field from it (θ = 0).']],
        hooks: [['Thumb is current, fingers are field', 'Grab the wire with your right hand.'], ['Cork screw', 'Screw moves forward with the current; it turns the way the field circles.']],
        mist: ['Using $\\mu_0 I/2\\pi a$ for a short wire.', 'Measuring a from the end of the wire instead of along the perpendicular.', 'Drawing the field lines of a straight wire as radial lines. They are circles.'],
        board: 'Part I asks the field pattern of a straight wire, the right-hand rule or the value of μ₀. Part II asks to state the Biot–Savart law or Oersted’s experiment. The long-wire derivation is a frequent 5-mark question; numericals use B = μ₀I/2πa.',
        ask: ['1 mark: shape of field lines round a straight wire', '2 marks: state the Biot–Savart law', '2 marks: right-hand thumb rule and cork screw rule', '3 marks: compare Biot–Savart law and Coulomb’s law', '5 marks: field due to a long straight conductor'],
        lab: 'fieldcalc'
      },
      {
        id: 'coil', icon: '⭕', name: 'Circular coil, tangent galvanometer and the current loop as a dipole', sec: '3.8.3, 3.8.4, 3.8.5 and 3.8.6',
        idea: '<p>On the axis of a circular coil of N turns, radius R and current I, the Biot–Savart contributions of opposite elements have their components across the axis cancelling, while the components along the axis add. The field is $B = \\frac{\\mu_0 NIR^2}{2(R^2+z^2)^{3/2}}$ at distance z from the centre, and $B = \\frac{\\mu_0 NI}{2R}$ at the centre. Near the centre the field is nearly uniform.</p>' +
          '<p><b>Tangent law</b>: a freely suspended magnetic needle placed in two uniform fields at right angles, $B$ and $B_H$, rests along their resultant, at angle θ to $B_H$, with $B = B_H\\tan\\theta$. The <b>tangent galvanometer</b> uses this. A copper coil of several turns on a non-magnetic frame is set in the magnetic meridian, with a compass box at its centre. Current makes the coil’s field $\\frac{\\mu_0 NI}{2R}$ perpendicular to $B_H$; the needle deflects by θ, so $B_H = \\frac{\\mu_0 N}{2R}\\frac{I}{\\tan\\theta}$. A mirror under the aluminium pointer removes parallax.</p>' +
          '<p>Far from the coil ($z \\gg R$) its axial field becomes $\\frac{\\mu_0}{4\\pi}\\frac{2IA}{z^3}$, exactly the form of a bar magnet’s axial field. So a <b>current loop is a magnetic dipole</b> of moment $p_m = IA$, directed by the right-hand rule. An electron going round a nucleus is such a loop: its orbital moment is $\\vec\\mu_L = -\\frac{e}{2m}\\vec L$, opposite to its angular momentum. With Bohr’s rule $L = \\frac{nh}{2\\pi}$, the smallest moment is the <b>Bohr magneton</b> $\\mu_B = \\frac{eh}{4\\pi m} = 9.27\\times10^{-24}\\,\\text{A m}^2$.</p>',
        fig: FIG_COIL, cap: 'Coil of radius R with centre O; P on the axis at distance z. Fields from diametrically opposite elements at C and D: the parts across the axis cancel and the parts along the axis add.',
        f: [['$B = \\frac{\\mu_0 NIR^2}{2(R^2+z^2)^{3/2}}$', 'on the axis of a circular coil'], ['$B = \\frac{\\mu_0 NI}{2R}$', 'at the centre of the coil'], ['$B = B_H\\tan\\theta$', 'tangent law'], ['$B_H = \\frac{\\mu_0 N}{2R}\\frac{I}{\\tan\\theta}$, $I = \\frac{2RB_H}{\\mu_0 N}\\tan\\theta$', 'tangent galvanometer'], ['$p_m = IA$ (N turns: $NIA$)', 'magnetic moment of a current loop; unit A m²'], ['$\\vec\\mu_L = -\\frac{e}{2m}\\vec L$', 'orbital magnetic moment of an electron; $\\frac{e}{2m} = 8.78\\times10^{10}\\,\\text{C kg}^{-1}$ is the gyromagnetic ratio'], ['$\\mu_B = \\frac{eh}{4\\pi m} = 9.27\\times10^{-24}\\,\\text{A m}^2$', 'Bohr magneton']],
        der: [
          { h: 'Magnetic field on the axis of a current-carrying circular coil', fig: FIG_COIL, steps: [
            'Consider a circular coil of radius R and centre O carrying current I. P is a point on its axis at distance z from O. Take two elements dl at C and D, diametrically opposite. Each is at distance $r = \\sqrt{R^2 + z^2}$ from P.',
            'The element is perpendicular to the line joining it to P (θ = 90°), so by the Biot–Savart law $dB = \\frac{\\mu_0}{4\\pi}\\frac{I\\,dl}{r^2} = \\frac{\\mu_0}{4\\pi}\\frac{I\\,dl}{R^2 + z^2}$.',
            'Resolve each dB into $dB\\cos\\phi$ perpendicular to the axis and $dB\\sin\\phi$ along the axis, where φ is the angle between CP and the axis. The perpendicular components of C and D are equal and opposite and cancel; the axial components add.',
            'So only the axial parts survive: $B = \\int dB\\sin\\phi$, with $\\sin\\phi = \\frac{R}{\\sqrt{R^2+z^2}}$ from the triangle OCP.',
            '$B = \\frac{\\mu_0 I}{4\\pi}\\frac{R}{(R^2+z^2)^{3/2}}\\int dl = \\frac{\\mu_0 I}{4\\pi}\\frac{R}{(R^2+z^2)^{3/2}}\\times2\\pi R = \\frac{\\mu_0 IR^2}{2(R^2+z^2)^{3/2}}$.',
            'For a coil of N turns: $B = \\frac{\\mu_0 NIR^2}{2(R^2+z^2)^{3/2}}$, along the axis (direction by the right-hand rule).',
            'At the centre, z = 0: $B = \\frac{\\mu_0 NI}{2R}$.'
          ], res: '$B = \\frac{\\mu_0 NIR^2}{2(R^2+z^2)^{3/2}}$; at the centre $B = \\frac{\\mu_0 NI}{2R}$.' },
          { h: 'Tangent law and the tangent galvanometer (finding B<sub>H</sub>)', fig: FIG_TAN, steps: [
            'Tangent law: a magnetic needle free to turn in a horizontal plane, placed in two uniform fields B and $B_H$ at right angles, rests along their resultant. If θ is its angle with $B_H$, then $\\tan\\theta = \\frac{B}{B_H}$, so $B = B_H\\tan\\theta$.',
            'Set the coil of the tangent galvanometer in the magnetic meridian (plane of the coil along the needle) and adjust the pointer to read 0°–0°. With no current the needle lies along $B_H$.',
            'When current I flows, the coil produces at its centre $B = \\frac{\\mu_0 NI}{2R}$, perpendicular to its plane, so perpendicular to $B_H$. The needle deflects through θ.',
            'By the tangent law, $\\frac{\\mu_0 NI}{2R} = B_H\\tan\\theta$.',
            'Rearranging: $B_H = \\frac{\\mu_0 N}{2R}\\frac{I}{\\tan\\theta}$. Measuring I, θ, N and R gives $B_H$ (or, with $B_H$ known, the current).'
          ], res: '$B_H = \\frac{\\mu_0 N}{2R}\\frac{I}{\\tan\\theta}$' },
          { h: 'A current loop behaves as a magnetic dipole', steps: [
            'The field on the axis of a single loop is $B = \\frac{\\mu_0 IR^2}{2(R^2+z^2)^{3/2}}$.',
            'At a large distance, $z \\gg R$, so $R^2 + z^2 \\approx z^2$ and $B = \\frac{\\mu_0 IR^2}{2z^3}$.',
            'Multiply and divide by π: $B = \\frac{\\mu_0 I\\pi R^2}{2\\pi z^3} = \\frac{\\mu_0}{4\\pi}\\frac{2IA}{z^3}$, where $A = \\pi R^2$ is the area of the loop.',
            'Compare with the axial field of a short bar magnet, $B = \\frac{\\mu_0}{4\\pi}\\frac{2p_m}{z^3}$: they are identical if $p_m = IA$.',
            'So the loop is a magnetic dipole of moment $\\vec p_m = I\\vec A$; curl the right-hand fingers along the current and the thumb gives its direction.'
          ], res: '$p_m = IA$ (for N turns, NIA).' },
          { h: 'Magnetic dipole moment of a revolving electron (Bohr magneton)', fig: FIG_ORB, steps: [
            'An electron of charge −e and mass m moves in a circular orbit of radius R with speed v. It is a current loop: $\\mu_L = IA$, with $A = \\pi R^2$.',
            'Time period $T = \\frac{2\\pi R}{v}$, so the current is $I = \\frac{-e}{T} = -\\frac{ev}{2\\pi R}$.',
            'Hence $\\mu_L = -\\frac{ev}{2\\pi R}\\times\\pi R^2 = -\\frac{evR}{2}$.',
            'The orbital angular momentum is $L = mvR$. Dividing, $\\frac{\\mu_L}{L} = -\\frac{e}{2m}$, so $\\vec\\mu_L = -\\frac{e}{2m}\\vec L$: the moment is opposite to the angular momentum. The ratio $\\frac{e}{2m}$ is the gyromagnetic ratio.',
            'By Bohr’s quantisation, $L = \\frac{nh}{2\\pi}$, so $\\mu_L = n\\frac{eh}{4\\pi m}$.',
            'For n = 1: $\\mu_B = \\frac{eh}{4\\pi m} = \\frac{1.6\\times10^{-19}\\times6.63\\times10^{-34}}{4\\pi\\times9.11\\times10^{-31}} = 9.27\\times10^{-24}\\,\\text{A m}^2$.'
          ], res: '$\\vec\\mu_L = -\\frac{e}{2m}\\vec L$; Bohr magneton $\\mu_B = \\frac{eh}{4\\pi m} = 9.27\\times10^{-24}\\,\\text{A m}^2$.' }
        ],
        ex: [
          ['A coil of 50 turns and radius 10 cm carries 2 A. Find the field (a) at its centre (b) on its axis 10 cm from the centre.', '(a) $B = \\frac{\\mu_0 NI}{2R} = \\frac{4\\pi\\times10^{-7}\\times50\\times2}{2\\times0.1} = $ <b>6.28 × 10⁻⁴ T</b>.<br>(b) z = R, so $(R^2+z^2)^{3/2} = (2R^2)^{3/2} = 2\\sqrt2R^3$ and $B = \\frac{\\mu_0 NI}{2R}\\times\\frac{1}{2\\sqrt2} = 6.28\\times10^{-4}\\times0.354 = $ <b>2.22 × 10⁻⁴ T</b>.'],
          ['A tangent galvanometer has 50 turns of radius 10 cm. Where B<sub>H</sub> = 3.6 × 10⁻⁵ T, what current gives a deflection of 45°?', '$I = \\frac{2RB_H\\tan\\theta}{\\mu_0 N} = \\frac{2\\times0.1\\times3.6\\times10^{-5}\\times1}{4\\pi\\times10^{-7}\\times50}$<br>$= \\frac{7.2\\times10^{-6}}{6.28\\times10^{-5}} = $ <b>0.115 A</b>.'],
          ['In a hydrogen atom an electron moves in an orbit of radius 0.53 Å with speed 2.2 × 10⁶ m s⁻¹. Find its orbital magnetic moment.', '$\\mu_L = \\frac{evR}{2} = \\frac{1.6\\times10^{-19}\\times2.2\\times10^6\\times0.53\\times10^{-10}}{2}$<br>$= $ <b>9.33 × 10⁻²⁴ A m²</b>, very close to one Bohr magneton.'],
          ['A circular loop of radius 5 cm carries 3 A. Find its magnetic moment.', '$A = \\pi R^2 = \\pi\\times(0.05)^2 = 7.85\\times10^{-3}\\,\\text{m}^2$.<br>$p_m = IA = 3\\times7.85\\times10^{-3} = $ <b>2.36 × 10⁻² A m²</b>.']
        ],
        rules: [['The coil of a tangent galvanometer must be in the magnetic meridian.', 'Only then is the coil’s field at right angles to B<sub>H</sub> and the tangent law holds.'], ['Most accurate near 45°.', 'The relative error in the current is least at 45°; readings near 0° or 90° give large errors in tan θ, so adjust the current for deflections between 30° and 60°.']],
        hooks: [['Centre is the easy case', 'Put z = 0 in the axis formula and you get μ₀NI/2R.'], ['Electron: moment opposite to its orbital angular momentum', 'Negative charge, so μ<sub>L</sub> and L point opposite ways.']],
        mist: ['Using the diameter of the tangent galvanometer coil as R.', 'Forgetting the factor N for a coil of many turns.', 'Writing the electron’s moment along L. The minus sign makes it opposite.'],
        board: 'The field on the axis of a coil is a standard 5-mark derivation; so is the tangent galvanometer (construction, principle, B<sub>H</sub>). Part II asks the tangent law, the Bohr magneton or the loop as a dipole. Numericals on B at the centre and the tangent galvanometer are common.',
        ask: ['1 mark: unit and value of the Bohr magneton', '2 marks: state the tangent law', '3 marks: show that a current loop is a magnetic dipole', '5 marks: field on the axis of a circular coil', '5 marks: tangent galvanometer'],
        lab: 'coilplot'
      },
      {
        id: 'ampere', icon: '🌀', name: 'Ampère’s circuital law: wire, solenoid and toroid', sec: '3.9 (3.9.1 to 3.9.4)',
        idea: '<p><b>Ampère’s circuital law</b>: the line integral of the magnetic field round any closed loop equals μ₀ times the net current enclosed by the loop, $\\oint\\vec B\\cdot d\\vec l = \\mu_0 I_{enclosed}$. The closed path is called an <b>Amperian loop</b>. The law is always true, but it gives B easily only when the current has enough symmetry for B to be constant along the loop.</p>' +
          '<p>For a long straight wire, a circle of radius r round the wire gives $B\\times2\\pi r = \\mu_0 I$, the same result as Biot–Savart. A <b>solenoid</b> is a long coil of closely wound turns; inside it the field is strong, nearly uniform and along the axis, and outside it is almost zero. A rectangular loop with one side inside gives $B = \\mu_0 nI$, with n turns per unit length. With a soft iron core it becomes an <b>electromagnet</b> that can be switched on and off; superconducting solenoids make the strong fields of MRI scanners.</p>' +
          '<p>A <b>toroid</b> is a solenoid bent into a ring. The field is zero in the open space inside the ring and outside it, and inside the winding $B = \\frac{\\mu_0 NI}{2\\pi r}$, which is $\\mu_0 nI$ with $n = N/2\\pi r$.</p>',
        fig: FIG_SOL, cap: 'Section of a long solenoid with the Amperian loop abcd: side ab (length L) inside along B, side cd outside where B ≈ 0, sides bc and da perpendicular to B.',
        f: [['$\\oint\\vec B\\cdot d\\vec l = \\mu_0 I_{enclosed}$', 'Ampère’s circuital law'], ['$B = \\frac{\\mu_0 I}{2\\pi r}$', 'long straight wire'], ['$B = \\frac{\\mu_0 NI}{L} = \\mu_0 nI$', 'inside a long solenoid; n = N/L turns per metre'], ['$B = \\frac{\\mu_0 NI}{2\\pi r}$', 'inside a toroid, r is the radius of the circle in the winding'], ['Toroid: B = 0', 'in the open space inside the ring and outside it'], ['Solenoid like a bar magnet', 'end where current looks anticlockwise is north']],
        der: [
          { h: 'Field due to a long straight wire using Ampère’s law', steps: [
            'Take a circular Amperian loop of radius r centred on the wire, in a plane perpendicular to it.',
            'By symmetry B has the same magnitude at every point of the loop and is along the tangent, parallel to $d\\vec l$. So $\\oint\\vec B\\cdot d\\vec l = B\\oint dl = B\\times2\\pi r$.',
            'The current enclosed is I. Ampère’s law gives $B\\times2\\pi r = \\mu_0 I$.'
          ], res: '$B = \\frac{\\mu_0 I}{2\\pi r}$, along the tangent to the circle.' },
          { h: 'Magnetic field inside a long solenoid', fig: FIG_SOL, steps: [
            'Consider a long solenoid of N turns and length L carrying current I. Take a rectangular Amperian loop abcd: side ab of length L inside the solenoid, parallel to the axis; side cd outside; sides bc and da perpendicular to the axis.',
            'Split the integral: $\\oint\\vec B\\cdot d\\vec l = \\int_a^b\\vec B\\cdot d\\vec l + \\int_b^c\\vec B\\cdot d\\vec l + \\int_c^d\\vec B\\cdot d\\vec l + \\int_d^a\\vec B\\cdot d\\vec l$.',
            'Along bc and da, B is perpendicular to dl (and zero outside), so those terms are zero. Along cd the field outside is negligible, so that term is zero.',
            'Along ab, B is uniform and parallel to dl: $\\int_a^b\\vec B\\cdot d\\vec l = BL$.',
            'The loop encloses N turns, so the current enclosed is NI. Ampère’s law: $BL = \\mu_0 NI$.',
            'So $B = \\frac{\\mu_0 NI}{L} = \\mu_0 nI$, where $n = \\frac{N}{L}$ is the number of turns per unit length.'
          ], res: '$B = \\mu_0 nI$, uniform and along the axis inside the solenoid.' },
          { h: 'Magnetic field due to a toroid', fig: FIG_TOR, steps: [
            'A toroid has N turns wound on a ring and carries current I. Take three circular Amperian loops concentric with it.',
            'Loop 1 (radius r₁) lies in the open space inside the ring. It encloses no current, so $B\\times2\\pi r_1 = 0$ and B = 0 there.',
            'Loop 3 (radius r₃) lies outside. Each turn crosses it twice, once going up and once coming down, so the net current enclosed is zero and B = 0.',
            'Loop 2 (radius r₂) lies inside the winding. By symmetry B is constant along it and tangential: $\\oint\\vec B\\cdot d\\vec l = B\\times2\\pi r_2$. The current enclosed is NI.',
            'Ampère’s law: $B\\times2\\pi r_2 = \\mu_0 NI$, so $B = \\frac{\\mu_0 NI}{2\\pi r_2} = \\mu_0 nI$, with $n = \\frac{N}{2\\pi r_2}$.'
          ], res: '$B = \\frac{\\mu_0 NI}{2\\pi r}$ inside the winding; zero inside the hole and outside.' }
        ],
        ex: [
          ['A solenoid 50 cm long has 500 turns and carries 2 A. Find the field inside it.', '$n = \\frac{N}{L} = \\frac{500}{0.5} = 1000\\,\\text{m}^{-1}$.<br>$B = \\mu_0 nI = 4\\pi\\times10^{-7}\\times1000\\times2 = $ <b>2.51 × 10⁻³ T</b>.'],
          ['A toroid of mean radius 15 cm has 3000 turns and carries 0.5 A. Find the field inside the winding.', '$B = \\frac{\\mu_0 NI}{2\\pi r} = 2\\times10^{-7}\\times\\frac{3000\\times0.5}{0.15} = $ <b>2 × 10⁻³ T</b>.'],
          ['The field 4 cm from a long straight wire is 5 × 10⁻⁵ T. Find the current.', '$B = \\frac{\\mu_0 I}{2\\pi r}$, so $I = \\frac{2\\pi rB}{\\mu_0} = \\frac{rB}{2\\times10^{-7}} = \\frac{0.04\\times5\\times10^{-5}}{2\\times10^{-7}} = $ <b>10 A</b>.']
        ],
        rules: [['The field of a solenoid depends on turns per metre, not on its length alone.', 'Double both N and L and B is unchanged; double N alone and B doubles.'], ['Only enclosed current counts.', 'Currents outside the Amperian loop change B at points on the loop but add nothing to the line integral.']],
        hooks: [['Wire, solenoid, toroid', '2πr for a circle round a wire, L for a solenoid, 2πr again for a toroid: B × length = μ₀ × enclosed current.'], ['A toroid is a solenoid with no ends', 'So no field leaks outside.']],
        mist: ['Using the total length of wire instead of the length of the solenoid in n = N/L.', 'Saying the field outside a toroid is μ₀NI/2πr. It is zero.', 'Counting each turn once for loop 3 of the toroid; it crosses twice in opposite directions.'],
        board: 'Part II asks to state Ampère’s law or the field of a toroid. The solenoid derivation with the rectangular loop is a common 3-mark and 5-mark question. Numericals ask B in a solenoid or toroid.',
        ask: ['1 mark: field outside a toroid', '2 marks: state Ampère’s circuital law', '3 marks: field due to a straight wire using Ampère’s law', '5 marks: field inside a long solenoid', '3 marks: field due to a toroid'],
        lab: 'fieldcalc'
      },
      {
        id: 'lorentz', icon: '🌪️', name: 'Lorentz force, motion of charges and the cyclotron', sec: '3.10 (3.10.1 to 3.10.4)',
        idea: '<p>A charge q moving with velocity $\\vec v$ in a magnetic field feels the magnetic force $\\vec F = q(\\vec v\\times\\vec B)$, of magnitude $qvB\\sin\\theta$. With an electric field as well, the total <b>Lorentz force</b> is $\\vec F = q(\\vec E + \\vec v\\times\\vec B)$. The magnetic force is perpendicular to both $\\vec v$ and $\\vec B$; it is zero if the charge is at rest or moves along the field; and it reverses for a negative charge. Because it is always perpendicular to the velocity, it does <b>no work</b>: it changes the direction of motion but not the speed or kinetic energy. One <b>tesla</b> is the field in which a charge of 1 C moving at 1 m s⁻¹ at right angles to the field feels a force of 1 N.</p>' +
          '<p>A charge entering a uniform field at right angles moves in a <b>circle</b>: $qvB = \\frac{mv^2}{r}$ gives $r = \\frac{mv}{qB}$. Its period $T = \\frac{2\\pi m}{qB}$ and frequency $f = \\frac{qB}{2\\pi m}$ depend only on q/m and B, not on the speed or radius. If the velocity makes an angle with B, the part along B is unchanged while the part across B gives circular motion, so the path is a <b>helix</b> with pitch $P = v_\\parallel T$.</p>' +
          '<p>In crossed electric and magnetic fields the two forces can cancel when $qE = qvB$: only particles with speed $v = E/B$ pass straight through, whatever their mass or charge. This is the <b>velocity selector</b> used in the Bainbridge mass spectrograph.</p>' +
          '<p>The <b>cyclotron</b> (Lawrence and Livingston) accelerates ions using this constant frequency. Two hollow D-shaped chambers (<b>dees</b>) sit in a vacuum, between the poles of an electromagnet that gives a uniform field perpendicular to them. A high-frequency oscillator is connected across the dees, and the ion source sits at the centre of the gap. Each time the ion crosses the gap, the polarity has reversed and it is accelerated; inside a dee the field bends it round a semicircle. The radius grows with speed, so the path is a spiral. At the edge a deflector plate sends the ions to the target. <b>Resonance condition</b>: oscillator frequency $f = \\frac{qB}{2\\pi m}$. Limits: the speed cannot be increased without bound (relativistic increase of mass breaks resonance), electrons cannot be accelerated (their mass is so small that they quickly reach such speeds), and neutral particles such as neutrons cannot be accelerated at all.</p>',
        fig: FIG_CIRC, cap: 'A positive charge in a uniform field into the page: the force qvB always points to the centre, so the path is a circle of radius r = mv/qB.',
        f: [['$\\vec F = q(\\vec v\\times\\vec B)$, $F = qvB\\sin\\theta$', 'magnetic force on a moving charge'], ['$\\vec F = q(\\vec E + \\vec v\\times\\vec B)$', 'Lorentz force'], ['$r = \\frac{mv}{qB} = \\frac{p}{qB}$', 'radius of the circular path'], ['$T = \\frac{2\\pi m}{qB}$, $f = \\frac{qB}{2\\pi m}$, $\\omega = \\frac{qB}{m}$', 'cyclotron period, frequency and angular frequency'], ['$P = v_\\parallel T$', 'pitch of the helical path'], ['$v = \\frac{E}{B}$', 'velocity selector (crossed fields)'], ['$KE = \\frac{q^2B^2r^2}{2m}$', 'kinetic energy of an ion leaving a cyclotron of radius r'], ['1 T = 1 N s C⁻¹ m⁻¹ = 1 N A⁻¹ m⁻¹', 'tesla from the Lorentz force']],
        der: [
          { h: 'Radius, period and frequency of a charged particle in a uniform magnetic field', fig: FIG_CIRC, steps: [
            'A particle of mass m and charge q enters a uniform field $\\vec B$ with velocity $\\vec v$ perpendicular to it. The force $qvB$ is perpendicular to $\\vec v$, so the speed stays constant and the particle moves in a circle.',
            'The magnetic force provides the centripetal force: $qvB = \\frac{mv^2}{r}$.',
            'Radius: $r = \\frac{mv}{qB} = \\frac{p}{qB}$, where p is the momentum.',
            'Time for one revolution: $T = \\frac{2\\pi r}{v} = \\frac{2\\pi m}{qB}$.',
            'Frequency $f = \\frac{1}{T} = \\frac{qB}{2\\pi m}$ and angular frequency $\\omega = 2\\pi f = \\frac{qB}{m}$.',
            'T and f depend only on q/m and B, not on the speed or radius: faster particles move in bigger circles but take the same time.'
          ], res: '$r = \\frac{mv}{qB}$, $T = \\frac{2\\pi m}{qB}$, $f = \\frac{qB}{2\\pi m}$.' },
          { h: 'Velocity selector: charged particle in crossed electric and magnetic fields', steps: [
            'Let a positive charge q move with velocity $\\vec v$ through a region where $\\vec E$ and $\\vec B$ are perpendicular to each other and to $\\vec v$.',
            'Electric force $q\\vec E$ and magnetic force $q(\\vec v\\times\\vec B)$ act in opposite directions. Net force $\\vec F = q(\\vec E + \\vec v\\times\\vec B)$.',
            'The particle goes through undeflected when the forces are equal in size: $qE = qvB$.',
            'So $v = \\frac{E}{B}$. Faster particles are bent one way, slower ones the other way.'
          ], res: '$v = \\frac{E}{B}$, independent of the mass and charge of the particle.' },
          { h: 'Cyclotron: resonance condition and kinetic energy of the ions', fig: FIG_CYC, steps: [
            'Inside a dee there is no electric field, and the ion moves in a semicircle of radius $r = \\frac{mv}{qB}$ under the magnetic field.',
            'The time spent in each dee is half a period, $\\frac{T}{2} = \\frac{\\pi m}{qB}$, independent of speed. If the oscillator reverses the polarity in exactly this time, the ion is accelerated at every crossing of the gap.',
            'Resonance condition: oscillator frequency = frequency of revolution, $f_{osc} = \\frac{qB}{2\\pi m}$.',
            'As the speed increases the radius increases ($r \\propto v$), so the path is a spiral. When the ion reaches the maximum radius r, its speed is $v = \\frac{qBr}{m}$.',
            'Kinetic energy at exit: $KE = \\frac{1}{2}mv^2 = \\frac{1}{2}m\\left(\\frac{qBr}{m}\\right)^2 = \\frac{q^2B^2r^2}{2m}$.'
          ], res: '$f_{osc} = \\frac{qB}{2\\pi m}$ and $KE = \\frac{q^2B^2r^2}{2m}$.' }
        ],
        ex: [
          ['A proton moves at 3 × 10⁶ m s⁻¹ perpendicular to a field of 0.5 T. Find the force on it and the radius of its path. (m = 1.67 × 10⁻²⁷ kg)', '$F = qvB = 1.6\\times10^{-19}\\times3\\times10^6\\times0.5 = $ <b>2.4 × 10⁻¹³ N</b>.<br>$r = \\frac{mv}{qB} = \\frac{1.67\\times10^{-27}\\times3\\times10^6}{1.6\\times10^{-19}\\times0.5} = $ <b>0.0626 m</b> (6.26 cm).'],
          ['A cyclotron has a field of 1.5 T and dees of radius 0.5 m. Find the oscillator frequency for protons and their maximum kinetic energy in MeV.', '$f = \\frac{qB}{2\\pi m} = \\frac{1.6\\times10^{-19}\\times1.5}{2\\pi\\times1.67\\times10^{-27}} = $ <b>2.29 × 10⁷ Hz</b> (22.9 MHz).<br>$KE = \\frac{q^2B^2r^2}{2m} = \\frac{(1.6\\times10^{-19})^2\\times(1.5)^2\\times(0.5)^2}{2\\times1.67\\times10^{-27}} = 4.31\\times10^{-12}$ J.<br>In MeV: $\\frac{4.31\\times10^{-12}}{1.6\\times10^{-13}} = $ <b>26.9 MeV</b>.'],
          ['In a velocity selector E = 3 × 10⁴ V m⁻¹ and B = 0.02 T. Which speed passes undeflected?', '$v = \\frac{E}{B} = \\frac{3\\times10^4}{0.02} = $ <b>1.5 × 10⁶ m s⁻¹</b>, for any charge and mass.'],
          ['Find the time period of an electron moving in a field of 1 mT. (m = 9.11 × 10⁻³¹ kg)', '$T = \\frac{2\\pi m}{eB} = \\frac{2\\pi\\times9.11\\times10^{-31}}{1.6\\times10^{-19}\\times10^{-3}} = $ <b>3.58 × 10⁻⁸ s</b>, whatever its speed.']
        ],
        rules: [['The magnetic force does no work.', 'It cannot change the speed or kinetic energy; in a cyclotron the energy comes from the electric field across the gap.'], ['For a negative charge reverse the direction of v × B.', 'An electron in the same field circles the opposite way to a proton.']],
        hooks: [['r = mv/qB: “my very quick bike”', 'Heavier or faster: bigger circle. Stronger field or more charge: smaller circle.'], ['Selector: E over B', 'Speed equals E divided by B, and nothing else matters.']],
        mist: ['Saying the magnetic force speeds up the ions in a cyclotron. Only the electric field across the gap does work.', 'Thinking the period of revolution increases with speed. It is the same for all speeds (non-relativistic).', 'Using sin θ with θ measured from a line other than B.'],
        board: 'Part I asks the work done by the magnetic force, the unit tesla or why a cyclotron cannot accelerate neutrons. Part II asks the velocity selector or define tesla. The cyclotron (principle, construction, working, limitations) is a classic 5-mark answer; radius and frequency numericals are common.',
        ask: ['1 mark: work done by a magnetic force on a moving charge', '2 marks: define tesla using the Lorentz force', '3 marks: radius and period of a charge in a uniform field', '3 marks: velocity selector', '5 marks: cyclotron'],
        lab: 'forcecalc'
      },
      {
        id: 'conductor', icon: '🔗', name: 'Force on a current-carrying conductor and between parallel conductors', sec: '3.10.5 and 3.10.6',
        idea: '<p>A current is a stream of moving charges, so a conductor carrying a current in a magnetic field feels a force: the sum of the Lorentz forces on its drifting electrons. For a straight conductor of length l, $\\vec F = I\\vec l\\times\\vec B$, of magnitude $BIl\\sin\\theta$, where $\\vec l$ points along the current. The force is largest when the conductor is at right angles to the field and zero when it lies along the field. Its direction is given by <b>Fleming’s left-hand rule</b>: forefinger along the field, middle finger along the current, thumb along the force.</p>' +
          '<p>Two long parallel conductors each sit in the field of the other. The field of the first at the second is $\\frac{\\mu_0 I_1}{2\\pi r}$, so a length l of the second feels $F = \\frac{\\mu_0 I_1I_2 l}{2\\pi r}$. Currents in the <b>same direction attract</b>; currents in <b>opposite directions repel</b>. The forces on the two wires are equal and opposite, as Newton’s third law needs.</p>' +
          '<p>This gives the definition of the <b>ampere</b>: one ampere is the steady current which, flowing in each of two infinitely long, straight, parallel conductors of negligible cross-section placed 1 m apart in vacuum, produces between them a force of $2\\times10^{-7}$ N per metre of length.</p>',
        fig: FIG_PAR, cap: 'Two long parallel conductors with currents in the same direction: each is in the other’s field (B₁ into the page at wire 2, B₂ out of the page at wire 1) and they attract.',
        f: [['$\\vec F = I\\vec l\\times\\vec B$, $F = BIl\\sin\\theta$', 'force on a straight conductor'], ['$d\\vec F = I\\,d\\vec l\\times\\vec B$', 'force on a current element of any shape'], ['$\\frac{F}{l} = \\frac{\\mu_0 I_1I_2}{2\\pi r}$', 'force per unit length between parallel conductors'], ['Same direction: attract; opposite: repel', 'like currents attract (the opposite of charges)'], ['1 ampere', 'gives $2\\times10^{-7}\\,\\text{N m}^{-1}$ between wires 1 m apart'], ['Fleming’s left-hand rule', 'Forefinger: Field; seCond finger: Current; thuMb: Motion (force)']],
        der: [
          { h: 'Force on a current-carrying conductor in a magnetic field', steps: [
            'Consider a straight conductor of length l and area of cross-section A, with n free electrons per unit volume, placed in a uniform field $\\vec B$. The electrons drift with velocity $\\vec v_d$.',
            'Force on one electron: $\\vec f = -e(\\vec v_d\\times\\vec B)$.',
            'Number of free electrons in the conductor: $N = nAl$. Total force: $\\vec F = -enAl(\\vec v_d\\times\\vec B)$.',
            'The current is $I = neAv_d$, and the current flows opposite to the electron drift, so $-enA\\vec v_d\\,l = I\\vec l$, where $\\vec l$ points along the current.',
            'Hence $\\vec F = I\\vec l\\times\\vec B$, with magnitude $F = BIl\\sin\\theta$.'
          ], res: '$\\vec F = I\\vec l\\times\\vec B$: maximum BIl at 90°, zero along the field.' },
          { h: 'Force between two long parallel current-carrying conductors; definition of the ampere', fig: FIG_PAR, steps: [
            'Two long straight parallel conductors A and B carry currents I₁ and I₂ in the same direction and are a distance r apart.',
            'The field produced by A at the position of B is $B_1 = \\frac{\\mu_0 I_1}{2\\pi r}$, perpendicular to B (into the page in the figure).',
            'A length l of conductor B feels $F = B_1I_2l\\sin90^\\circ = \\frac{\\mu_0 I_1I_2 l}{2\\pi r}$. By Fleming’s left-hand rule (or $I\\vec l\\times\\vec B$) it points towards A.',
            'Similarly A feels an equal force towards B. So the force per unit length is $\\frac{F}{l} = \\frac{\\mu_0 I_1I_2}{2\\pi r}$: attractive for currents in the same direction, repulsive for opposite currents.',
            'Put $I_1 = I_2 = 1$ A and r = 1 m: $\\frac{F}{l} = \\frac{4\\pi\\times10^{-7}\\times1\\times1}{2\\pi\\times1} = 2\\times10^{-7}\\,\\text{N m}^{-1}$. This defines one ampere.'
          ], res: '$\\frac{F}{l} = \\frac{\\mu_0 I_1I_2}{2\\pi r}$; one ampere gives $2\\times10^{-7}$ N per metre at 1 m.' }
        ],
        ex: [
          ['A wire 50 cm long carrying 4 A lies at 30° to a uniform field of 0.25 T. Find the force on it.', '$F = BIl\\sin\\theta = 0.25\\times4\\times0.5\\times\\sin30^\\circ = 0.5\\times0.5 = $ <b>0.25 N</b>.'],
          ['Two long parallel wires 4 cm apart carry 10 A and 5 A in the same direction. Find the force per metre and say whether it attracts or repels.', '$\\frac{F}{l} = \\frac{\\mu_0 I_1I_2}{2\\pi r} = 2\\times10^{-7}\\times\\frac{10\\times5}{0.04} = $ <b>2.5 × 10⁻⁴ N m⁻¹</b>, <b>attractive</b> (same direction).'],
          ['A horizontal rod of mass 50 g and length 0.5 m carries 5 A at right angles to a horizontal field. What field makes the magnetic force balance its weight? (g = 9.8 m s⁻²)', 'BIl = mg, so $B = \\frac{mg}{Il} = \\frac{0.05\\times9.8}{5\\times0.5} = $ <b>0.196 T</b>.']
        ],
        rules: [['Like currents attract, unlike currents repel.', 'This is the reverse of charges, where like charges repel.'], ['Use the length inside the field.', 'Only the part of the wire that lies in the field feels the force.']],
        hooks: [['Left hand for motors (force), right hand for the field round a wire', 'FBI: thumb Force, forefinger B, middle finger I.'], ['Ampere = 2 × 10⁻⁷', 'Two wires, one metre apart, one ampere each: 2 × 10⁻⁷ N on each metre.']],
        mist: ['Using the right hand for the direction of the force on a conductor.', 'Writing F/l = μ₀I₁I₂/4πr: the denominator is 2πr.', 'Saying parallel currents repel.'],
        board: 'Part I asks the nature of force between parallel currents or the definition of ampere. Part II or III asks the force on a conductor F = Il × B or a short numerical. The force between parallel conductors with the definition of ampere is a common 3-mark or 5-mark question.',
        ask: ['1 mark: like currents attract or repel', '2 marks: define one ampere', '3 marks: derive F = I l × B', '5 marks: force between two parallel conductors', '2 marks: force on a conductor numerical'],
        lab: 'forcecalc'
      },
      {
        id: 'mcg', icon: '🎛️', name: 'Torque on a current loop and the moving coil galvanometer', sec: '3.11 (torque on a current loop, moving coil galvanometer, conversion into an ammeter and a voltmeter)',
        idea: '<p>A rectangular loop carrying current I in a uniform field feels zero net force, but the forces on its two sides parallel to the axis of rotation form a <b>couple</b>. The torque is $\\tau = IAB\\sin\\theta$ (NIAB sin θ for N turns), where θ is the angle between the normal to the loop and B. In vector form $\\vec\\tau = \\vec p_m\\times\\vec B$ with $\\vec p_m = NI\\vec A$: the same law as for a bar magnet. The torque is maximum when the plane of the loop is parallel to B and zero when the plane is perpendicular to B. This torque drives electric motors and meters.</p>' +
          '<p>The <b>moving coil galvanometer</b> detects and measures small currents. A rectangular coil of fine insulated copper wire, wound on a light non-magnetic frame, hangs by a phosphor bronze strip between <b>concave pole pieces</b> of a strong magnet, with a <b>soft iron cylinder</b> inside it. This makes the field <b>radial</b>, so the plane of the coil is always parallel to B and the deflecting torque is NBIA at every position. The twisted suspension gives a restoring torque Kθ. At equilibrium $NBIA = K\\theta$, so $I = G\\theta$ with $G = \\frac{K}{NAB}$, the galvanometer constant: <b>the deflection is proportional to the current</b>. A mirror on the suspension with a lamp and scale reads the deflection.</p>' +
          '<p><b>Figure of merit</b>: the current needed for one division of deflection, $G = \\frac{I}{\\theta}$. <b>Current sensitivity</b>: deflection per unit current, $\\frac{\\theta}{I} = \\frac{NAB}{K}$. <b>Voltage sensitivity</b>: deflection per unit voltage, $\\frac{\\theta}{V} = \\frac{NAB}{KR_g}$. Increasing the turns raises current sensitivity but also raises the resistance, so voltage sensitivity need not increase.</p>' +
          '<p>A galvanometer is converted into an <b>ammeter</b> by connecting a low resistance called a <b>shunt</b> S in parallel with it, $S = \\frac{I_g}{I - I_g}R_g$; the ammeter has a very low resistance and is joined in series (an ideal ammeter has zero resistance). It is converted into a <b>voltmeter</b> by connecting a high resistance $R_h$ in series, $R_h = \\frac{V}{I_g} - R_g$; the voltmeter has a very high resistance and is joined in parallel (an ideal voltmeter has infinite resistance).</p>',
        fig: FIG_MCG, cap: 'Top view: concave pole pieces and a soft iron core make the field radial, so the coil sides always move at right angles to B.',
        f: [['$\\tau = NIAB\\sin\\theta$', 'torque on a coil; θ between the normal and B'], ['$\\vec\\tau = \\vec p_m\\times\\vec B$, $\\vec p_m = NI\\vec A$', 'vector form'], ['$NBIA = K\\theta$', 'galvanometer: deflecting torque = restoring torque (radial field)'], ['$I = G\\theta$, $G = \\frac{K}{NAB}$', 'galvanometer constant (figure of merit, current per unit deflection)'], ['$I_s = \\frac{\\theta}{I} = \\frac{NAB}{K}$', 'current sensitivity'], ['$V_s = \\frac{\\theta}{V} = \\frac{NAB}{KR_g}$', 'voltage sensitivity'], ['$S = \\frac{I_g}{I - I_g}R_g$', 'shunt to make an ammeter of range I'], ['$R_h = \\frac{V}{I_g} - R_g$', 'series resistance to make a voltmeter of range V']],
        der: [
          { h: 'Torque on a current loop in a uniform magnetic field', fig: FIG_LOOP, steps: [
            'Consider a rectangular loop PQRS of length l and breadth b carrying current I in a uniform field B. Let θ be the angle between the normal to the loop and B.',
            'The forces on the two sides of breadth b are equal, opposite and along the same line, so they cancel.',
            'The sides of length l are perpendicular to B, so each feels $F = BIl$. These two forces are equal and opposite but act along different lines: they form a couple.',
            'The perpendicular distance between their lines of action is $b\\sin\\theta$. Torque $\\tau = F\\times b\\sin\\theta = BIl\\,b\\sin\\theta = IAB\\sin\\theta$, since A = lb.',
            'For N turns: $\\tau = NIAB\\sin\\theta = p_m B\\sin\\theta$, or $\\vec\\tau = \\vec p_m\\times\\vec B$ with $p_m = NIA$.',
            'The torque is maximum (NIAB) when the plane of the loop is parallel to B (θ = 90°) and zero when it is perpendicular to B (θ = 0°).'
          ], res: '$\\tau = NIAB\\sin\\theta$, i.e. $\\vec\\tau = \\vec p_m\\times\\vec B$.' },
          { h: 'Moving coil galvanometer: current proportional to deflection', fig: FIG_MCG, steps: [
            'Principle: a current-carrying coil in a magnetic field experiences a torque.',
            'A coil of N turns and area A carrying current I hangs in a radial field B. The plane of the coil is always parallel to B (θ = 90° between normal and B), so the deflecting torque is $\\tau_d = NBIA$ at every position.',
            'As the coil turns through θ, the suspension strip is twisted and produces a restoring torque $\\tau_r = K\\theta$, where K is the torque per unit twist.',
            'At equilibrium, $NBIA = K\\theta$.',
            'So $I = \\frac{K}{NAB}\\theta = G\\theta$, with $G = \\frac{K}{NAB}$, the galvanometer constant. Hence $I \\propto \\theta$ and the scale is linear.',
            'Current sensitivity $\\frac{\\theta}{I} = \\frac{NAB}{K}$; voltage sensitivity $\\frac{\\theta}{V} = \\frac{\\theta}{IR_g} = \\frac{NAB}{KR_g}$.'
          ], res: '$I = G\\theta$ with $G = \\frac{K}{NAB}$; current sensitivity $\\frac{NAB}{K}$, voltage sensitivity $\\frac{NAB}{KR_g}$.' },
          { h: 'Conversion of a galvanometer into an ammeter', fig: FIG_AMM, steps: [
            'Let the galvanometer have resistance $R_g$ and full-scale current $I_g$. To measure currents up to I, connect a low resistance S (shunt) in parallel with it.',
            'Only $I_g$ goes through the galvanometer; the rest $(I - I_g)$ goes through the shunt.',
            'Since G and S are in parallel, the potential difference across them is the same: $I_gR_g = (I - I_g)S$.',
            'So $S = \\frac{I_g}{I - I_g}R_g$.',
            'Resistance of the ammeter: $R_a = \\frac{R_gS}{R_g + S}$, smaller than S, so the ammeter barely changes the current it measures. An ideal ammeter has zero resistance.'
          ], res: '$S = \\frac{I_g}{I - I_g}R_g$, connected in parallel.' },
          { h: 'Conversion of a galvanometer into a voltmeter', fig: FIG_AMM, steps: [
            'To measure potential differences up to V, connect a high resistance $R_h$ in series with the galvanometer.',
            'At full scale the current through the combination is $I_g$, and the whole voltage V is across $R_g + R_h$.',
            'So $V = I_g(R_g + R_h)$.',
            'Hence $R_h = \\frac{V}{I_g} - R_g$. The voltmeter’s resistance $R_g + R_h$ is very large, so it draws very little current from the circuit. An ideal voltmeter has infinite resistance.'
          ], res: '$R_h = \\frac{V}{I_g} - R_g$, connected in series.' }
        ],
        ex: [
          ['A rectangular coil of 100 turns, 10 cm × 5 cm, carries 2 A in a field of 0.1 T. Find the torque when its plane is parallel to the field.', 'Plane parallel to B means the normal is at 90° to B.<br>$\\tau = NIAB\\sin90^\\circ = 100\\times2\\times(0.1\\times0.05)\\times0.1 = $ <b>0.1 N m</b> (the maximum).'],
          ['A galvanometer of resistance 50 Ω gives full-scale deflection for 5 mA. How do you convert it into an ammeter of range 0 to 5 A?', '$S = \\frac{I_g}{I - I_g}R_g = \\frac{0.005}{5 - 0.005}\\times50 = \\frac{0.25}{4.995} = $ <b>0.05 Ω</b> (0.0501 Ω), connected in parallel.'],
          ['Convert the same galvanometer into a voltmeter of range 0 to 10 V.', '$R_h = \\frac{V}{I_g} - R_g = \\frac{10}{0.005} - 50 = 2000 - 50 = $ <b>1950 Ω</b>, connected in series.'],
          ['A galvanometer coil has 100 turns of area 4 cm² in a radial field of 0.1 T; the suspension constant is 1 × 10⁻⁶ N m rad⁻¹. Find its current sensitivity and the deflection for 50 µA.', '$\\frac{\\theta}{I} = \\frac{NAB}{K} = \\frac{100\\times4\\times10^{-4}\\times0.1}{10^{-6}} = $ <b>4000 rad A⁻¹</b>.<br>$\\theta = 4000\\times50\\times10^{-6} = $ <b>0.2 rad</b> (about 11.5°).']
        ],
        rules: [['Shunt: small and in parallel. Voltmeter resistance: large and in series.', 'An ammeter must not change the current; a voltmeter must not draw current.'], ['More turns raise current sensitivity, not necessarily voltage sensitivity.', 'Extra turns also raise R<sub>g</sub>, and voltage sensitivity has R<sub>g</sub> in the denominator.']],
        hooks: [['Radial field: sin θ is always 1', 'That is why the galvanometer scale is linear.'], ['Shunt shares, series stops', 'The shunt shares the current; the series resistor stops most of it.']],
        mist: ['Measuring θ in the torque formula from the plane of the coil instead of its normal.', 'Writing S = I<sub>g</sub> R<sub>g</sub> / I. The denominator is I − I<sub>g</sub>.', 'Saying a high current sensitivity always means a high voltage sensitivity.'],
        board: 'Torque on a loop and the moving coil galvanometer (principle, construction, working, sensitivity) are standard 5-mark questions. Part II asks why the field is radial, or the figure of merit. Shunt and series resistance numericals appear in Parts II and III.',
        ask: ['1 mark: resistance of an ideal ammeter or voltmeter', '2 marks: why a radial field is used in a galvanometer', '3 marks: convert a galvanometer into an ammeter', '5 marks: torque on a current loop', '5 marks: moving coil galvanometer'],
        lab: 'galvcalc'
      }
    ],
    sheet: [
      { h: 'Magnetism: Earth, magnets and materials', head: ['Quantity or law', 'Formula'], rows: [
        ['Earth’s components', '$B_H = B_E\\cos I$, $B_V = B_E\\sin I$, $\\tan I = B_V/B_H$'],
        ['Dipole moment', '$p_m = q_m(2l)$, from S to N'],
        ['Coulomb’s law of magnetism', '$F = \\frac{\\mu_0}{4\\pi}\\frac{q_{mA}q_{mB}}{r^2}$'],
        ['Axial field (short magnet)', '$B = \\frac{\\mu_0}{4\\pi}\\frac{2p_m}{r^3}$; exact $\\frac{\\mu_0}{4\\pi}\\frac{2rp_m}{(r^2-l^2)^2}$'],
        ['Equatorial field (short magnet)', '$B = \\frac{\\mu_0}{4\\pi}\\frac{p_m}{r^3}$; exact $\\frac{\\mu_0}{4\\pi}\\frac{p_m}{(r^2+l^2)^{3/2}}$'],
        ['Torque and energy', '$\\vec\\tau = \\vec p_m\\times\\vec B$; $U = -\\vec p_m\\cdot\\vec B$'],
        ['Flux; Gauss’s law', '$\\Phi_B = BA\\cos\\theta$; $\\oint\\vec B\\cdot d\\vec A = 0$'],
        ['Magnetisation', '$M = \\frac{p_m}{V}$, $B = \\mu_0(H + M)$, $\\chi_m = \\frac{M}{H}$, $\\chi_m = \\mu_r - 1$'],
        ['Curie and Curie–Weiss', '$\\chi_m = \\frac{C}{T}$; $\\chi_m = \\frac{C}{T - T_C}$']
      ] },
      { h: 'Fields of currents', head: ['Source', 'Field'], rows: [
        ['Current element (Biot–Savart)', '$dB = \\frac{\\mu_0}{4\\pi}\\frac{I\\,dl\\sin\\theta}{r^2}$'],
        ['Finite straight wire', '$B = \\frac{\\mu_0 I}{4\\pi a}(\\sin\\phi_1 + \\sin\\phi_2)$'],
        ['Long straight wire', '$B = \\frac{\\mu_0 I}{2\\pi a}$'],
        ['Axis of a coil', '$B = \\frac{\\mu_0 NIR^2}{2(R^2+z^2)^{3/2}}$'],
        ['Centre of a coil', '$B = \\frac{\\mu_0 NI}{2R}$'],
        ['Tangent galvanometer', '$B_H = \\frac{\\mu_0 N}{2R}\\frac{I}{\\tan\\theta}$'],
        ['Current loop as dipole', '$p_m = NIA$'],
        ['Revolving electron', '$\\vec\\mu_L = -\\frac{e}{2m}\\vec L$; $\\mu_B = \\frac{eh}{4\\pi m}$'],
        ['Long solenoid', '$B = \\mu_0 nI$, $n = N/L$'],
        ['Toroid', '$B = \\frac{\\mu_0 NI}{2\\pi r}$']
      ] },
      { h: 'Forces, cyclotron and meters', head: ['Situation', 'Formula'], rows: [
        ['Moving charge', '$\\vec F = q(\\vec v\\times\\vec B)$; Lorentz $\\vec F = q(\\vec E + \\vec v\\times\\vec B)$'],
        ['Circular path', '$r = \\frac{mv}{qB}$, $T = \\frac{2\\pi m}{qB}$, $f = \\frac{qB}{2\\pi m}$'],
        ['Helix pitch', '$P = v_\\parallel T$'],
        ['Velocity selector', '$v = E/B$'],
        ['Cyclotron', '$f_{osc} = \\frac{qB}{2\\pi m}$, $KE = \\frac{q^2B^2r^2}{2m}$'],
        ['Conductor in a field', '$\\vec F = I\\vec l\\times\\vec B$'],
        ['Parallel conductors', '$\\frac{F}{l} = \\frac{\\mu_0 I_1I_2}{2\\pi r}$'],
        ['Torque on a coil', '$\\tau = NIAB\\sin\\theta$'],
        ['Galvanometer', '$I = G\\theta$, $G = \\frac{K}{NAB}$; $\\frac{\\theta}{I} = \\frac{NAB}{K}$; $\\frac{\\theta}{V} = \\frac{NAB}{KR_g}$'],
        ['Ammeter and voltmeter', '$S = \\frac{I_g}{I - I_g}R_g$; $R_h = \\frac{V}{I_g} - R_g$']
      ] },
      { h: 'Units and dimensions', head: ['Quantity', 'SI unit', 'Dimensions'], rows: [
        ['Magnetic field B', 'tesla (T) = N A⁻¹ m⁻¹ = Wb m⁻²', '$[MT^{-2}A^{-1}]$'],
        ['Magnetic flux', 'weber (Wb) = T m²', '$[ML^2T^{-2}A^{-1}]$'],
        ['Magnetic dipole moment', 'A m² (= J T⁻¹)', '$[L^2A]$'],
        ['Pole strength', 'A m (= N T⁻¹)', '$[M^0LT^0A]$ = $[LA]$'],
        ['H and M', 'A m⁻¹', '$[L^{-1}A]$'],
        ['Permeability μ, μ₀', 'H m⁻¹ (= T m A⁻¹)', '$[MLT^{-2}A^{-2}]$'],
        ['χ and μr', 'no unit', 'dimensionless'],
        ['Torque', 'N m', '$[ML^2T^{-2}]$']
      ] },
      { h: 'Constants used in this unit', head: ['Constant', 'Value'], rows: [
        ['$\\mu_0$', '4π × 10⁻⁷ H m⁻¹; $\\frac{\\mu_0}{4\\pi} = 10^{-7}$, $\\frac{\\mu_0}{2\\pi} = 2\\times10^{-7}$'],
        ['Electron charge e', '1.6 × 10⁻¹⁹ C'],
        ['Electron mass', '9.11 × 10⁻³¹ kg'],
        ['Proton mass', '1.67 × 10⁻²⁷ kg'],
        ['Planck’s constant h', '6.63 × 10⁻³⁴ J s'],
        ['Bohr magneton', '9.27 × 10⁻²⁴ A m²'],
        ['Gyromagnetic ratio e/2m (electron)', '8.78 × 10¹⁰ C kg⁻¹'],
        ['Unit conversions', '1 G = 10⁻⁴ T; 1 Wb = 10⁸ Mx; 1 MeV = 1.6 × 10⁻¹³ J']
      ] },
      { h: 'Definitions and laws', head: ['Term', 'Meaning'], rows: [
        ['Declination', 'angle between the geographic and the magnetic meridian at a place'],
        ['Dip (inclination)', 'angle between the Earth’s total field and the horizontal, in the magnetic meridian'],
        ['Coulomb’s law of magnetism', 'force between poles ∝ product of pole strengths, ∝ 1/r²'],
        ['Gauss’s law for magnetism', 'net magnetic flux through any closed surface is zero'],
        ['Biot–Savart law', 'field of a current element ∝ I dl sin θ / r²'],
        ['Ampère’s circuital law', 'line integral of B round a closed loop = μ₀ × current enclosed'],
        ['Tangent law', 'needle in two perpendicular fields: B = B<sub>H</sub> tan θ'],
        ['Tesla', 'field in which 1 C moving at 1 m s⁻¹ at right angles feels 1 N'],
        ['Ampere', 'current in two long parallel wires 1 m apart giving 2 × 10⁻⁷ N per metre'],
        ['Retentivity and coercivity', 'B left at H = 0; reverse H needed to make B zero'],
        ['Curie temperature', 'temperature above which a ferromagnet becomes paramagnetic'],
        ['Meissner effect', 'expulsion of magnetic field by a superconductor (perfect diamagnet)']
      ] }
    ],
    labs: [
      {
        id: 'fieldcalc', icon: '🧭', title: 'Magnetic field calculator', desc: 'New numbers every time: the field of a long wire, a coil, a solenoid, a toroid and a short bar magnet, and the current in a tangent galvanometer.', type: 'calc',
        gens: [
          { name: 'Long straight wire', gen: function (R) { var I = R.pick([1, 2, 2.5, 3, 4, 5, 6, 8, 10, 12, 15, 20]), r = R.pick([2, 4, 5, 8, 10, 12, 15, 20]), B = 2e-7 * I / (r / 100);
            return { q: 'A long straight wire carries <b>' + I + ' A</b>. Find the magnetic field at a distance of <b>' + r + ' cm</b> from it.', ans: B * 1e6, unit: 'µT', dp: 2,
              steps: 'B = μ₀I / 2πa = 2 × 10⁻⁷ × I / a.<br>B = 2 × 10⁻⁷ × ' + I + ' / ' + fm(r / 100) + ' = ' + sci(B) + ' T = <b>' + fm(B * 1e6) + ' µT</b>.' }; } },
          { name: 'Centre of a coil', gen: function (R) { var N = R.pick([10, 20, 25, 50, 100, 200]), r = R.pick([4, 5, 8, 10, 12, 15, 20]), I = R.pick([0.5, 1, 1.5, 2, 2.5, 3, 4, 5]), B = MU0 * N * I / (2 * r / 100);
            return { q: 'A circular coil of <b>' + N + ' turns</b> and radius <b>' + r + ' cm</b> carries <b>' + I + ' A</b>. Find the field at its centre (μ₀ = 4π × 10⁻⁷ H m⁻¹).', ans: B * 1e6, unit: 'µT', dp: 1,
              steps: 'B = μ₀NI / 2R = (4π × 10⁻⁷ × ' + N + ' × ' + I + ') / (2 × ' + fm(r / 100) + ').<br>B = ' + sci(B, 3) + ' T = <b>' + fm(B * 1e6, 1) + ' µT</b>.' }; } },
          { name: 'Axis of a coil', gen: function (R) { var N = R.pick([10, 20, 50, 100]), r = R.pick([5, 8, 10, 12]), z = R.pick([5, 6, 8, 10, 12, 15]), I = R.pick([1, 2, 3, 4, 5]), Rm = r / 100, zm = z / 100, d = Math.pow(Rm * Rm + zm * zm, 1.5), B = MU0 * N * I * Rm * Rm / (2 * d);
            return { q: 'A coil of <b>' + N + ' turns</b>, radius <b>' + r + ' cm</b>, carries <b>' + I + ' A</b>. Find the field on its axis at <b>' + z + ' cm</b> from the centre.', ans: B * 1e6, unit: 'µT', dp: 1,
              steps: 'B = μ₀NIR² / 2(R² + z²)^(3/2).<br>R² + z² = ' + fm(Rm * Rm, 4) + ' + ' + fm(zm * zm, 4) + ' = ' + fm(Rm * Rm + zm * zm, 4) + ' m²; raised to 3/2 gives ' + sci(d, 3) + ' m³.<br>B = (4π × 10⁻⁷ × ' + N + ' × ' + I + ' × ' + fm(Rm * Rm, 4) + ') / (2 × ' + sci(d, 3) + ') = <b>' + fm(B * 1e6, 1) + ' µT</b>.' }; } },
          { name: 'Long solenoid', gen: function (R) { var N = R.pick([200, 300, 400, 500, 800, 1000, 1500, 2000]), L = R.pick([20, 25, 40, 50, 80, 100]), I = R.pick([0.5, 1, 2, 2.5, 3, 4, 5]), n = N / (L / 100), B = MU0 * n * I;
            return { q: 'A solenoid of length <b>' + L + ' cm</b> has <b>' + N + ' turns</b> and carries <b>' + I + ' A</b>. Find the field inside it.', ans: B * 1e3, unit: 'mT', dp: 3,
              steps: 'n = N/L = ' + N + ' / ' + fm(L / 100) + ' = ' + fm(n) + ' turns per metre.<br>B = μ₀nI = 4π × 10⁻⁷ × ' + fm(n) + ' × ' + I + ' = ' + sci(B, 3) + ' T = <b>' + fm(B * 1e3, 3) + ' mT</b>.' }; } },
          { name: 'Toroid', gen: function (R) { var N = R.pick([500, 1000, 1500, 2000, 3000]), r = R.pick([10, 12, 15, 20, 25]), I = R.pick([0.2, 0.5, 1, 2]), B = 2e-7 * N * I / (r / 100);
            return { q: 'A toroid of mean radius <b>' + r + ' cm</b> has <b>' + N + ' turns</b> and carries <b>' + I + ' A</b>. Find the field inside the winding.', ans: B * 1e3, unit: 'mT', dp: 3,
              steps: 'B = μ₀NI / 2πr = 2 × 10⁻⁷ × ' + N + ' × ' + I + ' / ' + fm(r / 100) + ' = ' + sci(B, 3) + ' T = <b>' + fm(B * 1e3, 3) + ' mT</b>.' }; } },
          { name: 'Short bar magnet', gen: function (R) { var p = R.pick([0.5, 1, 1.2, 2, 2.5, 4, 5]), r = R.pick([10, 15, 20, 25, 30, 40]), ax = R.int(0, 1) === 1, rm = r / 100, B = 1e-7 * (ax ? 2 : 1) * p / Math.pow(rm, 3);
            return { q: 'A short bar magnet has a magnetic moment of <b>' + p + ' A m²</b>. Find the field at <b>' + r + ' cm</b> from its centre on its <b>' + (ax ? 'axial' : 'equatorial') + ' line</b>.', ans: B * 1e6, unit: 'µT', dp: 2,
              steps: (ax ? 'Axial: B = (μ₀/4π) × 2p<sub>m</sub> / r³ = 10⁻⁷ × 2 × ' + p : 'Equatorial: B = (μ₀/4π) × p<sub>m</sub> / r³ = 10⁻⁷ × ' + p) + ' / (' + fm(rm) + ')³.<br>r³ = ' + sci(Math.pow(rm, 3), 3) + ' m³, so B = ' + sci(B, 3) + ' T = <b>' + fm(B * 1e6) + ' µT</b>, ' + (ax ? 'along p<sub>m</sub> (S to N).' : 'opposite to p<sub>m</sub>.') }; } },
          { name: 'Tangent galvanometer current', gen: function (R) { var N = R.pick([5, 10, 25, 50, 100]), r = R.pick([5, 8, 10, 12, 15]), bh = R.pick([3, 3.5, 3.6, 4]), th = R.pick([30, 45, 60]), I = 2 * (r / 100) * bh * 1e-5 * Math.tan(rad(th)) / (MU0 * N);
            return { q: 'A tangent galvanometer has <b>' + N + ' turns</b> of radius <b>' + r + ' cm</b>. B<sub>H</sub> = <b>' + bh + ' × 10⁻⁵ T</b>. What current gives a deflection of <b>' + th + '°</b>?', ans: I * 1e3, unit: 'mA', dp: 2,
              steps: 'μ₀NI / 2R = B<sub>H</sub> tan θ, so I = 2R B<sub>H</sub> tan θ / μ₀N.<br>I = (2 × ' + fm(r / 100) + ' × ' + bh + ' × 10⁻⁵ × ' + fm(Math.tan(rad(th)), 4) + ') / (4π × 10⁻⁷ × ' + N + ') = ' + fm(I, 5) + ' A = <b>' + fm(I * 1e3) + ' mA</b>.' }; } }
        ]
      },
      {
        id: 'forcecalc', icon: '🌀', title: 'Charges and conductors in a field', desc: 'New numbers every time: radius of the circular path, cyclotron frequency and energy, the velocity selector, and the force on a wire and between two wires.', type: 'calc',
        gens: [
          { name: 'Radius of the path (ions)', gen: function (R) { var P = R.pick([['proton', 1.67e-27, 1, 'q = 1.6 × 10⁻¹⁹ C, m = 1.67 × 10⁻²⁷ kg'], ['deuteron', 3.34e-27, 1, 'q = 1.6 × 10⁻¹⁹ C, m = 3.34 × 10⁻²⁷ kg'], ['alpha particle', 6.68e-27, 2, 'q = 3.2 × 10⁻¹⁹ C, m = 6.68 × 10⁻²⁷ kg']]), vm = R.pick([1, 2, 3, 4, 5, 6, 8]), ve = R.pick([5, 6]), v = vm * Math.pow(10, ve), B = R.pick([0.1, 0.2, 0.25, 0.4, 0.5, 0.8, 1, 1.5]), q = P[2] * QE, r = P[1] * v / (q * B);
            return { q: 'A <b>' + P[0] + '</b> (' + P[3] + ') enters a uniform field of <b>' + B + ' T</b> at right angles with speed <b>' + vm + ' × 10' + sup(ve) + ' m s⁻¹</b>. Find the radius of its path.', ans: r * 100, unit: 'cm', dp: 2,
              steps: 'r = mv / qB = (' + sci(P[1]) + ' × ' + vm + ' × 10' + sup(ve) + ') / (' + sci(q) + ' × ' + B + ').<br>r = ' + sci(r, 3) + ' m = <b>' + fm(r * 100) + ' cm</b>.' }; } },
          { name: 'Radius of the path (electron)', gen: function (R) { var v = R.pick([1, 2, 3, 5, 8]), B = R.pick([1, 2, 5, 10, 20]), r = ME * v * 1e6 / (QE * B * 1e-3);
            return { q: 'An electron moves at <b>' + v + ' × 10⁶ m s⁻¹</b> at right angles to a field of <b>' + B + ' mT</b>. Find the radius of its path (m = 9.11 × 10⁻³¹ kg).', ans: r * 1000, unit: 'mm', dp: 2,
              steps: 'r = mv / eB = (9.11 × 10⁻³¹ × ' + v + ' × 10⁶) / (1.6 × 10⁻¹⁹ × ' + B + ' × 10⁻³).<br>r = ' + sci(r, 3) + ' m = <b>' + fm(r * 1000) + ' mm</b>.' }; } },
          { name: 'Cyclotron frequency', gen: function (R) { var P = R.pick([['protons', 1.67e-27], ['deuterons', 3.34e-27]]), B = R.pick([0.5, 0.8, 1, 1.2, 1.5, 1.8, 2]), f = QE * B / (2 * Math.PI * P[1]);
            return { q: 'Find the oscillator frequency needed to accelerate <b>' + P[0] + '</b> (m = ' + sci(P[1]) + ' kg, q = 1.6 × 10⁻¹⁹ C) in a cyclotron with a field of <b>' + B + ' T</b>.', ans: f / 1e6, unit: 'MHz', dp: 2,
              steps: 'Resonance: f = qB / 2πm = (1.6 × 10⁻¹⁹ × ' + B + ') / (2π × ' + sci(P[1]) + ').<br>f = ' + sci(f, 3) + ' Hz = <b>' + fm(f / 1e6) + ' MHz</b>.' }; } },
          { name: 'Cyclotron energy', gen: function (R) { var B = R.pick([0.5, 0.8, 1, 1.2, 1.5]), r = R.pick([0.2, 0.3, 0.4, 0.5, 0.6, 0.8]), K = QE * QE * B * B * r * r / (2 * MP);
            return { q: 'A cyclotron with a field of <b>' + B + ' T</b> has dees of radius <b>' + r + ' m</b>. Find the maximum kinetic energy of the protons in MeV (m = 1.67 × 10⁻²⁷ kg, 1 MeV = 1.6 × 10⁻¹³ J).', ans: K / 1.6e-13, unit: 'MeV', dp: 2,
              steps: 'KE = q²B²r² / 2m = (1.6 × 10⁻¹⁹)² × ' + B + '² × ' + r + '² / (2 × 1.67 × 10⁻²⁷).<br>KE = ' + sci(K, 3) + ' J = ' + sci(K, 3) + ' / 1.6 × 10⁻¹³ = <b>' + fm(K / 1.6e-13) + ' MeV</b>.' }; } },
          { name: 'Velocity selector', gen: function (R) { var E = R.pick([1, 2, 3, 4, 5, 6, 8]), B = R.pick([0.02, 0.04, 0.05, 0.08, 0.1, 0.2]), v = E * 1e4 / B;
            return { q: 'In a velocity selector, E = <b>' + E + ' × 10⁴ V m⁻¹</b> and B = <b>' + B + ' T</b>, at right angles. Which speed passes undeflected? Give it in units of 10⁵ m s⁻¹.', ans: v / 1e5, unit: '× 10⁵ m s⁻¹', dp: 2,
              steps: 'qE = qvB, so v = E/B = ' + E + ' × 10⁴ / ' + B + ' = ' + sci(v) + ' m s⁻¹.<br>In units of 10⁵ m s⁻¹ this is <b>' + fm(v / 1e5) + '</b>. The speed does not depend on the charge or mass.' }; } },
          { name: 'Force on a conductor', gen: function (R) { var B = R.pick([0.05, 0.1, 0.2, 0.25, 0.4, 0.5, 0.8]), I = R.pick([0.5, 1, 2, 3, 4, 5, 10]), l = R.pick([5, 10, 20, 25, 40, 50]), th = R.pick([30, 45, 60, 90]), Fn = B * I * (l / 100) * Math.sin(rad(th));
            return { q: 'A straight wire of length <b>' + l + ' cm</b> carries <b>' + I + ' A</b> at <b>' + th + '°</b> to a uniform field of <b>' + B + ' T</b>. Find the force on it.', ans: Fn * 1e3, unit: 'mN', dp: 2,
              steps: 'F = BIl sin θ = ' + B + ' × ' + I + ' × ' + fm(l / 100) + ' × sin ' + th + '° = ' + B + ' × ' + I + ' × ' + fm(l / 100) + ' × ' + fm(Math.sin(rad(th)), 4) + '.<br>F = ' + fm(Fn, 5) + ' N = <b>' + fm(Fn * 1e3) + ' mN</b>.' }; } },
          { name: 'Force between parallel wires', gen: function (R) { var a = R.pick([1, 2, 3, 4, 5, 6, 8, 10, 15, 20]), b = R.pick([1, 2, 3, 4, 5, 6, 8, 10, 15, 20]), d = R.pick([1, 2, 4, 5, 8, 10, 15, 20]), same = R.int(0, 1) === 1, f = 2e-7 * a * b / (d / 100);
            return { q: 'Two long parallel wires <b>' + d + ' cm</b> apart carry <b>' + a + ' A</b> and <b>' + b + ' A</b> in <b>' + (same ? 'the same direction' : 'opposite directions') + '</b>. Find the force per metre on each wire.', ans: f * 1e6, unit: 'µN m⁻¹', dp: 2,
              steps: 'F/l = μ₀I₁I₂ / 2πr = 2 × 10⁻⁷ × ' + a + ' × ' + b + ' / ' + fm(d / 100) + ' = ' + sci(f, 3) + ' N m⁻¹ = <b>' + fm(f * 1e6) + ' µN m⁻¹</b>, ' + (same ? 'attractive (same direction).' : 'repulsive (opposite directions).') }; } }
        ]
      },
      {
        id: 'galvcalc', icon: '🎚️', title: 'Galvanometer, ammeter and voltmeter', desc: 'New numbers every time: the shunt for an ammeter, the series resistance for a voltmeter, the torque on a coil and the deflection of a galvanometer.', type: 'calc',
        gens: [
          { name: 'Shunt for an ammeter', gen: function (R) { var Rg = R.pick([20, 25, 40, 50, 60, 80, 100, 120]), Ig = R.pick([1, 2, 2.5, 4, 5, 10]), I = R.pick([1, 2, 5, 10]), S = (Ig / 1000) * Rg / (I - Ig / 1000);
            return { q: 'A galvanometer of resistance <b>' + Rg + ' Ω</b> gives full-scale deflection for <b>' + Ig + ' mA</b>. Find the shunt needed to make it an ammeter of range 0 to <b>' + I + ' A</b>. Give it in milliohm.', ans: S * 1000, unit: 'mΩ', dp: 2,
              steps: 'S = I<sub>g</sub> R<sub>g</sub> / (I − I<sub>g</sub>) = (' + fm(Ig / 1000, 4) + ' × ' + Rg + ') / (' + I + ' − ' + fm(Ig / 1000, 4) + ') = ' + fm(Ig / 1000 * Rg, 4) + ' / ' + fm(I - Ig / 1000, 4) + '.<br>S = ' + fm(S, 5) + ' Ω = <b>' + fm(S * 1000) + ' mΩ</b>, joined in parallel.' }; } },
          { name: 'Series resistance for a voltmeter', gen: function (R) { var Rg = R.pick([20, 25, 40, 50, 60, 80, 100, 120]), Ig = R.pick([1, 2, 2.5, 4, 5]), V = R.pick([3, 5, 10, 15, 20, 30, 50, 100]), Rh = V / (Ig / 1000) - Rg;
            return { q: 'A galvanometer of resistance <b>' + Rg + ' Ω</b> gives full-scale deflection for <b>' + Ig + ' mA</b>. Find the resistance to be joined in series to make it a voltmeter of range 0 to <b>' + V + ' V</b>. Give it in kilohm.', ans: Rh / 1000, unit: 'kΩ', dp: 3,
              steps: 'R<sub>h</sub> = V / I<sub>g</sub> − R<sub>g</sub> = ' + V + ' / ' + fm(Ig / 1000, 4) + ' − ' + Rg + ' = ' + fm(V / (Ig / 1000)) + ' − ' + Rg + ' = ' + fm(Rh) + ' Ω = <b>' + fm(Rh / 1000, 3) + ' kΩ</b>, joined in series.' }; } },
          { name: 'Torque on a coil', gen: function (R) { var N = R.pick([20, 50, 100, 200]), I = R.pick([0.2, 0.5, 1, 2]), D = R.pick([[2, 3], [4, 5], [5, 10], [10, 10], [8, 12]]), B = R.pick([0.05, 0.1, 0.2, 0.5, 1]), th = R.pick([30, 45, 60, 90]), A = D[0] * D[1] * 1e-4, t = N * I * A * B * Math.sin(rad(th));
            return { q: 'A rectangular coil of <b>' + N + ' turns</b>, <b>' + D[0] + ' cm × ' + D[1] + ' cm</b>, carries <b>' + I + ' A</b> in a field of <b>' + B + ' T</b>. The normal to the coil makes <b>' + th + '°</b> with the field. Find the torque.', ans: t * 1e3, unit: 'mN m', dp: 3,
              steps: 'A = ' + D[0] + ' × ' + D[1] + ' cm² = ' + sci(A) + ' m².<br>τ = NIAB sin θ = ' + N + ' × ' + I + ' × ' + sci(A) + ' × ' + B + ' × ' + fm(Math.sin(rad(th)), 4) + ' = ' + sci(t, 3) + ' N m = <b>' + fm(t * 1e3, 3) + ' mN m</b>.' }; } },
          { name: 'Galvanometer deflection', gen: function (R) { var N, A, B, K, I, th, k;
            for (k = 0; k < 40; k++) { N = R.pick([50, 100, 150, 200]); A = R.pick([1, 2, 3, 4, 5]); B = R.pick([0.1, 0.2, 0.25, 0.5]); K = R.pick([1, 2, 5, 10]); I = R.pick([5, 10, 20, 25, 50]); th = N * A * 1e-4 * B * I * 1e-6 / (K * 1e-6); if (th * 180 / Math.PI >= 2 && th * 180 / Math.PI <= 80) break; }
            if (!(th * 180 / Math.PI >= 2 && th * 180 / Math.PI <= 80)) { N = 100; A = 4; B = 0.1; K = 1; I = 50; th = N * A * 1e-4 * B * I * 1e-6 / (K * 1e-6); }
            return { q: 'A moving coil galvanometer has <b>' + N + ' turns</b> of area <b>' + A + ' cm²</b> in a radial field of <b>' + B + ' T</b>. The suspension constant is <b>' + K + ' × 10⁻⁶ N m rad⁻¹</b>. Find the deflection, in degrees, for a current of <b>' + I + ' µA</b>.', ans: th * 180 / Math.PI, unit: '°', dp: 2,
              steps: 'NBIA = Kθ, so θ = NABI / K = (' + N + ' × ' + A + ' × 10⁻⁴ × ' + B + ' × ' + I + ' × 10⁻⁶) / (' + K + ' × 10⁻⁶).<br>θ = ' + fm(th, 4) + ' rad = ' + fm(th, 4) + ' × 180/π = <b>' + fm(th * 180 / Math.PI) + '°</b>.' }; } }
        ]
      },
      {
        id: 'coilplot', icon: '📈', title: 'Field along the axis of a coil', desc: 'Move the sliders to change the radius, turns and current, and a point on the axis. The orange curve is the exact field; the navy curve is the dipole formula, which matches far from the coil.', type: 'custom',
        html: function (S) {
          if (S.R == null) S.R = 10;
          if (S.N == null) S.N = 20;
          if (S.I == null) S.I = 2;
          if (S.z == null) S.z = 10;
          var row = function (k, lab, mn, mx, st, v, u) { return '<label class="oc-mono" style="font-size:12px;display:flex;flex-wrap:wrap;gap:6px 10px;align-items:center;margin:6px 0">' + lab + ' <input type="range" data-k="' + k + '" min="' + mn + '" max="' + mx + '" step="' + st + '" value="' + v + '" style="flex:1;max-width:320px;min-width:140px"><b data-show="' + k + '">' + v + '</b> ' + u + '</label>'; };
          return row('R', 'Radius R', 2, 20, 1, S.R, 'cm') + row('N', 'Turns N', 1, 100, 1, S.N, '') + row('I', 'Current I', 0.5, 5, 0.5, S.I, 'A') + row('z', 'Point on axis z', -30, 30, 1, S.z, 'cm') +
            '<canvas id="coilcv" style="width:100%;height:300px;background:#fff;border:1px solid var(--line);border-radius:14px;display:block"></canvas><div id="coilout" class="oc-out"></div>' +
            '<p class="oc-small" style="margin-top:6px">Horizontal axis: z in cm (distance from the centre along the axis). Vertical axis: B in µT. B = μ₀NIR² / 2(R² + z²)^(3/2); dipole form B = (μ₀/4π) 2NIA / z³.</p>';
        },
        update: function (S, api) {
          var o = api.$('#coilout'); if (!o) return;
          var Rm = (+S.R || 10) / 100, N = +S.N || 1, I = +S.I || 1, z = (+S.z || 0) / 100;
          var Bz = function (zz) { return MU0 * N * I * Rm * Rm / (2 * Math.pow(Rm * Rm + zz * zz, 1.5)) * 1e6; };
          var Bd = function (zz) { return 1e-7 * 2 * N * I * Math.PI * Rm * Rm / Math.pow(Math.abs(zz), 3) * 1e6; };
          var B0 = Bz(0), Bp = Bz(z), pm = N * I * Math.PI * Rm * Rm;
          o.innerHTML = '<div class="oc-eq">Centre: B = μ₀NI/2R = ' + api.num(B0, 2) + ' µT &nbsp;·&nbsp; at z = ' + api.num(z * 100, 0) + ' cm: B = ' + api.num(Bp, 2) + ' µT' + (Math.abs(z) > 0 ? ' &nbsp;·&nbsp; dipole formula: ' + api.num(Bd(z), 2) + ' µT' : '') + '</div>' +
            '<p style="margin-top:6px;color:var(--ink)">Magnetic moment p<sub>m</sub> = NIA = ' + api.num(pm, 4) + ' A m². ' + (Math.abs(z) === 0 ? 'At the centre the field is largest.' : Math.abs(z) >= 3 * Rm ? 'Here z is at least 3R, so the dipole formula is within about ' + api.num(Math.abs(Bd(z) / Bp - 1) * 100, 1) + '% of the exact value: the coil behaves as a magnetic dipole.' : 'Close to the coil the dipole formula is far off (by ' + api.num(Math.abs(Bd(z) / Bp - 1) * 100, 0) + '%). Move the point further than about 3R.') + '</p>';
          api.plot('coilcv', { x: [-30, 30], y: [0, B0 * 1.15], fns: [{ f: function (x) { return Bz(x / 100); }, col: '#FF6B0A' }, { f: function (x) { return Math.abs(x) < 0.5 ? NaN : Bd(x / 100); }, col: '#0E3A8A', w: 1.6 }], pts: [{ x: z * 100, y: Bp, col: '#1F8B5C', label: api.num(Bp, 1) + ' µT' }] });
        }
      },
      {
        id: 'matsort', icon: '🧲', title: 'Dia, para or ferro?', desc: 'Sort each material or property into diamagnetic, paramagnetic or ferromagnetic, then read why.', type: 'sort',
        cats: ['Diamagnetic', 'Paramagnetic', 'Ferromagnetic'],
        items: [
          ['Bismuth', 0, 'Bismuth is the classic diamagnet: it is weakly repelled by a strong magnet.'],
          ['Copper and water', 0, 'Both have small negative susceptibility (copper −0.98 × 10⁻⁵).'],
          ['Susceptibility is negative', 0, 'Only diamagnets are magnetised opposite to the applied field.'],
          ['μr slightly less than 1', 0, 'χ = μr − 1 is negative, so μr is just below 1.'],
          ['A superconductor below its critical temperature', 0, 'It expels the field completely (Meissner effect): a perfect diamagnet.'],
          ['Susceptibility hardly depends on temperature', 0, 'Diamagnetism comes from induced orbital moments, which do not depend on thermal agitation.'],
          ['Aluminium and platinum', 1, 'They have small positive susceptibility (aluminium 2.3 × 10⁻⁵).'],
          ['Liquid oxygen', 1, 'Oxygen is paramagnetic: it is pulled into the strong field between magnet poles.'],
          ['Obeys Curie’s law χ = C/T', 1, 'Curie’s law describes paramagnets.'],
          ['Small positive χ, μr slightly more than 1', 1, 'The atoms have permanent moments that line up only weakly with the field.'],
          ['Iron, nickel and cobalt', 2, 'These are the common ferromagnetic elements.'],
          ['Has domains and shows hysteresis', 2, 'Domains of aligned moments grow and rotate in a field; B lags behind H.'],
          ['Large positive χ; μr in the thousands', 2, 'Domains make magnetisation very easy.'],
          ['Becomes paramagnetic above the Curie temperature', 2, 'Thermal agitation destroys the domains; above T<sub>C</sub>, χ = C/(T − T<sub>C</sub>).']
        ]
      },
      {
        id: 'cycorder', icon: '🔁', title: 'Working of a cyclotron, in order', desc: 'Put the steps of one acceleration in a cyclotron in the right order.', type: 'order',
        items: [
          'The ion source at the centre of the gap releases a positive ion.',
          'The ion is attracted into the dee that is at negative potential at that moment.',
          'Inside the dee there is no electric field; the magnetic field bends the ion round a semicircle.',
          'The ion reaches the gap again just as the oscillator reverses the polarity of the dees.',
          'The electric field across the gap accelerates the ion into the other dee with more speed.',
          'With more speed the ion moves in a bigger semicircle, so the path is a spiral, while the time per semicircle stays the same.',
          'Near the edge, a deflector plate sends the high-energy ions out of the dees to strike the target.'
        ],
        done: 'Right. The oscillator frequency equals qB/2πm (resonance), so every crossing of the gap adds energy.'
      }
    ],
    quiz: [
      { t: 'MCQ', topic: 'earth', q: 'The angle of dip at the magnetic poles of the Earth is', o: ['0°', '45°', '90°', '180°'], a: 2, why: 'At a magnetic pole the Earth’s field is vertical, so B<sub>H</sub> = 0 and the dip I = 90°. At the magnetic equator it is 0°.' },
      { t: 'MCQ', topic: 'earth', q: 'The SI unit of magnetic dipole moment is', o: ['A m⁻¹', 'A m²', 'N A⁻¹ m⁻¹', 'Wb m⁻²'], a: 1, why: 'p = q × 2l, pole strength (A m) times length (m), so A m². A m⁻¹ is the unit of H and M; N A⁻¹ m⁻¹ and Wb m⁻² are the tesla.' },
      { t: 'MCQ', topic: 'earth', q: 'A bar magnet of dipole moment p is cut into two equal halves perpendicular to its length. The dipole moment of each half is', o: ['p', '2p', 'p/4', 'p/2'], a: 3, why: 'Each half keeps the same pole strength but has half the length, so its moment is q × l = p/2.' },
      { t: 'MCQ', topic: 'dipole', q: 'For a short bar magnet, the ratio of the magnitudes of the field on the axial line to that on the equatorial line, at the same distance, is', o: ['2 : 1', '1 : 2', '1 : 1', '4 : 1'], a: 0, why: 'Axial field is (μ₀/4π)2p/r³ and equatorial field is (μ₀/4π)p/r³, so the ratio is 2 : 1.' },
      { t: 'MCQ', topic: 'dipole', q: 'Far from a short bar magnet, its magnetic field varies with distance r as', o: ['1/r', '1/r²', '1/r³', '1/r⁴'], a: 2, why: 'Both the axial and the equatorial fields of a short magnet are proportional to p/r³.' },
      { t: 'MCQ', topic: 'torque', q: 'The potential energy of a bar magnet in a uniform magnetic field is maximum when the angle between its dipole moment and the field is', o: ['90°', '0°', '45°', '180°'], a: 3, why: 'U = −pB cos θ is largest, +pB, when cos θ = −1, that is θ = 180° (anti-parallel, unstable equilibrium).' },
      { t: 'MCQ', topic: 'torque', q: 'A magnet of moment 2 A m² is placed at 30° to a uniform field of 0.5 T. The torque on it is', o: ['0.5 N m', '1 N m', '0.87 N m', '2 N m'], a: 0, why: 'τ = pB sin θ = 2 × 0.5 × sin 30° = 2 × 0.5 × 0.5 = 0.5 N m.' },
      { t: 'MCQ', topic: 'materials', q: 'The magnetic susceptibility of a diamagnetic substance is', o: ['small and positive', 'large and positive', 'small and negative', 'zero'], a: 2, why: 'Diamagnets are magnetised opposite to the field, so χ is negative (for example copper, −0.98 × 10⁻⁵).' },
      { t: 'MCQ', topic: 'materials', q: 'Soft iron is preferred for the core of an electromagnet because it has', o: ['high retentivity and high coercivity', 'low coercivity and small hysteresis loss', 'negative susceptibility', 'a hysteresis loop of large area'], a: 1, why: 'A soft material loses its magnetism when the current stops (low retentivity and coercivity) and wastes little energy per cycle (thin loop).' },
      { t: 'MCQ', topic: 'materials', q: 'According to Curie’s law, the susceptibility of a paramagnetic material', o: ['is inversely proportional to the absolute temperature', 'is directly proportional to the absolute temperature', 'does not depend on temperature', 'is proportional to the square of the temperature'], a: 0, why: 'Curie’s law: χ = C/T. Thermal agitation upsets the alignment of the atomic moments more at higher temperature.' },
      { t: 'MCQ', topic: 'biot', q: 'The magnetic field at a distance of 10 cm from a long straight wire carrying 10 A is', o: ['2 × 10⁻⁵ T', '2 × 10⁻⁶ T', '10⁻⁵ T', '4π × 10⁻⁵ T'], a: 0, why: 'B = μ₀I/2πa = 2 × 10⁻⁷ × 10 / 0.1 = 2 × 10⁻⁵ T.' },
      { t: 'MCQ', topic: 'biot', q: 'According to the Biot–Savart law, the magnetic field due to a current element is zero at points', o: ['at 45° to the element', 'perpendicular to the element', 'at any distance r from it', 'on the line of the element'], a: 3, why: 'dB ∝ sin θ, where θ is the angle between dl and r. On the line of the element θ = 0°, so dB = 0.' },
      { t: 'MCQ', topic: 'coil', q: 'The magnetic field at the centre of a circular coil of N turns and radius R carrying current I is', o: ['μ₀NI/2πR', 'μ₀NI/2R', 'μ₀NI/R', 'μ₀NIR/2'], a: 1, why: 'Put z = 0 in B = μ₀NIR²/2(R² + z²)^(3/2) to get μ₀NI/2R.' },
      { t: 'MCQ', topic: 'coil', q: 'A tangent galvanometer gives the most accurate result when the deflection is about', o: ['0°', '30°', '45°', '90°'], a: 2, why: 'The relative error in the current is smallest when sin 2θ is largest, that is at θ = 45°.' },
      { t: 'MCQ', topic: 'ampere', q: 'A long solenoid has 1000 turns per metre and carries 1 A. The field inside it is', o: ['4π × 10⁻⁷ T', '2 × 10⁻⁴ T', '10⁻³ T', '4π × 10⁻⁴ T'], a: 3, why: 'B = μ₀nI = 4π × 10⁻⁷ × 1000 × 1 = 4π × 10⁻⁴ T (about 1.26 × 10⁻³ T).' },
      { t: 'MCQ', topic: 'ampere', q: 'The magnetic field in the open space enclosed by a toroid (the hole of the ring) is', o: ['μ₀NI/2πr', 'μ₀nI', 'zero', 'infinite'], a: 2, why: 'An Amperian loop in the hole encloses no current, so B × 2πr = 0 and B = 0.' },
      { t: 'MCQ', topic: 'lorentz', q: 'The work done by the magnetic force on a charge moving in a uniform magnetic field is', o: ['qvB', 'zero', 'qvBr', 'proportional to its speed'], a: 1, why: 'The magnetic force is always perpendicular to the velocity, so F · v = 0: no work is done and the speed does not change.' },
      { t: 'MCQ', topic: 'lorentz', q: 'The period of revolution of a charged particle in a uniform magnetic field', o: ['increases with its speed', 'decreases with its speed', 'does not depend on its speed', 'is proportional to the radius of its path'], a: 2, why: 'T = 2πm/qB depends only on q/m and B. This is why a cyclotron can use a fixed oscillator frequency.' },
      { t: 'MCQ', topic: 'lorentz', q: 'Which of these cannot be accelerated by a cyclotron?', o: ['Protons', 'Deuterons', 'Alpha particles', 'Neutrons'], a: 3, why: 'Neutrons have no charge, so neither the electric field across the gap nor the magnetic field acts on them.' },
      { t: 'MCQ', topic: 'conductor', q: 'Two long parallel wires carry currents in opposite directions. The wires', o: ['attract each other', 'repel each other', 'exert no force on each other', 'turn to become perpendicular'], a: 1, why: 'Unlike (opposite) currents repel; like currents attract. F/l = μ₀I₁I₂/2πr in each case.' },
      { t: 'MCQ', topic: 'mcg', q: 'To convert a galvanometer into a voltmeter, we connect', o: ['a low resistance in parallel', 'a low resistance in series', 'a high resistance in series', 'a high resistance in parallel'], a: 2, why: 'A high series resistance R = V/I<sub>g</sub> − R<sub>g</sub> limits the current to I<sub>g</sub> at full scale and gives the meter a high resistance.' },
      { t: 'MCQ', topic: 'mcg', q: 'In a moving coil galvanometer the field is made radial so that', o: ['the deflecting torque is NBIA at every position of the coil', 'the coil does not rotate', 'the restoring torque becomes zero', 'the resistance of the coil decreases'], a: 0, why: 'In a radial field the plane of the coil is always along B, so sin θ = 1 and τ = NBIA. Then I ∝ θ and the scale is linear.' },
      { t: 'AR', topic: 'torque', as: 'A freely suspended bar magnet in the laboratory rotates but does not move as a whole.', re: 'In a uniform magnetic field the net force on a magnetic dipole is zero, though the torque on it need not be zero.', a: 0, why: 'The Earth’s field is uniform over the small region of the lab, so the forces on the poles cancel while their couple turns the magnet. R explains A.' },
      { t: 'AR', topic: 'lorentz', as: 'The kinetic energy of a charged particle moving in a uniform magnetic field does not change.', re: 'The magnetic force on a moving charge is always parallel to its velocity.', a: 2, why: 'A is true. R is false: the magnetic force is always perpendicular to the velocity, which is why it does no work.' },
      { t: 'AR', topic: 'materials', as: 'Soft iron is used to make permanent magnets.', re: 'Soft iron has high susceptibility and high permeability.', a: 3, why: 'A is false: soft iron has low retentivity and coercivity, so it loses its magnetism; permanent magnets use hard materials such as alnico. R is true.' },
      { t: 'AR', topic: 'conductor', as: 'Two parallel wires carrying currents in the same direction attract each other.', re: 'Like charges repel each other.', a: 1, why: 'Both statements are true, but the force between currents is a magnetic force (each wire in the other’s field), not the electrostatic force between charges. R does not explain A.' },
      { t: 'SA', m: 2, topic: 'earth', q: 'Define declination and dip at a place.', sol: '<b>Declination (D):</b> the angle between the geographic meridian and the magnetic meridian at the place.<br><b>Dip or inclination (I):</b> the angle that the Earth’s total magnetic field makes with the horizontal, measured in the magnetic meridian. It is 0° at the magnetic equator and 90° at the magnetic poles.' },
      { t: 'SA', m: 2, topic: 'earth', q: 'State Gauss’s law for magnetism. What does it tell us?', sol: 'The net magnetic flux through any closed surface is zero: $\\oint\\vec B\\cdot d\\vec A = 0$.<br>It tells us that isolated magnetic poles (monopoles) do not exist: every field line that enters a closed surface also leaves it, because north and south poles always occur together.' },
      { t: 'SA', m: 2, topic: 'materials', q: 'State Curie’s law and the Curie–Weiss law.', sol: '<b>Curie’s law:</b> the susceptibility of a paramagnetic material is inversely proportional to its absolute temperature: $\\chi_m = \\frac{C}{T}$, where C is the Curie constant.<br><b>Curie–Weiss law:</b> above the Curie temperature $T_C$ a ferromagnet becomes paramagnetic and $\\chi_m = \\frac{C}{T - T_C}$.' },
      { t: 'SA', m: 2, topic: 'biot', q: 'State the Biot–Savart law.', sol: 'The magnetic field $d\\vec B$ at a point due to a current element $I\\,d\\vec l$ is directly proportional to the current I, the length dl and the sine of the angle θ between $d\\vec l$ and the line joining the element to the point, and inversely proportional to the square of the distance r:<br>$d\\vec B = \\frac{\\mu_0}{4\\pi}\\frac{I\\,d\\vec l\\times\\hat r}{r^2}$, $dB = \\frac{\\mu_0}{4\\pi}\\frac{I\\,dl\\sin\\theta}{r^2}$.<br>Its direction is perpendicular to both $d\\vec l$ and $\\hat r$.' },
      { t: 'SA', m: 2, topic: 'ampere', q: 'State Ampère’s circuital law.', sol: 'The line integral of the magnetic field round any closed loop is equal to μ₀ times the net current enclosed by the loop:<br>$\\oint\\vec B\\cdot d\\vec l = \\mu_0 I_{enclosed}$.<br>The closed path is called an Amperian loop.' },
      { t: 'SA', m: 2, topic: 'lorentz', q: 'Define one tesla using the force on a moving charge.', sol: 'From $F = qvB\\sin\\theta$, with θ = 90°, $B = \\frac{F}{qv}$.<br>One tesla is the magnetic field in which a charge of 1 C moving with a velocity of 1 m s⁻¹ perpendicular to the field experiences a force of 1 N. So 1 T = 1 N s C⁻¹ m⁻¹ = 1 N A⁻¹ m⁻¹.' },
      { t: 'SA', m: 2, topic: 'conductor', q: 'Define one ampere.', sol: 'One ampere is the steady current which, when passed through each of two infinitely long, straight, parallel conductors of negligible cross-section placed 1 m apart in vacuum, produces between them a force of $2\\times10^{-7}$ N per metre of length.<br>(From $\\frac{F}{l} = \\frac{\\mu_0 I_1I_2}{2\\pi r} = 2\\times10^{-7}\\times\\frac{1\\times1}{1}$.)' },
      { t: 'SA', m: 2, topic: 'mcg', q: 'Define current sensitivity and voltage sensitivity of a moving coil galvanometer.', sol: '<b>Current sensitivity:</b> deflection produced per unit current, $\\frac{\\theta}{I} = \\frac{NAB}{K}$.<br><b>Voltage sensitivity:</b> deflection produced per unit voltage across it, $\\frac{\\theta}{V} = \\frac{NAB}{KR_g}$, where $R_g$ is the galvanometer resistance.' },
      { t: 'SA', m: 2, topic: 'coil', q: 'A circular coil of 20 turns and radius 7 cm carries a current of 0.5 A. Find its magnetic dipole moment.', sol: '$A = \\pi R^2 = 3.14\\times(0.07)^2 = 1.54\\times10^{-2}\\,\\text{m}^2$.<br>$p_m = NIA = 20\\times0.5\\times1.54\\times10^{-2} = $ <b>0.154 A m²</b>.' },
      { t: 'SA', m: 3, topic: 'earth', q: 'At a place the horizontal and vertical components of the Earth’s magnetic field are 0.3 G and 0.4 G. Find the angle of dip and the total field there.', sol: '$\\tan I = \\frac{B_V}{B_H} = \\frac{0.4}{0.3} = 1.333$, so $I = \\tan^{-1}(1.333) = $ <b>53.1°</b>.<br>$B_E = \\sqrt{B_H^2 + B_V^2} = \\sqrt{0.09 + 0.16} = \\sqrt{0.25} = $ <b>0.5 G</b> (= 5 × 10⁻⁵ T).' },
      { t: 'SA', m: 3, topic: 'torque', q: 'Derive an expression for the potential energy of a bar magnet placed in a uniform magnetic field.', sol: '1. At angle θ the torque on the magnet is $\\tau = p_m B\\sin\\theta$; an equal external torque turns it slowly.<br>2. Work for a small turn dθ: $dW = p_m B\\sin\\theta\\,d\\theta$.<br>3. From θ′ to θ: $W = \\int_{\\theta\'}^{\\theta}p_m B\\sin\\theta\\,d\\theta = -p_m B(\\cos\\theta - \\cos\\theta\')$. This is stored as potential energy U.<br>4. With θ′ = 90° as reference: $U = -p_m B\\cos\\theta = -\\vec p_m\\cdot\\vec B$.<br>5. U is minimum ($-p_m B$) at θ = 0° (stable) and maximum ($+p_m B$) at θ = 180° (unstable).' },
      { t: 'SA', m: 3, topic: 'materials', q: 'Compare the properties of diamagnetic, paramagnetic and ferromagnetic materials (any three points).', sol: '<b>Susceptibility:</b> diamagnetic negative and small; paramagnetic positive and small; ferromagnetic positive and large.<br><b>Relative permeability:</b> slightly less than 1; slightly more than 1; very large.<br><b>In a non-uniform field:</b> diamagnets move from stronger to weaker field; paramagnets weakly and ferromagnets strongly move from weaker to stronger field.<br><b>Field lines:</b> pushed out; drawn in slightly; drawn in strongly.<br><b>Temperature:</b> χ nearly independent of T; χ = C/T (Curie); χ = C/(T − T<sub>C</sub>) above the Curie temperature.<br><b>Examples:</b> bismuth, copper, water; aluminium, platinum, oxygen; iron, nickel, cobalt.' },
      { t: 'SA', m: 3, topic: 'coil', q: 'Show that a current loop behaves as a magnetic dipole and obtain its dipole moment.', sol: '1. Field on the axis of a loop of radius R at distance z: $B = \\frac{\\mu_0 IR^2}{2(R^2+z^2)^{3/2}}$.<br>2. For $z \\gg R$: $B \\approx \\frac{\\mu_0 IR^2}{2z^3} = \\frac{\\mu_0}{4\\pi}\\frac{2I(\\pi R^2)}{z^3} = \\frac{\\mu_0}{4\\pi}\\frac{2IA}{z^3}$.<br>3. Axial field of a short bar magnet: $B = \\frac{\\mu_0}{4\\pi}\\frac{2p_m}{z^3}$.<br>4. The two have the same form, so the loop is a magnetic dipole with $p_m = IA$ (NIA for N turns), directed by the right-hand rule (fingers along the current, thumb along $\\vec p_m$).' },
      { t: 'SA', m: 3, topic: 'lorentz', q: 'A proton enters a uniform field of 0.4 T with a speed of 2 × 10⁶ m s⁻¹ at 30° to the field. Find the radius and pitch of its helical path. (m = 1.67 × 10⁻²⁷ kg, q = 1.6 × 10⁻¹⁹ C)', sol: 'Components: $v_\\perp = v\\sin30^\\circ = 1\\times10^6$ m s⁻¹; $v_\\parallel = v\\cos30^\\circ = 1.732\\times10^6$ m s⁻¹.<br>Radius: $r = \\frac{mv_\\perp}{qB} = \\frac{1.67\\times10^{-27}\\times10^6}{1.6\\times10^{-19}\\times0.4} = $ <b>0.0261 m</b> (2.61 cm).<br>Period: $T = \\frac{2\\pi m}{qB} = \\frac{2\\pi\\times1.67\\times10^{-27}}{6.4\\times10^{-20}} = 1.64\\times10^{-7}$ s.<br>Pitch: $P = v_\\parallel T = 1.732\\times10^6\\times1.64\\times10^{-7} = $ <b>0.284 m</b> (28.4 cm).' },
      { t: 'SA', m: 3, topic: 'conductor', q: 'Two long straight parallel conductors 5 cm apart carry 8 A and 12 A in opposite directions. Find the force on a 2 m length of either wire and state its nature.', sol: '$\\frac{F}{l} = \\frac{\\mu_0 I_1I_2}{2\\pi r} = 2\\times10^{-7}\\times\\frac{8\\times12}{0.05} = 3.84\\times10^{-4}\\,\\text{N m}^{-1}$.<br>For 2 m: $F = 3.84\\times10^{-4}\\times2 = $ <b>7.68 × 10⁻⁴ N</b>.<br>The currents are opposite, so the force is <b>repulsive</b>; the wires feel equal and opposite forces.' },
      { t: 'SA', m: 3, topic: 'mcg', q: 'A galvanometer of resistance 100 Ω gives full-scale deflection for 2 mA. Find the shunt needed to convert it into an ammeter of range 0 to 1 A, and the resistance of the ammeter.', sol: '$S = \\frac{I_g}{I - I_g}R_g = \\frac{0.002}{1 - 0.002}\\times100 = \\frac{0.2}{0.998} = $ <b>0.2004 Ω</b>, in parallel.<br>Ammeter resistance: $R_a = \\frac{R_gS}{R_g + S} = \\frac{100\\times0.2004}{100.2004} = $ <b>0.2 Ω</b> (very small, as an ammeter should be).' },
      { t: 'SA', m: 3, topic: 'ampere', q: 'Using Ampère’s circuital law, find the magnetic field inside a toroid and show that it is zero outside.', sol: '1. A toroid of N turns carries current I. Take circular Amperian loops concentric with it.<br>2. <b>Inside the winding</b> (radius r): B is constant and tangential, so $\\oint\\vec B\\cdot d\\vec l = B\\times2\\pi r$. The loop encloses NI, so $B\\times2\\pi r = \\mu_0 NI$ and $B = \\frac{\\mu_0 NI}{2\\pi r} = \\mu_0 nI$.<br>3. <b>In the hole</b>: the loop encloses no current, so B = 0.<br>4. <b>Outside</b>: each turn passes through the loop twice in opposite directions, the net enclosed current is zero, so B = 0.<br>(Diagram: ring with three dashed circles, loop 1 in the hole, loop 2 in the winding, loop 3 outside.)' },
      { t: 'SA', m: 5, topic: 'dipole', q: 'Derive an expression for the magnetic field at a point on the equatorial line of a bar magnet. Show that for a short magnet it is half the axial field.', sol: '<b>Diagram:</b> bar magnet NS of length 2l, centre O; point C on the perpendicular bisector at OC = r; NC = SC = $\\sqrt{r^2+l^2}$; θ is the angle NC makes with the axis. Show $\\vec B_N$ away from N, $\\vec B_S$ towards S and their resolved parts.<br>1. Place a unit north pole at C. $B_N = B_S = \\frac{\\mu_0}{4\\pi}\\frac{q_m}{r^2+l^2}$.<br>2. $\\vec B_N = -B_N\\cos\\theta\\,\\hat i + B_N\\sin\\theta\\,\\hat j$; $\\vec B_S = -B_S\\cos\\theta\\,\\hat i - B_S\\sin\\theta\\,\\hat j$.<br>3. The $\\hat j$ components cancel; the $\\hat i$ components add: $\\vec B = -\\frac{2\\mu_0}{4\\pi}\\frac{q_m}{r^2+l^2}\\cos\\theta\\,\\hat i$.<br>4. From triangle NOC, $\\cos\\theta = \\frac{l}{\\sqrt{r^2+l^2}}$, so $\\vec B = -\\frac{\\mu_0}{4\\pi}\\frac{q_m(2l)}{(r^2+l^2)^{3/2}}\\hat i = -\\frac{\\mu_0}{4\\pi}\\frac{p_m}{(r^2+l^2)^{3/2}}\\hat i$.<br>5. Short magnet ($r \\gg l$): $\\vec B_{eq} = -\\frac{\\mu_0}{4\\pi}\\frac{\\vec p_m}{r^3}$, directed from N to S (opposite to $\\vec p_m$).<br>6. The axial field of a short magnet is $\\frac{\\mu_0}{4\\pi}\\frac{2p_m}{r^3}$. So $B_{eq} = \\frac{1}{2}B_{axial}$, and the two are opposite in direction.' },
      { t: 'SA', m: 5, topic: 'biot', q: 'Using the Biot–Savart law, obtain the magnetic field at a point due to a long straight conductor carrying a current.', sol: '<b>Diagram:</b> long wire YY′ with current I upwards; P at perpendicular distance a (OP); element dl (AB) at distance r from P; φ the angle between AP and OP; φ₁ and φ₂ the angles of the ends; dB into the page at P.<br>1. By the Biot–Savart law: $dB = \\frac{\\mu_0}{4\\pi}\\frac{I\\,dl\\sin\\theta}{r^2}$, into the page for every element.<br>2. Draw AC ⟂ BP: $AC = dl\\sin\\theta = r\\,d\\phi$.<br>3. So $dB = \\frac{\\mu_0 I}{4\\pi}\\frac{d\\phi}{r}$; with $r = \\frac{a}{\\cos\\phi}$: $dB = \\frac{\\mu_0 I}{4\\pi a}\\cos\\phi\\,d\\phi$.<br>4. Integrate: $B = \\frac{\\mu_0 I}{4\\pi a}\\int_{-\\phi_1}^{\\phi_2}\\cos\\phi\\,d\\phi = \\frac{\\mu_0 I}{4\\pi a}(\\sin\\phi_1 + \\sin\\phi_2)$.<br>5. For an infinitely long wire, $\\phi_1 = \\phi_2 = 90^\\circ$: $B = \\frac{\\mu_0 I}{2\\pi a}$.<br>6. The field lines are concentric circles; the direction is given by the right-hand thumb rule.' },
      { t: 'SA', m: 5, topic: 'coil', q: 'Derive an expression for the magnetic field at a point on the axis of a circular coil carrying current. Deduce the field at its centre.', sol: '<b>Diagram:</b> coil of radius R, centre O, current I; P on the axis at OP = z; elements at diametrically opposite points C and D, each at $r = \\sqrt{R^2+z^2}$ from P; dB from each perpendicular to the line joining it to P, resolved along and across the axis.<br>1. For each element θ = 90°: $dB = \\frac{\\mu_0}{4\\pi}\\frac{I\\,dl}{R^2+z^2}$.<br>2. Components $dB\\cos\\phi$ across the axis from C and D cancel; components $dB\\sin\\phi$ along the axis add.<br>3. $\\sin\\phi = \\frac{R}{\\sqrt{R^2+z^2}}$, so $B = \\frac{\\mu_0 I}{4\\pi}\\frac{R}{(R^2+z^2)^{3/2}}\\oint dl$.<br>4. $\\oint dl = 2\\pi R$: $B = \\frac{\\mu_0 IR^2}{2(R^2+z^2)^{3/2}}$; for N turns $B = \\frac{\\mu_0 NIR^2}{2(R^2+z^2)^{3/2}}$, along the axis.<br>5. At the centre z = 0: $B = \\frac{\\mu_0 NI}{2R}$.<br>6. Direction: curl the right-hand fingers along the current; the thumb points along B.' },
      { t: 'SA', m: 5, topic: 'lorentz', q: 'Explain the principle, construction and working of a cyclotron. Obtain the expression for the kinetic energy of the ions and state its limitations.', sol: '<b>Principle:</b> a charged particle moving at right angles to a uniform magnetic field moves in a circle with a period $T = \\frac{2\\pi m}{qB}$ that does not depend on its speed; it can be accelerated repeatedly by an alternating electric field of the same frequency.<br><b>Construction</b> (diagram: two D-shaped dees with a gap, source S at the centre, oscillator across the dees, deflector plate, target T, field perpendicular to the dees): two hollow semicircular metal dees in an evacuated chamber, placed between the poles of an electromagnet giving a uniform field; a high-frequency oscillator across the dees.<br><b>Working:</b> a positive ion from S is drawn into the dee at negative potential; inside it moves in a semicircle under the magnetic field; when it returns to the gap the polarity has reversed, so it is accelerated into the other dee; this repeats, the radius grows, the path is a spiral, and a deflector plate finally sends the ions to the target.<br><b>Resonance condition:</b> $f_{osc} = \\frac{qB}{2\\pi m}$.<br><b>Kinetic energy:</b> at the maximum radius r, $r = \\frac{mv}{qB}$, so $v = \\frac{qBr}{m}$ and $KE = \\frac{1}{2}mv^2 = \\frac{q^2B^2r^2}{2m}$.<br><b>Limitations:</b> (1) the speed cannot exceed a limit, as the relativistic increase of mass breaks resonance; (2) electrons cannot be accelerated (very small mass, they reach such speeds quickly); (3) neutral particles such as neutrons cannot be accelerated.' },
      { t: 'SA', m: 5, topic: 'mcg', q: 'Describe the principle, construction and working of a moving coil galvanometer. Define its figure of merit and current sensitivity.', sol: '<b>Principle:</b> a current-carrying coil placed in a magnetic field experiences a torque.<br><b>Construction</b> (diagram: concave pole pieces N and S, soft iron cylinder, coil, phosphor bronze suspension with mirror, lamp and scale): a rectangular coil of many turns of fine insulated copper wire on a light non-magnetic frame hangs by a phosphor bronze strip between concave pole pieces of a strong magnet; a soft iron cylinder inside the coil makes the field radial; a mirror on the strip reflects light onto a scale.<br><b>Working:</b> current I in the coil produces a deflecting torque $\\tau_d = NBIA$ (radial field, so the plane of the coil is always along B). The twisted strip produces a restoring torque $\\tau_r = K\\theta$. At equilibrium $NBIA = K\\theta$, so $I = \\frac{K}{NAB}\\theta = G\\theta$: the deflection is proportional to the current.<br><b>Figure of merit:</b> the current required for a deflection of one division, $G = \\frac{K}{NAB}$.<br><b>Current sensitivity:</b> deflection per unit current, $\\frac{\\theta}{I} = \\frac{NAB}{K}$; it is increased by more turns, larger area, stronger field and a weaker suspension (smaller K).' }
    ],
    cards: [
      ['Three elements of the Earth’s field', 'Declination D, dip I, horizontal component $B_H$.'],
      ['Dip at the magnetic equator and poles', '0° at the equator, 90° at the poles.'],
      ['Direction of the magnetic dipole moment', 'From the south pole to the north pole of the magnet.'],
      ['Magnetic length', 'About 5/6 of the geometrical length.'],
      ['Gauss’s law for magnetism', '$\\oint\\vec B\\cdot d\\vec A = 0$: no magnetic monopoles.'],
      ['Axial field of a short magnet', '$\\frac{\\mu_0}{4\\pi}\\frac{2p_m}{r^3}$, along $\\vec p_m$.'],
      ['Equatorial field of a short magnet', '$\\frac{\\mu_0}{4\\pi}\\frac{p_m}{r^3}$, opposite to $\\vec p_m$.'],
      ['Potential energy of a dipole', '$U = -\\vec p_m\\cdot\\vec B$; least when parallel.'],
      ['Susceptibility and permeability', '$\\chi_m = \\frac{M}{H}$, $\\chi_m = \\mu_r - 1$; both unitless.'],
      ['Curie’s law', '$\\chi_m = \\frac{C}{T}$ for paramagnets.'],
      ['Meissner effect', 'A superconductor expels magnetic field: a perfect diamagnet.'],
      ['Retentivity vs coercivity', 'B left at H = 0, vs reverse H needed to make B zero.'],
      ['Biot–Savart law', '$dB = \\frac{\\mu_0}{4\\pi}\\frac{I\\,dl\\sin\\theta}{r^2}$'],
      ['Field at the centre of a coil', '$\\frac{\\mu_0 NI}{2R}$'],
      ['Tangent law', '$B = B_H\\tan\\theta$'],
      ['Bohr magneton', '$\\frac{eh}{4\\pi m} = 9.27\\times10^{-24}\\,\\text{A m}^2$'],
      ['Ampère’s circuital law', '$\\oint\\vec B\\cdot d\\vec l = \\mu_0 I_{enclosed}$'],
      ['Solenoid and toroid', '$\\mu_0 nI$ and $\\frac{\\mu_0 NI}{2\\pi r}$; toroid field zero outside.'],
      ['Radius and frequency in a field', '$r = \\frac{mv}{qB}$, $f = \\frac{qB}{2\\pi m}$'],
      ['Velocity selector', '$v = E/B$'],
      ['Cyclotron energy', '$KE = \\frac{q^2B^2r^2}{2m}$'],
      ['Force between parallel wires', '$\\frac{F}{l} = \\frac{\\mu_0 I_1I_2}{2\\pi r}$; like currents attract.'],
      ['Shunt and series resistance', '$S = \\frac{I_g R_g}{I - I_g}$; $R_h = \\frac{V}{I_g} - R_g$'],
      ['Why a radial field?', 'So the torque is NBIA at every angle and I ∝ θ.']
    ],
    exam: {
      intro: 'Unit 3 is long and derivation-heavy, so it carries a good share of the paper: expect one-mark questions, a definition or two in Part II, a numerical or short derivation in Part III, and at least one 5-mark derivation or description in Part IV.',
      steps: [
        'Learn the derivations in pairs that share a method: axial and equatorial field (two poles added); straight wire and coil (Biot–Savart, then integrate); solenoid and toroid (Ampère’s law); torque on a magnet and on a loop (couple).',
        'For every 5-mark answer draw the figure first, label every point and angle used in the steps, and end with a boxed result.',
        'Keep a one-page list of definitions: declination, dip, tesla, ampere, Biot–Savart, Ampère’s law, tangent law, Curie’s law, retentivity, coercivity, figure of merit, current and voltage sensitivity.',
        'Practise numericals until the shortcuts are automatic: μ₀/4π = 10⁻⁷, μ₀/2π = 2 × 10⁻⁷, 1 MeV = 1.6 × 10⁻¹³ J.',
        'Memorise the three comparison tables: dia, para and ferro; soft and hard materials; ammeter and voltmeter.'
      ],
      present: [
        'Write the formula, then the substitution with units, then the answer with its unit and direction.',
        'Use vector notation where the book does (p<sub>m</sub> × B, I l × B, q v × B), and state directions in words: along p<sub>m</sub>, into the page, towards the other wire.',
        'In descriptive answers (tangent galvanometer, cyclotron, moving coil galvanometer) use the headings principle, construction, working, formula and limitations or precautions.'
      ],
      traps: [
        'Taking θ in τ = NIAB sin θ as the angle between the plane of the coil and B; it is the angle between the normal and B.',
        'Mixing up the equatorial denominator $(r^2+l^2)^{3/2}$ with the axial $(r^2-l^2)^2$.',
        'Saying the magnetic force increases the speed of ions in a cyclotron; only the electric field across the gap does work.',
        'Using the diameter of a coil as its radius, and centimetres instead of metres.',
        'Calling like currents repulsive.'
      ],
      plan: [
        ['Week 1', 'Topics 1 to 4: Earth, dipole fields, torque and energy, materials and hysteresis. Write out the four magnetism derivations twice.'],
        ['Week 2', 'Topics 5 to 7: Biot–Savart, coil and tangent galvanometer, Ampère’s law. Work the field calculator and the coil graph lab.'],
        ['Week 3', 'Topics 8 to 10: Lorentz force, cyclotron, forces on conductors and the galvanometer. Work the force and galvanometer labs.'],
        ['Before the exam', 'Do all practice questions on paper with timed 5-mark answers, then revise the cards and the formula sheet.']
      ]
    }
  };
})();
