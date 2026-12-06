/* Physics Studio · Chapter 2 · Electrostatic Potential and Capacitance (members).
   Topics, formula sheet, six simulations, past papers, memory cards and exam strategy. Static data; nothing is stored or sent.
   Constants: k = 9 × 10⁹ N m² C⁻², ε₀ = 8.85 × 10⁻¹² C² N⁻¹ m⁻², e = 1.6 × 10⁻¹⁹ C. Apostrophes use the typographic ’. */
(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  var esc = function (s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); };
  var K = 9e9, E0 = 8.85e-12;
  var SUP = { '-': '⁻', 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹' };
  function sci(x, d) {
    d = d == null ? 2 : d; if (!isFinite(x)) return '∞'; if (x === 0) return '0';
    var a = Math.abs(x), p = Math.floor(Math.log10(a));
    if (p >= -2 && p <= 3) return (+x.toFixed(Math.max(0, d - p))).toString();
    var m = x / Math.pow(10, p); return m.toFixed(d) + ' × 10' + String(p).split('').map(function (c) { return SUP[c]; }).join('');
  }

  /* ------------------------------------------------------------------ topics */
  var T = [
    { id: 'potential', icon: '⛰️', name: 'Electrostatic potential and potential difference',
      idea: 'Potential is the work an external agent does, per unit positive charge, to bring a charge slowly from far away to a point. It is a scalar “height” for charges, and the field always points downhill.',
      f: [['V = W / q₀', 'work per unit charge from infinity; 1 volt = 1 J/C'], ['V_B − V_A = W_AB / q₀', 'potential difference; independent of the path'], ['W = q ΔV', 'work to move a charge q through a potential difference ΔV'], ['E = −dV/dr', 'field is the downhill slope of V; uniform field: E = V/d'], ['1 eV = 1.6 × 10⁻¹⁹ J', 'energy gained by an electron across 1 volt']],
      rules: [['The field points from high potential to low potential', 'A positive charge moves that way by itself; an electron moves the opposite way.'],
        ['Potential is a scalar: add it with signs, not as arrows', 'The sign of each charge matters, so potentials of + and − charges can cancel.'],
        ['Zero potential does not mean zero field', 'At the midpoint of +q and −q, V = 0 but E ≠ 0. At the midpoint of two equal like charges, E = 0 but V ≠ 0.'],
        ['The work between two points does not depend on the path', 'The electrostatic force is conservative.']],
      hooks: [['“Potential adds like money, field adds like arrows”', 'V: add with signs. E: add as vectors.'], ['“Positive charges roll downhill; electrons climb”', 'High V to low V for + charges; the reverse for electrons.']],
      mist: ['Adding potentials as vectors.', 'Mixing up potential (volts) and potential energy (joules).', 'Getting the sign wrong in W = qΔV for a negative charge.'],
      board: 'Definition and unit, relation between field and potential, work done in moving a charge, simple numericals with W = qΔV.', jee: 'Potential and field at special points, work and kinetic energy (energy conservation), graphs of V against distance.', sim: 'pot' },
    { id: 'point', icon: '🎯', name: 'Potential due to a point charge and a system',
      idea: 'A point charge has potential kq/r, which falls as 1/r (more slowly than its field, 1/r²). For several charges, just add the individual potentials with their signs.',
      f: [['V = kq / r', 'point charge; sign follows the sign of q'], ['V = Σ kqᵢ / rᵢ', 'for a system of charges (algebraic sum)'], ['V_inside = V_surface = kq/R', 'conducting shell or sphere: constant inside'], ['W = q₀ V', 'work to bring q₀ from infinity to a point at potential V']],
      rules: [['V falls as 1/r, E falls as 1/r²', 'So far from a charge, the potential changes more slowly than the field.'],
        ['Inside a charged shell the potential is constant, not zero', 'It equals the surface value kq/R, even though the field is zero.'],
        ['Take V = 0 at infinity unless told otherwise', 'Only differences in V matter physically.']],
      hooks: [['“V is 1/r, E is 1/r²”', 'Potential is the gentler curve.']],
      mist: ['Using r² in the formula for V.', 'Writing V = 0 inside a charged shell.'],
      board: 'Potential at a point due to one or more charges, work done in moving a charge between two points.', jee: 'Potential at the centre of a ring or inside a shell, connected spheres (equal potential), energy changes.', sim: 'pot' },
    { id: 'dipolepot', icon: '🧷', name: 'Potential due to an electric dipole',
      idea: 'Far from a dipole, the potential depends on the angle: strongest on the axis, zero on the whole equatorial plane. It falls as 1/r², faster than a single charge.',
      f: [['V = k p cos θ / r²', 'for r ≫ a; θ measured from the dipole moment p'], ['V_axis = ± kp / r²', '+ on the side of +q, − on the side of −q'], ['V_equatorial = 0', 'for every point on the perpendicular bisector']],
      rules: [['The equatorial plane is at zero potential', 'No work is done moving a charge along it. But the field there is not zero.'],
        ['Potential: 1/r². Field: 1/r³', 'Each is one power of r faster than for a point charge.']],
      hooks: [['“The equator is sea level: V = 0 all along it”', 'On the perpendicular bisector the + and − contributions cancel exactly.']],
      mist: ['Saying the field on the equatorial line is zero because V is zero there.'],
      board: 'Potential on the axis and the equatorial line of a dipole: a one-mark question in 2022-23.', jee: 'Work done carrying a charge around a dipole, combined with torque and field results from Chapter 1.', sim: 'equi' },
    { id: 'equi', icon: '🗺️', name: 'Equipotential surfaces',
      idea: 'An equipotential surface joins points of equal potential, like a contour line on a map. The field is always at right angles to it and points towards lower potential.',
      f: [['W = 0 along an equipotential', 'no work to move a charge between two points on it'], ['E ⟂ surface', 'field lines cut equipotentials at 90°'], ['E = ΔV / Δx', 'closer surfaces (for equal ΔV) mean a stronger field']],
      rules: [['Two equipotential surfaces never intersect', 'Otherwise one point would have two potentials.'],
        ['Point charge: concentric spheres. Uniform field: parallel planes', 'For a dipole they are curved, with the V = 0 plane flat in the middle.'],
        ['The surface of a conductor is an equipotential', 'So the field at its surface is perpendicular to it.']],
      hooks: [['“Contours cross field lines at right angles, field points downhill”', 'Same as a hill map: water runs across the contours.'], ['“Close contours, strong field”', 'Equal steps in V packed close together means a large E.']],
      mist: ['Drawing equipotentials that cross.', 'Drawing the field along the surface instead of across it.'],
      board: 'Draw equipotential surfaces for a point charge, a dipole and two like charges; state the properties. Asked in 2022-23 and 2023-24.', jee: 'Reading the field from a set of equipotentials; direction of force at a point.', sim: 'equi' },
    { id: 'energy', icon: '⚙️', name: 'Potential energy of charges',
      idea: 'Bringing charges together stores energy. For a system, add up the energy of every pair once. A charge in an external field has energy qV, and a dipole in a field has −pE cos θ.',
      f: [['U = k q₁q₂ / r', 'two point charges'], ['U = Σ over pairs of kqᵢqⱼ / rᵢⱼ', 'system of charges: count each pair once'], ['U = qV', 'charge in an external potential'], ['U = −pE cos θ', 'dipole in a uniform field'], ['W = pE (cos θ₁ − cos θ₂)', 'work to turn a dipole from θ₁ to θ₂']],
      rules: [['Count each pair once', 'Three charges make 3 pairs, four make 6: N(N−1)/2.'],
        ['Like charges: U is positive; unlike: negative', 'Positive U means you must do work to assemble them; negative means they are bound.'],
        ['Only differences in energy matter', 'The zero of U is a choice; the kinetic energy and the work done are not.']],
      hooks: [['“N charges, N(N−1)/2 pairs: each pair once”', 'A triangle has three pairs, not six.']],
      mist: ['Counting each pair twice.', 'Dropping the signs of the charges.'],
      board: 'Potential energy of a system of charges (2022-23 asked when it is zero), work done around a path (2023-24), dipole in a field.', jee: 'Assembling charges, speeds of released charges from energy conservation, minimum distance of approach.', sim: 'energy' },
    { id: 'conductor', icon: '🛡️', name: 'Conductors and electrostatic shielding',
      idea: 'In equilibrium, free charges in a conductor settle so that the field inside is zero. The whole conductor is at one potential, the charge sits on the outer surface, and a hollow conductor shields its cavity.',
      f: [['E_inside = 0', 'in the material of a conductor in equilibrium'], ['E_surface = σ / ε₀', 'just outside; perpendicular to the surface'], ['V = constant', 'throughout the conductor, inside and on the surface']],
      rules: [['The potential inside a conductor is constant, not zero', 'It equals the surface value.'],
        ['Excess charge sits only on the outer surface', 'Charge density is highest at sharp points, which is why lightning rods work (corona discharge).'],
        ['A cavity inside a conductor is shielded from outside fields', 'If a charge sits inside the cavity, it does produce a field there.'],
        ['Just outside a conductor the field is σ/ε₀, not σ/2ε₀', 'An infinite sheet gives σ/2ε₀ on each side; a conductor’s surface charge plus the rest of the conductor give σ/ε₀.']],
      hooks: [['“Inside a conductor: no field, one potential, no charge”', 'Three facts, all from equilibrium.']],
      mist: ['Saying the potential inside a conductor is zero.', 'Writing σ/2ε₀ just outside a conductor.'],
      board: 'Properties of a conductor in equilibrium and electrostatic shielding: short answers.', jee: 'Charge distribution on connected or nested shells, cavities, induced charges.', sim: 'pot' },
    { id: 'dielectric', icon: '🧪', name: 'Dielectrics and polarisation',
      idea: 'An insulator in a field does not conduct, but its molecules become small dipoles (or line up if they already are dipoles). The induced surface charges weaken the field inside by a factor K.',
      f: [['E = E₀ / K', 'field inside a dielectric'], ['ε = K ε₀', 'permittivity; K is the dielectric constant (≥ 1)'], ['C = K C₀', 'capacitance rises by K when the gap is filled'], ['K → ∞ for a conductor', 'the field inside a conductor is zero']],
      rules: [['A dielectric reduces the field but does not cancel it', 'A conductor reduces it to zero.'],
        ['Polar molecules have a permanent dipole moment (water); non-polar do not (oxygen)', 'In a field both end up with a dipole moment along the field.'],
        ['The charges in a dielectric are bound, not free', 'They shift slightly; they cannot flow.']],
      hooks: [['“Dielectric divides by K; conductor kills the field”', 'E₀/K against zero.']],
      mist: ['Saying free charges flow in a dielectric.', 'Using K < 1.'],
      board: 'Define a dielectric and polarisation; why capacitance rises when a dielectric is inserted.', jee: 'Partly filled capacitors, dielectrics and field in each region.', sim: 'cap' },
    { id: 'capacitor', icon: '🔋', name: 'Capacitors and capacitance',
      idea: 'A capacitor stores charge. Its capacitance depends only on its shape and what is between the plates: C = Q/V. Plate area helps, gap hurts, a dielectric helps a lot.',
      f: [['C = Q / V', 'farad (F); 1 F = 1 C/V'], ['C = ε₀ A / d', 'parallel plates in air'], ['C = K ε₀ A / d', 'gap completely filled with a dielectric'], ['C = ε₀ A / (d − t + t/K)', 'dielectric slab of thickness t'], ['C = ε₀ A / (d − t)', 'metal slab of thickness t'], ['C = 4πε₀ R', 'isolated conducting sphere (enrichment, beyond the core CBSE syllabus)'], ['Series: 1/C = 1/C₁ + 1/C₂ + …', 'same charge on each'], ['Parallel: C = C₁ + C₂ + …', 'same voltage across each']],
      rules: [['Series: same charge, the voltage splits (smaller C gets more V)', 'Equivalent C is smaller than the smallest.'],
        ['Parallel: same voltage, the charge splits in proportion to C', 'Equivalent C is the sum.'],
        ['Capacitors combine opposite to resistors', 'Parallel adds for capacitors; series adds for resistors.'],
        ['A metal slab raises C more than any dielectric', 'It acts like K → ∞, leaving only the gap d − t.']],
      hooks: [['“Capacitors are the mirror image of resistors”', 'Parallel adds; series is the reciprocal sum.'], ['“Series shares the charge, parallel shares the voltage”', 'Say it before you write the network equations.']],
      mist: ['Using the resistor rules for capacitors.', 'Forgetting the t/K term for a slab.', 'Not converting µF to F or mm to m.'],
      board: 'The 5-mark derivation of the parallel-plate capacitance (with and without a slab), equivalent capacitance of a network with charges at a given voltage. The 5-mark derivation was asked in 2023-24; see the Papers tab for the other years.', jee: 'Mixed networks, shorted capacitors, half-filled capacitors, plates pulled apart, steady state in circuits.', sim: 'cap' },
    { id: 'stored', icon: '⚡', name: 'Energy stored in a capacitor',
      idea: 'Charging a capacitor stores energy in the field between its plates. What happens when you insert a dielectric depends on whether the battery stays connected.',
      f: [['U = ½ C V² = Q² / 2C = ½ Q V', 'energy stored'], ['u = ½ ε₀ E²', 'energy density in the field (per unit volume)'], ['V = (C₁V₁ + C₂V₂) / (C₁ + C₂)', 'common potential when two capacitors are joined'], ['ΔU = C₁C₂(V₁ − V₂)² / 2(C₁ + C₂)', 'energy lost when they are joined']],
      rules: [['Battery on: V stays fixed, Q grows by K, U grows by K', 'The battery supplies the extra charge.'],
        ['Battery off: Q stays fixed, V falls to V/K, U falls to U/K', 'The energy is pulled into the dielectric.'],
        ['Joining two capacitors conserves charge but loses energy', 'The lost energy goes into heat and radiation in the connecting wire.'],
        ['A charged C₁ joined to an uncharged C₂: U_before : U_after = (C₁ + C₂) : C₁', 'This was an optional question in 2023-24.']],
      hooks: [['“Battery on: V stays, Q grows. Battery off: Q stays, V falls”', 'The one sentence that settles every dielectric-insertion question.']],
      mist: ['Keeping V constant after the battery is disconnected.', 'Saying energy is conserved when two capacitors share charge.'],
      board: 'Energy stored, effect of inserting a dielectric with the battery connected (2022-23), energy ratio when capacitors are joined (2023-24).', jee: 'Work done pulling a slab out, energy lost on sharing, force between plates.', sim: 'share' }
  ];

  /* ------------------------------------------------------------------ simulations */
  var SIMS = [
    { id: 'pot', icon: '⛰️', title: 'Potential of two charges', desc: 'Slide a probe between two charges: potential is added with signs, field as arrows. Find a point where V = 0 but E ≠ 0.' },
    { id: 'equi', icon: '🗺️', title: 'Equipotential map', desc: 'Contour lines of potential for a charge, a dipole, two like charges and a uniform field. The field crosses them at right angles.' },
    { id: 'energy', icon: '⚙️', title: 'Energy of a charge system', desc: 'Add up the pair energies for three charges. Find the charge that makes the total zero.' },
    { id: 'cap', icon: '🔋', title: 'Capacitor lab', desc: 'Parallel plates with a dielectric or metal slab, battery connected or not. Compare C, Q, V and U before and after.' },
    { id: 'comb', icon: '🔗', title: 'Series and parallel networks', desc: 'Three capacitors in series, parallel or mixed on a supply. See the charge and voltage on each.' },
    { id: 'share', icon: '🔀', title: 'Charge sharing', desc: 'Join two capacitors and see the common voltage, and the energy that disappears.' }
  ];
  var S = { q1: 2, q2: -2, px: 10, preset: 'dipole', e_vec: 1, en_mode: 'line', en_q1: 2, en_q2: -3, en_q3: 4, en_a: 10, en_R: 0.25, en_q: 2, en_d: 5,
    cA: 60, cd: 3, cK: 6, ct: 1, cB: 'on', cV: 100, mode: 'series', c1: 2, c2: 3, c3: 6, V: 300, s1: 4, s2: 2, sV1: 100, sV2: 0 };
  var state = { tab: 'start', topic: 'potential', sim: 'pot' };
  var charges = [[0.35, 0.5, 1], [0.65, 0.5, -1]], probe = null, drag = -1;
  var PRESETS = { single: [[0.5, 0.5, 1]], dipole: [[0.35, 0.5, 1], [0.65, 0.5, -1]], like: [[0.35, 0.5, 1], [0.65, 0.5, 1]], plates: [] };

  function pills(name, items, cur, cls) { return items.map(function (x) { return '<button type="button" class="oc-pill ' + (cls || '') + '" data-pill="' + name + '" data-v="' + x[0] + '" aria-pressed="' + (String(x[0]) === String(cur)) + '">' + x[1] + '</button>'; }).join(''); }
  function slider(k, label, min, max, step, unit) { return '<label class="oc-mono" style="font-size:12px;display:flex;gap:10px;align-items:center;margin:6px 0">' + label + '<input type="range" data-k="' + k + '" min="' + min + '" max="' + max + '" step="' + step + '" value="' + S[k] + '" style="flex:1;max-width:320px"><b data-show="' + k + '">' + S[k] + '</b>' + (unit || '') + '</label>'; }
  function canvas(id, h) { return '<canvas id="' + id + '" style="width:100%;height:' + h + 'px;background:#fff;border:1px solid var(--line);border-radius:14px;display:block;touch-action:none"></canvas>'; }
  function ctx2d(id) { var c = $('#' + id); if (!c) return null; var d = window.devicePixelRatio || 1, w = c.clientWidth, h = c.clientHeight; if (c.width !== Math.round(w * d)) { c.width = Math.round(w * d); c.height = Math.round(h * d); } var g = c.getContext('2d'); g.setTransform(d, 0, 0, d, 0, 0); g.clearRect(0, 0, w, h); return { g: g, w: w, h: h, c: c }; }
  function arrow(g, x1, y1, x2, y2, col, wd) { var a = Math.atan2(y2 - y1, x2 - x1), hl = Math.min(10, Math.hypot(x2 - x1, y2 - y1) * 0.4); g.strokeStyle = g.fillStyle = col; g.lineWidth = wd || 2; g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke(); g.beginPath(); g.moveTo(x2, y2); g.lineTo(x2 - hl * Math.cos(a - 0.4), y2 - hl * Math.sin(a - 0.4)); g.lineTo(x2 - hl * Math.cos(a + 0.4), y2 - hl * Math.sin(a + 0.4)); g.closePath(); g.fill(); }
  function dot(g, x, y, q, r) { g.beginPath(); g.arc(x, y, r || 12, 0, 7); g.fillStyle = q > 0 ? '#e5484d' : '#2a6be0'; g.fill(); g.fillStyle = '#fff'; g.font = '700 14px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(q > 0 ? '+' : '−', x, y + 1); }
  function rerender() { var b = $('#simbody'); if (b) { b.innerHTML = SIM[state.sim].html(); SIM[state.sim].update(); } }
  var SIM = {};

  /* 1 · potential of two charges on a line */
  SIM.pot = {
    html: function () { return '<div class="oc-ctl"><label>Try</label>' + pills('pot_pre', [['opp', 'Equal and opposite, midpoint'], ['like', 'Equal and alike, midpoint'], ['unequal', 'Unequal (+4, −1)']], '') + '</div>' +
      slider('q1', 'q₁ at 0 cm (µC)', -5, 5, 1) + slider('q2', 'q₂ at 20 cm (µC)', -5, 5, 1) + slider('px', 'probe position x (cm)', 1, 19, 1) + canvas('cv-p', 220) + '<div class="oc-out" id="o-p"></div>'; },
    update: function () {
      var C = ctx2d('cv-p'), o = $('#o-p'); if (!C) return; var g = C.g, W = C.w, H = C.h, X0 = 40, XW = W - 80, d = 0.2, q1 = S.q1 * 1e-6, q2 = S.q2 * 1e-6;
      function V(x) { var a = Math.abs(x), b = Math.abs(d - x); return K * q1 / Math.max(a, 1e-3) + K * q2 / Math.max(b, 1e-3); }
      var xs = function (x) { return X0 + (x + 0.1) / 0.4 * XW; }, yc = H / 2 - 10, cap = 1.2e6, sy = (H / 2 - 30) / cap;
      g.strokeStyle = '#c9d5f2'; g.lineWidth = 1; g.beginPath(); g.moveTo(X0, yc); g.lineTo(X0 + XW, yc); g.stroke();
      g.fillStyle = '#5b6785'; g.font = '11px sans-serif'; g.textAlign = 'center'; g.fillText('V = 0', X0 - 20, yc + 4);
      g.strokeStyle = '#2a6be0'; g.lineWidth = 2.5; g.beginPath(); var first = true;
      for (var i = 0; i <= 400; i++) { var x = -0.1 + 0.4 * i / 400; if (Math.abs(x) < 0.004 || Math.abs(x - d) < 0.004) { first = true; continue; } var v = Math.max(-cap, Math.min(cap, V(x))); var px = xs(x), py = yc - v * sy; if (first) { g.moveTo(px, py); first = false; } else g.lineTo(px, py); }
      g.stroke();
      if (S.q1) dot(g, xs(0), yc, S.q1, 11); if (S.q2) dot(g, xs(d), yc, S.q2, 11);
      var xp = S.px / 100, v = V(xp);
      var Ex = K * q1 / (xp * xp) - K * q2 / ((d - xp) * (d - xp));
      g.fillStyle = '#ff6b0a'; g.beginPath(); g.arc(xs(xp), yc - Math.max(-cap, Math.min(cap, v)) * sy, 6, 0, 7); g.fill(); g.strokeStyle = '#ff6b0a'; g.setLineDash([3, 3]); g.beginPath(); g.moveTo(xs(xp), yc); g.lineTo(xs(xp), yc - Math.max(-cap, Math.min(cap, v)) * sy); g.stroke(); g.setLineDash([]);
      g.fillStyle = '#5b6785'; g.fillText('0', xs(0), H - 8); g.fillText('20 cm', xs(d), H - 8); g.fillText('x = ' + S.px + ' cm', xs(xp), H - 22);
      var zero = Math.abs(v) < 1, eZero = Math.abs(Ex) < 1;
      o.innerHTML = '<div class="oc-eq">V = kq₁/x + kq₂/(20−x) = <b>' + sci(v) + ' V</b> · E<sub>x</sub> = <b>' + sci(Ex) + ' N/C</b> (positive = towards q₂)</div>' +
        (zero && !eZero ? '<div class="oc-good">V = 0 but E ≠ 0: zero potential does not mean zero field.</div>' : '') + (eZero && !zero ? '<div class="oc-good">E = 0 but V ≠ 0: zero field does not mean zero potential.</div>' : '') +
        '<p class="oc-why">Potential is added as numbers, with signs. The field is added as arrows. Work done by the field when a 1 µC test charge goes from here to infinity: W = q₀V = ' + sci(1e-6 * v) + ' J.</p><p class="oc-small">The curve cuts off near the charges, where V → ±∞.</p>';
    }
  };

  /* 2 · equipotential map */
  SIM.equi = {
    html: function () { return '<div class="oc-ctl"><label>Charges</label>' + pills('preset', [['single', 'One charge'], ['dipole', 'Dipole'], ['like', 'Two like'], ['plates', 'Uniform field (plates)']], S.preset) + '</div><div class="oc-ctl"><label>Show</label>' + pills('e_vec', [['1', 'Field arrows'], ['0', 'Contours only']], S.e_vec, 'or') + '</div>' + canvas('cv-e', 400) + '<div class="oc-out" id="o-e"></div>'; },
    update: function () {
      var C = ctx2d('cv-e'), o = $('#o-e'); if (!C) return; var g = C.g, W = C.w, H = C.h, plates = S.preset === 'plates';
      var P = charges.map(function (c) { return { x: c[0] * W, y: c[1] * H, q: c[2] }; });
      function V(x, y) { if (plates) return (H / 2 - y) * 1; var v = 0; P.forEach(function (p) { v += p.q / Math.max(Math.hypot(x - p.x, y - p.y), 6); }); return v; }
      function E(x, y) { if (plates) return [0, 1]; var ex = 0, ey = 0; P.forEach(function (p) { var dx = x - p.x, dy = y - p.y, r2 = dx * dx + dy * dy + 36, r3 = r2 * Math.sqrt(r2); ex += p.q * dx / r3; ey += p.q * dy / r3; }); return [ex, ey]; }
      var step = plates ? 30 : 0.0028, cell = 3, lv = {};
      for (var y = 0; y < H; y += cell) for (var x = 0; x < W; x += cell) lv[x + ',' + y] = Math.floor(V(x, y) / step);
      for (y = 0; y < H - cell; y += cell) for (x = 0; x < W - cell; x += cell) {
        var a = lv[x + ',' + y], r = lv[(x + cell) + ',' + y], b = lv[x + ',' + (y + cell)];
        if ((a !== r || a !== b) && Math.abs(a) < 40) { var col = a > 0 ? 'rgba(229,72,77,.8)' : a < 0 ? 'rgba(42,107,224,.8)' : 'rgba(90,100,130,.9)'; g.fillStyle = col; g.fillRect(x, y, cell - 1, cell - 1); }
      }
      if (plates) { g.fillStyle = '#e5484d'; g.fillRect(0, 0, W, 6); g.fillStyle = '#2a6be0'; g.fillRect(0, H - 6, W, 6); }
      if (S.e_vec === '1' || S.e_vec === 1) {
        for (y = 40; y < H - 20; y += 60) for (x = 40; x < W - 20; x += 80) {
          var e = E(x, y), m = Math.hypot(e[0], e[1]); if (!m || P.some(function (p) { return Math.hypot(x - p.x, y - p.y) < 26; })) continue;
          var L = plates ? 28 : Math.min(30, 8 + 300 * m); arrow(g, x, y, x + L * e[0] / m, y + L * e[1] / m, '#ff6b0a', 1.8);
        }
      }
      if (!plates) P.forEach(function (p) { dot(g, p.x, p.y, p.q, 12); });
      var txt = '<p class="oc-why">Each line joins points of equal potential (red: positive, blue: negative, grey: zero). Orange arrows show the field: always <b>across</b> the contours, pointing towards lower V, and strongest where contours crowd together.</p>';
      if (probe) { var px = probe[0] * W, py = probe[1] * H, v = V(px, py); g.fillStyle = '#14213d'; g.beginPath(); g.arc(px, py, 5, 0, 7); g.fill();
        var Vs = plates ? v * 1 : v * 9e6; if (Math.abs(Vs) < 1e-3) Vs = 0; txt = '<div class="oc-eq">Probe: V ≈ <b>' + sci(Vs) + ' V</b>' + (plates ? ' (1 V per mm; top plate +)' : ' (taking 1 px = 1 mm, 1 charge unit = 1 µC)') + '</div>' + txt; }
      if (o) o.innerHTML = txt + (plates ? '<p class="oc-small">Between parallel plates the equipotentials are equally spaced flat planes: the field is uniform.</p>' : '<p class="oc-small">Drag a charge to move it. Tap empty space to read V at a point.</p>');
    }
  };

  /* 3 · energy of a charge system */
  SIM.energy = {
    html: function () { return '<div class="oc-ctl"><label>Arrangement</label>' + pills('en_mode', [['line', 'Line: −q, Q, −q (CBSE 2022-23)'], ['tri', 'Triangle of three charges']], S.en_mode, 'or') + '</div>' + (S.en_mode === 'line' ? slider('en_q', 'q (µC)', 1, 5, 1) + slider('en_d', 'spacing d (cm)', 2, 20, 1) + slider('en_R', 'Q / q', 0, 1, 0.05) : slider('en_q1', 'q₁ (µC)', -5, 5, 1) + slider('en_q2', 'q₂ (µC)', -5, 5, 1) + slider('en_q3', 'q₃ (µC)', -5, 5, 1) + slider('en_a', 'side a (cm)', 2, 30, 1)) + canvas('cv-n', 150) + '<div class="oc-out" id="o-n"></div>'; },
    update: function () {
      var o = $('#o-n'), C = ctx2d('cv-n'); if (!o || !C) return; var g = C.g, W = C.w, H = C.h, rows, U;
      if (S.en_mode === 'line') {
        var q = S.en_q * 1e-6, d = S.en_d / 100, Q = S.en_R * q;
        rows = [['−q and Q (distance d)', K * (-q) * Q / d], ['Q and −q (distance d)', K * Q * (-q) / d], ['−q and −q (distance 2d)', K * q * q / (2 * d)]];
        var xs = [W * 0.25, W * 0.5, W * 0.75]; g.strokeStyle = '#9aa6c2'; g.beginPath(); g.moveTo(xs[0], H / 2); g.lineTo(xs[2], H / 2); g.stroke(); dot(g, xs[0], H / 2, -1, 14); dot(g, xs[1], H / 2, Q > 0 ? 1 : 1, 14 + 4 * S.en_R); dot(g, xs[2], H / 2, -1, 14);
        g.fillStyle = '#5b6785'; g.font = '12px sans-serif'; g.textAlign = 'center'; g.fillText('−q', xs[0], H / 2 + 34); g.fillText('Q = ' + S.en_R.toFixed(2) + ' q', xs[1], H / 2 + 34); g.fillText('−q', xs[2], H / 2 + 34);
        var zero = Math.abs(S.en_R - 0.25) < 1e-9; U = rows.reduce(function (a, r) { return a + r[1]; }, 0);
        o.innerHTML = '<div class="oc-eq">U = k q²/d · (½ − 2·Q/q) = <b>' + sci(U) + ' J</b></div>' + pairTable(rows, U) + (zero ? '<div class="oc-good">U = 0 when Q/q = 1/4 = 0.25. That is the answer to the 2022-23 question: the ratio Q : q is 1 : 4.</div>' : '<p class="oc-why">Move Q/q to 0.25 to make the total energy zero. Pair of −q and −q is positive (repulsive); each −q with Q is negative (attractive).</p>');
      } else {
        var a = S.en_a / 100, qs = [S.en_q1, S.en_q2, S.en_q3].map(function (x) { return x * 1e-6; });
        rows = [['q₁ and q₂', K * qs[0] * qs[1] / a], ['q₂ and q₃', K * qs[1] * qs[2] / a], ['q₃ and q₁', K * qs[2] * qs[0] / a]]; U = rows.reduce(function (s, r) { return s + r[1]; }, 0);
        var pts = [[W * 0.5, 22], [W * 0.5 - 70, H - 28], [W * 0.5 + 70, H - 28]]; g.strokeStyle = '#9aa6c2'; g.beginPath(); g.moveTo(pts[0][0], pts[0][1]); g.lineTo(pts[1][0], pts[1][1]); g.lineTo(pts[2][0], pts[2][1]); g.closePath(); g.stroke();
        [S.en_q1, S.en_q2, S.en_q3].forEach(function (qq, i) { if (qq) dot(g, pts[i][0], pts[i][1], qq, 12); });
        o.innerHTML = '<div class="oc-eq">U = k(q₁q₂ + q₂q₃ + q₃q₁)/a = <b>' + sci(U) + ' J</b></div>' + pairTable(rows, U) + '<p class="oc-why">Three charges, three pairs: each pair is counted once. U > 0 means work is needed to assemble them; U < 0 means they are bound.</p>';
      }
      function pairTable(rs, u) { return '<div class="oc-scroll"><table class="oc-tbl"><tr><th>Pair</th><th>Energy (J)</th></tr>' + rs.map(function (r) { return '<tr><td>' + r[0] + '</td><td>' + sci(r[1]) + '</td></tr>'; }).join('') + '<tr><td><b>Total U</b></td><td><b>' + sci(u) + '</b></td></tr></table></div>'; }
    }
  };

  /* 4 · capacitor lab */
  SIM.cap = {
    html: function () { return '<div class="oc-ctl"><label>Try</label><button type="button" class="oc-pill" data-act="cbse">CBSE 2022-23: A = 60 cm², d = 3 mm, mica, 100 V</button></div>' + slider('cA', 'plate area A (cm²)', 20, 100, 10) + slider('cd', 'gap d (mm)', 1, 10, 1) + slider('cV', 'voltage V (V)', 10, 300, 10) +
      '<div class="oc-ctl"><label>Slab</label>' + pills('cK', [['1', 'None'], ['5', 'Glass (K ≈ 5)'], ['6', 'Mica (K = 6)'], ['80', 'Water (K ≈ 80)'], ['metal', 'Metal slab']], S.cK) + '</div><div class="oc-ctl"><label>Slab thickness (fraction of the gap)</label>' + pills('ct', [['0.25', '¼'], ['0.5', '½'], ['0.75', '¾'], ['1', 'Fills the gap']], S.ct) + '</div>' +
      '<div class="oc-ctl"><label>Battery while the slab goes in</label>' + pills('cB', [['on', 'Stays connected'], ['off', 'Disconnected first']], S.cB, 'or') + '</div>' + canvas('cv-k', 190) + '<div class="oc-out" id="o-k"></div>'; },
    update: function () {
      var o = $('#o-k'), A = S.cA * 1e-4, d = S.cd * 1e-3, V0 = S.cV, metal = S.cK === 'metal', Kd = metal ? Infinity : +S.cK, tf = Math.min(+S.ct, metal ? 0.9 : 1), t = tf * d, none = !metal && Kd === 1;
      var C0 = E0 * A / d, C1 = none ? C0 : (metal ? E0 * A / (d - t) : E0 * A / (d - t + t / Kd)); if (!isFinite(C1)) C1 = 1e-3;
      var Q0 = C0 * V0, U0 = 0.5 * C0 * V0 * V0, on = S.cB === 'on', Q1 = on ? C1 * V0 : Q0, V1 = on ? V0 : Q0 / C1, U1 = 0.5 * Q1 * V1;
      var X = ctx2d('cv-k'); if (!X || !o) return; var g = X.g, W = X.w, H = X.h, px0 = W * 0.2, pw = W * 0.6, gy0 = 34, gh = H - 68, th = gh * tf;
      g.fillStyle = '#e5484d'; g.fillRect(px0, gy0 - 8, pw, 8); g.fillStyle = '#2a6be0'; g.fillRect(px0, gy0 + gh, pw, 8);
      if (!none) { g.fillStyle = metal ? '#aab2c5' : 'rgba(255,107,10,.35)'; g.fillRect(px0 + pw * 0.1, gy0 + gh / 2 - th / 2, pw * 0.8, th); g.strokeStyle = '#c2410c'; g.strokeRect(px0 + pw * 0.1, gy0 + gh / 2 - th / 2, pw * 0.8, th); g.fillStyle = '#14213d'; g.font = '12px sans-serif'; g.textAlign = 'center'; g.fillText(metal ? 'metal slab' : 'K = ' + Kd, px0 + pw / 2, gy0 + gh / 2 + 4); }
      g.fillStyle = '#5b6785'; g.font = '12px sans-serif'; g.textAlign = 'left'; g.fillText('+Q', px0 - 34, gy0); g.fillText('−Q', px0 - 34, gy0 + gh + 8); g.fillText('d = ' + S.cd + ' mm', px0 + pw + 10, gy0 + gh / 2);
      for (var i = 0; i < 7; i++) { var xx = px0 + 20 + i * (pw - 40) / 6; arrow(g, xx, gy0 + 2, xx, gy0 + gh - 2, 'rgba(90,100,130,.25)', 1.2); }
      var f = function (x, u) { return sci(x) + ' ' + u; };
      o.innerHTML = '<div class="oc-scroll"><table class="oc-tbl"><tr><th></th><th>Before the slab</th><th>After the slab</th><th>Change</th></tr>' +
        '<tr><td>Capacitance C</td><td>' + f(C0 * 1e12, 'pF') + '</td><td>' + f(C1 * 1e12, 'pF') + '</td><td>× ' + sci(C1 / C0) + '</td></tr>' +
        '<tr><td>Charge Q</td><td>' + f(Q0 * 1e9, 'nC') + '</td><td>' + f(Q1 * 1e9, 'nC') + '</td><td>' + (on ? 'grows' : 'unchanged') + '</td></tr>' +
        '<tr><td>Voltage V</td><td>' + f(V0, 'V') + '</td><td>' + f(V1, 'V') + '</td><td>' + (on ? 'unchanged' : 'falls') + '</td></tr>' +
        '<tr><td>Energy U = ½CV²</td><td>' + f(U0 * 1e6, 'µJ') + '</td><td>' + f(U1 * 1e6, 'µJ') + '</td><td>' + (U1 > U0 ? 'rises' : U1 < U0 ? 'falls' : 'same') + '</td></tr></table></div>' +
        '<div class="oc-good">' + (on ? 'Battery connected: V is held fixed, so Q = CV grows with C and the battery supplies the extra charge.' : 'Battery disconnected: Q is trapped on the plates, so V = Q/C falls as C rises.') + '</div>' +
        '<p class="oc-why">C = ε₀A/(d − t + t/K) = ' + sci(C1 * 1e12) + ' pF. A metal slab behaves like K → ∞, leaving only the gap d − t.' + (metal && +S.ct === 1 ? ' (A metal slab cannot fill the gap completely, or the plates would touch: shown at 90%.)' : '') + '</p>' +
        '<p class="oc-small">CBSE 2022-23: C₀ = 17.7 pF, Q = 1.77 nC at 100 V; with mica filling the gap and the supply connected, Q becomes 10.6 nC.</p>';
    }
  };

  /* 5 · series and parallel networks */
  SIM.comb = {
    html: function () { return '<div class="oc-ctl"><label>Network</label>' + pills('mode', [['series', 'All in series'], ['parallel', 'All in parallel'], ['mixed', 'C₁ in series with (C₂ ∥ C₃)']], S.mode, 'or') + '</div>' + slider('c1', 'C₁ (µF)', 1, 20, 1) + slider('c2', 'C₂ (µF)', 1, 20, 1) + slider('c3', 'C₃ (µF)', 1, 20, 1) + slider('V', 'supply V (V)', 10, 400, 10) + canvas('cv-m', 150) + '<div class="oc-out" id="o-m"></div>'; },
    update: function () {
      var o = $('#o-m'), X = ctx2d('cv-m'); if (!o || !X) return; var c = [S.c1, S.c2, S.c3].map(function (x) { return x * 1e-6; }), V = S.V, q, v, Ceq, note;
      if (S.mode === 'series') { Ceq = 1 / (1 / c[0] + 1 / c[1] + 1 / c[2]); var Q = Ceq * V; q = [Q, Q, Q]; v = c.map(function (ci, i) { return q[i] / ci; }); note = 'Series: the same charge on every capacitor; the voltage splits, and the smallest capacitor takes the most.'; }
      else if (S.mode === 'parallel') { Ceq = c[0] + c[1] + c[2]; v = [V, V, V]; q = c.map(function (ci) { return ci * V; }); note = 'Parallel: the same voltage across each; the charge splits in proportion to C.'; }
      else { var c23 = c[1] + c[2]; Ceq = c[0] * c23 / (c[0] + c23); var Qt = Ceq * V, v1 = Qt / c[0], v23 = V - v1; q = [Qt, c[1] * v23, c[2] * v23]; v = [v1, v23, v23]; note = 'First C₂ and C₃ in parallel (C₂ + C₃), then in series with C₁: the charge on C₁ equals the sum of the charges on C₂ and C₃.'; }
      var g = X.g, W = X.w, H = X.h; g.strokeStyle = '#14213d'; g.lineWidth = 2; g.fillStyle = '#14213d'; g.font = '12px sans-serif'; g.textAlign = 'center';
      function cap(x, y, lab) { g.beginPath(); g.moveTo(x - 4, y - 18); g.lineTo(x - 4, y + 18); g.moveTo(x + 4, y - 18); g.lineTo(x + 4, y + 18); g.stroke(); g.fillText(lab, x, y + 34); }
      var y0 = 50, y1 = 100;
      if (S.mode === 'series') { g.beginPath(); g.moveTo(30, y0); g.lineTo(W - 30, y0); g.stroke(); [W * 0.25, W * 0.5, W * 0.75].forEach(function (x, i) { g.clearRect(x - 12, y0 - 20, 24, 40); cap(x, y0, 'C' + (i + 1) + ' = ' + (i === 0 ? S.c1 : i === 1 ? S.c2 : S.c3) + ' µF'); }); }
      else if (S.mode === 'parallel') { [0.25, 0.5, 0.75].forEach(function (f, i) { var x = W * f; g.beginPath(); g.moveTo(x, 16); g.lineTo(x, y0 - 16); g.moveTo(x, y0 + 16); g.lineTo(x, 128); g.stroke(); cap(x, y0 + 0, 'C' + (i + 1)); }); g.beginPath(); g.moveTo(W * 0.25, 16); g.lineTo(W * 0.75, 16); g.moveTo(W * 0.25, 128); g.lineTo(W * 0.75, 128); g.stroke(); }
      else { g.beginPath(); g.moveTo(30, y0); g.lineTo(W * 0.3 - 14, y0); g.stroke(); cap(W * 0.3, y0, 'C₁'); g.beginPath(); g.moveTo(W * 0.3 + 14, y0); g.lineTo(W * 0.55, y0); g.stroke(); [0.55, 0.75].forEach(function (f, i) { var x = W * f; g.beginPath(); g.moveTo(x, 20); g.lineTo(x, y0 - 16); g.moveTo(x, y0 + 16); g.lineTo(x, 120); g.stroke(); cap(x, y0, 'C' + (i + 2)); }); g.beginPath(); g.moveTo(W * 0.55, 20); g.lineTo(W * 0.75, 20); g.moveTo(W * 0.55, 120); g.lineTo(W * 0.75, 120); g.moveTo(W * 0.55, y0); g.lineTo(W * 0.55, 20); g.stroke(); }
      o.innerHTML = '<div class="oc-eq">C<sub>eq</sub> = <b>' + sci(Ceq * 1e6) + ' µF</b> · total charge from the supply = C<sub>eq</sub>V = <b>' + sci(Ceq * V * 1e6) + ' µC</b></div>' +
        '<div class="oc-scroll"><table class="oc-tbl"><tr><th>Capacitor</th><th>C (µF)</th><th>Charge (µC)</th><th>Voltage (V)</th><th>Energy (µJ)</th></tr>' + [0, 1, 2].map(function (i) { return '<tr><td>C' + (i + 1) + '</td><td>' + [S.c1, S.c2, S.c3][i] + '</td><td>' + sci(q[i] * 1e6) + '</td><td>' + sci(v[i]) + '</td><td>' + sci(0.5 * c[i] * v[i] * v[i] * 1e6) + '</td></tr>'; }).join('') + '</table></div><div class="oc-good">' + note + '</div>' +
        '<p class="oc-small">CBSE 2023-24 asked for the charge on each capacitor of a network at 300 V: set the supply to 300 V.</p>';
    }
  };

  /* 6 · charge sharing */
  SIM.share = {
    html: function () { return slider('s1', 'C₁ (µF)', 1, 20, 1) + slider('s2', 'C₂ (µF)', 1, 20, 1) + slider('sV1', 'V₁ before joining (V)', 0, 300, 10) + slider('sV2', 'V₂ before joining (V)', 0, 300, 10) + canvas('cv-s', 170) + '<div class="oc-out" id="o-s"></div>'; },
    update: function () {
      var o = $('#o-s'), X = ctx2d('cv-s'); if (!o || !X) return; var C1 = S.s1 * 1e-6, C2 = S.s2 * 1e-6, v1 = S.sV1, v2 = S.sV2, V = (C1 * v1 + C2 * v2) / (C1 + C2);
      var Ui = 0.5 * C1 * v1 * v1 + 0.5 * C2 * v2 * v2, Uf = 0.5 * (C1 + C2) * V * V, loss = Ui - Uf, g = X.g, W = X.w, H = X.h, mx = Math.max(Ui, 1e-12);
      var bw = 80, base = H - 30, hh = H - 70;
      g.fillStyle = '#2a6be0'; g.fillRect(W * 0.25 - bw / 2, base - Ui / mx * hh, bw, Ui / mx * hh); g.fillStyle = '#1a8f5a'; g.fillRect(W * 0.5 - bw / 2, base - Uf / mx * hh, bw, Uf / mx * hh); g.fillStyle = '#c2410c'; g.fillRect(W * 0.75 - bw / 2, base - loss / mx * hh, bw, loss / mx * hh);
      g.fillStyle = '#5b6785'; g.font = '12px sans-serif'; g.textAlign = 'center'; g.fillText('before', W * 0.25, base + 16); g.fillText('after', W * 0.5, base + 16); g.fillText('lost', W * 0.75, base + 16);
      o.innerHTML = '<div class="oc-eq">V = (C₁V₁ + C₂V₂)/(C₁ + C₂) = <b>' + sci(V) + ' V</b> · U before = ' + sci(Ui * 1e6) + ' µJ · after = ' + sci(Uf * 1e6) + ' µJ</div>' +
        (loss > 1e-12 ? '<div class="oc-alert">Energy lost: ' + sci(loss * 1e6) + ' µJ (' + sci(100 * loss / Ui, 1) + '% of the original). Charge is conserved, energy is not: it goes into heat and radiation in the wire.</div>' : '<div class="oc-good">No energy is lost when the two voltages are already equal.</div>') +
        (v2 === 0 && v1 > 0 ? '<p class="oc-why"><b>Charged C₁ joined to an uncharged C₂:</b> U<sub>before</sub> : U<sub>after</sub> = (C₁ + C₂) : C₁ = ' + sci((C1 + C2) / C1) + ' : 1. This is the 2023-24 optional question.</p>' : '<p class="oc-why">Lost energy = C₁C₂(V₁ − V₂)² / 2(C₁ + C₂) = ' + sci(C1 * C2 * Math.pow(v1 - v2, 2) / (2 * (C1 + C2)) * 1e6) + ' µJ.</p>');
    }
  };

  /* ------------------------------------------------------------------ past papers and other tabs */
  var ANA = (function () { try { return JSON.parse($('#oc-ana').textContent); } catch (e) { return null; } })();
  var FMT = { MCQ: 'Multiple choice', AR: 'Assertion–reason', SA: 'Short answer', CASE: 'Case-based', LA: 'Long answer' };

  function renderStart() {
    var cap = ANA && ANA.jee.Capacitors;
    $('#kpis').innerHTML = [[T.length, 'topics'], [T.reduce(function (a, t) { return a + t.f.length; }, 0), 'formulas'], [SIMS.length, 'simulations'], [cap ? cap.n : '–', 'JEE 2026 capacitor questions']].map(function (k) { return '<div class="oc-kpi"><b>' + k[0] + '</b><span>' + k[1] + '</span></div>'; }).join('');
    $('#p-start').innerHTML = '<h2 class="oc-sec">How to study this chapter</h2><p class="oc-lead">Chapter 2 turns the forces of Chapter 1 into energy. Think of potential as height on a landscape and a capacitor as a store you fill with charge. Chapter 2 carries more board marks than Chapter 1 and a capacitor derivation appeared as a 5-mark question in 2023-24; see the Papers tab for each year.</p>' +
      '<ol class="oc-steps"><li><b>Potential first.</b> Learn V = W/q and V = kq/r, then add potentials with signs. Use the two-charge simulation until “V = 0 but E ≠ 0” is clear.</li>' +
      '<li><b>Equipotentials.</b> Draw them for a charge, a dipole and two like charges; field crosses them at right angles, downhill.</li>' +
      '<li><b>Energy of charges.</b> Count each pair once. Practise the three-charge question from 2022-23.</li>' +
      '<li><b>Conductors and dielectrics.</b> Memorise the three facts for a conductor, and what a dielectric does (divides E by K).</li>' +
      '<li><b>Capacitors.</b> The derivation of ε₀A/d, then the slab formulas, then series and parallel. Finish with energy and the battery-on, battery-off rule.</li></ol>' +
      '<h3 class="oc-sub">Five formulas to know cold</h3><div class="oc-grid oc-g3">' + [['V = kq / r', 'potential of a point charge'], ['C = ε₀A / d', 'parallel-plate capacitor'], ['U = ½CV²', 'energy stored'], ['Series: 1/C = Σ 1/Cᵢ', 'same charge'], ['Parallel: C = ΣCᵢ', 'same voltage'], ['C = ε₀A / (d − t + t/K)', 'dielectric slab']].map(function (x) { return '<div class="oc-card"><div class="oc-big" style="font-size:22px">' + esc(x[0]) + '</div><p>' + esc(x[1]) + '</p></div>'; }).join('') + '</div>' +
      '<div class="oc-two" style="margin-top:16px"><div class="oc-card"><span class="oc-chip ok">CBSE board</span><h3 style="margin-top:8px">Derive, then calculate</h3><p>Expect a 5-mark question on capacitors: a derivation (with or without a slab) plus a network or a numerical. Equipotential surfaces and potential energy of a system come as short questions.</p></div>' +
      '<div class="oc-card"><span class="oc-chip vio">JEE Main</span><h3 style="margin-top:8px">Hold the right quantity fixed</h3><p>Most capacitor questions are solved by deciding what stays constant: the voltage (battery on) or the charge (battery off). Then apply C, Q, V and U formulas.</p></div></div>';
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
      '<h3 class="oc-sub">Constants and units</h3><div class="oc-grid oc-g4">' + [['k = 1/(4πε₀)', '9 × 10⁹ N m² C⁻²'], ['ε₀', '8.85 × 10⁻¹² C² N⁻¹ m⁻²'], ['1 eV', '1.6 × 10⁻¹⁹ J'], ['1 µF, 1 pF', '10⁻⁶ F, 10⁻¹² F']].map(function (c) { return '<div class="oc-card"><b class="oc-mono">' + c[0] + '</b><p>' + c[1] + '</p></div>'; }).join('') + '</div><div class="oc-btns" style="margin-top:14px"><button type="button" class="oc-btn ghost" onclick="window.print()">🖨️ Print this sheet</button></div>';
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
    var cap = ANA.jee.Capacitors, es = ANA.jee.Electrostatics, L = ANA.links, comp = ANA.papers.map(function (p) { return p.marks; });
    var html = '<h2 class="oc-sec">Past papers: where Chapter 2 marks come from</h2><p class="oc-lead">The official CBSE Physics sample papers 2022-23 to 2024-25, read question by question, and all ' + ANA.shifts + ' shifts of JEE Main 2026.</p><div class="oc-grid oc-g4">' +
      '<div class="oc-card"><span class="oc-chip ok">CBSE</span><div class="oc-big" style="margin-top:8px">' + ANA.unit + '</div><p>marks for Units I and II together (Electrostatics and Current Electricity); CBSE gives one figure</p></div>' +
      '<div class="oc-card"><span class="oc-chip ok">CBSE sample papers</span><div class="oc-big" style="margin-top:8px">' + Math.min.apply(null, comp) + '–' + Math.max.apply(null, comp) + '</div><p>marks from Chapter 2 per paper, including a 5-mark capacitor question in two of three (our planner estimates about ' + ANA.est + ')</p></div>' +
      (cap ? '<div class="oc-card"><span class="oc-chip vio">JEE Main 2026</span><div class="oc-big" style="margin-top:8px">' + cap.n + '</div><p>capacitor questions of ' + ANA.phys + ' physics questions, in ' + cap.shifts + ' of ' + ANA.shifts + ' shifts</p></div>' : '') +
      (es ? '<div class="oc-card"><span class="oc-chip vio">Shared with Chapter 1</span><div class="oc-big" style="margin-top:8px">' + es.n + '</div><p>Electrostatics questions in JEE 2026 (charges, fields and potential together)</p></div>' : '') + '</div>';
    html += '<h3 class="oc-sub">📝 Every Chapter 2 question in the CBSE sample papers</h3><div class="oc-scroll"><table class="oc-tbl"><tr><th>Paper</th><th>Q</th><th>Marks</th><th>Type</th><th>What it asked</th></tr>' +
      ANA.papers.map(function (p) { return p.rows.map(function (r) { return '<tr><td><a href="' + p.url + '" target="_blank" rel="noopener">' + esc(p.label) + '</a></td><td>' + esc(r.q) + '</td><td style="text-align:center"><b>' + r.m + '</b></td><td>' + FMT[r.f] + '</td><td>' + esc(r.t) + '</td></tr>'; }).join(''); }).join('') + '</table></div>' +
      '<p class="oc-small" style="margin-top:6px">Marks count the main (compulsory) option; an either-or alternative is described in brackets. The 2021-22 paper was Term 2 (electrostatics was in Term 1) and the 2025-26 paper continues the 2024-25 scheme, so neither is tagged here.</p>';
    html += '<h3 class="oc-sub">🔁 What keeps coming back</h3><ul class="oc-list">' +
      [['Parallel-plate capacitance, with a dielectric or metal slab', '2022-23 Q31, 2023-24 Q32, 2024-25 Q23. Learn the derivation and the t/K term.'], ['Equipotential surfaces', '2022-23 Q31, 2023-24 Q1: draw them and state the properties.'], ['Potential energy and work done by charges', '2022-23 Q31 (or), 2023-24 Q23, Q15.'], ['Reading potential from a graph or a uniform field', '2022-23 Q15, 2024-25 Q1: field points towards falling V.'], ['Series and parallel networks with charges at a given voltage', '2023-24 Q32.']]
        .map(function (x) { return '<li class="oc-rule"><b>' + esc(x[0]) + '</b><span class="oc-small">' + esc(x[1]) + '</span></li>'; }).join('') + '</ul>';
    if (cap) {
      var mx = Math.max.apply(null, cap.pp) || 1;
      html += '<h3 class="oc-sub">📊 JEE Main 2026: capacitor questions across the shifts</h3><div style="display:flex;gap:4px;align-items:flex-end;height:90px;padding:8px;background:#fff;border:1px solid var(--line);border-radius:14px">' + cap.pp.map(function (n, i) { return '<div title="' + esc(ANA.shift_names[i] || '') + ': ' + n + '" style="flex:1;background:' + (n ? 'var(--or)' : '#eee8da') + ';height:' + Math.max(4, n / mx * 70) + 'px;border-radius:4px 4px 0 0"></div>'; }).join('') + '</div>' +
        '<p class="oc-small" style="margin-top:6px">Questions per shift. January ' + cap.jan + ', April ' + cap.apr + ' · ' + cap.e + ' easy, ' + cap.m + ' medium, ' + cap.h + ' hard · ' + esc(cap.tier) + '.</p><div style="margin-top:6px">' + cap.topics.map(function (t) { return '<span class="oc-tag">' + esc(t) + '</span>'; }).join('') + '</div>';
    }
    html += '<h3 class="oc-sub">🏋️ Practise it</h3><div class="oc-grid oc-g3">' +
      '<a class="oc-card oc-tool" href="' + L.mock + '"><span class="oc-ico or">🧠</span><h3>EduPulse-JEE Mock Test Centre</h3><p>Full JEE Main papers and mocks with a confidence check. Your report shows Electrostatics and capacitors.</p><span class="oc-go">Open mock tests →</span></a>' +
      '<a class="oc-card oc-tool" href="' + L.reinforce + '"><span class="oc-ico">🔁</span><h3>EduPulse Reinforcement</h3><p>Short daily sets from your mentor with a confidence check. The JEE Physics bank has an Electrostatics chapter: ask your mentor to assign it.</p><span class="oc-go">Open my reinforcement →</span></a>' +
      '<a class="oc-card oc-tool" href="' + L.pcm + '"><span class="oc-ico">📈</span><h3>Class 12 PCM Analytics</h3><p>Your marks against entrance routes, a chapter priority map and a study plan.</p><span class="oc-go">Open →</span></a>' +
      '<a class="oc-card oc-tool" href="' + L.map + '"><span class="oc-ico">∑</span><h3>JEE Main syllabus map</h3><p>Every chapter ranked by its 2026 questions, with key formulas.</p><span class="oc-go">Open →</span></a>' +
      '<a class="oc-card oc-tool" href="' + L.boards + '"><span class="oc-ico">📅</span><h3>CBSE Class 12 Boards planner</h3><p>Board dates, weightage, a syllabus gap check and a planner.</p><span class="oc-go">Open →</span></a></div><p class="oc-note">Mentors: assign an EduPulse Reinforcement set from the mentor view (JEE, Physics, Electrostatics) after a student finishes this chapter.</p>';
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
      ['Potential due to a point charge (V = kq/r) and due to a dipole (V = kp cos θ / r²).', 'Potential energy of a system of charges, and of a dipole in a uniform field (U = −pE cos θ).', 'Capacitance of a parallel-plate capacitor, ε₀A/d.', 'Capacitance with a dielectric slab (d − t + t/K) and with a conducting slab (d − t).', 'Equivalent capacitance in series and in parallel, with the charge and voltage on each.', 'Energy stored in a capacitor, ½CV², and the energy density ½ε₀E².'].map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ol>' +
      '<div class="oc-two" style="margin-top:16px"><div class="oc-card"><span class="oc-chip ok">Board answers</span><ul class="oc-list" style="margin-top:10px">' +
      ['Draw the plates, the field lines and the slab before deriving C.', 'For equipotential surfaces, draw them at right angles to the field lines and label the charges.', 'Write C, Q, V and U in a small table before and after any change.', 'State what is constant (V with the battery on, Q with it off).', 'Convert µF, pF, mm and cm at the start.'].map(function (t) { return '<li>✅ ' + esc(t) + '</li>'; }).join('') + '</ul></div>' +
      '<div class="oc-card"><span class="oc-chip vio">JEE Main</span><ul class="oc-list" style="margin-top:10px">' +
      ['Ask first: battery on (V fixed) or off (Q fixed)?', 'Redraw a capacitor network until it is series and parallel only; shorted capacitors carry no charge.', 'A half-filled capacitor is two capacitors: side by side (parallel) or one above the other (series).', 'Use energy conservation for released charges: loss in U becomes kinetic energy.', 'Potential at the centre of a ring or inside a shell: all charge is at the same distance or the potential is constant.'].map(function (t) { return '<li>⚡ ' + esc(t) + '</li>'; }).join('') + '</ul></div></div>' +
      '<h3 class="oc-sub">A two-week plan for this chapter</h3><div class="oc-grid oc-g2">' + [['Week 1', 'Topics 1 to 6: potential, point charge and dipole potential, equipotentials, energy, conductors. Use the first three simulations. Ten numericals.'], ['Week 2', 'Topics 7 to 9: dielectrics, capacitors, energy stored. Use the capacitor, network and sharing labs. Derive C twice, then do the past-paper questions.']].map(function (w) { return '<div class="oc-card"><span class="oc-chip or">' + w[0] + '</span><p style="margin-top:8px;color:var(--ink)">' + esc(w[1]) + '</p></div>'; }).join('') + '</div>';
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
    var t = e.target.closest('[data-tab],[data-goto],[data-topic],[data-sim],[data-opensim],[data-pill],[data-act],.oc-flip'); if (!t || !t.closest('#oc')) return; var d = t.dataset;
    if (d.tab) return show(d.tab);
    if (d.goto) { show(d.goto); return toTabs(); }
    if (d.topic) { state.topic = d.topic; show('topics'); return toTabs(); }
    if (d.opensim) { state.sim = d.opensim; show('sims'); return toTabs(); }
    if (d.sim) { state.sim = d.sim; show('sims'); var b = $('#simbox'); if (b) b.scrollIntoView({ behavior: 'smooth', block: 'start' }); return; }
    if (t.classList.contains('oc-flip')) return t.classList.toggle('on');
    if (d.act === 'cbse') { S.cA = 60; S.cd = 3; S.cV = 100; S.cK = '6'; S.ct = '1'; S.cB = 'on'; return rerender(); }
    if (d.pill) {
      if (d.pill === 'pot_pre') { if (d.v === 'opp') { S.q1 = 2; S.q2 = -2; S.px = 10; } else if (d.v === 'like') { S.q1 = 2; S.q2 = 2; S.px = 10; } else { S.q1 = 4; S.q2 = -1; S.px = 8; } return rerender(); }
      S[d.pill] = isNaN(+d.v) ? d.v : +d.v; if (d.pill === 'cK' && d.v !== 'metal') S.cK = d.v;
      if (d.pill === 'preset') { charges = PRESETS[d.v].map(function (c) { return c.slice(); }); probe = null; }
      if (d.pill === 'en_mode' || d.pill === 'mode') return rerender();
      $$('[data-pill="' + d.pill + '"]').forEach(function (x) { x.setAttribute('aria-pressed', String(x.dataset.v === d.v)); }); return SIM[state.sim].update();
    }
  });
  document.addEventListener('input', function (e) { var k = e.target.dataset && e.target.dataset.k; if (!k) return; S[k] = +e.target.value; var s = $('[data-show="' + k + '"]'); if (s) s.textContent = S[k]; SIM[state.sim].update(); });
  document.addEventListener('keydown', function (e) { if ((e.key === 'Enter' || e.key === ' ') && e.target.classList && e.target.classList.contains('oc-flip')) { e.preventDefault(); e.target.classList.toggle('on'); } });
  function rel(ev, c) { var r = c.getBoundingClientRect(); return [(ev.clientX - r.left) / r.width, (ev.clientY - r.top) / r.height]; }
  document.addEventListener('pointerdown', function (ev) { var c = ev.target; if (c.id !== 'cv-e') return; var p = rel(ev, c), W = c.clientWidth, H = c.clientHeight; drag = -1; if (S.preset !== 'plates') charges.forEach(function (q, i) { if (Math.hypot((q[0] - p[0]) * W, (q[1] - p[1]) * H) < 22) drag = i; }); if (drag < 0) { probe = p; SIM.equi.update(); } else c.setPointerCapture(ev.pointerId); });
  document.addEventListener('pointermove', function (ev) { if (drag < 0 || ev.target.id !== 'cv-e') return; var p = rel(ev, ev.target); charges[drag][0] = Math.min(0.97, Math.max(0.03, p[0])); charges[drag][1] = Math.min(0.95, Math.max(0.05, p[1])); SIM.equi.update(); });
  document.addEventListener('pointerup', function () { drag = -1; });
  window.addEventListener('resize', function () { if (state.tab === 'sims') SIM[state.sim].update(); });

  renderStart();
  var h = (location.hash || '').slice(1).split('-');
  if (h[0] === 'topics' && T.some(function (t) { return t.id === h[1]; })) state.topic = h[1];
  if (h[0] === 'sims' && SIMS.some(function (s) { return s.id === h[1]; })) state.sim = h[1];
  show(['start', 'topics', 'formulas', 'sims', 'papers', 'cards', 'exam'].indexOf(h[0]) > -1 ? h[0] : 'start', false);
})();
