/* Physics Studio · Chapter 1 · Electric Charges and Fields (members).
   Topics, formula sheet, six simulations, past papers, memory cards and exam strategy. Static data; nothing is stored or sent.
   Physics constants: k = 9 × 10⁹ N m² C⁻², e = 1.6 × 10⁻¹⁹ C, ε₀ = 8.85 × 10⁻¹² C² N⁻¹ m⁻². Apostrophes use the typographic ’. */
(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  var esc = function (s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); };
  var K = 9e9, E0 = 8.85e-12, QE = 1.6e-19, ME = 9.1e-31, MP = 1.67e-27;
  var SUP = { '-': '⁻', 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹' };
  function sci(x, d) {
    d = d == null ? 2 : d; if (!isFinite(x)) return '∞'; if (x === 0) return '0';
    var a = Math.abs(x), p = Math.floor(Math.log10(a));
    if (p >= -2 && p <= 3) return (+x.toFixed(Math.max(0, d - p))).toString();
    var m = x / Math.pow(10, p); return m.toFixed(d) + ' × 10' + String(p).split('').map(function (c) { return SUP[c]; }).join('');
  }

  /* ------------------------------------------------------------------ topics */
  var T = [
    { id: 'charge', icon: '🔋', name: 'Electric charge and its properties',
      idea: 'Charge is a property of matter, like mass. It comes in two kinds, it can be added like ordinary numbers, it is never created or destroyed, and it always comes in whole-number multiples of the electron’s charge.',
      f: [['q = ne', 'n is a whole number, e = 1.6 × 10⁻¹⁹ C'], ['q_total = q₁ + q₂ + …', 'add with signs (additivity)']],
      rules: [['Like charges repel, unlike charges attract', 'A charged body also attracts a neutral body (by induction), so attraction does not prove the other body is charged. Only repulsion is a sure test.'],
        ['Charge is conserved in an isolated system', 'Charge can be transferred or pairs can be created (e⁻ and e⁺), but the total never changes.'],
        ['Charge is quantised: q = ne', 'At large scales (millions of e) quantisation can be ignored and charge treated as continuous.'],
        ['Charging by induction needs no contact', 'The induced charge on the near side is opposite to the inducing charge; earthing removes the like charge.']],
      hooks: [['“Repulsion is the only sure test”', 'Attraction can happen with a neutral body; repulsion needs two charges of the same kind.'], ['“Charge comes in coins of e”', 'You cannot have 1.5 e, just as you cannot pay 1.5 coins.']],
      mist: ['Saying a body is negatively charged because it attracts a positive rod.', 'Writing a charge like 2.4 × 10⁻¹⁹ C as possible (it is 1.5 e: not allowed).'],
      board: 'One-mark questions on properties, quantisation numbers (how many electrons), charging by induction with diagrams.', jee: 'Rarely alone; quantisation and conservation appear inside other problems.', sim: 'coulomb' },
    { id: 'coulomb', icon: '🤝', name: 'Coulomb’s law',
      idea: 'Two point charges push or pull each other along the line joining them. The force grows with the product of the charges and falls with the square of the distance. A medium between them weakens it.',
      f: [['F = k q₁q₂ / r²', 'k = 1/(4πε₀) = 9 × 10⁹ N m² C⁻²'], ['F_medium = F_vacuum / K', 'K (or εr) is the dielectric constant of the medium'], ['F₁₂ = −F₂₁', 'equal and opposite (Newton’s third law)']],
      rules: [['Double the distance, quarter the force', 'Holds only for point charges or spherical charge distributions measured from their centres.'],
        ['Put a medium between the charges and the force drops by K', 'In water (K ≈ 80) the force is about 80 times weaker than in air.'],
        ['Force is a vector: give its direction', 'Along the line joining the charges; repulsive for like charges, attractive for unlike.']],
      hooks: [['“Product over distance squared”', 'q₁ × q₂ on top, r² below, k in front.'], ['“Water weakens by eighty”', 'K of water is about 80, which is why salt dissolves.']],
      mist: ['Forgetting to convert µC to C (× 10⁻⁶) and cm to m (× 10⁻²).', 'Using r instead of r² in the denominator.'],
      board: 'Statement and vector form, ratio questions (what happens to F if r doubles, if a medium is added), simple numericals.', jee: 'Equilibrium of three charges, charges on threads (with gravity), ratio problems.', sim: 'coulomb' },
    { id: 'super', icon: '➕', name: 'Superposition of forces',
      idea: 'When several charges act on one charge, each force is found separately as if the others were not there, then all the forces are added as vectors.',
      f: [['F_net = F₁ + F₂ + F₃ + … (vector sum)', 'resolve into x and y components, add, then combine']],
      rules: [['Add arrows, not numbers', 'Two equal forces at 120° add to the same magnitude, not double.'],
        ['Symmetry cancels', 'Equal charges at the corners of a regular polygon give zero net force on a charge at the centre.']],
      hooks: [['“Add arrows, not numbers”', 'Draw every force on one diagram before you add.']],
      mist: ['Adding magnitudes of forces that point in different directions.'],
      board: 'Net force on a charge at a corner or the centre of a triangle or square.', jee: 'Vector superposition with symmetry, equilibrium positions.', sim: 'field' },
    { id: 'field', icon: '🧲', name: 'Electric field',
      idea: 'A charge changes the space around it. The field at a point is the force a small positive test charge would feel there, divided by that test charge.',
      f: [['E = F / q₀', 'N C⁻¹ (equivalently V m⁻¹)'], ['E = k q / r²', 'point charge; radially outward for +q, inward for −q'], ['F = qE', 'force on any charge in a field'], ['a = qE / m', 'acceleration of a charge in a uniform field']],
      rules: [['The field points the way a positive charge would move', 'An electron moves opposite to the field.'],
        ['The test charge must be very small', 'Otherwise it disturbs the charges that make the field.'],
        ['Fields add as vectors, like forces', 'The field at the midpoint of two equal like charges is zero; of two unlike charges it is not.']],
      hooks: [['“Field = force per unit positive charge”', 'Point the arrow as a positive test charge would be pushed.']],
      mist: ['Saying the field at the midpoint of a dipole is zero (it is not: both fields point from + to −).', 'Drawing the electron’s force along E.'],
      board: 'Definition and unit, field due to a point charge, a charge moving in a uniform field (NCERT example).', jee: 'Superposition, motion of charged particles in fields, oil-drop balance (qE = mg).', sim: 'plates' },
    { id: 'lines', icon: '〰️', name: 'Electric field lines',
      idea: 'Field lines are a picture of the field: the tangent gives its direction and how close the lines are shows its strength.',
      f: [['Line density ∝ |E|', 'crowded lines: strong field']],
      rules: [['Lines start on + charges and end on − charges (or at infinity)', 'For a single charge the other end is at infinity.'],
        ['Two field lines never cross', 'At a crossing the field would have two directions at one point, which is impossible.'],
        ['Electrostatic field lines never form closed loops', 'Magnetic field lines do form closed loops: do not mix them up.'],
        ['Field lines meet a conductor at right angles', 'There is no field along the surface of a conductor in equilibrium.']],
      hooks: [['“Leave plus, land on minus, never cross, never loop”', 'Four properties in one line.']],
      mist: ['Drawing closed loops for electric field lines.', 'Drawing lines that touch or cross between two like charges (there is a neutral point instead).'],
      board: 'Draw field lines for a single charge, a dipole and two like charges; state properties.', jee: 'Reading field strength from line density; neutral points.', sim: 'field' },
    { id: 'dipole', icon: '🧷', name: 'Electric dipole',
      idea: 'Two equal and opposite charges a small distance apart. Far away, its field falls as 1/r³ and is twice as strong on the axis as on the equatorial line.',
      f: [['p = q × 2a', 'C m; direction from −q to +q'], ['E_axial = 2kp / r³', 'along p (for r ≫ a)'], ['E_equatorial = kp / r³', 'opposite to p (for r ≫ a)'], ['τ = p × E,  |τ| = pE sin θ', 'torque in a uniform field'], ['F_net = 0 in a uniform field', 'net force is not zero in a non-uniform field']],
      rules: [['Axial field is twice the equatorial field at the same distance', 'Only for a short dipole (r ≫ a). Close to the dipole use the exact formulas.'],
        ['In a uniform field a dipole feels a torque but no net force', 'In a non-uniform field there is also a net force, so it moves as well as turns.'],
        ['Torque is zero at θ = 0° and 180°', 'θ = 0° is stable equilibrium; θ = 180° is unstable.'],
        ['Dipole moment points from − to +', 'The field lines between the charges point the other way, from + to −.']],
      hooks: [['“Axial is double, equatorial is opposite”', 'E_ax = 2kp/r³ along p; E_eq = kp/r³ against p.'], ['“Point 1/r², dipole 1/r³”', 'A dipole’s two charges nearly cancel far away, so its field dies faster.']],
      mist: ['Drawing p from + to −.', 'Writing E_equatorial along p.', 'Saying a dipole in a uniform field moves towards the field.'],
      board: 'Derivations: field on the axial line and on the equatorial line, torque on a dipole. One of these appears in most years.', jee: 'Crossed dipoles, dipole–charge forces, torque and equilibrium questions.', sim: 'dipole' },
    { id: 'cont', icon: '📏', name: 'Continuous charge distributions',
      idea: 'When charge is spread over a line, a surface or a volume, describe it by how much charge sits in each unit of length, area or volume.',
      f: [['λ = q / L', 'linear charge density, C m⁻¹'], ['σ = q / A', 'surface charge density, C m⁻²'], ['ρ = q / V', 'volume charge density, C m⁻³']],
      rules: [['Match the density to the shape', 'Wire → λ, sheet or shell → σ, solid sphere → ρ.']],
      hooks: [['“λ for Line, σ for Surface, ρ for the whole Room”', 'Lambda (L), sigma (S), rho (volume).']],
      mist: ['Using σ for a long wire.'],
      board: 'Definitions with units, used inside Gauss’s law derivations.', jee: 'Integration over rods and rings (JEE).', sim: 'graph' },
    { id: 'gauss', icon: '🌐', name: 'Electric flux and Gauss’s law',
      idea: 'Flux counts how much field passes through a surface. For any closed surface, the total flux depends only on the charge inside it.',
      f: [['Φ = E · A = EA cos θ', 'N m² C⁻¹; θ is between E and the area vector (normal)'], ['∮ E · dA = q_enclosed / ε₀', 'Gauss’s law'], ['Φ through each face of a cube with q at its centre = q / (6ε₀)', 'by symmetry']],
      rules: [['Only enclosed charge matters', 'Charges outside change the field on the surface but add zero net flux.'],
        ['The shape and size of the closed surface do not change the flux', 'They change the field at each point, not the total.'],
        ['Flux through a surface parallel to E is zero', 'cos 90° = 0.'],
        ['Charge at a corner of a cube sends q/(8ε₀) through that cube', 'Edge midpoint: q/(4ε₀); centre of a face: q/(2ε₀) (JEE).']],
      hooks: [['“Flux counts only what is inside”', 'q_enclosed / ε₀, whatever the surface looks like.']],
      mist: ['Including charges outside the surface in q_enclosed.', 'Using θ between E and the surface instead of the normal.'],
      board: 'Statement, define flux and its unit, flux through a cube or sphere, short numericals.', jee: 'Flux through parts of a cube, ratio of flux through two spheres, flux with a charge on the surface.', sim: 'gauss' },
    { id: 'apps', icon: '🧮', name: 'Applications of Gauss’s law',
      idea: 'Choose a closed surface that matches the symmetry of the charge, so E is the same everywhere on it. Then Gauss’s law gives E in one line.',
      f: [['Infinite line: E = λ / (2πε₀ r)', 'Gaussian surface: a coaxial cylinder'], ['Infinite plane sheet: E = σ / (2ε₀)', 'independent of distance'], ['Two opposite sheets: E = σ / ε₀ between, 0 outside', 'as in a parallel-plate capacitor'], ['Thin spherical shell: E = kq / r² outside, 0 inside', 'outside it behaves like a point charge at the centre'], ['Solid non-conducting sphere (JEE): E = kqr / R³ inside', 'grows linearly inside, then 1/r² outside']],
      rules: [['A sheet’s field does not depend on distance', 'Only for an infinite (very large) sheet; near the edge of a real plate it does.'],
        ['There is no field inside a charged shell or conductor', 'A charge placed inside the cavity does create a field there.'],
        ['Outside a shell, treat all the charge as a point at the centre', 'Only outside: inside, the field is zero, not kq/r².']],
      hooks: [['“Line 1/r, Point 1/r², Dipole 1/r³, Sheet r⁰”', 'How the field falls with distance for each shape.'], ['“Shell: zero in, point out”', 'E = 0 inside, kq/r² outside.']],
      mist: ['Writing σ/ε₀ for a single sheet (it is σ/2ε₀).', 'Drawing the shell’s E–r graph with a nonzero value inside.'],
      board: 'Derivations for the infinite wire, the plane sheet and the spherical shell, with the E–r graph. Asked in 2022-23 and 2024-25.', jee: 'Field graphs, combinations of sheets, solid spheres and cavities.', sim: 'graph' }
  ];

  /* ------------------------------------------------------------------ simulations */
  var SIMS = [
    { id: 'coulomb', icon: '🤝', title: 'Coulomb force lab', desc: 'Set two charges, their distance and the medium. Watch the force change and test the inverse-square law.' },
    { id: 'field', icon: '〰️', title: 'Field-lines playground', desc: 'Drag charges around and watch the field lines redraw. Tap anywhere to read the field there.' },
    { id: 'dipole', icon: '🧷', title: 'Dipole lab', desc: 'Turn a dipole in a uniform field to see the torque, then compare its axial and equatorial fields.' },
    { id: 'gauss', icon: '🌐', title: 'Gauss’s law flux lab', desc: 'Move a charge inside or outside a closed surface, resize it, and see what changes the flux.' },
    { id: 'graph', icon: '📈', title: 'Field versus distance', desc: 'Plot E against r for a point charge, a line, a sheet, a shell and a solid sphere.' },
    { id: 'plates', icon: '🎯', title: 'Charge between plates', desc: 'Fire an electron or a proton between charged plates and watch it bend into a parabola.' }
  ];
  var S = { q1: 2, q2: -3, r: 10, med: 1, preset: 'dipole', add: 1, p_q: 2, p_d: 2, p_E: 2, p_th: 30, p_r: 20, g_shape: 'sphere', g_pos: 'centre', g_q: 5, g_R: 50, g_out: 0, gr: 'shell', pl_p: 'e', pl_E: 2, pl_v: 10 };
  var state = { tab: 'start', topic: 'charge', sim: 'coulomb' };

  function pills(name, items, cur, cls) { return items.map(function (x) { return '<button type="button" class="oc-pill ' + (cls || '') + '" data-pill="' + name + '" data-v="' + x[0] + '" aria-pressed="' + (String(x[0]) === String(cur)) + '">' + x[1] + '</button>'; }).join(''); }
  function slider(k, label, min, max, step, unit) { return '<label class="oc-mono" style="font-size:12px;display:flex;gap:10px;align-items:center;margin:6px 0">' + label + '<input type="range" data-k="' + k + '" min="' + min + '" max="' + max + '" step="' + step + '" value="' + S[k] + '" style="flex:1;max-width:320px"><b data-show="' + k + '">' + S[k] + '</b>' + (unit || '') + '</label>'; }
  function canvas(id, h) { return '<canvas id="' + id + '" style="width:100%;height:' + h + 'px;background:#fff;border:1px solid var(--line);border-radius:14px;display:block;touch-action:none"></canvas>'; }
  function ctx2d(id) {
    var c = $('#' + id); if (!c) return null; var d = window.devicePixelRatio || 1, w = c.clientWidth, h = c.clientHeight;
    if (c.width !== Math.round(w * d)) { c.width = Math.round(w * d); c.height = Math.round(h * d); }
    var g = c.getContext('2d'); g.setTransform(d, 0, 0, d, 0, 0); g.clearRect(0, 0, w, h); return { g: g, w: w, h: h, c: c };
  }
  function arrow(g, x1, y1, x2, y2, col, wd) {
    var a = Math.atan2(y2 - y1, x2 - x1), hl = Math.min(10, Math.hypot(x2 - x1, y2 - y1) * 0.4);
    g.strokeStyle = g.fillStyle = col; g.lineWidth = wd || 2; g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke();
    g.beginPath(); g.moveTo(x2, y2); g.lineTo(x2 - hl * Math.cos(a - 0.4), y2 - hl * Math.sin(a - 0.4)); g.lineTo(x2 - hl * Math.cos(a + 0.4), y2 - hl * Math.sin(a + 0.4)); g.closePath(); g.fill();
  }
  function dot(g, x, y, q, r) { g.beginPath(); g.arc(x, y, r || 12, 0, 7); g.fillStyle = q > 0 ? '#e5484d' : '#2a6be0'; g.fill(); g.fillStyle = '#fff'; g.font = '700 14px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(q > 0 ? '+' : '−', x, y + 1); }

  /* 1 · Coulomb */
  var MEDIA = [[1, 'Vacuum / air (K = 1)'], [6, 'Mica (K ≈ 6)'], [80, 'Water (K ≈ 80)']];
  var SIM = {};
  SIM.coulomb = {
    html: function () { return slider('q1', 'q₁ (µC)', -10, 10, 1) + slider('q2', 'q₂ (µC)', -10, 10, 1) + slider('r', 'r (cm)', 1, 100, 1) + '<div class="oc-ctl"><label>Medium</label>' + pills('med', MEDIA, S.med, 'or') + '</div>' + canvas('cv-c', 170) + '<div class="oc-out" id="o-c"></div>'; },
    update: function () {
      var q1 = S.q1 * 1e-6, q2 = S.q2 * 1e-6, r = S.r / 100, F = K * Math.abs(q1 * q2) / (r * r) / S.med, o = $('#o-c'), C = ctx2d('cv-c'); if (!o || !C) return;
      var g = C.g, x1 = C.w * 0.5 - Math.min(C.w * 0.4, 40 + S.r * 3), x2 = C.w * 0.5 + Math.min(C.w * 0.4, 40 + S.r * 3), y = C.h / 2;
      g.fillStyle = S.med === 80 ? '#e6f2ff' : S.med === 6 ? '#f6f1e4' : '#fff'; g.fillRect(0, 0, C.w, C.h);
      var L = q1 * q2 === 0 ? 0 : Math.max(10, Math.min(90, 18 + 12 * Math.log10(F + 1e-9) + 30)), rep = q1 * q2 > 0;
      if (L) { arrow(g, x1, y, x1 + (rep ? -L : L), y, '#ff6b0a', 3); arrow(g, x2, y, x2 + (rep ? L : -L), y, '#ff6b0a', 3); }
      if (S.q1) dot(g, x1, y, S.q1, 10 + Math.abs(S.q1)); if (S.q2) dot(g, x2, y, S.q2, 10 + Math.abs(S.q2));
      g.strokeStyle = '#9aa6c2'; g.setLineDash([4, 4]); g.beginPath(); g.moveTo(x1, y + 34); g.lineTo(x2, y + 34); g.stroke(); g.setLineDash([]); g.fillStyle = '#5b6785'; g.font = '12px sans-serif'; g.textAlign = 'center'; g.fillText('r = ' + S.r + ' cm', C.w / 2, y + 50);
      var n1 = Math.abs(q1) / QE;
      o.innerHTML = q1 * q2 === 0 ? '<div class="oc-alert">One charge is zero, so there is no force.</div>' :
        '<div class="oc-eq">F = 9×10⁹ × |' + S.q1 + '×10⁻⁶ × ' + S.q2 + '×10⁻⁶| / (' + r + ')²' + (S.med > 1 ? ' / ' + S.med : '') + ' = <b>' + sci(F) + ' N</b></div>' +
        '<div class="' + (rep ? 'oc-alert' : 'oc-good') + '">' + (rep ? 'Like charges: the force is repulsive.' : 'Unlike charges: the force is attractive.') + ' Each charge feels the same size of force, in opposite directions.</div>' +
        '<p class="oc-why"><b>Try it:</b> double r and the force becomes ' + sci(F / 4) + ' N (a quarter). In water it would be ' + sci(F * S.med / 80) + ' N.</p>' +
        '<p class="oc-small">Quantisation check: q₁ = ' + S.q1 + ' µC is ' + sci(n1, 2) + ' electron charges, a whole number of e.</p>';
    }
  };

  /* 2 · Field lines */
  var PRESETS = { single: [[0.5, 0.5, 1]], dipole: [[0.35, 0.5, 1], [0.65, 0.5, -1]], like: [[0.35, 0.5, 1], [0.65, 0.5, 1]], three: [[0.3, 0.55, 1], [0.5, 0.35, -1], [0.7, 0.55, 1]], big: [[0.38, 0.5, 2], [0.66, 0.5, -1]] };
  var charges = PRESETS.dipole.map(function (c) { return c.slice(); }), probe = null, drag = -1;
  SIM.field = {
    html: function () { return '<div class="oc-ctl"><label>Start from</label>' + pills('preset', [['single', 'One charge'], ['dipole', 'Dipole (+ −)'], ['like', 'Two like (+ +)'], ['big', 'Unequal (+2, −1)'], ['three', 'Three charges']], S.preset) + '</div>' +
      '<div class="oc-ctl"><label>Edit</label><button type="button" class="oc-pill" data-act="addp">+ Add positive</button><button type="button" class="oc-pill" data-act="addn">+ Add negative</button><button type="button" class="oc-pill" data-act="del">Remove last</button></div>' + canvas('cv-f', 420) + '<div class="oc-out" id="o-f"></div>'; },
    update: function () {
      var C = ctx2d('cv-f'), o = $('#o-f'); if (!C) return; var g = C.g, W = C.w, H = C.h;
      var P = charges.map(function (c) { return { x: c[0] * W, y: c[1] * H, q: c[2] }; });
      function field(x, y) { var ex = 0, ey = 0; P.forEach(function (p) { var dx = x - p.x, dy = y - p.y, r2 = dx * dx + dy * dy + 1e-6, r3 = r2 * Math.sqrt(r2); ex += p.q * dx / r3; ey += p.q * dy / r3; }); return [ex, ey]; }
      var pos = P.filter(function (p) { return p.q > 0; }), src = pos.length ? pos : P, sgn = pos.length ? 1 : -1;
      g.lineWidth = 1.4; g.strokeStyle = '#7f95c9';
      src.forEach(function (p) {
        var nl = 14 * Math.abs(p.q);
        for (var i = 0; i < nl; i++) {
          var a = 2 * Math.PI * i / nl, x = p.x + 14 * Math.cos(a), y = p.y + 14 * Math.sin(a), pts = [[x, y]];
          for (var s = 0; s < 900; s++) {
            var e = field(x, y), m = Math.hypot(e[0], e[1]); if (!m) break;
            x += sgn * 3 * e[0] / m; y += sgn * 3 * e[1] / m; pts.push([x, y]);
            if (x < -20 || y < -20 || x > W + 20 || y > H + 20) break;
            if (P.some(function (o) { return o.q * sgn < 0 && Math.hypot(x - o.x, y - o.y) < 10; })) break;
          }
          g.beginPath(); g.moveTo(pts[0][0], pts[0][1]); pts.forEach(function (q) { g.lineTo(q[0], q[1]); }); g.stroke();
          var mid = pts[Math.floor(pts.length / 3)], nxt = pts[Math.floor(pts.length / 3) + 1];
          if (nxt) { var dx = (nxt[0] - mid[0]) * sgn, dy = (nxt[1] - mid[1]) * sgn; arrow(g, mid[0] - dx * 2, mid[1] - dy * 2, mid[0] + dx, mid[1] + dy, '#7f95c9', 1.4); }
        }
      });
      P.forEach(function (p) { dot(g, p.x, p.y, p.q, 12 + 3 * Math.abs(p.q)); });
      var txt = '<p class="oc-why">Lines leave + charges and land on − charges (or run off to infinity). Where lines crowd, the field is strong. Between two like charges there is a <b>neutral point</b> where no lines pass.</p>';
      if (probe) {
        var e = field(probe[0] * W, probe[1] * H), m = Math.hypot(e[0], e[1]);
        var Es = K * 1e-6 * m * 1e6; /* canvas: 1 px = 1 mm, each unit of charge = 1 µC */
        var x0 = probe[0] * W, y0 = probe[1] * H, L = 36; arrow(g, x0, y0, x0 + L * e[0] / (m || 1), y0 + L * e[1] / (m || 1), '#ff6b0a', 3);
        g.fillStyle = '#ff6b0a'; g.beginPath(); g.arc(x0, y0, 4, 0, 7); g.fill();
        txt = '<div class="oc-eq">E at the tapped point ≈ <b>' + sci(Es) + ' N/C</b> (taking 1 pixel = 1 mm and each charge unit = 1 µC)</div>' + txt;
      }
      if (o) o.innerHTML = txt + '<p class="oc-small">Drag a charge to move it. Tap empty space to drop a probe and read the field.</p>';
    }
  };

  /* 3 · Dipole */
  SIM.dipole = {
    html: function () { return slider('p_q', 'q (µC)', 1, 10, 1) + slider('p_d', '2a (cm)', 1, 10, 1) + slider('p_E', 'E (× 10⁵ N/C)', 1, 10, 1) + slider('p_th', 'angle θ (°)', 0, 180, 5) + canvas('cv-d', 220) + '<div class="oc-out" id="o-d"></div>' +
      '<h4 style="margin:16px 0 4px">Axial versus equatorial field</h4>' + slider('p_r', 'r (cm)', 2, 60, 1) + '<div class="oc-out" id="o-d2"></div>'; },
    update: function () {
      var q = S.p_q * 1e-6, d = S.p_d / 100, E = S.p_E * 1e5, th = S.p_th * Math.PI / 180, p = q * d, tau = p * E * Math.sin(th), U = -p * E * Math.cos(th);
      var C = ctx2d('cv-d'); if (!C) return; var g = C.g, W = C.w, H = C.h, cx = W / 2, cy = H / 2, half = 28 + S.p_d * 6;
      for (var y = 25; y < H; y += 38) arrow(g, 20, y, W - 20, y, '#c9d5f2', 1.2);
      g.fillStyle = '#5b6785'; g.font = '12px sans-serif'; g.textAlign = 'left'; g.fillText('uniform E →', 24, 16);
      var dx = half * Math.cos(-th), dy = half * Math.sin(-th);
      g.strokeStyle = '#14213d'; g.lineWidth = 3; g.beginPath(); g.moveTo(cx - dx, cy - dy); g.lineTo(cx + dx, cy + dy); g.stroke();
      var FL = 18 + S.p_q * 2 + S.p_E * 2; arrow(g, cx + dx, cy + dy, cx + dx + FL, cy + dy, '#ff6b0a', 3); arrow(g, cx - dx, cy - dy, cx - dx - FL, cy - dy, '#ff6b0a', 3);
      dot(g, cx + dx, cy + dy, 1, 11); dot(g, cx - dx, cy - dy, -1, 11);
      var eq = S.p_th === 0 ? '<div class="oc-good">θ = 0°: p along E. Torque is zero: <b>stable</b> equilibrium.</div>' : S.p_th === 180 ? '<div class="oc-alert">θ = 180°: p against E. Torque is zero but the equilibrium is <b>unstable</b>.</div>' : S.p_th === 90 ? '<div class="oc-good">θ = 90°: the torque is at its maximum, pE.</div>' : '';
      $('#o-d').innerHTML = '<div class="oc-eq">p = q × 2a = ' + sci(p) + ' C m · τ = pE sin θ = <b>' + sci(tau) + ' N m</b></div>' + eq +
        '<p class="oc-why">The two forces qE are equal and opposite, so the <b>net force is zero</b> and the dipole only turns towards the field. Potential energy (Chapter 2): U = −pE cos θ = ' + sci(U) + ' J.</p>' +
        '<p class="oc-small">CBSE 2023-24 asked the reverse: τ = 4 N m, E = 2 × 10⁵ N/C, θ = 30°, 2a = 2 cm gives q = τ / (E·2a·sin θ) = 2 × 10⁻³ C.</p>';
      var r = S.p_r / 100, a = d / 2, Ea = 2 * K * p / (r * r * r), Ee = K * p / (r * r * r), short = r >= 5 * a;
      var Eax = 2 * K * p * r / Math.pow(r * r - a * a, 2), Eeq = K * p / Math.pow(r * r + a * a, 1.5);
      $('#o-d2').innerHTML = '<div class="oc-bars val"><div class="oc-bar"><span>Axial (2kp/r³)</span><span class="tr"><span class="fl or" style="width:100%"></span></span><b>' + sci(Ea) + ' N/C</b></div><div class="oc-bar"><span>Equatorial (kp/r³)</span><span class="tr"><span class="fl" style="width:50%"></span></span><b>' + sci(Ee) + ' N/C</b></div></div>' +
        '<p class="oc-why">Ratio axial : equatorial = <b>2 : 1</b>. Double r and both fields drop to one eighth (1/r³). ' + (short ? 'Here r ≫ a, so the short-dipole formulas are accurate.' : '<span style="color:var(--bad)">r is not much larger than a: exact values are axial ' + sci(Eax) + ' and equatorial ' + sci(Eeq) + ' N/C.</span>') + '</p>';
    }
  };

  /* 4 · Gauss */
  SIM.gauss = {
    html: function () { return '<div class="oc-ctl"><label>Closed surface</label>' + pills('g_shape', [['sphere', 'Sphere'], ['cube', 'Cube']], S.g_shape) + '</div><div class="oc-ctl"><label>Where is the charge?</label><span id="g-pos"></span></div>' +
      slider('g_q', 'q (µC)', -10, 10, 1) + slider('g_R', 'surface size (%)', 30, 90, 5) + '<div class="oc-ctl"><label>Extra charge outside</label>' + pills('g_out', [['0', 'None'], ['1', 'Add +5 µC outside']], S.g_out, 'or') + '</div>' + canvas('cv-g', 260) + '<div class="oc-out" id="o-g"></div>'; },
    update: function () {
      var cube = S.g_shape === 'cube', opts = [['centre', 'Centre'], ['off', 'Inside, off-centre'], ['outside', 'Outside']].concat(cube ? [['face', 'Centre of a face (JEE)'], ['edge', 'Middle of an edge (JEE)'], ['corner', 'On a corner (JEE)']] : []);
      if (!opts.some(function (x) { return x[0] === S.g_pos; })) S.g_pos = 'centre';
      $('#g-pos').innerHTML = pills('g_pos', opts, S.g_pos);
      var frac = { centre: 1, off: 1, outside: 0, face: 0.5, edge: 0.25, corner: 0.125 }[S.g_pos], q = S.g_q * 1e-6, Phi = frac * q / E0;
      var C = ctx2d('cv-g'); if (!C) return; var g = C.g, W = C.w, H = C.h, cx = W / 2, cy = H / 2, R = Math.min(W, H) * 0.42 * S.g_R / 100;
      g.fillStyle = 'rgba(42,107,224,.07)'; g.strokeStyle = '#2a6be0'; g.lineWidth = 2.5; g.beginPath();
      if (cube) g.rect(cx - R, cy - R, 2 * R, 2 * R); else g.arc(cx, cy, R, 0, 7); g.fill(); g.stroke();
      var at = { centre: [0, 0], off: [0.45, -0.35], outside: [1.6, 0.2], face: [1, 0], edge: [1, 1], corner: [1, -1] }[S.g_pos];
      var qx = cx + at[0] * R, qy = cy + at[1] * R;
      if (S.g_q) { for (var i = 0; i < 12; i++) { var a = i * Math.PI / 6; arrow(g, qx + 14 * Math.cos(a), qy + 14 * Math.sin(a), qx + (R * 0.9 + 30) * Math.cos(a), qy + (R * 0.9 + 30) * Math.sin(a), S.g_q > 0 ? 'rgba(229,72,77,.45)' : 'rgba(42,107,224,.45)', 1.3); } dot(g, qx, qy, S.g_q, 12); }
      if (S.g_out === '1') dot(g, Math.min(W - 20, cx + R + 60), cy - R * 0.6, 1, 11);
      var extra = S.g_out === '1' ? ' The +5 µC charge outside changes the field on the surface, but its lines go in and out again: its <b>net flux is zero</b>.' : '';
      var per = cube && S.g_pos === 'centre' ? '<p class="oc-why">By symmetry each of the 6 faces carries q/(6ε₀) = ' + sci(Phi / 6) + ' N m²/C.</p>' : '';
      var note = { centre: 'All of q is enclosed.', off: 'All of q is still enclosed: position inside does not matter.', outside: 'No charge is enclosed, so the total flux is zero.', face: 'Half of the charge’s field enters this cube: q/(2ε₀).', edge: 'A quarter: four cubes share the edge, q/(4ε₀).', corner: 'One eighth: eight cubes share the corner, q/(8ε₀).' }[S.g_pos];
      $('#o-g').innerHTML = '<div class="oc-eq">Φ = ' + ({ 1: 'q/ε₀', 0: '0', 0.5: 'q/(2ε₀)', 0.25: 'q/(4ε₀)', 0.125: 'q/(8ε₀)' }[frac]) + ' = <b>' + sci(Phi) + ' N m²/C</b></div><div class="oc-good">' + note + extra + '</div>' + per +
        '<p class="oc-why"><b>Resize the surface:</b> the flux does not change. A bigger surface has a weaker field at each point but more area, and the two effects cancel exactly.</p>';
    }
  };

  /* 5 · E versus r */
  var GR = { point: 'Point charge', line: 'Infinite line (λ)', sheet: 'Infinite sheet (σ)', two: 'Two opposite sheets', shell: 'Thin spherical shell', solid: 'Solid sphere (JEE)' };
  SIM.graph = {
    html: function () { return '<div class="oc-ctl"><label>Charge distribution</label>' + pills('gr', Object.keys(GR).map(function (k) { return [k, GR[k]]; }), S.gr, 'or') + '</div>' + canvas('cv-r', 280) + '<div class="oc-out" id="o-r"></div>'; },
    update: function () {
      var C = ctx2d('cv-r'); if (!C) return; var g = C.g, W = C.w, H = C.h, x0 = 50, y0 = H - 34, xw = W - 80, yh = H - 60, two = S.gr === 'two';
      function E(r) { switch (S.gr) { case 'point': return 1 / (r * r); case 'line': return 1 / r; case 'sheet': return 0.5; case 'two': return (r > 1 && r < 3) ? 1 : 0; case 'shell': return r < 1 ? 0 : 1 / (r * r); case 'solid': return r < 1 ? r : 1 / (r * r); } return 0; }
      var cap = S.gr === 'point' ? 1.6 : S.gr === 'line' ? 2.2 : 1.2;
      g.strokeStyle = '#14213d'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(x0, 20); g.lineTo(x0, y0); g.lineTo(x0 + xw, y0); g.stroke();
      g.fillStyle = '#5b6785'; g.font = '12px sans-serif'; g.textAlign = 'center'; g.fillText(two ? 'position x across the plates' : 'distance r from the centre', x0 + xw / 2, H - 10); g.save(); g.translate(16, H / 2); g.rotate(-Math.PI / 2); g.fillText('E', 0, 0); g.restore();
      if (['shell', 'solid'].indexOf(S.gr) > -1 || two) {
        var marks = two ? [1, 3] : [1]; marks.forEach(function (m) { var xm = x0 + m / 4 * xw; g.setLineDash([4, 4]); g.strokeStyle = '#ff6b0a'; g.beginPath(); g.moveTo(xm, 20); g.lineTo(xm, y0); g.stroke(); g.setLineDash([]); g.fillStyle = '#c2410c'; g.fillText(two ? 'plate' : 'r = R', xm, y0 + 14); });
      }
      g.strokeStyle = '#2a6be0'; g.lineWidth = 3; g.beginPath(); var first = true;
      for (var i = 0; i <= 400; i++) { var r = 0.02 + 3.98 * i / 400, e = Math.min(cap, E(r)), X = x0 + r / 4 * xw, Y = y0 - e / cap * yh * 0.95; if (first) { g.moveTo(X, Y); first = false; } else g.lineTo(X, Y); }
      g.stroke();
      var txt = { point: 'E = kq/r²: falls fast, infinite as r → 0.', line: 'E = λ/(2πε₀r): falls as 1/r, more slowly than a point charge.', sheet: 'E = σ/(2ε₀): the same at every distance from an infinite sheet.', two: 'E = σ/ε₀ between the plates and zero outside: the two sheets’ fields add inside and cancel outside.', shell: 'E = 0 inside, kq/r² outside: it jumps at the surface and then behaves like a point charge.', solid: 'E = kqr/R³ inside (rises linearly), kq/r² outside; the maximum is at the surface (JEE).' }[S.gr];
      $('#o-r').innerHTML = '<div class="oc-eq">' + esc(GR[S.gr]) + '</div><div class="oc-good">' + txt + '</div><p class="oc-small">Graph shapes only: the vertical scale is relative.</p>';
    }
  };

  /* 6 · Charge between plates */
  SIM.plates = {
    html: function () { return '<div class="oc-ctl"><label>Particle</label>' + pills('pl_p', [['e', 'Electron'], ['p', 'Proton']], S.pl_p) + '</div>' + slider('pl_E', 'E (× 10³ N/C)', 1, 10, 1) + slider('pl_v', 'entry speed (× 10⁶ m/s)', 1, 20, 1) + canvas('cv-p', 230) + '<div class="oc-out" id="o-p"></div>'; },
    update: function () {
      var el = S.pl_p === 'e', q = QE, m = el ? ME : MP, E = S.pl_E * 1e3, v = S.pl_v * 1e6, L = 0.05, gap = 0.02;
      var a = q * E / m, t = L / v, y = 0.5 * a * t * t, hit = y > gap / 2, xh = hit ? v * Math.sqrt(gap / a) : L;
      var C = ctx2d('cv-p'); if (!C) return; var g = C.g, W = C.w, H = C.h, x0 = 40, xw = W - 120, yc = H / 2, sc = (H - 60) / gap;
      g.fillStyle = '#e5484d'; g.fillRect(x0, yc - gap / 2 * sc - 8, xw, 8); g.fillStyle = '#2a6be0'; g.fillRect(x0, yc + gap / 2 * sc, xw, 8);
      g.fillStyle = '#5b6785'; g.font = '12px sans-serif'; g.textAlign = 'left'; g.fillText('+ plate', x0 + xw + 6, yc - gap / 2 * sc); g.fillText('− plate', x0 + xw + 6, yc + gap / 2 * sc + 10);
      for (var xx = x0 + 30; xx < x0 + xw; xx += 70) arrow(g, xx, yc - gap / 2 * sc + 4, xx, yc + gap / 2 * sc - 4, '#d9def0', 1.2);
      var dir = el ? -1 : 1; /* E points from + (top) to − (bottom): the proton bends down, the electron up */
      g.strokeStyle = '#ff6b0a'; g.lineWidth = 3; g.beginPath(); g.moveTo(10, yc); g.lineTo(x0, yc);
      for (var i = 0; i <= 200; i++) { var x = xh * i / 200, yy = 0.5 * a * Math.pow(x / v, 2); g.lineTo(x0 + x / L * xw, yc + dir * yy * sc); }
      if (!hit) { var slope = a * t / v; g.lineTo(x0 + xw + 60, yc + dir * (y + slope * 60 / xw * L) * sc); }
      g.stroke();
      $('#o-p').innerHTML = '<div class="oc-eq">a = qE/m = ' + sci(a) + ' m/s² · time in field t = L/v = ' + sci(t) + ' s · ' + (hit ? 'it reaches a plate (1 cm away) before leaving' : 'deflection y = ½at² = <b>' + sci(y * 1000) + ' mm</b>') + '</div>' +
        (hit ? '<div class="oc-alert">The ' + (el ? 'electron' : 'proton') + ' hits the ' + (el ? '+' : '−') + ' plate after ' + sci(xh * 100) + ' cm. Increase the speed or lower E.</div>' : '<div class="oc-good">It leaves the plates on a parabola, y = qEx²/(2mv²), bent ' + (el ? 'towards the + plate (against E)' : 'along E, towards the − plate') + '.</div>') +
        '<p class="oc-why">Plates 5 cm long and 2 cm apart. A proton is about 1836 times heavier than an electron, so at the same speed it barely bends: same force, far smaller acceleration.</p>';
    }
  };

  /* ------------------------------------------------------------------ past papers */
  var ANA = (function () { try { return JSON.parse($('#oc-ana').textContent); } catch (e) { return null; } })();
  var FMT = { MCQ: 'Multiple choice', AR: 'Assertion–reason', SA: 'Short answer', CASE: 'Case-based', LA: 'Long answer' };

  /* ------------------------------------------------------------------ renderers */
  function renderStart() {
    var es = ANA && ANA.jee.Electrostatics;
    $('#kpis').innerHTML = [[T.length, 'topics'], [T.reduce(function (a, t) { return a + t.f.length; }, 0), 'formulas'], [SIMS.length, 'simulations'], [es ? es.n : '–', 'JEE 2026 Electrostatics questions']]
      .map(function (k) { return '<div class="oc-kpi"><b>' + k[0] + '</b><span>' + k[1] + '</span></div>'; }).join('');
    $('#p-start').innerHTML = '<h2 class="oc-sec">How to study this chapter</h2><p class="oc-lead">Chapter 1 is the foundation of everything electrical in Class 12. Learn three pictures (forces add as vectors, field lines, a Gaussian surface) and the rest follows.</p>' +
      '<ol class="oc-steps"><li><b>Charge and Coulomb’s law first.</b> Be fast with units: µC to C and cm to m. Use the Coulomb lab until “double r, quarter F” feels obvious.</li>' +
      '<li><b>Field and field lines.</b> Think of E as “force per unit positive charge”. Drag charges in the playground and predict the lines before they redraw.</li>' +
      '<li><b>The dipole.</b> Learn the two field formulas and the torque formula as a set. Check the Papers tab for how often each derivation has actually appeared.</li>' +
      '<li><b>Flux and Gauss’s law.</b> Only the charge inside counts. Then learn the three applications (wire, sheet, shell) with their E–r graphs.</li>' +
      '<li><b>Practise.</b> Past-paper questions in this Studio, then JEE mocks and your EduPulse Reinforcement set for Electrostatics.</li></ol>' +
      '<h3 class="oc-sub">How the field falls with distance</h3><div class="oc-grid oc-g4">' + [['Point charge', '1/r²'], ['Line of charge', '1/r'], ['Dipole (far away)', '1/r³'], ['Infinite sheet', 'r⁰ (constant)']].map(function (x) { return '<div class="oc-card" style="text-align:center"><div class="oc-big">' + x[1] + '</div><p>' + x[0] + '</p></div>'; }).join('') + '</div>' +
      '<div class="oc-two" style="margin-top:16px"><div class="oc-card"><span class="oc-chip ok">CBSE board</span><h3 style="margin-top:8px">Derive and draw</h3><p>Expect a derivation (dipole field or Gauss’s law application), a graph (E against r) and a one-mark concept question. Show the Gaussian surface in your diagram.</p></div>' +
      '<div class="oc-card"><span class="oc-chip vio">JEE Main</span><h3 style="margin-top:8px">Use symmetry</h3><p>Most electrostatics questions are solved by symmetry: cancel what cancels, use the right Gaussian surface, and add fields as vectors.</p></div></div>';
  }

  function renderTopics() {
    var t = T.filter(function (x) { return x.id === state.topic; })[0];
    var sim = SIMS.filter(function (s) { return s.id === t.sim; })[0];
    $('#p-topics').innerHTML = '<div class="oc-chbar">' + T.map(function (x, i) { return '<button type="button" class="oc-chbtn" data-topic="' + x.id + '" aria-pressed="' + (x.id === state.topic) + '">' + x.icon + ' ' + (i + 1) + '. ' + esc(x.name) + '</button>'; }).join('') + '</div>' +
      '<div class="oc-card"><span class="oc-chip">Topic ' + (T.indexOf(t) + 1) + ' of ' + T.length + '</span><h2 class="oc-sec" style="margin-top:8px">' + t.icon + ' ' + esc(t.name) + '</h2><p style="margin:6px 0 0;max-width:820px">' + esc(t.idea) + '</p>' +
      (sim ? '<button type="button" class="oc-btn or" style="margin-top:12px" data-opensim="' + sim.id + '">🧪 Open the ' + esc(sim.title) + '</button>' : '') + '</div>' +
      '<h3 class="oc-sub">∑ Formulas</h3><div class="oc-scroll"><table class="oc-tbl"><tr><th>Formula</th><th>Notes</th></tr>' + t.f.map(function (f) { return '<tr><td class="oc-mono" style="font-weight:600;color:var(--navy)">' + ocTex(f[0]) + '</td><td>' + esc(f[1]) + '</td></tr>'; }).join('') + '</table></div>' +
      '<h3 class="oc-sub">📏 Thumb rules, with the exception</h3><ul class="oc-list">' + t.rules.map(function (r) { return '<li class="oc-rule"><b>' + esc(r[0]) + '</b><span class="exc">' + esc(r[1]) + '</span></li>'; }).join('') + '</ul>' +
      '<h3 class="oc-sub">🧠 How to remember it</h3><div class="oc-grid oc-g2">' + t.hooks.map(function (h) { return '<div class="oc-hook"><b>' + esc(h[0]) + '</b><span>' + esc(h[1]) + '</span></div>'; }).join('') + '</div>' +
      '<h3 class="oc-sub">⚠️ Mistakes examiners see most</h3><ul class="oc-list oc-mist">' + t.mist.map(function (m) { return '<li><b>Avoid:</b> ' + esc(m) + '</li>'; }).join('') + '</ul>' +
      '<div class="oc-two" style="margin-top:18px"><div class="oc-card"><span class="oc-chip ok">Board focus</span><p style="margin-top:8px;color:var(--ink)">' + esc(t.board) + '</p></div><div class="oc-card"><span class="oc-chip vio">JEE focus</span><p style="margin-top:8px;color:var(--ink)">' + esc(t.jee) + '</p></div></div>' +
      '<div class="oc-btns" style="margin-top:16px">' + (T.indexOf(t) > 0 ? '<button type="button" class="oc-btn ghost" data-topic="' + T[T.indexOf(t) - 1].id + '">← Previous topic</button>' : '') + (T.indexOf(t) < T.length - 1 ? '<button type="button" class="oc-btn ghost" data-topic="' + T[T.indexOf(t) + 1].id + '">Next topic →</button>' : '') + '</div>';
  }

  function renderFormulas() {
    $('#p-formulas').innerHTML = '<h2 class="oc-sec">Formula sheet</h2><p class="oc-lead">Every formula in the chapter on one page, with when to use it. Print it or copy it into your formula notebook.</p>' +
      '<div class="oc-scroll"><table class="oc-tbl"><tr><th>Topic</th><th>Formula</th><th>Use it when / notes</th></tr>' + T.map(function (t) { return t.f.map(function (f, i) { return '<tr><td>' + (i ? '' : '<b>' + t.icon + ' ' + esc(t.name) + '</b>') + '</td><td class="oc-mono" style="font-weight:600;color:var(--navy)">' + ocTex(f[0]) + '</td><td>' + esc(f[1]) + '</td></tr>'; }).join(''); }).join('') + '</table></div>' +
      '<h3 class="oc-sub">Constants</h3><div class="oc-grid oc-g4">' + [['k = 1/(4πε₀)', '9 × 10⁹ N m² C⁻²'], ['ε₀', '8.85 × 10⁻¹² C² N⁻¹ m⁻²'], ['e', '1.6 × 10⁻¹⁹ C'], ['mₑ', '9.1 × 10⁻³¹ kg']].map(function (c) { return '<div class="oc-card"><b class="oc-mono">' + c[0] + '</b><p>' + c[1] + '</p></div>'; }).join('') + '</div>' +
      '<div class="oc-btns" style="margin-top:14px"><button type="button" class="oc-btn ghost" onclick="window.print()">🖨️ Print this sheet</button></div>';
  }

  function renderSims() {
    var cur = SIMS.filter(function (s) { return s.id === state.sim; })[0];
    $('#p-sims').innerHTML = '<h2 class="oc-sec">Simulations</h2><p class="oc-lead">Predict first, then move the slider. Each simulation covers an idea examiners test every year.</p>' +
      '<div class="oc-grid oc-g3 oc-simgrid">' + SIMS.map(function (s) { return '<button type="button" class="oc-card" data-sim="' + s.id + '" style="text-align:left;font-family:inherit;' + (s.id === state.sim ? 'border:2px solid var(--or);' : '') + '"><h3>' + s.icon + ' ' + esc(s.title) + '</h3><p>' + esc(s.desc) + '</p></button>'; }).join('') + '</div>' +
      '<div class="oc-sim" id="simbox" style="margin-top:16px"><div class="oc-simhead"><div><h3 style="font-size:22px">' + cur.icon + ' ' + esc(cur.title) + '</h3><p class="oc-small" style="margin:4px 0 0">' + esc(cur.desc) + '</p></div></div><div id="simbody">' + SIM[cur.id].html() + '</div></div>';
    requestAnimationFrame(function () { SIM[cur.id].update(); });
  }

  function renderPapers() {
    if (!ANA) { $('#p-papers').innerHTML = '<p class="oc-lead">Past-paper data is not available right now.</p>'; return; }
    var es = ANA.jee.Electrostatics, cap = ANA.jee.Capacitors, L = ANA.links;
    var comp = ANA.papers.map(function (p) { return p.marks; });
    var html = '<h2 class="oc-sec">Past papers: where Chapter 1 marks come from</h2><p class="oc-lead">The official CBSE Physics sample papers 2022-23 to 2024-25, read question by question, and all ' + ANA.shifts + ' shifts of JEE Main 2026.</p>' +
      '<div class="oc-grid oc-g4">' +
      '<div class="oc-card"><span class="oc-chip ok">CBSE</span><div class="oc-big" style="margin-top:8px">' + ANA.unit + '</div><p>marks for Units I and II together (Electrostatics and Current Electricity); CBSE gives one figure</p></div>' +
      '<div class="oc-card"><span class="oc-chip ok">CBSE sample papers</span><div class="oc-big" style="margin-top:8px">' + Math.min.apply(null, comp) + '–' + Math.max.apply(null, comp) + '</div><p>compulsory marks from Chapter 1 per paper (our Boards planner estimates about ' + ANA.est + ')</p></div>' +
      (es ? '<div class="oc-card"><span class="oc-chip vio">JEE Main 2026</span><div class="oc-big" style="margin-top:8px">' + es.n + '</div><p>Electrostatics questions (Chapters 1 and 2) of ' + ANA.phys + ' physics questions, in ' + es.shifts + ' of ' + ANA.shifts + ' shifts</p></div>' : '') +
      (cap ? '<div class="oc-card"><span class="oc-chip vio">For context</span><div class="oc-big" style="margin-top:8px">' + cap.n + '</div><p>Capacitor questions in JEE Main 2026, counted separately</p></div>' : '') + '</div>';
    html += '<h3 class="oc-sub">📝 Every Chapter 1 question in the CBSE sample papers</h3><div class="oc-scroll"><table class="oc-tbl"><tr><th>Paper</th><th>Q</th><th>Marks</th><th>Type</th><th>What it asked</th></tr>' +
      ANA.papers.map(function (p) { return p.rows.map(function (r) { return '<tr><td><a href="' + p.url + '" target="_blank" rel="noopener">' + esc(p.label) + '</a></td><td>' + esc(r.q) + '</td><td style="text-align:center"><b>' + r.m + '</b>' + (r.opt ? '<br><span class="oc-small">choice</span>' : '') + '</td><td>' + FMT[r.f] + '</td><td>' + esc(r.t) + '</td></tr>'; }).join(''); }).join('') + '</table></div>' +
      '<p class="oc-small" style="margin-top:6px">“Choice” marks are in an either-or question: you may answer the other option instead. The 2021-22 paper was Term 2 (electrostatics was in Term 1) and the 2025-26 paper continues the 2024-25 scheme, so neither is tagged here. Chapter 2 (potential and capacitance) questions are not counted, except the one marked as shared.</p>';
    html += '<h3 class="oc-sub">🔁 What keeps coming back</h3><ul class="oc-list">' +
      [['Gauss’s law applications with a derivation: shell (2022-23), wire or sheet (2024-25)', 'Learn all three derivations and the E–r graph for the shell.'], ['Field of charged plates and sheets (2022-23)', 'σ/ε₀ between two opposite sheets, zero outside.'], ['Dipole in a uniform field: torque (2023-24)', 'τ = pE sin θ; know it both ways (find τ, or find q).'], ['Coulomb’s law concept (2022-23)', 'Sign of the product q₁q₂ from attraction or repulsion.']]
        .map(function (x) { return '<li class="oc-rule"><b>' + esc(x[0]) + '</b><span class="oc-small">' + esc(x[1]) + '</span></li>'; }).join('') + '</ul>';
    if (es) {
      var mx = Math.max.apply(null, es.pp) || 1;
      html += '<h3 class="oc-sub">📊 JEE Main 2026: Electrostatics across the shifts</h3><div style="display:flex;gap:4px;align-items:flex-end;height:90px;padding:8px;background:#fff;border:1px solid var(--line);border-radius:14px">' +
        es.pp.map(function (n, i) { return '<div title="' + esc(ANA.shift_names[i] || '') + ': ' + n + '" style="flex:1;background:' + (n ? 'var(--or)' : '#eee8da') + ';height:' + Math.max(4, n / mx * 70) + 'px;border-radius:4px 4px 0 0"></div>'; }).join('') + '</div>' +
        '<p class="oc-small" style="margin-top:6px">Questions per shift, ' + esc(ANA.shift_names[0]) + ' to ' + esc(ANA.shift_names[ANA.shift_names.length - 1]) + '. January ' + es.jan + ', April ' + es.apr + ' · ' + es.e + ' easy, ' + es.m + ' medium, ' + es.h + ' hard · ' + esc(es.tier) + '.</p>' +
        '<div style="margin-top:6px">' + es.topics.map(function (t) { return '<span class="oc-tag">' + esc(t) + '</span>'; }).join('') + '</div>';
    }
    html += '<h3 class="oc-sub">🏋️ Practise it</h3><div class="oc-grid oc-g3">' +
      '<a class="oc-card oc-tool" href="' + L.mock + '"><span class="oc-ico or">🧠</span><h3>EduPulse-JEE Mock Test Centre</h3><p>Full JEE Main papers and mocks with a confidence check. Your report shows Electrostatics separately.</p><span class="oc-go">Open mock tests →</span></a>' +
      '<a class="oc-card oc-tool" href="' + L.reinforce + '"><span class="oc-ico">🔁</span><h3>EduPulse Reinforcement</h3><p>Short daily sets from your mentor with a confidence check. The JEE Physics bank has an Electrostatics chapter: ask your mentor to assign it.</p><span class="oc-go">Open my reinforcement →</span></a>' +
      '<a class="oc-card oc-tool" href="' + L.pcm + '"><span class="oc-ico">📈</span><h3>Class 12 PCM Analytics</h3><p>Your marks against entrance routes, a chapter priority map and a study plan.</p><span class="oc-go">Open →</span></a>' +
      '<a class="oc-card oc-tool" href="' + L.map + '"><span class="oc-ico">∑</span><h3>JEE Main syllabus map</h3><p>Every chapter ranked by its 2026 questions, with key formulas.</p><span class="oc-go">Open →</span></a>' +
      '<a class="oc-card oc-tool" href="' + L.boards + '"><span class="oc-ico">📅</span><h3>CBSE Class 12 Boards planner</h3><p>Board dates, weightage, a syllabus gap check and a planner.</p><span class="oc-go">Open →</span></a></div>' +
      '<p class="oc-note">Mentors: assign an EduPulse Reinforcement set from the mentor view (JEE, Physics, Electrostatics) after a student finishes this chapter.</p>';
    $('#p-papers').innerHTML = html;
  }

  function renderCards() {
    var cards = [];
    T.forEach(function (t) { t.hooks.forEach(function (h) { cards.push([t.name, 'Memory hook', h[0], h[1]]); }); t.rules.forEach(function (r) { cards.push([t.name, 'Thumb rule', r[0], 'Watch out: ' + r[1]]); }); t.f.forEach(function (f) { cards.push([t.name, 'Formula', 'Formula: ' + f[1], f[0]]); }); });
    $('#p-cards').innerHTML = '<h2 class="oc-sec">Memory cards</h2><p class="oc-lead">' + cards.length + ' cards. Say the answer, then tap to flip. Formula cards show the meaning first: recall the formula.</p><div class="oc-grid oc-g3">' + cards.map(function (x) {
      return '<div class="oc-flip" tabindex="0" role="button" aria-label="Flip card"><div class="oc-flip-in"><div class="oc-face"><small>' + esc(x[1]) + ' · ' + esc(x[0]) + '</small><b style="font-family:Fraunces,serif;font-size:17px;color:var(--navy)">' + esc(x[2]) + '</b></div><div class="oc-face back"><small>Answer</small><span>' + esc(x[3]) + '</span></div></div></div>'; }).join('') + '</div>';
  }

  function renderExam() {
    $('#p-exam').innerHTML = '<h2 class="oc-sec">Exam strategy</h2><p class="oc-lead">Turn what you know into marks.</p>' +
      '<h3 class="oc-sub">The derivations to know by heart</h3><ol class="oc-steps">' + ['Electric field on the axial line of a dipole (E = 2kp/r³ for r ≫ a).', 'Electric field on the equatorial line of a dipole (E = kp/r³, opposite to p).', 'Torque on a dipole in a uniform field (τ = p × E), with the stable and unstable positions.', 'Gauss’s law: field of an infinitely long straight wire (λ/2πε₀r).', 'Gauss’s law: field of an infinite plane sheet (σ/2ε₀), and two opposite sheets (σ/ε₀ between).', 'Gauss’s law: field of a thin spherical shell, inside and outside, with the E–r graph.'].map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ol>' +
      '<div class="oc-two" style="margin-top:16px"><div class="oc-card"><span class="oc-chip ok">Board answers</span><ul class="oc-list" style="margin-top:10px">' +
      ['Draw the diagram first: charges, distances, the point P, the Gaussian surface.', 'Write the formula, substitute with units, give the answer with its unit and direction.', 'For derivations, number the steps and state the assumption (r ≫ a, infinite sheet).', 'For graphs, label both axes and mark r = R.', 'Convert units at the start: µC → C, cm → m.'].map(function (t) { return '<li>✅ ' + esc(t) + '</li>'; }).join('') + '</ul></div>' +
      '<div class="oc-card"><span class="oc-chip vio">JEE Main</span><ul class="oc-list" style="margin-top:10px">' +
      ['Look for symmetry before calculating: many fields cancel.', 'For flux, count only the enclosed charge; for a charge on a cube corner use q/(8ε₀).', 'Check limiting cases: does your answer give kq/r² far away?', 'For ratio questions, write the formula once and cancel common factors.', 'Balance problems (oil drop, charged ball on a thread): set qE equal to mg or resolve tension.'].map(function (t) { return '<li>⚡ ' + esc(t) + '</li>'; }).join('') + '</ul></div></div>' +
      '<h3 class="oc-sub">A two-week plan for this chapter</h3><div class="oc-grid oc-g2">' + [['Week 1', 'Topics 1 to 5: charge, Coulomb, superposition, field, field lines. Coulomb lab and field-lines playground. Ten numericals.'], ['Week 2', 'Topics 6 to 9: dipole, continuous charge, flux and Gauss with applications. Dipole and Gauss labs. All six derivations twice, then the past-paper questions.']].map(function (w) { return '<div class="oc-card"><span class="oc-chip or">' + w[0] + '</span><p style="margin-top:8px;color:var(--ink)">' + esc(w[1]) + '</p></div>'; }).join('') + '</div>';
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
    var t = e.target.closest('[data-tab],[data-goto],[data-topic],[data-sim],[data-opensim],[data-pill],[data-act],.oc-flip'); if (!t || !t.closest('#oc')) return;
    var d = t.dataset;
    if (d.tab) return show(d.tab);
    if (d.goto) { show(d.goto); return toTabs(); }
    if (d.topic) { state.topic = d.topic; show('topics'); return toTabs(); }
    if (d.opensim) { state.sim = d.opensim; show('sims'); return toTabs(); }
    if (d.sim) { state.sim = d.sim; show('sims'); var b = $('#simbox'); if (b) b.scrollIntoView({ behavior: 'smooth', block: 'start' }); return; }
    if (t.classList.contains('oc-flip')) return t.classList.toggle('on');
    if (d.pill) {
      S[d.pill] = isNaN(+d.v) || d.pill === 'g_out' ? d.v : +d.v;
      $$('[data-pill="' + d.pill + '"]').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.v === d.v)); });
      if (d.pill === 'preset') { charges = PRESETS[d.v].map(function (c) { return c.slice(); }); probe = null; }
      return SIM[state.sim].update();
    }
    if (d.act) {
      if (d.act === 'addp' && charges.length < 6) charges.push([0.2 + Math.random() * 0.6, 0.2 + Math.random() * 0.6, 1]);
      if (d.act === 'addn' && charges.length < 6) charges.push([0.2 + Math.random() * 0.6, 0.2 + Math.random() * 0.6, -1]);
      if (d.act === 'del' && charges.length > 1) charges.pop();
      return SIM.field.update();
    }
  });
  document.addEventListener('input', function (e) { var k = e.target.dataset && e.target.dataset.k; if (!k) return; S[k] = +e.target.value; var s = $('[data-show="' + k + '"]'); if (s) s.textContent = S[k]; SIM[state.sim].update(); });
  document.addEventListener('keydown', function (e) { if ((e.key === 'Enter' || e.key === ' ') && e.target.classList && e.target.classList.contains('oc-flip')) { e.preventDefault(); e.target.classList.toggle('on'); } });
  /* drag charges in the playground */
  function rel(ev, c) { var r = c.getBoundingClientRect(); return [(ev.clientX - r.left) / r.width, (ev.clientY - r.top) / r.height]; }
  document.addEventListener('pointerdown', function (ev) {
    var c = ev.target; if (c.id !== 'cv-f') return; var p = rel(ev, c), W = c.clientWidth, H = c.clientHeight;
    drag = -1; charges.forEach(function (q, i) { if (Math.hypot((q[0] - p[0]) * W, (q[1] - p[1]) * H) < 22) drag = i; });
    if (drag < 0) { probe = p; SIM.field.update(); } else c.setPointerCapture(ev.pointerId);
  });
  document.addEventListener('pointermove', function (ev) { if (drag < 0 || ev.target.id !== 'cv-f') return; var p = rel(ev, ev.target); charges[drag][0] = Math.min(0.97, Math.max(0.03, p[0])); charges[drag][1] = Math.min(0.95, Math.max(0.05, p[1])); SIM.field.update(); });
  document.addEventListener('pointerup', function () { drag = -1; });
  window.addEventListener('resize', function () { if (state.tab === 'sims') SIM[state.sim].update(); });

  renderStart();
  var h = (location.hash || '').slice(1).split('-');
  if (h[0] === 'topics' && T.some(function (t) { return t.id === h[1]; })) state.topic = h[1];
  if (h[0] === 'sims' && SIMS.some(function (s) { return s.id === h[1]; })) state.sim = h[1];
  show(['start', 'topics', 'formulas', 'sims', 'papers', 'cards', 'exam'].indexOf(h[0]) > -1 ? h[0] : 'start', false);
})();
