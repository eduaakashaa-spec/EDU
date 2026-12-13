/* Chemistry Studio (TN Class 12), Unit 6 Solid State: Infographic
   (drawn by static/js/studio_extras.js with the figure kit static/js/studio_figs.js; shapes in tools/studio_extras/check.js).
   Scope: the Tamil Nadu State Board +2 Chemistry textbook, Volume 1, Unit 6, as on the lesson page static/js/tnchemistry12_u6.js.
   Agrees with tnchemistry12_sheet_u6.js and tnchemistry12_tips_u6.js. The fcc face and the radius ratio line are to scale.
   Every figure is a function. Flat fills only. */
(function () {
  var F = window.SX_FIG, C = F.C, BALL = '#ffd9bd';
  function n(v) { return Math.round(v * 10) / 10; }
  function T(x, y, t, o) { return F.lab(x, y, t, Object.assign({ s: 11, c: C.navy, b: 1 }, o || {})); }
  function ball(x, y, r, o) { o = o || {}; return F.circ(x, y, r, { fill: o.fill || BALL, c: o.c || C.or, w: 1, dash: o.dash }); }

  // ---- figures (each a function: call it where it is shown)
  // a small cubic cell with its top-left-front corner region at (x0, y0): edge a, depth offsets dx, dy
  function cube(x0, y0, type) {
    var a = 46, dx = 20, dy = 16, s = '', i;
    function P(i, j, k) { return [x0 + i * a + k * dx, y0 + dy + (1 - j) * a - k * dy]; }
    var E = [[[0, 0, 1], [1, 0, 1]], [[0, 0, 1], [0, 1, 1]], [[0, 0, 0], [0, 0, 1]], [[0, 0, 0], [1, 0, 0]], [[0, 0, 0], [0, 1, 0]], [[1, 0, 0], [1, 1, 0]], [[0, 1, 0], [1, 1, 0]],
      [[0, 1, 0], [0, 1, 1]], [[1, 1, 0], [1, 1, 1]], [[1, 0, 0], [1, 0, 1]], [[0, 1, 1], [1, 1, 1]], [[1, 0, 1], [1, 1, 1]]];
    E.forEach(function (e, k) { var p = P.apply(null, e[0]), q = P.apply(null, e[1]); s += F.line(p[0], p[1], q[0], q[1], { c: C.navy, w: 1.2, dash: k < 3 }); });
    var pts = [[0, 0, 0], [1, 0, 0], [0, 1, 0], [1, 1, 0], [0, 0, 1], [1, 0, 1], [0, 1, 1], [1, 1, 1]];
    if (type === 'bcc') pts.push([0.5, 0.5, 0.5]);
    if (type === 'fcc') pts = pts.concat([[0.5, 0.5, 0], [0.5, 0.5, 1], [0.5, 0, 0.5], [0.5, 1, 0.5], [0, 0.5, 0.5], [1, 0.5, 0.5]]);
    pts.sort(function (p, q) { return q[2] - p[2]; });
    for (i = 0; i < pts.length; i++) { var c = P.apply(null, pts[i]), inner = pts[i].some(function (v) { return v === 0.5; }); s += ball(c[0], c[1], inner ? 5 : 4.5, inner ? { fill: C.or, c: C.bad } : {}); }
    return s;
  }
  function figCells() {
    var s = '', d = [['sc', 'n = 1', 'CN 6', '52.38%'], ['bcc', 'n = 2', 'CN 8', '68%'], ['fcc', 'n = 4', 'CN 12', '74%']], k;
    for (k = 0; k < 3; k++) {
      var x = 16 + k * 88;
      s += cube(x, 8, d[k][0]) + T(x + 33, 92, d[k][0], { s: 11.5, c: C.or }) + T(x + 33, 108, d[k][1], { s: 10, b: 0, c: C.ink }) + T(x + 33, 122, d[k][2], { s: 10, b: 0, c: C.ink }) + T(x + 33, 136, d[k][3], { s: 10, c: C.navy });
    }
    return F.svg(270, 144, s, 'the three cubic unit cells: simple cubic has 1 atom, coordination number 6 and 52.38 per cent packing; body-centred cubic 2 atoms, 8 and 68 per cent; face-centred cubic 4 atoms, 12 and 74 per cent');
  }
  function figOrder() {
    var s = '', i, j, rnd = [[118, 30], [140, 22], [166, 34], [186, 24], [126, 52], [152, 58], [176, 50], [194, 64], [114, 78], [138, 82], [162, 76], [184, 88], [124, 96], [150, 100], [172, 104]];
    for (i = 0; i < 4; i++) for (j = 0; j < 4; j++) s += ball(22 + i * 20, 24 + j * 24, 6);
    rnd.forEach(function (p) { s += ball(p[0], p[1], 6); });
    s += F.line(102, 14, 102, 106, { c: C.f2, w: 1 }) + T(52, 116, 'crystalline', { s: 10 }) + T(156, 116, 'amorphous', { s: 10 });
    return F.svg(210, 124, s, 'a crystalline solid has particles in a regular repeating pattern; an amorphous solid has them arranged at random over long distances');
  }
  function figFace() {
    var a = 84, x0 = 40, y0 = 32, r = a / (2 * Math.SQRT2), s = '';
    [[x0, y0], [x0 + a, y0], [x0, y0 + a], [x0 + a, y0 + a], [x0 + a / 2, y0 + a / 2]].forEach(function (p) { s += F.circ(p[0], p[1], r, { fill: 'none', c: C.or, w: 1.2 }); });
    s += F.rect(x0, y0, a, a, { c: C.navy, w: 1.6 }) + F.line(x0, y0 + a, x0 + a, y0, { c: C.bad, w: 1.6 });
    [[x0, y0], [x0 + a, y0], [x0, y0 + a], [x0 + a, y0 + a], [x0 + a / 2, y0 + a / 2]].forEach(function (p) { s += F.dot(p[0], p[1], C.or, 2.6); });
    s += F.line(166, y0, 166, y0 + a, { c: C.mut, w: 1 }) + F.mlab(176, y0 + a / 2, 'a') + T(164, 12, '√2 a = 4r', { a: 'start', s: 10.5, c: C.bad }) + T(100, 144, 'fcc face', { s: 9.5, b: 0, c: C.mut });
    return F.svg(230, 150, s, 'one face of a face-centred cubic cell drawn to scale: the corner and face-centre atoms touch along the face diagonal, so the square root of 2 times a equals 4r');
  }
  function figBragg() {
    var s = '', k, c30 = Math.cos(Math.PI / 6), s30 = 0.5;
    for (k = 0; k < 9; k++) s += F.dot(20 + k * 20, 58, C.navy, 3.2) + F.dot(20 + k * 20, 94, C.navy, 3.2);
    s += F.line(10, 58, 190, 58, { c: C.f3, w: 1 }) + F.line(10, 94, 190, 94, { c: C.f3, w: 1 });
    s += F.arrow(100 - 88 * c30, 58 - 88 * s30, 100, 58, { c: C.or, w: 1.5, h: 6 }) + F.arrow(100, 58, 100 + 88 * c30, 58 - 88 * s30, { c: C.or, w: 1.5, h: 6 });
    s += F.arrow(100 - 100 * c30, 94 - 100 * s30, 100, 94, { c: C.bad, w: 1.5, h: 6 }) + F.arrow(100, 94, 100 + 100 * c30, 94 - 100 * s30, { c: C.bad, w: 1.5, h: 6 });
    s += F.angle(100, 58, 22, 150, 180, 'θ') + F.arrow(196, 58, 196, 94, { c: C.mut, w: 1, h: 4, both: 1 }) + F.mlab(204, 76, 'd');
    s += T(104, 114, 'nλ = 2d sin θ', { s: 10.5 });
    return F.svg(214, 122, s, 'Bragg reflection: X-rays at glancing angle theta reflect from two planes a distance d apart; the lower ray travels 2d sin theta further, and they reinforce when this is a whole number of wavelengths');
  }
  function figStack() {
    function rows(x0, sh, lab) {
      var s = '', r, k, ly = ['A', 'B', lab];
      for (r = 0; r < 3; r++) {
        for (k = 0; k < 4; k++) s += ball(x0 + sh[r] + k * 24, 86 - r * 21, 11.5, r === 2 ? { fill: lab === 'A' ? BALL : C.f2, c: lab === 'A' ? C.or : C.navy } : r === 1 ? { fill: C.ok2, c: C.ok } : {});
        s += T(x0 - 22, 86 - r * 21, ly[r], { s: 10, c: C.mut });
      }
      return s;
    }
    return F.svg(266, 120, rows(34, [0, 8, 0], 'A') + rows(160, [0, 8, 16], 'C') + T(78, 112, 'hcp: ABAB', { s: 10 }) + T(212, 112, 'ccp: ABCABC', { s: 10 }),
      'close packing seen from the side: in hcp the third layer sits over the first (ABAB); in ccp it sits over the hollows not used by the second layer (ABC)');
  }
  function figVoids() {
    var s = '', k, cx = 52, cy = 60, R = 16.2;
    for (k = 0; k < 3; k++) { var a = (90 + k * 120) * Math.PI / 180; s += ball(cx + R * Math.cos(a), cy + R * Math.sin(a), 14); }
    s += ball(cx, cy, 14, { fill: 'none', c: C.navy, dash: 1 }) + F.dot(cx, cy, C.bad, 3.2);
    var ox = 160;
    for (k = 0; k < 3; k++) { var b = (90 + k * 120) * Math.PI / 180; s += ball(ox + R * Math.cos(b), cy + R * Math.sin(b), 14); }
    for (k = 0; k < 3; k++) { var c = (30 + k * 120) * Math.PI / 180; s += ball(ox + R * Math.cos(c), cy + R * Math.sin(c), 14, { fill: 'none', c: C.navy, dash: 1 }); }
    s += F.dot(ox, cy, C.bad, 3.2);
    s += T(cx, 104, 'tetrahedral: 4', { s: 10 }) + T(ox, 104, 'octahedral: 6', { s: 10 }) + T(cx, 118, '2n voids', { s: 9.5, b: 0, c: C.ink }) + T(ox, 118, 'n voids', { s: 9.5, b: 0, c: C.ink });
    return F.svg(220, 124, s, 'a tetrahedral void is the gap among four spheres, three below and one above; an octahedral void is the gap among six, three below and three above turned through 60 degrees; n spheres give 2n tetrahedral and n octahedral voids');
  }
  function figRatio() {
    function X(v) { return 12 + v * 216; }
    var lim = [0.155, 0.225, 0.414, 0.732, 1], cn = ['CN 3', 'CN 4', 'CN 6', 'CN 8'], col = [C.f2, C.ok2, C.or2, '#e7dcf8'], ex = ['', 'ZnS', 'NaCl', 'CsCl'], s = '', k;
    for (k = 0; k < 4; k++) {
      s += F.rect(X(lim[k]), 36, X(lim[k + 1]) - X(lim[k]), 16, { fill: col[k], c: C.navy, w: 1 }) + T((X(lim[k]) + X(lim[k + 1])) / 2, k === 0 ? 12 : 26, cn[k], { s: 9.5 });
      if (ex[k]) s += T((X(lim[k]) + X(lim[k + 1])) / 2, 44, ex[k], { s: 9, b: 0, c: C.ink });
    }
    s += F.line(X(0), 52, X(1), 52, { c: C.mut, w: 1 });
    [0, 0.155, 0.225, 0.414, 0.732, 1].forEach(function (v, i) { s += F.line(X(v), 52, X(v), 57, { c: C.mut, w: 1 }) + T(X(v), i === 2 ? 78 : 66, String(v), { s: 9, b: 0, c: C.ink }); });
    s += T(120, 94, 'r₊ ÷ r₋', { s: 10, c: C.or });
    return F.svg(240, 102, s, 'radius ratio drawn to scale from 0 to 1: 0.155 to 0.225 gives coordination number 3, up to 0.414 gives 4 (ZnS), up to 0.732 gives 6 (NaCl) and up to 1 gives 8 (CsCl)');
  }
  function figDefects() {
    function grid(x0, skip, extra) {
      var s = '', i, j;
      for (i = 0; i < 4; i++) for (j = 0; j < 4; j++) {
        var x = x0 + i * 22, y = 18 + j * 22, cat = (i + j) % 2 === 0, key = i + ',' + j;
        if (skip.indexOf(key) >= 0) { s += F.circ(x, y, cat ? 6 : 9, { c: C.bad, w: 1, dash: 1 }); continue; }
        s += cat ? F.circ(x, y, 6, { fill: C.or2, c: C.or, w: 1 }) + F.lab(x, y + 0.5, '+', { s: 9, b: 1, c: C.or }) : F.circ(x, y, 9, { fill: C.f1, c: C.navy, w: 1 }) + F.lab(x, y + 0.5, '−', { s: 10, b: 1, c: C.navy });
      }
      return s + (extra || '');
    }
    var fr = F.circ(137, 51, 5, { fill: C.or2, c: C.bad, w: 1.4 }) + F.lab(137, 51.5, '+', { s: 8, b: 1, c: C.bad }) + F.arrow(129, 64, 134, 57, { c: C.bad, w: 1.1, h: 4 });
    return F.svg(220, 120, grid(16, ['1,1', '2,1']) + grid(126, ['0,2'], fr) + T(49, 108, 'Schottky', { s: 10.5 }) + T(159, 108, 'Frenkel', { s: 10.5 }),
      'Schottky defect: a cation and an anion are both missing, so the density falls; Frenkel defect: a cation leaves its site for an interstitial position, so the density is unchanged');
  }

  window.SX = {
    studio: 'tnchemistry12', id: 'u6',
    map: {
      title: 'Solid State',
      theme: 'Counting and packing spheres in a lattice',
      big: 'A crystal is one unit cell repeated in three dimensions. Count the atoms in the cell with their shares, find where they touch to link $a$ with $r$, and the density, packing efficiency, voids and formula all follow. Real crystals are not perfect: point defects change the density or the formula.',
      hub: { name: 'Cubic unit cells', fig: figCells(),
        f: ['$n = \\frac{N_c}{8} + \\frac{N_f}{2} + \\frac{N_e}{4} + N_b$', '$\\rho = \\frac{nM}{a^{3}N_A}$, with $a$ in cm', '$n\\lambda = 2d\\sin\\theta$'] },
      nodes: [
        { name: 'Crystalline and amorphous', fig: figOrder(), key: 'Long-range order: sharp melting point, anisotropic', note: 'Amorphous solids soften over a range and are isotropic: glass, rubber.' },
        { name: 'Unit cell and crystal systems', key: '7 crystal systems, 14 Bravais lattices', note: 'Six parameters $a, b, c, \\alpha, \\beta, \\gamma$; cubic has $a = b = c$, all angles 90°.' },
        { name: 'Radius and edge', fig: figFace(), key: 'sc $a = 2r$; bcc $\\sqrt{3}a = 4r$; fcc $\\sqrt{2}a = 4r$', note: 'Al, fcc, r = 125 pm: $a = 2\\sqrt{2}\\times125 = 353.6$ pm.' },
        { name: 'Density and Bragg\'s equation', fig: figBragg(), key: 'Ba, bcc, $a = 508$ pm: $\\rho = 3.48$ g cm⁻³', note: 'λ = 154 pm, θ = 22.5°, n = 1: d = 201 pm.' },
        { name: 'Close packing', fig: figStack(), key: 'hcp and ccp: CN 12, 74%', note: 'bcc (68%) and sc (52.38%) are not close packed.' },
        { name: 'Voids', fig: figVoids(), key: 'n spheres: n octahedral, 2n tetrahedral voids', note: 'M ccp with N in ⅓ of the T voids: M₃N₂.' },
        { name: 'Radius ratio', fig: figRatio(), key: '0.414 to 0.732: CN 6 (NaCl)', note: 'NaCl 95 ÷ 181 = 0.525; CsCl 169 ÷ 181 = 0.934, CN 8.' },
        { name: 'Defects', fig: figDefects(), key: 'Schottky: density falls; Frenkel: density unchanged', note: 'FeₓO is metal deficient; F-centres make NaCl yellow.' }
      ],
      links: [[1, 2, 'where atoms touch links a and r in'], [2, 3, 'the edge cubed gives the volume in'], [4, 5, 'the gaps between packed spheres are'], [5, 6, 'which void a cation takes is set by'], [2, 4, 'r and a give the packing efficiency of'], [0, 1, 'the repeating pattern is built from'], [3, 7, 'a lower measured density reveals']],
      flow: { title: 'How to solve a unit cell problem', steps: ['Name the cell and write n with its reason (bcc, so n = 2)', 'Find the line where atoms touch: edge, body diagonal or face diagonal', 'Change pm to cm: 1 pm = 10⁻¹⁰ cm', 'Substitute in $\\rho = \\frac{nM}{a^{3}N_A}$ and solve for the unknown', 'Check: metals give a few g cm⁻³, radii a few hundred pm'] },
      numbers: [['52.38, 68, 74%', 'packing in sc, bcc, fcc'], ['1, 2, 4', 'atoms per sc, bcc, fcc cell'], ['0.225R and 0.414R', 'largest sphere in a tetrahedral and an octahedral void'], ['4', 'NaCl formula units per unit cell'], ['154 pm', 'X-ray wavelength in the Bragg example'], ['15.05%', 'Fe³⁺ in Fe₀.₉₃O']],
      connect: { before: ['Class 11: states of matter and the mole concept'], after: ['Unit 9: electrochemistry and ionic conductance'] }
    }
  };
})();
