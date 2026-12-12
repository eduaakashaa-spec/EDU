/* Physics Studio (TN Class 12), Unit 8: Dual Nature of Radiation and Matter (Volume 2). Data for tnphysics12_core.js. */
(function () {
  'use strict';
  var SUP = { '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹', '-': '⁻' };
  function fm(x, d) { var p = Math.pow(10, d == null ? 2 : d), v = Math.round(x * p) / p; if (v === 0) v = 0; return String(v).replace('-', '−'); }
  function sup(n) { return String(n).split('').map(function (c) { return SUP[c] || c; }).join(''); }
  function sci(x, d) { if (x === 0) return '0'; var e = Math.floor(Math.log(Math.abs(x)) / Math.LN10), m = x / Math.pow(10, e); if (Math.abs(m) >= 9.995) { m /= 10; e += 1; } return fm(m, d == null ? 2 : d) + ' × 10' + sup(e); }

  /* constants as the TN book uses them in its worked examples */
  var H = 6.626e-34, C = 3e8, E = 1.6e-19, ME = 9.1e-31, MP = 1.67e-27, MN = 1.675e-27;
  var METALS = [['Caesium', 2.14], ['Potassium', 2.30], ['Copper', 4.65], ['Silver', 4.7]];   /* work functions quoted in the book */

  /* drawing helpers (brand palette) */
  var INK = '#0E1B3D', NAVY = '#0E3A8A', OR = '#FF6B0A', MUT = '#5A6278', GRN = '#1F8B5C', RED = '#C23A3A', GLASS = '#EAF1FB';
  var F = 'font-family="Plus Jakarta Sans, sans-serif"';
  function r1(v) { return Math.round(v * 10) / 10; }
  function ln(x1, y1, x2, y2, c, w, dash) { return '<line x1="' + r1(x1) + '" y1="' + r1(y1) + '" x2="' + r1(x2) + '" y2="' + r1(y2) + '" stroke="' + (c || INK) + '" stroke-width="' + (w || 2) + '"' + (dash ? ' stroke-dasharray="' + dash + '"' : '') + '/>'; }
  function tx(x, y, s, o) { o = o || {}; return '<text x="' + r1(x) + '" y="' + r1(y) + '"' + (o.mid ? ' text-anchor="middle"' : o.end ? ' text-anchor="end"' : '') + (o.b ? ' font-weight="700"' : '') + (o.it ? ' font-style="italic"' : '') + ' fill="' + (o.c || INK) + '"' + (o.fs ? ' font-size="' + o.fs + '"' : '') + '>' + s + '</text>'; }
  function rect(x, y, w, h, fill, stroke, rx) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '"' + (rx ? ' rx="' + rx + '"' : '') + ' fill="' + (fill || 'none') + '" stroke="' + (stroke || INK) + '" stroke-width="2"/>'; }
  function circ(x, y, r, fill, stroke) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + (fill || '#fff') + '" stroke="' + (stroke || INK) + '" stroke-width="2"/>'; }
  function head(x2, y2, a, c, L) { L = L || 9; return '<polygon points="' + r1(x2) + ',' + r1(y2) + ' ' + r1(x2 - L * Math.cos(a - 0.4)) + ',' + r1(y2 - L * Math.sin(a - 0.4)) + ' ' + r1(x2 - L * Math.cos(a + 0.4)) + ',' + r1(y2 - L * Math.sin(a + 0.4)) + '" fill="' + (c || INK) + '"/>'; }
  function ar(x1, y1, x2, y2, c, w, dash) { return ln(x1, y1, x2, y2, c, w, dash) + head(x2, y2, Math.atan2(y2 - y1, x2 - x1), c); }
  function dbl(x1, y1, x2, y2, c) { return ln(x1, y1, x2, y2, c, 1.4) + head(x2, y2, Math.atan2(y2 - y1, x2 - x1), c, 7) + head(x1, y1, Math.atan2(y1 - y2, x1 - x2), c, 7); }
  /* a wavy photon from (x1, y1) to (x2, y2), with an arrowhead */
  function wave(x1, y1, x2, y2, c, n, amp) {
    var dx = x2 - x1, dy = y2 - y1, L = Math.sqrt(dx * dx + dy * dy), ux = dx / L, uy = dy / L, p = [], k, N = 60; n = n || 4; amp = amp || 5;
    for (k = 0; k <= N; k++) { var t = k / N * 0.9, s = amp * Math.sin(2 * Math.PI * n * t); p.push(r1(x1 + dx * t - uy * s) + ',' + r1(y1 + dy * t + ux * s)); }
    return '<polyline points="' + p.join(' ') + '" fill="none" stroke="' + (c || OR) + '" stroke-width="2"/>' + ar(x1 + dx * 0.9, y1 + dy * 0.9, x2, y2, c || OR, 2);
  }
  function el(x, y) { return '<circle cx="' + x + '" cy="' + y + '" r="5" fill="' + NAVY + '"/>' + tx(x + 7, y - 5, 'e⁻', { c: NAVY, fs: 11 }); }
  function cell(x, y) { return ln(x - 4, y - 13, x - 4, y + 13) + ln(x + 4, y - 7, x + 4, y + 7, INK, 5); }
  function batt(x, y) { return cell(x - 8, y) + ln(x - 4, y, x + 4, y) + cell(x + 8, y); }
  function battR(x, y) { return ln(x - 12, y - 7, x - 12, y + 7, INK, 5) + ln(x - 4, y - 13, x - 4, y + 13) + ln(x - 4, y, x + 4, y) + ln(x + 4, y - 7, x + 4, y + 7, INK, 5) + ln(x + 12, y - 13, x + 12, y + 13); }   /* short (−) plate on the left */
  function meter(x, y, L) { return circ(x, y, 13, '#fff', NAVY) + tx(x, y + 5, L, { mid: 1, b: 1, c: NAVY }); }
  function zz(x1, x2, y, c) { var w = (x2 - x1) / 10, p = [x1 + ',' + y]; for (var i = 0; i < 10; i++) p.push(r1(x1 + w * (i + 0.5)) + ',' + (y + (i % 2 ? 6 : -6))); p.push(x2 + ',' + y); return '<polyline points="' + p.join(' ') + '" fill="none" stroke="' + (c || OR) + '" stroke-width="2"/>'; }
  function poly(pts, c, w, dash) { return '<polyline points="' + pts.map(function (q) { return r1(q[0]) + ',' + r1(q[1]); }).join(' ') + '" fill="none" stroke="' + (c || OR) + '" stroke-width="' + (w || 2.4) + '"' + (dash ? ' stroke-dasharray="' + dash + '"' : '') + '/>'; }
  function frame(w, h) { return '<svg viewBox="0 0 ' + w + ' ' + h + '" xmlns="http://www.w3.org/2000/svg" ' + F + ' font-size="12"><rect x="1" y="1" width="' + (w - 2) + '" height="' + (h - 2) + '" rx="12" fill="#FBF7EE" stroke="#E8DFC8"/>'; }
  /* axes for a small graph: origin (ox, oy), lengths, labels */
  function axes(ox, oy, w, h, xl, yl, left) { return ar(left || ox, oy, ox + w, oy, INK, 1.6) + ar(ox, oy + 8, ox, oy - h, INK, 1.6) + tx(ox + w, oy + 18, xl, { end: 1, c: INK }) + tx(ox + 6, oy - h + 4, yl, { c: INK }); }

  /* four kinds of electron emission */
  var FIG_EMIT = (function () {
    var s = frame(560, 340), P = [[20, 34], [290, 34], [20, 186], [290, 186]], N = ['Thermionic emission', 'Field emission', 'Photoelectric emission', 'Secondary emission'];
    P.forEach(function (p, i) {
      var x = p[0], y = p[1];
      s += rect(x, y - 16, 250, 140, '#fff', '#E8DFC8', 10) + tx(x + 125, y + 2, N[i], { mid: 1, b: 1, c: NAVY, fs: 13 });
      s += rect(x + 30, y + 78, 190, 26, '#D9DEEA', MUT, 3) + tx(x + 125, y + 96, 'metal surface', { mid: 1, c: MUT, fs: 11 });
      s += ar(x + 70, y + 76, x + 60, y + 34, NAVY, 1.6) + el(x + 58, y + 28) + ar(x + 180, y + 76, x + 192, y + 34, NAVY, 1.6) + el(x + 194, y + 28);
    });
    var x = P[0][0], y = P[0][1];
    [95, 125, 155].forEach(function (k) { s += '<path d="M' + (x + k) + ' ' + (y + 122) + ' q 4 -4 0 -8 q -4 -4 0 -8" fill="none" stroke="' + RED + '" stroke-width="2"/>'; });
    s += tx(x + 170, y + 120, 'heat', { b: 1, c: RED, fs: 11 });
    x = P[1][0]; y = P[1][1];
    s += ar(x + 125, y + 30, x + 125, y + 72, OR, 2) + tx(x + 132, y + 44, 'E', { b: 1, c: OR });
    s += tx(x + 125, y + 122, 'a very strong field pulls electrons out', { mid: 1, c: MUT, fs: 11 });
    x = P[2][0]; y = P[2][1];
    s += wave(x + 100, y + 22, x + 118, y + 74, OR, 3, 4) + wave(x + 140, y + 22, x + 136, y + 74, OR, 3, 4) + tx(x + 125, y + 122, 'light of suitable frequency, hν', { mid: 1, c: OR, fs: 11 });
    x = P[3][0]; y = P[3][1];
    s += ar(x + 152, y + 24, x + 126, y + 74, RED, 2.2) + tx(x + 146, y + 30, 'fast electron', { end: 1, c: RED, fs: 11 }) + tx(x + 125, y + 122, 'fast electrons knock out others', { mid: 1, c: MUT, fs: 11 });
    return s + '</svg>';
  })();

  /* photoelectric experiment (book figure 8.8 in outline) */
  var FIG_APP = (function () {
    var s = frame(560, 360);
    s += '<rect x="150" y="70" width="260" height="110" rx="45" fill="' + GLASS + '" stroke="' + NAVY + '" stroke-width="2"/>';
    s += rect(176, 64, 56, 10, '#FFE3CF', OR, 3) + tx(240, 62, 'quartz window', { c: OR, fs: 11 });
    s += circ(196, 24, 13, '#FFF4D6', OR) + tx(196, 28, 'S', { mid: 1, b: 1, c: OR }) + tx(216, 28, 'light source (ν, I)', { c: OR, fs: 11 });
    s += wave(186, 38, 201, 104, OR, 4, 3) + wave(214, 36, 202, 126, OR, 4, 3);
    s += ln(196, 92, 196, 158, INK, 5) + tx(184, 100, 'C', { end: 1, b: 1 }) + ln(364, 92, 364, 158, INK, 5) + tx(374, 100, 'A', { b: 1 });
    s += el(240, 116) + el(286, 136) + ar(252, 124, 340, 124, NAVY, 1.4) + tx(268, 150, 'photoelectrons', { c: NAVY, fs: 11 });
    s += tx(420, 84, 'evacuated', { c: MUT, fs: 11 }) + tx(420, 98, 'glass tube', { c: MUT, fs: 11 });
    s += ln(196, 158, 196, 245) + ln(364, 158, 364, 186) + meter(364, 199, 'µA') + ln(364, 212, 364, 250);
    s += ln(196, 225, 267, 225) + meter(280, 225, 'V') + ln(293, 225, 364, 225);
    s += tx(286, 205, 'centre-zero voltmeter', { mid: 1, c: NAVY, fs: 11 });
    s += ln(196, 245, 280, 245) + ln(280, 245, 280, 276) + '<circle cx="280" cy="280" r="3.5" fill="' + INK + '"/>';
    s += ln(364, 250, 340, 250) + ar(340, 250, 340, 273, INK, 2) + tx(348, 268, 'J', { b: 1 });
    s += ln(150, 280, 170, 280) + zz(170, 390, 280, OR) + ln(390, 280, 410, 280) + tx(144, 284, 'P', { end: 1, b: 1 }) + tx(416, 284, 'Q', { b: 1 }) + tx(470, 284, 'potential divider', { mid: 1, c: OR, fs: 11 });
    s += ln(150, 280, 150, 325) + ln(150, 325, 238, 325) + batt(250, 325) + ln(262, 325, 320, 325) + circ(330, 325, 8) + ln(338, 325, 410, 325) + ln(410, 325, 410, 280);
    s += tx(250, 349, 'battery B', { mid: 1, b: 1, fs: 11 }) + tx(330, 349, 'key K', { mid: 1, b: 1, fs: 11 }) + tx(240, 310, '+', { b: 1 }) + tx(258, 310, '−', { b: 1 });
    s += tx(30, 230, 'C to the centre tap,', { c: MUT, fs: 11 }) + tx(30, 245, 'A to the slider J:', { c: MUT, fs: 11 }) + tx(30, 260, 'A can be made + or −', { c: MUT, fs: 11 }) + tx(30, 275, 'with respect to C.', { c: MUT, fs: 11 });
    return s + '</svg>';
  })();

  /* photocurrent graphs: intensity and frequency */
  var FIG_GRAPHS = (function () {
    var s = frame(580, 300);
    function curve(ox, oy, v0, is, k, sx, sy, col) {
      var pts = [], v; for (v = -v0; v <= 8; v += 0.1) pts.push([ox + v * sx, oy - is * (1 - Math.exp(-(v + v0) / k)) * sy]); return poly(pts, col);
    }
    var ox = 150, oy = 230, sx = 14, sy = 1;
    s += tx(150, 26, '(a) Same frequency, intensities I₂ > I₁', { mid: 1, b: 1, c: NAVY });
    s += axes(ox, oy, 125, 180, 'anode potential', 'photocurrent', 30);
    s += curve(ox, oy, 6, 150, 1.6, sx, sy, OR) + curve(ox, oy, 6, 90, 1.6, sx, sy, NAVY);
    s += tx(ox + 118, oy - 156, 'I₂', { end: 1, b: 1, c: OR }) + tx(ox + 118, oy - 96, 'I₁', { end: 1, b: 1, c: NAVY });
    s += tx(ox + 118, oy - 76, 'saturation currents', { end: 1, c: MUT, fs: 11 });
    s += ln(ox - 6 * sx, oy, ox - 6 * sx, oy + 6, INK, 2) + tx(ox - 6 * sx, oy + 22, '−V₀', { mid: 1, b: 1 }) + tx(ox - 6 * sx, oy + 38, 'same stopping potential', { mid: 1, c: MUT, fs: 11 });
    ox = 440;
    s += tx(430, 26, '(b) Same intensity, frequencies ν₂ > ν₁', { mid: 1, b: 1, c: NAVY });
    s += axes(ox, oy, 125, 180, 'anode potential', 'photocurrent', 320);
    s += curve(ox, oy, 7.5, 120, 2, sx * 0.95, sy, OR) + curve(ox, oy, 4, 120, 1.4, sx * 0.95, sy, NAVY);
    s += tx(ox + 118, oy - 128, 'same saturation', { end: 1, c: MUT, fs: 11 });
    s += ln(ox - 7.5 * sx * 0.95, oy, ox - 7.5 * sx * 0.95, oy + 6, OR, 2) + tx(ox - 7.5 * sx * 0.95, oy + 22, '−V₀₂', { mid: 1, b: 1, c: OR });
    s += ln(ox - 4 * sx * 0.95, oy, ox - 4 * sx * 0.95, oy + 6, NAVY, 2) + tx(ox - 4 * sx * 0.95 + 4, oy + 22, '−V₀₁', { mid: 1, b: 1, c: NAVY });
    s += tx(ox - 120, oy - 40, 'ν₂', { b: 1, c: OR }) + tx(ox - 60, oy - 70, 'ν₁', { b: 1, c: NAVY });
    s += tx(290, 288, 'Higher ν gives a larger stopping potential; higher intensity gives a larger saturation current only.', { mid: 1, c: MUT, fs: 11 });
    return s + '</svg>';
  })();

  /* stopping potential against frequency */
  var FIG_V0NU = (function () {
    var s = frame(420, 260), ox = 60, oy = 210;
    s += axes(ox, oy, 330, 180, 'frequency ν', 'stopping potential V₀');
    s += poly([[ox + 90, oy], [ox + 300, oy - 160]], NAVY) + poly([[ox + 170, oy], [ox + 320, oy - 114]], OR);
    s += tx(ox + 90, oy + 18, 'ν₀ (metal 1)', { mid: 1, b: 1, c: NAVY, fs: 11 }) + tx(ox + 180, oy + 34, 'ν₀ (metal 2)', { mid: 1, b: 1, c: OR, fs: 11 });
    s += tx(ox + 20, oy - 150, 'parallel lines:', { c: MUT, fs: 11 }) + tx(ox + 20, oy - 136, 'same slope h/e', { c: MUT, fs: 11 });
    s += tx(ox + 10, oy - 20, 'no emission below ν₀', { c: RED, fs: 11 });
    return s + '</svg>';
  })();

  /* K_max against frequency for two metals */
  var FIG_KNU = (function () {
    var s = frame(460, 340), ox = 70, oy = 200;
    s += ar(ox, oy, ox + 360, oy, INK, 1.6) + ar(ox, oy + 130, ox, oy - 170, INK, 1.6) + tx(ox + 360, oy + 18, 'frequency ν', { end: 1 }) + tx(ox + 6, oy - 160, 'K<tspan font-size="10" dy="3">max</tspan>', { b: 1 });
    s += poly([[ox + 100, oy], [ox + 330, oy - 150]], NAVY) + poly([[ox, oy + 65.2], [ox + 100, oy]], NAVY, 1.6, '5 4');
    s += poly([[ox + 190, oy], [ox + 350, oy - 104.3]], OR) + poly([[ox, oy + 123.9], [ox + 190, oy]], OR, 1.6, '5 4');
    s += tx(ox + 100, oy + 18, 'ν₀₁', { mid: 1, b: 1, c: NAVY }) + tx(ox + 196, oy - 8, 'ν₀₂', { b: 1, c: OR });
    s += tx(ox - 6, oy + 69, '−φ₀₁', { end: 1, b: 1, c: NAVY }) + tx(ox - 6, oy + 128, '−φ₀₂', { end: 1, b: 1, c: OR });
    s += ln(ox + 240, oy - 91.3, ox + 300, oy - 91.3, MUT, 1.2, '3 3') + ln(ox + 300, oy - 91.3, ox + 300, oy - 130.4, MUT, 1.2, '3 3') + tx(ox + 236, oy - 112, 'slope = h', { end: 1, b: 1, c: MUT });
    s += tx(ox + 230, oy + 50, 'Kmax = hν − φ₀', { b: 1, c: INK, fs: 13 }) + tx(ox + 230, oy + 68, 'same slope h for every metal', { c: MUT, fs: 11 });
    return s + '</svg>';
  })();

  /* photo emissive cell */
  var FIG_CELL = (function () {
    var s = frame(460, 300);
    s += '<rect x="150" y="40" width="150" height="180" rx="65" fill="' + GLASS + '" stroke="' + NAVY + '" stroke-width="2"/>';
    s += '<path d="M210 80 A 42 52 0 0 0 210 184" fill="none" stroke="' + INK + '" stroke-width="7"/>' + ln(210, 104, 210, 160, INK, 3);
    s += wave(440, 92, 186, 112, OR, 6, 4) + wave(440, 170, 186, 150, OR, 6, 4) + tx(400, 80, 'light', { b: 1, c: OR });
    s += ar(180, 132, 204, 132, NAVY, 1.4);
    s += tx(162, 72, 'C', { end: 1, b: 1 }) + tx(218, 144, 'A', { b: 1 });
    s += tx(14, 100, 'cathode C:', { b: 1, fs: 11 }) + tx(14, 114, 'half-cylinder coated', { fs: 11 }) + tx(14, 128, 'with photosensitive', { fs: 11 }) + tx(14, 142, 'material', { fs: 11 });
    s += tx(14, 170, 'anode A: thin rod', { b: 1, fs: 11 }) + tx(14, 184, 'on the axis of C', { fs: 11 });
    s += tx(316, 204, 'evacuated glass', { c: MUT, fs: 11 }) + tx(316, 218, 'or quartz bulb', { c: MUT, fs: 11 });
    s += ln(210, 104, 250, 104) + ln(250, 104, 250, 22) + ln(250, 22, 430, 22) + ln(430, 22, 430, 262) + ln(210, 184, 210, 262);
    s += ln(210, 262, 268, 262) + meter(281, 262, 'G') + ln(294, 262, 338, 262) + battR(350, 262) + ln(362, 262, 430, 262);
    s += tx(281, 290, 'galvanometer', { mid: 1, fs: 11 }) + tx(350, 290, 'battery', { mid: 1, fs: 11 }) + tx(337, 248, '−', { mid: 1, b: 1 }) + tx(364, 248, '+', { mid: 1, b: 1 });
    return s + '</svg>';
  })();

  /* an electron accelerated through V and its matter wave */
  var FIG_DB = (function () {
    var s = frame(520, 230), k, pts = [];
    s += ln(50, 50, 50, 150, INK, 5) + tx(50, 40, 'cathode', { mid: 1, b: 1 }) + ln(170, 50, 170, 150, INK, 3, '6 4') + tx(170, 40, 'anode (grid)', { mid: 1, b: 1 });
    s += el(66, 100) + ar(80, 100, 160, 100, NAVY, 1.6);
    s += ln(50, 150, 50, 190) + ln(170, 150, 170, 190) + ln(50, 190, 98, 190) + battR(110, 190) + ln(122, 190, 170, 190) + tx(110, 215, 'accelerating potential V', { mid: 1, fs: 11 });
    s += tx(115, 120, 'gains eV', { mid: 1, c: NAVY, fs: 11 });
    for (k = 0; k <= 120; k++) { var x = 200 + k * 2.4; pts.push([x, 100 - 22 * Math.sin(2 * Math.PI * k / 40)]); }
    s += poly(pts, OR) + el(200, 100);
    s += dbl(230, 62, 326, 62, NAVY) + tx(278, 54, 'λ', { mid: 1, b: 1, c: NAVY, fs: 14 });
    s += tx(350, 150, '½mv² = eV, p = mv = √(2meV)', { mid: 1, c: INK, fs: 12 }) + tx(350, 172, 'λ = h/p = h/√(2meV)', { mid: 1, b: 1, c: INK, fs: 13 }) + tx(350, 194, '= 12.27/√V Å for an electron', { mid: 1, c: MUT, fs: 12 });
    return s + '</svg>';
  })();

  /* Davisson and Germer experiment */
  var FIG_DG = (function () {
    var s = frame(560, 340), cx = 330, cy = 190, a = 50 * Math.PI / 180, dx = cx + 130 * Math.cos(a), dy = cy - 130 * Math.sin(a);
    s += rect(20, 40, 520, 250, 'none', MUT, 14) + tx(530, 280, 'vacuum chamber', { end: 1, c: MUT, fs: 11 });
    s += '<path d="M60 176 l6 -8 l6 16 l6 -16 l6 16 l6 -8" fill="none" stroke="' + RED + '" stroke-width="2"/>' + tx(78, 160, 'filament F', { mid: 1, b: 1, fs: 11 });
    s += rect(110, 168, 70, 44, GLASS, NAVY, 6) + tx(145, 207, 'anode', { mid: 1, c: NAVY, fs: 11 });
    s += ln(200, 172, 200, 182, INK, 4) + ln(200, 198, 200, 208, INK, 4) + ln(225, 172, 225, 182, INK, 4) + ln(225, 198, 225, 208, INK, 4) + tx(212, 162, 'diaphragms', { mid: 1, fs: 11 });
    s += ar(90, cy, cx - 12, cy, NAVY, 2) + tx(270, cy + 18, 'electron beam', { mid: 1, c: NAVY, fs: 11 });
    s += rect(cx - 10, cy - 16, 20, 32, '#D9DEEA', INK, 2) + tx(cx, cy + 34, 'nickel crystal', { mid: 1, b: 1, fs: 11 });
    s += ln(cx + 12, cy, cx + 180, cy, MUT, 1.2, '5 4') + ar(cx + 8, cy - 6, dx, dy, OR, 2);
    s += rect(dx - 4, dy - 22, 36, 26, '#FFE3CF', OR, 4) + tx(dx + 14, dy - 28, 'detector (turns)', { mid: 1, b: 1, c: OR, fs: 11 });
    s += '<path d="M' + (cx + 70) + ' ' + cy + ' A 70 70 0 0 0 ' + r1(cx + 70 * Math.cos(a)) + ' ' + r1(cy - 70 * Math.sin(a)) + '" fill="none" stroke="' + INK + '" stroke-width="1.4"/>' + tx(cx + 78, cy - 24, 'θ = 50°', { b: 1 });
    s += ln(66, 210, 66, 260) + ln(90, 210, 90, 260) + ln(66, 260, 70, 260) + cell(78, 260) + ln(82, 260, 90, 260) + tx(40, 284, 'L.T. battery', { fs: 11 });
    s += ln(145, 212, 145, 260) + ln(145, 260, 190, 260) + batt(202, 260) + ln(214, 260, 250, 260) + ln(250, 260, 250, 240) + ln(250, 240, 90, 240, MUT, 1.4) + tx(202, 284, 'H.T. battery (54 V)', { mid: 1, fs: 11 });
    s += tx(280, 318, 'Peak intensity at θ = 50° for 54 V: λ = 1.65 Å measured, 12.27/√54 = 1.67 Å predicted.', { mid: 1, c: NAVY, fs: 11 });
    return s + '</svg>';
  })();

  /* X-ray tube */
  var FIG_XT = (function () {
    var s = frame(560, 320);
    s += '<rect x="90" y="60" width="380" height="140" rx="60" fill="' + GLASS + '" stroke="' + NAVY + '" stroke-width="2"/>' + tx(280, 52, 'evacuated glass tube', { mid: 1, c: MUT, fs: 11 });
    s += '<path d="M120 122 l6 -8 l6 16 l6 -16 l6 16 l6 -8" fill="none" stroke="' + RED + '" stroke-width="2"/>' + tx(138, 100, 'filament F (cathode)', { mid: 1, b: 1, fs: 11 });
    s += '<polygon points="340,92 470,92 470,150 398,150" fill="#E9B98F" stroke="' + INK + '" stroke-width="2"/>' + tx(470, 86, 'copper anode', { end: 1, b: 1, fs: 11 });
    s += '<polygon points="346,98 392,144 398,138 352,92" fill="#7C8796" stroke="' + INK + '" stroke-width="1.6"/>' + tx(338, 88, 'target (W or Mo)', { mid: 1, b: 1, c: INK, fs: 11 });
    s += ar(162, 122, 357, 117, NAVY, 2) + tx(250, 112, 'fast electrons', { mid: 1, c: NAVY, fs: 11 });
    s += wave(360, 130, 330, 250, OR, 4, 4) + wave(372, 132, 382, 252, OR, 4, 4) + tx(400, 262, 'X-rays', { b: 1, c: OR, fs: 13 });
    s += tx(452, 172, 'anode cooled by', { mid: 1, c: GRN, fs: 11 }) + tx(452, 186, 'water or fins', { mid: 1, c: GRN, fs: 11 });
    s += ln(120, 130, 120, 230) + ln(150, 130, 150, 230) + ln(120, 230, 126, 230) + cell(134, 230) + ln(138, 230, 150, 230) + tx(135, 252, 'L.T. supply', { mid: 1, fs: 11 }) + tx(135, 266, '(heats filament)', { mid: 1, fs: 11 });
    s += ln(150, 210, 150, 290) + ln(150, 290, 230, 290) + battR(242, 290) + ln(254, 290, 520, 290) + ln(520, 290, 520, 122) + ln(520, 122, 470, 122);
    s += tx(242, 312, 'high voltage (several kV)', { mid: 1, b: 1, fs: 11 }) + tx(232, 278, '−', { b: 1 }) + tx(250, 278, '+', { b: 1 });
    s += tx(30, 300, 'Target face at 45°', { c: MUT, fs: 11 });
    return s + '</svg>';
  })();

  /* X-ray spectrum of a molybdenum target */
  var FIG_XS = (function () {
    var s = frame(460, 280), ox = 60, oy = 230, pts = [], k;
    s += axes(ox, oy, 370, 200, 'wavelength λ', 'intensity');
    var f = function (x) { return x <= 0 ? 0 : 130 * (x / 0.9) * Math.exp(1 - x / 0.9); }, X = function (x) { return ox + 40 + x * 66; };
    for (k = 0; k <= 300; k++) { var x = k / 300 * 5; pts.push([X(x), oy - f(x)]); }
    s += poly(pts, NAVY);
    [[0.85, 35], [1.24, 70]].forEach(function (q) { var b = f(q[0] - 0.06), c = f(q[0] + 0.06); s += poly([[X(q[0] - 0.06), oy - b], [X(q[0]), oy - f(q[0]) - q[1]], [X(q[0] + 0.06), oy - c]], OR); });
    s += tx(X(0.85) - 6, oy - f(0.85) - 40, 'K<tspan font-size="10" dy="3">β</tspan>', { end: 1, b: 1, c: OR }) + tx(X(1.24) + 8, oy - f(1.24) - 70, 'K<tspan font-size="10" dy="3">α</tspan>', { b: 1, c: OR });
    s += ln(ox + 40, oy, ox + 40, oy + 6, INK, 2) + tx(ox + 40, oy + 22, 'λ₀ (cut-off)', { mid: 1, b: 1 });
    s += tx(ox + 200, oy - 120, 'continuous spectrum', { c: NAVY, fs: 11 }) + tx(ox + 200, oy - 106, '(braking radiation)', { c: NAVY, fs: 11 });
    s += tx(ox + 200, oy - 170, 'sharp characteristic lines', { c: OR, fs: 11 }) + tx(ox + 200, oy - 156, 'of the target metal', { c: OR, fs: 11 });
    s += tx(ox + 200, oy - 60, 'λ₀ = hc/eV = 12400/V Å', { b: 1, fs: 12 });
    return s + '</svg>';
  })();

  window.TP12 = {
    id: 'u8', name: 'TN Class 12 Physics',
    lead: 'This unit shows that light and matter both have a double character. Light spreads as a wave, but when it meets a metal it behaves as a stream of photons, each carrying energy hν: that is the photoelectric effect, explained by Einstein’s equation. Moving particles such as electrons, in turn, behave as waves of wavelength h/p, which the Davisson and Germer experiment confirmed and the electron microscope uses. The unit ends with X-rays, their production and their two kinds of spectra. Learn the four experimental results of the photoelectric effect, the five derivations, and practise the numerical problems until converting between joule, eV, nm and Å is automatic.',
    path: [
      ['Emission and work function', 'Learn what the work function is, the electron volt (1 eV = 1.602 × 10⁻¹⁹ J) and the four kinds of electron emission with one use of each. Sort them in the emission lab.'],
      ['The photoelectric experiment', 'Draw the apparatus and the three graphs: current against intensity, current against anode potential, stopping potential against frequency. Derive v_max from the stopping potential.'],
      ['Laws, wave theory and photons', 'State the five laws, the three failures of wave theory and Planck’s quantum idea. Derive Einstein’s equation and explain every law with it. Move the sliders in the Kmax graph lab.'],
      ['Photo cells', 'Draw the photo emissive cell, explain how it works and learn the five applications.'],
      ['Matter waves', 'Derive λ = h/p and λ = 12.27/√V Å, learn the Davisson and Germer result (54 V, 50°, 1.65 Å) and the principle of the electron microscope. Work the de Broglie calculator.'],
      ['X-rays and practice', 'Draw the X-ray tube and the spectrum, derive λ₀ = 12400/V Å and learn the applications. Then answer every practice question on paper and finish with the memory cards.']
    ],
    cold: [
      ['Work function and eV', 'φ₀ is the least energy needed to pull an electron out of a metal surface. 1 eV = 1.602 × 10⁻¹⁹ J.'],
      ['Stopping potential', 'Kmax = ½ m v²max = eV₀. In eV, Kmax is numerically equal to V₀ in volt. v_max = 5.93 × 10⁵ √V₀ m s⁻¹.'],
      ['Einstein’s equation', 'hν = φ₀ + ½ m v²max, so Kmax = hν − φ₀; threshold hν₀ = φ₀. The Kmax–ν graph has slope h.'],
      ['Photon', 'E = hν = hc/λ, p = h/λ, no charge, travels at c. Intensity decides how many photons, frequency decides the energy of each.'],
      ['de Broglie wavelength', 'λ = h/p = h/mv = h/√(2mK). For an electron through V volt: λ = 12.27/√V Å (1.227 Å at 100 V).'],
      ['X-ray cut-off', 'λ₀ = hc/eV = 12400/V Å (Duane and Hunt). Depends only on V, not on the target. X-rays: 0.1 to 100 Å.']
    ],
    topics: [
      {
        id: 'emission', icon: '⚡', name: 'Electron emission and work function', sec: '8.1 and 8.1.1', lab: 'emitsort', fig: FIG_EMIT,
        cap: 'The four ways of giving the free electrons of a metal enough energy to cross the surface barrier.',
        idea: '<p>A metal has a large number of <b>free electrons</b> that wander through it, but at room temperature they do not leave the surface. Near the surface the positive ions pull an escaping electron back: this restraining effect is the <b>surface barrier</b>. An electron can leave only if it is given enough extra energy to get over it.</p><p>The <b>work function</b> $\\phi_0$ of a metal is the minimum energy that must be given to an electron to just pull it out of the surface. It is a property of the metal and is quoted in <b>electron volt (eV)</b>. One electron volt is the kinetic energy gained by an electron accelerated through a potential difference of 1 V: $1\\,\\text{eV} = 1.602\\times10^{-19}\\,\\text{J}$. A metal with a smaller work function gives out electrons more easily: caesium (2.14 eV) and potassium (2.30 eV) are far easier than copper (4.65 eV) or silver (4.7 eV).</p><p>The process of liberating electrons from a metal surface is <b>electron emission</b>. It is named after the way the energy is supplied:</p><ul><li><b>Thermionic emission</b>: the metal is heated; used in cathode ray tubes, electron microscopes and X-ray tubes.</li><li><b>Field emission</b>: a very strong electric field pulls the electrons out; used in field emission displays and field emission microscopes.</li><li><b>Photoelectric emission</b>: light (or other radiation) of suitable frequency falls on the metal; used in photo cells and photodiodes.</li><li><b>Secondary emission</b>: fast-moving electrons strike the surface and knock out other electrons; used in photomultiplier tubes and image intensifiers.</li></ul>',
        f: [
          ['Work function $\\phi_0$', 'least energy needed to just remove an electron from the metal surface; unit eV (or J)'],
          ['$1\\,\\text{eV} = 1.602\\times10^{-19}\\,\\text{J}$', 'kinetic energy gained by an electron through 1 V'],
          ['$K = eV$', 'kinetic energy gained by a charge e through a potential difference V'],
          ['Surface barrier', 'pull of the positive ions near the surface that stops free electrons leaving at room temperature'],
          ['Typical values', 'caesium 2.14 eV, potassium 2.30 eV, copper 4.65 eV, silver 4.7 eV'],
          ['Four emissions', 'thermionic (heat), field (strong field), photoelectric (light), secondary (fast electrons)']
        ],
        ex: [
          ['The most energetic free electron in a metal has 0.8 eV of energy, and the surface barrier is 4.2 eV deep. Find the work function in eV and in joule.', 'Work function = energy still needed = 4.2 − 0.8 = <b>3.4 eV</b>.<br>In joule: $\\phi_0 = 3.4\\times1.602\\times10^{-19} = 5.45\\times10^{-19}\\,\\text{J}$.'],
          ['An electron is accelerated from rest through 150 V. Find its kinetic energy in eV and in joule.', 'K = eV, so K = <b>150 eV</b>.<br>In joule: $K = 150\\times1.6\\times10^{-19} = 2.4\\times10^{-17}\\,\\text{J}$.'],
          ['Why is caesium preferred to copper for emitting electrons with light?', 'Caesium has a very low work function (2.14 eV) compared with copper (4.65 eV). Even visible light carries enough energy per photon to free electrons from caesium, while copper needs ultraviolet light.']
        ],
        rules: [['Work function belongs to the surface, not the light.', 'Changing the colour or brightness of light never changes φ₀; only changing the metal (or its surface) does.'], ['eV is a unit of energy, not of potential.', 'Volt is the unit of potential; 1 eV is the energy one electron gains through 1 V.']],
        hooks: [['Heat, field, light, hit', 'Thermionic, field, photoelectric, secondary: the four ways to pay the exit fee φ₀.'], ['Exit fee', 'The work function is the fee an electron pays at the door; whatever energy is left over becomes its kinetic energy.']],
        mist: ['Writing 1 eV = 1.6 × 10⁻¹⁹ V. It is joule, not volt.', 'Mixing up field emission (strong electric field) and secondary emission (bombardment by fast electrons).', 'Thinking a high work function means electrons leave more easily; it is the opposite.'],
        board: 'One-mark questions ask for the definition of work function, the value of 1 eV in joule, or match an emission with its use (thermionic: X-ray tube, secondary: photomultiplier). Two-mark questions ask you to define work function or list the kinds of electron emission. A three-mark question may ask you to explain the four kinds of emission with one application each.',
        ask: ['1 mark: 1 eV in joule', '1 mark: which emission is used in a photomultiplier', '2 marks: define work function', '3 marks: four kinds of electron emission']
      },
      {
        id: 'pe', icon: '💡', name: 'The photoelectric effect and its experiment', sec: '8.2, 8.2.1 to 8.2.4', lab: 'kgraph', fig: FIG_APP,
        cap: 'Photoelectric apparatus: light enters through a quartz window and falls on the cathode C; the anode A can be made positive or negative with the potential divider.',
        idea: '<p><b>Discovery.</b> In 1887 <b>Hertz</b>, while producing and detecting electromagnetic waves with a spark gap and a copper loop, noticed that the detector spark became stronger when ultraviolet light fell on it. In 1888 <b>Hallwachs</b> shone ultraviolet light on a clean zinc plate joined to a gold leaf electroscope: a neutral plate became positive, a negative plate lost its charge quickly and a positive plate became more positive. So ultraviolet light makes the zinc give out negative charges. <b>Lenard</b> sealed two plates in an evacuated quartz bulb and found a current only when the ultraviolet light fell on the negative plate.</p><p>The emission of electrons from a metal surface when light of suitable frequency falls on it is the <b>photoelectric effect</b>. The electrons are <b>photoelectrons</b> and the current they make is the <b>photocurrent</b>. Zinc, cadmium and magnesium respond only to ultraviolet light; lithium, sodium and caesium respond even to visible light.</p><p><b>The experiment.</b> The cathode C (photosensitive) and the anode A are in an evacuated glass bulb with a quartz window, which lets ultraviolet and visible light through. Through a potential divider, A can be made positive (accelerating) or negative (retarding) relative to C. A microammeter reads the current and a centre-zero voltmeter the potential.</p><ul><li><b>Intensity</b> (8.2.2): at a fixed frequency and accelerating potential, the photocurrent is <b>directly proportional to the intensity</b>.</li><li><b>Potential</b> (8.2.3): as A is made more positive the current rises and then levels off at the <b>saturation current</b>, when every emitted electron reaches A. With A negative, the current falls and becomes zero at the <b>stopping potential</b> $V_0$, which stops even the fastest electron. Brighter light raises the saturation current but leaves $V_0$ unchanged.</li><li><b>Frequency</b> (8.2.4): at constant intensity, a higher frequency gives a larger $V_0$, so faster electrons. Below a <b>threshold frequency</b> $\\nu_0$ there is no emission at all, however bright the light. $V_0$ rises linearly with $\\nu$ above $\\nu_0$.</li></ul>',
        f: [
          ['Photocurrent', 'directly proportional to the intensity of the light (fixed frequency)'],
          ['Saturation current', 'largest photocurrent, when all photoelectrons emitted reach the anode; proportional to intensity'],
          ['Stopping potential $V_0$', 'negative anode potential at which the photocurrent just becomes zero'],
          ['$K_{max} = \\frac{1}{2}mv_{max}^2 = eV_0$', 'kinetic energy of the fastest photoelectron (Eq. 8.1)'],
          ['$v_{max} = \\sqrt{\\frac{2eV_0}{m}} = 5.93\\times10^{5}\\sqrt{V_0}\\,\\text{m s}^{-1}$', 'maximum speed from the stopping potential (Eq. 8.2)'],
          ['$K_{max}$ in eV $= V_0$ in volt', 'numerically equal (Eq. 8.4)'],
          ['Threshold frequency $\\nu_0$', 'least frequency that can cause emission from a given metal']
        ],
        der: [{
          h: 'Maximum kinetic energy and speed of photoelectrons from the stopping potential (Eq. 8.1 to 8.4)',
          fig: FIG_GRAPHS,
          steps: [
            'Make the anode A negative with respect to the cathode C. The retarding field turns back the slower photoelectrons, and at the stopping potential $V_0$ even the fastest electron is just stopped before it reaches A.',
            'Work done against the retarding field by an electron of charge e moving through $V_0$ is $eV_0$. The fastest electron just loses all its kinetic energy doing this work.',
            'So $K_{max} = \\frac{1}{2}mv_{max}^2 = eV_0$ (Eq. 8.1).',
            'Solve for the speed: $v_{max} = \\sqrt{\\frac{2eV_0}{m}}$.',
            'Substitute $e = 1.602\\times10^{-19}\\,\\text{C}$ and $m = 9.1\\times10^{-31}\\,\\text{kg}$: $v_{max} = \\sqrt{\\frac{2\\times1.602\\times10^{-19}}{9.1\\times10^{-31}}}\\sqrt{V_0} = 5.93\\times10^{5}\\sqrt{V_0}\\,\\text{m s}^{-1}$ (Eq. 8.2).',
            '$K_{max} = eV_0$ gives the energy in joule (Eq. 8.3). Expressed in electron volt, $K_{max} = V_0$ numerically (Eq. 8.4): a stopping potential of 2 V means $K_{max} = 2$ eV.'
          ],
          res: '$K_{max} = eV_0$ and $v_{max} = 5.93\\times10^{5}\\sqrt{V_0}\\,\\text{m s}^{-1}$'
        }],
        ex: [
          ['The stopping potential for photoelectrons from a metal is 1.5 V. Find (i) the maximum kinetic energy in eV and in joule, (ii) the maximum speed of the photoelectrons.', '(i) $K_{max} = eV_0 = 1.5$ eV $= 1.5\\times1.6\\times10^{-19} = 2.4\\times10^{-19}\\,\\text{J}$.<br>(ii) $v_{max} = 5.93\\times10^{5}\\sqrt{V_0} = 5.93\\times10^{5}\\times\\sqrt{1.5}$<br>$= 5.93\\times10^{5}\\times1.225 = $ <b>$7.26\\times10^{5}\\,\\text{m s}^{-1}$</b>.'],
          ['The saturation current in a photoelectric experiment is 4.8 µA. How many photoelectrons reach the anode each second?', 'All emitted electrons reach the anode at saturation, so $I = ne$ per second.<br>$n = \\frac{I}{e} = \\frac{4.8\\times10^{-6}}{1.6\\times10^{-19}} = $ <b>$3.0\\times10^{13}$ electrons per second</b>.'],
          ['In a photoelectric experiment the intensity of the light is doubled while its frequency is kept the same. What happens to (i) the saturation current, (ii) the stopping potential?', '(i) The photocurrent is proportional to intensity, so the <b>saturation current doubles</b>.<br>(ii) The stopping potential depends only on the frequency and the metal, so it <b>stays the same</b>.']
        ],
        rules: [['Brighter light: more electrons, not faster ones.', 'Intensity changes the saturation current only; the stopping potential and Kmax do not move.'], ['Higher frequency: faster electrons.', 'Frequency raises V₀ and Kmax; at a fixed intensity it does not change the saturation current in the book’s graph.']],
        hooks: [['I for Intensity, I for current', 'Intensity controls the current (how many). Frequency controls the energy (how fast).'], ['Stopping potential is a speedometer', 'V₀ in volt reads Kmax in eV directly.']],
        mist: ['Saying the stopping potential is positive anode potential. It is the negative (retarding) potential of the anode.', 'Putting the charge 1.6 × 10⁻¹⁹ C where the mass 9.1 × 10⁻³¹ kg belongs, or forgetting the square root in v_max.', 'Thinking that the current drops to zero as soon as the anode potential is zero. Some electrons still reach A because they leave with kinetic energy.'],
        board: 'Expect a 1-mark question on what the stopping potential or saturation current depends on, and a 2- or 3-mark question asking for the effect of intensity, potential or frequency with the graph. A 5-mark question may ask you to describe the experiment and the three results with graphs. Numerical questions use Kmax = eV₀ and v_max = 5.93 × 10⁵ √V₀.',
        ask: ['1 mark: stopping potential depends on', '2 marks: define stopping potential and saturation current', '3 marks: effect of intensity with graph', '5 marks: experimental study of the photoelectric effect']
      },
      {
        id: 'laws', icon: '📜', name: 'Laws of photoelectric effect and the quantum idea', sec: '8.2.5 and 8.2.6', lab: 'kgraph', fig: FIG_V0NU,
        cap: 'Stopping potential against frequency for two metals: straight, parallel lines that cut the frequency axis at each metal’s threshold frequency.',
        idea: '<p><b>Laws of photoelectric effect</b> (8.2.5):</p><ol><li>For a given surface there is a minimum frequency, the <b>threshold frequency</b>, below which no electrons are emitted, however intense the light.</li><li>For light above the threshold frequency, the number of photoelectrons emitted per second, and so the photocurrent, is <b>directly proportional to the intensity</b>.</li><li>The maximum kinetic energy of the photoelectrons is <b>independent of the intensity</b>.</li><li>The maximum kinetic energy <b>increases linearly with the frequency</b> of the light.</li><li>Emission is <b>instantaneous</b>: there is no measurable time lag between the light falling and the electrons coming out.</li></ol><p><b>Why the wave theory fails</b> (8.2.6). On the wave picture, energy arrives continuously and spreads over the whole wavefront. Then (i) brighter light should give faster electrons, but Kmax does not depend on intensity; (ii) any frequency should work if the light is bright enough, so there should be no threshold; (iii) each electron would need a long time to soak up enough energy, but the emission happens within about $10^{-9}$ s.</p><p><b>Planck’s quantum idea.</b> To explain black body radiation, Planck pictured matter as atomic oscillators, each vibrating at its own frequency $\\nu$, whose energy can only be $E_n = nh\\nu$ with $n = 1, 2, 3, \\ldots$ (Eq. 8.5). Energy is given out or taken in only in whole packets, <b>quanta</b>, of size $h\\nu$. Energy is quantised, not continuous. Einstein took this one step further for light itself.</p>',
        f: [
          ['$E_n = nh\\nu$', 'Planck: allowed energies of an oscillator, n = 1, 2, 3, … (Eq. 8.5)'],
          ['Quantum of energy', '$h\\nu$, the smallest packet an oscillator of frequency $\\nu$ can emit or absorb'],
          ['$h = 6.626\\times10^{-34}\\,\\text{J s}$', 'Planck’s constant'],
          ['Wave theory (book Example 8.1)', '$K_{max} = IAt - \\phi_0$, so emission would need time $t = \\frac{\\phi_0}{IA}$'],
          ['Time lag observed', 'less than about $10^{-9}$ s'],
          ['Five laws', 'threshold frequency; current ∝ intensity; Kmax independent of intensity; Kmax rises linearly with ν; no time lag']
        ],
        ex: [
          ['On the wave picture, light of intensity 2.0 × 10⁻⁶ W m⁻² falls on potassium (φ₀ = 2.30 eV). Taking the area that an electron collects energy from as a circle of radius 1.0 × 10⁻¹⁰ m, estimate how long an electron would take to escape. Compare with experiment.', 'Wave theory: the electron must collect energy $IAt = \\phi_0$, so $t = \\frac{\\phi_0}{I\\pi r^2}$.<br>$\\phi_0 = 2.30\\times1.6\\times10^{-19} = 3.68\\times10^{-19}\\,\\text{J}$; $A = \\pi r^2 = 3.14\\times10^{-20}\\,\\text{m}^2$.<br>$t = \\frac{3.68\\times10^{-19}}{2.0\\times10^{-6}\\times3.14\\times10^{-20}} = 5.86\\times10^{6}\\,\\text{s}$, about <b>68 days</b>.<br>In experiment the electrons come out within about 10⁻⁹ s, so the wave picture fails.'],
          ['An atomic oscillator vibrates at 5 × 10¹⁴ Hz. Find the size of one quantum of its energy in joule and in eV, and the energy of the oscillator in the state n = 3.', 'One quantum: $h\\nu = 6.626\\times10^{-34}\\times5\\times10^{14} = 3.313\\times10^{-19}\\,\\text{J}$.<br>In eV: $\\frac{3.313\\times10^{-19}}{1.6\\times10^{-19}} = $ <b>2.07 eV</b>.<br>For n = 3: $E_3 = 3h\\nu = 9.94\\times10^{-19}\\,\\text{J}$ (6.21 eV).'],
          ['Red light of very high intensity produces no photoelectrons from a metal, but feeble violet light does. Explain.', 'Emission depends on the energy of each photon, hν, not on the total energy. Red light has a frequency below the threshold of this metal, so no single photon can free an electron, however many photons arrive. Violet light is above the threshold, so even a few photons each free an electron.']
        ],
        rules: [['Laws 1, 3, 4 and 5 sink the wave theory.', 'Law 2 (current ∝ intensity) is the one result the wave picture can live with.'], ['Planck quantised the oscillators; Einstein quantised light itself.', 'Planck’s quanta were about matter emitting and absorbing; Einstein said the light travels as photons.']],
        hooks: [['T-I-K-K-T', 'Threshold, Intensity gives current, Kmax not intensity, Kmax rises with frequency, Time lag zero.'], ['Three wave-theory failures: KTT', 'Kinetic energy, Threshold, Time lag.']],
        mist: ['Reading law 4 as a straight line through the origin. The book words it as “directly proportional to the frequency”, but it means Kmax increases linearly with ν: Kmax = hν − φ₀ is zero at ν₀, not at ν = 0. Stating the law in the book’s words is fine; in a graph or a calculation always use hν − φ₀.', 'Saying no emission occurs below the threshold “for weak light only”. Below ν₀ there is none at any intensity.', 'Writing Planck’s law as E = hν/n.'],
        board: 'The laws of photoelectric effect are a favourite 2- or 3-mark question, and “why the wave theory fails” is asked for 3 marks. One-mark questions ask which law the wave theory cannot explain or what the threshold frequency is. Learn the five laws in order, word for word in your own sentences.',
        ask: ['1 mark: below threshold frequency', '2 marks: Planck’s quantum concept', '3 marks: laws of photoelectric effect', '3 marks: failures of wave theory']
      },
      {
        id: 'photon', icon: '✨', name: 'Photons and Einstein’s photoelectric equation', sec: '8.2.7', lab: 'pecalc', fig: FIG_KNU,
        cap: 'Kmax against frequency for two metals: parallel straight lines of slope h, cutting the frequency axis at ν₀ and the energy axis (extended) at −φ₀.',
        idea: '<p>Einstein (1905) said that light itself travels as packets of energy called <b>photons</b> (light quanta). <b>Characteristics of photons:</b></p><ul><li>A photon of frequency $\\nu$ and wavelength $\\lambda$ has energy $E = h\\nu = \\frac{hc}{\\lambda}$.</li><li>Its energy depends on the frequency, not on the intensity. Intensity only tells how many photons cross unit area in unit time (intensity is measured in W m⁻²).</li><li>Photons travel with the speed of light and carry momentum $p = \\frac{h}{\\lambda} = \\frac{h\\nu}{c}$.</li><li>Photons are electrically neutral, so electric and magnetic fields do not deflect them.</li><li>In a photon and electron collision, total energy, total linear momentum and angular momentum are conserved, but the number of photons need not be: photons can be absorbed or created.</li></ul><p><b>Explanation of the photoelectric effect.</b> One photon is absorbed completely by one electron. Part of its energy, $\\phi_0$, takes the electron out of the surface and the rest appears as kinetic energy. This gives Einstein’s equation $K_{max} = h\\nu - \\phi_0$, which explains every law: there is a threshold because $h\\nu$ must be at least $\\phi_0$; brighter light means more photons and so more electrons (larger current); $K_{max}$ depends only on $h\\nu$, not on the number of photons; $K_{max}$ rises linearly with $\\nu$ with slope h; and a photon gives up its energy at once, so there is no time lag. Millikan plotted $K_{max}$ against $\\nu$ for caesium, potassium, sodium and lithium and found straight lines of the same slope h for all of them.</p><p><b>Wave and particle duality.</b> Interference, diffraction and polarisation need the wave theory; black body radiation and the photoelectric effect need the particle theory. Light therefore has a dual nature: it behaves as a wave while it travels and as a particle when it interacts with matter. The two pictures complement each other.</p>',
        f: [
          ['$E = h\\nu = \\frac{hc}{\\lambda}$', 'energy of a photon'],
          ['$p = \\frac{h}{\\lambda} = \\frac{h\\nu}{c}$', 'momentum of a photon'],
          ['$h\\nu = \\phi_0 + \\frac{1}{2}mv_{max}^2$', 'Einstein’s photoelectric equation (Eq. 8.6)'],
          ['$h\\nu_0 = \\phi_0$', 'threshold condition: $\\nu_0 = \\frac{\\phi_0}{h}$, $\\lambda_0 = \\frac{hc}{\\phi_0}$'],
          ['$h\\nu = h\\nu_0 + \\frac{1}{2}mv_{max}^2$', 'Eq. 8.7'],
          ['$K_{max} = h\\nu - \\phi_0$', 'Eq. 8.8; with $K_{max} = eV_0$ this gives $V_0 = \\frac{h}{e}\\nu - \\frac{\\phi_0}{e}$'],
          ['Photon energy in eV', '$E = \\frac{hc}{e\\lambda}$; for example 300 nm gives 4.14 eV']
        ],
        der: [{
          h: 'Einstein’s photoelectric equation (Eq. 8.6 to 8.8)',
          steps: [
            'Light of frequency $\\nu$ is a stream of photons, each of energy $h\\nu$. When a photon strikes the metal, it is absorbed completely by a single electron.',
            'Part of this energy is used to free the electron from the surface: this is the work function $\\phi_0$. The rest becomes the kinetic energy of the electron. By conservation of energy, $h\\nu = \\phi_0 + \\frac{1}{2}mv^2$ (Eq. 8.6).',
            'At the threshold frequency $\\nu_0$ the electron just comes out with almost zero kinetic energy, so $h\\nu_0 = \\phi_0$.',
            'Substituting: $h\\nu = h\\nu_0 + \\frac{1}{2}mv^2$ (Eq. 8.7). This is Einstein’s photoelectric equation.',
            'An electron at the surface that loses no energy on the way out has the greatest kinetic energy: $\\frac{1}{2}mv_{max}^2 = K_{max}$. So $K_{max} = h\\nu - \\phi_0$ (Eq. 8.8).',
            'A graph of $K_{max}$ against $\\nu$ is a straight line of slope h, meeting the frequency axis at $\\nu_0$ and the energy axis (extended) at $-\\phi_0$. Different metals give parallel lines.'
          ],
          res: '$h\\nu = \\phi_0 + \\frac{1}{2}mv_{max}^2$, that is, $K_{max} = h\\nu - \\phi_0$'
        }],
        ex: [
          ['Light of wavelength 250 nm falls on copper (φ₀ = 4.65 eV). Find the energy of each photon in eV, the maximum kinetic energy of the photoelectrons and the stopping potential.', '$E = \\frac{hc}{\\lambda} = \\frac{6.626\\times10^{-34}\\times3\\times10^{8}}{250\\times10^{-9}} = 7.95\\times10^{-19}\\,\\text{J}$<br>$= \\frac{7.95\\times10^{-19}}{1.6\\times10^{-19}} = 4.97\\,\\text{eV}$.<br>$K_{max} = h\\nu - \\phi_0 = 4.97 - 4.65 = $ <b>0.32 eV</b>.<br>Stopping potential $V_0 = $ <b>0.32 V</b> (Kmax in eV = V₀ in volt).'],
          ['The work function of potassium is 2.30 eV. Find its threshold frequency and threshold wavelength.', '$\\nu_0 = \\frac{\\phi_0}{h} = \\frac{2.30\\times1.6\\times10^{-19}}{6.626\\times10^{-34}} = $ <b>$5.55\\times10^{14}\\,\\text{Hz}$</b>.<br>$\\lambda_0 = \\frac{c}{\\nu_0} = \\frac{3\\times10^{8}}{5.55\\times10^{14}} = 5.40\\times10^{-7}\\,\\text{m} = $ <b>540 nm</b> (green light). Light of longer wavelength cannot free electrons from potassium.'],
          ['Light of wavelength 400 nm falling on a metal gives a stopping potential of 0.9 V. Find (i) the work function, (ii) the threshold wavelength.', '(i) $\\phi_0 = \\frac{hc}{\\lambda} - eV_0 = \\frac{6.626\\times10^{-34}\\times3\\times10^{8}}{400\\times10^{-9}} - 1.6\\times10^{-19}\\times0.9$<br>$= 4.97\\times10^{-19} - 1.44\\times10^{-19} = 3.53\\times10^{-19}\\,\\text{J} = $ <b>2.21 eV</b>.<br>(ii) $\\lambda_0 = \\frac{hc}{\\phi_0} = \\frac{1.988\\times10^{-25}}{3.53\\times10^{-19}} = 5.63\\times10^{-7}\\,\\text{m} = $ <b>563 nm</b>.'],
          ['A 5 mW laser gives light of wavelength 660 nm. Find the energy and momentum of one photon, and the number of photons it gives out each second.', '$E = \\frac{hc}{\\lambda} = \\frac{1.988\\times10^{-25}}{660\\times10^{-9}} = 3.01\\times10^{-19}\\,\\text{J}$ (1.88 eV).<br>$p = \\frac{h}{\\lambda} = \\frac{6.626\\times10^{-34}}{660\\times10^{-9}} = 1.00\\times10^{-27}\\,\\text{kg m s}^{-1}$.<br>$n = \\frac{P}{E} = \\frac{5\\times10^{-3}}{3.01\\times10^{-19}} = $ <b>$1.66\\times10^{16}$ photons per second</b>.']
        ],
        rules: [['One photon frees at most one electron.', 'So the number of electrons per second follows the number of photons per second, that is, the intensity (above the threshold).'], ['Use hc = 1.988 × 10⁻²⁵ J m.', 'Then E in eV is about 1242/λ in nm; the book’s 300 nm example gives 4.14 eV. Convert λ to metre first if you use joule.']],
        hooks: [['Pay the fee, keep the change', 'Photon energy hν pays the exit fee φ₀; the change is Kmax.'], ['Travels as a wave, lands as a particle', 'Wave nature in propagation, particle nature in interaction.']],
        mist: ['Writing Kmax = hν + φ₀. The work function is subtracted.', 'Leaving λ in nm or Å inside hc/λ when the answer is wanted in joule.', 'Saying the slope of the Kmax–ν graph depends on the metal. The slope is h for every metal; only the intercept changes.', 'Saying a photon has a rest mass or a charge.'],
        board: 'Einstein’s equation is asked almost every year: derive it and explain the laws for 5 marks, or state it for 2 marks. One-mark questions test the slope of the Kmax–ν graph, the momentum of a photon or the threshold wavelength. Numerical questions (3 marks) give λ and φ₀ and ask for Kmax, V₀ or λ₀, or give λ and V₀ and ask for φ₀. Always convert eV to joule with 1.6 × 10⁻¹⁹.',
        ask: ['1 mark: slope of Kmax against ν graph', '2 marks: characteristics of photons', '3 marks: numerical on Kmax, V₀ and λ₀', '5 marks: Einstein’s equation and explanation of the laws']
      },
      {
        id: 'cells', icon: '🔆', name: 'Photo electric cells and their applications', sec: '8.2.8', lab: 'pecalc', fig: FIG_CELL,
        cap: 'Photo emissive cell: a half-cylinder photosensitive cathode C and a rod anode A in an evacuated bulb, with a battery and a galvanometer.',
        idea: '<p>A <b>photo electric cell</b> (photo cell) turns light energy into electrical energy using the photoelectric effect. There are three kinds:</p><ul><li><b>Photo emissive cell</b>: works by the emission of electrons from a metal cathode when light falls on it.</li><li><b>Photo voltaic cell</b>: a semiconductor produces a voltage proportional to the light intensity.</li><li><b>Photo conductive cell</b>: the resistance of a semiconductor changes with the light energy falling on it.</li></ul><p><b>Construction of a photo emissive cell.</b> An evacuated glass or quartz bulb holds two electrodes. The cathode C is a half-cylinder (semi-cylindrical) metal plate coated with a photosensitive material. The anode A is a thin rod along the axis of the half-cylinder. A potential difference is applied between A and C, with a galvanometer G in the circuit.</p><p><b>Working.</b> When light of suitable frequency falls on C, photoelectrons are emitted and attracted to A, so a current flows and G shows it. For a given cathode, the current depends on (i) the intensity of the light and (ii) the potential difference between the anode and the cathode. When the light is cut off, the current stops.</p><p><b>Applications:</b> switching on lights automatically when it gets dark; street lights that switch on at night and off in the day; reproducing sound in motion pictures (the sound track on the film); timers that measure the speed of athletes in a race; exposure meters in photography that measure light intensity and set the exposure time.</p>',
        f: [
          ['Photo cell', 'device that converts light energy into electrical energy by the photoelectric effect'],
          ['Three kinds', 'photo emissive, photo voltaic, photo conductive'],
          ['Cathode C', 'half-cylinder coated with photosensitive material'],
          ['Anode A', 'thin rod along the axis of the cathode'],
          ['Current depends on', 'intensity of the light and the anode to cathode potential difference'],
          ['$n = \\frac{I}{e}$', 'electrons reaching the anode each second for a current I']
        ],
        ex: [
          ['A photo cell gives a steady current of 2 µA. How many electrons leave the cathode each second? What would the current become if the light were made twice as intense (cell saturated)?', '$n = \\frac{I}{e} = \\frac{2\\times10^{-6}}{1.6\\times10^{-19}} = $ <b>$1.25\\times10^{13}$ per second</b>.<br>Number of photoelectrons ∝ intensity, so the saturation current becomes about <b>4 µA</b>.'],
          ['The cathode of a photo cell has a work function of 2.0 eV. Will it respond to (i) red light of 700 nm, (ii) blue light of 450 nm? Find Kmax where it responds.', '$E = \\frac{hc}{\\lambda}$.<br>(i) $E = \\frac{1.988\\times10^{-25}}{700\\times10^{-9}} = 2.84\\times10^{-19}\\,\\text{J} = 1.77\\,\\text{eV}$, less than 2.0 eV: <b>no emission</b>.<br>(ii) $E = \\frac{1.988\\times10^{-25}}{450\\times10^{-9}} = 4.42\\times10^{-19}\\,\\text{J} = 2.76\\,\\text{eV}$: emission, with $K_{max} = 2.76 - 2.0 = $ <b>0.76 eV</b>.'],
          ['How does a photo cell switch street lights on at dusk?', 'In daylight, light falls on the cell and its current keeps a relay holding the lamp circuit open. At dusk the light fades, the photocurrent falls, the relay releases and the street lights come on. At dawn the current rises again and the lights go off.']
        ],
        rules: [['No light, no current.', 'A photo emissive cell gives a current only while light above the threshold frequency falls on its cathode.'], ['More light, more current.', 'Up to saturation the current also depends on the anode potential, as in the photoelectric experiment.']],
        hooks: [['ESTSE', 'Exposure meter, Street lights, Timers for races, Sound from films, Evening lights that switch on by themselves: five uses.'], ['Half-moon cathode, pencil anode', 'C is half a cylinder to catch light; A is a thin rod on its axis.']],
        mist: ['Drawing the anode as a large plate. It is a thin rod on the axis of the half-cylinder.', 'Saying a photo voltaic cell works by electron emission into vacuum. That is the photo emissive cell.', 'Forgetting the galvanometer and battery in the diagram.'],
        board: 'Asked for 2 or 3 marks: list the applications of photo cells, or describe the photo emissive cell with a diagram (construction and working). A 1-mark question may ask for the kinds of photo cells or what the current depends on.',
        ask: ['1 mark: three kinds of photo cells', '2 marks: applications of photo cells', '3 marks: photo emissive cell, construction and working']
      },
      {
        id: 'matter', icon: '🌊', name: 'Matter waves and the de Broglie wavelength', sec: '8.3.1 to 8.3.3', lab: 'dbcalc', fig: FIG_DB,
        cap: 'An electron accelerated from rest through a potential difference V gains kinetic energy eV and has a matter wave of wavelength λ = h/p.',
        idea: '<p>A particle is localised: it has a definite mass, momentum and energy. A wave is spread out, with a frequency, wavelength and amplitude. Classically the two are quite separate. But radiation shows both characters. Guided by the <b>symmetry of nature</b>, <b>de Broglie</b> (1924) proposed that if radiation can behave as particles, then moving material particles such as electrons, protons and neutrons should behave as waves. These waves are called <b>de Broglie waves</b> or <b>matter waves</b>.</p><p>For a photon, $p = \\frac{h}{\\lambda}$. De Broglie suggested that the same relation holds for any particle, so a particle of mass m moving with speed v has a wavelength $\\lambda = \\frac{h}{mv} = \\frac{h}{p}$. The wave property λ is linked to the particle property p through Planck’s constant.</p><p>Because h is so small, the wavelength of everyday objects is far too small to detect (a bullet or a car), but for electrons it is about the size of atomic spacings, so electron waves can be diffracted by crystals. For an electron accelerated through V volt, $\\lambda = \\frac{12.27}{\\sqrt{V}}$ Å; at 100 V it is 1.227 Å. In terms of kinetic energy K, $\\lambda = \\frac{h}{\\sqrt{2mK}}$, so for the same kinetic energy a lighter particle has the longer wavelength.</p>',
        f: [
          ['$\\lambda = \\frac{h}{p} = \\frac{h}{mv}$', 'de Broglie wavelength (Eq. 8.9, 8.10)'],
          ['$v = \\sqrt{\\frac{2eV}{m}}$', 'speed of an electron accelerated from rest through V (Eq. 8.11)'],
          ['$\\lambda = \\frac{h}{\\sqrt{2emV}} = \\frac{12.27}{\\sqrt{V}}\\,\\text{Å}$', 'electron through V volt (Eq. 8.12)'],
          ['$\\lambda = \\frac{h}{\\sqrt{2mK}}$', 'in terms of kinetic energy K (Eq. 8.13)'],
          ['$\\lambda = \\frac{h}{\\sqrt{2mqV}}$', 'any particle of charge q and mass m through V; alpha particle: m = 4mₚ, q = 2e'],
          ['$1\\,\\text{Å} = 10^{-10}\\,\\text{m}$', 'ångström']
        ],
        der: [
          {
            h: 'de Broglie wavelength of a material particle (Eq. 8.9 and 8.10)',
            steps: [
              'A photon of frequency $\\nu$ has energy $E = h\\nu$ and momentum $p = \\frac{E}{c} = \\frac{h\\nu}{c}$.',
              'Using $c = \\nu\\lambda$, that is $\\nu = \\frac{c}{\\lambda}$: $p = \\frac{h}{c}\\times\\frac{c}{\\lambda} = \\frac{h}{\\lambda}$.',
              'So the wavelength of a photon in terms of its momentum is $\\lambda = \\frac{h}{p}$ (Eq. 8.9).',
              'De Broglie, using the symmetry of nature, applied the same relation to every moving material particle. A particle of mass m and speed v has momentum $p = mv$.',
              'Hence $\\lambda = \\frac{h}{mv} = \\frac{h}{p}$ (Eq. 8.10). λ (a wave property) and p (a particle property) are joined by Planck’s constant.'
            ],
            res: '$\\lambda = \\frac{h}{p} = \\frac{h}{mv}$'
          },
          {
            h: 'de Broglie wavelength of an electron accelerated through a potential difference V (Eq. 8.11 to 8.13)',
            steps: [
              'An electron of mass m and charge e is accelerated from rest through a potential difference V. The work done on it by the field, eV, becomes its kinetic energy: $\\frac{1}{2}mv^2 = eV$.',
              'So the speed is $v = \\sqrt{\\frac{2eV}{m}}$ (Eq. 8.11).',
              'The de Broglie wavelength is $\\lambda = \\frac{h}{mv} = \\frac{h}{m\\sqrt{\\frac{2eV}{m}}} = \\frac{h}{\\sqrt{2emV}}$.',
              'Substitute $h = 6.626\\times10^{-34}\\,\\text{J s}$, $e = 1.6\\times10^{-19}\\,\\text{C}$ and $m = 9.11\\times10^{-31}\\,\\text{kg}$: $\\lambda = \\frac{6.626\\times10^{-34}}{\\sqrt{2\\times1.6\\times10^{-19}\\times9.11\\times10^{-31}\\times V}} = \\frac{12.27\\times10^{-10}}{\\sqrt{V}}\\,\\text{m}$.',
              'That is, $\\lambda = \\frac{12.27}{\\sqrt{V}}\\,\\text{Å}$ (Eq. 8.12). For V = 100 V, λ = 1.227 Å.',
              'Since the kinetic energy is $K = eV$, the wavelength can also be written $\\lambda = \\frac{h}{\\sqrt{2mK}}$ (Eq. 8.13).'
            ],
            res: '$\\lambda = \\frac{h}{\\sqrt{2emV}} = \\frac{12.27}{\\sqrt{V}}\\,\\text{Å} = \\frac{h}{\\sqrt{2mK}}$'
          }
        ],
        ex: [
          ['Find the de Broglie wavelength of an electron accelerated from rest through a potential difference of 400 V.', '$\\lambda = \\frac{12.27}{\\sqrt{V}}\\,\\text{Å} = \\frac{12.27}{\\sqrt{400}} = \\frac{12.27}{20} = $ <b>0.614 Å</b> $= 6.14\\times10^{-11}\\,\\text{m}$.'],
          ['An electron has a kinetic energy of 50 eV. Find its de Broglie wavelength. (m = 9.1 × 10⁻³¹ kg)', '$K = 50\\times1.6\\times10^{-19} = 8\\times10^{-18}\\,\\text{J}$.<br>$\\lambda = \\frac{h}{\\sqrt{2mK}} = \\frac{6.626\\times10^{-34}}{\\sqrt{2\\times9.1\\times10^{-31}\\times8\\times10^{-18}}} = \\frac{6.626\\times10^{-34}}{3.82\\times10^{-24}}$<br>$= 1.74\\times10^{-10}\\,\\text{m} = $ <b>1.74 Å</b>.'],
          ['A proton and an electron have the same kinetic energy. Which has the longer de Broglie wavelength, and by what factor? (mₚ = 1.67 × 10⁻²⁷ kg, mₑ = 9.1 × 10⁻³¹ kg)', '$\\lambda = \\frac{h}{\\sqrt{2mK}}$, so for equal K, $\\lambda \\propto \\frac{1}{\\sqrt{m}}$.<br>$\\frac{\\lambda_e}{\\lambda_p} = \\sqrt{\\frac{m_p}{m_e}} = \\sqrt{\\frac{1.67\\times10^{-27}}{9.1\\times10^{-31}}} = \\sqrt{1835} = $ <b>42.8</b>. The electron has the longer wavelength.'],
          ['A cricket ball of mass 0.15 kg moves at 30 m s⁻¹. Find its de Broglie wavelength and say why we never notice it.', '$\\lambda = \\frac{h}{mv} = \\frac{6.626\\times10^{-34}}{0.15\\times30} = $ <b>$1.47\\times10^{-34}\\,\\text{m}$</b>.<br>This is far smaller than any atom or slit, so no diffraction can ever show it: wave nature matters only at the atomic scale.']
        ],
        rules: [['12.27/√V works only for electrons accelerated from rest.', 'For a proton or alpha particle use λ = h/√(2mqV) with its own mass and charge.'], ['Same kinetic energy: the lighter particle has the longer wavelength.', 'Same momentum: same wavelength, whatever the mass.']],
        hooks: [['λ = h over p', '“Wave length is h over momentum”: the bigger the push, the shorter the wave.'], ['12.27 and 100 V', 'At 100 V an electron has λ = 1.227 Å: just move the decimal point.']],
        mist: ['Using 12.27/√V Å for a proton or alpha particle.', 'Putting V in kV, or giving the answer in metre while writing Å.', 'Writing λ = h/(2mK) without the square root.'],
        board: 'Derive λ = h/p and λ = 12.27/√V Å for 3 or 5 marks; this is among the most asked derivations of Volume 2. One-mark questions ask how λ changes when V is made four times (it halves), or compare λ of an electron and a proton. Numerical questions use 12.27/√V or h/√(2mK).',
        ask: ['1 mark: λ when V is made 4 times', '2 marks: what are matter waves', '3 marks: derive λ = h/p', '5 marks: de Broglie wavelength of an electron accelerated through V']
      },
      {
        id: 'dg', icon: '🔬', name: 'Davisson and Germer experiment and the electron microscope', sec: '8.3.4 and 8.3.5', lab: 'dbcalc', fig: FIG_DG,
        cap: 'Davisson and Germer experiment: a fine electron beam from the filament falls on a nickel crystal and a rotating detector measures the scattered intensity at each angle θ.',
        idea: '<p><b>Davisson and Germer experiment</b> (8.3.4) confirmed the wave nature of electrons by diffraction. A filament F, heated by a low tension (L.T.) battery, gives out electrons by thermionic emission. A high tension (H.T.) battery accelerates them towards an anode cylinder, and two thin aluminium diaphragms make them into a fine beam. The beam falls on a <b>single crystal of nickel</b>, whose regularly spaced atomic planes act as a three-dimensional diffraction grating. A <b>detector</b> that can rotate collects the scattered electrons and measures the intensity at each angle θ between the incident and scattered beams.</p><p>For an accelerating voltage of <b>54 V</b>, the scattered intensity showed a sharp peak at <b>θ = 50°</b>. Such a peak can only come from constructive interference of electron waves scattered from different layers of atoms. From the known spacing of the nickel planes, the wavelength worked out to <b>1.65 Å</b>. The de Broglie formula gives $\\lambda = \\frac{12.27}{\\sqrt{54}} = 1.67$ Å. The close agreement confirmed de Broglie’s hypothesis. Neutrons and alpha particles also show diffraction; neutron diffraction is used to study crystal structures.</p><p><b>Electron microscope</b> (8.3.5). <b>Principle:</b> the resolving power of a microscope is inversely proportional to the wavelength of the radiation used. Fast electrons have wavelengths thousands of times shorter than visible light, so an electron microscope has a far higher resolving power and can magnify more than 2,00,000 times. <b>Working:</b> electrons from a hot filament are accelerated through a high potential. Instead of glass lenses, <b>electrostatic or magnetic lenses</b> bend the beam: a magnetic condenser lens makes the beam parallel, it passes through the specimen, and a magnetic objective lens and a magnetic projector lens form a magnified image on a screen.</p>',
        f: [
          ['Target', 'single crystal of nickel, acting as a three-dimensional grating'],
          ['Result', 'peak at θ = 50° for 54 V'],
          ['Measured λ', '1.65 Å (from the crystal spacing)'],
          ['Predicted λ', '$\\frac{12.27}{\\sqrt{54}} = 1.67$ Å'],
          ['Electron microscope principle', 'resolving power $\\propto \\frac{1}{\\lambda}$; electron λ is far shorter than that of light'],
          ['Lenses', 'electrostatic or magnetic: condenser, objective and projector lenses'],
          ['Magnification', 'above 2,00,000 times']
        ],
        ex: [
          ['In the Davisson and Germer experiment the accelerating voltage was 54 V. Find the de Broglie wavelength and compare it with the measured 1.65 Å.', '$\\lambda = \\frac{12.27}{\\sqrt{54}} = \\frac{12.27}{7.35} = $ <b>1.67 Å</b>.<br>The measured value, 1.65 Å, agrees within about 1%, which confirms that electrons behave as waves.'],
          ['Electrons in a microscope are accelerated through 50 kV. Using the book’s formula (ignoring the small relativistic correction), find their wavelength and compare it with yellow light of 5500 Å.', '$\\lambda = \\frac{12.27}{\\sqrt{50000}} = \\frac{12.27}{223.6} = $ <b>0.0549 Å</b>.<br>Ratio: $\\frac{5500}{0.0549} \\approx 1.0\\times10^{5}$. The electron wavelength is about a hundred thousand times shorter, so the electron microscope can resolve far finer detail.'],
          ['Why are crystals used to diffract electrons and not an ordinary diffraction grating?', 'For diffraction the spacing of the grating must be comparable to the wavelength. Electron wavelengths are about 1 Å, close to the spacing of atoms in a crystal, while the lines of a ruled grating are thousands of times farther apart. So a crystal serves as a natural three-dimensional grating.']
        ],
        rules: [['54 V, 50°, nickel.', 'Learn the three numbers together; the measured 1.65 Å and predicted 1.67 Å go with them.'], ['Shorter wavelength, better resolution.', 'That is why the electron microscope wins; its lenses are magnetic or electrostatic, never glass.']],
        hooks: [['54 and 50', 'Davisson and Germer: 54 volt, 50 degree, nickel.'], ['Condenser, objective, projector', 'The same three stages as a projector: make it parallel, magnify, throw it on the screen.']],
        mist: ['Saying the target was a thin gold foil or a ruled grating. It was a single crystal of nickel.', 'Saying the electron microscope uses glass lenses.', 'Mixing up θ (the angle between the incident and scattered beams) with the glancing angle of Bragg’s law.'],
        board: 'The Davisson and Germer experiment is a frequent 5-mark question (with the diagram) and the electron microscope a 3-mark question. One-mark questions ask for the target crystal, the voltage or angle, or the principle of the electron microscope.',
        ask: ['1 mark: target in Davisson and Germer experiment', '2 marks: principle of the electron microscope', '3 marks: working of the electron microscope', '5 marks: Davisson and Germer experiment with diagram']
      },
      {
        id: 'xray', icon: '☢️', name: 'X-rays: production, spectra and applications', sec: '8.4', lab: 'xcalc', fig: FIG_XT,
        cap: 'X-ray tube: electrons from a hot filament are accelerated through a high voltage and strike a tungsten or molybdenum target set in a copper anode at 45°.',
        idea: '<p><b>Discovery.</b> In 1895 <b>Röntgen</b> found that fast electrons striking a target give out a penetrating radiation, which he called X-rays. X-rays are <b>electromagnetic waves</b> of short wavelength, about <b>0.1 to 100 Å</b>. They travel in straight lines with the speed of light, are not deflected by electric or magnetic fields, and can pass through materials that are opaque to visible light.</p><p><b>Production.</b> In an evacuated tube a tungsten filament, heated by a low tension supply, gives out electrons by thermionic emission. A high voltage accelerates them towards a target of a high melting point metal (tungsten or molybdenum) set in a solid copper anode, with its face at 45° to the beam so that the X-rays leave through the side of the tube. Most of the electrons’ kinetic energy becomes heat, so the anode is cooled. The <b>penetrating power</b> of the X-rays depends on the accelerating voltage (speed of the electrons) and the atomic number of the target; the <b>intensity</b> depends on the number of electrons striking the target (the filament current).</p><p><b>X-ray spectra.</b> The <b>continuous spectrum</b> contains all wavelengths above a sharp <b>cut-off wavelength</b> $\\lambda_0$, which depends only on the accelerating voltage, not on the target. It is produced when electrons are slowed down by the nuclei of the target and radiate (braking radiation). The <b>characteristic spectrum</b> is a set of sharp lines whose wavelengths depend on the target metal: a fast electron knocks out an electron from an inner shell (say K), an electron from an outer shell falls into the vacancy and the energy difference comes out as an X-ray photon. Transitions from L, M, N, … to K give the <b>K series</b> (Kα from L, Kβ from M); filling an L vacancy from M, N, O, … gives the longer wavelength <b>L series</b>.</p><p><b>Applications:</b> (1) medical diagnosis: X-ray photographs show fractures, foreign bodies and diseased organs; (2) medical therapy: X-rays kill diseased tissue, used for skin diseases and malignant tumours; (3) industry: checking welded joints, motor tyres, tennis balls and wood for flaws, and detecting contraband goods at customs; (4) scientific research: X-ray diffraction reveals the arrangement of atoms and molecules in crystals.</p>',
        f: [
          ['Wavelength range', '0.1 Å to 100 Å'],
          ['$eV = h\\nu_0 = \\frac{hc}{\\lambda_0}$', 'whole kinetic energy of one electron goes into one photon'],
          ['$\\lambda_0 = \\frac{hc}{eV} = \\frac{12400}{V}\\,\\text{Å}$', 'Duane and Hunt formula for the cut-off wavelength (Eq. 8.14)'],
          ['$\\nu_0 = \\frac{eV}{h} = \\frac{c}{\\lambda_0}$', 'largest frequency in the continuous spectrum'],
          ['Continuous spectrum', 'all wavelengths above λ₀; λ₀ depends only on V'],
          ['Characteristic spectrum', 'sharp lines that depend on the target: K series (Kα, Kβ), L series'],
          ['Penetrating power and intensity', 'penetration: voltage and atomic number of the target; intensity: number of electrons striking it']
        ],
        der: [{
          h: 'Cut-off wavelength of the continuous X-ray spectrum: the Duane and Hunt formula (Eq. 8.14)',
          fig: FIG_XS,
          steps: [
            'An electron accelerated from rest through a potential difference V reaches the target with kinetic energy eV.',
            'It may give up its energy as X-ray photons in steps. The most energetic photon is emitted when the electron gives up all of its kinetic energy in a single photon; this photon has the highest frequency $\\nu_0$ and so the shortest wavelength $\\lambda_0$.',
            'By conservation of energy, $h\\nu_0 = eV$, that is, $\\frac{hc}{\\lambda_0} = eV$.',
            'So $\\lambda_0 = \\frac{hc}{eV}$.',
            'Substituting $h = 6.626\\times10^{-34}\\,\\text{J s}$, $c = 3\\times10^{8}\\,\\text{m s}^{-1}$ and $e = 1.6\\times10^{-19}\\,\\text{C}$: $\\lambda_0 = \\frac{1.24\\times10^{-6}}{V}\\,\\text{m} = \\frac{12400}{V}\\,\\text{Å}$ (Eq. 8.14).',
            'λ₀ depends only on V, not on the target metal, as found in experiment. Classical theory cannot explain such a sharp cut-off; the photon picture does.'
          ],
          res: '$\\lambda_0 = \\frac{hc}{eV} = \\frac{12400}{V}\\,\\text{Å}$'
        }],
        ex: [
          ['An X-ray tube works at 30 kV. Find the cut-off wavelength and the maximum frequency of the X-rays.', '$\\lambda_0 = \\frac{12400}{V}\\,\\text{Å} = \\frac{12400}{30000} = $ <b>0.413 Å</b>.<br>$\\nu_0 = \\frac{c}{\\lambda_0} = \\frac{3\\times10^{8}}{0.413\\times10^{-10}} = $ <b>$7.26\\times10^{18}\\,\\text{Hz}$</b>.'],
          ['The shortest wavelength in the X-rays from a tube is 0.31 Å. Find the accelerating voltage.', '$V = \\frac{12400}{\\lambda_0} = \\frac{12400}{0.31} = 40000\\,\\text{V} = $ <b>40 kV</b>.'],
          ['An X-ray tube is run at 25 kV. Find the energy of the most energetic X-ray photon in eV and in joule.', 'Whole kinetic energy of one electron: $E_{max} = eV = $ <b>25 keV</b>.<br>$E_{max} = 25000\\times1.6\\times10^{-19} = 4\\times10^{-15}\\,\\text{J}$.']
        ],
        rules: [['Cut-off depends on voltage only.', 'The characteristic lines depend on the target only; raising V shifts λ₀ but not Kα or Kβ.'], ['12400/V gives Å when V is in volt.', 'For V in kV the answer is 12.4/V in Å, so 20 kV gives 0.62 Å.']],
        hooks: [['Brake and jump', 'Continuous spectrum: electrons brake near nuclei. Characteristic lines: electrons jump into an inner-shell hole.'], ['12400', 'λ₀ in Å times V in volt is about 12400: both come from hc/e, the same number behind E (eV) ≈ 1242/λ (nm).']],
        mist: ['Saying λ₀ depends on the target metal. It depends only on V.', 'Using 12400/V with V in kV and keeping the unit Å.', 'Saying Kβ has a longer wavelength than Kα. Kβ (from M) has more energy, so a shorter wavelength.', 'Saying X-rays are deflected by a magnetic field; they are uncharged electromagnetic waves.'],
        board: 'A 5-mark question may ask about the production of X-rays with continuous and characteristic spectra, and a 3-mark question for the applications or the Duane and Hunt formula. One-mark questions test what λ₀ depends on, the wavelength range, or the target material. Numerical questions use λ₀ = 12400/V Å.',
        ask: ['1 mark: cut-off wavelength depends on', '2 marks: properties of X-rays', '3 marks: applications of X-rays', '5 marks: continuous and characteristic X-ray spectra']
      }
    ],
    sheet: [
      { h: 'Formulas', head: ['Quantity', 'Formula', 'Notes'], rows: [
        ['Kinetic energy from stopping potential', '$K_{max} = \\frac{1}{2}mv_{max}^2 = eV_0$', 'in eV, Kmax = V₀ numerically'],
        ['Maximum speed', '$v_{max} = \\sqrt{\\frac{2eV_0}{m}} = 5.93\\times10^{5}\\sqrt{V_0}$', 'm s⁻¹, for electrons'],
        ['Planck’s quantum', '$E_n = nh\\nu$', 'n = 1, 2, 3, …'],
        ['Photon energy and momentum', '$E = h\\nu = \\frac{hc}{\\lambda}$, $p = \\frac{h}{\\lambda}$', 'E in eV ≈ 1242/λ (nm)'],
        ['Einstein’s equation', '$h\\nu = \\phi_0 + \\frac{1}{2}mv_{max}^2$', '$K_{max} = h\\nu - \\phi_0$'],
        ['Threshold', '$\\phi_0 = h\\nu_0 = \\frac{hc}{\\lambda_0}$', 'no emission for ν below ν₀'],
        ['Number of photons per second', '$n = \\frac{P}{h\\nu}$', 'P = power of the light'],
        ['de Broglie wavelength', '$\\lambda = \\frac{h}{p} = \\frac{h}{mv} = \\frac{h}{\\sqrt{2mK}}$', 'any particle'],
        ['Electron through V', '$\\lambda = \\frac{h}{\\sqrt{2emV}} = \\frac{12.27}{\\sqrt{V}}$ Å', 'electron only'],
        ['Charged particle through V', '$\\lambda = \\frac{h}{\\sqrt{2mqV}}$', 'alpha: m = 4mₚ, q = 2e'],
        ['X-ray cut-off', '$\\lambda_0 = \\frac{hc}{eV} = \\frac{12400}{V}$ Å', 'Duane and Hunt; $\\nu_0 = \\frac{c}{\\lambda_0}$']] },
      { h: 'Constants and units', head: ['Quantity', 'Value'], rows: [
        ['Planck’s constant h', '6.626 × 10⁻³⁴ J s'],
        ['Charge of electron e', '1.6 × 10⁻¹⁹ C (the book also writes 1.602 × 10⁻¹⁹ C)'],
        ['Mass of electron m', '9.1 × 10⁻³¹ kg (9.11 × 10⁻³¹ kg in the 12.27 derivation)'],
        ['Mass of proton mₚ', '1.67 × 10⁻²⁷ kg'],
        ['Speed of light c', '3 × 10⁸ m s⁻¹'],
        ['1 electron volt', '1.602 × 10⁻¹⁹ J'],
        ['1 ångström', '10⁻¹⁰ m; 1 nm = 10 Å'],
        ['hc', '1.988 × 10⁻²⁵ J m'],
        ['Work functions', 'caesium 2.14 eV, potassium 2.30 eV, copper 4.65 eV, silver 4.7 eV']] },
      { h: 'Definitions', rows: [
        ['Work function', 'minimum energy needed to just remove an electron from the surface of a metal'],
        ['Electron volt', 'kinetic energy gained by an electron accelerated through a potential difference of 1 V'],
        ['Photoelectric effect', 'emission of electrons from a metal surface when light of suitable frequency falls on it'],
        ['Saturation current', 'maximum photocurrent, reached when all the emitted photoelectrons are collected by the anode'],
        ['Stopping potential', 'negative potential of the anode at which the photocurrent just becomes zero'],
        ['Threshold frequency', 'minimum frequency of light below which no photoelectric emission occurs'],
        ['Photon', 'quantum of light energy hν, moving with speed c, with momentum h/λ and no charge'],
        ['Matter waves', 'waves associated with moving material particles, of wavelength λ = h/p']] },
      { h: 'Laws and key results', rows: [
        ['Laws of photoelectric effect', 'threshold frequency exists; current ∝ intensity; Kmax independent of intensity; Kmax rises linearly with ν; no time lag'],
        ['Wave theory fails on', 'Kmax not depending on intensity, the threshold frequency, and the absence of time lag'],
        ['Wave and particle duality', 'light behaves as a wave while it travels and as a particle while it interacts with matter'],
        ['Davisson and Germer', 'nickel crystal, 54 V, peak at 50°, λ measured 1.65 Å, predicted 1.67 Å'],
        ['Electron microscope', 'resolving power ∝ 1/λ; magnetic or electrostatic lenses; magnification above 2,00,000'],
        ['X-rays', 'electromagnetic waves, 0.1 to 100 Å; continuous spectrum with cut-off λ₀ (depends on V) and characteristic lines (depend on target)']] }
    ],
    labs: [
      {
        id: 'pecalc', icon: '🧮', title: 'Photoelectric effect calculator', desc: 'New numbers every time: photon energy, Kmax and stopping potential, threshold wavelength, work function, maximum speed and photons per second.', type: 'calc',
        gens: [
          { name: 'Photon energy', gen: function (R) { var L = R.int(20, 70) * 10, Ej = H * C / (L * 1e-9), ev = Ej / E;
            return { q: 'Find the energy of a photon of wavelength <b>' + L + ' nm</b> in electron volt. (h = 6.626 × 10⁻³⁴ J s, c = 3 × 10⁸ m s⁻¹, e = 1.6 × 10⁻¹⁹ C)', ans: ev, unit: 'eV', dp: 2,
              steps: '$E = \\frac{hc}{\\lambda} = \\frac{6.626\\times10^{-34}\\times3\\times10^{8}}{' + L + '\\times10^{-9}}$ = ' + sci(Ej, 3) + ' J.<br>In eV: ' + sci(Ej, 3) + ' / (1.6 × 10⁻¹⁹) = <b>' + fm(ev, 2) + ' eV</b>.' }; } },
          { name: 'Kmax and stopping potential', gen: function (R) { var phi = R.real(1.8, 4.7, 2), k0 = R.real(0.4, 2.5, 2), L = Math.round(H * C / ((phi + k0) * E) * 1e9), ev = H * C / (L * 1e-9) / E, K = ev - phi;
            return { q: 'Light of wavelength <b>' + L + ' nm</b> falls on a metal of work function <b>' + fm(phi, 2) + ' eV</b>. Find the stopping potential.', ans: K, unit: 'V', dp: 2,
              steps: 'Photon energy: $E = \\frac{hc}{\\lambda} = \\frac{1.988\\times10^{-25}}{' + L + '\\times10^{-9}}$ = ' + sci(ev * E, 3) + ' J = ' + fm(ev, 3) + ' eV.<br>$K_{max} = h\\nu - \\phi_0$ = ' + fm(ev, 3) + ' − ' + fm(phi, 2) + ' = ' + fm(K, 2) + ' eV.<br>$eV_0 = K_{max}$, so $V_0$ = <b>' + fm(K, 2) + ' V</b>.' }; } },
          { name: 'Threshold wavelength', gen: function (R) { var phi = R.real(1.8, 5.0, 2), L0 = H * C / (phi * E) * 1e9;
            return { q: 'The work function of a metal is <b>' + fm(phi, 2) + ' eV</b>. Find its threshold wavelength in nm.', ans: L0, unit: 'nm', dp: 1,
              steps: '$\\phi_0$ = ' + fm(phi, 2) + ' × 1.6 × 10⁻¹⁹ = ' + sci(phi * E, 3) + ' J.<br>$\\lambda_0 = \\frac{hc}{\\phi_0} = \\frac{1.988\\times10^{-25}}{' + fm(phi * E / 1e-19, 3) + '\\times10^{-19}}$ = ' + sci(L0 * 1e-9, 3) + ' m = <b>' + fm(L0, 1) + ' nm</b>.' }; } },
          { name: 'Work function from V₀', gen: function (R) { var L = R.int(20, 45) * 10, ev = H * C / (L * 1e-9) / E, V0 = R.real(0.2, ev - 1.5, 2), phi = ev - V0;
            return { q: 'Light of wavelength <b>' + L + ' nm</b> gives photoelectrons with a stopping potential of <b>' + fm(V0, 2) + ' V</b>. Find the work function of the metal in eV.', ans: phi, unit: 'eV', dp: 2,
              steps: 'Photon energy $\\frac{hc}{\\lambda}$ = ' + sci(ev * E, 3) + ' J = ' + fm(ev, 3) + ' eV.<br>$K_{max} = eV_0$ = ' + fm(V0, 2) + ' eV.<br>$\\phi_0 = h\\nu - K_{max}$ = ' + fm(ev, 3) + ' − ' + fm(V0, 2) + ' = <b>' + fm(phi, 2) + ' eV</b>.' }; } },
          { name: 'Maximum speed', gen: function (R) { var V0 = R.real(0.2, 4, 1), v = 5.93 * Math.sqrt(V0);
            return { q: 'The stopping potential for photoelectrons is <b>' + fm(V0, 1) + ' V</b>. Find their maximum speed. Give the answer as a number times 10⁵ m s⁻¹.', ans: v, unit: '× 10⁵ m s⁻¹', dp: 2,
              steps: '$v_{max} = \\sqrt{\\frac{2eV_0}{m}} = 5.93\\times10^{5}\\sqrt{V_0}$<br>= 5.93 × 10⁵ × √' + fm(V0, 1) + ' = 5.93 × 10⁵ × ' + fm(Math.sqrt(V0), 3) + ' = <b>' + fm(v, 2) + ' × 10⁵ m s⁻¹</b>.' }; } },
          { name: 'Photons per second', gen: function (R) { var P = R.pick([1, 2, 5, 10, 20]), L = R.pick([405, 450, 532, 589, 633, 650, 780]), Ej = H * C / (L * 1e-9), n = P * 1e-3 / Ej;
            return { q: 'A lamp gives out <b>' + P + ' mW</b> of light of wavelength <b>' + L + ' nm</b>. How many photons does it give out each second? Give the answer as a number times 10¹⁵.', ans: n / 1e15, unit: '× 10¹⁵ per second', dp: 2,
              steps: 'Energy of one photon: $\\frac{hc}{\\lambda} = \\frac{1.988\\times10^{-25}}{' + L + '\\times10^{-9}}$ = ' + sci(Ej, 3) + ' J.<br>$n = \\frac{P}{h\\nu}$ = ' + P + ' × 10⁻³ / (' + sci(Ej, 3) + ') = ' + sci(n, 3) + ' = <b>' + fm(n / 1e15, 2) + ' × 10¹⁵ photons per second</b>.' }; } }
        ]
      },
      {
        id: 'dbcalc', icon: '🌊', title: 'de Broglie wavelength calculator', desc: 'New numbers every time: an electron through V, an electron of given kinetic energy, protons and alpha particles, neutrons, and the voltage for a given wavelength.', type: 'calc',
        gens: [
          { name: 'Electron through V', gen: function (R) { var V = R.pick([25, 36, 49, 64, 81, 100, 121, 144, 150, 196, 225, 256, 300, 400, 500, 625, 900, 2500, 10000]), L = 12.27 / Math.sqrt(V);
            return { q: 'An electron is accelerated from rest through a potential difference of <b>' + V + ' V</b>. Find its de Broglie wavelength in ångström.', ans: L, unit: 'Å', dp: 3,
              steps: '$\\lambda = \\frac{12.27}{\\sqrt{V}}$ Å = 12.27 / √' + V + ' = 12.27 / ' + fm(Math.sqrt(V), 3) + ' = <b>' + fm(L, 3) + ' Å</b>.' }; } },
          { name: 'Electron of given energy', gen: function (R) { var K = R.pick([1, 2, 4, 5, 10, 20, 25, 50, 80, 100, 150, 200, 500, 1000]), p = Math.sqrt(2 * ME * K * E), L = H / p * 1e10;
            return { q: 'An electron has a kinetic energy of <b>' + K + ' eV</b>. Find its de Broglie wavelength in ångström. (m = 9.1 × 10⁻³¹ kg)', ans: L, unit: 'Å', dp: 3,
              steps: '$K$ = ' + K + ' × 1.6 × 10⁻¹⁹ = ' + sci(K * E, 3) + ' J.<br>$p = \\sqrt{2mK}$ = √(2 × 9.1 × 10⁻³¹ × ' + sci(K * E, 3) + ') = ' + sci(p, 3) + ' kg m s⁻¹.<br>$\\lambda = \\frac{h}{p}$ = 6.626 × 10⁻³⁴ / (' + sci(p, 3) + ') = ' + sci(L * 1e-10, 3) + ' m = <b>' + fm(L, 3) + ' Å</b>.' }; } },
          { name: 'Proton or alpha particle', gen: function (R) { var al = R.int(0, 1) === 1, V = R.pick([100, 200, 400, 500, 1000, 2000]), m = al ? 4 * MP : MP, q = al ? 2 * E : E, p = Math.sqrt(2 * m * q * V), L = H / p * 1e10;
            return { q: (al ? 'An alpha particle (m = 4mₚ, q = 2e)' : 'A proton') + ' is accelerated from rest through <b>' + V + ' V</b>. Find its de Broglie wavelength. Give the answer as a number times 10⁻³ Å. (mₚ = 1.67 × 10⁻²⁷ kg)', ans: L * 1000, unit: '× 10⁻³ Å', dp: 2,
              steps: '$\\lambda = \\frac{h}{\\sqrt{2mqV}}$ with m = ' + sci(m, 3) + ' kg, q = ' + sci(q, 2) + ' C.<br>$\\sqrt{2mqV}$ = ' + sci(p, 3) + ' kg m s⁻¹.<br>λ = 6.626 × 10⁻³⁴ / (' + sci(p, 3) + ') = ' + sci(L * 1e-10, 3) + ' m = <b>' + fm(L * 1000, 2) + ' × 10⁻³ Å</b>.' }; } },
          { name: 'Neutron, λ = h/mv', gen: function (R) { var v = R.pick([500, 800, 1000, 1500, 2000, 2200, 3000, 4000]), L = H / (MN * v) * 1e10;
            return { q: 'A neutron (m = 1.675 × 10⁻²⁷ kg) moves with a speed of <b>' + v + ' m s⁻¹</b>. Find its de Broglie wavelength in ångström.', ans: L, unit: 'Å', dp: 3,
              steps: '$\\lambda = \\frac{h}{mv}$ = 6.626 × 10⁻³⁴ / (1.675 × 10⁻²⁷ × ' + v + ') = ' + sci(L * 1e-10, 3) + ' m = <b>' + fm(L, 3) + ' Å</b>.' }; } },
          { name: 'Voltage for a wavelength', gen: function (R) { var L = R.pick([0.5, 0.6, 0.75, 1, 1.227, 1.5, 2, 2.5]), V = Math.pow(12.27 / L, 2);
            return { q: 'Through what potential difference must an electron be accelerated from rest so that its de Broglie wavelength is <b>' + L + ' Å</b>?', ans: V, unit: 'V', dp: 1,
              steps: '$\\lambda = \\frac{12.27}{\\sqrt{V}}$, so $V = \\left(\\frac{12.27}{\\lambda}\\right)^2$ = (12.27 / ' + L + ')² = ' + fm(12.27 / L, 3) + '² = <b>' + fm(V, 1) + ' V</b>.' }; } }
        ]
      },
      {
        id: 'xcalc', icon: '☢️', title: 'X-ray cut-off calculator', desc: 'New numbers every time: the cut-off wavelength and frequency for a tube voltage, the voltage for a given cut-off, and the most energetic photon.', type: 'calc',
        gens: [
          { name: 'Cut-off wavelength', gen: function (R) { var kV = R.pick([10, 12.4, 15, 20, 24.8, 25, 30, 40, 50, 62, 80, 100]), L = 12400 / (kV * 1000);
            return { q: 'An X-ray tube is operated at <b>' + kV + ' kV</b>. Find the cut-off wavelength of the X-rays in ångström.', ans: L, unit: 'Å', dp: 3,
              steps: '$\\lambda_0 = \\frac{12400}{V}$ Å = 12400 / ' + (kV * 1000) + ' = <b>' + fm(L, 3) + ' Å</b>.' }; } },
          { name: 'Maximum frequency', gen: function (R) { var kV = R.pick([10, 12.4, 15, 20, 25, 30, 40, 50]), L = 12400 / (kV * 1000), nu = C / (L * 1e-10);
            return { q: 'Find the maximum frequency of the X-rays from a tube run at <b>' + kV + ' kV</b>. Give the answer as a number times 10¹⁸ Hz.', ans: nu / 1e18, unit: '× 10¹⁸ Hz', dp: 2,
              steps: '$\\lambda_0 = \\frac{12400}{V}$ = 12400 / ' + (kV * 1000) + ' = ' + fm(L, 4) + ' Å.<br>$\\nu_0 = \\frac{c}{\\lambda_0}$ = 3 × 10⁸ / (' + fm(L, 4) + ' × 10⁻¹⁰) = <b>' + fm(nu / 1e18, 2) + ' × 10¹⁸ Hz</b>.' }; } },
          { name: 'Voltage for a cut-off', gen: function (R) { var L = R.pick([0.124, 0.155, 0.2, 0.248, 0.31, 0.4, 0.5, 0.62, 0.8, 1, 1.24]), kV = 12.4 / L;
            return { q: 'The shortest wavelength in the X-rays from a tube is <b>' + L + ' Å</b>. Find the accelerating voltage in kV.', ans: kV, unit: 'kV', dp: 2,
              steps: '$V = \\frac{12400}{\\lambda_0}$ = 12400 / ' + L + ' = ' + fm(12400 / L, 0) + ' V = <b>' + fm(kV, 2) + ' kV</b>.' }; } },
          { name: 'Most energetic photon', gen: function (R) { var kV = R.pick([10, 15, 20, 25, 30, 40, 50, 80, 100]), J = kV * 1000 * E;
            return { q: 'An X-ray tube works at <b>' + kV + ' kV</b>. Find the energy of the most energetic X-ray photon in joule. Give the answer as a number times 10⁻¹⁵ J.', ans: J / 1e-15, unit: '× 10⁻¹⁵ J', dp: 2,
              steps: 'The whole kinetic energy of one electron goes into one photon: $E_{max} = eV$ = ' + kV + ' keV.<br>In joule: ' + (kV * 1000) + ' × 1.6 × 10⁻¹⁹ = <b>' + fm(J / 1e-15, 2) + ' × 10⁻¹⁵ J</b>.' }; } }
        ]
      },
      {
        id: 'kgraph', icon: '📈', title: 'Kmax against frequency: move the light', desc: 'Pick a metal, move the frequency and intensity sliders and watch Kmax, the stopping potential and the photocurrent change, with the Einstein line drawn for you.', type: 'custom',
        html: function (S) {
          if (S.nu == null) S.nu = 8;
          if (S.it == null) S.it = 4;
          if (S.mi == null) S.mi = 0;
          var row = function (k, lab, mn, mx, st, v, u) { return '<label class="oc-mono" style="font-size:12px;display:flex;flex-wrap:wrap;gap:6px 10px;align-items:center;margin:6px 0">' + lab + ' <input type="range" data-k="' + k + '" min="' + mn + '" max="' + mx + '" step="' + st + '" value="' + v + '" style="flex:1;max-width:320px;min-width:140px"><b data-show="' + k + '">' + v + '</b> ' + u + '</label>'; };
          return '<div class="oc-ctl"><label>Metal</label>' + METALS.map(function (m, i) { return '<button type="button" class="oc-pill" data-act="m:' + i + '" aria-pressed="' + (S.mi === i) + '">' + m[0] + ' (' + m[1] + ' eV)</button>'; }).join('') + '</div>' +
            row('nu', 'Frequency ν', 2, 20, 0.5, S.nu, '× 10¹⁴ Hz') + row('it', 'Intensity (relative)', 1, 10, 1, S.it, 'units') +
            '<canvas id="kcv" style="width:100%;height:300px;background:#fff;border:1px solid var(--line);border-radius:14px;display:block"></canvas><div id="kout" class="oc-out"></div>' +
            '<p class="oc-small" style="margin-top:6px">The orange line is Kmax = hν − φ₀ for the chosen metal (its dashed part, below the threshold, is not physical). Grey lines are the other metals: all four have the same slope, h. Move the intensity: Kmax never changes, only the number of electrons does.</p>';
        },
        update: function (S, api) {
          var out = api.$('#kout'); if (!out) return;
          var m = METALS[S.mi || 0], phi = m[1], nu = +S.nu, it = +S.it, k = H * 1e14 / E, ev = k * nu, nu0 = phi / k, K = ev - phi, on = K > 0;
          var fns = METALS.map(function (q, i) { var n0 = q[1] / k; return { f: function (x) { return x >= n0 ? k * x - q[1] : NaN; }, col: i === (S.mi || 0) ? '#FF6B0A' : '#C9CEDB', w: i === (S.mi || 0) ? 2.6 : 1.4 }; });
          api.plot('kcv', { x: [0, 20], y: [-5, 7], fns: fns, segs: [{ x1: 0, y1: -phi, x2: nu0, y2: 0, col: '#FF6B0A', dash: [5, 4] }, { x1: nu, y1: -5, x2: nu, y2: 7, col: '#0E3A8A', dash: [3, 3] }],
            pts: [{ x: nu0, y: 0, col: '#0E3A8A', label: 'ν₀' }, { x: nu, y: on ? K : 0, col: on ? '#1F8B5C' : '#C23A3A', label: on ? 'Kmax' : 'no emission' }] });
          out.innerHTML = '<div class="oc-eq">' + m[0] + ': φ₀ = ' + phi + ' eV, ν₀ = φ₀/h = ' + api.num(nu0, 2) + ' × 10¹⁴ Hz, λ₀ = ' + api.num(C / (nu0 * 1e14) * 1e9, 0) + ' nm</div>' +
            '<p style="margin-top:6px;color:var(--ink)">Photon energy hν = ' + api.num(ev, 2) + ' eV (λ = ' + api.num(C / (nu * 1e14) * 1e9, 0) + ' nm). ' +
            (on ? 'Kmax = hν − φ₀ = <b>' + api.num(K, 2) + ' eV</b>, so the stopping potential is <b>' + api.num(K, 2) + ' V</b> and v_max = ' + api.num(5.93 * Math.sqrt(K), 2) + ' × 10⁵ m s⁻¹. Saturation current: <b>' + it + ' units</b> (proportional to intensity).' :
              '<b>No photoelectrons</b>: ν is below the threshold frequency, so no single photon can free an electron, however intense the light (intensity now ' + it + ' units, current 0).') + '</p>';
        },
        act: function (a, S) { if (a.indexOf('m:') === 0) S.mi = +a.slice(2); }
      },
      {
        id: 'emitsort', icon: '🗂️', title: 'Which kind of electron emission?', desc: 'Sort each situation or device to the kind of electron emission it uses.', type: 'sort',
        cats: ['Thermionic', 'Field', 'Photoelectric', 'Secondary'],
        items: [
          ['A metal is heated until its electrons boil off', 0, 'Heat gives the electrons enough energy to cross the surface barrier.'],
          ['The filament of an X-ray tube', 0, 'The hot tungsten filament gives out the electrons by thermionic emission.'],
          ['The electron gun of a cathode ray tube', 0, 'A heated cathode supplies the electrons.'],
          ['A very strong electric field pulls electrons out of a cold metal tip', 1, 'The field alone supplies the energy: field emission.'],
          ['Field emission display', 1, 'Named after the emission it uses: a strong field pulls the electrons out.'],
          ['Ultraviolet light makes a zinc plate lose negative charge', 2, 'Hallwachs’ observation: light ejects electrons.'],
          ['A photo cell that switches on street lights', 2, 'Light falling on the cathode ejects photoelectrons.'],
          ['An exposure meter in photography', 2, 'It measures light intensity with a photo cell.'],
          ['Fast electrons strike a surface and knock out more electrons', 3, 'The bombarding electrons pass on their kinetic energy: secondary emission.'],
          ['Photomultiplier tube', 3, 'Each electron striking a plate releases several more, multiplying the current.'],
          ['Image intensifier', 3, 'It uses secondary emission to multiply the electrons and brighten a faint image.'],
          ['Hertz’s detector spark becoming stronger under ultraviolet light', 2, 'The first sign of the photoelectric effect.']
        ]
      },
      {
        id: 'xorder', icon: '🔢', title: 'How an X-ray tube makes X-rays', desc: 'Put the steps of X-ray production in the right order, from the filament to the spectrum.', type: 'order',
        items: [
          'A low tension supply heats the tungsten filament.',
          'The hot filament gives out electrons by thermionic emission.',
          'A high voltage between the filament and the anode accelerates the electrons.',
          'The fast electrons strike the tungsten or molybdenum target set at 45° in the copper anode.',
          'Electrons slowed down near the nuclei of the target give the continuous spectrum, down to the cut-off λ₀ = 12400/V Å.',
          'Some electrons knock out an inner (K shell) electron from a target atom.',
          'An electron from an outer shell falls into the vacancy and gives out a characteristic line (Kα, Kβ).',
          'Most of the energy turns into heat, which the cooling system carries away.'
        ],
        done: 'Right: heat, emit, accelerate, strike, then braking radiation and characteristic lines, with most of the energy lost as heat.'
      }
    ],
    quiz: [
      { t: 'MCQ', q: 'One electron volt is equal to', o: ['1.602 × 10⁻¹⁹ V', '1.602 × 10⁻¹⁹ J', '1.602 × 10¹⁹ J', '9.1 × 10⁻³¹ J'], a: 1, why: 'The electron volt is a unit of energy: the kinetic energy an electron gains through 1 V, which is 1.602 × 10⁻¹⁹ J.', topic: 'emission' },
      { t: 'MCQ', q: 'Secondary emission of electrons is used in', o: ['X-ray tubes', 'field emission displays', 'photomultiplier tubes', 'electric heaters'], a: 2, why: 'In a photomultiplier, each electron striking a plate knocks out several more: secondary emission. X-ray tubes use thermionic emission.', topic: 'emission' },
      { t: 'MCQ', q: 'The stopping potential in a photoelectric experiment depends on', o: ['the intensity of the light', 'the area of the cathode', 'the anode current', 'the frequency of the light and the metal used'], a: 3, why: 'eV₀ = hν − φ₀, so V₀ depends on ν and on the work function of the metal, not on intensity.', topic: 'pe' },
      { t: 'MCQ', q: 'At a fixed frequency above the threshold, the saturation photocurrent increases when', o: ['the intensity of the light increases', 'the stopping potential increases', 'the work function increases', 'the anode is made negative'], a: 0, why: 'More intense light means more photons per second, so more photoelectrons and a larger saturation current.', topic: 'pe' },
      { t: 'MCQ', q: 'The stopping potential for a metal is 2 V. The maximum kinetic energy of the photoelectrons is', o: ['2 J', '3.2 × 10⁻¹⁹ eV', '2 eV', '0.5 eV'], a: 2, why: 'Kmax = eV₀; in electron volt it is numerically equal to V₀, so 2 eV (= 3.2 × 10⁻¹⁹ J).', topic: 'pe' },
      { t: 'MCQ', q: 'In Hallwachs’ experiment, a negatively charged zinc plate exposed to ultraviolet light', o: ['gains more negative charge', 'is not affected', 'becomes magnetised', 'loses its negative charge'], a: 3, why: 'Ultraviolet light ejects electrons from the zinc, so the negative plate loses its charge and the electroscope leaves close.', topic: 'pe' },
      { t: 'MCQ', q: 'Which result of the photoelectric effect cannot be explained by the wave theory of light?', o: ['the existence of a threshold frequency', 'the photocurrent increasing with intensity', 'light carrying energy', 'light being reflected by the metal'], a: 0, why: 'On the wave picture, any frequency should work if the light is intense enough, so the wave theory cannot explain a threshold frequency.', topic: 'laws' },
      { t: 'MCQ', q: 'According to Planck, the energy of an atomic oscillator of frequency ν can only be', o: ['any value at all', 'nhν, with n = 1, 2, 3, …', 'hν/n', 'n²hν'], a: 1, why: 'Planck’s hypothesis: Eₙ = nhν. Energy is given out or taken in only in whole quanta hν.', topic: 'laws' },
      { t: 'MCQ', q: 'The slope of the graph of maximum kinetic energy of photoelectrons against the frequency of light is', o: ['h/e', 'φ₀', 'h', 'e/h'], a: 2, why: 'Kmax = hν − φ₀ is a straight line of slope h. (The V₀ against ν graph has slope h/e.)', topic: 'photon' },
      { t: 'MCQ', q: 'The momentum of a photon of wavelength λ is', o: ['hλ', 'h/λ', 'hc/λ', 'λ/h'], a: 1, why: 'p = E/c = hν/c = h/λ. hc/λ is its energy, not its momentum.', topic: 'photon' },
      { t: 'MCQ', q: 'The work function of a metal is 2.0 eV. Its threshold wavelength is about', o: ['310 nm', '1240 nm', '621 nm', '400 nm'], a: 2, why: 'λ₀ = hc/φ₀ = 1.988 × 10⁻²⁵ / (2.0 × 1.6 × 10⁻¹⁹) = 6.21 × 10⁻⁷ m = 621 nm.', topic: 'photon' },
      { t: 'MCQ', q: 'Photons of energy 3.3 eV fall on a metal of work function 2.0 eV. The maximum kinetic energy of the photoelectrons is', o: ['5.3 eV', '2.0 eV', '3.3 eV', '1.3 eV'], a: 3, why: 'Kmax = hν − φ₀ = 3.3 − 2.0 = 1.3 eV.', topic: 'photon' },
      { t: 'MCQ', q: 'Which of these is NOT a property of photons?', o: ['they are deflected by a magnetic field', 'they travel with the speed of light', 'they are electrically neutral', 'their energy depends on the frequency'], a: 0, why: 'Photons carry no charge, so electric and magnetic fields do not deflect them.', topic: 'photon' },
      { t: 'MCQ', q: 'A photo emissive cell is used in', o: ['producing X-rays', 'focusing electron beams', 'converting sound into light', 'switching street lights on and off'], a: 3, why: 'Street lights, automatic lights, sound from films, race timers and exposure meters are the applications of photo cells.', topic: 'cells' },
      { t: 'MCQ', q: 'In a photo emissive cell, the anode is', o: ['a half-cylinder coated with photosensitive material', 'a thin rod along the axis of the cathode', 'a single crystal of nickel', 'a tungsten target'], a: 1, why: 'The cathode is the half-cylinder; the anode is a thin rod on its axis that collects the photoelectrons.', topic: 'cells' },
      { t: 'MCQ', q: 'An electron is accelerated from rest through V. If V is made four times, its de Broglie wavelength', o: ['doubles', 'becomes four times', 'is halved', 'becomes one fourth'], a: 2, why: 'λ = 12.27/√V Å ∝ 1/√V. Four times V gives √4 = 2, so λ is halved.', topic: 'matter' },
      { t: 'MCQ', q: 'An electron and a proton have the same momentum. Their de Broglie wavelengths are', o: ['equal', 'larger for the electron', 'larger for the proton', 'in the ratio of their charges'], a: 0, why: 'λ = h/p depends only on momentum, so equal momenta give equal wavelengths.', topic: 'matter' },
      { t: 'MCQ', q: 'The de Broglie wavelength of an electron accelerated through 100 V is', o: ['12.27 Å', '0.1227 Å', '1.227 nm', '1.227 Å'], a: 3, why: 'λ = 12.27/√100 = 12.27/10 = 1.227 Å.', topic: 'matter' },
      { t: 'MCQ', q: 'In the Davisson and Germer experiment, the electrons were diffracted by', o: ['a thin gold foil', 'a single crystal of nickel', 'a ruled glass grating', 'a tungsten plate'], a: 1, why: 'The regularly spaced atomic planes of a nickel crystal act as a three-dimensional grating for electron waves.', topic: 'dg' },
      { t: 'MCQ', q: 'An electron microscope focuses the electron beam with', o: ['glass lenses', 'quartz lenses', 'electrostatic or magnetic lenses', 'concave mirrors'], a: 2, why: 'Electrons are charged, so electric and magnetic fields bend them; glass would simply stop them.', topic: 'dg' },
      { t: 'MCQ', q: 'The cut-off wavelength of the continuous X-ray spectrum depends on', o: ['the accelerating voltage only', 'the target material only', 'both the voltage and the target', 'the filament current only'], a: 0, why: 'λ₀ = hc/eV = 12400/V Å: only V appears. The target decides the characteristic lines.', topic: 'xray' },
      { t: 'MCQ', q: 'An X-ray tube works at 12.4 kV. The cut-off wavelength is', o: ['0.1 Å', '1 Å', '10 Å', '124 Å'], a: 1, why: 'λ₀ = 12400/V = 12400/12400 = 1 Å.', topic: 'xray' },
      { t: 'AR', as: 'The maximum kinetic energy of photoelectrons does not change when the intensity of the light is increased.', re: 'Intensity decides only the number of photons, while the energy hν of each photon decides the maximum kinetic energy.', a: 0, why: 'Both are true, and R explains A: one photon frees one electron, so Kmax = hν − φ₀ depends on the photon energy, not on how many photons arrive.', topic: 'laws' },
      { t: 'AR', as: 'X-rays are not deflected by a magnetic field.', re: 'The wavelength of X-rays is between 0.1 Å and 100 Å.', a: 1, why: 'Both statements are true, but the reason they are not deflected is that X-rays are uncharged electromagnetic waves, not their wavelength range.', topic: 'xray' },
      { t: 'AR', as: 'We do not observe the de Broglie wavelength of a moving car.', re: 'The de Broglie wavelength of a body is directly proportional to its momentum.', a: 2, why: 'A is true: λ = h/mv is about 10⁻³⁹ m for a car, far too small to detect. R is false: λ is inversely proportional to momentum.', topic: 'matter' },
      { t: 'AR', as: 'Light of any frequency can eject photoelectrons from a metal if its intensity is high enough.', re: 'The energy of a photon depends on the frequency of the light.', a: 3, why: 'A is false: below the threshold frequency no electrons come out at any intensity. R is true: E = hν.', topic: 'photon' },

      { t: 'SA', m: 2, q: 'Define work function. Give its unit.', sol: '<p>The work function $\\phi_0$ of a metal is the minimum energy that must be given to an electron to just pull it out of the metal surface.</p><p>It is measured in electron volt (eV); in SI units, joule. 1 eV = 1.602 × 10⁻¹⁹ J.</p>', topic: 'emission' },
      { t: 'SA', m: 2, q: 'Define stopping potential and saturation current.', sol: '<p><b>Stopping potential</b> $V_0$: the negative (retarding) potential given to the anode at which the photocurrent just becomes zero; it stops even the fastest photoelectron, so $eV_0 = K_{max}$.</p><p><b>Saturation current</b>: the maximum photocurrent, reached when the anode is positive enough to collect all the photoelectrons emitted by the cathode. It is proportional to the intensity of the light.</p>', topic: 'pe' },
      { t: 'SA', m: 2, q: 'State Planck’s quantum hypothesis.', sol: '<p>Planck assumed that matter is made of atomic oscillators, each vibrating with its own frequency ν, and that the energy of an oscillator can only have the values $E_n = nh\\nu$, where n = 1, 2, 3, … and h is Planck’s constant.</p><p>So an oscillator emits or absorbs energy only in whole packets (quanta) of size hν: energy is quantised, not continuous.</p>', topic: 'laws' },
      { t: 'SA', m: 2, q: 'Write any four characteristics of photons.', sol: '<ol><li>A photon of frequency ν has energy $E = h\\nu = \\frac{hc}{\\lambda}$; it depends on frequency, not on intensity.</li><li>Photons travel with the speed of light, c.</li><li>A photon has momentum $p = \\frac{h}{\\lambda} = \\frac{h\\nu}{c}$.</li><li>Photons are electrically neutral, so electric and magnetic fields do not deflect them.</li><li>(Also) In photon and electron interactions, energy, linear momentum and angular momentum are conserved, but the number of photons may change.</li></ol>', topic: 'photon' },
      { t: 'SA', m: 2, q: 'Find the energy of a photon of wavelength 600 nm in joule and in electron volt.', sol: '<p>$E = \\frac{hc}{\\lambda} = \\frac{6.626\\times10^{-34}\\times3\\times10^{8}}{600\\times10^{-9}} = 3.313\\times10^{-19}\\,\\text{J}$.</p><p>In eV: $\\frac{3.313\\times10^{-19}}{1.6\\times10^{-19}} = $ <b>2.07 eV</b>.</p>', topic: 'photon' },
      { t: 'SA', m: 2, q: 'Write any four applications of photo electric cells.', sol: '<ol><li>Automatic switching on of lights when it gets dark, and street lights that switch on at night and off in the day.</li><li>Reproduction of sound recorded on motion picture film.</li><li>Timers that measure the speed of athletes during a race.</li><li>Exposure meters in photography, which measure light intensity and set the exposure time.</li></ol>', topic: 'cells' },
      { t: 'SA', m: 2, q: 'What are matter waves? Write the expression for their wavelength.', sol: '<p>De Broglie proposed that moving material particles such as electrons, protons and neutrons behave as waves. The waves associated with them are called matter waves (de Broglie waves).</p><p>Wavelength: $\\lambda = \\frac{h}{p} = \\frac{h}{mv}$, where m is the mass and v the speed of the particle.</p>', topic: 'matter' },
      { t: 'SA', m: 2, q: 'State the principle of the electron microscope.', sol: '<p>The resolving power of a microscope is inversely proportional to the wavelength of the radiation used.</p><p>The de Broglie wavelength of fast electrons is thousands of times shorter than that of visible light, so a beam of electrons, focused by electric or magnetic lenses, gives a much higher resolving power and magnification (above 2,00,000 times).</p>', topic: 'dg' },
      { t: 'SA', m: 2, q: 'An X-ray tube works at 24.8 kV. Find the cut-off wavelength and the maximum frequency of the X-rays.', sol: '<p>$\\lambda_0 = \\frac{12400}{V}\\,\\text{Å} = \\frac{12400}{24800} = $ <b>0.5 Å</b>.</p><p>$\\nu_0 = \\frac{c}{\\lambda_0} = \\frac{3\\times10^{8}}{0.5\\times10^{-10}} = $ <b>$6\\times10^{18}\\,\\text{Hz}$</b>.</p>', topic: 'xray' },

      { t: 'SA', m: 3, q: 'Explain the four kinds of electron emission, with one application of each.', sol: '<ol><li><b>Thermionic emission</b>: when a metal is heated, its free electrons gain enough thermal energy to cross the surface barrier. Use: cathode ray tubes, electron microscopes, X-ray tubes.</li><li><b>Field emission</b>: a very strong electric field applied to the metal pulls the electrons out. Use: field emission displays and field emission microscopes.</li><li><b>Photoelectric emission</b>: light of suitable frequency falling on the metal gives its energy to electrons; the number emitted depends on the intensity. Use: photo cells and photodiodes.</li><li><b>Secondary emission</b>: fast electrons striking a metal pass their energy to surface electrons and knock them out. Use: photomultiplier tubes and image intensifiers.</li></ol>', topic: 'emission' },
      { t: 'SA', m: 3, q: 'State the laws of photoelectric effect.', sol: '<ol><li>For a given metal there is a minimum frequency, the threshold frequency, below which no photoelectrons are emitted, however intense the light.</li><li>Above the threshold, the number of photoelectrons emitted per second (the photocurrent) is directly proportional to the intensity of the light.</li><li>The maximum kinetic energy of the photoelectrons is independent of the intensity of the light.</li><li>The maximum kinetic energy increases linearly with the frequency of the light.</li><li>Photoelectric emission is instantaneous: there is no time lag between the incidence of light and the emission of electrons.</li></ol>', topic: 'laws' },
      { t: 'SA', m: 3, q: 'Why does the wave theory of light fail to explain the photoelectric effect?', sol: '<p>On the wave theory, light energy reaches the metal continuously and is spread over the whole wavefront.</p><ol><li><b>Kinetic energy</b>: more intense light carries more energy, so it should give faster electrons. But experiment shows Kmax does not depend on intensity.</li><li><b>Threshold frequency</b>: given enough intensity, light of any frequency should eject electrons. But below the threshold frequency no electrons come out, however bright the light.</li><li><b>Time lag</b>: each electron would take a long time (even hours or days) to collect enough energy from the spread-out wave. But emission is instantaneous, within about 10⁻⁹ s.</li></ol>', topic: 'laws' },
      { t: 'SA', m: 3, q: 'Describe the construction and working of a photo emissive cell. (Draw a labelled diagram.)', sol: '<p><b>Diagram:</b> an evacuated bulb with a half-cylinder cathode C, a rod anode A on its axis, light falling on C, and a battery and galvanometer G in series (as in the figure in the Photo cells topic).</p><p><b>Construction:</b> an evacuated glass or quartz bulb contains two electrodes. The cathode C is a semi-cylindrical metal plate coated with a photosensitive material. The anode A is a thin rod placed along the axis of the cathode. A potential difference is applied between A and C through a galvanometer G.</p><p><b>Working:</b> when light of suitable frequency falls on the cathode, photoelectrons are emitted and attracted by the anode. The current that flows is shown by the galvanometer. For a given cathode, the current depends on the intensity of the light and on the potential difference between the electrodes. When the light stops, the current stops.</p>', topic: 'cells' },
      { t: 'SA', m: 3, q: 'Light of wavelength 300 nm falls on caesium (φ₀ = 2.14 eV). Find (i) the energy of a photon in eV, (ii) the maximum kinetic energy of the photoelectrons, (iii) their maximum speed.', sol: '<p>(i) $E = \\frac{hc}{\\lambda} = \\frac{6.626\\times10^{-34}\\times3\\times10^{8}}{300\\times10^{-9}} = 6.626\\times10^{-19}\\,\\text{J} = \\frac{6.626\\times10^{-19}}{1.6\\times10^{-19}} = $ <b>4.14 eV</b>.</p><p>(ii) $K_{max} = h\\nu - \\phi_0 = 4.14 - 2.14 = $ <b>2.00 eV</b> (so $V_0 = 2.00$ V).</p><p>(iii) $v_{max} = 5.93\\times10^{5}\\sqrt{V_0} = 5.93\\times10^{5}\\times\\sqrt{2.00} = $ <b>$8.39\\times10^{5}\\,\\text{m s}^{-1}$</b>.</p>', topic: 'photon' },
      { t: 'SA', m: 3, q: 'An electron and an alpha particle are accelerated from rest through the same potential difference. Find the ratio of their de Broglie wavelengths. (mₚ = 1.67 × 10⁻²⁷ kg, mₑ = 9.1 × 10⁻³¹ kg; alpha: mass 4mₚ, charge 2e)', sol: '<p>For a particle of mass m and charge q through V: $\\lambda = \\frac{h}{\\sqrt{2mqV}}$.</p><p>$\\frac{\\lambda_e}{\\lambda_\\alpha} = \\sqrt{\\frac{m_\\alpha q_\\alpha}{m_e q_e}} = \\sqrt{\\frac{4m_p\\times2e}{m_e\\times e}} = \\sqrt{\\frac{8\\times1.67\\times10^{-27}}{9.1\\times10^{-31}}}$</p><p>$= \\sqrt{14681} = $ <b>121</b>. The electron’s wavelength is about 121 times that of the alpha particle.</p>', topic: 'matter' },
      { t: 'SA', m: 3, q: 'Explain the working of an electron microscope.', sol: '<p><b>Principle:</b> resolving power is inversely proportional to wavelength; fast electrons have a wavelength thousands of times shorter than visible light.</p><p><b>Working:</b> electrons from a heated filament are accelerated through a high potential. Electrostatic or magnetic lenses do the job of the glass lenses of an optical microscope. A magnetic condenser lens makes the electron beam parallel; the beam passes through the thin specimen; a magnetic objective lens and a magnetic projector lens then form a highly magnified image on a fluorescent screen or photographic plate.</p><p>Magnifications of more than 2,00,000 times are obtained.</p>', topic: 'dg' },
      { t: 'SA', m: 3, q: 'Write the applications of X-rays.', sol: '<ol><li><b>Medical diagnosis</b>: X-ray photographs (radiographs) show fractures, foreign bodies and diseased organs, since X-rays pass through flesh more easily than through bone.</li><li><b>Medical therapy</b>: X-rays can kill diseased tissue, so they are used to treat skin diseases and malignant tumours.</li><li><b>Industry</b>: to detect flaws in welded joints, motor tyres, tennis balls and wood, and to detect contraband goods at customs.</li><li><b>Scientific research</b>: X-ray diffraction is used to find the arrangement of atoms and molecules in crystals.</li></ol>', topic: 'xray' },

      { t: 'SA', m: 5, q: 'Describe an experiment to study the photoelectric effect. Explain the effect of (i) intensity, (ii) potential difference and (iii) frequency on the photocurrent, with graphs.', sol: '<p><b>Apparatus</b> (draw the figure of the photoelectric topic): an evacuated glass bulb with a quartz window holds a photosensitive cathode C and an anode A. Light of known frequency and intensity from a source S falls on C. A battery B, through a potential divider, makes A positive or negative with respect to C; a centre-zero voltmeter reads the potential and a microammeter the photocurrent.</p><p><b>(i) Intensity:</b> keep the frequency and the accelerating potential fixed and vary the intensity. The photocurrent is directly proportional to the intensity (straight line through the origin on a current against intensity graph): more intense light ejects more electrons per second.</p><p><b>(ii) Potential difference:</b> keep frequency and intensity fixed. As the positive potential of A increases, the current rises and then becomes constant: the saturation current, when all emitted electrons reach A. When A is made negative, the current falls and becomes zero at the stopping potential $V_0$, where even the fastest electron is stopped: $K_{max} = \\frac{1}{2}mv_{max}^2 = eV_0$. Graph: curves for two intensities have different saturation currents but meet the axis at the same $-V_0$, so $V_0$ (and $K_{max}$) do not depend on intensity.</p><p><b>(iii) Frequency:</b> keep the intensity fixed and use different frequencies. Higher frequency gives a larger stopping potential (curves with the same saturation current but larger $-V_0$). A graph of $V_0$ against $\\nu$ is a straight line meeting the frequency axis at the threshold frequency $\\nu_0$: below $\\nu_0$ there is no emission at all. For different metals the lines are parallel.</p>', topic: 'pe' },
      { t: 'SA', m: 5, q: 'Derive Einstein’s photoelectric equation and use it to explain the laws of photoelectric effect.', sol: '<p><b>Derivation.</b> (1) Light of frequency ν consists of photons of energy hν. A photon falling on the metal is absorbed completely by one electron. (2) Part of the energy, the work function $\\phi_0$, frees the electron; the rest becomes its kinetic energy: $h\\nu = \\phi_0 + \\frac{1}{2}mv^2$. (3) At the threshold frequency the electron just escapes with zero kinetic energy, so $h\\nu_0 = \\phi_0$ and $h\\nu = h\\nu_0 + \\frac{1}{2}mv^2$. (4) A surface electron that loses no energy has the maximum kinetic energy, so $K_{max} = \\frac{1}{2}mv_{max}^2 = h\\nu - \\phi_0$.</p><p><b>Explanation of the laws.</b></p><ol><li>Threshold: emission needs $h\\nu \\ge \\phi_0$, so there is a least frequency $\\nu_0 = \\frac{\\phi_0}{h}$.</li><li>Current ∝ intensity: one photon frees one electron; more intense light has more photons, so more electrons per second.</li><li>Kmax independent of intensity: Kmax depends only on hν and φ₀, not on the number of photons.</li><li>Kmax rises linearly with ν: the Kmax–ν graph is a straight line of slope h and intercept −φ₀ (verified by Millikan, same slope for all metals).</li><li>No time lag: a photon gives all its energy to one electron at once.</li></ol>', topic: 'photon' },
      { t: 'SA', m: 5, q: 'Derive an expression for the de Broglie wavelength of an electron accelerated from rest through a potential difference V. Hence find the wavelength for V = 900 V.', sol: '<p>(1) For a photon, $p = \\frac{h\\nu}{c} = \\frac{h}{\\lambda}$; de Broglie applied $\\lambda = \\frac{h}{p} = \\frac{h}{mv}$ to every moving particle.</p><p>(2) An electron (mass m, charge e) accelerated through V gains kinetic energy $\\frac{1}{2}mv^2 = eV$, so $v = \\sqrt{\\frac{2eV}{m}}$.</p><p>(3) $\\lambda = \\frac{h}{mv} = \\frac{h}{\\sqrt{2emV}}$.</p><p>(4) With h = 6.626 × 10⁻³⁴ J s, e = 1.6 × 10⁻¹⁹ C and m = 9.11 × 10⁻³¹ kg: $\\lambda = \\frac{6.626\\times10^{-34}}{\\sqrt{2\\times1.6\\times10^{-19}\\times9.11\\times10^{-31}\\,V}} = \\frac{12.27\\times10^{-10}}{\\sqrt{V}}\\,\\text{m} = \\frac{12.27}{\\sqrt{V}}\\,\\text{Å}$.</p><p>(5) In terms of kinetic energy K = eV: $\\lambda = \\frac{h}{\\sqrt{2mK}}$.</p><p><b>For V = 900 V:</b> $\\lambda = \\frac{12.27}{\\sqrt{900}} = \\frac{12.27}{30} = $ <b>0.409 Å</b>.</p>', topic: 'matter' },
      { t: 'SA', m: 5, q: 'Describe the Davisson and Germer experiment and explain how it confirms the wave nature of electrons.', sol: '<p><b>Diagram</b> (draw the figure of the Davisson and Germer topic): filament F with L.T. battery, anode cylinder and H.T. battery, aluminium diaphragms, nickel crystal, rotating detector, angle θ between the incident and scattered beams.</p><p><b>Apparatus:</b> the filament F, heated by a low tension battery, gives out electrons by thermionic emission. They are accelerated by a high tension battery towards the anode and collimated into a fine beam by two thin aluminium diaphragms. The beam falls on a single crystal of nickel. A detector that can be rotated about the crystal collects the scattered electrons and measures their intensity at different angles θ.</p><p><b>Observation:</b> the intensity of the scattered electrons was plotted against θ for different accelerating voltages. For 54 V, a sharp peak appeared at θ = 50°.</p><p><b>Explanation:</b> the peak is due to constructive interference of electron waves scattered from the regularly spaced layers of atoms, which act as a three-dimensional grating. From the known interatomic spacing of nickel, the wavelength was found to be 1.65 Å. The de Broglie wavelength for 54 V is $\\lambda = \\frac{12.27}{\\sqrt{54}} = 1.67$ Å. The close agreement shows that electrons behave as waves, confirming de Broglie’s hypothesis.</p>', topic: 'dg' },
      { t: 'SA', m: 5, q: 'Explain the production of X-rays. Distinguish between continuous and characteristic X-ray spectra and derive the Duane and Hunt formula. Find the cut-off wavelength for a tube run at 16 kV.', sol: '<p><b>Production</b> (draw the X-ray tube): in an evacuated tube, a tungsten filament heated by a low tension supply gives out electrons by thermionic emission. A high voltage accelerates them to a target (tungsten or molybdenum) set in a copper anode with its face at 45°. The fast electrons are stopped by the target and X-rays come out of the side of the tube. Most of the energy becomes heat, so the anode is cooled.</p><p><b>Continuous spectrum:</b> all wavelengths above a sharp cut-off $\\lambda_0$, produced when electrons are slowed down near the nuclei of the target; $\\lambda_0$ depends only on the accelerating voltage, not on the target. <b>Characteristic spectrum:</b> sharp lines whose wavelengths depend on the target metal; a fast electron knocks out an inner shell electron, an outer electron falls into the vacancy and emits a photon of definite energy (K series: Kα from L to K, Kβ from M to K; L series for vacancies in the L shell).</p><p><b>Duane and Hunt:</b> the shortest wavelength is emitted when an electron gives up all its kinetic energy eV in one photon: $h\\nu_0 = eV$, so $\\frac{hc}{\\lambda_0} = eV$ and $\\lambda_0 = \\frac{hc}{eV}$. Substituting the constants, $\\lambda_0 = \\frac{12400}{V}$ Å.</p><p><b>For 16 kV:</b> $\\lambda_0 = \\frac{12400}{16000} = $ <b>0.775 Å</b>.</p>', topic: 'xray' },
      { t: 'SA', m: 5, q: 'Light of wavelength 330 nm and intensity 1.5 W m⁻² falls on a potassium surface (φ₀ = 2.30 eV) of area 1 cm². Find (i) the maximum kinetic energy of the photoelectrons and the stopping potential, (ii) the number of photons striking the surface each second, (iii) the photocurrent if 20% of the photons eject electrons.', sol: '<p>(i) $E = \\frac{hc}{\\lambda} = \\frac{6.626\\times10^{-34}\\times3\\times10^{8}}{330\\times10^{-9}} = 6.02\\times10^{-19}\\,\\text{J} = \\frac{6.02\\times10^{-19}}{1.6\\times10^{-19}} = 3.76\\,\\text{eV}$.<br>$K_{max} = h\\nu - \\phi_0 = 3.76 - 2.30 = $ <b>1.46 eV</b>; stopping potential $V_0 = $ <b>1.46 V</b>.</p><p>(ii) Energy falling each second = $IA = 1.5\\times1\\times10^{-4} = 1.5\\times10^{-4}\\,\\text{W}$.<br>$n_p = \\frac{IA}{E} = \\frac{1.5\\times10^{-4}}{6.02\\times10^{-19}} = $ <b>$2.49\\times10^{14}$ photons per second</b>.</p><p>(iii) Electrons per second $n_e = 0.20\\times2.49\\times10^{14} = 4.98\\times10^{13}$.<br>$I = n_e e = 4.98\\times10^{13}\\times1.6\\times10^{-19} = 7.97\\times10^{-6}\\,\\text{A} = $ <b>7.97 µA</b>.</p>', topic: 'photon' }
    ],
    cards: [
      ['Work function', 'Least energy needed to just pull an electron out of a metal surface; in eV.'],
      ['1 electron volt', '1.602 × 10⁻¹⁹ J: energy gained by an electron through 1 V.'],
      ['Four kinds of emission', 'Thermionic (heat), field (strong field), photoelectric (light), secondary (fast electrons).'],
      ['Who saw it first?', 'Hertz (1887, UV and sparks), Hallwachs (1888, zinc plate and electroscope), Lenard (current in an evacuated bulb).'],
      ['Saturation current', 'All photoelectrons collected; proportional to intensity.'],
      ['Stopping potential', 'Anode potential that just stops the photocurrent: eV₀ = Kmax. Independent of intensity.'],
      ['v_max from V₀', 'v_max = √(2eV₀/m) = 5.93 × 10⁵ √V₀ m s⁻¹.'],
      ['Threshold frequency', 'Below ν₀ no emission at any intensity; hν₀ = φ₀.'],
      ['Five laws', 'Threshold; current ∝ intensity; Kmax independent of intensity; Kmax linear in ν; no time lag.'],
      ['Wave theory fails on', 'Kmax and intensity, threshold frequency, time lag.'],
      ['Planck', 'Eₙ = nhν: energy in quanta hν.'],
      ['Photon', 'E = hν = hc/λ, p = h/λ, speed c, no charge.'],
      ['Einstein’s equation', 'hν = φ₀ + ½ m v²max, so Kmax = hν − φ₀.'],
      ['Slope of Kmax–ν graph', 'h, the same for every metal; intercept −φ₀.'],
      ['Dual nature of light', 'Wave while travelling, particle while interacting with matter.'],
      ['Photo emissive cell', 'Half-cylinder photosensitive cathode, rod anode on its axis, evacuated bulb.'],
      ['de Broglie wavelength', 'λ = h/p = h/mv = h/√(2mK).'],
      ['Electron through V', 'λ = 12.27/√V Å; 1.227 Å at 100 V.'],
      ['Davisson and Germer', 'Nickel crystal, 54 V, peak at 50°; 1.65 Å measured, 1.67 Å predicted.'],
      ['Electron microscope', 'Resolving power ∝ 1/λ; magnetic or electrostatic lenses; over 2,00,000 times.'],
      ['X-rays', 'Röntgen 1895; electromagnetic waves of 0.1 to 100 Å; not deflected by fields.'],
      ['Duane and Hunt', 'λ₀ = hc/eV = 12400/V Å; depends on V only.'],
      ['Characteristic lines', 'Depend on the target: Kα (L to K), Kβ (M to K); L series from L-shell vacancies.']
    ],
    exam: {
      intro: 'Dual Nature of Radiation and Matter is one of the most scoring units of Volume 2. One-mark questions test the slope of the Kmax–ν graph, what the stopping potential or cut-off wavelength depends on, the momentum of a photon and how λ changes with V. Two- and three-mark questions ask for definitions, the laws of photoelectric effect, the failures of wave theory, photo cells and the applications of X-rays. Five-mark questions ask for Einstein’s equation, the de Broglie wavelength of an electron, the Davisson and Germer experiment and X-ray spectra. Numerical problems on Kmax, V₀, λ₀ and 12.27/√V appear in almost every paper.',
      steps: [
        'For every photoelectric problem, find the photon energy first: E = hc/λ in joule, then divide by 1.6 × 10⁻¹⁹ for eV.',
        'Write Einstein’s equation in the form you need: Kmax = hν − φ₀, eV₀ = Kmax, φ₀ = hν₀ = hc/λ₀. Keep everything in eV or everything in joule.',
        'For an electron accelerated from rest use λ = 12.27/√V Å; for any other particle or a given kinetic energy use λ = h/√(2mK) or h/√(2mqV).',
        'For X-rays use λ₀ = 12400/V Å with V in volt, then ν₀ = c/λ₀ with λ₀ in metre.',
        'In a derivation, number the steps, state the physical idea (one photon, one electron; ½mv² = eV; all energy into one photon) before the algebra, and box the result.'
      ],
      present: [
        'Draw the photoelectric apparatus, the photo cell, the Davisson and Germer set-up and the X-ray tube with every part labelled.',
        'Draw the three photoelectric graphs with labelled axes, the saturation current, −V₀ and ν₀ marked.',
        'Give every numerical answer with its unit, and say which unit (J or eV, m or Å) you are working in.',
        'Write the five laws and the three failures of wave theory as numbered points.'
      ],
      traps: [
        'Writing Kmax = hν + φ₀ or forgetting to convert eV to joule.',
        'Saying brighter light gives faster photoelectrons, or that V₀ depends on intensity.',
        'Using 12.27/√V for a proton or alpha particle.',
        'Saying λ₀ of X-rays depends on the target, or that Kβ has the longer wavelength.',
        'Leaving λ in nm or Å inside hc/λ.'
      ],
      plan: [
        ['Day 1', 'Work function, eV, the four emissions, the photoelectric experiment and its three graphs. Derive Kmax = eV₀ and v_max = 5.93 × 10⁵ √V₀. Sort the emission lab.'],
        ['Day 2', 'Laws, failures of wave theory, Planck’s quanta, photons and Einstein’s equation with the explanation of the laws; photo cells. Work the photoelectric calculator and the Kmax graph lab.'],
        ['Day 3', 'Matter waves: derive λ = h/p and λ = 12.27/√V Å; the Davisson and Germer experiment and the electron microscope. Work the de Broglie calculator.'],
        ['Day 4', 'X-rays: tube, spectra, Duane and Hunt formula, applications; the X-ray order lab and calculator. Then every practice question on paper and the memory cards.']
      ]
    }
  };
})();
