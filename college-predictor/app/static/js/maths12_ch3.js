/* Maths Studio (Class 12): Chapter 3, Matrices. Content and labs for the shared engine maths12_core.js. */
(function () {
  'use strict';
  var H = window.M12H, S = H.S, LAB = {};
  var NAVY = '#0e3a8a', OR = '#ff6b0a', INK = '#14213d', GREY = '#5b6785', GREEN = '#1f8b5c', RED = '#c23a3a', VIO = '#6d28d9';
  /* a number as TeX: whole numbers as they are, others to 2 places */
  function tn(x) { var v = +(+x).toFixed(2); if (v === 0) v = 0; return String(v); }
  function tm(M, br) { return H.matrix(M.map(function (r) { return r.map(tn); }), br); }
  /* half of n as TeX: an exact fraction when n is a whole number */
  function half(n) { return Math.round(n) === n ? H.frac(n, 2) : tn(n / 2); }
  function mul(A, B) { var i, j, k, R = []; for (i = 0; i < A.length; i++) { R.push([]); for (j = 0; j < B[0].length; j++) { var s = 0; for (k = 0; k < B.length; k++) s += A[i][k] * B[k][j]; R[i].push(s); } } return R; }
  function same(A, B) { var i, j; if (A.length !== B.length || A[0].length !== B[0].length) return false; for (i = 0; i < A.length; i++) for (j = 0; j < A[0].length; j++) if (Math.abs(A[i][j] - B[i][j]) > 1e-9) return false; return true; }
  /* grid(g, M, x, y, cs, o): a matrix drawn as cells with square brackets. M holds text or numbers. o: {hr, hc, cell:[i,j], col, name} */
  function grid(g, M, x, y, cs, o) {
    o = o || {}; var m = M.length, n = M[0].length, i, j, w = n * cs, h = m * cs, col = o.col || NAVY;
    for (i = 0; i < m; i++) for (j = 0; j < n; j++) {
      var hit = (o.hr === i) || (o.hc === j) || (o.cell && o.cell[0] === i && o.cell[1] === j);
      if (hit) { g.fillStyle = o.fill || 'rgba(255,107,10,.22)'; g.fillRect(x + j * cs + 2, y + i * cs + 2, cs - 4, cs - 4); }
      var v = M[i][j], s = typeof v === 'number' ? H.fx(v, 2) : String(v);
      H.lab(g, s, x + j * cs + cs / 2, y + i * cs + cs / 2 + 4, hit ? INK : col, 'center', (s.length > 5 ? '10px' : s.length > 3 ? '11px' : 'bold 13px') + ' sans-serif');
    }
    H.line(g, x, y, x, y + h, INK, 1.6); H.line(g, x, y, x + 6, y, INK, 1.6); H.line(g, x, y + h, x + 6, y + h, INK, 1.6);
    H.line(g, x + w, y, x + w, y + h, INK, 1.6); H.line(g, x + w, y, x + w - 6, y, INK, 1.6); H.line(g, x + w, y + h, x + w - 6, y + h, INK, 1.6);
    if (o.name) H.lab(g, o.name, x + w / 2, y - 8, GREY, 'center', 'bold 12px sans-serif');
    return w;
  }
  /* ---- lab 1: build a matrix from a rule ---- */
  var RULES = {
    a: { t: '\\dfrac{(i + j)^2}{2}', e: function (i, j) { return [(i + j) * (i + j), 2]; }, w: function (i, j) { return '\\dfrac{(' + i + ' + ' + j + ')^2}{2} = \\dfrac{' + (i + j) * (i + j) + '}{2}'; } },
    b: { t: '|i - j|', e: function (i, j) { return [Math.abs(i - j), 1]; }, w: function (i, j) { return '|' + i + ' - ' + j + '| = |' + (i - j) + '|'; } },
    c: { t: 'i - 2j', e: function (i, j) { return [i - 2 * j, 1]; }, w: function (i, j) { return i + ' - 2(' + j + ') = ' + i + ' - ' + 2 * j; } },
    d: { t: '\\dfrac{i}{j}', e: function (i, j) { return [i, j]; }, w: function (i, j) { return '\\dfrac{' + i + '}{' + j + '}'; } }
  };
  function ftxt(n, d) { var a = Math.abs(n), b = d, t; while (b) { t = a % b; a = b; b = t; } a = a || 1; n /= a; d /= a; return d === 1 ? H.fx(n, 0) : (n < 0 ? '−' : '') + Math.abs(n) + '/' + d; }
  function clampInt(v, lo, hi) { v = Math.round(+v); if (!isFinite(v)) v = lo; return Math.max(lo, Math.min(hi, v)); }
  LAB.build = {
    html: function () {
      return '<div class="oc-ctl">' + H.pills('br', [['a', '$a_{ij} = \\frac{(i+j)^2}{2}$'], ['b', '$a_{ij} = |i - j|$'], ['c', '$a_{ij} = i - 2j$'], ['d', '$a_{ij} = \\frac{i}{j}$']]) + '</div>' +
        H.slider('bm', 'rows $m$', 1, 4, 1) + H.slider('bn', 'columns $n$', 1, 4, 1) + H.slider('bi', 'show entry in row $i$', 1, 4, 1) + H.slider('bj', 'and column $j$', 1, 4, 1) +
        H.canvas('build-cv', 230) + '<div class="oc-out" id="build-out"></div>';
    },
    update: function () {
      var R = RULES[S.br] || RULES.a, m = clampInt(S.bm, 1, 4), n = clampInt(S.bn, 1, 4), si = Math.min(clampInt(S.bi, 1, 4), m), sj = Math.min(clampInt(S.bj, 1, 4), n), i, j, E = [], Tx = [], Tt = [];
      for (i = 1; i <= m; i++) { E.push([]); Tx.push([]); Tt.push([]); for (j = 1; j <= n; j++) { var e = R.e(i, j); E[i - 1].push(e[0] / e[1]); Tx[i - 1].push(H.frac(e[0], e[1]).replace('dfrac', 'frac')); Tt[i - 1].push(ftxt(e[0], e[1])); } }
      var C = H.ctx2d('build-cv');
      if (C) {
        var g = C.g, cs = Math.max(22, Math.min(46, (C.w - 70) / n, (C.h - 56) / m)), x0 = Math.max(44, (C.w - n * cs) / 2), y0 = Math.max(36, (C.h - m * cs) / 2 + 8);
        grid(g, Tt, x0, y0, cs, { cell: [si - 1, sj - 1] });
        for (j = 0; j < n; j++) H.lab(g, 'j = ' + (j + 1), x0 + j * cs + cs / 2, y0 - 10, j === sj - 1 ? OR : GREY, 'center', '11px sans-serif');
        for (i = 0; i < m; i++) H.lab(g, 'i = ' + (i + 1), x0 - 8, y0 + i * cs + cs / 2 + 4, i === si - 1 ? OR : GREY, 'right', '11px sans-serif');
        H.labIn(g, 'order ' + m + ' × ' + n + ', ' + m * n + ' element' + (m * n === 1 ? '' : 's'), C.w / 2, C.h - 8, INK, 'center', 'bold 12px sans-serif', C.w);
      }
      var se = R.e(si, sj), kind = [], sym = m === n, skew = m === n;
      if (m === 1) kind.push('a row matrix'); if (n === 1) kind.push('a column matrix'); if (m === n) kind.push('a square matrix of order ' + m);
      for (i = 0; i < m && m === n; i++) for (j = 0; j < n; j++) { if (Math.abs(E[i][j] - E[j][i]) > 1e-9) sym = false; if (Math.abs(E[i][j] + E[j][i]) > 1e-9) skew = false; }
      var out = '<b>Entry in row ' + si + ', column ' + sj + '.</b> Put $i = ' + si + '$, $j = ' + sj + '$ in the rule:<br>';
      out = H.rich(out) + H.tex('a_{' + si + sj + '} = ' + R.w(si, sj) + ' = ' + H.frac(se[0], se[1])) + '<br><br>' +
        H.rich('<b>All ' + m * n + ' entries</b>, row by row:') + '<br>' + H.tex('A = ' + H.matrix(Tx)) + '<br><br>' +
        H.rich('$A$ has order $' + m + ' \\times ' + n + '$' + (kind.length ? ' and is ' + kind.join(' and ') : ' and is a rectangular matrix') + '.' +
          (m === n && m > 1 ? (sym ? ' Here $a_{ij} = a_{ji}$ for every pair, so $A$ is symmetric.' : skew ? ' Here $a_{ij} = -a_{ji}$, so $A$ is skew-symmetric.' : ' It is neither symmetric nor skew-symmetric: compare $a_{12} = ' + Tx[0][1] + '$ with $a_{21} = ' + Tx[1][0] + '$.') : ''));
      var o = H.$('#build-out'); if (o) o.innerHTML = out;
    }
  };
  /* ---- lab 2: multiplication step by step ---- */
  function mAB() {
    var a = [], b = [], k; for (k = 0; k < 6; k++) { a.push(isFinite(+S['a' + k]) ? +S['a' + k] : 0); b.push(isFinite(+S['b' + k]) ? +S['b' + k] : 0); }
    if (S.mm === 22) return { A: [[a[0], a[1]], [a[2], a[3]]], B: [[b[0], b[1]], [b[2], b[3]]] };
    return { A: [[a[0], a[1], a[2]], [a[3], a[4], a[5]]], B: [[b[0], b[1]], [b[2], b[3]], [b[4], b[5]]] };
  }
  function setAB(a, b) { var k; S.mm = 22; for (k = 0; k < 4; k++) { S['a' + k] = a[k]; S['b' + k] = b[k]; } }
  LAB.mult = {
    html: function () {
      var two = S.mm === 22, na = two ? 4 : 6, k, ha = '', hb = '', ca = two ? 2 : 3, cb = 2;
      for (k = 0; k < na; k++) { ha += H.num('a' + k, '$a_{' + (Math.floor(k / ca) + 1) + (k % ca + 1) + '}$', -9, 9, 1); if (k % ca === ca - 1) ha += '<br>'; }
      for (k = 0; k < na; k++) { hb += H.num('b' + k, '$b_{' + (Math.floor(k / cb) + 1) + (k % cb + 1) + '}$', -9, 9, 1); if (k % cb === cb - 1) hb += '<br>'; }
      return '<div class="oc-ctl">' + H.pills('mm', [[22, '$2 \\times 2$ times $2 \\times 2$'], [23, '$2 \\times 3$ times $3 \\times 2$']]) + '</div>' +
        '<div class="oc-ctl">' + H.btn('zero', 'Preset: product is $O$') + H.btn('comm', 'Preset: $AB = BA$') + H.btn('swap', 'Preset: $AB \\ne BA$') + '</div>' +
        '<div style="margin:6px 0"><b>A</b><br>' + ha + '<b>B</b><br>' + hb + '</div>' +
        '<div class="oc-ctl">' + H.rich('Entry of $AB$: ') + H.pills('me', [[11, 'row 1, col 1'], [12, 'row 1, col 2'], [21, 'row 2, col 1'], [22, 'row 2, col 2']]) + '</div>' +
        H.canvas('mult-cv', 190) + '<div class="oc-out" id="mult-out"></div>';
    },
    act: function (name) {
      if (name === 'zero') setAB([1, 1, 2, 2], [1, -1, -1, 1]);
      if (name === 'comm') setAB([1, 2, 2, 1], [3, 1, 1, 3]);
      if (name === 'swap') setAB([1, 2, 3, 4], [0, 1, 1, 0]);
    },
    update: function () {
      var M = mAB(), A = M.A, B = M.B, P = mul(A, B), Q = mul(B, A), r = S.me === 21 || S.me === 22 ? 1 : 0, c = S.me === 12 || S.me === 22 ? 1 : 0, k, n = B.length;
      var C = H.ctx2d('mult-cv');
      if (C) {
        var g = C.g, cols = A[0].length + B[0].length + 2, gap = 24, cs = Math.max(26, Math.min(46, (C.w - 16 - 2 * gap) / cols, (C.h - 50) / 3));
        var tot = cols * cs + 2 * gap, x = Math.max(8, (C.w - tot) / 2), yA = (C.h - 2 * cs) / 2 + 8, yB = (C.h - B.length * cs) / 2 + 8;
        x += grid(g, A, x, yA, cs, { hr: r, name: 'A' }); H.lab(g, '×', x + gap / 2, C.h / 2 + 12, INK, 'center', 'bold 15px sans-serif'); x += gap;
        x += grid(g, B, x, yB, cs, { hc: c, name: 'B', fill: 'rgba(14,58,138,.16)' }); H.lab(g, '=', x + gap / 2, C.h / 2 + 12, INK, 'center', 'bold 15px sans-serif'); x += gap;
        grid(g, P, x, yA, cs, { cell: [r, c], name: 'AB', fill: 'rgba(31,139,92,.25)', col: GREEN });
        H.labIn(g, 'row ' + (r + 1) + ' of A  ×  column ' + (c + 1) + ' of B', C.w / 2, C.h - 6, GREY, 'center', '11px sans-serif', C.w);
      }
      var terms = []; for (k = 0; k < n; k++) terms.push('(' + tn(A[r][k]) + ')(' + tn(B[k][c]) + ')');
      var sym = []; for (k = 0; k < n; k++) sym.push('a_{' + (r + 1) + (k + 1) + '}b_{' + (k + 1) + (c + 1) + '}');
      var two = S.mm === 22, eq = two && same(P, Q), zero = same(P, P.map(function (row) { return row.map(function () { return 0; }); }));
      var out = H.rich('<b>Orders.</b> $A$ is $2 \\times ' + n + '$ and $B$ is $' + n + ' \\times 2$. The inner numbers match, so $AB$ exists and is $2 \\times 2$.') + '<br><br>' +
        H.rich('<b>Entry in row ' + (r + 1) + ', column ' + (c + 1) + ' of $AB$:</b>') + '<br>' + H.tex('c_{' + (r + 1) + (c + 1) + '} = ' + sym.join(' + ')) + '<br>' +
        H.tex('= ' + terms.join(' + ') + ' = ' + tn(P[r][c])) + '<br><br>' + H.tex('AB = ' + tm(P)) + '<br><br>' + H.tex('BA = ' + tm(Q)) + '<br><br>';
      if (!two) out += H.rich('$BA$ is $3 \\times 2$ times $2 \\times 3$, a $3 \\times 3$ matrix. $AB$ is $2 \\times 2$, so $AB \\ne BA$: they do not even have the same order.');
      else out += H.rich(eq ? 'Here $AB = BA$. These two matrices commute, which is the exception and not the rule.' : 'Here $AB \\ne BA$. Matrix multiplication is not commutative.');
      if (zero && !same(A, [[0, 0], [0, 0]]) && two && !same(B, [[0, 0], [0, 0]])) out += '<br>' + H.rich('<b>Zero product.</b> $AB = O$ although $A \\ne O$ and $B \\ne O$. So $AB = O$ does not mean that one factor is zero.');
      var o = H.$('#mult-out'); if (o) o.innerHTML = out;
    }
  };
  /* ---- lab 3: can they be multiplied? ---- */
  LAB.order = {
    html: function () {
      return H.slider('om', 'rows of $A$: $m$', 1, 5, 1) + H.slider('on', 'columns of $A$: $n$', 1, 5, 1) + H.slider('op', 'rows of $B$: $p$', 1, 5, 1) + H.slider('oq', 'columns of $B$: $q$', 1, 5, 1) +
        H.canvas('order-cv', 210) + '<div class="oc-out" id="order-out"></div>';
    },
    update: function () {
      var m = clampInt(S.om, 1, 5), n = clampInt(S.on, 1, 5), p = clampInt(S.op, 1, 5), q = clampInt(S.oq, 1, 5), ab = n === p, ba = q === m;
      var C = H.ctx2d('order-cv');
      if (C) {
        var g = C.g, gap = 30, wc = ab ? q : 2, u = Math.max(8, Math.min(26, (C.w - 24 - 2 * gap) / (n + q + wc), (C.h - 78) / 5)), mid = (C.h - 30) / 2 + 14;
        var tot = (n + q + wc) * u + 2 * gap, x = Math.max(10, (C.w - tot) / 2), i;
        var box = function (x, rows, cols, col, name, fill) {
          var y = mid - rows * u / 2; g.fillStyle = fill; g.fillRect(x, y, cols * u, rows * u); g.strokeStyle = col; g.lineWidth = 2; g.strokeRect(x, y, cols * u, rows * u);
          for (i = 1; i < rows; i++) H.line(g, x, y + i * u, x + cols * u, y + i * u, col, 0.5); for (i = 1; i < cols; i++) H.line(g, x + i * u, y, x + i * u, y + rows * u, col, 0.5);
          H.lab(g, name, x + cols * u / 2, y - 7, col, 'center', 'bold 12px sans-serif');
        };
        box(x, m, n, NAVY, 'A: ' + m + ' × ' + n, 'rgba(14,58,138,.10)'); x += n * u; H.lab(g, '×', x + gap / 2, mid + 5, INK, 'center', 'bold 15px sans-serif'); x += gap;
        box(x, p, q, OR, 'B: ' + p + ' × ' + q, 'rgba(255,107,10,.12)'); x += q * u; H.lab(g, '=', x + gap / 2, mid + 5, INK, 'center', 'bold 15px sans-serif'); x += gap;
        if (ab) box(x, m, q, GREEN, 'AB: ' + m + ' × ' + q, 'rgba(31,139,92,.14)');
        else { H.lab(g, 'not', x + u, mid - 2, RED, 'center', 'bold 13px sans-serif'); H.lab(g, 'defined', x + u, mid + 14, RED, 'center', 'bold 13px sans-serif'); }
        H.labIn(g, 'columns of A = ' + n + (ab ? '  =  ' : '  ≠  ') + 'rows of B = ' + p, C.w / 2, C.h - 8, ab ? GREEN : RED, 'center', 'bold 12px sans-serif', C.w);
      }
      var out = H.rich('<b>Product $AB$.</b> Write the orders side by side and compare the inner numbers:') + '<br>' +
        H.tex('(' + m + ' \\times ' + n + ')(' + p + ' \\times ' + q + '): \\quad ' + n + (ab ? ' = ' : ' \\ne ') + p) + '<br>' +
        H.rich(ab ? 'Columns of $A$ = rows of $B$, so $AB$ is defined. Its order is the outer numbers: $' + m + ' \\times ' + q + '$.' : 'Columns of $A$ and rows of $B$ differ, so $AB$ is not defined.') + '<br><br>' +
        H.rich('<b>Product $BA$.</b>') + '<br>' + H.tex('(' + p + ' \\times ' + q + ')(' + m + ' \\times ' + n + '): \\quad ' + q + (ba ? ' = ' : ' \\ne ') + m) + '<br>' +
        H.rich(ba ? 'So $BA$ is defined and its order is $' + p + ' \\times ' + n + '$.' : 'So $BA$ is not defined.') + '<br><br>';
      if (ab && ba) out += H.rich(m === n ? 'Both products exist and both are square of order ' + m + '. They can be compared, and in general $AB \\ne BA$.' : 'Both products exist, but $AB$ is $' + m + ' \\times ' + q + '$ and $BA$ is $' + p + ' \\times ' + n + '$. Their orders differ, so $AB \\ne BA$.');
      else if (ab || ba) out += H.rich('Only one of the two products exists. This alone shows that the order of the factors matters.');
      else out += H.rich('Neither product exists for these orders.');
      out += '<br>' + H.rich('<b>Sum.</b> $A + B$ is ' + (m === p && n === q ? 'defined, because both matrices have the order $' + m + ' \\times ' + n + '$.' : 'not defined, because the orders are different.'));
      var o = H.$('#order-out'); if (o) o.innerHTML = out;
    }
  };
  /* ---- lab 4: symmetric + skew-symmetric splitter ---- */
  function sA() { var n = S.sn === 2 ? 2 : 3, i, j, A = []; for (i = 0; i < n; i++) { A.push([]); for (j = 0; j < n; j++) { var v = +S['s' + (i * 3 + j)]; A[i].push(isFinite(v) ? v : 0); } } return A; }
  function setS(a) { var k; for (k = 0; k < 9; k++) S['s' + k] = a[k]; }
  LAB.split = {
    html: function () {
      var n = S.sn === 2 ? 2 : 3, i, j, h = '';
      for (i = 0; i < n; i++) { for (j = 0; j < n; j++) h += H.num('s' + (i * 3 + j), '$a_{' + (i + 1) + (j + 1) + '}$', -9, 9, 1); h += '<br>'; }
      return '<div class="oc-ctl">' + H.pills('sn', [[2, '$2 \\times 2$'], [3, '$3 \\times 3$']]) + '</div>' +
        '<div class="oc-ctl">' + H.btn('ex', 'Preset: worked example') + H.btn('sym', 'Preset: symmetric') + H.btn('skew', 'Preset: skew-symmetric') + '</div>' +
        '<div style="margin:6px 0">' + h + '</div>' + H.canvas('split-cv', 190) + '<div class="oc-out" id="split-out"></div>';
    },
    act: function (name) {
      if (name === 'ex') setS([2, 4, -6, 7, 3, 5, 1, -2, 4]);
      if (name === 'sym') setS([1, 5, -2, 5, 3, 4, -2, 4, 6]);
      if (name === 'skew') setS([0, 3, -4, -3, 0, 5, 4, -5, 0]);
    },
    update: function () {
      var A = sA(), n = A.length, i, j, T = [], U = [], V = [], P = [], Q = [], Pt = [], Qt = [], isS = true, isK = true;
      for (i = 0; i < n; i++) { T.push([]); U.push([]); V.push([]); P.push([]); Q.push([]); Pt.push([]); Qt.push([]);
        for (j = 0; j < n; j++) { var s = A[i][j] + A[j][i], d = A[i][j] - A[j][i]; T[i].push(A[j][i]); U[i].push(s); V[i].push(d); P[i].push(s / 2); Q[i].push(d / 2);
          Pt[i].push(half(s).replace('dfrac', 'frac')); Qt[i].push(half(d).replace('dfrac', 'frac')); if (Math.abs(d) > 1e-9) isS = false; if (Math.abs(s) > 1e-9) isK = false; } }
      var C = H.ctx2d('split-cv');
      if (C) {
        var g = C.g, gap = 22, cs = Math.max(22, Math.min(46, (C.w - 16 - 2 * gap) / (3 * n), (C.h - 56) / n)), tot = 3 * n * cs + 2 * gap, x = Math.max(8, (C.w - tot) / 2), y = (C.h - n * cs) / 2 + 4;
        x += grid(g, A, x, y, cs, { name: 'A' }); H.lab(g, '=', x + gap / 2, C.h / 2 + 9, INK, 'center', 'bold 15px sans-serif'); x += gap;
        x += grid(g, P, x, y, cs, { name: 'P (symmetric)', col: GREEN }); H.lab(g, '+', x + gap / 2, C.h / 2 + 9, INK, 'center', 'bold 15px sans-serif'); x += gap;
        grid(g, Q, x, y, cs, { name: 'Q (skew)', col: VIO });
        H.labIn(g, 'P mirrors across the diagonal, Q mirrors with the sign changed', C.w / 2, C.h - 6, GREY, 'center', '11px sans-serif', C.w);
      }
      var out = H.rich('<b>Step 1.</b> Write the transpose (rows become columns):') + '<br>' + H.tex('A^T = ' + tm(T)) + '<br><br>' +
        H.rich('<b>Step 2.</b> Symmetric part:') + '<br>' + H.tex('A + A^T = ' + tm(U)) + '<br>' + H.tex('P = \\dfrac{1}{2}(A + A^T) = ' + H.matrix(Pt).replace(/ \\ /g, " \\[3pt] ")) + '<br><br>' +
        H.rich('<b>Step 3.</b> Skew-symmetric part:') + '<br>' + H.tex('A - A^T = ' + tm(V)) + '<br>' + H.tex('Q = \\dfrac{1}{2}(A - A^T) = ' + H.matrix(Qt).replace(/ \\ /g, " \\[3pt] ")) + '<br><br>' +
        H.rich('<b>Step 4.</b> Check: $P^T = P$, $Q^T = -Q$ (its diagonal is all zeros), and entry by entry $P + Q = A$. For example ') +
        H.tex('p_{12} + q_{12} = ' + Pt[0][1] + ' + ' + (Q[0][1] < 0 ? '\\left(' + Qt[0][1] + '\\right)' : Qt[0][1]) + ' = ' + tn(A[0][1]) + ' = a_{12}') + '.';
      if (isS && isK) out += '<br>' + H.rich('$A$ is the zero matrix, the only matrix that is both symmetric and skew-symmetric.');
      else if (isS) out += '<br>' + H.rich('<b>Note.</b> $A$ is already symmetric, so $P = A$ and $Q = O$.');
      else if (isK) out += '<br>' + H.rich('<b>Note.</b> $A$ is already skew-symmetric, so $P = O$ and $Q = A$.');
      var o = H.$('#split-out'); if (o) o.innerHTML = out;
    }
  };
  /* ---- lab 5: a 2 x 2 matrix as a transformation of the unit square ---- */
  function t4(x) { var v = +(+x).toFixed(4); if (v === 0) v = 0; return String(v); }
  function setT(a, b, c, d) { S.ta = a; S.tb = b; S.tc = c; S.td = d; }
  function tv(k) { var v = +S[k]; return isFinite(v) ? v : 0; }
  LAB.transform = {
    html: function () {
      return '<div class="oc-ctl">' + H.btn('rot', 'Rotation 90°') + H.btn('refl', 'Reflection in the x-axis') + H.btn('shear', 'Shear') + H.btn('scale', 'Scaling by 2') + H.btn('flat', 'Collapse') + H.btn('id', 'Identity') + '</div>' +
        H.slider('ta', '$a$', -3, 3, 0.25) + H.slider('tb', '$b$', -3, 3, 0.25) + H.slider('tc', '$c$', -3, 3, 0.25) + H.slider('td', '$d$', -3, 3, 0.25) +
        '<div style="max-width:480px;margin:0 auto">' + H.canvas('transform-cv', 380) + '</div><div class="oc-out" id="transform-out"></div>';
    },
    act: function (name) {
      if (name === 'rot') setT(0, -1, 1, 0); if (name === 'refl') setT(1, 0, 0, -1); if (name === 'shear') setT(1, 1, 0, 1);
      if (name === 'scale') setT(2, 0, 0, 2); if (name === 'flat') setT(1, 2, 0.5, 1); if (name === 'id') setT(1, 0, 0, 1);
    },
    update: function () {
      var a = tv('ta'), b = tv('tb'), c = tv('tc'), d = tv('td'), det = a * d - b * c, flat = Math.abs(det) < 1e-9;
      var C = H.ctx2d('transform-cv');
      if (C) {
        var g = C.g, yr = 4.5, xr = Math.max(2.5, yr * (C.w - 46) / (C.h - 34)), ax = H.axes(C, { xmin: -xr, xmax: xr, ymin: -yr, ymax: yr, xl: 'x', yl: 'y' });
        var poly = function (pts, fill, stroke, dash) { var k; g.beginPath(); for (k = 0; k < pts.length; k++) { if (k) g.lineTo(ax.X(pts[k][0]), ax.Y(pts[k][1])); else g.moveTo(ax.X(pts[k][0]), ax.Y(pts[k][1])); } g.closePath(); g.fillStyle = fill; g.fill(); g.strokeStyle = stroke; g.lineWidth = 1.6; if (dash) g.setLineDash(dash); g.stroke(); g.setLineDash([]); };
        g.save(); g.beginPath(); g.rect(ax.l, ax.t, ax.r - ax.l, ax.b - ax.t); g.clip();
        poly([[0, 0], [a, c], [a + b, c + d], [b, d]], 'rgba(255,107,10,.22)', OR);
        poly([[0, 0], [1, 0], [1, 1], [0, 1]], 'rgba(91,103,133,.18)', GREY, [4, 3]);
        if (Math.abs(a) + Math.abs(c) > 1e-9) H.arrow(g, ax.X(0), ax.Y(0), ax.X(a), ax.Y(c), NAVY, 2.4);
        if (Math.abs(b) + Math.abs(d) > 1e-9) H.arrow(g, ax.X(0), ax.Y(0), ax.X(b), ax.Y(d), GREEN, 2.4);
        g.restore();
        H.labIn(g, 'grey: unit square (area 1)', ax.l + 6, ax.b - 22, GREY, 'left', '11px sans-serif', C.w);
        H.labIn(g, 'orange: its image, area ' + H.fx(Math.abs(det), 4), ax.l + 6, ax.b - 8, OR, 'left', 'bold 11px sans-serif', C.w);
        H.labIn(g, 'navy: image of (1, 0)', ax.r - 6, ax.t + 14, NAVY, 'right', '11px sans-serif', C.w);
        H.labIn(g, 'green: image of (0, 1)', ax.r - 6, ax.t + 28, GREEN, 'right', '11px sans-serif', C.w);
      }
      var col = function (p, q) { return '\\begin{bmatrix} ' + tn(p) + ' \\\\ ' + tn(q) + ' \\end{bmatrix}'; }, A = tm([[a, b], [c, d]]);
      var orth = Math.abs(a * a + b * b - 1) < 1e-9 && Math.abs(c * c + d * d - 1) < 1e-9 && Math.abs(a * c + b * d) < 1e-9;
      var out = H.rich('<b>Where the corners go.</b> Multiply $A$ by each corner written as a column:') + '<br>' +
        H.tex('A = ' + A + ', \\quad A' + col(1, 0) + ' = ' + col(a, c)) + '<br>' + H.tex('A' + col(0, 1) + ' = ' + col(b, d) + ', \\quad A' + col(1, 1) + ' = ' + col(a + b, c + d)) + '<br>' +
        H.rich('The columns of $A$ are the images of $(1, 0)$ and $(0, 1)$. The unit square becomes the parallelogram on these two arrows.') + '<br><br>' +
        H.rich('<b>Area factor</b> (the determinant of Chapter 4):') + '<br>' + H.tex('ad - bc = (' + tn(a) + ')(' + tn(d) + ') - (' + tn(b) + ')(' + tn(c) + ') = ' + t4(det)) + '<br>' +
        H.tex('\\text{area of image} = |ad - bc| \\times 1 = ' + t4(Math.abs(det))) + '<br><br>';
      if (flat) out += H.rich('<b>$ad - bc = 0$.</b> The square is squashed onto a line or a point, so the move cannot be undone. Such a matrix is not invertible.');
      else out += H.rich((det > 0 ? 'The factor is positive: the image keeps the anticlockwise order of the corners.' : 'The factor is negative: the image is flipped over, as in a reflection.') + ' Since $ad - bc \\ne 0$ the move can be undone, so $A$ is invertible.');
      if (orth) out += '<br>' + H.rich('<b>JEE note.</b> Here $A A^T = I$, so $A$ is orthogonal: lengths and angles are unchanged and $A^{-1} = A^T$.');
      var o = H.$('#transform-out'); if (o) o.innerHTML = out;
    }
  };
  /*LABS*/

  M12start({
    id: 'ch3', n: 3, title: 'Matrices',
    start: {
      lead: 'Matrices and Determinants together form the Algebra unit of the CBSE paper (10 marks). This chapter is the grammar of that unit: what a matrix is, how matrices are added and multiplied, and the transpose. The one idea to hold on to is that multiplication is row by column, so order matters and $AB$ need not equal $BA$.',
      steps: [
        ['Learn the language.', 'Order $m \\times n$, the entry $a_{ij}$ (row first, column second), and when two matrices are equal.'],
        ['Name the types.', 'Row, column, square, diagonal, scalar, identity and zero matrices. Most one-mark questions test only these definitions.'],
        ['Add and scale.', 'Addition and scalar multiplication work entry by entry and behave like ordinary numbers.'],
        ['Multiply slowly.', 'Check the orders first, then take each row of $A$ against each column of $B$. Practise until a $3 \\times 3$ product takes two minutes.'],
        ['Transpose and its laws.', 'Learn $(AB)^T = B^T A^T$ with the reversal, then symmetric and skew-symmetric matrices and the splitting $A = P + Q$.'],
        ['Invertible matrices.', 'The definition $AB = BA = I$ and the proof that an inverse is unique. Finding the inverse comes in Chapter 4 with the adjoint.'],
        ['JEE layer.', 'Trace, powers of a matrix and the special matrices (idempotent, involutory, nilpotent, orthogonal) after the board work is secure.']
      ],
      note: 'CBSE 2025-26 names: concept, notation, order, equality, types of matrices, zero and identity matrix, transpose, symmetric and skew-symmetric matrices, addition, multiplication and scalar multiplication with their simple properties, non-commutativity of multiplication, non-zero matrices whose product is the zero matrix (square matrices of order 2), invertible matrices and the proof of uniqueness of the inverse. All entries are real. Removed in the rationalised book: elementary row and column operations and finding the inverse by elementary operations.',
      facts: [
        ['A_{m \\times n}\\,B_{n \\times p} = (AB)_{m \\times p}', 'Product exists only when columns of $A$ = rows of $B$'],
        ['AB \\ne BA \\ \\text{in general}', 'Matrix multiplication is not commutative'],
        ['(AB)^T = B^T A^T', 'Reversal law for the transpose'],
        ['A = \\dfrac{A + A^T}{2} + \\dfrac{A - A^T}{2}', 'Symmetric part plus skew-symmetric part'],
        ['A^T = A, \\quad A^T = -A', 'Symmetric and skew-symmetric (diagonal of a skew-symmetric matrix is all zeros)'],
        ['(AB)^{-1} = B^{-1} A^{-1}', 'Reversal law for the inverse']
      ],
      board: ['MCQs plus one short answer', 'Expect one or two MCQs (order, types, symmetric or skew-symmetric, a product) and often a 2 or 3 mark question such as a matrix polynomial or the symmetric and skew-symmetric splitting. The 5 mark matrix question (solving a system) belongs to Chapter 4 but uses the multiplication learnt here.'],
      jee: 'JEE Main joins this chapter with Determinants. Typical questions use powers of a matrix, the trace, $A A^T = I$, and counting matrices that satisfy a condition.' },
    T: [
      { id: 'basics', icon: '🔢', name: 'Matrix, order and equality',
        idea: 'A matrix is a rectangular arrangement of numbers or functions in rows and columns. A matrix with $m$ rows and $n$ columns has order $m \\times n$ and holds $mn$ elements. The entry in row $i$ and column $j$ is written $a_{ij}$, and the whole matrix is $A = [a_{ij}]_{m \\times n}$. Two matrices are equal only when they have the same order and every pair of corresponding entries is equal.',
        f: [
          ['A = [a_{ij}]_{m \\times n}', 'General matrix. $i$ runs over rows $1$ to $m$, $j$ over columns $1$ to $n$.'],
          ['\\text{number of elements} = mn', 'A matrix of order $m \\times n$ has $mn$ entries.'],
          ['A = B \\iff a_{ij} = b_{ij}\\ \\text{for all } i, j', 'Equality needs the same order first, then equal corresponding entries.'],
          ['\\text{orders with } N \\text{ elements: } m \\times n,\\ mn = N', 'Count the ordered pairs of factors of $N$.']
        ],
        ex: [
          { q: 'Construct the $2 \\times 3$ matrix whose elements are $a_{ij} = \\dfrac{(i + 2j)^2}{2}$.',
            steps: ['Row 1 ($i = 1$): $a_{11} = \\dfrac{3^2}{2} = \\dfrac{9}{2}$, $a_{12} = \\dfrac{5^2}{2} = \\dfrac{25}{2}$, $a_{13} = \\dfrac{7^2}{2} = \\dfrac{49}{2}$.',
              'Row 2 ($i = 2$): $a_{21} = \\dfrac{4^2}{2} = 8$, $a_{22} = \\dfrac{6^2}{2} = 18$, $a_{23} = \\dfrac{8^2}{2} = 32$.',
              'Write the entries in their places, row by row.'],
            ans: '$A = \\begin{bmatrix} \\frac{9}{2} & \\frac{25}{2} & \\frac{49}{2} \\\\ 8 & 18 & 32 \\end{bmatrix}$' },
          { q: 'A matrix has 18 elements. What are the possible orders? What if it has 7 elements?',
            steps: ['The order $m \\times n$ must satisfy $mn = 18$.', 'Ordered factor pairs of 18: $(1, 18), (2, 9), (3, 6), (6, 3), (9, 2), (18, 1)$.', 'For 7 (a prime) the only pairs are $(1, 7)$ and $(7, 1)$.'],
            ans: 'Six orders for 18 elements: $1 \\times 18$, $2 \\times 9$, $3 \\times 6$, $6 \\times 3$, $9 \\times 2$, $18 \\times 1$. Two orders for 7 elements: $1 \\times 7$ and $7 \\times 1$.' },
          { tag: 'Board 2 marks', q: 'Find $x$, $y$ and $z$ if $\\begin{bmatrix} x + y & 2 \\\\ 5 + z & xy \\end{bmatrix} = \\begin{bmatrix} 6 & 2 \\\\ 5 & 8 \\end{bmatrix}$.',
            steps: ['Equal matrices have equal corresponding entries: $x + y = 6$, $5 + z = 5$, $xy = 8$.', 'From the second equation, $z = 0$.', 'Put $y = 6 - x$ in $xy = 8$: $x^2 - 6x + 8 = 0$, so $(x - 2)(x - 4) = 0$.', '$x = 2$ gives $y = 4$, and $x = 4$ gives $y = 2$.'],
            ans: '$x = 2, y = 4, z = 0$ or $x = 4, y = 2, z = 0$.' }
        ],
        rules: [['Row first, column second.', 'This holds for the order $m \\times n$ and for the suffix in $a_{ij}$. $a_{23}$ is in row 2, column 3, never the other way.'],
          ['A $3 \\times 2$ matrix and a $2 \\times 3$ matrix both have 6 elements.', 'They are still different orders, so they can never be equal and cannot be added.']],
        hooks: [['RC: Row then Column.', 'Like the cola: order is Rows $\\times$ Columns and $a_{ij}$ is row $i$, column $j$.']],
        mist: ['Writing $a_{12}$ in row 2, column 1 when building a matrix from a rule.', 'Counting $2 \\times 9$ and $9 \\times 2$ as the same order.', 'Equating entries of two matrices without checking that they sit in the same position.'],
        board: 'One-mark MCQs: the number of possible orders, an entry from a rule for $a_{ij}$, or unknowns from equal matrices.',
        jee: 'Rarely asked alone. Counting questions (how many matrices with given entries satisfy a condition) start from this notation.',
        sim: 'build' },
      { id: 'types', icon: '🗂️', name: 'Types of matrices',
        idea: 'Matrices are named by their shape and by where their non-zero entries sit. A row matrix has one row and a column matrix has one column. A square matrix has as many rows as columns, and its entries $a_{11}, a_{22}, \\dots, a_{nn}$ form the diagonal. A diagonal matrix is a square matrix with zeros off the diagonal, a scalar matrix is a diagonal matrix with all diagonal entries equal, and the identity matrix $I$ is the scalar matrix with 1 on the diagonal. A zero matrix $O$ has every entry zero and can be of any order.',
        f: [
          ['[a_{ij}]_{1 \\times n}, \\quad [a_{ij}]_{m \\times 1}', 'Row matrix (one row) and column matrix (one column).'],
          ['m = n', 'Square matrix of order $n$. Only square matrices have a diagonal, an identity, powers and an inverse.'],
          ['a_{ij} = 0 \\ \\text{for } i \\ne j', 'Diagonal matrix, written $\\text{diag}(d_1, d_2, \\dots, d_n)$. Diagonal entries may be zero.'],
          ['a_{ij} = 0\\ (i \\ne j), \\quad a_{ii} = k', 'Scalar matrix: it equals $kI$.'],
          ['I = [a_{ij}],\\ a_{ii} = 1,\\ a_{ij} = 0\\ (i \\ne j)', 'Identity matrix $I_n$. It behaves like the number 1: $AI = IA = A$.'],
          ['O = [0]_{m \\times n}', 'Zero (null) matrix. It behaves like the number 0 in addition: $A + O = A$.']
        ],
        ex: [
          { q: 'Find the number of all possible matrices of order $2 \\times 3$ with each entry 0 or 1.',
            steps: ['A $2 \\times 3$ matrix has $2 \\times 3 = 6$ entries.', 'Each entry can be filled in 2 ways (0 or 1), independently of the others.', 'Number of matrices $= 2^6$.'],
            ans: '$2^6 = 64$ matrices.' },
          { tag: 'Board 2 marks', q: 'If $A = \\begin{bmatrix} k & x - 2 & 0 \\\\ 0 & 5 & 0 \\\\ y + 1 & 0 & 2k - 5 \\end{bmatrix}$ is a scalar matrix, find $x$, $y$ and $k$.',
            steps: ['In a scalar matrix every off-diagonal entry is 0: $x - 2 = 0$ and $y + 1 = 0$.', 'So $x = 2$ and $y = -1$.', 'All diagonal entries are equal: $k = 5$ and $2k - 5 = 5$.', 'Both give $k = 5$, so the conditions agree.'],
            ans: '$x = 2$, $y = -1$, $k = 5$, and $A = 5I$.' },
          { q: 'State with a reason whether each is true. (i) Every scalar matrix is a diagonal matrix. (ii) Every diagonal matrix is a scalar matrix. (iii) A zero matrix must be square.',
            steps: ['(i) A scalar matrix is a diagonal matrix whose diagonal entries are equal. True.', '(ii) $\\text{diag}(1, 2, 3)$ is diagonal but its diagonal entries are not equal. False.', '(iii) $\\begin{bmatrix} 0 & 0 & 0 \\end{bmatrix}$ is a zero matrix of order $1 \\times 3$. False.'],
            ans: '(i) true, (ii) false, (iii) false.' }
        ],
        rules: [['Identity $\\subset$ scalar $\\subset$ diagonal $\\subset$ square.', 'The chain runs one way only. A diagonal matrix need not be scalar, and a scalar matrix need not be $I$.'],
          ['A square zero matrix is diagonal and scalar (with $k = 0$).', 'It is not an identity matrix. Also, a zero matrix need not be square.'],
          ['A $1 \\times 1$ matrix is both a row matrix and a column matrix.', 'It is still a matrix, not a number, although $[5]$ is often treated like 5.']],
        hooks: [['Russian dolls.', 'Identity sits inside scalar, scalar inside diagonal, diagonal inside square.']],
        mist: ['Saying a diagonal matrix must have non-zero diagonal entries. Zeros on the diagonal are allowed.', 'Calling a rectangular matrix with zeros a diagonal matrix. Diagonal matrices are square.', 'Writing $I$ without checking its order: $I_2$ and $I_3$ are different matrices.'],
        board: 'Definition-based MCQs and assertion-reason items: scalar against diagonal, unknowns that make a matrix scalar or identity, number of matrices with given entries.',
        jee: 'Counting matrices: with entries from a set of $p$ numbers there are $p^{mn}$ matrices of order $m \\times n$. Variations ask for symmetric ones or those with a given trace.',
        sim: 'build' },
      { id: 'addsm', icon: '➕', name: 'Addition and scalar multiplication',
        idea: 'Two matrices can be added or subtracted only when they have the same order, and the work is done entry by entry. Multiplying a matrix by a number $k$ multiplies every entry by $k$. These two operations obey the same laws as numbers, so a matrix equation such as $2X + 3A = B$ is solved exactly like a linear equation. The negative of $A$ is $-A = (-1)A$ and $A - B$ means $A + (-B)$.',
        f: [
          ['A + B = [a_{ij} + b_{ij}]', 'Defined only when $A$ and $B$ have the same order.'],
          ['kA = [k\\,a_{ij}]', 'Every entry is multiplied by $k$ (unlike a determinant, where only one row is).'],
          ['A + B = B + A', 'Addition is commutative.'],
          ['(A + B) + C = A + (B + C)', 'Addition is associative.'],
          ['A + O = A, \\quad A + (-A) = O', 'Additive identity $O$ and additive inverse $-A$.'],
          ['k(A + B) = kA + kB, \\quad (k + l)A = kA + lA', 'Scalar multiplication distributes both ways.']
        ],
        ex: [
          { q: 'If $A = \\begin{bmatrix} 2 & -1 \\\\ 3 & 4 \\end{bmatrix}$ and $B = \\begin{bmatrix} 1 & 5 \\\\ -2 & 0 \\end{bmatrix}$, find $3A - 2B$.',
            steps: ['$3A = \\begin{bmatrix} 6 & -3 \\\\ 9 & 12 \\end{bmatrix}$ and $2B = \\begin{bmatrix} 2 & 10 \\\\ -4 & 0 \\end{bmatrix}$.', '$3A - 2B = \\begin{bmatrix} 6 - 2 & -3 - 10 \\\\ 9 - (-4) & 12 - 0 \\end{bmatrix}$.', 'Simplify each entry.'],
            ans: '$3A - 2B = \\begin{bmatrix} 4 & -13 \\\\ 13 & 12 \\end{bmatrix}$' },
          { tag: 'Board 2 marks', q: 'Find $X$ and $Y$ if $X + Y = \\begin{bmatrix} 7 & 0 \\\\ 2 & 5 \\end{bmatrix}$ and $X - Y = \\begin{bmatrix} 3 & 0 \\\\ 0 & 3 \\end{bmatrix}$.',
            steps: ['Add the two equations: $2X = \\begin{bmatrix} 10 & 0 \\\\ 2 & 8 \\end{bmatrix}$.', 'So $X = \\begin{bmatrix} 5 & 0 \\\\ 1 & 4 \\end{bmatrix}$.', 'Subtract the second from the first: $2Y = \\begin{bmatrix} 4 & 0 \\\\ 2 & 2 \\end{bmatrix}$.', 'So $Y = \\begin{bmatrix} 2 & 0 \\\\ 1 & 1 \\end{bmatrix}$.'],
            ans: '$X = \\begin{bmatrix} 5 & 0 \\\\ 1 & 4 \\end{bmatrix}$, $Y = \\begin{bmatrix} 2 & 0 \\\\ 1 & 1 \\end{bmatrix}$' },
          { tag: 'Board 2 marks', q: 'Find the matrix $X$ such that $2A + 3X = 5B$, where $A = \\begin{bmatrix} 8 & 0 \\\\ 4 & -2 \\end{bmatrix}$ and $B = \\begin{bmatrix} 2 & -2 \\\\ 4 & 2 \\end{bmatrix}$.',
            steps: ['$3X = 5B - 2A$.', '$5B = \\begin{bmatrix} 10 & -10 \\\\ 20 & 10 \\end{bmatrix}$ and $2A = \\begin{bmatrix} 16 & 0 \\\\ 8 & -4 \\end{bmatrix}$.', '$3X = \\begin{bmatrix} 10 - 16 & -10 - 0 \\\\ 20 - 8 & 10 + 4 \\end{bmatrix} = \\begin{bmatrix} -6 & -10 \\\\ 12 & 14 \\end{bmatrix}$.', 'Multiply by $\\dfrac{1}{3}$.'],
            ans: '$X = \\begin{bmatrix} -2 & -\\frac{10}{3} \\\\ 4 & \\frac{14}{3} \\end{bmatrix}$' }
        ],
        rules: [['Same order, or no sum.', 'A $2 \\times 3$ matrix cannot be added to a $3 \\times 2$ matrix even though both have 6 entries.'],
          ['A number multiplies every entry.', 'In a determinant a common factor comes out of one row only. For a matrix, $kA$ takes $k$ from every entry.'],
          ['Solve matrix equations like ordinary linear equations.', 'This works for addition and scalar multiples only. You cannot divide by a matrix.']],
        hooks: [['Entry by entry.', 'Addition, subtraction and scalar multiples never mix positions. Only multiplication of two matrices does.']],
        mist: ['Subtracting a negative entry wrongly, as in $9 - (-4) = 5$.', 'Multiplying only one row by the scalar.', 'Writing $A + 5$ for a matrix $A$. A number can be added only as $5I$.'],
        board: 'Find $X$ from an equation such as $2A + 3X = 5B$, or find $X$ and $Y$ from two simultaneous matrix equations.',
        jee: 'Used inside longer questions. The laws here let you treat matrix polynomials such as $A^2 - 5A + 7I$ like algebra, as long as you never swap the order in a product.' },
      { id: 'mult', icon: '✖️', name: 'Multiplication of matrices',
        idea: 'The product $AB$ is defined only when the number of columns of $A$ equals the number of rows of $B$. The entry in row $i$, column $k$ of $AB$ is found by multiplying row $i$ of $A$ with column $k$ of $B$, term by term, and adding. Multiplication is associative and distributes over addition, but it is not commutative: $AB$ and $BA$ may differ, or only one of them may exist. Also, $AB = O$ does not force $A = O$ or $B = O$.',
        f: [
          ['A_{m \\times n}\\,B_{n \\times p} = (AB)_{m \\times p}', 'The inner numbers must match. The outer numbers give the order of the product.'],
          ['c_{ik} = \\sum_{j=1}^{n} a_{ij}\\,b_{jk}', 'Entry of $C = AB$: row $i$ of $A$ times column $k$ of $B$.'],
          ['AB \\ne BA \\ \\text{in general}', 'Non-commutative. Two diagonal matrices of the same order do commute.'],
          ['(AB)C = A(BC)', 'Associative law, whenever both sides are defined.'],
          ['A(B + C) = AB + AC, \\quad (A + B)C = AC + BC', 'Distributive laws. Keep the left factor on the left.'],
          ['AI = IA = A', 'The identity matrix of the right order is the multiplicative identity.'],
          ['AB = O \\not\\Rightarrow A = O \\text{ or } B = O', 'Two non-zero matrices can multiply to the zero matrix.']
        ],
        ex: [
          { q: 'Find $AB$ if $A = \\begin{bmatrix} 1 & 2 & 3 \\\\ 0 & -1 & 4 \\end{bmatrix}$ and $B = \\begin{bmatrix} 2 & 1 \\\\ -1 & 0 \\\\ 3 & 2 \\end{bmatrix}$. Is $AB = BA$?',
            steps: ['$A$ is $2 \\times 3$ and $B$ is $3 \\times 2$, so $AB$ exists and is $2 \\times 2$.', 'Row 1: $1(2) + 2(-1) + 3(3) = 9$ and $1(1) + 2(0) + 3(2) = 7$.', 'Row 2: $0(2) + (-1)(-1) + 4(3) = 13$ and $0(1) + (-1)(0) + 4(2) = 8$.', '$BA$ is $3 \\times 2$ times $2 \\times 3$, a $3 \\times 3$ matrix, so it cannot equal the $2 \\times 2$ matrix $AB$.'],
            ans: '$AB = \\begin{bmatrix} 9 & 7 \\\\ 13 & 8 \\end{bmatrix}$ and $AB \\ne BA$ because their orders differ.' },
          { tag: 'Board 3 marks', q: 'If $A = \\begin{bmatrix} 3 & 1 \\\\ -1 & 2 \\end{bmatrix}$, show that $A^2 - 5A + 7I = O$. Hence find $A^3$.',
            steps: ['$A^2 = \\begin{bmatrix} 9 - 1 & 3 + 2 \\\\ -3 - 2 & -1 + 4 \\end{bmatrix} = \\begin{bmatrix} 8 & 5 \\\\ -5 & 3 \\end{bmatrix}$.', '$5A = \\begin{bmatrix} 15 & 5 \\\\ -5 & 10 \\end{bmatrix}$ and $7I = \\begin{bmatrix} 7 & 0 \\\\ 0 & 7 \\end{bmatrix}$.', '$A^2 - 5A + 7I = \\begin{bmatrix} 8 - 15 + 7 & 5 - 5 + 0 \\\\ -5 + 5 + 0 & 3 - 10 + 7 \\end{bmatrix} = O$.', 'So $A^2 = 5A - 7I$. Multiply by $A$: $A^3 = 5A^2 - 7A$.', '$A^3 = \\begin{bmatrix} 40 & 25 \\\\ -25 & 15 \\end{bmatrix} - \\begin{bmatrix} 21 & 7 \\\\ -7 & 14 \\end{bmatrix}$.'],
            ans: '$A^3 = \\begin{bmatrix} 19 & 18 \\\\ -18 & 1 \\end{bmatrix}$' },
          { tag: 'Board 2 marks', q: 'For $A = \\begin{bmatrix} 1 & 1 \\\\ 2 & 2 \\end{bmatrix}$ and $B = \\begin{bmatrix} 1 & -1 \\\\ -1 & 1 \\end{bmatrix}$, find $AB$ and $BA$. What do you observe?',
            steps: ['$AB = \\begin{bmatrix} 1 - 1 & -1 + 1 \\\\ 2 - 2 & -2 + 2 \\end{bmatrix} = \\begin{bmatrix} 0 & 0 \\\\ 0 & 0 \\end{bmatrix}$.', '$BA = \\begin{bmatrix} 1 - 2 & 1 - 2 \\\\ -1 + 2 & -1 + 2 \\end{bmatrix} = \\begin{bmatrix} -1 & -1 \\\\ 1 & 1 \\end{bmatrix}$.', 'Neither $A$ nor $B$ is a zero matrix, yet $AB = O$.', 'Also $BA \\ne O$, so $AB \\ne BA$.'],
            ans: '$AB = O$ with $A \\ne O$ and $B \\ne O$, and $BA = \\begin{bmatrix} -1 & -1 \\\\ 1 & 1 \\end{bmatrix} \\ne AB$.' }
        ],
        rules: [['Check the orders before any arithmetic.', '$AB$ may exist when $BA$ does not. Both exist only when $A$ is $m \\times n$ and $B$ is $n \\times m$.'],
          ['Never swap factors.', '$(A + B)^2 = A^2 + AB + BA + B^2$. It equals $A^2 + 2AB + B^2$ only when $AB = BA$.'],
          ['No cancellation.', '$AB = AC$ does not give $B = C$ unless $A$ is invertible. $AB = O$ does not give $A = O$ or $B = O$.']],
        hooks: [['Row dives into column.', 'Run a finger along the row of $A$ and down the column of $B$: multiply in pairs and add.'],
          ['Inner match, outer answer.', '$(m \\times n)(n \\times p)$: the inner $n$s must agree, the outer $m \\times p$ is the order of the product.']],
        mist: ['Multiplying entry by entry as in addition.', 'Writing $(A + B)(A - B) = A^2 - B^2$. The correct expansion is $A^2 - AB + BA - B^2$.', 'Writing $7$ in place of $7I$ in $A^2 - 5A + 7I$ and then adding 7 to every entry.', 'Concluding $A = O$ from $A^2 = O$.'],
        board: 'A product of two given matrices, a polynomial such as $A^2 - 5A + 7I = O$ (often followed by $A^3$ or $A^{-1}$), finding $k$ from $A^2 = kA - 2I$, and MCQs on the order of a product.',
        jee: 'Products feed every matrix question: powers $A^n$, commuting matrices, and equations such as $A^2 = I$ that give conditions on the entries.',
        sim: 'mult', sim2: 'order' },
      { id: 'transpose', icon: '🔄', name: 'Transpose of a matrix',
        idea: 'The transpose of $A$ is the matrix obtained by turning rows into columns. It is written $A^T$ here, and NCERT also writes it as A′. If $A$ is $m \\times n$ then $A^T$ is $n \\times m$, and the entry in row $i$, column $j$ of $A^T$ is $a_{ji}$. Transposing twice gives back $A$. The transpose of a sum is the sum of transposes, but the transpose of a product reverses the order.',
        f: [
          ['A = [a_{ij}]_{m \\times n} \\Rightarrow A^T = [a_{ji}]_{n \\times m}', 'Rows and columns are interchanged.'],
          ['(A^T)^T = A', 'Transposing twice changes nothing.'],
          ['(kA)^T = k\\,A^T', 'A scalar comes out unchanged.'],
          ['(A + B)^T = A^T + B^T', 'Also true with a minus sign.'],
          ['(AB)^T = B^T A^T', 'Reversal law. For three matrices, $(ABC)^T = C^T B^T A^T$.']
        ],
        ex: [
          { q: 'For $A = \\begin{bmatrix} 2 & 1 \\\\ 0 & 3 \\end{bmatrix}$ and $B = \\begin{bmatrix} 1 & -1 \\\\ 4 & 2 \\end{bmatrix}$, verify that $(AB)^T = B^T A^T$.',
            steps: ['$AB = \\begin{bmatrix} 2 + 4 & -2 + 2 \\\\ 0 + 12 & 0 + 6 \\end{bmatrix} = \\begin{bmatrix} 6 & 0 \\\\ 12 & 6 \\end{bmatrix}$.', 'So $(AB)^T = \\begin{bmatrix} 6 & 12 \\\\ 0 & 6 \\end{bmatrix}$.', '$B^T = \\begin{bmatrix} 1 & 4 \\\\ -1 & 2 \\end{bmatrix}$ and $A^T = \\begin{bmatrix} 2 & 0 \\\\ 1 & 3 \\end{bmatrix}$.', '$B^T A^T = \\begin{bmatrix} 2 + 4 & 0 + 12 \\\\ -2 + 2 & 0 + 6 \\end{bmatrix} = \\begin{bmatrix} 6 & 12 \\\\ 0 & 6 \\end{bmatrix}$.'],
            ans: 'Both sides equal $\\begin{bmatrix} 6 & 12 \\\\ 0 & 6 \\end{bmatrix}$, so $(AB)^T = B^T A^T$.' },
          { tag: 'Board 3 marks', q: 'If $A = \\begin{bmatrix} 1 \\\\ -4 \\\\ 3 \\end{bmatrix}$ and $B = \\begin{bmatrix} -1 & 2 & 1 \\end{bmatrix}$, verify that $(AB)^T = B^T A^T$.',
            steps: ['$A$ is $3 \\times 1$ and $B$ is $1 \\times 3$, so $AB$ is $3 \\times 3$.', '$AB = \\begin{bmatrix} -1 & 2 & 1 \\\\ 4 & -8 & -4 \\\\ -3 & 6 & 3 \\end{bmatrix}$.', '$(AB)^T = \\begin{bmatrix} -1 & 4 & -3 \\\\ 2 & -8 & 6 \\\\ 1 & -4 & 3 \\end{bmatrix}$.', '$B^T = \\begin{bmatrix} -1 \\\\ 2 \\\\ 1 \\end{bmatrix}$ and $A^T = \\begin{bmatrix} 1 & -4 & 3 \\end{bmatrix}$.', '$B^T A^T = \\begin{bmatrix} -1 & 4 & -3 \\\\ 2 & -8 & 6 \\\\ 1 & -4 & 3 \\end{bmatrix}$.'],
            ans: 'Both sides are the same $3 \\times 3$ matrix, so the reversal law is verified.' },
          { tag: 'Board 2 marks', q: 'If $A = \\begin{bmatrix} \\cos\\alpha & \\sin\\alpha \\\\ -\\sin\\alpha & \\cos\\alpha \\end{bmatrix}$, show that $A^T A = I$.',
            steps: ['$A^T = \\begin{bmatrix} \\cos\\alpha & -\\sin\\alpha \\\\ \\sin\\alpha & \\cos\\alpha \\end{bmatrix}$.', 'Entry (1,1) of $A^T A$: $\\cos^2\\alpha + \\sin^2\\alpha = 1$.', 'Entry (1,2): $\\cos\\alpha\\sin\\alpha - \\sin\\alpha\\cos\\alpha = 0$, and entry (2,1) is the same expression, $0$.', 'Entry (2,2): $\\sin^2\\alpha + \\cos^2\\alpha = 1$.'],
            ans: '$A^T A = \\begin{bmatrix} 1 & 0 \\\\ 0 & 1 \\end{bmatrix} = I$.' }
        ],
        rules: [['Sums keep their order, products reverse.', '$(A + B)^T = A^T + B^T$ but $(AB)^T = B^T A^T$. Writing $A^T B^T$ may not even be defined.'],
          ['The transpose changes the order to $n \\times m$.', 'For a square matrix the order stays the same and the diagonal entries do not move.']],
        hooks: [['Socks and shoes.', 'You put on socks then shoes, and undo them in the reverse order. Transpose and inverse of a product both reverse.']],
        mist: ['Writing $(AB)^T = A^T B^T$.', 'Changing the signs of entries while transposing. Only positions change.', 'Forgetting that the transpose of a $3 \\times 1$ column is a $1 \\times 3$ row when checking orders.'],
        board: 'Verify $(AB)^T = B^T A^T$ or $(A + B)^T = A^T + B^T$ for given matrices, or show $A^T A = I$ for a matrix of sines and cosines.',
        jee: 'The reversal law is used to simplify expressions such as $(A B A^T)^T$ and in orthogonal matrices, where $A A^T = I$.' },
      { id: 'sym', icon: '🪞', name: 'Symmetric and skew-symmetric matrices',
        idea: 'A square matrix is symmetric if it equals its transpose, so the entries are mirror images across the diagonal. It is skew-symmetric if its transpose is its negative, so mirror entries have opposite signs and every diagonal entry is zero. For any square matrix $A$, the matrix $A + A^T$ is symmetric and $A - A^T$ is skew-symmetric. This gives the main theorem: every square matrix is the sum of a symmetric and a skew-symmetric matrix, in exactly one way.',
        f: [
          ['A^T = A \\iff a_{ij} = a_{ji}', 'Symmetric matrix.'],
          ['A^T = -A \\iff a_{ij} = -a_{ji}', 'Skew-symmetric matrix.'],
          ['a_{ii} = -a_{ii} \\Rightarrow a_{ii} = 0', 'Diagonal entries of a skew-symmetric matrix are all zero.'],
          ['P = \\dfrac{1}{2}(A + A^T), \\quad P^T = P', 'The symmetric part of $A$.'],
          ['Q = \\dfrac{1}{2}(A - A^T), \\quad Q^T = -Q', 'The skew-symmetric part of $A$.'],
          ['A = P + Q', 'Every square matrix, uniquely.']
        ],
        ex: [
          { q: 'Express $A = \\begin{bmatrix} 3 & 5 \\\\ 1 & -1 \\end{bmatrix}$ as the sum of a symmetric and a skew-symmetric matrix.',
            steps: ['$A^T = \\begin{bmatrix} 3 & 1 \\\\ 5 & -1 \\end{bmatrix}$.', '$P = \\dfrac{1}{2}(A + A^T) = \\dfrac{1}{2}\\begin{bmatrix} 6 & 6 \\\\ 6 & -2 \\end{bmatrix} = \\begin{bmatrix} 3 & 3 \\\\ 3 & -1 \\end{bmatrix}$, and $P^T = P$.', '$Q = \\dfrac{1}{2}(A - A^T) = \\dfrac{1}{2}\\begin{bmatrix} 0 & 4 \\\\ -4 & 0 \\end{bmatrix} = \\begin{bmatrix} 0 & 2 \\\\ -2 & 0 \\end{bmatrix}$, and $Q^T = -Q$.', 'Check: $P + Q = \\begin{bmatrix} 3 & 5 \\\\ 1 & -1 \\end{bmatrix} = A$.'],
            ans: '$A = \\begin{bmatrix} 3 & 3 \\\\ 3 & -1 \\end{bmatrix} + \\begin{bmatrix} 0 & 2 \\\\ -2 & 0 \\end{bmatrix}$' },
          { tag: 'Board 3 marks', q: 'Express $A = \\begin{bmatrix} 2 & 4 & -6 \\\\ 7 & 3 & 5 \\\\ 1 & -2 & 4 \\end{bmatrix}$ as the sum of a symmetric and a skew-symmetric matrix.',
            steps: ['$A^T = \\begin{bmatrix} 2 & 7 & 1 \\\\ 4 & 3 & -2 \\\\ -6 & 5 & 4 \\end{bmatrix}$.', '$A + A^T = \\begin{bmatrix} 4 & 11 & -5 \\\\ 11 & 6 & 3 \\\\ -5 & 3 & 8 \\end{bmatrix}$, so $P = \\begin{bmatrix} 2 & \\frac{11}{2} & -\\frac{5}{2} \\\\ \\frac{11}{2} & 3 & \\frac{3}{2} \\\\ -\\frac{5}{2} & \\frac{3}{2} & 4 \\end{bmatrix}$.', '$A - A^T = \\begin{bmatrix} 0 & -3 & -7 \\\\ 3 & 0 & 7 \\\\ 7 & -7 & 0 \\end{bmatrix}$, so $Q = \\begin{bmatrix} 0 & -\\frac{3}{2} & -\\frac{7}{2} \\\\ \\frac{3}{2} & 0 & \\frac{7}{2} \\\\ \\frac{7}{2} & -\\frac{7}{2} & 0 \\end{bmatrix}$.', '$P^T = P$, so $P$ is symmetric. $Q^T = -Q$, so $Q$ is skew-symmetric.', 'Check one entry: $p_{12} + q_{12} = \\dfrac{11}{2} - \\dfrac{3}{2} = 4 = a_{12}$. The rest agree in the same way.'],
            ans: '$A = P + Q$ with $P$ and $Q$ as found in steps 2 and 3.' },
          { tag: 'Board 2 marks', q: 'If $A$ and $B$ are symmetric matrices of the same order, show that $AB - BA$ is skew-symmetric.',
            steps: ['Given $A^T = A$ and $B^T = B$.', '$(AB - BA)^T = (AB)^T - (BA)^T = B^T A^T - A^T B^T$.', '$= BA - AB$, using $A^T = A$ and $B^T = B$.', '$= -(AB - BA)$.'],
            ans: '$(AB - BA)^T = -(AB - BA)$, so $AB - BA$ is skew-symmetric.' }
        ],
        rules: [['Only square matrices can be symmetric or skew-symmetric.', 'For a rectangular matrix, $A^T$ has a different order, so $A^T = \\pm A$ is impossible.'],
          ['Skew-symmetric means a zero diagonal.', 'The converse fails: a zero diagonal alone does not make a matrix skew-symmetric.'],
          ['The only matrix that is both symmetric and skew-symmetric is the zero matrix.', 'From $A = A^T = -A$ you get $2A = O$.'],
          ['For symmetric $A$ and $B$, the product $AB$ is symmetric only when $AB = BA$.', 'But $AB + BA$ is always symmetric and $AB - BA$ is always skew-symmetric.']],
        hooks: [['Plus keeps the mirror, minus flips it.', '$A + A^T$ is symmetric, $A - A^T$ is skew-symmetric. Halve both and add to get $A$.'],
          ['Skew has a zero spine.', 'The diagonal of a skew-symmetric matrix is all zeros.']],
        mist: ['Forgetting the factor $\\dfrac{1}{2}$ in $P$ and $Q$.', 'Not writing the check $P^T = P$ and $Q^T = -Q$, which carries a step mark.', 'Leaving non-zero diagonal entries in the skew-symmetric part.', 'Sign errors in $A - A^T$: do the subtraction entry by entry, do not guess.'],
        board: 'The 3 mark splitting of a $3 \\times 3$ matrix, MCQs on unknown entries of a symmetric or skew-symmetric matrix, and short proofs such as “$B^T A B$ is symmetric if $A$ is symmetric”.',
        jee: 'Counting symmetric or skew-symmetric matrices with given entries, and facts such as: an odd-order skew-symmetric matrix has determinant zero (Chapter 4).',
        sim: 'split' },
      { id: 'inv', icon: '🔁', name: 'Invertible matrices',
        idea: 'A square matrix $A$ of order $n$ is invertible if there is a square matrix $B$ of the same order with $AB = BA = I$. Then $B$ is called the inverse of $A$ and is written $A^{-1}$. A rectangular matrix has no inverse. If an inverse exists it is unique, and the proof of this is in the syllabus. In this chapter you verify inverses or get them from a matrix equation. The adjoint method for finding $A^{-1}$ is in Chapter 4. Finding the inverse by elementary row operations was removed from the rationalised book.',
        f: [
          ['AB = BA = I \\iff B = A^{-1}', 'Definition. $A$ and $B$ are square of the same order, and then $A = B^{-1}$ too.'],
          ['A A^{-1} = A^{-1} A = I', 'What the inverse does.'],
          ['(A^{-1})^{-1} = A', 'The inverse of the inverse.'],
          ['(AB)^{-1} = B^{-1} A^{-1}', 'Reversal law, for invertible $A$ and $B$ of the same order.'],
          ['(A^T)^{-1} = (A^{-1})^T', 'Transpose and inverse can be taken in either order.']
        ],
        ex: [
          { q: 'Show that $B = \\begin{bmatrix} 3 & -1 \\\\ -5 & 2 \\end{bmatrix}$ is the inverse of $A = \\begin{bmatrix} 2 & 1 \\\\ 5 & 3 \\end{bmatrix}$.',
            steps: ['$AB = \\begin{bmatrix} 6 - 5 & -2 + 2 \\\\ 15 - 15 & -5 + 6 \\end{bmatrix} = \\begin{bmatrix} 1 & 0 \\\\ 0 & 1 \\end{bmatrix}$.', '$BA = \\begin{bmatrix} 6 - 5 & 3 - 3 \\\\ -10 + 10 & -5 + 6 \\end{bmatrix} = \\begin{bmatrix} 1 & 0 \\\\ 0 & 1 \\end{bmatrix}$.', 'So $AB = BA = I$.'],
            ans: '$B = A^{-1}$ (and $A = B^{-1}$).' },
          { tag: 'Board 2 marks', q: 'Prove that the inverse of a square matrix, if it exists, is unique.',
            steps: ['Let $A$ be an invertible matrix and suppose $B$ and $C$ are both inverses of $A$.', 'Then $AB = BA = I$ and $AC = CA = I$.', '$B = BI = B(AC)$, since $AC = I$.', '$= (BA)C$, by the associative law.', '$= IC = C$, since $BA = I$.'],
            ans: '$B = C$, so the inverse is unique.' },
          { tag: 'Board 3 marks', q: 'For $A = \\begin{bmatrix} 3 & 1 \\\\ -1 & 2 \\end{bmatrix}$ it is known that $A^2 - 5A + 7I = O$. Use this to find $A^{-1}$.',
            steps: ['$7I = 5A - A^2 = A(5I - A)$, and also $= (5I - A)A$.', 'So $A \\cdot \\dfrac{1}{7}(5I - A) = \\dfrac{1}{7}(5I - A) \\cdot A = I$.', 'By the definition, $A^{-1} = \\dfrac{1}{7}(5I - A)$.', '$5I - A = \\begin{bmatrix} 5 - 3 & 0 - 1 \\\\ 0 + 1 & 5 - 2 \\end{bmatrix} = \\begin{bmatrix} 2 & -1 \\\\ 1 & 3 \\end{bmatrix}$.', 'Check: $\\begin{bmatrix} 3 & 1 \\\\ -1 & 2 \\end{bmatrix}\\begin{bmatrix} 2 & -1 \\\\ 1 & 3 \\end{bmatrix} = \\begin{bmatrix} 7 & 0 \\\\ 0 & 7 \\end{bmatrix}$.'],
            ans: '$A^{-1} = \\dfrac{1}{7}\\begin{bmatrix} 2 & -1 \\\\ 1 & 3 \\end{bmatrix}$' }
        ],
        rules: [['Only square matrices can have an inverse.', 'Not every square matrix has one. $\\begin{bmatrix} 1 & 2 \\\\ 2 & 4 \\end{bmatrix}$ has none (its determinant is 0, see Chapter 4).'],
          ['$A^{-1}$ is not $\\dfrac{1}{A}$.', 'Division by a matrix is not defined. Multiply by $A^{-1}$ on the correct side instead.'],
          ['From a polynomial equation with a non-zero constant term, factor out $A$ to read off $A^{-1}$.', 'If the constant term is zero, as in $A^2 = 3A$, this method gives nothing.']],
        hooks: [['Socks and shoes again.', '$(AB)^{-1} = B^{-1} A^{-1}$: the last one applied is the first one undone.'],
          ['Uniqueness in one line.', '$B = BI = B(AC) = (BA)C = IC = C$.']],
        mist: ['Writing $(AB)^{-1} = A^{-1} B^{-1}$.', 'Checking only $AB = I$ in a verification question when the definition asks for $AB = BA = I$.', 'In the uniqueness proof, skipping the reason (associative law) for moving the brackets.', 'Using elementary row operations for the inverse in a board answer: the method is no longer in the syllabus, so use the adjoint method of Chapter 4.'],
        board: 'The uniqueness proof (2 marks), $A^{-1}$ from a given matrix equation, and MCQs on $(AB)^{-1}$ and $(A^T)^{-1}$.',
        jee: 'Expressions such as $A^{-1}$ in terms of $A$ and $I$ from $A^2 - 5A + 7I = O$, and simplifying products such as $(B^{-1} A B)^n = B^{-1} A^n B$.',
        sim: 'transform' },
      { id: 'jee', icon: '🚀', name: 'JEE extras: trace, powers and special matrices',
        idea: 'This topic is enrichment for JEE Main and is beyond the CBSE syllabus, apart from powers such as $A^2$ and $A^3$, which board questions do use. The trace of a square matrix is the sum of its diagonal entries. Powers are repeated products, $A^2 = AA$, and they are found fastest by spotting a pattern or by using an equation the matrix satisfies. Four named families appear again and again: idempotent ($A^2 = A$), involutory ($A^2 = I$), nilpotent ($A^k = O$ for some $k$) and orthogonal ($A A^T = I$).',
        f: [
          ['\\text{tr}(A) = a_{11} + a_{22} + \\dots + a_{nn}', 'JEE. Trace: defined for square matrices only.'],
          ['\\text{tr}(AB) = \\text{tr}(BA)', 'JEE. Also $\\text{tr}(A + B) = \\text{tr}(A) + \\text{tr}(B)$, $\\text{tr}(kA) = k\\,\\text{tr}(A)$ and $\\text{tr}(A^T) = \\text{tr}(A)$.'],
          ['A^m A^n = A^{m+n}, \\quad (A^m)^n = A^{mn}', 'Powers of one square matrix commute with each other. $A^0 = I$.'],
          ['\\text{diag}(a, b, c)^n = \\text{diag}(a^n, b^n, c^n)', 'A diagonal matrix is raised to a power entry by entry.'],
          ['A^2 = A, \\quad A^2 = I, \\quad A^k = O', 'JEE. Idempotent, involutory and nilpotent matrices, in that order.'],
          ['A A^T = A^T A = I', 'JEE. Orthogonal matrix: its inverse is its transpose, $A^{-1} = A^T$.'],
          ['\\begin{bmatrix} \\cos\\theta & -\\sin\\theta \\\\ \\sin\\theta & \\cos\\theta \\end{bmatrix}^n = \\begin{bmatrix} \\cos n\\theta & -\\sin n\\theta \\\\ \\sin n\\theta & \\cos n\\theta \\end{bmatrix}', 'JEE. A rotation through $\\theta$ done $n$ times is a rotation through $n\\theta$.']
        ],
        ex: [
          { tag: 'JEE', q: 'If $A = \\begin{bmatrix} 1 & 1 \\\\ 0 & 1 \\end{bmatrix}$, find $A^{50}$.',
            steps: ['$A^2 = \\begin{bmatrix} 1 & 1 + 1 \\\\ 0 & 1 \\end{bmatrix} = \\begin{bmatrix} 1 & 2 \\\\ 0 & 1 \\end{bmatrix}$.', '$A^3 = A^2 A = \\begin{bmatrix} 1 & 3 \\\\ 0 & 1 \\end{bmatrix}$. The pattern suggests $A^n = \\begin{bmatrix} 1 & n \\\\ 0 & 1 \\end{bmatrix}$.', 'It continues: $\\begin{bmatrix} 1 & k \\\\ 0 & 1 \\end{bmatrix}\\begin{bmatrix} 1 & 1 \\\\ 0 & 1 \\end{bmatrix} = \\begin{bmatrix} 1 & k + 1 \\\\ 0 & 1 \\end{bmatrix}$.', 'Put $n = 50$.'],
            ans: '$A^{50} = \\begin{bmatrix} 1 & 50 \\\\ 0 & 1 \\end{bmatrix}$' },
          { tag: 'JEE', q: 'If $A = \\begin{bmatrix} 2 & -1 \\\\ 3 & -2 \\end{bmatrix}$, find $A^{2025}$ and $A^{2026}$.',
            steps: ['$A^2 = \\begin{bmatrix} 4 - 3 & -2 + 2 \\\\ 6 - 6 & -3 + 4 \\end{bmatrix} = \\begin{bmatrix} 1 & 0 \\\\ 0 & 1 \\end{bmatrix} = I$.', 'So $A$ is involutory: every even power is $I$ and every odd power is $A$.', '$A^{2026} = (A^2)^{1013} = I$.', '$A^{2025} = A^{2024} A = I A = A$.'],
            ans: '$A^{2025} = \\begin{bmatrix} 2 & -1 \\\\ 3 & -2 \\end{bmatrix}$ and $A^{2026} = I$.' },
          { tag: 'JEE', q: 'If $A$ is a square matrix with $A^2 = A$, show that $(I + A)^3 - 7A = I$.',
            steps: ['$I$ commutes with $A$, so the binomial expansion is valid: $(I + A)^3 = I + 3A + 3A^2 + A^3$.', '$A^2 = A$ gives $A^3 = A^2 A = A A = A$.', '$(I + A)^3 = I + 3A + 3A + A = I + 7A$.', 'Subtract $7A$.'],
            ans: '$(I + A)^3 - 7A = I$.' }
        ],
        rules: [['To find a high power, compute $A^2$ and $A^3$ first and look for a pattern or a cycle.', 'A guessed pattern must be checked for one more step, as in Example 1.'],
          ['The binomial expansion of $(A + B)^n$ works only when $AB = BA$.', 'It always works for $(I + A)^n$ and $(kI + A)^n$, because $I$ commutes with every matrix.'],
          ['$\\text{tr}(AB) = \\text{tr}(BA)$ even when $AB \\ne BA$.', 'So $AB - BA = I$ is impossible: the left side has trace 0 and the right side has trace $n$.']],
        hooks: [['Idem = same.', 'Idempotent: squaring gives the same matrix, $A^2 = A$.'],
          ['Nil = nothing.', 'Nilpotent: some power is the zero matrix. Involutory: the matrix is its own inverse.']],
        mist: ['Raising each entry to the power $n$. That works only for a diagonal matrix.', 'Using $(A + B)^2 = A^2 + 2AB + B^2$ without checking that $A$ and $B$ commute.', 'Taking $\\text{tr}(AB) = \\text{tr}(A)\\,\\text{tr}(B)$. This is false in general.'],
        board: 'The board uses only $A^2$, $A^3$ and matrix polynomials. The names idempotent, involutory, nilpotent and orthogonal are not in the CBSE syllabus, though $A^T A = I$ can be asked as a verification.',
        jee: 'High powers by pattern or cycle, sums such as $I + A + A^2 + \\dots$, trace conditions, and counting matrices with $A A^T = I$ or a given trace of $A A^T$.',
        sim: 'transform', sim2: 'mult' }
    ],
    SIMS: [
      { id: 'build', icon: '🧱', title: 'Build a matrix from a rule', desc: 'Choose a rule for $a_{ij}$ and the order, and see every entry worked out.' },
      { id: 'mult', icon: '✖️', title: 'Matrix multiplication, step by step', desc: 'Pick an entry of $AB$ and see the row of $A$ and the column of $B$ that make it, then compare $AB$ with $BA$.' },
      { id: 'order', icon: '📐', title: 'Can they be multiplied?', desc: 'Set the orders of $A$ and $B$ and see whether $AB$ and $BA$ exist and what their orders are.' },
      { id: 'split', icon: '🪞', title: 'Symmetric + skew-symmetric splitter', desc: 'Enter a square matrix and see it split into $P = \\frac{1}{2}(A + A^T)$ and $Q = \\frac{1}{2}(A - A^T)$.' },
      { id: 'transform', icon: '🔷', title: 'A 2 × 2 matrix moves the unit square', desc: 'Change $a, b, c, d$ and watch the unit square become a parallelogram, with its area factor.' }
    ],
    S: { br: 'a', bm: 2, bn: 3, bi: 1, bj: 2,
      mm: 23, me: 11, a0: 1, a1: 2, a2: 3, a3: 0, a4: -1, a5: 4, b0: 2, b1: 1, b2: -1, b3: 0, b4: 3, b5: 2,
      om: 2, on: 3, op: 3, oq: 2,
      sn: 3, s0: 2, s1: 4, s2: -6, s3: 7, s4: 3, s5: 5, s6: 1, s7: -2, s8: 4,
      ta: 2, tb: 1, tc: 0.5, td: 1.5 },
    SIM: LAB,
    sheet: [
      { title: 'Types of matrices at a glance', head: ['Type', 'Condition', 'Example'],
        rows: [['Row matrix', 'one row, order $1 \\times n$', '$\\begin{bmatrix} 2 & -1 & 5 \\end{bmatrix}$'],
          ['Column matrix', 'one column, order $m \\times 1$', '$\\begin{bmatrix} 4 \\\\ 0 \\end{bmatrix}$'],
          ['Square matrix', '$m = n$', '$\\begin{bmatrix} 1 & 2 \\\\ 3 & 4 \\end{bmatrix}$'],
          ['Diagonal matrix', 'square, $a_{ij} = 0$ for $i \\ne j$', '$\\begin{bmatrix} 3 & 0 \\\\ 0 & -2 \\end{bmatrix}$'],
          ['Scalar matrix', 'diagonal, all $a_{ii} = k$', '$\\begin{bmatrix} 5 & 0 \\\\ 0 & 5 \\end{bmatrix}$'],
          ['Identity matrix', 'scalar with $k = 1$', '$\\begin{bmatrix} 1 & 0 \\\\ 0 & 1 \\end{bmatrix}$'],
          ['Zero matrix', 'every entry 0, any order', '$\\begin{bmatrix} 0 & 0 & 0 \\\\ 0 & 0 & 0 \\end{bmatrix}$'],
          ['Symmetric', 'square, $A^T = A$', '$\\begin{bmatrix} 1 & 7 \\\\ 7 & 4 \\end{bmatrix}$'],
          ['Skew-symmetric', 'square, $A^T = -A$', '$\\begin{bmatrix} 0 & 3 \\\\ -3 & 0 \\end{bmatrix}$']] },
      { title: 'Number laws that fail for matrices', head: ['With numbers', 'With matrices', 'What to write instead'],
        rows: [['$ab = ba$', '$AB \\ne BA$ in general', 'Keep the order of the factors'],
          ['$ab = 0 \\Rightarrow a = 0$ or $b = 0$', '$AB = O$ with $A \\ne O$, $B \\ne O$ is possible', 'Do not conclude a factor is $O$'],
          ['$ab = ac,\\ a \\ne 0 \\Rightarrow b = c$', 'Cancellation fails unless $A$ is invertible', 'Multiply by $A^{-1}$ on the left, if it exists'],
          ['$(a + b)^2 = a^2 + 2ab + b^2$', '$(A + B)^2 = A^2 + AB + BA + B^2$', 'Use $2AB$ only when $AB = BA$'],
          ['$(ab)^{-1} = a^{-1} b^{-1}$', '$(AB)^{-1} = B^{-1} A^{-1}$', 'Reverse the order, as for $(AB)^T$']],
        note: 'Addition, scalar multiplication, the associative law and the distributive laws all carry over unchanged.' },
      { title: 'Special matrices (JEE, beyond CBSE)', head: ['Name', 'Condition', 'Example'],
        rows: [['Idempotent', '$A^2 = A$', '$\\begin{bmatrix} 1 & 0 \\\\ 0 & 0 \\end{bmatrix}$'],
          ['Involutory', '$A^2 = I$', '$\\begin{bmatrix} 2 & -1 \\\\ 3 & -2 \\end{bmatrix}$'],
          ['Nilpotent', '$A^k = O$ for some $k$', '$\\begin{bmatrix} 0 & 1 \\\\ 0 & 0 \\end{bmatrix}$'],
          ['Orthogonal', '$A A^T = I$', '$\\begin{bmatrix} 0 & -1 \\\\ 1 & 0 \\end{bmatrix}$']] }
    ],
    exam: { lead: 'Matrices questions are won by slow, tidy arithmetic and by never swapping the order of a product.',
      memory: ['The definitions of row, column, square, diagonal, scalar, identity and zero matrices.',
        'The condition for $AB$ to exist and the order of the product.',
        'The laws of the transpose, with $(AB)^T = B^T A^T$.',
        'The definitions $A^T = A$ and $A^T = -A$, and the splitting $A = \\dfrac{1}{2}(A + A^T) + \\dfrac{1}{2}(A - A^T)$.',
        'The definition of an invertible matrix and the five-line proof that the inverse is unique.',
        'The reversal law $(AB)^{-1} = B^{-1} A^{-1}$.'],
      board: ['Write the order of each matrix before multiplying, and show the row-by-column sums for at least the first row.',
        'In a polynomial such as $A^2 - 5A + 7I$, write $7I$ as a matrix. Never add the number 7 to a matrix.',
        'In the symmetric and skew-symmetric question, write $A^T$, then $P$ and $Q$, then state $P^T = P$ and $Q^T = -Q$, and finish with $P + Q = A$.',
        'In proofs, quote the law used at each step: transpose of a product, associative law, or the given condition.',
        'Do not use elementary row operations to find an inverse. They are not in the rationalised syllabus.'],
      jee: ['For a high power, find $A^2$ and $A^3$ and look for a pattern, a cycle ($A^2 = I$) or a collapse ($A^2 = O$ or $A^2 = A$).',
        'Use the trace to test options quickly: $\\text{tr}(AB) = \\text{tr}(BA)$ and the trace of a sum is the sum of traces.',
        'The diagonal entries of $A A^T$ are the sums of squares of the rows of $A$. Many counting questions rest on this.',
        'Expand $(I + A)^n$ by the binomial theorem freely, but expand $(A + B)^n$ that way only if $AB = BA$.',
        'Solve this chapter together with Determinants: most JEE questions need both.'],
      plan: [['Days 1 and 2', 'Topics 1 to 3. Build matrices from rules, learn the types, and solve ten equations of the kind $2A + 3X = 5B$. Use the matrix builder lab.'],
        ['Days 3 and 4', 'Multiplication. Do fifteen products of mixed orders and five polynomial questions, checking orders first with the order checker and the multiplication lab.'],
        ['Days 5 and 6', 'Transpose, symmetric and skew-symmetric matrices and invertible matrices. Write the splitting for three $3 \\times 3$ matrices and the uniqueness proof from memory.'],
        ['Day 7', 'JEE layer: trace, powers and special matrices, then the chapter’s questions from the sample papers in the Past papers tab.']] }
  });
})();
