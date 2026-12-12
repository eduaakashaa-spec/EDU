/* Maths Studio (Class 11): Chapter 13, Statistics. Content and labs; drawn by maths11_core.js. */
(function () {
  'use strict';
  var H = window.M11H, S = H.S;
  var NAVY = '#0e3a8a', OR = '#ff6b0a', INK = '#14213d', GREY = '#5b6785', GREEN = '#1f8b5c', RED = '#c23a3a', VIO = '#6d28d9';
  function out(id, html) { var e = H.$('#' + id); if (e) e.innerHTML = html; }
  function d3(x) { var v = +(+x).toFixed(4); if (v === 0) v = 0; return String(v); }   /* a number for use inside TeX */
  function clamp(x, a, b) { return Math.max(a, Math.min(b, x)); }
  var SIM = {}, BR = '<div style="height:9px"></div>';
  function sum(a) { return a.reduce(function (s, v) { return s + v; }, 0); }
  function median(a) { var s = a.slice().sort(function (p, q) { return p - q; }), n = s.length; return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; }
  function nice(span) { var raw = span / 6, p = Math.pow(10, Math.floor(Math.log10(raw))), m = raw / p; return (m < 1.5 ? 1 : m < 3.5 ? 2 : m < 7.5 ? 5 : 10) * p; }
  /* a number line from lo to hi at height y between pixels l and r; returns the map value -> pixel */
  function numLine(g, lo, hi, y, l, r) {
    if (hi - lo < 1e-9) { lo -= 1; hi += 1; }
    var X = function (v) { return l + (v - lo) / (hi - lo) * (r - l); }, st = nice(hi - lo), i;
    H.line(g, l, y, r, y, INK, 1.3);
    for (i = Math.ceil(lo / st - 1e-9); i * st <= hi + 1e-9; i++) { var v = i * st; H.line(g, X(v), y - 3, X(v), y + 3, INK, 1); H.lab(g, H.fx(v, 2), X(v), y + 14, GREY, 'center', '10px sans-serif'); }
    return X;
  }
  function tbl(head, rows) {
    return '<div class="oc-scroll"><table class="oc-tbl"><tr>' + head.map(function (h) { return '<th style="text-transform:none;font-size:13px;text-align:center">' + h + '</th>'; }).join('') + '</tr>' +
      rows.map(function (r, k) { return '<tr' + (r.hi ? ' style="background:#fff3e8"' : '') + '>' + r.c.map(function (c) { return '<td style="text-align:center">' + c + '</td>'; }).join('') + '</tr>'; }).join('') + '</table></div>';
  }
  var T = function (s) { return H.tex(String(s)); };
  /* KaTeX keeps a hidden MathML copy with position:absolute; without a positioned .katex it can sit beyond a scrolling table and widen the page on phones */
  if (!document.getElementById('m11-katex-fix')) { var st = document.createElement('style'); st.id = 'm11-katex-fix'; st.textContent = '#oc .katex{position:relative}'; document.head.appendChild(st); }

  /* ---- data sets shared by the ungrouped labs ---- */
  var DS = {
    marks: { name: 'marks of 8 students in a class test (out of 15)', x: [6, 7, 10, 12, 13, 4, 8, 12] },
    runs: { name: 'runs scored by a batter in 9 innings', x: [12, 45, 8, 30, 52, 3, 27, 19, 64] },
    temp: { name: 'maximum temperature in Chennai on 8 days (°C)', x: [31, 33, 34, 32, 35, 33, 30, 36] }
  };
  var DSP = [['marks', 'Test marks'], ['runs', 'Cricket runs'], ['temp', 'Chennai temperatures']];
  function dsData() { var D = DS[S.dset] || DS.marks, x = D.x.slice(), n = x.length; x[n - 1] = Math.max(0, x[n - 1] + Math.round(+S.dout || 0)); return { name: D.name, x: x }; }

  /* ---- Lab 1: deviations from the mean and from the median ---- */
  SIM.dev = {
    html: function () {
      return '<div class="oc-ctl">' + H.pills('dset', DSP) + '</div>' + H.slider('dout', 'change the last observation by', -20, 40, 1) +
        H.canvas('dev-cv', 280) + '<div class="oc-out" id="dev-out"></div>';
    },
    update: function () {
      var C = H.ctx2d('dev-cv'); if (!C) return; var g = C.g, D = dsData(), x = D.x, n = x.length;
      var mean = sum(x) / n, med = median(x), lo = Math.min.apply(null, x.concat([mean])), hi = Math.max.apply(null, x.concat([mean])), pad = (hi - lo) * 0.06 + 0.5;
      var axY = C.h - 34, X = numLine(g, lo - pad, hi + pad, axY, 22, C.w - 22), top = 30, rh = (axY - 12 - top) / n, i;
      H.line(g, X(mean), top - 12, X(mean), axY, OR, 2); H.line(g, X(med), top - 12, X(med), axY, GREEN, 2, [5, 4]);
      var mL = X(mean) < X(med) ? 'right' : 'left', mdL = mL === 'right' ? 'left' : 'right', off = function (a) { return a === 'right' ? -4 : 4; };
      if (Math.abs(X(mean) - X(med)) < 1) { mL = 'right'; mdL = 'left'; }
      H.labIn(g, 'mean ' + H.fx(mean, 2), X(mean) + off(mL), 12, OR, mL, 'bold 11px sans-serif', C.w);
      H.labIn(g, 'median ' + H.fx(med, 2), X(med) + off(mdL), 24, GREEN, mdL, 'bold 11px sans-serif', C.w);
      for (i = 0; i < n; i++) {
        var y = top + rh * (i + 0.5);
        H.line(g, X(x[i]), y - 2.5, X(mean), y - 2.5, 'rgba(255,107,10,.75)', 2);
        H.line(g, X(x[i]), y + 2.5, X(med), y + 2.5, 'rgba(31,139,92,.75)', 2);
        H.dot(g, X(x[i]), y, i === n - 1 ? RED : NAVY, 4.5);
      }
      H.labIn(g, 'Each row is one observation (red: the one you move). Orange: distance to the mean. Green: distance to the median.', C.w / 2, C.h - 4, GREY, 'center', '10px sans-serif', C.w);
      var dm = x.map(function (v) { return Math.abs(v - mean); }), dmd = x.map(function (v) { return Math.abs(v - med); }), mdA = sum(dm) / n, mdB = sum(dmd) / n;
      var rows = x.map(function (v, k) { return { hi: k === n - 1, c: [T(v), T(d3(dm[k])), T(d3(dmd[k]))] }; });
      rows.push({ c: ['<b>Sum</b>', T(d3(sum(dm))), T(d3(sum(dmd)))] });
      var srt = x.slice().sort(function (p, q) { return p - q; });
      out('dev-out', H.rich('<b>Data:</b> ' + D.name + '. Arranged in order: ' + srt.join(', ') + '.') + BR +
        H.tex('\\bar{x} = \\dfrac{\\sum x_i}{n} = \\dfrac{' + sum(x) + '}{' + n + '} = ' + d3(mean)) + ', &nbsp;' +
        H.rich(n % 2 ? 'median $M$ = the $\\left(\\dfrac{n+1}{2}\\right)$th value = ' + d3(med) : 'median $M$ = mean of the $\\dfrac{n}{2}$th and $\\left(\\dfrac{n}{2}+1\\right)$th values = ' + d3(med)) + BR +
        tbl([T('x_i'), T('|x_i - \\bar{x}|'), T('|x_i - M|')], rows) +
        H.tex('\\text{M.D.}(\\bar{x}) = \\dfrac{\\sum |x_i - \\bar{x}|}{n} = \\dfrac{' + d3(sum(dm)) + '}{' + n + '} = ' + d3(mdA)) + BR +
        H.tex('\\text{M.D.}(M) = \\dfrac{\\sum |x_i - M|}{n} = \\dfrac{' + d3(sum(dmd)) + '}{' + n + '} = ' + d3(mdB)) + BR +
        H.rich('Range $= ' + srt[n - 1] + ' - ' + srt[0] + ' = ' + (srt[n - 1] - srt[0]) + '$. ') +
        H.rich(mdB < mdA - 1e-9 ? '<b>M.D. about the median is smaller</b> than M.D. about the mean. It is never larger: the sum of absolute deviations is least about the median.' :
          '<b>The two mean deviations are equal here</b> (the mean and median give the same sum). M.D. about the median is never larger than about the mean.') +
        H.rich(Math.round(+S.dout || 0) ? ' Moving the last value shifted the mean by $' + d3(mean - sum(DS[S.dset] ? DS[S.dset].x : DS.marks.x) / n) + '$: the median moves much less, or not at all.' : ' Move the slider to push the last value far out and watch the mean chase it while the median stays put.'));
    }
  };

  /* ---- Lab 2: where is the spread smallest? ---- */
  var MS = { a: [3, 5, 6, 9, 17], b: [2, 4, 4, 7, 8, 11], c: [1, 2, 3, 4, 20] };
  SIM.mdmin = {
    html: function () {
      return '<div class="oc-ctl">' + H.pills('mset', [['a', '3, 5, 6, 9, 17'], ['b', '2, 4, 4, 7, 8, 11'], ['c', '1, 2, 3, 4, 20']]) + '</div>' +
        H.slider('ma', 'centre $a$', 0, 20, 0.5) + H.canvas('mdmin-cv1', 200) + '<div style="height:8px"></div>' + H.canvas('mdmin-cv2', 200) + '<div class="oc-out" id="mdmin-out"></div>';
    },
    update: function () {
      var x = MS[S.mset] || MS.a, n = x.length, a = clamp(+S.ma, 0, 20), mean = sum(x) / n, med = median(x);
      var f = function (t) { return sum(x.map(function (v) { return Math.abs(v - t); })) / n; }, q = function (t) { return sum(x.map(function (v) { return (v - t) * (v - t); })) / n; };
      var ymx1 = Math.max(f(0), f(20)) * 1.08, ymx2 = Math.max(q(0), q(20)) * 1.08;
      var draw = function (id, fn, ym, col, best, name) {
        var C = H.ctx2d(id); if (!C) return; var g = C.g, ax = H.axes(C, { xmin: 0, xmax: 20, ymin: 0, ymax: ym, xl: 'a' });
        H.curve(C, ax, fn, col, 2.4);
        x.forEach(function (v) { H.dot(g, ax.X(v), ax.Y(0), NAVY, 4); });
        H.line(g, ax.X(best), ax.Y(0), ax.X(best), ax.Y(fn(best)), GREEN, 1.5, [4, 4]);
        H.dot(g, ax.X(a), ax.Y(fn(a)), OR, 6);
        H.labIn(g, name + ' = ' + H.fx(fn(a), 3), ax.X(a) + 8, Math.max(24, ax.Y(fn(a)) - 8), OR, 'left', 'bold 11px sans-serif', C.w);
        H.labIn(g, name.split('(')[0] + ' about a', ax.l + 6, ax.t + 12, INK, 'left', 'bold 11px sans-serif', C.w);
      };
      draw('mdmin-cv1', f, ymx1, NAVY, med, 'M.D.(a)');
      draw('mdmin-cv2', q, ymx2, VIO, mean, 'mean square(a)');
      var even = n % 2 === 0, s = x.slice().sort(function (p, r) { return p - r; }), m1 = s[n / 2 - 1], m2 = s[n / 2];
      out('mdmin-out', H.rich('<b>Data:</b> ' + x.join(', ') + ', so $\\bar{x} = ' + d3(mean) + '$ and $M = ' + d3(med) + '$.') + BR +
        H.tex('\\dfrac{1}{n}\\sum |x_i - a| = ' + d3(f(a))) + ' &nbsp; and &nbsp; ' + H.tex('\\dfrac{1}{n}\\sum (x_i - a)^2 = ' + d3(q(a))) + H.rich(' at $a = ' + d3(a) + '$.') + BR +
        H.rich('<b>Top graph:</b> the mean of absolute deviations is least at the median, $' + d3(f(med)) + '$' + (even && m2 > m1 ? ', and in fact equally small for every $a$ from $' + m1 + '$ to $' + m2 + '$ (the flat bottom), because $n$ is even.' : '.') + ' This is why the median is a natural centre for mean deviation.') + BR +
        H.rich('<b>Bottom graph:</b> the mean of squared deviations is least at the mean $\\bar{x} = ' + d3(mean) + '$, and that least value is the variance $\\sigma^2 = ' + d3(q(mean)) + '$. This is why variance is measured about the mean.') +
        (Math.abs(a - med) < 1e-9 || (even && a >= m1 && a <= m2) ? BR + H.rich('<b>You are at a minimum of the top graph.</b>') : '') + (Math.abs(a - mean) < 0.26 ? BR + H.rich('<b>You are at (or next to) the minimum of the bottom graph.</b>') : ''));
    }
  };

  /* ---- Lab 3: change of origin and scale ---- */
  SIM.shift = {
    html: function () {
      return '<div class="oc-ctl">' + H.pills('dset', DSP) + '</div>' + H.slider('tb', 'multiply each value by $b$', -3, 3, 0.5) + H.slider('ta', 'then add $a$', -20, 20, 1) +
        H.canvas('shift-cv', 230) + '<div class="oc-out" id="shift-out"></div>';
    },
    update: function () {
      var C = H.ctx2d('shift-cv'); if (!C) return; var g = C.g, x = (DS[S.dset] || DS.marks).x, n = x.length, a = Math.round(+S.ta), b = +S.tb;
      var y = x.map(function (v) { return b * v + a; }), mx = sum(x) / n, my = sum(y) / n;
      var vx = sum(x.map(function (v) { return (v - mx) * (v - mx); })) / n, vy = sum(y.map(function (v) { return (v - my) * (v - my); })) / n;
      var mdx = sum(x.map(function (v) { return Math.abs(v - mx); })) / n, mdy = sum(y.map(function (v) { return Math.abs(v - my); })) / n;
      var all = x.concat(y), lo = Math.min.apply(null, all), hi = Math.max.apply(null, all), pad = (hi - lo) * 0.05 + 1;
      var axY = C.h - 30, X = numLine(g, lo - pad, hi + pad, axY, 18, C.w - 18);
      var row = function (vals, m, sd, yy, col, name) {
        H.line(g, X(m - sd), yy, X(m + sd), yy, col, 6); H.line(g, X(m), yy - 14, X(m), yy + 14, col, 2);
        vals.forEach(function (v) { H.dot(g, X(v), yy - 20, col, 4); });
        H.labIn(g, name + ': mean ' + H.fx(m, 2) + ', SD ' + H.fx(sd, 2), 10, yy + 26, col, 'left', 'bold 11px sans-serif', C.w);
      };
      row(x, mx, Math.sqrt(vx), 50, NAVY, 'x (original)');
      row(y, my, Math.sqrt(vy), 128, OR, 'y = ' + H.fx(b, 2) + 'x ' + (a < 0 ? '− ' + Math.abs(a) : '+ ' + a));
      var bs = d3(b), ab = d3(Math.abs(b));
      out('shift-out', H.rich('<b>$x$:</b> ' + x.join(', ') + '. <b>$y_i = ' + bs + 'x_i ' + (a < 0 ? '- ' + (-a) : '+ ' + a) + '$:</b> ' + y.map(function (v) { return H.fx(v, 2); }).join(', ') + '. The thick bar on each row runs from mean − SD to mean + SD.') + BR +
        H.tex('\\bar{y} = b\\bar{x} + a = ' + bs + ' \\times ' + d3(mx) + (a < 0 ? ' - ' + (-a) : ' + ' + a) + ' = ' + d3(my)) + BR +
        H.tex('\\sigma_y^2 = b^2 \\sigma_x^2 = ' + d3(b * b) + ' \\times ' + d3(vx) + ' = ' + d3(vy)) + ' &nbsp; ' + H.tex('\\sigma_y = |b|\\,\\sigma_x = ' + ab + ' \\times ' + d3(Math.sqrt(vx)) + ' = ' + d3(Math.sqrt(vy))) + BR +
        H.tex('\\text{M.D.}_y = |b|\\,\\text{M.D.}_x = ' + ab + ' \\times ' + d3(mdx) + ' = ' + d3(mdy)) + BR +
        H.rich(b === 0 ? '<b>$b = 0$:</b> every $y_i$ equals $' + a + '$, so there is no spread at all and $\\sigma_y = 0$.' :
          '<b>Adding $a$ moves the whole picture but does not change the spread.</b> Multiplying by $b$ multiplies every distance by $|b|$, so SD and M.D. scale by $|b|$ and variance by $b^2$.' + (b < 0 ? ' A negative $b$ flips the data, yet the SD stays positive: it is $|b|\\sigma_x$, not $b\\sigma_x$.' : '')));
    }
  };

  /* ---- grouped data presets (labs 4 and 5) ---- */
  var GS = {
    marks: { name: 'marks of 50 students', lo: 30, h: 10, f: [3, 7, 12, 15, 8, 3, 2], unit: '' },
    wages: { name: 'daily wages of 48 workers in a Pune factory (₹)', lo: 300, h: 100, f: [5, 9, 14, 10, 6, 4], unit: '₹' },
    height: { name: 'heights of 50 students (cm)', lo: 140, h: 5, f: [4, 9, 16, 12, 6, 3], unit: '' }
  };
  var GSP = [['marks', 'Marks'], ['wages', 'Daily wages (₹)'], ['height', 'Heights (cm)']];
  function grp(extraLast, extraFirst) {
    var G = GS[S.gset] || GS.marks, f = G.f.slice(), k = f.length, i, cls = [], x = [];
    f[k - 1] += Math.round(extraLast || 0); f[0] += Math.round(extraFirst || 0);
    for (i = 0; i < k; i++) { cls.push((G.lo + i * G.h) + '-' + (G.lo + (i + 1) * G.h)); x.push(G.lo + (i + 0.5) * G.h); }
    return { G: G, f: f, k: k, cls: cls, x: x, N: sum(f) };
  }
  function hist(C, D, marks) {   /* draws a histogram; returns {X, base, top} */
    var g = C.g, l = 22, r = C.w - 14, base = C.h - 34, top = 28, k = D.k, mx = Math.max.apply(null, D.f), lo = D.G.lo, hi = D.G.lo + k * D.G.h;
    var X = function (v) { return l + (v - lo) / (hi - lo) * (r - l); }, i;
    for (i = 0; i < k; i++) { var bh = (base - top) * D.f[i] / mx; g.fillStyle = '#dbe6fb'; g.fillRect(X(lo + i * D.G.h) + 1, base - bh, X(lo + (i + 1) * D.G.h) - X(lo + i * D.G.h) - 2, bh); H.lab(g, String(D.f[i]), X(D.x[i]), base - bh - 4, NAVY, 'center', '10px sans-serif'); }
    H.line(g, l, base, r, base, INK, 1.3);
    var every = (r - l) / k < 30 ? 2 : 1;
    for (i = 0; i <= k; i += every) H.lab(g, String(lo + i * D.G.h), X(lo + i * D.G.h), base + 13, GREY, 'center', '10px sans-serif');
    return { X: X, base: base, top: top, lo: lo, hi: hi };
  }

  /* ---- Lab 4: grouped data, step deviation ---- */
  SIM.step = {
    html: function () {
      var D = grp(S.sfx), Ai = clamp(Math.round(+S.sA), 0, D.k - 1);
      return '<div class="oc-ctl">' + H.pills('gset', GSP) + '</div>' +
        '<p class="oc-small" style="margin:8px 0 4px"><b>Assumed mean $A$</b> (any class mark works)</p><div class="oc-ctl">' + H.pills('sA', D.x.map(function (v, i) { return [i, String(v)]; }), Ai, 'or') + '</div>' +
        '<div class="oc-ctl">' + H.pills('sh', [['h', 'divide by $h$ (step deviation)'], ['one', 'do not divide ($h = 1$)']]) + '</div>' +
        H.slider('sfx', 'extra entries in the top class', 0, 20, 1) + H.canvas('step-cv', 230) + '<div class="oc-out" id="step-out"></div>';
    },
    update: function () {
      var C = H.ctx2d('step-cv'); if (!C) return; var g = C.g, D = grp(S.sfx), Ai = clamp(Math.round(+S.sA), 0, D.k - 1), A = D.x[Ai], h = S.sh === 'one' ? 1 : D.G.h, N = D.N;
      var y = D.x.map(function (v) { return (v - A) / h; }), fy = y.map(function (v, i) { return D.f[i] * v; }), fy2 = y.map(function (v, i) { return D.f[i] * v * v; });
      var Sfy = sum(fy), Sfy2 = sum(fy2), mean = A + h * Sfy / N, vr = h * h / (N * N) * (N * Sfy2 - Sfy * Sfy), sd = Math.sqrt(Math.max(0, vr));
      var direct = sum(D.x.map(function (v, i) { return D.f[i] * (v - mean) * (v - mean); })) / N;
      var P = hist(C, D);
      g.fillStyle = 'rgba(255,107,10,.12)'; g.fillRect(P.X(mean - sd), P.top - 14, P.X(mean + sd) - P.X(mean - sd), P.base - P.top + 14);
      H.line(g, P.X(mean), P.top - 14, P.X(mean), P.base, OR, 2);
      H.labIn(g, 'mean ' + H.fx(mean, 2) + ',  shaded: mean ± SD (' + H.fx(sd, 2) + ')', P.X(mean), 12, OR, 'center', 'bold 11px sans-serif', C.w);
      H.line(g, P.X(A), P.base + 18, P.X(A), P.base + 2, VIO, 2); H.labIn(g, 'A', P.X(A) + 4, P.base + 26, VIO, 'left', 'bold 11px sans-serif', C.w);
      var rows = D.x.map(function (v, i) { return { hi: i === Ai, c: [D.cls[i], T(D.f[i]), T(d3(v)), T(d3(y[i])), T(d3(fy[i])), T(d3(fy2[i]))] }; });
      rows.push({ c: ['<b>Total</b>', T('N = ' + N), '', '', T(d3(Sfy)), T(d3(Sfy2))] });
      out('step-out', H.rich('<b>Data:</b> ' + D.G.name + '. Class marks $x_i$, assumed mean $A = ' + A + '$, $h = ' + h + '$, and $y_i = \\dfrac{x_i - A}{h}$.') +
        tbl(['Class', T('f_i'), T('x_i'), T('y_i'), T('f_i y_i'), T('f_i y_i^2')], rows) +
        H.tex('\\bar{x} = A + h \\times \\dfrac{\\sum f_i y_i}{N} = ' + A + ' + ' + h + ' \\times \\dfrac{' + d3(Sfy) + '}{' + N + '} = ' + d3(mean)) + BR +
        H.tex('\\sigma^2 = \\dfrac{h^2}{N^2}\\left[N\\sum f_i y_i^2 - \\left(\\sum f_i y_i\\right)^2\\right]') + BR +
        H.tex('= \\dfrac{' + (h * h) + '}{' + (N * N) + '}\\left[' + N + ' \\times ' + d3(Sfy2) + ' - (' + d3(Sfy) + ')^2\\right] = ' + d3(vr)) + BR +
        H.tex('\\sigma = \\sqrt{' + d3(vr) + '} \\approx ' + d3(sd)) + BR +
        'Direct check: ' + H.tex('\\dfrac{1}{N}\\sum f_i (x_i - \\bar{x})^2 = ' + d3(direct)) + BR +
        H.rich('<b>Change $A$ or $h$: the table changes, the answers do not.</b> The shortcut only makes the numbers small. ' + (S.sh === 'one' ? 'Without dividing by $h$ the $y_i$ are larger, so the arithmetic is heavier.' : 'Remember to multiply back by $h$ for the mean and by $h^2$ for the variance.')));
    }
  };

  /* ---- Lab 5: mean deviation about the median, grouped data ---- */
  SIM.mdg = {
    html: function () {
      return '<div class="oc-ctl">' + H.pills('gset', GSP) + '</div>' + H.slider('gfx', 'extra entries in the first class', 0, 30, 1) +
        H.canvas('mdg-cv', 250) + '<div class="oc-out" id="mdg-out"></div>';
    },
    update: function () {
      var C = H.ctx2d('mdg-cv'); if (!C) return; var g = C.g, D = grp(0, S.gfx), N = D.N, k = D.k, i, cf = [], c = 0;
      for (i = 0; i < k; i++) { c += D.f[i]; cf.push(c); }
      var mi = 0; while (cf[mi] < N / 2) mi++;
      var l = D.G.lo + mi * D.G.h, Cb = mi ? cf[mi - 1] : 0, fm = D.f[mi], M = l + (N / 2 - Cb) / fm * D.G.h;
      var dev = D.x.map(function (v) { return Math.abs(v - M); }), fd = dev.map(function (v, j) { return D.f[j] * v; }), md = sum(fd) / N;
      var mean = sum(D.x.map(function (v, j) { return v * D.f[j]; })) / N, mdMean = sum(D.x.map(function (v, j) { return D.f[j] * Math.abs(v - mean); })) / N;
      var P = hist(C, D), Yc = function (v) { return P.base - (P.base - P.top) * v / N; };
      g.strokeStyle = VIO; g.lineWidth = 2; g.beginPath(); g.moveTo(P.X(P.lo), Yc(0));
      for (i = 0; i < k; i++) g.lineTo(P.X(D.G.lo + (i + 1) * D.G.h), Yc(cf[i]));
      g.stroke();
      for (i = 0; i < k; i++) H.dot(g, P.X(D.G.lo + (i + 1) * D.G.h), Yc(cf[i]), VIO, 3);
      H.line(g, P.X(P.lo), Yc(N / 2), P.X(M), Yc(N / 2), GREEN, 1.5, [5, 4]); H.line(g, P.X(M), Yc(N / 2), P.X(M), P.base, GREEN, 2);
      H.labIn(g, 'N/2 = ' + H.fx(N / 2, 1), P.X(P.lo) + 4, Yc(N / 2) - 5, GREEN, 'left', 'bold 11px sans-serif', C.w);
      H.labIn(g, 'M ≈ ' + H.fx(M, 2), P.X(M) + 4, P.base - 6, GREEN, 'left', 'bold 11px sans-serif', C.w);
      H.labIn(g, 'Bars: frequencies.  Purple: less-than cumulative frequency (ogive).', C.w / 2, 12, GREY, 'center', '10px sans-serif', C.w);
      var rows = D.x.map(function (v, j) { return { hi: j === mi, c: [D.cls[j], T(D.f[j]), T(cf[j]), T(d3(v)), T(d3(dev[j])), T(d3(fd[j]))] }; });
      rows.push({ c: ['<b>Total</b>', T('N = ' + N), '', '', '', T(d3(sum(fd)))] });
      out('mdg-out', H.rich('<b>Data:</b> ' + D.G.name + '. $\\dfrac{N}{2} = ' + d3(N / 2) + '$, and the first cumulative frequency to reach it is ' + cf[mi] + ', so the <b>median class is ' + D.cls[mi] + '</b> (highlighted).') +
        tbl(['Class', T('f_i'), 'c.f.', T('x_i'), T('|x_i - M|'), T('f_i|x_i - M|')], rows) +
        H.tex('M = l + \\dfrac{\\frac{N}{2} - C}{f} \\times h = ' + l + ' + \\dfrac{' + d3(N / 2) + ' - ' + Cb + '}{' + fm + '} \\times ' + D.G.h + ' = ' + d3(M)) + BR +
        H.tex('\\text{M.D.}(M) = \\dfrac{\\sum f_i |x_i - M|}{N} = \\dfrac{' + d3(sum(fd)) + '}{' + N + '} \\approx ' + d3(md)) + BR +
        H.rich('For comparison, $\\bar{x} = ' + d3(mean) + '$ and M.D. about the mean $\\approx ' + d3(mdMean) + '$. ') +
        H.rich('<b>$C$ is the cumulative frequency of the class before the median class</b>, not of the median class itself, and $f$ is the frequency of the median class. Add entries to the first class and watch the median slide down towards the lower classes.'));
    }
  };

  /* ---- Lab 6: combining two groups ---- */
  SIM.comb = {
    html: function () {
      return '<p class="oc-small" style="margin:0 0 2px"><b>Section A</b></p>' + H.slider('n1', '$n_1$', 5, 60, 1) + H.slider('m1', '$\\bar{x}_1$', 30, 80, 1) + H.slider('s1', '$\\sigma_1$', 1, 20, 1) +
        '<p class="oc-small" style="margin:8px 0 2px"><b>Section B</b></p>' + H.slider('n2', '$n_2$', 5, 60, 1) + H.slider('m2', '$\\bar{x}_2$', 30, 80, 1) + H.slider('s2', '$\\sigma_2$', 1, 20, 1) +
        H.canvas('comb-cv', 200) + '<div class="oc-out" id="comb-out"></div>';
    },
    update: function () {
      var C = H.ctx2d('comb-cv'); if (!C) return; var g = C.g;
      var n1 = Math.round(+S.n1), n2 = Math.round(+S.n2), m1 = +S.m1, m2 = +S.m2, s1 = +S.s1, s2 = +S.s2, n = n1 + n2;
      var m = (n1 * m1 + n2 * m2) / n, d1 = m1 - m, d2 = m2 - m, v = (n1 * (s1 * s1 + d1 * d1) + n2 * (s2 * s2 + d2 * d2)) / n, sd = Math.sqrt(v);
      var wrong = (n1 * s1 * s1 + n2 * s2 * s2) / n;
      var axY = C.h - 30, X = numLine(g, 0, 110, axY, 18, C.w - 18);
      var band = function (mm, ss, yy, col, name) { H.line(g, X(mm - ss), yy, X(mm + ss), yy, col, 8); H.dot(g, X(mm), yy, INK, 4); H.labIn(g, name + ': ' + H.fx(mm, 2) + ' ± ' + H.fx(ss, 2), X(mm), yy - 10, col, 'center', 'bold 11px sans-serif', C.w); };
      band(m1, s1, 34, NAVY, 'A'); band(m2, s2, 78, GREEN, 'B'); band(m, sd, 128, OR, 'Combined');
      out('comb-out', H.rich('Each bar runs from mean − SD to mean + SD.') + BR +
        H.tex('\\bar{x} = \\dfrac{n_1\\bar{x}_1 + n_2\\bar{x}_2}{n_1 + n_2} = \\dfrac{' + n1 + ' \\times ' + m1 + ' + ' + n2 + ' \\times ' + m2 + '}{' + n + '} = ' + d3(m)) + BR +
        H.tex('d_1 = \\bar{x}_1 - \\bar{x} = ' + d3(d1) + ',\\quad d_2 = \\bar{x}_2 - \\bar{x} = ' + d3(d2)) + BR +
        H.tex('\\sigma^2 = \\dfrac{n_1(\\sigma_1^2 + d_1^2) + n_2(\\sigma_2^2 + d_2^2)}{n_1 + n_2}') + BR +
        H.tex('= \\dfrac{' + n1 + '(' + d3(s1 * s1) + ' + ' + d3(d1 * d1) + ') + ' + n2 + '(' + d3(s2 * s2) + ' + ' + d3(d2 * d2) + ')}{' + n + '} = ' + d3(v)) + ', &nbsp;' + H.tex('\\sigma \\approx ' + d3(sd)) + BR +
        H.rich('<b>Common wrong answer:</b> averaging the variances alone gives $' + d3(wrong) + '$. ' + (Math.abs(m1 - m2) < 1e-9 ? 'Here the two means are equal, so $d_1 = d_2 = 0$ and that shortcut happens to be right.' : 'It misses the $d^2$ terms: the two sections sit at different places, and that gap adds to the spread of the combined class.')));
    }
  };

  M11start({
    id: 'ch13', n: 13, title: 'Statistics',
    start: {
      lead: 'In earlier classes you found an average: the mean, median or mode. This chapter asks the next question: how spread out are the values around that average? Two batters can both average 45 runs, yet one scores 40 to 50 every match and the other swings from 5 to 90. Range, mean deviation, variance and standard deviation put a number on that spread.',
      steps: [
        ['Revise the averages.', 'Mean of raw data and of a frequency table, and the median, including the formula $M = l + \\dfrac{N/2 - C}{f} \\times h$ for a continuous table.'],
        ['Range first.', 'Largest minus smallest. Quick, but it looks only at two values.'],
        ['Mean deviation.', 'Average distance from a centre, about the mean and about the median, for raw data, a discrete table and a continuous table.'],
        ['Variance and standard deviation.', 'Average squared distance from the mean, and its square root. Learn both the definition and the shortcut $\\dfrac{\\sum x_i^2}{n} - \\bar{x}^2$.'],
        ['Grouped data with step deviation.', 'Use $y_i = \\dfrac{x_i - A}{h}$ to keep the arithmetic small, then convert back.'],
        ['Then the JEE extras.', 'Change of origin and scale, correcting a wrong observation, combining two groups, and the coefficient of variation.']
      ],
      note: 'The CBSE 2025-26 syllabus lists: measures of dispersion, range, mean deviation, variance and standard deviation of ungrouped and grouped data. The coefficient of variation (comparing two distributions) is kept here as <b>JEE / enrichment</b>: it is not part of the rationalised NCERT chapter. The step-deviation (shortcut) method gives exactly the same answers as the direct method; use the one your teacher accepts.',
      facts: [
        ['\\text{Range} = \\text{max} - \\text{min}', 'The simplest measure of spread'],
        ['\\text{M.D.}(a) = \\dfrac{1}{n}\\sum |x_i - a|', 'Mean deviation about $a$ (the mean or the median)'],
        ['\\sigma^2 = \\dfrac{1}{n}\\sum (x_i - \\bar{x})^2', 'Variance: divide by $n$, as NCERT does'],
        ['\\sigma^2 = \\dfrac{\\sum x_i^2}{n} - \\bar{x}^2', 'Mean of squares minus square of mean'],
        ['\\sigma^2 = \\dfrac{h^2}{N^2}\\left[N\\sum f_i y_i^2 - \\left(\\sum f_i y_i\\right)^2\\right]', 'Grouped data with $y_i = (x_i - A)/h$'],
        ['y = bx + a \\Rightarrow \\sigma_y = |b|\\,\\sigma_x', 'Adding does not change spread; multiplying scales it']
      ],
      board: ['Part of the 12-mark Statistics and Probability unit', 'The school annual paper usually has one long answer on mean deviation or on the mean, variance and SD of a frequency table, plus shorter questions on range, the effect of changing the data, or finding missing values from a given mean and variance.'],
      jee: 'JEE Main sets Statistics questions on mean, median and variance of data, missing observations from given mean and variance, the effect of changing or correcting data, and the combined variance of two groups. Speed with $\\sum x_i^2$ is the key skill.'
    },
    T: [
      {
        id: 'range', icon: '📏', name: 'Dispersion and range',
        idea: 'A measure of central tendency gives the centre of the data but says nothing about how the values are scattered. A <b>measure of dispersion</b> does that: the textbook names range, quartile deviation, mean deviation and standard deviation, and this chapter works with all but quartile deviation. The simplest is the <b>range</b>, the largest value minus the smallest. It is easy to find, but it uses only the two extreme values, so one unusual value changes it completely. That is why we also need measures that use every observation.',
        f: [
          ['\\text{Range} = \\text{maximum value} - \\text{minimum value}', 'For raw data. It has the same unit as the data.'],
          ['\\text{Range} = U_{\\text{last}} - L_{\\text{first}}', 'A common convention for a continuous table: upper limit of the last class minus lower limit of the first class.']
        ],
        ex: [
          { tag: 'Short answer', q: 'Find the range of 6, 7, 10, 12, 13, 4, 8, 12.',
            steps: ['Largest value $= 13$, smallest value $= 4$.', 'Range $= 13 - 4$.'],
            ans: 'Range $= 9$.' },
          { tag: 'Short answer', q: 'Batter P scored 40, 42, 45, 48, 50 and batter Q scored 10, 25, 45, 70, 75 in five matches. Compare their means and ranges. Who is more consistent?',
            steps: ['Mean of P $= \\dfrac{225}{5} = 45$. Mean of Q $= \\dfrac{225}{5} = 45$.',
              'Range of P $= 50 - 40 = 10$. Range of Q $= 75 - 10 = 65$.',
              'Same mean, but Q’s scores are spread much more widely.'],
            ans: 'Both average 45. P, with the much smaller range, is more consistent.' }
        ],
        rules: [
          ['A larger range means more spread.', 'Range ignores everything between the extremes: two sets with the same range can be spread very differently inside it.'],
          ['Every measure of dispersion is zero when all values are equal.', 'It is never negative: a negative range, M.D. or SD means an arithmetic slip.']
        ],
        hooks: [
          ['Centre tells where, dispersion tells how wide.', 'You need both to describe data.'],
          ['Range: top minus bottom.', 'Two numbers only, so one outlier ruins it.']
        ],
        mist: ['Writing the range as “4 to 13” instead of the single number $9$.',
          'Using the first and last values as written instead of the largest and smallest.'],
        board: 'A one-mark question on range, or the first part of a longer question comparing two data sets.',
        jee: 'Rarely asked alone; it appears as an option in “which measure changes” questions.',
        sim: 'dev'
      },
      {
        id: 'mdu', icon: '↔️', name: 'Mean deviation for ungrouped data',
        idea: 'Measure how far each value is from a central value $a$, ignore the sign, and take the average. That is the <b>mean deviation about $a$</b>. We take absolute values because the plain deviations from the mean always add to zero, so their average says nothing. In this chapter $a$ is the mean or the median. Mean deviation about the median is never larger than mean deviation about the mean.',
        f: [
          ['\\text{M.D.}(\\bar{x}) = \\dfrac{1}{n}\\sum_{i=1}^{n} |x_i - \\bar{x}|', 'Mean deviation about the mean.'],
          ['\\text{M.D.}(M) = \\dfrac{1}{n}\\sum_{i=1}^{n} |x_i - M|', 'Mean deviation about the median.'],
          ['\\sum (x_i - \\bar{x}) = 0', 'Why we need the absolute value.'],
          ['M = \\left(\\tfrac{n+1}{2}\\right)^{\\text{th}}\\ \\text{value}', 'Median of raw data when $n$ is odd, after arranging in order.'],
          ['M = \\tfrac{1}{2}\\left[\\left(\\tfrac{n}{2}\\right)^{\\text{th}} + \\left(\\tfrac{n}{2}+1\\right)^{\\text{th}}\\right]', 'Median when $n$ is even: the mean of the two middle values.']
        ],
        ex: [
          { tag: 'Long answer', q: 'Find the mean deviation about the mean for 6, 7, 10, 12, 13, 4, 8, 12.',
            steps: ['$\\bar{x} = \\dfrac{6 + 7 + 10 + 12 + 13 + 4 + 8 + 12}{8} = \\dfrac{72}{8} = 9$.',
              'Deviations $|x_i - 9|$: $3, 2, 1, 3, 4, 5, 1, 3$.',
              '$\\sum |x_i - \\bar{x}| = 22$.',
              '$\\text{M.D.}(\\bar{x}) = \\dfrac{22}{8}$.'],
            ans: 'M.D. about the mean $= 2.75$.' },
          { tag: 'Long answer', q: 'Find the mean deviation about the median for 3, 9, 5, 3, 12, 10, 18, 4, 7, 19, 21.',
            steps: ['In order: 3, 3, 4, 5, 7, 9, 10, 12, 18, 19, 21. Here $n = 11$.',
              'Median = 6th value $= 9$.',
              '$|x_i - 9|$: $6, 6, 5, 4, 2, 0, 1, 3, 9, 10, 12$, with sum $58$.',
              '$\\text{M.D.}(M) = \\dfrac{58}{11}$.'],
            ans: 'M.D. about the median $= \\dfrac{58}{11} \\approx 5.27$.' }
        ],
        rules: [
          ['Arrange the data in order before finding the median.', 'The mean does not need the data in order.'],
          ['M.D. about the median $\\le$ M.D. about the mean.', 'They are equal when the mean and the median coincide, or in some special data sets.'],
          ['Keep a table: $x_i$, $|x_i - a|$.', 'With many repeated values, switch to a frequency table to save work.']
        ],
        hooks: [
          ['Distance, not direction.', 'Absolute value turns every deviation into a distance.'],
          ['Median minimises the M.D.', 'The sum of distances is least when measured from the middle value.']
        ],
        mist: ['Forgetting the modulus, so the deviations add to zero.',
          'Finding the median without arranging the data in order.',
          'Dividing by $n - 1$ instead of $n$.'],
        board: 'A 3 or 4 mark question: mean deviation about the mean or the median of 8 to 12 values, with the table shown.',
        jee: 'Questions where mean deviation about a point is minimised, or where data such as $a, a+d, \\dots$ are given in general form.',
        sim: 'dev', sim2: 'mdmin'
      },
      {
        id: 'mdg', icon: '📊', name: 'Mean deviation for grouped data',
        idea: 'When data come as a frequency table, each value $x_i$ occurs $f_i$ times, so each deviation is counted $f_i$ times. For a continuous table, every class is represented by its class mark (mid-point). To find the median of a continuous table, locate the class where the cumulative frequency first reaches $\\dfrac{N}{2}$, and use the median formula.',
        f: [
          ['\\text{M.D.}(\\bar{x}) = \\dfrac{1}{N}\\sum f_i |x_i - \\bar{x}|,\\quad N = \\sum f_i', 'Discrete or continuous frequency table (class marks for continuous).'],
          ['\\text{M.D.}(M) = \\dfrac{1}{N}\\sum f_i |x_i - M|', 'About the median.'],
          ['\\bar{x} = \\dfrac{\\sum f_i x_i}{N}', 'Mean of a frequency table.'],
          ['M = l + \\dfrac{\\frac{N}{2} - C}{f} \\times h', '$l$: lower limit of the median class, $f$: its frequency, $h$: class width, $C$: cumulative frequency of the class before it.'],
          ['\\text{c.f.} \\ge \\tfrac{N}{2}', 'Median of a discrete table (not grouped into classes): the first value whose cumulative frequency reaches $\\tfrac{N}{2}$.']
        ],
        ex: [
          { tag: 'Long answer', q: 'Find the mean deviation about the mean: $x_i$: 2, 5, 6, 8, 10, 12 with $f_i$: 2, 8, 10, 7, 8, 5.',
            steps: ['$N = 40$, $\\sum f_i x_i = 4 + 40 + 60 + 56 + 80 + 60 = 300$, so $\\bar{x} = \\dfrac{300}{40} = 7.5$.',
              '$|x_i - 7.5|$: $5.5, 2.5, 1.5, 0.5, 2.5, 4.5$.',
              '$f_i|x_i - 7.5|$: $11, 20, 15, 3.5, 20, 22.5$, with sum $92$.',
              '$\\text{M.D.}(\\bar{x}) = \\dfrac{92}{40}$.'],
            ans: 'M.D. about the mean $= 2.3$.' },
          { tag: 'Long answer', q: 'Find the mean deviation about the median: classes 0-10, 10-20, 20-30, 30-40, 40-50, 50-60 with frequencies 6, 7, 15, 16, 4, 2.',
            steps: ['$N = 50$. Cumulative frequencies: 6, 13, 28, 44, 48, 50. $\\dfrac{N}{2} = 25$, first reached in 20-30, the median class.',
              '$l = 20$, $C = 13$, $f = 15$, $h = 10$: $M = 20 + \\dfrac{25 - 13}{15} \\times 10 = 28$.',
              'Class marks 5, 15, 25, 35, 45, 55, so $|x_i - 28|$: 23, 13, 3, 7, 17, 27.',
              '$f_i|x_i - 28|$: 138, 91, 45, 112, 68, 54, with sum $508$.',
              '$\\text{M.D.}(M) = \\dfrac{508}{50}$.'],
            ans: 'M.D. about the median $= 10.16$.' }
        ],
        rules: [
          ['Multiply each deviation by its frequency before adding.', 'Divide by $N = \\sum f_i$, not by the number of classes.'],
          ['For continuous classes use the class marks $x_i$.', 'The median itself comes from the formula, not from a class mark.'],
          ['$C$ is the cumulative frequency before the median class.', 'Not the cumulative frequency of the median class.']
        ],
        hooks: [
          ['Six-column table.', 'Class, $f$, c.f., $x$, $|x - M|$, $f|x - M|$: the whole answer lives in it.'],
          ['l + (half minus before) over f, times h.', 'The median formula in words.']
        ],
        mist: ['Dividing by the number of classes instead of $N$.',
          'Taking $C$ as the cumulative frequency of the median class.',
          'Using class limits instead of class marks for $x_i$.'],
        board: 'A 5 mark long answer on a continuous table, about the mean or the median. Show the full table: most marks are for the steps.',
        jee: 'Less common than variance, but appears with a missing frequency found from a given mean or median.',
        sim: 'mdg'
      },
      {
        id: 'varu', icon: '🎯', name: 'Variance and standard deviation (ungrouped)',
        idea: 'Instead of taking the absolute value, square each deviation from the mean. The average of the squares is the <b>variance</b> $\\sigma^2$, and its square root is the <b>standard deviation</b> $\\sigma$, which has the same unit as the data. Squaring gives more weight to values far from the mean, and the algebra works out neatly, which is why SD is the most used measure of spread. NCERT divides by $n$.',
        f: [
          ['\\sigma^2 = \\dfrac{1}{n}\\sum_{i=1}^{n}(x_i - \\bar{x})^2', 'Variance of $n$ observations.'],
          ['\\sigma = \\sqrt{\\dfrac{1}{n}\\sum (x_i - \\bar{x})^2}', 'Standard deviation, the positive square root.'],
          ['\\sigma^2 = \\dfrac{\\sum x_i^2}{n} - \\left(\\dfrac{\\sum x_i}{n}\\right)^2', 'Shortcut: mean of squares minus square of mean.'],
          ['\\sigma^2 = \\dfrac{1}{n^2}\\left[n\\sum x_i^2 - \\left(\\sum x_i\\right)^2\\right]', 'The same, without fractions until the end.'],
          ['1, 2, \\dots, n:\\ \\sigma^2 = \\dfrac{n^2 - 1}{12}', 'Variance of the first $n$ natural numbers.']
        ],
        ex: [
          { tag: 'Long answer', q: 'Find the mean and variance of 6, 8, 10, 12, 14, 16, 18, 20, 22, 24.',
            steps: ['$\\bar{x} = \\dfrac{150}{10} = 15$.',
              'Deviations $x_i - 15$: $-9, -7, -5, -3, -1, 1, 3, 5, 7, 9$.',
              'Squares: $81, 49, 25, 9, 1, 1, 9, 25, 49, 81$, with sum $330$.',
              '$\\sigma^2 = \\dfrac{330}{10} = 33$ and $\\sigma = \\sqrt{33}$.'],
            ans: 'Mean $= 15$, variance $= 33$, SD $= \\sqrt{33} \\approx 5.74$.' },
          { tag: 'Long answer', q: 'Find the variance of the first $n$ natural numbers.',
            steps: ['$\\bar{x} = \\dfrac{n(n+1)/2}{n} = \\dfrac{n+1}{2}$.',
              '$\\dfrac{\\sum x_i^2}{n} = \\dfrac{n(n+1)(2n+1)/6}{n} = \\dfrac{(n+1)(2n+1)}{6}$.',
              '$\\sigma^2 = \\dfrac{(n+1)(2n+1)}{6} - \\dfrac{(n+1)^2}{4} = \\dfrac{(n+1)[2(2n+1) - 3(n+1)]}{12}$.',
              '$= \\dfrac{(n+1)(n-1)}{12}$.'],
            ans: '$\\sigma^2 = \\dfrac{n^2 - 1}{12}$.' },
          { tag: 'JEE', q: 'The mean and variance of five observations are 4.4 and 8.24. Three of them are 1, 2 and 6. Find the other two.',
            steps: ['Let the other two be $a$, $b$. $\\sum x_i = 5 \\times 4.4 = 22$, so $a + b = 22 - 9 = 13$.',
              '$\\dfrac{\\sum x_i^2}{5} - 4.4^2 = 8.24$ gives $\\sum x_i^2 = 5(8.24 + 19.36) = 138$.',
              '$a^2 + b^2 = 138 - (1 + 4 + 36) = 97$.',
              '$2ab = 13^2 - 97 = 72$, so $ab = 36$: $a$, $b$ are roots of $t^2 - 13t + 36 = 0$.'],
            ans: 'The other two observations are 4 and 9.' }
        ],
        rules: [
          ['Divide by $n$ (as NCERT does).', 'Calculators and some statistics books divide by $n - 1$ for a sample: that is a different formula, not used in this chapter.'],
          ['When the mean is a whole number, use $\\sum (x_i - \\bar{x})^2$.', 'When the mean is a messy decimal, use $\\dfrac{\\sum x_i^2}{n} - \\bar{x}^2$.'],
          ['Variance is in squared units, SD in the data’s units.', 'Compare spreads of data in the same unit using SD.']
        ],
        hooks: [
          ['Mean of squares minus square of mean.', '$\\sigma^2 = \\overline{x^2} - \\bar{x}^2$, and it is never negative.'],
          ['Square, average, root.', 'Square the deviations, average them, take the root for SD.']
        ],
        mist: ['Writing $\\dfrac{(\\sum x_i)^2}{n}$ where $\\dfrac{\\sum x_i^2}{n}$ is needed.',
          'Forgetting to take the square root when SD is asked.',
          'Dividing by $n - 1$.'],
        board: 'A 4 or 5 mark question on mean and variance of raw data, or finding two missing observations from a given mean and variance.',
        jee: 'Missing observations from $\\sum x_i$ and $\\sum x_i^2$, variance of an arithmetic progression of values, and variance of $1, 2, \\dots, n$ type data.',
        sim: 'mdmin'
      },
      {
        id: 'varg', icon: '🧮', name: 'Variance and SD of frequency distributions',
        idea: 'For a frequency table each squared deviation is weighted by its frequency. For a continuous table use class marks. When the class marks are large, the <b>step-deviation method</b> keeps the numbers small: choose an assumed mean $A$ (a central class mark), divide each deviation by the class width $h$, work with $y_i = \\dfrac{x_i - A}{h}$, and convert back at the end. The answer does not depend on which $A$ you choose.',
        f: [
          ['\\sigma^2 = \\dfrac{1}{N}\\sum f_i (x_i - \\bar{x})^2', 'Direct method for a frequency table, $N = \\sum f_i$.'],
          ['\\sigma^2 = \\dfrac{1}{N^2}\\left[N\\sum f_i x_i^2 - \\left(\\sum f_i x_i\\right)^2\\right]', 'Without finding deviations from the mean.'],
          ['y_i = \\dfrac{x_i - A}{h},\\quad \\bar{x} = A + h\\,\\dfrac{\\sum f_i y_i}{N}', 'Step deviation: assumed mean $A$ and class width $h$.'],
          ['\\sigma^2 = \\dfrac{h^2}{N^2}\\left[N\\sum f_i y_i^2 - \\left(\\sum f_i y_i\\right)^2\\right]', 'Variance by step deviation. Then $\\sigma_x = h\\,\\sigma_y$.']
        ],
        ex: [
          { tag: 'Long answer', q: 'Find the variance and SD: $x_i$: 4, 8, 11, 17, 20, 24, 32 with $f_i$: 3, 5, 9, 5, 4, 3, 1.',
            steps: ['$N = 30$, $\\sum f_i x_i = 12 + 40 + 99 + 85 + 80 + 72 + 32 = 420$, so $\\bar{x} = 14$.',
              '$x_i - 14$: $-10, -6, -3, 3, 6, 10, 18$; squares $100, 36, 9, 9, 36, 100, 324$.',
              '$f_i(x_i - 14)^2$: $300, 180, 81, 45, 144, 300, 324$, with sum $1374$.',
              '$\\sigma^2 = \\dfrac{1374}{30} = 45.8$, $\\sigma = \\sqrt{45.8}$.'],
            ans: 'Variance $= 45.8$, SD $\\approx 6.77$.' },
          { tag: 'Long answer', q: 'Find the mean, variance and SD: classes 30-40, 40-50, ..., 90-100 with frequencies 3, 7, 12, 15, 8, 3, 2.',
            steps: ['Class marks 35, 45, ..., 95. Take $A = 65$, $h = 10$, so $y_i = -3, -2, -1, 0, 1, 2, 3$.',
              '$f_i y_i$: $-9, -14, -12, 0, 8, 6, 6$, sum $-15$. $f_i y_i^2$: $27, 28, 12, 0, 8, 12, 18$, sum $105$. $N = 50$.',
              '$\\bar{x} = 65 + 10 \\times \\dfrac{-15}{50} = 62$.',
              '$\\sigma^2 = \\dfrac{100}{2500}\\left[50 \\times 105 - (-15)^2\\right] = \\dfrac{5025}{25} = 201$.'],
            ans: 'Mean $= 62$, variance $= 201$, SD $= \\sqrt{201} \\approx 14.18$.' }
        ],
        rules: [
          ['Pick $A$ near the middle of the table.', 'Any $A$ gives the same answer; a central one just keeps $y_i$ small.'],
          ['Multiply back: mean by $h$, variance by $h^2$, SD by $h$.', 'Forgetting $h^2$ in the variance is the most common slip.'],
          ['$y_i$ must come out as whole numbers when classes have equal width.', 'If they do not, check the class marks or $h$.']
        ],
        hooks: [
          ['Shift, shrink, solve, stretch back.', 'Subtract $A$, divide by $h$, compute, then multiply back.'],
          ['Six columns again.', 'Class, $f$, $x$, $y$, $fy$, $fy^2$.']
        ],
        mist: ['Multiplying the variance by $h$ instead of $h^2$.',
          'Writing $\\sum f_i y_i^2$ as $(\\sum f_i y_i)^2$.',
          'Using class limits for $x_i$.'],
        board: 'A 5 mark long answer: mean, variance and SD of a continuous frequency table. The step-deviation table earns most of the marks.',
        jee: 'Mean and variance of a table with one unknown frequency, or of data like $x$ and its frequency given by a rule such as ${}^{n}C_x$.',
        sim: 'step'
      },
      {
        id: 'shift', icon: '🔁', name: 'Change of origin and scale, correcting data',
        idea: 'If every observation is increased by the same number $a$, the whole data set slides along the number line: the mean moves by $a$ but the distances between values, and so the spread, stay the same. If every observation is multiplied by $b$, every distance is multiplied by $|b|$. These two facts answer most “what happens if” questions, and the totals $\\sum x_i$ and $\\sum x_i^2$ answer “a value was copied wrongly” questions.',
        f: [
          ['y_i = b x_i + a \\Rightarrow \\bar{y} = b\\bar{x} + a', 'The mean follows the change exactly.'],
          ['\\sigma_y^2 = b^2 \\sigma_x^2,\\quad \\sigma_y = |b|\\,\\sigma_x', 'Adding $a$ has no effect on spread.'],
          ['\\text{M.D.}_y = |b|\\,\\text{M.D.}_x,\\quad \\text{Range}_y = |b|\\,\\text{Range}_x', 'Every measure of spread scales by $|b|$.'],
          ['\\sum x_i = n\\bar{x},\\quad \\sum x_i^2 = n(\\sigma^2 + \\bar{x}^2)', 'Recover the totals, correct them, then recompute.']
        ],
        ex: [
          { tag: 'Short answer', q: 'The mean and SD of 20 observations are 10 and 2. Each observation is multiplied by 3 and then 5 is subtracted. Find the new mean, SD and variance.',
            steps: ['$y_i = 3x_i - 5$, so $\\bar{y} = 3 \\times 10 - 5 = 25$.',
              '$\\sigma_y = |3| \\times 2 = 6$, and variance $= 36$.'],
            ans: 'Mean $25$, SD $6$, variance $36$.' },
          { tag: 'Long answer', q: 'The mean and SD of 20 observations are 10 and 2. It was later found that one observation 8 had been wrongly read as 12. Find the correct mean and SD.',
            steps: ['Wrong totals: $\\sum x_i = 20 \\times 10 = 200$ and $\\sum x_i^2 = 20(2^2 + 10^2) = 2080$.',
              'Correct totals: $\\sum x_i = 200 - 12 + 8 = 196$ and $\\sum x_i^2 = 2080 - 144 + 64 = 2000$.',
              'Correct mean $= \\dfrac{196}{20} = 9.8$.',
              'Correct variance $= \\dfrac{2000}{20} - 9.8^2 = 100 - 96.04 = 3.96$.'],
            ans: 'Mean $9.8$, SD $= \\sqrt{3.96} \\approx 1.99$.' }
        ],
        rules: [
          ['Adding a constant changes the mean only.', 'Median and mode also shift by the same constant; range, M.D. and SD do not change.'],
          ['Multiplying by $b$ scales the SD by $|b|$.', 'Use $|b|$: a negative $b$ does not make the SD negative.'],
          ['To correct data, correct both $\\sum x_i$ and $\\sum x_i^2$.', 'Correcting only the mean and reusing the old SD is wrong.']
        ],
        hooks: [
          ['Slide, do not stretch.', 'Adding slides the data, so spread stays. Multiplying stretches it.'],
          ['Totals first.', 'For wrong-entry questions, rebuild $\\sum x$ and $\\sum x^2$ before anything else.']
        ],
        mist: ['Adding the constant to the SD as well.',
          'Writing $\\sigma_y = b\\sigma_x$ for a negative $b$.',
          'Forgetting to correct $\\sum x_i^2$ after a wrong entry.'],
        board: 'Short questions on the effect of adding or multiplying, and a long answer on correcting a wrong observation.',
        jee: 'A favourite: wrong entries, one value removed or added, and data replaced by $ax + b$. Work with totals, not with lists.',
        sim: 'shift'
      },
      {
        id: 'comb', icon: '🧩', name: 'Combining groups and comparing spreads (JEE / enrichment)',
        idea: '<b>This topic goes beyond the rationalised NCERT chapter. It is here for JEE.</b> When two sections are joined, the combined mean is a weighted average, but the combined variance is not just the average of the two variances: the two groups also sit at different places, and that gap adds to the spread. The <b>coefficient of variation</b> compares spreads of data with different means by expressing the SD as a percentage of the mean.',
        f: [
          ['\\bar{x} = \\dfrac{n_1\\bar{x}_1 + n_2\\bar{x}_2}{n_1 + n_2}', 'Combined mean.'],
          ['\\sigma^2 = \\dfrac{n_1(\\sigma_1^2 + d_1^2) + n_2(\\sigma_2^2 + d_2^2)}{n_1 + n_2}', 'Combined variance, with $d_1 = \\bar{x}_1 - \\bar{x}$ and $d_2 = \\bar{x}_2 - \\bar{x}$.'],
          ['\\sum x^2 = n(\\sigma^2 + \\bar{x}^2)\\ \\text{for each group}', 'An equivalent route: add the totals of both groups.'],
          ['\\text{C.V.} = \\dfrac{\\sigma}{\\bar{x}} \\times 100', 'Coefficient of variation. Smaller C.V. means more consistent.']
        ],
        ex: [
          { tag: 'JEE', q: 'Section A has 40 students with mean 50 and SD 6. Section B has 60 students with mean 60 and SD 8. Find the mean and SD of all 100 students.',
            steps: ['$\\bar{x} = \\dfrac{40 \\times 50 + 60 \\times 60}{100} = 56$.',
              '$d_1 = -6$, $d_2 = 4$.',
              '$\\sigma^2 = \\dfrac{40(36 + 36) + 60(64 + 16)}{100} = \\dfrac{2880 + 4800}{100} = 76.8$.'],
            ans: 'Mean $56$, SD $= \\sqrt{76.8} \\approx 8.76$.' },
          { tag: 'Enrichment', q: 'Batter X has mean 50 runs with SD 15. Batter Y has mean 40 runs with SD 8. Who is more consistent?',
            steps: ['C.V. of X $= \\dfrac{15}{50} \\times 100 = 30$.',
              'C.V. of Y $= \\dfrac{8}{40} \\times 100 = 20$.'],
            ans: 'Y is more consistent (smaller C.V.), though X scores more on average.' }
        ],
        rules: [
          ['Combined mean is a weighted average.', 'It is the plain average of the two means only when $n_1 = n_2$.'],
          ['Combined variance needs the $d^2$ terms.', 'They vanish only when the two means are equal.'],
          ['Compare consistency with C.V. when the means differ.', 'With equal means, comparing the SDs alone is enough.']
        ],
        hooks: [
          ['Spread within plus spread between.', 'Combined variance = average of the variances + average of the squared gaps $d^2$.']
        ],
        mist: ['Averaging the two SDs.',
          'Averaging the variances without the $d^2$ terms.',
          'Calling the data with the larger SD less consistent when the means are very different.'],
        board: 'Not part of the school syllabus as such; a school may still ask the equal-means case or C.V. as a higher-order question.',
        jee: 'Combined mean and variance of two groups, one group removed from the total, and the totals method $\\sum x^2 = n(\\sigma^2 + \\bar{x}^2)$.',
        sim: 'comb'
      }
    ],
    SIMS: [
      { id: 'dev', icon: '↔️', title: 'Deviations from the mean and the median', desc: 'See every distance to the mean and to the median, compare the two mean deviations, and drag one value far out.' },
      { id: 'mdmin', icon: '📉', title: 'Where is the spread smallest?', desc: 'Move a centre $a$: the sum of distances is least at the median, the sum of squares is least at the mean.' },
      { id: 'shift', icon: '🔁', title: 'Shift and scale the data', desc: 'Change $y = bx + a$ and see that adding $a$ leaves the SD alone while $b$ scales it by $|b|$.' },
      { id: 'step', icon: '🧮', title: 'Grouped data with step deviation', desc: 'Pick the assumed mean $A$ and $h$, read the full table, and see the mean and variance come out the same.' },
      { id: 'mdg', icon: '📊', title: 'Median and mean deviation of a grouped table', desc: 'Find the median class from the ogive, apply the median formula, then the mean deviation about the median.' },
      { id: 'comb', icon: '🧩', title: 'Combine two sections', desc: 'Set two groups and see why the combined variance is more than the average of the variances.' }
    ],
    S: { dset: 'marks', dout: 0, mset: 'a', ma: 10, tb: 2, ta: 5, gset: 'marks', sA: 3, sh: 'h', sfx: 0, gfx: 0, n1: 40, m1: 50, s1: 6, n2: 60, m2: 60, s2: 8 },
    SIM: SIM,
    sheet: [
      { title: 'Which measure of spread?', head: ['Measure', 'Uses', 'Strength', 'Weakness'],
        rows: [
          ['Range', 'Two extreme values', 'Quick to find', 'One outlier changes it completely'],
          ['Mean deviation', 'Every value, absolute distances', 'Easy to understand', 'The modulus makes algebra awkward'],
          ['Standard deviation', 'Every value, squared distances', 'Neat algebra; used everywhere', 'Squared units for variance; outliers weigh heavily'],
          ['Coefficient of variation', 'SD as a percentage of the mean', 'Compares data with different means', 'Enrichment / JEE only']
        ] },
      { title: 'What happens when the data change ($y = bx + a$)', head: ['Quantity', 'Add $a$', 'Multiply by $b$'],
        rows: [
          ['Mean, median, mode', 'Increase by $a$', 'Multiplied by $b$'],
          ['Range, M.D., SD', 'No change', 'Multiplied by $|b|$'],
          ['Variance', 'No change', 'Multiplied by $b^2$']
        ] }
    ],
    exam: {
      lead: 'Statistics answers are long but predictable: marks come from a neat table and the formula written before substitution. Choose the method (direct or step deviation) before you start the table.',
      memory: ['$\\text{M.D.}(a) = \\dfrac{1}{N}\\sum f_i|x_i - a|$, with $a$ the mean or the median.',
        'The median formula $M = l + \\dfrac{N/2 - C}{f} \\times h$ and what each letter means.',
        '$\\sigma^2 = \\dfrac{1}{n}\\sum(x_i - \\bar{x})^2 = \\dfrac{\\sum x_i^2}{n} - \\bar{x}^2$.',
        'The step-deviation formulas for mean and variance.',
        'The effect of $y = bx + a$ on the mean, SD and variance.'],
      board: ['Draw the full table with column headings such as $x_i$, $f_i$, $f_i x_i$, $|x_i - \\bar{x}|$, $f_i|x_i - \\bar{x}|$.',
        'Write the totals $N$, $\\sum f_i x_i$, $\\sum f_i y_i$, $\\sum f_i y_i^2$ clearly under the table.',
        'State the formula, substitute, simplify, and give units where the data have them.',
        'For the median of a continuous table, name the median class in words before using the formula.',
        'Round only at the last step, usually to two decimal places.'],
      jee: ['Work with totals: $\\sum x = n\\bar{x}$ and $\\sum x^2 = n(\\sigma^2 + \\bar{x}^2)$.',
        'For wrong or removed observations, correct both totals before recomputing.',
        'Spread ignores shifts: subtract a convenient number from every value first.',
        'For two missing values, $a + b$ and $a^2 + b^2$ give $ab$, then solve a quadratic.',
        'Combined variance needs the $d^2$ terms unless the means are equal.'],
      plan: [['Day 1', 'Range and mean deviation of raw data, about the mean and the median. Use the first two labs.'],
        ['Day 2', 'Mean deviation of discrete and continuous tables, including the median of a continuous table. Use the grouped-median lab.'],
        ['Day 3', 'Variance and SD of raw data and of frequency tables, direct and step deviation. Use the step-deviation lab.'],
        ['Day 4', 'Effect of change, corrected observations and missing values. JEE students: combined groups and C.V. Finish with the memory cards.']]
    }
  });
})();
