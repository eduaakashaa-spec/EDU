/* Chemistry Studio (Class 12), Chapter 5 Coordination Compounds: Quick sheet, Tips and tricks and Infographic
   (drawn by static/js/studio_extras.js with the figure kit static/js/studio_figs.js; shapes in tools/studio_extras/check.js).
   Scope: CBSE 2025-26 and the rationalised NCERT chapter, as on the lesson page static/js/chemistry_ch5.js. CFSE arithmetic and the energy of the
   absorbed light are marked enrichment, as on the lesson page. AgCl = 143.32 g/mol. */
(function () {
  var F = window.SX_FIG, C = F.C;
  function T(x, y, t, o) { return F.lab(x, y, t, Object.assign({ s: 11, c: C.navy, b: 1 }, o || {})); }
  // an electron arrow, up or down, on an orbital line or box centred at x between y1 (top) and y2 (bottom)
  function eUp(x, y1, y2) { return F.arrow(x, y2, x, y1, { c: C.or, w: 1.4, h: 3.5 }); }
  function eDn(x, y1, y2) { return F.arrow(x, y1, x, y2, { c: C.or, w: 1.4, h: 3.5 }); }
  // a row of orbital boxes from x: spec is a string, one character a box: 2 paired, 1 single, 0 empty, L a ligand pair
  function boxes(x, y, spec) {
    var s = '', i, bx;
    for (i = 0; i < spec.length; i++) {
      bx = x + i * 12 + (i >= 5 ? 6 : 0) + (i >= 6 ? 4 : 0) + (i >= 9 ? 4 : 0);
      s += F.rect(bx, y, 12, 16, { fill: spec[i] === 'L' ? C.or2 : '#ffffff', c: C.navy, w: 1 });
      if (spec[i] === '1') s += eUp(bx + 6, y + 3, y + 13);
      if (spec[i] === '2') s += eUp(bx + 4, y + 3, y + 13) + eDn(bx + 8, y + 3, y + 13);
    }
    return s;
  }
  // an orbital line with electrons: n 0, 1 or 2
  function orb(x, y, n) { return F.line(x, y, x + 14, y, { c: C.navy, w: 2 }) + (n >= 1 ? eUp(x + (n === 2 ? 4 : 7), y - 13, y - 2) : '') + (n === 2 ? eDn(x + 10, y - 13, y - 2) : ''); }

  // ---- figures (each a function, so every place gets its own copy)
  function fOcta(L, title, label) {
    var M = [100, 64], P = [[100, 18], [100, 110], [46, 64], [154, 64], [74, 88], [126, 40]], s = '';
    P.forEach(function (p, i) { s += F.bond(M[0], M[1], p[0], p[1], 1, i === 4 ? { wedge: 1, g1: 10, g2: 10 } : i === 5 ? { hash: 1, g1: 10, g2: 10 } : { gap: 11 }); });
    P.forEach(function (p) { s += F.atom(p[0], p[1], L, { s: 11, r: 10 }); });
    s += F.atom(M[0], M[1], 'Co', { r: 10, c: C.or }) + T(196, 14, title, { a: 'end', s: 10.5 });
    return F.svg(200, 122, s, label);
  }
  function fHub() { return fOcta('NH₃', '[Co(NH₃)₆]³⁺', 'an octahedral complex: six ammonia ligands give their lone pairs to a central cobalt(III) ion'); }
  function fWerner() {
    var s = F.line(20, 92, 190, 92, { c: C.mut, w: 1.2 });
    [[3, '6 NH₃'], [2, '5 NH₃'], [1, '4 NH₃']].forEach(function (b, i) {
      var x = 50 + i * 56, h = b[0] * 22;
      s += F.rect(x - 14, 92 - h, 28, h, { fill: '#eceff4', c: C.navy, w: 1.2 }) + T(x, 84 - h, String(b[0]), { s: 11, c: C.or }) + T(x, 102, b[1], { s: 10 });
    });
    return F.svg(200, 124, s + T(105, 118, 'mol AgCl from 1 mol CoCl₃·xNH₃', { s: 9.5, b: 0, c: C.ink }), 'moles of silver chloride precipitated by silver nitrate: three from CoCl3.6NH3, two from CoCl3.5NH3 and one from CoCl3.4NH3');
  }
  function fEn() {
    var s = F.bond(60, 60, 100, 34, 1, { gap: 10 }) + F.bond(60, 60, 100, 86, 1, { gap: 10 }) + F.bond(100, 34, 140, 42, 1, { gap: 10 }) + F.bond(100, 86, 140, 78, 1, { gap: 10 }) + F.bond(140, 42, 140, 78, 1, { gap: 10 }) +
      F.atom(60, 60, 'M', { r: 10, c: C.or }) + F.atom(100, 34, 'N', { c: C.bad }) + F.atom(100, 86, 'N', { c: C.bad }) + F.atom(140, 42, 'CH₂', { s: 10.5, r: 11 }) + F.atom(140, 78, 'CH₂', { s: 10.5, r: 11 }) +
      T(100, 112, 'en: didentate, 5-membered ring', { s: 9.5, b: 0, c: C.ink }) + T(170, 60, 'chelate', { s: 10, c: C.or });
    return F.svg(200, 122, s, 'ethane-1,2-diamine binds a metal through both nitrogen atoms, closing a five-membered chelate ring');
  }
  function fName() {
    function box(x, y, t, n) { return F.rect(x, y, 88, 22, { fill: C.f1, c: C.navy, w: 1.2, r: 5 }) + T(x + 44, y + 11, t, { s: 10.5 }) + T(x + 6, y - 6, n, { s: 9, c: C.or, a: 'start' }); }
    var s = T(100, 12, '[Co(NH₃)₅Cl]Cl₂', { s: 12 }) + box(8, 36, 'pentaammine', '1') + box(104, 36, 'chlorido', '2') + box(8, 78, 'cobalt(III)', '3') + box(104, 78, 'chloride', '4') +
      T(100, 114, 'ammine before chlorido: a to z', { s: 9.5, b: 0, c: C.ink });
    return F.svg(200, 122, s, 'naming pentaamminechloridocobalt(III) chloride: ligands in alphabetical order, then the metal with its oxidation state, then the anion');
  }
  function fLinkage() {
    var s = F.bond(30, 50, 66, 50, 1, { gap: 10 }) + F.bond(66, 50, 88, 30, 2, { gap: 9 }) + F.bond(66, 50, 88, 70, 1, { gap: 9 }) +
      F.atom(30, 50, 'M', { c: C.or }) + F.atom(66, 50, 'N', { c: C.bad }) + F.atom(88, 30, 'O') + F.atom(88, 70, 'O') + T(58, 96, 'nitrito-N', { s: 10 }) +
      F.bond(118, 50, 146, 50, 1, { gap: 9 }) + F.bond(146, 50, 166, 32, 1, { gap: 9 }) + F.bond(166, 32, 190, 40, 2, { gap: 9 }) +
      F.atom(118, 50, 'M', { c: C.or }) + F.atom(146, 50, 'O', { c: C.bad }) + F.atom(166, 32, 'N') + F.atom(190, 40, 'O') + T(152, 96, 'nitrito-O', { s: 10 }) +
      T(100, 112, 'N-bound form yellow, O-bound form red', { s: 9, b: 0, c: C.ink });
    return F.svg(200, 120, s, 'linkage isomers: the nitrite ligand binds through nitrogen in one isomer and through oxygen in the other');
  }
  function fCisTrans() {
    function sq(cx, up, dn, lf, rt) {
      return F.bond(cx, 58, cx, 26, 1, { gap: 10 }) + F.bond(cx, 58, cx, 90, 1, { gap: 10 }) + F.bond(cx, 58, cx - 34, 58, 1, { gap: 10 }) + F.bond(cx, 58, cx + 34, 58, 1, { gap: 10 }) +
        F.atom(cx, 58, 'Pt', { r: 10, c: C.or }) + F.atom(cx, 26, up, { s: 11, r: 10 }) + F.atom(cx, 90, dn, { s: 11, r: 10 }) + F.atom(cx - 34, 58, lf, { s: 11, r: 10 }) + F.atom(cx + 34, 58, rt, { s: 11, r: 10 });
    }
    return F.svg(200, 120, sq(52, 'Cl', 'NH₃', 'Cl', 'NH₃') + sq(148, 'NH₃', 'NH₃', 'Cl', 'Cl') + T(52, 112, 'cis', { s: 11 }) + T(148, 112, 'trans', { s: 11 }) + F.line(100, 14, 100, 104, { c: C.mut, w: 1, dash: 1 }),
      'geometrical isomers of square planar Pt(NH3)2Cl2: cis with the two chlorines side by side, trans with them opposite');
  }
  function fOptical() {
    function oct(cx, cy, pairs) {
      var V = [], k, s = '';
      for (k = 0; k < 6; k++) { var a = (90 - k * 60) * Math.PI / 180; V.push([cx + 30 * Math.cos(a), cy - 30 * Math.sin(a)]); }
      V.forEach(function (v) { s += F.line(cx, cy, v[0], v[1], { c: C.mut, w: 1 }); });
      pairs.forEach(function (p) {
        var a = V[p[0]], b = V[p[1]], mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2, ox = (mx - cx) * 0.7, oy = (my - cy) * 0.7;
        s += F.path('M' + a[0].toFixed(1) + ' ' + a[1].toFixed(1) + ' Q' + (mx + ox).toFixed(1) + ' ' + (my + oy).toFixed(1) + ' ' + b[0].toFixed(1) + ' ' + b[1].toFixed(1), { c: C.or, w: 2.4 });
      });
      V.forEach(function (v) { s += F.dot(v[0], v[1], C.bad, 3.2); });
      return s + F.atom(cx, cy, 'Co', { r: 10 });
    }
    return F.svg(200, 120, oct(52, 56, [[0, 1], [2, 3], [4, 5]]) + oct(148, 56, [[0, 5], [1, 2], [3, 4]]) + F.line(100, 10, 100, 100, { c: C.navy, w: 1.4, dash: 1 }) +
      T(52, 108, 'd', { s: 11 }) + T(148, 108, 'l', { s: 11 }) + T(100, 112, 'mirror', { s: 9.5, b: 0, c: C.ink }),
      'optical isomers of [Co(en)3]3+: two mirror images, each with three chelate rings, that cannot be laid on each other');
  }
  function fVBT() {
    var s = T(8, 10, '[Co(NH₃)₆]³⁺: d²sp³', { a: 'start', s: 10.5 }) + boxes(8, 18, '222LLLLLL') + T(8, 46, 'inner orbital, n = 0', { a: 'start', s: 9.5, b: 0, c: C.ink }) +
      T(8, 66, '[CoF₆]³⁻: sp³d²', { a: 'start', s: 10.5 }) + boxes(8, 74, '21111LLLLLL') + T(8, 102, 'outer orbital, n = 4', { a: 'start', s: 9.5, b: 0, c: C.ink }) +
      T(38, 116, '3d', { s: 9, b: 0, c: C.mut }) + T(80, 116, '4s', { s: 9, b: 0, c: C.mut }) + T(108, 116, '4p', { s: 9, b: 0, c: C.mut }) + T(142, 116, '4d', { s: 9, b: 0, c: C.mut });
    return F.svg(200, 122, s, 'valence bond pictures: in the ammine complex the 3d electrons pair and two inner 3d orbitals hybridise; in the fluoride complex four 3d electrons stay unpaired and outer 4d orbitals are used; shaded boxes hold ligand electron pairs');
  }
  function fTable() {
    return F.svg(200, 108, F.grid(6, 6, [64, 40, 66, 18], 16, [['complex', 'hybrid', 'shape', 'n'], ['[Ni(CN)₄]²⁻', 'dsp²', 'sq. planar', '0'], ['[NiCl₄]²⁻', 'sp³', 'tetrahedral', '2'], ['[Ni(CO)₄]', 'sp³', 'tetrahedral', '0'],
      ['[Co(NH₃)₆]³⁺', 'd²sp³', 'octahedral', '0'], ['[CoF₆]³⁻', 'sp³d²', 'octahedral', '4']], { s: 9 }), 'a table of hybridisation, shape and unpaired electrons for five complexes of nickel and cobalt');
  }
  function fSplit() {
    var s = F.line(14, 62, 54, 62, { c: C.navy, w: 2.2 }) + T(34, 50, 'free ion', { s: 9.5, b: 0, c: C.ink }) + F.line(56, 62, 150, 62, { c: C.mut, w: 1, dash: 1 }) +
      F.line(54, 62, 84, 78, { c: C.mut, w: 1, dash: 1 }) + F.line(54, 62, 94, 38, { c: C.mut, w: 1, dash: 1 }) +
      F.line(84, 78, 98, 78, { c: C.navy, w: 2.2 }) + F.line(104, 78, 118, 78, { c: C.navy, w: 2.2 }) + F.line(124, 78, 138, 78, { c: C.navy, w: 2.2 }) +
      F.line(94, 38, 108, 38, { c: C.bad, w: 2.2 }) + F.line(114, 38, 128, 38, { c: C.bad, w: 2.2 }) + F.arrow(76, 40, 76, 76, { c: C.or, w: 1.3, h: 4, both: 1 }) +
      T(70, 92, 'Δₒ', { s: 11, c: C.or }) + T(146, 38, 'eg  +0.6Δₒ', { a: 'start', s: 10, c: C.bad }) + T(146, 78, 't₂g  −0.4Δₒ', { a: 'start', s: 10 }) + T(110, 108, 'octahedral field', { s: 9.5, b: 0, c: C.ink });
    return F.svg(218, 116, s, 'crystal field splitting in an octahedral complex: the two eg orbitals rise by 0.6 delta and the three t2g orbitals fall by 0.4 delta');
  }
  function fSpin() {
    var s = orb(30, 40, 1) + orb(52, 40, 0) + orb(20, 70, 1) + orb(42, 70, 1) + orb(64, 70, 1) + F.arrow(12, 66, 12, 44, { c: C.mut, w: 1, h: 3.5, both: 1 }) +
      orb(130, 22, 0) + orb(152, 22, 0) + orb(120, 84, 2) + orb(142, 84, 1) + orb(164, 84, 1) + F.arrow(112, 80, 112, 26, { c: C.mut, w: 1, h: 3.5, both: 1 }) +
      T(50, 96, 'weak field', { s: 10 }) + T(50, 108, 'high spin, n = 4', { s: 9.5, b: 0, c: C.ink }) + T(150, 100, 'strong field', { s: 10 }) + T(150, 112, 'low spin, n = 2', { s: 9.5, b: 0, c: C.ink });
    return F.svg(200, 120, s, 'a d4 ion: with a small splitting the fourth electron goes up to eg (high spin, four unpaired); with a large splitting it pairs in t2g (low spin, two unpaired)');
  }
  function fWheel() {
    var cols = ['#e03b3b', '#f08a24', '#f2cf2a', '#2e9e57', '#2a6be0', '#7a4ec9'], s = '', k, cx = 52, cy = 58, r = 40;
    for (k = 0; k < 6; k++) {
      var a1 = (-90 + k * 60) * Math.PI / 180, a2 = (-30 + k * 60) * Math.PI / 180;
      s += '<path d="M' + cx + ' ' + cy + ' L' + (cx + r * Math.cos(a1)).toFixed(1) + ' ' + (cy + r * Math.sin(a1)).toFixed(1) + ' A' + r + ' ' + r + ' 0 0 1 ' + (cx + r * Math.cos(a2)).toFixed(1) + ' ' + (cy + r * Math.sin(a2)).toFixed(1) + ' Z" fill="' + cols[k] + '" stroke="#ffffff" stroke-width="1.5"/>';
    }
    s += F.arrow(cx + 13, cy + 22, cx - 13, cy - 22, { c: C.ink, w: 1.6, h: 5 }) +
      T(104, 26, 'opposite colours', { a: 'start', s: 9.5, b: 0, c: C.ink }) + T(104, 40, 'are complementary', { a: 'start', s: 9.5, b: 0, c: C.ink }) + T(104, 64, 'absorbs yellow', { a: 'start', s: 10, c: C.amber }) + T(104, 82, 'looks violet', { a: 'start', s: 10, c: C.vio });
    return F.svg(200, 112, s, 'a colour wheel with complementary colours opposite each other: a complex that absorbs yellow light looks violet');
  }
  function fLife() {
    var s = F.circ(60, 58, 38, { fill: '#e6f4ee', c: C.ok, w: 2 }), N = [[60, 34], [84, 58], [60, 82], [36, 58]];
    N.forEach(function (p) { s += F.bond(60, 58, p[0], p[1], 1, { gap: 9 }) + F.atom(p[0], p[1], 'N', { c: C.bad, bg: '#e6f4ee' }); });
    s += F.atom(60, 58, 'Mg', { r: 10, c: C.ok, bg: '#e6f4ee' }) + T(106, 34, 'Mg: chlorophyll', { a: 'start', s: 9.5, c: C.ok }) + T(106, 58, 'Fe: haemoglobin', { a: 'start', s: 9.5, c: C.bad }) +
      T(106, 82, 'Co: vitamin B₁₂', { a: 'start', s: 9.5, c: C.vio });
    return F.svg(200, 112, s, 'a metal held by four nitrogen atoms of a ring ligand: magnesium in chlorophyll, iron in haemoglobin and cobalt in vitamin B12');
  }

  window.SX = {
    studio: 'chemistry', id: 'ch5',

    sheet: {
      title: 'Coordination Compounds',
      sub: 'Werner’s theory, ligands, IUPAC names, isomerism, valence bond and crystal field theories, colour, magnetism and uses, on one page.',
      parts: [
        { name: 'Structure, names and isomers', panels: [
          { name: 'Werner’s theory', fig: fWerner(), f: ['$\\mathrm{[Co(NH_3)_6]Cl_3 \\rightarrow 3AgCl}$', '$\\mathrm{[CoCl(NH_3)_5]Cl_2 \\rightarrow 2AgCl}$'],
            pts: ['Primary valence: oxidation state, ionisable, met by anions', 'Secondary valence: coordination number, fixed in space, gives the shape', 'Double salt (Mohr’s salt) splits fully into ions; a complex keeps its complex ion'] },
          { name: 'Ligands and denticity', fig: fEn(),
            pts: ['Unidentate: $\\mathrm{Cl^-}$, $\\mathrm{H_2O}$, $\\mathrm{NH_3}$; didentate: en, $\\mathrm{C_2O_4^{2-}}$; hexadentate: $\\mathrm{EDTA^{4-}}$', 'Chelates (ring-forming) are more stable', 'Ambidentate: $\\mathrm{NO_2^-}$ (N or O), $\\mathrm{SCN^-}$ (S or N)'] },
          { name: 'Coordination number and oxidation state', fig: fHub(), f: ['$\\mathrm{K_3[Fe(C_2O_4)_3]}$: $x + 3(-2) = -3$, $x = +3$'],
            pts: ['Coordination number = number of donor atoms bound (6 here, three didentate ligands)', 'Homoleptic: one kind of ligand; heteroleptic: more than one'] },
          { name: 'IUPAC names', fig: fName(),
            pts: ['Cation first, then anion', 'Ligands a to z, ignoring di, tri; then metal and its oxidation state', 'Anionic ligands end in o: chlorido, cyanido, oxalato; neutral: aqua, ammine, carbonyl', 'Complex anion: metal ends in ate (ferrate, cuprate, argentate)', '$\\mathrm{K_4[Fe(CN)_6]}$: potassium hexacyanidoferrate(II)'] },
          { name: 'Structural isomers', fig: fLinkage(),
            pts: ['Linkage: $\\mathrm{-NO_2}$ or $\\mathrm{-ONO}$', 'Coordination: $\\mathrm{[Co(NH_3)_6][Cr(CN)_6]}$ and $\\mathrm{[Cr(NH_3)_6][Co(CN)_6]}$', 'Ionisation: $\\mathrm{[Co(NH_3)_5(SO_4)]Br}$ and $\\mathrm{[Co(NH_3)_5Br]SO_4}$', 'Solvate: $\\mathrm{[Cr(H_2O)_6]Cl_3}$ violet, $\\mathrm{[CrCl(H_2O)_5]Cl_2 \\cdot H_2O}$ grey-green'] },
          { name: 'Geometrical isomers', fig: fCisTrans(),
            pts: ['Square planar $\\mathrm{MA_2B_2}$: cis and trans', 'Octahedral $\\mathrm{MA_4B_2}$: cis and trans; $\\mathrm{MA_3B_3}$: fac and mer', 'Tetrahedral complexes show no geometrical isomers'] },
          { name: 'Optical isomers', fig: fOptical(),
            pts: ['Chiral: mirror images that cannot be superimposed (d and l)', '$\\mathrm{[Co(en)_3]^{3+}}$ is optically active', 'cis-$\\mathrm{[PtCl_2(en)_2]^{2+}}$ is active; trans is not'] }
        ] },
        { name: 'Bonding, colour and uses', panels: [
          { name: 'Valence bond theory: octahedral', fig: fVBT(),
            pts: ['Strong-field $\\mathrm{NH_3}$ pairs the $d^6$ electrons of $\\mathrm{Co^{3+}}$: inner orbital $d^2sp^3$, diamagnetic', 'Weak-field $\\mathrm{F^-}$: outer orbital $sp^3d^2$, four unpaired, $\\mu = 4.90$ BM'] },
          { name: 'Four-coordinate complexes', fig: fTable(),
            pts: ['$\\mathrm{CN^-}$ pairs the $d^8$ electrons of $\\mathrm{Ni^{2+}}$: $dsp^2$, square planar', '$\\mathrm{Cl^-}$ cannot: $sp^3$, tetrahedral, $\\mu = 2.83$ BM', 'VBT cannot explain colour or say which ligands are strong'] },
          { name: 'Crystal field splitting', fig: fSplit(), f: ['$t_{2g}$: $-0.4\\Delta_o$, $e_g$: $+0.6\\Delta_o$', 'Tetrahedral: $\\Delta_t = \\dfrac{4}{9}\\Delta_o$, order reversed'],
            pts: ['$e_g$ orbitals point at the ligands, so they rise', 'Tetrahedral complexes are nearly always high spin ($\\Delta_t$ is small)'] },
          { name: 'High and low spin', fig: fSpin(), f: ['$\\mathrm{I^- \\lt Br^- \\lt SCN^- \\lt Cl^- \\lt S^{2-} \\lt F^- \\lt OH^- \\lt C_2O_4^{2-} \\lt H_2O}$', '$\\mathrm{\\lt NCS^- \\lt EDTA^{4-} \\lt NH_3 \\lt en \\lt CN^- \\lt CO}$'],
            pts: ['$\\Delta_o \\lt P$: weak field, high spin; $\\Delta_o \\gt P$: strong field, low spin', 'Only $d^4$ to $d^7$ have a choice'] },
          { name: 'Colour', fig: fWheel(),
            pts: ['Light of energy $\\Delta_o$ is absorbed by a d to d jump; we see the complementary colour', '$\\mathrm{[Ni(H_2O)_6]^{2+}}$ green; $\\mathrm{[Ni(en)_3]^{2+}}$ violet', 'No ligand, no splitting: anhydrous $\\mathrm{CuSO_4}$ white, $\\mathrm{CuSO_4 \\cdot 5H_2O}$ blue'] },
          { name: 'Importance', fig: fLife(),
            pts: ['Water hardness: titration with $\\mathrm{Na_2EDTA}$ ($\\mathrm{Ca^{2+}}$, $\\mathrm{Mg^{2+}}$)', '$\\mathrm{Ni^{2+}}$: red precipitate with dimethylglyoxime', 'Ag, Au extracted as $\\mathrm{[Ag(CN)_2]^-}$, $\\mathrm{[Au(CN)_2]^-}$', 'Cisplatin against cancer; Wilkinson catalyst $\\mathrm{[RhCl(PPh_3)_3]}$ for hydrogenation'] }
        ] }
      ],
      boxes: [
        { kind: 'trick', title: 'Quick tricks', items: ['Strong-field ligands ($\\mathrm{CN^-}$, CO, en, $\\mathrm{NH_3}$ with $\\mathrm{Co^{3+}}$) pair electrons: low spin, inner orbital', 'Count AgCl to count chlorides outside the bracket', 'Larger $\\Delta_o$ means shorter wavelength absorbed'] },
        { kind: 'mistake', title: 'Common mistakes', items: ['Writing ligands in formula order instead of a to z in the name', 'Using chloro or cyano: the IUPAC names are chlorido and cyanido', 'Forgetting that cis-$\\mathrm{[CoCl_2(en)_2]^+}$ has an optical pair', 'Calling every $\\mathrm{Ni^{2+}}$ complex square planar'] },
        { kind: 'key', title: 'Values to know', items: ['$\\mu$: 1.73, 2.83, 3.87, 4.90, 5.92 BM for 1 to 5 unpaired', '$\\Delta_t = \\dfrac{4}{9}\\Delta_o$', '$\\mathrm{EDTA^{4-}}$: hexadentate, 6 donor atoms'] }
      ]
    },

    tips: {
      title: 'Coordination Compounds',
      tagline: 'Oxidation state, d count, ligand strength: three numbers decide shape, colour and magnetism.',
      about: { text: 'In a coordination compound a central metal atom or ion holds a fixed number of <b>ligands</b>, each giving a lone pair. Werner’s theory explains the formulas, IUPAC rules give the names, and the bonding theories (valence bond and <b>crystal field</b>) explain the shapes, colours and magnetic moments.', fig: fHub() },
      example: { text: '$\\mathrm{[Ni(CN)_4]^{2-}}$: $\\mathrm{Ni^{2+}}$ is $3d^8$. Strong-field $\\mathrm{CN^-}$ pairs the electrons and frees one 3d orbital, so the hybridisation is $dsp^2$, the shape square planar and the complex diamagnetic. With weak $\\mathrm{Cl^-}$, $\\mathrm{[NiCl_4]^{2-}}$ is $sp^3$, tetrahedral, with 2 unpaired electrons.', fig: fTable() },
      remember: ['Name: cation first; ligands a to z; metal with Roman numeral', 'Strong-field ligands pair electrons; weak-field ligands do not', 'Colour seen is complementary to the colour absorbed'],
      tips: [
        { icon: 'flask', col: 'navy', title: 'AgCl counts free chloride', how: 'Only chloride outside the square bracket gives AgCl with $\\mathrm{AgNO_3}$. Moles of AgCl = moles of complex $\\times$ number of outer $\\mathrm{Cl^-}$.', fig: fWerner(),
          ex: ['$0.1$ mol $\\mathrm{[CoCl(NH_3)_5]Cl_2}$ gives $0.2$ mol AgCl', '$0.2 \\times 143.32 = 28.7$ g AgCl'] },
        { icon: 'sigma', col: 'or', title: 'Oxidation state by charge balance', how: 'Add the ligand charges (neutral for $\\mathrm{NH_3}$, $\\mathrm{H_2O}$, CO, en) and set the total equal to the charge of the complex ion.', fig: fHub(),
          ex: ['$\\mathrm{K_3[Fe(C_2O_4)_3]}$: $x - 6 = -3$, so Fe is +3', '$\\mathrm{[Ni(CO)_4]}$: Ni is 0; $\\mathrm{[Pt(NH_3)_2Cl_2]}$: Pt is +2'] },
        { icon: 'pencil', col: 'teal', title: 'Name in four moves', how: 'List the ligands a to z with di, tri or bis, tris; add the metal (ate if the complex is an anion) and its oxidation state; then the other ion.', fig: fName(),
          ex: ['$\\mathrm{K_3[Fe(C_2O_4)_3]}$: potassium trioxalatoferrate(III)', '$\\mathrm{[CoCl_2(en)_2]Cl}$: dichloridobis(ethane-1,2-diamine)cobalt(III) chloride'] },
        { icon: 'split', col: 'vio', title: 'Count stereoisomers', how: 'Draw cis and trans first, then test each for a mirror image. Chelating en often makes the cis form chiral.', fig: fCisTrans(),
          ex: ['$\\mathrm{[Pt(NH_3)_2Cl_2]}$: 2 (cis, trans)', '$\\mathrm{[CoCl_2(en)_2]^+}$: trans plus a cis pair d and l, so 3'] },
        { icon: 'magnet', col: 'ok', title: 'Inner or outer orbital', how: 'Write the d count of the metal ion. A strong-field ligand pairs electrons to free two 3d orbitals ($d^2sp^3$); a weak one leaves them and uses 4d ($sp^3d^2$).', fig: fVBT(),
          ex: ['$\\mathrm{[Co(NH_3)_6]^{3+}}$: $d^2sp^3$, $n = 0$, diamagnetic', '$\\mathrm{[CoF_6]^{3-}}$: $sp^3d^2$, $n = 4$, $\\mu = \\sqrt{24} = 4.90$ BM'] },
        { icon: 'layers', col: 'amber', title: 'Fill $t_{2g}$ and $e_g$', how: 'Put electrons in $t_{2g}$ first. For $d^4$ to $d^7$, a strong field keeps pairing in $t_{2g}$; a weak field sends electrons up to $e_g$.', fig: fSpin(),
          ex: ['$\\mathrm{[Fe(CN)_6]^{3-}}$: $d^5$ low spin $t_{2g}^5$, $n = 1$, $1.73$ BM', '$\\mathrm{[Fe(H_2O)_6]^{3+}}$: $d^5$ high spin $t_{2g}^3e_g^2$, $n = 5$, $5.92$ BM'] },
        { icon: 'scale', col: 'navy', title: 'CFSE in one sum (enrichment)', how: 'Beyond CBSE 2025-26: CFSE $= (-0.4\\,x + 0.6\\,y)\\Delta_o$ for $t_{2g}^x e_g^y$, ignoring pairing energy.', fig: fSplit(),
          ex: ['$d^6$ low spin $t_{2g}^6$: $-2.4\\Delta_o$', '$d^4$ high spin $t_{2g}^3e_g^1$: $-1.2 + 0.6 = -0.6\\Delta_o$'] },
        { icon: 'eye', col: 'or', title: 'Colour from the light absorbed', how: 'Find the colour absorbed, then read the opposite colour on the wheel. A stronger ligand raises $\\Delta_o$ and shifts absorption to shorter wavelength.', fig: fWheel(),
          ex: ['$\\mathrm{[Ti(H_2O)_6]^{3+}}$ absorbs blue-green near 498 nm, looks violet', 'Enrichment: $E = \\dfrac{N_Ahc}{\\lambda} = \\dfrac{119\\,627\\ \\mathrm{kJ\\,nm\\,mol^{-1}}}{498\\ \\mathrm{nm}} = 240$ kJ/mol'] }
      ],
      types: { title: 'Shape from hybridisation', items: [
        { name: '$sp^3$: tetrahedral', note: '$\\mathrm{[NiCl_4]^{2-}}$, $\\mathrm{[Ni(CO)_4]}$' },
        { name: '$dsp^2$: square planar', note: '$\\mathrm{[Ni(CN)_4]^{2-}}$, $\\mathrm{[Pt(NH_3)_2Cl_2]}$', fig: fCisTrans() },
        { name: '$d^2sp^3$ or $sp^3d^2$: octahedral', note: '$\\mathrm{[Co(NH_3)_6]^{3+}}$, $\\mathrm{[CoF_6]^{3-}}$', fig: fHub() }
      ] },
      checklist: ['Can you state the postulates of Werner’s theory and explain the AgCl test?', 'Can you find the coordination number and oxidation state of any complex?', 'Can you name a complex from its formula and write the formula from its name?', 'Can you draw the geometrical and optical isomers of $\\mathrm{MA_2B_2}$, $\\mathrm{MA_4B_2}$ and $\\mathrm{[M(en)_3]}$?', 'Can you give the hybridisation, shape and magnetic moment by VBT?', 'Can you draw the octahedral and tetrahedral splitting and decide high or low spin?', 'Can you give four uses of coordination compounds?'],
      motto: 'Find the d count, judge the ligand, and the rest follows.'
    },

    map: {
      title: 'Coordination Compounds',
      theme: 'Ligand lone pairs held by a metal',
      big: 'A metal ion accepts lone pairs from a set number of ligands, giving a complex ion with a fixed shape. The ligands split the metal’s d orbitals; the size of that splitting against the pairing energy decides how the d electrons sit, and so the shape, the colour and the magnetic moment.',
      hub: { name: 'The complex ion', fig: fHub(), f: ['coordination number = donor atoms bound', '$\\Delta_o$ versus pairing energy $P$', '$\\mu = \\sqrt{n(n+2)}$ BM'] },
      nodes: [
        { name: 'Werner’s theory', fig: fWerner(), key: 'primary and secondary valence', note: 'AgCl counts the ionisable chloride.' },
        { name: 'Ligands', fig: fEn(), key: 'uni-, di-, hexadentate', note: 'Chelates are extra stable.' },
        { name: 'IUPAC names', fig: fName(), key: 'ligands a to z, metal (ox. state)', note: 'Anionic complex ends in ate.' },
        { name: 'Isomerism', fig: fCisTrans(), key: 'structural and stereo', note: 'cis and trans, fac and mer, d and l.' },
        { name: 'Valence bond theory', fig: fVBT(), key: '$d^2sp^3$, $sp^3d^2$, $dsp^2$, $sp^3$', note: 'Hybridisation gives the shape.' },
        { name: 'Crystal field theory', fig: fSplit(), key: '$t_{2g}$ $-0.4\\Delta_o$, $e_g$ $+0.6\\Delta_o$', note: 'Strong field gives low spin.' },
        { name: 'Colour and magnetism', key: 'complementary colour; $\\sqrt{n(n+2)}$', note: 'd to d jumps and unpaired electrons.' },
        { name: 'Uses', fig: fLife(), key: 'EDTA, DMG, cisplatin', note: 'Analysis, metallurgy, medicine, life.' }
      ],
      links: [[0, 2, 'formulas lead to'], [1, 3, 'ambidentate and chelating ligands give'], [4, 5, 'cannot explain colour, so'], [5, 6, 'the splitting decides'], [1, 5, 'ligand strength sets $\\Delta_o$ in']],
      flow: { title: 'How to analyse a complex', steps: ['Find the oxidation state and the d count of the metal', 'Judge the ligand: strong or weak field', 'Use the coordination number to fix the shape', 'Fill orbitals by VBT or CFT and count unpaired electrons', 'Give $\\mu$, the colour and the name'] },
      numbers: [['$0.4\\Delta_o$', 'fall of each $t_{2g}$ orbital'], ['$0.6\\Delta_o$', 'rise of each $e_g$ orbital'], ['$4/9$', '$\\Delta_t$ as a fraction of $\\Delta_o$'], ['6', 'donor atoms in $\\mathrm{EDTA^{4-}}$'], ['498 nm', 'absorbed by $\\mathrm{[Ti(H_2O)_6]^{3+}}$'], ['3', 'stereoisomers of $\\mathrm{[CoCl_2(en)_2]^+}$']],
      connect: { before: ['Chapter 4: d-orbital configurations and magnetic moments', 'Chemical bonding and hybridisation (Class 11)'], after: ['Biomolecules: haemoglobin and vitamin $B_{12}$', 'Qualitative analysis in the practical course'] }
    }
  };
})();
