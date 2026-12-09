/* Maths Studio (Class 12): Chapter 8, Application of Integrals. Content and labs for the shared engine maths12_core.js. */
(function () {
  'use strict';
  var H = window.M12H, S = H.S;
  var NAVY = '#0e3a8a', OR = '#ff6b0a', INK = '#14213d', GREY = '#5b6785', GREEN = '#1f8b5c', RED = '#c23a3a', VIO = '#6d28d9';
  /* a number for use inside TeX (plain hyphen minus, no trailing zeros) */
  function tn(x, d) { if (!isFinite(x)) return '\\text{not defined}'; var v = +(+x).toFixed(d == null ? 3 : d); if (v === 0) v = 0; return String(v); }
  /* a number in brackets when negative, for substitution lines */
  function tb(x, d) { var s = tn(x, d); return s.charAt(0) === '-' ? '(' + s + ')' : s; }
  function out(id, lines) { var o = H.$('#' + id); if (o) o.innerHTML = lines.map(function (l) { return '<div style="margin:5px 0">' + l + '</div>'; }).join(''); }
  var SIM = {};
  /* ---- lab 1: area under a curve by strips ---- */
  var SF = {
    sq: { name: 'y = x²', f: function (x) { return x * x; }, F: function (x) { return x * x * x / 3; }, ft: 'x^2', Ft: '\\dfrac{x^3}{3}', ymax: 9.5 },
    rt: { name: 'y = √x', f: function (x) { return Math.sqrt(Math.max(x, 0)); }, F: function (x) { return 2 / 3 * Math.pow(Math.max(x, 0), 1.5); }, ft: '\\sqrt{x}', Ft: '\\dfrac{2}{3}x^{3/2}', ymax: 2.2 },
    sn: { name: 'y = sin x', f: function (x) { return Math.sin(x); }, F: function (x) { return -Math.cos(x); }, ft: '\\sin x', Ft: '-\\cos x', ymax: 1.3 },
    ln: { name: 'y = x/2 + 1', f: function (x) { return x / 2 + 1; }, F: function (x) { return x * x / 4 + x; }, ft: '\\left(\\dfrac{x}{2} + 1\\right)', Ft: '\\dfrac{x^2}{4} + x', ymax: 3 }
  };
  SIM.strips = {
    html: function () {
      return '<div class="oc-ctl">' + H.pills('stf', [['sq', '$y = x^2$'], ['rt', '$y = \\sqrt{x}$'], ['sn', '$y = \\sin x$'], ['ln', '$y = \\dfrac{x}{2} + 1$']]) + '</div>' +
        H.slider('sta', 'left limit $a$', 0, 3, 0.25) + H.slider('stb', 'right limit $b$', 0, 3, 0.25) + H.slider('stn', 'number of strips $n$', 1, 40, 1) +
        H.canvas('strips-cv', 280) + '<div class="oc-out" id="strips-out"></div>';
    },
    update: function () {
      var C = H.ctx2d('strips-cv'); if (!C) return;
      var d = SF[S.stf] || SF.sq, a = +S.sta, b = +S.stb, n = Math.max(1, Math.round(+S.stn)), g = C.g, i;
      var ax = H.axes(C, { xmin: -0.3, xmax: 3.3, ymin: -0.1 * d.ymax, ymax: d.ymax, xl: 'x', yl: 'y' });
      if (!(b > a)) {
        H.curve(C, ax, d.f, NAVY, 2.2, 0, 3.3);
        H.labIn(g, 'Set b greater than a', C.w / 2, 30, RED, 'center', 'bold 12px sans-serif', C.w);
        out('strips-out', ['The right limit must be greater than the left limit. Move $b$ above $a$ to see a region.'].map(H.rich));
        return;
      }
      var dx = (b - a) / n, sum = 0;
      H.shade(C, ax, d.f, null, a, b, 'rgba(14,58,138,.10)');
      for (i = 0; i < n; i++) {
        var xm = a + (i + 0.5) * dx, hgt = d.f(xm), x0 = ax.X(a + i * dx), x1 = ax.X(a + (i + 1) * dx), yt = ax.Y(hgt), y0 = ax.Y(0);
        sum += hgt * dx;
        g.fillStyle = 'rgba(255,107,10,.28)'; g.fillRect(x0, yt, x1 - x0, y0 - yt);
        g.strokeStyle = OR; g.lineWidth = 1; g.strokeRect(x0, yt, x1 - x0, y0 - yt);
      }
      H.curve(C, ax, d.f, NAVY, 2.4, 0, 3.3);
      H.line(g, ax.X(a), ax.Y(0), ax.X(a), ax.Y(d.f(a)), INK, 1.4, [4, 3]); H.line(g, ax.X(b), ax.Y(0), ax.X(b), ax.Y(d.f(b)), INK, 1.4, [4, 3]);
      H.labIn(g, 'a', ax.X(a), ax.Y(0) + 13, INK, 'center', 'bold 12px sans-serif', C.w); H.labIn(g, 'b', ax.X(b), ax.Y(0) + 13, INK, 'center', 'bold 12px sans-serif', C.w);
      H.labIn(g, d.name, ax.l + 26, ax.t + 12, NAVY, 'left', 'bold 12px sans-serif', C.w);
      var exact = d.F(b) - d.F(a), err = sum - exact;
      out('strips-out', [
        '<b>Rectangles</b> (height taken at the middle of each strip): ' + H.tex('\\Delta x = \\dfrac{b - a}{n} = \\dfrac{' + tn(b) + ' - ' + tn(a) + '}{' + n + '} = ' + tn(dx, 4)),
        H.tex('\\sum f(x_i)\\,\\Delta x = ' + tn(sum, 4)) + ' from ' + n + (n === 1 ? ' strip' : ' strips'),
        '<b>Exact area:</b> ' + H.tex('A = \\int_{' + tn(a) + '}^{' + tn(b) + '} ' + d.ft + '\\,dx = \\left[' + d.Ft + '\\right]_{' + tn(a) + '}^{' + tn(b) + '}'),
        H.tex('A = ' + tb(d.F(b), 4) + ' - ' + tb(d.F(a), 4) + ' = ' + tn(exact, 4)) + ' square units',
        'Difference (sum minus exact): <b>' + H.fx(err, 4) + '</b>. ' + (Math.abs(err) < 5e-5 ? 'The rectangles match the integral here.' : 'Increase $n$: the strips get thinner and the sum moves to the integral.').replace(/\$n\$/, 'n')
      ]);
    }
  };
  /* ---- lab 2: circle and ellipse ---- */
  SIM.conic = {
    html: function () {
      var el = S.cshape === 'ellipse';
      return '<div class="oc-ctl">' + H.pills('cshape', [['circle', 'Circle $x^2 + y^2 = a^2$'], ['ellipse', 'Ellipse $\\dfrac{x^2}{a^2} + \\dfrac{y^2}{b^2} = 1$']]) + '</div>' +
        H.slider('ca', el ? 'semi-axis $a$ (along x)' : 'radius $a$', 1, 4, 0.5) + (el ? H.slider('cb', 'semi-axis $b$ (along y)', 1, 3, 0.5) : '') + H.slider('cc', 'line $x = c$', 0, 4, 0.25) +
        H.canvas('conic-cv', 300) + '<div class="oc-out" id="conic-out"></div>';
    },
    update: function () {
      var C = H.ctx2d('conic-cv'); if (!C) return;
      var el = S.cshape === 'ellipse', a = Math.max(0.5, +S.ca), b = el ? Math.max(0.5, +S.cb) : a, c = Math.min(Math.max(0, +S.cc), a), g = C.g;
      var ratio = (C.w - 46) / (C.h - 34), need = Math.max(a, b) + 0.6, xh, yh;
      if (ratio >= 1) { yh = Math.max(need, (a + 0.6) / ratio); xh = yh * ratio; } else { xh = need; yh = xh / ratio; }
      var ax = H.axes(C, { xmin: -xh, xmax: xh, ymin: -yh, ymax: yh, xl: 'x', yl: 'y' });
      var f = function (x) { var v = a * a - x * x; return v > 0 ? b / a * Math.sqrt(v) : 0; }, nf = function (x) { return -f(x); };
      H.shade(C, ax, f, null, 0, a, 'rgba(14,58,138,.10)');
      if (c < a) H.shade(C, ax, f, nf, c, a, 'rgba(255,107,10,.38)');
      g.strokeStyle = NAVY; g.lineWidth = 2.4; g.beginPath(); g.ellipse(ax.X(0), ax.Y(0), ax.X(a) - ax.X(0), ax.Y(0) - ax.Y(b), 0, 0, 2 * Math.PI); g.stroke();
      H.line(g, ax.X(c), ax.t, ax.X(c), ax.b, OR, 1.8, [5, 4]);
      H.labIn(g, 'x = ' + H.fx(c, 2), ax.X(c) + 5, ax.t + 12, OR, 'left', 'bold 12px sans-serif', C.w);
      H.labIn(g, 'quadrant', ax.X(0) + 6, ax.Y(0) - 8, NAVY, 'left', '11px sans-serif', C.w);
      var whole = Math.PI * a * b, root = Math.sqrt(Math.max(a * a - c * c, 0)), asn = Math.asin(Math.min(1, c / a));
      var cut = b / a * (Math.PI * a * a / 2 - c * root - a * a * asn); if (cut < 0) cut = 0;
      var k = el ? '\\dfrac{' + tn(b) + '}{' + tn(a) + '}' : '', a2 = tn(a * a), rt = '\\sqrt{' + a2 + ' - x^2}';
      out('conic-out', [
        '<b>Upper half:</b> ' + H.tex('y = ' + k + rt),
        '<b>Whole ' + (el ? 'ellipse' : 'circle') + ':</b> ' + H.tex('A = 4' + (el ? ' \\cdot ' + k : '') + '\\int_0^{' + tn(a) + '} ' + rt + '\\,dx = ' + (el ? '\\pi(' + tn(a) + ')(' + tn(b) + ')' : '\\pi(' + tn(a) + ')^2') + ' = ' + tn(whole, 3)),
        '<b>One quadrant</b> (blue): ' + H.tex('\\dfrac{A}{4} = ' + tn(whole / 4, 3)),
        '<b>Part cut off by</b> ' + H.tex('x = ' + tn(c)) + ' (orange): ' + H.tex('A_c = 2' + (el ? ' \\cdot ' + k : '') + '\\int_{' + tn(c) + '}^{' + tn(a) + '} ' + rt + '\\,dx'),
        H.tex('A_c = ' + k + '\\left[x' + rt + ' + ' + a2 + '\\sin^{-1}\\dfrac{x}{' + tn(a) + '}\\right]_{' + tn(c) + '}^{' + tn(a) + '}'),
        H.tex('A_c = ' + k + '\\left[' + tn(Math.PI * a * a / 2, 3) + ' - ' + tn(c * root, 3) + ' - ' + tn(a * a * asn, 3) + '\\right] = ' + tn(cut, 3)) + ' square units',
        c >= a ? 'The line touches the curve at its end, so nothing is cut off. Move $c$ below $a$.'.replace(/\$/g, '') : c === 0 ? 'With c = 0 the line is the y-axis and the part cut off is exactly half the area.' : 'The part on the other side of the line is ' + H.fx(whole - cut, 3) + ' square units. The two parts add up to the whole area.'
      ]);
    }
  };
  /* ---- lab 3: parabola y² = 4ax and the line x = c, two kinds of strip ---- */
  SIM.parab = {
    html: function () {
      return '<div class="oc-ctl">' + H.pills('pstrip', [['v', 'Vertical strips ($dx$)'], ['h', 'Horizontal strips ($dy$)']]) + ' ' + H.btn('lr', 'Set $c = a$ (latus rectum)') + '</div>' +
        H.slider('pa', '$a$ in $y^2 = 4ax$', 0.5, 3, 0.5) + H.slider('pc', 'line $x = c$', 0.5, 6, 0.5) +
        H.canvas('parab-cv', 300) + '<div class="oc-out" id="parab-out"></div>';
    },
    act: function (name) { if (name === 'lr') S.pc = S.pa; },
    update: function () {
      var C = H.ctx2d('parab-cv'); if (!C) return;
      var a = Math.max(0.25, +S.pa), c = Math.max(0.25, +S.pc), k = 2 * Math.sqrt(a * c), g = C.g, i, m = 9;
      var ym = 2 * Math.sqrt(a * 6.6) + 0.6;
      var ax = H.axes(C, { xmin: -0.7, xmax: 6.6, ymin: -ym, ymax: ym, xl: 'x', yl: 'y' });
      var f = function (x) { return x > 0 ? 2 * Math.sqrt(a * x) : 0; }, nf = function (x) { return -f(x); };
      H.shade(C, ax, f, nf, 0, c, 'rgba(255,107,10,.20)');
      if (S.pstrip === 'h') { for (i = 1; i < m; i++) { var y = -k + 2 * k * i / m; H.line(g, ax.X(y * y / (4 * a)), ax.Y(y), ax.X(c), ax.Y(y), OR, 1.6); } }
      else { for (i = 1; i < m; i++) { var x = c * i / m; H.line(g, ax.X(x), ax.Y(f(x)), ax.X(x), ax.Y(-f(x)), OR, 1.6); } }
      H.curve(C, ax, f, NAVY, 2.4, 0, 6.6); H.curve(C, ax, nf, NAVY, 2.4, 0, 6.6);
      H.line(g, ax.X(c), ax.t, ax.X(c), ax.b, INK, 1.6, [5, 4]);
      H.dot(g, ax.X(a), ax.Y(0), VIO, 4); H.labIn(g, 'focus (' + H.fx(a, 2) + ', 0)', ax.X(a) + 7, ax.Y(0) + 15, VIO, 'left', '11px sans-serif', C.w);
      H.dot(g, ax.X(c), ax.Y(k), GREEN, 4); H.dot(g, ax.X(c), ax.Y(-k), GREEN, 4);
      H.labIn(g, 'x = ' + H.fx(c, 2), ax.X(c) + 5, ax.t + 12, INK, 'left', 'bold 12px sans-serif', C.w);
      H.labIn(g, 'y² = ' + H.fx(4 * a, 2) + 'x', ax.l + 26, ax.t + 12, NAVY, 'left', 'bold 12px sans-serif', C.w);
      var area = 8 / 3 * Math.sqrt(a) * Math.pow(c, 1.5), ah = 2 * (c * k - k * k * k / (12 * a)), fa = tn(4 * a), tc = tn(c), tk = tn(k, 3);
      var vert = [
        '<b>Vertical strips:</b> height ' + H.tex('2y = 2\\sqrt{' + fa + 'x}') + ', from ' + H.tex('x = 0') + ' to ' + H.tex('x = ' + tc),
        H.tex('A = 2\\int_0^{' + tc + '} \\sqrt{' + fa + 'x}\\,dx = 2\\sqrt{' + fa + '}\\left[\\dfrac{2}{3}x^{3/2}\\right]_0^{' + tc + '}'),
        H.tex('A = 2(' + tn(Math.sqrt(4 * a), 3) + ')\\cdot\\dfrac{2}{3}(' + tn(Math.pow(c, 1.5), 3) + ') = ' + tn(area, 3)) + ' square units'
      ];
      var hor = [
        '<b>Horizontal strips:</b> the line meets the parabola at ' + H.tex('y = \\pm\\sqrt{' + fa + ' \\cdot ' + tc + '} = \\pm ' + tk) + ', and a strip has length ' + H.tex(tc + ' - \\dfrac{y^2}{' + fa + '}'),
        H.tex('A = 2\\int_0^{' + tk + '} \\left(' + tc + ' - \\dfrac{y^2}{' + fa + '}\\right)dy = 2\\left[' + tc + 'y - \\dfrac{y^3}{' + tn(12 * a) + '}\\right]_0^{' + tk + '}'),
        H.tex('A = 2\\left[' + tn(c * k, 3) + ' - ' + tn(k * k * k / (12 * a), 3) + '\\right] = ' + tn(ah, 3)) + ' square units'
      ];
      var first = S.pstrip === 'h' ? hor : vert, second = S.pstrip === 'h' ? vert : hor;
      out('parab-out', first.concat(['<span style="color:' + GREY + '">The other way, for comparison:</span>'], second, [
        'Both give the same area. Check: two-thirds of the rectangle ' + H.tex('\\dfrac{2}{3}(' + tc + ')(' + tn(2 * k, 3) + ') = ' + tn(2 / 3 * c * 2 * k, 3)) +
        (Math.abs(c - a) < 1e-9 ? '. Here the line is the latus rectum, so ' + H.tex('A = \\dfrac{8a^2}{3} = ' + tn(8 * a * a / 3, 3)) + '.' : '.')
      ]));
    }
  };
  /* ---- lab 4: the integral versus the area ---- */
  var GF = {
    sin: { name: 'y = sin x', f: function (x) { return Math.sin(x); }, F: function (x) { return -Math.cos(x); }, ft: '\\sin x', Ft: '-\\cos x', lo: 0, hi: 6.5, ymin: -1.4, ymax: 1.4, roots: [[Math.PI, '\\pi'], [2 * Math.PI, '2\\pi']], da: 0, db: 4.5 },
    cube: { name: 'y = x³', f: function (x) { return x * x * x; }, F: function (x) { return x * x * x * x / 4; }, ft: 'x^3', Ft: '\\dfrac{x^4}{4}', lo: -2, hi: 2, ymin: -9, ymax: 9, roots: [[0, '0']], da: -2, db: 1 },
    quad: { name: 'y = x² − 4', f: function (x) { return x * x - 4; }, F: function (x) { return x * x * x / 3 - 4 * x; }, ft: '(x^2 - 4)', Ft: '\\dfrac{x^3}{3} - 4x', lo: -3, hi: 3, ymin: -5, ymax: 6, roots: [[-2, '-2'], [2, '2']], da: -3, db: 1 }
  };
  SIM.signed = {
    html: function () {
      var d = GF[S.sgf] || GF.sin;
      if (S.sgprev !== S.sgf) { S.sga = d.da; S.sgb = d.db; S.sgprev = S.sgf; }
      S.sga = Math.min(d.hi, Math.max(d.lo, +S.sga)); S.sgb = Math.min(d.hi, Math.max(d.lo, +S.sgb));
      return '<div class="oc-ctl">' + H.pills('sgf', [['sin', '$y = \\sin x$'], ['cube', '$y = x^3$'], ['quad', '$y = x^2 - 4$']]) + '</div>' +
        H.slider('sga', 'left limit $a$', d.lo, d.hi, 0.25) + H.slider('sgb', 'right limit $b$', d.lo, d.hi, 0.25) +
        H.canvas('signed-cv', 280) + '<div class="oc-out" id="signed-out"></div>';
    },
    update: function () {
      var C = H.ctx2d('signed-cv'); if (!C) return;
      var d = GF[S.sgf] || GF.sin, a = Math.min(d.hi, Math.max(d.lo, +S.sga)), b = Math.min(d.hi, Math.max(d.lo, +S.sgb)), g = C.g, i;
      var pad = (d.hi - d.lo) * 0.06, ax = H.axes(C, { xmin: d.lo - pad, xmax: d.hi + pad, ymin: d.ymin, ymax: d.ymax, xl: 'x', yl: 'y' });
      if (!(b > a)) {
        H.curve(C, ax, d.f, NAVY, 2.4);
        H.labIn(g, 'Set b greater than a', C.w / 2, 30, RED, 'center', 'bold 12px sans-serif', C.w);
        out('signed-out', ['The right limit must be greater than the left limit. Move b above a to see a region.']);
        return;
      }
      var pts = [[a, tn(a)]]; d.roots.forEach(function (r) { if (r[0] > a + 1e-9 && r[0] < b - 1e-9) pts.push(r); }); pts.push([b, tn(b)]);
      var lines = [], integral = 0, area = 0, parts = [];
      for (i = 0; i < pts.length - 1; i++) {
        var p = pts[i], q = pts[i + 1], v = d.F(q[0]) - d.F(p[0]); if (Math.abs(v) < 1e-12) v = 0;
        H.shade(C, ax, d.f, null, p[0], q[0], v >= 0 ? 'rgba(31,139,92,.30)' : 'rgba(194,58,58,.28)');
        H.labIn(g, (v >= 0 ? '+' : '−') + H.fx(Math.abs(v), 2), ax.X((p[0] + q[0]) / 2), ax.Y(0) + (v >= 0 ? -8 : 16), v >= 0 ? GREEN : RED, 'center', 'bold 12px sans-serif', C.w);
        integral += v; area += Math.abs(v); parts.push(tn(Math.abs(v), 3));
        lines.push(H.tex('\\int_{' + p[1] + '}^{' + q[1] + '} ' + d.ft + '\\,dx = \\left[' + d.Ft + '\\right]_{' + p[1] + '}^{' + q[1] + '} = ' + tn(v, 3)) + (v < 0 ? ' (below the x-axis)' : v > 0 ? ' (above the x-axis)' : ''));
      }
      H.curve(C, ax, d.f, NAVY, 2.4);
      H.line(g, ax.X(a), ax.t, ax.X(a), ax.b, INK, 1.3, [4, 3]); H.line(g, ax.X(b), ax.t, ax.X(b), ax.b, INK, 1.3, [4, 3]);
      H.labIn(g, 'a', ax.X(a) + 5, ax.b - 5, INK, 'left', 'bold 12px sans-serif', C.w); H.labIn(g, 'b', ax.X(b) + 5, ax.b - 5, INK, 'left', 'bold 12px sans-serif', C.w);
      for (i = 1; i < pts.length - 1; i++) H.dot(g, ax.X(pts[i][0]), ax.Y(0), OR, 4.5);
      var nsplit = pts.length - 2;
      out('signed-out', [
        nsplit ? '<b>Split at the root' + (nsplit > 1 ? 's' : '') + '</b> ' + H.tex('x = ' + pts.slice(1, -1).map(function (r) { return r[1]; }).join(',\\ ')) + ' (orange), where the curve crosses the x-axis.' : '<b>No root strictly between a and b</b>, so one integral is enough.'
      ].concat(lines, [
        '<b>Integral:</b> ' + H.tex('\\int_{' + tn(a) + '}^{' + tn(b) + '} ' + d.ft + '\\,dx = ' + tn(integral, 3)) + ' (the pieces added with their signs)',
        '<b>Area:</b> ' + H.tex('A = ' + parts.join(' + ') + ' = ' + tn(area, 3)) + ' square units (absolute values added)',
        Math.abs(area - Math.abs(integral)) < 5e-4 ? 'Here the curve stays on one side of the axis, so the area is the absolute value of the integral.' : 'The integral and the area differ because part of the region is below the x-axis.'
      ]));
    }
  };
  /* ---- lab 5: area between two curves (JEE) ---- */
  function linTex(m, c) { var s = m === 0 ? '' : m === 1 ? 'x' : m === -1 ? '-x' : tn(m) + 'x'; if (c !== 0 || s === '') s += (c < 0 ? ' - ' : s ? ' + ' : '') + tn(Math.abs(c)); return s.replace(/^ - /, '-'); }
  SIM.between = {
    html: function () {
      var ln = S.bmode !== 'par';
      return '<div class="oc-ctl">' + H.pills('bmode', [['line', 'Parabola $y = x^2$ and a line'], ['par', 'Two parabolas']]) + '</div>' +
        (ln ? H.slider('bm', 'slope $m$ of $y = mx + c$', -2, 2, 0.5) + H.slider('bc', 'intercept $c$', -1, 4, 0.5) : H.slider('bp', '$p$ in $y^2 = 4px$, $x^2 = 4py$', 0.25, 2, 0.25)) +
        H.canvas('between-cv', 300) + '<div class="oc-out" id="between-out"></div>' +
        '<p class="oc-small" style="margin-top:8px">JEE / enrichment: the area between two curves is beyond the CBSE 2025-26 syllabus.</p>';
    },
    update: function () {
      var C = H.ctx2d('between-cv'); if (!C) return; var g = C.g, ax;
      if (S.bmode === 'par') {
        var p = Math.max(0.25, +S.bp), e = 4 * p, top = e + 1, up = function (x) { return x > 0 ? 2 * Math.sqrt(p * x) : 0; }, lo = function (x) { return x * x / (4 * p); };
        ax = H.axes(C, { xmin: -0.25 * top, xmax: top, ymin: -0.25 * top, ymax: top, xl: 'x', yl: 'y' });
        H.shade(C, ax, up, lo, 0, e, 'rgba(255,107,10,.30)');
        H.curve(C, ax, up, NAVY, 2.4, 0, top); H.curve(C, ax, function (x) { return -up(x); }, NAVY, 1.2, 0, top); H.curve(C, ax, lo, VIO, 2.4);
        H.dot(g, ax.X(0), ax.Y(0), GREEN, 4.5); H.dot(g, ax.X(e), ax.Y(e), GREEN, 4.5);
        H.labIn(g, '(' + H.fx(e, 2) + ', ' + H.fx(e, 2) + ')', ax.X(e) - 8, ax.Y(e) + 16, GREEN, 'right', 'bold 11px sans-serif', C.w);
        H.labIn(g, 'y² = ' + H.fx(e, 2) + 'x', ax.r - 4, ax.Y(up(top * 0.55)) + 18, NAVY, 'right', 'bold 12px sans-serif', C.w);
        H.labIn(g, 'x² = ' + H.fx(e, 2) + 'y', ax.X(0) + 30, ax.t + 12, VIO, 'left', 'bold 12px sans-serif', C.w);
        var te = tn(e), A1 = 4 / 3 * Math.sqrt(p) * Math.pow(e, 1.5), A2 = e * e * e / (12 * p);
        out('between-out', [
          '<b>Intersections:</b> put ' + H.tex('y = \\dfrac{x^2}{' + te + '}') + ' in ' + H.tex('y^2 = ' + te + 'x') + ': ' + H.tex('x^4 = ' + tn(e * e * e) + 'x \\Rightarrow x = 0,\\ ' + te),
          '<b>Upper minus lower:</b> ' + H.tex('A = \\int_0^{' + te + '} \\left(\\sqrt{' + te + 'x} - \\dfrac{x^2}{' + te + '}\\right)dx'),
          H.tex('A = \\left[\\dfrac{2}{3}\\sqrt{' + te + '}\\,x^{3/2} - \\dfrac{x^3}{' + tn(3 * e) + '}\\right]_0^{' + te + '} = ' + tn(A1, 3) + ' - ' + tn(A2, 3)),
          H.tex('A = ' + tn(A1 - A2, 3)) + ' square units. Check: ' + H.tex('\\dfrac{16p^2}{3} = \\dfrac{16(' + tn(p) + ')^2}{3} = ' + tn(16 * p * p / 3, 3))
        ]);
        return;
      }
      var m = +S.bm, c = +S.bc, D = m * m + 4 * c, par = function (x) { return x * x; }, lnf = function (x) { return m * x + c; }, lt = linTex(m, c);
      ax = H.axes(C, { xmin: -3.6, xmax: 3.6, ymin: -2, ymax: 9.5, xl: 'x', yl: 'y' });
      var eq = '<b>Intersections:</b> ' + H.tex('x^2 = ' + lt + ' \\Rightarrow D = (' + tn(m) + ')^2 + 4(' + tn(c) + ') = ' + tn(D));
      if (D > 1e-9) {
        var r = Math.sqrt(D), x1 = (m - r) / 2, x2 = (m + r) / 2, G = function (x) { return m * x * x / 2 + c * x - x * x * x / 3; }, A = G(x2) - G(x1);
        H.shade(C, ax, lnf, par, x1, x2, 'rgba(255,107,10,.30)');
        H.curve(C, ax, par, NAVY, 2.4); H.curve(C, ax, lnf, VIO, 2.2);
        H.dot(g, ax.X(x1), ax.Y(x1 * x1), GREEN, 4.5); H.dot(g, ax.X(x2), ax.Y(x2 * x2), GREEN, 4.5);
        H.labIn(g, 'x₁ = ' + H.fx(x1, 2), ax.X(x1) - 9, Math.max(ax.t + 12, ax.Y(x1 * x1) + 17), GREEN, 'right', 'bold 11px sans-serif', C.w);
        H.labIn(g, 'x₂ = ' + H.fx(x2, 2), ax.X(x2) + 7, Math.max(ax.t + 12, ax.Y(x2 * x2) + 14), GREEN, 'left', 'bold 11px sans-serif', C.w);
        out('between-out', [
          eq + ', so ' + H.tex('x_1 = ' + tn(x1, 3) + ',\\ x_2 = ' + tn(x2, 3)),
          '<b>Upper minus lower</b> (the line is above the parabola between the roots): ' + H.tex('A = \\int_{' + tn(x1, 3) + '}^{' + tn(x2, 3) + '} \\left(' + lt + ' - x^2\\right)dx'),
          H.tex('A = \\left[' + (m !== 0 ? '\\dfrac{' + (m === 1 ? '' : m === -1 ? '-' : tn(m)) + 'x^2}{2}' : '') + (c !== 0 ? (c < 0 ? ' - ' : m !== 0 ? ' + ' : '') + tn(Math.abs(c)) + 'x' : '') + ' - \\dfrac{x^3}{3}\\right]_{' + tn(x1, 3) + '}^{' + tn(x2, 3) + '} = ' + tb(G(x2), 3) + ' - ' + tb(G(x1), 3)),
          H.tex('A = ' + tn(A, 3)) + ' square units. Check: ' + H.tex('\\dfrac{(x_2 - x_1)^3}{6} = \\dfrac{(' + tn(r, 3) + ')^3}{6} = ' + tn(r * r * r / 6, 3))
        ]);
      } else {
        H.curve(C, ax, par, NAVY, 2.4); H.curve(C, ax, lnf, VIO, 2.2);
        out('between-out', [eq, Math.abs(D) <= 1e-9 ? 'The line touches the parabola at one point, so no region is enclosed and the area is 0.' : 'D is negative: the line does not meet the parabola, so no region is enclosed. Raise c or change m.']);
      }
      H.labIn(g, 'y = x²', ax.X(-2.9) + 6, ax.Y(8.4), NAVY, 'left', 'bold 12px sans-serif', C.w);
      H.labIn(g, 'line', ax.r - 6, Math.min(ax.b - 6, Math.max(ax.t + 12, ax.Y(lnf(3.4)) - 6)), VIO, 'right', 'bold 12px sans-serif', C.w);
    }
  };

  M12start({
    id: 'ch8', n: 8, title: 'Application of Integrals',
    start: {
      lead: 'This chapter turns the definite integral into an area. It belongs to the Calculus unit, the largest unit of the CBSE paper, and usually gives one 5-mark or 3-mark question. The one idea: cut the region into thin strips, write the area of one strip, and integrate between the correct limits.',
      steps: [
        ['Draw first.', 'Sketch the curve, mark where it meets the axes and the given lines, and shade the region. Most wrong answers come from a wrong picture.'],
        ['Learn the vertical strip.', 'A strip of height $y$ and width $dx$ has area $y\\,dx$. Add the strips from $x = a$ to $x = b$ to get $\\int_a^b y\\,dx$.'],
        ['Learn the horizontal strip.', 'When the region rests against the y-axis, a strip of length $x$ and thickness $dy$ gives $\\int_c^d x\\,dy$.'],
        ['Handle regions below the x-axis.', 'The integral comes out negative there. Split the interval at the points where the curve crosses the axis and add the absolute values.'],
        ['Use symmetry.', 'For a circle, an ellipse or a parabola, find the area of one symmetric piece and multiply. It keeps the limits simple.'],
        ['Practise the standard regions.', 'Circle, ellipse, a parabola with a line such as $x = c$, and the area under a straight line. Know the integral of $\\sqrt{a^2 - x^2}$ by heart.'],
        ['Then, for JEE, the area between two curves.', 'Upper curve minus lower curve, between the points of intersection. This part is beyond the CBSE 2025-26 syllabus.']
      ],
      note: 'The CBSE 2025-26 syllabus names: applications in finding the area under simple curves, especially lines, circles, parabolas and ellipses (in standard form only). The rationalised book removed the section on the area between two curves, so the board question is about one curve with the axes or with lines such as $x = a$ and $y = c$.',
      facts: [
        ['A = \\int_a^b y\\,dx', 'Area under $y = f(x)$ from $x = a$ to $x = b$, with vertical strips'],
        ['A = \\int_c^d x\\,dy', 'Area between $x = g(y)$ and the y-axis, with horizontal strips'],
        ['A = \\int_a^b |f(x)|\\,dx', 'Area when the curve dips below the x-axis: split at the roots'],
        ['4\\int_0^a \\sqrt{a^2 - x^2}\\,dx = \\pi a^2', 'Area of the circle $x^2 + y^2 = a^2$'],
        ['\\dfrac{4b}{a}\\int_0^a \\sqrt{a^2 - x^2}\\,dx = \\pi ab', 'Area of the ellipse $\\dfrac{x^2}{a^2} + \\dfrac{y^2}{b^2} = 1$'],
        ['2\\int_0^a 2\\sqrt{ax}\\,dx = \\dfrac{8a^2}{3}', 'Area between $y^2 = 4ax$ and its latus rectum']
      ],
      board: ['One area question, usually 3 or 5 marks', 'Find the area of a circle, an ellipse or a region cut from a parabola by a line, using integration. Marks are given for the sketch, the correct integral with limits, the integration and the final value.'],
      jee: 'JEE Main asks the area between two curves in almost every session: a parabola and a line, two parabolas, or a circle with a line. Speed comes from knowing the standard results and from choosing the better strip.'
    },
    T: [
      { id: 'strips', icon: '📊', name: 'Area as a definite integral: vertical strips',
        idea: 'Think of the region under $y = f(x)$ as made of very thin vertical strips. Each strip is almost a rectangle of height $y$ and width $dx$, so its area is $dA = y\\,dx$. Adding all the strips from $x = a$ to $x = b$ is exactly what the definite integral does. For a straight line the answer must match the area of a trapezium or a triangle, which is a quick check.',
        f: [
          ['dA = y\\,dx', 'Area of one vertical strip of height $y$ and width $dx$'],
          ['A = \\int_a^b y\\,dx = \\int_a^b f(x)\\,dx', 'Region bounded by $y = f(x)$, the x-axis and the lines $x = a$, $x = b$, when $f(x) \\ge 0$'],
          ['A = \\lim_{n \\to \\infty} \\sum_{i=1}^{n} f(x_i)\\,\\Delta x', 'The integral is the limit of the sum of rectangles, with $\\Delta x = \\dfrac{b-a}{n}$'],
          ['A = F(b) - F(a)', 'Evaluate with an antiderivative $F$ of $f$ (second fundamental theorem)'],
          ['\\int_a^b (mx + c)\\,dx = \\dfrac{b-a}{2}\\,(y_a + y_b)', 'Under a line the integral equals the trapezium area, where $y_a$, $y_b$ are the heights at the ends']
        ],
        ex: [
          { tag: 'Board 2 marks', q: 'Find the area of the region bounded by the line $y = 2x + 1$, the x-axis and the lines $x = 1$ and $x = 3$.',
            steps: ['On $[1, 3]$ the line is above the x-axis, so $A = \\int_1^3 (2x + 1)\\,dx$.', '$A = \\left[x^2 + x\\right]_1^3$', '$A = (9 + 3) - (1 + 1) = 10$', 'Check with a trapezium: heights $3$ and $7$, width $2$, area $\\dfrac{1}{2}(3 + 7)(2) = 10$.'],
            ans: '$10$ square units.' },
          { tag: 'Board 3 marks', q: 'Find the area under the curve $y = x^2$ between $x = 1$ and $x = 3$, above the x-axis.',
            steps: ['$y = x^2 \\ge 0$, so $A = \\int_1^3 x^2\\,dx$.', '$A = \\left[\\dfrac{x^3}{3}\\right]_1^3$', '$A = \\dfrac{27}{3} - \\dfrac{1}{3} = \\dfrac{26}{3}$'],
            ans: '$\\dfrac{26}{3}$ square units.' },
          { tag: 'Board 3 marks', q: 'Find the area of the region bounded by $y = \\sqrt{x}$, the x-axis and the lines $x = 1$ and $x = 4$.',
            steps: ['$A = \\int_1^4 \\sqrt{x}\\,dx = \\int_1^4 x^{1/2}\\,dx$', '$A = \\left[\\dfrac{2}{3}x^{3/2}\\right]_1^4$', '$A = \\dfrac{2}{3}(8 - 1) = \\dfrac{14}{3}$'],
            ans: '$\\dfrac{14}{3}$ square units.' }
        ],
        rules: [
          ['Vertical strip: integrate $y$ with respect to $x$.', 'The limits are x-values. Do not put y-values as limits of a $dx$ integral.'],
          ['Write $y$ in terms of $x$ before integrating.', 'For $y^2 = 4ax$ the upper half is $y = 2\\sqrt{ax}$. The lower half needs symmetry or a separate integral.'],
          ['A line gives a trapezium or a triangle.', 'Use it only as a check. The question says "using integration", so the integral must be shown.']
        ],
        hooks: [
          ['Strip, sum, limit.', 'One strip has area $y\\,dx$. The integral sign is a stretched S for "sum".'],
          ['Height times width.', '$y$ is the height of the strip, $dx$ is its width. That is why the formula is $\\int y\\,dx$.']
        ],
        mist: ['Writing the answer without "square units".', 'Skipping the sketch, then using wrong limits.', 'Using the trapezium formula alone when the question asks for integration.'],
        board: 'A short question on the area under a line or a simple curve between two ordinates, or the first step of a longer area question.',
        jee: 'The strip idea itself is assumed. It appears inside questions where the limits are unknown and must be found from a given area.',
        sim: 'strips' },
      { id: 'hstrip', icon: '📏', name: 'Horizontal strips: integrating along y',
        idea: 'Some regions rest against the y-axis and are bounded by lines $y = c$ and $y = d$. Then a horizontal strip is easier: its length is $x$ and its thickness is $dy$, so $dA = x\\,dy$. Write $x$ in terms of $y$ and integrate between the y-values. Both kinds of strip give the same area, so choose the one that gives a single, simple integral.',
        f: [
          ['dA = x\\,dy', 'Area of one horizontal strip of length $x$ and thickness $dy$'],
          ['A = \\int_c^d x\\,dy = \\int_c^d g(y)\\,dy', 'Region bounded by $x = g(y)$, the y-axis and the lines $y = c$, $y = d$, when $g(y) \\ge 0$'],
          ['y = x^2 \\Rightarrow x = \\sqrt{y}\\ (x \\ge 0)', 'Make $x$ the subject before a $dy$ integral. Take the branch that matches the quadrant'],
          ['x^2 = 4ay \\Rightarrow x = 2\\sqrt{ay}', 'Right half of an upward parabola, used with horizontal strips']
        ],
        ex: [
          { tag: 'Board 3 marks', q: 'Find the area of the region in the first quadrant bounded by $y = x^2$, the y-axis and the lines $y = 1$ and $y = 4$.',
            steps: ['The region rests against the y-axis, so use horizontal strips: $A = \\int_1^4 x\\,dy$.', 'In the first quadrant $x = \\sqrt{y}$, so $A = \\int_1^4 y^{1/2}\\,dy$.', '$A = \\left[\\dfrac{2}{3}y^{3/2}\\right]_1^4$', '$A = \\dfrac{2}{3}(8 - 1) = \\dfrac{14}{3}$'],
            ans: '$\\dfrac{14}{3}$ square units.' },
          { tag: 'Board 3 marks', q: 'Find the area of the region bounded by the parabola $y^2 = 4x$, the y-axis and the line $y = 3$.',
            steps: ['From $y^2 = 4x$, $x = \\dfrac{y^2}{4}$. The strips run from $y = 0$ to $y = 3$.', '$A = \\int_0^3 \\dfrac{y^2}{4}\\,dy$', '$A = \\left[\\dfrac{y^3}{12}\\right]_0^3$', '$A = \\dfrac{27}{12} = \\dfrac{9}{4}$'],
            ans: '$\\dfrac{9}{4}$ square units.' },
          { tag: 'Board 5 marks', q: 'Find the area of the region bounded by the curve $y = x^2$ and the line $y = 4$.',
            steps: ['The region is symmetric about the y-axis, so $A = 2\\int_0^4 x\\,dy$ with $x = \\sqrt{y}$.', '$A = 2\\int_0^4 y^{1/2}\\,dy = 2\\left[\\dfrac{2}{3}y^{3/2}\\right]_0^4$', '$A = 2 \\cdot \\dfrac{2}{3} \\cdot 8 = \\dfrac{32}{3}$', 'Check with vertical strips: $\\int_{-2}^{2}(4 - x^2)\\,dx = 16 - \\dfrac{16}{3} = \\dfrac{32}{3}$.'],
            ans: '$\\dfrac{32}{3}$ square units.' }
        ],
        rules: [
          ['Horizontal strip: integrate $x$ with respect to $y$.', 'The limits are y-values. Convert the equation to $x = g(y)$ first.'],
          ['Pick the strip that touches the same two boundaries all the way.', 'If the strip changes its end curve part-way, you must split the integral or switch to the other strip.'],
          ['Both strips give the same area.', 'They do not give the same integrand. Never mix $y\\,dx$ with y-limits.']
        ],
        hooks: [
          ['Lines $y = c$: think $dy$.', 'Boundaries given as $y = 1$, $y = 4$ are a signal for horizontal strips.'],
          ['The limits match the letter after d.', '$dx$ takes x-limits, $dy$ takes y-limits.']
        ],
        mist: ['Integrating $y\\,dy$ instead of $x\\,dy$.', 'Forgetting to change $y = x^2$ into $x = \\sqrt{y}$.', 'Taking $x = \\pm\\sqrt{y}$ and losing the factor 2 for a symmetric region.'],
        board: 'Regions bounded by a parabola, the y-axis and one or two horizontal lines, for 3 marks.',
        jee: 'Choosing $dy$ often turns a two-part integral into one. This saves a minute in a between-curves question.',
        sim: 'parab' },
      { id: 'signed', icon: '➖', name: 'Regions below the x-axis and symmetry',
        idea: 'The integral $\\int_a^b f(x)\\,dx$ counts a region below the x-axis as negative. Area is never negative, so find where the curve crosses the axis, integrate each piece separately and add the absolute values. If the curve is symmetric, find one piece and multiply. The integral of an odd function over $[-a, a]$ is $0$, but the area is not.',
        f: [
          ['A = \\left|\\int_a^b f(x)\\,dx\\right|', 'When $f(x) \\le 0$ on the whole of $[a, b]$'],
          ['A = \\left|\\int_a^c f\\,dx\\right| + \\left|\\int_c^b f\\,dx\\right|', 'When the curve crosses the x-axis at $x = c$ between $a$ and $b$'],
          ['A = \\int_a^b |f(x)|\\,dx', 'The same statement in one line'],
          ['\\int_{-a}^{a} f\\,dx = 2\\int_0^a f\\,dx', 'Even function, $f(-x) = f(x)$: the graph is symmetric about the y-axis'],
          ['\\int_{-a}^{a} f\\,dx = 0,\\ A = 2\\left|\\int_0^a f\\,dx\\right|', 'Odd function, $f(-x) = -f(x)$: the integral cancels, the area doubles (when $f$ keeps one sign on $(0, a)$)'],
          ['\\int_0^{\\pi} \\sin x\\,dx = 2', 'One arch of $\\sin x$ (or of $\\cos x$) has area 2']
        ],
        ex: [
          { tag: 'Board 3 marks', q: 'Find the area bounded by the line $y = 2x - 4$, the x-axis and the lines $x = 0$ and $x = 3$.',
            steps: ['The line meets the x-axis at $x = 2$. It is below the axis on $[0, 2]$ and above it on $[2, 3]$.', '$\\int_0^2 (2x - 4)\\,dx = \\left[x^2 - 4x\\right]_0^2 = -4$', '$\\int_2^3 (2x - 4)\\,dx = \\left[x^2 - 4x\\right]_2^3 = -3 - (-4) = 1$', '$A = |-4| + 1 = 5$', 'Check: two triangles of areas $\\dfrac{1}{2}(2)(4) = 4$ and $\\dfrac{1}{2}(1)(2) = 1$.'],
            ans: '$5$ square units. The plain integral from $0$ to $3$ is $-3$, which is not the area.' },
          { tag: 'Board 3 marks', q: 'Find the area bounded by $y = \\sin x$ and the x-axis between $x = 0$ and $x = \\dfrac{3\\pi}{2}$.',
            steps: ['$\\sin x \\ge 0$ on $[0, \\pi]$ and $\\sin x \\le 0$ on $\\left[\\pi, \\dfrac{3\\pi}{2}\\right]$.', '$\\int_0^{\\pi} \\sin x\\,dx = \\left[-\\cos x\\right]_0^{\\pi} = 1 + 1 = 2$', '$\\int_{\\pi}^{3\\pi/2} \\sin x\\,dx = \\left[-\\cos x\\right]_{\\pi}^{3\\pi/2} = 0 - 1 = -1$', '$A = 2 + |-1| = 3$'],
            ans: '$3$ square units.' },
          { tag: 'Board 3 marks', q: 'Find the area bounded by the curve $y = x^3$, the x-axis and the lines $x = -2$ and $x = 1$.',
            steps: ['$y = x^3$ is below the x-axis for $x < 0$ and above it for $x > 0$. Split at $x = 0$.', '$\\int_{-2}^{0} x^3\\,dx = \\left[\\dfrac{x^4}{4}\\right]_{-2}^{0} = 0 - 4 = -4$', '$\\int_0^1 x^3\\,dx = \\left[\\dfrac{x^4}{4}\\right]_0^1 = \\dfrac{1}{4}$', '$A = |-4| + \\dfrac{1}{4} = \\dfrac{17}{4}$'],
            ans: '$\\dfrac{17}{4}$ square units.' }
        ],
        rules: [
          ['Find the roots between the limits before you integrate.', 'A root at an end point needs no split. Only roots strictly inside $(a, b)$ do.'],
          ['Take the absolute value of each piece, then add.', 'Taking the absolute value of the total is wrong: $|-4 + 1| = 3$, but the area is $5$.'],
          ['Use symmetry to halve the work.', 'Check the symmetry of the region, not only of the curve. Limits such as $-2$ to $1$ are not symmetric.']
        ],
        hooks: [
          ['Integral is a bank balance, area is the total money moved.', 'Deposits and withdrawals cancel in the balance. The area adds both.'],
          ['Odd function: zero integral, double area.', 'For $y = x^3$ over $[-a, a]$, or $y = \\sin x$ over $[-a, a]$ with $a \\le \\pi$.']
        ],
        mist: ['Reporting a negative area.', 'Integrating straight across a root and getting an answer that is too small.', 'Writing $\\int_0^{2\\pi} \\sin x\\,dx = 0$ as the area. The area is $4$.'],
        board: 'Area under $\\sin x$ or $\\cos x$ over an interval with a sign change, or a line that crosses the x-axis between the given ordinates.',
        jee: 'Areas involving $|x|$, $|\\sin x|$ or a cubic, where the split points are the whole question.',
        sim: 'signed' },
      { id: 'circle', icon: '⭕', name: 'Area of a circle and an ellipse',
        idea: 'A circle $x^2 + y^2 = a^2$ and an ellipse $\\dfrac{x^2}{a^2} + \\dfrac{y^2}{b^2} = 1$ are symmetric about both axes. Find the area in the first quadrant with vertical strips and multiply by 4. Both need the same standard integral, $\\int \\sqrt{a^2 - x^2}\\,dx$. A line $x = c$ cuts off a part whose area is twice the integral from $c$ to $a$.',
        f: [
          ['\\int \\sqrt{a^2 - x^2}\\,dx = \\dfrac{x}{2}\\sqrt{a^2 - x^2} + \\dfrac{a^2}{2}\\sin^{-1}\\dfrac{x}{a} + C', 'The standard integral for every circle and ellipse area'],
          ['y = \\sqrt{a^2 - x^2}', 'Upper half of the circle $x^2 + y^2 = a^2$'],
          ['A = 4\\int_0^a \\sqrt{a^2 - x^2}\\,dx = \\pi a^2', 'Whole circle: four times the first-quadrant area'],
          ['y = \\dfrac{b}{a}\\sqrt{a^2 - x^2}', 'Upper half of the ellipse $\\dfrac{x^2}{a^2} + \\dfrac{y^2}{b^2} = 1$'],
          ['A = \\dfrac{4b}{a}\\int_0^a \\sqrt{a^2 - x^2}\\,dx = \\pi ab', 'Whole ellipse'],
          ['A = 2\\int_c^a \\sqrt{a^2 - x^2}\\,dx', 'Part of the circle cut off by the line $x = c$, on the side away from the centre ($0 \\le c \\le a$)'],
          ['\\int_0^a \\sqrt{a^2 - x^2}\\,dx = \\dfrac{\\pi a^2}{4}', 'A quarter of the circle. Worth remembering as a number']
        ],
        ex: [
          { tag: 'Board 3 marks', q: 'Using integration, find the area enclosed by the circle $x^2 + y^2 = 16$.',
            steps: ['By symmetry $A = 4\\int_0^4 y\\,dx$ with $y = \\sqrt{16 - x^2}$.', '$A = 4\\left[\\dfrac{x}{2}\\sqrt{16 - x^2} + 8\\sin^{-1}\\dfrac{x}{4}\\right]_0^4$', 'At $x = 4$: $0 + 8\\sin^{-1}1 = 8 \\cdot \\dfrac{\\pi}{2} = 4\\pi$. At $x = 0$: $0$.', '$A = 4(4\\pi) = 16\\pi$'],
            ans: '$16\\pi$ square units.' },
          { tag: 'Board 5 marks', q: 'Using integration, find the area enclosed by the ellipse $\\dfrac{x^2}{9} + \\dfrac{y^2}{4} = 1$.',
            steps: ['Here $a = 3$, $b = 2$, and in the first quadrant $y = \\dfrac{2}{3}\\sqrt{9 - x^2}$.', '$A = 4\\int_0^3 \\dfrac{2}{3}\\sqrt{9 - x^2}\\,dx$', '$A = \\dfrac{8}{3}\\left[\\dfrac{x}{2}\\sqrt{9 - x^2} + \\dfrac{9}{2}\\sin^{-1}\\dfrac{x}{3}\\right]_0^3$', '$A = \\dfrac{8}{3}\\left[\\dfrac{9}{2} \\cdot \\dfrac{\\pi}{2} - 0\\right] = \\dfrac{8}{3} \\cdot \\dfrac{9\\pi}{4}$', '$A = 6\\pi$'],
            ans: '$6\\pi$ square units, which agrees with $\\pi ab = \\pi(3)(2)$.' },
          { tag: 'Board 5 marks', q: 'Find the area of the smaller part of the circle $x^2 + y^2 = 4$ cut off by the line $x = 1$.',
            steps: ['The smaller part lies between $x = 1$ and $x = 2$ and is symmetric about the x-axis.', '$A = 2\\int_1^2 \\sqrt{4 - x^2}\\,dx$', '$A = 2\\left[\\dfrac{x}{2}\\sqrt{4 - x^2} + 2\\sin^{-1}\\dfrac{x}{2}\\right]_1^2$', 'At $x = 2$: $0 + 2 \\cdot \\dfrac{\\pi}{2} = \\pi$. At $x = 1$: $\\dfrac{\\sqrt{3}}{2} + 2 \\cdot \\dfrac{\\pi}{6} = \\dfrac{\\sqrt{3}}{2} + \\dfrac{\\pi}{3}$.', '$A = 2\\left[\\pi - \\dfrac{\\pi}{3} - \\dfrac{\\sqrt{3}}{2}\\right] = \\dfrac{4\\pi}{3} - \\sqrt{3}$'],
            ans: '$\\dfrac{4\\pi}{3} - \\sqrt{3}$ square units (about $2.46$).' }
        ],
        rules: [
          ['Use one quadrant and multiply by 4.', 'Only for the whole curve. For a part cut off by $x = c$ the factor is 2 (top and bottom).'],
          ['At the upper limit $x = a$ the first term vanishes.', 'At a limit such as $x = c$ both terms survive. Evaluate each with care.'],
          ['$\\sin^{-1}$ values are in radians.', '$\\sin^{-1}1 = \\dfrac{\\pi}{2}$, $\\sin^{-1}\\dfrac{1}{2} = \\dfrac{\\pi}{6}$, $\\sin^{-1}\\dfrac{\\sqrt{3}}{2} = \\dfrac{\\pi}{3}$, $\\sin^{-1}\\dfrac{1}{\\sqrt{2}} = \\dfrac{\\pi}{4}$.']
        ],
        hooks: [
          ['Half $x$ root, half $a^2$ sine inverse.', 'The two terms of $\\int \\sqrt{a^2 - x^2}\\,dx$.'],
          ['Ellipse is a circle scaled by $\\dfrac{b}{a}$.', 'So its area is $\\pi a^2 \\cdot \\dfrac{b}{a} = \\pi ab$.']
        ],
        mist: ['Writing $\\pi r^2$ directly when the question says "using integration".', 'Dropping the factor $\\dfrac{b}{a}$ for the ellipse.', 'Using $\\sin^{-1}1 = 90$ in degrees.', 'Multiplying a cut-off part by 4 instead of 2.'],
        board: 'The area of a circle or an ellipse by integration, or the part of a circle cut off by a line $x = c$. Often 5 marks with the sketch.',
        jee: 'The standard areas $\\pi a^2$ and $\\pi ab$ and the segment area are used directly, as parts of a larger region.',
        sim: 'conic' },
      { id: 'parab', icon: '🌙', name: 'Parabolas with lines',
        idea: 'The parabola $y^2 = 4ax$ is symmetric about the x-axis, and $x^2 = 4ay$ about the y-axis. For $y^2 = 4ax$ cut by the line $x = c$, find the area above the x-axis with vertical strips and double it. For $x^2 = 4ay$ cut by $y = c$, use horizontal strips and double. The latus rectum is the special line $x = a$ through the focus.',
        f: [
          ['y = 2\\sqrt{ax}', 'Upper half of $y^2 = 4ax$'],
          ['A = 2\\int_0^c 2\\sqrt{ax}\\,dx = \\dfrac{8}{3}\\sqrt{a}\\,c^{3/2}', 'Area between $y^2 = 4ax$ and the line $x = c$'],
          ['A = \\dfrac{8a^2}{3}', 'Area between $y^2 = 4ax$ and its latus rectum $x = a$'],
          ['A = 2\\int_0^c 2\\sqrt{ay}\\,dy = \\dfrac{8}{3}\\sqrt{a}\\,c^{3/2}', 'Area between $x^2 = 4ay$ and the line $y = c$'],
          ['\\int \\sqrt{x}\\,dx = \\dfrac{2}{3}x^{3/2} + C', 'The integral used in every parabola area']
        ],
        ex: [
          { tag: 'Board 3 marks', q: 'Find the area of the region bounded by the parabola $y^2 = 8x$ and its latus rectum.',
            steps: ['$4a = 8$ gives $a = 2$, so the latus rectum is the line $x = 2$.', 'By symmetry $A = 2\\int_0^2 \\sqrt{8x}\\,dx = 4\\sqrt{2}\\int_0^2 x^{1/2}\\,dx$.', '$A = 4\\sqrt{2}\\left[\\dfrac{2}{3}x^{3/2}\\right]_0^2 = 4\\sqrt{2} \\cdot \\dfrac{2}{3} \\cdot 2\\sqrt{2}$', '$A = \\dfrac{32}{3}$'],
            ans: '$\\dfrac{32}{3}$ square units, which agrees with $\\dfrac{8a^2}{3}$ for $a = 2$.' },
          { tag: 'Board 5 marks', q: 'Find the area of the region bounded by $y^2 = 4x$ and the line $x = 3$.',
            steps: ['Upper half: $y = 2\\sqrt{x}$. By symmetry $A = 2\\int_0^3 2\\sqrt{x}\\,dx$.', '$A = 4\\left[\\dfrac{2}{3}x^{3/2}\\right]_0^3 = \\dfrac{8}{3} \\cdot 3\\sqrt{3}$', '$A = 8\\sqrt{3}$', 'Check with horizontal strips: the curve meets $x = 3$ at $y = \\pm 2\\sqrt{3}$, and $A = 2\\int_0^{2\\sqrt{3}} \\left(3 - \\dfrac{y^2}{4}\\right)dy$.', '$A = 2\\left[3y - \\dfrac{y^3}{12}\\right]_0^{2\\sqrt{3}} = 2\\left[6\\sqrt{3} - 2\\sqrt{3}\\right] = 8\\sqrt{3}$'],
            ans: '$8\\sqrt{3}$ square units.' },
          { tag: 'Board 3 marks', q: 'Find the area of the region in the first quadrant bounded by $x^2 = 4y$, the y-axis and the lines $y = 1$ and $y = 4$.',
            steps: ['In the first quadrant $x = 2\\sqrt{y}$. Use horizontal strips.', '$A = \\int_1^4 2\\sqrt{y}\\,dy = 2\\left[\\dfrac{2}{3}y^{3/2}\\right]_1^4$', '$A = \\dfrac{4}{3}(8 - 1) = \\dfrac{28}{3}$'],
            ans: '$\\dfrac{28}{3}$ square units.' }
        ],
        rules: [
          ['$y^2 = 4ax$ with $x = c$: vertical strips, then double.', 'A horizontal strip also works but its length is $c - \\dfrac{y^2}{4a}$, not $\\dfrac{y^2}{4a}$.'],
          ['$x^2 = 4ay$ with $y = c$: horizontal strips, then double.', 'In the first quadrant only, do not double.'],
          ['Read $a$ from $4a$.', '$y^2 = 8x$ has $a = 2$, not $8$. The latus rectum is $x = a$.']
        ],
        hooks: [
          ['Two-thirds of the rectangle.', 'The area between a parabola and a chord perpendicular to its axis is $\\dfrac{2}{3}$ of the enclosing rectangle. For $y^2 = 4x$, $x = 3$: $\\dfrac{2}{3}(3)(4\\sqrt{3}) = 8\\sqrt{3}$.'],
          ['Latus rectum area: 8 a squared by 3.', 'From $\\dfrac{8}{3}\\sqrt{a}\\,c^{3/2}$ with $c = a$.']
        ],
        mist: ['Forgetting to double for the part below the x-axis.', 'Writing $\\sqrt{4ax} = 4\\sqrt{ax}$. It is $2\\sqrt{ax}$.', 'Using the strip length $\\dfrac{y^2}{4a}$ for the region between the parabola and $x = c$. That is the region next to the y-axis.'],
        board: 'A parabola in standard form with its latus rectum, with $x = c$ or with two lines $y = c$, $y = d$, for 3 or 5 marks.',
        jee: 'The two-thirds rule and $\\dfrac{8a^2}{3}$ give instant answers. The same parabolas appear with lines and other parabolas in the next topic.',
        sim: 'parab' },
      { id: 'between', icon: '🎯', name: 'Area between two curves (JEE / enrichment, beyond CBSE 2025-26)',
        idea: '<b>JEE / enrichment, beyond CBSE 2025-26.</b> This section was removed from the rationalised NCERT book, but JEE Main asks it often. Find where the two curves meet, then integrate (upper curve minus lower curve) between those x-values. With horizontal strips it is (right curve minus left curve) between the y-values. If the curves swap places inside the interval, split there.',
        f: [
          ['A = \\int_a^b \\left[f(x) - g(x)\\right]dx', 'Upper curve $y = f(x)$, lower curve $y = g(x)$, between the intersection points $x = a$ and $x = b$'],
          ['A = \\int_c^d \\left[x_{\\text{right}} - x_{\\text{left}}\\right]dy', 'The same idea with horizontal strips'],
          ['A = \\dfrac{|a|\\,(x_2 - x_1)^3}{6}', 'Parabola $y = ax^2 + bx + c$ and a line meeting it at $x_1 < x_2$'],
          ['A = \\dfrac{16ab}{3}', 'Between the parabolas $y^2 = 4ax$ and $x^2 = 4by$'],
          ['A = \\dfrac{8a^2}{3m^3}', 'Between $y^2 = 4ax$ and the line $y = mx$ ($m > 0$)'],
          ['A = \\dfrac{a^2}{4}(\\pi - 2)', 'Smaller region between the circle $x^2 + y^2 = a^2$ and the line $x + y = a$']
        ],
        ex: [
          { tag: 'JEE', q: 'Find the area of the region bounded by the parabola $y = x^2$ and the line $y = x + 2$.',
            steps: ['Intersections: $x^2 = x + 2 \\Rightarrow (x - 2)(x + 1) = 0$, so $x = -1, 2$.', 'On $[-1, 2]$ the line is above the parabola, so $A = \\int_{-1}^{2} (x + 2 - x^2)\\,dx$.', '$A = \\left[\\dfrac{x^2}{2} + 2x - \\dfrac{x^3}{3}\\right]_{-1}^{2}$', '$A = \\left(2 + 4 - \\dfrac{8}{3}\\right) - \\left(\\dfrac{1}{2} - 2 + \\dfrac{1}{3}\\right) = \\dfrac{10}{3} + \\dfrac{7}{6}$', '$A = \\dfrac{9}{2}$. Check: $\\dfrac{(x_2 - x_1)^3}{6} = \\dfrac{27}{6}$.'],
            ans: '$\\dfrac{9}{2}$ square units.' },
          { tag: 'JEE', q: 'Find the area of the region enclosed between the parabolas $y^2 = 4x$ and $x^2 = 4y$.',
            steps: ['Put $y = \\dfrac{x^2}{4}$ in $y^2 = 4x$: $x^4 = 64x$, so $x = 0$ or $x = 4$.', 'On $[0, 4]$ the upper curve is $y = 2\\sqrt{x}$ and the lower is $y = \\dfrac{x^2}{4}$.', '$A = \\int_0^4 \\left(2\\sqrt{x} - \\dfrac{x^2}{4}\\right)dx = \\left[\\dfrac{4}{3}x^{3/2} - \\dfrac{x^3}{12}\\right]_0^4$', '$A = \\dfrac{32}{3} - \\dfrac{16}{3} = \\dfrac{16}{3}$'],
            ans: '$\\dfrac{16}{3}$ square units, which agrees with $\\dfrac{16ab}{3}$ for $a = b = 1$.' },
          { tag: 'JEE', q: 'Find the area of the smaller region bounded by the circle $x^2 + y^2 = 4$ and the line $x + y = 2$.',
            steps: ['The line meets the circle at $(2, 0)$ and $(0, 2)$. The smaller region lies in the first quadrant.', '$A = \\int_0^2 \\left[\\sqrt{4 - x^2} - (2 - x)\\right]dx$', '$\\int_0^2 \\sqrt{4 - x^2}\\,dx = \\dfrac{\\pi (2)^2}{4} = \\pi$ (a quarter of the circle)', '$\\int_0^2 (2 - x)\\,dx = \\left[2x - \\dfrac{x^2}{2}\\right]_0^2 = 2$', '$A = \\pi - 2$'],
            ans: '$(\\pi - 2)$ square units.' }
        ],
        rules: [
          ['Upper minus lower, between the intersection points.', 'Test one x-value inside the interval to see which curve is on top.'],
          ['If the curves cross inside the interval, split there.', 'Otherwise positive and negative parts cancel, as in the signed-area topic.'],
          ['Switch to $dy$ when the top or bottom boundary changes.', 'For $y^2 = 4ax$ with a slanting line, right minus left in $y$ is usually one integral.']
        ],
        hooks: [
          ['Top minus bottom, right minus left.', 'The strip length is always the larger coordinate minus the smaller.'],
          ['Cube of the gap over six.', 'For $y = x^2$ and a line: $\\dfrac{(x_2 - x_1)^3}{6}$.']
        ],
        mist: ['Subtracting in the wrong order and getting a negative area.', 'Using the limits of one curve’s intercepts instead of the intersection points.', 'Quoting a shortcut formula in a board answer. These formulas are for JEE checking only.'],
        board: 'Not in the CBSE 2025-26 syllabus. A board question stays with one curve and lines parallel to the axes.',
        jee: 'A regular question: a parabola and a line, two parabolas, a circle and a line, or curves with $|x|$. Sketch, find the intersections, choose the strip.',
        sim: 'between' }
    ],
    SIMS: [
      { id: 'strips', icon: '📊', title: 'Area under a curve by strips', desc: 'Choose a curve, set $a$, $b$ and the number of strips, and compare the sum of rectangles with the exact integral.' },
      { id: 'conic', icon: '⭕', title: 'Circle and ellipse areas', desc: 'Change $a$, $b$ and the line $x = c$ to see the area of the whole curve, one quadrant and the part cut off.' },
      { id: 'parab', icon: '🌙', title: 'Parabola: vertical or horizontal strips', desc: 'For $y^2 = 4ax$ and the line $x = c$, work out the area both ways and see the same value.' },
      { id: 'signed', icon: '➖', title: 'Integral versus area', desc: 'Move $a$ and $b$ on a curve that crosses the x-axis and compare the integral with the actual area.' },
      { id: 'between', icon: '🎯', title: 'Area between two curves (JEE)', desc: 'Change the line or the parabola, find the points of intersection and read the shaded area.' }
    ],
    S: { stf: 'sq', sta: 0.5, stb: 2.5, stn: 6, cshape: 'circle', ca: 3, cb: 2, cc: 1.5, pa: 1, pc: 3, pstrip: 'v', sgf: 'sin', sga: 0, sgb: 4.5, sgprev: 'sin', bmode: 'line', bm: 1, bc: 2, bp: 1 },
    SIM: SIM,
    sheet: [
      { title: 'Standard areas', head: ['Region', 'Integral', 'Area'],
        rows: [
          ['Circle $x^2 + y^2 = a^2$', '$4\\int_0^a \\sqrt{a^2 - x^2}\\,dx$', '$\\pi a^2$'],
          ['Ellipse $\\dfrac{x^2}{a^2} + \\dfrac{y^2}{b^2} = 1$', '$\\dfrac{4b}{a}\\int_0^a \\sqrt{a^2 - x^2}\\,dx$', '$\\pi ab$'],
          ['$y^2 = 4ax$ and its latus rectum', '$2\\int_0^a 2\\sqrt{ax}\\,dx$', '$\\dfrac{8a^2}{3}$'],
          ['$y^2 = 4ax$ and the line $x = c$', '$2\\int_0^c 2\\sqrt{ax}\\,dx$', '$\\dfrac{8}{3}\\sqrt{a}\\,c^{3/2}$'],
          ['$y = x^2$ and the line $y = c$', '$2\\int_0^c \\sqrt{y}\\,dy$', '$\\dfrac{4}{3}c^{3/2}$'],
          ['One arch of $y = \\sin x$', '$\\int_0^{\\pi} \\sin x\\,dx$', '$2$'],
          ['$y^2 = 4ax$ and $x^2 = 4by$ (JEE)', '$\\int_0^{x_1} (y_{\\text{upper}} - y_{\\text{lower}})\\,dx$', '$\\dfrac{16ab}{3}$']
        ],
        note: 'In a board answer, show the integral and the working. The last column is for checking.' },
      { title: 'Which strip to use', head: ['The region is bounded by', 'Strip', 'Integral'],
        rows: [
          ['A curve $y = f(x)$, the x-axis, $x = a$ and $x = b$', 'Vertical', '$\\int_a^b y\\,dx$'],
          ['A curve $x = g(y)$, the y-axis, $y = c$ and $y = d$', 'Horizontal', '$\\int_c^d x\\,dy$'],
          ['A curve that crosses the x-axis at $x = c$', 'Vertical, split at $c$', '$\\left|\\int_a^c y\\,dx\\right| + \\left|\\int_c^b y\\,dx\\right|$'],
          ['A circle or an ellipse', 'Vertical, one quadrant', '$4\\int_0^a y\\,dx$'],
          ['Two curves (JEE)', 'The one that keeps the same two ends', '$\\int (\\text{upper} - \\text{lower})\\,dx$']
        ] }
    ],
    exam: {
      lead: 'This is a short chapter with a fixed method, so the marks are safe if the sketch and the limits are right.',
      memory: [
        'The two strip formulas: $A = \\int_a^b y\\,dx$ and $A = \\int_c^d x\\,dy$.',
        'The standard integral $\\int \\sqrt{a^2 - x^2}\\,dx = \\dfrac{x}{2}\\sqrt{a^2 - x^2} + \\dfrac{a^2}{2}\\sin^{-1}\\dfrac{x}{a} + C$.',
        'The upper halves: $y = \\sqrt{a^2 - x^2}$ for the circle, $y = \\dfrac{b}{a}\\sqrt{a^2 - x^2}$ for the ellipse, $y = 2\\sqrt{ax}$ for $y^2 = 4ax$.',
        'The results $\\pi a^2$, $\\pi ab$ and $\\dfrac{8a^2}{3}$, to check your answer.',
        'The rule for a curve that crosses the x-axis: split at the roots and add the absolute values.',
        'The values $\\sin^{-1}1 = \\dfrac{\\pi}{2}$, $\\sin^{-1}\\dfrac{1}{2} = \\dfrac{\\pi}{6}$, $\\sin^{-1}\\dfrac{\\sqrt{3}}{2} = \\dfrac{\\pi}{3}$.'
      ],
      board: [
        'Draw a neat rough sketch, shade the required region and mark the points where the curve meets the lines. The sketch carries marks.',
        'Write the area as an integral with limits before integrating, and say which symmetry you used ("required area = 4 × area in the first quadrant").',
        'Show the antiderivative in square brackets with the limits, then the substitution of the upper and the lower limit.',
        'End with the value and the words "square units".',
        'If the question says "using integration", a formula such as $\\pi r^2$ earns no marks on its own. Use it only to check.'
      ],
      jee: [
        'Find the points of intersection first. They are the limits.',
        'Test a point inside the interval to decide which curve is upper, and split wherever the curves cross.',
        'Try the other strip if your integral needs two parts. Right minus left in $y$ is often a single integral.',
        'Keep the shortcuts ready: $\\dfrac{(x_2 - x_1)^3}{6}$ for $y = x^2$ with a line, $\\dfrac{16ab}{3}$ for two parabolas, two-thirds of the rectangle for a parabolic segment.',
        'For regions with $|x|$ or symmetric curves, find one half and double.'
      ],
      plan: [
        ['Day 1', 'Topics 1 to 3. Do the strips lab and the integral versus area lab. Work six areas under lines, $x^2$, $\\sqrt{x}$ and $\\sin x$, with a sketch each time.'],
        ['Day 2', 'Topics 4 and 5. Write out the circle, the ellipse and the parabola with its latus rectum in full, without looking. Then do the NCERT exercise and the miscellaneous exercise.'],
        ['Day 3', 'Past board questions on this chapter under time: 8 minutes for a 5-mark question. Check each answer with a standard result.'],
        ['JEE days', 'Topic 6 and the between-curves lab. Do 15 questions on a parabola with a line, two parabolas, and a circle with a line.']
      ]
    }
  });
})();
