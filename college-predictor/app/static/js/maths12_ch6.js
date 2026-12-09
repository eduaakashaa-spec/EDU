/* Maths Studio (Class 12): Chapter 6, Application of Derivatives. Content and labs; the page engine is maths12_core.js. */
(function () {
  'use strict';
  var H = window.M12H, S = H.S;
  var NAVY = '#0e3a8a', OR = '#ff6b0a', INK = '#14213d', GREY = '#5b6785', GREEN = '#1f8b5c', RED = '#c23a3a', VIO = '#6d28d9';
  /* a number for TeX (plain hyphen minus, no −0) */
  function tn(x, d) { if (!isFinite(x)) return '\\text{not defined}'; var v = +(+x).toFixed(d == null ? 2 : d); if (v === 0) v = 0; return String(v); }
  /* a number in brackets when negative, for substitution lines */
  function tb(x, d) { var s = tn(x, d); return s.charAt(0) === '-' ? '(' + s + ')' : s; }
  function out(id, lines) { var o = H.$('#' + id); if (o) o.innerHTML = lines.join('<br>'); }
  var SIM = {};
  /* ---- Lab 1: related rates ---- */
  SIM.rates = {
    html: function () {
      var L = { circle: ['radius $r$ (cm)', 'rate $dr/dt$ (cm/s)'], sphere: ['radius $r$ (cm)', 'rate $dr/dt$ (cm/s)'], ladder: ['foot from wall $x$ (m)', 'rate $dx/dt$ (m/s)'], cone: ['depth $h$ (cm)', 'rate $dV/dt$ (cm³/s)'] }[S.rmode] || ['size', 'rate'];
      return '<div class="oc-ctl">' + H.pills('rmode', [['circle', 'Expanding circle'], ['sphere', 'Expanding sphere'], ['ladder', 'Sliding ladder'], ['cone', 'Water in a cone']]) + '</div>' +
        H.slider('rsz', L[0], 1, 12, 0.5) + H.slider('rrt', L[1], 0.5, 5, 0.5) + H.canvas('rates-cv', 250) + '<div class="oc-out" id="rates-out"></div>';
    },
    update: function () {
      var C = H.ctx2d('rates-cv'); if (!C) return; var g = C.g, w = C.w, h = C.h, m = S.rmode, z = Math.max(1, Math.min(12, +S.rsz || 1)), k = Math.max(0.5, +S.rrt || 0.5), L = [], R, cx = w / 2, cy = h / 2, sc;
      if (m === 'circle' || m === 'sphere') {
        R = (0.2 + 0.8 * z / 12) * (Math.min(w, h) / 2 - 34);
        g.fillStyle = 'rgba(14,58,138,.10)'; g.beginPath(); g.arc(cx, cy, R, 0, 7); g.fill();
        g.strokeStyle = NAVY; g.lineWidth = 2.2; g.beginPath(); g.arc(cx, cy, R, 0, 7); g.stroke();
        g.strokeStyle = OR; g.lineWidth = 1.2; g.setLineDash([5, 4]); g.beginPath(); g.arc(cx, cy, R + 4 + 2 * k, 0, 7); g.stroke(); g.setLineDash([]);
        if (m === 'sphere') { g.strokeStyle = GREY; g.lineWidth = 1; g.beginPath(); g.ellipse(cx, cy, R, R * 0.3, 0, 0, 7); g.stroke(); }
        H.line(g, cx, cy, cx + R, cy, INK, 1.5); H.dot(g, cx, cy, INK, 3);
        H.labIn(g, 'r = ' + H.fx(z, 1) + ' cm', cx, cy + R + 4 + 2 * k + 16, INK, 'center', 'bold 12px sans-serif', w);
        H.labIn(g, 'growing at ' + H.fx(k, 1) + ' cm/s', w - 8, 16, OR, 'right', 'bold 12px sans-serif', w);
        if (m === 'circle') {
          L.push(H.rich('<b>Formula.</b> $A = \\pi r^2$, so ') + H.tex('\\dfrac{dA}{dt} = 2\\pi r\\,\\dfrac{dr}{dt}'));
          L.push(H.rich('<b>Substitute</b> $r = ' + tn(z, 1) + '$, $\\dfrac{dr}{dt} = ' + tn(k, 1) + '$: ') + H.tex('\\dfrac{dA}{dt} = 2\\pi(' + tn(z, 1) + ')(' + tn(k, 1) + ') = ' + tn(2 * z * k, 2) + '\\pi'));
          L.push(H.rich('<b>Result.</b> The area grows at about $' + tn(2 * Math.PI * z * k, 2) + '$ cm²/s. The circumference grows at $2\\pi(' + tn(k, 1) + ') = ' + tn(2 * k, 1) + '\\pi$ cm/s, whatever the radius.'));
        } else {
          L.push(H.rich('<b>Formula.</b> $V = \\dfrac{4}{3}\\pi r^3$, so ') + H.tex('\\dfrac{dV}{dt} = 4\\pi r^2\\,\\dfrac{dr}{dt}'));
          L.push(H.rich('<b>Substitute</b> $r = ' + tn(z, 1) + '$, $\\dfrac{dr}{dt} = ' + tn(k, 1) + '$: ') + H.tex('\\dfrac{dV}{dt} = 4\\pi(' + tn(z, 1) + ')^2(' + tn(k, 1) + ') = ' + tn(4 * z * z * k, 2) + '\\pi'));
          L.push(H.rich('<b>Result.</b> The volume grows at about $' + tn(4 * Math.PI * z * z * k, 1) + '$ cm³/s. The surface area grows at $8\\pi r\\,\\dfrac{dr}{dt} = ' + tn(8 * z * k, 2) + '\\pi$ cm²/s.'));
        }
      } else if (m === 'ladder') {
        var x = z, y = Math.sqrt(Math.max(0, 169 - x * x)), gy = h - 28, x0 = 44; sc = Math.min((w - x0 - 30) / 13, (h - 50) / 13);
        H.line(g, x0, 10, x0, gy, INK, 3); H.line(g, x0 - 10, gy, w - 8, gy, INK, 3);
        H.line(g, x0 + x * sc, gy, x0, gy - y * sc, OR, 4);
        H.dot(g, x0 + x * sc, gy, NAVY, 5); H.dot(g, x0, gy - y * sc, NAVY, 5);
        H.arrow(g, x0 + x * sc + 8, gy - 10, x0 + x * sc + 8 + 8 * k, gy - 10, GREEN, 2);
        H.arrow(g, x0 + 12, gy - y * sc, x0 + 12, gy - y * sc + 8 + 6 * k * x / Math.max(y, 1), RED, 2);
        H.labIn(g, 'x = ' + H.fx(x, 1) + ' m', x0 + x * sc / 2, gy + 18, INK, 'center', 'bold 12px sans-serif', w);
        H.labIn(g, 'y = ' + H.fx(y, 2) + ' m', x0 - 4, Math.max(22, gy - y * sc - 8), INK, 'left', 'bold 12px sans-serif', w);
        H.labIn(g, 'ladder 13 m', x0 + x * sc / 2 + 12, gy - y * sc / 2 - 6, OR, 'left', 'bold 12px sans-serif', w);
        var dy = -x * k / y;
        L.push(H.rich('<b>Formula.</b> $x^2 + y^2 = 13^2$, so ') + H.tex('2x\\,\\dfrac{dx}{dt} + 2y\\,\\dfrac{dy}{dt} = 0'));
        L.push(H.rich('<b>Find $y$.</b> ') + H.tex('y = \\sqrt{169 - ' + tn(x * x, 2) + '} = ' + tn(y, 3)));
        L.push(H.rich('<b>Substitute.</b> ') + H.tex('\\dfrac{dy}{dt} = -\\dfrac{x}{y}\\cdot\\dfrac{dx}{dt} = -\\dfrac{' + tn(x, 1) + '}{' + tn(y, 3) + '}\\times ' + tn(k, 1) + ' = ' + tn(dy, 3)));
        L.push(H.rich('<b>Result.</b> The top slides down at about $' + tn(-dy, 3) + '$ m/s. The nearer the top is to the ground, the faster it falls.'));
      } else {
        var hh = z, ay = h - 16, ty = 18; sc = Math.min((ay - ty) / 12, (w / 2 - 24) / 6);
        var wy = ay - hh * sc, wr = hh / 2 * sc;
        g.fillStyle = 'rgba(14,58,138,.22)'; g.beginPath(); g.moveTo(cx, ay); g.lineTo(cx - wr, wy); g.lineTo(cx + wr, wy); g.closePath(); g.fill();
        H.line(g, cx, ay, cx - 6 * sc, ay - 12 * sc, INK, 2.2); H.line(g, cx, ay, cx + 6 * sc, ay - 12 * sc, INK, 2.2);
        g.strokeStyle = INK; g.lineWidth = 1.5; g.beginPath(); g.ellipse(cx, ay - 12 * sc, 6 * sc, 5, 0, 0, 7); g.stroke();
        H.line(g, cx - wr, wy, cx + wr, wy, NAVY, 2);
        H.line(g, cx, ay, cx, wy, GREY, 1, [4, 3]);
        H.labIn(g, 'h = ' + H.fx(hh, 1) + ' cm', cx + wr + 8, wy + 4, NAVY, 'left', 'bold 12px sans-serif', w);
        H.labIn(g, 'cone: height 12 cm, top radius 6 cm', 8, 14, GREY, 'left', '11px sans-serif', w);
        var dh = 4 * k / (Math.PI * hh * hh);
        L.push(H.rich('<b>Formula.</b> $r = \\dfrac{h}{2}$, so $V = \\dfrac{\\pi h^3}{12}$ and ') + H.tex('\\dfrac{dV}{dt} = \\dfrac{\\pi h^2}{4}\\cdot\\dfrac{dh}{dt}'));
        L.push(H.rich('<b>Substitute</b> $h = ' + tn(hh, 1) + '$, $\\dfrac{dV}{dt} = ' + tn(k, 1) + '$: ') + H.tex('\\dfrac{dh}{dt} = \\dfrac{4 \\times ' + tn(k, 1) + '}{\\pi(' + tn(hh, 1) + ')^2} = \\dfrac{' + tn(4 * k, 1) + '}{' + tn(hh * hh, 2) + '\\pi}'));
        L.push(H.rich('<b>Result.</b> The level rises at about $' + tn(dh, 4) + '$ cm/s. The same inflow raises the level more slowly when the water is deeper, because the surface is wider.'));
      }
      out('rates-out', L);
    }
  };
  /* ---- Lab 2: increasing and decreasing intervals of a cubic ---- */
  function term(c, v) { if (!c) return ''; var a = Math.abs(c); return (c < 0 ? ' - ' : ' + ') + (a === 1 && v ? '' : tn(a, 2)) + v; }
  SIM.incdec = {
    html: function () { return H.slider('ia', 'coefficient $a$', -4, 4, 0.5) + H.slider('ib', 'coefficient $b$', -6, 6, 0.5) + H.canvas('incdec-cv', 350) + '<div class="oc-out" id="incdec-out"></div>'; },
    update: function () {
      var C = H.ctx2d('incdec-cv'); if (!C) return; var g = C.g, w = C.w, a = +S.ia || 0, b = +S.ib || 0, L = [];
      var f = function (x) { return x * x * x + a * x * x + b * x; }, d = function (x) { return 3 * x * x + 2 * a * x + b; };
      var ax = H.axes({ g: g, w: w, h: C.h - 62 }, { xmin: -4, xmax: 4, ymin: -15, ymax: 15, xl: 'x', yl: 'y' });
      var D = 4 * a * a - 12 * b, q = a * a - 3 * b, x1 = null, x2 = null;
      if (q > 1e-9) { x1 = (-a - Math.sqrt(q)) / 3; x2 = (-a + Math.sqrt(q)) / 3; }
      var cuts = [-4].concat(x1 === null ? [] : [x1, x2].filter(function (v) { return v > -4 && v < 4; })).concat([4]), i;
      for (i = 0; i < cuts.length - 1; i++) { var mid = (cuts[i] + cuts[i + 1]) / 2, up = d(mid) > 0; H.curve(C, ax, f, up ? GREEN : RED, 2.6, cuts[i], cuts[i + 1]); }
      H.curve(C, ax, d, VIO, 1.3);
      /* sign chart of f′ under the graph */
      var sy = C.h - 26;
      H.labIn(g, 'Sign of f ′(x)', ax.l, sy - 22, INK, 'left', 'bold 11px sans-serif', w);
      H.labIn(g, 'f: green rising, red falling · violet: f ′', ax.r, sy - 22, GREY, 'right', '11px sans-serif', w);
      for (i = 0; i < cuts.length - 1; i++) {
        var xa = ax.X(cuts[i]), xb = ax.X(cuts[i + 1]), pos = d((cuts[i] + cuts[i + 1]) / 2) > 0;
        H.line(g, xa, sy, xb, sy, pos ? GREEN : RED, 5);
        if (xb - xa > 26) H.lab(g, pos ? '+' : '−', (xa + xb) / 2, sy - 7, pos ? GREEN : RED, 'center', 'bold 15px sans-serif');
        if (xb - xa > 70) H.lab(g, pos ? 'increasing' : 'decreasing', (xa + xb) / 2, sy + 17, pos ? GREEN : RED, 'center', '11px sans-serif');
      }
      [x1, x2].forEach(function (r) {
        if (r === null || r <= -4 || r >= 4) return;
        H.line(g, ax.X(r), ax.t, ax.X(r), ax.b, GREY, 1, [4, 4]); H.dot(g, ax.X(r), sy, INK, 4); H.dot(g, ax.X(r), ax.Y(Math.max(-15, Math.min(15, f(r)))), INK, 4);
      });
      if (x1 === null && Math.abs(q) <= 1e-9) H.dot(g, ax.X(-a / 3), sy, INK, 4);
      L.push(H.rich('<b>Function.</b> ') + H.tex('f(x) = x^3' + term(a, 'x^2') + term(b, 'x')));
      L.push(H.rich('<b>Differentiate.</b> ') + H.tex('f\'(x) = 3x^2' + term(2 * a, 'x') + term(b, '')));
      L.push(H.rich('<b>Discriminant of $f\'$.</b> ') + H.tex('D = (' + tn(2 * a, 2) + ')^2 - 4(3)(' + tn(b, 2) + ') = ' + tn(D, 2)));
      if (q > 1e-9) {
        L.push(H.rich('<b>Critical points.</b> ') + H.tex('x = \\dfrac{' + tn(-2 * a, 2) + ' \\pm \\sqrt{' + tn(D, 2) + '}}{6}') + H.rich(', so $x_1 = ' + tn(x1, 3) + '$ and $x_2 = ' + tn(x2, 3) + '$.'));
        L.push(H.rich('<b>Result.</b> $f\'(x) > 0$ outside the roots and $f\'(x) < 0$ between them. $f$ is strictly increasing on $(-\\infty, ' + tn(x1, 3) + ')$ and $(' + tn(x2, 3) + ', \\infty)$, and strictly decreasing on $(' + tn(x1, 3) + ', ' + tn(x2, 3) + ')$.'));
      } else if (Math.abs(q) <= 1e-9) {
        L.push(H.rich('<b>Result.</b> $D = 0$, so $f\'(x) = ' + (a === 0 ? '3x^2' : '3\\left(x ' + (a < 0 ? '-' : '+') + ' ' + tn(Math.abs(a) / 3, 3) + '\\right)^2') + ' \\ge 0$. It is zero only at $x = ' + tn(-a / 3, 3) + '$ and does not change sign, so $f$ is increasing on $\\mathbb{R}$ with no maximum or minimum.'));
      } else {
        L.push(H.rich('<b>Result.</b> $D < 0$ and the coefficient of $x^2$ is positive, so $f\'(x) > 0$ for every $x$. $f$ is strictly increasing on $\\mathbb{R}$. There is no decreasing interval.'));
      }
      out('incdec-out', L);
    }
  };
  /* ---- Lab 3: first and second derivative tests ---- */
  var TF = {
    c: { lab: '$x^3 - 3x$', t: 'x^3 - 3x', t1: '3x^2 - 3', t2: '6x', f: function (x) { return x * x * x - 3 * x; }, d1: function (x) { return 3 * x * x - 3; }, d2: function (x) { return 6 * x; }, crit: [-1, 1], win: [-3, 3, -6, 6] },
    q: { lab: '$x^4 - 2x^2$', t: 'x^4 - 2x^2', t1: '4x^3 - 4x', t2: '12x^2 - 4', f: function (x) { return x * x * x * x - 2 * x * x; }, d1: function (x) { return 4 * x * x * x - 4 * x; }, d2: function (x) { return 12 * x * x - 4; }, crit: [-1, 0, 1], win: [-2.2, 2.2, -2, 4] },
    f: { lab: '$\\frac{1}{4}x^4 - x^3$', t: '\\dfrac{x^4}{4} - x^3', t1: 'x^3 - 3x^2', t2: '3x^2 - 6x', f: function (x) { return x * x * x * x / 4 - x * x * x; }, d1: function (x) { return x * x * x - 3 * x * x; }, d2: function (x) { return 3 * x * x - 6 * x; }, crit: [0, 3], win: [-2, 4.5, -8, 8] },
    r: { lab: '$x + \\frac{1}{x}$', t: 'x + \\dfrac{1}{x}', t1: '1 - \\dfrac{1}{x^2}', t2: '\\dfrac{2}{x^3}', f: function (x) { return x + 1 / x; }, d1: function (x) { return 1 - 1 / (x * x); }, d2: function (x) { return 2 / (x * x * x); }, crit: [-1, 1], win: [-4, 4, -6, 6], hole: true }
  };
  var testsAx = null;
  function sgn(v) { return v > 1e-9 ? '+' : v < -1e-9 ? '−' : '0'; }
  SIM.tests = {
    html: function () {
      var P = TF[S.tf] || TF.c;
      return '<div class="oc-ctl">' + H.pills('tf', [['c', TF.c.lab], ['q', TF.q.lab], ['f', TF.f.lab], ['r', TF.r.lab]]) + '</div>' +
        H.slider('tx', 'point $x$ (or drag on the graph)', P.win[0], P.win[1], 0.05) + H.canvas('tests-cv', 300) + '<div class="oc-out" id="tests-out"></div>';
    },
    update: function () {
      var C = H.ctx2d('tests-cv'); if (!C) return; var g = C.g, w = C.w, P = TF[S.tf] || TF.c, W = P.win, L = [];
      var p = Math.max(W[0], Math.min(W[1], +S.tx || 0)), ok = !(P.hole && Math.abs(p) < 0.04);
      var ax = H.axes(C, { xmin: W[0], xmax: W[1], ymin: W[2], ymax: W[3], xl: 'x', yl: 'y' }); testsAx = ax;
      if (P.hole) { H.curve(C, ax, P.f, NAVY, 2.4, W[0], -0.02); H.curve(C, ax, P.f, NAVY, 2.4, 0.02, W[1]); } else H.curve(C, ax, P.f, NAVY, 2.4);
      P.crit.forEach(function (c) { var l = P.d1(c - 0.1), r = P.d1(c + 0.1), col = l > 0 && r < 0 ? RED : l < 0 && r > 0 ? GREEN : VIO; H.dot(g, ax.X(c), ax.Y(P.f(c)), col, 5); });
      if (ok) {
        var fp = P.f(p), m = P.d1(p), tl = function (x) { return fp + m * (x - p); }, sp = (W[1] - W[0]) / 6;
        H.curve(C, ax, tl, OR, 1.8, p - sp, p + sp);
        if (fp >= W[2] && fp <= W[3]) H.dot(g, ax.X(p), ax.Y(fp), OR, 5);
        H.line(g, ax.X(p), ax.t, ax.X(p), ax.b, OR, 1, [3, 4]);
      }
      H.drag('tests-cv', function (mx) {
        var A = testsAx; if (!A) return; var o = A.o, x = o.xmin + (mx - A.l) / (A.r - A.l) * (o.xmax - o.xmin);
        x = Math.round(Math.max(o.xmin, Math.min(o.xmax, x)) * 20) / 20; S.tx = x;
        var inp = H.$('[data-k="tx"]'), sh = H.$('[data-show="tx"]'); if (inp) inp.value = x; if (sh) sh.textContent = H.fx(x, 3); H.update();
      });
      L.push(H.tex('f(x) = ' + P.t) + ' &nbsp; ' + H.tex('f\'(x) = ' + P.t1) + ' &nbsp; ' + H.tex('f\'\'(x) = ' + P.t2));
      if (!ok) L.push(H.rich('<b>At $x = 0$</b> the function is not defined, so there is no value, slope or tangent here.'));
      else {
        var s1 = P.d1(p), s2 = P.d2(p);
        L.push(H.rich('<b>At $x = ' + tn(p, 2) + '$:</b> ') + H.tex('f = ' + tn(P.f(p), 3) + ',\\quad f\' = ' + tn(s1, 3) + ',\\quad f\'\' = ' + tn(s2, 3)));
        L.push(H.rich(Math.abs(s1) < 1e-6 ? 'The tangent is horizontal: this is a critical point.' : s1 > 0 ? '$f\' > 0$: the graph is rising here.' : '$f\' < 0$: the graph is falling here.') + ' ' +
          H.rich(Math.abs(s2) < 1e-6 ? '$f\'\' = 0$: the bending changes or is flat here.' : s2 > 0 ? '$f\'\' > 0$: the graph bends upward (cup).' : '$f\'\' < 0$: the graph bends downward (cap).'));
      }
      var rows = P.crit.map(function (c) {
        var l = P.d1(c - 0.1), r = P.d1(c + 0.1), s2 = P.d2(c), v1 = l > 0 && r < 0 ? 'local maximum' : l < 0 && r > 0 ? 'local minimum' : 'neither (point of inflection)';
        var v2 = s2 < -1e-9 ? 'local maximum' : s2 > 1e-9 ? 'local minimum' : 'test fails, use the first derivative test';
        return '<tr><td><b>' + H.tex('x = ' + tn(c, 2)) + '</b></td><td>' + sgn(l) + ' to ' + sgn(r) + ': ' + v1 + '</td><td>' + H.tex('f\'\'(' + tn(c, 2) + ') = ' + tn(s2, 2)) + ': ' + v2 + '</td><td>' + H.tex('f(' + tn(c, 2) + ') = ' + tn(P.f(c), 2)) + '</td></tr>';
      }).join('');
      L.push('Dots on the graph: red is a local maximum, green a local minimum, violet neither. The orange line is the tangent at your point.');
      L.push('<b>Critical points, where ' + H.tex('f\'(x) = 0') + '</b><div class="oc-scroll"><table class="oc-tbl"><tr><th>Point</th><th>First derivative test (sign of f′ before and after)</th><th>Second derivative test</th><th>Value</th></tr>' + rows + '</table></div>');
      out('tests-out', L);
    }
  };
  /* ---- Lab 4: optimisation ---- */
  SIM.optim = {
    html: function () {
      var L = { box: ['sheet side $l$ (cm)', 'cut $x$ (% of the largest cut)'], rect: ['perimeter $P$ (cm)', 'side $x$ (% of the largest side)'], cyl: ['volume $V$ (in units of $10\\pi$ cm³)', 'radius $r$ (% of the range shown)'] }[S.om] || ['size', 'position'];
      return '<div class="oc-ctl">' + H.pills('om', [['box', 'Open box from a square sheet'], ['rect', 'Rectangle of fixed perimeter'], ['cyl', 'Closed cylinder of fixed volume']]) + '</div>' +
        H.slider('os', L[0], 6, 30, 1) + H.slider('op', L[1], 2, 98, 1) + H.canvas('optim-cv', 280) + '<div class="oc-out" id="optim-out"></div>';
    },
    update: function () {
      var C = H.ctx2d('optim-cv'); if (!C) return; var g = C.g, w = C.w, m = S.om, z = Math.max(6, Math.min(30, +S.os || 6)), t = Math.max(2, Math.min(98, +S.op || 2)) / 100, L = [];
      var f, x, xo, xmax, ymax, xl, yl, best = 'maximum';
      if (m === 'box') { f = function (v) { return v * (z - 2 * v) * (z - 2 * v); }; xmax = z / 2; x = t * xmax; xo = z / 6; ymax = f(xo) * 1.18; xl = 'cut x (cm)'; yl = 'V (cm³)'; }
      else if (m === 'rect') { f = function (v) { return v * (z / 2 - v); }; xmax = z / 2; x = t * xmax; xo = z / 4; ymax = f(xo) * 1.18; xl = 'side x (cm)'; yl = 'A (cm²)'; }
      else { var V = 10 * Math.PI * z; f = function (v) { return v > 0 ? 2 * Math.PI * v * v + 2 * V / v : NaN; }; xo = Math.pow(5 * z, 1 / 3); xmax = 2.1 * xo; x = xo * (0.4 + 1.6 * t); ymax = f(0.4 * xo) * 1.08; xl = 'radius r (cm)'; yl = 'S (cm²)'; best = 'minimum'; }
      var ax = H.axes(C, { xmin: 0, xmax: xmax, ymin: 0, ymax: ymax, xl: xl, yl: yl });
      H.curve(C, ax, f, NAVY, 2.4, m === 'cyl' ? 0.4 * xo : 0, m === 'cyl' ? 2 * xo : xmax);
      H.line(g, ax.X(xo), ax.Y(f(xo)), ax.X(xo), ax.b, GREEN, 1.2, [4, 4]); H.dot(g, ax.X(xo), ax.Y(f(xo)), GREEN, 6);
      H.labIn(g, best + ' ' + H.fx(f(xo), 1), ax.X(xo), ax.Y(f(xo)) + (m === 'cyl' ? 22 : -10), GREEN, 'center', 'bold 12px sans-serif', w);
      H.line(g, ax.X(x), ax.Y(f(x)), ax.X(x), ax.b, OR, 1.2, [3, 3]); H.dot(g, ax.X(x), ax.Y(f(x)), OR, 5);
      var cur = f(x), pc = m === 'cyl' ? cur / f(xo) * 100 : cur / f(xo) * 100;
      if (m === 'box') {
        L.push(H.rich('<b>Quantity.</b> Base side $(' + tn(z) + ' - 2x)$, height $x$: ') + H.tex('V = x(' + tn(z) + ' - 2x)^2,\\quad 0 < x < ' + tn(z / 2, 1)));
        L.push(H.rich('<b>Differentiate.</b> ') + H.tex('\\dfrac{dV}{dx} = (' + tn(z) + ' - 2x)(' + tn(z) + ' - 6x) = 0 \\Rightarrow x = ' + tn(z / 6, 3)) + H.rich(' (reject $x = ' + tn(z / 2, 1) + '$, the box would have no base).'));
        L.push(H.rich('<b>Prove.</b> ') + H.tex('\\dfrac{d^2V}{dx^2} = 24x - ' + tn(8 * z) + ' = ' + tn(-4 * z) + ' < 0') + H.rich(' at $x = ' + tn(z / 6, 3) + '$, so the volume is maximum.'));
        L.push(H.rich('<b>Maximum.</b> ') + H.tex('V = \\dfrac{2l^3}{27} = \\dfrac{2(' + tn(z) + ')^3}{27} = ' + tn(2 * z * z * z / 27, 2) + '\\ \\text{cm}^3') + H.rich('. The best cut is always one sixth of the side.'));
        L.push(H.rich('<b>Your cut.</b> $x = ' + tn(x, 2) + '$ cm gives $V = ' + tn(x, 2) + '(' + tn(z - 2 * x, 2) + ')^2 = ' + tn(cur, 1) + '$ cm³, which is $' + tn(pc, 1) + '\\%$ of the maximum.'));
      } else if (m === 'rect') {
        L.push(H.rich('<b>Quantity.</b> Sides $x$ and $' + tn(z / 2, 1) + ' - x$: ') + H.tex('A = x(' + tn(z / 2, 1) + ' - x),\\quad 0 < x < ' + tn(z / 2, 1)));
        L.push(H.rich('<b>Differentiate.</b> ') + H.tex('\\dfrac{dA}{dx} = ' + tn(z / 2, 1) + ' - 2x = 0 \\Rightarrow x = ' + tn(z / 4, 2)));
        L.push(H.rich('<b>Prove.</b> ') + H.tex('\\dfrac{d^2A}{dx^2} = -2 < 0') + H.rich(', so the area is maximum.'));
        L.push(H.rich('<b>Maximum.</b> Both sides are $' + tn(z / 4, 2) + '$ cm, so the rectangle is a square and ') + H.tex('A = \\dfrac{P^2}{16} = ' + tn(z * z / 16, 2) + '\\ \\text{cm}^2'));
        L.push(H.rich('<b>Your rectangle.</b> $' + tn(x, 2) + ' \\times ' + tn(z / 2 - x, 2) + '$ cm has area $' + tn(cur, 2) + '$ cm², which is $' + tn(pc, 1) + '\\%$ of the maximum.'));
      } else {
        L.push(H.rich('<b>Quantity.</b> $V = \\pi r^2 h = ' + tn(10 * z) + '\\pi$, so $h = \\dfrac{' + tn(10 * z) + '}{r^2}$ and ') + H.tex('S = 2\\pi r^2 + 2\\pi r h = 2\\pi r^2 + \\dfrac{' + tn(20 * z) + '\\pi}{r}'));
        L.push(H.rich('<b>Differentiate.</b> ') + H.tex('\\dfrac{dS}{dr} = 4\\pi r - \\dfrac{' + tn(20 * z) + '\\pi}{r^2} = 0 \\Rightarrow r^3 = ' + tn(5 * z) + ',\\ r = ' + tn(xo, 3)));
        L.push(H.rich('<b>Prove.</b> ') + H.tex('\\dfrac{d^2S}{dr^2} = 4\\pi + \\dfrac{' + tn(40 * z) + '\\pi}{r^3} > 0') + H.rich(', so the surface area is minimum.'));
        L.push(H.rich('<b>Minimum.</b> $h = \\dfrac{' + tn(10 * z) + '}{r^2} = ' + tn(2 * xo, 3) + ' = 2r$ (height equals diameter) and ') + H.tex('S = 6\\pi r^2 = ' + tn(f(xo), 2) + '\\ \\text{cm}^2'));
        L.push(H.rich('<b>Your cylinder.</b> $r = ' + tn(x, 2) + '$ cm, $h = ' + tn(10 * z / (x * x), 2) + '$ cm has $S = ' + tn(cur, 1) + '$ cm², which is $' + tn(pc, 1) + '\\%$ of the minimum.'));
      }
      out('optim-out', L);
    }
  };
  /* ---- Lab 5: absolute maximum and minimum on [a, b] ---- */
  var AF = {
    c: { lab: '$x^3 - 3x^2 + 1$', t: 'x^3 - 3x^2 + 1', t1: '3x^2 - 6x = 3x(x - 2)', f: function (x) { return x * x * x - 3 * x * x + 1; }, crit: [[0, '0'], [2, '2']] },
    k: { lab: '$x^3 - 3x$', t: 'x^3 - 3x', t1: '3x^2 - 3 = 3(x - 1)(x + 1)', f: function (x) { return x * x * x - 3 * x; }, crit: [[-1, '-1'], [1, '1']] },
    q: { lab: '$x^4 - 4x^2$', t: 'x^4 - 4x^2', t1: '4x^3 - 8x = 4x(x^2 - 2)', f: function (x) { return x * x * x * x - 4 * x * x; }, crit: [[-Math.SQRT2, '-\\sqrt{2}'], [0, '0'], [Math.SQRT2, '\\sqrt{2}']] }
  };
  SIM.absint = {
    html: function () {
      return '<div class="oc-ctl">' + H.pills('af', [['c', AF.c.lab], ['k', AF.k.lab], ['q', AF.q.lab]]) + '</div>' +
        H.slider('aa', 'left end $a$', -3, 0.5, 0.25) + H.slider('ab', 'right end $b$', 1, 3.5, 0.25) + H.canvas('absint-cv', 290) + '<div class="oc-out" id="absint-out"></div>';
    },
    update: function () {
      var C = H.ctx2d('absint-cv'); if (!C) return; var g = C.g, w = C.w, P = AF[S.af] || AF.c, a = Math.max(-3, Math.min(0.5, +S.aa || 0)), b = Math.max(1, Math.min(3.5, +S.ab || 1)), L = [], i;
      var pts = [{ x: a, t: tn(a, 2), k: 'endpoint a' }];
      P.crit.forEach(function (c) { if (c[0] > a + 1e-9 && c[0] < b - 1e-9) pts.push({ x: c[0], t: c[1], k: 'critical point' }); });
      pts.push({ x: b, t: tn(b, 2), k: 'endpoint b' });
      var lo = Infinity, hi = -Infinity; pts.forEach(function (p) { p.y = P.f(p.x); lo = Math.min(lo, p.y); hi = Math.max(hi, p.y); });
      var pad = Math.max(1, (hi - lo) * 0.3), ax = H.axes(C, { xmin: -3.5, xmax: 4, ymin: lo - pad, ymax: hi + pad, xl: 'x', yl: 'y' });
      g.fillStyle = 'rgba(14,58,138,.07)'; g.fillRect(ax.X(a), ax.t, ax.X(b) - ax.X(a), ax.b - ax.t);
      H.curve(C, ax, P.f, '#a9b3c9', 1.4); H.curve(C, ax, P.f, NAVY, 2.8, a, b);
      H.line(g, ax.X(a), ax.t, ax.X(a), ax.b, GREY, 1, [4, 4]); H.line(g, ax.X(b), ax.t, ax.X(b), ax.b, GREY, 1, [4, 4]);
      H.lab(g, 'a', ax.X(a) - 5, ax.t + 12, INK, 'right', 'bold italic 13px serif'); H.lab(g, 'b', ax.X(b) + 5, ax.t + 12, INK, 'left', 'bold italic 13px serif');
      var eq = function (u, v) { return Math.abs(u - v) < 1e-9; }, doneMax = false, doneMin = false;
      pts.forEach(function (p) {
        var isMax = eq(p.y, hi), isMin = eq(p.y, lo);
        H.dot(g, ax.X(p.x), ax.Y(p.y), isMax ? RED : isMin ? GREEN : INK, isMax || isMin ? 6 : 4);
        if (isMax && !doneMax) { H.labIn(g, 'abs. max ' + H.fx(p.y, 2), ax.X(p.x) + 9, ax.Y(p.y) - 9, RED, 'left', 'bold 12px sans-serif', w); doneMax = true; }
        if (isMin && !doneMin && !eq(hi, lo)) { H.labIn(g, 'abs. min ' + H.fx(p.y, 2), ax.X(p.x) + 9, ax.Y(p.y) + 18, GREEN, 'left', 'bold 12px sans-serif', w); doneMin = true; }
      });
      var inside = pts.filter(function (p) { return p.k === 'critical point'; }), outside = P.crit.filter(function (c) { return !(c[0] > a + 1e-9 && c[0] < b - 1e-9); });
      L.push(H.rich('<b>Function and interval.</b> ') + H.tex('f(x) = ' + P.t + ',\\quad x \\in [' + tn(a, 2) + ',\\ ' + tn(b, 2) + ']'));
      L.push(H.rich('<b>Differentiate.</b> ') + H.tex('f\'(x) = ' + P.t1) + H.rich(', so $f\'(x) = 0$ at $x = ' + P.crit.map(function (c) { return c[1]; }).join(',\\ ') + '$.'));
      L.push(H.rich('<b>Keep</b> the critical points inside $(' + tn(a, 2) + ', ' + tn(b, 2) + ')$: ' + (inside.length ? '$x = ' + inside.map(function (p) { return p.t; }).join(',\\ ') + '$' : 'none') + '.' + (outside.length ? ' Not used (outside the open interval): $x = ' + outside.map(function (c) { return c[1]; }).join(',\\ ') + '$.' : '')));
      var rows = ''; for (i = 0; i < pts.length; i++) { var p = pts[i], mx = eq(p.y, hi), mn = eq(p.y, lo); rows += '<tr><td><b>' + H.tex('x = ' + p.t) + '</b></td><td>' + p.k + '</td><td>' + H.tex('f(' + p.t + ') = ' + tn(p.y, 3)) + '</td><td>' + (mx && mn ? 'greatest and least' : mx ? '<b>greatest</b>' : mn ? '<b>least</b>' : '') + '</td></tr>'; }
      L.push('<div class="oc-scroll"><table class="oc-tbl"><tr><th>Point</th><th>Kind</th><th>Value of f</th><th>Compare</th></tr>' + rows + '</table></div>');
      var at = function (v) { return pts.filter(function (p) { return eq(p.y, v); }).map(function (p) { return 'x = ' + p.t; }).join(' \\text{ and } '); };
      L.push(H.rich('<b>Result.</b> Absolute maximum $' + tn(hi, 3) + '$ at $' + at(hi) + '$. Absolute minimum $' + tn(lo, 3) + '$ at $' + at(lo) + '$.'));
      out('absint-out', L);
    }
  };

  var T = [];
  T.push({
    id: 'rate', icon: '⏱️', name: 'Rate of change of quantities',
    idea: 'The derivative $\\dfrac{dy}{dx}$ is the rate at which $y$ changes with $x$. When two quantities both change with time and are tied by a formula, differentiate that formula with respect to $t$ and the chain rule links their rates. A positive rate means the quantity is increasing and a negative rate means it is decreasing. Substitute the given numbers only after you differentiate.',
    f: [['\\dfrac{dy}{dt} = \\dfrac{dy}{dx}\\cdot\\dfrac{dx}{dt}', 'Chain rule for related rates: $x$ and $y$ both depend on time $t$.'],
      ['\\dfrac{dA}{dt} = 2\\pi r\\,\\dfrac{dr}{dt}', 'Circle of radius $r$, area $A = \\pi r^2$.'],
      ['\\dfrac{dV}{dt} = 4\\pi r^2\\,\\dfrac{dr}{dt}', 'Sphere, $V = \\dfrac{4}{3}\\pi r^3$. The surface area gives $\\dfrac{dS}{dt} = 8\\pi r\\,\\dfrac{dr}{dt}$.'],
      ['\\dfrac{dV}{dt} = 3x^2\\,\\dfrac{dx}{dt}', 'Cube of edge $x$, $V = x^3$. Surface area $S = 6x^2$ gives $\\dfrac{dS}{dt} = 12x\\,\\dfrac{dx}{dt}$.'],
      ['x\\,\\dfrac{dx}{dt} + y\\,\\dfrac{dy}{dt} = 0', 'Ladder of fixed length $l$ against a wall: $x^2 + y^2 = l^2$.'],
      ['MC = \\dfrac{dC}{dx},\\quad MR = \\dfrac{dR}{dx}', 'Marginal cost and marginal revenue when $x$ units are produced or sold.']],
    ex: [{ tag: 'Board 2 marks', q: 'The radius of a circle is increasing at $0.5$ cm/s. Find the rate at which its area is increasing when the radius is $8$ cm.',
      steps: ['Area $A = \\pi r^2$, and $\\dfrac{dr}{dt} = 0.5$ cm/s.', 'Differentiate with respect to $t$: $\\dfrac{dA}{dt} = 2\\pi r\\,\\dfrac{dr}{dt}$.', 'At $r = 8$: $\\dfrac{dA}{dt} = 2\\pi (8)(0.5) = 8\\pi$.'],
      ans: 'The area is increasing at $8\\pi$ cm²/s.' },
    { tag: 'Board 3 marks', q: 'A ladder $13$ m long leans against a vertical wall. Its foot is pulled away from the wall along the ground at $2$ m/s. How fast is the top sliding down the wall when the foot is $5$ m from the wall?',
      steps: ['Let the foot be $x$ m from the wall and the top $y$ m above the ground: $x^2 + y^2 = 169$.', 'Differentiate with respect to $t$: $2x\\,\\dfrac{dx}{dt} + 2y\\,\\dfrac{dy}{dt} = 0$.', 'When $x = 5$: $y = \\sqrt{169 - 25} = 12$.', 'So $\\dfrac{dy}{dt} = -\\dfrac{x}{y}\\cdot\\dfrac{dx}{dt} = -\\dfrac{5}{12}\\times 2 = -\\dfrac{5}{6}$.', 'The negative sign shows that $y$ is decreasing.'],
      ans: 'The top slides down at $\\dfrac{5}{6}$ m/s.' },
    { tag: 'Board 3 marks', q: 'Water is poured at $9$ cm³/s into an inverted cone of height $12$ cm and top radius $6$ cm. Find the rate at which the water level rises when the depth is $3$ cm.',
      steps: ['By similar triangles $\\dfrac{r}{h} = \\dfrac{6}{12}$, so $r = \\dfrac{h}{2}$.', '$V = \\dfrac{1}{3}\\pi r^2 h = \\dfrac{1}{3}\\pi\\cdot\\dfrac{h^2}{4}\\cdot h = \\dfrac{\\pi h^3}{12}$.', 'Differentiate: $\\dfrac{dV}{dt} = \\dfrac{\\pi h^2}{4}\\cdot\\dfrac{dh}{dt}$.', 'Put $\\dfrac{dV}{dt} = 9$ and $h = 3$: $9 = \\dfrac{9\\pi}{4}\\cdot\\dfrac{dh}{dt}$.', '$\\dfrac{dh}{dt} = \\dfrac{4}{\\pi}$.'],
      ans: 'The level rises at $\\dfrac{4}{\\pi}$ cm/s (about $1.27$ cm/s).' }],
    rules: [['Differentiate first, substitute after.', 'If you put $r = 8$ into $A = \\pi r^2$ before differentiating, $A$ becomes a constant and its derivative is $0$.'],
      ['Write one equation in one variable before differentiating.', 'In a cone both $r$ and $h$ change. Use similar triangles to remove one of them first.'],
      ['A decreasing quantity has a negative rate.', 'State the answer in words: “decreasing at $\\dfrac{5}{6}$ m/s”, not “rate is $\\dfrac{5}{6}$”.']],
    hooks: [['Formula, d/dt, numbers.', 'The three moves of every related-rates sum, always in this order.'],
      ['Units tell the story.', 'cm²/s is an area rate, cm³/s a volume rate, cm/s a length rate. A wrong unit means a wrong formula.']],
    mist: ['Substituting the given length before differentiating.', 'Dropping the negative sign for a quantity that is decreasing (a melting ball, a sliding ladder, a leaking tank).', 'Leaving out units or writing cm/s for a rate of change of area.'],
    board: 'A 2 or 3 mark related-rates question (circle, sphere, cube, ladder, cone or a moving point on a curve) or a case-based question with a real-life setting. Marginal cost and revenue appear as 1 mark MCQs.',
    jee: 'Related rates appear rarely and directly. Shadow, cone and ladder set-ups are the usual ones, and the answer needs exact values such as $\\dfrac{4}{\\pi}$.',
    sim: 'rates' });
  T.push({
    id: 'inc', icon: '📈', name: 'Increasing and decreasing functions',
    idea: 'A function is increasing on an interval if its graph rises as you move to the right, and decreasing if it falls. For a differentiable function the sign of $f\'(x)$ decides this: positive means increasing and negative means decreasing. So the work is to factorise $f\'(x)$, find where it is zero, and test its sign on each piece of the number line.',
    f: [['f\'(x) > 0 \\text{ on } (a,b) \\Rightarrow f \\text{ strictly increasing}', 'The basic test. The function must be continuous on $[a, b]$ and differentiable on $(a, b)$.'],
      ['f\'(x) < 0 \\text{ on } (a,b) \\Rightarrow f \\text{ strictly decreasing}', 'Same test with the opposite sign.'],
      ['f\'(x) = 0 \\text{ on } (a,b) \\Rightarrow f \\text{ constant}', 'A zero derivative on a whole interval means a constant function.'],
      ['x_1 < x_2 \\Rightarrow f(x_1) < f(x_2)', 'Definition of strictly increasing. Reverse the last sign for strictly decreasing.'],
      ['f\'(x) = 0 \\ \\text{gives the critical points}', 'These points cut the number line into intervals. Test the sign of $f\'$ in each one.'],
      ['ax^2 + bx + c > 0 \\ \\forall x \\iff a > 0,\\ D < 0', 'Used to show a cubic is increasing on $\\mathbb{R}$: its derivative is a quadratic with $D = b^2 - 4ac < 0$.']],
    ex: [{ tag: 'Board 2 marks', q: 'Show that $f(x) = x^3 - 3x^2 + 6x - 5$ is increasing on $\\mathbb{R}$.',
      steps: ['$f\'(x) = 3x^2 - 6x + 6$.', 'Complete the square: $f\'(x) = 3(x^2 - 2x + 1) + 3 = 3(x - 1)^2 + 3$.', 'Since $(x - 1)^2 \\ge 0$, $f\'(x) \\ge 3 > 0$ for every real $x$.'],
      ans: '$f\'(x) > 0$ for all $x \\in \\mathbb{R}$, so $f$ is strictly increasing on $\\mathbb{R}$.' },
    { tag: 'Board 3 marks', q: 'Find the intervals in which $f(x) = 2x^3 - 9x^2 + 12x + 5$ is strictly increasing or strictly decreasing.',
      steps: ['$f\'(x) = 6x^2 - 18x + 12 = 6(x - 1)(x - 2)$.', '$f\'(x) = 0$ gives $x = 1$ and $x = 2$. These split the line into $(-\\infty, 1)$, $(1, 2)$ and $(2, \\infty)$.', 'On $(-\\infty, 1)$, take $x = 0$: $f\'(0) = 12 > 0$.', 'On $(1, 2)$, take $x = 1.5$: $f\'(1.5) = 6(0.5)(-0.5) = -1.5 < 0$.', 'On $(2, \\infty)$, take $x = 3$: $f\'(3) = 6(2)(1) = 12 > 0$.'],
      ans: 'Strictly increasing on $(-\\infty, 1)$ and $(2, \\infty)$. Strictly decreasing on $(1, 2)$.' },
    { tag: 'Board 3 marks', q: 'Find the intervals in which $f(x) = \\sin x + \\cos x$, $0 \\le x \\le 2\\pi$, is strictly increasing or strictly decreasing.',
      steps: ['$f\'(x) = \\cos x - \\sin x$.', '$f\'(x) = 0$ gives $\\tan x = 1$, so $x = \\dfrac{\\pi}{4}$ or $x = \\dfrac{5\\pi}{4}$.', 'On $\\left[0, \\dfrac{\\pi}{4}\\right)$: $f\'(0) = 1 > 0$.', 'On $\\left(\\dfrac{\\pi}{4}, \\dfrac{5\\pi}{4}\\right)$: $f\'(\\pi) = -1 < 0$.', 'On $\\left(\\dfrac{5\\pi}{4}, 2\\pi\\right]$: $f\'\\left(\\dfrac{3\\pi}{2}\\right) = 0 - (-1) = 1 > 0$.'],
      ans: 'Strictly increasing on $\\left[0, \\dfrac{\\pi}{4}\\right)$ and $\\left(\\dfrac{5\\pi}{4}, 2\\pi\\right]$. Strictly decreasing on $\\left(\\dfrac{\\pi}{4}, \\dfrac{5\\pi}{4}\\right)$.' }],
    rules: [['Factorise $f\'(x)$ fully before testing signs.', 'A factor that is a perfect square, such as $(x - 1)^2$, never changes sign, so the sign of $f\'$ does not flip there.'],
      ['Test one convenient value in each interval.', 'The value must lie strictly inside the interval, not at a critical point.'],
      ['$f\'(x) > 0$ is enough for increasing, but not necessary.', '$f(x) = x^3$ is strictly increasing on $\\mathbb{R}$ although $f\'(0) = 0$.']],
    hooks: [['Positive slope climbs, negative slope falls.', 'The sign of $f\'$ is the sign of the slope of the tangent.'],
      ['Zeros, line, signs.', 'Find the zeros of $f\'$, mark them on a number line, write + or − over each piece.']],
    mist: ['Solving $f(x) = 0$ instead of $f\'(x) = 0$.', 'Giving the answer as values of $x$ and not as intervals.', 'For trigonometric functions, forgetting to keep only the critical points that lie in the given interval.', 'Joining two increasing intervals with $\\cup$ and calling $f$ increasing on the union. State them as separate intervals.'],
    board: 'A 2 or 3 mark question: find the intervals where a cubic or a trigonometric function is increasing or decreasing, or show that a function is always increasing. MCQs ask for the interval directly.',
    jee: 'Monotonicity of functions with $e^x$, $\\log x$ and $\\tan^{-1}x$, the range of a parameter that keeps a function increasing, and inequalities proved by monotonicity.',
    sim: 'incdec' });
  T.push({
    id: 'maxmin', icon: '⛰️', name: 'Maxima and minima: the first derivative test',
    idea: 'A local maximum is a point where $f$ is larger than at all nearby points, and a local minimum is where it is smaller. Such a point can occur only at a critical point, where $f\'(c) = 0$ or $f$ is not differentiable. The first derivative test looks at the sign of $f\'$ just before and just after $c$. If $f\'$ does not change sign, the point is neither. It is called a point of inflection.',
    f: [['f\'(c) = 0 \\ \\text{or } f\'(c) \\text{ does not exist}', 'Critical point $c$: the only candidates for a local maximum or minimum.'],
      ['f\': + \\to - \\ \\text{at } c \\Rightarrow \\text{local maximum}', 'Rising, then falling. The local maximum value is $f(c)$.'],
      ['f\': - \\to + \\ \\text{at } c \\Rightarrow \\text{local minimum}', 'Falling, then rising. The local minimum value is $f(c)$.'],
      ['f\' \\text{ keeps its sign at } c \\Rightarrow \\text{neither}', 'No maximum or minimum. Such a point is a point of inflection, as $x = 0$ for $f(x) = x^3$.'],
      ['|x - a| + k \\ \\text{has minimum } k \\text{ at } x = a', 'Functions with a corner have extreme values where $f\'$ does not exist. No derivative is needed.']],
    ex: [{ tag: 'Board 3 marks', q: 'Find the points of local maxima and minima of $f(x) = x^3 - 6x^2 + 9x + 15$ and the local maximum and minimum values.',
      steps: ['$f\'(x) = 3x^2 - 12x + 9 = 3(x - 1)(x - 3)$.', '$f\'(x) = 0$ gives $x = 1$ and $x = 3$.', 'Near $x = 1$: $f\'(0.9) > 0$ and $f\'(1.1) < 0$. The sign changes from + to −, so $x = 1$ is a point of local maximum.', 'Near $x = 3$: $f\'(2.9) < 0$ and $f\'(3.1) > 0$. The sign changes from − to +, so $x = 3$ is a point of local minimum.', '$f(1) = 1 - 6 + 9 + 15 = 19$ and $f(3) = 27 - 54 + 27 + 15 = 15$.'],
      ans: 'Local maximum value $19$ at $x = 1$. Local minimum value $15$ at $x = 3$.' },
    { tag: 'Board 2 marks', q: 'Show that $f(x) = x^3 - 3x^2 + 3x$ has neither a local maximum nor a local minimum.',
      steps: ['$f\'(x) = 3x^2 - 6x + 3 = 3(x - 1)^2$.', '$f\'(x) = 0$ only at $x = 1$.', 'For $x < 1$ and for $x > 1$, $f\'(x) = 3(x - 1)^2 > 0$. The sign of $f\'$ does not change at $x = 1$.'],
      ans: '$x = 1$ is a point of inflection. $f$ has no local maximum and no local minimum.' },
    { tag: 'Board 3 marks', q: 'Find the local maximum or minimum of $f(x) = \\dfrac{x}{2} + \\dfrac{2}{x}$, $x > 0$.',
      steps: ['$f\'(x) = \\dfrac{1}{2} - \\dfrac{2}{x^2} = \\dfrac{x^2 - 4}{2x^2}$.', '$f\'(x) = 0$ gives $x^2 = 4$, so $x = 2$ (as $x > 0$).', 'For $0 < x < 2$: $x^2 - 4 < 0$, so $f\'(x) < 0$. For $x > 2$: $f\'(x) > 0$.', 'The sign changes from − to +, so $x = 2$ is a point of local minimum.', '$f(2) = 1 + 1 = 2$.'],
      ans: 'Local minimum value $2$ at $x = 2$. There is no local maximum for $x > 0$.' }],
    rules: [['Every local maximum or minimum is at a critical point.', 'The converse fails: a critical point need not be a maximum or a minimum ($x^3$ at $0$).'],
      ['Give both the point and the value.', 'The point of local maximum is $x = c$. The local maximum value is $f(c)$. Questions ask for one or both.'],
      ['A local minimum value can be greater than a local maximum value.', '“Local” compares only with nearby points. For $x + \\dfrac{1}{x}$ the local minimum is $2$ and the local maximum is $-2$.']],
    hooks: [['Up then down is a hill, down then up is a valley.', '+ to − gives a maximum, − to + gives a minimum.'],
      ['No sign change, no turn.', 'If $f\'$ has the same sign on both sides, the graph only flattens for a moment.']],
    mist: ['Declaring every root of $f\'(x) = 0$ a maximum or minimum without testing it.', 'Stopping at $x = c$ and not computing $f(c)$ when the value is asked.', 'Testing the sign of $f$ instead of the sign of $f\'$ around the critical point.'],
    board: 'Find the local maxima and minima of a cubic or a simple rational or trigonometric function and the values there. Usually 3 marks, or part of a case-based question.',
    jee: 'The number of points of local maxima and minima of a function, often with a modulus or a piecewise definition, and parameters for which an extremum exists.',
    sim: 'tests' });
  T.push({
    id: 'second', icon: '🔍', name: 'The second derivative test',
    idea: 'At a critical point where $f\'(c) = 0$, the sign of the second derivative tells you the shape of the graph. If $f\'\'(c) < 0$ the graph bends downward like a cap, so $c$ gives a local maximum. If $f\'\'(c) > 0$ it bends upward like a cup, so $c$ gives a local minimum. If $f\'\'(c) = 0$ the test says nothing and you must go back to the first derivative test.',
    f: [['f\'(c) = 0,\\ f\'\'(c) < 0 \\Rightarrow \\text{local maximum}', 'The local maximum value is $f(c)$.'],
      ['f\'(c) = 0,\\ f\'\'(c) > 0 \\Rightarrow \\text{local minimum}', 'The local minimum value is $f(c)$.'],
      ['f\'(c) = 0,\\ f\'\'(c) = 0 \\Rightarrow \\text{test fails}', 'Use the first derivative test. The point may be a maximum, a minimum or a point of inflection.'],
      ['f\'\'(x) = \\dfrac{d}{dx}\\left(f\'(x)\\right)', 'Differentiate $f\'$ once more. $f$ must be twice differentiable at $c$.']],
    ex: [{ tag: 'Board 3 marks', q: 'Find the local maximum and local minimum values of $f(x) = 2x^3 - 3x^2 - 36x + 10$ using the second derivative test.',
      steps: ['$f\'(x) = 6x^2 - 6x - 36 = 6(x - 3)(x + 2)$.', '$f\'(x) = 0$ gives $x = 3$ and $x = -2$.', '$f\'\'(x) = 12x - 6$.', '$f\'\'(3) = 30 > 0$, so $x = 3$ is a point of local minimum. $f(3) = 54 - 27 - 108 + 10 = -71$.', '$f\'\'(-2) = -30 < 0$, so $x = -2$ is a point of local maximum. $f(-2) = -16 - 12 + 72 + 10 = 54$.'],
      ans: 'Local maximum value $54$ at $x = -2$. Local minimum value $-71$ at $x = 3$.' },
    { tag: 'Board 3 marks', q: 'Find the local maximum value of $f(x) = \\sin x + \\cos x$, $0 < x < \\dfrac{\\pi}{2}$.',
      steps: ['$f\'(x) = \\cos x - \\sin x$.', '$f\'(x) = 0$ gives $\\tan x = 1$, so $x = \\dfrac{\\pi}{4}$ in the given interval.', '$f\'\'(x) = -\\sin x - \\cos x$.', '$f\'\'\\left(\\dfrac{\\pi}{4}\\right) = -\\dfrac{1}{\\sqrt{2}} - \\dfrac{1}{\\sqrt{2}} = -\\sqrt{2} < 0$, so $x = \\dfrac{\\pi}{4}$ is a point of local maximum.', '$f\\left(\\dfrac{\\pi}{4}\\right) = \\dfrac{1}{\\sqrt{2}} + \\dfrac{1}{\\sqrt{2}} = \\sqrt{2}$.'],
      ans: 'Local maximum value $\\sqrt{2}$ at $x = \\dfrac{\\pi}{4}$.' },
    { tag: 'Board 3 marks', q: 'Examine $f(x) = x^4 - 4x^3$ for local maxima and minima.',
      steps: ['$f\'(x) = 4x^3 - 12x^2 = 4x^2(x - 3)$, so the critical points are $x = 0$ and $x = 3$.', '$f\'\'(x) = 12x^2 - 24x = 12x(x - 2)$.', '$f\'\'(3) = 36 > 0$, so $x = 3$ is a point of local minimum and $f(3) = 81 - 108 = -27$.', '$f\'\'(0) = 0$, so the second derivative test fails at $x = 0$.', 'First derivative test at $x = 0$: $4x^2 > 0$ and $(x - 3) < 0$ on both sides of $0$, so $f\'(x) < 0$ on both sides. No sign change.'],
      ans: 'Local minimum value $-27$ at $x = 3$. $x = 0$ is a point of inflection, neither a maximum nor a minimum.' }],
    rules: [['Negative $f\'\'$ gives a maximum, positive $f\'\'$ gives a minimum.', 'The signs feel reversed. Check with $y = -x^2$: $f\'\' = -2$ and the vertex is a maximum.'],
      ['Use the second derivative test when $f\'\'$ is easy to find.', 'For quotients and long products the first derivative test is often quicker.'],
      ['$f\'\'(c) = 0$ does not mean a point of inflection.', '$f(x) = x^4$ has $f\'\'(0) = 0$ but a local minimum at $0$.']],
    hooks: [['Negative is a frown, positive is a smile.', '$f\'\' < 0$: the curve frowns and the top of the frown is a maximum. $f\'\' > 0$: it smiles and the bottom is a minimum.']],
    mist: ['Writing “$f\'\'(c) > 0$, so maximum”. It is the other way round.', 'Applying the test at a point where $f\'(c) \\ne 0$.', 'Concluding “neither” as soon as $f\'\'(c) = 0$ without using the first derivative test.'],
    board: 'Local maxima and minima of polynomials and of $\\sin x \\pm \\cos x$ type functions by the second derivative test, and every optimisation word problem ends with this test.',
    jee: 'Quick classification of critical points, and questions where $f\'\'(c) = 0$ so that you must look at higher behaviour or at the sign of $f\'$.',
    sim: 'tests' });
  T.push({
    id: 'abs', icon: '📏', name: 'Absolute maximum and minimum on a closed interval',
    idea: 'A continuous function on a closed interval $[a, b]$ always has a greatest value and a least value. They occur either at a critical point inside the interval or at an endpoint. So no test is needed: list the critical points in $(a, b)$, compute $f$ at each of them and at $a$ and $b$, and pick the largest and the smallest numbers.',
    f: [['f \\text{ continuous on } [a,b] \\Rightarrow \\text{max and min exist}', 'The extreme value theorem. The interval must be closed.'],
      ['\\text{Candidates: } f\'(x) = 0,\\ f\' \\text{ not defined},\\ x = a,\\ x = b', 'Only these points can give the absolute maximum or minimum.'],
      ['\\text{Abs. max} = \\max\\{f(a),\\ f(c_1),\\ \\dots,\\ f(b)\\}', 'Largest of the values at the endpoints and at the critical points $c_i$ in $(a, b)$.'],
      ['\\text{Abs. min} = \\min\\{f(a),\\ f(c_1),\\ \\dots,\\ f(b)\\}', 'Smallest of the same list.']],
    ex: [{ tag: 'Board 3 marks', q: 'Find the absolute maximum and minimum values of $f(x) = x^3 - 6x^2 + 9x + 2$ on $[0, 5]$.',
      steps: ['$f\'(x) = 3x^2 - 12x + 9 = 3(x - 1)(x - 3)$, so $x = 1$ and $x = 3$, both in $[0, 5]$.', '$f(0) = 2$.', '$f(1) = 1 - 6 + 9 + 2 = 6$.', '$f(3) = 27 - 54 + 27 + 2 = 2$.', '$f(5) = 125 - 150 + 45 + 2 = 22$.'],
      ans: 'Absolute maximum $22$ at $x = 5$. Absolute minimum $2$, attained at $x = 0$ and at $x = 3$.' },
    { tag: 'Board 3 marks', q: 'Find the absolute maximum and minimum values of $f(x) = x^4 - 8x^2 + 3$ on $[-1, 3]$.',
      steps: ['$f\'(x) = 4x^3 - 16x = 4x(x - 2)(x + 2)$.', '$f\'(x) = 0$ at $x = 0, 2, -2$. Only $x = 0$ and $x = 2$ lie in $[-1, 3]$.', '$f(-1) = 1 - 8 + 3 = -4$ and $f(0) = 3$.', '$f(2) = 16 - 32 + 3 = -13$ and $f(3) = 81 - 72 + 3 = 12$.'],
      ans: 'Absolute maximum $12$ at $x = 3$. Absolute minimum $-13$ at $x = 2$.' },
    { tag: 'Board 3 marks', q: 'Find the greatest and least values of $f(x) = 2\\sin x - x$ on $[0, \\pi]$.',
      steps: ['$f\'(x) = 2\\cos x - 1$.', '$f\'(x) = 0$ gives $\\cos x = \\dfrac{1}{2}$, so $x = \\dfrac{\\pi}{3}$ in $[0, \\pi]$.', '$f(0) = 0$.', '$f\\left(\\dfrac{\\pi}{3}\\right) = 2\\cdot\\dfrac{\\sqrt{3}}{2} - \\dfrac{\\pi}{3} = \\sqrt{3} - \\dfrac{\\pi}{3} \\approx 0.68$.', '$f(\\pi) = 0 - \\pi = -\\pi \\approx -3.14$.'],
      ans: 'Greatest value $\\sqrt{3} - \\dfrac{\\pi}{3}$ at $x = \\dfrac{\\pi}{3}$. Least value $-\\pi$ at $x = \\pi$.' }],
    rules: [['On a closed interval, compare values. No derivative test is needed.', 'Drop every critical point that lies outside $[a, b]$ before you compute.'],
      ['Always include both endpoints.', 'The absolute maximum is very often at an endpoint, where $f\'$ is not zero.'],
      ['On an open interval a greatest or least value may not exist.', '$f(x) = x$ on $(0, 1)$ has neither. Then use the first or second derivative test and the behaviour of $f$.']],
    hooks: [['Critical points plus two ends, then compare.', 'Make a small table of $x$ and $f(x)$ and circle the biggest and the smallest.']],
    mist: ['Leaving out the endpoints and reporting a local maximum as the absolute maximum.', 'Using a critical point that is outside the interval.', 'Arithmetic slips in $f(x)$ at the larger endpoint. Write each term.'],
    board: 'A 3 mark question: absolute maximum and minimum of a polynomial or a trigonometric function on a given interval. It also sits inside case-based questions.',
    jee: 'Greatest and least values on an interval, the range of a function, and questions where the sum or difference of the absolute maximum and minimum is asked.',
    sim: 'absint' });
  T.push({
    id: 'opt', icon: '📦', name: 'Optimisation: word problems on maxima and minima',
    idea: 'A word problem asks for the largest or smallest value of a quantity such as an area, a volume, a cost or a distance. Draw the figure and name the variables. Use the given condition to write the quantity as a function of one variable. Then set the derivative to zero and confirm the nature of the point with the second derivative test. The last line must answer the question that was asked, with units.',
    f: [['Q = f(x) \\ \\text{in one variable}', 'Step 1: use the constraint (fixed perimeter, volume, sum) to remove the second variable.'],
      ['\\dfrac{dQ}{dx} = 0', 'Step 2: solve for the critical value of $x$ and reject values that make no sense (negative lengths).'],
      ['\\dfrac{d^2Q}{dx^2} < 0 \\ (\\text{max}),\\quad > 0 \\ (\\text{min})', 'Step 3: prove the nature of the point. Marks are given for this line.'],
      ['V = x(l - 2x)^2', 'Open box from a square sheet of side $l$ with squares of side $x$ cut from the corners.'],
      ['S = 2\\pi r^2 + 2\\pi r h,\\quad V = \\pi r^2 h', 'Closed cylinder. For an open cylinder $S = \\pi r^2 + 2\\pi r h$.'],
      ['V = \\dfrac{1}{3}\\pi r^2 h,\\quad l^2 = r^2 + h^2', 'Cone with slant height $l$. Curved surface area is $\\pi r l$.']],
    ex: [{ tag: 'Board 3 marks', q: 'Find two positive numbers $x$ and $y$ such that $x + y = 12$ and $xy^2$ is maximum.',
      steps: ['$x = 12 - y$, so $P = xy^2 = (12 - y)y^2 = 12y^2 - y^3$, with $0 < y < 12$.', '$\\dfrac{dP}{dy} = 24y - 3y^2 = 3y(8 - y)$.', '$\\dfrac{dP}{dy} = 0$ gives $y = 8$ (as $y > 0$).', '$\\dfrac{d^2P}{dy^2} = 24 - 6y$. At $y = 8$ this is $-24 < 0$, so $P$ is maximum.', '$x = 12 - 8 = 4$ and $P = 4 \\times 64 = 256$.'],
      ans: 'The numbers are $x = 4$ and $y = 8$. The maximum value of $xy^2$ is $256$.' },
    { tag: 'Board 5 marks', q: 'A square sheet of tin of side $24$ cm is made into an open box by cutting a square of side $x$ cm from each corner and folding up the flaps. Find $x$ for which the volume is maximum, and the maximum volume.',
      steps: ['The box has a square base of side $(24 - 2x)$ cm and height $x$ cm, with $0 < x < 12$.', '$V = x(24 - 2x)^2 = 4x^3 - 96x^2 + 576x$.', '$\\dfrac{dV}{dx} = 12x^2 - 192x + 576 = 12(x - 4)(x - 12)$.', '$\\dfrac{dV}{dx} = 0$ gives $x = 4$ or $x = 12$. Reject $x = 12$, since the base would have side $0$.', '$\\dfrac{d^2V}{dx^2} = 24x - 192$. At $x = 4$ this is $-96 < 0$, so $V$ is maximum.', '$V = 4 \\times (24 - 8)^2 = 4 \\times 256 = 1024$.'],
      ans: 'Cut squares of side $4$ cm. The maximum volume is $1024$ cm³.' },
    { tag: 'Board 5 marks', q: 'Show that a closed right circular cylinder of given volume has the least total surface area when its height equals its diameter. Hence find the least surface area when the volume is $54\\pi$ cm³.',
      steps: ['Let the radius be $r$ and the height $h$. $V = \\pi r^2 h$ is fixed, so $h = \\dfrac{V}{\\pi r^2}$.', '$S = 2\\pi r^2 + 2\\pi r h = 2\\pi r^2 + \\dfrac{2V}{r}$.', '$\\dfrac{dS}{dr} = 4\\pi r - \\dfrac{2V}{r^2}$. Setting it to $0$ gives $V = 2\\pi r^3$.', '$\\dfrac{d^2S}{dr^2} = 4\\pi + \\dfrac{4V}{r^3} > 0$, so $S$ is least.', 'Then $h = \\dfrac{V}{\\pi r^2} = \\dfrac{2\\pi r^3}{\\pi r^2} = 2r$, the diameter.', 'For $V = 54\\pi$: $2\\pi r^3 = 54\\pi$, so $r = 3$ cm and $h = 6$ cm.', '$S = 2\\pi(9) + 2\\pi(3)(6) = 18\\pi + 36\\pi = 54\\pi$.'],
      ans: 'The surface area is least when $h = 2r$. For $V = 54\\pi$ cm³ the least surface area is $54\\pi$ cm².' }],
    rules: [['One variable before you differentiate.', 'If two variables remain, you have not used the given condition yet.'],
      ['Always show the second derivative (or the sign change).', 'Without this line the answer is only a critical point, and the proof marks are lost.'],
      ['For distances, optimise the square of the distance.', 'This works because the distance is positive, so both are least at the same point.']],
    hooks: [['Draw, name, link, differentiate, prove, answer.', 'The six lines of every optimisation answer.'],
      ['Square wins, height equals diameter.', 'Rectangle of fixed perimeter with greatest area is a square. Closed cylinder of fixed volume with least surface has $h = 2r$.']],
    mist: ['Differentiating a quantity that still has two variables.', 'Not rejecting a root that gives a zero or negative length.', 'Stopping at the value of $x$ when the question asks for the maximum volume or the dimensions.', 'Missing units in the final answer.'],
    board: 'The 5 mark long answer of this chapter: boxes, cylinders, cones in spheres, rectangles in circles, windows, wires cut into two pieces, and nearest points on a curve. Case-based questions use the same ideas with a story.',
    jee: 'Geometric optimisation with a twist: areas of triangles or rectangles under curves, shortest distances between a point and a curve, and maximum or minimum of expressions in $\\sin\\theta$ and $\\cos\\theta$.',
    sim: 'optim' });
  T.push({
    id: 'tan', icon: '📐', name: 'Tangents and normals (JEE / enrichment, beyond CBSE 2025-26)',
    idea: 'This topic was removed from the rationalised NCERT book and is not examined by CBSE in 2025-26. NTA dropped it by name from the JEE Main syllabus in 2024, but JEE Advanced keeps it and JEE Main questions on conics lean on the same idea. The derivative at a point is the slope of the tangent to the curve there. The normal is the line through the same point that is perpendicular to the tangent. Approximations by differentials were removed too and are noted in the last formula.',
    f: [['m = \\left.\\dfrac{dy}{dx}\\right|_{(x_0,\\,y_0)}', 'Slope of the tangent at the point $(x_0, y_0)$ of the curve.'],
      ['y - y_0 = m(x - x_0)', 'Equation of the tangent.'],
      ['y - y_0 = -\\dfrac{1}{m}(x - x_0)', 'Equation of the normal, for $m \\ne 0$. If $m = 0$ the normal is the vertical line $x = x_0$.'],
      ['\\dfrac{dy}{dx} = 0', 'Tangent parallel to the x-axis. If $\\dfrac{dx}{dy} = 0$ the tangent is parallel to the y-axis.'],
      ['\\tan\\theta = \\left|\\dfrac{m_1 - m_2}{1 + m_1 m_2}\\right|', 'Angle between two curves at a common point: the angle between their tangents there.'],
      ['m_1 m_2 = -1', 'The curves cut at right angles (orthogonally).'],
      ['\\Delta y \\approx f\'(x)\\,\\Delta x', 'Approximation by differentials (also removed from CBSE): $f(x + \\Delta x) \\approx f(x) + f\'(x)\\,\\Delta x$.']],
    ex: [{ tag: 'JEE / enrichment', q: 'Find the equations of the tangent and the normal to the curve $y = x^3 - 2x + 3$ at the point where $x = 1$.',
      steps: ['At $x = 1$: $y = 1 - 2 + 3 = 2$. The point is $(1, 2)$.', '$\\dfrac{dy}{dx} = 3x^2 - 2$, so the slope of the tangent at $x = 1$ is $m = 1$.', 'Tangent: $y - 2 = 1(x - 1)$, that is $y = x + 1$.', 'Slope of the normal $= -\\dfrac{1}{m} = -1$.', 'Normal: $y - 2 = -(x - 1)$, that is $x + y = 3$.'],
      ans: 'Tangent: $x - y + 1 = 0$. Normal: $x + y - 3 = 0$.' },
    { tag: 'JEE / enrichment', q: 'Find the points on the curve $y = x^3 - 3x^2 - 9x + 7$ at which the tangent is parallel to the x-axis.',
      steps: ['$\\dfrac{dy}{dx} = 3x^2 - 6x - 9 = 3(x - 3)(x + 1)$.', 'Tangent parallel to the x-axis means $\\dfrac{dy}{dx} = 0$, so $x = 3$ or $x = -1$.', 'At $x = 3$: $y = 27 - 27 - 27 + 7 = -20$.', 'At $x = -1$: $y = -1 - 3 + 9 + 7 = 12$.'],
      ans: 'The points are $(3, -20)$ and $(-1, 12)$.' },
    { tag: 'JEE', q: 'Find the angle between the curves $y^2 = 4x$ and $x^2 = 4y$ at their point of intersection $(4, 4)$.',
      steps: ['For $y^2 = 4x$: $2y\\,\\dfrac{dy}{dx} = 4$, so $\\dfrac{dy}{dx} = \\dfrac{2}{y}$. At $(4, 4)$, $m_1 = \\dfrac{1}{2}$.', 'For $x^2 = 4y$: $\\dfrac{dy}{dx} = \\dfrac{x}{2}$. At $(4, 4)$, $m_2 = 2$.', '$\\tan\\theta = \\left|\\dfrac{m_2 - m_1}{1 + m_1 m_2}\\right| = \\dfrac{2 - \\frac{1}{2}}{1 + 1} = \\dfrac{3}{4}$.'],
      ans: '$\\theta = \\tan^{-1}\\dfrac{3}{4}$.' }],
    rules: [['Find the point first, then the slope at that point.', 'If only $x_0$ is given, compute $y_0$ from the curve before writing the line.'],
      ['Normal slope is the negative reciprocal of the tangent slope.', 'If the tangent is horizontal ($m = 0$), the normal is $x = x_0$, not a line with slope “$-\\dfrac{1}{0}$”.']],
    hooks: [['Tangent touches, normal stands up.', 'Tangent slope $m$, normal slope $-\\dfrac{1}{m}$, same point.']],
    mist: ['Leaving the slope as a function of $x$ and not putting in the point.', 'Using the tangent slope for the normal.', 'Writing this topic in a CBSE board answer where it is not asked. It is for JEE only.'],
    board: 'Not in the CBSE 2025-26 syllabus. No board question is set on tangents, normals or approximations.',
    jee: 'Equation of a tangent or normal, tangents from an external point, tangents parallel or perpendicular to a given line, the angle between two curves, and the condition for orthogonal curves.',
    sim: 'tests' });

  M12start({
    id: 'ch6', n: 6, title: 'Application of Derivatives',
    start: {
      lead: 'This chapter belongs to the Calculus unit, the largest unit of the CBSE paper, and it usually supplies one long word problem on maxima and minima. Everything hangs on one idea: the sign of $f\'(x)$ tells you whether $f$ is rising or falling, and where that sign changes you find a maximum or a minimum.',
      steps: [['Revise differentiation.', 'Chain rule, product rule, quotient rule and the derivatives of trigonometric, exponential and logarithmic functions must be automatic.'],
        ['Start with rates of change.', 'Write the formula, differentiate with respect to $t$, then substitute.'],
        ['Learn the sign chart.', 'Factorise $f\'(x)$, mark its zeros on a number line and read off where $f$ increases and decreases.'],
        ['Do local maxima and minima both ways.', 'First derivative test (sign change) and second derivative test (sign of $f\'\'$).'],
        ['Closed intervals next.', 'Compare $f$ at the critical points and at the two endpoints.'],
        ['Finish with word problems.', 'Draw the figure, write the quantity in one variable, differentiate, and prove it is a maximum or a minimum.'],
        ['JEE students add tangents and normals.', 'This part is not in the CBSE 2025-26 syllabus; it helps in JEE coordinate geometry and JEE Advanced.']],
      note: 'CBSE 2025-26 names: rate of change of quantities, increasing and decreasing functions, maxima and minima (first derivative test motivated geometrically and second derivative test given as a provable tool), and simple problems that show the basic principles in real-life situations. The rationalised book removed tangents and normals, and approximations (differentials and errors).',
      facts: [['\\dfrac{dy}{dt} = \\dfrac{dy}{dx}\\cdot\\dfrac{dx}{dt}', 'Related rates: the chain rule'],
        ['f\'(x) > 0 \\Rightarrow f \\text{ increasing}', 'and $f\'(x) < 0$ means decreasing'],
        ['f\'(c) = 0,\\ f\'\'(c) < 0', 'local maximum at $x = c$'],
        ['f\'(c) = 0,\\ f\'\'(c) > 0', 'local minimum at $x = c$'],
        ['f\': +\\to - \\ \\text{max},\\quad -\\to + \\ \\text{min}', 'First derivative test'],
        ['\\dfrac{dV}{dt} = 4\\pi r^2\\,\\dfrac{dr}{dt}', 'Sphere: the most used rate']],
      board: ['One 5 mark word problem, plus short ones', 'Expect a 5 mark optimisation problem or a case-based question, a 2 or 3 mark question on rates or on increasing and decreasing intervals, and one or two MCQs.'],
      jee: 'JEE Main asks monotonicity of mixed functions, the number of local maxima and minima, and greatest and least values, usually blended with other chapters. Tangents and normals are no longer named in the JEE Main syllabus.' },
    T: T,
    SIMS: [{ id: 'rates', icon: '⏱️', title: 'Related rates', desc: 'Pick a circle, sphere, ladder or cone, set the size and the given rate, and read the chain-rule working.' },
      { id: 'incdec', icon: '📈', title: 'Increasing and decreasing intervals', desc: 'Change $a$ and $b$ in $f(x) = x^3 + ax^2 + bx$ and watch the sign chart of $f\'(x)$ under the graph.' },
      { id: 'tests', icon: '🔍', title: 'First and second derivative tests', desc: 'Choose a function, move the point, and see $f$, $f\'$, $f\'\'$ and how each critical point is classified.' },
      { id: 'optim', icon: '📦', title: 'Optimisation', desc: 'Open box, rectangle of fixed perimeter or cylinder of fixed volume: move the size and find the best value on the curve.' },
      { id: 'absint', icon: '📏', title: 'Absolute maximum and minimum on [a, b]', desc: 'Slide the endpoints $a$ and $b$ and compare $f$ at the critical points and the endpoints.' }],
    S: { rmode: 'circle', rsz: 4, rrt: 2, ia: 0, ib: -3, tf: 'c', tx: 0.5, om: 'box', os: 24, op: 20, af: 'c', aa: -1, ab: 3 },
    SIM: SIM,
    sheet: [{ title: 'Mensuration formulas used in rate and optimisation problems', head: ['Shape', 'Formulas', 'Rate with respect to time'],
      rows: [['Circle', '$A = \\pi r^2$, $C = 2\\pi r$', '$\\dfrac{dA}{dt} = 2\\pi r\\,\\dfrac{dr}{dt}$'],
        ['Square, side $x$', '$A = x^2$, $P = 4x$', '$\\dfrac{dA}{dt} = 2x\\,\\dfrac{dx}{dt}$'],
        ['Cube, edge $x$', '$V = x^3$, $S = 6x^2$', '$\\dfrac{dV}{dt} = 3x^2\\,\\dfrac{dx}{dt}$'],
        ['Sphere', '$V = \\dfrac{4}{3}\\pi r^3$, $S = 4\\pi r^2$', '$\\dfrac{dV}{dt} = 4\\pi r^2\\,\\dfrac{dr}{dt}$'],
        ['Cylinder', '$V = \\pi r^2 h$, $S = 2\\pi r^2 + 2\\pi r h$', 'Use the product rule if both $r$ and $h$ change.'],
        ['Cone', '$V = \\dfrac{1}{3}\\pi r^2 h$, $l^2 = r^2 + h^2$', 'Write $r$ in terms of $h$ by similar triangles first.'],
        ['Ladder, length $l$', '$x^2 + y^2 = l^2$', '$\\dfrac{dy}{dt} = -\\dfrac{x}{y}\\cdot\\dfrac{dx}{dt}$']] },
    { title: 'Which test to use', head: ['Situation', 'Method', 'Conclusion'],
      rows: [['Increasing or decreasing', 'Sign of $f\'(x)$ on each interval between critical points', '$f\' > 0$ increasing, $f\' < 0$ decreasing'],
        ['Local maximum or minimum', 'First derivative test: sign of $f\'$ before and after $c$', '+ to − maximum, − to + minimum, no change neither'],
        ['Local maximum or minimum', 'Second derivative test: sign of $f\'\'(c)$', '$f\'\'(c) < 0$ maximum, $f\'\'(c) > 0$ minimum, $f\'\'(c) = 0$ test fails'],
        ['Closed interval $[a, b]$', 'Values of $f$ at critical points in $(a, b)$ and at $a$, $b$', 'Largest value is the absolute maximum, smallest is the absolute minimum'],
        ['Word problem', 'One variable, $\\dfrac{dQ}{dx} = 0$, then the second derivative', 'State the maximum or minimum with units']],
      note: 'A critical point is a point of the domain where $f\'(x) = 0$ or where $f$ is not differentiable.' },
    { title: 'Standard optimisation results (derive them in the exam, do not quote them)', head: ['Problem', 'Result'],
      rows: [['Rectangle of given perimeter, greatest area', 'It is a square.'],
        ['Rectangle of greatest area in a circle of radius $r$', 'A square of side $r\\sqrt{2}$.'],
        ['Open box from a square sheet of side $l$', 'Cut $x = \\dfrac{l}{6}$, greatest volume $\\dfrac{2l^3}{27}$.'],
        ['Closed cylinder of given volume, least surface area', 'Height equals diameter, $h = 2r$.'],
        ['Cylinder of greatest volume in a sphere of radius $R$', 'Height $h = \\dfrac{2R}{\\sqrt{3}}$.'],
        ['Cone of greatest volume in a sphere of radius $R$', 'Height $h = \\dfrac{4R}{3}$.'],
        ['Two positive numbers with a given sum, greatest product', 'The numbers are equal.']] }],
    exam: { lead: 'The marks in this chapter come from clean method lines: the derivative, the critical points, the test and a final sentence with units.',
      memory: ['The chain rule for related rates, $\\dfrac{dy}{dt} = \\dfrac{dy}{dx}\\cdot\\dfrac{dx}{dt}$, and the volume and surface formulas of a sphere, cone, cylinder and cube.',
        'The test for increasing and decreasing functions in terms of the sign of $f\'(x)$.',
        'The first derivative test with its three cases.',
        'The second derivative test, including the case $f\'\'(c) = 0$ where it fails.',
        'The working rule for absolute maximum and minimum on $[a, b]$.',
        'The six lines of an optimisation answer: figure, variables, one-variable function, derivative equal to zero, second derivative, final answer with units.'],
      board: ['Differentiate first and substitute the given values only afterwards. Write the units of the rate.', 'For intervals of increase and decrease, show the factorised $f\'(x)$, the critical points and a sign for each interval. Answer in interval notation.', 'In a maxima and minima word problem always write the second derivative line. The words “so it is maximum” without a test lose marks.', 'Draw a labelled figure for every geometric word problem.', 'In a “show that” question (for example height equals diameter), end with the exact statement asked.', 'Do not use tangents, normals or approximations in board answers. They are outside the 2025-26 syllabus.'],
      jee: ['Check endpoints and points where $f\'$ does not exist (modulus, cube roots) as well as the zeros of $f\'$.', 'For the number of maxima and minima, draw the sign chart of $f\'$ and count the sign changes. Repeated factors with even power do not count.', 'For distances, minimise the square of the distance.', 'Tangent and normal questions: find the point, then the slope, then the line. Parametric curves need $\\dfrac{dy}{dx} = \\dfrac{dy/dt}{dx/dt}$.', 'Expressions like $a\\sin x + b\\cos x$ have greatest value $\\sqrt{a^2 + b^2}$ and least value $-\\sqrt{a^2 + b^2}$. No calculus is needed.'],
      plan: [['Days 1 to 2', 'Rates of change. Do ten related-rates problems: circle, sphere, cube, ladder, cone, a point moving on a curve, marginal cost and revenue. Use the Related rates lab to check your working.'],
        ['Days 3 to 4', 'Increasing and decreasing functions. Practise sign charts for cubics, then for trigonometric, exponential and logarithmic functions.'],
        ['Days 5 to 6', 'Local maxima and minima by both tests, then absolute maximum and minimum on closed intervals.'],
        ['Days 7 to 9', 'Optimisation word problems. Write out fifteen full 5 mark answers, timing each at eight minutes. JEE students add one day for tangents and normals.']] }
  });
})();
