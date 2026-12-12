/* Chemistry Studio (TN Class 12), Unit 15: Chemistry in Everyday Life (Volume 2). Data for tnchemistry12_core.js. */
(function () {
  'use strict';
  function fm(x, d) { var p = Math.pow(10, d == null ? 2 : d), v = Math.round(x * p) / p; if (v === 0) v = 0; return String(v); }

  /* drawing helpers (brand palette) */
  var INK = '#071A44', NAVY = '#0E3A8A', OR = '#FF6B0A', MUT = '#5A6278', GRN = '#1F8B5C', RED = '#C23A3A', HAIR = '#E8DFC8';
  var F = 'font-family="Plus Jakarta Sans, sans-serif"';
  function frame(w, h) { return '<svg viewBox="0 0 ' + w + ' ' + h + '" xmlns="http://www.w3.org/2000/svg" ' + F + ' font-size="12"><rect x="1" y="1" width="' + (w - 2) + '" height="' + (h - 2) + '" rx="12" fill="#FFFDF7" stroke="' + HAIR + '"/>'; }
  function ln(x1, y1, x2, y2, c, w, dash) { return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + (c || INK) + '" stroke-width="' + (w || 2) + '"' + (dash ? ' stroke-dasharray="' + dash + '"' : '') + '/>'; }
  function tx(x, y, s, o) { o = o || {}; return '<text x="' + x + '" y="' + y + '"' + (o.mid ? ' text-anchor="middle"' : '') + (o.end ? ' text-anchor="end"' : '') + (o.b ? ' font-weight="700"' : '') + ' fill="' + (o.c || INK) + '"' + (o.fs ? ' font-size="' + o.fs + '"' : '') + '>' + s + '</text>'; }
  function arr(x1, y1, x2, y2, c, w) {
    var a = Math.atan2(y2 - y1, x2 - x1), h = 8, p1 = (x2 - h * Math.cos(a - 0.45)).toFixed(1) + ',' + (y2 - h * Math.sin(a - 0.45)).toFixed(1), p2 = (x2 - h * Math.cos(a + 0.45)).toFixed(1) + ',' + (y2 - h * Math.sin(a + 0.45)).toFixed(1);
    return ln(x1, y1, x2, y2, c, w) + '<polygon points="' + x2 + ',' + y2 + ' ' + p1 + ' ' + p2 + '" fill="' + (c || INK) + '"/>';
  }
  function box(x, y, w, h, fill, stroke) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="8" fill="' + (fill || '#fff') + '" stroke="' + (stroke || HAIR) + '" stroke-width="1.5"/>'; }
  /* benzene ring, pointy top; v[0] top, then clockwise. Inner lines on edges 0-1, 2-3, 4-5 (Kekulé form). */
  function ring(cx, cy, r) {
    var v = [], s = '', k;
    for (k = 0; k < 6; k++) { var a = (-90 + 60 * k) * Math.PI / 180; v.push([cx + r * Math.cos(a), cy + r * Math.sin(a)]); }
    for (k = 0; k < 6; k++) { var p = v[k], q = v[(k + 1) % 6]; s += ln(p[0].toFixed(1), p[1].toFixed(1), q[0].toFixed(1), q[1].toFixed(1), INK, 2); }
    [0, 2, 4].forEach(function (k) {
      var p = v[k], q = v[(k + 1) % 6], f = 0.78, g = 0.15;
      var p1 = [cx + f * (p[0] - cx), cy + f * (p[1] - cy)], q1 = [cx + f * (q[0] - cx), cy + f * (q[1] - cy)];
      var a1 = [p1[0] + g * (q1[0] - p1[0]), p1[1] + g * (q1[1] - p1[1])], b1 = [q1[0] + g * (p1[0] - q1[0]), q1[1] + g * (p1[1] - q1[1])];
      s += ln(a1[0].toFixed(1), a1[1].toFixed(1), b1[0].toFixed(1), b1[1].toFixed(1), INK, 1.6);
    });
    return { s: s, v: v };
  }

  /* 1. enzyme active site: substrate, competitive inhibitor, allosteric inhibitor */
  var FIG_SITE = (function () {
    var s = frame(560, 270), E = 'rgba(14,58,138,.12)';
    function enz(ox) { return '<path d="M' + (ox + 15) + ' 120 L' + (ox + 70) + ' 120 L' + (ox + 70) + ' 150 L' + (ox + 110) + ' 150 L' + (ox + 110) + ' 120 L' + (ox + 165) + ' 120 L' + (ox + 165) + ' 200 L' + (ox + 15) + ' 200 Z" fill="' + E + '" stroke="' + NAVY + '" stroke-width="2"/>'; }
    /* panel 1 */
    var o = 10;
    s += tx(o + 90, 28, '1. Normal reaction', { mid: 1, b: 1, c: NAVY, fs: 13 }) + tx(o + 90, 44, 'substrate fits the site', { mid: 1, c: MUT, fs: 11 });
    s += enz(o) + '<rect x="' + (o + 71) + '" y="121" width="38" height="28" fill="' + NAVY + '"/>' + tx(o + 90, 108, 'substrate', { mid: 1, c: NAVY, b: 1, fs: 11 });
    s += tx(o + 90, 182, 'enzyme', { mid: 1, c: NAVY, fs: 12 }) + tx(o + 90, 226, 'product forms', { mid: 1, c: GRN, b: 1, fs: 11 });
    /* panel 2 */
    o = 190;
    s += tx(o + 90, 28, '2. Competitive', { mid: 1, b: 1, c: NAVY, fs: 13 }) + tx(o + 90, 44, 'look-alike blocks the site', { mid: 1, c: MUT, fs: 11 });
    s += enz(o) + '<rect x="' + (o + 71) + '" y="121" width="38" height="28" fill="' + OR + '"/>' + tx(o + 90, 140, 'drug', { mid: 1, c: '#fff', b: 1, fs: 11 });
    s += '<rect x="' + (o + 20) + '" y="64" width="38" height="28" fill="' + NAVY + '"/>' + ln(o + 16, 60, o + 62, 96, RED, 2.5) + ln(o + 62, 60, o + 16, 96, RED, 2.5);
    s += tx(o + 66, 82, 'substrate', { c: NAVY, fs: 11 }) + tx(o + 66, 96, 'kept out', { c: RED, fs: 11 });
    s += tx(o + 90, 182, 'enzyme', { mid: 1, c: NAVY, fs: 12 }) + tx(o + 90, 226, 'e.g. sulpha drug vs PABA', { mid: 1, c: OR, b: 1, fs: 11 });
    /* panel 3 */
    o = 370;
    s += tx(o + 90, 28, '3. Allosteric', { mid: 1, b: 1, c: NAVY, fs: 13 }) + tx(o + 90, 44, 'binds at another site', { mid: 1, c: MUT, fs: 11 });
    s += '<path d="M' + (o + 15) + ' 120 L' + (o + 75) + ' 120 L' + (o + 90) + ' 142 L' + (o + 105) + ' 120 L' + (o + 165) + ' 120 L' + (o + 165) + ' 148 L' + (o + 148) + ' 160 L' + (o + 165) + ' 172 L' + (o + 165) + ' 200 L' + (o + 15) + ' 200 Z" fill="' + E + '" stroke="' + NAVY + '" stroke-width="2"/>';
    s += '<polygon points="' + (o + 150) + ',160 ' + (o + 172) + ',146 ' + (o + 172) + ',174" fill="' + GRN + '"/>' + tx(o + 158, 192, 'inhibitor', { end: 1, c: GRN, b: 1, fs: 11 });
    s += '<rect x="' + (o + 71) + '" y="70" width="38" height="28" fill="' + NAVY + '"/>' + ln(o + 67, 66, o + 113, 102, RED, 2.5) + ln(o + 113, 66, o + 67, 102, RED, 2.5);
    s += tx(o + 90, 115, 'site changed', { mid: 1, c: RED, fs: 11 }) + tx(o + 70, 182, 'enzyme', { mid: 1, c: NAVY, fs: 12 }) + tx(o + 90, 226, 'substrate cannot fit', { mid: 1, c: RED, b: 1, fs: 11 });
    s += tx(280, 256, 'Navy: substrate · orange: competitive inhibitor · green: allosteric inhibitor', { mid: 1, c: MUT, fs: 11 });
    return s + '</svg>';
  })();

  /* 2. receptor in the cell membrane: agonist and antagonist */
  var FIG_REC = (function () {
    var s = frame(560, 270);
    s += '<rect x="20" y="140" width="520" height="34" fill="rgba(255,107,10,.10)"/>' + ln(20, 140, 540, 140, OR, 2) + ln(20, 174, 540, 174, OR, 2);
    s += tx(30, 132, 'outside the cell', { c: MUT, fs: 11 }) + tx(30, 236, 'inside the cell', { c: MUT, fs: 11 }) + tx(530, 162, 'cell membrane', { end: 1, c: OR, b: 1, fs: 11 });
    function rec(x) { return '<path d="M' + x + ' 100 L' + (x + 22) + ' 100 L' + (x + 22) + ' 122 L' + (x + 48) + ' 122 L' + (x + 48) + ' 100 L' + (x + 70) + ' 100 L' + (x + 70) + ' 215 L' + x + ' 215 Z" fill="rgba(14,58,138,.14)" stroke="' + NAVY + '" stroke-width="2"/>'; }
    s += rec(110) + rec(370);
    s += tx(145, 28, 'Agonist: switches the receptor on', { mid: 1, b: 1, c: GRN, fs: 13 }) + tx(405, 28, 'Antagonist: blocks the receptor', { mid: 1, b: 1, c: RED, fs: 13 });
    s += '<rect x="133" y="101" width="24" height="20" fill="' + GRN + '"/>' + tx(145, 70, 'mimics the natural', { mid: 1, c: GRN, fs: 11 }) + tx(145, 84, 'messenger (morphine)', { mid: 1, c: GRN, fs: 11 });
    s += arr(145, 222, 145, 250, GRN, 2.5) + tx(160, 244, 'message passed into the cell', { c: GRN, fs: 11 });
    s += '<rect x="393" y="101" width="24" height="20" fill="' + RED + '"/><rect x="390" y="88" width="30" height="14" fill="' + RED + '"/>' + tx(405, 70, 'fits but does not activate', { mid: 1, c: RED, fs: 11 }) + tx(405, 84, '(caffeine at adenosine site)', { mid: 1, c: RED, fs: 11 });
    s += tx(405, 236, 'no message:', { mid: 1, c: RED, fs: 11 }) + tx(405, 250, 'natural function blocked', { mid: 1, c: RED, fs: 11 });
    s += tx(145, 205, 'receptor', { mid: 1, c: NAVY, b: 1, fs: 11 }) + tx(405, 205, 'receptor', { mid: 1, c: NAVY, b: 1, fs: 11 });
    return s + '</svg>';
  })();

  /* 3. aspirin and paracetamol */
  var FIG_ASP = (function () {
    var s = frame(560, 270), a = ring(140, 140, 44), p = ring(410, 128, 44), v;
    s += a.s; v = a.v;
    s += ln(v[0][0].toFixed(1), v[0][1].toFixed(1), 140, 66) + tx(140, 58, 'COOH', { mid: 1, b: 1 });
    s += ln(v[1][0].toFixed(1), v[1][1].toFixed(1), 200, 102) + tx(204, 106, 'O–CO–CH₃', { b: 1 });
    s += tx(140, 222, 'Aspirin', { mid: 1, b: 1, c: NAVY, fs: 13 }) + tx(140, 240, 'acetylsalicylic acid', { mid: 1, c: MUT, fs: 11 }) + tx(140, 254, '2-acetoxybenzoic acid, C₉H₈O₄', { mid: 1, c: MUT, fs: 11 });
    s += p.s; v = p.v;
    s += ln(v[0][0].toFixed(1), v[0][1].toFixed(1), 410, 60) + tx(410, 52, 'OH', { mid: 1, b: 1 });
    s += ln(v[3][0].toFixed(1), v[3][1].toFixed(1), 410, 196) + tx(410, 212, 'NH–CO–CH₃', { mid: 1, b: 1 });
    s += tx(410, 236, 'Paracetamol', { mid: 1, b: 1, c: NAVY, fs: 13 }) + tx(410, 254, '4-acetamidophenol, C₈H₉NO₂', { mid: 1, c: MUT, fs: 11 });
    return s + '</svg>';
  })();

  /* 4. soap molecule and micelle */
  var FIG_MIC = (function () {
    var s = frame(560, 300), cx = 380, cy = 150, k;
    s += '<circle cx="' + cx + '" cy="' + cy + '" r="50" fill="rgba(255,107,10,.22)" stroke="' + OR + '" stroke-width="1.5"/>' + tx(cx, cy - 2, 'grease', { mid: 1, b: 1, c: OR }) + tx(cx, cy + 13, '(oil drop)', { mid: 1, c: OR, fs: 11 });
    for (k = 0; k < 12; k++) {
      var t = k * Math.PI / 6, c = Math.cos(t), si = Math.sin(t);
      s += ln((cx + 24 * c).toFixed(1), (cy + 24 * si).toFixed(1), (cx + 80 * c).toFixed(1), (cy + 80 * si).toFixed(1), INK, 2);
      s += '<circle cx="' + (cx + 87 * c).toFixed(1) + '" cy="' + (cy + 87 * si).toFixed(1) + '" r="8" fill="' + NAVY + '"/>' + tx((cx + 87 * c).toFixed(1), (cy + 87 * si + 4).toFixed(1), '−', { mid: 1, c: '#fff', b: 1, fs: 12 });
      if (k % 2 === 0) s += tx((cx + 116 * Math.cos(t + 0.26)).toFixed(1), (cy + 116 * Math.sin(t + 0.26) + 4).toFixed(1), 'Na⁺', { mid: 1, c: GRN, fs: 11 });
    }
    /* one soap molecule */
    var pts = [], x;
    for (x = 30; x <= 190; x += 16) pts.push(x + ',' + (((x - 30) / 16) % 2 ? 108 : 120));
    s += '<polyline points="' + pts.join(' ') + '" fill="none" stroke="' + INK + '" stroke-width="2"/>';
    s += '<circle cx="204" cy="112" r="11" fill="' + NAVY + '"/>' + tx(204, 116, '−', { mid: 1, c: '#fff', b: 1 });
    s += tx(30, 34, 'Sodium stearate, C₁₇H₃₅COO⁻ Na⁺', { b: 1, c: NAVY, fs: 13 });
    s += tx(30, 62, 'hydrophobic tail', { b: 1, fs: 11 }) + tx(30, 76, '(C₁₇H₃₅–, dissolves in grease)', { c: MUT, fs: 11 });
    s += tx(212, 88, 'hydrophilic head', { end: 1, b: 1, c: NAVY, fs: 11 }) + tx(212, 146, '–COO⁻ (faces water)', { end: 1, c: NAVY, fs: 11 });
    s += tx(30, 200, 'In a micelle the tails point into', { fs: 11 }) + tx(30, 215, 'the grease and the charged heads', { fs: 11 }) + tx(30, 230, 'stay in the water. Like charges on', { fs: 11 }) + tx(30, 245, 'the surface keep micelles apart,', { fs: 11 }) + tx(30, 260, 'so rinsing carries the grease away.', { fs: 11 });
    s += tx(380, 288, 'micelle (cross-section)', { mid: 1, b: 1, c: NAVY, fs: 12 });
    return s + '</svg>';
  })();

  /* 5. sweetness bar chart */
  var SWEET = [['Sucrose (cane sugar)', 1], ['Aspartame', 100], ['Saccharin', 550], ['Sucralose', 600], ['Alitame', 2000]];
  var FIG_SWEET = (function () {
    var s = frame(560, 240);
    s += tx(20, 28, 'Sweetness compared with cane sugar (sucrose = 1)', { b: 1, c: NAVY, fs: 13 });
    SWEET.forEach(function (r, i) {
      var y = 50 + i * 36, w = Math.max(2, r[1] * 0.17);
      s += tx(160, y + 17, r[0], { end: 1, fs: 12 }) + '<rect x="170" y="' + (y + 4) + '" width="' + w.toFixed(1) + '" height="18" rx="3" fill="' + (i ? OR : NAVY) + '"/>' + tx(176 + w, y + 17, String(r[1]), { b: 1, c: i ? OR : NAVY });
    });
    s += tx(20, 230, 'Approximate values, as quoted in Indian textbooks.', { c: MUT, fs: 11 });
    return s + '</svg>';
  })();

  /* 6. classification of polymers */
  var FIG_CLASS = (function () {
    var s = frame(560, 300), cols = [
      ['By source', [['Natural', 'starch, cellulose'], ['Semi-synthetic', 'cellulose acetate'], ['Synthetic', 'nylon, PVC']]],
      ['By structure', [['Linear', 'HDPE, PVC'], ['Branched', 'LDPE'], ['Cross-linked', 'bakelite, melamine']]],
      ['By molecular forces', [['Elastomers', 'rubber, neoprene'], ['Fibres', 'nylon-6,6, terylene'], ['Thermoplastics', 'polythene, PVC'], ['Thermosetting', 'bakelite']]],
      ['By synthesis', [['Addition', 'polythene, Teflon'], ['Condensation', 'nylon-6,6, bakelite'], ['Copolymer', 'Buna-S, PHBV']]]
    ];
    s += box(220, 14, 120, 30, NAVY, NAVY) + tx(280, 34, 'Polymers', { mid: 1, b: 1, c: '#fff', fs: 14 });
    cols.forEach(function (c, i) {
      var x = 8 + i * 138, cxm = x + 66;
      s += ln(280, 44, cxm, 70, MUT, 1.5) + box(x, 70, 132, 222);
      s += tx(cxm, 90, c[0], { mid: 1, b: 1, c: NAVY, fs: 12 });
      c[1].forEach(function (it, j) { var y = 116 + j * 44; s += tx(x + 8, y, it[0], { b: 1, c: OR, fs: 12 }) + tx(x + 8, y + 15, it[1], { c: INK, fs: 11 }); });
    });
    return s + '</svg>';
  })();

  /* 7. linear, branched and cross-linked chains */
  var FIG_SHAPE = (function () {
    var s = frame(560, 210);
    function chain(x0, y, len, c) { var p = [], x; for (x = x0; x <= x0 + len; x += 10) p.push(x + ',' + (y + (((x - x0) / 10) % 2 ? -4 : 4))); return '<polyline points="' + p.join(' ') + '" fill="none" stroke="' + (c || NAVY) + '" stroke-width="2"/>'; }
    s += tx(95, 28, 'Linear', { mid: 1, b: 1, c: NAVY, fs: 13 }) + tx(280, 28, 'Branched', { mid: 1, b: 1, c: NAVY, fs: 13 }) + tx(465, 28, 'Cross-linked', { mid: 1, b: 1, c: NAVY, fs: 13 });
    [60, 95, 130].forEach(function (y) { s += chain(25, y, 140); });
    s += chain(210, 95, 140) + ln(240, 95, 225, 65, NAVY, 2) + ln(280, 95, 300, 125, NAVY, 2) + ln(320, 95, 335, 62, NAVY, 2) + ln(255, 95, 245, 130, NAVY, 2);
    s += chain(395, 70, 140) + chain(395, 125, 140);
    [415, 455, 495].forEach(function (x) { s += ln(x, 74, x, 121, OR, 2.5); });
    s += tx(95, 165, 'close packing, high density', { mid: 1, c: MUT, fs: 11 }) + tx(95, 181, 'HDPE, PVC, nylon', { mid: 1, b: 1, fs: 11 });
    s += tx(280, 165, 'side chains, loose packing', { mid: 1, c: MUT, fs: 11 }) + tx(280, 181, 'LDPE', { mid: 1, b: 1, fs: 11 });
    s += tx(465, 165, '3-D network, hard, rigid', { mid: 1, c: MUT, fs: 11 }) + tx(465, 181, 'bakelite, melamine resin', { mid: 1, b: 1, fs: 11 });
    s += tx(280, 200, 'Orange links: covalent cross-links between chains', { mid: 1, c: OR, fs: 11 });
    return s + '</svg>';
  })();

  /* 8. vulcanisation */
  var FIG_VUL = (function () {
    var s = frame(560, 220);
    function chain(x0, y, len) { var p = [], x; for (x = x0; x <= x0 + len; x += 12) p.push(x + ',' + (y + (((x - x0) / 12) % 2 ? -5 : 5))); return '<polyline points="' + p.join(' ') + '" fill="none" stroke="' + NAVY + '" stroke-width="2"/>'; }
    s += tx(140, 28, 'Raw natural rubber', { mid: 1, b: 1, c: NAVY, fs: 13 }) + tx(420, 28, 'Vulcanised rubber', { mid: 1, b: 1, c: NAVY, fs: 13 });
    s += chain(40, 70, 200) + chain(30, 115, 200) + chain(45, 160, 190);
    s += tx(140, 195, 'chains slide past each other:', { mid: 1, c: MUT, fs: 11 }) + tx(140, 210, 'soft, sticky when hot, brittle when cold', { mid: 1, c: MUT, fs: 11 });
    s += chain(320, 70, 200) + chain(320, 115, 200) + chain(320, 160, 200);
    [[356, 75, 110], [452, 75, 110], [404, 120, 155], [500, 120, 155]].forEach(function (b) { s += ln(b[0], b[1], b[0], b[2], OR, 2.5) + '<rect x="' + (b[0] - 9) + '" y="' + ((b[1] + b[2]) / 2 - 9) + '" width="18" height="18" rx="4" fill="#FFFDF7" stroke="' + OR + '"/>' + tx(b[0], (b[1] + b[2]) / 2 + 4, 'S', { mid: 1, b: 1, c: OR, fs: 11 }); });
    s += tx(420, 195, '–S–S– cross-links hold chains together:', { mid: 1, c: MUT, fs: 11 }) + tx(420, 210, 'stronger, elastic over a wider range', { mid: 1, c: MUT, fs: 11 });
    s += arr(255, 115, 300, 115, OR, 2.5) + tx(278, 100, 'S, heat', { mid: 1, b: 1, c: OR, fs: 11 });
    return s + '</svg>';
  })();

  window.TC12 = {
    id: 'u15', name: 'Class 12 Chemistry (TN)',
    lead: 'The last unit of Volume 2 brings chemistry into the medicine cabinet, the kitchen, the bathroom and the plastics around you. It is a short, descriptive unit with almost no numericals, so it is a reliable source of one-mark and 2- and 3-mark answers: definitions (drug, therapeutic index, antiseptic, TFM, biodegradable polymer), classifications with examples, the cleansing action of soap, and the monomers and preparation of named polymers. Learn the examples exactly, draw the micelle and the enzyme active site neatly, and write polymer equations with their repeat units.',
    path: [
      ['Drugs and how they act', 'Learn the definition of a drug, chemotherapy and therapeutic index, the four ways of classifying drugs, then the enzyme and receptor pictures (competitive and allosteric inhibition, agonist and antagonist).'],
      ['Therapeutic classes', 'Make a table: class, what it does, two examples. Antacids, antihistamines, tranquilisers, analgesics (narcotic and non-narcotic), antipyretics, anaesthetics, antimicrobials (antibiotics, antiseptics, disinfectants) and antifertility drugs. Practise in the drug sorting lab.'],
      ['Chemicals in food', 'Learn the categories of food additives, named preservatives and antioxidants, sugar substitutes versus artificial sweeteners, and the sweetness order. Do the sweetness order lab.'],
      ['Soaps and detergents', 'Write the saponification equation, define TFM with the BIS grades, draw the micelle and explain the cleansing action, then the three types of detergents with one example each and the biodegradability point.'],
      ['Polymers', 'Learn the classification chart, free radical addition versus condensation, then each named polymer with its monomer, conditions and use: LDPE, HDPE, Teflon, PAN, nylon-6,6, nylon-6, terylene, bakelite, melamine, rubber, neoprene, Buna-N, Buna-S, PHBV, nylon-2-nylon-6.'],
      ['Practise and revise', 'Answer every practice question on paper, work the calculator and balancing labs, then go through the memory cards twice before the exam.']
    ],
    cold: [
      ['Therapeutic index', '$\\text{TI} = \\frac{\\text{maximum tolerated dose}}{\\text{minimum curative dose}}$: the larger it is, the safer the drug.'],
      ['Drug targets', 'Enzymes (competitive inhibitors block the active site; allosteric inhibitors bind elsewhere and change its shape) and receptors (agonists switch them on, antagonists block them).'],
      ['Antiseptic and disinfectant', 'Antiseptics are safe on living tissue (Dettol: chloroxylenol and terpineol); disinfectants are for non-living objects. 0.2% phenol is an antiseptic, 1% phenol a disinfectant.'],
      ['Soap and TFM', 'Soap is the Na or K salt of a long-chain fatty acid, made by saponification. Higher TFM, better soap: Grade 1 at least 76%, Grade 2 70%, Grade 3 60%.'],
      ['Detergents', 'Anionic (sodium lauryl sulphate), cationic (cetyltrimethylammonium bromide), non-ionic (polyethylene glycol stearate). They work in hard and acidic water; straight chains are biodegradable.'],
      ['Key polymers', 'Teflon from CF₂=CF₂, PAN (Orlon) from CH₂=CHCN, nylon-6,6 from adipic acid and hexamethylenediamine, terylene from ethylene glycol and terephthalic acid, natural rubber = cis-1,4-polyisoprene, PHBV and nylon-2-nylon-6 are biodegradable.']
    ],
    topics: [
      {
        id: 'drug', icon: '💊', name: 'Drugs, chemotherapy and classification of drugs', sec: '15.1 and 15.1.1',
        idea: '<p>A <b>drug</b> is a substance used to modify or explore physiological systems or disease states for the benefit of the person who takes it: for diagnosis, prevention, or cure and relief of disease. The word comes from the French <i>drogue</i>, a dry herb. A drug that interacts with macromolecular targets such as proteins and gives a useful biological response is a <b>medicine</b>, and treating disease with medicines is <b>chemotherapy</b>.</p><p>An ideal drug is non-toxic, biocompatible, biodegradable and free of side effects. In practice most drugs show side effects and toxicity at higher doses, which is why the gap between the useful dose and the harmful dose matters. It is measured by the <b>therapeutic index</b>, the ratio of the maximum tolerated dose to the minimum curative dose. A larger therapeutic index means a safer drug.</p><p>The book gives <b>four ways to classify drugs</b>, from the broadest to the most specific:</p><ol><li><b>Chemical structure</b>: drugs with a common skeleton, e.g. the penicillins (ampicillin, amoxicillin, methicillin), opiates, steroids, catecholamines. Same skeleton does not always mean same action: the penicillins act alike, but barbiturates and steroids have varied actions.</li><li><b>Pharmacological effect</b>: grouped by the overall effect, e.g. antibiotics (amoxicillin, ampicillin, cefixime, cefpodoxime, erythromycin, tetracycline) or antihypertensives (propranolol, atenolol, metoprolol succinate, amlodipine).</li><li><b>Target system (drug action)</b>: grouped by the biochemical process they affect. Streptomycin and erythromycin both stop bacterial protein synthesis, but streptomycin blocks its initiation while erythromycin stops new amino acids being added.</li><li><b>Site of action (molecular target)</b>: grouped by the enzyme or receptor they bind. This is the most specific class; drugs with the same target usually share a mechanism.</li></ol>',
        f: [
          ['Drug', 'Substance used for diagnosis, prevention, cure or relief of disease by modifying physiological systems'],
          ['Medicine', 'A drug that interacts with macromolecular targets (mostly proteins) to give a useful biological response'],
          ['Chemotherapy', 'Specific treatment of a disease using medicines'],
          ['Therapeutic index', '$\\text{TI} = \\frac{\\text{maximum tolerated dose}}{\\text{minimum curative dose}}$; larger TI, safer drug'],
          ['Four bases of classification', 'Chemical structure, pharmacological effect, target system (drug action), site of action (molecular target)'],
          ['Most specific classification', 'By site of action (molecular target)']
        ],
        ex: [
          ['Drug X cures at a minimum dose of 20 mg and is tolerated up to 600 mg. Drug Y cures at 50 mg and is tolerated up to 500 mg. Which is safer?', '$\\text{TI}_X = \\frac{600}{20} = 30$ and $\\text{TI}_Y = \\frac{500}{50} = 10$.<br>Drug X has the larger therapeutic index, so there is a wider gap between the curing dose and the harmful dose: <b>X is the safer drug</b>.'],
          ['Classify amoxicillin by (i) chemical structure and (ii) pharmacological effect.', '(i) By structure it is a <b>penicillin</b> (same skeleton as ampicillin and methicillin).<br>(ii) By effect it is an <b>antibiotic</b>, grouped with cefixime, erythromycin and tetracycline even though their structures differ.']
        ],
        rules: [['Similar structure does not guarantee similar action.', 'True for penicillins, but barbiturates and steroids with a common skeleton show different actions.'], ['The narrower the basis, the more useful the class to a chemist.', 'Classification by molecular target groups drugs that share a mechanism, which is what drug design needs.']],
        hooks: [['S-P-T-S: Structure, Pharmacology, Target system, Site', 'The four bases of classification, from broad to specific.'], ['Big TI, big safety margin', 'Therapeutic index = tolerated dose over curative dose.']],
        mist: ['Writing the therapeutic index upside down (curative dose over tolerated dose).', 'Saying all drugs with a similar structure have similar effects.', 'Confusing classification by target system (a process, like protein synthesis) with classification by site of action (a particular enzyme or receptor).'],
        board: 'One-mark questions on therapeutic index and on what a drug is; a 3-mark question “What are drugs? How are they classified?” is a book-back favourite.',
        ask: ['1 mark: the medicinal value of a drug is measured by ...', '2 marks: define chemotherapy and therapeutic index', '3 marks: what are drugs? how are they classified?']
      },
      {
        id: 'target', icon: '🎯', name: 'Drug-target interaction: enzymes and receptors', sec: '15.1.2',
        idea: '<p>Metabolism and cell signalling keep the body working. Microorganisms, chemicals or internal disorders can upset them, and medicines restore normal function. Most drugs act on <b>proteins</b> (enzymes and receptors), some on lipids.</p><p><b>Enzymes as drug targets.</b> Enzymes catalyse biochemical reactions at their <b>active site</b>. Blocking an enzyme a pathogen needs stops the pathogen.</p><ul><li><b>Competitive inhibitors</b> look like the substrate, sit in the active site and keep the real substrate out. Sulphanilamide resembles p-aminobenzoic acid (PABA) and competitively inhibits the bacterial enzyme dihydropteroate synthase (DHPS). The bacteria cannot make folic acid, so their growth slows.</li><li><b>Allosteric (non-competitive) inhibitors</b> bind at a different place, the <b>allosteric site</b>. This changes the shape of the active site so the substrate no longer fits.</li></ul><p><b>Receptors as drug targets.</b> Receptors are proteins, usually embedded in the cell membrane with their active site facing outside. They receive chemical messengers (neurotransmitters, hormones) and pass the message into the cell, and they are highly selective.</p><ul><li><b>Antagonists</b> bind the receptor and block its natural function. Caffeine blocks adenosine receptors, so we feel less sleepy.</li><li><b>Agonists</b> mimic the natural messenger and switch the receptor on; useful when the natural messenger is lacking. Morphine binds opioid receptors and suppresses the signals that cause pain.</li></ul><p>Most receptors are <b>chiral</b>, so the two enantiomers of a drug can act differently.</p>',
        fig: FIG_SITE, cap: 'An enzyme’s active site. (1) The substrate fits and reacts. (2) A competitive inhibitor of similar shape occupies the site. (3) An allosteric inhibitor binds at another site and distorts the active site.',
        figs: [{ svg: FIG_REC, cap: 'Receptors in the cell membrane. An agonist mimics the messenger and activates the receptor; an antagonist binds without activating it and blocks the messenger.' }],
        f: [
          ['Active site', 'Region of an enzyme where the substrate binds and reacts'],
          ['Competitive inhibitor', 'Substrate look-alike that occupies the active site (sulphanilamide vs PABA at DHPS)'],
          ['Allosteric inhibitor', 'Binds at the allosteric site, changes the shape of the active site'],
          ['Receptor', 'Membrane protein that receives a chemical messenger and transmits the message into the cell'],
          ['Antagonist', 'Binds the receptor and blocks its natural function (caffeine at adenosine receptors)'],
          ['Agonist', 'Mimics the natural messenger and activates the receptor (morphine at opioid receptors)']
        ],
        ex: [
          ['Why does sulphanilamide stop bacterial growth but not harm human cells in the same way?', 'Bacteria must <b>make their own folic acid</b> from PABA using the enzyme DHPS. Sulphanilamide looks like PABA, occupies the active site of DHPS (competitive inhibition) and blocks folic acid synthesis, so bacterial growth slows. Human cells do not make folic acid this way (we take it in food), so this pathway is not our target.'],
          ['A patient lacks a natural neurotransmitter. Would an agonist or an antagonist help?', 'An <b>agonist</b>: it binds the same receptor and mimics the missing messenger, switching the receptor on. An antagonist would block the receptor further.']
        ],
        rules: [['Competitive inhibitor: same site, similar shape.', 'Allosteric inhibitor: different site, changes the shape of the active site.'], ['Agonist turns ON, antagonist turns OFF.', 'Both bind the receptor; only the agonist produces the message.']],
        hooks: [['Caffeine keeps you awake by saying “no” to adenosine', 'Antagonist at the adenosine receptor.'], ['Sulpha drug = fake PABA', 'Competitive inhibition of DHPS.']],
        mist: ['Saying an allosteric inhibitor binds at the active site.', 'Calling morphine an antagonist: it is an agonist at opioid receptors.', 'Forgetting that receptors are chiral, so enantiomers can differ in action.'],
        board: 'A 5-mark question on drug-target interaction (enzymes and receptors) with diagrams, or 2- and 3-mark questions on agonists and antagonists, competitive inhibition with the sulphanilamide example.',
        ask: ['1 mark: drugs that bind a receptor and inhibit its natural function are ...', '2 marks: what are agonists and antagonists?', '3 marks: explain competitive and allosteric inhibition', '5 marks: explain drug-target interaction with enzymes and receptors']
      },
      {
        id: 'therapy', icon: '🩺', name: 'Antacids, antihistamines, tranquilisers, analgesics, antipyretics and anaesthetics', sec: '15.1.2 (therapeutic action of different classes of drugs)',
        idea: '<p><b>Antacids</b> relieve the burning of excess stomach acid. Early remedies were weak bases such as Al(OH)₃ and Mg(OH)₂ (milk of magnesia) and NaHCO₃. They neutralise the acid, but too much makes the stomach alkaline and triggers still more acid. <b>Histamine</b> stimulates HCl secretion by acting on receptors in the stomach wall, so drugs that block those receptors, <b>cimetidine</b> and <b>ranitidine</b> (structurally similar to histamine), cut the acid at its source. Later, proton pump inhibitors such as omeprazole and lansoprazole were developed.</p><p><b>Antihistamines</b> interfere with the natural action of histamine and prevent allergic reactions (sneezing, itching, rashes): brompheniramine, terfenadine, cetirizine. They do not reduce stomach acid, because acid secretion is triggered through a different histamine receptor, the one that cimetidine and ranitidine block.</p><p><b>Tranquilisers</b> are neurologically active drugs acting on the central nervous system; the book describes them as working by blocking the neurotransmitter dopamine in the brain (write this in the exam; strictly, that describes the antipsychotic tranquilisers, while chlordiazepoxide and the barbiturates act by enhancing the inhibitory neurotransmitter GABA). They reduce anxiety and stress and are used in mental illness: chlordiazepoxide, meprobamate (equanil); barbiturates such as veronal, luminal and seconal are hypnotics (sleep-inducing).</p><p><b>Analgesics</b> relieve pain without loss of consciousness.</p><ul><li><b>Non-narcotic</b> (non-addictive): aspirin, ibuprofen, diclofenac, paracetamol. Aspirin blocks the synthesis of prostaglandins, which cause pain and inflammation; it also prevents blood clotting (used to prevent heart attacks), but can cause stomach bleeding.</li><li><b>Narcotic</b> (addictive; induce sleep and, in large doses, coma or death): morphine, codeine, heroin. Used only for severe pain, e.g. after surgery or in terminal cancer.</li></ul><p><b>Antipyretics</b> lower body temperature in fever: paracetamol, aspirin, ibuprofen. Paracetamol and aspirin are both analgesic and antipyretic.</p><p><b>Anaesthetics</b> produce loss of sensation. <b>General</b> anaesthetics act on the whole body with loss of consciousness (nitrous oxide, isoflurane, propofol); <b>local</b> anaesthetics numb one area (lidocaine, procaine).</p>',
        fig: FIG_ASP, cap: 'Aspirin (acetylsalicylic acid): the –COOH and acetoxy (–O–CO–CH₃) groups are on neighbouring ring carbons. Paracetamol: –OH and –NH–CO–CH₃ are para to each other.',
        f: [
          ['Antacid', 'Neutralises or reduces excess stomach acid: Mg(OH)₂, Al(OH)₃, NaHCO₃; cimetidine, ranitidine; omeprazole'],
          ['Antihistamine', 'Blocks histamine’s action in allergy: brompheniramine, terfenadine, cetirizine'],
          ['Tranquiliser', 'Acts on the central nervous system, relieves anxiety and stress: chlordiazepoxide, meprobamate (equanil), barbiturates'],
          ['Non-narcotic analgesic', 'Pain relief without addiction: aspirin, ibuprofen, diclofenac, paracetamol'],
          ['Narcotic analgesic', 'Severe pain, addictive, sleep-inducing: morphine, codeine, heroin'],
          ['Antipyretic', 'Lowers fever: paracetamol, aspirin, ibuprofen'],
          ['Anaesthetic', 'General (whole body, unconscious): N₂O, isoflurane, propofol. Local: lidocaine, procaine']
        ],
        rx: [
          ['Mg(OH)₂ + 2HCl → MgCl₂ + 2H₂O', 'Milk of magnesia neutralises stomach acid'],
          ['Al(OH)₃ + 3HCl → AlCl₃ + 3H₂O', 'Aluminium hydroxide gel as antacid'],
          ['NaHCO₃ + HCl → NaCl + H₂O + CO₂', 'Baking soda as antacid; the CO₂ causes belching'],
          ['C₆H₄(OH)COOH + (CH₃CO)₂O → C₆H₄(OCOCH₃)COOH + CH₃COOH', 'Preparation of aspirin: salicylic acid + acetic anhydride, warmed with a few drops of conc. H₂SO₄ (or H₃PO₄); acetylation of the –OH group']
        ],
        ex: [
          ['Why is excessive use of NaHCO₃ or Mg(OH)₂ as an antacid not advised, and what is the better approach?', 'These bases neutralise the acid but can make the stomach contents alkaline, which signals the stomach to <b>produce even more acid</b>. They treat the symptom, not the cause. The better approach is to block the histamine receptors that trigger acid secretion, using <b>cimetidine or ranitidine</b>.'],
          ['Name one substance that acts as both analgesic and antipyretic, and give one caution about it.', '<b>Paracetamol</b> (or aspirin). Caution for aspirin: it irritates the stomach lining and can cause bleeding, so it should not be taken on an empty stomach; it also slows blood clotting.']
        ],
        rules: [['Antihistamines do not cure acidity.', 'Allergy antihistamines and acid-reducing histamine blockers act on different histamine receptors.'], ['Narcotic means addictive and sleep-inducing.', 'Morphine and codeine are narcotic; aspirin and paracetamol are not.']],
        hooks: [['“Morphine Makes you Mellow”', 'Morphine, codeine, heroin: narcotic analgesics.'], ['Para-cet-amol: pain and pyrexia', 'Paracetamol is both analgesic and antipyretic.']],
        mist: ['Listing paracetamol as a narcotic analgesic.', 'Writing aspirin as salicylic acid; aspirin is acetylsalicylic acid.', 'Saying ranitidine neutralises acid like a base; it blocks receptors.'],
        board: 'Frequent one-mark items (which is an analgesic, chemical name of aspirin), 2 marks on narcotic and non-narcotic analgesics with examples, 3 marks on how tranquilisers work or on antacids.',
        ask: ['1 mark: which of these is an analgesic?', '2 marks: name a drug that is both analgesic and antipyretic', '2 marks: write the structural formula of aspirin', '3 marks: narcotic and non-narcotic drugs with examples'],
        lab: 'drugsort'
      },
      {
        id: 'micro', icon: '🦠', name: 'Antimicrobials (antibiotics, antiseptics, disinfectants) and antifertility drugs', sec: '15.1.2 (therapeutic action of different classes of drugs)',
        idea: '<p><b>Antimicrobials</b> prevent, destroy or inhibit the growth of pathogenic microbes (bacteria, viruses, fungi). They include antibiotics, antiseptics and disinfectants (and antiviral and antifungal drugs).</p><p><b>Antibiotics</b> are substances produced by microorganisms (or made synthetically) that kill or inhibit other microorganisms. Penicillin, discovered by Alexander Fleming, was the first. Antibiotics are <b>bactericidal</b> (kill bacteria: penicillin, ofloxacin, aminoglycosides) or <b>bacteriostatic</b> (stop growth: erythromycin, tetracycline, chloramphenicol). <b>Broad-spectrum</b> antibiotics act on a wide range of bacteria (chloramphenicol, ampicillin, amoxicillin, tetracycline); <b>narrow-spectrum</b> ones act on a few (penicillin G).</p><p><b>Antiseptics</b> kill or inhibit microbes and are safe to apply to <b>living tissue</b> (wounds, cuts, skin): Dettol (a mixture of <b>chloroxylenol and terpineol</b>), tincture of iodine (2 to 3% iodine in alcohol and water), iodoform, boric acid (a weak antiseptic for eyes), hydrogen peroxide, bithionol (added to soaps).</p><p><b>Disinfectants</b> kill microbes on <b>non-living objects</b> (floors, drains, instruments) and are too harsh for skin: chlorine (0.2 to 0.4 ppm in drinking water), sulphur dioxide in low concentration, 1% phenol. The same compound can be both, depending on concentration: <b>0.2% phenol is an antiseptic, 1% phenol a disinfectant</b>.</p><p><b>Antifertility drugs</b> (birth control pills, contraceptives) control pregnancy. They are mixtures of synthetic hormone analogues, a progestogen and an oestrogen: <b>norethindrone</b> and <b>ethynylestradiol (novestrol)</b>.</p>',
        f: [
          ['Antibiotic', 'Produced by microorganisms (or synthetic), kills or inhibits other microbes: penicillin, amoxicillin, tetracycline'],
          ['Bactericidal / bacteriostatic', 'Kills bacteria (penicillin, ofloxacin) / stops their growth (erythromycin, tetracycline, chloramphenicol)'],
          ['Broad / narrow spectrum', 'Many kinds of bacteria (chloramphenicol, ampicillin) / a few (penicillin G)'],
          ['Antiseptic', 'Safe on living tissue: Dettol (chloroxylenol + terpineol), tincture of iodine, boric acid, H₂O₂'],
          ['Disinfectant', 'For non-living objects: chlorine (0.2 to 0.4 ppm), SO₂ (low conc.), 1% phenol'],
          ['Antifertility drug', 'Controls pregnancy: norethindrone, ethynylestradiol (novestrol)']
        ],
        ex: [
          ['How do antiseptics differ from disinfectants? Give one example of each.', '<b>Antiseptics</b> kill or stop microbes and can be applied to living tissue such as wounds and skin, e.g. Dettol, tincture of iodine.<br><b>Disinfectants</b> kill microbes on non-living objects (floors, toilets, instruments) and harm living tissue, e.g. 1% phenol, chlorine.<br>The difference is often one of concentration: 0.2% phenol is antiseptic, 1% phenol is disinfectant.'],
          ['Why is chlorine added to drinking water at only 0.2 to 0.4 ppm?', 'At this level it kills disease-causing microbes in the water (it acts as a disinfectant) but is too dilute to harm people who drink the water. Higher levels would make the water unpleasant and harmful.']
        ],
        rules: [['Living tissue: antiseptic. Non-living: disinfectant.', 'Same substance can be either, depending on concentration (phenol 0.2% vs 1%).'], ['Antibiotics act on bacteria, not on viruses.', 'Colds and flu (viral) are not cured by antibiotics; misuse breeds resistant bacteria.']],
        hooks: [['Dettol = C + T', 'Chloroxylenol and terpineol.'], ['“Nor-Eth” controls birth', 'Norethindrone and ethynylestradiol: antifertility drugs.']],
        mist: ['Saying Dettol contains phenol as its active ingredient; it is chloroxylenol with terpineol.', 'Calling chloramphenicol narrow-spectrum; it is broad-spectrum.', 'Writing that disinfectants can be applied to wounds.'],
        board: 'Book-back 2-mark questions: the chemical responsible for Dettol’s antiseptic property; how antiseptics differ from disinfectants; what are antibiotics; what are antifertility drugs, with examples.',
        ask: ['1 mark: penicillin is an example of ...', '2 marks: which chemical gives Dettol its antiseptic property?', '2 marks: how do antiseptics differ from disinfectants?', '2 marks: what are antifertility drugs? give examples']
      },
      {
        id: 'food', icon: '🥫', name: 'Food additives: preservatives, antioxidants and food colours', sec: '15.2, 15.2.1, 15.2.2 and 15.2.3',
        idea: '<p><b>Food additives</b> are substances not naturally part of a food, added to improve its quality: to raise its nutritive, sensory or practical value and to increase shelf life. The book’s categories: aroma compounds, artificial sweeteners, food colours, antioxidants, preservatives, buffering substances, stabilisers, vitamins and minerals.</p><p>Their advantages: preservatives reduce spoilage and extend shelf life; added vitamins and minerals make up for losses in processing; flavouring agents improve aroma; antioxidants prevent the formation of possibly toxic products of fat oxidation.</p><p><b>Preservatives</b> stop or slow the decay of food by microbes (fermentation, souring, rotting).</p><ul><li>Organic acids and their salts: <b>benzoic acid, sorbic acid</b> and their salts (sodium benzoate in sauces, soft drinks and jams) inhibit fungi, yeasts and bacteria.</li><li>Alkyl esters of p-hydroxybenzoic acid (parabens): work even in less acidic foods.</li><li><b>Acetic acid</b> (vinegar): pickles and preserved vegetables.</li><li><b>Sodium metabisulphite</b> (Na₂S₂O₅): fresh vegetables and fruits.</li><li>Traditional: table salt, sugar, vegetable oils. Physical methods: heat (pasteurisation, sterilisation), cold (chilling, freezing), drying (dehydration) and irradiation.</li></ul><p><b>Antioxidants</b> slow the oxidation of fats and oils that makes food rancid. <b>BHT</b> (butylated hydroxytoluene) and <b>BHA</b> (butylated hydroxyanisole) react with free radicals and break the chain reaction of oxidation. <b>Sulphur dioxide and sulphites</b> act as antioxidants, antimicrobial agents and enzyme inhibitors (they stop cut fruit browning). Vitamin C and vitamin E are natural antioxidants.</p><p><b>Food colours</b> make food look attractive and replace colour lost in processing. Natural colours include turmeric (curcumin), carotenoids, chlorophyll and caramel. Synthetic colours permitted in India include tartrazine and sunset yellow (yellow), carmoisine, ponceau 4R and erythrosine (red), brilliant blue and indigo carmine (blue) and fast green; their use is limited by FSSAI rules because excess can cause allergies.</p>',
        f: [
          ['Food additive', 'Substance not naturally in food, added to improve quality or shelf life'],
          ['Preservatives', 'Benzoic acid, sorbic acid and their salts; parabens; acetic acid; sodium metabisulphite'],
          ['Antioxidants', 'BHT, BHA (free radical scavengers), SO₂ and sulphites, vitamins C and E'],
          ['Emulsifiers', 'Sucrose esters of palmitic and stearic acid (keep oil and water mixed)'],
          ['Food colours', 'Natural: turmeric, carotenoids, caramel. Synthetic: tartrazine, sunset yellow, erythrosine'],
          ['Physical preservation', 'Heat, cold, drying, irradiation']
        ],
        rx: [['C₆H₅COOH + NaOH → C₆H₅COONa + H₂O', 'Sodium benzoate, a common preservative, is the sodium salt of benzoic acid']],
        ex: [
          ['What are food preservatives? Give two examples and the foods they are used in.', 'Preservatives are additives that <b>prevent spoilage of food by microorganisms</b> (fermentation, souring, decay) and so extend shelf life.<br>Examples: <b>sodium benzoate</b> in sauces, jams and soft drinks; <b>acetic acid</b> (vinegar) in pickles; sodium metabisulphite for fruits and vegetables.'],
          ['Why do biscuits and chips packets often list BHA or BHT?', 'These foods contain fats and oils that slowly react with oxygen in free-radical chain reactions and turn rancid. BHA and BHT trap the free radicals and stop the chain, so the fat does not oxidise and the food keeps its taste longer.']
        ],
        rules: [['Preservative stops microbes; antioxidant stops oxidation.', 'SO₂ and sulphites do both, and also inhibit enzymes.'], ['Sodium benzoate works best in acidic foods.', 'Parabens are used when the food is less acidic.']],
        hooks: [['BHT and BHA: “Butylated Heroes Trap radicals”', 'Both are antioxidants that end free-radical chains.'], ['Vinegar for pickles, benzoate for sauces, metabisulphite for fruit', 'Three preservatives, three foods.']],
        mist: ['Calling BHT a preservative against bacteria; it is an antioxidant.', 'Saying food additives are always harmful; permitted additives within limits make food safer and longer-lasting.'],
        board: 'Two-mark “What are food preservatives?” and one-mark items on antioxidants (BHT, BHA) and food additive categories.',
        ask: ['1 mark: an example of an antioxidant used in food', '2 marks: what are food preservatives?', '3 marks: write a note on food additives']
      },
      {
        id: 'sweet', icon: '🍬', name: 'Sugar substitutes and artificial sweetening agents', sec: '15.2.4 and 15.2.5',
        idea: '<p><b>Sugar substitutes</b> give a sweet taste like sugar but are metabolised <b>without the influence of insulin</b>, so they suit diabetic patients: <b>sorbitol, xylitol, mannitol</b> (sugar alcohols). They still give some energy.</p><p><b>Artificial sweetening agents</b> are synthetic compounds that taste sweet but have <b>negligible nutritional (calorific) value</b>: saccharin, aspartame, sucralose and alitame. Because they are hundreds to thousands of times sweeter than cane sugar, only tiny amounts are needed.</p><ul><li><b>Saccharin</b> (ortho-sulphobenzimide): the first artificial sweetener, about 550 times sweeter than sugar. It is excreted unchanged in urine, so it is inert in the body; used as its soluble sodium salt.</li><li><b>Aspartame</b>: methyl ester of the dipeptide of aspartic acid and phenylalanine, about 100 times sweeter. It <b>decomposes at cooking temperature</b>, so it is used only in cold foods and soft drinks; people with phenylketonuria must avoid it.</li><li><b>Sucralose</b>: a trichloro derivative of sucrose, about 600 times sweeter; it looks and tastes like sugar and is <b>stable at cooking temperature</b>.</li><li><b>Alitame</b>: about 2000 times sweeter, more stable than aspartame; its sweetness is hard to control in food.</li></ul>',
        fig: FIG_SWEET, cap: 'Relative sweetness of artificial sweeteners (cane sugar = 1). Only milligrams of alitame or sucralose are needed in place of grams of sugar.',
        f: [
          ['Sugar substitutes', 'Sorbitol, xylitol, mannitol: metabolised without insulin'],
          ['Artificial sweeteners', 'Saccharin, aspartame, sucralose, alitame: sweet, negligible calories'],
          ['Saccharin', 'About 550 × sugar; excreted unchanged in urine'],
          ['Aspartame', 'About 100 × sugar; unstable at cooking temperature, used in cold drinks'],
          ['Sucralose', 'About 600 × sugar; trichloro derivative of sucrose; heat-stable'],
          ['Alitame', 'About 2000 × sugar; sweetness hard to control']
        ],
        ex: [
          ['A cup of tea is sweetened with 10 g of sugar. What mass of saccharin (550 times sweeter) gives the same sweetness?', 'Mass needed = $\\frac{10}{550}$ g = 0.0182 g = <b>18.2 mg</b> of saccharin. This is why tablets of a few milligrams replace teaspoons of sugar.'],
          ['Which sweetener would you choose for a sweet that is baked, and why not aspartame?', '<b>Sucralose</b>: it is stable at cooking temperatures. Aspartame breaks down when heated and loses its sweetness, so it suits only cold drinks and foods.']
        ],
        rules: [['Sugar substitute versus artificial sweetener.', 'Substitutes (sorbitol) still give energy but need no insulin; artificial sweeteners give almost no energy.'], ['Heat: sucralose yes, aspartame no.', 'Aspartame decomposes at cooking temperature.']],
        hooks: [['A-S-S-A climbs the ladder: Aspartame 100, Saccharin 550, Sucralose 600, Alitame 2000', 'Sweetness order from least to most.'], ['Sorbitol, Xylitol, Mannitol: the “-itols” for diabetics', 'Sugar alcohols used as sugar substitutes.']],
        mist: ['Saying aspartame can be used in baking.', 'Calling sorbitol an artificial sweetener with no calories; it is a sugar substitute that gives energy.', 'Mixing up saccharin (550) and sucralose (600) in the order.'],
        board: 'Book-back 2 marks: which sweetening agents are used to prepare sweets for a diabetic patient? One-mark questions on the most stable or the sweetest sweetener.',
        ask: ['1 mark: which artificial sweetener is unstable at cooking temperature?', '2 marks: sweetening agents for a diabetic patient', '3 marks: write a note on artificial sweetening agents'],
        lab: 'sweetorder'
      },
      {
        id: 'soap', icon: '🧼', name: 'Soaps: saponification, TFM and cleansing action', sec: '15.3 and 15.3.1',
        idea: '<p>Soaps and detergents are the two main <b>cleansing agents</b>. A <b>soap</b> is the sodium or potassium salt of a higher (long-chain) fatty acid, e.g. sodium stearate C₁₇H₃₅COONa, sodium palmitate C₁₅H₃₁COONa. Sodium soaps are hard (bath and laundry soaps); potassium soaps are soft and used in shaving creams and liquid soaps.</p><p><b>Saponification</b>: animal fats and vegetable oils are glyceryl esters (triglycerides) of long-chain fatty acids. Heating them with aqueous NaOH hydrolyses the ester to the soap and glycerol. <b>Common salt</b> is added to lower the solubility of the soap, which separates out (salting out); glycerol stays in solution. Colours, perfumes and medicinal chemicals are then mixed in.</p><p><b>Total Fatty Matter (TFM)</b> is the total fatty matter separated from a sample after splitting it with mineral acid. The higher the TFM, the better the soap. BIS minimum values: Grade 1, 76%; Grade 2, 70%; Grade 3, 60%. Other quality factors: lather, moisture content, mushiness, matter insoluble in alcohol.</p><p><b>Cleansing action.</b> A soap molecule has a long non-polar, <b>hydrophobic</b> hydrocarbon tail and a polar, <b>hydrophilic</b> –COO⁻ head. In water the tails dissolve in the grease on the cloth and the heads stay in the water, so the grease is wrapped into tiny droplets called <b>micelles</b>. The surface of every micelle carries the same negative charge, so the micelles repel each other and do not merge. Rinsing washes them away with the dirt. Soap thus acts as an <b>emulsifying agent</b> between water and water-insoluble grease.</p><p><b>Limits of soap.</b> In hard water, Ca²⁺ and Mg²⁺ ions form insoluble calcium and magnesium soaps (scum) that stick to clothes, and soap is wasted. In acidic water, the free fatty acid separates out and does not clean.</p>',
        fig: FIG_MIC, cap: 'Left: a soap molecule, a long hydrophobic tail with a hydrophilic carboxylate head. Right: a micelle round an oil drop, tails inside the grease, negative heads outside in the water with Na⁺ ions around.',
        f: [
          ['Soap', 'Sodium or potassium salt of a long-chain fatty acid'],
          ['Saponification', 'Alkaline hydrolysis of a triglyceride (fat or oil) to soap and glycerol'],
          ['Salting out', 'NaCl added to separate the soap from glycerol and lye'],
          ['TFM', '$\\text{TFM} = \\frac{\\text{mass of fatty matter}}{\\text{mass of soap sample}}\\times 100$; Grade 1 ≥ 76%, Grade 2 ≥ 70%, Grade 3 ≥ 60%'],
          ['Micelle', 'Cluster of soap ions: tails in the grease, charged heads facing water'],
          ['Hard water problem', 'Ca²⁺ and Mg²⁺ precipitate insoluble soaps (scum)']
        ],
        rx: [
          ['(C₁₇H₃₅COO)₃C₃H₅ + 3NaOH → 3C₁₇H₃₅COONa + C₃H₅(OH)₃', 'Saponification of glyceryl tristearate: heat with aqueous NaOH, then salt out with NaCl'],
          ['2C₁₇H₃₅COONa + Ca²⁺ → (C₁₇H₃₅COO)₂Ca↓ + 2Na⁺', 'Soap in hard water forms insoluble calcium stearate (scum); Mg²⁺ behaves the same way'],
          ['C₁₇H₃₅COONa + HCl → C₁₇H₃₅COOH + NaCl', 'In acid, insoluble stearic acid separates: soap fails in acidic water']
        ],
        der: [
          {
            kind: 'Process', h: 'Manufacture of soap by saponification (kettle process)',
            steps: [
              'Oil or fat (a glyceryl ester of long-chain fatty acids) is heated with aqueous sodium hydroxide in a large kettle.',
              'The ester is hydrolysed: (C₁₇H₃₅COO)₃C₃H₅ + 3NaOH → 3C₁₇H₃₅COONa + C₃H₅(OH)₃. The mixture contains soap, glycerol and excess alkali.',
              'Common salt is added. It lowers the solubility of the soap, which separates as a curd on the surface; glycerol and excess alkali stay in the aqueous layer (spent lye), from which glycerol is recovered.',
              'The soap is washed, and colours, perfumes and medicinal chemicals (for example bithionol in medicated soaps) are mixed in.',
              'The soap is cast into bars and dried; its quality is graded by TFM.'
            ],
            res: 'Fat + NaOH → soap + glycerol; NaCl salts out the soap.'
          }
        ],
        ex: [
          ['A 5.00 g sample of a toilet soap gives 3.85 g of fatty matter on splitting with mineral acid. Find its TFM and grade.', '$\\text{TFM} = \\frac{3.85}{5.00}\\times 100 = 77\\%$.<br>This is above the 76% minimum, so the soap is <b>Grade 1</b>.'],
          ['Why do soaps not work in hard water?', 'Hard water contains Ca²⁺ and Mg²⁺ ions. They react with soap to form <b>insoluble calcium and magnesium salts of fatty acids</b>: 2C₁₇H₃₅COONa + Ca²⁺ → (C₁₇H₃₅COO)₂Ca↓ + 2Na⁺. This scum sticks to clothes and the soap is used up before it can form micelles, so it does not lather or clean.']
        ],
        rules: [['Tail in grease, head in water.', 'This is the whole basis of the micelle; draw it every time.'], ['Higher TFM, better soap.', 'Grade 1 needs at least 76% TFM.']],
        hooks: [['Salt pulls soap out', 'NaCl salting out separates soap from glycerol.'], ['76-70-60', 'Minimum TFM for Grades 1, 2 and 3.']],
        mist: ['Writing the saponification products as soap + water; the by-product is glycerol.', 'Drawing micelles with the tails pointing outwards into water.', 'Saying a higher TFM means poorer soap.'],
        board: 'A 3- or 5-mark question on the cleansing action of soaps with the micelle diagram; 2 marks on why soap fails in hard water; one-mark items on TFM.',
        ask: ['1 mark: TFM of a Grade 1 soap', '2 marks: why do soaps not work in hard water?', '3 marks: explain saponification with an equation', '5 marks: explain the cleansing action of soaps and detergents'],
        lab: 'soapsort'
      },
      {
        id: 'deterg', icon: '🫧', name: 'Synthetic detergents: anionic, cationic and non-ionic', sec: '15.3.2',
        idea: '<p><b>Synthetic detergents</b> are formulated products whose active part is a sodium salt of an alkyl hydrogen sulphate or of a long-chain alkylbenzenesulphonic acid. Like soaps they have a long hydrophobic tail and a hydrophilic head, so their cleansing action is the same (micelles). Unlike soaps they <b>work in hard water and in acidic water</b>, because their calcium and magnesium salts are soluble and the sulphonic acids are strong acids.</p><p>There are three types, named by the charge on the part that cleans:</p><ul><li><b>Anionic detergents</b>: the large part is an anion. Sodium alkyl sulphates such as <b>sodium lauryl sulphate</b> C₁₁H₂₃CH₂OSO₃⁻Na⁺ (made from lauryl alcohol and H₂SO₄, then neutralised with NaOH) and <b>sodium dodecylbenzenesulphonate</b> C₁₂H₂₅C₆H₄SO₃⁻Na⁺. Used in household washing powders and toothpastes.</li><li><b>Cationic detergents</b>: the large part is a cation, usually a quaternary ammonium salt (acetate, chloride or bromide), e.g. <b>cetyltrimethylammonium bromide</b> [CH₃(CH₂)₁₅N(CH₃)₃]⁺Br⁻. Germicidal; used in hair conditioners; costlier.</li><li><b>Non-ionic detergents</b>: no ions; the polar part is a chain of –OH and ether groups, e.g. the ester of stearic acid and polyethylene glycol, CH₃(CH₂)₁₆COO(CH₂CH₂O)ₙCH₂CH₂OH. Used in liquid dishwashing detergents.</li></ul><p><b>Biodegradability.</b> Detergents with <b>branched</b> hydrocarbon chains are not easily broken down by bacteria; they persist in rivers and lakes and cause foam that harms aquatic life. Detergents with <b>unbranched (linear)</b> chains are biodegradable, so modern detergents use linear alkyl chains. Phosphates added as builders also cause eutrophication of water bodies.</p>',
        f: [
          ['Synthetic detergent', 'Sodium salt of an alkyl hydrogen sulphate or of a long-chain alkylbenzenesulphonic acid'],
          ['Anionic', 'Sodium lauryl sulphate, sodium dodecylbenzenesulphonate: washing powders, toothpaste'],
          ['Cationic', 'Quaternary ammonium salts, e.g. cetyltrimethylammonium bromide: germicidal, hair conditioners'],
          ['Non-ionic', 'Polyethylene glycol stearate: liquid dishwashing detergents'],
          ['Advantage over soap', 'Work in hard and acidic water'],
          ['Biodegradable detergents', 'Linear (unbranched) alkyl chains; branched chains persist and cause foam']
        ],
        rx: [
          ['C₁₁H₂₃CH₂OH + H₂SO₄ → C₁₁H₂₃CH₂OSO₃H + H₂O', 'Lauryl alcohol is sulphated (esterified) with conc. H₂SO₄'],
          ['C₁₁H₂₃CH₂OSO₃H + NaOH → C₁₁H₂₃CH₂OSO₃Na + H₂O', 'Neutralisation gives sodium lauryl sulphate, an anionic detergent']
        ],
        ex: [
          ['Write a note on synthetic detergents.', 'Synthetic detergents are sodium salts of alkyl hydrogen sulphates or of long-chain alkylbenzenesulphonic acids. They clean by forming micelles, like soap, but they also work in <b>hard water</b> (their Ca and Mg salts are soluble) and in <b>acidic</b> water. Types: anionic (sodium lauryl sulphate), cationic (cetyltrimethylammonium bromide) and non-ionic (polyethylene glycol stearate). Those with linear chains are biodegradable.'],
          ['A detergent causes foam to persist in a river for weeks. What is the likely structural reason, and the fix?', 'Its hydrocarbon chain is probably <b>branched</b>; bacteria cannot break branched chains down easily, so the detergent persists. Using detergents with <b>linear (unbranched)</b> chains makes them biodegradable.']
        ],
        rules: [['Name the type by the charge on the long chain.', 'Lauryl sulphate anion: anionic; cetyltrimethylammonium cation: cationic.'], ['Branched: not biodegradable. Linear: biodegradable.', 'The opposite of what many students guess.']],
        hooks: [['A-C-N: Anionic washes clothes, Cationic Conditions hair, Non-ionic does the dishes', 'Typical uses of the three types.'], ['Straight chains go away', 'Linear alkyl chains are biodegradable.']],
        mist: ['Calling sodium lauryl sulphate a cationic detergent.', 'Saying detergents fail in hard water like soap.', 'Stating that branched-chain detergents are more biodegradable.'],
        board: 'Book-back 2 marks: write a note on synthetic detergents; frequently joined with soap in the 5-mark “cleansing action of soaps and detergents”. One-mark items ask for the type of a named detergent.',
        ask: ['1 mark: CTAB is a ... detergent', '2 marks: write a note on synthetic detergents', '3 marks: three types of detergents with examples']
      },
      {
        id: 'polyclass', icon: '🧵', name: 'Polymers and their classification; types of polymerisation', sec: '15.4, 15.4.1 and 15.4.2',
        idea: '<p>A <b>polymer</b> (Greek: many parts) is a very large molecule (macromolecule) built from many repeating structural units, the <b>monomers</b>. PVC, for example, is made from vinyl chloride. The process is <b>polymerisation</b>.</p><p><b>Classification</b>:</p><ul><li><b>By source</b>: natural (starch, cellulose, proteins, natural rubber); semi-synthetic (cellulose acetate, cellulose nitrate); synthetic (polythene, nylon, PVC).</li><li><b>By structure</b>: linear (HDPE, PVC, nylon-6,6), branched (LDPE), cross-linked or network (bakelite, melamine-formaldehyde, vulcanised rubber).</li><li><b>By molecular forces</b>: <b>elastomers</b> (weakest forces, stretch and recover: natural rubber, neoprene, Buna-S); <b>fibres</b> (strong hydrogen bonds or dipole forces, high tensile strength: nylon-6,6, terylene); <b>thermoplastics</b> (intermediate forces, soften on heating and harden on cooling again and again: polythene, PVC, polystyrene); <b>thermosetting polymers</b> (cross-linked on heating, set permanently and cannot be remoulded: bakelite, urea-formaldehyde, melamine-formaldehyde).</li><li><b>By mode of synthesis</b>: addition and condensation polymers; and by the monomers, homopolymers (one kind) and copolymers (two or more kinds).</li></ul><p><b>Addition (chain-growth) polymerisation</b>: the reactive end of a growing chain adds across the double bond of an alkene monomer, with no by-product. Depending on the reactive intermediate it goes by a free radical, cationic or anionic mechanism. <b>Condensation (step-growth) polymerisation</b>: monomers, each at least <b>bifunctional</b>, join with loss of small molecules such as H₂O or NH₃ (nylon-6,6, terylene, bakelite).</p><p><b>Free radical polymerisation</b>: an alkene is heated with an initiator such as <b>benzoyl peroxide</b> (styrene gives polystyrene this way). It has three stages: initiation, propagation, termination.</p>',
        fig: FIG_CLASS, cap: 'Classification of polymers with typical examples.',
        figs: [{ svg: FIG_SHAPE, cap: 'Linear chains pack closely; branched chains cannot; cross-linked polymers form a rigid three-dimensional network.' }],
        f: [
          ['Polymer', 'Macromolecule of many repeating units from monomers'],
          ['Thermoplastic', 'Softens on heating, can be remoulded: polythene, PVC, polystyrene'],
          ['Thermosetting', 'Sets permanently on heating, cross-linked: bakelite, melamine resin'],
          ['Elastomer / fibre', 'Weak forces, elastic (rubber, neoprene) / strong H bonds, high strength (nylon-6,6, terylene)'],
          ['Addition polymerisation', 'Alkene monomers add, no by-product; free radical, cationic or anionic'],
          ['Condensation polymerisation', 'Bifunctional monomers join with loss of H₂O, NH₃ etc.'],
          ['Degree of polymerisation', '$n = \\frac{M_{\\text{polymer}}}{M_{\\text{repeat unit}}}$']
        ],
        rx: [
          ['C₆H₅CO–O–O–COC₆H₅ → 2C₆H₅COO• → 2C₆H₅• + 2CO₂', 'Benzoyl peroxide on heating: homolysis of O–O, then loss of CO₂ gives phenyl radicals (initiator)'],
          ['nCH₂=CH₂ → –(CH₂–CH₂)ₙ–', 'Free radical addition polymerisation of ethene to polythene']
        ],
        der: [
          {
            kind: 'Mechanism', h: 'Free radical addition polymerisation of ethene (initiator: benzoyl peroxide)',
            steps: [
              '<b>Initiation (radical formation).</b> On heating, the weak O–O bond of benzoyl peroxide breaks homolytically: two half-headed (fish-hook) arrows send one electron to each oxygen, giving two benzoyloxy radicals C₆H₅COO•. Each loses CO₂ to give a phenyl radical C₆H₅•.',
              '<b>Chain initiation.</b> The phenyl radical attacks ethene: one π electron of C=C pairs with the radical’s electron to form a new C–C bond (fish-hook arrows), and the other π electron moves to the far carbon. A new, larger radical forms: C₆H₅• + CH₂=CH₂ → C₆H₅–CH₂–CH₂•.',
              '<b>Propagation.</b> The new carbon radical adds to another ethene molecule in the same way: C₆H₅–CH₂–CH₂• + CH₂=CH₂ → C₆H₅–CH₂–CH₂–CH₂–CH₂•. Each step regenerates a radical at the chain end, so the chain grows by thousands of units: C₆H₅–(CH₂–CH₂)ₙ–CH₂–CH₂•.',
              '<b>Termination.</b> The chain stops when the monomer is used up, when two growing radicals combine (coupling): C₆H₅–(CH₂CH₂)ₙ–CH₂CH₂• + •CH₂CH₂–(CH₂CH₂)ₙ–C₆H₅ → C₆H₅–(CH₂CH₂)ₙ–CH₂CH₂–CH₂CH₂–(CH₂CH₂)ₙ–C₆H₅, or when the radical reacts with an impurity such as oxygen.'
            ],
            res: 'Ethene → polythene, –(CH₂–CH₂)ₙ–; with styrene the same steps give polystyrene.'
          }
        ],
        ex: [
          ['Classify as linear, branched or cross-linked: (a) bakelite (b) nylon-6,6 (c) LDPE (d) HDPE.', '(a) Bakelite: <b>cross-linked</b> (network). (b) Nylon-6,6: <b>linear</b>. (c) LDPE: <b>branched</b>. (d) HDPE: <b>linear</b>.'],
          ['Differentiate thermoplastics and thermosetting polymers.', '<b>Thermoplastics</b>: linear or slightly branched, held by intermediate forces; soften on heating and harden on cooling repeatedly, so they can be remoulded and recycled (polythene, PVC).<br><b>Thermosetting polymers</b>: become extensively cross-linked on heating; set into a hard, infusible mass that cannot be softened again (bakelite, melamine-formaldehyde).']
        ],
        rules: [['Condensation needs bifunctional monomers.', 'A monomer with only one reacting group can only cap a chain.'], ['Cross-linked usually means thermosetting.', 'Bakelite and melamine resins are both.']],
        hooks: [['“Free radicals: I P T”', 'Initiation, Propagation, Termination.'], ['Elastomers < thermoplastics < fibres', 'Increasing strength of intermolecular forces; thermosetting polymers are held by covalent cross-links instead.']],
        mist: ['Calling LDPE linear and HDPE branched (it is the reverse).', 'Saying addition polymerisation releases water.', 'Writing full-headed curly arrows for radical steps instead of fish-hook arrows.'],
        board: 'Book-back items: classify bakelite, nylon-6,6, LDPE, HDPE; differentiate thermoplastic and thermosetting; one-mark questions on the class of nylon or terylene; the free radical mechanism can be a 3- or 5-mark answer.',
        ask: ['1 mark: which of these is a cross-linked polymer?', '2 marks: thermoplastic vs thermosetting', '2 marks: classify as linear, branched or cross-linked', '3 marks: free radical polymerisation mechanism'],
        lab: 'polysort'
      },
      {
        id: 'addpoly', icon: '🍳', name: 'Important addition polymers: polythene, Teflon, PAN, PVC', sec: '15.4.3',
        idea: '<p><b>Polythene</b> (from ethene) exists in two forms.</p><ul><li><b>LDPE</b> (low density polythene): ethene is heated to 200 to 300 °C at very high pressure with a trace of <b>oxygen</b> as catalyst; peroxides formed from the oxygen start a free radical chain. The chains are <b>branched</b>, so they pack loosely: low density, low melting point, flexible. Uses: insulation of electric cables, toys, squeeze bottles, carry bags.</li><li><b>HDPE</b> (high density polythene): ethene at 373 K and 6 to 7 atm with a <b>Ziegler-Natta catalyst</b> [TiCl₄ + (C₂H₅)₃Al]. The chains are <b>linear</b> and pack closely: higher density and melting point, tougher. Uses: bottles, pipes, buckets.</li></ul><p><b>Teflon (polytetrafluoroethylene, PTFE)</b>: tetrafluoroethylene, CF₂=CF₂, is heated with oxygen or ammonium persulphate at high pressure. Teflon is chemically inert and heat-resistant; it is used for <b>non-stick coatings on cooking utensils</b>, gaskets and coatings.</p><p><b>Orlon (polyacrylonitrile, PAN)</b>: acrylonitrile (vinyl cyanide), CH₂=CHCN, is polymerised with a peroxide initiator. It is used as a <b>substitute for wool</b> in blankets and sweaters.</p><p>Other familiar addition polymers: <b>PVC</b> from vinyl chloride CH₂=CHCl (pipes, raincoats, cable insulation) and <b>polystyrene</b> from styrene C₆H₅CH=CH₂ (packaging, insulation).</p>',
        f: [
          ['LDPE', 'Ethene, 200 to 300 °C, high pressure, trace O₂ (free radical); branched; cable insulation, toys'],
          ['HDPE', 'Ethene, 373 K, 6 to 7 atm, Ziegler-Natta catalyst TiCl₄ + (C₂H₅)₃Al; linear; bottles, pipes'],
          ['Teflon (PTFE)', 'CF₂=CF₂ with O₂ or ammonium persulphate, high pressure; non-stick cookware'],
          ['Orlon (PAN)', 'CH₂=CHCN with peroxide initiator; wool substitute in blankets and sweaters'],
          ['PVC', 'CH₂=CHCl; pipes, raincoats, insulation'],
          ['Polystyrene', 'C₆H₅CH=CH₂; packaging, insulation']
        ],
        rx: [
          ['nCF₂=CF₂ → –(CF₂–CF₂)ₙ–', 'Teflon: O₂ or ammonium persulphate, high pressure'],
          ['nCH₂=CHCN → –(CH₂–CH(CN))ₙ–', 'Polyacrylonitrile (Orlon): peroxide initiator'],
          ['nCH₂=CHCl → –(CH₂–CHCl)ₙ–', 'PVC: peroxide initiator'],
          ['nCH₂=CH₂ → –(CH₂–CH₂)ₙ– (HDPE)', '373 K, 6 to 7 atm, Ziegler-Natta catalyst TiCl₄ + (C₂H₅)₃Al']
        ],
        ex: [
          ['Why does HDPE have a higher density and melting point than LDPE, though both are made of ethene?', 'HDPE, made with a Ziegler-Natta catalyst, has <b>linear</b> chains that pack closely, so intermolecular forces are stronger: higher density and melting point. LDPE, made by the free radical route, has <b>branched</b> chains that cannot pack closely: lower density and melting point.'],
          ['A polythene sample has a molar mass of 56,000 g mol⁻¹. Find its degree of polymerisation.', 'Repeat unit –CH₂–CH₂– has M = 2(12) + 4(1) = 28 g mol⁻¹.<br>$n = \\frac{56000}{28} = $ <b>2000</b> repeat units.']
        ],
        rules: [['Catalyst decides the shape of polythene.', 'Oxygen (radicals) gives branched LDPE; Ziegler-Natta gives linear HDPE.'], ['Repeat unit = monomer with the double bond opened.', 'CH₂=CHCl becomes –CH₂–CHCl–.']],
        hooks: [['Teflon: “Tetra-Fluoro, Tefal pan”', 'Non-stick cookware from tetrafluoroethylene.'], ['Orlon = artificial wool', 'PAN in blankets and sweaters.']],
        mist: ['Writing the repeat unit of PAN as –(CH₂–CN)ₙ–; it is –(CH₂–CH(CN))ₙ–.', 'Giving Ziegler-Natta as the catalyst for LDPE.', 'Saying Teflon is a condensation polymer.'],
        board: 'One-mark questions: monomer of the polymer used in non-stick cookware; polymer used for artificial wool. Two or three marks on the preparation of LDPE, HDPE, Teflon or PAN with equations and uses.',
        ask: ['1 mark: monomer of Teflon', '1 mark: polymer used in blankets as a wool substitute', '3 marks: compare the preparation of LDPE and HDPE'],
        lab: 'polycalc'
      },
      {
        id: 'condpoly', icon: '🪢', name: 'Condensation polymers: nylon-6,6, nylon-6, terylene, bakelite, melamine', sec: '15.4.3 (condensation polymers in the same section)',
        idea: '<p><b>Nylon-6,6</b> (a polyamide): equimolar amounts of <b>adipic acid</b> HOOC(CH₂)₄COOH and <b>hexamethylenediamine</b> H₂N(CH₂)₆NH₂ form a salt (nylon salt). On heating, water is eliminated and amide bonds –CO–NH– form. The “6,6” means each monomer has six carbon atoms. Uses: textile fibres, ropes, cords, bristles.</p><p><b>Nylon-6</b>: <b>caprolactam</b> is heated at 533 K in an inert atmosphere with traces of water. The ring opens to ε-aminocaproic acid, H₂N(CH₂)₅COOH, which polymerises to –[NH–(CH₂)₅–CO]ₙ–. Uses: tyre cords, fabrics, ropes.</p><p><b>Terylene (Dacron)</b> (a polyester): <b>ethylene glycol</b> HOCH₂CH₂OH is condensed with <b>terephthalic acid</b> (benzene-1,4-dicarboxylic acid) or its dimethyl ester, heated at about 500 K with zinc acetate and antimony trioxide as catalyst. Uses: blended with cotton and wool in fabrics, and as glass-reinforcing material in safety helmets.</p><p><b>Bakelite</b> (phenol-formaldehyde resin): phenol and formaldehyde react with an acid or base catalyst to give o- and p-hydroxymethylphenols, which condense to a linear polymer called <b>novolac</b> (used in paints). Heating novolac with more formaldehyde forms cross-links (–CH₂– bridges) and gives the infusible, thermosetting <b>bakelite</b>. Soft bakelite: glues for laminated wood, varnishes. Hard bakelite: combs, pens, electrical switches.</p><p><b>Melamine-formaldehyde resin</b>: melamine + formaldehyde; a hard, cross-linked thermoset used for <b>unbreakable crockery</b>. <b>Urea-formaldehyde</b> resin is made similarly from urea and formaldehyde.</p>',
        f: [
          ['Nylon-6,6', 'Adipic acid + hexamethylenediamine, heat; polyamide; fibres, ropes'],
          ['Nylon-6', 'Caprolactam, 533 K, inert atmosphere, trace water; tyre cords, fabrics'],
          ['Terylene (Dacron)', 'Ethylene glycol + terephthalic acid, about 500 K, zinc acetate + Sb₂O₃; polyester; fabrics, helmets'],
          ['Novolac', 'Linear phenol-formaldehyde polymer; paints'],
          ['Bakelite', 'Novolac cross-linked by more HCHO on heating; switches, combs, pens'],
          ['Melamine-formaldehyde', 'Unbreakable crockery']
        ],
        rx: [
          ['nHOOC(CH₂)₄COOH + nH₂N(CH₂)₆NH₂ → –[OC(CH₂)₄CO–NH(CH₂)₆NH]ₙ– + (2n − 1)H₂O', 'Nylon-6,6: nylon salt heated; amide (peptide-type) links form'],
          ['Caprolactam + H₂O → H₂N(CH₂)₅COOH → –[NH(CH₂)₅CO]ₙ–', 'Nylon-6: 533 K, inert atmosphere, traces of water'],
          ['nHOCH₂CH₂OH + nHOOC–C₆H₄–COOH → –[OCH₂CH₂O–OC–C₆H₄–CO]ₙ– + (2n − 1)H₂O', 'Terylene: about 500 K, zinc acetate and antimony trioxide catalyst (C₆H₄ is para-disubstituted)'],
          ['C₆H₅OH + HCHO → HO–C₆H₄–CH₂OH (o- and p-) → novolac → bakelite', 'Acid or base catalyst; further heating with HCHO gives cross-linked bakelite']
        ],
        der: [
          {
            kind: 'Preparation', h: 'Preparation of bakelite from phenol and formaldehyde',
            steps: [
              'Phenol is treated with formaldehyde in the presence of an acid or a base catalyst.',
              'Formaldehyde substitutes at the ortho and para positions of phenol, giving o-hydroxymethylphenol and p-hydroxymethylphenol (HO–C₆H₄–CH₂OH).',
              'These condense with more phenol, losing water and joining rings through –CH₂– bridges at ortho and para positions, to give a linear polymer, <b>novolac</b>.',
              'Novolac on heating with more formaldehyde forms –CH₂– cross-links between chains, giving a three-dimensional network: <b>bakelite</b>, a hard thermosetting polymer.'
            ],
            res: 'Phenol + HCHO → hydroxymethylphenols → novolac (linear) → bakelite (cross-linked)'
          }
        ],
        ex: [
          ['How is terylene prepared? Give two uses.', 'Ethylene glycol is condensed with terephthalic acid (or dimethyl terephthalate) by heating at about 500 K with <b>zinc acetate and antimony trioxide</b> as catalyst; water (or methanol) is eliminated and ester links form:<br>nHOCH₂CH₂OH + nHOOC–C₆H₄–COOH → –[OCH₂CH₂O–OC–C₆H₄–CO]ₙ– + (2n − 1)H₂O.<br>Uses: blended with cotton and wool for fabrics; glass-reinforcing material in safety helmets.'],
          ['Why is bakelite used for electrical switches while nylon-6,6 is used for ropes?', 'Bakelite is <b>cross-linked</b> (thermosetting): hard, rigid, heat-resistant and an electrical insulator, so it does not soften near hot wires. Nylon-6,6 is a <b>linear fibre</b> with strong hydrogen bonds between chains, giving high tensile strength and flexibility, ideal for ropes.']
        ],
        rules: [['Name the link: amide in nylons, ester in terylene, –CH₂– bridges in bakelite.', 'The linkage tells you the class: polyamide, polyester, phenol-formaldehyde resin.'], ['Nylon-x,y: x carbons in the diamine, y in the diacid.', 'Nylon-6,6: hexamethylenediamine (6 C) and adipic acid (6 C).']],
        hooks: [['Adipic + Hexa = Nylon 6,6', 'Both monomers have six carbons.'], ['Terylene: glycol + tere-phthalic', 'Same start, terylene and terephthalic.']],
        mist: ['Calling terylene a polyamide; it is a polyester.', 'Giving novolac as the cross-linked polymer; novolac is linear, bakelite is cross-linked.', 'Forgetting the water lost in condensation equations.'],
        board: 'Book-back 3 marks: how is terylene prepared? One-mark items on the class of nylon and terylene and the structure of nylon-6,6. Bakelite preparation is a frequent 3-mark answer.',
        ask: ['1 mark: nylon is an example of ...', '1 mark: terylene is a ...', '3 marks: how is terylene prepared?', '3 marks: preparation of bakelite']
      },
      {
        id: 'rubber', icon: '🛞', name: 'Co-polymers, natural and synthetic rubbers, vulcanisation', sec: '15.4.4 and 15.4.5',
        idea: '<p><b>Co-polymers</b> contain two or more different monomer units in the same chain; their properties differ from those of the homopolymers of each monomer. Example: <b>Buna-S (SBR)</b> from styrene and buta-1,3-diene.</p><p><b>Natural rubber</b> is obtained as latex from cuts in the bark of the rubber tree. It is <b>cis-1,4-polyisoprene</b>, a polymer of isoprene (2-methylbuta-1,3-diene), formed by 1,4-addition. Raw rubber is weak and not very elastic: soft and sticky when warm, brittle when cold, because its coiled chains slide past each other.</p><p><b>Vulcanisation</b> (discovered by Charles Goodyear in 1839, when he dropped a mixture of rubber and sulphur on a hot stove): natural rubber is heated with <b>3 to 5% sulphur at 100 to 150 °C</b>. Sulphur forms <b>–S–S– (disulphide) cross-links</b> between the polyisoprene chains at the reactive sites next to the double bonds. The chains can no longer slide, so the rubber becomes stronger, more elastic, less sticky and usable over a wider temperature range. About 1 to 3% sulphur gives soft, stretchy rubber (rubber bands); 3 to 10% gives harder but still flexible rubber (tyres).</p><p><b>Synthetic rubbers</b> are polymers of buta-1,3-diene or its derivatives:</p><ul><li><b>Neoprene</b>: free radical polymerisation of <b>chloroprene</b> (2-chlorobuta-1,3-diene). More resistant to chemicals and oils than natural rubber; used in chemical containers and conveyor belts.</li><li><b>Buna-N</b>: copolymer of acrylonitrile and buta-1,3-diene; oil-resistant; hoses and tank linings.</li><li><b>Buna-S</b>: copolymer of buta-1,3-diene and styrene in the ratio 3 : 1, polymerised in the presence of sodium (“Bu” for butadiene, “Na” for sodium); used in tyres and footwear.</li></ul>',
        fig: FIG_VUL, cap: 'Vulcanisation: heating with sulphur builds –S–S– bridges between polyisoprene chains, so they cannot slide past each other.',
        f: [
          ['Co-polymer', 'Two or more kinds of monomer units in one chain (Buna-S, Buna-N, PHBV)'],
          ['Natural rubber', 'cis-1,4-polyisoprene; monomer isoprene CH₂=C(CH₃)–CH=CH₂'],
          ['Vulcanisation', '3 to 5% S, 100 to 150 °C; –S–S– cross-links'],
          ['Neoprene', 'Chloroprene CH₂=C(Cl)–CH=CH₂; chemical containers, conveyor belts'],
          ['Buna-N', 'Buta-1,3-diene + acrylonitrile; hoses, tank linings'],
          ['Buna-S', 'Buta-1,3-diene + styrene (3 : 1), Na; tyres']
        ],
        rx: [
          ['nCH₂=C(CH₃)–CH=CH₂ → –[CH₂–C(CH₃)=CH–CH₂]ₙ–', 'Isoprene to natural rubber (cis-1,4-polyisoprene), 1,4-addition'],
          ['nCH₂=C(Cl)–CH=CH₂ → –[CH₂–C(Cl)=CH–CH₂]ₙ–', 'Neoprene: free radical polymerisation of chloroprene'],
          ['nCH₂=CH–CH=CH₂ + nC₆H₅CH=CH₂ → –[CH₂–CH=CH–CH₂–CH₂–CH(C₆H₅)]ₙ–', 'Buna-S: copolymerisation in the presence of Na (idealised 1 : 1 repeat; the commercial ratio is 3 : 1)'],
          ['nCH₂=CH–CH=CH₂ + nCH₂=CHCN → –[CH₂–CH=CH–CH₂–CH₂–CH(CN)]ₙ–', 'Buna-N: copolymer of butadiene and acrylonitrile']
        ],
        ex: [
          ['Write a note on vulcanisation of rubber.', 'Natural rubber (cis-1,4-polyisoprene) is soft and sticky when hot and brittle when cold. In vulcanisation it is heated with <b>3 to 5% sulphur at 100 to 150 °C</b>. Sulphur forms –S–S– cross-links between neighbouring chains at the reactive positions near the double bonds. The cross-links stop the chains sliding, so vulcanised rubber is harder, stronger, more elastic and useful over a wide temperature range (tyres, tubes). Discovered by Charles Goodyear in 1839.'],
          ['Write a note on co-polymers with two examples.', 'A co-polymer is formed from two or more different monomers in the same chain; its properties differ from those of the separate homopolymers. Examples: <b>Buna-S</b> (buta-1,3-diene + styrene, 3 : 1, Na catalyst, used for tyres) and <b>Buna-N</b> (buta-1,3-diene + acrylonitrile, oil-resistant hoses). PHBV and nylon-2-nylon-6 are biodegradable co-polymers.']
        ],
        rules: [['Natural rubber is cis.', 'The trans form (gutta-percha) is hard and not elastic.'], ['More sulphur, harder rubber.', '1 to 3% soft and stretchy; 3 to 10% harder but flexible.']],
        hooks: [['Bu-Na: Butadiene polymerised with Na', 'S for styrene, N for nitrile (acrylonitrile).'], ['Goodyear, 1839, a hot stove', 'Accidental discovery of vulcanisation.']],
        mist: ['Writing natural rubber as trans-polyisoprene.', 'Giving isoprene as the monomer of neoprene; it is chloroprene.', 'Saying vulcanisation breaks the double bonds into single bonds everywhere; cross-links form at a few reactive sites.'],
        board: 'Book-back 3 marks: vulcanisation of rubber; note on co-polymers. One-mark questions on the monomer of neoprene, the configuration of natural rubber, and identifying a co-polymer. An assertion-reason on natural rubber appears in the book.',
        ask: ['1 mark: natural rubber is ... polyisoprene', '1 mark: monomer of neoprene', '3 marks: write a note on vulcanisation', '3 marks: write a note on co-polymers']
      },
      {
        id: 'biodeg', icon: '🌱', name: 'Biodegradable polymers: PHBV, nylon-2-nylon-6 and others', sec: '15.4.6',
        idea: '<p>Most synthetic polymers (polythene, PVC, nylon) are not attacked by microorganisms. They persist for decades in soil and water and cause pollution. <b>Biodegradable polymers</b> are polymers that are decomposed by microorganisms in the environment, usually because they contain hydrolysable links (esters, amides) similar to those in natural polymers.</p><p>Examples: polyhydroxybutyrate (<b>PHB</b>), poly(3-hydroxybutyrate-co-3-hydroxyvalerate) (<b>PHBV</b>), polyglycolic acid (<b>PGA</b>), polylactic acid (<b>PLA</b>) and poly(ε-caprolactone) (<b>PCL</b>). In medicine they are used as surgical sutures (which dissolve), plasma substitutes and in controlled drug release; enzymes break them down and the body metabolises or excretes the products.</p><ul><li><b>PHBV</b>: a co-polymer of <b>3-hydroxybutanoic acid</b> CH₃CH(OH)CH₂COOH and <b>3-hydroxypentanoic acid</b> CH₃CH₂CH(OH)CH₂COOH, joined by ester links. Used in orthopaedic devices, specialty packaging and controlled drug release.</li><li><b>Nylon-2-nylon-6</b>: an alternating polyamide co-polymer made by condensation of <b>glycine</b> H₂N–CH₂–COOH and <b>ε-aminocaproic acid</b> H₂N–(CH₂)₅–COOH.</li></ul>',
        f: [
          ['Biodegradable polymer', 'Decomposed by microorganisms in the environment'],
          ['PHBV', '3-hydroxybutanoic acid + 3-hydroxypentanoic acid; polyester; orthopaedic devices, drug release'],
          ['Nylon-2-nylon-6', 'Glycine + ε-aminocaproic acid; polyamide'],
          ['Other examples', 'PHB, PGA, PLA, poly(ε-caprolactone)'],
          ['Medical uses', 'Dissolving sutures, plasma substitutes, controlled drug release']
        ],
        rx: [
          ['nCH₃CH(OH)CH₂COOH + nCH₃CH₂CH(OH)CH₂COOH → –[O–CH(CH₃)–CH₂–CO–O–CH(C₂H₅)–CH₂–CO]ₙ– + (2n − 1)H₂O', 'PHBV: ester links between 3-hydroxybutanoic and 3-hydroxypentanoic acid units'],
          ['nH₂N–CH₂–COOH + nH₂N–(CH₂)₅–COOH → –[NH–CH₂–CO–NH–(CH₂)₅–CO]ₙ– + (2n − 1)H₂O', 'Nylon-2-nylon-6: condensation of glycine and ε-aminocaproic acid']
        ],
        ex: [
          ['What are biodegradable polymers? Give two examples with their monomers.', 'Polymers that are broken down by microorganisms in the environment within a reasonable time.<br>(i) <b>PHBV</b>: 3-hydroxybutanoic acid and 3-hydroxypentanoic acid.<br>(ii) <b>Nylon-2-nylon-6</b>: glycine and ε-aminocaproic acid.'],
          ['Why are PHBV and nylon-2-nylon-6 biodegradable while polythene is not?', 'PHBV has <b>ester</b> links and nylon-2-nylon-6 has <b>amide</b> links, like those in natural polyesters and proteins; microbial enzymes can hydrolyse them. Polythene has only strong C–C and C–H bonds with no hydrolysable group, so microbes cannot break it down.']
        ],
        rules: [['Look for a hydrolysable link.', 'Ester or amide in the chain makes biodegradation possible.'], ['Nylon-2-nylon-6: the numbers are carbon counts.', 'Glycine has 2 C, ε-aminocaproic acid has 6 C.']],
        hooks: [['PHBV: B for Butanoic, V for Valeric (pentanoic)', '3-hydroxybutanoic and 3-hydroxypentanoic acids.'], ['Glycine + caproic = nylon-2-nylon-6', 'Two amino acids, 2 C and 6 C.']],
        mist: ['Giving PVC or Teflon as biodegradable.', 'Calling nylon-2-nylon-6 a homopolymer; it is a co-polymer.'],
        board: 'Book-back: what are biodegradable polymers? give examples (2 or 3 marks); one-mark “which of these is biodegradable?” with PHBV as the answer.',
        ask: ['1 mark: which of these is a biodegradable polymer?', '2 marks: monomers of PHBV', '3 marks: what are biodegradable polymers? give examples']
      }
    ],
    sheet: [
      {
        h: 'Drugs: classes and examples', head: ['Class', 'What it does', 'Examples'],
        rows: [
          ['Antacids', 'Neutralise or reduce stomach acid', 'Mg(OH)₂, Al(OH)₃, NaHCO₃, cimetidine, ranitidine, omeprazole'],
          ['Antihistamines', 'Block histamine in allergy', 'Brompheniramine, terfenadine, cetirizine'],
          ['Tranquilisers', 'Act on the CNS, relieve anxiety', 'Chlordiazepoxide, meprobamate (equanil), barbiturates'],
          ['Non-narcotic analgesics', 'Relieve pain, not addictive', 'Aspirin, ibuprofen, diclofenac, paracetamol'],
          ['Narcotic analgesics', 'Severe pain, addictive', 'Morphine, codeine, heroin'],
          ['Antipyretics', 'Lower fever', 'Paracetamol, aspirin, ibuprofen'],
          ['Anaesthetics', 'Loss of sensation', 'General: N₂O, isoflurane; local: lidocaine, procaine'],
          ['Antibiotics', 'Kill or inhibit microbes', 'Penicillin, amoxicillin, tetracycline, chloramphenicol'],
          ['Antiseptics', 'On living tissue', 'Dettol, tincture of iodine, boric acid, 0.2% phenol'],
          ['Disinfectants', 'On non-living objects', 'Chlorine, SO₂, 1% phenol'],
          ['Antifertility', 'Control pregnancy', 'Norethindrone, ethynylestradiol (novestrol)']
        ]
      },
      {
        h: 'Food and cleansing agents', head: ['Item', 'Key facts'],
        rows: [
          ['Preservatives', 'Benzoic and sorbic acids and salts, parabens, acetic acid, sodium metabisulphite'],
          ['Antioxidants', 'BHT, BHA, SO₂ and sulphites, vitamins C and E'],
          ['Sugar substitutes', 'Sorbitol, xylitol, mannitol (no insulin needed)'],
          ['Sweetness (sugar = 1)', 'Aspartame 100, saccharin 550, sucralose 600, alitame 2000'],
          ['Saponification', '(C₁₇H₃₅COO)₃C₃H₅ + 3NaOH → 3C₁₇H₃₅COONa + C₃H₅(OH)₃'],
          ['TFM grades (BIS minimum)', 'Grade 1: 76%, Grade 2: 70%, Grade 3: 60%'],
          ['Detergent types', 'Anionic: sodium lauryl sulphate; cationic: cetyltrimethylammonium bromide; non-ionic: PEG stearate']
        ]
      },
      {
        h: 'Polymers: monomers, conditions, uses', head: ['Polymer', 'Monomer(s) and conditions', 'Use'],
        rows: [
          ['LDPE', 'Ethene, 200 to 300 °C, high pressure, trace O₂', 'Cable insulation, toys'],
          ['HDPE', 'Ethene, 373 K, 6 to 7 atm, TiCl₄ + (C₂H₅)₃Al', 'Bottles, pipes'],
          ['Teflon', 'CF₂=CF₂, O₂ or ammonium persulphate, high pressure', 'Non-stick coatings'],
          ['Orlon (PAN)', 'CH₂=CHCN, peroxide', 'Artificial wool'],
          ['Nylon-6,6', 'Adipic acid + hexamethylenediamine', 'Fibres, ropes'],
          ['Nylon-6', 'Caprolactam, 533 K, inert gas, trace water', 'Tyre cords, fabrics'],
          ['Terylene', 'Ethylene glycol + terephthalic acid, 500 K, Zn acetate + Sb₂O₃', 'Fabrics, helmets'],
          ['Bakelite', 'Phenol + HCHO, acid or base; novolac then cross-linking', 'Switches, combs, pens'],
          ['Melamine resin', 'Melamine + HCHO', 'Unbreakable crockery'],
          ['Natural rubber', 'Isoprene (cis-1,4)', 'Vulcanised: tyres'],
          ['Neoprene', 'Chloroprene', 'Containers, conveyor belts'],
          ['Buna-N / Buna-S', 'Butadiene + acrylonitrile / butadiene + styrene (3 : 1), Na', 'Hoses / tyres'],
          ['PHBV', '3-hydroxybutanoic + 3-hydroxypentanoic acids', 'Orthopaedic devices'],
          ['Nylon-2-nylon-6', 'Glycine + ε-aminocaproic acid', 'Biodegradable polyamide']
        ]
      }
    ],
    labs: [
      {
        id: 'drugsort', icon: '💊', title: 'Which class of drug?', desc: 'Sort each drug into its therapeutic class. Antipyretics and antifertility drugs are left for the quiz.', type: 'sort',
        cats: ['Antacid', 'Antihistamine', 'Tranquiliser', 'Analgesic', 'Antimicrobial'],
        items: [
          ['Milk of magnesia, Mg(OH)₂', 0, 'A weak base that neutralises excess HCl in the stomach.'],
          ['Aluminium hydroxide gel', 0, 'Al(OH)₃ + 3HCl → AlCl₃ + 3H₂O: a classic antacid.'],
          ['Ranitidine', 0, 'Blocks the histamine receptors in the stomach wall that trigger acid secretion.'],
          ['Omeprazole', 0, 'A proton pump inhibitor that cuts acid secretion.'],
          ['Brompheniramine', 1, 'Blocks histamine in allergic reactions.'],
          ['Terfenadine', 1, 'An antihistamine used against allergy.'],
          ['Cetirizine', 1, 'A common anti-allergy antihistamine.'],
          ['Chlordiazepoxide', 2, 'A tranquiliser for anxiety and stress.'],
          ['Meprobamate (equanil)', 2, 'A mild tranquiliser that relieves tension.'],
          ['Veronal (a barbiturate)', 2, 'Barbiturates are sedative and hypnotic tranquilisers.'],
          ['Morphine', 3, 'A narcotic analgesic, an agonist at opioid receptors.'],
          ['Ibuprofen', 3, 'A non-narcotic analgesic (also lowers fever).'],
          ['Codeine', 3, 'A narcotic analgesic related to morphine.'],
          ['Penicillin', 4, 'The first antibiotic, discovered by Fleming.'],
          ['Chloramphenicol', 4, 'A broad-spectrum antibiotic.'],
          ['Dettol', 4, 'An antiseptic: chloroxylenol and terpineol.'],
          ['Tincture of iodine', 4, 'An antiseptic for cuts and wounds.']
        ]
      },
      {
        id: 'polysort', icon: '🧪', title: 'Addition or condensation polymer?', desc: 'Sort each polymer by how it is made: chain-growth addition across C=C, or step-growth condensation with loss of small molecules.', type: 'sort',
        cats: ['Addition polymer', 'Condensation polymer'],
        items: [
          ['Polythene (LDPE and HDPE)', 0, 'Ethene adds across its double bond; nothing is lost.'],
          ['PVC', 0, 'Vinyl chloride, CH₂=CHCl, polymerises by addition.'],
          ['Teflon', 0, 'CF₂=CF₂ adds to give –(CF₂–CF₂)ₙ–.'],
          ['Orlon (PAN)', 0, 'Acrylonitrile, CH₂=CHCN, adds with a peroxide initiator.'],
          ['Polystyrene', 0, 'Styrene polymerises by free radical addition.'],
          ['Neoprene', 0, 'Free radical addition of chloroprene.'],
          ['Buna-S', 0, 'Addition co-polymer of butadiene and styrene.'],
          ['Natural rubber', 0, 'cis-1,4-addition polymer of isoprene.'],
          ['Nylon-6,6', 1, 'Adipic acid and hexamethylenediamine join with loss of water.'],
          ['Nylon-6', 1, 'From caprolactam via ε-aminocaproic acid; amide links form (treated as a condensation polymer).'],
          ['Terylene', 1, 'Ester links from ethylene glycol and terephthalic acid, losing water.'],
          ['Bakelite', 1, 'Phenol and formaldehyde condense with loss of water.'],
          ['Melamine-formaldehyde resin', 1, 'Condensation of melamine and formaldehyde.'],
          ['PHBV', 1, 'Hydroxy acids join by ester links with loss of water.'],
          ['Nylon-2-nylon-6', 1, 'Glycine and ε-aminocaproic acid condense to amide links.']
        ]
      },
      {
        id: 'soapsort', icon: '🧼', title: 'Soap or synthetic detergent?', desc: 'Sort each compound or property: does it belong to soaps or to synthetic detergents?', type: 'sort',
        cats: ['Soap', 'Synthetic detergent'],
        items: [
          ['Sodium stearate', 0, 'Sodium salt of a long-chain fatty acid.'],
          ['Sodium palmitate', 0, 'C₁₅H₃₁COONa: the book’s example for cleansing action.'],
          ['Made by saponification of oils and fats', 0, 'Fats + NaOH → soap + glycerol.'],
          ['Polar head is –COO⁻', 0, 'The carboxylate group of the fatty acid.'],
          ['Forms scum with hard water', 0, 'Calcium and magnesium salts of fatty acids are insoluble.'],
          ['Fails in acidic water', 0, 'The free fatty acid separates out.'],
          ['Quality graded by TFM', 0, 'Total fatty matter: Grade 1 at least 76%.'],
          ['Sodium lauryl sulphate', 1, 'An anionic detergent (alkyl hydrogen sulphate salt).'],
          ['Cetyltrimethylammonium bromide', 1, 'A cationic detergent (quaternary ammonium salt).'],
          ['Polyethylene glycol stearate', 1, 'A non-ionic detergent.'],
          ['Polar head is –SO₃⁻ or –OSO₃⁻', 1, 'Sulphonate or sulphate head of anionic detergents.'],
          ['Works well in hard water', 1, 'Calcium and magnesium salts of detergents are soluble.'],
          ['Branched-chain kinds cause lasting foam in rivers', 1, 'Branched alkyl chains are not biodegradable.']
        ]
      },
      {
        id: 'sweetorder', icon: '🍬', title: 'Sweetness ladder', desc: 'Put the sweeteners in order from the least sweet to the sweetest (sweetness compared with cane sugar).', type: 'order',
        items: ['Sucrose (cane sugar)', 'Aspartame', 'Saccharin', 'Sucralose', 'Alitame'],
        done: 'Correct: sucrose 1, aspartame about 100, saccharin about 550, sucralose about 600, alitame about 2000 times as sweet as sugar.'
      },
      {
        id: 'polycalc', icon: '🧮', title: 'Everyday chemistry calculator', desc: 'Fresh numbers each time: degree of polymerisation, sweetener doses, TFM of a soap, and masses in saponification.', type: 'calc',
        gens: [
          { name: 'Degree of polymerisation', gen: function (R) {
            var P = R.pick([['polythene', '–CH₂–CH₂–', 'C₂H₄', 28, '2(12) + 4(1)'], ['PVC', '–CH₂–CHCl–', 'C₂H₃Cl', 62.5, '2(12) + 3(1) + 35.5'], ['Teflon', '–CF₂–CF₂–', 'C₂F₄', 100, '2(12) + 4(19)'], ['polyacrylonitrile', '–CH₂–CH(CN)–', 'C₃H₃N', 53, '3(12) + 3(1) + 14'], ['polystyrene', '–CH₂–CH(C₆H₅)–', 'C₈H₈', 104, '8(12) + 8(1)'], ['nylon-6', '–NH(CH₂)₅CO–', 'C₆H₁₁NO', 113, '6(12) + 11(1) + 14 + 16'], ['nylon-6,6', '–OC(CH₂)₄CO–NH(CH₂)₆NH–', 'C₁₂H₂₂N₂O₂', 226, '12(12) + 22(1) + 2(14) + 2(16)']]);
            var n = R.int(4, 60) * 50, M = n * P[3];
            return { q: 'A sample of <b>' + P[0] + '</b> has an average molar mass of <b>' + M + ' g mol⁻¹</b>. Find its degree of polymerisation (number of repeat units). (C = 12, H = 1, N = 14, O = 16, F = 19, Cl = 35.5)', ans: n, unit: 'repeat units', dp: 0, tol: 0.005,
              steps: 'Repeat unit ' + P[1] + ' = ' + P[2] + ': M = ' + P[4] + ' = ' + P[3] + ' g mol⁻¹.<br>$n = \\frac{M_{\\text{polymer}}}{M_{\\text{repeat unit}}}$ = ' + M + ' / ' + P[3] + ' = <b>' + n + '</b>.' }; } },
          { name: 'Sweetener dose', gen: function (R) {
            var S = R.pick([['aspartame', 100], ['saccharin', 550], ['sucralose', 600], ['alitame', 2000]]), g = R.pick([5, 8, 10, 12, 15, 20, 25, 30, 40, 50]), mg = g * 1000 / S[1];
            return { q: 'A recipe needs <b>' + g + ' g</b> of cane sugar. What mass of <b>' + S[0] + '</b> (about ' + S[1] + ' times as sweet as sugar) gives the same sweetness? Answer in milligram.', ans: mg, unit: 'mg', dp: 1, tol: 0.01,
              steps: 'Mass of sweetener = mass of sugar ÷ relative sweetness.<br>= ' + g + ' g ÷ ' + S[1] + ' = ' + fm(g / S[1], 4) + ' g = <b>' + fm(mg, 1) + ' mg</b>.' + (S[0] === 'aspartame' ? '<br>Remember: aspartame breaks down on heating, so it suits only cold recipes.' : '') }; } },
          { name: 'TFM of a soap', gen: function (R) {
            var w = R.pick([2, 4, 5, 8, 10]), t = R.int(55, 82), f = Math.round(w * t) / 100, tfm = f / w * 100, gr = tfm >= 76 ? 'Grade 1' : tfm >= 70 ? 'Grade 2' : tfm >= 60 ? 'Grade 3' : 'below Grade 3';
            return { q: 'A <b>' + w + '.00 g</b> sample of soap is split with mineral acid and gives <b>' + fm(f, 2) + ' g</b> of fatty matter. Find the TFM in percent. Which BIS grade does it meet?', ans: tfm, unit: '%', dp: 1, tol: 0.005,
              steps: '$\\text{TFM} = \\frac{\\text{mass of fatty matter}}{\\text{mass of soap}}\\times 100$ = ' + fm(f, 2) + ' / ' + w + '.00 × 100 = <b>' + fm(tfm, 1) + '%</b>.<br>Minimums: Grade 1, 76%; Grade 2, 70%; Grade 3, 60%. So this soap is <b>' + gr + '</b>.' }; } },
          { name: 'Soap from tristearin', gen: function (R) {
            var m = R.pick([89, 178, 267, 445, 890, 1335, 1780]), mol = m / 890, soap = mol * 3 * 306;
            return { q: 'What mass of sodium stearate (C₁₇H₃₅COONa, M = 306 g mol⁻¹) is formed when <b>' + m + ' g</b> of glyceryl tristearate (C₅₇H₁₁₀O₆, M = 890 g mol⁻¹) is completely saponified with NaOH? Answer in gram.', ans: soap, unit: 'g', dp: 1, tol: 0.01,
              steps: '(C₁₇H₃₅COO)₃C₃H₅ + 3NaOH → 3C₁₇H₃₅COONa + C₃H₅(OH)₃.<br>Moles of fat = ' + m + ' / 890 = ' + fm(mol, 3) + ' mol.<br>Each mole of fat gives 3 mol of soap: ' + fm(3 * mol, 3) + ' mol × 306 g mol⁻¹ = <b>' + fm(soap, 1) + ' g</b>.' }; } },
          { name: 'NaOH for saponification', gen: function (R) {
            var m = R.pick([89, 178, 267, 445, 890, 1335]), mol = m / 890, na = mol * 3 * 40;
            return { q: 'What mass of sodium hydroxide (M = 40 g mol⁻¹) is needed to saponify <b>' + m + ' g</b> of glyceryl tristearate (M = 890 g mol⁻¹) completely? Answer in gram.', ans: na, unit: 'g', dp: 1, tol: 0.01,
              steps: '1 mol of fat needs 3 mol of NaOH.<br>Moles of fat = ' + m + ' / 890 = ' + fm(mol, 3) + ' mol; NaOH = ' + fm(3 * mol, 3) + ' mol.<br>Mass = ' + fm(3 * mol, 3) + ' × 40 = <b>' + fm(na, 1) + ' g</b>.' }; } }
        ]
      },
      {
        id: 'everydaybal', icon: '⚖️', title: 'Balance the everyday equations', desc: 'Antacids, aspirin, saponification and scum: find the smallest whole-number coefficients.', type: 'balance',
        eqs: [
          { s: [['Mg(OH)₂', { Mg: 1, O: 2, H: 2 }], ['HCl', { H: 1, Cl: 1 }]], p: [['MgCl₂', { Mg: 1, Cl: 2 }], ['H₂O', { H: 2, O: 1 }]], ans: [1, 2, 1, 2], note: 'Milk of magnesia as an antacid.' },
          { s: [['Al(OH)₃', { Al: 1, O: 3, H: 3 }], ['HCl', { H: 1, Cl: 1 }]], p: [['AlCl₃', { Al: 1, Cl: 3 }], ['H₂O', { H: 2, O: 1 }]], ans: [1, 3, 1, 3], note: 'Aluminium hydroxide gel as an antacid.' },
          { s: [['NaHCO₃', { Na: 1, H: 1, C: 1, O: 3 }], ['HCl', { H: 1, Cl: 1 }]], p: [['NaCl', { Na: 1, Cl: 1 }], ['H₂O', { H: 2, O: 1 }], ['CO₂', { C: 1, O: 2 }]], ans: [1, 1, 1, 1, 1], note: 'Baking soda as an antacid.' },
          { s: [['C₇H₆O₃ (salicylic acid)', { C: 7, H: 6, O: 3 }], ['C₄H₆O₃ (acetic anhydride)', { C: 4, H: 6, O: 3 }]], p: [['C₉H₈O₄ (aspirin)', { C: 9, H: 8, O: 4 }], ['C₂H₄O₂ (acetic acid)', { C: 2, H: 4, O: 2 }]], ans: [1, 1, 1, 1], note: 'Acetylation of salicylic acid to aspirin.' },
          { s: [['C₅₇H₁₁₀O₆ (tristearin)', { C: 57, H: 110, O: 6 }], ['NaOH', { Na: 1, O: 1, H: 1 }]], p: [['C₁₇H₃₅COONa', { C: 18, H: 35, O: 2, Na: 1 }], ['C₃H₈O₃ (glycerol)', { C: 3, H: 8, O: 3 }]], ans: [1, 3, 3, 1], note: 'Saponification of glyceryl tristearate.' },
          { s: [['C₅₁H₉₈O₆ (tripalmitin)', { C: 51, H: 98, O: 6 }], ['NaOH', { Na: 1, O: 1, H: 1 }]], p: [['C₁₅H₃₁COONa', { C: 16, H: 31, O: 2, Na: 1 }], ['C₃H₈O₃ (glycerol)', { C: 3, H: 8, O: 3 }]], ans: [1, 3, 3, 1], note: 'Saponification of glyceryl tripalmitate gives sodium palmitate.' },
          { s: [['C₁₇H₃₅COONa', { C: 18, H: 35, O: 2, Na: 1 }], ['CaCl₂', { Ca: 1, Cl: 2 }]], p: [['(C₁₇H₃₅COO)₂Ca', { C: 36, H: 70, O: 4, Ca: 1 }], ['NaCl', { Na: 1, Cl: 1 }]], ans: [2, 1, 1, 2], note: 'Soap in hard water: insoluble calcium stearate (scum).' }
        ]
      }
    ],
    quiz: [
      { t: 'MCQ', topic: 'drug', q: 'The therapeutic index of a drug is the ratio of', o: ['minimum curative dose to maximum tolerated dose', 'maximum tolerated dose to minimum curative dose', 'dose given to body mass', 'lethal dose for bacteria to dose for humans'], a: 1, why: '$\\text{TI} = \\frac{\\text{maximum tolerated dose}}{\\text{minimum curative dose}}$; a larger value means a safer drug.' },
      { t: 'MCQ', topic: 'target', q: 'Sulphanilamide slows bacterial growth because it resembles', o: ['p-aminobenzoic acid', 'glucose', 'adenosine', 'histamine'], a: 0, why: 'It looks like PABA and competitively inhibits the enzyme DHPS, blocking folic acid synthesis in bacteria.' },
      { t: 'MCQ', topic: 'target', q: 'Drugs that bind to a receptor site and inhibit its natural function are called', o: ['enzymes', 'substrates', 'agonists', 'antagonists'], a: 3, why: 'Antagonists block the receptor; agonists mimic the natural messenger and switch it on.' },
      { t: 'MCQ', topic: 'therapy', q: 'Which of the following is an analgesic?', o: ['Streptomycin', 'Chloramphenicol', 'Aspirin', 'Penicillin'], a: 2, why: 'Aspirin is a non-narcotic analgesic; the others are antibiotics.' },
      { t: 'MCQ', topic: 'therapy', q: 'The chemical name of aspirin is', o: ['acetylsalicylic acid', 'salicylic acid', 'methyl salicylate', '4-acetamidophenol'], a: 0, why: 'Aspirin is acetylsalicylic acid (2-acetoxybenzoic acid); 4-acetamidophenol is paracetamol.' },
      { t: 'MCQ', topic: 'therapy', q: 'Cimetidine and ranitidine reduce stomach acidity by', o: ['neutralising HCl as weak bases', 'blocking histamine receptors in the stomach wall', 'killing bacteria in the stomach', 'coating the stomach lining'], a: 1, why: 'Histamine stimulates HCl secretion; these drugs bind its receptors in the stomach wall and stop the signal.' },
      { t: 'MCQ', topic: 'micro', q: 'Dettol is a mixture of', o: ['iodine and alcohol', 'phenol and boric acid', 'chloroxylenol and terpineol', 'bithionol and chlorine'], a: 2, why: 'Dettol’s antiseptic action comes from chloroxylenol together with terpineol.' },
      { t: 'MCQ', topic: 'micro', q: 'A 0.2% solution of phenol and a 1% solution of phenol act respectively as', o: ['antiseptic and disinfectant', 'disinfectant and antiseptic', 'antibiotic and antiseptic', 'analgesic and antipyretic'], a: 0, why: 'Dilute phenol is safe on skin (antiseptic); 1% phenol is a disinfectant for non-living objects.' },
      { t: 'MCQ', topic: 'micro', q: 'Which of these is an antifertility drug?', o: ['Ranitidine', 'Meprobamate', 'Cetirizine', 'Norethindrone'], a: 3, why: 'Norethindrone (with ethynylestradiol) is used in birth control pills. The others are an antacid, a tranquiliser and an antihistamine.' },
      { t: 'MCQ', topic: 'food', q: 'Which of these is used in food as an antioxidant?', o: ['Sodium benzoate', 'Butylated hydroxytoluene (BHT)', 'Saccharin', 'Tartrazine'], a: 1, why: 'BHT traps free radicals and stops fats turning rancid. Sodium benzoate is a preservative, saccharin a sweetener, tartrazine a colour.' },
      { t: 'MCQ', topic: 'sweet', q: 'Which artificial sweetener is unstable at cooking temperature?', o: ['Sucralose', 'Saccharin', 'Aspartame', 'Alitame'], a: 2, why: 'Aspartame decomposes on heating, so it is used only in cold foods and soft drinks.' },
      { t: 'MCQ', topic: 'sweet', q: 'Which of these is a sugar substitute that is metabolised without insulin?', o: ['Sucrose', 'Glucose', 'Sorbitol', 'Maltose'], a: 2, why: 'Sorbitol, xylitol and mannitol are sugar substitutes suitable for diabetic patients.' },
      { t: 'MCQ', topic: 'soap', q: 'Soaps do not lather well in hard water because', o: ['soap is hydrolysed by hard water', 'Ca²⁺ and Mg²⁺ ions form insoluble salts with soap', 'hard water is always strongly acidic', 'micelles become too large'], a: 1, why: 'Calcium and magnesium soaps are insoluble and separate as scum, wasting the soap.' },
      { t: 'MCQ', topic: 'deterg', q: 'Cetyltrimethylammonium bromide is', o: ['a soap', 'a non-ionic detergent', 'an anionic detergent', 'a cationic detergent'], a: 3, why: 'It is a quaternary ammonium salt; the long chain is in the cation, so it is a cationic detergent.' },
      { t: 'MCQ', topic: 'polyclass', q: 'Which of the following is a cross-linked polymer?', o: ['HDPE', 'PVC', 'Nylon-6,6', 'Bakelite'], a: 3, why: 'Bakelite is a thermosetting phenol-formaldehyde network; the others are linear.' },
      { t: 'MCQ', topic: 'addpoly', q: 'The monomer of the polymer used for non-stick cookware is', o: ['tetrafluoroethene', 'vinyl chloride', 'acrylonitrile', 'chloroprene'], a: 0, why: 'Teflon, –(CF₂–CF₂)ₙ–, is made from tetrafluoroethene, CF₂=CF₂.' },
      { t: 'MCQ', topic: 'addpoly', q: 'Which polymer is used as a substitute for wool in blankets?', o: ['PVC', 'Orlon (polyacrylonitrile)', 'Teflon', 'Bakelite'], a: 1, why: 'Orlon (PAN), from acrylonitrile, is used as artificial wool.' },
      { t: 'MCQ', topic: 'condpoly', q: 'Terylene is an example of a', o: ['polyamide', 'polysaccharide', 'polyester', 'polyalkene'], a: 2, why: 'Terylene is formed from ethylene glycol and terephthalic acid; the links are ester links.' },
      { t: 'MCQ', topic: 'rubber', q: 'Natural rubber is', o: ['cis-1,4-polyisoprene', 'trans-1,4-polyisoprene', 'polychloroprene', 'a copolymer of butadiene and styrene'], a: 0, why: 'Natural rubber has the cis configuration at each double bond; polychloroprene is neoprene and the copolymer is Buna-S.' },
      { t: 'MCQ', topic: 'rubber', q: 'The monomer of neoprene is', o: ['buta-1,3-diene', 'chloroethene', '2-chlorobuta-1,3-diene', '2-methylbuta-1,3-diene'], a: 2, why: 'Neoprene is polychloroprene; chloroprene is 2-chlorobuta-1,3-diene. 2-Methylbuta-1,3-diene (isoprene) gives natural rubber.' },
      { t: 'MCQ', topic: 'biodeg', q: 'Which of these polymers is biodegradable?', o: ['PHBV', 'PVC', 'Teflon', 'Polystyrene'], a: 0, why: 'PHBV has ester links that microbial enzymes can hydrolyse.' },
      { t: 'MCQ', topic: 'rubber', q: 'Which of the following is a co-polymer?', o: ['Polythene', 'Teflon', 'PVC', 'Buna-S'], a: 3, why: 'Buna-S contains two kinds of monomer units, buta-1,3-diene and styrene.' },
      { t: 'AR', topic: 'therapy', as: 'Paracetamol and aspirin are antipyretics.', re: 'Antipyretics lower fever by killing the microbes that cause it.', a: 2, why: 'Both drugs do lower body temperature in fever (A is true), but antipyretics do not kill microbes; that is the work of antimicrobials (R is false).' },
      { t: 'AR', topic: 'soap', as: 'A soap with a TFM of 78% is a Grade 1 soap.', re: 'BIS sets a minimum TFM of 76% for Grade 1 soaps.', a: 0, why: '78% is above the Grade 1 minimum of 76%, so R correctly explains A.' },
      { t: 'AR', topic: 'deterg', as: 'Detergents with branched hydrocarbon chains are preferred because they are biodegradable.', re: 'Bacteria break down unbranched (linear) hydrocarbon chains more easily than branched ones.', a: 3, why: 'A is false: branched-chain detergents persist and cause foam. R is true: linear chains are biodegradable.' },
      { t: 'AR', topic: 'rubber', as: 'Natural rubber is cis-1,4-polyisoprene.', re: 'Natural rubber is obtained as latex from the bark of the rubber tree.', a: 1, why: 'Both statements are true, but the source of the latex does not explain the cis configuration of the polymer.' },
      { t: 'SA', m: 2, topic: 'micro', q: 'Which chemicals are responsible for the antiseptic property of Dettol?', sol: '<p>Dettol is a mixture of <b>chloroxylenol</b> and <b>terpineol</b>. Chloroxylenol (a chlorinated phenol) is the main germ-killing agent; terpineol helps it act. Because it is mild, Dettol can be applied to wounds and skin.</p>' },
      { t: 'SA', m: 2, topic: 'micro', q: 'How do antiseptics differ from disinfectants? Give one example of each.', sol: '<ul><li><b>Antiseptics</b> kill or inhibit microbes and are safe on living tissue (wounds, skin): Dettol, tincture of iodine, 0.2% phenol.</li><li><b>Disinfectants</b> kill microbes on non-living objects (floors, drains, instruments) and harm living tissue: 1% phenol, chlorine.</li></ul><p>The same substance can be either depending on concentration (phenol).</p>' },
      { t: 'SA', m: 2, topic: 'food', q: 'What are food preservatives? Give two examples.', sol: '<p>Food preservatives are additives that <b>prevent or slow down spoilage of food by microorganisms</b> (fermentation, souring, decay) and so increase its shelf life.</p><p>Examples: sodium benzoate (sauces, jams, soft drinks); acetic acid in pickles; sodium metabisulphite for fruits and vegetables; sorbic acid and its salts.</p>' },
      { t: 'SA', m: 2, topic: 'soap', q: 'Why do soaps not work in hard water? Give the equation.', sol: '<p>Hard water contains Ca²⁺ and Mg²⁺ ions. They react with soap to form insoluble calcium and magnesium salts of fatty acids (scum), which stick to clothes; the soap is used up and does not form micelles or lather:</p><p>2C₁₇H₃₅COONa + Ca²⁺ → (C₁₇H₃₅COO)₂Ca↓ + 2Na⁺</p>' },
      { t: 'SA', m: 2, topic: 'polyclass', q: 'Classify the following as linear, branched or cross-linked polymers: (a) bakelite (b) nylon-6,6 (c) LDPE (d) HDPE.', sol: '<p>(a) Bakelite: <b>cross-linked</b> (three-dimensional network).<br>(b) Nylon-6,6: <b>linear</b>.<br>(c) LDPE: <b>branched</b>.<br>(d) HDPE: <b>linear</b>.</p>' },
      { t: 'SA', m: 2, topic: 'sweet', q: 'Which sweetening agents are used to prepare sweets for a diabetic patient?', sol: '<p><b>Sugar substitutes</b> such as sorbitol, xylitol and mannitol, which are metabolised without insulin, and <b>artificial sweeteners</b> with negligible calories such as saccharin, sucralose and alitame (and aspartame for cold sweets, since it breaks down on heating).</p>' },
      { t: 'SA', m: 3, topic: 'drug', q: 'What are drugs? How are they classified?', sol: '<p>A <b>drug</b> is a substance used to modify or explore physiological systems or disease states for the benefit of the recipient: for diagnosis, prevention, cure or relief of disease.</p><p>Drugs are classified on four bases:</p><ol><li><b>Chemical structure</b>: common skeleton, e.g. penicillins (ampicillin, amoxicillin, methicillin).</li><li><b>Pharmacological effect</b>: e.g. antibiotics (amoxicillin, erythromycin), antihypertensives (propranolol, amlodipine).</li><li><b>Target system (drug action)</b>: e.g. streptomycin and erythromycin both inhibit bacterial protein synthesis, at different stages.</li><li><b>Site of action (molecular target)</b>: the enzyme or receptor bound; the most specific class.</li></ol>' },
      { t: 'SA', m: 3, topic: 'therapy', q: 'What are narcotic and non-narcotic analgesics? Give two examples of each. How do tranquilisers act?', sol: '<p><b>Analgesics</b> relieve pain without loss of consciousness.</p><ul><li><b>Narcotic analgesics</b>: relieve severe pain, induce sleep and are addictive; in large doses cause coma. Examples: morphine, codeine.</li><li><b>Non-narcotic analgesics</b>: relieve mild to moderate pain without addiction. Examples: aspirin, ibuprofen (also paracetamol, diclofenac).</li></ul><p><b>Tranquilisers</b> are neurologically active drugs acting on the central nervous system; as described in the book, they block the neurotransmitter dopamine in the brain, relieving anxiety and stress. Examples: chlordiazepoxide, meprobamate.</p>' },
      { t: 'SA', m: 3, topic: 'condpoly', q: 'How is terylene prepared? Give its uses.', sol: '<p>Terylene (Dacron) is a polyester made by condensation of <b>ethylene glycol</b> with <b>terephthalic acid</b> (or dimethyl terephthalate), heated at about 500 K with <b>zinc acetate and antimony trioxide</b> as catalyst:</p><p>nHOCH₂CH₂OH + nHOOC–C₆H₄–COOH → –[OCH₂CH₂O–OC–C₆H₄–CO]ₙ– + (2n − 1)H₂O</p><p>Uses: blended with cotton and wool to make crease-resistant fabrics; as glass-reinforcing material in safety helmets.</p>' },
      { t: 'SA', m: 3, topic: 'rubber', q: 'Write a note on vulcanisation of rubber.', sol: '<p>Natural rubber (cis-1,4-polyisoprene) is soft and sticky when hot, brittle when cold, and not very elastic.</p><p><b>Vulcanisation</b>: natural rubber is heated with <b>3 to 5% sulphur at 100 to 150 °C</b> (discovered by Charles Goodyear, 1839). Sulphur forms <b>–S–S– cross-links</b> between the polyisoprene chains at the reactive sites near the double bonds.</p><p>Result: the chains cannot slide past each other, so the rubber becomes harder, stronger, more elastic and usable over a wide temperature range. 1 to 3% S gives soft rubber; 3 to 10% gives harder rubber for tyres.</p>' },
      { t: 'SA', m: 3, topic: 'biodeg', q: 'What are biodegradable polymers? Give two examples with their monomers.', sol: '<p><b>Biodegradable polymers</b> are polymers that are decomposed by microorganisms in the environment, usually because they contain hydrolysable ester or amide links.</p><ol><li><b>PHBV</b>: co-polymer of 3-hydroxybutanoic acid and 3-hydroxypentanoic acid (ester links); used in orthopaedic devices and controlled drug release.</li><li><b>Nylon-2-nylon-6</b>: co-polymer of glycine and ε-aminocaproic acid (amide links).</li></ol><p>Others: PHB, PGA, PLA, poly(ε-caprolactone); used as dissolving sutures.</p>' },
      { t: 'SA', m: 5, topic: 'soap', q: 'Explain the cleansing action of soaps with a diagram. How are synthetic detergents better than soaps? Name the three types of detergents with one example each.', sol: '<p><b>Structure</b>: a soap molecule such as sodium palmitate, C₁₅H₃₁COO⁻Na⁺, has a long non-polar hydrophobic hydrocarbon tail and a polar hydrophilic –COO⁻ head.</p><p><b>Cleansing action</b>:</p><ol><li>In water, the hydrocarbon tails dissolve in the grease (oil) on the cloth, while the charged heads stay in the water.</li><li>The grease is surrounded by soap ions and broken into tiny droplets, the <b>micelles</b> (draw: oil drop at the centre, tails inside, –COO⁻ heads outside, Na⁺ around).</li><li>All micelles carry negative charge on their surface, so they repel each other and do not join into large drops; the grease stays emulsified.</li><li>Rinsing with water carries the micelles, and the dirt, away. Soap acts as an emulsifying agent.</li></ol><p><b>Detergents are better</b> because they work in hard water (their Ca²⁺ and Mg²⁺ salts are soluble) and in acidic water; their cleansing action is the same.</p><p><b>Types</b>: anionic: sodium lauryl sulphate; cationic: cetyltrimethylammonium bromide; non-ionic: polyethylene glycol stearate. Detergents with linear chains are biodegradable.</p>' },
      { t: 'SA', m: 5, topic: 'target', q: 'Explain drug-target interaction with reference to (i) enzymes and (ii) receptors as drug targets.', sol: '<p>Drugs act mainly on proteins (enzymes and receptors) and restore normal metabolism or signalling.</p><p><b>(i) Enzymes as targets</b>: enzymes catalyse reactions at their active site; inhibiting an enzyme a pathogen needs stops it.</p><ul><li><b>Competitive inhibition</b>: a drug resembling the substrate occupies the active site. Sulphanilamide resembles PABA and inhibits dihydropteroate synthase, so bacteria cannot make folic acid.</li><li><b>Allosteric inhibition</b>: the drug binds at a different (allosteric) site and changes the shape of the active site, so the substrate cannot bind.</li></ul><p><b>(ii) Receptors as targets</b>: receptors are membrane proteins that receive chemical messengers and pass the message into the cell; they are highly selective.</p><ul><li><b>Antagonists</b> bind and block the receptor: caffeine blocks adenosine receptors, reducing sleepiness.</li><li><b>Agonists</b> mimic the natural messenger and activate the receptor: morphine at opioid receptors relieves pain.</li></ul><p>Receptors are chiral, so enantiomers of a drug can differ in action. (Draw the active site and receptor diagrams.)</p>' },
      { t: 'SA', m: 5, topic: 'polyclass', q: 'Explain the mechanism of free radical addition polymerisation of ethene. How do LDPE and HDPE differ in preparation and properties?', sol: '<p><b>Mechanism</b> (initiator: benzoyl peroxide):</p><ol><li><b>Initiation</b>: on heating, the O–O bond breaks homolytically: C₆H₅CO–O–O–COC₆H₅ → 2C₆H₅COO• → 2C₆H₅• + 2CO₂.</li><li><b>Chain initiation</b>: C₆H₅• + CH₂=CH₂ → C₆H₅–CH₂–CH₂• (one π electron pairs with the radical, the other moves to the end carbon).</li><li><b>Propagation</b>: the radical adds to more ethene: C₆H₅–CH₂CH₂• + nCH₂=CH₂ → C₆H₅–(CH₂CH₂)ₙ–CH₂CH₂•.</li><li><b>Termination</b>: two radicals combine (or the radical meets an impurity such as O₂), giving polythene.</li></ol><p><b>LDPE</b>: ethene at 200 to 300 °C, high pressure, trace O₂ (free radical); branched chains, low density and melting point; cable insulation, toys.<br><b>HDPE</b>: ethene at 373 K, 6 to 7 atm with Ziegler-Natta catalyst TiCl₄ + (C₂H₅)₃Al; linear chains, close packing, higher density and melting point; bottles, pipes.</p>' }
    ],
    cards: [
      ['Drug', 'Substance used to diagnose, prevent, cure or relieve disease by modifying physiological systems.'],
      ['Therapeutic index', 'Maximum tolerated dose ÷ minimum curative dose; larger = safer.'],
      ['Four bases for classifying drugs', 'Chemical structure, pharmacological effect, target system, site of action (molecular target).'],
      ['Competitive inhibition example', 'Sulphanilamide mimics PABA at the bacterial enzyme DHPS: no folic acid.'],
      ['Agonist vs antagonist', 'Agonist activates a receptor (morphine); antagonist blocks it (caffeine at adenosine receptors).'],
      ['H₂-type antacids', 'Cimetidine, ranitidine: block histamine receptors in the stomach wall.'],
      ['Narcotic analgesics', 'Morphine, codeine, heroin: severe pain, addictive.'],
      ['Both analgesic and antipyretic', 'Paracetamol (and aspirin).'],
      ['Dettol', 'Chloroxylenol + terpineol: antiseptic.'],
      ['Phenol concentrations', '0.2%: antiseptic. 1%: disinfectant.'],
      ['Antifertility drugs', 'Norethindrone, ethynylestradiol (novestrol).'],
      ['Antioxidants in food', 'BHT, BHA, SO₂ and sulphites.'],
      ['Sweetness ladder', 'Aspartame 100 < saccharin 550 < sucralose 600 < alitame 2000.'],
      ['Sweetener for baking', 'Sucralose (heat-stable); not aspartame.'],
      ['TFM grades', 'Grade 1 ≥ 76%, Grade 2 ≥ 70%, Grade 3 ≥ 60%.'],
      ['Three detergent types', 'Anionic (sodium lauryl sulphate), cationic (CTAB), non-ionic (PEG stearate).'],
      ['HDPE catalyst', 'Ziegler-Natta: TiCl₄ + (C₂H₅)₃Al, 373 K, 6 to 7 atm.'],
      ['Nylon-6,6 monomers', 'Adipic acid + hexamethylenediamine.'],
      ['Terylene', 'Ethylene glycol + terephthalic acid; Zn acetate + Sb₂O₃, about 500 K.'],
      ['Vulcanisation', '3 to 5% S, 100 to 150 °C, –S–S– cross-links.'],
      ['Buna-S', 'Butadiene + styrene, 3 : 1, Na.'],
      ['PHBV monomers', '3-hydroxybutanoic acid + 3-hydroxypentanoic acid.'],
      ['Nylon-2-nylon-6 monomers', 'Glycine + ε-aminocaproic acid.']
    ],
    exam: {
      intro: 'Chemistry in Everyday Life is a short, fact-based unit. It rarely needs calculation, so marks come from exact definitions, correct examples, neat diagrams (active site, micelle) and correct polymer equations. Expect several one-mark questions (drug classes, monomers, sweeteners), book-back 2- and 3-mark questions (Dettol, antiseptic vs disinfectant, terylene, vulcanisation, biodegradable polymers), and, when asked, a long answer on cleansing action or drug-target interaction.',
      steps: [
        'For every class of drug, write the definition in one line and give two named examples; examiners look for the examples.',
        'For drug-target questions, draw the enzyme active site (substrate, competitive inhibitor, allosteric inhibitor) and the receptor with agonist and antagonist, and quote the sulphanilamide-PABA and caffeine-adenosine examples.',
        'For cleansing action, draw the soap molecule and the micelle, then explain in numbered points: tail in grease, head in water, micelle, repulsion, rinsing.',
        'For each polymer, give monomer(s), conditions (catalyst, temperature, pressure), the equation with the repeat unit, and one use.',
        'Learn the book-back short answer questions thoroughly: most 2- and 3-mark questions come straight from it.'
      ],
      present: [
        'Write formulas of repeat units in brackets with n outside, and include the water lost in condensation equations.',
        'Label diagrams fully: hydrophobic tail, hydrophilic head, grease, micelle; active site, substrate, inhibitor.',
        'Use short numbered points for comparisons (antiseptic vs disinfectant, thermoplastic vs thermosetting, LDPE vs HDPE).',
        'Underline the key example in each answer (Dettol: chloroxylenol and terpineol; Teflon: tetrafluoroethene).'
      ],
      traps: [
        'Confusing antiseptics and disinfectants, or forgetting that phenol is both depending on concentration.',
        'Calling LDPE linear and HDPE branched (it is the reverse).',
        'Writing natural rubber as trans-polyisoprene or giving isoprene as the monomer of neoprene.',
        'Saying aspartame is suitable for baking.',
        'Calling branched-chain detergents biodegradable.',
        'Calling terylene a polyamide or nylon a polyester.'
      ],
      plan: [
        ['Day 1', 'Drugs: definition, therapeutic index, classification, drug-target interaction with both diagrams; drug sorting lab.'],
        ['Day 2', 'Therapeutic classes table, antimicrobials and antifertility drugs; food additives and sweeteners with the sweetness order lab.'],
        ['Day 3', 'Soaps (saponification, TFM, micelle) and detergents; soap sorting, calculator and balancing labs.'],
        ['Day 4', 'Polymers: classification, free radical mechanism, each named polymer with its monomer; polymer sorting lab, then all practice questions and the cards.']
      ]
    }
  };
})();
