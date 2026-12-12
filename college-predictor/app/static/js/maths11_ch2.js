/* Maths Studio (Class 11), Chapter 2: Relations and Functions. Content and labs for the shared engine maths11_core.js. */
(function () {
  'use strict';
  var H = window.M11H, S = H.S;
  var NAVY = '#0e3a8a', OR = '#ff6b0a', INK = '#14213d', GREY = '#5b6785', GREEN = '#1f8b5c', RED = '#c23a3a', VIO = '#6d28d9';
  var SIM = {};
  function yes(b) { return b ? '<b style="color:' + GREEN + '">Yes.</b> ' : '<b style="color:' + RED + '">No.</b> '; }
  function out(id, lines) { var o = H.$('#' + id); if (o) o.innerHTML = lines.map(function (l) { return '<div style="margin:5px 0">' + l + '</div>'; }).join(''); }
  function ci(v, lo, hi, d) { v = Math.round(+v); if (!isFinite(v)) v = d; return Math.max(lo, Math.min(hi, v)); }
  /* a number for TeX: plain minus, no trailing zeros */
  function tn(x, d) { if (!isFinite(x)) return '\\text{not defined}'; var v = +(+x).toFixed(d == null ? 3 : d); if (v === 0) v = 0; return String(v); }
  function tb(x, d) { var s = tn(x, d); return s.charAt(0) === '-' ? '(' + s + ')' : s; }
  function st(a) { return a.length ? '{' + a.join(', ') + '}' : 'φ'; }
  function r10(x) { return Math.round(x * 100) / 100; }

  /* ---- Lab 1: Cartesian product grid ---- */
  var BL = ['x', 'y', 'z', 'w'];
  SIM.cart = {
    html: function () {
      return '<div class="oc-ctl">' + H.pills('co', [['AB', '$A \\times B$'], ['BA', '$B \\times A$'], ['AA', '$A \\times A$']]) + '</div>' +
        H.slider('cp', '$n(A) = p$', 1, 4, 1) + H.slider('cq', '$n(B) = q$', 1, 4, 1) + H.canvas('cart-cv', 250) + '<div class="oc-out" id="cart-out"></div>';
    },
    update: function () {
      var C = H.ctx2d('cart-cv'); if (!C) return;
      var g = C.g, p = ci(S.cp, 1, 4, 2), q = ci(S.cq, 1, 4, 3), mode = S.co === 'BA' || S.co === 'AA' ? S.co : 'AB', i, j;
      var A = [], B = BL.slice(0, q); for (i = 1; i <= p; i++) A.push(String(i));
      var F = mode === 'BA' ? B : A, Sd = mode === 'AB' ? B : A, nF = F.length, nS = Sd.length;
      var l = 70, r = C.w - 20, t = 20, b = C.h - 46, X = function (i) { return l + (r - l) * (i + 0.5) / nF; }, Y = function (j) { return b - (b - t) * (j + 0.5) / nS; };
      H.line(g, l, b, r, b, INK, 1.4); H.line(g, l, b, l, t, INK, 1.4);
      H.lab(g, 'first entry', (l + r) / 2, C.h - 8, GREY, 'center', '11px sans-serif');
      g.save(); g.translate(14, (t + b) / 2); g.rotate(-Math.PI / 2); H.lab(g, 'second entry', 0, 0, GREY, 'center', '11px sans-serif'); g.restore();
      for (i = 0; i < nF; i++) H.lab(g, F[i], X(i), b + 16, NAVY, 'center', 'bold 13px sans-serif');
      for (j = 0; j < nS; j++) H.lab(g, Sd[j], l - 12, Y(j) + 4, NAVY, 'right', 'bold 13px sans-serif');
      var pairs = [], hot = mode === 'BA' ? [BL[0], '1'] : ['1', mode === 'AB' ? BL[0] : '1'], fnt = (r - l) / nF > 60 ? '12px sans-serif' : '10px sans-serif';
      for (i = 0; i < nF; i++) for (j = 0; j < nS; j++) {
        var pr = '(' + F[i] + ', ' + Sd[j] + ')', isHot = F[i] === hot[0] && Sd[j] === hot[1];
        pairs.push(pr); H.dot(g, X(i), Y(j), isHot ? OR : NAVY, isHot ? 7 : 5);
        H.labIn(g, pr, X(i), Y(j) - 10, isHot ? OR : GREY, 'center', fnt, C.w);
      }
      var nm = mode === 'AB' ? 'A \\times B' : mode === 'BA' ? 'B \\times A' : 'A \\times A', n = nF * nS, L = [];
      L.push(H.rich('$A = \\{' + A.join(', ') + '\\}$, $B = \\{' + B.join(', ') + '\\}$.'));
      L.push(H.rich('$' + nm + '$ = ') + '{' + pairs.join(', ') + '}');
      L.push(H.rich('$n(' + nm + ') = ' + nF + ' \\times ' + nS + ' = ' + n + '$: one dot for each cell of the grid.'));
      if (mode === 'AB') L.push(H.rich('$(1, x) \\in A \\times B$ but $(x, 1) \\notin A \\times B$: the first entry must come from $A$. So $A \\times B \\ne B \\times A$, although both have $' + n + '$ elements. Switch to $B \\times A$ to compare.'));
      else if (mode === 'BA') L.push(H.rich('Now the first entry comes from $B$. The pair $(x, 1)$ is here, while $(1, x)$ is not. Same count, different pairs.'));
      else L.push(H.rich('$A \\times A$ has $p^2 = ' + n + '$ pairs, including the ' + p + ' pairs $(a, a)$ on the diagonal. Going one step further, $n(A \\times A \\times A) = p^3 = ' + p * p * p + '$.'));
      L.push(H.rich('Every subset of $' + nm + '$ is a relation, so there are $2^{' + n + '} = ' + Math.pow(2, n) + '$ relations' + (mode === 'AA' ? ' on $A$.' : mode === 'AB' ? ' from $A$ to $B$.' : ' from $B$ to $A$.')));
      out('cart-out', L);
    }
  };

  /* ---- Lab 2: relation from A = {1,...,5} to B = {1,...,m} as an arrow diagram ---- */
  var RF = {
    p1: ['$b = a + 1$', function (a) { return [a + 1]; }], sq: ['$b = a^2$', function (a) { return [a * a]; }], dbl: ['$b = 2a$', function (a) { return [2 * a]; }],
    sum: ['$a + b = 6$', function (a) { return [6 - a]; }], lt: ['$a < b$', function (a) { var o = []; for (var b = a + 1; b <= 12; b++) o.push(b); return o; }],
    div: ['$a$ divides $b$', function (a) { var o = []; for (var b = a; b <= 12; b += a) o.push(b); return o; }]
  };
  SIM.relmap = {
    html: function () {
      return '<div class="oc-ctl">' + H.pills('rf', Object.keys(RF).map(function (k) { return [k, RF[k][0]]; })) + '</div>' +
        H.slider('rm', 'codomain $B = \\{1, 2, \\dots, m\\}$, $m$', 4, 12, 1) + H.canvas('relmap-cv', 300) + '<div class="oc-out" id="relmap-out"></div>';
    },
    update: function () {
      var C = H.ctx2d('relmap-cv'); if (!C) return;
      var g = C.g, m = ci(S.rm, 4, 12, 8), R = RF[S.rf] || RF.p1, A = [1, 2, 3, 4, 5], img = {}, pairs = [], rng = [], i, j;
      A.forEach(function (a) { img[a] = R[1](a).filter(function (b) { return b >= 1 && b <= m; }); img[a].forEach(function (b) { pairs.push('(' + a + ', ' + b + ')'); if (rng.indexOf(b) < 0) rng.push(b); }); });
      rng.sort(function (p, q) { return p - q; });
      var xa = C.w * 0.22, xb = C.w * 0.78, t = 30, bt = C.h - 12, ya = function (i) { return t + (bt - t) * (i + 0.5) / 5; }, yb = function (j) { return t + (bt - t) * (j + 0.5) / m; };
      g.strokeStyle = '#c9d2e3'; g.lineWidth = 1.5;
      [[xa, 5], [xb, m]].forEach(function (e) { g.beginPath(); g.ellipse(e[0], (t + bt) / 2, Math.min(40, C.w * 0.12), (bt - t) / 2 + 4, 0, 0, 7); g.stroke(); });
      H.lab(g, 'A', xa, 18, INK, 'center', 'bold 13px sans-serif'); H.lab(g, 'B (codomain)', xb, 18, INK, 'center', 'bold 13px sans-serif');
      A.forEach(function (a, i) { img[a].forEach(function (b) { H.arrow(g, xa + 12, ya(i), xb - 12, yb(b - 1), img[a].length > 1 ? RED : NAVY, 1.6); }); });
      A.forEach(function (a, i) { H.dot(g, xa, ya(i), img[a].length === 1 ? NAVY : img[a].length ? RED : '#fff', 10); if (!img[a].length) { g.strokeStyle = RED; g.lineWidth = 2; g.beginPath(); g.arc(xa, ya(i), 10, 0, 7); g.stroke(); } H.lab(g, String(a), xa, ya(i) + 4, img[a].length ? '#fff' : RED, 'center', 'bold 12px sans-serif'); });
      for (j = 1; j <= m; j++) { var used = rng.indexOf(j) > -1; H.dot(g, xb, yb(j - 1), used ? OR : '#eef1f7', 9); H.lab(g, String(j), xb, yb(j - 1) + 4, used ? '#fff' : GREY, 'center', 'bold 11px sans-serif'); }
      var none = A.filter(function (a) { return !img[a].length; }), many = A.filter(function (a) { return img[a].length > 1; }), dom = A.filter(function (a) { return img[a].length; });
      var fn = !none.length && !many.length, L = [];
      L.push(H.rich('<b>Rule</b> ' + R[0] + ' from $A = \\{1, 2, 3, 4, 5\\}$ to $B = \\{1, \\dots, ' + m + '\\}$.'));
      L.push('R = ' + st(pairs));
      L.push(H.rich('<b>Domain</b> (first entries used) = ') + st(dom) + H.rich('. <b>Range</b> (second entries used, orange) = ') + st(rng) + H.rich('. <b>Codomain</b> = $B$, all ' + m + ' elements.'));
      L.push(H.rich(rng.length === m ? 'Here the range is the whole codomain.' : 'The range is only part of the codomain: ' + (m - rng.length) + ' element' + (m - rng.length > 1 ? 's' : '') + ' of $B$ receive no arrow, and that is allowed.'));
      L.push('<b>Is R a function from A to B?</b> ' + yes(fn) + H.rich(fn ? 'Every element of $A$ has exactly one image.' : (none.length ? st(none) + ' ha' + (none.length > 1 ? 've' : 's') + ' no image in $B$. ' : '') + (many.length ? many[0] + ' has ' + img[many[0]].length + ' images (' + img[many[0]].join(', ') + '). ' : '') + 'A function needs exactly one image for every element of $A$.'));
      L.push(H.rich('Relations from $A$ to $B$ in all: $2^{5 \\times ' + m + '} = 2^{' + 5 * m + '}$.'));
      out('relmap-out', L);
    }
  };

  /* ---- Lab 3: vertical line test ---- */
  var VC = {
    sq: ['$y = x^2$', true], rt: ['$y = \\sqrt{x}$', true], abs: ['$y = |x|$', true], gi: ['$y = [x]$', true],
    side: ['$y^2 = x$', false], circ: ['$x^2 + y^2 = 9$', false]
  };
  function giDraw(C, ax, col) {
    var g = C.g, n;
    for (n = -6; n <= 5; n++) {
      var x0 = Math.max(n, ax.o.xmin), x1 = Math.min(n + 1, ax.o.xmax); if (x1 <= x0 || n < ax.o.ymin || n > ax.o.ymax) continue;
      H.line(g, ax.X(x0), ax.Y(n), ax.X(x1), ax.Y(n), col, 2.4);
      if (n >= ax.o.xmin) H.dot(g, ax.X(n), ax.Y(n), col, 4);
      if (n + 1 <= ax.o.xmax) { H.dot(g, ax.X(n + 1), ax.Y(n), '#fff', 4); g.strokeStyle = col; g.lineWidth = 1.6; g.beginPath(); g.arc(ax.X(n + 1), ax.Y(n), 4, 0, 7); g.stroke(); }
    }
  }
  SIM.vline = {
    html: function () {
      return '<div class="oc-ctl">' + H.pills('vc', Object.keys(VC).map(function (k) { return [k, VC[k][0]]; })) + '</div>' +
        H.slider('vk', 'vertical line $x = k$: $k$', -4, 4, 0.25) + H.canvas('vline-cv', 280) + '<div class="oc-out" id="vline-out"></div>';
    },
    update: function () {
      var C = H.ctx2d('vline-cv'); if (!C) return;
      var g = C.g, c = VC[S.vc] ? S.vc : 'sq', k = Math.max(-4, Math.min(4, +S.vk || 0)), ax = H.axes(C, { xmin: -4.5, xmax: 4.5, ymin: -4, ymax: 4.5, xl: 'x', yl: 'y' }), ys = [], why = '';
      if (c === 'sq') { H.curve(C, ax, function (x) { return x * x; }, NAVY); ys = [k * k]; why = 'Put $x = ' + tn(k) + '$: $y = (' + tn(k) + ')^2 = ' + tn(k * k) + '$. Exactly one value.'; }
      else if (c === 'rt') { H.curve(C, ax, function (x) { return x >= 0 ? Math.sqrt(x) : NaN; }, NAVY, 2.2, 0); if (k >= 0) ys = [Math.sqrt(k)]; why = k >= 0 ? 'Put $x = ' + tn(k) + '$: $y = \\sqrt{' + tn(k) + '} \\approx ' + tn(Math.sqrt(k)) + '$. The symbol $\\sqrt{\\ }$ means the non-negative root only.' : '$x = ' + tn(k) + '$ is not in the domain $[0, \\infty)$, so the line misses the graph. That is fine: the test only looks at $x$ in the domain.'; }
      else if (c === 'abs') { H.curve(C, ax, function (x) { return Math.abs(x); }, NAVY); ys = [Math.abs(k)]; why = 'Put $x = ' + tn(k) + '$: $y = |' + tn(k) + '| = ' + tn(Math.abs(k)) + '$. Exactly one value.'; }
      else if (c === 'gi') { giDraw(C, ax, NAVY); ys = [Math.floor(k)]; why = 'Put $x = ' + tn(k) + '$: $[' + tn(k) + '] = ' + Math.floor(k) + '$, the greatest integer not more than $' + tn(k) + '$. At a jump the filled dot is the value; the hollow dot is not on the graph.'; }
      else if (c === 'side') { H.curve(C, ax, function (x) { return x >= 0 ? Math.sqrt(x) : NaN; }, NAVY, 2.2, 0); H.curve(C, ax, function (x) { return x >= 0 ? -Math.sqrt(x) : NaN; }, NAVY, 2.2, 0); ys = k > 0 ? [Math.sqrt(k), -Math.sqrt(k)] : k === 0 ? [0] : []; why = k > 0 ? 'Put $x = ' + tn(k) + '$: $y^2 = ' + tn(k) + '$ gives $y = \\pm\\sqrt{' + tn(k) + '} \\approx \\pm ' + tn(Math.sqrt(k)) + '$. Two values of $y$ for one $x$.' : k === 0 ? 'Put $x = 0$: $y^2 = 0$ gives only $y = 0$. Move the line to the right of the $y$-axis.' : '$y^2 = ' + tn(k) + '$ has no real solution. Move the line to the right.'; }
      else { H.curve(C, ax, function (x) { return Math.abs(x) <= 3 ? Math.sqrt(9 - x * x) : NaN; }, NAVY, 2.2, -3, 3); H.curve(C, ax, function (x) { return Math.abs(x) <= 3 ? -Math.sqrt(9 - x * x) : NaN; }, NAVY, 2.2, -3, 3); var s = 9 - k * k; ys = s > 0 ? [Math.sqrt(s), -Math.sqrt(s)] : s === 0 ? [0] : []; why = s > 0 ? 'Put $x = ' + tn(k) + '$: $y^2 = 9 - ' + tb(k) + '^2 = ' + tn(s) + '$, so $y \\approx \\pm ' + tn(Math.sqrt(s)) + '$. Two values.' : s === 0 ? 'At $x = \\pm 3$ the line touches the circle once. Move it inside.' : 'The line misses the circle: $9 - k^2 < 0$.'; }
      H.line(g, ax.X(k), ax.t, ax.X(k), ax.b, OR, 2, [6, 4]);
      ys.forEach(function (y) { if (y >= -4 && y <= 4.5) H.dot(g, ax.X(k), ax.Y(y), ys.length > 1 ? RED : GREEN, 6); });
      H.labIn(g, 'x = ' + H.fx(k, 2), ax.X(k) + 6, ax.t + 12, OR, 'left', 'bold 12px sans-serif', C.w);
      var isF = VC[c][1], L = [];
      L.push(H.rich('<b>This line meets the graph ' + (ys.length === 0 ? 'nowhere' : ys.length === 1 ? 'once' : 'twice') + '.</b> ' + why));
      L.push('<b>Is ' + H.rich(VC[c][0]) + ' the graph of a function of x?</b> ' + yes(isF) + H.rich(isF ? 'No vertical line meets it more than once: each $x$ in the domain has one $y$.' : (c === 'side' ? 'Every line $x = k$ with $k > 0$ meets it twice; for example $(4, 2)$ and $(4, -2)$ are both on it.' : 'Every line $x = k$ with $-3 < k < 3$ meets it twice; for example $(0, 3)$ and $(0, -3)$ are both on it.') + ' One $x$ with two images breaks the definition of a function.'));
      if (!isF) L.push(H.rich('It is still a relation: a set of ordered pairs. ' + (c === 'side' ? 'Its upper half $y = \\sqrt{x}$ alone is a function.' : 'Its upper half $y = \\sqrt{9 - x^2}$ alone is a function.')));
      out('vline-out', L);
    }
  };

  /* ---- Lab 4: gallery of standard real functions ---- */
  var GF = {
    id: ['Identity', 'f(x) = x', '\\mathbb{R}', '\\mathbb{R}'], cst: ['Constant', 'f(x) = c', '\\mathbb{R}', '\\{c\\}'], sq: ['$x^2$', 'f(x) = x^2', '\\mathbb{R}', '[0, \\infty)'],
    rec: ['$1/x$', 'f(x) = \\dfrac{1}{x}', '\\mathbb{R} - \\{0\\}', '\\mathbb{R} - \\{0\\}'], mod: ['Modulus', 'f(x) = |x|', '\\mathbb{R}', '[0, \\infty)'],
    sgn: ['Signum', 'f(x) = \\operatorname{sgn} x', '\\mathbb{R}', '\\{-1, 0, 1\\}'], gif: ['Greatest integer', 'f(x) = [x]', '\\mathbb{R}', '\\mathbb{Z}'],
    exp: ['Exponential', 'f(x) = a^x', '\\mathbb{R}', '(0, \\infty)'], log: ['Logarithmic', 'f(x) = \\log_a x', '(0, \\infty)', '\\mathbb{R}']
  };
  SIM.graphs = {
    html: function () {
      var f = GF[S.gf] ? S.gf : 'mod';
      return '<div class="oc-ctl">' + H.pills('gf', Object.keys(GF).map(function (k) { return [k, GF[k][0]]; })) + '</div>' +
        (f === 'cst' ? H.slider('gc', 'the constant $c$', -3, 3, 1) : '') + (f === 'exp' || f === 'log' ? '<div class="oc-ctl" style="margin-top:6px">' + H.pills('gb', [[2, 'base $a = 2$'], [3, 'base $a = 3$'], [0.5, 'base $a = \\tfrac{1}{2}$']], undefined, 'or') + '</div>' : '') +
        H.slider('gx', 'input $x$', -4, 4, 0.1) + H.canvas('graphs-cv', 280) + '<div class="oc-out" id="graphs-out"></div>';
    },
    update: function () {
      var C = H.ctx2d('graphs-cv'); if (!C) return;
      var g = C.g, f = GF[S.gf] ? S.gf : 'mod', D = GF[f], x = r10(+S.gx || 0), c = ci(S.gc, -3, 3, 2), a = [2, 3, 0.5].indexOf(+S.gb) > -1 ? +S.gb : 2;
      var at = a === 0.5 ? '\\tfrac{1}{2}' : String(a), F, y, w;
      var ax = H.axes(C, { xmin: -4.5, xmax: 4.5, ymin: f === 'exp' ? -1 : -4, ymax: f === 'exp' ? 8 : 4.5, xl: 'x', yl: 'y' });
      if (f === 'id') { F = function (t) { return t; }; y = x; w = '$f(' + tn(x) + ') = ' + tn(x) + '$: the output equals the input.'; }
      else if (f === 'cst') { F = function () { return c; }; y = c; w = '$f(' + tn(x) + ') = ' + c + '$: the output is $' + c + '$ whatever the input.'; }
      else if (f === 'sq') { F = function (t) { return t * t; }; y = x * x; w = '$f(' + tn(x) + ') = ' + tb(x) + '^2 = ' + tn(y) + '$. Squares are never negative.'; }
      else if (f === 'rec') { F = function (t) { return t === 0 ? NaN : 1 / t; }; y = x === 0 ? NaN : 1 / x; w = x === 0 ? '$\\dfrac{1}{0}$ is not defined, so $0$ is not in the domain.' : '$f(' + tn(x) + ') = \\dfrac{1}{' + tn(x) + '} \\approx ' + tn(y) + '$.'; }
      else if (f === 'mod') { F = Math.abs; y = Math.abs(x); w = x >= 0 ? 'Since $' + tn(x) + ' \\ge 0$, $|x| = x$, so $f(' + tn(x) + ') = ' + tn(y) + '$.' : 'Since $' + tn(x) + ' < 0$, $|x| = -x$, so $f(' + tn(x) + ') = -(' + tn(x) + ') = ' + tn(y) + '$.'; }
      else if (f === 'sgn') { F = function (t) { return t > 0 ? 1 : t < 0 ? -1 : 0; }; y = F(x); w = x === 0 ? 'At $x = 0$ the signum function is defined to be $0$.' : 'Since $' + tn(x) + (x > 0 ? ' > 0' : ' < 0') + '$, $\\operatorname{sgn}(' + tn(x) + ') = \\dfrac{|' + tn(x) + '|}{' + tn(x) + '} = ' + y + '$.'; }
      else if (f === 'gif') { F = Math.floor; y = Math.floor(x); w = '$' + y + ' \\le ' + tn(x) + ' < ' + (y + 1) + '$, so $[' + tn(x) + '] = ' + y + '$.' + (x < 0 && x !== y ? ' For a negative number the answer is further from zero: $[' + tn(x) + ']$ is not $' + (y + 1) + '$.' : x === y ? ' An integer is its own greatest integer.' : ''); }
      else if (f === 'exp') { F = function (t) { return Math.pow(a, t); }; y = F(x); w = '$f(' + tn(x) + ') = ' + at + '^{' + tn(x) + '} \\approx ' + tn(y) + '$. Always positive, and $f(0) = 1$ for every base.'; }
      else { F = function (t) { return t > 0 ? Math.log(t) / Math.log(a) : NaN; }; y = F(x); w = x <= 0 ? '$\\log_{' + at + '} (' + tn(x) + ')$ is not defined: the logarithm needs a positive input.' : '$\\log_{' + at + '} ' + tn(x) + (Math.abs(y - Math.round(y)) < 1e-9 ? ' = ' + Math.round(y) + '$, because $' + at + '^{' + tb(Math.round(y)) + '} = ' : ' \\approx ' + tn(y) + '$, because $' + at + '^{' + tb(y) + '} \\approx ') + tn(x) + '$.'; }
      if (f === 'gif') giDraw(C, ax, NAVY);
      else if (f === 'sgn') { H.line(g, ax.X(-4.5), ax.Y(-1), ax.X(0), ax.Y(-1), NAVY, 2.4); H.line(g, ax.X(0), ax.Y(1), ax.X(4.5), ax.Y(1), NAVY, 2.4); [[0, 1], [0, -1]].forEach(function (p) { H.dot(g, ax.X(p[0]), ax.Y(p[1]), '#fff', 4); g.strokeStyle = NAVY; g.lineWidth = 1.6; g.beginPath(); g.arc(ax.X(p[0]), ax.Y(p[1]), 4, 0, 7); g.stroke(); }); H.dot(g, ax.X(0), ax.Y(0), NAVY, 4); }
      else if (f === 'rec') { H.curve(C, ax, F, NAVY, 2.2, -4.5, -0.05); H.curve(C, ax, F, NAVY, 2.2, 0.05, 4.5); }
      else if (f === 'log') H.curve(C, ax, F, NAVY, 2.2, 0.005, 4.5);
      else H.curve(C, ax, F, NAVY);
      if (isFinite(y)) { H.line(g, ax.X(x), ax.Y(0), ax.X(x), ax.Y(Math.max(ax.o.ymin, Math.min(ax.o.ymax, y))), OR, 1.4, [4, 3]); if (y >= ax.o.ymin && y <= ax.o.ymax) H.dot(g, ax.X(x), ax.Y(y), OR, 6); }
      else H.labIn(g, 'not defined at x = ' + H.fx(x, 2), ax.X(x), ax.t + 14, RED, 'center', 'bold 12px sans-serif', C.w);
      var dt = D[1].replace('a^x', at + '^x').replace('\\log_a', '\\log_{' + at + '}').replace('= c', '= ' + c), rg = f === 'cst' ? '\\{' + c + '\\}' : D[3];
      var L = ['<b>' + H.rich(D[0]) + ' function:</b> ' + H.tex(dt) + ' &nbsp; <b>Domain</b> ' + H.tex(D[2]) + ', <b>range</b> ' + H.tex(rg)];
      L.push('<b>At this input:</b> ' + H.rich(w));
      if (f === 'gif') L.push(H.rich('The graph is a staircase: on $[n, n + 1)$ the value is $n$. Each step includes its left end (filled dot) and leaves out its right end (hollow dot).'));
      else if (f === 'sgn') L.push(H.rich('Only three outputs are possible: $-1$, $0$ and $1$. The signum function reports the sign of $x$.'));
      else if (f === 'exp') L.push(H.rich(a > 1 ? 'With base $a > 1$ the graph rises: larger $x$ gives larger $a^x$.' : 'With base $0 < a < 1$ the graph falls. The $x$-axis is approached but never reached.'));
      else if (f === 'log') L.push(H.rich('$y = \\log_a x$ means $a^y = x$. The graph passes through $(1, 0)$ for every base and ' + (a > 1 ? 'rises' : 'falls') + '.'));
      else if (f === 'mod') L.push(H.rich('$|x|$ is the distance of $x$ from $0$, so it is never negative. The graph is a V with its corner at the origin.'));
      else if (f === 'rec') L.push(H.rich('The graph never meets either axis: $\\dfrac{1}{x}$ is never $0$, and $x = 0$ is not allowed.'));
      out('graphs-out', L);
    }
  };

  /* ---- Lab 5: domain finder ---- */
  var DF = {
    r1: { t: '\\dfrac{1}{x - 2}', f: function (x) { return x === 2 ? NaN : 1 / (x - 2); }, ok: function (x) { return x !== 2; }, dom: '\\mathbb{R} - \\{2\\}', y: [-5, 5], pts: [[2, 'o']],
      steps: ['A denominator cannot be $0$: $x - 2 \\ne 0$, so $x \\ne 2$.'] },
    r2: { t: '\\dfrac{x^2 + 2x + 1}{x^2 - 8x + 12}', f: function (x) { var d = x * x - 8 * x + 12; return d === 0 ? NaN : (x * x + 2 * x + 1) / d; }, ok: function (x) { return x !== 2 && x !== 6; }, dom: '\\mathbb{R} - \\{2, 6\\}', y: [-5, 5], pts: [[2, 'o'], [6, 'o']],
      steps: ['Factorise the denominator: $x^2 - 8x + 12 = (x - 2)(x - 6)$.', 'It is $0$ at $x = 2$ and $x = 6$; remove both.'] },
    s1: { t: '\\sqrt{x - 1}', f: function (x) { return x >= 1 ? Math.sqrt(x - 1) : NaN; }, ok: function (x) { return x >= 1; }, dom: '[1, \\infty)', y: [-0.5, 3.5], pts: [[1, 'c']],
      steps: ['A square root needs a non-negative number inside: $x - 1 \\ge 0$.', 'So $x \\ge 1$. The range is $[0, \\infty)$.'] },
    s2: { t: '\\sqrt{9 - x^2}', f: function (x) { return Math.abs(x) <= 3 ? Math.sqrt(9 - x * x) : NaN; }, ok: function (x) { return Math.abs(x) <= 3; }, dom: '[-3, 3]', y: [-0.5, 3.5], pts: [[-3, 'c'], [3, 'c']],
      steps: ['Need $9 - x^2 \\ge 0$, that is $x^2 \\le 9$.', 'So $-3 \\le x \\le 3$. The largest value is $\\sqrt{9} = 3$ at $x = 0$, so the range is $[0, 3]$.'] },
    m: { t: '\\dfrac{1}{\\sqrt{x^2 - 4}}', f: function (x) { return x * x > 4 ? 1 / Math.sqrt(x * x - 4) : NaN; }, ok: function (x) { return x * x > 4; }, dom: '(-\\infty, -2) \\cup (2, \\infty)', y: [-0.5, 3], pts: [[-2, 'o'], [2, 'o']],
      steps: ['The root needs $x^2 - 4 \\ge 0$, and it sits in a denominator, so it cannot be $0$ either.', 'So $x^2 - 4 > 0$, that is $x < -2$ or $x > 2$.'] },
    mix: { t: '\\dfrac{\\sqrt{x - 1}}{x - 3}', f: function (x) { return x >= 1 && x !== 3 ? Math.sqrt(x - 1) / (x - 3) : NaN; }, ok: function (x) { return x >= 1 && x !== 3; }, dom: '[1, 3) \\cup (3, \\infty)', y: [-3, 3], pts: [[1, 'c'], [3, 'o']],
      steps: ['Square root: $x - 1 \\ge 0$, so $x \\ge 1$.', 'Denominator: $x \\ne 3$.', 'Both conditions together: $x \\ge 1$ and $x \\ne 3$.'] },
    lg: { t: '\\log_{10}(x + 2)', f: function (x) { return x > -2 ? Math.log(x + 2) / Math.LN10 : NaN; }, ok: function (x) { return x > -2; }, dom: '(-2, \\infty)', y: [-2, 1.5], pts: [[-2, 'o']],
      steps: ['A logarithm needs a positive input: $x + 2 > 0$.', 'So $x > -2$. Note the strict sign: $\\log 0$ is not defined.'] }
  };
  SIM.domain = {
    html: function () {
      return '<div class="oc-ctl">' + H.pills('df', Object.keys(DF).map(function (k) { return [k, '$' + DF[k].t.replace(/\\dfrac/g, '\\tfrac') + '$']; })) + '</div>' +
        H.slider('dx', 'test value $x$', -6, 8, 0.5) + H.canvas('domain-cv', 260) + '<div class="oc-out" id="domain-out"></div>';
    },
    update: function () {
      var C = H.ctx2d('domain-cv'); if (!C) return;
      var g = C.g, D = DF[S.df] || DF.r2, x = +S.dx, ax = H.axes(C, { xmin: -6.5, xmax: 8.5, ymin: D.y[0], ymax: D.y[1], xl: 'x', yl: 'y' }), px;
      g.strokeStyle = 'rgba(255,107,10,.55)'; g.lineWidth = 6; g.beginPath(); var pen = false;
      for (px = ax.l; px <= ax.r; px++) { var xv = ax.o.xmin + (px - ax.l) / (ax.r - ax.l) * (ax.o.xmax - ax.o.xmin), y0 = ax.b - 4; if (D.ok(xv) && !D.pts.some(function (p) { return p[1] === 'o' && Math.abs(xv - p[0]) < 0.03; })) { if (pen) g.lineTo(px, y0); else g.moveTo(px, y0); pen = true; } else pen = false; }
      g.stroke();
      D.pts.forEach(function (p) { var X = ax.X(p[0]), Y = ax.b - 4; if (p[1] === 'c') H.dot(g, X, Y, OR, 5); else { H.dot(g, X, Y, '#fff', 5); g.strokeStyle = OR; g.lineWidth = 2; g.beginPath(); g.arc(X, Y, 5, 0, 7); g.stroke(); H.line(g, X, ax.t, X, ax.b, '#d8dce6', 1, [3, 3]); } });
      H.curve(C, ax, D.f, NAVY, 2.2);
      var ok = D.ok(x), v = D.f(x);
      H.line(g, ax.X(x), ax.t, ax.X(x), ax.b, ok ? GREEN : RED, 1.6, [6, 4]);
      if (ok && v >= ax.o.ymin && v <= ax.o.ymax) H.dot(g, ax.X(x), ax.Y(v), GREEN, 6);
      H.labIn(g, 'orange band: the domain', ax.l + 4, ax.t + 12, OR, 'left', 'bold 11px sans-serif', C.w);
      var xs = tn(x), sub = D.t.replace(/x/g, '(' + xs + ')'), L = [];
      L.push('<b>Function:</b> ' + H.tex('f(x) = ' + D.t));
      L.push('<b>Finding the domain.</b> ' + D.steps.map(H.rich).join(' '));
      L.push('<b>Domain:</b> ' + H.tex(D.dom));
      L.push('<b>Test ' + H.tex('x = ' + xs) + ':</b> ' + (ok ? H.rich('in the domain. ') + H.tex('f(' + xs + ') = ' + sub + (Math.abs(v - Math.round(v)) < 1e-9 ? ' = ' + Math.round(v) : ' \\approx ' + tn(v))) : '<b style="color:' + RED + '">not in the domain.</b> ' + H.rich('Substituting gives ' + (S.df === 'lg' ? 'the logarithm of a number that is not positive' : (S.df === 's1' || S.df === 's2' || (S.df === 'mix' && x < 1) || (S.df === 'm' && x * x < 4)) ? 'the square root of a negative number' : 'division by zero') + ', which is not a real number.')));
      out('domain-out', L);
    }
  };

  /* ---- Lab 6: algebra of real functions (and composition, JEE) ---- */
  var AP = {
    p1: { f: function (x) { return x * x; }, g: function (x) { return 2 * x + 1; }, ft: 'x^2', gt: '2x + 1', y: [-4, 10],
      r: { add: ['x^2 + 2x + 1', '\\mathbb{R}'], sub: ['x^2 - 2x - 1', '\\mathbb{R}'], mul: ['2x^3 + x^2', '\\mathbb{R}'], div: ['\\dfrac{x^2}{2x + 1}', '\\mathbb{R} - \\left\\{-\\tfrac{1}{2}\\right\\}'], comp: ['(2x + 1)^2', '\\mathbb{R}'] } },
    p2: { f: function (x) { return x >= 0 ? Math.sqrt(x) : NaN; }, g: function (x) { return x; }, ft: '\\sqrt{x}', gt: 'x', y: [-3, 4.5],
      r: { add: ['\\sqrt{x} + x', '[0, \\infty)'], sub: ['\\sqrt{x} - x', '[0, \\infty)'], mul: ['x\\sqrt{x}', '[0, \\infty)'], div: ['\\dfrac{\\sqrt{x}}{x}', '(0, \\infty)'], comp: ['\\sqrt{x}', '[0, \\infty)'] } },
    p3: { f: function (x) { return x + 1; }, g: function (x) { return x - 2; }, ft: 'x + 1', gt: 'x - 2', y: [-4, 6],
      r: { add: ['2x - 1', '\\mathbb{R}'], sub: ['3', '\\mathbb{R}'], mul: ['x^2 - x - 2', '\\mathbb{R}'], div: ['\\dfrac{x + 1}{x - 2}', '\\mathbb{R} - \\{2\\}'], comp: ['x - 1', '\\mathbb{R}'] } }
  };
  var AO = { add: ['$f + g$', 'f + g', '+'], sub: ['$f - g$', 'f - g', '-'], mul: ['$fg$', 'fg', '\\times'], div: ['$f / g$', '\\dfrac{f}{g}', '\\div'], comp: ['$f \\circ g$ (JEE)', 'f \\circ g', ''] };
  SIM.algebra = {
    html: function () {
      return '<div class="oc-ctl">' + H.pills('ap', Object.keys(AP).map(function (k) { return [k, '$f = ' + AP[k].ft + ',\\ g = ' + AP[k].gt + '$']; })) + '</div>' +
        '<div class="oc-ctl" style="margin-top:6px">' + H.pills('ao', Object.keys(AO).map(function (k) { return [k, AO[k][0]]; }), undefined, 'or') + '</div>' +
        H.slider('ax', 'input $x$', -3, 4, 0.25) + H.canvas('algebra-cv', 270) + '<div class="oc-out" id="algebra-out"></div>';
    },
    update: function () {
      var C = H.ctx2d('algebra-cv'); if (!C) return;
      var g = C.g, P = AP[S.ap] || AP.p1, ok = AO[S.ao] ? S.ao : 'add', O = AO[ok], x = +S.ax, f = P.f, gg = P.g;
      var R = function (t) { var a = f(t), b = gg(t); if (ok === 'comp') return f(b); if (!isFinite(a) || !isFinite(b)) return NaN; return ok === 'add' ? a + b : ok === 'sub' ? a - b : ok === 'mul' ? a * b : (Math.abs(b) < 1e-12 ? NaN : a / b); };
      var ax = H.axes(C, { xmin: -3.5, xmax: 4.5, ymin: P.y[0], ymax: P.y[1], xl: 'x', yl: 'y' });
      H.curve(C, ax, f, 'rgba(14,58,138,.55)', 1.6); H.curve(C, ax, gg, 'rgba(31,139,92,.7)', 1.6); H.curve(C, ax, R, OR, 2.8);
      H.labIn(g, 'blue: f   green: g   orange: ' + O[1].replace(/\\dfrac\{f\}\{g\}/, 'f/g').replace('\\circ', '∘'), ax.l + 4, ax.t + 12, INK, 'left', 'bold 11px sans-serif', C.w);
      var fx = f(x), gx = gg(x), rx = R(x), xs = tn(x), L = [], rt = P.r[ok];
      if (isFinite(rx) && rx >= ax.o.ymin && rx <= ax.o.ymax) H.dot(g, ax.X(x), ax.Y(rx), OR, 6);
      H.line(g, ax.X(x), ax.t, ax.X(x), ax.b, '#c9d2e3', 1, [3, 3]);
      L.push(H.rich('$f(x) = ' + P.ft + '$, domain ' + (S.ap === 'p2' ? '$[0, \\infty)$' : '$\\mathbb{R}$') + '; $g(x) = ' + P.gt + '$, domain $\\mathbb{R}$.'));
      L.push('<b>Rule:</b> ' + H.tex('(' + O[1] + ')(x) = ' + (ok === 'comp' ? 'f(g(x)) = ' : ok === 'div' ? '\\dfrac{f(x)}{g(x)} = ' : 'f(x) ' + O[2] + ' g(x) = ') + rt[0]) + ' &nbsp; <b>Domain:</b> ' + H.tex(rt[1]));
      if (ok === 'comp') L.push(H.rich('<b>JEE, beyond CBSE 2025-26</b> (composition is assessed only formatively). Work from the inside: first $g(' + xs + ') = ' + tn(gx) + '$, ' + (isFinite(rx) ? 'then $f(' + tb(gx) + ') = ' + tn(rx) + '$.' : 'and $f(' + tb(gx) + ')$ is not defined, because $' + tn(gx) + ' < 0$ is outside the domain of $f$.')));
      else if (!isFinite(fx)) L.push(H.rich('<b>At $x = ' + xs + '$:</b> $f(' + xs + ')$ is not defined (outside the domain of $f$), so $(' + O[1] + ')(' + xs + ')$ is not defined either. The domain of a sum, difference, product or quotient is the overlap of the two domains.'));
      else if (ok === 'div' && Math.abs(gx) < 1e-12) L.push(H.rich('<b>At $x = ' + xs + '$:</b> $g(' + xs + ') = 0$, and division by zero is not defined. That is why this point is removed from the domain of $\\dfrac{f}{g}$.'));
      else L.push(H.rich('<b>At $x = ' + xs + '$:</b> $f(' + xs + ') = ' + tn(fx) + '$, $g(' + xs + ') = ' + tn(gx) + '$, so $(' + O[1] + ')(' + xs + ') = ' + tb(fx) + ' ' + O[2] + ' ' + tb(gx) + ' = ' + tn(rx) + '$.'));
      if (S.ap === 'p3' && ok === 'sub') L.push(H.rich('The $x$ terms cancel: $f - g$ is the constant function $3$, a horizontal line.'));
      if (S.ap === 'p2' && ok === 'div') L.push(H.rich('Although $\\dfrac{\\sqrt{x}}{x} = \\dfrac{1}{\\sqrt{x}}$ for $x > 0$, the point $x = 0$ stays out: $g(0) = 0$.'));
      out('algebra-out', L);
    }
  };

  M11start({
    id: 'ch2', n: 2, title: 'Relations and Functions',
    start: {
      lead: 'This chapter turns the sets of Chapter 1 into pairs, and pairs into functions. It is the base for every graph you will draw in Class 11 and for calculus. Most marks come from three skills: listing a Cartesian product or relation correctly, deciding whether a relation is a function, and finding the domain and range of a real function.',
      steps: [
        ['Ordered pairs first.', 'Know when $(a, b) = (c, d)$, list $A \\times B$ for small sets, and use $n(A \\times B) = n(A) \\cdot n(B)$.'],
        ['Relations.', 'A relation is any subset of $A \\times B$. Write it in roster form, then read off its domain, range and codomain.'],
        ['Functions.', 'A function gives every element of the domain exactly one image. Test arrow diagrams, sets of pairs and graphs (vertical line test).'],
        ['Standard functions.', 'Draw identity, constant, polynomial, rational, modulus, signum and greatest integer functions from memory, with domain and range.'],
        ['Domain and range.', 'Use the three checks: no zero denominator, no negative number under an even root, no non-positive number inside a logarithm.'],
        ['Algebra of functions.', 'Add, subtract, multiply and divide functions, and state the domain of each result.'],
        ['Use the labs.', 'Build products and relations, slide a vertical line across graphs, evaluate $[x]$ and $\\operatorname{sgn} x$ at tricky inputs, and test values against a domain.']
      ],
      note: 'CBSE 2025-26 lists: ordered pairs, Cartesian product, number of elements of $A \\times B$, $\\mathbb{R} \\times \\mathbb{R}$ (up to $\\mathbb{R} \\times \\mathbb{R} \\times \\mathbb{R}$), relations with arrow diagrams, domain, codomain and range, functions with their domain, codomain and range, real valued functions (constant, identity, polynomial, rational, modulus, signum, exponential, logarithmic and greatest integer) with graphs, and the sum, difference, product and quotient of functions. Composition of functions is to be assessed only formatively in 2025-26, so it appears here only as a JEE note. Types of relations and one-one and onto functions come in Class 12 Chapter 1.',
      facts: [
        ['(a, b) = (c, d) \\iff a = c,\\ b = d', 'Equal ordered pairs'],
        ['n(A \\times B) = pq', 'If $n(A) = p$ and $n(B) = q$'],
        ['2^{pq}', 'Number of relations from $A$ to $B$'],
        ['\\text{range} \\subseteq \\text{codomain}', 'They need not be equal'],
        ['[x] = n \\iff n \\le x < n + 1', 'Greatest integer function'],
        ['D_{f/g} = D_f \\cap D_g - \\{x : g(x) = 0\\}', 'Domain of a quotient']
      ],
      board: ['Short answers and graphs', 'In the school annual exam expect 1-mark questions on ordered pairs and $n(A \\times B)$, short answers listing a relation with its domain and range, deciding whether a relation is a function, finding the domain and range of a real function, and sketching a standard graph such as $|x|$, $\\operatorname{sgn} x$ or $[x]$.'],
      jee: 'JEE Main asks for domains and ranges of combined functions (roots, logarithms, $[x]$ and $|x|$ together), counts of relations and functions between finite sets, and equations with the greatest integer function.'
    },
    T: [
      {
        id: 'cart', icon: '🧩', name: 'Ordered pairs and the Cartesian product',
        idea: 'An ordered pair $(a, b)$ is two objects in a fixed order: $(2, 3)$ and $(3, 2)$ are different. The Cartesian product $A \\times B$ is the set of all ordered pairs whose first entry is from $A$ and second entry is from $B$. The plane of coordinate geometry is $\\mathbb{R} \\times \\mathbb{R}$, and space is $\\mathbb{R} \\times \\mathbb{R} \\times \\mathbb{R}$.',
        f: [
          ['(a, b) = (c, d) \\iff a = c,\\ b = d', 'Compare first entries and second entries separately.'],
          ['A \\times B = \\{(a, b) : a \\in A,\\ b \\in B\\}', 'Cartesian product. If $A$ or $B$ is $\\phi$, then $A \\times B = \\phi$.'],
          ['n(A \\times B) = n(A) \\cdot n(B)', 'Each of the $p$ elements of $A$ pairs with each of the $q$ elements of $B$.'],
          ['A \\times B \\ne B \\times A', 'In general. They are equal only when $A = B$ or one of them is empty.'],
          ['\\mathbb{R} \\times \\mathbb{R} = \\{(x, y) : x, y \\in \\mathbb{R}\\}', 'The coordinate plane.'],
          ['A \\times A \\times A = \\{(a, b, c) : a, b, c \\in A\\}', 'Ordered triplets; $n(A \\times A \\times A) = n(A)^3$.']
        ],
        ex: [
          { q: 'If $\\left(\\dfrac{x}{3} + 1,\\ y - \\dfrac{2}{3}\\right) = \\left(\\dfrac{5}{3},\\ \\dfrac{1}{3}\\right)$, find $x$ and $y$.',
            steps: ['Equal ordered pairs have equal first entries: $\\dfrac{x}{3} + 1 = \\dfrac{5}{3}$, so $\\dfrac{x}{3} = \\dfrac{2}{3}$ and $x = 2$.', 'Equal second entries: $y - \\dfrac{2}{3} = \\dfrac{1}{3}$, so $y = 1$.'],
            ans: '$x = 2$, $y = 1$.' },
          { tag: 'Class 11 exam, 2 marks', q: 'Let $A = \\{1, 2\\}$ and $B = \\{3, 4, 5\\}$. Write $A \\times B$ and $B \\times A$ and compare them.',
            steps: ['Pair each element of $A$ with each element of $B$: $A \\times B = \\{(1,3), (1,4), (1,5), (2,3), (2,4), (2,5)\\}$.', 'Now first entries from $B$: $B \\times A = \\{(3,1), (3,2), (4,1), (4,2), (5,1), (5,2)\\}$.', 'Both have $2 \\times 3 = 6$ elements, but $(1, 3) \\in A \\times B$ and $(1, 3) \\notin B \\times A$.'],
            ans: '$n(A \\times B) = n(B \\times A) = 6$, but $A \\times B \\ne B \\times A$.' },
          { q: 'The set $A \\times A$ has 9 elements, two of which are $(-1, 0)$ and $(0, 1)$. Find $A$ and the other elements of $A \\times A$.',
            steps: ['$n(A)^2 = 9$, so $n(A) = 3$.', 'The entries of $(-1, 0)$ and $(0, 1)$ are elements of $A$: so $-1, 0, 1 \\in A$. That is already 3 elements.', 'So $A = \\{-1, 0, 1\\}$. List all 9 pairs and remove the two given.'],
            ans: '$A = \\{-1, 0, 1\\}$; the others are $(-1,-1), (-1,1), (0,-1), (0,0), (1,-1), (1,0), (1,1)$.' }
        ],
        rules: [
          ['Order matters in a pair.', '$(a, b) = (b, a)$ only when $a = b$.'],
          ['$n(A \\times B) = pq$ for finite sets.', 'If either set is infinite, so is $A \\times B$ (unless the other is empty).'],
          ['To find $A$ and $B$ from $A \\times B$, read the entries.', 'First entries give $A$, second entries give $B$. This works only when $A \\times B$ is not empty.']
        ],
        hooks: [
          ['First from the first set.', 'In $A \\times B$ the first entry always comes from the set written first, like $x$ before $y$ in a point.'],
          ['A product of sets is a grid.', 'Rows for one set, columns for the other: $p$ rows and $q$ columns make $pq$ cells.']
        ],
        mist: [
          'Writing $\\{a, b\\}$ (a set) when $(a, b)$ (an ordered pair) is meant.',
          'Listing only some pairs, or repeating pairs, when writing $A \\times B$.',
          'Assuming $A \\times B = B \\times A$ because they have the same number of elements.'
        ],
        board: 'One or two marks: equal ordered pairs, writing $A \\times B$ for small sets, $n(A \\times B)$, and finding $A$ and $B$ from a given product.',
        jee: 'Products combined with set operations, such as $A \\times (B \\cap C) = (A \\times B) \\cap (A \\times C)$, and counting elements of products with conditions.',
        sim: 'cart'
      },
      {
        id: 'rel', icon: '🔗', name: 'Relations: domain, codomain and range',
        idea: 'A relation $R$ from $A$ to $B$ is any subset of $A \\times B$; it pairs some elements of $A$ with some elements of $B$. The first entries used form the domain, the second entries used form the range, and the whole set $B$ is the codomain. An arrow diagram draws each pair as an arrow from $A$ to $B$.',
        f: [
          ['R \\subseteq A \\times B', 'Definition of a relation from $A$ to $B$. We write $a\\,R\\,b$ when $(a, b) \\in R$.'],
          ['\\text{Domain} = \\{a : (a, b) \\in R\\}', 'Set of first entries.'],
          ['\\text{Range} = \\{b : (a, b) \\in R\\}', 'Set of second entries, the images.'],
          ['\\text{Range} \\subseteq \\text{Codomain} = B', 'The codomain is the whole of $B$, used or not.'],
          ['2^{pq}', 'Number of relations from $A$ to $B$ when $n(A) = p$, $n(B) = q$: one for each subset of $A \\times B$.']
        ],
        ex: [
          { tag: 'Class 11 exam, 2 marks', q: 'Let $A = \\{1, 2, 3, 4, 5, 6\\}$. Define $R$ on $A$ by $R = \\{(x, y) : y = x + 1\\}$. Write $R$ in roster form and find its domain, codomain and range.',
            steps: ['For each $x \\in A$ check whether $x + 1 \\in A$: $x = 1, \\dots, 5$ give $2, \\dots, 6$; $x = 6$ gives $7 \\notin A$.', '$R = \\{(1,2), (2,3), (3,4), (4,5), (5,6)\\}$.', 'Domain: first entries $\\{1, 2, 3, 4, 5\\}$. Range: second entries $\\{2, 3, 4, 5, 6\\}$.', 'Codomain: the whole set $A$.'],
            ans: 'Domain $\\{1, 2, 3, 4, 5\\}$, range $\\{2, 3, 4, 5, 6\\}$, codomain $\\{1, 2, 3, 4, 5, 6\\}$.' },
          { q: 'Write $R = \\{(x, x^3) : x \\text{ is a prime number less than } 10\\}$ in roster form and find its range.',
            steps: ['Primes less than 10: $2, 3, 5, 7$.', 'Cubes: $8, 27, 125, 343$.'],
            ans: '$R = \\{(2, 8), (3, 27), (5, 125), (7, 343)\\}$; range $\\{8, 27, 125, 343\\}$.' },
          { q: 'Let $A = \\{x, y, z\\}$ and $B = \\{1, 2\\}$. Find the number of relations from $A$ to $B$.',
            steps: ['$n(A \\times B) = 3 \\times 2 = 6$.', 'Every subset of $A \\times B$ is a relation, and a set of 6 elements has $2^6$ subsets.'],
            ans: '$2^6 = 64$ relations (including the empty relation and $A \\times B$ itself).' }
        ],
        rules: [
          ['Range is what is used; codomain is what is allowed.', 'They are equal only when every element of $B$ receives at least one arrow.'],
          ['The domain of a relation need not be all of $A$.', 'Elements of $A$ that are not related to anything are simply left out of the domain (this changes for functions).'],
          ['Any subset of $A \\times B$ counts.', 'Even $\\phi$ and $A \\times B$ are relations, which is why the count is $2^{pq}$.']
        ],
        hooks: [
          ['Codomain is the menu, range is what was ordered.', 'The menu lists every dish; the range is only what people actually chose.'],
          ['Arrows leave the domain and land in the range.', 'Start points of arrows: domain. End points: range.']
        ],
        mist: [
          'Writing the codomain when the range is asked.',
          'Including pairs whose second entry is outside the given set.',
          'Counting relations as $2^{p + q}$ or $pq$ instead of $2^{pq}$.'
        ],
        board: 'Write a relation given by a rule in roster form, draw its arrow diagram, and state domain, range and codomain. Counting relations as a 1-mark item.',
        jee: 'Counting relations with a property and reading relations defined by equations on $\\mathbb{N}$ or $\\mathbb{Z}$. Properties of relations (reflexive, symmetric, transitive) are JEE favourites from Class 12 Chapter 1.',
        sim: 'relmap'
      },
      {
        id: 'fun', icon: '🎯', name: 'Functions as special relations',
        idea: 'A function $f$ from $A$ to $B$ is a relation in which every element of $A$ has exactly one image in $B$. Two different elements may share an image, but no element may have two images or none. $A$ is the domain, $B$ the codomain, and the set of images is the range. A real function has domain and codomain inside $\\mathbb{R}$; on a graph, a curve is a function of $x$ when no vertical line meets it twice.',
        f: [
          ['f : A \\to B', 'Every $a \\in A$ has exactly one image $f(a) \\in B$.'],
          ['\\text{Range of } f = \\{f(x) : x \\in A\\}', 'A subset of the codomain $B$.'],
          ['(a, b_1), (a, b_2) \\in f \\Rightarrow b_1 = b_2', 'No element of the domain has two images.'],
          ['\\text{vertical line test}', 'A graph is a function of $x$ when every vertical line meets it at most once.']
        ],
        ex: [
          { tag: 'Class 11 exam, 2 marks', q: 'Which of these relations are functions? Give the domain and range of each function. (i) $\\{(2,1), (5,1), (8,1), (11,1), (14,1)\\}$ (ii) $\\{(2,1), (4,2), (6,3), (8,4), (10,5)\\}$ (iii) $\\{(1,3), (1,5), (2,5)\\}$',
            steps: ['(i) First entries $2, 5, 8, 11, 14$ are all different, so each has one image. A function. Domain $\\{2, 5, 8, 11, 14\\}$, range $\\{1\\}$.', '(ii) First entries all different. A function. Domain $\\{2, 4, 6, 8, 10\\}$, range $\\{1, 2, 3, 4, 5\\}$.', '(iii) $1$ appears with $3$ and with $5$: two images. Not a function.'],
            ans: '(i) and (ii) are functions; (iii) is not.' },
          { q: 'Let $f(x) = 2x - 5$ on $\\mathbb{R}$. Find $f(0)$, $f(7)$ and $f(-3)$, and the value of $x$ with $f(x) = 9$.',
            steps: ['$f(0) = -5$, $f(7) = 14 - 5 = 9$, $f(-3) = -6 - 5 = -11$.', '$2x - 5 = 9$ gives $x = 7$.'],
            ans: '$f(0) = -5$, $f(7) = 9$, $f(-3) = -11$; $f(x) = 9$ at $x = 7$.' },
          { q: 'Is $\\{(x, y) : y^2 = x,\\ x, y \\in \\mathbb{R}\\}$ a function of $x$?',
            steps: ['$(4, 2)$ and $(4, -2)$ both satisfy $y^2 = x$.', 'So $x = 4$ has two images. The vertical line $x = 4$ meets the curve twice.'],
            ans: 'No. It is a relation but not a function of $x$.' }
        ],
        rules: [
          ['Look at first entries: no repeats with different partners.', 'A pair written twice, such as $(1, 3)$ and $(1, 3)$, is the same pair and does no harm.'],
          ['Every element of the domain needs an image.', 'In a relation some elements can be left out; in a function none can.'],
          ['Two elements can share an image.', '$f(x) = x^2$ sends $2$ and $-2$ to $4$ and is still a function.']
        ],
        hooks: [
          ['One input, one output.', 'Like a vending machine: each button gives one fixed item. Two buttons may give the same item; one button never gives two.'],
          ['Vertical line, one hit.', 'Slide a vertical line across the graph: two hits at once means not a function.']
        ],
        mist: [
          'Calling a relation "not a function" because two elements have the same image.',
          'Forgetting that an element of $A$ with no image stops the relation from being a function from $A$.',
          'Using a horizontal line instead of a vertical line to test a graph.'
        ],
        board: 'Decide whether a set of pairs, an arrow diagram or a graph shows a function, with a reason; evaluate $f$ at given points.',
        jee: 'Statement questions on whether a rule defines a function on a given set, and graphs given by equations in $x$ and $y$.',
        sim: 'vline', sim2: 'relmap'
      },
      {
        id: 'basic', icon: '📈', name: 'Identity, constant, polynomial and rational functions',
        idea: 'These are the everyday real functions. The identity function returns its input. A constant function returns the same number every time. A polynomial function is built from non-negative whole powers of $x$ and is defined for all real $x$. A rational function is a quotient of two polynomials and is defined wherever the denominator is not zero.',
        f: [
          ['f(x) = x', 'Identity: domain $\\mathbb{R}$, range $\\mathbb{R}$, graph the line $y = x$.'],
          ['f(x) = c', 'Constant: domain $\\mathbb{R}$, range $\\{c\\}$, a horizontal line.'],
          ['f(x) = a_0 + a_1x + \\dots + a_nx^n', 'Polynomial: $n$ a non-negative integer, $a_i$ real. Domain $\\mathbb{R}$.'],
          ['f(x) = \\dfrac{p(x)}{q(x)},\\ q(x) \\ne 0', 'Rational function: remove the zeros of $q$ from the domain.'],
          ['f(x) = \\dfrac{1}{x}', 'Domain and range $\\mathbb{R} - \\{0\\}$; the graph has two branches.']
        ],
        ex: [
          { q: 'Draw the graph of $f(x) = x^2$ and find its range.',
            steps: ['Table: $x = -2, -1, 0, 1, 2$ give $f(x) = 4, 1, 0, 1, 4$.', 'Plot and join with a smooth U-shaped curve, symmetric about the $y$-axis.', 'Squares are never negative and every $y \\ge 0$ is $(\\sqrt{y})^2$.'],
            ans: 'A parabola opening upwards with vertex at the origin; range $[0, \\infty)$.' },
          { q: 'Which are polynomial functions? (i) $x^3 - 2x + 7$ (ii) $\\sqrt{x} + 1$ (iii) $\\dfrac{1}{x^2}$ (iv) $5$',
            steps: ['(i) Powers $3, 1, 0$, all non-negative integers. Polynomial.', '(ii) $\\sqrt{x} = x^{1/2}$: the power is not an integer. Not a polynomial.', '(iii) $x^{-2}$: negative power. Not a polynomial (it is rational).', '(iv) $5 = 5x^0$: a constant polynomial.'],
            ans: '(i) and (iv) are polynomial functions.' }
        ],
        rules: [
          ['Polynomials are defined for every real $x$.', 'Their range need not be $\\mathbb{R}$: $x^2$ has range $[0, \\infty)$.'],
          ['A rational function loses only the zeros of its denominator.', 'Cancel common factors only after writing the domain: $\\dfrac{x^2 - 1}{x - 1}$ is not defined at $x = 1$ even though it simplifies to $x + 1$.'],
          ['The identity function is a special polynomial.', 'So is the constant function. Both are straight lines.']
        ],
        hooks: [
          ['Identity is a mirror.', 'Whatever you show it, it shows back: $f(5) = 5$.'],
          ['Constant ignores you.', 'Whatever you give it, the answer is the same $c$.']
        ],
        mist: [
          'Saying the range of every polynomial is $\\mathbb{R}$.',
          'Cancelling a factor and forgetting the point it removes from the domain.',
          'Treating $\\sqrt{x}$ or $\\dfrac{1}{x}$ as a polynomial.'
        ],
        board: 'Sketch $y = x$, $y = c$, $y = x^2$, $y = x^3$ or $y = \\dfrac{1}{x}$ from a table of values and state the domain and range.',
        jee: 'Ranges of quadratic and rational functions, often by writing $y = f(x)$ and requiring the resulting equation in $x$ to have a real solution.',
        sim: 'graphs'
      },
      {
        id: 'piece', icon: '📐', name: 'Modulus, signum and greatest integer functions',
        idea: 'These functions are defined in pieces. The modulus $|x|$ removes the sign. The signum function reports the sign: $1$, $0$ or $-1$. The greatest integer function $[x]$ gives the largest integer not more than $x$, so its graph is a staircase. All three have domain $\\mathbb{R}$; their ranges are $[0, \\infty)$, $\\{-1, 0, 1\\}$ and $\\mathbb{Z}$.',
        f: [
          ['|x| = \\begin{cases} x, & x \\ge 0 \\\\ -x, & x < 0 \\end{cases}', 'Modulus function. Range $[0, \\infty)$; a V-shaped graph.'],
          ['\\operatorname{sgn} x = \\begin{cases} 1, & x > 0 \\\\ 0, & x = 0 \\\\ -1, & x < 0 \\end{cases}', 'Signum function; equal to $\\dfrac{|x|}{x}$ for $x \\ne 0$. Range $\\{-1, 0, 1\\}$.'],
          ['[x] = n \\iff n \\le x < n + 1', 'Greatest integer function, $n \\in \\mathbb{Z}$. Range $\\mathbb{Z}$.'],
          ['[x] \\le x < [x] + 1', 'So $x - 1 < [x] \\le x$.'],
          ['\\{x\\} = x - [x] \\in [0, 1)', 'JEE: the fractional part function.']
        ],
        ex: [
          { q: 'Find $[2.7]$, $[-2.3]$, $[-5]$, $\\operatorname{sgn}(-4)$ and $|{-3}|$.',
            steps: ['$2 \\le 2.7 < 3$, so $[2.7] = 2$.', '$-3 \\le -2.3 < -2$, so $[-2.3] = -3$ (not $-2$).', '$-5$ is an integer, so $[-5] = -5$.', '$-4 < 0$, so $\\operatorname{sgn}(-4) = -1$; and $|{-3}| = 3$.'],
            ans: '$2,\\ -3,\\ -5,\\ -1,\\ 3$.' },
          { tag: 'Class 11 exam', q: 'Draw the graph of $f(x) = [x]$ for $-2 \\le x < 3$ and state where it jumps.',
            steps: ['On $[-2, -1)$, $f = -2$; on $[-1, 0)$, $f = -1$; on $[0, 1)$, $f = 0$; on $[1, 2)$, $f = 1$; on $[2, 3)$, $f = 2$.', 'Draw each piece as a horizontal segment with a filled dot at its left end and a hollow dot at its right end.', 'The value jumps by $1$ at each integer.'],
            ans: 'A staircase rising by 1 at $x = -1, 0, 1, 2$.' },
          { tag: 'JEE', q: 'Solve $[x] = 2$ and $|x - 1| = 3$.',
            steps: ['$[x] = 2$ means $2 \\le x < 3$.', '$|x - 1| = 3$ means $x - 1 = 3$ or $x - 1 = -3$.'],
            ans: '$[x] = 2 \\iff x \\in [2, 3)$; $|x - 1| = 3 \\iff x = 4$ or $x = -2$.' }
        ],
        rules: [
          ['$[x]$ rounds down, towards $-\\infty$.', 'For negatives this moves away from zero: $[-0.5] = -1$. For integers nothing changes.'],
          ['$|x| = x$ only when $x \\ge 0$.', 'For $x < 0$, $|x| = -x$, which is positive. "$-x$" is not always negative.'],
          ['$\\operatorname{sgn} 0 = 0$.', 'The formula $\\dfrac{|x|}{x}$ does not work at $0$; the value there is given separately.']
        ],
        hooks: [
          ['$[x]$ is the floor you stand on.', 'Whatever height $x$ you are at, $[x]$ is the floor below you (or the one you stand on, if $x$ is a whole number).'],
          ['Signum is a traffic light.', 'Green $1$ for positive, red $-1$ for negative, amber $0$ at zero.']
        ],
        mist: [
          'Writing $[-2.3] = -2$.',
          'Drawing $[x]$ as a continuous line or with both ends of a step filled.',
          'Forgetting the value $\\operatorname{sgn} 0 = 0$ and drawing a filled dot at $(0, 1)$.'
        ],
        board: 'Define and sketch $|x|$, $\\operatorname{sgn} x$ and $[x]$ with domain and range; evaluate them at given points.',
        jee: 'Equations and inequalities with $[x]$ and $|x|$, domains like $\\dfrac{1}{\\sqrt{[x] - 1}}$, and the fractional part $\\{x\\}$.',
        sim: 'graphs', sim2: 'vline'
      },
      {
        id: 'explog', icon: '🌱', name: 'Exponential and logarithmic functions',
        idea: 'For a base $a > 0$, $a \\ne 1$, the exponential function $a^x$ is defined for every real $x$ and always positive. The logarithmic function $\\log_a x$ undoes it: $y = \\log_a x$ means $a^y = x$, so it needs $x > 0$. The CBSE syllabus names both among the real functions with graphs; the detailed study comes with calculus in Class 12.',
        f: [
          ['f(x) = a^x,\\ a > 0,\\ a \\ne 1', 'Domain $\\mathbb{R}$, range $(0, \\infty)$; passes through $(0, 1)$.'],
          ['y = \\log_a x \\iff a^y = x', 'Domain $(0, \\infty)$, range $\\mathbb{R}$; passes through $(1, 0)$.'],
          ['a > 1 \\uparrow,\\quad 0 < a < 1 \\downarrow', 'Base above 1: the graph rises; base between 0 and 1: it falls. The same for $a^x$ and $\\log_a x$.'],
          ['\\log_a (mn) = \\log_a m + \\log_a n', 'Laws of logarithms (from earlier classes) for $m, n > 0$.'],
          ['e^x,\\ \\log_e x = \\ln x', 'The natural base $e \\approx 2.718$, used throughout calculus.']
        ],
        ex: [
          { q: 'For $f(x) = 2^x$, find $f(-2)$, $f(0)$ and $f(3)$.',
            steps: ['$2^{-2} = \\dfrac{1}{4}$, $2^0 = 1$, $2^3 = 8$.'],
            ans: '$f(-2) = \\dfrac{1}{4}$, $f(0) = 1$, $f(3) = 8$.' },
          { q: 'Find $\\log_2 8$ and $\\log_{10} 0.01$.',
            steps: ['$2^3 = 8$, so $\\log_2 8 = 3$.', '$10^{-2} = 0.01$, so $\\log_{10} 0.01 = -2$.'],
            ans: '$3$ and $-2$.' },
          { q: 'Find the domain of $f(x) = \\log_{10}(x - 3)$.',
            steps: ['The input of a logarithm must be positive: $x - 3 > 0$.'],
            ans: '$(3, \\infty)$.' }
        ],
        rules: [
          ['$a^x > 0$ for every real $x$.', 'This holds for every allowed base; $a^x$ is never $0$ or negative.'],
          ['$\\log_a x$ needs $x > 0$.', 'A negative or zero input has no logarithm in real numbers, but the output can be any real number, including negatives.']
        ],
        hooks: [
          ['Exponent asks "what do I get?", log asks "what power?".', '$2^3 = 8$ and $\\log_2 8 = 3$ are the same fact read two ways.'],
          ['Both graphs pass through a 1.', '$a^0 = 1$ gives $(0, 1)$; $\\log_a 1 = 0$ gives $(1, 0)$.']
        ],
        mist: [
          'Allowing $x = 0$ in the domain of $\\log x$.',
          'Writing $\\log(m + n) = \\log m + \\log n$.',
          'Thinking $2^{-3}$ is negative. It is $\\dfrac{1}{8}$.'
        ],
        board: 'Sketch $2^x$ or $\\log_2 x$ from a table, state domain and range, and find simple values.',
        jee: 'Domains of functions with logarithms of quadratics or fractions, which become inequality problems.',
        sim: 'graphs'
      },
      {
        id: 'dom', icon: '🔍', name: 'Domain and range of real functions',
        idea: 'When a real function is given only by a formula, its domain is the largest set of real $x$ for which the formula gives a real number. Three checks do almost all the work: no zero in a denominator, no negative number under a square root, and no zero or negative number inside a logarithm. For the range, write $y = f(x)$, solve for $x$, and find which $y$ give an allowed $x$.',
        f: [
          ['\\dfrac{p(x)}{q(x)}: \\ q(x) \\ne 0', 'Remove the zeros of the denominator.'],
          ['\\sqrt{g(x)}: \\ g(x) \\ge 0', 'Even roots need a non-negative inside.'],
          ['\\dfrac{1}{\\sqrt{g(x)}}: \\ g(x) > 0', 'Root in a denominator: strictly positive.'],
          ['\\log g(x): \\ g(x) > 0', 'Logarithm needs a positive input.'],
          ['y = f(x) \\ \\Rightarrow\\ x = \\dots', 'For the range: solve for $x$ in terms of $y$ and see which $y$ give an $x$ in the domain.']
        ],
        ex: [
          { tag: 'Class 11 exam, 2 marks', q: 'Find the domain of $f(x) = \\dfrac{x^2 + 2x + 1}{x^2 - 8x + 12}$.',
            steps: ['A polynomial over a polynomial is defined except where the denominator is $0$.', '$x^2 - 8x + 12 = (x - 2)(x - 6) = 0$ at $x = 2$ and $x = 6$.'],
            ans: 'Domain $= \\mathbb{R} - \\{2, 6\\}$.' },
          { tag: 'Class 11 exam, 3 marks', q: 'Find the domain and range of $f(x) = \\sqrt{x - 1}$.',
            steps: ['Domain: $x - 1 \\ge 0$, so $x \\ge 1$: $[1, \\infty)$.', 'Range: a square root is never negative, so $f(x) \\ge 0$.', 'Every $y \\ge 0$ is reached: $\\sqrt{x - 1} = y$ gives $x = y^2 + 1 \\ge 1$, which is in the domain.'],
            ans: 'Domain $[1, \\infty)$, range $[0, \\infty)$.' },
          { q: 'Find the range of $f(x) = \\dfrac{1}{x - 5}$, $x \\ne 5$.',
            steps: ['Put $y = \\dfrac{1}{x - 5}$. Then $x - 5 = \\dfrac{1}{y}$, so $x = 5 + \\dfrac{1}{y}$.', 'This gives a real $x \\ne 5$ for every $y \\ne 0$, and $y = 0$ is never reached.'],
            ans: 'Range $= \\mathbb{R} - \\{0\\}$.' },
          { q: 'Find the domain and range of $f(x) = \\sqrt{9 - x^2}$.',
            steps: ['Domain: $9 - x^2 \\ge 0$, so $-3 \\le x \\le 3$.', 'On this domain $0 \\le 9 - x^2 \\le 9$, so $0 \\le f(x) \\le 3$.', 'Both ends are reached: $f(\\pm 3) = 0$ and $f(0) = 3$.'],
            ans: 'Domain $[-3, 3]$, range $[0, 3]$.' }
        ],
        rules: [
          ['Collect every condition and take their overlap.', 'With $\\dfrac{\\sqrt{x - 1}}{x - 3}$ you need $x \\ge 1$ and $x \\ne 3$: $[1, 3) \\cup (3, \\infty)$.'],
          ['$\\ge$ under a root, $>$ under a root in a denominator.', 'The difference is whether the end point, where the inside is $0$, is allowed.'],
          ['Range from the graph or by solving for $x$.', 'For $x^2 + c$ type functions the smallest value is easier: $x^2 + 2 \\ge 2$ gives range $[2, \\infty)$.']
        ],
        hooks: [
          ['Three villains: zero below, negative under a root, non-positive in a log.', 'Hunt each one in the formula, then write what is left as intervals.'],
          ['The range is the shadow on the $y$-axis.', 'Shine light from the side: the shadow of the graph on the $y$-axis is the range.']
        ],
        mist: [
          'Writing $x > 1$ instead of $x \\ge 1$ for $\\sqrt{x - 1}$.',
          'Simplifying first and losing a restriction.',
          'Giving the codomain $\\mathbb{R}$ as the range.'
        ],
        board: 'Find the domain, or domain and range, of rational and square-root functions (2 to 3 marks). Write answers as intervals or as $\\mathbb{R}$ minus a set.',
        jee: 'Domains combining roots, logarithms, $[x]$ and $|x|$, such as $\\sqrt{\\log(x^2 - 3x + 3)}$, and ranges of rational functions using the discriminant.',
        sim: 'domain'
      },
      {
        id: 'alg', icon: '➗', name: 'Algebra of real functions',
        idea: 'Real functions can be added, subtracted, multiplied and divided point by point: $(f + g)(x) = f(x) + g(x)$, and so on. The new function is defined only where both $f$ and $g$ are defined; for $\\dfrac{f}{g}$ we must also remove the points where $g(x) = 0$. Composition, $f(g(x))$, is assessed only formatively in CBSE 2025-26 and appears here as a JEE extension.',
        f: [
          ['(f \\pm g)(x) = f(x) \\pm g(x)', 'Domain $D_f \\cap D_g$.'],
          ['(fg)(x) = f(x)\\,g(x)', 'Domain $D_f \\cap D_g$.'],
          ['(\\alpha f)(x) = \\alpha f(x)', 'Multiplication by a real number $\\alpha$; domain $D_f$.'],
          ['\\left(\\dfrac{f}{g}\\right)(x) = \\dfrac{f(x)}{g(x)}', 'Domain $D_f \\cap D_g$ minus the zeros of $g$.'],
          ['(f \\circ g)(x) = f(g(x))', 'JEE: composition. Apply $g$ first, then $f$.']
        ],
        ex: [
          { tag: 'Class 11 exam, 3 marks', q: 'Let $f(x) = x^2$ and $g(x) = 2x + 1$ on $\\mathbb{R}$. Find $f + g$, $f - g$, $fg$ and $\\dfrac{f}{g}$.',
            steps: ['$(f + g)(x) = x^2 + 2x + 1$.', '$(f - g)(x) = x^2 - (2x + 1) = x^2 - 2x - 1$.', '$(fg)(x) = x^2(2x + 1) = 2x^3 + x^2$.', '$\\left(\\dfrac{f}{g}\\right)(x) = \\dfrac{x^2}{2x + 1}$, defined when $2x + 1 \\ne 0$, that is $x \\ne -\\dfrac{1}{2}$.'],
            ans: 'The first three have domain $\\mathbb{R}$; $\\dfrac{f}{g}$ has domain $\\mathbb{R} - \\left\\{-\\dfrac{1}{2}\\right\\}$.' },
          { q: 'Let $f(x) = \\sqrt{x}$ and $g(x) = x$. Find $f + g$, $f - g$, $fg$ and $\\dfrac{f}{g}$ with their domains.',
            steps: ['$D_f = [0, \\infty)$, $D_g = \\mathbb{R}$, so $D_f \\cap D_g = [0, \\infty)$.', '$(f + g)(x) = \\sqrt{x} + x$, $(f - g)(x) = \\sqrt{x} - x$, $(fg)(x) = x\\sqrt{x}$, all on $[0, \\infty)$.', '$\\left(\\dfrac{f}{g}\\right)(x) = \\dfrac{\\sqrt{x}}{x}$; remove $x = 0$ where $g = 0$.'],
            ans: '$\\dfrac{f}{g}(x) = \\dfrac{1}{\\sqrt{x}}$ on $(0, \\infty)$; the others on $[0, \\infty)$.' },
          { tag: 'JEE', q: 'For $f(x) = x^2$ and $g(x) = x + 1$, find $(f \\circ g)(x)$ and $(g \\circ f)(x)$.',
            steps: ['$(f \\circ g)(x) = f(x + 1) = (x + 1)^2$.', '$(g \\circ f)(x) = g(x^2) = x^2 + 1$.'],
            ans: '$(x + 1)^2$ and $x^2 + 1$: different, so the order matters.' }
        ],
        rules: [
          ['Domain of a combination: overlap of the domains.', 'For a quotient also remove the zeros of the denominator function, even if the expression simplifies.'],
          ['$f - g$ needs brackets.', '$f(x) - g(x)$ with $g(x) = 2x + 1$ is $x^2 - 2x - 1$, not $x^2 - 2x + 1$.'],
          ['$fg$ is a product, not a composition.', '$(fg)(x) = f(x)g(x)$; $f(g(x))$ is different (JEE).']
        ],
        hooks: [
          ['Point by point.', 'At each $x$, look up $f(x)$ and $g(x)$, then do the arithmetic.'],
          ['Inside first.', 'For $f(g(x))$ work out $g(x)$ first, like opening the inner box before the outer one.']
        ],
        mist: [
          'Dropping brackets in $f - g$.',
          'Stating the domain of $\\dfrac{f}{g}$ without removing the zeros of $g$.',
          'Simplifying $\\dfrac{\\sqrt{x}}{x}$ and then allowing $x = 0$.'
        ],
        board: 'Given two real functions, find $f + g$, $f - g$, $fg$, $\\dfrac{f}{g}$ and sometimes $\\alpha f$, with domains (2 to 3 marks).',
        jee: 'Domains of sums and quotients of root and log functions, and compositions such as $f(f(x))$, which return in Class 12 Chapter 1.',
        sim: 'algebra'
      }
    ],
    SIMS: [
      { id: 'cart', icon: '🧩', title: 'Cartesian product grid', desc: 'Change the sizes of $A$ and $B$, compare $A \\times B$ with $B \\times A$, and count the relations.' },
      { id: 'relmap', icon: '🔗', title: 'Relation arrow diagram', desc: 'Pick a rule, shrink or grow the codomain, and see domain, range and whether the relation is a function.' },
      { id: 'vline', icon: '📏', title: 'Vertical line test', desc: 'Slide a vertical line across six graphs and count where it meets each one.' },
      { id: 'graphs', icon: '📈', title: 'Standard functions gallery', desc: 'Graph nine real functions, feed in any input and see the value worked out, with domain and range.' },
      { id: 'domain', icon: '🔍', title: 'Domain finder', desc: 'See the domain shaded on the number line and test values inside and outside it.' },
      { id: 'algebra', icon: '➗', title: 'Algebra of functions', desc: 'Add, subtract, multiply and divide two functions, and watch the domain of the quotient lose points.' }
    ],
    S: { cp: 2, cq: 3, co: 'AB', rf: 'sq', rm: 10, vc: 'side', vk: 1, gf: 'gif', gx: -2.3, gc: 2, gb: 2, df: 'r2', dx: 2, ap: 'p1', ao: 'div', ax: 1 },
    SIM: SIM,
    sheet: [
      { title: 'Standard real functions', head: ['Function', 'Rule', 'Domain', 'Range'],
        rows: [
          ['Identity', '$f(x) = x$', '$\\mathbb{R}$', '$\\mathbb{R}$'],
          ['Constant', '$f(x) = c$', '$\\mathbb{R}$', '$\\{c\\}$'],
          ['Square', '$f(x) = x^2$', '$\\mathbb{R}$', '$[0, \\infty)$'],
          ['Cube', '$f(x) = x^3$', '$\\mathbb{R}$', '$\\mathbb{R}$'],
          ['Reciprocal', '$f(x) = \\dfrac{1}{x}$', '$\\mathbb{R} - \\{0\\}$', '$\\mathbb{R} - \\{0\\}$'],
          ['Square root', '$f(x) = \\sqrt{x}$', '$[0, \\infty)$', '$[0, \\infty)$'],
          ['Modulus', '$f(x) = |x|$', '$\\mathbb{R}$', '$[0, \\infty)$'],
          ['Signum', '$f(x) = \\operatorname{sgn} x$', '$\\mathbb{R}$', '$\\{-1, 0, 1\\}$'],
          ['Greatest integer', '$f(x) = [x]$', '$\\mathbb{R}$', '$\\mathbb{Z}$'],
          ['Exponential', '$f(x) = a^x$', '$\\mathbb{R}$', '$(0, \\infty)$'],
          ['Logarithmic', '$f(x) = \\log_a x$', '$(0, \\infty)$', '$\\mathbb{R}$']
        ], note: 'For $a^x$ and $\\log_a x$ the base satisfies $a > 0$, $a \\ne 1$.' },
      { title: 'Counting with finite sets', head: ['Quantity', 'Formula', 'Example: $n(A) = 2$, $n(B) = 3$'],
        rows: [
          ['Elements of $A \\times B$', '$pq$', '$6$'],
          ['Elements of $A \\times A \\times A$', '$p^3$', '$8$'],
          ['Relations from $A$ to $B$', '$2^{pq}$', '$2^6 = 64$'],
          ['Functions from $A$ to $B$ (JEE)', '$q^p$', '$3^2 = 9$']
        ], note: 'Each element of $A$ picks one of $q$ images, which gives $q^p$ functions.' },
      { title: 'Values that catch students out', head: ['Expression', 'Value', 'Why'],
        rows: [
          ['$[-2.3]$', '$-3$', '$-3 \\le -2.3 < -2$'],
          ['$[5]$', '$5$', 'an integer is its own greatest integer'],
          ['$\\operatorname{sgn} 0$', '$0$', 'defined separately'],
          ['$|{-7}|$', '$7$', '$|x| = -x$ for $x < 0$'],
          ['$2^{-3}$', '$\\dfrac{1}{8}$', 'a negative power is a reciprocal'],
          ['$\\log_{10} 1$', '$0$', '$10^0 = 1$']
        ] }
    ],
    exam: {
      lead: 'A chapter of definitions and graphs: marks come from correct lists of pairs, a clear reason for "function or not", domains written as intervals, and neat graphs with open and closed dots in the right places.',
      memory: [
        'Equality of ordered pairs, the definition of $A \\times B$ and $n(A \\times B) = pq$.',
        'Relation, domain, range, codomain; the number of relations $2^{pq}$.',
        'The definition of a function: every element of the domain has exactly one image.',
        'Rules, domains, ranges and graphs of the identity, constant, polynomial, rational, modulus, signum, greatest integer, exponential and logarithmic functions.',
        'The three domain checks: denominators, even roots, logarithms.',
        'The definitions of $f + g$, $f - g$, $fg$, $\\alpha f$ and $\\dfrac{f}{g}$ with their domains.'
      ],
      board: [
        'Write relations and products in roster form with every pair in round brackets inside one pair of braces.',
        'When you say a relation is not a function, name the element with two images or none.',
        'Give domains as intervals or as $\\mathbb{R}$ minus a set, and show the factorisation or inequality that gave them.',
        'For graphs of $[x]$ and $\\operatorname{sgn} x$, draw filled and hollow dots carefully: they carry marks.',
        'In $f - g$, put $g(x)$ in brackets before simplifying.',
        'For $\\dfrac{f}{g}$, write the excluded points in a separate line before simplifying.'
      ],
      jee: [
        'For domains, list all conditions, solve each as an inequality, and intersect on a number line.',
        'For ranges of rational functions, write $y = f(x)$ as a quadratic in $x$ and use discriminant $\\ge 0$.',
        'In $[x]$ problems, write $x = n + t$ with $n = [x]$ and $0 \\le t < 1$.',
        'Count functions from $A$ to $B$ as $q^p$ and relations as $2^{pq}$; check which one is asked.',
        'Sketch the graph whenever a modulus or greatest integer is involved.'
      ],
      plan: [
        ['Day 1', 'Topics 1 and 2. Use the product grid and arrow diagram labs, then list three products and three relations by hand.'],
        ['Day 2', 'Topic 3 and the vertical line test lab. Decide "function or not" for ten sets of pairs and graphs, with a reason each time.'],
        ['Day 3', 'Topics 4 to 6. Draw every standard graph from memory and check it in the gallery lab, especially $[x]$ at negative inputs.'],
        ['Day 4', 'Topics 7 and 8. Find ten domains with the domain finder, then do sums, products and quotients of functions with domains.']
      ]
    }
  });
})();
