/* Chemistry Studio (Class 11), Chapter 9 Hydrocarbons: Quick sheet, Tips and tricks and Infographic
   (drawn by static/js/studio_extras.js with the figure kit static/js/studio_figs.js; shapes in tools/studio_extras/check.js).
   Scope: the rationalised NCERT Class 11 chapter and CBSE 2025-26 Unit 9, as on the lesson page static/js/chemistry11_ch9.js.
   Values from NCERT: ethane rotation barrier 12.5 kJ/mol; C-C 154 pm, C=C 134 pm, C≡C 120 pm, benzene C-C 139 pm;
   boiling points of the C5H12 isomers 309 K, 301 K and 282.5 K. Every equation was checked for atoms and every name for the IUPAC rules. */
(function () {
  var F = window.SX_FIG, C = F.C;
  function T(x, y, t, o) { return F.lab(x, y, t, Object.assign({ s: 11, c: C.navy, b: 1 }, o || {})); }
  function H(x, y) { return F.atom(x, y, 'H', { s: 10.5, r: 6, c: C.ink }); }
  // a regular n-sided ring with inner lines on the sides listed in dbl (side i joins vertex i and i+1); vertex 0 at the top
  function ngon(cx, cy, r, nside, dbl) {
    var p = [], i, s;
    for (i = 0; i < nside; i++) { var a = -Math.PI / 2 + Math.PI / nside + i * 2 * Math.PI / nside; p.push([cx + r * Math.cos(a), cy + r * Math.sin(a)]); }
    s = F.poly(p, { fill: 'none', c: C.ink, w: 1.6 });
    (dbl || []).forEach(function (k) { var a = p[k], b = p[(k + 1) % nside], mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2, ix = cx + (mx - cx) * 0.76, iy = cy + (my - cy) * 0.76, hx = (b[0] - a[0]) * 0.3, hy = (b[1] - a[1]) * 0.3; s += F.line(ix - hx, iy - hy, ix + hx, iy + hy, { c: C.ink, w: 1.5 }); });
    return s;
  }

  // ---- figures (each a function, so every place gets its own copy)
  // boiling points of the three C5H12 isomers, bars to scale from 260 K
  function fBp() {
    var d = [['pentane', 309], ['2-methylbutane', 301], ['2,2-dimethylpropane', 282.5]], s = F.line(10, 8, 10, 86, { c: C.mut, w: 1.2 });
    d.forEach(function (e, i) { var y = 14 + i * 26, w = (e[1] - 260) * 2.6; s += T(14, y, e[0], { s: 9.5, b: 0, c: C.ink, a: 'start' }) + F.rect(10, y + 5, w, 9, { fill: i === 0 ? C.or2 : C.f1, c: i === 0 ? C.or : C.navy, w: 1.2 }) + T(14 + w, y + 10, e[1] + ' K', { s: 9.5, c: i === 0 ? C.or : C.navy, a: 'start' }); });
    s += T(100, 100, 'more branching, lower bp (from 260 K)', { s: 9, b: 0, c: C.mut });
    return F.svg(206, 108, s, 'boiling points of the C5H12 isomers drawn to scale from 260 K: pentane 309 K, 2-methylbutane 301 K, 2,2-dimethylpropane 282.5 K');
  }
  // free radical chain
  function fRadical() {
    var R = [[18, 'initiation', 'Cl₂ → 2Cl• (light)', C.teal], [46, 'propagation', 'CH₄ + Cl• → CH₃• + HCl', C.or], [66, '', 'CH₃• + Cl₂ → CH₃Cl + Cl•', C.or], [96, 'termination', 'two radicals join', C.vio]], s = '';
    R.forEach(function (r) { if (r[1]) s += T(8, r[0], r[1], { s: 10, c: r[3], a: 'start' }); s += T(86, r[0], r[2], { s: 10, b: 0, c: C.ink, a: 'start' }); });
    s += F.curly(222, 66, 222, 46, { bow: -12, c: C.or });
    s += T(120, 112, 'Cl• made again: one photon, many molecules', { s: 9, b: 0, c: C.mut });
    return F.svg(244, 120, s, 'the free radical chain for chlorination of methane: initiation makes chlorine radicals, two propagation steps make chloromethane and regenerate the radical, and termination joins two radicals');
  }
  // Newman projections of ethane
  function fConf() {
    function newman(cx, cy, back, title, note) {
      var s = '', R = 17, L2 = 30;
      back.forEach(function (a) { var r = a * Math.PI / 180, x1 = cx + R * Math.cos(r), y1 = cy + R * Math.sin(r), x2 = cx + L2 * Math.cos(r), y2 = cy + L2 * Math.sin(r); s += F.line(x1, y1, x2, y2, { c: C.mut, w: 1.5 }) + F.lab(cx + (L2 + 7) * Math.cos(r), cy + (L2 + 7) * Math.sin(r), 'H', { s: 9.5, c: C.mut, b: 1 }); });
      s += F.circ(cx, cy, R, { fill: C.f1, c: C.navy, w: 1.5 });
      [-90, 30, 150].forEach(function (a) { var r = a * Math.PI / 180, x2 = cx + L2 * Math.cos(r), y2 = cy + L2 * Math.sin(r); s += F.line(cx, cy, x2, y2, { c: C.ink, w: 1.7 }) + F.lab(cx + (L2 + 7) * Math.cos(r), cy + (L2 + 7) * Math.sin(r), 'H', { s: 10, c: C.ink, b: 1 }); });
      return s + F.dot(cx, cy, C.ink, 2.4) + T(cx, cy + 50, title, { s: 10, c: C.or }) + T(cx, cy + 63, note, { s: 9, b: 0, c: C.mut });
    }
    return F.svg(220, 120, newman(56, 46, [-30, 90, 210], 'staggered', 'more stable') + newman(164, 46, [-68, 52, 172], 'eclipsed', '+12.5 kJ/mol'),
      'Newman projections of ethane: in the staggered form the back hydrogens sit between the front ones; in the eclipsed form they line up and the energy is 12.5 kJ per mol higher');
  }
  // energy curve of ethane, E = 6.25(1 + cos 3 theta) kJ/mol, to scale
  function fEnergy() {
    var x0 = 34, y0 = 92, sx = 170 / 360, sy = 60 / 12.5, pts = [], t, s;
    for (t = 0; t <= 360; t += 6) pts.push([x0 + t * sx, y0 - 6.25 * (1 + Math.cos(3 * t * Math.PI / 180)) * sy]);
    s = F.line(x0, y0, x0 + 176, y0, { c: C.mut, w: 1.2 }) + F.line(x0, y0, x0, 20, { c: C.mut, w: 1.2 });
    s += F.path('M' + pts.map(function (p) { return p[0].toFixed(1) + ' ' + p[1].toFixed(1); }).join(' L'), { c: C.navy, w: 2 });
    [0, 120, 240, 360].forEach(function (a) { s += F.lab(x0 + a * sx, y0 + 10, a + '°', { s: 9, c: C.mut }); });
    s += F.line(x0 - 4, y0 - 60, x0, y0 - 60, { c: C.mut, w: 1 }) + F.lab(x0 - 6, y0 - 60, '12.5', { s: 9, c: C.or, a: 'end' }) + F.lab(x0 - 6, y0, '0', { s: 9, c: C.mut, a: 'end' });
    s += T(x0 + 60 * sx, y0 + 22, 'staggered at 60°, 180°, 300°', { s: 9, b: 0, c: C.ink, a: 'start' }) + T(120, 10, 'energy (kJ/mol) against dihedral angle', { s: 9, b: 0, c: C.mut });
    return F.svg(220, 120, s, 'energy of ethane against the dihedral angle: maxima of 12.5 kJ per mol at the eclipsed angles 0, 120 and 240 degrees and minima at the staggered angles');
  }
  // cis and trans but-2-ene
  function fCisTrans() {
    function alk(cx, trans) {
      var s = F.bond(cx - 14, 52, cx + 14, 52, 2, { gap: 7 }) + F.atom(cx - 14, 52, 'C', { s: 11, r: 6 }) + F.atom(cx + 14, 52, 'C', { s: 11, r: 6 });
      s += F.bond(cx - 14, 52, cx - 30, 32, 1, { g1: 6, g2: 8 }) + F.bond(cx - 14, 52, cx - 30, 72, 1, { g1: 6, g2: 6 }) + F.bond(cx + 14, 52, cx + 30, 32, 1, { g1: 6, g2: trans ? 6 : 8 }) + F.bond(cx + 14, 52, cx + 30, 72, 1, { g1: 6, g2: trans ? 8 : 6 });
      s += T(cx - 36, 27, 'CH₃', { s: 10, c: C.or }) + H(cx - 32, 75) + (trans ? H(cx + 32, 29) + T(cx + 36, 77, 'CH₃', { s: 10, c: C.or }) : T(cx + 36, 27, 'CH₃', { s: 10, c: C.or }) + H(cx + 32, 75));
      return s;
    }
    var s = alk(56, 0) + alk(164, 1);
    s += T(56, 96, 'cis: μ = 0.33 D', { s: 9.5, c: C.navy }) + T(56, 110, 'bp 277 K', { s: 9, b: 0, c: C.mut }) + T(164, 96, 'trans: μ = 0', { s: 9.5, c: C.navy }) + T(164, 110, 'bp 274 K', { s: 9, b: 0, c: C.mut });
    return F.svg(222, 118, s, 'cis-but-2-ene has both methyl groups on the same side and a small dipole moment; trans-but-2-ene has them on opposite sides and no dipole moment');
  }
  // Markovnikov addition of HBr to propene
  function fMarkov() {
    var s = T(120, 12, 'CH₃-CH=CH₂ + H⁺', { s: 10.5 });
    s += F.arrow(104, 20, 64, 40, { c: C.ok, w: 1.5, h: 6 }) + F.arrow(136, 20, 176, 40, { c: C.mut, w: 1.2, h: 5, dash: 1 });
    s += T(60, 52, 'CH₃-C⁺H-CH₃', { s: 10.5, c: C.ok }) + T(60, 66, '2°, more stable', { s: 9, b: 0, c: C.ok }) + T(180, 52, 'CH₃CH₂C⁺H₂', { s: 10.5, c: C.mut }) + T(180, 66, '1°, less stable', { s: 9, b: 0, c: C.mut });
    s += F.arrow(60, 74, 60, 92, { c: C.or, w: 1.5, h: 6 }) + T(66, 83, '+ Br⁻', { s: 9.5, c: C.or, a: 'start' });
    s += T(60, 104, 'CH₃-CHBr-CH₃', { s: 10.5, c: C.or }) + T(180, 104, 'major: 2-bromopropane', { s: 9, b: 0, c: C.ink });
    return F.svg(240, 112, s, 'Markovnikov addition: H plus adds to the CH2 end of propene to give the more stable secondary carbocation, which takes bromide to give 2-bromopropane');
  }
  // anti-Markovnikov addition with peroxide
  function fPeroxide() {
    var s = T(110, 12, 'CH₃-CH=CH₂ + Br•', { s: 10.5 }) + T(206, 12, 'peroxide', { s: 9, b: 0, c: C.mut });
    s += F.arrow(110, 20, 110, 36, { c: C.vio, w: 1.5, h: 6 });
    s += T(110, 48, 'CH₃-C•H-CH₂Br', { s: 10.5, c: C.vio }) + T(110, 62, '2° radical, more stable', { s: 9, b: 0, c: C.vio });
    s += F.arrow(110, 70, 110, 86, { c: C.or, w: 1.5, h: 6 }) + T(116, 78, '+ HBr', { s: 9.5, c: C.or, a: 'start' });
    s += T(110, 98, 'CH₃CH₂CH₂Br + Br•', { s: 10.5, c: C.or }) + T(110, 112, '1-bromopropane (anti-Markovnikov)', { s: 9, b: 0, c: C.ink });
    return F.svg(230, 120, s, 'the peroxide effect: a bromine radical adds to the CH2 end of propene to give the more stable secondary radical, which takes H from HBr to give 1-bromopropane');
  }
  // ozonolysis of 2-methylpropene
  function fOzone() {
    var s = F.bond(70, 40, 100, 40, 2, { gap: 7 }) + F.atom(70, 40, 'C', { s: 11, r: 6 }) + F.atom(100, 40, 'C', { s: 11, r: 6 });
    s += F.bond(70, 40, 52, 24, 1, { g1: 6, g2: 4 }) + F.bond(70, 40, 52, 56, 1, { g1: 6, g2: 4 }) + T(48, 22, 'CH₃', { s: 10, a: 'end' }) + T(48, 58, 'CH₃', { s: 10, a: 'end' });
    s += F.bond(100, 40, 116, 26, 1, { g1: 6, g2: 6 }) + F.bond(100, 40, 116, 54, 1, { g1: 6, g2: 6 }) + H(119, 24) + H(119, 56);
    s += F.line(85, 18, 85, 62, { c: C.bad, w: 1.6, dash: 1 });
    s += F.arrow(85, 68, 85, 84, { c: C.navy, w: 1.4, h: 6 }) + T(92, 76, 'O₃, then Zn + H₂O', { s: 9, b: 0, c: C.mut, a: 'start' });
    s += T(90, 96, '(CH₃)₂C=O  +  O=CH₂', { s: 10.5, c: C.or }) + T(90, 110, 'propanone + methanal', { s: 9, b: 0, c: C.mut });
    return F.svg(200, 118, s, 'ozonolysis cuts the double bond of 2-methylpropene: each end becomes a C=O group, giving propanone and methanal');
  }
  // s-character and acidity
  function fAcid() {
    var d = [['HC≡CH', 'sp', 50], ['CH₂=CH₂', 'sp²', 33], ['CH₃-CH₃', 'sp³', 25]], s = '';
    d.forEach(function (e, i) { var y = 18 + i * 26, w = e[2] * 1.9; s += T(56, y, e[0], { s: 10, a: 'end' }) + F.rect(62, y - 6, w, 12, { fill: i === 0 ? C.or2 : C.f1, c: i === 0 ? C.or : C.navy, w: 1.2 }) + T(66 + w, y, e[1] + ', ' + e[2] + '% s', { s: 9.5, b: 0, c: C.ink, a: 'start' }); });
    s += T(110, 98, 'more s-character, more acidic C-H', { s: 9.5, b: 0, c: C.mut });
    return F.svg(220, 106, s, 'bars of s-character: 50 percent for the sp carbon of ethyne, 33 for sp2 ethene and 25 for sp3 ethane; the more s-character, the more acidic the C-H bond');
  }
  // Kekule structures and the hybrid
  function fBenzene() {
    var s = F.ring(34, 46, 22, { dbl: [0, 2, 4] }) + F.arrow(64, 46, 86, 46, { c: C.navy, w: 1.4, h: 6, both: 1 }) + F.ring(116, 46, 22, { dbl: [1, 3, 5] });
    s += T(160, 46, '=', { s: 14, c: C.mut }) + F.ring(200, 46, 22, { arom: 1 });
    s += T(75, 86, 'Kekulé structures', { s: 9.5, b: 0, c: C.mut }) + T(200, 86, 'hybrid', { s: 9.5, c: C.or }) + T(118, 102, 'all six C-C bonds 139 pm', { s: 9.5, b: 0, c: C.ink });
    return F.svg(232, 110, s, 'benzene is a resonance hybrid of two Kekule structures, drawn as a hexagon with a circle; all six carbon-carbon bonds are 139 pm');
  }
  // Huckel examples
  function fHuckel() {
    var s = ngon(38, 44, 22, 4, [0, 2]) + F.ring(116, 44, 22, { dbl: [0, 2, 4] }) + ngon(196, 44, 24, 8, [0, 2, 4, 6]);
    s += T(38, 82, '4 π', { s: 10, c: C.bad }) + T(38, 96, 'antiaromatic', { s: 9, b: 0, c: C.mut }) + T(116, 82, '6 π', { s: 10, c: C.ok }) + T(116, 96, 'aromatic', { s: 9, b: 0, c: C.ok }) + T(196, 82, '8 π, tub', { s: 10, c: C.amber }) + T(196, 96, 'non-aromatic', { s: 9, b: 0, c: C.mut });
    s += T(116, 112, '4n + 2 rule: n = 1 gives 6', { s: 9.5, b: 0, c: C.ink });
    return F.svg(230, 118, s, 'Huckel rule: cyclobutadiene with 4 pi electrons is antiaromatic, benzene with 6 is aromatic, and tub-shaped cyclooctatetraene with 8 is non-aromatic');
  }
  // the three steps of electrophilic substitution
  function fEAS() {
    var s = F.ring(28, 56, 17, { arom: 1 }) + T(62, 56, '+ E⁺', { s: 11, c: C.or });
    s += F.arrow(78, 56, 98, 56, { c: C.navy, w: 1.4, h: 6 }) + T(88, 44, 'slow', { s: 8.5, b: 0, c: C.mut });
    var cx = 132, cy = 60, r = 17;
    s += F.ring(cx, cy, r, {}) + F.line(cx, cy - r, cx - 9, cy - r - 13, { c: C.ink, w: 1.5 }) + F.line(cx, cy - r, cx + 9, cy - r - 13, { c: C.ink, w: 1.5 }) + T(cx - 12, cy - r - 18, 'H', { s: 10, c: C.ink }) + T(cx + 12, cy - r - 18, 'E', { s: 10, c: C.or });
    s += F.path('M' + (cx + 4.5) + ' ' + (cy - 7.8) + ' A9 9 0 1 1 ' + (cx - 4.5) + ' ' + (cy - 7.8), { c: C.ink, w: 1.3 }) + T(cx, cy + 1, '+', { s: 11, c: C.or });
    s += F.arrow(160, 56, 180, 56, { c: C.navy, w: 1.4, h: 6 }) + T(170, 44, '− H⁺', { s: 8.5, b: 0, c: C.mut });
    s += F.ring(214, 64, 17, { arom: 1, subs: { 0: 'E' }, len: 15 });
    s += T(132, 100, 'arenium ion', { s: 9.5, b: 0, c: C.mut }) + T(28, 100, 'benzene', { s: 9.5, b: 0, c: C.mut }) + T(214, 100, 'product', { s: 9.5, b: 0, c: C.mut });
    return F.svg(244, 108, s, 'electrophilic substitution in three steps: the electrophile attacks benzene to give the arenium ion, whose ring carbon carries H and E, and loss of H plus restores the aromatic ring');
  }
  // directing groups
  function fDirect() {
    function pos(cx, cy, r, ks, col) { var s = ''; ks.forEach(function (k) { var a = -Math.PI / 2 + k * Math.PI / 3; s += F.dot(cx + r * 1.5 * Math.cos(a), cy + r * 1.5 * Math.sin(a), col, 4); }); return s; }
    var s = F.ring(56, 60, 20, { arom: 1, subs: { 0: 'CH₃' }, len: 16 }) + pos(56, 60, 20, [1, 3, 5], C.ok);
    s += F.ring(168, 60, 20, { arom: 1, subs: { 0: 'NO₂' }, len: 16 }) + pos(168, 60, 20, [2, 4], C.bad);
    s += T(56, 104, 'ortho, para; faster', { s: 9.5, c: C.ok }) + T(168, 104, 'meta; slower', { s: 9.5, c: C.bad });
    return F.svg(224, 112, s, 'a methyl group sends the electrophile to the ortho and para positions and speeds the reaction; a nitro group sends it to the meta positions and slows it');
  }
  // benzo[a]pyrene: five fused rings
  function fPAH() {
    var r = 13, k = Math.sqrt(3) * r, ox = 44, oy = 64, cen = [[0, 0], [k, 0], [k / 2, -1.5 * r], [k / 2, 1.5 * r], [0, -3 * r]], s = '';
    cen.forEach(function (c) { s += F.ring(ox + c[0], oy + c[1], r, { arom: 1 }); });
    s += T(150, 44, 'benzo[a]pyrene', { s: 10.5, c: C.bad }) + T(150, 60, 'five fused rings', { s: 9, b: 0, c: C.mut }) + T(150, 76, 'tobacco smoke, soot', { s: 9, b: 0, c: C.mut });
    return F.svg(214, 104, s, 'benzo[a]pyrene, a carcinogenic hydrocarbon with five fused benzene rings, formed when tobacco, coal or petroleum burns incompletely');
  }
  // hub: the bond decides the reaction
  function fHub() {
    var col = [[30, 1, 'sp³', 'alkane', 'substitution'], [85, 2, 'sp²', 'alkene', 'addition'], [140, 3, 'sp', 'alkyne', 'addition']], s = '';
    col.forEach(function (c) { s += F.bond(c[0] - 14, 50, c[0] + 14, 50, c[1], { gap: 7 }) + F.atom(c[0] - 14, 50, 'C', { s: 12, r: 6.5 }) + F.atom(c[0] + 14, 50, 'C', { s: 12, r: 6.5 }) + T(c[0], 26, c[2], { s: 10, c: C.or }) + T(c[0], 80, c[3], { s: 10 }) + T(c[0], 96, c[4], { s: 9, b: 0, c: C.ink }); });
    s += F.ring(196, 50, 16, { arom: 1 }) + T(196, 26, 'sp², 6π', { s: 10, c: C.or }) + T(196, 80, 'arene', { s: 10 }) + T(196, 96, 'substitution', { s: 9, b: 0, c: C.ink });
    return F.svg(230, 106, s, 'the kind of carbon-carbon bond decides the typical reaction: alkanes substitute, alkenes and alkynes add, and benzene substitutes to keep its aromatic ring');
  }
  // a reaction tile for the types row
  function fRx(t, sub, label) { return F.svg(210, 56, T(105, 20, t, { s: 10.5 }) + T(105, 42, sub, { s: 9.5, b: 0, c: C.mut }), label); }

  window.SX = {
    studio: 'chemistry11', id: 'ch9',

    sheet: {
      title: 'Hydrocarbons',
      sub: 'Alkanes, alkenes, alkynes and benzene: structure, isomerism, preparation, the key reactions and their mechanisms, on one page.',
      parts: [
        { name: 'Alkanes', panels: [
          { name: 'Classification and isomers', fig: fBp(), f: ['Alkanes $C_nH_{2n+2}$, alkenes $C_nH_{2n}$, alkynes $C_nH_{2n-2}$'],
            pts: ['Saturated (alkanes), unsaturated (alkenes, alkynes) and aromatic (benzene ring)', 'Chain isomers: C₄H₁₀ 2, C₅H₁₂ 3, C₆H₁₄ 5', '1°, 2°, 3°, 4° carbon: joined to 1, 2, 3 or 4 other carbons', 'Non-polar, insoluble in water; bp rises with size, falls with branching'] },
          { name: 'Free radical halogenation', fig: fRadical(), f: ['Halogens: F₂ > Cl₂ > Br₂ > I₂; ease of H removal: 3° > 2° > 1°'],
            pts: ['Initiation, propagation (a chain), termination', 'Ethane as a by-product shows CH₃• radicals were present', 'Higher alkanes give a mixture of monohalo products', 'Iodination is reversible: needs HIO₃ or HNO₃'] },
          { name: 'Combustion, pyrolysis, preparation', f: ['CₙH₂ₙ₊₂ + ((3n + 1)/2) O₂ → nCO₂ + (n + 1)H₂O', 'CH₄ + 2O₂ → CO₂ + 2H₂O, $\\Delta_c H = -890$ kJ mol⁻¹'],
            pts: ['Pyrolysis (cracking) at 773 K: C₆H₁₄ → C₆H₁₂ + H₂, or C₄H₈ + C₂H₆, or C₃H₆ + C₂H₄ + CH₄', 'Preparation (NCERT text; JEE): H₂ on alkenes with Pt, Pd or Ni; Wurtz 2CH₃Br + 2Na → C₂H₆ + 2NaBr (dry ether); soda lime CH₃COONa + NaOH → CH₄ + Na₂CO₃'] },
          { name: 'Conformations of ethane', fig: fConf(), f: ['Eclipsed $-$ staggered $= 12.5$ kJ mol⁻¹'],
            pts: ['Rotation about C-C gives conformations: sawhorse and Newman projections', 'Staggered (dihedral 60°): least torsional strain, most stable', 'Eclipsed (0°): most strain; all others are skew', 'The barrier is small, so conformers cannot be isolated at room temperature'] }
        ] },
        { name: 'Alkenes and alkynes', panels: [
          { name: 'Ethene and geometrical isomerism', fig: fCisTrans(),
            pts: ['sp², planar, 120°; one σ and one π bond; C=C 134 pm', 'The π bond stops rotation, so cis and trans forms exist', 'Needs two different groups on each C: none for propene or but-1-ene', 'Cis is more polar and boils higher; trans packs better and melts higher'] },
          { name: 'Preparing alkenes', f: ['RC≡CR + H₂ (Lindlar) → cis-RCH=CHR; Na in liquid NH₃ → trans'],
            pts: ['Alcoholic KOH: CH₃CH₂Br → CH₂=CH₂ + KBr + H₂O', 'Zinc on a vicinal dihalide: CH₂BrCH₂Br + Zn → CH₂=CH₂ + ZnBr₂', 'Conc. H₂SO₄ at 443 K: CH₃CH₂OH → CH₂=CH₂ + H₂O'] },
          { name: 'Addition: Markovnikov and peroxide', fig: fMarkov(), f: ['CH₃CH=CH₂ + HBr → CH₃CHBrCH₃', 'With peroxide: CH₃CH=CH₂ + HBr → CH₃CH₂CH₂Br'],
            pts: ['H⁺ adds first to give the more stable carbocation, then X⁻', 'Peroxide (Kharasch) effect: HBr only, by free radicals', 'Also adds H₂ (Ni, Pt, Pd), Br₂ in CCl₄ (colour goes), H₂O (acid)', 'Reactivity: HI > HBr > HCl'] },
          { name: 'Oxidation and ozonolysis', fig: fOzone(),
            pts: ['Baeyer’s reagent (cold, dilute, alkaline KMnO₄): CH₂=CH₂ → HOCH₂CH₂OH, pink colour goes', 'Acidified KMnO₄: (CH₃)₂C=CH₂ → (CH₃)₂CO + CO₂ + H₂O; CH₃CH=CHCH₃ → 2CH₃COOH', 'Ozonolysis cuts the C=C; each end becomes C=O', 'Polymerisation: n CH₂=CH₂ → polythene'] },
          { name: 'Alkynes', fig: fAcid(), f: ['CaC₂ + 2H₂O → Ca(OH)₂ + HC≡CH', 'HC≡CH + H₂O → CH₃CHO (Hg²⁺, dilute H₂SO₄, 333 K)'],
            pts: ['sp, linear; one σ and two π bonds; C≡C 120 pm', 'Terminal H is acidic: HC≡CH + Na → HC≡C⁻Na⁺ + ½H₂', 'Adds two molecules: CH₃C≡CH + 2HBr → CH₃CBr₂CH₃', 'Propyne + water gives propanone; 3HC≡CH → C₆H₆ (red-hot iron tube, 873 K)'] }
        ] },
        { name: 'Aromatic hydrocarbons', panels: [
          { name: 'Benzene', fig: fBenzene(),
            pts: ['Six sp² carbons in a flat ring; six delocalised π electrons', 'Resonance hybrid of two Kekulé structures: all C-C 139 pm', 'Prefers substitution; adds H₂ (Ni, heat, pressure) or Cl₂ in UV light at 500 K (BHC)', 'Names: methylbenzene (toluene), 1,2-dimethylbenzene (o-xylene)'] },
          { name: 'Aromaticity (Hückel rule)', fig: fHuckel(), f: ['π electrons $= 4n + 2$, $n = 0, 1, 2, \\ldots$'],
            pts: ['Planar ring, every ring atom in the conjugation, (4n + 2) π electrons', '2, 6, 10 π electrons: aromatic', 'Cyclooctatetraene (8π, tub-shaped) is not aromatic', 'Antiaromatic (planar, 4n π) is enrichment for JEE'] },
          { name: 'Electrophilic substitution', fig: fEAS(), f: ['HNO₃ + 2H₂SO₄ → NO₂⁺ + H₃O⁺ + 2HSO₄⁻'],
            pts: ['Make E⁺; E⁺ attacks to give the arenium ion (slow); lose H⁺ to restore the ring', 'E⁺: NO₂⁺ (nitration), SO₃ (sulphonation), Cl⁺ with anhydrous AlCl₃, R⁺ and RCO⁺ (Friedel-Crafts)', 'C₆H₆ + CH₃COCl → C₆H₅COCH₃ + HCl (anhydrous AlCl₃)'] },
          { name: 'Directive influence', fig: fDirect(),
            pts: ['Ortho/para and activating: -OH, -NH₂, -OCH₃, -CH₃', 'Meta and deactivating: -NO₂, -CN, -CHO, -COOH, -SO₃H', 'Halogens: deactivating but ortho/para directing (−I beats +R)', 'Toluene gives 2- and 4-nitrotoluene; nitrobenzene gives 1,3-dinitrobenzene'] },
          { name: 'Carcinogenicity and toxicity', fig: fPAH(),
            pts: ['Benzene and hydrocarbons with more than two fused benzene rings are toxic and carcinogenic', 'They form when tobacco, coal or petroleum burns incompletely', 'Examples: 3,4-benzpyrene (benzo[a]pyrene), 1,2-benzanthracene'] }
        ] }
      ],
      boxes: [
        { kind: 'trick', title: 'Quick tricks', items: ['Monohalo products $=$ number of kinds of H', 'Markovnikov: "the rich get richer" (H goes to the carbon with more H)', 'Lone pair next to the ring: ortho/para; δ+ atom next to the ring: meta'] },
        { kind: 'mistake', title: 'Common mistakes', items: ['Using the peroxide effect with HCl or HI', 'Giving cis and trans forms to propene or but-1-ene', 'Calling halogens meta directors', 'Drawing the arenium ion as aromatic', 'Saying all alkynes are acidic (only terminal ones are)'] },
        { kind: 'key', title: 'Values to know', items: ['12.5 kJ mol⁻¹: rotation barrier of ethane', 'C-C 154, C=C 134, C≡C 120, benzene 139 pm', 'Combustion needs (3n + 1)/2 mol O₂ per mol of CₙH₂ₙ₊₂'] },
        { kind: 'tip', title: 'Exam focus', items: ['CBSE: radical mechanism, conformations, Markovnikov and peroxide mechanisms, ozonolysis, electrophilic substitution and directing groups', 'JEE Main and NEET: monohalo products, alkene stability, addition and ozonolysis products, aromaticity, directive influence'] }
      ]
    },

    tips: {
      title: 'Hydrocarbons',
      tagline: 'The kind of carbon-carbon bond tells you the reaction; the most stable intermediate tells you the product.',
      about: { text: 'Hydrocarbons contain only carbon and hydrogen. <b>Alkanes</b> (single bonds) react with halogens by free radical substitution. <b>Alkenes</b> and <b>alkynes</b> have π electrons, so they add electrophiles; the product follows the <b>most stable intermediate</b>. <b>Benzene</b> is aromatic: it keeps its six delocalised π electrons by <b>electrophilic substitution</b>, and a group already on the ring decides where the next group goes.', fig: fHub() },
      example: { text: 'HBr adds to propene in two ways. Without peroxide, H⁺ adds to the CH₂ end and gives the 2° carbocation CH₃C⁺HCH₃, so the product is 2-bromopropane (Markovnikov). With benzoyl peroxide, Br• adds first to the CH₂ end and gives the 2° radical CH₃C•HCH₂Br, which takes H from HBr: 1-bromopropane. In both cases the more stable intermediate wins.', fig: fPeroxide() },
      remember: ['Alkanes substitute, alkenes and alkynes add, benzene substitutes', 'Staggered ethane is more stable than eclipsed by 12.5 kJ mol⁻¹', 'Only HBr shows the peroxide effect', 'Only terminal alkynes have an acidic H'],
      tips: [
        { icon: 'search', col: 'navy', title: 'Count the kinds of hydrogen', how: 'Each set of equivalent H atoms gives one monohalo product. Use symmetry to group them.', fig: fRadical(),
          ex: ['Propane: two kinds (CH₃ and CH₂), so 1-chloro- and 2-chloropropane', '2-methylbutane: four kinds, so four monochloro isomers; neopentane: one'] },
        { icon: 'flame', col: 'or', title: 'Oxygen for combustion', how: 'For CₙH₂ₙ₊₂, oxygen needed $= \\dfrac{3n + 1}{2}$ mol per mol. Double the equation if this is a fraction.', fig: fBp(),
          ex: ['C₅H₁₂ + 8O₂ → 5CO₂ + 6H₂O', 'C₈H₁₈: 12.5 mol, so 2C₈H₁₈ + 25O₂ → 16CO₂ + 18H₂O'] },
        { icon: 'loop', col: 'teal', title: 'Staggered relaxes, eclipsed strains', how: 'In a Newman projection, bonds of the back carbon between those of the front one mean staggered and low energy. Lined up means eclipsed.', fig: fEnergy(),
          ex: ['Energy maxima every 120°; the barrier is 12.5 kJ mol⁻¹', 'Conformers interconvert fast: they are not separable isomers'] },
        { icon: 'swap', col: 'vio', title: 'Cis-trans test', how: 'Look at each carbon of the C=C. If either carries two identical groups, there is no geometrical isomerism.', fig: fCisTrans(),
          ex: ['But-2-ene and 1,2-dichloroethene: cis and trans exist', 'Propene, but-1-ene, 2-methylpropene: no cis-trans'] },
        { icon: 'target', col: 'ok', title: 'Markovnikov from the carbocation', how: 'Put H⁺ on the doubly bonded carbon that gives the more stable carbocation. The negative part then goes to the charged carbon.', fig: fMarkov(),
          ex: ['CH₃CH=CH₂ + HCl → CH₃CHClCH₃', '(CH₃)₂C=CH₂ + HBr → (CH₃)₃CBr (via the 3° carbocation)'] },
        { icon: 'split', col: 'amber', title: 'Ozonolysis backwards', how: 'Write the two carbonyl compounds with their C=O carbons facing each other, remove both O and join the carbons with a double bond.', fig: fOzone(),
          ex: ['CH₃CHO + HCHO → propene', '2CH₃CHO → but-2-ene; (CH₃)₂CO + HCHO → 2-methylpropene'] },
        { icon: 'drop', col: 'navy', title: 'Alkyne + water: aldehyde only from ethyne', how: 'With Hg²⁺ and dilute H₂SO₄ the enol formed first changes to a carbonyl compound. Water adds by Markovnikov’s rule.', fig: fAcid(),
          ex: ['HC≡CH + H₂O → CH₃CHO (ethanal)', 'CH₃C≡CH + H₂O → CH₃COCH₃ (propanone)'] },
        { icon: 'ring', col: 'or', title: 'Hückel in three checks', how: 'Is the ring flat? Is every ring atom in the conjugation? Is the π count 2, 6, 10 …? All three yes: aromatic.', fig: fHuckel(),
          ex: ['Benzene: 6π, planar: aromatic', 'Cyclooctatetraene: 8π and tub-shaped: not aromatic'] },
        { icon: 'compass', col: 'teal', title: 'Read the atom next to the ring', how: 'A lone pair on that atom (or an alkyl group) directs ortho and para. A δ+ atom or a multiple bond to O or N directs meta. Halogens: ortho/para but slower.', fig: fDirect(),
          ex: ['Nitration of toluene: 2- and 4-nitrotoluene', 'Nitration of nitrobenzene: 1,3-dinitrobenzene'] }
      ],
      types: { title: 'The typical reaction of each family', items: [
        { name: 'Alkane', note: 'free radical substitution', fig: fRx('CH₄ + Cl₂ → CH₃Cl + HCl', 'in light (hν)', 'methane and chlorine give chloromethane in light') },
        { name: 'Alkene', note: 'electrophilic addition', fig: fRx('CH₂=CH₂ + Br₂ → BrCH₂CH₂Br', 'Br₂ in CCl₄ decolourised', 'ethene adds bromine to give 1,2-dibromoethane') },
        { name: 'Alkyne', note: 'addition; acidic terminal H', fig: fRx('HC≡CH + 2H₂ → CH₃CH₃', 'Pt, Pd or Ni', 'ethyne adds two molecules of hydrogen to give ethane') },
        { name: 'Benzene', note: 'electrophilic substitution', fig: fRx('C₆H₆ + HNO₃ → C₆H₅NO₂ + H₂O', 'conc. H₂SO₄, 323 to 333 K', 'benzene is nitrated to nitrobenzene') }
      ] },
      checklist: ['Can you write the free radical mechanism of chlorination of methane?', 'Can you draw staggered and eclipsed ethane and explain which is more stable?', 'Can you decide whether an alkene shows cis-trans isomerism?', 'Can you give the Markovnikov and peroxide products with mechanisms?', 'Can you find an alkene from its ozonolysis products?', 'Can you write the reactions of ethyne, including its acidity and hydration?', 'Can you apply the Hückel rule?', 'Can you write the three-step mechanism of nitration and predict the directing effect of a group?'],
      motto: 'The more stable intermediate decides the product.'
    },

    map: {
      title: 'Hydrocarbons',
      theme: 'The bond type decides the reaction',
      big: 'Alkanes have only σ bonds and react by free radical substitution. Alkenes and alkynes have π electrons that pull in electrophiles, so they add; the product is set by the more stable carbocation or radical. Benzene has six delocalised π electrons and is aromatic, so it substitutes to keep that stability, with the group already on the ring choosing the position.',
      hub: { name: 'Type of C-C bond', fig: fHub(), f: ['Single: substitution', 'Double, triple: addition', 'Aromatic: substitution'] },
      nodes: [
        { name: 'Alkanes', fig: fRadical(), key: 'free radical chain', note: 'Halogenation, combustion, pyrolysis.' },
        { name: 'Conformations', fig: fConf(), key: '12.5 kJ mol⁻¹ barrier', note: 'Staggered is more stable than eclipsed.' },
        { name: 'Alkenes', fig: fCisTrans(), key: 'σ + π, no rotation', note: 'Cis and trans isomers.' },
        { name: 'Electrophilic addition', fig: fMarkov(), key: 'stable carbocation', note: 'Markovnikov; peroxide effect for HBr.' },
        { name: 'Oxidation and ozonolysis', fig: fOzone(), key: 'C=C cut to two C=O', note: 'Locates the double bond.' },
        { name: 'Alkynes', fig: fAcid(), key: 'sp, 50% s', note: 'Acidic terminal H; add two molecules.' },
        { name: 'Benzene and aromaticity', fig: fBenzene(), key: '4n + 2 π electrons', note: 'Resonance hybrid, all bonds 139 pm.' },
        { name: 'Electrophilic substitution', fig: fEAS(), key: 'E⁺, arenium ion, lose H⁺', note: 'Groups direct ortho/para or meta.' }
      ],
      links: [[0, 1, 'rotation about C-C gives'], [2, 3, 'π electrons undergo'], [2, 4, 'are cut by O₃ or KMnO₄ in'], [5, 3, 'also undergo, twice,'], [6, 7, 'keeps its sextet by'], [0, 2, 'cracking or elimination gives']],
      flow: { title: 'Predicting an addition product', steps: ['Find the multiple bond and the reagent', 'Ionic (HX, H₂O) or radical (HBr with peroxide)?', 'Add the first species to give the more stable intermediate', 'Add the second part to the charged or radical carbon', 'Check: a symmetrical alkene gives one product either way'] },
      numbers: [['12.5', 'kJ mol⁻¹, ethane barrier'], ['139 pm', 'every C-C in benzene'], ['50%', 's-character of an sp carbon'], ['4n + 2', 'π electrons for aromaticity'], ['8', 'mol O₂ to burn 1 mol C₅H₁₂'], ['873 K', 'ethyne to benzene in an iron tube']],
      connect: { before: ['Chapter 8: hybridisation, fission, electronic effects', 'Chapter 4: σ and π bonds, hybridisation'], after: ['Class 12: haloalkanes and haloarenes', 'Class 12: alcohols, phenols, aldehydes and amines'] }
    }
  };
})();
