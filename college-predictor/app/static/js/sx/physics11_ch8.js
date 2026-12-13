/* Physics Studio (Class 11), Chapter 8 Mechanical Properties of Solids: Quick sheet, Tips and tricks and Infographic
   (drawn by static/js/studio_extras.js with the figure kit static/js/studio_figs.js; shapes in tools/studio_extras/check.js).
   Follows the rationalised NCERT text (8.5.4 Poisson's ratio and 8.5.5 energy in a stretched wire are in it); Searle's determination of Y,
   dropped from the rationalised book, is marked as enrichment.
   g = 9.8 m/s²; Y for steel 2.0 × 10¹¹ Pa, B for water 2.2 × 10⁹ Pa, G for lead 5.6 × 10⁹ Pa (NCERT values). */
(function () {
  var F = window.SX_FIG, C = F.C;
  function T(x, y, t, o) { return F.lab(x, y, t, Object.assign({ s: 11, c: C.navy, b: 1 }, o || {})); }
  function M(x, y, t, o) { return F.mlab(x, y, t, o); }
  function hatchTop(x1, x2, y) { var s = F.line(x1, y, x2, y, { c: C.ink, w: 2 }), x; for (x = x1 + 4; x <= x2; x += 8) s += F.line(x, y, x + 5, y - 6, { c: C.mut, w: 1 }); return s; }

  // ---- figures
  // elastic body returns, plastic body stays deformed
  function figElastic() {
    var s = F.line(14, 14, 14, 70, { c: C.ink, w: 2 }) + F.spring(14, 30, 86, { k: 7 }) + F.vec(86, 30, 104, 30, 'F', { oy: -9 }) +
      F.spring(14, 58, 66, { k: 7 }) + T(50, 80, 'elastic: back to', { s: 9.5, b: 0, c: C.ink }) + T(50, 92, 'its length', { s: 9.5, b: 0, c: C.ink }) +
      '<path d="M128 40 Q150 22 172 40 L172 54 L128 54 Z" fill="' + C.or2 + '" stroke="' + C.or + '" stroke-width="1.4"/>' + '<ellipse cx="150" cy="54" rx="26" ry="5" fill="' + C.or2 + '" stroke="' + C.or + '" stroke-width="1.4"/>' +
      F.ground(118, 184, 60) + T(150, 80, 'plastic: keeps', { s: 9.5, b: 0, c: C.ink }) + T(150, 92, 'its new shape', { s: 9.5, b: 0, c: C.ink }) + T(150, 14, 'putty', { s: 10, c: C.or });
    return F.svg(195, 100, s, 'a spring returns to its length when the force is removed, so it is elastic; squashed putty keeps its new shape, so it is plastic');
  }
  // the three kinds of stress: a fragment shifted right by dx, or a whole figure
  function stressBody(k, dx) {
    var X = function (x) { return x + dx; }, s = '';
    if (k === 'tensile') s = F.rect(X(22), 26, 46, 14, { fill: C.f1, c: C.navy }) + F.vec(X(68), 33, X(86), 33, '') + F.vec(X(22), 33, X(4), 33, '') + T(X(78), 20, 'F', { c: C.or, it: 1 }) + T(X(12), 20, 'F', { c: C.or, it: 1 });
    if (k === 'shear') s = F.ground(X(14), X(76), 50) + '<path d="M' + X(22) + ' 50 L' + X(28) + ' 18 L' + X(72) + ' 18 L' + X(66) + ' 50 Z" fill="' + C.f1 + '" stroke="' + C.navy + '" stroke-width="1.6"/>' + F.rect(X(22), 18, 44, 32, { c: C.f3, w: 1, dash: 1 }) + F.vec(X(36), 10, X(64), 10, '') + T(X(74), 10, 'F', { c: C.or, it: 1 });
    if (k === 'hydraulic') s = F.rect(X(30), 18, 30, 30, { fill: C.f1, c: C.navy }) + F.arrow(X(45), 2, X(45), 15, { c: C.or, h: 5 }) + F.arrow(X(45), 64, X(45), 51, { c: C.or, h: 5 }) + F.arrow(X(12), 33, X(27), 33, { c: C.or, h: 5 }) + F.arrow(X(78), 33, X(63), 33, { c: C.or, h: 5 });
    return s;
  }
  function stressFig(k) {
    return F.svg(90, 66, stressBody(k, 0), { tensile: 'tensile stress: equal forces pull a rod along its length', shear: 'shearing stress: a force along the top face shifts it over the fixed bottom face', hydraulic: 'hydraulic stress: a fluid presses equally at right angles on every face' }[k]);
  }
  function figStress() {
    return F.svg(280, 92, stressBody('tensile', 0) + stressBody('shear', 95) + stressBody('hydraulic', 190) + T(45, 84, 'tensile', { s: 10 }) + T(140, 84, 'shearing', { s: 10 }) + T(235, 84, 'hydraulic', { s: 10 }),
      'the three kinds of stress: tensile along the length, shearing along a face, and hydraulic pressing on every face');
  }
  // longitudinal strain: a rod stretched by delta L
  function figStrain() {
    var s = F.line(14, 10, 14, 92, { c: C.ink, w: 2 }) + F.rect(14, 22, 110, 12, { fill: C.f1, c: C.navy }) + F.rect(14, 58, 132, 12, { fill: C.or2, c: C.or }) +
      F.vec(146, 64, 168, 64, 'F', { oy: -9 }) + F.arrow(14, 44, 124, 44, { c: C.mut, w: 1, both: 1, h: 4 }) + M(69, 52, 'L', { s: 11 }) +
      F.line(124, 34, 124, 82, { c: C.mut, w: 1, dash: 1 }) + F.arrow(124, 80, 146, 80, { c: C.mut, w: 1, both: 1, h: 4 }) + M(135, 90, 'ΔL', { s: 11 }) +
      T(100, 104, 'strain = ΔL / L (no unit)', { s: 10, b: 0, c: C.ink });
    return F.svg(190, 112, s, 'a rod of length L stretched by delta L: the longitudinal strain is delta L over L and has no unit');
  }
  // Hooke's law: straight line, slope = modulus
  function figHooke() {
    return F.axes({ w: 190, h: 118, ox: 30, oy: 98, x: 'strain', y: 'stress', label: 'stress against strain is a straight line for small strains; its slope is the modulus of elasticity',
      extra: F.line(30, 98, 150, 26, { c: C.or, w: 2.2 }) + F.line(90, 62, 130, 62, { c: C.mut, w: 1, dash: 1 }) + F.line(130, 62, 130, 38, { c: C.mut, w: 1, dash: 1 }) +
        T(132, 72, 'slope = modulus', { s: 10, c: C.navy }) + T(80, 34, 'stress ∝ strain', { s: 10, c: C.or }) });
  }
  // the stress-strain curve of a metal, drawn as a teaching shape
  function curveBody(big) {
    var k = big ? 1.2 : 1, P = function (x, y) { return [30 * k + (x - 30) * k, 105 * k - (105 - y) * k]; };
    var O = P(30, 105), A = P(70, 45), B = P(78, 38), D = P(140, 20), E = P(172, 32), Cc = P(110, 25.5), s = '';
    s += F.line(O[0], O[1], A[0], A[1], { c: C.or, w: 2.2 }) + F.curve([A, B, P(95, 30), Cc, P(125, 21.5), D, P(158, 24), E], { c: C.or, w: 2.2 });
    var u = P(57.3, 105); s += F.line(Cc[0], Cc[1], u[0], u[1], { c: C.mut, w: 1, dash: 1 });
    [['A', A, -8, -4], ['B', B, -8, -6], ['D', D, 0, -9], ['E', E, 8, -6]].forEach(function (p) { s += F.dot(p[1][0], p[1][1], C.navy, 2.8) + T(p[1][0] + p[2], p[1][1] + p[3], p[0], { s: 10.5 }); });
    s += T(P(61, 54)[0], P(61, 54)[1], 'elastic', { s: 9.5, b: 0, c: C.ok, a: 'end' }) + T(P(130, 55)[0], P(130, 55)[1], 'plastic', { s: 9.5, b: 0, c: C.bad });
    s += T(u[0] + 16, u[1] - 7, 'set', { s: 9, b: 0, c: C.mut });
    return s;
  }
  function figCurve() {
    return F.axes({ w: 200, h: 126, ox: 30, oy: 105, x: 'strain', y: 'stress', label: 'stress-strain curve of a metal: straight up to the proportional limit A, yield point B, ultimate strength D and fracture at E; unloading from the plastic region leaves a permanent set',
      extra: curveBody(0) });
  }
  // a loaded wire: Young's modulus
  function figWire() {
    var s = hatchTop(30, 90, 12) + F.line(60, 12, 60, 80, { c: C.ink, w: 1.4 }) + F.block(46, 80, 28, 22, 'M') + F.vec(60, 102, 60, 116, 'Mg', { ox: 14, oy: -6 }) +
      F.line(70, 12, 76, 12, { c: C.mut, w: 1 }) + F.arrow(80, 14, 80, 78, { c: C.mut, w: 1, both: 1, h: 4 }) + M(88, 46, 'L', { s: 11, a: 'start' }) +
      T(150, 40, 'radius r', { s: 10, b: 0, c: C.ink }) + T(150, 60, 'Y = FL / (AΔL)', { s: 10.5, c: C.or }) + T(150, 80, 'A = πr²', { s: 10, b: 0, c: C.ink });
    return F.svg(200, 128, s, 'a wire of length L and radius r with a load M: Young modulus equals F L over A delta L');
  }
  // Searle's arrangement: reference wire and experimental wire with a vernier between them
  function figSearle() {
    var s = hatchTop(30, 150, 12) + F.line(60, 12, 60, 72, { c: C.ink, w: 1.4 }) + F.line(120, 12, 120, 72, { c: C.ink, w: 1.4 }) +
      F.rect(54, 72, 12, 30, { fill: C.f2, c: C.navy }) + F.rect(114, 72, 12, 14, { fill: C.f2, c: C.navy }) + F.line(66, 78, 114, 78, { c: C.or, w: 2 }) +
      F.line(120, 86, 120, 92, { c: C.ink, w: 1.2 }) + F.block(106, 92, 28, 18, 'M') + F.rect(48, 102, 24, 8, { fill: C.f1, c: C.navy, w: 1.2 }) +
      T(60, 118, 'reference', { s: 9.5, b: 0, c: C.ink }) + T(140, 118, 'experimental', { s: 9.5, b: 0, c: C.ink }) + T(90, 68, 'vernier', { s: 9.5, b: 0, c: C.or });
    return F.svg(190, 124, s, 'two wires from one support: the reference wire carries a fixed weight and the experimental wire the load M, with a vernier between them to read the extension');
  }
  // shear: top face shifted by delta x over height L
  function figShear() {
    var s = F.ground(14, 136, 98) + F.rect(30, 38, 80, 60, { c: C.f3, w: 1, dash: 1 }) + '<path d="M30 98 L44 38 L124 38 L110 98 Z" fill="rgba(14,58,138,.08)" stroke="' + C.navy + '" stroke-width="1.6"/>' +
      F.vec(80, 30, 120, 30, 'F', { ox: 6, oy: 0 }) + F.arrow(30, 22, 44, 22, { c: C.mut, w: 1, both: 1, h: 4 }) + M(37, 13, 'Δx', { s: 11 }) +
      F.arrow(140, 38, 140, 98, { c: C.mut, w: 1, both: 1, h: 4 }) + M(150, 68, 'L', { s: 11 }) + F.angle(30, 98, 22, 77, 90, 'θ', { s: 11 }) +
      T(70, 112, 'θ ≈ Δx / L', { s: 10.5, c: C.or });
    return F.svg(170, 120, s, 'a block fixed at the bottom with a force F along its top face: the top moves delta x over height L, a shearing strain theta');
  }
  // bulk: pressure on all faces shrinks the volume
  function figBulk() {
    var s = F.rect(50, 22, 70, 70, { c: C.f3, w: 1, dash: 1 }) + F.rect(58, 30, 54, 54, { fill: C.f1, c: C.navy }) +
      F.arrow(85, 4, 85, 26, { c: C.or }) + F.arrow(85, 110, 85, 88, { c: C.or }) + F.arrow(28, 57, 54, 57, { c: C.or }) + F.arrow(142, 57, 116, 57, { c: C.or }) +
      T(96, 10, 'p', { c: C.or, it: 1, a: 'start' }) + T(150, 36, 'V − ΔV', { s: 10, c: C.navy, a: 'start' }) + T(150, 92, 'V', { s: 10, c: C.mut, a: 'start' });
    return F.svg(200, 114, s, 'a cube under pressure p on every face shrinks from volume V to V minus delta V');
  }
  // a beam loaded at the middle, and the I-section
  function figBeam() {
    var s = F.poly([[20, 46], [14, 58], [26, 58]], { fill: C.f2 }) + F.poly([[130, 46], [124, 58], [136, 58]], { fill: C.f2 }) +
      F.path('M12 40 Q75 56 138 40', { c: C.navy, w: 5 }) + F.line(12, 40, 138, 40, { c: C.f3, w: 1, dash: 1 }) + F.vec(75, 18, 75, 42, '') + T(86, 18, 'W', { c: C.or, it: 1 }) +
      F.arrow(108, 40, 108, 47, { c: C.mut, w: 1, h: 3 }) + M(116, 32, 'δ', { s: 11 }) + M(75, 72, 'l', { s: 11 }) +
      F.poly([[160, 26], [190, 26], [190, 32], [178, 32], [178, 64], [190, 64], [190, 70], [160, 70], [160, 64], [172, 64], [172, 32], [160, 32]], { fill: C.f2 }) +
      T(175, 84, 'I-section', { s: 9.5, b: 0, c: C.ink }) + T(75, 92, 'sag δ ∝ 1/(bd³Y)', { s: 10, c: C.or });
    return F.svg(200, 100, s, 'a beam supported at its ends sags by delta under a load W at the middle; an I-section puts metal far from the middle to resist bending');
  }
  // a mountain: the pressure at the base must stay below the elastic limit of rock
  function figMountain() {
    var s = '<path d="M14 100 L80 18 L150 100 Z" fill="#e3ddd0" stroke="' + C.ink + '" stroke-width="1.6"/>' + '<path d="M66 35 L80 18 L94 35 L86 31 L80 36 L73 31 Z" fill="#ffffff" stroke="' + C.mut + '" stroke-width="1"/>' +
      F.ground(8, 182, 100) + F.arrow(166, 18, 166, 100, { c: C.mut, w: 1, both: 1, h: 4 }) + M(176, 59, 'h', { s: 12 }) + F.line(80, 18, 170, 18, { c: C.f3, w: 1, dash: 1 }) +
      T(82, 88, 'hρg', { s: 11, c: C.or });
    return F.svg(195, 112, s, 'a mountain of height h: the pressure h rho g at its base cannot exceed the elastic limit of rock, which keeps h near 10 km');
  }
  // force against extension for a wire: the stored energy is the area of the triangle, half F delta L
  function figEnergy() {
    return F.axes({ w: 190, h: 118, ox: 30, oy: 98, x: 'extension', y: 'force', label: 'force against extension for a stretched wire: a straight line, and the area of the triangle under it, half F times delta L, is the energy stored',
      extra: F.poly([[30, 98], [140, 30], [140, 98]], { fill: 'rgba(255,107,10,.18)', c: 'none', w: 0 }) + F.line(30, 98, 140, 30, { c: C.or, w: 2.2 }) +
        F.line(140, 30, 140, 98, { c: C.mut, w: 1, dash: 1 }) + F.line(30, 30, 140, 30, { c: C.mut, w: 1, dash: 1 }) + M(24, 30, 'F', { a: 'end', s: 11 }) + M(145, 90, 'ΔL', { s: 11, a: 'start' }) +
        T(108, 78, 'U = ½FΔL', { s: 10.5, c: C.navy }) });
  }
  // the hub: the stress-strain curve, larger
  function figHub() {
    var k = 1.2;
    return F.axes({ w: 230, h: 150, ox: 36, oy: 126, x: 'strain', y: 'stress', label: 'the stress-strain curve of a metal, the picture at the centre of this chapter: elastic region, yield point, plastic region, ultimate strength and fracture',
      extra: curveBody(1) + T(k * 75, 18, 'slope of OA = Y', { s: 10, c: C.navy }) });
  }

  window.SX = {
    studio: 'physics11', id: 'ch8',

    sheet: {
      title: 'Mechanical Properties of Solids',
      sub: 'Stress, strain, Hooke\'s law, the stress-strain curve, Young\'s, shear and bulk moduli, and how they are used, on one page.',
      parts: [
        { name: 'Stress, strain and Hooke\'s law', panels: [
          { name: 'Elastic and plastic', fig: figElastic(),
            pts: ['Elasticity: a body regains its size and shape when the force is removed', 'Plastic bodies (putty, mud) keep the new shape', 'A restoring force inside balances the deforming force'] },
          { name: 'Stress', wide: true, fig: figStress(), f: ['$\\text{stress} = \\dfrac{\\text{restoring force}}{\\text{area}} = \\dfrac{F}{A}$'],
            pts: ['Unit N m⁻² $=$ Pa; dimensions $[ML^{-1}T^{-2}]$', 'Tensile or compressive: along the length; shearing: along a face; hydraulic: pressure $p$ on every face'] },
          { name: 'Strain', fig: figStrain(), f: ['Longitudinal: $\\dfrac{\\Delta L}{L}$', 'Shearing: $\\dfrac{\\Delta x}{L} = \\tan\\theta \\approx \\theta$', 'Volume: $\\dfrac{\\Delta V}{V}$'],
            pts: ['A ratio of two like quantities: no unit'] },
          { name: 'Hooke\'s law', fig: figHooke(), f: ['$\\text{stress} = k \\times \\text{strain}$', 'Modulus $= \\dfrac{\\text{stress}}{\\text{strain}}$, unit Pa'],
            pts: ['Holds for small deformations only', 'A larger modulus means a stiffer material'] },
          { name: 'Stress-strain curve', fig: figCurve(),
            pts: ['OA: straight, Hooke\'s law, up to the proportional limit A', 'B: yield point (elastic limit), stress $\\sigma_y$', 'Beyond B: plastic; unloading leaves a permanent set', 'D: ultimate tensile strength $\\sigma_u$; E: fracture', 'D and E far apart: ductile; close: brittle'] }
        ] },
        { name: 'The three moduli', panels: [
          { name: 'Young\'s modulus', fig: figWire(), f: ['$Y = \\dfrac{F/A}{\\Delta L/L} = \\dfrac{FL}{A\\,\\Delta L}$', '$\\Delta L = \\dfrac{FL}{AY}$'],
            pts: ['Steel: $Y = 2.0 \\times 10^{11}$ Pa', 'Steel is more elastic than rubber: a larger stress for the same strain'] },
          { name: 'Measuring $Y$ (Searle, enrichment)', fig: figSearle(), f: ['$Y = \\dfrac{Mg\\,L}{\\pi r^2\\,\\Delta L}$'],
            pts: ['The reference wire cancels changes from temperature and from sag of the support', 'Read $\\Delta L$ on the vernier; $r$ with a screw gauge'] },
          { name: 'Shear modulus', fig: figShear(), f: ['$G = \\dfrac{F/A}{\\Delta x/L} = \\dfrac{F}{A\\theta}$'],
            pts: ['$A$ is the area of the face the force acts on', 'Usually $G \\approx \\dfrac{Y}{3}$', 'Also called the modulus of rigidity'] },
          { name: 'Bulk modulus', fig: figBulk(), f: ['$B = -\\dfrac{p}{\\Delta V/V}$', 'Compressibility $k = \\dfrac{1}{B}$'],
            pts: ['The minus sign keeps $B$ positive: more $p$, less $V$', 'Water: $B = 2.2 \\times 10^{9}$ Pa', 'Solids are the least compressible, gases the most'] },
          { name: 'Poisson\'s ratio and stored energy', fig: figEnergy(), f: ['$\\sigma = \\dfrac{\\Delta d/d}{\\Delta L/L}$', '$U = \\dfrac{1}{2}F\\,\\Delta L$', 'Per unit volume: $u = \\dfrac{1}{2} \\times$ stress $\\times$ strain'],
            pts: ['A stretched wire gets thinner: lateral strain over longitudinal strain, no unit', 'The stored energy is the work done in stretching, the area under the force-extension line'] }
        ] },
        { name: 'Uses of elastic behaviour', panels: [
          { name: 'Beams and girders', fig: figBeam(), f: ['$\\delta = \\dfrac{Wl^3}{4bd^3Y}$'],
            pts: ['Increasing the depth $d$ cuts the sag fastest', 'An I-section keeps strength and saves weight'] },
          { name: 'Ropes and mountains', fig: figMountain(), f: ['Rope: $A \\ge \\dfrac{W}{\\sigma_y}$', 'Mountain: $h\\rho g \\le$ elastic limit of rock'],
            pts: ['A crane rope is given a safety factor of about 10', 'Mountains on the earth stay below about $10$ km'] }
        ] }
      ],
      boxes: [
        { kind: 'trick', title: 'Quick tricks', items: ['Same material and load: $\\Delta L \\propto \\dfrac{L}{r^2}$', 'A wire is a stiff spring with $k = \\dfrac{YA}{L}$', 'A modulus has the unit of stress, since strain has none'] },
        { kind: 'mistake', title: 'Common mistakes', items: ['Putting the diameter for $r$ in $\\pi r^2$', 'For shear, using the wrong face: use the face the force lies along', 'Dropping the minus sign in $B$', 'Mixing mm and m in $\\dfrac{\\Delta L}{L}$'] },
        { kind: 'key', title: 'Enrichment (JEE, NEET): beyond the rationalised NCERT text', items: ['Searle\'s method of measuring $Y$: the section was dropped from the rationalised book', 'Atoms held by spring-like forces explain elasticity (a dropped section)', 'Thermal stress in a clamped rod: $Y\\alpha\\,\\Delta T$ (not in this chapter\'s text; used in a Chapter 10 exercise)'] }
      ]
    },

    tips: {
      title: 'Mechanical Properties of Solids',
      tagline: 'Find the stress, find the strain, divide: every modulus works the same way.',
      about: { text: 'A force on a solid sets up a <b>stress</b> (force per area) and causes a <b>strain</b> (fractional change). For small strains they are proportional, and the ratio is a <b>modulus</b>: Young\'s for stretching, shear for change of shape, bulk for change of volume.', fig: figStrain() },
      example: { text: 'NCERT: a steel rod of radius $10$ mm and length $1.0$ m is pulled with $100$ kN. Stress $= \\dfrac{10^{5}}{\\pi (0.01)^2} = 3.18 \\times 10^{8}$ Pa. $\\Delta L = \\dfrac{\\text{stress} \\times L}{Y} = \\dfrac{3.18 \\times 10^{8} \\times 1}{2 \\times 10^{11}} = 1.59$ mm, a strain of $0.16\\%$.', fig: figWire() },
      remember: ['Change mm and cm to m, and $r$ (not $d$) into $\\pi r^2$', 'Strain has no unit; stress and every modulus are in Pa', 'All of this holds only below the elastic limit'],
      tips: [
        { icon: 'ruler', col: 'navy', title: 'Compare wires by ratios', how: 'For one material and one load, $\\Delta L = \\dfrac{FL}{\\pi r^2 Y}$ gives $\\Delta L \\propto \\dfrac{L}{r^2}$. No need to know $Y$.', fig: figStrain(),
          ex: ['Wire 1: $L$, $r$. Wire 2: $2L$, $2r$', '$\\dfrac{\\Delta L_1}{\\Delta L_2} = \\dfrac{L/r^2}{2L/4r^2} = 2$: the thin short wire stretches twice as much'] },
        { icon: 'scale', col: 'or', title: 'Same stretch, compare moduli', how: 'Same load and same extension means $\\dfrac{L}{AY}$ is the same for both wires, so $Y \\propto \\dfrac{L}{A}$.', fig: figSearle(),
          ex: ['NCERT: steel $4.7$ m, $3.0 \\times 10^{-5}$ m²; copper $3.5$ m, $4.0 \\times 10^{-5}$ m²', '$\\dfrac{Y_s}{Y_c} = \\dfrac{4.7/3.0}{3.5/4.0} = 1.79 \\approx 1.8$'] },
        { icon: 'split', col: 'ok', title: 'Shear: pick the right face', how: 'The area in $G = \\dfrac{F/A}{\\Delta x/L}$ is the face the force lies along. $L$ is the distance from the fixed face to that face.', fig: figShear(),
          ex: ['NCERT: lead slab $50$ cm square, $10$ cm thick, $9.0 \\times 10^{4}$ N on the narrow face, $G = 5.6 \\times 10^{9}$ Pa', '$A = 0.5 \\times 0.1 = 0.05$ m², stress $= 1.8 \\times 10^{6}$ Pa, $\\Delta x = \\dfrac{1.8 \\times 10^{6} \\times 0.5}{5.6 \\times 10^{9}} = 0.16$ mm'] },
        { icon: 'drop', col: 'vio', title: 'Bulk modulus under the sea', how: 'The extra pressure at depth $h$ is $h\\rho g$. Then $\\dfrac{\\Delta V}{V} = \\dfrac{p}{B}$ in size.', fig: figBulk(),
          ex: ['Ocean $3000$ m deep, $\\rho = 1000$ kg/m³: $p = 3000 \\times 1000 \\times 9.8 = 2.94 \\times 10^{7}$ Pa', '$\\dfrac{\\Delta V}{V} = \\dfrac{2.94 \\times 10^{7}}{2.2 \\times 10^{9}} = 1.34\\%$'] },
        { icon: 'graph', col: 'teal', title: 'Read the curve', how: 'Young\'s modulus is the slope of the straight part (stress on the vertical axis). The yield point ends the elastic region; a long plastic stretch means ductile.', fig: figCurve(),
          ex: ['Stress $150 \\times 10^{6}$ Pa at strain $0.002$ on the straight part', '$Y = \\dfrac{150 \\times 10^{6}}{0.002} = 7.5 \\times 10^{10}$ Pa'] },
        { icon: 'loop', col: 'amber', title: 'A wire is a spring', how: 'From $F = \\dfrac{YA}{L}\\Delta L$, a wire acts like a spring of constant $k = \\dfrac{YA}{L}$.', fig: figWire(),
          ex: ['Steel wire, $L = 2$ m, $A = 1$ mm² $= 10^{-6}$ m²: $k = \\dfrac{2 \\times 10^{11} \\times 10^{-6}}{2} = 10^{5}$ N/m', 'A $10$ kg load: $\\Delta L = \\dfrac{98}{10^{5}} = 0.98$ mm'] },
        { icon: 'target', col: 'navy', title: 'Size a crane rope', how: 'The stress must stay below the yield strength: $\\dfrac{W}{\\pi r^2} \\le \\sigma_y$. Then multiply $r$ for a safety factor.', fig: figBeam(),
          ex: ['NCERT: $10^{4}$ kg load, $\\sigma_y = 300 \\times 10^{6}$ Pa: $A \\ge \\dfrac{9.8 \\times 10^{4}}{3 \\times 10^{8}} = 3.3 \\times 10^{-4}$ m², $r \\approx 1$ cm', 'Safety factor $10$ on the load: $r \\approx \\sqrt{10} \\times 1 \\approx 3$ cm'] },
        { icon: 'globe', col: 'or', title: 'How high can a mountain be?', how: 'The pressure at the base, $h\\rho g$, must stay below the elastic limit of rock, about $30 \\times 10^{7}$ Pa.', fig: figMountain(),
          ex: ['$\\rho = 3 \\times 10^{3}$ kg/m³: $h = \\dfrac{3 \\times 10^{8}}{3 \\times 10^{3} \\times 9.8} \\approx 10$ km', 'Mount Everest is about $9$ km'] }
      ],
      types: { title: 'Three kinds of stress and their moduli', items: [
        { name: 'Tensile', note: 'Young\'s modulus $Y$', fig: stressFig('tensile') },
        { name: 'Shearing', note: 'shear modulus $G$', fig: stressFig('shear') },
        { name: 'Hydraulic', note: 'bulk modulus $B$', fig: stressFig('hydraulic') }
      ] },
      checklist: ['Can you define stress and strain and name the three kinds of each?', 'Can you draw and label the stress-strain curve of a metal?', 'Can you tell a ductile material from a brittle one from its curve?', 'Can you define $Y$, $G$ and $B$ and solve a loaded-wire problem?', 'Can you explain why girders are I-shaped and crane ropes thick?'],
      motto: 'Stress over strain, below the limit, in pascals.'
    },

    map: {
      title: 'Mechanical Properties of Solids',
      theme: 'Stress causes strain; the modulus links them',
      big: 'A force on a solid sets up a stress and produces a strain. For small strains the two are proportional (Hooke\'s law), and the constant is a modulus of elasticity. Engineers use these moduli to size ropes, beams and buildings.',
      hub: { name: 'Stress and strain', fig: figHub(), f: ['$\\text{stress} = \\dfrac{F}{A}$', '$\\text{strain} = \\dfrac{\\Delta L}{L}$', 'modulus $= \\dfrac{\\text{stress}}{\\text{strain}}$'] },
      nodes: [
        { name: 'Elasticity', fig: figElastic(), key: 'regains size and shape', note: 'Plastic bodies keep the new shape.' },
        { name: 'Stress', fig: figStress(), key: '$\\dfrac{F}{A}$ in Pa', note: 'Tensile, shearing or hydraulic.' },
        { name: 'Strain', key: '$\\dfrac{\\Delta L}{L}$, $\\theta$, $\\dfrac{\\Delta V}{V}$', note: 'A ratio, so no unit.' },
        { name: 'Hooke\'s law', fig: figHooke(), key: 'stress $\\propto$ strain', note: 'Only for small deformations.' },
        { name: 'Stress-strain curve', fig: figCurve(), key: 'yield, ultimate, fracture', note: 'Ductile, brittle or elastomer.' },
        { name: 'Young\'s modulus', fig: figWire(), key: '$Y = \\dfrac{FL}{A\\,\\Delta L}$', note: 'Stretching a wire.' },
        { name: 'Shear modulus', fig: figShear(), key: '$G = \\dfrac{F}{A\\theta}$', note: 'Change of shape; about $\\dfrac{Y}{3}$.' },
        { name: 'Bulk modulus', fig: figBulk(), key: '$B = -\\dfrac{p}{\\Delta V/V}$', note: 'Change of volume.' }
      ],
      links: [[0, 1, 'a deforming force sets up'], [1, 2, 'produces'], [2, 3, 'small strains obey'], [3, 4, 'ends at the proportional limit on'], [3, 5, 'for stretching gives'], [3, 6, 'for a change of shape gives'], [3, 7, 'for squeezing on all sides gives']],
      flow: { title: 'How to solve an elasticity problem', steps: ['Name the stress: tensile, shearing or hydraulic', 'Find the area: cross-section, or the face the force lies along', 'Change every length to metres', 'Write modulus $=$ stress $\\div$ strain and solve', 'Check that the stress is below the elastic limit'] },
      numbers: [['$2.0 \\times 10^{11}$ Pa', '$Y$ for steel'], ['$2.2 \\times 10^{9}$ Pa', '$B$ for water'], ['$G \\approx \\dfrac{Y}{3}$', 'for most materials'], ['$1$ Pa', '$1$ N m⁻²'], ['$\\approx 10$ km', 'highest possible mountain on the earth'], ['$10$', 'usual safety factor for a crane rope']],
      connect: { before: ['Chapter 5: springs, $F = kx$'], after: ['Chapter 9: pressure in fluids', 'Chapter 14: speed of sound in a solid, $\\sqrt{Y/\\rho}$'] }
    }
  };
})();
