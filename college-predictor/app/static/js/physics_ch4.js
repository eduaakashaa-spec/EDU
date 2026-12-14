/* Physics Studio · Chapter 4 · Moving Charges and Magnetism (members).
   Topics, formula sheet, six simulations, past papers, memory cards and exam strategy. Static data; nothing is stored or sent.
   Constants: e = 1.6 × 10⁻¹⁹ C, mₑ = 9.1 × 10⁻³¹ kg, mₚ = 1.67 × 10⁻²⁷ kg, μ₀ = 4π × 10⁻⁷ T m/A. Apostrophes use ’. */
(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  var esc = function (s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); };
  var QE = 1.6e-19, ME = 9.1e-31, MP = 1.67e-27, MA = 6.64e-27, MD = 3.34e-27, MU0 = 4 * Math.PI * 1e-7;
  var SUP = { '-': '⁻', 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹' };
  function sci(x, d) {
    d = d == null ? 2 : d; if (!isFinite(x)) return '∞'; if (x === 0) return '0';
    var a = Math.abs(x), p = Math.floor(Math.log10(a));
    if (p >= -2 && p <= 3) return (+x.toFixed(Math.max(0, d - p))).toString();
    var m = x / Math.pow(10, p); return m.toFixed(d) + ' × 10' + String(p).split('').map(function (c) { return SUP[c]; }).join('');
  }

  /* ------------------------------------------------------------------ topics */
  var T = [
    { id: 'lorentz', icon: '🎯', name: 'Magnetic force on a moving charge',
      idea: 'A charge moving in a magnetic field feels a force at right angles to both its velocity and the field. Because the force is sideways, it can turn the charge but never speed it up: a magnetic force does no work.',
      f: [['F = q v × B, F = q v B sin θ', 'newton (N); θ is the angle between v and B'], ['F = q (E + v × B)', 'Lorentz force when both fields are present'], ['1 tesla = 1 N / (A m) = 10⁴ gauss', 'unit of B'], ['Direction: Fleming’s left-hand rule or the right-hand screw rule', 'for a negative charge, reverse the direction']],
      rules: [['No force if the charge is at rest or moves along the field (θ = 0° or 180°)', 'Maximum force when v ⟂ B.'],
        ['The magnetic force never changes the speed or the kinetic energy', 'It changes only the direction of the velocity. An electric force can do work.'],
        ['For a negative charge, the force is opposite to the positive-charge direction', 'An electron along +x in a field along +y is pushed along −z.']],
      hooks: [['“Sideways force, no work”', 'Speed stays the same, only the direction turns.'], ['“Fingers: v, then B, thumb: F (for positive)”', 'Right-hand rule for v × B; reverse it for an electron.']],
      mist: ['Using the positive-charge direction for an electron.', 'Saying a magnetic field can speed up a charge.'],
      board: 'Force on an electron or proton in a field (direction question, 2023-24); motion in crossed or combined fields.', jee: 'Velocity selector, trajectories in E and B together, force when v and B are given as vectors (cross product).', sim: 'motion' },
    { id: 'circle', icon: '🌀', name: 'Circular and helical motion in a field',
      idea: 'When v is perpendicular to B, the magnetic force is a centripetal force, so the charge moves in a circle. If v has a component along B, that part is unchanged, and the path is a helix.',
      f: [['r = m v / (q B)', 'radius of the circle; r = m v sin θ / (qB) for a helix'], ['T = 2π m / (q B), f = qB / 2π m', 'period and frequency do not depend on speed'], ['ω = q B / m', 'cyclotron frequency'], ['pitch p = v cos θ · T = 2π m v cos θ / (qB)', 'distance along B in one turn'], ['r = √(2 m K) / (q B)', 'in terms of kinetic energy K']],
      rules: [['Faster particle, bigger circle, same period', 'T = 2πm/qB has no v: double the speed and the radius doubles but the time for one turn stays the same.'],
        ['Heavier or less charged particle: bigger radius for the same speed and B', 'r ∝ m/q; so r_α : r_p = 2 at equal speed.'],
        ['Component along B is untouched, component across B goes round', 'Together they give a helix of constant pitch.']],
      hooks: [['“r = mv over qB, T has no v”', 'Radius grows with speed; time for one turn stays fixed.'], ['“Perpendicular: circle. Slanted: helix. Parallel: straight”', 'Three cases by the angle between v and B.']],
      mist: ['Saying the period depends on the speed.', 'Using v instead of v sin θ in the radius, or v instead of v cos θ in the pitch.'],
      board: 'Case study of an electron in a field (2024-25: radius and period when the speed doubles, helical path); pitch of a proton’s helix (2024-25 alternative).', jee: 'Time spent in a field region, angle of deflection, particles of different mass and charge entering the same field.', sim: 'motion' },
    { id: 'selector', icon: '🚀', name: 'Velocity selector and cyclotron (enrichment, beyond CBSE 2025-26)',
      idea: 'Crossed E and B fields let only particles of one speed go straight: the electric and magnetic forces cancel. A cyclotron uses a magnetic field to bend ions in circles and an alternating electric field to boost them every half-turn.',
      f: [['qE = q v B, so v = E / B', 'velocity selector: electric and magnetic forces balance'], ['f = q B / 2π m', 'cyclotron frequency, fixed for a given ion and B'], ['K_max = q² B² R² / 2 m', 'greatest kinetic energy for dee radius R'], ['v_max = q B R / m', 'final speed']],
      rules: [['The selector passes the right speed whatever the charge or mass', 'v = E/B does not contain q or m.'],
        ['The cyclotron works because the period does not depend on speed', 'So the same alternating-voltage frequency stays in step with the ion.'],
        ['Maximum energy depends on q, m, B and the dee radius, but not on the accelerating voltage', 'A higher voltage only means fewer turns.']],
      hooks: [['“E over B is the speed that goes free”', 'v = E/B.'], ['“Cyclotron: same beat for every lap”', 'The period is independent of speed.']],
      mist: ['Thinking a larger accelerating voltage increases the final energy.', 'Using a fixed-frequency cyclotron beyond non-relativistic speeds (v above about 0.1c): the mass rises, T = 2πγm/(qB) grows and the particle falls out of step. Electrons fail at very low energy, protons at tens of MeV.'],
      board: 'Cyclotron principle, working and the frequency formula; velocity selector derivation.', jee: 'Maximum energy and frequency for protons, deuterons and alpha particles, E and B at right angles.', sim: 'cyc' },
    { id: 'biot', icon: '⭕', name: 'Biot–Savart law and the circular loop',
      idea: 'A small piece of wire carrying current produces a small field. The law gives its size and direction, and adding the pieces gives the field of a straight wire or a circular loop.',
      f: [['dB = (μ₀ / 4π) I dl sin θ / r²', 'Biot–Savart law; μ₀ = 4π × 10⁻⁷ T m/A'], ['B = μ₀ I / 2π r', 'long straight wire, distance r'], ['B = μ₀ N I / 2R', 'at the centre of a circular coil of N turns'], ['B = μ₀ N I R² / 2 (R² + x²)^(3/2)', 'on the axis at distance x from the centre'], ['B = μ₀ I θ / 4π R', 'at the centre of an arc of angle θ (radians)']],
      rules: [['Field direction: right-hand thumb rule', 'Straight wire: thumb along the current, fingers curl along B. Loop: fingers along the current, thumb along B.'],
        ['Field at the centre of a loop is B = μ₀NI/2R: bigger for a smaller loop or more turns', 'Two concentric loops with opposite currents cancel at the centre if I/R is equal.'],
        ['Along the axis the field falls as 1/x³ far away', 'It is like a magnetic dipole.']],
      hooks: [['“Straight: 2πr in the bottom. Loop: 2R in the bottom”', 'μ₀I/2πr and μ₀NI/2R.'], ['“Thumb along I, fingers wrap B”', 'Straight wire rule.']],
      mist: ['Using μ₀I/2πr for a loop.', 'Forgetting the turns N for a coil.'],
      board: 'Two concentric loops with the field zero at the centre (2022-23); arcs, semicircles and loop fields in numericals.', jee: 'Fields of arcs, polygons, nested loops and wires bent into shapes, using superposition.', sim: 'biot' },
    { id: 'ampere', icon: '🔁', name: 'Ampère’s law, solenoid and toroid',
      idea: 'Add up B along any closed path and you get μ₀ times the current threading it. For symmetric currents this gives the field directly: a thick wire, a long solenoid, a toroid.',
      f: [['∮ B · dl = μ₀ I_enclosed', 'Ampère’s circuital law'], ['Thick wire, r > a: B = μ₀ I / 2π r', 'outside, like a thin wire'], ['Thick wire, r < a: B = μ₀ I r / 2π a²', 'inside, grows linearly from zero'], ['Solenoid: B = μ₀ n I', 'n turns per metre; uniform inside, almost zero outside'], ['Toroid: B = μ₀ N I / 2π r', 'N turns in total, field only inside the ring']],
      rules: [['Inside a uniformly carrying wire the field rises from zero at the axis to a maximum at the surface, then falls as 1/r', 'This is the question asked in 2022-23, 2023-24 and 2024-25.'],
        ['Field at a/2 inside and a/2 outside the surface is in the ratio 4 : 3 (outside : inside)', 'Outside: 1/(1.5a), inside: (0.5a)/a² = 1/(2a).'],
        ['Solenoid ends have half the central field', 'B_end = μ₀nI/2.']],
      hooks: [['“Inside grows, outside shrinks, the peak is at the skin”', 'B against r for a thick wire.'], ['“n times I times μ-zero”', 'Solenoid field.']],
      mist: ['Using μ₀I/2πr for a point inside the wire.', 'Using the total turns N instead of the turns per metre n in a solenoid.'],
      board: 'Field inside and outside a thick wire (2023-24), ratio of fields at a/2 above and below the surface (2022-23 and 2024-25), solenoid and toroid.', jee: 'Hollow cylinders, non-uniform current density, wires with cavities.', sim: 'amp' },
    { id: 'parallel', icon: '↔️', name: 'Force on a conductor and between parallel wires',
      idea: 'A current is moving charge, so a current-carrying wire in a field feels a force. Two parallel wires each sit in the other’s field: currents in the same direction attract, in opposite directions repel. This defines the ampere.',
      f: [['F = I l × B, F = B I l sin θ', 'force on a straight wire of length l'], ['F / l = μ₀ I₁ I₂ / 2π d', 'force per unit length between parallel wires'], ['1 A: 2 × 10⁻⁷ N/m for 1 m apart', 'definition of the ampere'], ['F = q v × B → I l × B', 'a wire is a stream of moving charges']],
      rules: [['Same direction: attract. Opposite direction: repel', 'The reverse of electric charges, where like charges repel.'],
        ['The force per metre is proportional to the product of the currents and inversely to the separation', 'Double the distance, halve the force.'],
        ['The ampere is defined from this force, then the coulomb from the ampere', '1 A makes 2 × 10⁻⁷ N per metre in two long wires 1 m apart.']],
      hooks: [['“Parallel currents hug, opposite ones push”', 'The opposite of charges.']],
      mist: ['Writing “like currents repel” by analogy with charges.', 'Using the force on the whole wire instead of per unit length.'],
      board: 'Force between two parallel conductors and the definition of the ampere (3 marks in 2022-23 and as an alternative in 2023-24).', jee: 'Wires of finite length, three parallel wires, force on a loop near a straight wire.', sim: 'par' },
    { id: 'torque', icon: '🔄', name: 'Torque on a loop and magnetic moment',
      idea: 'A current loop in a magnetic field feels no net force but a torque that turns it to face the field. The loop acts like a small bar magnet with a magnetic moment m = NIA.',
      f: [['m = N I A', 'magnetic moment, A m²; direction by the right-hand rule'], ['τ = m × B, τ = N I A B sin θ', 'θ is the angle between m (the normal) and B'], ['U = − m · B', 'potential energy: lowest when m is along B'], ['Circulating electron: m = e L / 2 mₑ', 'orbital magnetic moment (links to Chapter 5)']],
      rules: [['Torque is greatest when the plane of the loop is parallel to B (the normal at 90°)', 'It is zero when the loop faces the field.'],
        ['Net force on a loop in a uniform field is zero; only the torque acts', 'In a non-uniform field there is also a net force.'],
        ['Stable equilibrium: m along B. Unstable: m opposite to B', 'U = −mB and +mB.']],
      hooks: [['“Torque turns the loop to face the field”', 'Like a compass needle.']],
      mist: ['Using the angle between the plane and B instead of the normal and B.', 'Forgetting N turns.'],
      board: 'Torque on a rectangular loop and magnetic dipole moment; orbital magnetic moment of an electron.', jee: 'Loops of any shape, rotating charged discs and rings, work done turning a loop.', sim: 'gal' },
    { id: 'galv', icon: '📟', name: 'Moving-coil galvanometer, ammeter and voltmeter',
      idea: 'A coil in a radial field feels a torque proportional to the current; a spring balances it, so the deflection measures the current. Adding a shunt makes an ammeter; adding a high series resistance makes a voltmeter.',
      f: [['N I A B = k φ', 'balance of magnetic and spring torque; φ is the deflection'], ['Current sensitivity: φ / I = N A B / k', 'radians per ampere'], ['Voltage sensitivity: φ / V = N A B / k R', 'R is the coil resistance'], ['Ammeter: S = I_g G / (I − I_g)', 'shunt S in parallel with the galvanometer G'], ['Voltmeter: R = V / I_g − G', 'resistance R in series']],
      rules: [['A radial field makes the torque independent of the coil’s angle', 'So the scale is linear.'],
        ['More turns raise the current sensitivity but need not raise the voltage sensitivity', 'The coil resistance rises with N too (2024-25 Assertion–Reason).'],
        ['An ideal ammeter has zero resistance and an ideal voltmeter infinite resistance', 'The shunt is small; the series resistance is large.']],
      hooks: [['“Ammeter: small shunt. Voltmeter: big series”', 'Shunt in parallel, resistance in series.']],
      mist: ['Putting the shunt in series.', 'Saying voltage sensitivity always rises with the number of turns.'],
      board: 'Principle and working, current and voltage sensitivity (2024-25 Assertion–Reason), conversion to an ammeter or a voltmeter.', jee: 'Conversion numericals, errors from meter resistance, sensitivity changes.', sim: 'gal' }
  ];

  /* ------------------------------------------------------------------ simulations */
  var SIMS = [
    { id: 'motion', icon: '🌀', title: 'Charge in a magnetic field', desc: 'Send an electron, proton or alpha particle into a field. Watch the circle or helix and read the radius, period, pitch and energy.' },
    { id: 'cyc', icon: '🚀', title: 'Velocity selector and cyclotron (enrichment)', desc: 'Find the speed that goes straight in crossed fields, then build a cyclotron and read its frequency and final energy.' },
    { id: 'biot', icon: '⭕', title: 'Fields of wires, loops and solenoids', desc: 'Straight wire, circular loop and solenoid, plus the two-concentric-loops question from the CBSE paper.' },
    { id: 'amp', icon: '🔁', title: 'Field of a thick wire', desc: 'B against distance inside and outside a wire carrying uniform current. Check the 4 : 3 ratio asked in two papers.' },
    { id: 'par', icon: '↔️', title: 'Force between parallel wires', desc: 'Change the currents and the gap. See attract or repel, and the force per metre that defines the ampere.' },
    { id: 'gal', icon: '📟', title: 'Loop torque and galvanometer', desc: 'Torque on a coil, sensitivity when the number of turns changes, and the shunt or series resistance for an ammeter or voltmeter.' }
  ];
  var PART = { e: ['Electron', ME, QE, -1], p: ['Proton', MP, QE, 1], a: ['Alpha particle', MA, 2 * QE, 1] };
  var CYP = { p: ['Proton', MP, QE], d: ['Deuteron', MD, QE], a: ['Alpha particle', MA, 2 * QE] };
  var S = { pm: 'p', mv: 2, mB: 1.5, mth: 30, cymode: 'sel', se: 20, sb: 10, sv: 2000, cyp: 'p', cb: 1, cr: 0.5,
    bsmode: 'wire', bI: 10, br: 5, lN: 1, lI: 2, lR: 5, lx: 0, sn: 1000, sI: 1, rP: 2, rQ: 3, iQ: 9, iP: 6,
    aI: 20, aa: 5, ar: 1.5, pI1: 10, pI2: 10, pd: 5,
    gmode: 'tor', tN: 50, tI: 1, tA: 20, tB: 0.5, tth: 90, gN: 50, gB: 0.2, gA: 10, gk: 5, gIg: 5, gG: 50, gIr: 1, gVr: 10 };
  var state = { tab: 'start', topic: 'lorentz', sim: 'motion' }, raf = 0, phase = 0;

  function pills(name, items, cur, cls) { return items.map(function (x) { return '<button type="button" class="oc-pill ' + (cls || '') + '" data-pill="' + name + '" data-v="' + x[0] + '" aria-pressed="' + (String(x[0]) === String(cur)) + '">' + x[1] + '</button>'; }).join(''); }
  function slider(k, label, min, max, step, unit) { return '<label class="oc-mono" style="font-size:12px;display:flex;gap:10px;align-items:center;margin:6px 0">' + label + '<input type="range" data-k="' + k + '" min="' + min + '" max="' + max + '" step="' + step + '" value="' + S[k] + '" style="flex:1;max-width:320px"><b data-show="' + k + '">' + S[k] + '</b>' + (unit || '') + '</label>'; }
  function canvas(id, h) { return '<canvas id="' + id + '" style="width:100%;height:' + h + 'px;background:#fff;border:1px solid var(--line);border-radius:14px;display:block;touch-action:none"></canvas>'; }
  function ctx2d(id) { var c = $('#' + id); if (!c) return null; var d = window.devicePixelRatio || 1, w = c.clientWidth, h = c.clientHeight; if (c.width !== Math.round(w * d)) { c.width = Math.round(w * d); c.height = Math.round(h * d); } var g = c.getContext('2d'); g.setTransform(d, 0, 0, d, 0, 0); g.clearRect(0, 0, w, h); return { g: g, w: w, h: h, c: c }; }
  function arrow(g, x1, y1, x2, y2, col, wd) { var a = Math.atan2(y2 - y1, x2 - x1), hl = Math.min(10, Math.hypot(x2 - x1, y2 - y1) * 0.4); g.strokeStyle = g.fillStyle = col; g.lineWidth = wd || 2; g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke(); g.beginPath(); g.moveTo(x2, y2); g.lineTo(x2 - hl * Math.cos(a - 0.4), y2 - hl * Math.sin(a - 0.4)); g.lineTo(x2 - hl * Math.cos(a + 0.4), y2 - hl * Math.sin(a + 0.4)); g.closePath(); g.fill(); }
  function axes(g, x0, y0, xw, yh, xl, yl, H) { g.strokeStyle = '#14213d'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(x0, y0 - yh); g.lineTo(x0, y0); g.lineTo(x0 + xw, y0); g.stroke(); g.fillStyle = '#5b6785'; g.font = '11px sans-serif'; g.textAlign = 'center'; g.fillText(xl, x0 + xw / 2, H - 6); g.save(); g.translate(13, y0 - yh / 2); g.rotate(-Math.PI / 2); g.fillText(yl, 0, 0); g.restore(); }
  function rerender() { var b = $('#simbody'); if (b) { b.innerHTML = SIM[state.sim].html(); SIM[state.sim].update(); } }
  var SIM = {};

  /* 1 · charge in a magnetic field */
  SIM.motion = {
    html: function () { return '<div class="oc-ctl"><label>Particle</label>' + pills('pm', [['e', 'Electron'], ['p', 'Proton'], ['a', 'Alpha particle']], S.pm, 'or') + '</div>' + slider('mv', 'speed v (× 10⁵ m/s)', 0.5, 20, 0.5) + slider('mB', 'field B (T)', 0.1, 3, 0.1) + slider('mth', 'angle θ between v and B (°)', 0, 90, 5) + canvas('cv-m', 230) + '<div class="oc-out" id="o-m"></div>'; },
    update: function () {
      var P = PART[S.pm], m = P[1], q = P[2], v = S.mv * 1e5, B = S.mB, th = S.mth * Math.PI / 180, o = $('#o-m'); if (!o) return;
      var r = m * v * Math.sin(th) / (q * B), Tp = 2 * Math.PI * m / (q * B), pitch = Math.abs(Math.cos(th)) < 1e-9 ? 0 : v * Math.cos(th) * Tp, K = 0.5 * m * v * v;
      window.__mot = { r: r, pitch: pitch, sign: P[3], th: S.mth };
      o.innerHTML = '<div class="oc-eq">r = m v sin θ / (qB) = <b>' + sci(r) + ' m</b> · T = 2πm/(qB) = <b>' + sci(Tp) + ' s</b> (f = ' + sci(1 / Tp) + ' Hz) · pitch = v cos θ · T = <b>' + sci(pitch) + ' m</b></div>' +
        '<div class="oc-eq" style="margin-top:6px">Kinetic energy = ½mv² = ' + sci(K) + ' J = ' + sci(K / QE) + ' eV, the same before, during and after: the magnetic force does no work.</div>' +
        '<div class="oc-good">' + (S.mth >= 89 ? 'v ⟂ B: a circle (top view, field out of the page). ' : S.mth <= 1 ? 'v ∥ B: no force, the particle goes straight. ' : 'v is slanted to B: a helix. ') + 'Try doubling the speed: the radius doubles but T stays the same. Try the proton at 2 × 10⁵ m/s, 1.5 T, 30°: pitch about 7.6 mm with m = 1.67 × 10⁻²⁷ kg (the 2024-25 key prints 7.7 mm using 1.7 × 10⁻²⁷ kg; this was the alternative for visually impaired candidates).</div>' +
        '<p class="oc-small">Positive charges circle clockwise and negative ones anticlockwise when B points out of the page. The animation speed is not real: the helix is drawn to scale in side view; the circle is drawn at a fixed size in the top view.</p>';
      if (!raf) loop();
    }
  };
  function loop() {
    var c = $('#cv-m'); if (!c || state.sim !== 'motion' || state.tab !== 'sims') { raf = 0; return; }
    var X = ctx2d('cv-m'), g = X.g, W = X.w, H = X.h, M = window.__mot || { r: 0, pitch: 0, sign: 1, th: 90 }; phase += 0.045;
    g.font = '11px sans-serif'; g.textAlign = 'left';
    if (M.th >= 89) {
      var cx = W / 2, cy = H / 2, R = Math.min(H * 0.34, W * 0.3), a = (M.sign > 0 ? 1 : -1) * phase, k, j;
      g.fillStyle = 'rgba(42,107,224,.35)'; for (k = 0; k < 11; k++) for (j = 0; j < 5; j++) { var px = 30 + k * (W - 60) / 10, py = 24 + j * (H - 48) / 4; g.beginPath(); g.arc(px, py, 3, 0, 7); g.fill(); }
      g.fillStyle = '#5b6785'; g.fillText('B out of the page (dots)', 12, 14);
      g.strokeStyle = '#14213d'; g.lineWidth = 1.5; g.setLineDash([5, 4]); g.beginPath(); g.arc(cx, cy, R, 0, 7); g.stroke(); g.setLineDash([]);
      var x = cx + R * Math.cos(a), y = cy + R * Math.sin(a), tx = -Math.sin(a) * M.sign, ty = Math.cos(a) * M.sign;
      g.fillStyle = M.sign > 0 ? '#e5484d' : '#2a6be0'; g.beginPath(); g.arc(x, y, 7, 0, 7); g.fill();
      arrow(g, x, y, x + tx * 42, y + ty * 42, '#1a8f5a', 2.5); arrow(g, x, y, x + (cx - x) * 0.35, y + (cy - y) * 0.35, '#ff6b0a', 2.5);
      g.fillStyle = '#1a8f5a'; g.fillText('v', x + tx * 46, y + ty * 46); g.fillStyle = '#c2410c'; g.fillText('F', x + (cx - x) * 0.4, y + (cy - y) * 0.4);
    } else {
      var cy2 = H / 2, x0 = 36, wd = W - 72, turns = 3, s = M.pitch > 0 ? wd / (turns * M.pitch) : 1, ys = M.r > 0 ? H * 0.34 / M.r : 1;
      if (M.r > 0 && M.pitch > 0) s = Math.min(s, ys); else if (M.r === 0) s = 1;
      var total = M.pitch > 0 ? turns * M.pitch * s : wd, sc = total > wd ? wd / total : 1; s *= sc; ys = M.r > 0 ? Math.min(H * 0.34, M.r * s) : 0;
      arrow(g, 12, 22, 70, 22, '#2a6be0', 2.5); g.fillStyle = '#2a6be0'; g.fillText('B', 76, 26);
      g.strokeStyle = '#b8c0d4'; g.lineWidth = 1; g.beginPath(); g.moveTo(x0, cy2); g.lineTo(x0 + wd, cy2); g.stroke();
      g.strokeStyle = '#14213d'; g.lineWidth = 2; g.setLineDash([5, 4]); g.beginPath();
      var n = 240, i; for (i = 0; i <= n; i++) { var ph = i / n * turns * 2 * Math.PI, xx = x0 + (M.pitch > 0 ? M.pitch * s * ph / (2 * Math.PI) : wd * i / n), yy = cy2 - ys * Math.sin(ph) * M.sign; if (i) g.lineTo(xx, yy); else g.moveTo(xx, yy); } g.stroke(); g.setLineDash([]);
      var pp = (phase % (turns * 2 * Math.PI)), px2 = x0 + (M.pitch > 0 ? M.pitch * s * pp / (2 * Math.PI) : wd * pp / (turns * 2 * Math.PI)), py2 = cy2 - ys * Math.sin(pp) * M.sign;
      g.fillStyle = M.sign > 0 ? '#e5484d' : '#2a6be0'; g.beginPath(); g.arc(px2, py2, 7, 0, 7); g.fill();
      g.fillStyle = '#5b6785'; g.fillText(M.th <= 1 ? 'straight line: no force when v ∥ B' : 'helix: side view, three turns, to scale', 12, H - 8);
    }
    raf = requestAnimationFrame(loop);
  }

  /* 2 · velocity selector and cyclotron */
  SIM.cyc = {
    html: function () {
      return '<div class="oc-ctl"><label>Device</label>' + pills('cymode', [['sel', 'Velocity selector'], ['cyc', 'Cyclotron']], S.cymode, 'or') + '</div>' +
        (S.cymode === 'sel' ? slider('se', 'electric field E (kV/m)', 1, 100, 1) + slider('sb', 'magnetic field B (mT)', 1, 100, 1) + slider('sv', 'particle speed v (km/s)', 100, 8000, 100) :
          '<div class="oc-ctl"><label>Ion</label>' + pills('cyp', [['p', 'Proton'], ['d', 'Deuteron'], ['a', 'Alpha']], S.cyp, 'or') + '</div>' + slider('cb', 'field B (T)', 0.5, 2, 0.1) + slider('cr', 'dee radius R (m)', 0.2, 1, 0.05)) + canvas('cv-c', 220) + '<div class="oc-out" id="o-c"></div>';
    },
    update: function () {
      var o = $('#o-c'), C = ctx2d('cv-c'); if (!o || !C) return; var g = C.g, W = C.w, H = C.h; g.font = '12px sans-serif'; g.textAlign = 'center';
      if (S.cymode === 'sel') {
        var E = S.se * 1e3, B = S.sb * 1e-3, v = S.sv * 1e3, v0 = E / B, fe = E, fm = v * B, net = fe - fm, dev = Math.max(-1, Math.min(1, (v - v0) / v0)) * 70, x0 = 40, xw = W - 80, cy = H / 2;
        g.fillStyle = '#f6efe0'; g.fillRect(x0 + xw * 0.25, cy - 80, xw * 0.5, 160); g.strokeStyle = '#b8864b'; g.strokeRect(x0 + xw * 0.25, cy - 80, xw * 0.5, 160);
        g.fillStyle = '#5b6785'; g.fillText('E down, B into the page (crosses)', W / 2, cy - 86); for (var k = 0; k < 5; k++) for (var j = 0; j < 3; j++) g.fillText('×', x0 + xw * 0.3 + k * xw * 0.1, cy - 40 + j * 40);
        g.strokeStyle = Math.abs(v - v0) < 1e-6 * v0 ? '#1a8f5a' : '#e5484d'; g.lineWidth = 3; g.beginPath(); g.moveTo(x0, cy); g.lineTo(x0 + xw * 0.25, cy);
        for (var u = 0; u <= 20; u++) { var uu = u / 20; g.lineTo(x0 + xw * (0.25 + 0.5 * uu), cy - dev * uu * uu); } g.lineTo(x0 + xw, cy - dev - dev * 2 * 0.25 * 1.0); g.stroke();
        o.innerHTML = '<div class="oc-eq">Passes straight when qE = qvB, so v = E/B = ' + sci(E) + ' / ' + sci(B) + ' = <b>' + sci(v0) + ' m/s</b> (' + sci(v0 / 1e3) + ' km/s)</div><div class="oc-eq" style="margin-top:6px">Electric force qE and magnetic force qvB per unit charge: ' + sci(fe) + ' and ' + sci(fm) + ' N/C · net = ' + sci(net) + '</div>' +
          (Math.abs(v - v0) < 1e-6 * v0 ? '<div class="oc-good">Exactly balanced: this speed goes straight through, for any charge and mass.</div>' : v > v0 ? '<div class="oc-alert">Too fast: the magnetic force wins, so the particle bends the way the magnetic force points (for a positive charge, upward here).</div>' : '<div class="oc-alert">Too slow: the electric force wins, so the particle bends with E (downward here for a positive charge).</div>') +
          '<p class="oc-small">The path shown is a sketch of the bending, not to scale. Doubling B halves the speed that gets through.</p>';
      } else {
        var P = CYP[S.cyp], m = P[1], q = P[2], Bc = S.cb, R = S.cr, f = q * Bc / (2 * Math.PI * m), K = q * q * Bc * Bc * R * R / (2 * m), vm = q * Bc * R / m, cx = W / 2, cy2 = H / 2, Rp = Math.min(H * 0.42, W * 0.3), N = 60, i;
        g.strokeStyle = '#14213d'; g.lineWidth = 1.5; g.beginPath(); g.arc(cx - 6, cy2, Rp, Math.PI / 2, Math.PI * 1.5); g.stroke(); g.beginPath(); g.arc(cx + 6, cy2, Rp, -Math.PI / 2, Math.PI / 2); g.stroke();
        g.strokeStyle = '#e5484d'; g.lineWidth = 2; g.beginPath(); for (i = 0; i <= 600; i++) { var t = i / 600, rr = Rp * Math.sqrt(t), ang = t * N * Math.PI, xx = cx + rr * Math.cos(ang), yy = cy2 + rr * Math.sin(ang); if (i) g.lineTo(xx, yy); else g.moveTo(xx, yy); } g.stroke();
        g.fillStyle = '#5b6785'; g.fillText('two dees, alternating voltage across the gap', cx, 14);
        o.innerHTML = '<div class="oc-eq">f = qB/2πm = <b>' + sci(f) + ' Hz</b> (' + sci(f / 1e6) + ' MHz) · v<sub>max</sub> = qBR/m = ' + sci(vm) + ' m/s</div><div class="oc-eq" style="margin-top:6px">K<sub>max</sub> = q²B²R²/2m = <b>' + sci(K) + ' J</b> = <b>' + sci(K / QE / 1e6) + ' MeV</b></div>' +
          '<div class="oc-good">The frequency does not depend on the speed, so the same alternating voltage stays in step at every lap. The final energy depends on B and R, not on the accelerating voltage (a larger voltage only means fewer turns). Proton, 1 T, R = 0.5 m: about 15 MHz and 12 MeV.</div><p class="oc-small">The spiral is a sketch: radius grows as the square root of the energy gained.</p>';
      }
    }
  };

  /* 3 · fields of wires, loops and solenoids */
  SIM.biot = {
    html: function () {
      var m = S.bsmode;
      return '<div class="oc-ctl"><label>Source</label>' + pills('bsmode', [['wire', 'Straight wire'], ['loop', 'Circular coil'], ['sol', 'Solenoid'], ['conc', 'Two concentric loops']], m, 'or') + '</div>' +
        (m === 'wire' ? slider('bI', 'current I (A)', 1, 100, 1) + slider('br', 'distance r (cm)', 1, 30, 1) :
          m === 'loop' ? slider('lN', 'turns N', 1, 200, 1) + slider('lI', 'current I (A)', 0.1, 10, 0.1) + slider('lR', 'radius R (cm)', 1, 20, 1) + slider('lx', 'distance x along the axis (cm)', 0, 40, 1) :
            m === 'sol' ? slider('sn', 'turns per metre n', 100, 5000, 100) + slider('sI', 'current I (A)', 0.1, 5, 0.1) :
              slider('rP', 'radius of loop P (cm)', 1, 10, 1) + slider('rQ', 'radius of loop Q (cm)', 1, 10, 1) + slider('iQ', 'current in Q, anticlockwise (A)', 1, 20, 1) + slider('iP', 'current in P, clockwise (A)', 0, 20, 1)) + canvas('cv-b', 230) + '<div class="oc-out" id="o-b"></div>';
    },
    update: function () {
      var o = $('#o-b'), C = ctx2d('cv-b'); if (!o || !C) return; var g = C.g, W = C.w, H = C.h, m = S.bsmode, i; g.font = '12px sans-serif'; g.textAlign = 'center'; g.lineWidth = 2;
      if (m === 'wire') {
        var r = S.br / 100, B = MU0 * S.bI / (2 * Math.PI * r), cx = W * 0.3, cy = H / 2;
        g.fillStyle = '#14213d'; g.beginPath(); g.arc(cx, cy, 8, 0, 7); g.fill(); g.fillStyle = '#fff'; g.fillText('•', cx, cy + 4);
        for (i = 1; i <= 4; i++) { g.strokeStyle = 'rgba(42,107,224,' + (0.9 - i * 0.15) + ')'; g.beginPath(); g.arc(cx, cy, i * 22, 0, 7); g.stroke(); arrow(g, cx + i * 22, cy, cx + i * 22, cy - 10, '#2a6be0', 2); }
        g.fillStyle = '#5b6785'; g.fillText('current out of the page: field lines circle anticlockwise', cx + 110, 16);
        var x0 = W * 0.62, xw = W * 0.34, yh = H - 60, y0 = H - 30; axes(g, x0, y0, xw, yh, 'distance r (1 to 30 cm)', 'B', H); g.strokeStyle = '#2a6be0'; g.beginPath(); for (i = 1; i <= 120; i++) { var rr = i / 4 / 100, bb = MU0 * S.bI / (2 * Math.PI * rr), X = x0 + (i / 4 - 1) / 29 * xw, Y = y0 - Math.min(1, bb / (MU0 * S.bI / (2 * Math.PI * 0.01))) * yh; if (i > 4) g.lineTo(X, Y); else g.moveTo(X, Y); } g.stroke(); g.fillStyle = '#e5484d'; g.beginPath(); g.arc(x0 + (S.br - 1) / 29 * xw, y0 - Math.min(1, B / (MU0 * S.bI / (2 * Math.PI * 0.01))) * yh, 5, 0, 7); g.fill();
        o.innerHTML = '<div class="oc-eq">B = μ₀I / 2πr = 2 × 10⁻⁷ × ' + S.bI + ' / ' + sci(r) + ' = <b>' + sci(B) + ' T</b></div><p class="oc-why">Double the distance and the field halves (B ∝ 1/r). Compare: Earth’s field is about 5 × 10⁻⁵ T.</p>';
      } else if (m === 'loop') {
        var R = S.lR / 100, N = S.lN, I = S.lI, x = S.lx / 100, Bc = MU0 * N * I / (2 * R), Bx = MU0 * N * I * R * R / (2 * Math.pow(R * R + x * x, 1.5)), x1 = 50, y1 = H - 36, xw1 = W - 90, yh1 = H - 60;
        axes(g, x1, y1, xw1, yh1, 'distance x along the axis (0 to 40 cm)', 'B / B centre', H); g.strokeStyle = '#2a6be0'; g.beginPath(); for (i = 0; i <= 160; i++) { var xx = i / 160 * 0.4, bx = Math.pow(R * R / (R * R + xx * xx), 1.5); var X2 = x1 + i / 160 * xw1, Y2 = y1 - bx * yh1 * 0.92; if (i) g.lineTo(X2, Y2); else g.moveTo(X2, Y2); } g.stroke();
        g.fillStyle = '#e5484d'; g.beginPath(); g.arc(x1 + x / 0.4 * xw1, y1 - Math.pow(R * R / (R * R + x * x), 1.5) * yh1 * 0.92, 5.5, 0, 7); g.fill(); g.fillStyle = '#5b6785'; g.fillText('on the axis the field falls as 1/x³ far from the coil', x1 + xw1 / 2, 16);
        o.innerHTML = '<div class="oc-eq">Centre: B = μ₀NI/2R = <b>' + sci(Bc) + ' T</b> · at x = ' + S.lx + ' cm: B = μ₀NIR²/2(R² + x²)<sup>3/2</sup> = <b>' + sci(Bx) + ' T</b></div><p class="oc-why">More turns or a smaller loop strengthens the centre field. Moving along the axis it weakens quickly, to half at about x = 0.77 R.</p>';
      } else if (m === 'sol') {
        var Bs = MU0 * S.sn * S.sI, xs = 60, xe = W - 60, ys = 40, ye = H - 40;
        for (i = 0; i <= 18; i++) { var xc = xs + i * (xe - xs) / 18; g.strokeStyle = '#b8864b'; g.lineWidth = 3; g.beginPath(); g.ellipse(xc, H / 2, 9, (ye - ys) / 2, 0, 0, Math.PI * 2); g.stroke(); }
        for (i = 0; i < 5; i++) arrow(g, xs + 20, ys + 20 + i * (ye - ys - 40) / 4, xe - 20, ys + 20 + i * (ye - ys - 40) / 4, '#2a6be0', 2);
        g.fillStyle = '#5b6785'; g.fillText('uniform inside, almost zero outside', W / 2, 16);
        o.innerHTML = '<div class="oc-eq">Inside a long solenoid B = μ₀nI = 4π × 10⁻⁷ × ' + S.sn + ' × ' + S.sI + ' = <b>' + sci(Bs) + ' T</b> · at an end B = μ₀nI/2 = ' + sci(Bs / 2) + ' T</div><p class="oc-why">n is turns per metre, not the total number of turns. A toroid is a solenoid bent into a ring: B = μ₀NI/2πr inside it and zero outside. An iron core would multiply the field (Chapter 5).</p>';
      } else {
        var rp = S.rP / 100, rq = S.rQ / 100, bq = MU0 * S.iQ / (2 * rq), bp = MU0 * S.iP / (2 * rp), net = bq - bp, bal = Math.abs(net) < 1e-9 * bq,  need = S.iQ * rp / rq, cx3 = W / 2, cy3 = H / 2, sk = Math.min(H * 0.4, W * 0.25) / Math.max(rp, rq);
        g.strokeStyle = '#2a6be0'; g.beginPath(); g.arc(cx3, cy3, rq * sk, 0, 7); g.stroke(); g.strokeStyle = '#e5484d'; g.beginPath(); g.arc(cx3, cy3, rp * sk, 0, 7); g.stroke();
        arrow(g, cx3 + rq * sk, cy3 + 4, cx3 + rq * sk, cy3 - 16, '#2a6be0', 2.5); arrow(g, cx3 - rp * sk, cy3 + 4, cx3 - rp * sk, cy3 - 16, '#e5484d', 2.5);
        g.fillStyle = '#2a6be0'; g.fillText('Q: ' + S.iQ + ' A anticlockwise', cx3 + rq * sk + 70, cy3 - 20); g.fillStyle = '#e5484d'; g.fillText('P: ' + S.iP + ' A clockwise', cx3 - rq * sk - 60, cy3 + 30);
        o.innerHTML = '<div class="oc-eq">B<sub>Q</sub> = μ₀I<sub>Q</sub>/2r<sub>Q</sub> = ' + sci(bq) + ' T (out of the page) · B<sub>P</sub> = μ₀I<sub>P</sub>/2r<sub>P</sub> = ' + sci(bp) + ' T (into the page) · net = <b>' + sci(bal ? 0 : net) + ' T</b></div>' +
          (bal ? '<div class="oc-good">Balanced: the field at the common centre is zero.</div>' : '<div class="oc-alert">Not zero. Zero field needs I<sub>P</sub>/r<sub>P</sub> = I<sub>Q</sub>/r<sub>Q</sub>, so I<sub>P</sub> = ' + sci(need) + ' A, clockwise.</div>') +
          '<p class="oc-why">The CBSE 2022-23 question: radii 2 : 3 and 9 A anticlockwise in the larger loop. Then I<sub>P</sub> = 9 × 2/3 = 6 A clockwise. The smaller loop needs less current because it is closer to the centre.</p>';
      }
    }
  };

  /* 4 · Ampère: thick wire */
  SIM.amp = {
    html: function () { return slider('aI', 'current I (A)', 1, 100, 1) + slider('aa', 'wire radius a (mm)', 1, 20, 1) + slider('ar', 'distance from the axis r (in units of a)', 0.1, 4, 0.1) + canvas('cv-a', 230) + '<div class="oc-out" id="o-a"></div>'; },
    update: function () {
      var o = $('#o-a'), C = ctx2d('cv-a'); if (!o || !C) return; var I = S.aI, a = S.aa * 1e-3, rr = S.ar, g = C.g, W = C.w, H = C.h, x0 = 50, y0 = H - 36, xw = W - 90, yh = H - 60;
      function B(r) { return r <= a ? MU0 * I * r / (2 * Math.PI * a * a) : MU0 * I / (2 * Math.PI * r); }
      var Bs = B(a), r = rr * a;
      axes(g, x0, y0, xw, yh, 'distance r from the axis (0 to 4a)', 'B', H); g.strokeStyle = '#2a6be0'; g.lineWidth = 2.5; g.beginPath(); for (var i = 0; i <= 200; i++) { var rx = i / 200 * 4 * a, X = x0 + i / 200 * xw, Y = y0 - B(rx) / Bs * yh * 0.85; if (i) g.lineTo(X, Y); else g.moveTo(X, Y); } g.stroke();
      g.strokeStyle = '#ff6b0a'; g.setLineDash([4, 4]); g.beginPath(); g.moveTo(x0 + xw / 4, y0); g.lineTo(x0 + xw / 4, y0 - yh * 0.9); g.stroke(); g.setLineDash([]); g.fillStyle = '#c2410c'; g.font = '11px sans-serif'; g.textAlign = 'center'; g.fillText('surface r = a', x0 + xw / 4, y0 + 14); g.fillText('B ∝ r inside', x0 + xw / 8, y0 - yh * 0.5); g.fillText('B ∝ 1/r outside', x0 + xw * 0.62, y0 - yh * 0.3);
      g.fillStyle = '#e5484d'; g.beginPath(); g.arc(x0 + rr / 4 * xw, y0 - B(r) / Bs * yh * 0.85, 5.5, 0, 7); g.fill();
      var bo = B(1.5 * a), bi = B(0.5 * a);
      o.innerHTML = '<div class="oc-eq">At r = ' + sci(rr) + 'a: ' + (r <= a ? 'B = μ₀Ir/2πa² ' : 'B = μ₀I/2πr ') + '= <b>' + sci(B(r)) + ' T</b> · at the surface: B = μ₀I/2πa = ' + sci(Bs) + ' T (the maximum)</div>' +
        '<div class="oc-good">Field at a/2 above the surface (r = 1.5a) = ' + sci(bo) + ' T; at a/2 below (r = 0.5a) = ' + sci(bi) + ' T. Ratio = <b>' + sci(bo / bi, 3) + '</b> = 4 : 3 for any I and a: the answer to 2022-23 Q5 and 2024-25 Q3.</div>' +
        '<p class="oc-why">Ampère’s law with a circle of radius r: inside, only the fraction I r²/a² of the current is enclosed; outside, all of it.</p>';
    }
  };

  /* 5 · parallel wires */
  SIM.par = {
    html: function () { return slider('pI1', 'current I₁ (A)', 1, 20, 1) + slider('pI2', 'current I₂ (A, negative = opposite direction)', -20, 20, 1) + slider('pd', 'separation d (cm)', 1, 20, 1) + canvas('cv-p', 190) + '<div class="oc-out" id="o-p"></div>'; },
    update: function () {
      var o = $('#o-p'), C = ctx2d('cv-p'); if (!o || !C) return; var I1 = S.pI1, I2 = S.pI2, d = S.pd / 100, F = MU0 * I1 * Math.abs(I2) / (2 * Math.PI * d), same = I2 > 0, g = C.g, W = C.w, H = C.h, cx = W / 2, gap = 40 + S.pd * 8, x1 = cx - gap / 2, x2 = cx + gap / 2;
      g.font = '12px sans-serif'; g.textAlign = 'center'; [[x1, I1 > 0, 'I₁'], [x2, I2 > 0, 'I₂']].forEach(function (w) { g.fillStyle = '#b8864b'; g.beginPath(); g.arc(w[0], H / 2, 16, 0, 7); g.fill(); g.fillStyle = '#fff'; g.fillText(w[1] ? '•' : '×', w[0], H / 2 + 4); g.fillStyle = '#14213d'; g.fillText(w[2] + (w[1] ? ' (out)' : ' (in)'), w[0], H / 2 - 28); });
      var len = Math.min(70, 20 + F * 4e4); if (same) { arrow(g, x1 + 20, H / 2 + 40, x1 + 20 + len, H / 2 + 40, '#e5484d', 3); arrow(g, x2 - 20, H / 2 + 40, x2 - 20 - len, H / 2 + 40, '#e5484d', 3); } else { arrow(g, x1 - 20, H / 2 + 40, x1 - 20 - len, H / 2 + 40, '#e5484d', 3); arrow(g, x2 + 20, H / 2 + 40, x2 + 20 + len, H / 2 + 40, '#e5484d', 3); }
      g.fillStyle = '#c2410c'; g.fillText(same ? 'attract' : 'repel', cx, H / 2 + 68);
      o.innerHTML = '<div class="oc-eq">F/l = μ₀I₁I₂ / 2πd = 2 × 10⁻⁷ × ' + I1 + ' × ' + Math.abs(I2) + ' / ' + sci(d) + ' = <b>' + sci(F) + ' N/m</b></div><div class="oc-good">' + (same ? 'Currents in the same direction: the wires attract.' : 'Currents in opposite directions: the wires repel.') + ' Each wire feels the same force from the other (Newton’s third law).</div>' +
        '<p class="oc-why">Definition of the ampere: the steady current that, in two long thin parallel wires 1 m apart in vacuum, makes a force of 2 × 10⁻⁷ N on each metre. Set I₁ = I₂ = 1 A and d = 1 m: F/l = 2 × 10⁻⁷ N/m.</p>';
    }
  };

  /* 6 · loop torque and galvanometer */
  SIM.gal = {
    html: function () {
      var m = S.gmode;
      return '<div class="oc-ctl"><label>Topic</label>' + pills('gmode', [['tor', 'Torque on a coil'], ['sens', 'Galvanometer sensitivity'], ['conv', 'Ammeter and voltmeter']], m, 'or') + '</div>' +
        (m === 'tor' ? slider('tN', 'turns N', 1, 100, 1) + slider('tI', 'current I (A)', 0.1, 5, 0.1) + slider('tA', 'area A (cm²)', 1, 100, 1) + slider('tB', 'field B (T)', 0.1, 2, 0.1) + slider('tth', 'angle θ between the normal and B (°)', 0, 180, 5) + canvas('cv-g', 170) :
          m === 'sens' ? slider('gN', 'turns N', 10, 200, 10) + slider('gB', 'field B (T)', 0.05, 1, 0.05) + slider('gA', 'area A (cm²)', 1, 50, 1) + slider('gk', 'spring constant k (× 10⁻⁸ N m/rad)', 1, 20, 1) :
            slider('gIg', 'full-scale current I<sub>g</sub> (mA)', 0.1, 10, 0.1) + slider('gG', 'galvanometer resistance G (Ω)', 10, 200, 5) + slider('gIr', 'ammeter range I (A)', 0.1, 10, 0.1) + slider('gVr', 'voltmeter range V (V)', 1, 100, 1) + canvas('cv-g', 150)) + '<div class="oc-out" id="o-g"></div>';
    },
    update: function () {
      var o = $('#o-g'); if (!o) return; var m = S.gmode;
      if (m === 'tor') {
        var C = ctx2d('cv-g'); if (!C) return; var g = C.g, W = C.w, H = C.h, th = S.tth * Math.PI / 180, mom = S.tN * S.tI * S.tA * 1e-4, tau = mom * S.tB * Math.sin(th), U = -mom * S.tB * (S.tth === 90 ? 0 : Math.cos(th)), cx = W / 2, cy = H / 2;
        for (var k = 0; k < 4; k++) arrow(g, 30, 30 + k * 36, W - 30, 30 + k * 36, 'rgba(42,107,224,.55)', 1.5); g.fillStyle = '#2a6be0'; g.font = '12px sans-serif'; g.textAlign = 'left'; g.fillText('B', W - 24, 28);
        g.save(); g.translate(cx, cy); g.rotate(-th + Math.PI / 2 * 0); g.strokeStyle = '#b8864b'; g.lineWidth = 6; g.beginPath(); g.moveTo(0, -50); g.lineTo(0, 50); g.stroke(); g.restore();
        arrow(g, cx, cy, cx + 50 * Math.cos(th), cy - 50 * Math.sin(th), '#e5484d', 3); g.fillStyle = '#e5484d'; g.fillText('m (normal)', cx + 54 * Math.cos(th) + (S.tth > 120 ? -70 : 6), cy - 54 * Math.sin(th) - 4);
        o.innerHTML = '<div class="oc-eq">m = NIA = ' + sci(mom) + ' A m² · τ = NIAB sin θ = <b>' + sci(tau) + ' N m</b> · U = −mB cos θ = ' + sci(U) + ' J</div><div class="oc-good">' + (S.tth % 180 === 0 ? 'The normal is along (or against) B: zero torque. θ = 0° is stable equilibrium, θ = 180° unstable.' : S.tth === 90 ? 'Plane of the coil parallel to B: the torque is greatest.' : 'The torque turns the coil until its normal lines up with B.') + '</div><p class="oc-small">The thick bar is the coil seen edge-on; the arrow is its magnetic moment.</p>';
      } else if (m === 'sens') {
        var N = S.gN, B = S.gB, A = S.gA * 1e-4, k = S.gk * 1e-8, R = N * 1.0, Is = N * A * B / k, Vs = Is / R, N2 = 2 * N, Is2 = N2 * A * B / k, Vs2 = Is2 / (N2 * 1.0);
        o.innerHTML = '<div class="oc-scroll"><table class="oc-tbl"><tr><th></th><th>N = ' + N + '</th><th>N = ' + N2 + ' (doubled)</th></tr><tr><td>Coil resistance (1 Ω per turn)</td><td>' + R + ' Ω</td><td>' + N2 + ' Ω</td></tr><tr><td>Current sensitivity NAB/k</td><td>' + sci(Is) + ' rad/A</td><td>' + sci(Is2) + ' rad/A</td></tr><tr><td>Voltage sensitivity NAB/kR</td><td>' + sci(Vs) + ' rad/V</td><td>' + sci(Vs2) + ' rad/V</td></tr></table></div>' +
          '<div class="oc-good">Doubling the turns doubles the current sensitivity, but the coil resistance doubles too, so the voltage sensitivity stays the same: this is the 2024-25 Assertion–Reason (the assertion and the reason are true, and the reason explains it).</div><p class="oc-small">Teaching model: coil resistance taken as proportional to N (1 Ω per turn).</p>';
      } else {
        var C2 = ctx2d('cv-g'); if (!C2) return; var Ig = S.gIg * 1e-3, G = S.gG, Ir = S.gIr, Vr = S.gVr, g2 = C2.g, W2 = C2.w, H2 = C2.h;
        var amOk = Ir > Ig, Sh = amOk ? Ig * G / (Ir - Ig) : NaN, Rs = Vr / Ig - G, vOk = Rs > 0;
        g2.font = '12px sans-serif'; g2.textAlign = 'center'; g2.strokeStyle = '#14213d'; g2.lineWidth = 2;
        function circ(x, y, t) { g2.fillStyle = '#fff'; g2.beginPath(); g2.arc(x, y, 18, 0, 7); g2.fill(); g2.stroke(); g2.fillStyle = '#14213d'; g2.fillText(t, x, y + 4); }
        function box(x, y, t) { g2.fillStyle = '#fff'; g2.fillRect(x - 30, y - 12, 60, 24); g2.strokeRect(x - 30, y - 12, 60, 24); g2.fillStyle = '#14213d'; g2.fillText(t, x, y + 4); }
        var ax = W2 * 0.25, vx = W2 * 0.7; g2.beginPath(); g2.moveTo(ax - 70, 50); g2.lineTo(ax + 70, 50); g2.moveTo(ax - 70, 110); g2.lineTo(ax + 70, 110); g2.moveTo(ax - 40, 50); g2.lineTo(ax - 40, 110); g2.moveTo(ax + 40, 50); g2.lineTo(ax + 40, 110); g2.stroke(); circ(ax - 40, 80, 'G'); box(ax + 40, 80, 'S'); g2.fillText('ammeter: shunt S in parallel', ax, 30);
        g2.beginPath(); g2.moveTo(vx - 70, 80); g2.lineTo(vx + 70, 80); g2.stroke(); circ(vx - 25, 80, 'G'); box(vx + 25, 80, 'R'); g2.fillText('voltmeter: R in series', vx, 30);
        o.innerHTML = '<div class="oc-eq">Ammeter: ' + (amOk ? 'S = I<sub>g</sub>G/(I − I<sub>g</sub>) = ' + sci(Ig) + ' × ' + G + ' / ' + sci(Ir - Ig) + ' = <b>' + sci(Sh) + ' Ω</b> · meter resistance = GS/(G + S) = ' + sci(G * Sh / (G + Sh)) + ' Ω' : 'the range must be larger than I<sub>g</sub>') + '</div><div class="oc-eq" style="margin-top:6px">Voltmeter: ' + (vOk ? 'R = V/I<sub>g</sub> − G = ' + sci(Vr / Ig) + ' − ' + G + ' = <b>' + sci(Rs) + ' Ω</b> · meter resistance = G + R = ' + sci(Vr / Ig) + ' Ω' : 'the range is too small: V must be larger than I<sub>g</sub>G') + '</div><p class="oc-why">The shunt is tiny and the voltmeter resistance is large, so the ammeter disturbs the circuit very little and the voltmeter draws almost no current. Try I<sub>g</sub> = 5 mA, G = 50 Ω, range 1 A: S ≈ 0.25 Ω.</p>';
      }
    }
  };

  /* ------------------------------------------------------------------ past papers and other tabs */
  var KEY = 'Moving Charges & Magnetism';
  var ANA = (function () { try { return JSON.parse($('#oc-ana').textContent); } catch (e) { return null; } })();
  var FMT = { MCQ: 'Multiple choice', AR: 'Assertion–reason', SA: 'Short answer', CASE: 'Case-based', LA: 'Long answer' };

  function renderStart() {
    var ce = ANA && ANA.jee[KEY];
    $('#kpis').innerHTML = [[T.length, 'topics'], [T.reduce(function (a, t) { return a + t.f.length; }, 0), 'formulas'], [SIMS.length, 'simulations'], [ce ? ce.n : '–', 'JEE 2026 questions']].map(function (k) { return '<div class="oc-kpi"><b>' + k[0] + '</b><span>' + k[1] + '</span></div>'; }).join('');
    $('#p-start').innerHTML = '<h2 class="oc-sec">How to study this chapter</h2><p class="oc-lead">Magnetism begins where moving charge begins. Almost every question comes back to one force, F = qv × B, and to the right-hand rules for direction. The chapter was asked in all three recent sample papers, and in 2024-25 it carried 11 marks.</p>' +
      '<ol class="oc-steps"><li><b>The force on a moving charge.</b> Learn F = qvB sin θ and the direction rules. Know that the force does no work.</li>' +
      '<li><b>Circles and helices.</b> Derive r = mv/qB and T = 2πm/qB. Use the charge simulation until “the period does not depend on speed” feels natural.</li>' +
      '<li><b>Fields from currents.</b> Biot–Savart for the wire and the loop, Ampère’s law for the thick wire, solenoid and toroid.</li>' +
      '<li><b>Forces from fields.</b> Parallel wires and the ampere; torque on a loop and the magnetic moment.</li>' +
      '<li><b>Instruments.</b> Cyclotron, velocity selector, moving-coil galvanometer, ammeter and voltmeter.</li></ol>' +
      '<h3 class="oc-sub">Six formulas to know cold</h3><div class="oc-grid oc-g3">' + [['F = qvB sin θ', 'force on a moving charge'], ['r = mv / qB, T = 2πm / qB', 'circular motion'], ['B = μ₀I / 2πr', 'long straight wire'], ['B = μ₀NI / 2R', 'centre of a coil'], ['B = μ₀nI', 'inside a solenoid'], ['F/l = μ₀I₁I₂ / 2πd', 'parallel wires']].map(function (x) { return '<div class="oc-card"><div class="oc-big" style="font-size:20px">' + x[0] + '</div><p>' + esc(x[1]) + '</p></div>'; }).join('') + '</div>' +
      '<div class="oc-two" style="margin-top:16px"><div class="oc-card"><span class="oc-chip ok">CBSE board</span><h3 style="margin-top:8px">Direction, then a number</h3><p>Expect a few one-mark questions on direction and fields, a 3-mark question on the parallel-wire force or the thick-wire field, and sometimes a case study on motion in a field.</p></div>' +
      '<div class="oc-card"><span class="oc-chip vio">JEE Main</span><h3 style="margin-top:8px">Vectors and superposition</h3><p>Write F = q(v × B) with components, add the fields of arcs and wires by superposition, and use r = mv/qB for trajectories.</p></div></div>';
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
      '<h3 class="oc-sub">Constants and units</h3><div class="oc-grid oc-g4">' + [['μ₀', '4π × 10⁻⁷ T m/A'], ['e', '1.6 × 10⁻¹⁹ C'], ['mₑ / mₚ', '9.1 × 10⁻³¹ / 1.67 × 10⁻²⁷ kg'], ['1 T', '1 N/(A m) = 10⁴ gauss']].map(function (c) { return '<div class="oc-card"><b class="oc-mono">' + c[0] + '</b><p>' + c[1] + '</p></div>'; }).join('') + '</div><div class="oc-btns" style="margin-top:14px"><button type="button" class="oc-btn ghost" onclick="window.print()">🖨️ Print this sheet</button></div>';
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
    var ce = ANA.jee[KEY], L = ANA.links, comp = ANA.papers.map(function (p) { return p.marks; });
    var html = '<h2 class="oc-sec">Past papers: where Chapter 4 marks come from</h2><p class="oc-lead">The official CBSE Physics sample papers 2022-23 to 2024-25, read question by question, and all ' + ANA.shifts + ' shifts of JEE Main 2026.</p><div class="oc-grid oc-g4">' +
      '<div class="oc-card"><span class="oc-chip ok">CBSE</span><div class="oc-big" style="margin-top:8px">' + ANA.unit + '</div><p>marks for Units III and IV together (Chapters 4-7); CBSE gives one figure</p></div>' +
      '<div class="oc-card"><span class="oc-chip ok">CBSE sample papers</span><div class="oc-big" style="margin-top:8px">' + Math.min.apply(null, comp) + '–' + Math.max.apply(null, comp) + '</div><p>compulsory marks from Chapter 4 per paper, rising to ' + Math.max.apply(null, comp) + ' in the latest (our planner estimates about ' + ANA.est + ')</p></div>' +
      (ce ? '<div class="oc-card"><span class="oc-chip vio">JEE Main 2026</span><div class="oc-big" style="margin-top:8px">' + ce.n + '</div><p>Moving Charges and Magnetism questions of ' + ANA.phys + ' physics questions, in ' + ce.shifts + ' of ' + ANA.shifts + ' shifts (' + esc(ce.tier) + ')</p></div>' : '') +
      (ce ? '<div class="oc-card"><span class="oc-chip vio">Difficulty</span><div class="oc-big" style="margin-top:8px">' + ce.e + '/' + ce.m + '/' + ce.h + '</div><p>easy / medium / hard in JEE 2026; January ' + ce.jan + ', April ' + ce.apr + '</p></div>' : '') + '</div>';
    html += '<h3 class="oc-sub">📝 Every Chapter 4 question in the CBSE sample papers</h3><div class="oc-scroll"><table class="oc-tbl"><tr><th>Paper</th><th>Q</th><th>Marks</th><th>Type</th><th>What it asked</th></tr>' +
      ANA.papers.map(function (p) { return p.rows.map(function (r) { return '<tr><td><a href="' + p.url + '" target="_blank" rel="noopener">' + esc(p.label) + '</a></td><td>' + esc(r.q) + '</td><td style="text-align:center"><b>' + r.m + '</b></td><td>' + FMT[r.f] + '</td><td>' + esc(r.t) + '</td></tr>'; }).join(''); }).join('') + '</table></div>' +
      '<p class="oc-small" style="margin-top:6px">Marks count the main (compulsory) option; an either-or alternative is described in brackets and, if a whole alternative is on this chapter, listed with its marks but not counted. The orbital magnetic moment of an electron (2023-24 Q8) and magnetic materials belong to Chapter 5, and induced emf to Chapter 6. The 2021-22 paper was Term 2 and the 2025-26 paper continues the 2024-25 scheme, so neither is tagged here.</p>';
    html += '<h3 class="oc-sub">🔁 What keeps coming back</h3><ul class="oc-list">' +
      [['Field of a long thick wire: inside, outside, and the 4 : 3 ratio at a/2', '2022-23 Q5, 2023-24 Q26, 2024-25 Q3.'], ['Force between parallel wires and the definition of the ampere', '2022-23 Q26, 2023-24 Q28 (or).'], ['Motion of a charge in a field: direction, radius, period, helix', '2023-24 Q5, 2024-25 Q19, Q26 and Q29.'], ['Field at the centre of a loop (concentric loops)', '2022-23 Q4.'], ['Galvanometer sensitivity', '2024-25 Q13.']]
        .map(function (x) { return '<li class="oc-rule"><b>' + x[0] + '</b><span class="oc-small">' + esc(x[1]) + '</span></li>'; }).join('') + '</ul>';
    if (ce) {
      var mx = Math.max.apply(null, ce.pp) || 1;
      html += '<h3 class="oc-sub">📊 JEE Main 2026: Moving Charges and Magnetism across the shifts</h3><div style="display:flex;gap:4px;align-items:flex-end;height:90px;padding:8px;background:#fff;border:1px solid var(--line);border-radius:14px">' + ce.pp.map(function (n, i) { return '<div title="' + esc(ANA.shift_names[i] || '') + ': ' + n + '" style="flex:1;background:' + (n ? 'var(--or)' : '#eee8da') + ';height:' + Math.max(4, n / mx * 70) + 'px;border-radius:4px 4px 0 0"></div>'; }).join('') + '</div>' +
        '<p class="oc-small" style="margin-top:6px">Questions per shift.</p><div style="margin-top:6px">' + ce.topics.map(function (t) { return '<span class="oc-tag">' + esc(t) + '</span>'; }).join('') + '</div>';
    }
    html += '<h3 class="oc-sub">🏋️ Practise it</h3><div class="oc-grid oc-g3">' +
      '<a class="oc-card oc-tool" href="' + L.mock + '"><span class="oc-ico or">🧠</span><h3>EduPulse-JEE Mock Test Centre</h3><p>Full JEE Main papers and mocks with a confidence check. Your report shows Moving Charges and Magnetism separately.</p><span class="oc-go">Open mock tests →</span></a>' +
      '<a class="oc-card oc-tool" href="' + L.reinforce + '"><span class="oc-ico">🔁</span><h3>EduPulse Reinforcement</h3><p>Short daily sets from your mentor with a confidence check. Ask your mentor to assign the Physics set on magnetic effects of current.</p><span class="oc-go">Open my reinforcement →</span></a>' +
      '<a class="oc-card oc-tool" href="' + L.pcm + '"><span class="oc-ico">📈</span><h3>Class 12 PCM Analytics</h3><p>Your marks against entrance routes, a chapter priority map and a study plan.</p><span class="oc-go">Open →</span></a>' +
      '<a class="oc-card oc-tool" href="' + L.map + '"><span class="oc-ico">∑</span><h3>JEE Main syllabus map</h3><p>Every chapter ranked by its 2026 questions, with key formulas.</p><span class="oc-go">Open →</span></a>' +
      '<a class="oc-card oc-tool" href="' + L.boards + '"><span class="oc-ico">📅</span><h3>CBSE Class 12 Boards planner</h3><p>Board dates, weightage, a syllabus gap check and a planner.</p><span class="oc-go">Open →</span></a></div><p class="oc-note">Mentors: assign an EduPulse Reinforcement set from the mentor view (JEE, Physics, magnetic effects of current) after a student finishes this chapter.</p>';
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
      ['Radius and period in a field: r = mv/qB and T = 2πm/qB, and the helical case with the pitch.', 'Force between two parallel current-carrying conductors, F/l = μ₀I₁I₂/2πd, and the definition of the ampere.', 'Field on the axis of a circular loop, and at its centre, from the Biot–Savart law.', 'Ampère’s law applied to a long wire (inside and outside). The solenoid is qualitative in the CBSE syllabus; the toroid is enrichment.', 'Torque on a rectangular loop in a uniform field, τ = NIAB sin θ.', 'Moving-coil galvanometer: principle, current sensitivity, and the conversion to an ammeter and a voltmeter.', 'Enrichment (not in the CBSE 2025-26 syllabus): the cyclotron, its frequency and maximum energy.'].map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ol>' +
      '<div class="oc-two" style="margin-top:16px"><div class="oc-card"><span class="oc-chip ok">Board answers</span><ul class="oc-list" style="margin-top:10px">' +
      ['Draw the field, current and force directions, and name the rule you used.', 'For a derivation, state the law, draw the figure, define each symbol, then finish with the boxed result.', 'Write units for every number and convert cm, mm and gauss first.', 'For the ampere definition, give the numbers: 1 A, 1 m apart, 2 × 10⁻⁷ N per metre.', 'For direction in an electron question, reverse the positive-charge result.'].map(function (t) { return '<li>✅ ' + esc(t) + '</li>'; }).join('') + '</ul></div>' +
      '<div class="oc-card"><span class="oc-chip vio">JEE Main</span><ul class="oc-list" style="margin-top:10px">' +
      ['Write the force as q(v × B) with components when vectors are given, and compute the cross product carefully.', 'For an arc, use B = μ₀Iθ/4πR and add the fields of the pieces by superposition.', 'For a charge entering a field region, draw the circle, find the centre and use geometry for the angle and the time.', 'Time in the field is the fraction of T, with T = 2πm/qB independent of speed.', 'For two fields, check the direction before adding: they can cancel.'].map(function (t) { return '<li>⚡ ' + esc(t) + '</li>'; }).join('') + '</ul></div></div>' +
      '<h3 class="oc-sub">A two-week plan for this chapter</h3><div class="oc-grid oc-g2">' + [['Week 1', 'Topics 1 to 4: the force, circles and helices, selector and cyclotron, Biot–Savart. Charge, cyclotron and field labs. Derive r and T twice. Ten numericals.'], ['Week 2', 'Topics 5 to 8: Ampère’s law, parallel wires, torque, galvanometer. Thick-wire, parallel-wire and galvanometer labs. Derive the force between wires, then do the past-paper questions.']].map(function (w) { return '<div class="oc-card"><span class="oc-chip or">' + w[0] + '</span><p style="margin-top:8px;color:var(--ink)">' + esc(w[1]) + '</p></div>'; }).join('') + '</div>';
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
      if (['cymode', 'bsmode', 'gmode', 'cyp'].indexOf(d.pill) > -1) return rerender();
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
