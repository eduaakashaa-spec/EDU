/* Science Studio (TN Class 10), Unit 12 Plant Anatomy and Plant Physiology: Tips and tricks and Infographic
   (drawn by static/js/studio_extras.js with the figure kit static/js/studio_figs.js; shapes in tools/studio_extras/check.js).
   Samacheer Kalvi Class 10 Science, Unit 12. The sections are simplified schematics, but every leader line ends on the part it names:
   roots radial and exarch (bean tetrarch, maize polyarch), stems conjoint and endarch (sunflower in a ring and open, maize scattered and
   closed), the dicot leaf with xylem towards the upper surface. The ATP bars are drawn to one scale. Every figure is a function, so each
   place that shows it gets a fresh copy. Flat fills only. */
(function () {
  var F = window.SX_FIG, C = F.C;
  function r1(v) { return Math.round(v * 10) / 10; }
  function T(x, y, t, o) { return F.lab(x, y, t, Object.assign({ s: 9.5, c: C.ink }, o || {})); }
  function B(x, y, t, o) { return F.lab(x, y, t, Object.assign({ s: 10.5, c: C.navy, b: 1 }, o || {})); }
  // a point at distance r from (cx,cy), at deg degrees anticlockwise from the +x direction
  function pol(cx, cy, r, deg) { var a = deg * Math.PI / 180; return [cx + r * Math.cos(a), cy - r * Math.sin(a)]; }
  // a leader from the part (px,py) to a label at (lx,ly); a is the label anchor
  function lead(px, py, lx, ly, t, a, o) {
    o = o || {}; a = a || 'start';
    var ey = a === 'middle' ? ly - (ly > py ? 6 : -6) : ly;
    return F.line(px, py, lx, ey, { c: C.mut, w: 0.8 }) + F.dot(px, py, C.ink, 1.5) + F.lab(lx + (a === 'start' ? 2 : a === 'end' ? -2 : 0), ly, t, { s: o.s || 9, c: o.c || C.ink, a: a, b: o.b });
  }
  // a column of labels at x = lx, evenly spaced from y0 to y1 and sorted by the height of the part, so the leaders do not cross
  function fan(items, lx, y0, y1, a, o) {
    var it = items.slice().sort(function (p, q) { return p[1] - q[1]; }), n = it.length, s = '';
    it.forEach(function (p, k) { s += lead(p[0], p[1], lx, n > 1 ? y0 + (y1 - y0) * k / (n - 1) : (y0 + y1) / 2, p[2], a, o); });
    return s;
  }
  function cellRing(cx, cy, r, n, rc, fill, c) { var s = '', k; for (k = 0; k < n; k++) { var p = pol(cx, cy, r, 360 * k / n + 7); s += F.circ(p[0], p[1], rc, { fill: fill, c: c, w: 0.7 }); } return s; }
  // a small conjoint collateral bundle at angle deg on a ring of radius r: phloem outside, xylem inside
  function miniBundle(cx, cy, r, deg, sz, open) {
    var po = pol(cx, cy, r + sz * 0.9, deg), xi = pol(cx, cy, r - sz * 0.9, deg), s = '';
    s += F.circ(po[0], po[1], sz, { fill: C.or2, c: C.or, w: 0.9 }) + F.circ(xi[0], xi[1], sz, { fill: C.f2, c: C.navy, w: 0.9 });
    if (open) { var a = pol(cx, cy, r, deg + 9), b = pol(cx, cy, r, deg - 9); s += F.line(a[0], a[1], b[0], b[1], { c: C.ok, w: 1.4 }); }
    return s;
  }

  // ---- figures
  function figTissue() {
    var cx = 58, cy = 60, s = '';
    s += F.circ(cx, cy, 50, { fill: C.paper, c: C.ok, w: 3 }) + cellRing(cx, cy, 42, 22, 3.2, C.paper, C.f3) + cellRing(cx, cy, 10, 6, 3.4, C.paper, C.f3);
    for (var k = 0; k < 8; k++) s += miniBundle(cx, cy, 25, 22.5 + 45 * k, 4, 1);
    var e = pol(cx, cy, 50, 40), g = pol(cx, cy, 42, 7 + 360 * 1 / 22), v = pol(cx, cy, 25 + 3.6, -22.5);
    s += fan([[e[0], e[1], 'epidermal: skin'], [g[0], g[1], 'ground: filling'], [v[0], v[1], 'vascular: pipes'], [cx + 2, cy + 4, 'ground (pith)']], 122, 14, 98);
    s += T(100, 116, 'three tissue systems (Sachs)', { s: 9.5, c: C.navy, b: 1 });
    return F.svg(206, 124, s, 'cross section of a stem showing the three tissue systems: the epidermal system outside, the ground system of cortex and pith, and the vascular system of xylem and phloem in bundles');
  }
  function figRootTS() {
    var cx = 62, cy = 64, R = 50, s = '', k;
    [65, 95, 120, 150, 205, 240, 270, 300].forEach(function (d) { var p = pol(cx, cy, R, d), q = pol(cx, cy, R + 10, d + 5); s += F.line(p[0], p[1], q[0], q[1], { c: C.ok, w: 1.3 }); });
    s += F.circ(cx, cy, R, { fill: C.paper, c: C.ok, w: 2 }) + cellRing(cx, cy, 44, 26, 3, C.paper, C.f3) + cellRing(cx, cy, 37, 22, 3, C.paper, C.f3) + cellRing(cx, cy, 30.5, 18, 2.7, C.paper, C.f3);
    s += F.circ(cx, cy, 26, { fill: C.f1, c: C.amber, w: 2.2 }) + F.circ(cx, cy, 23, { c: C.teal, w: 1 });
    for (k = 0; k < 4; k++) {
      var d = 45 + 90 * k, m1 = pol(cx, cy, 6, d), m2 = pol(cx, cy, 12.5, d), p = pol(cx, cy, 18.5, d), ph = pol(cx, cy, 14, d + 45);
      s += F.circ(m1[0], m1[1], 3.4, { fill: C.f2, c: C.navy, w: 1 }) + F.circ(m2[0], m2[1], 2.7, { fill: C.f2, c: C.navy, w: 1 }) + F.circ(p[0], p[1], 1.8, { fill: C.f2, c: C.navy, w: 1 });
      s += F.ell(ph[0], ph[1], 3.6, 3.6, C.or2, C.or);
    }
    var hair = pol(cx, cy, R + 10, 70), epi = pol(cx, cy, R, 40), cor = pol(cx, cy, 37, 360 * 1 / 22 + 7), end = pol(cx, cy, 26, 8), per = pol(cx, cy, 23, -14), phl = pol(cx, cy, 14, 0), px = pol(cx, cy, 18.5, -45);
    s += fan([[hair[0], hair[1], 'root hair'], [epi[0], epi[1], 'epiblema'], [cor[0], cor[1], 'cortex'], [end[0], end[1], 'endodermis'], [phl[0], phl[1], 'phloem'], [per[0], per[1], 'pericycle'], [px[0], px[1], 'protoxylem (exarch)']], 124, 10, 120);
    return F.svg(222, 128, s, 'T.S. of a dicot (bean) root: root hairs on the epiblema, a wide cortex, the endodermis and pericycle, and four arms of xylem with the protoxylem at the outer tips, alternating with four patches of phloem');
  }
  function figRoots() {
    var s = '', k;
    // bean: tetrarch, little or no pith
    var a = 52, b = 50;
    s += F.circ(a, b, 34, { fill: C.f1, c: C.amber, w: 2 });
    for (k = 0; k < 4; k++) { var d = 45 + 90 * k, m1 = pol(a, b, 7, d), m2 = pol(a, b, 15, d), p = pol(a, b, 23, d), ph = pol(a, b, 19, d + 45);
      s += F.circ(m1[0], m1[1], 4.2, { fill: C.f2, c: C.navy, w: 1 }) + F.circ(m2[0], m2[1], 3.3, { fill: C.f2, c: C.navy, w: 1 }) + F.circ(p[0], p[1], 2.2, { fill: C.f2, c: C.navy, w: 1 }) + F.circ(ph[0], ph[1], 4.4, { fill: C.or2, c: C.or, w: 1 }); }
    // maize: polyarch, large pith
    var c = 160;
    s += F.circ(c, b, 34, { fill: C.f1, c: C.amber, w: 2 }) + F.circ(c, b, 17, { fill: C.paper, c: C.f3, w: 1 }) + T(c, b, 'pith', { s: 8.5, c: C.mut });
    for (k = 0; k < 12; k++) { var dd = 30 * k, xm = pol(c, b, 21, dd), xp = pol(c, b, 27.5, dd), pp = pol(c, b, 26, dd + 15);
      s += F.circ(xm[0], xm[1], 3, { fill: C.f2, c: C.navy, w: 0.9 }) + F.circ(xp[0], xp[1], 1.6, { fill: C.f2, c: C.navy, w: 0.9 }) + F.circ(pp[0], pp[1], 2.4, { fill: C.or2, c: C.or, w: 0.9 }); }
    s += B(a, 96, 'bean: tetrarch', { s: 10 }) + T(a, 109, 'four arms, no pith', { s: 9 }) + B(c, 96, 'maize: polyarch', { s: 10 }) + T(c, 109, 'many arms, big pith', { s: 9 });
    return F.svg(212, 116, s, 'the central part of a bean root with four arms of xylem and no pith, beside a maize root with many groups of xylem round a large pith; phloem alternates with xylem in both');
  }
  function figRadial() {
    var s = '', k, a = 52, b = 54, c = 158;
    s += F.circ(a, b, 34, { fill: C.paper, c: C.f3, w: 1.2 }) + F.circ(c, b, 34, { fill: C.paper, c: C.f3, w: 1.2 });
    for (k = 0; k < 8; k++) { var e = pol(a, b, 34, 45 * k), e2 = pol(c, b, 34, 45 * k);
      s += F.line(a, b, e[0], e[1], { c: C.f3, w: 0.8, dash: 1 }); if (k % 2) s += F.line(c, b, e2[0], e2[1], { c: C.f3, w: 0.8, dash: 1 }); }
    for (k = 0; k < 4; k++) { var x = pol(a, b, 22, 45 + 90 * k), p = pol(a, b, 22, 90 * k);
      s += F.circ(x[0], x[1], 4.5, { fill: C.f2, c: C.navy, w: 1.2 }) + F.circ(p[0], p[1], 4.5, { fill: C.or2, c: C.or, w: 1.2 });
      var po = pol(c, b, 26, 45 + 90 * k), xi = pol(c, b, 15, 45 + 90 * k);
      s += F.circ(po[0], po[1], 4.5, { fill: C.or2, c: C.or, w: 1.2 }) + F.circ(xi[0], xi[1], 4.5, { fill: C.f2, c: C.navy, w: 1.2 }); }
    s += F.circ(80, 8, 4, { fill: C.f2, c: C.navy, w: 1.2 }) + T(87, 8, 'xylem', { a: 'start', s: 9 }) + F.circ(128, 8, 4, { fill: C.or2, c: C.or, w: 1.2 }) + T(135, 8, 'phloem', { a: 'start', s: 9 });
    s += B(a, 100, 'radial (root)', { s: 10 }) + T(a, 112, 'on different radii', { s: 9 }) + B(c, 100, 'conjoint (stem)', { s: 10 }) + T(c, 112, 'on the same radius', { s: 9 });
    return F.svg(212, 120, s, 'radial arrangement: xylem and phloem on different radii, as in a root; conjoint arrangement: phloem outside and xylem inside on the same radius, as in a stem or leaf');
  }
  function figArch() {
    var s = '', a = 54, b = 66, c = 176;
    // root: one xylem arm, protoxylem at the outer tip
    s += F.circ(a, b, 34, { fill: C.f1, c: C.amber, w: 1.8 }) + B(a, 12, 'root', { s: 10 });
    [[7, 5], [16, 4], [24, 3], [30, 2]].forEach(function (q) { var p = pol(a, b, q[0], 90); s += F.circ(p[0], p[1], q[1], { fill: C.f2, c: C.navy, w: 1 }); });
    s += lead(a, b - 30, 96, 22, 'protoxylem', 'start') + B(a, 110, 'exarch', { s: 9.5 }) + T(a, 122, 'towards the outside', { s: 9 });
    s += F.arrow(a - 22, b + 10, a - 22, b - 18, { c: C.mut, w: 1, h: 5 }) + T(a - 22, b + 20, 'out', { s: 8.5, c: C.mut });
    // stem bundle: phloem outside (top), protoxylem towards the centre (bottom)
    s += B(c, 12, 'stem bundle', { s: 10 }) + F.rect(c - 22, 22, 44, 14, { r: 6, fill: C.or2, c: C.or, w: 1.1 }) + T(c, 29, 'phloem', { s: 8.5, c: C.or });
    s += F.line(c - 22, 40, c + 22, 40, { c: C.ok, w: 1.4, dash: 1 });
    [[c - 10, 52, 6], [c + 10, 52, 6], [c, 68, 4], [c, 80, 2.6]].forEach(function (q) { s += F.circ(q[0], q[1], q[2], { fill: C.f2, c: C.navy, w: 1 }); });
    s += lead(c - 2, 80, 150, 92, 'protoxylem', 'end') + B(c, 110, 'endarch', { s: 9.5 }) + T(c, 122, 'towards the centre', { s: 9 });
    s += F.arrow(c + 34, 30, c + 34, 86, { c: C.mut, w: 1, h: 5 }) + T(c + 34, 94, 'centre', { s: 8.5, c: C.mut });
    return F.svg(234, 128, s, 'in a root the smallest, first-formed xylem (protoxylem) lies at the outer tip of each arm (exarch); in a stem bundle it lies at the inner end, towards the centre (endarch)');
  }
  function figStems() {
    var s = '', k, a = 54, b = 50, c = 162;
    s += F.circ(a, b, 44, { fill: C.paper, c: C.ok, w: 2 }) + F.circ(a, b, 40, { c: C.or, w: 2.2 }) + F.circ(a, b, 33, { c: C.amber, w: 1.3, dash: 1 });
    for (k = 0; k < 8; k++) s += miniBundle(a, b, 22, 22.5 + 45 * k, 4.2, 1);
    s += cellRing(a, b, 7, 5, 2.8, C.paper, C.f3);
    s += F.circ(c, b, 44, { fill: C.paper, c: C.ok, w: 2 }) + F.circ(c, b, 41, { c: C.navy, w: 1.6 });
    [[36, 14, 2.3], [27, 10, 3], [17, 7, 3.4], [7, 3, 3.6]].forEach(function (q, j) {
      for (k = 0; k < q[1]; k++) {
        var d = 360 * k / q[1] + j * 17, ctr = pol(c, b, q[0], d), po = pol(ctr[0], ctr[1], q[2] * 0.6, d), xi = pol(ctr[0], ctr[1], q[2] * 0.6, d + 180);
        s += F.circ(ctr[0], ctr[1], q[2] * 1.5, { fill: C.f1, c: C.navy, w: 0.8 }) + F.circ(po[0], po[1], q[2] * 0.7, { fill: C.or2, c: C.or, w: 0.6 }) + F.circ(xi[0], xi[1], q[2] * 0.7, { fill: C.f2, c: C.navy, w: 0.6 });
      }
    });
    s += B(a, 104, 'sunflower (dicot)', { s: 9.5 }) + T(a, 116, 'ring, open, pith') + B(c, 104, 'maize (monocot)', { s: 9.5 }) + T(c, 116, 'scattered, closed');
    return F.svg(220, 124, s, 'T.S. of a sunflower stem with eight open bundles in a ring round a pith, beside a maize stem with many closed bundles scattered in the ground tissue, smaller and closer together near the edge');
  }
  function figStemTS() {
    var cx = 62, cy = 62, s = '', k;
    [80, 130, 200, 250, 300].forEach(function (d) { var p = pol(cx, cy, 52, d), q = pol(cx, cy, 59, d + 2); s += F.line(p[0], p[1], q[0], q[1], { c: C.ok, w: 1.2 }); });
    s += F.circ(cx, cy, 52, { fill: C.paper, c: C.ok, w: 2 }) + F.circ(cx, cy, 47, { c: C.or, w: 4 }) + cellRing(cx, cy, 40, 22, 2.6, C.paper, C.f3);
    s += F.circ(cx, cy, 35, { c: C.amber, w: 1.6, dash: 1 });
    for (k = 0; k < 8; k++) { var d = 22.5 + 45 * k, cap = pol(cx, cy, 31, d); s += F.circ(cap[0], cap[1], 2, { fill: C.navy, c: C.navy, w: 0.6 }) + miniBundle(cx, cy, 22, d, 4.4, 1); }
    s += cellRing(cx, cy, 8, 6, 3, C.paper, C.f3);
    var ep = pol(cx, cy, 52, 45), hy = pol(cx, cy, 47, 30), en = pol(cx, cy, 35, 12), bu = pol(cx, cy, 22 + 4, -22.5), mr = pol(cx, cy, 22, -45), pi = pol(cx, cy, 8, -60);
    s += fan([[ep[0], ep[1], 'epidermis, hairs'], [hy[0], hy[1], 'hypodermis (collenchyma)'], [en[0], en[1], 'endodermis (starch sheath)'], [bu[0], bu[1], 'bundle: open, in a ring'], [mr[0], mr[1], 'medullary ray'], [pi[0], pi[1], 'pith']], 124, 12, 116);
    return F.svg(260, 126, s, 'T.S. of a dicot (sunflower) stem: epidermis with hairs, collenchyma hypodermis, cortex, a starch sheath, a ring of open vascular bundles with medullary rays between them, and a large pith');
  }
  function figBundles() {
    var s = '', a = 98, c = 198;
    // open bundle (dicot stem)
    s += F.rect(a - 22, 12, 44, 6, { r: 3, fill: C.navy, c: C.navy, w: 1 }) + F.rect(a - 24, 20, 48, 18, { r: 6, fill: C.or2, c: C.or, w: 1.1 });
    s += F.line(a - 24, 42, a + 24, 42, { c: C.ok, w: 1.8, dash: 1 });
    [[a - 11, 54, 6.5], [a + 11, 54, 6.5], [a, 70, 4.2], [a, 82, 2.6]].forEach(function (q) { s += F.circ(q[0], q[1], q[2], { fill: C.f2, c: C.navy, w: 1 }); });
    s += fan([[a - 20, 15, 'bundle cap'], [a - 20, 29, 'phloem'], [a - 22, 42, 'cambium'], [a - 16, 54, 'metaxylem'], [a - 2, 82, 'protoxylem']], 62, 12, 88, 'end');
    s += B(a - 10, 104, 'open: dicot stem', { s: 9.5 });
    // closed bundle (monocot stem)
    s += F.ell(c, 52, 30, 44, C.paper, C.navy) + F.ell(c, 52, 27, 41, 'none', C.navy);
    s += F.rect(c - 16, 16, 32, 18, { r: 6, fill: C.or2, c: C.or, w: 1.1 });
    s += F.circ(c - 13, 50, 6.5, { fill: C.f2, c: C.navy, w: 1 }) + F.circ(c + 13, 50, 6.5, { fill: C.f2, c: C.navy, w: 1 }) + F.circ(c, 66, 3, { fill: C.f2, c: C.navy, w: 1 }) + F.ell(c, 80, 8, 6, C.water, C.navy);
    s += fan([[c + 24, 30, 'sheath'], [c + 12, 24, 'phloem'], [c + 19, 50, 'xylem'], [c + 7, 80, 'lacuna']], 236, 16, 84, 'start');
    s += B(c + 4, 104, 'closed: maize stem', { s: 9.5 });
    s += T(148, 116, 'no cambium in a closed bundle', { s: 9, c: C.mut });
    return F.svg(272, 122, s, 'an open bundle of a dicot stem with a bundle cap, phloem, a strip of cambium and xylem with the protoxylem innermost, beside a closed bundle of the maize stem in a bundle sheath, with no cambium and a water-filled lacuna below the xylem');
  }
  function figLeafTS() {
    var s = '', x, k, X1 = 128;
    s += F.line(6, 11, X1, 11, { c: C.amber, w: 2.4 });
    for (x = 6; x < X1; x += 11) s += F.rect(x, 13, 11, 8, { fill: C.paper, c: C.f3, w: 0.8 });
    for (x = 7; x < X1 - 6; x += 9.5) { s += F.rect(x, 23, 8, 28, { r: 3, fill: C.ok2, c: C.ok, w: 0.9 }); for (k = 0; k < 3; k++) s += F.dot(x + 4, 29 + k * 8, C.ok, 1.3); }
    [[14, 60], [30, 64], [50, 58], [66, 66], [20, 78], [56, 80], [124, 62], [122, 82], [8, 90], [64, 92], [118, 94], [30, 92]].forEach(function (p) { s += F.circ(p[0], p[1], 5.2, { fill: C.ok2, c: C.ok, w: 0.9 }); });
    s += F.circ(94, 76, 15, { fill: C.paper, c: C.ok, w: 1.4 });
    [[88, 69], [95, 66], [102, 70]].forEach(function (p) { s += F.circ(p[0], p[1], 3, { fill: C.f2, c: C.navy, w: 0.9 }); });
    s += F.ell(94, 83, 9, 4.5, C.or2, C.or);
    for (x = 6; x < X1; x += 11) { if (x > 34 && x < 50) continue; s += F.rect(x, 100, 11, 7, { fill: C.paper, c: C.f3, w: 0.8 }); }
    s += F.ell(39, 103.5, 4.2, 3.4, C.ok2, C.ok) + F.ell(47, 103.5, 4.2, 3.4, C.ok2, C.ok) + F.line(6, 108.5, X1, 108.5, { c: C.amber, w: 1 });
    s += lead(43, 106, 43, 120, 'stoma', 'middle', { s: 9 });
    s += fan([[120, 11, 'thick cuticle'], [118, 17, 'upper epidermis'], [116, 37, 'palisade parenchyma'], [102, 70, 'xylem (upper side)'], [100, 83, 'phloem (lower side)'], [122, 82, 'spongy parenchyma'], [118, 103, 'lower epidermis']], 138, 8, 112);
    return F.svg(244, 128, s, 'T.S. of a dicot (sunflower) leaf: a thick cuticle and upper epidermis, upright palisade cells full of chloroplasts, loose spongy cells with air spaces, a vein with xylem towards the upper side and phloem towards the lower side, and a lower epidermis with a stoma');
  }
  function figChloro() {
    var cx = 84, cy = 62, s = '';
    s += F.ell(cx, cy, 76, 48, C.ok2, C.ok) + F.ell(cx, cy, 71, 43, C.ok2, C.ok);
    var G = [[34, 56], [60, 80], [84, 44], [108, 74], [132, 54]], k;
    G.forEach(function (g, j) { if (j < G.length - 1) s += F.line(g[0] + 6, g[1] + 6, G[j + 1][0] - 6, G[j + 1][1] + 6, { c: C.ok, w: 1.2 }); });
    G.forEach(function (g) { for (k = 0; k < 4; k++) s += F.rect(g[0] - 8, g[1] - 2 + k * 4.4, 16, 3.4, { r: 1.5, fill: C.ok, c: C.navy, w: 0.4 }); });
    s += F.ell(40, 84, 7, 4.5, '#fff', C.mut) + F.path('M104 30 q4 -5 8 0 t8 0 t8 0', { c: C.vio, w: 1.1 });
    [[60, 32], [70, 98], [120, 96], [150, 70], [24, 70]].forEach(function (p) { s += F.dot(p[0], p[1], C.navy, 1.2); });
    var om = [cx + 76 * Math.cos(0.62), cy - 48 * Math.sin(0.62)];
    var im = [cx + 71 * Math.cos(0.3), cy - 43 * Math.sin(0.3)];
    s += fan([[om[0], om[1], 'outer membrane'], [im[0], im[1], 'inner membrane'], [138, 52, 'granum (light)'], [116, 76, 'thylakoid'], [142, 82, 'stroma (dark)']], 168, 18, 100);
    s += lead(40, 87, 30, 122, 'starch grain', 'middle') + lead(72, 68, 104, 122, 'stroma lamella', 'middle');
    return F.svg(252, 130, s, 'a chloroplast with an outer and an inner membrane, stacks of thylakoids called grana joined by stroma lamellae, and the stroma with a starch grain, DNA and ribosomes; the light reaction is in the grana and the dark reaction in the stroma');
  }
  function figPhoto() {
    var s = '';
    s += F.circ(16, 14, 8, { fill: C.amber, c: C.amber, w: 1 }) + F.arrow(26, 20, 44, 34, { c: C.amber, w: 1.6, h: 5 }) + T(30, 6, 'light', { a: 'start', s: 9, c: C.amber, b: 1 });
    s += F.rect(4, 36, 100, 40, { r: 6, fill: C.ok2, c: C.ok, w: 1.4 }) + B(54, 49, 'Light reaction', { s: 10, c: C.ok }) + T(54, 63, 'grana, thylakoids', { s: 9 });
    s += F.rect(140, 36, 100, 40, { r: 6, fill: C.or2, c: C.or, w: 1.4 }) + B(190, 49, 'Dark reaction', { s: 10, c: C.or }) + T(190, 63, 'stroma, Calvin cycle', { s: 8.5 });
    s += F.arrow(104, 46, 140, 46, { c: C.navy, w: 1.6, h: 6 }) + T(122, 27, 'ATP, NADPH₂', { s: 9, c: C.navy, b: 1 });
    s += F.arrow(140, 68, 104, 68, { c: C.mut, w: 1.2, h: 5 }) + T(122, 86, 'ADP, NADP', { s: 8.5, c: C.mut });
    s += F.arrow(24, 106, 24, 78, { c: C.blue, w: 1.6, h: 5 }) + T(24, 116, 'H₂O split', { s: 9, c: C.blue }) + F.arrow(82, 78, 82, 106, { c: C.ok, w: 1.6, h: 5 }) + T(82, 116, 'O₂ given out', { s: 9, c: C.ok });
    s += F.arrow(166, 106, 166, 78, { c: C.mut, w: 1.6, h: 5 }) + T(166, 116, 'CO₂ in', { s: 9, c: C.mut }) + F.arrow(214, 78, 214, 106, { c: C.or, w: 1.6, h: 5 }) + T(214, 116, 'glucose', { s: 9, c: C.or, b: 1 });
    return F.svg(244, 124, s, 'photosynthesis in two phases: the light reaction in the grana splits water, gives out oxygen and makes ATP and NADPH2; the dark reaction in the stroma uses them to fix carbon dioxide into glucose');
  }
  function figResp() {
    var s = '', cx = 162, cy = 64, k;
    s += F.rect(4, 6, 66, 112, { r: 8, fill: C.f1, c: C.f3, w: 1 }) + T(37, 16, 'cytoplasm', { s: 9, c: C.mut });
    s += B(37, 32, 'glucose', { s: 9.5 }) + F.arrow(37, 39, 37, 69, { c: C.navy, w: 1.6, h: 5 }) + T(37, 79, '2 pyruvic', { s: 9 }) + T(37, 90, 'acid', { s: 9 });
    s += B(37, 106, 'glycolysis', { s: 9, c: C.navy });
    s += F.arrow(58, 84, 92, 74, { c: C.navy, w: 1.4, h: 5 });
    s += F.ell(cx, cy, 70, 46, C.or2, C.or);
    var inner = 'M' + (cx - 64) + ' ' + cy + ' A64 40 0 0 1 ' + (cx + 64) + ' ' + cy + ' A64 40 0 0 1 ' + (cx - 64) + ' ' + cy + ' Z';
    s += F.path(inner, { c: C.or, w: 1.2, fill: C.paper });
    for (k = 0; k < 5; k++) {
      var x = cx - 40 + k * 20, top = k % 2 === 0, yb = cy + (top ? -1 : 1) * 40 * Math.sqrt(1 - Math.pow((x - cx) / 64, 2)), y2 = top ? yb + 22 : yb - 22;
      s += F.path('M' + r1(x - 3) + ' ' + r1(yb) + ' L' + r1(x - 3) + ' ' + r1(y2) + ' Q' + r1(x) + ' ' + r1(y2 + (top ? 5 : -5)) + ' ' + r1(x + 3) + ' ' + r1(y2) + ' L' + r1(x + 3) + ' ' + r1(yb), { c: C.or, w: 1.2 });
    }
    s += T(cx, cy - 6, 'matrix:', { s: 9, c: C.navy, b: 1 }) + T(cx, cy + 6, 'Krebs cycle', { s: 9, c: C.navy, b: 1 });
    s += lead(cx + 20, cy + 24, cx + 30, 122, 'cristae: ETC', 'middle') + lead(cx - 44, 28.5, cx - 60, 10, 'outer membrane', 'start');
    return F.svg(240, 128, s, 'aerobic respiration in three places: glycolysis in the cytoplasm turns glucose into two pyruvic acid; the Krebs cycle runs in the matrix of the mitochondrion; the electron transport chain sits on the inner membrane folded into cristae');
  }
  function figATP() {
    var s = '', x0 = 58, k = 3.5;
    s += T(x0 - 4, 26, 'aerobic', { a: 'end', s: 9.5, b: 1, c: C.navy });
    s += F.rect(x0, 18, 8 * k, 16, { fill: C.navy, c: C.navy, w: 0.8 }) + F.rect(x0 + 8 * k, 18, 6 * k, 16, { fill: C.teal, c: C.teal, w: 0.8 }) + F.rect(x0 + 14 * k, 18, 24 * k, 16, { fill: C.ok, c: C.ok, w: 0.8 });
    s += T(x0 + 4 * k, 26, '8', { s: 9, c: '#fff', b: 1 }) + T(x0 + 11 * k, 26, '6', { s: 9, c: '#fff', b: 1 }) + T(x0 + 26 * k, 26, '24', { s: 9, c: '#fff', b: 1 }) + T(x0 + 38 * k + 4, 26, '38 ATP', { a: 'start', s: 9.5, b: 1, c: C.ok });
    s += T(x0, 46, 'glycolysis 8 + link 6 + Krebs 24', { a: 'start', s: 8.5, c: C.mut });
    s += T(x0 - 4, 72, 'anaerobic', { a: 'end', s: 9.5, b: 1, c: C.navy }) + F.rect(x0, 64, 2 * k, 16, { fill: C.amber, c: C.amber, w: 0.8 }) + T(x0 + 2 * k + 4, 72, '2 ATP (glycolysis only)', { a: 'start', s: 9.5, b: 1, c: C.amber });
    s += F.line(x0, 10, x0, 88, { c: C.mut, w: 1 }) + T(112, 102, 'bars to scale: ATP per glucose', { s: 9, c: C.mut });
    return F.svg(234, 110, s, 'ATP from one glucose drawn to scale: aerobic respiration 38 (8 from glycolysis, 6 from forming acetyl CoA, 24 from the Krebs cycle), anaerobic respiration only 2');
  }
  function figCycle() {
    var s = '', k, a = 56, b = 84, c = 184;
    s += F.circ(20, 20, 10, { fill: C.amber, c: C.amber, w: 1 });
    for (k = 0; k < 8; k++) { var p = pol(20, 20, 13, 45 * k), q = pol(20, 20, 17, 45 * k); s += F.line(p[0], p[1], q[0], q[1], { c: C.amber, w: 1.2 }); }
    s += F.arrow(30, 32, 44, 58, { c: C.amber, w: 1.6, h: 5 }) + T(40, 10, 'sunlight', { a: 'start', s: 9, c: C.amber, b: 1 });
    s += F.ell(a, b, 34, 22, C.ok2, C.ok);
    [[a - 16, b - 4], [a, b + 4], [a + 16, b - 4]].forEach(function (g) { for (k = 0; k < 3; k++) s += F.rect(g[0] - 6, g[1] - 5 + k * 3.6, 12, 2.8, { r: 1, fill: C.ok, c: C.ok, w: 0.3 }); });
    s += F.ell(c, b, 34, 22, C.or2, C.or);
    for (k = 0; k < 4; k++) { var x = c - 18 + k * 12; s += F.line(x, b + (k % 2 ? 18 : -18), x, b + (k % 2 ? 4 : -4), { c: C.or, w: 1.6 }); }
    s += F.path('M88 70 Q120 34 152 70', { c: C.navy, w: 1.6 }) + F.arrow(150, 66, 153, 71, { c: C.navy, w: 1.6, h: 6 }) + T(120, 40, 'glucose + O₂', { s: 9.5, c: C.navy, b: 1 });
    s += F.arrow(152, 98, 90, 98, { c: C.mut, w: 1.6, h: 6 }) + T(121, 90, 'CO₂ + H₂O', { s: 9.5, c: C.mut, b: 1 });
    s += F.arrow(206, 64, 216, 30, { c: C.or, w: 1.6, h: 6 }) + T(204, 20, 'energy (ATP)', { s: 9, c: C.or, b: 1 });
    s += T(a, 118, 'chloroplast', { s: 9.5 }) + B(a, 131, 'photosynthesis', { s: 9.5, c: C.ok }) + T(c, 118, 'mitochondrion', { s: 9.5 }) + B(c, 131, 'respiration', { s: 9.5, c: C.or });
    return F.svg(240, 140, s, 'the energy cycle of a plant: the chloroplast uses sunlight to build glucose and oxygen from carbon dioxide and water; the mitochondrion breaks glucose down again with oxygen, releasing ATP, carbon dioxide and water');
  }

  window.SX = {
    studio: 'tnscience10', id: 'u12',

    tips: {
      title: 'Plant Anatomy and Plant Physiology',
      tagline: 'Read every section from the outside in, then follow the energy from light to ATP.',
      about: { text: 'The plant body is built from <b>three tissue systems</b>: epidermal, ground and vascular. Their arrangement differs in the <b>root, stem and leaf</b> of dicots and monocots, and the exam asks you to draw and compare these sections. Inside the leaf, the <b>chloroplast</b> stores the energy of light in glucose (<b>photosynthesis</b>), and the <b>mitochondrion</b> releases it as ATP (<b>respiration</b>).', fig: figCycle() },
      example: { text: 'Count the ATP from one glucose (take 1 NADH₂ = 3 ATP, 1 FADH₂ = 2 ATP). Glycolysis: $2 + 2 \\times 3 = 8$. Pyruvic acid to acetyl CoA: $2 \\times 3 = 6$. Krebs cycle (two turns): $2 + 6 \\times 3 + 2 \\times 2 = 24$. Total $8 + 6 + 24 = 38$ ATP. Without oxygen only $2$, so aerobic respiration gives $38 \\div 2 = 19$ times as much.', fig: figATP() },
      remember: ['Root: radial and exarch. Stem: conjoint and endarch', 'Light reaction in the grana, dark reaction in the stroma; the O₂ given out comes from water', 'Glycolysis in the cytoplasm, Krebs cycle in the matrix, electron transport chain on the inner membrane'],
      tips: [
        { icon: 'split', col: 'navy', title: 'Radial or conjoint', how: 'Look at one radius of the section. If xylem and phloem take turns on different radii, the bundle is radial (root). If both sit on the same radius, phloem outside, it is conjoint (stem and leaf).', fig: figRadial(),
          ex: ['Bean root: four xylem arms, four phloem patches between them: radial', 'Sunflower stem: phloem over xylem in each bundle: conjoint, collateral'] },
        { icon: 'compass', col: 'or', title: 'Exarch out, endarch in', how: 'The first-formed xylem (protoxylem) is the smallest. In a root it lies at the outer tip of each arm; in a stem it lies at the inner end of the bundle, towards the pith.', fig: figArch(),
          ex: ['Root: protoxylem near the pericycle, so exarch', 'Stem: protoxylem near the pith, so endarch'] },
        { icon: 'search', col: 'ok', title: 'Root: four arms or many', how: 'Count the xylem groups and look at the centre. Bean (dicot) is tetrarch with little or no pith. Maize (monocot) is polyarch round a large pith and has no secondary growth.', fig: figRoots(),
          ex: ['4 groups of xylem and no pith: dicot root', 'Many groups (polyarch) and a big pith: monocot root'] },
        { icon: 'target', col: 'vio', title: 'Stem: ring or scattered', how: 'A ring of open bundles round a pith is a dicot stem (sunflower). Many closed bundles scattered in ground tissue, with no pith, is a monocot stem (maize).', fig: figStems(),
          ex: ['Collenchyma hypodermis and a starch sheath: sunflower', 'Sclerenchyma hypodermis and bundle sheaths: maize'] },
        { icon: 'layers', col: 'teal', title: 'Open means cambium', how: 'A strip of cambium between phloem and xylem makes the bundle open, so it can form new xylem and phloem. No cambium means closed. Maize bundles also show a water-filled lacuna.', fig: figBundles(),
          ex: ['Dicot stem: conjoint, collateral, open, endarch', 'Monocot stem: conjoint, collateral, closed, endarch'] },
        { icon: 'leaf', col: 'ok', title: 'Leaf: palisade up, spongy down', how: 'In a dicot leaf the upright palisade cells sit under the upper epidermis and the loose spongy cells lie below. The xylem of each vein faces the upper surface.', fig: figLeafTS(),
          ex: ['Sunflower leaf: dorsiventral, more stomata below', 'Grass leaf: isobilateral, mesophyll not divided, bulliform cells above'] },
        { icon: 'eye', col: 'amber', title: 'Plates for light, soup for dark', how: 'Pigments sit on the thylakoid membranes, piled into grana, so the light reaction happens there. The enzymes are in the fluid stroma, so the dark reaction (Calvin cycle) happens there.', fig: figChloro(),
          ex: ['Site of photolysis of water: grana (thylakoids)', 'Site of CO₂ fixation: stroma'] },
        { icon: 'scale', col: 'navy', title: 'Count the atoms in photosynthesis', how: 'Use the full equation: 6CO₂ + 12H₂O gives C₆H₁₂O₆ + 6O₂ + 6H₂O. Each side has 6 C, 24 H and 24 O. Multiply every number by the glucose count.', fig: figPhoto(),
          ex: ['3 glucose: $3 \\times 6 = 18$ CO₂ and $3 \\times 12 = 36$ H₂O used', '$3 \\times 6 = 18$ O₂ given out, all from the split water'] },
        { icon: 'flame', col: 'or', title: 'Three stages, three sites', how: 'Glycolysis splits glucose in the cytoplasm without oxygen. The Krebs cycle releases CO₂ in the matrix. The electron transport chain on the inner membrane hands electrons to O₂, forming water and most of the ATP.', fig: figResp(),
          ex: ['Yeast without O₂: C₆H₁₂O₆ → 2C₂H₅OH + 2CO₂ + energy', '5 glucose: aerobic $5 \\times 38 = 190$ ATP, anaerobic $5 \\times 2 = 10$ ATP'] }
      ],
      types: { title: 'How the unit is asked in the SSLC paper', items: [
        { name: '1 mark (Part I)', note: 'Site of the light or dark reaction, the tissue that carries water, the end products of respiration, tetrarch or polyarch' },
        { name: '2 marks (Part II)', note: 'Radial and conjoint bundles, open and closed bundles, the assimilatory power, glycolysis' },
        { name: '4 marks (Part III)', note: 'Dicot and monocot root or stem differences, the T.S. of a dicot leaf, aerobic and anaerobic respiration', fig: figRootTS() },
        { name: '7 marks (Part IV)', note: 'The chloroplast with a labelled diagram and the two reactions of photosynthesis, or the three stages of aerobic respiration', fig: figChloro() }
      ] },
      checklist: ['Can you name the three tissue systems and place each part of a section in one?', 'Can you draw and label the T.S. of a dicot root, a dicot stem and a dicot leaf?', 'Can you give four differences between the dicot and monocot root, and between the two stems?', 'Can you draw the chloroplast and write where the light and dark reactions happen?', 'Can you write the equations of photosynthesis and respiration and account for 38 ATP?'],
      motto: 'Outside in for the section, light to ATP for the energy.'
    },

    map: {
      title: 'Plant Anatomy and Plant Physiology',
      theme: 'Tissues build the plant; light energy runs it',
      big: 'Three tissue systems are arranged one way in roots (radial, exarch) and another in stems and leaves (conjoint, endarch). In the leaf the chloroplast traps light to make glucose, and every living cell breaks glucose down in its mitochondria to release ATP.',
      hub: { name: 'Energy in the plant', fig: figCycle(), f: ['6CO₂ + 12H₂O → C₆H₁₂O₆ + 6O₂ + 6H₂O', 'C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O + energy', 'Aerobic $38$ ATP, anaerobic $2$ ATP per glucose'] },
      nodes: [
        { name: 'Tissue systems', fig: figTissue(), key: 'Epidermal, ground, vascular', note: 'Grouping by Sachs: skin, filling, pipes.' },
        { name: 'The root', fig: figRootTS(), key: 'Radial, exarch', note: 'Bean tetrarch, no pith; maize polyarch, large pith.' },
        { name: 'The stem', fig: figStemTS(), key: 'Conjoint, collateral, endarch', note: 'Sunflower: ring, open. Maize: scattered, closed.' },
        { name: 'The leaf', fig: figLeafTS(), key: 'Palisade over spongy', note: 'Dicot dorsiventral; grass isobilateral.' },
        { name: 'The chloroplast', fig: figChloro(), key: 'Grana and stroma', note: 'Double membrane; pigments on the thylakoids.' },
        { name: 'Photosynthesis', fig: figPhoto(), key: 'Light reaction, then Calvin cycle', note: 'ATP and NADPH₂ are the assimilatory power.' },
        { name: 'Respiration', fig: figResp(), key: 'Glycolysis, Krebs cycle, ETC', note: 'Cytoplasm, matrix, inner membrane.' },
        { name: 'ATP yield', fig: figATP(), key: '$8 + 6 + 24 = 38$', note: 'Anaerobic stops after glycolysis: 2 ATP.' }
      ],
      links: [[0, 1, 'vascular tissue in the root is radial'], [0, 2, 'in the stem it is conjoint'], [2, 3, 'stem bundles run on into the veins'], [3, 4, 'palisade cells are packed with'], [4, 5, 'grana and stroma carry out'], [5, 6, 'the glucose made is broken down in'], [6, 7, 'the energy is counted as']],
      flow: { title: 'How to answer a section or process question', steps: ['Name the organ and the plant (bean root, sunflower stem, sunflower leaf)', 'Draw the outline and the layers from the outside in', 'Draw the bundles with phloem and xylem in their true places', 'Label with leader lines, one label per part', 'For a process, give the site, the steps in order and the products'] },
      numbers: [['3', 'tissue systems'], ['4', 'xylem arms in the bean root (tetrarch)'], ['6CO₂ + 12H₂O', 'used to make one glucose'], ['38 ATP', 'aerobic respiration of one glucose'], ['2 ATP', 'anaerobic respiration (glycolysis only)'], ['19 times', 'aerobic over anaerobic']],
      connect: { before: ['Class 9: cells and tissues'], after: ['Unit 14: how xylem and phloem transport water and food', 'Class 11 Botany: plant anatomy, photosynthesis and respiration in detail'] }
    }
  };
})();
