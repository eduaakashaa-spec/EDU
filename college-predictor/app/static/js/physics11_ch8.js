/* Physics Studio · Class 11 · Chapter 8 · Mechanical Properties of Solids (members).
   Topics, formula sheet, six simulations, exam weight, memory cards and exam strategy. Static data; nothing is stored or sent.
   Constants: g = 9.8 m/s². Textbook values: Young’s modulus (GPa) steel 200, wrought iron 190, copper 110, aluminium 70;
   yield and ultimate strength (MPa) steel 250 and 400, wrought iron 170 and 330, copper 200 and 400, aluminium 95 and 110;
   shear modulus (GPa) lead 5.6, aluminium 25, copper 42, steel 84; bulk modulus (GPa) water 2.2, glycerine 4.76, mercury 25, glass 37, copper 140, steel 160.
   Sea water density 1030 kg/m³. The stress–strain curves are teaching shapes, not measurements. Apostrophes use ’. */
(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  var esc = function (s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); };
  var G0 = 9.8, RHOSEA = 1030;
  var SUP = { '-': '⁻', 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹' };
  function sci(x, d) {
    d = d == null ? 2 : d; if (!isFinite(x)) return '∞'; if (x === 0) return '0';
    var a = Math.abs(x), p = Math.floor(Math.log10(a));
    if (p >= -2 && p <= 3) return (+x.toFixed(Math.max(0, d - p))).toString();
    var m = x / Math.pow(10, p); return m.toFixed(d) + ' × 10' + String(p).split('').map(function (c) { return SUP[c]; }).join('');
  }

  /* ------------------------------------------------------------------ topics */
  var T = [
    { id: 'elastic', icon: '🪀', name: 'Elasticity and plasticity',
      idea: 'A force can change the length, shape or volume of a solid. If the solid returns to its original size and shape when the force is removed, it is elastic; if it stays deformed, it is plastic. Inside the solid, atoms behave as if joined by tiny springs that pull them back to their places.',
      f: [['F_restoring = −F_applied', 'in equilibrium the internal restoring force balances the deforming force'], ['F = −k x', 'ball-and-spring picture: for a small displacement x each atom is pulled back in proportion to x'], ['Elastic: recovers fully. Plastic: keeps a permanent deformation.', 'steel and quartz are highly elastic; putty and mud are close to plastic']],
      rules: [['In physics, steel is more elastic than rubber', 'More elastic means a larger restoring stress for the same strain (a larger modulus), not “stretches further”.'],
        ['No real body is perfectly elastic or perfectly plastic', 'Every solid is elastic for small enough deformations and gives way beyond its elastic limit.'],
        ['Elastic behaviour comes from forces between atoms', 'Each atom sits at an equilibrium spacing; push it closer and it is repelled, pull it away and it is attracted back.']],
      hooks: [['“Elastic springs back, plastic stays put”', 'The test is what happens when the force is removed.'], ['“Stiffer is more elastic”', 'Steel beats rubber.']],
      mist: ['Calling rubber more elastic than steel because it stretches more.', 'Mixing up the deforming force (applied from outside) and the restoring force (set up inside).'],
      board: 'Define elasticity, plasticity, deforming force and restoring force with examples; explain why steel is said to be more elastic than rubber.', jee: 'Conceptual statements on elastic and plastic behaviour inside a larger question.', sim: 'curve' },
    { id: 'stress', icon: '🧱', name: 'Stress and strain',
      idea: 'Stress is the restoring force set up inside a body on each unit of area. Strain is the fractional change it produces in length, shape or volume. There are three kinds of each, one for stretching or squeezing, one for sliding layers, and one for squeezing from all sides.',
      f: [['Stress = F / A', 'restoring force per unit area; unit N m⁻² (pascal); dimensions [M L⁻¹ T⁻²]'], ['Longitudinal strain = ΔL / L', 'for tensile or compressive stress along the length'], ['Shearing stress = F_t / A', 'F_t is the force parallel (tangential) to the face of area A'], ['Shearing strain = Δx / L = tan θ ≈ θ', 'sideways shift of one face over its distance from the fixed face; θ in radians'], ['Hydraulic stress = p', 'a fluid presses on every face at right angles; the stress equals the pressure'], ['Volume strain = ΔV / V', 'fractional change in volume']],
      rules: [['Strain is a ratio, so it has no unit and no dimensions', 'Shearing strain is an angle in radians, which is also a pure number.'],
        ['Stress has the unit of pressure but is not the same thing', 'Pressure always pushes at right angles to a surface; stress can also be a pull or act along the surface.'],
        ['Tensile and compressive stress both act along the normal to the cross-section', 'Shearing stress acts along the surface: use the area of the face the force slides, not the cross-section the force points at.']],
      hooks: [['“Stress is the cause per area, strain is the fractional effect”', 'Stress in pascal, strain a pure number.'], ['“Length, shape, volume”', 'Longitudinal, shearing and volume strain.']],
      mist: ['Giving strain a unit.', 'Using the diameter in place of the radius when finding the area πr².', 'Leaving the area in mm² or cm² instead of m².'],
      board: 'Define stress and strain and their three kinds with a diagram for each; units and dimensions; a short numerical on the stress in a loaded wire.', jee: 'Stress in rods of changing cross-section, in a rod pulled with acceleration, and in a rotating rod.', sim: 'wire' },
    { id: 'hooke', icon: '📏', name: 'Hooke’s law and the modulus of elasticity',
      idea: 'For small deformations, stress is proportional to strain. The constant of proportionality is the modulus of elasticity: it says how hard the material fights back, and it belongs to the material, not to the size or shape of the piece.',
      f: [['Stress = k × Strain', 'Hooke’s law, valid for small deformations; k is the modulus of elasticity'], ['Modulus = Stress / Strain', 'unit N m⁻², the same as stress'], ['F = (Y A / L) ΔL', 'a wire is a stiff spring with force constant YA/L']],
      rules: [['Hooke’s law is an experimental law that holds only up to the proportional limit', 'Rubber and other elastomers do not obey it even though they are elastic.'],
        ['The modulus depends on the material, not on the dimensions', 'The force constant YA/L of a particular wire does depend on its length and thickness.'],
        ['Three kinds of strain, three moduli: Young’s, shear and bulk', 'Solids have all three. Liquids and gases have only a bulk modulus because they cannot hold a shape.']],
      hooks: [['“Small stretch: stress and strain keep step”', 'A straight line through the origin on the stress–strain graph.']],
      mist: ['Applying Hooke’s law beyond the proportional limit.', 'Saying a thicker wire has a larger Young’s modulus.'],
      board: 'State Hooke’s law, define the modulus of elasticity, and name the three moduli with the strain each goes with.', jee: 'A wire as a spring: wires in series and parallel, and oscillation of a load on a wire.', sim: 'wire' },
    { id: 'curve', icon: '📈', name: 'The stress–strain curve',
      idea: 'Load a metal wire step by step and plot stress against strain. The graph starts as a straight line, bends over, and ends when the wire breaks. Its landmarks tell an engineer how much load the material can take safely.',
      f: [['O to A: stress ∝ strain', 'Hooke’s law holds up to the proportional limit A'], ['A to B: still elastic, no longer proportional', 'B is the yield point (elastic limit); the stress there is the yield strength σ_y'], ['B to D: plastic deformation', 'strain grows fast for a small rise in stress; on unloading a permanent set remains'], ['D: ultimate tensile strength σ_u', 'the largest stress the material can stand'], ['E: fracture point', 'D and E close together: brittle. Far apart: ductile'], ['Slope of OA = Y', 'Young’s modulus is the slope of the straight part (stress on the vertical axis)']],
      rules: [['Up to the yield point the wire returns to its original length', 'Beyond it some strain remains when the load is removed: the permanent set.'],
        ['Ductile materials have a long plastic region; brittle ones break soon after the elastic limit', 'Copper and aluminium can be drawn into wires; glass and cast iron snap.'],
        ['Elastomers such as rubber and the tissue of the aorta stretch to several times their length and still return', 'Their curve has no straight part and no clear plastic region: elastic, but not obeying Hooke’s law.']],
      hooks: [['“Proportional, yield, ultimate, fracture”', 'The four landmarks A, B, D and E in order.'], ['“Far apart ductile, close together brittle”', 'Look at the gap between D and E.']],
      mist: ['Calling the proportional limit and the elastic limit the same point.', 'Taking the slope of the curved part as Young’s modulus.', 'Plotting strain on the vertical axis and still calling the slope Y.'],
      board: 'Draw and label the stress–strain curve of a metal, explain each region, and distinguish ductile, brittle and elastomeric materials.', jee: 'Reading Y, yield strength or breaking stress from a graph, and comparing two materials from their curves.', sim: 'curve' },
    { id: 'young', icon: '🪢', name: 'Young’s modulus',
      idea: 'Young’s modulus measures resistance to a change in length. It is the tensile (or compressive) stress divided by the longitudinal strain. A large Y means a large force is needed for a small stretch.',
      f: [['Y = (F / A) / (ΔL / L) = F L / (A ΔL)', 'tensile stress over longitudinal strain'], ['ΔL = F L / (A Y)', 'extension of a wire or rod under a force F'], ['ΔL = M g L / (π r² Y)', 'a load M hung from a wire of radius r'], ['Same force along the wires: ΔL = ΔL₁ + ΔL₂', 'wires joined end to end carry the same tension; their extensions add'], ['ΔL = ρ g L² / (2 Y)', 'a uniform rod or wire hanging under its own weight; JEE'], ['Thermal stress = Y α ΔT', 'a rod held so that it cannot expand when heated; JEE'], ['k = Y A / L', 'force constant of the wire treated as a spring; JEE']],
      rules: [['For the same load, extension ∝ L / r²', 'Double the length and the extension doubles; double the radius and it falls to a quarter.'],
        ['Metals have large Young’s moduli: steel about 200 GPa, copper 110 GPa, aluminium 70 GPa', 'So steel is preferred in heavy-duty machines and structures.'],
        ['Young’s modulus is about the same for stretching and for compression in most metals', 'Bone and concrete are exceptions: they behave differently under tension and compression.']],
      hooks: [['“Long and thin stretches most”', 'ΔL = FL/AY.'], ['“Y is for length”', 'Young’s modulus goes with longitudinal strain.']],
      mist: ['Using the diameter as the radius in A = πr².', 'Forgetting to convert mm to m, so the area is wrong by a factor of a million.', 'Adding the forces instead of the extensions for wires joined end to end.'],
      board: 'Define Young’s modulus, derive ΔL = FL/AY, and solve numericals on a loaded wire, on two wires joined end to end, and on the ratio of extensions.', jee: 'Composite wires, a rod under its own weight, thermal stress, breaking stress and the greatest load or length a wire can bear.', sim: 'wire' },
    { id: 'shear', icon: '📐', name: 'Shear modulus (modulus of rigidity)',
      idea: 'A force along the top face of a block, with the bottom face fixed, slides the layers over one another and tilts the block through a small angle. The shear modulus is the shearing stress divided by this shearing strain.',
      f: [['G = (F / A) / (Δx / L) = F L / (A Δx)', 'shearing stress over shearing strain'], ['G = F / (A θ)', 'θ in radians'], ['Δx = F L / (A G)', 'sideways shift of the top face; L is the distance between the fixed face and the face the force acts on'], ['G ≈ Y / 3', 'for most materials the shear modulus is about a third of Young’s modulus']],
      rules: [['Shear changes the shape, not the volume', 'A cube becomes a slanted box of the same volume.'],
        ['Only solids have a shear modulus', 'Liquids and gases flow under the smallest shearing stress, so they cannot hold a shape.'],
        ['G is smaller than Y for the same material', 'It is easier to slide the layers of a solid than to pull them apart.']],
      hooks: [['“Shear for shape”', 'Young for length, shear for shape, bulk for volume.']],
      mist: ['Using the area of the face the force points at instead of the face it acts along.', 'Putting θ in degrees.', 'Using the wrong dimension for L: it is the separation of the two faces.'],
      board: 'Define the shear modulus with a diagram and find the displacement of the top face of a block under a tangential force.', jee: 'Shearing strain as an angle, comparison of G with Y, and twisting of a rod (qualitative).', sim: 'shear' },
    { id: 'bulk', icon: '🫧', name: 'Bulk modulus and compressibility',
      idea: 'Squeeze a body evenly from all sides and its volume shrinks a little. The bulk modulus is the hydraulic stress (the pressure) divided by the fractional decrease in volume. Its reciprocal, the compressibility, says how easily the material can be squeezed.',
      f: [['B = −p / (ΔV / V)', 'the minus sign keeps B positive: when pressure rises, volume falls'], ['ΔV = −p V / B', 'change in volume under an increase of pressure p'], ['k = 1 / B', 'compressibility, unit Pa⁻¹'], ['Δρ / ρ ≈ p / B', 'fractional rise in density for a small compression'], ['Gas, isothermal: B = p', 'JEE'], ['Gas, adiabatic: B = γ p', 'JEE']],
      rules: [['Solids are the least compressible and gases the most', 'Gases are about a million times more compressible than solids; liquids lie in between, close to solids.'],
        ['Bulk modulus applies to solids, liquids and gases', 'It is the only modulus a fluid has.'],
        ['The bulk modulus of a gas depends on its pressure and on how it is compressed', 'For solids and liquids it is nearly a constant of the material.']],
      hooks: [['“Bulk for volume”', 'Pressure in, fractional volume change out.'], ['“Big B, hard to squeeze”', 'Compressibility is 1/B.']],
      mist: ['Dropping the minus sign and getting a negative bulk modulus.', 'Using the final pressure instead of the change in pressure.', 'Confusing the compressibility k with a spring constant.'],
      board: 'Define bulk modulus and compressibility, explain the minus sign, and find the change in volume of a liquid or a solid ball at a given depth or pressure.', jee: 'Change of density with depth in the ocean, bulk modulus of a gas, energy stored in compression.', sim: 'bulk' },
    { id: 'poisson', icon: '↔️', name: 'Poisson’s ratio',
      idea: 'Stretch a wire and it gets thinner as it gets longer. Poisson’s ratio compares the sideways (lateral) strain with the lengthwise (longitudinal) strain. It is a ratio of two strains, so it is a pure number.',
      f: [['σ = (Δd / d) / (ΔL / L)', 'lateral strain over longitudinal strain, within the elastic limit'], ['Δd / d = −σ ΔL / L', 'the diameter shrinks when the length grows'], ['ΔV / V = (1 − 2σ) ΔL / L', 'change in volume of a stretched wire; JEE'], ['σ ≈ 0.28 to 0.30 for steels, about 0.33 for aluminium alloys', 'typical values'], ['Y = 3B (1 − 2σ) = 2G (1 + σ)', 'links between the elastic constants; JEE, beyond NCERT']],
      rules: [['Poisson’s ratio has no unit and depends only on the material', 'It is a ratio of two strains.'],
        ['In practice it lies between 0 and 0.5', 'At 0.5 the volume would not change at all on stretching; rubber comes close to this.'],
        ['A stretched wire usually gains a little volume', 'Because σ is less than 0.5, the gain in length outweighs the loss in cross-section.']],
      hooks: [['“Longer means thinner”', 'Lateral strain = σ × longitudinal strain.']],
      mist: ['Writing Poisson’s ratio as longitudinal strain over lateral strain.', 'Giving it a unit.', 'Confusing the symbol σ for Poisson’s ratio with σ used for stress.'],
      board: 'Define Poisson’s ratio, state that it has no unit, and find the change in diameter of a stretched wire.', jee: 'Fractional change in volume or radius of a stretched wire, and relations between Y, B, G and σ.', sim: 'poisson' },
    { id: 'energy', icon: '🔋', name: 'Elastic potential energy of a stretched wire',
      idea: 'Stretching a wire takes work against the forces between its atoms. That work is stored in the wire as elastic potential energy, just as in a stretched spring. Per unit volume it is half the stress times the strain.',
      f: [['U = (1/2) F ΔL', 'work done in stretching: the force grows from 0 to F, so the average is F/2'], ['u = (1/2) σ ε', 'energy per unit volume; here σ is the stress and ε the strain'], ['u = (1/2) Y ε² = σ² / (2 Y)', 'the same energy density in terms of Y'], ['U = (1/2) × stress × strain × volume', 'total energy of a uniform wire'], ['U = Y A ΔL² / (2 L)', 'like (1/2)kx² with k = YA/L']],
      rules: [['The energy stored is half of force × extension, not the whole', 'A load M lowered onto a wire loses MgΔL of gravitational energy; only half is stored, and the rest becomes heat as the load settles.'],
        ['The formulas hold only within the proportional limit', 'Beyond it the work done is the area under the curved graph and part of it is not recovered.'],
        ['For the same stress, a material with a smaller Y stores more energy per unit volume', 'u = σ²/2Y: it strains more.']],
      hooks: [['“Half stress times strain”', 'Energy per unit volume, the area under the straight-line graph.']],
      mist: ['Leaving out the factor ½.', 'Multiplying the energy density by the area instead of the volume.', 'Using the formula beyond the elastic limit.'],
      board: 'Derive the elastic potential energy of a stretched wire and the energy per unit volume; a short numerical.', jee: 'Energy stored in composite wires, ratio of energies for two wires, heat produced when a loaded wire settles or snaps.', sim: 'energy' },
    { id: 'apps', icon: '🏗️', name: 'Applications of elastic behaviour',
      idea: 'Engineers choose the size and shape of ropes, beams and pillars so that the stress stays well below the yield strength and the bending stays small. The same ideas explain why bridges use I-shaped beams and why mountains cannot be much taller than about 10 km.',
      f: [['A ≥ W / σ_y', 'least cross-section of a rope that must carry a load W; in practice a large safety factor is added'], ['δ = W l³ / (4 b d³ Y)', 'sag at the middle of a beam of length l, breadth b and depth d, supported at its ends and loaded at the centre'], ['h ρ g ≈ elastic limit of rock', 'the pressure at the base of a mountain cannot exceed what rock can bear: h is about 10 km on the earth']],
      rules: [['To cut the sag of a beam, increase its depth rather than its breadth', 'Sag ∝ 1/d³ but only 1/b. A very deep, thin beam may buckle sideways, which is why the I-section is used.'],
        ['Crane ropes are made of many thin wires braided together', 'A single thick rod of the same strength would be too rigid; braiding gives flexibility and strength.'],
        ['A pillar with spread (distributed) ends carries more load than one with rounded ends', 'The shape of the ends matters as well as the material.']],
      hooks: [['“Depth cubed beats breadth”', 'δ = Wl³/4bd³Y.'], ['“I for strong and light”', 'The I-section puts material where the stress is largest.']],
      mist: ['Swapping b and d in the sag formula.', 'Designing at the yield strength with no safety factor.', 'Forgetting that sag grows as the cube of the length.'],
      board: 'Explain why girders are I-shaped, why crane ropes are thick and braided, how the sag of a beam depends on its dimensions, and estimate the greatest height of a mountain.', jee: 'Greatest length of a wire that can hang under its own weight, least radius of a rope for a given load, ratio of sags.', sim: 'wire' }
  ];

  /* ------------------------------------------------------------------ simulations */
  var SIMS = [
    { id: 'wire', icon: '🪢', title: 'Stretch a wire', desc: 'Hang a load from a steel, iron, copper or aluminium wire. Read the stress, strain and extension, check them against the yield strength, and size a beam.' },
    { id: 'curve', icon: '📈', title: 'Stress–strain curve explorer', desc: 'Load a ductile metal, a brittle solid and a rubber-like elastomer. See where Hooke’s law ends, what unloading leaves behind and where the sample breaks.' },
    { id: 'shear', icon: '📐', title: 'Shear a block', desc: 'Push the top face of a block sideways with its base fixed. Shearing stress, the angle of shear and the shift of the top face.' },
    { id: 'bulk', icon: '🫧', title: 'Squeeze under the sea', desc: 'Take a sample down into the ocean. Pressure at depth, the fractional change in volume and a comparison of six materials.' },
    { id: 'poisson', icon: '↔️', title: 'Poisson’s ratio', desc: 'Stretch a rod and watch it thin. Lateral strain, change in diameter and the change in volume for any Poisson’s ratio.' },
    { id: 'energy', icon: '🔋', title: 'Energy in a stretched wire', desc: 'The force–extension graph of a wire, the energy stored as the area under it, and where half of the load’s lost energy goes.' }
  ];
  /* name, Y (GPa), yield strength (MPa), ultimate strength (MPa) */
  var MAT = { st: ['Steel', 200, 250, 400], fe: ['Wrought iron', 190, 170, 330], cu: ['Copper', 110, 200, 400], al: ['Aluminium', 70, 95, 110] };
  var SM = { pb: ['Lead', 5.6], al: ['Aluminium', 25], cu: ['Copper', 42], st: ['Steel', 84] };
  var BM = { water: ['Water', 2.2], gly: ['Glycerine', 4.76], hg: ['Mercury', 25], glass: ['Glass', 37], cu: ['Copper', 140], st: ['Steel', 160] };
  var S = { wmat: 'st', wL: 2, wd: 1, wm: 10, bW: 10, bl: 3, bb: 5, bd: 10, cmode: 'duct', cs: 10, smat: 'pb', sf: 90, sa: 50, sb: 10, sL: 50, bmat: 'water', bdp: 3000, bv: 10, ps: 0.3, pe: 1, pd: 10, pL: 1, emat: 'st', eL: 2, ed: 1, em: 10 };
  var state = { tab: 'start', topic: 'elastic', sim: 'wire' };

  function pills(name, items, cur, cls) { return items.map(function (x) { return '<button type="button" class="oc-pill ' + (cls || '') + '" data-pill="' + name + '" data-v="' + x[0] + '" aria-pressed="' + (String(x[0]) === String(cur)) + '">' + x[1] + '</button>'; }).join(''); }
  function slider(k, label, min, max, step, unit) { return '<label class="oc-mono" style="font-size:12px;display:flex;gap:10px;align-items:center;margin:6px 0">' + label + '<input type="range" data-k="' + k + '" min="' + min + '" max="' + max + '" step="' + step + '" value="' + S[k] + '" style="flex:1;max-width:320px"><b data-show="' + k + '">' + S[k] + '</b>' + (unit || '') + '</label>'; }
  function canvas(id, h) { return '<canvas id="' + id + '" style="width:100%;height:' + h + 'px;background:#fff;border:1px solid var(--line);border-radius:14px;display:block;touch-action:none"></canvas>'; }
  function ctx2d(id) { var c = $('#' + id); if (!c) return null; var d = window.devicePixelRatio || 1, w = c.clientWidth, h = c.clientHeight; if (c.width !== Math.round(w * d)) { c.width = Math.round(w * d); c.height = Math.round(h * d); } var g = c.getContext('2d'); g.setTransform(d, 0, 0, d, 0, 0); g.clearRect(0, 0, w, h); return { g: g, w: w, h: h, c: c }; }
  function arrow(g, x1, y1, x2, y2, col, wd) { var a = Math.atan2(y2 - y1, x2 - x1), hl = Math.min(10, Math.hypot(x2 - x1, y2 - y1) * 0.4); g.strokeStyle = g.fillStyle = col; g.lineWidth = wd || 2; g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke(); g.beginPath(); g.moveTo(x2, y2); g.lineTo(x2 - hl * Math.cos(a - 0.4), y2 - hl * Math.sin(a - 0.4)); g.lineTo(x2 - hl * Math.cos(a + 0.4), y2 - hl * Math.sin(a + 0.4)); g.closePath(); g.fill(); }
  function axes(g, x0, y0, xw, yh, xl, yl, H) { g.strokeStyle = '#14213d'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(x0, y0 - yh); g.lineTo(x0, y0); g.lineTo(x0 + xw, y0); g.stroke(); g.fillStyle = '#5b6785'; g.font = '11px sans-serif'; g.textAlign = 'center'; g.fillText(xl, x0 + xw / 2, H - 8); g.save(); g.translate(14, y0 - yh / 2); g.rotate(-Math.PI / 2); g.fillText(yl, 0, 0); g.restore(); }
  function matPills(key) { return pills(key, Object.keys(MAT).map(function (k) { return [k, MAT[k][0]]; }), S[key], 'or'); }
  function rerender() { var b = $('#simbody'); if (b) { b.innerHTML = SIM[state.sim].html(); SIM[state.sim].update(); } }
  var SIM = {};

  /* 1 · stretch a wire, and the sag of a beam */
  SIM.wire = {
    html: function () { return '<div class="oc-ctl"><label>Wire material</label>' + matPills('wmat') + '</div>' + slider('wL', 'length L (m)', 0.5, 5, 0.5) + slider('wd', 'diameter (mm)', 0.2, 3, 0.1) + slider('wm', 'load M (kg)', 1, 100, 1) + canvas('cv-w', 230) + '<div class="oc-out" id="o-w"></div>' +
      '<h4 style="margin:16px 0 4px">Sag of a steel beam loaded at its centre</h4>' + slider('bW', 'load W (kN)', 1, 50, 1) + slider('bl', 'length l (m)', 1, 6, 0.5) + slider('bb', 'breadth b (cm)', 2, 20, 1) + slider('bd', 'depth d (cm)', 2, 30, 1) + '<div class="oc-out" id="o-b"></div>'; },
    update: function () {
      var C = ctx2d('cv-w'), o = $('#o-w'); if (!C || !o) return; var m = MAT[S.wmat], Y = m[1] * 1e9, sy = m[2] * 1e6, su = m[3] * 1e6, A = Math.PI * Math.pow(S.wd * 1e-3 / 2, 2), F = S.wm * G0, st = F / A, en = st / Y, dL = en * S.wL;
      var zone = st <= sy ? 0 : st <= su ? 1 : 2, g = C.g, W = C.w, H = C.h, xw = W * 0.22, yT = 22, base = 100, ext = zone === 2 ? 0 : Math.min(70, en / 0.002 * 36), yE = yT + base + ext, col = zone ? '#e5484d' : '#14213d';
      g.fillStyle = '#b8864b'; g.fillRect(xw - 60, yT - 10, 120, 10);
      if (zone === 2) { g.strokeStyle = col; g.lineWidth = 2; g.beginPath(); g.moveTo(xw, yT); g.lineTo(xw, yT + 46); g.stroke(); g.beginPath(); g.moveTo(xw + 4, yT + 66); g.lineTo(xw + 4, yT + 110); g.stroke(); g.fillStyle = col; g.font = '12px sans-serif'; g.textAlign = 'center'; g.fillText('wire breaks', xw + 50, yT + 60); }
      else {
        g.strokeStyle = col; g.lineWidth = Math.max(1.5, S.wd * 1.6); g.beginPath(); g.moveTo(xw, yT); g.lineTo(xw, yE); g.stroke();
        g.strokeStyle = '#9aa3b8'; g.lineWidth = 1; g.setLineDash([4, 4]); g.beginPath(); g.moveTo(xw - 50, yT + base); g.lineTo(xw + 60, yT + base); g.stroke(); g.setLineDash([]);
        g.fillStyle = '#5b6785'; g.font = '11px sans-serif'; g.textAlign = 'left'; g.fillText('original length', xw + 64, yT + base + 4); if (ext > 8) { arrow(g, xw + 30, yT + base, xw + 30, yE, '#ff6b0a', 2); g.fillStyle = '#c2410c'; g.fillText('ΔL', xw + 38, yT + base + ext / 2 + 4); }
        g.fillStyle = '#5b6785'; g.fillRect(xw - 22, yE, 44, 30); g.fillStyle = '#fff'; g.textAlign = 'center'; g.fillText(S.wm + ' kg', xw, yE + 19);
      }
      var x0 = W * 0.5, bw = W * 0.44, by = 70, fr = Math.min(1.08, st / su);
      g.fillStyle = '#eee8da'; g.fillRect(x0, by, bw, 22); g.fillStyle = zone === 0 ? '#1a8f5a' : zone === 1 ? '#ff6b0a' : '#e5484d'; g.fillRect(x0, by, Math.min(bw, bw * fr), 22);
      g.strokeStyle = '#14213d'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(x0 + bw * sy / su, by - 8); g.lineTo(x0 + bw * sy / su, by + 30); g.stroke(); g.beginPath(); g.moveTo(x0 + bw, by - 8); g.lineTo(x0 + bw, by + 30); g.stroke();
      g.fillStyle = '#14213d'; g.font = '11px sans-serif'; g.textAlign = 'center'; g.fillText('yield ' + m[2] + ' MPa', x0 + bw * sy / su, by - 12); g.fillText('ultimate ' + m[3], x0 + bw - 20, by + 44); g.textAlign = 'left'; g.fillText('stress in the wire: ' + sci(st / 1e6) + ' MPa', x0, by + 62); g.fillStyle = '#5b6785'; g.fillText('extension drawn much exaggerated', x0, by + 80);
      var dmin = Math.sqrt(4 * F / (Math.PI * sy)) * 1e3;
      o.innerHTML = '<div class="oc-eq">A = πr² = ' + sci(A) + ' m² · stress = Mg/A = ' + sci(F) + ' / ' + sci(A) + ' = <b>' + sci(st) + ' Pa</b> · strain = stress/Y = ' + sci(en) + '</div>' +
        (zone === 0 ? '<div class="oc-eq" style="margin-top:6px">ΔL = FL/(AY) = <b>' + sci(dL * 1e3) + ' mm</b> (Y = ' + m[1] + ' GPa)</div><div class="oc-good">The stress is below the yield strength (' + m[2] + ' MPa): the wire returns to its original length when the load is removed.</div>'
          : zone === 1 ? '<div class="oc-alert">The stress is above the yield strength (' + m[2] + ' MPa): the wire is stretched permanently and ΔL = FL/(AY) no longer applies. (Hooke’s law alone would give ' + sci(dL * 1e3) + ' mm; the real stretch is larger.)</div>'
            : '<div class="oc-alert">The stress is above the ultimate strength (' + m[3] + ' MPa): the wire breaks.</div>') +
        '<p class="oc-why">Largest load this wire can carry and stay elastic: σ<sub>y</sub>A/g = ' + sci(sy * A / G0) + ' kg. Least diameter for the present load: ' + sci(dmin) + ' mm (from A ≥ W/σ<sub>y</sub>); engineers then add a large safety factor, which is why crane ropes are so thick.</p>' +
        '<p class="oc-small">For the same load, ΔL ∝ L/r²: try doubling the length, then doubling the diameter. Yield strength is used here as the end of elastic behaviour.</p>';
      var ob = $('#o-b'); if (!ob) return; var Wb = S.bW * 1e3, l = S.bl, b = S.bb / 100, d = S.bd / 100, del = Wb * l * l * l / (4 * b * d * d * d * 200e9), del2 = Wb * l * l * l / (4 * d * b * b * b * 200e9);
      ob.innerHTML = '<div class="oc-eq">δ = Wl³/(4bd³Y) = ' + sci(Wb) + ' × ' + sci(l * l * l) + ' / (4 × ' + sci(b) + ' × ' + sci(d * d * d) + ' × 2 × 10¹¹) = <b>' + sci(del * 1e3) + ' mm</b></div><p class="oc-why">Turn the same beam on its side (breadth ' + S.bd + ' cm, depth ' + S.bb + ' cm) and the sag becomes ' + sci(del2 * 1e3) + ' mm: ' + sci(del2 / del) + ' times as much. Depth counts as d³ and breadth only as b, so beams are set on edge, and the I-section keeps the depth while saving material.</p>';
    }
  };

  /* 2 · stress–strain curve (teaching shapes on a common pair of axes, both axes in arbitrary units) */
  var CV = {
    duct: { end: 0.85, k: 0.5 / 0.12, y: function (x) { return x <= 0.12 ? 0.5 * x / 0.12 : x <= 0.17 ? 0.5 + 0.1 * (x - 0.12) / 0.05 : x <= 0.62 ? 0.6 + 0.32 * (1 - Math.pow((0.62 - x) / 0.45, 2)) : 0.92 - 0.12 * Math.pow((x - 0.62) / 0.23, 2); }, pts: [[0.12, 'A'], [0.17, 'B'], [0.62, 'D'], [0.85, 'E']] },
    brit: { end: 0.36, k: 0.78 / 0.3, y: function (x) { var u = (x - 0.3) / 0.06; return x <= 0.3 ? 0.78 * x / 0.3 : 0.78 + 0.07 * u * (2 - u); }, pts: [[0.3, 'B'], [0.36, 'E']] },
    elas: { end: 0.85, k: 0, y: function (x) { var u = x / 0.85; return 0.75 * (0.3 * u + 0.7 * u * u * u); }, pts: [] }
  };
  SIM.curve = {
    html: function () { return '<div class="oc-ctl"><label>Material</label>' + pills('cmode', [['duct', 'Ductile metal'], ['brit', 'Brittle solid'], ['elas', 'Elastomer (rubber-like)']], S.cmode, 'or') + '</div>' + slider('cs', 'how far it is loaded (% of the way to fracture)', 0, 100, 1) + canvas('cv-c', 250) + '<div class="oc-out" id="o-c"></div>'; },
    update: function () {
      var C = ctx2d('cv-c'), o = $('#o-c'); if (!C || !o) return; var cv = CV[S.cmode], x = cv.end * S.cs / 100, y = cv.y(x), g = C.g, W = C.w, H = C.h, x0 = 50, y0 = H - 30, xw = W - 80, yh = H - 50, k;
      function Xp(v) { return x0 + v / 0.9 * xw; } function Yp(v) { return y0 - v * yh; }
      axes(g, x0, y0, xw, yh, 'strain →', 'stress →', H);
      Object.keys(CV).forEach(function (key) { var c = CV[key], on = key === S.cmode; g.strokeStyle = on ? '#2a6be0' : '#d9d3c4'; g.lineWidth = on ? 2.8 : 1.5; g.beginPath(); for (k = 0; k <= 160; k++) { var xx = c.end * k / 160; if (k) g.lineTo(Xp(xx), Yp(c.y(xx))); else g.moveTo(Xp(xx), Yp(c.y(xx))); } g.stroke(); });
      g.font = '12px sans-serif'; g.textAlign = 'center'; cv.pts.forEach(function (p) { g.fillStyle = '#14213d'; g.beginPath(); g.arc(Xp(p[0]), Yp(cv.y(p[0])), 3.5, 0, 7); g.fill(); g.fillText(p[1], Xp(p[0]), Yp(cv.y(p[0])) - 9); });
      var lim = S.cmode === 'duct' ? 0.17 : S.cmode === 'brit' ? 0.3 : 9, set = 0;
      if (x > lim && cv.k) { set = x - y / cv.k; g.strokeStyle = '#e5484d'; g.lineWidth = 1.6; g.setLineDash([5, 4]); g.beginPath(); g.moveTo(Xp(x), Yp(y)); g.lineTo(Xp(set), Yp(0)); g.stroke(); g.setLineDash([]); g.fillStyle = '#e5484d'; g.fillText('permanent set', Xp(set) + 6, Yp(0) - 8); }
      g.fillStyle = '#ff6b0a'; g.beginPath(); g.arc(Xp(x), Yp(y), 6, 0, 7); g.fill();
      var msg, broke = S.cs >= 100;
      if (S.cmode === 'duct') {
        msg = x <= 0.12 ? '<div class="oc-good"><b>O to A: Hooke’s law.</b> Stress is proportional to strain; the slope of this line is Young’s modulus. Remove the load and the wire returns to its original length.</div>'
          : x <= 0.17 ? '<div class="oc-good"><b>A to B: elastic but not proportional.</b> Past the proportional limit A the graph bends, yet the wire still recovers fully. B is the yield point (elastic limit) and the stress there is the yield strength σ<sub>y</sub>.</div>'
            : x < 0.62 ? '<div class="oc-alert"><b>B to D: plastic deformation.</b> The strain grows fast for a small rise in stress. Unload now and the wire comes back along the dashed line, parallel to OA, keeping about ' + sci(set / x * 100) + '% of its strain as a permanent set.</div>'
              : broke ? '<div class="oc-alert"><b>E: fracture.</b> The wire breaks. D and E are far apart on this curve, so the material is ductile: it can be drawn into wires.</div>'
                : '<div class="oc-alert"><b>D to E: beyond the ultimate tensile strength.</b> D marks σ<sub>u</sub>, the largest stress the material can stand. Past D the wire thins at one place and keeps stretching even under a smaller load, until it breaks at E.</div>';
      } else if (S.cmode === 'brit') {
        msg = x <= 0.3 ? '<div class="oc-good"><b>Elastic region.</b> Stress is proportional to strain almost up to the elastic limit B, and the sample recovers fully.</div>' : broke ? '<div class="oc-alert"><b>E: fracture.</b> The sample snaps with hardly any plastic stretch: the ultimate strength and the fracture point are close together. That is what brittle means (glass, cast iron).</div>' : '<div class="oc-alert"><b>Just past the elastic limit.</b> A brittle solid has almost no plastic region: a little more strain and it breaks.</div>';
      } else {
        msg = broke ? '<div class="oc-alert"><b>Breaking point.</b> Even here the strain is many times that of a metal at fracture.</div>' : '<div class="oc-good"><b>Elastic all the way, but no straight line.</b> An elastomer such as rubber, or the tissue of the aorta, stretches to a very large strain and still returns to its original length. Stress is not proportional to strain, so Hooke’s law is not obeyed, and there is no well-defined plastic region.</div>';
      }
      o.innerHTML = msg + '<p class="oc-why">Landmarks on the metal curve: A proportional limit, B yield point (elastic limit), D ultimate tensile strength, E fracture point. Textbook values for steel: yield strength 250 MPa, ultimate strength 400 MPa; for copper 200 and 400 MPa; for aluminium 95 and 110 MPa.</p><p class="oc-small">The three curves are teaching shapes on axes without numbers. In a real metal the straight part ends at a strain of about 0.1%, far smaller than drawn, and an elastomer’s strain axis would run to 100% or more.</p>';
    }
  };

  /* 3 · shear a block */
  SIM.shear = {
    html: function () { return '<div class="oc-ctl"><label>Material</label>' + pills('smat', Object.keys(SM).map(function (k) { return [k, SM[k][0]]; }), S.smat, 'or') + '</div>' + slider('sf', 'tangential force F (kN)', 10, 500, 10) + slider('sa', 'top face: length (cm)', 10, 100, 5) + slider('sb', 'top face: width (cm)', 2, 50, 1) + slider('sL', 'height L of the block (cm)', 10, 100, 5) + canvas('cv-h', 210) + '<div class="oc-out" id="o-h"></div>'; },
    update: function () {
      var C = ctx2d('cv-h'), o = $('#o-h'); if (!C || !o) return; var m = SM[S.smat], Gm = m[1] * 1e9, F = S.sf * 1e3, A = S.sa / 100 * S.sb / 100, L = S.sL / 100, st = F / A, th = st / Gm, dx = th * L;
      var g = C.g, W = C.w, H = C.h, bw = Math.min(220, W * 0.4), bh = 120, xb = W / 2 - bw / 2, yb = H - 34, sh = Math.max(3, Math.min(80, th / 1e-3 * 30));
      g.fillStyle = '#b8864b'; g.fillRect(xb - 40, yb, bw + 120, 8); g.strokeStyle = '#9aa3b8'; g.lineWidth = 1; g.setLineDash([4, 4]); g.strokeRect(xb, yb - bh, bw, bh); g.setLineDash([]);
      g.fillStyle = 'rgba(42,107,224,.16)'; g.strokeStyle = '#2a6be0'; g.lineWidth = 2; g.beginPath(); g.moveTo(xb, yb); g.lineTo(xb + bw, yb); g.lineTo(xb + bw + sh, yb - bh); g.lineTo(xb + sh, yb - bh); g.closePath(); g.fill(); g.stroke();
      arrow(g, xb + sh + 10, yb - bh - 12, xb + sh + bw - 10, yb - bh - 12, '#e5484d', 3); g.fillStyle = '#e5484d'; g.font = '12px sans-serif'; g.textAlign = 'center'; g.fillText('F = ' + S.sf + ' kN along the top face', xb + sh + bw / 2, yb - bh - 20);
      g.fillStyle = '#c2410c'; g.textAlign = 'left'; g.fillText('Δx', xb + bw + sh + 6, yb - bh + 4); g.fillText('θ', xb + 6 + sh * 0.2, yb - 26); g.fillStyle = '#5b6785'; g.font = '11px sans-serif'; g.textAlign = 'right'; g.fillText('L', xb - 8, yb - bh / 2); g.textAlign = 'center'; g.fillText('base fixed', xb + bw / 2, yb + 22);
      o.innerHTML = '<div class="oc-eq">Area of the top face A = ' + sci(A) + ' m² · shearing stress = F/A = <b>' + sci(st) + ' Pa</b></div>' +
        '<div class="oc-eq" style="margin-top:6px">shearing strain θ = stress/G = ' + sci(st) + ' / ' + sci(Gm) + ' = <b>' + sci(th) + ' rad</b> (' + sci(th * 180 / Math.PI) + '°) · Δx = θL = <b>' + sci(dx * 1e3) + ' mm</b></div>' +
        (th > 0.01 ? '<div class="oc-alert">A strain this large is beyond the elastic range of a real metal: the result is only what Hooke’s law would give.</div>' : '<div class="oc-good">The block changes shape, not volume. The area in the formula is the face the force slides along (the top face), not the side face it points at.</div>') +
        '<p class="oc-why">The start values are the textbook case: a lead slab 50 cm × 50 cm × 10 cm with a 9.0 × 10⁴ N force on its narrow face gives Δx = 0.16 mm. ' + m[0] + ' has G = ' + m[1] + ' GPa; for most materials G is about a third of Y, so shearing is easier than stretching.</p><p class="oc-small">The tilt is drawn much exaggerated.</p>';
    }
  };

  /* 4 · bulk modulus: a sample taken down into the sea */
  SIM.bulk = {
    html: function () { return '<div class="oc-ctl"><label>Sample</label>' + pills('bmat', Object.keys(BM).map(function (k) { return [k, BM[k][0]]; }), S.bmat, 'or') + '</div>' + slider('bdp', 'depth below the sea surface (m)', 0, 11000, 100) + slider('bv', 'volume of the sample at the surface (litre)', 1, 100, 1) + canvas('cv-u', 220) + '<div class="oc-out" id="o-u"></div>'; },
    update: function () {
      var C = ctx2d('cv-u'), o = $('#o-u'); if (!C || !o) return; var m = BM[S.bmat], B = m[1] * 1e9, p = RHOSEA * G0 * S.bdp, vs = p / B, dV = vs * S.bv * 1000, g = C.g, W = C.w, H = C.h;
      var side = 120, cx = W * 0.22, cy = H / 2, s2 = side * (1 - Math.min(0.3, Math.sqrt(vs) * 0.8));
      g.strokeStyle = '#9aa3b8'; g.lineWidth = 1; g.setLineDash([4, 4]); g.strokeRect(cx - side / 2, cy - side / 2, side, side); g.setLineDash([]); g.fillStyle = 'rgba(42,107,224,.18)'; g.strokeStyle = '#2a6be0'; g.lineWidth = 2; g.fillRect(cx - s2 / 2, cy - s2 / 2, s2, s2); g.strokeRect(cx - s2 / 2, cy - s2 / 2, s2, s2);
      if (p > 0) { arrow(g, cx - side / 2 - 34, cy, cx - side / 2 - 6, cy, '#e5484d', 2.5); arrow(g, cx + side / 2 + 34, cy, cx + side / 2 + 6, cy, '#e5484d', 2.5); arrow(g, cx, cy - side / 2 - 30, cx, cy - side / 2 - 6, '#e5484d', 2.5); arrow(g, cx, cy + side / 2 + 30, cx, cy + side / 2 + 6, '#e5484d', 2.5); }
      g.fillStyle = '#14213d'; g.font = '12px sans-serif'; g.textAlign = 'center'; g.fillText(m[0], cx, cy + 4);
      var keys = Object.keys(BM), x0 = W * 0.52, bw = W * 0.44 - 70, rh = (H - 40) / keys.length, mx = p / (BM.water[1] * 1e9) || 1;
      g.font = '11px sans-serif'; g.fillStyle = '#5b6785'; g.textAlign = 'left'; g.fillText('fractional fall in volume at this depth', x0, 14);
      keys.forEach(function (k, i) { var v = p / (BM[k][1] * 1e9), yy = 24 + i * rh; g.fillStyle = '#14213d'; g.textAlign = 'right'; g.fillText(BM[k][0], x0 + 62, yy + rh / 2 + 2); g.fillStyle = k === S.bmat ? '#ff6b0a' : '#9db8ee'; g.fillRect(x0 + 70, yy + 3, Math.max(p > 0 ? 2 : 0, bw * v / mx), rh - 8); g.fillStyle = '#5b6785'; g.textAlign = 'left'; g.fillText(sci(v * 100) + '%', x0 + 76 + bw * v / mx, yy + rh / 2 + 2); });
      o.innerHTML = '<div class="oc-eq">Extra pressure p = ρgh = 1030 × 9.8 × ' + S.bdp + ' = <b>' + sci(p) + ' Pa</b> (' + sci(p / 1.013e5) + ' atm)</div>' +
        '<div class="oc-eq" style="margin-top:6px">ΔV/V = p/B = ' + sci(p) + ' / ' + sci(B) + ' = <b>' + sci(vs) + '</b> (' + sci(vs * 100) + '%) · ΔV = ' + sci(dV) + ' cm³ less in ' + S.bv + ' litre · density up by about ' + sci(vs / (1 - vs) * 100) + '%</div>' +
        '<p class="oc-why">' + m[0] + ': B = ' + m[1] + ' GPa, compressibility k = 1/B = ' + sci(1 / B) + ' Pa⁻¹. Even at the bottom of the deepest ocean trench water is squeezed by only about 5%, which is why liquids are usually treated as incompressible. A gas at atmospheric pressure has B of only about 10⁵ Pa (isothermal B = p), so it is far easier to compress.</p><p class="oc-small">p = ρgh uses sea water of density 1030 kg/m³, taken as constant. The shrinking of the cube is drawn much exaggerated.</p>';
    }
  };

  /* 5 · Poisson’s ratio */
  SIM.poisson = {
    html: function () { return slider('ps', 'Poisson’s ratio σ', 0, 0.5, 0.01) + slider('pe', 'longitudinal strain ΔL/L (× 10⁻³)', 0.1, 2, 0.1) + slider('pL', 'length L (m)', 0.5, 5, 0.5) + slider('pd', 'diameter d (mm)', 1, 50, 1) + canvas('cv-p', 170) + '<div class="oc-out" id="o-p"></div>'; },
    update: function () {
      var C = ctx2d('cv-p'), o = $('#o-p'); if (!C || !o) return; var s = S.ps, e = S.pe * 1e-3, lat = s * e, dd = lat * S.pd, dLn = e * S.pL, dv = (1 - 2 * s) * e, g = C.g, W = C.w, H = C.h;
      var w0 = Math.min(300, W * 0.55), h0 = 60, cx = W / 2, cy = H / 2 + 4, kx = 100, w1 = w0 * (1 + e * kx), h1 = h0 * (1 - lat * kx);
      g.strokeStyle = '#9aa3b8'; g.lineWidth = 1; g.setLineDash([4, 4]); g.strokeRect(cx - w0 / 2, cy - h0 / 2, w0, h0); g.setLineDash([]); g.fillStyle = 'rgba(42,107,224,.16)'; g.strokeStyle = '#2a6be0'; g.lineWidth = 2; g.fillRect(cx - w1 / 2, cy - h1 / 2, w1, h1); g.strokeRect(cx - w1 / 2, cy - h1 / 2, w1, h1);
      arrow(g, cx + w1 / 2 + 4, cy, cx + w1 / 2 + 40, cy, '#e5484d', 2.5); arrow(g, cx - w1 / 2 - 4, cy, cx - w1 / 2 - 40, cy, '#e5484d', 2.5);
      g.fillStyle = '#5b6785'; g.font = '11px sans-serif'; g.textAlign = 'center'; g.fillText('dashed: before · blue: stretched (changes drawn 100 times larger)', cx, H - 8); g.fillStyle = '#14213d'; g.fillText('longer by ΔL, thinner by Δd', cx, cy + 4);
      o.innerHTML = '<div class="oc-eq">lateral strain = σ × longitudinal strain = ' + s + ' × ' + sci(e) + ' = <b>' + sci(lat) + '</b></div>' +
        '<div class="oc-eq" style="margin-top:6px">ΔL = ' + sci(dLn * 1e3) + ' mm longer · Δd = σ(ΔL/L)d = <b>' + sci(dd * 1e3) + ' μm</b> thinner · ΔV/V = (1 − 2σ)ΔL/L = <b>' + sci(dv) + '</b></div>' +
        (s === 0.5 ? '<div class="oc-good">σ = 0.5: the thinning exactly makes up for the lengthening and the volume does not change. Rubber comes close to this.</div>' : s === 0 ? '<div class="oc-good">σ = 0: the rod does not thin at all, so all of the stretch goes into extra volume. Cork is close to this.</div>' : '<div class="oc-good">σ is less than 0.5, so the stretched rod gains a little volume: the gain in length outweighs the loss in cross-section.</div>') +
        '<p class="oc-why">Poisson’s ratio is a ratio of two strains, so it has no unit. Typical values: steels 0.28 to 0.30, aluminium alloys about 0.33. The relation ΔV/V = (1 − 2σ)ΔL/L follows from V = (πd²/4)L for small strains.</p>';
    }
  };

  /* 6 · elastic potential energy */
  SIM.energy = {
    html: function () { return '<div class="oc-ctl"><label>Wire material</label>' + matPills('emat') + '</div>' + slider('eL', 'length L (m)', 0.5, 5, 0.5) + slider('ed', 'diameter (mm)', 0.2, 3, 0.1) + slider('em', 'load M (kg)', 1, 100, 1) + canvas('cv-n', 220) + '<div class="oc-out" id="o-n"></div>'; },
    update: function () {
      var C = ctx2d('cv-n'), o = $('#o-n'); if (!C || !o) return; var m = MAT[S.emat], Y = m[1] * 1e9, sy = m[2] * 1e6, A = Math.PI * Math.pow(S.ed * 1e-3 / 2, 2), L = S.eL, F = S.em * G0, st = F / A, en = st / Y, dL = en * L, U = 0.5 * F * dL, u = 0.5 * st * en, kk = Y * A / L, Fy = sy * A, xy = sy / Y * L, ok = st <= sy;
      var g = C.g, W = C.w, H = C.h, x0 = 50, y0 = H - 30, xw = W - 80, yh = H - 50, px = x0 + xw * 0.9 * Math.min(1, dL / xy), py = y0 - yh * 0.9 * Math.min(1, F / Fy);
      axes(g, x0, y0, xw, yh, 'extension ΔL (up to the yield point: ' + sci(xy * 1e3) + ' mm)', 'force F (N)', H);
      g.fillStyle = 'rgba(255,107,10,.22)'; g.beginPath(); g.moveTo(x0, y0); g.lineTo(px, py); g.lineTo(px, y0); g.closePath(); g.fill();
      g.strokeStyle = '#2a6be0'; g.lineWidth = 2.5; g.beginPath(); g.moveTo(x0, y0); g.lineTo(x0 + xw * 0.9, y0 - yh * 0.9); g.stroke(); g.fillStyle = '#14213d'; g.beginPath(); g.arc(x0 + xw * 0.9, y0 - yh * 0.9, 3.5, 0, 7); g.fill(); g.font = '11px sans-serif'; g.textAlign = 'right'; g.fillText('yield: ' + sci(Fy) + ' N', x0 + xw * 0.9 - 8, y0 - yh * 0.9 + 4);
      g.fillStyle = '#e5484d'; g.beginPath(); g.arc(px, py, 5.5, 0, 7); g.fill(); g.fillStyle = '#c2410c'; g.textAlign = 'left'; if (px - x0 > 60) g.fillText('area = energy stored', x0 + (px - x0) * 0.45, y0 - 8);
      o.innerHTML = ok ? '<div class="oc-eq">F = Mg = ' + sci(F) + ' N · ΔL = FL/(AY) = ' + sci(dL * 1e3) + ' mm · U = ½FΔL = <b>' + sci(U) + ' J</b></div>' +
        '<div class="oc-eq" style="margin-top:6px">energy per unit volume u = ½ × stress × strain = ½ × ' + sci(st) + ' × ' + sci(en) + ' = <b>' + sci(u) + ' J/m³</b> · u × volume = ' + sci(u * A * L) + ' J</div>' +
        '<div class="oc-good">The load has dropped by ΔL and lost MgΔL = ' + sci(F * dL) + ' J of gravitational potential energy. Only half of it, ' + sci(U) + ' J, is stored in the wire; the other half turns into heat as the load settles.</div>' +
        '<p class="oc-why">The wire acts as a spring of force constant k = YA/L = ' + sci(kk) + ' N/m, and U = ½kΔL² gives the same ' + sci(0.5 * kk * dL * dL) + ' J. The energy is the area of the shaded triangle under the force–extension line.</p>'
        : '<div class="oc-alert">This load takes the stress to ' + sci(st / 1e6) + ' MPa, above the yield strength of ' + m[0].toLowerCase() + ' (' + m[2] + ' MPa). The straight-line graph and U = ½FΔL no longer apply. The largest elastic load for this wire is ' + sci(Fy / G0) + ' kg, storing ' + sci(0.5 * Fy * xy) + ' J.</div>';
    }
  };

  /* ------------------------------------------------------------------ exam weight and other tabs */
  var ANA = (function () { try { return JSON.parse($('#oc-ana').textContent); } catch (e) { return null; } })();
  function jeeRow() { return (ANA && ANA.jee && ANA.main && ANA.jee[ANA.main]) || null; }

  function renderStart() {
    var ce = jeeRow();
    $('#kpis').innerHTML = [[T.length, 'topics'], [T.reduce(function (a, t) { return a + t.f.length; }, 0), 'formulas'], [SIMS.length, 'simulations'], [ce ? ce.n : '–', 'JEE 2026 questions']].map(function (k) { return '<div class="oc-kpi"><b>' + k[0] + '</b><span>' + k[1] + '</span></div>'; }).join('');
    $('#p-start').innerHTML = '<h2 class="oc-sec">How to study this chapter</h2><p class="oc-lead">Until now every body was treated as perfectly rigid. This chapter lets solids stretch, bend and squeeze. It is short and built on one idea, stress = modulus × strain, used three times: for length, for shape and for volume.</p>' +
      '<ol class="oc-steps"><li><b>Stress and strain.</b> Learn the three kinds of each with a diagram, and that strain has no unit.</li>' +
      '<li><b>Hooke’s law and the stress–strain curve.</b> Know the four landmarks of the curve and what happens in each region. Use the curve explorer.</li>' +
      '<li><b>Young’s modulus.</b> Practise ΔL = FL/AY until the unit conversions are automatic. Use the wire lab.</li>' +
      '<li><b>Shear and bulk moduli, Poisson’s ratio.</b> Same pattern, different strain. Try the shear, sea-depth and Poisson labs.</li>' +
      '<li><b>Elastic energy and applications.</b> Half stress times strain per unit volume; then ropes, beams and mountains.</li></ol>' +
      '<h3 class="oc-sub">Six formulas to know cold</h3><div class="oc-grid oc-g3">' + [['Stress = F/A, strain = ΔL/L', 'the two definitions'], ['Y = FL/(AΔL)', 'Young’s modulus: length'], ['G = F/(Aθ)', 'shear modulus: shape'], ['B = −p/(ΔV/V)', 'bulk modulus: volume'], ['σ = (Δd/d)/(ΔL/L)', 'Poisson’s ratio'], ['u = ½ × stress × strain', 'elastic energy per unit volume']].map(function (x) { return '<div class="oc-card"><div class="oc-big" style="font-size:20px">' + x[0] + '</div><p>' + esc(x[1]) + '</p></div>'; }).join('') + '</div>' +
      '<div class="oc-two" style="margin-top:16px"><div class="oc-card"><span class="oc-chip ok">Class 11 school exam</span><h3 style="margin-top:8px">Define, draw, calculate</h3><p>Expect definitions (stress, strain, the moduli, Poisson’s ratio), the labelled stress–strain curve, reasoning questions from the applications, and a numerical on the extension of a wire or the compression of a liquid.</p></div>' +
      '<div class="oc-card"><span class="oc-chip vio">JEE Main</span><h3 style="margin-top:8px">One formula, careful units</h3><p>Questions are usually a single step: an extension, a ratio for two wires, a breaking load, the energy stored or a change in volume. Marks are lost on mm², the radius and powers of ten, not on the physics.</p></div></div>';
  }

  function renderTopics() {
    var t = T.filter(function (x) { return x.id === state.topic; })[0], sim = SIMS.filter(function (s) { return s.id === t.sim; })[0];
    $('#p-topics').innerHTML = '<div class="oc-chbar">' + T.map(function (x, i) { return '<button type="button" class="oc-chbtn" data-topic="' + x.id + '" aria-pressed="' + (x.id === state.topic) + '">' + x.icon + ' ' + (i + 1) + '. ' + esc(x.name) + '</button>'; }).join('') + '</div>' +
      '<div class="oc-card"><span class="oc-chip">Topic ' + (T.indexOf(t) + 1) + ' of ' + T.length + '</span><h2 class="oc-sec" style="margin-top:8px">' + t.icon + ' ' + esc(t.name) + '</h2><p style="margin:6px 0 0;max-width:820px">' + esc(t.idea) + '</p>' + (sim ? '<button type="button" class="oc-btn or" style="margin-top:12px" data-opensim="' + sim.id + '">🧪 Open the simulation: ' + esc(sim.title) + '</button>' : '') + '</div>' +
      '<h3 class="oc-sub">∑ Formulas</h3><div class="oc-scroll"><table class="oc-tbl"><tr><th>Formula</th><th>Notes</th></tr>' + t.f.map(function (f) { return '<tr><td class="oc-mono" style="font-weight:600;color:var(--navy)">' + ocTex(f[0]) + '</td><td>' + esc(f[1]) + '</td></tr>'; }).join('') + '</table></div>' +
      '<h3 class="oc-sub">📏 Thumb rules, with the exception</h3><ul class="oc-list">' + t.rules.map(function (r) { return '<li class="oc-rule"><b>' + esc(r[0]) + '</b><span class="exc">' + esc(r[1]) + '</span></li>'; }).join('') + '</ul>' +
      '<h3 class="oc-sub">🧠 How to remember it</h3><div class="oc-grid oc-g2">' + t.hooks.map(function (h) { return '<div class="oc-hook"><b>' + esc(h[0]) + '</b><span>' + esc(h[1]) + '</span></div>'; }).join('') + '</div>' +
      '<h3 class="oc-sub">⚠️ Mistakes examiners see most</h3><ul class="oc-list oc-mist">' + t.mist.map(function (m) { return '<li><b>Avoid:</b> ' + esc(m) + '</li>'; }).join('') + '</ul>' +
      '<div class="oc-two" style="margin-top:18px"><div class="oc-card"><span class="oc-chip ok">Class 11 exam focus</span><p style="margin-top:8px;color:var(--ink)">' + esc(t.board) + '</p></div><div class="oc-card"><span class="oc-chip vio">JEE focus</span><p style="margin-top:8px;color:var(--ink)">' + esc(t.jee) + '</p></div></div>' +
      '<div class="oc-btns" style="margin-top:16px">' + (T.indexOf(t) > 0 ? '<button type="button" class="oc-btn ghost" data-topic="' + T[T.indexOf(t) - 1].id + '">← Previous topic</button>' : '') + (T.indexOf(t) < T.length - 1 ? '<button type="button" class="oc-btn ghost" data-topic="' + T[T.indexOf(t) + 1].id + '">Next topic →</button>' : '') + '</div>';
  }

  function renderFormulas() {
    $('#p-formulas').innerHTML = '<h2 class="oc-sec">Formula sheet</h2><p class="oc-lead">Every formula in the chapter on one page, with when to use it. Print it or copy it into your formula notebook.</p><div class="oc-scroll"><table class="oc-tbl"><tr><th>Topic</th><th>Formula</th><th>Use it when / notes</th></tr>' +
      T.map(function (t) { return t.f.map(function (f, i) { return '<tr><td>' + (i ? '' : '<b>' + t.icon + ' ' + esc(t.name) + '</b>') + '</td><td class="oc-mono" style="font-weight:600;color:var(--navy)">' + ocTex(f[0]) + '</td><td>' + esc(f[1]) + '</td></tr>'; }).join(''); }).join('') + '</table></div>' +
      '<h3 class="oc-sub">Typical values and units</h3><div class="oc-grid oc-g4">' + [['Y (steel)', '2.0 × 10¹¹ N m⁻² (200 GPa)'], ['Y (copper)', '1.1 × 10¹¹ N m⁻²'], ['Y (aluminium)', '7.0 × 10¹⁰ N m⁻²'], ['Yield strength (steel)', '2.5 × 10⁸ N m⁻²'], ['G (steel)', '8.4 × 10¹⁰ N m⁻²'], ['B (steel)', '1.6 × 10¹¹ N m⁻²'], ['B (water)', '2.2 × 10⁹ N m⁻²'], ['Poisson’s ratio (steels)', '0.28 to 0.30, no unit']].map(function (c) { return '<div class="oc-card"><b class="oc-mono">' + c[0] + '</b><p>' + c[1] + '</p></div>'; }).join('') + '</div><p class="oc-small" style="margin-top:8px">1 GPa = 10⁹ N m⁻², 1 MPa = 10⁶ N m⁻², 1 mm² = 10⁻⁶ m². Stress and all three moduli share the unit N m⁻² (Pa); strain and Poisson’s ratio have none.</p><div class="oc-btns" style="margin-top:14px"><button type="button" class="oc-btn ghost" onclick="window.print()">🖨️ Print this sheet</button></div>';
  }

  function renderSims() {
    var cur = SIMS.filter(function (s) { return s.id === state.sim; })[0];
    $('#p-sims').innerHTML = '<h2 class="oc-sec">Simulations</h2><p class="oc-lead">Predict first, then move the slider. Each simulation covers an idea that school exams and JEE Main return to.</p><div class="oc-grid oc-g3 oc-simgrid">' +
      SIMS.map(function (s) { return '<button type="button" class="oc-card" data-sim="' + s.id + '" style="text-align:left;font-family:inherit;' + (s.id === state.sim ? 'border:2px solid var(--or);' : '') + '"><h3>' + s.icon + ' ' + esc(s.title) + '</h3><p>' + esc(s.desc) + '</p></button>'; }).join('') + '</div>' +
      '<div class="oc-sim" id="simbox" style="margin-top:16px"><div class="oc-simhead"><div><h3 style="font-size:22px">' + cur.icon + ' ' + esc(cur.title) + '</h3><p class="oc-small" style="margin:4px 0 0">' + esc(cur.desc) + '</p></div></div><div id="simbody">' + SIM[cur.id].html() + '</div></div>';
    requestAnimationFrame(function () { SIM[cur.id].update(); });
  }

  function renderPapers() {
    if (!ANA) { $('#p-papers').innerHTML = '<p class="oc-lead">Exam-weight data is not available right now.</p>'; return; }
    var ce = jeeRow(), L = ANA.links || {}, name = esc(ANA.main || 'Mechanical Properties of Solids'), names = ANA.shift_names || [];
    var html = '<h2 class="oc-sec">Exam weight: how much Chapter 8 counts</h2><p class="oc-lead">Class 11 has no board paper, so there are no past board questions to list. What can be measured is the weight the CBSE curriculum gives this part of the syllabus, and how often the chapter appeared in JEE Main 2026.</p><div class="oc-grid oc-g3">' +
      '<div class="oc-card"><span class="oc-chip ok">CBSE Class 11 curriculum</span><div class="oc-big" style="margin-top:8px">' + esc(ANA.unit) + '</div><p>marks for ' + esc(ANA.unit_label || 'this group of units') + '. CBSE gives one figure for the group, not for each chapter, and each school sets its own Class 11 paper, so the share of Chapter 8 varies from school to school.</p></div>' +
      (ce ? '<div class="oc-card"><span class="oc-chip vio">JEE Main 2026</span><div class="oc-big" style="margin-top:8px">' + ce.n + '</div><p>' + name + ' questions of ' + ANA.phys + ' physics questions, in ' + ce.shifts + ' of ' + ANA.shifts + ' shifts (' + esc(ce.tier) + ')</p></div>' : '<div class="oc-card"><span class="oc-chip vio">JEE Main 2026</span><p style="margin-top:8px">The JEE Main figures for this chapter are not available right now.</p></div>') +
      (ce ? '<div class="oc-card"><span class="oc-chip vio">Difficulty</span><div class="oc-big" style="margin-top:8px">' + ce.e + '/' + ce.m + '/' + ce.h + '</div><p>easy / medium / hard among the ' + name + ' questions of JEE Main 2026</p></div>' : '') + '</div>';
    if (ce && ce.pp && ce.pp.length) {
      var mx = Math.max.apply(null, ce.pp) || 1;
      html += '<h3 class="oc-sub">📊 JEE Main 2026: ' + name + ' across the shifts</h3><div style="display:flex;gap:4px;align-items:flex-end;height:90px;padding:8px;background:#fff;border:1px solid var(--line);border-radius:14px">' + ce.pp.map(function (n, i) { return '<div title="' + esc(names[i] || '') + ': ' + n + '" style="flex:1;background:' + (n ? 'var(--or)' : '#eee8da') + ';height:' + Math.max(4, n / mx * 70) + 'px;border-radius:4px 4px 0 0"></div>'; }).join('') + '</div>' +
        '<p class="oc-small" style="margin-top:6px">Questions per shift. January ' + ce.jan + ', April ' + ce.apr + '.</p>';
    }
    if (ce && ce.topics && ce.topics.length) html += '<h3 class="oc-sub">🎯 What JEE Main 2026 asked from this chapter</h3><div style="margin-top:6px">' + ce.topics.map(function (t) { return '<span class="oc-tag">' + esc(t) + '</span>'; }).join('') + '</div>';
    html += '<h3 class="oc-sub">🏫 In your school paper</h3><ul class="oc-list">' +
      [['Definitions and diagrams', 'Stress and strain of each kind, Hooke’s law, the three moduli, Poisson’s ratio, and the labelled stress–strain curve.'], ['Reasoning', 'Why steel is more elastic than rubber, why girders are I-shaped, why crane ropes are thick and braided, why mountains have a greatest height.'], ['Short numericals', 'Extension of a loaded wire, two wires joined end to end, shift of a sheared block, change in volume at a depth, energy stored in a wire.']]
        .map(function (x) { return '<li class="oc-rule"><b>' + x[0] + '</b><span class="oc-small">' + esc(x[1]) + '</span></li>'; }).join('') + '</ul><p class="oc-small" style="margin-top:6px">These are the question types the NCERT chapter and its exercises are built around. Ask your teacher for your school’s own blueprint.</p>';
    html += '<h3 class="oc-sub">🏋️ Practise it</h3><div class="oc-grid oc-g3">' +
      '<a class="oc-card oc-tool" href="' + (L.mock || '#') + '"><span class="oc-ico or">🧠</span><h3>EduPulse-JEE Mock Test Centre</h3><p>Full JEE Main papers and mocks with a confidence check. Your report shows ' + name + ' separately.</p><span class="oc-go">Open mock tests →</span></a>' +
      '<a class="oc-card oc-tool" href="' + (L.reinforce || '#') + '"><span class="oc-ico">🔁</span><h3>EduPulse Reinforcement</h3><p>Short daily sets from your mentor with a confidence check. Ask your mentor to assign a set on ' + name + '.</p><span class="oc-go">Open my reinforcement →</span></a>' +
      '<a class="oc-card oc-tool" href="' + (L.map || '#') + '"><span class="oc-ico">∑</span><h3>JEE Main syllabus map</h3><p>Every chapter ranked by its 2026 questions, with key formulas.</p><span class="oc-go">Open →</span></a>' +
      '<a class="oc-card oc-tool" href="' + (L.pcm || '#') + '"><span class="oc-ico">📈</span><h3>PCM Analytics</h3><p>For next year: marks against entrance routes, a chapter priority map and a study plan.</p><span class="oc-go">Open →</span></a>' +
      '<a class="oc-card oc-tool" href="' + (L.hub || '#') + '"><span class="oc-ico">🏗️</span><h3>Physics Studio (Class 11)</h3><p>All the Class 11 physics chapters in this style.</p><span class="oc-go">Open →</span></a></div><p class="oc-note">Mentors: assign an EduPulse Reinforcement set from the mentor view (JEE, Physics, ' + name + ') after a student finishes this chapter.</p>';
    $('#p-papers').innerHTML = html;
  }

  function renderCards() {
    var cards = [];
    T.forEach(function (t) { t.hooks.forEach(function (h) { cards.push([t.name, 'Memory hook', h[0], h[1]]); }); t.rules.forEach(function (r) { cards.push([t.name, 'Thumb rule', r[0], 'Watch out: ' + r[1]]); }); t.f.forEach(function (f) { cards.push([t.name, 'Formula', 'Formula: ' + f[1], f[0]]); }); });
    $('#p-cards').innerHTML = '<h2 class="oc-sec">Memory cards</h2><p class="oc-lead">' + cards.length + ' cards. Say the answer, then tap to flip. Formula cards show the meaning first: recall the formula.</p><div class="oc-grid oc-g3">' + cards.map(function (x) {
      return '<div class="oc-flip" tabindex="0" role="button" aria-label="Flip card"><div class="oc-flip-in"><div class="oc-face"><small>' + esc(x[1]) + ' · ' + esc(x[0]) + '</small><b style="font-family:Fraunces,serif;font-size:17px;color:var(--navy)">' + esc(x[2]) + '</b></div><div class="oc-face back"><small>Answer</small><span>' + esc(x[3]) + '</span></div></div></div>'; }).join('') + '</div>';
  }

  function renderExam() {
    $('#p-exam').innerHTML = '<h2 class="oc-sec">Exam strategy</h2><p class="oc-lead">Turn what you know into marks.</p><h3 class="oc-sub">The definitions, diagrams and derivations to know by heart</h3><ol class="oc-steps">' +
      ['Stress and strain: the three kinds of each, with a diagram, unit and dimensions.', 'Hooke’s law and the definition of each modulus: Young’s, shear and bulk, with the minus sign in B.', 'The stress–strain curve of a metal, labelled: proportional limit, yield point, ultimate tensile strength, fracture point.', 'Extension of a loaded wire: ΔL = FL/AY, and for two wires joined end to end.', 'Elastic potential energy: U = ½FΔL and energy per unit volume ½ × stress × strain.', 'Poisson’s ratio as lateral strain over longitudinal strain, and the sag of a beam δ = Wl³/4bd³Y (stated).'].map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ol>' +
      '<div class="oc-two" style="margin-top:16px"><div class="oc-card"><span class="oc-chip ok">Class 11 exam answers</span><ul class="oc-list" style="margin-top:10px">' +
      ['Write each definition as a formula as well as in words, and add the unit (or say “no unit” for strain and Poisson’s ratio).', 'Label both axes and all four landmarks on the stress–strain curve; say what happens when the load is removed in each region.', 'Convert first: mm to m, mm² to m², GPa to N m⁻². Then substitute.', 'Use the radius, not the diameter, in A = πr².', 'For reasoning questions, name the quantity that decides it: a larger modulus, the yield strength, or the d³ in the sag formula.'].map(function (t) { return '<li>✅ ' + esc(t) + '</li>'; }).join('') + '</ul></div>' +
      '<div class="oc-card"><span class="oc-chip vio">JEE Main</span><ul class="oc-list" style="margin-top:10px">' +
      ['For two wires, write ΔL ∝ FL/(r²Y) and take the ratio; most constants cancel.', 'Wires end to end share the force and their extensions add; wires side by side share the extension and their forces add.', 'Breaking load depends on the area only; breaking stress is a property of the material.', 'Energy stored: ½FΔL, or ½ × stress × strain × volume. Check that you multiplied by the volume.', 'For a liquid at depth, ΔV/V = ρgh/B; the change in density has the same fraction.'].map(function (t) { return '<li>⚡ ' + esc(t) + '</li>'; }).join('') + '</ul></div></div>' +
      '<h3 class="oc-sub">A one-week plan for this chapter</h3><div class="oc-grid oc-g2">' + [['Days 1 to 3', 'Topics 1 to 5: elasticity, stress and strain, Hooke’s law, the stress–strain curve, Young’s modulus. Wire lab and curve explorer. Draw the curve from memory twice. Ten numericals on loaded wires.'], ['Days 4 to 7', 'Topics 6 to 10: shear modulus, bulk modulus, Poisson’s ratio, elastic energy, applications. Shear, sea-depth, Poisson and energy labs. Then the NCERT exercises and a timed set of JEE questions.']].map(function (w) { return '<div class="oc-card"><span class="oc-chip or">' + w[0] + '</span><p style="margin-top:8px;color:var(--ink)">' + esc(w[1]) + '</p></div>'; }).join('') + '</div>';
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
      if (['cmode'].indexOf(d.pill) > -1) return rerender();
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
