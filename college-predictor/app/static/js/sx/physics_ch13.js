/* Physics Studio (Class 12), Chapter 13 Nuclei: Quick sheet, Tips and tricks and Infographic
   (drawn by static/js/studio_extras.js with the figure kit static/js/studio_figs.js; shapes in tools/studio_extras/check.js).
   Scope: the rationalised syllabus (composition and size, nuclear force, mass and energy, mass defect, binding energy per nucleon, fission, fusion).
   Radioactivity and the decay law are enrichment on the chapter page, so they are left out here.
   Constants: 1 u = 1.6605 × 10⁻²⁷ kg = 931.5 MeV/c², m(¹H atom) = 1.007825 u, mₙ = 1.008665 u, R₀ = 1.2 fm. Every figure is a function, so each place gets its own copy. */
(function () {
  var F = window.SX_FIG, C = F.C;
  function T(x, y, t, o) { return F.lab(x, y, t, Object.assign({ s: 11, c: C.navy, b: 1 }, o || {})); }
  function M(x, y, t, o) { return F.mlab(x, y, t, o); }
  // a nucleon: red proton or grey neutron
  function nuc(x, y, p, r) { r = r || 6; return '<circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="' + r + '" fill="' + (p ? '#ffb3b3' : '#cfd6e4') + '" stroke="' + (p ? C.bad : C.mut) + '" stroke-width="1"/>'; }
  // a packed ball of k nucleons around (cx, cy)
  function ball(cx, cy, k, r) {
    var s = '', i, pos = [[0, 0]], ring = 1;
    while (pos.length < k) { var m = 6 * ring; for (i = 0; i < m && pos.length < k; i++) { var a = 2 * Math.PI * i / m + ring * 0.3; pos.push([ring * Math.cos(a), ring * Math.sin(a)]); } ring++; }
    pos.reverse().forEach(function (p, j) { s += nuc(cx + p[0] * r * 1.55, cy + p[1] * r * 1.55, j % 2 === 0, r); });
    return s;
  }
  // a neutron with a short arrow
  function neut(x, y, x2, y2) { return F.arrow(x, y, x2, y2, { c: C.mut, w: 1.2, h: 4 }) + nuc(x, y, 0, 4); }
  function sparks(x, y) { return F.path('M' + x + ' ' + (y - 9) + ' l3 6 l6 -2 l-3 6 l5 4 l-7 0 l-1 7 l-3 -6 l-6 3 l2 -7 l-6 -3 l7 -1 z', { fill: '#ffd27a', c: C.amber, w: 1 }); }
  // binding energy per nucleon against mass number; hi: 0 light end, 1 peak, 2 heavy end, -1 none
  function beCurve(hi, w, h) {
    w = w || 196; h = h || 124; var ox = 32, oy = h - 22, bw = w - ox - 12, bh = oy - 12;
    function X(A) { return ox + A / 250 * bw; } function Y(b) { return oy - b / 10 * bh; }
    var pts = [[2, 1.11], [3, 2.57], [6, 5.33], [12, 7.68], [20, 8.03], [40, 8.55], [56, 8.79], [100, 8.6], [150, 8.3], [200, 7.9], [238, 7.57]].map(function (p) { return [X(p[0]), Y(p[1])]; });
    var s = '';
    if (hi === 0) s += F.rect(ox, 12, X(25) - ox, bh, { fill: 'rgba(26,143,90,.14)', c: 'none', w: 0 }) + T(X(14), oy - 30, 'fusion', { s: 9.5, c: C.ok, a: 'start' });
    if (hi === 1) s += F.rect(X(40), 12, X(90) - X(40), bh, { fill: 'rgba(14,58,138,.12)', c: 'none', w: 0 }) + T(X(65), oy - 30, 'most stable', { s: 9.5, c: C.navy });
    if (hi === 2) s += F.rect(X(170), 12, X(245) - X(170), bh, { fill: 'rgba(255,107,10,.15)', c: 'none', w: 0 }) + T(X(207), oy - 30, 'fission', { s: 9.5, c: C.or });
    s += F.curve(pts, { c: C.or, w: 2 }) + F.dot(X(4), Y(7.07), C.navy, 2.6) + F.line(X(56), Y(8.79), X(56), oy, { c: C.mut, w: 1, dash: 1 }) +
      M(X(56), oy + 10, '56', { s: 10 }) + M(X(238), oy + 10, '238', { s: 10 }) + T(X(4) + 6, Y(7.07) + 10, 'He', { s: 9, a: 'start' });
    return F.axes({ w: w, h: h, ox: ox, oy: oy, x: 'A', y: 'MeV', label: 'binding energy per nucleon against mass number: it rises fast for light nuclei, peaks near 8.8 MeV around A equal to 56, and falls slowly to about 7.6 MeV for uranium',
      extra: s + F.line(ox - 3, Y(8), ox, Y(8), { c: C.mut, w: 1 }) + M(ox - 10, Y(8), '8', { s: 10 }) });
  }

  // ---- figures
  function figComp() {
    return F.svg(190, 100, ball(46, 50, 13, 6) + nuc(118, 30, 1, 6) + T(128, 30, 'proton: Z', { s: 10, a: 'start', c: C.bad }) + nuc(118, 52, 0, 6) + T(128, 52, 'neutron: N', { s: 10, a: 'start', c: C.mut }) +
      T(144, 80, 'A = Z + N', { s: 11.5 }), 'a nucleus packed with protons and neutrons: Z protons, N neutrons and mass number A equal to Z plus N');
  }
  function figIso() {
    return F.svg(200, 98, F.grid(4, 6, [64, 46, 82], 22, [['kind', 'same', 'example'], ['isotopes', 'Z', '¹H, ²H, ³H'], ['isobars', 'A', '³H, ³He'], ['isotones', 'N', '¹⁹⁷Au, ¹⁹⁸Hg']], { s: 10 }),
      'a table: isotopes share Z, isobars share A, isotones share N, with examples');
  }
  function figAmu() {
    var s = '', i;
    for (i = 0; i < 12; i++) s += F.rect(16 + i * 14, 30, 14, 22, { fill: i === 0 ? '#ffd9bd' : C.f1, c: C.navy, w: 1 });
    s += T(100, 16, 'mass of one ¹²C atom', { s: 10.5 }) + F.arrow(23, 74, 23, 56, { c: C.or, w: 1.3, h: 4 }) + T(32, 78, '1 u = one twelfth', { s: 10.5, a: 'start', c: C.or });
    return F.svg(200, 92, s, 'the mass of a carbon-12 atom split into twelve equal parts: one part is one atomic mass unit');
  }
  function figSize() {
    return F.axes({ w: 190, h: 120, ox: 30, oy: 98, x: 'A', y: 'R (fm)', label: 'nuclear radius against mass number: R grows as the cube root of A',
      extra: F.plot(function (A) { return 1.2 * Math.pow(A, 1 / 3); }, { x: [0, 240], y: [0, 8], bx: 30, by: 14, bw: 150, bh: 84 }) + F.dot(30 + 238 / 240 * 150, 98 - 7.44 / 8 * 84, C.navy, 3) +
        T(176, 46, 'U: 7.4 fm', { s: 10, a: 'end' }) + T(110, 72, 'R = 1.2 ∛A fm', { s: 10, c: C.or }) });
  }
  function figDensity() {
    return F.svg(196, 98, ball(30, 48, 4, 5) + ball(84, 48, 13, 5) + ball(152, 48, 30, 5) + T(98, 90, 'same density for all', { s: 10.5 }),
      'small, medium and large nuclei packed in the same way: every nucleus has about the same density');
  }
  function figForce() {
    var ox = 28, z = 46;
    return F.svg(196, 120, F.line(ox, z, 186, z, { c: C.mut, w: 1.2 }) + F.line(ox, 112, ox, 8, { c: C.mut, w: 1.2 }) + '<path d="M188 ' + z + ' l-7 -3.5 v7 z M' + ox + ' 6 l-3.5 7 h7 z" fill="' + C.mut + '"/>' +
      F.curve([[40, 10], [48, 40], [56, 80], [66, 100], [78, 96], [96, 76], [120, 58], [150, 50], [182, 47]], { c: C.or, w: 2 }) + F.line(66, z - 4, 66, 99, { c: C.mut, w: 1, dash: 1 }) +
      T(180, 58, 'r', { c: C.mut, a: 'end' }) + T(ox + 4, 8, 'U', { c: C.mut, a: 'start' }) + M(70, 34, 'r₀ ≈ 0.8 fm', { s: 10.5, a: 'start' }) + T(118, 98, 'attraction', { s: 10, c: C.ok }) + T(52, 16, 'repulsion', { s: 10, c: C.bad, a: 'start' }),
      'potential energy of two nucleons against separation: strongly repulsive closer than about 0.8 fm, attractive a little further out, and almost zero beyond a few femtometres');
  }
  function figMassE() {
    return F.svg(196, 80, F.rect(10, 22, 56, 30, { fill: C.f1, c: C.navy, w: 1.3, r: 4 }) + T(38, 37, '1 u', { s: 13 }) + F.arrow(72, 37, 120, 37, { c: C.or, w: 1.8, h: 6, both: 1 }) + T(96, 24, 'E = mc²', { s: 10.5, c: C.or }) +
      F.rect(126, 22, 64, 30, { fill: '#fff1e5', c: C.or, w: 1.3, r: 4 }) + T(158, 37, '931.5 MeV', { s: 11, c: C.or }) + T(98, 70, 'mass is a form of energy', { s: 10, b: 0, c: C.ink }),
      'one atomic mass unit of mass is equivalent to 931.5 MeV of energy');
  }
  function figDefect() {
    var s = F.poly([[96, 92], [88, 108], [104, 108]], { fill: C.f2, c: C.navy, w: 1.2 }) + F.line(30, 98, 162, 74, { c: C.navy, w: 2 }) +
      F.line(30, 98, 30, 86, { c: C.mut, w: 1 }) + F.line(162, 74, 162, 62, { c: C.mut, w: 1 }) + F.line(14, 86, 46, 86, { c: C.ink, w: 2 }) + F.line(146, 62, 178, 62, { c: C.ink, w: 2 }) +
      nuc(19, 78, 1, 5) + nuc(30, 78, 1, 5) + nuc(41, 78, 0, 5) + nuc(30, 68, 0, 5) + ball(162, 52, 4, 4.5) +
      T(8, 40, 'free nucleons', { s: 10, b: 0, c: C.ink, a: 'start' }) + T(162, 28, 'nucleus', { s: 10, b: 0, c: C.ink }) + T(100, 24, 'ΔM', { c: C.or, s: 12 });
    return F.svg(196, 112, s, 'a balance: two free protons and two free neutrons weigh more than the helium nucleus they make; the difference is the mass defect');
  }
  function figBE() {
    return F.svg(196, 110, F.line(16, 22, 104, 22, { c: C.navy, w: 2 }) + T(110, 22, 'free nucleons', { s: 10, a: 'start' }) + F.line(16, 92, 104, 92, { c: C.navy, w: 2 }) + T(110, 92, 'nucleus', { s: 10, a: 'start' }) +
      F.arrow(60, 90, 60, 25, { c: C.ok, w: 1.6, h: 5, both: 1 }) + T(68, 58, 'Eb = ΔM c²', { s: 11, c: C.ok, a: 'start' }),
      'the nucleus sits lower in energy than its separate nucleons by the binding energy E b, which equals the mass defect times c squared');
  }
  function figFission() {
    var s = neut(10, 54, 30, 54) + ball(56, 54, 19, 4) + F.arrow(84, 54, 104, 54, { c: C.navy, w: 1.6, h: 5 }) +
      ball(128, 30, 10, 3.6) + ball(132, 80, 7, 3.6) + neut(160, 52, 182, 44) + neut(160, 62, 184, 62) + neut(164, 72, 184, 82) + sparks(98, 32) +
      T(56, 96, '²³⁵U', { s: 10.5 }) + T(98, 12, '200 MeV', { s: 10, c: C.amber });
    return F.svg(196, 106, s, 'a slow neutron splits a uranium-235 nucleus into two middle-sized nuclei, two or three neutrons and about 200 MeV of energy');
  }
  function figFusion() {
    var s = ball(26, 34, 2, 5) + F.arrow(40, 40, 64, 50, { c: C.navy, w: 1.4, h: 5 }) + ball(26, 76, 2, 5) + F.arrow(40, 70, 64, 60, { c: C.navy, w: 1.4, h: 5 }) +
      ball(92, 55, 3, 5) + nuc(132, 74, 0, 4) + F.arrow(110, 64, 128, 72, { c: C.mut, w: 1.2, h: 4 }) + sparks(128, 32) +
      T(26, 14, '²H', { s: 10.5 }) + T(26, 96, '²H', { s: 10.5 }) + T(92, 82, '³He', { s: 10.5 }) + T(168, 34, '3.27 MeV', { s: 10, c: C.amber });
    return F.svg(196, 104, s, 'two deuterium nuclei fuse into helium-3 and a neutron, giving out 3.27 MeV');
  }
  function figRadii() {
    return F.svg(196, 92, '<circle cx="46" cy="44" r="18" fill="#ffd0d0" stroke="' + C.bad + '" stroke-width="1.3"/>' + '<circle cx="132" cy="44" r="30" fill="#ffd0d0" stroke="' + C.bad + '" stroke-width="1.3"/>' +
      T(46, 44.5, '²⁷Al', { s: 10 }) + T(132, 44.5, '¹²⁵Te', { s: 10 }) + T(46, 80, '3.6 fm', { s: 10, c: C.or }) + T(132, 86, '6.0 fm', { s: 10, c: C.or }),
      'aluminium-27 and tellurium-125 nuclei: radii 3.6 and 6.0 femtometres, in the ratio 3 to 5');
  }
  function figBalanceEq() {
    return F.svg(206, 84, F.grid(4, 6, [70, 66, 62], 24, [['', 'mass no. A', 'charge Z'], ['before', '235 + 1', '92 + 0'], ['after', '144 + 89 + 3', '56 + 36']], { s: 10 }),
      'checking a fission equation: total mass number 236 and total charge 92 on both sides');
  }

  window.SX = {
    studio: 'physics', id: 'ch13',

    sheet: {
      title: 'Nuclei',
      sub: 'Composition and size of the nucleus, the nuclear force, mass defect, binding energy, fission and fusion, on one page.',
      parts: [
        { name: 'Inside the nucleus', panels: [
          { name: 'Composition', fig: figComp(), f: ['$A = Z + N$', 'Symbol: ${}^{A}_{Z}\\text{X}$'],
            pts: ['Protons (charge $+e$) and neutrons (no charge), together called nucleons', 'Neutron found by Chadwick in 1932', '$Z$ also equals the number of electrons in the neutral atom'] },
          { name: 'Isotopes, isobars, isotones', fig: figIso(), pts: ['Isotopes: same $Z$, so the same chemistry', 'Isobars: same $A$, different elements', 'Isotones: same $N$'] },
          { name: 'Atomic mass unit', fig: figAmu(), f: ['$1\\ \\text{u} = \\dfrac{1}{12}\\, m(^{12}\\text{C}) = 1.6605 \\times 10^{-27}$ kg'],
            pts: ['$m_p = 1.00728$ u, $m_n = 1.00866$ u', 'Hydrogen atom: $1.00783$ u'] },
          { name: 'Size of the nucleus', fig: figSize(), f: ['$R = R_0 A^{1/3}$', '$R_0 = 1.2\\ \\text{fm} = 1.2 \\times 10^{-15}$ m'],
            pts: ['Volume $\\propto R^3 \\propto A$', 'Found from scattering of fast electrons and alpha particles'] },
          { name: 'Nuclear density', fig: figDensity(), f: ['$\\rho = \\dfrac{A m_u}{\\frac{4}{3}\\pi R_0^3 A} \\approx 2.3 \\times 10^{17}\\ \\text{kg/m}^3$'],
            pts: ['The same for every nucleus: $A$ cancels', 'About $10^{14}$ times the density of water'] },
          { name: 'Nuclear force', fig: figForce(), pts: ['Strongest force in nature, far stronger than the Coulomb force', 'Short range: a few fm; repulsive closer than about $0.8$ fm', 'Nearly the same for p-p, n-n and p-n pairs', 'Saturates: a nucleon pulls only on its near neighbours'] }
        ] },
        { name: 'Mass, energy, fission, fusion', panels: [
          { name: 'Mass and energy', fig: figMassE(), f: ['$E = mc^2$', '$1\\ \\text{u} \\times c^2 = 931.5$ MeV'],
            pts: ['$1$ kg is equivalent to $9 \\times 10^{16}$ J', 'Total mass plus energy is conserved'] },
          { name: 'Mass defect', fig: figDefect(), f: ['$\\Delta M = [Zm_p + (A - Z)m_n] - M$'],
            pts: ['A nucleus is lighter than its separate nucleons', 'With atomic masses use $m_H$ for $m_p$: electron masses cancel'] },
          { name: 'Binding energy', fig: figBE(), f: ['$E_b = \\Delta M c^2$', '$E_b$ (MeV) $= \\Delta M$ (u) $\\times 931.5$'],
            pts: ['Energy needed to pull the nucleus fully apart', 'Same energy is given out when the nucleus forms'] },
          { name: 'Binding energy per nucleon', fig: beCurve(-1), f: ['$E_{bn} = \\dfrac{E_b}{A}$'],
            pts: ['About $8$ MeV for $30 \\lt A \\lt 170$; peak about $8.8$ MeV near $A = 56$', 'Low for light nuclei, about $7.6$ MeV for uranium', 'Higher $E_{bn}$ means a more stable nucleus'] },
          { name: 'Nuclear fission', fig: figFission(), f: ['$^{235}\\text{U} + n \\to {}^{144}\\text{Ba} + {}^{89}\\text{Kr} + 3n$'],
            pts: ['A heavy nucleus splits into two middle-sized ones', 'Products have higher $E_{bn}$: about $200$ MeV per fission', 'Extra neutrons can start more fissions'] },
          { name: 'Nuclear fusion', fig: figFusion(), f: ['$^{2}\\text{H} + {}^{2}\\text{H} \\to {}^{3}\\text{He} + n + 3.27$ MeV'],
            pts: ['Light nuclei join into a heavier one', 'Needs a very high temperature to beat the Coulomb repulsion; the Sun\'s core is about $1.5 \\times 10^{7}$ K', 'Powers the Sun: four protons make one helium-4 nucleus, about $26.7$ MeV'] }
        ] }
      ],
      boxes: [
        { kind: 'trick', title: 'Quick tricks', items: ['Mass in u times $931.5$ gives MeV', '$R \\propto A^{1/3}$, so $R_1 : R_2 = (A_1 : A_2)^{1/3}$', 'Energy released $=$ (total $E_b$ after) $-$ (total $E_b$ before)'] },
        { kind: 'mistake', title: 'Common mistakes', items: ['Mixing atomic and nuclear masses in one sum', 'Comparing total $E_b$ instead of $E_b$ per nucleon for stability', 'Thinking a bigger nucleus is denser: density is the same'] },
        { kind: 'key', title: 'Values to know', items: ['$1$ u $= 931.5$ MeV', '$R_0 = 1.2$ fm', '$1$ MeV $= 1.6 \\times 10^{-13}$ J', '$1$ fm $= 10^{-15}$ m'] }
      ]
    },

    tips: {
      title: 'Nuclei',
      tagline: 'A nucleus weighs less than its parts: that missing mass is its glue.',
      about: { text: 'A nucleus holds $Z$ protons and $N$ neutrons in a ball of radius $R_0A^{1/3}$, bound by the short-range <b>nuclear force</b>. It weighs less than its free nucleons; this <b>mass defect</b> times $c^2$ is the binding energy. Moving towards the peak of the $E_b/A$ curve, by fission or fusion, releases energy.', fig: figBE() },
      example: { text: 'Helium-4: $\\Delta M = 2(1.007825) + 2(1.008665) - 4.002603 = 0.030377$ u. $E_b = 0.030377 \\times 931.5 \\approx 28.3$ MeV, which is about $7.07$ MeV per nucleon.', fig: figDefect() },
      remember: ['Work in u and MeV; change to kg and J only if asked', 'Stability goes by binding energy per nucleon, not total', 'Check that $A$ and $Z$ balance in every nuclear equation'],
      tips: [
        { icon: 'bolt', col: 'or', title: 'The 931.5 shortcut', how: 'Never use $c^2$ in SI if the mass is in u: just multiply by $931.5$ to get MeV.', fig: figMassE(),
          ex: ['$\\Delta M = 0.01$ u: $E = 9.315$ MeV', '$1$ mg turned fully to energy: $10^{-6} \\times 9 \\times 10^{16} = 9 \\times 10^{10}$ J'] },
        { icon: 'ruler', col: 'navy', title: 'Size by cube root', how: '$R = 1.2\\, A^{1/3}$ fm. Pick nuclei with $A$ a perfect cube and the arithmetic is instant.', fig: figRadii(),
          ex: ['$^{27}$Al: $R = 1.2 \\times 3 = 3.6$ fm; $^{125}$Te: $1.2 \\times 5 = 6.0$ fm', 'Ratio of radii $3 : 5$, ratio of volumes $27 : 125$'] },
        { icon: 'scale', col: 'ok', title: 'Density is the same', how: 'Mass $\\propto A$ and volume $\\propto A$, so $\\rho = \\dfrac{3m_u}{4\\pi R_0^3}$ for every nucleus.', fig: figDensity(),
          ex: ['$\\rho = \\dfrac{1.66 \\times 10^{-27}}{\\frac{4}{3}\\pi (1.2 \\times 10^{-15})^3} \\approx 2.3 \\times 10^{17}$ kg/m³', 'Density of any two nuclei: ratio $1 : 1$'] },
        { icon: 'sigma', col: 'vio', title: 'Mass defect with atomic masses', how: 'Use $Z \\times m_H + N \\times m_n - M_{atom}$. The $Z$ electrons cancel, so no electron masses are needed.', fig: figDefect(),
          ex: ['$^{16}$O: $8(1.007825) + 8(1.008665) - 15.994915 = 0.137005$ u', '$E_b = 127.6$ MeV, $E_{bn} = 7.98$ MeV'] },
        { icon: 'graph', col: 'teal', title: 'Read the curve for stability', how: 'Higher $E_{bn}$ means more tightly bound. The peak is near iron, so both very light and very heavy nuclei can gain by changing.', fig: beCurve(1),
          ex: ['$^{56}$Fe: $E_{bn} \\approx 8.79$ MeV, among the most stable', '$^{4}$He ($7.07$) is far more tightly bound than $^{2}$H ($1.11$)'] },
        { icon: 'split', col: 'amber', title: 'Fission energy from the curve', how: 'Uranium has $E_{bn} \\approx 7.6$ MeV; its fragments have about $8.5$ MeV. Gain about $0.9$ MeV for each of $236$ nucleons.', fig: figFission(),
          ex: ['$0.9 \\times 236 \\approx 212$, so about $200$ MeV per fission', '$1$ g of $^{235}$U: $2.56 \\times 10^{21}$ nuclei, about $8.2 \\times 10^{10}$ J'] },
        { icon: 'check', col: 'or', title: 'Balance A and Z', how: 'In every nuclear equation the mass numbers add up and the charges add up on both sides. A neutron is $A = 1$, $Z = 0$.', fig: figBalanceEq(),
          ex: ['$^{235}$U $+ n \\to {}^{144}$Ba $+ {}^{89}$Kr $+ xn$: $236 = 233 + x$, so $x = 3$', '$^{235}$U $+ n \\to {}^{140}$Xe $+ {}^{94}$Sr $+ 2n$; charge $54 + 38 = 92$'] },
        { icon: 'flame', col: 'navy', title: 'Q from masses for fusion (enrichment)', how: 'Energy released $=$ (mass before $-$ mass after) $\\times 931.5$ MeV. Positive means energy comes out.', fig: figFusion(),
          ex: ['$^{2}$H $+ {}^{2}$H: $(2 \\times 2.014102 - 3.016029 - 1.008665) \\times 931.5 \\approx 3.27$ MeV', 'Sun: $(4 \\times 1.007825 - 4.002603) \\times 931.5 \\approx 26.7$ MeV'] }
      ],
      types: { title: 'Where nuclear energy comes from', items: [
        { name: 'Fusion', note: 'light nuclei climb the steep left side', fig: beCurve(0) },
        { name: 'Most stable', note: 'peak near $A = 56$', fig: beCurve(1) },
        { name: 'Fission', note: 'heavy nuclei split towards the peak', fig: beCurve(2) }
      ] },
      checklist: ['Can you define isotopes, isobars and isotones with an example each?', 'Can you show that nuclear density does not depend on $A$?', 'Can you list the properties of the nuclear force?', 'Can you find mass defect and binding energy per nucleon from masses?', 'Can you explain fission and fusion from the $E_{bn}$ curve?'],
      motto: 'Missing mass is binding energy.'
    },

    map: {
      title: 'Nuclei',
      theme: 'Missing mass holds the nucleus together',
      big: 'A nucleus is a tiny, very dense ball of protons and neutrons held by the short-range nuclear force. It weighs less than its parts; the mass defect times $c^2$ is its binding energy. Nuclei on either side of the peak near $A = 56$ release energy by fission or fusion.',
      hub: { name: 'Binding energy per nucleon', fig: beCurve(-1, 230, 150), f: ['$E_b = \\Delta M c^2$', '$1\\ \\text{u} = 931.5$ MeV'] },
      nodes: [
        { name: 'Composition', fig: figComp(), key: '$A = Z + N$', note: 'Protons and neutrons are nucleons.' },
        { name: 'Size', fig: figSize(), key: '$R = R_0A^{1/3}$', note: '$R_0 = 1.2$ fm.' },
        { name: 'Density', key: '$2.3 \\times 10^{17}$ kg/m³', note: 'The same for all nuclei.' },
        { name: 'Nuclear force', fig: figForce(), key: 'short range, strong', note: 'Charge-independent; repulsive below $0.8$ fm.' },
        { name: 'Mass defect', fig: figDefect(), key: '$\\Delta M = Zm_p + Nm_n - M$', note: 'Nucleus lighter than its parts.' },
        { name: 'Binding energy', key: '$E_b = \\Delta M \\times 931.5$ MeV', note: 'Work needed to separate all nucleons.' },
        { name: 'Fission', fig: figFission(), key: 'about $200$ MeV', note: 'Heavy nucleus splits towards the peak.' },
        { name: 'Fusion', fig: figFusion(), key: '$4\\,{}^{1}\\text{H} \\to {}^{4}\\text{He}$', note: 'Light nuclei join; powers the stars.' }
      ],
      links: [[1, 2, 'volume $\\propto A$ gives'], [0, 4, 'compare masses for'], [4, 5, 'times $c^2$ gives'], [3, 5, 'is the origin of'], [5, 6, 'gain in $E_{bn}$ drives'], [5, 7, 'gain in $E_{bn}$ drives']],
      flow: { title: 'How to find binding energy', steps: ['Count $Z$ and $N = A - Z$', 'Add $Z m_H + N m_n$ in u', 'Subtract the atomic mass: $\\Delta M$', 'Multiply by $931.5$: $E_b$ in MeV', 'Divide by $A$ for $E_{bn}$'] },
      numbers: [['$931.5$ MeV', 'energy of $1$ u'], ['$1.66 \\times 10^{-27}$ kg', 'one atomic mass unit'], ['$1.2$ fm', 'the constant $R_0$'], ['$2.3 \\times 10^{17}$ kg/m³', 'nuclear density'], ['$8.8$ MeV', 'peak $E_{bn}$, near $A = 56$'], ['$200$ MeV', 'energy per fission of $^{235}$U']],
      connect: { before: ['Chapter 12: Rutherford\'s nucleus', 'Class 11: mass and energy'], after: ['Radioactivity and the decay law (enrichment)', 'Chapter 14: semiconductors'] }
    }
  };
})();
