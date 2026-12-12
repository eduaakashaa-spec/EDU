/* Chemistry Studio (TN Class 12), Unit 7: Chemical Kinetics (Volume 1). Data for tnchemistry12_core.js. */
(function () {
  'use strict';
  var SUP = { '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹', '-': '⁻' };
  function fm(x, d) { var p = Math.pow(10, d == null ? 2 : d), v = Math.round(x * p) / p; if (v === 0) v = 0; return String(v).replace('-', '−'); }
  function sup(n) { return String(n).split('').map(function (c) { return SUP[c] || c; }).join(''); }
  function sci(x, d) { if (x === 0) return '0'; var e = Math.floor(Math.log(Math.abs(x)) / Math.LN10), m = x / Math.pow(10, e); if (Math.abs(+m.toFixed(d == null ? 2 : d)) >= 10) { m /= 10; e += 1; } return e === 0 ? fm(m, d == null ? 2 : d) : fm(m, d == null ? 2 : d) + ' × 10' + sup(e); }
  function sig(x, n) { return +x.toPrecision(n); }
  function lg(x) { return Math.log(x) / Math.LN10; }
  var R_GAS = 8.314;

  /* drawing helpers (brand palette) */
  var DEEP = '#071A44', NAVY = '#0E3A8A', OR = '#FF6B0A', MUT = '#5A6278', GRN = '#1F8B5C', RED = '#C23A3A', LINE = '#E8DFC8';
  var F = 'font-family="Plus Jakarta Sans, sans-serif"';
  function frame(w, h) { return '<svg viewBox="0 0 ' + w + ' ' + h + '" xmlns="http://www.w3.org/2000/svg" ' + F + ' font-size="12"><rect x="1" y="1" width="' + (w - 2) + '" height="' + (h - 2) + '" rx="12" fill="#FFFDF7" stroke="' + LINE + '"/>'; }
  function ln(x1, y1, x2, y2, c, w, dash) { return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + (c || DEEP) + '" stroke-width="' + (w || 2) + '"' + (dash ? ' stroke-dasharray="' + dash + '"' : '') + '/>'; }
  function tx(x, y, s, o) { o = o || {}; return '<text x="' + x + '" y="' + y + '"' + (o.mid ? ' text-anchor="middle"' : '') + (o.end ? ' text-anchor="end"' : '') + (o.b ? ' font-weight="700"' : '') + ' fill="' + (o.c || DEEP) + '"' + (o.fs ? ' font-size="' + o.fs + '"' : '') + '>' + s + '</text>'; }
  function arr(x1, y1, x2, y2, c, w) {
    var a = Math.atan2(y2 - y1, x2 - x1), h = 8, p1 = (x2 - h * Math.cos(a - 0.45)).toFixed(1) + ',' + (y2 - h * Math.sin(a - 0.45)).toFixed(1), p2 = (x2 - h * Math.cos(a + 0.45)).toFixed(1) + ',' + (y2 - h * Math.sin(a + 0.45)).toFixed(1);
    return ln(x1, y1, x2, y2, c, w) + '<polygon points="' + x2 + ',' + y2 + ' ' + p1 + ' ' + p2 + '" fill="' + (c || DEEP) + '"/>';
  }
  function darr(x, y1, y2, c) { return arr(x, (y1 + y2) / 2, x, y1, c, 1.6) + arr(x, (y1 + y2) / 2, x, y2, c, 1.6); }   /* double-headed vertical arrow */
  function axes(ox, oy, w, h, xl, yl) {
    return arr(ox, oy, ox + w, oy, DEEP, 1.6) + arr(ox, oy, ox, oy - h, DEEP, 1.6) +
      tx(ox + w, oy + 16, xl, { end: 1, c: MUT, fs: 11 }) + tx(ox + 4, oy - h - 6, yl, { c: MUT, fs: 11 });
  }
  /* a smooth curve y = f(t) for t from t0 to t1, mapped to the panel by X and Y */
  function curve(f, t0, t1, X, Y, c, w, dash) {
    var p = [], n = 60;
    for (var i = 0; i <= n; i++) { var t = t0 + (t1 - t0) * i / n; p.push(X(t).toFixed(1) + ',' + Y(f(t)).toFixed(1)); }
    return '<polyline points="' + p.join(' ') + '" fill="none" stroke="' + c + '" stroke-width="' + (w || 2.4) + '"' + (dash ? ' stroke-dasharray="' + dash + '"' : '') + '/>';
  }
  function dot(x, y, c) { return '<circle cx="' + x + '" cy="' + y + '" r="4" fill="' + (c || OR) + '"/>'; }

  /* 1. concentration against time: chord (average rate) and tangent (instantaneous rate) */
  var FIG_RATE = (function () {
    var s = frame(560, 300), X = function (t) { return 60 + 44 * t; }, Y = function (c) { return 250 - 190 * c; };
    var cR = function (t) { return 0.9 * Math.exp(-t / 3); }, cP = function (t) { return 0.9 * (1 - Math.exp(-t / 3)); };
    s += axes(60, 250, 470, 210, 'time, t', 'concentration (mol L⁻¹)');
    s += curve(cR, 0, 10, X, Y, NAVY) + curve(cP, 0, 10, X, Y, GRN);
    s += tx(76, 76, '[R]: reactant falls', { b: 1, c: NAVY }) + tx(372, 72, '[P]: product rises', { b: 1, c: GRN });
    /* chord between t1 = 4 and t2 = 8 */
    s += ln(X(4), Y(cR(4)).toFixed(1), X(8), Y(cR(8)).toFixed(1), NAVY, 1.8, '6 4') + dot(X(4), Y(cR(4)).toFixed(1), NAVY) + dot(X(8), Y(cR(8)).toFixed(1), NAVY);
    s += ln(X(4), 246, X(4), 254, DEEP, 1.4) + ln(X(8), 246, X(8), 254, DEEP, 1.4) + tx(X(4), 268, 't₁', { mid: 1 }) + tx(X(8), 268, 't₂', { mid: 1 });
    /* tangent at t = 1.5 */
    var c0 = cR(1.5), m = -c0 / 3, T = function (t) { return c0 + m * (t - 1.5); };
    s += ln(X(0.3).toFixed(1), Y(T(0.3)).toFixed(1), X(3).toFixed(1), Y(T(3)).toFixed(1), OR, 2) + dot(X(1.5), Y(c0).toFixed(1), OR);
    s += ln(X(1.5), 246, X(1.5), 254, DEEP, 1.4) + tx(X(1.5), 268, 't', { mid: 1 });
    s += tx(300, 136, 'Orange tangent at t:', { b: 1, c: OR, fs: 11 }) + tx(300, 152, 'instantaneous rate = −d[R]/dt', { c: OR, fs: 11 });
    s += tx(300, 174, 'Navy chord from t₁ to t₂:', { b: 1, c: NAVY, fs: 11 }) + tx(300, 190, 'average rate = −Δ[R]/Δt', { c: NAVY, fs: 11 });
    s += tx(20, 290, 'For A → P, the two curves are mirror images: [R] falls as fast as [P] rises.', { c: MUT, fs: 11 });
    return s + '</svg>';
  })();

  /* 2. rate against concentration for zero, first and second order */
  var FIG_ORDERS = (function () {
    var s = frame(560, 230), panels = [[30, 'Zero order', function (c) { return 0.55; }], [210, 'First order', function (c) { return 0.8 * c; }], [390, 'Second order', function (c) { return 0.8 * c * c; }]];
    panels.forEach(function (p) {
      var ox = p[0] + 20, X = function (c) { return ox + 130 * c; }, Y = function (r) { return 180 - 130 * r; };
      s += axes(ox, 180, 140, 140, '[A]', 'rate');
      s += curve(p[2], 0, 1, X, Y, OR);
      s += tx(ox + 70, 210, p[1], { mid: 1, b: 1, c: NAVY });
    });
    s += tx(110, 126, 'rate = k', { c: MUT, fs: 11 }) + tx(280, 168, 'rate = k[A]', { c: MUT, fs: 11 }) + tx(460, 70, 'rate = k[A]²', { c: MUT, fs: 11 });
    return s + '</svg>';
  })();

  /* 3. first order: [A] against t, and ln[A] against t */
  var FIG_FIRST = (function () {
    var s = frame(560, 270);
    var X1 = function (t) { return 50 + 45 * t; }, Y1 = function (c) { return 210 - 160 * c; };
    s += axes(50, 210, 220, 180, 'time, t', '[A]');
    s += curve(function (t) { return Math.exp(-t / 1.6); }, 0, 4.6, X1, Y1, NAVY);
    s += tx(56, 46, '[A]₀', { b: 1, c: NAVY, fs: 11 }) + tx(130, 120, '[A] = [A]₀e<tspan dy="-5" font-size="9">−kt</tspan>', { c: NAVY, fs: 11 });
    s += tx(160, 248, 'Exponential fall: never quite reaches zero', { mid: 1, c: MUT, fs: 11 });
    var X2 = function (t) { return 320 + 45 * t; }, Y2 = function (v) { return 210 - 32 * v; };
    s += axes(320, 210, 220, 180, 'time, t', 'ln[A]');
    s += curve(function (t) { return 5 - 1 * t; }, 0, 4.6, X2, Y2, OR);
    s += tx(326, 46, 'ln[A]₀ (intercept)', { b: 1, c: OR, fs: 11 });
    s += ln(X2(1.5), Y2(3.5), X2(3), Y2(3.5), MUT, 1.2, '4 3') + ln(X2(3), Y2(3.5), X2(3), Y2(2), MUT, 1.2, '4 3');
    s += tx(X2(3) + 6, Y2(2.75) + 4, 'slope = −k', { b: 1, c: DEEP, fs: 11 });
    s += tx(430, 248, 'Straight line: ln[A] = ln[A]₀ − kt', { mid: 1, c: MUT, fs: 11 });
    return s + '</svg>';
  })();

  /* 4. zero order: [A] against t, and rate against t */
  var FIG_ZERO = (function () {
    var s = frame(560, 270);
    var X1 = function (t) { return 50 + 45 * t; }, Y1 = function (c) { return 210 - 160 * c; };
    s += axes(50, 210, 220, 180, 'time, t', '[A]');
    s += curve(function (t) { return 1 - 0.25 * t; }, 0, 4, X1, Y1, NAVY);
    s += tx(56, 46, '[A]₀ (intercept)', { b: 1, c: NAVY, fs: 11 });
    s += ln(X1(1), Y1(0.75), X1(2.2), Y1(0.75), MUT, 1.2, '4 3') + ln(X1(2.2), Y1(0.75), X1(2.2), Y1(0.45), MUT, 1.2, '4 3');
    s += tx(X1(2.2) + 6, Y1(0.6) + 4, 'slope = −k', { b: 1, c: DEEP, fs: 11 });
    s += tx(100, 200, 'zero at t = [A]₀/k', { c: MUT, fs: 10 });
    s += tx(160, 248, 'Straight line: [A] = [A]₀ − kt', { mid: 1, c: MUT, fs: 11 });
    var X2 = function (t) { return 320 + 45 * t; }, Y2 = function (r) { return 210 - 160 * r; };
    s += axes(320, 210, 220, 180, 'time, t', 'rate');
    s += curve(function () { return 0.55; }, 0, 3.6, X2, Y2, OR);
    s += tx(X2(1.8), Y2(0.55) - 10, 'rate = k at every instant', { mid: 1, b: 1, c: OR, fs: 11 });
    s += tx(430, 248, 'Rate does not depend on [A]', { mid: 1, c: MUT, fs: 11 });
    return s + '</svg>';
  })();

  /* 5. first order decay with successive half-lives marked */
  var FIG_HALF = (function () {
    var s = frame(560, 280), th = 1, X = function (t) { return 60 + 100 * t; }, Y = function (c) { return 230 - 180 * c; };
    s += axes(60, 230, 470, 205, 'time', '[A] as a fraction of [A]₀');
    s += curve(function (t) { return Math.pow(0.5, t / th); }, 0, 4.5, X, Y, NAVY);
    [[1, '½', 't½'], [2, '¼', '2t½'], [3, '⅛', '3t½']].forEach(function (q) {
      var c = Math.pow(0.5, q[0]);
      s += ln(60, Y(c), X(q[0]), Y(c), OR, 1.2, '5 4') + ln(X(q[0]), Y(c), X(q[0]), 230, OR, 1.2, '5 4') + dot(X(q[0]), Y(c), OR);
      s += tx(52, Y(c) + 4, q[1], { end: 1, b: 1, c: OR }) + tx(X(q[0]), 247, q[2], { mid: 1, b: 1, c: OR });
    });
    s += tx(52, Y(1) + 4, '1', { end: 1, b: 1, c: NAVY });
    s += tx(300, 90, 'Each half-life is the same length:', { b: 1, c: NAVY, fs: 11 }) + tx(300, 106, '1 → ½ → ¼ → ⅛ in equal steps of time', { c: NAVY, fs: 11 });
    s += tx(300, 128, 't½ = 0.693/k, whatever [A]₀ is', { c: DEEP, b: 1, fs: 11 });
    s += tx(20, 270, 'After n half-lives the fraction left is (½)ⁿ: after 3 half-lives, 12.5% is left.', { c: MUT, fs: 11 });
    return s + '</svg>';
  })();

  /* 6. energy profile of a two-step reaction: the slow step has the higher barrier */
  var FIG_STEPS = (function () {
    var s = frame(560, 290);
    s += axes(50, 250, 490, 225, 'reaction coordinate', 'potential energy');
    s += '<path d="M60 190 L95 190 C130 190 140 62 175 62 C210 62 220 150 250 150 C280 150 290 112 320 112 C350 112 362 220 400 220 L520 220" fill="none" stroke="' + NAVY + '" stroke-width="2.6"/>';
    s += ln(60, 190, 160, 190, MUT, 1, '4 3') + darr(120, 190, 62, OR) + tx(114, 132, 'Ea(1)', { end: 1, b: 1, c: OR });
    s += ln(250, 150, 330, 150, MUT, 1, '4 3') + darr(300, 150, 112, GRN) + tx(304, 168, 'Ea(2)', { b: 1, c: GRN });
    s += tx(175, 52, 'TS 1', { mid: 1, b: 1, c: DEEP }) + tx(320, 102, 'TS 2', { mid: 1, b: 1, c: DEEP });
    s += tx(250, 168, 'intermediate', { mid: 1, c: MUT, fs: 11 });
    s += tx(64, 208, 'reactants', { c: DEEP, fs: 11 }) + tx(440, 238, 'products', { c: DEEP, fs: 11 });
    s += tx(360, 60, 'Step 1 has the higher barrier,', { b: 1, c: OR, fs: 11 }) + tx(360, 76, 'so it is slow: the rate-', { c: OR, fs: 11 }) + tx(360, 92, 'determining step.', { c: OR, fs: 11 });
    s += tx(20, 280, 'TS = transition state (activated complex). The overall rate is set by the slowest step.', { c: MUT, fs: 11 });
    return s + '</svg>';
  })();

  /* 7. orientation of colliding molecules */
  var FIG_ORIENT = (function () {
    var s = frame(560, 260);
    function atom(x, y, l, c) { return '<circle cx="' + x + '" cy="' + y + '" r="13" fill="' + c + '"/>' + tx(x, y + 4, l, { mid: 1, b: 1, c: '#FFFFFF', fs: 12 }); }
    s += tx(280, 26, 'A₂ + B₂ → 2AB: energy is needed, and so is the right orientation', { mid: 1, b: 1, c: NAVY, fs: 13 });
    /* effective: side by side */
    s += tx(30, 56, 'Effective collision', { b: 1, c: GRN });
    s += ln(60, 78, 60, 104, DEEP, 4) + atom(60, 78, 'A', NAVY) + atom(60, 108, 'A', NAVY);
    s += ln(130, 78, 130, 104, DEEP, 4) + atom(130, 78, 'B', OR) + atom(130, 108, 'B', OR);
    s += arr(78, 93, 96, 93, MUT, 1.6) + arr(112, 93, 96, 93, MUT, 1.6);
    s += arr(160, 93, 200, 93, DEEP, 1.8);
    s += ln(225, 78, 225, 108, MUT, 2, '3 3') + ln(265, 78, 265, 108, MUT, 2, '3 3') + ln(225, 78, 265, 78, MUT, 2, '3 3') + ln(225, 108, 265, 108, MUT, 2, '3 3');
    s += atom(225, 78, 'A', NAVY) + atom(225, 108, 'A', NAVY) + atom(265, 78, 'B', OR) + atom(265, 108, 'B', OR);
    s += tx(245, 140, 'activated complex', { mid: 1, c: MUT, fs: 11 });
    s += arr(290, 93, 330, 93, DEEP, 1.8);
    s += ln(360, 78, 400, 78, DEEP, 4) + atom(360, 78, 'A', NAVY) + atom(400, 78, 'B', OR);
    s += ln(360, 112, 400, 112, DEEP, 4) + atom(360, 112, 'A', NAVY) + atom(400, 112, 'B', OR);
    s += tx(430, 90, '2AB formed', { b: 1, c: GRN }) + tx(430, 106, 'bonds reorganise', { c: MUT, fs: 11 });
    /* ineffective: end on */
    s += tx(30, 176, 'Ineffective collision', { b: 1, c: RED });
    s += ln(60, 205, 90, 205, DEEP, 4) + atom(60, 205, 'A', NAVY) + atom(90, 205, 'A', NAVY);
    s += ln(160, 205, 190, 205, DEEP, 4) + atom(160, 205, 'B', OR) + atom(190, 205, 'B', OR);
    s += arr(108, 205, 124, 205, MUT, 1.6) + arr(142, 205, 126, 205, MUT, 1.6);
    s += arr(215, 205, 255, 205, DEEP, 1.8);
    s += ln(290, 205, 320, 205, DEEP, 4) + atom(290, 205, 'A', NAVY) + atom(320, 205, 'A', NAVY) + arr(276, 205, 262, 196, MUT, 1.4);
    s += ln(370, 205, 400, 205, DEEP, 4) + atom(370, 205, 'B', OR) + atom(400, 205, 'B', OR) + arr(414, 205, 428, 196, MUT, 1.4);
    s += tx(440, 200, 'molecules bounce', { c: RED, fs: 11 }) + tx(440, 216, 'apart unchanged', { c: RED, fs: 11 });
    s += tx(20, 250, 'Reaction needs energy ≥ Ea and a suitable orientation (steric factor p).', { c: MUT, fs: 11 });
    return s + '</svg>';
  })();

  /* 8. energy profile of an exothermic reaction */
  var FIG_PROFILE = (function () {
    var s = frame(560, 300);
    s += axes(60, 260, 470, 235, 'reaction coordinate (progress of reaction)', 'potential energy');
    s += '<path d="M70 170 L130 170 C190 170 210 62 260 62 C310 62 330 225 390 225 L520 225" fill="none" stroke="' + NAVY + '" stroke-width="2.6"/>';
    s += ln(70, 62, 300, 62, MUT, 1, '4 3') + ln(130, 170, 520, 170, MUT, 1, '4 3');
    s += darr(150, 170, 62, OR) + tx(144, 112, 'Ea', { end: 1, b: 1, c: OR }) + tx(144, 126, '(forward)', { end: 1, c: OR, fs: 11 });
    s += darr(420, 225, 62, GRN) + tx(426, 120, 'Ea (backward)', { b: 1, c: GRN, fs: 11 }) + tx(426, 135, '= Ea(f) − ΔH', { c: GRN, fs: 11 });
    s += darr(470, 170, 225, RED) + tx(476, 202, 'ΔH', { b: 1, c: RED });
    s += tx(260, 50, 'activated complex (transition state)', { mid: 1, b: 1, c: DEEP, fs: 11 });
    s += tx(76, 188, 'reactants', { c: DEEP, fs: 11 }) + tx(330, 243, 'products', { c: DEEP, fs: 11 });
    s += tx(20, 290, 'Exothermic: ΔH is negative, so the backward barrier is the higher one.', { c: MUT, fs: 11 });
    return s + '</svg>';
  })();

  /* 9. Arrhenius plot: ln k against 1/T */
  var FIG_ARR = (function () {
    var s = frame(560, 280);
    s += axes(70, 230, 450, 205, '1/T (K⁻¹)', 'ln k');
    s += ln(70, 60, 470, 210, NAVY, 2.6);
    s += dot(70, 60, OR) + tx(78, 52, 'intercept = ln A', { b: 1, c: OR, fs: 11 });
    s += ln(230, 120, 390, 120, MUT, 1.4, '5 4') + ln(390, 120, 390, 180, MUT, 1.4, '5 4');
    s += tx(310, 113, 'Δ(1/T)', { mid: 1, c: MUT, fs: 11 }) + tx(396, 154, 'Δ(ln k)', { c: MUT, fs: 11 });
    s += tx(300, 78, 'slope = −Ea/R', { b: 1, c: NAVY, fs: 13 });
    s += tx(150, 214, 'high T (left)', { mid: 1, c: MUT, fs: 11 }) + tx(440, 222, 'low T (right)', { mid: 1, c: MUT, fs: 11 });
    s += tx(20, 270, 'ln k = ln A − (Ea/R)(1/T). With log k: slope = −Ea/2.303R, intercept = log A.', { c: MUT, fs: 11 });
    return s + '</svg>';
  })();

  /* 10. distribution of molecular energies at two temperatures */
  var FIG_MB = (function () {
    var s = frame(560, 280), X = function (e) { return 60 + 60 * e; }, Y = function (f) { return 230 - 300 * f; };
    var mb = function (kt) { return function (e) { return 2 * Math.sqrt(e / Math.PI) * Math.pow(1 / kt, 1.5) * Math.exp(-e / kt); }; };
    var f1 = mb(1), f2 = mb(1.7), Ea = 4.6;
    s += axes(60, 230, 470, 205, 'kinetic energy, E', 'fraction of molecules');
    var tail = function (f, col) { var p = [X(Ea).toFixed(1) + ',230']; for (var e = Ea; e <= 7.6; e += 0.1) p.push(X(e).toFixed(1) + ',' + Y(f(e)).toFixed(1)); p.push(X(7.6).toFixed(1) + ',230'); return '<polygon points="' + p.join(' ') + '" fill="' + col + '"/>'; };
    s += tail(f2, 'rgba(255,107,10,.28)') + tail(f1, 'rgba(14,58,138,.35)');
    s += curve(f1, 0, 7.6, X, Y, NAVY) + curve(f2, 0, 7.6, X, Y, OR);
    s += ln(X(Ea), 50, X(Ea), 230, RED, 1.6, '5 4') + tx(X(Ea), 44, 'Ea', { mid: 1, b: 1, c: RED });
    s += tx(108, 52, 'T₁ (lower)', { b: 1, c: NAVY, fs: 11 }) + tx(200, 112, 'T₂ (higher)', { b: 1, c: OR, fs: 11 });
    s += tx(X(Ea) + 10, 150, 'shaded: fraction with', { c: DEEP, fs: 11 }) + tx(X(Ea) + 10, 166, 'E ≥ Ea, larger at T₂', { c: DEEP, fs: 11 });
    s += tx(20, 270, 'At T₂ the curve is flatter and shifted right; the total area stays the same.', { c: MUT, fs: 11 });
    return s + '</svg>';
  })();

  /* 11. catalysed and uncatalysed paths */
  var FIG_CAT = (function () {
    var s = frame(560, 300);
    s += axes(60, 260, 470, 235, 'reaction coordinate', 'potential energy');
    s += '<path d="M70 190 L130 190 C190 190 210 58 260 58 C310 58 330 225 390 225 L520 225" fill="none" stroke="' + NAVY + '" stroke-width="2.6"/>';
    s += '<path d="M130 190 C190 190 210 128 260 128 C310 128 330 225 390 225" fill="none" stroke="' + GRN + '" stroke-width="2.6" stroke-dasharray="7 4"/>';
    s += ln(70, 190, 300, 190, MUT, 1, '4 3') + ln(150, 58, 280, 58, MUT, 1, '4 3') + ln(230, 128, 300, 128, MUT, 1, '4 3');
    s += darr(160, 190, 58, NAVY) + tx(154, 100, 'Ea', { end: 1, b: 1, c: NAVY }) + tx(154, 114, 'uncatalysed', { end: 1, c: NAVY, fs: 11 });
    s += darr(290, 190, 128, GRN) + tx(284, 156, 'Ea′', { end: 1, b: 1, c: GRN }) + tx(284, 170, 'catalysed', { end: 1, c: GRN, fs: 11 });
    s += darr(460, 190, 225, RED) + tx(466, 212, 'ΔH unchanged', { b: 1, c: RED, fs: 11 });
    s += ln(390, 190, 470, 190, MUT, 1, '4 3');
    s += tx(76, 208, 'reactants', { c: DEEP, fs: 11 }) + tx(330, 243, 'products', { c: DEEP, fs: 11 });
    s += tx(20, 290, 'Catalyst: lower barrier (Ea′ below Ea); reactant and product energies unchanged.', { c: MUT, fs: 11 });
    return s + '</svg>';
  })();

  /* 12. surface area and concentration activities (section 7.9) */
  var FIG_FACT = (function () {
    var s = frame(560, 270);
    var X1 = function (t) { return 50 + 40 * t; }, Y1 = function (m) { return 210 - 150 * m; };
    s += axes(50, 210, 220, 180, 'time', 'loss in mass (CO₂ escaped)');
    s += curve(function (t) { return 0.85 * (1 - Math.exp(-t / 0.8)); }, 0, 5, X1, Y1, OR) + curve(function (t) { return 0.85 * (1 - Math.exp(-t / 2.4)); }, 0, 5, X1, Y1, NAVY);
    s += tx(96, 70, 'powdered CaCO₃', { b: 1, c: OR, fs: 11 }) + tx(170, 150, 'marble chips', { b: 1, c: NAVY, fs: 11 });
    s += tx(160, 248, 'Same final loss, reached sooner by powder', { mid: 1, c: MUT, fs: 11 });
    var X2 = function (c) { return 320 + 2500 * c; }, Y2 = function (r) { return 210 - 150 * r; };
    s += axes(320, 210, 220, 180, 'concentration of Na₂S₂O₃', '1/t (a measure of rate)');
    s += ln(320, 210, X2(0.08), Y2(0.9), NAVY, 2);
    [[0.02, 'A'], [0.04, 'B'], [0.08, 'C']].forEach(function (q) { var x = X2(q[0]), y = Y2(q[0] / 0.08 * 0.9); s += dot(x.toFixed(1), y.toFixed(1), OR) + tx((x - 10).toFixed(1), (y - 8).toFixed(1), q[1], { end: 1, b: 1, c: OR, fs: 11 }); });
    s += tx(430, 248, 'Higher concentration, higher rate', { mid: 1, c: MUT, fs: 11 });
    return s + '</svg>';
  })();

  /* initial-rate table for A + B → products, used by the rate law calculator */
  function irTable(R) {
    var m = R.int(0, 2), n = R.int(0, 2); if (m + n === 0) m = 1;
    var a = R.pick([0.01, 0.02, 0.05, 0.1, 0.2]), b = R.pick([0.01, 0.02, 0.05, 0.1, 0.2]), fa = R.pick([2, 3]), fb = R.pick([2, 3]), both = R.int(0, 1);
    var r1 = R.pick([1.2, 1.5, 2.0, 2.4, 3.0, 3.6, 4.0, 5.0]) * Math.pow(10, -R.int(3, 5)), ra = Math.pow(fa, m), rb = Math.pow(fb, n);
    var rows = [[a, b, r1], [a * fa, b, r1 * ra], both ? [a * fa, b * fb, r1 * ra * rb] : [a, b * fb, r1 * rb]];
    var html = '<div class="oc-scroll"><table class="oc-tbl"><tr><th>Experiment</th><th>[A] (mol L⁻¹)</th><th>[B] (mol L⁻¹)</th><th>Initial rate (mol L⁻¹ s⁻¹)</th></tr>' +
      rows.map(function (r, i) { return '<tr><td>' + (i + 1) + '</td><td>' + fm(r[0], 3) + '</td><td>' + fm(r[1], 3) + '</td><td>' + sci(r[2], 3) + '</td></tr>'; }).join('') + '</table></div>';
    var steps = 'Experiments 1 and 2 ([B] constant): [A] is made ' + fa + ' times and the rate ' + (ra === 1 ? 'does not change' : 'becomes ' + fm(ra, 2) + ' times') + '. ' + fa + '<sup>m</sup> = ' + fm(ra, 2) + ', so <b>m = ' + m + '</b>.<br>' +
      (both ? 'Experiments 2 and 3 ([A] constant): [B] is made ' : 'Experiments 1 and 3 ([A] constant): [B] is made ') + fb + ' times and the rate ' + (rb === 1 ? 'does not change' : 'becomes ' + fm(rb, 2) + ' times') + '. ' + fb + '<sup>n</sup> = ' + fm(rb, 2) + ', so <b>n = ' + n + '</b>.<br>Overall order = m + n = ' + (m + n) + '.';
    return { m: m, n: n, a: a, b: b, r1: r1, k: r1 / (Math.pow(a, m) * Math.pow(b, n)), html: html, steps: steps };
  }

  window.TC12 = {
    id: 'u7', name: 'Class 12 Chemistry (TN)',
    lead: 'Chemical kinetics asks how fast a reaction goes and what controls that speed. This unit is short on reactions and long on reasoning and numbers: rate and its expression for every species, the rate law and order, molecularity, the integrated rate laws for zero and first order reactions (both are derivations the board loves), half-life, collision theory, the Arrhenius equation and the factors that change a rate. Learn the definitions word for word, practise the two derivations until you can write them without notes, and then do the numerical problems daily: first order and Arrhenius problems turn up in almost every +2 paper.',
    path: [
      ['Rate and its expression', 'Learn average and instantaneous rate from the concentration-time graph, and write the rate of any balanced reaction in terms of each species (divide by the coefficient, minus sign for reactants). Work the first generator of the rate law calculator.'],
      ['Rate law, order and k', 'Learn the rate law, the difference between rate and rate constant, the units of k for each order, and how to find orders from initial-rate data. Practise in the rate law calculator until the table method is automatic.'],
      ['Molecularity and mechanism', 'Learn elementary reactions, molecularity, the rate-determining step (H₂O₂ with I⁻ and the hydrolysis of t-butyl bromide) and the order versus molecularity table. Do the order or molecularity sorting lab.'],
      ['Integrated rate laws', 'Derive the first order and zero order equations on paper three times each, with the graphs. Learn pseudo first order with the ester example. Put the derivation steps in order in the derivation lab.'],
      ['Half-life', 'Derive t½ = 0.693/k and t½ = [A]₀/2k and learn what each says about initial concentration. Use the first order calculator and the concentration-time explorer.'],
      ['Collision theory and Arrhenius', 'Learn collision frequency, the energy factor e^(−Ea/RT), the steric factor p, then k = Ae^(−Ea/RT), the ln k against 1/T plot and the two-temperature form. Draw the energy profile. Work the Arrhenius calculator and the Arrhenius plot lab.'],
      ['Factors and catalysis', 'Learn the factors with the textbook activities (thiosulphate, marble chips, MnSO₄ in the permanganate-oxalic acid reaction), and how a catalyst lowers Ea without changing ΔH.'],
      ['Practise and revise', 'Answer every practice question on paper, especially the 5-mark numericals and derivations, then go through the memory cards and the formula sheet.']
    ],
    cold: [
      ['Rate for aA + bB → cC + dD', '$\\text{Rate} = -\\frac{1}{a}\\frac{d[A]}{dt} = -\\frac{1}{b}\\frac{d[B]}{dt} = \\frac{1}{c}\\frac{d[C]}{dt} = \\frac{1}{d}\\frac{d[D]}{dt}$, unit mol L⁻¹ s⁻¹.'],
      ['Rate law and order', 'Rate = k[A]ᵐ[B]ⁿ, with m and n found by experiment; order = m + n (zero, whole number or fraction). Unit of k for order n: (mol L⁻¹)¹⁻ⁿ s⁻¹.'],
      ['First order', '$k = \\frac{2.303}{t}\\log\\frac{[A]_0}{[A]}$, $t_{1/2} = \\frac{0.693}{k}$: half-life does not depend on the initial concentration. ln[A] against t is a straight line of slope −k.'],
      ['Zero order', '$k = \\frac{[A]_0 - [A]}{t}$, $t_{1/2} = \\frac{[A]_0}{2k}$: half-life is directly proportional to the initial concentration. [A] against t is a straight line of slope −k.'],
      ['Arrhenius equation', '$k = Ae^{-E_a/RT}$; $\\log\\frac{k_2}{k_1} = \\frac{E_a}{2.303R}\\left(\\frac{T_2 - T_1}{T_1T_2}\\right)$. ln k against 1/T is a straight line of slope −Ea/R.'],
      ['Order versus molecularity', 'Order is experimental and may be zero or fractional; molecularity is the number of species in an elementary step and is always a whole number (1, 2 or 3).']
    ],
    topics: [
      {
        id: 'rate', icon: '⏱️', name: 'Rate of a reaction: average and instantaneous', sec: '7.1, 7.1.1 and 7.1.2',
        idea: '<p><b>Chemical kinetics</b> is the study of the rate and the mechanism of chemical reactions under given conditions. Thermodynamics tells us whether a reaction can happen; kinetics tells us how fast it happens. Diamond turning into graphite is thermodynamically favourable but so slow that we never see it, while the precipitation of silver chloride is over in a split second.</p><p>The <b>rate of a reaction</b> is the change in concentration of a reactant or a product per unit time. For a reaction R → P, the concentration of R falls and that of P rises, so</p><p>$\\text{Rate} = -\\frac{d[R]}{dt} = +\\frac{d[P]}{dt}$</p><p>The minus sign in front of the reactant term only makes the rate a positive number, because d[R] itself is negative. Concentration is usually in mol L⁻¹ and time in seconds, so the <b>unit of rate is mol L⁻¹ s⁻¹</b>. For gases, concentration may be replaced by partial pressure, giving atm s⁻¹.</p><p><b>Stoichiometry and rate (7.1.1).</b> When the coefficients are not all 1, the species change at different speeds. In 2NO + O₂ → 2NO₂, two NO are used for every O₂, so [NO] falls twice as fast as [O₂]. To get a single rate for the reaction, divide each rate of change by its coefficient:</p><p>for aA + bB → cC + dD, $\\text{Rate} = -\\frac{1}{a}\\frac{d[A]}{dt} = -\\frac{1}{b}\\frac{d[B]}{dt} = +\\frac{1}{c}\\frac{d[C]}{dt} = +\\frac{1}{d}\\frac{d[D]}{dt}$</p><p><b>Average and instantaneous rate (7.1.2).</b> Rates are not steady: as reactants are used up, the reaction slows. The <b>average rate</b> over an interval is $-\\frac{\\Delta[R]}{\\Delta t} = -\\frac{[R]_2 - [R]_1}{t_2 - t_1}$, the slope of the chord joining two points on the concentration-time curve. The <b>instantaneous rate</b> is the rate at one particular moment: shrink Δt towards zero and the chord becomes the <b>tangent</b> to the curve at that time, so the instantaneous rate is $-\\frac{d[R]}{dt}$, the negative of the slope of the tangent. The instantaneous rate at t = 0, just after mixing, is called the <b>initial rate</b>.</p>',
        fig: FIG_RATE, cap: 'Concentration-time curves for R → P. The slope of a chord gives the average rate over an interval; the slope of the tangent at one instant gives the instantaneous rate. Both slopes fall as the reaction proceeds, because the reaction slows down.',
        f: [
          ['Rate of reaction', 'change in concentration of a reactant or product per unit time'],
          ['Unit of rate', 'mol L⁻¹ s⁻¹ (also mol dm⁻³ s⁻¹, M s⁻¹); for gases atm s⁻¹'],
          ['Average rate', '$r_{av} = -\\frac{\\Delta[R]}{\\Delta t} = \\frac{\\Delta[P]}{\\Delta t}$, the slope of a chord on the concentration-time curve'],
          ['Instantaneous rate', '$r_{inst} = -\\frac{d[R]}{dt} = \\frac{d[P]}{dt}$, minus the slope of the tangent at time t'],
          ['Initial rate', 'the instantaneous rate at t = 0, when the reactants have just been mixed'],
          ['Rate for aA + bB → cC + dD', '$-\\frac{1}{a}\\frac{d[A]}{dt} = -\\frac{1}{b}\\frac{d[B]}{dt} = \\frac{1}{c}\\frac{d[C]}{dt} = \\frac{1}{d}\\frac{d[D]}{dt}$'],
          ['Why the minus sign', 'reactant concentrations fall (d[R] is negative); the minus sign keeps the rate positive']
        ],
        rx: [
          ['2NO(g) + O₂(g) → 2NO₂(g)', 'oxidation of nitric oxide: Rate = −½ d[NO]/dt = −d[O₂]/dt = ½ d[NO₂]/dt'],
          ['2N₂O₅(g) → 4NO₂(g) + O₂(g)', 'decomposition of dinitrogen pentoxide: NO₂ forms twice as fast as N₂O₅ disappears; O₂ forms at half the rate at which N₂O₅ disappears'],
          ['2H₂O₂(aq) → 2H₂O(l) + O₂(g)', 'decomposition of hydrogen peroxide: water forms twice as fast as O₂'],
          ['N₂(g) + 3H₂(g) → 2NH₃(g)', 'synthesis of ammonia: Rate = −d[N₂]/dt = −⅓ d[H₂]/dt = ½ d[NH₃]/dt']
        ],
        ex: [
          ['For 2NO(g) + O₂(g) → 2NO₂(g), the concentration of O₂ falls at 0.2 mol L⁻¹ s⁻¹. Find the rate of disappearance of NO, the rate of formation of NO₂ and the rate of the reaction.', 'Rate = −½ d[NO]/dt = −d[O₂]/dt = ½ d[NO₂]/dt<br>−d[O₂]/dt = 0.2, so rate of reaction = <b>0.2 mol L⁻¹ s⁻¹</b>.<br>−d[NO]/dt = 2 × 0.2 = <b>0.4 mol L⁻¹ s⁻¹</b>.<br>d[NO₂]/dt = 2 × 0.2 = <b>0.4 mol L⁻¹ s⁻¹</b>.'],
          ['In N₂O₅(g) → 2NO₂(g) + ½O₂(g), N₂O₅ disappears at 6.5 × 10⁻² mol L⁻¹ s⁻¹. Find the rates of formation of NO₂ and O₂.', 'Rate = −d[N₂O₅]/dt = ½ d[NO₂]/dt = 2 d[O₂]/dt (dividing by the coefficient ½ is multiplying by 2).<br>d[NO₂]/dt = 2 × 6.5 × 10⁻² = <b>1.3 × 10⁻¹ mol L⁻¹ s⁻¹</b>.<br>d[O₂]/dt = 6.5 × 10⁻² / 2 = <b>3.25 × 10⁻² mol L⁻¹ s⁻¹</b>.'],
          ['The concentration of a reactant A falls from 0.80 mol L⁻¹ at t = 0 to 0.60 mol L⁻¹ at 10 min and to 0.46 mol L⁻¹ at 20 min. Find the average rate in each interval. What does the result show?', 'First interval: $r_{av} = -\\frac{0.60 - 0.80}{10 - 0} = 0.020$ mol L⁻¹ min⁻¹ (= 0.020/60 = 3.33 × 10⁻⁴ mol L⁻¹ s⁻¹).<br>Second interval: $r_{av} = -\\frac{0.46 - 0.60}{20 - 10} = 0.014$ mol L⁻¹ min⁻¹.<br>The rate <b>falls with time</b>, because the reactant concentration is falling. That is why we need the instantaneous rate to describe the speed at one moment.'],
          ['Hydrogen peroxide decomposes, 2H₂O₂ → 2H₂O + O₂, and 48 g of O₂ is formed per minute. At what rate is water formed?', 'Moles of O₂ per minute = 48/32 = 1.5 mol min⁻¹.<br>From the equation, 2 mol of water form with each mol of O₂: d[H₂O]/dt = 2 d[O₂]/dt.<br>Rate of formation of water = 2 × 1.5 = <b>3.0 mol min⁻¹</b> (H₂O₂ is also used at 3.0 mol min⁻¹).']
        ],
        rules: [['Divide by the coefficient, put a minus sign on reactants.', 'Then all the expressions give the same number: the rate of the reaction. Without dividing you only have the rate of change of one species.'], ['The rate of reaction depends on how the equation is written.', '2N₂O₅ → 4NO₂ + O₂ has a rate equal to half the rate of disappearance of N₂O₅; N₂O₅ → 2NO₂ + ½O₂ has a rate equal to it. The rate of change of each species is the same in both.'], ['A slope read from a graph needs a tangent, not a chord, for an instantaneous rate.', 'Draw the tangent at the time asked, take two far-apart points on it and divide the rise by the run.']],
        hooks: [['Chord for average, tangent for instant', 'Two points on the curve give the average rate; one touching line gives the instantaneous rate.'], ['Minus for what is used up', 'Reactants disappear, so their d[ ]/dt carries a minus sign; products appear, plus sign.']],
        mist: ['Forgetting to divide by the stoichiometric coefficient when the question asks for “the rate of the reaction”.', 'Writing the rate as −d[P]/dt or +d[R]/dt, which gives a negative rate.', 'Treating the average rate over a long interval as if it were the instantaneous rate at the start.', 'Mixing minutes and seconds: 0.020 mol L⁻¹ min⁻¹ is 3.33 × 10⁻⁴ mol L⁻¹ s⁻¹, not 1.2 mol L⁻¹ s⁻¹.'],
        board: 'Very common. One-mark questions ask for the rate of formation of a product from the rate of disappearance of a reactant (N₂O₅, NH₃, H₂O₂). Two-mark questions: define average and instantaneous rate, or write the rate expression for a given equation in terms of each species (book-back style, for example 3A + 5B₂ → 4CD).',
        ask: ['1 mark: N₂O₅ disappears at x; find the rate of formation of NO₂ and O₂', '2 marks: define average rate and instantaneous rate', '2 marks: write the rate of reaction in terms of each species', '3 marks: find average rates from a table and comment'],
        lab: 'ratelawcalc'
      },
      {
        id: 'ratelaw', icon: '📐', name: 'Rate law, rate constant and order of a reaction', sec: '7.3 (rate law and rate constant)',
        idea: '<p>The rate of a reaction depends on the concentrations of the reactants. This dependence is found <b>by experiment</b> and written as the <b>rate law</b> (rate equation). For aA + bB → products,</p><p>$\\text{Rate} = k[A]^m[B]^n$</p><p>Here <b>k is the rate constant</b> and m and n are the <b>orders with respect to A and B</b>. The <b>overall order</b> is m + n. The exponents are not taken from the balanced equation: m need not equal a, and n need not equal b. They can be <b>zero, a whole number or a fraction</b>, and must be found by measuring rates.</p><ul><li>For 2NO + O₂ → 2NO₂, experiment gives Rate = k[NO]²[O₂]: second order in NO, first order in O₂, third order overall.</li><li>For 5Br⁻ + BrO₃⁻ + 6H⁺ → 3Br₂ + 3H₂O, Rate = k[Br⁻][BrO₃⁻][H⁺]²: overall order 1 + 1 + 2 = 4, nowhere near the total of the coefficients (12).</li><li>For CH₃CHO → CH₄ + CO, Rate = k[CH₃CHO]^(3/2): order 3/2.</li></ul><p><b>Rate constant.</b> If every concentration in the rate law is 1 mol L⁻¹, Rate = k, so k is the rate of the reaction at unit concentrations (it is also called the specific reaction rate). At a fixed temperature k is constant: it does not change as the reaction proceeds. It changes with temperature and with a catalyst.</p><p><b>Units of k.</b> For overall order n, Rate = k × (concentration)ⁿ, so k = (mol L⁻¹ s⁻¹)/(mol L⁻¹)ⁿ = (mol L⁻¹)¹⁻ⁿ s⁻¹. Zero order: mol L⁻¹ s⁻¹; first order: s⁻¹; second order: L mol⁻¹ s⁻¹; third order: L² mol⁻² s⁻¹. The unit of k tells you the order.</p><p><b>Finding the order from initial rates.</b> Measure the initial rate several times, changing one concentration at a time. If doubling [A] (with [B] fixed) doubles the rate, the order in A is 1; if it quadruples the rate, 2; if the rate is unchanged, 0. In general, ratio of rates = (ratio of concentrations)ᵐ.</p>',
        fig: FIG_ORDERS, cap: 'How the rate depends on the concentration of a reactant: constant for zero order, proportional for first order, proportional to the square for second order.',
        f: [
          ['Rate law', 'Rate = k[A]ᵐ[B]ⁿ: an expression found by experiment that relates the rate to the concentrations of the reactants'],
          ['Rate constant k', 'the proportionality constant in the rate law; equals the rate when all concentrations are 1 mol L⁻¹ (specific reaction rate)'],
          ['Order of a reaction', 'the sum of the powers of the concentration terms in the experimentally determined rate law: m + n'],
          ['Order may be', 'zero, a whole number or a fraction; it applies to the overall reaction'],
          ['Unit of k for order n', '(mol L⁻¹)¹⁻ⁿ s⁻¹'],
          ['Zero, first, second, third order', 'mol L⁻¹ s⁻¹; s⁻¹; L mol⁻¹ s⁻¹; L² mol⁻² s⁻¹'],
          ['Initial-rate method', '$\\frac{r_2}{r_1} = \\left(\\frac{[A]_2}{[A]_1}\\right)^m$ with [B] held constant']
        ],
        rx: [
          ['5Br⁻ + BrO₃⁻ + 6H⁺ → 3Br₂ + 3H₂O', 'Rate = k[Br⁻][BrO₃⁻][H⁺]²: fourth order overall'],
          ['CH₃CHO → CH₄ + CO (heat)', 'decomposition of acetaldehyde: Rate = k[CH₃CHO]^(3/2), order 3/2'],
          ['H₂ + Br₂ → 2HBr', 'Rate = k[H₂][Br₂]^(1/2): order 3/2 although the equation has two molecules'],
          ['2NO + Br₂ → 2NOBr', 'Rate = k[NO]²[Br₂]: second order in NO, first order in Br₂, third order overall']
        ],
        ex: [
          ['Find the order with respect to each reactant and the overall order: (a) Rate = k[Br⁻][BrO₃⁻][H⁺]² (b) Rate = k[CH₃CHO]^(3/2).', '(a) Order in Br⁻ = 1, in BrO₃⁻ = 1, in H⁺ = 2; overall order = 1 + 1 + 2 = <b>4</b>.<br>(b) Order in CH₃CHO = 3/2; overall order = <b>3/2</b> (a fractional order).'],
          ['For x + 2y → products, the rate is 4 × 10⁻³ mol L⁻¹ s⁻¹ when [x] = [y] = 0.2 M, and the rate constant is 2 × 10⁻² s⁻¹. What is the overall order?', 'The unit of k, s⁻¹, is the unit of a first order rate constant.<br>Check: $k[x] = 2\\times10^{-2}\\times0.2 = 4\\times10^{-3}$ mol L⁻¹ s⁻¹, which is the given rate.<br>So the reaction is <b>first order overall</b> (first order in x, zero order in y), even though the equation shows 2y.'],
          ['For 2NO(g) + Cl₂(g) → 2NOCl(g) the initial rates were: (1) [NO] = 0.010 M, [Cl₂] = 0.010 M, rate 1.2 × 10⁻⁴ M s⁻¹; (2) [NO] = 0.020 M, [Cl₂] = 0.010 M, rate 4.8 × 10⁻⁴ M s⁻¹; (3) [NO] = 0.020 M, [Cl₂] = 0.020 M, rate 9.6 × 10⁻⁴ M s⁻¹. Find the orders, the rate law and k.', 'Experiments 1 and 2 ([Cl₂] fixed): [NO] doubles, rate goes up $\\frac{4.8\\times10^{-4}}{1.2\\times10^{-4}} = 4$ times. $2^m = 4$, so <b>m = 2</b>.<br>Experiments 2 and 3 ([NO] fixed): [Cl₂] doubles, rate doubles: $2^n = 2$, so <b>n = 1</b>.<br>Rate law: <b>Rate = k[NO]²[Cl₂]</b>, third order overall.<br>From experiment 1: $k = \\frac{1.2\\times10^{-4}}{(0.010)^2(0.010)} = \\frac{1.2\\times10^{-4}}{1\\times10^{-6}} = $ <b>120 L² mol⁻² s⁻¹</b>.'],
          ['For Rate = k[A]²[B][L]^(3/2), how does the rate change when (i) [L] is made four times, (ii) [A] and [B] are both doubled, (iii) [A] is halved, (iv) [A] is made one-third and [L] four times?', '(i) $4^{3/2} = 8$: rate becomes <b>8 times</b>.<br>(ii) $2^2\\times2 = 8$: <b>8 times</b>.<br>(iii) $(\\frac{1}{2})^2 = \\frac{1}{4}$: rate becomes <b>one-fourth</b>.<br>(iv) $(\\frac{1}{3})^2\\times4^{3/2} = \\frac{8}{9}$: rate becomes <b>8/9 of the original</b>.'],
          ['The rate of formation of a dimer in a second order reaction is 7.5 × 10⁻³ mol L⁻¹ s⁻¹ when the monomer concentration is 0.05 mol L⁻¹. Find the rate constant.', 'Rate = k[M]²<br>$k = \\frac{7.5\\times10^{-3}}{(0.05)^2} = \\frac{7.5\\times10^{-3}}{2.5\\times10^{-3}} = $ <b>3.0 L mol⁻¹ s⁻¹</b>.']
        ],
        rules: [['Never read the order off the balanced equation.', 'Only an elementary step (a single-step reaction) has orders equal to its coefficients. For an overall reaction the orders come from experiment.'], ['Rate changes with time; k does not.', 'At constant temperature k stays the same throughout the reaction. Raise the temperature or add a catalyst and k changes.'], ['The unit of k gives away the order.', 's⁻¹ means first order; mol L⁻¹ s⁻¹ zero; L mol⁻¹ s⁻¹ second. mol^(−1/2) L^(1/2) s⁻¹ means order 3/2.']],
        hooks: [['Same rate unit, changing k unit', 'Rate is always mol L⁻¹ s⁻¹; the unit of k shifts by L mol⁻¹ for each extra order.'], ['Double and look: 1, 2, 4, 8', 'Doubling a concentration multiplies the rate by 1 (zero order), 2 (first), 4 (second), 8 (third).']],
        mist: ['Writing the rate law for an overall reaction from its coefficients, for example Rate = k[Br⁻]⁵[BrO₃⁻][H⁺]⁶.', 'Saying the rate constant changes as reactants are used up.', 'Giving the unit of k as mol L⁻¹ s⁻¹ for every order.', 'In initial-rate problems, comparing two experiments in which both concentrations changed.'],
        board: 'A favourite area. One-mark: unit of k for a given order, or what happens to the rate when a concentration is doubled. Two-mark: define rate law and rate constant; differences between rate and rate constant; write the rate law for a given order (book-back: 3/2 order in x and zero order in y; second order in NO and first in Br₂). Three-mark: find orders and k from an initial-rate table.',
        ask: ['1 mark: unit of rate constant for a zero or second order reaction', '2 marks: differences between rate and rate constant', '2 marks: how does the rate change if [A] is doubled (given the rate law)?', '3 marks: find the rate law and k from initial-rate data'],
        lab: 'ratelawcalc'
      },
      {
        id: 'molec', icon: '🧩', name: 'Molecularity, elementary reactions and the rate-determining step', sec: '7.4',
        idea: '<p>Most reactions do not happen in one go. They proceed through a series of simple steps called the <b>mechanism</b>. <b>Each single step in a reaction mechanism is called an elementary reaction.</b> The <b>molecularity</b> is the total number of reactant species (atoms, ions or molecules) taking part in an elementary step.</p><ul><li><b>Unimolecular</b>: one species, e.g. O₃ → O₂ + O, or the first step of the hydrolysis of t-butyl bromide, (CH₃)₃CBr → (CH₃)₃C⁺ + Br⁻.</li><li><b>Bimolecular</b>: two species collide, e.g. 2HI → H₂ + I₂, or H₂O₂ + I⁻ → H₂O + IO⁻.</li><li><b>Termolecular</b>: three species collide at once, e.g. 2NO + O₂ → 2NO₂ (usually given as the example). Steps with more than three species are practically unknown, because a simultaneous collision of four particles is extremely unlikely.</li></ul><p>For an elementary step only, the rate law can be written from the equation: the order equals the molecularity. A + B → products (elementary) has Rate = k[A][B].</p><p><b>Rate-determining step.</b> In a multistep mechanism the steps run at different speeds. The <b>slowest step limits the overall rate</b>, just as the slowest worker on an assembly line limits output. Its molecularity and its rate law give the rate law of the whole reaction. The TN book’s two examples:</p><ul><li>Hydrolysis of t-butyl bromide: the slow step is ionisation of (CH₃)₃CBr alone, so Rate = k[(CH₃)₃CBr]; the reaction is unimolecular (S<sub>N</sub>1).</li><li>Decomposition of H₂O₂ catalysed by I⁻: the slow step involves H₂O₂ and I⁻, so Rate = k[H₂O₂][I⁻]; the reaction is bimolecular.</li></ul><p><b>Order and molecularity compared.</b> Order is an experimental quantity for the overall reaction and may be zero or fractional. Molecularity is a theoretical count for each elementary step and is always a whole number (1, 2 or 3), never zero.</p>',
        fig: FIG_STEPS, cap: 'Energy profile of a two-step reaction. The first step has the higher barrier, so it is the slow, rate-determining step; the intermediate formed in it is used up in the fast second step.',
        f: [
          ['Elementary reaction', 'each single step in a reaction mechanism'],
          ['Molecularity', 'the total number of reactant species taking part in an elementary step'],
          ['Molecularity values', '1 (unimolecular), 2 (bimolecular), 3 (termolecular): always a whole number, never zero or a fraction'],
          ['Rate-determining step', 'the slowest step of a mechanism; it decides the rate law of the overall reaction'],
          ['Intermediate', 'a species formed in one step and used up in a later step (e.g. IO⁻); it does not appear in the overall equation'],
          ['Order of an elementary step', 'equals its molecularity'],
          ['Complex reaction', 'a reaction that takes place in more than one elementary step']
        ],
        rx: [
          ['H₂O₂(aq) + I⁻(aq) → H₂O(l) + IO⁻(aq)', 'step 1, slow (rate-determining), bimolecular'],
          ['H₂O₂(aq) + IO⁻(aq) → H₂O(l) + I⁻(aq) + O₂(g)', 'step 2, fast; I⁻ is regenerated, so it is a catalyst'],
          ['(CH₃)₃CBr → (CH₃)₃C⁺ + Br⁻', 'step 1 of the hydrolysis of t-butyl bromide, slow, unimolecular'],
          ['(CH₃)₃C⁺ + OH⁻ → (CH₃)₃COH', 'step 2, fast: the carbocation is captured by hydroxide'],
          ['2HI(g) → H₂(g) + I₂(g)', 'a bimolecular elementary reaction (thermal decomposition of hydrogen iodide)']
        ],
        der: [
          {
            kind: 'Mechanism', h: 'Decomposition of hydrogen peroxide catalysed by iodide ions: deriving the rate law from the slow step',
            fig: FIG_STEPS,
            steps: [
              'Overall reaction: 2H₂O₂(aq) → 2H₂O(l) + O₂(g), in the presence of I⁻ ions.',
              'Step 1 (slow): H₂O₂ + I⁻ → H₂O + IO⁻. One H₂O₂ molecule collides with one iodide ion; the O–O bond breaks and the hypoiodite ion IO⁻ is formed as an <b>intermediate</b>.',
              'Step 2 (fast): H₂O₂ + IO⁻ → H₂O + I⁻ + O₂. A second H₂O₂ molecule reacts with the hypoiodite ion; oxygen is released and I⁻ is given back.',
              'Adding the two steps, IO⁻ cancels (made in step 1, used in step 2) and I⁻ cancels (used in step 1, regenerated in step 2): 2H₂O₂ → 2H₂O + O₂. I⁻ is therefore a catalyst.',
              'The rate of the overall reaction is the rate of the slow step 1. Since step 1 is elementary, its rate law follows from its equation: Rate = k[H₂O₂][I⁻].',
              'Step 1 involves two species, so the reaction is <b>bimolecular</b>; it is first order in H₂O₂, first order in I⁻, second order overall.'
            ],
            res: 'Rate = k[H₂O₂][I⁻]; the slow step 1 is rate-determining and the reaction is bimolecular.'
          }
        ],
        ex: [
          ['Assuming each is an elementary reaction, write the rate expression and the rate law: (i) 3A + 5B₂ → 4CD (ii) X₂ + Y₂ → 2XY.', '(i) $\\text{Rate} = -\\frac{1}{3}\\frac{d[A]}{dt} = -\\frac{1}{5}\\frac{d[B_2]}{dt} = \\frac{1}{4}\\frac{d[CD]}{dt}$; rate law (elementary): Rate = k[A]³[B₂]⁵.<br>(ii) $\\text{Rate} = -\\frac{d[X_2]}{dt} = -\\frac{d[Y_2]}{dt} = \\frac{1}{2}\\frac{d[XY]}{dt}$; rate law: Rate = k[X₂][Y₂].<br>(Only because they are stated to be elementary can the coefficients be used as orders.)'],
          ['The reaction NO₂(g) + CO(g) → NO(g) + CO₂(g) is found to have Rate = k[NO₂]² below 500 K. The proposed mechanism is: step 1 (slow) 2NO₂ → NO₃ + NO; step 2 (fast) NO₃ + CO → NO₂ + CO₂. Explain the rate law.', 'Step 1 is slow and rate-determining. It is an elementary bimolecular step involving two NO₂ molecules, so its rate law is k[NO₂]².<br>CO enters only in the fast step 2, so changing [CO] does not change the rate: the reaction is <b>zero order in CO</b>.<br>Adding the steps: NO₃ (intermediate) and one NO₂ cancel, giving NO₂ + CO → NO + CO₂. The mechanism explains why the rate law is <b>Rate = k[NO₂]²</b>, second order overall.']
        ],
        rules: [['The overall equation does not show the mechanism.', 'Catalysts and intermediates (I⁻, IO⁻) cancel out when the steps are added, so they are invisible in the overall equation but can appear in the rate law.'], ['Molecularity belongs to a step, order to the whole reaction.', 'A question that asks for the molecularity of an overall complex reaction means the molecularity of its slow step.']],
        hooks: [['Slowest step sets the pace', 'Like the narrowest part of a funnel: everything waits for it.'], ['Molecularity: 1, 2, 3 and never 0', 'You cannot have a collision of zero molecules or of half a molecule.']],
        mist: ['Saying molecularity can be zero or fractional.', 'Using the overall equation 2H₂O₂ → 2H₂O + O₂ to write Rate = k[H₂O₂]²; experiment gives k[H₂O₂][I⁻].', 'Calling IO⁻ a catalyst: it is an intermediate. I⁻ is the catalyst.', 'Forgetting that a termolecular step is rare and a step of four or more molecules is practically unknown.'],
        board: 'Two-mark questions: define elementary reaction and molecularity; explain the rate-determining step with an example (book-back). Three-mark: differences between order and molecularity (any three points), often asked with “what is an elementary reaction?”.',
        ask: ['1 mark: molecularity of a reaction cannot be ...', '2 marks: explain the rate-determining step with an example', '3 marks: give three differences between order and molecularity'],
        lab: 'molsort'
      },
      {
        id: 'first', icon: '📉', name: 'Integrated rate law for a first order reaction', sec: '7.5 and 7.5.1',
        idea: '<p>The rate law $-\\frac{d[A]}{dt} = k[A]^x$ is a <b>differential</b> rate law: it gives the rate at one instant. In practice we want to know how much reactant is left after a given time, or how long it takes to use up a given fraction. For that we integrate the rate law to get the <b>integrated rate equation</b>, which relates concentration and time directly.</p><p>For a <b>first order reaction</b> A → products, $-\\frac{d[A]}{dt} = k[A]$. Separating variables and integrating from [A]₀ at t = 0 to [A] at time t gives</p><p>$\\ln\\frac{[A]_0}{[A]} = kt$, or $k = \\frac{2.303}{t}\\log\\frac{[A]_0}{[A]}$</p><p>If a is the initial amount and x the amount reacted in time t, then [A]₀ ∝ a and [A] ∝ (a − x), so $k = \\frac{2.303}{t}\\log\\frac{a}{a - x}$. Only the <b>ratio</b> of concentrations appears, so any quantity proportional to concentration (moles, mass, pressure, volume of titrant, optical rotation) can be used.</p><p><b>Graphs.</b> Rearranging, ln[A] = ln[A]₀ − kt, which has the form y = c + mx. A plot of <b>ln[A] against t is a straight line</b> with slope −k and intercept ln[A]₀. Equally, log([A]₀/[A]) against t is a straight line through the origin with slope k/2.303. The concentration itself falls <b>exponentially</b>: [A] = [A]₀e<sup>−kt</sup>.</p><p><b>Examples of first order reactions</b> (from the book): decomposition of dinitrogen pentoxide, decomposition of sulphuryl chloride, decomposition of hydrogen peroxide in aqueous solution, and the isomerisation of cyclopropane to propene. Radioactive decay is also first order.</p><p><b>Gas-phase version.</b> For A(g) → B(g) + C(g) at constant volume, with initial pressure P₀ and total pressure Pₜ at time t: the partial pressure of A left is 2P₀ − Pₜ, so $k = \\frac{2.303}{t}\\log\\frac{P_0}{2P_0 - P_t}$.</p>',
        fig: FIG_FIRST, cap: 'First order reaction: [A] falls exponentially (left); ln[A] against t is a straight line of slope −k and intercept ln[A]₀ (right). A straight-line ln[A] plot is the graphical test for first order.',
        f: [
          ['Differential rate law', '$-\\frac{d[A]}{dt} = k[A]$'],
          ['Integrated form', '$\\ln\\frac{[A]_0}{[A]} = kt$; $k = \\frac{2.303}{t}\\log\\frac{[A]_0}{[A]}$'],
          ['In terms of a and x', '$k = \\frac{2.303}{t}\\log\\frac{a}{a - x}$'],
          ['Exponential form', '$[A] = [A]_0e^{-kt}$'],
          ['Straight-line plot', 'ln[A] against t: slope −k, intercept ln[A]₀; or log([A]₀/[A]) against t: slope k/2.303'],
          ['Unit of k', 'time⁻¹ (s⁻¹, min⁻¹, h⁻¹): independent of concentration units'],
          ['Gas phase A → B + C', '$k = \\frac{2.303}{t}\\log\\frac{P_0}{2P_0 - P_t}$']
        ],
        rx: [
          ['2N₂O₅(g) → 4NO₂(g) + O₂(g)', 'first order decomposition of dinitrogen pentoxide'],
          ['SO₂Cl₂(g) → SO₂(g) + Cl₂(g)', 'first order decomposition of sulphuryl chloride'],
          ['2H₂O₂(aq) → 2H₂O(l) + O₂(g)', 'first order decomposition of hydrogen peroxide in aqueous solution'],
          ['cyclopropane (C₃H₆) → propene (CH₃–CH=CH₂)', 'first order isomerisation; the three-membered ring opens on heating']
        ],
        der: [
          {
            kind: 'Derivation', h: 'Derive the integrated rate law for a first order reaction A → products',
            steps: [
              'For a first order reaction, the rate is proportional to the first power of [A]: $-\\frac{d[A]}{dt} = k[A]$.',
              'Separate the variables: $-\\frac{d[A]}{[A]} = k\\,dt$.',
              'Integrate between the limits [A] = [A]₀ at t = 0 and [A] = [A] at time t: $-\\int_{[A]_0}^{[A]}\\frac{d[A]}{[A]} = k\\int_{0}^{t}dt$.',
              'This gives $-(\\ln[A] - \\ln[A]_0) = k(t - 0)$, that is $\\ln[A]_0 - \\ln[A] = kt$.',
              'So $\\ln\\frac{[A]_0}{[A]} = kt$. Changing to common logarithms (ln x = 2.303 log x): $2.303\\log\\frac{[A]_0}{[A]} = kt$.',
              'Hence $k = \\frac{2.303}{t}\\log\\frac{[A]_0}{[A]}$. Also $\\ln[A] = \\ln[A]_0 - kt$ (y = c + mx), so ln[A] against t is a straight line with slope −k; and $[A] = [A]_0e^{-kt}$.'
            ],
            res: '$k = \\frac{2.303}{t}\\log\\frac{[A]_0}{[A]}$; ln[A] against t is linear with slope −k.'
          }
        ],
        ex: [
          ['A first order reaction is 40% complete in 50 minutes. Calculate the rate constant and the time taken for 80% completion.', 'Take a = 100; after 50 min, a − x = 60.<br>$k = \\frac{2.303}{50}\\log\\frac{100}{60} = \\frac{2.303\\times0.2218}{50} = $ <b>1.022 × 10⁻² min⁻¹</b>.<br>For 80% completion, a − x = 20: $t = \\frac{2.303}{k}\\log\\frac{100}{20} = \\frac{2.303\\times0.6990}{1.022\\times10^{-2}} = $ <b>157.5 min</b>.'],
          ['A first order reaction takes 8 hours for 90% completion. How long will it take for 80% completion?', '$k = \\frac{2.303}{8}\\log\\frac{100}{10} = \\frac{2.303}{8} = 0.2879$ h⁻¹.<br>$t_{80} = \\frac{2.303}{0.2879}\\log\\frac{100}{20} = 8\\times0.6990 = $ <b>5.59 h</b>.'],
          ['The first order rate constant of a reaction is 2.3 × 10⁻⁴ s⁻¹ and the initial concentration is 0.01 M. What concentration remains after 1 hour?', 't = 3600 s, so kt = 2.3 × 10⁻⁴ × 3600 = 0.828.<br>$\\log\\frac{[A]_0}{[A]} = \\frac{kt}{2.303} = \\frac{0.828}{2.303} = 0.3595$, so $\\frac{[A]_0}{[A]} = 2.288$.<br>[A] = 0.01/2.288 = <b>4.37 × 10⁻³ M</b>.'],
          ['For the hydrolysis of an ester, the ester concentration was 0.85, 0.80, 0.754 and 0.71 mol L⁻¹ at 0, 30, 60 and 90 min. Show that the reaction is first order.', '$k = \\frac{2.303}{t}\\log\\frac{0.85}{[A]}$:<br>t = 30: $\\frac{2.303}{30}\\log\\frac{0.85}{0.80} = 2.02\\times10^{-3}$ min⁻¹<br>t = 60: $\\frac{2.303}{60}\\log\\frac{0.85}{0.754} = 2.00\\times10^{-3}$ min⁻¹<br>t = 90: $\\frac{2.303}{90}\\log\\frac{0.85}{0.71} = 2.00\\times10^{-3}$ min⁻¹<br>The first order formula gives a <b>constant k (about 2.0 × 10⁻³ min⁻¹)</b>, so the reaction follows first order kinetics.']
        ],
        rules: [['First order: only the ratio [A]₀/[A] matters.', 'So the units of concentration cancel, and k has units of time⁻¹ only. Percentages, moles, pressures or titre values can all be used in place of concentrations.'], ['To test for first order, calculate k from each pair of readings.', 'If the first order formula gives the same k every time (or ln[A] against t is a straight line), the reaction is first order.']],
        hooks: [['2.303 converts ln to log', 'ln x = 2.303 log x; every first order formula in the book is written with 2.303 and log.'], ['First order: log of a ratio', 'k = (2.303/t) log (what you started with / what is left).']],
        mist: ['Using (a − x) for the amount reacted instead of the amount left: if 40% is complete, a − x = 60, not 40.', 'Writing log([A]/[A]₀), which gives a negative k.', 'Forgetting to convert hours to minutes or seconds when the answer asks for k in s⁻¹.', 'Using ln with 2.303 together (2.303 ln), which double counts the conversion.'],
        board: 'Almost certain to appear. The derivation of the integrated first order equation is a 3-mark or part of a 5-mark question; “describe the graphical representation of a first order reaction” is a book-back 2 or 3 marker. Numericals: k from % completion, time for a given % completion, concentration left after a time, and showing that data fit first order.',
        ask: ['2 marks: graphical representation of a first order reaction', '3 marks: derive the integrated rate equation for a first order reaction', '3 marks: a first order reaction is 40% complete in 50 min; find k and t for 80%', '5 marks: derivation with graph plus a numerical'],
        lab: 'derorder'
      },
      {
        id: 'pseudo', icon: '💧', name: 'Pseudo first order reactions', sec: 'within 7.5.1 (after the first order rate law)',
        idea: '<p>A reaction that is really second order (or higher) can be made to <b>behave like a first order reaction</b> by taking one reactant in a very large excess. Its concentration then hardly changes during the reaction and can be merged into the rate constant. Such reactions are called <b>pseudo first order reactions</b>. This trick makes the kinetics much easier to study.</p><p><b>Acid hydrolysis of an ester</b> (the book’s example): CH₃COOCH₃(aq) + H₂O(l) → CH₃COOH(aq) + CH₃OH(aq), catalysed by H⁺.</p><p>The true rate law is Rate = k[CH₃COOCH₃][H₂O], second order overall. But the reaction is done in dilute aqueous solution, where water is the solvent and present in huge excess (about 55.5 mol L⁻¹ in pure water). Even when all the ester has reacted, the water concentration has barely changed. So [H₂O] is effectively constant, and</p><p>Rate = k′[CH₃COOCH₃], where k′ = k[H₂O]</p><p>The reaction now follows the first order integrated equation, with k′ as the (pseudo) first order rate constant. The <b>molecularity is still two</b>: water does take part in the slow step; only the observed order changes.</p><p><b>Inversion of cane sugar</b> is a second example: C₁₂H₂₂O₁₁ + H₂O → C₆H₁₂O₆ (glucose) + C₆H₁₂O₆ (fructose) in acid. Water is in excess, so Rate = k′[C₁₂H₂₂O₁₁]. The progress is followed with a polarimeter: the optical rotation changes from positive (dextrorotatory sucrose) to negative, because the mixture of glucose and fructose formed is laevorotatory overall; hence “inversion”.</p>',
        f: [
          ['Pseudo first order reaction', 'a second (or higher) order reaction that behaves as first order because one reactant is in large excess'],
          ['Ester hydrolysis (acid)', 'Rate = k[ester][H₂O] = k′[ester], with k′ = k[H₂O]'],
          ['Pseudo first order constant', 'k′ = k[H₂O]; unit time⁻¹, like any first order constant'],
          ['Concentration of pure water', '1000/18 = 55.5 mol L⁻¹, so it is in great excess over a dilute solute'],
          ['Molecularity versus order', 'molecularity 2, observed order 1']
        ],
        rx: [
          ['CH₃COOCH₃ + H₂O → CH₃COOH + CH₃OH', 'acid hydrolysis of methyl acetate (H⁺ catalyst, water in excess): pseudo first order'],
          ['C₁₂H₂₂O₁₁ + H₂O → C₆H₁₂O₆ (glucose) + C₆H₁₂O₆ (fructose)', 'inversion of cane sugar (H⁺): pseudo first order, followed by optical rotation'],
          ['CH₃COOC₂H₅ + H₂O → CH₃COOH + C₂H₅OH', 'acid hydrolysis of ethyl acetate (H⁺): pseudo first order in ester']
        ],
        ex: [
          ['The acid hydrolysis of methyl acetate in dilute aqueous solution has a pseudo first order rate constant of 2.0 × 10⁻³ min⁻¹. Taking [H₂O] = 55.5 mol L⁻¹, find the true second order rate constant and the half-life of the ester.', 'k′ = k[H₂O], so k = k′/[H₂O] = 2.0 × 10⁻³ / 55.5 = <b>3.6 × 10⁻⁵ L mol⁻¹ min⁻¹</b>.<br>Half-life (first order in ester): $t_{1/2} = \\frac{0.693}{k^{\\prime}} = \\frac{0.693}{2.0\\times10^{-3}} = $ <b>346.5 min</b>.'],
          ['Why is the alkaline hydrolysis of ethyl acetate with an equal concentration of NaOH not pseudo first order, while the acid hydrolysis is?', 'In the alkaline hydrolysis, CH₃COOC₂H₅ + OH⁻ → CH₃COO⁻ + C₂H₅OH, the two reactants used up are the ester and OH⁻, taken in comparable amounts; both concentrations fall, so the reaction shows its true <b>second order</b> kinetics.<br>In acid hydrolysis the second reactant is water (huge excess) and H⁺ is only a catalyst (not consumed), so the rate depends only on [ester]: <b>pseudo first order</b>.']
        ],
        rules: [['Excess reagent goes into k.', 'Whenever one reactant is about 10 times or more in excess, its concentration is nearly constant and it disappears from the observed rate law.'], ['Pseudo first order changes the order, not the molecularity.', 'Water still collides with the ester in the rate-determining step.']],
        hooks: [['Ocean of water', 'A spoonful of ester in an ocean of water: the ocean level does not change, so only the ester counts.']],
        mist: ['Calling the acid hydrolysis of an ester a true first order reaction with molecularity one.', 'Writing k′ = k/[H₂O] instead of k′ = k[H₂O].', 'Giving the pseudo first order constant the unit L mol⁻¹ s⁻¹; it is s⁻¹ (or min⁻¹).'],
        board: '“Explain pseudo first order reaction with an example” is a direct book-back 2 or 3 mark question. Write the ester equation, the true rate law, why [H₂O] is constant, and the result Rate = k′[ester].',
        ask: ['1 mark: the acid hydrolysis of an ester is an example of ...', '2 marks: what is a pseudo first order reaction? Give an example', '3 marks: explain pseudo first order reaction with the ester example'],
        lab: 'ordersort'
      },
      {
        id: 'zero', icon: '➖', name: 'Integrated rate law for a zero order reaction', sec: '7.5.2',
        idea: '<p>In a <b>zero order reaction</b> the rate does not depend on the concentration of the reactant over a wide range: Rate = k[A]⁰ = k. The reactant is used up at a <b>constant rate</b> until it runs out. Such reactions are rare and usually happen when the true rate is limited by something other than concentration:</p><ul><li><b>Photochemical reaction</b> of hydrogen and chlorine, H₂ + Cl₂ → 2HCl in light: the rate is set by the intensity of light absorbed, not by the gas concentrations.</li><li><b>Decomposition of N₂O on a hot platinum surface</b>, 2N₂O → 2N₂ + O₂: at fairly high pressure the metal surface is fully covered by gas molecules, so adding more gas does not speed it up. The decomposition of NH₃ on hot platinum behaves the same way.</li><li><b>Iodination of acetone</b> in acid, CH₃COCH₃ + I₂ → CH₃COCH₂I + HI: Rate = k[CH₃COCH₃][H⁺], so it is <b>zero order with respect to iodine</b>. Iodine reacts only in a fast step after the slow step.</li></ul><p><b>Integrated law.</b> From $-\\frac{d[A]}{dt} = k$ we get $[A]_0 - [A] = kt$, or $k = \\frac{[A]_0 - [A]}{t}$. Rearranged, [A] = [A]₀ − kt, so a plot of <b>[A] against t is a straight line</b> with slope −k and intercept [A]₀. The reaction is complete (all A used) at t = [A]₀/k.</p><p>The unit of k for a zero order reaction is the same as the unit of rate, mol L⁻¹ s⁻¹.</p>',
        fig: FIG_ZERO, cap: 'Zero order: [A] falls in a straight line of slope −k (left) and the rate stays the same at every instant until the reactant is used up (right).',
        f: [
          ['Rate law', 'Rate = k[A]⁰ = k'],
          ['Integrated form', '$k = \\frac{[A]_0 - [A]}{t}$, or [A] = [A]₀ − kt'],
          ['Straight-line plot', '[A] against t: slope −k, intercept [A]₀'],
          ['Unit of k', 'mol L⁻¹ s⁻¹ (same as the unit of rate)'],
          ['Time for completion', '$t = \\frac{[A]_0}{k}$'],
          ['Half-life', '$t_{1/2} = \\frac{[A]_0}{2k}$: proportional to [A]₀']
        ],
        rx: [
          ['H₂(g) + Cl₂(g) → 2HCl(g)', 'photochemical (in light, hν): zero order'],
          ['2N₂O(g) → 2N₂(g) + O₂(g)', 'on a hot platinum surface: zero order'],
          ['2NH₃(g) → N₂(g) + 3H₂(g)', 'on a hot platinum surface at high pressure: zero order'],
          ['CH₃COCH₃ + I₂ → CH₃COCH₂I + HI', 'iodination of acetone in acid medium (H⁺): zero order with respect to I₂; Rate = k[CH₃COCH₃][H⁺]']
        ],
        der: [
          {
            kind: 'Derivation', h: 'Derive the integrated rate law for a zero order reaction A → products',
            steps: [
              'For a zero order reaction the rate is independent of [A]: $-\\frac{d[A]}{dt} = k[A]^0 = k$.',
              'Rearrange: $-d[A] = k\\,dt$.',
              'Integrate between [A] = [A]₀ at t = 0 and [A] = [A] at time t: $-\\int_{[A]_0}^{[A]}d[A] = k\\int_{0}^{t}dt$.',
              'This gives $-([A] - [A]_0) = kt$, that is $[A]_0 - [A] = kt$.',
              'Hence $k = \\frac{[A]_0 - [A]}{t}$.',
              'Writing it as [A] = −kt + [A]₀ (y = mx + c): a plot of [A] against t is a straight line with slope −k and y-intercept [A]₀.'
            ],
            res: '$k = \\frac{[A]_0 - [A]}{t}$; [A] against t is linear with slope −k.'
          }
        ],
        ex: [
          ['A zero order reaction is 20% complete in 20 minutes. Calculate the rate constant (in terms of [A]₀) and the time taken for 80% completion.', '$k = \\frac{[A]_0 - [A]}{t} = \\frac{0.20[A]_0}{20} = $ <b>0.01[A]₀ mol L⁻¹ min⁻¹</b> (for [A]₀ = 1 M, k = 0.01 mol L⁻¹ min⁻¹).<br>For 80%: $t = \\frac{0.80[A]_0}{0.01[A]_0} = $ <b>80 min</b>.<br>(Note: four times the conversion takes exactly four times as long, unlike a first order reaction.)'],
          ['The decomposition of NH₃ on hot platinum is zero order with k = 2.5 × 10⁻⁴ mol L⁻¹ s⁻¹. How long does it take for [NH₃] to fall from 0.10 M to 0.04 M?', '$t = \\frac{[A]_0 - [A]}{k} = \\frac{0.10 - 0.04}{2.5\\times10^{-4}} = \\frac{0.06}{2.5\\times10^{-4}} = $ <b>240 s</b>.<br>Rates: −d[NH₃]/dt = 2.5 × 10⁻⁴ M s⁻¹ throughout; N₂ forms at half and H₂ at 3/2 of this rate.']
        ],
        rules: [['Zero order: equal amounts react in equal times.', 'A first order reaction removes equal fractions in equal times; a zero order reaction removes equal amounts.'], ['Zero order is an observed order, not a molecularity.', 'It arises when a surface, light or a slow step that excludes the reactant controls the rate.']],
        hooks: [['Zero order is a conveyor belt', 'It carries the same amount every minute, however big the pile waiting.']],
        mist: ['Giving the unit of a zero order k as s⁻¹.', 'Saying the N₂O decomposition is zero order under all conditions: it is zero order on a hot Pt surface when the surface is saturated.', 'Writing the iodination of acetone as zero order overall; it is zero order only in iodine.'],
        board: '“Derive the integrated rate law for a zero order reaction A → product” is a direct book-back question (3 marks). One-marks: examples of zero order reactions; unit of k; the graph of [A] against t.',
        ask: ['1 mark: which of these is a zero order reaction?', '2 marks: give two examples of zero order reactions', '3 marks: derive the integrated rate equation for a zero order reaction', '3 marks: zero order numerical (20% in 20 min)'],
        lab: 'decayplot'
      },
      {
        id: 'half', icon: '⌛', name: 'Half-life period of a reaction', sec: '7.6',
        idea: '<p>The <b>half-life period (t½)</b> of a reaction is the time needed for the reactant concentration to fall to <b>one half of its initial value</b>.</p><p><b>First order.</b> Put [A] = [A]₀/2 at t = t½ into the first order equation: $k = \\frac{2.303}{t_{1/2}}\\log 2 = \\frac{2.303\\times0.3010}{t_{1/2}} = \\frac{0.693}{t_{1/2}}$, so $t_{1/2} = \\frac{0.693}{k}$. (The book writes 0.6932.) The half-life of a first order reaction is a constant: it <b>does not depend on the initial concentration</b>. Whether you start with 1 M or 0.01 M, half of it goes in the same time; then half of what is left goes in the next t½, and so on. After n half-lives the fraction left is (½)ⁿ.</p><p><b>Zero order.</b> Put [A] = [A]₀/2 into $k = \\frac{[A]_0 - [A]}{t}$: $k = \\frac{[A]_0}{2t_{1/2}}$, so $t_{1/2} = \\frac{[A]_0}{2k}$. The half-life is <b>directly proportional to the initial concentration</b>: doubling [A]₀ doubles t½.</p><p><b>General order n (n ≠ 1).</b> $t_{1/2} = \\frac{2^{n-1} - 1}{(n-1)k[A]_0^{n-1}}$, so t½ ∝ 1/[A]₀ⁿ⁻¹. For a second order reaction, t½ = 1/(k[A]₀): it doubles when [A]₀ is halved. Measuring t½ at two initial concentrations therefore tells you the order.</p><p><b>Do you know?</b> Medicines are removed from the body roughly by first order kinetics. Paracetamol has a half-life of about 2.5 h: after 10 h (four half-lives) only (½)⁴ = 6.25% of a dose is left, which is why it is taken every few hours (usually once in 6 hours).</p>',
        fig: FIG_HALF, cap: 'For a first order reaction, the concentration halves in each equal interval t½: 1 → ½ → ¼ → ⅛. The half-life does not depend on where you start.',
        f: [
          ['Half-life period', 'the time taken for the concentration of a reactant to fall to half of its initial value'],
          ['First order', '$t_{1/2} = \\frac{0.693}{k}$, independent of [A]₀'],
          ['Zero order', '$t_{1/2} = \\frac{[A]_0}{2k}$, directly proportional to [A]₀'],
          ['Second order', '$t_{1/2} = \\frac{1}{k[A]_0}$'],
          ['n-th order', '$t_{1/2} = \\frac{2^{n-1} - 1}{(n-1)k[A]_0^{n-1}}$, so $t_{1/2} \\propto \\frac{1}{[A]_0^{n-1}}$'],
          ['Fraction left after n half-lives (first order)', '$\\frac{[A]}{[A]_0} = \\left(\\frac{1}{2}\\right)^n$'],
          ['99.9% completion (first order)', '$t = \\frac{2.303}{k}\\log1000 = \\frac{6.909}{k} \\approx 10\\,t_{1/2}$']
        ],
        der: [
          {
            kind: 'Derivation', h: 'Show that the half-life of a first order reaction is independent of the initial concentration, and derive t½ for a zero order reaction',
            steps: [
              'First order: $k = \\frac{2.303}{t}\\log\\frac{[A]_0}{[A]}$. At t = t½, [A] = $\\frac{[A]_0}{2}$.',
              'So $k = \\frac{2.303}{t_{1/2}}\\log\\frac{[A]_0}{[A]_0/2} = \\frac{2.303}{t_{1/2}}\\log 2 = \\frac{2.303\\times0.3010}{t_{1/2}} = \\frac{0.693}{t_{1/2}}$.',
              'Hence $t_{1/2} = \\frac{0.693}{k}$. The right-hand side contains only k, a constant at a given temperature, and no concentration term: t½ is independent of [A]₀.',
              'Zero order: $k = \\frac{[A]_0 - [A]}{t}$. At t = t½, [A] = $\\frac{[A]_0}{2}$, so $k = \\frac{[A]_0 - [A]_0/2}{t_{1/2}} = \\frac{[A]_0}{2t_{1/2}}$.',
              'Hence $t_{1/2} = \\frac{[A]_0}{2k}$: the half-life of a zero order reaction is directly proportional to the initial concentration.'
            ],
            res: 'First order: $t_{1/2} = \\frac{0.693}{k}$ (no [A]₀). Zero order: $t_{1/2} = \\frac{[A]_0}{2k}$ (∝ [A]₀).'
          }
        ],
        ex: [
          ['The rate constant of a first order reaction is 1.54 × 10⁻³ s⁻¹. Calculate its half-life.', '$t_{1/2} = \\frac{0.693}{k} = \\frac{0.693}{1.54\\times10^{-3}} = $ <b>450 s</b> (7.5 min).'],
          ['The half-life of the first order decomposition SO₂Cl₂ → SO₂ + Cl₂ is 8.0 minutes. How long will it take for the concentration of SO₂Cl₂ to fall to 1% of its initial value?', '$k = \\frac{0.693}{8.0} = 0.0866$ min⁻¹.<br>$t = \\frac{2.303}{k}\\log\\frac{100}{1} = \\frac{2.303\\times2}{0.0866} = $ <b>53.2 min</b>.'],
          ['The half-life of a first order decomposition of A is 60 s. Calculate the rate constant and the fraction of A left after 180 s.', '$k = \\frac{0.693}{60} = $ <b>1.155 × 10⁻² s⁻¹</b>.<br>180 s = 3 half-lives, so the fraction left is $(\\frac{1}{2})^3 = $ <b>1/8 (12.5%)</b>.'],
          ['Show that for a first order reaction the time for 99.9% completion is about ten times the half-life.', '$t_{99.9} = \\frac{2.303}{k}\\log\\frac{100}{0.1} = \\frac{2.303\\times3}{k}$; $t_{1/2} = \\frac{2.303\\times0.3010}{k}$.<br>$\\frac{t_{99.9}}{t_{1/2}} = \\frac{3}{0.3010} = 9.97 \\approx $ <b>10</b>.'],
          ['For a zero order reaction X → product, t½ is 10 min when [X]₀ = 0.02 M. What is t½ when [X]₀ = 0.04 M?', 'For zero order $t_{1/2} = \\frac{[X]_0}{2k}$, proportional to [X]₀. Doubling [X]₀ doubles t½: <b>20 min</b>. (k = 0.02/(2 × 10) = 1 × 10⁻³ mol L⁻¹ min⁻¹.)']
        ],
        rules: [['Constant half-life means first order.', 'If successive half-lives are equal, the reaction is first order; if they get shorter as the reaction proceeds, zero order; if they get longer, second order.'], ['Use the (½)ⁿ shortcut only for whole numbers of half-lives.', 'For any other time use k = (2.303/t) log([A]₀/[A]).']],
        hooks: [['0.693 is ln 2', 'Half-life is always ln 2 over k for first order: t½ = 0.693/k.'], ['Ten half-lives to finish', 'A first order reaction is 99.9% complete in about 10 half-lives.']],
        mist: ['Saying the half-life of every reaction is independent of initial concentration; that is true only for first order.', 'Halving the time instead of the concentration: after 2t½ the amount left is ¼, not 0.', 'Using t½ = 0.693/k for a zero order reaction.'],
        board: 'Book-back: “define half-life; show that for a first order reaction t½ is independent of initial concentration” (3 marks). One-marks test the zero order relation (doubling [A]₀ doubles t½) and radioactive decay fractions (starting from 1 g with t½ = 140 days, the amount left after 560 days is 1/16 g).',
        ask: ['1 mark: if doubling [A]₀ doubles t½, the order is ...', '2 marks: calculate t½ from k', '3 marks: show that t½ of a first order reaction is independent of [A]₀', '3 marks: SO₂Cl₂ to 1% numerical'],
        lab: 'firstcalc'
      },
      {
        id: 'collision', icon: '💥', name: 'Collision theory', sec: '7.7',
        idea: '<p><b>Collision theory</b> was proposed independently by Max Trautz (1916) and William Lewis (1918), using the kinetic theory of gases. Its central idea: <b>molecules must collide to react</b>, but only some collisions lead to products.</p><p><b>1. Collision rate.</b> For A₂(g) + B₂(g) → 2AB(g), the number of collisions per second per unit volume is proportional to the concentrations of both reactants: collision rate = Z[A₂][B₂], where Z is a constant related to the collision frequency.</p><p><b>2. Energy factor.</b> At 298 K and 1 atm, a gas molecule undergoes about 10⁹ collisions every second. If every collision were successful, every gaseous reaction would be over in about 10⁻⁹ s; most are far slower. So only a small fraction of collisions are <b>effective</b>: those in which the colliding molecules have at least a minimum energy, the <b>activation energy (Ea)</b>, needed to break the old bonds. The fraction of collisions with energy ≥ Ea is $f = e^{-E_a/RT}$. For Ea = 100 kJ mol⁻¹ at 300 K, Ea/RT = 40.09 and f = e^(−40.09) ≈ 3.9 × 10⁻¹⁸: only about 4 collisions in 10¹⁸ have enough energy.</p><p><b>3. Orientation (steric) factor.</b> Even a collision with enough energy fails if the molecules meet the wrong way round. The fraction of collisions with a proper orientation is the <b>steric factor p</b> (between 0 and 1).</p><p>Putting the three together: Rate = p × f × collision rate = $p\\,e^{-E_a/RT}Z[A_2][B_2]$. Comparing with the rate law Rate = k[A₂][B₂] gives</p><p>$k = pZe^{-E_a/RT}$</p><p>This explains the main factors: a higher <b>concentration</b> means more collisions; a higher <b>temperature</b> sharply increases the fraction with energy ≥ Ea; a <b>catalyst</b> lowers Ea, so f rises.</p>',
        fig: FIG_ORIENT, cap: 'Collisions between A₂ and B₂. Side-on approach can lead to the activated complex and two AB molecules; an end-on approach with the same energy gives no reaction.',
        f: [
          ['Collision rate', 'collision rate = Z[A₂][B₂] for A₂ + B₂ → 2AB; Z is related to the collision frequency'],
          ['Activation energy Ea', 'the minimum energy that colliding molecules must have for the collision to lead to reaction'],
          ['Effective collision', 'a collision with energy ≥ Ea and a proper orientation; only these give products'],
          ['Fraction with enough energy', '$f = e^{-E_a/RT}$'],
          ['Steric (orientation) factor p', 'fraction of collisions with the proper orientation (0 to 1)'],
          ['Rate from collision theory', '$\\text{Rate} = pZe^{-E_a/RT}[A_2][B_2]$, so $k = pZe^{-E_a/RT}$'],
          ['Collisions per molecule', 'about 10⁹ per second at 298 K and 1 atm']
        ],
        ex: [
          ['Calculate the fraction of molecules that have energy equal to or greater than the activation energy of 100 kJ mol⁻¹ at 300 K. (R = 8.314 J K⁻¹ mol⁻¹)', '$\\frac{E_a}{RT} = \\frac{100000}{8.314\\times300} = 40.09$<br>$f = e^{-40.09} = $ <b>3.9 × 10⁻¹⁸</b>.<br>Only about 4 in every 10¹⁸ collisions are energetic enough, which is why reactions are not over in 10⁻⁹ s.'],
          ['For the same reaction (Ea = 100 kJ mol⁻¹), by what factor does the fraction of energetic collisions increase when the temperature rises from 300 K to 310 K?', '$\\frac{f_{310}}{f_{300}} = e^{\\frac{E_a}{R}\\left(\\frac{1}{300} - \\frac{1}{310}\\right)} = e^{\\frac{100000}{8.314}\\times1.075\\times10^{-4}} = e^{1.293} = $ <b>3.6</b>.<br>A 10 K rise (about 3%) increases the number of effective collisions more than three times, while the total number of collisions rises by only about 2%.']
        ],
        rules: [['More collisions is not the main reason heat speeds up a reaction.', 'The collision rate rises only slightly with temperature; the large effect comes from the e^(−Ea/RT) term, the fraction of molecules with energy ≥ Ea.'], ['Two conditions, both needed.', 'Enough energy (≥ Ea) and the right orientation (factor p). Fail either, no reaction.']],
        hooks: [['Collision theory: Z, f, p', 'How often they meet (Z), with how much energy (f = e^(−Ea/RT)), and facing the right way (p).']],
        mist: ['Saying every collision leads to reaction.', 'Saying a temperature rise works mainly by increasing the number of collisions.', 'Writing f = e^(+Ea/RT), which would make f larger than 1.'],
        board: 'Book-back: “explain briefly the collision theory of bimolecular reactions” (3 or 5 marks). Write the collision rate, the energy factor with its formula, the orientation factor with a diagram, and the final k = pZe^(−Ea/RT).',
        ask: ['1 mark: the steric factor p accounts for ...', '2 marks: what is an effective collision?', '3 marks: explain collision theory', '5 marks: collision theory with orientation diagram and derivation of k = pZe^(−Ea/RT)'],
        lab: 'arrplot'
      },
      {
        id: 'arrhenius', icon: '🌡️', name: 'Arrhenius equation and activation energy', sec: '7.8',
        idea: '<p>Almost all reactions go faster when heated. As a rough rule, near room temperature the rate of many reactions <b>roughly doubles for every 10 °C rise</b>. Svante Arrhenius gave the quantitative relation between the rate constant and temperature:</p><p>$k = Ae^{-E_a/RT}$</p><p>where <b>A</b> is the <b>frequency factor</b> (pre-exponential factor), related to the collision frequency and taken as roughly constant over a moderate temperature range; <b>Ea</b> is the activation energy in J mol⁻¹; <b>R</b> = 8.314 J K⁻¹ mol⁻¹; and <b>T</b> is the absolute temperature in kelvin. A has the same unit as k.</p><p><b>Energy profile.</b> For reactants to become products, they must pass through a high-energy arrangement at the top of the barrier, the <b>activated complex</b> (transition state). The height of the barrier above the reactants is the activation energy. The energy difference between products and reactants is ΔH, which the barrier does not affect. For the reverse reaction, Ea(backward) = Ea(forward) − ΔH: for an exothermic reaction (ΔH = −x) with Ea(forward) = y, Ea(backward) = x + y.</p><p><b>Logarithmic form and the Arrhenius plot.</b> Taking ln: $\\ln k = \\ln A - \\frac{E_a}{R}\\cdot\\frac{1}{T}$. This is y = c + mx, so a plot of <b>ln k against 1/T is a straight line</b> with slope −Ea/R and intercept ln A. With common logs, $\\log k = \\log A - \\frac{E_a}{2.303RT}$: slope −Ea/(2.303R). The steeper the line, the larger Ea, and the more sensitive the rate is to temperature.</p><p><b>Two temperatures.</b> Writing ln k for T₁ and T₂ and subtracting removes A:</p><p>$\\log\\frac{k_2}{k_1} = \\frac{E_a}{2.303R}\\left(\\frac{T_2 - T_1}{T_1T_2}\\right)$</p><p><b>Why heat helps so much.</b> Raising T barely changes the number of collisions, but it shifts the distribution of molecular energies so that the fraction with E ≥ Ea increases a great deal (the shaded tail in the figure).</p>',
        fig: FIG_PROFILE, cap: 'Energy profile of an exothermic reaction. The activation energy is the height of the barrier above the reactants; ΔH is the difference between products and reactants. The backward barrier is Ea(forward) − ΔH.',
        figs: [
          { svg: FIG_ARR, cap: 'Arrhenius plot: ln k against 1/T is a straight line with slope −Ea/R and intercept ln A. Points at the left are high temperatures.' },
          { svg: FIG_MB, cap: 'Distribution of molecular kinetic energies at two temperatures. At the higher temperature T₂ the shaded fraction of molecules with energy at least Ea is much larger, so the rate rises steeply.' }
        ],
        f: [
          ['Arrhenius equation', '$k = Ae^{-E_a/RT}$'],
          ['Frequency factor A', 'pre-exponential factor, related to collision frequency; same unit as k'],
          ['Logarithmic form', '$\\ln k = \\ln A - \\frac{E_a}{RT}$; $\\log k = \\log A - \\frac{E_a}{2.303RT}$'],
          ['Arrhenius plot', 'ln k against 1/T: slope −Ea/R, intercept ln A; log k against 1/T: slope −Ea/(2.303R)'],
          ['Two-temperature form', '$\\log\\frac{k_2}{k_1} = \\frac{E_a}{2.303R}\\left(\\frac{T_2 - T_1}{T_1T_2}\\right)$'],
          ['Ea from a slope', 'Ea = −2.303 R × (slope of log k against 1/T) = −R × (slope of ln k against 1/T)'],
          ['Backward barrier', 'Ea(b) = Ea(f) − ΔH'],
          ['Activated complex', 'the unstable, highest-energy arrangement at the top of the energy barrier (transition state)'],
          ['10 °C rule', 'the rate of many reactions roughly doubles for a 10 °C rise near room temperature']
        ],
        der: [
          {
            kind: 'Derivation', h: 'Obtain the two-temperature form of the Arrhenius equation and the slope of the Arrhenius plot',
            steps: [
              'Arrhenius equation: $k = Ae^{-E_a/RT}$. Take natural logarithms: $\\ln k = \\ln A - \\frac{E_a}{RT}$.',
              'Written as $\\ln k = \\ln A + \\left(-\\frac{E_a}{R}\\right)\\frac{1}{T}$, this is y = c + mx with y = ln k and x = 1/T: a plot of ln k against 1/T is a straight line of slope −Ea/R and intercept ln A.',
              'At temperature T₁: $\\ln k_1 = \\ln A - \\frac{E_a}{RT_1}$. At temperature T₂: $\\ln k_2 = \\ln A - \\frac{E_a}{RT_2}$ (A and Ea assumed constant).',
              'Subtract the first from the second: $\\ln\\frac{k_2}{k_1} = \\frac{E_a}{R}\\left(\\frac{1}{T_1} - \\frac{1}{T_2}\\right) = \\frac{E_a}{R}\\left(\\frac{T_2 - T_1}{T_1T_2}\\right)$.',
              'Convert to common logarithms: $\\log\\frac{k_2}{k_1} = \\frac{E_a}{2.303R}\\left(\\frac{T_2 - T_1}{T_1T_2}\\right)$. Knowing k at two temperatures gives Ea.'
            ],
            res: '$\\log\\frac{k_2}{k_1} = \\frac{E_a}{2.303R}\\left(\\frac{T_2 - T_1}{T_1T_2}\\right)$; slope of ln k against 1/T = −Ea/R.'
          }
        ],
        ex: [
          ['The rate constant of a reaction is 0.04 s⁻¹ at 400 K and 0.02 s⁻¹ at 200 K. Calculate the activation energy.', '$\\log\\frac{k_2}{k_1} = \\frac{E_a}{2.303R}\\left(\\frac{T_2 - T_1}{T_1T_2}\\right)$ with T₁ = 200 K, k₁ = 0.02; T₂ = 400 K, k₂ = 0.04.<br>$\\log 2 = \\frac{E_a}{2.303\\times8.314}\\times\\frac{200}{200\\times400}$<br>$0.3010 = \\frac{E_a}{19.147}\\times2.5\\times10^{-3}$<br>$E_a = \\frac{0.3010\\times19.147}{2.5\\times10^{-3}} = $ <b>2305 J mol⁻¹</b> (2.31 kJ mol⁻¹).'],
          ['A plot of log k against 1/T has a slope of −4000 K. Calculate the activation energy.', 'Slope = $-\\frac{E_a}{2.303R}$<br>$E_a = -2.303\\times8.314\\times(-4000) = 76589$ J mol⁻¹ = <b>76.59 kJ mol⁻¹</b>.'],
          ['A gas-phase reaction has Ea = 200 kJ mol⁻¹ and A = 1.6 × 10¹³ s⁻¹. Calculate the rate constant at 600 K. (e^(−40.09) = 3.88 × 10⁻¹⁸)', '$\\frac{E_a}{RT} = \\frac{200000}{8.314\\times600} = 40.09$<br>$k = Ae^{-E_a/RT} = 1.6\\times10^{13}\\times3.88\\times10^{-18} = $ <b>6.2 × 10⁻⁵ s⁻¹</b>.'],
          ['A first order reaction has k = 8 × 10⁻⁴ s⁻¹ at 500 K and Ea = 190 kJ mol⁻¹. Find the frequency factor.', '$\\frac{E_a}{RT} = \\frac{190000}{8.314\\times500} = 45.71$<br>$A = ke^{E_a/RT} = 8\\times10^{-4}\\times e^{45.71} = 8\\times10^{-4}\\times7.08\\times10^{19} = $ <b>5.7 × 10¹⁶ s⁻¹</b>.'],
          ['What activation energy makes a rate double when the temperature rises from 298 K to 308 K?', '$\\log 2 = \\frac{E_a}{2.303\\times8.314}\\times\\frac{10}{298\\times308}$<br>$E_a = \\frac{0.3010\\times19.147\\times91784}{10} = 52900$ J mol⁻¹ ≈ <b>52.9 kJ mol⁻¹</b>.<br>Reactions with Ea near 50 kJ mol⁻¹ obey the “double for 10 °C” rule.']
        ],
        rules: [['Temperature in kelvin, Ea in joules.', 'With R = 8.314 J K⁻¹ mol⁻¹, Ea comes out in J mol⁻¹; divide by 1000 for kJ mol⁻¹.'], ['Larger Ea, more temperature-sensitive.', 'A steeper Arrhenius line means a bigger Ea; such a reaction speeds up more for the same temperature rise.'], ['ΔH does not set the rate.', 'A very exothermic reaction can still be slow if its Ea is high.']],
        hooks: [['Arrhenius plot: minus Ea over R', 'Slope of ln k against 1/T is −Ea/R; with log k it is −Ea/2.303R.'], ['Barrier up, then down', 'Ea is the climb from reactants to the top; ΔH is where you land compared with where you started.']],
        mist: ['Using °C instead of K in the Arrhenius equation.', 'Dropping the 2.303 when using log in the two-temperature form.', 'Mixing kJ and J: with Ea in kJ, use R = 8.314 × 10⁻³ kJ K⁻¹ mol⁻¹.', 'Writing (T₁ − T₂) in the numerator with k₂/k₁, which gives a negative Ea.'],
        board: 'Very frequent. “Write the Arrhenius equation and explain the terms” (2 marks, book-back). Numericals: Ea from k at two temperatures, Ea from the slope of log k against 1/T, k from A and Ea, and A from k and Ea (3 marks or part of 5 marks). One-marks on the energy profile: Ea(backward) = Ea(forward) − ΔH, and what a catalyst changes.',
        ask: ['1 mark: slope of ln k against 1/T is ...', '2 marks: write the Arrhenius equation and explain the terms', '3 marks: k at two temperatures; find Ea', '5 marks: Arrhenius equation, plot, energy profile and a numerical'],
        lab: 'arrcalc'
      },
      {
        id: 'factors', icon: '⚗️', name: 'Factors affecting the reaction rate', sec: '7.9, 7.9.1, 7.9.2 and 7.9.3',
        idea: '<p>The rate of a reaction depends on <b>the nature and state of the reactants, their concentration, the surface area of a solid reactant, the temperature and the presence of a catalyst</b>. Temperature was treated in 7.8 and the catalyst has its own topic; here are the other three, with the book’s activities.</p><p><b>1. Nature and state of the reactant (7.9.1).</b> A reaction involves breaking and making bonds, and the energy needed differs from one substance to another, so different reactions run at different speeds. Oxidation of oxalate ions by KMnO₄ in acid is slow at room temperature and is done at about 60 °C, while the oxidation of Fe²⁺ ions by KMnO₄ is fast even at room temperature. The physical state matters too: reactions in the <b>gas phase or in solution are faster</b> than those between solids, because the particles move freely and collide often. Sodium reacts faster with iodine vapour than with solid iodine. Aqueous solutions of lead nitrate and potassium iodide give yellow lead iodide instantly, while the two solids ground together turn yellow only slowly.</p><p><b>2. Concentration of the reactants (7.9.2).</b> The rate increases with the concentration of the reactants, because more particles per unit volume collide more often (collision theory). Activity: sodium thiosulphate solutions of three strengths are mixed with 1 M HCl; sulphur forms as a pale yellow precipitate that hides a cross mark drawn under the flask. The time t for the cross to disappear is noted; 1/t is a measure of the rate. A plot of 1/t against concentration rises steadily: the more concentrated the thiosulphate, the faster the reaction.</p><p><b>3. Surface area of the reactant (7.9.3).</b> For a solid, only the particles at the surface can react. Breaking a solid into smaller pieces exposes more surface, so there are more collisions and the rate rises. Powdered calcium carbonate reacts with dilute HCl much faster than the same mass of marble chips. Activity: the flask loses mass as CO₂ escapes; plotting the loss of mass against time shows that the powder reaches the final loss sooner, although both lose the same total mass (same mass of CaCO₃).</p><p><b>Temperature</b> (7.8): raising the temperature increases the fraction of molecules with energy ≥ Ea; roughly, the rate doubles for every 10 °C rise.</p>',
        fig: FIG_FACT, cap: 'Left: CO₂ lost against time for the same mass of powdered and lump calcium carbonate in dilute HCl. Right: 1/t (a measure of the rate) against thiosulphate concentration in the disappearing-cross activity (flasks A, B, C).',
        f: [
          ['Factors affecting rate', 'nature and state of reactants, concentration, surface area, temperature, catalyst'],
          ['Nature of the reactant', 'different bonds need different energies to break, so different reactions have different rates'],
          ['Physical state', 'gas phase and solution reactions are faster than reactions between solids'],
          ['Concentration', 'more particles per unit volume, more collisions per second, higher rate'],
          ['Surface area', 'smaller particles expose more surface, so a powder reacts faster than lumps of the same mass'],
          ['Disappearing-cross activity', '1/t is proportional to the rate; it increases with thiosulphate concentration']
        ],
        rx: [
          ['2MnO₄⁻ + 5C₂O₄²⁻ + 16H⁺ → 2Mn²⁺ + 10CO₂ + 8H₂O', 'oxidation of oxalate by acidified permanganate: slow at room temperature, done at about 60 °C'],
          ['MnO₄⁻ + 5Fe²⁺ + 8H⁺ → Mn²⁺ + 5Fe³⁺ + 4H₂O', 'oxidation of ferrous ions by permanganate: fast at room temperature'],
          ['Pb(NO₃)₂(aq) + 2KI(aq) → PbI₂(s) + 2KNO₃(aq)', 'instant yellow precipitate in solution; slow between the solids'],
          ['Na₂S₂O₃(aq) + 2HCl(aq) → 2NaCl(aq) + SO₂(g) + S(s) + H₂O(l)', 'the disappearing-cross reaction: colloidal sulphur hides the mark'],
          ['CaCO₃(s) + 2HCl(aq) → CaCl₂(aq) + H₂O(l) + CO₂(g)', 'powder faster than marble chips (surface area)'],
          ['2Na(s) + I₂ → 2NaI(s)', 'faster with iodine vapour than with solid iodine (state of reactant)']
        ],
        ex: [
          ['In the thiosulphate-HCl activity the cross disappeared after 120 s, 60 s and 30 s for thiosulphate solutions of relative strength 1, 2 and 4. What do the results show?', '1/t = 0.0083, 0.0167 and 0.0333 s⁻¹. Each doubling of concentration doubles 1/t, so the rate is <b>directly proportional to the thiosulphate concentration</b> (first order in thiosulphate under these conditions), and a graph of 1/t against concentration is a straight line.'],
          ['Explain why 5 g of powdered marble reacts faster with excess dilute HCl than 5 g of marble chips, but both give the same volume of CO₂ in the end.', 'Only the surface particles of the solid meet acid. Powder has a much larger surface area, so many more collisions per second take place and the rate is higher.<br>The total CO₂ depends only on the amount of CaCO₃: 5 g = 0.05 mol (M = 100), which gives 0.05 mol CO₂ in both cases (1.12 L at STP). Surface area changes how fast, not how much.']
        ],
        rules: [['Rate factors change the speed, never the amount of product.', 'The final yield is set by the amount of limiting reactant (and by the equilibrium), not by particle size or concentration of the excess reagent.'], ['Ionic reactions in solution are usually very fast.', 'They involve oppositely charged ions attracting each other with no bonds to break first, e.g. precipitation of PbI₂ or AgCl.']],
        hooks: [['N-C-S-T-C', 'Nature, Concentration, Surface area, Temperature, Catalyst: the five factors.']],
        mist: ['Saying powdered CaCO₃ gives more CO₂ than marble chips.', 'Saying 1/t is the time of the reaction; it is a measure of the rate.', 'Forgetting that the state matters: solid-solid reactions are slowest.'],
        board: 'Book-back: “how do concentrations of the reactant influence the rate?” and “how do nature of the reactant influence rate?” (2 or 3 marks). A 5-mark question may ask for any five factors with an example each.',
        ask: ['1 mark: which form of CaCO₃ reacts fastest with HCl?', '2 marks: how does the nature of the reactant influence the rate?', '3 marks: explain the effect of concentration with the thiosulphate activity', '5 marks: explain the factors affecting the rate of a reaction'],
        lab: 'kbalance'
      },
      {
        id: 'catalyst', icon: '🔥', name: 'Effect of a catalyst', sec: '7.9.4',
        idea: '<p>A <b>catalyst</b> is a substance that <b>increases the rate of a reaction without itself being consumed</b> in the reaction. It is recovered unchanged in mass and chemical composition at the end, although it may change physically.</p><p><b>How it works.</b> A catalyst provides an <b>alternative pathway (mechanism) with a lower activation energy</b>. With a lower barrier Ea′, a much larger fraction of molecules has enough energy to react at the same temperature (f = e^(−Ea′/RT) is larger), so the rate rises. In the H₂O₂ decomposition, I⁻ opens a two-step path through IO⁻ with a much lower barrier than the direct decomposition.</p><p><b>What a catalyst does not change.</b> The energies of the reactants and products are the same on both paths, so <b>ΔH is unchanged</b>; the catalyst lowers the forward and backward barriers by the same amount, so it speeds up the forward and backward reactions equally. It therefore does <b>not change the equilibrium constant or the position of equilibrium</b>; it only helps the system reach equilibrium sooner. It cannot make a non-spontaneous reaction happen.</p><p><b>Book activity.</b> Take oxalic acid solution acidified with dilute H₂SO₄ in two test tubes, A and B. Add a few crystals of MnSO₄ to tube A only, then add a drop or two of dilute KMnO₄ to both. The pink colour of permanganate disappears much faster in tube A: <b>Mn²⁺ catalyses the oxidation of oxalic acid</b>. In tube B the reaction is slow at first and then speeds up, because Mn²⁺ is itself a product: the reaction is catalysed by its own product, which is called <b>autocatalysis</b>.</p><p>The types of catalysis (homogeneous, heterogeneous), promoters and poisons, and the theories of catalysis are studied in Unit 10, Surface Chemistry.</p>',
        fig: FIG_CAT, cap: 'A catalyst provides a new path with a lower activation energy (Ea′, dashed). The reactant and product energies, and so ΔH, are the same on both paths.',
        f: [
          ['Catalyst', 'a substance that increases the rate of a reaction without being consumed in it'],
          ['How a catalyst acts', 'provides an alternative path of lower activation energy'],
          ['Unchanged by a catalyst', 'ΔH, equilibrium constant, position of equilibrium, amount of product'],
          ['Changed by a catalyst', 'activation energy (lowered), rate constant k, time taken to reach equilibrium'],
          ['Effect on reverse reaction', 'forward and backward barriers both drop by the same amount, so both rates rise by the same factor'],
          ['Autocatalysis', 'a product of the reaction acts as a catalyst (Mn²⁺ in the KMnO₄-oxalic acid reaction)']
        ],
        rx: [
          ['2KMnO₄ + 5H₂C₂O₄ + 3H₂SO₄ → K₂SO₄ + 2MnSO₄ + 10CO₂ + 8H₂O', 'oxidation of oxalic acid; catalysed by Mn²⁺ (added MnSO₄, or the Mn²⁺ formed: autocatalysis)'],
          ['2H₂O₂(aq) → 2H₂O(l) + O₂(g)', 'decomposition of hydrogen peroxide, speeded up by I⁻ ions or MnO₂'],
          ['2KClO₃ → 2KCl + 3O₂', 'decomposition of potassium chlorate on heating, catalysed by MnO₂'],
          ['N₂ + 3H₂ ⇌ 2NH₃', 'Haber process: iron catalyst; reaches equilibrium faster without changing the equilibrium yield']
        ],
        ex: [
          ['A catalyst lowers the activation energy of a reaction from 75 kJ mol⁻¹ to 50 kJ mol⁻¹ at 298 K. By what factor does the rate increase? (Assume A is unchanged.)', '$\\frac{k_{cat}}{k} = \\frac{Ae^{-E_a^{\\prime}/RT}}{Ae^{-E_a/RT}} = e^{(E_a - E_a^{\\prime})/RT}$<br>$= e^{25000/(8.314\\times298)} = e^{10.09} = $ <b>2.4 × 10⁴</b>.<br>Lowering Ea by 25 kJ mol⁻¹ makes the reaction about 24 000 times faster at room temperature.'],
          ['For a reaction ΔH = −40 kJ mol⁻¹ and Ea(forward) = 90 kJ mol⁻¹. A catalyst lowers Ea(forward) to 60 kJ mol⁻¹. Find Ea(backward) with and without the catalyst, and ΔH with the catalyst.', 'Ea(b) = Ea(f) − ΔH.<br>Without catalyst: 90 − (−40) = <b>130 kJ mol⁻¹</b>.<br>With catalyst: 60 − (−40) = <b>100 kJ mol⁻¹</b>: both barriers fall by the same 30 kJ mol⁻¹.<br>ΔH is <b>unchanged, −40 kJ mol⁻¹</b>.']
        ],
        rules: [['A catalyst changes the path, not the start and finish.', 'Reactant and product energies are fixed, so ΔH and the equilibrium constant are untouched.'], ['A catalyst is needed only in small amounts.', 'It is regenerated in each cycle, so a little goes a long way; it does not appear in the overall equation.']],
        hooks: [['A catalyst is a tunnel through the hill', 'Same start, same finish, lower climb.']],
        mist: ['Saying a catalyst increases the yield or shifts the equilibrium.', 'Saying a catalyst increases the activation energy, or increases the kinetic energy of molecules.', 'Saying a catalyst speeds up only the forward reaction.', 'Calling Mn²⁺ in tube B an added catalyst: there it is formed in the reaction (autocatalysis).'],
        board: 'Book-back: “explain the effect of catalyst on reaction rate with an example” (2 or 3 marks). One-mark: “a catalyst alters which of the following?” (activation energy). Draw the energy profile with both paths for full marks.',
        ask: ['1 mark: a catalyst alters ... (activation energy)', '2 marks: explain the effect of a catalyst on the rate with an example', '3 marks: energy profile diagram of catalysed and uncatalysed reaction'],
        lab: 'arrcalc'
      }
    ],
    sheet: [
      {
        h: 'Formulas', head: ['Quantity', 'Formula', 'Note'],
        rows: [
          ['Rate of aA + bB → cC + dD', '$-\\frac{1}{a}\\frac{d[A]}{dt} = -\\frac{1}{b}\\frac{d[B]}{dt} = \\frac{1}{c}\\frac{d[C]}{dt} = \\frac{1}{d}\\frac{d[D]}{dt}$', 'mol L⁻¹ s⁻¹'],
          ['Average rate', '$-\\frac{\\Delta[R]}{\\Delta t}$', 'slope of a chord'],
          ['Rate law', 'Rate = k[A]ᵐ[B]ⁿ; order = m + n', 'm, n by experiment'],
          ['Unit of k, order n', '(mol L⁻¹)¹⁻ⁿ s⁻¹', ''],
          ['First order', '$k = \\frac{2.303}{t}\\log\\frac{[A]_0}{[A]}$; $[A] = [A]_0e^{-kt}$', 'ln[A] against t linear, slope −k'],
          ['First order half-life', '$t_{1/2} = \\frac{0.693}{k}$', 'independent of [A]₀'],
          ['Zero order', '$k = \\frac{[A]_0 - [A]}{t}$', '[A] against t linear, slope −k'],
          ['Zero order half-life', '$t_{1/2} = \\frac{[A]_0}{2k}$', 'proportional to [A]₀'],
          ['n-th order half-life', '$t_{1/2} = \\frac{2^{n-1} - 1}{(n-1)k[A]_0^{n-1}}$', 'n ≠ 1'],
          ['Gas phase A → B + C', '$k = \\frac{2.303}{t}\\log\\frac{P_0}{2P_0 - P_t}$', 'first order, constant volume'],
          ['Collision theory', '$k = pZe^{-E_a/RT}$', 'p steric factor, Z collision frequency'],
          ['Arrhenius equation', '$k = Ae^{-E_a/RT}$; $\\ln k = \\ln A - \\frac{E_a}{RT}$', 'slope of ln k against 1/T = −Ea/R'],
          ['Two temperatures', '$\\log\\frac{k_2}{k_1} = \\frac{E_a}{2.303R}\\left(\\frac{T_2 - T_1}{T_1T_2}\\right)$', 'R = 8.314 J K⁻¹ mol⁻¹'],
          ['Backward activation energy', 'Ea(b) = Ea(f) − ΔH', '']
        ]
      },
      {
        h: 'Units of the rate constant', head: ['Overall order', 'Rate law', 'Unit of k', 'Half-life'],
        rows: [
          ['0', 'Rate = k', 'mol L⁻¹ s⁻¹', '[A]₀/2k'],
          ['1', 'Rate = k[A]', 's⁻¹', '0.693/k'],
          ['3/2', 'Rate = k[A]^(3/2)', 'mol^(−1/2) L^(1/2) s⁻¹', 'depends on [A]₀'],
          ['2', 'Rate = k[A]² or k[A][B]', 'L mol⁻¹ s⁻¹', '1/(k[A]₀)'],
          ['3', 'Rate = k[A]²[B]', 'L² mol⁻² s⁻¹', 'depends on [A]₀']
        ],
        note: 'For gas-phase reactions with pressure in atm, replace mol L⁻¹ by atm: a zero order k is then in atm s⁻¹ and a second order k in atm⁻¹ s⁻¹.'
      },
      {
        h: 'Examples by order', head: ['Order', 'Reactions from the book'],
        rows: [
          ['Zero', 'H₂ + Cl₂ → 2HCl (light); 2N₂O → 2N₂ + O₂ on hot Pt; iodination of acetone (zero order in I₂)'],
          ['First', '2N₂O₅ → 4NO₂ + O₂; SO₂Cl₂ → SO₂ + Cl₂; 2H₂O₂ → 2H₂O + O₂ (aq); cyclopropane → propene; radioactive decay'],
          ['Pseudo first', 'acid hydrolysis of methyl acetate; inversion of cane sugar (water in excess)'],
          ['Second', '2HI → H₂ + I₂ (elementary); alkaline hydrolysis of ethyl acetate'],
          ['Third', '2NO + O₂ → 2NO₂ (Rate = k[NO]²[O₂])'],
          ['Fractional', 'CH₃CHO → CH₄ + CO (3/2); H₂ + Br₂ → 2HBr (3/2)']
        ]
      },
      {
        h: 'Order and molecularity', head: ['Order', 'Molecularity'],
        rows: [
          ['Sum of the powers of the concentration terms in the experimental rate law', 'Total number of reactant species in an elementary step'],
          ['Found by experiment', 'A theoretical count from the mechanism'],
          ['Can be zero, a whole number or a fraction', 'Always a whole number: 1, 2 or 3; never zero or a fraction'],
          ['Applies to the overall reaction', 'Applies to each elementary step'],
          ['Can change with conditions (e.g. pseudo first order)', 'Fixed for a given step']
        ]
      },
      {
        h: 'Rate and rate constant', head: ['Rate', 'Rate constant'],
        rows: [
          ['Change in concentration per unit time', 'Proportionality constant in the rate law; rate at unit concentrations'],
          ['Depends on the concentrations at that instant', 'Independent of concentration'],
          ['Decreases as the reaction proceeds', 'Constant throughout at a given temperature'],
          ['Unit always mol L⁻¹ s⁻¹', 'Unit depends on the order'],
          ['Changes with temperature and catalyst', 'Changes with temperature and catalyst']
        ]
      },
      {
        h: 'Definitions', head: ['Term', 'Meaning'],
        rows: [
          ['Chemical kinetics', 'study of the rate and mechanism of chemical reactions under given conditions'],
          ['Instantaneous rate', 'rate at a particular instant: minus the slope of the tangent to the [R]-t curve'],
          ['Elementary reaction', 'each single step in a reaction mechanism'],
          ['Rate-determining step', 'the slowest step of a mechanism, which sets the overall rate'],
          ['Half-life', 'time for the reactant concentration to fall to half its initial value'],
          ['Pseudo first order', 'higher order reaction that behaves as first order because one reactant is in large excess'],
          ['Activation energy', 'minimum energy colliding molecules must have for reaction to occur'],
          ['Frequency factor', 'the constant A in k = Ae^(−Ea/RT), related to collision frequency'],
          ['Catalyst', 'substance that increases the rate without being consumed, by providing a path of lower Ea']
        ]
      }
    ],
    labs: [
      {
        id: 'ratelawcalc', icon: '📐', title: 'Rate law calculator', desc: 'Fresh numbers every time: rate of each species, orders and rate constant from initial-rate tables, how the rate changes when concentrations change, and the order from the unit of k.', type: 'calc',
        gens: [
          { name: 'Rate in terms of each species', gen: function (R) {
            var RX = [
              ['2N₂O₅ → 4NO₂ + O₂', [['N₂O₅', 2, -1], ['NO₂', 4, 1], ['O₂', 1, 1]]],
              ['N₂ + 3H₂ → 2NH₃', [['N₂', 1, -1], ['H₂', 3, -1], ['NH₃', 2, 1]]],
              ['4NH₃ + 5O₂ → 4NO + 6H₂O', [['NH₃', 4, -1], ['O₂', 5, -1], ['NO', 4, 1], ['H₂O', 6, 1]]],
              ['2SO₂ + O₂ → 2SO₃', [['SO₂', 2, -1], ['O₂', 1, -1], ['SO₃', 2, 1]]],
              ['2NO + O₂ → 2NO₂', [['NO', 2, -1], ['O₂', 1, -1], ['NO₂', 2, 1]]],
              ['2H₂O₂ → 2H₂O + O₂', [['H₂O₂', 2, -1], ['H₂O', 2, 1], ['O₂', 1, 1]]],
              ['5Br⁻ + BrO₃⁻ + 6H⁺ → 3Br₂ + 3H₂O', [['Br⁻', 5, -1], ['BrO₃⁻', 1, -1], ['H⁺', 6, -1], ['Br₂', 3, 1], ['H₂O', 3, 1]]]
            ];
            var r = R.pick(RX), sp = r[1], i = R.int(0, sp.length - 1), j = R.int(-1, sp.length - 2); if (j >= i) j += 1;
            var v = R.pick([1.2, 1.5, 2.4, 3.0, 3.6, 4.5, 6.0, 7.5]), a = sp[i], rate = v / a[1];
            var verb = function (s) { return s[2] < 0 ? 'disappearance' : 'formation'; };
            var target = j < 0 ? 'the rate of the reaction' : 'the rate of ' + verb(sp[j]) + ' of <b>' + sp[j][0] + '</b>';
            var ans = j < 0 ? rate : rate * sp[j][1];
            return { q: 'For the reaction <b>' + r[0] + '</b>, ' + a[0] + ' is being ' + (a[2] < 0 ? 'used up' : 'formed') + ' at <b>' + fm(v, 2) + ' × 10⁻² mol L⁻¹ s⁻¹</b>. Find ' + target + ', in units of 10⁻² mol L⁻¹ s⁻¹.', ans: ans, unit: '× 10⁻² mol L⁻¹ s⁻¹', dp: 3,
              steps: 'Rate of reaction = (1/coefficient) × (rate of change of any species).<br>From ' + a[0] + ' (coefficient ' + a[1] + '): rate = ' + fm(v, 2) + ' / ' + a[1] + ' = ' + fm(rate, 4) + ' × 10⁻² mol L⁻¹ s⁻¹.' + (j < 0 ? '<br>Rate of the reaction = <b>' + fm(ans, 3) + ' × 10⁻² mol L⁻¹ s⁻¹</b>.' : '<br>Rate of ' + verb(sp[j]) + ' of ' + sp[j][0] + ' = coefficient × rate = ' + sp[j][1] + ' × ' + fm(rate, 4) + ' = <b>' + fm(ans, 3) + ' × 10⁻² mol L⁻¹ s⁻¹</b>.') }; } },
          { name: 'Order from initial rates', gen: function (R) {
            var T = irTable(R), k = R.int(0, 2), what = ['with respect to A', 'with respect to B', 'overall'][k], ans = [T.m, T.n, T.m + T.n][k];
            return { q: 'For A + B → products, initial rates were measured at the same temperature:' + T.html + 'Find the order of the reaction <b>' + what + '</b>.', ans: ans, unit: '', dp: 2, tol: 0.01, steps: T.steps + '<br>Answer: order ' + what + ' = <b>' + fm(ans, 2) + '</b>.' }; } },
          { name: 'Rate constant from initial rates', gen: function (R) {
            var T = irTable(R), o = T.m + T.n, unit = ['mol L⁻¹ s⁻¹', 's⁻¹', 'L mol⁻¹ s⁻¹', 'L² mol⁻² s⁻¹', 'L³ mol⁻³ s⁻¹'][o];
            return { q: 'For A + B → products, initial rates were measured at the same temperature:' + T.html + 'Find the rate constant k (in ' + unit + ').', ans: T.k, unit: unit, dp: 3, show: sci(T.k, 3) + ' ' + unit,
              steps: T.steps + '<br>Rate law: Rate = k[A]' + sup(T.m) + '[B]' + sup(T.n) + ' (overall order ' + o + ').<br>From experiment 1: k = ' + sci(T.r1, 3) + ' / (' + fm(T.a, 3) + sup(T.m) + ' × ' + fm(T.b, 3) + sup(T.n) + ') = <b>' + sci(T.k, 3) + ' ' + unit + '</b>.' }; } },
          { name: 'How the rate changes', gen: function (R) {
            var P = [0, 1, 2, 0.5, 1.5], m = R.pick([1, 2, 0.5, 1.5]), n = R.pick(P), fa = R.pick([2, 3, 4, 0.5]), fb = R.pick([1, 2, 4, 0.5]), f = Math.pow(fa, m) * Math.pow(fb, n);
            var frac = function (x) { return x === 0.5 ? '1/2' : x === 1.5 ? '3/2' : String(x); }, cf = function (x) { return x === 0.5 ? 'halved' : x === 1 ? 'kept the same' : 'made ' + x + ' times'; };
            return { q: 'For a reaction, Rate = k[A]<sup>' + frac(m) + '</sup>[B]<sup>' + frac(n) + '</sup>. [A] is <b>' + cf(fa) + '</b> and [B] is <b>' + cf(fb) + '</b>. By what factor does the rate change?', ans: f, unit: 'times', dp: 3,
              steps: 'New rate / old rate = (' + fa + ')<sup>' + frac(m) + '</sup> × (' + fb + ')<sup>' + frac(n) + '</sup> = ' + fm(Math.pow(fa, m), 4) + ' × ' + fm(Math.pow(fb, n), 4) + ' = <b>' + fm(f, 3) + '</b>.<br>' + (f > 1 ? 'The rate increases ' + fm(f, 3) + ' times.' : f < 1 ? 'The rate falls to ' + fm(f, 3) + ' of its value.' : 'The rate is unchanged.') }; } },
          { name: 'Order from the unit of k', gen: function (R) {
            var U = [['mol L⁻¹ s⁻¹', 0], ['s⁻¹', 1], ['min⁻¹', 1], ['L mol⁻¹ s⁻¹', 2], ['L² mol⁻² s⁻¹', 3], ['mol^(−1/2) L^(1/2) s⁻¹', 1.5], ['atm s⁻¹', 0], ['atm⁻¹ s⁻¹', 2]], u = R.pick(U);
            return { q: 'The rate constant of a reaction is <b>' + fm(R.pick([1.2, 2.5, 3.6, 5.8, 7.4]), 1) + ' ' + u[0] + '</b>. What is the overall order of the reaction?', ans: u[1], unit: '', dp: 1, tol: 0.01,
              steps: 'Unit of k for order n is (concentration)¹⁻ⁿ time⁻¹.<br>' + u[0] + ' corresponds to (concentration)<sup>' + fm(1 - u[1], 1) + '</sup> time⁻¹, so 1 − n = ' + fm(1 - u[1], 1) + ' and n = <b>' + fm(u[1], 1) + '</b>.' }; } }
        ]
      },
      {
        id: 'firstcalc', icon: '📉', title: 'First order and half-life calculator', desc: 'New numbers each time: k from half-life and back, k from percentage completion, time for a given completion, fraction and concentration left, half-life counting, and a zero order problem for contrast.', type: 'calc',
        gens: [
          { name: 'k from half-life', gen: function (R) {
            var t = R.pick([5, 8, 10, 12, 15, 20, 25, 30, 40, 45, 50, 60, 100, 120]), u = R.pick(['min', 's']), k = 0.693 / t;
            return { q: 'The half-life of a first order reaction is <b>' + t + ' ' + u + '</b>. Find the rate constant in ' + u + '⁻¹. (Type it as, for example, 2.5e-2.)', ans: k, unit: u + '⁻¹', show: sci(k, 3) + ' ' + u + '⁻¹',
              steps: '$k = \\frac{0.693}{t_{1/2}}$ = 0.693 / ' + t + ' = <b>' + sci(k, 3) + ' ' + u + '⁻¹</b>.' }; } },
          { name: 'Half-life from k', gen: function (R) {
            var m = R.pick([1.2, 1.54, 2.31, 3.465, 4.62, 6.93, 8.0]), e = R.pick([-2, -3, -4]), k = m * Math.pow(10, e), t = 0.693 / k;
            return { q: 'A first order reaction has rate constant <b>' + fm(m, 3) + ' × 10' + sup(e) + ' s⁻¹</b>. Find its half-life in seconds.', ans: t, unit: 's', dp: 1,
              steps: '$t_{1/2} = \\frac{0.693}{k}$ = 0.693 / (' + fm(m, 3) + ' × 10' + sup(e) + ') = <b>' + fm(t, 1) + ' s</b> (' + fm(t / 60, 2) + ' min).' }; } },
          { name: 'k from percentage completion', gen: function (R) {
            var x = R.pick([20, 25, 30, 40, 50, 60, 75, 80, 90]), t = R.pick([10, 15, 20, 25, 30, 40, 50, 60, 80, 100, 120]), k = 2.303 / t * lg(100 / (100 - x));
            return { q: 'A first order reaction is <b>' + x + '% complete in ' + t + ' min</b>. Find the rate constant in min⁻¹. (Type it as, for example, 2.5e-2.)', ans: k, unit: 'min⁻¹', show: sci(k, 3) + ' min⁻¹',
              steps: 'Take a = 100; amount left a − x = ' + (100 - x) + '.<br>$k = \\frac{2.303}{t}\\log\\frac{a}{a - x}$ = (2.303 / ' + t + ') × log(100/' + (100 - x) + ') = (2.303 / ' + t + ') × ' + fm(lg(100 / (100 - x)), 4) + '<br>= ' + sci(k, 4) + ' min⁻¹ = <b>' + sci(k, 3) + ' min⁻¹</b>.' }; } },
          { name: 'Time for a given completion', gen: function (R) {
            var x1 = R.pick([20, 30, 40, 50, 60]), t1 = R.pick([10, 15, 20, 30, 40, 50, 60]), x2 = R.pick([75, 80, 90, 95, 99]), k = 2.303 / t1 * lg(100 / (100 - x1)), t2 = 2.303 / k * lg(100 / (100 - x2));
            return { q: 'A first order reaction is <b>' + x1 + '% complete in ' + t1 + ' min</b>. How long will it take to be <b>' + x2 + '% complete</b>?', ans: t2, unit: 'min', dp: 1,
              steps: '$k = \\frac{2.303}{t}\\log\\frac{a}{a - x}$ = (2.303 / ' + t1 + ') × log(100/' + (100 - x1) + ') = ' + sci(k, 4) + ' min⁻¹.<br>$t = \\frac{2.303}{k}\\log\\frac{a}{a - x}$ = (2.303 / ' + sci(k, 4) + ') × log(100/' + (100 - x2) + ') = (2.303 / ' + sci(k, 4) + ') × ' + fm(lg(100 / (100 - x2)), 4) + ' = <b>' + fm(t2, 1) + ' min</b>.<br>Shortcut: t₂ = t₁ × log(100/' + (100 - x2) + ') / log(100/' + (100 - x1) + ').' }; } },
          { name: 'Percentage left after a time', gen: function (R) {
            var k = R.pick([0.005, 0.01, 0.02, 0.025, 0.04, 0.05, 0.08, 0.1]), t = R.pick([5, 10, 15, 20, 30, 45, 60]), left = 100 * Math.exp(-k * t);
            return { q: 'A first order reaction has <b>k = ' + k + ' min⁻¹</b>. What percentage of the reactant is left after <b>' + t + ' min</b>?', ans: left, unit: '%', dp: 2,
              steps: '$\\log\\frac{[A]_0}{[A]} = \\frac{kt}{2.303}$ = (' + k + ' × ' + t + ') / 2.303 = ' + fm(k * t / 2.303, 4) + '<br>[A]₀/[A] = 10^' + fm(k * t / 2.303, 4) + ' = ' + fm(Math.exp(k * t), 4) + '<br>Percentage left = 100 / ' + fm(Math.exp(k * t), 4) + ' = <b>' + fm(left, 2) + '%</b> (' + fm(100 - left, 2) + '% has reacted).' }; } },
          { name: 'Concentration left', gen: function (R) {
            var A0 = R.pick([0.01, 0.02, 0.05, 0.1, 0.2, 0.5]), m = R.pick([1.5, 2.0, 2.3, 3.0, 4.0, 5.0]), k = m * 1e-4, t = R.pick([15, 30, 45, 60, 90, 120]), A = A0 * Math.exp(-k * t * 60);
            return { q: 'A first order reaction has <b>k = ' + fm(m, 1) + ' × 10⁻⁴ s⁻¹</b> and initial concentration <b>' + A0 + ' M</b>. Find the concentration left after <b>' + t + ' min</b>, in units of 10⁻³ M.', ans: A * 1000, unit: '× 10⁻³ M', dp: 3,
              steps: 't = ' + t + ' × 60 = ' + (t * 60) + ' s; kt = ' + fm(m, 1) + ' × 10⁻⁴ × ' + (t * 60) + ' = ' + fm(k * t * 60, 4) + '.<br>$\\log\\frac{[A]_0}{[A]} = \\frac{kt}{2.303}$ = ' + fm(k * t * 60 / 2.303, 4) + ', so [A]₀/[A] = ' + fm(Math.exp(k * t * 60), 4) + '.<br>[A] = ' + A0 + ' / ' + fm(Math.exp(k * t * 60), 4) + ' = ' + sci(A, 4) + ' M = <b>' + fm(A * 1000, 3) + ' × 10⁻³ M</b>.' }; } },
          { name: 'Counting half-lives', gen: function (R) {
            var th = R.pick([2, 5, 10, 20, 30, 140]), n = R.int(1, 5), m0 = R.pick([1, 2, 4, 8, 10, 16, 20, 32, 50, 64, 100]), u = th === 140 ? 'days' : R.pick(['min', 'h']), left = m0 / Math.pow(2, n);
            return { q: 'A first order process (such as radioactive decay) has a half-life of <b>' + th + ' ' + u + '</b>. Starting with <b>' + m0 + ' g</b>, how much is left after <b>' + (n * th) + ' ' + u + '</b>?', ans: left, unit: 'g', dp: 4,
              steps: 'Number of half-lives n = ' + (n * th) + ' / ' + th + ' = ' + n + '.<br>Amount left = ' + m0 + ' × (½)' + sup(n) + ' = ' + m0 + ' / ' + Math.pow(2, n) + ' = <b>' + fm(left, 4) + ' g</b>.' }; } },
          { name: 'Zero order for contrast', gen: function (R) {
            var x = R.pick([10, 20, 25, 30, 40]), t = R.pick([10, 15, 20, 25, 30]), y = R.pick([50, 60, 75, 80, 90]), t2 = t * y / x;
            return { q: 'A <b>zero order</b> reaction is <b>' + x + '% complete in ' + t + ' min</b>. How long will it take to be <b>' + y + '% complete</b>?', ans: t2, unit: 'min', dp: 1,
              steps: 'Zero order: $k = \\frac{[A]_0 - [A]}{t}$, so the amount reacted is proportional to time.<br>k = ' + (x / 100) + '[A]₀ / ' + t + ' = ' + fm(x / 100 / t, 5) + '[A]₀ min⁻¹.<br>t = ' + (y / 100) + '[A]₀ / (' + fm(x / 100 / t, 5) + '[A]₀) = <b>' + fm(t2, 1) + ' min</b>. (A first order reaction would take a different time: equal fractions, not equal amounts, react in equal times.)' }; } }
        ]
      },
      {
        id: 'arrcalc', icon: '🌡️', title: 'Arrhenius and activation energy calculator', desc: 'Fresh numbers every time: Ea from rate constants at two temperatures, k at a new temperature, Ea from the slope of an Arrhenius plot, the frequency factor, the fraction of energetic collisions, and the effect of a catalyst.', type: 'calc',
        gens: [
          { name: 'Ea from k at two temperatures', gen: function (R) {
            var Ea = R.int(20, 150) * 1000, T1 = R.pick([280, 290, 298, 300, 310, 320, 350, 400]), T2 = T1 + R.pick([10, 20, 25, 30, 40, 50]), m = R.pick([1.2, 2.0, 2.5, 3.4, 4.6, 6.0, 8.1]), e = R.pick([-5, -4, -3, -2]), k1 = m * Math.pow(10, e);
            var k2 = sig(k1 * Math.exp(Ea / R_GAS * (1 / T1 - 1 / T2)), 3), L = lg(k2 / k1), E = L * 2.303 * R_GAS * T1 * T2 / (T2 - T1);
            return { q: 'The rate constant of a reaction is <b>' + sci(k1, 2) + ' s⁻¹ at ' + T1 + ' K</b> and <b>' + sci(k2, 2) + ' s⁻¹ at ' + T2 + ' K</b>. Calculate the activation energy in kJ mol⁻¹. (R = 8.314 J K⁻¹ mol⁻¹)', ans: E / 1000, unit: 'kJ mol⁻¹', dp: 2, tol: 0.01,
              steps: '$\\log\\frac{k_2}{k_1} = \\frac{E_a}{2.303R}\\left(\\frac{T_2 - T_1}{T_1T_2}\\right)$<br>k₂/k₁ = ' + sci(k2, 2) + ' / ' + sci(k1, 2) + ' = ' + fm(k2 / k1, 4) + '; log of it = ' + fm(L, 4) + '.<br>(T₂ − T₁)/(T₁T₂) = ' + (T2 - T1) + ' / (' + T1 + ' × ' + T2 + ') = ' + sci((T2 - T1) / (T1 * T2), 4) + ' K⁻¹.<br>Ea = 2.303 × 8.314 × ' + fm(L, 4) + ' / ' + sci((T2 - T1) / (T1 * T2), 4) + ' = ' + fm(E, 0) + ' J mol⁻¹ = <b>' + fm(E / 1000, 2) + ' kJ mol⁻¹</b>.' }; } },
          { name: 'k at a new temperature', gen: function (R) {
            var Ea = R.pick([40, 50, 60, 75, 80, 100, 120]) * 1000, T1 = R.pick([290, 298, 300, 310]), T2 = T1 + R.pick([10, 20, 30, 40, 50]), m = R.pick([1.5, 2.0, 3.0, 4.0, 5.0]), e = R.pick([-5, -4, -3]), k1 = m * Math.pow(10, e);
            var L = Ea / (2.303 * R_GAS) * (T2 - T1) / (T1 * T2), k2 = k1 * Math.pow(10, L);
            return { q: 'A reaction has <b>Ea = ' + (Ea / 1000) + ' kJ mol⁻¹</b> and <b>k = ' + sci(k1, 1) + ' s⁻¹ at ' + T1 + ' K</b>. Find k at <b>' + T2 + ' K</b>. (Type it as, for example, 3.2e-4.)', ans: k2, unit: 's⁻¹', dp: 4, show: sci(k2, 3) + ' s⁻¹',
              steps: '$\\log\\frac{k_2}{k_1} = \\frac{E_a}{2.303R}\\left(\\frac{T_2 - T_1}{T_1T_2}\\right)$ = ' + Ea + ' / (2.303 × 8.314) × ' + (T2 - T1) + ' / (' + T1 + ' × ' + T2 + ') = ' + fm(L, 4) + '.<br>k₂/k₁ = 10^' + fm(L, 4) + ' = ' + fm(Math.pow(10, L), 3) + '.<br>k₂ = ' + sci(k1, 1) + ' × ' + fm(Math.pow(10, L), 3) + ' = <b>' + sci(k2, 3) + ' s⁻¹</b>.' }; } },
          { name: 'Ea from the slope of a plot', gen: function (R) {
            var s = R.pick([2000, 2500, 3000, 4000, 4500, 5000, 6000, 7500, 9000, 10000]), isLog = R.int(0, 1), E = isLog ? 2.303 * R_GAS * s : R_GAS * s;
            return { q: 'A plot of <b>' + (isLog ? 'log k' : 'ln k') + '</b> against 1/T is a straight line with slope <b>−' + s + ' K</b>. Calculate the activation energy in kJ mol⁻¹.', ans: E / 1000, unit: 'kJ mol⁻¹', dp: 2, tol: 0.005,
              steps: (isLog ? 'Slope = $-\\frac{E_a}{2.303R}$, so Ea = −2.303 × 8.314 × (−' + s + ')' : 'Slope = $-\\frac{E_a}{R}$, so Ea = −8.314 × (−' + s + ')') + ' = ' + fm(E, 1) + ' J mol⁻¹ = <b>' + fm(E / 1000, 2) + ' kJ mol⁻¹</b>.' }; } },
          { name: 'Frequency factor A', gen: function (R) {
            var Ea = R.pick([50, 60, 75, 80, 90, 100]) * 1000, T = R.pick([300, 320, 350, 400, 450, 500]), m = R.pick([1.5, 2.0, 3.2, 4.0, 8.0]), e = R.pick([-5, -4, -3]), k = m * Math.pow(10, e), x = Ea / (R_GAS * T), A = k * Math.exp(x);
            return { q: 'A first order reaction has <b>k = ' + sci(k, 1) + ' s⁻¹ at ' + T + ' K</b> and <b>Ea = ' + (Ea / 1000) + ' kJ mol⁻¹</b>. Find the frequency factor A. (Type it as, for example, 5.7e12.)', ans: A, unit: 's⁻¹', dp: 2, show: sci(A, 3) + ' s⁻¹',
              steps: '$\\frac{E_a}{RT}$ = ' + Ea + ' / (8.314 × ' + T + ') = ' + fm(x, 3) + '.<br>$A = ke^{E_a/RT}$ = ' + sci(k, 1) + ' × e^' + fm(x, 3) + ' = ' + sci(k, 1) + ' × ' + sci(Math.exp(x), 3) + ' = <b>' + sci(A, 3) + ' s⁻¹</b>.' }; } },
          { name: 'Fraction of energetic collisions', gen: function (R) {
            var Ea = R.pick([20, 30, 40, 50, 60, 75, 100]) * 1000, T = R.pick([298, 300, 350, 400, 500, 600]), x = Ea / (R_GAS * T), f = Math.exp(-x);
            return { q: 'What fraction of collisions have energy equal to or greater than an activation energy of <b>' + (Ea / 1000) + ' kJ mol⁻¹</b> at <b>' + T + ' K</b>? (Type it as, for example, 3.9e-18.)', ans: f, unit: '', dp: 4, show: sci(f, 3),
              steps: '$\\frac{E_a}{RT}$ = ' + Ea + ' / (8.314 × ' + T + ') = ' + fm(x, 3) + '.<br>$f = e^{-E_a/RT}$ = e^(−' + fm(x, 3) + ') = <b>' + sci(f, 3) + '</b>.' }; } },
          { name: 'Rate rise for a temperature rise', gen: function (R) {
            var Ea = R.pick([30, 40, 50, 53, 60, 75, 90, 100]) * 1000, T1 = R.pick([290, 298, 300, 310]), d = R.pick([10, 20]), T2 = T1 + d, L = Ea / (2.303 * R_GAS) * d / (T1 * T2), f = Math.pow(10, L);
            return { q: 'A reaction has <b>Ea = ' + (Ea / 1000) + ' kJ mol⁻¹</b>. By what factor does its rate constant increase when the temperature is raised from <b>' + T1 + ' K to ' + T2 + ' K</b>?', ans: f, unit: 'times', dp: 2,
              steps: '$\\log\\frac{k_2}{k_1} = \\frac{E_a}{2.303R}\\left(\\frac{T_2 - T_1}{T_1T_2}\\right)$ = ' + Ea + ' / 19.147 × ' + d + ' / (' + T1 + ' × ' + T2 + ') = ' + fm(L, 4) + '.<br>k₂/k₁ = 10^' + fm(L, 4) + ' = <b>' + fm(f, 2) + '</b>.' }; } },
          { name: 'Effect of a catalyst', gen: function (R) {
            var E1 = R.pick([60, 70, 75, 80, 90, 100]), dE = R.pick([5, 10, 15, 20]), T = R.pick([298, 300, 310]), x = dE * 1000 / (R_GAS * T), f = Math.exp(x);
            return { q: 'A catalyst lowers the activation energy of a reaction from <b>' + E1 + ' kJ mol⁻¹ to ' + (E1 - dE) + ' kJ mol⁻¹</b> at <b>' + T + ' K</b>. Assuming A is unchanged, by what factor does the rate increase?', ans: f, unit: 'times', dp: 1, show: (f >= 1000 ? sci(f, 3) : fm(f, 1)) + ' times',
              steps: '$\\frac{k_{cat}}{k} = e^{(E_a - E_a^{\\prime})/RT}$ = e^(' + (dE * 1000) + ' / (8.314 × ' + T + ')) = e^' + fm(x, 3) + ' = <b>' + (f >= 1000 ? sci(f, 3) : fm(f, 1)) + '</b>.' }; } }
        ]
      },
      {
        id: 'decayplot', icon: '📈', title: 'Concentration-time explorer', desc: 'Choose the order, the rate constant and the starting concentration, and watch how [A] falls and how long each successive half-life lasts. Switch to the straight-line form used to test the order.', type: 'custom',
        html: function (S) {
          if (S.n == null) S.n = 1;
          if (S.k == null) S.k = 0.1;
          if (S.a0 == null) S.a0 = 1;
          if (S.lin == null) S.lin = 0;
          var row = function (k, lab, mn, mx, st, v, u) { return '<label class="oc-mono" style="font-size:12px;display:flex;flex-wrap:wrap;gap:6px 10px;align-items:center;margin:6px 0">' + lab + ' <input type="range" data-k="' + k + '" min="' + mn + '" max="' + mx + '" step="' + st + '" value="' + v + '" style="flex:1;max-width:320px;min-width:140px"><b data-show="' + k + '">' + v + '</b> ' + u + '</label>'; };
          return row('n', 'Order of reaction', 0, 2, 1, S.n, '(0, 1 or 2)') + row('k', 'Rate constant k', 0.02, 0.5, 0.01, S.k, '(time in min)') + row('a0', 'Initial concentration [A]₀', 0.2, 2, 0.1, S.a0, 'mol L⁻¹') +
            row('lin', 'Graph: 0 for [A] against t, 1 for the straight-line form', 0, 1, 1, S.lin, '') +
            '<canvas id="u7decay" style="width:100%;height:250px;background:#fff;border:1px solid var(--line);border-radius:14px;display:block"></canvas><div id="u7dout" class="oc-out"></div>' +
            '<p class="oc-small" style="margin-top:6px">Horizontal axis: time in minutes. Vertical axis: [A] in mol L⁻¹, or in the straight-line form [A] (zero order), ln[A] (first order) or 1/[A] (second order). Orange dots mark the times when [A] falls to ½, ¼ and ⅛ of [A]₀.</p>';
        },
        update: function (S, api) {
          var o = api.$('#u7dout'); if (!o) return;
          var n = Math.round(+S.n), k = +S.k || 0.1, a0 = +S.a0 || 1, lin = Math.round(+S.lin);
          var conc = n === 0 ? function (t) { return Math.max(0, a0 - k * t); } : n === 1 ? function (t) { return a0 * Math.exp(-k * t); } : function (t) { return a0 / (1 + a0 * k * t); };
          var th = n === 0 ? a0 / (2 * k) : n === 1 ? 0.693 / k : 1 / (k * a0), tmax = n === 0 ? 1.15 * a0 / k : 4 * th;
          var hal = n === 0 ? [a0 / (2 * k), 3 * a0 / (4 * k), 7 * a0 / (8 * k)] : n === 1 ? [0.693 / k, 2 * 0.693 / k, 3 * 0.693 / k] : [1 / (k * a0), 3 / (k * a0), 7 / (k * a0)];
          var yf, yr;
          if (!lin || n === 0) { yf = conc; yr = [0, a0 * 1.1]; }
          else if (n === 1) { yf = function (t) { return Math.log(conc(t)); }; var y1 = Math.log(a0), y2 = Math.log(a0) - k * tmax; yr = [Math.min(0, y2) - 0.3, Math.max(0, y1) + 0.3]; }
          else { yf = function (t) { return 1 / conc(t); }; yr = [0, (1 / a0 + k * tmax) * 1.1]; }
          var pts = [];
          if (!lin) hal.forEach(function (t, i) { if (t <= tmax) pts.push({ x: t, y: a0 / Math.pow(2, i + 1), col: '#FF6B0A', label: ['½', '¼', '⅛'][i] }); });
          api.plot('u7decay', { x: [0, tmax], y: yr, fns: [{ f: yf, col: '#0E3A8A' }], pts: pts });
          var cell = function (a, b) { return '<tr><td><b style="color:var(--navy)">' + a + '</b></td><td>' + b + '</td></tr>'; };
          var ku = ['mol L⁻¹ min⁻¹', 'min⁻¹', 'L mol⁻¹ min⁻¹'][n], form = ['t½ = [A]₀/2k', 't½ = 0.693/k', 't½ = 1/(k[A]₀)'][n];
          var pat = ['Each successive half-life is half as long as the one before: the same amount, not the same fraction, goes each minute.', 'Every half-life is the same length, whatever the starting concentration.', 'Each successive half-life is twice as long as the one before, because the rate falls with [A]².'][n];
          var lf = ['[A] against t is already a straight line (slope −k).', 'ln[A] against t is a straight line of slope −k.', '1/[A] against t is a straight line of slope +k.'][n];
          o.innerHTML = '<div class="oc-eq">Order ' + n + ' · k = ' + fm(k, 2) + ' ' + ku + ' · [A]₀ = ' + fm(a0, 1) + ' mol L⁻¹</div><div class="oc-scroll"><table class="oc-tbl">' +
            cell('Half-life', form + ' = ' + fm(th, 2) + ' min') + cell('First half-life ([A]₀ to ½)', fm(hal[0], 2) + ' min') + cell('Second half-life (½ to ¼)', fm(hal[1] - hal[0], 2) + ' min') + cell('Third half-life (¼ to ⅛)', fm(hal[2] - hal[1], 2) + ' min') +
            cell('[A] after ' + fm(th, 1) + ' min', fm(conc(th), 3) + ' mol L⁻¹') + cell('Straight-line test', lf) + '</table></div><p class="oc-small">' + pat + ' Change [A]₀ and watch t½: it moves for zero and second order but not for first order.</p>';
        }
      },
      {
        id: 'arrplot', icon: '🔥', title: 'Arrhenius plot explorer', desc: 'Set the activation energy, the frequency factor and two temperatures. See the ln k against 1/T line, the two rate constants, their ratio and the fraction of energetic collisions.', type: 'custom',
        html: function (S) {
          if (S.ea == null) S.ea = 60;
          if (S.la == null) S.la = 12;
          if (S.t1 == null) S.t1 = 300;
          if (S.t2 == null) S.t2 = 310;
          var row = function (k, lab, mn, mx, st, v, u) { return '<label class="oc-mono" style="font-size:12px;display:flex;flex-wrap:wrap;gap:6px 10px;align-items:center;margin:6px 0">' + lab + ' <input type="range" data-k="' + k + '" min="' + mn + '" max="' + mx + '" step="' + st + '" value="' + v + '" style="flex:1;max-width:320px;min-width:140px"><b data-show="' + k + '">' + v + '</b> ' + u + '</label>'; };
          return row('ea', 'Activation energy Ea', 10, 200, 5, S.ea, 'kJ mol⁻¹') + row('la', 'Frequency factor: power of ten, log A', 6, 16, 1, S.la, '(A in s⁻¹)') + row('t1', 'Temperature T₁', 250, 600, 5, S.t1, 'K') + row('t2', 'Temperature T₂', 250, 600, 5, S.t2, 'K') +
            '<canvas id="u7arr" style="width:100%;height:250px;background:#fff;border:1px solid var(--line);border-radius:14px;display:block"></canvas><div id="u7aout" class="oc-out"></div>' +
            '<p class="oc-small" style="margin-top:6px">Horizontal axis: 1000/T (K⁻¹, so 3.33 means 300 K). Vertical axis: ln k. High temperatures are on the left. The orange dots are T₁ and T₂.</p>';
        },
        update: function (S, api) {
          var o = api.$('#u7aout'); if (!o) return;
          var Ea = +S.ea || 60, la = +S.la || 12, T1 = +S.t1 || 300, T2 = +S.t2 || 310, lnA = la * Math.LN10, b = Ea * 1000 / R_GAS;
          var lk = function (x) { return lnA - b * x / 1000; }, x1 = 1000 / T1, x2 = 1000 / T2, ya = lk(1.6), yb = lk(4.0);
          api.plot('u7arr', { x: [1.6, 4.0], y: [Math.min(ya, yb) - 2, Math.max(ya, yb) + 2], fns: [{ f: lk, col: '#0E3A8A' }], pts: [{ x: x1, y: lk(x1), col: '#FF6B0A', label: 'T₁' }, { x: x2, y: lk(x2), col: '#FF6B0A', label: 'T₂' }] });
          var k1 = Math.exp(lk(x1)), k2 = Math.exp(lk(x2)), f1 = Math.exp(-Ea * 1000 / (R_GAS * T1)), f2 = Math.exp(-Ea * 1000 / (R_GAS * T2));
          var cell = function (a, c) { return '<tr><td><b style="color:var(--navy)">' + a + '</b></td><td>' + c + '</td></tr>'; };
          o.innerHTML = '<div class="oc-eq">k = A e^(−Ea/RT) with A = 10' + sup(la) + ' s⁻¹ and Ea = ' + Ea + ' kJ mol⁻¹</div><div class="oc-scroll"><table class="oc-tbl">' +
            cell('k at T₁ = ' + T1 + ' K', sci(k1, 3) + ' s⁻¹') + cell('k at T₂ = ' + T2 + ' K', sci(k2, 3) + ' s⁻¹') + cell('k₂/k₁', k2 / k1 >= 1000 || k2 / k1 < 0.01 ? sci(k2 / k1, 3) : fm(k2 / k1, 3)) +
            cell('Slope of ln k against 1/T', '−Ea/R = −' + fm(b, 0) + ' K') + cell('Fraction with E ≥ Ea at T₁', sci(f1, 3)) + cell('Fraction with E ≥ Ea at T₂', sci(f2, 3)) + '</table></div>' +
            '<p class="oc-small">Raise Ea and the line gets steeper: the same temperature rise then multiplies k by a larger factor. Changing A only moves the line up or down; it does not change the slope or the ratio k₂/k₁. Near room temperature, Ea of about 53 kJ mol⁻¹ makes k roughly double for 10 K.</p>';
        }
      },
      {
        id: 'ordersort', icon: '🗂️', title: 'Which order?', desc: 'Sort each reaction or property into zero order, first order, pseudo first order, or second or third order.', type: 'sort',
        cats: ['Zero order', 'First order', 'Pseudo first order', 'Second or third order'],
        items: [
          ['H₂ + Cl₂ → 2HCl in sunlight', 0, 'A photochemical reaction: the rate depends on the light absorbed, not on the gas concentrations.'],
          ['2N₂O → 2N₂ + O₂ on a hot platinum surface', 0, 'The metal surface is saturated with gas, so the rate does not depend on the N₂O concentration.'],
          ['Half-life doubles when [A]₀ is doubled', 0, 'For zero order, t½ = [A]₀/2k, proportional to [A]₀.'],
          ['Unit of k is mol L⁻¹ s⁻¹', 0, 'For zero order, k has the same unit as the rate.'],
          ['2N₂O₅ → 4NO₂ + O₂', 1, 'Decomposition of dinitrogen pentoxide is the classic first order reaction in the book.'],
          ['Isomerisation of cyclopropane to propene', 1, 'Listed in the book as a first order reaction.'],
          ['Radioactive decay of uranium-238', 1, 'Every radioactive decay is first order: a constant half-life.'],
          ['Half-life is the same whatever [A]₀ is', 1, 't½ = 0.693/k has no concentration term.'],
          ['Acid hydrolysis of methyl acetate in dilute aqueous solution', 2, 'Water is in large excess, so Rate = k′[ester] with k′ = k[H₂O].'],
          ['Inversion of cane sugar in dilute acid', 2, 'Water is in excess; the reaction is followed with a polarimeter.'],
          ['Rate = k[ester][H₂O] with [H₂O] about 55 mol L⁻¹', 2, 'The excess reagent merges into k, leaving first order behaviour.'],
          ['2NO + O₂ → 2NO₂ with Rate = k[NO]²[O₂]', 3, 'Second order in NO plus first order in O₂: third order overall.'],
          ['Unit of k is L mol⁻¹ s⁻¹', 3, 'This is the unit of a second order rate constant.'],
          ['Alkaline hydrolysis of ethyl acetate with equal amounts of ester and NaOH', 3, 'Both reactants are used up and present in comparable amounts: true second order.'],
          ['2HI → H₂ + I₂ as an elementary step', 3, 'A bimolecular elementary step is second order.']
        ]
      },
      {
        id: 'molsort', icon: '⚖️', title: 'Order or molecularity?', desc: 'Sort each statement: true of order only, of molecularity only, or of both.', type: 'sort',
        cats: ['Order only', 'Molecularity only', 'Both'],
        items: [
          ['Can be zero', 0, 'Zero order reactions exist (e.g. N₂O on hot Pt); a step cannot involve zero molecules.'],
          ['Can be a fraction, such as 3/2', 0, 'CH₃CHO decomposition is of order 3/2; molecularity counts whole species.'],
          ['Is found from experimental rate data', 0, 'Order comes from the experimental rate law; molecularity is a theoretical count.'],
          ['Is defined for the overall reaction', 0, 'Order is a property of the overall rate law.'],
          ['Can change when one reactant is in large excess', 0, 'Pseudo first order: the observed order changes, the molecularity does not.'],
          ['Is always a whole number: 1, 2 or 3', 1, 'Molecularity counts colliding species, so it is a small whole number.'],
          ['Is defined only for an elementary step', 1, 'Molecularity has meaning only for a single step of a mechanism.'],
          ['Is the number of species colliding in a step', 1, 'That is the definition of molecularity.'],
          ['Can never be zero', 1, 'A reaction step needs at least one species.'],
          ['Equals 2 for the elementary step 2HI → H₂ + I₂', 2, 'For an elementary step, order equals molecularity: here both are 2.'],
          ['Is a pure number with no unit', 2, 'Both are simple numbers; it is k that carries a unit.']
        ]
      },
      {
        id: 'derorder', icon: '🧮', title: 'Integrated first order law, in order', desc: 'Put the steps of the derivation of the first order integrated rate equation in the order you would write them in the exam.', type: 'order',
        items: [
          'Write the rate law for A → products: −d[A]/dt = k[A].',
          'Separate the variables: −d[A]/[A] = k dt.',
          'Integrate from [A]₀ at t = 0 to [A] at time t.',
          'Get −(ln[A] − ln[A]₀) = kt, that is ln[A]₀ − ln[A] = kt.',
          'Combine the logs: ln([A]₀/[A]) = kt.',
          'Change to common logarithms: k = (2.303/t) log([A]₀/[A]).',
          'Rearrange as ln[A] = ln[A]₀ − kt: ln[A] against t is a straight line of slope −k.'
        ],
        done: 'That is the whole derivation, ending with the graphical test for first order.'
      },
      {
        id: 'kbalance', icon: '⚖️', title: 'Balance the kinetics reactions', desc: 'Balance the reactions this unit uses as examples. Enter the smallest whole-number coefficients; the table counts every element.', type: 'balance',
        eqs: [
          { s: [['N₂O₅', { N: 2, O: 5 }]], p: [['NO₂', { N: 1, O: 2 }], ['O₂', { O: 2 }]], ans: [2, 4, 1], note: 'Decomposition of dinitrogen pentoxide: first order.' },
          { s: [['H₂O₂', { H: 2, O: 2 }]], p: [['H₂O', { H: 2, O: 1 }], ['O₂', { O: 2 }]], ans: [2, 2, 1], note: 'Decomposition of hydrogen peroxide: first order, catalysed by I⁻.' },
          { s: [['N₂O', { N: 2, O: 1 }]], p: [['N₂', { N: 2 }], ['O₂', { O: 2 }]], ans: [2, 2, 1], note: 'On a hot platinum surface this is zero order.' },
          { s: [['NH₃', { N: 1, H: 3 }]], p: [['N₂', { N: 2 }], ['H₂', { H: 2 }]], ans: [2, 1, 3], note: 'On hot platinum at high pressure: zero order.' },
          { s: [['NO', { N: 1, O: 1 }], ['O₂', { O: 2 }]], p: [['NO₂', { N: 1, O: 2 }]], ans: [2, 1, 2], note: 'Rate = k[NO]²[O₂]: third order.' },
          { s: [['HI', { H: 1, I: 1 }]], p: [['H₂', { H: 2 }], ['I₂', { I: 2 }]], ans: [2, 1, 1], note: 'A bimolecular elementary reaction.' },
          { s: [['Na₂S₂O₃', { Na: 2, S: 2, O: 3 }], ['HCl', { H: 1, Cl: 1 }]], p: [['NaCl', { Na: 1, Cl: 1 }], ['SO₂', { S: 1, O: 2 }], ['S', { S: 1 }], ['H₂O', { H: 2, O: 1 }]], ans: [1, 2, 2, 1, 1, 1], note: 'The disappearing-cross reaction for the effect of concentration.' },
          { s: [['CaCO₃', { Ca: 1, C: 1, O: 3 }], ['HCl', { H: 1, Cl: 1 }]], p: [['CaCl₂', { Ca: 1, Cl: 2 }], ['H₂O', { H: 2, O: 1 }], ['CO₂', { C: 1, O: 2 }]], ans: [1, 2, 1, 1, 1], note: 'Powder reacts faster than marble chips: surface area.' },
          { s: [['KMnO₄', { K: 1, Mn: 1, O: 4 }], ['H₂C₂O₄', { H: 2, C: 2, O: 4 }], ['H₂SO₄', { H: 2, S: 1, O: 4 }]], p: [['K₂SO₄', { K: 2, S: 1, O: 4 }], ['MnSO₄', { Mn: 1, S: 1, O: 4 }], ['CO₂', { C: 1, O: 2 }], ['H₂O', { H: 2, O: 1 }]], ans: [2, 5, 3, 1, 2, 10, 8], note: 'Oxidation of oxalic acid, catalysed by Mn²⁺ (autocatalysis).' },
          { s: [['KClO₃', { K: 1, Cl: 1, O: 3 }]], p: [['KCl', { K: 1, Cl: 1 }], ['O₂', { O: 2 }]], ans: [2, 2, 3], note: 'Decomposition of potassium chlorate, catalysed by MnO₂.' }
        ]
      }
    ],
    quiz: [
      { t: 'MCQ', topic: 'rate', q: 'For N₂O₅(g) → 2NO₂(g) + ½O₂(g), N₂O₅ disappears at 6.5 × 10⁻² mol L⁻¹ s⁻¹. The rates of formation of NO₂ and O₂ are', o: ['6.5 × 10⁻² and 3.25 × 10⁻² mol L⁻¹ s⁻¹', '3.25 × 10⁻² and 1.3 × 10⁻¹ mol L⁻¹ s⁻¹', '1.3 × 10⁻¹ and 1.3 × 10⁻¹ mol L⁻¹ s⁻¹', '1.3 × 10⁻¹ and 3.25 × 10⁻² mol L⁻¹ s⁻¹'], a: 3, why: 'Rate = −d[N₂O₅]/dt = ½ d[NO₂]/dt = 2 d[O₂]/dt. So d[NO₂]/dt = 2 × 6.5 × 10⁻² = 1.3 × 10⁻¹ and d[O₂]/dt = 6.5 × 10⁻²/2 = 3.25 × 10⁻² mol L⁻¹ s⁻¹.' },
      { t: 'MCQ', topic: 'rate', q: 'The unit in which the rate of a reaction in solution is usually expressed is', o: ['s⁻¹', 'L mol⁻¹ s⁻¹', 'mol L⁻¹ s⁻¹', 'mol⁻¹ L s'], a: 2, why: 'Rate is change in concentration (mol L⁻¹) per unit time (s), so mol L⁻¹ s⁻¹ whatever the order. Only k has an order-dependent unit.' },
      { t: 'MCQ', topic: 'ratelaw', q: 'The unit of the rate constant of a zero order reaction is', o: ['s⁻¹', 'L mol⁻¹ s⁻¹', 'L² mol⁻² s⁻¹', 'mol L⁻¹ s⁻¹'], a: 3, why: 'For zero order, Rate = k, so k has the unit of rate: (mol L⁻¹)¹⁻⁰ s⁻¹ = mol L⁻¹ s⁻¹.' },
      { t: 'MCQ', topic: 'ratelaw', q: 'The rate constant of a reaction is 5.8 × 10⁻² s⁻¹. The order of the reaction is', o: ['first order', 'zero order', 'second order', 'third order'], a: 0, why: 'A rate constant with unit s⁻¹ (time⁻¹ only) belongs to a first order reaction.' },
      { t: 'MCQ', topic: 'ratelaw', q: 'For the decomposition of acetaldehyde, Rate = k[CH₃CHO]^(3/2). The unit of k is', o: ['mol L⁻¹ s⁻¹', 'L mol⁻¹ s⁻¹', 'mol^(−1/2) L^(1/2) s⁻¹', 's⁻¹'], a: 2, why: 'k = rate/(concentration)^(3/2) = (mol L⁻¹ s⁻¹)/(mol L⁻¹)^(3/2) = (mol L⁻¹)^(−1/2) s⁻¹ = mol^(−1/2) L^(1/2) s⁻¹.' },
      { t: 'MCQ', topic: 'ratelaw', q: 'For Rate = k[A]²[B], if [A] is doubled and [B] is halved, the rate becomes', o: ['the same', 'twice', 'half', 'four times'], a: 1, why: 'New rate/old rate = 2² × ½ = 2, so the rate doubles.' },
      { t: 'MCQ', topic: 'molec', q: 'The molecularity of a reaction cannot be', o: ['one', 'two', 'three', 'zero'], a: 3, why: 'Molecularity is the number of species colliding in an elementary step, so it is a whole number 1, 2 or 3; it can never be zero or a fraction.' },
      { t: 'MCQ', topic: 'molec', q: 'In the decomposition of H₂O₂ catalysed by I⁻ ions, the hypoiodite ion IO⁻ is', o: ['the catalyst', 'an intermediate', 'a final product', 'an inhibitor'], a: 1, why: 'IO⁻ is formed in the slow step and used up in the fast step, so it does not appear in the overall equation: an intermediate. I⁻ is the catalyst.' },
      { t: 'MCQ', topic: 'first', q: 'For a first order reaction, a plot of ln[A] against time is a straight line with slope', o: ['+k', '−k', '+k/2.303', '[A]₀'], a: 1, why: 'ln[A] = ln[A]₀ − kt is y = c + mx with m = −k. (A log[A] plot would have slope −k/2.303.)' },
      { t: 'MCQ', topic: 'first', q: 'A first order reaction has k = 2.303 × 10⁻² h⁻¹ and [A]₀ = 0.25 M. The concentration left after 1806 minutes is about', o: ['0.125 M', '0.25 M', '0.0625 M', '0.0125 M'], a: 0, why: 't = 1806/60 = 30.1 h; kt = 2.303 × 10⁻² × 30.1 = 0.693, which is ln 2. So exactly one half-life has passed: [A] = 0.25/2 = 0.125 M.' },
      { t: 'MCQ', topic: 'pseudo', q: 'The acid-catalysed hydrolysis of methyl acetate in dilute aqueous solution is an example of', o: ['a zero order reaction', 'a pseudo first order reaction', 'a reaction of molecularity one', 'a third order reaction'], a: 1, why: 'The true rate law is k[ester][H₂O], but water is in such large excess that its concentration is constant: Rate = k′[ester]. Order observed 1, molecularity 2.' },
      { t: 'MCQ', topic: 'zero', q: 'For a reaction, doubling the initial concentration of the reactant doubles the half-life. The order of the reaction is', o: ['zero', 'first', 'second', 'third'], a: 0, why: 'For zero order, t½ = [A]₀/2k, directly proportional to [A]₀. First order t½ is independent of [A]₀; second order t½ halves when [A]₀ doubles.' },
      { t: 'MCQ', topic: 'zero', q: 'Which of the following is a zero order reaction?', o: ['decomposition of N₂O₅', 'inversion of cane sugar', 'decomposition of N₂O on a hot platinum surface', 'radioactive disintegration of uranium-238'], a: 2, why: 'On hot platinum the surface is saturated with N₂O, so the rate does not depend on its concentration. The other three are first order (or pseudo first order).' },
      { t: 'MCQ', topic: 'half', q: '75% of a first order reaction is complete in 60 minutes. The time for 50% completion is', o: ['15 min', '30 min', '45 min', '120 min'], a: 1, why: '75% complete means ¼ left, which is two half-lives. So 2t½ = 60 min and t½ = 30 min.' },
      { t: 'MCQ', topic: 'half', q: 'A radioactive element has a half-life of 140 days. Of 1 g of it, the amount left after 560 days is', o: ['1/4 g', '1/8 g', '1/2 g', '1/16 g'], a: 3, why: '560/140 = 4 half-lives; amount left = 1 × (½)⁴ = 1/16 g.' },
      { t: 'MCQ', topic: 'half', q: 'A first order reaction has k = 6.909 min⁻¹. The time taken for 75% conversion is about', o: ['0.1 min', '0.2 min', '0.4 min', '2 min'], a: 1, why: '$t = \\frac{2.303}{k}\\log\\frac{100}{25} = \\frac{2.303\\times0.602}{6.909} = 0.20$ min. (75% conversion is two half-lives: 2 × 0.693/6.909 = 0.20 min.)' },
      { t: 'MCQ', topic: 'collision', q: 'According to collision theory, the fraction of collisions in which the molecules have at least the activation energy is', o: ['$e^{-E_a/RT}$', '$e^{E_a/RT}$', '$\\frac{E_a}{RT}$', 'pZ'], a: 0, why: 'The energy factor is $f = e^{-E_a/RT}$, always less than 1; it falls sharply as Ea increases and rises with temperature.' },
      { t: 'MCQ', topic: 'arrhenius', q: 'In the Arrhenius plot of ln k against 1/T, the slope of the straight line is', o: ['$\\frac{E_a}{R}$', 'ln A', '$-\\frac{E_a}{R}$', '$-\\frac{E_a}{2.303R}$'], a: 2, why: '$\\ln k = \\ln A - \\frac{E_a}{R}\\cdot\\frac{1}{T}$, so the slope is −Ea/R and the intercept is ln A. The slope of a log k plot would be −Ea/2.303R.' },
      { t: 'MCQ', topic: 'arrhenius', q: 'For an exothermic reaction, ΔH = −x kJ mol⁻¹ and the activation energy of the forward reaction is y kJ mol⁻¹. The activation energy of the backward reaction is', o: ['(y − x) kJ mol⁻¹', '(x − y) kJ mol⁻¹', '(x + y) kJ mol⁻¹', 'y kJ mol⁻¹'], a: 2, why: 'Ea(b) = Ea(f) − ΔH = y − (−x) = x + y. The products lie x below the reactants, so the climb back to the top is x + y.' },
      { t: 'MCQ', topic: 'catalyst', q: 'A catalyst alters which of the following?', o: ['the enthalpy change of the reaction', 'the equilibrium constant', 'the amount of product at equilibrium', 'the activation energy'], a: 3, why: 'A catalyst provides a path of lower activation energy. ΔH, K and the equilibrium amounts depend only on the reactant and product energies, which it does not change.' },
      { t: 'MCQ', topic: 'factors', q: 'Equal masses of calcium carbonate react with excess dilute HCl. Which form reacts fastest?', o: ['marble chips', 'a single lump', 'fine powder', 'large crystals'], a: 2, why: 'Fine powder has the largest surface area, so the most acid-solid collisions per second. All forms give the same total CO₂.' },
      { t: 'AR', topic: 'ratelaw', as: 'For a first order reaction, the rate doubles when the concentration of the reactant is doubled.', re: 'The rate constant of a first order reaction also doubles when the concentration is doubled.', a: 2, why: 'A is true: Rate = k[A], so doubling [A] doubles the rate. R is false: k does not depend on concentration; it changes only with temperature or a catalyst.' },
      { t: 'AR', topic: 'molec', as: 'The molecularity of a reaction can be a fraction.', re: 'Molecularity is the total number of reactant species taking part in an elementary step.', a: 3, why: 'A is false: you cannot have half a molecule colliding, so molecularity is always 1, 2 or 3. R is the correct definition and is true. (Order, not molecularity, can be fractional.)' },
      { t: 'AR', topic: 'half', as: 'The half-life of a first order reaction is independent of the initial concentration of the reactant.', re: 'For a first order reaction, $t_{1/2} = \\frac{0.693}{k}$, which contains no concentration term.', a: 0, why: 'Both are true, and R explains A: since t½ depends only on k, the same time is needed to halve any starting concentration.' },
      { t: 'AR', topic: 'catalyst', as: 'A catalyst does not change the equilibrium constant of a reversible reaction.', re: 'A catalyst lowers the activation energies of the forward and the backward reactions by the same amount.', a: 0, why: 'Both are true, and R explains A: both rates increase by the same factor, so their ratio, the equilibrium constant, stays the same; equilibrium is only reached sooner.' },
      { t: 'SA', m: 2, topic: 'rate', q: 'Define average rate and instantaneous rate of a reaction.', sol: '<p><b>Average rate</b>: the change in concentration of a reactant (or product) divided by the time interval over which it occurs, $r_{av} = -\\frac{\\Delta[R]}{\\Delta t}$. It is the slope of the chord joining two points on the concentration-time curve.</p><p><b>Instantaneous rate</b>: the rate at a particular instant, obtained when Δt approaches zero, $r_{inst} = -\\frac{d[R]}{dt}$. It equals minus the slope of the tangent to the concentration-time curve at that instant.</p>' },
      { t: 'SA', m: 2, topic: 'ratelaw', q: 'Give any four differences between the rate and the rate constant of a reaction.', sol: '<ol><li>Rate is the change in concentration per unit time; the rate constant is the proportionality constant in the rate law (the rate at unit concentrations).</li><li>Rate depends on the concentrations of the reactants at that instant; k does not depend on concentration.</li><li>Rate decreases as the reaction proceeds; k remains constant throughout at a given temperature.</li><li>Rate always has the unit mol L⁻¹ s⁻¹; the unit of k depends on the order of the reaction.</li></ol>' },
      { t: 'SA', m: 2, topic: 'ratelaw', q: 'Write the rate law for (a) a reaction that is of order 3/2 in x and zero order in y; (b) a reaction that is second order in NO and first order in Br₂. State the overall order of each.', sol: '<p>(a) Rate = k[x]^(3/2)[y]⁰ = k[x]^(3/2). Overall order = 3/2.</p><p>(b) Rate = k[NO]²[Br₂]. Overall order = 2 + 1 = 3.</p>' },
      { t: 'SA', m: 2, topic: 'ratelaw', q: 'For x + y + z → products, Rate = k[x]^(3/2)[y]^(1/2). What is the overall order, and the order with respect to z?', sol: '<p>Overall order = 3/2 + 1/2 = <b>2</b>.</p><p>z does not appear in the rate law, so the order with respect to z is <b>zero</b>: changing [z] does not change the rate (z takes part only after the rate-determining step).</p>' },
      { t: 'SA', m: 2, topic: 'pseudo', q: 'What is a pseudo first order reaction? Give an example.', sol: '<p>A second (or higher) order reaction that behaves like a first order reaction because one of the reactants is present in large excess, so its concentration stays practically constant.</p><p>Example: acid hydrolysis of methyl acetate, CH₃COOCH₃ + H₂O → CH₃COOH + CH₃OH (H⁺). Rate = k[CH₃COOCH₃][H₂O]; water is in large excess, so Rate = k′[CH₃COOCH₃] with k′ = k[H₂O].</p>' },
      { t: 'SA', m: 2, topic: 'half', q: 'The rate constant of a first order reaction is 1.54 × 10⁻³ s⁻¹. Calculate its half-life.', sol: '<p>$t_{1/2} = \\frac{0.693}{k}$</p><p>$= \\frac{0.693}{1.54\\times10^{-3}}$</p><p>$= 450$ s (7.5 min).</p>' },
      { t: 'SA', m: 2, topic: 'arrhenius', q: 'Write the Arrhenius equation and explain the terms in it.', sol: '<p>$k = Ae^{-E_a/RT}$</p><p>k: rate constant; A: frequency factor (pre-exponential factor), related to the frequency of collisions, with the same unit as k; Ea: activation energy (J mol⁻¹), the minimum energy molecules need to react; R: gas constant, 8.314 J K⁻¹ mol⁻¹; T: absolute temperature (K). The term e^(−Ea/RT) is the fraction of molecules with energy ≥ Ea.</p>' },
      { t: 'SA', m: 3, topic: 'zero', q: 'Derive the integrated rate law for a zero order reaction A → products. Draw the graph that it predicts.', sol: '<p>For zero order: $-\\frac{d[A]}{dt} = k[A]^0 = k$, so $-d[A] = k\\,dt$.</p><p>Integrating between [A]₀ at t = 0 and [A] at time t: $-\\int_{[A]_0}^{[A]}d[A] = k\\int_0^t dt$, giving $[A]_0 - [A] = kt$, so $k = \\frac{[A]_0 - [A]}{t}$.</p><p>Graph: [A] = −kt + [A]₀, so [A] against t is a straight line with slope −k and intercept [A]₀ (draw a falling straight line meeting the time axis at [A]₀/k).</p>' },
      { t: 'SA', m: 3, topic: 'half', q: 'Define half-life. Show that the half-life of a first order reaction is independent of the initial concentration.', sol: '<p>Half-life is the time taken for the concentration of a reactant to fall to half of its initial value.</p><p>First order: $k = \\frac{2.303}{t}\\log\\frac{[A]_0}{[A]}$. At t = t½, [A] = [A]₀/2:</p><p>$k = \\frac{2.303}{t_{1/2}}\\log 2 = \\frac{2.303\\times0.3010}{t_{1/2}}$, so $t_{1/2} = \\frac{0.693}{k}$.</p><p>The expression contains only the constant k and no concentration term, so t½ of a first order reaction is independent of the initial concentration.</p>' },
      { t: 'SA', m: 3, topic: 'molec', q: 'What is an elementary reaction? Give any four differences between order and molecularity.', sol: '<p>Each single step in a reaction mechanism is called an elementary reaction.</p><ol><li>Order is the sum of the powers of the concentration terms in the experimental rate law; molecularity is the number of reactant species in an elementary step.</li><li>Order is found by experiment; molecularity is a theoretical count.</li><li>Order can be zero, a whole number or a fraction; molecularity is always a whole number (1, 2 or 3), never zero.</li><li>Order applies to the overall reaction; molecularity applies to each elementary step.</li></ol>' },
      { t: 'SA', m: 3, topic: 'first', q: 'The decomposition of Cl₂O₇ at 500 K in the gas phase is first order. After 1 minute at 500 K, the pressure of Cl₂O₇ falls from 0.08 atm to 0.04 atm. Calculate the rate constant in s⁻¹.', sol: '<p>$k = \\frac{2.303}{t}\\log\\frac{P_0}{P}$, with t = 1 min = 60 s.</p><p>$k = \\frac{2.303}{60}\\log\\frac{0.08}{0.04} = \\frac{2.303\\times0.3010}{60}$</p><p>$k = 1.155\\times10^{-2}$ s⁻¹. (The pressure halved in 60 s, so t½ = 60 s and k = 0.693/60 gives the same answer.)</p>' },
      { t: 'SA', m: 3, topic: 'first', q: 'A first order reaction is 40% complete in 50 minutes. Calculate the rate constant and the time taken for 80% completion.', sol: '<p>a = 100, a − x = 60: $k = \\frac{2.303}{50}\\log\\frac{100}{60} = \\frac{2.303\\times0.2218}{50} = 1.022\\times10^{-2}$ min⁻¹.</p><p>For 80% completion, a − x = 20: $t = \\frac{2.303}{1.022\\times10^{-2}}\\log\\frac{100}{20} = \\frac{2.303\\times0.6990}{1.022\\times10^{-2}}$</p><p>t = 157.5 min.</p>' },
      { t: 'SA', m: 3, topic: 'catalyst', q: 'Explain the effect of a catalyst on the rate of a reaction with an example. Draw the energy profile diagram.', sol: '<p>A catalyst increases the rate of a reaction without being consumed. It provides an alternative path with a lower activation energy, so a larger fraction of molecules have energy ≥ Ea at the same temperature and the rate increases.</p><p>Example: oxidation of oxalic acid by acidified KMnO₄ is slow; adding MnSO₄ (Mn²⁺) makes the pink colour disappear much faster.</p><p>Diagram: potential energy against reaction coordinate with the same reactant and product levels, a high hump (Ea, uncatalysed) and a lower hump (Ea′, catalysed); ΔH is the same for both, so the catalyst does not change ΔH or the equilibrium constant.</p>' },
      { t: 'SA', m: 5, topic: 'first', q: '(a) Derive the integrated rate equation for a first order reaction and describe its graphical representation. (b) The half-life of SO₂Cl₂ → SO₂ + Cl₂ (first order) is 8.0 minutes. How long will it take for its concentration to fall to 1% of the initial value?', sol: '<p><b>(a)</b> For A → products, $-\\frac{d[A]}{dt} = k[A]$, so $-\\frac{d[A]}{[A]} = k\\,dt$.</p><p>Integrating from [A]₀ (t = 0) to [A] (time t): $-\\int_{[A]_0}^{[A]}\\frac{d[A]}{[A]} = k\\int_0^t dt$, so $\\ln[A]_0 - \\ln[A] = kt$.</p><p>$\\ln\\frac{[A]_0}{[A]} = kt$, and $k = \\frac{2.303}{t}\\log\\frac{[A]_0}{[A]}$.</p><p>Graph: $\\ln[A] = \\ln[A]_0 - kt$ (y = c + mx), so ln[A] against t is a straight line of slope −k and intercept ln[A]₀; [A] itself falls exponentially, [A] = [A]₀e^(−kt).</p><p><b>(b)</b> $k = \\frac{0.693}{8.0} = 0.0866$ min⁻¹.</p><p>$t = \\frac{2.303}{k}\\log\\frac{100}{1} = \\frac{2.303\\times2}{0.0866} = 53.2$ min.</p>' },
      { t: 'SA', m: 5, topic: 'collision', q: 'Explain the collision theory of bimolecular reactions. How does it account for the effect of temperature on the rate?', sol: '<p>Collision theory (Trautz and Lewis) is based on the kinetic theory of gases: molecules must collide to react.</p><ol><li><b>Collision rate</b>: for A₂ + B₂ → 2AB, the number of collisions per second is Z[A₂][B₂], where Z is a constant related to collision frequency.</li><li><b>Energy factor</b>: at 298 K and 1 atm a molecule has about 10⁹ collisions per second; if all were effective, reactions would be over in 10⁻⁹ s. Only collisions with energy at least equal to the activation energy Ea react. The fraction of such collisions is $f = e^{-E_a/RT}$.</li><li><b>Orientation factor</b>: even energetic molecules must collide with the proper orientation (draw side-on A₂ and B₂ leading to the activated complex, and an end-on collision that gives no reaction). The fraction with proper orientation is the steric factor p.</li><li>Rate = p × f × collision rate = $pZe^{-E_a/RT}[A_2][B_2]$. Comparing with Rate = k[A₂][B₂]: $k = pZe^{-E_a/RT}$.</li><li><b>Temperature</b>: a rise in temperature hardly changes Z, but it greatly increases e^(−Ea/RT), the fraction of molecules with energy ≥ Ea. For Ea = 100 kJ mol⁻¹, going from 300 K to 310 K increases this fraction about 3.6 times, so the rate rises steeply.</li></ol>' },
      { t: 'SA', m: 5, topic: 'arrhenius', q: '(a) Write the Arrhenius equation and show how the activation energy can be found graphically. (b) The rate constant of a reaction is 0.02 s⁻¹ at 200 K and 0.04 s⁻¹ at 400 K. Calculate the activation energy. (R = 8.314 J K⁻¹ mol⁻¹)', sol: '<p><b>(a)</b> $k = Ae^{-E_a/RT}$, where A is the frequency factor, Ea the activation energy, R the gas constant and T the absolute temperature.</p><p>Taking logs: $\\ln k = \\ln A - \\frac{E_a}{R}\\cdot\\frac{1}{T}$. Measure k at several temperatures and plot ln k against 1/T: a straight line with slope −Ea/R and intercept ln A. Then Ea = −R × slope (or Ea = −2.303R × slope for a log k plot).</p><p><b>(b)</b> $\\log\\frac{k_2}{k_1} = \\frac{E_a}{2.303R}\\left(\\frac{T_2 - T_1}{T_1T_2}\\right)$</p><p>$\\log\\frac{0.04}{0.02} = \\frac{E_a}{2.303\\times8.314}\\times\\frac{400 - 200}{200\\times400}$</p><p>$0.3010 = \\frac{E_a}{19.147}\\times2.5\\times10^{-3}$</p><p>$E_a = 2305$ J mol⁻¹ = 2.305 kJ mol⁻¹.</p>' },
      { t: 'SA', m: 5, topic: 'factors', q: 'Explain any five factors that affect the rate of a chemical reaction, with an example for each.', sol: '<ol><li><b>Nature of the reactant</b>: bond energies differ, so rates differ. Oxalate ions are oxidised by KMnO₄ only on warming to about 60 °C, while Fe²⁺ ions are oxidised by KMnO₄ rapidly at room temperature.</li><li><b>State of the reactant</b>: gas-phase and solution reactions are faster than solid-solid ones. Aqueous lead nitrate and potassium iodide give yellow PbI₂ at once; the solids react slowly.</li><li><b>Concentration</b>: more particles per unit volume give more collisions. In the thiosulphate-HCl reaction, the cross disappears faster in more concentrated thiosulphate (1/t rises with concentration).</li><li><b>Surface area</b>: powdered CaCO₃ reacts with dilute HCl faster than marble chips of the same mass, because more surface is exposed.</li><li><b>Temperature</b>: the rate of many reactions roughly doubles for a 10 °C rise, because the fraction of molecules with energy ≥ Ea (e^(−Ea/RT)) increases sharply.</li><li><b>Catalyst</b>: provides a path of lower Ea. MnSO₄ speeds up the decolourisation of KMnO₄ by oxalic acid.</li></ol>' },
      { t: 'SA', m: 5, topic: 'ratelaw', q: 'For 2NO(g) + Cl₂(g) → 2NOCl(g), the initial rates are: (1) [NO] = 0.010 M, [Cl₂] = 0.010 M, rate 1.2 × 10⁻⁴ M s⁻¹; (2) [NO] = 0.020 M, [Cl₂] = 0.010 M, rate 4.8 × 10⁻⁴ M s⁻¹; (3) [NO] = 0.020 M, [Cl₂] = 0.020 M, rate 9.6 × 10⁻⁴ M s⁻¹. Find (i) the order with respect to each reactant, (ii) the rate law, (iii) the overall order, (iv) the rate constant with its unit and (v) the rate when [NO] = [Cl₂] = 0.030 M.', sol: '<p>Let Rate = k[NO]ᵐ[Cl₂]ⁿ.</p><p>(i) Experiments 1 and 2: [NO] doubles at constant [Cl₂]; rate ratio = 4.8/1.2 = 4 = 2ᵐ, so m = 2. Experiments 2 and 3: [Cl₂] doubles at constant [NO]; rate ratio = 9.6/4.8 = 2 = 2ⁿ, so n = 1.</p><p>(ii) Rate = k[NO]²[Cl₂].</p><p>(iii) Overall order = 2 + 1 = 3.</p><p>(iv) From experiment 1: $k = \\frac{1.2\\times10^{-4}}{(0.010)^2\\times0.010} = 120$ L² mol⁻² s⁻¹.</p><p>(v) Rate = 120 × (0.030)² × 0.030 = 120 × 2.7 × 10⁻⁵ = 3.24 × 10⁻³ M s⁻¹.</p>' }
    ],
    cards: [
      ['Chemical kinetics', 'The study of the rate and mechanism of chemical reactions under given conditions.'],
      ['Rate of aA + bB → cC + dD', '$-\\frac{1}{a}\\frac{d[A]}{dt} = -\\frac{1}{b}\\frac{d[B]}{dt} = \\frac{1}{c}\\frac{d[C]}{dt} = \\frac{1}{d}\\frac{d[D]}{dt}$, mol L⁻¹ s⁻¹'],
      ['Average and instantaneous rate', 'Average: slope of a chord, −Δ[R]/Δt. Instantaneous: minus the slope of the tangent, −d[R]/dt.'],
      ['Rate law', 'Rate = k[A]ᵐ[B]ⁿ, with m and n found by experiment, not from the coefficients.'],
      ['Order of a reaction', 'Sum of the powers in the experimental rate law; can be zero, whole or fractional.'],
      ['Unit of k for order n', '(mol L⁻¹)¹⁻ⁿ s⁻¹: zero mol L⁻¹ s⁻¹; first s⁻¹; second L mol⁻¹ s⁻¹.'],
      ['Molecularity', 'Number of reactant species in an elementary step: 1, 2 or 3, never zero or a fraction.'],
      ['Rate-determining step', 'The slowest step; e.g. H₂O₂ + I⁻ → H₂O + IO⁻ gives Rate = k[H₂O₂][I⁻].'],
      ['First order integrated law', '$k = \\frac{2.303}{t}\\log\\frac{[A]_0}{[A]}$; ln[A] against t linear, slope −k.'],
      ['First order half-life', '$t_{1/2} = \\frac{0.693}{k}$, independent of [A]₀.'],
      ['Zero order integrated law', '$k = \\frac{[A]_0 - [A]}{t}$; [A] against t linear, slope −k.'],
      ['Zero order half-life', '$t_{1/2} = \\frac{[A]_0}{2k}$, proportional to [A]₀.'],
      ['Zero order examples', 'H₂ + Cl₂ in light; N₂O on hot Pt; iodination of acetone (zero order in I₂).'],
      ['First order examples', 'N₂O₅, SO₂Cl₂, aqueous H₂O₂ decomposition; cyclopropane to propene; radioactive decay.'],
      ['Pseudo first order', 'Ester hydrolysis in excess water: Rate = k′[ester], k′ = k[H₂O]; molecularity still 2.'],
      ['99.9% completion (first order)', 'About 10 half-lives: t = 6.909/k.'],
      ['Collision theory', 'k = pZe^(−Ea/RT): collision frequency Z, energy factor e^(−Ea/RT), steric factor p.'],
      ['Activation energy', 'The minimum energy colliding molecules must have to react; the height of the barrier.'],
      ['Arrhenius equation', '$k = Ae^{-E_a/RT}$; ln k against 1/T has slope −Ea/R, intercept ln A.'],
      ['Two-temperature Arrhenius', '$\\log\\frac{k_2}{k_1} = \\frac{E_a}{2.303R}\\left(\\frac{T_2 - T_1}{T_1T_2}\\right)$'],
      ['Backward activation energy', 'Ea(b) = Ea(f) − ΔH; for ΔH = −x and Ea(f) = y, Ea(b) = x + y.'],
      ['Effect of a catalyst', 'Lowers Ea by an alternative path; ΔH, K and yield unchanged; forward and backward both faster.'],
      ['Factors affecting rate', 'Nature and state of reactant, concentration, surface area, temperature, catalyst.'],
      ['10 °C rule', 'Rate of many reactions roughly doubles for a 10 °C rise (Ea about 53 kJ mol⁻¹ near 300 K).']
    ],
    exam: {
      intro: 'Chemical Kinetics is a scoring unit because almost everything in it is either a definition, a short derivation or a formula-based numerical. Expect a one-mark question or two (units of k, half-life, catalyst, Arrhenius slope), a 2 or 3 mark definition or derivation, and often a numerical in Part III or Part IV. The two integrated rate laws and the half-life derivation are the most-asked derivations; first order and Arrhenius problems are the most-asked numericals.',
      steps: [
        'For every numerical, write the formula first in symbols, then substitute with units, then give the answer with its unit: most of the marks are for the formula and the substitution.',
        'For the first order derivation, keep the six steps in order: rate law, separate variables, integrate with limits, ln form, 2.303 log form, graph. Practise it until it takes under five minutes.',
        'For initial-rate tables, always compare two experiments in which only one concentration changes, and write “rate ratio = (concentration ratio)ᵐ”.',
        'For Arrhenius problems, convert °C to K, keep Ea in J mol⁻¹ with R = 8.314 J K⁻¹ mol⁻¹, and check that a temperature rise gives k₂ larger than k₁.',
        'For theory answers (collision theory, factors, catalyst), draw the figure: orientation diagram, energy profile, or the CO₂-loss graph. A neat labelled diagram earns marks quickly.'
      ],
      present: [
        'Head each long answer clearly: Derivation, Graph, Result. Box the final expression (for example $k = \\frac{2.303}{t}\\log\\frac{[A]_0}{[A]}$).',
        'In energy profile diagrams, label both axes (potential energy, reaction coordinate), the activated complex, Ea and ΔH with double-headed arrows.',
        'Write log tables values to four decimal places (log 2 = 0.3010, log 5 = 0.6990) and show them in the working.',
        'Give the unit of k in every numerical answer; it also shows the examiner you know the order.'
      ],
      traps: [
        'Using the coefficients of an overall equation as orders.',
        'Taking (a − x) as the amount reacted instead of the amount left.',
        'Using t½ = 0.693/k for a zero order reaction, or saying every half-life is independent of [A]₀.',
        'Forgetting 2.303 when switching from ln to log, or using °C in the Arrhenius equation.',
        'Saying a catalyst changes ΔH, the equilibrium constant or the yield.'
      ],
      plan: [
        ['Week 1', 'Rate, rate expressions for each species, rate law, order, units of k and the initial-rate method. Work the rate law calculator daily.'],
        ['Week 2', 'Molecularity and the rate-determining step; derive the first order and zero order integrated laws and both half-life results three times each.'],
        ['Week 3', 'Collision theory and the Arrhenius equation with the energy profile and the ln k against 1/T plot; ten Arrhenius numericals from the calculator.'],
        ['Before the exam', 'Factors and catalyst with the book activities, the order and molecularity table, then all practice questions, the memory cards and the formula sheet in one sitting.']
      ]
    }
  };
})();
