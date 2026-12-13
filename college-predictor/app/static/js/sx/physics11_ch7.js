/* Physics Studio (Class 11), Chapter 7 Gravitation: Quick sheet, Tips and tricks and Infographic
   (drawn by static/js/studio_extras.js with the figure kit static/js/studio_figs.js; shapes in tools/studio_extras/check.js).
   Follows the rationalised NCERT text: geostationary and polar satellites and weightlessness are marked as enrichment.
   Constants: G = 6.67 × 10⁻¹¹ N m² kg⁻², g = 9.8 m/s², R_E = 6.4 × 10⁶ m. */
(function () {
  var F = window.SX_FIG, C = F.C;
  function T(x, y, t, o) { return F.lab(x, y, t, Object.assign({ s: 11, c: C.navy, b: 1 }, o || {})); }
  function M(x, y, t, o) { return F.mlab(x, y, t, o); }
  function r1(v) { return Math.round(v * 10) / 10; }
  function ball(x, y, r, t, fill) {
    return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + (fill || C.f1) + '" stroke="' + C.navy + '" stroke-width="1.4"/>' +
      '<circle cx="' + r1(x - r * 0.35) + '" cy="' + r1(y - r * 0.35) + '" r="' + r1(r * 0.28) + '" fill="#ffffff" opacity=".8"/>' + (t ? F.lab(x, y + 0.5, t, { s: 10, b: 1, c: C.navy }) : '');
  }
  // the earth: a shaded disc with a fresh gradient each time
  function earth(x, y, r) {
    var id = F.uid();
    return '<defs>' + F.rad(id, '#d7e9fb', '#6f9be0') + '</defs><circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="url(#' + id + ')" stroke="' + C.navy + '" stroke-width="1.6"/>';
  }
  function sun(x, y, r) {
    var id = F.uid();
    return '<defs>' + F.rad(id, '#ffe2cc', C.or) + '</defs><circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="url(#' + id + ')" stroke="' + C.or + '" stroke-width="1.2"/>';
  }

  // ---- figures
  // Kepler: ellipse with the Sun at a focus (e = 0.6); the two shaded areas are equal (computed from Kepler's equation)
  function figKepler() {
    var s = '<ellipse cx="100" cy="62" rx="80" ry="64" fill="none" stroke="' + C.navy + '" stroke-width="1.5"/>';
    s += '<path d="M52 62 L34 98.1 A80 64 0 0 1 34 25.9 Z" fill="rgba(255,107,10,.22)" stroke="' + C.or + '" stroke-width="1"/>';
    s += '<path d="M52 62 L178.9 51.6 A80 64 0 0 1 178.9 72.4 Z" fill="rgba(255,107,10,.22)" stroke="' + C.or + '" stroke-width="1"/>';
    s += sun(52, 62, 8) + F.dot(148, 62, C.mut, 2) + ball(20, 62, 5, '') + ball(180, 62, 5, '') +
      F.arrow(20, 54, 20, 34, { c: C.navy, w: 1.6, h: 5 }) + F.arrow(180, 70, 180, 80, { c: C.navy, w: 1.6, h: 5 }) +
      T(52, 78, 'Sun', { s: 9.5, c: C.or }) + T(148, 74, 'focus', { s: 9, b: 0, c: C.mut }) + T(12, 22, 'fast', { s: 10, a: 'start' }) + T(186, 96, 'slow', { s: 10, a: 'end' }) +
      T(100, 136, 'equal areas in equal times', { s: 10, b: 0, c: C.ink });
    return F.svg(200, 142, s, 'an elliptical orbit with the Sun at one focus: the planet sweeps equal areas in equal times, so it moves fast near the Sun and slowly far away');
  }
  // two masses pulling each other
  function figTwo() {
    return F.svg(190, 92, ball(45, 42, 12, 'm₁') + ball(145, 42, 9, 'm₂') + F.vec(58, 42, 82, 42, '') + F.vec(133, 42, 109, 42, '') + T(70, 28, 'F', { c: C.or, it: 1 }) + T(121, 28, 'F', { c: C.or, it: 1 }) +
      F.arrow(45, 70, 145, 70, { c: C.mut, w: 1.1, both: 1, h: 5 }) + M(95, 82, 'r (centre to centre)', { s: 11 }),
      'two masses m1 and m2 a distance r apart between centres, each pulled toward the other by an equal force F');
  }
  // shell theorem: outside, as if at the centre; inside, no force
  function figShell() {
    var s = '<circle cx="70" cy="60" r="44" fill="rgba(14,58,138,.06)" stroke="' + C.navy + '" stroke-width="3"/>' + F.dot(70, 60, C.mut, 2.5) +
      F.dot(58, 72, C.navy, 3) + T(58, 86, 'F = 0', { s: 10.5, c: C.ok }) + F.dot(160, 60, C.navy, 3) + F.vec(156, 60, 132, 60, 'F', { oy: -11 }) +
      F.line(70, 60, 128, 60, { c: C.f3, w: 1, dash: 1 }) + T(160, 82, 'GMm/r²', { s: 10, c: C.or }) + T(70, 116, 'uniform shell, mass M', { s: 9.5, b: 0, c: C.mut });
    return F.svg(195, 122, s, 'a uniform spherical shell: a point outside is pulled as if all the mass were at the centre; a point inside feels no net force');
  }
  // Cavendish torsion balance, seen from above
  function figCav() {
    var s = F.line(50, 60, 150, 60, { c: C.ink, w: 2 }) + F.circ(100, 60, 4, { fill: '#fff', c: C.ink, w: 1.4 }) + ball(50, 60, 6, '') + ball(150, 60, 6, '') +
      ball(50, 35, 15, 'M', C.f2) + ball(150, 85, 15, 'M', C.f2) + F.vec(42, 60, 42, 50, '', { c: C.or }) +
      F.vec(158, 60, 158, 70, '', { c: C.or }) + F.path('M118 47 A22 22 0 0 0 82 47', { c: C.mut, w: 1.1, dash: 1 }) + T(100, 34, 'θ', { s: 11, c: C.mut }) +
      T(100, 76, 'wire', { s: 9.5, b: 0, c: C.mut }) + T(28, 76, 'm', { s: 10, b: 1, c: C.navy }) + T(172, 46, 'm', { s: 10, b: 1, c: C.navy }) + T(100, 114, 'top view: a couple twists the wire', { s: 9.5, b: 0, c: C.ink });
    return F.svg(200, 120, s, 'the Cavendish torsion balance seen from above: big spheres M pull the small spheres m on opposite sides, and the couple twists the wire through theta');
  }
  // g at the surface
  function figEarthG() {
    return F.svg(190, 120, earth(70, 66, 44) + F.line(70, 66, 114, 66, { c: C.or, w: 1.4 }) + M(92, 58, 'Rₑ', { s: 11 }) + F.dot(70, 66, C.ink, 2.5) +
      ball(70, 16, 5, '') + F.vec(70, 22, 70, 40, '', { c: C.or }) + T(80, 32, 'g', { c: C.or, it: 1, a: 'start' }) +
      T(150, 50, 'g = GM/R²', { c: C.navy, s: 10.5 }) + T(150, 70, '≈ 9.8 m/s²', { c: C.or, s: 10.5 }),
      'a body at the earth surface pulled toward the centre with acceleration g equal to G M over R squared');
  }
  // g against distance from the centre: a straight line inside, 1/r² outside
  function figGr() {
    return F.axes({ w: 190, h: 120, ox: 28, oy: 100, x: 'r', y: 'g', label: 'g against distance from the centre of the earth: rising in a straight line inside, falling as one over r squared outside',
      extra: F.line(28, 100, 78, 22, { c: C.or, w: 2.2 }) + F.plot(function (x) { return 1 / (x * x); }, { x: [1, 3], y: [0, 1], bx: 78, by: 22, bw: 100, bh: 78 }) +
        F.line(78, 22, 78, 100, { c: C.mut, w: 1, dash: 1 }) + M(78, 108, 'Rₑ', { s: 11 }) + T(44, 44, '∝ r', { s: 10, c: C.or }) + T(140, 52, '∝ 1/r²', { s: 10, c: C.or }) });
  }
  // g at depth d: only the inner sphere pulls
  function figDepth() {
    var s = earth(70, 62, 50) + '<circle cx="70" cy="62" r="32" fill="rgba(255,107,10,.25)" stroke="' + C.or + '" stroke-width="1.2" stroke-dasharray="4 3"/>' +
      F.dot(70, 62, C.ink, 2.5) + F.dot(70, 30, C.navy, 3.5) + F.vec(74, 30, 74, 44, '', { c: C.navy }) +
      F.arrow(60, 12, 60, 30, { c: C.mut, w: 1, both: 1, h: 4 }) + M(52, 21, 'd', { s: 11 }) + F.line(70, 62, 101, 70, { c: C.or, w: 1.2 }) + M(88, 76, 'Rₑ − d', { s: 10 }) +
      T(158, 50, 'only the inner', { s: 10, b: 0, c: C.ink }) + T(158, 64, 'sphere pulls', { s: 10, b: 0, c: C.ink }) + T(158, 84, 'g(1 − d/Rₑ)', { s: 10.5, c: C.or });
    return F.svg(200, 120, s, 'a point at depth d inside the earth: only the sphere of radius R minus d below it pulls, so g falls in proportion to the distance from the centre');
  }
  // potential energy against r: negative, rising to zero at infinity
  function figU() {
    var s = F.line(28, 22, 182, 22, { c: C.mut, w: 1.2 }) + F.line(28, 112, 28, 10, { c: C.mut, w: 1.2 }) + '<path d="M184 22 l-7 -3.5 v7 z" fill="' + C.mut + '"/>' +
      T(176, 12, 'r', { s: 11, c: C.mut, b: 0, it: 1 }) + T(20, 22, '0', { s: 10, c: C.mut, b: 0, a: 'end' }) +
      F.plot(function (x) { return -1 / x; }, { x: [1, 6], y: [-1, 0], bx: 50, by: 22, bw: 128, bh: 84 }) + F.line(50, 22, 50, 106, { c: C.mut, w: 1, dash: 1 }) +
      M(56, 14, 'Rₑ', { s: 11 }) + F.dot(50, 106, C.or, 3) + T(58, 108, '−GMm/Rₑ', { s: 10, c: C.or, a: 'start' }) + T(132, 60, 'U = −GMm/r', { s: 10.5, c: C.navy });
    return F.svg(190, 118, s, 'gravitational potential energy against distance: negative at the surface and rising toward zero far away');
  }
  // escape: thrown up at v_e, never returns
  function figEscape() {
    var s = '<path d="M5 112 Q95 78 185 112 Z" fill="#cfe0f8" stroke="' + C.navy + '" stroke-width="1.6"/>' +
      F.path('M95 90 C95 60 102 34 120 10', { c: C.or, w: 1.6, dash: 1 }) + F.vec(95, 90, 95, 58, 'vₑ', { ox: -14, oy: 8 }) + ball(95, 90, 5, '') +
      T(155, 30, 'reaches infinity', { s: 10, b: 0, c: C.ink }) + T(155, 44, 'with KE ≥ 0', { s: 10, b: 0, c: C.ink }) + T(40, 50, '11.2 km/s', { c: C.or, s: 10.5 }) + T(40, 64, 'for the earth', { s: 9.5, b: 0, c: C.mut });
    return F.svg(200, 118, s, 'a body thrown up from the earth at the escape speed rises for ever and never falls back');
  }
  // a satellite in a circular orbit
  function figOrbit() {
    var s = earth(75, 66, 26) + F.circ(75, 66, 50, { c: C.f3, w: 1.2, dash: 1 }) + F.line(75, 66, 110.4, 30.6, { c: C.mut, w: 1, dash: 1 }) + M(104, 60, 'Rₑ + h', { s: 10, a: 'start' }) +
      ball(75, 16, 5, '', C.f2) + F.vec(81, 16, 113, 16, 'v', { oy: 1 }) + F.vec(75, 22, 75, 38, '', { c: C.navy }) + T(64, 31, 'F', { s: 10.5, c: C.navy, it: 1 }) +
      T(162, 86, 'GMm/r² = mv²/r', { s: 10, c: C.navy }) + T(162, 104, 'v = √(GM/r)', { s: 10.5, c: C.or });
    return F.svg(205, 122, s, 'a satellite in a circular orbit of radius R plus h: gravity supplies the centripetal force, so v equals the square root of G M over r');
  }
  // satellite energies as bars: K = 1, U = −2, E = −1 (in units of GMm/2r)
  function figEnergy() {
    var z = 44, u = 18, s = F.line(15, z, 185, z, { c: C.mut, w: 1.2 });
    s += F.rect(30, z - u, 34, u, { fill: '#dff3e8', c: C.ok }) + F.rect(83, z, 34, 2 * u, { fill: '#f6dcdc', c: C.bad }) + F.rect(136, z, 34, u, { fill: C.f2, c: C.navy });
    s += T(47, z - u - 9, 'K', { c: C.ok }) + T(100, z + 2 * u + 11, 'U = 2E', { c: C.bad, s: 10.5 }) + T(153, z + u + 11, 'E = −K', { c: C.navy, s: 10.5 }) +
      T(47, z + 12, '+1', { s: 10, b: 0, c: C.ink }) + T(100, z - 10, '−2', { s: 10, b: 0, c: C.ink }) + T(153, z - 10, '−1', { s: 10, b: 0, c: C.ink }) +
      T(100, 108, 'in units of GMm/2r', { s: 9.5, b: 0, c: C.mut });
    return F.svg(200, 116, s, 'the energies of a satellite in a circular orbit: kinetic energy plus one, potential energy minus two, total energy minus one, in units of G M m over 2 r');
  }
  // four equal masses at the corners of a square: six pairs
  function figSquare() {
    var P = [[50, 20], [130, 20], [130, 100], [50, 100]], s = '';
    s += F.line(50, 20, 130, 100, { c: C.or, w: 1, dash: 1 }) + F.line(130, 20, 50, 100, { c: C.or, w: 1, dash: 1 });
    s += F.poly(P, { fill: 'none', c: C.navy, w: 1.4 });
    P.forEach(function (p) { s += ball(p[0], p[1], 8, 'm'); });
    s += M(90, 12, 'l', { s: 11 }) + M(142, 60, 'l', { s: 11 }) + T(105, 52, '√2 l', { s: 10, c: C.or, a: 'start' }) + T(165, 30, '4 sides', { s: 10, b: 0, c: C.ink }) + T(165, 44, '2 diagonals', { s: 10, b: 0, c: C.or });
    return F.svg(200, 118, s, 'four equal masses at the corners of a square of side l: four pairs along the sides and two along the diagonals');
  }
  // launch from a high point at different speeds (types row)
  function launch(k) {
    var s = earth(45, 52, 24) + F.line(45, 28, 45, 20, { c: C.ink, w: 2 }) + F.dot(45, 20, C.navy, 2.6);
    if (k === 'fall') s += F.path('M45 20 Q58 20 63.4 36.6', { c: C.or, w: 1.8 });
    if (k === 'circle') s += F.circ(45, 52, 32, { c: C.or, w: 1.8 });
    if (k === 'ellipse') s += '<ellipse cx="45" cy="63.5" rx="41.9" ry="43.5" fill="none" stroke="' + C.or + '" stroke-width="1.8"/>';
    if (k === 'escape') {
      var pts = [], nu;
      for (nu = -1.1; nu <= 1.36; nu += 0.1) { var r = 64 / (1 + Math.cos(nu)); pts.push([45 + r * Math.sin(nu), 52 - r * Math.cos(nu)]); }
      s += F.curve(pts, { c: C.or, w: 1.8 });
    }
    return F.svg(90, 110, s, { fall: 'a slow body falls back to the earth', circle: 'at the orbital speed the path is a circle', ellipse: 'faster than the orbital speed but below the escape speed the path is an ellipse', escape: 'at the escape speed or faster the body leaves for good' }[k]);
  }
  // the hub: one force for the apple and the satellite
  function figHub() {
    var s = earth(110, 82, 34) + F.circ(110, 82, 62, { c: C.f3, w: 1.2, dash: 1 }) + ball(160.8, 46.4, 6, '', C.f2) +
      F.vec(155.9, 49.8, 140.5, 60.6, '', { c: C.navy }) + F.vec(157.4, 41.5, 147.8, 27.8, 'v', { ox: -4 }) + T(131, 50, 'F', { s: 11, c: C.navy, it: 1 }) +
      '<circle cx="88" cy="43.9" r="4.5" fill="' + C.bad + '" stroke="' + C.ink + '" stroke-width="1"/>' + F.arrow(90, 47.4, 95, 56, { c: C.navy, w: 1.4, h: 5 }) +
      T(62, 34, 'apple', { s: 10, b: 0, c: C.ink }) + T(192, 34, 'satellite', { s: 10, b: 0, c: C.ink }) + T(115, 146, 'the same pull: F = GMm/r²', { s: 10.5, c: C.or });
    return F.svg(230, 152, s, 'an apple near the earth and a satellite in orbit are pulled toward the centre of the earth by the same law of gravitation');
  }

  window.SX = {
    studio: 'physics11', id: 'ch7',

    sheet: {
      title: 'Gravitation',
      sub: 'Kepler\'s laws, the law of gravitation, $g$ above and below the surface, potential energy, escape speed and satellites, on one page.',
      parts: [
        { name: 'Kepler and the law of gravitation', panels: [
          { name: 'Kepler\'s laws', fig: figKepler(), f: ['$T^2 \\propto a^3$', '$\\dfrac{T_1^2}{T_2^2} = \\dfrac{a_1^3}{a_2^3}$'],
            pts: ['Orbits: ellipses with the Sun at one focus', 'Areas: equal areas in equal times, so faster near the Sun', 'Periods: $a$ is the semi-major axis', 'The law of areas is conservation of angular momentum'] },
          { name: 'Universal law of gravitation', fig: figTwo(), f: ['$F = \\dfrac{Gm_1m_2}{r^2}$', '$G = 6.67 \\times 10^{-11}$ N m² kg⁻²'],
            pts: ['Always attractive, along the line of centres', 'Forces from several masses add as vectors'] },
          { name: 'Shell theorems', fig: figShell(), f: ['Outside: $F = \\dfrac{GMm}{r^2}$', 'Inside a shell: $F = 0$'],
            pts: ['A uniform sphere outside acts as a point mass at its centre', 'So $r$ is always measured from the centre'] },
          { name: 'Measuring $G$', fig: figCav(), f: ['$\\dfrac{GMmL}{r^2} = \\tau\\theta$'],
            pts: ['Cavendish (1798): torsion balance', '$\\tau$ is the restoring torque per radian of twist, $L$ the bar length', 'Knowing $G$ lets us find the mass of the earth'] }
        ] },
        { name: 'Gravity of the earth', panels: [
          { name: '$g$ at the surface', fig: figEarthG(), f: ['$g = \\dfrac{GM_E}{R_E^2}$', '$M_E = \\dfrac{gR_E^2}{G} \\approx 6.0 \\times 10^{24}$ kg'],
            pts: ['$GM_E = gR_E^2$ removes $G$ and $M_E$ from sums', 'Mass is the same everywhere; weight $mg$ is not'] },
          { name: '$g$ above the surface', fig: figGr(), f: ['$g(h) = \\dfrac{GM_E}{(R_E + h)^2}$', '$g(h) \\approx g\\left(1 - \\dfrac{2h}{R_E}\\right)$ for $h \\ll R_E$'],
            pts: ['Falls as $\\dfrac{1}{r^2}$ outside the earth', 'At $h = R_E$: $g(h) = \\dfrac{g}{4}$ (use the exact form)'] },
          { name: '$g$ below the surface', fig: figDepth(), f: ['$g(d) = g\\left(1 - \\dfrac{d}{R_E}\\right)$'],
            pts: ['Only the inner sphere of radius $R_E - d$ pulls', 'Zero at the centre; uniform density assumed', 'For small $h = d$, $g$ falls twice as fast going up'] },
          { name: 'Potential energy and potential', fig: figU(), f: ['$U = -\\dfrac{GMm}{r}$, $V = -\\dfrac{GM}{r}$', 'Near the surface: $\\Delta U = mgh$'],
            pts: ['Zero at infinity, so negative everywhere else', 'Potential $V = \\dfrac{U}{m}$ in J/kg', 'A system: add $-\\dfrac{Gm_im_j}{r_{ij}}$ for every pair'] }
        ] },
        { name: 'Escape and satellites', panels: [
          { name: 'Escape speed', fig: figEscape(), f: ['$v_e = \\sqrt{\\dfrac{2GM}{R}} = \\sqrt{2gR}$', 'Earth: $v_e = 11.2$ km/s'],
            pts: ['From $\\dfrac{1}{2}mv_e^2 = \\dfrac{GMm}{R}$', 'Does not depend on the mass thrown (air ignored)', 'Moon: about $2.3$ km/s, so it has no atmosphere'] },
          { name: 'Orbital speed and period', fig: figOrbit(), f: ['$v = \\sqrt{\\dfrac{GM_E}{R_E + h}}$', '$T = 2\\pi\\sqrt{\\dfrac{(R_E + h)^3}{GM_E}}$'],
            pts: ['Close to the surface: $v = \\sqrt{gR_E} \\approx 7.9$ km/s, $T \\approx 85$ min', 'Higher orbit: slower and longer period', '$T^2 \\propto r^3$: Kepler\'s third law for satellites'] },
          { name: 'Energy of an orbiting satellite', fig: figEnergy(), f: ['$K = \\dfrac{GMm}{2r}$, $U = -\\dfrac{GMm}{r}$', '$E = K + U = -\\dfrac{GMm}{2r}$'],
            pts: ['Negative total energy: the satellite is bound', 'To move to a higher orbit, supply $\\Delta E \\gt 0$', '$v_e = \\sqrt2\\,v$ at the same distance'] }
        ] }
      ],
      boxes: [
        { kind: 'trick', title: 'Quick tricks', items: ['Same density: $g \\propto R$ and $v_e \\propto R$', 'Height where $g$ halves: $(\\sqrt2 - 1)R_E \\approx 2650$ km', 'Satellite: $K : U : E = 1 : -2 : -1$'] },
        { kind: 'mistake', title: 'Common mistakes', items: ['Using $g\\left(1 - \\dfrac{2h}{R_E}\\right)$ when $h$ is not small', 'Measuring $r$ from the surface instead of the centre', 'Dropping the minus sign in $U$, $V$ and $E$', 'Thinking escape speed depends on the mass thrown'] },
        { kind: 'key', title: 'Enrichment: not in the rationalised NCERT text', items: ['Geostationary satellite: period $24$ h, above the equator, about $36\\,000$ km up', 'Polar satellites: low orbits over the poles, about $500$ to $800$ km up', 'Weightlessness in orbit: everything falls together; gravity is not zero'] }
      ]
    },

    tips: {
      title: 'Gravitation',
      tagline: 'One inverse-square law runs the apple, the Moon and every satellite.',
      about: { text: 'Every mass attracts every other mass with $F = \\dfrac{Gm_1m_2}{r^2}$. Near the earth this pull gives $g$. Its potential energy $-\\dfrac{GMm}{r}$ decides how fast a body must go to <b>escape</b>, and the same pull keeps a <b>satellite</b> in orbit.', fig: figEarthG() },
      example: { text: 'Escape speed from the earth: $v_e = \\sqrt{2gR_E} = \\sqrt{2 \\times 9.8 \\times 6.4 \\times 10^{6}} = \\sqrt{1.2544 \\times 10^{8}} = 1.12 \\times 10^{4}$ m/s $= 11.2$ km/s, whatever the mass or direction of the throw.', fig: figEscape() },
      remember: ['Measure every distance from the centre of the planet', 'Replace $GM_E$ by $gR_E^2$ to save work', 'Force goes as $\\dfrac{1}{r^2}$; potential and energy go as $\\dfrac{1}{r}$'],
      tips: [
        { icon: 'globe', col: 'navy', title: 'Kepler by ratios', how: 'For bodies going round the same star or planet, $T^2 \\propto a^3$. Use years and AU for planets so no constants are needed.', fig: figKepler(),
          ex: ['Mars: $a = 1.52$ AU, so $T = 1.52^{3/2} = 1.87$ years', 'Four times the radius: eight times the period'] },
        { icon: 'scale', col: 'or', title: 'Weigh a planet from a moon', how: 'Gravity gives the centripetal force: $\\dfrac{GMm}{r^2} = \\dfrac{4\\pi^2 mr}{T^2}$, so $M = \\dfrac{4\\pi^2 r^3}{GT^2}$.', fig: figOrbit(),
          ex: ['Moon: $r = 3.84 \\times 10^{8}$ m, $T = 27.3$ days $= 2.36 \\times 10^{6}$ s', '$M_E = \\dfrac{4\\pi^2 (3.84 \\times 10^{8})^3}{6.67 \\times 10^{-11} \\times (2.36 \\times 10^{6})^2} \\approx 6.0 \\times 10^{24}$ kg'] },
        { icon: 'graph', col: 'ok', title: 'Height or depth?', how: 'Above: $g$ falls as $\\dfrac{1}{r^2}$ (shortcut $1 - \\dfrac{2h}{R_E}$ only for small $h$). Below: it falls in a straight line, to zero at the centre.', fig: figGr(),
          ex: ['$h = 64$ km: $g \\approx 9.8(1 - 0.02) = 9.60$ m/s²', '$d = 1600$ km: $g = 9.8\\left(1 - \\dfrac{1600}{6400}\\right) = 7.35$ m/s²'] },
        { icon: 'search', col: 'vio', title: '$g$ on another planet', how: 'Write the ratio: $\\dfrac{g_p}{g_E} = \\dfrac{M_p}{M_E} \\times \\left(\\dfrac{R_E}{R_p}\\right)^2$. Mass stays the same, weight scales with $g$.', fig: figTwo(),
          ex: ['Planet with twice the mass and twice the radius: $g_p = 2 \\times \\dfrac{1}{4} g = \\dfrac{g}{2}$', 'A $60$ kg person weighs $588$ N on earth, $294$ N there'] },
        { icon: 'bolt', col: 'teal', title: 'Escape speed by energy', how: 'Total energy at launch must be at least zero: $\\dfrac{1}{2}mv^2 - \\dfrac{GMm}{R} \\ge 0$. For the same density, $v_e \\propto R$.', fig: figEscape(),
          ex: ['Planet of the same density, twice the radius: $v_e = 2 \\times 11.2 = 22.4$ km/s', 'Near the surface $v_e = \\sqrt2 \\times 7.92 \\approx 11.2$ km/s'] },
        { icon: 'clock', col: 'amber', title: 'Orbit at a height', how: 'Use $r = R_E + h$ in $v = \\sqrt{\\dfrac{GM_E}{r}}$ and $T = \\dfrac{2\\pi r}{v}$, with $GM_E = gR_E^2$.', fig: figOrbit(),
          ex: ['$h = R_E$: $v = \\sqrt{\\dfrac{gR_E}{2}} = \\sqrt{3.136 \\times 10^{7}} = 5.6$ km/s', '$T = 2\\pi\\sqrt{\\dfrac{(2R_E)^3}{gR_E^2}} \\approx 1.44 \\times 10^{4}$ s $\\approx 4.0$ h'] },
        { icon: 'layers', col: 'navy', title: 'Energy ladder for satellites', how: 'Energy needed to move orbits is the change in $E = -\\dfrac{GMm}{2r}$. Then $\\Delta K = -\\Delta E$ and $\\Delta U = 2\\Delta E$.', fig: figEnergy(),
          ex: ['NCERT example: $400$ kg satellite from $r = 2R_E$ to $4R_E$, worked here with $g = 9.8$ m/s² and $R_E = 6.4 \\times 10^{6}$ m (NCERT uses $9.81$ and $6.37 \\times 10^{6}$ m, giving about $3.1 \\times 10^{9}$ J)', '$\\Delta E = \\dfrac{GMm}{2}\\left(\\dfrac{1}{2R_E} - \\dfrac{1}{4R_E}\\right) = \\dfrac{mgR_E}{8} = 3.136 \\times 10^{9}$ J', 'KE falls by $3.136 \\times 10^{9}$ J; PE rises by $6.272 \\times 10^{9}$ J'] },
        { icon: 'target', col: 'or', title: 'Potential energy of a system', how: 'Count every pair once and add $-\\dfrac{Gm_im_j}{r_{ij}}$. A square of four masses has six pairs: four sides and two diagonals.', fig: figSquare(),
          ex: ['Four masses $m$ on a square of side $l$: $U = -\\dfrac{Gm^2}{l}\\left(4 + \\dfrac{2}{\\sqrt2}\\right) = -5.41\\dfrac{Gm^2}{l}$', 'Potential at the centre: $V = -\\dfrac{4Gm}{l/\\sqrt2} = -4\\sqrt2\\dfrac{Gm}{l}$'] }
      ],
      types: { title: 'Launched sideways from a height, at increasing speed', items: [
        { name: 'Slow', note: 'falls back to the earth', fig: launch('fall') },
        { name: 'Orbital speed', note: 'circle: $v = \\sqrt{\\dfrac{GM}{r}}$', fig: launch('circle') },
        { name: 'Faster', note: 'ellipse, still bound', fig: launch('ellipse') },
        { name: 'Escape speed or more', note: 'leaves for good: $E \\ge 0$', fig: launch('escape') }
      ] },
      checklist: ['Can you state Kepler\'s three laws and show that the law of areas follows from conservation of angular momentum?', 'Can you derive $g$ at a height and at a depth?', 'Can you derive the escape speed from energy conservation?', 'Can you derive the orbital speed, the period and the energy of a satellite?', 'Can you explain why the total energy of a satellite is negative?'],
      motto: 'Centre to centre, square for force, plain $r$ for energy.'
    },

    map: {
      title: 'Gravitation',
      theme: 'One law from apples to orbits',
      big: 'The pull that drops an apple also holds the Moon and every satellite in orbit. The inverse-square law gives $g$ at the surface, its change with height and depth, the energy needed to escape, and the speed and energy of an orbit.',
      hub: { name: 'Newton\'s law of gravitation', fig: figHub(), f: ['$F = \\dfrac{Gm_1m_2}{r^2}$', '$g = \\dfrac{GM_E}{R_E^2}$', '$U = -\\dfrac{GMm}{r}$'] },
      nodes: [
        { name: 'Kepler\'s laws', fig: figKepler(), key: '$T^2 \\propto a^3$', note: 'Ellipses, equal areas, periods.' },
        { name: 'Shell theorems', fig: figShell(), key: 'outside: point mass; inside: $0$', note: 'Why $r$ is measured from the centre.' },
        { name: 'Measuring $G$', fig: figCav(), key: '$G = 6.67 \\times 10^{-11}$ N m² kg⁻²', note: 'Cavendish torsion balance.' },
        { name: '$g$ at the surface', fig: figEarthG(), key: '$g = \\dfrac{GM_E}{R_E^2}$', note: 'About $9.8$ m/s².' },
        { name: '$g$ with height and depth', fig: figGr(), key: '$g\\left(1 - \\dfrac{2h}{R_E}\\right)$, $g\\left(1 - \\dfrac{d}{R_E}\\right)$', note: 'Highest at the surface.' },
        { name: 'Potential energy', fig: figU(), key: '$U = -\\dfrac{GMm}{r}$', note: 'Zero at infinity, negative nearer.' },
        { name: 'Escape speed', fig: figEscape(), key: '$v_e = \\sqrt{2gR}$', note: '$11.2$ km/s for the earth.' },
        { name: 'Satellites', fig: figOrbit(), key: '$v = \\sqrt{\\dfrac{GM}{r}}$, $E = -\\dfrac{GMm}{2r}$', note: 'Bound orbits have negative energy.' }
      ],
      links: [[0, 7, 'apply also to'], [1, 3, 'let us treat the earth as a point in'], [2, 3, 'with $g$ weighs the earth through'], [3, 4, 'changes above and below as'], [5, 6, 'set equal to the KE gives'], [5, 7, 'with circular motion gives the energy of']],
      flow: { title: 'How to solve a gravitation problem', steps: ['Measure every distance from the centre', 'Write $GM = gR^2$ where it helps', 'Force and field: $\\dfrac{1}{r^2}$; potential and energy: $\\dfrac{1}{r}$', 'Escape or launch: use energy conservation', 'Orbit: set $\\dfrac{GMm}{r^2} = \\dfrac{mv^2}{r}$'] },
      numbers: [['$6.67 \\times 10^{-11}$', '$G$ in N m² kg⁻²'], ['$9.8$ m/s²', '$g$ at the surface'], ['$6.4 \\times 10^{6}$ m', 'radius of the earth'], ['$11.2$ km/s', 'escape speed from the earth'], ['$7.9$ km/s', 'orbital speed near the surface'], ['$85$ min', 'period of a low orbit']],
      connect: { before: ['Chapter 4: circular motion', 'Chapter 6: angular momentum'], after: ['Class 12: electric field and potential (the same inverse-square pattern)'] }
    }
  };
})();
