/* Chemistry Studio (Class 11), Chapter 5 Chemical Thermodynamics: Quick sheet, Tips and tricks and Infographic
   (drawn by static/js/studio_extras.js with the figure kit static/js/studio_figs.js; shapes in tools/studio_extras/check.js).
   Scope: the rationalised NCERT chapter and CBSE 2025-26 Unit 5, as on the lesson page static/js/chemistry11_ch5.js.
   Sign convention: IUPAC, as in NCERT (q and w positive when energy enters the system; w = −p_ext ΔV).
   Constants: R = 8.314 J K⁻¹ mol⁻¹, 1 L bar = 100 J; standard data at 298 K and 1 bar (NCERT values: Δf H° of CO₂ −393.5, H₂O(l) −285.8,
   CH₄ −74.8 kJ mol⁻¹; NaCl lattice 788 and hydration −784 kJ mol⁻¹). The p-V work graph (1 mol at 300 K), the Hess, formation, bond-enthalpy
   and solution diagrams and the ΔG against T line for CaCO₃ are drawn to scale. */
(function () {
  var F = window.SX_FIG, C = F.C, PG = '#d9efe3', PA = '#fbe7c2', PR = '#f9dcdc';
  function T(x, y, t, o) { return F.lab(x, y, t, Object.assign({ s: 11, c: C.navy, b: 1 }, o || {})); }
  function op(s, v) { return s.replace(/^<([a-z]+) /, '<$1 opacity="' + v + '" '); }
  // a level line with its label, for energy diagrams
  function lvl(x1, x2, y, t, tx, ty, a) { return F.line(x1, y, x2, y, { c: C.ink, w: 2 }) + T(tx, ty, t, { s: 8, b: 0, c: C.ink, a: a || 'middle' }); }
  function vArr(x, y1, y2, t, c, side) { return F.arrow(x, y1, x, y2, { c: c || C.navy, w: 1.6, h: 5.5 }) + (t ? T(side === 'l' ? x - 4 : x + 4, (y1 + y2) / 2, t, { s: 8.5, c: c || C.navy, a: side === 'l' ? 'end' : 'start' }) : ''); }

  // ---- figures (each a function, so every place gets its own copy)
  function fSystems() {
    var s = '';
    function heat(x, y) { return F.arrow(x, y, x + 14, y, { c: C.or, w: 1.5, h: 4.5, both: 1 }); }
    // open beaker
    s += F.beakerFrag(22, 28, 36, 44, { level: 0.55 }) + F.arrow(40, 30, 40, 10, { c: C.blue, w: 1.5, h: 5 }) + heat(4, 54);
    // closed flask with a stopper
    s += F.beakerFrag(97, 28, 36, 44, { level: 0.55 }) + F.rect(93, 22, 44, 6, { fill: C.f3, c: C.navy, w: 1.2, r: 2 }) + heat(79, 54);
    // isolated: double wall with a lid
    s += F.rect(166, 24, 48, 50, { fill: '#ffffff', c: C.navy, w: 1.6, r: 6 }) + F.rect(172, 30, 36, 40, { fill: C.water, c: C.navy, w: 1.2, r: 4 }) + F.rect(164, 18, 52, 6, { fill: C.f3, c: C.navy, w: 1.2, r: 2 });
    [['open', 'energy and matter', 40], ['closed', 'energy only', 115], ['isolated', 'neither', 190]].forEach(function (e) { s += T(e[2], 86, e[0], { s: 10 }) + T(e[2], 98, e[1], { s: 8.5, b: 0, c: C.ink }); });
    return F.svg(226, 104, s, 'three kinds of system: an open beaker exchanges energy and matter with the surroundings, a stoppered flask exchanges energy only, an insulated vessel exchanges neither');
  }
  function fStateFn() {
    var s = F.path('M60 30 Q86 82 166 86', { c: C.or, w: 2 }) + F.path('M60 30 L60 86 L166 86', { c: C.navy, w: 1.6, dash: 1 });
    s += F.dot(60, 30, C.navy, 3) + F.dot(166, 86, C.navy, 3) + T(50, 26, 'A', { s: 10 }) + T(176, 82, 'B', { s: 10 });
    s += T(132, 24, 'ΔU same for both paths', { s: 8.5, c: C.ok }) + T(132, 37, 'q and w differ', { s: 8.5, c: C.or });
    return F.axes({ w: 200, h: 128, ox: 30, oy: 104, x: 'V', y: 'p', label: 'two paths from state A to state B on a pressure against volume graph: the change in internal energy is the same, but heat and work differ', extra: s });
  }
  function fFirstLaw() {
    var s = F.rect(70, 26, 80, 52, { fill: C.f1, c: C.navy, w: 1.6, r: 6 }) + T(110, 40, 'system', { s: 10, b: 0, c: C.ink }) + T(110, 60, 'ΔU = q + w', { s: 11.5 });
    s += F.arrow(18, 40, 66, 40, { c: C.or, w: 2, h: 6 }) + T(42, 31, 'heat in, +', { s: 8.5, c: C.or }) + F.arrow(66, 66, 18, 66, { c: C.or, w: 2, h: 6 }) + T(42, 77, 'heat out, −', { s: 8.5, c: C.or });
    s += F.arrow(202, 40, 154, 40, { c: C.navy, w: 2, h: 6 }) + T(178, 31, 'work on, +', { s: 8.5 }) + F.arrow(154, 66, 202, 66, { c: C.navy, w: 2, h: 6 }) + T(178, 77, 'work by, −', { s: 8.5 });
    s += T(110, 98, 'IUPAC: energy into the system is positive', { s: 8.5, b: 0, c: C.ink });
    return F.svg(220, 106, s, 'first law with the IUPAC sign convention: heat absorbed and work done on the system are positive, heat given out and work done by the system are negative, and delta U equals q plus w');
  }
  function fPV() {
    var X = function (v) { return 30 + v * 7.818; }, Y = function (p) { return 106 - p * 16.7; }, pts = [], v;
    for (v = 5; v <= 20.001; v += 0.5) pts.push([X(v), Y(24.94 / v)]);
    var area = [[X(5), 106]].concat(pts).concat([[X(20), 106]]);
    var s = F.poly(area, { fill: C.f2, c: 'none', w: 0 }) + op(F.rect(X(5), Y(1.25), X(20) - X(5), 106 - Y(1.25), { fill: C.or2, c: C.or, w: 1.4 }), 0.9);
    s += F.path('M' + pts.map(function (p) { return p[0].toFixed(1) + ' ' + p[1].toFixed(1); }).join(' L'), { c: C.navy, w: 2 });
    s += T(126, 96, 'one step, 1.25 bar: 1875 J', { s: 8, c: C.or }) + T(140, 42, 'reversible isotherm', { s: 8.5, c: C.navy }) + T(140, 54, 'area 3458 J', { s: 8.5, c: C.navy });
    s += T(X(5), 113, '5', { s: 8, b: 0, c: C.mut }) + T(X(20), 113, '20', { s: 8, b: 0, c: C.mut }) + F.dot(X(5), Y(4.988), C.navy, 2.4) + T(X(5) + 6, Y(4.988), '4.99 bar', { s: 8, b: 0, c: C.ink, a: 'start' });
    return F.axes({ w: 212, h: 128, ox: 30, oy: 106, x: 'V / L', y: 'p / bar', label: 'work as area under the external pressure for 1 mol of ideal gas at 300 K expanding from 5 L to 20 L: one step against 1.25 bar gives 1875 J; the reversible isotherm encloses 3458 J; drawn to scale', extra: s });
  }
  function fPiston() {
    var s = F.path('M40 18 L40 92 L140 92 L140 18', { c: C.navy, w: 2.2 });
    s += F.rect(42, 58, 96, 33, { fill: C.f1, c: 'none', w: 0 }) + F.rect(42, 40, 96, 33, { fill: C.f1, c: 'none', w: 0 });
    [[55, 84], [72, 66], [90, 80], [108, 62], [124, 86], [62, 50], [98, 47], [130, 70], [82, 56]].forEach(function (d) { s += F.dot(d[0], d[1], C.navy, 2); });
    s += F.rect(42, 32, 96, 8, { fill: C.f3, c: C.navy, w: 1.3 }) + F.line(42, 54, 138, 54, { c: C.mut, w: 1, dash: 1 });
    [62, 90, 118].forEach(function (x) { s += F.arrow(x, 8, x, 30, { c: C.or, w: 1.6, h: 5 }); });
    s += T(150, 16, 'p', { s: 11, c: C.or, a: 'start', it: 1 }) + T(158, 20, 'ext', { s: 8, c: C.or, a: 'start' });
    s += F.arrow(150, 54, 150, 40, { c: C.ok, w: 1.4, h: 4.5, both: 1 }) + T(155, 47, 'Δl', { s: 9, c: C.ok, a: 'start' }) + T(155, 62, 'start', { s: 8, b: 0, c: C.mut, a: 'start' });
    s += T(100, 104, 'gas pushes the piston out: w is negative', { s: 8.5, b: 0, c: C.ink });
    return F.svg(200, 110, s, 'a gas in a cylinder pushes a piston out by a distance delta l against an external pressure: the work done is minus p external times the change in volume, A times delta l');
  }
  function fDHDU() {
    var s = T(105, 11, 'N₂(g) + 3H₂(g) → 2NH₃(g)', { s: 10 }) + T(105, 26, 'Δn(g) = 2 − 4 = −2; kJ mol⁻¹', { s: 8.5, b: 0, c: C.ink });
    s += F.line(30, 40, 160, 40, { c: C.mut, w: 1.2 });
    s += F.rect(48, 40, 30, 92.2 * 0.6, { fill: C.or2, c: C.or, w: 1.3 }) + F.rect(102, 40, 30, 87.2 * 0.6, { fill: C.f1, c: C.navy, w: 1.3 });
    s += T(63, 104, 'ΔH −92.2', { s: 9, c: C.or }) + T(117, 104, 'ΔU −87.2', { s: 9 });
    s += T(146, 64, 'Δn(g)RT', { s: 8.5, c: C.ok, a: 'start' }) + T(146, 76, '= −4.96 kJ', { s: 8.5, c: C.ok, a: 'start' });
    return F.svg(210, 112, s, 'ammonia synthesis: four moles of gas give two, so delta n gas is minus 2; delta H minus 92.2 kJ and delta U minus 87.2 kJ drawn to scale, differing by 4.96 kJ');
  }
  function fCalor() {
    var s = F.beakerFrag(12, 30, 76, 62, { level: 0.82 }) + F.rect(32, 52, 34, 34, { fill: '#b9c2d3', c: C.navy, w: 1.4, r: 4 }) + T(49, 69, 'bomb', { s: 8, b: 0, c: C.navy });
    s += F.line(42, 52, 42, 14, { c: C.ink, w: 1.2 }) + F.line(56, 52, 56, 14, { c: C.ink, w: 1.2 }) + F.line(78, 10, 78, 78, { c: C.bad, w: 2 }) + F.circ(78, 80, 3.5, { fill: C.bad, c: C.bad, w: 1 });
    s += T(50, 104, 'bomb, constant V', { s: 8.5, b: 0, c: C.ink }) + T(50, 115, 'gives ΔU', { s: 9, c: C.navy });
    s += F.path('M134 44 L142 92 L178 92 L186 44 Z', { fill: C.water, c: C.navy, w: 1.6 }) + F.rect(130, 38, 60, 6, { fill: C.f3, c: C.navy, w: 1.2, r: 2 });
    s += F.line(172, 14, 172, 82, { c: C.bad, w: 2 }) + F.circ(172, 84, 3.5, { fill: C.bad, c: C.bad, w: 1 }) + F.path('M150 20 L150 82 L160 82', { c: C.ink, w: 1.3 });
    s += T(160, 104, 'cup, constant p', { s: 8.5, b: 0, c: C.ink }) + T(160, 115, 'gives ΔH', { s: 9, c: C.or });
    return F.svg(220, 122, s, 'a bomb calorimeter, a sealed steel vessel in a water bath at constant volume, measures delta U; a coffee-cup calorimeter open at constant pressure measures delta H');
  }
  function fHess() {
    var Y = function (E) { return 22 - E * 0.3; }, s = '';
    s += lvl(16, 142, Y(0), 'C(graphite) + O₂(g)', 16, 13, 'start') + lvl(120, 204, Y(-110.5), 'CO(g) + ½O₂(g)', 140, Y(-110.5) - 8, 'start') + lvl(16, 204, Y(-393.5), 'CO₂(g)', 110, Y(-393.5) + 9);
    s += vArr(40, Y(0), Y(-393.5), '−393.5', C.navy) + vArr(130, Y(0), Y(-110.5), '−110.5', C.or) + vArr(180, Y(-110.5), Y(-393.5), '−283.0', C.navy);
    return F.svg(220, 156, s, 'Hess law cycle drawn to scale in kJ per mol: carbon to carbon dioxide directly, minus 393.5, equals carbon to carbon monoxide, minus 110.5, plus carbon monoxide to carbon dioxide, minus 283.0');
  }
  function fFormation() {
    var Y = function (E) { return 20 - E * 0.12; }, s = '';
    s += lvl(14, 112, Y(0), 'C(graphite) + 2H₂(g) + 2O₂(g)', 14, 12, 'start') + lvl(112, 206, Y(-74.8), 'CH₄(g) + 2O₂(g)', 206, Y(-74.8) + 9, 'end') + lvl(14, 206, Y(-965.1), 'CO₂(g) + 2H₂O(l)', 110, Y(-965.1) + 9);
    s += F.arrow(124, Y(0), 124, Y(-74.8), { c: C.navy, w: 1.4, h: 4 }) + vArr(40, Y(0), Y(-965.1), 'products −965.1', C.navy) + vArr(190, Y(-74.8), Y(-965.1), 'ΔcH° −890.3', C.or, 'l');
    return F.svg(220, 152, s, 'enthalpy diagram for burning methane drawn to scale in kJ per mol: elements at zero, methane and oxygen at minus 74.8, carbon dioxide and liquid water at minus 965.1, so the enthalpy of combustion is minus 890.3');
  }
  function fBond() {
    var Y = function (E) { return 16 + (678 - E) * 0.14; }, s = '';
    s += lvl(20, 200, Y(678), '2H(g) + 2Cl(g)', 110, 8) + lvl(20, 130, Y(0), 'H₂(g) + Cl₂(g)', 46, Y(0) - 8, 'start') + lvl(100, 200, Y(-184), '2HCl(g)', 150, Y(-184) + 9);
    s += vArr(40, Y(0), Y(678), 'broken +678', C.navy) + vArr(170, Y(678), Y(-184), 'formed −862', C.ok, 'l') + vArr(116, Y(0), Y(-184), '−184', C.or);
    return F.svg(220, 150, s, 'bond enthalpy diagram drawn to scale in kJ: breaking one H to H and one Cl to Cl bond needs 678, forming two H to Cl bonds releases 862, so the reaction gives out 184');
  }
  function fSolution() {
    var Y = function (E) { return 18 + (788 - E) * 0.115; }, s = '';
    s += lvl(20, 210, Y(788), 'Na⁺(g) + Cl⁻(g)', 115, 9) + lvl(20, 100, Y(0), 'NaCl(s)', 60, Y(0) + 9) + lvl(124, 210, Y(4), 'Na⁺(aq) + Cl⁻(aq)', 167, Y(0) + 9);
    s += vArr(40, Y(0), Y(788), 'lattice +788', C.navy) + vArr(198, Y(788), Y(4), 'hydration −784', C.ok, 'l');
    s += T(115, 126, 'ΔsolH = 788 − 784 = +4 kJ mol⁻¹', { s: 9, c: C.or });
    return F.svg(230, 132, s, 'dissolving sodium chloride drawn to scale: lattice enthalpy plus 788 kJ per mol to make gaseous ions, hydration enthalpy minus 784, so the enthalpy of solution is only plus 4');
  }
  function fEntropy() {
    var s = '';
    [10, 82, 154].forEach(function (x) { s += F.rect(x, 8, 56, 50, { fill: '#ffffff', c: C.navy, w: 1.4, r: 4 }); });
    for (var i = 0; i < 4; i++) { for (var j = 0; j < 3; j++) s += F.circ(19 + i * 12.5, 24 + j * 12, 4.6, { fill: C.f2, c: C.navy, w: 1 }); }
    [[90, 51], [100, 52], [110, 50], [120, 52], [130, 51], [95, 42], [106, 41], [117, 43], [128, 41], [101, 32], [122, 33], [112, 31]].forEach(function (d) { s += F.circ(d[0], d[1], 4.6, { fill: C.f2, c: C.navy, w: 1 }); });
    [[164, 20, 172, 16], [188, 46, 196, 50], [200, 22, 206, 28], [172, 42, 166, 48]].forEach(function (d) { s += F.circ(d[0], d[1], 4.6, { fill: C.or2, c: C.or, w: 1 }) + F.arrow(d[0], d[1], d[2], d[3], { c: C.or, w: 1, h: 3.5 }); });
    s += T(38, 70, 'solid', { s: 9.5 }) + T(110, 70, 'liquid', { s: 9.5 }) + T(182, 70, 'gas', { s: 9.5, c: C.or });
    s += F.arrow(20, 82, 200, 82, { c: C.or, w: 1.6, h: 6 }) + T(110, 92, 'entropy increases', { s: 8.5, b: 0, c: C.ink });
    return F.svg(220, 98, s, 'particles in a solid are ordered, in a liquid they are close but disordered, in a gas they are far apart and moving: entropy increases from solid to liquid to gas');
  }
  function fGibbs(big) {
    var s = '', q = [[30, 14, PR, C.bad, 'never', 'spontaneous'], [114, 14, PA, C.amber, 'spontaneous', 'at high T'], [30, 74, PA, C.amber, 'spontaneous', 'at low T'], [114, 74, PG, C.ok, 'always', 'spontaneous']];
    q.forEach(function (e) { s += F.rect(e[0], e[1], 76, 52, { fill: e[2], c: e[3], w: 1.2, r: 5 }) + T(e[0] + 38, e[1] + 20, e[4], { s: 8.5, c: e[3] }) + T(e[0] + 38, e[1] + 33, e[5], { s: 8.5, c: e[3] }); });
    s += F.arrow(27, 70, 193, 70, { c: C.navy, w: 1.3, h: 5, both: 1 }) + F.arrow(110, 132, 110, 6, { c: C.navy, w: 1.3, h: 5, both: 1 });
    s += T(14, 70, 'ΔS −', { s: 8.5 }) + T(208, 70, 'ΔS +', { s: 8.5 }) + T(124, 7, 'ΔH +', { s: 8.5, a: 'start' }) + T(124, 133, 'ΔH −', { s: 8.5, a: 'start' });
    var label = 'the four sign cases of delta G equals delta H minus T delta S: delta H positive and delta S negative never spontaneous; both positive spontaneous at high temperature; both negative spontaneous at low temperature; delta H negative and delta S positive always spontaneous';
    return big ? F.svg(264, 166, '<g transform="scale(1.2)">' + s + '</g>', label) : F.svg(222, 138, s, label);
  }
  function fGvsT() {
    var X = function (t) { return 30 + t * 0.1075; }, Y = function (g) { return 106 - (g + 100) * 0.32; }, G = function (t) { return 178.3 - 0.1605 * t; };
    var s = F.line(30, Y(0), 202, Y(0), { c: C.mut, w: 1, dash: 1 }) + F.line(X(0), Y(G(0)), X(1600), Y(G(1600)), { c: C.or, w: 2 });
    s += F.dot(X(1111), Y(0), C.navy, 3) + T(X(1111) - 4, 84, '1111 K', { s: 8.5, a: 'end' }) + F.dot(X(298), Y(G(298)), C.navy, 2.6) + T(X(298) + 5, 24, '+130.5 at 298 K', { s: 8, b: 0, c: C.ink, a: 'start' });
    s += T(80, 66, 'not spontaneous', { s: 8, b: 0, c: C.bad }) + T(180, 64, 'spontaneous', { s: 8, b: 0, c: C.ok });
    return F.axes({ w: 212, h: 128, ox: 30, oy: 106, x: 'T / K, 0 to 1600', y: 'ΔG° / kJ', label: 'delta G standard for the decomposition of calcium carbonate against temperature, drawn to scale: plus 130.5 kJ per mol at 298 K, falling to zero at 1111 K and negative above it', extra: s });
  }

  window.SX = {
    studio: 'chemistry11', id: 'ch5',

    sheet: {
      title: 'Chemical Thermodynamics',
      sub: 'The first law, work, enthalpy and calorimetry, thermochemistry with Hess’s law and bond enthalpies, and spontaneity through entropy and Gibbs energy.',
      parts: [
        { name: 'Energy, work and the first law', panels: [
          { name: 'System and surroundings', fig: fSystems(),
            pts: ['System: the part studied; surroundings: the rest of the universe', 'Open: energy and matter cross; closed: energy only; isolated: neither', 'The state is fixed by state variables p, V, T and n'] },
          { name: 'State functions and properties', fig: fStateFn(),
            pts: ['State functions (U, H, S, G, p, V, T) depend only on the state', 'q and w depend on the path; their sum q + w does not', 'Extensive: V, U, H, C. Intensive: T, p, density, molar quantities'] },
          { name: 'First law', fig: fFirstLaw(), f: ['$\\Delta U = q + w$', 'adiabatic: $\\Delta U = w_{ad}$'],
            pts: ['q and w are positive when energy enters the system (IUPAC, NCERT)', '500 J of heat in and 200 J of work done by the gas: ΔU = +300 J', 'Constant volume: $\\Delta U = q_V$; cyclic process: ΔU = 0'] },
          { name: 'Work of expansion', given: '1 mol ideal gas, 300 K, 5 L to 20 L', fig: fPV(), f: ['$w = -p_{ext}\\,\\Delta V$', '$w_{rev} = -2.303\\,nRT \\log \\dfrac{V_f}{V_i}$'],
            pts: ['One step at 1.25 bar: w = −18.75 L bar = −1875 J', 'Reversible: w = −3458 J, the most work an expansion can give', 'Free expansion ($p_{ext} = 0$): w = 0. Isothermal ideal gas: ΔU = 0, q = −w'] },
          { name: 'Enthalpy: ΔH and ΔU', fig: fDHDU(), f: ['$H = U + pV$', '$\\Delta H = \\Delta U + \\Delta n_g RT$'],
            pts: ['ΔH is the heat at constant pressure, $q_p$', 'Count gas moles only: products minus reactants', 'Water at 373 K: ΔvapH = 41 kJ mol⁻¹, so ΔU = 41 − 3.1 = 37.9 kJ mol⁻¹'] },
          { name: 'Heat capacity and calorimetry', fig: fCalor(), f: ['$q = C\\,\\Delta T = mc\\,\\Delta T$', '$C_p - C_V = R$'],
            pts: ['Bomb calorimeter (constant V) gives ΔU; coffee cup (constant p) gives ΔH', '1.00 g graphite, C = 10.0 kJ K⁻¹, ΔT = 3.28 K: ΔU = −394 kJ mol⁻¹', 'Temperature rises: the reaction is exothermic, q negative'] }
        ] },
        { name: 'Thermochemistry', panels: [
          { name: 'Standard enthalpy of formation', fig: fFormation(), f: ['$\\Delta_r H^\\circ = \\Sigma\\,\\Delta_f H^\\circ(\\text{products}) - \\Sigma\\,\\Delta_f H^\\circ(\\text{reactants})$'],
            pts: ['1 mol of a compound from its elements in their reference states, at 1 bar', 'ΔfH° = 0 for an element in its reference state: graphite, O₂(g), Br₂(l)', 'CH₄: [−393.5 + 2(−285.8)] − (−74.8) = −890.3 kJ mol⁻¹'] },
          { name: 'Hess’s law', fig: fHess(),
            pts: ['ΔH is the same by any route, because H is a state function', 'Reverse an equation: change the sign. Multiply it: multiply ΔH', 'C → CO: −393.5 − (−283.0) = −110.5 kJ mol⁻¹'] },
          { name: 'Bond enthalpy', fig: fBond(), f: ['$\\Delta_r H = \\Sigma\\,\\text{BE}_{\\text{broken}} - \\Sigma\\,\\text{BE}_{\\text{formed}}$'],
            pts: ['Gas-phase reactions only; mean bond enthalpies give estimates', 'H₂ + Cl₂ → 2HCl: 436 + 242 − 2(431) = −184 kJ', 'ΔaH(CH₄) = 1665 kJ mol⁻¹, so mean C-H = 416 kJ mol⁻¹'] },
          { name: 'Other enthalpy changes', fig: fSolution(), f: ['$\\Delta_{sub}H = \\Delta_{fus}H + \\Delta_{vap}H$', '$\\Delta_{sol}H = \\Delta_{lattice}H + \\Delta_{hyd}H$'],
            pts: ['Combustion is always exothermic: CH₄ −890.3 kJ mol⁻¹', 'Lattice enthalpy of NaCl +788 kJ mol⁻¹, from a Born-Haber cycle', 'NaCl dissolves with 788 + (−784) = +4 kJ mol⁻¹'] }
        ] },
        { name: 'Spontaneity', panels: [
          { name: 'Entropy', fig: fEntropy(), f: ['$\\Delta S = \\dfrac{q_{rev}}{T}$'],
            pts: ['Entropy measures how spread out energy and matter are: gas > liquid > solid', 'Ice melting: 6000 ÷ 273 = +22.0 J K⁻¹ mol⁻¹', 'N₂ + 3H₂ → 2NH₃: ΔrS° = −198.7 J K⁻¹ mol⁻¹ (fewer gas moles)'] },
          { name: 'Second and third laws', f: ['$\\Delta S_{total} = \\Delta S_{sys} + \\Delta S_{surr} \\gt 0$'],
            pts: ['Spontaneous: goes by itself once started; it may still be slow', 'Being exothermic is not enough: ice melts and NH₄NO₃ dissolves while absorbing heat', 'Third law: S = 0 for a perfect crystal at 0 K; S° of an element is not zero'] },
          { name: 'Gibbs energy', fig: fGibbs(), f: ['$\\Delta G = \\Delta H - T\\Delta S$'],
            pts: ['ΔG negative: spontaneous; positive: not; zero: equilibrium', 'Same signs of ΔH and ΔS: temperature decides', '$\\Delta G = -T\\Delta S_{total}$; −ΔG is the largest useful work'] },
          { name: 'Crossover temperature and K', fig: fGvsT(), f: ['$T = \\dfrac{\\Delta H}{\\Delta S}$', '$\\Delta G^\\circ = -2.303\\,RT \\log K$'],
            pts: ['CaCO₃ → CaO + CO₂: ΔG° = 178.3 − 298 × 0.1605 = +130.5 kJ mol⁻¹', 'Spontaneous above 178 300 ÷ 160.5 = 1111 K', 'ΔG° = −13.6 kJ mol⁻¹ at 298 K gives K ≈ 2.4 × 10²'] }
        ] }
      ],
      boxes: [
        { kind: 'trick', title: 'Quick tricks', items: ['Into the system is plus: heat absorbed and work done on it', 'Only the (g) labels count in $\\Delta n_g$', 'Formation: products minus reactants. Bonds: broken minus formed'] },
        { kind: 'mistake', title: 'Common mistakes', items: ['Using the gas pressure instead of $p_{ext}$ in the work', 'Mixing J and kJ in $\\Delta G = \\Delta H - T\\Delta S$ or $\\Delta H = \\Delta U + \\Delta n_g RT$', 'Giving ΔfH° = 0 to a compound, or S° = 0 to an element', 'Saying ΔG° = 0 at equilibrium: it is ΔG that is zero'] },
        { kind: 'key', title: 'Exam focus', items: ['CBSE: first-law numericals, ΔH and ΔU, Hess’s law, bond enthalpy, ΔG and spontaneity', 'JEE Main and NEET: crossover temperature, ΔG° and K, reversible work, $C_p$ and $C_V$'] }
      ]
    },

    tips: {
      title: 'Chemical Thermodynamics',
      tagline: 'Energy is never lost: the first law keeps the books, and ΔG decides which way a change goes.',
      about: { text: 'Thermodynamics follows energy as it crosses the boundary between a system and its surroundings, as heat or as work. The first law says the internal energy changes by exactly what crosses: ΔU = q + w. Enthalpy handles reactions at constant pressure. Entropy and Gibbs energy tell whether a change can happen by itself.', fig: fSystems() },
      example: { text: 'Is CaCO₃(s) → CaO(s) + CO₂(g) spontaneous at 298 K? ΔH° = +178.3 kJ mol⁻¹ and ΔS° = +160.5 J K⁻¹ mol⁻¹ = 0.1605 kJ K⁻¹ mol⁻¹. ΔG° = 178.3 − 298 × 0.1605 = +130.5 kJ mol⁻¹: not spontaneous. It becomes spontaneous above $T = \\dfrac{178.3}{0.1605} = 1111$ K, taking ΔH and ΔS as constant.', fig: fGvsT() },
      remember: ['Energy into the system is positive', 'Convert J and kJ before you combine terms', 'ΔfH° = 0 for elements in their reference states; S° is not zero', 'ΔG = 0 at equilibrium; ΔG° = −RT ln K'],
      tips: [
        { icon: 'plus', col: 'navy', title: 'Into the system is plus', how: 'Heat absorbed and work done on the system are positive. Heat given out and work done by the system are negative. Then ΔU = q + w.', fig: fFirstLaw(),
          ex: ['Absorbs 500 J, does 200 J of work: ΔU = 500 − 200 = +300 J', 'Compressed by 150 J, loses 60 J of heat: ΔU = 150 − 60 = +90 J'] },
        { icon: 'ruler', col: 'teal', title: 'Use the external pressure', how: 'In $w = -p_{ext}\\Delta V$ use the pressure the gas pushes against, not its own pressure. Multiply L bar by 100 to get joule.', fig: fPiston(),
          ex: ['1.25 bar, 5 L to 20 L: w = −1.25 × 15 = −18.75 L bar = −1875 J', 'Into a vacuum: $p_{ext} = 0$, so w = 0'] },
        { icon: 'graph', col: 'vio', title: 'Reversible gives the most work', how: 'Work is the area under the external pressure on a p-V graph. A reversible path follows the isotherm and encloses the largest area.', fig: fPV(),
          ex: ['1 mol, 300 K, 5 L to 20 L: one step 1875 J, reversible 3458 J', '$w_{rev} = -2.303 \\times 8.314 \\times 300 \\times \\log 4 = -3458$ J'] },
        { icon: 'flask', col: 'or', title: 'Only gases count', how: '$\\Delta n_g$ = moles of gaseous products − moles of gaseous reactants. Leave out liquids and solids, and convert $\\Delta n_g RT$ to kJ.', fig: fDHDU(),
          ex: ['N₂ + 3H₂ → 2NH₃: $\\Delta n_g = -2$, ΔU = −92.2 + 4.96 = −87.2 kJ', 'CH₄ + 2O₂ → CO₂ + 2H₂O(l): $\\Delta n_g = 1 - 3 = -2$'] },
        { icon: 'search', col: 'amber', title: 'Bomb gives ΔU, cup gives ΔH', how: 'A sealed bomb keeps the volume fixed, so it measures ΔU. An open cup keeps the pressure fixed, so it measures ΔH.', fig: fCalor(),
          ex: ['Graphite: 10.0 × 3.28 × 12.01 = 394 kJ, so ΔU = −394 kJ mol⁻¹', 'C + O₂ → CO₂ has $\\Delta n_g = 0$, so ΔH = ΔU'] },
        { icon: 'swap', col: 'ok', title: 'Hess: reverse, multiply, add', how: 'Arrange the given equations so that they add up to the target. Reverse one: change its sign. Multiply one: multiply its ΔH.', fig: fHess(),
          ex: ['C + O₂ → CO₂ (−393.5) and CO₂ → CO + ½O₂ (+283.0)', 'Sum: C + ½O₂ → CO, ΔH = −110.5 kJ mol⁻¹'] },
        { icon: 'split', col: 'or', title: 'PMR for formation, BMF for bonds', how: 'Formation enthalpies: products minus reactants. Bond enthalpies: broken minus formed, which is reactants minus products.', fig: fBond(),
          ex: ['H₂ + Cl₂ → 2HCl: 678 − 862 = −184 kJ', 'CH₄ combustion: −965.1 − (−74.8) = −890.3 kJ mol⁻¹'] },
        { icon: 'layers', col: 'teal', title: 'Entropy climbs the stairs', how: 'Entropy rises from solid to liquid to gas, on heating and when gas moles increase. For a phase change ΔS = ΔH ÷ T, with T in kelvin.', fig: fEntropy(),
          ex: ['Ice: 6000 ÷ 273 = +22.0 J K⁻¹ mol⁻¹', 'N₂ + 3H₂ → 2NH₃: 4 mol gas to 2, ΔS = −198.7 J K⁻¹ mol⁻¹'] },
        { icon: 'scale', col: 'navy', title: 'Four sign cases', how: 'ΔG = ΔH − TΔS. Opposite signs: ΔH alone decides. Same signs: temperature decides, and the switch is at T = ΔH ÷ ΔS.', fig: fGibbs(),
          ex: ['ΔH negative, ΔS positive: spontaneous at every temperature', 'CaCO₃: ΔH and ΔS both positive, spontaneous above 1111 K'] }
      ],
      types: { title: 'Named enthalpy changes', items: [
        { name: 'Combustion', note: 'CH₄(g) + 2O₂(g) → CO₂(g) + 2H₂O(l), −890.3 kJ mol⁻¹' },
        { name: 'Atomisation', note: 'CH₄(g) → C(g) + 4H(g), +1665 kJ mol⁻¹' },
        { name: 'Phase change', note: 'ΔsubH = ΔfusH + ΔvapH; water ΔfusH = 6.01 kJ mol⁻¹ at 273 K' },
        { name: 'Lattice', note: 'NaCl(s) → Na⁺(g) + Cl⁻(g), +788 kJ mol⁻¹' },
        { name: 'Solution', note: 'NaCl: +788 − 784 = +4 kJ mol⁻¹', fig: fSolution() }
      ] },
      checklist: ['Can you classify systems and properties, and state functions against path functions?', 'Can you apply ΔU = q + w with the IUPAC signs?', 'Can you find the work of one-step and reversible isothermal expansions?', 'Can you convert between ΔH and ΔU with the gas moles?', 'Can you use Hess’s law and formation enthalpies?', 'Can you estimate ΔrH from bond enthalpies?', 'Can you decide spontaneity from ΔH, ΔS and T, and find K from ΔG°?'],
      motto: 'Energy is kept; entropy picks the direction.'
    },

    map: {
      title: 'Chemical Thermodynamics',
      theme: 'Energy is conserved; entropy decides direction',
      big: 'Energy is conserved: the internal energy of a system changes only by the heat and work that cross its boundary. Enthalpy tracks heat at constant pressure, and Hess’s law follows because it is a state function. Whether a change goes by itself is decided by the total entropy, or, for the system alone, by ΔG = ΔH − TΔS.',
      hub: { name: 'Energy and spontaneity', fig: fGibbs(true),
        f: ['$\\Delta U = q + w$', '$\\Delta H = \\Delta U + \\Delta n_g RT$', '$\\Delta G = \\Delta H - T\\Delta S$', '$\\Delta G^\\circ = -RT \\ln K$'] },
      nodes: [
        { name: 'System and state functions', fig: fSystems(), key: 'Open, closed, isolated', note: 'State functions need only the start and end.' },
        { name: 'First law', fig: fFirstLaw(), key: '$\\Delta U = q + w$', note: 'Energy into the system is positive.' },
        { name: 'Work', fig: fPV(), key: '$w = -p_{ext}\\Delta V$', note: 'Reversible expansion gives the most work.' },
        { name: 'Enthalpy', fig: fDHDU(), key: '$\\Delta H = q_p$', note: 'Differs from ΔU by $\\Delta n_g RT$.' },
        { name: 'Calorimetry', fig: fCalor(), key: 'Bomb gives ΔU, cup gives ΔH', note: '$q = C\\Delta T$' },
        { name: 'Hess’s law', fig: fHess(), key: 'Same ΔH by any route', note: 'With formation and bond enthalpies.' },
        { name: 'Entropy', fig: fEntropy(), key: '$\\Delta S = q_{rev}/T$', note: 'Third law: zero for a perfect crystal at 0 K.' },
        { name: 'Gibbs energy and K', fig: fGvsT(), key: 'Crossover at T = ΔH ÷ ΔS', note: 'ΔG° negative means K greater than 1.' }
      ],
      links: [[0, 1, 'energy crossing the boundary obeys'], [1, 2, 'expansion work enters as w'], [1, 3, 'at constant pressure'], [3, 4, 'measured by'], [3, 5, 'a state function, so'], [5, 7, 'gives ΔH for'], [6, 7, 'with ΔH gives']],
      flow: { title: 'How to judge a reaction', steps: ['Find ΔrH° from formation enthalpies, Hess’s law or bond enthalpies', 'Find ΔrS° from absolute entropies or the change in gas moles', 'Convert ΔS to kJ and find ΔG = ΔH − TΔS', 'Negative ΔG: spontaneous; same signs: find T = ΔH ÷ ΔS', 'Get K from ΔG° = −2.303 RT log K'] },
      numbers: [['8.314 J K⁻¹ mol⁻¹', 'the gas constant R'], ['100 J', 'one litre bar of work'], ['−890.3 kJ mol⁻¹', 'enthalpy of combustion of methane'], ['−110.5 kJ mol⁻¹', 'formation enthalpy of CO, by Hess’s law'], ['1665 kJ mol⁻¹', 'atomisation enthalpy of methane'], ['1111 K', 'above this CaCO₃ decomposes by itself']],
      connect: { before: ['Chapter 1: moles and balanced equations', 'Chapter 4: bond enthalpy and lattice enthalpy'], after: ['Chapter 6: ΔG° and the equilibrium constant', 'Class 12: Gibbs energy and cell emf in electrochemistry'] }
    }
  };
})();
