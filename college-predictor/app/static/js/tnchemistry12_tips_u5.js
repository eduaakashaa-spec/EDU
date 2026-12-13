/* Chemistry Studio (TN Class 12), Unit 5 Coordination Chemistry: tips and tricks page (drawn by renderTips in tnchemistry12_core.js). */
(function () {
  var F = window.TC12_FIG, C = F.C;
  function n(v) { return Math.round(v * 10) / 10; }
  function T(x, y, t, o) { return F.lab(x, y, t, o); }
  // label with real subscripts and superscripts ('t_{2g}', 'e_g'); used with a start anchor only
  function rt(x, y, t, o) {
    o = o || {};
    var s = o.s || 12, out = '', re = /([\^_])(\{[^}]*\}|.)/g, last = 0, off = 0, m, d, v;
    function esc(z) { return String(z).replace(/&/g, '&amp;').replace(/</g, '&lt;'); }
    function plain(z) { if (!z) return ''; if (off) { z = '<tspan dy="' + n(-off) + '">' + esc(z) + '</tspan>'; off = 0; return z; } return esc(z); }
    while ((m = re.exec(t))) {
      out += plain(t.slice(last, m.index));
      v = m[2].charAt(0) === '{' ? m[2].slice(1, -1) : m[2]; d = (m[1] === '^' ? -0.38 : 0.25) * s;
      out += '<tspan dy="' + n(d - off) + '" font-size="' + n(0.74 * s) + '">' + esc(v) + '</tspan>'; off = d; last = re.lastIndex;
    }
    out += plain(t.slice(last));
    return F.lab(x, y, '@@', o).replace('@@', out);
  }
  function box(x, y, w, h, fill, c, r) { return F.rect(x, y, w, h, { fill: fill || '#fff', c: c || C.navy, w: 1.2, r: r || 0 }); }
  function eu(x, y, c) { c = c || C.navy; return F.line(x, y + 6, x, y - 3, { c: c, w: 1.4 }) + '<path d="M' + n(x) + ' ' + n(y - 7) + ' L' + n(x - 2.6) + ' ' + n(y - 2) + ' L' + n(x + 2.6) + ' ' + n(y - 2) + ' Z" fill="' + c + '"/>'; }
  function ed(x, y, c) { c = c || C.navy; return F.line(x, y - 6, x, y + 3, { c: c, w: 1.4 }) + '<path d="M' + n(x) + ' ' + n(y + 7) + ' L' + n(x - 2.6) + ' ' + n(y + 2) + ' L' + n(x + 2.6) + ' ' + n(y + 2) + ' Z" fill="' + c + '"/>'; }
  // an orbital level for CFT diagrams with k electrons (0, 1, 2) on it
  function lv(x, y, k, c) {
    var s = F.line(x, y, x + 14, y, { c: c || C.navy, w: 2 });
    if (k === 1) s += eu(x + 7, y - 8);
    if (k === 2) s += eu(x + 4.5, y - 8) + ed(x + 9.5, y - 8);
    return s;
  }
  // an octahedron round (cx, cy); lab = { T, B, L, R, Fr, Bk } gives the ligand at each corner; hi lists corners drawn orange
  function octa(cx, cy, sz, lab, hi, mlab) {
    var P = { T: [0, -sz], B: [0, sz], L: [-sz, 0], R: [sz, 0], Fr: [-0.48 * sz, 0.44 * sz], Bk: [0.48 * sz, -0.44 * sz] }, s = '';
    function p(k) { return [cx + P[k][0], cy + P[k][1]]; }
    s += F.path('M' + p('L').join(' ') + ' L' + p('Fr').join(' ') + ' L' + p('R').join(' ') + ' L' + p('Bk').join(' ') + ' Z', { c: C.f3, w: 1, dash: 1 });
    ['T', 'B', 'L', 'R', 'Fr', 'Bk'].forEach(function (k) { var q = p(k); s += F.line(cx, cy, q[0], q[1], { c: C.mut, w: 1.2 }); });
    ['T', 'B', 'L', 'R', 'Fr', 'Bk'].forEach(function (k) {
      var q = p(k), on = (hi || []).indexOf(k) >= 0;
      s += '<circle cx="' + n(q[0]) + '" cy="' + n(q[1]) + '" r="' + (lab ? 8 : 4) + '" fill="' + (on ? C.or : C.f2) + '" stroke="' + (on ? C.or : C.navy) + '" stroke-width="1"/>';
      if (lab && lab[k]) s += T(q[0], q[1] + 0.5, lab[k], { s: 9.5, b: 1, c: on ? '#fff' : C.navy });
    });
    return s + F.atom(cx, cy, mlab || 'M', { s: 10.5, r: 7.5 });
  }

  // about: the parts of a complex, K₄[Fe(CN)₆]
  var anatomy = (function () {
    var s = '';
    s += T(20, 52, 'K₄', { s: 17, b: 1, c: C.teal });
    s += box(38, 30, 116, 44, C.f1, C.navy, 10) + T(96, 52, '[Fe(CN)₆]⁴⁻', { s: 16, b: 1, c: C.navy });
    s += F.arrow(20, 66, 20, 92, { c: C.teal, h: 5 }) + T(20, 104, 'counter', { s: 9.5, c: C.teal }) + T(20, 116, 'ions', { s: 9.5, c: C.teal });
    s += F.arrow(68, 76, 68, 94, { c: C.or, h: 5 }) + T(70, 105, 'central ion', { s: 9.5, b: 1, c: C.or }) + T(70, 117, 'Fe²⁺', { s: 9.5, c: C.or });
    s += F.arrow(126, 76, 126, 94, { c: C.navy, h: 5 }) + T(128, 105, '6 ligands', { s: 9.5, b: 1, c: C.navy }) + T(128, 117, 'CN⁻', { s: 9.5, c: C.navy });
    s += T(96, 18, 'coordination sphere', { s: 10.5, b: 1, c: C.mut });
    return F.svg(160, 126, s, 'parts of potassium hexacyanidoferrate(II): counter ions, central ion, ligands and the coordination sphere');
  })();

  // example: low spin d6 in an octahedral field
  var lowspin = (function () {
    var s = '', i, by = 62;
    s += F.line(8, by, 112, by, { c: C.f3, w: 1, dash: 1 });
    for (i = 0; i < 2; i++) s += lv(30 + i * 20, 22, 0, C.or);
    for (i = 0; i < 3; i++) s += lv(20 + i * 20, 98, 2);
    s += rt(84, 22, 'e_g', { s: 11.5, b: 1, c: C.or, a: 'start' }) + rt(84, 98, 't_{2g}', { s: 11.5, b: 1, c: C.navy, a: 'start' });
    s += F.arrow(12, 96, 12, 24, { c: C.ink, both: 1, h: 4, w: 1.1 }) + T(17, 44, 'Δ₀', { s: 11, b: 1, a: 'start' });
    s += T(138, 44, 'Δ₀ > P', { s: 10.5, b: 1, c: C.or }) + T(138, 60, 'all paired', { s: 10, c: C.mut }) + T(138, 76, 'n = 0', { s: 10.5, b: 1, c: C.navy });
    s += T(80, 120, '[Co(NH₃)₆]³⁺: low spin d⁶', { s: 10.5, b: 1, c: C.navy });
    return F.svg(160, 128, s, 'low spin d6 cobalt(III) in an octahedral field: six electrons paired in the lower set');
  })();

  // tip 1: count donor atoms, [CoCl₂(en)₂]⁺
  var donors = (function () {
    var s = F.path('M48 24 Q90 22 86 62', { c: C.or, w: 2.2, dash: 1 }) + F.path('M48 100 Q22 104 29.8 78.7', { c: C.or, w: 2.2, dash: 1 });
    s += octa(48, 62, 38, { T: 'N', R: 'N', B: 'N', Fr: 'N', L: 'Cl', Bk: 'Cl' }, ['T', 'R', 'B', 'Fr'], 'Co');
    s += T(130, 30, '2 en × 2', { s: 10.5, b: 1, c: C.or }) + T(130, 46, '= 4', { s: 10.5, b: 1, c: C.or });
    s += T(130, 68, '2 Cl⁻ × 1', { s: 10.5, b: 1, c: C.navy }) + T(130, 84, '= 2', { s: 10.5, b: 1, c: C.navy });
    s += T(130, 108, 'CN = 6', { s: 12, b: 1, c: C.ink });
    return F.svg(160, 124, s, 'cis-dichloridobis(ethane-1,2-diamine)cobalt(III): two en give four donor atoms and two chlorides give two');
  })();

  // tip 2: AgCl from the CoCl₃·nNH₃ series
  var agcl = (function () {
    var s = '', R = [['6NH₃', 3], ['5NH₃', 2], ['4NH₃', 1], ['3NH₃', 0]], i, x, j;
    for (i = 0; i < 4; i++) {
      x = 12 + i * 37;
      s += F.path('M' + x + ' 28 L' + x + ' 92 Q' + x + ' 102 ' + (x + 11) + ' 102 Q' + (x + 22) + ' 102 ' + (x + 22) + ' 92 L' + (x + 22) + ' 28', { c: C.navy, w: 1.4 });
      s += F.rect(x + 1, 52, 20, 40, { fill: C.water, c: 'none', w: 0 });
      for (j = 0; j < R[i][1]; j++) s += F.rect(x + 2, 88 - j * 7, 18, 7, { fill: '#ffffff', c: C.mut, w: 0.8, r: 2 });
      s += T(x + 11, 18, R[i][0], { s: 9.5, b: 1, c: C.navy }) + T(x + 11, 114, String(R[i][1]), { s: 12, b: 1, c: R[i][1] ? C.or : C.mut });
    }
    s += T(80, 126, 'mol AgCl per mol CoCl₃·nNH₃', { s: 9.5, c: C.mut });
    return F.svg(160, 132, s, 'white AgCl precipitate from the cobalt(III) chloride ammines: 3, 2, 1 and 0 mol');
  })();

  // tip 4: VBT choice for Ni²⁺ (d⁸) with four ligands
  var ni = (function () {
    var s = '';
    s += box(28, 6, 104, 24, C.f1, C.navy, 8) + T(80, 18.5, 'Ni²⁺, 3d⁸, CN 4', { s: 10.5, b: 1, c: C.navy });
    s += F.arrow(62, 31, 40, 52, { c: C.or, h: 5 }) + F.arrow(98, 31, 120, 52, { c: C.teal, h: 5 });
    s += box(4, 56, 72, 64, '#fff7f0', C.or, 8) + box(84, 56, 72, 64, '#effaf7', C.teal, 8);
    s += T(40, 69, 'CN⁻: strong', { s: 9.5, b: 1, c: C.or }) + T(40, 85, 'dsp²', { s: 12, b: 1, c: C.or }) + T(40, 99, 'square planar', { s: 9.5, c: C.ink }) + T(40, 112, 'n = 0', { s: 10, b: 1, c: C.navy });
    s += T(120, 69, 'Cl⁻: weak', { s: 9.5, b: 1, c: C.teal }) + T(120, 85, 'sp³', { s: 12, b: 1, c: C.teal }) + T(120, 99, 'tetrahedral', { s: 9.5, c: C.ink }) + T(120, 112, 'n = 2', { s: 10, b: 1, c: C.navy });
    return F.svg(160, 126, s, 'nickel(II) with four ligands: cyanide gives dsp2 square planar and diamagnetic; chloride gives sp3 tetrahedral with two unpaired electrons');
  })();

  // tip 5: spin-only moment against n
  var mu = (function () {
    var V = [1.73, 2.83, 3.87, 4.90, 5.92], s = '', ox = 24, oy = 104, i, h;
    s += F.line(ox, oy, 154, oy, { c: C.mut, w: 1.1 }) + F.line(ox, oy, ox, 10, { c: C.mut, w: 1.1 });
    for (i = 0; i < 5; i++) {
      h = V[i] * 14.5;
      s += F.rect(ox + 8 + i * 25, oy - h, 18, h, { fill: i === 2 ? C.or : C.f2, c: i === 2 ? C.or : C.f3, w: 1, r: 2 });
      s += T(ox + 17 + i * 25, oy - h - 7, V[i].toFixed(2), { s: 9.5, b: 1, c: i === 2 ? C.or : C.navy }) + T(ox + 17 + i * 25, oy + 10, String(i + 1), { s: 10.5, b: 1 });
    }
    s += T(89, 125, 'unpaired electrons, n', { s: 10, c: C.mut });
    s += '<text x="10" y="58" fill="' + C.mut + '" font-size="10" text-anchor="middle" transform="rotate(-90 10 58)">μ in BM</text>';
    return F.svg(160, 132, s, 'spin-only magnetic moment for one to five unpaired electrons: 1.73, 2.83, 3.87, 4.90 and 5.92 BM');
  })();

  // tip 6: CFSE, high spin d6
  var cfse = (function () {
    var s = '', by = 58;
    s += F.line(6, by, 150, by, { c: C.f3, w: 1, dash: 1 });
    s += lv(22, 28, 1, C.or) + lv(42, 28, 1, C.or);
    s += lv(12, 86, 2) + lv(32, 86, 1) + lv(52, 86, 1);
    s += T(76, 28, '+0.6Δ₀ each', { s: 10.5, b: 1, c: C.or, a: 'start' }) + T(76, 86, '−0.4Δ₀ each', { s: 10.5, b: 1, c: C.navy, a: 'start' });
    s += T(80, 108, '2(+0.6) + 4(−0.4) = −0.4', { s: 10.5, c: C.ink }) + T(80, 123, 'high spin d⁶: CFSE = −0.4Δ₀', { s: 10.5, b: 1, c: C.ink });
    return F.svg(160, 130, s, 'high spin d6: two electrons in the upper set at plus 0.6 delta each and four in the lower set at minus 0.4 delta each');
  })();

  // tip 7: fac and mer [Co(NH₃)₃Cl₃]
  var facmer = (function () {
    var s = octa(40, 56, 28, null, ['T', 'R', 'Fr'], 'Co') + octa(120, 56, 28, null, ['T', 'B', 'R'], 'Co');
    s += F.line(80, 12, 80, 100, { c: C.f2, w: 1, dash: 1 });
    s += T(40, 106, 'fac', { s: 11.5, b: 1, c: C.navy }) + T(40, 120, 'Cl on one face', { s: 9.5, c: C.mut });
    s += T(120, 106, 'mer', { s: 11.5, b: 1, c: C.navy }) + T(120, 120, 'Cl on a meridian', { s: 9.5, c: C.mut });
    return F.svg(160, 126, s, 'fac and mer isomers of an MA3B3 octahedral complex: orange corners are the three chlorides');
  })();

  // types: shapes from hybridisation
  function lig(x, y) { return '<circle cx="' + n(x) + '" cy="' + n(y) + '" r="5.5" fill="' + C.f2 + '" stroke="' + C.navy + '" stroke-width="1"/>'; }
  function cen(x, y) { return '<circle cx="' + n(x) + '" cy="' + n(y) + '" r="7" fill="' + C.or + '" stroke="' + C.or + '" stroke-width="1"/>'; }
  function shape(body, cap, label) { return F.svg(120, 100, body + T(60, 92, cap, { s: 10.5, b: 1, c: C.navy }), label); }
  var shLin = shape(F.line(22, 42, 98, 42, { c: C.mut, w: 1.6 }) + lig(22, 42) + lig(98, 42) + cen(60, 42), 'sp', 'linear shape for sp hybridisation');
  var shTet = shape(F.line(60, 44, 60, 12, { c: C.mut, w: 1.6 }) + F.line(60, 44, 28, 60, { c: C.mut, w: 1.6 }) + F.bond(60, 44, 76, 72, 1, { wedge: 1, c: C.mut }) + F.bond(60, 44, 94, 56, 1, { hash: 1, c: C.mut }) +
    lig(94, 56) + lig(60, 12) + lig(28, 60) + cen(60, 44) + lig(76, 72), 'sp³', 'tetrahedral shape for sp3 hybridisation');
  var shSq = shape(F.path('M8 56 L76 56 L112 26 L44 26 Z', { c: C.f3, w: 1, dash: 1 }) + F.line(60, 41, 26, 41, { c: C.mut }) + F.line(60, 41, 94, 41, { c: C.mut }) + F.line(60, 41, 78, 26, { c: C.mut }) + F.line(60, 41, 42, 56, { c: C.mut }) +
    lig(78, 26) + lig(26, 41) + lig(94, 41) + cen(60, 41) + lig(42, 56), 'dsp²', 'square planar shape for dsp2 hybridisation');
  var shTbp = shape(F.line(60, 42, 60, 8, { c: C.mut }) + F.line(60, 42, 60, 76, { c: C.mut }) + F.line(60, 42, 26, 42, { c: C.mut }) + F.bond(60, 42, 82, 56, 1, { wedge: 1, c: C.mut }) + F.bond(60, 42, 86, 30, 1, { hash: 1, c: C.mut }) +
    lig(86, 30) + lig(60, 8) + lig(26, 42) + cen(60, 42) + lig(82, 56) + lig(60, 76), 'dsp³', 'trigonal bipyramidal shape for dsp3 hybridisation');
  var shOct = shape(F.path('M28 42 L46 56 L92 42 L74 28 Z', { c: C.f3, w: 1, dash: 1 }) + F.line(60, 42, 60, 8, { c: C.mut }) + F.line(60, 42, 60, 76, { c: C.mut }) + F.line(60, 42, 28, 42, { c: C.mut }) + F.line(60, 42, 92, 42, { c: C.mut }) + F.line(60, 42, 46, 56, { c: C.mut }) + F.line(60, 42, 74, 28, { c: C.mut }) +
    lig(74, 28) + lig(60, 8) + lig(28, 42) + lig(92, 42) + cen(60, 42) + lig(46, 56) + lig(60, 76), 'd²sp³, sp³d²', 'octahedral shape for d2sp3 or sp3d2 hybridisation');

  window.TC12_TIPS = {
    id: 'u5',
    title: 'Coordination Chemistry',
    tagline: 'Find the oxidation state, count the d electrons, then let the ligand decide',
    about: { text: 'A complex is a metal ion holding a fixed set of ligands by coordinate bonds, and the bracket stays together in water. This unit asks you to name complexes, find their isomers, explain their bonding with valence bond and crystal field theory, and use that to predict shape, magnetism and colour.', fig: anatomy },
    example: { text: '[Co(NH₃)₆]³⁺: $x + 6(0) = +3$, so Co³⁺, 3d⁶. NH₃ is a strong field ligand here ($\\Delta_o \\gt P$), so the six electrons pair in t<sub>2g</sub>: d²sp³, octahedral, inner orbital, diamagnetic ($\\mu = 0$). CFSE $= 6(-0.4)\\Delta_o + 3P - 1P = -2.4\\Delta_o + 2P$.', fig: lowspin },
    remember: ['Moles of AgCl = number of Cl⁻ outside the bracket', '$\\mu = \\sqrt{n(n+2)}$ BM: 1.73, 2.83, 3.87, 4.90, 5.92', 'Each t<sub>2g</sub> electron counts −0.4Δ₀ and each e<sub>g</sub> electron +0.6Δ₀', 'λ (nm) = 10⁷ ÷ wavenumber (cm⁻¹); the colour seen is the complement of the light absorbed'],
    tips: [
      { icon: 'target', col: 'navy', title: 'Oxidation state and CN in one line', how: 'Add up the charges: metal plus ligands equals the charge on the bracket. For the coordination number count donor atoms, not ligands: each bidentate ligand gives 2 and EDTA gives 6.', fig: donors,
        ex: ['[CoCl₂(en)₂]⁺: $x + 2(-1) + 2(0) = +1$, so $x = +3$', 'CN = 2 en × 2 + 2 Cl⁻ × 1 = 6', '[Fe(EDTA)]⁻: $x - 4 = -1$, so Fe³⁺; one ligand but CN = 6'] },
      { icon: 'flask', col: 'teal', title: 'AgCl and conductance tell you the bracket', how: 'Only chloride outside the bracket is free to give AgCl with silver nitrate. So moles of AgCl give the number of outer Cl⁻, and the rest of the chlorines sit inside. The number of ions in water (which sets the conductance) follows the same count.', fig: agcl,
        ex: ['CoCl₃·4NH₃ gives 1 mol AgCl: one Cl⁻ outside, two inside', 'Formula [Co(NH₃)₄Cl₂]Cl: CN = 4 + 2 = 6, two ions in water', 'CrCl₃·6H₂O giving 2 mol AgCl is [Cr(H₂O)₅Cl]Cl₂·H₂O'] },
      { icon: 'pencil', col: 'or', title: 'Name it in four moves', how: 'Cation first. Inside the bracket: ligands in alphabetical order (ignore di, tri, bis), then the metal, then its oxidation state in Roman numerals. If the complex ion is an anion, the metal ends in -ate.',
        ex: ['[CoCl₂(en)₂]Cl: <b>c</b>hlorido before <b>e</b>thane-1,2-diamine', 'dichloridobis(ethane-1,2-diamine)cobalt(III) chloride', 'K₂[PtCl₆]: $x - 6 = -2$: potassium hexachloridoplatinate(IV)'] },
      { icon: 'split', col: 'vio', title: 'VBT: the ligand decides the pairing', how: 'Start from the ion, not the atom. A strong field ligand (CN⁻, CO, NH₃ with Co³⁺) pairs the d electrons to empty inner d orbitals; a weak one (Cl⁻, F⁻) does not. Then count the empty orbitals you need: 4 for CN 4, 6 for CN 6.', fig: ni,
        ex: ['[Ni(CN)₄]²⁻: Ni²⁺ 3d⁸, pairing frees one 3d: dsp², square planar, diamagnetic', '[NiCl₄]²⁻: no pairing: sp³, tetrahedral, n = 2, μ = 2.83 BM', '[CoF₆]³⁻: Co³⁺ 3d⁶, F⁻ weak: sp³d², n = 4, μ = 4.90 BM'] },
      { icon: 'scale', col: 'amber', title: 'Magnetic moment: learn five numbers', how: 'The spin-only moment depends only on the number of unpaired electrons. Learn 1.73, 2.83, 3.87, 4.90, 5.92 for n = 1 to 5 and you can go either way: from n to μ, or from a measured μ back to n and the spin state.', fig: mu,
        ex: ['μ = 3.87 BM: $n(n + 2) = 15$, so $n = 3$', '[Fe(H₂O)₆]³⁺ (d⁵, high spin): n = 5, μ = 5.92 BM', '[Fe(CN)₆]³⁻ (d⁵, low spin $t_{2g}^{5}$): n = 1, μ = 1.73 BM'] },
      { icon: 'layers', col: 'ok', title: 'CFSE by counting electrons', how: 'Fill t<sub>2g</sub> first. Add −0.4Δ₀ for every t<sub>2g</sub> electron and +0.6Δ₀ for every e<sub>g</sub> electron. Then add P for each extra pair the field forces beyond those in the free ion; for a high spin complex the P terms cancel.', fig: cfse,
        ex: ['High spin d⁶ $t_{2g}^{4}e_g^{2}$: $4(-0.4) + 2(0.6) = -0.4\\Delta_o$', 'Low spin d⁶ $t_{2g}^{6}$: $-2.4\\Delta_o + 3P - 1P = -2.4\\Delta_o + 2P$', '[Fe(CN)₆]³⁻: $-2.0(35000) + 2(30000) = -10000$ cm⁻¹'] },
      { icon: 'eye', col: 'teal', title: 'Count isomers from the formula type', how: 'Learn the formula types, not each complex. Square planar MA₂B₂ gives cis and trans. Octahedral MA₄B₂ gives cis and trans, MA₃B₃ gives fac and mer. Three chelates, M(AA)₃, give a mirror pair. Tetrahedral complexes give no geometrical isomers.', fig: facmer,
        ex: ['[Co(NH₃)₃Cl₃]: MA₃B₃, so fac and mer: 2 isomers', '[CoCl₂(en)₂]⁺: trans (inactive) plus a cis mirror pair = 3', '[Pt(NH₃)(py)ClBr]: square planar MABCD = 3 isomers'] }
    ],
    types: { title: 'Hybridisation and shape', items: [
      { name: 'Linear', note: 'CN 2, [Ag(NH₃)₂]⁺', fig: shLin },
      { name: 'Tetrahedral', note: 'CN 4, [NiCl₄]²⁻, Ni(CO)₄', fig: shTet },
      { name: 'Square planar', note: 'CN 4, [Ni(CN)₄]²⁻', fig: shSq },
      { name: 'Trigonal bipyramidal', note: 'CN 5, Fe(CO)₅', fig: shTbp },
      { name: 'Octahedral', note: 'CN 6, inner d²sp³ or outer sp³d²', fig: shOct }
    ] },
    checklist: ['Write the ion’s d configuration before any box diagram', 'Count donor atoms, not ligands, for the coordination number', 'List the ligands alphabetically before you write a name', 'Mark Δ₀, e<sub>g</sub>, t<sub>2g</sub>, +0.6 and −0.4 on every splitting diagram', 'State n and μ in BM whenever you call a complex para- or diamagnetic', 'Check a trans isomer for a mirror plane before calling it optically active'],
    motto: 'Charge first, d electrons next, then let the <b>ligand</b> decide'
  };
})();
