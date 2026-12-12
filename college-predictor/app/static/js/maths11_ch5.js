/* Maths Studio (Class 11): Chapter 5, Linear Inequalities. Content and labs; drawn by maths11_core.js. */
(function () {
  'use strict';
  var H = window.M11H, S = H.S;
  var NAVY = '#0e3a8a', OR = '#ff6b0a', INK = '#14213d', GREY = '#5b6785', GREEN = '#1f8b5c', RED = '#c23a3a', VIO = '#6d28d9';
  function out(id, html) { var e = H.$('#' + id); if (e) e.innerHTML = html; }
  function clamp(x, a, b) { return Math.max(a, Math.min(b, x)); }
  function I(x, a, b) { return clamp(Math.round(+x) || 0, a, b); }
  var SIM = {}, BR = '<div style="height:9px"></div>';
  var SG = { lt: ['<', '<', 'less than'], le: ['\\le', '≤', 'at most'], gt: ['>', '>', 'greater than'], ge: ['\\ge', '≥', 'at least'] };
  var FLIP = { lt: 'gt', le: 'ge', gt: 'lt', ge: 'le' };
  var SGP = [['lt', '$<$'], ['le', '$\\le$'], ['gt', '$>$'], ['ge', '$\\ge$']];
  function sgn(k) { return SG[k] ? k : 'lt'; }
  /* a·x + b written as TeX, with 1x, -1x and +0 tidied */
  function lin(a, b, v) {
    v = v || 'x'; var s = a === 0 ? '' : a === 1 ? v : a === -1 ? '-' + v : a + v;
    if (b === 0) return s || '0'; if (!s) return String(b); return s + (b > 0 ? ' + ' + b : ' - ' + (-b));
  }
  function ok(x, s, v) { return s === 'lt' ? x < v : s === 'le' ? x <= v : s === 'gt' ? x > v : x >= v; }
  /* an exact rational n/d as TeX; numeric value alongside */
  function Q(n, d) { if (d < 0) { n = -n; d = -d; } return { n: n, d: d, v: n / d, t: H.frac(n, d) }; }

  /* ---- number line drawing ---- */
  function nline(C, lo, hi, y) {
    var g = C.g, l = 22, r = C.w - 22, X = function (x) { return l + (x - lo) / (hi - lo) * (r - l); }, span = hi - lo, st = span <= 16 ? 1 : span <= 34 ? 2 : span <= 80 ? 5 : 10, i;
    H.arrow(g, (l + r) / 2, y, r + 12, y, INK, 1.4); H.arrow(g, (l + r) / 2, y, l - 12, y, INK, 1.4);
    for (i = Math.ceil(lo / st); i * st <= hi + 1e-9; i++) { var v = i * st; H.line(g, X(v), y - 4, X(v), y + 4, INK, 1); H.lab(g, String(v).replace('-', '−'), X(v), y + 16, v === 0 ? INK : GREY, 'center', (v === 0 ? 'bold ' : '') + '10px sans-serif'); }
    return X;
  }
  function endpt(g, x, y, closed, col) { g.lineWidth = 2.2; g.strokeStyle = col; g.fillStyle = closed ? col : '#fff'; g.beginPath(); g.arc(x, y, 5.5, 0, 7); g.fill(); g.stroke(); }
  /* draw an interval {lo, loC, hi, hiC} (lo may be -Infinity, hi Infinity) at height y */
  function band(C, X, iv, y, col, lo, hi) {
    if (!iv || iv.empty) return; var g = C.g, a = iv.lo === -Infinity ? X(lo) - 10 : X(clamp(iv.lo, lo - 1, hi + 1)), b = iv.hi === Infinity ? X(hi) + 10 : X(clamp(iv.hi, lo - 1, hi + 1));
    g.strokeStyle = col; g.lineWidth = 5; g.globalAlpha = 0.85; g.beginPath(); g.moveTo(a, y); g.lineTo(b, y); g.stroke(); g.globalAlpha = 1;
    if (iv.lo === -Infinity) H.arrow(g, a + 8, y, a - 4, y, col, 4); else endpt(g, a, y, iv.loC, col);
    if (iv.hi === Infinity) H.arrow(g, b - 8, y, b + 4, y, col, 4); else endpt(g, b, y, iv.hiC, col);
  }
  /* solution of k·x (s) m as an interval */
  function solveK(k, m, s) {
    if (k === 0) return ok(0, s, m) ? { all: true, lo: -Infinity, hi: Infinity } : { empty: true };
    var q = Q(m, k), s2 = k < 0 ? FLIP[s] : s;
    if (s2 === 'lt' || s2 === 'le') return { lo: -Infinity, hi: q.v, hiC: s2 === 'le', hq: q, s: s2 };
    return { lo: q.v, loC: s2 === 'ge', hi: Infinity, lq: q, s: s2 };
  }
  function ivTex(iv) {
    if (!iv || iv.empty) return '\\phi';
    if (iv.lo === -Infinity && iv.hi === Infinity) return '(-\\infty, \\infty)';
    if (iv.lo === iv.hi) return '\\{' + (iv.lq || iv.hq).t + '\\}';
    return (iv.lo === -Infinity ? '(-\\infty' : (iv.loC ? '[' : '(') + iv.lq.t) + ',\\ ' + (iv.hi === Infinity ? '\\infty)' : iv.hq.t + (iv.hiC ? ']' : ')'));
  }
  function meet(A, B) {
    if (A.empty || B.empty) return { empty: true };
    var r = {};
    if (A.lo > B.lo || (A.lo === B.lo && !A.loC)) { r.lo = A.lo; r.loC = A.loC; r.lq = A.lq; } else { r.lo = B.lo; r.loC = B.loC; r.lq = B.lq; }
    if (A.hi < B.hi || (A.hi === B.hi && !A.hiC)) { r.hi = A.hi; r.hiC = A.hiC; r.hq = A.hq; } else { r.hi = B.hi; r.hiC = B.hiC; r.hq = B.hq; }
    if (r.lo > r.hi + 1e-12 || (Math.abs(r.lo - r.hi) < 1e-12 && !(r.loC && r.hiC))) return { empty: true };
    return r;
  }
  function inIv(x, iv) { if (!iv || iv.empty) return false; return (iv.lo === -Infinity || x > iv.lo + 1e-9 || (iv.loC && Math.abs(x - iv.lo) < 1e-9)) && (iv.hi === Infinity || x < iv.hi - 1e-9 || (iv.hiC && Math.abs(x - iv.hi) < 1e-9)); }
  function range(vals) {
    var f = vals.filter(isFinite); if (!f.length) f = [0];
    var lo = Math.floor(Math.min.apply(null, f)) - 4, hi = Math.ceil(Math.max.apply(null, f)) + 4; if (hi - lo < 12) { var c = (lo + hi) / 2; lo = Math.floor(c - 6); hi = lo + 12; } return [lo, hi];
  }

  /* ---- Lab 1: what each operation does to an inequality ---- */
  SIM.flip = {
    html: function () {
      return '<div class="oc-ctl">' + H.pills('fop', [['add', 'Add $k$ to both sides'], ['mul', 'Multiply both sides by $k$'], ['div', 'Divide both sides by $k$']]) + '</div>' +
        H.slider('fp', 'left number $p$', -8, 8, 1) + H.slider('fq', 'right number $q$', -8, 8, 1) + H.slider('fk', '$k$', -4, 4, 1) +
        H.canvas('flip-cv', 210) + '<div class="oc-out" id="flip-out"></div>';
    },
    update: function () {
      var C = H.ctx2d('flip-cv'); if (!C) return; var g = C.g;
      var p = I(S.fp, -8, 8), q = I(S.fq, -8, 8), k = I(S.fk, -4, 4), op = S.fop || 'mul';
      var bad = op === 'div' && k === 0, p2 = op === 'add' ? p + k : op === 'mul' ? p * k : bad ? 0 : p / k, q2 = op === 'add' ? q + k : op === 'mul' ? q * k : bad ? 0 : q / k;
      var R = range([p, q, p2, q2]), X1, X2, y1 = 52, y2 = 150;
      var rel = function (a, b) { return a < b ? '<' : a > b ? '>' : '='; };
      H.lab(g, 'before', 8, 18, GREY, 'left', 'bold 11px sans-serif');
      X1 = nline(C, R[0], R[1], y1); H.dot(g, X1(p), y1, NAVY, 6); H.dot(g, X1(q), y1, OR, 6);
      H.labIn(g, 'p = ' + p, X1(p), y1 - 12, NAVY, 'center', 'bold 11px sans-serif', C.w); H.labIn(g, 'q = ' + q, X1(q), y1 - (p === q ? 24 : 12), OR, 'center', 'bold 11px sans-serif', C.w);
      H.lab(g, 'after', 8, 116, GREY, 'left', 'bold 11px sans-serif');
      X2 = nline(C, R[0], R[1], y2);
      if (!bad) { H.dot(g, X2(p2), y2, NAVY, 6); H.dot(g, X2(q2), y2, OR, 6);
        H.labIn(g, H.fx(p2, 2), X2(p2), y2 - 12, NAVY, 'center', 'bold 11px sans-serif', C.w); H.labIn(g, H.fx(q2, 2), X2(q2), y2 - (Math.abs(p2 - q2) < 1e-9 ? 24 : 12), OR, 'center', 'bold 11px sans-serif', C.w); }
      else H.labIn(g, 'division by 0 is not allowed', C.w / 2, y2 - 14, RED, 'center', 'bold 12px sans-serif', C.w);
      var r1 = rel(p, q), r2 = bad ? '' : rel(p2, q2), word = op === 'add' ? 'add' : op === 'mul' ? 'multiply by' : 'divide by';
      var h = H.rich('<b>Before:</b> $' + p + ' ' + r1 + ' ' + q + '$. Now ' + word + ' $k = ' + k + '$ on both sides.') + BR;
      if (bad) h += H.rich('<b>Dividing by zero is not defined.</b> Choose $k \\ne 0$.');
      else {
        h += H.tex((op === 'add' ? p + (k < 0 ? ' - ' + (-k) : ' + ' + k) : op === 'mul' ? '(' + p + ')(' + k + ')' : '\\dfrac{' + p + '}{' + k + '}') + ' = ' + H.fx(p2, 3).replace('−', '-') + ' \\quad ' + r2 + ' \\quad ' + H.fx(q2, 3).replace('−', '-') + ' = ' + (op === 'add' ? q + (k < 0 ? ' - ' + (-k) : ' + ' + k) : op === 'mul' ? '(' + q + ')(' + k + ')' : '\\dfrac{' + q + '}{' + k + '}')) + BR;
        if (p === q) h += H.rich('The two numbers are equal, so every operation keeps them equal. Make $p \\ne q$ to see the rule.');
        else if (op === 'add') h += H.rich('<b>The sign stays the same.</b> Adding (or subtracting) any number, positive or negative, slides both points the same distance, so their order does not change.');
        else if (k > 0) h += H.rich('<b>The sign stays the same.</b> ' + (op === 'mul' ? 'Multiplying' : 'Dividing') + ' by a positive number stretches or shrinks the line but keeps the order.');
        else if (k < 0) h += H.rich('<b>The sign reverses: $' + r1 + '$ became $' + r2 + '$.</b> ' + (op === 'mul' ? 'Multiplying' : 'Dividing') + ' by a negative number reflects the points in 0, so the one on the left ends up on the right.');
        else h += H.rich('<b>Multiplying by 0 makes both sides 0.</b> The inequality is lost, so this step is never used to solve an inequality.');
      }
      out('flip-out', h);
    }
  };

  /* ---- Lab 2: solve ax + b (sign) cx + d, then read it on N, Z or R ---- */
  SIM.solve = {
    html: function () {
      return '<div class="oc-ctl">' + H.pills('ss', SGP) + '</div><div class="oc-ctl">' + H.pills('sdom', [['R', '$x$ real'], ['Z', '$x$ an integer'], ['N', '$x$ a natural number']], undefined, 'or') + '</div>' +
        H.slider('sa', '$a$', -5, 5, 1) + H.slider('sb', '$b$', -10, 10, 1) + H.slider('sc', '$c$', -5, 5, 1) + H.slider('sd', '$d$', -10, 10, 1) +
        H.canvas('solve-cv', 120) + '<div class="oc-out" id="solve-out"></div>';
    },
    update: function () {
      var C = H.ctx2d('solve-cv'); if (!C) return; var g = C.g;
      var a = I(S.sa, -5, 5), b = I(S.sb, -10, 10), c = I(S.sc, -5, 5), d = I(S.sd, -10, 10), s = sgn(S.ss), dom = S.sdom || 'R', k = a - c, m = d - b;
      var iv = solveK(k, m, s), bnd = k ? m / k : 0, R = range([bnd]), y = 56, X = nline(C, R[0], R[1], y), i;
      var h = H.rich('<b>Solve</b> $' + lin(a, b) + ' ' + SG[s][0] + ' ' + lin(c, d) + '$ for ' + (dom === 'R' ? 'real $x$.' : dom === 'Z' ? 'integer $x$.' : 'natural numbers $x$.')) + BR;
      h += H.rich('Collect the $x$ terms on the left and the numbers on the right: ') + H.tex(lin(a, 0) + (c ? (c > 0 ? ' - ' : ' + ') + (Math.abs(c) === 1 ? '' : Math.abs(c)) + 'x' : '') + ' ' + SG[s][0] + ' ' + d + (b ? (b > 0 ? ' - ' + b : ' + ' + (-b)) : '')) + BR;
      h += H.tex(lin(k, 0) + ' ' + SG[s][0] + ' ' + m) + BR;
      if (k === 0) h += H.rich('<b>The $x$ terms cancel</b> and you are left with $0 ' + SG[s][0] + ' ' + m + '$, which is ' + (iv.all ? '<b>true</b> for every $x$.' : '<b>false</b> for every $x$.')) + BR;
      else {
        h += (k < 0 ? H.rich('<b>Divide by $' + k + '$, a negative number, so reverse the sign:</b> ') : H.rich('Divide by $' + k + '$, a positive number, so the sign stays: ')) + H.tex('x ' + SG[iv.s][0] + ' ' + (iv.lq || iv.hq).t) + BR;
      }
      var real = iv.empty ? '\\phi' : ivTex(iv);
      if (dom === 'R') {
        band(C, X, iv, y, OR, R[0], R[1]);
        h += H.rich('<b>Solution set:</b> $' + real + '$.');
        if (!iv.empty && !iv.all) h += ' ' + H.rich((iv.hiC || iv.loC ? 'A filled circle' : 'An open circle') + ' at $' + (iv.lq || iv.hq).t + '$ shows that the end point is ' + (iv.hiC || iv.loC ? 'included' : 'not included') + '.');
      } else {
        var lo = dom === 'N' ? 1 : -Infinity, list = [], more = false;
        if (iv.empty) list = [];
        else {
          var st = iv.lo === -Infinity ? (dom === 'N' ? 1 : null) : Math.max(lo, Math.ceil(iv.lo - 1e-9) + (iv.loC || Math.abs(iv.lo - Math.round(iv.lo)) > 1e-9 ? 0 : 1));
          var en = iv.hi === Infinity ? null : Math.floor(iv.hi + 1e-9) - (iv.hiC || Math.abs(iv.hi - Math.round(iv.hi)) > 1e-9 ? 0 : 1);
          if (iv.all) list = dom === 'N' ? [1, 2, 3, 4, '\\dots'] : ['\\dots', -2, -1, 0, 1, 2, '\\dots'];
          else if (st === null) { for (i = en - 3; i <= en; i++) list.push(i); list.unshift('\\dots'); }
          else if (en === null) { for (i = st; i < st + 4; i++) list.push(i); list.push('\\dots'); }
          else { for (i = st; i <= en && list.length < 10; i++) list.push(i); if (en - st >= 10) { list = list.slice(0, 4).concat(['\\dots', en]); } }
        }
        for (i = Math.ceil(R[0]); i <= R[1]; i++) { if ((dom === 'N' && i < 1) || iv.empty) continue; if (inIv(i, iv)) H.dot(g, X(i), y, OR, 5.5); }
        if (!iv.empty && iv.lo === -Infinity && dom === 'Z') H.lab(g, '…', X(R[0]) - 8, y - 8, OR, 'center', 'bold 14px sans-serif');
        if (!iv.empty && iv.hi === Infinity) H.lab(g, '…', X(R[1]) + 8, y - 8, OR, 'center', 'bold 14px sans-serif');
        h += H.rich('Over the reals the answer would be $' + real + '$. Now keep only the ' + (dom === 'Z' ? 'integers' : 'natural numbers $1, 2, 3, \\dots$') + ' in it:') + BR;
        h += list.length ? H.tex('x \\in \\{' + list.join(', ') + '\\}') : H.rich('<b>No ' + (dom === 'Z' ? 'integer' : 'natural number') + ' satisfies it:</b> the solution set is $\\phi$.');
        h += BR + H.rich('The number line now shows separate dots, not a shaded ray: the same inequality has a different solution set when $x$ is restricted.');
      }
      H.labIn(g, dom === 'R' ? 'shaded ray = every real solution' : 'dots = the ' + (dom === 'Z' ? 'integer' : 'natural number') + ' solutions', C.w / 2, C.h - 10, GREY, 'center', '11px sans-serif', C.w);
      out('solve-out', h);
    }
  };

  /* ---- Lab 3: a double inequality p (s1) mx + n (s2) r ---- */
  SIM.dbl = {
    html: function () {
      return '<div class="oc-ctl"><span class="oc-small">left sign</span>' + H.pills('d1', [['lt', '$<$'], ['le', '$\\le$']]) + '<span class="oc-small">right sign</span>' + H.pills('d2', [['lt', '$<$'], ['le', '$\\le$']], undefined, 'or') + '</div>' +
        H.slider('dp', 'left end $p$', -10, 10, 1) + H.slider('dm', 'coefficient $m$', -4, 4, 1) + H.slider('dn', 'constant $n$', -6, 6, 1) + H.slider('dr', 'right end $r$', -10, 10, 1) +
        H.canvas('dbl-cv', 120) + '<div class="oc-out" id="dbl-out"></div>';
    },
    update: function () {
      var C = H.ctx2d('dbl-cv'); if (!C) return;
      var p = I(S.dp, -10, 10), m = I(S.dm, -4, 4), n = I(S.dn, -6, 6), r = I(S.dr, -10, 10), s1 = S.d1 === 'le' ? 'le' : 'lt', s2 = S.d2 === 'le' ? 'le' : 'lt';
      var e = lin(m, n), h = H.rich('<b>Solve</b> $' + p + ' ' + SG[s1][0] + ' ' + e + ' ' + SG[s2][0] + ' ' + r + '$. Do the same thing to all three parts.') + BR, iv;
      if (m === 0) {
        var t = ok(p, s1, n) && ok(n, s2, r);
        iv = t ? { lo: -Infinity, hi: Infinity } : { empty: true };
        h += H.rich('With $m = 0$ the middle is the number $' + n + '$, and $' + p + ' ' + SG[s1][0] + ' ' + n + ' ' + SG[s2][0] + ' ' + r + '$ is ' + (t ? '<b>true</b>, so every real $x$ works.' : '<b>false</b>, so there is no solution.'));
      } else {
        h += 'Subtract ' + H.tex(String(n)) + ' from all three parts: ' + H.tex((p - n) + ' ' + SG[s1][0] + ' ' + lin(m, 0) + ' ' + SG[s2][0] + ' ' + (r - n)) + BR;
        var L = Q(p - n, m), U = Q(r - n, m);
        if (m > 0) {
          h += 'Divide all three parts by ' + H.tex(String(m)) + ' (positive, signs stay): ' + H.tex(L.t + ' ' + SG[s1][0] + ' x ' + SG[s2][0] + ' ' + U.t) + BR;
          iv = { lo: L.v, loC: s1 === 'le', lq: L, hi: U.v, hiC: s2 === 'le', hq: U };
        } else {
          h += H.rich('Divide all three parts by $' + m + '$, a negative number: <b>both signs reverse</b>: ') + H.tex(L.t + ' ' + SG[FLIP[s1]][0] + ' x ' + SG[FLIP[s2]][0] + ' ' + U.t) + BR +
            'Read it from the smaller end: ' + H.tex(U.t + ' ' + SG[s2][0] + ' x ' + SG[s1][0] + ' ' + L.t) + BR;
          iv = { lo: U.v, loC: s2 === 'le', lq: U, hi: L.v, hiC: s1 === 'le', hq: L };
        }
        if (iv.lo > iv.hi + 1e-12 || (Math.abs(iv.lo - iv.hi) < 1e-12 && !(iv.loC && iv.hiC))) { iv = { empty: true }; h += H.rich('<b>No real $x$ fits:</b> the left end is not below the right end, so the solution set is $\\phi$.'); }
        else h += H.rich('<b>Solution set:</b> $' + ivTex(iv) + '$' + (Math.abs(iv.lo - iv.hi) < 1e-12 ? ', a single point.' : '. A filled circle means the end is included, an open circle that it is not.'));
      }
      var R = range(iv.empty || iv.lo === -Infinity ? [0] : [iv.lo, iv.hi]), X = nline(C, R[0], R[1], 56);
      band(C, X, iv, 56, OR, R[0], R[1]);
      H.labIn(g0(C), iv.empty ? 'no point is shaded: no solution' : 'shaded = the solution set', C.w / 2, C.h - 10, GREY, 'center', '11px sans-serif', C.w);
      out('dbl-out', h);
    }
  };
  function g0(C) { return C.g; }

  /* ---- Lab 4: a system of two inequalities ---- */
  SIM.sys = {
    html: function () {
      return '<p class="oc-small" style="margin:0 0 4px"><b>Inequality 1:</b> $a_1x + b_1$ (sign) $0$</p><div class="oc-ctl">' + H.pills('y1', SGP) + '</div>' + H.slider('ya1', '$a_1$', -4, 4, 1) + H.slider('yb1', '$b_1$', -8, 8, 1) +
        '<p class="oc-small" style="margin:8px 0 4px"><b>Inequality 2:</b> $a_2x + b_2$ (sign) $0$</p><div class="oc-ctl">' + H.pills('y2', SGP, undefined, 'or') + '</div>' + H.slider('ya2', '$a_2$', -4, 4, 1) + H.slider('yb2', '$b_2$', -8, 8, 1) +
        H.canvas('sys-cv', 230) + '<div class="oc-out" id="sys-out"></div>';
    },
    update: function () {
      var C = H.ctx2d('sys-cv'); if (!C) return; var g = C.g;
      var a1 = I(S.ya1, -4, 4), b1 = I(S.yb1, -8, 8), a2 = I(S.ya2, -4, 4), b2 = I(S.yb2, -8, 8), s1 = sgn(S.y1), s2 = sgn(S.y2);
      var A = solveK(a1, -b1, s1), B = solveK(a2, -b2, s2), M = meet(A, B), pts = [];
      [A, B].forEach(function (v) { if (isFinite(v.lo)) pts.push(v.lo); if (isFinite(v.hi)) pts.push(v.hi); });
      var R = range(pts), X = nline(C, R[0], R[1], 196);
      var y = [36, 96, 156];
      H.lab(g, '(1)', 6, y[0] - 12, NAVY, 'left', 'bold 11px sans-serif'); H.lab(g, '(2)', 6, y[1] - 12, VIO, 'left', 'bold 11px sans-serif'); H.lab(g, 'both', 6, y[2] - 12, OR, 'left', 'bold 11px sans-serif');
      [y[0], y[1], y[2]].forEach(function (yy) { H.line(g, 22, yy, C.w - 22, yy, '#e3e7f0', 1); });
      pts.forEach(function (v) { H.line(g, X(v), 20, X(v), 190, '#c9cfdd', 1, [3, 3]); });
      band(C, X, A, y[0], NAVY, R[0], R[1]); band(C, X, B, y[1], VIO, R[0], R[1]); band(C, X, M, y[2], OR, R[0], R[1]);
      if (A.empty) H.labIn(g, 'no solution', C.w / 2, y[0] + 4, NAVY, 'center', '11px sans-serif', C.w);
      if (B.empty) H.labIn(g, 'no solution', C.w / 2, y[1] + 4, VIO, 'center', '11px sans-serif', C.w);
      if (M.empty) H.labIn(g, 'empty: the two shaded parts do not overlap', C.w / 2, y[2] + 4, RED, 'center', 'bold 11px sans-serif', C.w);
      function one(a, b, s, V, k) {
        var t = '(' + k + ')\\ ' + lin(a, b) + ' ' + SG[s][0] + ' 0';
        if (a === 0) return H.tex(t) + H.rich(' has no $x$: it is ' + (V.all ? 'true for every $x$.' : 'never true.'));
        return H.tex(t + (a === 1 ? '' : ' \\Rightarrow ' + lin(a, 0) + ' ' + SG[s][0] + ' ' + (-b)) + ' \\Rightarrow x ' + SG[V.s][0] + ' ' + (V.lq || V.hq).t) + (a < 0 ? H.rich(' (divided by $' + a + '$, sign reversed)') : '');
      }
      var h = one(a1, b1, s1, A, 1) + BR + one(a2, b2, s2, B, 2) + BR;
      h += H.rich('<b>Solution of the system</b> = the part shaded on both lines (the intersection): ') + H.tex(ivTex(A) + ' \\cap ' + ivTex(B) + ' = ' + ivTex(M)) + BR;
      h += H.rich(M.empty ? 'The system has <b>no solution</b>, even though each inequality on its own may have many.' : Math.abs(M.lo - M.hi) < 1e-12 ? 'Only <b>one number</b> satisfies both: the two closed ends meet.' : (isFinite(M.lo) && isFinite(M.hi)) ? 'A <b>bounded interval</b>: the two rays point towards each other.' : 'The rays point the same way, so the answer is the <b>stronger</b> of the two conditions.');
      out('sys-out', h);
    }
  };

  /* ---- Lab 5: the marks problem, with the 0 to 100 limit ---- */
  SIM.marks = {
    html: function () {
      return '<div class="oc-ctl">' + H.pills('mmode', [['atl', 'Average at least $T$'], ['band', 'Average from $T$ to $T + 10$']]) + '</div>' +
        H.slider('m1', 'Test 1 marks (out of 100)', 0, 100, 1) + H.slider('m2', 'Test 2 marks (out of 100)', 0, 100, 1) + H.slider('mT', 'target average $T$', 33, 95, 1) +
        H.canvas('marks-cv', 130) + '<div class="oc-out" id="marks-out"></div>';
    },
    update: function () {
      var C = H.ctx2d('marks-cv'); if (!C) return; var g = C.g;
      var m1 = I(S.m1, 0, 100), m2 = I(S.m2, 0, 100), T = I(S.mT, 33, 95), band2 = S.mmode === 'band', lo = 3 * T - m1 - m2, hi = band2 ? 3 * (T + 10) - m1 - m2 : Infinity;
      var X = nline(C, 0, 100, 62), L = Math.max(0, lo), U = Math.min(100, hi), none = L > U;
      g.fillStyle = '#f4f5f8'; g.fillRect(X(0), 40, X(100) - X(0), 12);
      H.lab(g, 'possible marks: 0 to 100', X(0), 32, GREY, 'left', '11px sans-serif');
      if (!none) { g.fillStyle = 'rgba(255,107,10,.55)'; g.fillRect(X(L), 40, Math.max(2, X(U) - X(L)), 12); endpt(g, X(L), 46, true, OR); endpt(g, X(U), 46, true, OR); }
      if (lo > 100) H.labIn(g, 'needs ' + lo + ': more than 100!', X(100), 98, RED, 'right', 'bold 12px sans-serif', C.w);
      else if (!none) H.labIn(g, 'x from ' + L + ' to ' + U, (X(L) + X(U)) / 2, 98, OR, 'center', 'bold 12px sans-serif', C.w);
      else H.labIn(g, 'no possible mark', C.w / 2, 98, RED, 'center', 'bold 12px sans-serif', C.w);
      var h = H.rich('Meera scored $' + m1 + '$ and $' + m2 + '$ in two unit tests. Let $x$ be her mark in the third test, so $0 \\le x \\le 100$.') + BR;
      h += H.tex('\\dfrac{' + m1 + ' + ' + m2 + ' + x}{3} \\ge ' + T + ' \\Rightarrow ' + (m1 + m2) + ' + x \\ge ' + 3 * T + ' \\Rightarrow x \\ge ' + lo) + BR;
      if (band2) h += H.tex('\\dfrac{' + m1 + ' + ' + m2 + ' + x}{3} \\le ' + (T + 10) + ' \\Rightarrow x \\le ' + hi) + BR;
      h += H.rich('Combine with $0 \\le x \\le 100$: ');
      if (none) h += H.rich(lo > 100 ? '<b>impossible.</b> She would need $' + lo + '$, more than full marks. An algebra answer must always be checked against what $x$ can be.' : '<b>no mark works:</b> even 0 makes the average higher than $' + (T + 10) + '$.');
      else h += H.tex('x \\in [' + L + ', ' + U + ']') + H.rich(lo <= 0 ? '. <b>Any mark works</b>: the first two tests already give the average. The algebra said $x \\ge ' + lo + '$, but marks cannot be negative.' : '. <b>The minimum mark she needs is ' + L + '.</b>' + (band2 && hi < 100 ? ' She must also not score more than ' + U + ' to stay in the band.' : ''));
      out('marks-out', h);
    }
  };

  /* ---- Lab 6 (JEE): sign scheme for (x - a)(x - b) or (x - a)(x - b)/(x - c) ---- */
  function fac(a) { return a === 0 ? 'x' : '(x ' + (a > 0 ? '- ' + a : '+ ' + (-a)) + ')'; }
  SIM.wavy = {
    html: function () {
      return '<div class="oc-ctl">' + H.pills('wf', [['prod', '$(x-a)(x-b)$'], ['rat', '$\\dfrac{(x-a)(x-b)}{x-c}$']]) + '</div><div class="oc-ctl">' + H.pills('ws', [['gt', '$> 0$'], ['ge', '$\\ge 0$'], ['lt', '$< 0$'], ['le', '$\\le 0$']], undefined, 'or') + '</div>' +
        H.slider('wa', '$a$', -5, 5, 1) + H.slider('wb', '$b$', -5, 5, 1) + (S.wf === 'rat' ? H.slider('wc', '$c$', -5, 5, 1) : '') +
        H.canvas('wavy-cv', 170) + '<div class="oc-out" id="wavy-out"></div>';
    },
    update: function () {
      var C = H.ctx2d('wavy-cv'); if (!C) return; var g = C.g;
      var a = I(S.wa, -5, 5), b = I(S.wb, -5, 5), rat = S.wf === 'rat', c = rat ? I(S.wc, -5, 5) : null, s = sgn(S.ws), strict = s === 'gt' || s === 'lt', want = s === 'gt' || s === 'ge' ? 1 : -1;
      var f = function (x) { return (x - a) * (x - b) / (rat ? x - c : 1); };
      var cr = [a, b].concat(rat ? [c] : []).filter(function (v, i, A) { return A.indexOf(v) === i; }).sort(function (u, v) { return u - v; });
      var lo = -7, hi = 7, y = 112, X = nline(C, lo, hi, y), k, pieces = [];
      /* pieces: open intervals and the critical points between them, each marked in or out */
      for (k = 0; k <= cr.length; k++) {
        var l = k ? cr[k - 1] : -Infinity, r = k < cr.length ? cr[k] : Infinity, mid = k === 0 ? r - 1 : k === cr.length ? l + 1 : (l + r) / 2, sg = Math.sign(f(mid));
        pieces.push({ type: 'iv', l: l, r: r, sg: sg, inS: sg === want });
        if (k < cr.length) { var p = cr[k], undef = rat && p === c; pieces.push({ type: 'pt', v: p, undef: undef, inS: !undef && !strict }); }
      }
      /* the wavy curve and the signs */
      g.save(); g.strokeStyle = NAVY; g.lineWidth = 1.8; g.beginPath();
      pieces.forEach(function (pc) { if (pc.type !== 'iv') return; var x0 = pc.l === -Infinity ? lo - 0.4 : pc.l, x1 = pc.r === Infinity ? hi + 0.4 : pc.r, i;
        for (i = 0; i <= 30; i++) { var x = x0 + (x1 - x0) * i / 30, yy = y - pc.sg * 34 * Math.sin(Math.PI * i / 30); if (i) g.lineTo(X(x), yy); else g.moveTo(X(x), yy); } });
      g.stroke(); g.restore();
      pieces.forEach(function (pc) { if (pc.type !== 'iv') return; var x0 = pc.l === -Infinity ? lo : pc.l, x1 = pc.r === Infinity ? hi : pc.r, xm = X((x0 + x1) / 2);
        H.labIn(g, pc.sg > 0 ? '+' : '−', xm, pc.sg > 0 ? y - 42 : y + 52, pc.sg > 0 ? GREEN : RED, 'center', 'bold 16px sans-serif', C.w);
        if (pc.inS) { g.strokeStyle = OR; g.lineWidth = 5; g.globalAlpha = 0.8; g.beginPath(); g.moveTo(X(pc.l === -Infinity ? lo - 0.6 : pc.l), y); g.lineTo(X(pc.r === Infinity ? hi + 0.6 : pc.r), y); g.stroke(); g.globalAlpha = 1; } });
      pieces.forEach(function (pc) { if (pc.type === 'pt') { endpt(g, X(pc.v), y, pc.inS, pc.undef ? RED : pc.inS ? OR : INK); if (pc.undef) H.labIn(g, 'not defined', X(pc.v), y + 34, RED, 'center', '10px sans-serif', C.w); } });
      /* merge the pieces into intervals */
      var parts = [], cur = null;
      pieces.forEach(function (pc, i) {
        if (pc.inS) {
          if (!cur) cur = pc.type === 'iv' ? { lo: pc.l, loC: false } : { lo: pc.v, loC: true };
          cur.hi = pc.type === 'iv' ? pc.r : pc.v; cur.hiC = pc.type === 'pt';
        } else if (cur) { parts.push(cur); cur = null; }
        if (i === pieces.length - 1 && cur) parts.push(cur);
      });
      var tx = function (v) { return v === -Infinity ? '-\\infty' : v === Infinity ? '\\infty' : String(v); };
      var setT = parts.length ? parts.map(function (p) { return p.lo === p.hi ? '\\{' + p.lo + '\\}' : (p.loC ? '[' : '(') + tx(p.lo) + ', ' + tx(p.hi) + (p.hiC ? ']' : ')'); }).join(' \\cup ') : '\\phi';
      var ex = fac(a) + fac(b); if (a === b) ex = fac(a).replace(/^x$/, 'x') + '^2';
      if (rat) ex = '\\dfrac{' + ex + '}{' + fac(c).replace(/^\((.*)\)$/, '$1') + '}';
      var h = H.rich('<b>Solve</b> $' + ex + ' ' + SG[s][0] + ' 0$ <b>(JEE)</b>.') + BR;
      h += H.rich('Critical points (where a factor is zero): $' + cr.join(',\\ ') + '$. Mark them on the line; in each gap the expression keeps one sign.') + BR;
      h += H.rich('Signs from left to right: ' + pieces.filter(function (p) { return p.type === 'iv'; }).map(function (p) { return p.sg > 0 ? '$+$' : '$-$'; }).join(', ') + '. The rightmost gap is $+$ because every factor is positive for large $x$.') + BR;
      if (a === b) h += H.rich('<b>$' + fac(a) + '$ appears twice</b> (an even power), so the sign does <b>not</b> change at $x = ' + a + '$.') + BR;
      if (rat && (c === a || c === b)) h += H.rich('<b>$x = ' + c + '$ is a zero of the top and of the bottom.</b> Do not cancel blindly: the expression is not defined there, so $x = ' + c + '$ is left out.') + BR;
      if (rat) h += H.rich('<b>$x = ' + c + '$ makes the denominator 0:</b> never included, even with $' + SG[s][0] + '$.') + BR;
      h += H.rich('<b>Solution set:</b> $' + setT + '$.');
      out('wavy-out', h);
    }
  };

  M11start({
    id: 'ch5', n: 5, title: 'Linear Inequalities',
    start: {
      lead: 'An inequality says that one quantity is less than, or more than, another. Solving one is almost the same as solving an equation, with one rule that changes everything: when you multiply or divide both sides by a negative number, the sign turns round. Learn that rule, learn to show the answer on a number line, and this short chapter becomes easy marks.',
      steps: [
        ['Learn the words and symbols.', '$<$, $>$, $\\le$, $\\ge$, strict and slack inequalities, and interval notation such as $(-\\infty, 3]$.'],
        ['Learn the three rules.', 'Adding or subtracting keeps the sign; multiplying or dividing by a positive number keeps it; by a negative number reverses it. Try the first lab before anything else.'],
        ['Solve one-variable inequalities.', 'Clear fractions with the LCM, collect $x$ on one side, divide, and write the answer as a set or an interval.'],
        ['Notice what $x$ is allowed to be.', 'The same inequality has different answers when $x$ is real, an integer or a natural number.'],
        ['Draw every answer on a number line.', 'An open circle for $<$ or $>$, a filled circle for $\\le$ or $\\ge$, and a ray or a segment for the solution.'],
        ['Solve systems and double inequalities.', 'Solve each inequality, then take the common part. In $p < ax + b < q$, do each step to all three parts.'],
        ['Then the word problems and the JEE extra.', 'Marks, temperatures, consecutive numbers and lengths. JEE students also learn the sign scheme (wavy curve) for products and quotients.']
      ],
      note: 'The CBSE 2025-26 syllabus names: linear inequalities, algebraic solutions of linear inequalities in one variable and their representation on the number line. The graphical solution of linear inequalities in two variables, and of a system of them, is listed among the portions deleted for 2025-26, so it is not in this studio (you meet half-planes again in Class 12 Linear Programming). One topic on product and quotient inequalities (the wavy-curve method) is marked JEE: it is beyond the CBSE paper but needed in JEE Main for domains and quadratic inequalities.',
      facts: [
        ['a < b \\Rightarrow a + c < b + c', 'Adding or subtracting the same number keeps the sign'],
        ['a < b,\\ c > 0 \\Rightarrow ac < bc', 'Multiplying by a positive number keeps the sign'],
        ['a < b,\\ c < 0 \\Rightarrow ac > bc', 'Multiplying by a negative number reverses the sign'],
        ['x \\le 3 \\iff x \\in (-\\infty, 3]', 'Square bracket: end included. Round bracket: end left out'],
        ['p < ax + b < q', 'Do every step to all three parts'],
        ['x \\in A \\cap B', 'A system of inequalities: the common part of the solutions']
      ],
      board: ['A short chapter that gives quick, sure marks', 'Expect an MCQ or a short answer on solving one inequality and showing it on the number line, a double inequality, and a word problem on marks, temperature or consecutive numbers. Written answers lose marks for a missed sign reversal or a wrong circle on the number line.'],
      jee: 'JEE Main has no separate chapter for this: the same rules sit inside quadratic and rational inequalities, modulus inequalities and domains of functions.'
    },
    T: [
      {
        id: 'basics', icon: '📏', name: 'Inequalities and how to write their solutions',
        idea: 'Two real numbers or expressions joined by $<$, $>$, $\\le$ or $\\ge$ form an inequality. $<$ and $>$ are strict inequalities; $\\le$ and $\\ge$ are slack (non-strict) ones, which also allow equality. A linear inequality in one variable has the form $ax + b < 0$ (or with $>$, $\\le$, $\\ge$) with $a \\ne 0$. A solution is a value of $x$ that makes it a true statement, and the solution set is all such values. The answer depends on which numbers $x$ may take: real numbers, integers or natural numbers.',
        f: [
          ['ax + b < 0\\ \\ (a \\ne 0)', 'A linear inequality in one variable; also with $>$, $\\le$ or $\\ge$ in place of $<$.'],
          ['a < x < b \\iff x \\in (a, b)', 'Open interval: both ends left out.'],
          ['a \\le x \\le b \\iff x \\in [a, b]', 'Closed interval: both ends included.'],
          ['a \\le x < b \\iff x \\in [a, b)', 'Half-open interval.'],
          ['x > a \\iff x \\in (a, \\infty)', 'A ray to the right. $\\infty$ always takes a round bracket.'],
          ['x \\le a \\iff x \\in (-\\infty, a]', 'A ray to the left, with the end included.']
        ],
        ex: [
          { tag: '2 marks', q: 'Solve $24x < 100$ when (i) $x$ is a natural number, (ii) $x$ is an integer.',
            steps: ['Divide both sides by 24, a positive number: $x < \\dfrac{100}{24} = \\dfrac{25}{6}$, that is $x < 4.17$ (about).',
              '(i) Natural numbers less than $\\dfrac{25}{6}$: $1, 2, 3, 4$.',
              '(ii) Integers less than $\\dfrac{25}{6}$: $\\dots, -2, -1, 0, 1, 2, 3, 4$.'],
            ans: '(i) $\\{1, 2, 3, 4\\}$, (ii) $\\{\\dots, -2, -1, 0, 1, 2, 3, 4\\}$.' },
          { tag: '1 mark', q: 'Write in interval notation: (i) $-2 < x \\le 5$, (ii) $x \\ge -3$, (iii) all real $x$ with $x < 7$.',
            steps: ['(i) The left end is left out, the right end included.', '(ii) A ray to the right starting at $-3$, which is included.', '(iii) A ray to the left; $7$ is left out.'],
            ans: '(i) $(-2, 5]$, (ii) $[-3, \\infty)$, (iii) $(-\\infty, 7)$.' }
        ],
        rules: [
          ['$\\le$ and $\\ge$ include the end point: square bracket and filled circle.', '$\\infty$ and $-\\infty$ are not numbers, so they always take a round bracket.'],
          ['When no set is mentioned, take $x$ to be a real number.', 'Word problems fix the set for you: a number of students or pens must be a whole number.']
        ],
        hooks: [
          ['The mouth eats the bigger number.', 'In $3 < 7$ the open side of $<$ faces the larger number.'],
          ['Line under the sign, line closed.', 'A line under the sign ($\\le$, $\\ge$) means the circle is filled and the bracket is square.']
        ],
        mist: ['Writing $[3, \\infty]$ with a square bracket at infinity.',
          'Giving the real answer $x < \\dfrac{25}{6}$ when the question asks for natural numbers.',
          'Forgetting that $0$ and negative integers are integers but not natural numbers.'],
        board: 'A 1 mark MCQ or fill-in on interval notation, or on solving one inequality when $x$ is a natural number or an integer.',
        jee: 'Interval notation is the language of every JEE answer on domains and ranges. Be fluent with $\\cup$ and with excluding single points, such as $\\mathbb{R} - \\{2\\}$.',
        sim: 'solve'
      },
      {
        id: 'rules', icon: '⚖️', name: 'The rules for solving: when the sign turns round',
        idea: 'You may add or subtract the same number on both sides, and you may multiply or divide both sides by the same positive number: the inequality stays true with the same sign. When you multiply or divide both sides by a negative number, the order of the two numbers turns round, so the sign must be reversed. On the number line, multiplying by a negative number reflects every point in 0, so the left point becomes the right one.',
        f: [
          ['a < b \\Rightarrow a \\pm c < b \\pm c', 'Rule 1: add or subtract any number, positive or negative.'],
          ['ac < bc,\\ \\dfrac{a}{c} < \\dfrac{b}{c}', 'Rule 2: if $a < b$ and $c > 0$. Multiply or divide by a positive number, sign stays.'],
          ['ac > bc,\\ \\dfrac{a}{c} > \\dfrac{b}{c}', 'Rule 3: if $a < b$ and $c < 0$. Multiply or divide by a negative number, sign reverses.'],
          ['a < b \\iff -a > -b', 'A special case of rule 3, with $c = -1$.'],
          ['a < b \\iff b > a', 'Swapping the two sides also turns the sign round.']
        ],
        ex: [
          { tag: '2 marks', q: 'Solve $-4x > 12$ and show it on the number line.',
            steps: ['Divide both sides by $-4$, a negative number, so reverse the sign.', '$x < \\dfrac{12}{-4}$, that is $x < -3$.', 'On the number line: an open circle at $-3$ and a ray to the left.'],
            ans: '$x \\in (-\\infty, -3)$.' },
          { tag: '2 marks', q: 'Solve $5 - 2x \\le 11$.',
            steps: ['Subtract 5 from both sides: $-2x \\le 6$.', 'Divide by $-2$ and reverse the sign: $x \\ge -3$.'],
            ans: '$x \\in [-3, \\infty)$.' }
        ],
        rules: [
          ['Negative multiplier or divisor: reverse the sign.', 'Adding or subtracting a negative number does not reverse anything.'],
          ['Never multiply both sides by an expression such as $x$ or $(x - 2)$.', 'You do not know whether it is positive or negative. Bring everything to one side and use signs instead (JEE topic).'],
          ['Multiplying by 0 is not allowed as a step.', 'It turns any inequality into $0 = 0$ and destroys the information.']
        ],
        hooks: [
          ['Negative flips.', 'Times or divide by a negative: flip the sign, just as $2 < 3$ but $-2 > -3$.'],
          ['Keep $x$ positive.', 'Collect the $x$ terms on the side where the coefficient comes out positive, and you never need to divide by a negative.']
        ],
        mist: ['Dividing by a negative coefficient and forgetting to reverse the sign: the most common error in the chapter.',
          'Reversing the sign when subtracting a number, as in $x - 5 > 2 \\Rightarrow x < 7$.',
          'Cross-multiplying $\\dfrac{1}{x} < 2$ to get $1 < 2x$, without knowing the sign of $x$.'],
        board: 'Every question in this chapter tests the reversal rule somewhere. In a written answer, write “dividing by $-4$, the sign is reversed” beside the step.',
        jee: 'In $\\dfrac{x + 1}{x - 2} > 1$ you cannot cross-multiply. Subtract 1 and study the sign of $\\dfrac{3}{x - 2}$ instead.',
        sim: 'flip'
      },
      {
        id: 'onevar', icon: '✍️', name: 'Solving linear inequalities in one variable',
        idea: 'Treat the inequality like an equation, step by step: remove brackets, clear fractions by multiplying by the LCM of the denominators (a positive number), collect the $x$ terms on one side and the numbers on the other, and divide by the coefficient of $x$, reversing the sign if it is negative. If the $x$ terms cancel, you are left with a statement about numbers only: if it is true, every real $x$ is a solution; if it is false, there is no solution.',
        f: [
          ['ax + b < cx + d \\Rightarrow (a - c)x < d - b', 'Collect $x$ on the left and numbers on the right.'],
          ['x < \\dfrac{d - b}{a - c}', 'Divide, when $a > c$. If $a < c$ the sign reverses: $x > \\dfrac{d - b}{a - c}$.'],
          ['a = c:\\ 0 < d - b', 'No $x$ left. True: all reals. False: no solution ($\\phi$).'],
          ['\\dfrac{x}{p} + \\dfrac{x}{q} < r \\Rightarrow qx + px < pqr', 'With $p, q > 0$: multiply by the positive LCM to clear fractions; the sign stays.']
        ],
        ex: [
          { tag: '3 marks', q: 'Solve $\\dfrac{x}{3} > \\dfrac{x}{2} + 1$ for real $x$ and show the solution on the number line.',
            steps: ['Multiply both sides by 6, the LCM, a positive number: $2x > 3x + 6$.',
              'Subtract $3x$ from both sides: $-x > 6$.',
              'Multiply by $-1$ and reverse the sign: $x < -6$.',
              'Number line: an open circle at $-6$ and a ray to the left.'],
            ans: '$x \\in (-\\infty, -6)$.' },
          { tag: '3 marks', q: 'Solve $3(2 - x) \\ge 2(1 - x)$.',
            steps: ['Open the brackets: $6 - 3x \\ge 2 - 2x$.', 'Collect: $-3x + 2x \\ge 2 - 6$, so $-x \\ge -4$.', 'Multiply by $-1$ and reverse: $x \\le 4$.'],
            ans: '$x \\in (-\\infty, 4]$.' },
          { tag: '2 marks', q: 'Solve (i) $2(x + 3) > 2x - 1$, (ii) $3x - 4 < 3(x - 2)$.',
            steps: ['(i) $2x + 6 > 2x - 1$ gives $6 > -1$, which is true for every $x$.', '(ii) $3x - 4 < 3x - 6$ gives $-4 < -6$, which is false for every $x$.'],
            ans: '(i) every real number, $(-\\infty, \\infty)$; (ii) no solution, $\\phi$.' }
        ],
        rules: [
          ['Clear fractions first, using the LCM.', 'The LCM is positive, so the sign stays. If a denominator contains $x$ this step is not allowed.'],
          ['Check your answer with one test value from the solution set.', 'Also try the end point: it should give equality, which tells you whether it is included.']
        ],
        hooks: [
          ['BCCD: Brackets, Clear fractions, Collect, Divide.', 'And at the D, look at the sign of what you divide by.'],
          ['Test with zero.', 'If 0 is in your answer, putting $x = 0$ in the question must give a true statement, and the other way round.']
        ],
        mist: ['Multiplying only one term by the LCM instead of every term on both sides.',
          'Opening $-2(x - 3)$ as $-2x - 6$ instead of $-2x + 6$.',
          'Writing “no solution” when the $x$ terms cancel and the statement left is true.'],
        board: 'A 2 or 3 mark question: solve an inequality with brackets or fractions and show the solution on the number line.',
        jee: 'The same algebra is the last step of many questions: once a modulus or a logarithm is removed, you are left with a linear inequality to solve and intersect with the domain.',
        sim: 'solve'
      },
      {
        id: 'numline', icon: '🔵', name: 'Showing the solution on the number line',
        idea: 'Draw a number line and mark the end point. Use an open (hollow) circle when the end point is left out, for $<$ and $>$, and a filled (dark) circle when it is included, for $\\le$ and $\\ge$. Then shade or draw a thick line over the solution: a ray for $x < a$ or $x \\ge a$, a segment for $a \\le x < b$. When $x$ is an integer or a natural number, mark only the separate points, not a shaded line.',
        f: [
          ['x > a', 'Open circle at $a$, ray to the right.'],
          ['x \\le a', 'Filled circle at $a$, ray to the left.'],
          ['a < x \\le b', 'Open circle at $a$, filled circle at $b$, segment between.'],
          ['x \\in \\mathbb{Z},\\ -2 \\le x < 3', 'Separate dots at $-2, -1, 0, 1, 2$.']
        ],
        ex: [
          { tag: '2 marks', q: 'Solve $7x + 3 < 5x + 9$ and show the graph of the solutions on the number line.',
            steps: ['$7x - 5x < 9 - 3$, so $2x < 6$.', 'Divide by 2: $x < 3$.', 'Open circle at 3 (3 is not a solution), thick line to the left.'],
            ans: '$x \\in (-\\infty, 3)$.' },
          { tag: '2 marks', q: 'Solve $\\dfrac{3x - 4}{2} \\ge \\dfrac{x + 1}{4} - 1$ and show it on the number line.',
            steps: ['Multiply by 4: $2(3x - 4) \\ge (x + 1) - 4$.', '$6x - 8 \\ge x - 3$, so $5x \\ge 5$.', '$x \\ge 1$: filled circle at 1, ray to the right.'],
            ans: '$x \\in [1, \\infty)$.' }
        ],
        rules: [
          ['Open circle for strict, filled for slack.', 'If $x$ is restricted to integers, draw dots only; there are no circles at non-integer end points.'],
          ['Label the end point with its exact value, such as $\\dfrac{7}{3}$.', 'Do not round an end point to a decimal; you cannot then tell whether a nearby integer is included.']
        ],
        hooks: [
          ['Hollow means “not home”.', 'The open circle: the end point is not part of the answer.'],
          ['Ray for one condition, segment for two.', 'Two end points mean the solution is bounded on both sides.']
        ],
        mist: ['Using a filled circle for $<$, or an open circle for $\\ge$.',
          'Shading the wrong direction after reversing the sign: check with a test point.',
          'Drawing a continuous line when $x$ is a natural number.'],
        board: 'The number line carries a mark in almost every answer of this chapter: draw it with a ruler and label the end point.',
        jee: 'Sign charts in JEE are drawn on the same number line, with critical points marked open or filled before the sign of each gap is written.',
        sim: 'solve'
      },
      {
        id: 'system', icon: '🔗', name: 'Systems of inequalities and double inequalities',
        idea: 'A system of inequalities is two or more inequalities that must hold together. Solve each one on its own, draw the solutions on the same number line, and take the part common to all: the intersection. If the rays point away from each other, the system has no solution. A double inequality such as $-5 \\le \\dfrac{2 - 3x}{4} \\le 9$ is a system written in one line; you may do each step to all three parts at once, remembering to reverse both signs when you divide by a negative number.',
        f: [
          ['\\{x : P(x)\\} \\cap \\{x : Q(x)\\}', 'Solution of a system: values that satisfy every inequality.'],
          ['x > a,\\ x < b \\Rightarrow x \\in (a, b)', 'When $a < b$: rays pointing towards each other give a bounded interval.'],
          ['x > a,\\ x < b \\Rightarrow \\phi', 'When $a \\ge b$: rays pointing apart, no solution.'],
          ['\\dfrac{p - n}{m} < x < \\dfrac{q - n}{m}', 'Solution of $p < mx + n < q$ when $m > 0$.'],
          ['\\dfrac{q - n}{m} < x < \\dfrac{p - n}{m}', 'Solution of $p < mx + n < q$ when $m < 0$: both signs reverse and the ends swap.']
        ],
        ex: [
          { tag: '3 marks', q: 'Solve $-5 \\le \\dfrac{2 - 3x}{4} \\le 9$.',
            steps: ['Multiply all three parts by 4: $-20 \\le 2 - 3x \\le 36$.',
              'Subtract 2 from all three: $-22 \\le -3x \\le 34$.',
              'Divide by $-3$ and reverse both signs: $\\dfrac{22}{3} \\ge x \\ge -\\dfrac{34}{3}$.',
              'Write it from the smaller end: $-\\dfrac{34}{3} \\le x \\le \\dfrac{22}{3}$.'],
            ans: '$x \\in \\left[-\\dfrac{34}{3}, \\dfrac{22}{3}\\right]$.' },
          { tag: '3 marks', q: 'Solve the system $3x - 7 < 5 + x$ and $11 - 5x \\le 1$, and show it on the number line.',
            steps: ['First: $2x < 12$, so $x < 6$.', 'Second: $-5x \\le -10$, so $x \\ge 2$ (sign reversed).', 'Common part of $x < 6$ and $x \\ge 2$: filled circle at 2, open circle at 6, segment between.'],
            ans: '$x \\in [2, 6)$.' },
          { tag: '2 marks', q: 'Solve the system $2x + 1 > 7$ and $3x - 2 < 4$.',
            steps: ['First: $2x > 6$, so $x > 3$.', 'Second: $3x < 6$, so $x < 2$.', 'No number is both more than 3 and less than 2.'],
            ans: 'No solution: $\\phi$.' }
        ],
        rules: [
          ['“and” means the common part (intersection).', 'If the question says “or”, the answer is the union; school questions on systems mean “and”.'],
          ['In a double inequality, every step is done to all three parts.', 'Dividing by a negative reverses both signs; then rewrite with the smaller number on the left.']
        ],
        hooks: [
          ['Two lines, one overlap.', 'Draw each solution on its own row, then shade where both rows are shaded.'],
          ['Sandwich: whatever you do to the filling, do to both slices.', 'In $p < mx + n < q$ all three parts change together.']
        ],
        mist: ['Taking the union instead of the intersection for a system.',
          'Reversing only one of the two signs when dividing a double inequality by a negative number.',
          'Leaving the answer as $\\dfrac{22}{3} \\ge x \\ge -\\dfrac{34}{3}$ without rewriting it as an interval.'],
        board: 'A 3 mark question: solve a system of two or three inequalities, or a double inequality, and show the common solution on the number line.',
        jee: 'Domains of functions such as $\\sqrt{x - 2} + \\log(5 - x)$ are systems: $x \\ge 2$ and $x < 5$ give $[2, 5)$.',
        sim: 'sys', sim2: 'dbl'
      },
      {
        id: 'apply', icon: '🎓', name: 'Word problems',
        idea: 'Choose a letter for the unknown and write down what values it can take (a mark between 0 and 100, a whole number of pens, a positive length). Translate the words: “at least” is $\\ge$, “at most” and “not more than” are $\\le$, “more than” is $>$, “less than” is $<$, and “between” usually means a double inequality. Solve, then check the answer against the conditions on the unknown before you state it in words.',
        f: [
          ['\\text{at least } k:\\ \\ge k', 'The end point is included.'],
          ['\\text{at most } k:\\ \\le k', 'Also “not more than”. The end point is included.'],
          ['x \\ge 3k - a_1 - a_2', 'From $\\dfrac{a_1 + a_2 + x}{3} \\ge k$: the third mark needed for an average of at least $k$.'],
          ['C = \\dfrac{5}{9}(F - 32)', 'Celsius and Fahrenheit: convert a range by doing the same steps to both ends.'],
          ['x,\\ x + 2,\\ x + 4,\\ \\dots', 'Consecutive odd (or even) numbers, with $x$ odd (or even).']
        ],
        ex: [
          { tag: '3 marks', q: 'Arjun scored 72 and 65 in the first two unit tests. Find the least mark he must get in the third test (out of 100) so that his average is at least 75.',
            steps: ['Let $x$ be the third mark, $0 \\le x \\le 100$.', '$\\dfrac{72 + 65 + x}{3} \\ge 75$, so $137 + x \\ge 225$.', '$x \\ge 88$, which is possible as $88 \\le 100$.'],
            ans: 'He needs at least 88 marks.' },
          { tag: '3 marks', q: 'Find all pairs of consecutive odd natural numbers, both greater than 10, whose sum is less than 40.',
            steps: ['Let the numbers be $x$ and $x + 2$, with $x$ odd and $x > 10$.', '$x + (x + 2) < 40$, so $2x < 38$ and $x < 19$.', 'Odd $x$ with $10 < x < 19$: $11, 13, 15, 17$.'],
            ans: '$(11, 13), (13, 15), (15, 17), (17, 19)$.' },
          { tag: '3 marks', q: 'A medicine must be stored between $68^{\\circ}$F and $77^{\\circ}$F. Find the range in degrees Celsius, given $F = \\dfrac{9}{5}C + 32$.',
            steps: ['$68 < \\dfrac{9}{5}C + 32 < 77$.', 'Subtract 32: $36 < \\dfrac{9}{5}C < 45$.', 'Multiply by $\\dfrac{5}{9}$ (positive): $20 < C < 25$.'],
            ans: 'Between $20^{\\circ}$C and $25^{\\circ}$C.' }
        ],
        rules: [
          ['After solving, intersect with what the unknown can be.', 'A required mark above 100 means the target cannot be reached; a negative requirement means any mark will do.'],
          ['“Between” in a word problem: read whether the ends are included.', 'If the question says “between” with no other hint, take the ends as left out ($<$).']
        ],
        hooks: [
          ['At least is a floor, at most is a ceiling.', 'Floor: $\\ge$. Ceiling: $\\le$.'],
          ['Answer in words, with units.', 'The last line should read like the question: “at least 88 marks”, “between 20 and 25 degrees Celsius”.']
        ],
        mist: ['Translating “at least” as $>$.',
          'Forgetting that the pair of odd numbers must both be greater than 10, and listing $(9, 11)$.',
          'Stopping at $x \\ge 88$ without saying what it means in the question.'],
        board: 'A 3 or 4 mark word problem: marks and averages, temperature ranges, consecutive numbers, sides of a triangle or the cost of a plan. The setting carries marks.',
        jee: 'Word problems are rare in JEE for this chapter, but the habit of intersecting with the allowed values (positive, integer, inside the domain) is tested everywhere.',
        sim: 'marks'
      },
      {
        id: 'jee', icon: '🚀', name: 'Product, quotient and modulus inequalities (JEE)',
        idea: '<b>This topic goes beyond the CBSE 2025-26 paper. It is here for JEE.</b> To solve $\\dfrac{(x - a)(x - b)}{x - c} > 0$, never cross-multiply. Mark the critical points where a factor is zero; in each gap between them the expression keeps one sign. Start with $+$ in the rightmost gap and change sign at each critical point that comes from a factor with an odd power (the wavy-curve method). Points that make the denominator zero are always left out. For modulus, $|x - a| < r$ means $x$ is within $r$ of $a$.',
        f: [
          ['(x - a)(x - b) < 0 \\Rightarrow a < x < b', 'When $a < b$: between the roots.'],
          ['(x - a)(x - b) > 0 \\Rightarrow x \\notin [a, b]', 'When $a < b$: outside the roots, $x < a$ or $x > b$.'],
          ['\\dfrac{P(x)}{Q(x)} \\ge 0', 'Include zeros of $P$, never zeros of $Q$.'],
          ['|x - a| < r \\iff a - r < x < a + r', 'Distance from $a$ less than $r$, for $r > 0$.'],
          ['|x - a| > r \\iff x \\notin [a - r, a + r]', 'Distance from $a$ more than $r$: $x < a - r$ or $x > a + r$.']
        ],
        ex: [
          { tag: 'JEE', q: 'Solve $\\dfrac{x + 1}{x - 2} > 1$.',
            steps: ['Do not cross-multiply. Subtract 1: $\\dfrac{x + 1 - (x - 2)}{x - 2} > 0$, that is $\\dfrac{3}{x - 2} > 0$.', 'The numerator 3 is positive, so the fraction is positive exactly when $x - 2 > 0$.'],
            ans: '$x \\in (2, \\infty)$.' },
          { tag: 'JEE', q: 'Solve $\\dfrac{(x - 1)(x + 2)}{x - 3} \\le 0$.',
            steps: ['Critical points: $-2, 1, 3$.', 'Signs from the right: $+$ on $(3, \\infty)$, $-$ on $(1, 3)$, $+$ on $(-2, 1)$, $-$ on $(-\\infty, -2)$.', 'Take the $-$ gaps, include $-2$ and $1$ (numerator zero), leave out 3 (denominator zero).'],
            ans: '$x \\in (-\\infty, -2] \\cup [1, 3)$.' },
          { tag: 'JEE', q: 'Solve $|2x - 3| \\le 5$.',
            steps: ['$-5 \\le 2x - 3 \\le 5$.', 'Add 3: $-2 \\le 2x \\le 8$.', 'Divide by 2: $-1 \\le x \\le 4$.'],
            ans: '$x \\in [-1, 4]$.' }
        ],
        rules: [
          ['Bring everything to one side and compare with 0.', 'Cross-multiplying is allowed only if you know the denominator is positive, such as $x^2 + 1$.'],
          ['The sign changes at each critical point.', 'Not at a factor with an even power, such as $(x - 1)^2$: there the sign stays the same.']
        ],
        hooks: [
          ['Plus on the right, then alternate.', 'For factors written as $(x - a)$, the rightmost gap is always positive.'],
          ['Zeros of the bottom are holes.', 'Always an open circle, whatever the sign.']
        ],
        mist: ['Cross-multiplying $\\dfrac{x + 1}{x - 2} > 1$ to get $x + 1 > x - 2$, which is true for every $x$.',
          'Including the point where the denominator is zero in a $\\ge$ or $\\le$ answer.',
          'Changing sign at a repeated factor.'],
        board: 'Not needed for the school paper on the CBSE 2025-26 course. The algebra of one-variable linear inequalities is all you need there.',
        jee: 'Used every year inside other chapters: domains of $\\log$ and square-root functions, ranges, quadratic inequalities and modulus questions.',
        sim: 'wavy'
      }
    ],
    SIMS: [
      { id: 'flip', icon: '⚖️', title: 'When does the sign turn round?', desc: 'Add, multiply or divide two numbers by $k$ and watch their order on the number line. Only a negative multiplier or divisor reverses it.' },
      { id: 'solve', icon: '✍️', title: 'Solve $ax + b < cx + d$', desc: 'Set the coefficients and the sign, see every step with the reversal, and read the answer for real, integer or natural $x$.' },
      { id: 'dbl', icon: '🥪', title: 'Double inequality', desc: 'Solve $p < mx + n < q$ by working on all three parts, and see both signs reverse when $m$ is negative.' },
      { id: 'sys', icon: '🔗', title: 'System of two inequalities', desc: 'Solve each inequality on its own row and see the common part: a segment, a ray, a single point or nothing.' },
      { id: 'marks', icon: '🎓', title: 'The marks you need', desc: 'Set two test marks and a target average and find the third mark needed, checked against the limits 0 and 100.' },
      { id: 'wavy', icon: '〰️', title: 'Sign scheme (JEE)', desc: 'Move the critical points of $(x-a)(x-b)$ or $\\frac{(x-a)(x-b)}{x-c}$ and read the solution from the wavy curve.' }
    ],
    S: { fop: 'mul', fp: -2, fq: 3, fk: -2, ss: 'lt', sdom: 'R', sa: 2, sb: 3, sc: 5, sd: -6, d1: 'le', d2: 'le', dp: -5, dm: -3, dn: 2, dr: 9,
      y1: 'lt', ya1: 1, yb1: -6, y2: 'ge', ya2: -1, yb2: 2, mmode: 'atl', m1: 72, m2: 65, mT: 75, wf: 'rat', ws: 'le', wa: 1, wb: -2, wc: 3 },
    SIM: SIM,
    sheet: [
      { title: 'Which way does the circle go?', head: ['Inequality', 'Interval', 'Number line'],
        rows: [
          ['$x > a$', '$(a, \\infty)$', 'open circle at $a$, ray to the right'],
          ['$x \\ge a$', '$[a, \\infty)$', 'filled circle at $a$, ray to the right'],
          ['$x < a$', '$(-\\infty, a)$', 'open circle at $a$, ray to the left'],
          ['$x \\le a$', '$(-\\infty, a]$', 'filled circle at $a$, ray to the left'],
          ['$a < x \\le b$', '$(a, b]$', 'open at $a$, filled at $b$, segment']
        ] },
      { title: 'Words into symbols', head: ['The question says', 'Write'],
        rows: [
          ['at least, not less than, minimum', '$\\ge$'],
          ['at most, not more than, maximum', '$\\le$'],
          ['more than, exceeds', '$>$'],
          ['less than, below', '$<$'],
          ['between $a$ and $b$', '$a < x < b$ (ends included only if the question says so)']
        ] }
    ],
    exam: {
      lead: 'This chapter is scored by care, not cleverness: one missed sign reversal or one wrong circle costs the whole answer, so show each step on its own line.',
      memory: ['The three rules: adding keeps the sign, multiplying by a positive keeps it, multiplying by a negative reverses it.',
        'The four interval forms and when a bracket is square or round.',
        'Open circle for $<$, $>$; filled circle for $\\le$, $\\ge$.',
        'How to solve a double inequality: every step to all three parts.',
        'A system means the common part (intersection) of the solutions.',
        'The translations of “at least” and “at most”.'],
      board: ['Write the reason beside a reversal: “dividing by $-3$, the sign is reversed”.',
        'Give the final answer in two forms: as an interval (or set) and on a number line drawn with a ruler.',
        'If $x$ is a natural number or an integer, list the solutions; do not leave the answer as $x < 4.17$.',
        'In a system, solve each inequality separately, then draw both on one number line and state the common part.',
        'In word problems, define the unknown with its allowed values first and end with a sentence that answers the question.'],
      jee: ['Never cross-multiply when the denominator can be negative: move everything to one side and use a sign chart.',
        'Leave out every zero of the denominator, even in $\\ge$ or $\\le$ questions.',
        'Do not change sign at a squared factor.',
        '$|x - a| < r$ is the double inequality $a - r < x < a + r$.',
        'Intersect the final answer with the domain of the original expression.'],
      plan: [['Day 1', 'The three rules (first lab), interval notation and the number line. Solve ten simple inequalities with real, integer and natural $x$.'],
        ['Day 2', 'Inequalities with brackets and fractions, and the two special cases where $x$ cancels. Use the second lab to check your answers.'],
        ['Day 3', 'Systems and double inequalities (third and fourth labs), then the word problems: marks, temperature, consecutive numbers.'],
        ['Day 4', 'Timed mixed set and the memory cards. JEE students: the sign-scheme lab and ten quotient and modulus inequalities.']]
    }
  });
})();
