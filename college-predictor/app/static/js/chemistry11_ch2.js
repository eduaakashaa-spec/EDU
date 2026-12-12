/* Chemistry Studio (Class 11) · Chapter 2 · Structure of Atom (members).
   Topics, formula sheet, six simulations, exam weight, memory cards and exam strategy. Static data; nothing is stored or sent.
   Syllabus (CBSE 2025-26, Class XI Chemistry, Unit 2, 9 marks): discovery of electron, proton and neutron, atomic number, isotopes and isobars;
   Thomson’s model and its limitations; Rutherford’s model and its limitations; Bohr’s model and its limitations; concept of shells and subshells;
   dual nature of matter and light; de Broglie’s relationship; Heisenberg uncertainty principle; concept of orbitals; quantum numbers; shapes of
   s, p and d orbitals; Aufbau principle, Pauli’s exclusion principle and Hund’s rule; electronic configuration of atoms; stability of half-filled
   and completely filled orbitals. Anything beyond the syllabus and the rationalised NCERT chapter that JEE Main tests is labelled JEE.
   Constants used: h = 6.626 × 10⁻³⁴ J s, c = 3.00 × 10⁸ m s⁻¹, m_e = 9.109 × 10⁻³¹ kg, e = 1.602 × 10⁻¹⁹ C, N_A = 6.022 × 10²³ mol⁻¹,
   Bohr energy 2.18 × 10⁻¹⁸ J (13.6 eV), Bohr radius 52.9 pm, Rydberg constant 1.097 × 10⁷ m⁻¹ (109 677 cm⁻¹). Apostrophes use ’. */
(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  var esc = function (s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); };
  var rich = function (s) { return esc(s).replace(/_\{([^}]+)\}/g, '<sub>$1</sub>').replace(/_([A-Za-z0-9]+)/g, '<sub>$1</sub>'); };
  var SUP = { '-': '⁻', '+': '⁺', 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹' };
  function supn(n) { return String(n).split('').map(function (c) { return SUP[c]; }).join(''); }
  function sci(x, d) {
    d = d == null ? 3 : d; if (!isFinite(x)) return '∞'; if (Math.abs(x) < 1e-300) return '0';
    var a = Math.abs(x), p = Math.floor(Math.log10(a)), m = x / Math.pow(10, p);
    if (Math.abs(+m.toFixed(d - 1)) >= 10) { p += 1; m = x / Math.pow(10, p); }
    if (p >= -2 && p <= 4) return String(+x.toPrecision(d)).replace('-', '−');
    return (m.toFixed(d - 1) + ' × 10' + supn(p)).replace('-', '−');
  }
  function f3(x) { if (!isFinite(x)) return '∞'; var a = Math.abs(x); if (a !== 0 && (a < 1e-3 || a >= 1e5)) return sci(x, 3); return String(+x.toPrecision(3)).replace('-', '−'); }
  var H = 6.626e-34, CL = 3.00e8, ME = 9.109e-31, QE = 1.602e-19, NA = 6.022e23, EB = 2.18e-18, A0 = 52.9;
  function chem(s) { var tx = '\\mathrm{' + window.ocToTex(s) + '}'; return '<span class="oc-tex" data-tex="' + tx.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;') + '">' + esc(s) + '</span>'; }
  /* a formula row: [text, note, type]; type 'c' = chemical equation, 't' = a key fact in words, otherwise maths */
  function fx(f) { return f[2] === 'c' ? chem(f[0]) : f[2] === 't' ? rich(f[0]) : ocTex(f[0]); }

  /* ------------------------------------------------------------------ topics */
  var T = [
    { id: 'particles', icon: '🔋', name: 'Discovery of the electron, proton and neutron',
      idea: 'In a cathode ray discharge tube (gas at very low pressure, very high voltage) a stream of particles flows from the cathode to the anode. These cathode rays travel in straight lines, carry negative charge and behave the same whatever the gas or the cathode material: they are electrons, a part of every atom. J. J. Thomson bent them with electric and magnetic fields and measured their charge-to-mass ratio. Millikan’s oil drop experiment then gave the charge, so the mass followed. Rays going the other way (canal rays or anode rays) are positive ions of the gas; the lightest, from hydrogen, is the proton. In 1932 Chadwick bombarded beryllium with α particles and found electrically neutral particles slightly heavier than protons: neutrons.',
      f: [['e / m_e = 1.758820 × 10¹¹ C kg⁻¹', 'Thomson’s charge-to-mass ratio of the electron: the deflection is larger for a larger charge and a smaller mass'],
        ['e = 1.602 × 10⁻¹⁹ C', 'Millikan’s oil drop experiment: every charge on a drop was a whole-number multiple of this value'],
        ['m_e = e / (e / m_e) = 9.109 × 10⁻³¹ kg', 'mass of the electron from the two measurements'],
        ['m_p = 1.6726 × 10⁻²⁷ kg ≈ 1836 m_e', 'proton: charge +1.602 × 10⁻¹⁹ C'],
        ['m_n = 1.6749 × 10⁻²⁷ kg', 'neutron: no charge, slightly heavier than the proton'],
        ['Be-9 + α (He-4) → C-12 + neutron', 'Chadwick (1932): the neutral radiation from beryllium hit by α particles was a stream of neutrons', 't']],
      rules: [['The e/m of cathode rays is the same for every gas and every cathode', 'The e/m of canal (anode) rays is not: it depends on the gas, because the particles are positive ions of that gas.'],
        ['Cathode rays need low pressure and a very high voltage', 'At ordinary pressure the gas does not conduct. The rays themselves are invisible; they are seen where they hit a fluorescent coating.'],
        ['The proton is about 1836 times as heavy as the electron', 'So almost all the mass of an atom is in the nucleus.'],
        ['The neutron is the last of the three to be found because it carries no charge', 'Electric and magnetic fields do not bend it.']],
      hooks: [['“Thomson ratio, Millikan charge, divide for mass”', 'e/m from Thomson, e from Millikan, m = e ÷ (e/m).'], ['“Cathode rays: same everywhere. Canal rays: depend on the gas”', 'Electrons are universal; positive ions are not.']],
      mist: ['Saying the e/m of anode rays is the same for every gas.', 'Saying cathode rays are positive.', 'Giving the neutron a charge, or making it lighter than the proton.'],
      board: 'Describe the cathode ray experiment and list the properties of cathode rays, explain how e/m, e and m of the electron were found, and compare the three particles.', jee: 'Charge-to-mass ratios and masses of the particles, usually inside a larger question.', sim: 'dbg' },

    { id: 'models', icon: '🎯', name: 'Thomson and Rutherford models and their limitations',
      idea: 'Thomson pictured the atom as a uniform sphere of positive charge with electrons embedded in it (the plum pudding model): it explained why an atom is neutral, but not what Rutherford saw. Rutherford fired α particles at a very thin gold foil. Most went straight through, a few were deflected through small angles, and a very few (about 1 in 20 000) bounced back. So most of the atom is empty space, and all the positive charge and nearly all the mass sit in a tiny nucleus, with electrons moving around it. But a charged particle moving in a circle accelerates, and by classical theory it should radiate energy and spiral into the nucleus. Rutherford’s model could not explain why atoms are stable, nor how the electrons are arranged and what their energies are.',
      f: [['r(nucleus) ≈ 10⁻¹⁵ m, r(atom) ≈ 10⁻¹⁰ m', 'the atom is about 10⁵ times wider than its nucleus'],
        ['Most α particles pass straight through', 'most of the atom is empty space', 't'],
        ['A few are deflected; a very few bounce back', 'the positive charge is concentrated in a tiny, heavy nucleus that repels the positive α particle', 't'],
        ['r₀ = 2Ze² / (4πε₀ K)', 'JEE: distance of closest approach of an α particle of kinetic energy K to a nucleus of charge Ze']],
      rules: [['Thomson explains neutrality; Rutherford explains scattering', 'A uniform spread of positive charge could never turn an α particle back.'],
        ['The nucleus is tiny but holds almost all the mass', 'The volume of the atom is about 10¹⁵ times that of the nucleus.'],
        ['Rutherford’s model fails on stability and on spectra', 'An orbiting electron should radiate continuously and spiral in; and a continuous loss of energy would give a continuous, not a line, spectrum.'],
        ['The foil must be very thin', 'So that each α particle meets at most one nucleus.']],
      hooks: [['“Plum pudding versus solar system”', 'Thomson: charge spread out. Rutherford: charge in a tiny centre.'], ['“Most through, few bent, very few back”', 'The three observations, and empty space, tiny nucleus, heavy nucleus as the conclusions.']],
      mist: ['Saying Rutherford found that electrons are in fixed orbits: that was Bohr.', 'Saying the nucleus is small and light.', 'Leaving out the stability problem when asked for the limitations of Rutherford’s model.'],
      board: 'Observations and conclusions of the α-scattering experiment, and the limitations of the Thomson and Rutherford models.', jee: 'Statement questions on the models, and closest approach as a Physics-linked numerical.', sim: 'bohr' },

    { id: 'isotopes', icon: '🔖', name: 'Atomic number, mass number, isotopes and isobars',
      idea: 'The atomic number Z is the number of protons in the nucleus, and equals the number of electrons in a neutral atom. The mass number A is the number of protons plus neutrons (nucleons). An atom is written with A as a superscript and Z as a subscript on the left of the symbol. Isotopes have the same Z but different A, so they differ only in the number of neutrons; they have the same chemical properties because chemistry depends on electrons. Isobars have the same A but different Z, so they are different elements.',
      f: [['A = Z + number of neutrons', 'mass number; neutrons = A − Z'],
        ['number of electrons = Z − charge on the ion', 'Br⁻ with A = 80, Z = 35: 35 protons, 45 neutrons, 36 electrons'],
        ['Isotopes of hydrogen: protium ¹H, deuterium ²H (D), tritium ³H (T)', 'same Z = 1; 0, 1 and 2 neutrons; tritium is radioactive', 't'],
        ['Isotopes of carbon: ¹²C, ¹³C, ¹⁴C', '6 protons each; 6, 7 and 8 neutrons', 't'],
        ['Isobars: ¹⁴C and ¹⁴N; ⁴⁰Ar, ⁴⁰K and ⁴⁰Ca', 'same A, different Z, so different elements', 't'],
        ['JEE: isotones have the same number of neutrons', '¹⁴C and ¹⁶O both have 8 neutrons', 't']],
      rules: [['Isotopes have the same chemical properties', 'Only properties that depend on mass differ slightly, such as the rate of a reaction (heavy water reacts more slowly).'],
        ['Isobars are different elements with different chemistry', 'They only share the mass number.'],
        ['The atomic number, not the mass number, fixes the element', 'Every atom with 17 protons is chlorine, whether A is 35 or 37.'],
        ['For an ion change only the electrons', 'Protons and neutrons are the same as in the atom: Na⁺ has 11 protons, 12 neutrons (A = 23) and 10 electrons.']],
      hooks: [['“Isotopes: same Place (same Z, same place in the table)”', 'Isobars: same Bar of mass (same A).'], ['“A minus Z = neutrons”', 'The quickest count in the chapter.']],
      mist: ['Calling ¹⁴C and ¹⁴N isotopes.', 'Changing the number of protons when an ion forms.', 'Writing Z on top and A at the bottom.'],
      board: 'Find protons, neutrons and electrons for an atom or ion, and identify isotopes and isobars from symbols.', jee: 'Counting particles in species, isotones and isoelectronic species.', sim: 'config' },

    { id: 'waves', icon: '🌊', name: 'Wave nature of electromagnetic radiation',
      idea: 'Light is one kind of electromagnetic radiation: oscillating electric and magnetic fields at right angles to each other and to the direction of travel. All such waves travel in a vacuum at c = 3.00 × 10⁸ m s⁻¹. A wave is described by its wavelength λ, frequency ν and wavenumber (the number of wavelengths per unit length). In order of increasing frequency the spectrum runs radio, microwave, infrared, visible, ultraviolet, X-rays and γ-rays. The visible part is a small window from violet (about 400 nm) to red (about 750 nm). The wave picture explains diffraction and interference, but not black-body radiation or the photoelectric effect.',
      f: [['c = νλ', 'speed = frequency × wavelength: higher frequency, shorter wavelength'],
        ['wavenumber = 1 / λ', 'unit m⁻¹ or cm⁻¹; used for spectral lines'],
        ['ν = c / λ', 'red light of 750 nm: ν = 3.00 × 10⁸ / 7.50 × 10⁻⁷ = 4.00 × 10¹⁴ Hz; violet 400 nm: 7.50 × 10¹⁴ Hz'],
        ['1 nm = 10⁻⁹ m, 1 pm = 10⁻¹² m', 'convert to metres before using c = νλ'],
        ['Order: radio < microwave < infrared < visible < ultraviolet < X-ray < γ-ray', 'increasing frequency and energy, decreasing wavelength', 't']],
      rules: [['Frequency and wavelength move in opposite directions', 'Violet light has a shorter wavelength and a higher frequency than red light.'],
        ['The frequency of a wave is fixed by its source', 'When light enters glass its speed and wavelength change; its frequency does not.'],
        ['Radiation does not need a medium', 'Unlike sound, it travels through a vacuum.'],
        ['The wave model is incomplete', 'It fails for black-body radiation and the photoelectric effect, which need the particle (photon) picture.']],
      hooks: [['“Raging Martians Invaded Venus Using X-ray Guns”', 'radio, microwave, infrared, visible, ultraviolet, X-ray, γ-ray: rising frequency.'], ['“VIBGYOR from short to long”', 'Violet has the shortest visible wavelength, red the longest.']],
      mist: ['Leaving the wavelength in nm when using c = νλ.', 'Saying red light has more energy than violet.', 'Confusing wavenumber (1/λ) with frequency.'],
      board: 'Calculate the frequency, wavelength or wavenumber of a radiation and arrange the regions of the spectrum.', jee: 'Unit conversion inside energy and wavelength calculations.', sim: 'photo' },

    { id: 'planck', icon: '💡', name: 'Planck’s quantum theory and the photoelectric effect',
      idea: 'Planck proposed that atoms emit or absorb energy only in discrete packets called quanta, each of energy E = hν. For light a quantum is a photon. Einstein used this to explain the photoelectric effect: when light falls on a metal, electrons are ejected only if the frequency is at least a threshold value ν₀ that depends on the metal. Below ν₀ no electron comes out however bright the light. Above it, electrons come out at once, the number of electrons depends on the intensity, and their kinetic energy depends on the frequency. One photon gives all its energy to one electron: part removes the electron (the work function hν₀) and the rest is kinetic energy. So light behaves both as a wave and as a stream of particles.',
      f: [['E = hν = hc / λ', 'energy of one photon; h = 6.626 × 10⁻³⁴ J s'],
        ['E(N photons) = N hν', 'energy carried by N photons, or by one mole of photons with N = N_A'],
        ['hν = hν₀ + (1/2) m_e v²', 'Einstein’s photoelectric equation: photon energy = work function + kinetic energy of the electron'],
        ['W₀ = hν₀ = hc / λ₀', 'work function from the threshold frequency or threshold wavelength'],
        ['1 eV = 1.602 × 10⁻¹⁹ J', 'convenient unit for photon energies and work functions'],
        ['E (eV) ≈ 1240 / λ (nm)', 'JEE shortcut from hc / e: a 500 nm photon has about 2.48 eV']],
      rules: [['Below the threshold frequency nothing is emitted, however intense the light', 'Brighter light means more photons, not more energetic ones.'],
        ['Intensity controls how many electrons; frequency controls how fast', 'Doubling the intensity doubles the current but leaves the kinetic energy unchanged.'],
        ['The emission is instantaneous', 'There is no time lag even in dim light, because one photon acts on one electron.'],
        ['Work functions differ from metal to metal', 'Alkali metals such as potassium and caesium have low work functions, so even visible light ejects electrons from them.']],
      hooks: [['“One photon, one electron”', 'Energy cannot be saved up from several photons.'], ['“Pay the door fee, keep the change”', 'Photon energy = work function (door fee) + kinetic energy (change).']],
      mist: ['Saying more intense light gives faster electrons.', 'Using λ in nm in E = hc/λ without converting to metres.', 'Forgetting that kinetic energy is zero, not negative, below the threshold.'],
      board: 'Energy of a photon and of a mole of photons, the threshold frequency and the kinetic energy of photoelectrons, and the observations that the wave theory could not explain.', jee: 'The wavelength of light from the kinetic energy of the ejected electron, and stopping-potential style numericals.', sim: 'photo' },

    { id: 'spectra', icon: '🌈', name: 'Atomic spectra and the hydrogen spectrum',
      idea: 'White light through a prism gives a continuous spectrum. Atoms in a gas, when excited, emit light of only certain wavelengths: an emission line spectrum, a set of bright lines unique to each element, like a fingerprint. Passing white light through the cold gas gives dark lines at the same wavelengths: an absorption spectrum. Hydrogen gives series of lines that fit one simple formula, the Rydberg equation. The lines fall into series named after their discoverers; each series ends at the lower level n₁.',
      f: [['wavenumber = 109677 (1 / n₁² − 1 / n₂²) cm⁻¹', 'Rydberg equation for hydrogen, n₂ > n₁; 109 677 cm⁻¹ = 1.097 × 10⁷ m⁻¹'],
        ['Lyman n₁ = 1 (ultraviolet), Balmer n₁ = 2 (visible), Paschen 3, Brackett 4, Pfund 5 (infrared)', 'the five series of hydrogen', 't'],
        ['Balmer first line (3 → 2): 656 nm, red', 'wavenumber = 109677 × (1/4 − 1/9) = 15 233 cm⁻¹', 't'],
        ['first Balmer / first Brackett wavenumber = (5/36) / (9/400) = 6.17', 'JEE: ratios of lines cancel the Rydberg constant', 't'],
        ['lines from level n down to the ground state = n(n − 1) / 2', 'JEE: all possible downward jumps in a sample of many atoms'],
        ['wavenumber = 109677 Z² (1 / n₁² − 1 / n₂²) cm⁻¹', 'JEE: hydrogen-like ions He⁺, Li²⁺, Be³⁺']],
      rules: [['A larger jump gives a higher frequency and a shorter wavelength', 'In each series the lines crowd together towards the series limit (n₂ → ∞).'],
        ['Only the Balmer series is visible', 'Lyman lines are ultraviolet; Paschen, Brackett and Pfund lines are infrared.'],
        ['One atom emits one line at a time', 'The whole spectrum comes from many atoms making different jumps.'],
        ['Emission and absorption lines of an element sit at the same wavelengths', 'Bright lines on dark (emission) or dark lines on bright (absorption).']],
      hooks: [['“Lazy Boys Prefer Brown Pastries”', 'Lyman, Balmer, Paschen, Brackett, Pfund for n₁ = 1 to 5.'], ['“Only Balmer is seen”', 'The visible series ends on n = 2.']],
      mist: ['Swapping n₁ and n₂ and getting a negative wavenumber.', 'Placing the Lyman series in the visible region.', 'Using n(n − 1)/2 for one atom: one atom gives at most n − 1 lines.'],
      board: 'Name the series and their regions, and calculate a wavelength or wavenumber with the Rydberg equation.', jee: 'Ratios of wavenumbers or wavelengths between series, number of spectral lines, and lines of He⁺ and Li²⁺.', sim: 'bohr' },

    { id: 'bohr', icon: '🪐', name: 'Bohr’s model of the hydrogen atom and its limitations',
      idea: 'Bohr (1913) kept Rutherford’s nucleus but added quantum rules. The electron moves only in certain circular orbits (stationary states) of fixed energy, and does not radiate while in one. It absorbs or emits energy only when it jumps between orbits, and then ΔE = hν. Its angular momentum is quantised: mvr is a whole-number multiple of h/2π. These rules give the radius and energy of each orbit and explain the hydrogen line spectrum exactly. The energy is negative because the zero is taken for an electron completely removed from the atom (n = ∞); a bound electron has less energy than that.',
      f: [['m_e v r = n h / 2π', 'angular momentum is quantised; n = 1, 2, 3 …'],
        ['r_n = 52.9 × (n² / Z) pm', 'radius of the nth orbit: grows as n²; 52.9 pm is the Bohr radius'],
        ['E_n = −2.18 × 10⁻¹⁸ (Z² / n²) J', 'energy of the nth orbit (−13.6 Z²/n² eV); the ground state of H is −2.18 × 10⁻¹⁸ J'],
        ['ΔE = 2.18 × 10⁻¹⁸ Z² (1 / n_i² − 1 / n_f²) J', 'energy change for a jump; ν = |ΔE| / h and λ = hc / |ΔE|'],
        ['n = 5 → n = 2 in H: ΔE = 4.58 × 10⁻¹⁹ J, λ = 434 nm', 'a Balmer line in the blue-violet', 't'],
        ['IE(H) = 2.18 × 10⁻¹⁸ J per atom = 1312 kJ mol⁻¹ = 13.6 eV', 'ionisation from n = 1 to n = ∞; He⁺ 54.4 eV and Li²⁺ 122.4 eV (× Z²)', 't'],
        ['v_n = 2.18 × 10⁶ × (Z / n) m s⁻¹', 'JEE: speed of the electron in the nth orbit']],
      rules: [['E_n ∝ −Z²/n², r_n ∝ n²/Z', 'Higher orbits are larger and less tightly bound; the gaps between levels shrink as n rises.'],
        ['The model works only for one-electron species', 'H, He⁺, Li²⁺, Be³⁺. It fails for any atom with two or more electrons.'],
        ['Limitations of Bohr’s model', 'It cannot explain the fine structure of lines, their splitting in a magnetic field (Zeeman effect) or an electric field (Stark effect), or how atoms form molecules; and it ignores the dual nature of the electron and the uncertainty principle.'],
        ['A negative energy means a bound electron', 'Zero is the free electron at n = ∞; the most negative value, n = 1, is the most stable.']],
      hooks: [['“r goes as n squared, E goes as one over n squared”', 'The two Bohr scalings.'], ['“13.6 times Z squared over n squared”', 'Every Bohr energy in eV.']],
      mist: ['Writing E_n as positive.', 'Using the Bohr formulas for helium (two electrons).', 'Forgetting Z² for He⁺ or Li²⁺.'],
      board: 'Postulates of Bohr’s model, the radius and energy of an orbit, the energy and wavelength of a transition, and the limitations of the model.', jee: 'Ionisation energy of hydrogen-like species such as Li²⁺, wavelengths of transitions in He⁺, and ratios of radii, speeds and energies.', sim: 'bohr' },

    { id: 'debroglie', icon: '〰️', name: 'Dual behaviour of matter: de Broglie’s relationship',
      idea: 'If light, a wave, can behave as particles, de Broglie (1924) proposed that a moving particle should behave as a wave. Its wavelength is h divided by its momentum. For anything we can see, the momentum is so large that the wavelength is far too small to detect. For an electron it is about the size of an atom, so electrons are diffracted by crystals; this wave behaviour is used in the electron microscope.',
      f: [['λ = h / (m v) = h / p', 'de Broglie wavelength of a particle of mass m and speed v'],
        ['λ = h / √(2 m K)', 'in terms of kinetic energy K'],
        ['λ = h / √(2 m e V)', 'JEE: an electron accelerated from rest through V volts; ≈ 1.227 / √V nm'],
        ['2π r_n = n λ', 'JEE: a Bohr orbit holds a whole number of electron wavelengths, which gives m_e v r = nh/2π'],
        ['ball of 0.1 kg at 10 m/s: λ = 6.6 × 10⁻³⁴ m', 'far too small to observe', 't'],
        ['electron at 2.18 × 10⁶ m/s: λ = 0.334 nm', 'comparable with atomic sizes, so its wave nature matters', 't']],
      rules: [['The wavelength is inversely proportional to momentum', 'Double the speed, half the wavelength. Heavier particles at the same speed have shorter wavelengths.'],
        ['Wave behaviour matters only for tiny masses', 'For a cricket ball λ is about 10⁻³⁴ m; for an electron it is about 10⁻¹⁰ m.'],
        ['Use mass in kilograms and speed in m s⁻¹', 'Then λ comes out in metres with h in J s (1 J = 1 kg m² s⁻²).'],
        ['JEE: at the same kinetic energy a lighter particle has a longer wavelength', 'λ ∝ 1/√m, so an electron has a longer wavelength than a proton of the same energy.']],
      hooks: [['“Heavy and fast: short wave”', 'λ = h/mv.'], ['“Orbits fit whole waves”', '2πr = nλ.']],
      mist: ['Using grams for the mass.', 'Expecting a detectable wavelength for a moving ball.', 'Forgetting that λ depends on momentum, not on speed alone.'],
      board: 'Calculate de Broglie wavelengths and explain why wave behaviour is not seen for everyday objects.', jee: 'Wavelength of electrons accelerated through a voltage, comparing wavelengths of different particles, and the 2πr = nλ link to Bohr orbits.', sim: 'dbg' },

    { id: 'heisenberg', icon: '🌫️', name: 'Heisenberg’s uncertainty principle',
      idea: 'Heisenberg (1927) showed that the exact position and the exact momentum of a particle cannot both be known at the same time. Seeing an electron means hitting it with light of wavelength smaller than its size, and such a photon changes the electron’s momentum. The product of the two uncertainties has a minimum value. For a heavy object the uncertainties are negligible; for an electron they are enormous, so a precise orbit, as in Bohr’s model, has no meaning. We can only speak of the probability of finding an electron in a region of space.',
      f: [['Δx × Δp ≥ h / 4π', 'Heisenberg’s uncertainty principle; Δp = m Δv'],
        ['Δx × Δv ≥ h / (4π m)', 'the form used with a mass'],
        ['electron, Δx = 0.1 nm: Δv ≥ 5.79 × 10⁵ m s⁻¹', 'comparable with the electron’s own speed in an atom', 't'],
        ['ball of 40 g at 45 m/s, speed within 2%: Δx ≥ 1.46 × 10⁻³³ m', 'negligible for everyday objects', 't']],
      rules: [['The smaller Δx, the larger Δv', 'Halving the uncertainty in position doubles the minimum uncertainty in speed.'],
        ['The principle matters only for very small masses', 'm is in the denominator: for a 40 g ball the uncertainty is far below any measurable size.'],
        ['It rules out precise orbits', 'This is one of the main reasons Bohr’s model fails: an orbit fixes position and speed together.'],
        ['The ≥ sign means the product can be larger, never smaller', 'In a numerical, use = to get the minimum uncertainty.']],
      hooks: [['“Pin it here, it runs off fast”', 'Small Δx forces large Δv.'], ['“h over four pi”', 'The minimum product of Δx and Δp.']],
      mist: ['Using h/2π instead of h/4π.', 'Saying the uncertainty comes from poor instruments: it is a property of nature.', 'Forgetting to divide by the mass to go from Δp to Δv.'],
      board: 'State the principle, calculate a minimum uncertainty and explain why it matters for electrons but not for large objects.', jee: 'Uncertainty numericals and statements on why Bohr’s orbits fail.', sim: 'heis' },

    { id: 'qn', icon: '🔢', name: 'Orbitals and quantum numbers: shells and subshells',
      idea: 'In the quantum mechanical model (Schrödinger, 1926) an electron is described by a wave function ψ. ψ itself has no physical meaning; ψ² gives the probability density of finding the electron at a point. An orbital is a region around the nucleus where that probability is high, not a path. Each orbital is labelled by three quantum numbers, and each electron in it by a fourth. The principal quantum number n gives the shell, its size and mainly its energy. The azimuthal quantum number l gives the subshell and its shape. The magnetic quantum number m_l gives the orientation. The spin quantum number m_s is +1/2 or −1/2.',
      f: [['n = 1, 2, 3 … (shells K, L, M, N …)', 'size and energy of the shell'],
        ['l = 0, 1, 2 … (n − 1)', 'subshell: l = 0, 1, 2, 3 are s, p, d, f; a shell n has n subshells'],
        ['m_l = −l … 0 … +l', '2l + 1 values, so s has 1 orbital, p 3, d 5, f 7'],
        ['m_s = +1/2, −1/2', 'the two spin orientations; an orbital holds at most two electrons, of opposite spin'],
        ['orbitals in shell n = n², electrons = 2n²', 'n = 3: 3s, 3p, 3d, 9 orbitals, 18 electrons'],
        ['19th electron of Cr: n = 4, l = 0, m_l = 0, m_s = +1/2', 'Cr is [Ar] 3d⁵ 4s¹ and the 4s electron goes in after argon’s 18 (JEE style)', 't'],
        ['orbital angular momentum = √(l(l + 1)) h / 2π', 'JEE: zero for every s orbital']],
      rules: [['l can never equal n', '1p, 2d and 3f do not exist; the first p is 2p, the first d is 3d, the first f is 4f.'],
        ['The subshell letter, not the shell, fixes the shape', '2p and 3p are both dumbbells; 3p is larger and has an extra node.'],
        ['An orbit is a path; an orbital is a probability region', 'Bohr’s orbits break the uncertainty principle; orbitals do not.'],
        ['Spin is not literally the electron spinning', 'It is an intrinsic property with two possible values, ±1/2.']],
      hooks: [['“n sets the house, l the room shape, m_l the direction, m_s the spin”', 'Four quantum numbers, four questions.'], ['“2l + 1 orbitals, twice that in electrons”', 's 2, p 6, d 10, f 14.']],
      mist: ['Allowing l = n.', 'Writing m_l values outside −l to +l.', 'Saying an orbital is a fixed path.'],
      board: 'Write the quantum numbers of an electron, find which sets are allowed, and count orbitals and electrons in a shell or subshell.', jee: 'Quantum numbers of a named electron (such as the 19th electron of Cr), allowed sets and orbital angular momentum.', sim: 'qn' },

    { id: 'shapes', icon: '🫧', name: 'Shapes of s, p and d orbitals, nodes and orbital energies',
      idea: 'An s orbital is spherical; 2s and 3s are larger than 1s and have spherical nodes inside. A p orbital has two lobes on opposite sides of the nucleus with a nodal plane through it; the three p orbitals point along the x, y and z axes. Four of the five d orbitals have four lobes (three between the axes, one along x and y); d_{z²} has two lobes along z and a ring around the middle. In hydrogen the energy depends only on n. In atoms with more electrons, inner electrons shield the outer ones, s electrons penetrate closer to the nucleus than p, and p than d, so the energy depends on n and l: the (n + l) rule.',
      f: [['radial nodes = n − l − 1, angular nodes = l, total nodes = n − 1', '3p: one radial node and one angular node'],
        ['p orbitals: p_x, p_y, p_z', 'equal energy (degenerate); each has a nodal plane through the nucleus', 't'],
        ['d orbitals: d_{xy}, d_{yz}, d_{xz} between the axes; d_{x²−y²} along x and y; d_{z²} along z with a ring', 'all five have equal energy in a free atom', 't'],
        ['Energy order (n + l rule): 1s < 2s < 2p < 3s < 3p < 4s < 3d < 4p < 5s < 4d < 5p < 6s < 4f < 5d < 6p < 7s', 'lower (n + l) first; for equal (n + l), lower n first', 't'],
        ['In hydrogen 2s = 2p and 3s = 3p = 3d', 'one electron: the energy depends on n alone', 't']],
      rules: [['Lower (n + l) fills first; if equal, lower n first', '4s (4 + 0 = 4) fills before 3d (3 + 2 = 5); 3d (5) before 4p (5) because n is lower.'],
        ['The s orbital is the only one with no angular node', 'It has the same probability in every direction.'],
        ['Degenerate orbitals have the same energy', 'The three 2p orbitals are degenerate; 2s and 2p are not, except in hydrogen.'],
        ['Size grows with n', '1s < 2s < 3s, and 2p < 3p.']],
      hooks: [['“Radial n − l − 1, angular l”', 'Add them to get n − 1 nodes in all.'], ['“s ball, p dumbbell, d clover”', 'And d_{z²} is the dumbbell wearing a ring.']],
      mist: ['Giving 2s and 2p the same energy in a many-electron atom.', 'Counting the nodal plane of p as a radial node.', 'Saying d_{z²} has four lobes.'],
      board: 'Draw the s, p and d orbitals, count nodes, and arrange orbitals by energy with the (n + l) rule.', jee: 'Node counting, the orbital with a given number of nodes, and energy order.', sim: 'qn' },

    { id: 'config', icon: '📦', name: 'Filling of orbitals and electronic configuration',
      idea: 'Three rules fill the orbitals. Aufbau: electrons go into orbitals in order of increasing energy. Pauli: no two electrons in an atom can have all four quantum numbers the same, so an orbital holds at most two, with opposite spins. Hund: in orbitals of equal energy, electrons go in singly with parallel spins before any pairing. The configuration is written subshell by subshell (1s² 2s² 2p⁶ …), often after the core of the previous noble gas. Half-filled and completely filled subshells are especially stable, because their electron distribution is symmetrical and the exchange energy is largest. So chromium is [Ar] 3d⁵ 4s¹, not 3d⁴ 4s², and copper is [Ar] 3d¹⁰ 4s¹, not 3d⁹ 4s².',
      f: [['Cr (Z = 24): [Ar] 3d⁵ 4s¹', 'exception: a half-filled 3d is more stable than 3d⁴ 4s²', 't'],
        ['Cu (Z = 29): [Ar] 3d¹⁰ 4s¹', 'exception: a completely filled 3d is more stable than 3d⁹ 4s²', 't'],
        ['N (Z = 7): 1s² 2s² 2p³ with three unpaired electrons', 'Hund’s rule: one electron in each 2p orbital, spins parallel', 't'],
        ['unpaired electrons = paramagnetic; all paired = diamagnetic', 'O₂ is paramagnetic; atoms with an odd number of electrons always have one unpaired', 't'],
        ['μ = √(n(n + 2)) BM', 'JEE: spin-only magnetic moment, n = number of unpaired electrons'],
        ['Fe²⁺: [Ar] 3d⁶, not [Ar] 3d⁴ 4s²', 'JEE: ions lose the 4s electrons before the 3d', 't']],
      rules: [['Fill in Aufbau order, but write by shell', 'Scandium fills 4s before 3d, but is written [Ar] 3d¹ 4s².'],
        ['Half-filled and full subshells are extra stable', 'Cr and Cu are the two exceptions up to Z = 36 that the syllabus expects; others appear later (Mo, Ag, Au).'],
        ['Cations lose electrons from the highest n first', 'For transition metals 4s empties before 3d: Fe → Fe²⁺ is [Ar] 3d⁶.'],
        ['Hund’s rule applies only within one subshell of equal energy', 'It does not tell you to put an electron in 3d before 4s is full.']],
      hooks: [['“Aufbau builds, Pauli pairs, Hund spreads”', 'Order, maximum two with opposite spin, singly before paired.'], ['“Cr and Cu cheat for symmetry”', 'One 4s electron moves into 3d to reach d⁵ or d¹⁰.']],
      mist: ['Writing Cr as [Ar] 3d⁴ 4s².', 'Removing 3d electrons before 4s when forming a cation.', 'Pairing electrons in a p subshell before each orbital has one.'],
      board: 'Write configurations up to Z = 30, draw orbital boxes, count unpaired electrons and explain the Cr and Cu exceptions.', jee: 'Configurations of ions, unpaired electrons and magnetic moment, and the quantum numbers of a named electron.', sim: 'config' }
  ];

  /* ------------------------------------------------------------------ simulations */
  var SIMS = [
    { id: 'bohr', icon: '🪐', title: 'Bohr orbits and hydrogen spectral lines', desc: 'Pick a jump between two levels in H, He⁺ or Li²⁺: see the orbit, the energy-level diagram, the line in the spectrum and its series.' },
    { id: 'photo', icon: '💡', title: 'Photoelectric effect', desc: 'Change the wavelength and the intensity of light on six metals: below the threshold nothing comes out, however bright the light.' },
    { id: 'dbg', icon: '〰️', title: 'de Broglie wavelength and standing waves in an orbit', desc: 'An electron, a proton, an α particle and a ball: compare their wavelengths, then fit whole waves round a Bohr orbit.' },
    { id: 'heis', icon: '🌫️', title: 'Heisenberg’s uncertainty principle', desc: 'Squeeze the position of an electron or a golf ball and watch the minimum uncertainty in speed.' },
    { id: 'qn', icon: '🔢', title: 'Quantum numbers and orbital shapes', desc: 'Choose n, l, m_l and m_s: allowed or not, the orbital’s name, its shape and its nodes.' },
    { id: 'config', icon: '📦', title: 'Electronic configuration and orbital filling', desc: 'Atoms from H to Kr and their ions: Aufbau order, Hund’s rule in boxes, unpaired electrons and the Cr and Cu exceptions.' }
  ];
  var METAL = { K: 2.25, Na: 2.30, Li: 2.42, Mg: 3.7, Ag: 4.3, Cu: 4.8 };
  var PART = { e: ['electron', ME, 1], p: ['proton', 1.673e-27, 1], a: ['α particle', 6.645e-27, 2], ball: ['ball of 0.1 kg', 0.1, 0] };
  var HPART = { e: ['electron', ME], p: ['proton', 1.673e-27], dust: ['dust grain of 1 μg', 1e-9], golf: ['golf ball of 40 g', 0.040] };
  var EL = ['H', 'He', 'Li', 'Be', 'B', 'C', 'N', 'O', 'F', 'Ne', 'Na', 'Mg', 'Al', 'Si', 'P', 'S', 'Cl', 'Ar', 'K', 'Ca', 'Sc', 'Ti', 'V', 'Cr', 'Mn', 'Fe', 'Co', 'Ni', 'Cu', 'Zn', 'Ga', 'Ge', 'As', 'Se', 'Br', 'Kr'];
  var SERIES = { 1: 'Lyman', 2: 'Balmer', 3: 'Paschen', 4: 'Brackett', 5: 'Pfund' };
  var S = { bz: 1, bl: 2, bh: 3, bd: 'em', pm: 'Na', pw: 400, pi: 60, dp: 'e', dm: 'v', dvx: 6.3, dVx: 2, dn: 1, hp: 'e', hx: -10, qn: 3, ql: 1, qm: 0, qs: '+', cz: 24, cq: 0 };
  var state = { tab: 'start', topic: 'particles', sim: 'bohr' };
  var RERENDER = { dm: 1, dp: 1 };

  function sb(s) { return s.replace(/_\{([^}]+)\}/g, '<sub>$1</sub>').replace(/_([A-Za-z0-9]+)/g, '<sub>$1</sub>'); }
  function pills(name, items, cur, cls) { return items.map(function (x) { return '<button type="button" class="oc-pill ' + (cls || '') + '" data-pill="' + name + '" data-v="' + x[0] + '" aria-pressed="' + (String(x[0]) === String(cur)) + '">' + sb(x[1]) + '</button>'; }).join(''); }
  function slider(k, label, min, max, step, unit) { return '<label class="oc-mono" style="font-size:12px;display:flex;gap:10px;align-items:center;margin:6px 0;flex-wrap:wrap">' + sb(label) + '<input type="range" data-k="' + k + '" min="' + min + '" max="' + max + '" step="' + step + '" value="' + S[k] + '" style="flex:1;min-width:120px;max-width:320px"><b data-show="' + k + '">' + S[k] + '</b>' + (unit || '') + '</label>'; }
  function canvas(id, h) { return '<canvas id="' + id + '" style="width:100%;height:' + h + 'px;background:#fff;border:1px solid var(--line);border-radius:14px;display:block;touch-action:none"></canvas>'; }
  function ctx2d(id) { var c = $('#' + id); if (!c) return null; var d = window.devicePixelRatio || 1, w = c.clientWidth, h = c.clientHeight; if (c.width !== Math.round(w * d)) { c.width = Math.round(w * d); c.height = Math.round(h * d); } var g = c.getContext('2d'); g.setTransform(d, 0, 0, d, 0, 0); g.clearRect(0, 0, w, h); return { g: g, w: w, h: h, c: c }; }
  function arrow(g, x1, y1, x2, y2, col, wd) { var a = Math.atan2(y2 - y1, x2 - x1), hl = Math.min(10, Math.hypot(x2 - x1, y2 - y1) * 0.4); g.strokeStyle = g.fillStyle = col; g.lineWidth = wd || 2; g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke(); g.beginPath(); g.moveTo(x2, y2); g.lineTo(x2 - hl * Math.cos(a - 0.4), y2 - hl * Math.sin(a - 0.4)); g.lineTo(x2 - hl * Math.cos(a + 0.4), y2 - hl * Math.sin(a + 0.4)); g.closePath(); g.fill(); }
  /* canvas text; _x or _xy draws a real subscript so no raw underscore is shown */
  function lab(g, s, x, y, col, al, fnt) {
    var f = fnt || '11px sans-serif'; g.fillStyle = col || '#5b6785'; g.font = f;
    if (s.indexOf('_') < 0) { g.textAlign = al || 'left'; g.fillText(s, x, y); return; }
    var size = parseFloat(/(\d+(?:\.\d+)?)px/.exec(f)[1]), fs = f.replace(/\d+(?:\.\d+)?px/, (size * 0.75).toFixed(1) + 'px'), parts = s.split(/(_[A-Za-z0-9]+)/).filter(Boolean), tot = 0, wd = [];
    parts.forEach(function (p, i) { g.font = p[0] === '_' ? fs : f; wd[i] = g.measureText(p[0] === '_' ? p.slice(1) : p).width; tot += wd[i]; });
    var cx = al === 'right' ? x - tot : al === 'center' ? x - tot / 2 : x; g.textAlign = 'left';
    parts.forEach(function (p, i) { var sub = p[0] === '_'; g.font = sub ? fs : f; g.fillText(sub ? p.slice(1) : p, cx, sub ? y + size * 0.25 : y); cx += wd[i]; });
  }
  function line(g, x1, y1, x2, y2, col, wd, dash) { g.strokeStyle = col; g.lineWidth = wd || 1; if (dash) g.setLineDash(dash); g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke(); if (dash) g.setLineDash([]); }
  function dot(g, x, y, col, r) { g.fillStyle = col; g.beginPath(); g.arc(x, y, r || 5, 0, 7); g.fill(); }
  function rerender() { var b = $('#simbody'); if (b) { b.innerHTML = SIM[state.sim].html(); SIM[state.sim].update(); } }
  function tk(v) { return String(+v.toPrecision(3)).replace('-', '−'); }
  function axes(g, x0, y0, w, h, xmin, xmax, ymin, ymax, xl, yl, nx, ny) {
    var i;
    for (i = 0; i <= ny; i++) { var yy = y0 + h - i / ny * h; line(g, x0, yy, x0 + w, yy, '#eef1f8', 1); lab(g, tk(ymin + (ymax - ymin) * i / ny), x0 - 5, yy + 4, '#5b6785', 'right', '10px sans-serif'); }
    for (i = 0; nx > 0 && i <= nx; i++) { var xx = x0 + i / nx * w; line(g, xx, y0 + h, xx, y0 + h + 4, '#14213d', 1); lab(g, tk(xmin + (xmax - xmin) * i / nx), xx, y0 + h + 16, '#5b6785', 'center', '10px sans-serif'); }
    line(g, x0, y0, x0, y0 + h, '#14213d', 1.5); line(g, x0, y0 + h, x0 + w, y0 + h, '#14213d', 1.5);
    lab(g, xl, x0 + w / 2, y0 + h + 31, '#5b6785', 'center'); lab(g, yl, x0 - 30, y0 - 9, '#14213d', 'left', 'bold 11px sans-serif');
    return { X: function (t) { return x0 + (t - xmin) / (xmax - xmin) * w; }, Y: function (v) { return y0 + h - (v - ymin) / (ymax - ymin) * h; } };
  }
  /* colour of visible light (nm); grey outside 380 to 780 nm */
  function wl2rgb(l) {
    var r = 0, gg = 0, b = 0;
    if (l < 380 || l > 780) return '#6b7280';
    if (l < 440) { r = (440 - l) / 60; b = 1; } else if (l < 490) { gg = (l - 440) / 50; b = 1; } else if (l < 510) { gg = 1; b = (510 - l) / 20; } else if (l < 580) { r = (l - 510) / 70; gg = 1; } else if (l < 645) { r = 1; gg = (645 - l) / 65; } else r = 1;
    return 'rgb(' + Math.round(r * 230) + ',' + Math.round(gg * 200) + ',' + Math.round(b * 230) + ')';
  }
  function region(l) { return l < 10 ? 'X-ray' : l < 380 ? 'ultraviolet' : l <= 750 ? 'visible' : 'infrared'; }
  var SIM = {};

  /* 1 · Bohr orbits and spectral lines */
  SIM.bohr = {
    html: function () {
      return '<div class="oc-ctl"><label>species</label>' + pills('bz', [[1, 'H (Z = 1)'], [2, 'He⁺ (Z = 2, JEE)'], [3, 'Li²⁺ (Z = 3, JEE)']], S.bz, 'or') + '</div>' +
        '<div class="oc-ctl"><label>lower level n₁ (series)</label>' + pills('bl', [1, 2, 3, 4, 5].map(function (n) { return [n, n + ' ' + SERIES[n]]; }), S.bl, 'or') + '</div>' +
        slider('bh', 'upper level n₂', 2, 8, 1) + '<div class="oc-ctl"><label>direction</label>' + pills('bd', [['em', 'emission (falls down)'], ['ab', 'absorption (jumps up)']], S.bd, 'or') + '</div>' + canvas('cv-b', 360) + '<div class="oc-out" id="o-b"></div>';
    },
    update: function () {
      var o = $('#o-b'), C = ctx2d('cv-b'); if (!o || !C) return;
      var Z = S.bz, nl = S.bl, nh = Math.max(S.bh, nl + 1), fixed = nh !== S.bh, em = S.bd === 'em';
      var E = function (n) { return -EB * Z * Z / (n * n); }, dE = E(nh) - E(nl), nu = dE / H, lam = CL / nu, wn = 1 / lam, lnm = lam * 1e9;
      var g = C.g, W = C.w, Hh = C.h, half = Math.min(W * 0.42, 220), cx = half / 2 + 8, cy = 140, nmax = Math.max(nh, 4), Rmax = Math.min(half / 2 - 6, 125), i;
      for (i = 1; i <= nmax; i++) { var rr = Rmax * i * i / (nmax * nmax); g.strokeStyle = (i === nl || i === nh) ? '#2a6be0' : '#d6dbe8'; g.lineWidth = (i === nl || i === nh) ? 2 : 1; g.beginPath(); g.arc(cx, cy, Math.max(rr, 1.5), 0, 7); g.stroke(); }
      dot(g, cx, cy, '#c2410c', 4);
      var rl = Math.max(Rmax * nl * nl / (nmax * nmax), 1.5), rh = Rmax * nh * nh / (nmax * nmax);
      if (em) { arrow(g, cx + rh * 0.707, cy - rh * 0.707, cx + rl * 0.707, cy - rl * 0.707, '#e5484d', 2.2); dot(g, cx + rl * 0.707, cy - rl * 0.707, '#e5484d', 4); }
      else { arrow(g, cx + rl * 0.707, cy - rl * 0.707, cx + rh * 0.707, cy - rh * 0.707, '#1a8f5a', 2.2); dot(g, cx + rh * 0.707, cy - rh * 0.707, '#1a8f5a', 4); }
      lab(g, 'orbits to scale: r ∝ n²', cx, cy + Rmax + 18, '#5b6785', 'center');
      var ex = half + 40, ew = W - ex - 50, ey0 = 24, eh = 236, Y = function (en) { return ey0 + eh * (en / E(1)); };
      lab(g, 'energy (eV)', ex, ey0 - 8, '#14213d', 'left', 'bold 11px sans-serif');
      for (i = 1; i <= 8; i++) { var yy = Y(E(i)), on = i === nl || i === nh; line(g, ex, yy, ex + ew, yy, on ? '#2a6be0' : '#c7cee0', on ? 2 : 1); if (i <= 4 || on) { lab(g, 'n = ' + i, ex + ew + 4, yy + 4, on ? '#2a6be0' : '#5b6785', 'left', on ? 'bold 10px sans-serif' : '10px sans-serif'); lab(g, (E(i) / QE).toFixed(2).replace('-', '−'), ex - 4, yy + 4, '#5b6785', 'right', '10px sans-serif'); } }
      line(g, ex, ey0, ex + ew, ey0, '#14213d', 1, [4, 3]); lab(g, 'n = ∞, E = 0', ex + ew + 4, ey0 + 4, '#14213d', 'left', '10px sans-serif');
      var ax = ex + ew * 0.55; if (em) arrow(g, ax, Y(E(nh)), ax, Y(E(nl)), '#e5484d', 2.4); else arrow(g, ax, Y(E(nl)), ax, Y(E(nh)), '#1a8f5a', 2.4);
      var sx = 14, sw = W - 28, sy = 300, lg = function (l) { return sx + (Math.log10(Math.max(10, Math.min(20000, l))) - 1) / (Math.log10(20000) - 1) * sw; };
      g.fillStyle = '#1f2433'; g.fillRect(sx, sy, sw, 22); for (i = 380; i < 780; i += 4) { g.fillStyle = wl2rgb(i); g.fillRect(lg(i), sy, Math.max(1, lg(i + 4) - lg(i)), 22); }
      g.fillStyle = wl2rgb(lnm) === '#6b7280' ? '#ffffff' : wl2rgb(lnm); g.fillRect(lg(lnm) - 1.5, sy - 6, 3, 34);
      [10, 100, 1000, 10000].forEach(function (t) { lab(g, t + ' nm', lg(t), sy + 36, '#5b6785', 'center', '10px sans-serif'); }); lab(g, 'UV', lg(60), sy + 15, '#cfd6e6', 'center'); lab(g, 'IR', lg(3000), sy + 15, '#cfd6e6', 'center');
      var ser = Z === 1 ? SERIES[nl] + ' series' : 'n₁ = ' + nl + (Z > 1 ? ' (not a named hydrogen series)' : ''), lines = nh * (nh - 1) / 2, sp = ['H', 'He⁺', 'Li²⁺'][Z - 1];
      o.innerHTML = sb('<div class="oc-eq">' + sp + ', n = ' + nh + (em ? ' → ' : ' ← ') + 'n = ' + nl + ' · |ΔE| = 2.18 × 10⁻¹⁸ × ' + (Z * Z) + ' × (1/' + (nl * nl) + ' − 1/' + (nh * nh) + ') = <b>' + sci(dE, 4) + ' J</b> = <b>' + f3(dE / QE) + ' eV</b> ' + (em ? 'given out' : 'taken in') + '</div>' +
        '<div class="oc-eq" style="margin-top:6px">ν = |ΔE| / h = <b>' + sci(nu, 3) + ' Hz</b> · λ = c / ν = <b>' + f3(lnm) + ' nm</b> (' + region(lnm) + ') · wavenumber = 1/λ = <b>' + sci(wn, 4) + ' m⁻¹</b> = ' + sci(wn / 100, 4) + ' cm⁻¹ = 109677 × ' + (Z * Z) + ' × (1/' + (nl * nl) + ' − 1/' + (nh * nh) + ')</div>' +
        '<div class="oc-eq" style="margin-top:6px">' + ser + ' · r(n = ' + nh + ') = 52.9 × ' + (nh * nh) + ' / ' + Z + ' = <b>' + f3(A0 * nh * nh / Z) + ' pm</b> · E(n = ' + nh + ') = ' + f3(E(nh) / QE) + ' eV · ionisation energy from n = ' + nl + ': <b>' + f3(-E(nl) / QE) + ' eV</b> (' + f3(-E(nl) * NA / 1000) + ' kJ mol⁻¹)</div>' +
        '<div class="oc-eq" style="margin-top:6px">JEE: speed in n = ' + nh + ' = 2.18 × 10⁶ × ' + Z + ' / ' + nh + ' = ' + sci(2.18e6 * Z / nh, 3) + ' m s⁻¹ · lines possible when many atoms fall from n = ' + nh + ' to n = 1: n(n − 1)/2 = <b>' + lines + '</b></div>' +
        (fixed ? '<div class="oc-alert">The upper level must be above n₁ = ' + nl + ', so n₂ = ' + nh + ' is used.</div>' : '') +
        '<p class="oc-why">Jumps that end on n = 1 are large, so Lyman lines are ultraviolet; only jumps ending on n = 2 in hydrogen fall in the visible band. The levels crowd together near E = 0, so lines in a series crowd towards the series limit. ' + (Z > 1 ? 'For Z = ' + Z + ' every energy is ' + (Z * Z) + ' times larger, so every wavelength is ' + (Z * Z) + ' times shorter than the same jump in hydrogen. ' : '') + 'Values: 2.18 × 10⁻¹⁸ J, h = 6.626 × 10⁻³⁴ J s, c = 3.00 × 10⁸ m s⁻¹.</p>');
    }
  };

  /* 2 · photoelectric effect */
  SIM.photo = {
    html: function () {
      return '<div class="oc-ctl"><label>metal (work function in eV)</label>' + pills('pm', Object.keys(METAL).map(function (k) { return [k, k + ' ' + METAL[k]]; }), S.pm, 'or') + '</div>' +
        slider('pw', 'wavelength of the light (nm)', 100, 800, 1) + slider('pi', 'intensity (% of maximum)', 0, 100, 5) + canvas('cv-p', 300) + '<div class="oc-out" id="o-p"></div>';
    },
    update: function () {
      var o = $('#o-p'), C = ctx2d('cv-p'); if (!o || !C) return;
      var W0 = METAL[S.pm], lam = S.pw * 1e-9, Eph = H * CL / lam, EeV = Eph / QE, K = EeV - W0, out = K > 0 && S.pi > 0, v = out ? Math.sqrt(2 * K * QE / ME) : 0, lam0 = H * CL / (W0 * QE) * 1e9, nu = CL / lam, nu0 = W0 * QE / H, nph = Math.round(S.pi / 10);
      var g = C.g, W = C.w, Hh = C.h, pw = Math.min(W * 0.45, 260), col = wl2rgb(S.pw), i;
      g.fillStyle = '#9aa6c4'; g.fillRect(20, Hh - 60, pw - 40, 18); lab(g, S.pm + ' surface', pw / 2, Hh - 30, '#14213d', 'center', 'bold 11px sans-serif');
      for (i = 0; i < nph; i++) { var x = 30 + i * (pw - 70) / Math.max(1, nph), y1 = 20 + (i % 3) * 10; g.strokeStyle = col === '#6b7280' ? '#7c3aed' : col; g.lineWidth = 2; g.beginPath(); var t; for (t = 0; t <= 1; t += 0.05) { var xx = x + t * 30 + Math.sin(t * 6 * Math.PI) * 4, yy = y1 + t * (Hh - 90 - y1); if (t === 0) g.moveTo(xx, yy); else g.lineTo(xx, yy); } g.stroke(); }
      if (out) { var len = Math.min(70, 12 + v / 1.5e4); for (i = 0; i < nph; i++) { var ex = 40 + i * (pw - 70) / Math.max(1, nph); dot(g, ex, Hh - 66, '#2a6be0', 3.5); arrow(g, ex, Hh - 66, ex + len * 0.5, Hh - 66 - len, '#2a6be0', 1.6); } }
      else lab(g, S.pi > 0 ? 'no electrons: photon energy too small' : 'no light', pw / 2, Hh - 80, '#c2410c', 'center', 'bold 11px sans-serif');
      var gx = pw + 50, gw = W - gx - 20; if (gw > 80) {
        var M = axes(g, gx, 24, gw, Hh - 80, 0, 30, 0, 11, 'frequency ν (10¹⁴ Hz)', 'K (eV)', 3, 4);
        Object.keys(METAL).forEach(function (m) { var n0 = METAL[m] * QE / H / 1e14, on = m === S.pm; line(g, M.X(n0), M.Y(0), M.X(30), M.Y(H * 30e14 / QE - METAL[m]), on ? '#2a6be0' : '#d6dbe8', on ? 2.4 : 1); });
        dot(g, M.X(Math.min(30, nu / 1e14)), M.Y(Math.max(0, Math.min(11, K))), '#e5484d', 5); lab(g, 'ν₀ = ' + f3(nu0 / 1e14), M.X(nu0 / 1e14) + 4, M.Y(0) - 6, '#2a6be0', 'left', '10px sans-serif');
      }
      o.innerHTML = sb('<div class="oc-eq">Photon: E = hc / λ = 6.626 × 10⁻³⁴ × 3.00 × 10⁸ / ' + sci(lam, 3) + ' = <b>' + sci(Eph, 3) + ' J = ' + f3(EeV) + ' eV</b> · ν = ' + sci(nu, 3) + ' Hz</div>' +
        '<div class="oc-eq" style="margin-top:6px">Threshold for ' + S.pm + ': W₀ = ' + W0 + ' eV, ν₀ = W₀ / h = <b>' + sci(nu0, 3) + ' Hz</b>, λ₀ = hc / W₀ = <b>' + f3(lam0) + ' nm</b></div>' +
        (out ? '<div class="oc-eq" style="margin-top:6px">K = hν − W₀ = ' + f3(EeV) + ' − ' + W0 + ' = <b>' + f3(K) + ' eV</b> = ' + sci(K * QE, 3) + ' J · speed v = √(2K / m_e) = <b>' + sci(v, 3) + ' m s⁻¹</b> · JEE check: λ = hc / (W₀ + K) = ' + f3(H * CL / ((W0 + K) * QE) * 1e9) + ' nm</div>' :
          '<div class="oc-alert">' + (S.pi === 0 ? 'No light falls on the metal.' : 'hν = ' + f3(EeV) + ' eV is less than W₀ = ' + W0 + ' eV (λ is longer than λ₀ = ' + f3(lam0) + ' nm): no electron is ejected. Raising the intensity only sends more of these weak photons.') + '</div>') +
        '<p class="oc-why">Intensity sets the number of photons, so it sets the number of electrons (' + nph + ' drawn), not their speed. Frequency sets each photon’s energy, so it sets the kinetic energy. Every metal’s line has the same slope, h; only the threshold differs. Work functions are typical values for clean surfaces; c = 3.00 × 10⁸ m s⁻¹, 1 eV = 1.602 × 10⁻¹⁹ J.</p>');
    }
  };

  /* 3 · de Broglie wavelength */
  SIM.dbg = {
    html: function () {
      var volt = S.dm === 'V' && PART[S.dp][2] > 0;
      return '<div class="oc-ctl"><label>particle</label>' + pills('dp', Object.keys(PART).map(function (k) { return [k, PART[k][0]]; }), S.dp, 'or') + '</div>' +
        '<div class="oc-ctl"><label>set by</label>' + pills('dm', [['v', 'its speed'], ['V', 'JEE: accelerating voltage']], S.dm, 'or') + '</div>' +
        (volt ? slider('dVx', 'log₁₀ of the voltage V (volts)', 0, 4, 0.1) : slider('dvx', 'log₁₀ of the speed v (m s⁻¹)', 0, 7, 0.1)) + canvas('cv-d', 150) +
        '<h4 class="oc-sub" style="margin-top:14px">Whole waves round a Bohr orbit (hydrogen)</h4><div class="oc-ctl"><label>number of waves n</label>' + pills('dn', [[1, '1'], [2, '2'], [3, '3'], [4, '4'], [5, '5'], [2.5, '2.5 (not allowed)']], S.dn, 'or') + '</div>' + canvas('cv-d2', 230) + '<div class="oc-out" id="o-d"></div>';
    },
    update: function () {
      var o = $('#o-d'), C = ctx2d('cv-d'), C2 = ctx2d('cv-d2'); if (!o || !C || !C2) return;
      var P = PART[S.dp], m = P[1], volt = S.dm === 'V' && P[2] > 0, Vv = Math.pow(10, S.dVx), v = volt ? Math.sqrt(2 * P[2] * QE * Vv / m) : Math.pow(10, S.dvx), lam = H / (m * v), g = C.g, W = C.w, i;
      var x0 = 20, w = W - 40, y = 70, L = function (e) { return x0 + (e + 36) / 36 * w; };
      line(g, x0, y, x0 + w, y, '#14213d', 1.5); for (i = -36; i <= 0; i += 6) { line(g, L(i), y - 4, L(i), y + 4, '#14213d', 1); lab(g, '10' + supn(i), L(i), y + 18, '#5b6785', 'center', '10px sans-serif'); }
      [['nucleus', -15], ['atom', -10], ['visible light', -6.3], ['ball', -1.2]].forEach(function (r, j) { line(g, L(r[1]), y - 4, L(r[1]), y - 18 - (j % 2) * 12, '#9aa6c4', 1); lab(g, r[0], L(r[1]), y - 22 - (j % 2) * 12, '#5b6785', 'center', '10px sans-serif'); });
      var le = Math.log10(lam); dot(g, L(Math.max(-36, Math.min(0, le))), y, '#e5484d', 6); lab(g, 'λ = ' + sci(lam, 3) + ' m', Math.min(Math.max(L(Math.max(-36, Math.min(0, le))), 60), W - 60), y + 40, '#e5484d', 'center', 'bold 12px sans-serif'); lab(g, 'wavelength on a log scale (m)', x0, 18, '#14213d', 'left', 'bold 11px sans-serif');
      var n = S.dn, g2 = C2.g, W2 = C2.w, H2 = C2.h, cx = W2 / 2, cy = H2 / 2, R = Math.min(W2, H2) / 2 - 30, ok = n === Math.round(n);
      g2.strokeStyle = '#d6dbe8'; g2.lineWidth = 1; g2.setLineDash([4, 3]); g2.beginPath(); g2.arc(cx, cy, R, 0, 7); g2.stroke(); g2.setLineDash([]); dot(g2, cx, cy, '#c2410c', 4);
      g2.strokeStyle = ok ? '#1a8f5a' : '#e5484d'; g2.lineWidth = 2.4; g2.beginPath(); for (i = 0; i <= 360; i++) { var th = i / 360 * 2 * Math.PI, rr = R + 14 * Math.sin(n * th), xx = cx + rr * Math.cos(th), yy = cy - rr * Math.sin(th); if (i) g2.lineTo(xx, yy); else g2.moveTo(xx, yy); } g2.stroke();
      lab(g2, ok ? 'the wave joins itself: allowed orbit' : 'the ends do not meet: the wave cancels itself', cx, H2 - 8, ok ? '#1a8f5a' : '#e5484d', 'center', 'bold 11px sans-serif');
      var nn = Math.round(n), rn = A0 * nn * nn * 1e-12, vn = 2.18e6 / nn, ln = H / (ME * vn);
      o.innerHTML = sb('<div class="oc-eq">' + (volt ? 'v = √(2qV / m) = √(2 × ' + P[2] + ' × 1.602 × 10⁻¹⁹ × ' + f3(Vv) + ' / ' + sci(m, 4) + ') = ' + sci(v, 3) + ' m s⁻¹ · ' : 'v = ' + sci(v, 3) + ' m s⁻¹ · ') + 'λ = h / mv = 6.626 × 10⁻³⁴ / (' + sci(m, 4) + ' × ' + sci(v, 3) + ') = <b>' + sci(lam, 3) + ' m</b>' + (lam > 1e-12 && lam < 1e-3 ? ' = ' + f3(lam * 1e9) + ' nm' : '') + '</div>' +
        (S.dm === 'V' && P[2] === 0 ? '<div class="oc-alert">A ball has no charge, so a voltage cannot accelerate it. Its speed is used instead.</div>' : '') +
        (v > 3e7 ? '<div class="oc-alert">This speed is above a tenth of the speed of light, so the simple formula is only approximate (relativity is not part of this chapter).</div>' : '') +
        '<div class="oc-eq" style="margin-top:6px">' + (S.dp === 'e' && volt ? 'JEE shortcut: λ ≈ 1.227 / √V nm = 1.227 / √' + f3(Vv) + ' = <b>' + f3(1.227 / Math.sqrt(Vv)) + ' nm</b> · ' : '') + (lam > 1e-11 && lam < 1e-8 ? 'Comparable with the size of an atom: diffraction by a crystal shows the wave.' : lam < 1e-20 ? 'Far smaller than a nucleus: no experiment can detect this wave.' : lam < 1e-11 ? 'Smaller than an atom: wave effects are hard to see.' : 'Longer than an atom.') + '</div>' +
        (ok ? '<div class="oc-eq" style="margin-top:6px">Orbit n = ' + nn + ': r = 52.9 × ' + (nn * nn) + ' pm = ' + f3(rn * 1e12) + ' pm, v = 2.18 × 10⁶ / ' + nn + ' = ' + sci(vn, 3) + ' m s⁻¹, λ = h / m_e v = <b>' + f3(ln * 1e12) + ' pm</b> · 2πr / λ = ' + f3(2 * Math.PI * rn) + ' / ' + sci(ln, 3) + ' = <b>' + (2 * Math.PI * rn / ln).toFixed(2) + '</b> = n</div>' : '<div class="oc-alert">2.5 wavelengths do not fit the circumference, so this is not a stationary state. Only whole numbers n = 1, 2, 3 … give allowed orbits (JEE link: 2πr = nλ gives m_e v r = nh/2π).</div>') +
        '<p class="oc-why">λ = h/mv: a large mass or a high speed gives a tiny wavelength. That is why a moving ball shows no wave behaviour while an electron does. Masses: electron 9.109 × 10⁻³¹ kg, proton 1.673 × 10⁻²⁷ kg, α particle 6.645 × 10⁻²⁷ kg.</p>');
    }
  };

  /* 4 · Heisenberg’s uncertainty principle */
  SIM.heis = {
    html: function () {
      return '<div class="oc-ctl"><label>object</label>' + pills('hp', Object.keys(HPART).map(function (k) { return [k, HPART[k][0]]; }), S.hp, 'or') + '</div>' + slider('hx', 'log₁₀ of Δx, the uncertainty in position (m)', -15, -2, 0.1) + canvas('cv-h', 280) + '<div class="oc-out" id="o-h"></div>';
    },
    update: function () {
      var o = $('#o-h'), C = ctx2d('cv-h'); if (!o || !C) return;
      var P = HPART[S.hp], m = P[1], dx = Math.pow(10, S.hx), dv = H / (4 * Math.PI * m * dx), g = C.g, W = C.w, i;
      var fr = (S.hx + 15) / 13, sx = 0.04 + fr * 0.3, sv = 0.04 + (1 - fr) * 0.3, pw = (W - 60) / 2;
      [['position: spread Δx', sx, 20, '#2a6be0'], ['speed: spread Δv', sv, 40 + pw, '#ff6b0a']].forEach(function (q) { var x0 = q[2], y0 = 130; line(g, x0, y0, x0 + pw, y0, '#14213d', 1.2); g.fillStyle = q[3]; g.globalAlpha = 0.25; g.beginPath(); g.moveTo(x0, y0); for (i = 0; i <= 100; i++) { var t = i / 100, yy = y0 - 90 * Math.exp(-Math.pow((t - 0.5) / q[1], 2) / 2) * Math.min(1, 0.12 / q[1] + 0.25); g.lineTo(x0 + t * pw, yy); } g.lineTo(x0 + pw, y0); g.closePath(); g.fill(); g.globalAlpha = 1; lab(g, q[0], x0 + pw / 2, y0 + 16, '#14213d', 'center', 'bold 11px sans-serif'); });
      lab(g, 'narrow in one, wide in the other (schematic)', W / 2, 16, '#5b6785', 'center');
      var x0 = 20, w = W - 40, y = 220, L = function (e) { return x0 + (e + 30) / 40 * w; };
      line(g, x0, y, x0 + w, y, '#14213d', 1.5); for (i = -30; i <= 10; i += 5) { line(g, L(i), y - 4, L(i), y + 4, '#14213d', 1); lab(g, '10' + supn(i), L(i), y + 18, '#5b6785', 'center', '10px sans-serif'); }
      [['snail', -3], ['car', 1.5], ['electron in H', 6.34], ['light', 8.48]].forEach(function (r, j) { line(g, L(r[1]), y - 4, L(r[1]), y - 16 - (j % 2) * 12, '#9aa6c4', 1); lab(g, r[0], L(r[1]), y - 20 - (j % 2) * 12, '#5b6785', 'center', '10px sans-serif'); });
      var le = Math.log10(dv); dot(g, L(Math.max(-30, Math.min(10, le))), y, '#e5484d', 6); lab(g, 'minimum Δv on a log scale (m s⁻¹)', x0, y - 50, '#14213d', 'left', 'bold 11px sans-serif');
      o.innerHTML = sb('<div class="oc-eq">Δv ≥ h / (4π m Δx) = 6.626 × 10⁻³⁴ / (4π × ' + sci(m, 4) + ' × ' + sci(dx, 2) + ') = <b>' + sci(dv, 3) + ' m s⁻¹</b> · Δp = m Δv ≥ ' + sci(m * dv, 3) + ' kg m s⁻¹</div>' +
        '<div class="oc-eq" style="margin-top:6px">Δx is <b>' + f3(dx / 1e-10) + '</b> times the width of an atom (about 10⁻¹⁰ m)</div>' +
        (dv > CL ? '<div class="oc-alert">The minimum Δv is above the speed of light. A ' + P[0] + ' cannot be confined this tightly; this is why an electron cannot sit inside a nucleus.</div>' : dv > 1e5 && m < 1e-20 ? '<div class="oc-alert">The uncertainty in speed is comparable with the speed of an electron in an atom (2.18 × 10⁶ m s⁻¹ in hydrogen): a definite orbit has no meaning.</div>' : dv < 1e-10 ? '<div class="oc-good">The uncertainty is far below anything measurable: for everyday objects the principle has no practical effect.</div>' : '') +
        '<p class="oc-why">Squeezing Δx raises the minimum Δv in the same proportion, and a heavier object has a smaller Δv for the same Δx. The principle is not about clumsy instruments; it is a property of matter. h = 6.626 × 10⁻³⁴ J s.</p>');
    }
  };

  /* 5 · quantum numbers and orbital shapes */
  function lobes(g, cx, cy, ang, len, wid, c1, c2) { [0, Math.PI].forEach(function (a, j) { g.save(); g.translate(cx, cy); g.rotate(ang + a); g.fillStyle = j ? c2 : c1; g.globalAlpha = 0.8; g.beginPath(); g.ellipse(len / 2, 0, len / 2, wid, 0, 0, 7); g.fill(); g.restore(); }); g.globalAlpha = 1; }
  SIM.qn = {
    html: function () {
      return '<div class="oc-ctl"><label>n (shell)</label>' + pills('qn', [[1, '1'], [2, '2'], [3, '3'], [4, '4']], S.qn, 'or') + '</div>' +
        '<div class="oc-ctl"><label>l (subshell)</label>' + pills('ql', [[0, '0 (s)'], [1, '1 (p)'], [2, '2 (d)'], [3, '3 (f)']], S.ql, 'or') + '</div>' +
        '<div class="oc-ctl"><label>m_l</label>' + pills('qm', [-3, -2, -1, 0, 1, 2, 3].map(function (v) { return [v, (v > 0 ? '+' : v < 0 ? '−' : '') + Math.abs(v)]; }), S.qm, 'or') + '</div>' +
        '<div class="oc-ctl"><label>m_s</label>' + pills('qs', [['+', '+1/2'], ['-', '−1/2']], S.qs, 'or') + '</div>' + canvas('cv-q', 260) + '<div class="oc-out" id="o-q"></div>';
    },
    update: function () {
      var o = $('#o-q'), C = ctx2d('cv-q'); if (!o || !C) return;
      var n = S.qn, l = S.ql, ml = S.qm, L = 'spdf'[l], okL = l <= n - 1, okM = Math.abs(ml) <= l, ok = okL && okM, g = C.g, W = C.w, Hh = C.h, cx = W / 2, cy = Hh / 2 - 6, R = Math.min(W, Hh) / 2 - 30, rad = n - l - 1, i;
      if (!ok) {
        line(g, cx - 50, cy - 50, cx + 50, cy + 50, '#e5484d', 6); line(g, cx + 50, cy - 50, cx - 50, cy + 50, '#e5484d', 6);
        lab(g, !okL ? n + L + ' does not exist: l must be less than n' : 'm_l = ' + ml + ' is not allowed when l = ' + l, cx, Hh - 14, '#e5484d', 'center', 'bold 12px sans-serif');
        o.innerHTML = sb('<div class="oc-alert">' + (!okL ? 'For n = ' + n + ', l can be 0 to ' + (n - 1) + ' only, so the ' + n + L + ' subshell does not exist.' : 'For l = ' + l + ', m_l runs from −' + l + ' to +' + l + ' (' + (2 * l + 1) + ' values).') + '</div><p class="oc-why">Allowed subshells for n = ' + n + ': ' + [0, 1, 2, 3].filter(function (x) { return x < n; }).map(function (x) { return n + 'spdf'[x] + ' (' + (2 * x + 1) + ' orbital' + (x ? 's' : '') + ')'; }).join(', ') + ' = ' + (n * n) + ' orbitals, ' + (2 * n * n) + ' electrons.</p>');
        return;
      }
      line(g, cx - R - 10, cy, cx + R + 10, cy, '#e3e8f3', 1); line(g, cx, cy - R - 10, cx, cy + R + 10, '#e3e8f3', 1);
      var name = n + L, c1 = '#2a6be0', c2 = '#ff6b0a';
      if (l === 0) { for (i = rad; i >= 0; i--) { g.fillStyle = i % 2 ? c2 : c1; g.globalAlpha = 0.75; g.beginPath(); g.arc(cx, cy, R * (0.55 + 0.45 * (i + 1) / (rad + 1)) * (n === 1 ? 0.6 : 1) * (i + 1) / (rad + 1), 0, 7); g.fill(); } g.globalAlpha = 1; }
      else if (l === 1) { var ang = ml === 0 ? -Math.PI / 2 : ml === 1 ? 0 : -Math.PI / 4; name += '_' + (ml === 0 ? 'z' : ml === 1 ? 'x' : 'y'); lobes(g, cx, cy, ang, R, R * 0.32, c1, c2); if (rad > 0) lobes(g, cx, cy, ang, R * 0.35, R * 0.14, c2, c1); line(g, cx + 80 * Math.cos(ang + Math.PI / 2), cy + 80 * Math.sin(ang + Math.PI / 2), cx - 80 * Math.cos(ang + Math.PI / 2), cy - 80 * Math.sin(ang + Math.PI / 2), '#14213d', 1, [4, 3]); }
      else if (l === 2) {
        if (ml === 0) { name += '_z²'; lobes(g, cx, cy, -Math.PI / 2, R, R * 0.28, c1, c1); g.strokeStyle = c2; g.lineWidth = 9; g.globalAlpha = 0.75; g.beginPath(); g.ellipse(cx, cy, R * 0.5, R * 0.14, 0, 0, 7); g.stroke(); g.globalAlpha = 1; }
        else { var base = ml === 2 ? 0 : Math.PI / 4; name += { 2: '(x²−y²)', '-2': '_xy', 1: '_xz', '-1': '_yz' }[ml]; lobes(g, cx, cy, base, R, R * 0.26, c1, c1); lobes(g, cx, cy, base + Math.PI / 2, R, R * 0.26, c2, c2); }
      } else { lab(g, 'f orbitals: 7 orbitals of more complex shape', cx, cy, '#14213d', 'center', 'bold 13px sans-serif'); lab(g, '(their shapes are not needed in Class 11)', cx, cy + 18, '#5b6785', 'center'); }
      lab(g, name, 14, 22, '#14213d', 'left', 'bold 16px sans-serif'); if (l < 3) lab(g, 'blue and orange: opposite signs of ψ', 14, Hh - 12, '#5b6785');
      var nl = n + l;
      o.innerHTML = sb('<div class="oc-eq">n = ' + n + ', l = ' + l + ', m_l = ' + ml + ', m_s = ' + (S.qs === '+' ? '+1/2' : '−1/2') + ' → an electron in a <b>' + n + L + '</b> orbital' + (l === 1 || l === 2 ? ' (the picture shows ' + name + ')' : '') + ' · allowed</div>' +
        '<div class="oc-eq" style="margin-top:6px">Subshell ' + n + L + ': 2l + 1 = <b>' + (2 * l + 1) + ' orbitals</b>, up to <b>' + (2 * (2 * l + 1)) + ' electrons</b> · shell n = ' + n + ': n² = ' + (n * n) + ' orbitals, 2n² = ' + (2 * n * n) + ' electrons</div>' +
        '<div class="oc-eq" style="margin-top:6px">Nodes: radial n − l − 1 = <b>' + rad + '</b>, angular l = <b>' + l + '</b>, total n − 1 = ' + (n - 1) + ' · n + l = ' + nl + ' · JEE: orbital angular momentum √(l(l + 1)) h/2π = ' + (l ? '√' + (l * (l + 1)) + ' h/2π' : '0') + '</div>' +
        '<p class="oc-why">' + (l === 1 ? 'm_l = 0 is the p_z orbital; m_l = +1 and −1 combine to give p_x and p_y (shown here as x for +1 and y for −1, drawn tilted). ' : l === 2 ? 'm_l = 0 is d_z²; the pairs ±1 and ±2 combine to give d_xz, d_yz and d_x²−y², d_xy (one of each pair is shown). ' : '') + 'The dashed line is a nodal plane; inner shapes of opposite colour stand for radial nodes. The picture is a sketch of the shape, not a scale drawing.</p>');
    }
  };

  /* 6 · electronic configuration */
  var ORD = ['1s', '2s', '2p', '3s', '3p', '4s', '3d', '4p', '5s', '4d', '5p'], CAP = { s: 2, p: 6, d: 10 };
  function neutral(Z) {
    var c = {}, left = Z; ORD.forEach(function (s) { var k = Math.min(left, CAP[s[1]]); if (k > 0) c[s] = k; left -= k; });
    if (Z === 24) { c['4s'] = 1; c['3d'] = 5; } if (Z === 29) { c['4s'] = 1; c['3d'] = 10; }
    return c;
  }
  function ionise(Z, q) {
    var c = neutral(Z), k;
    if (q > 0) { for (k = 0; k < q; k++) { var keys = Object.keys(c).filter(function (s) { return c[s] > 0; }).sort(function (a, b) { return (+b[0] - +a[0]) || ('spd'.indexOf(b[1]) - 'spd'.indexOf(a[1])); }); if (!keys.length) break; c[keys[0]]--; if (!c[keys[0]]) delete c[keys[0]]; } }
    if (q < 0) { for (k = 0; k < -q; k++) { var nx = ORD.filter(function (s) { return (c[s] || 0) < CAP[s[1]]; })[0]; c[nx] = (c[nx] || 0) + 1; } }
    return c;
  }
  function written(c, from) { return Object.keys(c).filter(function (s) { return c[s] > 0 && (!from || from.indexOf(s) < 0); }).sort(function (a, b) { return (+a[0] - +b[0]) || ('spd'.indexOf(a[1]) - 'spd'.indexOf(b[1])); }).map(function (s) { return s + supn(c[s]); }).join(' '); }
  var CORES = [[36, 'Kr', ['1s', '2s', '2p', '3s', '3p', '3d', '4s', '4p']], [18, 'Ar', ['1s', '2s', '2p', '3s', '3p']], [10, 'Ne', ['1s', '2s', '2p']], [2, 'He', ['1s']]];
  function short(c, ne) {
    var i; for (i = 0; i < CORES.length; i++) { var co = CORES[i]; if (co[0] < ne && co[2].every(function (s) { return c[s] === CAP[s[1]]; })) { var rest = written(c, co[2]); return '[' + co[1] + ']' + (rest ? ' ' + rest : ''); } }
    return written(c);
  }
  SIM.config = {
    html: function () {
      return slider('cz', 'atomic number Z', 1, 36, 1) + '<div class="oc-ctl"><label>charge</label>' + pills('cq', [[-2, '2−'], [-1, '1−'], [0, 'neutral atom'], [1, '1+'], [2, '2+'], [3, '3+']], S.cq, 'or') + '</div>' +
        '<div class="oc-ctl"><label>jump to</label>' + pills('cjump', [[7, 'N'], [8, 'O'], [24, 'Cr'], [26, 'Fe'], [29, 'Cu'], [30, 'Zn']], '', '') + '</div>' + canvas('cv-k', 280) + '<div class="oc-out" id="o-k"></div>';
    },
    update: function () {
      var o = $('#o-k'), C = ctx2d('cv-k'); if (!o || !C) return;
      var Z = S.cz, q = S.cq, ne = Z - q, sym = EL[Z - 1] + (q ? (Math.abs(q) > 1 ? Math.abs(q) : '') + (q > 0 ? '+' : '−') : ''), symS = EL[Z - 1] + (q ? supn((Math.abs(q) > 1 ? Math.abs(q) : '') + (q > 0 ? '+' : '-')) : ''), g = C.g, W = C.w, Hh = C.h;
      if (ne <= 0) { lab(g, 'No electrons would be left.', W / 2, Hh / 2, '#c2410c', 'center', 'bold 13px sans-serif'); o.innerHTML = '<div class="oc-alert">' + esc(EL[Z - 1]) + ' has only ' + Z + ' electron' + (Z > 1 ? 's' : '') + ', so a ' + q + '+ ion is not possible. Lower the charge.</div>'; return; }
      var c = ionise(Z, q), unp = 0, maxN = Math.max.apply(null, Object.keys(c).map(function (s) { return +s[0]; })), bw = Math.min(26, (W - 120) / 9), rowH = Math.min(46, (Hh - 30) / maxN), n;
      for (n = 1; n <= maxN; n++) {
        var y = 16 + (n - 1) * rowH, x = 12; ['s', 'p', 'd'].forEach(function (L) {
          var li = 'spd'.indexOf(L); if (li > n - 1) return; var key = n + L, k = c[key] || 0, orb = 2 * li + 1, j; lab(g, key, x, y + bw * 0.7, k ? '#14213d' : '#b8c0d4', 'left', 'bold 12px sans-serif'); x += 22;
          for (j = 0; j < orb; j++) { var bx = x + j * bw; g.strokeStyle = k ? '#14213d' : '#d6dbe8'; g.lineWidth = 1.2; g.strokeRect(bx, y, bw, bw); var up = k >= j + 1, dn = k >= orb + j + 1; if (up) arrow(g, bx + bw * 0.32, y + bw - 4, bx + bw * 0.32, y + 4, '#2a6be0', 1.6); if (dn) arrow(g, bx + bw * 0.68, y + 4, bx + bw * 0.68, y + bw - 4, '#ff6b0a', 1.6); }
          unp += k <= orb ? k : 2 * orb - k; x += orb * bw + 14;
        });
      }
      var aufbau = ORD.filter(function (s) { return c[s]; }).map(function (s) { return s + supn(c[s]); }).join(' '), mu = Math.sqrt(unp * (unp + 2)), exc = q === 0 && (Z === 24 || Z === 29), exp = exc ? (Z === 24 ? '[Ar] 3d⁴ 4s²' : '[Ar] 3d⁹ 4s²') : '';
      var iso = (q !== 0 && [2, 10, 18, 36].indexOf(ne) >= 0) ? ' It is isoelectronic with ' + { 2: 'He', 10: 'Ne', 18: 'Ar', 36: 'Kr' }[ne] + '.' : '';
      o.innerHTML = sb('<div class="oc-eq"><b>' + symS + '</b> (Z = ' + Z + ', ' + ne + ' electrons): <b>' + short(c, ne) + '</b></div>' +
        '<div class="oc-eq" style="margin-top:6px">Full, written by shell: ' + written(c) + ' · in filling (Aufbau) order: ' + aufbau + '</div>' +
        '<div class="oc-eq" style="margin-top:6px">Unpaired electrons: <b>' + unp + '</b> (' + (unp ? 'paramagnetic' : 'diamagnetic') + ') · JEE: spin-only μ = √(n(n + 2)) = √' + (unp * (unp + 2)) + ' = <b>' + mu.toFixed(2) + ' BM</b></div>' +
        (exc ? '<div class="oc-good">Exception: Aufbau alone predicts ' + exp + '. The real configuration has one 4s electron moved into 3d to make it ' + (Z === 24 ? 'half-filled (d⁵)' : 'completely filled (d¹⁰)') + ', which is more stable because of its symmetry and larger exchange energy.</div>' : '') +
        (q > 0 && Z > 20 && Z <= 30 ? '<div class="oc-good">JEE: the cation lost its 4s electrons before any 3d electron, because electrons leave from the highest n first.</div>' : '') +
        '<p class="oc-why">Boxes follow Hund’s rule: each orbital of a subshell gets one electron (blue, spin up) before any gets a second (orange, spin down), and Pauli allows only two per box, of opposite spin.' + iso + ' Anions add electrons in Aufbau order.</p>');
    }
  };

  /* ------------------------------------------------------------------ exam weight and other tabs */
  var ANA = (function () { try { return JSON.parse($('#oc-ana').textContent); } catch (e) { return null; } })();
  var JEE = (ANA && ANA.jee) || {};

  function renderStart() {
    var ce = ANA && JEE[ANA.main];
    $('#kpis').innerHTML = [[T.length, 'topics'], [T.reduce(function (a, t) { return a + t.f.length; }, 0), 'formulas and facts'], [SIMS.length, 'simulations'], [ce ? ce.n : '–', 'JEE 2026 questions']].map(function (k) { return '<div class="oc-kpi"><b>' + k[0] + '</b><span>' + k[1] + '</span></div>'; }).join('');
    $('#p-start').innerHTML = '<h2 class="oc-sec">How to study this chapter</h2><p class="oc-lead">Structure of Atom tells a story: each model fixed what the last one could not explain. Learn it in that order, from the discovery of the particles, through Rutherford and Bohr, to the quantum mechanical model with its orbitals and quantum numbers, and finish with the rules that fill those orbitals. The numericals come from a handful of formulas: E = hν, the Bohr energies, λ = h/mv and Δx Δp ≥ h/4π.</p>' +
      '<ol class="oc-steps"><li><b>Particles and models.</b> Electron, proton and neutron; Thomson and Rutherford and why each failed.</li>' +
      '<li><b>Isotopes and isobars.</b> Count protons, neutrons and electrons for any atom or ion.</li>' +
      '<li><b>Light as wave and particle.</b> c = νλ, E = hν and the photoelectric effect. Use the photoelectric lab.</li>' +
      '<li><b>Spectra and Bohr.</b> The hydrogen series and the Bohr energies. Use the Bohr lab for every series.</li>' +
      '<li><b>Matter as a wave.</b> de Broglie and Heisenberg, and why they end the idea of an orbit.</li>' +
      '<li><b>Orbitals.</b> Quantum numbers, shapes and nodes, then Aufbau, Pauli and Hund. Use the quantum-number and configuration labs, and learn Cr and Cu.</li></ol>' +
      '<h3 class="oc-sub">Six formulas to know cold</h3><div class="oc-grid oc-g3">' + [['E = hν = hc / λ', 'energy of a photon'], ['hν = hν₀ + (1/2) m_e v²', 'photoelectric effect'], ['E_n = −2.18 × 10⁻¹⁸ (Z² / n²) J', 'Bohr energy'], ['r_n = 52.9 × (n² / Z) pm', 'Bohr radius'], ['λ = h / (m v)', 'de Broglie'], ['Δx × Δp ≥ h / 4π', 'Heisenberg']].map(function (x) { return '<div class="oc-card"><div class="oc-big" style="font-size:20px;overflow-x:auto;max-width:100%">' + ocTex(x[0]) + '</div><p>' + esc(x[1]) + '</p></div>'; }).join('') + '</div>' +
      '<div class="oc-two" style="margin-top:16px"><div class="oc-card"><span class="oc-chip ok">Class 11 exam</span><h3 style="margin-top:8px">Explain, then calculate</h3><p>School papers set on this chapter usually ask for experiments and their conclusions (cathode rays, α scattering), the limitations of each model, short numericals (photon energy, Bohr transitions, de Broglie and uncertainty) and configurations with quantum numbers. Write each observation with the conclusion it led to.</p></div>' +
      '<div class="oc-card"><span class="oc-chip vio">JEE Main</span><h3 style="margin-top:8px">' + (ce ? ce.n + ' questions in 2026' : 'A high-yield chapter') + '</h3><p>' + (ce ? 'Spread over ' + ce.shifts + ' of ' + ANA.shifts + ' shifts, ' + ce.e + ' easy and ' + ce.m + ' medium. ' : '') + 'Bohr energies of hydrogen-like ions, spectral-line ratios, the photoelectric equation and quantum numbers of a named electron come up again and again.</p></div></div>';
  }

  function renderTopics() {
    var t = T.filter(function (x) { return x.id === state.topic; })[0], sim = SIMS.filter(function (s) { return s.id === t.sim; })[0];
    $('#p-topics').innerHTML = '<div class="oc-chbar">' + T.map(function (x, i) { return '<button type="button" class="oc-chbtn" data-topic="' + x.id + '" aria-pressed="' + (x.id === state.topic) + '">' + x.icon + ' ' + (i + 1) + '. ' + rich(x.name) + '</button>'; }).join('') + '</div>' +
      '<div class="oc-card"><span class="oc-chip">Topic ' + (T.indexOf(t) + 1) + ' of ' + T.length + '</span><h2 class="oc-sec" style="margin-top:8px">' + t.icon + ' ' + rich(t.name) + '</h2><p style="margin:6px 0 0;max-width:820px">' + rich(t.idea) + '</p>' + (sim ? '<button type="button" class="oc-btn or" style="margin-top:12px" data-opensim="' + sim.id + '">🧪 Open the simulation: ' + rich(sim.title) + '</button>' : '') + '</div>' +
      '<h3 class="oc-sub">∑ Formulas and key facts</h3><div class="oc-scroll"><table class="oc-tbl"><tr><th>Formula or fact</th><th>Notes</th></tr>' + t.f.map(function (f) { return '<tr><td class="oc-mono" style="font-weight:600;color:var(--navy)">' + fx(f) + '</td><td>' + rich(f[1]) + '</td></tr>'; }).join('') + '</table></div>' +
      '<h3 class="oc-sub">📏 Thumb rules, with the exception</h3><ul class="oc-list">' + t.rules.map(function (r) { return '<li class="oc-rule"><b>' + rich(r[0]) + '</b><span class="exc">' + rich(r[1]) + '</span></li>'; }).join('') + '</ul>' +
      '<h3 class="oc-sub">🧠 How to remember it</h3><div class="oc-grid oc-g2">' + t.hooks.map(function (h) { return '<div class="oc-hook"><b>' + rich(h[0]) + '</b><span>' + rich(h[1]) + '</span></div>'; }).join('') + '</div>' +
      '<h3 class="oc-sub">⚠️ Mistakes examiners see most</h3><ul class="oc-list oc-mist">' + t.mist.map(function (m) { return '<li><b>Avoid:</b> ' + rich(m) + '</li>'; }).join('') + '</ul>' +
      '<div class="oc-two" style="margin-top:18px"><div class="oc-card"><span class="oc-chip ok">Class 11 exam focus</span><p style="margin-top:8px;color:var(--ink)">' + rich(t.board) + '</p></div><div class="oc-card"><span class="oc-chip vio">JEE focus</span><p style="margin-top:8px;color:var(--ink)">' + rich(t.jee) + '</p></div></div>' +
      '<div class="oc-btns" style="margin-top:16px">' + (T.indexOf(t) > 0 ? '<button type="button" class="oc-btn ghost" data-topic="' + T[T.indexOf(t) - 1].id + '">← Previous topic</button>' : '') + (T.indexOf(t) < T.length - 1 ? '<button type="button" class="oc-btn ghost" data-topic="' + T[T.indexOf(t) + 1].id + '">Next topic →</button>' : '') + '</div>';
  }

  function renderFormulas() {
    $('#p-formulas').innerHTML = '<h2 class="oc-sec">Formula sheet</h2><p class="oc-lead">Every formula and key fact in the chapter on one page, with when to use it. Lines marked JEE go beyond the Class 11 textbook. Print it or copy it into your formula notebook.</p><div class="oc-scroll"><table class="oc-tbl"><tr><th>Topic</th><th>Formula or fact</th><th>Use it when / notes</th></tr>' +
      T.map(function (t) { return t.f.map(function (f, i) { return '<tr><td>' + (i ? '' : '<b>' + t.icon + ' ' + rich(t.name) + '</b>') + '</td><td class="oc-mono" style="font-weight:600;color:var(--navy)">' + fx(f) + '</td><td>' + rich(f[1]) + '</td></tr>'; }).join(''); }).join('') + '</table></div>' +
      '<h3 class="oc-sub">Hydrogen series at a glance</h3><div class="oc-scroll"><table class="oc-tbl"><tr><th>Series</th><th>Ends on n₁</th><th>Starts from n₂</th><th>Region</th><th>First line (n₁ + 1 → n₁)</th></tr>' +
      [1, 2, 3, 4, 5].map(function (n) { var w = 1.0967e7 * (1 / (n * n) - 1 / ((n + 1) * (n + 1))); return '<tr><td><b>' + SERIES[n] + '</b></td><td>' + n + '</td><td>' + (n + 1) + ', ' + (n + 2) + ' …</td><td>' + (n === 1 ? 'ultraviolet' : n === 2 ? 'visible' : 'infrared') + '</td><td>' + f3(1e9 / w) + ' nm</td></tr>'; }).join('') + '</table></div>' +
      '<h3 class="oc-sub">Constants used on this page</h3><div class="oc-grid oc-g4">' + [['h', '6.626 × 10⁻³⁴ J s'], ['c', '3.00 × 10⁸ m s⁻¹'], ['m_e, e', '9.109 × 10⁻³¹ kg, 1.602 × 10⁻¹⁹ C'], ['N_A', '6.022 × 10²³ mol⁻¹'], ['Bohr energy', '2.18 × 10⁻¹⁸ J = 13.6 eV'], ['Bohr radius', '52.9 pm'], ['Rydberg constant', '1.097 × 10⁷ m⁻¹ = 109 677 cm⁻¹'], ['1 eV', '1.602 × 10⁻¹⁹ J']].map(function (c) { return '<div class="oc-card"><b class="oc-mono">' + rich(c[0]) + '</b><p>' + rich(c[1]) + '</p></div>'; }).join('') + '</div><div class="oc-btns" style="margin-top:14px"><button type="button" class="oc-btn ghost" onclick="window.print()">🖨️ Print this sheet</button></div>';
  }

  function renderSims() {
    var cur = SIMS.filter(function (s) { return s.id === state.sim; })[0];
    $('#p-sims').innerHTML = '<h2 class="oc-sec">Simulations</h2><p class="oc-lead">Predict first, then move the slider and check your prediction against the numbers. Each one covers an idea that students often get wrong. These are teaching models with standard constants, not measurements.</p><div class="oc-grid oc-g3 oc-simgrid">' +
      SIMS.map(function (s) { return '<button type="button" class="oc-card" data-sim="' + s.id + '" style="text-align:left;font-family:inherit;' + (s.id === state.sim ? 'border:2px solid var(--or);' : '') + '"><h3>' + s.icon + ' ' + rich(s.title) + '</h3><p>' + rich(s.desc) + '</p></button>'; }).join('') + '</div>' +
      '<div class="oc-sim" id="simbox" style="margin-top:16px"><div class="oc-simhead"><div><h3 style="font-size:22px">' + cur.icon + ' ' + rich(cur.title) + '</h3><p class="oc-small" style="margin:4px 0 0">' + rich(cur.desc) + '</p></div></div><div id="simbody">' + SIM[cur.id].html() + '</div></div>';
    requestAnimationFrame(function () { SIM[cur.id].update(); });
  }

  function jeeBlock(name) {
    var ce = JEE[name]; if (!ce) return '';
    var pp = ce.pp || [], mx = Math.max.apply(null, pp.concat([1])), names = ANA.shift_names || [], top = Math.max(ce.e, ce.m, ce.h), mood = top === ce.m ? 'mostly medium' : top === ce.e ? 'mostly easy' : 'mostly hard';
    return '<h3 class="oc-sub">📊 JEE Main 2026: ' + esc(name) + '</h3><div class="oc-grid oc-g3">' +
      '<div class="oc-card"><span class="oc-chip vio">JEE Main 2026</span><div class="oc-big" style="margin-top:8px">' + ce.n + '</div><p>' + esc(name) + ' questions of ' + ANA.chem + ' chemistry questions, in ' + ce.shifts + ' of ' + ANA.shifts + ' shifts' + (ce.tier ? ' (' + esc(ce.tier) + ')' : '') + '</p></div>' +
      '<div class="oc-card"><span class="oc-chip vio">Difficulty</span><div class="oc-big" style="margin-top:8px">' + ce.e + '/' + ce.m + '/' + ce.h + '</div><p>easy / medium / hard in JEE Main 2026: ' + mood + '</p></div>' +
      '<div class="oc-card"><span class="oc-chip vio">Sessions</span><div class="oc-big" style="margin-top:8px">' + ce.jan + ' + ' + ce.apr + '</div><p>questions in the January session and in the April session</p></div></div>' +
      (pp.length ? '<div style="display:flex;gap:4px;align-items:flex-end;height:90px;padding:8px;margin-top:12px;background:#fff;border:1px solid var(--line);border-radius:14px">' + pp.map(function (n, i) { return '<div title="' + esc(names[i] || '') + ': ' + n + '" style="flex:1;background:' + (n ? 'var(--or)' : '#eee8da') + ';height:' + Math.max(4, n / mx * 70) + 'px;border-radius:4px 4px 0 0"></div>'; }).join('') + '</div><p class="oc-small" style="margin-top:6px">Questions per shift. January ' + ce.jan + ', April ' + ce.apr + '.</p>' : '') +
      ((ce.topics || []).length ? '<div style="margin-top:6px">' + ce.topics.map(function (t) { return '<span class="oc-tag">' + esc(t) + '</span>'; }).join('') + '</div>' : '');
  }

  function renderPapers() {
    if (!ANA) { $('#p-papers').innerHTML = '<p class="oc-lead">Exam-weight data is not available right now.</p>'; return; }
    var L = ANA.links || {}, ce = JEE[ANA.main];
    var html = '<h2 class="oc-sec">Exam weight: how much Chapter 2 counts</h2><p class="oc-lead">Class 11 has no board paper, so there are no past board papers to count. What we can show is the weight CBSE gives this unit, and how often JEE Main 2026 asked it across all ' + ANA.shifts + ' shifts.</p><div class="oc-grid oc-g2">' +
      '<div class="oc-card"><span class="oc-chip ok">CBSE Class 11 curriculum</span><div class="oc-big" style="margin-top:8px">' + ANA.unit + ' marks</div><p>of 70 for ' + esc(ANA.unit_label || 'this unit') + '. In Class 11 chemistry each unit is one chapter, so this is the chapter’s own weight in the theory paper.</p></div>' +
      '<div class="oc-card"><span class="oc-chip ok">Your school’s paper</span><h3 style="margin-top:8px">Set by your school</h3><p>Each school sets its own Class 11 annual paper on the CBSE course structure, so the exact marks from Chapter 2 can vary. Ask your teacher for the blueprint of your annual exam.</p></div></div>';
    html += ce ? jeeBlock(ANA.main) : '<p class="oc-note">JEE Main 2026 figures for this chapter are not available right now.</p>';
    html += '<p class="oc-note">Electronic configuration from this chapter is also the base for periodic trends and bonding questions counted under those chapters.</p>';
    html += '<h3 class="oc-sub">🏋️ Practise it</h3><div class="oc-grid oc-g3">' +
      (L.mock ? '<a class="oc-card oc-tool" href="' + L.mock + '"><span class="oc-ico or">🧠</span><h3>EduPulse-JEE Mock Test Centre</h3><p>Full JEE Main papers and mocks with a confidence check. Your report shows each chemistry chapter separately.</p><span class="oc-go">Open mock tests →</span></a>' : '') +
      (L.reinforce ? '<a class="oc-card oc-tool" href="' + L.reinforce + '"><span class="oc-ico">🔁</span><h3>EduPulse Reinforcement</h3><p>Short daily sets from your mentor with a confidence check. Ask your mentor to assign a set on atomic structure.</p><span class="oc-go">Open my reinforcement →</span></a>' : '') +
      (L.map ? '<a class="oc-card oc-tool" href="' + L.map + '"><span class="oc-ico">∑</span><h3>JEE Main syllabus map</h3><p>Every chapter ranked by its 2026 questions, with key formulas.</p><span class="oc-go">Open →</span></a>' : '') +
      (L.pcm ? '<a class="oc-card oc-tool" href="' + L.pcm + '"><span class="oc-ico">📈</span><h3>PCM Analytics</h3><p>Marks against entrance routes, a chapter priority map and a study plan, for when you plan the next year.</p><span class="oc-go">Open →</span></a>' : '') +
      (L.hub ? '<a class="oc-card oc-tool" href="' + L.hub + '"><span class="oc-ico">🧪</span><h3>Chemistry Studio (Class 11)</h3><p>All the Class 11 chemistry chapters, each with topics, simulations and exam weight.</p><span class="oc-go">Open →</span></a>' : '') +
      (L.next ? '<a class="oc-card oc-tool" href="' + L.next + '"><span class="oc-ico">➡️</span><h3>Chemistry Studio (Class 12)</h3><p>Where this leads next year: d-block configurations and magnetic moments build directly on this chapter.</p><span class="oc-go">Open →</span></a>' : '') +
      '</div><p class="oc-note">Mentors: assign an EduPulse Reinforcement set from the mentor view after a student finishes this chapter.</p>';
    $('#p-papers').innerHTML = html;
  }

  function renderCards() {
    var cards = [];
    T.forEach(function (t) { t.hooks.forEach(function (h) { cards.push([t.name, 'Memory hook', h[0], rich(h[1])]); }); t.rules.forEach(function (r) { cards.push([t.name, 'Thumb rule', r[0], 'Watch out: ' + rich(r[1])]); }); t.f.forEach(function (f) { var k = f[2] === 'c' ? 'Equation' : f[2] === 't' ? 'Key fact' : 'Formula'; cards.push([t.name, k, k + ': ' + f[1], fx(f)]); }); });
    $('#p-cards').innerHTML = '<h2 class="oc-sec">Memory cards</h2><p class="oc-lead">' + cards.length + ' cards. Say the answer, then tap to flip. Formula and fact cards show the meaning first: recall the formula or the fact.</p><div class="oc-grid oc-g3">' + cards.map(function (x) {
      return '<div class="oc-flip" tabindex="0" role="button" aria-label="Flip card"><div class="oc-flip-in"><div class="oc-face"><small>' + rich(x[1]) + ' · ' + rich(x[0]) + '</small><b style="font-family:Fraunces,serif;font-size:17px;color:var(--navy)">' + rich(x[2]) + '</b></div><div class="oc-face back"><small>Answer</small><span>' + x[3] + '</span></div></div></div>'; }).join('') + '</div>';
  }

  function renderExam() {
    $('#p-exam').innerHTML = '<h2 class="oc-sec">Exam strategy</h2><p class="oc-lead">This chapter mixes descriptive answers (experiments, models and their limits) with short numericals. Marks are lost mainly to unit slips (nm to m, eV to J) and to the Cr and Cu exceptions.</p><h3 class="oc-sub">What to be able to write from memory</h3><ol class="oc-steps">' +
      ['Properties of cathode rays, and how e/m, e and m of the electron were found.', 'The three observations of α scattering, the conclusions, and the limitations of the Thomson and Rutherford models.', 'E = hν, the photoelectric equation, and the observations the wave theory could not explain.', 'The postulates of Bohr’s model, r_n and E_n with Z, and the limitations of the model.', 'The five hydrogen series with their n₁ and region.', 'λ = h/mv and Δx Δp ≥ h/4π, with what each means for an electron and for a ball.', 'The four quantum numbers with their allowed values, node formulas, the (n + l) rule, and the three filling rules with Cr and Cu.'].map(function (x) { return '<li>' + rich(x) + '</li>'; }).join('') + '</ol>' +
      '<div class="oc-two" style="margin-top:16px"><div class="oc-card"><span class="oc-chip ok">School exam answers</span><ul class="oc-list" style="margin-top:10px">' +
      ['For an experiment, draw a neat labelled sketch, then write observation → conclusion pairs.', 'For a limitation, name the fact the model could not explain.', 'Convert nm and pm to metres before E = hc/λ or λ = h/mv.', 'Show the sign: E_n is negative; ΔE for emission is energy given out.', 'Draw orbital boxes when asked for unpaired electrons, following Hund’s rule.', 'Write configurations by shell, for example [Ar] 3d⁵ 4s¹, not in filling order.'].map(function (t) { return '<li>✅ ' + rich(t) + '</li>'; }).join('') + '</ul></div>' +
      '<div class="oc-card"><span class="oc-chip vio">JEE Main</span><ul class="oc-list" style="margin-top:10px">' +
      ['Use 13.6 Z²/n² eV and E (eV) ≈ 1240/λ (nm) to save time.', 'For ratios of spectral lines, cancel the Rydberg constant and Z² first.', 'Number of lines from level n to ground: n(n − 1)/2.', 'For quantum numbers of the kth electron, fill in Aufbau order and remember the Cr and Cu exceptions.', 'Ions of transition metals lose 4s electrons first; then count unpaired electrons for √(n(n + 2)) BM.'].map(function (t) { return '<li>⚡ ' + rich(t) + '</li>'; }).join('') + '</ul></div></div>' +
      '<h3 class="oc-sub">A one-week plan for this chapter</h3><div class="oc-grid oc-g2">' + [['Days 1 and 2', 'Topics 1 to 4: particles, models, isotopes and waves. Write the experiments as observation → conclusion; ten c = νλ and particle-counting problems.'], ['Days 3 and 4', 'Topics 5 to 7: photoelectric effect, spectra and Bohr. Photoelectric and Bohr labs; fifteen energy, wavelength and series problems.'], ['Day 5', 'Topics 8 and 9: de Broglie and Heisenberg. Both labs; ten numericals with careful units.'], ['Days 6 and 7', 'Topics 10 to 12: quantum numbers, shapes and configurations. Quantum-number and configuration labs; write configurations of Z = 1 to 30 and their common ions from memory.']].map(function (w) { return '<div class="oc-card"><span class="oc-chip or">' + w[0] + '</span><p style="margin-top:8px;color:var(--ink)">' + rich(w[1]) + '</p></div>'; }).join('') + '</div>';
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
      if (d.pill === 'cjump') { S.cz = +d.v; S.cq = 0; return rerender(); }
      S[d.pill] = isNaN(+d.v) ? d.v : +d.v;
      if (RERENDER[d.pill]) return rerender();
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
