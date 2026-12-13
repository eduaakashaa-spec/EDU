/* Chemistry Studio (TN Class 12), Unit 2 p-Block Elements I: Infographic
   (drawn by static/js/studio_extras.js with the figure kit static/js/studio_figs.js; shapes in tools/studio_extras/check.js).
   Scope: the Tamil Nadu State Board +2 Chemistry textbook, Volume 1, Unit 2 (groups 13 and 14), as on the lesson page static/js/tnchemistry12_u2.js.
   Agrees with tnchemistry12_sheet_u2.js and tnchemistry12_tips_u2.js. Every figure is a function. Flat fills only. */
(function () {
  var F = window.SX_FIG, C = F.C;
  function T(x, y, t, o) { return F.lab(x, y, t, Object.assign({ s: 11, c: C.navy, b: 1 }, o || {})); }
  function A(x, y, t, o) { return F.atom(x, y, t, o); }

  // ---- figures (each a function: call it where it is shown)
  function figGroups() {
    var g13 = [['B', C.ok2], ['Al', C.or2], ['Ga', C.or2], ['In', C.or2], ['Tl', C.or2]], g14 = [['C', C.f1], ['Si', C.ok2], ['Ge', C.ok2], ['Sn', C.or2], ['Pb', C.or2]], s = '', k;
    s += T(40, 10, '13', { s: 10.5 }) + T(92, 10, '14', { s: 10.5 });
    for (k = 0; k < 5; k++) {
      s += F.rect(20, 20 + k * 25, 40, 21, { fill: g13[k][1], c: C.navy, w: 1.3, r: 3 }) + T(40, 30.5 + k * 25, g13[k][0], { s: 12 });
      s += F.rect(72, 20 + k * 25, 40, 21, { fill: g14[k][1], c: C.navy, w: 1.3, r: 3 }) + T(92, 30.5 + k * 25, g14[k][0], { s: 12 });
    }
    s += F.arrow(126, 22, 126, 140, { c: C.or, w: 1.6, h: 6 });
    s += F.rect(138, 20, 12, 10, { fill: C.f1, c: C.navy, w: 1 }) + T(155, 25, 'non-metal', { a: 'start', s: 10, b: 0, c: C.ink }) +
      F.rect(138, 36, 12, 10, { fill: C.ok2, c: C.navy, w: 1 }) + T(155, 41, 'metalloid', { a: 'start', s: 10, b: 0, c: C.ink }) +
      F.rect(138, 52, 12, 10, { fill: C.or2, c: C.navy, w: 1 }) + T(155, 57, 'metal', { a: 'start', s: 10, b: 0, c: C.ink });
    s += T(136, 86, 'down the group:', { a: 'start', s: 10, c: C.or }) + T(136, 100, 'more metallic;', { a: 'start', s: 10, b: 0, c: C.ink }) +
      T(136, 114, '+1 and +2 more', { a: 'start', s: 10, b: 0, c: C.ink }) + T(136, 128, 'stable (inert pair)', { a: 'start', s: 10, b: 0, c: C.ink });
    return F.svg(240, 150, s, 'groups 13 and 14: boron, silicon and germanium are metalloids, carbon a non-metal, the rest metals; down each group metallic character and the stability of the lower oxidation state increase');
  }
  function figBead() {
    var s = F.line(14, 26, 92, 56, { c: C.mut, w: 2 }) + F.circ(100, 60, 9, { fill: C.blue, c: C.navy, w: 1.4 });
    s += F.path('M88 108 C84 96 92 88 96 78 C98 88 112 94 108 108 Z', { fill: C.or2, c: C.or, w: 1.4 });
    s += T(38, 46, 'Pt loop', { s: 9.5, b: 0, c: C.mut }) + T(116, 60, 'blue bead', { a: 'start', s: 10, c: C.blue });
    s += T(126, 84, 'CoO + B₂O₃', { a: 'start', s: 9.5, b: 0, c: C.ink }) + T(126, 97, '→ Co(BO₂)₂', { a: 'start', s: 9.5, b: 0, c: C.ink });
    s += T(14, 10, 'heated borax gives B₂O₃ + NaBO₂', { a: 'start', s: 9.5, b: 0, c: C.navy });
    return F.svg(200, 116, s, 'borax bead test: borax fused on a platinum loop gives a glassy bead of B2O3 and NaBO2; with a cobalt salt the bead is blue, Co(BO2)2');
  }
  function figBoric() {
    var B = [80, 62], O = [[80, 28], [50.6, 79], [109.4, 79]], H = [[104, 16], [26, 64], [124, 104]], s = '', k;
    for (k = 0; k < 3; k++) s += F.bond(B[0], B[1], O[k][0], O[k][1], 1, { gap: 9 }) + F.bond(O[k][0], O[k][1], H[k][0], H[k][1], 1, { gap: 8 });
    for (k = 0; k < 3; k++) s += A(O[k][0], O[k][1], 'O', { c: C.bad }) + A(H[k][0], H[k][1], 'H', { c: C.ink, s: 11 });
    s += A(B[0], B[1], 'B', { c: C.navy });
    s += T(146, 30, 'planar,', { a: 'start', s: 10, b: 0, c: C.ink }) + T(146, 44, 'sp² boron', { a: 'start', s: 10, b: 0, c: C.ink }) +
      T(146, 64, 'accepts OH⁻:', { a: 'start', s: 10, c: C.or }) + T(146, 78, 'Lewis acid', { a: 'start', s: 10, c: C.or });
    return F.svg(220, 116, s, 'boric acid B(OH)3: a planar molecule with boron bonded to three OH groups; boron has only six electrons and accepts a hydroxide ion');
  }
  function figB2H6() {
    var B1 = [62, 60], B2 = [138, 60], s = '';
    [[30, 32], [30, 88]].forEach(function (h) { s += F.bond(B1[0], B1[1], h[0], h[1], 1, { gap: 9 }) + A(h[0], h[1], 'H', { c: C.ink, s: 11 }); });
    [[170, 32], [170, 88]].forEach(function (h) { s += F.bond(B2[0], B2[1], h[0], h[1], 1, { gap: 9 }) + A(h[0], h[1], 'H', { c: C.ink, s: 11 }); });
    s += F.path('M70 54 Q100 18 130 54', { c: C.or, w: 1.8 }) + F.path('M70 66 Q100 102 130 66', { c: C.or, w: 1.8 });
    s += A(100, 36, 'H', { c: C.or, s: 11 }) + A(100, 84, 'H', { c: C.or, s: 11 }) + A(B1[0], B1[1], 'B') + A(B2[0], B2[1], 'B');
    s += T(100, 8, '3c-2e bridge', { s: 10, c: C.or }) + T(100, 112, '3c-2e bridge', { s: 10, c: C.or }) + T(30, 112, '2c-2e', { s: 9.5, b: 0, c: C.ink });
    return F.svg(200, 120, s, 'diborane: four terminal B-H bonds are ordinary two-centre bonds; the two bridging hydrogen atoms make three-centre two-electron banana bonds');
  }
  function figAdduct() {
    var B = [62, 58], N = [132, 58], s = '';
    [[32, 30], [32, 86], [62, 96]].forEach(function (p) { s += F.bond(B[0], B[1], p[0], p[1], 1, { gap: 9 }) + A(p[0], p[1], 'F', { c: C.ok, s: 12 }); });
    [[162, 30], [162, 86], [132, 96]].forEach(function (p) { s += F.bond(N[0], N[1], p[0], p[1], 1, { gap: 9 }) + A(p[0], p[1], 'H', { c: C.ink, s: 11 }); });
    s += F.arrow(122, 58, 72, 58, { c: C.or, w: 1.8, h: 7 }) + A(B[0], B[1], 'B') + A(N[0], N[1], 'N');
    s += T(97, 46, 'lone pair', { s: 9.5, c: C.or }) + T(62, 12, 'acceptor', { s: 10 }) + T(132, 12, 'donor', { s: 10 });
    return F.svg(200, 108, s, 'BF3 accepts the lone pair of ammonia: the coordinate bond points from nitrogen to boron, F3B<-NH3');
  }
  function figGraphite() {
    var s = '', k;
    for (k = 0; k < 4; k++) s += F.ring(34 + k * 22.5, 30, 13, { fill: C.f1 });
    for (k = 0; k < 4; k++) s += F.ring(45 + k * 22.5, 86, 13, { fill: C.f1 });
    [44, 80, 116].forEach(function (x) { s += F.line(x, 46, x, 70, { c: C.mut, w: 1, dash: 1 }); });
    s += T(150, 30, 'sp² layer', { a: 'start', s: 10, c: C.navy }) + T(160, 86, 'sp² layer', { a: 'start', s: 10, c: C.navy }) + T(128, 58, 'weak forces', { a: 'start', s: 9.5, b: 0, c: C.mut });
    return F.svg(220, 108, s, 'graphite: flat layers of hexagonal rings of sp2 carbon held together by weak forces, so the layers slide and graphite is soft');
  }
  function figSilicone() {
    var s = '', xs = [30, 74, 118, 162], k;
    for (k = 0; k < 4; k++) {
      var x = xs[k], el = k % 2 ? 'Si' : 'O';
      if (k < 3) s += F.bond(x, 50, xs[k + 1], 50, 1, { gap: 10 });
      if (el === 'Si') s += F.bond(x, 50, x, 22, 1, { g1: 10, g2: 7 }) + F.bond(x, 50, x, 78, 1, { g1: 10, g2: 7 }) + T(x, 15, 'CH₃', { s: 10, c: C.ink }) + T(x, 86, 'CH₃', { s: 10, c: C.ink });
    }
    s += F.line(8, 50, 20, 50, { c: C.ink, w: 1.6 }) + F.line(172, 50, 186, 50, { c: C.ink, w: 1.6 }) +
      F.path('M54 24 L50 24 L50 76 L54 76', { c: C.mut, w: 1.4 }) + F.path('M136 24 L140 24 L140 76 L136 76', { c: C.mut, w: 1.4 });
    for (k = 0; k < 4; k++) s += A(xs[k], 50, k % 2 ? 'Si' : 'O', { c: k % 2 ? C.navy : C.bad, r: 10 });
    s += T(146, 82, 'n', { s: 11, it: 1, c: C.mut });
    return F.svg(210, 96, s, 'a silicone chain: silicon atoms carrying two methyl groups joined through oxygen atoms, -O-Si(CH3)2-O-');
  }
  function figPyro() {
    var s = F.poly([[24, 92], [84, 92], [54, 40]], { fill: C.f1 }) + F.poly([[84, 92], [144, 92], [114, 40]], { fill: C.f1 });
    [[24, 92], [54, 40], [144, 92], [114, 40]].forEach(function (p) { s += F.dot(p[0], p[1], C.bad, 4); });
    s += F.dot(54, 75, C.bad, 4) + F.dot(114, 75, C.bad, 4) + F.dot(84, 92, C.or, 5.5);
    s += T(54, 108, 'SiO₄', { s: 10, b: 0, c: C.ink }) + T(114, 108, 'SiO₄', { s: 10, b: 0, c: C.ink }) + T(84, 22, 'one shared O', { s: 10, c: C.or });
    s += F.arrow(84, 30, 84, 84, { c: C.or, w: 1.2, h: 5, dash: 1 }) + T(152, 54, 'Si₂O₇⁶⁻', { a: 'start', s: 11 }) + T(152, 70, '(pyro)', { a: 'start', s: 10, b: 0, c: C.ink });
    return F.svg(210, 116, s, 'two SiO4 tetrahedra seen from above share one corner oxygen atom, giving the pyrosilicate ion Si2O7 6-');
  }

  window.SX = {
    studio: 'tnchemistry12', id: 'u2',
    map: {
      title: 'p-Block Elements I',
      theme: 'Electron-poor boron, chain-building carbon and silicon',
      big: 'Groups 13 and 14 fill the first two p orbitals. Boron and aluminium have only six electrons in their compounds, so they act as Lewis acids and form bridges; carbon catenates, and silicon builds Si-O chains, sheets and networks. Down each group the elements turn metallic and the inert pair makes the lower oxidation state more stable.',
      hub: { name: 'Groups 13 and 14', fig: figGroups(),
        f: ['Group 13: ns² np¹, +3 (and +1 lower down)', 'Group 14: ns² np², +4 (and +2 lower down)', 'Charge per Si $= 4 - $ corners shared'] },
      nodes: [
        { name: 'Inert pair effect', key: 'PbO₂ + 4HCl → PbCl₂ + Cl₂ + 2H₂O', note: 'Tl(III) and Pb(IV) oxidise; Sn(II) reduces, because tin prefers +4.' },
        { name: 'Borax', fig: figBead(), key: 'Na₂B₄O₇ + 7H₂O → 4H₃BO₃ + 2NaOH', note: 'Alkaline in water; the bead test gives coloured metaborates.' },
        { name: 'Boric acid', fig: figBoric(), key: 'B(OH)₃ + 2H₂O ⇌ [B(OH)₄]⁻ + H₃O⁺', note: 'A weak monobasic Lewis acid: it takes OH⁻, it does not give its own H⁺.' },
        { name: 'Diborane', fig: figB2H6(), key: 'Two 3c-2e B-H-B bonds', note: '12 valence electrons: 8 in four terminal B-H bonds, 4 in the two bridges.' },
        { name: 'BF₃ and AlCl₃', fig: figAdduct(), key: 'BF₃ &lt; BCl₃ &lt; BBr₃ (Lewis acid strength)', note: 'Back bonding is strongest in BF₃; AlCl₃ is the Friedel-Crafts catalyst.' },
        { name: 'Allotropes of carbon', fig: figGraphite(), key: 'C₆₀: 12 pentagons and 20 hexagons', note: 'Graphite sp² layers conduct; diamond sp³ network is hardest.' },
        { name: 'Silicones', fig: figSilicone(), key: '(CH₃)₂SiCl₂ + 2H₂O → (CH₃)₂Si(OH)₂ + 2HCl', note: 'The silanol condenses to chains; R₃SiCl ends a chain, RSiCl₃ cross-links.' },
        { name: 'Silicates and zeolites', fig: figPyro(), key: 'Ortho [SiO₄]⁴⁻, pyro [Si₂O₇]⁶⁻', note: 'Share more corners: rings, chains, sheets (talc, mica), 3D networks.' }
      ],
      links: [[1, 2, 'acid or water turns borax into'], [2, 4, 'a six-electron acceptor, like'], [4, 3, 'electron-poor BH₃ pairs up as'], [0, 5, 'carbon at the top keeps +4 and catenates in'], [5, 7, 'silicon prefers Si-O-Si links in'], [7, 6, 'Si-O-Si chains with methyl groups are']],
      flow: { title: 'How to answer a group 13 or 14 question', steps: ['Write the outer configuration and the usual oxidation states', 'Check the inert pair: is the lower state the stable one here?', 'Count the electrons round B or Al: six means a Lewis acid', 'Write the balanced equation with its condition', 'For a structure, count electrons (B₂H₆) or shared corners (silicates)'] },
      numbers: [['12', 'valence electrons in B₂H₆'], ['948 g mol⁻¹', 'potash alum, with 24 H₂O (45.57% water)'], ['1.54 Å', 'C-C bond length in diamond'], ['12 and 20', 'pentagons and hexagons in C₆₀'], ['570 K', 'Si + CH₃Cl over copper, the first step to silicones'], ['about 1273 K', 'water gas: C + H₂O → CO + H₂']],
      connect: { before: ['Class 11: periodic trends and hybridisation'], after: ['Unit 3: groups 15 to 18', 'Unit 5: Lewis acids and donor ligands', 'Unit 8: Lewis acids and bases'] }
    }
  };
})();
