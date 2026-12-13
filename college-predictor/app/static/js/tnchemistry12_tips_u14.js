/* Chemistry Studio (TN Class 12), Unit 14 Biomolecules: tips and tricks page (drawn by renderTips in tnchemistry12_core.js). */
(function () {
  var F = window.TC12_FIG, C = F.C;
  function n(v) { return Math.round(v * 10) / 10; }
  function T(x, y, t, o) { o = o || {}; return F.lab(x, y, t, { c: o.c || C.ink, s: o.s || 11, a: o.a, b: o.b, it: o.it }); }
  function box(x, y, w, h, fill, c, r) { return F.rect(x, y, w, h, { fill: fill || '#fff', c: c || C.navy, w: 1.2, r: r == null ? 5 : r }); }
  function halo(x, y, w, h) { return '<rect x="' + n(x - w / 2) + '" y="' + n(y - h / 2) + '" width="' + n(w) + '" height="' + n(h) + '" fill="' + C.paper + '"/>'; }
  // the short inner line of a ring double bond on the side a-b, pulled towards the ring centre c
  function inner(a, b, c, k) {
    k = k || 3.2;
    var mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2, dx = c[0] - mx, dy = c[1] - my, d = Math.sqrt(dx * dx + dy * dy) || 1, ox = dx / d * k, oy = dy / d * k;
    return F.line(a[0] + (b[0] - a[0]) * 0.22 + ox, a[1] + (b[1] - a[1]) * 0.22 + oy, a[0] + (b[0] - a[0]) * 0.78 + ox, a[1] + (b[1] - a[1]) * 0.78 + oy, { c: C.ink, w: 1.3 });
  }
  // a Fischer projection: head, rows [left, right, colour of left, colour of right], tail
  function fischer(x, y0, head, rows, tail, dy) {
    var s = '', yEnd = y0 + dy * (rows.length + 1);
    s += F.line(x, y0 + 7, x, yEnd - 7, { c: C.ink, w: 1.5 });
    rows.forEach(function (r, i) {
      var y = y0 + dy * (i + 1);
      s += F.line(x - 15, y, x + 15, y, { c: C.ink, w: 1.5 });
      s += T(x - 18, y, r[0], { s: 10.5, b: 1, c: r[2] || C.navy, a: 'end' }) + T(x + 18, y, r[1], { s: 10.5, b: 1, c: r[3] || C.navy, a: 'start' });
    });
    return s + halo(x, y0, 30, 13) + T(x, y0, head, { s: 10.5, b: 1, c: C.navy }) + halo(x, yEnd, 40, 13) + T(x, yEnd, tail, { s: 10.5, b: 1, c: C.navy });
  }
  // a Haworth pyranose ring scaled by sx, sy; subs = { C1: [up, down, colour of up, colour of down], ... }
  function haworth(ox, oy, sx, sy, subs, L) {
    var P = { C5: [24, 0], O: [76, 0], C1: [100, 22], C2: [76, 44], C3: [24, 44], C4: [0, 22] }, s = '', k, ord = ['C5', 'O', 'C1', 'C2', 'C3', 'C4'];
    function p(c) { return [ox + P[c][0] * sx, oy + P[c][1] * sy]; }
    for (k = 0; k < 6; k++) { var a = p(ord[k]), b = p(ord[(k + 1) % 6]); s += F.line(a[0], a[1], b[0], b[1], { c: C.ink, w: k >= 2 && k <= 4 ? 3 : 1.5 }); }
    s += halo(p('O')[0], p('O')[1], 11, 11) + T(p('O')[0], p('O')[1], 'O', { s: 10.5, b: 1, c: C.bad });
    Object.keys(subs).forEach(function (c) {
      var q = p(c), u = subs[c];
      if (u[0]) s += F.line(q[0], q[1], q[0], q[1] - L, { c: C.ink, w: 1.3 }) + T(q[0], q[1] - L - 6, u[0], { s: 10, b: 1, c: u[2] || C.navy });
      if (u[1]) s += F.line(q[0], q[1], q[0], q[1] + L, { c: C.ink, w: 1.3 }) + T(q[0], q[1] + L + 6, u[1], { s: 10, b: 1, c: u[3] || C.navy });
    });
    return s;
  }

  // about: every big biomolecule is small units joined with loss of water
  var about = (function () {
    var R = [['glucose', 'C–O–C', 'starch'], ['amino acid', '–CO–NH–', 'protein'], ['nucleotide', '–O–P–O–', 'DNA, RNA'], ['fatty acid', '–CO–O–', 'fat, oil']], s = '';
    R.forEach(function (r, i) {
      var y = 18 + i * 27;
      s += T(4, y, r[0], { s: 10.5, b: 1, c: C.navy, a: 'start' });
      s += F.arrow(68, y + 4, 114, y + 4, { c: C.mut, h: 5, w: 1.3 }) + T(91, y - 5, r[1], { s: 10, b: 1, c: C.or });
      s += T(120, y + 1, r[2], { s: 10.5, b: 1, c: C.ok, a: 'start' });
    });
    s += box(18, 112, 140, 18, C.f1, C.navy, 9) + T(88, 121.5, '−H₂O to join, +H₂O to split', { s: 10, b: 1, c: C.navy });
    return F.svg(176, 134, s, 'glucose joins by glycosidic links into starch, amino acids by peptide links into proteins, nucleotides by phosphodiester links into nucleic acids, fatty acids by ester links into fats');
  })();

  // example: sucrose hydrolysed; bromine water tells the two halves apart
  var ex = (function () {
    var s = '';
    s += box(46, 4, 76, 22, C.f1, C.navy, 11) + T(84, 15.5, 'X: C₁₂H₂₂O₁₁', { s: 10.5, b: 1, c: C.navy });
    s += F.arrow(70, 28, 42, 52, { c: C.mut, h: 5, w: 1.3 }) + F.arrow(98, 28, 126, 52, { c: C.mut, h: 5, w: 1.3 }) + T(84, 42, 'H₃O⁺', { s: 10, c: C.mut });
    s += T(40, 62, 'Y', { s: 12, b: 1, c: C.navy }) + T(128, 62, 'Z', { s: 12, b: 1, c: C.navy });
    s += T(84, 80, 'Br₂ water', { s: 10, b: 1, c: C.or });
    s += F.rect(32, 72, 16, 20, { fill: '#ffffff', c: C.mut, w: 1.2, r: 3 }) + F.rect(120, 72, 16, 20, { fill: '#e8a33d', c: C.mut, w: 1.2, r: 3 });
    s += T(40, 102, 'decolourised', { s: 10, c: C.ok }) + T(128, 102, 'colour stays', { s: 10, c: C.bad });
    s += T(40, 118, 'glucose', { s: 11, b: 1, c: C.ok }) + T(128, 118, 'fructose', { s: 11, b: 1, c: C.navy });
    return F.svg(168, 126, s, 'sucrose is hydrolysed to glucose and fructose; glucose decolourises bromine water, fructose does not');
  })();

  // tip 1: right in Fischer is down in Haworth
  var f2h = (function () {
    var O = C.or, s = '';
    s += fischer(40, 12, 'CHO', [['H', 'OH', null, O], ['HO', 'H'], ['H', 'OH', null, O], ['H', 'OH', null, O]], 'CH₂OH', 16);
    s += F.arrow(78, 52, 92, 52, { c: C.mut, h: 5, w: 1.3 });
    s += haworth(94, 40, 0.86, 1.15, { C5: ['CH₂OH', null], C4: [null, 'OH', null, O], C3: ['OH', null], C2: [null, 'OH', null, O], C1: [null, 'OH', null, C.vio] }, 12);
    s += T(40, 124, 'right', { s: 10.5, b: 1, c: O }) + T(140, 124, 'down', { s: 10.5, b: 1, c: O });
    return F.svg(196, 132, s, 'D-glucose: groups on the right of the Fischer projection point down in the Haworth ring; the alpha anomer has C1-OH down');
  })();

  // tip 2: hemiacetal carbon (free) or glycoside carbon (locked)
  var anom = (function () {
    var s = '';
    function half(x, last, col) {
      var t = F.path('M' + (x - 6) + ' 72 L' + (x - 22) + ' 62 L' + (x - 22) + ' 40 L' + (x - 6) + ' 30', { c: C.mut, w: 1.4, dash: 1 });
      t += F.line(x - 6, 30, x + 10, 40, { c: C.ink, w: 1.6 }) + F.line(x + 10, 40, x + 10, 62, { c: C.ink, w: 1.6 }) + F.line(x + 10, 62, x - 6, 72, { c: C.ink, w: 1.6 });
      t += F.atom(x + 10, 40, 'O', { s: 11, r: 6, c: C.bad }) + F.line(x + 10, 62, x + 28, 62, { c: C.ink, w: 1.6 }) + F.atom(x + 34, 62, 'O', { s: 11, r: 6, c: C.bad }) + F.line(x + 40, 62, x + 48, 62, { c: C.ink, w: 1.6 });
      t += T(x + 50, 62, last, { s: 11, b: 1, c: col, a: 'start' });
      t += '<circle cx="' + (x + 10) + '" cy="62" r="4" fill="' + col + '"/>';
      return t;
    }
    s += half(28, 'H', C.ok) + half(122, 'R', C.bad);
    s += T(94, 12, 'dot: anomeric C, next to ring O', { s: 10, c: C.mut });
    s += T(44, 96, 'hemiacetal', { s: 10.5, b: 1, c: C.ok }) + T(44, 110, 'free: reducing', { s: 10, c: C.ok });
    s += T(140, 96, 'glycoside', { s: 10.5, b: 1, c: C.bad }) + T(140, 110, 'locked: not', { s: 10, c: C.bad });
    return F.svg(188, 118, s, 'an anomeric carbon bonded to the ring oxygen and an OH group is free and reducing; bonded to the ring oxygen and an O-R link it is locked and non-reducing');
  })();

  // tip 3: chiral carbons starred in an aldohexose and a ketohexose
  var star = (function () {
    var A = ['CHO', 'C*HOH', 'C*HOH', 'C*HOH', 'C*HOH', 'CH₂OH'], K = ['CH₂OH', 'C=O', 'C*HOH', 'C*HOH', 'C*HOH', 'CH₂OH'], s = '';
    function col(x, L, title, res) {
      var t = T(x, 10, title, { s: 10, b: 1, c: C.mut });
      L.forEach(function (v, i) {
        var y = 26 + i * 14, ch = v.indexOf('*') >= 0;
        if (ch) t += F.rect(x - 24, y - 6.5, 48, 13, { fill: C.or2, c: 'none', w: 0, r: 3 });
        t += T(x, y, v, { s: 10.5, b: 1, c: ch ? C.or : C.navy });
      });
      return t + T(x, 116, res, { s: 11, b: 1, c: C.ok });
    }
    s += col(44, A, 'aldohexose', '2⁴ = 16') + col(124, K, 'ketohexose', '2³ = 8');
    return F.svg(168, 124, s, 'aldohexose has four chiral carbons, 16 optical isomers; ketohexose has three, 8 optical isomers');
  })();

  // tip 4: the see-saw between beta (+18.7) and alpha (+112)
  var lever = (function () {
    function X(v) { return n(18 + (v - 18.7) * 130 / 93.3); }
    var s = F.line(X(18.7), 46, X(112), 46, { c: C.navy, w: 2.4 });
    s += '<circle cx="' + X(18.7) + '" cy="46" r="6" fill="' + C.navy + '"/><circle cx="' + X(112) + '" cy="46" r="6" fill="' + C.vio + '"/>';
    s += '<path d="M' + X(52.5) + ' 50 l-7 13 h14 z" fill="' + C.or + '"/>';
    s += T(X(18.7), 30, 'β', { s: 12, b: 1, c: C.navy }) + T(X(112), 30, 'α', { s: 12, b: 1, c: C.vio }) + T(X(52.5), 30, 'mix', { s: 10.5, b: 1, c: C.or });
    s += T(X(18.7), 76, '+18.7°', { s: 10, c: C.navy }) + T(X(52.5), 76, '+52.5°', { s: 10, b: 1, c: C.or }) + T(X(112), 76, '+112°', { s: 10, c: C.vio });
    s += F.path('M' + X(18.7) + ' 12 v-4 H' + X(52.5) + ' v4', { c: C.mut, w: 1 }) + F.path('M' + X(52.5) + ' 12 v-4 H' + X(112) + ' v4', { c: C.mut, w: 1 });
    s += halo((+X(18.7) + +X(52.5)) / 2, 8, 24, 10) + T((+X(18.7) + +X(52.5)) / 2, 8, '33.8', { s: 10, c: C.mut });
    s += halo((+X(52.5) + +X(112)) / 2, 8, 24, 10) + T((+X(52.5) + +X(112)) / 2, 8, '59.5', { s: 10, c: C.mut });
    s += T(84, 96, 'nearer β, so more β', { s: 10.5, b: 1, c: C.navy });
    return F.svg(168, 104, s, 'equilibrium glucose at +52.5 degrees lies 33.8 from beta and 59.5 from alpha, so the mixture is mostly beta');
  })();

  // tip 5: three amino acids, two peptide bonds, two waters lost
  var pep = (function () {
    var X = [42, 90, 138], N = ['Gly', 'Ala', 'Gly'], s = '';
    s += F.line(X[0], 54, X[2], 54, { c: C.or, w: 3 });
    [66, 114].forEach(function (x) {
      s += F.arrow(x, 44, x, 24, { c: C.teal, h: 5, w: 1.3 }) + T(x, 14, 'H₂O', { s: 10, b: 1, c: C.teal });
    });
    X.forEach(function (x, i) { s += '<circle cx="' + x + '" cy="54" r="15" fill="' + (i === 1 ? C.f2 : C.f1) + '" stroke="' + C.navy + '" stroke-width="1.4"/>' + T(x, 54.5, N[i], { s: 10.5, b: 1, c: C.navy }); });
    s += T(X[0] - 18, 54, 'H₂N', { s: 10, b: 1, c: C.mut, a: 'end' }) + T(X[2] + 17, 54, 'COOH', { s: 10, b: 1, c: C.mut, a: 'start' });
    s += T(90, 90, '3 units, 2 bonds, 2 H₂O', { s: 10.5, b: 1, c: C.or });
    return F.svg(184, 100, s, 'the tripeptide Gly-Ala-Gly: three amino acids joined by two peptide bonds with loss of two water molecules');
  })();

  // tip 6: one test for each pair, shown as test tubes
  var tests = (function () {
    var R = [['Br₂ water', ['glucose', '#ffffff', 1], ['fructose', '#e8a33d', 0]], ['Fehling', ['maltose', C.f2, 1, 1], ['sucrose', '#2f6fd6', 0]], ['iodine', ['starch', '#1f2a6b', 1], ['glucose', '#e9c46a', 0]]], s = '';
    function tube(x, y, fill, ppt) {
      var t = '<path d="M' + x + ' ' + y + ' v20 a6 6 0 0 0 12 0 v-20" fill="' + fill + '" stroke="' + C.mut + '" stroke-width="1.2"/>';
      if (ppt) t += '<path d="M' + x + ' ' + (y + 18) + ' v2 a6 6 0 0 0 12 0 v-2 z" fill="#b5401c"/>';
      return t;
    }
    R.forEach(function (r, i) {
      var y = 6 + i * 40;
      s += T(4, y + 14, r[0], { s: 10.5, b: 1, c: C.navy, a: 'start' });
      [r[1], r[2]].forEach(function (q, j) {
        var x = 62 + j * 58;
        s += tube(x, y, q[1], q[3]) + T(x + 16, y + 14, q[0], { s: 10, b: q[2], c: q[2] ? C.ok : C.mut, a: 'start' });
      });
    });
    return F.svg(184, 124, s, 'bromine water is decolourised by glucose but not fructose; Fehling solution gives a red precipitate with maltose but not sucrose; iodine turns blue with starch but not glucose');
  })();

  // tip 7: base composition bar and pairing with hydrogen-bond counts
  var dna = (function () {
    var B = [['A', 30, C.or], ['T', 30, C.or], ['G', 20, C.navy], ['C', 20, C.navy]], x = 8, s = '';
    B.forEach(function (b) {
      var w = b[1] * 1.6;
      s += F.rect(x, 6, w, 18, { fill: b[2], c: '#ffffff', w: 1, r: 2 }) + T(x + w / 2, 15.5, b[0], { s: 11, b: 1, c: '#ffffff' }) + T(x + w / 2, 33, b[1] + '%', { s: 10, b: 1, c: b[2] });
      x += w;
    });
    var top = ['A', 'T', 'G', 'C'], bot = ['T', 'A', 'C', 'G'], hb = [2, 2, 3, 3];
    s += T(22, 58, '5′', { s: 10.5, b: 1, c: C.mut }) + T(22, 98, '3′', { s: 10.5, b: 1, c: C.mut }) + T(146, 58, '3′', { s: 10.5, b: 1, c: C.mut }) + T(146, 98, '5′', { s: 10.5, b: 1, c: C.mut });
    top.forEach(function (t, i) {
      var xx = 46 + i * 26, k;
      s += T(xx, 58, t, { s: 12, b: 1, c: hb[i] === 3 ? C.navy : C.or }) + T(xx, 98, bot[i], { s: 12, b: 1, c: hb[i] === 3 ? C.navy : C.or });
      for (k = 0; k < hb[i]; k++) { var dx = (k - (hb[i] - 1) / 2) * 4.5; s += F.line(xx + dx, 67, xx + dx, 89, { c: C.mut, w: 1.1, dash: 1 }); }
    });
    s += T(84, 118, '2 + 2 + 3 + 3 = 10 H-bonds', { s: 10.5, b: 1, c: C.navy });
    return F.svg(168, 126, s, 'DNA with 30 percent adenine has 30 percent thymine and 20 percent each of guanine and cytosine; the strand ATGC pairs with TACG, antiparallel, with two hydrogen bonds per A-T and three per G-C');
  })();

  // types: the five bases (ring atoms drawn, H on ring carbons left out)
  function hexP(cx, cy, r) { var p = [], k, a; for (k = 0; k < 6; k++) { a = (-90 + 60 * k) * Math.PI / 180; p.push([n(cx + r * Math.cos(a)), n(cy + r * Math.sin(a))]); } return p; }
  function out(p, c, len) { var dx = p[0] - c[0], dy = p[1] - c[1], d = Math.sqrt(dx * dx + dy * dy); return [p[0] + dx / d * len, p[1] + dy / d * len, dx / d, dy / d]; }
  function sub(p, c, t, o) {
    o = o || {};
    var e = out(p, c, o.len || 9), lx = e[0] + e[2] * 6, ly = e[1] + e[3] * 6, a = Math.abs(e[2]) < 0.3 ? 'middle' : e[2] > 0 ? 'start' : 'end';
    if (a !== 'middle') lx = e[0] + e[2] * 2;
    var b = o.dbl ? F.bond(p[0], p[1], e[0], e[1], 2, { c: C.ink, g1: o.g || 0 }) : F.line(p[0] + e[2] * (o.g || 0), p[1] + e[3] * (o.g || 0), e[0], e[1], { c: C.ink, w: 1.3 });
    return b + T(lx, ly, t, { s: 10, b: 1, c: o.c || (t === 'O' ? C.bad : C.navy), a: a });
  }
  function Nat(p) { return F.atom(p[0], p[1], 'N', { s: 10, r: 5 }); }
  function pyrim(kind) {
    var c = [54, 31], P = hexP(c[0], c[1], 12), s = F.poly(P, { fill: 'none', c: C.ink, w: 1.4 });
    // P[0] C4 top, P[1] C5, P[2] C6, P[3] N1 bottom, P[4] C2, P[5] N3
    s += inner(P[1], P[2], c);
    if (kind === 'C') s += inner(P[5], P[0], c);
    s += sub(P[4], c, 'O', { dbl: 1 }) + sub(P[0], c, kind === 'C' ? 'NH₂' : 'O', { dbl: kind !== 'C' });
    if (kind === 'T') s += sub(P[1], c, 'CH₃', { c: C.ink });
    if (kind !== 'C') s += sub(P[5], c, 'H', { g: 5, len: 11 });
    s += sub(P[3], c, 'H', { g: 5, len: 9 });
    return s + Nat(P[3]) + Nat(P[5]);
  }
  function purine(kind) {
    var c = [44, 30], P = hexP(c[0], c[1], 12), s = '', k;
    // P[0] C6 top, P[1] C5, P[2] C4, P[3] N3, P[4] C2, P[5] N1; five ring C5, N7, C8, N9, C4
    var sx = P[1][0], s2 = 12, ap = s2 / (2 * Math.tan(Math.PI / 5)), R = s2 / (2 * Math.sin(Math.PI / 5)), pc = [sx + ap, c[1]], Q = [];
    for (k = 0; k < 5; k++) { var a = (216 + 72 * k) * Math.PI / 180; Q.push([n(pc[0] + R * Math.cos(a)), n(pc[1] + R * Math.sin(a))]); }
    // Q[0] C5, Q[1] N7, Q[2] C8, Q[3] N9, Q[4] C4
    s += F.poly(P, { fill: 'none', c: C.ink, w: 1.4 }) + F.poly(Q, { fill: 'none', c: C.ink, w: 1.4 });
    s += inner(P[1], P[2], c) + inner(P[3], P[4], c) + inner(Q[1], Q[2], pc);
    if (kind === 'A') s += inner(P[5], P[0], c) + sub(P[0], c, 'NH₂');
    else s += sub(P[0], c, 'O', { dbl: 1 }) + sub(P[4], c, 'H₂N') + sub(P[5], c, 'H', { g: 5, len: 11 });
    s += sub(Q[3], pc, 'H', { g: 5, len: 9 });
    return s + Nat(P[5]) + Nat(P[3]) + Nat(Q[1]) + Nat(Q[3]);
  }
  var tA = F.svg(110, 62, purine('A'), 'adenine, a purine with an amino group');
  var tG = F.svg(110, 62, purine('G'), 'guanine, a purine with a carbonyl and an amino group');
  var tC = F.svg(110, 62, pyrim('C'), 'cytosine, a pyrimidine with an amino group and a carbonyl');
  var tT = F.svg(110, 62, pyrim('T'), 'thymine, a pyrimidine with two carbonyls and a methyl group');
  var tU = F.svg(110, 62, pyrim('U'), 'uracil, a pyrimidine with two carbonyls');

  window.TC12_TIPS = {
    id: 'u14',
    title: 'Biomolecules',
    tagline: 'Right goes down, find the free anomeric carbon, count the water, pair A with T',
    about: { text: 'This unit is about the large molecules of life and the small units they are built from. Glucose units make starch and cellulose, amino acids make proteins, nucleotides make DNA and RNA, and fatty acids with glycerol make fats. Every link forms with loss of water and breaks on hydrolysis, so most questions ask which units, which link and which test.', fig: about },
    example: { text: 'A sugar X, C₁₂H₂₂O₁₁, does not reduce Fehling’s solution. Boiled with dilute acid it gives Y and Z, both C₆H₁₂O₆, and the solution turns laevorotatory. Y decolourises bromine water; Z does not. So Y is the aldose glucose, Z is the ketose fructose and X is sucrose, which cannot reduce because both anomeric carbons are tied up in its link.', fig: ex },
    remember: ['Right in Fischer is down in Haworth; –CH₂OH on C5 is up in every D-sugar', 'A free anomeric C–OH makes a sugar reducing', 'n amino acids: n − 1 peptide bonds and n − 1 H₂O lost', 'In DNA %A = %T and %G = %C, so %A + %G = 50%'],
    tips: [
      { icon: 'swap', col: 'navy', title: 'Fischer to Haworth: right goes down', fig: f2h,
        how: 'To draw the ring of a D-sugar, put each –OH that is on the <b>right</b> in the Fischer projection <b>below</b> the Haworth ring and each left one above it. The –CH₂OH on C5 always points up for a D-sugar. Only C1 is new: its –OH is down for α and up for β.',
        ex: ['D-glucose: C2 right, C3 left, C4 right, so in the ring C2 down, C3 up, C4 down', 'D-galactose differs only at C4 (left in Fischer), so its C4–OH points <b>up</b>', 'D-mannose differs only at C2 (left in Fischer), so its C2–OH points <b>up</b>'] },
      { icon: 'search', col: 'ok', title: 'Reducing or not? Find the anomeric carbon', fig: anom,
        how: 'The anomeric carbon (C1 in an aldose, C2 in fructose) is the only ring carbon joined to two oxygen atoms: the ring O and one more. If that second O carries an H, it is a hemiacetal: the ring can open and the sugar reduces Tollens and Fehling. If that O is the link to another sugar, the ring is locked.',
        ex: ['Maltose and lactose: the glucose unit on the right still has C1–OH, so both are <b>reducing</b>', 'Sucrose: glucose C1 and fructose C2 are both in the link, so it is <b>non-reducing</b>', 'After hydrolysis every anomeric carbon is free: invert sugar reduces Fehling'] },
      { icon: 'star', col: 'or', title: 'Count the chiral carbons, then use 2ⁿ', fig: star,
        how: 'In an open chain every inner CHOH is chiral; the end groups –CHO and –CH₂OH and the C=O are not. So an aldose with n carbons has n − 2 chiral carbons and a ketose has n − 3. Closing the ring makes the anomeric carbon chiral too, so add one.',
        ex: ['Aldohexose: 6 − 2 = 4 chiral carbons, $2^{4} = 16$ optical isomers', 'Aldopentose or ketohexose (open chain): 3 chiral carbons, $2^{3} = 8$', 'Glucopyranose ring: 4 + 1 = 5 chiral carbons, $2^{5} = 32$'] },
      { icon: 'scale', col: 'vio', title: 'Rotation of a mixture: a see-saw', fig: lever,
        how: 'A mixture rotates light by the weighted average of its parts. The fraction of one form is the distance of the mixture value from the <b>other</b> form divided by the whole gap. The mixture value always sits nearer the form there is more of.',
        ex: ['$x_{\\alpha} = \\frac{52.5 - 18.7}{112 - 18.7} = \\frac{33.8}{93.3} = 0.36$', 'Equilibrium glucose is about 36% α and 64% β', 'Invert sugar, equal masses: $\\frac{52.5 + (-92.4)}{2} \\approx -20°$, so laevo'] },
      { icon: 'plus', col: 'teal', title: 'Peptides: count the water lost', fig: pep,
        how: 'Each peptide bond joins two amino acids and gives off one H₂O. So the molar mass of a peptide is the sum of its amino acids minus 18 for every bond. Order matters, because the chain is read from the free –NH₂ end.',
        ex: ['Gly-Ala-Gly: 75 + 89 + 75 = 239', 'Two peptide bonds: $239 - 2 \\times 18 = 203$ g mol⁻¹', 'Glycine and alanine, each used once, give two different dipeptides: Gly-Ala and Ala-Gly'] },
      { icon: 'flask', col: 'amber', title: 'One test for each pair', fig: tests,
        how: 'Choose a reagent that only one of the two reacts with. Bromine water oxidises an aldose but not a ketose. Tollens and Fehling need a free anomeric carbon. Iodine gives a blue colour only with starch.',
        ex: ['Glucose decolourises bromine water; fructose does not (both reduce Fehling)', 'Maltose gives red Cu₂O with Fehling’s solution; sucrose does not', 'Starch turns iodine blue; glucose gives no blue colour'] },
      { icon: 'layers', col: 'navy', title: 'DNA sums: pair, then count', fig: dna,
        how: 'A always pairs with T and G with C, so in double-stranded DNA %A = %T and %G = %C, and the four add up to 100. For the partner strand, write each base’s partner and swap the 5′ and 3′ ends. Count two hydrogen bonds for each A–T pair and three for each G–C pair.',
        ex: ['30% A: T = 30%, so G + C = 40% and G = C = 20%', '5′-ATGCTTGA-3′ pairs with 3′-TACGAACT-5′', 'H-bonds: 5 A–T pairs × 2 + 3 G–C pairs × 3 = 19'] }
    ],
    types: { title: 'The five bases of nucleic acids', items: [
      { name: 'Adenine', note: 'purine: DNA and RNA', fig: tA },
      { name: 'Guanine', note: 'purine: DNA and RNA', fig: tG },
      { name: 'Cytosine', note: 'pyrimidine: DNA and RNA', fig: tC },
      { name: 'Thymine', note: 'pyrimidine: DNA only', fig: tT },
      { name: 'Uracil', note: 'pyrimidine: RNA only', fig: tU }
    ] },
    checklist: ['Turn a Fischer projection into a Haworth ring and back', 'Mark the anomeric carbon of sucrose, maltose and lactose and say reducing or not', 'Count chiral carbons and write the number of optical isomers', 'Work a mutarotation or invert sugar rotation sum', 'Find the molar mass of a small peptide', 'Write a complementary strand with its 5′ and 3′ ends and count the H-bonds'],
    motto: 'Lose water to build, add water to <b>break</b>'
  };
})();
