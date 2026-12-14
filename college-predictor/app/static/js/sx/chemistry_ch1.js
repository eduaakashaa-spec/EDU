/* Chemistry Studio (Class 12), Chapter 1 Solutions: Quick sheet, Tips and tricks and Infographic
   (drawn by static/js/studio_extras.js with the figure kit static/js/studio_figs.js; shapes in tools/studio_extras/check.js).
   Scope: CBSE 2025-26 and the rationalised NCERT chapter, as on the lesson page static/js/chemistry_ch1.js. Constants: Kb(water) 0.52, Kf(water) 1.86,
   Kf(benzene) 5.12 K kg/mol, R = 0.083 L bar/(mol K). */
(function () {
  var F = window.SX_FIG, C = F.C, SOL = '#ffe9d6';
  function T(x, y, t, o) { return F.lab(x, y, t, Object.assign({ s: 11, c: C.navy, b: 1 }, o || {})); }
  function M(x, y, t, o) { return F.mlab(x, y, t, o); }
  // a label with one subscript letter written _x ('ΔT_f = 0.40 K'): Unicode has no subscript b, f or H, so the letter goes in a smaller, lowered tspan
  function TS(x, y, t, o) {
    var s = (o && o.s) || 11, d = Math.round(s * 0.3);
    return T(x, y, t, o).replace(/_(.)([^<]*)<\/text>$/, function (m, c, rest) {
      return '<tspan font-size="' + Math.round(s * 0.75) + '" dy="' + d + '">' + c + '</tspan>' + (rest ? '<tspan dy="-' + d + '">' + rest + '</tspan>' : '') + '</text>';
    });
  }
  // solute particles (orange) at the given points
  function dots(pts, r, c) { return pts.map(function (p) { return F.dot(p[0], p[1], c || C.or, r || 3.2); }).join(''); }
  // a beaker of solution with solute particles, its top-left corner at (x, y)
  function solnBeaker(x, y, w, h, n) {
    var pts = [], i, lv = 0.72, top = y + h * (1 - lv);
    for (i = 0; i < n; i++) pts.push([x + 10 + ((i * 37) % (w - 20)), top + 8 + ((i * 23) % (h * lv - 16))]);
    return F.beakerFrag(x, y, w, h, { level: lv }) + dots(pts);
  }
  // vapour pressure curves p = a e^(3(x - 1)) inside the plot box (x from 0 to 1.15, p from 0 to 1.2)
  function vpBox(a, c, dash) { return F.plot(function (x) { var p = a * Math.exp(3 * (x - 1)); return p > 1.2 ? Infinity : p; }, { x: [0, 1.15], y: [0, 1.2], bx: 30, by: 10, bw: 150, bh: 94, c: c, dash: dash }); }

  // ---- figures (each a function, so every place gets its own copy)
  function fConc() {
    return F.svg(190, 110, solnBeaker(20, 16, 76, 84, 9) + T(108, 40, 'solute', { a: 'start', c: C.or }) + T(108, 54, 'n₂ mol', { a: 'start', c: C.or, b: 0 }) +
      T(108, 78, 'solvent', { a: 'start' }) + T(108, 92, 'mass W₁', { a: 'start', b: 0 }), 'a beaker of solution: a few solute particles spread through a large amount of solvent');
  }
  function fHenry() {
    return F.axes({ w: 190, h: 124, ox: 30, oy: 100, x: 'x (gas in solution)', y: 'p of gas', label: 'Henry law: the partial pressure of a gas is proportional to its mole fraction in solution; a gas with a larger K_H is less soluble',
      extra: F.line(30, 100, 120, 18, { c: C.bad, w: 2 }) + F.line(30, 100, 176, 52, { c: C.navy, w: 2 }) + TS(126, 26, 'large K_H', { a: 'start', c: C.bad, s: 10 }) + T(124, 40, 'less soluble', { a: 'start', c: C.bad, s: 9.5, b: 0 }) +
        TS(176, 78, 'small K_H', { a: 'end', s: 10 }) });
  }
  function fRaoult() {
    return F.axes({ w: 190, h: 124, ox: 30, oy: 100, x: 'x₂ (0 to 1)', y: 'pressure', label: 'Raoult law for two volatile liquids: each partial pressure and the total pressure are straight lines against composition',
      extra: F.line(30, 56, 180, 100, { c: C.navy, w: 1.6, dash: 1 }) + F.line(30, 100, 180, 22, { c: C.teal, w: 1.6, dash: 1 }) + F.line(30, 56, 180, 22, { c: C.or, w: 2.2 }) +
        T(100, 88, 'p₁', { c: C.navy }) + T(150, 50, 'p₂', { c: C.teal }) + T(98, 26, 'p total', { c: C.or }) + T(44, 44, 'p₁°', { s: 10, b: 0 }) + T(172, 12, 'p₂°', { s: 10, b: 0 }) });
  }
  function fDev() {
    return F.axes({ w: 190, h: 124, ox: 30, oy: 100, x: 'x₂ (0 to 1)', y: 'total p', label: 'total vapour pressure against composition: above the ideal straight line for positive deviation and below it for negative deviation',
      extra: F.line(30, 62, 180, 40, { c: C.mut, w: 1.4, dash: 1 }) + F.curve([[30, 62], [80, 28], [130, 20], [180, 40]], { c: C.bad, w: 2 }) + F.curve([[30, 62], [80, 80], [130, 74], [180, 40]], { c: C.navy, w: 2 }) +
        T(72, 13, '+ deviation', { c: C.bad, s: 10 }) + T(104, 92, '− deviation', { s: 10 }) + F.line(140, 8, 152, 8, { c: C.mut, w: 1.4, dash: 1 }) + T(156, 8, 'ideal', { c: C.mut, s: 9.5, b: 0, a: 'start' }) });
  }
  function fAzeo() {
    return F.axes({ w: 190, h: 124, ox: 30, oy: 100, x: 'composition', y: 'boiling T', label: 'boiling point against composition for a minimum-boiling azeotrope: the liquid and vapour curves meet at the lowest point',
      extra: F.curve([[30, 30], [70, 62], [112, 78], [150, 60], [180, 24]], { c: C.navy, w: 2 }) + F.curve([[30, 30], [70, 46], [112, 78], [150, 44], [180, 24]], { c: C.or, w: 2 }) +
        F.dot(112, 78, C.bad, 3.4) + T(112, 90, 'azeotrope', { c: C.bad, s: 10 }) + T(60, 22, 'vapour', { c: C.or, s: 10 }) + T(84, 82, 'liquid', { s: 10, a: 'end' }) });
  }
  function fRLVP() {
    var s = F.beakerFrag(18, 40, 62, 62, { level: 0.7 }) + F.beakerFrag(108, 40, 62, 62, { level: 0.7, fill: SOL }) + dots([[118, 64], [134, 76], [150, 62], [126, 90], [158, 86], [142, 94]]), k;
    for (k = 0; k < 4; k++) s += F.arrow(28 + k * 14, 54, 28 + k * 14, 26, { c: C.navy, w: 1.3, h: 5 });
    for (k = 0; k < 2; k++) s += F.arrow(124 + k * 22, 54, 124 + k * 22, 32, { c: C.navy, w: 1.3, h: 5 });
    return F.svg(190, 128, s + T(49, 14, 'pure: p₁°') + T(139, 14, 'solution: p₁') + T(49, 116, 'solvent', { s: 10, b: 0, c: C.ink }) + T(139, 116, 'fewer escape', { s: 9.5, b: 0, c: C.ink }),
      'fewer solvent molecules escape from a solution because solute particles take up part of the surface, so its vapour pressure is lower');
  }
  function fBoil() {
    var y1 = 104 - 0.7 / 1.2 * 94;
    return F.axes({ w: 190, h: 128, ox: 30, oy: 104, x: 'T', y: 'vapour pressure', label: 'vapour pressure against temperature: the solution curve lies below the solvent curve, so it reaches 1 atm at a higher temperature',
      extra: vpBox(1, C.navy) + vpBox(0.6, C.or) + F.line(30, y1, 176, y1, { c: C.mut, w: 1, dash: 1 }) + T(34, y1 - 8, '1 atm', { a: 'start', s: 10, c: C.mut }) +
        F.line(145, y1, 145, 104, { c: C.navy, w: 1, dash: 1 }) + F.line(167, y1, 167, 104, { c: C.or, w: 1, dash: 1 }) + F.arrow(147, 98, 165, 98, { c: C.bad, w: 1.3, h: 4, both: 1 }) + TS(156, 116, 'ΔT_b', { c: C.bad, s: 10.5 }) +
        F.line(36, 14, 48, 14, { c: C.navy, w: 2 }) + T(52, 14, 'solvent', { s: 10, a: 'start' }) + F.line(36, 26, 48, 26, { c: C.or, w: 2 }) + T(52, 26, 'solution', { s: 10, c: C.or, a: 'start' }) });
  }
  function fFreeze() {
    function bx(x) { return 30 + (x - 0.6) / 0.6 * 150; }
    function by(p) { return 104 - p / 1.6 * 94; }
    var o = { x: [0.6, 1.2], y: [0, 1.6], bx: 30, by: 10, bw: 150, bh: 94 }, xf = 1 + Math.log(0.6) / 3;
    return F.axes({ w: 190, h: 128, ox: 30, oy: 104, x: 'T', y: 'vapour pressure', label: 'vapour pressure against temperature: the solution curve meets the solid curve at a lower temperature, so the freezing point falls',
      extra: F.plot(function (x) { var p = Math.exp(6 * (x - 1)); return p > 1.6 ? Infinity : p; }, Object.assign({ c: C.teal }, o)) + F.plot(function (x) { return Math.exp(3 * (x - 1)); }, Object.assign({ c: C.navy }, o)) +
        F.plot(function (x) { return 0.6 * Math.exp(3 * (x - 1)); }, Object.assign({ c: C.or }, o)) +
        F.line(bx(1), by(1), bx(1), 104, { c: C.navy, w: 1, dash: 1 }) + F.line(bx(xf), by(Math.exp(6 * (xf - 1))), bx(xf), 104, { c: C.or, w: 1, dash: 1 }) +
        F.arrow(bx(xf) + 2, 98, bx(1) - 2, 98, { c: C.bad, w: 1.3, h: 4, both: 1 }) + TS(108, 116, 'ΔT_f', { c: C.bad, s: 10.5 }) +
        F.line(36, 14, 48, 14, { c: C.teal, w: 2 }) + T(52, 14, 'solid', { c: C.teal, s: 10, a: 'start' }) + F.line(36, 26, 48, 26, { c: C.navy, w: 2 }) + T(52, 26, 'solvent', { s: 10, a: 'start' }) +
        F.line(36, 38, 48, 38, { c: C.or, w: 2 }) + T(52, 38, 'solution', { s: 10, c: C.or, a: 'start' }) });
  }
  function tank(extra) {
    return F.rect(26, 22, 140, 86, { c: C.navy, w: 1.6 }) + F.rect(27, 62, 68, 45, { fill: C.water, c: 'none', w: 0 }) + F.rect(97, 40, 68, 67, { fill: SOL, c: 'none', w: 0 }) +
      F.line(96, 22, 96, 108, { c: C.ink, w: 2, dash: 1 }) + dots([[112, 60], [134, 74], [152, 56], [120, 92], [148, 96]]) + (extra || '');
  }
  function fOsmo() {
    return F.svg(190, 136, tank(F.arrow(62, 84, 128, 84, { c: C.navy, w: 1.6, h: 6 }) + F.line(170, 40, 170, 62, { c: C.bad, w: 1.2 }) + M(180, 51, 'h') +
      T(60, 52, 'solvent', { s: 10 }) + T(131, 32, 'solution', { s: 10, c: C.or })) + T(96, 122, 'semipermeable membrane', { s: 10, b: 0, c: C.ink }),
      'osmosis: solvent moves through a semipermeable membrane into the solution, raising its level; the pressure that stops this is the osmotic pressure');
  }
  function fRO() {
    return F.svg(190, 136, tank(F.rect(99, 26, 64, 10, { fill: C.f2, c: C.navy, w: 1.3 }) + F.arrow(131, 4, 131, 24, { c: C.bad, w: 2, h: 6 }) + F.arrow(128, 84, 60, 84, { c: C.navy, w: 1.6, h: 6 }) +
      T(150, 12, 'P > π', { c: C.bad, s: 10.5, a: 'start' }) + T(60, 52, 'pure water', { s: 10 })) + T(96, 122, 'membrane lets only water through', { s: 10, b: 0, c: C.ink }),
      'reverse osmosis: a pressure larger than the osmotic pressure pushes water out of the solution through the membrane');
  }
  function fVH() {
    var s = F.circ(30, 40, 9, { fill: C.f2, c: C.navy, w: 1.3 }) + F.circ(46, 40, 7, { fill: SOL, c: C.or, w: 1.3 }) + F.arrow(62, 40, 86, 40, { c: C.mut, w: 1.4, h: 5 }) +
      F.circ(104, 34, 9, { fill: C.f2, c: C.navy, w: 1.3 }) + F.circ(134, 46, 7, { fill: SOL, c: C.or, w: 1.3 }) + T(150, 40, 'i = 2', { a: 'start', c: C.bad }) + T(84, 62, 'NaCl: dissociation', { s: 10, b: 0, c: C.ink }) +
      F.circ(28, 92, 7, { fill: C.f1, c: C.teal, w: 1.3 }) + F.circ(50, 100, 7, { fill: C.f1, c: C.teal, w: 1.3 }) + F.arrow(64, 96, 86, 96, { c: C.mut, w: 1.4, h: 5 }) +
      F.circ(108, 96, 7, { fill: C.f1, c: C.teal, w: 1.3 }) + F.circ(122, 96, 7, { fill: C.f1, c: C.teal, w: 1.3 }) + T(140, 96, 'i ≈ 0.5', { a: 'start', c: C.bad }) + T(95, 118, 'ethanoic acid dimer (benzene)', { s: 10, b: 0, c: C.ink });
    return F.svg(190, 128, s, 'van’t Hoff factor: an ionic solid splits into more particles, i greater than 1; ethanoic acid pairs up in benzene, i less than 1');
  }
  function fThermo() {
    var s = F.rect(56, 10, 14, 92, { fill: '#ffffff', c: C.navy, w: 1.4, r: 7 }) + F.circ(63, 108, 11, { fill: '#e46a6a', c: C.navy, w: 1.4 }) + F.rect(60, 50, 6, 56, { fill: '#e46a6a', c: 'none', w: 0 }) +
      F.line(72, 36, 86, 36, { c: C.navy, w: 1.4 }) + F.line(72, 50, 86, 50, { c: C.or, w: 1.4 }) + T(90, 36, 'benzene 5.50 °C', { a: 'start', s: 10 }) + T(90, 50, 'solution 5.10 °C', { a: 'start', s: 10, c: C.or }) +
      F.arrow(80, 38, 80, 48, { c: C.bad, w: 1.2, h: 4, both: 1 }) + TS(90, 70, 'ΔT_f = 0.40 K', { a: 'start', c: C.bad, s: 10.5 });
    return F.svg(190, 124, s, 'a thermometer showing the freezing point of benzene falling by 0.40 K when a solute is dissolved in it');
  }
  function fParticles() {
    var s = '', i;
    s += T(30, 14, 'glucose', { s: 10 }) + T(95, 14, 'NaCl', { s: 10 }) + T(160, 14, 'K₂SO₄', { s: 10 });
    s += F.circ(30, 42, 7, { fill: C.f1, c: C.teal, w: 1.3 });
    s += F.circ(88, 34, 7, { fill: C.f2, c: C.navy, w: 1.3 }) + F.circ(102, 50, 6, { fill: SOL, c: C.or, w: 1.3 });
    for (i = 0; i < 2; i++) s += F.circ(150 + i * 20, 32, 6, { fill: C.f2, c: C.navy, w: 1.3 });
    s += F.circ(160, 52, 8, { fill: SOL, c: C.or, w: 1.3 });
    return F.svg(190, 90, s + T(30, 74, 'i = 1', { c: C.bad }) + T(95, 74, 'i = 2', { c: C.bad }) + T(160, 74, 'i = 3', { c: C.bad }), 'one formula unit gives 1 particle for glucose, 2 ions for NaCl and 3 ions for K2SO4');
  }
  function fHub() {
    var s = solnBeaker(80, 26, 72, 92, 10) + T(70, 44, 'p₁ falls', { a: 'end' }) + TS(70, 98, 'T_f falls', { a: 'end' }) + TS(162, 44, 'T_b rises', { a: 'start' }) + T(162, 98, 'π builds', { a: 'start' }) +
      F.arrow(72, 52, 84, 60, { c: C.or, w: 1.3, h: 4 }) + F.arrow(72, 90, 84, 84, { c: C.or, w: 1.3, h: 4 }) + F.arrow(160, 52, 148, 60, { c: C.or, w: 1.3, h: 4 }) + F.arrow(160, 90, 148, 84, { c: C.or, w: 1.3, h: 4 }) +
      T(115, 140, 'set by the number of particles', { s: 10.5, c: C.mut });
    return F.svg(230, 150, s, 'a solution with solute particles: its vapour pressure and freezing point fall, its boiling point rises and an osmotic pressure builds');
  }

  window.SX = {
    studio: 'chemistry', id: 'ch1',

    sheet: {
      title: 'Solutions',
      sub: 'Concentration, Henry’s and Raoult’s laws, ideal and non-ideal solutions, the four colligative properties and the van’t Hoff factor, on one page.',
      parts: [
        { name: 'Concentration and vapour pressure', panels: [
          { name: 'Expressing concentration', fig: fConc(), f: ['$m = \\dfrac{n_2}{W_1\\ (\\text{kg})}$', '$M = \\dfrac{n_2}{V\\ (\\text{L})}$', '$x_2 = \\dfrac{n_2}{n_1 + n_2}$', '$\\text{ppm} = \\dfrac{\\text{mass of solute}}{\\text{mass of solution}} \\times 10^6$'],
            pts: ['Mass %, ppm, mole fraction and molality do not change with temperature', 'Molarity changes, because volume changes with temperature', '$x_1 + x_2 = 1$'] },
          { name: 'Henry’s law', given: 'gas dissolving in a liquid', fig: fHenry(), f: ['$p = K_H\\,x$'],
            pts: ['Larger $K_H$ means a less soluble gas', 'Gas solubility falls as temperature rises', 'Uses: soda bottles sealed under high $\\mathrm{CO_2}$ pressure; divers’ tanks diluted with helium to avoid the bends'] },
          { name: 'Raoult’s law, two volatile liquids', fig: fRaoult(), f: ['$p_1 = p_1^\\circ x_1,\\ p_2 = p_2^\\circ x_2$', '$p_{total} = p_1^\\circ + (p_2^\\circ - p_1^\\circ)\\,x_2$', '$y_1 = \\dfrac{p_1}{p_{total}}$'],
            pts: ['Vapour is richer in the more volatile liquid', 'Henry’s law is Raoult’s law with $K_H$ in place of $p^\\circ$'] },
          { name: 'Ideal and non-ideal solutions', fig: fDev(),
            pts: ['Ideal: obeys Raoult’s law at all compositions, $\\Delta_{mix}H = 0$, $\\Delta_{mix}V = 0$ (n-hexane and n-heptane)', 'Positive deviation: A to B forces weaker, $\\Delta_{mix}H \\gt 0$ (ethanol and acetone)', 'Negative deviation: A to B forces stronger, $\\Delta_{mix}H \\lt 0$ (chloroform and acetone, by hydrogen bonding)'] },
          { name: 'Azeotropes', fig: fAzeo(),
            pts: ['Boil at constant composition: liquid and vapour have the same composition', 'Minimum boiling: large positive deviation, ethanol and water at about 95% ethanol by volume', 'Maximum boiling: large negative deviation, nitric acid and water at about 68% acid by mass'] },
          { name: 'Relative lowering of vapour pressure', given: 'non-volatile solute', fig: fRLVP(), f: ['$\\dfrac{p_1^\\circ - p_1}{p_1^\\circ} = x_2$', '$\\approx \\dfrac{n_2}{n_1}$ for a dilute solution'],
            pts: ['The first colligative property: depends only on the number of solute particles'] }
        ] },
        { name: 'Colligative properties', panels: [
          { name: 'Elevation of boiling point', fig: fBoil(), f: ['$\\Delta T_b = K_b\\,m$', '$K_b(\\text{water}) = 0.52\\ \\text{K kg mol}^{-1}$'],
            pts: ['The solution needs a higher temperature to reach 1 atm', '$\\Delta T_b$ in K equals $\\Delta T_b$ in °C'] },
          { name: 'Depression of freezing point', fig: fFreeze(), f: ['$\\Delta T_f = K_f\\,m$', '$K_f(\\text{water}) = 1.86,\\ K_f(\\text{benzene}) = 5.12\\ \\text{K kg mol}^{-1}$'],
            pts: ['Used in antifreeze (ethylene glycol) and salting icy roads'] },
          { name: 'Osmosis and osmotic pressure', fig: fOsmo(), f: ['$\\pi = CRT = \\dfrac{n_2}{V}RT$', '$R = 0.083\\ \\text{L bar mol}^{-1}\\text{K}^{-1}$'],
            pts: ['Isotonic: same $\\pi$ (blood and 0.9% NaCl, mass by volume)', 'Hypertonic outside: cells shrink; hypotonic outside: cells swell', 'Best for proteins and polymers: measured at room temperature, and $\\pi$ is large'] },
          { name: 'Reverse osmosis', fig: fRO(),
            pts: ['A pressure larger than $\\pi$ on the solution side drives water out of it', 'Desalination of sea water; cellulose acetate membranes pass water but not salt'] },
          { name: 'Molar mass from colligative data', fig: fThermo(), f: ['$M_2 = \\dfrac{1000\\,K_f\\,w_2}{\\Delta T_f\\,w_1}$', '$M_2 = \\dfrac{w_2RT}{\\pi V}$'],
            pts: ['$w_1$, $w_2$ in g; $K_b$ form is the same with $\\Delta T_b$'] },
          { name: 'Van’t Hoff factor $i$', fig: fVH(), f: ['$i = \\dfrac{\\text{normal molar mass}}{\\text{abnormal molar mass}}$', '$\\Delta T_f = iK_f m,\\ \\pi = iCRT$', 'Dissociation: $i = 1 + \\alpha(n - 1)$'],
            pts: ['$i \\gt 1$: dissociation (NaCl, $\\mathrm{K_2SO_4}$); $i \\lt 1$: association (ethanoic acid dimer in benzene)', 'Association into $n$-mers: $i = 1 - \\alpha\\left(1 - \\dfrac{1}{n}\\right)$'] }
        ] }
      ],
      boxes: [
        { kind: 'trick', title: 'Quick tricks', items: ['Colligative means count the particles: 0.1 m NaCl acts like about 0.2 m glucose', 'Same $m$ and same solvent: the larger $i$ gives the lowest freezing point', '$K_f$ is larger than $K_b$ for water, so $\\Delta T_f \\gt \\Delta T_b$ for the same solution'] },
        { kind: 'mistake', title: 'Common mistakes', items: ['Dividing by the mass of solution, not of solvent, in molality', 'Leaving the solvent mass in grams: use kg, or multiply by 1000', 'Forgetting $i$ for an electrolyte', 'Putting the volume in mL into $\\pi = CRT$: use L'] },
        { kind: 'key', title: 'Values to know', items: ['$K_b = 0.52$, $K_f = 1.86$ (water)', '$K_f = 5.12$ (benzene)', '$R = 0.083$ L bar or $0.0821$ L atm per mol per K', '0.9% saline is isotonic with blood'] }
      ]
    },

    tips: {
      title: 'Solutions',
      tagline: 'Count the particles, mind the units, and every colligative sum is one line.',
      about: { text: 'A solution is a mixture with the same composition throughout. Raoult’s law tells you its vapour pressure. A non-volatile solute lowers that vapour pressure, which raises the boiling point, lowers the freezing point and sets up an osmotic pressure. These four <b>colligative properties</b> depend only on how many solute particles there are, so they give the molar mass of the solute.', fig: fHub() },
      example: { text: '$18$ g of glucose ($M = 180$) in $500$ g of water: $m = \\dfrac{0.1}{0.5} = 0.2\\ \\text{mol kg}^{-1}$, so $\\Delta T_b = 0.52 \\times 0.2 = 0.104$ K and the solution boils at $373.15 + 0.104 = 373.25$ K.', fig: fBoil() },
      remember: ['Molality uses the mass of solvent in kg, not the mass of solution', 'Multiply by $i$ whenever the solute is ionic', '$\\Delta T$ is the same in K and in °C'],
      tips: [
        { icon: 'scale', col: 'navy', title: 'Molality first, then the property', how: 'Write $m = \\dfrac{w_2 \\times 1000}{M_2\\,w_1}$ with masses in grams, then multiply by $K_b$ or $K_f$. One line, no unit traps.', fig: fConc(),
          ex: ['$9$ g glucose in $250$ g water: $m = \\dfrac{9 \\times 1000}{180 \\times 250} = 0.2$', '$\\Delta T_f = 1.86 \\times 0.2 = 0.372$ K'] },
        { icon: 'plus', col: 'or', title: 'Count ions for $i$', how: 'For a strong electrolyte taken as fully dissociated, $i$ is the number of ions in one formula unit: NaCl 2, $\\mathrm{CaCl_2}$ 3, $\\mathrm{K_2SO_4}$ 3, $\\mathrm{K_4[Fe(CN)_6]}$ 5.', fig: fParticles(),
          ex: ['$0.05$ m $\\mathrm{K_2SO_4}$: $\\Delta T_f = 3 \\times 1.86 \\times 0.05 = 0.279$ K', 'Same $m$: freezing point order glucose $\\gt$ NaCl $\\gt$ $\\mathrm{K_2SO_4}$'] },
        { icon: 'graph', col: 'teal', title: 'Two volatile liquids: add the lines', how: 'Each partial pressure is $p^\\circ x$. Add them for $p_{total}$; the vapour composition is each partial pressure over the total.', fig: fRaoult(),
          ex: ['$p_A^\\circ = 100$, $p_B^\\circ = 60$ mm Hg, $x_A = 0.4$', '$p = 0.4 \\times 100 + 0.6 \\times 60 = 76$ mm Hg; $y_A = \\dfrac{40}{76} = 0.53$'] },
        { icon: 'drop', col: 'vio', title: 'Lowering of vapour pressure', how: 'Use $\\dfrac{p_1^\\circ - p_1}{p_1^\\circ} = x_2$. For a dilute solution $x_2 \\approx \\dfrac{n_2}{n_1}$; keep the full form when the solute is not dilute.', fig: fRLVP(),
          ex: ['$50$ g urea ($M = 60$) in $850$ g water, $p^\\circ = 23.8$ mm Hg', '$x_2 = \\dfrac{0.833}{0.833 + 47.22} = 0.0173$; $p = 23.8(1 - 0.0173) = 23.4$ mm Hg'] },
        { icon: 'search', col: 'amber', title: 'Molar mass from $\\Delta T_f$', how: 'Rearrange once and keep it: $M_2 = \\dfrac{1000\\,K_f\\,w_2}{\\Delta T_f\\,w_1}$. A small $\\Delta T$ means a large molar mass.', fig: fThermo(),
          ex: ['$1.00$ g solute in $50$ g benzene, $\\Delta T_f = 0.40$ K', '$M_2 = \\dfrac{1000 \\times 5.12 \\times 1.00}{0.40 \\times 50} = 256\\ \\text{g mol}^{-1}$'] },
        { icon: 'layers', col: 'ok', title: 'Osmotic pressure for big molecules', how: 'For proteins use $M_2 = \\dfrac{w_2RT}{\\pi V}$ with $V$ in L and $R = 0.083$ L bar per mol per K. Even for so dilute a solution $\\pi$ is large enough to measure at room temperature, while $\\Delta T_f$ would be too small to read.', fig: fOsmo(),
          ex: ['$1.26$ g protein in $200$ mL, $\\pi = 2.57 \\times 10^{-3}$ bar at $300$ K', '$M_2 = \\dfrac{1.26 \\times 0.083 \\times 300}{2.57 \\times 10^{-3} \\times 0.200} \\approx 6.1 \\times 10^{4}\\ \\text{g mol}^{-1}$'] },
        { icon: 'split', col: 'navy', title: 'Degree of dissociation from $i$', how: 'Find $i$ as observed over calculated, then $\\alpha = \\dfrac{i - 1}{n - 1}$ for dissociation into $n$ ions.', fig: fVH(),
          ex: ['$0.1$ m of a weak electrolyte AB freezes at $-0.2046$ °C', '$i = \\dfrac{0.2046}{1.86 \\times 0.1} = 1.10$; $\\alpha = \\dfrac{1.10 - 1}{2 - 1} = 0.10$'] },
        { icon: 'swap', col: 'or', title: 'Deviation from the forces', how: 'Compare the A to B attraction with A to A and B to B. Weaker: positive deviation, heat absorbed, minimum-boiling azeotrope. Stronger: negative deviation, heat given out, maximum-boiling azeotrope.', fig: fDev(),
          ex: ['Ethanol and acetone: positive (hydrogen bonds of ethanol broken)', 'Chloroform and acetone: negative (new hydrogen bond to the C=O)'] }
      ],
      types: { title: 'The four colligative properties', items: [
        { name: 'Lowering of vapour pressure', note: '$\\Delta p_1 / p_1^\\circ = x_2$', fig: fRLVP() },
        { name: 'Elevation of boiling point', note: '$\\Delta T_b = iK_b m$', fig: fBoil() },
        { name: 'Depression of freezing point', note: '$\\Delta T_f = iK_f m$', fig: fFreeze() },
        { name: 'Osmotic pressure', note: '$\\pi = iCRT$', fig: fOsmo() }
      ] },
      checklist: ['Can you convert between mass %, molality, molarity and mole fraction?', 'Can you state Henry’s law and give two uses of it?', 'Can you draw the Raoult’s law graph for two volatile liquids?', 'Can you explain positive and negative deviations with one example each, and link them to azeotropes?', 'Can you derive $M_2$ from $\\Delta T_b$, $\\Delta T_f$ and $\\pi$?', 'Can you find $i$ and the degree of dissociation or association?'],
      motto: 'Particles, not identity: count them and the answer follows.'
    },

    map: {
      title: 'Solutions',
      theme: 'Solute particles change how solvents behave',
      big: 'Dissolving a non-volatile solute lowers the solvent’s vapour pressure (Raoult’s law). From that one change come a higher boiling point, a lower freezing point and an osmotic pressure. All four depend only on the number of particles, so measuring them gives the molar mass, and the van’t Hoff factor corrects for ions and dimers.',
      hub: { name: 'Colligative properties', fig: fHub(), f: ['$\\dfrac{p_1^\\circ - p_1}{p_1^\\circ} = x_2$', '$\\Delta T = iKm$', '$\\pi = iCRT$'] },
      nodes: [
        { name: 'Concentration', fig: fConc(), key: '$m = n_2 / W_1(\\text{kg})$', note: 'Molality and mole fraction do not change with temperature.' },
        { name: 'Henry’s law', fig: fHenry(), key: '$p = K_H\\,x$', note: 'Gases dissolve less when warm; larger $K_H$, less soluble.' },
        { name: 'Raoult’s law', fig: fRaoult(), key: '$p_i = p_i^\\circ x_i$', note: 'Partial pressures add to the total.' },
        { name: 'Deviations and azeotropes', fig: fAzeo(), key: '$\\Delta_{mix}H \\ne 0$', note: 'Positive gives minimum boiling, negative gives maximum boiling.' },
        { name: 'Lowering of vapour pressure', key: '$\\Delta p_1 / p_1^\\circ = x_2$', note: 'The root of every colligative effect.' },
        { name: 'Boiling and freezing point', fig: fFreeze(), key: '$\\Delta T_b = K_b m,\\ \\Delta T_f = K_f m$', note: 'Water: 0.52 and 1.86 K kg/mol.' },
        { name: 'Osmotic pressure', fig: fOsmo(), key: '$\\pi = CRT$', note: 'Best for proteins; reverse osmosis desalinates.' },
        { name: 'Van’t Hoff factor', fig: fVH(), key: '$i = 1 + \\alpha(n - 1)$', note: 'Above 1 for ions, below 1 for dimers.' }
      ],
      links: [[2, 3, 'real liquids depart from it'], [2, 4, 'with a non-volatile solute gives'], [4, 5, 'a lower vapour pressure shifts'], [0, 5, 'molality feeds'], [5, 7, 'abnormal molar mass reveals'], [1, 2, 'same straight-line form as']],
      flow: { title: 'How to solve a colligative problem', steps: ['Write the masses of solute and solvent in g', 'Find the moles of solute and then the molality (or molarity for $\\pi$)', 'Decide $i$: 1 for molecules, the ion count for strong electrolytes', 'Use $\\Delta T = iKm$ or $\\pi = iCRT$', 'Rearrange for $M_2$ or $\\alpha$ if that is asked'] },
      numbers: [['$0.52$', '$K_b$ of water, K kg/mol'], ['$1.86$', '$K_f$ of water, K kg/mol'], ['$5.12$', '$K_f$ of benzene, K kg/mol'], ['$0.083$', '$R$ in L bar per mol per K'], ['0.9%', 'saline isotonic with blood'], ['about 95%', 'ethanol in its water azeotrope, by volume']],
      connect: { before: ['Mole concept and stoichiometry (Class 11)', 'Gas laws and equilibrium (Class 11)'], after: ['Chapter 2: conductance of electrolyte solutions', 'Chapter 3: rates in solution'] }
    }
  };
})();
