/* Maths Studio (Class 11), Chapter 14 Probability: Quick sheet, Tips and tricks and Infographic
   (drawn by static/js/studio_extras.js with the figure kit static/js/studio_figs.js; shapes in tools/studio_extras/check.js). */
(function () {
  var F = window.SX_FIG, C = F.C;
  function T(x, y, t, o) { return F.lab(x, y, t, Object.assign({ s: 11, c: C.navy, b: 1 }, o || {})); }
  var SH = 'rgba(255,107,10,.30)';
  // a Venn diagram: sample space S with circles A and B (radius r, centres d either side of the middle). kind: 'union', 'inter', 'diff', 'comp', 'none';
  // o.nums = [only A, both, only B, neither] writes values in the regions; o.cap a caption under the box
  function venn(kind, o) {
    o = o || {}; var w = o.w || 170, bh = 88, cx = w / 2, cy = 50, r = 32, d = 17, hh = Math.sqrt(r * r - d * d), s = '';
    var Tp = cx + ' ' + (cy - hh).toFixed(1), Bt = cx + ' ' + (cy + hh).toFixed(1);
    s += F.rect(8, 6, w - 16, bh, { fill: kind === 'comp' ? SH : '#ffffff', c: C.navy, w: 1.3, r: 4 });
    if (kind === 'union') s += F.circ(cx - d, cy, r, { fill: SH, c: 'none' }) + F.circ(cx + d, cy, r, { fill: SH, c: 'none' }) + '<path d="M' + Tp + ' A' + r + ' ' + r + ' 0 0 0 ' + Bt + ' A' + r + ' ' + r + ' 0 0 0 ' + Tp + ' Z" fill="#ffffff"/>' + '<path d="M' + Tp + ' A' + r + ' ' + r + ' 0 0 0 ' + Bt + ' A' + r + ' ' + r + ' 0 0 0 ' + Tp + ' Z" fill="' + SH + '"/>';
    if (kind === 'inter') s += '<path d="M' + Tp + ' A' + r + ' ' + r + ' 0 0 0 ' + Bt + ' A' + r + ' ' + r + ' 0 0 0 ' + Tp + ' Z" fill="' + SH + '"/>';
    if (kind === 'diff') s += '<path d="M' + Tp + ' A' + r + ' ' + r + ' 0 1 0 ' + Bt + ' A' + r + ' ' + r + ' 0 0 1 ' + Tp + ' Z" fill="' + SH + '"/>';
    if (kind === 'comp') s += F.circ(cx - d, cy, r, { fill: '#ffffff', c: 'none' });
    s += F.circ(cx - d, cy, r, { c: C.navy, w: 1.5 }) + F.circ(cx + d, cy, r, { c: kind === 'comp' ? C.f3 : C.navy, w: 1.5 });
    s += T(cx - d - r + 2, cy - r + 2, 'A', { s: 11.5 }) + T(cx + d + r - 2, cy - r + 2, 'B', { s: 11.5 }) + T(w - 16, 16, 'S', { s: 10.5, c: C.mut });
    if (o.nums) { var n = o.nums; s += T(cx - d - 11, cy, n[0], { s: 10, c: C.ink }) + T(cx, cy, n[1], { s: 10, c: C.or }) + T(cx + d + 11, cy, n[2], { s: 10, c: C.ink }) + T(26, bh - 4, n[3], { s: 10, c: C.ink }); }
    if (o.cap) s += T(cx, bh + 16, o.cap, { s: 10.5, c: C.or });
    return F.svg(w, o.cap ? bh + 26 : bh + 12, s, o.label || 'a Venn diagram of events A and B in the sample space S');
  }
  function figUnion() { return venn('union', { cap: 'A ∪ B: A or B', label: 'the shaded union of A and B: outcomes in A or in B or in both' }); }
  function figInter() { return venn('inter', { cap: 'A ∩ B: A and B', label: 'the shaded intersection of A and B: outcomes in both A and B' }); }
  function figDiff() { return venn('diff', { cap: 'A − B: A but not B', label: 'the shaded part of A outside B: A but not B' }); }
  function figComp() { return venn('comp', { cap: 'A′: not A', label: 'everything in S outside A is shaded: the complement of A' }); }
  function figNums(big) { return venn('none', { w: big ? 200 : 170, nums: ['0.19', '0.35', '0.34', '0.12'], cap: 'P(A) = 0.54, P(B) = 0.69', label: 'a Venn diagram with probabilities: 0.19 in A only, 0.35 in both, 0.34 in B only and 0.12 outside both' }); }
  function figTree() {
    var s = '', x0 = 16, x1 = 62, x2 = 108, x3 = 150, y0 = 65;
    function node(x, y, t) { return F.circ(x, y, 8, { fill: C.f1, c: C.navy, w: 1.1 }) + F.lab(x, y + 0.5, t, { s: 9.5, b: 1, c: C.navy }); }
    var outs = [], i, j, k;
    for (i = 0; i < 2; i++) {
      var y1 = y0 + (i ? 30 : -30); s += F.line(x0, y0, x1 - 8, y1, { c: C.f3, w: 1.1 });
      for (j = 0; j < 2; j++) {
        var y2 = y1 + (j ? 15 : -15); s += F.line(x1 + 8, y1, x2 - 8, y2, { c: C.f3, w: 1.1 });
        for (k = 0; k < 2; k++) { var y3 = y2 + (k ? 7.5 : -7.5); s += F.line(x2 + 7, y2, x3 - 4, y3, { c: C.f3, w: 1 }); outs.push([y3, (i ? 'T' : 'H') + (j ? 'T' : 'H') + (k ? 'T' : 'H')]); }
        s += node(x2, y2, j ? 'T' : 'H');
      }
      s += node(x1, y1, i ? 'T' : 'H');
    }
    s += F.dot(x0, y0, C.navy, 3);
    outs.forEach(function (o) { var hh = (o[1].match(/H/g) || []).length >= 2; s += F.lab(x3, o[0], o[1], { s: 9, b: 1, a: 'start', c: hh ? C.or : C.ink }); });
    s += T(216, 30, '8 outcomes', { s: 10, c: C.navy }) + T(216, 46, 'at least 2 heads', { s: 9, b: 0, c: C.ink }) + T(216, 60, '4 of 8', { s: 10, c: C.or });
    return F.svg(260, 128, s, 'a tree for three tosses of a coin: 2 times 2 times 2 gives 8 outcomes; HHH, HHT, HTH and THH, with at least two heads, are picked out');
  }
  function figDice() {
    var x0 = 34, y0 = 18, cs = 14, s = '', i, j;
    for (i = 1; i <= 6; i++) {
      s += F.lab(x0 + (i - 0.5) * cs, y0 - 8, String(i), { s: 9, c: C.mut }) + F.lab(x0 - 8, y0 + (i - 0.5) * cs, String(i), { s: 9, c: C.mut });
      for (j = 1; j <= 6; j++) { var hit = i + j === 7; s += F.circ(x0 + (j - 0.5) * cs, y0 + (i - 0.5) * cs, 4, { fill: hit ? C.or : '#ffffff', c: hit ? C.or : C.f3, w: 1.1 }); }
    }
    s += F.rect(x0, y0, 6 * cs, 6 * cs, { c: C.f3, w: 1 }) + T(x0 - 22, y0 + 3 * cs, 'first', { s: 9, b: 0, c: C.mut });
    s += T(170, 40, 'n(S) = 36', { s: 10, c: C.ink, b: 0 }) + T(170, 58, 'sum 7: 6 outcomes', { s: 9.5, c: C.or }) + T(170, 76, 'P = 6/36 = 1/6', { s: 10, c: C.or });
    return F.svg(222, 110, s, 'the 36 outcomes of throwing two dice as a 6 by 6 grid; the six with sum 7 lie on one diagonal, so the probability is 1 in 6');
  }
  function figScale() {
    var x0 = 34, x1 = 156, y = 46, s = '';
    s += F.line(x0, y, x1, y, { c: C.navy, w: 2 });
    [[0, '0', 'impossible'], [0.5, '1/2', 'even chance'], [1, '1', 'sure']].forEach(function (t) { var x = x0 + (x1 - x0) * t[0]; s += F.line(x, y - 6, x, y + 6, { c: C.navy, w: 1.6 }) + T(x, y - 14, t[1], { s: 11, c: C.or }) + T(x, y + 18, t[2], { s: 9.5, b: 0, c: C.ink }); });
    s += T(95, 82, '0 ≤ P(E) ≤ 1', { s: 11, c: C.navy });
    return F.svg(190, 94, s, 'every probability lies on a scale from 0, an impossible event, to 1, a sure event, with 1 half for an even chance');
  }
  function figPart() {
    var x0 = 12, y0 = 10, w = 166, h = 72, s = '';
    s += F.rect(x0, y0, w, h, { fill: '#ffffff', c: C.navy, w: 1.4, r: 4 });
    s += F.path('M' + (x0 + 46) + ' ' + y0 + ' L' + (x0 + 60) + ' ' + (y0 + h), { c: C.or, w: 1.4 }) + F.path('M' + (x0 + 104) + ' ' + y0 + ' L' + (x0 + 92) + ' ' + (y0 + h), { c: C.or, w: 1.4 }) + F.path('M' + (x0 + 104) + ' ' + (y0 + 34) + ' L' + (x0 + w) + ' ' + (y0 + 40), { c: C.or, w: 1.4 });
    s += T(x0 + 26, y0 + 36, 'E₁') + T(x0 + 76, y0 + 36, 'E₂') + T(x0 + 136, y0 + 18, 'E₃') + T(x0 + 136, y0 + 58, 'E₄');
    s += T(95, 98, 'no overlaps, no gaps', { s: 10, c: C.ok });
    return F.svg(190, 108, s, 'the sample space cut into four pieces E1 to E4 with no overlaps and no gaps: mutually exclusive and exhaustive events');
  }
  function figCards() {
    var x0 = 24, y0 = 18, cw = 12, ch = 15, s = '', vals = ['A', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K'], suits = ['♠', '♥', '♦', '♣'];
    suits.forEach(function (su, i) {
      s += F.lab(x0 - 9, y0 + (i + 0.5) * ch, su, { s: 11, b: 1, c: i === 1 || i === 2 ? C.bad : C.ink });
      vals.forEach(function (v, j) { var hit = i === 1 || v === 'K'; s += F.rect(x0 + j * cw + 1, y0 + i * ch + 1, cw - 2, ch - 2, { fill: hit ? C.or2 : C.f1, c: hit ? C.or : C.f3, w: 0.8, r: 2 }); });
    });
    vals.forEach(function (v, j) { s += F.lab(x0 + (j + 0.5) * cw, y0 - 7, v, { s: v === '10' ? 6.5 : 8, c: C.mut }); });
    s += T(102, 92, 'king or heart: 13 + 4 − 1 = 16', { s: 10, c: C.or });
    return F.svg(196, 104, s, 'a pack of 52 cards in 4 suits of 13: the 13 hearts and the 4 kings are shaded, 16 cards in all since the king of hearts is counted once');
  }

  window.SX = {
    studio: 'maths11', id: 'ch14',

    sheet: {
      title: 'Probability',
      sub: 'Events and their algebra, mutually exclusive and exhaustive events, the axioms and the addition rule, on one page.',
      parts: [
        { name: 'Events', panels: [
          { name: 'Sample space', given: 'recap', fig: figTree(), f: ['$n$ coins: $n(S) = 2^n$', '$n$ dice: $n(S) = 6^n$'],
            pts: ['The set of all outcomes of a random experiment', 'Its formal set treatment is not examined in 2025-26, but every count needs it'] },
          { name: 'Events and their types', fig: figDice(), f: ['$E \\subseteq S$'],
            pts: ['Impossible: $\\phi$; sure: $S$; simple: one outcome; compound: more than one', '$E$ occurs when the outcome lies in $E$'] },
          { name: 'Or and not', fig: figUnion(), f: ['“$A$ or $B$” $= A \\cup B$', '“not $A$” $= A^{\\prime} = S - A$'],
            pts: ['“Or” includes the case of both'] },
          { name: 'And, but not', fig: figInter(), f: ['“$A$ and $B$” $= A \\cap B$', '“$A$ but not $B$” $= A - B = A \\cap B^{\\prime}$'],
            pts: ['De Morgan: $(A \\cup B)^{\\prime} = A^{\\prime} \\cap B^{\\prime}$, “neither $A$ nor $B$”'] },
          { name: 'Mutually exclusive and exhaustive', fig: figPart(), f: ['Exclusive: $A \\cap B = \\phi$', 'Exhaustive: $E_1 \\cup E_2 \\cup \\dots \\cup E_n = S$'],
            pts: ['Both together: the events split $S$ with no overlaps and no gaps', 'Exhaustive events may overlap'] }
        ] },
        { name: 'Probability', panels: [
          { name: 'Axiomatic approach', fig: figScale(), f: ['$P(E) \\ge 0$, $P(S) = 1$', '$E \\cap F = \\phi \\Rightarrow P(E \\cup F) = P(E) + P(F)$'],
            pts: ['$P(E)$ is the sum of $P(\\omega)$ over the outcomes $\\omega$ in $E$', 'Consequences: $P(\\phi) = 0$ and $0 \\le P(E) \\le 1$'] },
          { name: 'Equally likely outcomes', fig: figCards(), f: ['$P(E) = \\dfrac{n(E)}{n(S)}$'],
            pts: ['Only when all outcomes are equally likely', 'A diamond from a pack of 52: $\\dfrac{13}{52} = \\dfrac{1}{4}$'] },
          { name: 'Addition rule', fig: figNums(), f: ['$P(A \\cup B) = P(A) + P(B) - P(A \\cap B)$'],
            pts: ['Mutually exclusive: $P(A \\cup B) = P(A) + P(B)$', '$0.54 + 0.69 - 0.35 = 0.88$'] },
          { name: 'Not, neither, only', fig: figComp(), f: ['$P(A^{\\prime}) = 1 - P(A)$', '$P(A^{\\prime} \\cap B^{\\prime}) = 1 - P(A \\cup B)$', '$P(A \\cap B^{\\prime}) = P(A) - P(A \\cap B)$'],
            pts: ['“At least one” is often $1 - P(\\text{none})$'] },
          { name: 'Counting with combinations', f: ['$P = \\dfrac{\\text{favourable selections}}{\\text{all selections}}$'],
            pts: ['Two cards drawn: both aces $= \\dfrac{^{4}C_{2}}{^{52}C_{2}} = \\dfrac{6}{1326} = \\dfrac{1}{221}$', 'Committee of 2 from 2 men and 2 women: one man $= \\dfrac{2 \\times 2}{^{4}C_{2}} = \\dfrac{2}{3}$'] }
        ] }
      ],
      boxes: [
        { kind: 'trick', title: 'Quick tricks', items: ['Two dice: draw the $6 \\times 6$ grid and count', '“At least one” $= 1 - P(\\text{none})$', 'Fill the Venn regions from the middle outwards'] },
        { kind: 'mistake', title: 'Common mistakes', items: ['Adding $P(A) + P(B)$ when $A$ and $B$ overlap: subtract $P(A \\cap B)$', 'Using $\\dfrac{n(E)}{n(S)}$ for outcomes that are not equally likely', 'Mixing up “not both” $(A \\cap B)^{\\prime}$ with “neither” $A^{\\prime} \\cap B^{\\prime}$', 'Calling events exclusive because their probabilities are small'] },
        { kind: 'key', title: 'Three events (enrichment)', items: ['$P(A \\cup B \\cup C) = P(A) + P(B) + P(C) - P(A \\cap B) - P(B \\cap C) - P(C \\cap A) + P(A \\cap B \\cap C)$', 'Add the singles, subtract the pairs, add the triple'] }
      ]
    },

    tips: {
      title: 'Probability',
      tagline: 'Count the outcomes, then measure the chance.',
      about: { text: 'An <b>event</b> is a subset of the sample space $S$. Events combine like sets: “or” is $\\cup$, “and” is $\\cap$, “not” is the complement. The <b>axioms</b> say no probability is negative, $P(S) = 1$, and probabilities of mutually exclusive events add. When outcomes are equally likely, $P(E) = \\dfrac{n(E)}{n(S)}$.', fig: figNums(1) },
      example: { text: 'A card is drawn from a well-shuffled pack of 52. Find the probability of a king or a heart. $P(K) = \\dfrac{4}{52}$, $P(H) = \\dfrac{13}{52}$ and $P(K \\cap H) = \\dfrac{1}{52}$. So $P(K \\cup H) = \\dfrac{4 + 13 - 1}{52} = \\dfrac{16}{52} = \\dfrac{4}{13}$.', fig: figCards() },
      remember: ['Every probability lies between $0$ and $1$', 'Subtract the overlap once in “or”', '$P(\\text{not } A) = 1 - P(A)$'],
      tips: [
        { icon: 'layers', col: 'navy', title: 'Count the sample space first', how: 'Coins double the count, dice multiply it by six. A tree lists the outcomes in order.', fig: figTree(),
          ex: ['Three coins: $2^3 = 8$ outcomes', 'At least two heads: HHH, HHT, HTH, THH, so $\\dfrac{4}{8} = \\dfrac{1}{2}$'] },
        { icon: 'search', col: 'or', title: 'Use the $6 \\times 6$ grid', how: 'For two dice, rows are the first die and columns the second. Count the cells that fit the event.', fig: figDice(),
          ex: ['Sum $7$: six cells on a diagonal, $\\dfrac{6}{36} = \\dfrac{1}{6}$', 'A doublet: six cells on the other diagonal, also $\\dfrac{1}{6}$'] },
        { icon: 'swap', col: 'ok', title: 'Or is a union, and is an intersection', how: 'Write each event as a set, then combine. “$A$ but not $B$” keeps the part of $A$ outside $B$.', fig: figDiff(),
          ex: ['Die: $A$ prime $= \\{2, 3, 5\\}$, $B$ odd $= \\{1, 3, 5\\}$', '$A \\cup B = \\{1, 2, 3, 5\\}$, $A \\cap B = \\{3, 5\\}$, $A - B = \\{2\\}$'] },
        { icon: 'plus', col: 'teal', title: 'Subtract the overlap once', how: 'In $P(A) + P(B)$ the outcomes in both are counted twice, so take away $P(A \\cap B)$ once.', fig: figCards(),
          ex: ['King or heart: $\\dfrac{4 + 13 - 1}{52} = \\dfrac{4}{13}$', '$40\\%$ read Hindi, $25\\%$ English, $15\\%$ both: neither $= 1 - 0.50 = 0.5$'] },
        { icon: 'bolt', col: 'vio', title: 'Not is often easier', how: 'For “at least one”, find the probability of none and subtract from $1$.', fig: figComp(),
          ex: ['Two dice, at least one six: no six in $5 \\times 5 = 25$ cells', '$P = 1 - \\dfrac{25}{36} = \\dfrac{11}{36}$'] },
        { icon: 'target', col: 'amber', title: 'Fill a Venn with numbers', how: 'Put $P(A \\cap B)$ in the middle first, then the “only” parts, then the outside.', fig: figNums(),
          ex: ['$P(A) = 0.54$, $P(B) = 0.69$, $P(A \\cap B) = 0.35$', 'Only $A$: $0.19$; only $B$: $0.34$; $P(A \\cup B) = 0.88$; neither: $0.12$'] },
        { icon: 'split', col: 'navy', title: 'Exclusive is not exhaustive', how: 'Exclusive: check the intersection is empty. Exhaustive: check the union is $S$. One can hold without the other.', fig: figPart(),
          ex: ['Die: “at most 4” and “at least 3” are exhaustive but not exclusive', '“Odd” and “even” are both exclusive and exhaustive'] },
        { icon: 'check', col: 'or', title: 'Test an assignment of probabilities', how: 'Every value must lie in $[0, 1]$ and the values must add to $1$. Check both.', fig: figScale(),
          ex: ['$0.1, 0.3, 0.4, 0.2$: valid', '$0.5, 0.6, -0.1, 0$: a negative value; $0.3, 0.3, 0.3, 0.3$: total $1.2$. Both invalid'] },
        { icon: 'sigma', col: 'ok', title: 'Count selections with combinations', how: 'When objects are chosen together, count with $^{n}C_{r}$ for both the favourable cases and all cases.',
          ex: ['Two cards, both aces: $\\dfrac{^{4}C_{2}}{^{52}C_{2}} = \\dfrac{6}{1326} = \\dfrac{1}{221}$', '2 from 2 men, 2 women: no man $\\dfrac{1}{6}$, one man $\\dfrac{4}{6}$, two men $\\dfrac{1}{6}$'] }
      ],
      types: { title: 'Common question types', items: [
        { name: 'Classify events', note: 'Simple, compound, exclusive, exhaustive', fig: figPart() },
        { name: 'Probability by counting', note: 'Coins, dice, cards and committees', fig: figDice() },
        { name: 'Use the addition rule', note: 'Given some probabilities, find or, and, not, only', fig: figNums() }
      ] },
      checklist: ['Can you write the events $A \\cup B$, $A \\cap B$, $A - B$ and $A^{\\prime}$ for a die?', 'Can you tell mutually exclusive from exhaustive events?', 'Can you check whether an assignment of probabilities is valid?', 'Can you use $P(A \\cup B) = P(A) + P(B) - P(A \\cap B)$ both ways?', 'Can you find a probability with combinations for cards or committees?'],
      motto: 'Draw it, count it, then subtract the overlap.'
    },

    map: {
      title: 'Probability',
      theme: 'Count the outcomes, measure the chance',
      big: 'Events are subsets of the sample space and combine like sets. Three axioms fix how probability behaves; with equally likely outcomes it becomes a ratio of counts, and the addition and complement rules give the rest.',
      hub: { name: 'Probability of an event', fig: figNums(1), f: ['$P(E) = \\dfrac{n(E)}{n(S)}$', '$P(A \\cup B) = P(A) + P(B) - P(A \\cap B)$', '$P(A^{\\prime}) = 1 - P(A)$'] },
      nodes: [
        { name: 'Sample space', fig: figTree(), key: '$n(S) = 2^n$ or $6^n$', note: 'All outcomes (recap).' },
        { name: 'Events', fig: figDice(), key: '$E \\subseteq S$', note: 'Impossible, sure, simple, compound.' },
        { name: 'Algebra of events', fig: figUnion(), key: '$\\cup$, $\\cap$, $^{\\prime}$, $-$', note: 'Or, and, not, but not.' },
        { name: 'Exclusive and exhaustive', fig: figPart(), key: '$A \\cap B = \\phi$; $\\bigcup E_i = S$', note: 'No overlaps; no gaps.' },
        { name: 'Axioms', fig: figScale(), key: '$P(E) \\ge 0$, $P(S) = 1$', note: 'Exclusive events add.' },
        { name: 'Equally likely outcomes', fig: figCards(), key: '$\\dfrac{n(E)}{n(S)}$', note: 'Coins, dice, cards.' },
        { name: 'Addition rule', key: '$P(A) + P(B) - P(A \\cap B)$', note: 'Overlap subtracted once.' },
        { name: 'Complement rule', key: '$1 - P(A)$', note: 'Best for “at least one”.' }
      ],
      links: [[0, 1, 'subsets are'], [1, 2, 'combine by'], [2, 3, 'special cases'], [4, 5, 'with equal chances give'], [4, 6, 'lead to'], [3, 6, 'exclusive: no overlap in'], [6, 7, 'with $B = A^{\\prime}$ gives']],
      flow: { title: 'How to solve a probability question', steps: ['Describe the sample space and count $n(S)$', 'Write the event as a set, or with $\\cup$, $\\cap$, $^{\\prime}$', 'Count $n(E)$, or use the rules', 'Check the answer lies between $0$ and $1$'] },
      numbers: [['$36$', 'outcomes for two dice'], ['$8$', 'outcomes for three coins'], ['$52$', 'cards: 4 suits of 13'], ['$\\dfrac{1}{6}$', 'chance of a sum of 7 with two dice']],
      connect: { before: ['Class 10: classical probability', 'Class 11: sets, permutations and combinations'], after: ['Class 12: conditional probability, independent events and Bayes theorem'] }
    }
  };
})();
