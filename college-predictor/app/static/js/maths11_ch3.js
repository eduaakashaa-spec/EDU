/* Maths Studio (Class 11): Chapter 3, Trigonometric Functions. Data and labs for maths11_core.js. */
(function () {
  'use strict';
  var H = window.M11H, S = H.S;
  var PI = Math.PI, RAD = PI / 180, NAVY = '#0e3a8a', OR = '#ff6b0a', INK = '#14213d', GREY = '#5b6785', GREEN = '#1f8b5c', RED = '#c23a3a', VIO = '#6d28d9';
  var SIM = {};
  function gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = a % b; a = b; b = t; } return a || 1; }
  /* k·π/d as TeX (k, d integers) */
  function piT(k, d) { if (k === 0) return '0'; var g = gcd(k, d), n = Math.abs(k / g), m = d / g, s = k < 0 ? '-' : '', top = (n === 1 ? '' : n) + '\\pi'; return m === 1 ? s + top : s + '\\dfrac{' + top + '}{' + m + '}'; }
  /* an angle in degrees as a multiple of π (TeX), exact when the degree value is a whole number */
  function radT(d) { return Math.abs(d - Math.round(d)) < 1e-9 ? piT(Math.round(d), 180) : tn(d * RAD, 4); }
  function tn(x, d) { if (!isFinite(x)) return '\\text{not defined}'; var v = +(+x).toFixed(d == null ? 4 : d); if (v === 0) v = 0; return String(v); }
  function tb(x, d) { var s = tn(x, d); return s.charAt(0) === '-' ? '(' + s + ')' : s; }
  function dg(d) { return tn(d, 2) + '^\\circ'; }
  function out(id, lines) { var o = H.$('#' + id); if (o) o.innerHTML = lines.map(function (l) { return '<div style="margin:5px 0">' + l + '</div>'; }).join(''); }
  /* trigonometric values for an angle in degrees; NaN where not defined */
  function val(f, d) {
    var s = Math.sin(d * RAD), c = Math.cos(d * RAD);
    if (Math.abs(s) < 1e-12) s = 0; if (Math.abs(c) < 1e-12) c = 0;
    if (f === 'sin') return s; if (f === 'cos') return c;
    if (f === 'tan') return c === 0 ? NaN : s / c; if (f === 'cot') return s === 0 ? NaN : c / s;
    if (f === 'sec') return c === 0 ? NaN : 1 / c; return s === 0 ? NaN : 1 / s;
  }
  function norm(d) { return ((d % 360) + 360) % 360; }
  function ref(d) { var n = norm(d); return n <= 90 ? n : n <= 180 ? 180 - n : n <= 270 ? n - 180 : 360 - n; }
  function quadOf(d) { var n = norm(d); return n % 90 === 0 ? 0 : Math.floor(n / 90) + 1; }
  var E = {
    sin: { 0: '0', 15: '\\dfrac{\\sqrt{3}-1}{2\\sqrt{2}}', 30: '\\dfrac{1}{2}', 45: '\\dfrac{1}{\\sqrt{2}}', 60: '\\dfrac{\\sqrt{3}}{2}', 75: '\\dfrac{\\sqrt{3}+1}{2\\sqrt{2}}', 90: '1' },
    tan: { 0: '0', 15: '2-\\sqrt{3}', 30: '\\dfrac{1}{\\sqrt{3}}', 45: '1', 60: '\\sqrt{3}', 75: '2+\\sqrt{3}' },
    sec: { 0: '1', 15: '\\sqrt{6}-\\sqrt{2}', 30: '\\dfrac{2}{\\sqrt{3}}', 45: '\\sqrt{2}', 60: '2', 75: '\\sqrt{6}+\\sqrt{2}' }
  };
  /* exact value as TeX, or '' when the angle has no simple exact value */
  function exact(f, d) {
    var v = val(f, d); if (!isFinite(v)) return '\\text{not defined}'; if (Math.abs(v) < 1e-9) return '0';
    var r = +ref(d).toFixed(6), base = f === 'sin' ? E.sin[r] : f === 'cos' ? E.sin[90 - r] : f === 'tan' ? E.tan[r] : f === 'cot' ? E.tan[90 - r] : f === 'sec' ? E.sec[r] : E.sec[90 - r];
    if (base == null) return '';
    if (v < 0) return '-' + (base.indexOf('\\dfrac') === 0 || !/[+-]/.test(base) ? base : '(' + base + ')');
    return base;
  }
  var FN = ['sin', 'cos', 'tan', 'cot', 'sec', 'csc'];
  var FT = { sin: '\\sin', cos: '\\cos', tan: '\\tan', cot: '\\cot', sec: '\\sec', csc: '\\text{cosec}\\,' };
  var FU = { sin: 'sin', cos: 'cos', tan: 'tan', cot: 'cot', sec: 'sec', csc: 'cosec' };

  /* ---- lab 1: degrees, radians and arc length ---- */
  SIM.radian = {
    html: function () {
      return H.slider('rd', 'angle $\\theta$', 0, 360, 1, '°') + H.slider('rr', 'radius $r$', 1, 10, 0.5, ' cm') +
        '<div class="oc-ctl">' + H.btn('r1', 'Show 1 radian') + H.btn('r90', 'Quarter turn') + H.btn('r180', 'Half turn') + '</div>' + H.canvas('radian-cv', 300) + '<div class="oc-out" id="radian-out"></div>';
    },
    act: function (n) { if (n === 'r1') S.rd = 57.3; if (n === 'r90') S.rd = 90; if (n === 'r180') S.rd = 180; },
    update: function () {
      var C = H.ctx2d('radian-cv'); if (!C) return;
      var g = C.g, d = Math.max(0, Math.min(360, +S.rd)), r = Math.max(0.5, +S.rr), th = d * RAD, cx = C.w / 2, cy = 122, R = Math.min(100, C.w * 0.3);
      g.strokeStyle = '#c9d1e3'; g.lineWidth = 1.5; g.beginPath(); g.arc(cx, cy, R, 0, 2 * PI); g.stroke();
      if (d > 0) {
        g.fillStyle = 'rgba(255,107,10,.16)'; g.beginPath(); g.moveTo(cx, cy); g.arc(cx, cy, R, 0, -th, true); g.closePath(); g.fill();
        g.strokeStyle = OR; g.lineWidth = 5; g.beginPath(); g.arc(cx, cy, R, 0, -th, true); g.stroke();
        g.strokeStyle = INK; g.lineWidth = 1.4; g.beginPath(); g.arc(cx, cy, 20, 0, -th, true); g.stroke();
      }
      H.line(g, cx, cy, cx + R, cy, NAVY, 2.4); H.line(g, cx, cy, cx + R * Math.cos(th), cy - R * Math.sin(th), NAVY, 2.4); H.dot(g, cx, cy, INK, 3);
      H.labIn(g, 'r = ' + H.fx(r, 1) + ' cm', cx + R / 2, cy + 15, NAVY, 'center', 'bold 11px sans-serif', C.w);
      var mx = cx + (R + 16) * Math.cos(th / 2), my = cy - (R + 16) * Math.sin(th / 2);
      if (d > 0) H.labIn(g, 'l = ' + H.fx(r * th, 2) + ' cm', mx, my + 4, OR, mx < cx ? 'right' : 'left', 'bold 12px sans-serif', C.w);
      H.labIn(g, 'θ', cx + 26 * Math.cos(th / 2) - 3, cy - 26 * Math.sin(th / 2) + 4, INK, 'left', 'italic 13px serif', C.w);
      /* degree and radian ruler */
      var y0 = C.h - 42, x0 = 24, x1 = C.w - 24, X = function (v) { return x0 + v / 360 * (x1 - x0); };
      H.line(g, x0, y0, x1, y0, INK, 1.4);
      [[0, '0'], [90, 'π/2'], [180, 'π'], [270, '3π/2'], [360, '2π']].forEach(function (t) { H.line(g, X(t[0]), y0 - 5, X(t[0]), y0 + 5, INK, 1.2); H.lab(g, t[1], X(t[0]), y0 - 9, NAVY, 'center', 'bold 11px sans-serif'); H.lab(g, t[0] + '°', X(t[0]), y0 + 18, GREY, 'center', '10px sans-serif'); });
      [30, 45, 60, 120, 135, 150, 210, 225, 240, 300, 315, 330].forEach(function (v) { H.line(g, X(v), y0 - 3, X(v), y0 + 3, GREY, 1); });
      H.dot(g, X(d), y0, OR, 6);
      var l = r * th, wrong = r * d, whole = Math.abs(d - Math.round(d)) < 1e-9;
      out('radian-out', [
        '<b>Convert to radians:</b> ' + H.tex('\\theta=' + dg(d) + '\\times\\dfrac{\\pi}{180^\\circ}' + (whole ? '=' + radT(d) : '') + '\\approx ' + tn(th, 4)) + ' rad',
        '<b>Arc length:</b> ' + H.tex('l=r\\theta=' + tn(r, 2) + '\\times' + tn(th, 4) + '=' + tn(l, 3)) + ' cm',
        '<b>Check:</b> ' + H.tex('\\theta=\\dfrac{l}{r}=\\dfrac{' + tn(l, 3) + '}{' + tn(r, 2) + '}=' + tn(th, 4)) + ' rad. ' + (d > 0 ? 'The arc is ' + H.fx(th, 3) + ' radii long, whatever the radius.' : 'With no turn there is no arc.'),
        d > 0 ? '<b style="color:' + RED + '">Tempting slip:</b> ' + H.tex('r\\times' + tn(d, 2) + '=' + tn(wrong, 2)) + ' cm uses degrees in ' + H.tex('l=r\\theta') + '. That is about 57.3 times too long.' : '',
        Math.abs(d - 57.3) < 0.05 ? 'At about ' + H.tex('57.3^\\circ') + ' the arc equals the radius: this angle is <b>1 radian</b>.' : ''
      ].filter(Boolean));
    }
  };

  /* ---- lab 2: the unit circle and signs ---- */
  SIM.unit = {
    html: function () { return H.slider('ud', 'angle $\\theta$', -360, 720, 15, '°') + H.canvas('unit-cv', 320) + '<div class="oc-out" id="unit-out"></div>'; },
    update: function () {
      var C = H.ctx2d('unit-cv'); if (!C) return;
      var g = C.g, d = +S.ud, th = d * RAD, R = Math.min(C.h / 2 - 30, C.w / 2 - 50), cx = C.w / 2, cy = C.h / 2, q = quadOf(d), i;
      var Q = [[1, 'All +', 1, -1], [2, 'sin, cosec +', -1, -1], [3, 'tan, cot +', -1, 1], [4, 'cos, sec +', 1, 1]];
      Q.forEach(function (t) { var on = t[0] === q; H.labIn(g, (t[0] === 1 ? 'I' : t[0] === 2 ? 'II' : t[0] === 3 ? 'III' : 'IV') + ': ' + t[1], t[2] > 0 ? C.w - 8 : 8, t[3] < 0 ? 16 : C.h - 8, on ? OR : '#9aa5bf', t[2] > 0 ? 'right' : 'left', (on ? 'bold ' : '') + '11px sans-serif', C.w); });
      H.line(g, cx - R - 18, cy, cx + R + 18, cy, INK, 1.2); H.line(g, cx, cy - R - 14, cx, cy + R + 14, INK, 1.2);
      g.strokeStyle = '#9aa5bf'; g.lineWidth = 1.6; g.beginPath(); g.arc(cx, cy, R, 0, 2 * PI); g.stroke();
      H.lab(g, '(1, 0)', cx + R + 4, cy + 14, GREY, 'left', '10px sans-serif'); H.lab(g, '(0, 1)', cx + 4, cy - R - 4, GREY, 'left', '10px sans-serif');
      /* rotation path, a spiral when the angle is more than one turn */
      g.strokeStyle = VIO; g.lineWidth = 1.6; g.beginPath();
      var n = Math.max(2, Math.round(Math.abs(d) / 3));
      for (i = 0; i <= n; i++) { var a = th * i / n, rr = 18 + 9 * Math.abs(a) / (2 * PI); if (i) g.lineTo(cx + rr * Math.cos(a), cy - rr * Math.sin(a)); else g.moveTo(cx + rr, cy); }
      g.stroke();
      var c = Math.cos(th), s = Math.sin(th), px = cx + R * c, py = cy - R * s;
      H.line(g, cx, cy, px, py, INK, 1.6);
      H.line(g, cx, cy, px, cy, NAVY, 4); H.line(g, px, cy, px, py, OR, 4); H.dot(g, px, py, INK, 5);
      H.labIn(g, 'P(' + H.fx(c, 3) + ', ' + H.fx(s, 3) + ')', px + (c >= 0 ? 8 : -8), py + (s >= 0 ? -8 : 16), INK, c >= 0 ? 'left' : 'right', 'bold 12px sans-serif', C.w);
      H.labIn(g, 'cos θ', (cx + px) / 2, cy + (s >= 0 ? 15 : -7), NAVY, 'center', 'bold 11px sans-serif', C.w);
      H.labIn(g, 'sin θ', px + (c >= 0 ? 6 : -6), (cy + py) / 2 + 4, OR, c >= 0 ? 'left' : 'right', 'bold 11px sans-serif', C.w);
      var nd = norm(d), r0 = ref(d);
      var rows = FN.map(function (f) { var e = exact(f, d), v = val(f, d); return '<tr><td>' + H.tex(FT[f] + '\\theta') + '</td><td>' + (e ? H.tex(e.replace(/\\tfrac/g, '\\dfrac')) : '–') + '</td><td>' + (isFinite(v) ? H.fx(v, 4) : '<b style="color:' + RED + '">not defined</b>') + '</td></tr>'; }).join('');
      out('unit-out', [
        H.tex('\\theta=' + dg(d) + '=' + radT(d)) + ' rad' + (nd !== d ? '. Remove whole turns: ' + H.tex(dg(d) + (d - nd > 0 ? '-' : '+') + tn(Math.abs(d - nd), 0) + '^\\circ=' + dg(nd)) + ', the same point P.' : '.'),
        q ? 'P is in <b>quadrant ' + ['', 'I', 'II', 'III', 'IV'][q] + '</b>. Reference angle (to the x-axis): ' + H.tex(dg(r0)) + '. Positive here: ' + ['', 'all six', 'sin and cosec', 'tan and cot', 'cos and sec'][q] + '.' : 'P is on an axis, so one coordinate is 0 and two of the six functions are not defined.',
        '<div class="oc-scroll"><table class="oc-tbl"><tr><th>Function</th><th>Exact</th><th>Decimal</th></tr>' + rows + '</table></div>',
        '<b>Identity check:</b> ' + H.tex('\\sin^2\\theta+\\cos^2\\theta=' + tb(s, 4) + '^2+' + tb(c, 4) + '^2=' + tn(s * s + c * c, 4)) + ', because P lies on ' + H.tex('x^2+y^2=1') + '.'
      ]);
    }
  };

  /* ---- lab 3: graphs and periods ---- */
  var PER = { sin: 2, cos: 2, sec: 2, csc: 2, tan: 1, cot: 1 };
  var DOM = { sin: '\\mathbb{R}', cos: '\\mathbb{R}', tan: 'x\\ne(2n+1)\\dfrac{\\pi}{2}', sec: 'x\\ne(2n+1)\\dfrac{\\pi}{2}', cot: 'x\\ne n\\pi', csc: 'x\\ne n\\pi' };
  var RNG = { sin: '[-1,1]', cos: '[-1,1]', tan: '\\mathbb{R}', cot: '\\mathbb{R}', sec: '(-\\infty,-1]\\cup[1,\\infty)', csc: '(-\\infty,-1]\\cup[1,\\infty)' };
  SIM.graph = {
    html: function () {
      return '<div class="oc-ctl">' + H.pills('gf', FN.map(function (f) { return [f, '$y=' + FT[f] + ' x$']; })) + '</div>' + H.slider('gb', '$b$ in $y=f(bx)$', 0.5, 3, 0.5) + H.slider('gx', '$x$', -360, 360, 15, '°') +
        H.canvas('graph-cv', 300) + '<div class="oc-out" id="graph-out"></div>';
    },
    update: function () {
      var C = H.ctx2d('graph-cv'); if (!C) return;
      var f = PER[S.gf] ? S.gf : 'sin', b = Math.max(0.5, +S.gb), d = +S.gx, small = f === 'sin' || f === 'cos', g = C.g;
      var ax = H.axes(C, { xmin: -2 * PI - 0.2, xmax: 2 * PI + 0.2, ymin: small ? -1.6 : -4, ymax: small ? 1.6 : 4, xl: 'x', yl: 'y', pi: true });
      var base = function (x) { return val(f, x / RAD); }, F = function (x) { return val(f, b * x / RAD); };
      if (!small) { H.line(g, ax.l, ax.Y(1), ax.r, ax.Y(1), '#e3d7c4', 1, [4, 4]); H.line(g, ax.l, ax.Y(-1), ax.r, ax.Y(-1), '#e3d7c4', 1, [4, 4]); }
      if (b !== 1) H.curve(C, ax, base, '#c9d1e3', 1.6);
      H.curve(C, ax, F, NAVY, 2.4);
      var k = Math.round(2 * b), P = PER[f], pT = piT(2 * P, k), pv = P * PI / b;
      /* shade one period starting at 0 */
      g.fillStyle = 'rgba(255,107,10,.10)'; g.fillRect(ax.X(0), ax.t, ax.X(Math.min(pv, ax.o.xmax)) - ax.X(0), ax.b - ax.t);
      var x = d * RAD, y = F(x);
      if (isFinite(y) && Math.abs(y) <= ax.o.ymax) { H.line(g, ax.X(x), ax.Y(0), ax.X(x), ax.Y(y), OR, 1.2, [4, 3]); H.dot(g, ax.X(x), ax.Y(y), OR, 6); }
      else H.line(g, ax.X(x), ax.t, ax.X(x), ax.b, RED, 1.2, [4, 3]);
      var name = 'y = ' + FU[f] + (b === 1 ? ' x' : ' ' + H.fx(b, 1) + 'x');
      H.labIn(g, name, ax.l + 8, ax.t + 12, NAVY, 'left', 'bold 12px sans-serif', C.w);
      if (b !== 1) H.labIn(g, 'grey: y = ' + FU[f] + ' x', ax.l + 8, ax.t + 27, GREY, 'left', '11px sans-serif', C.w);
      var bT = b === 1 ? '' : (k % 2 === 0 ? String(k / 2) : '\\tfrac{' + k + '}{2}'), bd = b * d, e = exact(f, bd);
      out('graph-out', [
        '<b>' + H.tex('y=' + FT[f] + ' x') + ':</b> domain ' + H.tex(DOM[f]) + ', range ' + H.tex(RNG[f]) + ', period ' + H.tex(P === 2 ? '2\\pi' : '\\pi') + '.',
        '<b>Period of</b> ' + H.tex('y=' + FT[f] + ' ' + (bT ? bT : '') + 'x') + ': ' + H.tex('\\dfrac{' + (P === 2 ? '2\\pi' : '\\pi') + '}{' + (bT || '1') + '}=' + pT) + '. ' + (b > 1 ? 'A bigger b squeezes the graph: it repeats sooner.' : b < 1 ? 'A b less than 1 stretches the graph: it repeats later.' : 'This is the basic graph.') + ' The shaded strip is one period.',
        '<b>Value at</b> ' + H.tex('x=' + dg(d) + '=' + radT(d)) + ': ' + H.tex(FT[f] + '(' + (bT ? bT + '\\times ' : '') + dg(d) + ')=' + FT[f] + '(' + dg(bd) + ')' + (e ? '=' + e : '') + (isFinite(y) && e !== '\\text{not defined}' && !/^-?\d+$/.test(e) ? '\\approx ' + tn(y, 4) : '')),
        !isFinite(y) ? 'The graph has a vertical asymptote here: the function is not defined at this x.' : ''
      ].filter(Boolean));
    }
  };

  /* ---- lab 4: allied angles ---- */
  var AL = {
    m: { p: '$-x$', t: '-x', a: function (x) { return -x; }, k: 0, q: 4 },
    p2m: { p: '$\\tfrac{\\pi}{2}-x$', t: '\\dfrac{\\pi}{2}-x', a: function (x) { return 90 - x; }, k: 1, q: 1 },
    p2p: { p: '$\\tfrac{\\pi}{2}+x$', t: '\\dfrac{\\pi}{2}+x', a: function (x) { return 90 + x; }, k: 1, q: 2 },
    pm: { p: '$\\pi-x$', t: '\\pi-x', a: function (x) { return 180 - x; }, k: 2, q: 2 },
    pp: { p: '$\\pi+x$', t: '\\pi+x', a: function (x) { return 180 + x; }, k: 2, q: 3 },
    p32m: { p: '$\\tfrac{3\\pi}{2}-x$', t: '\\dfrac{3\\pi}{2}-x', a: function (x) { return 270 - x; }, k: 3, q: 3 },
    p32p: { p: '$\\tfrac{3\\pi}{2}+x$', t: '\\dfrac{3\\pi}{2}+x', a: function (x) { return 270 + x; }, k: 3, q: 4 },
    p2pm: { p: '$2\\pi-x$', t: '2\\pi-x', a: function (x) { return 360 - x; }, k: 4, q: 4 }
  };
  var POS = { sin: [1, 2], cos: [1, 4], tan: [1, 3] }, CO = { sin: 'cos', cos: 'sin', tan: 'cot' };
  SIM.allied = {
    html: function () {
      return '<div class="oc-ctl">' + H.pills('al', Object.keys(AL).map(function (k) { return [k, AL[k].p]; })) + '</div><div class="oc-ctl" style="margin-top:8px">' + H.pills('af', [['sin', '$\\sin$'], ['cos', '$\\cos$'], ['tan', '$\\tan$']], null, 'or') + '</div>' +
        H.slider('alx', 'acute angle $x$', 5, 85, 5, '°') + H.canvas('allied-cv', 300) + '<div class="oc-out" id="allied-out"></div>';
    },
    update: function () {
      var C = H.ctx2d('allied-cv'); if (!C) return;
      var A = AL[S.al] || AL.p2p, f = POS[S.af] ? S.af : 'sin', x = +S.alx, ang = A.a(x), g = C.g;
      var R = Math.min(C.h / 2 - 26, C.w / 2 - 60), cx = C.w / 2, cy = C.h / 2;
      var qx = [0, 1, -1, -1, 1][A.q], qy = [0, -1, -1, 1, 1][A.q];
      g.fillStyle = 'rgba(255,107,10,.08)'; g.fillRect(qx > 0 ? cx : cx - R - 10, qy < 0 ? cy - R - 10 : cy, R + 10, R + 10);
      H.line(g, cx - R - 16, cy, cx + R + 16, cy, INK, 1.2); H.line(g, cx, cy - R - 12, cx, cy + R + 12, INK, 1.2);
      g.strokeStyle = '#9aa5bf'; g.lineWidth = 1.5; g.beginPath(); g.arc(cx, cy, R, 0, 2 * PI); g.stroke();
      function ray(dd, col, lb, rr) {
        var t = dd * RAD, px = cx + R * Math.cos(t), py = cy - R * Math.sin(t);
        H.line(g, cx, cy, px, py, col, 2.4); H.dot(g, px, py, col, 5);
        g.strokeStyle = col; g.lineWidth = 1.5; g.beginPath(); g.arc(cx, cy, rr, 0, -t, dd > 0); g.stroke();
        H.labIn(g, lb, px + (Math.cos(t) >= 0 ? 8 : -8), py + (Math.sin(t) >= 0 ? -6 : 15), col, Math.cos(t) >= 0 ? 'left' : 'right', 'bold 12px sans-serif', C.w);
      }
      ray(x, NAVY, 'x = ' + x + '°', 22); ray(ang, OR, H.fx(ang, 0) + '°', 34);
      var odd = A.k % 2 === 1, nf = odd ? CO[f] : f, plus = POS[f].indexOf(A.q) > -1, lhs = val(f, ang), rhs = (plus ? 1 : -1) * val(nf, x);
      var res = (plus ? '' : '-') + FT[nf] + ' x';
      out('allied-out', [
        '<b>Step 1, quadrant:</b> with x acute, ' + H.tex(A.t) + ' lies in quadrant ' + ['', 'I', 'II', 'III', 'IV'][A.q] + ', where ' + H.tex(FT[f]) + ' is <b>' + (plus ? 'positive' : 'negative') + '</b>.',
        '<b>Step 2, function:</b> ' + H.tex(A.t) + ' is ' + (A.k === 0 ? 'measured from 0' : A.k + ' right angle' + (A.k > 1 ? 's' : '') + ' ' + (A.t.indexOf('+') > -1 ? 'plus' : 'minus') + ' x') + '. ' + (odd ? 'An <b>odd</b> number of right angles changes the function: ' + H.tex(FT[f] + '\\to' + FT[nf]) + '.' : 'An <b>even</b> number of right angles keeps the function.'),
        '<b>Result:</b> ' + H.tex(FT[f] + '\\left(' + A.t + '\\right)=' + res),
        '<b>Check at</b> ' + H.tex('x=' + x + '^\\circ') + ': ' + H.tex(FT[f] + '(' + dg(ang) + ')=' + tn(lhs, 4)) + ' and ' + H.tex((plus ? '' : '-') + FT[nf] + '(' + x + '^\\circ)=' + tn(rhs, 4)) + '. ' + (Math.abs(lhs - rhs) < 1e-6 ? '<b style="color:' + GREEN + '">They agree.</b>' : '')
      ]);
    }
  };

  /* ---- lab 5: compound, multiple and sum formulas against the tempting wrong answer ---- */
  function sn(d) { return val('sin', d); } function cs(d) { return val('cos', d); } function ta(d) { return val('tan', d); }
  function one(F, expr, ang) { var e = exact(F, ang); return { L: FT[F] + '(' + expr + ')=' + FT[F] + ' ' + dg(ang), v: val(F, ang), e: e }; }
  var SM = {
    sa: { p: '$\\sin(x+y)$', two: 1, form: '\\sin x\\cos y+\\cos x\\sin y', wT: '\\sin x+\\sin y', L: function (x, y) { return one('sin', dg(x) + '+' + dg(y), x + y); },
      sub: function (x, y) { return tn(sn(x)) + '\\cdot' + tb(cs(y)) + '+' + tb(cs(x)) + '\\cdot' + tb(sn(y)); }, w: function (x, y) { return sn(x) + sn(y); } },
    sd: { p: '$\\sin(x-y)$', two: 1, form: '\\sin x\\cos y-\\cos x\\sin y', wT: '\\sin x-\\sin y', L: function (x, y) { return one('sin', dg(x) + '-' + dg(y), x - y); },
      sub: function (x, y) { return tn(sn(x)) + '\\cdot' + tb(cs(y)) + '-' + tb(cs(x)) + '\\cdot' + tb(sn(y)); }, w: function (x, y) { return sn(x) - sn(y); } },
    ca: { p: '$\\cos(x+y)$', two: 1, form: '\\cos x\\cos y-\\sin x\\sin y', wT: '\\cos x+\\cos y', L: function (x, y) { return one('cos', dg(x) + '+' + dg(y), x + y); },
      sub: function (x, y) { return tn(cs(x)) + '\\cdot' + tb(cs(y)) + '-' + tb(sn(x)) + '\\cdot' + tb(sn(y)); }, w: function (x, y) { return cs(x) + cs(y); } },
    cd: { p: '$\\cos(x-y)$', two: 1, form: '\\cos x\\cos y+\\sin x\\sin y', wT: '\\cos x-\\cos y', L: function (x, y) { return one('cos', dg(x) + '-' + dg(y), x - y); },
      sub: function (x, y) { return tn(cs(x)) + '\\cdot' + tb(cs(y)) + '+' + tb(sn(x)) + '\\cdot' + tb(sn(y)); }, w: function (x, y) { return cs(x) - cs(y); } },
    tp: { p: '$\\tan(x+y)$', two: 1, form: '\\dfrac{\\tan x+\\tan y}{1-\\tan x\\tan y}', wT: '\\tan x+\\tan y', L: function (x, y) { return one('tan', dg(x) + '+' + dg(y), x + y); },
      sub: function (x, y) { return '\\dfrac{' + tn(ta(x)) + '+' + tb(ta(y)) + '}{1-' + tb(ta(x)) + '\\cdot' + tb(ta(y)) + '}'; }, w: function (x, y) { return ta(x) + ta(y); } },
    d2: { p: '$\\sin 2x$', form: '2\\sin x\\cos x', wT: '2\\sin x', L: function (x) { return one('sin', '2\\times' + dg(x), 2 * x); },
      sub: function (x) { return '2\\cdot' + tb(sn(x)) + '\\cdot' + tb(cs(x)); }, w: function (x) { return 2 * sn(x); } },
    c2: { p: '$\\cos 2x$', form: '1-2\\sin^2x', wT: '2\\cos x', L: function (x) { return one('cos', '2\\times' + dg(x), 2 * x); },
      sub: function (x) { return '1-2\\cdot' + tb(sn(x)) + '^2'; }, w: function (x) { return 2 * cs(x); } },
    s3: { p: '$\\sin 3x$', form: '3\\sin x-4\\sin^3x', wT: '3\\sin x', L: function (x) { return one('sin', '3\\times' + dg(x), 3 * x); },
      sub: function (x) { return '3\\cdot' + tb(sn(x)) + '-4\\cdot' + tb(sn(x)) + '^3'; }, w: function (x) { return 3 * sn(x); } },
    c3: { p: '$\\cos 3x$', form: '4\\cos^3x-3\\cos x', wT: '3\\cos x', L: function (x) { return one('cos', '3\\times' + dg(x), 3 * x); },
      sub: function (x) { return '4\\cdot' + tb(cs(x)) + '^3-3\\cdot' + tb(cs(x)); }, w: function (x) { return 3 * cs(x); } },
    fs: { p: '$\\sin x+\\sin y$', two: 1, form: '2\\sin\\dfrac{x+y}{2}\\cos\\dfrac{x-y}{2}', wT: '\\sin(x+y)', L: function (x, y) { return { L: '\\sin ' + dg(x) + '+\\sin ' + dg(y), v: sn(x) + sn(y), e: '' }; },
      sub: function (x, y) { return '2\\sin ' + dg((x + y) / 2) + '\\cos ' + dg((x - y) / 2) + '=2\\cdot' + tb(sn((x + y) / 2)) + '\\cdot' + tb(cs((x - y) / 2)); }, w: function (x, y) { return sn(x + y); } },
    fc: { p: '$\\cos x-\\cos y$', two: 1, form: '-2\\sin\\dfrac{x+y}{2}\\sin\\dfrac{x-y}{2}', wT: '\\cos(x-y)', L: function (x, y) { return { L: '\\cos ' + dg(x) + '-\\cos ' + dg(y), v: cs(x) - cs(y), e: '' }; },
      sub: function (x, y) { return '-2\\sin ' + dg((x + y) / 2) + '\\sin ' + dg((x - y) / 2) + '=-2\\cdot' + tb(sn((x + y) / 2)) + '\\cdot' + tb(sn((x - y) / 2)); }, w: function (x, y) { return cs(x - y); } }
  };
  SIM.sum = {
    html: function () {
      var m = SM[S.sm] || SM.sa;
      return '<div class="oc-ctl">' + H.pills('sm', Object.keys(SM).map(function (k) { return [k, SM[k].p]; })) + '</div>' + H.slider('sx', '$x$', 0, 180, 5, '°') + (m.two ? H.slider('sy', '$y$', 0, 180, 5, '°') : '') +
        H.canvas('sum-cv', 260) + '<div class="oc-out" id="sum-out"></div>';
    },
    update: function () {
      var C = H.ctx2d('sum-cv'); if (!C) return;
      var key = SM[S.sm] ? S.sm : 'sa', m = SM[key], x = +S.sx, y = m.two ? +S.sy : 0, g = C.g, L = m.L(x, y), w = m.w(x, y), v = L.v;
      /* left: angles on a circle */
      var cw = Math.min(C.h, C.w * 0.42), R = cw / 2 - 26, cx = cw / 2 + 4, cy = C.h / 2;
      H.line(g, cx - R - 8, cy, cx + R + 8, cy, '#c9d1e3', 1); H.line(g, cx, cy - R - 8, cx, cy + R + 8, '#c9d1e3', 1);
      g.strokeStyle = '#9aa5bf'; g.lineWidth = 1.2; g.beginPath(); g.arc(cx, cy, R, 0, 2 * PI); g.stroke();
      function ray(dd, col, lb) { var t = dd * RAD; H.line(g, cx, cy, cx + R * Math.cos(t), cy - R * Math.sin(t), col, 2.2); H.labIn(g, lb, cx + (R + 6) * Math.cos(t), cy - (R + 6) * Math.sin(t) + 4, col, Math.cos(t) >= -0.01 ? 'left' : 'right', 'bold 11px sans-serif', C.w); }
      var ang2 = key === 'sa' || key === 'ca' || key === 'tp' || key === 'fs' ? x + y : key === 'sd' || key === 'cd' || key === 'fc' ? x - y : key === 'd2' || key === 'c2' ? 2 * x : 3 * x;
      ray(x, NAVY, 'x'); if (m.two) ray(y, VIO, 'y'); ray(ang2, OR, H.fx(ang2, 0) + '°');
      /* right: bars */
      var bx0 = cw + 20, bx1 = C.w - 12, top = 26, bot = C.h - 34, lim = 3, Yb = function (u) { return top + (lim - Math.max(-lim, Math.min(lim, u))) / (2 * lim) * (bot - top); };
      H.line(g, bx0, Yb(0), bx1, Yb(0), INK, 1.2);
      [-2, -1, 1, 2].forEach(function (u) { H.line(g, bx0, Yb(u), bx1, Yb(u), '#eef1f7', 1); H.lab(g, String(u).replace('-', '−'), bx0 - 4, Yb(u) + 3, GREY, 'right', '10px sans-serif'); });
      var bw = Math.min(70, (bx1 - bx0) / 4);
      [[v, NAVY, 'true value'], [w, RED, 'tempting']].forEach(function (b, i) {
        var xc = bx0 + (bx1 - bx0) * (i === 0 ? 0.3 : 0.72), ok = isFinite(b[0]);
        if (ok) { g.fillStyle = b[1]; g.globalAlpha = 0.8; g.fillRect(xc - bw / 2, Math.min(Yb(0), Yb(b[0])), bw, Math.abs(Yb(b[0]) - Yb(0)) || 1); g.globalAlpha = 1; }
        H.labIn(g, ok ? H.fx(b[0], 3) + (Math.abs(b[0]) > lim ? ' (off scale)' : '') : 'not defined', xc, (ok && b[0] < 0 ? Yb(b[0]) + 14 : Math.min(Yb(ok ? b[0] : 0), Yb(0)) - 6), b[1], 'center', 'bold 11px sans-serif', C.w);
        H.labIn(g, b[2], xc, C.h - 12, b[1], 'center', 'bold 11px sans-serif', C.w);
      });
      var lines = ['<b>Formula:</b> ' + H.tex((key === 'fs' ? '\\sin x+\\sin y' : key === 'fc' ? '\\cos x-\\cos y' : SM[key].p.replace(/\$/g, '')) + '=' + m.form)];
      if (key === 'tp' && (!isFinite(ta(x)) || !isFinite(ta(y)))) lines.push('Here ' + H.tex('\\tan x') + ' or ' + H.tex('\\tan y') + ' is not defined (an angle of ' + H.tex('90^\\circ') + '), so this formula cannot be used. Use ' + H.tex('\\tan(90^\\circ+\\theta)=-\\cot\\theta') + ' instead.');
      else if (key === 'tp' && !isFinite(v)) lines.push('Here ' + H.tex('1-\\tan x\\tan y=0') + ', so ' + H.tex('\\tan(x+y)') + ' is not defined: ' + H.tex('x+y=' + dg(x + y)) + '.');
      else {
        var fv = key === 'fs' ? 2 * sn((x + y) / 2) * cs((x - y) / 2) : key === 'fc' ? -2 * sn((x + y) / 2) * sn((x - y) / 2) : v;
        lines.push('<b>Substitute:</b> ' + H.tex(m.sub(x, y) + '=' + tn(fv, 4)));
        lines.push('<b>Direct:</b> ' + H.tex(L.L + '=' + (L.e && !/^-?\d+$/.test(L.e) ? L.e + '\\approx ' : '') + tn(v, 4)) + '. <b style="color:' + GREEN + '">Same value.</b>');
      }
      lines.push('<b style="color:' + RED + '">Tempting:</b> ' + H.tex(m.wT + '=' + tn(w, 4)) + '. ' + (isFinite(w) && isFinite(v) && Math.abs(w - v) < 1e-6 ? 'It happens to agree for these values only; try others.' : 'This is a different number, so the function does not split over + or −.'));
      out('sum-out', lines);
    }
  };

  /* ---- lab 6: general solutions (JEE) ---- */
  var EQ = { sin: { k: 'esa', lo: -90, hi: 90 }, cos: { k: 'eca', lo: 0, hi: 180 }, tan: { k: 'eta', lo: -85, hi: 85 } };
  SIM.eqn = {
    html: function () {
      var f = EQ[S.ef] ? S.ef : 'sin', q = EQ[f];
      return '<div class="oc-ctl">' + H.pills('ef', [['sin', '$\\sin x=\\sin\\alpha$'], ['cos', '$\\cos x=\\cos\\alpha$'], ['tan', '$\\tan x=\\tan\\alpha$']]) + '</div>' + H.slider(q.k, 'principal angle $\\alpha$', q.lo, q.hi, 5, '°') +
        H.canvas('eqn-cv', 300) + '<div class="oc-out" id="eqn-out"></div>';
    },
    update: function () {
      var C = H.ctx2d('eqn-cv'); if (!C) return;
      var f = EQ[S.ef] ? S.ef : 'sin', q = EQ[f], a = Math.max(q.lo, Math.min(q.hi, +S[q.k])), k = val(f, a), g = C.g, n, sols = [];
      var ax = H.axes(C, { xmin: -2 * PI - 0.2, xmax: 2 * PI + 0.2, ymin: f === 'tan' ? -4 : -1.6, ymax: f === 'tan' ? 4 : 1.6, xl: 'x', yl: 'y', pi: true });
      H.curve(C, ax, function (x) { return val(f, x / RAD); }, '#9aa5bf', 2);
      if (Math.abs(k) <= ax.o.ymax) H.line(g, ax.l, ax.Y(k), ax.r, ax.Y(k), GREEN, 1.4, [6, 4]);
      for (n = -6; n <= 6; n++) {
        if (f === 'sin') sols.push([n * 180 + (n % 2 === 0 ? a : -a), n % 2 === 0 ? 0 : 1]);
        else if (f === 'cos') { sols.push([360 * n + a, 0]); sols.push([360 * n - a, 1]); }
        else sols.push([180 * n + a, 0]);
      }
      var lim = (2 * PI + 0.2) / RAD;
      sols = sols.filter(function (s) { return Math.abs(s[0]) <= lim; });
      sols.forEach(function (s) { var xx = s[0] * RAD, yy = Math.max(ax.o.ymin, Math.min(ax.o.ymax, k)); H.line(g, ax.X(xx), ax.Y(0), ax.X(xx), ax.Y(yy), s[1] ? OR : NAVY, 1, [3, 3]); H.dot(g, ax.X(xx), ax.Y(yy), s[1] ? OR : NAVY, 5); });
      var e = exact(f, a), kT = e || tn(k, 4), aT = radT(a);
      var prin = []; sols.forEach(function (s) { var v = norm(s[0]); if (prin.indexOf(v) < 0) prin.push(v); }); prin.sort(function (u, v) { return u - v; });
      var gen = f === 'sin' ? 'x=n\\pi+(-1)^n\\left(' + aT + '\\right)' : f === 'cos' ? 'x=2n\\pi\\pm' + (a < 0 ? '\\left(' + aT + '\\right)' : aT) : 'x=n\\pi+' + (a < 0 ? '\\left(' + aT + '\\right)' : aT);
      out('eqn-out', [
        '<b>Equation:</b> ' + H.tex(FT[f] + ' x=' + kT + '=' + FT[f] + '\\left(' + aT + '\\right)') + (f === 'cos' ? ', with ' + H.tex('\\alpha\\in[0,\\pi]') : f === 'sin' ? ', with ' + H.tex('\\alpha\\in\\left[-\\dfrac{\\pi}{2},\\dfrac{\\pi}{2}\\right]') : ', with ' + H.tex('\\alpha\\in\\left(-\\dfrac{\\pi}{2},\\dfrac{\\pi}{2}\\right)') + '.'),
        '<b>Solutions in</b> ' + H.tex('[0,2\\pi)') + ': ' + prin.map(function (v) { return H.tex(radT(v)); }).join(', ') + (prin.length === 1 ? ' (only one, because the line touches the graph at a peak or trough)' : ''),
        '<b>General solution:</b> ' + H.tex(gen + ',\\ n\\in\\mathbb{Z}'),
        f === 'sin' ? 'Navy dots: even n, giving ' + H.tex('2m\\pi+\\alpha') + '. Orange dots: odd n, giving ' + H.tex('(2m+1)\\pi-\\alpha') + '. The factor ' + H.tex('(-1)^n') + ' produces both families in one line.'
          : f === 'cos' ? 'Navy dots: ' + H.tex('2n\\pi+\\alpha') + '. Orange dots: ' + H.tex('2n\\pi-\\alpha') + '. Forgetting the minus sign loses half the solutions.'
            : 'tan repeats every ' + H.tex('\\pi') + ', so one family ' + H.tex('n\\pi+\\alpha') + ' gives every solution.'
      ]);
    }
  };

  var T = [];
  T.push({
    id: 'angle', icon: '📐', name: 'Angles in degrees and radians',
    idea: 'An angle measures the rotation of a ray from its initial side to its terminal side. Anticlockwise rotation gives a positive angle, clockwise a negative one. One <b>radian</b> is the angle at the centre of a circle cut off by an arc as long as the radius. A full turn is $2\\pi$ radians, so $\\pi$ radians $=180^\\circ$, and every conversion comes from that one line.',
    f: [
      ['\\pi\\text{ rad}=180^\\circ', 'The conversion key. A full turn is $2\\pi$ rad $=360^\\circ$.'],
      ['\\text{Radian measure}=\\dfrac{\\pi}{180}\\times\\text{Degree measure}', 'Degrees to radians.'],
      ['\\text{Degree measure}=\\dfrac{180}{\\pi}\\times\\text{Radian measure}', 'Radians to degrees.'],
      ['1\\text{ rad}=\\dfrac{180^\\circ}{\\pi}\\approx 57.3^\\circ', 'With $\\pi=\\dfrac{22}{7}$ this is about $57^\\circ 16^{\\prime}$.'],
      ['1^\\circ=\\dfrac{\\pi}{180}\\text{ rad}\\approx 0.01745\\text{ rad}', 'Small: a degree is a small fraction of a radian.'],
      ['1^\\circ=60^{\\prime},\\quad 1^{\\prime}=60^{\\prime\\prime}', 'Minutes and seconds. Convert them to a fraction of a degree first.'],
      ['l=r\\theta', 'Arc length $l$ on a circle of radius $r$, with $\\theta$ in <b>radians</b>.']
    ],
    ex: [
      { tag: 'School exam 2 marks', q: 'Convert $40^\\circ 20^{\\prime}$ into radian measure.',
        steps: ['$20^{\\prime}=\\dfrac{20}{60}$ degree $=\\dfrac{1}{3}$ degree, so $40^\\circ 20^{\\prime}=40\\dfrac{1}{3}^\\circ=\\dfrac{121}{3}$ degrees.', 'Radian measure $=\\dfrac{\\pi}{180}\\times\\dfrac{121}{3}$', '$=\\dfrac{121\\pi}{540}$'],
        ans: '$40^\\circ 20^{\\prime}=\\dfrac{121\\pi}{540}$ radian.' },
      { tag: 'School exam 2 marks', q: 'Convert $6$ radians into degree measure. (Use $\\pi=\\dfrac{22}{7}$.)',
        steps: ['Degree measure $=\\dfrac{180}{\\pi}\\times 6$ $=\\dfrac{180\\times 7\\times 6}{22}$ $=\\dfrac{3780}{11}$ $=343\\dfrac{7}{11}$ degrees.', '$\\dfrac{7}{11}$ degree $=\\dfrac{7\\times 60}{11}$ minutes $=38\\dfrac{2}{11}$ minutes.', '$\\dfrac{2}{11}$ minute $=\\dfrac{120}{11}$ seconds $\\approx 11$ seconds.'],
        ans: '$6$ radians $\\approx 343^\\circ 38^{\\prime} 11^{\\prime\\prime}$.' },
      { tag: 'School exam 3 marks', q: 'A train runs on a circular curve of radius $1500$ m at $66$ km/h. Through what angle does it turn in $10$ seconds? (Use $\\pi=\\dfrac{22}{7}$.)',
        steps: ['Speed $=66\\times\\dfrac{1000}{3600}=\\dfrac{55}{3}$ m/s, so in $10$ s it runs $l=\\dfrac{550}{3}$ m along the arc.', '$\\theta=\\dfrac{l}{r}=\\dfrac{550}{3\\times 1500}=\\dfrac{11}{90}$ radian.', 'In degrees: $\\dfrac{11}{90}\\times\\dfrac{180}{\\pi}=\\dfrac{22}{\\pi}=22\\times\\dfrac{7}{22}=7^\\circ$.'],
        ans: '$\\dfrac{11}{90}$ radian, that is $7^\\circ$.' }
    ],
    rules: [['$l=r\\theta$ needs $\\theta$ in radians.', 'If the angle is given in degrees, convert it first, or the answer is about 57 times too large.'], ['An angle with no unit is in radians.', 'So $\\sin 1$ is the sine of 1 radian (about $57.3^\\circ$), not of $1^\\circ$. Degrees always carry the ° sign.']],
    hooks: [['Swap π for 180°.', 'To turn $\\dfrac{5\\pi}{6}$ into degrees write $\\dfrac{5\\times 180^\\circ}{6}=150^\\circ$.'], ['A radian is an arc one radius long.', 'An angle of 2 radians cuts an arc two radii long, on any circle.']],
    mist: ['Using $l=r\\theta$ with $\\theta$ in degrees.', 'Reading $40^\\circ 20^{\\prime}$ as $40.2^\\circ$. Twenty minutes is one third of a degree.', 'Forgetting that a clockwise rotation gives a negative angle.'],
    board: 'Short answers that convert degrees, minutes and seconds to radians and back, and an arc-length question on a clock hand, pendulum, wheel or train on a curve, worth 2 or 3 marks.',
    jee: 'Rarely asked alone. Radian measure is assumed in every trigonometry, limits and calculus question.',
    sim: 'radian'
  });
  T.push({
    id: 'unit', icon: '⭕', name: 'The six functions on the unit circle',
    idea: 'For a real number $x$, go round the unit circle a distance $x$ from $(1,0)$, anticlockwise if $x>0$. The point reached is $P$. Then $\\cos x$ is the x-coordinate of $P$ and $\\sin x$ is its y-coordinate. Since $P$ lies on $x^2+y^2=1$, $\\sin^2x+\\cos^2x=1$ for every $x$. The other four functions are built from these two, and the quadrant of $P$ fixes every sign.',
    f: [
      ['P=(\\cos x,\\ \\sin x)', 'The definition: the point on the unit circle after an arc of length $x$.'],
      ['\\sin^2x+\\cos^2x=1', 'True for every real $x$.'],
      ['1+\\tan^2x=\\sec^2x', 'Divide by $\\cos^2x$. Needs $x\\ne(2n+1)\\dfrac{\\pi}{2}$.'],
      ['1+\\cot^2x=\\text{cosec}^2x', 'Divide by $\\sin^2x$. Needs $x\\ne n\\pi$.'],
      ['\\tan x=\\dfrac{\\sin x}{\\cos x},\\quad \\cot x=\\dfrac{\\cos x}{\\sin x}', 'Not defined where the denominator is 0.'],
      ['\\sec x=\\dfrac{1}{\\cos x},\\quad \\text{cosec}\\,x=\\dfrac{1}{\\sin x}', 'A reciprocal has the same sign as the function.'],
      ['\\sin x=0\\iff x=n\\pi,\\quad \\cos x=0\\iff x=(2n+1)\\dfrac{\\pi}{2}', 'The zeros, $n$ an integer.'],
      ['\\sin(2n\\pi+x)=\\sin x,\\quad \\cos(2n\\pi+x)=\\cos x', 'Whole turns bring $P$ back to the same place.']
    ],
    ex: [
      { tag: 'School exam 3 marks', q: 'If $\\cos x=-\\dfrac{3}{5}$ and $x$ lies in the third quadrant, find the other five trigonometric functions.',
        steps: ['$\\sin^2x=1-\\cos^2x=1-\\dfrac{9}{25}=\\dfrac{16}{25}$, so $\\sin x=\\pm\\dfrac{4}{5}$.', 'In the third quadrant $\\sin x<0$, so $\\sin x=-\\dfrac{4}{5}$.', '$\\tan x=\\dfrac{\\sin x}{\\cos x}=\\dfrac{-4/5}{-3/5}=\\dfrac{4}{3}$ and $\\cot x=\\dfrac{3}{4}$.', '$\\sec x=-\\dfrac{5}{3}$ and $\\text{cosec}\\,x=-\\dfrac{5}{4}$.'],
        ans: '$\\sin x=-\\dfrac{4}{5}$, $\\tan x=\\dfrac{4}{3}$, $\\cot x=\\dfrac{3}{4}$, $\\sec x=-\\dfrac{5}{3}$, $\\text{cosec}\\,x=-\\dfrac{5}{4}$.' },
      { tag: 'School exam 2 marks', q: 'Find the value of $\\sin\\dfrac{31\\pi}{3}$.',
        steps: ['$\\dfrac{31\\pi}{3}=10\\pi+\\dfrac{\\pi}{3}$, and $10\\pi$ is five whole turns.', 'So $\\sin\\dfrac{31\\pi}{3}=\\sin\\dfrac{\\pi}{3}$.'],
        ans: '$\\dfrac{\\sqrt{3}}{2}$' },
      { tag: 'School exam 2 marks', q: 'Find the value of $\\cos(-1710^\\circ)$.',
        steps: ['Add five whole turns: $-1710^\\circ+5\\times 360^\\circ=90^\\circ$.', 'So $\\cos(-1710^\\circ)=\\cos 90^\\circ$.'],
        ans: '$0$' }
    ],
    rules: [['All, Sin, Tan, Cos are positive in quadrants I, II, III, IV.', 'Each reciprocal shares the sign: cosec with sin, sec with cos, cot with tan. On the axes some values are 0 or not defined, so check them separately.'], ['Remove whole turns first.', 'Subtract multiples of $2\\pi$ for sin, cos, sec and cosec. For tan and cot, multiples of $\\pi$ are already enough.']],
    hooks: [['Add Sugar To Coffee.', 'All (I), Sin (II), Tan (III), Cos (IV): the positive functions, quadrant by quadrant, anticlockwise.'], ['Cos across, sin up.', 'Cos is the x-coordinate of $P$, sin the y-coordinate. For $0^\\circ, 30^\\circ, 45^\\circ, 60^\\circ, 90^\\circ$, sin is $\\dfrac{\\sqrt{0}}{2},\\dfrac{\\sqrt{1}}{2},\\dfrac{\\sqrt{2}}{2},\\dfrac{\\sqrt{3}}{2},\\dfrac{\\sqrt{4}}{2}$ and cos is the same list backwards.']],
    mist: ['Taking $\\sin x=+\\dfrac{4}{5}$ without checking the quadrant.', 'Writing $\\sin^2x$ as $\\sin x^2$, which is the sine of $x^2$.', 'Dividing by $\\cos x$ in a proof without noting that $\\cos x\\ne 0$.'],
    board: 'The "one ratio and a quadrant, find the rest" question is a regular 2 or 3 mark item, along with values of angles such as $\\dfrac{31\\pi}{3}$ or $-1710^\\circ$.',
    jee: 'Signs and values of standard angles are used in almost every trigonometry question; slips with the quadrant cost marks quickly.',
    sim: 'unit'
  });
  T.push({
    id: 'graph', icon: '〰️', name: 'Domain, range and graphs',
    idea: 'Each trigonometric function repeats. $\\sin$, $\\cos$, $\\sec$ and $\\text{cosec}$ repeat every $2\\pi$; $\\tan$ and $\\cot$ every $\\pi$. $\\sin x$ and $\\cos x$ never leave $[-1,1]$, so $\\text{cosec}\\,x$ and $\\sec x$ never enter $(-1,1)$. Where the denominator is zero the function is not defined, and the graph has a vertical asymptote.',
    f: [
      ['\\sin,\\cos:\\ \\mathbb{R}\\to[-1,1]', 'Defined for every real $x$.'],
      ['\\tan,\\sec:\\ x\\ne(2n+1)\\dfrac{\\pi}{2}', 'Not defined where $\\cos x=0$.'],
      ['\\cot,\\ \\text{cosec}:\\ x\\ne n\\pi', 'Not defined where $\\sin x=0$.'],
      ['\\text{Range of }\\tan,\\cot=\\mathbb{R};\\ \\text{of }\\sec,\\text{cosec}=(-\\infty,-1]\\cup[1,\\infty)', 'Read from the graphs.'],
      ['\\text{Period: }2\\pi\\ (\\sin,\\cos,\\sec,\\text{cosec}),\\ \\pi\\ (\\tan,\\cot)', 'The smallest positive repeat length.'],
      ['\\text{Period of }f(bx)=\\dfrac{\\text{period of }f}{|b|}', 'For example $\\sin 3x$ has period $\\dfrac{2\\pi}{3}$.'],
      ['\\sin(-x)=-\\sin x,\\quad \\cos(-x)=\\cos x', 'sin, tan, cot, cosec are odd; cos and sec are even.'],
      ['-\\sqrt{a^2+b^2}\\le a\\sin x+b\\cos x\\le\\sqrt{a^2+b^2}', 'JEE: range of a combination, from the compound angle formula.']
    ],
    ex: [
      { tag: 'School exam 1 mark', q: 'Write the domain and range of $\\sec x$.',
        steps: ['$\\sec x=\\dfrac{1}{\\cos x}$ is defined only where $\\cos x\\ne 0$, that is $x\\ne(2n+1)\\dfrac{\\pi}{2}$.', 'Since $0<|\\cos x|\\le 1$, $|\\sec x|\\ge 1$.'],
        ans: 'Domain $\\mathbb{R}-\\left\\{(2n+1)\\dfrac{\\pi}{2}:n\\in\\mathbb{Z}\\right\\}$, range $(-\\infty,-1]\\cup[1,\\infty)$.' },
      { tag: 'School exam 2 marks', q: 'Find the greatest and least values of $3\\sin x+4$.',
        steps: ['$-1\\le\\sin x\\le 1$', 'Multiply by $3$: $-3\\le 3\\sin x\\le 3$', 'Add $4$: $1\\le 3\\sin x+4\\le 7$'],
        ans: 'Greatest value $7$ (at $\\sin x=1$), least value $1$ (at $\\sin x=-1$).' },
      { tag: 'JEE', q: 'Find the period of $\\tan 2x$ and the range of $3\\sin x+4\\cos x$.',
        steps: ['$\\tan$ has period $\\pi$, so $\\tan 2x$ has period $\\dfrac{\\pi}{2}$.', 'Write $3\\sin x+4\\cos x$ $=5\\left(\\dfrac{3}{5}\\sin x+\\dfrac{4}{5}\\cos x\\right)$ $=5\\sin(x+\\alpha)$ with $\\cos\\alpha=\\dfrac{3}{5}$, $\\sin\\alpha=\\dfrac{4}{5}$.', '$\\sin(x+\\alpha)$ runs over $[-1,1]$.'],
        ans: 'Period $\\dfrac{\\pi}{2}$; range $[-5,5]$.' }
    ],
    rules: [['tan and cot repeat every $\\pi$, the others every $2\\pi$.', 'A square changes this: $\\sin^2x$ and $|\\sin x|$ repeat every $\\pi$.'], ['sin rises in quadrants I and IV, falls in II and III; cos falls in I and II, rises in III and IV.', 'tan and cot have no turning points: tan rises and cot falls on every piece between asymptotes.']],
    hooks: [['Reciprocal graphs stay outside the band.', 'Where $\\sin x$ is small, $\\text{cosec}\\,x$ is large; both are $\\pm 1$ together.'], ['b squeezes.', 'In $\\sin bx$ a larger $b$ packs more waves into the same length.']],
    mist: ['Writing the range of $\\tan x$ as $[-1,1]$.', 'Giving the period of $\\tan 2x$ as $\\pi$.', 'Drawing $\\tan x$ as continuous across $x=\\dfrac{\\pi}{2}$.'],
    board: 'Sketching $\\sin x$, $\\cos x$ or $\\tan x$ over one or two periods, and short questions on domain, range and greatest or least values.',
    jee: 'Ranges of expressions such as $a\\sin x+b\\cos x+c$, periods of combinations, and the number of solutions read from two graphs.',
    sim: 'graph'
  });
  T.push({
    id: 'allied', icon: '🔄', name: 'Allied angles',
    idea: 'Any angle can be written as a multiple of $\\dfrac{\\pi}{2}$ plus or minus an acute angle $x$. Two decisions then give the answer. <b>Function:</b> an odd multiple of $\\dfrac{\\pi}{2}$ changes sin to cos, tan to cot and sec to cosec (and back); an even multiple keeps the function. <b>Sign:</b> treat $x$ as acute, find the quadrant, and use the sign of the original function there.',
    f: [
      ['\\sin(-x)=-\\sin x,\\quad \\cos(-x)=\\cos x', 'Negative angles.'],
      ['\\sin\\left(\\dfrac{\\pi}{2}-x\\right)=\\cos x,\\quad \\cos\\left(\\dfrac{\\pi}{2}-x\\right)=\\sin x', 'Complementary angles, quadrant I.'],
      ['\\sin\\left(\\dfrac{\\pi}{2}+x\\right)=\\cos x,\\quad \\cos\\left(\\dfrac{\\pi}{2}+x\\right)=-\\sin x', 'Quadrant II: only sin is positive.'],
      ['\\sin(\\pi-x)=\\sin x,\\quad \\cos(\\pi-x)=-\\cos x', 'Supplementary angles, quadrant II.'],
      ['\\sin(\\pi+x)=-\\sin x,\\quad \\cos(\\pi+x)=-\\cos x', 'Quadrant III: only tan is positive.'],
      ['\\sin(2\\pi-x)=-\\sin x,\\quad \\cos(2\\pi-x)=\\cos x', 'Quadrant IV: only cos is positive.'],
      ['\\tan(\\pi+x)=\\tan x,\\quad \\tan\\left(\\dfrac{\\pi}{2}+x\\right)=-\\cot x', 'tan has period $\\pi$.']
    ],
    ex: [
      { tag: 'School exam 1 mark', q: 'Find $\\sin 765^\\circ$.',
        steps: ['$765^\\circ=2\\times 360^\\circ+45^\\circ$', 'So $\\sin 765^\\circ=\\sin 45^\\circ$.'],
        ans: '$\\dfrac{1}{\\sqrt{2}}$' },
      { tag: 'School exam 2 marks', q: 'Find $\\text{cosec}(-1410^\\circ)$.',
        steps: ['$\\text{cosec}(-1410^\\circ)=-\\text{cosec}\\,1410^\\circ$ (cosec is odd).', '$1410^\\circ=4\\times 360^\\circ-30^\\circ$, so $\\text{cosec}\\,1410^\\circ$ $=\\text{cosec}(-30^\\circ)$ $=-\\text{cosec}\\,30^\\circ=-2$.', 'So $\\text{cosec}(-1410^\\circ)=-(-2)$.'],
        ans: '$2$' },
      { tag: 'School exam 3 marks', q: 'Prove that $\\dfrac{\\sin(\\pi+x)\\cos\\left(\\frac{\\pi}{2}+x\\right)\\tan\\left(\\frac{3\\pi}{2}-x\\right)}{\\cos(2\\pi-x)}=\\sin x$.',
        steps: ['$\\sin(\\pi+x)=-\\sin x$ (quadrant III, sin negative, even multiple).', '$\\cos\\left(\\dfrac{\\pi}{2}+x\\right)=-\\sin x$ (quadrant II, cos negative, odd multiple).', '$\\tan\\left(\\dfrac{3\\pi}{2}-x\\right)=\\cot x$ (quadrant III, tan positive, odd multiple).', '$\\cos(2\\pi-x)=\\cos x$.', 'LHS $=\\dfrac{(-\\sin x)(-\\sin x)\\cot x}{\\cos x}$ $=\\dfrac{\\sin^2x}{\\cos x}\\cdot\\dfrac{\\cos x}{\\sin x}$ $=\\sin x$.'],
        ans: 'LHS $=\\sin x=$ RHS.' }
    ],
    rules: [['Odd multiple of $\\dfrac{\\pi}{2}$: change the function. Even multiple: keep it.', 'The sign always comes from the <b>original</b> function in the new quadrant, not from the changed one.'], ['Treat $x$ as acute when choosing the sign.', 'The result is still true for every $x$; the acute angle is only a way to find the quadrant.']],
    hooks: [['Vertical axis wakes the co-function.', '$\\dfrac{\\pi}{2}$ and $\\dfrac{3\\pi}{2}$ sit on the vertical axis and switch sin and cos; $\\pi$ and $2\\pi$ sit on the horizontal axis and do not.'], ['ASTC decides the sign.', 'All, Sin, Tan, Cos, quadrant I to IV.']],
    mist: ['Taking the sign from the new function: $\\cos\\left(\\dfrac{\\pi}{2}+x\\right)$ is $-\\sin x$, because cos is negative in quadrant II.', 'Writing $\\sin(\\pi+x)=\\sin x$.', 'Reducing $1410^\\circ$ by $360^\\circ$ only once.'],
    board: 'Values of large or negative angles, and 3 or 4 mark proofs that simplify a product of allied-angle expressions.',
    jee: 'Used inside almost every simplification; also the first step in sums such as $\\cos\\dfrac{\\pi}{7}+\\cos\\dfrac{6\\pi}{7}$.',
    sim: 'allied', sim2: 'unit'
  });
  T.push({
    id: 'sum', icon: '➕', name: 'Compound angles: x + y and x − y',
    idea: 'Trigonometric functions do not split over a sum: $\\sin(x+y)$ is not $\\sin x+\\sin y$. The correct expansions mix sin and cos. Everything else in the chapter, the double and triple angles and the sum and product formulas, is derived from $\\cos(x+y)$ and $\\sin(x+y)$.',
    f: [
      ['\\cos(x+y)=\\cos x\\cos y-\\sin x\\sin y', 'cos keeps the pairing (cos cos, sin sin) and flips the sign.'],
      ['\\cos(x-y)=\\cos x\\cos y+\\sin x\\sin y', 'Put $-y$ for $y$.'],
      ['\\sin(x+y)=\\sin x\\cos y+\\cos x\\sin y', 'sin mixes (sin cos, cos sin) and keeps the sign.'],
      ['\\sin(x-y)=\\sin x\\cos y-\\cos x\\sin y', 'Put $-y$ for $y$.'],
      ['\\tan(x\\pm y)=\\dfrac{\\tan x\\pm\\tan y}{1\\mp\\tan x\\tan y}', 'Needs $x$, $y$ and $x\\pm y$ not odd multiples of $\\dfrac{\\pi}{2}$.'],
      ['\\cot(x\\pm y)=\\dfrac{\\cot x\\cot y\\mp 1}{\\cot y\\pm\\cot x}', 'Needs $x$, $y$ and $x\\pm y$ not multiples of $\\pi$.'],
      ['\\tan\\left(\\dfrac{\\pi}{4}+x\\right)=\\dfrac{1+\\tan x}{1-\\tan x}', 'A special case that appears often.']
    ],
    ex: [
      { tag: 'School exam 2 marks', q: 'Find the value of $\\sin 15^\\circ$.',
        steps: ['$\\sin 15^\\circ=\\sin(45^\\circ-30^\\circ)=\\sin 45^\\circ\\cos 30^\\circ-\\cos 45^\\circ\\sin 30^\\circ$', '$=\\dfrac{1}{\\sqrt{2}}\\cdot\\dfrac{\\sqrt{3}}{2}-\\dfrac{1}{\\sqrt{2}}\\cdot\\dfrac{1}{2}$', '$=\\dfrac{\\sqrt{3}-1}{2\\sqrt{2}}$'],
        ans: '$\\sin 15^\\circ=\\dfrac{\\sqrt{3}-1}{2\\sqrt{2}}$' },
      { tag: 'School exam 3 marks', q: 'Find the value of $\\tan\\dfrac{13\\pi}{12}$.',
        steps: ['$\\tan\\dfrac{13\\pi}{12}=\\tan\\left(\\pi+\\dfrac{\\pi}{12}\\right)=\\tan\\dfrac{\\pi}{12}$ (tan has period $\\pi$).', '$\\tan\\dfrac{\\pi}{12}=\\tan\\left(\\dfrac{\\pi}{4}-\\dfrac{\\pi}{6}\\right)=\\dfrac{1-\\frac{1}{\\sqrt{3}}}{1+\\frac{1}{\\sqrt{3}}}=\\dfrac{\\sqrt{3}-1}{\\sqrt{3}+1}$', 'Multiply above and below by $\\sqrt{3}-1$: $\\dfrac{(\\sqrt{3}-1)^2}{2}=\\dfrac{4-2\\sqrt{3}}{2}$'],
        ans: '$2-\\sqrt{3}$' },
      { tag: 'School exam 3 marks', q: 'Prove that $\\dfrac{\\sin(x+y)}{\\sin(x-y)}=\\dfrac{\\tan x+\\tan y}{\\tan x-\\tan y}$.',
        steps: ['LHS $=\\dfrac{\\sin x\\cos y+\\cos x\\sin y}{\\sin x\\cos y-\\cos x\\sin y}$', 'Divide the numerator and the denominator by $\\cos x\\cos y$.', '$=\\dfrac{\\tan x+\\tan y}{\\tan x-\\tan y}$'],
        ans: 'LHS = RHS.' }
    ],
    rules: [['$\\cos(x\\pm y)$ flips the sign, $\\sin(x\\pm y)$ keeps it.', 'tan follows sin on top and cos underneath: $\\tan(x+y)$ has $+$ above and $-$ below.'], ['Write the target angle as a sum of standard angles.', '$75^\\circ=45^\\circ+30^\\circ$, $15^\\circ=45^\\circ-30^\\circ$, $105^\\circ=60^\\circ+45^\\circ$.']],
    hooks: [['sin is friendly, cos is selfish.', 'sin(x+y) shares: sin cos + cos sin. cos(x+y) keeps to its own kind: cos cos − sin sin.'], ['tan of sum: sum over one minus product.', '$\\tan(x+y)=\\dfrac{\\text{sum}}{1-\\text{product}}$.']],
    mist: ['Writing $\\sin(x+y)=\\sin x+\\sin y$.', 'Getting the sign in $\\cos(x+y)$ wrong.', 'Using $\\tan(x+y)$ when $x$ or $y$ is $90^\\circ$, where $\\tan$ is not defined.'],
    board: 'Exact values of $\\sin 15^\\circ$, $\\cos 75^\\circ$, $\\tan 105^\\circ$ and similar, and proofs of 3 or 4 marks that expand a compound angle.',
    jee: 'Rarely asked alone; the formulas drive identities, ranges and conditional identities such as $A+B+C=\\pi$.',
    sim: 'sum', sim2: 'unit'
  });
  T.push({
    id: 'multi', icon: '✖️', name: 'Double and triple angles',
    idea: 'Put $y=x$ in the compound angle formulas and you get the double angle formulas. $\\cos 2x$ has three forms; choose the one that removes what you do not want. Read backwards, they turn $1\\pm\\cos x$ into a single square, which is the key step in half-angle questions.',
    f: [
      ['\\sin 2x=2\\sin x\\cos x=\\dfrac{2\\tan x}{1+\\tan^2x}', 'From $\\sin(x+x)$.'],
      ['\\cos 2x=\\cos^2x-\\sin^2x=2\\cos^2x-1=1-2\\sin^2x', 'Three forms; pick the one with the function you need.'],
      ['\\cos 2x=\\dfrac{1-\\tan^2x}{1+\\tan^2x}', 'All in terms of $\\tan x$.'],
      ['\\tan 2x=\\dfrac{2\\tan x}{1-\\tan^2x}', 'Needs $\\tan^2x\\ne 1$.'],
      ['1+\\cos x=2\\cos^2\\dfrac{x}{2},\\quad 1-\\cos x=2\\sin^2\\dfrac{x}{2}', 'Half-angle forms.'],
      ['\\sin 3x=3\\sin x-4\\sin^3x', 'From $\\sin(2x+x)$.'],
      ['\\cos 3x=4\\cos^3x-3\\cos x', 'From $\\cos(2x+x)$.'],
      ['\\tan 3x=\\dfrac{3\\tan x-\\tan^3x}{1-3\\tan^2x}', 'From $\\tan(2x+x)$.']
    ],
    ex: [
      { tag: 'School exam 4 marks', q: 'If $\\tan x=-\\dfrac{4}{3}$ and $x$ lies in the second quadrant, find $\\sin\\dfrac{x}{2}$, $\\cos\\dfrac{x}{2}$ and $\\tan\\dfrac{x}{2}$.',
        steps: ['$\\dfrac{\\pi}{2}<x<\\pi$, so $\\dfrac{\\pi}{4}<\\dfrac{x}{2}<\\dfrac{\\pi}{2}$: all three half-angle values are positive.', '$\\sec^2x=1+\\tan^2x=\\dfrac{25}{9}$ and $\\sec x<0$ in quadrant II, so $\\cos x=-\\dfrac{3}{5}$.', '$2\\cos^2\\dfrac{x}{2}=1+\\cos x=\\dfrac{2}{5}$, so $\\cos\\dfrac{x}{2}=\\dfrac{1}{\\sqrt{5}}$.', '$2\\sin^2\\dfrac{x}{2}=1-\\cos x=\\dfrac{8}{5}$, so $\\sin\\dfrac{x}{2}=\\dfrac{2}{\\sqrt{5}}$, and $\\tan\\dfrac{x}{2}=2$.'],
        ans: '$\\sin\\dfrac{x}{2}=\\dfrac{2}{\\sqrt{5}}$, $\\cos\\dfrac{x}{2}=\\dfrac{1}{\\sqrt{5}}$, $\\tan\\dfrac{x}{2}=2$.' },
      { tag: 'School exam 3 marks', q: 'Prove that $\\cos 6x$ $=32\\cos^6x-48\\cos^4x$ $+18\\cos^2x-1$.',
        steps: ['$\\cos 6x=2\\cos^2 3x-1$', '$=2(4\\cos^3x-3\\cos x)^2-1$', '$=2(16\\cos^6x-24\\cos^4x+9\\cos^2x)-1$', '$=32\\cos^6x-48\\cos^4x$ $+18\\cos^2x-1$'],
        ans: 'LHS = RHS.' },
      { tag: 'School exam 2 marks', q: 'Prove that $\\dfrac{\\sin 2x}{1+\\cos 2x}=\\tan x$.',
        steps: ['$\\sin 2x=2\\sin x\\cos x$ and $1+\\cos 2x=2\\cos^2x$.', 'LHS $=\\dfrac{2\\sin x\\cos x}{2\\cos^2x}=\\dfrac{\\sin x}{\\cos x}$'],
        ans: '$\\tan x$ = RHS.' }
    ],
    rules: [['With $1+\\cos 2x$ use $2\\cos^2x$; with $1-\\cos 2x$ use $2\\sin^2x$.', 'The 1 disappears only when you pick the matching form.'], ['Decide the sign of a half angle from its own quadrant.', 'If $x$ is in quadrant II, $\\dfrac{x}{2}$ is in quadrant I, so its values are positive even though $\\cos x<0$.']],
    hooks: [['Triple angle: 3 minus 4 for sin, 4 minus 3 for cos.', '$\\sin 3x=3\\sin x-4\\sin^3x$, $\\cos 3x=4\\cos^3x-3\\cos x$.'], ['Double means twice the product.', '$\\sin 2x=2\\sin x\\cos x$, never $2\\sin x$.']],
    mist: ['Writing $\\sin 2x=2\\sin x$.', 'Writing $\\cos 3x=3\\cos x-4\\cos^3x$ (the sin pattern).', 'Taking the sign of $\\sin\\dfrac{x}{2}$ from the quadrant of $x$.'],
    board: 'Half-angle values from one given ratio (3 or 4 marks), and proofs using the forms of $\\cos 2x$.',
    jee: 'Products such as $\\cos x\\cos 2x\\cos 4x$ (multiply by $\\sin x$), values of $\\sin 18^\\circ$ type angles, and $\\cos 3x$ in equations.',
    sim: 'sum'
  });
  T.push({
    id: 'factor', icon: '🔀', name: 'Sum and product formulas',
    idea: 'A sum of two sines or cosines can be turned into a product, and a product into a sum. Sum to product is used when a ratio of sums must simplify: a common factor appears above and below. Product to sum is used to expand $2\\sin x\\cos y$ and similar terms so they can be added or cancelled.',
    f: [
      ['\\sin A+\\sin B=2\\sin\\dfrac{A+B}{2}\\cos\\dfrac{A-B}{2}', 'Sum of sines.'],
      ['\\sin A-\\sin B=2\\cos\\dfrac{A+B}{2}\\sin\\dfrac{A-B}{2}', 'Difference of sines.'],
      ['\\cos A+\\cos B=2\\cos\\dfrac{A+B}{2}\\cos\\dfrac{A-B}{2}', 'Sum of cosines.'],
      ['\\cos A-\\cos B=-2\\sin\\dfrac{A+B}{2}\\sin\\dfrac{A-B}{2}', 'Note the minus sign.'],
      ['2\\sin x\\cos y=\\sin(x+y)+\\sin(x-y)', 'Product to sum.'],
      ['2\\cos x\\cos y=\\cos(x+y)+\\cos(x-y)', 'Product to sum.'],
      ['2\\sin x\\sin y=\\cos(x-y)-\\cos(x+y)', 'Product to sum: difference first.']
    ],
    ex: [
      { tag: 'School exam 3 marks', q: 'Prove that $\\dfrac{\\sin 5x+\\sin 3x}{\\cos 5x+\\cos 3x}=\\tan 4x$.',
        steps: ['Numerator: $\\sin 5x+\\sin 3x=2\\sin 4x\\cos x$.', 'Denominator: $\\cos 5x+\\cos 3x=2\\cos 4x\\cos x$.', 'LHS $=\\dfrac{2\\sin 4x\\cos x}{2\\cos 4x\\cos x}=\\dfrac{\\sin 4x}{\\cos 4x}$'],
        ans: '$\\tan 4x$ = RHS.' },
      { tag: 'School exam 2 marks', q: 'Find the value of $\\sin 75^\\circ-\\sin 15^\\circ$.',
        steps: ['$\\sin 75^\\circ-\\sin 15^\\circ=2\\cos\\dfrac{75^\\circ+15^\\circ}{2}\\sin\\dfrac{75^\\circ-15^\\circ}{2}$', '$=2\\cos 45^\\circ\\sin 30^\\circ=2\\cdot\\dfrac{1}{\\sqrt{2}}\\cdot\\dfrac{1}{2}$'],
        ans: '$\\dfrac{1}{\\sqrt{2}}$' },
      { tag: 'School exam 4 marks', q: 'Prove that $\\cos^2x+\\cos^2\\left(x+\\dfrac{\\pi}{3}\\right)+\\cos^2\\left(x-\\dfrac{\\pi}{3}\\right)=\\dfrac{3}{2}$.',
        steps: ['Use $\\cos^2\\theta=\\dfrac{1+\\cos 2\\theta}{2}$ on each term.', 'LHS $=\\dfrac{3}{2}+\\dfrac{1}{2}\\left[\\cos 2x+\\cos\\left(2x+\\dfrac{2\\pi}{3}\\right)+\\cos\\left(2x-\\dfrac{2\\pi}{3}\\right)\\right]$', '$\\cos\\left(2x+\\dfrac{2\\pi}{3}\\right)+\\cos\\left(2x-\\dfrac{2\\pi}{3}\\right)=2\\cos 2x\\cos\\dfrac{2\\pi}{3}=-\\cos 2x$', 'The bracket is $\\cos 2x-\\cos 2x=0$.'],
        ans: 'LHS $=\\dfrac{3}{2}$ = RHS.' }
    ],
    rules: [['Half the sum, then half the difference.', 'For $\\cos A-\\cos B$ the result carries a minus sign, and the order matters: $\\cos B-\\cos A$ changes the sign.'], ['Group the terms whose angles add or subtract to something useful.', 'In $\\sin x+\\sin 3x+\\sin 5x$, pair $\\sin x$ with $\\sin 5x$ so that $\\sin 3x$ becomes a common factor.']],
    hooks: [['SC, CS, CC, −SS.', 'sin+sin gives 2 S C; sin−sin gives 2 C S; cos+cos gives 2 C C; cos−cos gives −2 S S.'], ['Product to sum is the compound formula read backwards.', 'Add $\\sin(x+y)$ and $\\sin(x-y)$ and the cos sin terms cancel.']],
    mist: ['Dropping the minus sign in $\\cos A-\\cos B$.', 'Writing $\\sin A+\\sin B=\\sin(A+B)$.', 'Writing $2\\sin x\\sin y=\\cos(x+y)-\\cos(x-y)$, the wrong order.'],
    board: 'Proofs of a ratio of sums (3 or 4 marks) are among the most common long answers in this chapter.',
    jee: 'Telescoping sums, products of cosines, and the condition $A+B+C=\\pi$ in triangle identities.',
    sim: 'sum'
  });
  T.push({
    id: 'eqn', icon: '🎯', name: 'Trigonometric equations (JEE)',
    idea: 'A trigonometric equation has infinitely many solutions because the functions repeat. Solutions in $[0,2\\pi)$ are the <b>principal solutions</b>; the <b>general solution</b> is one formula with an integer $n$ that lists all of them. For 2025-26 CBSE keeps this topic for class work only, so it does not count in the annual exam; JEE Main tests it, so learn it if you are preparing for JEE.',
    f: [
      ['\\sin x=0\\iff x=n\\pi', '$n\\in\\mathbb{Z}$'],
      ['\\cos x=0\\iff x=(2n+1)\\dfrac{\\pi}{2}', 'Odd multiples of $\\dfrac{\\pi}{2}$.'],
      ['\\tan x=0\\iff x=n\\pi', 'Same zeros as sin.'],
      ['\\sin x=\\sin y\\iff x=n\\pi+(-1)^ny', 'Two families in one line.'],
      ['\\cos x=\\cos y\\iff x=2n\\pi\\pm y', 'Both signs.'],
      ['\\tan x=\\tan y\\iff x=n\\pi+y', 'One family, period $\\pi$.'],
      ['\\sin^2x=\\sin^2y\\iff x=n\\pi\\pm y', 'Also for $\\cos^2$ and $\\tan^2$.']
    ],
    ex: [
      { tag: 'JEE', q: 'Find the principal and general solutions of $\\sin x=-\\dfrac{\\sqrt{3}}{2}$.',
        steps: ['$\\sin\\dfrac{\\pi}{3}=\\dfrac{\\sqrt{3}}{2}$, and sin is negative in quadrants III and IV.', 'Principal solutions: $\\pi+\\dfrac{\\pi}{3}=\\dfrac{4\\pi}{3}$ and $2\\pi-\\dfrac{\\pi}{3}=\\dfrac{5\\pi}{3}$.', '$\\sin x=\\sin\\left(-\\dfrac{\\pi}{3}\\right)$, so $x=n\\pi+(-1)^n\\left(-\\dfrac{\\pi}{3}\\right)$.'],
        ans: 'Principal: $\\dfrac{4\\pi}{3},\\dfrac{5\\pi}{3}$. General: $x=n\\pi+(-1)^{n+1}\\dfrac{\\pi}{3}$, $n\\in\\mathbb{Z}$ (equivalently $n\\pi+(-1)^n\\dfrac{4\\pi}{3}$).' },
      { tag: 'JEE', q: 'Solve $\\cos x=\\dfrac{1}{2}$.',
        steps: ['$\\cos x=\\cos\\dfrac{\\pi}{3}$', 'So $x=2n\\pi\\pm\\dfrac{\\pi}{3}$.'],
        ans: '$x=2n\\pi\\pm\\dfrac{\\pi}{3}$, $n\\in\\mathbb{Z}$' },
      { tag: 'JEE', q: 'Solve $2\\cos^2x+3\\sin x=0$.',
        steps: ['$2(1-\\sin^2x)+3\\sin x=0$, so $2\\sin^2x-3\\sin x-2=0$.', '$(2\\sin x+1)(\\sin x-2)=0$', '$\\sin x=2$ is impossible, so $\\sin x=-\\dfrac{1}{2}=\\sin\\left(-\\dfrac{\\pi}{6}\\right)$.', '$x=n\\pi+(-1)^n\\left(-\\dfrac{\\pi}{6}\\right)$'],
        ans: '$x=n\\pi+(-1)^{n+1}\\dfrac{\\pi}{6}$, $n\\in\\mathbb{Z}$' }
    ],
    rules: [['Reduce to one function first, then to $\\sin x=\\sin\\alpha$ form.', 'Never divide both sides by $\\sin x$ or $\\cos x$: you lose the solutions where it is 0. Factorise instead.'], ['Reject impossible values.', '$\\sin x=2$ or $\\cos x=-1.5$ has no solution; say so in one line.']],
    hooks: [['sin: plus-minus by turns; cos: plus-minus together; tan: just plus.', '$n\\pi+(-1)^n\\alpha$, $2n\\pi\\pm\\alpha$, $n\\pi+\\alpha$.'], ['Two dots per wave.', 'A horizontal line cuts each full wave of sin or cos twice; the general solution must produce both.']],
    mist: ['Writing only $x=2n\\pi+\\alpha$ for a cos equation and losing $2n\\pi-\\alpha$.', 'Cancelling $\\sin x$ from $\\sin x\\cos x=\\sin x$.', 'Giving principal solutions outside $[0,2\\pi)$.'],
    board: 'For 2025-26 CBSE lists general solutions for class work (formative assessment) only, so they do not carry marks in the annual exam. Check what your school includes in class tests.',
    jee: 'A regular source of questions: the number of solutions in an interval, sums of solutions, and equations that reduce to a quadratic in $\\sin x$ or $\\cos x$.',
    sim: 'eqn', sim2: 'graph'
  });
  M11start({
    id: 'ch3', n: 3, title: 'Trigonometric Functions',
    start: {
      lead: 'The longest chapter of the Sets and Functions unit and the base for inverse trigonometry, limits and calculus. It rests on one picture: a point moving round the unit circle, whose coordinates are $\\cos x$ and $\\sin x$. Every identity in the chapter follows from that picture and from $\\cos(x+y)$.',
      steps: [
        ['Measure angles in radians.', 'Convert degrees, minutes and seconds to radians and back, and use $l=r\\theta$ with $\\theta$ in radians.'],
        ['Define the functions on the unit circle.', 'cos is the x-coordinate, sin is the y-coordinate. Learn the values for $0, \\dfrac{\\pi}{6}, \\dfrac{\\pi}{4}, \\dfrac{\\pi}{3}, \\dfrac{\\pi}{2}$ and the signs in each quadrant.'],
        ['Draw the graphs.', 'Know the domain, range and period of all six, and sketch sin, cos and tan.'],
        ['Reduce any angle.', 'Remove whole turns, then use the allied-angle rule: odd multiple of $\\dfrac{\\pi}{2}$ changes the function, the quadrant gives the sign.'],
        ['Master $\\cos(x\\pm y)$ and $\\sin(x\\pm y)$.', 'Then derive tan and cot of a sum, the double and triple angles and the half-angle forms.'],
        ['Use sum and product formulas.', 'Turn sums into products to simplify ratios; turn products into sums to add or cancel.'],
        ['JEE aspirants only.', 'Add general solutions of $\\sin x=\\sin\\alpha$, $\\cos x=\\cos\\alpha$, $\\tan x=\\tan\\alpha$.']
      ],
      note: 'CBSE 2025-26 names: positive and negative angles, degree and radian measure, the unit-circle definition, $\\sin^2x+\\cos^2x=1$, signs, domain, range and graphs, $\\sin(x\\pm y)$ and $\\cos(x\\pm y)$ with the deduced tan, cot, sum and product formulas, and identities for $2x$ and $3x$. The general solution of $\\sin y=\\sin a$, $\\cos y=\\cos a$ and $\\tan y=\\tan a$ is listed for class (formative) assessment only and does not count in the annual exam. JEE Main still tests it, so it appears here as the last topic, marked JEE.',
      facts: [
        ['\\pi\\text{ rad}=180^\\circ', 'The conversion key'],
        ['\\sin^2x+\\cos^2x=1', 'For every real $x$'],
        ['\\cos(x+y)=\\cos x\\cos y-\\sin x\\sin y', 'The formula the rest comes from'],
        ['\\sin(x+y)=\\sin x\\cos y+\\cos x\\sin y', 'And its partner'],
        ['\\cos 2x=2\\cos^2x-1=1-2\\sin^2x', 'Three forms of $\\cos 2x$'],
        ['\\sin A+\\sin B=2\\sin\\tfrac{A+B}{2}\\cos\\tfrac{A-B}{2}', 'Sum to product']
      ],
      board: ['Proofs carry the marks', 'Expect values such as $\\sin 75^\\circ$, a "given one ratio, find the rest" question, conversions between degrees and radians, and two or three proofs of identities using the compound, double-angle and sum-to-product formulas. Proofs are usually the longer answers.'],
      jee: 'Trigonometric identities appear directly and inside limits, calculus and inverse trigonometry; general solutions and the range of $a\\sin x+b\\cos x$ are common.'
    },
    T: T,
    SIMS: [
      { id: 'radian', icon: '📐', title: 'Radians and arc length', desc: 'Turn the angle and change the radius. See the conversion to radians and why $l=r\\theta$ fails with degrees.' },
      { id: 'unit', icon: '⭕', title: 'The unit circle and the signs', desc: 'Move the angle round the circle, past whole turns and negative angles, and read all six values with their signs.' },
      { id: 'graph', icon: '〰️', title: 'Graphs, periods and asymptotes', desc: 'Pick a function and squeeze it with $b$ in $f(bx)$. Read the domain, range and period.' },
      { id: 'allied', icon: '🔄', title: 'Allied angles: function and sign', desc: 'Choose $\\dfrac{\\pi}{2}\\pm x$, $\\pi\\pm x$ and others. See when the function changes and where the sign comes from.' },
      { id: 'sum', icon: '➕', title: 'Why sin(x + y) is not sin x + sin y', desc: 'Compound, double, triple and sum formulas checked against the tempting wrong answer, with bars and the working.' },
      { id: 'eqn', icon: '🎯', title: 'General solutions (JEE)', desc: 'Set the principal angle and see every solution of $\\sin x=\\sin\\alpha$, $\\cos x=\\cos\\alpha$ or $\\tan x=\\tan\\alpha$ on the graph.' }
    ],
    S: { rd: 60, rr: 5, ud: 120, gf: 'sin', gb: 2, gx: 45, al: 'p2p', af: 'cos', alx: 30, sm: 'sa', sx: 45, sy: 30, ef: 'sin', esa: 30, eca: 60, eta: 45 },
    SIM: SIM,
    sheet: [
      { title: 'Values of the standard angles', head: ['$x$', '$0$', '$\\dfrac{\\pi}{6}$', '$\\dfrac{\\pi}{4}$', '$\\dfrac{\\pi}{3}$', '$\\dfrac{\\pi}{2}$', '$\\pi$', '$\\dfrac{3\\pi}{2}$', '$2\\pi$'],
        rows: [
          ['$\\sin x$', '$0$', '$\\dfrac{1}{2}$', '$\\dfrac{1}{\\sqrt{2}}$', '$\\dfrac{\\sqrt{3}}{2}$', '$1$', '$0$', '$-1$', '$0$'],
          ['$\\cos x$', '$1$', '$\\dfrac{\\sqrt{3}}{2}$', '$\\dfrac{1}{\\sqrt{2}}$', '$\\dfrac{1}{2}$', '$0$', '$-1$', '$0$', '$1$'],
          ['$\\tan x$', '$0$', '$\\dfrac{1}{\\sqrt{3}}$', '$1$', '$\\sqrt{3}$', 'not defined', '$0$', 'not defined', '$0$']
        ], note: 'Also useful: $\\sin 15^\\circ=\\cos 75^\\circ=\\dfrac{\\sqrt{3}-1}{2\\sqrt{2}}$, $\\cos 15^\\circ=\\sin 75^\\circ=\\dfrac{\\sqrt{3}+1}{2\\sqrt{2}}$, $\\tan 15^\\circ=2-\\sqrt{3}$, $\\tan 75^\\circ=2+\\sqrt{3}$.' },
      { title: 'Signs in the four quadrants', head: ['Quadrant', 'Angle', 'Positive', 'Negative'],
        rows: [
          ['I', '$0<x<\\dfrac{\\pi}{2}$', 'all six', 'none'],
          ['II', '$\\dfrac{\\pi}{2}<x<\\pi$', 'sin, cosec', 'cos, sec, tan, cot'],
          ['III', '$\\pi<x<\\dfrac{3\\pi}{2}$', 'tan, cot', 'sin, cosec, cos, sec'],
          ['IV', '$\\dfrac{3\\pi}{2}<x<2\\pi$', 'cos, sec', 'sin, cosec, tan, cot']
        ] },
      { title: 'Allied angles at a glance', head: ['Angle', '$\\sin$', '$\\cos$', '$\\tan$'],
        rows: [
          ['$-x$', '$-\\sin x$', '$\\cos x$', '$-\\tan x$'],
          ['$\\dfrac{\\pi}{2}-x$', '$\\cos x$', '$\\sin x$', '$\\cot x$'],
          ['$\\dfrac{\\pi}{2}+x$', '$\\cos x$', '$-\\sin x$', '$-\\cot x$'],
          ['$\\pi-x$', '$\\sin x$', '$-\\cos x$', '$-\\tan x$'],
          ['$\\pi+x$', '$-\\sin x$', '$-\\cos x$', '$\\tan x$'],
          ['$\\dfrac{3\\pi}{2}-x$', '$-\\cos x$', '$-\\sin x$', '$\\cot x$'],
          ['$\\dfrac{3\\pi}{2}+x$', '$-\\cos x$', '$\\sin x$', '$-\\cot x$'],
          ['$2\\pi-x$', '$-\\sin x$', '$\\cos x$', '$-\\tan x$']
        ], note: 'Odd multiple of $\\dfrac{\\pi}{2}$: change the function. Sign: the original function in the quadrant, with $x$ acute.' },
      { title: 'Domain, range and period', head: ['Function', 'Domain', 'Range', 'Period'],
        rows: [
          ['$\\sin x$', '$\\mathbb{R}$', '$[-1,1]$', '$2\\pi$'],
          ['$\\cos x$', '$\\mathbb{R}$', '$[-1,1]$', '$2\\pi$'],
          ['$\\tan x$', '$\\mathbb{R}-\\left\\{(2n+1)\\dfrac{\\pi}{2}\\right\\}$', '$\\mathbb{R}$', '$\\pi$'],
          ['$\\cot x$', '$\\mathbb{R}-\\{n\\pi\\}$', '$\\mathbb{R}$', '$\\pi$'],
          ['$\\sec x$', '$\\mathbb{R}-\\left\\{(2n+1)\\dfrac{\\pi}{2}\\right\\}$', '$(-\\infty,-1]\\cup[1,\\infty)$', '$2\\pi$'],
          ['$\\text{cosec}\\,x$', '$\\mathbb{R}-\\{n\\pi\\}$', '$(-\\infty,-1]\\cup[1,\\infty)$', '$2\\pi$']
        ] }
    ],
    exam: {
      lead: 'Marks in this chapter come from proofs, and proofs are won by choosing the right formula in the first line. Learn the formulas until you can write them without thinking, then practise spotting which one a question wants.',
      memory: [
        'The values of sin, cos and tan for $0$, $\\dfrac{\\pi}{6}$, $\\dfrac{\\pi}{4}$, $\\dfrac{\\pi}{3}$, $\\dfrac{\\pi}{2}$, and the signs in the four quadrants.',
        '$\\sin(x\\pm y)$, $\\cos(x\\pm y)$, $\\tan(x\\pm y)$ and $\\cot(x\\pm y)$.',
        '$\\sin 2x$, the three forms of $\\cos 2x$, $\\tan 2x$, and the triple-angle formulas.',
        'The four sum-to-product formulas and the three product-to-sum formulas, with their signs.',
        'Domain, range and period of the six functions, and rough graphs of sin, cos and tan.',
        'JEE only: general solutions of $\\sin x=\\sin\\alpha$, $\\cos x=\\cos\\alpha$, $\\tan x=\\tan\\alpha$.'
      ],
      board: [
        'In a proof, work on one side only (usually the more complicated one) and end with "= RHS".',
        'Name the formula in the first step, for example "using $\\cos A+\\cos B=2\\cos\\dfrac{A+B}{2}\\cos\\dfrac{A-B}{2}$".',
        'In "given one ratio" questions, write the line that fixes the sign from the quadrant.',
        'For half angles, find the quadrant of $\\dfrac{x}{2}$ before taking square roots.',
        'In conversions, show the minutes and seconds step by step.',
        'Give exact values with surds, not decimals, unless the question asks for an approximation.'
      ],
      jee: [
        'Convert sums into products to factorise; convert products into sums to telescope.',
        'For ranges, write $a\\sin x+b\\cos x$ as $\\sqrt{a^2+b^2}\\sin(x+\\alpha)$.',
        'For the number of solutions in an interval, list the general solution and count the integers $n$ that fit.',
        'Never cancel a trigonometric factor from both sides of an equation; factorise.',
        'Watch for $\\cos x\\cos 2x\\cos 4x\\cdots$: multiply and divide by $\\sin x$ and use $\\sin 2x=2\\sin x\\cos x$ repeatedly.'
      ],
      plan: [
        ['Day 1', 'Topics 1 and 2. Conversions and arc length, then the unit circle, standard values and signs. Use the radian and unit-circle labs.'],
        ['Day 2', 'Topics 3 and 4. Graphs and periods, then allied angles. Write the allied-angle table from memory and check five rows in the lab.'],
        ['Day 3', 'Topics 5 and 6. Compound, double and triple angles. Derive $\\cos 2x$ and $\\sin 3x$ yourself, then work the NCERT examples on exact values.'],
        ['Day 4', 'Topic 7 and the miscellaneous proofs in the NCERT exercises. Time yourself: a 4-mark proof should take under six minutes.'],
        ['Day 5 (JEE)', 'Topic 8. General solutions, then 20 previous-year JEE Main questions on trigonometric identities and equations.']
      ]
    }
  });
})();
