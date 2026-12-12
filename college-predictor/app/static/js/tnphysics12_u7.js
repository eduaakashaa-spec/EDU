/* Physics Studio (TN Class 12), Unit 7: Wave optics (Volume 2). Data for tnphysics12_core.js. */
(function () {
  'use strict';
  var K = { ink: '#0E1B3D', navy: '#0E3A8A', or: '#FF6B0A', mut: '#5A6278', bg: '#FBF7EE', bd: '#E8DFC8', ok: '#1F8B5C', red: '#C23A3A', pale: '#E6ECF7' };
  function fm(x, d) { var p = Math.pow(10, d == null ? 2 : d), v = Math.round(x * p) / p; if (v === 0) v = 0; return String(v).replace('-', '−'); }
  var SUP = { '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹', '-': '⁻' };
  function sci(x, s) { if (x === 0) return '0'; var e = Math.floor(Math.log10(Math.abs(x))), m = x / Math.pow(10, e); m = +m.toPrecision(s || 3); if (Math.abs(m) >= 10) { m = m / 10; e += 1; } if (e === 0) return fm(m, 4); return fm(m, 4) + ' × 10' + String(e).split('').map(function (c) { return SUP[c]; }).join(''); }
  function sind(a) { return Math.sin(a * Math.PI / 180); }
  function cosd(a) { return Math.cos(a * Math.PI / 180); }
  function tand(a) { return Math.tan(a * Math.PI / 180); }
  function asind(x) { return Math.asin(x) * 180 / Math.PI; }
  function atand(x) { return Math.atan(x) * 180 / Math.PI; }

  /* ---------- small SVG builders ---------- */
  function r1(x) { return Math.round(x * 10) / 10; }
  function svg(w, h, body) { return '<svg viewBox="0 0 ' + w + ' ' + h + '" xmlns="http://www.w3.org/2000/svg" font-family="Plus Jakarta Sans, sans-serif" font-size="12"><rect x="1" y="1" width="' + (w - 2) + '" height="' + (h - 2) + '" rx="12" fill="' + K.bg + '" stroke="' + K.bd + '" stroke-width="1.5"/>' + body + '</svg>'; }
  function L(x1, y1, x2, y2, col, w, dash) { return '<line x1="' + r1(x1) + '" y1="' + r1(y1) + '" x2="' + r1(x2) + '" y2="' + r1(y2) + '" stroke="' + (col || K.ink) + '" stroke-width="' + (w || 1.5) + '"' + (dash ? ' stroke-dasharray="' + dash + '"' : '') + '/>'; }
  function hd(x, y, dx, dy, col, s) { var n = Math.sqrt(dx * dx + dy * dy) || 1, ux = dx / n, uy = dy / n; s = s || 8; var bx = x - ux * s, by = y - uy * s;
    return '<polygon points="' + r1(x) + ',' + r1(y) + ' ' + r1(bx - uy * s * 0.45) + ',' + r1(by + ux * s * 0.45) + ' ' + r1(bx + uy * s * 0.45) + ',' + r1(by - ux * s * 0.45) + '" fill="' + (col || K.ink) + '"/>'; }
  function Ar(x1, y1, x2, y2, col, w) { return L(x1, y1, x2, y2, col, w) + hd(x2, y2, x2 - x1, y2 - y1, col); }
  function Ry(x1, y1, x2, y2, col, w, dash) { var mx = (x1 + x2) / 2, my = (y1 + y2) / 2, n = Math.sqrt((x2 - x1) * (x2 - x1) + (y2 - y1) * (y2 - y1)) || 1; return L(x1, y1, x2, y2, col, w, dash) + hd(mx + (x2 - x1) / n * 4, my + (y2 - y1) / n * 4, x2 - x1, y2 - y1, col, 8); }
  function Dm(x1, y1, x2, y2, col) { return L(x1, y1, x2, y2, col || K.mut, 1) + hd(x2, y2, x2 - x1, y2 - y1, col || K.mut, 6) + hd(x1, y1, x1 - x2, y1 - y2, col || K.mut, 6); }
  function T(x, y, s, col, size, anchor, bold) { return '<text x="' + r1(x) + '" y="' + r1(y) + '" fill="' + (col || K.ink) + '" font-size="' + (size || 12) + '"' + (anchor ? ' text-anchor="' + anchor + '"' : '') + (bold ? ' font-weight="700"' : '') + '>' + s + '</text>'; }
  function Pa(d, col, w, fill, dash) { return '<path d="' + d + '" fill="' + (fill || 'none') + '" stroke="' + (col || K.ink) + '" stroke-width="' + (w || 1.5) + '"' + (dash ? ' stroke-dasharray="' + dash + '"' : '') + '/>'; }
  function Rc(x, y, w, h, fill, col) { return '<rect x="' + r1(x) + '" y="' + r1(y) + '" width="' + r1(w) + '" height="' + r1(h) + '" fill="' + fill + '" stroke="' + (col || 'none') + '" stroke-width="1.5"/>'; }
  function Ci(cx, cy, r, fill, col, w) { return '<circle cx="' + r1(cx) + '" cy="' + r1(cy) + '" r="' + r + '" fill="' + (fill || 'none') + '" stroke="' + (col || 'none') + '" stroke-width="' + (w || 1.5) + '"/>'; }
  function arc(cx, cy, r, a1, a2, col) { var p = function (a) { return r1(cx + r * Math.cos(a * Math.PI / 180)) + ' ' + r1(cy + r * Math.sin(a * Math.PI / 180)); };
    return Pa('M ' + p(a1) + ' A ' + r + ' ' + r + ' 0 0 ' + (a2 > a1 ? 1 : 0) + ' ' + p(a2), col || K.ok, 1.8); }
  function curve(f, x0, x1, n) { var d = '', i, x; for (i = 0; i <= n; i++) { x = x0 + (x1 - x0) * i / n; d += (i ? ' L ' : 'M ') + r1(x) + ' ' + r1(f(x)); } return d; }
  function lens(x, y, h, col) { return '<ellipse cx="' + x + '" cy="' + y + '" rx="7" ry="' + h + '" fill="' + K.pale + '" stroke="' + (col || K.navy) + '" stroke-width="2"/>'; }

  var FIG = {};
  /* Huygens construction for refraction: air to glass, i = 50°, n2/n1 = 1.5 */
  FIG.huygens = (function () {
    var i = 50, r = asind(sind(i) / 1.5), Ax = 130, Ay = 150, Lw = 200, ux = sind(i), uy = cosd(i);
    var AB = Lw * cosd(i), BB = Lw * sind(i), Bx = Ax + AB * cosd(i), By = Ay - AB * sind(i), Bpx = Ax + Lw, Bpy = Ay;
    var AA = BB / 1.5, vx = sind(r), vy = cosd(r), Apx = Ax + AA * vx, Apy = Ay + AA * vy;
    var b = Rc(14, 150, 492, 130, K.pale) + L(14, 150, 506, 150, K.navy, 2) +
      L(Ax, 60, Ax, 270, K.mut, 1, '5 4') + L(Bpx, 60, Bpx, 270, K.mut, 1, '5 4') +
      Ry(Ax - 95 * ux, Ay - 95 * uy, Ax, Ay, K.or, 2.4) + Ry(Bx - 45 * ux, By - 45 * uy, Bx, By, K.or, 2.4) + Ry(Bx, By, Bpx, Bpy, K.or, 2.4) +
      L(Ax, Ay, Bx, By, K.navy, 2.5) + L(Apx, Apy, Bpx, Bpy, K.ok, 2.5) +
      Ry(Ax, Ay, Ax + 135 * vx, Ay + 135 * vy, K.or, 2.4) + Ry(Bpx, Bpy, Bpx + 70 * vx, Bpy + 70 * vy, K.or, 2.4) +
      Pa('M ' + r1(Ax + AA) + ' ' + Ay + ' A ' + r1(AA) + ' ' + r1(AA) + ' 0 0 1 ' + r1(Ax - AA * 0.35) + ' ' + r1(Ay + AA * Math.sqrt(1 - 0.35 * 0.35)), K.mut, 1.2, null, '3 3') +
      arc(Ax, Ay, 30, -i, 0) + T(Ax + 36, Ay - 10, 'i', K.ok, 13, null, true) + arc(Bpx, Bpy, 30, 180, 180 - r) + T(Bpx - 46, Bpy + 20, 'r', K.ok, 13, null, true) +
      T(Ax - 14, Ay + 16, 'A', K.ink, 13, null, true) + T(Bx - 4, By - 8, 'B', K.ink, 13, null, true) + T(Bpx + 6, Bpy - 6, 'B′', K.ink, 13, null, true) + T(Apx - 20, Apy + 10, 'A′', K.ink, 13, null, true) +
      T(372, 140, 'Medium 1 (speed v₁)', K.navy, 12, null, true) + T(372, 172, 'Medium 2 (speed v₂)', K.navy, 12, null, true) +
      T(250, 40, 'incident wavefront AB', K.navy, 12) + T(352, 222, 'refracted wavefront A′B′', K.ok, 12) +
      T(250, 272, 'dashed arc: wavelet from A, radius AA′', K.mut, 11) + T(352, 100, 'time B to B′ = time A to A′', K.ink, 11) + T(352, 116, 'BB′/v₁ = AA′/v₂', K.ink, 11, null, true);
    return svg(520, 285, b);
  })();
  /* superposition: in phase and out of phase */
  FIG.superpose = (function () {
    var b = '', p, x0 = 24, w = 220;
    [[0, 'φ = 0: constructive', 'A = a₁ + a₂'], [1, 'φ = π: destructive', 'A = |a₁ − a₂|']].forEach(function (c) {
      var ox = x0 + c[0] * 250, ph = c[0] ? Math.PI : 0;
      b += T(ox + w / 2, 26, c[1], c[0] ? K.red : K.ok, 12, 'middle', true);
      [[70, 18, 0, K.navy, 'y₁'], [70, 10, ph, K.or, 'y₂']].forEach(function (s) { b += L(ox, s[0], ox + w, s[0], K.bd, 1) + Pa(curve(function (x) { return s[0] - s[1] * Math.sin((x - ox) / w * 4 * Math.PI + s[2]); }, ox, ox + w, 80), s[3], 2); });
      b += T(ox + w + 2, 58, 'y₁', K.navy, 11) + T(ox + w + 2, 82, 'y₂', K.or, 11);
      p = 160; b += L(ox, p, ox + w, p, K.bd, 1) + Pa(curve(function (x) { var t = (x - ox) / w * 4 * Math.PI; return p - 18 * Math.sin(t) - 10 * Math.sin(t + ph); }, ox, ox + w, 80), c[0] ? K.red : K.ok, 2.6);
      b += T(ox + w / 2, 205, 'resultant y = y₁ + y₂', K.ink, 11, 'middle') + T(ox + w / 2, 222, c[2], c[0] ? K.red : K.ok, 12, 'middle', true);
    });
    b += T(260, 246, 'I ∝ A²,  I = I₁ + I₂ + 2√(I₁I₂) cos φ', K.navy, 12, 'middle', true);
    return svg(520, 260, b);
  })();
  /* Young's double slit geometry */
  FIG.ydse = (function () {
    var S1 = [160, 120], S2 = [160, 180], Cc = [160, 150], O = [450, 150], P = [450, 70];
    var dx = P[0] - S2[0], dy = P[1] - S2[1], n = Math.sqrt(dx * dx + dy * dy), ux = dx / n, uy = dy / n, t = (S1[0] - S2[0]) * ux + (S1[1] - S2[1]) * uy, M = [S2[0] + t * ux, S2[1] + t * uy];
    var th = atand((O[1] - P[1]) / (P[0] - Cc[0])), b = '';
    b += Ci(50, 150, 4, K.or) + T(50, 170, 'S', K.ink, 13, 'middle', true) + L(55, 150, 155, 120, K.or, 1, '3 3') + L(55, 150, 155, 180, K.or, 1, '3 3');
    b += Rc(156, 40, 8, 74, K.mut) + Rc(156, 126, 8, 48, K.mut) + Rc(156, 186, 8, 74, K.mut) + L(450, 40, 450, 262, K.navy, 3);
    b += L(S1[0], S1[1], P[0], P[1], K.or, 1.8) + L(S2[0], S2[1], P[0], P[1], K.or, 1.8) + L(Cc[0], Cc[1], P[0], P[1], K.mut, 1.2, '5 4') + L(Cc[0], Cc[1], O[0], O[1], K.mut, 1.2, '5 4');
    b += L(S1[0], S1[1], M[0], M[1], K.red, 1.6) + L(S2[0], S2[1], M[0], M[1], K.red, 3);
    b += arc(Cc[0], Cc[1], 50, -th, 0) + T(Cc[0] + 56, Cc[1] - 3, 'θ', K.ok, 13, null, true);
    b += T(S1[0] - 4, S1[1] - 10, 'S₁', K.ink, 13, 'end', true) + T(S2[0] - 4, S2[1] + 18, 'S₂', K.ink, 13, 'end', true) + T(Cc[0] - 14, Cc[1] + 4, 'C', K.ink, 12, 'end', true) + T(M[0] + 8, M[1] + 14, 'M', K.red, 12, null, true);
    b += T(O[0] + 8, O[1] + 4, 'O', K.ink, 13, null, true) + T(P[0] + 8, P[1] + 4, 'P', K.ink, 13, null, true) + Dm(470, 73, 470, 147, K.navy) + T(476, 114, 'y', K.navy, 13, null, true);
    b += Dm(140, 123, 140, 177, K.navy) + T(132, 154, 'd', K.navy, 13, 'end', true) + Dm(164, 248, 446, 248, K.navy) + T(305, 242, 'D', K.navy, 13, 'middle', true);
    b += T(200, 205, 'S₂M = δ = d sin θ ≈ dy/D', K.red, 12, null, true) + T(450, 280, 'screen', K.navy, 11, 'middle') + T(160, 280, 'double slit', K.mut, 11, 'middle');
    return svg(520, 292, b);
  })();
  /* thin film: reflected and transmitted rays */
  FIG.thinfilm = (function () {
    var i = 40, r = asind(sind(i) / 1.33), ux = sind(i), uy = cosd(i), top = 110, bot = 160, w = (bot - top) * tand(r);
    var Ax = 150, Bx = Ax + w, Cx = Bx + w, Dx = Cx + w, b = '';
    b += Rc(20, top, 480, bot - top, K.pale, K.navy) + T(258, top + 30, 'film: thickness d, refractive index μ', K.navy, 12, null, true) + T(30, 96, 'air', K.mut, 12) + T(30, 182, 'air (or a less dense medium)', K.mut, 12);
    b += Ry(Ax - 100 * ux, top - 100 * uy, Ax, top, K.or, 2.2) + Ry(Ax, top, Ax + 90 * ux, top - 90 * uy, K.or, 2.2) + T(Ax + 90 * ux + 4, top - 90 * uy, 'E', K.ink, 13, null, true);
    b += L(Ax, top, Bx, bot, K.or, 1.8) + L(Bx, bot, Cx, top, K.or, 1.8) + L(Cx, top, Dx, bot, K.or, 1.8);
    b += Ry(Cx, top, Cx + 90 * ux, top - 90 * uy, K.navy, 2.2) + T(Cx + 90 * ux + 4, top - 90 * uy, 'F', K.ink, 13, null, true);
    b += Ry(Bx, bot, Bx + 70 * ux, bot + 70 * uy, K.ok, 2.2) + Ry(Dx, bot, Dx + 70 * ux, bot + 70 * uy, K.ok, 2.2);
    b += L(Ax, top - 50, Ax, top, K.mut, 1, '4 3') + arc(Ax, top, 26, -90, -90 - i) + T(Ax - 16, top - 30, 'i', K.ok, 13, null, true);
    b += L(Bx, bot, Bx, bot - 46, K.mut, 1, '4 3') + T(Bx + 6, bot - 34, 'r', K.ok, 12, null, true);
    b += T(Ax - 6, top - 6, 'A', K.ink, 12, 'end', true) + T(Bx, bot + 16, 'B', K.ink, 12, 'middle', true) + T(Cx + 2, top - 8, 'C', K.ink, 12, null, true) + T(Dx, bot + 16, 'D', K.ink, 12, 'middle', true);
    b += Dm(480, top + 2, 480, bot - 2, K.navy) + T(472, 139, 'd', K.navy, 13, 'end', true);
    b += T(300, 40, 'Reflected rays AE and CF', K.navy, 12, null, true) + T(300, 56, 'bright: 2μd = (2n − 1)λ/2', K.navy, 11) + T(300, 72, 'dark: 2μd = nλ (extra λ/2 at A)', K.navy, 11);
    b += T(300, 212, 'Transmitted rays', K.ok, 12, null, true) + T(300, 228, 'bright: 2μd = nλ', K.ok, 11) + T(300, 244, 'dark: 2μd = (2n − 1)λ/2', K.ok, 11);
    return svg(520, 262, b);
  })();
  /* single slit diffraction with intensity pattern */
  FIG.slit = (function () {
    var b = '', Cc = [150, 150], O = [400, 150], P = [400, 100], th = atand(50 / 250);
    for (var k = 0; k < 5; k++) b += Ry(30, 100 + k * 25, 140, 100 + k * 25, K.or, 1.6);
    b += Rc(146, 30, 8, 64, K.mut) + Rc(146, 206, 8, 64, K.mut) + L(400, 30, 400, 270, K.navy, 3);
    b += L(Cc[0], Cc[1], O[0], O[1], K.mut, 1.2, '5 4') + L(Cc[0], Cc[1], P[0], P[1], K.or, 1.8) + L(150, 94, P[0], P[1], K.or, 1.2) + L(150, 206, P[0], P[1], K.or, 1.2);
    b += arc(Cc[0], Cc[1], 60, -th, 0) + T(Cc[0] + 66, Cc[1] - 4, 'θ', K.ok, 13, null, true);
    b += T(158, 92, 'A', K.ink, 12, null, true) + T(158, 220, 'B', K.ink, 12, null, true) + T(140, 154, 'C', K.ink, 12, 'end', true) + Dm(120, 96, 120, 204, K.navy) + T(112, 165, 'a', K.navy, 13, 'end', true);
    b += T(392, 146, 'O', K.ink, 12, 'end', true) + T(392, 98, 'P', K.ink, 12, 'end', true) + T(30, 84, 'plane wavefront', K.or, 11);
    var d = '', y, I, bb;
    for (y = 36; y <= 264; y += 1) { bb = Math.PI * (y - 150) / 50; I = Math.abs(bb) < 1e-6 ? 1 : Math.pow(Math.sin(bb) / bb, 2); d += (y === 36 ? 'M ' : ' L ') + r1(406 + 80 * I) + ' ' + y; }
    b += Pa(d, K.red, 2) + T(440, 196, 'central', K.red, 11) + T(440, 210, 'maximum', K.red, 11) + T(414, 92, 'first minimum', K.ink, 11) + T(414, 106, 'a sin θ = λ', K.ink, 11, null, true);
    b += T(250, 290, 'Width of central maximum on the screen = 2λD/a', K.navy, 12, 'middle', true);
    return svg(520, 302, b);
  })();
  /* diffraction grating: path difference between corresponding points */
  FIG.grating = (function () {
    var b = '', th = 25, ux = cosd(th), uy = -sind(th), y, P1 = [200, 135], P2 = [200, 165];
    for (y = 48; y < 240; y += 30) b += Rc(196, y, 8, 12, K.navy);
    for (y = 69; y < 240; y += 30) b += Ry(60, y + 0, 190, y + 0, K.or, 1.2);
    var t = (P1[0] - P2[0]) * ux + (P1[1] - P2[1]) * uy, N = [P2[0] + t * ux, P2[1] + t * uy];
    b += L(P1[0], P1[1], P1[0] + 230 * ux, P1[1] + 230 * uy, K.ok, 1.8) + L(P2[0], P2[1], P2[0] + 230 * ux, P2[1] + 230 * uy, K.ok, 1.8) + hd(P1[0] + 230 * ux, P1[1] + 230 * uy, ux, uy, K.ok) + hd(P2[0] + 230 * ux, P2[1] + 230 * uy, ux, uy, K.ok);
    b += L(P1[0], P1[1], N[0], N[1], K.red, 1.4, '3 3') + L(P2[0], P2[1], N[0], N[1], K.red, 3.2) + L(200, 150, 440, 150, K.mut, 1, '5 4') + arc(P2[0], P2[1], 40, -th, 0) + T(P2[0] + 46, P2[1] - 3, 'θ', K.ok, 13, null, true);
    b += T(178, 128, 'slit', K.ink, 11, 'end') + T(214, 102, 'ruling', K.navy, 11) + Dm(186, 151, 186, 167, K.navy) + T(180, 164, 'a', K.navy, 12, 'end', true) + Dm(186, 139, 186, 149, K.mut) + T(180, 148, 'b', K.mut, 12, 'end', true);
    b += T(260, 196, 'path difference = (a + b) sin θ', K.red, 12, null, true) + T(260, 214, 'grating element e = a + b = 1/N', K.navy, 12) + T(260, 232, 'maxima: (a + b) sin θ = mλ', K.navy, 12, null, true);
    b += T(60, 38, 'parallel monochromatic light', K.or, 11) + T(200, 262, 'grating AB', K.navy, 11, 'middle', true) + T(430, 40, 'to telescope', K.ok, 11, 'end');
    return svg(520, 276, b);
  })();
  /* polariser and analyser */
  FIG.polar = (function () {
    var b = '', y = 130;
    b += L(20, y, 500, y, K.mut, 1, '5 4');
    [0, 45, 90, 135].forEach(function (a) { var dx = 18 * cosd(a), dy = 18 * sind(a); b += L(60 - dx, y - dy, 60 + dx, y + dy, K.or, 2) + hd(60 + dx, y + dy, dx, dy, K.or, 6) + hd(60 - dx, y - dy, -dx, -dy, K.or, 6); });
    b += T(60, 176, 'unpolarised', K.or, 11, 'middle') + T(60, 190, 'intensity I', K.or, 11, 'middle');
    b += '<ellipse cx="160" cy="' + y + '" rx="16" ry="62" fill="' + K.pale + '" stroke="' + K.navy + '" stroke-width="2"/>' + L(160, y - 54, 160, y + 54, K.navy, 2.5);
    b += T(160, 214, 'polariser', K.navy, 12, 'middle', true) + T(160, 58, 'axis', K.navy, 11, 'middle');
    b += L(260, y - 24, 260, y + 24, K.ok, 2.4) + hd(260, y - 24, 0, -1, K.ok, 7) + hd(260, y + 24, 0, 1, K.ok, 7) + T(260, 176, 'plane polarised', K.ok, 11, 'middle') + T(260, 190, 'I₀ = I/2', K.ok, 11, 'middle', true);
    var a = 35, ax = 54 * sind(a), ay = 54 * cosd(a);
    b += '<ellipse cx="360" cy="' + y + '" rx="16" ry="62" fill="' + K.pale + '" stroke="' + K.navy + '" stroke-width="2"/>' + L(360 - ax * 0.3, y + ay, 360 + ax * 0.3, y - ay, K.navy, 2.5) + L(360, y - 54, 360, y + 54, K.mut, 1, '3 3');
    b += T(360, 214, 'analyser', K.navy, 12, 'middle', true) + T(372, 66, 'θ', K.ok, 13, null, true);
    var tx = 24 * sind(a) * 0.3, ty = 24 * cosd(a) * cosd(a);
    b += L(450 - tx, y + ty, 450 + tx, y - ty, K.red, 2.4) + hd(450 + tx, y - ty, tx, -ty, K.red, 7) + hd(450 - tx, y + ty, -tx, ty, K.red, 7) + T(450, 176, 'I = I₀ cos²θ', K.red, 12, 'middle', true) + T(450, 190, '(Malus’ law)', K.red, 11, 'middle');
    b += T(260, 32, 'θ = angle between the transmission axes', K.ink, 12, 'middle');
    return svg(520, 230, b);
  })();
  /* Brewster angle */
  FIG.brewster = (function () {
    var ip = 56.3, rp = 90 - ip, O = [250, 150], b = '';
    b += Rc(14, 150, 492, 112, K.pale) + L(14, 150, 506, 150, K.navy, 2) + L(250, 40, 250, 255, K.mut, 1, '5 4');
    var ix = sind(ip), iy = cosd(ip), sx = sind(rp), sy = cosd(rp), A0 = [O[0] - 160 * ix, O[1] - 160 * iy], R0 = [O[0] + 160 * ix, O[1] - 160 * iy], F0 = [O[0] + 110 * sx, O[1] + 110 * sy];
    b += Ry(A0[0], A0[1], O[0], O[1], K.or, 2.4) + Ry(O[0], O[1], R0[0], R0[1], K.red, 2.4) + Ry(O[0], O[1], F0[0], F0[1], K.ok, 2.4);
    var u1 = [ix, -iy], u2 = [sx, sy];
    b += Pa('M ' + r1(O[0] + 13 * u1[0]) + ' ' + r1(O[1] + 13 * u1[1]) + ' L ' + r1(O[0] + 13 * u1[0] + 13 * u2[0]) + ' ' + r1(O[1] + 13 * u1[1] + 13 * u2[1]) + ' L ' + r1(O[0] + 13 * u2[0]) + ' ' + r1(O[1] + 13 * u2[1]), K.ink, 1.2) + T(O[0] + 30, O[1] + 18, '90°', K.ink, 11, null, true);
    b += arc(O[0], O[1], 40, -90 - ip, -90) + T(O[0] - 34, O[1] - 46, 'iₚ', K.ok, 13, 'end', true) + arc(O[0], O[1], 40, 90 - rp, 90) + T(O[0] + 8, O[1] + 58, 'rₚ', K.ok, 13, null, true);
    [0.35, 0.6].forEach(function (f) { var x = A0[0] + (O[0] - A0[0]) * f, y = A0[1] + (O[1] - A0[1]) * f; b += Ci(x, y, 3, K.or) + L(x - 9 * iy, y + 9 * ix, x + 9 * iy, y - 9 * ix, K.or, 1.6); });
    [0.4, 0.7].forEach(function (f) { var x = O[0] + (R0[0] - O[0]) * f, y = O[1] + (R0[1] - O[1]) * f; b += Ci(x, y, 3.2, K.red); });
    b += T(40, 60, 'unpolarised light', K.or, 12, null, true) + T(392, 80, 'reflected: plane', K.red, 12, null, true) + T(392, 96, 'polarised', K.red, 12, null, true) + T(392, 112, '(dots: vibrations ⊥', K.red, 11) + T(392, 126, 'plane of incidence)', K.red, 11);
    b += T(330, 236, 'refracted: partially polarised', K.ok, 12, null, true) + T(30, 176, 'tan iₚ = n', K.navy, 14, null, true) + T(30, 196, 'iₚ + rₚ = 90°', K.navy, 12) + T(30, 140, 'air', K.mut, 11) + T(30, 250, 'glass (n)', K.mut, 11);
    return svg(520, 270, b);
  })();
  /* simple microscope, near point focusing */
  FIG.micro = (function () {
    var x0 = 300, y0 = 170, f = 100, u = -70, h = 40, v = 1 / (1 / f + 1 / u), hi = h * v / u, ox = x0 + u, ix = x0 + v, b = '';
    b += L(20, y0, 500, y0, K.mut, 1) + lens(x0, y0, 80);
    b += L(x0 - f, y0 - 4, x0 - f, y0 + 4, K.navy, 2) + T(x0 - f, y0 + 18, 'F', K.navy, 12, 'middle', true) + L(x0 + f, y0 - 4, x0 + f, y0 + 4, K.navy, 2) + T(x0 + f, y0 + 18, 'F′', K.navy, 12, 'middle', true) + T(x0 + 10, y0 + 16, 'O', K.ink, 12, null, true);
    b += Ar(ox, y0, ox, y0 - h, K.or, 3) + T(ox, y0 + 18, 'B', K.or, 12, 'middle', true) + T(ox + 4, y0 - h - 6, 'A', K.or, 12, null, true);
    b += L(ix, y0, ix, y0 - hi, K.navy, 2.5, '6 4') + hd(ix, y0 - hi, 0, -1, K.navy) + T(ix, y0 + 18, 'B′', K.navy, 12, 'middle', true) + T(ix - 6, y0 - hi - 6, 'A′', K.navy, 12, 'end', true);
    b += Ry(ox, y0 - h, x0, y0 - h, K.or, 1.8) + Ry(x0, y0 - h, x0 + 1.6 * f, y0 - h + 1.6 * h, K.or, 1.8) + L(x0, y0 - h, ix, y0 - hi, K.or, 1, '4 4');
    b += L(ox, y0 - h, x0, y0, K.ok, 1.8) + Ry(x0, y0, x0 + 150, y0 + 150 * h / (-u), K.ok, 1.8) + L(ox, y0 - h, ix, y0 - hi, K.ok, 1, '4 4');
    b += Pa('M 478 152 Q 498 170 478 188', K.ink, 2) + T(478, 208, 'eye', K.ink, 11, 'middle');
    b += Dm(ix, 250, x0, 250, K.navy) + T((ix + x0) / 2, 244, 'v = −D (near point, 25 cm)', K.navy, 11, 'middle', true);
    b += T(340, 34, 'Image: virtual, erect, magnified', K.navy, 12, null, true) + T(340, 52, 'm = 1 + D/f', K.navy, 13, null, true);
    return svg(520, 266, b);
  })();
  /* astronomical telescope, normal adjustment */
  FIG.tele = (function () {
    var y0 = 150, xo = 110, fo = 240, fe = 60, xe = xo + fo + fe, xf = xo + fo, al = 8, hI = fo * tand(al), b = '', be = atand(hI / fe);
    b += L(20, y0, 505, y0, K.mut, 1) + lens(xo, y0, 78) + lens(xe, y0, 56);
    var yI = y0 + hI, ins = [[xo, y0 - 40], [xo, y0], [xo, y0 + 40]], ex = cosd(be), ey = -sind(be);
    ins.forEach(function (p) { var sx = p[0] - 90, sy = p[1] - 90 * tand(al); b += Ry(sx, sy, p[0], p[1], K.or, 1.6) + L(p[0], p[1], xf, yI, K.or, 1.6);
      var k = (xe - xf) / (xf - p[0]), qx = xe, qy = yI + (yI - p[1]) * k; b += L(xf, yI, qx, qy, K.or, 1.6) + Ry(qx, qy, qx + 70 * ex, qy + 70 * ey, K.ok, 1.8); });
    b += Ar(xf, y0, xf, yI, K.navy, 2.5) + T(xf - 8, yI + 20, 'real, inverted image', K.navy, 11, 'end') + L(xf, y0 - 4, xf, y0 + 4, K.navy, 2) + T(xf - 4, y0 - 8, 'Fₒ, Fₑ', K.navy, 11, 'end', true);
    b += arc(xo, y0, 46, 0, al) + T(xo + 52, y0 + 14, 'α', K.ok, 13, null, true) + arc(xe, y0, 30, -be, 0) + T(xe + 34, y0 - 4, 'β', K.ok, 13, null, true) + L(xe, y0, xe + 60 * ex, y0 + 60 * ey, K.mut, 1, '4 3');
    b += T(xo, 62, 'objective (fₒ, large aperture)', K.navy, 11, 'middle', true) + T(xe, 84, 'eyepiece (fₑ)', K.navy, 11, 'middle', true);
    b += Dm(xo, 256, xf, 256, K.navy) + T((xo + xf) / 2, 250, 'fₒ', K.navy, 12, 'middle', true) + Dm(xf, 256, xe, 256, K.navy) + T((xf + xe) / 2, 250, 'fₑ', K.navy, 12, 'middle', true);
    b += T(260, 280, 'm = β/α = fₒ/fₑ,  length L = fₒ + fₑ', K.ink, 12, 'middle', true) + T(30, 40, 'parallel rays from a distant star', K.or, 11);
    return svg(520, 292, b);
  })();

  window.TP12 = {
    id: 'u7', name: 'TN Class 12 Physics',
    lead: '<p>Unit 7 treats light as a <b>wave</b>. It starts with the four theories of light and <b>Huygens’ principle</b>, which proves the laws of reflection and refraction. Then come the three things only a wave can do: <b>interference</b> (Young’s double slit and thin films), <b>diffraction</b> (single slit, grating, resolution) and <b>polarisation</b> (Malus’ law, Brewster’s law, Nicol prism). It ends with <b>optical instruments</b>: microscopes, telescopes, the spectrometer and the eye. It carries many derivations and many short numericals, so learn each derivation with its diagram and practise the formulas until the substitution is automatic.</p>',
    path: [
      ['Theories and Huygens', 'Learn the four theories with one success and one failure each. Then draw the Huygens construction and write the proofs of reflection and refraction until you can do them from memory.'],
      ['Interference', 'Learn the resultant intensity formula, the link φ = (2π/λ)δ and the conditions for coherence. Then derive the fringe width of Young’s experiment and work the fringe calculators.'],
      ['Thin films and diffraction', 'Learn the reflected and transmitted conditions for thin films. Then the single slit minima, the special cases of the first minimum, Fresnel’s distance and the grating equation.'],
      ['Polarisation', 'Learn Malus’ law and Brewster’s law with their proofs, the uses of polaroids, the pile of plates, double refraction and the Nicol prism. Work the polaroid and Brewster calculators.'],
      ['Instruments', 'Derive the magnification of the simple microscope (both focusings), the compound microscope and the astronomical telescope, and learn the resolving powers. Then the eye defects and their correcting lenses.'],
      ['Revise', 'Do every practice question, write out each 5-mark derivation once against the clock, and flip the memory cards.']
    ],
    cold: [
      ['$I = I_1 + I_2 + 2\\sqrt{I_1 I_2}\\cos\\varphi$', 'Resultant intensity of two coherent waves. For equal intensities $I_0$: $I = 4I_0\\cos^2(\\varphi/2)$, so the maximum is $4I_0$ and the minimum is zero.'],
      ['$\\varphi = \\frac{2\\pi}{\\lambda}\\,\\delta$', 'Phase difference from path difference. Bright when δ = nλ, dark when δ = (2n − 1)λ/2.'],
      ['$\\beta = \\frac{\\lambda D}{d}$', 'Fringe width in Young’s double slit, the same for bright and dark fringes. Bright fringes at y = nλD/d.'],
      ['$a\\sin\\theta = n\\lambda$', 'Minima of a single slit. A grating gives maxima at (a + b) sin θ = mλ, that is sin θ = Nmλ. Fresnel’s distance z = a²/2λ.'],
      ['$I = I_0\\cos^2\\theta$ and $\\tan i_p = n$', 'Malus’ law and Brewster’s law. Unpolarised light through one polaroid keeps half its intensity.'],
      ['$m = 1 + \\frac{D}{f}$, $m = \\frac{f_o}{f_e}$', 'Simple microscope at the near point (normal focusing D/f), and the astronomical telescope in normal adjustment, length fₒ + fₑ. D = 25 cm.']
    ],
    topics: [
      {
        id: 'huygens', icon: '🌊', name: 'Theories of light, wavefronts and Huygens’ principle', sec: '7.1 and 7.2 (7.1.1 to 7.1.4, 7.2.1 to 7.2.4)',
        idea: '<p>Four theories tried to explain light. <b>Newton’s corpuscular theory</b> (1672) pictured tiny, light, elastic particles: it explained reflection and refraction, but wrongly predicted that light goes faster in a denser medium, and could not explain interference, diffraction or polarisation. <b>Huygens’ wave theory</b> (1678) pictured a longitudinal wave in a medium called ether: it explained reflection, refraction, interference and diffraction, but ether was never found and a longitudinal wave cannot be polarised. <b>Maxwell’s electromagnetic theory</b> (1864) made light a transverse electromagnetic wave that needs no medium, but it could not explain the photoelectric and Compton effects. <b>Einstein’s quantum theory</b> (1905, after Planck) says light interacts with matter as photons of energy E = hν. So light has a <b>dual nature</b>: it travels as a wave and interacts as a particle.</p>' +
          '<p>A <b>wavefront</b> is the locus of all points that vibrate in the same phase. A ray is always <b>perpendicular</b> to the wavefront. A point source at a finite distance gives <b>spherical</b> wavefronts, a line source gives <b>cylindrical</b> wavefronts, and a source very far away (at infinity) gives <b>plane</b> wavefronts.</p>' +
          '<p><b>Huygens’ principle</b>: every point on a wavefront acts as a source of secondary wavelets that spread out with the speed of the wave; the forward envelope (common tangent) of these wavelets at a later time is the new wavefront. Its weakness: it does not say why there is no backward wave. With this one idea the book proves both the laws of reflection and Snell’s law of refraction.</p>' +
          '<p>When light goes from one medium into another, its <b>frequency does not change</b>. Its speed and wavelength change together, so λ₁/λ₂ = v₁/v₂ = n₂/n₁.</p>',
        fig: FIG.huygens,
        cap: 'Huygens construction for refraction. While B travels BB′ in medium 1, the wavelet from A grows to radius AA′ in medium 2. The tangent from B′ to that wavelet is the refracted wavefront A′B′.',
        f: [
          ['Photon energy', '$E = h\\nu$, with h = 6.625 × 10⁻³⁴ J s (the value this unit uses)'],
          ['Wavefront', 'locus of points in the same phase; the ray is normal to it'],
          ['Shapes', 'point source: spherical; line source: cylindrical; source at infinity: plane'],
          ['Refractive index', '$n = \\frac{c}{v}$'],
          ['Law of reflection', '$i = r$'],
          ['Snell’s law', '$\\frac{\\sin i}{\\sin r} = \\frac{n_2}{n_1}$, or $n_1\\sin i = n_2\\sin r$'],
          ['Wavelength in two media', '$\\frac{\\lambda_1}{\\lambda_2} = \\frac{v_1}{v_2} = \\frac{n_2}{n_1}$; frequency stays the same']
        ],
        der: [
          { h: 'Proof of the laws of reflection by Huygens’ principle',
            steps: ['A plane wavefront AB falls on a plane mirror XY. When the end A touches the mirror, the end B still has to travel the distance BB′ to reach the mirror at B′.',
              'While B travels to B′, the secondary wavelet from A spreads back into the same medium and reaches A′. The speed is the same before and after reflection, and the time is the same, so $AA′ = BB′$.',
              'The tangent from B′ to the wavelet centred at A touches it at A′, so A′B′ is the reflected wavefront.',
              'Angle of incidence: $i = \\angle BAB′$ (the angle between the wavefront and the mirror equals the angle between the ray and the normal). Angle of reflection: $r = \\angle A′B′A$.',
              'Triangles ABB′ and B′A′A are right angled (at B and at A′), have the common hypotenuse AB′, and have AA′ = BB′. So they are congruent.',
              'Hence ∠BAB′ = ∠A′B′A, that is $i = r$. Also the incident ray, the reflected ray and the normal lie in one plane, the plane of the figure.'],
            res: 'Angle of incidence = angle of reflection, i = r (the laws of reflection).' },
          { h: 'Proof of Snell’s law of refraction by Huygens’ principle', fig: FIG.huygens,
            steps: ['A plane wavefront AB in medium 1 (speed v₁) falls on the surface separating it from medium 2 (speed v₂). When A touches the surface, B still has to travel BB′ in medium 1.',
              'In the same time t, the wavelet from A travels AA′ in medium 2. So $t = \\frac{BB′}{v_1} = \\frac{AA′}{v_2}$, which gives $\\frac{BB′}{AA′} = \\frac{v_1}{v_2}$.',
              'The tangent from B′ to the wavelet of radius AA′ gives the refracted wavefront A′B′. As in reflection, $i = \\angle BAB′$ and $r = \\angle A′B′A$.',
              'Right triangles ABB′ and AA′B′ share the hypotenuse AB′: $\\sin i = \\frac{BB′}{AB′}$ and $\\sin r = \\frac{AA′}{AB′}$.',
              'Dividing: $\\frac{\\sin i}{\\sin r} = \\frac{BB′}{AA′} = \\frac{v_1}{v_2} = \\frac{c/n_1}{c/n_2} = \\frac{n_2}{n_1}$.',
              'So $n_1\\sin i = n_2\\sin r$. Since the frequency does not change, $v = \\nu\\lambda$ gives $\\frac{\\lambda_1}{\\lambda_2} = \\frac{v_1}{v_2} = \\frac{n_2}{n_1}$.'],
            res: '$\\frac{\\sin i}{\\sin r} = \\frac{n_2}{n_1}$, that is $n_1\\sin i = n_2\\sin r$ (Snell’s law), and $\\frac{\\lambda_1}{\\lambda_2} = \\frac{n_2}{n_1}$.' }
        ],
        ex: [
          ['Light of wavelength 600 nm in air enters glass of refractive index 1.5. Find its wavelength, speed and frequency in glass.', '<p>Speed: $v = \\frac{c}{n} = \\frac{3\\times10^{8}}{1.5} = 2\\times10^{8}\\,\\text{m s}^{-1}$.</p><p>Wavelength: $\\lambda_2 = \\frac{\\lambda_1 n_1}{n_2} = \\frac{600\\times 1}{1.5} = 400\\,\\text{nm}$.</p><p>Frequency (same in both): $\\nu = \\frac{c}{\\lambda_1} = \\frac{3\\times10^{8}}{600\\times10^{-9}} = 5\\times10^{14}\\,\\text{Hz}$.</p>'],
          ['A ray in air falls at 60° on a medium of refractive index √3. Find the angle of refraction.', '<p>$\\sin r = \\frac{n_1\\sin i}{n_2} = \\frac{1\\times\\sin 60^\\circ}{\\sqrt{3}} = \\frac{0.866}{1.732} = 0.5$.</p><p>So $r = 30^\\circ$.</p>'],
          ['Find the energy of a photon of frequency 5 × 10¹⁴ Hz in joule and in electronvolt.', '<p>$E = h\\nu = 6.625\\times10^{-34}\\times5\\times10^{14} = 3.31\\times10^{-19}\\,\\text{J}$.</p><p>In eV: $\\frac{3.31\\times10^{-19}}{1.6\\times10^{-19}} = 2.07\\,\\text{eV}$.</p>']
        ],
        rules: [['Frequency is fixed by the source.', 'At a boundary only speed and wavelength change. Colour goes with frequency, so light does not change colour on entering water.'], ['A ray is always at right angles to the wavefront.', 'So the angle between the wavefront and the surface equals the angle between the ray and the normal: this is how i and r appear in the Huygens triangles.']],
        hooks: [['C W E Q', 'Corpuscular (Newton), Wave (Huygens), Electromagnetic (Maxwell), Quantum (Einstein, Planck): in date order 1672, 1678, 1864, 1905.'], ['Same time, two paths', 'Huygens’ refraction proof is one line: BB′/v₁ = AA′/v₂. Everything else is two sine ratios.']],
        mist: ['Saying the frequency changes when light enters glass. Only the speed and wavelength change.', 'Drawing the refracted wavefront from A instead of as the tangent from B′ to the wavelet from A.', 'Writing sin i / sin r = n₁/n₂. It is n₂/n₁ (light going from medium 1 into medium 2).', 'Saying Huygens’ theory treated light as transverse. Huygens took it as longitudinal, which is why it could not explain polarisation.'],
        board: 'Part I asks the shape of a wavefront or which theory explained what. Part II asks you to define a wavefront or state Huygens’ principle. Part III and Part IV ask the proof of the laws of reflection or refraction with the Huygens diagram, often with a short numerical on λ, v or ν in a medium.',
        ask: ['1 mark: shape of the wavefront from a point source', '2 marks: state Huygens’ principle', '3 marks: prove the laws of reflection using Huygens’ principle', '5 marks: prove Snell’s law using Huygens’ principle'],
        lab: 'sorter'
      },
      {
        id: 'superpose', icon: '〰️', name: 'Interference, phase and path difference, coherent sources', sec: '7.3, 7.3.1 and 7.3.2',
        idea: '<p>When two light waves meet, the displacement at each point is the sum of the two displacements (<b>superposition</b>). The redistribution of light energy that results, bright where the waves reinforce and dark where they cancel, is <b>interference</b>. It is proof that light is a wave.</p>' +
          '<p>For two waves $y_1 = a_1\\sin\\omega t$ and $y_2 = a_2\\sin(\\omega t + \\varphi)$, the resultant amplitude is $A = \\sqrt{a_1^2 + a_2^2 + 2a_1a_2\\cos\\varphi}$. Intensity goes as amplitude squared, so $I = I_1 + I_2 + 2\\sqrt{I_1I_2}\\cos\\varphi$. <b>Constructive</b>: φ = 0, 2π, 4π…, $A = a_1 + a_2$. <b>Destructive</b>: φ = π, 3π…, $A = |a_1 - a_2|$. With equal amplitudes, the bright places get four times the intensity of one wave and the dark places get none: energy is only moved around, not created.</p>' +
          '<p>A path difference of one wavelength λ means a phase difference of 2π. So a path difference δ means a phase difference $\\varphi = \\frac{2\\pi}{\\lambda}\\delta$. Bright when δ = nλ; dark when δ = (2n − 1)λ/2.</p>' +
          '<p><b>Coherent sources</b> send out waves of the same frequency (and wavelength) with a <b>constant phase difference</b>, preferably with equal amplitudes. Two separate lamps are never coherent: each atom emits in random bursts, so their phase difference changes millions of times a second and the pattern washes out. Coherent sources are made from one source in three ways: (i) <b>division of wavefront</b> (Young’s double slit), (ii) <b>division of amplitude</b> (partly silvered mirror, as in the Michelson interferometer, thin films), (iii) <b>a source and its image</b> (Fresnel’s biprism, Lloyd’s mirror).</p>',
        fig: FIG.superpose,
        cap: 'Two waves in phase add to a big wave (constructive). Two waves half a cycle apart nearly cancel (destructive).',
        f: [
          ['Resultant amplitude', '$A = \\sqrt{a_1^2 + a_2^2 + 2a_1a_2\\cos\\varphi}$, phase $\\theta = \\tan^{-1}\\frac{a_2\\sin\\varphi}{a_1 + a_2\\cos\\varphi}$'],
          ['Resultant intensity', '$I = I_1 + I_2 + 2\\sqrt{I_1I_2}\\cos\\varphi$'],
          ['Maximum and minimum', '$I_{max} = (\\sqrt{I_1} + \\sqrt{I_2})^2$, $I_{min} = (\\sqrt{I_1} - \\sqrt{I_2})^2$; $\\frac{I_{max}}{I_{min}} = \\frac{(a_1 + a_2)^2}{(a_1 - a_2)^2}$'],
          ['Equal amplitudes', '$A = 2a\\cos\\frac{\\varphi}{2}$, $I = 4I_0\\cos^2\\frac{\\varphi}{2}$'],
          ['Phase and path', '$\\varphi = \\frac{2\\pi}{\\lambda}\\delta$'],
          ['Bright and dark', 'bright: δ = nλ (φ = 2nπ); dark: δ = (2n − 1)λ/2 (φ = (2n − 1)π)'],
          ['Coherent sources', 'same frequency, constant phase difference, same waveform, preferably same amplitude']
        ],
        der: [
          { h: 'Resultant amplitude and intensity of two coherent waves',
            steps: ['Let the waves from S₁ and S₂ at a point P be $y_1 = a_1\\sin\\omega t$ and $y_2 = a_2\\sin(\\omega t + \\varphi)$, where φ is the constant phase difference.',
              'By superposition, $y = y_1 + y_2 = a_1\\sin\\omega t + a_2\\sin\\omega t\\cos\\varphi + a_2\\cos\\omega t\\sin\\varphi$.',
              'Group the terms: $y = (a_1 + a_2\\cos\\varphi)\\sin\\omega t + (a_2\\sin\\varphi)\\cos\\omega t$.',
              'Put $a_1 + a_2\\cos\\varphi = A\\cos\\theta$ and $a_2\\sin\\varphi = A\\sin\\theta$. Then $y = A(\\sin\\omega t\\cos\\theta + \\cos\\omega t\\sin\\theta) = A\\sin(\\omega t + \\theta)$: the resultant is a wave of the same frequency.',
              'Squaring and adding: $A^2 = a_1^2 + a_2^2 + 2a_1a_2\\cos\\varphi$. Dividing: $\\tan\\theta = \\frac{a_2\\sin\\varphi}{a_1 + a_2\\cos\\varphi}$.',
              'Intensity is proportional to the square of amplitude ($I_1 \\propto a_1^2$, $I_2 \\propto a_2^2$), so $I = I_1 + I_2 + 2\\sqrt{I_1I_2}\\cos\\varphi$.',
              'Maximum when $\\cos\\varphi = 1$ (φ = 0, ±2π, ±4π…): $I_{max} = I_1 + I_2 + 2\\sqrt{I_1I_2}$. Minimum when $\\cos\\varphi = -1$ (φ = ±π, ±3π…): $I_{min} = I_1 + I_2 - 2\\sqrt{I_1I_2}$.',
              'For equal amplitudes a (each intensity $I_0$): $A^2 = 2a^2(1 + \\cos\\varphi) = 4a^2\\cos^2\\frac{\\varphi}{2}$, so $I = 4I_0\\cos^2\\frac{\\varphi}{2}$: $I_{max} = 4I_0$ and $I_{min} = 0$.'],
            res: '$A = \\sqrt{a_1^2 + a_2^2 + 2a_1a_2\\cos\\varphi}$ and $I = I_1 + I_2 + 2\\sqrt{I_1I_2}\\cos\\varphi$; for equal intensities $I = 4I_0\\cos^2(\\varphi/2)$.' },
          { h: 'Relation between phase difference and path difference',
            steps: ['A wave repeats itself after one wavelength. So a path difference of λ corresponds to a phase difference of 2π.',
              'A path difference of 1 then corresponds to a phase difference of $\\frac{2\\pi}{\\lambda}$.',
              'A path difference δ corresponds to $\\varphi = \\frac{2\\pi}{\\lambda}\\delta$, or $\\delta = \\frac{\\lambda}{2\\pi}\\varphi$.',
              'Constructive interference needs φ = 0, 2π, 4π… = 2nπ, so δ = nλ (n = 0, 1, 2…). Destructive needs φ = π, 3π… = (2n − 1)π, so δ = (2n − 1)λ/2 (n = 1, 2, 3…).'],
            res: '$\\varphi = \\frac{2\\pi}{\\lambda}\\delta$; bright for δ = nλ, dark for δ = (2n − 1)λ/2.' }
        ],
        ex: [
          ['Two coherent waves have amplitudes in the ratio 3 : 1. Find the ratio of maximum to minimum intensity.', '<p>$\\frac{I_{max}}{I_{min}} = \\frac{(a_1 + a_2)^2}{(a_1 - a_2)^2} = \\frac{(3 + 1)^2}{(3 - 1)^2} = \\frac{16}{4}$.</p><p>Ratio = <b>4 : 1</b>.</p>'],
          ['Two coherent sources of intensities I and 4I superpose. Find the maximum and minimum intensity.', '<p>$I_{max} = I + 4I + 2\\sqrt{I\\times4I} = 5I + 4I = 9I$.</p><p>$I_{min} = 5I - 4I = I$. So the ratio is <b>9 : 1</b>.</p>'],
          ['Light of wavelength 600 nm from two coherent sources reaches a point with a path difference of 1.5 μm. Find the phase difference. Is the point bright or dark?', '<p>$\\varphi = \\frac{2\\pi}{\\lambda}\\delta = \\frac{2\\pi\\times1.5\\times10^{-6}}{600\\times10^{-9}} = 2\\pi\\times2.5 = 5\\pi\\,\\text{rad}$.</p><p>5π is an odd multiple of π (δ = 2.5λ = (2n − 1)λ/2 with n = 3), so the point is <b>dark</b>.</p>'],
          ['Two waves, each of intensity I₀, meet with a phase difference of 2π/3. Find the resultant intensity.', '<p>$I = 4I_0\\cos^2\\frac{\\varphi}{2} = 4I_0\\cos^2 60^\\circ = 4I_0\\times\\frac{1}{4}$.</p><p>$I = I_0$.</p>']
        ],
        rules: [['Ratio questions: take square roots first.', 'Given intensities, √(I₁/I₂) is the amplitude ratio; then Imax/Imin = (a₁ + a₂)²/(a₁ − a₂)². Do not put intensities straight into (I₁ + I₂)².'], ['Bright means whole λ, dark means odd half λ.', 'For reflected light from a thin film this flips, because of an extra λ/2 at reflection.']],
        hooks: [['One λ = one 2π', 'Every phase question is the same proportion: δ is to λ as φ is to 2π.'], ['Same note, same beat', 'Coherent sources are like two singers holding the same note in step. Two separate lamps are two crowds talking: no fixed phase.']],
        mist: ['Adding intensities instead of amplitudes when waves interfere. Add amplitudes (as phasors), then square.', 'Writing Imax = 2I₀ for two equal waves. It is 4I₀; the average stays 2I₀.', 'Saying two bulbs of the same colour are coherent. Same frequency is not enough: the phase difference must stay constant.'],
        board: 'Part I asks Imax/Imin from amplitudes or intensities, or the phase difference for a given path difference. Part II asks what coherent sources are, or the methods of getting them. Part III and Part IV ask you to obtain the resultant intensity and the conditions for maximum and minimum.',
        ask: ['1 mark: ratio of Imax to Imin for amplitudes 3 : 1', '2 marks: what are coherent sources?', '3 marks: relation between phase difference and path difference', '5 marks: obtain the resultant intensity of two coherent waves'],
        lab: 'icalc'
      },
      {
        id: 'ydse', icon: '🎚️', name: 'Young’s double slit experiment and white light fringes', sec: '7.3.3, 7.3.4 and 7.3.5',
        idea: '<p>In <b>Young’s double slit experiment</b> (1801), light from a single slit S falls on two narrow slits S₁ and S₂ a small distance d apart (about 0.3 mm). This divides one wavefront into two coherent parts. On a screen a distance D away (about 1 m), the two sets of waves overlap and give equally spaced bright and dark bands called <b>fringes</b>. The centre O is equidistant from both slits, so it is always bright: the <b>central bright fringe</b>.</p>' +
          '<p>At a point P a distance y from O, the path difference is $\\delta = S_2P - S_1P = d\\sin\\theta \\approx \\frac{dy}{D}$. Bright fringes are at $y_n = \\frac{n\\lambda D}{d}$, dark fringes at $y_n = \\frac{(2n - 1)\\lambda D}{2d}$. The distance between two neighbouring bright (or dark) fringes is the <b>fringe width</b> $\\beta = \\frac{\\lambda D}{d}$.</p>' +
          '<ul><li>Wider fringes need a <b>larger D</b>, a <b>longer λ</b> and a <b>smaller d</b>.</li><li>If the whole set-up is put in a liquid of refractive index n, λ becomes λ/n, so β becomes <b>β/n</b>.</li><li>With <b>white light</b>, the central fringe is <b>white</b> (every colour has zero path difference there), and the fringes on either side are coloured, violet nearest the centre and red farthest out, because β is proportional to λ. Only a few coloured fringes are seen.</li></ul>',
        fig: FIG.ydse,
        cap: 'Geometry of Young’s experiment. The perpendicular S₁M cuts off equal paths S₁P and MP, so the path difference is S₂M = d sin θ.',
        f: [
          ['Path difference', '$\\delta = d\\sin\\theta \\approx \\frac{dy}{D}$ (θ small)'],
          ['nth bright fringe', '$y_n = \\frac{n\\lambda D}{d}$, n = 0, 1, 2…'],
          ['nth dark fringe', '$y_n = \\frac{(2n - 1)\\lambda D}{2d}$, n = 1, 2, 3…'],
          ['Fringe width', '$\\beta = \\frac{\\lambda D}{d}$, the same for bright and dark fringes'],
          ['In a medium of index n', '$\\beta\\prime = \\frac{\\beta}{n}$'],
          ['Two wavelengths coincide', '$n_1\\lambda_1 = n_2\\lambda_2$ at the same y'],
          ['White light', 'central fringe white; coloured fringes, violet inside, red outside']
        ],
        der: [
          { h: 'Fringe width in Young’s double slit experiment', fig: FIG.ydse,
            steps: ['S₁ and S₂ are two coherent sources a distance d apart; the screen is at a distance D; C is the midpoint of S₁S₂ and O is the point on the screen opposite C. P is a point on the screen at a distance y from O.',
              'Path difference at P: $\\delta = S_2P - S_1P$. Draw S₁M perpendicular to S₂P. Then $S_1P = MP$, so $\\delta = S_2P - MP = S_2M$.',
              'Let ∠OCP = θ. Then ∠S₂S₁M = θ (their arms are mutually perpendicular). In the right triangle S₁S₂M, $S_2M = d\\sin\\theta$, so $\\delta = d\\sin\\theta$.',
              'θ is very small, so $\\sin\\theta \\approx \\tan\\theta \\approx \\theta$. From triangle OCP, $\\tan\\theta = \\frac{y}{D}$. So $\\delta = \\frac{dy}{D}$.',
              'Bright fringe: $\\delta = n\\lambda$, so $\\frac{dy}{D} = n\\lambda$, giving $y_n = \\frac{n\\lambda D}{d}$ (n = 0, 1, 2…). n = 0 is the central bright fringe at O.',
              'Dark fringe: $\\delta = \\frac{(2n - 1)\\lambda}{2}$, giving $y_n = \\frac{(2n - 1)\\lambda D}{2d}$ (n = 1, 2, 3…).',
              'Fringe width (bright): $\\beta = y_{n+1} - y_n = \\frac{(n + 1)\\lambda D}{d} - \\frac{n\\lambda D}{d} = \\frac{\\lambda D}{d}$.',
              'Fringe width (dark): $\\beta = \\frac{(2n + 1)\\lambda D}{2d} - \\frac{(2n - 1)\\lambda D}{2d} = \\frac{\\lambda D}{d}$. Bright and dark fringes are equally wide.'],
            res: '$\\beta = \\frac{\\lambda D}{d}$; bright fringes at $y = \\frac{n\\lambda D}{d}$, dark at $y = \\frac{(2n - 1)\\lambda D}{2d}$.' }
        ],
        ex: [
          ['In a double slit experiment d = 0.2 mm, D = 1.2 m and λ = 500 nm. Find (a) the fringe width, (b) the distance of the 4th bright fringe and (c) the 2nd dark fringe from the centre.', '<p>(a) $\\beta = \\frac{\\lambda D}{d} = \\frac{500\\times10^{-9}\\times1.2}{0.2\\times10^{-3}} = 3\\times10^{-3}\\,\\text{m} = 3\\,\\text{mm}$.</p><p>(b) $y_4 = 4\\beta = 12\\,\\text{mm}$.</p><p>(c) $y = \\frac{(2\\times2 - 1)\\lambda D}{2d} = 1.5\\beta = 4.5\\,\\text{mm}$.</p>'],
          ['The same apparatus is now immersed in water (n = 4/3). Find the new fringe width.', '<p>$\\beta\\prime = \\frac{\\beta}{n} = \\frac{3}{4/3} = 2.25\\,\\text{mm}$. The fringes come closer together.</p>'],
          ['Light of 600 nm and 400 nm is used together with d = 1 mm and D = 1 m. Where does a bright fringe of one first fall on a bright fringe of the other (apart from the centre)?', '<p>Coincidence: $n_1\\lambda_1 = n_2\\lambda_2$, so $n_1\\times600 = n_2\\times400$, smallest whole numbers $n_1 = 2$, $n_2 = 3$.</p><p>$y = \\frac{2\\times600\\times10^{-9}\\times1}{1\\times10^{-3}} = 1.2\\times10^{-3}\\,\\text{m} = 1.2\\,\\text{mm}$.</p>'],
          ['A fringe width of 2.4 mm is measured with d = 0.35 mm and D = 1.5 m. Find the wavelength.', '<p>$\\lambda = \\frac{\\beta d}{D} = \\frac{2.4\\times10^{-3}\\times0.35\\times10^{-3}}{1.5} = 5.6\\times10^{-7}\\,\\text{m} = 560\\,\\text{nm}$.</p>']
        ],
        rules: [['β grows with λ and D, shrinks with d.', 'In a liquid, λ shrinks by n, so β shrinks by n; D and d do not change.'], ['Count fringes from the central bright fringe, which is the zeroth.', 'The first dark fringe is only half a fringe width from the centre: y = λD/2d.']],
        hooks: [['β = λD/d: “Light Distance over distance”', 'The two lengths on top (λ and D) make fringes wide; the slit gap below makes them narrow.'], ['White in the middle', 'At O every colour has zero path difference, so all colours are bright together: white.']],
        mist: ['Using the slit width instead of the slit separation for d.', 'Forgetting to convert mm and nm to metres before substituting.', 'Writing the nth dark fringe at nλD/2d. It is (2n − 1)λD/2d.', 'Thinking the fringe width increases in water. It decreases to β/n.'],
        board: 'Very frequent. Part I asks how β changes when d, D or the medium changes. Part III gives a fringe width or fringe position numerical. Part IV asks the full derivation of the fringe width with the diagram, sometimes with the white light pattern.',
        ask: ['1 mark: effect of doubling d on fringe width', '2 marks: fringe width numerical', '3 marks: distance between two fringes on opposite sides', '5 marks: derive the expression for fringe width in Young’s experiment'],
        lab: 'fringes'
      },
      {
        id: 'thinfilm', icon: '🫧', name: 'Interference in thin films', sec: '7.3.6',
        idea: '<p>The colours of a soap bubble or of an oil film on a wet road are interference colours. Light reflected from the <b>top</b> surface of a thin film interferes with light reflected from the <b>bottom</b> surface. The two parts come from one wave by <b>division of amplitude</b>, so they are coherent.</p>' +
          '<p>For near normal incidence on a film of thickness d and refractive index μ, the extra path inside the film is about 2d, so the <b>optical</b> path difference is <b>2μd</b>.</p>' +
          '<ul><li><b>Transmitted light</b>: bright when 2μd = nλ, dark when 2μd = (2n − 1)λ/2.</li><li><b>Reflected light</b>: reflection at a rarer to denser boundary (air to film, at the top) adds a phase change of π, that is an extra path of λ/2. So the conditions swap: bright when 2μd = (2n − 1)λ/2, dark when 2μd = nλ.</li><li>For oblique incidence, 2μd is replaced by 2μd cos r.</li></ul>' +
          '<p>So the reflected and transmitted patterns are <b>complementary</b>: a thickness that looks bright in reflection looks dark in transmission. In white light, each thickness reflects strongly a different colour, which is why the film looks coloured. A very thin film (d much less than λ) looks dark in reflection.</p>',
        fig: FIG.thinfilm,
        cap: 'Rays AE and CF are reflected from the top and bottom of the film; the rays below the film are transmitted. The path difference is 2μd, plus λ/2 for reflection at A.',
        f: [
          ['Optical path difference', '$\\delta = 2\\mu d$ (normal incidence); $2\\mu d\\cos r$ in general'],
          ['Transmitted: bright', '$2\\mu d = n\\lambda$'],
          ['Transmitted: dark', '$2\\mu d = \\frac{(2n - 1)\\lambda}{2}$'],
          ['Reflected: bright', '$2\\mu d = \\frac{(2n - 1)\\lambda}{2}$; thinnest film $d = \\frac{\\lambda}{4\\mu}$'],
          ['Reflected: dark', '$2\\mu d = n\\lambda$; thinnest non-zero film $d = \\frac{\\lambda}{2\\mu}$'],
          ['Phase change on reflection', 'π (extra λ/2) when light reflects off a denser medium']
        ],
        der: [
          { h: 'Conditions for bright and dark films in transmitted and reflected light', fig: FIG.thinfilm,
            steps: ['A film of thickness d and refractive index μ is in air. A ray falls on it nearly normally at A, is partly reflected (AE) and partly refracted to B on the lower surface.',
              '<b>Transmitted light.</b> The ray refracted out at B and the ray that reflects at B and at C before leaving at D differ by the path BC + CD inside the film. For near normal incidence and a thin film, BC + CD ≈ 2d.',
              'This path is inside the film, so the optical path difference is $\\delta = 2\\mu d$. Both internal reflections happen at a denser to rarer boundary, so there is no phase change. Bright: $2\\mu d = n\\lambda$. Dark: $2\\mu d = \\frac{(2n - 1)\\lambda}{2}$.',
              '<b>Reflected light.</b> Ray AE reflects at the top surface; ray CF travels AB + BC ≈ 2d inside the film. The optical path difference due to the film is 2μd.',
              'Reflection at A is from a rarer to a denser medium, which introduces a phase change of π, that is an extra path of λ/2. So the total path difference is $2\\mu d + \\frac{\\lambda}{2}$.',
              'Bright: $2\\mu d + \\frac{\\lambda}{2} = n\\lambda$, so $2\\mu d = \\frac{(2n - 1)\\lambda}{2}$. Dark: $2\\mu d + \\frac{\\lambda}{2} = \\frac{(2n + 1)\\lambda}{2}$, so $2\\mu d = n\\lambda$.'],
            res: 'Transmitted: bright 2μd = nλ, dark 2μd = (2n − 1)λ/2. Reflected: bright 2μd = (2n − 1)λ/2, dark 2μd = nλ.' }
        ],
        ex: [
          ['A soap film (μ = 1.33) is lit normally by light of wavelength 532 nm. Find the least thickness for which it looks bright in reflected light.', '<p>Reflected bright: $2\\mu d = \\frac{(2n - 1)\\lambda}{2}$; least thickness with n = 1: $d = \\frac{\\lambda}{4\\mu}$.</p><p>$d = \\frac{532}{4\\times1.33} = \\frac{532}{5.32} = 100\\,\\text{nm}$.</p>'],
          ['For the same film and light, find the least non-zero thickness that looks dark in reflected light.', '<p>Reflected dark: $2\\mu d = n\\lambda$, with n = 1: $d = \\frac{\\lambda}{2\\mu} = \\frac{532}{2.66} = 200\\,\\text{nm}$.</p>'],
          ['An oil film (μ = 1.4), 450 nm thick, floats on water and is seen in reflected white light at normal incidence. Which visible wavelength is reflected strongly?', '<p>Reflected bright: $2\\mu d = \\frac{(2n - 1)\\lambda}{2}$, so $\\lambda = \\frac{4\\mu d}{2n - 1} = \\frac{4\\times1.4\\times450}{2n - 1} = \\frac{2520}{2n - 1}\\,\\text{nm}$.</p><p>n = 1: 2520 nm, n = 2: 840 nm, n = 3: <b>504 nm</b>, n = 4: 360 nm. Only <b>504 nm (green)</b> lies in the visible range (400 to 700 nm), so the film looks green.</p><p>(Oil is denser than air and water is less dense than oil, so only the top reflection gives the extra λ/2, as in the book’s conditions.)</p>']
        ],
        rules: [['Reflected light: the conditions are the reverse of the transmitted ones.', 'The swap comes from the extra λ/2 at the top surface. It applies when only one of the two reflections is off a denser medium.'], ['Use the optical path 2μd, not 2d.', 'Inside the film the wavelength is λ/μ, so the same thickness holds more waves.']],
        hooks: [['Quarter wave for bright', 'Thinnest bright film in reflection: d = λ/4μ. Thinnest dark one (not zero): d = λ/2μ.'], ['Bubble just before bursting', 'A film much thinner than λ looks black in reflection: the λ/2 shift alone makes the two reflected waves cancel.']],
        mist: ['Forgetting the extra λ/2 in reflected light, which swaps the conditions.', 'Using 2d instead of 2μd.', 'Saying the colours of thin films are due to dispersion. They are due to interference.'],
        board: 'Part I asks why thin films look coloured or the least thickness for a bright film. Part II and Part III ask the conditions for bright and dark films in reflected and transmitted light, sometimes with a numerical on λ/4μ.',
        ask: ['1 mark: cause of colours in soap bubbles', '2 marks: least thickness of a film that looks bright', '3 marks: conditions for constructive and destructive interference in reflected light'],
        lab: 'icalc'
      },
      {
        id: 'slit', icon: '🔦', name: 'Diffraction at a single slit and Fresnel’s distance', sec: '7.4, 7.4.1 to 7.4.5',
        idea: '<p><b>Diffraction</b> is the bending of waves round the edges of an obstacle or an opening into the region of geometrical shadow. It is noticeable only when the size of the opening is comparable to the wavelength. Sound (wavelength about a metre) bends round doors easily; light (about 500 nm) needs a very fine slit.</p>' +
          '<p><b>Fresnel diffraction</b>: the source or the screen (or both) is at a finite distance from the slit, so the wavefronts are spherical or cylindrical and no lenses are used. <b>Fraunhofer diffraction</b>: the source and screen are effectively at infinity, the wavefront is plane, and lenses are used to make the light parallel and to focus it. Fraunhofer diffraction is simpler to analyse, so the book treats it.</p>' +
          '<p>For a single slit of width a, every point of the plane wavefront in the slit sends out wavelets. At an angle θ, divide the slit into an <b>even</b> number of equal parts: each wavelet in one part is cancelled by its partner in the next, giving a <b>minimum</b> when $a\\sin\\theta = n\\lambda$. Dividing it into an <b>odd</b> number of parts leaves one part uncancelled: a weaker <b>secondary maximum</b> near $a\\sin\\theta = \\frac{(2n + 1)\\lambda}{2}$ (n = 1, 2, 3…, so the first is at 3λ/2). The <b>central maximum</b> (θ = 0) is the brightest and twice as wide as the others; its edges are the first minima, $\\sin\\theta = \\frac{\\lambda}{a}$.</p>' +
          '<ul><li>a smaller than λ: no minimum at all, light spreads everywhere.</li><li>a = λ: first minimum at 90°, the central maximum fills the whole region.</li><li>a = 2λ: first minimum at 30°.</li><li>a much larger than λ: θ is tiny, no visible diffraction; light goes straight (ray optics).</li></ul>' +
          '<p><b>Fresnel’s distance</b> $z = \\frac{a^2}{2\\lambda}$ is the distance up to which ray optics is good enough; beyond it the spreading by diffraction is larger than the slit and wave optics is needed. <b>Interference</b> is the superposition of waves from two separate coherent sources: fringes of equal width and nearly equal brightness. <b>Diffraction</b> is the superposition of wavelets from different parts of one wavefront: a broad bright central band with fainter, narrower bands on each side.</p>',
        fig: FIG.slit,
        cap: 'Fraunhofer diffraction at a single slit AB. The first minimum is where a sin θ = λ; the central maximum is the bright band between the first minima on either side.',
        f: [
          ['Single slit minima', '$a\\sin\\theta = n\\lambda$, n = 1, 2, 3…'],
          ['Secondary maxima', '$a\\sin\\theta = \\frac{(2n + 1)\\lambda}{2}$, n = 1, 2, 3… (first secondary maximum at 3λ/2; the central maximum at θ = 0 is the zeroth order)'],
          ['Small angles', '$\\sin\\theta \\approx \\tan\\theta \\approx \\theta = \\frac{y}{D}$, so the first minimum is at $y_1 = \\frac{\\lambda D}{a}$'],
          ['Width of central maximum', '$2y_1 = \\frac{2\\lambda D}{a}$ (angular width $\\frac{2\\lambda}{a}$)'],
          ['Fresnel’s distance', '$z = \\frac{a^2}{2\\lambda}$'],
          ['Fresnel vs Fraunhofer', 'Fresnel: finite distances, spherical or cylindrical wavefronts, no lens. Fraunhofer: infinite distances, plane wavefront, lenses used']
        ],
        der: [
          { h: 'Condition for minima and maxima in single slit diffraction', fig: FIG.slit,
            steps: ['A plane wavefront falls normally on a slit AB of width a. C is its centre. Light diffracted at an angle θ is focused at P on the screen; O is the centre of the screen. At O all wavelets arrive in phase: central maximum.',
              '<b>First minimum.</b> Divide the slit into two equal halves AC and CB, each of width a/2. For every point in AC there is a corresponding point in CB a distance a/2 away. Their path difference at P is $\\frac{a}{2}\\sin\\theta$.',
              'If $\\frac{a}{2}\\sin\\theta = \\frac{\\lambda}{2}$, every pair cancels, so P is dark: $a\\sin\\theta = \\lambda$.',
              '<b>Second minimum.</b> Divide the slit into four equal parts of width a/4. Neighbouring parts cancel in pairs when $\\frac{a}{4}\\sin\\theta = \\frac{\\lambda}{2}$, that is $a\\sin\\theta = 2\\lambda$. With six parts, $a\\sin\\theta = 3\\lambda$.',
              'In general, dividing into 2n parts gives $\\frac{a}{2n}\\sin\\theta = \\frac{\\lambda}{2}$: minima at $a\\sin\\theta = n\\lambda$, n = 1, 2, 3…',
              '<b>Maxima.</b> Divide the slit into an odd number of parts. With three parts, two cancel and one is left, giving a bright point at $a\\sin\\theta = \\frac{3\\lambda}{2}$; with five parts, $\\frac{5\\lambda}{2}$; with seven, $\\frac{7\\lambda}{2}$.',
              'In general, secondary maxima are at $a\\sin\\theta = \\frac{(2n + 1)\\lambda}{2}$ with n = 1, 2, 3… (n = 1 gives 3λ/2). Each is weaker than the last, because a smaller fraction of the slit is left uncancelled.'],
            res: 'Minima: $a\\sin\\theta = n\\lambda$ (n = 1, 2, 3…). Secondary maxima: $a\\sin\\theta = \\frac{(2n + 1)\\lambda}{2}$ (n = 1, 2, 3…).' },
          { h: 'Fresnel’s distance',
            steps: ['The first minimum of a slit of width a is at $\\sin\\theta = \\frac{\\lambda}{a}$. For small θ, $\\theta = \\frac{\\lambda}{a}$.',
              'Fresnel’s distance z is the distance from the slit at which the spreading of the beam by diffraction becomes equal to the size of the slit: the central maximum, of angular width 2θ, is then as wide as the slit, so $2\\theta z = a$, that is $2\\theta = \\frac{a}{z}$.',
              'Equating the two expressions for θ: $\\frac{\\lambda}{a} = \\frac{a}{2z}$.',
              'So $z = \\frac{a^2}{2\\lambda}$. For distances less than z, ray optics is valid; beyond z, diffraction spreading dominates and wave optics must be used.'],
            res: '$z = \\frac{a^2}{2\\lambda}$' }
        ],
        ex: [
          ['Light of wavelength 600 nm falls on a slit 0.3 mm wide. The screen is 1.5 m away. Find the angle of the first minimum, its distance from the centre and the width of the central maximum.', '<p>$\\theta = \\frac{\\lambda}{a} = \\frac{600\\times10^{-9}}{0.3\\times10^{-3}} = 2\\times10^{-3}\\,\\text{rad}$.</p><p>$y_1 = D\\theta = 1.5\\times2\\times10^{-3} = 3\\times10^{-3}\\,\\text{m} = 3\\,\\text{mm}$.</p><p>Width of central maximum = $2y_1 = 6\\,\\text{mm}$.</p>'],
          ['Find the slit width for which the first minimum of red light (650 nm) falls at 30°.', '<p>$a\\sin\\theta = \\lambda$, so $a = \\frac{\\lambda}{\\sin 30^\\circ} = \\frac{650\\times10^{-9}}{0.5} = 1.3\\times10^{-6}\\,\\text{m} = 1.3\\,\\mu\\text{m}$ (that is, a = 2λ).</p>'],
          ['Find Fresnel’s distance for an aperture of 2 mm and light of wavelength 500 nm.', '<p>$z = \\frac{a^2}{2\\lambda} = \\frac{(2\\times10^{-3})^2}{2\\times500\\times10^{-9}} = \\frac{4\\times10^{-6}}{10^{-6}} = 4\\,\\text{m}$.</p>']
        ],
        rules: [['Single slit: a sin θ = nλ gives DARK places.', 'In Young’s experiment d sin θ = nλ gives bright places, and for a grating (a + b) sin θ = mλ gives bright places. Do not mix them up.'], ['Narrower slit, wider pattern.', 'The width of the central maximum, 2λD/a, goes up as a goes down; but if a is less than λ there is no minimum at all.']],
        hooks: [['Even parts, dark; odd parts, bright', 'Pair the parts off. If none is left over, everything cancels.'], ['z = a²/2λ', 'The Fresnel distance is the dividing line: closer in, rays; farther out, waves.']],
        mist: ['Writing the minima condition as a sin θ = (2n − 1)λ/2 (that is the dark condition of interference, not of a slit).', 'Saying the central maximum has the same width as the others. It is twice as wide.', 'Using the slit width in mm with λ in nm without converting.', 'Putting n = 0 in the maxima condition. The book prints a sin θ = (2n + 1)λ/2 with n = 0, 1, 2…, but n = 0 would give λ/2, which is not a maximum: the central maximum is at θ = 0 (the zeroth order) and the first secondary maximum is at 3λ/2 (n = 1). Write the equation as the book does and show that n = 1 gives 3λ/2.'],
        board: 'Part I asks the first-minimum special cases (a = λ, a = 2λ) or Fresnel’s distance. Part II and Part III ask Fresnel vs Fraunhofer, interference vs diffraction, or a first-minimum numerical. Part IV asks the minima and maxima conditions of a single slit with the diagram.',
        ask: ['1 mark: angle of first minimum when a = λ', '2 marks: distinguish Fresnel and Fraunhofer diffraction', '3 marks: derive Fresnel’s distance', '5 marks: obtain the conditions for minima and maxima in single slit diffraction'],
        lab: 'dcalc'
      },
      {
        id: 'grating', icon: '🌈', name: 'Diffraction grating, wavelength by spectrometer and resolution', sec: '7.4.6 to 7.4.9',
        idea: '<p>A <b>plane transmission grating</b> is a glass plate with a very large number of fine, equally spaced, parallel lines ruled on it. The ruled lines are opaque (width b) and the gaps between them act as slits (width a). The distance <b>a + b</b> is the <b>grating element</b>; if there are N lines per metre, $a + b = \\frac{1}{N}$.</p>' +
          '<p>When a plane wavefront falls normally on the grating, light from corresponding points of neighbouring slits reaches a point at angle θ with a path difference (a + b) sin θ. All the slits reinforce, giving a sharp bright line, when $(a + b)\\sin\\theta = m\\lambda$, that is $\\sin\\theta = Nm\\lambda$ (m = 0, 1, 2… is the order). Because sin θ cannot exceed 1, the highest order is the whole number below 1/(Nλ).</p>' +
          '<p><b>Wavelength by spectrometer</b>: after the preliminary adjustments of the spectrometer, the grating is set on the prism table normal to the parallel beam from the collimator. The telescope is turned to the first-order image on the left and then on the right, and the readings are noted. The angle between them is 2θ, so θ is half of it, and $\\lambda = \\frac{\\sin\\theta}{Nm}$ with m = 1. With <b>white light</b>, the central (zero order) image is white, and each order on either side is a spectrum with violet nearest the centre and red farthest (red has the longest λ, so the largest θ).</p>' +
          '<p><b>Resolution.</b> A circular aperture of diameter a turns a point source into a bright disc with rings, the <b>Airy disc</b>, whose first dark ring is at $\\sin\\theta = \\frac{1.22\\lambda}{a}$. By <b>Rayleigh’s criterion</b>, two points are just resolved when the central maximum of one falls on the first minimum of the other. The angular resolution is $\\theta = \\frac{1.22\\lambda}{a}$ and the spatial resolution in the focal plane is $r_0 = \\frac{1.22\\lambda f}{a}$. Smaller θ means better resolution, so use a <b>large aperture</b> and <b>short wavelength</b>. <b>Resolving power</b> is the reciprocal of resolution.</p>',
        fig: FIG.grating,
        cap: 'Light from corresponding points of neighbouring slits, a grating element (a + b) apart, has a path difference (a + b) sin θ. Bright lines appear where this is a whole number of wavelengths.',
        f: [
          ['Grating element', '$a + b = \\frac{1}{N}$, N = number of lines per metre'],
          ['Grating maxima', '$(a + b)\\sin\\theta = m\\lambda$, or $\\sin\\theta = Nm\\lambda$'],
          ['Highest order', '$m_{max}$ = the whole number less than $\\frac{1}{N\\lambda}$'],
          ['Wavelength by spectrometer', '$\\lambda = \\frac{\\sin\\theta}{Nm}$, θ = half the angle between the two first-order images'],
          ['Circular aperture', '$a\\sin\\theta = 1.22\\lambda$ (first dark ring of the Airy disc)'],
          ['Angular resolution', '$\\theta = \\frac{1.22\\lambda}{a}$'],
          ['Spatial resolution', '$r_0 = \\frac{1.22\\lambda f}{a}$; resolving power = 1/resolution']
        ],
        der: [
          { h: 'Grating equation for the mth order maximum', fig: FIG.grating,
            steps: ['A plane wavefront of monochromatic light falls normally on a plane transmission grating AB. Each slit has width a and each ruling width b, so the grating element is a + b.',
              'Consider light diffracted at an angle θ from corresponding points of two neighbouring slits. Drop a perpendicular from one onto the ray from the other; the path difference is $\\delta = (a + b)\\sin\\theta$.',
              'The waves reinforce (a bright line) when this is a whole number of wavelengths: $\\delta = m\\lambda$, m = 0, 1, 2…',
              'So $(a + b)\\sin\\theta = m\\lambda$. Since the same holds for every pair of neighbouring slits, all N slits add up to a sharp, bright maximum.',
              'With N lines per metre, $a + b = \\frac{1}{N}$, so $\\frac{1}{N}\\sin\\theta = m\\lambda$, that is $\\sin\\theta = Nm\\lambda$.'],
            res: '$(a + b)\\sin\\theta = m\\lambda$, or $\\sin\\theta = Nm\\lambda$.' },
          { h: 'Angular and spatial resolution of a lens (Rayleigh’s criterion)',
            steps: ['A lens of aperture a focuses the light of a point source into an Airy disc. Its first minimum is at $a\\sin\\theta = 1.22\\lambda$.',
              'θ is small, so $\\sin\\theta \\approx \\theta$, and $\\theta = \\frac{1.22\\lambda}{a}$. By Rayleigh’s criterion, two point objects are just resolved when their angular separation equals this θ: the angular resolution.',
              'In the focal plane of the lens (focal length f), the radius of the central disc is $r_0 = f\\theta$, so $r_0 = \\frac{1.22\\lambda f}{a}$, the spatial resolution.',
              'Resolution is better (smaller θ and r₀) for a larger aperture a and a shorter wavelength λ. Resolving power is the reciprocal, 1/θ or 1/r₀.'],
            res: '$\\theta = \\frac{1.22\\lambda}{a}$ and $r_0 = \\frac{1.22\\lambda f}{a}$.' }
        ],
        ex: [
          ['A grating has 5000 lines per cm. Light of wavelength 500 nm falls normally on it. Find the angle of the first-order maximum and the highest order seen.', '<p>N = 5000 per cm = 5 × 10⁵ per m.</p><p>$\\sin\\theta = Nm\\lambda = 5\\times10^{5}\\times1\\times500\\times10^{-9} = 0.25$, so $\\theta = 14.5^\\circ$.</p><p>Highest order: $m \\lt \\frac{1}{N\\lambda} = \\frac{1}{0.25} = 4$. m = 4 would need sin θ = 1 (θ = 90°), which cannot be seen, so the highest order seen is <b>3</b>.</p>'],
          ['With a grating of 6000 lines per cm on a spectrometer, the two first-order images of a line are 36.8° apart. Find the wavelength.', '<p>θ = 36.8°/2 = 18.4°. N = 6 × 10⁵ per m, m = 1.</p><p>$\\lambda = \\frac{\\sin\\theta}{Nm} = \\frac{\\sin 18.4^\\circ}{6\\times10^{5}} = \\frac{0.3156}{6\\times10^{5}} = 5.26\\times10^{-7}\\,\\text{m} = 526\\,\\text{nm}$.</p>'],
          ['A telescope has an objective of diameter 1 m. Find the smallest angle it can resolve with light of wavelength 550 nm.', '<p>$\\theta = \\frac{1.22\\lambda}{a} = \\frac{1.22\\times550\\times10^{-9}}{1} = 6.71\\times10^{-7}\\,\\text{rad}$.</p>']
        ],
        rules: [['Lines per cm: convert to lines per metre before using sin θ = Nmλ.', '5000 lines per cm is 5 × 10⁵ per m. Forgetting this makes sin θ 100 times too small.'], ['Bigger aperture, finer detail.', 'That is why the Kavalur telescope (2.3 m) can resolve about 3 × 10⁻⁷ rad while the eye manages only about 3 × 10⁻⁴ rad.']],
        hooks: [['Grating: maxima; slit: minima', 'Grating (a + b) sin θ = mλ, bright. Single slit a sin θ = nλ, dark.'], ['1.22, the circle tax', 'A circular hole spreads light a little more than a slit, so its first minimum has 1.22λ instead of λ.']],
        mist: ['Taking the full angle between the left and right first-order images as θ. θ is half of it.', 'Saying the highest order equals 1/(Nλ) even when it is a whole number; that order would be at 90° and is not seen.', 'Thinking resolution gets better with longer wavelength. It gets better with shorter wavelength.'],
        board: 'Part I asks the highest order or a resolution comparison. Part III gives a grating numerical (λ, θ or lines per cm). Part IV asks the experiment to find the wavelength of light with a spectrometer and grating, or the grating equation.',
        ask: ['1 mark: what is the grating element?', '2 marks: state Rayleigh’s criterion', '3 marks: grating numerical for λ', '5 marks: describe how to find the wavelength of light using a grating and spectrometer'],
        lab: 'steps'
      },
      {
        id: 'polar', icon: '🕶️', name: 'Polarisation, polaroids and Malus’ law', sec: '7.5, 7.5.1 to 7.5.3',
        idea: '<p>Interference and diffraction show that light is a wave; <b>polarisation</b> shows that it is a <b>transverse</b> wave. In ordinary (<b>unpolarised</b>) light the electric field vibrates in every direction perpendicular to the direction of travel. Restricting these vibrations to <b>one direction</b> is polarisation, and the result is <b>plane polarised light</b>. The plane containing the vibrations is the <b>plane of vibration</b>; the plane perpendicular to it is the <b>plane of polarisation</b>.</p>' +
          '<p>Light can be polarised by (i) <b>selective absorption</b>, (ii) <b>reflection</b>, (iii) <b>double refraction</b> and (iv) <b>scattering</b>. Selective absorption (dichroism) is the basis of <b>polaroids</b>, first made by Edwin Land in 1932: crystals such as tourmaline or quinine iodosulphate, or stretched polyvinyl alcohol films, let through only the vibrations along one direction, the transmission axis. Unpolarised light through one polaroid comes out plane polarised with <b>half</b> its intensity.</p>' +
          '<p>A polaroid that produces polarised light is a <b>polariser</b>; one used to test light is an <b>analyser</b>. Rotate the analyser in the beam: for <b>plane polarised</b> light the intensity goes from maximum to zero every 90°; for <b>partially polarised</b> light it varies between a maximum and a non-zero minimum; for unpolarised light it does not change.</p>' +
          '<p><b>Malus’ law</b>: the intensity of plane polarised light that passes through an analyser is proportional to the square of the cosine of the angle θ between the transmission axes of the polariser and the analyser, $I = I_0\\cos^2\\theta$. <b>Uses of polaroids</b>: goggles and camera filters that cut glare, taking 3D pictures, improving the contrast of old oil paintings, optical stress analysis, window glass that controls the light let in, polarised laser beams that read and write compact discs, and liquid crystal displays (LCDs).</p>',
        fig: FIG.polar,
        cap: 'The polariser halves unpolarised light and polarises it. The analyser passes only the component along its own axis, so I = I₀ cos²θ.',
        f: [
          ['Plane polarised light', 'vibrations in one direction only, perpendicular to propagation'],
          ['Plane of vibration and plane of polarisation', 'perpendicular to each other'],
          ['One polaroid', 'unpolarised I gives polarised I/2'],
          ['Malus’ law', '$I = I_0\\cos^2\\theta$; θ = 0: I = I₀; θ = 90°: I = 0 (crossed)'],
          ['Three polaroids', 'unpolarised I through polariser, middle one at θ, last crossed: $I\\prime = \\frac{I}{2}\\cos^2\\theta\\sin^2\\theta = \\frac{I}{8}\\sin^2 2\\theta$'],
          ['Test with analyser', 'plane polarised: max to zero; partially polarised: max to non-zero min; unpolarised: no change']
        ],
        der: [
          { h: 'Malus’ law', fig: FIG.polar,
            steps: ['Plane polarised light of amplitude a and intensity I₀ comes out of the polariser. Its vibration is along the polariser’s transmission axis.',
              'Let θ be the angle between the transmission axes of the polariser and the analyser.',
              'Resolve the amplitude a into two components: $a\\cos\\theta$ along the analyser’s axis and $a\\sin\\theta$ perpendicular to it.',
              'The analyser lets through only the component along its axis, $a\\cos\\theta$.',
              'Intensity is proportional to the square of amplitude: $I = k(a\\cos\\theta)^2 = ka^2\\cos^2\\theta$. Since $I_0 = ka^2$, $I = I_0\\cos^2\\theta$.',
              'When θ = 0 or 180°, I = I₀ (parallel axes). When θ = 90°, I = 0 (crossed polaroids).'],
            res: '$I = I_0\\cos^2\\theta$' }
        ],
        ex: [
          ['Plane polarised light of intensity I₀ falls on an analyser whose axis is at 60° to the plane of vibration. Find the transmitted intensity.', '<p>$I = I_0\\cos^2 60^\\circ = I_0\\times\\left(\\frac{1}{2}\\right)^2 = \\frac{I_0}{4}$.</p>'],
          ['Unpolarised light of intensity 32 W m⁻² passes through a polariser and then an analyser at 45° to it. Find the intensity after each.', '<p>After the polariser: $\\frac{32}{2} = 16\\,\\text{W m}^{-2}$.</p><p>After the analyser: $16\\cos^2 45^\\circ = 16\\times\\frac{1}{2} = 8\\,\\text{W m}^{-2}$.</p>'],
          ['Two polaroids are crossed. A third is put between them with its axis at 30° to the first. Unpolarised light of intensity I falls on the set. Find the intensity that comes out.', '<p>After the first: I/2. After the middle (30°): $\\frac{I}{2}\\cos^2 30^\\circ = \\frac{I}{2}\\times\\frac{3}{4} = \\frac{3I}{8}$.</p><p>The last is at 90° − 30° = 60° to the middle one: $\\frac{3I}{8}\\cos^2 60^\\circ = \\frac{3I}{8}\\times\\frac{1}{4} = \\frac{3I}{32}$.</p><p>Without the middle polaroid, no light would come out at all.</p>']
        ],
        rules: [['First polaroid always halves unpolarised light.', 'Malus’ law applies only from the second polaroid on, because it needs light that is already polarised.'], ['θ in Malus’ law is the angle between the axes.', 'With three polaroids, use the angle between each neighbouring pair, not each angle from the first.']],
        hooks: [['Malus = cos squared', 'Two crossed sunglasses go black: cos 90° = 0.'], ['Land made the polaroid', 'Edwin Land, 1932: polaroid sheets, the cheap polariser.']],
        mist: ['Using I = I₀ cos²θ for unpolarised light falling on the first polaroid. The first polaroid gives I/2 whatever its orientation.', 'Writing cos θ instead of cos²θ.', 'Saying that sound can be polarised. Sound in air is longitudinal and cannot be polarised.'],
        board: 'Part I asks the intensity after two or three polaroids, or which property shows light is transverse. Part II asks Malus’ law, or the difference between polariser and analyser, or the uses of polaroids. Part III asks the statement and proof of Malus’ law.',
        ask: ['1 mark: intensity after two polaroids at 60°', '2 marks: state Malus’ law', '3 marks: obtain Malus’ law', '2 marks: give any four uses of polaroids'],
        lab: 'pcalc'
      },
      {
        id: 'brewster', icon: '💎', name: 'Brewster’s law, double refraction, Nicol prism and scattering', sec: '7.5.4 to 7.5.8',
        idea: '<p>When unpolarised light is reflected from glass or water, the reflected light is partly polarised. At one particular angle of incidence, the <b>polarising angle</b> (Brewster angle) $i_p$, the reflected light is <b>completely plane polarised</b>, vibrating perpendicular to the plane of incidence, while the refracted light is <b>partially polarised</b>. At this angle the reflected and refracted rays are <b>at right angles</b>. <b>Brewster’s law</b>: $\\tan i_p = n$. For glass (n = 1.5), $i_p$ = 56.3°; for water (1.33), 53.1°.</p>' +
          '<p>A <b>pile of plates</b> is a stack of glass plates set at 90° − iₚ to the horizontal, so that a horizontal beam meets every plate at the polarising angle. Each plate reflects away more of the vibrations perpendicular to the plane of incidence, so the transmitted beam becomes more and more nearly plane polarised.</p>' +
          '<p><b>Double refraction</b> (birefringence, found by Erasmus Bartholinus in calcite): a ray entering certain crystals splits into two refracted rays. The <b>ordinary ray</b> (O-ray) obeys the laws of refraction and has spherical wavefronts; the <b>extraordinary ray</b> (E-ray) does not and has elliptical wavefronts. Both are plane polarised, in perpendicular planes. Along the <b>optic axis</b> both travel with the same speed and there is no double refraction. <b>Uniaxial</b> crystals have one optic axis (calcite, quartz, ice, tourmaline); <b>biaxial</b> crystals have two (mica, topaz, selenite, aragonite).</p>' +
          '<p>The <b>Nicol prism</b> (William Nicol, 1828) is a calcite crystal cut along a diagonal and joined with <b>Canada balsam</b>. For sodium light the refractive indices are: O-ray 1.658, balsam 1.523, E-ray 1.486. The O-ray goes from denser to rarer at the balsam layer at an angle larger than the critical angle, so it is <b>totally internally reflected</b> and absorbed at the blackened side. The E-ray passes through and comes out <b>plane polarised</b>. So a Nicol prism can be a polariser or an analyser. Its drawbacks: high cost, lateral shift of the beam, small field of view and polarisation that is not uniform across the field.</p>' +
          '<p><b>Polarisation by scattering</b>: sunlight scattered by air molecules and seen at <b>90°</b> to the direction of the sun is plane polarised, because the electrons in the molecules vibrate perpendicular to the sunlight and only the vibrations perpendicular to the line of sight reach the observer.</p>',
        fig: FIG.brewster,
        cap: 'At the polarising angle, the reflected ray (plane polarised) is perpendicular to the refracted ray (partially polarised), and tan iₚ = n.',
        f: [
          ['Brewster’s law', '$\\tan i_p = n$'],
          ['At the polarising angle', '$i_p + r_p = 90^\\circ$; reflected and refracted rays are perpendicular'],
          ['Pile of plates', 'plates at 90° − iₚ to the horizontal'],
          ['O-ray and E-ray', 'O-ray obeys Snell’s law (spherical wavefront); E-ray does not (elliptical wavefront)'],
          ['Optic axis', 'direction in which O-ray and E-ray travel with the same speed'],
          ['Nicol prism indices', 'O-ray 1.658, Canada balsam 1.523, E-ray 1.486 (sodium light)'],
          ['Scattering', 'light scattered at 90° to the incident beam is plane polarised']
        ],
        der: [
          { h: 'Brewster’s law', fig: FIG.brewster,
            steps: ['Unpolarised light falls on a transparent medium of refractive index n at the polarising angle iₚ. The reflected light is completely plane polarised.',
              'At this angle, the reflected and refracted rays are perpendicular to each other. The angle of reflection equals iₚ, so $i_p + 90^\\circ + r_p = 180^\\circ$, that is $r_p = 90^\\circ - i_p$.',
              'By Snell’s law, $\\frac{\\sin i_p}{\\sin r_p} = n$.',
              'Substituting: $\\frac{\\sin i_p}{\\sin(90^\\circ - i_p)} = \\frac{\\sin i_p}{\\cos i_p} = n$.',
              'So $\\tan i_p = n$. The tangent of the polarising angle equals the refractive index of the reflecting medium.'],
            res: '$\\tan i_p = n$, with $i_p + r_p = 90^\\circ$.' }
        ],
        ex: [
          ['Find the polarising angle for a glass of refractive index √3 and the angle of refraction at that angle.', '<p>$i_p = \\tan^{-1}\\sqrt{3} = 60^\\circ$.</p><p>$r_p = 90^\\circ - 60^\\circ = 30^\\circ$.</p>'],
          ['Light reflected from a transparent surface is completely polarised when the angle of incidence is 58°. Find the refractive index and the angle of refraction.', '<p>$n = \\tan 58^\\circ = 1.60$.</p><p>$r_p = 90^\\circ - 58^\\circ = 32^\\circ$.</p>'],
          ['In a Nicol prism, find the critical angle for the O-ray at the calcite and Canada balsam boundary.', '<p>The O-ray goes from calcite (1.658) to balsam (1.523): $\\sin C = \\frac{1.523}{1.658} = 0.9186$, so $C = 66.7^\\circ$.</p><p>The O-ray meets the balsam layer at more than 66.7°, so it is totally internally reflected. The E-ray (1.486) is going into a denser layer, so it cannot be totally reflected and passes through.</p>']
        ],
        rules: [['At Brewster’s angle the reflected and refracted rays make 90°.', 'That is the quickest route to tan iₚ = n, and it gives rₚ = 90° − iₚ for free.'], ['Reflected light at iₚ is fully polarised; refracted light is only partly polarised.', 'That is why a pile of plates is needed to make the transmitted light nearly fully polarised.']],
        hooks: [['Brewster = tan', 'Snell has sines, Brewster has a tangent.'], ['O for obedient', 'The Ordinary ray obeys Snell’s law; the Extraordinary ray does not. The Nicol prism throws the O-ray away.']],
        mist: ['Writing sin iₚ = n or cos iₚ = n for Brewster’s law.', 'Saying the refracted ray at Brewster’s angle is plane polarised. Only the reflected ray is.', 'Thinking the E-ray is reflected in a Nicol prism. It is the O-ray (n 1.658, higher than balsam 1.523) that is totally internally reflected.'],
        board: 'Part I asks the polarising angle for a given n, or the angle between reflected and refracted rays. Part II asks Brewster’s law, the pile of plates or polarisation by scattering. Part III asks the proof of Brewster’s law or the Nicol prism with a diagram and its drawbacks.',
        ask: ['1 mark: polarising angle for n = √3', '2 marks: what is a pile of plates?', '3 marks: prove Brewster’s law', '3 marks: explain the Nicol prism'],
        lab: 'pcalc'
      },
      {
        id: 'microscope', icon: '🔬', name: 'Simple and compound microscopes and their resolving power', sec: '7.6, 7.6.1 and 7.6.2',
        idea: '<p>A normal eye sees most clearly at its <b>near point</b>, D = 25 cm, and its far point is at infinity. A <b>simple microscope</b> is a convex lens held close to the eye with the object <b>inside its focal length</b>. It gives a virtual, erect, magnified image.</p>' +
          '<ul><li><b>Near point focusing</b>: the image is at the near point (v = −D). The magnification is $m = 1 + \\frac{D}{f}$, the largest possible, but the eye is strained.</li><li><b>Normal focusing</b>: the object is at the focus, the image is at infinity and the relaxed eye sees it comfortably. Angular magnification $m = \\frac{D}{f}$, one less than at the near point.</li></ul>' +
          '<p>The book uses the Cartesian sign convention: distances measured to the left of the lens (against the light) are negative, so u and v are both negative for the simple microscope, and the lens equation is $\\frac{1}{v} - \\frac{1}{u} = \\frac{1}{f}$ with $m = \\frac{v}{u}$.</p>' +
          '<p>The <b>resolving power of a microscope</b> is its ability to show two close points as separate. The smallest separation it can resolve is $d_{min} = \\frac{1.22\\lambda}{2n\\sin\\beta}$, where β is the half angle of the cone of light from the object to the objective and $NA = n\\sin\\beta$ is the <b>numerical aperture</b>. An oil-immersion objective (larger n) and shorter λ make $d_{min}$ smaller. Resolving power $R_M = \\frac{2NA}{1.22\\lambda}$. For a telescope, $R_T = \\frac{a}{1.22\\lambda f}$.</p>' +
          '<p>A <b>compound microscope</b> has two convex lenses. The <b>objective</b> (short focal length) forms a real, inverted, magnified image of the object; the <b>eyepiece</b> works as a simple microscope on that image. Total magnification $m = m_o m_e$, with $m_o = \\frac{L}{f_o}$, where L is the tube length (the distance between the focal points of the objective and the eyepiece).</p>',
        fig: FIG.micro,
        cap: 'Simple microscope in near point focusing: object AB inside F gives a virtual, erect, magnified image A′B′ at the near point, 25 cm from the lens.',
        f: [
          ['Near point focusing', '$m = 1 + \\frac{D}{f}$, image at v = −D'],
          ['Normal focusing', '$m = \\frac{D}{f}$, image at infinity'],
          ['Microscope resolution', '$d_{min} = \\frac{1.22\\lambda}{2n\\sin\\beta} = \\frac{1.22\\lambda}{2NA}$'],
          ['Resolving power of microscope', '$R_M = \\frac{2NA}{1.22\\lambda}$, NA = n sin β'],
          ['Resolving power of telescope', '$R_T = \\frac{1}{r_0} = \\frac{a}{1.22\\lambda f}$'],
          ['Compound microscope, near point', '$m = \\frac{L}{f_o}\\left(1 + \\frac{D}{f_e}\\right)$'],
          ['Compound microscope, normal', '$m = \\frac{L}{f_o}\\cdot\\frac{D}{f_e}$']
        ],
        der: [
          { h: 'Magnification of a simple microscope in near point focusing', fig: FIG.micro,
            steps: ['The object AB is placed inside the focal length of a convex lens so that the virtual image A′B′ is formed at the near point, a distance D = 25 cm from the lens.',
              'Magnification $m = \\frac{h\\prime}{h} = \\frac{v}{u}$. By the Cartesian sign convention, v = −D and u is negative.',
              'Lens equation: $\\frac{1}{v} - \\frac{1}{u} = \\frac{1}{f}$. Multiply by v: $1 - \\frac{v}{u} = \\frac{v}{f}$.',
              'So $m = \\frac{v}{u} = 1 - \\frac{v}{f}$.',
              'Put v = −D: $m = 1 + \\frac{D}{f}$.'],
            res: '$m = 1 + \\frac{D}{f}$' },
          { h: 'Magnification of a simple microscope in normal focusing',
            steps: ['Here the object is at the focus, the image is at infinity and the eye is relaxed. Linear magnification has no meaning, so we use angular magnification $m = \\frac{\\theta_i}{\\theta_o}$.',
              'Unaided eye: the object of height h is placed at the near point D, where it subtends the largest angle the eye can manage: $\\tan\\theta_o \\approx \\theta_o = \\frac{h}{D}$.',
              'With the lens: the object at the focus subtends $\\tan\\theta_i \\approx \\theta_i = \\frac{h}{f}$ at the lens (and at the eye close to it).',
              'Dividing: $m = \\frac{h/f}{h/D} = \\frac{D}{f}$. This is one less than in near point focusing, but much more comfortable to view.'],
            res: '$m = \\frac{D}{f}$' },
          { h: 'Resolving power of a microscope',
            steps: ['The objective of aperture a forms the image at a distance v. The radius of the central Airy disc there is $r_0 = \\frac{1.22\\lambda v}{a}$.',
              'If $d_{min}$ is the smallest separation of two object points that can be resolved and m the magnification, $r_0 = m\\,d_{min}$, so $d_{min} = \\frac{r_0}{m} = \\frac{1.22\\lambda v}{a m}$.',
              'With $m = \\frac{v}{u}$: $d_{min} = \\frac{1.22\\lambda u}{a}$. The object is very close to the focus, so u ≈ f: $d_{min} = \\frac{1.22\\lambda f}{a}$.',
              'If β is the half angle of the cone of light from the object to the objective, $2\\tan\\beta \\approx 2\\sin\\beta = \\frac{a}{f}$, so $a = 2f\\sin\\beta$ and $d_{min} = \\frac{1.22\\lambda}{2\\sin\\beta}$.',
              'With an oil-immersion objective of refractive index n, $d_{min} = \\frac{1.22\\lambda}{2n\\sin\\beta} = \\frac{1.22\\lambda}{2NA}$, where NA = n sin β is the numerical aperture.',
              'Resolving power is the reciprocal: $R_M = \\frac{1}{d_{min}} = \\frac{2NA}{1.22\\lambda}$.'],
            res: '$d_{min} = \\frac{1.22\\lambda}{2NA}$ and $R_M = \\frac{2n\\sin\\beta}{1.22\\lambda}$.' },
          { h: 'Magnification of a compound microscope',
            steps: ['The objective forms a real, inverted, magnified image h′ of the object h. This image lies at (or very near) the focus of the eyepiece. L, the tube length, is the distance between the second focal point of the objective and the first focal point of the eyepiece.',
              'A ray from the top of the object parallel to the axis passes, after refraction, through the focal point of the objective and reaches the top of the image. Two similar right triangles share the angle θ at that focal point: $\\tan\\theta = \\frac{h}{f_o} = \\frac{h\\prime}{L}$.',
              'So the magnification of the objective is $m_o = \\frac{h\\prime}{h} = \\frac{L}{f_o}$.',
              'The eyepiece acts as a simple microscope: $m_e = 1 + \\frac{D}{f_e}$ (near point focusing) or $m_e = \\frac{D}{f_e}$ (normal focusing).',
              'Total magnification $m = m_o m_e$: near point $m = \\frac{L}{f_o}\\left(1 + \\frac{D}{f_e}\\right)$; normal $m = \\frac{L}{f_o}\\cdot\\frac{D}{f_e}$.'],
            res: '$m = \\frac{L}{f_o}\\left(1 + \\frac{D}{f_e}\\right)$ (near point) and $m = \\frac{L}{f_o}\\cdot\\frac{D}{f_e}$ (normal focusing).' }
        ],
        ex: [
          ['A simple microscope has a focal length of 4 cm. Find its magnification in near point and in normal focusing, and the object distance for near point focusing (D = 25 cm).', '<p>Near point: $m = 1 + \\frac{D}{f} = 1 + \\frac{25}{4} = 7.25$. Normal: $m = \\frac{D}{f} = 6.25$.</p><p>Object distance: $\\frac{1}{u} = \\frac{1}{v} - \\frac{1}{f} = \\frac{1}{-25} - \\frac{1}{4} = -0.29$, so $u = -3.45\\,\\text{cm}$ (3.45 cm in front of the lens).</p>'],
          ['A compound microscope has fₒ = 1 cm, fₑ = 5 cm and tube length 15 cm. Find its magnification in normal and near point focusing.', '<p>$m_o = \\frac{L}{f_o} = \\frac{15}{1} = 15$.</p><p>Normal: $m = 15\\times\\frac{25}{5} = 75$. Near point: $m = 15\\times\\left(1 + \\frac{25}{5}\\right) = 90$.</p>'],
          ['An oil-immersion objective has a numerical aperture of 1.4. Find the smallest separation it can resolve with light of wavelength 550 nm.', '<p>$d_{min} = \\frac{1.22\\lambda}{2NA} = \\frac{1.22\\times550\\times10^{-9}}{2\\times1.4} = 2.40\\times10^{-7}\\,\\text{m} = 240\\,\\text{nm}$.</p>']
        ],
        rules: [['Near point: 1 + D/f. Normal: D/f.', 'The near point value is always exactly one more; for a strong lens the difference hardly matters, so normal focusing is preferred for comfort.'], ['To see finer detail, raise NA or lower λ.', 'Magnifying more does not help beyond the resolution limit: it only enlarges the blur.']],
        hooks: [['f small, m big', 'A magnifying glass with a short focal length magnifies more: m = D/f.'], ['Objective objects, eyepiece eyes', 'The objective makes the first real image of the object; the eyepiece is the simple microscope the eye looks through.']],
        mist: ['Taking D = 25 cm as positive in the sign convention for v. In near point focusing v = −25 cm, which gives m = 1 + D/f.', 'Using the focal length of the eyepiece in m₀ = L/fₒ.', 'Thinking the resolving power depends on the magnification. It depends on NA and λ.'],
        board: 'Part I asks the magnification of a simple microscope or what raises resolving power. Part III asks the derivation for near point or normal focusing. Part IV asks the compound microscope with ray diagram and both magnifications, or the resolving power of a microscope.',
        ask: ['1 mark: magnification of a 5 cm lens in normal focusing', '2 marks: what is numerical aperture?', '3 marks: derive m = 1 + D/f', '5 marks: explain the compound microscope and obtain its magnification'],
        lab: 'pcalc'
      },
      {
        id: 'telescope', icon: '🔭', name: 'Telescopes, spectrometer and the eye', sec: '7.6.3 to 7.6.7',
        idea: '<p>An <b>astronomical telescope</b> has an objective of <b>long focal length and large aperture</b> and an eyepiece of short focal length. Parallel light from a distant object forms a real, inverted image at the focus of the objective inside the tube; the eyepiece magnifies it. In <b>normal adjustment</b> this image is also at the focus of the eyepiece, the final image is at infinity, the magnification is $m = \\frac{f_o}{f_e}$ and the length of the tube is $L = f_o + f_e$. The final image is inverted, which does not matter for stars.</p>' +
          '<p>A <b>terrestrial telescope</b> adds an <b>erecting lens</b> between the objective and the eyepiece so that the final image of objects on Earth is upright (the tube gets longer). A <b>reflecting telescope</b> uses a concave mirror as the objective: only one surface has to be ground and polished, the mirror can be supported over its whole back, and it is much lighter than a large lens. Its drawback, that the eyepiece inside the tube blocks some light, is removed by a secondary mirror that sends the light out of the tube.</p>' +
          '<p>The <b>spectrometer</b> has a <b>collimator</b> (slit and convex lens, gives a parallel beam), a <b>prism table</b> (levelled with three screws, read with two verniers) and a <b>telescope</b> (with cross-wires, on a circular scale). Preliminary adjustments: eyepiece focused on the cross-wires, telescope focused on a distant object, collimator slit focused on the cross-wires, prism table levelled. For a prism, the angle between the two reflected images gives 2A, the minimum deviation D is found from the turning point of the refracted image, and $n = \\frac{\\sin\\frac{A + D}{2}}{\\sin\\frac{A}{2}}$.</p>' +
          '<p>The <b>eye</b>: the lens to retina distance is fixed at about 2.5 cm, so the eye focuses by changing the focal length of its lens, from 2.5 cm (relaxed, object at infinity) to about 2.27 cm (object at 25 cm). <b>Myopia</b> (short sight): far objects blurred, eyeball too long or lens too strong; a concave lens of $f = -x$ (x = far point) corrects it. <b>Hypermetropia</b> (long sight): near objects blurred; a convex lens with $f = \\frac{y\\,D}{y - D}$ (y = actual near point, D = 25 cm) corrects it. Presbyopia is the age-related form. <b>Astigmatism</b> (unequal curvature of the cornea in different planes) is corrected by cylindrical lenses; mixed defects need bifocal or progressive lenses.</p>',
        fig: FIG.tele,
        cap: 'Astronomical telescope in normal adjustment. The objective forms a real, inverted image at the common focus; rays leave the eyepiece parallel at a larger angle β, so m = β/α = fₒ/fₑ.',
        f: [
          ['Astronomical telescope', '$m = \\frac{\\beta}{\\alpha} = \\frac{f_o}{f_e}$, length $L = f_o + f_e$'],
          ['Terrestrial telescope', 'extra erecting lens gives an upright final image'],
          ['Refractive index by spectrometer', '$n = \\frac{\\sin\\frac{A + D}{2}}{\\sin\\frac{A}{2}}$'],
          ['Focal length of the eye', 'relaxed 2.5 cm; at the near point $\\frac{1}{f} = \\frac{1}{2.5} + \\frac{1}{25}$, f ≈ 2.27 cm'],
          ['Myopia correction', '$f = -x$ (concave lens), x = far point'],
          ['Hypermetropia correction', '$f = \\frac{y\\,D}{y - D}$ (convex lens), y = near point, D = 25 cm'],
          ['Power', '$P = \\frac{1}{f}$ (f in metres), unit dioptre (D)']
        ],
        der: [
          { h: 'Magnification of an astronomical telescope in normal adjustment', fig: FIG.tele,
            steps: ['Parallel rays from a distant object make an angle α with the axis. The objective forms a real, inverted image of height h at its focus, which is also the focus of the eyepiece.',
              'Angle subtended by the object at the objective (and at the unaided eye): $\\alpha \\approx \\tan\\alpha = \\frac{h}{f_o}$.',
              'The rays leave the eyepiece parallel, making an angle β with the axis: $\\beta \\approx \\tan\\beta = \\frac{h}{f_e}$.',
              'Angular magnification $m = \\frac{\\beta}{\\alpha} = \\frac{h/f_e}{h/f_o} = \\frac{f_o}{f_e}$.',
              'The distance between the lenses is $L = f_o + f_e$. A large magnification needs a long-focus objective and a short-focus eyepiece.'],
            res: '$m = \\frac{f_o}{f_e}$ and $L = f_o + f_e$.' },
          { h: 'Focal length of the lens that corrects myopia and hypermetropia',
            steps: ['Use the lens equation $\\frac{1}{f} = \\frac{1}{v} - \\frac{1}{u}$ with the Cartesian sign convention.',
              '<b>Myopia.</b> The eye sees clearly only up to its far point x. The lens must take an object at infinity (u = −∞) and form a virtual image at the far point (v = −x).',
              'So $\\frac{1}{f} = \\frac{1}{-x} - 0$, giving $f = -x$: a concave lens of focal length equal to the far point distance.',
              '<b>Hypermetropia.</b> The near point has moved out to y (more than 25 cm). The lens must take an object at D = 25 cm (u = −D) and form a virtual image at y (v = −y).',
              'So $\\frac{1}{f} = \\frac{1}{-y} - \\frac{1}{-D} = \\frac{1}{D} - \\frac{1}{y} = \\frac{y - D}{yD}$, giving $f = \\frac{yD}{y - D}$, positive since y is more than D: a convex lens.'],
            res: 'Myopia: $f = -x$ (concave). Hypermetropia: $f = \\frac{y\\,D}{y - D}$ (convex).' }
        ],
        ex: [
          ['An astronomical telescope has an objective of focal length 100 cm and an eyepiece of 4 cm. Find its magnification and length in normal adjustment.', '<p>$m = \\frac{f_o}{f_e} = \\frac{100}{4} = 25$.</p><p>$L = f_o + f_e = 100 + 4 = 104\\,\\text{cm}$.</p>'],
          ['A person cannot see clearly beyond 2 m. Find the focal length and power of the lens needed.', '<p>Myopia: $f = -x = -2\\,\\text{m}$.</p><p>$P = \\frac{1}{f} = \\frac{1}{-2} = -0.5\\,\\text{D}$ (concave lens).</p>'],
          ['The near point of a person is 1 m. Find the lens needed to read at 25 cm.', '<p>Hypermetropia: $f = \\frac{yD}{y - D} = \\frac{100\\times25}{100 - 25} = 33.3\\,\\text{cm}$.</p><p>$P = \\frac{1}{0.333} = +3\\,\\text{D}$ (convex lens).</p>'],
          ['A prism of angle 60° gives a minimum deviation of 40° on a spectrometer. Find its refractive index.', '<p>$n = \\frac{\\sin\\frac{A + D}{2}}{\\sin\\frac{A}{2}} = \\frac{\\sin 50^\\circ}{\\sin 30^\\circ} = \\frac{0.766}{0.5} = 1.53$.</p>']
        ],
        rules: [['Telescope: long objective, short eyepiece. Microscope: short objective, short eyepiece.', 'A telescope’s objective also has a large aperture to gather light and resolve detail.'], ['Myopia: concave, negative power. Hypermetropia: convex, positive power.', 'Use f in metres for power: P = 1/f.']],
        hooks: [['Tele = fₒ/fₑ, length = fₒ + fₑ', 'Divide for magnification, add for length.'], ['My-opia, my nearby world', 'A myopic person sees near things clearly; far things need a diverging (concave) lens.']],
        mist: ['Writing m = fₑ/fₒ for a telescope.', 'Giving power in dioptre with f in cm without converting to metres.', 'Using a convex lens for myopia.'],
        board: 'Part I asks the magnification or length of a telescope, or the lens for a defect. Part II asks the advantages of a reflecting telescope or the parts of a spectrometer. Part III gives an eye-defect or telescope numerical or the telescope derivation.',
        ask: ['1 mark: lens to correct myopia', '2 marks: advantages of a reflecting telescope', '3 marks: magnification of an astronomical telescope', '3 marks: power of the lens for a far point of 2 m'],
        lab: 'pcalc'
      }
    ],
    sheet: [
      { h: 'Interference and diffraction', head: ['Quantity or law', 'Formula'], rows: [
        ['Snell’s law (wave form)', '$\\frac{\\sin i}{\\sin r} = \\frac{n_2}{n_1} = \\frac{v_1}{v_2} = \\frac{\\lambda_1}{\\lambda_2}$'],
        ['Resultant amplitude', '$A = \\sqrt{a_1^2 + a_2^2 + 2a_1a_2\\cos\\varphi}$'],
        ['Resultant intensity', '$I = I_1 + I_2 + 2\\sqrt{I_1I_2}\\cos\\varphi$; equal waves $I = 4I_0\\cos^2\\frac{\\varphi}{2}$'],
        ['Max to min ratio', '$\\frac{I_{max}}{I_{min}} = \\left(\\frac{a_1 + a_2}{a_1 - a_2}\\right)^2$'],
        ['Phase and path', '$\\varphi = \\frac{2\\pi}{\\lambda}\\delta$; bright δ = nλ, dark δ = (2n − 1)λ/2'],
        ['Young’s double slit', '$\\delta = \\frac{dy}{D}$; bright $y = \\frac{n\\lambda D}{d}$; dark $y = \\frac{(2n - 1)\\lambda D}{2d}$; $\\beta = \\frac{\\lambda D}{d}$'],
        ['Thin film, reflected light', 'bright $2\\mu d = \\frac{(2n - 1)\\lambda}{2}$, dark $2\\mu d = n\\lambda$ (transmitted: the reverse)'],
        ['Single slit', 'minima $a\\sin\\theta = n\\lambda$; secondary maxima $a\\sin\\theta = \\frac{(2n + 1)\\lambda}{2}$, n = 1, 2, 3…'],
        ['Fresnel’s distance', '$z = \\frac{a^2}{2\\lambda}$'],
        ['Grating', '$(a + b)\\sin\\theta = m\\lambda$, $\\sin\\theta = Nm\\lambda$'],
        ['Resolution', '$\\theta = \\frac{1.22\\lambda}{a}$, $r_0 = \\frac{1.22\\lambda f}{a}$']
      ] },
      { h: 'Polarisation and optical instruments', head: ['Quantity or law', 'Formula'], rows: [
        ['Malus’ law', '$I = I_0\\cos^2\\theta$; unpolarised through one polaroid: I/2'],
        ['Brewster’s law', '$\\tan i_p = n$, $i_p + r_p = 90^\\circ$'],
        ['Simple microscope', 'near point $m = 1 + \\frac{D}{f}$; normal $m = \\frac{D}{f}$'],
        ['Compound microscope', '$m = \\frac{L}{f_o}\\left(1 + \\frac{D}{f_e}\\right)$ or $\\frac{L}{f_o}\\cdot\\frac{D}{f_e}$'],
        ['Microscope resolution', '$d_{min} = \\frac{1.22\\lambda}{2n\\sin\\beta}$, $R_M = \\frac{2NA}{1.22\\lambda}$'],
        ['Telescope resolving power', '$R_T = \\frac{a}{1.22\\lambda f}$'],
        ['Astronomical telescope', '$m = \\frac{f_o}{f_e}$, $L = f_o + f_e$'],
        ['Prism on a spectrometer', '$n = \\frac{\\sin\\frac{A + D}{2}}{\\sin\\frac{A}{2}}$'],
        ['Eye defects', 'myopia $f = -x$; hypermetropia $f = \\frac{yD}{y - D}$; $P = \\frac{1}{f}$']
      ] },
      { h: 'Units, constants and typical values', head: ['Item', 'Value'], rows: [
        ['Speed of light in vacuum', 'c = 3 × 10⁸ m s⁻¹'],
        ['Planck’s constant (this unit)', 'h = 6.625 × 10⁻³⁴ J s'],
        ['Visible wavelengths', 'about 400 nm (violet) to 700 nm (red); 1 Å = 10⁻¹⁰ m, 1 nm = 10⁻⁹ m'],
        ['Near point of a normal eye', 'D = 25 cm; far point at infinity; lens to retina about 2.5 cm'],
        ['Young’s experiment (typical)', 'slit width about 0.03 mm, slit separation about 0.3 mm, screen about 1 m'],
        ['Nicol prism (sodium light)', 'O-ray 1.658, Canada balsam 1.523, E-ray 1.486'],
        ['Brewster angle', 'glass (1.5) 56.3°, water (1.33) 53.1°'],
        ['Power of a lens', 'dioptre (D) = m⁻¹; fringe width, wavelength, Fresnel distance in metres; NA, magnification and refractive index have no unit']
      ] },
      { h: 'Definitions', head: ['Term', 'Meaning'], rows: [
        ['Wavefront', 'locus of points vibrating in the same phase'],
        ['Interference', 'redistribution of light energy when two coherent waves superpose'],
        ['Coherent sources', 'sources of the same frequency with a constant phase difference'],
        ['Fringe width', 'distance between two consecutive bright (or dark) fringes'],
        ['Diffraction', 'bending of light round the edges of an obstacle or aperture into the geometrical shadow'],
        ['Grating element', 'a + b, the distance between corresponding points of neighbouring slits'],
        ['Polarisation', 'restricting the vibrations of light to one direction perpendicular to its travel'],
        ['Polarising angle', 'angle of incidence at which the reflected light is completely plane polarised'],
        ['Optic axis', 'direction in a crystal along which O-ray and E-ray travel with the same speed'],
        ['Numerical aperture', 'NA = n sin β, the light-gathering measure of a microscope objective'],
        ['Resolving power', 'ability to show two close objects as separate; the reciprocal of resolution']
      ] },
      { h: 'Laws and principles', rows: [
        ['Huygens’ principle', 'every point on a wavefront is a source of secondary wavelets; their forward envelope is the new wavefront'],
        ['Superposition principle', 'the resultant displacement is the sum of the displacements of the separate waves'],
        ['Rayleigh’s criterion', 'two points are just resolved when the central maximum of one falls on the first minimum of the other'],
        ['Malus’ law', 'transmitted intensity is proportional to the square of the cosine of the angle between polariser and analyser axes'],
        ['Brewster’s law', 'the tangent of the polarising angle equals the refractive index of the reflecting medium']
      ] }
    ],
    labs: [
      {
        id: 'fringes', icon: '🎚️', title: 'Fringe pattern explorer', desc: 'Change the wavelength, the slit separation (or slit width) and the screen distance, and watch the intensity pattern of a double slit or a single slit change on the screen.', type: 'custom',
        html: function (S) {
          if (S.lam == null) S.lam = 550;
          if (S.sd == null) S.sd = 0.3;
          if (S.sD == null) S.sD = 1;
          if (!S.pat) S.pat = 'ds';
          var row = function (k, lab, mn, mx, st, v, u) { return '<label class="oc-mono" style="font-size:12px;display:flex;flex-wrap:wrap;gap:6px 10px;align-items:center;margin:6px 0">' + lab + ' <input type="range" data-k="' + k + '" min="' + mn + '" max="' + mx + '" step="' + st + '" value="' + v + '" style="flex:1;max-width:320px;min-width:140px"><b data-show="' + k + '">' + v + '</b> ' + u + '</label>'; };
          return '<div class="oc-ctl"><label>Pattern</label><button type="button" class="oc-pill" data-act="pat:ds" aria-pressed="' + (S.pat === 'ds') + '">Double slit (Young)</button><button type="button" class="oc-pill" data-act="pat:ss" aria-pressed="' + (S.pat === 'ss') + '">Single slit</button></div>' +
            row('lam', 'Wavelength λ', 400, 700, 10, S.lam, 'nm') + row('sd', S.pat === 'ds' ? 'Slit separation d' : 'Slit width a', 0.1, 1, 0.05, S.sd, 'mm') + row('sD', 'Screen distance D', 0.5, 2, 0.1, S.sD, 'm') +
            '<canvas id="frcv" style="width:100%;height:280px;background:#fff;border:1px solid var(--line);border-radius:14px;display:block"></canvas><div id="frout" class="oc-out"></div>' +
            '<p class="oc-small" style="margin-top:6px">The graph shows relative intensity (vertical) against distance y from the centre O of the screen in mm (horizontal).</p>';
        },
        update: function (S, api) {
          var out = api.$('#frout'); if (!out) return;
          var lam = (+S.lam || 550) * 1e-9, d = (+S.sd || 0.3) * 1e-3, D = +S.sD || 1, w = lam * D / d * 1000, span, f, txt;
          if (S.pat === 'ss') {
            span = Math.max(3 * w, 0.5);
            f = function (y) { var b = Math.PI * y / w; return Math.abs(b) < 1e-9 ? 1 : Math.pow(Math.sin(b) / b, 2); };
            txt = 'First minima at y = ±λD/a = ±' + fm(w, 3) + ' mm. Width of the central maximum = 2λD/a = <b>' + fm(2 * w, 3) + ' mm</b>. A narrower slit or a longer wavelength spreads the pattern.';
          } else {
            span = Math.max(5 * w, 0.5);
            f = function (y) { var c = Math.cos(Math.PI * y / w); return c * c; };
            txt = 'Fringe width β = λD/d = ' + fm(lam * 1e9, 0) + ' × 10⁻⁹ × ' + fm(D, 2) + ' / (' + fm(d * 1000, 2) + ' × 10⁻³) = <b>' + fm(w, 3) + ' mm</b>. First dark fringe at ' + fm(w / 2, 3) + ' mm, second bright fringe at ' + fm(2 * w, 3) + ' mm.';
          }
          api.plot('frcv', { x: [-span, span], y: [0, 1.1], fns: [{ f: f, col: '#FF6B0A' }], pts: [{ x: 0, y: 1, col: '#0E3A8A', label: 'O' }] });
          out.innerHTML = '<div class="oc-eq">' + (S.pat === 'ss' ? 'single slit: minima where a sin θ = nλ' : 'double slit: I = 4I₀ cos²(φ/2), bright where dy/D = nλ') + '</div><p style="margin-top:6px;color:var(--ink)">' + txt + '</p>';
        },
        act: function (name, S) { if (name.indexOf('pat:') === 0) S.pat = name.slice(4); }
      },
      {
        id: 'icalc', icon: '🧮', title: 'Interference calculator', desc: 'Fresh numbers every time: fringe width, fringe positions, wavelength from β, fringes in a liquid, phase difference, intensity ratios and thin film thickness.', type: 'calc',
        gens: [
          { name: 'Fringe width', gen: function (R) { var l = R.pick([450, 480, 500, 540, 560, 589, 600, 630, 650]), d = R.pick([0.1, 0.15, 0.2, 0.25, 0.3, 0.4, 0.5]), D = R.pick([0.8, 1, 1.2, 1.5, 2]), b = l * 1e-9 * D / (d * 1e-3) * 1000;
            return { q: 'In Young’s double slit experiment, light of wavelength <b>' + l + ' nm</b> is used, the slits are <b>' + d + ' mm</b> apart and the screen is <b>' + D + ' m</b> away. Find the fringe width in mm.', ans: b, unit: 'mm', dp: 3,
              steps: 'β = λD/d = (' + l + ' × 10⁻⁹ × ' + D + ') / (' + d + ' × 10⁻³) = ' + sci(b / 1000, 3) + ' m = <b>' + fm(b, 3) + ' mm</b>.' }; } },
          { name: 'Position of a fringe', gen: function (R) { var l = R.pick([450, 500, 550, 600, 650]), d = R.pick([0.2, 0.25, 0.3, 0.5]), D = R.pick([1, 1.5, 2]), n = R.int(1, 5), br = R.int(0, 1), b = l * 1e-9 * D / (d * 1e-3) * 1000, y = br ? n * b : (2 * n - 1) * b / 2, ord = ['', '1st', '2nd', '3rd', '4th', '5th'][n];
            return { q: 'Light of wavelength <b>' + l + ' nm</b> falls on two slits <b>' + d + ' mm</b> apart; the screen is <b>' + D + ' m</b> away. Find the distance of the <b>' + ord + ' ' + (br ? 'bright' : 'dark') + '</b> fringe from the centre, in mm.', ans: y, unit: 'mm', dp: 3,
              steps: 'β = λD/d = ' + fm(b, 4) + ' mm.<br>' + (br ? 'Bright: y = nλD/d = ' + n + ' × ' + fm(b, 4) : 'Dark: y = (2n − 1)λD/2d = ' + (2 * n - 1) + ' × ' + fm(b, 4) + ' / 2') + ' = <b>' + fm(y, 3) + ' mm</b>.' }; } },
          { name: 'Wavelength from fringe width', gen: function (R) { var l = R.pick([440, 480, 500, 520, 560, 589, 600, 640, 680]), d = R.pick([0.2, 0.25, 0.3, 0.35, 0.4, 0.5]), D = R.pick([1, 1.2, 1.5, 2]), b = +(l * 1e-3 * D / d).toPrecision(3), lam = b * d / D * 1e3;
            return { q: 'A fringe width of <b>' + b + ' mm</b> is measured in Young’s experiment with slits <b>' + d + ' mm</b> apart and a screen <b>' + D + ' m</b> away. Find the wavelength in nm.', ans: lam, unit: 'nm', dp: 1,
              steps: 'λ = βd/D = (' + b + ' × 10⁻³ × ' + d + ' × 10⁻³) / ' + D + ' = ' + sci(lam * 1e-9, 3) + ' m = <b>' + fm(lam, 1) + ' nm</b>.' }; } },
          { name: 'Fringe width in a liquid', gen: function (R) { var b = R.pick([1.2, 1.5, 2, 2.4, 3, 3.6, 4.5]), n = R.pick([1.33, 1.4, 1.5, 1.6]), bb = b / n;
            return { q: 'Young’s apparatus gives fringes <b>' + b + ' mm</b> wide in air. Find the fringe width when the whole apparatus is immersed in a liquid of refractive index <b>' + n + '</b>.', ans: bb, unit: 'mm', dp: 3,
              steps: 'In the liquid λ becomes λ/n, while D and d stay the same, so β′ = β/n = ' + b + ' / ' + n + ' = <b>' + fm(bb, 3) + ' mm</b>.' }; } },
          { name: 'Phase from path difference', gen: function (R) { var l = R.pick([400, 450, 500, 600, 640]), k = R.int(1, 12), dl = k * l / 4, ph = k / 2, kind = k % 4 === 0 ? 'bright (a whole number of wavelengths)' : k % 2 === 0 ? 'dark (an odd multiple of π)' : 'neither fully bright nor fully dark';
            return { q: 'Two coherent waves of wavelength <b>' + l + ' nm</b> reach a point with a path difference of <b>' + fm(dl, 1) + ' nm</b>. Find the phase difference, as a multiple of π rad.', ans: ph, unit: '× π rad', dp: 2,
              steps: 'φ = (2π/λ) δ = 2π × ' + fm(dl, 1) + ' / ' + l + ' = 2π × ' + fm(dl / l, 2) + ' = <b>' + fm(ph, 2) + 'π rad</b>.<br>The point is ' + kind + '.' }; } },
          { name: 'Ratio of Imax to Imin', gen: function (R) { var p = R.pick([[1, 4], [1, 9], [4, 9], [1, 16], [9, 16], [1, 25], [4, 25], [16, 25]]), s1 = Math.sqrt(p[0]), s2 = Math.sqrt(p[1]), r = Math.pow((s2 + s1) / (s2 - s1), 2);
            return { q: 'Two coherent sources have intensities in the ratio <b>' + p[0] + ' : ' + p[1] + '</b>. Find the ratio of maximum to minimum intensity in the interference pattern (as a number : 1).', ans: r, unit: ': 1', dp: 2,
              steps: 'Amplitude ratio a₁ : a₂ = √' + p[0] + ' : √' + p[1] + ' = ' + s1 + ' : ' + s2 + '.<br>Imax/Imin = (a₁ + a₂)²/(a₁ − a₂)² = (' + (s1 + s2) + ')²/(' + (s2 - s1) + ')² = ' + Math.pow(s1 + s2, 2) + '/' + Math.pow(s2 - s1, 2) + ' = <b>' + fm(r, 2) + ' : 1</b>.' }; } },
          { name: 'Thin film thickness', gen: function (R) { var l = R.pick([450, 500, 532, 550, 589, 600, 650]), mu = R.pick([1.25, 1.33, 1.38, 1.4, 1.5]), br = R.int(0, 1), d = br ? l / (4 * mu) : l / (2 * mu);
            return { q: 'A thin film of refractive index <b>' + mu + '</b> in air is lit normally by light of wavelength <b>' + l + ' nm</b>. Find the least ' + (br ? '' : 'non-zero ') + 'thickness for which it looks <b>' + (br ? 'bright' : 'dark') + '</b> in reflected light.', ans: d, unit: 'nm', dp: 1,
              steps: (br ? 'Reflected bright: 2μd = (2n − 1)λ/2. Least thickness, n = 1: d = λ/4μ = ' + l + ' / (4 × ' + mu + ')' : 'Reflected dark: 2μd = nλ. Least non-zero thickness, n = 1: d = λ/2μ = ' + l + ' / (2 × ' + mu + ')') + ' = <b>' + fm(d, 1) + ' nm</b>.' }; } }
        ]
      },
      {
        id: 'dcalc', icon: '📐', title: 'Diffraction and grating calculator', desc: 'New numbers each time: single slit minima, slit width, Fresnel’s distance, grating wavelength and angle, highest order and the resolution of a telescope.', type: 'calc',
        gens: [
          { name: 'Single slit: central maximum', gen: function (R) { var l = R.pick([450, 500, 550, 600, 650]), a = R.pick([0.1, 0.2, 0.25, 0.3, 0.4, 0.5]), D = R.pick([0.5, 1, 1.5, 2]), y = l * 1e-9 * D / (a * 1e-3) * 1000, k = R.int(0, 1), ans = k ? 2 * y : y;
            return { q: 'Light of wavelength <b>' + l + ' nm</b> falls on a slit <b>' + a + ' mm</b> wide. The screen is <b>' + D + ' m</b> away. Find ' + (k ? 'the width of the central maximum' : 'the distance of the first minimum from the centre') + ' in mm.', ans: ans, unit: 'mm', dp: 3,
              steps: 'First minimum: a sin θ = λ, and for small θ, y₁ = λD/a = (' + l + ' × 10⁻⁹ × ' + D + ') / (' + a + ' × 10⁻³) = ' + fm(y, 4) + ' mm.' + (k ? '<br>Width of central maximum = 2y₁ = <b>' + fm(2 * y, 3) + ' mm</b>.' : '<br>So y₁ = <b>' + fm(y, 3) + ' mm</b>.') }; } },
          { name: 'Slit width from the first minimum', gen: function (R) { var l = R.pick([400, 450, 500, 550, 600, 650, 700]), t = R.pick([10, 15, 20, 30, 45, 60]), a = l / sind(t) / 1000;
            return { q: 'The first minimum of light of wavelength <b>' + l + ' nm</b> diffracted by a single slit is at <b>' + t + '°</b>. Find the slit width in μm.', ans: a, unit: 'μm', dp: 3,
              steps: 'a sin θ = λ, so a = λ/sin θ = ' + l + ' × 10⁻⁹ / sin ' + t + '° = ' + l + ' × 10⁻⁹ / ' + fm(sind(t), 4) + ' = ' + sci(a * 1e-6, 3) + ' m = <b>' + fm(a, 3) + ' μm</b>.' }; } },
          { name: 'Fresnel’s distance', gen: function (R) { var a = R.pick([0.5, 1, 1.5, 2, 2.5, 3]), l = R.pick([400, 500, 550, 600, 700]), z = Math.pow(a * 1e-3, 2) / (2 * l * 1e-9);
            return { q: 'Find Fresnel’s distance for an aperture of <b>' + a + ' mm</b> and light of wavelength <b>' + l + ' nm</b>.', ans: z, unit: 'm', dp: 3,
              steps: 'z = a²/2λ = (' + a + ' × 10⁻³)² / (2 × ' + l + ' × 10⁻⁹) = ' + sci(Math.pow(a * 1e-3, 2), 3) + ' / ' + sci(2 * l * 1e-9, 3) + ' = <b>' + fm(z, 3) + ' m</b>.' }; } },
          { name: 'Grating: wavelength', gen: function (R) { var N = R.pick([2000, 2500, 3000, 4000, 4500, 5000, 6000]), m = R.int(1, 2), l0 = R.pick([420, 450, 486, 500, 546, 577, 589, 600, 656]); if (N * 100 * m * l0 * 1e-9 > 0.95) m = 1;
            var th = Math.round(asind(N * 100 * m * l0 * 1e-9) * 10) / 10, lam = sind(th) / (N * 100 * m) * 1e9;
            return { q: 'A grating with <b>' + N + ' lines per cm</b> gives the <b>' + (m === 1 ? 'first' : 'second') + '-order</b> maximum at <b>' + th + '°</b> for light falling normally. Find the wavelength in nm.', ans: lam, unit: 'nm', dp: 1,
              steps: 'N = ' + N + ' per cm = ' + sci(N * 100, 3) + ' per m.<br>sin θ = Nmλ, so λ = sin θ / (Nm) = sin ' + th + '° / (' + sci(N * 100, 3) + ' × ' + m + ') = ' + fm(sind(th), 4) + ' / ' + sci(N * 100 * m, 3) + ' = <b>' + fm(lam, 1) + ' nm</b>.' }; } },
          { name: 'Grating: angle of an order', gen: function (R) { var N = R.pick([2000, 3000, 4000, 5000, 6000]), l = R.pick([400, 450, 500, 550, 600, 650, 700]), m = R.int(1, 3); while (m > 1 && N * 100 * m * l * 1e-9 > 0.95) m--;
            var s = N * 100 * m * l * 1e-9, th = asind(s);
            return { q: 'Light of wavelength <b>' + l + ' nm</b> falls normally on a grating with <b>' + N + ' lines per cm</b>. Find the angle of the order m = <b>' + m + '</b>.', ans: th, unit: '°', dp: 2,
              steps: 'sin θ = Nmλ = ' + sci(N * 100, 3) + ' × ' + m + ' × ' + l + ' × 10⁻⁹ = ' + fm(s, 4) + '.<br>θ = sin⁻¹(' + fm(s, 4) + ') = <b>' + fm(th, 2) + '°</b>.' }; } },
          { name: 'Highest order', gen: function (R) { var N = R.pick([2000, 2500, 3000, 4000, 5000, 6000, 8000]), l = R.pick([400, 450, 500, 550, 589, 600, 650, 700]), x = 1 / (N * 100 * l * 1e-9), mx = Math.abs(x - Math.round(x)) < 1e-9 ? Math.round(x) - 1 : Math.floor(x);
            return { q: 'A grating has <b>' + N + ' lines per cm</b>. Find the highest order of the spectrum that can be seen with light of wavelength <b>' + l + ' nm</b>.', ans: mx, unit: '', dp: 0, tol: 0.001,
              steps: 'sin θ cannot be more than 1, so m ≤ 1/(Nλ) = 1 / (' + sci(N * 100, 3) + ' × ' + l + ' × 10⁻⁹) = ' + fm(x, 3) + '.<br>' + (Math.abs(x - Math.round(x)) < 1e-9 ? 'That order would be at exactly 90°, along the grating, and is not seen, so the highest order is <b>' + mx + '</b>.' : 'The highest whole number below this is <b>' + mx + '</b>.') }; } },
          { name: 'Resolution of a telescope', gen: function (R) { var a = R.pick([0.1, 0.2, 0.25, 0.5, 1, 2.3, 5]), l = R.pick([400, 500, 550, 589, 600]), th = 1.22 * l * 1e-9 / a * 1e6;
            return { q: 'A telescope has an objective of diameter <b>' + a + ' m</b>. Find its angular resolution for light of wavelength <b>' + l + ' nm</b>, in microradian (μrad).', ans: th, unit: 'μrad', dp: 3,
              steps: 'θ = 1.22λ/a = 1.22 × ' + l + ' × 10⁻⁹ / ' + a + ' = ' + sci(th * 1e-6, 3) + ' rad = <b>' + fm(th, 3) + ' μrad</b>.' }; } }
        ]
      },
      {
        id: 'pcalc', icon: '🕶️', title: 'Polarisation and optical instruments calculator', desc: 'New numbers each time: Malus’ law, two and three polaroids, Brewster’s angle, microscopes, the telescope and the lenses for eye defects.', type: 'calc',
        gens: [
          { name: 'Malus’ law', gen: function (R) { var I = R.pick([4, 8, 10, 12, 16, 20, 24, 40]), t = R.pick([15, 30, 37, 45, 53, 60, 75]), Io = I * Math.pow(cosd(t), 2);
            return { q: 'Plane polarised light of intensity <b>' + I + ' W m⁻²</b> falls on an analyser whose axis makes <b>' + t + '°</b> with the plane of vibration. Find the transmitted intensity.', ans: Io, unit: 'W m⁻²', dp: 3,
              steps: 'I = I₀ cos²θ = ' + I + ' × cos²' + t + '° = ' + I + ' × ' + fm(Math.pow(cosd(t), 2), 4) + ' = <b>' + fm(Io, 3) + ' W m⁻²</b>.' }; } },
          { name: 'Two or three polaroids', gen: function (R) { var I = R.pick([16, 20, 32, 40, 64, 80]), t = R.pick([30, 45, 60]), k = R.int(0, 1), out = k ? I / 2 * Math.pow(cosd(t), 2) * Math.pow(sind(t), 2) : I / 2 * Math.pow(cosd(t), 2);
            if (!k) return { q: 'Unpolarised light of intensity <b>' + I + ' W m⁻²</b> passes through two polaroids whose axes are at <b>' + t + '°</b>. Find the intensity that comes out.', ans: out, unit: 'W m⁻²', dp: 3,
              steps: 'After the first: I/2 = ' + fm(I / 2, 2) + ' W m⁻².<br>After the second: ' + fm(I / 2, 2) + ' × cos²' + t + '° = <b>' + fm(out, 3) + ' W m⁻²</b>.' };
            return { q: 'Two polaroids are crossed. A third is placed between them with its axis at <b>' + t + '°</b> to the first. Unpolarised light of intensity <b>' + I + ' W m⁻²</b> falls on the set. Find the intensity that comes out.', ans: out, unit: 'W m⁻²', dp: 3,
              steps: 'After the first: ' + fm(I / 2, 2) + ' W m⁻². After the middle: ' + fm(I / 2, 2) + ' × cos²' + t + '° = ' + fm(I / 2 * Math.pow(cosd(t), 2), 3) + ' W m⁻².<br>The last is at ' + (90 - t) + '° to the middle one: ' + fm(I / 2 * Math.pow(cosd(t), 2), 3) + ' × cos²' + (90 - t) + '° = <b>' + fm(out, 3) + ' W m⁻²</b>.' }; } },
          { name: 'Brewster’s angle', gen: function (R) { var n = R.pick([1.33, 1.4, 1.45, 1.5, 1.52, 1.6, 1.65, 1.732, 2.42]), k = R.int(0, 1), ip = atand(n);
            return { q: 'Find the polarising angle for a medium of refractive index <b>' + n + '</b>' + (k ? ', and then the angle of refraction at that angle. Give the angle of refraction.' : '.'), ans: k ? 90 - ip : ip, unit: '°', dp: 2,
              steps: 'tan iₚ = n, so iₚ = tan⁻¹(' + n + ') = ' + (k ? fm(ip, 2) + '°.<br>At this angle the reflected and refracted rays are perpendicular, so rₚ = 90° − iₚ = <b>' + fm(90 - ip, 2) + '°</b>.' : '<b>' + fm(ip, 2) + '°</b>.') }; } },
          { name: 'Refractive index from Brewster’s angle', gen: function (R) { var ip = R.pick([50, 52, 53, 54, 55, 56, 57, 58, 60, 62]), n = tand(ip);
            return { q: 'Light reflected from a transparent surface is completely plane polarised when the angle of incidence is <b>' + ip + '°</b>. Find the refractive index.', ans: n, unit: '', dp: 3,
              steps: 'n = tan iₚ = tan ' + ip + '° = <b>' + fm(n, 3) + '</b>.' }; } },
          { name: 'Simple microscope', gen: function (R) { var f = R.pick([2, 2.5, 4, 5, 6.25, 8, 10]), k = R.int(0, 1), m = k ? 1 + 25 / f : 25 / f;
            return { q: 'A simple microscope has a focal length of <b>' + f + ' cm</b>. Find its magnification in <b>' + (k ? 'near point' : 'normal') + '</b> focusing (D = 25 cm).', ans: m, unit: '', dp: 2,
              steps: (k ? 'm = 1 + D/f = 1 + 25/' + f : 'm = D/f = 25/' + f) + ' = <b>' + fm(m, 2) + '</b>.' }; } },
          { name: 'Compound microscope', gen: function (R) { var fo = R.pick([0.5, 1, 1.5, 2]), fe = R.pick([2.5, 4, 5, 6.25]), L = R.pick([10, 12, 15, 16, 18, 20]), k = R.int(0, 1), mo = L / fo, me = k ? 1 + 25 / fe : 25 / fe;
            return { q: 'A compound microscope has an objective of focal length <b>' + fo + ' cm</b>, an eyepiece of <b>' + fe + ' cm</b> and a tube length of <b>' + L + ' cm</b>. Find its magnification in <b>' + (k ? 'near point' : 'normal') + '</b> focusing.', ans: mo * me, unit: '', dp: 2,
              steps: 'mₒ = L/fₒ = ' + L + '/' + fo + ' = ' + fm(mo, 2) + '.<br>mₑ = ' + (k ? '1 + D/fₑ = 1 + 25/' + fe : 'D/fₑ = 25/' + fe) + ' = ' + fm(me, 2) + '.<br>m = mₒ mₑ = <b>' + fm(mo * me, 2) + '</b>.' }; } },
          { name: 'Astronomical telescope', gen: function (R) { var fo = R.pick([60, 80, 100, 120, 125, 150, 200]), fe = R.pick([2, 2.5, 4, 5, 8, 10]), k = R.int(0, 1);
            return { q: 'An astronomical telescope has an objective of focal length <b>' + fo + ' cm</b> and an eyepiece of <b>' + fe + ' cm</b>. Find its ' + (k ? 'length (in cm)' : 'magnification') + ' in normal adjustment.', ans: k ? fo + fe : fo / fe, unit: k ? 'cm' : '', dp: 2,
              steps: k ? 'L = fₒ + fₑ = ' + fo + ' + ' + fe + ' = <b>' + fm(fo + fe, 2) + ' cm</b>.' : 'm = fₒ/fₑ = ' + fo + '/' + fe + ' = <b>' + fm(fo / fe, 2) + '</b>.' }; } },
          { name: 'Lens for an eye defect', gen: function (R) { var k = R.int(0, 1);
            if (k) { var x = R.pick([0.5, 0.8, 1, 1.25, 2, 2.5, 4]), P = -1 / x;
              return { q: 'A myopic eye has its far point at <b>' + x + ' m</b>. Find the power of the lens that corrects it (give the sign).', ans: P, unit: 'D', dp: 2,
                steps: 'f = −x = −' + x + ' m (concave lens).<br>P = 1/f = 1/(−' + x + ') = <b>' + fm(P, 2) + ' D</b>.' }; }
            var y = R.pick([40, 50, 75, 100, 125, 150, 200]), f = y * 25 / (y - 25), Pw = 100 / f;
            return { q: 'A hypermetropic eye has its near point at <b>' + y + ' cm</b>. Find the power of the lens that lets it read at 25 cm.', ans: Pw, unit: 'D', dp: 2,
              steps: 'f = yD/(y − D) = ' + y + ' × 25 / (' + y + ' − 25) = ' + fm(f, 2) + ' cm = ' + fm(f / 100, 4) + ' m (convex lens).<br>P = 1/f = <b>+' + fm(Pw, 2) + ' D</b>.' }; } }
        ]
      },
      {
        id: 'sorter', icon: '🗂️', title: 'Interference, diffraction or polarisation?', desc: 'Sort each fact or example to the wave property it belongs to.', type: 'sort',
        cats: ['Interference', 'Diffraction', 'Polarisation'],
        items: [
          ['Colours of a soap bubble in sunlight', 0, 'Light reflected from the two surfaces of the thin film interferes.'],
          ['Equally spaced bright and dark fringes from two narrow slits', 0, 'Young’s double slit: two coherent sources from one wavefront.'],
          ['Needs coherent sources with a constant phase difference', 0, 'Without a fixed phase difference the fringes wash out.'],
          ['A broad bright central band, twice as wide as the side bands', 1, 'The single slit pattern: the central maximum lies between the first minima on either side.'],
          ['Sound is heard round a corner but light is not seen round it', 1, 'Bending is large only when the opening is comparable to the wavelength.'],
          ['Spectra from a ruled grating with thousands of lines per cm', 1, 'A grating gives sharp maxima at (a + b) sin θ = mλ.'],
          ['Airy disc limiting the detail a telescope can show', 1, 'The circular aperture diffracts light: θ = 1.22λ/a.'],
          ['Shows that light waves are transverse', 2, 'Only a transverse wave can have its vibrations restricted to one direction.'],
          ['Light through crossed polaroids goes dark', 2, 'Malus’ law with θ = 90°: I = I₀ cos²90° = 0.'],
          ['Glare from a wet road cut by special sunglasses', 2, 'Reflected light is partly polarised; a polaroid blocks it.'],
          ['Calcite crystal shows two images of a dot', 2, 'Double refraction gives O-ray and E-ray, plane polarised in perpendicular planes.'],
          ['Skylight seen at 90° to the sun is plane polarised', 2, 'Polarisation by scattering.']
        ]
      },
      {
        id: 'steps', icon: '🧪', title: 'Wavelength with a spectrometer and grating: put the steps in order', desc: 'The experiment the board asks as a 5-mark question. Tap the steps in the right order.', type: 'order',
        items: [
          'Do the preliminary adjustments: focus the eyepiece on the cross-wires, focus the telescope on a distant object, focus the collimator so the slit is sharp on the cross-wires, and level the prism table.',
          'Light the slit of the collimator with the source (for example, a sodium or mercury lamp).',
          'Place the grating on the prism table and set it normal to the parallel beam from the collimator.',
          'Turn the telescope to one side until the first-order image of the slit is on the vertical cross-wire, and note the readings.',
          'Turn the telescope to the other side to the first-order image there, and note the readings.',
          'Find the difference of the two readings: it is 2θ, so θ is half of it.',
          'Calculate λ = sin θ / (Nm) with m = 1 and N the number of lines per metre of the grating.'
        ],
        done: 'That is the experiment in order. In the exam, add a labelled diagram and the formula λ = sin θ/(Nm).'
      }
    ],
    quiz: [
      { t: 'MCQ', topic: 'huygens', q: 'The wavefront of light from a point source at a finite distance is', o: ['plane', 'cylindrical', 'spherical', 'elliptical'], a: 2, why: 'A point source sends light out equally in all directions, so points in the same phase lie on a sphere. A line source gives cylindrical and a very distant source gives plane wavefronts.' },
      { t: 'MCQ', topic: 'huygens', q: 'When light passes from air into glass, which of these stays the same?', o: ['frequency', 'wavelength', 'speed', 'direction of an oblique ray'], a: 0, why: 'The frequency is fixed by the source. Speed and wavelength both drop by the factor n, and an oblique ray bends towards the normal.' },
      { t: 'MCQ', topic: 'huygens', q: 'The phenomenon of polarisation shows that light is', o: ['a longitudinal wave', 'a transverse wave', 'a stream of particles', 'a mechanical wave in ether'], a: 1, why: 'Only a transverse wave has vibrations perpendicular to its motion that can be restricted to one direction. Interference and diffraction show that light is a wave; polarisation shows it is transverse.' },
      { t: 'MCQ', topic: 'superpose', q: 'Two coherent waves have intensities I and 9I. The ratio of maximum to minimum intensity is', o: ['2 : 1', '4 : 1', '9 : 1', '16 : 1'], a: 1, why: 'Amplitudes are in the ratio √1 : √9 = 1 : 3. Imax/Imin = (3 + 1)²/(3 − 1)² = 16/4 = 4.' },
      { t: 'MCQ', topic: 'superpose', q: 'Two separate sodium lamps cannot give a steady interference pattern because', o: ['their wavelengths are different', 'their phase difference changes randomly', 'their intensities are unequal', 'sodium light is polarised'], a: 1, why: 'Atoms emit in short random bursts, so the phase difference between two independent lamps changes millions of times a second. The sources are not coherent.' },
      { t: 'MCQ', topic: 'ydse', q: 'In Young’s experiment, the slit separation is doubled and the distance to the screen is halved. The new fringe width is', o: ['4β', 'β', 'β/2', 'β/4'], a: 3, why: 'β = λD/d. Doubling d halves β and halving D halves it again: β/4.' },
      { t: 'MCQ', topic: 'ydse', q: 'When white light is used in Young’s double slit experiment, the central fringe is', o: ['white', 'violet', 'red', 'dark'], a: 0, why: 'At the centre the path difference is zero for every wavelength, so all colours are bright together and the central fringe is white.' },
      { t: 'MCQ', topic: 'ydse', q: 'Young’s apparatus giving a fringe width β in air is immersed in a liquid of refractive index n. The fringe width becomes', o: ['nβ', 'β', 'n²β', 'β/n'], a: 3, why: 'In the liquid the wavelength is λ/n while D and d do not change, so β = λD/d becomes β/n.' },
      { t: 'MCQ', topic: 'thinfilm', q: 'The least thickness of a film of refractive index μ that looks bright in reflected light of wavelength λ at normal incidence is', o: ['λ/4μ', 'λ/2μ', 'λ/μ', '2λ/μ'], a: 0, why: 'Reflected bright: 2μd = (2n − 1)λ/2. With n = 1, 2μd = λ/2, so d = λ/4μ.' },
      { t: 'MCQ', topic: 'slit', q: 'In single slit diffraction, if the slit width equals the wavelength, the first minimum is at', o: ['0°', '30°', '60°', '90°'], a: 3, why: 'a sin θ = λ with a = λ gives sin θ = 1, θ = 90°: the central maximum spreads over the whole region.' },
      { t: 'MCQ', topic: 'slit', q: 'Fresnel’s distance for an aperture of 1 mm and light of wavelength 500 nm is', o: ['0.5 m', '1 m', '2 m', '4 m'], a: 1, why: 'z = a²/2λ = (10⁻³)²/(2 × 500 × 10⁻⁹) = 10⁻⁶/10⁻⁶ = 1 m.' },
      { t: 'MCQ', topic: 'grating', q: 'A grating has 5000 lines per cm. The highest order seen with light of wavelength 600 nm is', o: ['1', '2', '3', '4'], a: 2, why: 'm ≤ 1/(Nλ) = 1/(5 × 10⁵ × 6 × 10⁻⁷) = 3.33, so the highest order is 3.' },
      { t: 'MCQ', topic: 'grating', q: 'The resolving power of a telescope can be increased by', o: ['decreasing the diameter of the objective', 'using light of longer wavelength', 'increasing the diameter of the objective', 'using an eyepiece of longer focal length'], a: 2, why: 'The smallest resolvable angle is θ = 1.22λ/a. A larger aperture a makes θ smaller, so the resolving power (1/θ) goes up.' },
      { t: 'MCQ', topic: 'polar', q: 'Unpolarised light of intensity I₀ passes through two polaroids whose axes are at 60°. The intensity that comes out is', o: ['I₀/2', 'I₀/4', 'I₀/8', '3I₀/8'], a: 2, why: 'The first gives I₀/2. The second gives (I₀/2) cos²60° = (I₀/2)(1/4) = I₀/8.' },
      { t: 'MCQ', topic: 'polar', q: 'Which of these is NOT a use of polaroids?', o: ['liquid crystal displays', 'goggles that cut glare', 'taking 3D pictures', 'magnifying small objects'], a: 3, why: 'Polaroids are used in LCDs, anti-glare goggles and camera filters, 3D pictures, stress analysis and CD lasers. Magnifying is done by lenses.' },
      { t: 'MCQ', topic: 'brewster', q: 'The polarising angle for a medium of refractive index √3 is', o: ['30°', '45°', '60°', '90°'], a: 2, why: 'tan iₚ = n = √3, so iₚ = 60°.' },
      { t: 'MCQ', topic: 'brewster', q: 'In a Nicol prism, the ray that is totally internally reflected at the Canada balsam layer is the', o: ['ordinary ray', 'extraordinary ray', 'both rays', 'neither ray'], a: 0, why: 'The O-ray has n = 1.658, more than balsam (1.523), so it can be totally reflected. The E-ray (1.486) goes into a denser layer and passes through.' },
      { t: 'MCQ', topic: 'microscope', q: 'The magnification of a simple microscope of focal length 5 cm in normal focusing is', o: ['4', '5', '6', '25'], a: 1, why: 'Normal focusing: m = D/f = 25/5 = 5. (Near point focusing would give 1 + 5 = 6.)' },
      { t: 'MCQ', topic: 'microscope', q: 'The resolving power of a microscope can be increased by', o: ['using light of longer wavelength', 'decreasing the numerical aperture', 'using an eyepiece of larger focal length', 'using an oil-immersion objective'], a: 3, why: 'R = 2n sin β/1.22λ. Oil (larger n) raises the numerical aperture and so the resolving power.' },
      { t: 'MCQ', topic: 'telescope', q: 'An astronomical telescope has fₒ = 150 cm and fₑ = 5 cm. Its length in normal adjustment is', o: ['145 cm', '150 cm', '155 cm', '750 cm'], a: 2, why: 'L = fₒ + fₑ = 150 + 5 = 155 cm. (Its magnification is fₒ/fₑ = 30.)' },
      { t: 'AR', topic: 'superpose', as: 'Two independent light sources cannot produce a sustained interference pattern.', re: 'The phase difference between the waves from them changes randomly in very short intervals of time.', a: 0, why: 'Both are true, and the random change of phase difference is exactly why the pattern shifts too fast to be seen.' },
      { t: 'AR', topic: 'slit', as: 'Diffraction of sound is easily noticed in daily life, but diffraction of light is not.', re: 'The wavelength of sound is comparable to the size of everyday openings, while that of light is very much smaller.', a: 0, why: 'Diffraction is large only when the opening is comparable to the wavelength. Sound (about 1 m) bends round doors; light (about 500 nm) needs a very fine slit.' },
      { t: 'AR', topic: 'brewster', as: 'Sunlight scattered by air and seen at 90° to the direction of the sun is plane polarised.', re: 'Light is a longitudinal wave.', a: 2, why: 'The assertion is true (polarisation by scattering), but light is a transverse wave, so the reason is false.' },
      { t: 'AR', topic: 'polar', as: 'When an analyser is rotated through one full turn in a beam of plane polarised light, the intensity becomes zero only once.', re: 'The intensity transmitted by the analyser is I₀ cos²θ.', a: 3, why: 'cos²θ = 0 at θ = 90° and at θ = 270°, so the intensity is zero twice per turn. The assertion is false; the reason (Malus’ law) is true.' },

      { t: 'SA', m: 2, topic: 'huygens', q: 'What is a wavefront? State Huygens’ principle.', sol: '<p><b>Wavefront</b>: the locus of all points of a medium that are vibrating in the same phase. (A ray is always perpendicular to it.)</p><p><b>Huygens’ principle</b>: every point on a wavefront acts as a source of secondary wavelets, which spread out in all directions with the speed of the wave. The envelope of these wavelets in the forward direction at a later time gives the new position of the wavefront.</p>' },
      { t: 'SA', m: 2, topic: 'superpose', q: 'What are coherent sources? Why can two independent sources not be coherent?', sol: '<p>Coherent sources emit light waves of the <b>same frequency</b> (and wavelength) with a <b>constant phase difference</b> (preferably of equal amplitude and the same waveform).</p><p>In an independent source, atoms emit light in short random bursts, so the phase of the light changes randomly about 10⁸ times a second. The phase difference between two independent sources therefore keeps changing, and they cannot be coherent.</p>' },
      { t: 'SA', m: 2, topic: 'ydse', q: 'In Young’s experiment, sodium light of wavelength 589 nm is used. The slits are 0.5 mm apart and the screen is 1 m away. Find the fringe width.', sol: '<p>$\\beta = \\frac{\\lambda D}{d}$.</p><p>$\\beta = \\frac{589\\times10^{-9}\\times1}{0.5\\times10^{-3}} = 1.178\\times10^{-3}\\,\\text{m}$.</p><p>Fringe width = <b>1.18 mm</b>.</p>' },
      { t: 'SA', m: 2, topic: 'thinfilm', q: 'Why does a thin film of oil on water look coloured in sunlight?', sol: '<p>Sunlight reflected from the top surface of the oil film interferes with light reflected from its bottom surface (division of amplitude). The path difference 2μd, with the extra λ/2 at the top reflection, gives bright reflection, 2μd = (2n − 1)λ/2, only for certain wavelengths.</p><p>The thickness of the film varies from place to place, so different colours are reinforced at different places and the film looks coloured. This is <b>interference</b>, not dispersion.</p>' },
      { t: 'SA', m: 2, topic: 'slit', q: 'Distinguish between Fresnel and Fraunhofer diffraction.', sol: '<table><tr><th>Fresnel diffraction</th><th>Fraunhofer diffraction</th></tr><tr><td>Source and screen (or one of them) at finite distances from the obstacle</td><td>Source and screen effectively at infinite distances</td></tr><tr><td>Wavefront is spherical or cylindrical</td><td>Wavefront is plane</td></tr><tr><td>No lenses needed</td><td>Convex lenses are used to make the light parallel and to focus it</td></tr><tr><td>Harder to analyse</td><td>Easier to analyse</td></tr></table>' },
      { t: 'SA', m: 2, topic: 'polar', q: 'State Malus’ law. Plane polarised light of intensity I₀ falls on an analyser at 30° to the plane of vibration. What fraction comes through?', sol: '<p><b>Malus’ law</b>: when plane polarised light falls on an analyser, the intensity transmitted is proportional to the square of the cosine of the angle θ between the transmission axes of the polariser and the analyser: $I = I_0\\cos^2\\theta$.</p><p>$I = I_0\\cos^2 30^\\circ = I_0\\times\\frac{3}{4}$, so <b>three quarters (0.75)</b> of the intensity comes through.</p>' },
      { t: 'SA', m: 2, topic: 'brewster', q: 'State Brewster’s law. Find the polarising angle for water (n = 1.33).', sol: '<p><b>Brewster’s law</b>: the tangent of the polarising angle is equal to the refractive index of the reflecting medium, $\\tan i_p = n$. At this angle the reflected light is completely plane polarised and the reflected and refracted rays are at right angles.</p><p>$i_p = \\tan^{-1}(1.33) = 53.1^\\circ$.</p>' },
      { t: 'SA', m: 2, topic: 'microscope', q: 'Find the magnification of a simple microscope of focal length 2.5 cm in near point focusing and in normal focusing.', sol: '<p>Near point: $m = 1 + \\frac{D}{f} = 1 + \\frac{25}{2.5} = 11$.</p><p>Normal: $m = \\frac{D}{f} = \\frac{25}{2.5} = 10$.</p>' },
      { t: 'SA', m: 2, topic: 'telescope', q: 'Give the advantages of a reflecting telescope over a refracting telescope.', sol: '<p>1. Only one surface of the mirror has to be ground and polished, which is much easier than shaping both faces of a large lens.</p><p>2. A mirror can be supported over its whole back, so a very large mirror does not sag; a lens can be held only at its rim.</p><p>3. A mirror is much lighter than a lens of the same size.</p><p>(The light reflected by the mirror does not pass through glass, so there is also no colour fringing.)</p>' },

      { t: 'SA', m: 3, topic: 'huygens', q: 'Prove the laws of reflection using Huygens’ principle.', sol: '<p>(Draw the figure: plane mirror XY, incident wavefront AB, reflected wavefront A′B′, normals at A and B′.)</p><p>1. A plane wavefront AB falls on the mirror. When A touches the mirror, B still has to travel BB′. In that time the wavelet from A spreads back into the same medium to A′. Same speed, same time, so AA′ = BB′.</p><p>2. The tangent from B′ to this wavelet, A′B′, is the reflected wavefront. Angle of incidence i = ∠BAB′; angle of reflection r = ∠A′B′A.</p><p>3. Triangles ABB′ and B′A′A are right angled at B and A′, have a common hypotenuse AB′ and AA′ = BB′, so they are congruent. Hence ∠BAB′ = ∠A′B′A, that is <b>i = r</b>. The incident ray, the reflected ray and the normal all lie in the plane of the figure.</p>' },
      { t: 'SA', m: 3, topic: 'superpose', q: 'Two coherent waves have amplitudes 4 units and 3 units. Find (a) the ratio of maximum to minimum intensity, and (b) the resultant amplitude when the phase difference is π/2.', sol: '<p>(a) $\\frac{I_{max}}{I_{min}} = \\frac{(a_1 + a_2)^2}{(a_1 - a_2)^2} = \\frac{(4 + 3)^2}{(4 - 3)^2} = \\frac{49}{1}$, so <b>49 : 1</b>.</p><p>(b) $A = \\sqrt{a_1^2 + a_2^2 + 2a_1a_2\\cos\\varphi} = \\sqrt{16 + 9 + 2\\times4\\times3\\times\\cos 90^\\circ} = \\sqrt{25}$.</p><p>A = <b>5 units</b>.</p>' },
      { t: 'SA', m: 3, topic: 'ydse', q: 'In Young’s experiment λ = 600 nm, d = 0.3 mm and D = 1.5 m. Find the fringe width and the distance between the 2nd bright fringe on one side of the centre and the 3rd dark fringe on the other side.', sol: '<p>$\\beta = \\frac{\\lambda D}{d} = \\frac{600\\times10^{-9}\\times1.5}{0.3\\times10^{-3}} = 3\\times10^{-3}\\,\\text{m} = 3\\,\\text{mm}$.</p><p>2nd bright fringe: $y = 2\\beta = 6\\,\\text{mm}$ on one side.</p><p>3rd dark fringe: $y = \\frac{(2\\times3 - 1)\\beta}{2} = 2.5\\beta = 7.5\\,\\text{mm}$ on the other side.</p><p>They are on opposite sides, so the distance between them = 6 + 7.5 = <b>13.5 mm</b>.</p>' },
      { t: 'SA', m: 3, topic: 'slit', q: 'Discuss the first minimum of single slit diffraction for different slit widths.', sol: '<p>The first minimum is at $\\sin\\theta = \\frac{\\lambda}{a}$.</p><p>1. <b>a smaller than λ</b>: sin θ would be more than 1, so there is no minimum: light spreads in all directions and no pattern is seen.</p><p>2. <b>a = λ</b>: sin θ = 1, θ = 90°: the central maximum fills the whole space in front of the slit.</p><p>3. <b>a = 2λ</b>: sin θ = 1/2, θ = 30°: a clear diffraction pattern.</p><p>4. <b>a much larger than λ</b>: θ is very small, the minima crowd into the central region and no diffraction is seen: light travels in straight lines (ray optics).</p>' },
      { t: 'SA', m: 3, topic: 'grating', q: 'A grating with 4500 lines per cm gives the second-order maximum at 30°. Find the wavelength. What is the highest order that can be seen with this light?', sol: '<p>N = 4500 per cm = 4.5 × 10⁵ per m; m = 2.</p><p>$\\lambda = \\frac{\\sin\\theta}{Nm} = \\frac{\\sin 30^\\circ}{4.5\\times10^{5}\\times2} = \\frac{0.5}{9\\times10^{5}} = 5.56\\times10^{-7}\\,\\text{m} = 556\\,\\text{nm}$.</p><p>Highest order: $m \\le \\frac{1}{N\\lambda} = \\frac{1}{4.5\\times10^{5}\\times5.556\\times10^{-7}} = 4$. The 4th order would be at exactly 90° (along the grating) and cannot be seen, so the highest order seen is <b>3</b>.</p>' },
      { t: 'SA', m: 3, topic: 'brewster', q: 'Explain how a Nicol prism produces plane polarised light. Give two of its drawbacks.', sol: '<p>(Draw the calcite rhomb cut along its diagonal and joined with Canada balsam, showing the O-ray reflected to the side and the E-ray passing through.)</p><p>1. A calcite crystal is cut into two along a diagonal and the halves are cemented with <b>Canada balsam</b>.</p><p>2. Unpolarised light entering the crystal splits by double refraction into the O-ray and the E-ray, plane polarised in perpendicular planes. For sodium light n(O) = 1.658, n(balsam) = 1.523, n(E) = 1.486.</p><p>3. The O-ray travels from a denser to a rarer medium at the balsam and meets it at more than the critical angle, so it is <b>totally internally reflected</b> and absorbed at the blackened side. The E-ray passes through and comes out <b>plane polarised</b>.</p><p>Drawbacks (any two): high cost; the emerging beam is shifted sideways; small field of view; polarisation is not uniform over the field.</p>' },
      { t: 'SA', m: 3, topic: 'telescope', q: 'Obtain the focal length of the lens that corrects hypermetropia. The near point of a person is 50 cm; find the power of the lens that lets them read at 25 cm.', sol: '<p>The lens must form a virtual image at the near point y of an object at D = 25 cm: u = −D, v = −y.</p><p>$\\frac{1}{f} = \\frac{1}{v} - \\frac{1}{u} = -\\frac{1}{y} + \\frac{1}{D} = \\frac{y - D}{yD}$, so $f = \\frac{yD}{y - D}$ (positive: convex lens).</p><p>Here $f = \\frac{50\\times25}{50 - 25} = 50\\,\\text{cm} = 0.5\\,\\text{m}$.</p><p>$P = \\frac{1}{f} = \\frac{1}{0.5} = +2\\,\\text{D}$ (convex lens).</p>' },
      { t: 'SA', m: 3, topic: 'microscope', q: 'A compound microscope has an objective of focal length 2 cm, an eyepiece of 5 cm and a tube length of 16 cm. Find its magnification in normal focusing and in near point focusing.', sol: '<p>$m_o = \\frac{L}{f_o} = \\frac{16}{2} = 8$.</p><p>Normal focusing: $m_e = \\frac{D}{f_e} = \\frac{25}{5} = 5$, so $m = 8\\times5 = 40$.</p><p>Near point focusing: $m_e = 1 + \\frac{D}{f_e} = 6$, so $m = 8\\times6 = 48$.</p>' },

      { t: 'SA', m: 5, topic: 'huygens', q: 'Prove the laws of refraction using Huygens’ principle. Show that the wavelengths in the two media are in the inverse ratio of their refractive indices.', sol: '<p>(Draw the figure: surface separating medium 1 (speed v₁) and medium 2 (speed v₂), incident wavefront AB, wavelet from A of radius AA′, refracted wavefront A′B′, normals at A and B′, angles i and r.)</p><p>1. A plane wavefront AB meets the surface. When A touches it, B still has to travel BB′ in medium 1.</p><p>2. In the same time t, the wavelet from A travels AA′ in medium 2: $t = \\frac{BB′}{v_1} = \\frac{AA′}{v_2}$, so $\\frac{BB′}{AA′} = \\frac{v_1}{v_2}$.</p><p>3. The tangent from B′ to the wavelet is the refracted wavefront A′B′. Angle of incidence i = ∠BAB′, angle of refraction r = ∠A′B′A.</p><p>4. In right triangle ABB′, $\\sin i = \\frac{BB′}{AB′}$; in right triangle AA′B′, $\\sin r = \\frac{AA′}{AB′}$.</p><p>5. $\\frac{\\sin i}{\\sin r} = \\frac{BB′}{AA′} = \\frac{v_1}{v_2}$. With $n = \\frac{c}{v}$, $\\frac{v_1}{v_2} = \\frac{n_2}{n_1}$, so $\\frac{\\sin i}{\\sin r} = \\frac{n_2}{n_1}$, or $n_1\\sin i = n_2\\sin r$ (Snell’s law). The incident ray, refracted ray and normal lie in one plane.</p><p>6. The frequency ν does not change at the boundary. $v = \\nu\\lambda$, so $\\frac{\\lambda_1}{\\lambda_2} = \\frac{v_1}{v_2} = \\frac{n_2}{n_1}$: the wavelengths are in the inverse ratio of the refractive indices.</p>' },
      { t: 'SA', m: 5, topic: 'superpose', q: 'Obtain an expression for the resultant intensity when two coherent waves superpose. Deduce the conditions for maximum and minimum intensity.', sol: '<p>1. Waves at P: $y_1 = a_1\\sin\\omega t$, $y_2 = a_2\\sin(\\omega t + \\varphi)$.</p><p>2. $y = y_1 + y_2 = (a_1 + a_2\\cos\\varphi)\\sin\\omega t + a_2\\sin\\varphi\\cos\\omega t$.</p><p>3. Let $a_1 + a_2\\cos\\varphi = A\\cos\\theta$ and $a_2\\sin\\varphi = A\\sin\\theta$. Then $y = A\\sin(\\omega t + \\theta)$.</p><p>4. Squaring and adding: $A^2 = a_1^2 + a_2^2 + 2a_1a_2\\cos\\varphi$; $\\tan\\theta = \\frac{a_2\\sin\\varphi}{a_1 + a_2\\cos\\varphi}$.</p><p>5. Since $I \\propto A^2$: $I = I_1 + I_2 + 2\\sqrt{I_1I_2}\\cos\\varphi$.</p><p>6. <b>Maximum</b>: cos φ = 1, φ = 0, 2π, 4π… (path difference nλ): $I_{max} = (\\sqrt{I_1} + \\sqrt{I_2})^2$, amplitude $a_1 + a_2$ (constructive).</p><p>7. <b>Minimum</b>: cos φ = −1, φ = π, 3π… (path difference (2n − 1)λ/2): $I_{min} = (\\sqrt{I_1} - \\sqrt{I_2})^2$, amplitude $|a_1 - a_2|$ (destructive).</p><p>8. Equal amplitudes: $I = 4I_0\\cos^2\\frac{\\varphi}{2}$, so $I_{max} = 4I_0$ and $I_{min} = 0$.</p>' },
      { t: 'SA', m: 5, topic: 'ydse', q: 'Describe Young’s double slit experiment and obtain an expression for the fringe width.', sol: '<p>(Draw the figure: source S, slits S₁ and S₂ a distance d apart with midpoint C, screen at distance D, centre O, point P at height y, perpendicular S₁M on S₂P, angle θ.)</p><p>1. Light from a narrow slit S falls on two slits S₁ and S₂, which act as coherent sources (division of wavefront). Interference fringes are seen on a screen at distance D.</p><p>2. Path difference at P: $\\delta = S_2P - S_1P = S_2P - MP = S_2M$.</p><p>3. ∠S₂S₁M = ∠OCP = θ, so $\\delta = d\\sin\\theta$.</p><p>4. θ is small: $\\sin\\theta \\approx \\tan\\theta = \\frac{y}{D}$, so $\\delta = \\frac{dy}{D}$.</p><p>5. Bright fringes: $\\frac{dy}{D} = n\\lambda$, $y_n = \\frac{n\\lambda D}{d}$, n = 0, 1, 2… (n = 0 is the central bright fringe at O).</p><p>6. Dark fringes: $\\frac{dy}{D} = \\frac{(2n - 1)\\lambda}{2}$, $y_n = \\frac{(2n - 1)\\lambda D}{2d}$, n = 1, 2, 3…</p><p>7. Fringe width: $\\beta = y_{n+1} - y_n = \\frac{\\lambda D}{d}$ for bright fringes, and the same for dark fringes. So the fringes are equally spaced; β increases with λ and D and decreases with d.</p>' },
      { t: 'SA', m: 5, topic: 'slit', q: 'Discuss diffraction at a single slit and obtain the conditions for the minima and the maxima.', sol: '<p>(Draw the figure: plane wavefront on slit AB of width a with centre C, light diffracted at θ focused at P on a screen, centre O.)</p><p>1. Every point of the wavefront in the slit sends secondary wavelets. At O all arrive in phase: <b>central maximum</b>.</p><p>2. <b>First minimum</b>: divide the slit into two halves AC and CB. Corresponding points are a/2 apart; their path difference at P is $\\frac{a}{2}\\sin\\theta$. If this equals λ/2, every pair cancels: $a\\sin\\theta = \\lambda$.</p><p>3. Dividing into 4 parts: $\\frac{a}{4}\\sin\\theta = \\frac{\\lambda}{2}$, so $a\\sin\\theta = 2\\lambda$; into 6 parts: $a\\sin\\theta = 3\\lambda$.</p><p>4. In general (2n parts): <b>minima at $a\\sin\\theta = n\\lambda$</b>, n = 1, 2, 3…</p><p>5. <b>Maxima</b>: divide the slit into an odd number of parts. With 3 parts, two cancel and one remains: bright at $a\\sin\\theta = \\frac{3\\lambda}{2}$; with 5 parts, $\\frac{5\\lambda}{2}$, and so on.</p><p>6. In general, secondary maxima at $a\\sin\\theta = \\frac{(2n + 1)\\lambda}{2}$, n = 1, 2, 3… Their intensity falls off quickly because a smaller part of the slit remains uncancelled.</p><p>7. The central maximum, between the first minima at sin θ = ±λ/a, is the brightest and is twice as wide as the secondary maxima.</p>' },
      { t: 'SA', m: 5, topic: 'grating', q: 'Explain how the wavelength of a monochromatic light can be found using a diffraction grating and a spectrometer.', sol: '<p>(Draw the figure: collimator, grating on the prism table normal to the beam, telescope in the two first-order positions on either side of the direct ray, angle 2θ between them.)</p><p>1. <b>Preliminary adjustments</b>: focus the eyepiece on the cross-wires; focus the telescope on a distant object; light the collimator slit and focus it sharply on the cross-wires; level the prism table with a spirit level.</p><p>2. Place the plane transmission grating on the prism table so that the parallel beam from the collimator falls on it <b>normally</b>.</p><p>3. The diffracted images of the slit are seen on either side of the direct image. Turn the telescope to the <b>first-order</b> image on the left, set it on the vertical cross-wire and note the readings of both verniers.</p><p>4. Turn the telescope to the first-order image on the right and note the readings again.</p><p>5. The difference of the two readings is 2θ, the angle between the two first-order images; θ is half of it.</p><p>6. Grating equation: $(a + b)\\sin\\theta = m\\lambda$, or $\\sin\\theta = Nm\\lambda$. With m = 1, $\\lambda = \\frac{\\sin\\theta}{N}$, where N is the number of lines per metre (marked on the grating).</p><p>7. Repeating for the second order (m = 2) and averaging improves the result.</p>' },
      { t: 'SA', m: 5, topic: 'polar', q: 'What is plane polarised light? State and obtain Malus’ law. Unpolarised light of intensity 40 W m⁻² falls on two crossed polaroids with a third between them at 45° to the first. Find the intensity that comes out.', sol: '<p><b>Plane polarised light</b>: light whose vibrations are confined to one direction, perpendicular to the direction of travel.</p><p><b>Malus’ law</b>: the intensity of light transmitted by the analyser is proportional to the square of the cosine of the angle between the transmission axes of the polariser and the analyser.</p><p>Proof: 1. Let the light from the polariser have amplitude a and intensity I₀, and let θ be the angle between the axes. 2. Resolve a into $a\\cos\\theta$ (along the analyser’s axis) and $a\\sin\\theta$ (perpendicular). 3. Only $a\\cos\\theta$ passes. 4. $I = k(a\\cos\\theta)^2 = ka^2\\cos^2\\theta$, and $I_0 = ka^2$, so $I = I_0\\cos^2\\theta$. 5. θ = 0: I = I₀; θ = 90°: I = 0.</p><p>Problem: after the first polaroid, $\\frac{40}{2} = 20\\,\\text{W m}^{-2}$. After the middle (45°): $20\\cos^2 45^\\circ = 10\\,\\text{W m}^{-2}$. The last is at 45° to the middle: $10\\cos^2 45^\\circ = 5\\,\\text{W m}^{-2}$.</p><p>Intensity out = <b>5 W m⁻²</b>.</p>' },
      { t: 'SA', m: 5, topic: 'microscope', q: 'Explain the compound microscope with a ray diagram and obtain expressions for its magnification in near point and normal focusing.', sol: '<p>(Draw the figure: objective and eyepiece on a common axis; object just beyond the focus of the objective; real, inverted, magnified intermediate image near the focus of the eyepiece; final virtual image at 25 cm or at infinity; tube length L between the focal points.)</p><p>1. The <b>objective</b> (short focal length fₒ) forms a real, inverted, magnified image h′ of the object h. The <b>eyepiece</b> (focal length fₑ) acts as a simple microscope on this image.</p><p>2. A ray from the top of the object parallel to the axis passes through the focus of the objective and reaches the top of the image, a distance L (the tube length) beyond that focus. Similar triangles give $\\tan\\theta = \\frac{h}{f_o} = \\frac{h\\prime}{L}$.</p><p>3. Magnification of the objective: $m_o = \\frac{h\\prime}{h} = \\frac{L}{f_o}$.</p><p>4. Eyepiece, near point focusing: $m_e = 1 + \\frac{D}{f_e}$; normal focusing: $m_e = \\frac{D}{f_e}$.</p><p>5. Total magnification $m = m_o m_e$:</p><p>near point: $m = \\frac{L}{f_o}\\left(1 + \\frac{D}{f_e}\\right)$; normal: $m = \\frac{L}{f_o}\\cdot\\frac{D}{f_e}$.</p><p>6. For high magnification both fₒ and fₑ are small. The final image is inverted with respect to the object.</p>' }
    ],
    cards: [
      ['Wavefront', 'Locus of points vibrating in the same phase. Point source: spherical; line source: cylindrical; source at infinity: plane.'],
      ['Huygens’ principle', 'Every point on a wavefront sends secondary wavelets; their forward envelope is the new wavefront.'],
      ['What stays the same at a boundary?', 'Frequency. Speed and wavelength change: λ₁/λ₂ = n₂/n₁.'],
      ['Resultant intensity', 'I = I₁ + I₂ + 2√(I₁I₂) cos φ; for equal waves I = 4I₀ cos²(φ/2).'],
      ['Phase and path difference', 'φ = (2π/λ)δ. Bright δ = nλ; dark δ = (2n − 1)λ/2.'],
      ['Coherent sources', 'Same frequency, constant phase difference. Made by division of wavefront, division of amplitude, or a source and its image.'],
      ['Fringe width', 'β = λD/d; in a liquid β/n.'],
      ['White light in Young’s experiment', 'Central fringe white, coloured fringes on each side, violet nearer the centre.'],
      ['Thin film, reflected light', 'Bright 2μd = (2n − 1)λ/2, dark 2μd = nλ (extra λ/2 at the top). Transmitted: the reverse.'],
      ['Single slit minima', 'a sin θ = nλ. First minimum special cases: a = λ gives 90°, a = 2λ gives 30°.'],
      ['Fresnel’s distance', 'z = a²/2λ: up to it, ray optics; beyond it, wave optics.'],
      ['Grating equation', '(a + b) sin θ = mλ, or sin θ = Nmλ (N lines per metre).'],
      ['Rayleigh’s criterion', 'Just resolved when the central maximum of one image falls on the first minimum of the other. θ = 1.22λ/a.'],
      ['Malus’ law', 'I = I₀ cos²θ. Unpolarised light through the first polaroid: I/2.'],
      ['Brewster’s law', 'tan iₚ = n; reflected and refracted rays at 90°; reflected light plane polarised.'],
      ['Nicol prism', 'Calcite plus Canada balsam: the O-ray (1.658) is totally reflected, the E-ray (1.486) comes out plane polarised.'],
      ['Uniaxial and biaxial crystals', 'Uniaxial (one optic axis): calcite, quartz, ice, tourmaline. Biaxial: mica, topaz, selenite, aragonite.'],
      ['Simple microscope', 'Near point m = 1 + D/f; normal m = D/f; D = 25 cm.'],
      ['Resolving power of a microscope', 'R = 2NA/1.22λ, NA = n sin β; oil immersion helps.'],
      ['Compound microscope', 'm = (L/fₒ)(1 + D/fₑ) at the near point, (L/fₒ)(D/fₑ) in normal focusing.'],
      ['Astronomical telescope', 'm = fₒ/fₑ, length fₒ + fₑ in normal adjustment; terrestrial adds an erecting lens.'],
      ['Eye defects', 'Myopia: concave, f = −x. Hypermetropia: convex, f = yD/(y − D). Astigmatism: cylindrical lens.']
    ],
    exam: {
      intro: 'Wave optics is one of the heaviest units of Volume 2. It gives one-mark questions on formulas and ratios, short numericals on β, gratings, Malus and Brewster, and long derivations: Huygens proofs, fringe width, single slit, Malus, Brewster and the microscope.',
      steps: [
        'Learn the derivations with their diagrams first: Huygens reflection and refraction, resultant intensity, fringe width, single slit, grating, Malus’ law, Brewster’s law, simple and compound microscope, telescope.',
        'For every numerical write the formula, then the substitution in SI units, then the answer with its unit. Convert nm, mm and lines per cm before you substitute.',
        'Keep the three wave properties apart: interference (two coherent sources), diffraction (one wavefront, bending), polarisation (transverse nature).',
        'Learn the special values: a = λ and a = 2λ for the first minimum, Brewster angle of glass and water, Nicol prism indices, D = 25 cm.',
        'Finish with the instruments: the two focusings of the simple microscope, the compound microscope, the telescope and the eye-defect lenses with their signs.'
      ],
      present: [
        'Draw a neat, labelled diagram for every derivation: S₁, S₂, C, O, P, M for Young; A, B, C, θ for the single slit; A, B, A′, B′ and i, r for Huygens.',
        'Number the steps of a derivation and box the final result.',
        'In ratio problems, show the square roots that turn intensities into amplitudes.',
        'State any approximation you use: θ small so sin θ ≈ tan θ ≈ θ, or u ≈ f in the microscope.'
      ],
      traps: [
        'Single slit a sin θ = nλ gives minima; a grating (a + b) sin θ = mλ gives maxima.',
        'In reflected light from a thin film the bright and dark conditions are swapped by the extra λ/2.',
        'The first polaroid halves unpolarised light; Malus’ law starts from the second.',
        'In a liquid the fringe width becomes β/n, smaller, not larger.',
        'Near point magnification is 1 + D/f, normal focusing D/f: read which one the question asks.',
        'For the highest order of a grating, an order that comes out exactly at 90° is not seen.'
      ],
      plan: [
        ['Day 1', 'Theories, Huygens proofs, superposition, coherent sources and Young’s experiment with all its numericals.'],
        ['Day 2', 'Thin films, single slit, Fresnel’s distance, grating and the spectrometer experiment, resolution.'],
        ['Day 3', 'Polarisation: polaroids, Malus, Brewster, pile of plates, double refraction, Nicol prism, scattering.'],
        ['Day 4', 'Microscopes, telescopes, spectrometer, eye defects; then the full practice set and the memory cards.']
      ]
    }
  };
})();
