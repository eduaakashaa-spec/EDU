/* Science Studio (TN Class 10), Unit 6 Nuclear Physics: Tips and tricks and Infographic
   (drawn by static/js/studio_extras.js with the figure kit static/js/studio_figs.js; shapes in tools/studio_extras/check.js).
   Tamil Nadu State Board Science, Class 10, Unit 6. The Quick sheet for this unit is its own page (tnscience10_sheet).
   Nuclides are written the textbook way, atomic number below on the left and mass number above on the right: 92U238.
   Every nuclear equation here balances in both A and Z. In the field figure the upper plate is negative. */
(function () {
  var F = window.SX_FIG, C = F.C;
  function n(v) { return Math.round(v * 10) / 10; }
  function T(x, y, t, o) { return F.lab(x, y, t, Object.assign({ s: 11, c: C.navy, b: 1 }, o || {})); }
  function S(x, y, t, o) { return F.lab(x, y, t, Object.assign({ s: 10, c: C.ink, b: 0 }, o || {})); }
  function N(z, x, a) { return '{}_{' + z + '}\\mathrm{' + x + '}^{' + a + '}'; }
  var TO = ' \\rightarrow ';
  // a quadratic curve with an arrowhead along its end tangent
  function curve(p0, p1, p2, c) {
    var dx = p2[0] - p1[0], dy = p2[1] - p1[1], L = Math.sqrt(dx * dx + dy * dy);
    return F.path('M' + p0[0] + ' ' + p0[1] + ' Q' + p1[0] + ' ' + p1[1] + ' ' + p2[0] + ' ' + p2[1], { c: c, w: 1.8 }) + F.arrow(n(p2[0] - 6 * dx / L), n(p2[1] - 6 * dy / L), p2[0], p2[1], { c: c, w: 1.8, h: 6 });
  }
  function ball(x, y, r, t, fill, fs) { return F.circ(x, y, r, { fill: fill, c: C.navy, w: 1.3 }) + (t ? F.lab(x, y + 0.5, t, { s: fs || 9, b: 1, c: C.navy }) : ''); }

  // ---- figures (each a function: call it where it is shown)
  function figField() {
    var s = F.rect(8, 50, 22, 28, { fill: '#9aa6bf', c: C.ink, w: 1.3 }) + F.rect(70, 12, 100, 6, { fill: '#dde7fb', c: C.navy, w: 1.2 }) + F.rect(70, 110, 100, 6, { fill: '#ffd9d0', c: C.bad, w: 1.2 });
    s += T(62, 15, '−', { s: 13, a: 'end' }) + T(62, 113, '+', { s: 13, c: C.bad, a: 'end' });
    s += F.arrow(30, 64, 190, 64, { c: C.ink, w: 1.8, h: 6 }) + curve([30, 64], [120, 64], [188, 40], C.or) + curve([30, 64], [90, 64], [128, 104], C.blue);
    s += T(182, 30, 'α', { s: 12, c: C.or }) + T(186, 54, 'γ', { s: 12, c: C.ink }) + T(140, 98, 'β', { s: 12, c: C.blue });
    s += S(19, 92, 'source', { s: 9, c: C.mut });
    return F.svg(200, 124, s, 'alpha, beta and gamma rays in an electric field: alpha bends a little towards the negative plate, beta bends more towards the positive plate, gamma goes straight');
  }
  function figPenetrate() {
    var s = F.rect(6, 22, 18, 76, { fill: '#9aa6bf', c: C.ink, w: 1.3 });
    s += F.rect(52, 12, 3, 92, { fill: '#ffffff', c: C.mut, w: 1 }) + F.rect(104, 12, 8, 92, { fill: '#d9dee9', c: C.navy, w: 1.2 }) + F.rect(146, 12, 18, 92, { fill: '#8e97a8', c: C.ink, w: 1.2 });
    s += F.arrow(24, 32, 50, 32, { c: C.or, w: 2, h: 6 }) + F.arrow(24, 60, 102, 60, { c: C.blue, w: 2, h: 6 }) + F.line(24, 88, 146, 88, { c: C.ink, w: 2 }) + F.arrow(164, 88, 194, 88, { c: C.ink, w: 1.2, h: 5 });
    s += T(34, 24, 'α', { s: 11, c: C.or }) + T(34, 52, 'β', { s: 11, c: C.blue }) + T(34, 80, 'γ', { s: 11, c: C.ink });
    s += S(53.5, 116, 'paper', { s: 9, b: 1, c: C.navy }) + S(108, 116, 'aluminium', { s: 9, b: 1, c: C.navy }) + S(155, 116, 'lead', { s: 9, b: 1, c: C.navy }) + S(182, 100, 'weaker', { s: 9, c: C.mut });
    return F.svg(200, 122, s, 'penetrating power: alpha is stopped by a sheet of paper, beta by a few millimetres of aluminium, gamma passes through and is only weakened by thick lead');
  }
  // A against Z: x = 40 + 34 (Z - 89), y = 120 - 13 (A - 232)
  function figDecay() {
    function P(z, a) { return [40 + 34 * (z - 89), 120 - 13 * (a - 232)]; }
    var u = P(92, 238), th = P(90, 234), pa = P(91, 234), u4 = P(92, 234), s = '';
    s += F.arrow(32, 120, 194, 120, { c: C.mut, w: 1.2, h: 6 }) + F.arrow(32, 120, 32, 8, { c: C.mut, w: 1.2, h: 6 });
    [90, 91, 92].forEach(function (z) { var x = P(z, 232)[0]; s += F.line(x, 120, x, 124, { c: C.mut, w: 1 }) + S(x, 132, String(z), { s: 9, c: C.mut }); });
    [234, 238].forEach(function (a) { var y = P(89, a)[1]; s += F.line(29, y, 32, y, { c: C.mut, w: 1 }) + S(27, y, String(a), { s: 9, c: C.mut, a: 'end' }); });
    s += F.arrow(u[0] - 4, u[1] + 3, th[0] + 4, th[1] - 3, { c: C.or, w: 1.8, h: 6 }) + F.arrow(th[0] + 5, th[1], pa[0] - 5, pa[1], { c: C.blue, w: 1.8, h: 6 }) + F.arrow(pa[0] + 5, pa[1], u4[0] - 5, u4[1], { c: C.blue, w: 1.8, h: 6 });
    [u, th, pa, u4].forEach(function (p) { s += F.dot(p[0], p[1], C.navy, 3.4); });
    s += S(u[0] + 8, u[1], '₉₂U²³⁸', { a: 'start', b: 1, c: C.navy }) + S(th[0], th[1] + 13, '₉₀Th', { b: 1, c: C.navy, s: 9.5 }) + S(pa[0], pa[1] + 13, '₉₁Pa', { b: 1, c: C.navy, s: 9.5 }) + S(u4[0] + 8, u4[1], '₉₂U²³⁴', { a: 'start', b: 1, c: C.navy });
    s += T(100, 58, 'α', { s: 12, c: C.or }) + T((th[0] + pa[0]) / 2, th[1] + 13, 'β', { s: 11, c: C.blue }) + T((pa[0] + u4[0]) / 2, th[1] + 13, 'β', { s: 11, c: C.blue });
    s += S(192, 110, 'Z', { a: 'end', b: 1, c: C.mut }) + S(40, 12, 'A', { a: 'start', b: 1, c: C.mut });
    return F.svg(200, 140, s, 'a decay chart of mass number A against atomic number Z: alpha decay takes U-238 to Th-234, down 4 and left 2; two beta decays step right to Pa-234 and U-234, an isotope of the parent');
  }
  function figFission(big) {
    var s = F.dot(12, 62, C.navy, 3.5) + S(12, 50, 'n', { b: 1, c: C.navy }) + F.arrow(17, 62, 38, 62, { c: C.navy, w: 1.4, h: 5 });
    s += ball(58, 62, 18, 'U-235', '#ffe2cc', 9);
    s += F.arrow(78, 54, 112, 36, { c: C.or, w: 1.6, h: 5 }) + F.arrow(78, 70, 112, 88, { c: C.or, w: 1.6, h: 5 });
    s += ball(128, 30, 14, '', '#dde7fb') + ball(128, 94, 12, '', '#dff3e8') + S(146, 22, 'Ba-141', { a: 'start', b: 1, c: C.navy, s: 9.5 }) + S(144, 104, 'Kr-92', { a: 'start', b: 1, c: C.ok, s: 9.5 });
    [[160, 48], [170, 62], [160, 76]].forEach(function (p) { s += F.arrow(140, 62, p[0] - 4, p[1] - (p[1] - 62) * 0.15, { c: C.mut, w: 1.1, h: 4 }) + F.dot(p[0], p[1], C.navy, 3.2); });
    s += S(184, 62, '3 n', { b: 1, c: C.navy, s: 9.5 }) + T(100, 118, big ? 'about 200 MeV per fission' : 'about 200 MeV', { s: 10, c: C.or });
    return F.svg(200, 124, s, 'nuclear fission: a slow neutron splits uranium-235 into barium-141 and krypton-92, setting free 3 neutrons and about 200 MeV of energy');
  }
  function figChain() {
    var s = F.dot(10, 64, C.navy, 3) + F.arrow(14, 64, 28, 64, { c: C.navy, w: 1.2, h: 4 }) + ball(38, 64, 9, '', '#ffe2cc'), ys = [24, 64, 104];
    ys.forEach(function (y) {
      s += F.arrow(47, 64, 78, y + (64 - y) * 0.12, { c: C.mut, w: 1.1, h: 4 }) + ball(88, y, 9, '', '#ffe2cc');
      [-14, 0, 14].forEach(function (d) { s += F.arrow(97, y, 126, y + d * 0.9, { c: C.mut, w: 1, h: 3.5 }) + F.dot(130, y + d, C.navy, 2.6); });
    });
    s += S(38, 82, 'U-235', { s: 9, c: C.navy, b: 1 }) + T(100, 132, '1 → 3 → 9 neutrons: a chain', { s: 10, c: C.or }) + S(166, 40, 'each can', { s: 9, c: C.mut }) + S(166, 52, 'split more', { s: 9, c: C.mut });
    return F.svg(200, 140, s, 'a chain reaction: one neutron splits a uranium-235 nucleus and sets free three neutrons; each splits another nucleus, giving nine neutrons, and so on');
  }
  function figFusion() {
    var s = ball(26, 36, 11, '₁H²', '#dde7fb', 9) + ball(26, 88, 13, '₁H³', '#dde7fb', 9);
    s += F.arrow(38, 42, 90, 58, { c: C.or, w: 1.6, h: 5 }) + F.arrow(40, 82, 90, 68, { c: C.or, w: 1.6, h: 5 }) + ball(108, 62, 15, '₂He⁴', '#ffe2cc', 9);
    s += F.arrow(124, 56, 158, 38, { c: C.mut, w: 1.2, h: 4 }) + F.dot(164, 35, C.navy, 3.4) + S(176, 35, 'n', { b: 1, c: C.navy, a: 'start' });
    s += T(156, 82, '+ 17.6 MeV', { s: 10.5, c: C.or }) + S(100, 112, 'light nuclei join; about 10⁷ K', { s: 9.5, c: C.ink });
    return F.svg(200, 118, s, 'nuclear fusion: deuterium and tritium join to form helium-4 and a neutron, setting free 17.6 MeV; it needs a temperature of about ten million kelvin');
  }
  function figReactor() {
    var s = F.rect(6, 18, 118, 104, { fill: '#b8bfcc', c: C.ink, w: 1.3 }) + F.rect(18, 30, 94, 80, { fill: '#e3effd', c: C.navy, w: 1.2 }), x;
    [28, 52, 76, 100].forEach(function (x) { s += F.rect(x - 3, 50, 6, 56, { fill: C.or, c: C.or, w: 1 }); });
    [40, 64, 88].forEach(function (x) { s += F.rect(x - 2.5, 20, 5, 62, { fill: C.ink, c: C.ink, w: 1 }); });
    s += F.path('M112 46 L148 46', { c: C.blue, w: 3 }) + F.path('M148 92 L112 92', { c: C.blue, w: 3 }) + F.arrow(126, 46, 140, 46, { c: '#ffffff', w: 1.2, h: 4 }) + F.arrow(140, 92, 126, 92, { c: '#ffffff', w: 1.2, h: 4 });
    s += F.rect(148, 38, 44, 62, { fill: '#f4f6fa', c: C.navy, w: 1.3, r: 4 }) + S(170, 69, 'steam', { b: 1, c: C.navy, s: 9.5 }) + F.arrow(170, 38, 170, 20, { c: C.mut, w: 1.3, h: 5 }) + S(170, 12, 'to turbine', { s: 9, c: C.mut });
    s += T(64, 10, 'control rods', { s: 9.5, c: C.ink });
    s += F.rect(8, 130, 8, 8, { fill: C.or, c: C.or, w: 1 }) + S(20, 134, 'fuel', { a: 'start', s: 9 }) + F.rect(52, 130, 8, 8, { fill: '#e3effd', c: C.navy, w: 1 }) + S(64, 134, 'moderator', { a: 'start', s: 9 }) + F.rect(124, 130, 8, 8, { fill: '#b8bfcc', c: C.ink, w: 1 }) + S(136, 134, 'shield', { a: 'start', s: 9 });
    s += F.line(8, 148, 16, 148, { c: C.blue, w: 3 }) + S(20, 148, 'coolant', { a: 'start', s: 9 }) + F.rect(70, 144, 8, 8, { fill: C.ink, c: C.ink, w: 1 }) + S(82, 148, 'control rods', { a: 'start', s: 9 });
    return F.svg(200, 156, s, 'a nuclear reactor: fuel rods sit in a moderator inside a thick shield; control rods go in from the top; a coolant carries heat out to make steam for the turbine');
  }
  function figUnits() {
    return F.svg(200, 104, F.grid(4, 6, [112, 80], 20, [['unit', 'per second'], ['1 curie (Ci)', '3.7 × 10¹⁰'], ['1 rutherford (Rd)', '10⁶'], ['1 becquerel (Bq)', '1']], { s: 10 }) + S(100, 97, 'SI unit: becquerel', { s: 9.5, b: 1, c: C.or }),
      'units of radioactivity in disintegrations per second: 1 curie is 3.7 times 10 to the 10, 1 rutherford is 10 to the 6, 1 becquerel is 1');
  }

  window.SX = {
    studio: 'tnscience10', id: 'u6',

    tips: {
      title: 'Nuclear Physics',
      tagline: 'Balance the top and the bottom: every nuclear sum is bookkeeping with A and Z.',
      about: { text: 'Heavy, unstable nuclei break up by themselves and give out <b>α, β and γ rays</b>: this is <b>radioactivity</b>. A light nucleus can be made radioactive by bombarding it (<b>artificial radioactivity</b>). When a heavy nucleus splits (<b>fission</b>) or light nuclei join (<b>fusion</b>), a little mass is lost and appears as energy, $E = mc^2$. A <b>nuclear reactor</b> controls fission to make electricity, and radioisotopes are used in medicine, farming and industry.', fig: figField() },
      example: { text: 'Check the fission of uranium-235: $' + N(92, 'U', 235) + ' + ' + N(0, 'n', 1) + TO + N(56, 'Ba', 141) + ' + ' + N(36, 'Kr', 92) + ' + 3\\,' + N(0, 'n', 1) + '$. Mass numbers: $235 + 1 = 236$ and $141 + 92 + 3 = 236$. Atomic numbers: $92 + 0 = 92$ and $56 + 36 + 0 = 92$. It balances, and about $200$ MeV is set free.', fig: figFission() },
      remember: ['α: A falls by 4 and Z by 2. β: A stays, Z rises by 1. γ: no change', 'More ionising means less penetrating: α most ionising, γ most penetrating', 'Moderator slows the neutrons; control rods absorb them'],
      tips: [
        { icon: 'scale', col: 'navy', title: 'Balance the top and the bottom', how: 'In every nuclear equation the mass numbers (top) add up the same on both sides, and so do the atomic numbers (bottom). A neutron is $' + N(0, 'n', 1) + '$, a β particle $' + N(-1, 'e', 0) + '$, a positron $' + N('+1', 'e', 0) + '$.', fig: figFusion(),
          ex: ['$' + N(5, 'B', 10) + ' + ' + N(2, 'He', 4) + TO + N(7, 'N', 13) + ' + ' + N(0, 'n', 1) + '$: $14 = 14$, $7 = 7$', '$' + N(1, 'H', 2) + ' + ' + N(1, 'H', 3) + TO + N(2, 'He', 4) + ' + ' + N(0, 'n', 1) + '$: $5 = 5$, $2 = 2$'] },
        { icon: 'split', col: 'or', title: 'Alpha minus 4, minus 2; beta plus 1', how: 'α decay: the new element is two places back in the periodic table. β decay: a neutron becomes a proton, so it moves one place on. γ emission changes neither A nor Z (Soddy and Fajans).', fig: figDecay(),
          ex: ['$' + N(92, 'U', 238) + TO + N(90, 'Th', 234) + ' + ' + N(2, 'He', 4) + '$', '$' + N(90, 'Th', 234) + TO + N(91, 'Pa', 234) + ' + ' + N(-1, 'e', 0) + '$'] },
        { icon: 'sigma', col: 'vio', title: 'Counting α and β in a series', how: 'Only α changes A, so number of α $= \\dfrac{A_1 - A_2}{4}$. Then work out Z after the α decays; each β adds 1 to reach the final Z. One α and two β give an isotope of the parent.', fig: figDecay(),
          ex: ['$' + N(92, 'U', 238) + TO + N(82, 'Pb', 206) + '$: α $= \\dfrac{238 - 206}{4} = 8$', 'Z after 8 α $= 92 - 16 = 76$, so β $= 82 - 76 = 6$'] },
        { icon: 'layers', col: 'teal', title: 'Paper, aluminium, lead', how: 'α stops at a sheet of paper, β at a few mm of aluminium, and γ needs thick lead or concrete. The order of ionising power is the reverse: α greatest, γ least.', fig: figPenetrate(),
          ex: ['α: a helium nucleus, charge $+2e$, mass about 4 protons', 'γ: an electromagnetic wave, no charge, moves at the speed of light'] },
        { icon: 'magnet', col: 'amber', title: 'Opposite bends in a field', how: 'α and β bend in opposite directions because their charges are opposite. β bends more because it is thousands of times lighter. γ has no charge and goes straight.', fig: figField(),
          ex: ['In an electric field α moves towards the − plate, β towards the + plate', 'All three blacken a photographic plate and make zinc sulphide glow'] },
        { icon: 'clock', col: 'ok', title: 'Curie, rutherford, becquerel', how: 'Activity is the number of nuclei that break up each second. $1$ Ci $= 3.7 \\times 10^{10}$ Bq (the activity of $1$ g of radium), $1$ Rd $= 10^{6}$ Bq, and the becquerel is the SI unit. The roentgen measures exposure, not activity.', fig: figUnits(),
          ex: ['$1$ Ci $= \\dfrac{3.7 \\times 10^{10}}{10^{6}} = 3.7 \\times 10^{4}$ Rd', '$5$ mCi $= 5 \\times 10^{-3} \\times 3.7 \\times 10^{10} = 1.85 \\times 10^{8}$ Bq'] },
        { icon: 'atom', col: 'navy', title: 'Lost mass becomes energy', how: 'The products weigh a little less than what reacted, and the lost mass becomes energy: $E = mc^2$ with $c = 3 \\times 10^{8}$ m/s. In atomic units, $1$ amu of mass gives $931$ MeV, and $1$ MeV $= 1.602 \\times 10^{-13}$ J.', fig: figFission(),
          ex: ['$1$ g of mass: $E = 10^{-3} \\times (3 \\times 10^{8})^2 = 9 \\times 10^{13}$ J', '$200$ MeV $= 200 \\times 1.602 \\times 10^{-13} \\approx 3.2 \\times 10^{-11}$ J per fission'] },
        { icon: 'flame', col: 'or', title: 'Moderator slows, control rod swallows', how: 'In a reactor the fuel (U-235) splits, the moderator (graphite or heavy water) slows the neutrons, the control rods (boron or cadmium) absorb extra neutrons, the coolant carries the heat away and the shield (concrete and lead) stops radiation.', fig: figReactor(),
          ex: ['Uncontrolled fission: atom bomb. Controlled fission: reactor', 'Apsara (Trombay, 1956) was India\'s first reactor; Kalpakkam and Kudankulam are in Tamil Nadu'] }
      ],
      types: { title: 'How the unit is asked in the SSLC paper', items: [
        { name: '1 mark (Part I)', note: 'SI unit of activity, which ray is most penetrating, the moderator, who found radioactivity' },
        { name: '2 marks (Part II)', note: 'Define radioactivity or critical mass; complete or balance a nuclear equation; one use of a radioisotope' },
        { name: '4 marks (Part III)', note: 'α, β and γ compared; fission and fusion compared; radiation hazards and safety', fig: figPenetrate() },
        { name: '7 marks (Part IV)', note: 'Nuclear reactor with a labelled diagram; chain reaction; decay series counts', fig: figReactor() }
      ] },
      checklist: ['Can you balance any nuclear equation in A and Z?', 'Can you write the α, β and γ table row by row?', 'Can you count the α and β decays in a series?', 'Can you compare fission and fusion and give an example of each?', 'Can you draw a reactor and say what each part does?'],
      motto: 'Top numbers balance, bottom numbers balance: then the physics is right.'
    },

    map: {
      title: 'Nuclear Physics',
      theme: 'Unstable nuclei change and release energy',
      big: 'An unstable nucleus breaks up by itself, giving out α, β or γ rays and changing into a new element by fixed rules. Splitting a heavy nucleus or joining light ones turns a little mass into a lot of energy, $E = mc^2$. A chain of fissions, kept under control, runs a nuclear reactor, while radioisotopes serve medicine, farming and industry when handled safely.',
      hub: { name: 'Fission of uranium-235', fig: figFission(1), f: ['$E = mc^2$', '$1$ amu $= 931$ MeV', '$1$ Ci $= 3.7 \\times 10^{10}$ Bq'] },
      nodes: [
        { name: 'Natural radioactivity', fig: figField(), key: 'α, β, γ', note: 'Becquerel, 1896; Pierre and Marie Curie found polonium and radium.' },
        { name: 'Artificial radioactivity', key: '$' + N(5, 'B', 10) + ' + ' + N(2, 'He', 4) + TO + N(7, 'N', 13) + ' + ' + N(0, 'n', 1) + '$', note: 'Irène Curie and Frédéric Joliot, 1934.' },
        { name: 'Properties of the rays', fig: figPenetrate(), key: 'paper, aluminium, lead', note: 'Ionising power falls as penetrating power rises.' },
        { name: 'Decay laws', fig: figDecay(), key: 'α: $-4, -2$; β: $0, +1$', note: 'γ changes neither A nor Z.' },
        { name: 'Mass and energy', key: '$E = mc^2$', note: 'The mass defect appears as energy.' },
        { name: 'Fission and chain reaction', fig: figChain(), key: 'about $200$ MeV each', note: 'Critical mass keeps the chain going.' },
        { name: 'Nuclear fusion', fig: figFusion(), key: '$' + N(1, 'H', 2) + ' + ' + N(1, 'H', 3) + TO + N(2, 'He', 4) + ' + ' + N(0, 'n', 1) + '$', note: '$17.6$ MeV; powers the sun and stars.' },
        { name: 'Reactor, uses and safety', fig: figReactor(), key: 'moderator, control rods', note: 'Co-60, I-131, Na-24, P-32, C-14; lead shields and dosimeters.' }
      ],
      links: [[0, 2, 'gives out three kinds of'], [0, 3, 'changes elements by the'], [1, 0, 'makes light nuclei behave like the'], [4, 5, 'explains the energy of'], [4, 6, 'explains the energy of'], [5, 7, 'controlled, it runs the']],
      flow: { title: 'How to finish a nuclear equation', steps: ['Write the A (top) and Z (bottom) of every particle', 'Add the tops on the left and on the right', 'Add the bottoms on the left and on the right', 'Fill the gap so both sums match', 'Name the element from its Z'] },
      numbers: [['$3.7 \\times 10^{10}$ Bq', 'one curie'], ['$931$ MeV', 'energy of $1$ amu of mass'], ['about $200$ MeV', 'energy per fission of U-235'], ['$17.6$ MeV', 'energy per deuterium and tritium fusion'], ['about $10^{7}$ K', 'temperature fusion needs'], ['$1956$', 'Apsara, India\'s first reactor']],
      connect: { before: ['Class 9: structure of the atom, isotopes and isobars'], after: ['+2 Physics: atomic and nuclear physics in more depth'] }
    }
  };
})();
