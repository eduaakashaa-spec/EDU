/* Physics Studio · Chapter 6 · Electromagnetic Induction (members).
   Topics, formula sheet, six simulations, past papers, memory cards and exam strategy. Static data; nothing is stored or sent.
   Constants: μ₀ = 4π × 10⁻⁷ T m/A. Apostrophes use ’. Screen axes in the drawings: x to the right, y up the screen, z out of the page. */
(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  var esc = function (s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); };
  var MU0 = 4 * Math.PI * 1e-7;
  var SUP = { '-': '⁻', 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹' };
  function sci(x, d) {
    d = d == null ? 2 : d; if (!isFinite(x)) return '∞'; if (x === 0) return '0';
    var a = Math.abs(x), p = Math.floor(Math.log10(a));
    if (p >= -2 && p <= 3) return (+x.toFixed(Math.max(0, d - p))).toString();
    var m = x / Math.pow(10, p); return m.toFixed(d) + ' × 10' + String(p).split('').map(function (c) { return SUP[c]; }).join('');
  }
  /* print a value that is zero up to rounding as 0, not 1e-17 */
  function fx(x, ref) { return Math.abs(x) <= 1e-9 * (Math.abs(ref) || 1) ? 0 : x; }
  function fs(x, ref, d) { return sci(fx(x, ref), d); }
  /* exact cosine and sine for multiples of 90° */
  function cs(deg) { var k = ((deg % 360) + 360) % 360; if (k % 90 === 0) return [[1, 0], [0, 1], [-1, 0], [0, -1]][k / 90]; var r = deg * Math.PI / 180; return [Math.cos(r), Math.sin(r)]; }

  /* ------------------------------------------------------------------ topics */
  var T = [
    { id: 'flux', icon: '🌀', name: 'Magnetic flux',
      idea: 'Magnetic flux counts how much magnetic field passes through a surface. It is largest when the field is square on to the loop and zero when the field only skims along the loop’s plane. Changing the flux is the root of every induction effect in this chapter.',
      f: [['Φ = B A cos θ', 'uniform B; θ is the angle between B and the normal to the loop (the area vector)'], ['Φ = B · A', 'dot-product form; the unit is the weber, 1 Wb = 1 T m²'], ['Φ = ∫ B · dA', 'when B is not uniform or the surface is curved'], ['Flux linkage = N Φ', 'for a coil of N turns'], ['1 Wb = 1 T m² = 1 V s', 'units of flux']],
      rules: [['The angle in cos θ is between B and the normal to the loop, not between B and the plane', 'If the field is parallel to the plane, θ = 90° and the flux is zero. If you are given the angle from the plane, use the sine of it instead.'],
        ['Flux is a signed number: choose the direction of the normal first and keep it', 'Flip the normal and every flux and emf changes sign, but the physical current is the same.'],
        ['Only an open surface bounded by the loop can have a changing flux', 'The magnetic flux through a closed surface is always zero (Chapter 5).']],
      hooks: [['“Flux is the field lines threading the loop”', 'More lines through the loop means more flux. Lines skimming along its plane do not thread it.'], ['“Cos goes with the normal, sin with the plane”', 'Use cos θ when θ is measured from the normal, sin α when α is measured from the plane.']],
      mist: ['Using the angle between B and the plane of the loop inside cos θ.', 'Forgetting the number of turns when the question asks for flux linkage.', 'Writing the unit of flux as the tesla.'],
      board: 'Define magnetic flux and its SI unit, use Φ = BA cos θ, and find the flux through a loop at a given angle.', jee: 'Flux through a non-uniform field found by adding thin strips, and the flux through a loop that turns.', sim: 'flux' },
    { id: 'faraday', icon: '⚡', name: 'Faraday’s laws and induced emf',
      idea: 'Whenever the magnetic flux linked with a coil changes, an emf is induced in it. The emf equals the rate of change of flux linkage. The flux can change because B changes, because the area changes or because the angle changes. If the circuit is closed, the emf drives a current.',
      f: [['ε = −N dΦ / dt', 'Faraday’s law; the minus sign is Lenz’s law'], ['ε = N ΔΦ / Δt', 'magnitude of the average emf over a time Δt'], ['I = ε / R', 'induced current in a closed loop of resistance R'], ['Q = I Δt = N ΔΦ / R', 'charge that flows; it does not depend on how fast the flux changes'], ['P = ε² / R', 'electrical power dissipated in the loop, the same as I² R']],
      rules: [['The emf depends on how fast the flux changes, not on how big the flux is', 'A huge steady flux gives zero emf; a small flux that changes quickly can give a large emf.'],
        ['An emf is induced in a closed or an open loop; a current flows only if the circuit is closed', 'In an open circuit you can measure the emf across the gap, but no current flows.'],
        ['The charge Q = NΔΦ/R depends on the change in flux and the resistance only', 'It does not depend on the time taken. The peak current and the heating do.'],
        ['The same flux change in half the time gives double the emf', 'This is the average emf; it is the actual emf only when the flux changes at a steady rate.']],
      hooks: [['“The emf is the slope of the flux graph”', 'A steeper flux–time line gives a bigger emf; a flat line gives none.'], ['“Charge cares about the change, current about the rate”', 'Q = NΔΦ/R and I = ε/R.']],
      mist: ['Saying that a large flux gives a large emf.', 'Forgetting N in a multi-turn coil.', 'Putting the time taken into the charge formula.'],
      board: 'State Faraday’s laws; find the emf and current for a changing field or a flux–time graph (2022-23 Q27 and 2023-24 Q11 were of this kind).', jee: 'Power dissipated when the radius or the turns of a coil are scaled, charge through a loop for a given flux change, and emf in a non-uniform field found by integrating.', sim: 'faraday' },
    { id: 'lenz', icon: '🧭', name: 'Lenz’s law and the direction of the induced current',
      idea: 'Lenz’s law says the induced current flows in the direction that opposes the change in flux that caused it. It is the minus sign in Faraday’s law, and it is conservation of energy: you must do work to push a magnet toward a closed coil, and that work becomes heat.',
      f: [['ε = −N dΦ / dt', 'the minus sign is Lenz’s law: the emf opposes the change of flux'], ['Flux increasing: induced field opposite to the original field', 'use it when the flux is growing'], ['Flux decreasing: induced field in the same direction as the original field', 'use it when the flux is shrinking'], ['Induced field out of the page: current counter-clockwise', 'right-hand grip rule on the loop, viewed from the front'], ['Induced field into the page: current clockwise', 'right-hand grip rule on the loop, viewed from the front']],
      rules: [['The induced current opposes the change in flux, not the flux itself', 'If the flux is decreasing, the induced field points the same way as the original field, to keep it up.'],
        ['The induced current opposes the change but never cancels it completely', 'If it did, no change would remain to produce it.'],
        ['A magnet approaching a closed loop is repelled and a magnet leaving it is attracted', 'This holds for a closed conducting loop. An open loop has an emf but no current, so there is no force.'],
        ['Check a direction answer by energy: the force that opposes the change means someone does work, and the work ends up as heat', 'If the induced effect helped the change, energy would be created from nothing.']],
      hooks: [['“Lenz says no: the loop opposes the change”', 'Growing flux is resisted by an opposite induced field; shrinking flux by a field in the same direction.'], ['“Approach: like pole faces you; leave: unlike pole holds you”', 'The nearer face of the loop copies the approaching pole to repel it, and takes the opposite pole to hold back a leaving magnet.']],
      mist: ['Saying that the induced field always opposes the original field.', 'Applying the right-hand rule to the original field instead of the induced field.', 'Not saying from which side the loop is viewed when giving clockwise or counter-clockwise.'],
      board: 'State Lenz’s law, show that it follows from conservation of energy, and give the direction of the induced current for a magnet moving near a coil or a loop entering or leaving a field.', jee: 'Direction questions with a changing current in a nearby wire or ring, deciding whether two loops attract or repel.', sim: 'lenz' },
    { id: 'motional', icon: '🛤️', name: 'Motional emf: a rod moving in a magnetic field',
      idea: 'A conductor that moves across a field has an emf between its ends, because the magnetic force pushes its free charges along it. A rod on rails joined by a resistor then drives a current, and that current feels a magnetic force that opposes the motion, so you must keep pulling.',
      f: [['ε = B l v', 'rod of length l at speed v; B, l and v mutually perpendicular'], ['ε = (v × B) · l', 'vector form for a straight rod'], ['I = B l v / R', 'current in a closed circuit of total resistance R'], ['F = B I l = B² l² v / R', 'magnetic force on the rod, directed against its velocity'], ['P = F v = B² l² v² / R = I² R', 'mechanical power you supply equals the heat produced'], ['ε = B ω l² / 2', 'rod of length l turning about one end in a perpendicular field (enrichment, beyond CBSE 2025-26)']],
      rules: [['Use ε = Blv only when B, the rod and its velocity are mutually perpendicular', 'If the rod or the velocity is tilted, use only the components that are perpendicular. If v is along B, or the rod is along v, the emf is zero.'],
        ['Inside the moving rod the current runs in the direction of v × B, so that end is the positive terminal', 'This is Fleming’s right-hand rule. Outside the rod the current returns through the rails from the positive terminal.'],
        ['The magnetic force on the rod always opposes its motion', 'To keep a steady speed you must apply an equal and opposite force. With no pull the rod slows down.'],
        ['The mechanical power you supply equals the electrical power turned into heat: F v = I² R', 'The field only redirects the energy; the work comes from your pull.'],
        ['A loop leaving a uniform field at constant speed gives a constant emf only if the length of the edge cutting the field stays constant', 'A rectangle or square leaving through a side keeps a constant emf; a circle or an ellipse does not (2022-23 Q9).']],
      hooks: [['“Blv: field, length, velocity, all at right angles”', 'Three mutually perpendicular quantities multiply to give the emf.'], ['“Pull harder, lose it as heat”', 'F v = I² R: the work you do ends up as heat in the resistor.']],
      mist: ['Using Blv when the rod is not perpendicular to its velocity.', 'Drawing the magnetic force on the rod along the motion instead of against it.', 'Thinking the force stays the same when the speed doubles: F is proportional to v and the power to v².'],
      board: 'Derive ε = B l v for a rod on rails; force, current and power for the rod; the emf of loops of different shapes leaving a field (2022-23 Q9).', jee: 'Rotating rods, a rod in a non-uniform field found by integrating, a sliding rod with a capacitor or an inductor, and terminal speed of a falling rod.', sim: 'motional' },
    { id: 'self', icon: '🌀', name: 'Self-induction (solenoid inductance and stored energy are enrichment, beyond CBSE 2025-26)',
      idea: 'When the current in a coil changes, its own flux changes and the coil induces an emf in itself. This self-induced emf opposes the change in current, so a coil resists rapid changes in its current. It acts as the electrical equivalent of inertia.',
      f: [['N Φ = L I', 'flux linkage is proportional to the current; L is the self-inductance'], ['ε = −L dI / dt', 'self-induced emf; it opposes the change in current'], ['1 H = 1 Wb / A = 1 V s / A', 'unit of inductance, the henry'], ['L = μ₀ N² A / l', 'long air-cored solenoid (enrichment, beyond CBSE 2025-26)'], ['U = L I² / 2', 'energy stored in the coil’s magnetic field (enrichment, beyond CBSE 2025-26)'], ['L = L₁ + L₂', 'two inductors in series with no mutual coupling (enrichment, beyond CBSE 2025-26)'], ['1 / L = 1 / L₁ + 1 / L₂', 'two inductors in parallel with no mutual coupling (enrichment, beyond CBSE 2025-26)']],
      rules: [['The self-induced emf opposes the change in current, not the current itself', 'If the current rises, the emf acts against it; if the current falls, the emf acts along it and tries to keep it up.'],
        ['L depends only on the coil: its turns, area, length and core material', 'It does not depend on the current for an air core. An iron core saturates, so L then changes with the current.'],
        ['A coil with a large L reacts slowly: the current cannot jump instantly', 'This is why a spark can jump across a switch that opens a circuit with a large inductance.'],
        ['For a long solenoid L is proportional to N², and a core multiplies it by the relative permeability', 'Doubling the turns on the same length and area makes L four times larger (enrichment). An iron-cored coil has a larger L, which is the idea behind 2022-23 Q7.']],
      hooks: [['“L is the coil’s electrical inertia”', 'Mass resists a change in velocity; inductance resists a change in current.'], ['“Henry is volt-second per ampere”', '1 H = 1 V s / A: one volt is induced when the current changes at one ampere per second.']],
      mist: ['Saying that L depends on the current in an air-cored coil.', 'Taking the emf as opposing the current instead of the change in current.', 'Leaving out the factor of one half in the stored energy.'],
      board: 'Define self-inductance and its SI unit; the self-induced emf opposes the change in current; the effect of an iron core (2022-23 Q7 used it in an AC circuit).', jee: 'Energy stored in inductors, inductors in series and parallel (the 2026 data has this), and L of a solenoid from its geometry.', sim: 'induct' },
    { id: 'mutual', icon: '🔗', name: 'Mutual induction',
      idea: 'When the current in one coil changes, the flux through a neighbouring coil changes and an emf is induced in that coil. The mutual inductance M says how strongly the two coils are linked. It depends only on the geometry, the separation, the orientation and the medium.',
      f: [['N₂ Φ₂ = M I₁', 'flux linkage in coil 2 caused by the current in coil 1'], ['ε₂ = −M dI₁ / dt', 'emf induced in coil 2 when the current in coil 1 changes'], ['M₁₂ = M₂₁', 'the same M whichever coil carries the current'], ['1 H = 1 V s / A', 'same unit as self-inductance'], ['M = μ₀ π r² / 2R', 'small loop of radius r at the centre of a large coplanar loop of radius R, with R ≫ r (2023-24 Q28)'], ['M = μ₀ N₁ N₂ A / l', 'two long coaxial solenoids of the same length l and the inner area A (enrichment, beyond CBSE 2025-26)'], ['M = k √(L₁ L₂)', 'k between 0 and 1 measures how well the coils are coupled (enrichment, beyond CBSE 2025-26)']],
      rules: [['M is the same whichever coil carries the current', 'M₁₂ = M₂₁ even if the two coils are very different.'],
        ['M is large when the coils are close, face to face and share the same flux', 'Moving them apart or turning one sideways reduces M, and for some arrangements it can reach zero.'],
        ['The emf in coil 2 needs a changing current in coil 1', 'A steady current, however large, induces nothing.'],
        ['To find M, take the three steps: the field of coil 1 at coil 2, the flux through coil 2, then divide by I₁', 'For two coplanar loops with R ≫ r, the field of the large loop is taken as uniform over the small loop. This is the 2023-24 question.']],
      hooks: [['“Field, flux, divide”', 'Find B from coil 1, find the flux through coil 2, divide by the current in coil 1.'], ['“M is a two-coil L”', 'The same unit and the same idea, but the flux comes from the neighbour.']],
      mist: ['Using the current of coil 2 when finding the emf of coil 2: the changing current is in coil 1.', 'Using the large loop’s area for the flux: the flux passes through the small loop.', 'Treating B as uniform over the small loop without saying that R ≫ r.'],
      board: 'Define mutual inductance and its SI unit; find M for two coaxial loops with R ≫ r (2023-24 Q28); find the emf induced when the current in the other coil changes.', jee: 'M between loops of different shapes (the 2026 data has a circle in a square), coupled inductors, and energy with mutual coupling.', sim: 'induct' },
    { id: 'graphs', icon: '📈', name: 'Flux and emf graphs, and a rotating coil (the AC generator itself is Chapter 7)',
      idea: 'The emf is the negative slope of the flux–time graph. Read slopes to get the emf, and read areas under the current–time graph to get the change in flux. A coil spinning in a uniform field is the best example: its flux is a cosine and its emf is a sine.',
      f: [['ε = −N dΦ / dt', 'at any instant, minus N times the slope of the Φ–t graph'], ['N ΔΦ = R ∫ I dt', 'area under the I–t graph times R gives the flux change (2023-24 Q11)'], ['Φ = N B A cos ωt', 'coil turning at a steady ω, with the normal along B at t = 0'], ['ε = N B A ω sin ωt', 'emf of the rotating coil'], ['ε₀ = N B A ω', 'peak emf, reached when the plane of the coil is parallel to B'], ['ω = 2π f = 2π / T', 'angular speed, frequency and period']],
      rules: [['The emf is largest where the flux is zero and zero where the flux is largest', 'For the spinning coil the flux is greatest when the plane is square to B, but its slope there is zero.'],
        ['A flat part of a flux graph means zero emf, even if the flux is large', 'An emf needs a changing flux.'],
        ['A straight sloping line gives a constant emf with the sign of the slope; a curve gives an emf that changes with time', 'Read the slope in each time interval and draw the emf as steps.'],
        ['ε = NBAω sin ωt holds when the time is counted from the instant the coil is square to the field', 'If time is counted from when its plane is parallel to B, the emf is a cosine instead.']],
      hooks: [['“Emf is the slope, not the height”', 'Read the steepness of the flux graph, not how high it is.'], ['“Zero flux, peak emf”', 'With the plane of the coil parallel to B, the flux is zero but changing fastest.']],
      mist: ['Reading the height of a flux graph instead of its slope.', 'Forgetting that N multiplies the emf and the flux linkage.', 'Mixing up which instants give the peak emf and which give zero emf.'],
      board: 'Find the induced emf and current from a field–time graph and draw the current–time graph (2022-23 Q27); find the change in flux from a current–time graph (2023-24 Q11). The AC generator derivation is asked under Chapter 7 (2024-25 Q32).', jee: 'Emf when the area or the field changes with time, matching ε–t to Φ–t graphs, and rotating loops.', sim: 'graph' },
    { id: 'eddy', icon: '🌪️', name: 'Eddy currents (enrichment, beyond CBSE 2025-26)',
      idea: 'A block of metal in a changing magnetic field has loops of current swirling through it. These are eddy currents. By Lenz’s law they oppose the change, so they brake a moving magnet or conductor, and they heat the metal.',
      f: [['ε = −dΦ / dt', 'each swirl of current is driven by this emf'], ['P = ε² / R', 'heat in each eddy loop; laminating makes the loops smaller and raises their resistance, so the heating falls']],
      rules: [['Eddy currents oppose the change that causes them', 'A magnet dropped through a thick copper tube falls slowly; through a plastic tube it falls freely.'],
        ['Laminating a core (thin insulated sheets) cuts the eddy currents', 'Transformer and motor cores are laminated, with the sheets lying along the direction of the flux.'],
        ['The same effect helps in one place and hurts in another', 'Useful: induction furnace, magnetic braking, damping of a galvanometer coil. Harmful: heat lost in a transformer core.']],
      hooks: [['“Swirls in the metal: a brake and a heater”', 'Eddy currents act as a brake (Lenz’s law) and as a heater (I² R).']],
      mist: ['Saying that eddy currents flow only in coils.', 'Saying that a solid core and a laminated core carry the same eddy currents.'],
      board: 'Not in the CBSE 2025-26 syllabus text, but common in textbooks: know what they are, one use and one harm.', jee: 'Qualitative questions on a magnet falling through a tube, braking and levitation.', sim: 'faraday' }
  ];

  /* ------------------------------------------------------------------ simulations */
  var SIMS = [
    { id: 'flux', icon: '🌀', title: 'Flux through a loop', desc: 'Tilt a loop in a uniform field and see Φ = BA cos θ, with the loop seen edge-on and its projected area.' },
    { id: 'faraday', icon: '🧲', title: 'Magnet and coil (Faraday and Lenz)', desc: 'Move a magnet along the axis of a coil: the flux, the induced emf and current, and the pole the coil shows to the magnet.' },
    { id: 'motional', icon: '🛤️', title: 'Rod on rails (motional emf)', desc: 'Emf, current, magnetic force and power for a sliding rod, with the directions that follow Lenz’s law.' },
    { id: 'induct', icon: '🔗', title: 'Self and mutual induction', desc: 'The self-induced emf of a coil (energy is enrichment) and the mutual inductance of two coplanar loops.' },
    { id: 'graph', icon: '📈', title: 'Emf from the slope of the flux', desc: 'A rotating coil, or a field that changes in steps like the 2022-23 paper: flux on top, emf below.' },
    { id: 'lenz', icon: '🔄', title: 'Lenz’s law direction chooser', desc: 'Pick the field direction and whether it grows or shrinks, predict the induced current, then check.' }
  ];
  var S = { fB: 50, fA: 200, fth: 60, fN: 1,
    fp: -6, fv: 20, fn: 100, fR: 10, fmo: 'right', fmd: 'right',
    rB: 0.5, rl: 40, rv: 5, rR: 2, rBd: 'out', rvd: 'right',
    imode: 'self', icore: 'air', iN: 500, il: 25, iA: 10, iI: 2, idI: 50, mr: 1, mR: 10, mN1: 10, mN2: 10, mdI: 100,
    gmode: 'rot', gN: 50, gA: 100, gB: 200, gf: 10, gph: 60, gB0: 1, gr: 12, gR: 8.5, gt: 1.25,
    lB: 'out', lch: 'inc', lloop: 'closed', lans: 'hide' };
  var state = { tab: 'start', topic: 'flux', sim: 'flux' };

  function pills(name, items, cur, cls) { return items.map(function (x) { return '<button type="button" class="oc-pill ' + (cls || '') + '" data-pill="' + name + '" data-v="' + x[0] + '" aria-pressed="' + (String(x[0]) === String(cur)) + '">' + x[1] + '</button>'; }).join(''); }
  function slider(k, label, min, max, step, unit) { return '<label class="oc-mono" style="font-size:12px;display:flex;gap:10px;align-items:center;margin:6px 0">' + label + '<input type="range" data-k="' + k + '" min="' + min + '" max="' + max + '" step="' + step + '" value="' + S[k] + '" style="flex:1;max-width:320px"><b data-show="' + k + '">' + S[k] + '</b>' + (unit || '') + '</label>'; }
  function canvas(id, h) { return '<canvas id="' + id + '" style="width:100%;height:' + h + 'px;background:#fff;border:1px solid var(--line);border-radius:14px;display:block;touch-action:none;margin-bottom:8px"></canvas>'; }
  function ctx2d(id) { var c = $('#' + id); if (!c) return null; var d = window.devicePixelRatio || 1, w = c.clientWidth, h = c.clientHeight; if (c.width !== Math.round(w * d)) { c.width = Math.round(w * d); c.height = Math.round(h * d); } var g = c.getContext('2d'); g.setTransform(d, 0, 0, d, 0, 0); g.clearRect(0, 0, w, h); return { g: g, w: w, h: h, c: c }; }
  function arrow(g, x1, y1, x2, y2, col, wd) { var a = Math.atan2(y2 - y1, x2 - x1), hl = Math.min(10, Math.hypot(x2 - x1, y2 - y1) * 0.4); g.strokeStyle = g.fillStyle = col; g.lineWidth = wd || 2; g.setLineDash([]); g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke(); g.beginPath(); g.moveTo(x2, y2); g.lineTo(x2 - hl * Math.cos(a - 0.4), y2 - hl * Math.sin(a - 0.4)); g.lineTo(x2 - hl * Math.cos(a + 0.4), y2 - hl * Math.sin(a + 0.4)); g.closePath(); g.fill(); }
  function txt(g, s, x, y, col, al, font) { g.fillStyle = col || '#14213d'; g.font = font || '11px sans-serif'; g.textAlign = al || 'left'; g.fillText(s, x, y); }
  /* symbol for a field pointing out of the page (dot) or into it (cross) */
  function bsym(g, x, y, out, r, col) { g.strokeStyle = g.fillStyle = col || '#2a6be0'; g.lineWidth = 1.3; g.beginPath(); g.arc(x, y, r, 0, 7); g.stroke(); if (out) { g.beginPath(); g.arc(x, y, Math.max(1.2, r * 0.32), 0, 7); g.fill(); } else { var k = r * 0.65; g.beginPath(); g.moveTo(x - k, y - k); g.lineTo(x + k, y + k); g.moveTo(x - k, y + k); g.lineTo(x + k, y - k); g.stroke(); } }
  /* a circular current arrow: cw is clockwise as seen on the screen; the arrowhead sits at canvas angle phi */
  function circArrow(g, cx, cy, r, phi, cw, col, wd) { g.strokeStyle = col; g.lineWidth = wd || 2.5; g.setLineDash([]); g.beginPath(); g.arc(cx, cy, r, 0, 7); g.stroke(); var px = cx + r * Math.cos(phi), py = cy + r * Math.sin(phi), tx = cw ? -Math.sin(phi) : Math.sin(phi), ty = cw ? Math.cos(phi) : -Math.cos(phi); g.fillStyle = col; g.beginPath(); g.moveTo(px + tx * 8, py + ty * 8); g.lineTo(px - tx * 7 - ty * 8, py - ty * 7 + tx * 8); g.lineTo(px - tx * 7 + ty * 8, py - ty * 7 - tx * 8); g.closePath(); g.fill(); }
  function rerender() { var b = $('#simbody'); if (b) { b.innerHTML = SIM[state.sim].html(); SIM[state.sim].update(); } }
  var SIM = {};

  /* 1 · flux through a loop seen edge-on */
  function loopSide(g, cx, cy, th, L, normalLen) {
    var px = Math.sin(th), py = Math.cos(th);
    g.strokeStyle = '#14213d'; g.lineWidth = 5; g.lineCap = 'round'; g.beginPath(); g.moveTo(cx - L * px, cy - L * py); g.lineTo(cx + L * px, cy + L * py); g.stroke(); g.lineCap = 'butt';
    arrow(g, cx, cy, cx + normalLen * Math.cos(th), cy - normalLen * Math.sin(th), '#1a8f5a', 2.5);
  }
  SIM.flux = {
    html: function () { return slider('fB', 'field B (mT)', 1, 200, 1) + slider('fA', 'loop area A (cm²)', 10, 500, 10) + slider('fth', 'angle θ between B and the normal (°)', 0, 180, 5) + slider('fN', 'turns N', 1, 100, 1) + canvas('cv-fl', 230) + '<div class="oc-out" id="o-fl"></div>'; },
    update: function () {
      var o = $('#o-fl'), C = ctx2d('cv-fl'); if (!o || !C) return; var g = C.g, W = C.w, H = C.h, B = S.fB * 1e-3, A = S.fA * 1e-4, N = S.fN, th = S.fth * Math.PI / 180, c = cs(S.fth)[0], phi = B * A * c, i, cx = W * 0.45, cy = H / 2, L = Math.min(72, H * 0.32);
      for (i = 0; i < 5; i++) arrow(g, 14, 22 + i * (H - 44) / 4, W - 14, 22 + i * (H - 44) / 4, 'rgba(42,107,224,.45)', 1.5);
      txt(g, 'B', W - 26, 16, '#2a6be0', 'left', 'bold 12px sans-serif');
      loopSide(g, cx, cy, th, L, 62);
      txt(g, 'n', cx + 70 * Math.cos(th) - 3, cy - 70 * Math.sin(th) + 4, '#1a8f5a', 'left', 'bold 12px sans-serif');
      if (S.fth > 0) { g.strokeStyle = '#ff6b0a'; g.lineWidth = 1.8; g.beginPath(); g.arc(cx, cy, 30, 0, -th, true); g.stroke(); txt(g, 'θ', cx + 42 * Math.cos(th / 2) - 3, cy - 42 * Math.sin(th / 2) + 4, '#c2410c', 'left', 'bold 12px sans-serif'); }
      var half = L * Math.abs(Math.cos(th)); if (half > 0.5) { var bx = Math.min(W - 40, cx + 100); g.strokeStyle = '#ff6b0a'; g.lineWidth = 4; g.beginPath(); g.moveTo(bx, cy - half); g.lineTo(bx, cy + half); g.stroke(); txt(g, 'A|cos θ|', bx - 22, cy + L + 18, '#c2410c'); }
      txt(g, 'loop seen edge-on; n is the normal to its plane', 12, H - 8, '#5b6785');
      o.innerHTML = '<div class="oc-eq">Φ = B A cos θ = ' + sci(B) + ' T × ' + sci(A) + ' m² × ' + sci(c, 3) + ' = <b>' + fs(phi, B * A) + ' Wb</b>' + (N > 1 ? ' · flux linkage N Φ = ' + N + ' × ' + fs(phi, B * A) + ' = <b>' + fs(N * phi, B * A * N) + ' Wb</b>' : '') + '</div>' +
        '<p class="oc-why">' + (S.fth === 0 ? 'θ = 0°: the field is along the normal, the loop faces the field squarely and the flux is at its maximum, BA.' : S.fth === 90 ? 'θ = 90°: the field runs along the plane of the loop and passes through none of it, so the flux is zero even though B is not.' : S.fth === 180 ? 'θ = 180°: the field now enters the other face, so the flux is −BA: the same size, opposite sign.' : S.fth > 90 ? 'θ is more than 90°: the field enters the other face of the loop, so the flux is negative.' : 'Only the part of B along the normal counts: B cos θ. Equivalently, the loop catches the field like a window of area A cos θ.') + '</p><p class="oc-small">If B, A or θ changes with time the flux changes and an emf is induced: these are the three ways to induce an emf.</p>';
    }
  };

  /* 2 · magnet moving along the axis of a coil.
     Model: a small magnet of dipole moment m = 1 A m² on the axis of a coil of radius a = 3 cm. Its flux through the coil is
     Φ(z) = μ₀ m a² / (2 (a² + z²)^(3/2)) taken along the magnet’s own axis; positive means along +x when the N pole points to +x. */
  var A_COIL = 0.03, M_MAG = 1;
  function gf(z) { var u = z / A_COIL; return Math.pow(1 + u * u, -1.5); }
  function dgf(z) { var u = z / A_COIL; return -3 * u / A_COIL * Math.pow(1 + u * u, -2.5); }
  SIM.faraday = {
    html: function () { return '<div class="oc-ctl"><label>The magnet’s north pole points</label>' + pills('fmo', [['right', 'to the right'], ['left', 'to the left']], S.fmo, 'or') + '<label>The magnet moves</label>' + pills('fmd', [['right', 'to the right'], ['left', 'to the left']], S.fmd, 'or') + '</div>' + slider('fp', 'magnet position from the coil’s centre (cm, left is negative)', -10, 10, 0.5) + slider('fv', 'speed v (cm/s)', 1, 100, 1) + slider('fn', 'turns N', 1, 500, 1) + slider('fR', 'coil circuit resistance R (Ω)', 1, 100, 1) + canvas('cv-fa', 150) + canvas('cv-fb', 150) + '<div class="oc-out" id="o-fa"></div>'; },
    update: function () {
      var o = $('#o-fa'), C = ctx2d('cv-fa'), D = ctx2d('cv-fb'); if (!o || !C || !D) return; var g = C.g, W = C.w, H = C.h, s = S.fmo === 'right' ? 1 : -1, d = S.fmd === 'right' ? 1 : -1, zc = S.fp, z = zc / 100, v = S.fv / 100, N = S.fn, R = S.fR, i;
      var Pk = MU0 * M_MAG / (2 * A_COIL), Phi = s * Pk * gf(z), emfAt = function (zz) { return -N * s * Pk * dgf(zz) * d * v; }, emf = emfAt(z), cur = emf / R, cx = W / 2, cy = H / 2, pxcm = Math.min(W * 0.8 / 20, 14), ry = A_COIL * 100 * pxcm, mx = cx + zc * pxcm, hl = 2.2 * pxcm;
      /* the schematic */
      g.strokeStyle = '#14213d'; g.lineWidth = 3; g.beginPath(); g.ellipse(cx, cy, 7, ry, 0, 0, 7); g.stroke();
      if (emf !== 0) { bsym(g, cx, cy - ry, emf > 0, 7, '#c2410c'); bsym(g, cx, cy + ry, emf < 0, 7, '#c2410c'); }
      g.fillStyle = s > 0 ? '#e5484d' : '#2a6be0'; g.fillRect(mx - hl, cy - 9, hl, 18); g.fillStyle = s > 0 ? '#2a6be0' : '#e5484d'; g.fillRect(mx, cy - 9, hl, 18);
      txt(g, s > 0 ? 'S' : 'N', mx - hl / 2, cy + 4, '#fff', 'center', 'bold 12px sans-serif'); txt(g, s > 0 ? 'N' : 'S', mx + hl / 2, cy + 4, '#fff', 'center', 'bold 12px sans-serif');
      arrow(g, mx, cy - 24, mx + d * 38, cy - 24, '#1a8f5a', 2.5); txt(g, 'v', mx + d * 44 - 3, cy - 20, '#1a8f5a', 'left', 'bold 12px sans-serif');
      var inducedB = emf > 0 ? 1 : -1;
      if (emf !== 0) { txt(g, inducedB < 0 ? 'N' : 'S', cx - 26, cy + 4, '#c2410c', 'center', 'bold 13px sans-serif'); txt(g, inducedB < 0 ? 'S' : 'N', cx + 26, cy + 4, '#c2410c', 'center', 'bold 13px sans-serif'); }
      txt(g, 'coil edge-on: ⊙ toward you, ⊗ away; orange N, S: its faces', 8, H - 6, '#5b6785', 'left', '10.5px sans-serif');
      /* the graphs of flux and emf against position */
      var G = D.g, DW = D.w, DH = D.h, x0 = 44, x1 = DW - 12, ym = DH / 2, amp = DH / 2 - 18, emax = 0, zz, e;
      for (i = 0; i <= 80; i++) { zz = (-10 + i * 0.25) / 100; emax = Math.max(emax, Math.abs(emAt2(zz))); } function emAt2(q) { return emfAt(q); }
      var X = function (zcm) { return x0 + (zcm + 10) / 20 * (x1 - x0); };
      G.strokeStyle = '#ccd3e3'; G.lineWidth = 1; G.beginPath(); G.moveTo(x0, ym); G.lineTo(x1, ym); G.moveTo(X(0), 8); G.lineTo(X(0), DH - 8); G.stroke();
      G.lineWidth = 2.5; G.strokeStyle = '#2a6be0'; G.beginPath(); for (i = 0; i <= 80; i++) { zz = -10 + i * 0.25; var yy = ym - s * gf(zz / 100) * amp; if (i) G.lineTo(X(zz), yy); else G.moveTo(X(zz), yy); } G.stroke();
      G.strokeStyle = '#ff6b0a'; G.beginPath(); for (i = 0; i <= 80; i++) { zz = -10 + i * 0.25; var ye = ym - emAt2(zz / 100) / emax * amp; if (i) G.lineTo(X(zz), ye); else G.moveTo(X(zz), ye); } G.stroke();
      G.fillStyle = '#e5484d'; G.beginPath(); G.arc(X(zc), ym - s * gf(z) * amp, 5, 0, 7); G.fill(); G.beginPath(); G.arc(X(zc), ym - emf / emax * amp, 5, 0, 7); G.fill();
      txt(G, 'flux Φ (blue)', x0 + 4, 14, '#2a6be0'); txt(G, 'emf ε (orange)', x0 + 100, 14, '#c2410c'); txt(G, 'magnet position (cm); 0 is the coil’s centre', (x0 + x1) / 2 + 40, DH - 4, '#5b6785', 'center'); txt(G, '−10', x0, DH - 4, '#5b6785', 'center'); txt(G, '+10', x1, DH - 4, '#5b6785', 'center');
      /* the readout */
      var msg;
      if (emf === 0) msg = 'The magnet is centred in the coil: the flux is largest in size (its sign depends on the pole facing) and, for an instant, is not changing, so ε = 0. The emf is zero at the middle and changes sign there.';
      else {
        var nearFace = z < 0 ? 'left' : 'right', coilPole = nearFace === 'left' ? (inducedB < 0 ? 'N' : 'S') : (inducedB < 0 ? 'S' : 'N');
        var magPole = z < 0 ? (s > 0 ? 'N' : 'S') : (s > 0 ? 'S' : 'N'), approaching = z * d < 0, like = coilPole === magPole;
        msg = 'Seen from the coil’s right-hand side the induced current is ' + (emf > 0 ? 'counter-clockwise' : 'clockwise') + ' (from the left it looks the opposite way). The coil’s ' + nearFace + ' face, the one nearer the magnet, becomes a ' + coilPole + ' pole and the magnet’s nearer pole is ' + magPole + '. ' + (like ? 'Like poles face each other and repel' : 'Unlike poles face each other and attract') + ': the magnet is ' + (approaching ? 'approaching and is pushed back' : 'moving away and is held back') + ', so the force on it always opposes its motion (Lenz’s law).';
      }
      o.innerHTML = '<div class="oc-eq">Φ at the coil = ' + fs(Phi, Pk) + ' Wb per turn · ε = −N dΦ/dt = <b>' + fs(emf, emax) + ' V</b> · I = ε/R = <b>' + fs(cur, emax / R) + ' A</b></div><p class="oc-why">' + msg + '</p><p class="oc-small">Model: a small magnet of moment 1 A m² on the axis of a coil of radius 3 cm. The flux is largest at the centre, so the emf is largest on either side of it and its sign flips as the magnet passes through. Faster motion or more turns give a bigger emf. Positive emf here means a current that is counter-clockwise when viewed from the right.</p>';
    }
  };

  /* 3 · rod on rails */
  SIM.motional = {
    html: function () { return '<div class="oc-ctl"><label>Magnetic field</label>' + pills('rBd', [['out', 'out of the page'], ['in', 'into the page']], S.rBd, 'or') + '<label>The rod moves</label>' + pills('rvd', [['right', 'to the right'], ['left', 'to the left']], S.rvd, 'or') + '</div>' + slider('rB', 'field B (T)', 0.1, 1.5, 0.1) + slider('rl', 'rod length l (cm)', 10, 60, 1) + slider('rv', 'speed v (m/s)', 0.5, 10, 0.5) + slider('rR', 'total resistance R (Ω)', 0.5, 10, 0.5) + canvas('cv-mo', 250) + '<div class="oc-out" id="o-mo"></div>'; },
    update: function () {
      var o = $('#o-mo'), C = ctx2d('cv-mo'); if (!o || !C) return; var g = C.g, W = C.w, H = C.h, B = S.rB, l = S.rl / 100, v = S.rv, R = S.rR, sB = S.rBd === 'out' ? 1 : -1, sv = S.rvd === 'right' ? 1 : -1;
      var emf = B * l * v, I = emf / R, F = B * I * l, Pm = F * v, Ph = I * I * R, prod = sB * sv, cw = prod > 0;
      var cy = H / 2, lpx = 90 + (S.rl - 10) / 50 * 50, top = cy - lpx / 2, bot = cy + lpx / 2, x0 = Math.min(70, W * 0.18), x1 = W - 20, xr = x0 + (x1 - x0) * 0.6, xm = (x0 + xr) / 2, i, j;
      for (i = x0 + 26; i < x1; i += 36) for (j = top - 26; j <= bot + 26; j += 36) bsym(g, i, j, sB > 0, 5, 'rgba(42,107,224,.55)');
      g.strokeStyle = '#14213d'; g.lineWidth = 2.5; g.beginPath(); g.moveTo(x0, top); g.lineTo(x1, top); g.moveTo(x0, bot); g.lineTo(x1, bot); g.moveTo(x0, top); g.lineTo(x0, cy - 16); g.moveTo(x0, cy + 16); g.lineTo(x0, bot); g.stroke();
      g.fillStyle = '#fff'; g.fillRect(x0 - 8, cy - 16, 16, 32); g.strokeRect(x0 - 8, cy - 16, 16, 32); txt(g, 'R', x0 - 22, cy + 4, '#14213d', 'right', 'bold 12px sans-serif');
      g.strokeStyle = '#c2410c'; g.lineWidth = 6; g.lineCap = 'round'; g.beginPath(); g.moveTo(xr, top); g.lineTo(xr, bot); g.stroke(); g.lineCap = 'butt';
      txt(g, '+', xr + 10, (cw ? bot : top) + 4, '#c2410c', 'left', 'bold 14px sans-serif'); txt(g, '−', xr + 10, (cw ? top : bot) + 4, '#5b6785', 'left', 'bold 14px sans-serif');
      var cc = '#e5484d';
      if (cw) { arrow(g, xm - 14, top, xm + 14, top, cc, 3.5); arrow(g, xr - 12, cy - 16, xr - 12, cy + 16, cc, 3.5); arrow(g, xm + 14, bot, xm - 14, bot, cc, 3.5); arrow(g, x0, (cy + bot) / 2 + 10, x0, (cy + bot) / 2 - 10, cc, 3.5); }
      else { arrow(g, xm + 14, top, xm - 14, top, cc, 3.5); arrow(g, xr - 12, cy + 16, xr - 12, cy - 16, cc, 3.5); arrow(g, xm - 14, bot, xm + 14, bot, cc, 3.5); arrow(g, x0, (cy + bot) / 2 - 10, x0, (cy + bot) / 2 + 10, cc, 3.5); }
      arrow(g, xr + sv * 10, cy, xr + sv * 54, cy, '#14213d', 3); txt(g, 'v', xr + sv * 62 - 3, cy + 4, '#14213d', 'left', 'bold 12px sans-serif');
      arrow(g, xr - sv * 10, cy + 28, xr - sv * 54, cy + 28, '#e5484d', 3); txt(g, 'magnetic force', xr - sv * 58 - (sv > 0 ? 78 : -4), cy + 32, '#e5484d');
      arrow(g, xr + sv * 10, cy - 28, xr + sv * 54, cy - 28, '#1a8f5a', 3); txt(g, 'your pull', xr + sv * 58 - (sv > 0 ? 0 : 52), cy - 32, '#1a8f5a');
      txt(g, 'B ' + (sB > 0 ? 'out of the page (dots)' : 'into the page (crosses)') + ' · red arrows: current', 8, H - 8, '#5b6785');
      var grow = sv > 0;
      o.innerHTML = '<div class="oc-eq">ε = B l v = ' + sci(B) + ' × ' + sci(l) + ' × ' + sci(v) + ' = <b>' + sci(emf) + ' V</b> · I = ε/R = <b>' + sci(I) + ' A</b></div><div class="oc-eq" style="margin-top:6px">Force on the rod F = B I l = B²l²v/R = <b>' + sci(F) + ' N</b> · power you supply F v = <b>' + sci(Pm) + ' W</b> · heat I²R = <b>' + sci(Ph) + ' W</b> (equal) · rate of change of flux = B l v = ' + sci(emf) + ' Wb/s</div>' +
        '<p class="oc-why">The loop area is ' + (grow ? 'growing' : 'shrinking') + ', so the flux ' + (sB > 0 ? 'out of' : 'into') + ' the page ' + (grow ? 'grows' : 'shrinks') + '. By Lenz’s law the induced field must be ' + ((sB > 0) === grow ? 'into' : 'out of') + ' the page, which needs a ' + (cw ? 'clockwise' : 'counter-clockwise') + ' current: ' + (cw ? 'down' : 'up') + ' the rod. Check with v × B: it points ' + (cw ? 'down' : 'up') + ' the page. The force on the rod is then against v, and you must pull with an equal force to keep the speed steady.</p><p class="oc-small">The rails and the rod are taken to have no resistance of their own (R is the whole circuit), the field is uniform, and B, the rod and v are mutually perpendicular. Doubling v doubles the emf, the current and the force, and makes the power four times larger.</p>';
    }
  };

  /* 4 · self and mutual induction */
  SIM.induct = {
    html: function () {
      var h = '<div class="oc-ctl"><label>Induction</label>' + pills('imode', [['self', 'Self-induction in a solenoid'], ['mutual', 'Mutual induction of two loops']], S.imode, 'or') + '</div>';
      if (S.imode === 'self') h += '<div class="oc-ctl"><label>Core</label>' + pills('icore', [['air', 'Air core'], ['iron', 'Iron-like core (μr taken as 200)']], S.icore, 'or') + '</div>' + slider('iN', 'turns N', 100, 2000, 100) + slider('il', 'length l (cm)', 10, 50, 1) + slider('iA', 'cross-section area A (cm²)', 1, 50, 1) + slider('iI', 'current I (A)', 0, 5, 0.1) + slider('idI', 'rate of change of current dI/dt (A/s, negative means falling)', -100, 100, 10);
      else h += slider('mr', 'small loop radius r (cm)', 0.5, 3, 0.5) + slider('mR', 'large loop radius R (cm)', 5, 30, 1) + slider('mN1', 'turns of the large coil N₁', 1, 50, 1) + slider('mN2', 'turns of the small coil N₂', 1, 50, 1) + slider('mdI', 'rate of change of current in the large coil dI₁/dt (A/s, negative means falling)', -200, 200, 10);
      return h + canvas('cv-in', 230) + '<div class="oc-out" id="o-in"></div>';
    },
    update: function () {
      var o = $('#o-in'), C = ctx2d('cv-in'); if (!o || !C) return; var g = C.g, W = C.w, H = C.h, cy = H / 2, i;
      if (S.imode === 'self') {
        var mur = S.icore === 'iron' ? 200 : 1, N = S.iN, l = S.il / 100, A = S.iA * 1e-4, I = S.iI, dI = S.idI, L = MU0 * mur * N * N * A / l, emf = L * Math.abs(dI), U = L * I * I / 2, NPhi = L * I;
        var xa = W * 0.28, xb = W * 0.72;
        if (S.icore === 'iron') { g.fillStyle = '#cfd6e6'; g.fillRect(xa, cy - 26, xb - xa, 52); }
        g.strokeStyle = '#14213d'; g.lineWidth = 2.5; for (i = 0; i < 12; i++) { var xx = xa + 8 + i * (xb - xa - 16) / 11; g.beginPath(); g.ellipse(xx, cy, 6, 34, 0, 0, 7); g.stroke(); }
        g.beginPath(); g.moveTo(10, cy + 34); g.lineTo(xa + 2, cy + 34); g.moveTo(xb - 2, cy + 34); g.lineTo(W - 10, cy + 34); g.stroke();
        if (I > 0) { arrow(g, 18, cy + 34, xa - 8, cy + 34, '#2a6be0', 3); txt(g, 'I', 18, cy + 52, '#2a6be0', 'left', 'bold 12px sans-serif'); } else txt(g, 'I = 0', 18, cy + 52, '#2a6be0');
        if (dI > 0) { arrow(g, xb, cy - 56, xa, cy - 56, '#e5484d', 3); txt(g, 'self-induced emf acts against the current: it opposes the rise', xa, cy - 66, '#e5484d'); }
        else if (dI < 0) { arrow(g, xa, cy - 56, xb, cy - 56, '#e5484d', 3); txt(g, 'self-induced emf acts along the current: it opposes the fall', xa, cy - 66, '#e5484d'); }
        else txt(g, 'dI/dt = 0: no self-induced emf', xa, cy - 62, '#5b6785');
        o.innerHTML = '<div class="oc-eq">L = μ₀μ<sub>r</sub>N²A/l = <b>' + sci(L) + ' H</b> · flux linkage NΦ = L I = ' + fs(NPhi, L * 5) + ' Wb · ε = L dI/dt = <b>' + fs(emf, L * 100) + ' V</b> in size · stored energy U = ½ L I² = <b>' + fs(U, L * 25) + ' J</b></div>' +
          '<p class="oc-why">' + (dI === 0 ? 'The current is steady, so the flux is steady and there is no self-induced emf, however large I is.' : dI > 0 ? 'The current is rising. The emf opposes the rise, so the current cannot jump: the coil acts as electrical inertia.' : 'The current is falling. The emf acts in the direction of the current and tries to keep it going.') + (S.icore === 'iron' ? ' An iron core multiplies L by the relative permeability, here taken as 200 only for illustration.' : '') + '</p><p class="oc-small">The formula for L of a long solenoid and the stored energy are enrichment, beyond CBSE 2025-26. The idea that ε = −L dI/dt is in the syllabus. Real iron saturates, so its μr falls at large current.</p>';
      } else {
        var r = S.mr / 100, Rr = S.mR / 100, M = MU0 * S.mN1 * S.mN2 * Math.PI * r * r / (2 * Rr), dI1 = S.mdI, e2 = M * Math.abs(dI1), cxx = W * 0.3, RP = Math.min(95, H * 0.4), rp = Math.max(4, RP * r / Rr);
        g.strokeStyle = '#14213d'; g.lineWidth = 2.5; g.beginPath(); g.arc(cxx, cy, RP, 0, 7); g.stroke(); g.lineWidth = 2; g.beginPath(); g.arc(cxx, cy, rp, 0, 7); g.stroke();
        arrow(g, cxx + 30, cy - RP, cxx - 6, cy - RP, '#2a6be0', 3.5); txt(g, 'I₁ (counter-clockwise)', cxx - 64, cy - RP - 8, '#2a6be0'); bsym(g, cxx, cy, true, 4, '#2a6be0');
        txt(g, 'B₁ out of the page at the centre', cxx - RP + 4, cy + RP + 14, '#5b6785');
        var ex = W * 0.78, er = 40; txt(g, 'small loop, enlarged', ex, cy - er - 12, '#14213d', 'center');
        g.strokeStyle = '#14213d'; g.lineWidth = 2; g.beginPath(); g.arc(ex, cy, er, 0, 7); g.stroke();
        if (dI1 !== 0) { circArrow(g, ex, cy, er, -Math.PI / 2, dI1 > 0, '#e5484d', 3); }
        txt(g, dI1 === 0 ? 'no induced current' : dI1 > 0 ? 'induced current: clockwise' : 'induced current: counter-clockwise', ex, cy + er + 18, '#e5484d', 'center');
        o.innerHTML = '<div class="oc-eq">M = μ₀N₁N₂πr²/(2R) = <b>' + sci(M) + ' H</b> · |ε₂| = M |dI₁/dt| = <b>' + fs(e2, M * 200) + ' V</b></div>' +
          '<p class="oc-why">' + (dI1 === 0 ? 'The current in the large coil is steady, so the flux through the small coil is steady and nothing is induced.' : dI1 > 0 ? 'The counter-clockwise current is growing, so the field out of the page through the small loop is growing. The small loop opposes that by carrying a clockwise current.' : 'The current is falling, so the field out of the page through the small loop is shrinking. The small loop opposes that by carrying a counter-clockwise current, which adds to the field.') + '</p>' +
          (Rr < 5 * r ? '<div class="oc-note">R is less than 5 times r, so the field of the large loop is not very uniform over the small loop and the formula is only roughly right. The board question uses R ≫ r.</div>' : '') + '<p class="oc-small">Method: B₁ at the centre = μ₀N₁I₁/2R; flux linked with the small coil = N₂ B₁ π r²; M = flux linkage / I₁. If you swap the coils, M is the same. The two loops are coplanar with a common centre.</p>';
      }
    }
  };

  /* 5 · emf from the slope of the flux */
  function panel(g, x0, x1, yt, yb, ymin, ymax, xmin, xmax, fn, col, label, xm, n) {
    var X = function (x) { return x0 + (x - xmin) / (xmax - xmin) * (x1 - x0); }, Y = function (y) { return yb - (y - ymin) / (ymax - ymin) * (yb - yt); }, i;
    g.strokeStyle = '#14213d'; g.lineWidth = 1.2; g.setLineDash([]); g.beginPath(); g.moveTo(x0, yt); g.lineTo(x0, yb); g.stroke();
    if (ymin < 0 && ymax > 0) { g.strokeStyle = '#ccd3e3'; g.beginPath(); g.moveTo(x0, Y(0)); g.lineTo(x1, Y(0)); g.stroke(); } else { g.strokeStyle = '#14213d'; g.beginPath(); g.moveTo(x0, yb); g.lineTo(x1, yb); g.stroke(); }
    g.strokeStyle = col; g.lineWidth = 2.5; g.beginPath(); for (i = 0; i <= n; i++) { var x = xmin + (xmax - xmin) * i / n, y = fn(x); if (i) g.lineTo(X(x), Y(y)); else g.moveTo(X(x), Y(y)); } g.stroke();
    g.fillStyle = '#e5484d'; g.beginPath(); g.arc(X(xm), Y(fn(xm)), 5, 0, 7); g.fill(); txt(g, label, x0 + 6, yt - 5, col, 'left', 'bold 11px sans-serif');
    return X;
  }
  SIM.graph = {
    html: function () {
      var h = '<div class="oc-ctl"><label>Situation</label>' + pills('gmode', [['rot', 'Coil rotating in a uniform field'], ['bt', 'Field changing in steps (like the 2022-23 paper)']], S.gmode, 'or') + '</div>';
      if (S.gmode === 'rot') h += slider('gN', 'turns N', 1, 200, 1) + slider('gA', 'coil area A (cm²)', 10, 500, 10) + slider('gB', 'field B (mT)', 10, 500, 10) + slider('gf', 'frequency f (Hz)', 1, 100, 1) + slider('gph', 'angle ωt turned from the starting position (°)', 0, 360, 5);
      else h += slider('gB0', 'peak field B₀ (T)', 0.1, 2, 0.1) + slider('gr', 'loop radius (cm)', 2, 20, 1) + slider('gR', 'loop resistance R (Ω)', 1, 20, 0.5) + slider('gt', 'time marker t (s)', 0.25, 5.75, 0.5);
      return h + canvas('cv-g1', 130) + canvas('cv-g2', 250) + '<div class="oc-out" id="o-g"></div>';
    },
    update: function () {
      var o = $('#o-g'), C = ctx2d('cv-g1'), D = ctx2d('cv-g2'); if (!o || !C || !D) return; var g = C.g, W = C.w, H = C.h, G = D.g, DW = D.w, DH = D.h, i;
      var x0 = 44, x1 = DW - 14, p1t = 26, p1b = 104, p2t = 142, p2b = 218, X;
      if (S.gmode === 'rot') {
        var N = S.gN, A = S.gA * 1e-4, B = S.gB * 1e-3, f = S.gf, ph = S.gph, om = 2 * Math.PI * f, P0 = N * B * A, e0 = P0 * om, c = cs(ph), phi = P0 * c[0], emf = e0 * c[1], Tt = 1 / f, tt = ph / 360 * Tt;
        for (i = 0; i < 3; i++) arrow(g, 10, 24 + i * 40, W - 10, 24 + i * 40, 'rgba(42,107,224,.4)', 1.5); txt(g, 'B', W - 22, 14, '#2a6be0', 'left', 'bold 12px sans-serif');
        loopSide(g, W / 2, H / 2, ph * Math.PI / 180, 44, 34); txt(g, 'coil seen edge-on, normal n turns with the coil', 8, H - 6, '#5b6785');
        X = panel(G, x0, x1, p1t, p1b, -P0, P0, 0, 360, function (x) { return P0 * cs(x)[0]; }, '#2a6be0', 'flux Φ = NBA cos ωt (peak ' + sci(P0) + ' Wb)', ph, 240);
        panel(G, x0, x1, p2t, p2b, -e0, e0, 0, 360, function (x) { return e0 * cs(x)[1]; }, '#ff6b0a', 'emf ε = NBAω sin ωt (peak ' + sci(e0) + ' V)', ph, 240);
        [0, 90, 180, 270, 360].forEach(function (a) { txt(G, a + '°', X(a), DH - 18, '#5b6785', 'center'); }); txt(G, 'ωt', (x0 + x1) / 2, DH - 4, '#5b6785', 'center');
        G.strokeStyle = 'rgba(229,72,77,.5)'; G.setLineDash([4, 4]); G.lineWidth = 1; G.beginPath(); G.moveTo(X(ph), p1t); G.lineTo(X(ph), p2b); G.stroke(); G.setLineDash([]);
        o.innerHTML = '<div class="oc-eq">ε₀ = N B A ω = ' + sci(N) + ' × ' + sci(B) + ' × ' + sci(A) + ' × ' + sci(om) + ' = <b>' + sci(e0) + ' V</b> · period T = 1/f = ' + sci(Tt) + ' s</div><div class="oc-eq" style="margin-top:6px">At ωt = ' + ph + '° (t = ' + fs(tt, Tt) + ' s): Φ = <b>' + fs(phi, P0) + ' Wb</b> · ε = <b>' + fs(emf, e0) + ' V</b></div><p class="oc-why">' + (ph % 180 === 0 ? 'The coil is square to the field: the flux is at its extreme value but its slope is zero, so the emf is zero.' : ph % 180 === 90 ? 'The plane of the coil is parallel to B: the flux is zero but it is changing fastest, so the emf is at its peak.' : 'The emf at any instant is minus the slope of the flux curve above. The curve is steepest where the flux crosses zero.') + '</p><p class="oc-small">The sign of ε depends on the sense you choose for the normal. The emf of a spinning coil is an alternating emf: the generator itself and its current belong to Chapter 7.</p>';
      } else {
        var B0 = S.gB0, rr = S.gr / 100, R = S.gR, t = S.gt, Ar = Math.PI * rr * rr, Bt = function (x) { return x < 2 ? B0 * x / 2 : x <= 4 ? B0 : B0 * (6 - x) / 2; }, slope = function (x) { return x < 2 ? B0 / 2 : x <= 4 ? 0 : -B0 / 2; }, e = function (x) { return -Ar * slope(x); }, emax = Ar * B0 / 2;
        var cxx = W * 0.3, rl = 40, ee = e(t), I = ee / R;
        for (i = -2; i <= 2; i++) for (var j = -1; j <= 1; j++) if (Math.abs(Math.hypot(i * 28, j * 36) - 40) > 12) bsym(g, cxx + i * 28, H / 2 + j * 36, true, Bt(t) / B0 > 0.5 ? 6 : 4, 'rgba(42,107,224,.55)');
        g.strokeStyle = '#14213d'; g.lineWidth = 2.5; g.beginPath(); g.arc(cxx, H / 2, rl, 0, 7); g.stroke(); if (ee !== 0) circArrow(g, cxx, H / 2, rl, -Math.PI / 2, ee < 0, '#e5484d', 3);
        txt(g, 'B out of the page (dots); ' + (ee < 0 ? 'rising: current clockwise' : ee > 0 ? 'falling: current counter-clockwise' : 'steady: no current'), W * 0.56, H / 2 - 10, '#14213d'); txt(g, 'loop: radius ' + sci(rr * 100, 3) + ' cm, area ' + sci(Ar) + ' m²', W * 0.56, H / 2 + 12, '#5b6785');
        X = panel(G, x0, x1, p1t, p1b, 0, B0 * 1.1, 0, 6, Bt, '#2a6be0', 'field B (T) against time, peak ' + sci(B0), t, 600);
        panel(G, x0, x1, p2t, p2b, -emax * 1.15, emax * 1.15, 0, 6, e, '#ff6b0a', 'emf ε = −A dB/dt (V), between ±' + sci(emax), t, 600);
        [0, 1, 2, 3, 4, 5, 6].forEach(function (a) { txt(G, a, X(a), DH - 18, '#5b6785', 'center'); }); txt(G, 'time t (s)', (x0 + x1) / 2, DH - 4, '#5b6785', 'center');
        G.strokeStyle = 'rgba(229,72,77,.5)'; G.setLineDash([4, 4]); G.lineWidth = 1; G.beginPath(); G.moveTo(X(t), p1t); G.lineTo(X(t), p2b); G.stroke(); G.setLineDash([]);
        o.innerHTML = '<div class="oc-eq">At t = ' + t + ' s: B = <b>' + sci(Bt(t)) + ' T</b> · flux Φ = B A = ' + sci(Bt(t) * Ar) + ' Wb · slope dB/dt = ' + sci(slope(t)) + ' T/s</div><div class="oc-eq" style="margin-top:6px">ε = −A dB/dt = <b>' + sci(ee) + ' V</b> · I = ε/R = <b>' + sci(I) + ' A</b>' + (ee < 0 ? ' (negative: clockwise when the normal is out of the page)' : ee > 0 ? ' (positive: counter-clockwise)' : '') + '</div>' +
          '<p class="oc-why">' + (slope(t) === 0 ? 'The field is steady, so the flux is steady and the emf is zero even though the flux is large.' : 'The emf is constant while the field changes at a steady rate and it jumps when the slope changes. The current graph has the same shape as the emf graph, divided by R.') + '</p><p class="oc-small">The 2022-23 sample paper (Q27) used a loop of radius 12 cm and resistance 8.5 Ω with B rising to 1 T in 2 s, steady for 2 s, then falling to 0 in 2 s. Those are the starting values here: |I| is about 2.7 mA, and about 2.6 mA in the sample paper’s rounded working. The time marker avoids the corners at 2 s and 4 s, where the slope is not defined.</p>';
      }
    }
  };

  /* 6 · Lenz's law direction chooser */
  SIM.lenz = {
    html: function () { return '<div class="oc-ctl"><label>The original field B through the loop points</label>' + pills('lB', [['out', 'out of the page'], ['in', 'into the page']], S.lB, 'or') + '<label>The field is</label>' + pills('lch', [['inc', 'getting stronger'], ['dec', 'getting weaker']], S.lch, 'or') + '<label>The loop</label>' + pills('lloop', [['closed', 'closed'], ['open', 'cut open (a gap)']], S.lloop, 'or') + '<label>Answer</label>' + pills('lans', [['hide', 'Hide: I will predict first'], ['show', 'Show the answer']], S.lans, 'or') + '</div>' + canvas('cv-le', 250) + '<div class="oc-out" id="o-le"></div>'; },
    update: function () {
      var o = $('#o-le'), C = ctx2d('cv-le'); if (!o || !C) return; var g = C.g, W = C.w, H = C.h, b = S.lB === 'out' ? 1 : -1, ch = S.lch === 'inc' ? 1 : -1, dPhi = b * ch, indOut = -dPhi > 0, cw = !indOut, cx = Math.min(W * 0.3, 150), cy = H / 2, R = 70, i, j, open = S.lloop === 'open', show = S.lans === 'show';
      var sp = S.lch === 'inc' ? 26 : 44, rad = S.lch === 'inc' ? 5.5 : 3.5;
      for (i = cx - 120; i <= cx + 120; i += sp) for (j = cy - 100; j <= cy + 100; j += sp) bsym(g, i, j, b > 0, rad, 'rgba(42,107,224,.5)');
      g.fillStyle = 'rgba(255,255,255,.85)'; g.beginPath(); g.arc(cx, cy, R, 0, 7); g.fill();
      g.strokeStyle = '#14213d'; g.lineWidth = 3; g.beginPath(); if (open) g.arc(cx, cy, R, 0.25, 2 * Math.PI - 0.25); else g.arc(cx, cy, R, 0, 7); g.stroke();
      for (i = cx - 40; i <= cx + 40; i += sp) for (j = cy - 40; j <= cy + 40; j += sp) if (Math.hypot(i - cx, j - cy) < R - 14) bsym(g, i, j, b > 0, rad, '#2a6be0');
      txt(g, 'original B ' + (b > 0 ? 'out of' : 'into') + ' the page, getting ' + (ch > 0 ? 'stronger' : 'weaker'), 8, 14, '#2a6be0');
      var tx = Math.min(W * 0.6, cx + 150);
      if (!show) { txt(g, 'Predict: which way does the induced', tx, cy - 14, '#14213d', 'left', '13px sans-serif'); txt(g, 'current flow, and which way does', tx, cy + 4, '#14213d', 'left', '13px sans-serif'); txt(g, 'its own field point?', tx, cy + 22, '#14213d', 'left', '13px sans-serif'); txt(g, '?', cx, cy + 10, '#c2410c', 'center', 'bold 34px sans-serif'); }
      else {
        if (!open) { circArrow(g, cx, cy, R, -Math.PI / 2, cw, '#e5484d', 3.5); bsym(g, cx, cy, indOut, 11, '#c2410c'); txt(g, 'induced B', cx, cy + 30, '#c2410c', 'center', 'bold 11px sans-serif'); }
        else { g.setLineDash([5, 5]); g.strokeStyle = '#e5484d'; g.lineWidth = 3; g.beginPath(); g.arc(cx, cy, R - 10, -2.6, -0.6, false); g.stroke(); g.setLineDash([]); if (cw) arrow(g, cx - 22, cy - R + 12, cx + 22, cy - R + 12, '#e5484d', 3); else arrow(g, cx + 22, cy - R + 12, cx - 22, cy - R + 12, '#e5484d', 3); txt(g, 'no current, so no induced field', cx, cy + R + 20, '#5b6785', 'center'); }
        txt(g, (open ? 'emf sense, viewed from the front: ' : 'viewed from the front, ') + (cw ? 'clockwise' : 'counter-clockwise'), tx, cy - 6, '#c2410c', 'left', 'bold 13px sans-serif');
      }
      var ans = 'Flux ' + (b > 0 ? 'out of' : 'into') + ' the page is ' + (ch > 0 ? 'increasing' : 'decreasing') + '. The induced field must ' + (ch > 0 ? 'oppose the increase, so it points ' : 'oppose the decrease, so it points ') + (indOut ? 'out of' : 'into') + ' the page. To make a field ' + (indOut ? 'out of' : 'into') + ' the page, the current must be <b>' + (cw ? 'clockwise' : 'counter-clockwise') + '</b> (right-hand grip rule: curl the fingers along the current and the thumb gives the field inside the loop).';
      o.innerHTML = '<div class="oc-eq">ε = −N dΦ/dt: ' + (show ? ans : 'Answer hidden. Decide the direction of the induced field first, then the current, then press Show the answer.') + '</div>' +
        (show && open ? '<div class="oc-note">The loop has a gap, so no current flows. The emf is still induced in the same sense: it is the direction in which a current would flow if the gap were closed. With no current there is no induced field and nothing opposes the change, so Lenz’s law decides only the direction of the emf.</div>' : '') +
        (show && !open ? '<p class="oc-why">Energy check: the induced field opposes the change, so whatever changes the field must do work against it. That work becomes heat in the loop. If the loop helped the change instead, the flux would run away and energy would appear from nothing.</p>' : '') +
        '<p class="oc-small">The loop is viewed from the front, with the page as the plane of the loop. In every case the induced field opposes the change in flux, not the field itself: a weakening field is supported, a strengthening field is opposed.</p>';
    }
  };

  /* ------------------------------------------------------------------ past papers and other tabs */
  var KEY = 'Electromagnetic Induction', KEY2 = 'Alternating Current';
  var ANA = (function () { try { return JSON.parse($('#oc-ana').textContent); } catch (e) { return null; } })();
  var FMT = { MCQ: 'Multiple choice', AR: 'Assertion–reason', SA: 'Short answer', CASE: 'Case-based', LA: 'Long answer' };

  function renderStart() {
    var ce = ANA && ANA.jee[KEY];
    $('#kpis').innerHTML = [[T.length, 'topics'], [T.reduce(function (a, t) { return a + t.f.length; }, 0), 'formulas'], [SIMS.length, 'simulations'], [ce ? ce.n : '–', 'JEE 2026 questions']].map(function (k) { return '<div class="oc-kpi"><b>' + k[0] + '</b><span>' + k[1] + '</span></div>'; }).join('');
    $('#p-start').innerHTML = '<h2 class="oc-sec">How to study this chapter</h2><p class="oc-lead">Electromagnetic Induction joins Alternating Current and Electromagnetic Waves in the board’s Units IV and V, which carry ' + (ANA ? ANA.unit : '18') + ' marks together. The chapter rewards one habit: always ask, “what is the flux doing?”. Get the direction from Lenz’s law and the size from the rate of change.</p>' +
      '<ol class="oc-steps"><li><b>Flux.</b> Φ = BA cos θ and its units. Use the flux lab to see why θ is measured from the normal.</li>' +
      '<li><b>Faraday’s law.</b> The emf is the rate of change of flux linkage. Practise reading slopes of flux–time graphs.</li>' +
      '<li><b>Lenz’s law.</b> The induced current opposes the change. Use the magnet lab and the direction chooser until the direction becomes automatic.</li>' +
      '<li><b>Motional emf.</b> The rod on rails: emf, current, force and power, and why you must pull.</li>' +
      '<li><b>Self and mutual induction.</b> L and M, their units, and the mutual inductance of two coaxial loops.</li>' +
      '<li><b>Graphs and the rotating coil.</b> Slopes give emf and areas under I–t graphs give flux changes.</li></ol>' +
      '<h3 class="oc-sub">Six facts to know cold</h3><div class="oc-grid oc-g3">' + [['Φ = BA cos θ', 'flux; θ is measured from the normal'], ['ε = −N dΦ/dt', 'Faraday’s law with Lenz’s minus sign'], ['ε = Blv', 'motional emf; B, l and v at right angles'], ['ε = −L dI/dt', 'self-induced emf'], ['ε₂ = −M dI₁/dt', 'mutual induction'], ['Q = NΔΦ/R', 'charge depends on the flux change, not on the time']].map(function (x) { return '<div class="oc-card"><div class="oc-big" style="font-size:20px">' + x[0] + '</div><p>' + esc(x[1]) + '</p></div>'; }).join('') + '</div>' +
      '<div class="oc-two" style="margin-top:16px"><div class="oc-card"><span class="oc-chip ok">CBSE board</span><h3 style="margin-top:8px">Short answers and graphs</h3><p>The CBSE syllabus names Faraday’s laws, induced emf and current, Lenz’s law, and self and mutual induction. In the three sample papers the chapter appeared as a one-mark question, a three-mark numerical on a field–time graph and a three-mark mutual inductance derivation: see the Past papers tab for every question. Motional emf is standard NCERT content that supports these.</p></div>' +
      '<div class="oc-card"><span class="oc-chip vio">JEE Main</span><h3 style="margin-top:8px">' + (ce ? ce.n + ' questions in 2026' : 'A steady source of questions') + '</h3><p>' + (ce ? 'Electromagnetic Induction had ' + ce.n + ' of ' + ANA.phys + ' physics questions in ' + ce.shifts + ' of ' + ANA.shifts + ' shifts, mostly of medium difficulty (' + ce.e + ' easy, ' + ce.m + ' medium, ' + ce.h + ' hard). The topics tagged include power dissipated in a coil when it is scaled, mutual inductance of a circle in a square, energy in inductors in series and parallel, and emf in a rotating rod. ' : '') + 'Alternating Current, the next chapter, builds on inductance.</p></div></div>';
  }

  function renderFormulas() {
    $('#p-formulas').innerHTML = '<h2 class="oc-sec">Formula sheet</h2><p class="oc-lead">Every formula in the chapter on one page, with when to use it. Items marked enrichment are beyond the CBSE 2025-26 syllabus text. Print it or copy it into your formula notebook.</p><div class="oc-scroll"><table class="oc-tbl"><tr><th>Topic</th><th>Formula</th><th>Use it when / notes</th></tr>' +
      T.map(function (t) { return t.f.map(function (f, i) { return '<tr><td>' + (i ? '' : '<b>' + t.icon + ' ' + esc(t.name) + '</b>') + '</td><td class="oc-mono" style="font-weight:600;color:var(--navy)">' + ocTex(f[0]) + '</td><td>' + esc(f[1]) + '</td></tr>'; }).join(''); }).join('') + '</table></div>' +
      '<h3 class="oc-sub">Directions at a glance</h3><div class="oc-scroll"><table class="oc-tbl"><tr><th>Situation</th><th>Induced field or current</th><th>Reason</th></tr>' +
      [['Flux through the loop is increasing', 'Induced field opposite to the original field', 'opposes the increase'], ['Flux through the loop is decreasing', 'Induced field along the original field', 'opposes the decrease'], ['Induced field out of the page', 'Current counter-clockwise', 'right-hand grip rule'], ['Induced field into the page', 'Current clockwise', 'right-hand grip rule'], ['Magnet approaching a closed loop', 'Near face of the loop shows the same pole: repulsion', 'opposes the approach'], ['Magnet leaving a closed loop', 'Near face of the loop shows the opposite pole: attraction', 'opposes the departure'], ['Rod moving across a field', 'Current in the rod along v × B', 'force on the moving charges']].map(function (r) { return '<tr><td><b>' + esc(r[0]) + '</b></td><td>' + esc(r[1]) + '</td><td>' + esc(r[2]) + '</td></tr>'; }).join('') + '</table></div>' +
      '<h3 class="oc-sub">Units</h3><div class="oc-grid oc-g4">' + [['Flux Φ', 'weber, 1 Wb = 1 T m²'], ['Emf ε', 'volt, 1 V = 1 Wb/s'], ['L and M', 'henry, 1 H = 1 V s/A = 1 Wb/A'], ['μ₀', '4π × 10⁻⁷ T m/A']].map(function (c) { return '<div class="oc-card"><b class="oc-mono">' + c[0] + '</b><p>' + c[1] + '</p></div>'; }).join('') + '</div><div class="oc-btns" style="margin-top:14px"><button type="button" class="oc-btn ghost" onclick="window.print()">🖨️ Print this sheet</button></div>';
  }

  function renderPapers() {
    if (!ANA) { $('#p-papers').innerHTML = '<p class="oc-lead">Past-paper data is not available right now.</p>'; return; }
    var ce = ANA.jee[KEY], L = ANA.links, comp = ANA.papers.map(function (p) { return p.marks; });
    var html = '<h2 class="oc-sec">Past papers: where Chapter 6 marks come from</h2><p class="oc-lead">The official CBSE Physics sample papers 2022-23 to 2024-25, read question by question, and all ' + ANA.shifts + ' shifts of JEE Main 2026.</p><div class="oc-grid oc-g4">' +
      '<div class="oc-card"><span class="oc-chip ok">CBSE</span><div class="oc-big" style="margin-top:8px">' + ANA.unit + '</div><p>marks for Units IV and V (Chapters 6, 7 and 8 together); CBSE gives one figure</p></div>' +
      '<div class="oc-card"><span class="oc-chip ok">CBSE sample papers</span><div class="oc-big" style="margin-top:8px">' + Math.min.apply(null, comp) + '–' + Math.max.apply(null, comp) + '</div><p>marks from Chapter 6 per paper (our planner estimates about ' + ANA.est + '); some questions mix this chapter with Chapter 7 and are tagged to the chapter the part is about</p></div>' +
      (ce ? '<div class="oc-card"><span class="oc-chip vio">JEE Main 2026</span><div class="oc-big" style="margin-top:8px">' + ce.n + '</div><p>Electromagnetic Induction questions of ' + ANA.phys + ' physics questions, in ' + ce.shifts + ' of ' + ANA.shifts + ' shifts (' + esc(ce.tier) + ')</p></div>' : '') +
      (ce ? '<div class="oc-card"><span class="oc-chip vio">Difficulty</span><div class="oc-big" style="margin-top:8px">' + ce.e + '/' + ce.m + '/' + ce.h + '</div><p>easy / medium / hard in JEE 2026; January ' + ce.jan + ', April ' + ce.apr + '</p></div>' : '') + '</div>';
    html += '<h3 class="oc-sub">📝 Every Chapter 6 question in the CBSE sample papers</h3><div class="oc-scroll"><table class="oc-tbl"><tr><th>Paper</th><th>Q</th><th>Marks</th><th>Type</th><th>What it asked</th></tr>' +
      ANA.papers.map(function (p) { return p.rows.length ? p.rows.map(function (r) { return '<tr><td><a href="' + p.url + '" target="_blank" rel="noopener">' + esc(p.label) + '</a></td><td>' + esc(r.q) + '</td><td style="text-align:center"><b>' + r.m + '</b></td><td>' + FMT[r.f] + '</td><td>' + esc(r.t) + '</td></tr>'; }).join('') : '<tr><td><a href="' + p.url + '" target="_blank" rel="noopener">' + esc(p.label) + '</a></td><td>–</td><td style="text-align:center">0</td><td>–</td><td>No question on this chapter alone in the sample paper</td></tr>'; }).join('') + '</table></div>' +
      '<p class="oc-small" style="margin-top:6px">Borderline tags: 2022-23 Q7 (iron-cored coil and bulb on an AC source) is tagged to Chapter 7, because it is answered with reactance, although it also tests how the core changes the coil’s inductance (shared with this chapter). The pure-inductor derivation (2022-23 Q28 or), the transformer question (2023-24 Q9) and the AC generator derivation (2024-25 Q32) are Chapter 7. The 2021-22 paper was Term 2 and the 2025-26 paper continues the 2024-25 scheme, so neither is tagged here.</p>';
    html += '<h3 class="oc-sub">🔁 What appeared in the three sample papers</h3><ul class="oc-list">' +
      [['An emf or flux read from a graph of field against time or current against time', '2022-23 Q27 and 2023-24 Q11.'], ['The emf of loops of different shapes leaving a uniform field', '2022-23 Q9.'], ['Inductance: the effect of an iron core, and mutual inductance of two coaxial loops', '2022-23 Q7 and 2023-24 Q28.'], ['No question tagged to this chapter alone', '2024-25 sample paper.']]
        .map(function (x) { return '<li class="oc-rule"><b>' + x[0] + '</b><span class="oc-small">' + esc(x[1]) + '</span></li>'; }).join('') + '</ul>';
    if (ce) {
      var mx = Math.max.apply(null, ce.pp) || 1;
      html += '<h3 class="oc-sub">📊 JEE Main 2026: Electromagnetic Induction across the shifts</h3><div style="display:flex;gap:4px;align-items:flex-end;height:90px;padding:8px;background:#fff;border:1px solid var(--line);border-radius:14px">' + ce.pp.map(function (n, i) { return '<div title="' + esc(ANA.shift_names[i] || '') + ': ' + n + '" style="flex:1;background:' + (n ? 'var(--or)' : '#eee8da') + ';height:' + Math.max(4, n / mx * 70) + 'px;border-radius:4px 4px 0 0"></div>'; }).join('') + '</div>' +
        '<p class="oc-small" style="margin-top:6px">Questions per shift.</p><div style="margin-top:6px">' + ce.topics.map(function (t) { return '<span class="oc-tag">' + esc(t) + '</span>'; }).join('') + '</div>';
    }
    html += '<h3 class="oc-sub">🏋️ Practise it</h3><div class="oc-grid oc-g3">' +
      '<a class="oc-card oc-tool" href="' + L.mock + '"><span class="oc-ico or">🧠</span><h3>EduPulse-JEE Mock Test Centre</h3><p>Full JEE Main papers and mocks with a confidence check. Your report shows each physics chapter separately.</p><span class="oc-go">Open mock tests →</span></a>' +
      '<a class="oc-card oc-tool" href="' + L.reinforce + '"><span class="oc-ico">🔁</span><h3>EduPulse Reinforcement</h3><p>Short daily sets from your mentor with a confidence check. Ask your mentor to assign induction practice together with Alternating Current.</p><span class="oc-go">Open my reinforcement →</span></a>' +
      '<a class="oc-card oc-tool" href="' + L.pcm + '"><span class="oc-ico">📈</span><h3>Class 12 PCM Analytics</h3><p>Your marks against entrance routes, a chapter priority map and a study plan.</p><span class="oc-go">Open →</span></a>' +
      '<a class="oc-card oc-tool" href="' + L.map + '"><span class="oc-ico">∑</span><h3>JEE Main syllabus map</h3><p>Every chapter ranked by its 2026 questions, with key formulas.</p><span class="oc-go">Open →</span></a>' +
      '<a class="oc-card oc-tool" href="' + L.boards + '"><span class="oc-ico">📅</span><h3>CBSE Class 12 Boards planner</h3><p>Board dates, weightage, a syllabus gap check and a planner.</p><span class="oc-go">Open →</span></a></div><p class="oc-note">Mentors: assign an EduPulse Reinforcement set from the mentor view after a student finishes this chapter.</p>';
    $('#p-papers').innerHTML = html;
  }

  function renderExam() {
    $('#p-exam').innerHTML = '<h2 class="oc-sec">Exam strategy</h2><p class="oc-lead">Direction and graph questions are where marks are won or lost. Say what the flux is doing before you write anything else.</p><h3 class="oc-sub">What to be able to write from memory</h3><ol class="oc-steps">' +
      ['Definition of magnetic flux, its formula and its SI unit.', 'Faraday’s laws of electromagnetic induction in words, and ε = −N dΦ/dt.', 'Lenz’s law, and why it is a statement of conservation of energy.', 'The derivation of motional emf ε = B l v for a rod, with the force and power.', 'Definitions of self-inductance and mutual inductance, with the SI unit of each.', 'The mutual inductance of two coaxial loops with R ≫ r, step by step.', 'The charge through a loop, Q = NΔΦ/R, and how to read a flux or current graph.'].map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ol>' +
      '<div class="oc-two" style="margin-top:16px"><div class="oc-card"><span class="oc-chip ok">Board answers</span><ul class="oc-list" style="margin-top:10px">' +
      ['Draw the loop, the field and the induced current, and say clockwise or counter-clockwise and from which side you look.', 'For a graph question, split the time axis into intervals and find the slope of each.', 'State the formula, substitute with units, and give the answer with its unit and direction.', 'In derivations, state the assumptions: R ≫ r, uniform field, B, l and v mutually perpendicular.', 'Write one line linking Lenz’s law to conservation of energy.'].map(function (t) { return '<li>✅ ' + esc(t) + '</li>'; }).join('') + '</ul></div>' +
      '<div class="oc-card"><span class="oc-chip vio">JEE Main</span><ul class="oc-list" style="margin-top:10px">' +
      ['Find the flux first, then differentiate: ε = −dΦ/dt, even if B or the area changes in a complicated way.', 'For a rod in a non-uniform field or a rotating rod, add up the emf of thin pieces.', 'Power in a coil: P = ε²/R, so scale the radius, the turns and the rate separately.', 'For energy in inductors, use U = ½ L I² (enrichment) and check series and parallel rules.', 'Use Lenz’s law to decide signs and the attraction or repulsion of two loops.'].map(function (t) { return '<li>⚡ ' + esc(t) + '</li>'; }).join('') + '</ul></div></div>' +
      '<h3 class="oc-sub">A one-week plan for this chapter</h3><div class="oc-grid oc-g2">' + [['Days 1 to 3', 'Topics 1 to 4: flux, Faraday’s law, Lenz’s law and motional emf. Flux, magnet-and-coil, rod and direction labs. Ten direction questions and five graph questions.'], ['Days 4 to 7', 'Topics 5 to 7: self and mutual induction and graphs; eddy currents only if time allows. Induction and graph labs. Derive M for two coaxial loops from memory, then do the past-paper questions.']].map(function (w) { return '<div class="oc-card"><span class="oc-chip or">' + w[0] + '</span><p style="margin-top:8px;color:var(--ink)">' + esc(w[1]) + '</p></div>'; }).join('') + '</div>';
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

  function renderSims() {
    var cur = SIMS.filter(function (s) { return s.id === state.sim; })[0];
    $('#p-sims').innerHTML = '<h2 class="oc-sec">Simulations</h2><p class="oc-lead">Predict first, then move the slider. Each simulation covers an idea that board and JEE questions test.</p><div class="oc-grid oc-g3 oc-simgrid">' +
      SIMS.map(function (s) { return '<button type="button" class="oc-card" data-sim="' + s.id + '" style="text-align:left;font-family:inherit;' + (s.id === state.sim ? 'border:2px solid var(--or);' : '') + '"><h3>' + s.icon + ' ' + esc(s.title) + '</h3><p>' + esc(s.desc) + '</p></button>'; }).join('') + '</div>' +
      '<div class="oc-sim" id="simbox" style="margin-top:16px"><div class="oc-simhead"><div><h3 style="font-size:22px">' + cur.icon + ' ' + esc(cur.title) + '</h3><p class="oc-small" style="margin:4px 0 0">' + esc(cur.desc) + '</p></div></div><div id="simbody">' + SIM[cur.id].html() + '</div></div>';
    requestAnimationFrame(function () { SIM[cur.id].update(); });
  }

  function renderCards() {
    var cards = [];
    T.forEach(function (t) { t.hooks.forEach(function (h) { cards.push([t.name, 'Memory hook', h[0], h[1]]); }); t.rules.forEach(function (r) { cards.push([t.name, 'Thumb rule', r[0], 'Watch out: ' + r[1]]); }); t.f.forEach(function (f) { cards.push([t.name, 'Formula', 'Formula: ' + f[1], f[0]]); }); });
    $('#p-cards').innerHTML = '<h2 class="oc-sec">Memory cards</h2><p class="oc-lead">' + cards.length + ' cards. Say the answer, then tap to flip. Formula cards show the meaning first: recall the formula.</p><div class="oc-grid oc-g3">' + cards.map(function (x) {
      return '<div class="oc-flip" tabindex="0" role="button" aria-label="Flip card"><div class="oc-flip-in"><div class="oc-face"><small>' + esc(x[1]) + ' · ' + esc(x[0]) + '</small><b style="font-family:Fraunces,serif;font-size:17px;color:var(--navy)">' + esc(x[2]) + '</b></div><div class="oc-face back"><small>Answer</small><span>' + esc(x[3]) + '</span></div></div></div>'; }).join('') + '</div>';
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
    if (d.pill) { S[d.pill] = isNaN(+d.v) ? d.v : +d.v; return rerender(); }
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
