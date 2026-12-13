/* Chemistry Studio (Class 12), Chapter 4 The d- and f-Block Elements: Quick sheet, Tips and tricks and Infographic
   (drawn by static/js/studio_extras.js with the figure kit static/js/studio_figs.js; shapes in tools/studio_extras/check.js).
   Scope: CBSE 2025-26 and the rationalised NCERT chapter, as on the lesson page static/js/chemistry_ch4.js. Numbers are NCERT Tables 4.2, 4.3, 4.7,
   4.8 and 4.9 (enthalpy of atomisation, ionisation enthalpy, metallic radius, E°, oxidation states, aqua-ion colours, Ln³⁺ radii). */
(function () {
  var F = window.SX_FIG, C = F.C;
  var EL = ['Sc', 'Ti', 'V', 'Cr', 'Mn', 'Fe', 'Co', 'Ni', 'Cu', 'Zn'];
  function T(x, y, t, o) { return F.lab(x, y, t, Object.assign({ s: 11, c: C.navy, b: 1 }, o || {})); }
  // a 3d-series trend chart: vals for Sc..Zn, plotted between lo and hi; odd = indices drawn in red
  function trend(vals, lo, hi, yname, label, odd, bars) {
    var s = '', pts = [];
    vals.forEach(function (v, i) {
      var x = 40 + i * 15, y = 100 - (v - lo) / (hi - lo) * 84, red = odd.indexOf(i) >= 0;
      if (bars) s += F.rect(x - 5, y, 10, 100 - y, { fill: red ? '#ffd9d9' : C.f2, c: red ? C.bad : C.navy, w: 1 });
      else { pts.push([x, y]); }
      s += T(x, 109, EL[i], { s: 8, b: 0, c: red ? C.bad : C.ink });
    });
    if (!bars) { s += F.path('M' + pts.map(function (p) { return p[0] + ' ' + p[1].toFixed(1); }).join(' L'), { c: C.or, w: 1.8 }); pts.forEach(function (p, i) { s += F.dot(p[0], p[1], odd.indexOf(i) >= 0 ? C.bad : C.navy, 2.8); }); }
    return F.axes({ w: 200, h: 124, ox: 30, oy: 100, x: ' ', y: yname, label: label, extra: s });
  }
  // one row of d-orbital boxes at (x, y) holding n electrons by Hund's rule
  function dBoxes(x, y, n) {
    var s = '', i, up, dn;
    for (i = 0; i < 5; i++) {
      up = n > i; dn = n > i + 5;
      s += F.rect(x + i * 18, y, 18, 20, { fill: '#ffffff', c: C.navy, w: 1.2 });
      if (up) s += F.arrow(x + i * 18 + (dn ? 6 : 9), y + 17, x + i * 18 + (dn ? 6 : 9), y + 3, { c: C.or, w: 1.4, h: 3.5 });
      if (dn) s += F.arrow(x + i * 18 + 12, y + 3, x + i * 18 + 12, y + 17, { c: C.or, w: 1.4, h: 3.5 });
    }
    return s;
  }

  // ---- figures (each a function, so every place gets its own copy)
  function fBlock() {
    var s = F.rect(10, 30, 18, 40, { fill: C.f1, c: C.navy, w: 1.2 }) + F.rect(32, 46, 100, 24, { fill: C.or2, c: C.or, w: 1.6 }) + F.rect(136, 30, 54, 40, { fill: C.f1, c: C.navy, w: 1.2 }) +
      F.rect(30, 84, 158, 20, { fill: '#e6f4ee', c: C.ok, w: 1.4 }) +
      T(19, 50, 's') + T(82, 58, 'd: groups 3 to 12', { s: 9.5, c: C.or }) + T(163, 50, 'p') + T(109, 94, 'f: lanthanoids, actinoids', { s: 10, c: C.ok }) + T(82, 34, 'transition metals', { s: 10, b: 0, c: C.ink });
    return F.svg(200, 112, s, 'the d-block lies between the s- and p-blocks in groups 3 to 12; the f-block lanthanoids and actinoids sit below the table');
  }
  function fRadius() { return trend([164, 147, 135, 129, 137, 126, 125, 125, 128, 137], 115, 170, 'radius (pm)', 'metallic radii across the 3d series fall from scandium and then level off, rising a little at manganese and zinc', [4, 9], 0); }
  function fAtomis() { return trend([326, 473, 515, 397, 281, 416, 425, 430, 339, 126], 0, 560, 'ΔaH (kJ/mol)', 'enthalpy of atomisation across the 3d series: highest near vanadium, a dip at manganese, lowest at zinc', [4, 9], 1); }
  function fIE() { return trend([631, 656, 650, 653, 717, 762, 758, 736, 745, 906], 600, 920, 'ΔiH₁ (kJ/mol)', 'first ionisation enthalpy across the 3d series rises slowly, with zinc highest', [9], 0); }
  function fOx() {
    var st = [[3], [2, 3, 4], [2, 3, 4, 5], [2, 3, 4, 5, 6], [2, 3, 4, 5, 6, 7], [2, 3, 4, 6], [2, 3, 4], [2, 3, 4], [1, 2], [2]], s = '';
    st.forEach(function (a, i) {
      var x = 40 + i * 15;
      a.forEach(function (v) { s += F.dot(x, 100 - v * 12, i === 4 ? C.bad : C.navy, 3.2); });
      s += T(x, 109, EL[i], { s: 8, b: 0, c: i === 4 ? C.bad : C.ink });
    });
    s += T(108, 12, 'Mn: +2 to +7', { s: 10, c: C.bad, a: 'start' }) + T(26, 88, '+1', { s: 8, b: 0, a: 'end', c: C.mut }) + T(26, 16, '+7', { s: 8, b: 0, a: 'end', c: C.mut });
    return F.axes({ w: 200, h: 124, ox: 30, oy: 100, x: ' ', y: 'state', label: 'oxidation states of the 3d metals: the number rises to manganese, which shows every state from plus 2 to plus 7, and then falls', extra: s });
  }
  function fEo() {
    var v = [-1.63, -1.18, -0.90, -1.18, -0.44, -0.28, -0.25, 0.34, -0.76], s = F.line(26, 30, 196, 30, { c: C.mut, w: 1.2 });
    v.forEach(function (e, i) {
      var x = 40 + i * 18, y = 30 - e * 40, cu = e > 0;
      s += F.rect(x - 6, Math.min(30, y), 12, Math.abs(y - 30), { fill: cu ? '#f2d3b5' : C.f2, c: cu ? '#b5562a' : C.navy, w: 1 }) + T(x, 108, EL[i + 1], { s: 8, b: 0, c: C.ink });
    });
    s += T(22, 30, '0', { s: 9, a: 'end', c: C.mut }) + T(166, 8, 'Cu +0.34', { s: 9.5, c: '#b5562a' }) + T(108, 118, 'E°(M²⁺/M) in V', { s: 9.5, b: 0, c: C.ink });
    return F.svg(200, 124, s, 'standard electrode potentials of M2+/M for titanium to zinc: all negative except copper at plus 0.34 V');
  }
  function fMag() {
    var s = T(10, 20, 'Mn²⁺ 3d⁵', { a: 'start', s: 10.5 }) + dBoxes(82, 10, 5) + T(10, 56, 'Fe²⁺ 3d⁶', { a: 'start', s: 10.5 }) + dBoxes(82, 46, 6) +
      T(10, 92, 'Cu²⁺ 3d⁹', { a: 'start', s: 10.5 }) + dBoxes(82, 82, 9) + T(100, 116, 'n = 5, 4, 1: μ = 5.92, 4.90, 1.73 BM', { s: 9.5, b: 0, c: C.or });
    return F.svg(200, 124, s, 'd-orbital boxes for Mn2+ with five unpaired electrons, Fe2+ with four and Cu2+ with one');
  }
  function fColour() {
    var ions = [['Ti³⁺', '#8e44ad'], ['V³⁺', '#2e9e57'], ['Cr³⁺', '#7a4ec9'], ['Mn²⁺', '#f4a6c4'], ['Fe³⁺', '#e8c52e'], ['Fe²⁺', '#2e9e57'], ['Co²⁺', '#f4a6c4'], ['Ni²⁺', '#2e9e57'], ['Cu²⁺', '#2a6be0'], ['Zn²⁺', '#f4f6fa']], s = '';
    ions.forEach(function (c, i) { var x = 22 + (i % 5) * 38, y = 24 + Math.floor(i / 5) * 46; s += F.circ(x, y, 12, { fill: c[1], c: C.ink, w: 1 }) + T(x, y + 21, c[0], { s: 9.5 }); });
    return F.svg(200, 112, s + T(100, 106, 'Zn²⁺ (d¹⁰) colourless', { s: 9.5, b: 0, c: C.ink }), 'colours of aqua ions: Ti3+ purple, V3+ green, Cr3+ violet, Mn2+ pink, Fe3+ yellow, Fe2+ green, Co2+ pink, Ni2+ green, Cu2+ blue and Zn2+ colourless');
  }
  function fInter() {
    var s = '', i, j;
    for (i = 0; i < 5; i++) for (j = 0; j < 3; j++) s += F.circ(24 + i * 26, 22 + j * 26, 12, { fill: C.f2, c: C.navy, w: 1.2 });
    for (i = 0; i < 4; i++) for (j = 0; j < 2; j++) if ((i + j) % 2 === 0) s += F.dot(37 + i * 26, 35 + j * 26, C.or, 4);
    s += T(148, 30, 'metal', { a: 'start', s: 10 }) + T(148, 54, 'C, N, H', { a: 'start', s: 10, c: C.or }) + T(148, 66, 'in holes', { a: 'start', s: 9.5, c: C.or }) + T(92, 102, 'TiC, Mn₄N, Fe₃H: hard, high melting', { s: 9.5, b: 0, c: C.ink });
    return F.svg(200, 110, s, 'interstitial compounds: small atoms such as carbon, nitrogen and hydrogen trapped in the holes of a metal lattice');
  }
  function fDichromate() {
    var Cr1 = [58, 68], Cr2 = [142, 68], Ob = [100, 46], s = '';
    [[22, 54], [36, 102], [76, 104]].forEach(function (o) { s += F.bond(Cr1[0], Cr1[1], o[0], o[1], 1, { gap: 9 }) + F.atom(o[0], o[1], 'O', { c: C.bad }); });
    [[178, 54], [164, 102], [124, 104]].forEach(function (o) { s += F.bond(Cr2[0], Cr2[1], o[0], o[1], 1, { gap: 9 }) + F.atom(o[0], o[1], 'O', { c: C.bad }); });
    s += F.bond(Cr1[0], Cr1[1], Ob[0], Ob[1], 1, { gap: 9 }) + F.bond(Cr2[0], Cr2[1], Ob[0], Ob[1], 1, { gap: 9 }) + F.atom(Ob[0], Ob[1], 'O', { c: C.bad }) +
      F.atom(Cr1[0], Cr1[1], 'Cr', { r: 10 }) + F.atom(Cr2[0], Cr2[1], 'Cr', { r: 10 }) + T(100, 66, '126°', { s: 10, c: C.or }) + T(100, 14, 'Cr₂O₇²⁻ (orange)', { s: 10.5 });
    return F.svg(200, 116, s, 'the dichromate ion: two CrO4 tetrahedra share one oxygen; the Cr-O-Cr angle is 126 degrees');
  }
  function fPerm() {
    var Mn = [100, 64], s = '';
    s += F.bond(Mn[0], Mn[1], 100, 22, 1, { gap: 10 }) + F.bond(Mn[0], Mn[1], 60, 88, 1, { gap: 10 }) + F.bond(Mn[0], Mn[1], 140, 88, 1, { gap: 10 }) + F.bond(Mn[0], Mn[1], 116, 104, 1, { wedge: 1, g1: 10, g2: 8 });
    s += F.atom(100, 22, 'O', { c: C.bad }) + F.atom(60, 88, 'O', { c: C.bad }) + F.atom(140, 88, 'O', { c: C.bad }) + F.atom(116, 104, 'O', { c: C.bad }) + F.atom(100, 64, 'Mn', { r: 11 }) +
      T(168, 30, 'MnO₄⁻', { s: 11 }) + T(168, 44, 'purple', { s: 9.5, b: 0, c: C.vio }) + T(36, 30, 'Mn(VII)', { s: 10 }) + T(36, 44, 'd⁰', { s: 9.5, b: 0, c: C.ink });
    return F.svg(200, 116, s, 'the permanganate ion is tetrahedral with manganese in the plus 7 state and no d electrons');
  }
  function fLn() {
    var r = [106, 103, 101, 99, 98, 96, 95, 94, 92, 91, 89, 88, 87, 86], pts = r.map(function (v, i) { return [38 + i * 10.5, 100 - (v - 82) / 28 * 84]; }), s;
    s = F.path('M' + pts.map(function (p) { return p[0] + ' ' + p[1].toFixed(1); }).join(' L'), { c: C.or, w: 1.8 }) + pts.map(function (p) { return F.dot(p[0], p[1], C.navy, 2.4); }).join('') +
      T(38, 110, 'La', { s: 9, b: 0 }) + T(174.5, 110, 'Yb', { s: 9, b: 0 }) + T(44, 20, '106 pm', { a: 'start', s: 9.5, c: C.navy }) + T(176, 70, '86 pm', { a: 'end', s: 9.5, c: C.navy });
    return F.axes({ w: 200, h: 124, ox: 30, oy: 100, x: ' ', y: 'Ln³⁺ radius', label: 'the radius of the Ln3+ ion falls steadily from 106 pm for lanthanum to 86 pm for ytterbium: the lanthanoid contraction', extra: s });
  }
  function fActin() {
    function row(y, on, strong, col) {
      var s = '', k;
      for (k = 2; k <= 7; k++) s += F.rect(44 + (k - 2) * 24, y, 22, 20, { fill: on.indexOf(k) >= 0 ? (k === strong ? col : C.or2) : '#ffffff', c: C.navy, w: 1.1, r: 3 }) + T(55 + (k - 2) * 24, y + 10, '+' + k, { s: 9.5, b: 1, c: C.ink });
      return s;
    }
    var s = T(8, 30, 'Ln', { a: 'start', s: 11 }) + row(20, [2, 3, 4], 3, '#bfe7cf') + T(8, 64, 'An', { a: 'start', s: 11 }) + row(54, [3, 4, 5, 6, 7], 3, '#bfe7cf') +
      T(100, 94, 'actinoids range wider', { s: 9.5, b: 0, c: C.ink });
    return F.svg(200, 104, s, 'oxidation states: lanthanoids mostly plus 3 with some plus 2 and plus 4, actinoids from plus 3 up to plus 7');
  }

  window.SX = {
    studio: 'chemistry', id: 'ch4',

    sheet: {
      title: 'The d- and f-Block Elements',
      sub: 'Configuration, trends across the 3d series, oxidation states, magnetism and colour, catalysis, $\\mathrm{K_2Cr_2O_7}$ and $\\mathrm{KMnO_4}$, lanthanoids and actinoids, on one page.',
      parts: [
        { name: 'Transition metals and their trends', panels: [
          { name: 'Position and configuration', fig: fBlock(), f: ['$(n-1)d^{1-10}\\,ns^{1-2}$', 'Cr: $[\\mathrm{Ar}]3d^54s^1$, Cu: $[\\mathrm{Ar}]3d^{10}4s^1$'],
            pts: ['Transition element: partly filled d subshell in the atom or a common ion', 'Zn, Cd, Hg are not ($d^{10}$ in atom and ion); Cu is ($\\mathrm{Cu^{2+}}$ is $d^9$)', 'Ions lose 4s electrons before 3d'] },
          { name: 'Atomic and ionic radii', fig: fRadius(),
            pts: ['Fall across the series, then level off: added d electrons shield poorly', '4d and 5d radii almost equal (Zr 160, Hf 159 pm): lanthanoid contraction', 'Density rises from Sc to Cu'] },
          { name: 'Enthalpy of atomisation', fig: fAtomis(),
            pts: ['High: (n−1)d electrons join the metallic bonding, so hard metals with high melting points', 'Peak near the middle (V 515 kJ/mol); Mn low (281); Zn lowest (126)', 'Heavier 4d and 5d metals: higher still'] },
          { name: 'Ionisation enthalpy', fig: fIE(),
            pts: ['$\\Delta_iH_1$ rises slowly across the series', '$\\Delta_iH_2$ high for Cr and Cu ($\\mathrm{Cr^+}$ is $d^5$, $\\mathrm{Cu^+}$ is $d^{10}$)', '$\\Delta_iH_3$ high for Mn ($\\mathrm{Mn^{2+}}$ is $d^5$) and Zn'] },
          { name: 'Oxidation states', fig: fOx(),
            pts: ['Variable, usually differing by one', 'Up to Mn, highest state = 4s + 3d electrons (Sc +3 to Mn +7)', 'Highest states in oxides and fluorides; oxygen goes higher ($\\mathrm{Mn_2O_7}$ but only $\\mathrm{MnF_4}$)', 'Sc shows only +3, Zn only +2'] },
          { name: 'Electrode potentials', fig: fEo(), f: ['$E^\\circ(\\mathrm{Mn^{3+}/Mn^{2+}}) = +1.57$ V', '$E^\\circ(\\mathrm{Co^{3+}/Co^{2+}}) = +1.97$ V', '$E^\\circ(\\mathrm{Cr^{3+}/Cr^{2+}}) = -0.41$ V'],
            pts: ['Only Cu has positive $E^\\circ(\\mathrm{M^{2+}/M})$: it does not give $\\mathrm{H_2}$ with dilute acid', '$\\mathrm{Mn^{3+}}$, $\\mathrm{Co^{3+}}$ oxidise; $\\mathrm{Cr^{2+}}$ reduces', '$\\mathrm{2Cu^+ \\rightarrow Cu^{2+} + Cu}$ in water'] }
        ] },
        { name: 'Properties, compounds and the f-block', panels: [
          { name: 'Magnetic moment', fig: fMag(), f: ['$\\mu = \\sqrt{n(n+2)}$ BM'],
            pts: ['$n$ = 1, 2, 3, 4, 5 gives 1.73, 2.83, 3.87, 4.90, 5.92 BM', 'Unpaired electrons: paramagnetic; all paired: diamagnetic'] },
          { name: 'Coloured ions', fig: fColour(),
            pts: ['A d electron jumps to a higher d level by absorbing visible light (d to d transition)', 'We see the complementary colour', '$d^0$ ($\\mathrm{Sc^{3+}}$, $\\mathrm{Ti^{4+}}$) and $d^{10}$ ($\\mathrm{Zn^{2+}}$, $\\mathrm{Cu^+}$) are colourless'] },
          { name: 'Catalysts, interstitials, alloys', fig: fInter(),
            pts: ['Catalysts: $\\mathrm{V_2O_5}$ (Contact process), Fe (Haber process), Ni (hydrogenation)', 'Work through variable oxidation states: $\\mathrm{Fe^{3+}}$ speeds $\\mathrm{I^-}$ with $\\mathrm{S_2O_8^{2-}}$', 'Interstitial compounds: hard, high melting, conduct, chemically inert', 'Alloys form easily: radii within about 15% (brass, bronze)'] },
          { name: 'Potassium dichromate', fig: fDichromate(), f: ['$\\mathrm{4FeCr_2O_4 + 8Na_2CO_3 + 7O_2 \\rightarrow 8Na_2CrO_4 + 2Fe_2O_3 + 8CO_2}$', '$\\mathrm{2CrO_4^{2-} + 2H^+ \\rightleftharpoons Cr_2O_7^{2-} + H_2O}$', '$\\mathrm{Cr_2O_7^{2-} + 14H^+ + 6e^- \\rightarrow 2Cr^{3+} + 7H_2O}$'],
            pts: ['$\\mathrm{Na_2Cr_2O_7 + 2KCl \\rightarrow K_2Cr_2O_7 + 2NaCl}$', 'Yellow chromate in base, orange dichromate in acid; $E^\\circ = 1.33$ V'] },
          { name: 'Potassium permanganate', fig: fPerm(), f: ['$\\mathrm{2MnO_2 + 4KOH + O_2 \\rightarrow 2K_2MnO_4 + 2H_2O}$', '$\\mathrm{3MnO_4^{2-} + 4H^+ \\rightarrow 2MnO_4^- + MnO_2 + 2H_2O}$', 'Acid: $\\mathrm{MnO_4^- + 8H^+ + 5e^- \\rightarrow Mn^{2+} + 4H_2O}$', 'Neutral: $\\mathrm{MnO_4^- + 2H_2O + 3e^- \\rightarrow MnO_2 + 4OH^-}$'],
            pts: ['Green manganate is paramagnetic; purple permanganate is diamagnetic', 'Commercially: electrolytic oxidation of manganate'] },
          { name: 'Lanthanoids', fig: fLn(), f: ['$[\\mathrm{Xe}]4f^{1-14}5d^{0-1}6s^2$'],
            pts: ['Mostly +3; $\\mathrm{Ce^{4+}}$ ($f^0$) oxidises, $\\mathrm{Eu^{2+}}$ ($f^7$) and $\\mathrm{Yb^{2+}}$ ($f^{14}$) reduce', 'Lanthanoid contraction: 4f electrons shield poorly, so radii shrink steadily', 'Effects: Zr and Hf alike, lanthanoids hard to separate'] },
          { name: 'Actinoids', fig: fActin(), f: ['$[\\mathrm{Rn}]5f^{1-14}6d^{0-1}7s^2$'],
            pts: ['All radioactive', 'Wider range of states (up to +7 for Np): 5f, 6d and 7s are close in energy', 'Actinoid contraction is larger, element to element, than the lanthanoid one'] }
        ] }
      ],
      boxes: [
        { kind: 'trick', title: 'Quick tricks', items: ['Unpaired electrons: $n = d$ for $d^1$ to $d^5$, $n = 10 - d$ for $d^6$ to $d^9$', '$d^0$ and $d^{10}$: colourless and diamagnetic', 'Odd ones out: Mn and Zn in atomisation, Cr and Cu in configuration'] },
        { kind: 'mistake', title: 'Common mistakes', items: ['Removing 3d electrons before 4s when forming ions', 'Calling Zn a transition element', 'Writing 5 electrons for $\\mathrm{MnO_4^-}$ in neutral solution: it is 3', 'Saying radius falls steadily across the whole 3d series'] },
        { kind: 'key', title: 'Values to know', items: ['$\\mu$: 1.73 (one), 5.92 BM (five unpaired)', 'Zr 160 pm, Hf 159 pm', '$E^\\circ$: $\\mathrm{Cr_2O_7^{2-}/Cr^{3+}}$ 1.33 V, $\\mathrm{Fe^{3+}/Fe^{2+}}$ 0.77 V'] }
      ]
    },

    tips: {
      title: 'The d- and f-Block Elements',
      tagline: 'Write the configuration, count the unpaired electrons, look for d⁰, d⁵ and d¹⁰.',
      about: { text: 'Transition metals have partly filled d orbitals. That one fact explains their <b>variable oxidation states</b>, coloured and paramagnetic ions, catalytic power and hard, high-melting metals. The f-block adds the <b>lanthanoid contraction</b>, which makes the 4d and 5d metals nearly the same size.', fig: fBlock() },
      example: { text: '$\\mathrm{Mn^{2+}}$: Mn is $[\\mathrm{Ar}]3d^54s^2$, so $\\mathrm{Mn^{2+}}$ is $[\\mathrm{Ar}]3d^5$ with $n = 5$ unpaired electrons. $\\mu = \\sqrt{5 \\times 7} = \\sqrt{35} = 5.92$ BM, the largest spin-only value in the series.', fig: fMag() },
      remember: ['4s electrons leave first when an ion forms', 'Half-filled $d^5$ and full $d^{10}$ are extra stable', '$\\mathrm{KMnO_4}$ takes 5 electrons in acid and 3 in neutral solution; $\\mathrm{Cr_2O_7^{2-}}$ takes 6'],
      tips: [
        { icon: 'atom', col: 'navy', title: 'Ion configuration: 4s goes first', how: 'Write the atom, remove both 4s electrons, then 3d electrons for higher charges.', fig: fBlock(),
          ex: ['Fe $[\\mathrm{Ar}]3d^64s^2$: $\\mathrm{Fe^{2+}}$ $3d^6$, $\\mathrm{Fe^{3+}}$ $3d^5$', 'Cu $[\\mathrm{Ar}]3d^{10}4s^1$: $\\mathrm{Cu^{2+}}$ $3d^9$'] },
        { icon: 'magnet', col: 'or', title: 'Spin-only moment', how: 'Count unpaired electrons $n$, then $\\mu = \\sqrt{n(n+2)}$ BM. Learn the five values; no square roots needed in the exam.', fig: fMag(),
          ex: ['$\\mathrm{Fe^{2+}}$ ($d^6$, $n = 4$): $\\sqrt{24} = 4.90$ BM', '$\\mathrm{Cr^{3+}}$ ($d^3$, $n = 3$): $\\sqrt{15} = 3.87$ BM'] },
        { icon: 'graph', col: 'teal', title: 'Order of paramagnetism', how: 'More unpaired electrons, more paramagnetic. Use $n = d$ up to $d^5$ and $n = 10 - d$ after it.', fig: fMag(),
          ex: ['$\\mathrm{Ti^{3+}}$ (1) $\\lt$ $\\mathrm{Cr^{3+}}$ (3) $\\lt$ $\\mathrm{Fe^{2+}}$ (4) $\\lt$ $\\mathrm{Mn^{2+}}$ (5)'] },
        { icon: 'eye', col: 'vio', title: 'Colourless or coloured?', how: 'Write the d count of the ion. $d^0$ or $d^{10}$: no d to d jump, so colourless. Anything from $d^1$ to $d^9$: coloured.', fig: fColour(),
          ex: ['$\\mathrm{Sc^{3+}}$ $d^0$, $\\mathrm{Zn^{2+}}$ $d^{10}$, $\\mathrm{Cu^+}$ $d^{10}$: colourless', '$\\mathrm{Ti^{3+}}$ $d^1$ purple, $\\mathrm{Cu^{2+}}$ $d^9$ blue'] },
        { icon: 'target', col: 'amber', title: 'Stability decides $E^\\circ$', how: 'An ion that becomes $d^5$, $d^{10}$ or $t_{2g}^3$ by gaining or losing one electron does so readily.', fig: fEo(),
          ex: ['$\\mathrm{Mn^{3+}}$ ($d^4$) $\\rightarrow$ $\\mathrm{Mn^{2+}}$ ($d^5$): strong oxidant, $E^\\circ = +1.57$ V', '$\\mathrm{Cr^{2+}}$ ($d^4$) $\\rightarrow$ $\\mathrm{Cr^{3+}}$ ($d^3$): strong reductant, $E^\\circ = -0.41$ V'] },
        { icon: 'layers', col: 'ok', title: 'Highest oxidation state', how: 'From Sc to Mn, add the 4s and 3d electrons. After Mn, the highest state falls because d electrons pair up.', fig: fOx(),
          ex: ['Ti $3d^24s^2$: +4; V: +5; Cr: +6', 'Mn $3d^54s^2$: +7, as in $\\mathrm{KMnO_4}$ and $\\mathrm{Mn_2O_7}$'] },
        { icon: 'pencil', col: 'navy', title: 'Balance oxidants by electrons', how: 'Permanganate in acid takes 5 electrons, dichromate takes 6. Multiply to match the electrons the reductant gives, then add $\\mathrm{H^+}$ and water.', fig: fPerm(),
          ex: ['$\\mathrm{MnO_4^- + 5Fe^{2+} + 8H^+ \\rightarrow Mn^{2+} + 5Fe^{3+} + 4H_2O}$', '$\\mathrm{Cr_2O_7^{2-} + 6I^- + 14H^+ \\rightarrow 2Cr^{3+} + 3I_2 + 7H_2O}$'] },
        { icon: 'ruler', col: 'or', title: 'Lanthanoid contraction, cause and effect', how: 'Cause: poor shielding by 4f electrons, so nuclear charge pulls harder across the series. Effects: 4d and 5d twins, similar lanthanoid chemistry, hard separation.', fig: fLn(),
          ex: ['Zr 160 pm and Hf 159 pm: almost the same size', '$\\mathrm{Ln^{3+}}$ radius: La 106 pm to Yb 86 pm'] }
      ],
      types: { title: 'The two oxidants in numbers', items: [
        { name: '$\\mathrm{KMnO_4}$, acid', note: '$\\mathrm{MnO_4^- \\rightarrow Mn^{2+}}$: 5 electrons', fig: fPerm() },
        { name: '$\\mathrm{KMnO_4}$, neutral', note: '$\\mathrm{MnO_4^- \\rightarrow MnO_2}$: 3 electrons', fig: fPerm() },
        { name: '$\\mathrm{K_2Cr_2O_7}$, acid', note: '$\\mathrm{Cr_2O_7^{2-} \\rightarrow 2Cr^{3+}}$: 6 electrons', fig: fDichromate() }
      ] },
      checklist: ['Can you write the configurations of the 3d atoms and their common ions?', 'Can you explain the trends in radius, ionisation enthalpy and enthalpy of atomisation, with Mn and Zn?', 'Can you explain why Mn shows the most oxidation states?', 'Can you find the spin-only moment of any 3d ion?', 'Can you write the preparation of $\\mathrm{K_2Cr_2O_7}$ and $\\mathrm{KMnO_4}$?', 'Can you write the oxidising reactions of both with $\\mathrm{Fe^{2+}}$, $\\mathrm{I^-}$ and oxalate?', 'Can you state the cause and two effects of the lanthanoid contraction?'],
      motto: 'Configuration first: every property follows from it.'
    },

    map: {
      title: 'The d- and f-Block Elements',
      theme: 'Partly filled d and f orbitals',
      big: 'Transition metals fill an inner d subshell, so their outer electrons stay similar while the d count changes. That gives variable oxidation states, coloured and paramagnetic ions, catalysis and strong metallic bonding. In the f-block, poorly shielding 4f electrons shrink the lanthanoids steadily: the lanthanoid contraction.',
      hub: { name: 'The d electrons', fig: fMag(), f: ['$(n-1)d^{1-10}\\,ns^{1-2}$', '$\\mu = \\sqrt{n(n+2)}$ BM'] },
      nodes: [
        { name: 'Configuration', fig: fBlock(), key: 'Cr $3d^54s^1$, Cu $3d^{10}4s^1$', note: 'Ions lose 4s first.' },
        { name: 'Physical trends', fig: fAtomis(), key: 'V 515, Mn 281, Zn 126 kJ/mol', note: 'Strong bonding where d electrons are unpaired.' },
        { name: 'Ionisation and $E^\\circ$', fig: fEo(), key: 'only Cu: $E^\\circ \\gt 0$', note: '$d^5$ and $d^{10}$ explain the breaks.' },
        { name: 'Oxidation states', fig: fOx(), key: 'Mn: +2 to +7', note: 'Highest in oxides and fluorides.' },
        { name: 'Magnetism and colour', fig: fColour(), key: '$d^0$, $d^{10}$ colourless', note: 'd to d jumps give colour.' },
        { name: 'Catalysts and alloys', key: '$\\mathrm{V_2O_5}$, Fe, Ni', note: 'Variable states and surfaces; interstitial compounds.' },
        { name: '$\\mathrm{KMnO_4}$ and $\\mathrm{K_2Cr_2O_7}$', fig: fDichromate(), key: '5, 3 and 6 electrons', note: 'Strong oxidants from high oxidation states.' },
        { name: 'Lanthanoids and actinoids', fig: fLn(), key: 'Zr 160, Hf 159 pm', note: 'Mostly +3; actinoids up to +7.' }
      ],
      links: [[0, 3, 'electrons available set'], [0, 4, 'unpaired d electrons give'], [2, 3, 'stable $d^5$ and $d^{10}$ shape'], [3, 5, 'easy changes of state drive'], [3, 6, 'high states make'], [7, 1, 'contraction equalises 4d and 5d radii in']],
      flow: { title: 'How to answer an account-for question', steps: ['Write the configuration of the atom or ion', 'Count the unpaired d electrons', 'Look for $d^0$, $d^5$, $d^{10}$ or $t_{2g}^3$ stability', 'Link it to the property asked: colour, moment, $E^\\circ$, state', 'Write the fact in one line and the reason in the next'] },
      numbers: [['$5.92$ BM', 'five unpaired electrons, $\\mathrm{Mn^{2+}}$'], ['$1.73$ BM', 'one unpaired electron, $\\mathrm{Ti^{3+}}$, $\\mathrm{Cu^{2+}}$'], ['+7', 'highest state of Mn'], ['126°', 'Cr to O to Cr angle in dichromate'], ['160 and 159 pm', 'radii of Zr and Hf'], ['14', 'lanthanoids, Ce to Lu']],
      connect: { before: ['Electronic configuration and periodicity (Class 11)', 'Chapter 2: electrode potentials'], after: ['Chapter 5: complexes, colour and magnetism', 'Chapter 3: catalysts and activation energy'] }
    }
  };
})();
