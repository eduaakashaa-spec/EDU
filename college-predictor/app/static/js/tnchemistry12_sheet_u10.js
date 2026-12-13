/* Chemistry Studio (TN Class 12), Unit 10 Surface Chemistry: quick-reference sheet (drawn by renderInfo in tnchemistry12_core.js). */
(function () {
  var F = window.TC12_FIG, C = F.C;
  function n(v) { return Math.round(v * 10) / 10; }
  function T(x, y, t, o) { return F.lab(x, y, t, o); }
  function box(x, y, w, h, fill, c, r, wd) { return F.rect(x, y, w, h, { fill: fill || '#fff', c: c || C.navy, w: wd == null ? 1.2 : wd, r: r || 0 }); }
  function mol(x, y, c, r) { return '<circle cx="' + n(x) + '" cy="' + n(y) + '" r="' + (r || 3) + '" fill="' + (c || C.or) + '" stroke="' + C.ink + '" stroke-width=".6"/>'; }
  var SOL = '#f2c94c';

  // 1. adsorption (at the surface) and absorption (through the bulk)
  var adsorb = (function () {
    var s = box(8, 60, 66, 40, '#cfd6e4', C.navy, 3) + box(86, 60, 66, 40, '#cfd6e4', C.navy, 3), i;
    for (i = 0; i < 9; i++) s += mol(13 + i * 7, 56);
    s += mol(24, 30) + mol(50, 22) + mol(62, 38);
    [[94, 68], [108, 76], [122, 66], [136, 80], [146, 70], [100, 90], [116, 92], [130, 94], [144, 90], [112, 64], [126, 84]].forEach(function (p) { s += mol(p[0], p[1]); });
    s += mol(100, 30) + mol(130, 24) + mol(142, 42);
    s += T(41, 10, 'adsorption', { s: 11, b: 1, c: C.navy }) + T(119, 10, 'absorption', { s: 11, b: 1, c: C.navy });
    s += T(41, 112, 'at the surface', { s: 10, c: C.mut }) + T(119, 112, 'through the bulk', { s: 10, c: C.mut });
    return F.svg(160, 120, s, 'adsorption: molecules held only on the surface; absorption: molecules spread through the whole solid');
  })();

  // 2. adsorption isobars
  var isobar = (function () {
    var s = F.curve([[34, 22], [60, 44], [90, 64], [120, 78], [148, 86]], { c: C.navy, w: 2 });
    s += F.curve([[34, 100], [60, 88], [84, 56], [104, 44], [124, 56], [148, 78]], { c: C.or, w: 2 });
    s += T(38, 12, 'physisorption', { s: 10, b: 1, c: C.navy, a: 'start' }) + T(152, 28, 'chemisorption', { s: 10, b: 1, c: C.or, a: 'end' });
    return F.axes({ w: 160, h: 130, ox: 30, oy: 106, x: 'temperature', y: 'x/m', extra: s, label: 'adsorption isobars: physisorption falls with temperature; chemisorption rises and then falls' });
  })();

  // 3. adsorption isotherm with saturation
  var isotherm = (function () {
    var s = F.line(100, 100, 100, 38, { c: C.mut, w: 1, dash: 1 });
    s += F.curve([[30, 100], [44, 78], [60, 58], [80, 45], [100, 39], [124, 37], [150, 37]], { c: C.navy, w: 2 });
    s += T(104, 92, 'Pₛ', { s: 11, b: 1, c: C.or, a: 'start' }) + T(50, 88, 'x/m = kp', { s: 10, b: 1, c: C.navy, a: 'start' });
    s += T(150, 26, 'surface full', { s: 10, b: 1, c: C.navy, a: 'end' });
    return F.axes({ w: 160, h: 126, ox: 30, oy: 100, x: 'pressure p', y: 'x/m', extra: s, label: 'adsorption isotherm: x by m rises in proportion to p at low pressure and levels off at the saturation pressure' });
  })();

  // 4. permutit column
  var column = (function () {
    var s = box(58, 22, 40, 86, '#fffaf0', C.navy, 6, 1.4), i, j;
    for (i = 0; i < 9; i++) for (j = 0; j < 4; j++) s += F.circ(64 + j * 9.4 + (i % 2) * 2, 30 + i * 9, 3.6, { fill: i < 4 ? '#f4c7a4' : '#d9e3f6', c: C.mut, w: 0.7 });
    s += F.arrow(78, 2, 78, 19, { c: C.blue, h: 5, w: 1.6 }) + T(86, 8, 'hard water', { s: 10, b: 1, c: C.blue, a: 'start' });
    s += F.line(78, 108, 78, 116, { c: C.navy, w: 2 }) + F.arrow(78, 114, 78, 126, { c: C.blue, h: 5, w: 1.6 }) + T(86, 120, 'soft water', { s: 10, b: 1, c: C.blue, a: 'start' });
    s += T(52, 66, 'permutit', { s: 10, b: 1, c: C.navy, a: 'end' });
    s += T(104, 40, 'Ca²⁺, Mg²⁺', { s: 10, b: 1, c: C.or, a: 'start' }) + T(104, 53, 'held', { s: 10, c: C.or, a: 'start' });
    s += T(104, 88, 'Na⁺ out', { s: 10, b: 1, c: C.navy, a: 'start' });
    return F.svg(160, 130, s, 'permutit column: hard water passes through sodium zeolite, calcium and magnesium ions are held and sodium ions are released');
  })();

  // 5. energy profile with and without a catalyst
  var profile = (function () {
    var s = F.line(12, 112, 156, 112, { c: C.mut, w: 1.2 }) + F.line(12, 112, 12, 6, { c: C.mut, w: 1.2 }) + '<path d="M12 4 l-3.5 7 h7 z" fill="' + C.mut + '"/>';
    s += T(18, 8, 'E', { s: 11, b: 1, it: 1, c: C.mut, a: 'start' });
    s += F.line(64, 80, 152, 80, { c: C.f3, w: 1, dash: 1 }) + F.line(32, 24, 98, 24, { c: C.navy, w: 1, dash: 1 }) + F.line(42, 56, 98, 56, { c: C.or, w: 1, dash: 1 });
    s += F.path('M22 80 L64 80 C80 80 84 24 98 24 C112 24 118 104 132 104 L152 104', { c: C.navy, w: 2 });
    s += F.path('M64 80 C80 80 86 56 98 56 C110 56 118 104 132 104', { c: C.or, w: 2, dash: 1 });
    s += F.arrow(36, 79, 36, 26, { c: C.navy, both: 1, h: 4.5, w: 1.3 }) + T(31, 52, 'Eₐ', { s: 10.5, b: 1, c: C.navy, a: 'end' });
    s += F.arrow(46, 79, 46, 58, { c: C.or, both: 1, h: 4.5, w: 1.3 }) + T(50, 69, 'Eₐ', { s: 10.5, b: 1, c: C.or, a: 'start' });
    s += F.arrow(152, 81, 152, 103, { c: C.ok, h: 4.5, w: 1.3 }) + T(148, 92, 'ΔH', { s: 10.5, b: 1, c: C.ok, a: 'end' });
    s += F.line(6, 124, 18, 124, { c: C.navy, w: 2 }) + T(21, 124, 'uncatalysed', { s: 10, c: C.navy, a: 'start' });
    s += F.line(86, 124, 98, 124, { c: C.or, w: 2, dash: 1 }) + T(101, 124, 'catalysed', { s: 10, c: C.or, a: 'start' });
    return F.svg(160, 130, s, 'energy profile: the catalysed path has a lower activation energy; the enthalpy change is the same');
  })();

  // 6. lock and key: E + S, then ES
  var lock = (function () {
    function enz(x, y) { return F.path('M' + x + ' ' + (y + 10) + ' Q' + x + ' ' + y + ' ' + (x + 10) + ' ' + y + ' L' + (x + 18) + ' ' + y + ' L' + (x + 28) + ' ' + (y + 14) + ' L' + (x + 38) + ' ' + y + ' L' + (x + 46) + ' ' + y + ' Q' + (x + 56) + ' ' + y + ' ' + (x + 56) + ' ' + (y + 10) + ' L' + (x + 56) + ' ' + (y + 30) + ' Q' + (x + 56) + ' ' + (y + 40) + ' ' + (x + 46) + ' ' + (y + 40) + ' L' + (x + 10) + ' ' + (y + 40) + ' Q' + x + ' ' + (y + 40) + ' ' + x + ' ' + (y + 30) + ' Z', { c: C.navy, w: 1.5, fill: C.f2 }); }
    function sub(x, y) { return F.poly([[x - 10, y], [x + 10, y], [x, y + 14]], { fill: C.or, c: C.ink, w: 1 }); }
    var s = enz(6, 56) + sub(34, 30) + T(34, 84, 'E', { s: 12, b: 1, c: C.navy }) + T(50, 34, 'S', { s: 12, b: 1, c: C.or });
    s += F.arrow(68, 72, 90, 72, { c: C.ink, eq: 1, h: 6 });
    s += enz(98, 56) + sub(126, 56) + T(126, 84, 'ES', { s: 12, b: 1, c: C.navy });
    s += T(80, 14, 'lock and key', { s: 10.5, b: 1, c: C.mut });
    s += T(58, 112, 'E + S', { s: 11, b: 1, c: C.navy, a: 'end' }) + F.arrow(63, 112, 79, 112, { c: C.navy, eq: 1, h: 5 }) + T(84, 112, 'ES → P + E', { s: 11, b: 1, c: C.navy, a: 'start' });
    return F.svg(160, 120, s, 'lock and key model: the substrate fits the active site of the enzyme to form the enzyme-substrate complex');
  })();

  // 7. particle size scale
  var size = (function () {
    var s = box(8, 40, 44, 16, C.f1, C.f3, 0, 1) + box(52, 40, 56, 16, C.or2, C.or, 0, 1.2) + box(108, 40, 44, 16, C.f1, C.f3, 0, 1);
    s += T(30, 30, 'solution', { s: 10, b: 1, c: C.navy }) + T(80, 30, 'colloid', { s: 10.5, b: 1, c: C.or }) + T(130, 30, 'suspension', { s: 10, b: 1, c: C.navy });
    s += F.line(8, 62, 152, 62, { c: C.ink, w: 1.3 }) + F.line(52, 58, 52, 66, { c: C.ink, w: 1.4 }) + F.line(108, 58, 108, 66, { c: C.ink, w: 1.4 });
    s += T(52, 76, '1 nm', { s: 10, b: 1 }) + T(108, 76, '200 nm', { s: 10, b: 1 });
    s += F.dot(22, 96, C.navy, 1.6) + F.dot(30, 100, C.navy, 1.6) + F.dot(38, 94, C.navy, 1.6);
    s += F.dot(68, 98, C.or, 4) + F.dot(84, 94, C.or, 4) + F.dot(96, 100, C.or, 4);
    s += F.dot(130, 98, C.navy, 8);
    s += T(80, 116, 'particle size', { s: 10, c: C.mut });
    return F.svg(160, 122, s, 'size of particles: true solution below 1 nm, colloid 1 to 200 nm, suspension above that');
  })();

  // 8. Bredig's arc
  var bredig = (function () {
    var s = box(12, 56, 136, 62, '#eaf4fd', C.navy, 6, 1.4) + F.beakerFrag(44, 44, 72, 66, { level: 0.82 });
    [[20, 66], [28, 80], [19, 96], [30, 106], [124, 66], [134, 80], [126, 98], [136, 106]].forEach(function (p) { s += F.rect(p[0], p[1], 8, 8, { fill: '#fff', c: C.f3, w: 1, r: 1.5 }); });
    s += F.line(42, 12, 76, 90, { c: '#8d6e3f', w: 4 }) + F.line(118, 12, 84, 90, { c: '#8d6e3f', w: 4 });
    s += F.path('M76 92 L80 86 L80 94 L84 88', { c: C.or, w: 2 }) + F.circ(80, 90, 7, { c: C.or, w: 1, dash: 1 });
    s += T(38, 8, '+', { s: 12, b: 1, c: C.bad }) + T(122, 8, '−', { s: 12, b: 1, c: C.navy }) + T(80, 10, 'metal rods', { s: 10, b: 1, c: C.mut });
    s += T(96, 100, 'arc', { s: 10, b: 1, c: C.or, a: 'start' }) + T(28, 50, 'ice', { s: 10, b: 1, c: C.blue });
    s += T(80, 127, 'water + trace of KOH', { s: 10, c: C.mut });
    return F.svg(160, 132, s, 'Bredig arc method: an electric arc struck between two metal rods under ice-cold water containing a trace of potassium hydroxide');
  })();

  // 9. Tyndall effect
  var tyndall = (function () {
    var s = '', id = F.uid();
    s += '<defs><linearGradient id="' + id + '" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#ffe7a3"/><stop offset="1" stop-color="#ffc94d"/></linearGradient></defs>';
    s += F.beakerFrag(34, 26, 42, 54, { level: 0.85 }) + F.beakerFrag(96, 26, 42, 54, { level: 0.85, fill: '#f4ead2' });
    s += F.circ(12, 52, 7, { fill: '#ffd35c', c: C.amber, w: 1.3 });
    s += F.line(20, 52, 33, 52, { c: C.amber, w: 2 }) + F.line(35, 52, 75, 52, { c: C.amber, w: 1, dash: 1 }) + F.line(77, 52, 95, 52, { c: C.amber, w: 2 });
    s += '<polygon points="97,49 97,55 137,62 137,42" fill="url(#' + id + ')" stroke="' + C.amber + '" stroke-width=".8"/>';
    s += T(55, 14, 'true solution', { s: 10, b: 1, c: C.navy }) + T(117, 14, 'sol', { s: 10, b: 1, c: C.or });
    s += T(55, 92, 'beam unseen', { s: 10, c: C.mut });
    s += F.ell(117, 104, 9, 5, '#fff', C.ink) + F.dot(117, 104, C.ink, 2.6) + F.arrow(117, 96, 117, 84, { c: C.ink, h: 4, w: 1.1 });
    s += T(132, 104, 'eye', { s: 10, c: C.mut, a: 'start' });
    return F.svg(160, 116, s, 'Tyndall effect: a light beam is invisible in a true solution but seen from the side as a bright cone in a sol');
  })();

  // 10. electrophoresis in a U-tube
  var uTube = (function () {
    var s = '', cl = 'M52 18 L52 80 A28 28 0 0 0 108 80 L108 18';
    s += '<path d="' + cl + '" fill="none" stroke="' + C.water + '" stroke-width="16"/>';
    s += '<path d="M52 68 L52 80 A28 28 0 0 0 108 80 L108 44" fill="none" stroke="' + SOL + '" stroke-width="16"/>';
    s += F.path('M44 18 L44 80 A36 36 0 0 0 116 80 L116 18', { c: C.navy, w: 1.5 }) + F.path('M60 18 L60 80 A20 20 0 0 0 100 80 L100 18', { c: C.navy, w: 1.5 });
    s += box(50, 6, 4, 30, C.ink, C.ink, 1, 0.8) + box(106, 6, 4, 30, C.ink, C.ink, 1, 0.8);
    s += T(36, 10, '−', { s: 14, b: 1, c: C.navy }) + T(124, 10, '+', { s: 14, b: 1, c: C.bad });
    s += F.line(60, 68, 70, 68, { c: C.mut, w: 1, dash: 1 }) + F.line(100, 44, 90, 44, { c: C.mut, w: 1, dash: 1 });
    s += F.arrow(132, 70, 132, 46, { c: C.or, h: 5, w: 1.5 }) + F.arrow(28, 46, 28, 66, { c: C.or, h: 5, w: 1.5 });
    s += T(80, 128, 'As₂S₃ sol (−) moves to +', { s: 10, b: 1, c: C.navy });
    return F.svg(160, 134, s, 'electrophoresis: in a U-tube the negative arsenious sulphide sol moves towards the positive electrode, its level rising on that side');
  })();

  // 11. Hardy-Schulze: coagulating power for a negative sol
  var hardy = (function () {
    var R = [['Na⁺', 10], ['Ba²⁺', 40], ['Al³⁺', 104]], s = '', i, y;
    s += T(80, 12, 'negative As₂S₃ sol', { s: 10.5, b: 1, c: C.navy });
    for (i = 0; i < 3; i++) {
      y = 34 + i * 24;
      s += T(34, y, R[i][0], { s: 11, b: 1, c: C.navy, a: 'end' }) + box(40, y - 7, R[i][1], 14, i === 2 ? C.or : C.or2, C.or, 3, 1);
    }
    s += F.arrow(40, 104, 150, 104, { c: C.mut, h: 5, w: 1.2 }) + T(95, 116, 'coagulating power', { s: 10, c: C.mut });
    return F.svg(160, 122, s, 'Hardy-Schulze rule: for a negative sol the coagulating power rises steeply from sodium to barium to aluminium ions');
  })();

  window.TC12_SHEET = {
    id: 'u10',
    title: 'Surface Chemistry',
    sub: 'Adsorption and its isotherms, catalysis and enzymes; colloids: types, preparation, purification, properties, coagulation and emulsions.',
    parts: [
      { name: 'Part A: Adsorption and catalysis', panels: [
        { name: 'Adsorption and absorption', given: 'Adsorbate held on an adsorbent', fig: adsorb,
          f: ['Adsorption: higher concentration at the surface than in the bulk', 'Absorption: spread evenly through the bulk; both together: sorption', '$\\Delta G \\lt 0$ and $\\Delta S \\lt 0$, so $\\Delta H \\lt 0$: adsorption is exothermic'],
          pts: ['Silica gel adsorbs moisture; anhydrous CaCl₂ absorbs it', 'Desorption: removing the adsorbate by heating or lowering the pressure', 'Heat of adsorption: heat given out when one mole of adsorbate is adsorbed'] },
        { name: 'Physisorption and chemisorption', fig: isobar,
          f: ['Physisorption: van der Waals forces, about 40 kJ mol⁻¹, multilayer, reversible, not specific', 'Chemisorption: chemical bonds, 40 to 400 kJ mol⁻¹, monolayer, irreversible, specific', 'Isobar: x/m against T at constant pressure'],
          pts: ['Physisorption falls as T rises; chemisorption first rises (it needs Eₐ), then falls', 'More surface area (finely divided, porous solid), more adsorption', 'Higher critical temperature, more adsorption: SO₂ &gt; NH₃ &gt; CO₂ &gt; CH₄ &gt; N₂ &gt; H₂ on charcoal'] },
        { name: 'Freundlich adsorption isotherm', given: 'Constant temperature', fig: isotherm,
          f: ['$\\frac{x}{m} = kp^{1/n}$ with $n \\gt 1$', '$\\log\\frac{x}{m} = \\log k + \\frac{1}{n}\\log p$: slope $\\frac{1}{n}$, intercept $\\log k$', 'From solution: $\\frac{x}{m} = kC^{1/n}$'],
          pts: ['Low pressure: x/m ∝ p. High pressure: x/m stays constant (saturation pressure Pₛ)', 'At a higher temperature the isotherm lies lower', 'Only log(x/m) against log p is a straight line'] },
        { name: 'Uses of adsorption', given: 'Ion exchange softens water', fig: column,
          f: ['Permutit: Na₂Al₂Si₂O₈ + CaCl₂ → CaAl₂Si₂O₈ + 2NaCl', 'Cation resin: 2R–SO₃H + Ca²⁺ → (R–SO₃)₂Ca + 2H⁺', 'Anion resin: R–NH₃⁺OH⁻ + Cl⁻ → R–NH₃⁺Cl⁻ + OH⁻; then H⁺ + OH⁻ → H₂O'],
          pts: ['Gas masks (activated charcoal), sugar decolourised by animal charcoal, froth flotation (pine oil)', 'Blue lake test: Al(OH)₃ adsorbs blue litmus, a test for Al³⁺', 'Adsorption indicators (eosin, fluorescein), chromatography, heterogeneous catalysis'] },
        { name: 'Kinds of catalysis',
          f: ['Homogeneous: 2SO₂(g) + O₂(g) → 2SO₃(g), NO(g) catalyst (lead chamber)', 'Heterogeneous: N₂ + 3H₂ ⇌ 2NH₃, Fe catalyst, Mo promoter (Haber)', 'Autocatalysis: CH₃COOC₂H₅ + H₂O → CH₃COOH + C₂H₅OH; the acid formed speeds it up', 'Negative: ethanol slows 4CHCl₃ + 3O₂ → 4COCl₂ + 2H₂O + 2Cl₂'],
          pts: ['Promoter boosts a catalyst (Mo for Fe); a poison kills it (As₂O₃ for Pt in the contact process, H₂S for Fe)', 'Contact process: 2SO₂ + O₂ ⇌ 2SO₃ on Pt or V₂O₅; Ostwald: 4NH₃ + 5O₂ → 4NO + 6H₂O on Pt gauze', 'Glycerol or dilute acid slows 2H₂O₂ → 2H₂O + O₂'] },
        { name: 'How a catalyst works', fig: profile,
          f: ['New path, lower Eₐ; ΔH, ΔG and K unchanged', 'Intermediate compound: A + C → AC, then AC + B → AB + C', 'Lead chamber: 2NO + O₂ → 2NO₂; NO₂ + SO₂ → SO₃ + NO'],
          pts: ['Adsorption theory: diffusion, adsorption, reaction, desorption, diffusion away', 'Active centres (free valencies at corners, edges, cracks); poisons block them, promoters add more', 'Speeds forward and backward reactions alike: equilibrium is reached sooner, not shifted', 'Selectivity: CO + 3H₂ → CH₄ + H₂O on Ni; CO + 2H₂ → CH₃OH on Cu/ZnO–Cr₂O₃'] },
        { name: 'Enzymes and zeolites', fig: lock,
          f: ['Invertase: C₁₂H₂₂O₁₁ + H₂O → C₆H₁₂O₆ (glucose) + C₆H₁₂O₆ (fructose)', 'Zymase: C₆H₁₂O₆ → 2C₂H₅OH + 2CO₂', 'Urease: NH₂CONH₂ + H₂O → 2NH₃ + CO₂ (not methyl urea)'],
          pts: ['Enzymes are proteins: best near 37 °C (310 K) and an optimum pH; very specific', 'Coenzymes and activators (Na⁺, Mn²⁺, Co²⁺, Cu²⁺) raise their activity', 'Zeolites: porous aluminosilicates; shape selective (reactant, transition state, product); H-zeolites crack hydrocarbons'] }
      ] },
      { name: 'Part B: Colloids', panels: [
        { name: 'What a colloid is', given: 'Dispersed phase in a dispersion medium', fig: size,
          f: ['Particle size about 1 nm to 200 nm', 'Eight types; no gas-in-gas colloid', 'Sol: solid in liquid (paint, ink); gel: liquid in solid (butter, cheese, jelly)'],
          pts: ['Aerosols: fog (liquid in gas), smoke (solid in gas). Foam: whipped cream. Solid foam: pumice. Emulsion: milk', 'Lyophilic (starch, gum, gelatin): solvent loving, reversible, stable', 'Lyophobic (Au, Ag, As₂S₃, Fe(OH)₃ sols): irreversible, less stable'] },
        { name: 'Making and purifying sols', fig: bredig,
          f: ['Hydrolysis: FeCl₃ + 3H₂O → Fe(OH)₃ (sol) + 3HCl, in boiling water', 'Double decomposition: As₂O₃ + 3H₂S → As₂S₃ (sol) + 3H₂O', 'Reduction: 2AuCl₃ + 3HCHO + 3H₂O → 2Au (sol) + 6HCl + 3HCOOH', 'Oxidation: SO₂ + 2H₂S → 3S (sol) + 2H₂O'],
          pts: ['Dispersion: colloid mill, Bredig’s arc (Au, Ag, Pt sols), ultrasonic, peptisation', 'Peptisation: fresh Fe(OH)₃ precipitate + a little FeCl₃ gives a sol', 'Purify by dialysis (parchment, cellophane), electrodialysis (ions only), ultrafiltration (collodion paper)'] },
        { name: 'Tyndall effect and Brownian motion', fig: tyndall,
          f: ['Tyndall effect: colloidal particles scatter light, so the beam is seen from the side', 'Brownian motion: zigzag movement caused by unequal hits from molecules of the medium'],
          pts: ['Needs particles not much smaller than the wavelength and a large difference in refractive index', 'A true solution shows no Tyndall effect', 'Brownian motion keeps a sol from settling', 'Ultramicroscope (Zsigmondy): particles seen by the light they scatter'] },
        { name: 'Charge on colloids', fig: uTube,
          f: ['Positive: Fe(OH)₃, Al(OH)₃, basic dyes (methylene blue), haemoglobin', 'Negative: Au, Ag, Pt, As₂S₃, clay, starch, gum', 'AgNO₃ into excess KI: AgI/I⁻ (negative); KI into excess AgNO₃: AgI/Ag⁺ (positive)'],
          pts: ['Charge comes from preferential adsorption of ions, often a common ion', 'Helmholtz double layer: a fixed layer of adsorbed ions and a diffuse layer of counter ions', 'Electrophoresis: particles move to the opposite electrode. Electro-osmosis: the medium moves instead'] },
        { name: 'Coagulation, protection, emulsions', fig: hardy,
          f: ['Hardy-Schulze: the ion of opposite charge coagulates; higher valency, greater power', 'As₂S₃ (−): Al³⁺ &gt; Ba²⁺ &gt; Na⁺', 'Fe(OH)₃ (+): [Fe(CN)₆]⁴⁻ &gt; PO₄³⁻ &gt; SO₄²⁻ &gt; Cl⁻'],
          pts: ['Flocculation value: least mmol per litre that coagulates the sol; smaller value, stronger coagulant', 'Gold number: mg of protective colloid that stops 10 mL gold sol coagulating with 1 mL of 10% NaCl; smaller is better (gelatin best)', 'Emulsions: O/W (milk, vanishing cream), W/O (cold cream); soaps, gelatin and clay are emulsifiers'] }
      ] }
    ],
    boxes: [
      { kind: 'key', title: 'Know these cold', items: [
        'Adsorption is exothermic: ΔG, ΔS and ΔH are all negative',
        'Physisorption about 40 kJ mol⁻¹; chemisorption 40 to 400 kJ mol⁻¹',
        '$\\frac{x}{m} = kp^{1/n}$; log plot slope $\\frac{1}{n}$, intercept $\\log k$',
        'Colloids: 1 to 200 nm, 8 types, no gas in gas',
        'Fe(OH)₃ sol is positive; As₂S₃, metal sols, clay and starch are negative' ] },
      { kind: 'trick', title: 'Tricks and shortcuts', items: [
        'Physi = feeble (van der Waals); chemi = committed (bonds)',
        'Haber: Fe, Mo, and fear H₂S. Contact: Pt hates arsenic',
        'D-A-R-D-D: diffuse, adsorb, react, desorb, diffuse',
        'Hydroxides are happy (positive sols)',
        'Hardy-Schulze: higher charge, harder hit' ] },
      { kind: 'tip', title: 'Exam tips', items: [
        'Diagrams for 5 marks: Bredig’s arc, dialysis, Tyndall effect, electrophoresis, energy profile',
        'For each catalysis example, name the catalyst and the phase of every species',
        'Coagulation: write the sign of the sol first, then rank the opposite ions',
        'Physisorption against chemisorption: a table of at least five points' ] },
      { kind: 'mistake', title: 'Common mistakes', items: [
        'Saying ΔS is positive for adsorption: it is negative',
        'Saying a catalyst shifts the equilibrium: it only gets there sooner',
        'Calling milk a sol: it is an O/W emulsion',
        'Taking the slope of the log plot as n: it is 1/n',
        'Thinking a larger gold number means better protection: it means worse',
        'Writing ES → P without the enzyme set free again' ] }
    ]
  };
})();
