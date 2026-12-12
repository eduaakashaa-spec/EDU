/* Chemistry Studio (TN Class 12), Unit 6: Solid State (Volume 1). Data for tnchemistry12_core.js. */
(function () {
  'use strict';
  var SUP = { '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹', '-': '⁻' };
  function fm(x, d) { var p = Math.pow(10, d == null ? 2 : d), v = Math.round(x * p) / p; if (v === 0) v = 0; return String(v).replace('-', '−'); }
  function sup(n) { return String(n).split('').map(function (c) { return SUP[c] || c; }).join(''); }
  function sci(x, d) { if (x === 0) return '0'; var e = Math.floor(Math.log(Math.abs(x)) / Math.LN10), m = x / Math.pow(10, e); if (Math.abs(+m.toFixed(d == null ? 2 : d)) >= 10) { m /= 10; e += 1; } return e === 0 ? fm(m, d == null ? 2 : d) : fm(m, d == null ? 2 : d) + ' × 10' + sup(e); }
  var NA = 6.022e23, RT2 = Math.SQRT2, RT3 = Math.sqrt(3);
  var CELL = { sc: { n: 1, name: 'simple cubic', short: 'sc' }, bcc: { n: 2, name: 'body-centred cubic', short: 'bcc' }, fcc: { n: 4, name: 'face-centred cubic', short: 'fcc' } };
  function rOf(type, a) { return type === 'sc' ? a / 2 : type === 'bcc' ? RT3 * a / 4 : RT2 * a / 4; }
  function aOf(type, r) { return type === 'sc' ? 2 * r : type === 'bcc' ? 4 * r / RT3 : 2 * RT2 * r; }
  var RFORM = { sc: '$r = \\frac{a}{2}$', bcc: '$r = \\frac{\\sqrt{3}}{4}a$', fcc: '$r = \\frac{\\sqrt{2}}{4}a = \\frac{a}{2\\sqrt{2}}$' };
  var AFORM = { sc: '$a = 2r$', bcc: '$a = \\frac{4r}{\\sqrt{3}}$', fcc: '$a = 2\\sqrt{2}\\,r$' };
  var PE = { sc: Math.PI / 6, bcc: RT3 * Math.PI / 8, fcc: Math.PI / (3 * RT2) };
  var PEFORM = { sc: '$\\frac{\\pi}{6}$', bcc: '$\\frac{\\sqrt{3}\\pi}{8}$', fcc: '$\\frac{\\sqrt{2}\\pi}{6} = \\frac{\\pi}{3\\sqrt{2}}$' };

  /* drawing helpers (brand palette) */
  var INK = '#071A44', NAVY = '#0E3A8A', OR = '#FF6B0A', MUT = '#5A6278', GRN = '#1F8B5C', RED = '#C23A3A', HAIR = '#E8DFC8';
  var LNAVY = '#C9D6EE', LOR = '#FFD9BF', LGRN = '#CDEBDD';
  var F = 'font-family="Plus Jakarta Sans, sans-serif"';
  function frame(w, h) { return '<svg viewBox="0 0 ' + w + ' ' + h + '" xmlns="http://www.w3.org/2000/svg" ' + F + ' font-size="12"><rect x="1" y="1" width="' + (w - 2) + '" height="' + (h - 2) + '" rx="12" fill="#FFFDF7" stroke="' + HAIR + '"/>'; }
  function ln(x1, y1, x2, y2, c, w, dash) { return '<line x1="' + (+x1).toFixed(1) + '" y1="' + (+y1).toFixed(1) + '" x2="' + (+x2).toFixed(1) + '" y2="' + (+y2).toFixed(1) + '" stroke="' + (c || INK) + '" stroke-width="' + (w || 2) + '"' + (dash ? ' stroke-dasharray="' + dash + '"' : '') + '/>'; }
  function tx(x, y, s, o) { o = o || {}; return '<text x="' + (+x).toFixed(1) + '" y="' + (+y).toFixed(1) + '"' + (o.mid ? ' text-anchor="middle"' : '') + (o.end ? ' text-anchor="end"' : '') + (o.b ? ' font-weight="700"' : '') + (o.i ? ' font-style="italic"' : '') + ' fill="' + (o.c || INK) + '"' + (o.fs ? ' font-size="' + o.fs + '"' : '') + '>' + s + '</text>'; }
  function circ(x, y, r, fill, stroke, extra) { return '<circle cx="' + (+x).toFixed(1) + '" cy="' + (+y).toFixed(1) + '" r="' + (+r).toFixed(1) + '" fill="' + (fill || 'none') + '" stroke="' + (stroke || 'none') + '" stroke-width="1.6"' + (extra || '') + '/>'; }
  function arr(x1, y1, x2, y2, c, w) {
    var a = Math.atan2(y2 - y1, x2 - x1), h = 8, p1 = (x2 - h * Math.cos(a - 0.45)).toFixed(1) + ',' + (y2 - h * Math.sin(a - 0.45)).toFixed(1), p2 = (x2 - h * Math.cos(a + 0.45)).toFixed(1) + ',' + (y2 - h * Math.sin(a + 0.45)).toFixed(1);
    return ln(x1, y1, x2, y2, c, w) + '<polygon points="' + x2.toFixed(1) + ',' + y2.toFixed(1) + ' ' + p1 + ' ' + p2 + '" fill="' + (c || INK) + '"/>';
  }
  function nz(k) { var s = Math.sin(k * 12.9898) * 43758.5453; return s - Math.floor(s) - 0.5; }   /* fixed pseudo-random numbers for the glass sketch */

  /* oblique drawing of a unit cube: x to the right, y into the page (drawn up and to the right), z up */
  function cube(ox, oy, S, atoms) {
    var P = function (x, y, z) { return [ox + S * x + 0.42 * S * y, oy - S * z - 0.30 * S * y]; };
    var s = '', C = [], k;
    for (k = 0; k < 8; k++) C.push([k & 1, (k >> 1) & 1, (k >> 2) & 1]);
    C.forEach(function (p, i) { C.forEach(function (q, j) {
      if (j <= i) return; var d = Math.abs(p[0] - q[0]) + Math.abs(p[1] - q[1]) + Math.abs(p[2] - q[2]); if (d !== 1) return;
      var hid = (p[0] === 0 && p[1] === 1 && p[2] === 0) || (q[0] === 0 && q[1] === 1 && q[2] === 0);
      var A = P(p[0], p[1], p[2]), B = P(q[0], q[1], q[2]); s += ln(A[0], A[1], B[0], B[1], hid ? MUT : INK, hid ? 1.2 : 1.6, hid ? '5 4' : null);
    }); });
    atoms.slice().sort(function (u, v) { return v[1] - u[1] || u[0] - v[0]; }).forEach(function (t) {
      var Q = P(t[0], t[1], t[2]); s += circ(Q[0], Q[1], t[3], t[4], t[5], t[6] ? ' fill-opacity="' + t[6] + '" stroke-opacity="' + t[6] + '"' : '');
    });
    return s;
  }
  var CORN = []; (function () { for (var k = 0; k < 8; k++) CORN.push([k & 1, (k >> 1) & 1, (k >> 2) & 1]); })();
  var FACE = [[0.5, 0.5, 0], [0.5, 0.5, 1], [0.5, 0, 0.5], [0.5, 1, 0.5], [0, 0.5, 0.5], [1, 0.5, 0.5]];
  var EDGE = [[0.5, 0, 0], [0.5, 1, 0], [0.5, 0, 1], [0.5, 1, 1], [0, 0.5, 0], [1, 0.5, 0], [0, 0.5, 1], [1, 0.5, 1], [0, 0, 0.5], [1, 0, 0.5], [0, 1, 0.5], [1, 1, 0.5]];
  function hiddenFace(p) { return (p[2] === 0 && p[0] === 0.5 && p[1] === 0.5) || (p[1] === 1) || (p[0] === 0 && p[2] === 0.5); }

  /* 1. crystalline and amorphous silica, in two dimensions */
  var FIG_AMOR = (function () {
    var s = frame(560, 270), L = 22, a1 = [RT3 * L, 0], a2 = [RT3 * L / 2, 1.5 * L];
    function net(ox, oy, x0, x1, amp, seed) {
      var A = {}, B = {}, out = '', i, j, key;
      for (i = -4; i <= 9; i++) for (j = 0; j <= 4; j++) {
        key = i + ',' + j;
        A[key] = [ox + i * a1[0] + j * a2[0] + amp * nz(seed + i * 31 + j * 7), oy + j * a2[1] + amp * nz(seed + i * 17 + j * 53 + 5)];
        B[key] = [ox + i * a1[0] + j * a2[0] + amp * nz(seed + i * 13 + j * 29 + 11), oy + j * a2[1] + L + amp * nz(seed + i * 37 + j * 41 + 3)];
      }
      var inb = function (p) { return p && p[0] > x0 && p[0] < x1 && p[1] > 42 && p[1] < 205; };
      var bonds = [];
      for (i = -4; i <= 9; i++) for (j = 0; j <= 4; j++) {
        var p = A[i + ',' + j];
        [B[i + ',' + j], B[i + ',' + (j - 1)], B[(i + 1) + ',' + (j - 1)]].forEach(function (q) { if (inb(p) && inb(q)) bonds.push([p, q]); });
      }
      bonds.forEach(function (b) { out += ln(b[0][0], b[0][1], b[1][0], b[1][1], MUT, 1.3); });
      bonds.forEach(function (b) { out += circ((b[0][0] + b[1][0]) / 2, (b[0][1] + b[1][1]) / 2, 3.6, OR, 'none'); });
      [A, B].forEach(function (M) { Object.keys(M).forEach(function (k) { if (inb(M[k])) out += circ(M[k][0], M[k][1], 5.5, NAVY, 'none'); }); });
      return out;
    }
    s += tx(145, 28, 'Crystalline: quartz', { mid: 1, b: 1, c: NAVY, fs: 13 }) + tx(415, 28, 'Amorphous: quartz glass', { mid: 1, b: 1, c: NAVY, fs: 13 });
    s += net(-40, 52, 22, 268, 0, 0) + net(230, 52, 292, 538, 9, 4);
    s += ln(280, 40, 280, 210, HAIR, 1.5);
    s += tx(145, 228, 'same pattern repeats everywhere:', { mid: 1, c: MUT, fs: 11 }) + tx(145, 243, 'long-range order', { mid: 1, b: 1, c: GRN });
    s += tx(415, 228, 'each Si still has its O neighbours,', { mid: 1, c: MUT, fs: 11 }) + tx(415, 243, 'but no repeat: short-range order only', { mid: 1, b: 1, c: RED });
    s += circ(170, 259, 5, NAVY, 'none') + tx(180, 263, 'Si', { fs: 11 }) + circ(215, 259, 3.6, OR, 'none') + tx(225, 263, 'O (2-D sketch: each Si drawn with three O)', { fs: 11, c: MUT });
    return s + '</svg>';
  })();

  /* 2. unit cell parameters */
  var FIG_PARAM = (function () {
    var s = frame(560, 300), O = [70, 245], A = [170, 0], B = [78, -58], C = [28, -150];
    var P = function (i, j, k) { return [O[0] + i * A[0] + j * B[0] + k * C[0], O[1] + i * A[1] + j * B[1] + k * C[1]]; };
    var pts = [], k;
    for (k = 0; k < 8; k++) pts.push([k & 1, (k >> 1) & 1, (k >> 2) & 1]);
    pts.forEach(function (p, i) { pts.forEach(function (q, j) {
      if (j <= i) return; if (Math.abs(p[0] - q[0]) + Math.abs(p[1] - q[1]) + Math.abs(p[2] - q[2]) !== 1) return;
      var hid = (p[0] === 0 && p[1] === 1 && p[2] === 0) || (q[0] === 0 && q[1] === 1 && q[2] === 0);
      var X = P(p[0], p[1], p[2]), Y = P(q[0], q[1], q[2]); s += ln(X[0], X[1], Y[0], Y[1], hid ? MUT : INK, hid ? 1.3 : 2, hid ? '5 4' : null);
    }); });
    pts.forEach(function (p) { var X = P(p[0], p[1], p[2]); s += circ(X[0], X[1], 5.5, NAVY, 'none'); });
    s += arr(O[0], O[1], O[0] + A[0] * 0.55, O[1], OR, 2.5) + arr(O[0], O[1], O[0] + C[0] * 0.55, O[1] + C[1] * 0.55, OR, 2.5) + arr(O[0], O[1], O[0] + B[0] * 0.75, O[1] + B[1] * 0.75, OR, 2.5);
    s += tx(O[0] + A[0] * 0.5, O[1] + 22, 'a', { mid: 1, b: 1, i: 1, c: OR, fs: 14 }) + tx(O[0] + C[0] * 0.5 - 16, O[1] + C[1] * 0.5, 'c', { mid: 1, b: 1, i: 1, c: OR, fs: 14 }) + tx(O[0] + B[0] * 0.75 + 4, O[1] + B[1] * 0.75 - 8, 'b', { mid: 1, b: 1, i: 1, c: OR, fs: 14 });
    s += tx(372, 60, 'Unit cell parameters', { b: 1, c: NAVY, fs: 13 }) + tx(372, 84, 'edges: a, b, c', { fs: 12 }) + tx(372, 108, 'α: angle between b and c', { fs: 12 }) + tx(372, 128, 'β: angle between a and c', { fs: 12 }) + tx(372, 148, 'γ: angle between a and b', { fs: 12 }) + tx(372, 176, 'dots: lattice points', { c: MUT, fs: 11 });
    s += tx(280, 285, 'These six parameters fix the size and shape of a unit cell.', { mid: 1, c: MUT, fs: 11 });
    return s + '</svg>';
  })();

  /* 3. the three cubic cells */
  var FIG_CUBIC = (function () {
    var s = frame(640, 290), S = 118, oy = 212;
    var cornerA = CORN.map(function (p) { return [p[0], p[1], p[2], 10, LNAVY, NAVY]; });
    s += cube(30, oy, S, cornerA);
    s += cube(240, oy, S, cornerA.concat([[0.5, 0.5, 0.5, 11, OR, '#B84A00']]));
    s += cube(450, oy, S, cornerA.concat(FACE.map(function (p) { return [p[0], p[1], p[2], 10, OR, '#B84A00', hiddenFace(p) ? 0.45 : 0]; })));
    var lab = [[110, 'Simple cubic (sc)', '8 corners × ⅛ = 1 atom', 'coordination number 6'], [320, 'Body-centred cubic (bcc)', '8 × ⅛ + 1 × 1 = 2 atoms', 'coordination number 8'], [530, 'Face-centred cubic (fcc)', '8 × ⅛ + 6 × ½ = 4 atoms', 'coordination number 12']];
    lab.forEach(function (l) { s += tx(l[0], 30, l[1], { mid: 1, b: 1, c: NAVY, fs: 13 }) + tx(l[0], 246, l[2], { mid: 1, b: 1 }) + tx(l[0], 264, l[3], { mid: 1, c: MUT, fs: 11 }); });
    s += tx(320, 282, 'navy: corner atoms (shared by 8 cells)   orange: body or face-centre atoms', { mid: 1, c: MUT, fs: 11 });
    return s + '</svg>';
  })();

  /* 4. Bragg reflection from two planes */
  var FIG_BRAGG = (function () {
    var s = frame(560, 320), th = 28 * Math.PI / 180, d = 60, A = [280, 155], B = [280, 215], u = [Math.cos(th), Math.sin(th)], v = [Math.cos(th), -Math.sin(th)];
    [155, 215, 275].forEach(function (y) { s += ln(30, y, 530, y, HAIR, 1.5); for (var x = 40; x <= 520; x += 40) s += circ(x, y, 5, NAVY, 'none'); });
    var ds = d * Math.sin(th), Cp = [B[0] - u[0] * ds, B[1] - u[1] * ds], Dp = [B[0] + v[0] * ds, B[1] + v[1] * ds];
    s += arr(A[0] - u[0] * 170, A[1] - u[1] * 170, A[0] - u[0] * 70, A[1] - u[1] * 70, OR, 2) + ln(A[0] - u[0] * 70, A[1] - u[1] * 70, A[0], A[1], OR, 2) + arr(A[0], A[1], A[0] + v[0] * 170, A[1] + v[1] * 170, OR, 2);
    s += arr(B[0] - u[0] * 215, B[1] - u[1] * 215, B[0] - u[0] * 100, B[1] - u[1] * 100, NAVY, 2) + ln(B[0] - u[0] * 100, B[1] - u[1] * 100, B[0], B[1], NAVY, 2) + arr(B[0], B[1], B[0] + v[0] * 210, B[1] + v[1] * 210, NAVY, 2);
    s += ln(A[0], A[1], Cp[0], Cp[1], MUT, 1.3, '4 3') + ln(A[0], A[1], Dp[0], Dp[1], MUT, 1.3, '4 3');
    s += ln(Cp[0], Cp[1], B[0], B[1], RED, 4) + ln(B[0], B[1], Dp[0], Dp[1], RED, 4);
    s += tx(A[0], A[1] - 10, 'A', { mid: 1, b: 1 }) + tx(B[0], B[1] + 20, 'B', { mid: 1, b: 1 }) + tx(Cp[0] - 12, Cp[1] + 4, 'C', { mid: 1, b: 1 }) + tx(Dp[0] + 12, Dp[1] + 4, 'D', { mid: 1, b: 1 });
    s += '<path d="M 240 155 A 40 40 0 0 0 244.7 136.2" fill="none" stroke="' + INK + '" stroke-width="1.3"/>' + tx(226, 150, 'θ', { b: 1, fs: 13 });
    s += arr(505, 185, 505, 157, INK, 1.4) + arr(505, 185, 505, 213, INK, 1.4) + tx(515, 190, 'd', { b: 1, i: 1, fs: 14 });
    s += tx(40, 28, 'X-rays of wavelength λ reflected by two planes of atoms a distance d apart', { b: 1, c: NAVY, fs: 12 });
    s += tx(40, 48, 'extra path of the lower ray = CB + BD = 2d sin θ', { c: RED, fs: 12 });
    s += tx(280, 304, 'Strong reflection only when 2d sin θ = nλ (Bragg’s equation, n = 1, 2, 3 …)', { mid: 1, b: 1, fs: 12 });
    return s + '</svg>';
  })();

  /* 5. packing in two dimensions: square and hexagonal layers */
  var FIG_2D = (function () {
    var s = frame(560, 260), r = 20, i, j, x, y;
    for (j = 0; j < 4; j++) for (i = 0; i < 4; i++) {
      x = 50 + 40 * i; y = 62 + 40 * j;
      var hl = (i === 1 && j === 1), nb = (Math.abs(i - 1) + Math.abs(j - 1) === 1);
      s += circ(x, y, r, hl ? OR : nb ? LOR : LNAVY, hl ? '#B84A00' : NAVY);
    }
    var hx = function (i, j) { return [325 + 40 * i + (j % 2) * 20, 62 + 34.64 * j]; };
    var nbh = [[1, 1], [3, 1], [2, 0], [3, 0]].map(function (p) { return p.join(','); }).concat(['2,2', '3,2']);
    for (j = 0; j < 4; j++) for (i = 0; i < 5; i++) {
      var p = hx(i, j), key = i + ',' + j, h2 = (i === 2 && j === 1);
      s += circ(p[0], p[1], r, h2 ? OR : nbh.indexOf(key) >= 0 ? LOR : LNAVY, h2 ? '#B84A00' : NAVY);
    }
    s += tx(110, 30, 'AAA… type: square layer', { mid: 1, b: 1, c: NAVY, fs: 13 }) + tx(420, 30, 'ABAB… type: hexagonal layer', { mid: 1, b: 1, c: NAVY, fs: 13 });
    s += tx(110, 222, 'rows sit exactly over each other', { mid: 1, c: MUT, fs: 11 }) + tx(110, 240, '2-D coordination number 4', { mid: 1, b: 1 }) + tx(110, 254, 'about 78.5% of the area covered', { mid: 1, c: MUT, fs: 11 });
    s += tx(420, 222, 'each row sits in the dips of the last', { mid: 1, c: MUT, fs: 11 }) + tx(420, 240, '2-D coordination number 6', { mid: 1, b: 1 }) + tx(420, 254, 'about 90.7% covered: closer packing', { mid: 1, c: MUT, fs: 11 });
    return s + '</svg>';
  })();

  /* 6. how r is related to a in the three cubic cells */
  var FIG_RA = (function () {
    var s = frame(620, 280);
    s += '<defs><clipPath id="u6csc"><rect x="35" y="62" width="120" height="120"/></clipPath><clipPath id="u6cbc"><rect x="232" y="67" width="155.6" height="110"/></clipPath><clipPath id="u6cfc"><rect x="462" y="62" width="120" height="120"/></clipPath></defs>';
    /* sc face */
    s += '<g clip-path="url(#u6csc)">' + [[35, 62], [155, 62], [35, 182], [155, 182]].map(function (p) { return circ(p[0], p[1], 60, LNAVY, NAVY); }).join('') + '</g>';
    s += '<rect x="35" y="62" width="120" height="120" fill="none" stroke="' + INK + '" stroke-width="2"/>' + ln(35, 62, 155, 62, RED, 3);
    s += tx(95, 52, 'a = 2r', { mid: 1, b: 1, c: RED });
    /* bcc body-diagonal plane: width a√2, height a; a = 110, r = √3a/4 */
    var rb = RT3 * 110 / 4, X0 = 232, Y0 = 67, W = 155.6, H = 110;
    s += '<g clip-path="url(#u6cbc)">' + [[X0, Y0], [X0 + W, Y0], [X0, Y0 + H], [X0 + W, Y0 + H]].map(function (p) { return circ(p[0], p[1], rb, LNAVY, NAVY); }).join('') + circ(X0 + W / 2, Y0 + H / 2, rb, LOR, OR) + '</g>';
    s += '<rect x="' + X0 + '" y="' + Y0 + '" width="' + W + '" height="' + H + '" fill="none" stroke="' + INK + '" stroke-width="2"/>' + ln(X0, Y0 + H, X0 + W, Y0, RED, 3);
    s += tx(X0 + W / 2, 52, '√3 a = 4r', { mid: 1, b: 1, c: RED });
    /* fcc face: r = √2a/4 */
    var rf = RT2 * 120 / 4;
    s += '<g clip-path="url(#u6cfc)">' + [[462, 62], [582, 62], [462, 182], [582, 182]].map(function (p) { return circ(p[0], p[1], rf, LNAVY, NAVY); }).join('') + circ(522, 122, rf, LOR, OR) + '</g>';
    s += '<rect x="462" y="62" width="120" height="120" fill="none" stroke="' + INK + '" stroke-width="2"/>' + ln(462, 182, 582, 62, RED, 3);
    s += tx(522, 52, '√2 a = 4r', { mid: 1, b: 1, c: RED });
    s += tx(95, 28, 'sc: a cube face', { mid: 1, b: 1, c: NAVY, fs: 13 }) + tx(310, 28, 'bcc: body-diagonal plane', { mid: 1, b: 1, c: NAVY, fs: 13 }) + tx(522, 28, 'fcc: a cube face', { mid: 1, b: 1, c: NAVY, fs: 13 });
    s += tx(95, 206, 'atoms touch along', { mid: 1, c: MUT, fs: 11 }) + tx(95, 221, 'the edge', { mid: 1, c: MUT, fs: 11 }) + tx(95, 243, 'r = a/2 = 0.500a', { mid: 1, b: 1 });
    s += tx(310, 206, 'corner, centre, corner atoms touch', { mid: 1, c: MUT, fs: 11 }) + tx(310, 221, 'along the body diagonal (width a√2)', { mid: 1, c: MUT, fs: 11 }) + tx(310, 243, 'r = √3a/4 = 0.433a', { mid: 1, b: 1 });
    s += tx(522, 206, 'atoms touch along', { mid: 1, c: MUT, fs: 11 }) + tx(522, 221, 'the face diagonal', { mid: 1, c: MUT, fs: 11 }) + tx(522, 243, 'r = √2a/4 = 0.354a', { mid: 1, b: 1 });
    s += tx(310, 268, 'For the same edge a, the atoms are largest in sc and smallest in fcc.', { mid: 1, c: MUT, fs: 11 });
    return s + '</svg>';
  })();

  /* 7. stacking of close-packed layers: hcp and ccp */
  var FIG_STACK = (function () {
    var s = frame(560, 270), r = 15, sp = 30;
    var col = { A: [LNAVY, NAVY], B: [LOR, OR], C: [LGRN, GRN] }, off = { A: 0, B: 10, C: 20 };
    function stack(x0, seq) {
      var out = '';
      seq.forEach(function (L, k) {
        var y = 200 - k * 27;
        for (var i = 0; i < 6; i++) out += circ(x0 + off[L] + i * sp, y, r, col[L][0], col[L][1]);
        out += tx(x0 - 24, y + 5, L, { mid: 1, b: 1, c: col[L][1], fs: 14 });
      });
      return out;
    }
    s += stack(70, ['A', 'B', 'A', 'B']) + stack(340, ['A', 'B', 'C', 'A']);
    s += tx(150, 30, 'hcp: ABAB… stacking', { mid: 1, b: 1, c: NAVY, fs: 13 }) + tx(150, 48, '3rd layer directly over the 1st', { mid: 1, c: MUT, fs: 11 });
    s += tx(420, 30, 'ccp (= fcc): ABCABC… stacking', { mid: 1, b: 1, c: NAVY, fs: 13 }) + tx(420, 48, '3rd layer over hollows not used by B', { mid: 1, c: MUT, fs: 11 });
    s += tx(150, 238, 'e.g. Mg, Zn, Be, Cd', { mid: 1, b: 1 }) + tx(420, 238, 'e.g. Cu, Ag, Au, Al, Ni', { mid: 1, b: 1 });
    s += tx(280, 260, 'Both: coordination number 12 and 74% of space filled. Side-view sketch; offsets are schematic.', { mid: 1, c: MUT, fs: 11 });
    return s + '</svg>';
  })();

  /* 8. voids: top view of two close-packed layers, plus the two void shapes */
  var FIG_VOIDS = (function () {
    var s = frame(600, 300), R = 22, e1 = [44, 0], e2 = [22, 38.1], O = [-10, 70], i, j;
    var site = function (i, j) { return [O[0] + i * e1[0] + j * e2[0], O[1] + i * e1[1] + j * e2[1]]; };
    s += '<defs><clipPath id="u6cv"><rect x="14" y="40" width="322" height="186"/></clipPath></defs><g clip-path="url(#u6cv)">';
    for (j = 0; j <= 4; j++) for (i = -3; i <= 9; i++) { var p = site(i, j); s += circ(p[0], p[1], R, LNAVY, NAVY); }
    var Bs = [[3, 1], [4, 1], [2, 2], [3, 2]];
    Bs.forEach(function (q) { var p = site(q[0], q[1]); s += circ(p[0] + R, p[1] + R / RT3, R, OR, '#B84A00', ' fill-opacity="0.55"'); });
    s += '</g><rect x="14" y="40" width="322" height="186" fill="none" stroke="' + HAIR + '"/>';
    var t = site(3, 1), o = site(3, 1);
    s += tx(t[0] + R, t[1] + R / RT3 + 5, 'T', { mid: 1, b: 1, fs: 14 });
    s += circ(o[0] + 2 * R, o[1] + 2 * R / RT3, 9, '#FFFDF7', INK) + tx(o[0] + 2 * R, o[1] + 2 * R / RT3 + 4.5, 'O', { mid: 1, b: 1, fs: 12 });
    s += tx(175, 28, 'Top view: layer B (orange) on layer A (navy)', { mid: 1, b: 1, c: NAVY, fs: 12 });
    s += tx(20, 248, 'T: a B sphere sits on three A spheres: tetrahedral void', { fs: 11 }) + tx(20, 265, 'O: three B spheres over three A spheres: octahedral void', { fs: 11 }) + tx(20, 284, 'n spheres give n octahedral and 2n tetrahedral voids', { b: 1, fs: 11, c: RED });
    /* tetrahedron */
    var T4 = [[385, 200], [460, 206], [438, 176], [425, 110]], cT = [(385 + 460 + 438 + 425) / 4, (200 + 206 + 176 + 110) / 4];
    [[0, 1], [0, 3], [1, 3], [2, 3], [0, 2], [1, 2]].forEach(function (e, k) { s += ln(T4[e[0]][0], T4[e[0]][1], T4[e[1]][0], T4[e[1]][1], k >= 3 ? MUT : INK, 1.5, (e[0] === 2 || e[1] === 2) ? '4 3' : null); });
    T4.forEach(function (p) { s += circ(p[0], p[1], 7, LNAVY, NAVY); });
    s += circ(cT[0], cT[1], 5, OR, 'none');
    /* octahedron */
    var top = [530, 98], bot = [530, 214], sq = [[497, 166], [557, 172], [566, 148], [506, 142]], cO = [530, 156];
    sq.forEach(function (p, k) { var hid = k >= 2; s += ln(top[0], top[1], p[0], p[1], hid ? MUT : INK, 1.5, hid ? '4 3' : null) + ln(bot[0], bot[1], p[0], p[1], hid ? MUT : INK, 1.5, hid ? '4 3' : null); var q = sq[(k + 1) % 4]; s += ln(p[0], p[1], q[0], q[1], (k === 1 || k === 2) ? MUT : INK, 1.5, (k === 1 || k === 2) ? '4 3' : null); });
    [top, bot].concat(sq).forEach(function (p) { s += circ(p[0], p[1], 7, LNAVY, NAVY); });
    s += circ(cO[0], cO[1], 6, OR, 'none');
    s += tx(412, 236, 'tetrahedral void', { mid: 1, b: 1, fs: 12 }) + tx(412, 252, '4 neighbours', { mid: 1, c: MUT, fs: 11 }) + tx(412, 268, 'fits r = 0.225R', { mid: 1, c: MUT, fs: 11 });
    s += tx(540, 236, 'octahedral void', { mid: 1, b: 1, fs: 12 }) + tx(540, 252, '6 neighbours', { mid: 1, c: MUT, fs: 11 }) + tx(540, 268, 'fits r = 0.414R', { mid: 1, c: MUT, fs: 11 });
    s += tx(478, 70, 'orange dot = the void', { mid: 1, c: OR, fs: 11 });
    return s + '</svg>';
  })();

  /* 9. limiting radius ratios */
  var FIG_RR = (function () {
    var s = frame(560, 290), R = 45, ro = (RT2 - 1) * R;
    [[95, 82], [185, 82], [95, 172], [185, 172]].forEach(function (p) { s += circ(p[0], p[1], R, LNAVY, NAVY); });
    s += circ(140, 127, ro, LOR, OR) + ln(95, 82, 185, 172, RED, 1.6, '5 3');
    s += tx(140, 236, 'octahedral hole: 4 anions in a plane', { mid: 1, b: 1, c: NAVY, fs: 12 }) + tx(140, 254, 'diagonal: 2√2 R = 2(R + r)', { mid: 1, fs: 12 }) + tx(140, 272, 'r/R = √2 − 1 = 0.414', { mid: 1, b: 1, c: RED, fs: 12 });
    var Rb = 40, a = 80, W = a * RT2, X0 = 350, Y0 = 72, rc = (RT3 - 1) * Rb;
    s += '<defs><clipPath id="u6crr"><rect x="' + X0 + '" y="' + Y0 + '" width="' + W.toFixed(1) + '" height="' + a + '"/></clipPath></defs>';
    s += '<g clip-path="url(#u6crr)">' + [[X0, Y0], [X0 + W, Y0], [X0, Y0 + a], [X0 + W, Y0 + a]].map(function (p) { return circ(p[0], p[1], Rb, LNAVY, NAVY); }).join('') + '</g>';
    s += '<rect x="' + X0 + '" y="' + Y0 + '" width="' + W.toFixed(1) + '" height="' + a + '" fill="none" stroke="' + INK + '" stroke-width="1.6"/>';
    s += circ(X0 + W / 2, Y0 + a / 2, rc, LOR, OR) + ln(X0, Y0 + a, X0 + W, Y0, RED, 1.6, '5 3');
    s += tx(X0 + W / 2, 56, 'edge a = 2R', { mid: 1, c: MUT, fs: 11 });
    s += tx(420, 236, 'cubic hole: body-diagonal plane', { mid: 1, b: 1, c: NAVY, fs: 12 }) + tx(420, 254, '√3 a = 2(R + r), with a = 2R', { mid: 1, fs: 12 }) + tx(420, 272, 'r/R = √3 − 1 = 0.732', { mid: 1, b: 1, c: RED, fs: 12 });
    s += tx(280, 24, 'Smallest cation (orange, r) that still touches the anions (navy, R)', { mid: 1, b: 1, fs: 12 });
    return s + '</svg>';
  })();

  /* 10. NaCl and CsCl unit cells */
  var FIG_IONIC = (function () {
    var s = frame(560, 290), S = 132;
    var cl = CORN.concat(FACE).map(function (p) { return [p[0], p[1], p[2], 9, LNAVY, NAVY, (p.length && hiddenFace(p) && FACE.indexOf(p) >= 0) ? 0.5 : 0]; });
    var na = EDGE.concat([[0.5, 0.5, 0.5]]).map(function (p) { return [p[0], p[1], p[2], 6.5, OR, '#B84A00']; });
    s += cube(40, 220, S, cl.concat(na));
    s += cube(330, 220, S, CORN.map(function (p) { return [p[0], p[1], p[2], 13, LNAVY, NAVY]; }).concat([[0.5, 0.5, 0.5, 16, OR, '#B84A00']]));
    s += tx(135, 28, 'NaCl (rock salt)', { mid: 1, b: 1, c: NAVY, fs: 13 }) + tx(425, 28, 'CsCl', { mid: 1, b: 1, c: NAVY, fs: 13 });
    s += tx(135, 248, 'Cl⁻ (navy) fcc; Na⁺ (orange) at edge', { mid: 1, fs: 11 }) + tx(135, 263, 'centres and body centre: 4 NaCl per cell', { mid: 1, fs: 11 }) + tx(135, 279, 'coordination 6 : 6', { mid: 1, b: 1, fs: 11 });
    s += tx(425, 248, 'Cl⁻ at the 8 corners, Cs⁺ at', { mid: 1, fs: 11 }) + tx(425, 263, 'the body centre: 1 CsCl per cell', { mid: 1, fs: 11 }) + tx(425, 279, 'coordination 8 : 8', { mid: 1, b: 1, fs: 11 });
    return s + '</svg>';
  })();

  /* ionic grid helper for the defect figures: cation where (c + r) is even */
  function grid(ox, oy, nc, nr, sp, skip, extra) {
    var out = '';
    for (var r = 0; r < nr; r++) for (var c = 0; c < nc; c++) {
      var x = ox + c * sp, y = oy + r * sp, cat = (c + r) % 2 === 0, k = c + ',' + r, sk = skip[k];
      if (sk === 'gap') { out += circ(x, y, cat ? 10 : 14, 'none', MUT, ' stroke-dasharray="3 3"'); continue; }
      if (sk) { out += sk(x, y, cat); continue; }
      out += circ(x, y, cat ? 10 : 14, cat ? OR : NAVY, 'none');
      if (extra) out += tx(x, y + 4, cat ? '+' : '−', { mid: 1, b: 1, c: '#FFFFFF', fs: 11 });
    }
    return out;
  }

  /* 11. Schottky and Frenkel defects */
  var FIG_SF = (function () {
    var s = frame(600, 305), sp = 46;
    s += grid(55, 72, 5, 4, sp, { '1,1': 'gap', '3,2': 'gap' }, 1);
    s += grid(365, 72, 5, 4, sp, { '2,2': 'gap' }, 1);
    var ix = 365 + 2.5 * sp, iy = 72 + 1.5 * sp;
    s += circ(ix, iy, 10, OR, 'none') + tx(ix, iy + 4, '+', { mid: 1, b: 1, c: '#FFFFFF', fs: 11 });
    s += arr(365 + 2 * sp + 7, 72 + 2 * sp - 7, ix - 7, iy + 7, RED, 1.6);
    s += tx(147, 34, 'Schottky defect (NaCl)', { mid: 1, b: 1, c: NAVY, fs: 13 }) + tx(457, 34, 'Frenkel defect (AgBr)', { mid: 1, b: 1, c: NAVY, fs: 13 });
    s += tx(147, 240, 'one cation and one anion site empty', { mid: 1, fs: 11 }) + tx(147, 257, 'equal numbers: still neutral', { mid: 1, c: MUT, fs: 11 }) + tx(147, 274, 'density decreases', { mid: 1, b: 1, c: RED, fs: 12 });
    s += tx(457, 240, 'a cation leaves its site for an interstitial one', { mid: 1, fs: 11 }) + tx(457, 257, 'no ion lost from the crystal', { mid: 1, c: MUT, fs: 11 }) + tx(457, 274, 'density unchanged', { mid: 1, b: 1, c: GRN, fs: 12 });
    s += circ(200, 293, 6, OR, 'none') + tx(210, 297, 'cation', { fs: 11 }) + circ(270, 293, 7, NAVY, 'none') + tx(281, 297, 'anion', { fs: 11 }) + circ(340, 293, 7, 'none', MUT, ' stroke-dasharray="3 3"') + tx(351, 297, 'vacant site', { fs: 11 });
    return s + '</svg>';
  })();

  /* 12. non-stoichiometric defects */
  var FIG_NS = (function () {
    var s = frame(600, 300), sp = 38, oy = 78;
    var eSite = function (x, y) { return circ(x, y, 14, 'none', MUT, ' stroke-dasharray="3 3"') + tx(x, y + 4, 'e⁻', { mid: 1, b: 1, c: RED, fs: 12 }); };
    s += grid(45, oy, 4, 4, sp, { '2,1': eSite });
    s += grid(245, oy, 4, 4, sp, {});
    var zx = 245 + 1.5 * sp, zy = oy + 1.5 * sp;
    s += circ(zx, zy, 10, OR, '#B84A00') + tx(245 + 0.5 * sp, oy + 2.5 * sp + 4, 'e⁻', { mid: 1, b: 1, c: RED, fs: 12 }) + tx(245 + 2.5 * sp, oy + 0.5 * sp + 4, 'e⁻', { mid: 1, b: 1, c: RED, fs: 12 });
    var fe3 = function (x, y) { return circ(x, y, 10, GRN, 'none') + tx(x, y + 4, '3+', { mid: 1, b: 1, c: '#FFFFFF', fs: 11 }); };
    s += grid(445, oy, 4, 4, sp, { '1,1': 'gap', '3,1': fe3, '2,2': fe3 });
    s += tx(102, 32, 'Metal excess:', { mid: 1, b: 1, c: NAVY, fs: 12 }) + tx(102, 48, 'anion vacancy (F-centre)', { mid: 1, b: 1, c: NAVY, fs: 12 });
    s += tx(302, 32, 'Metal excess:', { mid: 1, b: 1, c: NAVY, fs: 12 }) + tx(302, 48, 'extra cation in a hole', { mid: 1, b: 1, c: NAVY, fs: 12 });
    s += tx(502, 32, 'Metal deficiency:', { mid: 1, b: 1, c: NAVY, fs: 12 }) + tx(502, 48, 'cation vacancy', { mid: 1, b: 1, c: NAVY, fs: 12 });
    s += tx(102, 228, 'an electron fills the', { mid: 1, fs: 11 }) + tx(102, 243, 'missing Cl⁻ site:', { mid: 1, fs: 11 }) + tx(102, 258, 'NaCl looks yellow', { mid: 1, b: 1, fs: 11 });
    s += tx(302, 228, 'Zn²⁺ and its 2e⁻ in', { mid: 1, fs: 11 }) + tx(302, 243, 'interstitial sites:', { mid: 1, fs: 11 }) + tx(302, 258, 'ZnO yellow when hot', { mid: 1, b: 1, fs: 11 });
    s += tx(502, 228, 'one Fe²⁺ site empty,', { mid: 1, fs: 11 }) + tx(502, 243, 'two Fe²⁺ become Fe³⁺ (green):', { mid: 1, fs: 11 }) + tx(502, 258, 'formula FeₓO, x below 1', { mid: 1, b: 1, fs: 11 });
    s += circ(150, 284, 6, OR, 'none') + tx(160, 288, 'cation', { fs: 11 }) + circ(220, 284, 7, NAVY, 'none') + tx(231, 288, 'anion', { fs: 11 }) + circ(290, 284, 7, 'none', MUT, ' stroke-dasharray="3 3"') + tx(301, 288, 'vacant site', { fs: 11 }) + circ(390, 284, 6, GRN, 'none') + tx(400, 288, 'Fe³⁺', { fs: 11 });
    return s + '</svg>';
  })();

  /* 13. the seven crystal systems as cell shapes (small sketches) */
  var FIG_SYS = (function () {
    var s = frame(640, 250);
    var sys = [['Cubic', 1, 1, 1, 0, 0], ['Tetragonal', 1, 1, 1.45, 0, 0], ['Orthorhombic', 1.25, 0.8, 1.45, 0, 0], ['Hexagonal', 1, 1, 1.45, 0, 1], ['Rhombohedral', 1, 1, 1, 0.35, 0], ['Monoclinic', 1.25, 0.8, 1.4, 0.35, 0], ['Triclinic', 1.2, 0.85, 1.35, 0.3, 0.2]];
    sys.forEach(function (q, k) {
      var cx = 18 + k * 88, oy = 175, S = 44, A = [S * q[1], 0], B = [0.42 * S * q[2] * 0.75 + (q[5] ? -18 : 0), -0.3 * S * q[2] * 0.9], Cc = [S * q[4] + (q[5] ? 0 : 0), -S * q[3]];
      if (q[0] === 'Triclinic') B = [0.42 * S + 8, -0.3 * S - 6];
      var P = function (i, j, l) { return [cx + i * A[0] + j * B[0] + l * Cc[0], oy + i * A[1] + j * B[1] + l * Cc[1]]; };
      for (var m = 0; m < 8; m++) for (var n = m + 1; n < 8; n++) {
        var p = [m & 1, (m >> 1) & 1, (m >> 2) & 1], r = [n & 1, (n >> 1) & 1, (n >> 2) & 1];
        if (Math.abs(p[0] - r[0]) + Math.abs(p[1] - r[1]) + Math.abs(p[2] - r[2]) !== 1) continue;
        var X = P(p[0], p[1], p[2]), Y = P(r[0], r[1], r[2]); s += ln(X[0], X[1], Y[0], Y[1], NAVY, 1.5);
      }
      s += tx(cx + 30, 205, q[0], { mid: 1, b: 1, fs: 11 });
    });
    s += tx(320, 30, 'Shapes of the seven primitive cells (sketches, not to scale)', { mid: 1, b: 1, c: NAVY, fs: 13 });
    s += tx(320, 232, 'Adding body, face or end centres to these gives the 14 Bravais lattices.', { mid: 1, c: MUT, fs: 11 });
    return s + '</svg>';
  })();

  /* real metals for the calculators: [name, cell, molar mass g mol⁻¹, edge pm] */
  var REAL = [['sodium', 'bcc', 22.99, 429], ['potassium', 'bcc', 39.10, 533], ['iron', 'bcc', 55.85, 287], ['chromium', 'bcc', 52.00, 288], ['tungsten', 'bcc', 183.84, 316], ['copper', 'fcc', 63.55, 361], ['aluminium', 'fcc', 26.98, 405], ['silver', 'fcc', 107.87, 409], ['gold', 'fcc', 196.97, 408], ['nickel', 'fcc', 58.69, 352], ['lead', 'fcc', 207.2, 495], ['polonium', 'sc', 209, 335]];
  function pickEl(R) { if (R.int(0, 1)) return R.pick(REAL); var t = R.pick(['sc', 'bcc', 'fcc']); return ['element X', t, R.int(20, 210), R.int(260, 560)]; }

  window.TC12 = {
    id: 'u6', name: 'Class 12 Chemistry (TN)',
    lead: 'Solid State is the most numerical unit of Volume 1, and one of the most predictable. It starts with what makes a solid a solid and the difference between crystalline and amorphous solids, sorts crystals into ionic, covalent, molecular and metallic types, and then builds the language of crystals: lattice, unit cell, the seven crystal systems and the 14 Bravais lattices. The scoring core is the cubic cells: count the atoms in sc, bcc and fcc, relate the atomic radius to the edge, find the density with $\\rho = \\frac{nM}{a^3 N_A}$ and the packing efficiency (52%, 68%, 74%). Close packing, voids and the radius ratio follow, and the unit ends with crystal defects (Schottky, Frenkel, metal excess, metal deficiency, impurity), which give sure 3-mark and 5-mark answers. Learn the three cubic cells with their pictures first; almost every numerical in this unit is one of five formulas applied to them.',
    path: [
      ['Solids and their types', 'Learn the general characteristics of solids and the crystalline versus amorphous table (sections 6.1 and 6.2), then the four kinds of crystalline solid with two examples each (6.3). Work the sorting lab until you classify every item without hesitating.'],
      ['Lattice, unit cell, crystal systems', 'Define lattice, lattice point and unit cell, learn the six cell parameters, and learn the table of seven crystal systems with their axial lengths, angles, Bravais lattices and one example each (6.4 and 6.5).'],
      ['The three cubic cells', 'Draw sc, bcc and fcc from memory; count atoms per cell (1, 2, 4) and coordination numbers (6, 8, 12); derive r in terms of a for each. Then practise formula-from-positions questions.'],
      ['Density and Bragg', 'Learn $\\rho = \\frac{nM}{a^3 N_A}$ and Bragg’s equation $n\\lambda = 2d\\sin\\theta$; work the density lab for every kind of question: density, edge, atoms in a mass, finding n, molar mass.'],
      ['Packing and voids', 'Work through linear, square and hexagonal packing, the 52.38%, 68% and 74% derivations, hcp versus ccp, tetrahedral and octahedral voids (2n and n), and the radius ratio table. Use the packing lab.'],
      ['Defects', 'Draw Schottky and Frenkel defects side by side with their differences, then metal excess (F-centre, ZnO), metal deficiency (FeO) and impurity defects (SrCl₂ in NaCl). Use the defect sorting lab and the defect calculator.'],
      ['Practise and revise', 'Answer every practice question on paper, the 5-mark ones in full with diagrams, then go through the memory cards the night before.']
    ],
    cold: [
      ['Atoms per cubic cell', 'sc 1, bcc 2, fcc 4: corner ⅛, face centre ½, edge centre ¼, body centre 1. Coordination numbers 6, 8 and 12.'],
      ['Radius and edge', 'sc $r = \\frac{a}{2}$, bcc $r = \\frac{\\sqrt{3}}{4}a$, fcc $r = \\frac{\\sqrt{2}}{4}a$ (atoms touch along the edge, body diagonal and face diagonal).'],
      ['Density of a cubic crystal', '$\\rho = \\frac{nM}{a^3 N_A}$, with a in cm to get g cm⁻³ (1 pm = 10⁻¹⁰ cm).'],
      ['Packing efficiency', 'sc 52.38% (book value; π/6 = 52.36%), bcc 68%, fcc/ccp and hcp 74%. n spheres give n octahedral and 2n tetrahedral voids.'],
      ['Radius ratio', 'r₊/r₋: 0.155 to 0.225 gives CN 3, 0.225 to 0.414 CN 4 (ZnS), 0.414 to 0.732 CN 6 (NaCl), 0.732 to 1.0 CN 8 (CsCl).'],
      ['Defects in one line each', 'Schottky: equal cation and anion vacancies, density falls (NaCl). Frenkel: cation to interstitial site, density same (AgBr, ZnS). Metal excess: F-centres (NaCl yellow) or extra cations (ZnO). Metal deficiency: FeₓO. Impurity: SrCl₂ in NaCl gives cation vacancies.']
    ],
    topics: [
      {
        id: 'gen', icon: '🧊', name: 'General characteristics of solids; crystalline and amorphous solids', sec: '6.1 and 6.2',
        idea: '<p>In a solid the particles (atoms, ions or molecules) are held by <b>strong cohesive forces</b> at <b>short distances</b> and stay at <b>fixed positions</b>, only vibrating about their mean positions. That one fact explains the general characteristics of solids listed in section 6.1:</p><ul><li>definite volume and definite shape;</li><li>rigid and practically incompressible;</li><li>strong cohesive forces and short interatomic, interionic or intermolecular distances;</li><li>constituents have fixed positions and can only oscillate about them.</li></ul><p>Solids are of two kinds according to how the particles are arranged (6.2). In a <b>crystalline solid</b> the particles have an <b>orderly arrangement that repeats over a long range</b>, the arrangement of minimum potential energy (NaCl, diamond, quartz). The word crystal comes from the Greek krystallos, clear ice. In an <b>amorphous solid</b> (Greek: no form) the particles are arranged randomly; there is only <b>short-range order</b> (rubber, plastics, glass). Amorphous solids are called <b>pseudo solids</b> or <b>super-cooled liquids</b>: like liquids, they have no long-range order, and they soften over a range of temperature instead of melting sharply.</p><p><b>Isotropy and anisotropy.</b> A property such as refractive index or electrical conductance that has the same value in every direction is <b>isotropic</b>. In a crystal the particles are arranged differently along different directions, so these properties differ with direction: crystals are <b>anisotropic</b>. Amorphous solids, with their random arrangement, are <b>isotropic</b> like liquids.</p>',
        fig: FIG_AMOR, cap: 'The same Si–O units in both: crystalline quartz repeats them in a regular pattern (long-range order), quartz glass joins them at random (short-range order only).',
        f: [
          ['Crystalline solid', 'constituents in an orderly arrangement that repeats over long range; definite shape, sharp melting point, anisotropic, true solid'],
          ['Amorphous solid', 'random arrangement with short-range order only; irregular shape, softens over a range of temperature, isotropic, pseudo solid'],
          ['Isotropy', 'a physical property (refractive index, conductance) has the same value in all directions: amorphous solids'],
          ['Anisotropy', 'the value depends on the direction of measurement: crystalline solids'],
          ['Heat of fusion', 'definite for a crystalline solid; not definite for an amorphous one'],
          ['Pseudo solid (super-cooled liquid)', 'another name for an amorphous solid such as glass']
        ],
        ex: [
          ['A sample melts sharply at 801 °C, breaks along flat planes, and its electrical conductance is different along different directions. Is it crystalline or amorphous? Give three reasons.', 'It is <b>crystalline</b>:<br>1. A sharp melting point means all the particles are held equally strongly in a regular arrangement.<br>2. Cleavage along flat planes follows the planes of particles in the lattice.<br>3. Direction-dependent conductance is anisotropy, which needs a different arrangement of particles along different directions. (801 °C is the melting point of NaCl.)'],
          ['Why does glass soften gradually over a range of temperature instead of melting at one temperature?', 'Glass is amorphous: its particles are arranged at random, so the attractive forces between neighbouring particles are not all the same. On heating, the weaker contacts give way first and the stronger ones later, so the solid softens over a <b>range of temperature</b>. In a crystal every particle is held in the same way, so the whole lattice breaks down at one <b>sharp melting point</b>. This gradual softening is what lets glass be moulded and blown.']
        ],
        rules: [['Crystalline means anisotropic, sharp melting point, definite heat of fusion.', 'Amorphous means isotropic, softens over a range, heat of fusion not definite. Learn the table as matched pairs.'], ['Quartz is crystalline; quartz glass is amorphous.', 'Same chemical (SiO₂), different arrangement: the type of solid depends on arrangement, not on composition.']],
        hooks: [['Krystallos = clear ice; amorphous = no form', 'The Greek roots tell you the meaning: crystals have shape, amorphous solids do not.'], ['A for Amorphous, I for Isotropic: same in All directions', 'Amorphous solids behave alike in all directions, like liquids.']],
        mist: ['Writing that amorphous solids are anisotropic. It is the other way round: crystals are anisotropic.', 'Saying glass has a sharp melting point. It softens gradually over a range of temperature, which is why it can be moulded and blown.', 'Calling amorphous solids completely disordered. They keep short-range order; only the long-range order is missing.'],
        board: 'A 3-mark question (how do crystalline solids differ from amorphous solids?) is a standard question, and one-mark questions ask which property is isotropic, or what a pseudo solid is.',
        ask: ['1 mark: amorphous solids are isotropic / called pseudo solids', '2 marks: define isotropy and anisotropy', '3 marks: any three differences between crystalline and amorphous solids'],
        lab: 'solidsort'
      },
      {
        id: 'classes', icon: '🧱', name: 'Classification of crystalline solids: ionic, covalent, molecular and metallic', sec: '6.3 (6.3.1 to 6.3.4)',
        idea: '<p>Crystalline solids are classified by the <b>kind of particles</b> at the lattice points and the <b>forces</b> between them (6.3).</p><ol><li><b>Ionic solids (6.3.1).</b> Cations and anions held by strong electrostatic attraction; each ion is surrounded by as many oppositely charged ions as possible (many are cubic close packed). Examples NaCl, KCl, CsCl, MgO, CaF₂. They have <b>high melting points</b>, are <b>hard</b> and brittle, and <b>do not conduct in the solid state</b> (ions are fixed) but <b>conduct when molten or dissolved in water</b> (ions are free to move).</li><li><b>Covalent (network) solids (6.3.2).</b> Atoms joined by covalent bonds in a continuous three-dimensional network. Examples diamond, silicon carbide (carborundum), quartz (SiO₂). They are <b>very hard</b>, have <b>very high melting points</b> and are usually poor conductors of heat and electricity. Graphite is also a covalent solid (a layer network), but it conducts electricity because each carbon has one free electron.</li><li><b>Molecular solids (6.3.3).</b> Neutral molecules held by weak van der Waals forces; generally <b>soft</b>, low melting, and non-conductors. Three subtypes:<ul><li><b>non-polar</b> molecular solids: London (dispersion) forces; low melting points; examples naphthalene, anthracene, solid I₂, P₄, S₈;</li><li><b>polar</b> molecular solids: dipole–dipole forces; higher melting than non-polar ones; example solid NH₃, solid SO₂, solid HCl;</li><li><b>hydrogen-bonded</b> molecular solids: hydrogen bonds; examples ice, glucose, urea.</li></ul></li><li><b>Metallic solids (6.3.4).</b> Positive metal ions at the lattice points, held together by a sea (cloud) of delocalised electrons. Hard (most), high melting, <b>excellent conductors of heat and electricity</b>, lustrous, malleable and ductile. Examples Cu, Fe, Zn, Ag, Au and alloys such as brass (Cu–Zn).</li></ol>',
        f: [
          ['Ionic solid', 'ions at lattice points, electrostatic forces; hard, brittle, high melting; conducts only when molten or in solution (NaCl, MgO)'],
          ['Covalent (network) solid', 'atoms in a 3-D covalent network; very hard, very high melting, poor conductors (diamond, SiC, SiO₂)'],
          ['Non-polar molecular solid', 'London forces; soft, low melting (naphthalene, anthracene, I₂)'],
          ['Polar molecular solid', 'dipole–dipole forces (solid NH₃, solid SO₂)'],
          ['Hydrogen-bonded molecular solid', 'hydrogen bonds (ice, glucose, urea)'],
          ['Metallic solid', 'cations in a sea of electrons; conductors, lustrous, malleable (Cu, Fe, brass)']
        ],
        rx: [['NaCl(s) → Na⁺ + Cl⁻ (in the melt, above 801 °C)', 'Melting frees the ions, so molten NaCl conducts electricity; the solid does not.'], ['NaCl(s) →(water) Na⁺(aq) + Cl⁻(aq)', 'Dissolving also frees the ions, so the aqueous solution conducts.']],
        ex: [
          ['Classify the following solids: P₄, brass, diamond, NaCl, iodine. (Book-back)', 'P₄: <b>molecular</b> (non-polar) solid. Brass: <b>metallic</b> solid (an alloy of Cu and Zn). Diamond: <b>covalent</b> (network) solid. NaCl: <b>ionic</b> solid. Iodine (I₂): <b>molecular</b> (non-polar) solid.'],
          ['Why are ionic crystals hard and brittle?', '<b>Hard:</b> the oppositely charged ions are held by strong electrostatic forces, so a large force is needed to move them.<br><b>Brittle:</b> if a force shifts one layer of ions relative to the next by one ion, ions of like charge come face to face; the repulsion between them splits the crystal.']
        ],
        rules: [['Conducts when solid: metallic (and graphite). Conducts only when molten or dissolved: ionic.', 'Covalent network and molecular solids are non-conductors in all these states (graphite is the exception).'], ['Softness and low melting point point to a molecular solid.', 'Among molecular solids, hydrogen-bonded ones (ice) melt higher than non-polar ones (naphthalene) of similar size.']],
        hooks: [['I-C-M-M: Ions, Covalent net, Molecules, Metal ions in electron sea', 'The particle at each lattice point decides the class.'], ['Ice, Glucose, Urea: I Get Up (H-bonded)', 'The three hydrogen-bonded molecular solids the book names.']],
        mist: ['Calling diamond a molecular solid because it is made of one element. It is a covalent network solid; the whole crystal is one giant molecule.', 'Writing that ionic solids conduct in the solid state. Ions are fixed in the solid; they conduct only when molten or dissolved.', 'Placing solid CO₂ (dry ice) among polar molecular solids. CO₂ molecules are linear and non-polar, so dry ice is a non-polar molecular solid. (The TN book lists solid CO₂ with solid NH₃ under polar molecular solids; if a one-mark question asks only its class, the safe answer is molecular solid.)'],
        board: 'Asked as a one-mark question (graphite and diamond are both covalent crystals; solid CO₂ is a molecular solid), a 2-mark “why are ionic crystals hard and brittle”, and a 3-mark classify-these-solids question.',
        ask: ['1 mark: solid CO₂ is a ... solid', '2 marks: give three characteristics of ionic crystals', '3 marks: classify P₄, brass, diamond, NaCl and iodine'],
        lab: 'solidsort'
      },
      {
        id: 'lattice', icon: '🔷', name: 'Crystal lattice, unit cell and the seven crystal systems', sec: '6.4 and 6.5 (Table 6.2, Bravais lattices)',
        idea: '<p>Replace each particle of a crystal by a point: the regular three-dimensional array of points is the <b>crystal lattice</b> (space lattice), and each point is a <b>lattice point</b>. The regular arrangement of the species throughout the crystal is the crystal lattice (6.4).</p><p>A <b>unit cell</b> is the <b>basic repeating structural unit</b> of a crystalline solid. Repeated in all three directions, with every cell in contact with its neighbours and similarly oriented, it builds the whole crystal. A unit cell is described by six <b>parameters</b>: the three edge lengths (lattice constants) <b>a, b, c</b> and the three angles <b>α</b> (between b and c), <b>β</b> (between a and c) and <b>γ</b> (between a and b).</p><p>Only seven combinations of these parameters are possible: the <b>seven primitive crystal systems</b>. Adding lattice points at the body centre, the face centres or the centres of two opposite faces gives <b>14 Bravais lattices</b> in all (Table 6.2): P (primitive), I (body-centred), F (face-centred), C (end-centred, also called base-centred).</p><div class="oc-scroll"><table class="oc-tbl"><tr><th>System</th><th>Edges</th><th>Angles</th><th>Bravais lattices</th><th>Examples</th></tr><tr><td><b>Cubic</b></td><td>a = b = c</td><td>α = β = γ = 90°</td><td>P, I, F (3)</td><td>NaCl, ZnS, Cu, KCl, diamond</td></tr><tr><td><b>Tetragonal</b></td><td>a = b ≠ c</td><td>α = β = γ = 90°</td><td>P, I (2)</td><td>white tin, SnO₂, TiO₂</td></tr><tr><td><b>Orthorhombic</b></td><td>a ≠ b ≠ c</td><td>α = β = γ = 90°</td><td>P, C, I, F (4)</td><td>rhombic sulphur, KNO₃, BaSO₄</td></tr><tr><td><b>Hexagonal</b></td><td>a = b ≠ c</td><td>α = β = 90°, γ = 120°</td><td>P (1)</td><td>graphite, ZnO, CdS, Mg</td></tr><tr><td><b>Rhombohedral (trigonal)</b></td><td>a = b = c</td><td>α = β = γ ≠ 90°</td><td>P (1)</td><td>calcite (CaCO₃), HgS (cinnabar)</td></tr><tr><td><b>Monoclinic</b></td><td>a ≠ b ≠ c</td><td>α = γ = 90°, β ≠ 90°</td><td>P, C (2)</td><td>monoclinic sulphur, Na₂SO₄·10H₂O</td></tr><tr><td><b>Triclinic</b></td><td>a ≠ b ≠ c</td><td>α ≠ β ≠ γ ≠ 90°</td><td>P (1)</td><td>K₂Cr₂O₇, CuSO₄·5H₂O, H₃BO₃</td></tr></table></div><p>Total: 3 + 2 + 4 + 1 + 1 + 2 + 1 = <b>14</b>.</p>',
        fig: FIG_PARAM, cap: 'A general unit cell with its six parameters. The edges a, b, c run along the three crystal axes; α is the angle between b and c, β between a and c, γ between a and b.',
        figs: [{ svg: FIG_SYS, cap: 'The seven crystal systems drawn as cell shapes. Cubic, tetragonal and orthorhombic keep all angles 90°; hexagonal has γ = 120°; the last three have tilted axes.' }],
        f: [
          ['Crystal lattice', 'the regular three-dimensional arrangement of the particles (lattice points) throughout a crystal'],
          ['Lattice point', 'a point in the lattice that marks the position of a particle (atom, ion or molecule)'],
          ['Unit cell', 'the basic repeating structural unit of a crystalline solid'],
          ['Unit cell parameters', 'a, b, c (edges) and α, β, γ (interaxial angles)'],
          ['Seven crystal systems', 'cubic, tetragonal, orthorhombic, hexagonal, rhombohedral, monoclinic, triclinic'],
          ['Bravais lattices', '14 distinct lattices: cubic 3, tetragonal 2, orthorhombic 4, monoclinic 2, hexagonal, rhombohedral and triclinic 1 each']
        ],
        ex: [
          ['A crystal has a = b = 0.476 nm, c = 0.299 nm, α = β = γ = 90°. Name its crystal system.', 'Two edges equal and the third different, all angles 90°: <b>tetragonal</b> (a = b ≠ c, α = β = γ = 90°).'],
          ['Which crystal systems have all three edges equal? Which have no right angle at all?', 'All edges equal: <b>cubic</b> (all angles 90°) and <b>rhombohedral</b> (all angles equal but not 90°).<br>No right angle: <b>rhombohedral</b> (α = β = γ ≠ 90°) and <b>triclinic</b> (α ≠ β ≠ γ ≠ 90°).']
        ],
        rules: [['Learn the systems in the order of falling symmetry: cubic, tetragonal, orthorhombic, then hexagonal, rhombohedral, monoclinic, triclinic.', 'Each step removes one equality; triclinic has none.'], ['Count of Bravais lattices: 3, 2, 4, 1, 1, 2, 1 = 14.', 'Orthorhombic is the only system with all four kinds (P, C, I, F).']],
        hooks: [['“Can Two Old Hens Read My Text?”', 'Cubic, Tetragonal, Orthorhombic, Hexagonal, Rhombohedral, Monoclinic, Triclinic.'], ['Hexagonal: 90, 90, 120', 'The only system with a 120° angle (γ, between a and b).']],
        mist: ['Mixing the angle labels: α is between b and c, not between a and b.', 'Saying there are 7 Bravais lattices. There are 7 crystal systems but 14 Bravais lattices.', 'Giving hexagonal as a = b = c. It is a = b ≠ c with γ = 120°.'],
        board: 'Typical questions: a one-mark question on the parameters of a system (hexagonal: a = b ≠ c, α = β = 90°, γ = 120°) or an assertion-reason on monoclinic sulphur, a 2-mark “define unit cell”, and a 5-mark “briefly explain the seven types of unit cell”, best answered with the table.',
        ask: ['1 mark: axial angles of the hexagonal system', '2 marks: define a unit cell', '5 marks: briefly explain the seven types of unit cell']
      },
      {
        id: 'cubic', icon: '🎲', name: 'Primitive and non-primitive cells: atoms in sc, bcc and fcc', sec: '6.5 (6.5.1 to 6.5.3)',
        idea: '<p>A <b>primitive</b> unit cell has lattice points <b>only at its corners</b>. A <b>non-primitive</b> (centred) unit cell has extra lattice points at the body centre, the face centres or two opposite face centres. In the cubic system there are three cells (6.5.1 to 6.5.3).</p><p><b>Sharing rule.</b> An atom is shared by every unit cell that touches it:</p><ul><li>corner atom: shared by 8 cells, contributes <b>⅛</b>;</li><li>face-centre atom: shared by 2 cells, contributes <b>½</b>;</li><li>edge-centre atom: shared by 4 cells, contributes <b>¼</b>;</li><li>body-centre atom: in one cell only, contributes <b>1</b>.</li></ul><p>So the number of atoms per cell is $n = \\frac{N_c}{8} + \\frac{N_f}{2} + \\frac{N_e}{4} + \\frac{N_b}{1}$.</p><ul><li><b>Simple cubic (sc)</b>: 8 corners only, $n = \\frac{8}{8} = 1$; coordination number 6 (polonium is the only metal with this structure).</li><li><b>Body-centred cubic (bcc)</b>: 8 corners + 1 body centre, $n = \\frac{8}{8} + 1 = 2$; coordination number 8 (Na, K, Fe, Cr, W, Ba).</li><li><b>Face-centred cubic (fcc)</b>: 8 corners + 6 face centres, $n = \\frac{8}{8} + \\frac{6}{2} = 4$; coordination number 12 (Cu, Ag, Au, Al, Ni).</li></ul><p>The <b>coordination number</b> is the number of nearest neighbours that touch a particle. The same counting rule gives the <b>formula of a compound</b> from the positions of its atoms, and the geometry of each cell gives the <b>relation between the atomic radius r and the edge a</b> (derived below).</p>',
        fig: FIG_CUBIC, cap: 'The three cubic unit cells. Faded face-centre atoms sit on the hidden back, left and bottom faces. Counting with the sharing rule gives 1, 2 and 4 atoms per cell.',
        figs: [{ svg: FIG_RA, cap: 'Where the atoms touch: along the edge in sc, along the body diagonal in bcc, along the face diagonal in fcc. These give the r–a relations.' }],
        f: [
          ['Primitive unit cell', 'lattice points only at the corners'],
          ['Non-primitive (centred) unit cell', 'extra points at the body centre (I), face centres (F) or two opposite face centres (C)'],
          ['Atoms per cell', '$n = \\frac{N_c}{8} + \\frac{N_f}{2} + \\frac{N_e}{4} + N_b$: sc 1, bcc 2, fcc 4'],
          ['Coordination number', 'number of nearest neighbours: sc 6, bcc 8, fcc 12'],
          ['r and a', 'sc $r = \\frac{a}{2}$; bcc $r = \\frac{\\sqrt{3}}{4}a$; fcc $r = \\frac{\\sqrt{2}}{4}a = \\frac{a}{2\\sqrt{2}}$'],
          ['Nearest-neighbour distance (2r)', 'sc a; bcc $\\frac{\\sqrt{3}}{2}a$; fcc $\\frac{a}{\\sqrt{2}}$']
        ],
        der: [
          {
            kind: 'Derivation', h: 'Number of atoms in sc, bcc and fcc unit cells',
            steps: [
              'Each corner of a cube is shared by 8 cubes that meet there, so a corner atom contributes ⅛ to one cell. A face is shared by 2 cells (½ each); a body-centre atom belongs wholly to one cell.',
              '<b>Simple cubic:</b> 8 corner atoms only. $n = 8\\times\\frac{1}{8} = 1$.',
              '<b>Body-centred cubic:</b> 8 corner atoms and 1 at the body centre. $n = 8\\times\\frac{1}{8} + 1\\times1 = 2$.',
              '<b>Face-centred cubic:</b> 8 corner atoms and 6 face-centre atoms. $n = 8\\times\\frac{1}{8} + 6\\times\\frac{1}{2} = 1 + 3 = 4$.'
            ],
            res: 'sc 1, bcc 2, fcc 4 atoms per unit cell'
          },
          {
            kind: 'Derivation', h: 'Relation between the atomic radius r and the edge length a in sc, bcc and fcc',
            fig: FIG_RA,
            steps: [
              '<b>Simple cubic.</b> Atoms at adjacent corners touch along the edge, so the edge holds two radii: $a = 2r$, $r = \\frac{a}{2} = 0.5a$.',
              '<b>Body-centred cubic.</b> The corner atoms do not touch each other; the body-centre atom touches the corner atoms along the body diagonal. Face diagonal $= \\sqrt{a^2 + a^2} = \\sqrt{2}a$; body diagonal $= \\sqrt{(\\sqrt{2}a)^2 + a^2} = \\sqrt{3}a$.',
              'The body diagonal holds r (corner) + 2r (centre) + r (corner) = 4r. So $\\sqrt{3}a = 4r$, $r = \\frac{\\sqrt{3}}{4}a = 0.433a$.',
              '<b>Face-centred cubic.</b> The face-centre atom touches the four corner atoms of that face along the face diagonals. The face diagonal holds r + 2r + r = 4r: $\\sqrt{2}a = 4r$, $r = \\frac{\\sqrt{2}}{4}a = \\frac{a}{2\\sqrt{2}} = 0.354a$.'
            ],
            res: 'sc $r = \\frac{a}{2}$, bcc $r = \\frac{\\sqrt{3}}{4}a$, fcc $r = \\frac{\\sqrt{2}}{4}a$ (ratio 0.5 : 0.433 : 0.354 for the same a)'
          }
        ],
        ex: [
          ['Atoms of A are at the body centre and atoms of B at the face centres of a cube. Find the formula. (Book-back)', 'A: 1 body centre × 1 = 1. B: 6 face centres × ½ = 3. A : B = 1 : 3, formula <b>AB₃</b>.'],
          ['Atoms X are at the corners and atoms Y at the body centre of a cubic cell. Find the formula. (Book-back)', 'X: 8 × ⅛ = 1. Y: 1 × 1 = 1. Formula <b>XY</b>. (This is the CsCl arrangement.)'],
          ['Aluminium crystallises in a ccp (fcc) structure with metallic radius 125 pm. Find the edge length of the unit cell. (Book-back)', 'For fcc, $\\sqrt{2}a = 4r$, so $a = 2\\sqrt{2}\\,r = 2\\times1.414\\times125 = $ <b>353.6 pm</b>.'],
          ['Sodium crystallises in a bcc structure with edge 4.3 × 10⁻⁸ cm. Find the radius of a sodium atom. (Book-back)', '$r = \\frac{\\sqrt{3}}{4}a = \\frac{1.732\\times4.3\\times10^{-8}}{4} = 1.86\\times10^{-8}$ cm = <b>186 pm</b>.']
        ],
        rules: [['Corner ⅛, edge ¼, face ½, body 1.', 'Count positions first, multiply by the share, then reduce the ratio to whole numbers for the formula.'], ['Atoms touch: sc along the edge, bcc along the body diagonal, fcc along the face diagonal.', 'In bcc the corner atoms do not touch each other; in fcc the corner atoms do not touch each other either.']],
        hooks: [['1, 2, 4 atoms; 6, 8, 12 neighbours', 'sc, bcc, fcc in order: atoms double, neighbours rise by 2 then 4.'], ['2r, 4r over √3, 2√2 r', 'Edge in terms of r for sc, bcc, fcc.']],
        mist: ['Counting a corner atom as 1 (or ¼). It is ⅛, because 8 cubes share a corner.', 'Using the face diagonal for bcc. In bcc atoms touch along the body diagonal, √3a = 4r.', 'Writing the fcc coordination number as 8. It is 12; bcc is 8.'],
        board: 'Asked as 2-mark “calculate the number of atoms in an fcc unit cell”, 2-mark or 3-mark formula-from-positions questions, one-mark r–a numericals (edge of fcc with r = 300 pm is 848.5 pm), and as the first part of every density and packing question.',
        ask: ['1 mark: distance between body-centre and corner atom = √3a/2', '2 marks: number of atoms in an fcc cell', '2 marks: formula from positions of X and Y', '3 marks: find r or a from the other'],
        lab: 'packcalc'
      },
      {
        id: 'density', icon: '⚖️', name: 'Unit cell calculations: Bragg’s equation and density', sec: '6.5.4 and 6.5.5',
        idea: '<p><b>Finding the size of the cell (6.5.4).</b> The spacing of atomic planes in a crystal is found by <b>X-ray diffraction</b>, because X-ray wavelengths (about 100 pm) are comparable with interplanar distances. X-rays reflected from successive parallel planes a distance d apart reinforce each other only when the extra path of the lower ray is a whole number of wavelengths. This gives <b>Bragg’s equation</b>:</p><p style="text-align:center">$n\\lambda = 2d\\sin\\theta$</p><p>λ: wavelength of the X-rays, θ: glancing angle (between the ray and the plane), n: order of diffraction (1, 2, 3 …). Knowing λ and measuring θ gives d, and from the d values of different planes the edge a of the cell is found.</p><p><b>Density (6.5.5).</b> Once a and the type of cell are known, the density follows. Mass of one cell = (atoms per cell) × (mass of one atom) $= n\\times\\frac{M}{N_A}$; volume of a cubic cell $= a^3$. So</p><p style="text-align:center">$\\rho = \\frac{nM}{a^3 N_A}$</p><p>with n = 1, 2 or 4 (for an ionic crystal, n is the number of formula units per cell: 4 for NaCl, 1 for CsCl), M the molar mass in g mol⁻¹, $N_A = 6.022\\times10^{23}$ mol⁻¹, and a in cm to get ρ in g cm⁻³. The same equation, rearranged, gives a from ρ, n from ρ and a (and hence the type of cell), M from ρ and a, or N_A itself.</p>',
        fig: FIG_BRAGG, cap: 'X-rays reflected by two neighbouring planes. The lower ray travels CB + BD = 2d sin θ further; the reflections reinforce when this equals a whole number of wavelengths.',
        f: [
          ['Bragg’s equation', '$n\\lambda = 2d\\sin\\theta$, so $d = \\frac{n\\lambda}{2\\sin\\theta}$'],
          ['Density of a cubic crystal', '$\\rho = \\frac{nM}{a^3 N_A}$'],
          ['Edge from density', '$a = \\left(\\frac{nM}{\\rho N_A}\\right)^{1/3}$'],
          ['Atoms in mass m', '$N = \\frac{m}{\\rho a^3}\\times n$ (number of cells in the volume m/ρ, times atoms per cell)'],
          ['Units', '1 pm = 10⁻¹² m = 10⁻¹⁰ cm; 1 Å = 10⁻⁸ cm = 100 pm; 1 g cm⁻³ = 1000 kg m⁻³'],
          ['Avogadro number', '$N_A = 6.022\\times10^{23}\\,\\text{mol}^{-1}$']
        ],
        der: [
          {
            kind: 'Derivation', h: 'Derive the expression for the density of a cubic crystal, ρ = nM/(a³N_A)',
            steps: [
              'Let the edge of the cubic unit cell be a. Volume of the unit cell $= a^3$.',
              'Let M be the molar mass. The mass of one atom (or formula unit) $= \\frac{M}{N_A}$.',
              'If the cell contains n atoms (1 for sc, 2 for bcc, 4 for fcc), mass of the unit cell $= n\\times\\frac{M}{N_A}$.',
              'Density = mass of unit cell ÷ volume of unit cell: $\\rho = \\frac{nM/N_A}{a^3} = \\frac{nM}{a^3 N_A}$.',
              'With M in g mol⁻¹ and a in cm, ρ comes out in g cm⁻³.'
            ],
            res: '$\\rho = \\frac{nM}{a^3 N_A}$'
          }
        ],
        ex: [
          ['Barium has a bcc unit cell with edge 508 pm. Find its density. (Ba = 137.3 g mol⁻¹; worked example of the book)', 'n = 2, a = 508 pm = 5.08 × 10⁻⁸ cm, $a^3 = 1.311\\times10^{-22}$ cm³.<br>$\\rho = \\frac{nM}{a^3 N_A} = \\frac{2\\times137.3}{1.311\\times10^{-22}\\times6.022\\times10^{23}} = \\frac{274.6}{78.95} = $ <b>3.48 g cm⁻³</b> (about 3.5).'],
          ['An element has a bcc structure with cell edge 288 pm and density 7.2 g cm⁻³. How many atoms are there in 208 g of it? (Book-back)', 'Volume of 208 g $= \\frac{208}{7.2} = 28.89$ cm³.<br>Volume of a cell: $a^3 = (2.88\\times10^{-8})^3 = 2.389\\times10^{-23}$ cm³.<br>Number of cells $= \\frac{28.89}{2.389\\times10^{-23}} = 1.209\\times10^{24}$.<br>Atoms = 2 × cells = <b>2.42 × 10²⁴</b>.'],
          ['KF has an fcc (NaCl-type) structure with density 2.48 g cm⁻³. Find the distance between K⁺ and F⁻. (K = 39.1, F = 19.0)', 'M = 58.1 g mol⁻¹; n = 4 formula units.<br>$a^3 = \\frac{nM}{\\rho N_A} = \\frac{4\\times58.1}{2.48\\times6.022\\times10^{23}} = 1.556\\times10^{-22}$ cm³, so a = 5.38 × 10⁻⁸ cm = 538 pm.<br>In the NaCl structure K⁺ and F⁻ alternate along the edge, so the K⁺–F⁻ distance $= \\frac{a}{2} = $ <b>269 pm</b>.'],
          ['X-rays of wavelength 154 pm give a first-order reflection at θ = 22.5°. Find the interplanar spacing.', '$d = \\frac{n\\lambda}{2\\sin\\theta} = \\frac{1\\times154}{2\\times\\sin22.5^\\circ} = \\frac{154}{2\\times0.3827} = $ <b>201 pm</b>.']
        ],
        rules: [['Convert a to cm before cubing: pm × 10⁻¹⁰, Å × 10⁻⁸.', 'The most common slip: cubing pm and dividing by 6.022 × 10²³ gives a nonsense density.'], ['For ionic crystals, n counts formula units, not ions.', 'NaCl: 4 NaCl per cell (4 Na⁺ + 4 Cl⁻). CsCl: 1 CsCl per cell.']],
        hooks: [['“nM over a-cubed N-A”', 'Mass of n atoms over the volume of one cell.'], ['Bragg: “n lambda equals 2 d sine theta”', 'θ is measured from the plane, not from the normal.']],
        mist: ['Leaving a in pm (or using 10⁻¹² for cm). 1 pm = 10⁻¹⁰ cm.', 'Using n = 8 for NaCl (counting ions). Use the number of formula units, 4.', 'Taking θ in Bragg’s equation as the angle with the normal. It is the glancing angle with the plane.'],
        board: 'A 2-mark or 3-mark numerical from this section is likely: density from edge, atoms in a given mass, or edge from density. One-mark MCQs ask for unit cells in a given mass or the density of a bcc metal.',
        ask: ['1 mark: number of unit cells in 8 g of a bcc element', '3 marks: atoms in 208 g of a bcc element', '3 marks: density of CsCl from its edge', '2 marks: state Bragg’s equation'],
        lab: 'densitycalc'
      },
      {
        id: 'pack2d', icon: '⚪', name: 'Packing in crystals: one and two dimensions', sec: '6.6, 6.6.1 and 6.6.2',
        idea: '<p>Treat the particles as hard, equal spheres and ask how closely they can be packed (6.6). Close packing gives the most efficient use of space and the strongest attraction between neighbours.</p><p><b>One dimension (6.6.1).</b> Spheres in a row, each touching two neighbours: coordination number <b>2</b>.</p><p><b>Two dimensions (6.6.2).</b> Rows can be stacked to make a layer in two ways:</p><ul><li><b>AAA… type (square close packing):</b> the second row sits exactly over the first, the third over the second, and so on. The centres form squares; each sphere touches <b>4</b> others. About 78.5% of the area is covered ($\\frac{\\pi}{4}$).</li><li><b>ABAB… type (hexagonal close packing):</b> the second row sits in the dips of the first, the third row lines up with the first. The centres form equilateral triangles (hexagons around each sphere); each sphere touches <b>6</b> others. About 90.7% of the area is covered ($\\frac{\\pi}{2\\sqrt{3}}$), so this is the <b>closer packing</b>. The triangular hollows left between three spheres are where the next layer goes.</li></ul>',
        fig: FIG_2D, cap: 'Square (AAA) and hexagonal (ABAB) layers. The orange sphere touches 4 neighbours in the square layer and 6 in the hexagonal layer.',
        f: [
          ['Linear packing', 'each sphere touches 2 neighbours'],
          ['Square close packing (AAA)', '2-D coordination number 4; area covered π/4 = 78.5%'],
          ['Hexagonal close packing in a layer (ABAB)', '2-D coordination number 6; area covered π/(2√3) = 90.7%'],
          ['Coordination number', 'the number of nearest neighbours touching a particle']
        ],
        ex: [
          ['What is the two-dimensional coordination number of a molecule in a square close-packed layer? (Book-back)', 'In a square close-packed (AAA) layer each sphere touches one sphere on each side in its own row and one above and one below: coordination number <b>4</b>.'],
          ['Show that hexagonal packing of a layer covers about 90.7% of the area.', 'Take one equilateral triangle joining the centres of three touching spheres of radius r. Side = 2r, area $= \\frac{\\sqrt{3}}{4}(2r)^2 = \\sqrt{3}r^2$.<br>Each corner holds a 60° sector, so the three corners hold half a circle: $\\frac{\\pi r^2}{2}$.<br>Fraction $= \\frac{\\pi r^2/2}{\\sqrt{3}r^2} = \\frac{\\pi}{2\\sqrt{3}} = $ <b>0.907 (90.7%)</b>.']
        ],
        rules: [['Square layer: CN 4. Hexagonal layer: CN 6.', 'In three dimensions these become simple cubic (CN 6, from square layers stacked AAA) and hcp or ccp (CN 12, from hexagonal layers).']],
        hooks: [['Square = 4 corners = 4 neighbours; hexagon = 6 sides = 6 neighbours', 'The shape of the centres gives the coordination number.']],
        mist: ['Calling the AAA square layer “close packed in the most efficient way”. The hexagonal ABAB layer is the closer one.', 'Confusing the two-dimensional ABAB layer with three-dimensional hcp stacking. One is about rows in a layer, the other about layers in a crystal.'],
        board: 'Usually a one-mark or 2-mark question (two-dimensional coordination number in a square layer) and the first part of the 5-mark “explain AAA, ABAB and ABCABC packing with diagrams”.',
        ask: ['1 mark: CN in a square close-packed layer', '2 marks: compare square and hexagonal packing in two dimensions'],
        lab: 'packcalc'
      },
      {
        id: 'effic', icon: '📦', name: 'Packing efficiency of simple cubic, bcc and fcc', sec: '6.6.3, 6.6.4 and 6.6.5',
        idea: '<p><b>Packing efficiency</b> (packing fraction) is the percentage of the volume of a unit cell that is actually filled by its atoms:</p><p style="text-align:center">$\\text{packing efficiency} = \\frac{n\\times\\frac{4}{3}\\pi r^3}{a^3}\\times100$</p><p>Put in the atoms per cell and the r–a relation for each cell and a cancels, so each structure has one fixed value:</p><ul><li><b>Simple cubic arrangement (6.6.3):</b> square layers stacked AAA, each sphere directly over one below. Coordination number 6. Packing efficiency $\\frac{\\pi}{6}\\times100$ = <b>52.38%</b> as printed in the book (with π = 22/7; with π = 3.1416 it is 52.36%). Only polonium crystallises this way.</li><li><b>Body-centred cubic arrangement (6.6.4):</b> coordination number 8. Packing efficiency $\\frac{\\sqrt{3}\\pi}{8}\\times100$ = <b>68%</b>; 32% is empty.</li><li><b>Face-centred cubic (cubic close packing, 6.6.5):</b> coordination number 12. Packing efficiency $\\frac{\\sqrt{2}\\pi}{6}\\times100$ = <b>74%</b>; 26% is empty. Hexagonal close packing has the same 74%.</li></ul><p>No arrangement of equal spheres can do better than 74%: ccp and hcp are the closest possible packings.</p>',
        fig: FIG_RA, cap: 'The atoms touch along the edge (sc), the body diagonal (bcc) and the face diagonal (fcc); the packing-efficiency derivations start from these contacts.',
        f: [
          ['Packing efficiency', '$\\frac{n\\times\\frac{4}{3}\\pi r^3}{a^3}\\times100$'],
          ['Simple cubic', '$\\frac{\\pi}{6} = 52.38\\%$ (book), CN 6, 47.6% empty'],
          ['Body-centred cubic', '$\\frac{\\sqrt{3}\\pi}{8} = 68\\%$, CN 8, 32% empty'],
          ['fcc / ccp and hcp', '$\\frac{\\sqrt{2}\\pi}{6} = 74\\%$, CN 12, 26% empty'],
          ['Order of efficiency', 'sc &lt; bcc &lt; fcc = hcp']
        ],
        der: [
          {
            kind: 'Derivation', h: 'Packing efficiency of a simple cubic arrangement',
            steps: [
              'In simple cubic packing the atoms touch along the edge: $a = 2r$, so $r = \\frac{a}{2}$.',
              'Atoms per unit cell: $8\\times\\frac{1}{8} = 1$.',
              'Volume of the one sphere $= \\frac{4}{3}\\pi r^3 = \\frac{4}{3}\\pi\\left(\\frac{a}{2}\\right)^3 = \\frac{\\pi a^3}{6}$.',
              'Volume of the cube $= a^3$.',
              'Packing efficiency $= \\frac{\\pi a^3/6}{a^3}\\times100 = \\frac{100\\pi}{6} = 52.38\\%$ (book value).'
            ],
            res: 'Simple cubic: 52.38%, coordination number 6'
          },
          {
            kind: 'Derivation', h: 'Packing efficiency of a body-centred cubic arrangement',
            steps: [
              'Atoms per unit cell: $8\\times\\frac{1}{8} + 1 = 2$. The atoms touch along the body diagonal, not along the edge.',
              'Face diagonal: $\\sqrt{a^2 + a^2} = \\sqrt{2}a$. Body diagonal: $\\sqrt{(\\sqrt{2}a)^2 + a^2} = \\sqrt{3}a$.',
              'The body diagonal passes through r of one corner atom, the full diameter 2r of the centre atom and r of the opposite corner atom: $\\sqrt{3}a = 4r$, so $r = \\frac{\\sqrt{3}}{4}a$.',
              'Volume of one sphere $= \\frac{4}{3}\\pi\\left(\\frac{\\sqrt{3}a}{4}\\right)^3 = \\frac{4}{3}\\pi\\times\\frac{3\\sqrt{3}a^3}{64} = \\frac{\\sqrt{3}\\pi a^3}{16}$; volume of two spheres $= \\frac{\\sqrt{3}\\pi a^3}{8}$.',
              'Packing efficiency $= \\frac{\\sqrt{3}\\pi a^3/8}{a^3}\\times100 = \\frac{\\sqrt{3}\\pi}{8}\\times100 = 1.732\\times3.14\\times12.5 = 68\\%$.'
            ],
            res: 'bcc: 68% filled, 32% empty, coordination number 8'
          },
          {
            kind: 'Derivation', h: 'Packing efficiency of a face-centred cubic (ccp) arrangement',
            steps: [
              'Atoms per unit cell: $8\\times\\frac{1}{8} + 6\\times\\frac{1}{2} = 4$.',
              'The face-centre atom touches the corner atoms along the face diagonal: $\\sqrt{2}a = 4r$, so $r = \\frac{\\sqrt{2}}{4}a$.',
              'Volume of one sphere $= \\frac{4}{3}\\pi\\left(\\frac{\\sqrt{2}a}{4}\\right)^3 = \\frac{4}{3}\\pi\\times\\frac{2\\sqrt{2}a^3}{64} = \\frac{\\sqrt{2}\\pi a^3}{24}$.',
              'Volume of four spheres $= \\frac{\\sqrt{2}\\pi a^3}{6}$.',
              'Packing efficiency $= \\frac{\\sqrt{2}\\pi a^3/6}{a^3}\\times100 = \\frac{1.414\\times3.14\\times100}{6} = 74\\%$.'
            ],
            res: 'fcc (ccp): 74% filled, 26% empty, coordination number 12 (hcp has the same 74%)'
          }
        ],
        ex: [
          ['What fraction of a bcc unit cell is empty? (Book-back MCQ)', 'Packing efficiency of bcc is 68%, so the vacant space is 100 − 68 = <b>32%</b>.'],
          ['For the same edge a, find the ratio of the radii of the atoms in sc, bcc and fcc cells.', 'sc $\\frac{a}{2}$, bcc $\\frac{\\sqrt{3}}{4}a$, fcc $\\frac{\\sqrt{2}}{4}a$: ratio <b>0.5a : 0.433a : 0.354a</b>.'],
          ['An element (molar mass 60 g mol⁻¹) has an fcc cell of edge 4 Å. Find its density and the volume of the cell actually filled by atoms.', '$\\rho = \\frac{4\\times60}{(4\\times10^{-8})^3\\times6.022\\times10^{23}} = \\frac{240}{38.54} = $ <b>6.23 g cm⁻³</b>.<br>Cell volume $= 64\\times10^{-24}$ cm³; filled volume $= 0.74\\times64\\times10^{-24} = $ <b>4.74 × 10⁻²³ cm³</b>.']
        ],
        rules: [['The three numbers: 52, 68, 74.', 'Empty space: 48, 32, 26. Both lists appear as MCQ options.'], ['Packing efficiency does not depend on the element or on a.', 'It depends only on the type of packing; that is why a cancels in every derivation.']],
        hooks: [['“52 Cards, 68 Bones, 74 Trombones”', 'sc 52%, bcc 68%, fcc 74%.'], ['π over 6, root 3 π over 8, root 2 π over 6', 'The exact packing fractions of sc, bcc and fcc.']],
        mist: ['Using $a = 2r$ for bcc or fcc. Only simple cubic atoms touch along the edge.', 'Forgetting to multiply the volume of one sphere by n (2 for bcc, 4 for fcc).', 'Writing hcp as less efficient than ccp. Both are 74%.'],
        board: 'A 5-mark or 3-mark derivation (calculate the percentage efficiency of packing in a bcc crystal, or in simple cubic) is a standard question; one-mark questions ask the vacant space in bcc or the fraction π/6.',
        ask: ['1 mark: vacant space in bcc', '1 mark: fraction occupied in simple cubic', '3 marks: packing efficiency of simple cubic', '5 marks: packing efficiency of bcc (or fcc)'],
        lab: 'packorder'
      },
      {
        id: 'close', icon: '🥞', name: 'Three-dimensional close packing: hcp and ccp', sec: '6.6.5',
        idea: '<p>Start with a hexagonal close-packed layer, A. Each sphere is surrounded by six triangular hollows, and only half of them (alternate ones) can be used at a time by the next layer.</p><ul><li><b>Second layer, B:</b> its spheres sit in one set of hollows of layer A (marked b). The other set of hollows of A (marked c) is not covered by a B sphere; it lies under a hollow of B.</li><li><b>Third layer, two choices:</b><ol><li>Spheres placed directly over the spheres of A: the pattern <b>ABAB…</b> gives <b>hexagonal close packing (hcp)</b>. Examples Mg, Zn, Be, Cd, Ti.</li><li>Spheres placed over the c hollows, a position used by neither A nor B: the pattern <b>ABCABC…</b> gives <b>cubic close packing (ccp)</b>, which is the same as the <b>face-centred cubic</b> lattice. Examples Cu, Ag, Au, Al, Ni, Pb.</li></ol></li></ul><p>In both, each sphere touches 6 in its own layer, 3 above and 3 below: <b>coordination number 12</b>, and both fill <b>74%</b> of space. An hcp unit cell (a hexagonal prism) holds 12 × ⅙ + 2 × ½ + 3 = <b>6</b> atoms; the fcc cell of ccp holds 4.</p><p>Stacking square (AAA) layers directly over each other instead gives the <b>simple cubic</b> arrangement (CN 6), and a body-centred arrangement gives bcc (CN 8); neither is close packed.</p>',
        fig: FIG_STACK, cap: 'Side-view sketch of the two stacking sequences. In hcp the third layer repeats the first (ABAB…); in ccp it takes a third position, C, and the fourth repeats A (ABCABC…).',
        f: [
          ['hcp', 'ABAB… stacking; CN 12; 74%; hexagonal cell with 6 atoms (Mg, Zn, Cd, Be)'],
          ['ccp (fcc)', 'ABCABC… stacking; CN 12; 74%; cubic cell with 4 atoms (Cu, Ag, Au, Al)'],
          ['Simple cubic (from AAA square layers)', 'CN 6; 52.38%; only polonium'],
          ['bcc', 'CN 8; 68%; not close packed (Na, K, Fe, W)'],
          ['hcp unit cell', '12 corners × ⅙ + 2 face centres × ½ + 3 inside = 6 atoms']
        ],
        ex: [
          ['How do hexagonal close packing and cubic close packing differ? (Book-back)', '<b>Same:</b> both are built from hexagonal close-packed layers; coordination number 12; 74% packing efficiency.<br><b>Different:</b> hcp: third layer directly over the first, sequence ABAB…, hexagonal unit cell (6 atoms), e.g. Mg, Zn. ccp: third layer over the hollows not used by the first two layers, sequence ABCABC…, cubic (fcc) unit cell (4 atoms), e.g. Cu, Ag.'],
          ['Show that an hcp unit cell contains 6 atoms.', 'The hexagonal prism has 12 corner atoms, each shared by 6 cells: 12 × ⅙ = 2. Two face-centre atoms (top and bottom hexagons), each shared by 2 cells: 2 × ½ = 1. Three atoms of the middle layer lie wholly inside: 3. Total = 2 + 1 + 3 = <b>6</b>.']
        ],
        rules: [['ABAB = hcp, ABCABC = ccp = fcc.', 'The only difference is where the third layer goes.'], ['Close packed means CN 12 and 74%.', 'bcc (CN 8) and simple cubic (CN 6) are not close packed.']],
        hooks: [['“A-B, A-B: Hexagon’s Happy; A-B-C: Cubic’s Complete”', 'Two-layer repeat is hcp; three-layer repeat is ccp.']],
        mist: ['Saying ccp and fcc are different structures. ccp is fcc, viewed along the body diagonal.', 'Writing CN 8 for hcp. All close packing has CN 12.', 'Drawing ABCABC with the third layer over the first. That is ABAB (hcp).'],
        board: 'Asked as a 3-mark “how do hcp and ccp differ?” and as the second half of the 5-mark “explain AAA, ABAB and ABCABC types of three-dimensional packing with neat diagrams”.',
        ask: ['1 mark: coordination number in hcp', '3 marks: difference between hcp and ccp', '5 marks: AAA, ABAB and ABCABC packing with diagrams']
      },
      {
        id: 'voids', icon: '🕳️', name: 'Tetrahedral and octahedral voids', sec: '6.6.5 (voids)',
        idea: '<p>Even close packing leaves 26% of space empty, in holes called <b>voids</b> (interstitial sites). When layer B is placed on layer A, two kinds of void appear:</p><ul><li><b>Tetrahedral void (T):</b> where a sphere of one layer sits on a hollow of three spheres of the other layer. The four sphere centres form a <b>tetrahedron</b>; a particle in the void has <b>4</b> neighbours.</li><li><b>Octahedral void (O):</b> where a triangular hollow of layer A is covered by a triangular hollow of layer B (pointing the other way). The six sphere centres form an <b>octahedron</b>; a particle in the void has <b>6</b> neighbours.</li></ul><p><b>How many?</b> If there are n close-packed spheres, there are <b>n octahedral voids</b> and <b>2n tetrahedral voids</b>. In one fcc cell (n = 4): 4 octahedral voids (1 at the body centre + 12 edge centres × ¼ = 3) and 8 tetrahedral voids (one inside each small cube of side a/2, on the body diagonals).</p><p><b>How big?</b> For spheres of radius R, the largest sphere that fits is 0.225R in a tetrahedral void and 0.414R in an octahedral void (derived below): octahedral voids are larger.</p><p><b>Formulas from voids.</b> Many ionic solids are a close-packed array of the larger ion with the smaller ion in some of the voids. Count: spheres n, octahedral n, tetrahedral 2n, multiply by the fraction occupied, and reduce. NaCl: Cl⁻ ccp, Na⁺ in all octahedral voids, 1 : 1. ZnS (zinc blende): S²⁻ ccp, Zn²⁺ in half the tetrahedral voids, 1 : 1. CaF₂ (fluorite): Ca²⁺ ccp, F⁻ in all tetrahedral voids, 1 : 2.</p>',
        fig: FIG_VOIDS, cap: 'Left: layer B (orange, translucent) on layer A (navy). Under each B sphere is a tetrahedral void (T); where hollows of both layers coincide is an octahedral void (O). Right: the two void shapes.',
        f: [
          ['Tetrahedral void', 'surrounded by 4 spheres; CN 4; fits a sphere of 0.225R; 2n per n spheres'],
          ['Octahedral void', 'surrounded by 6 spheres; CN 6; fits a sphere of 0.414R; n per n spheres'],
          ['Voids in one fcc cell', '4 octahedral (body centre + 12 edge centres × ¼), 8 tetrahedral'],
          ['Ratio of spheres to tetrahedral voids', '1 : 2 (and to octahedral voids 1 : 1)'],
          ['NaCl, ZnS, CaF₂', 'Na⁺ in all O voids of Cl⁻ ccp; Zn²⁺ in half the T voids of S²⁻ ccp; F⁻ in all T voids of Ca²⁺ ccp']
        ],
        der: [
          {
            kind: 'Derivation', h: 'Size of the octahedral and tetrahedral voids in terms of the sphere radius R',
            steps: [
              '<b>Octahedral void.</b> Cut through the void and four of the six spheres: their centres form a square of side 2R (neighbouring spheres touch). A sphere of radius r in the void touches all four.',
              'Along the diagonal of the square: $2\\sqrt{2}R = 2(R + r)$, so $r = (\\sqrt{2} - 1)R = 0.414R$.',
              '<b>Tetrahedral void.</b> Place the four spheres at alternate corners of a small cube of edge x. Two of them touch along a face diagonal: $\\sqrt{2}x = 2R$, so $x = \\sqrt{2}R$.',
              'The void is at the centre of this cube, so the distance from the void centre to each sphere centre is half the body diagonal: $\\frac{\\sqrt{3}}{2}x = R + r$, that is $\\sqrt{3}\\times\\sqrt{2}R = 2R + 2r$.',
              '$r = \\left(\\frac{\\sqrt{6}}{2} - 1\\right)R = (1.2247 - 1)R = 0.225R$.'
            ],
            res: 'octahedral void: r = 0.414R; tetrahedral void: r = 0.225R'
          }
        ],
        ex: [
          ['Atoms of M form ccp and atoms of N occupy one-third of the tetrahedral voids. Find the formula. (Book-back)', 'Let M = n. Tetrahedral voids = 2n; N = ⅓ × 2n = ⅔n.<br>M : N = n : ⅔n = 3 : 2, formula <b>M₃N₂</b>.'],
          ['Oxide ions form ccp; cations A occupy one-eighth of the tetrahedral voids and cations B half the octahedral voids. Find the formula.', 'O²⁻ = n. A = ⅛ × 2n = n/4. B = ½ × n = n/2.<br>A : B : O = ¼ : ½ : 1 = 1 : 2 : 4, formula <b>AB₂O₄</b> (the spinel formula, as in MgAl₂O₄).'],
          ['How do tetrahedral voids differ from octahedral voids? (Book-back)', 'Tetrahedral: formed by 4 spheres (one sphere over a hollow of three); coordination 4; smaller, fits 0.225R; 2n voids per n spheres.<br>Octahedral: formed by 6 spheres (a hollow of three over a hollow of three, turned); coordination 6; larger, fits 0.414R; n voids per n spheres.']
        ],
        rules: [['n spheres: n octahedral, 2n tetrahedral.', 'Tetrahedral voids are more numerous but smaller.'], ['Formula questions: write the spheres as n, voids as n or 2n, multiply by the fraction filled, clear fractions.', 'Then check the charges balance if the ions are given.']],
        hooks: [['Tetra = 4 walls, 2 per sphere; Octa = 6 walls, 1 per sphere', 'Shape names give the coordination numbers.']],
        mist: ['Reversing the counts: writing 2n octahedral voids. It is n octahedral and 2n tetrahedral.', 'Saying tetrahedral voids are larger because they are more numerous. They are smaller (0.225R against 0.414R).'],
        board: 'Asked as one-mark MCQs (ratio of atoms to tetrahedral holes is 1 : 2; formula M₃N₂), a 3-mark “how do tetrahedral voids differ from octahedral voids?”, and as part of packing answers.',
        ask: ['1 mark: number of tetrahedral voids for n spheres', '1 mark: formula from voids occupied', '3 marks: tetrahedral versus octahedral voids'],
        lab: 'packcalc'
      },
      {
        id: 'ratio', icon: '📏', name: 'Radius ratio and the structure of ionic solids', sec: 'Radius ratio, after 6.6.5 (Table 6.3)',
        idea: '<p>The structure of an ionic compound depends on its stoichiometry and on the <b>sizes of the ions</b>. Usually the larger anions are close packed and the smaller cations sit in the voids. A cation is stable in a void only if it is large enough to touch all the anions around it; if it is too small it would rattle, and the anions, touching each other, would repel. So the <b>radius ratio</b> $\\frac{r_{C^+}}{r_{A^-}}$ decides how many anions a cation can have around it, its coordination number (Table 6.3):</p><div class="oc-scroll"><table class="oc-tbl"><tr><th>Radius ratio</th><th>Coordination number</th><th>Arrangement</th><th>Example</th></tr><tr><td>0.155 to 0.225</td><td>3</td><td>trigonal planar</td><td>B₂O₃</td></tr><tr><td>0.225 to 0.414</td><td>4</td><td>tetrahedral</td><td>ZnS</td></tr><tr><td>0.414 to 0.732</td><td>6</td><td>octahedral</td><td>NaCl</td></tr><tr><td>0.732 to 1.0</td><td>8</td><td>cubic</td><td>CsCl</td></tr></table></div><p>Each lower limit is the ratio at which the cation just touches all its neighbours: 0.155 (trigonal), 0.225 (tetrahedral), 0.414 (octahedral), 0.732 (cubic). NaCl: $\\frac{95}{181} = 0.525$, CN 6 (rock salt, 6 : 6). CsCl: $\\frac{169}{181} = 0.934$, CN 8 (8 : 8). ZnS: $\\frac{74}{184} = 0.40$, CN 4 (4 : 4). In CaF₂ the Ca²⁺ ions have CN 8 and the F⁻ ions CN 4 (twice as many F⁻ as Ca²⁺).</p><p>The radius ratio rule is a guide: a few compounds do not follow it exactly, but in the +2 paper use the table.</p>',
        fig: FIG_RR, cap: 'The two limiting cases derived below: a cation that just touches four anions in the plane of an octahedral hole (0.414), and one that just touches the eight corner anions of a cube (0.732).',
        figs: [{ svg: FIG_IONIC, cap: 'NaCl: Cl⁻ in an fcc arrangement with Na⁺ in all the octahedral voids (edge centres and body centre). CsCl: Cl⁻ at the corners and Cs⁺ at the body centre.' }],
        f: [
          ['Radius ratio', '$\\frac{r_{C^+}}{r_{A^-}}$, cation radius over anion radius'],
          ['0.155 to 0.225', 'CN 3, trigonal planar (B₂O₃)'],
          ['0.225 to 0.414', 'CN 4, tetrahedral (ZnS)'],
          ['0.414 to 0.732', 'CN 6, octahedral (NaCl)'],
          ['0.732 to 1.0', 'CN 8, cubic (CsCl)'],
          ['NaCl and CsCl cells', 'NaCl: 4 formula units, 6 : 6. CsCl: 1 formula unit, 8 : 8. CaF₂: 8 : 4.']
        ],
        der: [
          {
            kind: 'Derivation', h: 'Limiting radius ratios for octahedral (0.414) and cubic (0.732) coordination',
            fig: FIG_RR,
            steps: [
              'Let the anion radius be R and the cation radius r, with the anions just touching each other and the cation.',
              '<b>Octahedral (CN 6).</b> Four of the six anions lie in a square through the cation; adjacent anions touch, so the side is 2R. The diagonal $= 2\\sqrt{2}R$ and passes through the cation: $2\\sqrt{2}R = 2R + 2r$.',
              'So $\\frac{r}{R} = \\sqrt{2} - 1 = 0.414$.',
              '<b>Cubic (CN 8).</b> Eight anions at the corners of a cube touch along the edge: a = 2R. The body diagonal $\\sqrt{3}a$ passes through the cation: $\\sqrt{3}\\times2R = 2R + 2r$.',
              'So $\\frac{r}{R} = \\sqrt{3} - 1 = 0.732$. (The same method gives $\\frac{2}{\\sqrt{3}} - 1 = 0.155$ for trigonal and $\\frac{\\sqrt{6}}{2} - 1 = 0.225$ for tetrahedral.)'
            ],
            res: 'Limiting ratios: 0.155 (CN 3), 0.225 (CN 4), 0.414 (CN 6), 0.732 (CN 8)'
          }
        ],
        ex: [
          ['The radius of Na⁺ is 95 pm and that of Cl⁻ is 181 pm. Predict the coordination number of Na⁺. (PTA)', '$\\frac{r_+}{r_-} = \\frac{95}{181} = 0.525$. This lies between 0.414 and 0.732: coordination number <b>6</b> (octahedral).'],
          ['An ionic compound AB has ionic radii 0.98 Å (A⁺) and 1.81 Å (B⁻). Find the coordination number of each ion. (Book-back)', '$\\frac{0.98}{1.81} = 0.541$, between 0.414 and 0.732: coordination number <b>6</b> for each ion (1 : 1 compound, NaCl type).'],
          ['XY has the NaCl structure and the radius of X⁺ is 100 pm. What is the largest radius Y⁻ can have? (Book-back)', 'For CN 6 the ratio must be at least 0.414: $\\frac{100}{r_-} \\ge 0.414$, so $r_- \\le \\frac{100}{0.414} = $ <b>241.5 pm</b>.']
        ],
        rules: [['Ratio boundaries: 0.155, 0.225, 0.414, 0.732.', 'Learn them with the numbers 3, 4, 6, 8 and the examples B₂O₃, ZnS, NaCl, CsCl.'], ['Ratio is always cation over anion (small over large).', 'If you divide the other way you get a number above 1, a sure sign of a slip.']],
        hooks: [['“0.225, 0.414, 0.732”: √(3/2) − 1, √2 − 1, √3 − 1', 'Each limit is a square root minus one.'], ['Bigger cation, more neighbours', 'As r₊/r₋ rises, CN goes 3, 4, 6, 8.']],
        mist: ['Putting the anion radius on top. The radius ratio is r(cation)/r(anion).', 'Saying CsCl has CN 6. Cs⁺ is large (ratio 0.93), so CN 8.', 'Giving 4 and 8 for fluorite (CaF₂). It is Ca²⁺ 8 and F⁻ 4.'],
        board: 'Typical one-mark questions: coordination number from given radii (Na⁺ 95 pm, Cl⁻ 181 pm gives 6), the largest anion for an NaCl-type structure (100/0.414), coordination numbers in fluorite (8 and 4). A 2-mark or 3-mark answer may ask what the radius ratio is and how it fixes the structure.',
        ask: ['1 mark: CN from radii', '1 mark: anion radius limit for NaCl type', '2 marks: what is radius ratio? give the table'],
        lab: 'packcalc'
      },
      {
        id: 'stoich', icon: '🔍', name: 'Imperfections in solids: point defects, Schottky and Frenkel', sec: '6.7, 6.7.1 and 6.7.2',
        idea: '<p>A perfect crystal, with every particle in place, could exist only at absolute zero. Real crystals have <b>imperfections (defects)</b>: departures from the perfectly ordered arrangement. When the irregularity is around a single point (a missing particle, a particle in the wrong place, a foreign particle), it is a <b>point defect</b>. Defects matter: they change density, colour, conductivity and magnetic properties.</p><p>Point defects are of three kinds: <b>stoichiometric defects</b> (the formula is unchanged), <b>non-stoichiometric defects</b> (the ratio of cations to anions changes) and <b>impurity defects</b>. The two stoichiometric defects in ionic solids are:</p><ul><li><b>Schottky defect (6.7.1):</b> an <b>equal number of cations and anions are missing</b> from their lattice sites, so the crystal stays electrically neutral and the stoichiometry is unchanged. Because ions are lost from the crystal, its <b>density decreases</b>. Found in ionic solids whose cation and anion are of <b>similar size</b> with high coordination numbers: NaCl, KCl, CsCl, AgBr. Example: for vanadium monoxide (VO) the density from the cell is 6.5 g cm⁻³ but the measured density is 5.6 g cm⁻³, about 14% of the sites are vacant.</li><li><b>Frenkel defect (6.7.2):</b> an ion (usually the <b>smaller cation</b>) <b>leaves its lattice site and occupies an interstitial position</b>. No ion leaves the crystal, so the <b>density is unchanged</b>. Found where the cation and anion differ greatly in size, with low coordination: ZnS (Zn²⁺), AgCl, AgI, AgBr (Ag⁺). AgBr shows both Schottky and Frenkel defects.</li></ul><p>Both kinds of vacancy let ions hop from site to site, so they allow a small ionic conductivity in the solid.</p>',
        fig: FIG_SF, cap: 'Schottky: one cation site and one anion site empty. Frenkel: the cation has moved from its site into an interstitial position between four ions.',
        f: [
          ['Point defect', 'an irregularity in the arrangement of particles around a point in a crystal'],
          ['Stoichiometric defect', 'the ratio of cations to anions stays as in the formula (Schottky, Frenkel)'],
          ['Schottky defect', 'equal numbers of cation and anion vacancies; density decreases; similar-sized ions (NaCl, KCl, CsCl, AgBr)'],
          ['Frenkel defect', 'ion (usually cation) shifts to an interstitial site; density unchanged; ions of very different size (ZnS, AgCl, AgBr, AgI)'],
          ['% vacancy from density', '$\\frac{\\rho_{theoretical} - \\rho_{observed}}{\\rho_{theoretical}}\\times100$']
        ],
        ex: [
          ['Vanadium monoxide has a calculated density of 6.5 g cm⁻³ and an observed density of 5.6 g cm⁻³. What fraction of the sites is vacant, and which defect is this?', '$\\frac{6.5 - 5.6}{6.5}\\times100 = \\frac{0.9}{6.5}\\times100 = 13.8\\%$, about <b>14%</b> of the sites are vacant. A lower density with the formula unchanged shows a <b>Schottky</b> defect.'],
          ['Give two differences between Schottky and Frenkel defects.', '1. Schottky: equal numbers of cations and anions missing from the crystal; Frenkel: an ion moves from its site to an interstitial site.<br>2. Schottky lowers the density; Frenkel leaves the density unchanged.<br>3. Schottky: ions of similar size (NaCl, KCl); Frenkel: ions of very different size (ZnS, AgCl).']
        ],
        rules: [['Schottky: ions go out, density goes down.', 'Frenkel: ion moves inside, density stays.'], ['AgBr is the exception that shows both.', 'Ag⁺ is small enough to move into interstitial sites, and the crystal also has Schottky pairs.']],
        hooks: [['Schottky = Same size, Subtract a pair', 'Similar-sized ions; one cation and one anion leave.'], ['Frenkel = Free to roam inside', 'The small cation moves into an interstitial site.']],
        mist: ['Saying a Frenkel defect lowers the density. No ion leaves, so the density is unchanged.', 'Writing that Schottky defect leaves unequal numbers of cations and anions missing. They are equal, keeping the crystal neutral.', 'Placing NaCl under Frenkel defects. NaCl shows Schottky defects; its ions are of similar size.'],
        board: 'A 5-mark question (explain Schottky and Frenkel defects with diagrams, or differentiate them) is a standard long answer from this unit. One-mark MCQs and an assertion-reason on density are common.',
        ask: ['1 mark: Schottky defect is observed when ...', '2 marks: what are point defects?', '3 marks: explain Schottky defect', '5 marks: Schottky and Frenkel defects with diagrams'],
        lab: 'defectsort'
      },
      {
        id: 'nonstoich', icon: '🌈', name: 'Non-stoichiometric and impurity defects', sec: '6.7.3, 6.7.4 and 6.7.5',
        idea: '<p>In <b>non-stoichiometric</b> crystals the ratio of cations to anions differs from the ideal formula, yet the crystal is electrically neutral.</p><p><b>Metal excess defect (6.7.3)</b> (more metal than the formula):</p><ol><li><b>Anion vacancy occupied by an electron (F-centre).</b> When NaCl is heated in sodium vapour, Na atoms deposit on the surface and ionise; Cl⁻ ions diffuse to the surface to join the new Na⁺, leaving anion vacancies, and the electrons released by Na diffuse in and occupy these vacancies. A vacancy holding an electron is an <b>F-centre</b> (Farbe, German for colour). The electrons absorb visible light: NaCl turns <b>yellow</b>, KCl violet, LiCl pink. The formula becomes Na₁₊ₓCl.</li><li><b>Extra cation in an interstitial site.</b> On heating, white ZnO loses oxygen: the Zn²⁺ ions left over move into interstitial sites and the two electrons per Zn²⁺ stay in neighbouring interstitial sites. ZnO turns <b>yellow when hot</b> (white again on cooling); formula Zn₁₊ₓO.</li></ol><p>The trapped electrons can move, so metal-excess crystals conduct weakly.</p><p><b>Metal deficiency defect (6.7.4)</b> (less metal than the formula): found in compounds of metals with variable oxidation state. In ferrous oxide, some Fe²⁺ sites are vacant; for every missing Fe²⁺, two other Fe²⁺ become Fe³⁺ to keep the crystal neutral. The formula is FeₓO with x about 0.93 to 0.98 (Fe₀.₉₃O to Fe₀.₉₈O). NiO behaves similarly (Ni₀.₉₆O).</p><p><b>Impurity defect (6.7.5):</b> a foreign ion takes the place of a host ion. If molten NaCl containing a little SrCl₂ is crystallised, each Sr²⁺ replaces two Na⁺: it occupies one Na⁺ site and leaves the other vacant. So <b>each Sr²⁺ creates one cation vacancy</b>. Likewise CdCl₂ in AgCl: Cd²⁺ occupies an Ag⁺ site and creates one cation vacancy.</p>',
        fig: FIG_NS, cap: 'Metal excess by an electron in an anion vacancy (F-centre), metal excess by an extra cation and its electrons in interstitial sites (ZnO), and metal deficiency with one cation vacancy balanced by two Fe³⁺ (FeO).',
        f: [
          ['Non-stoichiometric defect', 'cation : anion ratio differs from the ideal formula; crystal still neutral'],
          ['F-centre', 'an anion vacancy occupied by an electron; gives colour (NaCl yellow, KCl violet, LiCl pink)'],
          ['Metal excess by extra cation', 'cation and electrons in interstitial sites: ZnO yellow when hot (Zn₁₊ₓO)'],
          ['Metal deficiency', 'cation vacancy balanced by a higher-charged cation: FeₓO (x = 0.93 to 0.98), Ni₀.₉₆O'],
          ['Impurity defect', 'foreign ion of different charge in the lattice: SrCl₂ in NaCl, CdCl₂ in AgCl; each M²⁺ makes one cation vacancy'],
          ['Cation vacancies on doping', 'per mole of host = (mol fraction of M²⁺) × N_A']
        ],
        rx: [
          ['Na(g) → Na⁺ + e⁻', 'NaCl heated in sodium vapour: Na⁺ joins Cl⁻ at the surface; the electron fills an anion vacancy (F-centre). Crystal turns yellow, Na₁₊ₓCl.'],
          ['ZnO →(Δ) Zn²⁺ + ½O₂ + 2e⁻', 'Heating zinc oxide: Zn²⁺ and 2e⁻ go to interstitial sites (metal excess); ZnO is yellow when hot. Written with whole numbers: 2ZnO → 2Zn²⁺ + O₂ + 4e⁻.'],
          ['2Fe²⁺ + ½O₂ → 2Fe³⁺ + O²⁻ (one Fe²⁺ site left vacant)', 'How FeO becomes FeₓO: oxygen taken up oxidises two Fe²⁺ to Fe³⁺; the new O²⁻ needs a cation site that stays empty (metal deficiency).'],
          ['SrCl₂ (dissolved in NaCl) → Sr²⁺ (on one Na⁺ site) + 2Cl⁻ + one Na⁺ vacancy', 'Impurity defect: crystallising NaCl with a little SrCl₂; each Sr²⁺ creates one cation vacancy.']
        ],
        ex: [
          ['Nickel oxide has the formula Ni₀.₉₆O₁.₀₀. What fractions of nickel exist as Ni²⁺ and Ni³⁺? (Book-back)', 'Let the number of Ni³⁺ be x; Ni²⁺ = 0.96 − x.<br>Neutrality with one O²⁻: $3x + 2(0.96 - x) = 2$, so $x + 1.92 = 2$, x = 0.08.<br>Ni³⁺ fraction $= \\frac{0.08}{0.96} = 0.0833$ = <b>8.33%</b>; Ni²⁺ = 0.88/0.96 = <b>91.67%</b>.'],
          ['Find the percentage of Fe³⁺ in Fe₀.₉₃O₁.₀₀. (Book-back MCQ)', '$3x + 2(0.93 - x) = 2$ gives x = 0.14.<br>% Fe³⁺ $= \\frac{0.14}{0.93}\\times100 = $ <b>15.05%</b>.'],
          ['NaCl is doped with 10⁻² mol% of SrCl₂. Find the concentration of cation vacancies. (Book-back)', '10⁻² mol% means 10⁻² mol SrCl₂ per 100 mol NaCl, i.e. 10⁻⁴ mol per mol of NaCl.<br>Each Sr²⁺ creates one cation vacancy: vacancies = 10⁻⁴ × 6.022 × 10²³ = <b>6.022 × 10¹⁹ per mol of NaCl</b>.']
        ],
        rules: [['Metal excess: extra electrons (F-centres) or extra cations; metal deficiency: missing cations with higher-charged ones.', 'Metal deficiency needs a metal with variable valency (Fe²⁺/Fe³⁺, Ni²⁺/Ni³⁺).'], ['Charge balance solves every non-stoichiometry numerical.', 'Let x be the higher-charged ion; total positive charge = total negative charge.']],
        hooks: [['F-centre: F for Farbe, colour', 'NaCl yellow, KCl violet, LiCl pink.'], ['ZnO: Zinc Yellow when hot, white when cold', 'Loses a little oxygen on heating; regains it on cooling.']],
        mist: ['Calling FeO a metal excess defect. FeₓO has less iron than the formula: metal deficiency.', 'Saying each Sr²⁺ in NaCl creates two vacancies. It replaces two Na⁺, takes one of their sites and leaves one vacancy.', 'Forgetting that the yellow colour of NaCl comes from electrons in anion vacancies, not from the Na⁺ or Cl⁻ ions themselves.'],
        board: 'A 3-mark or 5-mark “write a short note on metal excess and metal deficiency defects with an example of each” is common; MCQs ask which crystal shows metal deficiency (FeO), what causes the yellow colour of NaCl, and the percentage of Fe³⁺ in Fe₀.₉₃O. The SrCl₂ doping and Ni₀.₉₆O numericals come straight from the book-back.',
        ask: ['1 mark: crystal with metal deficiency defect', '1 mark: % Fe³⁺ in Fe₀.₉₃O', '3 marks: fraction of Ni²⁺ and Ni³⁺ in Ni₀.₉₆O', '5 marks: metal excess and metal deficiency defects'],
        lab: 'defectcalc'
      }
    ],
    sheet: [
      {
        h: 'Formulas', head: ['Quantity', 'Formula', 'Notes'],
        rows: [
          ['Atoms per cubic cell', '$n = \\frac{N_c}{8} + \\frac{N_f}{2} + \\frac{N_e}{4} + N_b$', 'sc 1, bcc 2, fcc 4'],
          ['Density', '$\\rho = \\frac{nM}{a^3 N_A}$', 'a in cm gives g cm⁻³'],
          ['Edge from density', '$a = \\left(\\frac{nM}{\\rho N_A}\\right)^{1/3}$', '1 pm = 10⁻¹⁰ cm'],
          ['Bragg’s equation', '$n\\lambda = 2d\\sin\\theta$', 'θ: glancing angle'],
          ['Radius and edge: sc', '$a = 2r$', 'r = 0.500a'],
          ['Radius and edge: bcc', '$\\sqrt{3}a = 4r$', 'r = 0.433a'],
          ['Radius and edge: fcc', '$\\sqrt{2}a = 4r$', 'r = 0.354a'],
          ['Packing efficiency', '$\\frac{n\\times\\frac{4}{3}\\pi r^3}{a^3}\\times100$', 'sc 52.38%, bcc 68%, fcc 74%'],
          ['Void radius (spheres of radius R)', 'tetrahedral 0.225R, octahedral 0.414R', 'voids: 2n and n'],
          ['Radius ratio', '$\\frac{r_{C^+}}{r_{A^-}}$', 'see the table below'],
          ['% vacant sites (Schottky)', '$\\frac{\\rho_{th} - \\rho_{obs}}{\\rho_{th}}\\times100$', 'VO: about 14%'],
          ['M³⁺ in MₓO', '$3y + 2(x - y) = 2$, so $y = 2 - 2x$', 'Fe₀.₉₃O: 15.05% Fe³⁺']
        ]
      },
      {
        h: 'The three cubic cells', head: ['Cell', 'Atoms per cell', 'CN', 'r in terms of a', 'Packing', 'Examples'],
        rows: [
          ['Simple cubic', '1', '6', 'a/2', '52.38%', 'Po'],
          ['Body-centred cubic', '2', '8', '√3a/4', '68%', 'Na, K, Fe, Cr, W, Ba'],
          ['Face-centred cubic (ccp)', '4', '12', '√2a/4', '74%', 'Cu, Ag, Au, Al, Ni, Pb'],
          ['Hexagonal close packed', '6 (hexagonal cell)', '12', 'a = 2r', '74%', 'Mg, Zn, Be, Cd']
        ],
        note: 'Sharing: corner ⅛, edge ¼, face ½, body 1. Nearest-neighbour distance = 2r.'
      },
      {
        h: 'Seven crystal systems', head: ['System', 'Edges', 'Angles', 'Bravais lattices', 'Example'],
        rows: [
          ['Cubic', 'a = b = c', 'α = β = γ = 90°', 'P, I, F', 'NaCl, Cu'],
          ['Tetragonal', 'a = b ≠ c', 'α = β = γ = 90°', 'P, I', 'white tin, TiO₂'],
          ['Orthorhombic', 'a ≠ b ≠ c', 'α = β = γ = 90°', 'P, C, I, F', 'rhombic S, KNO₃'],
          ['Hexagonal', 'a = b ≠ c', 'α = β = 90°, γ = 120°', 'P', 'graphite, ZnO'],
          ['Rhombohedral', 'a = b = c', 'α = β = γ ≠ 90°', 'P', 'calcite, HgS'],
          ['Monoclinic', 'a ≠ b ≠ c', 'α = γ = 90°, β ≠ 90°', 'P, C', 'monoclinic S'],
          ['Triclinic', 'a ≠ b ≠ c', 'α ≠ β ≠ γ ≠ 90°', 'P', 'K₂Cr₂O₇, CuSO₄·5H₂O']
        ],
        note: '7 systems, 14 Bravais lattices (3 + 2 + 4 + 1 + 1 + 2 + 1).'
      },
      {
        h: 'Radius ratio', head: ['r₊/r₋', 'CN', 'Shape', 'Example'],
        rows: [
          ['0.155 to 0.225', '3', 'trigonal planar', 'B₂O₃'],
          ['0.225 to 0.414', '4', 'tetrahedral', 'ZnS'],
          ['0.414 to 0.732', '6', 'octahedral', 'NaCl'],
          ['0.732 to 1.0', '8', 'cubic', 'CsCl']
        ]
      },
      {
        h: 'Defects at a glance', head: ['Defect', 'What happens', 'Effect', 'Examples'],
        rows: [
          ['Schottky', 'equal numbers of cations and anions missing', 'density decreases', 'NaCl, KCl, CsCl, AgBr'],
          ['Frenkel', 'ion (cation) moves to an interstitial site', 'density unchanged', 'ZnS, AgCl, AgBr, AgI'],
          ['Metal excess (F-centre)', 'anion vacancy holds an electron', 'colour (F-centres)', 'NaCl yellow, KCl violet'],
          ['Metal excess (interstitial)', 'extra cation and electrons in holes', 'colour, weak conduction', 'ZnO yellow when hot'],
          ['Metal deficiency', 'cation vacancy, higher-charged cation nearby', 'some M³⁺ present', 'FeₓO (x 0.93 to 0.98), Ni₀.₉₆O'],
          ['Impurity', 'M²⁺ replaces two M⁺: one cation vacancy', 'cation vacancies', 'SrCl₂ in NaCl, CdCl₂ in AgCl']
        ]
      },
      {
        h: 'Types of crystalline solid', head: ['Type', 'Particles and forces', 'Properties', 'Examples'],
        rows: [
          ['Ionic', 'ions; electrostatic', 'hard, brittle, high m.p.; conduct molten or in solution', 'NaCl, MgO, CaF₂'],
          ['Covalent network', 'atoms; covalent bonds', 'very hard, very high m.p., non-conductors', 'diamond, SiC, SiO₂'],
          ['Molecular', 'molecules; London, dipole or H-bond', 'soft, low m.p., non-conductors', 'I₂, naphthalene, NH₃(s), ice'],
          ['Metallic', 'cations in electron sea', 'conductors, lustrous, malleable', 'Cu, Fe, brass']
        ]
      }
    ],
    labs: [
      {
        id: 'densitycalc', icon: '⚖️', title: 'Density and unit cell calculator', desc: 'Fresh numbers every time: density from the edge, edge from the density, atoms in a given mass, finding the type of cubic cell, molar mass, and Bragg’s equation. Use N_A = 6.022 × 10²³ mol⁻¹.', type: 'calc',
        gens: [
          { name: 'Density from edge length', gen: function (R) {
            var e = pickEl(R), t = e[1], n = CELL[t].n, M = e[2], a = e[3], acm = a * 1e-10, a3 = Math.pow(acm, 3), rho = n * M / (a3 * NA);
            return { q: (e[0] === 'element X' ? 'An element X (molar mass <b>' + M + ' g mol⁻¹</b>)' : 'The metal ' + e[0] + ' (M = <b>' + M + ' g mol⁻¹</b>)') + ' crystallises in a <b>' + CELL[t].name + '</b> lattice with edge length <b>' + a + ' pm</b>. Find its density in g cm⁻³.', ans: rho, unit: 'g cm⁻³', dp: 2,
              steps: CELL[t].short + ': n = ' + n + '. a = ' + a + ' pm = ' + fm(a / 100, 2) + ' × 10⁻⁸ cm, so $a^3$ = ' + sci(a3, 4) + ' cm³.<br>$\\rho = \\frac{nM}{a^3 N_A}$ = (' + n + ' × ' + M + ') / (' + sci(a3, 4) + ' × 6.022 × 10²³)<br>= ' + fm(n * M, 2) + ' / ' + fm(a3 * NA, 3) + ' = <b>' + fm(rho, 2) + ' g cm⁻³</b>.' };
          } },
          { name: 'Edge length from density', gen: function (R) {
            var e = pickEl(R), t = e[1], n = CELL[t].n, M = e[2], rho0 = n * M / (Math.pow(e[3] * 1e-10, 3) * NA), rho = Math.round(rho0 * 100) / 100, a3 = n * M / (rho * NA), a = Math.pow(a3, 1 / 3) * 1e10;
            return { q: (e[0] === 'element X' ? 'An element X (molar mass <b>' + M + ' g mol⁻¹</b>)' : e[0].charAt(0).toUpperCase() + e[0].slice(1) + ' (M = <b>' + M + ' g mol⁻¹</b>)') + ' has a <b>' + CELL[t].name + '</b> structure and density <b>' + rho + ' g cm⁻³</b>. Find the edge length of its unit cell in pm.', ans: a, unit: 'pm', dp: 1, tol: 0.01,
              steps: 'n = ' + n + '. $a^3 = \\frac{nM}{\\rho N_A}$ = (' + n + ' × ' + M + ') / (' + rho + ' × 6.022 × 10²³) = ' + sci(a3, 4) + ' cm³.<br>a = cube root = ' + sci(a3 === 0 ? 0 : Math.pow(a3, 1 / 3), 4) + ' cm = <b>' + fm(a, 1) + ' pm</b>.' };
          } },
          { name: 'Atoms in a given mass', gen: function (R) {
            var e = pickEl(R), t = e[1], n = CELL[t].n, a = e[3], rho0 = n * e[2] / (Math.pow(a * 1e-10, 3) * NA), rho = Math.round(rho0 * 10) / 10, m = R.pick([10, 25, 50, 100, 150, 200, 208, 250]), V = m / rho, a3 = Math.pow(a * 1e-10, 3), cells = V / a3, N = cells * n;
            return { q: 'An element has a <b>' + CELL[t].name + '</b> structure with cell edge <b>' + a + ' pm</b> and density <b>' + rho + ' g cm⁻³</b>. How many atoms are present in <b>' + m + ' g</b> of the element?', ans: N, show: sci(N, 3), unit: 'atoms', tol: 0.02,
              steps: 'Volume of ' + m + ' g = ' + m + ' / ' + rho + ' = ' + fm(V, 3) + ' cm³.<br>Volume of one cell: $a^3$ = (' + fm(a / 100, 2) + ' × 10⁻⁸)³ = ' + sci(a3, 4) + ' cm³.<br>Number of cells = ' + fm(V, 3) + ' / ' + sci(a3, 4) + ' = ' + sci(cells, 4) + '.<br>Atoms = ' + n + ' × ' + sci(cells, 4) + ' = <b>' + sci(N, 3) + '</b>.' };
          } },
          { name: 'Which cubic cell? (find n)', gen: function (R) {
            var e = R.pick(REAL), t = e[1], n = CELL[t].n, M = e[2], a = e[3], a3 = Math.pow(a * 1e-10, 3), rho = Math.round(n * M / (a3 * NA) * 100) / 100, nc = rho * a3 * NA / M;
            return { q: 'An element of molar mass <b>' + M + ' g mol⁻¹</b> forms cubic crystals with edge <b>' + a + ' pm</b> and density <b>' + rho + ' g cm⁻³</b>. Find the number of atoms per unit cell (n) and say which cubic cell it is.', ans: n, unit: 'atoms per cell', dp: 0, tol: 0.03, show: n + ' (' + CELL[t].name + ')',
              steps: '$n = \\frac{\\rho a^3 N_A}{M}$ = ' + rho + ' × ' + sci(a3, 4) + ' × 6.022 × 10²³ / ' + M + '<br>= ' + fm(nc, 3) + ', which rounds to <b>' + n + '</b>.<br>n = ' + n + ' means a <b>' + CELL[t].name + '</b> cell (sc 1, bcc 2, fcc 4). (This is ' + e[0] + '.)' };
          } },
          { name: 'Molar mass from density', gen: function (R) {
            var e = R.pick(REAL), t = e[1], n = CELL[t].n, a = e[3], a3 = Math.pow(a * 1e-10, 3), rho = Math.round(e[2] * n / (a3 * NA) * 100) / 100, M = rho * a3 * NA / n;
            return { q: 'A metal crystallises in a <b>' + CELL[t].name + '</b> lattice with edge <b>' + a + ' pm</b>. Its density is <b>' + rho + ' g cm⁻³</b>. Find its molar mass.', ans: M, unit: 'g mol⁻¹', dp: 1, tol: 0.01,
              steps: '$M = \\frac{\\rho a^3 N_A}{n}$ = ' + rho + ' × ' + sci(a3, 4) + ' × 6.022 × 10²³ / ' + n + '<br>= <b>' + fm(M, 1) + ' g mol⁻¹</b> (the metal is ' + e[0] + ', M = ' + e[2] + ').' };
          } },
          { name: 'Bragg’s equation: find d', gen: function (R) {
            var L = R.pick([[154, 'Cu Kα'], [71, 'Mo Kα'], [179, 'Co Kα'], [229, 'Cr Kα']]), th = R.int(10, 40), nn = R.pick([1, 1, 1, 2]), sn = Math.sin(th * Math.PI / 180), d = nn * L[0] / (2 * sn);
            return { q: 'X-rays of wavelength <b>' + L[0] + ' pm</b> (' + L[1] + ' radiation) give a ' + (nn === 1 ? 'first' : 'second') + '-order reflection from a set of crystal planes at a glancing angle of <b>' + th + '°</b>. Find the spacing d between the planes.', ans: d, unit: 'pm', dp: 1, tol: 0.01,
              steps: '$n\\lambda = 2d\\sin\\theta$, so $d = \\frac{n\\lambda}{2\\sin\\theta}$.<br>sin ' + th + '° = ' + fm(sn, 4) + '.<br>d = ' + nn + ' × ' + L[0] + ' / (2 × ' + fm(sn, 4) + ') = <b>' + fm(d, 1) + ' pm</b>.' };
          } },
          { name: 'Bragg’s equation: find θ', gen: function (R) {
            var L = R.pick([[154, 'Cu Kα'], [71, 'Mo Kα'], [179, 'Co Kα']]), d = R.int(15, 40) * 10, sn = L[0] / (2 * d), th = Math.asin(sn) * 180 / Math.PI;
            return { q: 'Planes in a crystal are <b>' + d + ' pm</b> apart. At what glancing angle will X-rays of wavelength <b>' + L[0] + ' pm</b> give a first-order reflection?', ans: th, unit: '°', dp: 2, tol: 0.01,
              steps: '$\\sin\\theta = \\frac{n\\lambda}{2d}$ = 1 × ' + L[0] + ' / (2 × ' + d + ') = ' + fm(sn, 4) + '.<br>θ = sin⁻¹(' + fm(sn, 4) + ') = <b>' + fm(th, 2) + '°</b>.' };
          } }
        ]
      },
      {
        id: 'packcalc', icon: '📐', title: 'Radius, packing and radius ratio calculator', desc: 'New numbers each time: atomic radius from the edge and edge from the radius for sc, bcc and fcc, nearest-neighbour distance, packing efficiency and empty space, void sizes, and the radius ratio with the coordination number it predicts.', type: 'calc',
        gens: [
          { name: 'Radius from edge', gen: function (R) {
            var t = R.pick(['sc', 'bcc', 'fcc']), a = R.int(250, 600), r = rOf(t, a);
            return { q: 'A metal crystallises in a <b>' + CELL[t].name + '</b> lattice with edge length <b>' + a + ' pm</b>. Find the radius of its atom.', ans: r, unit: 'pm', dp: 1, tol: 0.01,
              steps: (t === 'sc' ? 'In sc the atoms touch along the edge: ' : t === 'bcc' ? 'In bcc the atoms touch along the body diagonal, $\\sqrt{3}a = 4r$: ' : 'In fcc the atoms touch along the face diagonal, $\\sqrt{2}a = 4r$: ') + RFORM[t] + '.<br>r = ' + (t === 'sc' ? a + ' / 2' : t === 'bcc' ? '1.732 × ' + a + ' / 4' : '1.414 × ' + a + ' / 4') + ' = <b>' + fm(r, 1) + ' pm</b>.' };
          } },
          { name: 'Edge from radius', gen: function (R) {
            var t = R.pick(['sc', 'bcc', 'fcc']), r = R.int(100, 200), a = aOf(t, r);
            return { q: 'The atomic radius of a metal is <b>' + r + ' pm</b> and it has a <b>' + CELL[t].name + '</b> structure. Find the edge length of the unit cell.', ans: a, unit: 'pm', dp: 1, tol: 0.01,
              steps: AFORM[t] + '.<br>a = ' + (t === 'sc' ? '2 × ' + r : t === 'bcc' ? '4 × ' + r + ' / 1.732' : '2 × 1.414 × ' + r) + ' = <b>' + fm(a, 1) + ' pm</b>.' };
          } },
          { name: 'Nearest-neighbour distance', gen: function (R) {
            var t = R.pick(['sc', 'bcc', 'fcc']), a = R.int(280, 560), d = 2 * rOf(t, a);
            return { q: 'In a <b>' + CELL[t].name + '</b> metal with cell edge <b>' + a + ' pm</b>, find the distance between the centres of two nearest-neighbour atoms.', ans: d, unit: 'pm', dp: 1, tol: 0.01,
              steps: 'Nearest neighbours touch, so the distance is 2r. ' + RFORM[t] + ', so 2r = ' + (t === 'sc' ? 'a' : t === 'bcc' ? '$\\frac{\\sqrt{3}}{2}a$' : '$\\frac{a}{\\sqrt{2}}$') + '.<br>Distance = ' + (t === 'sc' ? a : t === 'bcc' ? '0.866 × ' + a : a + ' / 1.414') + ' = <b>' + fm(d, 1) + ' pm</b>.' };
          } },
          { name: 'Packing efficiency or empty space', gen: function (R) {
            var t = R.pick(['sc', 'bcc', 'fcc']), a = R.int(300, 500), r = rOf(t, a), n = CELL[t].n, filled = n * 4 / 3 * Math.PI * Math.pow(r, 3), pe = filled / Math.pow(a, 3) * 100, empty = R.pick([0, 1]);
            return { q: 'A metal has a <b>' + CELL[t].name + '</b> cell of edge <b>' + a + ' pm</b>. Find the radius of its atoms, then the <b>' + (empty ? 'percentage of the cell volume that is empty' : 'packing efficiency (percentage of the volume filled)') + '</b>.', ans: empty ? 100 - pe : pe, unit: '%', dp: 1, tol: 0.01,
              steps: 'n = ' + n + '; ' + RFORM[t] + ' = ' + fm(r, 2) + ' pm.<br>Volume of atoms = n × (4/3)πr³ = ' + n + ' × 4.189 × ' + fm(r, 2) + '³ = ' + sci(filled, 4) + ' pm³; cell volume a³ = ' + sci(Math.pow(a, 3), 4) + ' pm³.<br>Packing efficiency = ' + sci(filled, 4) + ' / ' + sci(Math.pow(a, 3), 4) + ' × 100 = ' + fm(pe, 1) + '% (always ' + PEFORM[t] + ' × 100 for this cell, whatever a is).' + (empty ? '<br>Empty space = 100 − ' + fm(pe, 1) + ' = <b>' + fm(100 - pe, 1) + '%</b>.' : '<br><b>' + fm(pe, 1) + '%</b>.') };
          } },
          { name: 'Radius ratio and coordination number', gen: function (R) {
            var real = [['Na⁺', 95, 'Cl⁻', 181], ['Cs⁺', 169, 'Cl⁻', 181], ['Mg²⁺', 65, 'O²⁻', 140], ['Zn²⁺', 74, 'S²⁻', 184]], p;
            if (R.int(0, 2) === 0) p = R.pick(real);
            else { var band = R.pick([[0.16, 0.22], [0.24, 0.40], [0.43, 0.72], [0.75, 0.98]]), ra = R.int(120, 220), rc = Math.round(ra * R.real(band[0], band[1], 2)); p = ['A⁺', rc, 'B⁻', ra]; }
            var q = p[1] / p[3], cn = q < 0.225 ? [3, 'trigonal planar'] : q < 0.414 ? [4, 'tetrahedral'] : q < 0.732 ? [6, 'octahedral'] : [8, 'cubic'];
            return { q: 'The radius of ' + p[0] + ' is <b>' + p[1] + ' pm</b> and that of ' + p[2] + ' is <b>' + p[3] + ' pm</b>. Find the radius ratio. (Then predict the coordination number of the cation.)', ans: q, unit: '', dp: 3, tol: 0.01, show: fm(q, 3) + ': CN ' + cn[0] + ', ' + cn[1],
              steps: '$\\frac{r_+}{r_-}$ = ' + p[1] + ' / ' + p[3] + ' = <b>' + fm(q, 3) + '</b>.<br>Table: 0.155 to 0.225 gives 3, 0.225 to 0.414 gives 4, 0.414 to 0.732 gives 6, 0.732 to 1.0 gives 8.<br>So the cation has coordination number <b>' + cn[0] + '</b> (' + cn[1] + ').' };
          } },
          { name: 'Size of a void', gen: function (R) {
            var Rr = R.int(100, 200), oct = R.pick([0, 1]), r = oct ? (RT2 - 1) * Rr : (Math.sqrt(6) / 2 - 1) * Rr;
            return { q: 'Atoms of radius <b>' + Rr + ' pm</b> are in a close-packed arrangement. What is the radius of the largest sphere that can fit in ' + (oct ? 'an <b>octahedral</b>' : 'a <b>tetrahedral</b>') + ' void?', ans: r, unit: 'pm', dp: 1, tol: 0.01,
              steps: (oct ? 'Octahedral void: $r = (\\sqrt{2} - 1)R = 0.414R$.' : 'Tetrahedral void: $r = \\left(\\frac{\\sqrt{6}}{2} - 1\\right)R = 0.225R$.') + '<br>r = ' + (oct ? '0.414' : '0.225') + ' × ' + Rr + ' = <b>' + fm(r, 1) + ' pm</b>.' };
          } }
        ]
      },
      {
        id: 'defectcalc', icon: '🧮', title: 'Defect calculator', desc: 'Numericals on defects: the fraction of M³⁺ in a metal-deficient oxide such as Fe₀.₉₃O, the cation vacancies made by doping, and the percentage of vacant sites from densities.', type: 'calc',
        gens: [
          { name: 'M³⁺ in a metal-deficient oxide', gen: function (R) {
            var m = R.pick([['Fe', 'iron'], ['Ni', 'nickel']]), x = R.pick([0.92, 0.93, 0.94, 0.95, 0.96, 0.97, 0.98]), y = 2 - 2 * x, hi = R.pick([0, 1]), pc = hi ? y / x * 100 : (x - y) / x * 100, xs = x.toFixed(2);
            return { q: 'A sample of ' + m[1] + ' oxide has the formula <b>' + m[0] + '<sub>' + xs + '</sub>O</b>. What percentage of the ' + m[1] + ' is present as <b>' + m[0] + (hi ? '³⁺' : '²⁺') + '</b>?', ans: pc, unit: '%', dp: 2, tol: 0.01,
              steps: 'Let y = ' + m[0] + '³⁺ per formula; then ' + m[0] + '²⁺ = ' + xs + ' − y.<br>Charge balance with one O²⁻: 3y + 2(' + xs + ' − y) = 2, so y = 2 − ' + fm(2 * x, 2) + ' = ' + fm(y, 2) + '.<br>' + m[0] + '³⁺ = ' + fm(y, 2) + ' / ' + xs + ' × 100 = ' + fm(y / x * 100, 2) + '%; ' + m[0] + '²⁺ = ' + fm((x - y) / x * 100, 2) + '%.<br>Answer: <b>' + fm(pc, 2) + '%</b>.' };
          } },
          { name: 'Cation vacancies from doping', gen: function (R) {
            var d = R.pick([['SrCl₂', 'NaCl', 'Sr²⁺'], ['CaCl₂', 'NaCl', 'Ca²⁺'], ['SrCl₂', 'KCl', 'Sr²⁺'], ['CdCl₂', 'AgCl', 'Cd²⁺']]), c = R.pick([[0.001, '10⁻³'], [0.01, '10⁻²'], [0.1, '0.1'], [0.02, '0.02'], [0.005, '0.005']]), v = c[0] / 100 * NA;
            return { q: d[1] + ' is doped with <b>' + c[1] + ' mol%</b> of ' + d[0] + '. Find the number of cation vacancies per mole of ' + d[1] + '.', ans: v, show: sci(v, 3) + ' per mol', unit: 'mol⁻¹', tol: 0.02,
              steps: c[1] + ' mol% means ' + c[1] + ' mol of ' + d[0] + ' per 100 mol of ' + d[1] + ', that is ' + sci(c[0] / 100, 1) + ' mol per mol.<br>Each ' + d[2] + ' replaces two univalent cations, occupying one site and leaving one vacant: one vacancy per ' + d[2] + '.<br>Vacancies = ' + sci(c[0] / 100, 1) + ' × 6.022 × 10²³ = <b>' + sci(v, 3) + ' per mol</b>.' };
          } },
          { name: 'Vacant sites from densities', gen: function (R) {
            var th = R.real(3, 9, 2), p = R.int(3, 15), ob = Math.round(th * (1 - p / 100) * 100) / 100, pc = (th - ob) / th * 100;
            return { q: 'X-ray data give a theoretical density of <b>' + th + ' g cm⁻³</b> for an ionic oxide, but its measured density is <b>' + ob + ' g cm⁻³</b>. Assuming Schottky defects, what percentage of the lattice sites is vacant?', ans: pc, unit: '%', dp: 2, tol: 0.02,
              steps: '% vacant = $\\frac{\\rho_{th} - \\rho_{obs}}{\\rho_{th}}\\times100$ = (' + th + ' − ' + ob + ') / ' + th + ' × 100 = <b>' + fm(pc, 2) + '%</b>.<br>(Lower measured density with the formula unchanged means ions are missing: Schottky defect. The book’s VO example: 6.5 and 5.6 give about 14%.)' };
          } }
        ]
      },
      {
        id: 'solidsort', icon: '🧱', title: 'Which kind of solid?', desc: 'Sort each solid or property into ionic, covalent network, molecular, metallic or amorphous. Read the reason after each one.', type: 'sort',
        cats: ['Ionic', 'Covalent network', 'Molecular', 'Metallic', 'Amorphous'],
        items: [
          ['Sodium chloride', 0, 'Na⁺ and Cl⁻ ions held by electrostatic forces.'],
          ['Magnesium oxide (melts above 2800 °C)', 0, 'Mg²⁺ and O²⁻ ions; doubly charged ions give very strong attraction.'],
          ['Conducts only when molten or dissolved in water', 0, 'Ions are fixed in the solid and free in the melt or solution.'],
          ['Hard but shatters when struck', 0, 'Shifting a layer brings like charges face to face: ionic crystals are brittle.'],
          ['Diamond', 1, 'Each carbon bonded covalently to four others in a 3-D network.'],
          ['Silicon carbide (carborundum)', 1, 'A covalent network like diamond; used as an abrasive.'],
          ['Quartz', 1, 'SiO₂: Si and O joined in a continuous covalent network.'],
          ['Solid iodine', 2, 'I₂ molecules held by weak London forces; it sublimes on gentle warming.'],
          ['Naphthalene', 2, 'Non-polar molecules with London forces; soft and low melting.'],
          ['Ice', 2, 'Water molecules held by hydrogen bonds: a hydrogen-bonded molecular solid.'],
          ['Solid NH₃', 2, 'A polar molecular solid held by dipole–dipole forces (and hydrogen bonds).'],
          ['P₄ (white phosphorus)', 2, 'Discrete P₄ molecules with London forces between them.'],
          ['Copper', 3, 'Positive copper ion cores (kernels) in a sea of delocalised electrons.'],
          ['Brass', 3, 'An alloy of Cu and Zn: metallic bonding.'],
          ['Conducts electricity as a solid and is malleable', 3, 'Mobile electrons carry current and let layers slide without breaking.'],
          ['Glass', 4, 'Random arrangement, softens over a range: an amorphous solid.'],
          ['Rubber', 4, 'Long tangled chains with no long-range order.'],
          ['Isotropic; softens over a range of temperature', 4, 'Both are signs of an amorphous (pseudo) solid.']
        ]
      },
      {
        id: 'defectsort', icon: '🔍', title: 'Name that defect', desc: 'Sort each description or example into Schottky, Frenkel, metal excess, metal deficiency or impurity defect.', type: 'sort',
        cats: ['Schottky', 'Frenkel', 'Metal excess', 'Metal deficiency', 'Impurity'],
        items: [
          ['Equal numbers of cations and anions missing', 0, 'Missing ion pairs keep the crystal neutral: Schottky.'],
          ['Density of the crystal decreases, formula unchanged', 0, 'Ions have left the crystal: Schottky.'],
          ['Typical of NaCl, KCl and CsCl', 0, 'Similar-sized ions with high coordination numbers show Schottky defects.'],
          ['Ag⁺ moves from its site to an interstitial site', 1, 'The ion stays in the crystal, only displaced: Frenkel.'],
          ['Density unchanged', 1, 'No ion leaves the crystal in a Frenkel defect.'],
          ['Typical of ZnS and AgCl', 1, 'Small cation and large anion: the cation fits into interstitial sites.'],
          ['NaCl heated in sodium vapour turns yellow', 2, 'Electrons trapped in anion vacancies (F-centres): metal excess.'],
          ['ZnO turns yellow on heating', 2, 'ZnO loses oxygen; Zn²⁺ and electrons occupy interstitial sites: metal excess.'],
          ['Anion vacancy occupied by an electron', 2, 'This is an F-centre, a metal excess defect.'],
          ['Ferrous oxide written as Fe₀.₉₃O', 3, 'Less iron than the formula needs: metal deficiency, with some Fe³⁺.'],
          ['Cation vacancy balanced by Ni³⁺ in Ni₀.₉₆O', 3, 'Missing Ni²⁺ compensated by higher-charged Ni³⁺: metal deficiency.'],
          ['NaCl crystallised with a little SrCl₂', 4, 'Sr²⁺ takes one Na⁺ site and leaves another vacant: impurity defect.'],
          ['CdCl₂ added to AgCl', 4, 'Cd²⁺ replaces two Ag⁺ and creates a cation vacancy: impurity defect.']
        ]
      },
      {
        id: 'packorder', icon: '🧩', title: 'bcc packing efficiency, in order', desc: 'Put the steps of the bcc packing efficiency derivation in the order you would write them in a 5-mark answer.', type: 'order',
        items: [
          'Count the atoms in the bcc cell: 8 × ⅛ + 1 = 2.',
          'Note that the atoms touch along the body diagonal, not along the edge.',
          'Find the face diagonal √2a, then the body diagonal √3a.',
          'Body diagonal = r + 2r + r = 4r, so √3a = 4r and r = √3a/4.',
          'Volume of two spheres = 2 × (4/3)π(√3a/4)³ = √3πa³/8.',
          'Divide by the cell volume a³: √3π/8.',
          'Multiply by 100: packing efficiency = 68%, empty space 32%.'
        ],
        done: 'That is the full bcc derivation. The sc (52.38%) and fcc (74%) ones follow the same five moves.'
      }
    ],
    quiz: [
      { t: 'MCQ', topic: 'gen', q: 'Which of these is a property of amorphous solids?', o: ['a sharp melting point', 'anisotropy', 'a definite heat of fusion', 'isotropy'], a: 3, why: 'The random arrangement of particles in an amorphous solid makes its properties the same in every direction: isotropy. The other three are properties of crystalline solids.' },
      { t: 'MCQ', topic: 'gen', q: 'Glass is best described as', o: ['a true solid with long-range order', 'an ionic crystal', 'a metallic solid', 'a super-cooled liquid (pseudo solid)'], a: 3, why: 'Glass is amorphous: short-range order only, softens over a range of temperature. Such solids are called pseudo solids or super-cooled liquids.' },
      { t: 'MCQ', topic: 'classes', q: 'Graphite and diamond are', o: ['covalent and molecular crystals', 'ionic and covalent crystals', 'both covalent crystals', 'both molecular crystals'], a: 2, why: 'Both are made of carbon atoms joined by covalent bonds in an extended network: diamond in three dimensions, graphite in layers.' },
      { t: 'MCQ', topic: 'classes', q: 'Solid CO₂ is an example of a', o: ['covalent solid', 'metallic solid', 'molecular solid', 'ionic solid'], a: 2, why: 'Dry ice consists of discrete CO₂ molecules held by weak van der Waals forces: a molecular solid.' },
      { t: 'MCQ', topic: 'classes', q: 'Which of the following is a hydrogen-bonded molecular solid?', o: ['naphthalene', 'ice', 'brass', 'silicon carbide'], a: 1, why: 'In ice the water molecules are held by hydrogen bonds. Naphthalene is non-polar molecular, brass metallic, SiC covalent network.' },
      { t: 'MCQ', topic: 'lattice', q: 'The crystal system with a = b ≠ c, α = β = 90° and γ = 120° is', o: ['tetragonal', 'hexagonal', 'rhombohedral', 'orthorhombic'], a: 1, why: 'Only the hexagonal system has a 120° angle (γ, between a and b), with a = b ≠ c.' },
      { t: 'MCQ', topic: 'lattice', q: 'The total number of Bravais lattices is', o: ['14', '7', '32', '230'], a: 0, why: 'The seven crystal systems give 3 + 2 + 4 + 1 + 1 + 2 + 1 = 14 Bravais lattices.' },
      { t: 'MCQ', topic: 'cubic', q: 'The number of atoms in a face-centred cubic unit cell is', o: ['4', '1', '2', '6'], a: 0, why: '8 corners × ⅛ + 6 face centres × ½ = 1 + 3 = 4.' },
      { t: 'MCQ', topic: 'cubic', q: 'In a cubic unit cell, A is at the body centre and B at the face centres. The formula is', o: ['AB', 'AB₃', 'A₃B', 'A₈B₆'], a: 1, why: 'A: 1 × 1 = 1; B: 6 × ½ = 3. Formula AB₃.' },
      { t: 'MCQ', topic: 'cubic', q: 'The number of carbon atoms per unit cell of diamond is', o: ['4', '6', '1', '8'], a: 3, why: 'Diamond has an fcc arrangement (4 atoms) plus 4 more atoms in alternate tetrahedral voids: 8 in all.' },
      { t: 'MCQ', topic: 'cubic', q: 'In a cube of edge a, the distance between the body-centre atom and a corner atom is', o: ['a', '$\\sqrt{2}a$', '$\\frac{\\sqrt{3}}{2}a$', '$\\frac{a}{2}$'], a: 2, why: 'The body diagonal is $\\sqrt{3}a$; the centre is halfway along it, so the distance is $\\frac{\\sqrt{3}}{2}a$.' },
      { t: 'MCQ', topic: 'density', q: 'The number of unit cells in 8 g of an element of atomic mass 40 that has a bcc structure is', o: ['6.022 × 10²³', '6.022 × 10²²', '1.204 × 10²³', '3.011 × 10²²'], a: 1, why: 'Moles = 8/40 = 0.2; atoms = 0.2 × 6.022 × 10²³ = 1.204 × 10²³; bcc has 2 atoms per cell, so cells = 6.022 × 10²².' },
      { t: 'MCQ', topic: 'density', q: 'Bragg’s equation is', o: ['nλ = d sin θ', 'nλ = 2d cos θ', 'nλ = 2d sin θ', 'λ = 2nd sin θ'], a: 2, why: 'Reflections from planes d apart reinforce when the extra path 2d sin θ is a whole number of wavelengths: nλ = 2d sin θ.' },
      { t: 'MCQ', topic: 'density', q: 'Potassium (atomic mass 39) has a bcc structure with nearest-neighbour distance 4.52 Å. Its density is about', o: ['911 kg m⁻³', '2142 kg m⁻³', '452 kg m⁻³', '390 kg m⁻³'], a: 0, why: 'Nearest-neighbour distance $= \\frac{\\sqrt{3}}{2}a$, so a = 5.22 Å. $\\rho = \\frac{2\\times39}{(5.22\\times10^{-8})^3\\times6.022\\times10^{23}} = 0.911$ g cm⁻³ = 911 kg m⁻³ (the book’s option reads 915).' },
      { t: 'MCQ', topic: 'pack2d', q: 'The two-dimensional coordination number of a sphere in a square close-packed layer is', o: ['4', '6', '3', '8'], a: 0, why: 'In the AAA (square) layer each sphere touches one neighbour on each of its four sides.' },
      { t: 'MCQ', topic: 'effic', q: 'The vacant space in a bcc unit cell is', o: ['48%', '23%', '32%', '26%'], a: 2, why: 'bcc packing efficiency is 68%, so 100 − 68 = 32% is empty.' },
      { t: 'MCQ', topic: 'effic', q: 'The fraction of the total volume occupied by atoms in a simple cubic cell is', o: ['$\\frac{\\pi}{4\\sqrt{2}}$', '$\\frac{\\pi}{6}$', '$\\frac{\\pi}{4}$', '$\\frac{\\pi}{3\\sqrt{2}}$'], a: 1, why: 'One atom of radius a/2: $\\frac{\\frac{4}{3}\\pi(a/2)^3}{a^3} = \\frac{\\pi}{6}$ (52.4%). $\\frac{\\pi}{3\\sqrt{2}}$ is the fcc value.' },
      { t: 'MCQ', topic: 'cubic', q: 'A metal has an fcc structure and atomic radius 300 pm. Its edge length is', o: ['488.5 pm', '848.5 pm', '884.5 pm', '484.5 pm'], a: 1, why: '$a = 2\\sqrt{2}\\,r = 2\\times1.414\\times300 = 848.5$ pm.' },
      { t: 'MCQ', topic: 'close', q: 'The coordination number of an atom in hcp and in ccp is', o: ['6', '8', '12', '4'], a: 2, why: 'In both close packings each sphere touches 6 in its layer, 3 above and 3 below: 12.' },
      { t: 'MCQ', topic: 'voids', q: 'In cubic close packing, the ratio of the number of atoms to the number of tetrahedral voids is', o: ['2 : 1', '1 : 1', '1 : 4', '1 : 2'], a: 3, why: 'n close-packed spheres give 2n tetrahedral voids, so the ratio is 1 : 2.' },
      { t: 'MCQ', topic: 'voids', q: 'Atoms M form ccp and atoms N occupy one-third of the tetrahedral voids. The formula is', o: ['MN', 'M₃N', 'MN₃', 'M₃N₂'], a: 3, why: 'M = n, N = ⅓ × 2n = ⅔n; M : N = 3 : 2, formula M₃N₂.' },
      { t: 'MCQ', topic: 'ratio', q: 'An ionic compound AB has ionic radii 0.98 Å (A⁺) and 1.81 Å (B⁻). The coordination number of each ion is', o: ['8', '2', '6', '4'], a: 2, why: 'Radius ratio = 0.98/1.81 = 0.541, between 0.414 and 0.732: octahedral, CN 6.' },
      { t: 'MCQ', topic: 'ratio', q: 'In fluorite (CaF₂), the coordination numbers of Ca²⁺ and F⁻ are', o: ['4 and 2', '6 and 6', '8 and 4', '4 and 8'], a: 2, why: 'Ca²⁺ ions are ccp and F⁻ fill all the tetrahedral voids: each F⁻ has 4 Ca²⁺ around it, and each Ca²⁺ has 8 F⁻ (twice as many F⁻ ions).' },
      { t: 'MCQ', topic: 'ratio', q: 'XY has the NaCl structure and the radius of X⁺ is 100 pm. The largest possible radius of Y⁻ is', o: ['$\\frac{100}{0.414}$ pm', '$\\frac{0.732}{100}$ pm', '$100\\times0.414$ pm', '$\\frac{0.414}{100}$ pm'], a: 0, why: 'For CN 6, $\\frac{r_+}{r_-} \\ge 0.414$, so $r_- \\le \\frac{100}{0.414} = 241.5$ pm.' },
      { t: 'MCQ', topic: 'stoich', q: 'A Schottky defect is observed when', o: ['unequal numbers of cations and anions are missing', 'equal numbers of cations and anions are missing', 'an ion moves to an interstitial site', 'no ion is missing from the lattice'], a: 1, why: 'Equal numbers of cation and anion vacancies keep the crystal neutral; this is a Schottky defect. Option (c) describes a Frenkel defect.' },
      { t: 'MCQ', topic: 'stoich', q: 'Which of these crystals typically shows a Frenkel defect?', o: ['NaCl', 'KCl', 'CsCl', 'ZnS'], a: 3, why: 'In ZnS the small Zn²⁺ ion can move into interstitial sites. NaCl, KCl and CsCl (ions of similar size) show Schottky defects.' },
      { t: 'MCQ', topic: 'nonstoich', q: 'The yellow colour of NaCl crystals heated in sodium vapour is due to', o: ['excitation of electrons trapped in F-centres', 'reflection of light from Cl⁻ ions', 'refraction of light by Na⁺ ions', 'Frenkel defects'], a: 0, why: 'Electrons trapped in anion vacancies (F-centres) absorb part of visible light; the crystal looks yellow.' },
      { t: 'MCQ', topic: 'nonstoich', q: 'Which crystal shows a metal deficiency defect?', o: ['NaCl', 'FeO', 'ZnO', 'KCl'], a: 1, why: 'Ferrous oxide is really FeₓO (x 0.93 to 0.98): some Fe²⁺ sites are empty and some Fe³⁺ keep it neutral. ZnO shows metal excess.' },
      { t: 'MCQ', topic: 'nonstoich', q: 'The percentage of Fe³⁺ in Fe₀.₉₃O₁.₀₀ is', o: ['16.05%', '15.05%', '18.05%', '17.05%'], a: 1, why: '3x + 2(0.93 − x) = 2 gives x = 0.14; 0.14/0.93 × 100 = 15.05%.' },
      { t: 'AR', topic: 'lattice', as: 'Monoclinic sulphur is an example of the monoclinic crystal system.', re: 'For a monoclinic system, a ≠ b ≠ c and α = γ = 90°, β ≠ 90°.', a: 0, why: 'Both are true, and the cell parameters of monoclinic sulphur are exactly those of the monoclinic system, which is why it is classed there.' },
      { t: 'AR', topic: 'stoich', as: 'A Frenkel defect decreases the density of a crystalline solid.', re: 'In a Frenkel defect, an ion leaves its lattice site and occupies an interstitial site.', a: 3, why: 'A is false: no ion leaves the crystal, so the density is unchanged. R is true and correctly describes a Frenkel defect.' },
      { t: 'AR', topic: 'effic', as: 'Body-centred cubic packing fills more space than simple cubic packing.', re: 'In a bcc cell the atoms touch along the face diagonal.', a: 2, why: 'A is true (68% against 52.38%). R is false: in bcc the atoms touch along the body diagonal; it is fcc where they touch along the face diagonal.' },
      { t: 'AR', topic: 'classes', as: 'Ionic solids conduct electricity in the molten state.', re: 'Ionic solids are hard.', a: 1, why: 'Both are true, but hardness is not the reason for conduction. Molten ionic solids conduct because their ions are free to move.' },
      { t: 'SA', m: 2, topic: 'lattice', q: 'Define a unit cell. Name its parameters.', sol: '<ol><li>A unit cell is the basic repeating structural unit of a crystalline solid; repeated in three dimensions it generates the whole crystal lattice.</li><li>It is described by six parameters: the edge lengths a, b, c and the interaxial angles α (between b and c), β (between a and c) and γ (between a and b).</li></ol>' },
      { t: 'SA', m: 2, topic: 'cubic', q: 'Calculate the number of atoms in a face-centred cubic unit cell.', sol: '<ol><li>Corner atoms: 8, each shared by 8 cells: 8 × ⅛ = 1.</li><li>Face-centre atoms: 6, each shared by 2 cells: 6 × ½ = 3.</li><li>Total = 1 + 3 = <b>4 atoms per unit cell</b>.</li></ol>' },
      { t: 'SA', m: 2, topic: 'classes', q: 'Why are ionic crystals hard and brittle?', sol: '<ol><li><b>Hard:</b> the ions are held in place by strong electrostatic forces between oppositely charged ions, so a large force is needed to deform the crystal.</li><li><b>Brittle:</b> when a force shifts one layer of ions past the next, ions of the same charge come opposite each other; their repulsion breaks the crystal apart along that plane.</li></ol>' },
      { t: 'SA', m: 2, topic: 'stoich', q: 'What are point defects? Name the types.', sol: '<ol><li>Point defects are irregularities in the arrangement of particles that occur around a single point (a lattice site) in a crystal: a missing particle, a particle in an interstitial site or a foreign particle.</li><li>Types: stoichiometric defects (Schottky, Frenkel), non-stoichiometric defects (metal excess, metal deficiency) and impurity defects.</li></ol>' },
      { t: 'SA', m: 2, topic: 'cubic', q: 'Atoms X occupy the corners and atoms Y the body centre of a cubic unit cell. What is the formula of the compound? Which common crystal has this arrangement?', sol: '<ol><li>X: 8 corners × ⅛ = 1. Y: 1 body centre × 1 = 1.</li><li>X : Y = 1 : 1, formula <b>XY</b>. CsCl has this arrangement (Cl⁻ at the corners, Cs⁺ at the body centre, coordination 8 : 8).</li></ol>' },
      { t: 'SA', m: 3, topic: 'gen', q: 'How do crystalline solids differ from amorphous solids? Give any three differences.', sol: '<table class="oc-tbl"><tr><th>Crystalline</th><th>Amorphous</th></tr><tr><td>Particles in an orderly arrangement repeating over a long range</td><td>Random arrangement; short-range order only</td></tr><tr><td>Definite geometrical shape</td><td>Irregular shape</td></tr><tr><td>Sharp melting point and definite heat of fusion</td><td>Soften over a range of temperature; heat of fusion not definite</td></tr><tr><td>Anisotropic</td><td>Isotropic</td></tr><tr><td>True solids (NaCl, diamond)</td><td>Pseudo solids or super-cooled liquids (glass, rubber, plastics)</td></tr></table>' },
      { t: 'SA', m: 3, topic: 'classes', q: 'Classify the following into ionic, covalent, molecular and metallic solids: P₄, brass, diamond, NaCl, iodine. Give the force present in each.', sol: '<ol><li>P₄: molecular (non-polar) solid; London forces between P₄ molecules.</li><li>Brass: metallic solid (alloy of Cu and Zn); metallic bonding between cations and the electron sea.</li><li>Diamond: covalent network solid; C–C covalent bonds throughout.</li><li>NaCl: ionic solid; electrostatic attraction between Na⁺ and Cl⁻.</li><li>Iodine: molecular (non-polar) solid; London forces between I₂ molecules.</li></ol>' },
      { t: 'SA', m: 3, topic: 'voids', q: 'How do tetrahedral voids differ from octahedral voids?', sol: '<table class="oc-tbl"><tr><th>Tetrahedral void</th><th>Octahedral void</th></tr><tr><td>Formed when one sphere sits over a triangular hollow of three spheres of the layer below</td><td>Formed when a triangular hollow of one layer lies over a hollow (turned the other way) of the next</td></tr><tr><td>Surrounded by 4 spheres at the corners of a tetrahedron; CN 4</td><td>Surrounded by 6 spheres at the corners of an octahedron; CN 6</td></tr><tr><td>Smaller: holds a sphere of radius 0.225R</td><td>Larger: holds a sphere of radius 0.414R</td></tr><tr><td>2n voids for n close-packed spheres</td><td>n voids for n spheres</td></tr></table>' },
      { t: 'SA', m: 3, topic: 'nonstoich', q: 'Nickel oxide has the formula Ni₀.₉₆O₁.₀₀. What fractions of nickel exist as Ni²⁺ and Ni³⁺ ions?', sol: '<ol><li>Let the number of Ni³⁺ per formula be x; then Ni²⁺ = 0.96 − x.</li><li>Total positive charge = total negative charge: 3x + 2(0.96 − x) = 2 × 1, so x + 1.92 = 2 and x = 0.08.</li><li>Fraction of Ni³⁺ = 0.08/0.96 = 0.0833 (8.33%).</li><li>Fraction of Ni²⁺ = 0.88/0.96 = 0.9167 (91.67%).</li><li>This is a metal deficiency defect: cation vacancies balanced by Ni³⁺.</li></ol>' },
      { t: 'SA', m: 3, topic: 'density', q: 'An element has a bcc structure with a cell edge of 288 pm. Its density is 7.2 g cm⁻³. How many atoms are present in 208 g of the element?', sol: '<ol><li>Volume of 208 g = 208/7.2 = 28.89 cm³.</li><li>Edge a = 288 pm = 2.88 × 10⁻⁸ cm; volume of one cell = a³ = 2.389 × 10⁻²³ cm³.</li><li>Number of cells = 28.89/(2.389 × 10⁻²³) = 1.209 × 10²⁴.</li><li>bcc has 2 atoms per cell: atoms = 2 × 1.209 × 10²⁴ = <b>2.42 × 10²⁴</b>.</li></ol>' },
      { t: 'SA', m: 5, topic: 'effic', q: 'Calculate the percentage efficiency of packing in (i) a simple cubic and (ii) a body-centred cubic crystal.', sol: '<p><b>(i) Simple cubic.</b> Atoms touch along the edge: a = 2r, r = a/2. Atoms per cell = 8 × ⅛ = 1. Volume of one sphere $= \\frac{4}{3}\\pi\\left(\\frac{a}{2}\\right)^3 = \\frac{\\pi a^3}{6}$. Packing efficiency $= \\frac{\\pi a^3/6}{a^3}\\times100 = \\frac{100\\pi}{6} = 52.38\\%$.</p><p><b>(ii) Body-centred cubic.</b> Atoms per cell = 8 × ⅛ + 1 = 2. Atoms touch along the body diagonal. Face diagonal = $\\sqrt{2}a$; body diagonal = $\\sqrt{2a^2 + a^2} = \\sqrt{3}a$. Body diagonal = 4r, so $r = \\frac{\\sqrt{3}}{4}a$.</p><p>Volume of two spheres $= 2\\times\\frac{4}{3}\\pi\\left(\\frac{\\sqrt{3}a}{4}\\right)^3 = \\frac{\\sqrt{3}\\pi a^3}{8}$.</p><p>Packing efficiency $= \\frac{\\sqrt{3}\\pi a^3/8}{a^3}\\times100 = \\frac{1.732\\times3.14\\times100}{8} = 68\\%$. Empty space 32%. Coordination numbers: sc 6, bcc 8.</p><p>(Draw the cube for sc and the body-diagonal sketch for bcc.)</p>' },
      { t: 'SA', m: 5, topic: 'close', q: 'Explain AAA, ABAB and ABCABC types of three-dimensional packing with neat diagrams.', sol: '<ol><li><b>AAA (simple cubic).</b> Square close-packed layers (each sphere touching 4 in the layer) are stacked so that every sphere sits exactly over one below. Each sphere touches 4 in its layer, 1 above, 1 below: CN 6. The unit cell is simple cubic; packing efficiency 52.38% (polonium).</li><li><b>Hexagonal layer.</b> In a hexagonal close-packed layer (A) each sphere touches 6 others and is surrounded by triangular hollows. The second layer (B) sits in one set of alternate hollows (b) of layer A.</li><li><b>ABAB (hcp).</b> The third layer sits directly over layer A, the fourth over B, and so on. CN 12, 74% filled; hexagonal unit cell with 6 atoms (Mg, Zn, Cd).</li><li><b>ABCABC (ccp).</b> The third layer sits over the hollows (c) of layer A not used by B, so it lies over neither A nor B; the fourth layer repeats A. CN 12, 74% filled; the unit cell is face-centred cubic with 4 atoms (Cu, Ag, Au, Al).</li><li>Tetrahedral and octahedral voids form between the layers: n octahedral and 2n tetrahedral for n spheres.</li></ol><p>Diagrams: the AAA stack of square layers, and side views of ABAB and ABCABC stacking (as in the figure for this topic).</p>' },
      { t: 'SA', m: 5, topic: 'stoich', q: 'Explain Schottky and Frenkel defects with neat diagrams. How do they differ?', sol: '<p><b>Schottky defect.</b> Equal numbers of cations and anions are missing from their lattice sites, so the crystal stays neutral and the stoichiometry is unchanged. Since ions leave the crystal, the density decreases. Shown by ionic solids whose cation and anion are of similar size and have high coordination numbers: NaCl, KCl, CsCl, AgBr. Example: VO, theoretical density 6.5 g cm⁻³, observed 5.6 g cm⁻³, about 14% sites vacant.</p><p><b>Frenkel defect.</b> An ion, usually the smaller cation, leaves its lattice site and occupies an interstitial site. No ion leaves the crystal, so the density is unchanged. Shown where the ions differ greatly in size: ZnS, AgCl, AgBr, AgI. AgBr shows both defects.</p><p><b>Differences:</b></p><table class="oc-tbl"><tr><th>Schottky</th><th>Frenkel</th></tr><tr><td>Pairs of cations and anions missing</td><td>Ion displaced to an interstitial site</td></tr><tr><td>Density decreases</td><td>Density unchanged</td></tr><tr><td>Similar-sized ions (NaCl, KCl)</td><td>Ions of very different size (ZnS, AgCl)</td></tr></table><p>Diagrams: an ionic lattice with one cation and one anion site empty (Schottky), and one with a cation moved from its site into an interstitial position (Frenkel), as in the figure for this topic.</p>' },
      { t: 'SA', m: 5, topic: 'nonstoich', q: 'Write a note on metal excess and metal deficiency defects with an example of each. Also explain the impurity defect.', sol: '<p><b>Metal excess defect</b> (more metal than the formula):</p><ol><li><b>Anion vacancy occupied by an electron.</b> NaCl heated in sodium vapour: Na atoms on the surface ionise, Na(g) → Na⁺ + e⁻; Cl⁻ ions move to the surface to join the Na⁺, leaving anion vacancies that are occupied by the released electrons. These are F-centres; they absorb visible light, so NaCl turns yellow (KCl violet). Formula Na₁₊ₓCl.</li><li><b>Extra cation in an interstitial site.</b> ZnO on heating loses oxygen: ZnO → Zn²⁺ + ½O₂ + 2e⁻. The Zn²⁺ and electrons occupy interstitial sites; ZnO is yellow when hot. Formula Zn₁₊ₓO.</li></ol><p><b>Metal deficiency defect</b> (less metal than the formula): shown by metals of variable valency. In FeO some Fe²⁺ sites are vacant and, for each, two Fe²⁺ become Fe³⁺ to keep the crystal neutral. Formula FeₓO, x = 0.93 to 0.98.</p><p><b>Impurity defect:</b> NaCl crystallised from a melt containing a little SrCl₂: each Sr²⁺ replaces two Na⁺, occupying one site and leaving the other vacant, so every Sr²⁺ creates one cation vacancy (similarly CdCl₂ in AgCl).</p>' },
      { t: 'SA', m: 5, topic: 'lattice', q: 'Briefly explain the seven types of unit cell (crystal systems), giving the parameters and an example of each.', sol: '<table class="oc-tbl"><tr><th>System</th><th>Edges</th><th>Angles</th><th>Example</th></tr><tr><td>Cubic</td><td>a = b = c</td><td>α = β = γ = 90°</td><td>NaCl</td></tr><tr><td>Tetragonal</td><td>a = b ≠ c</td><td>α = β = γ = 90°</td><td>white tin, TiO₂</td></tr><tr><td>Orthorhombic</td><td>a ≠ b ≠ c</td><td>α = β = γ = 90°</td><td>rhombic sulphur, KNO₃</td></tr><tr><td>Hexagonal</td><td>a = b ≠ c</td><td>α = β = 90°, γ = 120°</td><td>graphite, ZnO</td></tr><tr><td>Rhombohedral</td><td>a = b = c</td><td>α = β = γ ≠ 90°</td><td>calcite</td></tr><tr><td>Monoclinic</td><td>a ≠ b ≠ c</td><td>α = γ = 90°, β ≠ 90°</td><td>monoclinic sulphur</td></tr><tr><td>Triclinic</td><td>a ≠ b ≠ c</td><td>α ≠ β ≠ γ ≠ 90°</td><td>K₂Cr₂O₇</td></tr></table><p>A unit cell is defined by a, b, c and α, β, γ. Placing extra lattice points at the body centre, face centres or end faces of these seven primitive cells gives the 14 Bravais lattices: cubic 3, tetragonal 2, orthorhombic 4, monoclinic 2, the others 1 each.</p>' }
    ],
    cards: [
      ['Crystalline vs amorphous: three pairs', 'Long-range order / short-range; sharp m.p. / softens over a range; anisotropic / isotropic.'],
      ['Pseudo solid', 'An amorphous solid such as glass; also called a super-cooled liquid.'],
      ['Four kinds of crystalline solid', 'Ionic (NaCl), covalent network (diamond, SiC), molecular (I₂, ice), metallic (Cu, brass).'],
      ['Hydrogen-bonded molecular solids', 'Ice, glucose, urea.'],
      ['Unit cell parameters', 'a, b, c and α (b, c), β (a, c), γ (a, b).'],
      ['Hexagonal system', 'a = b ≠ c; α = β = 90°, γ = 120°.'],
      ['Monoclinic system', 'a ≠ b ≠ c; α = γ = 90°, β ≠ 90° (monoclinic sulphur).'],
      ['Systems and Bravais lattices', '7 crystal systems, 14 Bravais lattices.'],
      ['Atoms per cell', 'sc 1, bcc 2, fcc 4, hcp cell 6. Corner ⅛, edge ¼, face ½, body 1.'],
      ['Coordination numbers', 'sc 6, bcc 8, fcc and hcp 12.'],
      ['r in terms of a', 'sc a/2, bcc √3a/4, fcc √2a/4.'],
      ['Density formula', '$\\rho = \\frac{nM}{a^3 N_A}$, a in cm.'],
      ['Bragg’s equation', '$n\\lambda = 2d\\sin\\theta$'],
      ['Packing efficiency', 'sc 52.38%, bcc 68%, fcc and hcp 74%.'],
      ['hcp vs ccp', 'ABAB… vs ABCABC…; both CN 12 and 74%; ccp is fcc.'],
      ['Voids for n spheres', 'n octahedral (0.414R), 2n tetrahedral (0.225R).'],
      ['Radius ratio limits', '0.155 (CN 3), 0.225 (CN 4), 0.414 (CN 6), 0.732 (CN 8).'],
      ['NaCl, CsCl, ZnS, CaF₂ coordination', 'NaCl 6 : 6; CsCl 8 : 8; ZnS 4 : 4; CaF₂ 8 : 4.'],
      ['Schottky defect', 'Equal cation and anion vacancies; density falls; NaCl, KCl, CsCl, AgBr.'],
      ['Frenkel defect', 'Cation to interstitial site; density same; ZnS, AgCl, AgBr, AgI.'],
      ['F-centre', 'Anion vacancy holding an electron; NaCl yellow, KCl violet, LiCl pink.'],
      ['ZnO on heating', 'Loses oxygen; Zn²⁺ and e⁻ in interstitial sites; yellow when hot (metal excess).'],
      ['Metal deficiency example', 'FeₓO, x = 0.93 to 0.98; Fe³⁺ balance the Fe²⁺ vacancies.'],
      ['SrCl₂ in NaCl', 'Each Sr²⁺ makes one cation vacancy (impurity defect).']
    ],
    exam: {
      intro: 'Solid State gives one of the steadiest sets of marks in Volume 1. Expect several one-mark questions (crystal systems, atoms per cell, voids, radius ratio, defects), a numerical worth 2 or 3 marks (density, atoms in a mass, r and a, Ni₀.₉₆O), and a long answer on packing efficiency, close packing or defects. Almost all of it rests on three cubic cells and five formulas, so it rewards steady practice more than memorising text.',
      steps: [
        'For every numerical, first write n (1, 2 or 4) and the formula, then convert a to cm (pm × 10⁻¹⁰) before cubing, and give the unit with the answer.',
        'For formula-from-positions or voids questions, list each kind of atom with its count and share (corner ⅛, face ½, edge ¼, body 1; voids n and 2n), then reduce to whole numbers.',
        'For packing-efficiency derivations, follow five moves: atoms per cell, where they touch, r in terms of a, volume of spheres, divide by a³ and multiply by 100.',
        'For defects, give the definition, a labelled diagram, the effect on density and two examples; for non-stoichiometry numericals, write the charge-balance equation.',
        'For the crystal systems, draw the seven-row table (edges, angles, Bravais lattices, example) rather than writing paragraphs.'
      ],
      present: [
        'Draw the cell or lattice for every 5-mark answer: the three cubic cells, the body-diagonal sketch for bcc, the Schottky and Frenkel lattices.',
        'Box final answers with units: 3.48 g cm⁻³, 353.6 pm, 2.42 × 10²⁴ atoms, 68%.',
        'Use tables for differences (crystalline and amorphous, hcp and ccp, tetrahedral and octahedral voids, Schottky and Frenkel).',
        'Write the book’s values: 52.38%, 68%, 74%; x = 0.93 to 0.98 for FeₓO.'
      ],
      traps: [
        'Cubing a in pm, or using 10⁻¹² to convert pm to cm (it is 10⁻¹⁰).',
        'Using a = 2r for bcc or fcc; only simple cubic atoms touch along the edge.',
        'Saying a Frenkel defect lowers the density, or that Schottky leaves unequal numbers of ions missing.',
        'Swapping the void counts (2n octahedral) or the void sizes (tetrahedral is the smaller).',
        'Writing the radius ratio as anion over cation.',
        'Giving 7 Bravais lattices instead of 14, or hexagonal as a = b = c.'
      ],
      plan: [
        ['Day 1', 'General characteristics, crystalline vs amorphous, the four kinds of crystalline solid (sorting lab); lattice, unit cell and the seven crystal systems table.'],
        ['Day 2', 'The three cubic cells: atoms per cell, coordination numbers, r and a, formulas from positions; density and Bragg numericals in the density lab.'],
        ['Day 3', 'Packing in 1, 2 and 3 dimensions, packing efficiency derivations (order lab), hcp and ccp, voids and radius ratio with the packing calculator.'],
        ['Day 4', 'Defects with both labs and the defect calculator; then all practice questions on paper and the memory cards.']
      ]
    }
  };
})();
