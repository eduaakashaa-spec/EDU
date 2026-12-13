/* Chemistry Studio (TN Class 12), Unit 10 Surface Chemistry: Infographic
   (drawn by static/js/studio_extras.js with the figure kit static/js/studio_figs.js; shapes in tools/studio_extras/check.js).
   TN State Board Chemistry Class 12, Volume 2, Unit 10. Every figure is a function, so each place that shows it gets a fresh copy.
   Values follow the unit's Quick sheet and Tips: colloids 1 nm to 200 nm, physisorption about 40 kJ mol⁻¹, chemisorption 40 to 400 kJ mol⁻¹. */
(function () {
  var F = window.SX_FIG, C = F.C;
  function n(v) { return Math.round(v * 10) / 10; }
  function T(x, y, t, o) { return F.lab(x, y, t, Object.assign({ s: 10.5, c: C.navy, b: 1 }, o || {})); }
  function V(x, y, t, o) { return T(x, y, t, o).replace('<text ', '<text transform="rotate(-90 ' + n(x) + ' ' + n(y) + ')" '); }
  function mol(x, y, r, c, fill) { return F.circ(x, y, r || 5, { c: c || C.blue, w: 1.2, fill: fill || '#e3effd' }); }
  function heads(x0, y0, x1) { return '<path d="M' + x1 + ' ' + y0 + ' l-7 -3.5 v7 z M' + x0 + ' 6 l-3.5 7 h7 z" fill="' + C.mut + '"/>'; }

  // hub: gas molecules held on the surface of a solid
  function figHub() {
    var s = F.rect(16, 96, 198, 40, { fill: C.f2, c: C.navy, w: 1.6, r: 3 }), x, y;
    for (x = 28; x <= 204; x += 16) for (y = 106; y <= 130; y += 12) s += F.dot(x, y, C.navy, 2);
    for (x = 28; x <= 168; x += 14) s += mol(x, 90.5, 5, C.or, C.or2);
    [[40, 34], [78, 52], [112, 30], [150, 50], [190, 32], [58, 28], [130, 56]].forEach(function (p) { s += mol(p[0], p[1], 5); });
    s += F.arrow(190, 42, 184, 82, { c: C.or, h: 5, w: 1.3, dash: 1 });
    s += T(115, 12, 'adsorbate molecules', { s: 10, b: 0, c: C.mut });
    s += T(98, 74, 'adsorbed layer', { s: 10, c: C.or });
    s += T(115, 146, 'adsorbent (solid surface)', { s: 10 });
    return F.svg(230, 152, s, 'gas molecules (the adsorbate) land on the surface of a solid (the adsorbent) and are held there as an adsorbed layer, at a higher concentration than in the gas');
  }
  // 1. adsorption against absorption
  function figAds() {
    var s = F.rect(10, 40, 62, 56, { fill: C.f1, c: C.navy, w: 1.4, r: 2 }) + F.rect(88, 40, 62, 56, { fill: C.f1, c: C.navy, w: 1.4, r: 2 });
    [16, 28, 40, 52, 64].forEach(function (x) { s += mol(x, 35.5, 3.2, C.or, C.or2) + mol(x, 100.5, 3.2, C.or, C.or2); });
    [50, 62, 74, 86].forEach(function (y) { s += mol(5.5, y, 3.2, C.or, C.or2) + mol(76.5, y, 3.2, C.or, C.or2); });
    [50, 62, 74, 86].forEach(function (y, j) { [96, 108, 120, 132, 144].forEach(function (x, i) { if ((i + j) % 2 === 0 || i === 2) s += mol(x - (j % 2) * 2, y, 3.2, C.or, C.or2); }); });
    s += T(41, 24, 'adsorption', { s: 10 }) + T(119, 24, 'absorption', { s: 10 });
    s += T(41, 113, 'surface only', { s: 9.5, b: 0, c: C.mut }) + T(119, 113, 'whole bulk', { s: 9.5, b: 0, c: C.mut });
    return F.svg(160, 120, s, 'adsorption keeps the molecules on the surface of the solid; absorption spreads them through the whole bulk');
  }
  // 2. isobars: physisorption falls with temperature, chemisorption first rises then falls
  function figIsobar() {
    var s = F.curve([[34, 22], [50, 40], [70, 62], [100, 82], [148, 96]], { c: C.navy, w: 2 }) + F.curve([[34, 98], [60, 84], [86, 52], [104, 46], [122, 56], [148, 84]], { c: C.or, w: 2 });
    s += T(58, 22, 'physisorption', { s: 9.5, a: 'start' }) + T(148, 34, 'chemisorption', { s: 9.5, a: 'end', c: C.or });
    return F.axes({ w: 160, h: 130, ox: 30, oy: 106, x: 'T', y: 'x/m', extra: s, label: 'adsorption isobars at constant pressure: physisorption falls as temperature rises; chemisorption first rises, because it needs activation energy, then falls' });
  }
  // 3. Freundlich log plot: straight line, slope 1/n, intercept log k
  function figFreund() {
    var y = function (x) { return 80 - (x - 30) * 50 / 116; }, s = F.line(30, 80, 146, 30, { c: C.navy, w: 2 }) + F.dot(30, 80, C.or, 3.2);
    s += F.path('M70 ' + n(y(70)) + ' L110 ' + n(y(70)) + ' L110 ' + n(y(110)), { c: C.or, w: 1.3, dash: 1 });
    s += T(90, 74, 'slope = 1/n', { s: 10, c: C.or }) + T(36, 90, 'log k', { s: 10, a: 'start', c: C.or });
    return F.axes({ w: 160, h: 130, ox: 30, oy: 106, x: 'log p', y: 'log (x/m)', extra: s, label: 'Freundlich isotherm as a log plot: a straight line of slope 1 over n that cuts the axis at log k' });
  }
  // 4. energy profile with and without a catalyst
  function figProfile() {
    var s = F.line(12, 112, 164, 112, { c: C.mut, w: 1.2 }) + F.line(12, 112, 12, 8, { c: C.mut, w: 1.2 }) + heads(12, 112, 166);
    s += V(5, 60, 'energy', { s: 9.5, b: 0, c: C.mut });
    s += F.line(36, 84, 150, 84, { c: C.mut, w: 1, dash: 1 });
    s += F.curve([[16, 84], [36, 84], [58, 46], [78, 20], [98, 46], [124, 100], [156, 100]], { c: C.navy, w: 2 });
    s += F.curve([[16, 84], [36, 84], [60, 64], [78, 52], [96, 66], [124, 100], [156, 100]], { c: C.or, w: 2, dash: 1 });
    s += F.arrow(78, 24, 78, 48, { c: C.or, h: 5, w: 1.4 });
    s += F.arrow(146, 85, 146, 99, { c: C.ink, h: 5, w: 1.2 }) + T(152, 92, 'ΔH', { s: 10, a: 'start', c: C.ink });
    s += F.line(16, 124, 28, 124, { c: C.navy, w: 2 }) + T(32, 124, 'no catalyst', { s: 9.5, a: 'start', b: 0, c: C.ink });
    s += F.line(100, 124, 112, 124, { c: C.or, w: 2, dash: 1 }) + T(116, 124, 'catalyst', { s: 9.5, a: 'start', b: 0, c: C.ink });
    return F.svg(170, 132, s, 'energy profile: the catalysed path (dashed) has a lower hump, so a lower activation energy, but starts and ends at the same energies, so ΔH is unchanged');
  }
  // 5. enzyme and substrate: lock and key
  function figEnz() {
    function enz(x0) { return F.path('M' + x0 + ' 70 L' + x0 + ' 104 Q' + x0 + ' 110 ' + (x0 + 6) + ' 110 L' + (x0 + 54) + ' 110 Q' + (x0 + 60) + ' 110 ' + (x0 + 60) + ' 104 L' + (x0 + 60) + ' 70 L' + (x0 + 40) + ' 70 L' + (x0 + 30) + ' 84 L' + (x0 + 20) + ' 70 Z', { c: C.ok, w: 1.6, fill: C.ok2 }); }
    var s = enz(10) + enz(102);
    s += F.poly([[30, 50], [50, 50], [40, 64]], { fill: C.or2, c: C.or }) + F.poly([[122, 70], [142, 70], [132, 84]], { fill: C.or2, c: C.or });
    s += F.arrow(78, 88, 96, 88, { c: C.navy, h: 5, w: 1.6 });
    s += T(40, 98, 'E', { s: 11, c: C.ok }) + T(40, 40, 'S', { s: 11, c: C.or }) + T(132, 98, 'ES', { s: 11, c: C.ok });
    s += T(85, 14, 'lock and key', { s: 10, b: 0, c: C.mut });
    return F.svg(170, 120, s, 'lock and key: the substrate S fits the active site of the enzyme E to form the complex ES, which then gives the product and frees the enzyme');
  }
  // 6. size scale: solution, colloid, suspension
  function figSize() {
    var s = F.rect(10, 48, 40, 16, { fill: C.f1, c: C.navy, w: 1.2 }) + F.rect(50, 48, 60, 16, { fill: C.or2, c: C.or, w: 1.2 }) + F.rect(110, 48, 40, 16, { fill: C.f2, c: C.navy, w: 1.2 });
    s += F.dot(30, 20, C.navy, 1.5) + F.circ(80, 20, 4.5, { fill: C.or2, c: C.or, w: 1.2 }) + F.circ(130, 18, 8, { fill: C.f2, c: C.navy, w: 1.2 });
    s += T(30, 38, 'solution', { s: 9 }) + T(80, 38, 'colloid', { s: 9, c: C.or }) + T(130, 38, 'suspension', { s: 9 });
    s += F.line(50, 64, 50, 70, { c: C.ink, w: 1.2 }) + F.line(110, 64, 110, 70, { c: C.ink, w: 1.2 });
    s += T(50, 78, '1 nm', { s: 9.5, b: 0, c: C.ink }) + T(110, 78, '200 nm', { s: 9.5, b: 0, c: C.ink });
    s += T(80, 93, 'particle size grows', { s: 9.5, b: 0, c: C.mut });
    return F.svg(160, 100, s, 'particle size: a true solution is below 1 nm, a colloid lies between 1 nm and 200 nm, a suspension is larger');
  }
  // 7. dialysis: ions leave through the parchment, colloid particles stay
  function figDial() {
    var s = F.beakerFrag(14, 30, 132, 86, { level: 0.85 }), i;
    s += F.line(40, 22, 120, 22, { c: C.ink, w: 2 });
    s += F.path('M54 22 L54 90 Q54 100 64 100 L96 100 Q106 100 106 90 L106 22', { c: C.navy, w: 1.6, dash: 1, fill: '#fff6dc' });
    [[66, 48], [86, 56], [74, 74], [94, 84], [64, 88], [92, 40]].forEach(function (p) { s += F.circ(p[0], p[1], 4.5, { fill: C.or2, c: C.or, w: 1.2 }); });
    for (i = 0; i < 6; i++) s += F.dot(28 + (i % 2) * 8, 52 + i * 9, C.navy, 1.6) + F.dot(124 + (i % 2) * 8, 52 + i * 9, C.navy, 1.6);
    s += F.dot(80, 66, C.navy, 1.6) + F.dot(70, 60, C.navy, 1.6);
    s += F.arrow(98, 68, 124, 68, { c: C.navy, h: 5, w: 1.2 }) + F.arrow(62, 72, 36, 72, { c: C.navy, h: 5, w: 1.2 });
    s += T(80, 12, 'parchment bag', { s: 10 }) + T(80, 124, 'ions pass out, sol stays', { s: 9.5, b: 0, c: C.mut });
    return F.svg(160, 132, s, 'dialysis: the sol in a parchment bag hangs in water; small ions pass out through the membrane while the colloidal particles stay inside');
  }
  // 8. Tyndall effect: the beam shows in the colloid, not in the true solution
  function figTyndall() {
    var s = F.circ(12, 60, 7, { fill: '#ffd27a', c: C.amber, w: 1.4 });
    s += F.line(19, 60, 30, 60, { c: C.amber, w: 1.4 }) + F.line(80, 60, 100, 60, { c: C.amber, w: 1.4 }) + F.line(150, 60, 164, 60, { c: C.amber, w: 1.4 });
    s += F.beakerFrag(30, 34, 50, 64, { level: 0.8 }) + F.beakerFrag(100, 34, 50, 64, { level: 0.8, fill: '#f3ead8' });
    s += F.line(30, 60, 80, 60, { c: C.amber, w: 0.8, dash: 1 });
    s += '<polygon points="100,57 150,52 150,68 100,63" fill="#ffd27a" fill-opacity=".85" stroke="' + C.amber + '" stroke-width="1"/>';
    s += T(55, 110, 'solution', { s: 10 }) + T(125, 110, 'colloid', { s: 10, c: C.or });
    s += T(88, 14, 'beam seen from the side', { s: 9.5, b: 0, c: C.mut });
    return F.svg(170, 118, s, 'Tyndall effect: a beam of light passes unseen through a true solution but shows as a bright path in a colloid, because the particles scatter the light');
  }

  window.SX = {
    studio: 'tnchemistry12',
    id: 'u10',

    map: {
      title: 'Surface Chemistry',
      theme: 'Everything happens at the surface',
      big: 'Molecules at a surface have forces that are not balanced, so a surface attracts and holds other molecules: this is adsorption. Solid catalysts work by adsorbing the reactants on their active centres, and colloids, with particles of 1 nm to 200 nm, have so much surface that they carry charge, scatter light and can be coagulated.',
      hub: { name: 'A surface that holds', fig: figHub(),
        f: ['$\\Delta G \\lt 0$ and $\\Delta S \\lt 0$, so $\\Delta H \\lt 0$', '$\\dfrac{x}{m} = kp^{1/n}$ with $n \\gt 1$', 'Colloids: particles of 1 nm to 200 nm'] },
      nodes: [
        { name: 'Adsorption and absorption', fig: figAds(), key: 'Adsorption: more at the surface than in the bulk', note: 'Silica gel adsorbs water; anhydrous CaCl₂ absorbs it. Both at once: sorption.' },
        { name: 'Physisorption and chemisorption', fig: figIsobar(), key: 'van der Waals forces against chemical bonds', note: 'About 40 against 40 to 400 kJ mol⁻¹. Physisorption is multilayer and reversible; chemisorption is a specific monolayer.' },
        { name: 'Freundlich isotherm', fig: figFreund(), key: '$\\log\\dfrac{x}{m} = \\log k + \\dfrac{1}{n}\\log p$', note: 'At constant T. At high pressure x/m levels off (saturation).' },
        { name: 'Catalysis', fig: figProfile(), key: 'New path, lower $E_a$; $\\Delta H$ and $K$ unchanged', note: 'Homogeneous: NO in the lead chamber process. Heterogeneous: Fe with Mo promoter in the Haber process.' },
        { name: 'Enzymes and zeolites', fig: figEnz(), key: 'E + S ⇌ ES → E + P', note: 'Enzymes are proteins, best near 37 °C (310 K) and an optimum pH. Zeolites are shape selective.' },
        { name: 'Colloids and their types', fig: figSize(), key: 'Dispersed phase in a dispersion medium', note: 'Eight types, no gas in gas. Lyophilic sols are stable and reversible; lyophobic ones are not.' },
        { name: 'Making and purifying sols', fig: figDial(), key: 'FeCl₃ + 3H₂O → Fe(OH)₃ (sol) + 3HCl', note: 'Also Bredig’s arc (Au, Ag, Pt) and peptisation. Purify by dialysis, electrodialysis, ultrafiltration.' },
        { name: 'Properties and coagulation', fig: figTyndall(), key: 'Hardy-Schulze: higher charge on the opposite ion, greater coagulating power', note: 'For As₂S₃ (−): Al³⁺ &gt; Ba²⁺ &gt; Na⁺. A smaller gold number means a better protective colloid.' }
      ],
      links: [[0, 1, 'by the force that holds it, adsorption is'], [1, 2, 'how x/m rises with p is given by the'], [0, 3, 'solid catalysts work by adsorption in'], [3, 4, 'nature’s own catalysts are'], [5, 6, 'lyophobic sols are made and cleaned by'], [5, 7, 'a huge surface gives charge, then']],
      flow: { title: 'How a solid catalyst works (adsorption theory)', steps: ['Reactant molecules diffuse to the surface', 'They are adsorbed on the active centres', 'They react on the surface', 'The products are desorbed', 'The products diffuse away and free the centres'] },
      numbers: [['1 nm to 200 nm', 'size of colloidal particles'], ['about 40 kJ mol⁻¹', 'heat of physisorption'], ['40 to 400 kJ mol⁻¹', 'heat of chemisorption'], ['8', 'types of colloid; no gas in gas'], ['310 K', 'about the best temperature for enzymes'], ['10 mL', 'of gold sol in the gold number test']],
      connect: { before: ['Unit 7: chemical kinetics and activation energy', 'Class 11: gases and critical temperature'], after: ['Unit 14: enzymes are proteins', 'Industry: Haber and contact processes, water softening, froth flotation'] }
    }
  };
})();
