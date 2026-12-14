/* Physics Studio · Chapter 5 · Magnetism and Matter (members).
   Topics, formula sheet, six simulations, past papers, memory cards and exam strategy. Static data; nothing is stored or sent.
   Constants: μ₀ = 4π × 10⁻⁷ T m/A, Earth’s field at the magnetic equator about 30 μT, Bohr magneton 9.27 × 10⁻²⁴ A m². Apostrophes use ’. */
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

  /* ------------------------------------------------------------------ topics */
  var T = [
    { id: 'magnet', icon: '🧲', name: 'The bar magnet and Gauss’s law for magnetism',
      idea: 'A bar magnet has a north and a south pole, but the poles never come apart: cut a magnet and each piece is a smaller magnet. Magnetic field lines are closed loops, which is why the total magnetic flux through any closed surface is zero.',
      f: [['∮ B · dA = 0', 'Gauss’s law for magnetism: no isolated magnetic poles'], ['m = N I A', 'a current loop or solenoid acts as a bar magnet of this moment'], ['B_axial = (μ₀ / 4π) 2m / r³', 'on the axis, far from the magnet (r ≫ length)'], ['B_equatorial = (μ₀ / 4π) m / r³', 'on the perpendicular bisector: half the axial value at the same distance'], ['m = q_m × 2l', 'pole strength times magnetic length']],
      rules: [['Field lines are closed loops: outside from N to S, inside from S to N', 'Never say the lines start at N and end at S.'],
        ['Field lines never cross, and closer lines mean a stronger field', 'A crossing would give two directions of B at one point.'],
        ['Cutting a magnet gives two magnets, each with a north and a south pole', 'Cut across its length, the pole strength stays the same and the moment halves, because the length halves. A cut along its length halves the pole strength instead.']],
      hooks: [['“No monopoles: every line that leaves comes back”', 'The flux through a closed surface is zero.'], ['“Axial is twice equatorial”', 'B_axial = 2 B_equatorial at the same distance.']],
      mist: ['Drawing the field lines of a bar magnet as stopping at the poles.', 'Comparing electric flux (not zero for a charge) with magnetic flux (always zero).'],
      board: 'Field lines of a bar magnet, equivalence of a solenoid and a bar magnet, Gauss’s law statement.', jee: 'Axial and equatorial fields, force between two magnets, the field of a magnet cut or bent into a ring.', sim: 'field' },
    { id: 'dipole', icon: '🧭', name: 'A magnetic dipole in a uniform field',
      idea: 'A magnet in a uniform field feels a torque that turns it into line with the field, and no net force. Displaced slightly, it swings back and forth like a pendulum: this is how a compass needle behaves.',
      f: [['τ = m × B, τ = m B sin θ', 'torque on a dipole; θ is the angle between m and B'], ['U = − m · B = − m B cos θ', 'potential energy; lowest when m ∥ B'], ['W = m B (cos θ₁ − cos θ₂)', 'work done turning the dipole from θ₁ to θ₂'], ['T = 2π √(I / mB)', 'period of small oscillations; I is the moment of inertia'], ['Equilibrium: stable at θ = 0°, unstable at θ = 180°', 'U = −mB and +mB']],
      rules: [['In a uniform field the net force is zero; only the torque acts', 'In a non-uniform field there is also a net force.'],
        ['The period of small oscillations falls as the field increases, T ∝ 1/√B', 'Four times the field halves the period.'],
        ['Same formulas as an electric dipole, with p → m and E → B', 'The only difference is that magnetic monopoles do not exist.']],
      hooks: [['“Torque turns it home, energy is lowest at home”', 'Home means m along B.']],
      mist: ['Using the angle between the magnet and the perpendicular instead of the field.', 'Treating the period of oscillation as independent of B.'],
      board: 'Torque on a magnetic dipole, potential energy and work done in rotating it; oscillating magnet numericals.', jee: 'Vibration magnetometer, two magnets oscillating together or in opposition, work to turn a magnet through an angle.', sim: 'dipole' },
    { id: 'earth', icon: '🌍', name: 'Earth’s magnetism (enrichment, beyond CBSE 2025-26)',
      idea: 'The Earth behaves like a huge bar magnet whose south pole is near the geographic north. At any place the field is described by three elements: the declination, the dip and the horizontal component.',
      f: [['B_H = B_E cos δ', 'horizontal component'], ['B_V = B_E sin δ', 'vertical component'], ['tan δ = B_V / B_H', 'angle of dip from the two components'], ['B_E = √(B_H² + B_V²)', 'total field'], ['tan δ = 2 tan λ', 'dipole model, λ the geomagnetic latitude']],
      rules: [['At the magnetic equator the dip is 0° (needle horizontal); at the magnetic poles it is 90° (needle vertical)', 'B_V is zero at the equator and B_H is zero at the poles.'],
        ['Declination is the angle between geographic and magnetic north; dip is the angle the field makes with the horizontal', 'Do not mix them up.'],
        ['The field is about 0.3 to 0.6 gauss (30 to 60 μT) at the surface', 'A fridge magnet is about a hundred times stronger.']],
      hooks: [['“Dip: down at the poles, flat at the equator”', 'δ rises from 0° to 90°.'], ['“cos for horizontal, sin for vertical”', 'B_H = B cos δ, B_V = B sin δ.']],
      mist: ['Swapping sin and cos for B_H and B_V.', 'Calling the Earth’s north magnetic pole a north pole of the magnet inside (it is a south pole).'],
      board: 'Define declination, dip and horizontal component; find B_V or the dip from given values.', jee: 'Combined fields of a magnet and the Earth, neutral points, tangent galvanometer links.', sim: 'earth' },
    { id: 'mag', icon: '📏', name: 'Magnetisation, intensity and susceptibility',
      idea: 'Put a material in a field and its atoms become tiny magnets, adding their own field. Magnetisation M counts the magnetic moment per unit volume; the susceptibility χ says how strongly the material responds.',
      f: [['M = m_net / V', 'magnetisation, A/m'], ['B = μ₀ (H + M)', 'total field inside the material'], ['M = χ H', 'linear materials; χ has no unit'], ['μ_r = 1 + χ,  μ = μ₀ μ_r', 'relative and absolute permeability'], ['B = μ₀ μ_r H', 'for a solenoid with a core, H = n I']],
      rules: [['H comes from the free current (H = nI in a solenoid); M is the material’s response', 'B = μ₀H in vacuum, μ₀μ_r H with a core.'],
        ['χ is a small negative number for diamagnets, small positive for paramagnets, large positive for ferromagnets', 'The sign tells the family.'],
        ['μ_r is just below 1, just above 1, or much greater than 1 for the three families', 'This is the one-mark question asked in 2023-24.']],
      hooks: [['“B is H plus M, times μ-zero”', 'B = μ₀(H + M).'], ['“One plus chi”', 'μ_r = 1 + χ.']],
      mist: ['Confusing H (intensity) and B (field).', 'Forgetting that χ has no unit.'],
      board: 'Define magnetisation, intensity, susceptibility and permeability; relation between them; identify a material from μ_r (2023-24).', jee: 'Solenoid with a core, field inside a material, χ from given B and H.', sim: 'mag' },
    { id: 'dia', icon: '🔬', name: 'Diamagnetic and paramagnetic materials',
      idea: 'In a diamagnet every atom has zero net moment; a field induces a tiny opposing moment, so the material is weakly repelled. In a paramagnet atoms have permanent moments that line up a little with the field, so it is weakly attracted.',
      f: [['Diamagnetic: −1 ≤ χ < 0, μ_r < 1', 'weakly repelled; independent of temperature (bismuth, copper, water)'], ['Paramagnetic: χ > 0 (small), μ_r > 1', 'weakly attracted (aluminium, sodium, oxygen)'], ['χ = C / T', 'Curie’s law for paramagnets; C is the Curie constant'], ['Superconductor: χ = −1', 'perfect diamagnet, expels the field (Meissner effect)']],
      rules: [['Field lines are expelled from a diamagnet and concentrated in a paramagnet', 'This is how to identify specimens from a picture (2022-23).'],
        ['Heating a paramagnet reduces its susceptibility (χ ∝ 1/T); a diamagnet does not care', 'Thermal motion scrambles the alignment.'],
        ['Every material has some diamagnetism, but it is hidden when paramagnetism or ferromagnetism is present', 'It is the weakest effect.']],
      hooks: [['“Dia = denied (repelled), Para = pulled weakly, Ferro = fiercely pulled”', 'The three families in one line.'], ['“Para: hotter, weaker”', 'χ = C/T.']],
      mist: ['Saying a diamagnet’s χ depends on temperature.', 'Describing the field lines as entering a diamagnet.'],
      board: 'Identify specimens A and B from field lines and compare their susceptibilities (2022-23), the three families with examples and properties.', jee: 'Curie’s law numericals, force on a sample in a non-uniform field, levitation of a superconductor.', sim: 'curie' },
    { id: 'ferro', icon: '🧲', name: 'Ferromagnetism and the hysteresis loop (hysteresis is enrichment)',
      idea: 'In iron, cobalt and nickel, neighbouring atoms line up in domains, which grow in a field and give a very large magnetisation that stays after the field is removed. Plotting B against H gives a loop, and its shape decides what the material is good for.',
      f: [['Retentivity: B left when H = 0', 'the loop crossing on the B axis'], ['Coercivity: reverse H that brings B to zero', 'the loop crossing on the H axis'], ['Energy lost per cycle per unit volume = area of the loop', '∮ H dB, released as heat'], ['T_C: Curie temperature', 'above it a ferromagnet becomes paramagnetic'], ['χ = C / (T − T_C)', 'Curie–Weiss law above T_C']],
      rules: [['As H increases, a ferromagnet’s permeability first rises, then falls toward saturation', 'In the 2022-23 paper: the permeability decreases as the field is increased well beyond the steep part of the curve.'],
        ['Soft iron: small coercivity, thin loop, little energy loss: use it for transformer cores and electromagnets', 'It magnetises and demagnetises easily.'],
        ['Steel and alnico: large retentivity and coercivity, fat loop: use them for permanent magnets', 'They keep their magnetism.']],
      hooks: [['“Soft is thin, hard is fat”', 'Soft iron has a thin loop, steel a fat one.'], ['“Curie: ferro fades to para”', 'Above T_C the domains break up.']],
      mist: ['Confusing retentivity (on the B axis) with coercivity (on the H axis).', 'Choosing steel for a transformer core.'],
      board: 'Domains, hysteresis loop with retentivity and coercivity, why soft iron suits electromagnets and steel suits permanent magnets, effect of increasing the field on permeability (2022-23).', jee: 'Loop-area energy loss, Curie temperature, the choice of material for a given job.', sim: 'hyst' },
    { id: 'atom', icon: '⚛️', name: 'Origin of magnetism in atoms (enrichment; the orbital moment was asked in the 2023-24 sample paper)',
      idea: 'A circulating electron is a tiny current loop, so it has a magnetic moment tied to its angular momentum. Together with the electron’s spin, this gives each atom its magnetic behaviour.',
      f: [['m = I A = (e / T) π r²', 'orbiting electron as a current loop'], ['m = e L / 2 mₑ', 'orbital magnetic moment; L = mₑ v r (2023-24)'], ['L = n h / 2π', 'Bohr quantisation'], ['μ_B = e h / 4π mₑ = 9.27 × 10⁻²⁴ A m²', 'Bohr magneton: the smallest orbital moment unit']],
      rules: [['The moment is directed opposite to L for an electron (negative charge)', 'The magnitude is e/2mₑ times L.'],
        ['The ratio m/L = e/2mₑ is the same for every orbit', 'It is called the gyromagnetic ratio.'],
        ['Filled shells cancel: diamagnetism comes from atoms with no net moment', 'Unpaired electrons give paramagnetism.']],
      hooks: [['“e over two m, times L”', 'm = eL/2mₑ.']],
      mist: ['Writing e/mₑ instead of e/2mₑ.', 'Using the electron’s mass in grams.'],
      board: 'Orbital magnetic moment of an electron in terms of angular momentum (2023-24).', jee: 'Moment of a charged rotating ring or disc, Bohr magneton, ratio of moments for two orbits.', sim: 'dipole' }
  ];

  /* ------------------------------------------------------------------ simulations */
  var SIMS = [
    { id: 'field', icon: '🧲', title: 'Bar magnet field lines', desc: 'Field lines of a bar magnet, the axial and equatorial fields at a distance, and what happens when you cut the magnet in two.' },
    { id: 'dipole', icon: '🧭', title: 'Dipole in a field', desc: 'Torque, potential energy and the oscillation period of a magnet in a uniform field.' },
    { id: 'earth', icon: '🌍', title: 'Earth’s magnetic field (enrichment)', desc: 'Dip angle, horizontal and vertical components against latitude, and the compass needle.' },
    { id: 'mag', icon: '📏', title: 'Magnetisation lab', desc: 'Put a diamagnetic, paramagnetic or ferromagnetic core in a field: M, B and μ_r, with the field lines bending in or out.' },
    { id: 'curie', icon: '🌡️', title: 'Susceptibility and temperature (Curie laws are enrichment)', desc: 'Curie’s law for a paramagnet, a constant diamagnet, and the Curie temperature of a ferromagnet.' },
    { id: 'hyst', icon: '➰', title: 'Hysteresis loop (enrichment)', desc: 'Compare soft iron and steel: retentivity, coercivity and the energy lost per cycle.' }
  ];
  var S = { fm: 2, fr: 20, fmode: 'whole', dm: 2, dB: 0.5, dth: 30, dI: 20, el: 30, eB: 30, hmat: 'para', hH: 1000, cmode: 'para', cT: 300, hsoft: 'soft', hm: 5 };
  var state = { tab: 'start', topic: 'magnet', sim: 'field' }, raf = 0, phase = 0;

  function pills(name, items, cur, cls) { return items.map(function (x) { return '<button type="button" class="oc-pill ' + (cls || '') + '" data-pill="' + name + '" data-v="' + x[0] + '" aria-pressed="' + (String(x[0]) === String(cur)) + '">' + x[1] + '</button>'; }).join(''); }
  function slider(k, label, min, max, step, unit) { return '<label class="oc-mono" style="font-size:12px;display:flex;gap:10px;align-items:center;margin:6px 0">' + label + '<input type="range" data-k="' + k + '" min="' + min + '" max="' + max + '" step="' + step + '" value="' + S[k] + '" style="flex:1;max-width:320px"><b data-show="' + k + '">' + S[k] + '</b>' + (unit || '') + '</label>'; }
  function canvas(id, h) { return '<canvas id="' + id + '" style="width:100%;height:' + h + 'px;background:#fff;border:1px solid var(--line);border-radius:14px;display:block;touch-action:none"></canvas>'; }
  function ctx2d(id) { var c = $('#' + id); if (!c) return null; var d = window.devicePixelRatio || 1, w = c.clientWidth, h = c.clientHeight; if (c.width !== Math.round(w * d)) { c.width = Math.round(w * d); c.height = Math.round(h * d); } var g = c.getContext('2d'); g.setTransform(d, 0, 0, d, 0, 0); g.clearRect(0, 0, w, h); return { g: g, w: w, h: h, c: c }; }
  function arrow(g, x1, y1, x2, y2, col, wd) { var a = Math.atan2(y2 - y1, x2 - x1), hl = Math.min(10, Math.hypot(x2 - x1, y2 - y1) * 0.4); g.strokeStyle = g.fillStyle = col; g.lineWidth = wd || 2; g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke(); g.beginPath(); g.moveTo(x2, y2); g.lineTo(x2 - hl * Math.cos(a - 0.4), y2 - hl * Math.sin(a - 0.4)); g.lineTo(x2 - hl * Math.cos(a + 0.4), y2 - hl * Math.sin(a + 0.4)); g.closePath(); g.fill(); }
  function axes(g, x0, y0, xw, yh, xl, yl, H) { g.strokeStyle = '#14213d'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(x0, y0 - yh); g.lineTo(x0, y0); g.lineTo(x0 + xw, y0); g.stroke(); g.fillStyle = '#5b6785'; g.font = '11px sans-serif'; g.textAlign = 'center'; g.fillText(xl, x0 + xw / 2, H - 6); g.save(); g.translate(13, y0 - yh / 2); g.rotate(-Math.PI / 2); g.fillText(yl, 0, 0); g.restore(); }
  function rerender() { var b = $('#simbody'); if (b) { b.innerHTML = SIM[state.sim].html(); SIM[state.sim].update(); } }
  var SIM = {};

  /* 1 · bar magnet field lines */
  function trace(poles, cx, cy, W, H, g) {
    var xmin = Math.min.apply(null, poles.map(function (p) { return p.x; })) - 1, xmax = Math.max.apply(null, poles.map(function (p) { return p.x; })) + 1;
    function B(x, y) { var bx = 0, by = 0; poles.forEach(function (p) { var dx = x - p.x, dy = y - p.y, d2 = dx * dx + dy * dy + 1e-6, d3 = d2 * Math.sqrt(d2); bx += p.q * dx / d3; by += p.q * dy / d3; }); return [bx, by]; }
    poles.forEach(function (p0) {
      var side = p0.x >= cx ? 1 : -1, sg = p0.q > 0 ? 1 : -1;
      for (var a = 0; a < 360; a += 20) {
        var ang = a * Math.PI / 180; if (Math.cos(ang) * side < -0.01) continue;
        var x = p0.x + 16 * Math.cos(ang), y = p0.y + 16 * Math.sin(ang), pts = [[x, y]], k;
        if (x > xmin && x < xmax && Math.abs(y - p0.y) < 14) continue;
        for (k = 0; k < 1200; k++) {
          var b = B(x, y), m = Math.hypot(b[0], b[1]) || 1; x += sg * 3 * b[0] / m; y += sg * 3 * b[1] / m; pts.push([x, y]);
          if (x < 0 || x > W || y < 0 || y > H) break;
          if (poles.some(function (p) { return p.q * p0.q < 0 && Math.hypot(x - p.x, y - p.y) < 8; })) break;
        }
        g.strokeStyle = 'rgba(42,107,224,.75)'; g.lineWidth = 1.5; g.beginPath(); pts.forEach(function (q, i) { if (i) g.lineTo(q[0], q[1]); else g.moveTo(q[0], q[1]); }); g.stroke();
        if (pts.length > 10) { var i = Math.floor(pts.length * 0.45), q1 = pts[i], q2 = pts[i + 2] || pts[i]; if (sg > 0) arrow(g, q1[0], q1[1], q2[0], q2[1], '#2a6be0', 1.5); else arrow(g, q2[0], q2[1], q1[0], q1[1], '#2a6be0', 1.5); }
      }
    });
  }
  SIM.field = {
    html: function () { return '<div class="oc-ctl"><label>Magnet</label>' + pills('fmode', [['whole', 'One bar magnet'], ['cut', 'Cut into two']], S.fmode, 'or') + '</div>' + slider('fm', 'magnetic moment m (A m²)', 0.1, 10, 0.1) + slider('fr', 'distance r from the centre (cm)', 5, 50, 1) + canvas('cv-f', 250) + '<div class="oc-out" id="o-f"></div>'; },
    update: function () {
      var o = $('#o-f'), C = ctx2d('cv-f'); if (!o || !C) return; var g = C.g, W = C.w, H = C.h, cx = W / 2, cy = H / 2, hl = 70, i, m = S.fm, r = S.fr / 100;
      var poles = S.fmode === 'whole' ? [{ x: cx + hl, y: cy, q: 1 }, { x: cx - hl, y: cy, q: -1 }] : [{ x: cx + hl, y: cy, q: 1 }, { x: cx + 6, y: cy, q: -1 }, { x: cx - 6, y: cy, q: 1 }, { x: cx - hl, y: cy, q: -1 }];
      trace(poles, cx, cy, W, H, g);
      function mg(x1, x2) { g.fillStyle = '#e5484d'; g.fillRect((x1 + x2) / 2, cy - 14, (x2 - x1) / 2, 28); g.fillStyle = '#2a6be0'; g.fillRect(x1, cy - 14, (x2 - x1) / 2, 28); g.fillStyle = '#fff'; g.font = 'bold 13px sans-serif'; g.textAlign = 'center'; g.fillText('S', x1 + (x2 - x1) / 4, cy + 5); g.fillText('N', x1 + 3 * (x2 - x1) / 4, cy + 5); }
      if (S.fmode === 'whole') mg(cx - hl, cx + hl); else { mg(cx - hl, cx - 4); mg(cx + 4, cx + hl); }
      var ba = 1e-7 * 2 * m / (r * r * r), be = 1e-7 * m / (r * r * r), mm = S.fmode === 'whole' ? m : m / 2;
      o.innerHTML = '<div class="oc-eq">On the axis: B = (μ₀/4π)·2m/r³ = <b>' + sci(ba) + ' T</b> · on the perpendicular bisector: B = (μ₀/4π)·m/r³ = <b>' + sci(be) + ' T</b> · ratio axial : equatorial = ' + sci(ba / be, 1) + ' : 1</div>' +
        (S.fmode === 'whole' ? '<p class="oc-why">Outside the magnet the lines run from N to S; inside, from S to N, so every line closes on itself. Total flux through any closed surface is zero: ∮B·dA = 0.</p>' : '<div class="oc-good">Cut the magnet in the middle and you do not get a separate N and S: each half is a complete magnet with its own N and S. The pole strength is unchanged and the length is halved, so each half has moment m/2 = ' + sci(mm) + ' A m². Magnetic monopoles do not exist.</div>') +
        '<p class="oc-small">Lines are drawn from pole to pole by following the field of two poles; the distance formulas hold for r much larger than the magnet.</p>';
    }
  };

  /* 2 · dipole in a field */
  SIM.dipole = {
    html: function () { return slider('dm', 'magnetic moment m (A m²)', 0.1, 5, 0.1) + slider('dB', 'field B (mT)', 0.1, 10, 0.1) + slider('dth', 'angle θ between m and B (°)', 0, 180, 5) + slider('dI', 'moment of inertia I (× 10⁻⁶ kg m²)', 1, 200, 1) + canvas('cv-d', 210) + '<div class="oc-out" id="o-d"></div>'; },
    update: function () {
      var o = $('#o-d'), C = ctx2d('cv-d'); if (!o || !C) return; var m = S.dm, B = S.dB * 1e-3, th = S.dth * Math.PI / 180, I = S.dI * 1e-6, g = C.g, W = C.w, H = C.h, i;
      var tau = m * B * Math.sin(th), U = -m * B * (S.dth === 90 ? 0 : Math.cos(th)), Tp = 2 * Math.PI * Math.sqrt(I / (m * B));
      var cx = W * 0.25, cy = H / 2;
      for (i = 0; i < 4; i++) arrow(g, 12, 30 + i * 50, W * 0.5 - 10, 30 + i * 50, 'rgba(42,107,224,.5)', 1.5); g.fillStyle = '#2a6be0'; g.font = '12px sans-serif'; g.textAlign = 'left'; g.fillText('B', W * 0.5 - 8, 24);
      g.save(); g.translate(cx, cy); g.rotate(-th); g.fillStyle = '#2a6be0'; g.fillRect(-70, -4, 70, 8); g.fillStyle = '#e5484d'; g.fillRect(0, -4, 70, 8); g.restore();
      g.fillStyle = '#c2410c'; g.beginPath(); g.arc(cx, cy, 5, 0, 7); g.fill(); arrow(g, cx, cy, cx + 55 * Math.cos(th), cy - 55 * Math.sin(th), '#1a8f5a', 2.5); g.fillStyle = '#1a8f5a'; g.fillText('m (S to N)', cx + 62 * Math.cos(th) - 6, cy - 62 * Math.sin(th) - 4);
      var x0 = W * 0.6, xw = W * 0.35, y0 = H - 34, yh = H - 70, ym = y0 - yh / 2; axes(g, x0, y0, xw, yh, 'angle θ (0 to 180°)', 'U', H);
      g.strokeStyle = '#ccd3e3'; g.lineWidth = 1; g.beginPath(); g.moveTo(x0, ym); g.lineTo(x0 + xw, ym); g.stroke(); g.strokeStyle = '#2a6be0'; g.lineWidth = 2.5; g.beginPath(); for (i = 0; i <= 90; i++) { var t = i / 90 * Math.PI; var X = x0 + i / 90 * xw, Y = ym + Math.cos(t) * yh * 0.45; if (i) g.lineTo(X, Y); else g.moveTo(X, Y); } g.stroke();
      g.fillStyle = '#e5484d'; g.beginPath(); g.arc(x0 + th / Math.PI * xw, ym + Math.cos(th) * yh * 0.45, 5.5, 0, 7); g.fill(); g.fillStyle = '#5b6785'; g.textAlign = 'center'; g.fillText('−mB', x0 - 18, ym + yh * 0.45); g.fillText('+mB', x0 - 18, ym - yh * 0.45 + 10);
      o.innerHTML = '<div class="oc-eq">τ = mB sin θ = <b>' + sci(tau) + ' N m</b> · U = −mB cos θ = <b>' + sci(U) + ' J</b> · work to turn it from θ = 0 to here = mB(1 − cos θ) = ' + sci(m * B * (1 - (S.dth === 90 ? 0 : Math.cos(th)))) + ' J</div><div class="oc-eq" style="margin-top:6px">Small oscillations: T = 2π√(I/mB) = <b>' + sci(Tp) + ' s</b> (f = ' + sci(1 / Tp) + ' Hz) · four times the field would give T/2 = ' + sci(Tp / 2) + ' s</div>' +
        '<p class="oc-why">' + (S.dth === 0 ? 'θ = 0°: m along B, stable equilibrium, minimum energy, no torque.' : S.dth === 180 ? 'θ = 180°: m opposite to B, unstable equilibrium: the slightest push sends it round to θ = 0°.' : 'The torque turns the magnet toward B. Compare the electric dipole of Chapter 1: the same equations with p → m and E → B.') + '</p>';
    }
  };

  /* 3 · Earth's field */
  SIM.earth = {
    html: function () { return slider('el', 'geomagnetic latitude λ (°, north positive)', -90, 90, 5) + slider('eB', 'field at the magnetic equator (μT)', 20, 40, 1) + canvas('cv-e', 220) + '<div class="oc-out" id="o-e"></div>'; },
    update: function () {
      var o = $('#o-e'), C = ctx2d('cv-e'); if (!o || !C) return; var la = S.el * Math.PI / 180, B0 = S.eB, g = C.g, W = C.w, H = C.h;
      var dip = Math.atan2(2 * Math.sin(la), Math.cos(la)), Bt = B0 * Math.sqrt(1 + 3 * Math.sin(la) * Math.sin(la)), Bh = Bt * Math.cos(dip), Bv = Bt * Math.sin(dip), cx = W * 0.4, cy = H * 0.42, L = 120;
      g.strokeStyle = '#8a6a3d'; g.lineWidth = 3; g.beginPath(); g.moveTo(20, cy); g.lineTo(W - 20, cy); g.stroke(); g.fillStyle = '#d9c9a8'; g.fillRect(20, cy + 1, W - 40, 50); g.fillStyle = '#5b6785'; g.font = '11px sans-serif'; g.textAlign = 'left'; g.fillText('ground', 26, cy + 22); g.fillText('north →', W - 80, cy - 8);
      var vx = L * Math.cos(dip), vy = L * Math.sin(dip); arrow(g, cx, cy, cx + vx, cy + vy, '#e5484d', 3.5); arrow(g, cx, cy, cx + vx, cy, '#2a6be0', 2.5); arrow(g, cx + vx, cy, cx + vx, cy + vy, '#1a8f5a', 2.5);
      g.fillStyle = '#e5484d'; g.fillText('B_E ' + sci(Bt) + ' μT', cx + vx / 2 - 100, cy + vy / 2 + 6); g.fillStyle = '#2a6be0'; g.fillText('B_H ' + sci(Bh), cx + vx / 2 - 10, cy - 8); g.fillStyle = '#1a8f5a'; g.fillText('B_V ' + sci(Bv), cx + vx + 6, cy + vy / 2);
      g.strokeStyle = '#ff6b0a'; g.lineWidth = 1.5; g.beginPath(); g.arc(cx, cy, 34, 0, dip, dip < 0); g.stroke(); g.fillStyle = '#c2410c'; g.fillText('δ = ' + sci(dip * 180 / Math.PI, 3) + '°', cx + 40, cy + (dip >= 0 ? 34 : -22));
      o.innerHTML = '<div class="oc-eq">Dipole model: tan δ = 2 tan λ → δ = <b>' + sci(dip * 180 / Math.PI, 3) + '°</b> · B_E = B₀√(1 + 3 sin²λ) = <b>' + sci(Bt) + ' μT</b></div><div class="oc-eq" style="margin-top:6px">B_H = B_E cos δ = <b>' + sci(Bh) + ' μT</b> · B_V = B_E sin δ = <b>' + sci(Bv) + ' μT</b> · check: tan δ = B_V/B_H = ' + sci(Math.abs(Bh) < 1e-9 ? Infinity : Bv / Bh) + '</div>' +
        '<p class="oc-why">' + (S.el === 0 ? 'At the magnetic equator the dip is 0°: the needle lies flat and B_V = 0.' : Math.abs(S.el) === 90 ? 'At a magnetic pole the dip is 90°: the needle stands vertical and B_H = 0, so a compass is useless there.' : 'Moving toward a pole the dip grows and the horizontal component shrinks. The needle’s north end dips ' + (S.el > 0 ? 'below' : 'above') + ' the horizontal in the ' + (S.el > 0 ? 'northern' : 'southern') + ' hemisphere.') + ' From B_H and δ you can find B_V = B_H tan δ.</p><p class="oc-small">A simple dipole model with the pole at the geographic axis; real values differ from place to place and drift with time. Declination is not modelled.</p>';
    }
  };

  /* 4 · magnetisation lab */
  var MATS = { dia: ['Copper (diamagnetic)', -9.6e-6, 0.3], para: ['Aluminium (paramagnetic)', 2.2e-5, -0.2], ni: ['Soft iron (ferromagnetic)', 4999, -0.7] };
  SIM.mag = {
    html: function () { return '<div class="oc-ctl"><label>Core material</label>' + pills('hmat', Object.keys(MATS).map(function (k) { return [k, MATS[k][0]]; }), S.hmat, 'or') + '</div>' + slider('hH', 'magnetising field H = nI (A/m)', 100, 5000, 100) + canvas('cv-m', 210) + '<div class="oc-out" id="o-m"></div>'; },
    update: function () {
      var o = $('#o-m'), C = ctx2d('cv-m'); if (!o || !C) return; var m = MATS[S.hmat], chi = m[1], H = S.hH, Ms = 1.7e6, sat = chi > 1 && chi * H > Ms, M = sat ? Ms : chi * H, B = MU0 * (H + M), B0 = MU0 * H, g = C.g, W = C.w, Hh = C.h, cx = W * 0.3, cy = Hh / 2, R = 48, i;
      g.fillStyle = chi < 0 ? '#fbe9e7' : chi < 1 ? '#e8f0fe' : '#e3f1e7'; g.strokeStyle = '#14213d'; g.lineWidth = 1.5; g.beginPath(); g.arc(cx, cy, R, 0, 7); g.fill(); g.stroke();
      g.strokeStyle = 'rgba(42,107,224,.8)'; g.lineWidth = 1.5; for (i = -5; i <= 5; i++) { var yi = i * 17, c = m[2]; g.beginPath(); for (var x = -W * 0.3 + 10; x <= W * 0.3 - 10; x += 4) { var y = yi * (1 + c * Math.exp(-Math.pow(x / 62, 2))); if (x > -W * 0.3 + 10) g.lineTo(cx + x, cy + y); else g.moveTo(cx + x, cy + y); } g.stroke(); }
      g.fillStyle = '#14213d'; g.font = '12px sans-serif'; g.textAlign = 'center'; g.fillText(chi < 0 ? 'lines pushed out' : chi < 1 ? 'lines drawn in slightly' : 'lines crowd into the iron', cx, Hh - 8);
      var bx = W * 0.62, bw = W * 0.34, mx = Math.max(B, B0); g.textAlign = 'left'; g.fillText('B₀ = μ₀H (no core)', bx, 44); g.fillStyle = '#b8c0d4'; g.fillRect(bx, 52, Math.max(2, Math.min(1, B0 / mx) * bw), 18); g.fillStyle = '#14213d'; g.fillText('B with the core', bx, 104); g.fillStyle = chi < 0 ? '#e5484d' : '#1a8f5a'; g.fillRect(bx, 112, Math.max(2, Math.min(1, B / mx) * bw), 18);
      o.innerHTML = '<div class="oc-eq">χ = ' + sci(chi) + ' → μ<sub>r</sub> = 1 + χ = <b>' + sci(1 + chi, 6) + '</b>' + (sat ? ' (in the linear region only)' : '') + ' · M = ' + (sat ? 'M<sub>sat</sub>' : 'χH')+ ' = ' + sci(M) + ' A/m · B = μ₀(H + M) = <b>' + sci(B) + ' T</b> (without the core: ' + sci(B0) + ' T)</div>' +
        '<div class="oc-good">' + (chi < 0 ? 'Diamagnetic: χ is a small negative number, μ_r is just below 1, the field inside is a little weaker and the sample is repelled.' : chi < 1 ? 'Paramagnetic: χ is small and positive, μ_r is just above 1, the field is slightly stronger and the sample is weakly attracted.' : 'Ferromagnetic: χ is large and positive (μ_r in the thousands), so a core multiplies the field by up to ' + sci(1 + chi, 3) + ' times at low H.' + (sat ? ' Here the iron is saturated: all its domains are aligned, M stops at about 1.7 × 10⁶ A/m and B at about 2.1 T, so the effective μ<sub>r</sub> is only ' + sci(B / B0, 3) + '.' : ' Increase H and watch it saturate.')) + '</div><p class="oc-small">Typical room-temperature values. A real ferromagnet is not linear: μ_r changes with H and saturates (see the hysteresis loop).</p>';
    }
  };

  /* 5 · susceptibility and temperature */
  SIM.curie = {
    html: function () { return '<div class="oc-ctl"><label>Material</label>' + pills('cmode', [['dia', 'Diamagnetic'], ['para', 'Paramagnetic'], ['ferro', 'Ferromagnetic (iron)']], S.cmode, 'or') + '</div>' + slider('cT', 'temperature T (K)', 100, 1400, 10) + canvas('cv-c', 230) + '<div class="oc-out" id="o-c"></div>'; },
    update: function () {
      var o = $('#o-c'), C = ctx2d('cv-c'); if (!o || !C) return; var T = S.cT, g = C.g, W = C.w, H = C.h, x0 = 56, y0 = H - 36, xw = W - 90, yh = H - 66, Tc = 1043, Cp = 6.9e-3, Cf = 1.07, mode = S.cmode, i, chi, txt;
      axes(g, x0, y0, xw, yh, 'temperature T (100 to 1400 K)', 'χ (not to scale in the iron case)', H);
      function X(t) { return x0 + (t - 100) / 1300 * xw; }
      g.lineWidth = 2.5; g.strokeStyle = '#2a6be0'; g.beginPath();
      if (mode === 'dia') { chi = -1e-5; g.moveTo(X(100), y0 - yh * 0.5); g.lineTo(X(1400), y0 - yh * 0.5); g.stroke(); g.fillStyle = '#5b6785'; g.textAlign = 'left'; g.fillText('χ ≈ −10⁻⁵, the same at every temperature', x0 + 10, y0 - yh * 0.5 - 8); txt = 'Diamagnetic: χ is a small negative number that does not depend on temperature, so heating changes nothing.'; }
      else if (mode === 'para') { chi = Cp / T; for (i = 0; i <= 100; i++) { var t = 100 + i * 13; g.lineTo(X(t), y0 - Cp / t / (Cp / 100) * yh * 0.9); } g.stroke(); g.fillStyle = '#5b6785'; g.textAlign = 'left'; g.fillText('χ = C/T: halve the temperature, double χ', x0 + 40, y0 - yh * 0.85); txt = 'Paramagnetic (Curie’s law): thermal motion works against the alignment, so χ falls as 1/T. Here C = ' + sci(Cp) + ' K (a generic paramagnetic salt; aluminium is only an example of the family, its paramagnetism is nearly temperature independent).'; }
      else { chi = T < Tc ? NaN : Cf / (T - Tc); g.fillStyle = 'rgba(26,143,90,.15)'; g.fillRect(x0, y0 - yh, X(Tc) - x0, yh); g.fillStyle = '#1a8f5a'; g.textAlign = 'left'; g.fillText('ferromagnetic: χ ≫ 1, domains aligned', x0 + 10, y0 - yh + 18); g.strokeStyle = '#2a6be0'; g.beginPath(); var f = true; for (i = 0; i <= 100; i++) { var t2 = Tc + 4 + i * 3.5, yy = y0 - Math.min(1, Cf / (t2 - Tc) / 0.3) * yh * 0.9; if (f) { g.moveTo(X(t2), yy); f = false; } else g.lineTo(X(t2), yy); } g.stroke(); g.setLineDash([4, 4]); g.strokeStyle = '#ff6b0a'; g.beginPath(); g.moveTo(X(Tc), y0); g.lineTo(X(Tc), y0 - yh); g.stroke(); g.setLineDash([]); g.fillStyle = '#c2410c'; g.fillText('T_C = 1043 K', X(Tc) + 6, y0 - 8); txt = T < Tc ? 'Below the Curie temperature (1043 K for iron) the domains are aligned: strongly ferromagnetic, χ in the thousands.' : 'Above T_C thermal motion breaks up the domains and iron becomes paramagnetic: χ = C/(T − T_C) (Curie–Weiss).'; }
      var mk = mode === 'dia' ? [X(T), y0 - yh * 0.5] : mode === 'para' ? [X(T), y0 - Cp / T / (Cp / 100) * yh * 0.9] : [X(T), T < Tc ? y0 - yh * 0.5 : y0 - Math.min(1, Cf / (T - Tc) / 0.3) * yh * 0.9];
      g.fillStyle = '#e5484d'; g.beginPath(); g.arc(mk[0], mk[1], 5.5, 0, 7); g.fill();
      o.innerHTML = '<div class="oc-eq">T = ' + T + ' K · χ = ' + (isNaN(chi) ? 'very large (ferromagnetic)' : '<b>' + sci(chi) + '</b>') + '</div><p class="oc-why">' + txt + '</p><p class="oc-small">Teaching values: iron T_C = 1043 K; nickel 627 K; cobalt 1388 K.</p>';
    }
  };

  /* 6 · hysteresis */
  var HM = { soft: ['Soft iron', 1.6, 60, 70], hard: ['Steel (hard)', 1.3, 4000, 3500] };
  SIM.hyst = {
    html: function () { return '<div class="oc-ctl"><label>Material</label>' + pills('hsoft', [['soft', 'Soft iron'], ['hard', 'Steel']], S.hsoft, 'or') + '</div>' + slider('hm', 'peak field H<sub>max</sub> (multiples of the coercive field)', 2, 8, 0.5) + canvas('cv-h', 260) + '<div class="oc-out" id="o-h"></div>'; },
    update: function () {
      var o = $('#o-h'), C = ctx2d('cv-h'); if (!o || !C) return; var m = HM[S.hsoft], Bs = m[1], Hc = m[2], w = m[3], Hm = S.hm * Hc, g = C.g, W = C.w, Hh = C.h, cx = W / 2, cy = Hh / 2, xs = (W / 2 - 40) / (8 * Hc), ys = (Hh / 2 - 24) / (Bs * 1.1), i, n = 200;
      function dn(H) { return Bs * Math.tanh((H + Hc) / w); } function up(H) { return Bs * Math.tanh((H - Hc) / w); }
      g.strokeStyle = '#14213d'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(20, cy); g.lineTo(W - 20, cy); g.moveTo(cx, 12); g.lineTo(cx, Hh - 12); g.stroke(); g.fillStyle = '#5b6785'; g.font = '11px sans-serif'; g.textAlign = 'right'; g.fillText('H (A/m)', W - 22, cy - 6); g.textAlign = 'left'; g.fillText('B (T)', cx + 6, 22);
      g.fillStyle = 'rgba(255,107,10,.18)'; g.beginPath(); for (i = 0; i <= n; i++) { var H1 = -Hm + 2 * Hm * i / n; g.lineTo(cx + H1 * xs, cy - dn(H1) * ys); } for (i = n; i >= 0; i--) { var H2 = -Hm + 2 * Hm * i / n; g.lineTo(cx + H2 * xs, cy - up(H2) * ys); } g.closePath(); g.fill();
      g.lineWidth = 2.5; g.strokeStyle = '#2a6be0'; g.beginPath(); for (i = 0; i <= n; i++) { var H3 = -Hm + 2 * Hm * i / n; if (i) g.lineTo(cx + H3 * xs, cy - dn(H3) * ys); else g.moveTo(cx + H3 * xs, cy - dn(H3) * ys); } g.stroke(); g.strokeStyle = '#e5484d'; g.beginPath(); for (i = 0; i <= n; i++) { var H4 = -Hm + 2 * Hm * i / n; if (i) g.lineTo(cx + H4 * xs, cy - up(H4) * ys); else g.moveTo(cx + H4 * xs, cy - up(H4) * ys); } g.stroke();
      var Br = Bs * Math.tanh(Hc / w); g.fillStyle = '#c2410c'; g.beginPath(); g.arc(cx, cy - Br * ys, 5, 0, 7); g.fill(); g.beginPath(); g.arc(cx - Hc * xs, cy, 5, 0, 7); g.fill(); g.textAlign = 'left'; g.fillText('retentivity', cx + 8, cy - Br * ys - 4); g.textAlign = 'right'; g.fillText('coercivity', cx - Hc * xs - 8, cy + 14);
      var area = 0; for (i = 0; i < n; i++) { var Ha = -Hm + 2 * Hm * (i + 0.5) / n; area += (dn(Ha) - up(Ha)) * (2 * Hm / n); }
      o.innerHTML = '<div class="oc-eq">' + m[0] + ': retentivity B<sub>r</sub> = <b>' + sci(Br) + ' T</b> · coercivity H<sub>c</sub> = <b>' + sci(Hc) + ' A/m</b> · energy lost per cycle (loop area) = <b>' + sci(area) + ' J/m³</b></div>' +
        '<div class="oc-good">' + (S.hsoft === 'soft' ? 'Soft iron: a thin loop, small coercivity and little energy loss: it magnetises and demagnetises easily, so it is used for transformer cores and electromagnets.' : 'Steel: a fat loop, large coercivity and large retentivity: it keeps its magnetism, so it is used for permanent magnets, but wastes a lot of energy if used in an alternating field.') + '</div><p class="oc-small">Switch between the two materials and compare the loop area. The shaded area is the energy released as heat in each cycle. Axes rescale for each material; loops are model curves, not measurements.</p>';
    }
  };

  /* ------------------------------------------------------------------ past papers and other tabs */
  var KEY = 'Magnetism & Matter';
  var ANA = (function () { try { return JSON.parse($('#oc-ana').textContent); } catch (e) { return null; } })();
  var FMT = { MCQ: 'Multiple choice', AR: 'Assertion–reason', SA: 'Short answer', CASE: 'Case-based', LA: 'Long answer' };

  function renderStart() {
    var ce = ANA && ANA.jee[KEY];
    $('#kpis').innerHTML = [[T.length, 'topics'], [T.reduce(function (a, t) { return a + t.f.length; }, 0), 'formulas'], [SIMS.length, 'simulations'], [ce ? ce.n : '–', 'JEE 2026 questions']].map(function (k) { return '<div class="oc-kpi"><b>' + k[0] + '</b><span>' + k[1] + '</span></div>'; }).join('');
    $('#p-start').innerHTML = '<h2 class="oc-sec">How to study this chapter</h2><p class="oc-lead">Magnetism and Matter is the lightest chapter in Unit III, mostly definitions and comparisons. It earns one to three marks in a board paper and very little in JEE Main, so use it for steady, cheap marks: learn the lines, sort the three material families, and be able to draw a hysteresis loop.</p>' +
      '<ol class="oc-steps"><li><b>The bar magnet.</b> Field lines, no monopoles, and the equivalence of a solenoid and a bar magnet. Use the field-line lab, including the cut-magnet test.</li>' +
      '<li><b>A dipole in a field.</b> Torque, energy and the oscillation period. These are the electric-dipole formulas of Chapter 1 with p → m.</li>' +
      '<li><b>Earth’s magnetism.</b> Declination, dip and the horizontal component. Practise finding B<sub>V</sub> or δ from two given values.</li>' +
      '<li><b>The three families.</b> Magnetisation, χ and μ<sub>r</sub>; diamagnetic, paramagnetic and ferromagnetic materials. Learn the table until you can sort an unknown specimen.</li>' +
      '<li><b>Hysteresis.</b> Retentivity, coercivity, the energy lost and why soft iron and steel are used differently.</li></ol>' +
      '<h3 class="oc-sub">Six facts to know cold</h3><div class="oc-grid oc-g3">' + [['∮ B · dA = 0', 'Gauss’s law for magnetism: no monopoles'], ['τ = mB sin θ, U = −mB cos θ', 'dipole in a uniform field'], ['B<sub>H</sub> = B<sub>E</sub> cos δ', 'horizontal component of Earth’s field'], ['μ<sub>r</sub> = 1 + χ', 'relative permeability from susceptibility'], ['χ = C / T', 'Curie’s law for a paramagnet'], ['m = e L / 2mₑ', 'orbital magnetic moment of an electron']].map(function (x) { return '<div class="oc-card"><div class="oc-big" style="font-size:20px">' + x[0] + '</div><p>' + esc(x[1]) + '</p></div>'; }).join('') + '</div>' +
      '<div class="oc-two" style="margin-top:16px"><div class="oc-card"><span class="oc-chip ok">CBSE board</span><h3 style="margin-top:8px">Short answers and one-markers</h3><p>Expect a one-mark question on the three families or on hysteresis, and sometimes a two-mark identification from a field-line picture. Learn the NCERT definitions and the comparison table word for word.</p></div>' +
      '<div class="oc-card"><span class="oc-chip vio">JEE Main</span><h3 style="margin-top:8px">A small corner</h3><p>Only a handful of questions in 2026: bar-magnet fields, work done turning a magnet, ferromagnetic domains and the Curie temperature. Chapter 4 matters far more.</p></div></div>';
  }

  function renderFormulas() {
    $('#p-formulas').innerHTML = '<h2 class="oc-sec">Formula sheet</h2><p class="oc-lead">Every formula in the chapter on one page, with when to use it. Print it or copy it into your formula notebook.</p><div class="oc-scroll"><table class="oc-tbl"><tr><th>Topic</th><th>Formula</th><th>Use it when / notes</th></tr>' +
      T.map(function (t) { return t.f.map(function (f, i) { return '<tr><td>' + (i ? '' : '<b>' + t.icon + ' ' + esc(t.name) + '</b>') + '</td><td class="oc-mono" style="font-weight:600;color:var(--navy)">' + ocTex(f[0]) + '</td><td>' + esc(f[1]) + '</td></tr>'; }).join(''); }).join('') + '</table></div>' +
      '<h3 class="oc-sub">The three families side by side</h3><div class="oc-scroll"><table class="oc-tbl"><tr><th></th><th>Diamagnetic</th><th>Paramagnetic</th><th>Ferromagnetic</th></tr>' +
      [['Susceptibility χ', 'small, negative', 'small, positive', 'large, positive'], ['Relative permeability μ_r', 'slightly below 1', 'slightly above 1', '≫ 1 (10² to 10⁵)'], ['In a non-uniform field', 'weakly repelled', 'weakly attracted', 'strongly attracted'], ['Field lines', 'expelled', 'slightly concentrated', 'strongly concentrated'], ['Temperature', 'independent', 'χ = C/T', 'becomes paramagnetic above T_C'], ['Examples', 'bismuth, copper, water, gold', 'aluminium, sodium, oxygen', 'iron, cobalt, nickel, alnico']].map(function (r) { return '<tr><td><b>' + esc(r[0]) + '</b></td><td>' + esc(r[1]) + '</td><td>' + esc(r[2]) + '</td><td>' + esc(r[3]) + '</td></tr>'; }).join('') + '</table></div>' +
      '<h3 class="oc-sub">Constants and units</h3><div class="oc-grid oc-g4">' + [['μ₀', '4π × 10⁻⁷ T m/A'], ['Earth’s field', 'about 3 × 10⁻⁵ to 6 × 10⁻⁵ T'], ['μ_B', '9.27 × 10⁻²⁴ A m²'], ['1 gauss', '10⁻⁴ T']].map(function (c) { return '<div class="oc-card"><b class="oc-mono">' + c[0] + '</b><p>' + c[1] + '</p></div>'; }).join('') + '</div><div class="oc-btns" style="margin-top:14px"><button type="button" class="oc-btn ghost" onclick="window.print()">🖨️ Print this sheet</button></div>';
  }

  function renderPapers() {
    if (!ANA) { $('#p-papers').innerHTML = '<p class="oc-lead">Past-paper data is not available right now.</p>'; return; }
    var ce = ANA.jee[KEY], L = ANA.links, comp = ANA.papers.map(function (p) { return p.marks; });
    var html = '<h2 class="oc-sec">Past papers: where Chapter 5 marks come from</h2><p class="oc-lead">The official CBSE Physics sample papers 2022-23 to 2024-25, read question by question, and all ' + ANA.shifts + ' shifts of JEE Main 2026.</p><div class="oc-grid oc-g4">' +
      '<div class="oc-card"><span class="oc-chip ok">CBSE</span><div class="oc-big" style="margin-top:8px">' + ANA.unit + '</div><p>marks for Units III and IV together (Chapters 4-7); CBSE gives one figure</p></div>' +
      '<div class="oc-card"><span class="oc-chip ok">CBSE sample papers</span><div class="oc-big" style="margin-top:8px">' + Math.min.apply(null, comp) + '–' + Math.max.apply(null, comp) + '</div><p>marks from Chapter 5 per paper (our planner estimates about ' + ANA.est + '); the 2024-25 sample paper had none, but the chapter stays in the syllabus</p></div>' +
      (ce ? '<div class="oc-card"><span class="oc-chip vio">JEE Main 2026</span><div class="oc-big" style="margin-top:8px">' + ce.n + '</div><p>Magnetism and Matter questions of ' + ANA.phys + ' physics questions, in ' + ce.shifts + ' of ' + ANA.shifts + ' shifts (' + esc(ce.tier) + ')</p></div>' : '') +
      (ce ? '<div class="oc-card"><span class="oc-chip vio">Difficulty</span><div class="oc-big" style="margin-top:8px">' + ce.e + '/' + ce.m + '/' + ce.h + '</div><p>easy / medium / hard in JEE 2026; January ' + ce.jan + ', April ' + ce.apr + '</p></div>' : '') + '</div>';
    html += '<h3 class="oc-sub">📝 Every Chapter 5 question in the CBSE sample papers</h3><div class="oc-scroll"><table class="oc-tbl"><tr><th>Paper</th><th>Q</th><th>Marks</th><th>Type</th><th>What it asked</th></tr>' +
      ANA.papers.map(function (p) { return p.rows.length ? p.rows.map(function (r) { return '<tr><td><a href="' + p.url + '" target="_blank" rel="noopener">' + esc(p.label) + '</a></td><td>' + esc(r.q) + '</td><td style="text-align:center"><b>' + r.m + '</b></td><td>' + FMT[r.f] + '</td><td>' + esc(r.t) + '</td></tr>'; }).join('') : '<tr><td><a href="' + p.url + '" target="_blank" rel="noopener">' + esc(p.label) + '</a></td><td>–</td><td style="text-align:center">0</td><td>–</td><td>No question on this chapter in the sample paper</td></tr>'; }).join('') + '</table></div>' +
      '<p class="oc-small" style="margin-top:6px">The iron-cored coil and bulb question (2022-23 Q7) is about inductance and belongs to Chapter 6. The 2021-22 paper was Term 2 and the 2025-26 paper continues the 2024-25 scheme, so neither is tagged here.</p>';
    html += '<h3 class="oc-sub">🔁 What keeps coming back</h3><ul class="oc-list">' +
      [['Sort materials by μ_r or χ: diamagnetic, paramagnetic, ferromagnetic', '2022-23 Q20, 2023-24 Q6.'], ['Behaviour of a ferromagnet in a field: permeability and hysteresis', '2022-23 Q6.'], ['Orbital magnetic moment of an electron, m = eL/2mₑ', '2023-24 Q8.']]
        .map(function (x) { return '<li class="oc-rule"><b>' + x[0] + '</b><span class="oc-small">' + esc(x[1]) + '</span></li>'; }).join('') + '</ul>';
    if (ce) {
      var mx = Math.max.apply(null, ce.pp) || 1;
      html += '<h3 class="oc-sub">📊 JEE Main 2026: Magnetism and Matter across the shifts</h3><div style="display:flex;gap:4px;align-items:flex-end;height:90px;padding:8px;background:#fff;border:1px solid var(--line);border-radius:14px">' + ce.pp.map(function (n, i) { return '<div title="' + esc(ANA.shift_names[i] || '') + ': ' + n + '" style="flex:1;background:' + (n ? 'var(--or)' : '#eee8da') + ';height:' + Math.max(4, n / mx * 70) + 'px;border-radius:4px 4px 0 0"></div>'; }).join('') + '</div>' +
        '<p class="oc-small" style="margin-top:6px">Questions per shift.</p><div style="margin-top:6px">' + ce.topics.map(function (t) { return '<span class="oc-tag">' + esc(t) + '</span>'; }).join('') + '</div>';
    }
    html += '<h3 class="oc-sub">🏋️ Practise it</h3><div class="oc-grid oc-g3">' +
      '<a class="oc-card oc-tool" href="' + L.mock + '"><span class="oc-ico or">🧠</span><h3>EduPulse-JEE Mock Test Centre</h3><p>Full JEE Main papers and mocks with a confidence check. Your report shows each physics chapter separately.</p><span class="oc-go">Open mock tests →</span></a>' +
      '<a class="oc-card oc-tool" href="' + L.reinforce + '"><span class="oc-ico">🔁</span><h3>EduPulse Reinforcement</h3><p>Short daily sets from your mentor with a confidence check. Ask your mentor to assign magnetism practice together with Chapter 4.</p><span class="oc-go">Open my reinforcement →</span></a>' +
      '<a class="oc-card oc-tool" href="' + L.pcm + '"><span class="oc-ico">📈</span><h3>Class 12 PCM Analytics</h3><p>Your marks against entrance routes, a chapter priority map and a study plan.</p><span class="oc-go">Open →</span></a>' +
      '<a class="oc-card oc-tool" href="' + L.map + '"><span class="oc-ico">∑</span><h3>JEE Main syllabus map</h3><p>Every chapter ranked by its 2026 questions, with key formulas.</p><span class="oc-go">Open →</span></a>' +
      '<a class="oc-card oc-tool" href="' + L.boards + '"><span class="oc-ico">📅</span><h3>CBSE Class 12 Boards planner</h3><p>Board dates, weightage, a syllabus gap check and a planner.</p><span class="oc-go">Open →</span></a></div><p class="oc-note">Mentors: assign an EduPulse Reinforcement set from the mentor view after a student finishes this chapter.</p>';
    $('#p-papers').innerHTML = html;
  }

  function renderExam() {
    $('#p-exam').innerHTML = '<h2 class="oc-sec">Exam strategy</h2><p class="oc-lead">Cheap marks if you learn the wording.</p><h3 class="oc-sub">What to be able to write from memory</h3><ol class="oc-steps">' +
      ['Gauss’s law for magnetism and what it means (no isolated poles).', 'The field lines of a bar magnet, and why a solenoid is equivalent to one.', 'Torque on a magnetic dipole and its potential energy in a uniform field.', 'Definitions of declination, dip and horizontal component, and B_H = B_E cos δ.', 'Magnetisation, magnetic intensity, susceptibility and permeability, with B = μ₀(H + M).', 'The comparison of diamagnetic, paramagnetic and ferromagnetic materials, with examples.', 'The hysteresis loop with retentivity and coercivity, and the choice of soft iron or steel.', 'Orbital magnetic moment of an electron, m = eL/2mₑ.'].map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ol>' +
      '<div class="oc-two" style="margin-top:16px"><div class="oc-card"><span class="oc-chip ok">Board answers</span><ul class="oc-list" style="margin-top:10px">' +
      ['Use a comparison table for the three families: it is easy to mark.', 'Label both axes and mark Br and Hc on a hysteresis loop.', 'Give an example for each family.', 'For field lines, draw closed loops with arrows, outside N to S and inside S to N.', 'For Earth’s magnetism, state what each angle is measured from.'].map(function (t) { return '<li>✅ ' + esc(t) + '</li>'; }).join('') + '</ul></div>' +
      '<div class="oc-card"><span class="oc-chip vio">JEE Main</span><ul class="oc-list" style="margin-top:10px">' +
      ['Treat the magnet as a dipole and reuse the electric-dipole results with p → m.', 'For two magnets, add the fields as vectors: axial and equatorial directions differ.', 'Work done turning a magnet = mB(cos θ₁ − cos θ₂).', 'Link to Chapter 4: a current loop is a magnetic dipole with m = NIA.'].map(function (t) { return '<li>⚡ ' + esc(t) + '</li>'; }).join('') + '</ul></div></div>' +
      '<h3 class="oc-sub">A one-week plan for this chapter</h3><div class="oc-grid oc-g2">' + [['Days 1 to 3', 'Topics 1 to 3: the magnet, the dipole in a field and Earth’s magnetism. Field-line, dipole and Earth labs. Ten numericals on torque, energy and dip.'], ['Days 4 to 7', 'Topics 4 to 7: magnetisation, the three families, hysteresis and the atom. Magnetisation, Curie and hysteresis labs. Write the comparison table and a hysteresis loop from memory, then do the past-paper questions.']].map(function (w) { return '<div class="oc-card"><span class="oc-chip or">' + w[0] + '</span><p style="margin-top:8px;color:var(--ink)">' + esc(w[1]) + '</p></div>'; }).join('') + '</div>';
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
    $('#p-sims').innerHTML = '<h2 class="oc-sec">Simulations</h2><p class="oc-lead">Predict first, then move the slider. Each simulation covers an idea examiners test every year.</p><div class="oc-grid oc-g3 oc-simgrid">' +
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
    if (d.pill) {
      S[d.pill] = isNaN(+d.v) ? d.v : +d.v;
      if (['fmode', 'cmode', 'hmat', 'hsoft'].indexOf(d.pill) > -1) return rerender();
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
