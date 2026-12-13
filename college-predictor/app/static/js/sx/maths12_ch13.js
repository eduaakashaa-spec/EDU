/* Maths Studio (Class 12), Chapter 13 Probability: Quick sheet, Tips and tricks and Infographic
   (drawn by static/js/studio_extras.js with the figure kit static/js/studio_figs.js; shapes in tools/studio_extras/check.js).
   Scope: CBSE 2025-26 rationalised syllabus: conditional probability, multiplication theorem, independent events, total probability, Bayes' theorem, random variable, probability distribution and mean. Variance (and the binomial distribution) are beyond CBSE 2025-26 and appear only as an enrichment panel. */
(function () {
  var F = window.SX_FIG, C = F.C;
  var SH = 'rgba(255,107,10,.24)', SH2 = 'rgba(14,58,138,.14)', SH3 = 'rgba(255,107,10,.62)';
  function T(x, y, t, o) { return F.lab(x, y, t, Object.assign({ s: 11, c: C.navy, b: 1 }, o || {})); }
  function M(x, y, t, o) { return F.mlab(x, y, t, o); }
  // a maths window [X0,X1] x [Y0,Y1] drawn in the svg box (bx, by, bw, bh)
  function frame(X, Y, bx, by, bw, bh) {
    var g = { X: X, Y: Y, bx: bx, by: by, bw: bw, bh: bh };
    g.px = function (x) { return bx + (x - X[0]) / (X[1] - X[0]) * bw; };
    g.py = function (y) { return by + bh - (y - Y[0]) / (Y[1] - Y[0]) * bh; };
    return g;
  }
  // axes through the origin, across the whole window
  function axes2(g, o) {
    o = o || {};
    var x0 = g.px(0), y0 = g.py(0), R = g.bx + g.bw;
    return F.arrow(g.bx, y0, R, y0, { c: C.mut, w: 1.1, h: 5 }) + F.arrow(x0, g.by + g.bh, x0, g.by, { c: C.mut, w: 1.1, h: 5 }) +
      T(R - 3, y0 + (o.xa ? -10 : 10), 'x', { c: C.mut, b: 0 }) + T(x0 + 9, g.by + 4, 'y', { c: C.mut, b: 0 }) + (o.o === false ? '' : T(x0 - 7, y0 + 9, 'O', { c: C.mut, b: 0, s: 10 }));
  }
  // y = f(x) for a to b (a clipped domain, so no value runs off)
  function fx(g, f, a, b, o) { o = o || {}; return F.plot(f, { x: [a, b], y: g.Y, bx: g.px(a), by: g.by, bw: g.px(b) - g.px(a), bh: g.bh, c: o.c || C.navy, w: o.w || 2, dash: o.dash, n: o.n || 80 }); }
  function samp(fn, a, b, N) { var r = [], i; N = N || 48; for (i = 0; i <= N; i++) r.push(fn(a + (b - a) * i / N)); return r; }
  function toPx(g, pts) { return pts.map(function (p) { return [g.px(p[0]), g.py(p[1])]; }); }
  // a curve given by points (for x = g(y) and closed curves)
  function pl(g, pts, o) { o = o || {}; return F.path('M' + toPx(g, pts).map(function (p) { return p[0].toFixed(1) + ' ' + p[1].toFixed(1); }).join(' L'), { c: o.c || C.navy, w: o.w || 2, dash: o.dash }); }
  // shaded region between y = top(x) and y = bot(x), x from a to b (vertical strips)
  function reg(g, top, bot, a, b, fill) {
    var p = samp(function (x) { return [x, top(x)]; }, a, b).concat(samp(function (x) { return [x, bot(x)]; }, b, a));
    return F.poly(toPx(g, p), { fill: fill || SH, c: 'none' });
  }
  // shaded region between x = right(y) and x = left(y), y from c to d (horizontal strips)
  function regY(g, right, left, c, d, fill) {
    var p = samp(function (y) { return [right(y), y]; }, c, d).concat(samp(function (y) { return [left(y), y]; }, d, c));
    return F.poly(toPx(g, p), { fill: fill || SH, c: 'none' });
  }
  function rt(v) { return Math.sqrt(Math.max(0, v)); }


  // ---- probability helpers
  function box(x, y, w, h, t, o) { o = o || {}; return F.rect(x - w / 2, y - h / 2, w, h, { fill: o.fill || C.f1, c: o.c || C.navy, w: 1.2, r: 4 }) + T(x, y + 0.5, t, { s: o.s || 10, c: o.tc || C.navy, b: o.b == null ? 1 : o.b }); }
  // a branch with its probability written beside it (side 1: above the line, -1: below)
  function br(x1, y1, x2, y2, p, side, o) {
    o = o || {};
    var dx = x2 - x1, dy = y2 - y1, L = Math.sqrt(dx * dx + dy * dy), nx = dy / L, ny = -dx / L, k = 9 * (side || 1);
    return F.line(x1, y1, x2, y2, { c: o.c || C.f3, w: o.w || 1.6 }) + (p ? T((x1 + x2) / 2 + nx * k, (y1 + y2) / 2 + ny * k, p, { s: o.s || 9, c: o.tc || C.ink, b: 0 }) : '');
  }
  function node(x, y, t, o) { o = o || {}; var w = 7 + t.length * 6.2; return F.rect(x - w / 2, y - 8, w, 16, { fill: o.fill || C.paper, c: o.c || C.navy, w: 1.2, r: 8 }) + T(x, y + 0.5, t, { s: 9.5, c: o.c || C.navy }); }
  // a two-stage tree: spec.a lists the first-stage nodes, each with kids; hi = [i, j] marks one path
  function tree(W, H, spec) {
    var x0 = 14, x1 = W * 0.36, x2 = W * 0.66, n = spec.a.length, s = '', out = '', i, j, top = spec.top || 14, bot = H - (spec.bot || 14);
    for (i = 0; i < n; i++) {
      var a = spec.a[i], y1 = n === 1 ? H / 2 : top + (bot - top) * (spec.ys ? spec.ys[i] : i / (n - 1)), hiA = spec.hi && spec.hi[0] === i, m = a.kids.length;
      s += br(x0, H / 2, x1 - 10, y1, a.p, y1 <= H / 2 ? 1 : -1, hiA ? { c: C.or, w: 2.4 } : {});
      for (j = 0; j < m; j++) {
        var k = a.kids[j], y2 = m === 1 ? y1 : y1 + (j - (m - 1) / 2) * (spec.gap || 26), hi = hiA && spec.hi[1] === j;
        s += br(x1 + 10, y1, x2 - 8, y2, k.p, m === 1 ? 1 : (j === 0 ? 1 : -1), hi ? { c: C.or, w: 2.4 } : {});
        out += node(x2, y2, k.t, hi ? { c: C.or } : {}) + (k.r ? T(x2 + 12, y2 + 0.5, k.r, { s: 9.5, a: 'start', c: hi ? C.or : C.ink, b: hi ? 1 : 0 }) : '');
      }
      out += node(x1, y1, a.t, hiA ? { c: C.or } : {});
    }
    return s + out + F.dot(x0, H / 2, C.navy, 3.5);
  }
  // a bar chart of a probability distribution with the mean marked
  function dist(xs, ps, lab, mean, top, cap) {
    var W = 190, base = 92, n = xs.length, gap = 150 / n, s = F.line(16, base, 178, base, { c: C.mut, w: 1.2 }), i, x;
    for (i = 0; i < n; i++) {
      x = 30 + gap * (i + 0.5); var h = ps[i] / top * 70;
      s += F.rect(x - 12, base - h, 24, h, { fill: SH3, c: C.or, w: 1.2 }) + T(x, base - h - 8, lab[i], { s: 9.5, c: C.ink, b: 0 }) + T(x, base + 9, String(xs[i]), { s: 10, c: C.navy });
    }
    var xm = 30 + gap * ((mean - xs[0]) / (xs[1] - xs[0]) + 0.5);
    s += F.poly([[xm, base + 15], [xm - 6, base + 25], [xm + 6, base + 25]], { fill: C.navy, c: C.navy, w: 1 }) + T(xm + 12, base + 21, cap, { s: 9.5, a: 'start', c: C.navy });
    return [W, s];
  }

  // ---- figures
  function fCond() {
    var lens = 'M95 28.5 A34 34 0 0 1 95 83.5 A34 34 0 0 1 95 28.5 Z';
    return F.svg(190, 124, F.rect(8, 8, 174, 96, { fill: 'none', c: C.f3, w: 1.2, r: 4 }) + F.circ(115, 56, 34, { fill: SH2, c: C.navy, w: 1.6 }) + F.circ(75, 56, 34, { fill: 'none', c: C.or, w: 1.6 }) +
      F.path(lens, { fill: SH3, c: 'none' }) + T(52, 56, 'E', { s: 12, c: C.or }) + T(138, 56, 'F', { s: 12 }) + T(170, 18, 'S', { s: 10, c: C.mut, b: 0 }) +
      T(95, 116, 'P(E | F) = P(E ∩ F) / P(F)', { s: 10, c: C.ink, b: 0 }),
      'once F is known to have happened, F becomes the new sample space; P of E given F is the share of F that also lies in E');
  }
  function fMult() {
    return F.svg(200, 124, tree(200, 124, { gap: 30, top: 32, bot: 32, hi: [0, 0], a: [
      { t: 'R', p: '4/10', kids: [{ t: 'R', p: '3/9', r: 'RR: 2/15' }, { t: 'B', p: '6/9' }] },
      { t: 'B', p: '6/10', kids: [{ t: 'R', p: '4/9' }, { t: 'B', p: '5/9' }] }] }),
      'tree for two draws without replacement from 4 red and 6 black balls: red then red has probability 4/10 times 3/9, which is 2/15');
  }
  function fIndep() {
    return F.svg(200, 126, F.rect(52, 8, 100, 100, { fill: 'none', c: C.navy, w: 1.4 }) + F.rect(52, 48, 100, 60, { fill: SH2, c: 'none' }) + F.rect(52, 8, 30, 100, { fill: SH, c: 'none' }) +
      F.rect(52, 48, 30, 60, { fill: SH3, c: C.or, w: 1.4 }) + F.line(82, 8, 82, 108, { c: C.or, w: 1, dash: 1 }) + F.line(52, 48, 152, 48, { c: C.navy, w: 1, dash: 1 }) +
      T(67, 80, '0.18', { s: 10.5 }) + T(26, 72, 'P(B)', { s: 10 }) + T(26, 86, '= 0.6', { s: 10 }) + T(67, 119, 'P(A) = 0.3', { s: 10, c: C.or }) +
      T(176, 72, 'area', { s: 9.5, c: C.mut, b: 0 }) + T(176, 86, '0.3 × 0.6', { s: 9, c: C.mut, b: 0 }),
      'a unit square: A takes a strip of width 0.3, B a band of height 0.6; for independent events the overlap has area 0.3 times 0.6, which is 0.18');
  }
  function fMutVsInd() {
    var lens = 'M145 31.4 A20 20 0 0 1 145 64.6 A20 20 0 0 1 145 31.4 Z';
    return F.svg(200, 112, F.rect(6, 12, 90, 66, { fill: 'none', c: C.f3, w: 1.2, r: 4 }) + F.circ(32, 45, 18, { fill: SH, c: C.or, w: 1.6 }) + F.circ(70, 45, 18, { fill: SH2, c: C.navy, w: 1.6 }) +
      T(32, 45, 'A', { s: 11, c: C.or }) + T(70, 45, 'B', { s: 11 }) +
      F.rect(104, 12, 90, 66, { fill: 'none', c: C.f3, w: 1.2, r: 4 }) + F.circ(134, 48, 20, { fill: SH, c: C.or, w: 1.6 }) + F.circ(156, 48, 20, { fill: SH2, c: C.navy, w: 1.6 }) + F.path(lens, { fill: SH3, c: 'none' }) +
      T(124, 48, 'A', { s: 11, c: C.or }) + T(167, 48, 'B', { s: 11 }) +
      T(51, 90, 'mutually exclusive', { s: 9.5 }) + T(51, 104, 'P(A ∩ B) = 0', { s: 9, c: C.ink, b: 0 }) + T(149, 90, 'independent', { s: 9.5 }) + T(149, 104, 'P(A ∩ B) = P(A)P(B)', { s: 8.5, c: C.ink, b: 0 }),
      'left: mutually exclusive events never happen together; right: independent events overlap in exactly the product of their probabilities');
  }
  function fAtLeast() {
    return F.svg(200, 112, F.rect(10, 40, 172.5, 24, { fill: SH3, c: C.or, w: 1.2 }) + F.rect(182.5, 40, 7.5, 24, { fill: C.f2, c: C.mut, w: 1.2 }) +
      T(96, 30, 'at least one hit: 23/24', { s: 10.5, c: C.or }) + T(190, 76, 'all miss: 1/24', { s: 9.5, a: 'end', c: C.mut }) +
      T(100, 100, 'P(all miss) = 1/2 × 1/3 × 1/4', { s: 9.5, c: C.ink, b: 0 }),
      'the whole bar is 1; the thin grey end is the chance that all three miss, 1/24, and the rest, 23/24, is at least one hit');
  }
  function fPartition() {
    var ell = 'M25 62 A70 26 0 1 0 165 62 A70 26 0 1 0 25 62 Z';
    return F.svg(190, 122, F.rect(8, 8, 174, 92, { fill: 'none', c: C.navy, w: 1.4, r: 4 }) + F.line(66, 8, 66, 100, { c: C.navy, w: 1.4 }) + F.line(124, 8, 124, 100, { c: C.navy, w: 1.4 }) +
      F.path(ell, { fill: SH, c: C.or, w: 1.6 }) + T(37, 22, 'E₁', { s: 11 }) + T(95, 22, 'E₂', { s: 11 }) + T(153, 22, 'E₃', { s: 11 }) + T(95, 62, 'A', { s: 12, c: C.or }) +
      T(95, 113, 'E₁, E₂, E₃ cut A into three pieces', { s: 9.5, c: C.ink, b: 0 }),
      'the sample space is split into three parts E1, E2, E3 that do not overlap; the event A is cut into three pieces, one in each part');
  }
  function tMachines(W, H, top) {
    return tree(W, H, { top: top, hi: [0, 0], a: [
      { t: 'A', p: '0.5', kids: [{ t: 'D', p: '0.02', r: '0.010' }] },
      { t: 'B', p: '0.3', kids: [{ t: 'D', p: '0.03', r: '0.009' }] },
      { t: 'C', p: '0.2', kids: [{ t: 'D', p: '0.04', r: '0.008' }] }] });
  }
  function fTree3() {
    return F.svg(200, 136, tMachines(200, 120) + T(198, 130, 'P(D) = 0.027', { s: 10, a: 'end', c: C.or }),
      'machines A, B, C make 50, 30 and 20 percent of the bolts with 2, 3 and 4 percent defective; the defective ends of the branches are 0.010, 0.009 and 0.008, adding to 0.027');
  }
  function fBayes() {
    return F.svg(200, 108, F.rect(10, 30, 66.7, 28, { fill: SH, c: C.or, w: 1.6 }) + F.rect(76.7, 30, 60, 28, { fill: SH2, c: C.navy, w: 1.2 }) + F.rect(136.7, 30, 53.3, 28, { fill: C.f1, c: C.navy, w: 1.2 }) +
      T(43, 44, 'A 0.010', { s: 9.5, c: C.or }) + T(107, 44, 'B 0.009', { s: 9.5 }) + T(163, 44, 'C 0.008', { s: 9.5 }) +
      T(100, 16, 'all defective bolts: 0.027', { s: 10, c: C.ink, b: 0 }) + T(100, 80, 'P(A | D) = 0.010 / 0.027 = 10/27', { s: 10, c: C.or }) +
      T(100, 98, 'one branch over all the branches', { s: 9.5, c: C.mut, b: 0 }),
      'the defective bolts split into shares 0.010 from A, 0.009 from B and 0.008 from C; the chance that a defective bolt came from A is 10 out of 27');
  }
  function fTest() {
    return F.svg(200, 122, F.line(100, 22, 50, 42, { c: C.f3, w: 1.4 }) + F.line(100, 22, 150, 42, { c: C.f3, w: 1.4 }) + F.line(50, 54, 50, 72, { c: C.f3, w: 1.4 }) + F.line(150, 54, 150, 72, { c: C.f3, w: 1.4 }) +
      box(100, 14, 96, 16, '200 000 people', {}) + box(50, 48, 64, 16, '200 ill', {}) + box(150, 48, 84, 16, '199 800 well', {}) +
      box(50, 80, 78, 16, '198 test +', { fill: 'rgba(255,107,10,.16)', c: C.or, tc: C.or }) + box(150, 80, 78, 16, '999 test +', { fill: 'rgba(255,107,10,.16)', c: C.or, tc: C.or }) +
      T(100, 108, 'P(ill | +) = 198 / 1197 = 22/133', { s: 9.5, c: C.ink, b: 0 }),
      'out of 200000 people, 200 are ill and 198 of them test positive; of the 199800 who are well, 999 test positive; so a positive test means illness only 198 times in 1197');
  }
  function fBags() {
    return F.svg(200, 116, tree(200, 116, { gap: 30, top: 30, bot: 30, hi: [1, 0], a: [
      { t: 'I', p: '1/2', kids: [{ t: 'R', p: '3/7', r: '3/14' }, { t: 'B', p: '4/7' }] },
      { t: 'II', p: '1/2', kids: [{ t: 'R', p: '5/11', r: '5/22' }, { t: 'B', p: '6/11' }] }] }),
      'tree: a bag is chosen at random, then a ball; the red ends are 3/14 from Bag I and 5/22 from Bag II');
  }
  function fRV() {
    var s = T(34, 10, 'outcome', { s: 9.5, c: C.mut, b: 0 }) + T(160, 10, 'X = heads', { s: 9.5, c: C.mut, b: 0 }), o = ['HH', 'HT', 'TH', 'TT'], v = [2, 1, 1, 0], yo = [30, 52, 74, 96], yv = { 2: 41, 1: 63, 0: 85 }, i;
    for (i = 0; i < 4; i++) s += F.arrow(54, yo[i], 146, yv[v[i]], { c: C.or, w: 1.4, h: 5 });
    for (i = 0; i < 4; i++) s += box(34, yo[i], 36, 17, o[i], {});
    [2, 1, 0].forEach(function (k) { s += F.circ(160, yv[k], 10, { fill: 'rgba(255,107,10,.16)', c: C.or, w: 1.4 }) + T(160, yv[k] + 0.5, String(k), { s: 11, c: C.or }); });
    return F.svg(200, 112, s, 'a random variable gives each outcome of tossing two coins a number: HH gives 2, HT and TH give 1, TT gives 0');
  }
  function fDist() { var d = dist([0, 1, 2], [0.25, 0.5, 0.25], ['1/4', '1/2', '1/4'], 1, 0.5, 'mean 1'); return F.svg(d[0], 124, d[1], 'distribution of the number of heads in two tosses: 1/4, 1/2, 1/4 at 0, 1, 2; it balances at the mean 1'); }
  function fMean() { var d = dist([1, 2, 3, 4], [0.1, 0.2, 0.3, 0.4], ['1/10', '2/10', '3/10', '4/10'], 3, 0.4, 'mean 3'); return F.svg(d[0], 124, d[1], 'distribution with P of X equals x equal to x over 10 for x from 1 to 4; the bars add to 1 and the mean is 3'); }
  function fHub() {
    return F.svg(230, 150, tMachines(230, 132, 36) + F.path('M150 25 C140 6, 100 6, 91 20', { c: C.or, w: 1.6, dash: 1 }) + F.arrow(93, 17, 87, 26, { c: C.or, w: 1.6, h: 6 }) +
      T(222, 142, 'forward: total probability', { s: 9.5, a: 'end', c: C.navy }) + T(160, 12, 'back: Bayes', { s: 9.5, a: 'start', c: C.or }),
      'a two-stage tree: going forward along the branches and adding gives total probability; going back from the result to its cause is Bayes theorem');
  }

  window.SX = {
    studio: 'maths12', id: 'ch13',

    sheet: {
      title: 'Probability',
      sub: 'Conditional probability, the multiplication rule, independent events, total probability, Bayes’ theorem, and random variables with their mean.',
      parts: [
        { name: 'Given that', panels: [
          { name: 'Conditional probability', fig: fCond(), f: ['$P(E|F) = \\dfrac{P(E \\cap F)}{P(F)},\\ P(F) \\ne 0$'],
            pts: ['Knowing $F$ happened shrinks the sample space to $F$', 'Equally likely outcomes: $\\dfrac{n(E \\cap F)}{n(F)}$'] },
          { name: 'Properties', f: ['$P(S|F) = P(F|F) = 1$', '$P(E^{\\prime}|F) = 1 - P(E|F)$', '$P(A \\cup B|F) = P(A|F) + P(B|F) - P(A \\cap B|F)$'],
            pts: ['$0 \\le P(E|F) \\le 1$'] },
          { name: 'Multiplication theorem', fig: fMult(), f: ['$P(E \\cap F) = P(E)\\,P(F|E) = P(F)\\,P(E|F)$', '$P(E \\cap F \\cap G) = P(E)\\,P(F|E)\\,P(G|E \\cap F)$'],
            pts: ['On a tree: multiply along the branches'] },
          { name: 'Independent events', fig: fIndep(), f: ['$P(E \\cap F) = P(E)\\,P(F)$', 'Equivalently $P(E|F) = P(E)$'],
            pts: ['Then $E$ and $F^{\\prime}$, $E^{\\prime}$ and $F$, $E^{\\prime}$ and $F^{\\prime}$ are also independent', 'Three events: all pairs and the triple must factor'] },
          { name: 'Exclusive is not independent', fig: fMutVsInd(),
            pts: ['Exclusive events with non-zero probabilities are never independent', 'Exclusive: about overlap; independent: about probabilities'] },
          { name: 'At least one', fig: fAtLeast(), f: ['$P(\\text{at least one}) = 1 - P(\\text{none})$'],
            pts: ['For independent events, $P(\\text{none}) = P(A^{\\prime})P(B^{\\prime})P(C^{\\prime})$'] }
        ] },
        { name: 'Causes and numbers', panels: [
          { name: 'Partition of the sample space', fig: fPartition(),
            pts: ['$E_1, E_2, \\dots, E_n$ do not overlap and together make $S$', 'Each has non-zero probability'] },
          { name: 'Total probability', fig: fTree3(), f: ['$P(A) = \\sum_{i=1}^{n} P(E_i)\\,P(A|E_i)$'],
            pts: ['Add the ends of all branches that lead to $A$'] },
          { name: 'Bayes’ theorem', fig: fBayes(), f: ['$P(E_i|A) = \\dfrac{P(E_i)\\,P(A|E_i)}{\\sum_{j} P(E_j)\\,P(A|E_j)}$'],
            pts: ['Finds the cause from the result', 'One branch end divided by the total'] },
          { name: 'Rare events and tests', fig: fTest(),
            pts: ['A good test for a rare disease still gives many false alarms', 'Count with a large round number of people'] },
          { name: 'Random variable', fig: fRV(),
            pts: ['A real number for each outcome', 'Several outcomes can give the same value'] },
          { name: 'Distribution and mean', fig: fDist(), f: ['$p_i \\ge 0,\\ \\sum p_i = 1$', '$\\mu = E(X) = \\sum x_i p_i$'],
            pts: ['The mean need not be a value $X$ takes'] },
          { name: 'Variance', given: 'enrichment, beyond CBSE 2025-26', f: ['$\\text{Var}(X) = E(X^2) - [E(X)]^2$'],
            pts: ['A fair die: $\\dfrac{91}{6} - \\dfrac{49}{4} = \\dfrac{35}{12}$'] }
        ] }
      ],
      boxes: [
        { kind: 'trick', title: 'Quick tricks', items: ['Draw a tree for any two-stage question', '"At least one": find $1 - P(\\text{none})$', 'Bayes: the wanted branch end over the sum of branch ends'] },
        { kind: 'mistake', title: 'Common mistakes', items: ['Mixing up $P(E|F)$ and $P(F|E)$', 'Treating exclusive events as independent', 'Forgetting to reduce the balls left when drawing without replacement', 'Probabilities in a distribution that do not add to $1$'] },
        { kind: 'key', title: 'Key results', items: ['Independent: $P(A \\cap B) = P(A)P(B)$', 'Total: $P(A) = \\sum P(E_i)P(A|E_i)$', 'Mean: $E(X) = \\sum x_i p_i$'] }
      ]
    },

    tips: {
      title: 'Probability',
      tagline: 'What you already know changes the odds.',
      about: { text: 'When we know that an event $F$ has happened, only the outcomes in $F$ are still possible, and probabilities are measured as shares of $F$. This one idea gives <b>conditional probability</b>, the <b>multiplication rule</b>, <b>independence</b>, <b>total probability</b> and <b>Bayes’ theorem</b>. A <b>random variable</b> then turns outcomes into numbers so that we can find an average.', fig: fCond() },
      example: { text: 'Bag I has 3 red and 4 black balls, Bag II has 5 red and 6 black. A bag is picked at random and a red ball is drawn. $P(\\text{Bag II}|\\text{red}) = \\dfrac{\\frac{1}{2} \\cdot \\frac{5}{11}}{\\frac{1}{2} \\cdot \\frac{3}{7} + \\frac{1}{2} \\cdot \\frac{5}{11}} = \\dfrac{35}{68}$.', fig: fBags() },
      remember: ['$P(E|F)$: $F$ is what you know', 'Multiply along branches, add across branches', 'Exclusive and independent are different ideas'],
      tips: [
        { icon: 'search', col: 'navy', title: 'Shrink the sample space', how: 'With equally likely outcomes, list only the outcomes of the given event and count the favourable ones among them.', fig: fCond(),
          ex: ['A die shows an even number. Find $P(\\text{more than } 3)$.', 'Even: $\\{2, 4, 6\\}$; more than 3 among them: $\\{4, 6\\}$, so $\\dfrac{2}{3}$'] },
        { icon: 'split', col: 'or', title: 'Multiply along a branch', how: 'For events in sequence, multiply each probability by the next one given what has already happened.', fig: fMult(),
          ex: ['4 red, 6 black; two drawn without replacement. $P(\\text{both red})$?', '$\\dfrac{4}{10} \\times \\dfrac{3}{9} = \\dfrac{2}{15}$'] },
        { icon: 'layers', col: 'ok', title: 'Independent: just multiply', how: 'For independent events the joint probability is the product. Their complements are independent too.', fig: fIndep(),
          ex: ['$P(A) = 0.3$, $P(B) = 0.6$, independent', '$P(A \\cap B) = 0.18$, $P(A \\cup B) = 0.72$, neither: $0.7 \\times 0.4 = 0.28$'] },
        { icon: 'target', col: 'teal', title: '"At least one": use the complement', how: 'Find the chance that none happens and subtract it from $1$.', fig: fAtLeast(),
          ex: ['Hit chances $\\dfrac{1}{2}, \\dfrac{2}{3}, \\dfrac{3}{4}$, independent', '$1 - \\dfrac{1}{2} \\cdot \\dfrac{1}{3} \\cdot \\dfrac{1}{4} = \\dfrac{23}{24}$'] },
        { icon: 'eye', col: 'vio', title: 'Exclusive events are dependent', how: 'If $P(A), P(B) \\gt 0$ and $A \\cap B$ is empty, then $P(A \\cap B) = 0 \\ne P(A)P(B)$.', fig: fMutVsInd(),
          ex: ['Die: $A = \\{1, 2\\}$, $B = \\{3, 4\\}$', '$P(A \\cap B) = 0$ but $P(A)P(B) = \\dfrac{1}{9}$: not independent'] },
        { icon: 'plus', col: 'amber', title: 'Total probability: add the branch ends', how: 'Draw a branch for each cause, multiply along each, then add the ends that give the result.', fig: fTree3(),
          ex: ['A, B, C make 50%, 30%, 20% of bolts; 2%, 3%, 4% defective', '$P(D) = 0.010 + 0.009 + 0.008 = 0.027$'] },
        { icon: 'scale', col: 'navy', title: 'Bayes: one end over all ends', how: 'The chance of a cause, given the result, is its branch end divided by the total of all branch ends.', fig: fBayes(),
          ex: ['A defective bolt is found. $P(\\text{from A})$?', '$\\dfrac{0.010}{0.027} = \\dfrac{10}{27}$'] },
        { icon: 'flask', col: 'or', title: 'Count people for rare events', how: 'Imagine a large round number of people and count the true and false positives. It makes Bayes easy to see.', fig: fTest(),
          ex: ['Disease in 0.1%; test finds 99% of the ill; 0.5% of the well also test positive', '$P(\\text{ill}|+) = \\dfrac{0.00099}{0.00099 + 0.004995} = \\dfrac{22}{133} \\approx 0.165$'] },
        { icon: 'sigma', col: 'ok', title: 'Probabilities add to 1', how: 'Use $\\sum p_i = 1$ to find an unknown constant, then $E(X) = \\sum x_i p_i$.', fig: fMean(),
          ex: ['$P(X = x) = kx$ for $x = 1, 2, 3, 4$: $10k = 1$, so $k = \\dfrac{1}{10}$', '$E(X) = \\dfrac{1 + 4 + 9 + 16}{10} = 3$'] }
      ],
      types: { title: 'Board question types', items: [
        { name: 'Conditional and independent', note: 'formula, tree or counting', fig: fIndep() },
        { name: 'Total probability and Bayes', note: 'tree with two stages', fig: fTree3() },
        { name: 'Distribution and mean', note: 'table, then the sum of x times p', fig: fDist() }
      ] },
      checklist: ['Can you find $P(E|F)$ from a formula and by counting?', 'Can you use the multiplication rule with and without replacement?', 'Can you test two events for independence?', 'Can you apply total probability and Bayes’ theorem with a tree?', 'Can you write a probability distribution and find its mean?'],
      motto: 'Multiply along, add across, divide for Bayes.'
    },

    map: {
      title: 'Probability',
      theme: 'What is given changes the odds',
      big: 'Conditional probability measures an event as a share of what is known. Multiplying along the branches of a tree and adding across them gives total probability; dividing one branch by the total reverses the tree and gives Bayes’ theorem. A random variable turns outcomes into numbers, with a mean $\\sum x_i p_i$.',
      hub: { name: 'Two-stage tree', fig: fHub(), f: ['$P(A) = \\sum P(E_i)P(A|E_i)$', '$P(E_i|A) = \\dfrac{P(E_i)P(A|E_i)}{P(A)}$'] },
      nodes: [
        { name: 'Conditional probability', fig: fCond(), key: '$\\dfrac{P(E \\cap F)}{P(F)}$', note: 'The given event is the new sample space.' },
        { name: 'Multiplication rule', fig: fMult(), key: '$P(E)\\,P(F|E)$', note: 'Multiply along a branch.' },
        { name: 'Independent events', fig: fIndep(), key: '$P(E)\\,P(F)$', note: 'Knowing one does not change the other.' },
        { name: 'Partition', fig: fPartition(), key: '$E_1, \\dots, E_n$', note: 'No overlap; together the whole of $S$.' },
        { name: 'Total probability', key: 'add the branch ends', note: 'From the causes to the result.' },
        { name: 'Bayes’ theorem', fig: fBayes(), key: 'one end over all', note: 'From the result back to a cause.' },
        { name: 'Random variable', fig: fRV(), key: 'outcome to number', note: 'With a table of probabilities.' },
        { name: 'Mean', key: '$\\sum x_i p_i$', note: 'The balance point of the distribution.' }
      ],
      links: [[0, 1, 'rearranged gives the'], [1, 2, 'when $P(F|E) = P(F)$ we get'], [3, 4, 'splitting by causes gives'], [4, 5, 'reversed gives'], [6, 7, 'is summarised by its']],
      flow: { title: 'Solving a Bayes question', steps: ['Name the causes $E_1, E_2, \\dots$', 'Write $P(E_i)$ and $P(A|E_i)$ on a tree', 'Multiply along each branch', 'Add the ends: $P(A)$', 'Divide the wanted end by $P(A)$'] },
      numbers: [['$1$', 'total of a probability distribution'], ['$\\dfrac{2}{15}$', 'two reds from 4 red and 6 black'], ['$0.027$', 'total chance of a defective bolt'], ['$\\dfrac{10}{27}$', 'chance it came from machine A'], ['$\\dfrac{22}{133}$', 'ill given a positive test, about 0.165']],
      connect: { before: ['Probability, events and sample space (Class 11)', 'Permutations and combinations'], after: ['JEE: variance and the binomial distribution', 'Statistics, data science and medical testing'] }
    }
  };
})();
