/* Physics Studio · Class 11 · Chapter 9 · Mechanical Properties of Fluids (members).
   Topics, formula sheet, six simulations, exam weight, memory cards and exam strategy. Static data; nothing is stored or sent.
   Constants: g = 9.8 m/s², 1 atm = 1.013 × 10⁵ Pa, water ρ = 1000 kg/m³ and η = 1.0 × 10⁻³ Pa s (20 °C), mercury ρ = 13 600 kg/m³,
   surface tension at 20 °C: water 0.0727 N/m, mercury 0.4355 N/m, soap solution 0.025 N/m. Other liquids use typical teaching values. Apostrophes use ’. */
(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  var esc = function (s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); };
  var G = 9.8, PA = 1.013e5;
  var SUP = { '-': '⁻', 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹' };
  function sci(x, d) {
    d = d == null ? 2 : d; if (!isFinite(x)) return '∞'; if (x === 0) return '0';
    var a = Math.abs(x), p = Math.floor(Math.log10(a));
    if (p >= -2 && p <= 3) return (+x.toFixed(Math.max(0, d - p))).toString();
    var m = x / Math.pow(10, p); return m.toFixed(d) + ' × 10' + String(p).split('').map(function (c) { return SUP[c]; }).join('');
  }

  /* ------------------------------------------------------------------ topics */
  var T = [
    { id: 'pressure', icon: '🧱', name: 'Pressure, density and Pascal’s law',
      idea: 'A fluid at rest pushes at right angles on every surface it touches. Pressure is that normal force on each unit of area. At any one point in a fluid at rest the pressure is the same in every direction, and a change of pressure applied to an enclosed fluid reaches every part of the fluid and the walls undiminished: that is Pascal’s law.',
      f: [['P = F / A', 'pascal (Pa) = N m⁻²; F is the force normal to the area A'], ['ρ = m / V', 'density, kg m⁻³; water 1000 (at 4 °C), mercury 13 600'], ['Relative density = ρ / ρ_water', 'a pure number; mercury 13.6'], ['1 atm = 1.013 × 10⁵ Pa', 'also 760 mm of Hg = 760 torr; 1 bar = 10⁵ Pa']],
      rules: [['Pressure is a scalar: it has no direction of its own', 'The force it produces on a surface is a vector, always normal to that surface.'],
        ['A fluid at rest cannot push sideways along a surface', 'A fluid in motion can: that tangential force is viscosity.'],
        ['The same force on a smaller area gives a larger pressure', 'A needle pierces skin, a blunt rod with the same push does not.'],
        ['Liquids are nearly incompressible, so their density is taken as constant', 'Gases are compressible: the density of air changes with pressure and height.']],
      hooks: [['“Pressure pushes every way, equally”', 'At a point in a fluid at rest: up, down and sideways are the same.'], ['“Pascal: press here, felt everywhere”', 'An enclosed fluid passes a pressure change on to all points.']],
      mist: ['Calling pressure a vector because force is one.', 'Using the area in cm² without converting to m² (1 cm² = 10⁻⁴ m²).', 'Mixing up density and relative density: relative density has no unit.'],
      board: 'Define pressure and state its SI unit, state Pascal’s law, show that pressure at a point acts equally in all directions, simple P = F/A numericals.', jee: 'Unit conversions between Pa, atm, bar and mm of Hg, density of mixtures, force on a surface from a given pressure.', sim: 'press' },
    { id: 'depth', icon: '🌊', name: 'Pressure at a depth: atmospheric and gauge pressure',
      idea: 'Go down in a liquid and the weight of the liquid above adds to the pressure. The rise depends only on the vertical depth and the density, not on the shape of the container. A barometer measures the pressure of the atmosphere; an open-tube manometer measures how far a pressure is above or below it.',
      f: [['P = P_a + ρ g h', 'absolute pressure at depth h below a surface open to the atmosphere'], ['P − P_a = ρ g h', 'gauge pressure: what a tyre gauge or manometer reads'], ['P₂ − P₁ = ρ g h', 'between two levels a height h apart in the same liquid at rest; point 2 is the lower one'], ['P_a = ρ g h', 'mercury barometer: h = 76 cm at sea level'], ['h = P_a / (ρ g)', 'height of a barometer column for any liquid; about 10.3 m for water'], ['F = ½ ρ g h² w', 'force of water on a vertical dam wall of width w and depth h, from the average gauge pressure (JEE)']],
      rules: [['Pressure is the same at all points on one horizontal level in a connected liquid at rest', 'Only within one liquid. Across two different liquids in a U-tube, compare at the level of the common interface.'],
        ['Pressure at a depth does not depend on the shape or width of the vessel', 'Three vessels of different shapes filled to the same height have the same pressure at the base: the hydrostatic paradox.'],
        ['Every 10 m of water adds about one atmosphere', 'ρgh = 1000 × 9.8 × 10 ≈ 10⁵ Pa. At 10 m the absolute pressure is about 2 atm, not 1.'],
        ['Gauge pressure can be negative, absolute pressure cannot', 'A partial vacuum has a gauge pressure below zero.']],
      hooks: [['“Rho-g-h: deeper is heavier”', 'The extra pressure is the weight of the liquid column above each square metre.'], ['“Absolute = atmosphere + gauge”', 'Add Pₐ when the question says total or absolute pressure.']],
      mist: ['Forgetting to add atmospheric pressure when the absolute pressure is asked.', 'Using the slant length of a tilted tube instead of the vertical height.', 'Writing 76 cm of mercury as 76 Pa: convert with P = ρgh.'],
      board: 'Derive P = Pₐ + ρgh, explain the hydrostatic paradox, describe the mercury barometer and the open-tube manometer, numericals on pressure at a depth in a lake or the sea.', jee: 'U-tubes with two or three liquids, liquids in accelerating containers (surface tilts with tan θ = a/g), force and torque on a dam wall, barometers in lifts.', sim: 'press' },
    { id: 'hydraulic', icon: '🛗', name: 'Hydraulic machines: lift and brakes',
      idea: 'Two pistons of different areas share one enclosed liquid. A small force on the small piston raises the pressure everywhere by the same amount, so the large piston pushes back with a much larger force. You pay for the gain in force with distance: the small piston must travel much further.',
      f: [['P = F₁ / A₁ = F₂ / A₂', 'the same pressure acts on both pistons (same level)'], ['F₂ = F₁ A₂ / A₁', 'force on the large piston'], ['A₁ x₁ = A₂ x₂', 'the volume of liquid pushed out of one cylinder enters the other'], ['F₁ x₁ = F₂ x₂', 'work in = work out for an ideal machine: no energy is gained']],
      rules: [['The force is multiplied by the ratio of the areas, which is the square of the ratio of the diameters', 'Ten times the diameter gives a hundred times the force.'],
        ['A hydraulic machine multiplies force, never energy', 'The large piston moves a distance smaller by the same area ratio.'],
        ['Hydraulic brakes press all the wheels equally', 'Because the pressure from the master cylinder is transmitted equally through the brake oil to every wheel cylinder.'],
        ['If the pistons are at different heights, add ρgh for the level difference', 'P₁ = P₂ only at the same horizontal level.']],
      hooks: [['“Small piston, long push; big piston, strong push”', 'Force up by A₂/A₁, distance down by A₁/A₂.']],
      mist: ['Using the ratio of diameters where the ratio of areas is needed.', 'Claiming that the lift creates energy.', 'Forgetting to convert a load in kg to newtons (multiply by g).'],
      board: 'Explain the hydraulic lift and hydraulic brakes with a labelled diagram using Pascal’s law, and calculate the force needed to lift a car.', jee: 'Pistons at different levels, pressure needed in the oil, work done and mechanical advantage.', sim: 'press' },
    { id: 'buoy', icon: '⛵', name: 'Buoyancy and Archimedes’ principle (JEE)',
      idea: 'Because pressure grows with depth, the upward push on the bottom of an immersed body is larger than the downward push on its top. The net upward force equals the weight of the fluid the body displaces. You met this in Class 9; NCERT Class 11 does not repeat it, but JEE Main uses it often with the ideas of this chapter.',
      f: [['F_B = ρ_l V_s g', 'upthrust = weight of displaced fluid; ρ_l is the liquid density, V_s the submerged volume'], ['ρ_b V g = ρ_l V_s g', 'floating: weight = upthrust'], ['V_s / V = ρ_b / ρ_l', 'fraction of a floating body that is under the surface'], ['W_app = W − F_B', 'apparent weight of a fully submerged body'], ['ρ_b / ρ_water = W / (W − W_app)', 'relative density from weighing in air and in water']],
      rules: [['A body floats if its average density is less than that of the liquid', 'A steel ship floats because its average density, hull plus air inside, is below that of water.'],
        ['A floating body displaces its own weight; a sunk body displaces its own volume', 'So upthrust equals the weight only when floating.'],
        ['When floating ice melts, the water level stays the same', 'If the ice holds a stone or a piece of metal, the level falls when it melts.'],
        ['In a freely falling vessel there is no upthrust', 'Effective g is zero, so pressure does not rise with depth. In a lift accelerating up, use g + a.']],
      hooks: [['“Float: weights equal. Sink: volumes equal”', 'Which equality to write first.'], ['“Fraction under = density ratio”', 'Ice of relative density 0.92 floats with 92% under water.']],
      mist: ['Using the density of the body instead of the liquid in the upthrust.', 'Using the whole volume for a floating body instead of the submerged volume.', 'Forgetting upthrust in terminal-velocity problems.'],
      board: 'Not a separate Class 11 NCERT section. It is needed as a force in terminal-velocity questions and may be revised by your school from Class 9.', jee: 'Fraction submerged, bodies floating at the interface of two liquids, apparent weight, tension in a string holding a body under water, floating in accelerating lifts.', sim: 'float' },
    { id: 'flow', icon: '➡️', name: 'Streamline flow and the equation of continuity',
      idea: 'In steady flow every particle passing a point follows the same path, called a streamline. Streamlines never cross. For an incompressible liquid, what flows in must flow out, so the liquid speeds up where the pipe is narrow. Above a critical speed the flow breaks into eddies and becomes turbulent.',
      f: [['A₁ v₁ = A₂ v₂', 'equation of continuity for an incompressible fluid: conservation of mass'], ['Q = A v', 'volume flow rate, m³ s⁻¹'], ['ρ A v = constant', 'mass flow rate, kg s⁻¹; the general form for any steady flow'], ['R_e = ρ v d / η', 'Reynolds number: a pure number comparing inertial and viscous forces; d is the pipe diameter'], ['v_c = R_e η / (ρ d)', 'critical speed above which the flow stops being streamline']],
      rules: [['Narrow pipe, fast flow; wide pipe, slow flow', 'True for liquids. A gas can be compressed, so use ρAv = constant.'],
        ['Streamlines crowd together where the speed is high', 'And two streamlines can never cross: a particle cannot have two velocities at one point.'],
        ['Flow in a pipe is streamline for R_e below about 1000 and turbulent above about 2000', 'In between it is unsteady. The exact numbers depend on the geometry.'],
        ['Speed depends on the area, so on the square of the radius', 'Half the radius means four times the speed.']],
      hooks: [['“Squeeze the hose, the water shoots”', 'A v is constant.'], ['“Streamlines never cross”', 'One point, one velocity.']],
      mist: ['Using the radius ratio instead of the area ratio in A₁v₁ = A₂v₂.', 'Applying continuity as Av = constant to a gas whose density changes.', 'Treating the Reynolds number as having a unit.'],
      board: 'Distinguish streamline and turbulent flow, state properties of streamlines, derive the equation of continuity, define critical velocity. The Reynolds number is enrichment in the current NCERT book.', jee: 'Continuity with several branches, speed of a falling water stream that narrows, Reynolds number and critical velocity.', sim: 'flow' },
    { id: 'bern', icon: '✈️', name: 'Bernoulli’s principle and its applications',
      idea: 'Bernoulli’s equation is energy conservation for a flowing fluid. Along a streamline, pressure, kinetic energy per unit volume and potential energy per unit volume add up to a constant. So where a liquid moves faster at the same level, its pressure is lower. This explains the speed of efflux from a tank, the lift on a wing and the swing of a spinning ball.',
      f: [['P + ½ ρ v² + ρ g h = constant', 'along a streamline, for steady, incompressible, non-viscous flow'], ['P₁ + ½ ρ v₁² + ρ g h₁ = P₂ + ½ ρ v₂² + ρ g h₂', 'between two points on a streamline'], ['v = √(2 g h)', 'Torricelli’s law: speed of efflux from a small hole at depth h below the free surface of an open tank'], ['v = √(2 g h + 2 (P − P_a) / ρ)', 'tank closed at the top with air at pressure P above the liquid'], ['R = 2 √(h (H − h))', 'range of the jet on the ground from a hole at depth h in a tank filled to height H; greatest (R = H) when h = H/2 (JEE)'], ['P₁ − P₂ = ½ ρ (v₂² − v₁²)', 'horizontal pipe; with continuity this is the Venturi-meter (JEE)'], ['F = ½ ρ (v₂² − v₁²) A', 'dynamic lift on a wing of area A when air moves at v₂ above and v₁ below']],
      rules: [['At the same level, higher speed means lower pressure', 'Only along a streamline in steady flow. It does not compare two unrelated flows.'],
        ['Bernoulli’s equation needs a non-viscous, incompressible fluid in steady, streamline flow', 'With viscosity some energy turns to heat, so the equation gives too high a speed. It fails for turbulent flow.'],
        ['A fluid at rest turns Bernoulli’s equation into P₁ − P₂ = ρg(h₂ − h₁)', 'The hydrostatic formula is the special case v = 0.'],
        ['Speed of efflux equals the speed of free fall through the same height', 'It does not depend on the density of the liquid or the direction of the hole, as long as the hole is small.']],
      hooks: [['“Fast flow, low pressure”', 'Roofs lift in storms, a spinning ball swerves, a wing rises.'], ['“Efflux = free fall: √(2gh)”', 'Torricelli’s law looks exactly like a falling stone.']],
      mist: ['Measuring h in Torricelli’s law from the bottom of the tank instead of from the free surface down to the hole.', 'Saying pressure is higher where the pipe is narrow.', 'Applying Bernoulli’s equation between points that are not on a streamline or in a viscous flow.'],
      board: 'State and derive Bernoulli’s equation from the work–energy theorem, state its limitations, derive Torricelli’s law, explain dynamic lift on an aerofoil and the Magnus effect on a spinning ball. The Venturi-meter is not in the rationalised NCERT book.', jee: 'Efflux and range from a tank, time to empty a tank, Venturi-meter and Pitot tube, siphon, pressure difference across a wing or a roof.', sim: 'efflux' },
    { id: 'visc', icon: '🍯', name: 'Viscosity, Stokes’ law and terminal velocity',
      idea: 'Layers of a real fluid drag on each other when they slide: this internal friction is viscosity. A small sphere falling through a viscous fluid feels a drag that grows with its speed. When drag plus upthrust balance the weight, the acceleration stops and the sphere falls at a steady terminal velocity.',
      f: [['η = (F / A) / (v / l)', 'coefficient of viscosity = shearing stress ÷ strain rate; unit Pa s (poiseuille, Pl); dimensions ML⁻¹T⁻¹'], ['F = η A v / l', 'viscous force on a layer of area A when the speed changes by v across a thickness l'], ['F = 6 π η a v', 'Stokes’ law: drag on a small sphere of radius a moving slowly at speed v'], ['v_t = 2 a² (ρ − σ) g / (9 η)', 'terminal velocity; ρ is the density of the sphere, σ that of the fluid'], ['η = 2 a² (ρ − σ) g / (9 v_t)', 'finding viscosity from a measured terminal velocity']],
      rules: [['Terminal velocity is proportional to the square of the radius', 'Twice the radius, four times the speed: fine mist hangs in the air, big raindrops fall fast.'],
        ['Heating makes liquids less viscous but gases more viscous', 'Opposite trends: hot oil runs freely, hot air is slightly more viscous.'],
        ['If the sphere is less dense than the fluid, the terminal velocity is upward', 'ρ − σ is negative: an air bubble rises through water at a steady speed.'],
        ['Stokes’ law holds only for small spheres at low speed in streamline flow', 'For a large raindrop the flow is turbulent and the real terminal speed is far below the Stokes value.']],
      hooks: [['“Six pi eta a v”', 'Stokes’ drag: say it as one phrase.'], ['“Two a squared, rho minus sigma, g, over nine eta”', 'Terminal velocity. The 2 and the 9 come from (4/3)π ÷ 6π.']],
      mist: ['Leaving out the upthrust and writing only weight = drag.', 'Using the diameter in place of the radius a.', 'Using the viscosity in poise without converting: 1 poise = 0.1 Pa s.'],
      board: 'Define the coefficient of viscosity with its unit and dimensions, state Stokes’ law, derive the terminal velocity, effect of temperature on viscosity, numericals on a ball falling through oil or a raindrop.', jee: 'Terminal velocity ratios when drops merge (v ∝ r²), dimensional derivation of Stokes’ law, viscous force between plates, velocity–time graph of a falling sphere.', sim: 'stokes' },
    { id: 'st', icon: '💧', name: 'Surface tension, surface energy and angle of contact',
      idea: 'A molecule at the surface of a liquid is pulled inward by its neighbours and has more energy than one deep inside. So a liquid behaves as if its surface were a stretched skin that tries to shrink to the smallest area. Surface tension is the force per unit length in that surface, or equally the energy per unit area of it.',
      f: [['S = F / l', 'surface tension: force per unit length of a line in the surface, N m⁻¹'], ['S = W / ΔA', 'surface energy per unit area, J m⁻²: the same number as the surface tension'], ['W = S ΔA', 'work to increase the surface area by ΔA at constant temperature'], ['F = 2 S l', 'force on a sliding wire of length l bounding a soap film: the film has two surfaces'], ['S_la cos θ + S_sl = S_sa', 'angle of contact θ from the liquid–air, solid–liquid and solid–air interfacial tensions'], ['W = 4 π R² S (n^(1/3) − 1)', 'energy needed to break a drop of radius R into n equal droplets (JEE)']],
      rules: [['A free liquid drop is spherical', 'A sphere has the least surface area for a given volume. Large drops flatten because gravity takes over.'],
        ['Acute angle of contact: the liquid wets the solid. Obtuse: it does not', 'Water on clean glass spreads (θ close to 0°); mercury on glass (θ about 140°) and water on a lotus leaf or wax form beads.'],
        ['Surface tension falls as the temperature rises', 'It becomes zero at the critical temperature.'],
        ['A film has two surfaces, a drop has one', 'Count both sides of a soap film or soap bubble in every area and force.']],
      hooks: [['“Surface tension = surface energy: N/m = J/m²”', 'One quantity, two ways to see it.'], ['“Acute wets, obtuse beads”', 'The angle of contact decides whether a liquid spreads.']],
      mist: ['Counting one surface for a soap film or soap bubble.', 'Saying surface tension depends on the area of the surface: it is a property of the liquid and the temperature.', 'Measuring the angle of contact outside the liquid: it is measured inside the liquid.'],
      board: 'Explain surface tension from molecular forces, show that surface energy per unit area equals surface tension, define the angle of contact and what decides wetting, work done in blowing a bubble or stretching a film.', jee: 'Work done in splitting or merging drops, energy released and the rise in temperature, force to lift a ring or plate off a liquid surface.', sim: 'capil' },
    { id: 'drops', icon: '🫧', name: 'Drops, bubbles and capillary rise',
      idea: 'A curved liquid surface presses inward, so the pressure on its concave side is higher. The smaller the drop or bubble, the bigger this excess pressure. In a narrow tube the curved meniscus creates a pressure difference that pulls a wetting liquid up, or pushes a non-wetting liquid down.',
      f: [['P_i − P_o = 2 S / r', 'liquid drop, or an air bubble inside a liquid: one surface'], ['P_i − P_o = 4 S / r', 'soap bubble in air: two surfaces'], ['h = 2 S cos θ / (ρ g a)', 'capillary rise in a tube of radius a; negative (a depression) when θ is more than 90°'], ['h = 2 S / (ρ g a)', 'water in a clean glass tube, θ ≈ 0°'], ['h a = constant', 'for one liquid and one tube material: narrower tube, greater rise'], ['r = a / cos θ', 'radius of the meniscus in a tube of radius a']],
      rules: [['The smaller bubble has the larger excess pressure', 'Connect two soap bubbles and air flows from the small one to the large one: the small one shrinks.'],
        ['Capillary rise is inversely proportional to the tube radius', 'Halve the radius and the height doubles.'],
        ['In a tube shorter than the rise h, the liquid does not overflow', 'It rises to the top and the meniscus becomes flatter, so that its radius gives the smaller pressure difference.'],
        ['Mercury in glass goes down, not up', 'cos θ is negative for θ about 140°, and the meniscus is convex.']],
      hooks: [['“Drop 2, bubble 4”', 'Excess pressure is 2S/r for one surface and 4S/r for the two surfaces of a soap bubble.'], ['“Thin tube, tall column”', 'h is proportional to 1/a.']],
      mist: ['Using 2S/r for a soap bubble.', 'Using the tube diameter instead of its radius in the capillary formula.', 'Taking an air bubble inside water as having two surfaces: it has one.'],
      board: 'Derive the excess pressure inside a drop and a bubble, derive the capillary rise formula, explain why water rises and mercury falls in a glass capillary, numericals on rise and on pressure inside a bubble.', jee: 'Capillary of insufficient length, rise in a lift or in free fall, pressure inside an air bubble at a depth (Pₐ + ρgh + 2S/r), two bubbles joining, rise between two plates.', sim: 'capil' }
  ];

  /* ------------------------------------------------------------------ simulations */
  var SIMS = [
    { id: 'press', icon: '🌊', title: 'Pressure lab: depth and hydraulic lift', desc: 'Read gauge and absolute pressure at any depth in four liquids, then use Pascal’s law to lift a car with a small force.' },
    { id: 'float', icon: '⛵', title: 'Float or sink', desc: 'Put a block of cork, wood, ice, aluminium or iron into four liquids. See the upthrust, the fraction under the surface and the apparent weight.' },
    { id: 'flow', icon: '➡️', title: 'Continuity and Bernoulli pipe', desc: 'Water flows from a wide pipe into a narrow, raised one. Watch the speed rise and the pressure fall.' },
    { id: 'efflux', icon: '🚿', title: 'Torricelli’s tank', desc: 'A hole in the side of a tank: speed of efflux, time of fall and range of the jet. Find the hole that throws the water furthest.' },
    { id: 'stokes', icon: '🍯', title: 'Terminal velocity lab', desc: 'Drop a small sphere through water, glycerine or air. See the speed level off, and check when Stokes’ law can be trusted.' },
    { id: 'capil', icon: '🫧', title: 'Capillary rise and bubbles', desc: 'Rise or fall of a liquid in a narrow tube, and the excess pressure inside drops and bubbles of any size.' }
  ];
  var LIQ = { water: ['Water', 1000], sea: ['Sea water', 1030], oil: ['Olive oil', 920], hg: ['Mercury', 13600] };
  var OBJ = { cork: ['Cork', 240], wood: ['Wood', 600], ice: ['Ice', 917], al: ['Aluminium', 2700], fe: ['Iron', 7800] };
  var FLQ = { water: ['Water', 1000], sea: ['Sea water', 1030], gly: ['Glycerine', 1260], hg: ['Mercury', 13600] };
  var BALL = { steel: ['Steel ball', 7800], glass: ['Glass bead', 2500], drop: ['Water drop', 1000], bub: ['Air bubble', 1.2] };
  var MED = { water: ['Water', 1000, 1.0e-3], gly: ['Glycerine', 1260, 0.83], air: ['Air', 1.2, 1.8e-5] };
  var CAPL = { water: ['Water in clean glass', 0.0727, 1000, 0], wax: ['Water in a wax-coated tube', 0.0727, 1000, 107], hg: ['Mercury in glass', 0.4355, 13600, 140] };
  var BUBL = { soap: ['Soap bubble in air', 0.025, 4], drop: ['Water drop in air', 0.0727, 2], air: ['Air bubble in water', 0.0727, 2], hg: ['Mercury drop in air', 0.4355, 2] };
  var S = { pmode: 'depth', liq: 'water', ph: 10, f1: 100, d1: 2, d2: 20, x1: 10, omat: 'wood', fliq: 'water', fv: 2, a1: 20, a2: 5, v1: 1, fh: 0, p1: 200, eH: 2, eh: 50,
    sball: 'steel', smed: 'gly', sr: 1, cmode: 'cap', cliq: 'water', cr: 0.5, bliq: 'soap', br: 5 };
  var state = { tab: 'start', topic: 'pressure', sim: 'press' }, raf = 0, flowD = null;

  function pills(name, items, cur, cls) { return items.map(function (x) { return '<button type="button" class="oc-pill ' + (cls || '') + '" data-pill="' + name + '" data-v="' + x[0] + '" aria-pressed="' + (String(x[0]) === String(cur)) + '">' + x[1] + '</button>'; }).join(''); }
  function slider(k, label, min, max, step, unit) { return '<label class="oc-mono" style="font-size:12px;display:flex;gap:10px;align-items:center;margin:6px 0">' + label + '<input type="range" data-k="' + k + '" min="' + min + '" max="' + max + '" step="' + step + '" value="' + S[k] + '" style="flex:1;max-width:320px"><b data-show="' + k + '">' + S[k] + '</b>' + (unit || '') + '</label>'; }
  function canvas(id, h) { return '<canvas id="' + id + '" style="width:100%;height:' + h + 'px;background:#fff;border:1px solid var(--line);border-radius:14px;display:block;touch-action:none"></canvas>'; }
  function ctx2d(id) { var c = $('#' + id); if (!c) return null; var d = window.devicePixelRatio || 1, w = c.clientWidth, h = c.clientHeight; if (c.width !== Math.round(w * d)) { c.width = Math.round(w * d); c.height = Math.round(h * d); } var g = c.getContext('2d'); g.setTransform(d, 0, 0, d, 0, 0); g.clearRect(0, 0, w, h); return { g: g, w: w, h: h, c: c }; }
  function arrow(g, x1, y1, x2, y2, col, wd) { var a = Math.atan2(y2 - y1, x2 - x1), hl = Math.min(10, Math.hypot(x2 - x1, y2 - y1) * 0.4); g.strokeStyle = g.fillStyle = col; g.lineWidth = wd || 2; g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke(); g.beginPath(); g.moveTo(x2, y2); g.lineTo(x2 - hl * Math.cos(a - 0.4), y2 - hl * Math.sin(a - 0.4)); g.lineTo(x2 - hl * Math.cos(a + 0.4), y2 - hl * Math.sin(a + 0.4)); g.closePath(); g.fill(); }
  function rerender() { var b = $('#simbody'); if (b) { b.innerHTML = SIM[state.sim].html(); SIM[state.sim].update(); } }
  var SIM = {};

  /* 1 · pressure at a depth and the hydraulic lift */
  SIM.press = {
    html: function () {
      return '<div class="oc-ctl"><label>Show</label>' + pills('pmode', [['depth', 'Pressure at a depth'], ['lift', 'Hydraulic lift']], S.pmode, 'or') + '</div>' +
        (S.pmode === 'depth' ? '<div class="oc-ctl"><label>Liquid</label>' + pills('liq', Object.keys(LIQ).map(function (k) { return [k, LIQ[k][0]]; }), S.liq) + '</div>' + slider('ph', 'depth h (m)', 0, 50, 0.5)
          : slider('f1', 'effort F₁ (N)', 10, 500, 10) + slider('d1', 'small piston diameter (cm)', 1, 10, 0.5) + slider('d2', 'large piston diameter (cm)', 10, 100, 5) + slider('x1', 'push on small piston x₁ (cm)', 1, 50, 1)) +
        canvas('cv-p', 230) + '<div class="oc-out" id="o-p"></div>';
    },
    update: function () {
      var o = $('#o-p'), C = ctx2d('cv-p'); if (!o || !C) return; var g = C.g, W = C.w, H = C.h; g.font = '11px sans-serif'; g.textAlign = 'center';
      if (S.pmode === 'depth') {
        var rho = LIQ[S.liq][1], h = S.ph, pg = rho * G * h, P = PA + pg, Pmax = PA + rho * G * 50;
        var tx = 24, tw = Math.max(90, W * 0.3), ty = 30, th = H - 50, my = ty + h / 50 * th;
        g.fillStyle = S.liq === 'hg' ? '#c9ced8' : S.liq === 'oil' ? '#f1e2a6' : '#cfe6fb'; g.fillRect(tx, ty, tw, th); g.strokeStyle = '#14213d'; g.lineWidth = 2; g.beginPath(); g.moveTo(tx, ty - 12); g.lineTo(tx, ty + th); g.lineTo(tx + tw, ty + th); g.lineTo(tx + tw, ty - 12); g.stroke();
        g.fillStyle = '#5b6785'; g.fillText('air: Pₐ', tx + tw / 2, ty - 6); g.textAlign = 'left'; g.fillText('50 m', tx + tw + 4, ty + th); g.fillText('0', tx + tw + 4, ty + 4);
        var al = 8 + 26 * P / Pmax, cx = tx + tw / 2;
        arrow(g, cx, my - al - 5, cx, my - 5, '#e5484d', 2); arrow(g, cx, my + al + 5, cx, my + 5, '#e5484d', 2); arrow(g, cx - al - 5, my, cx - 5, my, '#e5484d', 2); arrow(g, cx + al + 5, my, cx + 5, my, '#e5484d', 2);
        g.fillStyle = '#14213d'; g.beginPath(); g.arc(cx, my, 3.5, 0, 7); g.fill(); g.setLineDash([4, 4]); g.strokeStyle = '#5b6785'; g.lineWidth = 1; g.beginPath(); g.moveTo(tx, my); g.lineTo(tx + tw, my); g.stroke(); g.setLineDash([]);
        var x0 = tx + tw + 70, y0 = H - 30, xw = W - x0 - 24, yh = H - 56;
        if (xw > 60) {
          g.strokeStyle = '#14213d'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(x0, 14); g.lineTo(x0, y0); g.lineTo(x0 + xw, y0); g.stroke(); g.fillStyle = '#5b6785'; g.textAlign = 'center'; g.fillText('depth h (0 to 50 m)', x0 + xw / 2, H - 8); g.save(); g.translate(x0 - 14, H / 2); g.rotate(-Math.PI / 2); g.fillText('absolute pressure P', 0, 0); g.restore();
          g.strokeStyle = '#2a6be0'; g.lineWidth = 2.5; g.beginPath(); g.moveTo(x0, y0 - PA / Pmax * yh); g.lineTo(x0 + xw, y0 - yh); g.stroke();
          g.setLineDash([4, 4]); g.strokeStyle = '#b7791f'; g.lineWidth = 1; g.beginPath(); g.moveTo(x0, y0 - PA / Pmax * yh); g.lineTo(x0 + xw, y0 - PA / Pmax * yh); g.stroke(); g.setLineDash([]); g.fillStyle = '#b7791f'; g.textAlign = 'right'; g.fillText('Pₐ', x0 + xw, y0 - PA / Pmax * yh - 4);
          g.fillStyle = '#e5484d'; g.beginPath(); g.arc(x0 + h / 50 * xw, y0 - P / Pmax * yh, 5.5, 0, 7); g.fill();
        }
        o.innerHTML = '<div class="oc-eq">Gauge pressure ρgh = ' + rho + ' × 9.8 × ' + h + ' = <b>' + sci(pg) + ' Pa</b> · absolute P = Pₐ + ρgh = <b>' + sci(P) + ' Pa</b> = ' + sci(P / PA) + ' atm</div>' +
          '<div class="oc-good">At this depth each square centimetre of any surface, facing any way, is pushed with ' + sci(P * 1e-4) + ' N. A barometer filled with ' + LIQ[S.liq][0].toLowerCase() + ' would stand Pₐ/ρg = <b>' + sci(PA / (rho * G)) + ' m</b> high.</div>' +
          '<p class="oc-why">The graph is a straight line that starts at Pₐ, not at zero: its slope is ρg, so a denser liquid gives a steeper line. The four arrows are equal because pressure at a point in a fluid at rest acts equally in all directions. The shape and width of the tank do not matter.</p>';
      } else {
        var A1 = Math.PI * Math.pow(S.d1 / 200, 2), A2 = Math.PI * Math.pow(S.d2 / 200, 2), Pp = S.f1 / A1, F2 = Pp * A2, x2 = S.x1 * A1 / A2, wk = S.f1 * S.x1 / 100;
        var w1 = 12 + S.d1 * 3, w2 = 40 + S.d2 * 1.1, xl = W * 0.22, xr = W * 0.68, yb = H - 26, yp1 = 96, yp2 = 96;
        g.fillStyle = '#f1e2a6'; g.fillRect(xl - w1 / 2, yp1, w1, yb - yp1); g.fillRect(xr - w2 / 2, yp2, w2, yb - yp2); g.fillRect(xl - w1 / 2, yb - 22, xr + w2 / 2 - xl + w1 / 2, 22);
        g.strokeStyle = '#14213d'; g.lineWidth = 2; g.beginPath(); g.moveTo(xl - w1 / 2, 50); g.lineTo(xl - w1 / 2, yb); g.lineTo(xr + w2 / 2, yb); g.lineTo(xr + w2 / 2, 50); g.moveTo(xl + w1 / 2, 50); g.lineTo(xl + w1 / 2, yb - 22); g.lineTo(xr - w2 / 2, yb - 22); g.lineTo(xr - w2 / 2, 50); g.stroke();
        g.fillStyle = '#5b6785'; g.fillRect(xl - w1 / 2 + 1, yp1 - 8, w1 - 2, 8); g.fillRect(xr - w2 / 2 + 1, yp2 - 8, w2 - 2, 8);
        arrow(g, xl, yp1 - 54, xl, yp1 - 12, '#e5484d', 3); arrow(g, xr, yp2 - 12, xr, yp2 - 64, '#1a8f5a', 4);
        g.fillStyle = '#c2410c'; g.textAlign = 'center'; g.fillText('F₁ = ' + S.f1 + ' N', xl, yp1 - 60); g.fillStyle = '#1a8f5a'; g.fillText('F₂ = ' + sci(F2) + ' N', xr, yp2 - 70); g.fillStyle = '#5b6785'; g.fillText('oil at pressure P = ' + sci(Pp) + ' Pa above atmospheric, the same everywhere at this level', (xl + xr) / 2, H - 6);
        o.innerHTML = '<div class="oc-eq">A₁ = ' + sci(A1) + ' m² · A₂ = ' + sci(A2) + ' m² · P = F₁/A₁ = ' + sci(Pp) + ' Pa · F₂ = P A₂ = F₁ (A₂/A₁) = <b>' + sci(F2) + ' N</b></div>' +
          '<div class="oc-good">Force multiplied ' + sci(A2 / A1) + ' times (the square of the diameter ratio ' + sci(S.d2 / S.d1) + '). That can hold up a load of <b>' + sci(F2 / G) + ' kg</b>.</div>' +
          '<p class="oc-why">The price is distance. Pushing the small piston ' + S.x1 + ' cm moves the large one only x₂ = x₁A₁/A₂ = <b>' + sci(x2) + ' cm</b>. Work in = F₁x₁ = ' + sci(wk) + ' J; work out = F₂x₂ = ' + sci(F2 * x2 / 100) + ' J: the same. A hydraulic machine multiplies force, not energy.</p><p class="oc-small">Ideal machine: pistons at the same level, no friction, incompressible oil.</p>';
      }
    }
  };

  /* 2 · float or sink */
  SIM.float = {
    html: function () { return '<div class="oc-ctl"><label>Block</label>' + pills('omat', Object.keys(OBJ).map(function (k) { return [k, OBJ[k][0]]; }), S.omat, 'or') + '</div><div class="oc-ctl"><label>Liquid</label>' + pills('fliq', Object.keys(FLQ).map(function (k) { return [k, FLQ[k][0]]; }), S.fliq) + '</div>' + slider('fv', 'volume of block (litres)', 0.5, 10, 0.5) + canvas('cv-fl', 220) + '<div class="oc-out" id="o-fl"></div>'; },
    update: function () {
      var o = $('#o-fl'), C = ctx2d('cv-fl'); if (!o || !C) return; var g = C.g, W = C.w, H = C.h, ro = OBJ[S.omat][1], rl = FLQ[S.fliq][1], V = S.fv * 1e-3, Wt = ro * V * G, FBmax = rl * V * G, fl = ro < rl, frac = fl ? ro / rl : 1, FB = fl ? Wt : FBmax;
      var ys = 84, yb = H - 16, s = 30 + S.fv * 4, cx = W / 2, top = fl ? ys - s * (1 - frac) : yb - s;
      g.fillStyle = S.fliq === 'hg' ? '#c9ced8' : S.fliq === 'gly' ? '#f1e2a6' : '#cfe6fb'; g.fillRect(20, ys, W - 40, yb - ys); g.strokeStyle = '#14213d'; g.lineWidth = 2; g.beginPath(); g.moveTo(20, ys - 30); g.lineTo(20, yb); g.lineTo(W - 20, yb); g.lineTo(W - 20, ys - 30); g.stroke();
      g.fillStyle = S.omat === 'ice' ? '#e8f4ff' : S.omat === 'fe' ? '#7b8494' : S.omat === 'al' ? '#b9c0cc' : '#c99a5b'; g.fillRect(cx - s / 2, top, s, s); g.strokeRect(cx - s / 2, top, s, s);
      var k = 70 / Math.max(Wt, FBmax);
      arrow(g, cx - 12, top + s / 2, cx - 12, top + s / 2 + Math.max(10, Wt * k), '#e5484d', 3); arrow(g, cx + 12, top + s / 2, cx + 12, top + s / 2 - Math.max(10, FB * k), '#2a6be0', 3);
      g.font = '11px sans-serif'; g.textAlign = 'right'; g.fillStyle = '#e5484d'; g.fillText('weight ' + sci(Wt) + ' N', cx - s / 2 - 8, top + s / 2 + 22); g.textAlign = 'left'; g.fillStyle = '#2a6be0'; g.fillText('upthrust ' + sci(FB) + ' N', cx + s / 2 + 8, top + s / 2 - 12);
      o.innerHTML = '<div class="oc-eq">Weight = ρ<sub>block</sub>Vg = ' + ro + ' × ' + sci(V) + ' × 9.8 = <b>' + sci(Wt) + ' N</b> · largest possible upthrust = ρ<sub>liquid</sub>Vg = ' + sci(FBmax) + ' N</div>' +
        (fl ? '<div class="oc-good"><b>It floats.</b> The upthrust grows only until it equals the weight (' + sci(Wt) + ' N). Fraction under the surface = ρ<sub>block</sub>/ρ<sub>liquid</sub> = ' + ro + '/' + rl + ' = <b>' + sci(frac * 100) + '%</b>; ' + sci((1 - frac) * 100) + '% shows above.</div>'
          : ro === rl ? '<div class="oc-good">Equal densities: the block stays wherever it is put, fully under the surface, with zero apparent weight.</div>'
            : '<div class="oc-alert"><b>It sinks.</b> Even fully under, the upthrust (' + sci(FBmax) + ' N) is less than the weight. Apparent weight in the liquid = W − F<sub>B</sub> = <b>' + sci(Wt - FBmax) + ' N</b>: the reading of a spring balance holding it, or the push of the floor of the tank.</div>') +
        '<p class="oc-why">A floating body displaces its own <b>weight</b> of liquid; a sunk body displaces its own <b>volume</b>. The volume slider changes both forces in step, so it never changes whether the block floats: only the two densities decide that. Try iron in mercury.</p>';
    }
  };

  /* 3 · continuity and Bernoulli (animated) */
  function drawFlow(move) {
    var C = ctx2d('cv-f'), D = flowD; if (!C || !D) return; var g = C.g, W = C.w, H = C.h, cy = H / 2 + 26, xa = W * 0.38, xb = W * 0.56;
    function half(x) { return x < xa ? D.r1 : x > xb ? D.r2 : D.r1 + (D.r2 - D.r1) * (x - xa) / (xb - xa); }
    function spd(x) { if (x < xa) return D.v1; if (x > xb) return D.v2; var s = (x - xa) / (xb - xa), A = D.a1 + (D.a2 - D.a1) * s; return D.v1 * D.a1 / A; }
    g.fillStyle = '#cfe6fb'; g.beginPath(); g.moveTo(0, cy - D.r1); g.lineTo(xa, cy - D.r1); g.lineTo(xb, cy - D.r2); g.lineTo(W, cy - D.r2); g.lineTo(W, cy + D.r2); g.lineTo(xb, cy + D.r2); g.lineTo(xa, cy + D.r1); g.lineTo(0, cy + D.r1); g.closePath(); g.fill();
    g.strokeStyle = '#14213d'; g.lineWidth = 2; g.beginPath(); g.moveTo(0, cy - D.r1); g.lineTo(xa, cy - D.r1); g.lineTo(xb, cy - D.r2); g.lineTo(W, cy - D.r2); g.moveTo(0, cy + D.r1); g.lineTo(xa, cy + D.r1); g.lineTo(xb, cy + D.r2); g.lineTo(W, cy + D.r2); g.stroke();
    [[W * 0.18, D.P1, D.r1, 'P₁'], [W * 0.78, D.P2, D.r2, 'P₂']].forEach(function (t) {
      var topy = 14, base = cy - t[2], av = base - topy, hp = Math.max(0, Math.min(1, t[1] / 4.2e5)) * av;
      g.fillStyle = '#9cc8f2'; g.fillRect(t[0] - 5, base - hp, 10, hp); g.strokeStyle = '#14213d'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(t[0] - 5, base); g.lineTo(t[0] - 5, topy); g.moveTo(t[0] + 5, base); g.lineTo(t[0] + 5, topy); g.stroke();
      g.fillStyle = '#14213d'; g.font = '11px sans-serif'; g.textAlign = 'left'; g.fillText(t[3] + ' = ' + sci(t[1] / 1000) + ' kPa', t[0] + 10, Math.max(22, base - hp + 4));
    });
    var sc = Math.min(1.5, 14 / Math.max(D.v1, D.v2));
    D.dots.forEach(function (d) { if (move) { d.x += spd(d.x * W) * sc / W; if (d.x > 1) { d.x = 0; d.f = Math.random() * 1.7 - 0.85; } } var X = d.x * W; g.fillStyle = '#2a6be0'; g.beginPath(); g.arc(X, cy + d.f * half(X), 2.6, 0, 7); g.fill(); });
    g.fillStyle = '#5b6785'; g.font = '11px sans-serif'; g.textAlign = 'center'; g.fillText('v₁ = ' + sci(D.v1) + ' m/s', W * 0.18, H - 6); g.fillText('v₂ = ' + sci(D.v2) + ' m/s' + (D.h ? ' (this part is ' + D.h + ' m higher)' : ''), W * 0.78, H - 6);
  }
  function loop() {
    var c = $('#cv-f'); if (!c || state.sim !== 'flow' || state.tab !== 'sims' || !flowD) { raf = 0; return; }
    drawFlow(true);
    raf = requestAnimationFrame(loop);
  }
  SIM.flow = {
    html: function () { return slider('a1', 'wide pipe area A₁ (cm²)', 10, 50, 5) + slider('a2', 'narrow pipe area A₂ (cm²)', 2, 50, 1) + slider('v1', 'speed in wide pipe v₁ (m/s)', 0.5, 5, 0.5) + slider('fh', 'second pipe is higher by h (m)', 0, 3, 0.5) + slider('p1', 'pressure in wide pipe P₁ (kPa)', 100, 400, 10) + canvas('cv-f', 230) + '<div class="oc-out" id="o-f"></div>'; },
    update: function () {
      var o = $('#o-f'); if (!o) return; var rho = 1000, v1 = S.v1, v2 = S.a1 * v1 / S.a2, P1 = S.p1 * 1e3, dk = 0.5 * rho * (v2 * v2 - v1 * v1), dg = rho * G * S.fh, P2 = P1 - dk - dg, Q = S.a1 * 1e-4 * v1;
      var dots = (flowD && flowD.dots) || []; if (!dots.length) for (var i = 0; i < 70; i++) dots.push({ x: Math.random(), f: Math.random() * 1.7 - 0.85 });
      flowD = { a1: S.a1, a2: S.a2, v1: v1, v2: v2, P1: P1, P2: P2, h: S.fh, r1: 8 + 34 * Math.sqrt(S.a1 / 50), r2: 8 + 34 * Math.sqrt(S.a2 / 50), dots: dots };
      drawFlow(false);
      o.innerHTML = '<div class="oc-eq">Continuity: v₂ = A₁v₁/A₂ = ' + S.a1 + ' × ' + v1 + ' / ' + S.a2 + ' = <b>' + sci(v2) + ' m/s</b> · flow rate Q = A₁v₁ = ' + sci(Q) + ' m³/s = ' + sci(Q * 1000) + ' litres per second</div>' +
        '<div class="oc-eq" style="margin-top:6px">Bernoulli: P₂ = P₁ − ½ρ(v₂² − v₁²) − ρgh = ' + sci(P1 / 1000) + ' − ' + sci(dk / 1000) + ' − ' + sci(dg / 1000) + ' = <b>' + sci(P2 / 1000) + ' kPa</b></div>' +
        (P2 <= 0 ? '<div class="oc-alert">The pressure would fall below zero, which cannot happen. Long before that, the water would boil into vapour bubbles (cavitation) and the flow would stop being steady. Lower the speed, raise P₁ or widen the narrow pipe.</div>'
          : S.a2 > S.a1 ? '<div class="oc-good">The second pipe is wider here, so the water slows down and the pressure ' + (P2 > P1 ? 'rises' : 'still falls because of the climb') + '. Fast flow, low pressure; slow flow, high pressure.</div>'
            : '<div class="oc-good">Energy per cubic metre is shared three ways: pressure, ½ρv² and ρgh. The water gained ' + sci(dk / 1000) + ' kJ/m³ of kinetic energy' + (S.fh ? ' and ' + sci(dg / 1000) + ' kJ/m³ of potential energy' : '') + ', so its pressure fell by the same amount.</div>') +
        '<p class="oc-small">Water (ρ = 1000 kg/m³), treated as non-viscous and incompressible in steady flow. The two upright tubes show the pressure in each section. Pipe heights are not drawn to scale.</p>';
      if (!raf) loop();
    }
  };

  /* 4 · Torricelli’s tank */
  SIM.efflux = {
    html: function () { return slider('eH', 'water height in tank H (m)', 0.5, 5, 0.5) + slider('eh', 'hole depth below the surface (% of H)', 5, 95, 5) + canvas('cv-e', 250) + '<div class="oc-out" id="o-e"></div>'; },
    update: function () {
      var o = $('#o-e'), C = ctx2d('cv-e'); if (!o || !C) return; var g = C.g, W = C.w, Hc = C.h, Ht = S.eH, h = Ht * S.eh / 100, y = Ht - h, v = Math.sqrt(2 * G * h), t = Math.sqrt(2 * y / G), R = v * t;
      var sc = Math.min((Hc - 46) / 5, (W - 130) / 5.2), y0 = Hc - 22, tx = 20, tw = 80, xh = tx + tw;
      g.fillStyle = '#e9e2d0'; g.fillRect(0, y0, W, 3); g.fillStyle = '#cfe6fb'; g.fillRect(tx, y0 - Ht * sc, tw, Ht * sc); g.strokeStyle = '#14213d'; g.lineWidth = 2; g.beginPath(); g.moveTo(tx, y0 - Ht * sc - 12); g.lineTo(tx, y0); g.lineTo(xh, y0); g.lineTo(xh, y0 - Ht * sc - 12); g.stroke();
      function jet(dep, col, wd, dash) { var vv = Math.sqrt(2 * G * dep), yy = Ht - dep, tt = Math.sqrt(2 * yy / G); g.strokeStyle = col; g.lineWidth = wd; if (dash) g.setLineDash([5, 4]); g.beginPath(); for (var k = 0; k <= 40; k++) { var q = tt * k / 40, X = xh + vv * q * sc, Y = y0 - (yy - 0.5 * G * q * q) * sc; if (k) g.lineTo(X, Y); else g.moveTo(X, Y); } g.stroke(); g.setLineDash([]); }
      if (S.eh !== 50) jet(Ht - h, '#b7c7dc', 2, true);
      jet(h, '#2a6be0', 3, false);
      g.fillStyle = '#e5484d'; g.beginPath(); g.arc(xh, y0 - y * sc, 4, 0, 7); g.fill(); g.beginPath(); g.arc(xh + R * sc, y0, 4, 0, 7); g.fill();
      g.fillStyle = '#5b6785'; g.font = '11px sans-serif'; g.textAlign = 'center'; g.fillText('H = ' + Ht + ' m', tx + tw / 2, y0 - Ht * sc - 16 < 12 ? 12 : y0 - Ht * sc - 16); g.fillText('R = ' + sci(R) + ' m', xh + R * sc / 2, y0 + 16); g.textAlign = 'left'; g.fillText('h = ' + sci(h) + ' m down', xh + 8, y0 - y * sc - 8);
      o.innerHTML = '<div class="oc-eq">Speed of efflux v = √(2gh) = √(2 × 9.8 × ' + sci(h) + ') = <b>' + sci(v) + ' m/s</b> · the hole is ' + sci(y) + ' m above the ground, so time of fall t = √(2(H − h)/g) = ' + sci(t) + ' s</div>' +
        '<div class="oc-eq" style="margin-top:6px">Range R = v t = 2√(h(H − h)) = <b>' + sci(R) + ' m</b> · the largest possible range is H = ' + Ht + ' m, with the hole at half the height</div>' +
        (S.eh === 50 ? '<div class="oc-good">The hole is at half the height: this is the longest jet the tank can throw, R = H.</div>' : '<div class="oc-good">The dashed jet comes from a hole at depth H − h = ' + sci(Ht - h) + ' m. It lands at the same point: holes at depths h and H − h always have equal range.</div>') +
        '<p class="oc-why">The water leaves with the speed a stone would gain falling freely from the surface to the hole. The density of the liquid does not matter. A lower hole gives a faster jet but less time to fall; the product is greatest in the middle.</p><p class="oc-small">Wide open tank resting on the ground, small hole, no viscosity. The level is taken as steady.</p>';
    }
  };

  /* 5 · terminal velocity */
  SIM.stokes = {
    html: function () { return '<div class="oc-ctl"><label>Sphere</label>' + pills('sball', Object.keys(BALL).map(function (k) { return [k, BALL[k][0]]; }), S.sball, 'or') + '</div><div class="oc-ctl"><label>Fluid</label>' + pills('smed', Object.keys(MED).map(function (k) { return [k, MED[k][0]]; }), S.smed) + '</div>' + slider('sr', 'radius a (mm)', 0.01, 2, 0.01) + canvas('cv-s', 210) + '<div class="oc-out" id="o-s"></div>'; },
    update: function () {
      var o = $('#o-s'), C = ctx2d('cv-s'); if (!o || !C) return; var g = C.g, W = C.w, H = C.h, rho = BALL[S.sball][1], sg = MED[S.smed][1], eta = MED[S.smed][2], a = S.sr * 1e-3;
      var vt = 2 * a * a * (rho - sg) * G / (9 * eta), Re = sg * Math.abs(vt) * 2 * a / eta, tau = 2 * a * a * rho / (9 * eta), vol = 4 / 3 * Math.PI * a * a * a, Wt = vol * rho * G, B = vol * sg * G, drag = 6 * Math.PI * eta * a * Math.abs(vt);
      var x0 = 54, y0 = H - 30, xw = W - 84, yh = H - 54;
      g.strokeStyle = '#14213d'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(x0, 14); g.lineTo(x0, y0); g.lineTo(x0 + xw, y0); g.stroke(); g.fillStyle = '#5b6785'; g.font = '11px sans-serif'; g.textAlign = 'center'; g.fillText('time (0 to 5τ, τ = ' + sci(tau) + ' s)', x0 + xw / 2, H - 8); g.save(); g.translate(14, H / 2); g.rotate(-Math.PI / 2); g.fillText('speed', 0, 0); g.restore();
      g.setLineDash([5, 4]); g.strokeStyle = '#ff6b0a'; g.beginPath(); g.moveTo(x0, y0 - yh * 0.9); g.lineTo(x0 + xw, y0 - yh * 0.9); g.stroke(); g.setLineDash([]); g.fillStyle = '#c2410c'; g.textAlign = 'right'; g.fillText('terminal velocity', x0 + xw, y0 - yh * 0.9 - 5);
      if (vt !== 0) { g.strokeStyle = '#2a6be0'; g.lineWidth = 2.5; g.beginPath(); for (var k = 0; k <= 100; k++) { var q = 5 * k / 100, X = x0 + q / 5 * xw, Y = y0 - (1 - Math.exp(-q)) * yh * 0.9; if (k) g.lineTo(X, Y); else g.moveTo(X, Y); } g.stroke(); g.fillStyle = '#5b6785'; g.textAlign = 'left'; g.fillText('63% after τ, 95% after 3τ', x0 + xw * 0.22, y0 - yh * 0.5); }
      var up = vt < 0;
      o.innerHTML = vt === 0 ? '<div class="oc-good">The sphere and the fluid have the same density, so weight and upthrust cancel: there is no net force and no terminal velocity. Pick a different pair.</div>' :
        '<div class="oc-eq">v<sub>t</sub> = 2a²(ρ − σ)g/(9η) = 2 × (' + sci(a) + ')² × (' + rho + ' − ' + sg + ') × 9.8 / (9 × ' + sci(eta) + ') = <b>' + sci(Math.abs(vt)) + ' m/s ' + (up ? 'upward' : 'downward') + '</b></div>' +
        '<div class="oc-eq" style="margin-top:6px">Force check at terminal speed: weight ' + sci(Wt) + ' N · upthrust ' + sci(B) + ' N · Stokes drag 6πηav = ' + sci(drag) + ' N = ' + (up ? 'upthrust − weight' : 'weight − upthrust') + '</div>' +
        (Re > 1 ? '<div class="oc-alert">Reynolds number ρvd/η ≈ ' + sci(Re) + ', far too large for Stokes’ law. The flow round the sphere is not streamline, the real drag is much bigger, and the real terminal speed is well below this value. Stokes’ law suits small spheres moving slowly: make the radius smaller or the fluid more viscous.</div>'
          : '<div class="oc-good">Reynolds number ρvd/η ≈ ' + sci(Re) + ': the flow round the sphere is streamline, so Stokes’ law can be trusted here.' + (up ? ' The sphere is lighter than the fluid, so it rises at a steady speed.' : '') + '</div>') +
        '<p class="oc-why">Terminal velocity goes as a²: double the radius and the speed is four times as large. The curve shows v = v<sub>t</sub>(1 − e<sup>−t/τ</sup>) with τ = 2a²ρ/(9η): the drag grows with speed until the net force is zero.</p><p class="oc-small">Teaching values at about 20 °C: water η = 1.0 × 10⁻³ Pa s, glycerine 0.83 Pa s, air 1.8 × 10⁻⁵ Pa s.</p>';
    }
  };

  /* 6 · capillary rise, drops and bubbles */
  SIM.capil = {
    html: function () {
      return '<div class="oc-ctl"><label>Show</label>' + pills('cmode', [['cap', 'Capillary tube'], ['bub', 'Drops and bubbles']], S.cmode, 'or') + '</div>' +
        (S.cmode === 'cap' ? '<div class="oc-ctl"><label>Liquid and tube</label>' + pills('cliq', Object.keys(CAPL).map(function (k) { return [k, CAPL[k][0]]; }), S.cliq) + '</div>' + slider('cr', 'tube radius a (mm)', 0.1, 3, 0.1)
          : '<div class="oc-ctl"><label>Surface</label>' + pills('bliq', Object.keys(BUBL).map(function (k) { return [k, BUBL[k][0]]; }), S.bliq) + '</div>' + slider('br', 'radius r (mm)', 0.1, 20, 0.1)) +
        canvas('cv-c', 230) + '<div class="oc-out" id="o-c"></div>';
    },
    update: function () {
      var o = $('#o-c'), C = ctx2d('cv-c'); if (!o || !C) return; var g = C.g, W = C.w, H = C.h; g.font = '11px sans-serif'; g.textAlign = 'center';
      if (S.cmode === 'cap') {
        var L = CAPL[S.cliq], Sg = L[1], rho = L[2], th = L[3] * Math.PI / 180, a = S.cr * 1e-3, h = 2 * Sg * Math.cos(th) / (rho * G * a), hc = h * 100;
        var ys = H * 0.56, sc = (ys - 18) / 15.5, cx = W / 2, tw = 5 + S.cr * 7, top = ys - Math.max(-((H - ys - 52) / sc), Math.min(15.5, hc)) * sc, col = S.cliq === 'hg' ? '#c9ced8' : '#cfe6fb';
        g.fillStyle = col; g.fillRect(20, ys, W - 40, H - ys - 8); g.strokeStyle = '#14213d'; g.lineWidth = 2; g.beginPath(); g.moveTo(20, ys - 20); g.lineTo(20, H - 8); g.lineTo(W - 20, H - 8); g.lineTo(W - 20, ys - 20); g.stroke();
        g.fillStyle = '#fff'; g.fillRect(cx - tw, ys, 2 * tw, H - 38 - ys); g.fillStyle = col; g.fillRect(cx - tw, top, 2 * tw, H - 38 - top);
        var dip = Math.cos(th) * Math.min(tw, 9); g.fillStyle = dip >= 0 ? '#fff' : col; g.beginPath(); g.moveTo(cx - tw, top - (dip >= 0 ? 1 : 0)); g.quadraticCurveTo(cx, top + 2 * dip, cx + tw, top - (dip >= 0 ? 1 : 0)); g.closePath(); g.fill();
        g.strokeStyle = '#14213d'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(cx - tw, 8); g.lineTo(cx - tw, H - 38); g.moveTo(cx + tw, 8); g.lineTo(cx + tw, H - 38); g.stroke();
        arrow(g, cx + tw + 16, ys, cx + tw + 16, top, '#e5484d', 2); g.fillStyle = '#c2410c'; g.textAlign = 'left'; g.fillText('h = ' + sci(hc) + ' cm', cx + tw + 24, (ys + top) / 2 + 4); g.fillStyle = '#5b6785'; g.fillText('free surface', 28, ys - 6);
        o.innerHTML = '<div class="oc-eq">h = 2S cos θ/(ρga) = 2 × ' + Sg + ' × cos ' + L[3] + '° / (' + rho + ' × 9.8 × ' + sci(a) + ') = <b>' + sci(hc) + ' cm</b>' + (h < 0 ? ' (a depression)' : '') + '</div>' +
          '<div class="oc-eq" style="margin-top:6px">Meniscus radius r = a/cos θ = ' + (Math.abs(Math.cos(th)) < 1e-9 ? '∞' : sci(Math.abs(a / Math.cos(th)) * 1000) + ' mm') + ' · pressure step across it 2S cos θ/a = ' + sci(Math.abs(2 * Sg * Math.cos(th) / a)) + ' Pa = ρg|h| = ' + sci(rho * G * Math.abs(h)) + ' Pa</div>' +
          (h >= 0 ? '<div class="oc-good">θ is acute, so the liquid wets the tube, the meniscus is concave and the pressure just under it is below atmospheric. The liquid rises until the column’s ρgh makes up the difference.</div>' : '<div class="oc-alert">θ is obtuse, so the liquid does not wet the tube, the meniscus is convex and the pressure just under it is above atmospheric. The liquid is pushed down below the free surface.</div>') +
          '<p class="oc-why">h × a is constant: halve the radius and the height doubles. If the tube is shorter than h the liquid does not spill; it stops at the top with a flatter meniscus.' + (Math.abs(hc) > 15.5 ? ' The column is taller than the picture can show.' : '') + '</p>';
      } else {
        var Bq = BUBL[S.bliq], Sb = Bq[1], n = Bq[2], r = S.br * 1e-3, dP = n * Sb / r, area = 4 * Math.PI * r * r * (n === 4 ? 2 : 1), R = Math.min(H / 2 - 30, 14 + S.br * 4), bx = W * 0.3, by = H / 2;
        g.fillStyle = S.bliq === 'air' ? '#cfe6fb' : '#fff'; g.fillRect(0, 0, W, H); g.fillStyle = S.bliq === 'air' ? '#fff' : S.bliq === 'hg' ? '#c9ced8' : S.bliq === 'soap' ? '#f6fbff' : '#cfe6fb'; g.beginPath(); g.arc(bx, by, R, 0, 7); g.fill(); g.strokeStyle = '#2a6be0'; g.lineWidth = n === 4 ? 4 : 2; g.stroke();
        for (var k = 0; k < 8; k++) { var an = k * Math.PI / 4; arrow(g, bx + (R + 22) * Math.cos(an), by + (R + 22) * Math.sin(an), bx + (R + 5) * Math.cos(an), by + (R + 5) * Math.sin(an), '#e5484d', 1.5); }
        g.fillStyle = '#14213d'; g.textAlign = 'center'; g.fillText('Pₒ + ' + sci(dP) + ' Pa', bx, by + 4);
        var x0 = W * 0.58, y0 = H - 30, xw = W - x0 - 20, yh = H - 54;
        if (xw > 60) {
          g.strokeStyle = '#14213d'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(x0, 14); g.lineTo(x0, y0); g.lineTo(x0 + xw, y0); g.stroke(); g.fillStyle = '#5b6785'; g.fillText('radius r (0.1 to 20 mm, log scale)', x0 + xw / 2, H - 8); g.save(); g.translate(x0 - 12, H / 2); g.rotate(-Math.PI / 2); g.fillText('excess pressure (log)', 0, 0); g.restore();
          g.strokeStyle = '#2a6be0'; g.lineWidth = 2.5; g.beginPath(); g.moveTo(x0, y0 - yh * 0.95); g.lineTo(x0 + xw, y0 - yh * 0.95 + yh * 0.9); g.stroke();
          var lx = Math.log10(S.br / 0.1) / Math.log10(200); g.fillStyle = '#e5484d'; g.beginPath(); g.arc(x0 + lx * xw, y0 - yh * 0.95 + lx * yh * 0.9, 5.5, 0, 7); g.fill();
        }
        o.innerHTML = '<div class="oc-eq">' + (n === 4 ? 'Two surfaces: P<sub>i</sub> − P<sub>o</sub> = 4S/r = 4 × ' : 'One surface: P<sub>i</sub> − P<sub>o</sub> = 2S/r = 2 × ') + Sb + ' / ' + sci(r) + ' = <b>' + sci(dP) + ' Pa</b> (' + sci(dP / PA * 100) + '% of an atmosphere)</div>' +
          '<div class="oc-eq" style="margin-top:6px">Surface area ' + (n === 4 ? '2 × 4πr²' : '4πr²') + ' = ' + sci(area) + ' m² · surface energy S × area = ' + sci(Sb * area) + ' J</div>' +
          '<div class="oc-good">Halve the radius and the excess pressure doubles. A bubble of half this size would hold ' + sci(2 * dP) + ' Pa. Join two bubbles with a tube and the smaller one, at higher pressure, empties into the larger.</div>' +
          '<p class="oc-why">' + (S.bliq === 'air' ? 'An air bubble inside water has one surface. At a depth h its inside pressure is Pₐ + ρgh + 2S/r.' : S.bliq === 'soap' ? 'A soap bubble is a thin film with an inner and an outer surface, so the factor is 4, not 2.' : 'A drop has a single surface, so the factor is 2.') + ' On the log–log graph the line falls at 45°: excess pressure is proportional to 1/r.</p><p class="oc-small">Surface tension at about 20 °C: water 0.0727 N/m, mercury 0.4355 N/m, soap solution 0.025 N/m.</p>';
      }
    }
  };

  /* ------------------------------------------------------------------ exam weight and other tabs */
  var ANA = (function () { try { return JSON.parse($('#oc-ana').textContent); } catch (e) { return null; } })();
  var CH = 9, MAIN = (ANA && ANA.main) || 'Mechanical Properties of Fluids';
  var CONSTS = [['g', '9.8 m s⁻²'], ['1 atm', '1.013 × 10⁵ Pa = 76 cm of Hg'], ['ρ (water)', '1000 kg m⁻³'], ['ρ (mercury)', '13 600 kg m⁻³'], ['η (water, 20 °C)', '1.0 × 10⁻³ Pa s'], ['η (glycerine, 20 °C)', '0.83 Pa s'], ['S (water, 20 °C)', '0.0727 N m⁻¹'], ['S (mercury, 20 °C)', '0.4355 N m⁻¹']];

  function renderStart() {
    var ce = ANA && ANA.jee && ANA.jee[MAIN];
    $('#kpis').innerHTML = [[T.length, 'topics'], [T.reduce(function (a, t) { return a + t.f.length; }, 0), 'formulas'], [SIMS.length, 'simulations'], [ce ? ce.n : '–', 'JEE 2026 questions']].map(function (k) { return '<div class="oc-kpi"><b>' + k[0] + '</b><span>' + k[1] + '</span></div>'; }).join('');
    $('#p-start').innerHTML = '<h2 class="oc-sec">How to study this chapter</h2><p class="oc-lead">Liquids and gases flow, so they are called fluids. This chapter has two halves: fluids at rest (pressure, Pascal’s law) and fluids in motion (continuity, Bernoulli, viscosity), followed by surface tension. Almost every question comes down to one of a handful of formulas, used with the right height, radius or area.</p>' +
      '<ol class="oc-steps"><li><b>Pressure and depth.</b> Learn P = Pₐ + ρgh and the difference between gauge and absolute pressure. Use the pressure lab, then explain a barometer in your own words.</li>' +
      '<li><b>Pascal’s law and hydraulic machines.</b> Same pressure, bigger area, bigger force. Check in the lift that work in equals work out.</li>' +
      '<li><b>Continuity and Bernoulli.</b> First A₁v₁ = A₂v₂ for the speed, then Bernoulli’s equation for the pressure. Derive Bernoulli’s equation and Torricelli’s law by hand.</li>' +
      '<li><b>Viscosity and terminal velocity.</b> Draw the three forces on a falling sphere, set the net force to zero and get v<sub>t</sub>. Test it in the terminal velocity lab.</li>' +
      '<li><b>Surface tension.</b> Surface energy, angle of contact, then the two results asked most: excess pressure (2S/r or 4S/r) and capillary rise.</li>' +
      '<li><b>Buoyancy (for JEE).</b> Revise Archimedes’ principle from Class 9 with the float or sink simulation.</li></ol>' +
      '<h3 class="oc-sub">Six formulas to know cold</h3><div class="oc-grid oc-g3">' + [['P = Pₐ + ρgh', 'pressure at a depth'], ['A₁v₁ = A₂v₂', 'equation of continuity'], ['P + ½ρv² + ρgh = constant', 'Bernoulli’s equation'], ['v<sub>t</sub> = 2a²(ρ − σ)g / 9η', 'terminal velocity'], ['ΔP = 2S/r (drop), 4S/r (bubble)', 'excess pressure'], ['h = 2S cos θ / ρga', 'capillary rise']].map(function (x) { return '<div class="oc-card"><div class="oc-big" style="font-size:20px">' + x[0] + '</div><p>' + esc(x[1]) + '</p></div>'; }).join('') + '</div>' +
      '<div class="oc-two" style="margin-top:16px"><div class="oc-card"><span class="oc-chip ok">Class 11 exam</span><h3 style="margin-top:8px">Derive, explain, then calculate</h3><p>School papers favour the derivations (pressure at a depth, Bernoulli’s equation, terminal velocity, excess pressure, capillary rise), everyday explanations (why a wing lifts, why mercury dips in a tube) and one-step numericals.</p></div>' +
      '<div class="oc-card"><span class="oc-chip vio">JEE Main</span><h3 style="margin-top:8px">Pick the right two points</h3><p>Most problems are solved by writing the pressure at two well-chosen points: the same level in a U-tube, the surface and the hole in a tank, the two sides of a meniscus. Ratios (v<sub>t</sub> ∝ a², h ∝ 1/a) save time.</p></div></div>';
  }

  function renderTopics() {
    var t = T.filter(function (x) { return x.id === state.topic; })[0], sim = SIMS.filter(function (s) { return s.id === t.sim; })[0];
    $('#p-topics').innerHTML = '<div class="oc-chbar">' + T.map(function (x, i) { return '<button type="button" class="oc-chbtn" data-topic="' + x.id + '" aria-pressed="' + (x.id === state.topic) + '">' + x.icon + ' ' + (i + 1) + '. ' + esc(x.name) + '</button>'; }).join('') + '</div>' +
      '<div class="oc-card"><span class="oc-chip">Topic ' + (T.indexOf(t) + 1) + ' of ' + T.length + '</span><h2 class="oc-sec" style="margin-top:8px">' + t.icon + ' ' + esc(t.name) + '</h2><p style="margin:6px 0 0;max-width:820px">' + esc(t.idea) + '</p>' + (sim ? '<button type="button" class="oc-btn or" style="margin-top:12px" data-opensim="' + sim.id + '">🧪 Open the ' + esc(sim.title) + '</button>' : '') + '</div>' +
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
      '<h3 class="oc-sub">Typical values and units</h3><div class="oc-grid oc-g4">' + CONSTS.map(function (c) { return '<div class="oc-card"><b class="oc-mono">' + c[0] + '</b><p>' + c[1] + '</p></div>'; }).join('') + '</div><div class="oc-btns" style="margin-top:14px"><button type="button" class="oc-btn ghost" onclick="window.print()">🖨️ Print this sheet</button></div>';
  }

  function renderSims() {
    var cur = SIMS.filter(function (s) { return s.id === state.sim; })[0];
    $('#p-sims').innerHTML = '<h2 class="oc-sec">Simulations</h2><p class="oc-lead">Predict first, then move the slider. Each simulation covers an idea that Class 11 papers and JEE Main keep testing.</p><div class="oc-grid oc-g3 oc-simgrid">' +
      SIMS.map(function (s) { return '<button type="button" class="oc-card" data-sim="' + s.id + '" style="text-align:left;font-family:inherit;' + (s.id === state.sim ? 'border:2px solid var(--or);' : '') + '"><h3>' + s.icon + ' ' + esc(s.title) + '</h3><p>' + esc(s.desc) + '</p></button>'; }).join('') + '</div>' +
      '<div class="oc-sim" id="simbox" style="margin-top:16px"><div class="oc-simhead"><div><h3 style="font-size:22px">' + cur.icon + ' ' + esc(cur.title) + '</h3><p class="oc-small" style="margin:4px 0 0">' + esc(cur.desc) + '</p></div></div><div id="simbody">' + SIM[cur.id].html() + '</div></div>';
    requestAnimationFrame(function () { SIM[cur.id].update(); });
  }

  function renderPapers() {
    if (!ANA) { $('#p-papers').innerHTML = '<h2 class="oc-sec">Exam weight</h2><p class="oc-lead">Exam-weight data is not available right now. The topics, formula sheet and simulations do not need it.</p>'; return; }
    var ce = ANA.jee && ANA.jee[MAIN], L = ANA.links || {}, names = ANA.shift_names || [];
    var html = '<h2 class="oc-sec">Exam weight: how much Chapter ' + CH + ' counts</h2><p class="oc-lead">Class 11 has no board paper, so there are no past papers to show here. Instead: the marks the CBSE Class 11 curriculum gives to this part of the syllabus, and how many questions the chapter drew in JEE Main 2026.</p><div class="oc-grid oc-g3">' +
      '<div class="oc-card"><span class="oc-chip ok">CBSE Class 11 curriculum</span><div class="oc-big" style="margin-top:8px">' + (ANA.unit == null ? '–' : esc(ANA.unit)) + '</div><p>marks for ' + esc(ANA.unit_label || 'the unit this chapter belongs to') + ' together in the Class 11 theory paper. CBSE gives one figure for the group, and each school sets its own Class 11 paper, so the share of this chapter can differ from school to school.</p></div>' +
      (ce ? '<div class="oc-card"><span class="oc-chip vio">JEE Main 2026</span><div class="oc-big" style="margin-top:8px">' + ce.n + '</div><p>' + esc(MAIN) + ' questions of ' + esc(ANA.phys) + ' physics questions counted, in ' + ce.shifts + ' of ' + esc(ANA.shifts) + ' shifts' + (ce.tier ? ' (' + esc(ce.tier) + ')' : '') + '</p></div>' +
        '<div class="oc-card"><span class="oc-chip vio">Difficulty</span><div class="oc-big" style="margin-top:8px">' + ce.e + '/' + ce.m + '/' + ce.h + '</div><p>easy / medium / hard among those JEE Main 2026 questions</p></div>'
        : '<div class="oc-card"><span class="oc-chip vio">JEE Main 2026</span><div class="oc-big" style="margin-top:8px">–</div><p>No JEE Main 2026 count is available for this chapter right now.</p></div>') + '</div>';
    if (ce) {
      var pp = ce.pp || [], mx = Math.max.apply(null, pp.concat([1])) || 1;
      html += '<h3 class="oc-sub">📊 JEE Main 2026: ' + esc(MAIN) + ' across the shifts</h3><div style="display:flex;gap:4px;align-items:flex-end;height:90px;padding:8px;background:#fff;border:1px solid var(--line);border-radius:14px">' + pp.map(function (n, i) { return '<div title="' + esc(names[i] || '') + ': ' + n + '" style="flex:1;background:' + (n ? 'var(--or)' : '#eee8da') + ';height:' + Math.max(4, n / mx * 70) + 'px;border-radius:4px 4px 0 0"></div>'; }).join('') + '</div>' +
        '<p class="oc-small" style="margin-top:6px">Questions per shift. January ' + ce.jan + ', April ' + ce.apr + '.</p>' +
        ((ce.topics || []).length ? '<h3 class="oc-sub">🎯 What JEE Main 2026 asked from this chapter</h3><div style="margin-top:6px">' + ce.topics.map(function (t) { return '<span class="oc-tag">' + esc(t) + '</span>'; }).join('') + '</div>' : '');
    }
    html += '<h3 class="oc-sub">📝 What each exam looks for, topic by topic</h3><div class="oc-scroll"><table class="oc-tbl"><tr><th>Topic</th><th>Class 11 school exam</th><th>JEE Main</th></tr>' +
      T.map(function (t) { return '<tr><td><button type="button" class="oc-btn ghost" style="padding:4px 10px;font-size:13px;text-align:left" data-topic="' + t.id + '">' + t.icon + ' ' + esc(t.name) + '</button></td><td>' + esc(t.board) + '</td><td>' + esc(t.jee) + '</td></tr>'; }).join('') + '</table></div>' +
      '<p class="oc-small" style="margin-top:6px">The school-exam column describes the kind of question the NCERT chapter and the CBSE Class 11 syllabus lead to. It is a guide, not a count of past questions: ask your teacher for your school’s own pattern.</p>';
    html += '<h3 class="oc-sub">🏋️ Practise it</h3><div class="oc-grid oc-g3">' +
      '<a class="oc-card oc-tool" href="' + (L.mock || '#') + '"><span class="oc-ico or">🧠</span><h3>EduPulse-JEE Mock Test Centre</h3><p>Full JEE Main papers and mocks with a confidence check. Your report shows each physics chapter separately.</p><span class="oc-go">Open mock tests →</span></a>' +
      '<a class="oc-card oc-tool" href="' + (L.reinforce || '#') + '"><span class="oc-ico">🔁</span><h3>EduPulse Reinforcement</h3><p>Short daily sets from your mentor with a confidence check. Ask your mentor for a set on this chapter.</p><span class="oc-go">Open my reinforcement →</span></a>' +
      '<a class="oc-card oc-tool" href="' + (L.map || '#') + '"><span class="oc-ico">∑</span><h3>JEE Main syllabus map</h3><p>Every chapter ranked by its 2026 questions, with key formulas.</p><span class="oc-go">Open →</span></a>' +
      '<a class="oc-card oc-tool" href="' + (L.pcm || '#') + '"><span class="oc-ico">📈</span><h3>PCM Analytics</h3><p>Marks against entrance routes, a chapter priority map and a study plan for the year ahead.</p><span class="oc-go">Open →</span></a>' +
      '<a class="oc-card oc-tool" href="' + (L.hub || '#') + '"><span class="oc-ico">📚</span><h3>Physics Studio (Class 11)</h3><p>All the Class 11 physics chapters, each with topics, formulas and simulations.</p><span class="oc-go">Open →</span></a></div>' +
      '<p class="oc-note">Mentors: after a student finishes this chapter, assign an EduPulse Reinforcement set on it from the mentor view.</p>';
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
      ['Pressure at a depth: P = Pₐ + ρgh, from the equilibrium of a column of liquid.', 'Equation of continuity: A₁v₁ = A₂v₂, from conservation of mass.', 'Bernoulli’s equation from the work–energy theorem, with its limitations.', 'Torricelli’s law: v = √(2gh), from Bernoulli’s equation between the surface and the hole.', 'Terminal velocity: v_t = 2a²(ρ − σ)g/(9η), from weight = upthrust + Stokes’ drag.', 'Excess pressure: 2S/r for a drop and 4S/r for a soap bubble, from the work done in a small increase of radius.', 'Capillary rise: h = 2S cos θ/(ρga), from the pressure difference across the meniscus.'].map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ol>' +
      '<div class="oc-two" style="margin-top:16px"><div class="oc-card"><span class="oc-chip ok">Class 11 exam answers</span><ul class="oc-list" style="margin-top:10px">' +
      ['Start every derivation with a labelled diagram: the liquid column, the flow tube, the falling sphere, the meniscus.', 'State the assumptions for Bernoulli’s equation: steady, incompressible, non-viscous, along a streamline.', 'Say whether your pressure is gauge or absolute, and add Pₐ when the question asks for the total.', 'Convert before you substitute: cm and mm to m, cm² to m², litres to m³, g/cm³ to kg/m³.', 'For “explain why” questions, name the principle first (Pascal, Bernoulli, surface tension), then apply it in two lines.'].map(function (t) { return '<li>✅ ' + esc(t) + '</li>'; }).join('') + '</ul></div>' +
      '<div class="oc-card"><span class="oc-chip vio">JEE Main</span><ul class="oc-list" style="margin-top:10px">' +
      ['In U-tube and manometer problems, equate the pressures at the lowest common level in the same liquid.', 'For flow, write continuity first to remove one speed, then Bernoulli’s equation.', 'Use ratios: v_t ∝ a², h ∝ 1/a, excess pressure ∝ 1/r. When n drops merge, R = n^(1/3) r.', 'Count the surfaces: 2S/r for a drop or an air bubble in a liquid, 4S/r for a soap bubble.', 'In a lift or a falling box, replace g by the effective g in ρgh, in the upthrust and in the capillary rise.', 'Check units of viscosity (Pa s) and surface tension (N/m) before choosing an option.'].map(function (t) { return '<li>⚡ ' + esc(t) + '</li>'; }).join('') + '</ul></div></div>' +
      '<h3 class="oc-sub">A two-week plan for this chapter</h3><div class="oc-grid oc-g2">' + [['Week 1', 'Topics 1 to 5: pressure, depth, hydraulic machines, buoyancy, continuity. Pressure lab, float or sink, and the pipe simulation. Derive P = Pₐ + ρgh and the equation of continuity. Ten numericals, half of them on U-tubes and depth.'], ['Week 2', 'Topics 6 to 9: Bernoulli, viscosity, surface tension, drops and capillary rise. Torricelli’s tank, terminal velocity lab and the capillary simulation. Derive Bernoulli’s equation, terminal velocity, excess pressure and capillary rise, then do the NCERT exercises.']].map(function (w) { return '<div class="oc-card"><span class="oc-chip or">' + w[0] + '</span><p style="margin-top:8px;color:var(--ink)">' + esc(w[1]) + '</p></div>'; }).join('') + '</div>';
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
