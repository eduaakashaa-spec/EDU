/* Maths Studio (Class 11), Chapter 1 Sets: Quick sheet, Tips and tricks and Infographic
   (drawn by static/js/studio_extras.js with the figure kit static/js/studio_figs.js; shapes in tools/studio_extras/check.js). */
(function () {
  var F = window.SX_FIG, C = F.C, SH = 'rgba(255,107,10,.30)';
  function T(x, y, t, o) { return F.lab(x, y, t, Object.assign({ s: 11, c: C.navy, b: 1 }, o || {})); }
  function n1(v) { return Math.round(v * 10) / 10; }

  // venn(o): universal rectangle U with two overlapping circles A and B.
  // o.shade: regions to shade, from 'a' (A only), 'ab' (A and B), 'b' (B only), 'out' (outside both);
  // o.items: { a, ab, b, out } text (or a list of lines) written in each region; o.cap a caption under the box.
  function venn(o) {
    var w = o.w || 190, capH = o.cap ? 18 : 0, h = o.h || 124, x0 = 8, y0 = 8, rw = w - 16, rh = h - 16 - capH;
    var r = o.r || Math.min(rh * 0.37, rw * 0.22), d = r * (o.dk || 0.68), cx = x0 + rw / 2, cy = y0 + rh / 2 + 3, ax = cx - d, bx = cx + d;
    var hh = Math.sqrt(r * r - d * d), Tp = n1(cx) + ' ' + n1(cy - hh), Bp = n1(cx) + ' ' + n1(cy + hh), R = n1(r) + ' ' + n1(r);
    var reg = {
      ab: 'M' + Tp + ' A' + R + ' 0 0 1 ' + Bp + ' A' + R + ' 0 0 1 ' + Tp + ' Z',
      a: 'M' + Tp + ' A' + R + ' 0 1 0 ' + Bp + ' A' + R + ' 0 0 1 ' + Tp + ' Z',
      b: 'M' + Tp + ' A' + R + ' 0 1 1 ' + Bp + ' A' + R + ' 0 0 0 ' + Tp + ' Z',
      out: 'M' + x0 + ' ' + y0 + ' h' + rw + ' v' + rh + ' h' + (-rw) + ' Z M' + Tp + ' A' + R + ' 0 1 0 ' + Bp + ' A' + R + ' 0 1 0 ' + Tp + ' Z'
    };
    var s = F.rect(x0, y0, rw, rh, { fill: '#ffffff', c: C.ink, w: 1.3 });
    (o.shade || []).forEach(function (k) { s += '<path d="' + reg[k] + '" fill="' + SH + '" fill-rule="evenodd" stroke="none"/>'; });
    s += F.circ(ax, cy, r, { c: C.navy, w: 1.7 }) + F.circ(bx, cy, r, { c: C.navy, w: 1.7 });
    s += T(x0 + 5, y0 + 9, 'U', { a: 'start', c: C.ink, s: 10.5 });
    s += T(ax - r * 0.95, cy - r * 0.93, o.la || 'A', { s: 12 }) + T(bx + r * 0.95, cy - r * 0.93, o.lb || 'B', { s: 12 });
    var it = o.items || {}, pos = { a: [cx - (d + r) / 2, cy], ab: [cx, cy], b: [cx + (d + r) / 2, cy], out: [x0 + rw - 14, y0 + rh - 10] };
    Object.keys(it).forEach(function (k) {
      var L = [].concat(it[k]), p = pos[k];
      L.forEach(function (t, i) { s += F.lab(p[0], p[1] + (i - (L.length - 1) / 2) * 12, t, { s: o.fs || 10.5, b: 1, c: k === 'out' ? C.mut : C.ink, a: k === 'out' ? 'end' : 'middle' }); });
    });
    if (o.cap) s += T(w / 2, h - 10, o.cap, { s: 10.5, c: o.capc || C.or });
    return F.svg(w, h, s, o.label);
  }
  // a number line from o.a to o.b with ticks o.t (values), segments o.seg = [[x1, x2]], end points o.pts = [[x, open]]
  function nline(o) {
    var w = o.w || 190, h = o.h || 62, m = 16, y = o.y || 28, a = o.a, b = o.b, X = function (v) { return m + (v - a) / (b - a) * (w - 2 * m); }, s = '';
    s += F.arrow(X(a) + 6, y, 6, y, { c: C.mut, w: 1.2, h: 6 }) + F.arrow(X(b) - 6, y, w - 6, y, { c: C.mut, w: 1.2, h: 6 }) + F.line(X(a) + 6, y, X(b) - 6, y, { c: C.mut, w: 1.2 });
    (o.t || []).forEach(function (v) { s += F.line(X(v), y - 4, X(v), y + 4, { c: C.mut, w: 1 }) + F.lab(X(v), y + 14, String(v).replace('-', '−'), { s: 10, c: C.mut }); });
    (o.seg || []).forEach(function (g) { s += F.line(X(g[0]), y, X(g[1]), y, { c: C.or, w: 4 }); });
    (o.pts || []).forEach(function (p) { s += p[1] ? F.circ(X(p[0]), y, 4.2, { fill: '#ffffff', c: C.or, w: 1.8 }) : F.dot(X(p[0]), y, C.or, 4.6); });
    (o.dots || []).forEach(function (v) { s += F.dot(X(v), y, C.navy, 3.6); });
    if (o.cap) s += T(w / 2, h - 8, o.cap, { s: 10.5, c: o.capc || C.or });
    return F.svg(w, h, s, o.label);
  }

  // ---- figures (each a function, so every place gets its own copy)
  function figRoster() {
    var s = F.ell(48, 52, 38, 34, C.f1, C.navy) + T(48, 10, 'V', { s: 12 });
    [['a', 34, 38], ['e', 62, 36], ['i', 30, 64], ['o', 54, 60], ['u', 70, 72]].forEach(function (e) { s += F.lab(e[1], e[2], e[0], { s: 13, b: 1, it: 1, c: C.navy }); });
    s += T(140, 34, '{a, e, i, o, u}', { s: 10.5, c: C.ink, b: 0 }) + T(140, 48, 'roster', { s: 10, c: C.or }) + T(140, 68, '{x : x is a vowel}', { s: 10, c: C.ink, b: 0 }) + T(140, 82, 'set-builder', { s: 10, c: C.or });
    return F.svg(196, 104, s, 'the set of vowels drawn as an oval holding a, e, i, o, u, with its roster form and its set-builder form');
  }
  function figEmpty() {
    var s = '';
    [[34, 'φ', 'empty', 'n = 0', '#ffffff'], [100, '1, 2, 3', 'finite', 'n = 3', C.f1], [166, 'ℕ', 'infinite', 'never ends', C.f1]].forEach(function (e, i) {
      s += F.ell(e[0], 40, i === 1 ? 30 : 24, 22, e[4], C.navy) + T(e[0], 40, e[1], { s: i === 0 ? 15 : i === 2 ? 13 : 10.5, c: i === 0 ? C.or : i === 2 ? C.navy : C.ink });
      s += T(e[0], 76, e[2], { s: 10.5, c: C.navy }) + T(e[0], 89, e[3], { s: 10, c: C.ink, b: 0 });
    });
    return F.svg(196, 98, s, 'three sets: the empty set with no element, a finite set with 3 elements, and the infinite set of natural numbers');
  }
  function figSubset() {
    var s = F.rect(8, 8, 174, 92, { fill: '#ffffff', c: C.ink, w: 1.3 }) + T(13, 17, 'U', { a: 'start', c: C.ink, s: 10.5 });
    s += F.circ(95, 54, 40, { fill: C.f1, c: C.navy, w: 1.7 }) + '<circle cx="107" cy="58" r="18" fill="' + SH + '" stroke="' + C.or + '" stroke-width="1.7"/>';
    s += T(68, 36, 'B', { s: 12 }) + T(107, 58, 'A', { s: 12, c: C.or }) + T(95, 110, 'A ⊂ B', { s: 11, c: C.or });
    return F.svg(190, 120, s, 'a Venn diagram with circle A drawn inside circle B: A is a subset of B');
  }
  function figNest(big) {
    var w = big ? 220 : 196, k = (w - 12) / 184, s = '', cy = 50, L = [['ℝ', 92, 46], ['ℚ', 72, 38], ['ℤ', 52, 30], ['ℕ', 30, 20]];
    L.forEach(function (e, i) { var left = 6 + i * 20 * k; s += F.ell(left + e[1] * k, cy, e[1] * k, e[2], [C.f1, '#ffffff', C.f1, C.or2][i], i === 3 ? C.or : C.navy); });
    L.forEach(function (e, i) { var left = 6 + i * 20 * k; s += T(i === 3 ? left + e[1] * k : left + 10 * k, cy, e[0], { s: 12, c: i === 3 ? C.or : C.navy }); });
    s += T(w / 2, 108, 'ℕ ⊂ ℤ ⊂ ℚ ⊂ ℝ', { s: 11, c: C.or });
    return F.svg(w, 118, s, 'nested sets: the natural numbers inside the integers inside the rationals inside the real numbers');
  }
  function figIntervals() {
    var w = 196, s = '', m = 26, X = function (v) { return m + v * (w - 2 * m); };
    [['(a, b)', 1, 1], ['[a, b]', 0, 0], ['[a, b)', 0, 1], ['(a, b]', 1, 0]].forEach(function (r, i) {
      var y = 14 + i * 22; s += F.line(X(0), y, X(1), y, { c: C.or, w: 3.5 });
      s += (r[1] ? F.circ(X(0), y, 4, { fill: '#ffffff', c: C.or, w: 1.7 }) : F.dot(X(0), y, C.or, 4.4)) + (r[2] ? F.circ(X(1), y, 4, { fill: '#ffffff', c: C.or, w: 1.7 }) : F.dot(X(1), y, C.or, 4.4));
      s += T(10, y, r[0].charAt(0), { s: 13, c: C.navy }) + T(w - 10, y, r[0].charAt(r[0].length - 1), { s: 13, c: C.navy });
    });
    s += T(X(0), 100, 'a', { s: 11, it: 1, c: C.ink }) + T(X(1), 100, 'b', { s: 11, it: 1, c: C.ink }) + T(w / 2, 100, 'hollow: out, solid: in', { s: 10, c: C.mut, b: 0 });
    return F.svg(w, 110, s, 'the four intervals from a to b on a number line: a round bracket and a hollow dot leave the end out, a square bracket and a solid dot keep it in');
  }
  function figUniv() { return venn({ items: { a: '2, 4', ab: '6', b: '3, 9', out: '1, 5' }, cap: 'every set inside U', capc: C.navy, label: 'a Venn diagram: the universal set U is the rectangle and the sets A and B are circles inside it' }); }
  function figUnion() { return venn({ shade: ['a', 'ab', 'b'], cap: 'A ∪ B: in A or B', label: 'Venn diagram with all of both circles shaded: the union of A and B' }); }
  function figInter() { return venn({ shade: ['ab'], cap: 'A ∩ B: in both', label: 'Venn diagram with only the overlap shaded: the intersection of A and B' }); }
  function figDiff() { return venn({ shade: ['a'], cap: 'A − B: in A, not in B', label: 'Venn diagram with the part of A outside B shaded: the difference A minus B' }); }
  function figComp() { return venn({ shade: ['b', 'out'], cap: 'A′ = U − A', label: 'Venn diagram with everything outside circle A shaded: the complement of A' }); }
  function figDeM() { return venn({ shade: ['out'], cap: '(A ∪ B)′ = A′ ∩ B′', label: 'Venn diagram with only the region outside both circles shaded: the complement of the union equals the intersection of the complements' }); }
  function figDisj() {
    var s = F.rect(8, 8, 174, 74, { fill: '#ffffff', c: C.ink, w: 1.3 }) + T(13, 17, 'U', { a: 'start', c: C.ink, s: 10.5 });
    s += F.circ(60, 46, 26, { fill: C.f1, c: C.navy, w: 1.7 }) + F.circ(130, 46, 26, { fill: C.f1, c: C.navy, w: 1.7 }) + T(60, 46, 'A', { s: 12 }) + T(130, 46, 'B', { s: 12 });
    return F.svg(190, 104, s + T(95, 94, 'A ∩ B = φ: disjoint', { s: 10.5, c: C.or }), 'two circles that do not meet: disjoint sets with an empty intersection');
  }
  function figCount() { return venn({ items: { a: '15', ab: '10', b: '10', out: '5' }, fs: 12, la: 'C', lb: 'F', cap: '15 + 10 + 10 + 5 = 40', capc: C.navy, label: 'survey Venn diagram: 15 like only cricket, 10 like both, 10 like only football and 5 like neither, 40 in all' }); }
  function figWorked() { return venn({ w: 200, items: { a: ['4, 6,', '8'], ab: '2', b: ['3, 5,', '7'], out: '1, 9' }, label: 'Venn diagram of A = {2, 4, 6, 8} and B = {2, 3, 5, 7} in U = {1, 2, ..., 9}: 2 is in both, 1 and 9 are in neither' }); }
  function figRule() { return nline({ a: -4, b: 4, t: [-3, -2, -1, 0, 1, 2, 3], dots: [-2, -1, 0, 1, 2], cap: 'integers with −3 < x ≤ 2', label: 'number line with dots at the integers −2, −1, 0, 1 and 2, the integers greater than −3 and at most 2' }); }
  function figBracket() { return nline({ a: -6, b: 8, t: [-4, 0, 6], seg: [[-4, 6]], pts: [[-4, 1], [6, 0]], cap: '(−4, 6]', label: 'number line shading from −4 to 6, hollow at −4 and solid at 6: the interval from −4 excluded to 6 included' }); }
  function figMember() {
    var s = F.ell(70, 50, 56, 34, C.f1, C.navy) + T(70, 9, 'A = {1, 2, {3, 4}}', { s: 10.5 });
    s += F.lab(38, 50, '1', { s: 13, b: 1, c: C.navy }) + F.lab(60, 50, '2', { s: 13, b: 1, c: C.navy }) + F.rect(78, 40, 36, 20, { r: 6, fill: C.or2, c: C.or, w: 1.4 }) + F.lab(96, 50.5, '3, 4', { s: 10.5, b: 1, c: C.or });
    s += T(162, 34, '{3, 4} ∈ A', { s: 10.5, c: C.ok }) + T(162, 52, '{1, 2} ⊂ A', { s: 10.5, c: C.ok }) + T(162, 70, '3 ∉ A', { s: 10.5, c: C.bad });
    return F.svg(200, 96, s, 'the set A holds three elements: 1, 2 and the set {3, 4}, which is one element of A');
  }
  function figHasse() {
    var s = '', P = { e: [100, 104], a: [46, 76], b: [100, 76], c: [154, 76], ab: [46, 44], ac: [100, 44], bc: [154, 44], abc: [100, 14] };
    [['e', 'a'], ['e', 'b'], ['e', 'c'], ['a', 'ab'], ['a', 'ac'], ['b', 'ab'], ['b', 'bc'], ['c', 'ac'], ['c', 'bc'], ['ab', 'abc'], ['ac', 'abc'], ['bc', 'abc']].forEach(function (l) {
      s += F.line(P[l[0]][0], P[l[0]][1], P[l[1]][0], P[l[1]][1], { c: C.f3, w: 1.2 }); });
    var t = { e: 'φ', a: '{1}', b: '{2}', c: '{3}', ab: '{1, 2}', ac: '{1, 3}', bc: '{2, 3}', abc: '{1, 2, 3}' };
    Object.keys(P).forEach(function (k) { var wd = t[k].length * 6.4 + 10; s += F.rect(P[k][0] - wd / 2, P[k][1] - 8, wd, 16, { r: 7, fill: k === 'abc' ? C.or2 : C.f1, c: k === 'abc' ? C.or : C.navy, w: 1.2 }) + F.lab(P[k][0], P[k][1] + 0.5, t[k], { s: 10, b: 1, c: C.navy }); });
    return F.svg(200, 116, s, 'the 8 subsets of {1, 2, 3} in rows of 1, 3, 3 and 1, from the empty set at the bottom to the whole set at the top');
  }
  function figHub() { return venn({ w: 230, h: 140, shade: ['ab'], items: { a: 'A − B', b: 'B − A', out: '(A ∪ B)′' }, fs: 10, cap: 'shaded: A ∩ B', label: 'the hub Venn diagram: the universal set with sets A and B, the four regions A minus B, A intersection B, B minus A and the complement of the union' }); }

  window.SX = {
    studio: 'maths11', id: 'ch1',

    sheet: {
      title: 'Sets',
      sub: 'Ways to write a set, subsets and intervals, and the operations on a Venn diagram, on one page.',
      parts: [
        { name: 'Sets and subsets', panels: [
          { name: 'Set and its two forms', fig: figRoster(), f: ['Roster: $V = \\{a, e, i, o, u\\}$', 'Set-builder: $V = \\{x : x \\text{ is a vowel}\\}$'],
            pts: ['A set is a well-defined collection: for any object we can say for sure whether it belongs', '$a \\in A$: $a$ belongs to $A$; $b \\notin A$: $b$ does not', 'Order and repetition do not matter: $\\{1, 2, 2\\} = \\{2, 1\\}$'] },
          { name: 'Empty, finite, infinite, equal', fig: figEmpty(), f: ['$\\phi = \\{\\ \\}$, $n(\\phi) = 0$'],
            pts: ['$\\{x : x \\in \\mathbb{R},\\ x^2 = -1\\}$ is empty', 'Finite: counting ends, $n(A)$ elements. Infinite: counting never ends', '$A = B$ when they have exactly the same elements'] },
          { name: 'Subset', fig: figSubset(), f: ['$A \\subset B$ if $a \\in A \\Rightarrow a \\in B$', '$A = B \\Leftrightarrow A \\subset B$ and $B \\subset A$'],
            pts: ['$\\phi \\subset A$ and $A \\subset A$ for every set $A$', 'Proper subset: $A \\subset B$ and $A \\ne B$', '$\\in$ joins an element to a set; $\\subset$ joins a set to a set'] },
          { name: 'Subsets of $\\mathbb{R}$', fig: figNest(), f: ['$\\mathbb{N} \\subset \\mathbb{Z} \\subset \\mathbb{Q} \\subset \\mathbb{R}$', '$\\mathbb{T} \\subset \\mathbb{R}$, $\\mathbb{Q} \\cap \\mathbb{T} = \\phi$'],
            pts: ['$\\mathbb{N} = \\{1, 2, 3, \\dots\\}$ in NCERT', '$\\mathbb{T}$: the irrational numbers, such as $\\sqrt{2}$ and $\\pi$'] },
          { name: 'Intervals', fig: figIntervals(), f: ['$(a, b) = \\{x : a \\lt x \\lt b\\}$', '$[a, b] = \\{x : a \\le x \\le b\\}$', '$[a, b) = \\{x : a \\le x \\lt b\\}$, $(a, b] = \\{x : a \\lt x \\le b\\}$'],
            pts: ['Round bracket: end left out. Square bracket: end kept', 'Length of each of these intervals $= b - a$', '$(0, \\infty)$: all positive reals; $\\infty$ always takes a round bracket'] }
        ] },
        { name: 'Venn diagrams and operations', panels: [
          { name: 'Universal set and Venn diagram', fig: figUniv(), pts: ['$U$ holds every set in the problem; it depends on the context', 'Draw $U$ as a rectangle and each subset as a circle inside it'] },
          { name: 'Union', fig: figUnion(), f: ['$A \\cup B = \\{x : x \\in A \\text{ or } x \\in B\\}$'],
            pts: ['$A \\cup B = B \\cup A$, $A \\cup \\phi = A$, $A \\cup A = A$, $U \\cup A = U$', '$(A \\cup B) \\cup C = A \\cup (B \\cup C)$'] },
          { name: 'Intersection', fig: figInter(), f: ['$A \\cap B = \\{x : x \\in A \\text{ and } x \\in B\\}$', '$A \\cap (B \\cup C) = (A \\cap B) \\cup (A \\cap C)$'],
            pts: ['$A \\cap \\phi = \\phi$, $U \\cap A = A$, $A \\cap A = A$', 'Disjoint sets: $A \\cap B = \\phi$'] },
          { name: 'Difference', fig: figDiff(), f: ['$A - B = \\{x : x \\in A,\\ x \\notin B\\}$', '$A - B = A \\cap B^{\\prime}$'],
            pts: ['$A - B \\ne B - A$ in general', '$A - B$, $A \\cap B$, $B - A$ are disjoint and their union is $A \\cup B$'] },
          { name: 'Complement', fig: figComp(), f: ["$A^{\\prime} = U - A = \\{x \\in U : x \\notin A\\}$"],
            pts: ["$A \\cup A^{\\prime} = U$, $A \\cap A^{\\prime} = \\phi$, $(A^{\\prime})^{\\prime} = A$", "$\\phi^{\\prime} = U$ and $U^{\\prime} = \\phi$"] },
          { name: 'De Morgan’s laws', fig: figDeM(), f: ["$(A \\cup B)^{\\prime} = A^{\\prime} \\cap B^{\\prime}$", "$(A \\cap B)^{\\prime} = A^{\\prime} \\cup B^{\\prime}$"],
            pts: ['Complement turns $\\cup$ into $\\cap$, and $\\cap$ into $\\cup$'] },
          { name: 'Counting two sets', given: 'formative only in CBSE; JEE', fig: figCount(), f: ['$n(A \\cup B) = n(A) + n(B) - n(A \\cap B)$'],
            pts: ['Disjoint sets: $n(A \\cup B) = n(A) + n(B)$', 'Fill the Venn diagram from the middle outwards'] }
        ] }
      ],
      boxes: [
        { kind: 'trick', title: 'Quick tricks', items: ['Write every set in roster form first, then operate', 'Check any set law by shading both sides on one Venn diagram', '$A - B$ is what is left of $A$ after you remove the overlap'] },
        { kind: 'mistake', title: 'Common mistakes', items: ['Writing $\\{2\\} \\in A$ or $2 \\subset A$ when you mean $2 \\in A$', 'Treating $\\phi$ and $\\{\\phi\\}$ as the same: $\\phi$ has no element, $\\{\\phi\\}$ has one', "Writing $(A \\cup B)^{\\prime} = A^{\\prime} \\cup B^{\\prime}$: the operation must switch", 'Taking a complement before fixing $U$', 'Using a square bracket at $\\infty$'] },
        { kind: 'key', title: 'Subsets count (enrichment)', items: ['A set with $n$ elements has $2^n$ subsets and $2^n - 1$ proper subsets', 'The power set $P(A)$, the set of all subsets, is not in the rationalised NCERT book; JEE uses it'] }
      ]
    },

    tips: {
      title: 'Sets',
      tagline: 'Write it in roster form, fix U, then draw the Venn diagram.',
      about: { text: 'A <b>set</b> is a well-defined collection of objects. You write it in <b>roster</b> form (list the elements) or <b>set-builder</b> form (state the rule). A Venn diagram draws the universal set $U$ as a rectangle and each set as a circle, so <b>union</b>, <b>intersection</b>, <b>difference</b> and <b>complement</b> become shaded regions.', fig: figUnion() },
      example: { text: '$U = \\{1, 2, \\dots, 9\\}$, $A = \\{2, 4, 6, 8\\}$, $B = \\{2, 3, 5, 7\\}$. Then $A \\cup B = \\{2, 3, 4, 5, 6, 7, 8\\}$, $A \\cap B = \\{2\\}$, $A - B = \\{4, 6, 8\\}$ and $(A \\cup B)^{\\prime} = \\{1, 9\\}$. Check De Morgan: $A^{\\prime} \\cap B^{\\prime} = \\{1, 3, 5, 7, 9\\} \\cap \\{1, 4, 6, 8, 9\\} = \\{1, 9\\}$.', fig: figWorked() },
      remember: ['$\\in$ is for an element, $\\subset$ is for a set', '$\\phi$ and $A$ itself are subsets of every set $A$', 'A complement always needs the universal set $U$', 'De Morgan: the complement switches $\\cup$ and $\\cap$'],
      tips: [
        { icon: 'pencil', col: 'navy', title: 'Rule to roster', how: 'Read the condition, list the members that pass it, and check both ends. A strict sign leaves the end out.', fig: figRule(),
          ex: ['$A = \\{x : x \\in \\mathbb{Z},\\ -3 \\lt x \\le 2\\}$', '$-3$ fails, $2$ passes: $A = \\{-2, -1, 0, 1, 2\\}$, so $n(A) = 5$'] },
        { icon: 'search', col: 'or', title: 'Element or subset?', how: 'Look at what sits inside the outer braces of $A$. Each of those is an element. A subset is a set built only from them.', fig: figMember(),
          ex: ['$A = \\{1, 2, \\{3, 4\\}\\}$ has three elements', '$\\{3, 4\\} \\in A$, $\\{\\{3, 4\\}\\} \\subset A$, $\\{1, 2\\} \\subset A$, but $3 \\notin A$'] },
        { icon: 'ruler', col: 'teal', title: 'Bracket by the sign', how: 'A strict sign $\\lt$ or $\\gt$ gives a round bracket and a hollow dot. A sign with equality $\\le$ or $\\ge$ gives a square bracket and a solid dot.', fig: figBracket(),
          ex: ['$\\{x : -4 \\lt x \\le 6,\\ x \\in \\mathbb{R}\\} = (-4, 6]$', 'Length $= 6 - (-4) = 10$'] },
        { icon: 'eye', col: 'ok', title: 'Shade both sides', how: 'To test a law, shade the left side on one Venn diagram and the right side on another. Same region: the law holds for all sets.', fig: figDeM(),
          ex: ["$(A \\cup B)^{\\prime}$: outside both circles", "$A^{\\prime} \\cap B^{\\prime}$: outside $A$ and outside $B$, the same region"] },
        { icon: 'split', col: 'vio', title: 'Difference as an intersection', how: 'Remove the overlap from $A$. In symbols $A - B = A \\cap B^{\\prime}$, which turns a difference into a law you already know.', fig: figDiff(),
          ex: ['With the sets above: $B^{\\prime} = \\{1, 4, 6, 8, 9\\}$', '$A \\cap B^{\\prime} = \\{4, 6, 8\\} = A - B$'] },
        { icon: 'target', col: 'amber', title: 'Fill from the middle', how: 'In a survey question put the overlap in first, then the only-parts, then the outside. Every region must be zero or more. (JEE; formative only in CBSE)', fig: figCount(),
          ex: ['40 students: 25 cricket, 20 football, 10 both', 'Only cricket $15$, only football $10$; at least one $25 + 20 - 10 = 35$; neither $5$'] },
        { icon: 'layers', col: 'navy', title: 'Count subsets fast', how: 'Each element is either in a subset or out of it: two choices each. So $n$ elements give $2^n$ subsets. (enrichment)', fig: figHasse(),
          ex: ['$\\{1, 2, 3\\}$: $2^3 = 8$ subsets, $7$ of them proper', 'A set with $63$ proper subsets: $2^n - 1 = 63$, so $n = 6$'] }
      ],
      types: { title: 'Common question types', items: [
        { name: 'Roster and set-builder', note: 'Convert either way; check the ends', fig: figRoster() },
        { name: 'Operations on given sets', note: 'Union, intersection, difference, complement', fig: figWorked() },
        { name: 'Intervals', note: 'Write a set of reals as an interval and back', fig: figIntervals() },
        { name: 'Venn shading', note: 'Shade a set expression or verify a law', fig: figComp() }
      ] },
      checklist: ['Can you write a set in both roster and set-builder form?', 'Can you tell $\\in$ from $\\subset$, and $\\phi$ from $\\{\\phi\\}$?', 'Can you write $\\{x : a \\lt x \\le b\\}$ as an interval and draw it?', 'Can you find $A \\cup B$, $A \\cap B$, $A - B$ and $A^{\\prime}$ for given sets?', 'Can you state and shade both De Morgan laws?'],
      motto: 'Fix U, draw the circles, shade the region.'
    },

    map: {
      title: 'Sets',
      theme: 'Collections pictured as regions',
      big: 'A set is a well-defined collection, written by listing or by a rule. Inside a universal set every set is a region of a Venn diagram, and union, intersection, difference and complement are new regions made from old ones.',
      hub: { name: 'The Venn diagram', fig: figHub(), f: ['$A \\cup B$, $A \\cap B$', "$A - B = A \\cap B^{\\prime}$", "$(A \\cup B)^{\\prime} = A^{\\prime} \\cap B^{\\prime}$"] },
      nodes: [
        { name: 'Set', fig: figRoster(), key: 'roster or set-builder form', note: 'Well-defined: membership is never in doubt.' },
        { name: 'Subset', fig: figSubset(), key: '$A \\subset B$: every element of $A$ is in $B$', note: '$\\phi$ and $A$ are always subsets of $A$.' },
        { name: 'Intervals', fig: figIntervals(), key: '$(a, b)$, $[a, b]$, $[a, b)$, $(a, b]$', note: 'Subsets of $\\mathbb{R}$; length $b - a$.' },
        { name: 'Universal set', key: '$U$, drawn as a rectangle', note: 'Every set in the problem lies inside it.' },
        { name: 'Union and intersection', fig: figInter(), key: '$A \\cup B$: or. $A \\cap B$: and', note: 'Disjoint when $A \\cap B = \\phi$.' },
        { name: 'Difference', key: '$A - B = \\{x : x \\in A,\\ x \\notin B\\}$', note: 'Not the same as $B - A$.' },
        { name: 'Complement', fig: figComp(), key: "$A^{\\prime} = U - A$", note: 'De Morgan switches $\\cup$ and $\\cap$.' },
        { name: 'Counting (JEE)', fig: figCount(), key: '$n(A \\cup B) = n(A) + n(B) - n(A \\cap B)$', note: 'Formative only in CBSE 2025-26.' }
      ],
      links: [[0, 1, 'sets inside sets'], [1, 2, 'subsets of ℝ'], [3, 4, 'regions inside U'], [4, 5, 'remove the overlap'], [3, 6, 'all of U minus A'], [4, 7, 'count the regions']],
      flow: { title: 'How to answer a set question', steps: ['Write each set in roster form', 'Fix the universal set $U$', 'Place the elements on a Venn diagram, overlap first', 'Shade or read off the region asked for', 'Check with a law such as De Morgan'] },
      numbers: [['$2$', 'ways to write a set: roster and set-builder'], ['$4$', 'kinds of interval from $a$ to $b$'], ['$0$', 'elements in $\\phi$'], ['$2^n$', 'subsets of an $n$-element set (enrichment)']],
      connect: { before: ['Class 9: number systems', 'Class 10: real numbers'], after: ['Chapter 2: Cartesian products and relations', 'Chapter 5: solution sets as intervals', 'Chapter 14: events as sets in probability'] }
    }
  };
})();
