/* Maths Studio (Class 12): Chapter 13, Probability. Content and labs; drawn by maths12_core.js. */
(function () {
  'use strict';
  var H = window.M12H, S = H.S;
  var NAVY = '#0e3a8a', OR = '#ff6b0a', INK = '#14213d', GREY = '#5b6785', GREEN = '#1f8b5c', RED = '#c23a3a', VIO = '#6d28d9';
  function out(id, html) { var e = H.$('#' + id); if (e) e.innerHTML = html; }
  function d3(x) { return String(+(+x).toFixed(4)); }           /* a number for use inside TeX */
  function clamp(x, a, b) { return Math.max(a, Math.min(b, x)); }
  var SIM = {}, BR = '<div style="height:9px"></div>';          /* line break with room for stacked fractions */

  /* ---- Lab 1: conditional probability on two dice ---- */
  var EV = {
    sum8: ['sum is 8', function (a, b) { return a + b === 8; }],
    sum10: ['sum is 10 or more', function (a, b) { return a + b >= 10; }],
    dbl: ['a doublet', function (a, b) { return a === b; }],
    feven: ['first die is even', function (a) { return a % 2 === 0; }],
    six: ['at least one six', function (a, b) { return a === 6 || b === 6; }],
    s4: ['second die shows 4', function (a, b) { return b === 4; }]
  };
  var EVP = Object.keys(EV).map(function (k) { return [k, EV[k][0]]; });
  SIM.cond = {
    html: function () {
      return '<p class="oc-small" style="margin:0 0 4px"><b>Event A</b> (the one you want)</p><div class="oc-ctl">' + H.pills('cA', EVP) + '</div>' +
        '<p class="oc-small" style="margin:8px 0 4px"><b>Event B</b> (the one you are told has happened)</p><div class="oc-ctl">' + H.pills('cB', EVP, undefined, 'or') + '</div>' +
        H.canvas('cond-cv', 330) + '<div class="oc-out" id="cond-out"></div>';
    },
    update: function () {
      var C = H.ctx2d('cond-cv'); if (!C) return; var g = C.g;
      var A = EV[S.cA] || EV.sum8, B = EV[S.cB] || EV.feven, nA = 0, nB = 0, nAB = 0, a, b;
      var m = 30, cell = Math.min((C.w - m - 10) / 6, (C.h - m - 34) / 6), x0 = Math.max(m, (C.w - cell * 6) / 2 + 8), y0 = m;
      H.lab(g, 'second die →', x0, 12, GREY, 'left', '11px sans-serif');
      for (b = 1; b <= 6; b++) H.lab(g, String(b), x0 + (b - 0.5) * cell, y0 - 5, INK, 'center', 'bold 12px sans-serif');
      for (a = 1; a <= 6; a++) {
        H.lab(g, String(a), x0 - 8, y0 + (a - 0.5) * cell + 4, INK, 'right', 'bold 12px sans-serif');
        for (b = 1; b <= 6; b++) {
          var inA = A[1](a, b), inB = B[1](a, b), x = x0 + (b - 1) * cell, y = y0 + (a - 1) * cell;
          if (inA) nA++; if (inB) nB++; if (inA && inB) nAB++;
          g.fillStyle = inA && inB ? OR : inB ? '#dbe6fb' : '#f4f5f8'; g.fillRect(x + 1.5, y + 1.5, cell - 3, cell - 3);
          if (inA) { g.strokeStyle = inB ? INK : RED; g.lineWidth = 2; g.strokeRect(x + 2.5, y + 2.5, cell - 5, cell - 5); }
          H.lab(g, a + ',' + b, x + cell / 2, y + cell / 2 + 4, inA && inB ? '#fff' : inB ? NAVY : '#a3abc0', 'center', (cell < 40 ? '10px' : '12px') + ' sans-serif');
        }
      }
      var ly = y0 + 6 * cell + 18;
      g.fillStyle = '#dbe6fb'; g.fillRect(8, ly - 9, 10, 10); H.lab(g, 'B (new sample space)', 22, ly, NAVY);
      g.fillStyle = OR; g.fillRect(C.w / 2 - 10, ly - 9, 10, 10); H.lab(g, 'A ∩ B', C.w / 2 + 4, ly, INK);
      g.strokeStyle = RED; g.lineWidth = 2; g.strokeRect(C.w - 78, ly - 9, 9, 9); H.lab(g, 'A outside B', C.w - 64, ly, GREY);
      var pA = nA / 36, pc = nAB / nB, same = Math.abs(pc - pA) < 1e-9;
      out('cond-out',
        H.rich('<b>A:</b> ' + A[0] + ', $n(A) = ' + nA + '$. <b>B:</b> ' + B[0] + ', $n(B) = ' + nB + '$, $n(A \\cap B) = ' + nAB + '$.') + BR +
        'Count inside B: ' + H.tex('P(A|B) = \\dfrac{n(A \\cap B)}{n(B)} = \\dfrac{' + nAB + '}{' + nB + '} = ' + H.frac(nAB, nB)) + BR +
        'By the formula: ' + H.tex('P(A|B) = \\dfrac{P(A \\cap B)}{P(B)} = \\dfrac{' + nAB + '/36}{' + nB + '/36} = ' + H.frac(nAB, nB) + ' \\approx ' + d3(pc)) + BR +
        'Without the information: ' + H.tex('P(A) = \\dfrac{' + nA + '}{36} = ' + H.frac(nA, 36) + ' \\approx ' + d3(pA)) + BR +
        H.rich(S.cA === S.cB ? '<b>A and B are the same event,</b> so $P(A|B) = 1$.' :
          same ? '<b>$P(A|B) = P(A)$.</b> Knowing B does not change the chance of A: the events are independent.' :
          nAB === 0 ? '<b>$P(A|B) = 0$.</b> A and B cannot happen together (mutually exclusive), so knowing B rules A out.' :
          '<b>$P(A|B) ' + (pc > pA ? '>' : '<') + ' P(A)$.</b> Knowing B makes A ' + (pc > pA ? 'more' : 'less') + ' likely: the events are not independent.'));
    }
  };

  /* ---- Lab 2: independent or not (unit square) ---- */
  SIM.indep = {
    html: function () {
      return H.slider('pA', '$P(A)$', 0.05, 0.95, 0.01) + H.slider('pB', '$P(B)$', 0.05, 0.95, 0.01) + H.slider('pAB', '$P(A \\cap B)$', 0, 0.95, 0.01) +
        '<div class="oc-ctl">' + H.btn('ind', 'Make them independent') + H.btn('mx', 'Make them mutually exclusive') + '</div>' +
        H.canvas('indep-cv', 300) + '<div class="oc-out" id="indep-out"></div>';
    },
    act: function (name) {
      if (name === 'ind') S.pAB = +(S.pA * S.pB).toFixed(4);
      if (name === 'mx') { S.pAB = 0; if (S.pA + S.pB > 1) S.pB = +(1 - S.pA).toFixed(2); }
    },
    update: function () {
      var C = H.ctx2d('indep-cv'); if (!C) return; var g = C.g;
      var a = clamp(+S.pA, 0.05, 0.95), b = clamp(+S.pB, 0.05, 0.95), ab = Math.max(0, +S.pAB);
      var lo = Math.max(0, a + b - 1), hi = Math.min(a, b), ok = ab >= lo - 1e-9 && ab <= hi + 1e-9, abD = clamp(ab, lo, hi);
      var bA = abD / a, bN = (b - abD) / (1 - a);                      /* P(B|A), P(B|A') */
      var side = Math.min(C.w - 70, C.h - 70), x0 = (C.w - side) / 2, y0 = 26, xs = x0 + a * side;
      g.fillStyle = '#f4f5f8'; g.fillRect(x0, y0, side, side);
      g.fillStyle = OR; g.fillRect(x0, y0 + side * (1 - bA), a * side, side * bA);
      g.fillStyle = '#9db8ee'; g.fillRect(xs, y0 + side * (1 - bN), (1 - a) * side, side * bN);
      g.strokeStyle = INK; g.lineWidth = 1.3; g.strokeRect(x0, y0, side, side);
      H.line(g, xs, y0, xs, y0 + side, INK, 1.3);
      H.line(g, x0, y0 + side * (1 - b), x0 + side, y0 + side * (1 - b), GREEN, 1.5, [5, 4]);
      H.labIn(g, 'A', x0 + a * side / 2, y0 - 8, INK, 'center', 'bold 13px sans-serif', C.w);
      H.labIn(g, 'A′', xs + (1 - a) * side / 2, y0 - 8, INK, 'center', 'bold 13px sans-serif', C.w);
      H.labIn(g, 'P(B|A) = ' + H.fx(bA, 3), x0 + 4, y0 + side + 14, OR, 'left', 'bold 11px sans-serif', C.w);
      H.labIn(g, 'P(B|A′) = ' + H.fx(bN, 3), x0 + side - 4, y0 + side + 14, NAVY, 'right', 'bold 11px sans-serif', C.w);
      H.labIn(g, 'P(B)', x0 + side + 4, y0 + side * (1 - b) + 4, GREEN, 'left', 'bold 11px sans-serif', C.w);
      H.labIn(g, 'Shaded = B. Orange = A ∩ B. Width of A = P(A).', C.w / 2, C.h - 6, GREY, 'center', '11px sans-serif', C.w);
      var prod = a * b, isInd = Math.abs(ab - prod) < 0.0005, h = '';
      if (!ok) h += H.rich('<b>These three numbers cannot go together.</b> $P(A \\cap B)$ must lie between $P(A) + P(B) - 1 = ' + d3(lo) + '$ (or 0) and the smaller of $P(A)$, $P(B)$, which is $' + d3(hi) + '$. The picture uses $' + d3(abD) + '$.') + BR;
      h += 'Test: ' + H.tex('P(A)\\,P(B) = ' + d3(a) + ' \\times ' + d3(b) + ' = ' + d3(prod)) + ' and ' + H.tex('P(A \\cap B) = ' + d3(abD)) + BR;
      h += H.tex('P(B|A) = \\dfrac{P(A \\cap B)}{P(A)} = \\dfrac{' + d3(abD) + '}{' + d3(a) + '} = ' + d3(bA)) + ', &nbsp;' + H.tex('P(B) = ' + d3(b)) + BR;
      h += H.tex('P(A \\cup B) = ' + d3(a) + ' + ' + d3(b) + ' - ' + d3(abD) + ' = ' + d3(a + b - abD)) + BR;
      if (ok && isInd) h += H.rich('<b>Independent.</b> $P(A \\cap B) = P(A)\\,P(B)$, so $P(B|A) = P(B|A^{\\prime}) = P(B)$: the two shaded blocks have the same height.');
      else h += H.rich('<b>Not independent.</b> $P(A \\cap B) \\ne P(A)\\,P(B)$. Knowing A ' + (bA > b ? 'raises' : 'lowers') + ' the chance of B from $' + d3(b) + '$ to $' + d3(bA) + '$.');
      if (abD < 0.0005) h += BR + H.rich('<b>Mutually exclusive</b> ($P(A \\cap B) = 0$), and therefore <b>not</b> independent, because $P(A)\\,P(B) = ' + d3(prod) + ' \\ne 0$.');
      out('indep-out', h);
    }
  };

  /* ---- Lab 3: tree diagram and total probability ---- */
  function treeData() {
    var n = S.tn === 2 ? 2 : 3, w = [], c = [], i, tot = 0;
    for (i = 1; i <= n; i++) { w.push(clamp(Math.round(+S['w' + i]) || 1, 1, 10)); c.push(clamp(+S['c' + i] || 0, 0, 1)); tot += w[i - 1]; }
    return { n: n, w: w, c: c, tot: tot, p: w.map(function (x) { return x / tot; }) };
  }
  SIM.tree = {
    html: function () {
      var n = S.tn === 2 ? 2 : 3, h = '<div class="oc-ctl">' + H.pills('tn', [[2, 'Two machines'], [3, 'Three machines']]) + '</div>', i;
      for (i = 1; i <= n; i++) h += H.slider('w' + i, 'Machine ' + i + ': parts of the output', 1, 10, 1);
      for (i = 1; i <= n; i++) h += H.slider('c' + i, 'Machine ' + i + ': $P(D|E_' + i + ')$, defect rate', 0, 0.2, 0.01);
      return h + H.canvas('tree-cv', n === 2 ? 250 : 340) + '<div class="oc-out" id="tree-out"></div>';
    },
    update: function () {
      var C = H.ctx2d('tree-cv'); if (!C) return; var g = C.g, T = treeData(), n = T.n, i;
      var xr = 12, xm = C.w * 0.36, xl = C.w * 0.6, top = 16, bot = C.h - 12, band = (bot - top) / n, yr = (top + bot) / 2, total = 0, terms = [], vals = [];
      var small = C.w < 420, f = small ? '10px sans-serif' : '12px sans-serif', fb = small ? 'bold 10px sans-serif' : 'bold 12px sans-serif';
      H.dot(g, xr, yr, INK, 4);
      for (i = 0; i < n; i++) {
        var ym = top + band * (i + 0.5), yd = ym - band * 0.22, yg = ym + band * 0.22, pd = T.p[i] * T.c[i], pg = T.p[i] * (1 - T.c[i]);
        total += pd; terms.push(d3(T.p[i]) + ' \\times ' + d3(T.c[i])); vals.push(d3(pd));
        H.line(g, xr, yr, xm, ym, NAVY, 1.8); H.dot(g, xm, ym, NAVY, 4);
        H.labIn(g, 'E' + (i + 1) + ': ' + T.w[i] + '/' + T.tot, (xr + xm) / 2 - 8, (yr + ym) / 2 + (ym < yr - 1 ? -12 : ym > yr + 1 ? 20 : -7), NAVY, 'center', fb, C.w);
        H.line(g, xm, ym, xl, yd, OR, 1.8); H.dot(g, xl, yd, OR, 4);
        H.line(g, xm, ym, xl, yg, GREY, 1.4); H.dot(g, xl, yg, GREY, 3.5);
        H.labIn(g, 'D ' + H.fx(T.c[i], 2), (xm + xl) / 2, (ym + yd) / 2 - 5, OR, 'center', f, C.w);
        H.labIn(g, 'D′ ' + H.fx(1 - T.c[i], 2), (xm + xl) / 2, (ym + yg) / 2 + 13, GREY, 'center', f, C.w);
        H.labIn(g, 'P(E' + (i + 1) + '∩D) = ' + H.fx(pd, 4), xl + 8, yd + 4, OR, 'left', fb, C.w);
        H.labIn(g, 'P(E' + (i + 1) + '∩D′) = ' + H.fx(pg, 4), xl + 8, yg + 4, GREY, 'left', f, C.w);
      }
      var h = H.rich('$E_i$: the item is made by machine $i$. $D$: the item is defective. The $E_i$ form a partition: ') +
        H.tex(T.w.map(function (x) { return '\\dfrac{' + x + '}{' + T.tot + '}'; }).join(' + ') + ' = 1') + BR +
        'Total probability: ' + H.tex('P(D) = \\sum P(E_i)\\,P(D|E_i)') + BR +
        H.tex('= ' + terms.join(' + ')) + BR + H.tex('= ' + vals.join(' + ') + ' = ' + d3(total)) + BR;
      if (total < 1e-9) h += H.rich('<b>$P(D) = 0$.</b> No machine makes a defective item, so $P(E_i|D)$ is not defined.');
      else {
        h += H.rich('<b>$P(D) = ' + d3(total) + '$</b>, about ' + H.fx(total * 100, 2) + '% of all items. It lies between the smallest and the largest defect rate. Reading the tree backwards (Bayes’ theorem):') + BR;
        for (i = 0; i < n; i++) h += H.tex('P(E_' + (i + 1) + '|D) = \\dfrac{' + vals[i] + '}{' + d3(total) + '} = ' + d3(T.p[i] * T.c[i] / total)) + (i < n - 1 ? ', &nbsp;' : '');
      }
      out('tree-out', h);
    }
  };

  /* ---- Lab 4: Bayes' theorem on a 1000-person grid ---- */
  var BW = {
    dis: { e1: 'has the disease', e2: 'does not have it', a: 'tests positive', unit: 'people', s1: 'P(positive | disease)', s2: 'P(positive | no disease)', pr: 'P(disease)', t1: '\\text{disease}', ta: '+' },
    fac: { e1: 'made by machine B', e2: 'made by the other machines', a: 'is defective', unit: 'items', s1: 'P(defective | B)', s2: 'P(defective | others)', pr: 'P(made by B)', t1: 'B', ta: 'D' }
  };
  SIM.bayes = {
    html: function () {
      var W = BW[S.bmode] || BW.dis;
      return '<div class="oc-ctl">' + H.btn('dis', 'Preset: disease test') + H.btn('fac', 'Preset: factory defect') + '</div>' +
        H.slider('bp', 'Prior ' + W.pr, 0.01, 0.6, 0.01) + H.slider('bs', W.s1, 0, 1, 0.01) + H.slider('bf', W.s2, 0, 1, 0.01) +
        H.canvas('bayes-cv', 270) + '<div class="oc-out" id="bayes-out"></div>';
    },
    act: function (name) {
      if (name === 'dis') { S.bmode = 'dis'; S.bp = 0.01; S.bs = 0.95; S.bf = 0.02; }
      if (name === 'fac') { S.bmode = 'fac'; S.bp = 0.3; S.bs = 0.05; S.bf = 0.02; }
    },
    update: function () {
      var C = H.ctx2d('bayes-cv'); if (!C) return; var g = C.g, W = BW[S.bmode] || BW.dis;
      var p = clamp(+S.bp, 0.01, 0.6), s = clamp(+S.bs, 0, 1), f = clamp(+S.bf, 0, 1);
      var n1 = Math.round(1000 * p), n2 = 1000 - n1, tp = Math.round(n1 * s), fn = n1 - tp, fp = Math.round(n2 * f), tn = n2 - fp;
      var cols = 40, rows = 25, cell = Math.min((C.w - 12) / cols, (C.h - 44) / rows), x0 = (C.w - cell * cols) / 2, y0 = 6, k, col;
      for (k = 0; k < 1000; k++) {
        col = k < tp ? OR : k < n1 ? '#f6c9a6' : k < n1 + fp ? NAVY : '#e3e7f0';
        g.fillStyle = col; g.fillRect(x0 + (k % cols) * cell + 0.6, y0 + Math.floor(k / cols) * cell + 0.6, cell - 1.2, cell - 1.2);
      }
      var ly = y0 + rows * cell + 15, half = C.w / 2, fnt = '11px sans-serif';
      g.fillStyle = OR; g.fillRect(8, ly - 9, 10, 10); H.labIn(g, 'E₁ and A: ' + tp, 22, ly, INK, 'left', fnt, C.w);
      g.fillStyle = '#f6c9a6'; g.fillRect(half, ly - 9, 10, 10); H.labIn(g, 'E₁, not A: ' + fn, half + 14, ly, INK, 'left', fnt, C.w);
      g.fillStyle = NAVY; g.fillRect(8, ly + 7, 10, 10); H.labIn(g, 'E₂ and A: ' + fp, 22, ly + 16, INK, 'left', fnt, C.w);
      g.fillStyle = '#e3e7f0'; g.fillRect(half, ly + 7, 10, 10); H.labIn(g, 'E₂, not A: ' + tn, half + 14, ly + 16, INK, 'left', fnt, C.w);
      var num = p * s, den = p * s + (1 - p) * f, h;
      h = H.rich('<b>$E_1$:</b> ' + W.e1 + '. <b>$E_2$:</b> ' + W.e2 + '. <b>$A$:</b> ' + W.a + '.') + BR +
        H.tex('P(E_1) = ' + d3(p) + ',\\ P(E_2) = ' + d3(1 - p) + ',\\ P(A|E_1) = ' + d3(s) + ',\\ P(A|E_2) = ' + d3(f)) + BR +
        H.rich('<b>In 1000 ' + W.unit + ':</b> ' + n1 + ' are in $E_1$ and ' + tp + ' of them (rounded) are in $A$. ' + n2 + ' are in $E_2$ and ' + fp + ' of them (rounded) are in $A$.') + BR;
      if (tp + fp === 0 || den < 1e-12) h += H.rich('Nobody is in $A$, so $P(A) = 0$ and $P(E_1|A)$ is <b>not defined</b>.');
      else {
        h += 'From the grid (whole ' + W.unit + ', so rounded): ' +H.tex('P(E_1|A) \\approx \\dfrac{' + tp + '}{' + tp + ' + ' + fp + '} = \\dfrac{' + tp + '}{' + (tp + fp) + '} \\approx ' + d3(tp / (tp + fp))) + BR +
          'Bayes’ theorem: ' + H.tex('P(E_1|A) = \\dfrac{P(E_1)P(A|E_1)}{P(E_1)P(A|E_1) + P(E_2)P(A|E_2)}') + BR +
          H.tex('= \\dfrac{' + d3(p) + ' \\times ' + d3(s) + '}{' + d3(p) + ' \\times ' + d3(s) + ' + ' + d3(1 - p) + ' \\times ' + d3(f) + '}') + BR +
          H.tex('= \\dfrac{' + d3(num) + '}{' + d3(den) + '} \\approx ' + d3(num / den)) + BR +
          H.rich('<b>Posterior $P(E_1|A) \\approx ' + d3(num / den) + '$</b>, against a prior of $' + d3(p) + '$. ' +
            (num / den < 0.5 && s > f ? 'Most of the coloured squares in $A$ are navy: they come from the larger group $E_2$, even though its rate is lower.' :
              s > f ? 'Seeing $A$ makes $E_1$ more likely than before.' : s < f ? 'Seeing $A$ makes $E_1$ less likely, because $A$ is more common in $E_2$.' : '$A$ is equally common in both groups, so it tells you nothing: posterior = prior.'));
      }
      out('bayes-out', h);
    }
  };

  /* ---- Lab 5: probability distribution of a random variable ---- */
  function nCr(n, r) { var v = 1, i; for (i = 1; i <= r; i++) v = v * (n - r + i) / i; return Math.round(v); }
  function distData() {
    var xs = [], ns = [], den, name, how, k;
    if (S.dmode === 'dice') { den = 36; name = 'the sum on two dice'; how = 'n(X = x) is the number of pairs with that sum, out of 36.'; for (k = 2; k <= 12; k++) { xs.push(k); ns.push(6 - Math.abs(k - 7)); } }
    else if (S.dmode === 'bag') { den = 120; name = 'the number of red balls when 3 balls are drawn without replacement from 4 red and 6 blue'; how = 'P(X = x) = C(4, x) × C(6, 3 − x) / C(10, 3), and C(10, 3) = 120.'; for (k = 0; k <= 3; k++) { xs.push(k); ns.push(nCr(4, k) * nCr(6, 3 - k)); } }
    else { var n = clamp(Math.round(+S.dn) || 1, 1, 8); den = Math.pow(2, n); name = 'the number of heads in ' + n + (n === 1 ? ' toss' : ' tosses') + ' of a fair coin'; how = 'n(X = x) is the number of ways to place x heads in ' + n + (n === 1 ? ' toss' : ' tosses') + ', out of ' + den + ' outcomes.'; for (k = 0; k <= n; k++) { xs.push(k); ns.push(nCr(n, k)); } }
    return { xs: xs, ns: ns, den: den, name: name, how: how };
  }
  SIM.dist = {
    html: function () {
      return '<div class="oc-ctl">' + H.pills('dmode', [['heads', 'Heads in n tosses'], ['dice', 'Sum of two dice'], ['bag', 'Red balls, no replacement']]) + '</div>' +
        (S.dmode === 'heads' ? H.slider('dn', 'number of tosses $n$', 1, 8, 1) : '') + H.canvas('dist-cv', 250) + '<div class="oc-out" id="dist-out"></div>';
    },
    update: function () {
      var C = H.ctx2d('dist-cv'); if (!C) return; var g = C.g, D = distData(), m = D.xs.length, i, sum = 0, sx = 0, mx = 0;
      for (i = 0; i < m; i++) { sum += D.ns[i]; sx += D.xs[i] * D.ns[i]; mx = Math.max(mx, D.ns[i]); }
      var mean = sx / D.den, l = 14, r = C.w - 14, base = C.h - 40, topY = 30, bw = (r - l) / m, small = bw < 34;
      H.line(g, l, base, r, base, INK, 1.3);
      for (i = 0; i < m; i++) {
        var bh = (base - topY) * D.ns[i] / mx, x = l + i * bw;
        g.fillStyle = NAVY; g.fillRect(x + bw * 0.16, base - bh, bw * 0.68, bh);
        H.lab(g, String(D.xs[i]), x + bw / 2, base + 14, INK, 'center', 'bold 12px sans-serif');
        H.lab(g, small ? String(D.ns[i]) : D.ns[i] + '/' + D.den, x + bw / 2, base - bh - 5, GREY, 'center', '10px sans-serif');
      }
      var x0 = D.xs[0], x1 = D.xs[m - 1], xm = x1 === x0 ? l + bw / 2 : l + bw / 2 + (mean - x0) / (x1 - x0) * (r - l - bw);
      H.line(g, xm, topY - 14, xm, base + 18, OR, 2, [5, 4]);
      H.labIn(g, 'mean = ' + H.fx(mean, 3), xm, topY - 18, OR, 'center', 'bold 11px sans-serif', C.w);
      H.labIn(g, 'x  (value of X)' + (small ? ', bar labels are numerators over ' + D.den : ''), C.w / 2, C.h - 6, GREY, 'center', '11px sans-serif', C.w);
      var row = function (head, cells) { return '<tr><td><b>' + head + '</b></td>' + cells.map(function (c) { return '<td style="text-align:center">' + c + '</td>'; }).join('') + '</tr>'; };
      var tbl = '<div class="oc-scroll"><table class="oc-tbl">' +
        row(H.tex('x_i'), D.xs.map(function (x) { return H.tex(String(x)); })) +
        row(H.tex('p_i'), D.ns.map(function (n) { return H.tex(H.frac(n, D.den)); })) +
        row(H.tex('x_i p_i'), D.ns.map(function (n, j) { return H.tex(H.frac(D.xs[j] * n, D.den)); })) + '</table></div>';
      var prod = D.xs.map(function (x, j) { return x + ' \\cdot ' + D.ns[j]; });
      var shown = m <= 5 ? prod.join(' + ') : prod.slice(0, 2).join(' + ') + ' + \\dots + ' + prod[m - 1];
      var nums = m <= 6 ? D.ns.join(' + ') : D.ns.slice(0, 3).join(' + ') + ' + \\dots + ' + D.ns[m - 1];
      out('dist-out', H.rich('<b>$X$</b> = ' + D.name + '. ' + D.how) + tbl +
        'Check: ' + H.tex('\\sum p_i = \\dfrac{' + nums + '}{' + D.den + '} = \\dfrac{' + sum + '}{' + D.den + '} = ' + H.frac(sum, D.den)) + BR +
        'Mean: ' + H.tex('E(X) = \\sum x_i p_i = \\dfrac{' + shown + '}{' + D.den + '}') + BR +
        H.tex('= \\dfrac{' + sx + '}{' + D.den + '} = ' + H.frac(sx, D.den) + (sx % D.den === 0 ? '' : (Math.abs(mean * 1e4 - Math.round(mean * 1e4)) < 1e-7 ? ' = ' : ' \\approx ') + d3(mean))) + BR +
        H.rich('<b>$E(X) = ' + d3(mean) + '$.</b> ' + (Math.abs(mean - Math.round(mean)) > 1e-9 ? 'The mean is not one of the values of $X$: it is a long-run average, not a result you can get.' : 'Here the mean happens to be one of the values of $X$, at the centre of a symmetric distribution.') +
          (S.dmode === 'bag' ? ' The draws are without replacement, so this is not a binomial distribution.' : '')));
    }
  };

  M12start({
    id: 'ch13', n: 13, title: 'Probability',
    start: {
      lead: 'Probability is the last chapter of the book and a steady source of board marks: usually one MCQ, one short answer and one long or case-based question. The whole chapter hangs on one idea: when you are told that an event $B$ has happened, the sample space shrinks to $B$, and every probability is measured inside it.',
      steps: [
        ['Start with conditional probability.', 'Learn $P(A|B)$ as a count inside the reduced sample space first, then as the formula $P(A \\cap B)/P(B)$.'],
        ['Turn the formula around.', 'The multiplication theorem $P(A \\cap B) = P(A)\\,P(B|A)$ handles every “one after another, without replacement” question.'],
        ['Learn the test for independence.', 'Check $P(A \\cap B) = P(A)\\,P(B)$ with numbers. Do not confuse independent with mutually exclusive.'],
        ['Draw tree diagrams.', 'A tree with a partition $E_1, E_2, \\dots$ on the first branches gives the theorem of total probability by adding the branch products.'],
        ['Do Bayes’ theorem last among these.', 'It is the same tree read backwards: one branch product divided by the total.'],
        ['Finish with random variables.', 'Make the probability distribution table, check that the probabilities add to 1, then find the mean $\\sum x_i p_i$.'],
        ['Then the JEE extras.', 'Variance and the binomial distribution are outside the CBSE 2025-26 paper. Variance of a distribution is used in JEE Main; the binomial distribution was dropped from the JEE Main syllabus in 2024 but is still needed for JEE Advanced and other entrance tests.']
      ],
      note: 'The CBSE 2025-26 syllabus names: conditional probability, multiplication theorem on probability, independent events, total probability, Bayes’ theorem, and random variable and its probability distribution, mean of random variable. The rationalised NCERT chapter ends at Bayes’ theorem, yet random variable, probability distribution and mean stay in the CBSE syllabus, so this studio treats them as a core topic. Removed from the CBSE course: variance of a random variable, Bernoulli trials and the binomial distribution. They are kept here as one topic labelled JEE / enrichment, beyond CBSE 2025-26.',
      facts: [
        ['P(A|B) = \\dfrac{P(A \\cap B)}{P(B)}', 'Conditional probability, for $P(B) \\ne 0$'],
        ['P(A \\cap B) = P(A)\\,P(B|A)', 'Multiplication theorem'],
        ['P(A \\cap B) = P(A)\\,P(B)', 'The test for independent events'],
        ['P(A) = \\sum_{i} P(E_i)\\,P(A|E_i)', 'Theorem of total probability'],
        ['P(E_i|A) = \\dfrac{P(E_i)P(A|E_i)}{\\sum_j P(E_j)P(A|E_j)}', 'Bayes’ theorem'],
        ['E(X) = \\sum_{i} x_i\\,p_i', 'Mean of a random variable']
      ],
      board: ['About 8 marks, very regular', 'Expect one MCQ or assertion–reason on conditional probability or independence, a 2 or 3 mark question on the multiplication theorem or a probability distribution with its mean, and a 4 or 5 mark Bayes’ theorem question, often case-based.'],
      jee: 'JEE Main asks one or two questions from Statistics and Probability together: Bayes’ theorem, total probability with a twist, and probability distributions with mean and variance.'
    },
    T: [
      {
        id: 'cond', icon: '🎯', name: 'Conditional probability',
        idea: 'Sometimes you know part of the result before you are asked the question. If you are told that event $B$ has happened, the outcomes outside $B$ are no longer possible, so $B$ becomes the new sample space. The probability of $A$ is then the share of $B$ that also lies in $A$. This is written $P(A|B)$ and read “probability of $A$ given $B$”. It is defined only when $P(B) \\ne 0$.',
        f: [
          ['P(A|B) = \\dfrac{P(A \\cap B)}{P(B)}', 'Probability of $A$ given that $B$ has occurred, $P(B) \\ne 0$.'],
          ['P(A|B) = \\dfrac{n(A \\cap B)}{n(B)}', 'Counting form, when all outcomes are equally likely.'],
          ['0 \\le P(A|B) \\le 1', 'A conditional probability is still a probability.'],
          ['P(S|B) = P(B|B) = 1', '$B$ is certain once you know $B$ has happened.'],
          ['P(A^{\\prime}|B) = 1 - P(A|B)', 'Complement rule, with the same condition $B$ on both sides.'],
          ['P(A \\cup C|B) = P(A|B) + P(C|B) - P(A \\cap C|B)', 'Addition rule inside the reduced sample space.']
        ],
        ex: [
          { tag: 'Board 2 marks', q: 'Two dice are thrown. $A$: the sum is 8. $B$: the first die shows an even number. Find $P(A|B)$.',
            steps: ['The first die can be 2, 4 or 6 and the second any of 6, so $n(B) = 3 \\times 6 = 18$.',
              'Sum 8 with the first die even: $(2,6), (4,4), (6,2)$, so $n(A \\cap B) = 3$.',
              '$P(A|B) = \\dfrac{n(A \\cap B)}{n(B)} = \\dfrac{3}{18}$.'],
            ans: '$P(A|B) = \\dfrac{1}{6}$.' },
          { tag: 'Board 2 marks', q: 'A coin is tossed three times. $E$: at least two heads. $F$: the first toss is a head. Find $P(E|F)$.',
            steps: ['$F = \\{HHH, HHT, HTH, HTT\\}$, so $P(F) = \\dfrac{4}{8}$.',
              '$E \\cap F = \\{HHH, HHT, HTH\\}$, so $P(E \\cap F) = \\dfrac{3}{8}$.',
              '$P(E|F) = \\dfrac{P(E \\cap F)}{P(F)} = \\dfrac{3/8}{4/8}$.'],
            ans: '$P(E|F) = \\dfrac{3}{4}$.' },
          { tag: 'Board 3 marks', q: 'Given $P(A) = 0.6$, $P(B) = 0.3$ and $P(A \\cup B) = 0.7$, find $P(A|B)$, $P(B|A)$ and $P(A^{\\prime}|B^{\\prime})$.',
            steps: ['$P(A \\cap B) = P(A) + P(B) - P(A \\cup B) = 0.6 + 0.3 - 0.7 = 0.2$.',
              '$P(A|B) = \\dfrac{0.2}{0.3} = \\dfrac{2}{3}$.',
              '$P(B|A) = \\dfrac{0.2}{0.6} = \\dfrac{1}{3}$.',
              '$P(A^{\\prime} \\cap B^{\\prime}) = 1 - P(A \\cup B) = 0.3$ and $P(B^{\\prime}) = 0.7$.',
              '$P(A^{\\prime}|B^{\\prime}) = \\dfrac{0.3}{0.7} = \\dfrac{3}{7}$.'],
            ans: '$P(A|B) = \\dfrac{2}{3}$, $P(B|A) = \\dfrac{1}{3}$, $P(A^{\\prime}|B^{\\prime}) = \\dfrac{3}{7}$.' }
        ],
        rules: [
          ['The event after the bar is the new sample space.', 'It goes in the denominator. $P(A|B)$ and $P(B|A)$ share a numerator but have different denominators, so they are usually not equal.'],
          ['Words such as “given that”, “if it is known that”, “it is found that” signal a conditional probability.', 'The words “and”, “both” ask for $P(A \\cap B)$, not $P(A|B)$.'],
          ['$P(A^{\\prime}|B) = 1 - P(A|B)$.', 'There is no such rule for the condition: $P(A|B^{\\prime})$ is not $1 - P(A|B)$.']
        ],
        hooks: [
          ['Given goes below.', 'The event you are given is the denominator of the fraction.'],
          ['Shrink, then count.', 'Cross out everything outside $B$, then count the outcomes of $A$ that are left.']
        ],
        mist: ['Dividing by $P(A)$ when the question says “given $B$”.',
          'Writing $P(A|B) = P(A)$ without checking that the events are independent.',
          'Counting the reduced sample space wrongly, for example taking “at least one six” on two dice as 12 outcomes when it is 11.'],
        board: 'A 1 or 2 mark question: find $P(A|B)$ from given probabilities, or from two dice, three coins or a family of two children by listing the reduced sample space.',
        jee: 'Conditional probability hidden inside a longer counting problem, where you must build $n(A \\cap B)$ and $n(B)$ with permutations and combinations.',
        sim: 'cond'
      },
      {
        id: 'mult', icon: '✖️', name: 'Multiplication theorem on probability',
        idea: 'Cross-multiplying the definition of conditional probability gives a way to find the probability that two events both happen. First find the probability of $A$, then the probability of $B$ in the situation left after $A$ has happened, and multiply. It is the natural tool when things are drawn one after another without replacement, because each draw changes what is left. The rule extends to three or more events in a chain.',
        f: [
          ['P(A \\cap B) = P(A)\\,P(B|A)', 'Both $A$ and $B$ occur, $P(A) \\ne 0$. Use when $A$ happens first.'],
          ['P(A \\cap B) = P(B)\\,P(A|B)', 'The same result written the other way round, $P(B) \\ne 0$.'],
          ['P(A \\cap B \\cap C) = P(A)\\,P(B|A)\\,P(C|A \\cap B)', 'Three events in a chain: each factor is conditioned on all that came before.'],
          ['P(\\text{at least one}) = 1 - P(\\text{none})', 'Use the complement, then the multiplication theorem for “none”.']
        ],
        ex: [
          { tag: 'Board 2 marks', q: 'An urn has 7 red and 5 blue balls. Two balls are drawn one after the other without replacement. Find the probability that both are red.',
            steps: ['Let $A$: first ball is red, $B$: second ball is red.',
              '$P(A) = \\dfrac{7}{12}$. After a red ball is removed, 6 red remain out of 11, so $P(B|A) = \\dfrac{6}{11}$.',
              '$P(A \\cap B) = P(A)\\,P(B|A) = \\dfrac{7}{12} \\times \\dfrac{6}{11} = \\dfrac{42}{132}$.'],
            ans: '$P(\\text{both red}) = \\dfrac{7}{22}$.' },
          { tag: 'Board 3 marks', q: 'Three cards are drawn one after another without replacement from a pack of 52 cards. Find the probability that the first two are kings and the third is an ace.',
            steps: ['Let $K_1$, $K_2$: first and second cards are kings, $A$: third card is an ace.',
              '$P(K_1) = \\dfrac{4}{52}$ and $P(K_2|K_1) = \\dfrac{3}{51}$.',
              'All 4 aces are still among the 50 cards left, so $P(A|K_1 \\cap K_2) = \\dfrac{4}{50}$.',
              '$P(K_1 \\cap K_2 \\cap A) = \\dfrac{4}{52} \\times \\dfrac{3}{51} \\times \\dfrac{4}{50} = \\dfrac{48}{132600}$.'],
            ans: 'The probability is $\\dfrac{2}{5525}$.' },
          { tag: 'JEE', q: 'A bag has 4 white and 6 black balls. Balls are drawn one by one without replacement. Find the probability that the first white ball appears on the third draw.',
            steps: ['The draws must be black, black, white in that order.',
              '$P(B_1) = \\dfrac{6}{10}$, $P(B_2|B_1) = \\dfrac{5}{9}$.',
              'After two black balls, 4 white remain out of 8, so $P(W_3|B_1 \\cap B_2) = \\dfrac{4}{8}$.',
              'Required probability $= \\dfrac{6}{10} \\times \\dfrac{5}{9} \\times \\dfrac{4}{8} = \\dfrac{120}{720}$.'],
            ans: 'The probability is $\\dfrac{1}{6}$.' }
        ],
        rules: [
          ['“And” means multiply, with the second factor conditional on the first.', 'If the draws are with replacement the second factor does not change, and the events are independent.'],
          ['Without replacement: both the favourable count and the total drop by one after each draw of that kind.', 'If the earlier draw was of a different kind, only the total drops.'],
          ['Order matters in the chain.', '“One red and one blue” covers two orders, red then blue and blue then red: add both products.']
        ],
        hooks: [
          ['First, then next given first.', '$P(A \\cap B) = P(A) \\times P(B|A)$: walk along one path of the tree and multiply.']
        ],
        mist: ['Using $\\dfrac{7}{12} \\times \\dfrac{7}{12}$ when the question says without replacement.',
          'Forgetting the second order in “one of each kind” questions.',
          'Reducing the favourable count when the earlier card was of a different kind, for example taking 3 aces left after two kings.'],
        board: 'A 2 or 3 mark question on drawing balls, cards or items one after another without replacement.',
        jee: 'Chains of three or more draws, “first success on the $n$th trial” and problems where the multiplication theorem feeds a total probability.',
        sim: 'tree'
      },
      {
        id: 'indep', icon: '🔀', name: 'Independent events',
        idea: 'Two events are independent when knowing that one has happened does not change the probability of the other, so $P(A|B) = P(A)$. Put into the multiplication theorem, this gives the working test $P(A \\cap B) = P(A)\\,P(B)$. Independence is decided by this calculation, not by a feeling that the events are “unrelated”. It is a different idea from mutually exclusive: mutually exclusive events cannot happen together, so one happening tells you the other did not.',
        f: [
          ['P(A \\cap B) = P(A)\\,P(B)', 'Definition and test for independent events $A$ and $B$.'],
          ['P(A|B) = P(A),\\quad P(B|A) = P(B)', 'Equivalent form, when $P(A) \\ne 0$ and $P(B) \\ne 0$.'],
          ['P(A^{\\prime} \\cap B^{\\prime}) = P(A^{\\prime})\\,P(B^{\\prime})', 'If $A$, $B$ are independent then so are $A^{\\prime}$ and $B^{\\prime}$, $A$ and $B^{\\prime}$, $A^{\\prime}$ and $B$.'],
          ['P(A \\cup B) = 1 - P(A^{\\prime})\\,P(B^{\\prime})', 'At least one of two independent events occurs.'],
          ['P(\\text{exactly one}) = P(A)P(B^{\\prime}) + P(A^{\\prime})P(B)', 'Exactly one of two independent events occurs.'],
          ['P(A \\cap B \\cap C) = P(A)\\,P(B)\\,P(C)', 'Three mutually independent events. Each pair must also satisfy the product rule.']
        ],
        ex: [
          { tag: 'Board 2 marks', q: 'A die is thrown once. $A$: the number is even. $B$: the number is a multiple of 3. Are $A$ and $B$ independent?',
            steps: ['$A = \\{2, 4, 6\\}$, $B = \\{3, 6\\}$, $A \\cap B = \\{6\\}$.',
              '$P(A) = \\dfrac{1}{2}$, $P(B) = \\dfrac{1}{3}$, $P(A \\cap B) = \\dfrac{1}{6}$.',
              '$P(A)\\,P(B) = \\dfrac{1}{2} \\times \\dfrac{1}{3} = \\dfrac{1}{6} = P(A \\cap B)$.'],
            ans: 'Yes, $A$ and $B$ are independent.' },
          { tag: 'Board 3 marks', q: '$A$ and $B$ try to solve a problem independently. Their probabilities of solving it are $\\dfrac{1}{3}$ and $\\dfrac{1}{4}$. Find the probability that (i) the problem is solved, (ii) exactly one of them solves it.',
            steps: ['$P(A^{\\prime}) = \\dfrac{2}{3}$ and $P(B^{\\prime}) = \\dfrac{3}{4}$.',
              '(i) $P(\\text{solved}) = 1 - P(A^{\\prime})\\,P(B^{\\prime}) = 1 - \\dfrac{2}{3} \\times \\dfrac{3}{4} = 1 - \\dfrac{1}{2}$.',
              '(ii) $P(\\text{exactly one}) = P(A)P(B^{\\prime}) + P(A^{\\prime})P(B)$.',
              '$= \\dfrac{1}{3} \\times \\dfrac{3}{4} + \\dfrac{2}{3} \\times \\dfrac{1}{4} = \\dfrac{3}{12} + \\dfrac{2}{12}$.'],
            ans: '(i) $\\dfrac{1}{2}$, (ii) $\\dfrac{5}{12}$.' },
          { tag: 'Board 3 marks', q: 'Given $P(A) = 0.4$, $P(A \\cup B) = 0.7$ and $P(B) = p$, find $p$ if $A$ and $B$ are (i) mutually exclusive, (ii) independent.',
            steps: ['(i) Mutually exclusive: $P(A \\cup B) = P(A) + P(B)$, so $0.7 = 0.4 + p$ and $p = 0.3$.',
              '(ii) Independent: $P(A \\cap B) = 0.4p$.',
              '$P(A \\cup B) = P(A) + P(B) - P(A \\cap B)$ gives $0.7 = 0.4 + p - 0.4p$.',
              '$0.6p = 0.3$, so $p = 0.5$.'],
            ans: '(i) $p = 0.3$, (ii) $p = 0.5$.' }
        ],
        rules: [
          ['Test independence only with $P(A \\cap B) = P(A)\\,P(B)$.', 'A Venn diagram does not show independence: overlapping circles may or may not be independent.'],
          ['Mutually exclusive events with non-zero probabilities are never independent.', 'Their $P(A \\cap B) = 0$ but $P(A)\\,P(B) > 0$.'],
          ['“At least one” for independent events: $1 -$ product of the complements.', 'This shortcut needs independence. Otherwise use $P(A) + P(B) - P(A \\cap B)$.']
        ],
        hooks: [
          ['Independent: multiply. Exclusive: add.', 'Independent gives $P(A \\cap B) = P(A)P(B)$. Mutually exclusive gives $P(A \\cup B) = P(A) + P(B)$.'],
          ['Exclusive events are as dependent as events can be.', 'If one happens, the other certainly did not.']
        ],
        mist: ['Treating “mutually exclusive” and “independent” as the same thing.',
          'Assuming independence because the question does not mention a connection, without checking the product.',
          'Using $P(A \\cup B) = P(A) + P(B)$ for independent events.'],
        board: 'An MCQ or assertion–reason on the test for independence, and a 2 or 3 mark “problem solved by two people” or “find $p$” question.',
        jee: 'Independence of three events, “at least one of several independent events” and finding unknown probabilities from two conditions.',
        sim: 'indep'
      },
      {
        id: 'total', icon: '🌳', name: 'Partition of a sample space and total probability',
        idea: 'A partition splits the sample space into events $E_1, E_2, \\dots, E_n$ that do not overlap, together cover everything, and each have non-zero probability. Exactly one of them always happens: which bag was chosen, which machine made the item. An event $A$ can then be reached through each $E_i$ in turn. The theorem of total probability adds these routes: multiply along each branch of the tree, then add the branches that end in $A$.',
        f: [
          ['E_i \\cap E_j = \\phi\\ (i \\ne j),\\quad E_1 \\cup \\dots \\cup E_n = S', 'A partition of $S$: pairwise disjoint, exhaustive, and each $P(E_i) > 0$.'],
          ['P(A) = \\sum_{i=1}^{n} P(E_i)\\,P(A|E_i)', 'Theorem of total probability.'],
          ['P(A) = P(E_1)P(A|E_1) + P(E_2)P(A|E_2)', 'The two-part case, for example two bags. Here $E_2 = E_1^{\\prime}$.'],
          ['P(E_1) + P(E_2) + \\dots + P(E_n) = 1', 'A check on the first set of branches of the tree.']
        ],
        ex: [
          { tag: 'Board 3 marks', q: 'Bag I has 3 red and 4 black balls. Bag II has 5 red and 3 black balls. A bag is chosen at random and one ball is drawn from it. Find the probability that the ball is red.',
            steps: ['Let $E_1$: Bag I is chosen, $E_2$: Bag II is chosen, $A$: the ball is red.',
              '$P(E_1) = P(E_2) = \\dfrac{1}{2}$, $P(A|E_1) = \\dfrac{3}{7}$, $P(A|E_2) = \\dfrac{5}{8}$.',
              '$P(A) = P(E_1)P(A|E_1) + P(E_2)P(A|E_2) = \\dfrac{1}{2} \\times \\dfrac{3}{7} + \\dfrac{1}{2} \\times \\dfrac{5}{8}$.',
              '$= \\dfrac{3}{14} + \\dfrac{5}{16} = \\dfrac{24}{112} + \\dfrac{35}{112}$.'],
            ans: '$P(\\text{red}) = \\dfrac{59}{112}$.' },
          { tag: 'Board 3 marks', q: 'Machines $A$, $B$ and $C$ make 50%, 30% and 20% of the items in a factory. Of their output 2%, 3% and 5% are defective. An item is picked at random. Find the probability that it is defective.',
            steps: ['Let $E_1, E_2, E_3$: the item is made by $A$, $B$, $C$, and $D$: the item is defective.',
              '$P(E_1) = 0.5$, $P(E_2) = 0.3$, $P(E_3) = 0.2$.',
              '$P(D|E_1) = 0.02$, $P(D|E_2) = 0.03$, $P(D|E_3) = 0.05$.',
              '$P(D) = 0.5 \\times 0.02 + 0.3 \\times 0.03 + 0.2 \\times 0.05$.',
              '$= 0.010 + 0.009 + 0.010$.'],
            ans: '$P(D) = 0.029$, that is 2.9% of the items.' },
          { tag: 'Board 5 marks / JEE', q: 'Bag I has 4 white and 3 black balls. Bag II has 3 white and 5 black balls. One ball is moved from Bag I to Bag II without looking, and then a ball is drawn from Bag II. Find the probability that it is white.',
            steps: ['Let $E_1$: the ball moved is white, $E_2$: the ball moved is black, $A$: the ball drawn from Bag II is white.',
              '$P(E_1) = \\dfrac{4}{7}$, $P(E_2) = \\dfrac{3}{7}$.',
              'If a white ball is moved, Bag II has 4 white out of 9: $P(A|E_1) = \\dfrac{4}{9}$.',
              'If a black ball is moved, Bag II has 3 white out of 9: $P(A|E_2) = \\dfrac{3}{9}$.',
              '$P(A) = \\dfrac{4}{7} \\times \\dfrac{4}{9} + \\dfrac{3}{7} \\times \\dfrac{3}{9} = \\dfrac{16}{63} + \\dfrac{9}{63}$.'],
            ans: '$P(\\text{white}) = \\dfrac{25}{63}$.' }
        ],
        rules: [
          ['The first branches of the tree must be a partition: their probabilities add to 1.', 'If they do not add to 1 you have missed a case or let two cases overlap.'],
          ['Multiply along a branch, add across branches.', 'Add only the branches that end in the event asked for.'],
          ['“Chosen at random” from $n$ bags means each has probability $\\dfrac{1}{n}$.', 'If a die or coin decides the bag, the priors are unequal: read the rule of choice carefully.']
        ],
        hooks: [
          ['Along is “and”, across is “or”.', 'Multiply along a path (and), add the paths (or).'],
          ['Total probability is a weighted average.', '$P(A)$ always lies between the smallest and the largest $P(A|E_i)$.']
        ],
        mist: ['Adding $P(A|E_1) + P(A|E_2)$ without multiplying by the priors.',
          'Taking the priors as equal when the question gives a rule such as “if the die shows 1 or 2, choose Bag I”.',
          'In transfer questions, forgetting that the second bag now has one more ball.'],
        board: 'Usually the first part of a Bayes’ theorem or case-based question: find the probability of the result over all bags, machines or groups.',
        jee: 'Two-stage experiments: a ball transferred between bags, a die deciding how many coins are tossed, or a partition with four or more parts.',
        sim: 'tree'
      },
      {
        id: 'bayes', icon: '🔎', name: 'Bayes’ theorem',
        idea: 'Bayes’ theorem answers the reverse question. The result $A$ has been seen, and you want the probability that it came through a particular cause $E_i$. On the tree, take the one branch product that goes through $E_i$ to $A$ and divide by the total of all branch products that end in $A$. The $P(E_i)$ are called prior probabilities, because they are known before the result. The answers $P(E_i|A)$ are posterior probabilities, revised after the result is known.',
        f: [
          ['P(E_i|A) = \\dfrac{P(E_i)\\,P(A|E_i)}{\\sum_{j=1}^{n} P(E_j)\\,P(A|E_j)}', 'Bayes’ theorem for a partition $E_1, \\dots, E_n$ and an event $A$ with $P(A) \\ne 0$.'],
          ['P(E_1|A) = \\dfrac{P(E_1)P(A|E_1)}{P(E_1)P(A|E_1) + P(E_2)P(A|E_2)}', 'The two-cause case.'],
          ['P(E_i|A) = \\dfrac{P(E_i \\cap A)}{P(A)}', 'Why it works: the numerator is the multiplication theorem, the denominator is total probability.'],
          ['\\sum_{i=1}^{n} P(E_i|A) = 1', 'The posterior probabilities add to 1. Use this as a check.']
        ],
        ex: [
          { tag: 'Board 3 marks', q: 'Bag I has 3 red and 4 black balls. Bag II has 5 red and 3 black balls. A bag is chosen at random and a ball drawn from it is found to be red. Find the probability that it came from Bag II.',
            steps: ['Let $E_1$: Bag I is chosen, $E_2$: Bag II is chosen, $A$: the ball is red.',
              '$P(E_1) = P(E_2) = \\dfrac{1}{2}$, $P(A|E_1) = \\dfrac{3}{7}$, $P(A|E_2) = \\dfrac{5}{8}$.',
              '$P(E_2|A) = \\dfrac{P(E_2)P(A|E_2)}{P(E_1)P(A|E_1) + P(E_2)P(A|E_2)}$.',
              '$= \\dfrac{\\frac{1}{2} \\times \\frac{5}{8}}{\\frac{1}{2} \\times \\frac{3}{7} + \\frac{1}{2} \\times \\frac{5}{8}} = \\dfrac{5/16}{59/112}$.',
              '$= \\dfrac{5}{16} \\times \\dfrac{112}{59}$.'],
            ans: '$P(\\text{Bag II}|\\text{red}) = \\dfrac{35}{59}$.' },
          { tag: 'Board 5 marks', q: 'In a town 1% of people have a certain disease. A test is positive for 95% of people who have the disease and also for 2% of people who do not. A person chosen at random tests positive. Find the probability that the person has the disease.',
            steps: ['Let $E_1$: the person has the disease, $E_2$: the person does not, $A$: the test is positive.',
              '$P(E_1) = 0.01$, $P(E_2) = 0.99$, $P(A|E_1) = 0.95$, $P(A|E_2) = 0.02$.',
              '$P(E_1|A) = \\dfrac{P(E_1)P(A|E_1)}{P(E_1)P(A|E_1) + P(E_2)P(A|E_2)}$.',
              '$= \\dfrac{0.01 \\times 0.95}{0.01 \\times 0.95 + 0.99 \\times 0.02} = \\dfrac{0.0095}{0.0095 + 0.0198}$.',
              '$= \\dfrac{0.0095}{0.0293} = \\dfrac{95}{293}$.'],
            ans: '$P(\\text{disease}|\\text{positive}) = \\dfrac{95}{293} \\approx 0.324$. Fewer than one in three positive results is a true case.' },
          { tag: 'Board 5 marks', q: 'A man speaks the truth 4 times out of 5. He throws a die and reports that it is a six. Find the probability that it is actually a six.',
            steps: ['Let $E_1$: a six occurs, $E_2$: a six does not occur, $A$: he reports a six.',
              '$P(E_1) = \\dfrac{1}{6}$, $P(E_2) = \\dfrac{5}{6}$.',
              '$P(A|E_1) = \\dfrac{4}{5}$ (he tells the truth), $P(A|E_2) = \\dfrac{1}{5}$ (he lies).',
              '$P(E_1|A) = \\dfrac{\\frac{1}{6} \\times \\frac{4}{5}}{\\frac{1}{6} \\times \\frac{4}{5} + \\frac{5}{6} \\times \\frac{1}{5}} = \\dfrac{4/30}{4/30 + 5/30}$.'],
            ans: '$P(\\text{actually a six}) = \\dfrac{4}{9}$.' }
        ],
        rules: [
          ['The denominator of Bayes’ theorem is the total probability of the observed result.', 'The numerator is one of the terms of that same sum, never a new product.'],
          ['“Is found to be”, “is known to be”, then “find the probability that it came from”: this is Bayes’ theorem.', 'If the question asks only for the chance of the result, stop at total probability.'],
          ['A rare cause stays fairly unlikely even after a positive result.', 'With a small prior, the false positives from the large group can outnumber the true positives.']
        ],
        hooks: [
          ['One branch over all branches.', 'Posterior = the branch through $E_i$ divided by the sum of every branch ending in $A$.'],
          ['Bayes reads the tree backwards.', 'Total probability goes from causes to result. Bayes goes from the result back to a cause.']
        ],
        mist: ['Giving $P(A|E_i)$ as the answer when the question asks for $P(E_i|A)$.',
          'Not defining the events, which costs the first mark and usually causes the swap above.',
          'Using 0.95 as the chance of a positive test for a healthy person. That number is the false positive rate, given separately.',
          'Stopping at an unsimplified fraction such as $\\dfrac{5/16}{59/112}$.'],
        board: 'The most regular long question of the chapter: 3 to 5 marks, often case-based, on bags, machines, a medical test, insurance groups or a person who speaks the truth.',
        jee: 'Bayes’ theorem with three or four causes, or where the conditional probabilities themselves need combinations to find.',
        sim: 'bayes', sim2: 'tree'
      },
      {
        id: 'rv', icon: '📋', name: 'Random variable and its probability distribution',
        idea: 'A random variable $X$ attaches a number to every outcome of an experiment: the number of heads, the sum on two dice, the number of aces drawn. Different outcomes can give the same number. The probability distribution of $X$ is a table of the values $X$ can take with the probability of each. Every probability is at least 0 and together they add to 1, because $X$ must take exactly one of its values. This topic is in the CBSE 2025-26 syllabus although the rationalised NCERT chapter stops at Bayes’ theorem.',
        f: [
          ['X : S \\to \\mathbb{R}', 'A random variable is a real-valued function on the sample space.'],
          ['P(X = x_i) = p_i,\\quad i = 1, 2, \\dots, n', 'The probability distribution, written as a table of $x_i$ against $p_i$.'],
          ['p_i \\ge 0,\\qquad \\sum_{i=1}^{n} p_i = 1', 'The two conditions every probability distribution must meet.'],
          ['P(X \\le a) = \\sum_{x_i \\le a} p_i', 'Add the probabilities of the values that satisfy the condition.'],
          ['P(X \\ge a) = 1 - P(X < a)', 'Complement, useful for “at least”.']
        ],
        ex: [
          { tag: 'Board 2 marks', q: 'A coin is tossed three times. Find the probability distribution of $X$, the number of heads.',
            steps: ['$X$ can take the values $0, 1, 2, 3$. There are 8 equally likely outcomes.',
              '$P(X = 0) = P(TTT) = \\dfrac{1}{8}$ and $P(X = 3) = P(HHH) = \\dfrac{1}{8}$.',
              '$P(X = 1) = P(HTT, THT, TTH) = \\dfrac{3}{8}$ and $P(X = 2) = P(HHT, HTH, THH) = \\dfrac{3}{8}$.',
              'Check: $\\dfrac{1}{8} + \\dfrac{3}{8} + \\dfrac{3}{8} + \\dfrac{1}{8} = 1$.'],
            ans: '$X$: $0, 1, 2, 3$ with $P(X)$: $\\dfrac{1}{8}, \\dfrac{3}{8}, \\dfrac{3}{8}, \\dfrac{1}{8}$.' },
          { tag: 'Board 3 marks', q: 'A random variable $X$ takes the values $0, 1, 2, 3, 4$ with probabilities $k, 2k, 3k, 2k, 2k$. Find $k$, $P(X < 2)$, $P(X \\ge 3)$ and $P(1 \\le X \\le 3)$.',
            steps: ['The probabilities add to 1: $k + 2k + 3k + 2k + 2k = 1$, so $10k = 1$ and $k = 0.1$.',
              '$P(X < 2) = P(0) + P(1) = k + 2k = 0.3$.',
              '$P(X \\ge 3) = P(3) + P(4) = 2k + 2k = 0.4$.',
              '$P(1 \\le X \\le 3) = 2k + 3k + 2k = 0.7$.'],
            ans: '$k = 0.1$, $P(X < 2) = 0.3$, $P(X \\ge 3) = 0.4$, $P(1 \\le X \\le 3) = 0.7$.' },
          { tag: 'Board 3 marks', q: 'Two cards are drawn one after the other without replacement from a pack of 52 cards. Find the probability distribution of the number of aces.',
            steps: ['Let $X$ be the number of aces. $X$ can be $0, 1, 2$.',
              '$P(X = 0) = \\dfrac{48}{52} \\times \\dfrac{47}{51} = \\dfrac{2256}{2652} = \\dfrac{188}{221}$.',
              '$P(X = 1) = \\dfrac{4}{52} \\times \\dfrac{48}{51} + \\dfrac{48}{52} \\times \\dfrac{4}{51} = \\dfrac{384}{2652} = \\dfrac{32}{221}$.',
              '$P(X = 2) = \\dfrac{4}{52} \\times \\dfrac{3}{51} = \\dfrac{12}{2652} = \\dfrac{1}{221}$.',
              'Check: $\\dfrac{188 + 32 + 1}{221} = 1$.'],
            ans: '$X$: $0, 1, 2$ with $P(X)$: $\\dfrac{188}{221}, \\dfrac{32}{221}, \\dfrac{1}{221}$.' }
        ],
        rules: [
          ['First list every value $X$ can take, then find the probability of each.', 'Do not forget the value 0, for example “no ace” or “no head”.'],
          ['The probabilities must add to 1.', 'If they do not, a value is missing or an order has been left out, as in ace then non-ace and non-ace then ace.'],
          ['An unknown constant $k$ comes from $\\sum p_i = 1$.', 'If this gives two values of $k$, reject the one that makes any probability negative.']
        ],
        hooks: [
          ['Values on top, chances below, total one.', 'The shape of every probability distribution table.']
        ],
        mist: ['Leaving the answer as a list of separate probabilities without the table.',
          'Counting only one order for $X = 1$ when drawing two items without replacement.',
          'Keeping a negative value of $k$.'],
        board: 'A 2 or 3 mark question: write the distribution for coins, dice, cards or defective items, or find $k$ and some probabilities from a given table.',
        jee: 'Distributions built from combinations, usually followed by the mean or the variance.',
        sim: 'dist'
      },
      {
        id: 'mean', icon: '⚖️', name: 'Mean of a random variable',
        idea: 'The mean of a random variable, also called its expectation $E(X)$, is the average value you would get in the long run if the experiment were repeated many times. Each value is weighted by its probability: multiply every $x_i$ by its $p_i$ and add. The mean need not be a value that $X$ can actually take. The number of heads in three tosses has mean 1.5.',
        f: [
          ['E(X) = \\mu = \\sum_{i=1}^{n} x_i\\,p_i', 'Mean or expectation of $X$.'],
          ['E(X) = x_1p_1 + x_2p_2 + \\dots + x_np_n', 'The same sum written out: add a row $x_i p_i$ to the table and total it.'],
          ['E(aX + b) = a\\,E(X) + b', 'Scaling and shifting the variable does the same to the mean. JEE use.']
        ],
        ex: [
          { tag: 'Board 2 marks', q: 'Find the mean number of heads in three tosses of a fair coin.',
            steps: ['The distribution is $X$: $0, 1, 2, 3$ with $P(X)$: $\\dfrac{1}{8}, \\dfrac{3}{8}, \\dfrac{3}{8}, \\dfrac{1}{8}$.',
              '$E(X) = \\sum x_i p_i = 0 \\times \\dfrac{1}{8} + 1 \\times \\dfrac{3}{8} + 2 \\times \\dfrac{3}{8} + 3 \\times \\dfrac{1}{8}$.',
              '$= \\dfrac{0 + 3 + 6 + 3}{8} = \\dfrac{12}{8}$.'],
            ans: '$E(X) = \\dfrac{3}{2} = 1.5$.' },
          { tag: 'Board 3 marks', q: 'Two cards are drawn one after the other without replacement from a pack of 52 cards. Find the mean number of aces.',
            steps: ['From the distribution: $P(X = 0) = \\dfrac{188}{221}$, $P(X = 1) = \\dfrac{32}{221}$, $P(X = 2) = \\dfrac{1}{221}$.',
              '$E(X) = 0 \\times \\dfrac{188}{221} + 1 \\times \\dfrac{32}{221} + 2 \\times \\dfrac{1}{221}$.',
              '$= \\dfrac{34}{221}$, and $34 = 2 \\times 17$, $221 = 13 \\times 17$.'],
            ans: '$E(X) = \\dfrac{2}{13}$.' },
          { tag: 'Board 5 marks / JEE', q: 'Two dice are thrown. $X$ is the larger of the two numbers shown (the common number if both are equal). Find the probability distribution of $X$ and its mean.',
            steps: ['$X \\le k$ means both dice show at most $k$: $k^2$ outcomes out of 36.',
              'So $P(X = k) = \\dfrac{k^2 - (k-1)^2}{36} = \\dfrac{2k - 1}{36}$.',
              '$P(X)$ for $k = 1, \\dots, 6$: $\\dfrac{1}{36}, \\dfrac{3}{36}, \\dfrac{5}{36}, \\dfrac{7}{36}, \\dfrac{9}{36}, \\dfrac{11}{36}$, which add to 1.',
              '$E(X) = \\dfrac{1(1) + 2(3) + 3(5) + 4(7) + 5(9) + 6(11)}{36}$.',
              '$= \\dfrac{1 + 6 + 15 + 28 + 45 + 66}{36} = \\dfrac{161}{36}$.'],
            ans: '$P(X = k) = \\dfrac{2k - 1}{36}$ for $k = 1$ to $6$, and $E(X) = \\dfrac{161}{36} \\approx 4.47$.' }
        ],
        rules: [
          ['Mean = sum of (value × probability).', 'Do not divide by the number of values. The probabilities already do the averaging.'],
          ['The mean lies between the smallest and the largest value of $X$.', 'It need not be one of the values, and need not be a whole number.'],
          ['Find the full distribution first, check $\\sum p_i = 1$, then the mean.', 'An error in one probability carries into the mean.']
        ],
        hooks: [
          ['Mean is the balance point.', 'Put weights $p_i$ at the points $x_i$ on a ruler. It balances at $E(X)$.'],
          ['Third row of the table.', 'Write $x_i p_i$ under each column and add the row.']
        ],
        mist: ['Adding the values and dividing by how many there are, which ignores the probabilities.',
          'Rounding a mean such as 1.5 heads to a whole number.',
          'Leaving out the term for $x = 0$ from the table, then losing track of whether the probabilities add to 1.'],
        board: 'Usually joined to the distribution question: “find the probability distribution of $X$ and hence its mean”, for 3 marks.',
        jee: 'Mean together with variance, expected winnings in a game, and $E(aX + b)$.',
        sim: 'dist'
      },
      {
        id: 'binom', icon: '🚀', name: 'Variance and the binomial distribution (JEE / enrichment, beyond CBSE 2025-26)',
        idea: '<b>This topic is not in the CBSE 2025-26 board syllabus. It is here for JEE and other entrance tests.</b> The variance measures how far the values of $X$ spread around the mean. Bernoulli trials are independent repetitions of an experiment with only two results, success with probability $p$ and failure with probability $q = 1 - p$, where $p$ stays the same in every trial. The number of successes in $n$ such trials follows the binomial distribution $B(n, p)$.',
        f: [
          ['\\text{Var}(X) = E(X^2) - [E(X)]^2', 'Variance, where $E(X^2) = \\sum x_i^2 p_i$.'],
          ['\\sigma_X = \\sqrt{\\text{Var}(X)}', 'Standard deviation.'],
          ['P(X = r) = {}^{n}C_r\\,p^r q^{n-r}', 'Binomial distribution: $r$ successes in $n$ Bernoulli trials, $r = 0, 1, \\dots, n$.'],
          ['E(X) = np', 'Mean of $B(n, p)$.'],
          ['\\text{Var}(X) = npq', 'Variance of $B(n, p)$, with $q = 1 - p$. It is always less than the mean.'],
          ['P(X \\ge 1) = 1 - q^n', 'At least one success in $n$ trials.']
        ],
        ex: [
          { tag: 'JEE', q: 'Find the variance of the number of heads in three tosses of a fair coin.',
            steps: ['$X$: $0, 1, 2, 3$ with $P(X)$: $\\dfrac{1}{8}, \\dfrac{3}{8}, \\dfrac{3}{8}, \\dfrac{1}{8}$, and $E(X) = \\dfrac{3}{2}$.',
              '$E(X^2) = 0 \\times \\dfrac{1}{8} + 1 \\times \\dfrac{3}{8} + 4 \\times \\dfrac{3}{8} + 9 \\times \\dfrac{1}{8} = \\dfrac{24}{8} = 3$.',
              '$\\text{Var}(X) = E(X^2) - [E(X)]^2 = 3 - \\dfrac{9}{4}$.',
              'Check with $npq = 3 \\times \\dfrac{1}{2} \\times \\dfrac{1}{2} = \\dfrac{3}{4}$.'],
            ans: '$\\text{Var}(X) = \\dfrac{3}{4}$.' },
          { tag: 'JEE', q: 'A fair die is thrown 5 times. Find the probability of getting exactly two sixes.',
            steps: ['Each throw is a Bernoulli trial with $p = \\dfrac{1}{6}$, $q = \\dfrac{5}{6}$, and $n = 5$.',
              '$P(X = 2) = {}^{5}C_2 \\left(\\dfrac{1}{6}\\right)^2 \\left(\\dfrac{5}{6}\\right)^3$.',
              '$= 10 \\times \\dfrac{1}{36} \\times \\dfrac{125}{216} = \\dfrac{1250}{7776}$.'],
            ans: '$P(X = 2) = \\dfrac{625}{3888} \\approx 0.161$.' },
          { tag: 'JEE', q: 'The mean and variance of a binomial distribution are 4 and 3. Find $n$, $p$ and $P(X \\ge 1)$.',
            steps: ['$np = 4$ and $npq = 3$.',
              'Dividing, $q = \\dfrac{3}{4}$, so $p = \\dfrac{1}{4}$.',
              '$n = \\dfrac{4}{p} = 16$.',
              '$P(X \\ge 1) = 1 - P(X = 0) = 1 - q^{n}$.'],
            ans: '$n = 16$, $p = \\dfrac{1}{4}$, $P(X \\ge 1) = 1 - \\left(\\dfrac{3}{4}\\right)^{16}$.' }
        ],
        rules: [
          ['Binomial needs a fixed $n$, two results, the same $p$ each time, and independent trials.', 'Drawing without replacement changes $p$ from draw to draw, so it is not binomial.'],
          ['Given mean and variance of a binomial: $q = \\dfrac{\\text{variance}}{\\text{mean}}$.', 'If this gives $q \\ge 1$ the data cannot come from a binomial distribution.'],
          ['Variance is never negative.', 'A negative answer means $[E(X)]^2$ and $E(X^2)$ were swapped or a probability is wrong.']
        ],
        hooks: [
          ['np, then npq.', 'Mean is $np$. Multiply once more by $q$ for the variance.'],
          ['Mean of squares minus square of mean.', '$\\text{Var}(X) = E(X^2) - [E(X)]^2$.']
        ],
        mist: ['Using the binomial formula for draws without replacement.',
          'Forgetting the factor ${}^{n}C_r$, which counts the positions of the successes.',
          'Writing these methods in a CBSE 2025-26 board answer where the question expects a distribution table and its mean only.'],
        board: 'Not asked in the CBSE 2025-26 board paper. Older papers and some reference books still carry these questions: skip them for the board.',
        jee: 'Asked in JEE Advanced, older JEE Main papers and other entrance tests (the binomial distribution was dropped from the JEE Main syllabus in 2024): find $n$ and $p$ from the mean and variance, $P(X \\ge 1)$, $P(X = r)$ comparisons, and the variance of a given distribution with an unknown constant.',
        sim: 'dist'
      }
    ],
    SIMS: [
      { id: 'cond', icon: '🎲', title: 'Conditional probability on two dice', desc: 'Choose events $A$ and $B$ and see the sample space shrink to $B$, with $P(A|B)$ counted and calculated.' },
      { id: 'indep', icon: '🔀', title: 'Independent or not?', desc: 'Set $P(A)$, $P(B)$ and $P(A \\cap B)$ and test whether $P(A \\cap B) = P(A)P(B)$ on a unit-square picture.' },
      { id: 'tree', icon: '🌳', title: 'Tree diagram and total probability', desc: 'Change the share of each machine and its defect rate and watch every branch product and the total.' },
      { id: 'bayes', icon: '🔎', title: 'Bayes’ theorem with 1000 people', desc: 'Move the prior and the test accuracy and read the posterior from a 1000-person grid and from the formula.' },
      { id: 'dist', icon: '📊', title: 'Probability distribution and mean', desc: 'Pick a random variable and see its table, bar chart, the check $\\sum p_i = 1$ and the mean.' }
    ],
    S: { cA: 'sum8', cB: 'feven', pA: 0.5, pB: 0.4, pAB: 0.3, tn: 3, w1: 5, w2: 3, w3: 2, c1: 0.02, c2: 0.03, c3: 0.05, bmode: 'dis', bp: 0.01, bs: 0.95, bf: 0.02, dmode: 'heads', dn: 3 },
    SIM: SIM,
    sheet: [
      { title: 'Independent or mutually exclusive?', head: ['', 'Mutually exclusive', 'Independent'],
        rows: [
          ['Meaning', 'They cannot happen together', 'One happening does not change the chance of the other'],
          ['Test', '$P(A \\cap B) = 0$', '$P(A \\cap B) = P(A)\\,P(B)$'],
          ['Formula that simplifies', '$P(A \\cup B) = P(A) + P(B)$', '$P(A|B) = P(A)$'],
          ['Both at once?', 'Only if $P(A) = 0$ or $P(B) = 0$', 'Only if $P(A) = 0$ or $P(B) = 0$']
        ], note: 'Two events with non-zero probabilities cannot be both mutually exclusive and independent.' },
      { title: 'Which result does the question want?', head: ['Words in the question', 'Use', 'Result'],
        rows: [
          ['given that, if it is known that', 'Conditional probability', '$P(A|B) = \\dfrac{P(A \\cap B)}{P(B)}$'],
          ['one after another, without replacement, both', 'Multiplication theorem', '$P(A \\cap B) = P(A)\\,P(B|A)$'],
          ['a bag or machine is chosen, then find the chance of a result', 'Total probability', '$\\sum P(E_i)\\,P(A|E_i)$'],
          ['the result is known, find the chance it came from a given bag or machine', 'Bayes’ theorem', '$\\dfrac{P(E_i)\\,P(A|E_i)}{P(A)}$'],
          ['number of ..., find the distribution or the mean', 'Random variable', '$E(X) = \\sum x_i p_i$']
        ] }
    ],
    exam: {
      lead: 'Probability marks are lost in the set-up, not the arithmetic, so name your events in words before you write any number.',
      memory: ['The definition $P(A|B) = \\dfrac{P(A \\cap B)}{P(B)}$ with the condition $P(B) \\ne 0$.',
        'The multiplication theorem for two and for three events.',
        'The test for independence, and the fact that $A^{\\prime}$ and $B^{\\prime}$ are also independent when $A$ and $B$ are.',
        'The statement of the theorem of total probability, including what a partition is.',
        'The statement of Bayes’ theorem.',
        'The mean $E(X) = \\sum x_i p_i$ and the check $\\sum p_i = 1$.'],
      board: ['Define the events first: “Let $E_1$: the bag chosen is Bag I, $E_2$: the bag chosen is Bag II, $A$: the ball drawn is red.” This line carries a mark.',
        'Write the four probabilities $P(E_1)$, $P(E_2)$, $P(A|E_1)$, $P(A|E_2)$ on separate lines before using Bayes’ theorem.',
        'Write the formula, then substitute, then simplify. Leave the answer as a fraction in lowest terms.',
        'For a probability distribution, list the values of $X$, show how each probability is found, and present the result as a table.',
        'In case-based questions the parts usually run total probability first and Bayes’ theorem next: reuse your total as the denominator.'],
      jee: ['Draw a quick tree for every total probability or Bayes question. The answer is one branch product over the sum of the branch products.',
        'For “at least one” use the complement: $1 - P(\\text{none})$.',
        'Binomial questions often give the mean $np$ and variance $npq$: divide to get $q$ first.',
        'Check that your probabilities in a distribution add to 1 before finding the mean or variance.',
        'When the conditions are symmetric, cancel the common factor in Bayes’ theorem before multiplying out.'],
      plan: [['Days 1 and 2', 'Conditional probability, the multiplication theorem and independent events. Use the first two labs, then do the NCERT exercises on these three ideas.'],
        ['Days 3 and 4', 'Total probability and Bayes’ theorem. Draw a tree for every question. Do at least ten Bayes questions, including two case-based ones from sample papers.'],
        ['Day 5', 'Random variable, probability distribution and mean. Practise the “find $k$” type and the cards, dice and defective-items types.'],
        ['Day 6', 'JEE students: variance and the binomial distribution. Everyone: one timed mixed set and the memory cards.']]
    }
  });
})();
