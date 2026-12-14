"""Chapter 1 (Electric Charges and Fields) in the official CBSE Class 12 Physics (042) sample question papers, tagged question by question
by EduAakashaA, and the JEE Main 2026 Electrostatics figures.
Source: cbseacademic.nic.in sample papers saved under Documents/CBSE12_Official_Extraction. The 2021-22 paper is Term 2 (electrostatics
was in Term 1); the 2025-26 paper was only available in Hindi locally and CBSE says the 2024-25 scheme continues.
Rows: (paper, question, marks, format, optional, what it asked). Formats: MCQ, AR, SA, CASE, LA. optional=True means an internal-choice part.
JEE Main groups Chapters 1 and 2 as 'Electrostatics' (capacitors separately), read from app/data/jee_syllabus_2026.json."""

PAPERS = [
    {'id': '2022-23', 'label': '2022-23', 'url': 'https://cbseacademic.nic.in/web_material/SQP/ClassXII_2022_23/Physics-SQP.pdf'},
    {'id': '2023-24', 'label': '2023-24', 'url': 'https://cbseacademic.nic.in/web_material/SQP/ClassXII_2023_24/Physics-SQP.pdf'},
    {'id': '2024-25', 'label': '2024-25', 'url': 'https://cbseacademic.nic.in/web_material/SQP/ClassXII_2024_25/Physics-SQP.pdf'},
]

CH1 = [
    ('2022-23', '1', 1, 'MCQ', False, 'Sign of q₁q₂ read from a Coulomb-force picture'),
    ('2022-23', '25', 2, 'SA', False, 'Field outside and between two large plates with opposite surface charge'),
    ('2022-23', '31 (or)', 3, 'LA', True, 'Field of a charged spherical shell by Gauss’s law, and the E–r graph inside and outside'),
    ('2023-24', '2', 1, 'MCQ', False, 'Charge on a dipole found from its torque in a uniform field'),
    ('2024-25', '2', 1, 'MCQ', False, 'Field ratio at the surfaces of two connected charged spheres (shared with Chapter 2)'),
    ('2024-25', '28', 3, 'SA', False, 'Gauss’s law: field of a long charged wire (or electric flux and an infinite charged sheet)'),
]

CH2 = [
    ('2022-23', '2', 1, 'MCQ', False, 'Potential on the equatorial line of a dipole compared with its axis'),
    ('2022-23', '15', 1, 'MCQ', False, 'Electric-field graph worked out from a potential–distance graph'),
    ('2022-23', '31', 5, 'LA', False, 'Equipotential surfaces of a dipole and of two like charges; capacitance, charge and the effect of a mica sheet with the supply connected (or: potential energy of three charges)'),
    ('2023-24', '1', 1, 'MCQ', False, 'Which statement is not a property of equipotential surfaces'),
    ('2023-24', '15', 1, 'AR', False, 'Potential energy of an electron at negative and positive potentials'),
    ('2023-24', '23', 3, 'SA', False, 'Work done moving a charge along a semicircle between +q and −q'),
    ('2023-24', '32', 5, 'LA', False, 'Capacitance of a parallel-plate capacitor; equivalent capacitance of a network and the charges at 300 V (or: dielectric slab, and the energy ratio when two capacitors are joined)'),
    ('2024-25', '1', 1, 'MCQ', False, 'Order of the potentials at three points in a uniform field'),
    ('2024-25', '23', 3, 'SA', False, 'Capacitance with a dielectric slab versus a metal slab: which is larger and why'),
]
CH3 = [
    ('2022-23', '3', 1, 'MCQ', False, 'Identify two materials from their resistivity–temperature graphs (copper, germanium, nichrome)'),
    ('2022-23', '14', 1, 'MCQ', False, 'Reading of a second voltmeter in a resistor circuit when one reads 40 V'),
    ('2022-23', '32', 5, 'LA', False, 'Drift velocity and the current in terms of it; two cells in parallel: equivalent emf and internal resistance (or: Kirchhoff’s rules and the Wheatstone bridge balance)'),
    ('2023-24', '20', 2, 'SA', False, 'Steady temperature of a nichrome heating element from the fall in current (temperature coefficient of resistance)'),
    ('2023-24', '25', 3, 'SA', False, 'Resistance of part of a square wire network when two points are at the same potential (balanced bridge)'),
    ('2024-25', '21', 2, 'SA', False, 'Drift velocity against relaxation time; average drift velocity over a cycle of alternating current'),
    ('2024-25', '31', 5, 'LA', False, 'Limitations of Ohm’s law with I–V plots; power used by a battery’s internal resistance when a heating element reaches its steady temperature (or: Wheatstone bridge balance and sensitivity, and current in a wire circle)'),
]
CH4 = [
    ('2022-23', '4', 1, 'MCQ', False, 'Current needed in a concentric loop to make the field zero at the common centre (radii 2:3, 9 A in the other loop)'),
    ('2022-23', '5', 1, 'MCQ', False, 'Ratio of the field at a/2 above and a/2 below the surface of a long wire carrying uniformly distributed current (Ampère’s law)'),
    ('2022-23', '26', 3, 'SA', False, 'Force between two long parallel current-carrying conductors, why it is attractive for same-direction currents, and the definition of 1 ampere'),
    ('2023-24', '5', 1, 'MCQ', False, 'Direction of the magnetic force on an electron moving along +x in a field along +y'),
    ('2023-24', '7', 1, 'MCQ', False, 'Shunt needed to extend a 0.81 Ω, 1 A ammeter to read 10 A (0.09 Ω)'),
    ('2023-24', '26', 3, 'SA', False, 'Magnetic field inside (r < a) and outside (r > a) a long straight wire of circular cross-section carrying uniformly distributed current'),
    ('2023-24', '28 (or)', 3, 'SA', True, 'Force per unit length between two parallel conductors carrying current in the same direction, and the definition of one ampere (main option: mutual inductance of two coaxial loops)'),
    ('2024-25', '3', 1, 'MCQ', False, 'Ratio of the field at a/2 above and a/2 below the surface of a long current-carrying wire'),
    ('2024-25', '13', 1, 'AR', False, 'Why raising a galvanometer’s current sensitivity by adding turns need not raise its voltage sensitivity'),
    ('2024-25', '19', 2, 'SA', False, 'Direction and magnitude of the field that makes two identical charges collide head-on (for visually impaired candidates: pitch of the helix and kinetic energy of a proton entering a 1.5 T field at 30°)'),
    ('2024-25', '26', 3, 'SA', False, 'Minimum speed of a pipe moved East to West in a 2 T field so that a charged ball inside does not slide along it, and the field direction'),
    ('2024-25', '29', 4, 'CASE', False, 'Case study on motion of an electron in a magnetic field: radius and period when the speed doubles, acceleration from B, helical path, force when moving parallel to B'),
]
CH5 = [
    ('2022-23', '6', 1, 'MCQ', False, 'What happens to the permeability of a ferromagnetic material when the magnetising field is increased (it decreases)'),
    ('2022-23', '20', 2, 'SA', False, 'Identify two specimens from the way a uniform field is modified around them (diamagnetic and paramagnetic) and compare their susceptibilities'),
    ('2023-24', '6', 1, 'MCQ', False, 'Name the materials from relative permeability slightly below and slightly above unity (diamagnetic below unity, paramagnetic slightly above unity)'),
    ('2023-24', '8', 1, 'MCQ', False, 'Magnetic moment of an electron orbiting the nucleus with angular momentum L (eL/2m)'),
]
CH6 = [
    ('2022-23', '9', 1, 'MCQ', False, 'Which of a rectangular, square, circular and elliptical loop leaving a uniform field at constant velocity do not give a constant induced emf (the circular and elliptical loops)'),
    ('2022-23', '27', 3, 'SA', False, 'Current induced in a circular loop (radius 12 cm, resistance 8.5 Ω) from a field–time graph, and a graph of the induced current against time (about 2.7 mA in magnitude, zero in the middle interval, opposite signs in the other two)'),
    ('2023-24', '11', 1, 'MCQ', False, 'Magnitude of the change in flux through a 100 Ω coil from an induced current–time graph (250 Wb, from the area under the graph times R)'),
    ('2023-24', '28', 3, 'SA', False, 'Define mutual inductance and its SI unit; mutual inductance of two coaxial circular loops with R ≫ r (the alternative part is the Chapter 4 force between parallel conductors)'),
]
CH7 = [
    ('2022-23', '7', 1, 'MCQ', False, 'Brightness of a bulb in series with an iron-cored coil on an AC source when the iron is taken out (it increases: the reactance falls; shared with Chapter 6 through the coil’s inductance)'),
    ('2022-23', '28', 3, 'SA', False, 'Current through a capacitor connected to an AC source, and graphs of emf and current showing the current leads the voltage by π/2'),
    ('2022-23', '28 (or)', 3, 'SA', True, 'Current through a pure inductor on an AC source, showing mathematically that it lags the voltage by π/2, with graphs of V and i against t'),
    ('2023-24', '9', 1, 'MCQ', False, 'Why the generator voltage is stepped up for long-distance transmission (smaller current and smaller power loss)'),
    ('2023-24', '33', 5, 'LA', False, 'Graphs of inductive and capacitive reactance against frequency; phasor diagram of a series LRC circuit; naming an inductor and a resistor from their phase behaviour and finding the current in their series combination (0.177 A)'),
    ('2023-24', '33 (or)', 5, 'LA', True, 'Impedance of a series LCR circuit from its phasor diagram, and a plot of current against frequency for two resistances R₁ < R₂ with the behaviour at resonance'),
    ('2024-25', '6', 1, 'MCQ', False, 'Voltage across the inductor in a series LCR circuit when the capacitor is short-circuited (10 V across each of R, L and C initially; answer 10/√2 V)'),
    ('2024-25', '32', 5, 'LA', False, 'Principle of the AC generator with a labelled diagram, the instantaneous emf of a coil of N turns rotating in a uniform field, and the source of energy'),
    ('2024-25', '32 (or)', 5, 'LA', True, 'Principle of the transformer, the ratios of secondary to primary voltage and of primary to secondary current for an ideal one, two sources of energy loss, and why a step-up transformer does not violate energy conservation'),
]
CH8 = [
    ('2022-23', '8', 1, 'MCQ', False, 'Pick the statement that is NOT true about electromagnetic waves (the field vectors are not parallel: E and B are perpendicular to each other)'),
    ('2022-23', '19', 2, 'SA', False, 'Name the parts of the electromagnetic spectrum used for aircraft radar, killing germs in water purifiers and improving visibility in fog (microwave, ultraviolet, infrared) and arrange the wavelengths in ascending order'),
    ('2023-24', '10', 1, 'MCQ', False, 'Direction of propagation of an electromagnetic wave from a diagram of its E and B vectors (perpendicular to both, along E x B)'),
    ('2023-24', '27', 3, 'SA', False, 'Identify the part of the spectrum that produces heating (infrared), is absorbed by the ozone layer (ultraviolet) and is used to study crystal structure (X-rays), and give one method of production of each'),
    ('2024-25', '5', 1, 'MCQ', False, 'Displacement current through a parallel-plate capacitor when the voltage across it changes at a given rate (about 8.85 x 10^-3 A)'),
    ('2024-25', '7', 1, 'MCQ', False, 'Match infrared, radio, light and microwaves with their methods of production (vibration of atoms and molecules, rapid vibration of electrons in aerials, electron transitions in atoms, klystron valve)'),
]
CH9 = [
    ('2022-23', '22', 2, 'SA', False, 'A biconvex lens of refractive index 1.25 immersed in water of index 1.33: converging or diverging, with justification (diverging, because n_lens / n_medium < 1)'),
    ('2022-23', '33 (b)', 3, 'LA', False, 'Part (b) of a mixed 5-mark question: ray normal to one face of a 60° prism, path of the ray, angle of emergence and angle of deviation (the ray grazes the second face at the critical angle, n = 2/√3, D = 30°); part (a) on diffraction is Chapter 10'),
    ('2022-23', '33 (or) (b)', 3, 'LA', True, 'Part (b) of the alternative: equilateral prism with minimum deviation 30°, speed of light in the prism (about 2.12 × 10⁸ m/s, n = √2) and the angle of incidence for which the emergent ray grazes the second face (21.5°)'),
    ('2022-23', '34', 4, 'CASE', False, 'Case study on optical instruments: why the final image at infinity suits viewing, why multi-component lenses are used, two differences between a compound microscope and an astronomical telescope (or two advantages of a reflecting telescope)'),
    ('2023-24', '16', 1, 'AR', False, 'Assertion–reason: light travels along an optical fibre by total internal reflection at the core–cladding interface, but the reason (cladding index greater than core index) is false'),
    ('2023-24', '19', 2, 'SA', False, 'Equilateral prism with the angle of incidence equal to the angle of emergence, each 3/4 of the prism angle: angle of deviation (30°) and refractive index (√2)'),
    ('2023-24', '21', 2, 'SA', False, 'Show that the least possible distance between an object and its real image in a convex lens is 4f'),
    ('2023-24', '21 (or)', 2, 'SA', True, 'Astronomical telescope in normal adjustment with a straight line drawn on the objective whose real image formed by the eyepiece has a given length: the angular magnification'),
    ('2023-24', '30', 4, 'CASE', False, 'Case study on types of lenses and their combination: focal length of the second lens in a combination of f = 80 cm with a 20 cm lens (−26.7 cm), an air bubble in glass (diverging), the lens in a magnifying glass (convex), and when a convex lens has positive magnification (object between F and the lens); the alternative asks the object distance for a real image three times magnified by a 20 cm lens (26.66 cm)'),
    ('2023-24', '31', 5, 'LA', False, 'Ray diagram and derivation of the lens maker’s formula for a double convex lens; new focal length of a lens of focal length 10 cm in air and index 1.6 when immersed in a liquid of index 1.3 (26 cm). Its OR alternative (wavefronts and Huygens) is Chapter 10'),
    ('2024-25', '9', 1, 'MCQ', False, 'Point object at the centre of a glass sphere of radius 6 cm and index 1.5: distance of the virtual image from the surface (6 cm)'),
    ('2024-25', '24', 3, 'SA', False, 'Ray diagram for the image in a Cassegrain telescope and two reasons why such telescopes are preferred to refracting ones (a mirror objective free from chromatic and spherical aberration, larger aperture and a brighter image); the alternative for V.I. candidates gives mirror radii 200 mm and 150 mm, 20 mm apart, and asks the final image position (v = 1200 mm)'),
    ('2024-25', '27', 3, 'SA', False, 'Light ray entering a right-angled prism perpendicular to a face: refractive index of the prism (√2) from the grazing ray at the other face, then whether the ray grazes, is totally reflected or is refracted when that face is surrounded by a liquid of index 2/√3 (it refracts, at 60°); the alternative for V.I. candidates is an equilateral prism with i = 3A/4 (Dm = 30°, n = √2)'),
    ('2024-25', '33', 5, 'LA', False, 'Giant refracting telescope with f_o = 15 m and f_e = 1.0 cm: angular magnification in normal adjustment (1500) and the diameter of the moon’s image formed by the objective (13.7 cm)'),
    ('2024-25', '33 (or)', 5, 'LA', True, 'Compound microscope with f_o = 2.0 cm, f_e = 6.25 cm and lenses 15 cm apart: object distance and magnifying power for the final image at the near point (2.5 cm, M = 20) and at infinity (about 2.6 cm, M = 13.5)'),
]
CH10 = [
    ('2022-23', '10', 1, 'MCQ', False, 'Ratio of the intensity at a point where the path difference is λ/8 to the intensity at the centre of a bright fringe in Young’s double slit experiment (cos²(π/8) = 0.85)'),
    ('2022-23', '17', 1, 'AR', False, 'Assertion: fringe width stays the same when slit separation d and screen distance D are both reduced to one third; Reason: fringe width is proportional to d/D (assertion true, reason false, since β = λD/d)'),
    ('2022-23', '24', 2, 'SA', False, 'Single slit lit by 6000 Å light; angular width of the central maximum falls by 30% for a new wavelength; find it (4200 Å, since angular width is 2λ/a)'),
    ('2022-23', '33 (a)', 2, 'LA', False, 'Graph of the intensity distribution of single-slit diffraction against phase angle, and the width of the central maximum compared with a secondary maximum (twice as wide); part (b) of this question is a prism problem for Chapter 9'),
    ('2022-23', '33 (or a)', 2, 'LA', True, 'Two points of difference between an interference pattern and a diffraction pattern; part (b) of this alternative is a prism problem for Chapter 9'),
    ('2023-24', '31 (or)', 5, 'LA', True, 'Define a wavefront and say how it differs from a ray; Huygens construction for a plane wavefront passing from a denser to a rarer medium and a proof of Snell’s law; spacing of double slits for 600 nm light and angular fringe width 0.1° (3.4 × 10⁻⁴ m); two differences between interference and diffraction patterns (the main option of this question is the lens maker’s formula, Chapter 9)'),
    ('2024-25', '4', 1, 'MCQ', False, 'Which kinds of waves show diffraction (sound waves as well as light waves)'),
    ('2024-25', '10', 1, 'MCQ', False, 'Colours seen on a compact disc are due to diffraction'),
    ('2024-25', '18', 2, 'SA', False, 'Young’s double slit with light of 4000 Å and 6000 Å: the least distance from the central maximum where a dark fringe is obtained (the key gives 6 × 10⁻⁵ m using a slit-and-screen geometry that the printed question does not state)'),
    ('2024-25', '18 (or)', 2, 'SA', True, 'Intensity at a point where the path difference is λ/4 in Young’s double slit with two sources of intensity I each (2I, from 4I cos²(π/4))'),
]
CH11 = [
    ('2022-23', '11', 1, 'MCQ', False, 'Threshold wavelength of a metal of work function 4.14 eV (3000 Å, from λ = hc/φ0 with hc about 12400 eV Å)'),
    ('2022-23', '18', 1, 'AR', False, 'Assertion-reason: photoelectrons from one monochromatic beam have a spread in kinetic energy because electrons from inside the metal lose energy in collisions (both true, reason explains: option a)'),
    ('2022-23', '29', 3, 'SA', False, 'Radiation of 10^15 Hz on three surfaces A, B, C (no emission, emission with zero kinetic energy, emission with some kinetic energy): explain with Einstein’s equation using the threshold frequency'),
    ('2022-23', '29 (or)', 3, 'SA', True, 'Photocurrent against anode potential graph: name the stopping (cut-off) potential and anode potential axes, and redraw it for three frequencies at the same intensity and for three intensities at the same frequency'),
    ('2022-23', '30', 3, 'SA', False, 'Hydrogen photon from n = 3 to n = 1 (12.1 eV) falls on a material whose photoelectrons have maximum kinetic energy 9 eV: work function 3.1 eV and threshold wavelength 4 × 10⁻⁷ m (shared with Chapter 12 for the energy-level step)'),
    ('2023-24', '3', 1, 'MCQ', False, 'White light on a metallic plate: which colour gives the largest stopping potential (violet: highest frequency)'),
    ('2023-24', '13', 1, 'AR', False, 'Assertion-reason: above the threshold frequency the photocurrent is proportional to the intensity because more quanta release more electrons (both true, reason explains: option a)'),
    ('2023-24', '18', 2, 'SA', False, 'A photon and an electron have the same wavelength: show that the photon’s energy is 2mcλ/h times the electron’s kinetic energy (de Broglie relation and E = hc/λ)'),
    ('2024-25', '16', 1, 'AR', False, 'Assertion-reason: de Broglie wavelength of a freely falling body keeps decreasing because its momentum increases (both true, reason explains: option A)'),
    ('2024-25', '17', 2, 'SA', False, 'Platinum (work function 5.63 eV) lit by 1.6 × 10¹⁵ Hz: minimum de Broglie wavelength of the ejected electron (photon 6.63 eV, K_max about 1.0 eV, λ about 1.2 × 10⁻⁹ m)'),
    ('2024-25', '30', 4, 'CASE', False, 'Case study on the photoelectric effect: (I) plate current against anode potential, which curves share intensity or frequency; (II) zinc emits under ultraviolet light; (III) work function from a 500 nm threshold (about 4 × 10⁻¹⁹ J); (IV) stopping potential from 6 eV photons and 4 eV maximum kinetic energy (4 V); OR the definition of work function'),
]
CH12 = [
    ('2022-23', '12', 1, 'MCQ', False, 'Radius of the n = 3 orbit of hydrogen given the innermost orbit radius 5.3 × 10⁻¹¹ m (4.77 × 10⁻¹⁰ m, r ∝ n²)'),
    ('2022-23', '21 (or)', 2, 'SA', True, 'Short-wavelength limit of the Balmer series from the Lyman series limit of 913.4 Å (4 × 913.4 = 3653.6 Å)'),
    ('2023-24', '4', 1, 'MCQ', False, 'Why most alpha particles go straight through a thin gold foil (most of the atom is empty space)'),
    ('2023-24', '12', 1, 'MCQ', False, 'What the negative sign of the energy E_n = −13.6/n² eV of the hydrogen electron indicates (it is bound to the nucleus)'),
    ('2023-24', '24', 3, 'SA', False, 'Kinetic and potential energy of the electron in the first excited state of hydrogen (total −3.4 eV: K = 3.4 eV, U = −6.8 eV) and which would change if the zero of potential energy is changed (U and total energy, not K)'),
    ('2024-25', '8', 1, 'MCQ', False, 'Speed of projection of an alpha particle that halves the distance of closest approach to a nucleus (√2 V, since d ∝ 1/v²; enrichment)'),
    ('2024-25', '14', 1, 'AR', False, 'Assertion and reason: one electron in a hydrogen atom but many emission lines, because many atoms in a sample have electrons in different orbits (both true, reason explains)'),
]
CH13 = [
    ('2022-23', '13', 1, 'MCQ', False, 'Which statement about nuclear forces is not true (the false one says the nuclear force is much weaker than the Coulomb force; it is much stronger)'),
    ('2022-23', '21', 2, 'SA', False, 'Nuclear radius of a nucleus of mass number 125 given that of Al-27 is 3.6 fm (R proportional to A^(1/3); 6 fm). The OR part is on the Lyman and Balmer limits (Chapter 12)'),
    ('2023-24', '22', 3, 'SA', False, 'Nuclear energy needed to separate all the neutrons and protons in a 3.0 g copper coin of Cu-63 atoms (mass 62.92960 u) from the mass defect (about 0.592 u per atom, 1.58 x 10^25 MeV)'),
    ('2024-25', '15', 1, 'AR', False, 'Assertion that nuclei of mass number about 60 are least stable, reason that joining light nuclei lowers the binding energy per nucleon (both false: they are most stable and the energy per nucleon rises)'),
    ('2024-25', '20', 2, 'SA', False, 'From a binding-energy-per-nucleon against mass-number curve (or a table for visually impaired candidates), pick the nucleus most likely to undergo fission and the one for fusion, with justification'),
    ('2024-25', '20 (VI)', 2, 'SA', True, 'The same fission or fusion question given as a table of binding energy per nucleon and mass number for four nuclei (W 7.5 at 190, X 8.0 at 90, Y 8.5 at 60, Z 5.0 at 30), for visually impaired candidates'),
]
CH14 = [
    ('2022-23', '16', 1, 'AR', False, 'Assertion: the conductivity of a semiconductor increases on doping. Reason: doping always increases the number of electrons (A true, R false: p-type doping adds holes; answer c)'),
    ('2022-23', '23', 2, 'SA', False, 'Pure semiconductor in series with a variable resistor and a constant source: how R must change to keep the ammeter reading constant when the semiconductor is heated (increase R, because the resistance of the semiconductor falls)'),
    ('2022-23', '23 (or)', 2, 'SA', True, 'Potential barrier against depletion-region width for an unbiased diode (graph A): identify the biasing in graphs B (reverse, higher barrier) and C (forward, lower barrier) and justify'),
    ('2022-23', '35', 4, 'CASE', False, 'Case study on the light-emitting diode: why compound semiconductors are used, the band gap needed for visible light (1.8 eV to 3 eV), why a blue LED does not glow when reverse biased (or: draw the V-I characteristic of a p-n junction diode in forward and reverse bias)'),
    ('2023-24', '14', 1, 'AR', False, 'Assertion: a p-type slab pressed against an n-type slab cannot form a p-n junction. Reason: the contact is rough compared with the inter-atomic spacing, so continuous flow of carriers is impossible (both true, R explains A; answer a)'),
    ('2023-24', '17', 2, 'SA', False, 'Name the device that uses the one-way action of a p-n diode to convert ac to dc (rectifier) and draw the circuit of a full-wave rectifier'),
    ('2023-24', '29', 4, 'CASE', False, 'Case study on the diode: current through a 100 ohm resistor with a 3.5 V cell and a diode of barrier 0.5 V (30 mA), picking the reverse-biased diode circuit, calling the diode a non-ohmic device, and the ratio of forward to reverse resistance from the V-I graph (10 to the power minus 6)'),
    ('2023-24', '29 (or)', 1, 'CASE', True, 'Alternative to part (iii) of the diode case study: two identical p-n junctions in series, choosing the circuit in which the lamp glows (answer b)'),
    ('2024-25', '11', 1, 'MCQ', False, 'The number of electrons made available for conduction by dopant atoms depends strongly on: the doping level (answer A)'),
    ('2024-25', '22', 3, 'SA', False, 'Identify X (full-wave rectifier) and Y (filter) in a block diagram and draw their output waveforms; draw the output of a centre-tapped full-wave rectifier when the tap is shifted towards diode D1 (unequal humps) (for visually impaired candidates: name the ac to dc device, its principle and working, and the output frequency for 60 Hz input: 60 Hz half-wave, 120 Hz full-wave)'),
    ('2024-25', '25', 3, 'SA', False, 'Energy band diagram of a p-type semiconductor at T = 0 K and at room temperature; with an ideal diode, whether a bulb glows with the switch open or closed (glows with the switch open) (for visually impaired candidates: how the barrier potential forms and how the depletion width changes in forward and reverse bias)'),
]
CH = {'ch1': CH1, 'ch2': CH2, 'ch3': CH3, 'ch4': CH4, 'ch5': CH5, 'ch6': CH6, 'ch7': CH7, 'ch8': CH8, 'ch9': CH9, 'ch10': CH10, 'ch11': CH11, 'ch12': CH12, 'ch13': CH13, 'ch14': CH14}
JEE_CH = {'ch1': ('Electrostatics', 'Capacitors'), 'ch2': ('Capacitors', 'Electrostatics'), 'ch3': ('Current Electricity',), 'ch4': ('Moving Charges & Magnetism', 'Magnetism & Matter'), 'ch5': ('Magnetism & Matter', 'Moving Charges & Magnetism'), 'ch6': ('Electromagnetic Induction', 'Alternating Current'), 'ch7': ('Alternating Current', 'Electromagnetic Induction'), 'ch8': ('Electromagnetic Waves',), 'ch9': ('Ray Optics', 'Wave Optics'), 'ch10': ('Wave Optics', 'Ray Optics'), 'ch11': ('Dual Nature of Radiation & Matter',), 'ch12': ('Atoms', 'Nuclei'), 'ch13': ('Nuclei', 'Atoms'), 'ch14': ('Semiconductor Electronics',)}   # main chapter first, shared or neighbouring chapter second
EST = {'ch1': 4.7, 'ch2': 4.7, 'ch3': 6.6, 'ch4': 6.0, 'ch5': 5.0, 'ch6': 2.7, 'ch7': 5.3, 'ch8': 3.0, 'ch9': 11.7, 'ch10': 3.3, 'ch11': 6.3, 'ch12': 2.7, 'ch13': 3.0, 'ch14': 7.0}
UNIT = {'ch1': 16, 'ch2': 16, 'ch3': 16, 'ch4': 17, 'ch5': 17, 'ch6': 17, 'ch7': 17, 'ch8': 18, 'ch9': 18, 'ch10': 18, 'ch11': 12, 'ch12': 12, 'ch13': 12, 'ch14': 7}   # marks CBSE gives for the unit(s) the chapter sits in (Units I and II share 16; Units III and IV share 17 for Chapters 4 to 7; Units V and VI share 18; Units VII and VIII share 12)   # our Boards planner's estimate for each chapter within the 16 combined marks

UNIT_MARKS = 16          # CBSE gives one figure for Units I and II (Electrostatics and Current Electricity)
PLANNER_ESTIMATE = 4.7   # our Boards planner's estimate for Chapter 1 within those 16 marks


def build(jee, chid='ch1'):
    papers = []
    for p in PAPERS:
        rows = [{'q': q, 'm': m, 'f': f, 'opt': o, 't': t} for pp, q, m, f, o, t in CH[chid] if pp == p['id']]
        papers.append(dict(p, rows=rows, marks=sum(r['m'] for r in rows if not r['opt']), opt=sum(r['m'] for r in rows if r['opt'])))
    chs = {c['ch']: c for c in jee['chs']}
    out = {}
    for name in JEE_CH[chid]:
        c = chs.get(name)
        if c:
            out[name] = {'n': c['n'], 'jan': c['jan'], 'apr': c['apr'], 'e': c['e'], 'm': c['m'], 'h': c['h'], 'tier': c['tier'],
                         'shifts': sum(1 for x in c.get('pp', []) if x), 'topics': c.get('topics', []), 'pp': c.get('pp', [])}
    phys = jee['stats']['subtot'][1]
    return {'chapter': chid, 'main': JEE_CH[chid][0], 'papers': papers, 'unit': UNIT[chid], 'est': EST[chid], 'jee': out, 'phys': phys, 'shifts': jee['stats']['NS'], 'shift_names': jee['papers']}
