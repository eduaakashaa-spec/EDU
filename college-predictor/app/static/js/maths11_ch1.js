/* Maths Studio (Class 11), Chapter 1: Sets. Content and labs for the shared engine maths11_core.js. */
(function () {
  'use strict';
  var H = window.M11H, S = H.S;
  var NAVY = '#0e3a8a', OR = '#ff6b0a', INK = '#14213d', GREY = '#5b6785', GREEN = '#1f8b5c', RED = '#c23a3a', VIO = '#6d28d9';
  var SIM = {};
  function yes(b) { return b ? '<b style="color:' + GREEN + '">Yes.</b> ' : '<b style="color:' + RED + '">No.</b> '; }
  function tf(b) { return b ? '<b style="color:' + GREEN + '">True.</b> ' : '<b style="color:' + RED + '">False.</b> '; }
  function out(id, lines) { var o = H.$('#' + id); if (o) o.innerHTML = lines.map(function (l) { return '<div style="margin:5px 0">' + l + '</div>'; }).join(''); }
  function ci(v, lo, hi, d) { v = Math.round(+v); if (!isFinite(v)) v = d; return Math.max(lo, Math.min(hi, v)); }
  /* a set written as plain text, so long lists wrap on a phone */
  function st(a) { return a.length ? '{' + a.join(', ') + '}' : 'φ'; }
  /* a number for TeX: plain minus, no trailing zeros */
  function tn(x) { var v = +(+x).toFixed(2); if (v === 0) v = 0; return String(v); }
  function un(x) { return String(x).replace('-', '−'); }

  /* ---- Venn helpers: two circles A, B in a rectangle U. reg = [only A, both, only B, outside] ---- */
  function vgeo(C, ox, w) {
    var h = C.h, r = Math.min(h * 0.33, w * 0.22), cy = h / 2 + 6, cx = ox + w / 2, d = r * 0.62;
    return { ax: cx - d, bx: cx + d, cy: cy, r: r, x0: ox + 6, y0: 20, x1: ox + w - 6, y1: h - 6 };
  }
  function circ(g, x, y, r) { g.moveTo(x + r, y); g.arc(x, y, r, 0, Math.PI * 2); }
  function vshade(g, V, reg, col) {
    g.fillStyle = col || 'rgba(255,107,10,.35)';
    var rect = function () { g.rect(V.x0, V.y0, V.x1 - V.x0, V.y1 - V.y0); };
    if (reg[1]) { g.save(); g.beginPath(); circ(g, V.ax, V.cy, V.r); g.clip(); g.beginPath(); circ(g, V.bx, V.cy, V.r); g.fill(); g.restore(); }
    if (reg[0]) { g.save(); g.beginPath(); circ(g, V.ax, V.cy, V.r); g.clip(); g.beginPath(); rect(); circ(g, V.bx, V.cy, V.r); g.fill('evenodd'); g.restore(); }
    if (reg[2]) { g.save(); g.beginPath(); circ(g, V.bx, V.cy, V.r); g.clip(); g.beginPath(); rect(); circ(g, V.ax, V.cy, V.r); g.fill('evenodd'); g.restore(); }
    if (reg[3]) { g.save(); g.beginPath(); rect(); circ(g, V.ax, V.cy, V.r); g.clip('evenodd'); g.beginPath(); rect(); circ(g, V.bx, V.cy, V.r); g.fill('evenodd'); g.restore(); }
  }
  function vframe(g, V, la, lb) {
    g.strokeStyle = INK; g.lineWidth = 1.4; g.strokeRect(V.x0, V.y0, V.x1 - V.x0, V.y1 - V.y0);
    g.strokeStyle = NAVY; g.lineWidth = 2; g.beginPath(); circ(g, V.ax, V.cy, V.r); g.stroke(); g.beginPath(); circ(g, V.bx, V.cy, V.r); g.stroke();
    H.lab(g, 'U', V.x0 + 5, V.y0 + 14, INK, 'left', 'bold 13px sans-serif');
    H.lab(g, la || 'A', V.ax - V.r * 0.72, V.cy - V.r * 0.78, NAVY, 'center', 'bold 13px sans-serif');
    H.lab(g, lb || 'B', V.bx + V.r * 0.72, V.cy - V.r * 0.78, NAVY, 'center', 'bold 13px sans-serif');
  }
  /* write the numbers of one region in a small grid around (x, y) */
  function vnums(g, arr, x, y, hot, fnt) {
    var cols = arr.length > 6 ? 3 : arr.length > 1 ? 2 : 1, rows = Math.ceil(arr.length / cols), dx = 19, dy = 15, i;
    for (i = 0; i < arr.length; i++) {
      var c = i % cols, r = Math.floor(i / cols);
      H.lab(g, String(arr[i]), x + (c - (cols - 1) / 2) * dx, y + (r - (rows - 1) / 2) * dy + 4, hot ? INK : GREY, 'center', (hot ? 'bold ' : '') + (fnt || '12px') + ' sans-serif');
    }
  }
  function vouts(g, V, arr, hot) {
    var x = V.x0 + 24, y = V.y1 - 8, i;
    for (i = 0; i < arr.length; i++) {
      if (x > V.x1 - 14) { x = V.x0 + 24; y = V.y0 + 14; }
      H.lab(g, String(arr[i]), x, y, hot ? INK : GREY, 'center', (hot ? 'bold ' : '') + '12px sans-serif'); x += 21;
    }
  }
  function regions(U, inA, inB) {
    var R = [[], [], [], []];
    U.forEach(function (x) { var a = inA(x), b = inB(x); R[a && !b ? 0 : a && b ? 1 : b ? 2 : 3].push(x); });
    return R;
  }
  function pick(R, reg) { var o = []; [0, 1, 2, 3].forEach(function (i) { if (reg[i]) o = o.concat(R[i]); }); return o.sort(function (p, q) { return p - q; }); }

  /* ---- Lab 1: roster form from a rule ---- */
  var RW = ['MATHEMATICS', 'KOLKATA', 'BANANA', 'SCHOOL'];
  function isPrime(n) { if (n < 2) return false; for (var d = 2; d * d <= n; d++) if (n % d === 0) return false; return true; }
  SIM.roster = {
    html: function () {
      return '<div class="oc-ctl">' + H.pills('rr', [['div', 'Divisors of $n$'], ['prime', 'Primes less than $n$'], ['sq', 'Integers with $x^2 < n$'], ['word', 'Letters of a word']]) + '</div>' +
        (S.rr === 'word' ? '<div class="oc-ctl" style="margin-top:6px">' + H.pills('rw', RW.map(function (w) { return [w, w]; }), undefined, 'or') + '</div>' : H.slider('rn', 'the number $n$', 2, 40, 1)) +
        H.canvas('roster-cv', 230) + '<div class="oc-out" id="roster-out"></div>';
    },
    update: function () {
      var C = H.ctx2d('roster-cv'); if (!C) return;
      var g = C.g, mode = S.rr, n = ci(S.rn, 2, 40, 12), cand = [], pass = [], el = [], i, L = [], sb;
      if (mode === 'word') {
        var w = RW.indexOf(S.rw) > -1 ? S.rw : RW[0];
        for (i = 0; i < w.length; i++) { cand.push(w[i]); var first = w.indexOf(w[i]) === i; pass.push(first); if (first) el.push(w[i]); }
        sb = '\\{x : x \\text{ is a letter of the word ' + w + '}\\}';
      } else {
        if (mode === 'div') { for (i = 1; i <= n; i++) { cand.push(i); pass.push(n % i === 0); } sb = '\\{x : x \\in \\mathbb{N} \\text{ and } x \\text{ divides } ' + n + '\\}'; }
        else if (mode === 'prime') { for (i = 1; i < n; i++) { cand.push(i); pass.push(isPrime(i)); } if (!cand.length) { cand.push(1); pass.push(false); } sb = '\\{x : x \\text{ is a prime number and } x < ' + n + '\\}'; }
        else { var k = Math.ceil(Math.sqrt(n)) + 1; for (i = -k; i <= k; i++) { cand.push(i); pass.push(i * i < n); } sb = '\\{x : x \\in \\mathbb{Z} \\text{ and } x^2 < ' + n + '\\}'; }
        cand.forEach(function (c, j) { if (pass[j]) el.push(c); });
      }
      /* chips: every candidate, kept ones in navy, rejected ones in grey (repeats struck through) */
      var cw = mode === 'word' ? 26 : 30, gap = 4, per = Math.max(4, Math.floor((C.w - 16) / (cw + gap))), x0 = 8, y0 = 30;
      H.lab(g, mode === 'word' ? 'Read the word letter by letter' : 'Test each candidate', 8, 16, INK, 'left', 'bold 12px sans-serif');
      for (i = 0; i < cand.length; i++) {
        var cx = x0 + (i % per) * (cw + gap), cy = y0 + Math.floor(i / per) * 30;
        g.fillStyle = pass[i] ? NAVY : '#eef1f7'; g.fillRect(cx, cy, cw, 24);
        H.lab(g, un(cand[i]), cx + cw / 2, cy + 16, pass[i] ? '#fff' : GREY, 'center', 'bold 12px sans-serif');
        if (!pass[i] && mode === 'word') H.line(g, cx + 3, cy + 20, cx + cw - 3, cy + 4, RED, 1.6);
      }
      var yb = y0 + Math.ceil(cand.length / per) * 30 + 14;
      H.labIn(g, mode === 'word' ? 'navy: first time the letter appears   struck out: a repeat' : 'navy: satisfies the rule, so it is an element', 8, Math.min(C.h - 8, yb), GREY, 'left', '11px sans-serif', C.w);
      L.push('<b>Set-builder form:</b> ' + H.tex('A = ' + sb));
      L.push('<b>Roster form:</b> A = ' + (el.length ? st(el.map(un)) : '{ } = φ, the empty set'));
      L.push(H.rich('<b>Number of elements:</b> $n(A) = ' + el.length + '$. ' + (el.length ? 'The set is finite.' : 'No candidate passes the rule, so $A$ is the empty set.')));
      if (mode === 'word') L.push(H.rich('The word has ' + cand.length + ' letters but only ' + el.length + ' different ones. Each element is written once: repeating a letter does not make a new element.'));
      else if (mode === 'sq') L.push(H.rich('Negative integers count too: $(-' + Math.max(1, Math.ceil(Math.sqrt(n)) - 1) + ')^2 = ' + Math.pow(Math.max(1, Math.ceil(Math.sqrt(n)) - 1), 2) + '$. A student who reads $x$ as a natural number loses half the set.'));
      else if (mode === 'prime') L.push(H.rich('$1$ is not a prime number, so it is never an element.' + (n <= 2 ? ' There is no prime below 2.' : '')));
      else L.push(H.rich('Both $1$ and $' + n + '$ divide $' + n + '$, so they are always in the set.' + (el.length === 2 ? ' Here they are the only divisors, so $' + n + '$ is prime.' : '')));
      out('roster-out', L);
    }
  };

  /* ---- Lab 2: subsets of A, and the difference between ∈ and ⊂ ---- */
  var SL = ['a', 'b', 'c', 'd'];
  var SST = {
    el: ['$a \\in A$', function (n) { return n >= 1; }, function (n) { return n >= 1 ? '$a$ is listed in $A$, so it is an element.' : '$A = \\phi$ has no elements at all.'; }, -1],
    set: ['$\\{a\\} \\in A$', function () { return false; }, function () { return 'The elements of $A$ are letters. The set $\\{a\\}$ is not one of them, so it is not an element.'; }, -1],
    sub: ['$\\{a\\} \\subset A$', function (n) { return n >= 1; }, function (n) { return n >= 1 ? 'Every element of $\\{a\\}$, namely $a$, is in $A$.' : '$a$ is not in $\\phi$, so $\\{a\\}$ is not a subset.'; }, 1],
    emp: ['$\\phi \\subset A$', function () { return true; }, function () { return 'The empty set is a subset of every set: it has no element that could fail to be in $A$.'; }, 0],
    empel: ['$\\phi \\in A$', function () { return false; }, function () { return '$\\phi$ would be an element only if it were listed inside the braces of $A$.'; }, -1],
    self: ['$A \\subset A$', function () { return true; }, function () { return 'Every set is a subset of itself. It is not a <i>proper</i> subset.'; }, 'all'],
    ab: ['$\\{a, b\\} \\subset A$', function (n) { return n >= 2; }, function (n) { return n >= 2 ? 'Both $a$ and $b$ are in $A$.' : '$b$ is not in $A$, so $\\{a, b\\}$ is not a subset.'; }, 3]
  };
  SIM.subsets = {
    html: function () {
      return H.slider('sn', 'number of elements $n$ in $A$', 0, 4, 1) +
        '<p class="oc-small" style="margin:6px 0 4px">Decide whether the statement is true, then check:</p><div class="oc-ctl">' + H.pills('ss', Object.keys(SST).map(function (k) { return [k, SST[k][0]]; }), undefined, 'or') + '</div>' +
        H.canvas('subsets-cv', 250) + '<div class="oc-out" id="subsets-out"></div>';
    },
    update: function () {
      var C = H.ctx2d('subsets-cv'); if (!C) return;
      var g = C.g, n = ci(S.sn, 0, 4, 3), T = SST[S.ss] || SST.el, N = 1 << n, m, k, rows = [], i;
      for (k = 0; k <= n; k++) rows.push([]);
      for (m = 0; m < N; m++) { var c = 0, lab = []; for (i = 0; i < n; i++) if (m & (1 << i)) { c++; lab.push(SL[i]); } rows[c].push({ m: m, t: lab.length ? '{' + lab.join(', ') + '}' : 'φ' }); }
      var hot = T[3] === 'all' ? N - 1 : T[3], rh = Math.min(40, (C.h - 40) / (n + 1));
      g.font = 'bold 12px sans-serif';
      for (k = 0; k <= n; k++) {
        var y = 26 + k * rh, ws = rows[k].map(function (s) { return g.measureText(s.t).width + 12; }), tot = ws.reduce(function (a, b) { return a + b + 6; }, -6), x = Math.max(70, (C.w - tot) / 2 + 30);
        H.lab(g, k + (k === 1 ? ' element' : ' elements'), 6, y + 16, GREY, 'left', '11px sans-serif');
        rows[k].forEach(function (s, j) {
          var isA = s.m === N - 1, on = hot === s.m;
          g.fillStyle = on ? OR : isA ? '#fff4ea' : '#eef3ff'; g.fillRect(x, y, ws[j], 24);
          g.strokeStyle = isA ? OR : '#c9d2e3'; g.lineWidth = isA ? 2 : 1; g.strokeRect(x, y, ws[j], 24);
          H.lab(g, s.t, x + ws[j] / 2, y + 16, on ? '#fff' : NAVY, 'center', 'bold 12px sans-serif'); x += ws[j] + 6;
        });
      }
      H.labIn(g, 'orange border: A itself (a subset, but not a proper one)', C.w / 2, C.h - 6, GREY, 'center', '11px sans-serif', C.w);
      var A = n ? '\\{' + SL.slice(0, n).join(', ') + '\\}' : '\\phi', ok = T[1](n);
      out('subsets-out', [
        H.rich('$A = ' + A + '$, so $n(A) = ' + n + '$.'),
        H.rich('<b>Subsets:</b> $2^{n} = 2^{' + n + '} = ' + N + '$ (count the boxes). <b>Proper subsets:</b> $2^{n} - 1 = ' + (N - 1) + '$, all except $A$ itself.'),
        '<b>Statement ' + H.rich(T[0]) + ':</b> ' + tf(ok) + H.rich(T[2](n)),
        H.rich('Rule: $\\in$ joins an <i>element</i> to a set, $\\subset$ joins a <i>set</i> to a set. Ask first what kind of object stands on the left.'),
        H.rich('<b>JEE:</b> the set of all these subsets is the power set $P(A)$, with $n(P(A)) = 2^{' + n + '} = ' + N + '$. The power set is not in the CBSE 2025-26 syllabus.')
      ]);
    }
  };

  /* ---- Lab 3: intervals on the number line ---- */
  var IT = {
    oo: ['$(a, b)$', 'o', 'o'], cc: ['$[a, b]$', 'c', 'c'], co: ['$[a, b)$', 'c', 'o'], oc: ['$(a, b]$', 'o', 'c'],
    gt: ['$(a, \\infty)$', 'o', 'i'], ge: ['$[a, \\infty)$', 'c', 'i'], lt: ['$(-\\infty, b)$', 'i', 'o'], le: ['$(-\\infty, b]$', 'i', 'c']
  };
  SIM.interval = {
    html: function () {
      return '<div class="oc-ctl">' + H.pills('it', Object.keys(IT).map(function (k) { return [k, IT[k][0]]; })) + '</div>' +
        H.slider('ia', 'left end $a$', -5, 5, 0.5) + H.slider('ib', 'right end $b$', -5, 5, 0.5) + H.slider('ix', 'test number $x$', -6, 6, 0.25) +
        H.canvas('interval-cv', 170) + '<div class="oc-out" id="interval-out"></div>';
    },
    update: function () {
      var C = H.ctx2d('interval-cv'); if (!C) return;
      var g = C.g, T = IT[S.it] || IT.co, a = +S.ia, b = +S.ib, x = +S.ix, L = T[1], R = T[2];
      if (L === 'i') a = -Infinity; if (R === 'i') b = Infinity;
      var X = function (v) { return 24 + (v + 6.5) / 13 * (C.w - 48); }, y = C.h / 2 + 10, i;
      var empty = isFinite(a) && isFinite(b) && (a > b || (a === b && !(L === 'c' && R === 'c')));
      H.line(g, 10, y, C.w - 10, y, INK, 1.4);
      for (i = -6; i <= 6; i++) { H.line(g, X(i), y - 5, X(i), y + 5, INK, 1); H.lab(g, un(i), X(i), y + 20, GREY, 'center', '11px sans-serif'); }
      if (!empty) {
        var xa = isFinite(a) ? X(a) : 12, xb = isFinite(b) ? X(b) : C.w - 12;
        g.strokeStyle = OR; g.lineWidth = 6; g.beginPath(); g.moveTo(xa, y); g.lineTo(xb, y); g.stroke();
        if (!isFinite(a)) H.arrow(g, xa + 20, y, 8, y, OR, 4);
        if (!isFinite(b)) H.arrow(g, xb - 20, y, C.w - 8, y, OR, 4);
        [[a, L], [b, R]].forEach(function (e) { if (!isFinite(e[0])) return; var px = X(e[0]); if (e[1] === 'c') H.dot(g, px, y, OR, 7); else { H.dot(g, px, y, '#fff', 7); g.strokeStyle = OR; g.lineWidth = 2.5; g.beginPath(); g.arc(px, y, 7, 0, 7); g.stroke(); } });
      } else H.labIn(g, 'This interval is empty: no number fits', C.w / 2, y - 28, RED, 'center', 'bold 12px sans-serif', C.w);
      var inL = L === 'i' || (L === 'c' ? x >= a : x > a), inR = R === 'i' || (R === 'c' ? x <= b : x < b), inside = !empty && inL && inR;
      H.arrow(g, X(x), y - 40, X(x), y - 10, inside ? GREEN : RED, 2);
      H.labIn(g, 'x = ' + H.fx(x, 2), X(x), y - 46, inside ? GREEN : RED, 'center', 'bold 12px sans-serif', C.w);
      H.labIn(g, 'filled dot: end included   hollow dot: end left out', C.w / 2, C.h - 6, GREY, 'center', '11px sans-serif', C.w);
      var as = tn(+S.ia), bs = tn(+S.ib), xs = tn(x), lo = L === 'i' ? '' : as + (L === 'c' ? ' \\le ' : ' < '), hi = R === 'i' ? '' : (R === 'c' ? ' \\le ' : ' < ') + bs;
      var nota = (L === 'i' ? '(-\\infty' : (L === 'c' ? '[' : '(') + as) + ', ' + (R === 'i' ? '\\infty)' : bs + (R === 'c' ? ']' : ')'));
      var Ls = ['<b>Interval:</b> ' + H.tex(nota) + ' ' + H.tex('= \\{x \\in \\mathbb{R} : ' + (L === 'i' ? 'x' + hi : lo + 'x' + hi) + '\\}')];
      if (empty) Ls.push(H.rich('With $a = ' + as + '$ and $b = ' + bs + '$ no real number satisfies both inequalities, so the interval is the empty set. Choose $a < b$.'));
      else if (isFinite(a) && isFinite(b)) Ls.push(H.rich('Length $= b - a = ' + bs + ' - ' + (a < 0 ? '(' + as + ')' : as) + ' = ' + tn(b - a) + '$. The length is the same for all four bracket types; only the ends change.'));
      else Ls.push(H.rich('$\\infty$ is not a real number, so it always takes a round bracket.'));
      var why = [];
      var fail = !inL || !inR;
      if (L !== 'i' && (!fail || !inL)) why.push(inL ? '$' + xs + (L === 'c' ? ' \\ge ' : ' > ') + as + '$' : (x === a ? '$x = ' + as + '$ is the left end, which a round bracket leaves out' : '$' + xs + ' < ' + as + '$, so $x$ is to the left of the interval'));
      if (R !== 'i' && (!fail || !inR)) why.push(inR ? '$' + xs + (R === 'c' ? ' \\le ' : ' < ') + bs + '$' : (x === b ? '$x = ' + bs + '$ is the right end, which a round bracket leaves out' : '$' + xs + ' > ' + bs + '$, so $x$ is to the right of the interval'));
      Ls.push('<b>Is ' + H.tex('x = ' + xs) + ' in it?</b> ' + yes(inside) + (empty ? 'The interval has no elements.' : H.rich(why.join(' and ') + '.')));
      out('interval-out', Ls);
    }
  };

  /* ---- Lab 4: union, intersection, difference, complement with actual elements ---- */
  var VO = {
    u: ['$A \\cup B$', [1, 1, 1, 0], 'in $A$ or in $B$ (or both)'], i: ['$A \\cap B$', [0, 1, 0, 0], 'in both $A$ and $B$'],
    ab: ['$A - B$', [1, 0, 0, 0], 'in $A$ but not in $B$'], ba: ['$B - A$', [0, 0, 1, 0], 'in $B$ but not in $A$'],
    ca: ["$A^{\\prime}$", [0, 0, 1, 1], 'in $U$ but not in $A$'], cu: ["$(A \\cup B)^{\\prime}$", [0, 0, 0, 1], 'in $U$ but in neither $A$ nor $B$'],
    ci: ["$(A \\cap B)^{\\prime}$", [1, 0, 1, 1], 'in $U$ but not in both'], sd: ['$(A - B) \\cup (B - A)$', [1, 0, 1, 0], 'in exactly one of $A$ and $B$']
  };
  SIM.venn = {
    html: function () {
      return '<div class="oc-ctl">' + H.pills('vo', Object.keys(VO).map(function (k) { return [k, VO[k][0]]; })) + '</div>' +
        H.slider('vN', '$U = \\{1, 2, \\dots, N\\}$, $N$', 10, 20, 1) + H.slider('va', '$A$: multiples of', 2, 5, 1) + H.slider('vb', '$B$: multiples of', 2, 6, 1) +
        H.canvas('venn-cv', 260) + '<div class="oc-out" id="venn-out"></div>';
    },
    update: function () {
      var C = H.ctx2d('venn-cv'); if (!C) return;
      var g = C.g, N = ci(S.vN, 10, 20, 12), a = ci(S.va, 2, 5, 2), b = ci(S.vb, 2, 6, 3), O = VO[S.vo] || VO.u, U = [], i;
      for (i = 1; i <= N; i++) U.push(i);
      var R = regions(U, function (x) { return x % a === 0; }, function (x) { return x % b === 0; }), V = vgeo(C, 0, C.w), res = pick(R, O[1]);
      vshade(g, V, O[1]); vframe(g, V);
      vnums(g, R[0], V.ax - V.r * 0.42, V.cy, O[1][0]); vnums(g, R[1], (V.ax + V.bx) / 2, V.cy, O[1][1]); vnums(g, R[2], V.bx + V.r * 0.42, V.cy, O[1][2]); vouts(g, V, R[3], O[1][3]);
      var A = pick(R, [1, 1, 0, 0]), B = pick(R, [0, 1, 1, 0]);
      out('venn-out', [
        'U = ' + st(U),
        H.rich('$A$ = multiples of ' + a + ' = ' + st(A) + '; $B$ = multiples of ' + b + ' = ' + st(B)),
        H.rich('<b>' + O[0] + '</b> holds the elements ' + O[2] + ':'),
        H.rich(O[0] + ' = ' + st(res) + ', so $n = ' + res.length + '$.' + (res.length ? '' : ' The result is the empty set.')),
        H.rich(a === b ? 'Here $A = B$: the circles hold the same elements, so $A - B = B - A = \\phi$.' : R[1].length ? 'Common elements are the multiples of both ' + a + ' and ' + b + ': ' + st(R[1]) + '.' : 'No number up to ' + N + ' is a multiple of both, so $A \\cap B = \\phi$: $A$ and $B$ are disjoint.'),
        H.rich('Check: $n(A \\cup B) = n(A) + n(B) - n(A \\cap B) = ' + A.length + ' + ' + B.length + ' - ' + R[1].length + ' = ' + (A.length + B.length - R[1].length) + '$.')
      ]);
    }
  };

  /* ---- Lab 5: laws of complements, with the tempting wrong version ---- */
  var LU = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10], LR = [[1, 2, 3], [4, 5, 6], [7, 8], [9, 10]];
  var LP = { A: [1, 1, 0, 0], B: [0, 1, 1, 0], Ac: [0, 0, 1, 1], Bc: [1, 0, 0, 1], AuB: [1, 1, 1, 0], AnB: [0, 1, 0, 0] };
  var LT = { A: 'A', B: 'B', Ac: "A^{\\prime}", Bc: "B^{\\prime}", AuB: 'A \\cup B', AnB: 'A \\cap B' };
  var LW = {
    dm1: { lhs: ["(A \\cup B)^{\\prime}", [0, 0, 0, 1], ['AuB']], ok: ["A^{\\prime} \\cap B^{\\prime}", [0, 0, 0, 1], ['Ac', 'Bc']], wr: ["A^{\\prime} \\cup B^{\\prime}", [1, 0, 1, 1], ['Ac', 'Bc']] },
    dm2: { lhs: ["(A \\cap B)^{\\prime}", [1, 0, 1, 1], ['AnB']], ok: ["A^{\\prime} \\cup B^{\\prime}", [1, 0, 1, 1], ['Ac', 'Bc']], wr: ["A^{\\prime} \\cap B^{\\prime}", [0, 0, 0, 1], ['Ac', 'Bc']] },
    diff: { lhs: ['A - B', [1, 0, 0, 0], ['A', 'B']], ok: ["A \\cap B^{\\prime}", [1, 0, 0, 0], ['Bc']], wr: ["A^{\\prime} \\cap B", [0, 0, 1, 0], ['Ac']] },
    cc: { lhs: ["(A^{\\prime})^{\\prime}", [1, 1, 0, 0], ['Ac']], ok: ['A', [1, 1, 0, 0], ['A']], wr: ["A^{\\prime}", [0, 0, 1, 1], ['Ac']] }
  };
  function lset(reg) { return pick(LR, reg); }
  SIM.laws = {
    html: function () {
      return '<div class="oc-ctl">' + H.pills('lw', [['dm1', "$(A \\cup B)^{\\prime}$"], ['dm2', "$(A \\cap B)^{\\prime}$"], ['diff', '$A - B$'], ['cc', "$(A^{\\prime})^{\\prime}$"]]) + '</div>' +
        '<div class="oc-ctl" style="margin-top:6px">' + H.pills('lv', [['ok', 'Compare with the correct law'], ['wr', 'Compare with the common wrong answer']], undefined, 'or') + '</div>' +
        H.canvas('laws-cv', 230) + '<div class="oc-out" id="laws-out"></div>';
    },
    update: function () {
      var C = H.ctx2d('laws-cv'); if (!C) return;
      var g = C.g, W = LW[S.lw] || LW.dm1, rh = S.lv === 'wr' ? W.wr : W.ok, hw = C.w / 2;
      [[W.lhs, 0], [rh, hw]].forEach(function (p) {
        var V = vgeo(C, p[1], hw); V.y0 = 26; vshade(g, V, p[0][1], p[1] ? (S.lv === 'wr' ? 'rgba(194,58,58,.32)' : 'rgba(31,139,92,.32)') : 'rgba(255,107,10,.35)'); vframe(g, V);
        var f = hw < 200 ? '10px' : '12px';
        vnums(g, LR[0], V.ax - V.r * 0.42, V.cy, p[0][1][0], f); vnums(g, LR[1], (V.ax + V.bx) / 2, V.cy, p[0][1][1], f); vnums(g, LR[2], V.bx + V.r * 0.42, V.cy, p[0][1][2], f); vouts(g, V, LR[3], p[0][1][3]);
        H.labIn(g, p[1] ? 'right side' : 'left side', p[1] + hw / 2, 14, p[1] ? (S.lv === 'wr' ? RED : GREEN) : OR, 'center', 'bold 12px sans-serif', C.w);
      });
      var lhs = lset(W.lhs[1]), r = lset(rh[1]), same = lhs.join() === r.join(), L = [];
      L.push(H.rich('$U = \\{1, 2, \\dots, 10\\}$, $A = \\{1, 2, 3, 4, 5, 6\\}$, $B = \\{4, 5, 6, 7, 8\\}$.'));
      var parts = W.lhs[2].concat(rh[2]).filter(function (k, i, a) { return a.indexOf(k) === i; });
      L.push(parts.map(function (k) { return H.tex(LT[k]) + ' = ' + st(lset(LP[k])); }).join(', &nbsp; '));
      L.push('<b>Left:</b> ' + H.tex(W.lhs[0]) + ' = ' + st(lhs) + ' &nbsp; <b>Right:</b> ' + H.tex(rh[0]) + ' = ' + st(r));
      L.push(same ? '<b style="color:' + GREEN + '">Equal.</b> ' + H.rich(S.lv === 'wr' ? 'Equal here, but not in general.' : 'The shaded regions match, so the law holds for every choice of $A$ and $B$, not just this one.')
        : '<b style="color:' + RED + '">Not equal.</b> ' + H.rich('The shaded regions differ. This is the mistake to avoid: ' + '$' + W.lhs[0] + ' \\ne ' + rh[0] + '$ in general.'));
      if (S.lw === 'dm1' || S.lw === 'dm2') L.push(H.rich('De Morgan’s laws: the complement of a union is the intersection of the complements, and the other way round. Break the bar, change the sign.'));
      else if (S.lw === 'diff') L.push(H.rich('$A - B$ keeps what is in $A$ and throws out what is in $B$: that is $A$ together with "not $B$".'));
      else L.push(H.rich('Taking the complement twice brings you back to the set you started with.'));
      out('laws-out', L);
    }
  };

  /* ---- Lab 6: counting with a Venn diagram (survey problems) ---- */
  SIM.count = {
    html: function () {
      return H.slider('ct', 'families surveyed $n(U)$', 30, 120, 5) + H.slider('cA', 'read an English paper $n(A)$', 0, 120, 1) + H.slider('cB', 'read a Hindi paper $n(B)$', 0, 120, 1) + H.slider('cAB', 'read both $n(A \\cap B)$', 0, 60, 1) +
        H.canvas('count-cv', 240) + '<div class="oc-out" id="count-out"></div>';
    },
    update: function () {
      var C = H.ctx2d('count-cv'); if (!C) return;
      var g = C.g, T = ci(S.ct, 30, 120, 60), a = ci(S.cA, 0, 120, 35), b = ci(S.cB, 0, 120, 30), ab = ci(S.cAB, 0, 60, 15), V = vgeo(C, 0, C.w);
      var oA = a - ab, oB = b - ab, uni = a + b - ab, none = T - uni, bad = [];
      if (ab > a || ab > b) bad.push('the number reading both (' + ab + ') cannot be more than the number reading either paper (' + Math.min(a, b) + ').');
      if (!bad.length && uni > T) bad.push('$n(A \\cup B) = ' + uni + '$ is more than the ' + T + ' families surveyed. Raise $n(A \\cap B)$ or lower $n(A)$ or $n(B)$.');
      vshade(g, V, [1, 0, 0, 0], 'rgba(14,58,138,.16)'); vshade(g, V, [0, 1, 0, 0], 'rgba(255,107,10,.38)'); vshade(g, V, [0, 0, 1, 0], 'rgba(31,139,92,.2)'); vframe(g, V, 'English', 'Hindi');
      var big = 'bold 15px sans-serif', col = bad.length ? RED : INK;
      H.lab(g, String(oA), V.ax - V.r * 0.42, V.cy + 5, col, 'center', big); H.lab(g, String(ab), (V.ax + V.bx) / 2, V.cy + 5, col, 'center', big); H.lab(g, String(oB), V.bx + V.r * 0.42, V.cy + 5, col, 'center', big);
      H.labIn(g, 'neither: ' + none, V.x1 - 8, V.y1 - 8, col, 'right', 'bold 12px sans-serif', C.w);
      var L = [];
      if (bad.length) { L.push('<b style="color:' + RED + '">These numbers cannot happen:</b> ' + H.rich(bad[0])); L.push(H.rich('Every region of a Venn diagram must hold zero or more families. A negative region means the data contradict each other.')); out('count-out', L); return; }
      L.push(H.rich('<b>Fill the middle first:</b> both papers $= n(A \\cap B) = ' + ab + '$.'));
      L.push(H.rich('English only $= n(A) - n(A \\cap B) = ' + a + ' - ' + ab + ' = ' + oA + '$. Hindi only $= ' + b + ' - ' + ab + ' = ' + oB + '$.'));
      L.push(H.rich('At least one paper: $n(A \\cup B) = n(A) + n(B) - n(A \\cap B) = ' + a + ' + ' + b + ' - ' + ab + ' = ' + uni + '$.'));
      L.push(H.rich('Neither: $n((A \\cup B)^{\\prime}) = n(U) - n(A \\cup B) = ' + T + ' - ' + uni + ' = ' + none + '$. Exactly one paper: $' + oA + ' + ' + oB + ' = ' + (oA + oB) + '$.'));
      L.push(H.rich('Adding $n(A) + n(B) = ' + (a + b) + '$ counts the ' + ab + ' families who read both twice. That is why $n(A \\cap B)$ is subtracted once.'));
      out('count-out', L);
    }
  };

  M11start({
    id: 'ch1', n: 1, title: 'Sets',
    start: {
      lead: 'Sets are the language of the whole Class 11 course: domains, ranges, solution sets of inequalities, sample spaces in probability are all sets. The chapter is short and scoring if you are exact with symbols. Most lost marks come from mixing up $\\in$ and $\\subset$, wrong brackets on intervals, and complements taken without the universal set.',
      steps: [
        ['Learn the two forms.', 'Convert between roster form and set-builder form until it is automatic. Each element is written once.'],
        ['Know the kinds of sets.', 'Empty, finite, infinite and equal sets, with one example of each that you can write in a line.'],
        ['Subsets and intervals.', 'Separate $\\in$ (element of) from $\\subset$ (subset of). Practise writing intervals both as brackets and in set-builder form.'],
        ['Draw before you compute.', 'For every union, intersection, difference or complement, sketch a Venn diagram and shade the answer. Then list the elements.'],
        ['Prove laws with elements.', 'Short proofs such as $A - B = A \\cap B^{\\prime}$ start with "Let $x \\in$ ..." and use only definitions.'],
        ['Use the labs.', 'Test candidates for a rule, check statements about subsets, move interval ends, and shade De Morgan’s laws until you can predict the picture.'],
        ['Counting problems last.', 'The formula $n(A \\cup B) = n(A) + n(B) - n(A \\cap B)$ with survey problems. CBSE assesses these only formatively in 2025-26; JEE uses them often.']
      ],
      note: 'CBSE 2025-26 lists: sets and their representations, empty set, finite and infinite sets, equal sets, subsets, subsets of the real numbers (intervals), universal set, Venn diagrams, union and intersection, difference, complement and its properties. Practical problems on union and intersection of two sets are to be assessed only formatively (class activities, not the annual written paper), so Topic 8 is marked formative and JEE. The power set is not in the CBSE syllabus and appears here only as a JEE note.',
      facts: [
        ['A \\subset B \\iff (x \\in A \\Rightarrow x \\in B)', 'Subset'],
        ['2^{n}', 'Number of subsets of a set with $n$ elements'],
        ['A - B = A \\cap B^{\\prime}', 'Difference through complement'],
        ["(A \\cup B)^{\\prime} = A^{\\prime} \\cap B^{\\prime}", 'De Morgan’s first law'],
        ["(A \\cap B)^{\\prime} = A^{\\prime} \\cup B^{\\prime}", 'De Morgan’s second law'],
        ['n(A \\cup B) = n(A) + n(B) - n(A \\cap B)', 'Counting two sets']
      ],
      board: ['Short answers and one proof', 'In the school annual exam this chapter usually gives 1-mark MCQs on representation, subsets and intervals, short answers that ask you to find unions, intersections, differences and complements of given sets, and a 2 or 3-mark proof of a set identity using elements or a Venn diagram.'],
      jee: 'JEE Main joins this chapter with relations. Expect counting with $n(A \\cup B)$ and three-set problems, the number of subsets, and sets defined by equations or inequalities that you must first write in roster form.'
    },
    T: [
      {
        id: 'rep', icon: '📝', name: 'Sets and their representations',
        idea: 'A set is a well-defined collection of objects: for any object we can say for certain whether it belongs or not. "Rivers of India" is a set; "the five best batsmen in India" is not, because "best" is a matter of opinion. The objects are the elements of the set. We write a set in two ways: roster form, which lists the elements inside braces, and set-builder form, which states the property the elements share.',
        f: [
          ['a \\in A,\\quad b \\notin A', '$a$ belongs to $A$; $b$ does not belong to $A$.'],
          ['A = \\{1, 2, 3, 6\\}', 'Roster form: elements inside braces, separated by commas. Each element is written once and the order does not matter.'],
          ['A = \\{x : x \\in \\mathbb{N},\\ x \\text{ divides } 6\\}', 'Set-builder form. The colon is read "such that".'],
          ['\\mathbb{N},\\ \\mathbb{Z},\\ \\mathbb{Q},\\ \\mathbb{R},\\ \\mathbb{T}', 'Natural numbers, integers, rational numbers, real numbers, irrational numbers. $\\mathbb{Z}^{+}$, $\\mathbb{Q}^{+}$, $\\mathbb{R}^{+}$ are the positive ones.'],
          ['\\mathbb{Q} = \\left\\{\\dfrac{p}{q} : p, q \\in \\mathbb{Z},\\ q \\ne 0\\right\\}', 'The rational numbers in set-builder form.']
        ],
        ex: [
          { q: 'Write $A = \\{x : x \\text{ is a positive integer and } x^2 < 40\\}$ in roster form.',
            steps: ['Square the positive integers in order: $1, 4, 9, 16, 25, 36, 49, \\dots$', '$6^2 = 36 < 40$ but $7^2 = 49 > 40$, and every larger integer gives a larger square.', 'So the elements are $1, 2, 3, 4, 5, 6$.'],
            ans: '$A = \\{1, 2, 3, 4, 5, 6\\}$.' },
          { q: 'Write $B = \\{1, 4, 9, 16, 25, \\dots\\}$ in set-builder form.',
            steps: ['Look for the pattern: $1 = 1^2$, $4 = 2^2$, $9 = 3^2$, $16 = 4^2$, $25 = 5^2$.', 'Each element is the square of a natural number, and the dots say the pattern goes on.'],
            ans: '$B = \\{x : x = n^2,\\ n \\in \\mathbb{N}\\}$.' },
          { tag: 'Class 11 exam, 1 mark', q: 'Write the set of letters of the word KOLKATA in roster form.',
            steps: ['The letters in order are K, O, L, K, A, T, A.', 'K and A appear twice, but an element is written only once.'],
            ans: '$\\{K, O, L, A, T\\}$, a set with 5 elements.' }
        ],
        rules: [
          ['Each element is written once, in any order.', 'Writing a repeat is not wrong but adds nothing: $\\{1, 1, 2\\}$ and $\\{2, 1\\}$ are the same set with 2 elements.'],
          ['Use set-builder form for large or infinite sets.', 'An infinite set can be written in roster form only when the pattern is clear, as in $\\{1, 3, 5, \\dots\\}$.'],
          ['A collection is a set only if membership is definite.', '"Tall students of Class 11" is not a set; "students of Class 11 taller than 160 cm" is.']
        ],
        hooks: [
          ['Roster is like the class register.', 'Every name is written once, and changing the order does not change who is in the class.'],
          ['The colon means "such that".', 'Read $\\{x : x \\text{ is prime}\\}$ as "the set of all $x$ such that $x$ is prime".']
        ],
        mist: [
          'Writing repeated letters or numbers in roster form and then counting them as separate elements.',
          'Using round or square brackets for a set. Sets use braces $\\{\\ \\}$; brackets are for ordered pairs and intervals.',
          'Taking $0$ as a natural number. In NCERT $\\mathbb{N} = \\{1, 2, 3, \\dots\\}$.',
          'Forgetting negative integers when the set is defined over $\\mathbb{Z}$, as in $\\{x \\in \\mathbb{Z} : x^2 < 10\\}$.'
        ],
        board: 'One-mark questions: decide whether a collection is a set, convert between roster and set-builder forms, or match sets given in the two forms.',
        jee: 'Not asked on its own, but almost every set question starts with writing a set from a condition (an equation, an inequality or divisibility) in roster form.',
        sim: 'roster'
      },
      {
        id: 'types', icon: '🫙', name: 'Empty, finite, infinite and equal sets',
        idea: 'A set with no element is the empty set, written $\\phi$ or $\\{\\ \\}$. A set is finite if counting its elements comes to an end; the count is written $n(A)$. Otherwise the set is infinite. Two sets are equal when they have exactly the same elements, whatever order or repeats are used to write them.',
        f: [
          ['\\phi = \\{\\ \\}', 'The empty set, also called the void set. Example: $\\{x : x \\in \\mathbb{N},\\ 1 < x < 2\\}$.'],
          ['n(\\phi) = 0', '$n(A)$ is the number of different elements of a finite set $A$.'],
          ['\\{0\\} \\ne \\phi,\\quad \\{\\phi\\} \\ne \\phi', '$\\{0\\}$ and $\\{\\phi\\}$ each have one element, so they are not empty.'],
          ['A = B \\iff (x \\in A \\Leftrightarrow x \\in B)', 'Equal sets: every element of $A$ is in $B$ and every element of $B$ is in $A$.'],
          ['\\mathbb{N},\\quad \\{x \\in \\mathbb{R} : 0 < x < 1\\}', 'Infinite sets. An interval of real numbers with two different ends is always infinite.']
        ],
        ex: [
          { q: 'Which of these are empty? (i) $\\{x : x \\text{ is an even prime number}\\}$ (ii) $\\{x : x \\in \\mathbb{N},\\ x < 5 \\text{ and } x > 7\\}$ (iii) $\\{x : x \\in \\mathbb{R},\\ x^2 = -1\\}$',
            steps: ['(i) $2$ is even and prime, so the set is $\\{2\\}$. Not empty.', '(ii) No natural number is both less than 5 and greater than 7. Empty.', '(iii) The square of a real number is never negative. Empty.'],
            ans: '(ii) and (iii) are empty; (i) is $\\{2\\}$.' },
          { tag: 'Class 11 exam, 1 mark', q: 'Are $A = \\{x : x \\text{ is a letter of the word FOLLOW}\\}$ and $B = \\{x : x \\text{ is a letter of the word WOLF}\\}$ equal?',
            steps: ['Roster forms: $A = \\{F, O, L, W\\}$, since repeated letters are written once.', '$B = \\{W, O, L, F\\}$.', 'Both have exactly the elements $F, O, L, W$; the order does not matter.'],
            ans: 'Yes, $A = B$.' },
          { q: 'State whether each set is finite or infinite: (i) the districts of Tamil Nadu (ii) the lines through a given point (iii) $\\{x \\in \\mathbb{N} : x \\text{ divides } 120\\}$.',
            steps: ['(i) The districts can be counted to an end, so the set is finite.', '(ii) Through a point we can draw lines in every direction, without end. Infinite.', '(iii) A positive number has only finitely many divisors. Finite.'],
            ans: '(i) finite, (ii) infinite, (iii) finite.' }
        ],
        rules: [
          ['Finite means the counting ends, not that the set is small.', 'The set of people in India is huge but finite. The set of points on a 1 cm segment is infinite.'],
          ['Equal sets have the same elements.', 'The same number of elements is not enough: $\\{1, 2\\}$ and $\\{3, 4\\}$ both have 2 elements but are not equal.'],
          ['There is only one empty set.', 'Every set with no elements is $\\phi$: $\\{x \\in \\mathbb{R} : x^2 = -1\\} = \\{x \\in \\mathbb{N} : x < 1\\}$.']
        ],
        hooks: [
          ['$\\phi$ is an empty box.', '$\\{\\phi\\}$ is a box holding an empty box, so $n(\\{\\phi\\}) = 1$ while $n(\\phi) = 0$.'],
          ['Same guest list, same set.', 'Two lists that invite exactly the same people are the same party, whatever the order of names.']
        ],
        mist: [
          'Writing $\\phi = \\{0\\}$ or $\\phi = \\{\\phi\\}$.',
          'Writing $n(\\{1, 1, 2\\}) = 3$. Repeats are not counted.',
          'Saying two sets are equal because they have the same number of elements.'
        ],
        board: 'One-mark MCQs and true or false items: which set is empty, which is finite, whether two sets written in different forms are equal.',
        jee: 'Sets defined by equations with no real solution are empty. Spotting this is often the key step in a JEE option.',
        sim: 'roster'
      },
      {
        id: 'sub', icon: '🪆', name: 'Subsets',
        idea: '$A$ is a subset of $B$ when every element of $A$ is also an element of $B$. The symbol $\\in$ joins an element to a set; the symbol $\\subset$ joins a set to a set. NCERT uses $A \\subset B$ to allow $A = B$; if $A \\subset B$ and $A \\ne B$, then $A$ is a proper subset of $B$. Every set has two subsets for free: $\\phi$ and itself.',
        f: [
          ['A \\subset B \\iff (a \\in A \\Rightarrow a \\in B)', 'Definition of a subset. $B$ is then a superset of $A$.'],
          ['A = B \\iff A \\subset B \\text{ and } B \\subset A', 'The standard way to prove two sets are equal.'],
          ['\\phi \\subset A,\\quad A \\subset A', 'True for every set $A$.'],
          ['\\mathbb{N} \\subset \\mathbb{Z} \\subset \\mathbb{Q} \\subset \\mathbb{R}', 'The number systems as subsets of the reals. Also $\\mathbb{T} \\subset \\mathbb{R}$, and $\\mathbb{Q}$ and $\\mathbb{T}$ have no common element.'],
          ['2^{m},\\quad 2^{m} - 1', 'If $n(A) = m$, then $A$ has $2^{m}$ subsets and $2^{m} - 1$ proper subsets. Each element is either in or out of a subset: two choices per element.'],
          ['n(P(A)) = 2^{m}', 'JEE: the power set $P(A) = \\{S : S \\subset A\\}$, the set of all subsets of $A$. Not in the CBSE 2025-26 syllabus.']
        ],
        ex: [
          { tag: 'Class 11 exam', q: 'Let $A = \\{1, 2, \\{3, 4\\}, 5\\}$. Which are correct? (i) $\\{3, 4\\} \\subset A$ (ii) $\\{3, 4\\} \\in A$ (iii) $\\{\\{3, 4\\}\\} \\subset A$ (iv) $1 \\subset A$ (v) $\\{1, 2, 5\\} \\subset A$ (vi) $\\phi \\subset A$',
            steps: ['List the elements of $A$: $1$, $2$, the set $\\{3, 4\\}$, and $5$. Note that $3$ and $4$ on their own are not elements.', '(i) $3 \\notin A$, so $\\{3, 4\\} \\not\\subset A$. Incorrect.', '(ii) $\\{3, 4\\}$ is one of the listed elements. Correct.', '(iii) The only element of $\\{\\{3, 4\\}\\}$ is $\\{3, 4\\}$, which is in $A$. Correct.', '(iv) $1$ is an element, not a set; $\\subset$ needs a set on the left. Incorrect (write $1 \\in A$ or $\\{1\\} \\subset A$).', '(v) $1, 2, 5$ are all in $A$. Correct.', '(vi) The empty set is a subset of every set. Correct.'],
            ans: '(ii), (iii), (v) and (vi) are correct; (i) and (iv) are incorrect.' },
          { q: 'Write all the subsets of $\\{a, b, c\\}$.',
            steps: ['No element: $\\phi$.', 'One element: $\\{a\\}, \\{b\\}, \\{c\\}$.', 'Two elements: $\\{a, b\\}, \\{a, c\\}, \\{b, c\\}$.', 'Three elements: $\\{a, b, c\\}$.', 'Count: $1 + 3 + 3 + 1 = 8 = 2^3$.'],
            ans: '$8$ subsets; all except $\\{a, b, c\\}$ itself are proper, so there are $7$ proper subsets.' },
          { tag: 'JEE', q: 'A set has $63$ proper subsets. How many elements does it have, and how many elements does its power set have?',
            steps: ['Proper subsets $= 2^{n} - 1 = 63$, so $2^{n} = 64 = 2^6$.', 'Hence $n = 6$.', 'The power set has one element for each subset: $2^6 = 64$.'],
            ans: '$6$ elements; the power set has $64$ elements.' }
        ],
        rules: [
          ['$\\in$ for an element, $\\subset$ for a set.', 'When a set is itself an element, both can hold: if $A = \\{1, \\{1\\}\\}$ then $\\{1\\} \\in A$ and $\\{1\\} \\subset A$.'],
          ['$\\phi$ is a subset of every set.', 'But $\\phi$ is an element of $A$ only when $\\phi$ is listed inside $A$.'],
          ['$n$ elements give $2^{n}$ subsets.', 'Only $\\phi$ has no proper subset: $2^0 - 1 = 0$.']
        ],
        hooks: [
          ['In or out, two choices each.', 'Building a subset of $\\{a, b, c\\}$ is three yes-or-no questions: $2 \\times 2 \\times 2 = 8$.'],
          ['$\\subset$ looks like a cup holding a set.', 'It only ever holds a set, never a bare element.']
        ],
        mist: [
          'Writing $2 \\subset \\{1, 2, 3\\}$ instead of $2 \\in \\{1, 2, 3\\}$ or $\\{2\\} \\subset \\{1, 2, 3\\}$.',
          'Forgetting $\\phi$ and the set itself when listing subsets.',
          'Counting proper subsets as $2^{n} - 2$. Only $A$ itself is excluded, so it is $2^{n} - 1$.'
        ],
        board: 'True or false items on $\\in$ and $\\subset$ for a set that has a set among its elements, and "write all subsets" questions.',
        jee: 'Counting subsets with a condition, for example subsets of $\\{1, 2, \\dots, 10\\}$ that contain $1$ but not $2$: $2^{8}$. The power set appears in statement questions.',
        sim: 'subsets'
      },
      {
        id: 'int', icon: '📏', name: 'Intervals as subsets of R',
        idea: 'An interval is the set of all real numbers between two ends. A round bracket leaves the end out; a square bracket keeps it in. Intervals let you write the solution of an inequality, or the domain of a function, in a few symbols. Between any two different real numbers there are infinitely many others, so an interval with two different ends is an infinite set.',
        f: [
          ['(a, b) = \\{x \\in \\mathbb{R} : a < x < b\\}', 'Open interval: both ends left out.'],
          ['[a, b] = \\{x \\in \\mathbb{R} : a \\le x \\le b\\}', 'Closed interval: both ends included.'],
          ['[a, b) = \\{x : a \\le x < b\\}', 'Half-open interval. Similarly $(a, b] = \\{x : a < x \\le b\\}$.'],
          ['(a, \\infty) = \\{x : x > a\\}', 'A ray. Similarly $(-\\infty, b] = \\{x : x \\le b\\}$. $\\infty$ is not a number, so it always takes a round bracket.'],
          ['\\text{length} = b - a', 'The same for $(a, b)$, $[a, b]$, $[a, b)$ and $(a, b]$.'],
          ['\\mathbb{R} = (-\\infty, \\infty)', 'The whole real line as an interval.']
        ],
        ex: [
          { q: 'Write $\\{x : x \\in \\mathbb{R},\\ -4 < x \\le 6\\}$ in interval form.',
            steps: ['$-4$ is not included (strict $<$), so the left bracket is round.', '$6$ is included ($\\le$), so the right bracket is square.'],
            ans: '$(-4, 6]$.' },
          { q: 'Write $[-3, 0)$ in set-builder form and say whether $0$ and $-3$ belong to it.',
            steps: ['The square bracket at $-3$ means $-3 \\le x$; the round bracket at $0$ means $x < 0$.', 'So the set is $\\{x \\in \\mathbb{R} : -3 \\le x < 0\\}$.'],
            ans: '$\\{x \\in \\mathbb{R} : -3 \\le x < 0\\}$; $-3$ belongs, $0$ does not.' },
          { tag: 'Class 11 exam', q: 'Find $(-2, 3] \\cup [1, 5)$ and $(-2, 3] \\cap [1, 5)$.',
            steps: ['Draw both on one number line. The first runs from just after $-2$ to $3$ (included); the second from $1$ (included) to just before $5$.', 'Union: everything covered by at least one: from just after $-2$ to just before $5$.', 'Intersection: the overlap, from $1$ (in both) to $3$ (in both).'],
            ans: '$(-2, 3] \\cup [1, 5) = (-2, 5)$ and $(-2, 3] \\cap [1, 5) = [1, 3]$.' }
        ],
        rules: [
          ['Round bracket: end left out. Square bracket: end kept.', '$\\infty$ and $-\\infty$ always get round brackets.'],
          ['An interval is an infinite set.', 'The single exception is $[a, a] = \\{a\\}$. And $(a, a)$ is empty.'],
          ['$[2, 5]$ is not $\\{2, 3, 4, 5\\}$.', 'The interval holds every real number from 2 to 5, such as $2.5$ and $\\sqrt{10}$. The roster set holds only four integers.']
        ],
        hooks: [
          ['Square bracket is a wall, round bracket is a curtain.', 'A wall holds the end inside; a curtain lets it slip out.'],
          ['Filled dot, square bracket.', 'On a number line, filled dot = included = square bracket; hollow dot = excluded = round bracket.']
        ],
        mist: [
          'Writing $[3, \\infty]$. The symbol $\\infty$ never gets a square bracket.',
          'Reading $(2, 5)$ as an ordered pair in a question about intervals, or the other way round. Use the context.',
          'Writing the left end bigger than the right, such as $(5, 2)$, which is the empty set.'
        ],
        board: 'Convert between interval and set-builder forms, and mark intervals on a number line. Often a part of a longer union or intersection question.',
        jee: 'Every domain, range and inequality answer is written as a union of intervals, so the bracket rules carry marks in every chapter.',
        sim: 'interval'
      },
      {
        id: 'uni', icon: '🌐', name: 'Universal set and Venn diagrams',
        idea: 'In a given problem all the sets are subsets of one larger set, the universal set $U$. It depends on the context: for sets of digits, $U$ could be $\\{0, 1, \\dots, 9\\}$; for sets of triangles, the set of all triangles. A Venn diagram draws $U$ as a rectangle and each subset as a closed curve, usually a circle, inside it.',
        f: [
          ['A \\subset U \\text{ for every set } A \\text{ in the problem}', 'The universal set contains every set being discussed.'],
          ['\\text{rectangle} = U,\\quad \\text{circle} = A', 'Venn diagram convention.'],
          ['A \\subset B: \\text{circle } A \\text{ inside circle } B', 'A subset is drawn inside its superset.'],
          ['A \\cap B = \\phi: \\text{circles do not overlap}', 'Disjoint sets.']
        ],
        ex: [
          { q: 'Give a suitable universal set for $A = \\{1, 3, 5\\}$, $B = \\{2, 4, 6\\}$ and $C = \\{0, 2, 4, 6, 8\\}$.',
            steps: ['$U$ must contain every element of $A$, $B$ and $C$: the numbers $0, 1, 2, 3, 4, 5, 6, 8$.', 'Any larger set also works.'],
            ans: '$U = \\{0, 1, 2, 3, 4, 5, 6, 7, 8\\}$ (or $\\mathbb{W}$, the whole numbers, or any set containing all three).' },
          { q: 'Let $U = \\{1, 2, \\dots, 10\\}$, $A = \\{2, 4, 6, 8, 10\\}$ and $B = \\{4, 6\\}$. Describe the Venn diagram.',
            steps: ['Every element of $B$ is in $A$, so $B \\subset A$: draw circle $B$ inside circle $A$.', 'Write $4, 6$ inside $B$; $2, 8, 10$ in $A$ outside $B$.', 'The odd numbers $1, 3, 5, 7, 9$ go inside the rectangle but outside $A$.'],
            ans: 'A rectangle with circle $A$ inside it and circle $B$ inside $A$.' }
        ],
        rules: [
          ['$U$ is chosen to suit the problem.', 'There is no single universal set: $\\{1, 2, 3\\}$ has different complements in $\\{1, \\dots, 5\\}$ and in $\\mathbb{N}$.'],
          ['Draw overlapping circles unless you know better.', 'If the sets are disjoint, or one is inside the other, draw that. The general picture is two overlapping circles.']
        ],
        hooks: [
          ['$U$ is the whole school, circles are the clubs.', 'A student in no club still stands inside the school rectangle.'],
          ['Four regions for two sets.', 'Only $A$, both, only $B$, and neither. Every element lands in exactly one.']
        ],
        mist: [
          'Leaving elements of $U$ that are in neither set off the diagram.',
          'Writing an element in two regions.',
          'Taking a complement without saying what $U$ is.'
        ],
        board: 'Draw a Venn diagram for given sets, or shade a region such as $A \\cap B^{\\prime}$. Neat labelled diagrams earn the marks.',
        jee: 'Venn diagrams are the fastest way to set up counting and probability questions with two or three events.',
        sim: 'venn'
      },
      {
        id: 'ops', icon: '➕', name: 'Union, intersection and difference',
        idea: 'The union $A \\cup B$ holds everything in $A$ or $B$ (or both). The intersection $A \\cap B$ holds only what is common. The difference $A - B$ holds what is in $A$ but not in $B$. If $A \\cap B = \\phi$, the sets are disjoint. These operations obey laws like those of numbers, and each law can be checked on a Venn diagram.',
        f: [
          ['A \\cup B = \\{x : x \\in A \\text{ or } x \\in B\\}', 'Union. "Or" includes "both".'],
          ['A \\cap B = \\{x : x \\in A \\text{ and } x \\in B\\}', 'Intersection.'],
          ['A - B = \\{x : x \\in A \\text{ and } x \\notin B\\}', 'Difference. In general $A - B \\ne B - A$.'],
          ['A \\cup B = B \\cup A,\\quad A \\cap B = B \\cap A', 'Commutative laws.'],
          ['(A \\cup B) \\cup C = A \\cup (B \\cup C)', 'Associative law; the same holds for $\\cap$.'],
          ['A \\cup \\phi = A,\\quad A \\cap \\phi = \\phi', 'Laws of $\\phi$. Also the idempotent laws $A \\cup A = A$ and $A \\cap A = A$.'],
          ['\\begin{aligned} &A \\cap (B \\cup C) \\\\ &= (A \\cap B) \\cup (A \\cap C) \\end{aligned}', 'Distributive law; also $A \\cup (B \\cap C) = (A \\cup B) \\cap (A \\cup C)$.'],
          ['\\begin{aligned} &A \\cup B = (A - B) \\\\ &\\cup (A \\cap B) \\cup (B - A) \\end{aligned}', 'The three pieces are pairwise disjoint.']
        ],
        ex: [
          { q: 'Let $A = \\{1, 3, 5, 7, 9\\}$ and $B = \\{2, 3, 5, 7, 11\\}$. Find $A \\cup B$, $A \\cap B$, $A - B$ and $B - A$.',
            steps: ['Union: write every element of $A$, then the elements of $B$ not yet written: $1, 3, 5, 7, 9, 2, 11$.', 'Intersection: the common elements are $3, 5, 7$.', '$A - B$: remove $3, 5, 7$ from $A$.', '$B - A$: remove $3, 5, 7$ from $B$.'],
            ans: '$A \\cup B = \\{1, 2, 3, 5, 7, 9, 11\\}$, $A \\cap B = \\{3, 5, 7\\}$, $A - B = \\{1, 9\\}$, $B - A = \\{2, 11\\}$.' },
          { tag: 'Class 11 exam, 2 marks', q: 'Show that $A \\cap B = A$ implies $A \\subset B$.',
            steps: ['Let $x \\in A$.', 'Since $A = A \\cap B$, we have $x \\in A \\cap B$.', 'So $x \\in A$ and $x \\in B$; in particular $x \\in B$.', 'Every element of $A$ is in $B$, so $A \\subset B$.'],
            ans: 'Hence $A \\cap B = A \\Rightarrow A \\subset B$.' },
          { q: 'Let $X = \\{a, b\\}$. A set $Y$ has $X \\cap Y = \\{b\\}$ and $Y - X = \\{c, d\\}$. Find $Y$ and $X \\cup Y$.',
            steps: ['Every element of $Y$ is either also in $X$ or not in $X$, so $Y = (X \\cap Y) \\cup (Y - X)$.', 'So $Y = \\{b\\} \\cup \\{c, d\\} = \\{b, c, d\\}$.', '$X \\cup Y$: write $a, b$, then the new elements $c, d$.'],
            ans: '$Y = \\{b, c, d\\}$ and $X \\cup Y = \\{a, b, c, d\\}$.' }
        ],
        rules: [
          ['In a union, write each common element once.', 'If the sets are disjoint, the union simply puts the two lists together.'],
          ['$A - B$ is not $B - A$.', 'They are equal only when both are empty, that is when $A = B$.'],
          ['Disjoint means $A \\cap B = \\phi$.', 'For disjoint sets $A - B = A$ and $B - A = B$.']
        ],
        hooks: [
          ['Cup collects, cap keeps the common.', '$\\cup$ is a cup that collects everything; $\\cap$ is a cap that sits only on the shared part.'],
          ['$A - B$: start with $A$, cross out $B$.', 'Elements of $B$ outside $A$ were never there to cross out.']
        ],
        mist: [
          'Writing common elements twice in a union.',
          'Putting elements of $B$ into $A - B$.',
          'Assuming $A \\cup B = A \\cup C$ forces $B = C$. Take $A = \\{1, 2\\}$, $B = \\{1\\}$, $C = \\{2\\}$.'
        ],
        board: 'Find unions, intersections and differences of given finite sets or intervals (1 to 2 marks), and short proofs such as $A \\cap B = A \\Rightarrow A \\subset B$.',
        jee: 'Operations on sets given by conditions, such as $A = \\{x : x^2 - 5x + 6 = 0\\}$, and identities with three sets that can be checked quickly on a Venn diagram.',
        sim: 'venn'
      },
      {
        id: 'comp', icon: '🔄', name: 'Complement and its properties',
        idea: 'The complement $A^{\\prime}$ of $A$ is everything in the universal set that is not in $A$: $A^{\\prime} = U - A$. It always depends on $U$. De Morgan’s laws say how complements behave with union and intersection: the complement of a union is the intersection of the complements, and the other way round.',
        f: [
          ["A^{\\prime} = \\{x \\in U : x \\notin A\\}", 'Complement of $A$, the same as $U - A$.'],
          ["A \\cup A^{\\prime} = U,\\quad A \\cap A^{\\prime} = \\phi", 'Complement laws.'],
          ["(A \\cup B)^{\\prime} = A^{\\prime} \\cap B^{\\prime}", 'De Morgan’s first law.'],
          ["(A \\cap B)^{\\prime} = A^{\\prime} \\cup B^{\\prime}", 'De Morgan’s second law.'],
          ["(A^{\\prime})^{\\prime} = A", 'Law of double complementation.'],
          ["\\phi^{\\prime} = U,\\quad U^{\\prime} = \\phi", 'Laws of the empty set and the universal set.'],
          ["A - B = A \\cap B^{\\prime}", 'Useful for proofs.']
        ],
        ex: [
          { tag: 'Class 11 exam, 3 marks', q: 'Let $U = \\{1, 2, \\dots, 10\\}$, $A = \\{1, 3, 5, 7, 9\\}$ and $B = \\{2, 3, 5, 7\\}$. Verify that $(A \\cup B)^{\\prime} = A^{\\prime} \\cap B^{\\prime}$.',
            steps: ['$A \\cup B = \\{1, 2, 3, 5, 7, 9\\}$, so $(A \\cup B)^{\\prime} = \\{4, 6, 8, 10\\}$.', '$A^{\\prime} = \\{2, 4, 6, 8, 10\\}$ and $B^{\\prime} = \\{1, 4, 6, 8, 9, 10\\}$.', '$A^{\\prime} \\cap B^{\\prime} = \\{4, 6, 8, 10\\}$.', 'Both sides are equal.'],
            ans: '$(A \\cup B)^{\\prime} = A^{\\prime} \\cap B^{\\prime} = \\{4, 6, 8, 10\\}$. Verified.' },
          { q: 'Let $U$ be the set of letters of the English alphabet and $A$ the set of vowels. Find $A^{\\prime}$.',
            steps: ['$A = \\{a, e, i, o, u\\}$.', 'The complement holds every letter of $U$ not in $A$.'],
            ans: '$A^{\\prime}$ is the set of the 21 consonants.' },
          { tag: 'Class 11 exam, 2 marks', q: 'Prove that $A - B = A \\cap B^{\\prime}$.',
            steps: ['Let $x \\in A - B$. Then $x \\in A$ and $x \\notin B$.', '$x \\notin B$ means $x \\in B^{\\prime}$. So $x \\in A$ and $x \\in B^{\\prime}$, that is $x \\in A \\cap B^{\\prime}$. Hence $A - B \\subset A \\cap B^{\\prime}$.', 'Conversely, let $x \\in A \\cap B^{\\prime}$. Then $x \\in A$ and $x \\notin B$, so $x \\in A - B$. Hence $A \\cap B^{\\prime} \\subset A - B$.', 'Each set is a subset of the other.'],
            ans: '$A - B = A \\cap B^{\\prime}$.' }
        ],
        rules: [
          ['Break the bar, change the sign.', 'The complement of $\\cup$ becomes $\\cap$ of complements. It is never $A^{\\prime} \\cup B^{\\prime}$ for $(A \\cup B)^{\\prime}$.'],
          ['Always fix $U$ before taking a complement.', 'Without $U$, "everything not in $A$" has no meaning.'],
          ['To prove two sets equal, show each is a subset of the other.', 'A Venn diagram explains a law but a written proof with "Let $x \\in$" is what full marks need, unless the question asks for a diagram.']
        ],
        hooks: [
          ['De Morgan swaps the cup and the cap.', 'Complement outside the bracket: flip $\\cup \\leftrightarrow \\cap$ and put a dash on each set.'],
          ['Outside the circle is the complement.', 'Shade the circle, then shade everything else in the rectangle: that is $A^{\\prime}$.']
        ],
        mist: [
          "Writing $(A \\cup B)^{\\prime} = A^{\\prime} \\cup B^{\\prime}$.",
          'Listing the complement from the wrong universal set, for example including 0 when $U = \\{1, \\dots, 10\\}$.',
          'In a proof, showing only one inclusion and concluding equality.'
        ],
        board: 'Verify De Morgan’s laws for given sets (2 to 3 marks), shade regions such as $(A \\cup B)^{\\prime}$, and short element proofs of identities.',
        jee: 'Simplifying expressions such as $(A \\cap B^{\\prime})^{\\prime} \\cup B$ with De Morgan’s laws, and complements of events in probability.',
        sim: 'laws'
      },
      {
        id: 'count', icon: '🧮', name: 'Counting with Venn diagrams (formative and JEE)',
        idea: 'When $n(A)$ and $n(B)$ are added, the elements of $A \\cap B$ are counted twice, so they are subtracted once. Survey questions (how many like cricket, how many like football) are solved by filling the Venn diagram from the middle outwards. For 2025-26, CBSE assesses these practical problems only formatively; JEE asks them regularly, including with three sets.',
        f: [
          ['n(A \\cup B) = n(A) + n(B) - n(A \\cap B)', 'For any two finite sets.'],
          ['n(A \\cup B) = n(A) + n(B)', 'Only when $A \\cap B = \\phi$ (disjoint sets).'],
          ['n(A - B) = n(A) - n(A \\cap B)', 'Only $A$.'],
          ["n(A^{\\prime}) = n(U) - n(A)", 'Complement count.'],
          ['\\begin{aligned} &n(A \\cup B \\cup C) = \\textstyle\\sum n(A) \\\\ &- \\textstyle\\sum n(A \\cap B) + n(A \\cap B \\cap C) \\end{aligned}', 'JEE: three sets. Add the singles, subtract the pairs, add back the triple.']
        ],
        ex: [
          { q: 'In a group of 400 people, 250 can speak Hindi and 200 can speak English. Everyone speaks at least one of the two. How many speak both?',
            steps: ['Let $H$ and $E$ be the sets. $n(H \\cup E) = 400$, $n(H) = 250$, $n(E) = 200$.', '$400 = 250 + 200 - n(H \\cap E)$.', '$n(H \\cap E) = 450 - 400 = 50$.'],
            ans: '$50$ people speak both languages.' },
          { q: 'In a class of 35 students, 24 like cricket, 16 like football and 10 like both. How many like neither?',
            steps: ['$n(C \\cup F) = 24 + 16 - 10 = 30$.', 'Neither $= 35 - 30 = 5$.', 'Check the regions: cricket only $14$, football only $6$, both $10$, neither $5$; total $35$.'],
            ans: '$5$ students like neither game.' },
          { tag: 'JEE', q: 'Of 50 students, 20 play cricket, 18 kabaddi and 15 hockey; 7 play cricket and kabaddi, 5 kabaddi and hockey, 6 cricket and hockey, and 3 play all three. How many play none, and how many play exactly one game?',
            steps: ['$n(C \\cup K \\cup H) = 20 + 18 + 15 - 7 - 5 - 6 + 3 = 38$. So none $= 50 - 38 = 12$.', 'Cricket only $= 20 - 7 - 6 + 3 = 10$; kabaddi only $= 18 - 7 - 5 + 3 = 9$; hockey only $= 15 - 6 - 5 + 3 = 7$.', 'Exactly one $= 10 + 9 + 7 = 26$.', 'Check: exactly two $= 4 + 2 + 3 = 9$, all three $= 3$, and $26 + 9 + 3 = 38$.'],
            ans: '$12$ play none; $26$ play exactly one game.' }
        ],
        rules: [
          ['Fill the Venn diagram from the centre outwards.', 'Start with "all" or "both", then the "only" regions, then "neither".'],
          ['"At least one" is the union; "neither" is its complement.', '"Only $A$" is $A - B$, not $A$.'],
          ['Every region must be zero or more.', 'A negative region means the data are inconsistent, a favourite JEE trap.']
        ],
        hooks: [
          ['Add, then remove the double count.', 'People who like both raised their hand twice; count them once.'],
          ['Singles minus pairs plus triple.', 'The three-set formula alternates signs: $+, -, +$.']
        ],
        mist: [
          'Using $n(A) + n(B)$ for "at least one" without subtracting $n(A \\cap B)$.',
          'Reading "20 play cricket" as "20 play only cricket".',
          'Forgetting the people outside every circle when the total is given.'
        ],
        board: 'Assessed only formatively by CBSE in 2025-26 (class activities and projects), so it is unlikely in the annual written paper. Learn it anyway: it is the base for probability in Chapter 14.',
        jee: 'Two and three-set survey problems, maximum and minimum of $n(A \\cap B)$ given the other counts, and counting by inclusion-exclusion.',
        sim: 'count'
      }
    ],
    SIMS: [
      { id: 'roster', icon: '📝', title: 'Roster form from a rule', desc: 'Test each candidate against a rule and see which ones become elements, with repeats struck out.' },
      { id: 'subsets', icon: '🪆', title: 'Subsets, ∈ and ⊂', desc: 'See every subset of a set with up to 4 elements and check tricky statements about $\\in$ and $\\subset$.' },
      { id: 'interval', icon: '📏', title: 'Intervals on the number line', desc: 'Move the ends, switch the brackets and test whether a number belongs.' },
      { id: 'venn', icon: '⭕', title: 'Set operations with real elements', desc: 'Shade a union, intersection, difference or complement and read the elements in the shaded region.' },
      { id: 'laws', icon: '🔄', title: 'De Morgan and complement laws', desc: 'Compare the two sides of a law region by region, and see why the common wrong answer fails.' },
      { id: 'count', icon: '🧮', title: 'Survey counting with a Venn diagram', desc: 'Set the survey numbers and watch the regions fill, or turn red when the data cannot happen.' }
    ],
    S: { rr: 'div', rn: 12, rw: 'MATHEMATICS', sn: 3, ss: 'sub', it: 'co', ia: -2, ib: 3, ix: 3, vo: 'u', vN: 12, va: 2, vb: 3, lw: 'dm1', lv: 'ok', ct: 60, cA: 35, cB: 30, cAB: 15 },
    SIM: SIM,
    sheet: [
      { title: 'Symbols and how to read them', head: ['Symbol', 'Read as', 'Example'],
        rows: [
          ['$\\in$', 'is an element of', '$3 \\in \\{1, 2, 3\\}$'],
          ['$\\notin$', 'is not an element of', '$4 \\notin \\{1, 2, 3\\}$'],
          ['$\\subset$', 'is a subset of', '$\\{1, 2\\} \\subset \\{1, 2, 3\\}$'],
          ['$\\phi$', 'the empty set', '$\\{x \\in \\mathbb{N} : x < 1\\} = \\phi$'],
          ['$\\cup$', 'union', '$\\{1, 2\\} \\cup \\{2, 3\\} = \\{1, 2, 3\\}$'],
          ['$\\cap$', 'intersection', '$\\{1, 2\\} \\cap \\{2, 3\\} = \\{2\\}$'],
          ['$-$', 'difference', '$\\{1, 2\\} - \\{2, 3\\} = \\{1\\}$'],
          ["$A^{\\prime}$", 'complement of $A$', 'with $U = \\{1, 2, 3\\}$: $\\{1\\}^{\\prime} = \\{2, 3\\}$'],
          ['$n(A)$', 'number of elements of $A$', '$n(\\{a, b, a\\}) = 2$']
        ] },
      { title: 'Laws of set operations', head: ['Law', 'Union form', 'Intersection form'],
        rows: [
          ['Commutative', '$A \\cup B = B \\cup A$', '$A \\cap B = B \\cap A$'],
          ['Associative', '$(A \\cup B) \\cup C = A \\cup (B \\cup C)$', '$(A \\cap B) \\cap C = A \\cap (B \\cap C)$'],
          ['Idempotent', '$A \\cup A = A$', '$A \\cap A = A$'],
          ['Identity', '$A \\cup \\phi = A$', '$A \\cap U = A$'],
          ['Distributive', '$A \\cup (B \\cap C) = (A \\cup B) \\cap (A \\cup C)$', '$A \\cap (B \\cup C) = (A \\cap B) \\cup (A \\cap C)$'],
          ['Complement', "$A \\cup A^{\\prime} = U$", "$A \\cap A^{\\prime} = \\phi$"],
          ['De Morgan', "$(A \\cup B)^{\\prime} = A^{\\prime} \\cap B^{\\prime}$", "$(A \\cap B)^{\\prime} = A^{\\prime} \\cup B^{\\prime}$"]
        ], note: 'Each row has a twin: swap $\\cup$ with $\\cap$ and $\\phi$ with $U$.' },
      { title: 'Intervals at a glance', head: ['Interval', 'Set-builder form', 'Number line'],
        rows: [
          ['$(a, b)$', '$a < x < b$', 'hollow dot at both ends'],
          ['$[a, b]$', '$a \\le x \\le b$', 'filled dot at both ends'],
          ['$[a, b)$', '$a \\le x < b$', 'filled at $a$, hollow at $b$'],
          ['$(a, b]$', '$a < x \\le b$', 'hollow at $a$, filled at $b$'],
          ['$(a, \\infty)$', '$x > a$', 'hollow at $a$, arrow to the right'],
          ['$(-\\infty, b]$', '$x \\le b$', 'arrow to the left, filled at $b$']
        ] }
    ],
    exam: {
      lead: 'A precise-language chapter: the marks are in correct symbols, correctly bracketed intervals, complete lists of elements, and proofs that start from definitions.',
      memory: [
        'The difference between roster and set-builder forms, with one example of each.',
        'The definitions of empty, finite, infinite, equal sets and subsets.',
        'All four bracket types for intervals, and that $\\infty$ always takes a round bracket.',
        'The definitions of $A \\cup B$, $A \\cap B$, $A - B$ and $A^{\\prime}$ in set-builder form.',
        "De Morgan’s laws: $(A \\cup B)^{\\prime} = A^{\\prime} \\cap B^{\\prime}$ and $(A \\cap B)^{\\prime} = A^{\\prime} \\cup B^{\\prime}$.",
        '$2^{n}$ subsets and $n(A \\cup B) = n(A) + n(B) - n(A \\cap B)$.'
      ],
      board: [
        'Write answers as sets with braces, each element once, for example $A \\cap B = \\{3, 5, 7\\}$, not just "3, 5, 7".',
        'When asked to verify a law, compute each side separately and end with "Hence verified".',
        'For a proof of a set identity, show both inclusions, each starting with "Let $x \\in$ ...".',
        'Draw Venn diagrams with a rectangle for $U$ and label every region you shade.',
        'For intervals, say in words which ends are included when the answer could be misread.',
        'If the question asks for an empty set, write $\\phi$, not $\\{\\phi\\}$ and not $0$.'
      ],
      jee: [
        'Draw the Venn diagram and fill it from the centre: it turns most counting questions into one line.',
        'For "at most" and "at least" questions on $n(A \\cap B)$, use $\\max(0, n(A) + n(B) - n(U)) \\le n(A \\cap B) \\le \\min(n(A), n(B))$.',
        'For subset counting with conditions, fix the forced elements and count $2^{\\text{free elements}}$.',
        'Write sets given by equations or inequalities in roster form before doing anything else.',
        'Check every Venn region is zero or more before trusting an answer.'
      ],
      plan: [
        ['Day 1', 'Topics 1 and 2. Use the roster lab on every rule, then write ten sets in both forms by hand.'],
        ['Day 2', 'Topics 3 and 4. Go through every statement in the subsets lab, and practise intervals with the interval lab until the brackets are automatic.'],
        ['Day 3', 'Topics 5 to 7. Shade each operation in the Venn lab, then verify De Morgan’s laws for two sets of your own and write two element proofs.'],
        ['Day 4 (JEE)', 'Topic 8. Solve two-set and three-set survey problems, checking each one with the counting lab.']
      ]
    }
  });
})();
