/* Physics Studio · Chapter 11 · Dual Nature of Radiation and Matter (members).
   Topics, formula sheet, six simulations, past papers, memory cards and exam strategy. Static data; nothing is stored or sent.
   Constants used throughout: h = 6.63 × 10⁻³⁴ J s, c = 3 × 10⁸ m/s, e = 1.6 × 10⁻¹⁹ C, m_e = 9.1 × 10⁻³¹ kg, m_p = 1.67 × 10⁻²⁷ kg, alpha particle 6.64 × 10⁻²⁷ kg and charge 2e. Apostrophes use ’.
   CBSE 2025-26 syllabus (Class 12 Physics 042, Unit VII, read from the official PDF): "Dual nature of radiation, Photoelectric effect, Hertz and Lenard’s observations; Einstein’s photoelectric equation-particle nature of light. Experimental study of photoelectric effect. Matter waves-wave nature of particles, de-Broglie relation."
   The Davisson–Germer experiment is not in that wording and is labelled enrichment. */
(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  var esc = function (s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); };
  var tx = function (s) { return esc(s).replace(/_([A-Za-z0-9]+)/g, '<sub>$1</sub>'); };   /* plain text with _x converted to a real subscript */
  var H = 6.63e-34, C = 3e8, QE = 1.6e-19, ME = 9.1e-31;
  var SUP = { '-': '⁻', 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹' };
  function sci(x, d) {
    d = d == null ? 2 : d; if (!isFinite(x)) return '∞'; if (Math.abs(x) < 1e-300) return '0';
    var a = Math.abs(x), p = Math.floor(Math.log10(a)), m = x / Math.pow(10, p);
    if (Math.abs(+m.toFixed(d)) >= 10) { p += 1; m = x / Math.pow(10, p); }
    if (p >= -2 && p <= 3) return (+x.toFixed(Math.max(0, d - p))).toString();
    return m.toFixed(d) + ' × 10' + String(p).split('').map(function (c) { return SUP[c]; }).join('');
  }
  function len(l) { /* wavelength with a sensible unit */
    if (l >= 1e-3) return sci(l, 3) + ' m'; if (l >= 1e-6) return sci(l / 1e-6, 3) + ' μm';
    if (l >= 1e-9) return sci(l / 1e-9, 3) + ' nm'; if (l >= 1e-12) return sci(l / 1e-12, 3) + ' pm'; return sci(l / 1e-15, 3) + ' fm';
  }
  function phE(lnm) { return H * C / (lnm * 1e-9) / QE; }            /* photon energy in eV from wavelength in nm */
  function f0Of(phi) { return phi * QE / H; }                        /* threshold frequency in Hz from work function in eV */
  function lam0Of(phi) { return H * C / (phi * QE) * 1e9; }          /* threshold wavelength in nm */
  function wlCol(l) { if (l < 400) return '#7b2cbf'; if (l > 700) return '#9a3412'; return 'hsl(' + Math.round(270 * (700 - l) / 300) + ',85%,45%)'; }
  function wlName(l) { return l < 10 ? 'X-ray' : l < 400 ? 'ultraviolet' : l <= 700 ? 'visible' : 'infrared'; }

  /* work functions (eV), typical textbook values; books differ slightly */
  var METALS = [['Cs', 2.14], ['K', 2.30], ['Na', 2.75], ['Ca', 3.20], ['Al', 4.28], ['Cu', 4.65], ['Ag', 4.70], ['Pt', 5.65]];
  var PART = [{ n: 'Electron', m: 9.1e-31, q: 1, ch: true }, { n: 'Proton', m: 1.67e-27, q: 1, ch: true }, { n: 'Alpha particle', m: 6.64e-27, q: 2, ch: true }, { n: 'Cricket ball (0.15 kg)', m: 0.15, q: 0, ch: false }];

  /* ------------------------------------------------------------------ topics */
  var T = [
    { id: 'dual', icon: '💫', name: 'Dual nature of radiation, Hertz and Lenard',
      idea: 'Light spreads, bends and interferes like a wave. Yet when light falls on a metal it can knock electrons out one at a time, as if it came in packets. Both pictures are needed, and this is what dual nature of radiation means. In 1887 Hertz noticed that a spark between two electrodes jumped more easily when ultraviolet light fell on the negative one. Hallwachs and Lenard then studied the effect in an evacuated tube: ultraviolet light on a plate drove a current, and the current stopped when the light was blocked. Nearly all metals respond to ultraviolet light, and alkali metals such as caesium, potassium and sodium respond even to visible light.',
      f: [['f_0 = φ_0 / h', 'threshold frequency from the work function φ_0 (in joule)'], ['λ_0 = h c / φ_0', 'threshold wavelength'], ['φ_0 (eV) = 1240 / λ_0 (nm)', 'quick form; hc is about 1240 eV nm (1243 with the constants used here)'], ['f > f_0', 'emission needs a frequency above the threshold; in wavelength terms λ < λ_0']],
      rules: [['Photoelectric emission is the release of electrons from a metal surface when light of suitable frequency falls on it', 'The emitted electrons are called photoelectrons. They are ordinary electrons.'],
        ['Work function φ_0 is the minimum energy needed to free an electron from the metal', 'It depends on the metal and its surface; it is quoted in eV.'],
        ['Threshold frequency f_0 = φ_0 / h is the lowest frequency that causes emission', 'Below it there is no emission however bright the light (see the next topic).'],
        ['Most metals need ultraviolet light; alkali metals work with visible light', 'Their work functions are lower (about 2 to 3 eV). This was the point of the 2024-25 case study.'],
        ['Light has both wave behaviour (interference, diffraction) and particle behaviour (photoelectric effect)', 'It shows one at a time depending on the experiment; it is not a mixture seen together.']],
      hooks: [['“Low work function, long threshold wavelength”', 'Caesium (about 2.1 eV) responds to visible light up to about 580 nm (yellow), platinum (about 5.6 eV) needs hard ultraviolet.'], ['“Hertz saw it, Lenard measured it”', 'Hertz: sparks easier under ultraviolet. Hallwachs and Lenard: current through a vacuum tube.']],
      mist: ['Saying that the light itself carries electrons, or that photoelectrons are a new kind of particle.', 'Using the threshold frequency as a condition on intensity.', 'Forgetting to convert eV to joule (1 eV = 1.6 × 10⁻¹⁹ J) before using h in joule second.'],
      board: 'Which metals show the effect with visible light, and zinc with ultraviolet (2024-25 Q30 II). Threshold wavelength from the work function (2022-23 Q11).', jee: 'Threshold wavelength and frequency from a given work function, usually with E (eV) = 1240 / λ (nm). The JEE 2026 data lists threshold-wavelength questions.', sim: 'threshold' },
    { id: 'expt', icon: '🧪', name: 'Experimental study of the photoelectric effect',
      idea: 'Light enters an evacuated tube through a quartz window and hits the emitter plate. A second plate, the collector, is connected through a microammeter and a battery whose polarity and voltage can be changed. The tube measures the photocurrent for different intensities, frequencies and collector voltages. Four facts come out. The saturation current is proportional to intensity. The maximum kinetic energy does not depend on intensity but on frequency. Below the threshold frequency nothing comes out, however intense the light. Emission is instantaneous. A negative collector voltage that just stops the current is the stopping potential V_0.',
      f: [['e V_0 = K_max', 'stopping potential measures the maximum kinetic energy: K_max in eV equals V_0 in volts'], ['K_max = ½ m v_max²', 'maximum kinetic energy of the fastest photoelectron'], ['v_max = √(2 e V_0 / m)', 'speed of the fastest photoelectron from the stopping potential'], ['I_sat ∝ I', 'at a fixed frequency the saturation photocurrent is proportional to the intensity I']],
      rules: [['At a fixed frequency above f_0, the saturation photocurrent is proportional to the intensity', 'Intensity here means photons arriving per second. Equal power at a higher frequency means fewer photons.'],
        ['The stopping potential depends on frequency and on the metal, not on the intensity', 'Intensity changes the height of the I–V curve but not where it meets the voltage axis.'],
        ['Below the threshold frequency there is no emission, however intense the light', 'This holds for any exposure time; waiting longer does not help.'],
        ['Emission is instantaneous, about 10⁻⁹ s or faster, even for very faint light', 'The wave picture would have predicted a delay while the metal gathers energy.'],
        ['Photoelectrons leave with kinetic energies from zero up to K_max, so there is a spread', 'The stopping potential measures only the fastest ones (2022-23 Q18).'],
        ['Making the collector more positive raises the current only until all emitted electrons are collected: this is the saturation current', 'At high enough voltages other effects can appear; the school graph stops at saturation.']],
      hooks: [['“Intensity moves the height, frequency moves the stopping potential”', 'Brighter: more electrons. Higher frequency: faster electrons.'], ['“No threshold, no electron”', 'Below f_0 there is no photoelectron whatever the brightness or the time.']],
      mist: ['Saying that a brighter light of the same frequency gives faster photoelectrons.', 'Reading the stopping potential as a positive collector voltage: the collector is negative.', 'Treating K_max as the energy of every photoelectron.'],
      board: 'Effect of intensity and frequency on photocurrent and stopping potential (2023-24 Q3, Q13; 2022-23 Q18; 2024-25 Q30 I). Draw the I–V curves for different intensities or frequencies (2022-23 Q29 OR).', jee: 'Stopping potential from K_max, and how I_sat and V_0 change when intensity or frequency changes. Conceptual statements about these are common.', sim: 'pe' },
    { id: 'photon', icon: '🔆', name: 'Particle nature of light: the photon',
      idea: 'The wave picture fails on three counts. It predicts that K_max should grow with intensity, that any frequency should work if the light is bright enough, and that there should be a time delay. Experiments show the opposite. Einstein proposed that light comes in packets of energy, called photons. A photon of frequency f carries energy E = hf and momentum p = h/λ = E/c, has zero rest mass, and moves at c in vacuum. Intensity decides how many photons arrive each second, not how much energy each one has. Photons are not deflected by electric or magnetic fields.',
      f: [['E = h f = h c / λ', 'energy of one photon'], ['p = E / c = h / λ', 'momentum of one photon'], ['N = P / (h f)', 'photons per second from a source of power P (all of the power carried by photons of one frequency)'], ['E (eV) = 1240 / λ (nm)', 'quick conversion for wavelengths in nanometre']],
      rules: [['The energy of a photon depends only on its frequency: E = hf', 'Doubling the intensity doubles the number of photons, not the energy of each.'],
        ['A photon interacts with one electron at a time and gives all its energy or none', 'In a collision with a free particle, total energy and total momentum are conserved.'],
        ['Photons are neutral: electric and magnetic fields do not deflect them', 'They can still push on matter by transferring momentum when absorbed or reflected.'],
        ['Photons have zero rest mass but carry momentum p = h/λ', 'A photon does not exist at rest; it always moves at c in vacuum.'],
        ['Shorter wavelength means more energy and more momentum per photon', 'Violet photons carry more energy than red ones (2023-24 Q3).']],
      hooks: [['“Brightness counts photons, colour sets the energy”', 'I counts photons per second; f fixes each photon’s energy.'], ['“Photon: E over c is p”', 'p = E/c = h/λ.']],
      mist: ['Thinking that the energy of one photon grows with intensity.', 'Using E = hf with f in MHz or λ in nm without converting.', 'Giving a photon a rest mass or an electric charge.'],
      board: 'Photon properties, and the idea that the wave theory cannot explain the observations (short answers). The photon-versus-electron relation was asked in 2023-24 Q18.', jee: 'Photons per second from power, photon energy in eV from wavelength, and momentum from wavelength.', sim: 'photon' },
    { id: 'einstein', icon: '⚡', name: 'Einstein’s photoelectric equation',
      idea: 'One photon gives all its energy to one electron. The electron spends φ_0 to get out of the metal, and whatever is left over becomes kinetic energy. Electrons that start deeper lose some energy on the way, so the equation gives the maximum kinetic energy. If hf is smaller than φ_0 no electron escapes. Combine it with eV_0 = K_max and V_0 becomes a straight-line function of the frequency: the slope is h/e for every metal.',
      f: [['h f = φ_0 + K_max', 'Einstein’s photoelectric equation'], ['K_max = h f − φ_0', 'maximum kinetic energy; positive only when hf > φ_0'], ['K_max = h (f − f_0)', 'the same, with φ_0 = h f_0'], ['e V_0 = h f − φ_0', 'stopping-potential form'], ['V_0 = (h f − φ_0) / e', 'V_0 is a straight line in f: slope h/e, intercept on the f axis f_0'], ['h = e × slope', 'Planck’s constant from the V_0–f graph, with the slope in V s']],
      rules: [['One photon gives its whole energy to one electron', 'At everyday intensities electrons do not collect energy from several photons.'],
        ['K_max rises linearly with f and does not depend on intensity', 'Intensity changes only the number of electrons.'],
        ['If hf < φ_0, there is no emission', 'A negative K_max in a calculation means no emission, not a negative energy.'],
        ['When the data is in eV use E (eV) = 1240 / λ (nm) and work entirely in eV', 'Change to joule only when a speed or the constant h itself is needed.'],
        ['Stopping potential in volts equals K_max in eV', 'This holds for the electron charge e. For another charge the numbers differ.'],
        ['Three surfaces at the same frequency: threshold above it gives no emission, equal to it gives emission with zero kinetic energy, below it gives emission with some kinetic energy', 'This is exactly the explanation asked in 2022-23 Q29.']],
      hooks: [['“Photon pays the toll, the change is kinetic energy”', 'hf = φ_0 + K_max.'], ['“Metals differ in the intercept, never in the slope”', 'All V_0–f lines are parallel with slope h/e.']],
      mist: ['Using the intensity (or the number of photons) in K_max = hf − φ_0.', 'Mixing joule and eV in the same line.', 'Treating K_max as zero at f = 0: the extended line has intercept −φ_0.'],
      board: 'Work function and threshold wavelength (2022-23 Q11), K_max and threshold from a photon energy (2022-23 Q30), the three-surface explanation (2022-23 Q29), and stopping potential from the photon energy (2024-25 Q30 IV).', jee: 'Stopping potential or threshold wavelength from two given wavelengths or frequencies, and the V_0–f slope. These appear in the JEE 2026 topic list.', sim: 'einstein' },
    { id: 'graphs', icon: '📈', name: 'Photoelectric graphs',
      idea: 'Three graphs carry most of the questions. The photocurrent against anode potential graph rises to a plateau (the saturation current) on the positive side and falls to zero at −V_0 on the negative side. The V_0 against f graph is a straight line that starts at the threshold frequency. The K_max against f graph is also a straight line, with slope h. Reading these graphs correctly is worth marks every year the chapter appears: check the Papers tab.',
      f: [['slope of V_0 – f line = h / e', 'about 4.14 × 10⁻¹⁵ V s with the constants used here'], ['slope of K_max – f line = h', 'in J s; in eV per hertz it is h / e'], ['f-intercept: f_0 = φ_0 / h', 'where the line meets the frequency axis'], ['V-intercept: − φ_0 / e', 'of the extended V_0–f line (not a measurable point; there is no emission below f_0)'], ['I_sat ∝ intensity', 'height of the plateau in the I–V graph']],
      rules: [['I–V graphs at the same frequency but different intensities: the same stopping potential and different plateau heights', 'The curve with the higher plateau is the brighter light.'],
        ['I–V graphs at the same intensity but different frequencies: different stopping potentials', 'The curve that reaches zero farther to the left has the higher frequency. Textbooks draw the same plateau for equal intensity; follow the question.'],
        ['In the I–V graph the stopping potential is on the negative side of the anode potential axis', 'The collector is then at a lower potential than the emitter and repels the electrons.'],
        ['The V_0–f line starts at f_0 on the frequency axis and every metal gives the same slope h/e', 'Different metals are parallel lines shifted along the f axis.'],
        ['For the K_max–f line the extension meets the K axis at −φ_0', 'Only the part above f_0 is real.'],
        ['Reading an unlabelled set of I–V curves: same left-hand end means same frequency, same plateau means same intensity', 'This is the logic of the 2024-25 Q30 I item.']],
      hooks: [['“Left end is colour, top is brightness”', 'Where the curve reaches zero shows frequency; how high it plateaus shows intensity.'], ['“Parallel lines, same h”', 'Different metals shift along f but keep the slope.']],
      mist: ['Drawing the stopping potential on the positive side of the axis.', 'Drawing different slopes for the V_0–f line of different metals.', 'Starting the V_0–f line from the origin instead of from f_0.'],
      board: 'Name the axes and draw I–V graphs for three frequencies or three intensities (2022-23 Q29 OR). Pick the curves that share intensity or frequency (2024-25 Q30 I).', jee: 'The stopping potential against frequency graph is a named JEE 2026 topic: find h, φ_0 or f_0 from the slope and intercept.', sim: 'graphs' },
    { id: 'debroglie', icon: '🌊', name: 'Matter waves: the de Broglie relation',
      idea: 'In 1924 de Broglie argued that if light can behave like a particle, particles should be able to behave like waves. A particle of momentum p has the wavelength λ = h/p. For a cricket ball, λ is about 10⁻³⁴ m, far too small to notice. For an electron accelerated through a hundred volts, λ is about 0.12 nm, similar to the spacing between atoms in a crystal, so the wave nature can be seen. Matter waves are not electromagnetic waves: they exist for neutral particles such as neutrons as well.',
      f: [['λ = h / p = h / (m v)', 'de Broglie wavelength of a particle'], ['p = √(2 m K)', 'momentum from the kinetic energy (speeds much smaller than c)'], ['λ = h / √(2 m K)', 'wavelength from the kinetic energy'], ['K = p² / (2 m)', 'kinetic energy from the momentum']],
      rules: [['Greater momentum means shorter wavelength: λ ∝ 1/p', 'Always check what is held equal in a comparison.'],
        ['Same kinetic energy: λ ∝ 1/√m. Same speed: λ ∝ 1/m. Same momentum: same λ', 'Read whether the question gives energy, speed or momentum.'],
        ['The wave nature shows up only when λ is comparable to the size of the obstacle or to atomic spacing', 'A cricket ball has λ of about 10⁻³⁴ m, so nothing is seen.'],
        ['Matter waves are not electromagnetic waves and exist for neutral particles too', 'They have no electric or magnetic field. The same formula λ = h/p applies to a photon, p = h/λ.'],
        ['A freely falling body speeds up, its momentum grows and its de Broglie wavelength decreases', 'This is 2024-25 Q16. A body at rest has no defined wavelength (it tends to infinity as p tends to 0).']],
      hooks: [['“Wave length is Planck over push”', 'λ = h/p: p is momentum, the push.'], ['“Tiny h, tiny wave, unless the mass is tiny too”', 'Only light particles have noticeable wavelengths.']],
      mist: ['Using λ = h/(mv) with the speed and a mass in grams without converting to kilogram.', 'Calling matter waves electromagnetic.', 'Assuming a heavier particle has a longer wavelength.'],
      board: 'de Broglie relation, why everyday objects show no wave nature, and short comparison questions (2024-25 Q16, 2023-24 Q18).', jee: 'Ratios of de Broglie wavelengths for the same energy, speed or potential difference, and what happens to λ as a charged particle accelerates in a uniform field.', sim: 'debroglie' },
    { id: 'dbnum', icon: '🔢', name: 'de Broglie wavelength of accelerated particles (numerical toolkit)',
      idea: 'A charge q accelerated from rest through a potential difference V gains kinetic energy K = qV. So λ = h/√(2mqV). For an electron this works out to about 1.23/√V nanometre. These short forms save time but are valid only when the speed is much smaller than c. A photon and an electron with the same wavelength have the same momentum, but the photon has far more energy.',
      f: [['λ = h / √(2 m q V)', 'charge q accelerated from rest through V'], ['λ_e = 1.23 / √V nm', 'electron through V volts (1.227 with more precise constants)'], ['λ_p = 0.0287 / √V nm', 'proton through V volts'], ['λ_α = 0.0102 / √V nm', 'alpha particle (mass 6.64 × 10⁻²⁷ kg, charge 2e) through V volts'], ['λ_e / λ_p = √(m_p / m_e)', 'at the same V: about 42.8, with the masses used here'], ['E_photon / K_electron = 2 m c λ / h', 'photon and electron of equal wavelength λ (2023-24 Q18)'], ['λ(t) = h / (m v_0 + q E t)', 'particle of charge q and mass m entering a uniform field E along its motion with speed v_0'], ['v = √(2 q V / m)', 'speed gained from rest through V']],
      rules: [['Use λ = 1.23/√V nm only for an electron', 'For a proton the constant is smaller by about 43, for an alpha particle by about 120.'],
        ['At the same voltage the lighter particle has the longer wavelength, and a larger charge gives a shorter wavelength', 'λ ∝ 1/√(mq) at the same V.'],
        ['A particle of charge q gains kinetic energy qV: K = eV for an electron or proton, 2eV for an alpha particle', 'Working in eV makes the numbers simple.'],
        ['The non-relativistic formulas hold only when K is much smaller than the rest energy (0.511 MeV for an electron)', 'For electrons beyond about 20 kV the formula is off by more than about 1 percent.'],
        ['Photon and electron of the same λ have the same momentum h/λ', 'Their energies differ: E_photon is greater than K_electron by the factor 2mcλ/h.'],
        ['In a uniform electric field along its motion a charged particle speeds up, so its λ decreases with time', 'If the field is against the motion the particle slows and λ increases.']],
      hooks: [['“Electron: one point two three over root V, in nanometre”', 'λ_e = 1.23/√V nm.'], ['“Heavy and charged, short waves”', 'λ ∝ 1/√(mq) at fixed V.']],
      mist: ['Using 1.23/√V nm for a proton or alpha particle.', 'Forgetting the factor 2 in the charge of an alpha particle.', 'Putting V in the formula after the energy is already in electron-volts of a different charge.'],
      board: 'Minimum de Broglie wavelength of the photoelectron (2024-25 Q17) and the photon-electron relation (2023-24 Q18).', jee: 'JEE 2026 data lists the ratio of electron and proton wavelengths and the wavelength of a particle accelerating in a uniform field.', sim: 'debroglie' },
    { id: 'dg', icon: '🔭', name: 'Davisson–Germer experiment (enrichment, beyond CBSE 2025-26)',
      idea: 'Davisson and Germer fired electrons at a nickel crystal and measured how many scattered at each angle. The strongest scattered beam appeared for 54 V electrons at 50 degrees. Treating the surface rows of atoms as a diffraction grating of spacing d = 0.215 nm gives λ = d sin φ = 0.165 nm. The de Broglie formula for a 54 V electron gives 0.167 nm. The agreement confirmed that electrons behave as waves. This experiment is not in the CBSE 2025-26 syllabus text, so treat it as background.',
      f: [['d sin φ = n λ', 'strong scattering from rows of atoms of spacing d at scattering angle φ (enrichment, beyond CBSE 2025-26)'], ['λ = 1.23 / √V nm', 'de Broglie value for 54 V: 0.167 nm (enrichment, beyond CBSE 2025-26)']],
      rules: [['The peak intensity was at 54 V and 50 degrees for a nickel crystal', 'These numbers belong to that particular crystal and setup (enrichment, beyond CBSE 2025-26).'],
        ['The measured wavelength 0.165 nm matched the de Broglie value 0.167 nm', 'The close match is what confirmed the hypothesis (enrichment, beyond CBSE 2025-26).'],
        ['Electron diffraction is the basis of electron microscopes', 'A fast electron has a very short wavelength, which allows a fine resolution (enrichment, beyond CBSE 2025-26).']],
      hooks: [['“Fifty-four volts, fifty degrees, nickel”', 'The numbers of the experiment (enrichment, beyond CBSE 2025-26).'], ['“Waves diffract, so electrons are waves”', 'The diffraction pattern is the evidence (enrichment, beyond CBSE 2025-26).']],
      mist: ['Quoting the experiment as an answer to a syllabus question that asks only for the de Broglie relation.', 'Mixing up the scattering angle with the angle in Bragg’s law for deep crystal planes.'],
      board: 'Not in the CBSE 2025-26 syllabus wording. Know the idea only if your teacher includes it.', jee: 'Occasional conceptual use of the 54 V, 50 degrees result; mainly background.', sim: 'debroglie' }
  ];

  /* ------------------------------------------------------------------ simulations */
  var SIMS = [
    { id: 'pe', icon: '💡', title: 'Photoelectric effect lab', desc: 'Change the metal, wavelength, intensity and collector voltage. Watch the electrons, the I–V graph and the worked numbers.' },
    { id: 'einstein', icon: '⚡', title: 'Einstein’s equation graphs', desc: 'K_max and V_0 against frequency for one or two metals: slope h, intercept −φ_0 and threshold f_0.' },
    { id: 'photon', icon: '🔆', title: 'Photon energy and momentum', desc: 'Pick a wavelength and a beam power: photon energy, momentum and how many photons arrive each second.' },
    { id: 'debroglie', icon: '🌊', title: 'de Broglie wavelength', desc: 'Electron, proton, alpha particle or a cricket ball: wavelength on a log scale against atomic spacing.' },
    { id: 'threshold', icon: '🧲', title: 'Work function and threshold table', desc: 'Eight metals against one photon energy: which emit, with K_max and thresholds.' },
    { id: 'graphs', icon: '📉', title: 'Reading photoelectric graphs', desc: 'Three I–V curves for different intensities or different frequencies, with the stopping potentials worked out.' }
  ];
  var S = { pm: 2, pl: 300, pi: 5, pv: 0, em: 2, eb: 5, ef: 10, eg: 'K', hl: 550, hp: 1, dp: 0, dx: 2, ds: 20, tl: 300, gm: 'int', gf: 9, gf1: 8, gd: 1.5 };
  var state = { tab: 'start', topic: 'dual', sim: 'pe' }, raf = 0, phase = 0;

  function pills(name, items, cur, cls) { return items.map(function (x) { return '<button type="button" class="oc-pill ' + (cls || '') + '" data-pill="' + name + '" data-v="' + x[0] + '" aria-pressed="' + (String(x[0]) === String(cur)) + '">' + x[1] + '</button>'; }).join(''); }
  function slider(k, label, min, max, step, unit) { return '<label class="oc-mono" style="font-size:12px;display:flex;gap:10px;align-items:center;margin:6px 0;flex-wrap:wrap">' + label + '<input type="range" data-k="' + k + '" min="' + min + '" max="' + max + '" step="' + step + '" value="' + S[k] + '" style="flex:1;min-width:140px;max-width:320px"><b data-show="' + k + '">' + S[k] + '</b>' + (unit || '') + '</label>'; }
  function canvas(id, h) { return '<canvas id="' + id + '" style="width:100%;height:' + h + 'px;background:#fff;border:1px solid var(--line);border-radius:14px;display:block;touch-action:none"></canvas>'; }
  function ctx2d(id) { var c = $('#' + id); if (!c) return null; var d = window.devicePixelRatio || 1, w = c.clientWidth, h = c.clientHeight; if (c.width !== Math.round(w * d)) { c.width = Math.round(w * d); c.height = Math.round(h * d); } var g = c.getContext('2d'); g.setTransform(d, 0, 0, d, 0, 0); g.clearRect(0, 0, w, h); return { g: g, w: w, h: h, c: c }; }
  function arrow(g, x1, y1, x2, y2, col, wd) { var a = Math.atan2(y2 - y1, x2 - x1), hl = Math.min(10, Math.hypot(x2 - x1, y2 - y1) * 0.4); g.strokeStyle = g.fillStyle = col; g.lineWidth = wd || 2; g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke(); g.beginPath(); g.moveTo(x2, y2); g.lineTo(x2 - hl * Math.cos(a - 0.4), y2 - hl * Math.sin(a - 0.4)); g.lineTo(x2 - hl * Math.cos(a + 0.4), y2 - hl * Math.sin(a + 0.4)); g.closePath(); g.fill(); }
  function rerender() { var b = $('#simbody'); if (b) { b.innerHTML = SIM[state.sim].html(); SIM[state.sim].update(); } }
  /* graph frame: returns pixel mappers; box b = {l,t,r,b}; xt and yt are tick lists; axes cross at (0,0) when it is inside the range */
  function axes(g, b, xr, yr, xt, yt, xl, yl) {
    var X = function (x) { return b.l + (x - xr[0]) / (xr[1] - xr[0]) * (b.r - b.l); }, Y = function (y) { return b.b - (y - yr[0]) / (yr[1] - yr[0]) * (b.b - b.t); };
    g.font = '11px sans-serif'; g.lineWidth = 1; g.strokeStyle = '#ece8dc'; g.fillStyle = '#5b6785'; g.textAlign = 'center';
    xt.forEach(function (x) { g.beginPath(); g.moveTo(X(x), b.t); g.lineTo(X(x), b.b); g.stroke(); g.fillText(String(x), X(x), b.b + 14); });
    g.textAlign = 'right'; yt.forEach(function (y) { g.beginPath(); g.moveTo(b.l, Y(y)); g.lineTo(b.r, Y(y)); g.stroke(); g.fillText(String(y), b.l - 5, Y(y) + 4); });
    g.strokeStyle = '#14213d'; g.lineWidth = 1.6; g.beginPath(); g.moveTo(b.l, b.t); g.lineTo(b.l, b.b); g.lineTo(b.r, b.b); g.stroke();
    if (xr[0] < 0 && xr[1] > 0) { g.beginPath(); g.moveTo(X(0), b.t); g.lineTo(X(0), b.b); g.stroke(); }
    if (yr[0] < 0 && yr[1] > 0) { g.beginPath(); g.moveTo(b.l, Y(0)); g.lineTo(b.r, Y(0)); g.stroke(); }
    g.fillStyle = '#14213d'; g.font = 'bold 11px sans-serif'; g.textAlign = 'right'; g.fillText(xl, b.r, b.b + 28); g.textAlign = 'left'; g.fillText(yl, b.l + 4, b.t - 5);
    return { X: X, Y: Y };
  }
  var SIM = {};

  /* 1 · photoelectric effect lab */
  function peNums() { var phi = METALS[S.pm][1], E = phE(S.pl), emit = E > phi; return { phi: phi, E: E, emit: emit, K: emit ? E - phi : 0, name: METALS[S.pm][0] }; }
  function peCurrent(V, n) { if (!n.emit) return 0; if (V >= 0) return S.pi; if (V <= -n.K) return 0; return S.pi * (1 + V / n.K); }
  function drawTube() {
    var X = ctx2d('cv-pe'); if (!X) return; var g = X.g, W = X.w, Hh = X.h, n = peNums(), xe = W * 0.2, xc = W * 0.8, i;
    g.fillStyle = '#f3f6fb'; g.strokeStyle = '#8a93ad'; g.lineWidth = 2; g.beginPath(); g.rect(14, 44, W - 28, 120); g.fill(); g.stroke();
    g.fillStyle = '#5b6785'; g.font = '11px sans-serif'; g.textAlign = 'center'; g.fillText('evacuated glass tube', W / 2, 60);
    g.fillStyle = '#14213d'; g.fillRect(xe - 4, 70, 8, 80); g.fillRect(xc - 4, 70, 8, 80);
    g.font = 'bold 12px sans-serif'; g.fillText('emitter (' + n.name + ')', xe, 182); g.fillText('collector', xc, 182);
    g.fillStyle = S.pv > 0 ? '#e5484d' : S.pv < 0 ? '#2a6be0' : '#5b6785'; g.fillText(S.pv > 0 ? 'collector at + potential' : S.pv < 0 ? 'collector at − potential' : 'collector at 0 V', xc, 200);
    /* light rays hit the emitter face that looks toward the collector */
    var col = wlCol(S.pl); g.strokeStyle = col; g.fillStyle = col; g.lineWidth = 2;
    for (i = 0; i < 3; i++) { var yy = 82 + i * 22; g.strokeStyle = col; g.fillStyle = col; var s = (phase * 0.6 + i / 3) % 1; arrow(g, xe + 66 - 6 * i + 0 * s, 8 + i * 0 - 0, xe + 6, yy, col, 1.6); }
    g.fillStyle = col; g.font = '11px sans-serif'; g.textAlign = 'left'; g.fillText('light ' + S.pl + ' nm (' + wlName(S.pl) + ')', xe + 70, 16);
    /* electrons */
    if (n.emit) {
      var cnt = S.pi, x0 = xe + 8, x1 = xc - 8;
      for (i = 0; i < cnt; i++) {
        var r = (i + 1) / cnt, s2 = (phase * 0.35 + i / cnt) % 1, reach = S.pv >= 0 || r * n.K > -S.pv, u = reach ? s2 : Math.min(1, r * n.K / Math.abs(S.pv)) * Math.sin(Math.PI * s2);
        var ex = x0 + u * (x1 - x0), ey = 76 + (i % 5) * 17 + (Math.floor(i / 5) % 2) * 6;
        g.fillStyle = reach ? '#2a6be0' : '#9aa6c7'; g.beginPath(); g.arc(ex, ey, 5, 0, 6.2832); g.fill(); g.fillStyle = '#fff'; g.font = 'bold 9px sans-serif'; g.textAlign = 'center'; g.fillText('−', ex, ey + 3);
      }
    } else { g.fillStyle = '#b42318'; g.font = 'bold 12px sans-serif'; g.textAlign = 'center'; g.fillText('no emission', W / 2, 108); g.font = '11px sans-serif'; g.fillText('photon ' + n.E.toFixed(2) + ' eV < φ₀ = ' + n.phi + ' eV', W / 2, 126); }
    /* external circuit: emitter - ammeter - battery - collector */
    g.strokeStyle = '#14213d'; g.lineWidth = 2; var by = 232, bx = W / 2; g.beginPath(); g.moveTo(xe, 150); g.lineTo(xe, by); g.lineTo(xe + 30, by); g.moveTo(xe + 52, by); g.lineTo(bx - 12, by); g.moveTo(bx + 12, by); g.lineTo(xc, by); g.lineTo(xc, 150); g.stroke();
    g.beginPath(); g.arc(xe + 41, by, 11, 0, 6.2832); g.stroke(); g.fillStyle = '#14213d'; g.font = 'bold 11px sans-serif'; g.textAlign = 'center'; g.fillText('A', xe + 41, by + 4);
    var posRight = S.pv >= 0; g.lineWidth = 3; g.beginPath(); g.moveTo(bx - 12, by - (posRight ? 6 : 12)); g.lineTo(bx - 12, by + (posRight ? 6 : 12)); g.stroke(); g.beginPath(); g.moveTo(bx + 12, by - (posRight ? 12 : 6)); g.lineTo(bx + 12, by + (posRight ? 12 : 6)); g.stroke();
    g.font = '11px sans-serif'; g.fillStyle = '#5b6785'; g.fillText('battery ' + (S.pv === 0 ? '0' : Math.abs(S.pv).toFixed(1)) + ' V', bx, by + 26); g.fillText('long line = + terminal', bx, by + 38);
  }
  SIM.pe = {
    html: function () { return '<div class="oc-ctl"><label>Metal</label>' + pills('pm', METALS.map(function (m, i) { return [i, m[0] + ' ' + m[1]]; }), S.pm, 'or') + '</div>' + slider('pl', 'wavelength λ (nm)', 200, 700, 5) + slider('pi', 'photon rate (relative; at one frequency this is the intensity)', 1, 10, 1) + slider('pv', 'collector voltage (V)', -5, 3, 0.1) + canvas('cv-pe', 282) + canvas('cv-pi', 230) + '<div class="oc-out" id="o-pe"></div>'; },
    update: function () {
      var o = $('#o-pe'), n = peNums(), X = ctx2d('cv-pi'); if (!o || !X) return; drawTube();
      var g = X.g, W = X.w, Hh = X.h, A = axes(g, { l: 40, t: 20, r: W - 14, b: Hh - 34 }, [-5, 3], [0, 10], [-5, -4, -3, -2, -1, 0, 1, 2, 3], [0, 2, 4, 6, 8, 10], 'collector voltage (V)', 'photocurrent (relative)'), v;
      g.strokeStyle = '#2a6be0'; g.lineWidth = 3; g.beginPath(); for (v = -5; v <= 3.001; v += 0.05) { var px = A.X(v), py = A.Y(peCurrent(v, n)); if (v === -5) g.moveTo(px, py); else g.lineTo(px, py); } g.stroke();
      if (n.emit) { g.setLineDash([4, 4]); g.strokeStyle = '#e5484d'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(A.X(-n.K), A.Y(0)); g.lineTo(A.X(-n.K), A.Y(10)); g.stroke(); g.setLineDash([]); g.fillStyle = '#e5484d'; g.font = 'bold 11px sans-serif'; g.textAlign = 'left'; g.fillText('−V₀ = −' + n.K.toFixed(2) + ' V', Math.min(A.X(-n.K) + 4, W - 110), A.Y(9.3)); }
      g.fillStyle = '#f59f00'; g.beginPath(); g.arc(A.X(S.pv), A.Y(peCurrent(S.pv, n)), 6, 0, 6.2832); g.fill();
      var f = C / (S.pl * 1e-9), I = peCurrent(S.pv, n), why;
      if (!n.emit) why = 'No photoelectrons, so the photocurrent is zero at every voltage. Raise the frequency (shorten λ below λ₀ = ' + sci(lam0Of(n.phi), 3) + ' nm) or choose a metal with a smaller φ₀.';
      else if (S.pv >= 0) why = 'The collector is at or above the emitter potential: every emitted electron is collected, so the current is the saturation value (' + S.pi + ' units).';
      else if (S.pv <= -n.K) why = 'The collector is at ' + S.pv.toFixed(1) + ' V, at or below −V₀. Even the fastest electron (K<sub>max</sub> = ' + n.K.toFixed(2) + ' eV) turns back, so the current is zero. In the picture the grey electrons return.';
      else why = 'The retarding voltage turns back electrons with K below ' + (-S.pv).toFixed(1) + ' eV and passes the faster ones, so the current has fallen to ' + I.toFixed(1) + ' units. (Teaching model: the real curve is smoother near the knee.)';
      o.innerHTML = '<div class="oc-eq">Photon: hf = hc/λ = (6.63 × 10⁻³⁴ × 3 × 10⁸) / (' + S.pl + ' × 10⁻⁹) = <b>' + sci(H * C / (S.pl * 1e-9), 3) + ' J = ' + n.E.toFixed(2) + ' eV</b> (f = ' + sci(f, 3) + ' Hz)</div>' +
        '<div class="oc-eq" style="margin-top:6px">' + n.name + ': φ₀ = ' + n.phi + ' eV, f₀ = φ₀/h = ' + sci(f0Of(n.phi), 3) + ' Hz, λ₀ = hc/φ₀ = ' + sci(lam0Of(n.phi), 3) + ' nm. ' + (n.emit ? 'K<sub>max</sub> = hf − φ₀ = ' + n.E.toFixed(2) + ' − ' + n.phi + ' = <b>' + n.K.toFixed(2) + ' eV</b>, so V₀ = <b>' + n.K.toFixed(2) + ' V</b>.' : 'hf = ' + n.E.toFixed(2) + ' eV is less than φ₀: <b>no emission</b>.') + '</div>' +
        '<p class="oc-small" style="margin:8px 0 0">' + why + '</p><p class="oc-small">Electrons travel from the emitter to the collector, so conventional current flows the other way round the outside circuit. Light colours: violet-purple is ultraviolet (not visible), the rainbow colours are 400 to 700 nm, dark red is infrared. Work functions are typical textbook values. Constants: h = 6.63 × 10⁻³⁴ J s, c = 3 × 10⁸ m/s, e = 1.6 × 10⁻¹⁹ C.</p>';
    }
  };

  /* 2 · Einstein equation graphs */
  SIM.einstein = {
    html: function () { return '<div class="oc-ctl"><label>Metal A (solid)</label>' + pills('em', METALS.map(function (m, i) { return [i, m[0] + ' ' + m[1]]; }), S.em, 'or') + '</div><div class="oc-ctl"><label>Metal B (dashed)</label>' + pills('eb', [[-1, 'none']].concat(METALS.map(function (m, i) { return [i, m[0] + ' ' + m[1]]; })), S.eb, 'or') + '</div><div class="oc-ctl"><label>Plot</label>' + pills('eg', [['K', 'K<sub>max</sub> (eV)'], ['V', 'stopping potential V₀ (V)']], S.eg) + '</div>' + slider('ef', 'frequency f (× 10¹⁴ Hz)', 2, 15, 0.1) + canvas('cv-ei', 300) + '<div class="oc-out" id="o-ei"></div>'; },
    update: function () {
      var o = $('#o-ei'), X = ctx2d('cv-ei'); if (!o || !X) return; var g = X.g, W = X.w, Hh = X.h, slopeU = H / QE * 1e14, kv = S.eg === 'K';   /* eV per 10^14 Hz */
      var A = axes(g, { l: 40, t: 20, r: W - 14, b: Hh - 34 }, [0, 16], [-6, 5], [0, 2, 4, 6, 8, 10, 12, 14, 16], [-6, -4, -2, 0, 2, 4], 'f (× 10¹⁴ Hz)', kv ? 'K_max (eV)' : 'V₀ (V)');
      function line(idx, dash, col) {
        if (idx < 0) return; var phi = METALS[idx][1], f0 = f0Of(phi) / 1e14;
        g.strokeStyle = col; g.lineWidth = 3; g.setLineDash(dash ? [8, 5] : []); g.beginPath(); g.moveTo(A.X(f0), A.Y(0)); g.lineTo(A.X(16), A.Y(slopeU * 16 - phi)); g.stroke();
        g.lineWidth = 1.5; g.setLineDash([2, 4]); g.beginPath(); g.moveTo(A.X(0), A.Y(-phi)); g.lineTo(A.X(f0), A.Y(0)); g.stroke(); g.setLineDash([]);
        g.fillStyle = col; g.beginPath(); g.arc(A.X(f0), A.Y(0), 4, 0, 6.2832); g.fill(); g.font = 'bold 11px sans-serif'; g.textAlign = 'left'; g.fillText(METALS[idx][0], A.X(f0) + 5, A.Y(0) - 7); g.textAlign = 'right'; g.fillText('−φ₀ (' + METALS[idx][0] + ')', A.X(0) + 78, A.Y(-phi) + (dash ? 14 : -4));
      }
      line(S.eb, true, '#1a8f5a'); line(S.em, false, '#2a6be0');
      var phi = METALS[S.em][1], f = S.ef, E = H * f * 1e14 / QE, K = E - phi, em = K > 0;
      g.fillStyle = em ? '#f59f00' : '#b42318'; g.beginPath(); g.arc(A.X(f), A.Y(em ? K : 0), 6, 0, 6.2832); g.fill();
      g.strokeStyle = '#f59f00'; g.setLineDash([3, 3]); g.lineWidth = 1; g.beginPath(); g.moveTo(A.X(f), A.Y(0)); g.lineTo(A.X(f), A.Y(em ? K : 0)); g.stroke(); g.setLineDash([]);
      o.innerHTML = '<div class="oc-eq">f = ' + f + ' × 10¹⁴ Hz: hf = 6.63 × 10⁻³⁴ × ' + f + ' × 10¹⁴ = <b>' + sci(H * f * 1e14, 3) + ' J = ' + E.toFixed(2) + ' eV</b>. Metal A (' + METALS[S.em][0] + '): φ₀ = ' + phi + ' eV, f₀ = ' + sci(f0Of(phi) / 1e14, 3) + ' × 10¹⁴ Hz.</div><div class="oc-eq" style="margin-top:6px">' + (em ? 'K<sub>max</sub> = hf − φ₀ = ' + E.toFixed(2) + ' − ' + phi + ' = <b>' + K.toFixed(2) + ' eV</b>, so V₀ = <b>' + K.toFixed(2) + ' V</b>.' : 'hf is below φ₀: <b>no emission</b>, so no point on the real line (the dot sits on the axis).') + '</div>' +
        '<p class="oc-small" style="margin:8px 0 0">Slope of the solid line: h/e = 4.14 × 10⁻¹⁵ V s, which is ' + slopeU.toFixed(3) + ' ' + (kv ? 'eV' : 'V') + ' per 10¹⁴ Hz for every metal, so the two lines are parallel. The line meets the f axis at f₀ and its dotted extension meets the vertical axis at −φ₀. Only the solid part (above f₀) is physical. With the constants used here, h = e × slope = 1.6 × 10⁻¹⁹ × ' + sci(H / QE, 3) + ' = 6.63 × 10⁻³⁴ J s.</p>';
    }
  };

  /* 3 · photon energy and momentum */
  function drawPhoton() {
    var X = ctx2d('cv-ph'); if (!X) return; var g = X.g, W = X.w, Hh = X.h, l = S.hl, col = wlCol(l), i;
    var gx = 20, gw = W - 40; g.font = '11px sans-serif'; g.textAlign = 'center';
    for (i = 0; i < gw; i++) { var ln = 100 + i / gw * 900; g.fillStyle = wlCol(ln); g.globalAlpha = ln < 400 || ln > 700 ? 0.35 : 1; g.fillRect(gx + i, 30, 2, 18); } g.globalAlpha = 1;
    var mx = gx + (l - 100) / 900 * gw; g.fillStyle = '#14213d'; g.beginPath(); g.moveTo(mx, 52); g.lineTo(mx - 6, 62); g.lineTo(mx + 6, 62); g.closePath(); g.fill();
    g.fillStyle = '#5b6785'; g.fillText('100 nm', gx + 16, 24); g.fillText('400', gx + 300 / 900 * gw, 24); g.fillText('700', gx + 600 / 900 * gw, 24); g.fillText('1000 nm', gx + gw - 16, 24);
    var cyc = 18 + (l - 100) / 900 * 62, amp = 22, y0 = 130, x;                     /* schematic: wavelength drawn in proportion, not to scale in metres */
    g.strokeStyle = col; g.lineWidth = 2.5; g.beginPath(); for (x = 20; x <= W - 40; x += 2) { var yy = y0 + amp * Math.sin(2 * Math.PI * (x - phase * 30) / cyc); if (x === 20) g.moveTo(x, yy); else g.lineTo(x, yy); } g.stroke();
    arrow(g, W - 80, y0 + 44, W - 18, y0 + 44, '#14213d', 2.5); g.fillStyle = '#14213d'; g.textAlign = 'right'; g.fillText('motion of the photons', W - 86, y0 + 48);
    var nd = Math.round(4 + S.hp * 3); g.fillStyle = col; for (i = 0; i < nd; i++) { var px = ((i / nd + phase * 0.12) % 1) * (W - 60) + 20; g.beginPath(); g.arc(px, y0 - 40, 3.5, 0, 6.2832); g.fill(); }
    g.fillStyle = '#5b6785'; g.textAlign = 'left'; g.fillText('dots: photon rate; wave: schematic', 20, Hh - 10);
  }
  SIM.photon = {
    html: function () { return slider('hl', 'wavelength λ (nm)', 100, 1000, 10) + slider('hp', 'beam power P (mW)', 0.1, 10, 0.1) + canvas('cv-ph', 200) + '<div class="oc-out" id="o-ph"></div>'; },
    update: function () {
      var o = $('#o-ph'); if (!o) return; drawPhoton(); var l = S.hl * 1e-9, E = H * C / l, Ee = E / QE, p = H / l, N = S.hp * 1e-3 / E, f = C / l;
      o.innerHTML = '<div class="oc-eq">' + wlName(S.hl) + ' photon, f = c/λ = ' + sci(f, 3) + ' Hz. E = hf = hc/λ = (6.63 × 10⁻³⁴ × 3 × 10⁸) / (' + S.hl + ' × 10⁻⁹) = <b>' + sci(E, 3) + ' J = ' + Ee.toFixed(2) + ' eV</b></div>' +
        '<div class="oc-eq" style="margin-top:6px">Momentum p = h/λ = 6.63 × 10⁻³⁴ / (' + S.hl + ' × 10⁻⁹) = <b>' + sci(p, 3) + ' kg m/s</b> (check: E/c = ' + sci(E / C, 3) + ').</div>' +
        '<div class="oc-eq" style="margin-top:6px">Beam power P = ' + S.hp + ' mW = ' + sci(S.hp * 1e-3, 2) + ' W gives N = P/(hf) = ' + sci(S.hp * 1e-3, 2) + ' / ' + sci(E, 3) + ' = <b>' + sci(N, 3) + ' photons per second</b>. Double the power and N doubles, but E and p of each photon stay the same.</div>' +
        '<p class="oc-small">The colour strip marks ultraviolet below 400 nm and infrared above 700 nm (conventional edges). A photon of 100 nm is far in the ultraviolet. The simulation assumes all the beam power is carried by photons of this single wavelength.</p>';
    }
  };

  /* 4 · de Broglie wavelength */
  function dbNums() {
    var p = PART[S.dp], r = {}; r.p = p;
    if (p.ch) { r.V = Math.pow(10, S.dx); r.K = p.q * QE * r.V; r.mom = Math.sqrt(2 * p.m * r.K); r.v = r.mom / p.m; } else { r.v = S.ds; r.mom = p.m * r.v; r.K = 0.5 * p.m * r.v * r.v; }
    r.lam = H / r.mom; return r;
  }
  function drawRuler() {
    var X = ctx2d('cv-db'); if (!X) return; var g = X.g, W = X.w, Hh = X.h, n = dbNums(), lo = -36, hi = -6, L = 24, R = W - 24, i;
    var px = function (lg) { return L + (lg - lo) / (hi - lo) * (R - L); };
    g.fillStyle = 'rgba(26,143,90,0.18)'; g.fillRect(px(-11), 56, px(-9) - px(-11), 40); g.fillStyle = '#1a8f5a'; g.font = '10px sans-serif'; g.textAlign = 'center'; g.fillText('atomic spacing', px(-10), 108); g.fillText('(0.01 to 1 nm)', px(-10), 120);
    g.strokeStyle = '#14213d'; g.lineWidth = 2; g.beginPath(); g.moveTo(L, 76); g.lineTo(R, 76); g.stroke(); g.font = '10px sans-serif'; g.fillStyle = '#5b6785';
    for (i = -35; i <= -5; i += 5) { g.beginPath(); g.moveTo(px(i), 70); g.lineTo(px(i), 82); g.stroke(); g.fillText('10' + String(i).split('').map(function (c) { return SUP[c]; }).join(''), px(i), 140); }
    g.fillStyle = '#c2410c'; g.fillText('nucleus ~10⁻¹⁵ m', Math.max(px(-15), 60), 160); g.fillText('visible light ~5 × 10⁻⁷ m', Math.min(px(-6.3), W - 60), 180); g.strokeStyle = '#c2410c'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(px(-15), 76); g.lineTo(px(-15), 150); g.moveTo(px(-6.3), 76); g.lineTo(px(-6.3), 170); g.stroke();
    var lg = Math.log10(n.lam), x = Math.max(L, Math.min(R, px(lg))); arrow(g, x, 24, x, 70, '#e5484d', 3); g.fillStyle = '#e5484d'; g.font = 'bold 12px sans-serif'; g.textAlign = x > W - 90 ? 'right' : x < 90 ? 'left' : 'center'; g.fillText('λ = ' + sci(n.lam, 3) + ' m', x, 18);
    g.fillStyle = '#5b6785'; g.font = '10px sans-serif'; g.textAlign = 'left'; g.fillText('log scale of wavelength (m): each tick is a factor of 10⁵', 24, Hh - 8);
  }
  SIM.debroglie = {
    html: function () { var p = PART[S.dp]; return '<div class="oc-ctl"><label>Particle</label>' + pills('dp', PART.map(function (x, i) { return [i, x.n]; }), S.dp, 'or') + '</div>' + (p.ch ? slider('dx', 'accelerating voltage V = 10^x volt: x =', 0, 4, 0.05) : slider('ds', 'speed v (m/s)', 1, 100, 1)) + canvas('cv-db', 200) + '<div class="oc-out" id="o-db"></div>'; },
    update: function () {
      var o = $('#o-db'); if (!o) return; drawRuler(); var n = dbNums(), p = n.p, lam = n.lam, cmp = '', note;
      if (p.ch) {
        cmp = '<div class="oc-eq" style="margin-top:6px">At this same voltage: λ<sub>electron</sub> / λ<sub>proton</sub> = √(m<sub>p</sub> / m<sub>e</sub>) = ' + (Math.sqrt(1.67e-27 / ME)).toFixed(1) + ', so the electron’s wavelength is ' + (Math.sqrt(1.67e-27 / ME)).toFixed(1) + ' times the proton’s. The alpha particle (charge 2e, mass 6.64 × 10⁻²⁷ kg) has λ ∝ 1/√(mq) and is shorter still.</div>';
        o.innerHTML = '<div class="oc-eq">V = 10^' + S.dx + ' = <b>' + sci(n.V, 3) + ' V</b>. K = qV = ' + p.q + ' × 1.6 × 10⁻¹⁹ × ' + sci(n.V, 3) + ' = ' + sci(n.K, 3) + ' J = ' + sci(p.q * n.V, 3) + ' eV; v = p/m = ' + sci(n.v, 3) + ' m/s = ' + (n.v / C).toFixed(4) + ' c.</div>' +
          '<div class="oc-eq" style="margin-top:6px">λ = h / √(2 m q V) = 6.63 × 10⁻³⁴ / √(2 × ' + sci(p.m, 3) + ' × ' + sci(p.q * QE, 3) + ' × ' + sci(n.V, 3) + ') = <b>' + sci(lam, 3) + ' m = ' + len(lam) + '</b></div>' + cmp;
        note = n.v / C > 0.1 ? 'The speed is above 0.1 c, so the non-relativistic formula is losing accuracy (about 0.5 percent in momentum at 10 kV for an electron).' : 'The speed is well below c, so the non-relativistic formulas are good here.';
      } else {
        o.innerHTML = '<div class="oc-eq">p = m v = 0.15 × ' + S.ds + ' = <b>' + sci(n.mom, 3) + ' kg m/s</b> (K = ½ m v² = ' + sci(n.K, 3) + ' J)</div><div class="oc-eq" style="margin-top:6px">λ = h / p = 6.63 × 10⁻³⁴ / ' + sci(n.mom, 3) + ' = <b>' + sci(lam, 3) + ' m</b></div>';
        note = 'Compare this with a nucleus (about 10⁻¹⁵ m): the ball’s wavelength is about 10¹⁹ times smaller. No obstacle is small enough to show its wave nature.';
      }
      var near = lam > 1e-11 && lam < 1e-9;
      o.innerHTML += '<p class="oc-small" style="margin:8px 0 0">' + (near ? 'This wavelength is comparable to atomic spacing in a crystal, so a crystal could diffract such particles (the idea behind the Davisson–Germer experiment, enrichment, beyond CBSE 2025-26).' : lam >= 1e-9 ? 'Longer than atomic spacing: waves this long would show diffraction only on much larger structures.' : 'Much shorter than atomic spacing: no ordinary crystal would show diffraction at this wavelength.') + ' ' + note + ' Masses used: m<sub>e</sub> = 9.1 × 10⁻³¹ kg, m<sub>p</sub> = 1.67 × 10⁻²⁷ kg.</p>';
    }
  };

  /* 5 · work function and threshold table */
  SIM.threshold = {
    html: function () { return slider('tl', 'wavelength λ (nm)', 100, 700, 5) + canvas('cv-th', 280) + '<div class="oc-out" id="o-th"></div>'; },
    update: function () {
      var o = $('#o-th'), X = ctx2d('cv-th'); if (!o || !X) return; var g = X.g, W = X.w, E = phE(S.tl), mx = 7, L = 44, R = W - 16, i;
      var px = function (e) { return L + e / mx * (R - L); }; g.font = '11px sans-serif'; g.textAlign = 'center'; g.fillStyle = '#5b6785'; g.strokeStyle = '#ece8dc';
      for (i = 0; i <= 7; i++) { g.beginPath(); g.moveTo(px(i), 14); g.lineTo(px(i), 248); g.stroke(); g.fillText(i, px(i), 262); } g.fillText('energy (eV)', (L + R) / 2, 276);
      METALS.forEach(function (m, k) { var y = 20 + k * 28, ok = E > m[1]; g.fillStyle = ok ? '#1a8f5a' : '#e5484d'; g.globalAlpha = 0.75; g.fillRect(L, y, px(m[1]) - L, 18); g.globalAlpha = 1; g.fillStyle = '#14213d'; g.textAlign = 'right'; g.font = 'bold 12px sans-serif'; g.fillText(m[0], L - 6, y + 13); g.textAlign = 'left'; g.font = '11px sans-serif'; g.fillStyle = '#fff'; if (px(m[1]) - L > 36) g.fillText(m[1] + ' eV', L + 4, y + 13); });
      var ex = Math.min(px(E), R); g.strokeStyle = wlCol(S.tl); g.lineWidth = 3; g.beginPath(); g.moveTo(ex, 10); g.lineTo(ex, 248); g.stroke(); g.fillStyle = '#14213d'; g.font = 'bold 11px sans-serif'; g.textAlign = ex > W - 120 ? 'right' : 'left'; g.fillText('photon ' + E.toFixed(2) + ' eV', ex + (ex > W - 120 ? -4 : 4), 12);
      o.innerHTML = '<div class="oc-eq">λ = ' + S.tl + ' nm (' + wlName(S.tl) + '): photon energy hf = hc/λ = <b>' + E.toFixed(2) + ' eV</b>. A bar is green when the photon energy is larger than φ₀ (emission) and red when it is smaller (none).</div><div class="oc-scroll"><table class="oc-tbl"><tr><th>Metal</th><th>φ₀ (eV)</th><th>f₀ (10¹⁴ Hz)</th><th>λ₀ (nm)</th><th>At this λ</th></tr>' + METALS.map(function (m) { var ok = E > m[1]; return '<tr><td><b>' + m[0] + '</b></td><td>' + m[1] + '</td><td>' + (f0Of(m[1]) / 1e14).toFixed(2) + '</td><td>' + Math.round(lam0Of(m[1])) + '</td><td>' + (ok ? 'emits, K<sub>max</sub> = ' + (E - m[1]).toFixed(2) + ' eV' : 'no emission') + '</td></tr>'; }).join('') + '</table></div><p class="oc-small">Work functions are typical textbook values; books differ in the second decimal place (platinum is quoted as 5.63 and 5.65 eV). The threshold wavelength is hc/φ₀ with hc = 6.63 × 10⁻³⁴ × 3 × 10⁸ J m, about 1243 eV nm.</p>';
    }
  };

  /* 6 · reading photoelectric graphs */
  SIM.graphs = {
    html: function () { return '<div class="oc-ctl"><label>Compare</label>' + pills('gm', [['int', 'same frequency, different intensity'], ['frq', 'same intensity, different frequency']], S.gm) + '</div>' + (S.gm === 'int' ? slider('gf', 'frequency f (× 10¹⁴ Hz), sodium φ₀ = 2.75 eV', 7, 15, 0.1) : slider('gf1', 'lowest frequency f₁ (× 10¹⁴ Hz)', 7, 11, 0.1) + slider('gd', 'step between frequencies (× 10¹⁴ Hz)', 0.5, 2.5, 0.1)) + canvas('cv-gr', 270) + '<div class="oc-out" id="o-gr"></div>'; },
    update: function () {
      var o = $('#o-gr'), X = ctx2d('cv-gr'); if (!o || !X) return; var g = X.g, W = X.w, Hh = X.h, phi = 2.75, kf = H / QE * 1e14, cs = ['#2a6be0', '#1a8f5a', '#e5484d'], cur = [], rows = '', k, v;
      if (S.gm === 'int') { [1, 2, 3].forEach(function (m, i) { cur.push({ lab: 'I' + m, V0: kf * S.gf - phi, sat: m * 2, col: cs[i] }); }); } else { [0, 1, 2].forEach(function (i) { var f = S.gf1 + i * S.gd; cur.push({ lab: 'f' + (i + 1), f: f, V0: kf * f - phi, sat: 4, col: cs[i] }); }); }
      var A = axes(g, { l: 40, t: 20, r: W - 14, b: Hh - 34 }, [-5, 3], [0, 7], [-5, -4, -3, -2, -1, 0, 1, 2, 3], [0, 1, 2, 3, 4, 5, 6, 7], 'anode potential (V)', 'photocurrent (relative)');
      cur.forEach(function (c, i) { g.strokeStyle = c.col; g.lineWidth = 3; g.beginPath(); for (v = -5; v <= 3.001; v += 0.05) { var cu = v >= 0 ? c.sat : v <= -c.V0 ? 0 : c.sat * (1 + v / c.V0), px = A.X(v), py = A.Y(cu); if (v === -5) g.moveTo(px, py); else g.lineTo(px, py); } g.stroke(); g.fillStyle = c.col; g.font = 'bold 12px sans-serif'; g.textAlign = 'left'; if (S.gm === 'int') g.fillText(c.lab, A.X(3) - 24, A.Y(c.sat) - 6); else g.fillText(c.lab, A.X(-c.V0) - 20, A.Y(0) - 6); });
      rows = cur.map(function (c) { return '<tr><td><b style="color:' + c.col + '">' + c.lab + '</b></td><td>' + (S.gm === 'int' ? S.gf + ' × 10¹⁴ Hz' : c.f.toFixed(1) + ' × 10¹⁴ Hz') + '</td><td>' + c.sat / 2 + ' (relative)</td><td>' + (kf * (S.gm === 'int' ? S.gf : c.f)).toFixed(2) + ' eV</td><td>' + c.V0.toFixed(2) + ' V</td></tr>'; }).join('');
      o.innerHTML = '<div class="oc-scroll"><table class="oc-tbl"><tr><th>Curve</th><th>Frequency</th><th>Intensity</th><th>hf</th><th>V₀ = hf/e − φ₀/e</th></tr>' + rows + '</table></div><p class="oc-small" style="margin:8px 0 0">' + (S.gm === 'int' ? 'All three curves reach zero at the same −V₀ (same frequency), and the plateau height is proportional to the intensity: I₃ > I₂ > I₁.' : 'The curve of the highest frequency reaches zero farthest to the left (largest V₀): f₃ > f₂ > f₁. The plateaus are drawn equal because the intensity is the same; this follows the textbook picture. In an exact model equal power at higher frequency means fewer photons.') + ' Check: for the metal sodium (φ₀ = 2.75 eV, f₀ = ' + sci(f0Of(2.75) / 1e14, 3) + ' × 10¹⁴ Hz) V₀ = (h/e) f − 2.75 with h/e = 4.14 × 10⁻¹⁵ V s. Straight rising lines are a teaching model.</p>';
    }
  };

  function loop() {
    var ok = state.tab === 'sims' && ((state.sim === 'pe' && $('#cv-pe')) || (state.sim === 'photon' && $('#cv-ph'))); if (!ok) { raf = 0; return; }
    phase += 0.04; if (state.sim === 'pe') drawTube(); else drawPhoton();
    raf = requestAnimationFrame(loop);
  }

  /* ------------------------------------------------------------------ past papers and other tabs */
  var KEY = 'Dual Nature of Radiation & Matter';
  var ANA = (function () { try { return JSON.parse($('#oc-ana').textContent); } catch (e) { return null; } })();
  var FMT = { MCQ: 'Multiple choice', AR: 'Assertion–reason', SA: 'Short answer', CASE: 'Case-based', LA: 'Long answer' };

  function renderStart() {
    var ce = ANA && ANA.jee[KEY];
    $('#kpis').innerHTML = [[T.length, 'topics'], [T.reduce(function (a, t) { return a + t.f.length; }, 0), 'formulas'], [SIMS.length, 'simulations'], [ce ? ce.n : '–', 'JEE 2026 questions']].map(function (k) { return '<div class="oc-kpi"><b>' + k[0] + '</b><span>' + k[1] + '</span></div>'; }).join('');
    $('#p-start').innerHTML = '<h2 class="oc-sec">How to study this chapter</h2><p class="oc-lead">Dual Nature of Radiation and Matter is short and numerical, and it rewards a clear picture of the experiment. In the three CBSE sample papers it carried 8, 4 and 7 marks, in objective, short and case-based questions: check the Papers tab. The syllabus asks for the photoelectric effect and its experimental study, Einstein’s equation and the photon, and de Broglie’s matter waves. The Davisson–Germer experiment is not in the syllabus wording here and is marked enrichment.</p>' +
      '<ol class="oc-steps"><li><b>The photoelectric experiment.</b> What changes with intensity and what with frequency. Use the photoelectric lab.</li>' +
      '<li><b>Why waves fail and the photon.</b> E = hf and p = h/λ. Use the photon lab.</li>' +
      '<li><b>Einstein’s equation.</b> hf = φ₀ + K_max, threshold, stopping potential. Use the Einstein graphs and the threshold table.</li>' +
      '<li><b>The graphs.</b> I–V curves and the V₀–f line. Use the graph reader until you can say which curve is which.</li>' +
      '<li><b>Matter waves.</b> λ = h/p, and λ = 1.23/√V nm for an electron. Use the de Broglie lab.</li></ol>' +
      '<h3 class="oc-sub">Six facts to know cold</h3><div class="oc-grid oc-g3">' + [['h f = φ₀ + K_max', 'Einstein’s equation: one photon, one electron'], ['e V₀ = K_max', 'stopping potential gives the maximum kinetic energy'], ['f₀ = φ₀ / h', 'no emission below the threshold, whatever the intensity'], ['E = hf, p = h/λ', 'photon energy and momentum'], ['λ = h / p', 'de Broglie wavelength of any particle'], ['λ_e = 1.23/√V nm', 'electron through V volts']].map(function (x) { return '<div class="oc-card"><div class="oc-big" style="font-size:20px">' + x[0] + '</div><p>' + esc(x[1]) + '</p></div>'; }).join('') + '</div>' +
      '<div class="oc-two" style="margin-top:16px"><div class="oc-card"><span class="oc-chip ok">CBSE board</span><h3 style="margin-top:8px">Facts, graphs and numericals</h3><p>The sample papers asked about the effect of intensity and frequency, an Einstein-equation numerical (threshold or stopping potential), the I–V graph and a de Broglie wavelength. Learn the observations, draw the graphs with the right labels, and keep E (eV) = 1240/λ (nm) ready.</p></div>' +
      '<div class="oc-card"><span class="oc-chip vio">JEE Main</span><h3 style="margin-top:8px">Numerical and graph based</h3><p>' + (ce ? 'JEE Main 2026 had ' + ce.n + ' questions on this chapter, ' + ce.e + ' easy, ' + ce.m + ' medium and ' + ce.h + ' hard. Topics seen include ' + esc(ce.topics.join('; ')) + '. Practise ratios of λ for different particles and slopes of the V₀–f graph.' : 'Practise ratios of λ for different particles and slopes of the V₀–f graph.') + '</p></div></div>' +
      '<p class="oc-small">Official syllabus wording checked against the CBSE 2025-26 Class 12 Physics (042) curriculum PDF: dual nature of radiation, photoelectric effect, Hertz and Lenard’s observations; Einstein’s photoelectric equation, particle nature of light; experimental study of the photoelectric effect; matter waves, wave nature of particles, de Broglie relation.</p>';
  }
  function renderFormulas() {
    $('#p-formulas').innerHTML = '<h2 class="oc-sec">Formula sheet</h2><p class="oc-lead">Every formula in the chapter on one page, with when to use it. Items marked enrichment are beyond the CBSE 2025-26 wording. Print it or copy it into your formula notebook.</p><div class="oc-scroll"><table class="oc-tbl"><tr><th>Topic</th><th>Formula</th><th>Use it when / notes</th></tr>' +
      T.map(function (t) { return t.f.map(function (f, i) { return '<tr><td>' + (i ? '' : '<b>' + t.icon + ' ' + esc(t.name) + '</b>') + '</td><td class="oc-mono" style="font-weight:600;color:var(--navy)">' + ocTex(f[0]) + '</td><td>' + tx(f[1]) + '</td></tr>'; }).join(''); }).join('') + '</table></div>' +
      '<h3 class="oc-sub">Work functions used in this chapter</h3><div class="oc-scroll"><table class="oc-tbl"><tr><th>Metal</th><th>φ₀ (eV)</th><th>f₀ (× 10¹⁴ Hz)</th><th>λ₀ (nm)</th></tr>' + METALS.map(function (m) { return '<tr><td><b>' + m[0] + '</b></td><td>' + m[1] + '</td><td>' + (f0Of(m[1]) / 1e14).toFixed(2) + '</td><td>' + Math.round(lam0Of(m[1])) + '</td></tr>'; }).join('') + '</table></div><p class="oc-small">Typical textbook values; books differ in the second decimal place. Use the number the question gives.</p>' +
      '<h3 class="oc-sub">Constants and units</h3><div class="oc-grid oc-g4">' + [['h', '6.63 × 10⁻³⁴ J s'], ['c', '3 × 10⁸ m/s'], ['e', '1.6 × 10⁻¹⁹ C'], ['m_e', '9.1 × 10⁻³¹ kg'], ['m_p', '1.67 × 10⁻²⁷ kg'], ['1 eV', '1.6 × 10⁻¹⁹ J'], ['hc', 'about 1240 eV nm (1243 with these constants)'], ['h / e', '4.14 × 10⁻¹⁵ V s']].map(function (c) { return '<div class="oc-card"><b class="oc-mono">' + tx(c[0]) + '</b><p>' + c[1] + '</p></div>'; }).join('') + '</div><div class="oc-btns" style="margin-top:14px"><button type="button" class="oc-btn ghost" onclick="window.print()">🖨️ Print this sheet</button></div>';
  }

  function renderPapers() {
    if (!ANA) { $('#p-papers').innerHTML = '<p class="oc-lead">Past-paper data is not available right now.</p>'; return; }
    var ce = ANA.jee[KEY], L = ANA.links, comp = ANA.papers.map(function (p) { return p.marks; }), lo = Math.min.apply(null, comp), hi = Math.max.apply(null, comp);
    var html = '<h2 class="oc-sec">Past papers: where Chapter 11 marks come from</h2><p class="oc-lead">The official CBSE Physics sample papers 2022-23 to 2024-25, read question by question, and all ' + ANA.shifts + ' shifts of JEE Main 2026.</p><div class="oc-grid oc-g4">' +
      '<div class="oc-card"><span class="oc-chip ok">CBSE</span><div class="oc-big" style="margin-top:8px">' + ANA.unit + '</div><p>marks for Units VII and VIII (Chapters 11, 12 and 13 together); CBSE gives one figure</p></div>' +
      '<div class="oc-card"><span class="oc-chip ok">CBSE sample papers</span><div class="oc-big" style="margin-top:8px">' + (lo === hi ? lo : lo + '–' + hi) + '</div><p>marks from Chapter 11 per paper (our planner estimates about ' + ANA.est + ')</p></div>' +
      (ce ? '<div class="oc-card"><span class="oc-chip vio">JEE Main 2026</span><div class="oc-big" style="margin-top:8px">' + ce.n + '</div><p>Dual Nature questions of ' + ANA.phys + ' physics questions, in ' + ce.shifts + ' of ' + ANA.shifts + ' shifts (' + esc(ce.tier) + ')</p></div>' : '') +
      (ce ? '<div class="oc-card"><span class="oc-chip vio">Difficulty</span><div class="oc-big" style="margin-top:8px">' + ce.e + '/' + ce.m + '/' + ce.h + '</div><p>easy / medium / hard in JEE 2026; January ' + ce.jan + ', April ' + ce.apr + '</p></div>' : '') + '</div>';
    html += '<h3 class="oc-sub">📝 Every Chapter 11 question in the CBSE sample papers</h3><div class="oc-scroll"><table class="oc-tbl"><tr><th>Paper</th><th>Q</th><th>Marks</th><th>Type</th><th>What it asked</th></tr>' +
      ANA.papers.map(function (p) { return p.rows.length ? p.rows.map(function (r) { return '<tr><td><a href="' + p.url + '" target="_blank" rel="noopener">' + esc(p.label) + '</a></td><td>' + esc(r.q) + '</td><td style="text-align:center"><b>' + r.m + '</b></td><td>' + FMT[r.f] + '</td><td>' + esc(r.t) + '</td></tr>'; }).join('') : '<tr><td><a href="' + p.url + '" target="_blank" rel="noopener">' + esc(p.label) + '</a></td><td>–</td><td style="text-align:center">0</td><td>–</td><td>No question on this chapter in the sample paper</td></tr>'; }).join('') + '</table></div>' +
      '<p class="oc-small" style="margin-top:6px">Questions on hydrogen energy levels and spectra belong to Chapter 12 and are not tagged here (2022-23 Q12 and Q21, 2023-24 Q24); the first step of 2022-23 Q30 uses the hydrogen levels, but its answer is a photoelectric threshold, so it is tagged here. Marks of an internal-choice alternative are not counted in the per-paper totals. The 2021-22 Term 2 paper did contain questions on this chapter, but it is not tagged here: the tagging covers the three CBSE sample papers 2022-23 to 2024-25, and the 2025-26 paper continues the 2024-25 scheme.</p>';
    html += '<h3 class="oc-sub">🔁 What came up in these papers</h3><ul class="oc-list">' +
      [['Einstein’s equation numericals: threshold wavelength, work function, stopping potential', '2022-23 Q11, Q29, Q30 and 2024-25 Q30.'], ['Photocurrent against anode potential: reading and drawing the graph', '2022-23 Q29 (OR) and 2024-25 Q30 (I).'], ['Effect of intensity and frequency (stopping potential, photocurrent)', '2023-24 Q3 and Q13, 2022-23 Q18.'], ['de Broglie wavelength: of the photoelectron, of a falling body, photon against electron', '2024-25 Q17 and Q16, 2023-24 Q18.']]
        .map(function (x) { return '<li class="oc-rule"><b>' + x[0] + '</b><span class="oc-small">' + esc(x[1]) + '</span></li>'; }).join('') + '</ul>';
    if (ce) {
      var mx = Math.max.apply(null, ce.pp) || 1;
      html += '<h3 class="oc-sub">📊 JEE Main 2026: Dual Nature across the shifts</h3><div style="display:flex;gap:4px;align-items:flex-end;height:90px;padding:8px;background:#fff;border:1px solid var(--line);border-radius:14px">' + ce.pp.map(function (n, i) { return '<div title="' + esc(ANA.shift_names[i] || '') + ': ' + n + '" style="flex:1;background:' + (n ? 'var(--or)' : '#eee8da') + ';height:' + Math.max(4, n / mx * 70) + 'px;border-radius:4px 4px 0 0"></div>'; }).join('') + '</div>' +
        '<p class="oc-small" style="margin-top:6px">Questions per shift.</p><div style="margin-top:6px">' + ce.topics.map(function (t) { return '<span class="oc-tag">' + esc(t) + '</span>'; }).join('') + '</div>';
    }
    html += '<h3 class="oc-sub">🏋️ Practise it</h3><div class="oc-grid oc-g3">' +
      '<a class="oc-card oc-tool" href="' + L.mock + '"><span class="oc-ico or">🧠</span><h3>EduPulse-JEE Mock Test Centre</h3><p>Full JEE Main papers and mocks with a confidence check. Your report shows each physics chapter separately.</p><span class="oc-go">Open mock tests →</span></a>' +
      '<a class="oc-card oc-tool" href="' + L.reinforce + '"><span class="oc-ico">🔁</span><h3>EduPulse Reinforcement</h3><p>Short daily sets from your mentor with a confidence check. Ask your mentor to assign practice on this chapter.</p><span class="oc-go">Open my reinforcement →</span></a>' +
      '<a class="oc-card oc-tool" href="' + L.pcm + '"><span class="oc-ico">📈</span><h3>Class 12 PCM Analytics</h3><p>Your marks against entrance routes, a chapter priority map and a study plan.</p><span class="oc-go">Open →</span></a>' +
      '<a class="oc-card oc-tool" href="' + L.map + '"><span class="oc-ico">∑</span><h3>JEE Main syllabus map</h3><p>Every chapter ranked by its 2026 questions, with key formulas.</p><span class="oc-go">Open →</span></a>' +
      '<a class="oc-card oc-tool" href="' + L.boards + '"><span class="oc-ico">📅</span><h3>CBSE Class 12 Boards planner</h3><p>Board dates, weightage, a syllabus gap check and a planner.</p><span class="oc-go">Open →</span></a></div><p class="oc-note">Mentors: assign an EduPulse Reinforcement set from the mentor view after a student finishes this chapter.</p>';
    $('#p-papers').innerHTML = html;
  }

  function renderExam() {
    $('#p-exam').innerHTML = '<h2 class="oc-sec">Exam strategy</h2><p class="oc-lead">Numericals here are short and repeatable, and the graphs are a reliable source of marks if you label them properly.</p><h3 class="oc-sub">What to be able to write from memory</h3><ol class="oc-steps">' +
      ['The four observations of the photoelectric experiment (intensity, frequency, threshold, instantaneous) and why the wave theory cannot explain them.', 'Einstein’s equation hf = φ_0 + K_max, with the meaning of each term, and e V_0 = K_max.', 'The I–V graph and the V_0–f graph, with axes named, V_0 marked on the negative side, and the slope h/e.', 'Photon: E = hf, p = h/λ, zero rest mass, not deflected by fields.', 'de Broglie: λ = h/p, and the short forms for an electron: λ = 1.23/√V nm.', 'E (eV) = 1240 / λ (nm), and f_0 = φ_0 / h, λ_0 = hc / φ_0.'].map(function (x) { return '<li>' + tx(x) + '</li>'; }).join('') + '</ol>' +
      '<div class="oc-two" style="margin-top:16px"><div class="oc-card"><span class="oc-chip ok">Board answers</span><ul class="oc-list" style="margin-top:10px">' +
      ['Write Einstein’s equation first, then substitute: marks go to the equation, the substitution and the unit.', 'In a graph answer, name both axes (anode potential and photocurrent) and mark −V_0 on the negative side.', 'For the three-surface explanation, compare the given frequency with each threshold frequency.', 'Keep eV for energies and convert to joule only for speeds or when asked.', 'When asked “why”, say what the photon does: one photon, one electron, all or nothing.'].map(function (t) { return '<li>✅ ' + tx(t) + '</li>'; }).join('') + '</ul></div>' +
      '<div class="oc-card"><span class="oc-chip vio">JEE Main</span><ul class="oc-list" style="margin-top:10px">' +
      ['Two-wavelength problems: subtract the two Einstein equations to eliminate φ_0.', 'Slope of V_0 against f is h/e; intercept on the f axis is f_0.', 'Ratio of de Broglie wavelengths: first decide whether energy, speed, momentum or voltage is the same.', 'Charged particle in a uniform field: p = m v_0 + qEt, so λ = h / p changes with time.'].map(function (t) { return '<li>⚡ ' + tx(t) + '</li>'; }).join('') + '</ul></div></div>' +
      '<h3 class="oc-sub">A three-day plan for this chapter</h3><div class="oc-grid oc-g2">' + [['Day 1', 'Topics 1 to 4: the experiment, the photon, Einstein’s equation. Photoelectric lab and Einstein graphs. Five threshold and stopping-potential numericals.'], ['Days 2 and 3', 'Topics 5 to 7: graphs, de Broglie, accelerated particles; skip the enrichment topic if short of time. Graph reader and de Broglie lab, then the past-paper questions.']].map(function (w) { return '<div class="oc-card"><span class="oc-chip or">' + w[0] + '</span><p style="margin-top:8px;color:var(--ink)">' + tx(w[1]) + '</p></div>'; }).join('') + '</div>';
  }

  function renderTopics() {
    var t = T.filter(function (x) { return x.id === state.topic; })[0], sims = [t.sim, t.sim2].filter(Boolean).map(function (id) { return SIMS.filter(function (s) { return s.id === id; })[0]; });
    $('#p-topics').innerHTML = '<div class="oc-chbar">' + T.map(function (x, i) { return '<button type="button" class="oc-chbtn" data-topic="' + x.id + '" aria-pressed="' + (x.id === state.topic) + '">' + x.icon + ' ' + (i + 1) + '. ' + esc(x.name) + '</button>'; }).join('') + '</div>' +
      '<div class="oc-card"><span class="oc-chip">Topic ' + (T.indexOf(t) + 1) + ' of ' + T.length + '</span><h2 class="oc-sec" style="margin-top:8px">' + t.icon + ' ' + esc(t.name) + '</h2><p style="margin:6px 0 0;max-width:820px">' + tx(t.idea) + '</p>' + sims.map(function (sim) { return '<button type="button" class="oc-btn or" style="margin:12px 8px 0 0" data-opensim="' + sim.id + '">🧪 Open the ' + esc(sim.title) + '</button>'; }).join('') + '</div>' +
      '<h3 class="oc-sub">∑ Formulas</h3><div class="oc-scroll"><table class="oc-tbl"><tr><th>Formula</th><th>Notes</th></tr>' + t.f.map(function (f) { return '<tr><td class="oc-mono" style="font-weight:600;color:var(--navy)">' + ocTex(f[0]) + '</td><td>' + tx(f[1]) + '</td></tr>'; }).join('') + '</table></div>' +
      '<h3 class="oc-sub">📏 Thumb rules, with the exception</h3><ul class="oc-list">' + t.rules.map(function (r) { return '<li class="oc-rule"><b>' + tx(r[0]) + '</b><span class="exc">' + tx(r[1]) + '</span></li>'; }).join('') + '</ul>' +
      '<h3 class="oc-sub">🧠 How to remember it</h3><div class="oc-grid oc-g2">' + t.hooks.map(function (h) { return '<div class="oc-hook"><b>' + tx(h[0]) + '</b><span>' + tx(h[1]) + '</span></div>'; }).join('') + '</div>' +
      '<h3 class="oc-sub">⚠️ Mistakes examiners see most</h3><ul class="oc-list oc-mist">' + t.mist.map(function (m) { return '<li><b>Avoid:</b> ' + tx(m) + '</li>'; }).join('') + '</ul>' +
      '<div class="oc-two" style="margin-top:18px"><div class="oc-card"><span class="oc-chip ok">Board focus</span><p style="margin-top:8px;color:var(--ink)">' + tx(t.board) + '</p></div><div class="oc-card"><span class="oc-chip vio">JEE focus</span><p style="margin-top:8px;color:var(--ink)">' + tx(t.jee) + '</p></div></div>' +
      '<div class="oc-btns" style="margin-top:16px">' + (T.indexOf(t) > 0 ? '<button type="button" class="oc-btn ghost" data-topic="' + T[T.indexOf(t) - 1].id + '">← Previous topic</button>' : '') + (T.indexOf(t) < T.length - 1 ? '<button type="button" class="oc-btn ghost" data-topic="' + T[T.indexOf(t) + 1].id + '">Next topic →</button>' : '') + '</div>';
  }

  function renderSims() {
    var cur = SIMS.filter(function (s) { return s.id === state.sim; })[0];
    $('#p-sims').innerHTML = '<h2 class="oc-sec">Simulations</h2><p class="oc-lead">Predict first, then move the slider. Each simulation covers an idea that appeared in the CBSE sample papers or the JEE data.</p><div class="oc-grid oc-g3 oc-simgrid">' +
      SIMS.map(function (s) { return '<button type="button" class="oc-card" data-sim="' + s.id + '" style="text-align:left;font-family:inherit;' + (s.id === state.sim ? 'border:2px solid var(--or);' : '') + '"><h3>' + s.icon + ' ' + esc(s.title) + '</h3><p>' + esc(s.desc) + '</p></button>'; }).join('') + '</div>' +
      '<div class="oc-sim" id="simbox" style="margin-top:16px"><div class="oc-simhead"><div><h3 style="font-size:22px">' + cur.icon + ' ' + esc(cur.title) + '</h3><p class="oc-small" style="margin:4px 0 0">' + esc(cur.desc) + '</p></div></div><div id="simbody">' + SIM[cur.id].html() + '</div></div>';
    requestAnimationFrame(function () { SIM[cur.id].update(); if (!raf) raf = requestAnimationFrame(loop); });
  }

  function renderCards() {
    var cards = [];
    T.forEach(function (t) { t.hooks.forEach(function (h) { cards.push([t.name, 'Memory hook', h[0], h[1]]); }); t.rules.forEach(function (r) { cards.push([t.name, 'Thumb rule', r[0], 'Watch out: ' + r[1]]); }); t.f.forEach(function (f) { cards.push([t.name, 'Formula', 'Formula: ' + f[1], f[0]]); }); });
    $('#p-cards').innerHTML = '<h2 class="oc-sec">Memory cards</h2><p class="oc-lead">' + cards.length + ' cards. Say the answer, then tap to flip. Formula cards show the meaning first: recall the formula.</p><div class="oc-grid oc-g3">' + cards.map(function (x) {
      return '<div class="oc-flip" tabindex="0" role="button" aria-label="Flip card"><div class="oc-flip-in"><div class="oc-face"><small>' + tx(x[1]) + ' · ' + tx(x[0]) + '</small><b style="font-family:Fraunces,serif;font-size:17px;color:var(--navy)">' + tx(x[2]) + '</b></div><div class="oc-face back"><small>Answer</small><span>' + tx(x[3]) + '</span></div></div></div>'; }).join('') + '</div>';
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
      if (['dp', 'gm'].indexOf(d.pill) > -1) return rerender();
      $$('[data-pill="' + d.pill + '"]').forEach(function (x) { x.setAttribute('aria-pressed', String(x.dataset.v === d.v)); }); return SIM[state.sim].update();
    }
  });
  document.addEventListener('input', function (e) {
    var k = e.target.dataset && e.target.dataset.k; if (!k) return; S[k] = +e.target.value; var s = $('[data-show="' + k + '"]'); if (s) s.textContent = S[k];
    SIM[state.sim].update();
  });
  document.addEventListener('keydown', function (e) { if ((e.key === 'Enter' || e.key === ' ') && e.target.classList && e.target.classList.contains('oc-flip')) { e.preventDefault(); e.target.classList.toggle('on'); } });
  window.addEventListener('resize', function () { if (state.tab === 'sims') SIM[state.sim].update(); });

  renderStart();
  var h = (location.hash || '').slice(1).split('-');
  if (h[0] === 'topics' && T.some(function (t) { return t.id === h[1]; })) state.topic = h[1];
  if (h[0] === 'sims' && SIMS.some(function (s) { return s.id === h[1]; })) state.sim = h[1];
  show(['start', 'topics', 'formulas', 'sims', 'papers', 'cards', 'exam'].indexOf(h[0]) > -1 ? h[0] : 'start', false);
})();
