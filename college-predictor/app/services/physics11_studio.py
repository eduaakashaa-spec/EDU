"""Physics Studio, Class 11 (members): CBSE Class 11 Physics, one chapter at a time, in the Class 12 Physics Studio style.
Each chapter is one script, static/js/physics11_<id>.js, shown by templates/physics11_chapter.html. A chapter is live as soon as its script exists.
Exam weights (CBSE unit marks and the JEE Main chapter each maps to) are in app/data/physics11_weights.py."""
import os

_JS = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), 'static', 'js')
_C = [
    (1, 'units-and-measurements', 'Units and Measurements', 'Unit I · Physical World and Measurement', '📏', 'measure it right',
     'SI units, significant figures, errors in measurement and dimensional analysis with its uses and limits.'),
    (2, 'motion-in-a-straight-line', 'Motion in a Straight Line', 'Unit II · Kinematics', '🚗', 'read the graph',
     'Position, displacement, velocity and acceleration, the equations of uniformly accelerated motion, free fall and motion graphs.'),
    (3, 'motion-in-a-plane', 'Motion in a Plane', 'Unit II · Kinematics', '🎯', 'split into x and y',
     'Scalars and vectors, resolving and adding vectors, projectile motion, uniform circular motion and relative velocity in two dimensions.'),
    (4, 'laws-of-motion', 'Laws of Motion', 'Unit III · Laws of Motion', '🧱', 'draw the forces',
     'Newton’s three laws, momentum and impulse, conservation of momentum, equilibrium, friction, and circular motion on level and banked roads.'),
    (5, 'work-energy-and-power', 'Work, Energy and Power', 'Unit IV · Work, Energy and Power', '⚙️', 'follow the energy',
     'Work by constant and variable forces, the work-energy theorem, potential energy and springs, conservation of mechanical energy, power and collisions.'),
    (6, 'system-of-particles-and-rotational-motion', 'System of Particles and Rotational Motion', 'Unit V · Motion of System of Particles and Rigid Body', '🌀', 'turn it around',
     'Centre of mass, torque and angular momentum, equilibrium of rigid bodies, moment of inertia, rotational kinematics and dynamics, and conservation of angular momentum.'),
    (7, 'gravitation', 'Gravitation', 'Unit VI · Gravitation', '🪐', 'orbit and escape',
     'Kepler’s laws, the universal law of gravitation, g and how it varies, gravitational potential energy, escape speed and satellites.'),
    (8, 'mechanical-properties-of-solids', 'Mechanical Properties of Solids', 'Unit VII · Properties of Bulk Matter', '🏗️', 'stretch and spring back',
     'Stress and strain, Hooke’s law, the stress-strain curve, Young’s, bulk and shear moduli, Poisson’s ratio and elastic energy.'),
    (9, 'mechanical-properties-of-fluids', 'Mechanical Properties of Fluids', 'Unit VII · Properties of Bulk Matter', '💧', 'pressure and flow',
     'Pressure and Pascal’s law, the equation of continuity, Bernoulli’s principle, viscosity and Stokes’ law, surface tension and capillary rise.'),
    (10, 'thermal-properties-of-matter', 'Thermal Properties of Matter', 'Unit VII · Properties of Bulk Matter', '🌡️', 'heat in, heat out',
     'Temperature and thermal expansion, specific heat and calorimetry, change of state and latent heat, conduction, convection and radiation, and Newton’s law of cooling.'),
    (11, 'thermodynamics', 'Thermodynamics', 'Unit VIII · Thermodynamics', '🔥', 'heat, work and energy',
     'Thermal equilibrium and the zeroth law, heat, work and internal energy, the first law, thermodynamic processes, the second law, and reversible and irreversible processes.'),
    (12, 'kinetic-theory', 'Kinetic Theory', 'Unit IX · Behaviour of Perfect Gases and Kinetic Theory of Gases', '💨', 'molecules in motion',
     'The ideal gas equation, pressure from molecular motion, kinetic energy and temperature, degrees of freedom and equipartition, specific heats and the mean free path.'),
    (13, 'oscillations', 'Oscillations', 'Unit X · Oscillations and Waves', '⏱️', 'back and forth',
     'Periodic motion, simple harmonic motion and its link to circular motion, velocity, acceleration and energy in SHM, the spring and the simple pendulum.'),
    (14, 'waves', 'Waves', 'Unit X · Oscillations and Waves', '🌊', 'waves add up',
     'Transverse and longitudinal waves, the wave equation and speed of a travelling wave, superposition and reflection, standing waves in strings and pipes, and beats.'),
]
CHAPTERS = [{'n': n, 'slug': s, 'id': 'ch%d' % n, 'title': t, 'unit': u, 'icon': i, 'tag': g, 'desc': d,
             'live': os.path.exists(os.path.join(_JS, 'physics11_ch%d.js' % n))} for n, s, t, u, i, g, d in _C]
BY_SLUG = {c['slug']: c for c in CHAPTERS if c['live']}
