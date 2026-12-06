/* Physics Studio · Chapter 3 · Current Electricity (members).
   Topics, formula sheet, six simulations, past papers, memory cards and exam strategy. Static data; nothing is stored or sent.
   Constants: e = 1.6 × 10⁻¹⁹ C, mₑ = 9.1 × 10⁻³¹ kg. Materials use teaching values (n, τ) that give the textbook resistivities. Apostrophes use ’. */
(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  var esc = function (s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); };
  var QE = 1.6e-19, ME = 9.1e-31;
  var SUP = { '-': '⁻', 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹' };
  function sci(x, d) {
    d = d == null ? 2 : d; if (!isFinite(x)) return '∞'; if (x === 0) return '0';
    var a = Math.abs(x), p = Math.floor(Math.log10(a));
    if (p >= -2 && p <= 3) return (+x.toFixed(Math.max(0, d - p))).toString();
    var m = x / Math.pow(10, p); return m.toFixed(d) + ' × 10' + String(p).split('').map(function (c) { return SUP[c]; }).join('');
  }

  /* ------------------------------------------------------------------ topics */
  var T = [
    { id: 'current', icon: '🌊', name: 'Electric current and current density',
      idea: 'Current is the rate at which charge crosses a section of a conductor. By convention it flows the way positive charge would move, which is opposite to the motion of the electrons in a metal.',
      f: [['I = Q / t', 'ampere (A); 1 A = 1 C/s; for varying current I = dQ/dt'], ['J = I / A', 'current density, A m⁻² (perpendicular area)'], ['I = ∫ J · dA', 'in general, J is a vector']],
      rules: [['Conventional current flows from + to −, electrons drift from − to +', 'In electrolytes and gases both positive and negative charges carry the current.'],
        ['Current is a scalar even though it has a direction', 'Currents add as numbers at a junction, not by the parallelogram law.'],
        ['In a steady current the same current flows through every cross-section of a series path', 'Even where the wire is thinner; only the current density changes.']],
      hooks: [['“Conventional current runs the way a positive charge would”', 'Electrons go the other way.']],
      mist: ['Drawing the electron current in the direction of the conventional current.', 'Treating current as a vector.'],
      board: 'Definition, unit, relation between current and charge: short answers and one-mark questions.', jee: 'Current from a charge–time graph, current in rotating charged rings.', sim: 'drift' },
    { id: 'drift', icon: '🐌', name: 'Drift velocity and mobility',
      idea: 'Free electrons move randomly at high speed, colliding with ions. An electric field adds a tiny steady drift on top, and that drift is the current. The drift is very slow, but the current starts at once because the field spreads at nearly the speed of light.',
      f: [['v_d = eEτ / m', 'τ is the relaxation time (average time between collisions)'], ['I = n A e v_d', 'n free electrons per m³, A cross-section'], ['μ = v_d / E = eτ / m', 'mobility, m² V⁻¹ s⁻¹'], ['ρ = m / (n e² τ)', 'resistivity from the microscopic picture'], ['J = n e v_d = σE', 'Ohm’s law in vector form']],
      rules: [['Drift velocity is about 10⁻⁴ m/s in copper', 'The bulb lights instantly because the field travels near the speed of light, not because electrons rush along.'],
        ['Drift velocity is proportional to the field E and the relaxation time τ', 'Heating a metal shortens τ, so resistivity rises.'],
        ['For the same current in a thinner wire, v_d is larger', 'v_d = I/(nAe).']],
      hooks: [['“Drift is a crawl, the field is a flash”', 'Electrons creep; the signal races.']],
      mist: ['Saying electrons travel from the battery to the bulb at the speed of light.', 'Using A in cm² without converting to m².'],
      board: 'Define drift velocity, derive I = nAev_d (asked in 2022-23 and 2024-25), relaxation time, mobility.', jee: 'Ratio problems with different wires, average drift velocity with changing current.', sim: 'drift' },
    { id: 'ohm', icon: '📐', name: 'Ohm’s law, resistance and resistivity',
      idea: 'For many materials the current is proportional to the voltage. The resistance of a wire depends on what it is made of (resistivity ρ), how long it is and how thick it is.',
      f: [['V = I R', 'ohm (Ω) = V/A'], ['R = ρ L / A', 'resistance of a uniform wire'], ['σ = 1 / ρ', 'conductivity'], ['J = σ E', 'in vector form'], ['Stretch a wire to n times its length: R → n² R', 'volume fixed, so area becomes A/n']],
      rules: [['Resistance depends on length, area, material and temperature, not on V or I', 'For a given wire at a given temperature.'],
        ['Ohm’s law is not a law of nature for every device', 'Diodes, thermistors and a hot bulb filament are non-ohmic: their V–I graph is not a straight line through the origin.'],
        ['Stretching a wire to double its length quadruples its resistance', 'The volume stays the same, so the area halves.']],
      hooks: [['“Long and thin is resistive; short and fat conducts”', 'R = ρL/A.'], ['“Stretch by n, resist by n²”', 'Length × n and area ÷ n.']],
      mist: ['Saying resistance depends on the applied voltage.', 'Forgetting that stretching changes both L and A.'],
      board: 'Statement of Ohm’s law, limitations with I–V graphs (2024-25), resistivity and conductivity, simple numericals.', jee: 'Wires stretched or cut and rejoined, wires of varying cross-section, tapered conductors.', sim: 'ohm' },
    { id: 'temp', icon: '🌡️', name: 'Temperature dependence of resistivity',
      idea: 'In metals the resistivity rises with temperature (more collisions). In semiconductors it falls (more free carriers). Some alloys are almost constant, which is why they are used for standard resistors.',
      f: [['ρ_T = ρ₀ [1 + α (T − T₀)]', 'α is the temperature coefficient of resistivity'], ['R_T = R₀ [1 + α (T − T₀)]', 'same for resistance'], ['T = T₀ + (R/R₀ − 1) / α', 'heating-element problems: R ∝ 1/I at fixed voltage']],
      rules: [['Metals: α > 0 (resistivity rises). Semiconductors and insulators: α < 0', 'The ρ–T graph of copper rises almost linearly; germanium’s falls steeply.'],
        ['Nichrome, manganin and constantan have very small α', 'So they are used in heating elements and standard resistances.'],
        ['At a fixed supply voltage, a hot filament draws less current', 'So the current falls from its first value to a steady one: use R₁/R₀ = I₀/I.']],
      hooks: [['“Metals heat up, resistance goes up; semiconductors heat up, resistance goes down”', 'Opposite signs of α.']],
      mist: ['Using α with the wrong reference temperature.', 'Taking resistance (not current) as constant when the element warms.'],
      board: 'Resistivity–temperature graphs (2022-23), heating-element numericals (2023-24, 2024-25).', jee: 'Resistance of non-uniform or heated wires, thermistors.', sim: 'ohm' },
    { id: 'power', icon: '🔥', name: 'Electrical energy and power',
      idea: 'Charge falling through a potential difference gives up energy, mostly as heat in a resistor. Power is the energy per second, and it can be written three ways depending on what is fixed.',
      f: [['P = V I = I² R = V² / R', 'watt (W)'], ['H = I² R t', 'heat produced (Joule’s law)'], ['1 kWh = 3.6 × 10⁶ J', 'the unit on the electricity bill'], ['P_loss = (P / V)² R', 'power lost in transmission lines']],
      rules: [['In series, the larger resistor gets more power (same I). In parallel, the smaller resistor gets more power (same V)', 'A 100 W bulb has less resistance than a 60 W bulb, at the same rated voltage.'],
        ['Transmit at high voltage to lose less power', 'For a given power P, current is P/V, so line loss falls as 1/V².'],
        ['Rated power applies only at the rated voltage', 'At a lower voltage the bulb gives P(V/V_rated)².']],
      hooks: [['“Series: I same, use I²R. Parallel: V same, use V²/R”', 'Pick the form with the quantity that is shared.']],
      mist: ['Using V²/R for resistors in series.', 'Assuming the brighter bulb has more resistance (at the same rated V it has less).'],
      board: 'Power and energy formulas, power in series and parallel, bills in kWh.', jee: 'Bulbs in series and parallel, maximum power transfer, heating of wires.', sim: 'combo' },
    { id: 'combo', icon: '🔗', name: 'Combinations of resistors',
      idea: 'Resistors in series share the same current; in parallel they share the same voltage. Most networks reduce to series and parallel pieces, one step at a time.',
      f: [['Series: R = R₁ + R₂ + …', 'same current; voltage divides in proportion to R'], ['Parallel: 1/R = 1/R₁ + 1/R₂ + …', 'same voltage; current divides inversely with R'], ['Two in parallel: R = R₁R₂ / (R₁ + R₂)', 'product over sum']],
      rules: [['Series: the equivalent is larger than the largest. Parallel: smaller than the smallest', 'A quick check on your answer.'],
        ['Current divides inversely, voltage divides directly', 'Smaller resistor, bigger current in parallel; bigger resistor, bigger voltage in series.'],
        ['A resistor connected across two points at the same potential carries no current', 'Cross a balanced bridge or a shorted resistor out of the circuit.']],
      hooks: [['“Series adds, parallel is product over sum”', 'For two resistors in parallel.']],
      mist: ['Using the capacitor rules for resistors.', 'Missing a shorted resistor in the network.'],
      board: 'Equivalent resistance of simple networks, current and voltage in each resistor.', jee: 'Symmetric networks, infinite ladders, cube and tetrahedron networks, shorted and bridged resistors.', sim: 'combo' },
    { id: 'cell', icon: '🔋', name: 'Cells, emf and internal resistance',
      idea: 'A cell has an emf ε, the voltage it drives with no current, and an internal resistance r. When a current flows, some voltage is lost inside the cell, so the terminal voltage is lower than ε.',
      f: [['V = ε − I r', 'terminal voltage while discharging'], ['I = ε / (R + r)', 'current in an external resistance R'], ['r = (ε / V − 1) R', 'internal resistance from a measurement'], ['Series: ε = ε₁ + ε₂, r = r₁ + r₂', 'same current (cells aiding)'], ['Parallel: ε = (ε₁r₂ + ε₂r₁)/(r₁ + r₂), r = r₁r₂/(r₁ + r₂)', 'same terminal voltage; if the cells oppose, use ε = (ε₁r₂ − ε₂r₁)/(r₁ + r₂) with the same r'], ['emf ε = work done by the cell per unit charge round the complete circuit; potential difference V = work per unit charge between two points', 'ε is the same as V only when no current is drawn'], ['P_max = ε² / 4r when R = r', 'maximum power transfer (JEE and enrichment, not in the CBSE syllabus)']],
      rules: [['Terminal voltage is less than emf when the cell supplies current, more when it is being charged', 'V = ε + Ir while charging.'],
        ['Cells in series add their emfs and their internal resistances', 'If one is reversed, subtract its emf.'],
        ['Maximum power goes to the load when its resistance equals the internal resistance', 'But then half the power is wasted inside the cell.']],
      hooks: [['“Open circuit: V = ε. Short circuit: I = ε/r”', 'The two extremes of a cell.']],
      mist: ['Using ε as the voltage across the load.', 'Forgetting the polarity of the cells when joining them in series.'],
      board: 'The emf and internal resistance of a cell, cells in series and parallel (2022-23 derived equivalent emf and resistance), power used by the internal resistance (2024-25).', jee: 'Cells in mixed grouping, maximum power transfer, finding r from two readings.', sim: 'cell' },
    { id: 'kirch', icon: '🧮', name: 'Kirchhoff’s rules',
      idea: 'Two rules that solve any circuit: charge does not pile up at a junction, and the voltage changes around a closed loop add up to zero.',
      f: [['Junction rule: ΣI_in = ΣI_out', 'conservation of charge'], ['Loop rule: ΣΔV = 0 around a closed loop', 'conservation of energy'], ['Across a resistor going along the current: −IR; against it: +IR', 'sign convention'], ['Across a cell from − to +: +ε; from + to −: −ε', 'sign convention']],
      rules: [['Guess the current directions first; a negative answer means the opposite direction', 'You do not need to guess correctly.'],
        ['N unknown currents need N independent equations', 'Use the junction rule once for two branches meeting at a node, then loop rules.'],
        ['Walk each loop in a fixed sense and keep the signs consistent', 'Most errors come from sign slips, not from the physics.']],
      hooks: [['“Junctions: in = out. Loops: up and down add to zero”', 'Charge and energy.']],
      mist: ['Using the wrong sign for a cell traversed from + to −.', 'Writing more junction equations than needed (they are not independent).'],
      board: 'State the two rules with a reason for each; apply to a two-loop circuit (2022-23 optional).', jee: 'Multi-loop circuits, bridge circuits that are not balanced.', sim: 'kirch' },
    { id: 'bridge', icon: '⚖️', name: 'Wheatstone bridge, meter bridge and potentiometer',
      idea: 'A bridge compares resistances by finding the setting where no current flows through the middle branch. A potentiometer compares voltages in the same way, without drawing current from the cell.',
      f: [['Balanced Wheatstone bridge: P / Q = R / S', 'no current through the galvanometer'], ['Meter bridge: S = R (100 − l) / l', 'l is the balancing length from the end with R'], ['Potentiometer: ε₁ / ε₂ = l₁ / l₂', 'comparing emfs'], ['r = R (l₁ − l₂) / l₂', 'internal resistance by potentiometer'], ['Sensitivity is greatest when all four arms are of the same order', 'for a Wheatstone bridge']],
      rules: [['At balance no current flows in the galvanometer, so the cell’s emf is measured without error from its internal resistance', 'A voltmeter always draws some current; a potentiometer does not at balance.'],
        ['A meter bridge is most accurate when the balance point is near the middle (l ≈ 50 cm)', 'Choose R close to the unknown resistance.'],
        ['A potentiometer wire should have high resistance and be long', 'So the potential gradient is small and l is measured precisely.']],
      hooks: [['“Bridge balanced, middle branch silent”', 'No galvanometer current means P/Q = R/S.'], ['“Meter bridge: 100 minus l, over l”', 'S = R(100 − l)/l.']],
      mist: ['Swapping P and Q in the balance condition.', 'Measuring l from the wrong end in the meter bridge.'],
      board: 'Derive the Wheatstone balance with Kirchhoff’s rules (2022-23 and 2024-25 optional), the meter bridge and the potentiometer, sensitivity, and a balanced-bridge network (2023-24).', jee: 'Unbalanced bridges, potentiometer with a series resistor, error analysis in a meter bridge.', sim: 'bridge' }
  ];

  /* ------------------------------------------------------------------ simulations */
  var SIMS = [
    { id: 'drift', icon: '🐌', title: 'Drift velocity lab', desc: 'Apply a voltage to a copper or nichrome wire. See the tiny drift on top of the fast random motion, and the current it carries.' },
    { id: 'ohm', icon: '📐', title: 'Resistance and temperature', desc: 'Resistance of a wire from its shape and material, resistivity against temperature, and the heating-element question from the CBSE paper.' },
    { id: 'combo', icon: '🔗', title: 'Resistor networks', desc: 'Series, parallel and mixed networks on a supply: current, voltage and power in each resistor.' },
    { id: 'cell', icon: '🔋', title: 'Cell and internal resistance', desc: 'Terminal voltage and power against load resistance, for one cell or two in series or parallel. Find the maximum-power point.' },
    { id: 'kirch', icon: '🧮', title: 'Kirchhoff solver', desc: 'A two-battery, three-resistor circuit solved with the junction and loop rules. Check every equation.' },
    { id: 'bridge', icon: '⚖️', title: 'Bridges and potentiometer', desc: 'Balance a Wheatstone bridge, find an unknown resistance with a meter bridge, and measure internal resistance with a potentiometer.' }
  ];
  var MAT = { cu: ['Copper', 8.5e28, 2.5e-14], ni: ['Nichrome', 8.5e28, 3.85e-16] };
  var MET = { cu: ['Copper', 1.7e-8, 0.0039], al: ['Aluminium', 2.8e-8, 0.0043], ni: ['Nichrome', 1.1e-6, 0.0004] };
  var S = { mat: 'cu', dv: 50, dl: 1, dd: 1, ometal: 'cu', ol: 2, oa: 1, ot: 20, hi0: 32, hi: 28, ha: 17, ht0: 27, cmode: 'series', r1: 10, r2: 20, r3: 30, V: 12, bmode: 'cell1', e1: 6, ri1: 1, e2: 4, ri2: 2, cR: 5, k1: 12, k2: 6, kR1: 2, kR2: 3, kR3: 6,
    brmode: 'wheat', wp: 10, wq: 20, wr: 15, ws: 30, mR: 10, ml: 40, pl1: 75, pl2: 60, pR: 10 };
  var state = { tab: 'start', topic: 'current', sim: 'drift' }, raf = 0, dots = null;

  function pills(name, items, cur, cls) { return items.map(function (x) { return '<button type="button" class="oc-pill ' + (cls || '') + '" data-pill="' + name + '" data-v="' + x[0] + '" aria-pressed="' + (String(x[0]) === String(cur)) + '">' + x[1] + '</button>'; }).join(''); }
  function slider(k, label, min, max, step, unit) { return '<label class="oc-mono" style="font-size:12px;display:flex;gap:10px;align-items:center;margin:6px 0">' + label + '<input type="range" data-k="' + k + '" min="' + min + '" max="' + max + '" step="' + step + '" value="' + S[k] + '" style="flex:1;max-width:320px"><b data-show="' + k + '">' + S[k] + '</b>' + (unit || '') + '</label>'; }
  function canvas(id, h) { return '<canvas id="' + id + '" style="width:100%;height:' + h + 'px;background:#fff;border:1px solid var(--line);border-radius:14px;display:block;touch-action:none"></canvas>'; }
  function ctx2d(id) { var c = $('#' + id); if (!c) return null; var d = window.devicePixelRatio || 1, w = c.clientWidth, h = c.clientHeight; if (c.width !== Math.round(w * d)) { c.width = Math.round(w * d); c.height = Math.round(h * d); } var g = c.getContext('2d'); g.setTransform(d, 0, 0, d, 0, 0); g.clearRect(0, 0, w, h); return { g: g, w: w, h: h, c: c }; }
  function arrow(g, x1, y1, x2, y2, col, wd) { var a = Math.atan2(y2 - y1, x2 - x1), hl = Math.min(10, Math.hypot(x2 - x1, y2 - y1) * 0.4); g.strokeStyle = g.fillStyle = col; g.lineWidth = wd || 2; g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke(); g.beginPath(); g.moveTo(x2, y2); g.lineTo(x2 - hl * Math.cos(a - 0.4), y2 - hl * Math.sin(a - 0.4)); g.lineTo(x2 - hl * Math.cos(a + 0.4), y2 - hl * Math.sin(a + 0.4)); g.closePath(); g.fill(); }
  function rerender() { var b = $('#simbody'); if (b) { b.innerHTML = SIM[state.sim].html(); SIM[state.sim].update(); } }
  var SIM = {};

  /* 1 · drift velocity */
  SIM.drift = {
    html: function () { return '<div class="oc-ctl"><label>Wire material</label>' + pills('mat', [['cu', 'Copper'], ['ni', 'Nichrome']], S.mat, 'or') + '</div>' + slider('dv', 'voltage V (mV)', 5, 200, 5) + slider('dl', 'length L (m)', 0.5, 5, 0.5) + slider('dd', 'diameter (mm)', 0.5, 3, 0.5) + canvas('cv-d', 130) + '<div class="oc-out" id="o-d"></div>'; },
    update: function () {
      var m = MAT[S.mat], n = m[1], tau = m[2], rho = ME / (n * QE * QE * tau), L = S.dl, A = Math.PI * Math.pow(S.dd * 1e-3 / 2, 2), V = S.dv * 1e-3, R = rho * L / A, I = V / R, E = V / L, vd = QE * E * tau / ME, mu = vd / E, t = L / vd;
      var o = $('#o-d'); if (!o) return; dots = dots || []; var spd = Math.max(3, Math.min(70, 12 * Math.log10(vd / 1e-7 + 1) * 3));
      window.__drift = { spd: spd };
      o.innerHTML = '<div class="oc-eq">ρ = m/(ne²τ) = ' + sci(rho) + ' Ω m · R = ρL/A = ' + sci(R) + ' Ω · I = V/R = <b>' + sci(I) + ' A</b></div>' +
        '<div class="oc-eq" style="margin-top:6px">E = V/L = ' + sci(E) + ' V/m · drift velocity v<sub>d</sub> = eEτ/m = <b>' + sci(vd) + ' m/s</b> · mobility μ = v<sub>d</sub>/E = ' + sci(mu) + ' m²/(V s)</div>' +
        '<div class="oc-good">Check: n A e v<sub>d</sub> = ' + sci(n * A * QE * vd) + ' A: the same current. At this drift speed an electron takes <b>' + sci(t) + ' s</b> to cross the wire (' + (t > 3600 ? sci(t / 3600) + ' hours' : t > 60 ? sci(t / 60) + ' minutes' : sci(t) + ' seconds') + '), yet a lamp on the wire lights at once: the field, not the electrons, travels at nearly the speed of light.</div>' +
        '<p class="oc-small">Dots move fast and randomly; the slow drift is shown exaggerated, not to scale. Nichrome has a much shorter relaxation time τ, so the same voltage gives a far smaller drift.</p>';
      if (!raf) loop();
    }
  };
  function loop() {
    var c = $('#cv-d'); if (!c || state.sim !== 'drift' || state.tab !== 'sims') { raf = 0; return; }
    var X = ctx2d('cv-d'), g = X.g, W = X.w, H = X.h, spd = (window.__drift && window.__drift.spd) || 10, top = 24, h = H - 48;
    if (!dots || dots.length !== 45) { dots = []; for (var i = 0; i < 45; i++) dots.push({ x: Math.random() * W, y: top + Math.random() * h, a: Math.random() * 6.28 }); }
    g.fillStyle = '#f6efe0'; g.fillRect(0, top - 6, W, h + 12); g.strokeStyle = '#b8864b'; g.lineWidth = 2; g.strokeRect(0, top - 6, W, h + 12);
    g.fillStyle = 'rgba(90,100,130,.5)'; for (var k = 0; k < 10; k++) for (var j = 0; j < 3; j++) { g.beginPath(); g.arc(30 + k * W / 10, top + 14 + j * (h - 28) / 2, 5, 0, 7); g.fill(); }
    dots.forEach(function (d) { d.a += (Math.random() - 0.5) * 1.2; d.x += Math.cos(d.a) * 3 + spd / 60; d.y += Math.sin(d.a) * 3; if (d.x > W) d.x = 0; if (d.x < 0) d.x = W; if (d.y < top) d.y = top; if (d.y > top + h) d.y = top + h; g.fillStyle = '#2a6be0'; g.beginPath(); g.arc(d.x, d.y, 3.2, 0, 7); g.fill(); });
    arrow(g, W - 120, 12, W - 30, 12, '#e5484d', 2); g.fillStyle = '#5b6785'; g.font = '11px sans-serif'; g.textAlign = 'right'; g.fillText('electrons drift this way', W - 125, 16); g.fillStyle = '#e5484d'; g.fillText('field E ←', W - 130, H - 8);
    raf = requestAnimationFrame(loop);
  }

  /* 2 · resistance and temperature */
  SIM.ohm = {
    html: function () { return '<div class="oc-ctl"><label>Material</label>' + pills('ometal', Object.keys(MET).map(function (k) { return [k, MET[k][0]]; }), S.ometal) + '</div>' + slider('ol', 'length L (m)', 0.5, 10, 0.5) + slider('oa', 'area A (mm²)', 0.1, 4, 0.1) + slider('ot', 'temperature T (°C)', 0, 500, 20) + canvas('cv-o', 200) + '<div class="oc-out" id="o-o"></div>' +
      '<h4 style="margin:16px 0 4px">Heating element (CBSE 2023-24 style)</h4>' + slider('hi0', 'first current I₀ (A × 0.1)', 10, 60, 1) + slider('hi', 'steady current I (A × 0.1)', 10, 60, 1) + slider('ha', 'α (× 10⁻⁵ per °C)', 5, 60, 1) + slider('ht0', 'room temperature T₀ (°C)', 0, 40, 1) + '<div class="oc-out" id="o-h"></div>'; },
    update: function () {
      var m = MET[S.ometal], rho0 = m[1], al = m[2], A = S.oa * 1e-6, T = S.ot, rho = rho0 * (1 + al * (T - 20)), R = rho * S.ol / A, R20 = rho0 * S.ol / A;
      var C = ctx2d('cv-o'), o = $('#o-o'); if (!C || !o) return; var g = C.g, W = C.w, H = C.h, x0 = 50, y0 = H - 30, xw = W - 90, yh = H - 50;
      g.strokeStyle = '#14213d'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(x0, 14); g.lineTo(x0, y0); g.lineTo(x0 + xw, y0); g.stroke(); g.fillStyle = '#5b6785'; g.font = '11px sans-serif'; g.textAlign = 'center'; g.fillText('temperature T (0 to 500 °C)', x0 + xw / 2, H - 8); g.save(); g.translate(14, H / 2); g.rotate(-Math.PI / 2); g.fillText('ρ / ρ at 20 °C', 0, 0); g.restore();
      var curves = [['Copper (metal)', function (t) { return 1 + 0.0039 * (t - 20); }, '#e5484d'], ['Nichrome (alloy)', function (t) { return 1 + 0.0004 * (t - 20); }, '#b7791f'], ['Germanium (semiconductor)', function (t) { return Math.exp(-(t - 20) / 150) * 1; }, '#2a6be0']];
      curves.forEach(function (c, i) { g.strokeStyle = c[2]; g.lineWidth = 2.5; g.beginPath(); for (var k = 0; k <= 100; k++) { var t = 500 * k / 100, v = Math.max(0, Math.min(3.2, c[1](t))); var X = x0 + t / 500 * xw, Y = y0 - v / 3.2 * yh; if (k) g.lineTo(X, Y); else g.moveTo(X, Y); } g.stroke(); g.fillStyle = c[2]; g.textAlign = 'left'; g.fillText(c[0], x0 + 12, 28 + i * 16); });
      g.fillStyle = '#ff6b0a'; g.beginPath(); g.arc(x0 + T / 500 * xw, y0 - Math.min(3.2, 1 + al * (T - 20)) / 3.2 * yh * (S.ometal === 'ni' ? 1 : 1), 5, 0, 7); g.fill();
      o.innerHTML = '<div class="oc-eq">ρ(T) = ρ₂₀[1 + α(T − 20)] = ' + sci(rho) + ' Ω m · R = ρL/A = <b>' + sci(R) + ' Ω</b> (at 20 °C: ' + sci(R20) + ' Ω)</div><p class="oc-why">Metals: resistivity rises with temperature (copper curve). An alloy like nichrome barely changes. A semiconductor’s resistivity falls (germanium curve): opposite sign of α. The dot marks your chosen metal at T.</p><p class="oc-small">Typical room-temperature values for α; the semiconductor curve is only a shape.</p>';
      var I0 = S.hi0 / 10, I = S.hi / 10, a = S.ha * 1e-5, T0 = S.ht0, ho = $('#o-h'); if (!ho) return;
      ho.innerHTML = I >= I0 ? '<div class="oc-alert">A hot element draws less current than when cold: choose I smaller than I₀.</div>' :
        '<div class="oc-eq">R/R₀ = I₀/I = ' + sci(I0 / I) + ' · T = T₀ + (I₀/I − 1)/α = ' + T0 + ' + ' + sci((I0 / I - 1) / a) + ' = <b>' + sci(T0 + (I0 / I - 1) / a) + ' °C</b></div><p class="oc-why">At a fixed supply voltage, current is inversely proportional to resistance. The set I₀ = 3.2 A, I = 2.8 A, α = 1.70 × 10⁻⁴, T₀ = 27 °C gives about 867 °C: the CBSE 2023-24 question.</p>';
    }
  };

  /* 3 · resistor networks */
  SIM.combo = {
    html: function () { return '<div class="oc-ctl"><label>Network</label>' + pills('cmode', [['series', 'All in series'], ['parallel', 'All in parallel'], ['mixed', 'R₁ in series with (R₂ ∥ R₃)']], S.cmode, 'or') + '</div>' + slider('r1', 'R₁ (Ω)', 1, 60, 1) + slider('r2', 'R₂ (Ω)', 1, 60, 1) + slider('r3', 'R₃ (Ω)', 1, 60, 1) + slider('V', 'supply V (V)', 1, 48, 1) + '<div class="oc-out" id="o-c"></div>'; },
    update: function () {
      var o = $('#o-c'); if (!o) return; var R = [S.r1, S.r2, S.r3], V = S.V, I, v, Req, note;
      if (S.cmode === 'series') { Req = R[0] + R[1] + R[2]; var i = V / Req; I = [i, i, i]; v = R.map(function (r) { return i * r; }); note = 'Series: the same current through each; the voltage divides in proportion to R, so the largest resistor gets the most voltage and the most power.'; }
      else if (S.cmode === 'parallel') { Req = 1 / (1 / R[0] + 1 / R[1] + 1 / R[2]); v = [V, V, V]; I = R.map(function (r) { return V / r; }); note = 'Parallel: the same voltage across each; the current divides inversely, so the smallest resistor gets the most current and the most power.'; }
      else { var r23 = R[1] * R[2] / (R[1] + R[2]); Req = R[0] + r23; var it = V / Req, v23 = it * r23; I = [it, v23 / R[1], v23 / R[2]]; v = [it * R[0], v23, v23]; note = 'First R₂ ∥ R₃ = R₂R₃/(R₂ + R₃), then add R₁ in series. The current through R₁ is the sum of the currents in R₂ and R₃.'; }
      o.innerHTML = '<div class="oc-eq">R<sub>eq</sub> = <b>' + sci(Req) + ' Ω</b> · total current = ' + sci(V / Req) + ' A · total power = ' + sci(V * V / Req) + ' W</div><div class="oc-scroll"><table class="oc-tbl"><tr><th>Resistor</th><th>R (Ω)</th><th>Current (A)</th><th>Voltage (V)</th><th>Power (W)</th></tr>' + [0, 1, 2].map(function (k) { return '<tr><td>R' + (k + 1) + '</td><td>' + R[k] + '</td><td>' + sci(I[k]) + '</td><td>' + sci(v[k]) + '</td><td>' + sci(I[k] * v[k]) + '</td></tr>'; }).join('') + '</table></div><div class="oc-good">' + note + '</div>' +
        '<p class="oc-small">Quick check: series R<sub>eq</sub> is bigger than the biggest resistor; parallel R<sub>eq</sub> is smaller than the smallest. Capacitors follow the opposite rule.</p>';
    }
  };

  /* 4 · cell and internal resistance */
  SIM.cell = {
    html: function () { return '<div class="oc-ctl"><label>Cells</label>' + pills('bmode', [['cell1', 'One cell'], ['series', 'Two in series'], ['parallel', 'Two in parallel']], S.bmode, 'or') + '</div>' + slider('e1', 'ε₁ (V)', 1, 12, 0.5) + slider('ri1', 'r₁ (Ω)', 0.1, 5, 0.1) + (S.bmode !== 'cell1' ? slider('e2', 'ε₂ (V)', 1, 12, 0.5) + slider('ri2', 'r₂ (Ω)', 0.1, 5, 0.1) : '') + slider('cR', 'load R (Ω)', 0.5, 20, 0.5) + canvas('cv-k', 220) + '<div class="oc-out" id="o-k"></div>'; },
    update: function () {
      var o = $('#o-k'), C = ctx2d('cv-k'); if (!o || !C) return; var e, r, lab;
      if (S.bmode === 'cell1') { e = S.e1; r = S.ri1; lab = 'single cell'; }
      else if (S.bmode === 'series') { e = S.e1 + S.e2; r = S.ri1 + S.ri2; lab = 'ε = ε₁ + ε₂, r = r₁ + r₂'; }
      else { e = (S.e1 * S.ri2 + S.e2 * S.ri1) / (S.ri1 + S.ri2); r = S.ri1 * S.ri2 / (S.ri1 + S.ri2); lab = 'ε = (ε₁r₂ + ε₂r₁)/(r₁ + r₂), r = r₁r₂/(r₁ + r₂)'; }
      var R = S.cR, I = e / (R + r), V = e - I * r, P = I * R * I, Pmax = e * e / (4 * r), g = C.g, W = C.w, H = C.h, x0 = 50, y0 = H - 30, xw = W - 80, yh = H - 50, Rmax = 20;
      g.strokeStyle = '#14213d'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(x0, 14); g.lineTo(x0, y0); g.lineTo(x0 + xw, y0); g.stroke(); g.fillStyle = '#5b6785'; g.font = '11px sans-serif'; g.textAlign = 'center'; g.fillText('load resistance R (0 to 20 Ω)', x0 + xw / 2, H - 8); g.save(); g.translate(14, H / 2); g.rotate(-Math.PI / 2); g.fillText('power in R (W)', 0, 0); g.restore();
      g.strokeStyle = '#2a6be0'; g.lineWidth = 2.5; g.beginPath(); for (var k = 1; k <= 200; k++) { var rr = Rmax * k / 200, pp = e * e * rr / Math.pow(rr + r, 2); var X = x0 + rr / Rmax * xw, Y = y0 - pp / Pmax * yh * 0.92; if (k > 1) g.lineTo(X, Y); else g.moveTo(X, Y); } g.stroke();
      if (r <= Rmax) { g.strokeStyle = '#ff6b0a'; g.setLineDash([4, 4]); g.beginPath(); g.moveTo(x0 + r / Rmax * xw, y0); g.lineTo(x0 + r / Rmax * xw, y0 - yh * 0.92); g.stroke(); g.setLineDash([]); g.fillStyle = '#c2410c'; g.fillText('R = r (maximum power)', x0 + r / Rmax * xw, y0 + 14); }
      g.fillStyle = '#e5484d'; g.beginPath(); g.arc(x0 + R / Rmax * xw, y0 - P / Pmax * yh * 0.92, 5.5, 0, 7); g.fill();
      o.innerHTML = '<div class="oc-eq">' + lab + ' → ε<sub>eq</sub> = ' + sci(e) + ' V, r<sub>eq</sub> = ' + sci(r) + ' Ω</div><div class="oc-eq" style="margin-top:6px">I = ε/(R + r) = <b>' + sci(I) + ' A</b> · terminal voltage V = ε − Ir = <b>' + sci(V) + ' V</b> · power in load = ' + sci(P) + ' W · power lost inside = ' + sci(I * I * r) + ' W</div>' +
        '<p class="oc-why">Maximum power to the load is at R = r: P<sub>max</sub> = ε²/4r = ' + sci(Pmax) + ' W (then half the power is wasted inside the cell). Short circuit (R = 0): I = ε/r = ' + sci(e / r) + ' A.</p>';
    }
  };

  /* 5 · Kirchhoff solver */
  SIM.kirch = {
    html: function () { return slider('k1', 'ε₁ (V)', 1, 24, 1) + slider('k2', 'ε₂ (V)', 1, 24, 1) + slider('kR1', 'R₁ (Ω)', 1, 20, 1) + slider('kR2', 'R₂ (Ω)', 1, 20, 1) + slider('kR3', 'R₃ (Ω)', 1, 20, 1) + canvas('cv-r', 190) + '<div class="oc-out" id="o-r"></div>'; },
    update: function () {
      var o = $('#o-r'), C = ctx2d('cv-r'); if (!o || !C) return; var e1 = S.k1, e2 = S.k2, R1 = S.kR1, R2 = S.kR2, R3 = S.kR3;
      var Vn = (e1 / R1 + e2 / R2) / (1 / R1 + 1 / R2 + 1 / R3), I1 = (e1 - Vn) / R1, I2 = (e2 - Vn) / R2, I3 = Vn / R3, g = C.g, W = C.w, H = C.h;
      g.strokeStyle = '#14213d'; g.lineWidth = 2; g.fillStyle = '#14213d'; g.font = '12px sans-serif'; g.textAlign = 'center';
      var xL = W * 0.18, xM = W * 0.5, xR = W * 0.82, yT = 34, yB = H - 34;
      g.beginPath(); g.moveTo(xL, yT); g.lineTo(xR, yT); g.moveTo(xL, yB); g.lineTo(xR, yB); g.moveTo(xL, yT); g.lineTo(xL, yB); g.moveTo(xM, yT); g.lineTo(xM, yB); g.moveTo(xR, yT); g.lineTo(xR, yB); g.stroke();
      [[xL, 'ε₁ = ' + e1 + ' V, R₁ = ' + R1 + ' Ω'], [xM, 'R₃ = ' + R3 + ' Ω'], [xR, 'ε₂ = ' + e2 + ' V, R₂ = ' + R2 + ' Ω']].forEach(function (b) { g.fillStyle = '#fff'; g.fillRect(b[0] - 78, H / 2 + 4, 156, 26); g.strokeStyle = '#14213d'; g.strokeRect(b[0] - 78, H / 2 + 4, 156, 26); g.fillStyle = '#14213d'; g.textAlign = 'center'; g.fillText(b[1], b[0], H / 2 + 21); });
      g.fillText('A', xM, yT - 10); g.fillText('B', xM, yB + 22);
      function cur(x, i, label) { var up = i >= 0; arrow(g, x - 30, up ? yT + 48 : yT + 14, x - 30, up ? yT + 14 : yT + 48, '#ff6b0a', 2.5); g.fillStyle = '#c2410c'; g.textAlign = 'right'; g.fillText(label + ' = ' + sci(Math.abs(i)) + ' A', x - 38, yT + 36); }
      cur(xL, I1, 'I₁'); cur(xM, -I3, 'I₃'); cur(xR, I2, 'I₂'); g.textAlign = 'center';
      o.innerHTML = '<div class="oc-eq">V<sub>A</sub> − V<sub>B</sub> = (ε₁/R₁ + ε₂/R₂) / (1/R₁ + 1/R₂ + 1/R₃) = ' + sci(Vn) + ' V</div><div class="oc-scroll"><table class="oc-tbl"><tr><th>Rule</th><th>Equation</th><th>Check</th></tr>' +
        '<tr><td>Junction A</td><td>I₁ + I₂ = I₃</td><td>' + sci(I1) + ' + ' + sci(I2) + ' = ' + sci(I1 + I2) + ' (I₃ = ' + sci(I3) + ')</td></tr>' +
        '<tr><td>Left loop</td><td>ε₁ − I₁R₁ − I₃R₃ = 0</td><td>' + sci(e1 - I1 * R1 - I3 * R3) + '</td></tr>' +
        '<tr><td>Right loop</td><td>ε₂ − I₂R₂ − I₃R₃ = 0</td><td>' + sci(e2 - I2 * R2 - I3 * R3) + '</td></tr></table></div>' +
        (I1 < 0 || I2 < 0 ? '<div class="oc-alert">A negative current means the cell is being charged: the other cell drives current backwards through it.</div>' : '<div class="oc-good">Both cells supply current. Two unknown loop currents need two loop equations plus the junction rule.</div>') +
        '<p class="oc-small">Arrows show the actual direction. Currents I₁ and I₂ flow up through their cells into A when positive; I₃ flows down through R₃.</p>';
    }
  };

  /* 6 · bridges */
  SIM.bridge = {
    html: function () { return '<div class="oc-ctl"><label>Instrument</label>' + pills('brmode', [['wheat', 'Wheatstone bridge'], ['meter', 'Meter bridge'], ['pot', 'Potentiometer']], S.brmode, 'or') + '</div>' +
      (S.brmode === 'wheat' ? slider('wp', 'P (Ω)', 1, 50, 1) + slider('wq', 'Q (Ω)', 1, 50, 1) + slider('wr', 'R (Ω)', 1, 50, 1) + slider('ws', 'S (Ω)', 1, 50, 1) : S.brmode === 'meter' ? slider('mR', 'known R (Ω)', 1, 30, 1) + slider('ml', 'balancing length l (cm)', 5, 95, 1) : slider('pl1', 'l₁: balance, cell open (cm)', 40, 100, 1) + slider('pl2', 'l₂: balance, R across cell (cm)', 10, 99, 1) + slider('pR', 'R across the cell (Ω)', 1, 30, 1)) +
      canvas('cv-b', 200) + '<div class="oc-out" id="o-b"></div>'; },
    update: function () {
      var o = $('#o-b'), C = ctx2d('cv-b'); if (!o || !C) return; var g = C.g, W = C.w, H = C.h; g.strokeStyle = '#14213d'; g.lineWidth = 2; g.fillStyle = '#14213d'; g.font = '12px sans-serif'; g.textAlign = 'center';
      if (S.brmode === 'wheat') {
        var P = S.wp, Q = S.wq, R = S.wr, Sx = S.ws, V = 10, d = V * (Q / (P + Q) - Sx / (R + Sx)), bal = Math.abs(d) < 1e-9, cx = W / 2, cy = H / 2, rx = 110, ry = 70;
        g.beginPath(); g.moveTo(cx, cy - ry); g.lineTo(cx + rx, cy); g.lineTo(cx, cy + ry); g.lineTo(cx - rx, cy); g.closePath(); g.stroke(); g.beginPath(); g.moveTo(cx - rx, cy); g.lineTo(cx + rx, cy); g.setLineDash([4, 4]); g.stroke(); g.setLineDash([]);
        g.fillText('P = ' + P, cx - rx / 2 - 22, cy - ry / 2 - 6); g.fillText('R = ' + R, cx + rx / 2 + 22, cy - ry / 2 - 6); g.fillText('Q = ' + Q, cx - rx / 2 - 22, cy + ry / 2 + 16); g.fillText('S = ' + Sx, cx + rx / 2 + 22, cy + ry / 2 + 16);
        g.fillStyle = bal ? '#1a8f5a' : '#c2410c'; g.beginPath(); g.arc(cx, cy, 11, 0, 7); g.fill(); g.fillStyle = '#fff'; g.fillText('G', cx, cy + 4); arrow(g, cx - 90, cy - 3, cx - 90 + Math.max(-60, Math.min(60, d * 12)), cy - 3, bal ? '#1a8f5a' : '#ff6b0a', 3);
        var ratio = P / Q, ratio2 = R / Sx;
        o.innerHTML = '<div class="oc-eq">P/Q = ' + sci(ratio) + ' · R/S = ' + sci(ratio2) + ' · voltage across G = ' + sci(d) + ' V (10 V supply)</div>' + (bal ? '<div class="oc-good">Balanced: P/Q = R/S, no current through the galvanometer. Equivalently PS = QR.</div>' : '<div class="oc-alert">Not balanced: the galvanometer deflects ' + (d > 0 ? 'one way' : 'the other way') + '. Adjust until P/Q = R/S.</div>') +
          '<p class="oc-why"><b>Sensitivity:</b> the deflection for a small change in one arm is greatest when all four resistances are of the same order. Try P = Q = R = S = 20 and change one arm by 1 Ω.</p>';
      } else if (S.brmode === 'meter') {
        var l = S.ml, Rk = S.mR, Sv = Rk * (100 - l) / l, x0 = 40, xw = W - 80, yy = 120;
        g.fillStyle = '#b8864b'; g.fillRect(x0, yy - 5, xw, 10); g.fillStyle = '#14213d'; for (var k = 0; k <= 10; k++) { g.fillRect(x0 + k * xw / 10 - 0.5, yy + 8, 1, 8); g.fillText(k * 10, x0 + k * xw / 10, yy + 30); }
        g.fillText('R = ' + Rk + ' Ω', x0 + xw * l / 200, yy - 40); g.fillText('S = ' + sci(Sv) + ' Ω', x0 + xw * (100 + l) / 200, yy - 40); g.strokeStyle = '#14213d'; g.strokeRect(x0 + xw * l / 200 - 30, yy - 36 + 10, 60, 18); g.strokeRect(x0 + xw * (100 + l) / 200 - 38, yy - 36 + 10, 76, 18);
        g.fillStyle = '#e5484d'; g.beginPath(); g.moveTo(x0 + xw * l / 100, yy + 2); g.lineTo(x0 + xw * l / 100 - 7, yy - 18); g.lineTo(x0 + xw * l / 100 + 7, yy - 18); g.closePath(); g.fill(); g.fillStyle = '#c2410c'; g.fillText('l = ' + l + ' cm', x0 + xw * l / 100, yy + 52);
        o.innerHTML = '<div class="oc-eq">S = R(100 − l)/l = ' + Rk + ' × ' + (100 - l) + ' / ' + l + ' = <b>' + sci(Sv) + ' Ω</b></div><p class="oc-why">At balance the ratio of resistances equals the ratio of wire lengths on either side: R/S = l/(100 − l). Best accuracy when the balance point is near the middle (l ≈ 50 cm): choose R close to S.' + (l < 25 || l > 75 ? ' <span style="color:var(--bad)">The balance point is far from the middle here, so the reading is less accurate.</span>' : '') + '</p>';
      } else {
        var l1 = S.pl1, l2 = S.pl2, Rp = S.pR, x1 = 40, xw2 = W - 80, ok = l2 < l1, r = ok ? Rp * (l1 - l2) / l2 : NaN;
        g.fillStyle = '#b8864b'; g.fillRect(x1, 90, xw2, 8); g.fillStyle = '#14213d'; g.textAlign = 'left'; g.fillText('0', x1, 120); g.textAlign = 'right'; g.fillText('100 cm', x1 + xw2, 120); g.textAlign = 'center';
        g.fillStyle = '#2a6be0'; g.beginPath(); g.arc(x1 + xw2 * l1 / 100, 94, 6, 0, 7); g.fill(); g.fillText('l₁ = ' + l1, x1 + xw2 * l1 / 100, 74); g.fillStyle = '#e5484d'; g.beginPath(); g.arc(x1 + xw2 * l2 / 100, 94, 6, 0, 7); g.fill(); g.fillText('l₂ = ' + l2, x1 + xw2 * l2 / 100, 150);
        o.innerHTML = ok ? '<div class="oc-eq">r = R(l₁ − l₂)/l₂ = ' + Rp + ' × ' + (l1 - l2) + ' / ' + l2 + ' = <b>' + sci(r) + ' Ω</b></div><p class="oc-why">With the cell open the balancing length is l₁ (proportional to ε); with R across it, l₂ (proportional to the terminal voltage V). So ε/V = l₁/l₂, and r = (ε/V − 1)R. The same wire compares two cells: ε₁/ε₂ = l₁/l₂. At balance no current is drawn from the cell being tested, which a voltmeter cannot do.</p>' : '<div class="oc-alert">l₂ must be less than l₁: the terminal voltage is always less than the emf while the cell supplies current.</div>';
      }
    }
  };

  /* ------------------------------------------------------------------ past papers and other tabs */
  var ANA = (function () { try { return JSON.parse($('#oc-ana').textContent); } catch (e) { return null; } })();
  var FMT = { MCQ: 'Multiple choice', AR: 'Assertion–reason', SA: 'Short answer', CASE: 'Case-based', LA: 'Long answer' };

  function renderStart() {
    var ce = ANA && ANA.jee['Current Electricity'];
    $('#kpis').innerHTML = [[T.length, 'topics'], [T.reduce(function (a, t) { return a + t.f.length; }, 0), 'formulas'], [SIMS.length, 'simulations'], [ce ? ce.n : '–', 'JEE 2026 questions']].map(function (k) { return '<div class="oc-kpi"><b>' + k[0] + '</b><span>' + k[1] + '</span></div>'; }).join('');
    $('#p-start').innerHTML = '<h2 class="oc-sec">How to study this chapter</h2><p class="oc-lead">Current electricity turns the charges and potentials of Chapters 1 and 2 into circuits. It is one of the highest-weight Class 12 physics chapters for both CBSE and JEE, with a 5-mark question in two of the three recent sample papers.</p>' +
      '<ol class="oc-steps"><li><b>Current and drift velocity.</b> Understand why the drift is slow but the current is instant. Use the drift lab, then derive I = nAev<sub>d</sub>.</li>' +
      '<li><b>Ohm’s law, resistivity and temperature.</b> Know R = ρL/A, the n² rule for stretching, and which materials rise or fall with temperature. Practise the heating-element question.</li>' +
      '<li><b>Combinations and power.</b> Series and parallel until they are automatic; then bulbs in series and in parallel.</li>' +
      '<li><b>Cells and Kirchhoff’s rules.</b> Learn ε − Ir, combinations of cells, and the two rules with their sign conventions. Solve circuits in the Kirchhoff solver.</li>' +
      '<li><b>Bridges and the potentiometer.</b> Learn the balance conditions and what each instrument is for.</li></ol>' +
      '<h3 class="oc-sub">Six formulas to know cold</h3><div class="oc-grid oc-g3">' + [['I = nAe v<sub>d</sub>', 'current from drift velocity'], ['R = ρL/A', 'resistance of a wire'], ['V = ε − Ir', 'terminal voltage'], ['P = I²R = V²/R', 'power'], ['P/Q = R/S', 'balanced Wheatstone bridge'], ['ΣI = 0 at a junction, ΣΔV = 0 in a loop', 'Kirchhoff’s rules']].map(function (x) { return '<div class="oc-card"><div class="oc-big" style="font-size:20px">' + x[0] + '</div><p>' + esc(x[1]) + '</p></div>'; }).join('') + '</div>' +
      '<div class="oc-two" style="margin-top:16px"><div class="oc-card"><span class="oc-chip ok">CBSE board</span><h3 style="margin-top:8px">Derive, then calculate</h3><p>Expect a 5-mark question: a derivation (drift velocity, Wheatstone bridge) with a numerical (cells, a heating element). Resistivity–temperature graphs and Ohm’s-law limitations appear as short questions.</p></div>' +
      '<div class="oc-card"><span class="oc-chip vio">JEE Main</span><h3 style="margin-top:8px">Simplify the circuit first</h3><p>Redraw the network until it is series and parallel, find points at equal potential, then apply the rules. Kirchhoff’s rules are the fallback for circuits that will not simplify.</p></div></div>';
  }

  function renderTopics() {
    var t = T.filter(function (x) { return x.id === state.topic; })[0], sim = SIMS.filter(function (s) { return s.id === t.sim; })[0];
    $('#p-topics').innerHTML = '<div class="oc-chbar">' + T.map(function (x, i) { return '<button type="button" class="oc-chbtn" data-topic="' + x.id + '" aria-pressed="' + (x.id === state.topic) + '">' + x.icon + ' ' + (i + 1) + '. ' + esc(x.name) + '</button>'; }).join('') + '</div>' +
      '<div class="oc-card"><span class="oc-chip">Topic ' + (T.indexOf(t) + 1) + ' of ' + T.length + '</span><h2 class="oc-sec" style="margin-top:8px">' + t.icon + ' ' + esc(t.name) + '</h2><p style="margin:6px 0 0;max-width:820px">' + esc(t.idea) + '</p>' + (sim ? '<button type="button" class="oc-btn or" style="margin-top:12px" data-opensim="' + sim.id + '">🧪 Open the ' + esc(sim.title) + '</button>' : '') + '</div>' +
      '<h3 class="oc-sub">∑ Formulas</h3><div class="oc-scroll"><table class="oc-tbl"><tr><th>Formula</th><th>Notes</th></tr>' + t.f.map(function (f) { return '<tr><td class="oc-mono" style="font-weight:600;color:var(--navy)">' + ocTex(f[0]) + '</td><td>' + esc(f[1]) + '</td></tr>'; }).join('') + '</table></div>' +
      '<h3 class="oc-sub">📏 Thumb rules, with the exception</h3><ul class="oc-list">' + t.rules.map(function (r) { return '<li class="oc-rule"><b>' + esc(r[0]) + '</b><span class="exc">' + esc(r[1]) + '</span></li>'; }).join('') + '</ul>' +
      '<h3 class="oc-sub">🧠 How to remember it</h3><div class="oc-grid oc-g2">' + t.hooks.map(function (h) { return '<div class="oc-hook"><b>' + esc(h[0]) + '</b><span>' + esc(h[1]) + '</span></div>'; }).join('') + '</div>' +
      '<h3 class="oc-sub">⚠️ Mistakes examiners see most</h3><ul class="oc-list oc-mist">' + t.mist.map(function (m) { return '<li><b>Avoid:</b> ' + esc(m) + '</li>'; }).join('') + '</ul>' +
      '<div class="oc-two" style="margin-top:18px"><div class="oc-card"><span class="oc-chip ok">Board focus</span><p style="margin-top:8px;color:var(--ink)">' + esc(t.board) + '</p></div><div class="oc-card"><span class="oc-chip vio">JEE focus</span><p style="margin-top:8px;color:var(--ink)">' + esc(t.jee) + '</p></div></div>' +
      '<div class="oc-btns" style="margin-top:16px">' + (T.indexOf(t) > 0 ? '<button type="button" class="oc-btn ghost" data-topic="' + T[T.indexOf(t) - 1].id + '">← Previous topic</button>' : '') + (T.indexOf(t) < T.length - 1 ? '<button type="button" class="oc-btn ghost" data-topic="' + T[T.indexOf(t) + 1].id + '">Next topic →</button>' : '') + '</div>';
  }

  function renderFormulas() {
    $('#p-formulas').innerHTML = '<h2 class="oc-sec">Formula sheet</h2><p class="oc-lead">Every formula in the chapter on one page, with when to use it. Print it or copy it into your formula notebook.</p><div class="oc-scroll"><table class="oc-tbl"><tr><th>Topic</th><th>Formula</th><th>Use it when / notes</th></tr>' +
      T.map(function (t) { return t.f.map(function (f, i) { return '<tr><td>' + (i ? '' : '<b>' + t.icon + ' ' + esc(t.name) + '</b>') + '</td><td class="oc-mono" style="font-weight:600;color:var(--navy)">' + ocTex(f[0]) + '</td><td>' + esc(f[1]) + '</td></tr>'; }).join(''); }).join('') + '</table></div>' +
      '<h3 class="oc-sub">Typical values and units</h3><div class="oc-grid oc-g4">' + [['e', '1.6 × 10⁻¹⁹ C'], ['n (copper)', '8.5 × 10²⁸ m⁻³'], ['ρ (copper)', '1.7 × 10⁻⁸ Ω m'], ['ρ (nichrome)', '1.1 × 10⁻⁶ Ω m']].map(function (c) { return '<div class="oc-card"><b class="oc-mono">' + c[0] + '</b><p>' + c[1] + '</p></div>'; }).join('') + '</div><div class="oc-btns" style="margin-top:14px"><button type="button" class="oc-btn ghost" onclick="window.print()">🖨️ Print this sheet</button></div>';
  }

  function renderSims() {
    var cur = SIMS.filter(function (s) { return s.id === state.sim; })[0];
    $('#p-sims').innerHTML = '<h2 class="oc-sec">Simulations</h2><p class="oc-lead">Predict first, then move the slider. Each simulation covers an idea examiners test every year.</p><div class="oc-grid oc-g3 oc-simgrid">' +
      SIMS.map(function (s) { return '<button type="button" class="oc-card" data-sim="' + s.id + '" style="text-align:left;font-family:inherit;' + (s.id === state.sim ? 'border:2px solid var(--or);' : '') + '"><h3>' + s.icon + ' ' + esc(s.title) + '</h3><p>' + esc(s.desc) + '</p></button>'; }).join('') + '</div>' +
      '<div class="oc-sim" id="simbox" style="margin-top:16px"><div class="oc-simhead"><div><h3 style="font-size:22px">' + cur.icon + ' ' + esc(cur.title) + '</h3><p class="oc-small" style="margin:4px 0 0">' + esc(cur.desc) + '</p></div></div><div id="simbody">' + SIM[cur.id].html() + '</div></div>';
    requestAnimationFrame(function () { SIM[cur.id].update(); });
  }

  function renderPapers() {
    if (!ANA) { $('#p-papers').innerHTML = '<p class="oc-lead">Past-paper data is not available right now.</p>'; return; }
    var ce = ANA.jee['Current Electricity'], L = ANA.links, comp = ANA.papers.map(function (p) { return p.marks; });
    var html = '<h2 class="oc-sec">Past papers: where Chapter 3 marks come from</h2><p class="oc-lead">The official CBSE Physics sample papers 2022-23 to 2024-25, read question by question, and all ' + ANA.shifts + ' shifts of JEE Main 2026.</p><div class="oc-grid oc-g4">' +
      '<div class="oc-card"><span class="oc-chip ok">CBSE</span><div class="oc-big" style="margin-top:8px">' + ANA.unit + '</div><p>marks for Units I and II together (Electrostatics and Current Electricity); CBSE gives one figure</p></div>' +
      '<div class="oc-card"><span class="oc-chip ok">CBSE sample papers</span><div class="oc-big" style="margin-top:8px">' + Math.min.apply(null, comp) + '–' + Math.max.apply(null, comp) + '</div><p>marks from Chapter 3 per paper, with a 5-mark question in two of three (our planner estimates about ' + ANA.est + ')</p></div>' +
      (ce ? '<div class="oc-card"><span class="oc-chip vio">JEE Main 2026</span><div class="oc-big" style="margin-top:8px">' + ce.n + '</div><p>Current Electricity questions of ' + ANA.phys + ' physics questions, in ' + ce.shifts + ' of ' + ANA.shifts + ' shifts (' + esc(ce.tier) + ')</p></div>' : '') +
      (ce ? '<div class="oc-card"><span class="oc-chip vio">Difficulty</span><div class="oc-big" style="margin-top:8px">' + ce.e + '/' + ce.m + '/' + ce.h + '</div><p>easy / medium / hard in JEE 2026: mostly medium</p></div>' : '') + '</div>';
    html += '<h3 class="oc-sub">📝 Every Chapter 3 question in the CBSE sample papers</h3><div class="oc-scroll"><table class="oc-tbl"><tr><th>Paper</th><th>Q</th><th>Marks</th><th>Type</th><th>What it asked</th></tr>' +
      ANA.papers.map(function (p) { return p.rows.map(function (r) { return '<tr><td><a href="' + p.url + '" target="_blank" rel="noopener">' + esc(p.label) + '</a></td><td>' + esc(r.q) + '</td><td style="text-align:center"><b>' + r.m + '</b></td><td>' + FMT[r.f] + '</td><td>' + esc(r.t) + '</td></tr>'; }).join(''); }).join('') + '</table></div>' +
      '<p class="oc-small" style="margin-top:6px">Marks count the main (compulsory) option; an either-or alternative is described in brackets. Questions on semiconductor resistance, ammeter and voltmeter conversion and the potential divider belong to other chapters and are not counted. The 2021-22 paper was Term 2 and the 2025-26 paper continues the 2024-25 scheme, so neither is tagged here.</p>';
    html += '<h3 class="oc-sub">🔁 What keeps coming back</h3><ul class="oc-list">' +
      [['Drift velocity: definition and derivation of I = nAev<sub>d</sub>', '2022-23 Q32, 2024-25 Q21.'], ['Wheatstone bridge and Kirchhoff’s rules', '2022-23 Q32 (or), 2023-24 Q25, 2024-25 Q31 (or).'], ['Heating element: temperature from the change in current', '2023-24 Q20, 2024-25 Q31.'], ['Cells in combination and internal resistance', '2022-23 Q32, 2024-25 Q31.'], ['Resistivity against temperature, and limits of Ohm’s law', '2022-23 Q3, 2024-25 Q31.']]
        .map(function (x) { return '<li class="oc-rule"><b>' + x[0] + '</b><span class="oc-small">' + esc(x[1]) + '</span></li>'; }).join('') + '</ul>';
    if (ce) {
      var mx = Math.max.apply(null, ce.pp) || 1;
      html += '<h3 class="oc-sub">📊 JEE Main 2026: Current Electricity across the shifts</h3><div style="display:flex;gap:4px;align-items:flex-end;height:90px;padding:8px;background:#fff;border:1px solid var(--line);border-radius:14px">' + ce.pp.map(function (n, i) { return '<div title="' + esc(ANA.shift_names[i] || '') + ': ' + n + '" style="flex:1;background:' + (n ? 'var(--or)' : '#eee8da') + ';height:' + Math.max(4, n / mx * 70) + 'px;border-radius:4px 4px 0 0"></div>'; }).join('') + '</div>' +
        '<p class="oc-small" style="margin-top:6px">Questions per shift. January ' + ce.jan + ', April ' + ce.apr + '.</p><div style="margin-top:6px">' + ce.topics.map(function (t) { return '<span class="oc-tag">' + esc(t) + '</span>'; }).join('') + '</div>';
    }
    html += '<h3 class="oc-sub">🏋️ Practise it</h3><div class="oc-grid oc-g3">' +
      '<a class="oc-card oc-tool" href="' + L.mock + '"><span class="oc-ico or">🧠</span><h3>EduPulse-JEE Mock Test Centre</h3><p>Full JEE Main papers and mocks with a confidence check. Your report shows Current Electricity separately.</p><span class="oc-go">Open mock tests →</span></a>' +
      '<a class="oc-card oc-tool" href="' + L.reinforce + '"><span class="oc-ico">🔁</span><h3>EduPulse Reinforcement</h3><p>Short daily sets from your mentor with a confidence check. The JEE Physics bank has a Current electricity chapter: ask your mentor to assign it.</p><span class="oc-go">Open my reinforcement →</span></a>' +
      '<a class="oc-card oc-tool" href="' + L.pcm + '"><span class="oc-ico">📈</span><h3>Class 12 PCM Analytics</h3><p>Your marks against entrance routes, a chapter priority map and a study plan.</p><span class="oc-go">Open →</span></a>' +
      '<a class="oc-card oc-tool" href="' + L.map + '"><span class="oc-ico">∑</span><h3>JEE Main syllabus map</h3><p>Every chapter ranked by its 2026 questions, with key formulas.</p><span class="oc-go">Open →</span></a>' +
      '<a class="oc-card oc-tool" href="' + L.boards + '"><span class="oc-ico">📅</span><h3>CBSE Class 12 Boards planner</h3><p>Board dates, weightage, a syllabus gap check and a planner.</p><span class="oc-go">Open →</span></a></div><p class="oc-note">Mentors: assign an EduPulse Reinforcement set from the mentor view (JEE, Physics, Current electricity) after a student finishes this chapter.</p>';
    $('#p-papers').innerHTML = html;
  }

  function renderCards() {
    var cards = [];
    T.forEach(function (t) { t.hooks.forEach(function (h) { cards.push([t.name, 'Memory hook', h[0], h[1]]); }); t.rules.forEach(function (r) { cards.push([t.name, 'Thumb rule', r[0], 'Watch out: ' + r[1]]); }); t.f.forEach(function (f) { cards.push([t.name, 'Formula', 'Formula: ' + f[1], f[0]]); }); });
    $('#p-cards').innerHTML = '<h2 class="oc-sec">Memory cards</h2><p class="oc-lead">' + cards.length + ' cards. Say the answer, then tap to flip. Formula cards show the meaning first: recall the formula.</p><div class="oc-grid oc-g3">' + cards.map(function (x) {
      return '<div class="oc-flip" tabindex="0" role="button" aria-label="Flip card"><div class="oc-flip-in"><div class="oc-face"><small>' + esc(x[1]) + ' · ' + esc(x[0]) + '</small><b style="font-family:Fraunces,serif;font-size:17px;color:var(--navy)">' + esc(x[2]) + '</b></div><div class="oc-face back"><small>Answer</small><span>' + esc(x[3]) + '</span></div></div></div>'; }).join('') + '</div>';
  }

  function renderExam() {
    $('#p-exam').innerHTML = '<h2 class="oc-sec">Exam strategy</h2><p class="oc-lead">Turn what you know into marks.</p><h3 class="oc-sub">The derivations to know by heart</h3><ol class="oc-steps">' +
      ['Drift velocity: v_d = eEτ/m, then I = nAev_d.', 'Resistivity from the microscopic picture: ρ = m/(ne²τ).', 'Equivalent emf and internal resistance of two cells in series and in parallel.', 'Kirchhoff’s two rules, with the sign conventions and a reason for each.', 'The balance condition of a Wheatstone bridge, P/Q = R/S, using Kirchhoff’s rules.', 'Meter bridge (S = R(100 − l)/l) and potentiometer (ε₁/ε₂ = l₁/l₂; r = R(l₁ − l₂)/l₂).'].map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ol>' +
      '<div class="oc-two" style="margin-top:16px"><div class="oc-card"><span class="oc-chip ok">Board answers</span><ul class="oc-list" style="margin-top:10px">' +
      ['Draw the circuit with every current and loop direction marked before writing equations.', 'State which rule you are using at each step (junction or loop).', 'For derivations, define each symbol (n, A, e, τ) and state the assumption.', 'Give the unit with every numerical answer, and convert mm, cm and mV first.', 'For graphs (resistivity against T, V–I), label both axes and the curves.'].map(function (t) { return '<li>✅ ' + esc(t) + '</li>'; }).join('') + '</ul></div>' +
      '<div class="oc-card"><span class="oc-chip vio">JEE Main</span><ul class="oc-list" style="margin-top:10px">' +
      ['Look for symmetry and equal potentials before you start: a balanced bridge removes a resistor.', 'Redraw the circuit with the same node labelled on every connected point.', 'For power questions, pick I²R if the current is shared and V²/R if the voltage is shared.', 'For cells, write terminal voltage as ε − Ir and check the sign of the current.', 'For potentiometer questions, write the balance condition as a ratio of lengths.'].map(function (t) { return '<li>⚡ ' + esc(t) + '</li>'; }).join('') + '</ul></div></div>' +
      '<h3 class="oc-sub">A two-week plan for this chapter</h3><div class="oc-grid oc-g2">' + [['Week 1', 'Topics 1 to 5: current, drift velocity, Ohm’s law, temperature, power. Drift, resistance and network labs. Derive I = nAev_d twice. Ten numericals.'], ['Week 2', 'Topics 6 to 9: combinations, cells, Kirchhoff’s rules, bridges. Cell, Kirchhoff and bridge labs. Derive the Wheatstone balance, then do the past-paper questions.']].map(function (w) { return '<div class="oc-card"><span class="oc-chip or">' + w[0] + '</span><p style="margin-top:8px;color:var(--ink)">' + esc(w[1]) + '</p></div>'; }).join('') + '</div>';
  }

  /* ------------------------------------------------------------------ tabs and events */
  function show(tab, push) {
    state.tab = tab;
    $$('.oc-tab').forEach(function (b) { b.setAttribute('aria-selected', String(b.dataset.tab === tab)); });
    $$('.oc-panel').forEach(function (p) { p.hidden = p.dataset.panel !== tab; });
    ({ topics: renderTopics, formulas: renderFormulas, sims: renderSims, papers: renderPapers, cards: renderCards, exam: renderExam }[tab] || function () {})();
    if (push !== false) { try { history.replaceState(null, '', '#' + tab + (tab === 'topics' ? '-' + state.topic : tab === 'sims' ? '-' + state.sim : '')); } catch (e) {} }
  }
  function toTabs() { var t = $('.oc-tabs'); if (t) t.scrollIntoView({ behavior: 'smooth' }); }
  document.addEventListener('click', function (e) {
    var t = e.target.closest('[data-tab],[data-goto],[data-topic],[data-sim],[data-opensim],[data-pill],.oc-flip'); if (!t || !t.closest('#oc')) return; var d = t.dataset;
    if (d.tab) return show(d.tab);
    if (d.goto) { show(d.goto); return toTabs(); }
    if (d.topic) { state.topic = d.topic; show('topics'); return toTabs(); }
    if (d.opensim) { state.sim = d.opensim; show('sims'); return toTabs(); }
    if (d.sim) { state.sim = d.sim; show('sims'); var b = $('#simbox'); if (b) b.scrollIntoView({ behavior: 'smooth', block: 'start' }); return; }
    if (t.classList.contains('oc-flip')) return t.classList.toggle('on');
    if (d.pill) {
      S[d.pill] = isNaN(+d.v) ? d.v : +d.v;
      if (['cmode', 'bmode', 'brmode'].indexOf(d.pill) > -1) return rerender();
      $$('[data-pill="' + d.pill + '"]').forEach(function (x) { x.setAttribute('aria-pressed', String(x.dataset.v === d.v)); }); return SIM[state.sim].update();
    }
  });
  document.addEventListener('input', function (e) { var k = e.target.dataset && e.target.dataset.k; if (!k) return; S[k] = +e.target.value; var s = $('[data-show="' + k + '"]'); if (s) s.textContent = S[k]; SIM[state.sim].update(); });
  document.addEventListener('keydown', function (e) { if ((e.key === 'Enter' || e.key === ' ') && e.target.classList && e.target.classList.contains('oc-flip')) { e.preventDefault(); e.target.classList.toggle('on'); } });
  window.addEventListener('resize', function () { if (state.tab === 'sims') SIM[state.sim].update(); });

  renderStart();
  var h = (location.hash || '').slice(1).split('-');
  if (h[0] === 'topics' && T.some(function (t) { return t.id === h[1]; })) state.topic = h[1];
  if (h[0] === 'sims' && SIMS.some(function (s) { return s.id === h[1]; })) state.sim = h[1];
  show(['start', 'topics', 'formulas', 'sims', 'papers', 'cards', 'exam'].indexOf(h[0]) > -1 ? h[0] : 'start', false);
})();
