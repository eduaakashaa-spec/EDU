/* Science Studio (CBSE Class 10), Chapter 8 Heredity: Quick sheet, Tips and tricks and Infographic
   (drawn by static/js/studio_extras.js with the figure kit static/js/studio_figs.js; shapes in tools/studio_extras/check.js).
   NCERT Science Class 10 (rationalised), Chapter 8; agrees with the lesson page static/js/science10_ch8.js.
   Evolution is not in the rationalised NCERT chapter, so it is left out here. Diagrams are simplified schematics. */
(function () {
  var F = window.SX_FIG, C = F.C;
  var PINK = '#ffdede', YEL = '#ffe7a3', GRN = '#a8dcc0';
  function r1(v) { return Math.round(v * 10) / 10; }
  function T(x, y, t, o) { return F.lab(x, y, t, Object.assign({ s: 11, c: C.navy, b: 1 }, o || {})); }
  function N(x, y, t, o) { return F.lab(x, y, t, Object.assign({ s: 10, c: C.ink }, o || {})); }
  function blob(pts, o) {
    var n = pts.length, d = 'M' + r1(pts[0][0]) + ' ' + r1(pts[0][1]), i;
    for (i = 0; i < n; i++) {
      var p0 = pts[(i - 1 + n) % n], p1 = pts[i], p2 = pts[(i + 1) % n], p3 = pts[(i + 2) % n];
      d += ' C' + r1(p1[0] + (p2[0] - p0[0]) / 6) + ' ' + r1(p1[1] + (p2[1] - p0[1]) / 6) + ' ' + r1(p2[0] - (p3[0] - p1[0]) / 6) + ' ' + r1(p2[1] - (p3[1] - p1[1]) / 6) + ' ' + r1(p2[0]) + ' ' + r1(p2[1]);
    }
    return F.path(d + ' Z', o);
  }
  function rell(cx, cy, rx, ry, a, fill, c, w) { return '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + rx + '" ry="' + ry + '" transform="rotate(' + a + ' ' + cx + ' ' + cy + ')" fill="' + fill + '" stroke="' + c + '" stroke-width="' + (w || 1.4) + '"/>'; }
  function box(x, y, w, h, t, o) { o = o || {}; return F.rect(x, y, w, h, { r: 6, fill: o.fill || C.f1, c: o.c || C.navy, w: 1.3 }) + F.lab(x + w / 2, y + h / 2, t, { s: o.s || 10, b: 1, c: o.tc || C.navy }); }
  // a seed: round or wrinkled, yellow or green
  function seed(x, y, round, yellow, r) {
    r = r || 6;
    var o = { fill: yellow ? YEL : GRN, c: yellow ? C.amber : C.ok, w: 1.2 }, pts = [], k, a;
    if (round) return F.circ(x, y, r, o);
    for (k = 0; k < 10; k++) { a = k * Math.PI / 5; pts.push([x + (k % 2 ? r * 0.72 : r * 1.02) * Math.cos(a), y + (k % 2 ? r * 0.72 : r * 1.02) * Math.sin(a)]); }
    return blob(pts, o);
  }
  // a pea plant of height h standing on y
  function plant(x, y, h) {
    var s = F.line(x, y, x, y - h, { c: C.ok, w: 1.8 }), k, n = Math.max(1, Math.round(h / 12));
    for (k = 0; k < n; k++) { var yy = y - 6 - k * (h - 8) / n; s += rell(x - 5, yy, 5, 2, -25, C.ok2, C.ok, 1) + rell(x + 5, yy - 3, 5, 2, 25, C.ok2, C.ok, 1); }
    return s + F.circ(x, y - h - 2, 2.6, { fill: '#e9e2fb', c: C.vio, w: 1 });
  }
  function rod(x, y, h, col) { return F.rect(x - 2.2, y - h / 2, 4.4, h, { r: 2.2, fill: col, c: col, w: 0.8 }); }

  // ---- figures (each a function, so every place gets its own copy)
  function figAccum() {
    var s = '', mk = function (x, y, cols) {
      var t = F.circ(x, y, 11, { fill: C.f1, c: C.navy, w: 1.5 });
      cols.forEach(function (c, i) { t += F.dot(x - 4 + i * 8, y + (i % 2 ? 3 : -3), c, 2.6); });
      return t;
    };
    s += F.path('M100 25 L60 47 M100 25 L140 47 M60 69 L30 91 M60 69 L80 91 M140 69 L120 91 M140 69 L170 91', { c: C.mut, w: 1.2 });
    s += mk(100, 14, []) + mk(60, 58, [C.or]) + mk(140, 58, [C.ok]) + mk(30, 102, [C.or, C.vio]) + mk(80, 102, [C.or, C.teal]) + mk(120, 102, [C.ok, C.amber]) + mk(170, 102, [C.ok, C.bad]);
    s += N(150, 14, 'one parent', { a: 'start', s: 9, c: C.mut }) + N(100, 126, 'old differences kept, new ones added', { s: 9, c: C.mut });
    return F.svg(204, 132, s, 'variation builds up: each generation keeps the body design and the differences it inherited, and adds new small differences');
  }
  function figPea() {
    var s = '';
    s += N(4, 18, 'seed shape', { a: 'start', s: 9.5, b: 1, c: C.navy }) + seed(84, 18, 1, 1, 7) + N(100, 18, 'round', { a: 'start', s: 9.5 }) + seed(150, 18, 0, 1, 7) + N(164, 18, 'wrinkled', { a: 'start', s: 9.5 });
    s += N(4, 48, 'seed colour', { a: 'start', s: 9.5, b: 1, c: C.navy }) + seed(84, 48, 1, 1, 7) + N(100, 48, 'yellow', { a: 'start', s: 9.5 }) + seed(150, 48, 1, 0, 7) + N(164, 48, 'green', { a: 'start', s: 9.5 });
    s += N(4, 86, 'plant height', { a: 'start', s: 9.5, b: 1, c: C.navy }) + plant(84, 100, 30) + N(100, 86, 'tall', { a: 'start', s: 9.5 }) + plant(150, 100, 10) + N(164, 86, 'short', { a: 'start', s: 9.5 });
    s += F.line(4, 32, 212, 32, { c: C.f2, w: 1 }) + F.line(4, 62, 212, 62, { c: C.f2, w: 1 });
    return F.svg(214, 106, s, 'contrasting traits in the garden pea: round or wrinkled seeds, yellow or green seeds, tall or short plants');
  }
  function figMono() {
    var s = '';
    s += plant(40, 44, 30) + N(40, 56, 'TT tall', { s: 9.5, b: 1 }) + F.lab(100, 30, '×', { s: 14, b: 1, c: C.mut }) + plant(160, 44, 10) + N(160, 56, 'tt short', { s: 9.5, b: 1 });
    s += F.arrow(100, 46, 100, 64, { c: C.navy, w: 1.4, h: 5 });
    s += plant(70, 102, 26) + plant(90, 102, 26) + plant(110, 102, 26) + plant(130, 102, 26) + N(4, 90, 'F1', { a: 'start', b: 1, c: C.or }) + N(146, 90, 'all Tt, tall', { a: 'start', s: 9.5 });
    s += N(4, 122, 'F2', { a: 'start', b: 1, c: C.or }) + N(110, 122, '3 tall : 1 short (selfed F1)', { s: 9.5 });
    return F.svg(210, 130, s, 'a monohybrid cross: a pure tall plant TT crossed with a short plant tt gives F1 plants that are all Tt and tall; selfing them gives 3 tall to 1 short in F2');
  }
  function figPunnett() {
    var s = '', g = ['T', 't'], i, j;
    s += N(70, 10, 'Tt × Tt', { b: 1, c: C.navy }) + N(70, 24, 'T', { s: 10.5, b: 1, c: C.or }) + N(110, 24, 't', { s: 10.5, b: 1, c: C.or });
    for (i = 0; i < 2; i++) {
      s += N(38, 48 + i * 34, g[i], { s: 10.5, b: 1, c: C.or });
      for (j = 0; j < 2; j++) {
        var gt = (g[i] === 'T' || g[j] === 'T') ? (g[i] === 'T' ? g[i] + g[j] : g[j] + g[i]) : 'tt';
        s += F.rect(50 + j * 40, 31 + i * 34, 40, 34, { fill: gt === 'tt' ? C.or2 : C.ok2, c: C.navy, w: 1.2 }) + N(70 + j * 40, 48 + i * 34, gt, { s: 11, b: 1, c: gt === 'tt' ? C.or : C.ok });
      }
    }
    s += N(140, 40, 'tall: 3', { a: 'start', s: 9.5, c: C.ok, b: 1 }) + N(140, 54, 'short: 1', { a: 'start', s: 9.5, c: C.or, b: 1 }) + N(140, 82, '1 TT', { a: 'start', s: 9.5 }) + N(140, 94, '2 Tt', { a: 'start', s: 9.5 }) + N(140, 106, '1 tt', { a: 'start', s: 9.5 });
    return F.svg(190, 112, s, 'Punnett square for Tt crossed with Tt: TT, Tt, Tt and tt, so 3 tall to 1 short, and 1 TT to 2 Tt to 1 tt');
  }
  function figHalf() {
    var s = '', i, j;
    s += N(70, 10, 'Tt × tt', { b: 1, c: C.navy }) + N(70, 24, 'T', { s: 10.5, b: 1, c: C.or }) + N(110, 24, 't', { s: 10.5, b: 1, c: C.or });
    for (i = 0; i < 2; i++) {
      s += N(38, 48 + i * 34, 't', { s: 10.5, b: 1, c: C.or });
      for (j = 0; j < 2; j++) s += F.rect(50 + j * 40, 31 + i * 34, 40, 34, { fill: j ? C.or2 : C.ok2, c: C.navy, w: 1.2 }) + N(70 + j * 40, 48 + i * 34, j ? 'tt' : 'Tt', { s: 11, b: 1, c: j ? C.or : C.ok });
    }
    s += N(140, 48, 'half tall', { a: 'start', s: 9.5, c: C.ok, b: 1 }) + N(140, 82, 'half short', { a: 'start', s: 9.5, c: C.or, b: 1 });
    return F.svg(196, 104, s, 'a tall plant Tt crossed with a short plant tt gives half tall (Tt) and half short (tt) offspring');
  }
  function figDiCross() {
    var s = box(4, 6, 74, 22, 'RRyy') + box(132, 6, 74, 22, 'rrYY') + F.lab(105, 17, '×', { s: 14, b: 1, c: C.mut });
    s += seed(20, 40, 1, 0, 5) + N(28, 40, 'round green', { a: 'start', s: 9 }) + seed(124, 40, 0, 1, 5) + N(132, 40, 'wrinkled yellow', { a: 'start', s: 9 });
    s += F.arrow(105, 30, 105, 52, { c: C.navy, w: 1.4, h: 5 });
    s += box(42, 54, 126, 22, 'F1 RrYy', { fill: C.or2, c: C.or, tc: C.or }) + seed(150, 65, 1, 1, 5);
    s += N(4, 92, 'gametes', { a: 'start', s: 9, c: C.mut });
    ['RY', 'Ry', 'rY', 'ry'].forEach(function (g, i) { s += F.line(105, 77, 70 + i * 38, 96, { c: C.mut, w: 1 }) + box(54 + i * 38, 96, 32, 18, g, { fill: '#ffffff', s: 9.5 }); });
    return F.svg(212, 118, s, 'NCERT’s dihybrid cross: round green RRyy crossed with wrinkled yellow rrYY gives F1 RrYy with round yellow seeds, which makes four kinds of gametes RY, Ry, rY and ry');
  }
  function figDi() {
    var s = '', g = ['RY', 'Ry', 'rY', 'ry'], i, j;
    for (j = 0; j < 4; j++) s += N(41 + j * 22, 14, g[j], { s: 8.5, b: 1, c: C.or });
    for (i = 0; i < 4; i++) {
      s += N(16, 33 + i * 22, g[i], { s: 8.5, b: 1, c: C.or });
      for (j = 0; j < 4; j++) {
        var R = g[i][0] === 'R' || g[j][0] === 'R', Y = g[i][1] === 'Y' || g[j][1] === 'Y';
        s += F.rect(30 + j * 22, 22 + i * 22, 22, 22, { fill: '#ffffff', c: C.f3, w: 1 }) + seed(41 + j * 22, 33 + i * 22, R, Y, 6);
      }
    }
    s += seed(138, 32, 1, 1, 6) + N(148, 32, '9 round yellow', { a: 'start', s: 9 }) + seed(138, 54, 1, 0, 6) + N(148, 54, '3 round green', { a: 'start', s: 9 }) +
      seed(138, 76, 0, 1, 6) + N(148, 76, '3 wrinkled yellow', { a: 'start', s: 9 }) + seed(138, 98, 0, 0, 6) + N(148, 98, '1 wrinkled green', { a: 'start', s: 9 });
    s += N(74, 122, '16 boxes: 9 : 3 : 3 : 1', { s: 9.5, b: 1, c: C.navy });
    return F.svg(236, 128, s, 'Punnett square for RrYy crossed with RrYy: of 16 boxes, 9 round yellow, 3 round green, 3 wrinkled yellow and 1 wrinkled green');
  }
  function figGene() {
    var s = N(105, 10, 'gene → enzyme → growth hormone → height', { s: 9, b: 1, c: C.navy });
    s += F.rect(4, 22, 202, 32, { r: 6, fill: C.ok2, c: C.ok, w: 1 }) + F.rect(4, 62, 202, 32, { r: 6, fill: C.or2, c: C.or, w: 1 });
    s += N(30, 38, 'normal', { s: 9 }) + N(84, 38, 'works well', { s: 9 }) + N(142, 38, 'plenty', { s: 9 }) + plant(186, 52, 26);
    s += N(30, 78, 'changed', { s: 9 }) + N(84, 78, 'less efficient', { s: 9 }) + N(142, 78, 'less', { s: 9 }) + plant(186, 92, 10);
    return F.svg(210, 98, s, 'a gene makes an enzyme that makes a growth hormone: a working enzyme gives plenty of hormone and a tall plant; a less efficient enzyme gives less hormone and a short plant');
  }
  function figChrom() {
    var s = '', cell = function (x, y, r, rods) {
      var t = F.circ(x, y, r, { fill: C.f1, c: C.navy, w: 1.3 });
      rods.forEach(function (q) { t += rod(x + q[0], y, q[1], q[2]); });
      return t;
    };
    s += cell(28, 42, 22, [[-9, 18, C.navy], [-3, 18, C.blue], [4, 10, C.navy], [10, 10, C.blue]]);
    s += cell(28, 98, 22, [[-9, 18, C.bad], [-3, 18, C.or], [4, 10, C.bad], [10, 10, C.or]]);
    s += cell(86, 42, 13, [[-3, 14, C.blue], [4, 8, C.navy]]) + cell(86, 98, 13, [[-3, 14, C.bad], [4, 8, C.or]]);
    s += cell(158, 70, 26, [[-10, 18, C.blue], [-4, 18, C.bad], [4, 10, C.navy], [10, 10, C.or]]);
    s += F.arrow(52, 42, 70, 42, { c: C.mut, w: 1.3, h: 5 }) + F.arrow(52, 98, 70, 98, { c: C.mut, w: 1.3, h: 5 }) + F.arrow(100, 48, 130, 62, { c: C.mut, w: 1.3, h: 5 }) + F.arrow(100, 92, 130, 78, { c: C.mut, w: 1.3, h: 5 });
    s += N(28, 10, 'body cells', { s: 9 }) + N(86, 10, 'germ cells', { s: 9 }) + N(158, 34, 'zygote', { s: 9, b: 1, c: C.or });
    s += N(28, 126, 'pairs', { s: 9, c: C.mut }) + N(86, 126, 'one of each', { s: 9, c: C.mut }) + N(158, 108, 'pairs again', { s: 9, c: C.mut });
    return F.svg(196, 132, s, 'body cells have chromosomes in pairs; each germ cell gets one chromosome of each pair; two germ cells fuse and the zygote has pairs again');
  }
  function figSex() {
    var s = box(6, 4, 82, 22, 'mother XX', { fill: PINK, c: C.bad, tc: C.bad }) + box(122, 4, 82, 22, 'father XY');
    s += F.circ(47, 52, 12, { fill: PINK, c: C.bad, w: 1.3 }) + N(47, 52, 'X', { b: 1, c: C.bad }) + F.circ(140, 52, 10, { fill: C.f1, c: C.navy, w: 1.3 }) + N(140, 52, 'X', { b: 1 }) + F.circ(184, 52, 10, { fill: C.f1, c: C.navy, w: 1.3 }) + N(184, 52, 'Y', { b: 1 });
    s += F.line(47, 27, 47, 39, { c: C.mut, w: 1 }) + F.path('M150 27 L140 41 M156 27 L184 41', { c: C.mut, w: 1 });
    s += N(6, 52, 'egg', { a: 'start', s: 9, c: C.mut }) + N(156, 74, 'sperm', { s: 9, c: C.mut });
    s += F.path('M47 64 L52 92 M140 62 L58 92 M47 64 L150 92 M184 62 L158 92', { c: C.mut, w: 1 });
    s += box(18, 92, 76, 22, 'XX girl', { fill: PINK, c: C.bad, tc: C.bad }) + box(116, 92, 76, 22, 'XY boy');
    s += N(56, 126, '1 in 2', { s: 9, b: 1, c: C.or }) + N(154, 126, '1 in 2', { s: 9, b: 1, c: C.or });
    return F.svg(210, 132, s, 'sex determination in humans: every egg carries X; a sperm carries X or Y; X from the father gives a girl XX and Y gives a boy XY, each with a chance of 1 in 2');
  }
  function figPct() {
    var s = N(4, 22, 'trait A', { a: 'start', s: 9.5, b: 1 }) + F.rect(56, 14, 20, 16, { fill: C.f3, c: C.navy, w: 1 }) + N(82, 22, '10%', { a: 'start', s: 9.5 });
    s += N(4, 50, 'trait B', { a: 'start', s: 9.5, b: 1 }) + F.rect(56, 42, 120, 16, { fill: C.ok2, c: C.ok, w: 1 }) + N(182, 50, '60%', { a: 'start', s: 9.5 });
    s += N(105, 76, 'more common: likely arose earlier', { s: 9, c: C.ok, b: 1 });
    return F.svg(210, 84, s, 'in an asexually reproducing population, trait A is in 10 percent and trait B in 60 percent; B, the more common one, has probably been there longer');
  }
  function figHub(big) {
    var w = big ? 230 : 200, h = big ? 132 : 118, s = '';
    s += box(4, 6, 70, 24, 'father', { s: 10 }) + box(w - 74, 6, 70, 24, 'mother', { fill: PINK, c: C.bad, tc: C.bad, s: 10 });
    s += N(30, 42, 'one copy', { s: 9, c: C.mut }) + N(w - 30, 42, 'one copy', { s: 9, c: C.mut });
    s += F.arrow(62, 32, w / 2 - 24, 60, { c: C.navy, w: 1.4, h: 5 }) + F.arrow(w - 62, 32, w / 2 + 24, 60, { c: C.bad, w: 1.4, h: 5 });
    s += box(w / 2 - 42, 62, 84, 24, 'child: Tt', { fill: C.or2, c: C.or, tc: C.or, s: 10.5 });
    s += N(w / 2, 102, 'two copies of each gene', { s: 9, c: C.mut }) + N(w / 2, h - 6, 'gene → protein → trait', { s: 9.5, b: 1, c: C.navy });
    return F.svg(w, h, s, 'each parent gives one copy of each gene, so the child has two copies; genes act through proteins to give traits');
  }

  window.SX = {
    studio: 'science10', id: 'ch8',

    sheet: {
      title: 'Heredity',
      sub: 'Variation, Mendel’s crosses and ratios, how genes control traits, chromosomes, and sex determination, on one page.',
      parts: [
        { name: 'Variation and Mendel’s crosses', panels: [
          { name: 'Variation builds up', fig: figAccum(),
            pts: ['Each generation inherits the body design and small changes in it', 'It passes on old differences and adds new ones', 'Asexual reproduction: very little variation. Sexual: much more', 'The environment selects some variants: heat-resistant bacteria survive a heat wave'] },
          { name: 'Rules of inheritance', fig: figHub(),
            pts: ['Heredity: passing of traits from parents to offspring', 'Both parents give practically equal amounts of genetic material', 'So the child has two versions of each trait', 'Example: free or attached earlobes depend on both parents'] },
          { name: 'Mendel’s pea plants', fig: figPea(),
            pts: ['Gregor Johann Mendel used the garden pea', 'He chose clear contrasting traits', 'He crossed them and counted the F1 and F2 offspring', 'F2: obtained by self-pollinating the F1'] },
          { name: 'Monohybrid cross', fig: figMono(), f: ['TT × tt → F1 all Tt (tall)'],
            pts: ['No medium-height plants in F1', 'Both traits are inherited in F1, but only tallness shows', 'F2: three quarters tall, one quarter short'] },
          { name: 'Punnett square and ratios', fig: figPunnett(), f: ['phenotype 3 : 1', 'genotype 1 : 2 : 1'],
            pts: ['Each Tt parent makes gametes T and t in equal numbers', 'Gametes carry one copy only: never write Tt as a gamete'] },
          { name: 'Dominant and recessive', given: 'gene for tall: T; gene for short: t',
            pts: ['Dominant: shows with one copy (Tt is tall)', 'Recessive: shows only with two copies (tt is short)', 'Genotype: the gene pair, TT, Tt or tt', 'Phenotype: the trait we see, tall or short'] },
          { name: 'Dihybrid cross', fig: figDiCross(), f: ['RRyy × rrYY → F1 RrYy (round, yellow)'],
            pts: ['Round and yellow are dominant', 'RrYy makes four kinds of gametes in equal numbers', 'RRYY × rryy gives the same F1 and F2'] },
          { name: 'Dihybrid F2', fig: figDi(), f: ['9 : 3 : 3 : 1'],
            pts: ['Four kinds of seeds; 9 kinds of genotype (enrichment)', 'New combinations appear that neither parent had', 'So seed shape and seed colour are inherited independently'] }
        ] },
        { name: 'Genes, chromosomes and sex', panels: [
          { name: 'How genes control traits', fig: figGene(),
            pts: ['Gene: a section of DNA with the information for one protein', 'Plant height depends on the amount of a growth hormone', 'An enzyme (a protein) makes the hormone', 'A changed gene gives a less efficient enzyme: less hormone, a short plant'] },
          { name: 'Chromosomes and germ cells', fig: figChrom(),
            pts: ['Genes are on separate pieces of DNA called chromosomes', 'Body cells: two copies of each chromosome, one from each parent', 'Germ cells: one chromosome from each pair', 'Fusion restores the full number; the species’ DNA stays stable'] },
          { name: 'Sex determination in humans', fig: figSex(),
            pts: ['23 pairs of chromosomes: 22 pairs match, 1 pair is the sex chromosomes', 'Women XX (a perfect pair); men XY (Y is short)', 'Every egg has X; a sperm has X or Y', 'So the father’s sperm decides the sex; boy or girl, 1 in 2 each'] },
          { name: 'Other ways sex is decided', given: 'not always genetic',
            pts: ['Some animals: the temperature at which the eggs are kept', 'Snails: individuals can change sex', 'In humans, sex is largely decided genetically'] }
        ] }
      ],
      boxes: [
        { kind: 'trick', title: 'Quick tricks', items: ['Ratio of what you see: 3 : 1. Ratio of the genes: 1 : 2 : 1', 'Gametes of RrYy: pick one letter of each pair, RY, Ry, rY, ry', '9 : 3 : 3 : 1 adds to 16; 3 : 1 adds to 4'] },
        { kind: 'mistake', title: 'Common mistakes', items: ['Giving 1 : 2 : 1 as the phenotype ratio', 'Writing a gamete as Tt', 'Saying the mother decides the sex of the child', 'Saying humans have 22 pairs in all: there are 23 pairs', 'Saying asexual reproduction gives no variation at all'] },
        { kind: 'key', title: 'Key words', items: ['Gene: DNA for one protein', 'Gene pair: TT, Tt or tt (genotype)', 'F1: first generation; F2: from selfing F1', 'Independent inheritance: two traits sort separately'] }
      ]
    },

    tips: {
      title: 'Heredity',
      tagline: 'Two copies in, one copy out, count the boxes.',
      about: { text: 'Every child gets one copy of each gene from each parent, so it has two copies of every gene. Mendel’s pea crosses showed that one version can be <b>dominant</b> and the other <b>recessive</b>, giving the ratio $3 : 1$ in F2, and that two traits are inherited <b>independently</b>, giving $9 : 3 : 3 : 1$. Genes work through proteins, and in humans the sex chromosomes from the father decide the sex of the child.', fig: figHub() },
      example: { text: 'An F1 tall plant (Tt) is self-pollinated and gives 1600 seeds that grow into plants. Tall $= \\frac{3}{4} \\times 1600 = 1200$; short $= \\frac{1}{4} \\times 1600 = 400$. Among the tall ones, $\\frac{1}{3}$ are TT and $\\frac{2}{3}$ are Tt, so 400 TT and 800 Tt.', fig: figPunnett() },
      remember: ['A gamete has one copy of each gene', 'Phenotype 3 : 1, genotype 1 : 2 : 1', 'Dihybrid F2: 9 : 3 : 3 : 1'],
      tips: [
        { icon: 'layers', col: 'navy', title: 'Draw the cross in four rows', how: 'Parents, their gametes, F1, then the F2 Punnett square. Label each row.', fig: figMono(),
          ex: ['P: TT × tt', 'Gametes: T and t', 'F1: Tt, all tall', 'F2: Punnett square of Tt × Tt'] },
        { icon: 'scale', col: 'or', title: 'Phenotype or genotype?', how: 'Read the question: “how do they look” wants the phenotype ratio; “what genes” wants the genotype ratio.', fig: figPunnett(),
          ex: ['Phenotype: 3 tall : 1 short', 'Genotype: 1 TT : 2 Tt : 1 tt'] },
        { icon: 'sigma', col: 'vio', title: 'Numbers from a ratio', how: 'Divide by the total of the ratio, then multiply by each part.', fig: figDi(),
          ex: ['1600 F2 seeds, $9 : 3 : 3 : 1$: $\\frac{1600}{16} = 100$', 'So 900, 300, 300 and 100'] },
        { icon: 'split', col: 'teal', title: 'Four gametes from RrYy', how: 'Take one letter from each pair in every way: R or r with Y or y.', fig: figDiCross(),
          ex: ['RY, Ry, rY, ry, in equal numbers', 'So the F2 square is 4 × 4 = 16 boxes'] },
        { icon: 'search', col: 'amber', title: 'Half and half? Think Tt × tt', how: 'If a cross gives about half tall and half short, the tall parent must be Tt.', fig: figHalf(),
          ex: ['NCERT: tall violet × short white; all violet, half short', 'So the tall parent is TtWW'] },
        { icon: 'star', col: 'ok', title: 'New combinations prove independence', how: 'List the F2 classes and tick the ones neither parent showed. Their presence shows the two traits sort separately.', fig: figDi(),
          ex: ['RRyy × rrYY: new ones are round yellow and wrinkled green', 'RRYY × rryy: new ones are round green and wrinkled yellow'] },
        { icon: 'atom', col: 'navy', title: 'Gene to trait in four steps', how: 'Gene → enzyme (protein) → amount of hormone → height. A change in the gene changes the trait.', fig: figGene(),
          ex: ['Efficient enzyme: more growth hormone, tall plant', 'Less efficient enzyme: less hormone, short plant'] },
        { icon: 'swap', col: 'or', title: 'X from mum, X or Y from dad', how: 'Write XX × XY, list the gametes, and join them. Only the father can give a Y.', fig: figSex(),
          ex: ['X sperm + egg: XX, girl', 'Y sperm + egg: XY, boy', 'Each birth: 1 in 2, whatever came before'] },
        { icon: 'graph', col: 'teal', title: 'Commoner trait, older trait', how: 'In an asexually reproducing population, a trait shared by more individuals has probably been around longer.', fig: figPct() ,
          ex: ['Trait A in 10%, trait B in 60%', 'B probably arose earlier'] }
      ],
      types: { title: 'Common question types', items: [
        { name: 'Show a cross', note: 'Monohybrid or dihybrid with a Punnett square', fig: figPunnett() },
        { name: 'Find the numbers', note: 'Plants in each class from a ratio', fig: figDi() },
        { name: 'Explain with a flow chart', note: 'Gene to trait, sex determination', fig: figSex() }
      ] },
      checklist: ['Can you explain why sexual reproduction gives more variation?', 'Can you show a monohybrid cross with a Punnett square and give both ratios?', 'Can you define dominant, recessive, genotype and phenotype?', 'Can you write the four gametes of RrYy and give the 9 : 3 : 3 : 1 classes?', 'Can you explain how a gene controls plant height?', 'Can you show why the chromosome number stays the same each generation?', 'Can you explain sex determination in humans with a cross?'],
      motto: 'One copy from each parent, and the boxes tell the rest.'
    },

    map: {
      title: 'Heredity',
      theme: 'Two copies of every gene',
      big: 'Traits pass from parents to offspring through genes. Each parent gives one copy of each gene, so a child has two; one version may be dominant over the other. Mendel’s counts revealed the ratios 3 : 1 and 9 : 3 : 3 : 1, and the same chromosome rules decide whether a child is a boy or a girl.',
      hub: { name: 'Both parents count', fig: figHub(1), f: ['one copy from each parent', 'two copies in the child', 'gene → protein → trait'] },
      nodes: [
        { name: 'Variation', fig: figAccum(), key: 'builds up each generation', note: 'More in sexual reproduction.' },
        { name: 'Mendel’s peas', fig: figPea(), key: 'contrasting traits, counted', note: 'F1, then F2 by selfing.' },
        { name: 'Monohybrid cross', fig: figPunnett(), key: '3 : 1 and 1 : 2 : 1', note: 'Tall is dominant over short.' },
        { name: 'Dihybrid cross', fig: figDi(), key: '9 : 3 : 3 : 1', note: 'New combinations: independent inheritance.' },
        { name: 'Gene to trait', fig: figGene(), key: 'gene → enzyme → hormone', note: 'A changed gene, a changed trait.' },
        { name: 'Chromosomes', fig: figChrom(), key: 'pairs in body cells, singles in gametes', note: 'Keeps the DNA stable.' },
        { name: 'Sex determination', fig: figSex(), key: 'XX girl, XY boy', note: 'The sperm decides; 1 in 2 each.' }
      ],
      links: [[1, 2, 'one trait at a time gives'], [2, 3, 'two traits together give'], [5, 3, 'one chromosome of each pair explains'], [5, 6, 'the sex chromosomes give'], [4, 2, 'explains dominant and recessive in'], [0, 1, 'the rules of inheritance came from']],
      flow: { title: 'How to show any cross', steps: ['Choose letters: capital for dominant', 'Write the parents’ gene pairs', 'Write the gametes, one letter of each pair', 'Fill the Punnett square', 'Count the phenotype and genotype ratios'] },
      numbers: [['3 : 1', 'monohybrid F2, phenotype'], ['1 : 2 : 1', 'monohybrid F2, genotype'], ['9 : 3 : 3 : 1', 'dihybrid F2'], ['4', 'kinds of gamete from RrYy'], ['23', 'pairs of chromosomes in humans'], ['1 in 2', 'chance of a boy, or a girl']],
      connect: { before: ['Chapter 7: gametes and fertilisation', 'Class 9: the cell nucleus and DNA'], after: ['Class 12: principles of inheritance and variation'] }
    }
  };
})();
