/* Maths Studio (Class 11), Chapter 6 Permutations and Combinations: Quick sheet, Tips and tricks and Infographic
   (drawn by static/js/studio_extras.js with the figure kit static/js/studio_figs.js; shapes in tools/studio_extras/check.js). */
(function () {
  var F = window.SX_FIG, C = F.C;
  function T(x, y, t, o) { return F.lab(x, y, t, Object.assign({ s: 11, c: C.navy, b: 1 }, o || {})); }

  // a row of boxes for the places, each with its number of choices, joined by × signs: vals, o.caps (short captions under the boxes),
  // o.hi (indices drawn in orange: the restricted places), o.res (the product after =), o.cap (a caption line), o.bw, o.gap
  function slots(vals, o) {
    o = o || {}; var bw0 = o.bw || 30, gap = o.gap || 18, n = vals.length, bws = [], i, tw = 0, s = '';
    for (i = 0; i < n; i++) { bws.push(Math.max(bw0, String(vals[i]).length * 7 + 10)); tw += bws[i]; }
    tw += (n - 1) * gap; var rw = o.res ? String(o.res).length * 8 + 26 : 0, w = o.w || Math.max(150, tw + rw + 20), x = (w - tw - rw) / 2, y = 14, bh = bw0;
    for (i = 0; i < n; i++) {
      var hi = (o.hi || []).indexOf(i) >= 0, v = String(vals[i]);
      s += F.rect(x, y, bws[i], bh, { r: 4, fill: hi ? C.or2 : C.f1, c: hi ? C.or : C.navy, w: 1.5 }) + F.lab(x + bws[i] / 2, y + bh / 2 + 0.5, v, { s: v.length > 2 ? 11 : 13, b: 1, c: hi ? C.or : C.navy });
      if (o.caps) s += F.lab(x + bws[i] / 2, y + bh + 11, o.caps[i], { s: 9.5, c: C.mut });
      x += bws[i];
      if (i < n - 1) { s += F.lab(x + gap / 2, y + bh / 2, '×', { s: 12, c: C.mut, b: 1 }); x += gap; }
    }
    if (o.res) s += F.lab(x + 8, y + bh / 2, '= ' + o.res, { s: 13, b: 1, c: C.or, a: 'start' });
    var h = y + bh + (o.caps ? 22 : 8) + (o.cap ? 14 : 0);
    if (o.cap) s += T(w / 2, h - 9, o.cap, { s: 10, b: 0, c: C.ink });
    return F.svg(w, h, s, o.label);
  }
  // letter tiles: letters, o.cols (colour per letter), o.block [i, j] (tiles i to j glued in an orange block), o.cap, o.tw tile width
  function tiles(letters, o) {
    o = o || {}; var tw = o.tw || 17, g = o.g || 3, n = letters.length, W = n * tw + (n - 1) * g, w = o.w || Math.max(150, W + 20), x0 = (w - W) / 2, y = 12, s = '', i;
    if (o.block) { var bx = x0 + o.block[0] * (tw + g) - 3, bx2 = x0 + o.block[1] * (tw + g) + tw + 3; s += F.rect(bx, y - 4, bx2 - bx, tw + 8, { r: 5, fill: C.or2, c: C.or, w: 1.5 }); }
    for (i = 0; i < n; i++) {
      var c = (o.cols && o.cols[letters[i]]) || C.navy, x = x0 + i * (tw + g);
      s += F.rect(x, y, tw, tw, { r: 3, fill: '#ffffff', c: c, w: 1.3 }) + F.lab(x + tw / 2, y + tw / 2 + 0.5, letters[i], { s: 11, b: 1, c: c });
    }
    var h = y + tw + 8 + (o.cap ? 16 : 0) + (o.cap2 ? 14 : 0);
    if (o.cap) s += T(w / 2, y + tw + 16, o.cap, { s: 10, b: 0, c: C.ink });
    if (o.cap2) s += T(w / 2, y + tw + 30, o.cap2, { s: 10.5, c: C.or });
    return F.svg(w, h, s, o.label);
  }

  // ---- figures (each a function, so every place gets its own copy)
  function figFPC() { return slots([9, 9, 8], { caps: ['H', 'T', 'U'], hi: [0], res: '648', cap: 'hundreds place first: no 0 in front', label: 'three boxes for a 3-digit number with distinct digits: 9 choices for the hundreds place (no zero), then 9, then 8, giving 648' }); }
  function figFact() { return slots([5, 4, 3, 2, 1], { bw: 22, gap: 12, res: '120', cap: '5! is a countdown', label: '5 factorial is 5 times 4 times 3 times 2 times 1, which is 120' }); }
  function figPerm() { return slots(['n', 'n−1', '…', 'n−r+1'], { gap: 14, cap: 'r boxes, one choice fewer each time', label: 'r places filled from n different objects: n, then n minus 1, down to n minus r plus 1 choices' }); }
  function figRep() { return slots(['n', 'n', 'n', 'n'], { caps: ['1st', '2nd', '3rd', '4th'], res: 'n⁴', cap: 'repetition allowed: every box has n', label: 'with repetition allowed every place has all n choices, so 4 places give n to the power 4' }); }
  function figMiss() {
    return tiles('MISSISSIPPI'.split(''), { cols: { M: C.navy, I: C.or, S: C.ok, P: C.vio }, cap: 'M 1, I 4, S 4, P 2', cap2: '11! ÷ (4! 4! 2!) = 34650', label: 'the 11 letters of MISSISSIPPI coloured by letter: M once, I four times, S four times, P twice' });
  }
  function figBlock() {
    return tiles(['A', 'U', 'E', 'D', 'G', 'H', 'T', 'R'], { tw: 18, g: 5, block: [0, 2], cols: { A: C.or, U: C.or, E: C.or }, cap: 'block + 5 letters = 6 units', cap2: '6! × 3! = 4320', label: 'DAUGHTER with the vowels A, U, E glued into one block: 6 units to arrange, then 3 factorial orders inside the block' });
  }
  function figGap(cap) {
    var s = '', i, x0 = 22, step = 30;
    for (i = 0; i < 5; i++) s += F.circ(x0 + 15 + i * step, 34, 10, { fill: C.f1 }) + F.lab(x0 + 15 + i * step, 34.5, 'B', { s: 11, b: 1 });
    for (i = 0; i <= 5; i++) s += F.rect(x0 + i * step - 5, 52, 10, 10, { r: 2, fill: C.or2, c: C.or, w: 1.2 });
    s += F.arrow(x0 + 0 * step, 12, x0 + 0 * step, 48, { c: C.or, w: 1.2, h: 5 }) + F.arrow(x0 + 2 * step, 12, x0 + 2 * step, 48, { c: C.or, w: 1.2, h: 5 }) + F.arrow(x0 + 5 * step, 12, x0 + 5 * step, 48, { c: C.or, w: 1.2, h: 5 });
    s += T(100, 76, cap || '5 boys make 6 gaps: 5! × ⁶P₃', { s: 10, b: 0, c: C.ink });
    return F.svg(200, 86, s, '5 boys seated in a row leave 6 gaps, between them and at the two ends; the 3 girls go into 3 different gaps, so no two girls sit together');
  }
  function figChoose(big) {
    var s = '', i, L = ['A', 'B', 'C', 'D', 'E'], on = [0, 2, 3], w = big ? 210 : 190, x0 = w / 2 - 64;
    for (i = 0; i < 5; i++) { var hit = on.indexOf(i) >= 0; s += F.circ(x0 + i * 32, 30, 11, { fill: hit ? C.or2 : '#ffffff', c: hit ? C.or : C.f3, w: 1.5 }) + F.lab(x0 + i * 32, 30.5, L[i], { s: 11, b: 1, c: hit ? C.or : C.mut }); }
    s += T(w / 2, 58, 'ACD, ADC, CAD, CDA, DAC, DCA', { s: 10, b: 0, c: C.ink }) + T(w / 2, 74, '3! = 6 orders, but 1 selection', { s: 10.5, c: C.or });
    return F.svg(w, 84, s, 'choosing 3 of the 5 letters A to E: the selection A, C, D can be arranged in 3 factorial = 6 orders, but it is one combination');
  }
  function figLeave() {
    var s = '', i;
    for (i = 0; i < 5; i++) { var hit = i < 2; s += F.circ(36 + i * 30, 28, 10, { fill: hit ? C.or2 : C.f1, c: hit ? C.or : C.navy, w: 1.5 }); }
    s += F.path('M24 44 Q51 54 78 44', { c: C.or, w: 1.3 }) + F.path('M84 44 Q126 56 168 44', { c: C.navy, w: 1.3 }) +
      T(51, 64, 'take 2', { s: 10, c: C.or }) + T(126, 64, 'leave 3', { s: 10 }) + T(100, 82, '⁵C₂ = ⁵C₃ = 10', { s: 10.5, c: C.ink });
    return F.svg(200, 92, s, 'each way of taking 2 of 5 objects is also a way of leaving 3, so 5 C 2 equals 5 C 3, both 10');
  }
  function figPascal(rows) {
    rows = rows || 6; var s = '', n, k, cx = 100, dx = 23, dy = 17, y0 = 14, hit = { '4,1': 1, '4,2': 1, '5,2': 2 };
    function v(n, k) { var r = 1, i; for (i = 1; i <= k; i++) r = r * (n - k + i) / i; return Math.round(r); }
    for (n = 0; n < rows; n++) for (k = 0; k <= n; k++) {
      var x = cx + (k - n / 2) * dx, y = y0 + n * dy, h = hit[n + ',' + k];
      if (h) s += F.circ(x, y, 9, { fill: h === 2 ? C.or2 : C.f1, c: h === 2 ? C.or : C.navy, w: 1.2 });
      s += F.lab(x, y + 0.5, String(v(n, k)), { s: 10.5, b: h ? 1 : 0, c: h === 2 ? C.or : h ? C.navy : C.ink });
    }
    var yb = y0 + (rows - 1) * dy;
    s += F.lab(cx, yb + 18, '4 + 6 = 10: ⁴C₁ + ⁴C₂ = ⁵C₂', { s: 10, c: C.or, b: 1 });
    return F.svg(200, yb + 28, s, 'Pascal triangle rows 0 to 5: each entry is the sum of the two above it, for example 4 plus 6 gives 10');
  }
  function figHex() {
    var s = '', P = [], i, j, cx = 64, cy = 50, r = 38;
    for (i = 0; i < 6; i++) { var a = Math.PI / 6 + i * Math.PI / 3; P.push([cx + r * Math.cos(a), cy + r * Math.sin(a)]); }
    for (i = 0; i < 6; i++) for (j = i + 2; j < 6; j++) if (!(i === 0 && j === 5)) s += F.line(P[i][0], P[i][1], P[j][0], P[j][1], { c: C.or, w: 1.1, dash: 1 });
    s += F.poly(P, { fill: 'none', c: C.navy, w: 1.6 });
    P.forEach(function (p) { s += F.dot(p[0], p[1], C.navy, 3); });
    s += T(150, 30, '⁶C₂ = 15 lines', { s: 10 }) + T(150, 48, '6 are sides', { s: 10, b: 0, c: C.ink }) + T(150, 66, '9 diagonals', { s: 10, c: C.or });
    return F.svg(200, 100, s, 'a hexagon: any 2 of its 6 vertices give a segment, 15 in all; 6 are sides and the other 9, shown dashed, are diagonals');
  }
  function figCases() {
    var s = F.grid(10, 8, [52, 64, 50], 18, [['case', 'ways', 'count'], ['3G 2B', '⁴C₃ × ⁷C₂', '84'], ['4G 1B', '⁴C₄ × ⁷C₁', '7'], ['add', '', '91']], { s: 10 });
    return F.svg(190, 96, s + T(95, 88, 'multiply in a row, add the rows', { s: 10, b: 0, c: C.ink }), 'a case table for a team of 5 with at least 3 of 4 girls and 7 boys: 3 girls 2 boys gives 84, 4 girls 1 boy gives 7, total 91');
  }
  function figRound() {
    var s = F.circ(70, 52, 26, { fill: C.f1 }), i;
    for (i = 0; i < 6; i++) { var a = -Math.PI / 2 + i * Math.PI / 3, x = 70 + 40 * Math.cos(a), y = 52 + 40 * Math.sin(a); s += F.circ(x, y, 8, { fill: i === 0 ? C.or2 : '#ffffff', c: i === 0 ? C.or : C.navy, w: 1.4 }); }
    s += T(150, 34, 'fix one seat', { s: 10, c: C.or }) + T(150, 54, 'arrange 5: 5!', { s: 10 }) + T(150, 72, '= 120 ways', { s: 10, b: 0, c: C.ink });
    return F.svg(200, 104, s, 'six people round a table: fix one person to remove rotations, then arrange the other five in 5 factorial = 120 ways');
  }
  function figTree() {
    var s = '', i, j, ys = [26, 62], cols = [C.navy, C.or];
    s += F.dot(20, 44, C.navy, 3.5);
    for (i = 0; i < 2; i++) {
      s += F.line(20, 44, 70, ys[i], { c: cols[i], w: 1.4 }) + F.dot(70, ys[i], cols[i], 3);
      for (j = 0; j < 3; j++) { var y = ys[i] - 12 + j * 12; s += F.line(70, ys[i], 120, y, { c: C.mut, w: 1.1 }) + F.dot(120, y, C.mut, 2.4); }
    }
    s += T(45, 12, '2 ways', { s: 10, c: C.ink, b: 0 }) + T(96, 86, '3 ways each', { s: 10, c: C.ink, b: 0 }) + T(166, 44, '2 × 3 = 6', { s: 11, c: C.or });
    return F.svg(200, 96, s, 'a tree: 2 ways for the first job, each followed by 3 ways for the second, gives 2 times 3 = 6 outcomes');
  }
  function figVowCons() {
    return slots(['⁵C₂', '⁶C₂', '4!'], { bw: 34, caps: ['vowels', 'consonants', 'arrange'], gap: 22, res: '3600', cap: 'select first, arrange last', label: 'choose 2 of 5 vowels and 2 of 6 consonants, then arrange the 4 letters: 10 times 15 times 24 = 3600 words' });
  }
  function figBoth() {
    var s = F.rect(10, 12, 84, 50, { r: 8, fill: C.f1, c: C.navy, w: 1.4 }) + F.rect(106, 12, 84, 50, { r: 8, fill: C.or2, c: C.or, w: 1.4 });
    s += T(52, 28, 'order matters') + T(52, 46, 'ⁿPᵣ', { s: 13 }) + T(148, 28, 'order ignored', { c: C.or }) + T(148, 46, 'ⁿCᵣ', { s: 13, c: C.or });
    s += T(100, 78, 'ⁿPᵣ = r! × ⁿCᵣ', { s: 11, c: C.ink });
    return F.svg(200, 88, s, 'two boxes: arrangements, where order matters, use n P r; selections, where order is ignored, use n C r; the link is n P r = r factorial times n C r');
  }

  window.SX = {
    studio: 'maths11', id: 'ch6',

    sheet: {
      title: 'Permutations and Combinations',
      sub: 'Counting without listing: the fundamental principle, arrangements and selections, on one page.',
      parts: [
        { name: 'Counting and arranging', panels: [
          { name: 'Fundamental principle', fig: figFPC(), f: ['$m \\times n$ ways: one job, and then another', '$m + n$ ways: one job or the other, never both'],
            pts: ['Draw one box per place, fill the restricted box first, then multiply', 'Example: 3-digit numbers with distinct digits from 0 to 9: $9 \\times 9 \\times 8 = 648$'] },
          { name: 'Factorial', fig: figFact(), f: ['$n! = n(n-1)(n-2)\\cdots 2 \\cdot 1$', '$0! = 1$, $\\;n! = n \\cdot (n-1)!$'],
            pts: ['Simplify by cancelling: $\\dfrac{8!}{6!\\,2!} = \\dfrac{8 \\times 7}{2} = 28$', '$(2n)!$ is not $2 \\cdot n!$'] },
          { name: 'Permutations of distinct objects', fig: figPerm(), f: ['$^nP_r = \\dfrac{n!}{(n-r)!}$, $\\;0 \\le r \\le n$', '$^nP_n = n!$, $\\;{}^nP_0 = 1$'],
            pts: ['Order matters and nothing repeats', '$^9P_4 = 9 \\times 8 \\times 7 \\times 6 = 3024$'] },
          { name: 'Repetition allowed', fig: figRep(), f: ['$n^r$ arrangements of $r$ places'],
            pts: ['Here $r$ may be larger than $n$', '3-digit even numbers from 1 to 6, repeats allowed: $6 \\times 6 \\times 3 = 108$'] },
          { name: 'Objects not all different', fig: figMiss(), f: ['$\\dfrac{n!}{p_1!\\,p_2!\\cdots p_k!}$'],
            pts: ['Write the letter census first; letters that appear once give $1! = 1$', 'Fix a letter in a place: arrange the rest with its count reduced by 1'] },
          { name: 'Together, apart, gaps', fig: figBlock(), f: ['$k$ together: $(n-k+1)!\\,k!$', 'not all together: $n! - (n-k+1)!\\,k!$', 'no two together: $m! \\times {}^{m+1}P_k$'],
            pts: ['DAUGHTER, vowels not all together: $40320 - 4320 = 36000$', '5 boys and 3 girls, no two girls together: $5! \\times {}^6P_3 = 14400$'] }
        ] },
        { name: 'Selecting', panels: [
          { name: 'Combinations', fig: figChoose(), f: ['$^nC_r = \\dfrac{n!}{r!\\,(n-r)!}$', '$^nP_r = r! \\times {}^nC_r$'],
            pts: ['Order does not matter: teams, committees, hands of cards', 'Each selection of $r$ can be arranged in $r!$ ways'] },
          { name: 'Take or leave', fig: figLeave(), f: ['$^nC_r = {}^nC_{n-r}$', '$^nC_a = {}^nC_b \\Rightarrow a = b$ or $a + b = n$', '$^nC_0 = {}^nC_n = 1$'],
            pts: ['Make $r$ small first: $^{12}C_{10} = {}^{12}C_2 = 66$', '$^nC_8 = {}^nC_2$ gives $n = 10$'] },
          { name: 'Pascal’s rule', fig: figPascal(), f: ['$^nC_r + {}^nC_{r-1} = {}^{n+1}C_r$'],
            pts: ['A selection from $n + 1$ objects either leaves out one chosen object or includes it', '$^{10}C_4 + {}^{10}C_3 = 210 + 120 = 330 = {}^{11}C_4$'] },
          { name: 'Points, lines, diagonals', fig: figHex(), f: ['lines: $^nC_2$, $\\;$triangles: $^nC_3$', 'diagonals of an $n$-gon: $^nC_2 - n$'],
            pts: ['Needs no three points collinear', 'Decagon: $45 - 10 = 35$ diagonals'] },
          { name: 'Selections with cases', fig: figCases(), f: ['$^aC_i \\times {}^bC_{k-i}$ for each case', 'at least one $=$ total $-$ none'],
            pts: ['Inside a case multiply; across cases add', 'Exactly one ace in 5 cards: $^4C_1 \\times {}^{48}C_4 = 778320$'] },
          { name: 'Select, then arrange', fig: figVowCons(), f: ['$^mC_p \\times {}^nC_q \\times (p+q)!$'],
            pts: ['Words of 4 different letters, 2 of 5 vowels and 2 of 6 consonants: $10 \\times 15 \\times 24 = 3600$', 'Arrange only when the final answer is ordered'] }
        ] }
      ],
      boxes: [
        { kind: 'trick', title: 'Quick tricks', items: ['First ask: does order matter? Yes: $^nP_r$ or boxes. No: $^nC_r$', 'Glue for together, gaps for apart; $m$ people make $m + 1$ gaps', 'Use the complement for “at least one” and “not all together”'] },
        { kind: 'mistake', title: 'Common mistakes', items: ['Forgetting that a number cannot start with 0', 'Using $^nP_r$ for a committee: each committee is counted $r!$ times', 'Missing the $k!$ arrangements inside a block', 'Using the complement for “no two together”: it removes only the all-together cases', 'Keeping a root of a “find $n$” equation that is negative or makes $r \\gt n$'] },
        { kind: 'key', title: 'For JEE (enrichment)', items: ['$n$ different objects in a circle: $(n-1)!$; a necklace or garland: $\\dfrac{(n-1)!}{2}$', '$n$ identical objects among $r$ people: $^{n+r-1}C_{r-1}$; at least one each: $^{n-1}C_{r-1}$', 'Divisors of $p^a q^b r^c$: $(a+1)(b+1)(c+1)$; $\\;360 = 2^3 \\cdot 3^2 \\cdot 5$ has 24'] }
      ]
    },

    tips: {
      title: 'Permutations and Combinations',
      tagline: 'Boxes first, formulas second. Ask whether order matters.',
      about: { text: 'This chapter counts the ways something can happen without writing them all out. The <b>fundamental principle</b> multiplies the choices for jobs done one after another. A <b>permutation</b> is an arrangement, where order matters. A <b>combination</b> is a selection, where it does not. The link is $^nP_r = r! \\times {}^nC_r$.', fig: figBoth() },
      example: { text: 'Arrange the letters of DAUGHTER so that the vowels A, U, E are together. Glue them into one block: the block and D, G, H, T, R make 6 units, arranged in $6! = 720$ ways. The vowels inside the block can be arranged in $3! = 6$ ways. Answer: $720 \\times 6 = 4320$. With the vowels not all together: $8! - 4320 = 40320 - 4320 = 36000$.', fig: figBlock() },
      remember: ['“And” multiplies, “or” adds', '$^nP_r = \\dfrac{n!}{(n-r)!}$ and $^nC_r = \\dfrac{n!}{r!\\,(n-r)!}$', 'Repeated letters: divide by the factorial of each repeat count'],
      tips: [
        { icon: 'layers', col: 'navy', title: 'Draw the boxes', how: 'One box for each place. Write the number of choices in each box, starting with the restricted box, and multiply.', fig: figFPC(),
          ex: ['3-digit numbers with distinct digits from $0, 1, \\dots, 9$', 'Hundreds: 9 (not 0), tens: 9, units: 8. $9 \\times 9 \\times 8 = 648$'] },
        { icon: 'split', col: 'or', title: 'And multiplies, or adds', how: 'Jobs done one after another multiply. Separate cases that cannot happen together add.', fig: figTree(),
          ex: ['Numbers of 1 or 2 different digits from 1 to 5', '$5 + 5 \\times 4 = 5 + 20 = 25$'] },
        { icon: 'search', col: 'ok', title: 'Census, then divide', how: 'Count how often each letter appears. Start from $n!$ and divide by the factorial of each count.', fig: figMiss(),
          ex: ['MISSISSIPPI: M 1, I 4, S 4, P 2', '$\\dfrac{11!}{4!\\,4!\\,2!} = \\dfrac{39916800}{1152} = 34650$'] },
        { icon: 'target', col: 'teal', title: 'Glue for together', how: 'Tie the objects that must be together into one block. Arrange the block with the rest, then multiply by the arrangements inside the block.', fig: figBlock(),
          ex: ['DAUGHTER, vowels together: $6! \\times 3! = 4320$', 'If the block holds alike objects (AAAA in ALLAHABAD) the inside count is 1'] },
        { icon: 'ruler', col: 'vio', title: 'Gaps for apart', how: 'For “no two together”, seat the others first. $m$ people in a row leave $m + 1$ gaps, ends included. Put the restricted objects in different gaps.', fig: figGap(),
          ex: ['5 boys, 3 girls, no two girls together', '$5! \\times {}^6P_3 = 120 \\times 120 = 14400$'] },
        { icon: 'swap', col: 'amber', title: 'Take or leave', how: 'Choosing $r$ to take is choosing $n - r$ to leave. Use it to keep $r$ small and to solve $^nC_a = {}^nC_b$.', fig: figLeave(),
          ex: ['$^{12}C_{10} = {}^{12}C_2 = \\dfrac{12 \\times 11}{2} = 66$', '$^nC_8 = {}^nC_2$ and $8 \\ne 2$, so $n = 8 + 2 = 10$'] },
        { icon: 'check', col: 'navy', title: 'Make a case table', how: 'For “at least” or “exactly”, list the splits between the groups. Multiply along a row, add down the rows.', fig: figCases(),
          ex: ['Team of 5 from 4 girls and 7 boys, at least 3 girls', '$4 \\times 21 + 1 \\times 7 = 84 + 7 = 91$'] },
        { icon: 'loop', col: 'or', title: 'At least one: total minus none', how: 'The complement is usually one subtraction instead of many cases.', fig: figChoose(),
          ex: ['5 people from 7 men and 4 women, at least one woman', '$^{11}C_5 - {}^7C_5 = 462 - 21 = 441$'] },
        { icon: 'compass', col: 'teal', title: 'Round tables (JEE)', how: 'A circle has no first seat. Fix one person and arrange the rest: $(n-1)!$. Halve it only for a necklace or garland. Enrichment, not in the NCERT chapter.', fig: figRound(),
          ex: ['6 people round a table: $5! = 120$', '7 different beads on a necklace: $\\dfrac{6!}{2} = 360$'] }
      ],
      types: { title: 'Common question types', items: [
        { name: 'Numbers and codes', note: 'Boxes, restricted place first', fig: figRep() },
        { name: 'Words from a word', note: 'Letter census, then conditions', fig: figMiss() },
        { name: 'Committees and cards', note: 'Case table or complement', fig: figCases() },
        { name: 'Find $n$ or $r$', note: 'Cancel factorials; reject bad roots', fig: figFact() }
      ] },
      checklist: ['Can you state the fundamental principle with an example?', 'Can you derive $^nP_r$ by filling $r$ places, and $^nC_r$ from $^nP_r = r!\\,{}^nC_r$?', 'Can you count words from MISSISSIPPI or INDEPENDENCE?', 'Can you use the block and the gap methods correctly?', 'Can you solve a committee question with “at least” by cases and by the complement?', 'Can you find $n$ from $^nC_a = {}^nC_b$?'],
      motto: 'Order matters: arrange. Order does not: choose.'
    },

    map: {
      title: 'Permutations and Combinations',
      theme: 'Count without listing',
      big: 'Every count here grows from one rule: choices made one after another multiply. Filling places gives permutations; ignoring the order of what was chosen gives combinations, and $^nP_r = r! \\times {}^nC_r$ ties them together.',
      hub: { name: 'Fundamental principle', fig: slots(['m₁', 'm₂', 'm₃', '…'], { caps: ['job 1', 'job 2', 'job 3', ''], w: 220, cap: 'one job after another: multiply', label: 'the fundamental principle: jobs done one after another, with m1, m2, m3 choices, give their product' }),
        f: ['$m_1 \\times m_2 \\times \\cdots \\times m_k$', 'alternatives add: $m + n$', '$^nP_r = r! \\times {}^nC_r$'] },
      nodes: [
        { name: 'Factorial', fig: figFact(), key: '$n! = n \\cdot (n-1)!$, $\\;0! = 1$', note: 'Cancel, never multiply out.' },
        { name: 'Permutations', fig: figPerm(), key: '$^nP_r = \\dfrac{n!}{(n-r)!}$', note: 'Order matters; $n^r$ if repeats are allowed.' },
        { name: 'Alike objects', fig: figMiss(), key: '$\\dfrac{n!}{p_1!\\,p_2!\\cdots}$', note: 'Divide out swaps of equal letters.' },
        { name: 'Conditions', fig: figGap('gaps for apart'), key: 'block, complement, gaps', note: 'Together, not together, no two together.' },
        { name: 'Combinations', fig: figChoose(1), key: '$^nC_r = \\dfrac{n!}{r!\\,(n-r)!}$', note: 'Order ignored.' },
        { name: 'Identities', key: '$^nC_r = {}^nC_{n-r}$, Pascal’s rule', note: 'Take or leave; leave out or include.' },
        { name: 'Selections with cases', fig: figCases(), key: 'multiply in a case, add the cases', note: 'Or total minus the unwanted.' },
        { name: 'Select, then arrange', key: '$^mC_p \\times {}^nC_q \\times (p+q)!$', note: 'Words from chosen letters.' }
      ],
      links: [[0, 1, 'counts down in'], [1, 2, 'divide for repeats'], [1, 3, 'with conditions'], [1, 4, 'divide by $r!$'], [4, 5, 'obeys'], [4, 6, 'build'], [6, 7, 'then order']],
      flow: { title: 'How to attack a counting question', steps: ['Ask: does order matter?', 'Ask: are the objects different or alike, and may they repeat?', 'Read the conditions: restricted places, together, apart, at least', 'Draw boxes or a case table', 'Multiply within a case, add the cases, then check the size makes sense'] },
      numbers: [['$5040$', '4-letter codes from 10 letters, no repeats'], ['$34650$', 'arrangements of MISSISSIPPI'], ['$14400$', '5 boys and 3 girls in a row, no two girls together'], ['$35$', 'diagonals of a decagon'], ['$91$', 'teams of 5 with at least 3 of 4 girls and 7 boys']],
      connect: { before: ['Chapter 1: sets and subsets', 'Class 10: probability by counting outcomes'], after: ['Chapter 7: ${}^nC_r$ are the binomial coefficients', 'Chapter 14: probability of events'] }
    }
  };
})();
