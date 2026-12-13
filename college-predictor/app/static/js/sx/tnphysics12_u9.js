/* Physics Studio (TN Class 12), Unit 9 Atomic and Nuclear Physics: Quick sheet, Tips and tricks and Infographic
   (drawn by static/js/studio_extras.js with the figure kit static/js/studio_figs.js; shapes in tools/studio_extras/check.js).
   Scope and notation follow the TN +2 textbook unit: Thomson's e/m, Millikan's oil drop, Rutherford and Bohr models with the hydrogen spectrum,
   the nucleus (size, density, mass defect, binding energy, nuclear force), radioactivity and the decay law (activity R = λN, T½ = 0.6931/λ),
   fission, the reactor, fusion in stars and elementary particles. Masses: mH = 1.007825 u, mn = 1.008665 u, 1 u = 931 MeV. Every figure is a function. */
(function () {
  var F = window.SX_FIG, C = F.C;
  function T(x, y, t, o) { return F.lab(x, y, t, Object.assign({ s: 11, c: C.navy, b: 1 }, o || {})); }
  function M(x, y, t, o) { return F.mlab(x, y, t, o); }
  function ball(x, y, r, p) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + (p ? '#ffd0d0' : '#d4e0f7') + '" stroke="' + (p ? C.bad : C.navy) + '" stroke-width="1.1"/>'; }
  function cluster(cx, cy, r) {
    var s = '', pts = [[0, 0], [1, 0], [-1, 0], [0.5, 0.87], [-0.5, 0.87], [0.5, -0.87], [-0.5, -0.87], [1.5, 0.87], [-1.5, -0.87], [1, -1.73], [-1, 1.73], [0, 1.73], [0, -1.73], [-1.5, 0.87], [1.5, -0.87]];
    pts.forEach(function (p, i) { s += ball(cx + p[0] * r * 1.9, cy + p[1] * r * 1.9, r, i % 2 === 0); });
    return s;
  }

  // ---- figures
  function figThomson() {
    var s = F.rect(40, 18, 120, 6, { fill: C.or2, c: C.or, w: 1 }) + F.rect(40, 82, 120, 6, { fill: C.f2, c: C.navy, w: 1 }) + T(30, 21, '+', { s: 13, c: C.bad }) + T(30, 85, '−', { s: 13 }), x;
    for (x = 60; x <= 140; x += 20) s += T(x, 38, '×', { s: 11, b: 0, c: C.mut }) + T(x, 68, '×', { s: 11, b: 0, c: C.mut });
    s += F.arrow(14, 53, 190, 53, { c: C.or, w: 1.8, h: 6 }) + F.dot(20, 53, C.navy, 3.4) + F.arrow(174, 26, 174, 44, { c: C.navy, w: 1.2, h: 4 }) + T(184, 34, 'E', { s: 10 }) +
      T(52, 99, 'v = E/B', { s: 10.5 }) + T(140, 99, 'B into page', { s: 10, b: 0, c: C.ink });
    return F.svg(200, 106, s, 'Thomson crossed fields: with the electric and magnetic forces balanced the electron beam goes straight, so v = E over B');
  }
  function figMillikan() {
    var s = F.rect(20, 14, 130, 6, { fill: C.or2, c: C.or, w: 1 }) + F.rect(20, 92, 130, 6, { fill: C.f2, c: C.navy, w: 1 }) + T(12, 17, '+', { s: 12, c: C.bad }) + T(12, 95, '−', { s: 12 }) +
      F.circ(85, 56, 7, { fill: '#fff1e0', c: C.amber, w: 1.4 }) + F.vec(85, 48, 85, 32, 'qE', { ox: 20, oy: 8 }) + F.vec(85, 64, 85, 80, 'mg', { ox: 20, oy: -8, c: C.navy }) +
      T(124, 56, 'q = ne', { s: 10.5, a: 'start' });
    return F.svg(190, 106, s, 'Millikan oil drop held still between charged plates: the electric force qE balances the weight, and every charge found is a whole number times e');
  }
  function figRuth() {
    var s = F.line(10, 60, 134, 60, { c: C.or, w: 1.6 }) + F.arrow(134, 64, 96, 64, { c: C.or, w: 1.2, h: 4 }) +
      F.curve([[10, 44], [100, 44], [136, 38], [156, 22], [162, 6]], { c: C.navy, w: 1.6 }) +
      '<circle cx="160" cy="60" r="5" fill="' + C.bad + '"/>' + F.arrow(134, 76, 160, 76, { c: C.mut, w: 1, both: 1, h: 4 }) + M(147, 86, 'r₀', { s: 12 }) +
      F.arrow(30, 46, 30, 58, { c: C.mut, w: 1, both: 1, h: 3.5 }) + M(20, 52, 'b', { s: 12 }) + T(176, 96, 'nucleus', { s: 10, c: C.bad });
    return F.svg(200, 104, s, 'Rutherford scattering: a head-on alpha particle stops at the distance of closest approach r0 and turns back; one with impact parameter b is deflected');
  }
  function figOrbits() {
    var s = F.circ(64, 64, 50, { c: C.f3, w: 1.2 }) + F.circ(64, 64, 22, { c: C.f3, w: 1.2 }) + F.circ(64, 64, 8, { c: C.f3, w: 1.2 }) + '<circle cx="64" cy="64" r="3" fill="' + C.bad + '"/>' +
      F.dot(107.3, 39, C.navy, 3.4) + F.arrow(105, 41, 85, 52, { c: C.navy, w: 1.3, h: 4 }) + F.wave(116, 40, 160, 5, { cycles: 3, w: 1.6 }) + M(174, 40, 'hν', { s: 12 }) +
      T(150, 86, 'mvr = nh/2π', { s: 10 }) + T(150, 104, 'rₙ ∝ n²', { s: 10 });
    return F.svg(196, 120, s, 'Bohr atom: electrons move in fixed orbits whose radii go as n squared; a jump to a lower orbit gives out a photon h nu');
  }
  function figLevels() {
    var L = [[100, 'n = 1', '−13.6 eV'], [50, 'n = 2', '−3.4'], [34, 'n = 3', '−1.51'], [26, '', ''], [21, '', ''], [10, 'n = ∞', '0']], s = '';
    L.forEach(function (l) { s += F.line(44, l[0], 150, l[0], { c: C.navy, w: l[0] === 10 ? 1 : 1.8, dash: l[0] === 10 }) + (l[1] ? T(40, l[0], l[1], { s: 9.5, a: 'end' }) + T(154, l[0], l[2], { s: 9.5, a: 'start', b: 0, c: C.ink }) : ''); });
    [[56, 50], [64, 34], [72, 26]].forEach(function (a) { s += F.arrow(a[0], a[1], a[0], 99, { c: C.vio, w: 1.2, h: 4 }); });
    [[96, 34], [104, 26], [112, 21]].forEach(function (a) { s += F.arrow(a[0], a[1], a[0], 49, { c: C.or, w: 1.2, h: 4 }); });
    [[132, 26], [140, 21]].forEach(function (a) { s += F.arrow(a[0], a[1], a[0], 33, { c: C.bad, w: 1.2, h: 3.5 }); });
    s += T(64, 112, 'Lyman', { s: 9.5, c: C.vio }) + T(104, 60, 'Balmer', { s: 9.5, c: C.or }) + T(136, 43, 'Paschen', { s: 9, c: C.bad });
    return F.svg(200, 120, s, 'hydrogen energy levels: jumps down to n = 1 give the Lyman series, to n = 2 the Balmer series and to n = 3 the Paschen series');
  }
  function figNuc() {
    return F.svg(180, 100, cluster(52, 50, 6) + T(132, 30, 'A = Z + N', { s: 11 }) + T(132, 52, 'R ∝ ∛A', { s: 11 }) + ball(110, 78, 5, 1) + T(118, 78, 'p', { s: 10, a: 'start' }) + ball(146, 78, 5, 0) + T(154, 78, 'n', { s: 10, a: 'start' }),
      'a nucleus of Z protons and N neutrons packed together; its radius grows as the cube root of the mass number A');
  }
  function figBE() {
    return F.axes({ w: 196, h: 112, ox: 28, oy: 92, x: 'A', y: 'BE/A', label: 'binding energy per nucleon against mass number: a steep rise, a peak of about 8.8 MeV near A = 56, then a slow fall to about 7.6 MeV for uranium',
      extra: F.curve([[29.3, 83], [32, 50], [36, 31], [39, 28], [64.8, 21.7], [107, 24], [184.6, 31.4]], { c: C.or }) + F.dot(30.6, 35.4, C.navy, 2.6) + F.dot(64.8, 21.7, C.navy, 3) +
        T(68, 12, '8.8 MeV at A = 56', { s: 10, a: 'start' }) + T(54, 66, 'fusion', { s: 10, c: C.ok }) + T(150, 52, 'fission', { s: 10, c: C.bad }) });
  }
  function figTab() {
    return F.svg(180, 100, F.grid(6, 6, [56, 56, 56], 17.5, [['decay', 'A', 'Z'], ['α', 'A − 4', 'Z − 2'], ['β⁻', 'same', 'Z + 1'], ['β⁺', 'same', 'Z − 1'], ['γ', 'same', 'same']], { s: 10 }),
      'what each decay does: alpha lowers A by 4 and Z by 2, beta minus raises Z by 1, beta plus lowers Z by 1, gamma changes neither');
  }
  function figDecay() {
    var p = { x: [0, 4], y: [0, 1.05], bx: 28, by: 12, bw: 150, bh: 80 };
    return F.axes({ w: 190, h: 112, ox: 28, oy: 92, x: ' ', y: 'N', label: 'radioactive decay: the number of undecayed nuclei halves in every half-life',
      extra: F.plot(function (t) { return Math.pow(2, -t); }, p) + F.line(65.5, 92, 65.5, 53.9, { c: C.mut, w: 1, dash: 1 }) + F.line(103, 92, 103, 73, { c: C.mut, w: 1, dash: 1 }) +
        F.line(28, 53.9, 65.5, 53.9, { c: C.mut, w: 1, dash: 1 }) + F.line(28, 73, 103, 73, { c: C.mut, w: 1, dash: 1 }) +
        T(22, 16, 'N₀', { s: 10, a: 'end' }) + T(70, 46, 'N₀/2', { s: 10, a: 'start' }) + T(107, 66, 'N₀/4', { s: 10, a: 'start' }) + M(65.5, 102, 'T½', { s: 11 }) + M(103, 102, '2T½', { s: 11 }) + T(176, 102, 't', { s: 11, c: C.mut }) });
  }
  function figFission() {
    var s = ball(14, 50, 5, 0) + F.arrow(21, 50, 34, 50, { c: C.navy, w: 1.3, h: 4 }) + F.circ(54, 50, 17, { fill: '#ffd9c2', c: C.or, w: 1.4 }) + T(54, 50.5, '²³⁵U', { s: 10 }) +
      F.arrow(74, 50, 98, 50, { c: C.navy, w: 1.6, h: 5 }) + F.circ(124, 28, 11, { fill: '#ffe6d6', c: C.or, w: 1.2 }) + T(124, 28.5, 'Ba', { s: 9.5 }) +
      F.circ(124, 76, 9, { fill: '#ffe6d6', c: C.or, w: 1.2 }) + T(124, 76.5, 'Kr', { s: 9.5 }) +
      F.arrow(140, 50, 172, 36, { c: C.navy, w: 1.1, h: 4 }) + F.arrow(140, 52, 176, 52, { c: C.navy, w: 1.1, h: 4 }) + F.arrow(140, 54, 172, 68, { c: C.navy, w: 1.1, h: 4 }) +
      ball(180, 33, 4, 0) + ball(184, 52, 4, 0) + ball(180, 71, 4, 0) + T(166, 10, '200 MeV', { s: 10, c: C.amber }) + T(170, 92, '3 neutrons', { s: 9.5, b: 0, c: C.ink });
    return F.svg(196, 100, s, 'fission: a slow neutron splits uranium-235 into barium and krypton, three neutrons and about 200 MeV');
  }
  function figFusion() {
    var s = ball(16, 30, 6, 1) + ball(34, 30, 6, 1) + ball(16, 54, 6, 1) + ball(34, 54, 6, 1) + F.arrow(48, 42, 82, 42, { c: C.navy, w: 1.6, h: 5 }) +
      ball(100, 36, 6, 1) + ball(112, 36, 6, 0) + ball(100, 48, 6, 0) + ball(112, 48, 6, 1) + T(25, 76, '4 ¹H', { s: 10.5 }) + T(106, 76, '⁴He', { s: 10.5 }) +
      T(164, 30, '+ 2e⁺ + 2ν', { s: 10 }) + T(164, 54, '26.7 MeV', { s: 10, c: C.amber });
    return F.svg(206, 88, s, 'fusion in the Sun: four hydrogen nuclei join into one helium nucleus with two positrons, two neutrinos and 26.7 MeV');
  }
  function figHub() {
    var s = F.circ(66, 70, 54, { c: C.f3, w: 1.2 }) + F.circ(66, 70, 30, { c: C.f3, w: 1.2 }) + F.dot(66, 16, C.navy, 3.4) + F.dot(96, 70, C.navy, 3.4) + '<circle cx="66" cy="70" r="5" fill="' + C.bad + '"/>' +
      F.line(70, 66, 160, 34, { c: C.mut, w: 0.8, dash: 1 }) + F.line(70, 74, 160, 106, { c: C.mut, w: 0.8, dash: 1 }) + cluster(186, 70, 7) +
      T(66, 136, 'atom: about 10⁻¹⁰ m', { s: 9.5, b: 0, c: C.ink }) + T(186, 122, 'nucleus: fm', { s: 9.5, b: 0, c: C.ink });
    return F.svg(230, 144, s, 'the atom with electrons in Bohr orbits round a tiny nucleus, and the nucleus magnified as a cluster of protons and neutrons');
  }

  window.SX = {
    studio: 'tnphysics12', id: 'u9',

    sheet: {
      title: 'Atomic and Nuclear Physics',
      sub: 'The electron, the atom models, the hydrogen spectrum, the nucleus, radioactivity, fission and fusion, on one page.',
      parts: [
        { name: 'The electron and the atom', panels: [
          { name: 'Thomson’s e/m', fig: figThomson(), f: ['$v = \\dfrac{E}{B}$', '$\\dfrac{e}{m} = \\dfrac{E^2}{2VB^2}$'],
            pts: ['Specific charge $1.76 \\times 10^{11}$ C kg⁻¹', 'Same for every gas and cathode: electrons are in all matter'] },
          { name: 'Millikan’s oil drop', fig: figMillikan(), f: ['$q = ne$', '$e = 1.6 \\times 10^{-19}$ C'],
            pts: ['Charge on every drop is a whole number times $e$: charge is quantised'] },
          { name: 'Rutherford’s model', fig: figRuth(), f: ['$r_0 = \\dfrac{1}{4\\pi\\varepsilon_0}\\dfrac{2Ze^2}{E_k}$', '$b \\propto \\cot\\dfrac{\\theta}{2}$'],
            pts: ['Most alpha particles pass straight: the atom is mostly empty', 'Charge and mass sit in a tiny nucleus', 'Fails: cannot explain stability or line spectra'] },
          { name: 'Bohr’s postulates', fig: figOrbits(), f: ['$mvr = \\dfrac{nh}{2\\pi}$', '$h\\nu = E_m - E_n$'],
            pts: ['Electrons move only in stationary orbits and do not radiate there'] },
          { name: 'Radius, speed, energy', f: ['$r_n = 0.529\\dfrac{n^2}{Z}$ Å', '$v_n = 2.19 \\times 10^{6}\\dfrac{Z}{n}$ m s⁻¹', '$E_n = -13.6\\dfrac{Z^2}{n^2}$ eV'],
            pts: ['Ionisation energy of hydrogen: $13.6$ eV', 'Energy is negative: the electron is bound'] },
          { name: 'Hydrogen spectrum', fig: figLevels(), f: ['$\\dfrac{1}{\\lambda} = R\\left(\\dfrac{1}{n^2} - \\dfrac{1}{m^2}\\right)$', '$R = 1.097 \\times 10^{7}$ m⁻¹'],
            pts: ['Lyman ($n = 1$) ultraviolet; Balmer ($n = 2$) visible', 'Paschen ($3$), Brackett ($4$), Pfund ($5$) infrared'] }
        ] },
        { name: 'The nucleus', panels: [
          { name: 'Size and density', fig: figNuc(), f: ['$R = 1.2\\,A^{1/3}$ fm', '$\\rho \\approx 2.3 \\times 10^{17}$ kg m⁻³'],
            pts: ['Isotopes: same $Z$; isobars: same $A$; isotones: same $N$', 'Density is the same for every nucleus'] },
          { name: 'Binding energy', fig: figBE(), f: ['$\\Delta m = Zm_H + Nm_n - M_A$', '$BE = \\Delta m \\times 931$ MeV ($\\Delta m$ in u)'],
            pts: ['Peak about $8.8$ MeV per nucleon at $A = 56$', 'Fission of heavy and fusion of light nuclei both release energy'] },
          { name: 'Nuclear force', pts: ['Strongest force in nature', 'Short range: only a few fm', 'Attractive and charge independent: same for p-p, n-n and n-p'] },
          { name: 'Radioactive decay', fig: figTab(),
            pts: ['Beta-minus also gives an antineutrino; beta-plus a neutrino', 'Gamma: an excited nucleus drops to a lower level'] },
          { name: 'Decay law', fig: figDecay(), f: ['$N = N_0e^{-\\lambda t}$, $R = \\lambda N$', '$T_{1/2} = \\dfrac{0.6931}{\\lambda}$, $\\tau = \\dfrac{1}{\\lambda} = 1.443\\,T_{1/2}$', '$N = \\dfrac{N_0}{2^n}$ after $n$ half-lives'],
            pts: ['Activity in becquerel; $1$ Ci $= 3.7 \\times 10^{10}$ Bq', 'Carbon dating: $^{14}$C half-life $5730$ years'] },
          { name: 'Fission and the reactor', fig: figFission(), f: ['$^{235}_{92}\\text{U} + {}^{1}_{0}n \\to {}^{141}_{56}\\text{Ba} + {}^{92}_{36}\\text{Kr} + 3\\,{}^{1}_{0}n + Q$'],
            pts: ['About $200$ MeV per fission; extra neutrons give a chain reaction', 'Moderator slows neutrons (water, heavy water, graphite); control rods absorb them (cadmium, boron)'] },
          { name: 'Fusion and particles', fig: figFusion(), f: ['$4\\,{}^{1}_{1}\\text{H} \\to {}^{4}_{2}\\text{He} + 2e^{+} + 2\\nu + 26.7$ MeV'],
            pts: ['Needs about $10^{7}$ K: the energy source of stars', 'Protons and neutrons are made of quarks; electrons and neutrinos are leptons'] }
        ] }
      ],
      boxes: [
        { kind: 'trick', title: 'Quick tricks', items: ['Hydrogen-like ion: energy times $Z^2$, radius divided by $Z$', 'Decay: if $t/T_{1/2}$ is whole, just halve that many times', 'Binding energy: use atomic masses with $m_H$, then multiply by $931$'] },
        { kind: 'mistake', title: 'Common mistakes', items: ['Writing $Ze^2$ instead of $2Ze^2$ for closest approach', 'Forgetting $Z^2$ for He⁺ and Li²⁺', 'Taking $R \\propto A$ instead of $A^{1/3}$', 'Calling the moderator a neutron absorber', 'Leaving out the antineutrino in beta-minus decay'] },
        { kind: 'key', title: 'Values to know', items: ['$1$ u $= 931$ MeV', '$m_H = 1.007825$ u, $m_n = 1.008665$ u', 'Bohr radius $0.529$ Å; ground state $-13.6$ eV'] }
      ]
    },

    tips: {
      title: 'Atomic and Nuclear Physics',
      tagline: 'From the electron inward: orbits outside, binding and decay inside.',
      about: { text: 'Thomson and Millikan found the <b>electron</b>, Rutherford found the <b>nucleus</b>, and Bohr fixed the orbits so the atom gives sharp spectral lines. Inside, the nucleus is held by the <b>binding energy</b> $\\Delta m c^2$; unstable nuclei <b>decay</b>, heavy ones can split and light ones can fuse.', fig: figOrbits() },
      example: { text: 'In Thomson’s experiment $E = 2 \\times 10^{4}$ V m⁻¹ and $B = 1 \\times 10^{-3}$ T keep the beam straight. Then $v = \\dfrac{E}{B} = \\dfrac{2 \\times 10^{4}}{10^{-3}} = 2 \\times 10^{7}$ m s⁻¹.', fig: figThomson() },
      remember: ['Bohr energies are negative; ionisation energy is positive', 'Balance $A$ and $Z$ on both sides of every nuclear equation', 'Mass defect in u times $931$ gives MeV'],
      tips: [
        { icon: 'atom', col: 'navy', title: 'Scale the Bohr results', how: '$E_n = -13.6\\dfrac{Z^2}{n^2}$ eV and $r_n = 0.529\\dfrac{n^2}{Z}$ Å. Change $n$ or $Z$ and scale; there is no need to derive again.', fig: figOrbits(),
          ex: ['Hydrogen $n = 2$: $E_2 = -3.4$ eV, $r_2 = 2.116$ Å', 'He⁺ ground state: $E_1 = -13.6 \\times 4 = -54.4$ eV, ionisation $54.4$ eV'] },
        { icon: 'wave', col: 'or', title: 'Wavelength of a line', how: 'Use $\\dfrac{1}{\\lambda} = R\\left(\\dfrac{1}{n^2} - \\dfrac{1}{m^2}\\right)$ with the lower level $n$ fixing the series.', fig: figLevels(),
          ex: ['Balmer first line, $3 \\to 2$: $\\dfrac{1}{\\lambda} = \\dfrac{5R}{36}$, $\\lambda = 656.3$ nm (red)', 'Lyman first line, $2 \\to 1$: $\\lambda = \\dfrac{4}{3R} = 121.5$ nm'] },
        { icon: 'target', col: 'ok', title: 'Closest approach', how: 'All the kinetic energy turns into potential energy: $r_0 = \\dfrac{1}{4\\pi\\varepsilon_0}\\dfrac{2Ze^2}{E_k}$. The alpha particle carries $2e$.', fig: figRuth(),
          ex: ['$5$ MeV alpha on gold, $Z = 79$', '$r_0 = \\dfrac{9 \\times 10^{9} \\times 2 \\times 79 \\times (1.6 \\times 10^{-19})^2}{5 \\times 1.6 \\times 10^{-13}} = 4.55 \\times 10^{-14}$ m'] },
        { icon: 'ruler', col: 'teal', title: 'Cube root for size', how: '$R = 1.2\\,A^{1/3}$ fm. Pick values of $A$ that are perfect cubes and the arithmetic is mental.', fig: figNuc(),
          ex: ['$^{27}$Al: $R = 1.2 \\times 3 = 3.6$ fm; $A = 216$: $R = 7.2$ fm', 'Radii of $A = 27$ and $A = 216$ are in the ratio $1 : 2$'] },
        { icon: 'scale', col: 'vio', title: 'Binding energy in three lines', how: 'Add the masses of the parts with $m_H$ and $m_n$, subtract the atomic mass, multiply by $931$.', fig: figBE(),
          ex: ['$^{4}$He: $\\Delta m = 2(1.007825) + 2(1.008665) - 4.002603 = 0.030377$ u', '$BE = 28.28$ MeV, so $7.07$ MeV per nucleon'] },
        { icon: 'clock', col: 'amber', title: 'Half-lives by halving', how: 'Find $n = \\dfrac{t}{T_{1/2}}$. If it is whole, halve $n$ times; if not, use $N = N_0e^{-\\lambda t}$.', fig: figDecay(),
          ex: ['$80$ g after $3$ half-lives: $\\dfrac{80}{8} = 10$ g left, $\\dfrac{7}{8}$ decayed', '$T_{1/2} = 69.31$ s: $\\lambda = 0.01$ s⁻¹, $\\tau = 100$ s'] },
        { icon: 'leaf', col: 'navy', title: 'Carbon dating', how: 'Compare the activity of $^{14}$C in the old sample with a living one. Each halving of the activity means one more half-life of $5730$ years.', fig: figDecay(),
          ex: ['Activity is $\\dfrac{1}{4}$ of a living sample: $2$ half-lives', 'Age $= 2 \\times 5730 = 11460$ years'] },
        { icon: 'bolt', col: 'or', title: 'Energy from mass', how: 'Q value $= $ (mass before $-$ mass after) $\\times 931$ MeV. For bulk fuel, count the nuclei with Avogadro’s number.', fig: figFission(),
          ex: ['$^{238}$U $\\to$ $^{234}$Th $+$ $^{4}$He: $Q = (238.050788 - 234.043601 - 4.002603) \\times 931 = 4.27$ MeV', '$1$ kg of $^{235}$U: $2.56 \\times 10^{24}$ nuclei $\\times 200$ MeV $= 8.2 \\times 10^{13}$ J'] }
      ],
      types: { title: 'How the +2 paper asks this unit', items: [
        { name: '1 mark', note: 'Isotopes or isobars, $Z^2$ for ions, the role of the moderator', fig: figTab() },
        { name: '2 marks', note: 'Define half-life, mean life, binding energy, impact parameter' },
        { name: '3 marks', note: 'Bohr’s postulates, nuclear force, reactor parts, short numericals', fig: figFission() },
        { name: '5 marks', note: 'Derive $e/m$, Millikan, Bohr radius and energy, the decay law', fig: figMillikan() }
      ] },
      checklist: ['Can you derive $\\dfrac{e}{m} = \\dfrac{E^2}{2VB^2}$ with the diagram?', 'Can you derive the radius and energy of the $n$th Bohr orbit?', 'Can you draw the hydrogen level diagram with the five series?', 'Can you work out a binding energy from atomic masses?', 'Can you derive $N = N_0e^{-\\lambda t}$ and $T_{1/2} = \\dfrac{0.6931}{\\lambda}$?'],
      motto: 'Balance A and Z, then count the energy.'
    },

    map: {
      title: 'Atomic and Nuclear Physics',
      theme: 'From the electron to the nucleus',
      big: 'The atom is a tiny, heavy nucleus with electrons in fixed Bohr orbits; jumps between orbits give the line spectrum. The nucleus is held together by a binding energy $\\Delta m c^2$, and changes in it, by decay, fission or fusion, release far more energy per atom than any chemical change.',
      hub: { name: 'Atom and nucleus', fig: figHub(), f: ['$E_n = -13.6\\dfrac{Z^2}{n^2}$ eV', '$BE = \\Delta m \\times 931$ MeV', '$N = N_0e^{-\\lambda t}$'] },
      nodes: [
        { name: 'The electron', fig: figThomson(), key: '$\\dfrac{e}{m} = 1.76 \\times 10^{11}$ C kg⁻¹', note: 'Thomson and Millikan.' },
        { name: 'Rutherford’s nucleus', fig: figRuth(), key: '$r_0 \\propto \\dfrac{Z}{E_k}$', note: 'Mostly empty atom, tiny core.' },
        { name: 'Bohr model', fig: figOrbits(), key: '$mvr = \\dfrac{nh}{2\\pi}$', note: 'Fixed orbits, no radiation.' },
        { name: 'Hydrogen spectrum', fig: figLevels(), key: '$h\\nu = E_m - E_n$', note: 'Lyman, Balmer, Paschen and more.' },
        { name: 'The nucleus', key: '$R = 1.2\\,A^{1/3}$ fm', note: 'Same density for all.' },
        { name: 'Binding energy', fig: figBE(), key: '$8.8$ MeV at $A = 56$', note: 'Mass defect times $931$.' },
        { name: 'Radioactivity', fig: figDecay(), key: '$T_{1/2} = \\dfrac{0.6931}{\\lambda}$', note: 'Alpha, beta and gamma decay.' },
        { name: 'Fission and fusion', fig: figFission(), key: '$200$ MeV per fission', note: 'Reactors and stars.' }
      ],
      links: [[0, 1, 'electrons inside atoms led to'], [1, 2, 'stability problem solved by'], [2, 3, 'jumps between orbits give'], [4, 5, 'mass defect gives'], [5, 7, 'the curve explains'], [4, 6, 'unstable nuclei show']],
      flow: { title: 'How to solve a decay problem', steps: ['Write the data: $N_0$, $t$, $T_{1/2}$ or $\\lambda$', 'Find $\\lambda = \\dfrac{0.6931}{T_{1/2}}$ if needed', 'If $t/T_{1/2}$ is whole, use $N = \\dfrac{N_0}{2^n}$', 'Otherwise use $N = N_0e^{-\\lambda t}$', 'Activity $R = \\lambda N$ in becquerel'] },
      numbers: [['$13.6$ eV', 'ionisation energy of hydrogen'], ['$0.529$ Å', 'Bohr radius'], ['$931$ MeV', 'energy of $1$ u'], ['$8.8$ MeV', 'peak binding energy per nucleon'], ['$200$ MeV', 'energy per fission'], ['$5730$ years', 'half-life of $^{14}$C']],
      connect: { before: ['Unit 3: magnetic force on a charge', 'Unit 8: photons and X-rays'], after: ['Unit 11: particle physics'] }
    }
  };
})();
