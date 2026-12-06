/* Physics Studio · Chapter 12 · Atoms (members).
   Topics, formula sheet, seven simulations, past papers, memory cards and exam strategy. Static data; nothing is stored or sent.
   Constants used: c = 3 × 10⁸ m/s, h = 6.63 × 10⁻³⁴ J s, e = 1.6 × 10⁻¹⁹ C, a₀ = 0.529 × 10⁻¹⁰ m, Rydberg constant R = 1.097 × 10⁷ m⁻¹,
   E₁ = −13.6 eV, hc = 1240 eV nm, e²/(4πε₀) = 1.44 MeV fm, alpha-particle mass 6.64 × 10⁻²⁷ kg. Apostrophes use ’.
   CBSE 2025-26 syllabus (Class 12 Physics 042, Chapter 12, read from the official curriculum PDF): alpha-particle scattering experiment; Rutherford’s model of atom;
   Bohr model of hydrogen atom, expression for radius of nth possible orbit, velocity and energy of electron in nth orbit, hydrogen line spectra (qualitative treatment only).
   Anything beyond that wording is labelled enrichment. */
(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  var esc = function (s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); };
  var tx = function (s) { return esc(s).replace(/_([A-Za-z0-9]+)/g, '<sub>$1</sub>'); };   /* plain text with _x converted to a real subscript */
  var RYD = 1.097e7, A0 = 0.529e-10, E1 = 13.6, HC = 1240, V1 = 2.18e6, HBAR = 6.63e-34 / (2 * Math.PI), MA = 6.64e-27, QE = 1.6e-19, KE2 = 1.44;
  var SUP = { '-': '⁻', 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹' };
  function sci(x, d) {
    d = d == null ? 3 : d; if (!isFinite(x)) return '∞'; if (Math.abs(x) < 1e-300) return '0';
    var a = Math.abs(x), p = Math.floor(Math.log10(a)), m = x / Math.pow(10, p);
    if (Math.abs(+m.toFixed(d - 1)) >= 10) { p += 1; m = x / Math.pow(10, p); }
    if (p >= -2 && p <= 3) return (+x.toPrecision(d)).toString();
    return m.toFixed(d - 1) + ' × 10' + String(p).split('').map(function (c) { return SUP[c]; }).join('');
  }
  function nmTxt(nm) { return nm >= 1000 ? sci(nm / 1000, 4) + ' μm' : sci(nm, 4) + ' nm'; }
  function deg(r) { return r * 180 / Math.PI; }
  function hueOf(nm) { return Math.max(0, Math.min(270, 270 * (700 - nm) / 300)); }
  function region(nm) { return nm < 400 ? 'ultraviolet' : nm <= 700 ? 'visible' : 'infrared'; }
  var SERIES = ['', 'Lyman', 'Balmer', 'Paschen', 'Brackett', 'Pfund'];
  function lamNm(ni, nf) { return 1e9 / (RYD * (1 / (nf * nf) - 1 / (ni * ni))); }   /* Rydberg formula */
  function dE(ni, nf) { return E1 * (1 / (nf * nf) - 1 / (ni * ni)); }            /* eV, positive when ni > nf */

  /* ------------------------------------------------------------------ topics */
  var T = [
    { id: 'alpha', icon: '🎯', name: 'Alpha-particle scattering experiment',
      idea: 'In 1909 Geiger and Marsden, working with Rutherford, fired a narrow beam of alpha particles at a very thin gold foil inside a vacuum chamber and counted the flashes on a zinc sulphide screen that could be moved round the foil. An alpha particle is a helium nucleus: charge +2e and about 7300 times the mass of an electron. Most alpha particles went almost straight through. A small fraction were deflected through small angles, and a very few were turned through more than 90 degrees, some almost straight back. NCERT quotes about 1 in 8000 deflected by more than 90 degrees. The big surprise was the rebound: it needs a strong force from a heavy, concentrated charge.',
      f: [['d_atom ≈ 10⁻¹⁰ m, d_nucleus ≈ 10⁻¹⁵ m', 'the nucleus is about 10⁵ times smaller than the atom, so most of the atom is empty space'], ['q_α = +2e, m_α = 6.64 × 10⁻²⁷ kg', 'the alpha particle: a helium nucleus, charge +2e and mass about 4 u'], ['b = (d₀ / 2) cot(θ/2)', 'impact parameter b and deflection θ for a point nucleus (enrichment, beyond CBSE 2025-26)'], ['N(θ) ∝ 1 / sin⁴(θ/2)', 'Rutherford’s scattering law: number of alpha particles per unit solid angle (enrichment, beyond CBSE 2025-26)']],
      rules: [['Most alpha particles go straight through, so most of an atom is empty space', 'The foil must be very thin. In a thick foil one alpha particle can be scattered several times and the single-collision picture fails.'],
        ['A few large-angle deflections mean the positive charge and nearly all the mass sit in a very small nucleus', 'An electron cannot turn a much heavier alpha particle back, so the deflections come from the nucleus.'],
        ['A smaller impact parameter b gives a larger deflection; b = 0 (head-on) sends the alpha back along its path', 'This is for a point nucleus, and for energies low enough that the alpha particle never reaches the nuclear surface.'],
        ['Only a very small fraction of alpha particles rebound, which tells us the nucleus is tiny', 'The fraction is small because an alpha particle has to pass very close to a nucleus to be turned back.'],
        ['The number scattered falls very fast as the angle rises, N ∝ 1/sin⁴(θ/2) (enrichment)', 'This is for a thin foil of one kind of nucleus and a point-like nucleus.']],
      hooks: [['“Straight through: empty. Bounce back: tiny, heavy, positive core”', 'The two observations and their two conclusions.'], ['“A few reflected, so the core is small”', 'Few large-angle events means a small target.']],
      mist: ['Saying the alpha particles are deflected by the electrons in the foil.', 'Saying most alpha particles bounce back, or that the nucleus is as large as the atom.', 'Writing that the nucleus is negatively charged: the alpha particles are repelled, so it is positive.'],
      board: 'Why most alpha particles go straight through the foil (2023-24 Q4: most of the atom is empty space). The experiment and its conclusions are also standard board material.', jee: 'The reason few alpha particles rebound, and which quantity (impact parameter) controls the deflection. JEE 2026 had a question on why few alpha particles rebound.', sim: 'scatter', sim2: 'counts' },
    { id: 'ruth', icon: '☀️', name: 'Rutherford’s nuclear model and its limits',
      idea: 'Rutherford pictured the atom as a tiny positively charged nucleus holding almost all the mass, with electrons going round it in circles like planets round the Sun. The electric attraction supplies the centripetal force. The model explained the scattering but had two serious problems. A circling electron is accelerating, so classical electromagnetism says it should radiate energy and spiral into the nucleus, which would make atoms unstable. The model also predicts a continuous range of colours, while real atoms give only sharp lines.',
      f: [['m v² / r = e² / (4π ε₀ r²)', 'electrostatic force on the electron supplies the centripetal force (hydrogen, Z = 1)'], ['K = e² / (8π ε₀ r)', 'kinetic energy of the orbiting electron'], ['U = − e² / (4π ε₀ r)', 'electrostatic potential energy, taking U = 0 at infinite separation'], ['E = K + U = − e² / (8π ε₀ r)', 'total energy: negative because the electron is bound'], ['K = − E, U = 2E', 'the same three results combined, for any circular orbit under an inverse-square attraction']],
      rules: [['The orbiting electron is accelerating, so classical physics says it radiates and spirals in', 'Bohr’s model simply declares that certain orbits do not radiate.'],
        ['A spiralling electron would give out a continuous range of frequencies', 'Atoms give line spectra with particular frequencies only. This is the second failure.'],
        ['The total energy is negative for a bound electron, E = −K', 'The zero of potential energy is at infinite separation. A different zero changes U and E but not K.'],
        ['Rutherford’s model explains the scattering results', 'It does not explain why the atom is stable or why spectra consist of lines.']],
      hooks: [['“Circles radiate, atoms don’t, spectra are lines”', 'The three things the Rutherford model could not explain.'], ['“K = −E, U = 2E”', 'Total energy is minus the kinetic energy; potential energy is twice the total.']],
      mist: ['Saying the model fails because the nucleus is too small.', 'Forgetting that the failure needs both parts: the electron would radiate, and the spectrum would not be a set of lines.', 'Writing the total energy as positive.'],
      board: 'Limitations of Rutherford’s model, and how Bohr’s postulates answer them. Also standard: K, U and E of the orbiting electron.', jee: 'Using K = −E and U = 2E in energy questions; the stability argument as a reason-type question.', sim: 'scatter' },
    { id: 'closest', icon: '📏', name: 'Impact parameter and distance of closest approach (enrichment, beyond CBSE 2025-26)',
      idea: 'Take an alpha particle of kinetic energy K fired at a nucleus of atomic number Z. In a head-on approach it slows down, stops at a distance d₀ where all its kinetic energy has become electric potential energy, and turns back. For a glancing approach with impact parameter b (the perpendicular distance the undeflected path would miss the nucleus by), it is deflected by an angle θ. This is not part of the CBSE 2025-26 syllabus wording, but 2024-25 Q8 asked for the speed that halves the closest approach, so the idea is worth knowing.',
      f: [['K = ½ m v²', 'kinetic energy of the alpha particle'], ['d₀ = 2 Z e² / (4π ε₀ K)', 'closest approach in a head-on collision: K = (2e)(Ze) / (4π ε₀ d₀)'], ['d₀ (fm) = 2.88 Z / K (MeV)', 'a quick form using e²/(4πε₀) = 1.44 MeV fm'], ['d₀ ∝ 1 / K ∝ 1 / v²', 'double the energy and d₀ halves; to halve d₀ the speed rises by √2 (2024-25 Q8)'], ['b = (d₀ / 2) cot(θ/2)', 'impact parameter for a deflection θ'], ['d_min = (d₀ / 2)(1 + 1 / sin(θ/2))', 'closest distance reached for a deflection θ; equals d₀ when θ = 180°']],
      rules: [['d₀ is proportional to 1/K: double the kinetic energy and d₀ halves', 'This is for the same nucleus and a head-on approach. Speed enters as v², so d₀ halves when v is multiplied by √2.'],
        ['At the head-on closest approach all the kinetic energy has become potential energy', 'For a glancing approach the alpha particle is still moving at its closest point, because angular momentum is conserved, so the kinetic energy is not zero there.'],
        ['Use energy conservation: K = 2Ze²/(4πε₀ d₀)', 'The nucleus is treated as fixed and as a point. It is valid only if d₀ is larger than the nuclear radius; at very high energy the alpha particle enters the nucleus and the formula fails.'],
        ['Larger b means smaller deflection θ', 'θ = 2 tan⁻¹(d₀ / 2b): b = d₀/2 gives 90°, and b = 0 gives 180°.']],
      hooks: [['“Half the distance, root-two the speed”', 'd ∝ 1/v².'], ['“All motion becomes potential at the turning point”', 'Head-on: K → U at d₀.']],
      mist: ['Writing d₀ ∝ 1/v so that the speed doubles when d halves: it is v².', 'Using the charge of the alpha particle as e instead of 2e.', 'Forgetting that the target charge is Ze (79e for gold).'],
      board: 'Not in the CBSE 2025-26 syllabus text, but 2024-25 Q8 asked how the speed changes when the closest approach halves (answer √2 V).', jee: 'Closest approach from K, Z and the ratio form d ∝ 1/K; deflection angle from the impact parameter is rarer.', sim: 'closest', sim2: 'scatter' },
    { id: 'bohr', icon: '🪐', name: 'Bohr’s model of the hydrogen atom: the three postulates',
      idea: 'In 1913 Bohr kept Rutherford’s orbits but added three rules. First, an electron can move only in certain special circular orbits and does not radiate while it is in one. Second, these allowed orbits are the ones where the angular momentum is a whole number times h/2π. Third, the atom radiates or absorbs a photon only when the electron jumps from one allowed orbit to another, and the photon’s energy is the difference of the two orbit energies.',
      f: [['m v r = n h / 2π', 'quantised angular momentum; n = 1, 2, 3, … is the principal quantum number'], ['L_n = n × 1.055 × 10⁻³⁴ J s', 'angular momentum of the nth orbit, since h/2π = 1.055 × 10⁻³⁴ J s'], ['h ν = E_i − E_f', 'photon emitted when the electron jumps from the higher orbit i to the lower orbit f'], ['h ν = E_f − E_i', 'photon absorbed when the electron jumps up from the lower orbit i to the higher orbit f']],
      rules: [['In a stationary orbit the electron does not radiate', 'This contradicts classical electromagnetism. It is a postulate, not something Bohr derived.'],
        ['The angular momentum is n h/2π, so it can be h/2π, 2h/2π, 3h/2π and so on, but nothing in between', 'In full quantum mechanics the ground state has zero orbital angular momentum, so L = nh/2π is a feature of this model only (enrichment).'],
        ['A photon is emitted or absorbed only when the electron jumps between orbits, with energy equal to the energy difference', 'Ionisation is the exception: a photon above 13.6 eV can remove the electron, and the surplus becomes kinetic energy.'],
        ['The electron moves in a circle with the electrostatic force providing the centripetal force', 'Together with the quantisation rule this gives the radius, speed and energy of each orbit.']],
      hooks: [['“Stand still, count the spin, change by a photon”', 'Stationary orbits, L = nh/2π, photon only at a jump.'], ['“hν is the gap”', 'The photon energy equals the energy difference between the two orbits.']],
      mist: ['Saying the electron radiates continuously while it is in an orbit.', 'Using hν = E_f − E_i for an emission: for emission the initial energy is the higher one.', 'Writing the angular momentum as nh instead of nh/2π.'],
      board: 'State Bohr’s postulates and derive the radius or energy of the nth orbit. A negative energy means the electron is bound to the nucleus (2023-24 Q12).', jee: 'Energy or radius from the angular momentum rule; the 2026 data includes a question that finds the Bohr energy from a given angular momentum.', sim: 'bohr', sim2: 'levels' },
    { id: 'orbit', icon: '🔭', name: 'Radius, speed and energy of the nth orbit',
      idea: 'Putting the centripetal condition and the quantisation rule together gives the orbit radius r = n² a₀, the speed v = 2.18 × 10⁶ / n m/s and the energy E = −13.6 / n² eV for hydrogen. As n rises the orbit grows rapidly (n²), the electron moves more slowly (1/n), and the total energy rises towards zero. The negative sign means the electron is bound. The kinetic energy is +13.6/n², the potential energy −27.2/n² and the total −13.6/n² eV.',
      f: [['a₀ = 4π ε₀ ħ² / (m e²) = 0.529 × 10⁻¹⁰ m', 'radius of the first orbit (the Bohr radius)'], ['r_n = n² a₀', 'radius of the nth orbit: 4 a₀, 9 a₀, 16 a₀, … for n = 2, 3, 4, …'], ['v_n = e² / (2 ε₀ n h) = 2.18 × 10⁶ / n m/s', 'speed of the electron in the nth orbit'], ['E_n = − 13.6 / n² eV', 'energy of the nth level; E₁ = −13.6 eV, E₂ = −3.4 eV, E₃ = −1.51 eV'], ['K = 13.6 / n² eV, U = − 27.2 / n² eV', 'kinetic and potential energy in the nth orbit, since K = −E and U = 2E'], ['T_n ∝ n³', 'orbital period T = 2πr/v: n = 1 gives 1.52 × 10⁻¹⁶ s (enrichment, beyond CBSE 2025-26)']],
      rules: [['r ∝ n², v ∝ 1/n, E ∝ −1/n²', 'These are for hydrogen. For a one-electron ion of nuclear charge Z they become r ∝ n²/Z, v ∝ Z/n and E ∝ −Z²/n² (enrichment).'],
        ['Higher orbit: bigger radius, smaller speed, smaller kinetic energy, but a higher (less negative) total energy', 'The potential energy rises by twice as much as the kinetic energy falls.'],
        ['Radius of the n = 3 orbit is 9 × 5.3 × 10⁻¹¹ = 4.77 × 10⁻¹⁰ m', 'This is the answer to 2022-23 Q12. Square n, do not multiply by n.'],
        ['In the first excited state K = +3.4 eV and U = −6.8 eV (2023-24 Q24)', 'If the zero of potential energy is changed, U and E change but K does not.'],
        ['Ionisation energy of hydrogen is 13.6 eV', 'It is the energy to take the electron from n = 1 to n = ∞ where E = 0.']],
      hooks: [['“Radius with the square, speed with the inverse, energy with the inverse square”', 'r ∝ n², v ∝ 1/n, |E| ∝ 1/n².'], ['“K plus, U twice minus, E minus”', 'K = 13.6/n², U = −27.2/n², E = −13.6/n².']],
      mist: ['Writing r ∝ n instead of n², or E ∝ 1/n.', 'Saying the energy decreases as n increases: it increases (becomes less negative).', 'Using E = −13.6 eV for every level instead of −13.6/n².'],
      board: 'Radius of the n = 3 orbit (2022-23 Q12), the meaning of the negative energy (2023-24 Q12), and K and U in the first excited state (2023-24 Q24).', jee: 'Ratios of radius, speed, energy, period or magnetic field between two orbits or two ions.', sim: 'trends', sim2: 'bohr' },
    { id: 'levels', icon: '🪜', name: 'Energy levels, excitation and ionisation',
      idea: 'The allowed energies of hydrogen form a ladder: −13.6, −3.4, −1.51, −0.85, −0.54, … eV, crowding together and reaching zero at n = ∞. The lowest, n = 1, is the ground state; higher ones are excited states. A jump down gives out a photon of energy ΔE; a photon of exactly that energy can lift the electron back up. If the energy given is 13.6 eV or more from the ground state the atom is ionised.',
      f: [['ΔE = 13.6 (1/n_f² − 1/n_i²) eV', 'energy given out when the electron falls from n_i to n_f (n_i > n_f)'], ['h ν = ΔE', 'photon energy; ν = ΔE / h'], ['λ (nm) = 1240 / ΔE (eV)', 'wavelength of that photon (from hc = 1240 eV nm)'], ['E_ion = 13.6 / n² eV', 'energy needed to remove the electron from level n; 13.6 eV from the ground state'], ['E_exc = 13.6 (1 − 1/n²) eV', 'excitation energy of level n above the ground state'], ['N = n (n − 1) / 2', 'number of different lines possible when atoms are excited to level n (enrichment, beyond CBSE 2025-26)']],
      rules: [['An electron falling from a higher to a lower level emits a photon; going up needs a photon absorbed', 'The photon absorbed must match the gap exactly, unless it ionises the atom.'],
        ['The levels get closer together as n increases', 'The gap from n = 1 to 2 is 10.2 eV, from 2 to 3 only 1.89 eV.'],
        ['The ground state is stable; an excited atom returns to a lower level very quickly', 'The electron stays in an excited state only for a very short time before it jumps down.'],
        ['The first excited state (n = 2) is at −3.4 eV, which is 10.2 eV above the ground state', 'The energy of the photon from 3 to 1 is 12.09 eV; 2022-23 Q30 uses 12.1 eV together with the photoelectric equation (Chapter 11).']],
      hooks: [['“Ladder that squeezes at the top”', 'Levels crowd together as n rises and meet at 0.'], ['“Down gives, up takes”', 'Emission going down, absorption going up.']],
      mist: ['Giving the energy of a level as positive.', 'Saying a photon of any energy can excite the atom: it must equal a gap (or exceed 13.6 eV to ionise).', 'Thinking one atom’s electron makes all the lines at once.'],
      board: 'Photon energy for a given jump and the link to the photoelectric equation (2022-23 Q30 is shared with Chapter 11).', jee: 'Energy or wavelength of a photon for a transition, and the number of lines from a given level (enrichment).', sim: 'levels', sim2: 'series' },
    { id: 'spectrum', icon: '🌈', name: 'Hydrogen line spectrum and series (qualitative in CBSE 2025-26; Rydberg numericals are enrichment)',
      idea: 'Hot hydrogen gives out light at a few sharp wavelengths, a line spectrum, and cool hydrogen gas absorbs the same wavelengths from white light. The lines fall into series that end on the same lower level: Lyman on n = 1 (ultraviolet), Balmer on n = 2 (mostly visible), Paschen on n = 3 and Brackett on n = 4 (infrared). The syllabus asks for a qualitative treatment. The Rydberg formula that gives the exact wavelengths is a quantitative tool beyond that wording, but a numerical question on it appeared in 2022-23 Q21 (the alternative).',
      f: [['1 / λ = R (1/n_f² − 1/n_i²)', 'Rydberg formula, n_i > n_f; R = 1.097 × 10⁷ m⁻¹ (enrichment, beyond CBSE 2025-26)'], ['Lyman: 1 / λ = R (1 − 1/n²), n = 2, 3, 4, …', 'ultraviolet, ending on n = 1 (enrichment)'], ['Balmer: 1 / λ = R (1/2² − 1/n²), n = 3, 4, 5, …', 'mostly visible, ending on n = 2 (enrichment)'], ['Paschen: 1 / λ = R (1/3² − 1/n²), n = 4, 5, 6, …', 'infrared, ending on n = 3 (enrichment)'], ['λ_limit = n_f² / R', 'shortest wavelength of a series (n_i = ∞): 91.2 nm for Lyman, 364.6 nm for Balmer (enrichment)'], ['λ_B / λ_L = 4', 'ratio of the Balmer and Lyman series limits, 2² / 1²; 2022-23 Q21 (or): 4 × 913.4 = 3653.6 Å (enrichment)']],
      rules: [['Lyman series is in the ultraviolet, Balmer mostly in the visible, and Paschen, Brackett and Pfund are in the infrared', 'The first four Balmer lines (656.3, 486.2, 434.1 and 410.2 nm) are visible; the Balmer lines from n = 7 up are in the ultraviolet.'],
        ['Within one series the lines crowd together towards the series limit', 'The longest wavelength comes from n_i = n_f + 1 and the shortest (the limit) from n_i = ∞.'],
        ['A series with a smaller n_f has shorter wavelengths', 'Series can overlap: the Paschen series (820 to 1875 nm) overlaps the Brackett series (1458 nm up) in the infrared.'],
        ['One hydrogen atom has one electron but a lamp shows many lines because many atoms are in different orbits', 'This is the reasoning in 2024-25 Q14 (assertion and reason both true, the reason explains the assertion).'],
        ['Emission lines are bright lines on a dark background; absorption lines are dark lines at the same wavelengths', 'Absorption needs cool gas in front of a source that gives a continuous spectrum.']],
      hooks: [['“Lyman is UV, Balmer is Visible, Paschen is Pretty far infrared”', 'The three series in order of n_f = 1, 2, 3.'], ['“Last stop decides the series”', 'The lower level n_f names the series.']],
      mist: ['Saying the Balmer series is entirely visible or the Lyman series is infrared.', 'Swapping n_i and n_f in the Rydberg formula (1/n_f² must be the bigger term).', 'Forgetting to take the reciprocal: the formula gives 1/λ.'],
      board: 'Hydrogen spectrum idea (2024-25 Q14) and, in one year, the series-limit numerical (2022-23 Q21 or, which uses the Rydberg formula beyond the qualitative wording).', jee: 'Wavelength or ratio of wavelengths for a given transition and the series a line belongs to. JEE 2026 had a hydrogen transition wavelength and radius ratio question.', sim: 'series', sim2: 'levels' },
    { id: 'more', icon: '🧩', name: 'de Broglie picture, one-electron ions and limits of Bohr’s model (enrichment, beyond CBSE 2025-26)',
      idea: 'de Broglie pointed out that Bohr’s rule has a neat meaning: an electron wave fits round an orbit only if a whole number of wavelengths does, 2πr = nλ, which is the same as mvr = nh/2π. The Bohr results also carry over to any ion with one electron (He⁺, Li²⁺) with the nuclear charge Z in the right places. The model works for hydrogen-like atoms but fails for atoms with more electrons and cannot explain the fine details of spectra.',
      f: [['2π r_n = n λ', 'a standing electron wave fits the nth orbit'], ['λ = h / m v', 'de Broglie wavelength (Chapter 11)'], ['r_n = n² a₀ / Z', 'radius for a one-electron ion of atomic number Z'], ['v_n = 2.18 × 10⁶ Z / n m/s', 'speed'], ['E_n = − 13.6 Z² / n² eV', 'energy; for He⁺ the ground state is −54.4 eV'], ['μ = n e h / 4π m', 'orbital magnetic moment = n × 9.27 × 10⁻²⁴ A m² (since μ = eL/2m); the field at the centre falls as 1/n⁵']],
      rules: [['A whole number of de Broglie wavelengths fits round the nth orbit: n wavelengths', 'This explains the rule, but the picture of a particle on a circle is still only a model.'],
        ['For a one-electron ion of charge Z: radius ÷ Z, speed × Z, energy × Z²', 'This is for one electron only: Li⁺ has two electrons, so the formulas do not apply.'],
        ['The orbital magnetic moment is n times the Bohr magneton, and the magnetic field at the nucleus ∝ 1/n⁵', 'Current I = e/T ∝ 1/n³ and r ∝ n², so B = μ₀I/2r ∝ n⁻⁵.'],
        ['Bohr’s model fails for atoms with more than one electron and does not explain the relative intensities of spectral lines', 'It is still the foundation: the quantised energies agree with experiment for hydrogen.']],
      hooks: [['“Waves that close on themselves”', 'n whole wavelengths fit the nth orbit.'], ['“Z squared for energy, Z for speed, one over Z for radius”', 'The scaling for one-electron ions.']],
      mist: ['Applying hydrogen-like formulas to an atom with more than one electron.', 'Forgetting Z² in the energy of an ion.', 'Writing the orbit circumference as nλ/2.'],
      board: 'Not in the CBSE 2025-26 syllabus text. The magnetic moment eL/2m appeared in 2023-24 Q8A, which belongs to Chapter 5.', jee: 'Ratios involving Z, n and the field at the nucleus (JEE 2026 had a Bohr orbit magnetic field ratio question).', sim: 'trends', sim2: 'bohr' }
  ];

  /* ------------------------------------------------------------------ simulations */
  var SIMS = [
    { id: 'scatter', icon: '🎯', title: 'Alpha scattering by one nucleus', desc: 'Change the impact parameter, the alpha energy and the foil metal. The path bends away from the positive nucleus; read off the deflection and closest distance.' },
    { id: 'counts', icon: '📉', title: 'How many alphas scatter by an angle (enrichment, beyond CBSE 2025-26)', desc: 'Rutherford’s law N ∝ 1/sin⁴(θ/2): large angles are rare, small angles are common.' },
    { id: 'closest', icon: '📏', title: 'Distance of closest approach (enrichment)', desc: 'Move an alpha particle in towards a nucleus head-on and watch its kinetic energy turn into potential energy.' },
    { id: 'bohr', icon: '🪐', title: 'Bohr orbits of hydrogen', desc: 'Orbits drawn to scale (r ∝ n²) with the radius, speed and energy of each, plus the de Broglie wave (enrichment).' },
    { id: 'levels', icon: '🪜', title: 'Energy-level diagram and transitions', desc: 'Pick the starting and final level: the arrow shows emission or absorption, with the photon energy and wavelength.' },
    { id: 'series', icon: '🌈', title: 'Spectral series of hydrogen', desc: 'The lines of the Lyman, Balmer, Paschen and Brackett series on a wavelength axis (the Rydberg formula is enrichment).' },
    { id: 'trends', icon: '📈', title: 'Radius, speed and energy against n', desc: 'How r, v and E change with n, and with the nuclear charge Z for one-electron ions (Z > 1 is enrichment).' }
  ];
  var TARGETS = [['Gold', 79, 197], ['Silver', 47, 107], ['Copper', 29, 63], ['Aluminium', 13, 27]];
  var S = { stg: 0, sK: 5, sb: 20, sm: 1, cth: 30, cv: 1.55, ctg: 0, cr: 3, bn: 2, bw: 0, li: 3, lf: 2, sr: 2, sn: 3, tn: 3, tz: 1 };
  var state = { tab: 'start', topic: 'alpha', sim: 'scatter' }, raf = 0, phase = 0;

  function pills(name, items, cur, cls) { return items.map(function (x) { return '<button type="button" class="oc-pill ' + (cls || '') + '" data-pill="' + name + '" data-v="' + x[0] + '" aria-pressed="' + (String(x[0]) === String(cur)) + '">' + x[1] + '</button>'; }).join(''); }
  function slider(k, label, min, max, step, unit) { return '<label class="oc-mono" style="font-size:12px;display:flex;gap:10px;align-items:center;margin:6px 0;flex-wrap:wrap">' + label + '<input type="range" data-k="' + k + '" min="' + min + '" max="' + max + '" step="' + step + '" value="' + S[k] + '" style="flex:1;min-width:140px;max-width:320px"><b data-show="' + k + '">' + S[k] + '</b>' + (unit || '') + '</label>'; }
  function canvas(id, h) { return '<canvas id="' + id + '" style="width:100%;height:' + h + 'px;background:#fff;border:1px solid var(--line);border-radius:14px;display:block;touch-action:none"></canvas>'; }
  function ctx2d(id) { var c = $('#' + id); if (!c) return null; var d = window.devicePixelRatio || 1, w = c.clientWidth, h = c.clientHeight; if (c.width !== Math.round(w * d)) { c.width = Math.round(w * d); c.height = Math.round(h * d); } var g = c.getContext('2d'); g.setTransform(d, 0, 0, d, 0, 0); g.clearRect(0, 0, w, h); return { g: g, w: w, h: h, c: c }; }
  function arrow(g, x1, y1, x2, y2, col, wd) { var a = Math.atan2(y2 - y1, x2 - x1), hl = Math.min(10, Math.hypot(x2 - x1, y2 - y1) * 0.4); g.strokeStyle = g.fillStyle = col; g.lineWidth = wd || 2; g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke(); g.beginPath(); g.moveTo(x2, y2); g.lineTo(x2 - hl * Math.cos(a - 0.4), y2 - hl * Math.sin(a - 0.4)); g.lineTo(x2 - hl * Math.cos(a + 0.4), y2 - hl * Math.sin(a + 0.4)); g.closePath(); g.fill(); }
  function rerender() { var b = $('#simbody'); if (b) { b.innerHTML = SIM[state.sim].html(); SIM[state.sim].update(); } }
  var SIM = {};

  /* 1 · Rutherford scattering by one nucleus. Units: d0 = 1, alpha speed = 1 far away, so the repulsive acceleration is 0.5 / r². */
  function path(bu) { /* start far to the left at height bu (in d0), repelled by a nucleus at the origin; returns the points and the final direction */
    var x = -60, y = bu, vx = 1, vy = 0, pts = [[x, y]], i, r, dt, ax, ay, n = 0;
    function acc(px, py) { var rr = Math.sqrt(px * px + py * py); return [0.5 * px / (rr * rr * rr), 0.5 * py / (rr * rr * rr)]; }
    for (i = 0; i < 9000; i++) {
      r = Math.sqrt(x * x + y * y); dt = 0.02 * Math.max(r, 0.05);
      var a = acc(x, y); vx += a[0] * dt / 2; vy += a[1] * dt / 2; x += vx * dt; y += vy * dt; a = acc(x, y); vx += a[0] * dt / 2; vy += a[1] * dt / 2;
      pts.push([x, y]); if (i > 5 && Math.sqrt(x * x + y * y) > 60 && (x * vx + y * vy) > 0) break;
    }
    return { pts: pts, ang: deg(Math.atan2(vy, vx)) };
  }
  SIM.scatter = {
    html: function () { return '<div class="oc-ctl"><label>Foil metal</label>' + pills('stg', TARGETS.map(function (t, i) { return [i, t[0] + ' (Z = ' + t[1] + ')']; }), S.stg, 'or') + '</div><div class="oc-ctl"><label>Other paths</label>' + pills('sm', [[1, 'Show a beam'], [0, 'Hide']], S.sm, 'or') + '</div>' + slider('sK', 'alpha kinetic energy K (MeV)', 1, 10, 0.5) + slider('sb', 'impact parameter b (fm)', 0, 100, 1) + canvas('cv-sc', 320) + '<div class="oc-out" id="o-sc"></div>'; },
    update: function () {
      var o = $('#o-sc'), X = ctx2d('cv-sc'); if (!o || !X) return; var g = X.g, W = X.w, H = X.h, tg = TARGETS[S.stg], Z = tg[1], K = S.sK, d0 = 2 * KE2 * Z / K, b = S.sb, bu = b / d0;
      var yv = Math.max(b * 1.6, d0 * 1.4, 10), s = (H / 2 - 22) / yv, cx = W / 2, cy = H / 2, Rn = 1.2 * Math.pow(tg[2], 1 / 3), i;
      function P(p) { return [cx + p[0] * d0 * s, cy - p[1] * d0 * s]; }
      function draw(pts, col, wd, al) { g.globalAlpha = al; g.strokeStyle = col; g.lineWidth = wd; g.beginPath(); var started = false; pts.forEach(function (p) { var q = P(p); if (q[0] < -20 || q[0] > W + 20 || q[1] < -200 || q[1] > H + 200) return; if (!started) { g.moveTo(q[0], q[1]); started = true; } else g.lineTo(q[0], q[1]); }); g.stroke(); g.globalAlpha = 1; }
      g.strokeStyle = '#d6dbe8'; g.lineWidth = 1; g.setLineDash([4, 4]); g.beginPath(); g.moveTo(8, cy); g.lineTo(W - 8, cy); g.stroke(); g.setLineDash([]);
      if (S.sm) [0.25, 0.5, 1, 2, -0.25, -0.5, -1, -2].forEach(function (k) { draw(path(k).pts, '#8a93ad', 1.3, 0.55); });
      var pa = path(bu); draw(pa.pts, '#e5484d', 3, 1);
      g.strokeStyle = '#1a8f5a'; g.setLineDash([5, 4]); g.lineWidth = 1.2; g.beginPath(); g.arc(cx, cy, d0 * s, 0, 2 * Math.PI); g.stroke(); g.setLineDash([]);
      g.fillStyle = '#7b2cbf'; g.beginPath(); g.arc(cx, cy, Math.max(3, Rn * s), 0, 2 * Math.PI); g.fill();
      var th = b === 0 ? 180 : deg(2 * Math.atan(d0 / (2 * b))), dmin = d0 / 2 * (1 + 1 / Math.sin(th * Math.PI / 360));
      var best = pa.pts[0], bd = 1e9; pa.pts.forEach(function (p) { var r = Math.hypot(p[0], p[1]); if (r < bd) { bd = r; best = p; } }); var bp = P(best);
      g.fillStyle = '#c2410c'; g.beginPath(); g.arc(bp[0], bp[1], 4, 0, 2 * Math.PI); g.fill();
      var sy = P([-3, bu]); if (b > 0) { arrow(g, 40, cy, 40, cy - b * s, '#14213d', 1.5); g.fillStyle = '#14213d'; g.font = 'bold 12px sans-serif'; g.textAlign = 'left'; g.fillText('b', 46, cy - b * s / 2 + 4); }
      arrow(g, 10, cy - b * s, 70, cy - b * s, '#e5484d', 2.2);
      g.font = '11px sans-serif'; g.textAlign = 'left'; g.fillStyle = '#7b2cbf'; g.fillText('nucleus (to scale: radius ' + sci(Rn, 2) + ' fm)', cx + 14, cy + 22); g.fillStyle = '#1a8f5a'; g.fillText('circle: head-on closest approach d₀', 8, H - 8); g.fillStyle = '#c2410c'; g.fillText('● closest point', W - 100, H - 8);
      g.fillStyle = '#5b6785'; g.textAlign = 'right'; g.fillText('alpha particle comes in from the left; it is repelled by the positive nucleus', W - 8, 14);
      o.innerHTML = '<div class="oc-eq">' + tg[0] + ': Z = ' + Z + ' · K = ' + K + ' MeV → d₀ = 2.88 Z / K = 2.88 × ' + Z + ' / ' + K + ' = <b>' + sci(d0, 3) + ' fm</b> · nuclear radius ≈ 1.2 A<sup>1/3</sup> = ' + sci(Rn, 2) + ' fm</div>' +
        '<div class="oc-eq" style="margin-top:6px">b = ' + b + ' fm → θ = 2 tan⁻¹(d₀ / 2b) = ' + (b === 0 ? '2 tan⁻¹(∞) = ' : '2 tan⁻¹(' + sci(d0, 3) + ' / ' + (2 * b) + ') = ') + '<b>' + sci(th, 3) + '°</b> · closest distance d<sub>min</sub> = (d₀/2)(1 + 1/sin(θ/2)) = <b>' + sci(dmin, 3) + ' fm</b> (' + sci(dmin / Rn, 3) + ' nuclear radii)</div>' +
        '<p class="oc-why">The red path bends away from the nucleus because like charges repel. A smaller b gives a bigger turn: b = d₀/2 = ' + sci(d0 / 2, 3) + ' fm turns it by exactly 90°, and b = 0 sends it straight back. A large b hardly bends the path at all, which is why most alpha particles go almost straight through. The grey paths are other values of b (0.25, 0.5, 1 and 2 times d₀, above and below the axis).</p>' +
        '<p class="oc-small">Enrichment, beyond CBSE 2025-26: the formulas for θ and d<sub>min</sub> hold for a point nucleus at rest and a Coulomb force only. The paths are drawn by numerical integration, with K and e²/(4πε₀) = 1.44 MeV fm.</p>';
    }
  };

  /* 2 · Rutherford's counting law */
  SIM.counts = {
    html: function () { return slider('cth', 'scattering angle θ (degrees)', 5, 175, 1) + canvas('cv-ct', 270) + '<div class="oc-out" id="o-ct"></div>'; },
    update: function () {
      var o = $('#o-ct'), X = ctx2d('cv-ct'); if (!o || !X) return; var g = X.g, W = X.w, H = X.h, L = 56, R = W - 16, Tp = 18, B = H - 38, i;
      function ratio(t) { return Math.pow(Math.sin(Math.PI / 4) / Math.sin(t * Math.PI / 360), 4); }
      function px(t) { return L + (t - 0) / 180 * (R - L); } function py(v) { return B - (Math.log10(v) + 1) / 6 * (B - Tp); }
      g.strokeStyle = '#14213d'; g.lineWidth = 1.2; g.beginPath(); g.moveTo(L, Tp); g.lineTo(L, B); g.lineTo(R, B); g.stroke();
      g.font = '11px sans-serif'; g.fillStyle = '#5b6785'; g.textAlign = 'right'; for (i = -1; i <= 5; i++) { var yy = py(Math.pow(10, i)); g.fillText(i === 0 ? '1' : '10' + String(i).split('').map(function (c) { return SUP[c]; }).join(''), L - 6, yy + 4); g.strokeStyle = '#eef0f6'; g.beginPath(); g.moveTo(L, yy); g.lineTo(R, yy); g.stroke(); }
      g.textAlign = 'center'; for (i = 0; i <= 180; i += 30) { g.fillStyle = '#5b6785'; g.fillText(i + '°', px(i), B + 15); }
      g.fillText('scattering angle θ', (L + R) / 2, H - 6);
      g.save(); g.translate(14, (Tp + B) / 2); g.rotate(-Math.PI / 2); g.fillText('relative number N(θ) / N(90°)', 0, 0); g.restore();
      g.strokeStyle = '#2a6be0'; g.lineWidth = 2.5; g.beginPath(); for (i = 5; i <= 175; i += 1) { var xx = px(i), y2 = py(ratio(i)); if (i === 5) g.moveTo(xx, y2); else g.lineTo(xx, y2); } g.stroke();
      var t = S.cth, v = ratio(t); g.fillStyle = '#e5484d'; g.beginPath(); g.arc(px(t), py(v), 6, 0, 2 * Math.PI); g.fill();
      o.innerHTML = '<div class="oc-eq">θ = ' + t + '° → sin(θ/2) = ' + sci(Math.sin(t * Math.PI / 360), 3) + ' · N(θ) / N(90°) = (sin 45° / sin(θ/2))⁴ = <b>' + sci(v, 3) + '</b></div>' +
        '<p class="oc-why">' + (v >= 1 ? 'At ' + t + '° the count is about ' + sci(v, 3) + ' times the count at 90°.' : 'At ' + t + '° the count is only ' + sci(v, 3) + ' of the count at 90°.') + ' Small angles dominate: at 5° the ratio is ' + sci(ratio(5), 3) + '. Between 90° and 180° the count falls only by a further factor of 4, but an alpha particle has to pass very close to a nucleus to be turned back, so very few are.</p>' +
        '<p class="oc-small">Enrichment, beyond CBSE 2025-26. Relative numbers per unit solid angle from N ∝ 1/sin⁴(θ/2), for a thin foil of one metal, a point nucleus and a log scale on the vertical axis.</p>';
    }
  };

  /* 3 · distance of closest approach, head-on */
  SIM.closest = {
    html: function () { return '<div class="oc-ctl"><label>Nucleus</label>' + pills('ctg', TARGETS.map(function (t, i) { return [i, t[0] + ' (Z = ' + t[1] + ')']; }), S.ctg, 'or') + '</div>' + slider('cv', 'alpha speed far away v (× 10⁷ m/s)', 0.5, 2.5, 0.05) + slider('cr', 'present distance r from the nucleus (in units of d₀)', 1, 6, 0.05) + canvas('cv-cl', 270) + '<div class="oc-out" id="o-cl"></div>'; },
    update: function () {
      var o = $('#o-cl'), X = ctx2d('cv-cl'); if (!o || !X) return; var g = X.g, W = X.w, H = X.h, Z = TARGETS[S.ctg][1], v = S.cv * 1e7, Kj = 0.5 * MA * v * v, K = Kj / (QE * 1e6), d0 = 2 * KE2 * Z / K, r = S.cr, U = K / r, Kr = K - U;
      var xN = W - 46, cy = 70, ppd = (xN - 34) / 6.2, xa = xN - r * ppd, i;
      g.strokeStyle = '#d6dbe8'; g.lineWidth = 1; g.beginPath(); g.moveTo(10, cy); g.lineTo(W - 10, cy); g.stroke();
      g.strokeStyle = '#1a8f5a'; g.setLineDash([4, 3]); g.beginPath(); g.moveTo(xN - ppd, cy - 34); g.lineTo(xN - ppd, cy + 34); g.stroke(); g.setLineDash([]); g.fillStyle = '#1a8f5a'; g.font = '11px sans-serif'; g.textAlign = 'center'; g.fillText('d₀', xN - ppd, cy + 48);
      g.fillStyle = '#7b2cbf'; g.beginPath(); g.arc(xN, cy, 9, 0, 2 * Math.PI); g.fill(); g.fillStyle = '#fff'; g.fillText('+', xN, cy + 4); g.fillStyle = '#7b2cbf'; g.fillText('Z = ' + Z, xN, cy - 16);
      g.fillStyle = '#e5484d'; g.beginPath(); g.arc(xa, cy, 7, 0, 2 * Math.PI); g.fill(); g.fillStyle = '#fff'; g.fillText('α', xa, cy + 4);
      arrow(g, xa - 8, cy - 22, xa - 8 + Math.max(10, 40 * Math.sqrt(Kr / K)), cy - 22, '#2a6be0', 2.5); g.fillStyle = '#2a6be0'; g.textAlign = 'left'; g.fillText('velocity (towards the nucleus, slowing)', 12, 22);
      arrow(g, xa - 12, cy + 22, xa - 42, cy + 22, '#c2410c', 2.5); g.fillStyle = '#c2410c'; g.textAlign = 'right'; g.fillText('repulsive force', xa - 46, cy + 26); g.textAlign = 'left';
      var bw = W - 40, y0 = H - 92; g.font = '11px sans-serif';
      [['kinetic energy K(r)', Kr, '#2a6be0'], ['potential energy U(r)', U, '#c2410c'], ['total energy K + U (constant)', K, '#14213d']].forEach(function (b, k) { g.fillStyle = '#5b6785'; g.textAlign = 'left'; g.fillText(b[0] + ' = ' + sci(b[1], 3) + ' MeV', 20, y0 + k * 30); g.fillStyle = '#eef0f6'; g.fillRect(20, y0 + k * 30 + 4, bw, 9); g.fillStyle = b[2]; g.fillRect(20, y0 + k * 30 + 4, bw * b[1] / K, 9); });
      o.innerHTML = '<div class="oc-eq">v = ' + S.cv + ' × 10⁷ m/s → K = ½mv² = ½ × 6.64 × 10⁻²⁷ × (' + S.cv + ' × 10⁷)² = ' + sci(Kj, 3) + ' J = <b>' + sci(K, 3) + ' MeV</b> · d₀ = 2.88 Z / K = <b>' + sci(d0, 3) + ' fm</b></div>' +
        '<div class="oc-eq" style="margin-top:6px">At r = ' + r + ' d₀ = ' + sci(r * d0, 3) + ' fm: U = 2.88 Z / r = ' + sci(U, 3) + ' MeV · K(r) = K − U = <b>' + sci(Kr, 3) + ' MeV</b>' + (r <= 1.001 ? ' → the alpha particle has stopped for an instant and turns back' : '') + '</div>' +
        '<p class="oc-why">The total energy stays fixed. As the alpha particle gets closer the repulsion slows it, so K falls and U rises. It stops at r = d₀, where U = K. To bring it twice as close the energy must double, which needs the speed multiplied by √2: with v × √2 = ' + sci(S.cv * Math.SQRT2, 3) + ' × 10⁷ m/s the closest approach becomes d₀/2 = ' + sci(d0 / 2, 3) + ' fm. This is the 2024-25 Q8 result: d → d/2 needs V → √2 V.</p>' +
        '<p class="oc-small">Enrichment, beyond CBSE 2025-26. Head-on approach to a fixed point nucleus; e²/(4πε₀) = 1.44 MeV fm; alpha mass 6.64 × 10⁻²⁷ kg, 1 MeV = 1.6 × 10⁻¹³ J. The nuclear radius of gold is about 7 fm, so d₀ is well outside the nucleus.</p>';
    }
  };

  /* 4 · Bohr orbits */
  SIM.bohr = {
    html: function () { return '<div class="oc-ctl"><label>Orbit n</label>' + pills('bn', [1, 2, 3, 4, 5].map(function (n) { return [n, 'n = ' + n]; }), S.bn, 'or') + '</div><div class="oc-ctl"><label>de Broglie wave</label>' + pills('bw', [[0, 'Hide'], [1, 'Show (enrichment)']], S.bw, 'or') + '</div>' + canvas('cv-bo', 320) + '<div class="oc-out" id="o-bo"></div>'; },
    update: function () { drawBohr(); if (!raf) loop(); }
  };
  function drawBohr() {
    var o = $('#o-bo'), X = ctx2d('cv-bo'); if (!o || !X) return; var g = X.g, W = X.w, H = X.h, n = S.bn, cx = W / 2, cy = H / 2, sc = (Math.min(W, H) / 2 - 14) / 25, k, ph;
    for (k = 1; k <= 5; k++) { g.strokeStyle = k === n ? '#2a6be0' : '#c9cfe0'; g.lineWidth = k === n ? 2 : 1; g.beginPath(); g.arc(cx, cy, k * k * sc, 0, 2 * Math.PI); g.stroke(); g.fillStyle = k === n ? '#2a6be0' : '#8a93ad'; g.font = '11px sans-serif'; var rt = k % 2 === 1; g.textAlign = rt ? 'left' : 'right'; g.fillText('n=' + k, cx + (rt ? 1 : -1) * (k * k * sc * 0.72 + 3), cy - k * k * sc * 0.72 - 2); }
    var r = n * n * sc;
    if (S.bw) { var A = Math.min(5, r * 0.3), a; g.strokeStyle = '#e5484d'; g.lineWidth = 2; g.beginPath(); for (a = 0; a <= 360; a += 2) { var t = a * Math.PI / 180, rr = r + A * Math.sin(n * t - phase * 0.0); var xx = cx + rr * Math.cos(t), yy = cy - rr * Math.sin(t); if (a === 0) g.moveTo(xx, yy); else g.lineTo(xx, yy); } g.stroke(); }
    g.fillStyle = '#7b2cbf'; g.beginPath(); g.arc(cx, cy, 2.5, 0, 2 * Math.PI); g.fill();
    ph = phase / Math.pow(n, 1.5); var ex = cx + r * Math.cos(ph), ey = cy - r * Math.sin(ph); g.fillStyle = '#e5484d'; g.beginPath(); g.arc(ex, ey, 4.5, 0, 2 * Math.PI); g.fill();
    var tdx = Math.sin(ph), tdy = Math.cos(ph); /* anticlockwise on screen: velocity direction (−sin, −cos) in screen coordinates */
    arrow(g, ex, ey, ex - 16 * tdx, ey - 16 * tdy, '#1a8f5a', 2);
    g.fillStyle = '#5b6785'; g.font = '11px sans-serif'; g.textAlign = 'left'; g.fillText('orbits drawn to scale: r = n² a₀', 8, H - 8); g.textAlign = 'right'; g.fillText('green arrow: velocity of the electron', W - 8, H - 8); g.fillText('+ nucleus', W - 8, 14);
    var rn = n * n * A0, vn = V1 / n, T = 2 * Math.PI * rn / vn, L = n * HBAR, En = -E1 / (n * n);
    o.innerHTML = '<div class="oc-eq">n = ' + n + ': r = n² a₀ = ' + n * n + ' × 0.529 × 10⁻¹⁰ = <b>' + sci(rn, 3) + ' m</b> (' + sci(rn * 1e10, 3) + ' Å) · v = 2.18 × 10⁶ / n = <b>' + sci(vn, 3) + ' m/s</b> · L = nh/2π = ' + sci(L, 3) + ' J s</div>' +
      '<div class="oc-eq" style="margin-top:6px">K = 13.6/n² = <b>' + sci(-En, 3) + ' eV</b> · U = −27.2/n² = ' + sci(2 * En, 3) + ' eV · E = K + U = <b>' + sci(En, 3) + ' eV</b> · period T = 2πr/v = ' + sci(T, 3) + ' s (enrichment)</div>' +
      '<p class="oc-why">Going out to a larger n the orbit grows as n² and the electron slows as 1/n, so the kinetic energy falls, but the total energy rises towards zero (less negative). The speed shown on screen is not to scale; only the sizes of the orbits are. The red wave, if shown, has exactly n waves fitting round the orbit: 2πr = nλ (enrichment, beyond CBSE 2025-26).</p>' +
      '<p class="oc-small">Constants: a₀ = 0.529 × 10⁻¹⁰ m, h/2π = 1.055 × 10⁻³⁴ J s, v₁ = 2.18 × 10⁶ m/s, E₁ = −13.6 eV. The electron is shown going anticlockwise.</p>';
  }
  function loop() {
    var ok = state.tab === 'sims' && state.sim === 'bohr' && $('#cv-bo'); if (!ok) { raf = 0; return; }
    phase += 0.04; drawBohr(); raf = requestAnimationFrame(loop);
  }

  /* 5 · energy levels and transitions */
  SIM.levels = {
    html: function () { var n6 = [1, 2, 3, 4, 5, 6].map(function (n) { return [n, 'n = ' + n]; }); return '<div class="oc-ctl"><label>Start at level</label>' + pills('li', n6, S.li, 'or') + '</div><div class="oc-ctl"><label>Jump to level</label>' + pills('lf', n6, S.lf, 'or') + '</div>' + canvas('cv-lv', 420) + '<div class="oc-out" id="o-lv"></div>'; },
    update: function () {
      var o = $('#o-lv'), X = ctx2d('cv-lv'); if (!o || !X) return; var g = X.g, W = X.w, H = X.h, pT = 42, pB = 26, Lx = 14, Rx = W - 14, i, ni = S.li, nf = S.lf;
      function ly(n) { return pT + (1 / (n * n)) * (H - pT - pB); }
      g.font = '11px sans-serif';
      for (i = 1; i <= 6; i++) { var y = ly(i); g.strokeStyle = (i === ni || i === nf) ? '#14213d' : '#8a93ad'; g.lineWidth = (i === ni || i === nf) ? 2.5 : 1.5; g.beginPath(); g.moveTo(Lx + 84, y); g.lineTo(Rx, y); g.stroke(); }
      g.strokeStyle = '#8a93ad'; g.setLineDash([4, 3]); g.beginPath(); g.moveTo(Lx + 84, pT); g.lineTo(Rx, pT); g.stroke(); g.setLineDash([]);
      g.fillStyle = '#14213d'; g.textAlign = 'left'; g.fillText('n = ∞  0 eV', Lx, pT - 6);
      [1, 2, 3].forEach(function (n) { g.fillStyle = (n === ni || n === nf) ? '#14213d' : '#5b6785'; g.fillText('n = ' + n + '  ' + sci(-E1 / (n * n), 3), Lx, ly(n) + (n === 3 ? 13 : -4)); });
      [[6, 12], [5, 25], [4, 38]].forEach(function (q) { var n = q[0], ty = pT + q[1]; g.fillStyle = (n === ni || n === nf) ? '#14213d' : '#5b6785'; g.textAlign = 'left'; g.fillText('n = ' + n + '  ' + sci(-E1 / (n * n), 3), Lx, ty); g.strokeStyle = '#c9cfe0'; g.lineWidth = 1; g.beginPath(); g.moveTo(Lx + 80, ty - 3); g.lineTo(Lx + 86, ly(n)); g.stroke(); });
      var xs = function (n) { return Lx + 120 + (n - 1) * (Rx - Lx - 170) / 5; };
      if (ni !== nf) {
        for (i = nf + 1; i <= 6; i++) if (i !== ni && ni > nf) arrow(g, xs(i), ly(i), xs(i), ly(nf), '#c9cfe0', 1.4);
        var em = ni > nf, de = Math.abs(dE(Math.max(ni, nf), Math.min(ni, nf))), lam = HC / de, col = (lam >= 400 && lam <= 700) ? 'hsl(' + hueOf(lam) + ',90%,45%)' : (lam < 400 ? '#7b2cbf' : '#c2410c'); var x = xs(ni);
        arrow(g, x, ly(ni), x, ly(nf), em ? '#e5484d' : '#1a8f5a', 3.5);
        g.strokeStyle = col; g.lineWidth = 2.5; g.beginPath(); for (i = 0; i <= 40; i++) { var yy = ly(ni) + (ly(nf) - ly(ni)) * (i / 40), xx = x + (em ? 12 : -12) + 3 * Math.sin(i * 0.9 * Math.PI / 2); if (i === 0) g.moveTo(xx, yy); else g.lineTo(xx, yy); } g.stroke();
        g.fillStyle = em ? '#e5484d' : '#1a8f5a'; g.textAlign = 'left'; g.fillText(em ? 'photon given out' : 'photon taken in', Math.min(x + 20, Rx - 110), (ly(ni) + ly(nf)) / 2);
      }
      var msg;
      if (ni === nf) msg = '<div class="oc-eq">Start and final level are the same (n = ' + ni + '): no jump, so no photon. Choose two different levels.</div>';
      else {
        var hi = Math.max(ni, nf), lo = Math.min(ni, nf), D = dE(hi, lo), lam2 = HC / D, lamR = lamNm(hi, lo), emit = ni > nf;
        msg = '<div class="oc-eq">E(n=' + ni + ') = −13.6/' + ni * ni + ' = ' + sci(-E1 / (ni * ni), 3) + ' eV → E(n=' + nf + ') = ' + sci(-E1 / (nf * nf), 3) + ' eV · ΔE = <b>' + sci(D, 4) + ' eV</b> · ' + (emit ? '<b>emission</b>: the atom gives out a photon' : '<b>absorption</b>: the atom takes in a photon of exactly this energy') + '</div>' +
          '<div class="oc-eq" style="margin-top:6px">λ = 1240 / ΔE = 1240 / ' + sci(D, 4) + ' = <b>' + nmTxt(lam2) + '</b> (' + region(lam2) + ') · frequency f = ΔE / h = ' + sci(D * QE / 6.63e-34, 3) + ' Hz' + (emit ? ' · this line belongs to the ' + SERIES[nf] + ' series' : '') + ' · using the Rydberg formula (enrichment): λ = ' + nmTxt(lamR) + '</div>' +
          '<p class="oc-why">' + (emit ? 'The electron falls from n = ' + ni + ' to n = ' + nf + ', so the atom sends out the energy difference as a photon. The faint grey arrows show the other lines of the same series (all ending on n = ' + nf + ').' : 'The electron is lifted from n = ' + ni + ' to n = ' + nf + ': only a photon with exactly ' + sci(D, 4) + ' eV can do it (a bigger photon can ionise the atom, since 13.6 eV from the ground state takes the electron to n = ∞).') + ' One atom’s electron can take several routes down, so a gas of excited atoms shows many lines. From level n = ' + hi + ' the number of different lines possible is n(n − 1)/2 = ' + (hi * (hi - 1) / 2) + ' (enrichment).</p>';
      }
      o.innerHTML = msg + '<p class="oc-small">Level heights are drawn to scale (energy in eV, with the top line at 0). Constants: E₁ = −13.6 eV, hc = 1240 eV nm, R = 1.097 × 10⁷ m⁻¹. The levels get closer together as n rises.</p>';
    }
  };

  /* 6 · spectral series */
  SIM.series = {
    html: function () { var nf = S.sr, mn = nf + 1; return '<div class="oc-ctl"><label>Series</label>' + pills('sr', [[1, 'Lyman (n_f = 1)'], [2, 'Balmer (n_f = 2)'], [3, 'Paschen (n_f = 3)'], [4, 'Brackett (n_f = 4)']].map(function (x) { return [x[0], x[1].replace('n_f', 'n<sub>f</sub>')]; }), S.sr, 'or') + '</div>' + slider('sn', 'highlight the line from upper level n_i', mn, 8, 1) + canvas('cv-sr', 270) + '<div class="oc-out" id="o-sr"></div>'; },
    update: function () {
      var o = $('#o-sr'), X = ctx2d('cv-sr'); if (!o || !X) return; var g = X.g, W = X.w, H = X.h, nf = S.sr, i;
      if (S.sn <= nf) { S.sn = nf + 1; var inp = $('[data-k="sn"]'); if (inp) inp.value = S.sn; var sh = $('[data-show="sn"]'); if (sh) sh.textContent = S.sn; }
      var inp2 = $('[data-k="sn"]'); if (inp2) { inp2.min = nf + 1; }
      var lim = nf * nf * 1e9 / RYD, first = lamNm(nf + 1, nf), lo = lim * 0.94, hi = first * 1.06, Lx = 24, Rx = W - 24, y1 = 70, hh = 60;
      function px(l) { return Lx + (l - lo) / (hi - lo) * (Rx - Lx); }
      g.fillStyle = '#14213d'; g.fillRect(Lx, y1, Rx - Lx, hh);
      var a = Math.max(lo, 400), b = Math.min(hi, 700); if (a < b) { for (var xx = px(a); xx < px(b); xx += 2) { g.fillStyle = 'hsl(' + hueOf(lo + (xx - Lx) / (Rx - Lx) * (hi - lo)) + ',90%,40%)'; g.fillRect(xx, y1, 2, hh); } }
      g.font = '11px sans-serif'; g.textAlign = 'center';
      for (i = nf + 1; i <= 8; i++) { var l = lamNm(i, nf), xl = px(l), sel = i === S.sn; g.strokeStyle = sel ? '#ffffff' : (l >= 400 && l <= 700 ? '#ffffff' : '#9fb4ff'); g.lineWidth = sel ? 3.5 : 1.6; g.beginPath(); g.moveTo(xl, y1 - (sel ? 8 : 0)); g.lineTo(xl, y1 + hh); g.stroke(); if (sel) { g.fillStyle = '#c2410c'; g.beginPath(); g.moveTo(xl, y1 - 10); g.lineTo(xl - 6, y1 - 22); g.lineTo(xl + 6, y1 - 22); g.closePath(); g.fill(); g.fillStyle = '#14213d'; g.fillText('n_i = ' + i, xl, y1 - 28); } }
      g.strokeStyle = '#e5484d'; g.setLineDash([4, 3]); g.lineWidth = 1.5; g.beginPath(); g.moveTo(px(lim), y1 - 6); g.lineTo(px(lim), y1 + hh + 6); g.stroke(); g.setLineDash([]); g.fillStyle = '#e5484d'; g.textAlign = 'left'; g.fillText('series limit ' + nmTxt(lim), px(lim) + 4, y1 + hh + 20);
      g.fillStyle = '#5b6785'; g.textAlign = 'center'; for (i = 0; i <= 4; i++) { var tv = lo + (hi - lo) * i / 4; g.textAlign = i === 0 ? 'left' : i === 4 ? 'right' : 'center'; g.fillText(nmTxt(tv), Lx + (Rx - Lx) * i / 4, y1 + hh + 40); }
      g.fillStyle = '#fff'; g.textAlign = 'center'; if (lo < 400) g.fillText('ultraviolet', (px(lo) + px(Math.min(hi, 400))) / 2, y1 + hh / 2 + 4); if (hi > 700) g.fillText('infrared', (px(Math.max(lo, 700)) + px(hi)) / 2, y1 + hh / 2 + 4); if (a < b) { g.fillStyle = '#14213d'; g.fillText('visible', (px(a) + px(b)) / 2, y1 - 8); }
      g.fillStyle = '#14213d'; g.textAlign = 'left'; g.fillText('wavelength → (lines crowd together towards the limit; lines drawn for n_i = ' + (nf + 1) + ' to 8)', Lx, H - 8);
      var ni = S.sn, lam = lamNm(ni, nf), e = HC / lam, rg = region(lam);
      var hint = nf === 2 ? (lam >= 400 && lam <= 700 ? ' This Balmer line is in the visible region.' : ' This Balmer line is in the ultraviolet, just past the visible region.') : '';
      o.innerHTML = '<div class="oc-eq">' + SERIES[nf] + ' series (n<sub>f</sub> = ' + nf + '): 1/λ = R(1/' + nf * nf + ' − 1/' + ni * ni + ') = 1.097 × 10⁷ × ' + sci(1 / (nf * nf) - 1 / (ni * ni), 4) + ' = ' + sci(RYD * (1 / (nf * nf) - 1 / (ni * ni)), 4) + ' m⁻¹ → λ = <b>' + nmTxt(lam) + '</b> (' + rg + ') · photon energy 1240/λ = ' + sci(e, 3) + ' eV</div>' +
        '<div class="oc-eq" style="margin-top:6px">Longest line (n<sub>i</sub> = ' + (nf + 1) + '): ' + nmTxt(first) + ' · series limit (n<sub>i</sub> = ∞): λ = n<sub>f</sub>²/R = ' + nmTxt(lim) + ' (' + region(lim) + ')</div>' +
        '<p class="oc-why">' + SERIES[nf] + ' lines are made when the electron falls to n = ' + nf + '.' + hint + ' Lyman lines are all ultraviolet, Balmer lines are mostly visible, and Paschen and Brackett lines are infrared. Compare the series limits: Balmer ' + sci(lamNm(1e6, 2), 4) + ' nm ÷ Lyman ' + sci(lamNm(1e6, 1), 4) + ' nm = 4, which gives 4 × 913.4 Å = 3653.6 Å (2022-23 Q21 or).</p>' +
        '<p class="oc-small">The Rydberg formula and these numbers are enrichment, beyond CBSE 2025-26 (the syllabus asks for a qualitative treatment of the hydrogen line spectra). Colours of the visible lines are approximate. Brackett overlaps Paschen (the Paschen series runs from 820 to 1875 nm; Brackett starts at 1458 nm).</p>';
    }
  };

  /* 7 · r, v, E against n */
  SIM.trends = {
    html: function () { return slider('tn', 'orbit number n', 1, 10, 1) + slider('tz', 'nuclear charge Z of a one-electron ion (Z = 1 is hydrogen; Z > 1 is enrichment)', 1, 4, 1) + canvas('cv-tr', 220) + '<div class="oc-out" id="o-tr"></div>'; },
    update: function () {
      var o = $('#o-tr'), X = ctx2d('cv-tr'); if (!o || !X) return; var g = X.g, W = X.w, H = X.h, n = S.tn, Z = S.tz, pw = (W - 40) / 3, i, p;
      var F = [['radius r ∝ n²/Z', function (m) { return m * m / Z; }, 100], ['speed v ∝ Z/n', function (m) { return Z / m; }, 4], ['|E| ∝ Z²/n²', function (m) { return Z * Z / (m * m); }, 16]];
      F.forEach(function (f, k) {
        var L = 20 + k * (pw + 10), R = L + pw - 6, Tp = 34, B = H - 34, mx = f[2];
        function X1(m) { return L + (m - 1) / 9 * (R - L); } function Y1(v) { return B - v / mx * (B - Tp); }
        g.strokeStyle = '#14213d'; g.lineWidth = 1.2; g.beginPath(); g.moveTo(L, Tp - 6); g.lineTo(L, B); g.lineTo(R, B); g.stroke();
        g.strokeStyle = '#2a6be0'; g.lineWidth = 2.2; g.beginPath(); for (i = 1; i <= 10; i += 0.1) { if (i === 1) g.moveTo(X1(i), Y1(f[1](i))); else g.lineTo(X1(i), Y1(f[1](i))); } g.stroke();
        g.fillStyle = '#e5484d'; g.beginPath(); g.arc(X1(n), Y1(f[1](n)), 5, 0, 2 * Math.PI); g.fill();
        g.fillStyle = '#14213d'; g.font = 'bold 11px sans-serif'; g.textAlign = 'center'; g.fillText(f[0], (L + R) / 2, 16); g.font = '10px sans-serif'; g.fillStyle = '#5b6785'; g.fillText('1', L, B + 12); g.fillText('10', R, B + 12); g.fillText('n', (L + R) / 2, B + 22);
      });
      var r = n * n * A0 / Z, v = V1 * Z / n, E = -E1 * Z * Z / (n * n), ion = Z === 1 ? 'hydrogen' : Z === 2 ? 'He⁺' : Z === 3 ? 'Li²⁺' : 'Be³⁺';
      o.innerHTML = '<div class="oc-eq">' + ion + ', n = ' + n + ': r = n² a₀ / Z = ' + n * n + ' × 0.529 × 10⁻¹⁰ / ' + Z + ' = <b>' + sci(r, 3) + ' m</b> · v = 2.18 × 10⁶ × ' + Z + ' / ' + n + ' = <b>' + sci(v, 3) + ' m/s</b> · E = −13.6 × ' + Z * Z + ' / ' + n * n + ' = <b>' + sci(E, 3) + ' eV</b></div>' +
        '<div class="oc-eq" style="margin-top:6px">Ratios with n = 1: r × ' + n * n + ' · v ÷ ' + n + ' · E ÷ ' + n * n + ' (becomes less negative). Ionisation energy from this level = ' + sci(-E, 3) + ' eV.</div>' +
        '<p class="oc-why">For hydrogen compare n = 2 with n = 1: the radius is 4 times, the speed is half and the energy is one quarter (−3.4 eV against −13.6 eV). At n = 3 the radius is 9 a₀: with a₀ = 5.3 × 10⁻¹¹ m, as in 2022-23 Q12, that is 4.77 × 10⁻¹⁰ m (with 0.529 × 10⁻¹⁰ m it is 4.76 × 10⁻¹⁰ m). Raising Z shrinks the orbit and speeds up the electron, and the energy changes as Z².</p>' +
        '<p class="oc-small">Z = 1 is the CBSE syllabus (hydrogen). One-electron ions (Z > 1) are enrichment, beyond CBSE 2025-26. The three graphs have a different scale on the vertical axis; the red dot marks the chosen n.</p>';
    }
  };

  /* ------------------------------------------------------------------ past papers and other tabs */
  var KEY = 'Atoms';
  var ANA = (function () { try { return JSON.parse($('#oc-ana').textContent); } catch (e) { return null; } })();
  var FMT = { MCQ: 'Multiple choice', AR: 'Assertion–reason', SA: 'Short answer', CASE: 'Case-based', LA: 'Long answer' };

  function renderStart() {
    var ce = ANA && ANA.jee[KEY], pm = ANA ? ANA.papers.map(function (p) { return p.marks; }) : [];
    $('#kpis').innerHTML = [[T.length, 'topics'], [T.reduce(function (a, t) { return a + t.f.length; }, 0), 'formulas'], [SIMS.length, 'simulations'], [ce ? ce.n : '–', 'JEE 2026 questions']].map(function (k) { return '<div class="oc-kpi"><b>' + k[0] + '</b><span>' + k[1] + '</span></div>'; }).join('');
    $('#p-start').innerHTML = '<h2 class="oc-sec">How to study this chapter</h2><p class="oc-lead">Atoms is a short, formula-light chapter with a clear story: Rutherford’s experiment gives the nuclear atom, its failure leads to Bohr’s model, and Bohr’s model gives the energy levels and spectral lines of hydrogen. ' + (pm.length === 3 ? 'In the three CBSE sample papers it carried ' + pm[0] + ', ' + pm[1] + ' and ' + pm[2] + ' marks (see the Papers tab). ' : '') + 'The CBSE syllabus asks for the alpha-scattering experiment, Rutherford’s model, Bohr’s model with the radius, speed and energy of the nth orbit, and a qualitative treatment of the hydrogen spectrum. Impact parameter, closest approach, the Rydberg formula, de Broglie’s explanation and one-electron ions are labelled enrichment.</p>' +
      '<ol class="oc-steps"><li><b>The experiment.</b> What was seen and what each observation proves. Use the scattering lab.</li>' +
      '<li><b>Rutherford’s model.</b> What it explains and its two failures: radiation and line spectra.</li>' +
      '<li><b>Bohr’s postulates.</b> Stationary orbits, L = nh/2π and photon emission at a jump. Use the orbit lab.</li>' +
      '<li><b>Radius, speed and energy.</b> r ∝ n², v ∝ 1/n, E = −13.6/n² eV. Use the trends lab and practise ratios.</li>' +
      '<li><b>Energy levels and spectrum.</b> ΔE for each jump, the series and their regions. Use the level diagram and the series lab.</li></ol>' +
      '<h3 class="oc-sub">Six facts to know cold</h3><div class="oc-grid oc-g3">' + [['m v r = n h / 2π', 'Bohr’s quantisation of angular momentum'], ['r<sub>n</sub> = n² a₀', 'a₀ = 0.529 × 10⁻¹⁰ m'], ['E<sub>n</sub> = −13.6 / n² eV', 'K = −E and U = 2E'], ['h ν = E<sub>i</sub> − E<sub>f</sub>', 'photon energy for a jump from i down to f'], ['λ (nm) = 1240 / ΔE (eV)', 'wavelength of the photon'], ['Lyman UV · Balmer visible · Paschen IR', 'the three series by final level 1, 2, 3']].map(function (x) { return '<div class="oc-card"><div class="oc-big" style="font-size:19px">' + x[0] + '</div><p>' + x[1] + '</p></div>'; }).join('') + '</div>' +
      '<div class="oc-two" style="margin-top:16px"><div class="oc-card"><span class="oc-chip ok">CBSE board</span><h3 style="margin-top:8px">Short, direct questions</h3><p>Look at the Papers tab for the exact questions: the sample papers asked about the experiment, the orbit radius and energy of hydrogen, the meaning of a negative energy, the spectrum and, once, the closest approach. Learn the radius and energy rules and the reason for each observation in the scattering experiment.</p></div>' +
      '<div class="oc-card"><span class="oc-chip vio">JEE Main</span><h3 style="margin-top:8px">Short, mostly easy to medium</h3><p>' + (ce ? 'JEE Main 2026 had ' + ce.n + ' questions on this chapter, ' + ce.e + ' easy, ' + ce.m + ' medium and ' + ce.h + ' hard. Topics seen include ' + esc(ce.topics.join('; ')) + '. Practise ratios of r, v, E and T, and wavelength ratios of spectral lines.' : 'Practise ratios of r, v, E and T, and wavelength ratios of spectral lines.') + '</p></div></div>';
  }

  function renderFormulas() {
    var rows = [[1, 2, 3, 4, 5, 6].map(function (n) { return n; })];
    var ser = [[1, 2, 3, 4, 5]].map(function () { return ''; });
    $('#p-formulas').innerHTML = '<h2 class="oc-sec">Formula sheet</h2><p class="oc-lead">Every formula in the chapter on one page, with when to use it. Items marked enrichment are beyond the CBSE 2025-26 wording. Print it or copy it into your formula notebook.</p><div class="oc-scroll"><table class="oc-tbl"><tr><th>Topic</th><th>Formula</th><th>Use it when / notes</th></tr>' +
      T.map(function (t) { return t.f.map(function (f, i) { return '<tr><td>' + (i ? '' : '<b>' + t.icon + ' ' + esc(t.name) + '</b>') + '</td><td class="oc-mono" style="font-weight:600;color:var(--navy)">' + ocTex(f[0]) + '</td><td>' + tx(f[1]) + '</td></tr>'; }).join(''); }).join('') + '</table></div>' +
      '<h3 class="oc-sub">Hydrogen energy levels</h3><div class="oc-scroll"><table class="oc-tbl"><tr><th>Level n</th><th>Energy E<sub>n</sub> (eV)</th><th>Radius r<sub>n</sub> (m)</th><th>Speed v<sub>n</sub> (m/s)</th></tr>' + [1, 2, 3, 4, 5, 6].map(function (n) { return '<tr><td>' + n + '</td><td>' + sci(-E1 / (n * n), 3) + '</td><td>' + sci(n * n * A0, 3) + '</td><td>' + sci(V1 / n, 3) + '</td></tr>'; }).join('') + '<tr><td>∞</td><td>0</td><td>–</td><td>–</td></tr></table></div>' +
      '<h3 class="oc-sub">Hydrogen spectral series (Rydberg formula is enrichment)</h3><div class="oc-scroll"><table class="oc-tbl"><tr><th>Series</th><th>Ends on n<sub>f</sub></th><th>Longest λ (n<sub>i</sub> = n<sub>f</sub> + 1)</th><th>Shortest λ (series limit)</th><th>Region</th></tr>' + [1, 2, 3, 4, 5].map(function (nf) { var a = lamNm(nf + 1, nf), b = nf * nf * 1e9 / RYD; return '<tr><td><b>' + SERIES[nf] + '</b></td><td>' + nf + '</td><td>' + nmTxt(a) + '</td><td>' + nmTxt(b) + '</td><td>' + (nf === 1 ? 'ultraviolet' : nf === 2 ? 'mostly visible (the first four lines; the rest ultraviolet)' : 'infrared') + '</td></tr>'; }).join('') + '</table></div>' +
      '<p class="oc-small">Wavelengths come from 1/λ = R(1/n<sub>f</sub>² − 1/n<sub>i</sub>²) with R = 1.097 × 10⁷ m⁻¹. Radius uses a₀ = 0.529 × 10⁻¹⁰ m and speed v₁ = 2.18 × 10⁶ m/s.</p>' +
      '<h3 class="oc-sub">Constants and units</h3><div class="oc-grid oc-g4">' + [['h', '6.63 × 10⁻³⁴ J s'], ['e', '1.6 × 10⁻¹⁹ C'], ['c', '3 × 10⁸ m/s'], ['a₀', '0.529 × 10⁻¹⁰ m'], ['R', '1.097 × 10⁷ m⁻¹ (enrichment)'], ['hc', '1240 eV nm'], ['E₁', '−13.6 eV'], ['e²/(4πε₀)', '1.44 MeV fm (enrichment)']].map(function (c) { return '<div class="oc-card"><b class="oc-mono">' + c[0] + '</b><p>' + c[1] + '</p></div>'; }).join('') + '</div><div class="oc-btns" style="margin-top:14px"><button type="button" class="oc-btn ghost" onclick="window.print()">🖨️ Print this sheet</button></div>';
  }

  function renderPapers() {
    if (!ANA) { $('#p-papers').innerHTML = '<p class="oc-lead">Past-paper data is not available right now.</p>'; return; }
    var ce = ANA.jee[KEY], L = ANA.links, comp = ANA.papers.map(function (p) { return p.marks; }), lo = Math.min.apply(null, comp), hi = Math.max.apply(null, comp);
    var html = '<h2 class="oc-sec">Past papers: where Chapter 12 marks come from</h2><p class="oc-lead">The official CBSE Physics sample papers 2022-23 to 2024-25, read question by question, and all ' + ANA.shifts + ' shifts of JEE Main 2026.</p><div class="oc-grid oc-g4">' +
      '<div class="oc-card"><span class="oc-chip ok">CBSE</span><div class="oc-big" style="margin-top:8px">' + ANA.unit + '</div><p>marks for Units VII and VIII (Chapters 11, 12 and 13) together; CBSE gives one figure</p></div>' +
      '<div class="oc-card"><span class="oc-chip ok">CBSE sample papers</span><div class="oc-big" style="margin-top:8px">' + (lo === hi ? lo : lo + '–' + hi) + '</div><p>marks from Chapter 12 per paper (our planner estimates about ' + ANA.est + ')</p></div>' +
      (ce ? '<div class="oc-card"><span class="oc-chip vio">JEE Main 2026</span><div class="oc-big" style="margin-top:8px">' + ce.n + '</div><p>Atoms questions of ' + ANA.phys + ' physics questions, in ' + ce.shifts + ' of ' + ANA.shifts + ' shifts (' + esc(ce.tier) + ')</p></div>' : '') +
      (ce ? '<div class="oc-card"><span class="oc-chip vio">Difficulty</span><div class="oc-big" style="margin-top:8px">' + ce.e + '/' + ce.m + '/' + ce.h + '</div><p>easy / medium / hard in JEE 2026; January ' + ce.jan + ', April ' + ce.apr + '</p></div>' : '') + '</div>';
    html += '<h3 class="oc-sub">📝 Every Chapter 12 question in the CBSE sample papers</h3><div class="oc-scroll"><table class="oc-tbl"><tr><th>Paper</th><th>Q</th><th>Marks</th><th>Type</th><th>What it asked</th></tr>' +
      ANA.papers.map(function (p) { return p.rows.length ? p.rows.map(function (r) { return '<tr><td><a href="' + p.url + '" target="_blank" rel="noopener">' + esc(p.label) + '</a></td><td>' + esc(r.q) + '</td><td style="text-align:center"><b>' + r.m + '</b></td><td>' + FMT[r.f] + '</td><td>' + esc(r.t) + '</td></tr>'; }).join('') : '<tr><td><a href="' + p.url + '" target="_blank" rel="noopener">' + esc(p.label) + '</a></td><td>–</td><td style="text-align:center">0</td><td>–</td><td>No question on this chapter in the sample paper</td></tr>'; }).join('') + '</table></div>' +
      '<p class="oc-small" style="margin-top:6px">A question that uses a hydrogen photon only as the first step of a photoelectric problem is counted under Chapter 11 (for example 2022-23 Q30). The magnetic moment of an orbiting electron (2023-24 Q8A) is counted under Chapter 5. The 2021-22 Term 2 paper did contain questions on this chapter, but it is not tagged here: the tagging covers the three CBSE sample papers 2022-23 to 2024-25, and the 2025-26 paper continues the 2024-25 scheme.</p>';
    html += '<h3 class="oc-sub">🔁 What came up in these papers</h3><ul class="oc-list">' +
      [['Why most alpha particles go straight through the foil', '2023-24 Q4.'], ['Radius of an orbit and the meaning of negative energy; K and U in the first excited state', '2022-23 Q12, 2023-24 Q12 and 2023-24 Q24.'], ['Hydrogen spectrum: why many lines from one electron; series limit of Balmer from Lyman', '2024-25 Q14 and 2022-23 Q21 (or).'], ['Distance of closest approach and the speed change that halves it (enrichment)', '2024-25 Q8.']]
        .map(function (x) { return '<li class="oc-rule"><b>' + x[0] + '</b><span class="oc-small">' + esc(x[1]) + '</span></li>'; }).join('') + '</ul>';
    if (ce) {
      var mx = Math.max.apply(null, ce.pp) || 1;
      html += '<h3 class="oc-sub">📊 JEE Main 2026: Atoms across the shifts</h3><div style="display:flex;gap:4px;align-items:flex-end;height:90px;padding:8px;background:#fff;border:1px solid var(--line);border-radius:14px">' + ce.pp.map(function (n, i) { return '<div title="' + esc(ANA.shift_names[i] || '') + ': ' + n + '" style="flex:1;background:' + (n ? 'var(--or)' : '#eee8da') + ';height:' + Math.max(4, n / mx * 70) + 'px;border-radius:4px 4px 0 0"></div>'; }).join('') + '</div>' +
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
    $('#p-exam').innerHTML = '<h2 class="oc-sec">Exam strategy</h2><p class="oc-lead">A compact chapter where clean reasoning and a few formulas earn every mark.</p><h3 class="oc-sub">What to be able to write from memory</h3><ol class="oc-steps">' +
      ['The alpha-scattering observations and the conclusion from each: most go straight through (empty atom), a few turn through large angles (small, heavy, positive nucleus).', 'The two failures of Rutherford’s model: the electron should radiate and spiral in, and the spectrum would be continuous.', 'Bohr’s three postulates, including m v r = nh/2π and hν = E_i − E_f.', 'r_n = n² a₀, v_n = 2.18 × 10⁶/n m/s and E_n = −13.6/n² eV, with K = −E and U = 2E.', 'ΔE = 13.6 (1/n_f² − 1/n_i²) eV and λ (nm) = 1240/ΔE (eV).', 'Lyman in the ultraviolet, Balmer mostly visible, Paschen and Brackett in the infrared, and why one gas shows many lines.'].map(function (x) { return '<li>' + tx(x) + '</li>'; }).join('') + '</ol>' +
      '<div class="oc-two" style="margin-top:16px"><div class="oc-card"><span class="oc-chip ok">Board answers</span><ul class="oc-list" style="margin-top:10px">' +
      ['For an experiment question, give the observation and the conclusion as a pair.', 'For a ratio question, write the proportionality first (r ∝ n², v ∝ 1/n, E ∝ 1/n²), then substitute.', 'Give the sign of every energy: bound states are negative.', 'For a photon wavelength, find ΔE in eV, then λ = 1240/ΔE in nm, and say the region.', 'For a negative-energy question, write “the electron is bound to the nucleus”.'].map(function (t) { return '<li>✅ ' + tx(t) + '</li>'; }).join('') + '</ul></div>' +
      '<div class="oc-card"><span class="oc-chip vio">JEE Main</span><ul class="oc-list" style="margin-top:10px">' +
      ['Scale with n and Z: r ∝ n²/Z, v ∝ Z/n, E ∝ Z²/n², T ∝ n³/Z² (enrichment).', 'Number of lines from level n: n(n − 1)/2.', 'Wavelength ratios of two lines come from the brackets (1/n_f² − 1/n_i²); the ratio of series limits is the ratio of n_f².', 'Orbital current I = e/T ∝ 1/n³ and magnetic field at the centre ∝ 1/n⁵ (enrichment).'].map(function (t) { return '<li>⚡ ' + tx(t) + '</li>'; }).join('') + '</ul></div></div>' +
      '<h3 class="oc-sub">A three-day plan for this chapter</h3><div class="oc-grid oc-g2">' + [['Day 1', 'Topics 1 to 3: the experiment, Rutherford’s model and its limits (closest approach is enrichment). Scattering lab and closest-approach lab.'], ['Days 2 and 3', 'Topics 4 to 7: Bohr’s postulates, orbit radius, speed and energy, energy levels and the spectral series. Orbit, trends, levels and series labs. Then practise ratio numericals and the past-paper questions.']].map(function (w) { return '<div class="oc-card"><span class="oc-chip or">' + w[0] + '</span><p style="margin-top:8px;color:var(--ink)">' + tx(w[1]) + '</p></div>'; }).join('') + '</div>';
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
    $('#p-sims').innerHTML = '<h2 class="oc-sec">Simulations</h2><p class="oc-lead">Predict first, then move the slider. Each simulation covers an idea from the CBSE sample papers or the JEE data.</p><div class="oc-grid oc-g3 oc-simgrid">' +
      SIMS.map(function (s) { return '<button type="button" class="oc-card" data-sim="' + s.id + '" style="text-align:left;font-family:inherit;' + (s.id === state.sim ? 'border:2px solid var(--or);' : '') + '"><h3>' + s.icon + ' ' + esc(s.title) + '</h3><p>' + esc(s.desc) + '</p></button>'; }).join('') + '</div>' +
      '<div class="oc-sim" id="simbox" style="margin-top:16px"><div class="oc-simhead"><div><h3 style="font-size:22px">' + cur.icon + ' ' + esc(cur.title) + '</h3><p class="oc-small" style="margin:4px 0 0">' + esc(cur.desc) + '</p></div></div><div id="simbody">' + SIM[cur.id].html() + '</div></div>';
    requestAnimationFrame(function () { SIM[cur.id].update(); });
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
      if (['sr', 'stg', 'ctg'].indexOf(d.pill) > -1) return rerender();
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
