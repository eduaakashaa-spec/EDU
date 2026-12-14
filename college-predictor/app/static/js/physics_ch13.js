/* Physics Studio · Chapter 13 · Nuclei (members).
   Topics, formula sheet, seven simulations, past papers, memory cards and exam strategy. Static data; nothing is stored or sent.
   Constants used: 1 u = 1.66 × 10⁻²⁷ kg = 931.5 MeV/c², m(H atom) = 1.007825 u, m(n) = 1.008665 u, R₀ = 1.2 fm, 1 MeV = 1.6 × 10⁻¹³ J,
   k e² = 1.44 MeV fm, c = 3 × 10⁸ m/s. Atomic masses (u) are the standard tabulated values; binding energies per nucleon computed from them match the usual tables.
   CBSE 2025-26 syllabus (read from the official curriculum PDF, Chapter 13): composition and size of nucleus, nuclear force; mass-energy relation, mass defect;
   binding energy per nucleon and its variation with mass number; nuclear fission, nuclear fusion. Radioactivity (alpha, beta, gamma, decay law, half-life, mean life)
   is NOT in that text, so it and the Q-value calculation are labelled enrichment. Apostrophes use ’. */
(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  var esc = function (s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); };
  var tx = function (s) { return esc(s).replace(/\^\{([^}]+)\}/g, '<sup>$1</sup>').replace(/_\{([^}]+)\}/g, '<sub>$1</sub>').replace(/_([A-Za-z0-9]+)/g, '<sub>$1</sub>'); };
  var UMEV = 931.5, MH = 1.007825, MN = 1.008665, UKG = 1.66e-27, MEVJ = 1.6e-13, R0 = 1.2;
  var SUP = { '-': '⁻', 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹' };
  function sci(x, d) {
    d = d == null ? 2 : d; if (!isFinite(x)) return '∞'; if (Math.abs(x) < 1e-300) return '0';
    var a = Math.abs(x), p = Math.floor(Math.log10(a)), m = x / Math.pow(10, p);
    if (Math.abs(+m.toFixed(d)) >= 10) { p += 1; m = x / Math.pow(10, p); }
    if (p >= -2 && p <= 3) return (+x.toFixed(Math.max(0, d - p))).toString();
    return m.toFixed(d) + ' × 10' + String(p).split('').map(function (c) { return SUP[c]; }).join('');
  }
  var ELS = 'H He Li Be B C N O F Ne Na Mg Al Si P S Cl Ar K Ca Sc Ti V Cr Mn Fe Co Ni Cu Zn Ga Ge As Se Br Kr Rb Sr Y Zr Nb Mo Tc Ru Rh Pd Ag Cd In Sn Sb Te I Xe Cs Ba La Ce Pr Nd Pm Sm Eu Gd Tb Dy Ho Er Tm Yb Lu Hf Ta W Re Os Ir Pt Au Hg Tl Pb Bi Po At Rn Fr Ra Ac Th Pa U Np Pu'.split(' ');
  function sym(Z) { return ELS[Z - 1] || ('Z' + Z); }
  function nuc(A, Z) { return '<sup>' + A + '</sup>' + sym(Z); }   /* mass number as a superscript before the symbol */

  /* ------------------------------------------------------------------ nuclide data: atomic masses in u */
  var NUC = [['H-2', 1, 2, 2.014102], ['H-3', 1, 3, 3.016049], ['He-3', 2, 3, 3.016029], ['He-4', 2, 4, 4.002603], ['Li-6', 3, 6, 6.015123], ['Li-7', 3, 7, 7.016004], ['Be-9', 4, 9, 9.012182], ['B-10', 5, 10, 10.012937], ['C-12', 6, 12, 12.0], ['N-14', 7, 14, 14.003074], ['O-16', 8, 16, 15.994915], ['Ne-20', 10, 20, 19.99244], ['Mg-24', 12, 24, 23.985042], ['Si-28', 14, 28, 27.976927], ['Ca-40', 20, 40, 39.962591], ['Fe-56', 26, 56, 55.934936], ['Ni-62', 28, 62, 61.928345], ['Sr-90', 38, 90, 89.90773], ['Ag-107', 47, 107, 106.905093], ['Sn-120', 50, 120, 119.902195], ['Pb-208', 82, 208, 207.976652], ['Bi-209', 83, 209, 208.980399], ['U-235', 92, 235, 235.04393], ['U-238', 92, 238, 238.050788]].map(function (r) { var dm = r[1] * MH + (r[2] - r[1]) * MN - r[3]; return { id: r[0], Z: r[1], A: r[2], M: r[3], dm: dm, Eb: dm * UMEV, ba: dm * UMEV / r[2] }; });
  var BEAP = NUC.filter(function (n) { return n.id !== 'H-3'; });   /* one point per mass number for the curve */
  function beaAt(A) { /* linear read from the line joining the listed nuclides */
    var i; for (i = 0; i < BEAP.length; i++) if (BEAP[i].A === A) return { v: BEAP[i].ba, exact: BEAP[i] };
    for (i = 0; i < BEAP.length - 1; i++) if (A > BEAP[i].A && A < BEAP[i + 1].A) { var a = BEAP[i], b = BEAP[i + 1]; return { v: a.ba + (b.ba - a.ba) * (A - a.A) / (b.A - a.A), exact: null, lo: a, hi: b }; }
    return { v: BEAP[0].ba, exact: null };
  }

  /* ------------------------------------------------------------------ topics */
  var T = [
    { id: 'comp', icon: '🧱', name: 'Composition and size of the nucleus',
      idea: 'A nucleus is a tight ball of protons and neutrons, together called nucleons. Z is the number of protons, N the number of neutrons and A = Z + N the mass number. Nuclei are about 10⁻¹⁵ m across, so the length unit is the fermi (1 fm = 10⁻¹⁵ m). The radius grows as the cube root of A, which means every nucleus has nearly the same density, about 2.3 × 10¹⁷ kg/m³.',
      f: [['A = Z + N', 'mass number = protons + neutrons'], ['R = R_0 A^{1/3}', 'nuclear radius; R₀ = 1.2 fm. Use it when A is given and you need a size'], ['R_2 / R_1 = (A_2 / A_1)^{1/3}', 'compare two nuclei without needing R₀ (2022-23 Q21)'], ['V = (4/3) π R^{3} ∝ A', 'volume of the nuclear sphere is proportional to the number of nucleons'], ['ρ = m / V ≈ 2.3 × 10^{17} kg/m^{3}', 'nuclear density, the same for every nucleus; 1 u = 1.66 × 10⁻²⁷ kg']],
      rules: [['Isotopes have the same Z, isobars the same A and isotones the same N', 'Isotopes of one element behave alike chemically because Z fixes the electrons, but their nuclei differ.'],
        ['R is proportional to A^{1/3}, so volume is proportional to A', 'The formula is a good fit for medium and heavy nuclei and only rough for the lightest ones.'],
        ['Nuclear density is the same for all nuclei and about 10¹⁴ times that of ordinary solids', 'The density of the atom as a whole is far smaller, because most of the atom is empty space.'],
        ['1 u is one twelfth of the mass of a carbon-12 atom, 1.66 × 10⁻²⁷ kg, equivalent to 931.5 MeV', 'Use the MeV form only when the masses are in u.'],
        ['Neutrons are neutral and slightly heavier than protons', 'The mass numbers used in R = R₀A^{1/3} count both kinds of nucleon.']],
      hooks: [['“Cube root of A gives the radius, so A gives the volume”', 'R ∝ A^{1/3} and V ∝ A.'], ['“Same Z isotope, same A isobar, same N isotone”', 'Isotopes: same place in the periodic table (same Z). Isobars: same A. Isotones: same N.']],
      mist: ['Calculating A^{1/3} wrongly: 27^{1/3} = 3 and 125^{1/3} = 5, so check with a cube.', 'Writing the radius in metres but forgetting that R₀ = 1.2 fm is 1.2 × 10⁻¹⁵ m.', 'Saying the density of a nucleus depends on its mass number.'],
      board: 'Nuclear radius from A, or the radius of one nucleus from another (2022-23 Q21: A = 125 from Al-27 gives 6 fm).', jee: 'Radius ratios, density from R = R₀A^{1/3}, and counting protons and neutrons.', sim: 'size' },
    { id: 'force', icon: '🧲', name: 'Nuclear force',
      idea: 'Protons repel each other electrically, yet nuclei hold together because of the nuclear force, a much stronger attraction between nucleons. It acts only over a very short range, a few fm. It is attractive when the nucleons are further apart than about 0.8 fm and repulsive when closer, and it is nearly the same between two protons, two neutrons or a proton and a neutron.',
      f: [['r_0 ≈ 0.8 fm', 'separation at which the nucleon–nucleon force changes from repulsive (smaller r) to attractive (larger r)'], ['F_{pp} ≈ F_{nn} ≈ F_{pn}', 'nuclear force is almost charge-independent (2022-23 Q13 statement (iv) is true)'], ['U_C = 1.44 / r', 'Coulomb energy of two protons in MeV with r in fm (enrichment, beyond CBSE 2025-26); here k e² = 1.44 MeV fm']],
      rules: [['The nuclear force is much stronger than the Coulomb force at nuclear distances', '2022-23 Q13: the statement that it is much weaker is the false one.'],
        ['It has a short range: it falls rapidly to almost zero beyond a few fm', 'The Coulomb repulsion has a long range, so in a very large nucleus it adds up from all the protons.'],
        ['It is attractive beyond about 0.8 fm and repulsive below it', 'This repulsive core is why nucleons do not collapse into one point.'],
        ['It is approximately the same for p–p, n–n and p–n pairs', 'Two protons also feel the electric repulsion, which the force between neutrons does not.'],
        ['It acts on neutrons as well as protons', 'A neutron has no charge, so only the nuclear force holds it in the nucleus.']],
      hooks: [['“Short arms, strong grip”', 'Strong but short-ranged: a few fm.'], ['“Closer than 0.8, they push; farther than 0.8, they pull”', 'The sign changes at about 0.8 fm.']],
      mist: ['Saying the nuclear force is weaker than the electric force.', 'Saying it depends on the electric charge of the nucleons.', 'Saying it is attractive at all distances.'],
      board: 'Choose the false statement about nuclear forces (2022-23 Q13). Know the four properties: strong, short range, charge-independent, attractive beyond 0.8 fm and repulsive below it.', jee: 'Mostly conceptual: properties of the force, and why heavy nuclei need extra neutrons.', sim: 'force' },
    { id: 'mass', icon: '⚖️', name: 'Mass-energy relation and mass defect',
      idea: 'Einstein’s relation E = mc² says that mass and energy are two forms of one thing. When free protons and neutrons join into a nucleus, energy is given out, so the nucleus has less mass than its separate parts. That missing mass is the mass defect. The energy equivalent of the mass defect is the binding energy: the work needed to pull the nucleus completely apart.',
      f: [['E = m c^{2}', 'mass-energy relation'], ['Δm = Z m_H + (A − Z) m_n − M', 'mass defect using atomic masses; M is the atomic mass and m_H is the mass of a hydrogen atom (the electrons cancel)'], ['E_b = Δm c^{2}', 'binding energy'], ['E_b (MeV) = Δm (u) × 931.5', 'quick form: 1 u is equivalent to 931.5 MeV'], ['E (J) = E (MeV) × 1.6 × 10^{-13}', 'convert MeV to joule']],
      rules: [['The mass of a nucleus is always less than the total mass of its separate nucleons', 'Mass defect Δm is positive for every bound nucleus, even a radioactive one.'],
        ['Binding energy is the energy needed to separate all the nucleons, and equals the energy released when they join', 'It is a positive number of MeV, not a negative potential energy.'],
        ['Use atomic masses on both sides or nuclear masses on both sides', 'With atomic masses use the hydrogen atom for each proton, so the electron masses cancel. 2023-24 Q22 gave 1.007825 u under the name m_p, which is the hydrogen atom value.'],
        ['Number of neutrons = A − Z', 'Forgetting this is the commonest slip in a mass-defect numerical.'],
        ['Multiply by 931.5 only when Δm is in u', 'If Δm is in kg use E = Δm c² with c = 3 × 10⁸ m/s and the answer is in joule.']],
      hooks: [['“The parts weigh more than the whole”', 'Separate nucleons are heavier than the nucleus: Δm > 0.'], ['“One u, nine-thirty-one and a half”', '1 u ↔ 931.5 MeV.']],
      mist: ['Using the proton mass for a whole atom and then forgetting the electrons.', 'Subtracting the other way and getting a negative mass defect.', 'Using 931.5 when the mass is in kg.'],
      board: 'Mass defect and the total binding energy of a given number of atoms (2023-24 Q22: 3.0 g copper coin, 1.58 × 10²⁵ MeV).', jee: 'Mass defect and binding energy of a given nucleus such as carbon-12 (a JEE 2026 topic), then energy per nucleon.', sim: 'defect' },
    { id: 'bea', icon: '📈', name: 'Binding energy per nucleon and its variation with mass number',
      idea: 'Dividing the binding energy by A gives the average energy that holds each nucleon, the binding energy per nucleon. A higher value means a more tightly bound, more stable nucleus. Plotted against A, the curve climbs steeply for light nuclei, passes about 8 MeV for most nuclei, peaks near A = 56 (iron and nickel, about 8.8 MeV) and then falls slowly to about 7.6 MeV for uranium.',
      f: [['E_bn = E_b / A', 'binding energy per nucleon; a measure of stability'], ['E_b = A × E_bn', 'total binding energy from the per-nucleon value in a table or on the curve'], ['Q = Σ E_b(products) − Σ E_b(reactants)', 'energy released when nuclei rearrange, from total binding energies'], ['E_bn ≈ 8 MeV', 'roughly constant for most nuclei between about A = 30 and A = 170']],
      rules: [['Higher binding energy per nucleon means a more stable nucleus', 'The nuclei near A = 56 are the most stable, so the assertion that A about 60 is least stable is false (2024-25 Q15).'],
        ['The curve is nearly flat, about 8 MeV, for the middle mass numbers', 'It rises steeply below about A = 20 and falls slowly beyond A = 60.'],
        ['Joining light nuclei (fusion) raises the binding energy per nucleon and releases energy', 'The reason in 2024-25 Q15 says the opposite, so it is false.'],
        ['Splitting a heavy nucleus (fission) also raises the binding energy per nucleon and releases energy', 'Near the peak neither fusion nor fission releases energy.'],
        ['Helium-4 is a high spike on the curve: 7.07 MeV, well above its neighbours lithium-6 (5.33) and lithium-7 (5.61)', 'Carbon-12 (7.68) and oxygen-16 (7.98) also sit above their neighbours.']],
      hooks: [['“Iron is the top of the hill”', 'Maximum near A = 56: nothing more to gain by fusing or splitting.'], ['“Light ones join, heavy ones split, both climb toward iron”', 'Both processes move the nucleus up the curve.']],
      mist: ['Saying the most stable nucleus is the one with the greatest total binding energy rather than the greatest per nucleon.', 'Saying uranium has a higher binding energy per nucleon than iron.', 'Choosing fission for a light nucleus.'],
      board: 'Identify which nucleus will undergo fission and which fusion from the curve, with a reason (2024-25 Q20 and its table version), and the assertion–reason on A about 60 (2024-25 Q15).', jee: 'Binding energy per nucleon and energy released in fusion or fission from given values (JEE 2026 topics include binding energy per nucleon).', sim: 'bea' },
    { id: 'fis', icon: '💥', name: 'Nuclear fission and nuclear fusion',
      idea: 'In fission a heavy nucleus such as uranium-235 absorbs a neutron and splits into two medium-sized nuclei plus two or three neutrons, releasing roughly 200 MeV. The new neutrons can split more nuclei, which is a chain reaction. In fusion two light nuclei join, for example deuterium and tritium, releasing 17.6 MeV. Fusion needs very high temperature so that the nuclei can overcome their electric repulsion.',
      f: [['n + ²³⁵U → ¹⁴¹Ba + ⁹²Kr + 3n + Q', 'a typical fission; from the masses used here Q = 173 MeV (about 200 MeV is quoted when all fission products are counted)'], ['²H + ³H → ⁴He + n + Q', 'deuterium–tritium fusion; Q = 17.59 MeV from the masses'], ['Q = Δm c^{2}', 'energy released = (mass of reactants − mass of products) c²'], ['Q / A_{total}', 'energy per nucleon: 173/236 = 0.73 MeV for the fission above and 17.59/5 = 3.52 MeV for D–T fusion']],
      rules: [['Fission: a heavy nucleus splits into two middle-mass nuclei, and the binding energy per nucleon rises from about 7.6 to about 8.5 MeV', 'Only heavy nuclei such as uranium and plutonium are used. A nucleus near iron releases nothing by splitting.'],
        ['Fusion: light nuclei join into a heavier one and the binding energy per nucleon rises', 'Above the iron region fusion absorbs energy instead of releasing it.'],
        ['A chain reaction continues when each fission produces on average more than one neutron that causes another fission', 'A moderator slows the neutrons and control rods absorb extra ones to keep the rate steady.'],
        ['Fusion needs temperatures of millions of kelvin so that nuclei overcome their electric repulsion', 'Fission can be started by a slow neutron, which has no charge and meets no repulsion.'],
        ['Per nucleon, fusion releases more energy than fission', 'Per reaction, one fission releases more (173 MeV against 17.59 MeV) because far more nucleons take part.']],
      hooks: [['“Heavy splits, light joins”', 'Fission for large A, fusion for small A.'], ['“Fission: neutron in, neutrons out, chain continues”', 'Each fission gives 2 to 3 neutrons.']],
      mist: ['Saying fission and fusion both need very high temperature.', 'Saying energy is released because mass is created.', 'Saying fusion of two iron nuclei releases energy.'],
      board: 'State which nucleus is likely to fuse or split from a binding-energy curve and give a reason (2024-25 Q20), and describe fission and fusion in a line or two.', jee: 'Energy released in a fusion or fission reaction from given masses or binding energies per nucleon (JEE 2026 had a fusion-energy question).', sim: 'bea', sim2: 'qval' },
    { id: 'q', icon: '🔬', name: 'Q-value of a nuclear reaction (enrichment, beyond CBSE 2025-26)',
      idea: 'The Q-value of a reaction is the energy released (Q positive) or absorbed (Q negative). Check that A and Z balance, add the masses of everything on each side, take the difference in u and multiply by 931.5 MeV. A positive Q means the products carry extra kinetic energy; a negative Q means the bombarding particle must supply at least that much energy.',
      f: [['Q = (Σ m_{reactants} − Σ m_{products}) × 931.5 MeV', 'masses in u; Q > 0 means energy is released'], ['Σ A and Σ Z equal on both sides', 'always balance mass number and charge first'], ['K_{products} = K_{reactants} + Q', 'energy conservation: the kinetic energy changes by Q'], ['Q = Σ E_b(products) − Σ E_b(reactants)', 'the same Q from total binding energies']],
      rules: [['Balance A and Z first, then the masses', 'If the electrons do not balance with atomic masses, count them or use nuclear masses.'],
        ['Q is positive when the products have less total mass than the reactants', 'Q is negative for the Rutherford reaction ¹⁴N + ⁴He → ¹⁷O + ¹H: Q = −1.19 MeV.'],
        ['A reaction with Q < 0 needs the bombarding particle to have more than |Q| of kinetic energy', 'Part of the kinetic energy goes into the motion of the products, so the threshold exceeds |Q|.'],
        ['With atomic masses you can leave electrons out only if the number of electrons is the same on both sides', 'In D + T → He + n it is (1 + 1 = 2 on each side).']],
      hooks: [['“Heavier going in, lighter coming out: energy out”', 'Q > 0 when mass falls.'], ['“Balance first, weigh second”', 'A and Z before masses.']],
      mist: ['Using a proton mass of 1.0073 u in one place and hydrogen-atom masses in another.', 'Getting the sign of Q the wrong way round.', 'Forgetting that the neutron has A = 1 and Z = 0.'],
      board: 'Not in the CBSE 2025-26 syllabus text, but the mass-defect idea behind it is. Learn the method.', jee: 'Energy released in a given reaction from masses, such as ⁷Li + p → 2 ⁴He (a JEE 2026 topic: 17.35 MeV from the masses here).', sim: 'qval' },
    { id: 'rad', icon: '☢️', name: 'Radioactivity: alpha, beta and gamma (enrichment, beyond CBSE 2025-26)',
      idea: 'Some nuclei are unstable and change by themselves, emitting radiation. An alpha particle is a helium nucleus, a beta particle is an electron (or a positron) and a gamma ray is a high-energy photon. Alpha is the most ionising but the least penetrating, gamma the most penetrating and least ionising, and beta lies between.',
      f: [['^{A}_{Z}X → ^{A-4}_{Z-2}Y + ^{4}_{2}He', 'alpha decay: A falls by 4 and Z by 2'], ['^{A}_{Z}X → ^{A}_{Z+1}Y + e^{-} + \\bar{ν}', 'beta-minus: a neutron becomes a proton; A unchanged, Z rises by 1'], ['^{A}_{Z}X → ^{A}_{Z-1}Y + e^{+} + ν', 'beta-plus (positron): a proton becomes a neutron; Z falls by 1'], ['^{A}_{Z}X^{*} → ^{A}_{Z}X + γ', 'gamma: neither A nor Z changes; the nucleus drops to a lower energy level']],
      rules: [['Alpha: charge +2e, mass about 4 u, stopped by paper or a few cm of air, the most ionising', 'Dangerous only if the source is taken inside the body.'],
        ['Beta: charge −e (or +e), stopped by a few mm of aluminium, ionising power in between', 'Beta particles from one kind of nucleus have a range of energies, because a neutrino shares the energy.'],
        ['Gamma: no charge or mass, travels at the speed of light, the most penetrating, the least ionising, not deflected by electric or magnetic fields', 'Thick lead or concrete is needed to reduce it.'],
        ['Mass number and charge are conserved in every decay', 'Check both sides after writing any decay equation.'],
        ['Radioactivity is a nuclear process, unaffected by temperature, pressure or chemical state', 'It is not like a chemical reaction.']],
      hooks: [['“Alpha is heavy and stops early; gamma is light and goes through”', 'Penetration rises alpha < beta < gamma; ionisation falls.'], ['“Beta-minus: neutron turns proton”', 'Z goes up by one.']],
      mist: ['Saying a beta particle is an electron from the atom’s orbit.', 'Saying gamma emission changes the element.', 'Mixing the order of penetration and ionisation.'],
      board: 'Not in the CBSE 2025-26 syllabus text, and not asked in the 2022-23 to 2024-25 sample papers read here.', jee: 'Properties and decay equations are asked in JEE Main. Check the Papers tab for the 2026 topics on this chapter.', sim: 'chain' },
    { id: 'decay', icon: '⏳', name: 'Radioactive decay law, half-life and mean life (enrichment, beyond CBSE 2025-26)',
      idea: 'Which particular nucleus decays next is random, but in a large sample a fixed fraction decays in each interval. The number of undecayed nuclei falls exponentially. The half-life T is the time for half of the nuclei to decay. Each half-life halves what remains. The mean life is the average lifetime of a nucleus, 1.44 times the half-life.',
      f: [['N = N_0 e^{-λ t}', 'decay law; λ is the decay constant (per second)'], ['N = N_0 (1/2)^{t / T}', 'the same law in terms of the half-life; n = t/T half-lives have passed'], ['T = 0.693 / λ', 'half-life; 0.693 = ln 2'], ['τ = 1 / λ = 1.44 T', 'mean life'], ['R = - dN / dt = λ N', 'activity: decays per second; 1 Bq = 1 decay per second, 1 Ci = 3.7 × 10^{10} Bq']],
      rules: [['After each half-life half of the remaining nuclei are left, not half of the original', 'After 2 half-lives 1/4 remain, after 3 half-lives 1/8, and so on, never exactly zero.'],
        ['After one mean life 1/e = 0.368 of the nuclei remain', 'That is more than the half left after one half-life, since τ is longer than T.'],
        ['Activity is proportional to the number of undecayed nuclei, so it halves every half-life too', 'N is the number left; the number decayed is N₀ − N.'],
        ['The law is statistical: it holds for large numbers of nuclei', 'For a handful of nuclei the actual count fluctuates around the curve.'],
        ['The half-life does not depend on temperature, pressure or how much sample there is', 'It is a property of the nuclide.']],
      hooks: [['“Half, quarter, eighth: halve every T”', 'N₀/2ⁿ after n half-lives.'], ['“Mean life is longer: 1.44 T”', 'τ = T/0.693.']],
      mist: ['Saying all nuclei vanish after two half-lives.', 'Using N₀ − N as the number left.', 'Mixing up half-life and mean life.'],
      board: 'Not in the CBSE 2025-26 syllabus text, and not asked in the three sample papers read here.', jee: 'N after a given time, ratios of activities and half-lives, mean life. Common in JEE Main nuclear physics.', sim: 'decay' },
    { id: 'chain', icon: '🔗', name: 'Alpha and beta emission: changes of A and Z (enrichment, beyond CBSE 2025-26)',
      idea: 'Every alpha emission lowers A by 4 and Z by 2. Every beta-minus emission leaves A alone and raises Z by 1. So if you know the start and the end nucleus you can find how many of each took place, whatever the order. Heavy nuclei such as uranium decay through a series of such steps to a stable lead nucleus.',
      f: [['n_α = (A_i − A_f) / 4', 'number of alpha emissions from the fall in mass number (beta emission does not change A)'], ['n_β = 2 n_α − (Z_i − Z_f)', 'number of beta-minus emissions'], ['A_f = A_i − 4 n_α', 'final mass number'], ['Z_f = Z_i − 2 n_α + n_β', 'final atomic number (each positron emission would instead subtract 1)']],
      rules: [['Find the alpha count first from A, then the beta count from Z', 'The order of the emissions in the real series does not change the end nucleus.'],
        ['Alpha emission changes A by 4 only, so A of every member of a series differs from the start by a multiple of 4', 'Uranium-238, thorium-232 and uranium-235 start three different series ending in lead-206, lead-208 and lead-207.'],
        ['The daughter after beta-minus is the next element in the periodic table; after alpha it is two places before', 'This identifies the element, so use Z to name it.']],
      hooks: [['“Alpha: minus four, minus two”', 'A − 4, Z − 2.'], ['“Beta: same weight, one more charge”', 'A unchanged, Z + 1.']],
      mist: ['Dividing the change in Z, not the change in A, by 4.', 'Forgetting to add back the beta emissions when finding Z.'],
      board: 'Not in the CBSE 2025-26 syllabus text.', jee: 'Number of alpha and beta particles emitted in a given transformation: a standard JEE Main type.', sim: 'chain' }
  ];

  /* ------------------------------------------------------------------ simulations */
  var SIMS = [
    { id: 'size', icon: '🧱', title: 'Nuclear size and density', desc: 'Pick two mass numbers: see the radii to scale, R = R₀A^(1/3), and that the density never changes.' },
    { id: 'force', icon: '🧲', title: 'Nuclear force against distance', desc: 'Drag the separation of two nucleons to see where the force pushes apart and where it pulls together (schematic).' },
    { id: 'defect', icon: '⚖️', title: 'Mass defect and binding energy calculator', desc: 'Pick a nucleus, then read the mass of the separate nucleons, the mass defect and the binding energy.' },
    { id: 'bea', icon: '📈', title: 'Binding energy per nucleon curve', desc: 'Drag the mass number along the curve: fission and fusion sides, the peak near iron and the value at your point.' },
    { id: 'qval', icon: '🔬', title: 'Q-value of a reaction (enrichment, beyond CBSE 2025-26)', desc: 'Fusion, fission and an endothermic reaction worked from masses, with the energy released or needed.' },
    { id: 'decay', icon: '⏳', title: 'Radioactive decay and half-life (enrichment, beyond CBSE 2025-26)', desc: 'Change the half-life and the elapsed time: the curve, the nuclei left, the decay constant, the mean life and the activity.' },
    { id: 'chain', icon: '🔗', title: 'Alpha and beta decay chain (enrichment, beyond CBSE 2025-26)', desc: 'Choose how many alpha and beta emissions and follow A and Z on a map, then match the target nucleus.' }
  ];
  var S = { s1: 27, s2: 125, fr: 1.5, dfi: 8, ba: 56, qr: 0, dT: 10, dn: 3, dN: 1000, cp: 0, ca: 4, cb: 2, cc: 0 };
  var state = { tab: 'start', topic: 'comp', sim: 'size' };

  function pills(name, items, cur, cls) { return items.map(function (x) { return '<button type="button" class="oc-pill ' + (cls || '') + '" data-pill="' + name + '" data-v="' + x[0] + '" aria-pressed="' + (String(x[0]) === String(cur)) + '">' + x[1] + '</button>'; }).join(''); }
  function slider(k, label, min, max, step, unit) { return '<label class="oc-mono" style="font-size:12px;display:flex;gap:10px;align-items:center;margin:6px 0;flex-wrap:wrap">' + label + '<input type="range" data-k="' + k + '" min="' + min + '" max="' + max + '" step="' + step + '" value="' + S[k] + '" style="flex:1;min-width:140px;max-width:320px"><b data-show="' + k + '">' + S[k] + '</b>' + (unit || '') + '</label>'; }
  function canvas(id, h) { return '<canvas id="' + id + '" style="width:100%;height:' + h + 'px;background:#fff;border:1px solid var(--line);border-radius:14px;display:block;touch-action:none"></canvas>'; }
  function ctx2d(id) { var c = $('#' + id); if (!c) return null; var d = window.devicePixelRatio || 1, w = c.clientWidth, h = c.clientHeight; if (c.width !== Math.round(w * d)) { c.width = Math.round(w * d); c.height = Math.round(h * d); } var g = c.getContext('2d'); g.setTransform(d, 0, 0, d, 0, 0); g.clearRect(0, 0, w, h); return { g: g, w: w, h: h, c: c }; }
  function arrow(g, x1, y1, x2, y2, col, wd) { var a = Math.atan2(y2 - y1, x2 - x1), hl = Math.min(10, Math.hypot(x2 - x1, y2 - y1) * 0.4); g.strokeStyle = g.fillStyle = col; g.lineWidth = wd || 2; g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke(); g.beginPath(); g.moveTo(x2, y2); g.lineTo(x2 - hl * Math.cos(a - 0.4), y2 - hl * Math.sin(a - 0.4)); g.lineTo(x2 - hl * Math.cos(a + 0.4), y2 - hl * Math.sin(a + 0.4)); g.closePath(); g.fill(); }
  function rerender() { var b = $('#simbody'); if (b) { b.innerHTML = SIM[state.sim].html(); SIM[state.sim].update(); } }
  function f6(x) { return x.toFixed(6); }
  var SIM = {};

  /* 1 · size and density */
  SIM.size = {
    html: function () { return slider('s1', 'first nucleus, mass number A₁', 1, 250, 1) + slider('s2', 'second nucleus, mass number A₂', 1, 250, 1) + canvas('cv-sz', 230) + '<div class="oc-out" id="o-sz"></div>'; },
    update: function () {
      var o = $('#o-sz'), X = ctx2d('cv-sz'); if (!o || !X) return; var g = X.g, W = X.w, H = X.h, A1 = S.s1, A2 = S.s2, r1 = R0 * Math.pow(A1, 1 / 3), r2 = R0 * Math.pow(A2, 1 / 3), k = Math.min((H - 70) / 2, W / 4 - 10) / (R0 * Math.pow(250, 1 / 3)), cy = H / 2 - 8;
      function disc(cx, r, A, col) { g.fillStyle = col; g.globalAlpha = 0.25; g.beginPath(); g.arc(cx, cy, r * k, 0, 6.2832); g.fill(); g.globalAlpha = 1; g.strokeStyle = col; g.lineWidth = 2.5; g.stroke(); g.fillStyle = '#14213d'; g.font = 'bold 13px sans-serif'; g.textAlign = 'center'; g.fillText('A = ' + A, cx, cy + 5); g.font = '12px sans-serif'; g.fillText('R = ' + sci(r, 3) + ' fm', cx, cy + r * k + 18); }
      disc(W * 0.27, r1, A1, '#2a6be0'); disc(W * 0.73, r2, A2, '#e5484d');
      g.strokeStyle = '#14213d'; g.lineWidth = 3; g.beginPath(); g.moveTo(W / 2 - k * 1, H - 24); g.lineTo(W / 2 + k * 1, H - 24); g.stroke(); g.fillStyle = '#14213d'; g.font = '11px sans-serif'; g.textAlign = 'center'; g.fillText('scale bar: 2 fm', W / 2, H - 8);
      var rho = UKG / (4 / 3 * Math.PI * Math.pow(R0 * 1e-15, 3)), cb1 = Math.pow(A1, 1 / 3), cb2 = Math.pow(A2, 1 / 3);
      o.innerHTML = '<div class="oc-eq">R₁ = R₀ A₁<sup>1/3</sup> = 1.2 × ' + sci(cb1, 4) + ' = <b>' + sci(r1, 4) + ' fm</b> · R₂ = 1.2 × ' + sci(cb2, 4) + ' = <b>' + sci(r2, 4) + ' fm</b></div>' +
        '<div class="oc-eq" style="margin-top:6px">R₂/R₁ = (A₂/A₁)<sup>1/3</sup> = ' + sci(r2 / r1, 4) + ' · volume ratio V₂/V₁ = A₂/A₁ = ' + sci(A2 / A1, 4) + '</div>' +
        '<div class="oc-eq" style="margin-top:6px">Density ρ = (A × 1.66 × 10⁻²⁷ kg) / (4/3 π R³) = <b>' + sci(rho, 2) + ' kg/m³</b> for both nuclei, whatever A is</div>' +
        '<p class="oc-why">Because R grows only as the cube root of A, the volume grows in step with A, so the mass per volume is constant. With A₁ = 27 and A₂ = 125 the radii are 3.6 fm and 6.0 fm, the answer to 2022-23 Q21 (the paper’s data: Al-27 has radius 3.6 fm).</p><p class="oc-small">R₀ = 1.2 fm and 1 u = 1.66 × 10⁻²⁷ kg. The circles are drawn to scale with each other, not the nucleon packing.</p>';
    }
  };

  /* 2 · nuclear force */
  function nucU(r) { return r < 0.8 ? -40 + 500 * Math.pow(0.8 - r, 2) : -40 * Math.exp(-Math.pow((r - 0.8) / 1.2, 2)); }
  SIM.force = {
    html: function () { return slider('fr', 'separation of two nucleons r (fm)', 0.2, 5, 0.1, ' fm') + canvas('cv-fc', 260) + '<div class="oc-out" id="o-fc"></div>'; },
    update: function () {
      var o = $('#o-fc'), X = ctx2d('cv-fc'); if (!o || !X) return; var g = X.g, W = X.w, H = X.h, xL = 46, xR = W - 14, yT = 16, yB = H - 36, r = S.fr, i;
      function px(v) { return xL + v / 5 * (xR - xL); } function py(u) { return yB - (u + 50) / 110 * (yB - yT); }
      g.strokeStyle = '#8a93ad'; g.lineWidth = 1; g.beginPath(); g.moveTo(xL, yT); g.lineTo(xL, yB); g.lineTo(xR, yB); g.stroke(); g.strokeStyle = '#b8c0d4'; g.beginPath(); g.moveTo(xL, py(0)); g.lineTo(xR, py(0)); g.stroke();
      g.fillStyle = '#5b6785'; g.font = '11px sans-serif'; g.textAlign = 'center'; for (i = 0; i <= 5; i++) g.fillText(String(i), px(i), yB + 14); g.fillText('separation r (fm)', (xL + xR) / 2, yB + 30); g.textAlign = 'left'; g.fillText('U = 0', xL + 4, py(0) - 4);
      g.save(); g.translate(14, (yT + yB) / 2); g.rotate(-Math.PI / 2); g.textAlign = 'center'; g.fillText('potential energy (schematic)', 0, 0); g.restore();
      g.strokeStyle = '#2a6be0'; g.lineWidth = 2.5; g.beginPath(); var first = true; for (var x = 0.2; x <= 5.001; x += 0.02) { var u = nucU(x), yy = Math.max(yT, py(u)); if (first) { g.moveTo(px(x), yy); first = false; } else g.lineTo(px(x), yy); } g.stroke();
      g.setLineDash([4, 4]); g.strokeStyle = '#c2410c'; g.beginPath(); g.moveTo(px(0.8), yT); g.lineTo(px(0.8), yB); g.stroke(); g.setLineDash([]); g.fillStyle = '#c2410c'; g.textAlign = 'left'; g.fillText('0.8 fm', px(0.8) + 4, yT + 10);
      var mx = px(r), my = Math.max(yT, py(nucU(r))); g.fillStyle = '#14213d'; g.beginPath(); g.arc(mx, my, 6, 0, 6.2832); g.fill();
      var dU = (nucU(r + 0.01) - nucU(r - 0.01)) / 0.02, F = -dU, reg, col;
      if (Math.abs(r - 0.8) < 0.05) { reg = 'about the separation where the force is zero (the energy is lowest)'; col = '#14213d'; } else if (Math.abs(F) < 0.5) { reg = 'nearly zero: the nucleons are beyond the short range of the force'; col = '#5b6785'; } else if (F > 0) { reg = 'repulsive: the energy falls as r grows, so the nucleons are pushed apart'; col = '#e5484d'; } else { reg = 'attractive: the energy rises as r grows, so the nucleons are pulled together'; col = '#1a8f5a'; }
      g.fillStyle = col; g.textAlign = r > 3 ? 'right' : 'left'; g.font = 'bold 12px sans-serif'; g.fillText(reg.split(':')[0], r > 3 ? mx - 10 : mx + 10, Math.min(yB - 6, Math.max(yT + 26, my - 10)));
      o.innerHTML = '<div class="oc-eq">r = ' + r.toFixed(1) + ' fm · nuclear force: <b>' + reg + '</b></div>' +
        '<div class="oc-eq" style="margin-top:6px">For two protons the Coulomb energy is U<sub>C</sub> = 1.44/r = 1.44/' + r.toFixed(1) + ' = <b>' + sci(1.44 / r, 3) + ' MeV</b> (repulsive, and still present at long range)</div>' +
        '<p class="oc-why">The force is minus the slope of the potential energy: F = −dU/dr. Left of 0.8 fm the curve falls with r (repulsive core), right of it the curve rises with r (attractive), and a few fm out it is flat (no force). The force is almost the same for p–p, n–n and p–n pairs.</p><p class="oc-small">Schematic shape after the NCERT figure of the nucleon–nucleon potential; the depth scale is only indicative. Only the 0.8 fm turning point and the short range are the facts to learn. The Coulomb line uses k e² = 1.44 MeV fm (enrichment, beyond CBSE 2025-26).</p>';
    }
  };

  /* 3 · mass defect calculator */
  SIM.defect = {
    html: function () { return '<div class="oc-ctl"><label>Nucleus (atomic masses in u)</label>' + pills('dfi', NUC.map(function (n, i) { return [i, n.id]; }), S.dfi, 'or') + '</div>' + canvas('cv-df', 230) + '<div class="oc-out" id="o-df"></div>'; },
    update: function () {
      var o = $('#o-df'), X = ctx2d('cv-df'); if (!o || !X) return; var n = NUC[S.dfi], g = X.g, W = X.w, H = X.h, N = n.A - n.Z, sumM = n.Z * MH + N * MN, i;
      var cnt = Math.min(n.A, 30), np = Math.max(1, Math.round(cnt * n.Z / n.A)), cx0 = W * 0.22, cx1 = W * 0.8, cy = H / 2 - 6, sc = Math.min(1, W / 700);
      function dot(x, y, p) { g.fillStyle = p ? '#e5484d' : '#2a6be0'; g.beginPath(); g.arc(x, y, 5.5, 0, 6.2832); g.fill(); }
      for (i = 0; i < cnt; i++) { var a = i * 2.399963, rr = 8 + 7 * Math.sqrt(i) * 1.7; dot(cx0 + Math.cos(a) * rr * 1.9 * sc + (i % 2 ? 6 : -6), cy + Math.sin(a) * rr * 1.1 * sc, i < np); }
      for (i = 0; i < cnt; i++) { var b = i * 2.399963, r2 = 5 + 3.2 * Math.sqrt(i); dot(cx1 + Math.cos(b) * r2, cy + Math.sin(b) * r2, (i * 7) % cnt < np); }
      arrow(g, W * 0.4, cy, W * 0.62, cy, '#14213d', 3); g.fillStyle = '#14213d'; g.font = '12px sans-serif'; g.textAlign = 'center'; g.fillText('joining releases ' + sci(n.Eb, 4) + ' MeV; pulling apart needs the same', W / 2, 16);
      g.fillStyle = '#5b6785'; g.font = '11px sans-serif'; g.textAlign = 'left'; g.fillText('left: separate nucleons, ' + n.Z + ' p (red) and ' + N + ' n (blue)', 8, H - 24); g.fillText('right: the nucleus ' + n.id + (n.A > 30 ? ' (30 of ' + n.A + ' nucleons drawn)' : ''), 8, H - 8);
      o.innerHTML = '<div class="oc-eq">' + nuc(n.A, n.Z) + ': Z = ' + n.Z + (n.Z === 1 ? ' proton' : ' protons') + ', N = A − Z = ' + n.A + ' − ' + n.Z + ' = <b>' + N + (N === 1 ? ' neutron' : ' neutrons') + '</b></div>' +
        '<div class="oc-eq" style="margin-top:6px">Separate nucleons: Z m<sub>H</sub> + N m<sub>n</sub> = ' + n.Z + ' × 1.007825 + ' + N + ' × 1.008665 = <b>' + f6(sumM) + ' u</b> · atom: M = ' + f6(n.M) + ' u</div>' +
        '<div class="oc-eq" style="margin-top:6px">Mass defect Δm = ' + f6(sumM) + ' − ' + f6(n.M) + ' = <b>' + f6(n.dm) + ' u</b> = ' + sci(n.dm * UKG, 3) + ' kg</div>' +
        '<div class="oc-eq" style="margin-top:6px">Binding energy E<sub>b</sub> = Δm × 931.5 = <b>' + sci(n.Eb, 4) + ' MeV</b> = ' + sci(n.Eb * MEVJ, 3) + ' J · per nucleon E<sub>b</sub>/A = ' + sci(n.Eb, 4) + ' / ' + n.A + ' = <b>' + sci(n.ba, 3) + ' MeV</b></div>' +
        '<p class="oc-why">The masses are atomic masses, so each proton is counted as a hydrogen atom (m<sub>H</sub> = 1.007825 u, the value 2023-24 Q22 calls m<sub>p</sub>): the electrons then cancel. Carbon-12 gives 0.098940 u, 92.16 MeV and 7.68 MeV per nucleon.</p><p class="oc-small">1 u = 1.66 × 10⁻²⁷ kg = 931.5 MeV/c², 1 MeV = 1.6 × 10⁻¹³ J. Masses are standard tabulated atomic masses.</p>';
    }
  };

  /* 4 · binding energy per nucleon curve */
  SIM.bea = {
    html: function () { return '<div class="oc-ctl"><label>Jump to a nucleus</label>' + BEAP.map(function (n) { return '<button type="button" class="oc-pill" data-pill="bnuc" data-v="' + n.A + '" aria-pressed="false">' + n.id + '</button>'; }).join('') + '</div>' + slider('ba', 'mass number A', 2, 238, 1) + canvas('cv-ba', 290) + '<div class="oc-out" id="o-ba"></div>'; },
    update: function () {
      var o = $('#o-ba'), X = ctx2d('cv-ba'); if (!o || !X) return; var g = X.g, W = X.w, H = X.h, xL = 40, xR = W - 12, yT = 26, yB = H - 36, A = S.ba, r = beaAt(A), i;
      function px(a) { return xL + a / 245 * (xR - xL); } function py(e) { return yB - e / 9.5 * (yB - yT); }
      g.fillStyle = 'rgba(249,115,22,.10)'; g.fillRect(xL, yT, px(56) - xL, yB - yT); g.fillStyle = 'rgba(42,107,224,.08)'; g.fillRect(px(56), yT, xR - px(56), yB - yT);
      g.fillStyle = '#c2410c'; g.font = 'bold 11px sans-serif'; g.textAlign = 'left'; g.fillText(W < 500 ? 'fusion side' : 'light: fusion releases energy', xL + 4, yT + 12); g.fillStyle = '#2a4fa8'; g.textAlign = 'right'; g.fillText(W < 500 ? 'fission side' : 'heavy: fission releases energy', xR - 4, yT + 12);
      g.strokeStyle = '#8a93ad'; g.lineWidth = 1; g.beginPath(); g.moveTo(xL, yT); g.lineTo(xL, yB); g.lineTo(xR, yB); g.stroke(); g.fillStyle = '#5b6785'; g.font = '11px sans-serif'; g.textAlign = 'right'; for (i = 0; i <= 9; i += 1) { g.fillText(String(i), xL - 5, py(i) + 4); g.strokeStyle = '#eee8da'; g.beginPath(); g.moveTo(xL, py(i)); g.lineTo(xR, py(i)); g.stroke(); }
      g.textAlign = 'center'; for (i = 0; i <= 240; i += 40) g.fillText(String(i), px(i), yB + 14); g.fillText('mass number A', (xL + xR) / 2, yB + 30); g.save(); g.translate(12, (yT + yB) / 2); g.rotate(-Math.PI / 2); g.fillText('binding energy per nucleon (MeV)', 0, 0); g.restore();
      g.strokeStyle = '#14213d'; g.lineWidth = 1.5; g.beginPath(); BEAP.forEach(function (n, k) { if (k) g.lineTo(px(n.A), py(n.ba)); else g.moveTo(px(n.A), py(n.ba)); }); g.stroke(); BEAP.forEach(function (n) { g.fillStyle = '#14213d'; g.beginPath(); g.arc(px(n.A), py(n.ba), 3, 0, 6.2832); g.fill(); });
      g.font = '11px sans-serif'; g.textAlign = 'center'; g.fillStyle = '#14213d'; (W < 500 ? [['Fe-56', 56], ['U-235', 235]] : [['He-4', 4], ['C-12', 12], ['Fe-56', 56], ['U-235', 235]]).forEach(function (l) { var n = BEAP.filter(function (x) { return x.id === l[0]; })[0]; g.fillText(l[0], Math.min(xR - 14, Math.max(xL + 16, px(n.A) + (l[1] < 10 ? 16 : 0))), py(n.ba) - 8); });
      arrow(g, px(235), py(6.3), px(130), py(7.2), '#2a4fa8', 2); g.fillStyle = '#2a4fa8'; g.textAlign = 'center'; g.fillText(W < 500 ? 'fission' : 'fission: A falls, E rises', px(180), py(5.6));
      arrow(g, px(8), py(3.6), px(40), py(5.0), '#c2410c', 2); g.fillStyle = '#c2410c'; g.fillText(W < 500 ? 'fusion' : 'fusion: A rises, E rises', px(W < 500 ? 34 : 30), py(3.0));
      var mx = px(A), my = py(r.v); g.setLineDash([4, 4]); g.strokeStyle = '#e5484d'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(mx, yB); g.lineTo(mx, my); g.stroke(); g.setLineDash([]); g.fillStyle = '#e5484d'; g.beginPath(); g.arc(mx, my, 6, 0, 6.2832); g.fill();
      var side = A < 50 ? 'on the light side of the peak: joining nuclei (fusion) raises E_bn and releases energy' : A <= 66 ? 'at the top of the curve: neither fusion nor fission releases energy' : 'on the heavy side of the peak: splitting (fission) raises E_bn and releases energy';
      $$('[data-pill="bnuc"]').forEach(function (b) { b.setAttribute('aria-pressed', String(+b.dataset.v === A)); });
      o.innerHTML = '<div class="oc-eq">A = ' + A + (r.exact ? ' (' + nuc(r.exact.A, r.exact.Z) + ')' : '') + ' · binding energy per nucleon ' + (r.exact ? '' : '≈ ') + '<b>' + sci(r.v, 3) + ' MeV</b> · total E<sub>b</sub> ' + (r.exact ? '= ' + sci(r.exact.Eb, 4) : '≈ ' + sci(r.v * A, 3)) + ' MeV</div>' +
        '<div class="oc-good">' + esc(side).replace('E_bn', 'E<sub>bn</sub>') + '.</div>' +
        '<p class="oc-why">' + (r.exact ? 'This is a listed nucleus, with its binding energy per nucleon computed from its atomic mass.' : 'Between ' + r.lo.id + ' and ' + r.hi.id + ' the value is read off the straight line joining those two nuclei, so it is only approximate.') + ' The peak is at nickel-62 (8.795 MeV), with iron-56 (8.790 MeV) a hair behind: this is the 8.8 MeV top of the curve.</p>' +
        '<p class="oc-small">Dots are real nuclides (E<sub>b</sub>/A from atomic masses); the line only joins them, so wiggles such as the He-4 spike are real. The two arrows show direction only. Light-side threshold at A = 50 and top region 50 to 66 are our teaching limits, not exact boundaries.</p>';
    }
  };

  /* 5 · Q-value */
  var MS = { n: [0, 1, 1.008665], H1: [1, 1, 1.007825], H2: [1, 2, 2.014102], H3: [1, 3, 3.016049], He3: [2, 3, 3.016029], He4: [2, 4, 4.002603], Li7: [3, 7, 7.016004], N14: [7, 14, 14.003074], O17: [8, 17, 16.999132], U235: [92, 235, 235.04393], Ba141: [56, 141, 140.914411], Kr92: [36, 92, 91.926156] };
  function lab(k) { return k === 'n' ? 'n' : nuc(MS[k][1], MS[k][0]); }
  var RX = [{ n: 'Fusion: deuterium + tritium', a: ['H2', 'H3'], b: ['He4', 'n'] }, { n: 'Fusion: deuterium + deuterium (neutron branch)', a: ['H2', 'H2'], b: ['He3', 'n'] }, { n: 'Fusion: deuterium + deuterium (proton branch)', a: ['H2', 'H2'], b: ['H3', 'H1'] }, { n: 'Lithium-7 + proton → 2 helium-4', a: ['H1', 'Li7'], b: ['He4', 'He4'] }, { n: 'Fission of uranium-235', a: ['U235', 'n'], b: ['Ba141', 'Kr92', 'n', 'n', 'n'] }, { n: 'Nitrogen-14 + alpha → oxygen-17 + proton (needs energy)', a: ['N14', 'He4'], b: ['O17', 'H1'] }];
  SIM.qval = {
    html: function () { return '<div class="oc-ctl"><label>Reaction</label>' + pills('qr', RX.map(function (r, i) { return [i, r.n]; }), S.qr, 'or') + '</div>' + canvas('cv-qv', 190) + '<div class="oc-out" id="o-qv"></div>'; },
    update: function () {
      var o = $('#o-qv'), X = ctx2d('cv-qv'); if (!o || !X) return; var R = RX[S.qr], g = X.g, W = X.w, H = X.h;
      function sum(l) { return l.reduce(function (s, k) { return s + MS[k][2]; }, 0); } function side(l, idx) { return l.reduce(function (s, k) { return s + MS[k][idx]; }, 0); }
      var ma = sum(R.a), mb = sum(R.b), dm = ma - mb, Q = dm * UMEV, Aa = side(R.a, 1), Ab = side(R.b, 1), Za = side(R.a, 0), Zb = side(R.b, 0);
      var d = Math.min(64, 26 + Math.abs(Q) * 2.2), y1 = H * 0.32, y2 = Q >= 0 ? y1 + d : y1 - d, xa = W * 0.12, xb = W * 0.62, bw = W * 0.24;
      g.fillStyle = '#e5484d'; g.fillRect(xa, y1 - 3, bw, 6); g.fillStyle = '#2a6be0'; g.fillRect(xb, y2 - 3, bw, 6); g.font = '12px sans-serif'; g.fillStyle = '#14213d'; g.textAlign = 'center'; g.fillText('reactants: ' + f6(ma) + ' u', xa + bw / 2, y1 - 12); g.fillText('products: ' + f6(mb) + ' u', xb + bw / 2, y2 - 12);
      g.setLineDash([3, 4]); g.strokeStyle = '#8a93ad'; g.lineWidth = 1; g.beginPath(); g.moveTo(xa + bw, y1); g.lineTo(xb, y1); g.stroke(); g.setLineDash([]); arrow(g, xb - 8, y1, xb - 8, y2, Q >= 0 ? '#1a8f5a' : '#e5484d', 3);
      g.fillStyle = Q >= 0 ? '#1a8f5a' : '#e5484d'; g.font = 'bold 13px sans-serif'; g.textAlign = 'center'; g.fillText('Q = ' + (Q >= 0 ? '+' : '−') + sci(Math.abs(Q), 4) + ' MeV', W / 2, H - 52); g.font = '12px sans-serif'; g.fillStyle = '#5b6785'; g.fillText(Q >= 0 ? 'products lighter: energy released as kinetic energy' : 'products heavier: this energy must be supplied', W / 2, H - 32); g.fillText('(heights are schematic, not to scale)', W / 2, H - 12);
      var ln = function (l) { return l.map(lab).join(' + '); };
      o.innerHTML = '<div class="oc-eq">' + ln(R.a) + ' → ' + ln(R.b) + ' · A: ' + Aa + ' → ' + Ab + ', Z: ' + Za + ' → ' + Zb + ' (balanced)</div>' +
        '<div class="oc-eq" style="margin-top:6px">Σm(reactants) = ' + R.a.map(function (k) { return f6(MS[k][2]); }).join(' + ') + ' = <b>' + f6(ma) + ' u</b></div>' +
        '<div class="oc-eq" style="margin-top:6px">Σm(products) = ' + R.b.map(function (k) { return f6(MS[k][2]); }).join(' + ') + ' = <b>' + f6(mb) + ' u</b></div>' +
        '<div class="oc-eq" style="margin-top:6px">Δm = ' + f6(dm).replace('-', '−') + ' u → Q = Δm × 931.5 = <b>' + (Q >= 0 ? '+' : '−') + sci(Math.abs(Q), 4) + ' MeV</b> = ' + (Q >= 0 ? '' : '−') + sci(Math.abs(Q * MEVJ), 3) + ' J · per nucleon of the reaction ' + (Q >= 0 ? '' : '−') + sci(Math.abs(Q / Aa), 3) + ' MeV (' + Aa + ' nucleons)</div>' +
        '<p class="oc-why">' + (Q >= 0 ? 'Positive Q: the total mass falls, and the lost mass appears as kinetic energy of the products.' : 'Negative Q: the products are heavier, so the bombarding alpha particle must bring in more than ' + sci(Math.abs(Q), 3) + ' MeV (in fact a little more, since the products must also move).') + '</p><p class="oc-small">Enrichment, beyond CBSE 2025-26. Atomic masses are used throughout (the proton is counted as a hydrogen atom); the electrons balance on both sides in every reaction listed. The 173 MeV for fission uses these three products only.</p>';
    }
  };

  /* 6 · decay */
  SIM.decay = {
    html: function () { return '<div class="oc-ctl"><label>Starting number of nuclei N₀</label>' + pills('dN', [[1000, '1000'], [1e6, '10⁶'], [1e9, '10⁹']], S.dN, 'or') + '</div>' + slider('dT', 'half-life T (s)', 1, 20, 1, ' s') + slider('dn', 'half-lives elapsed n = t/T', 0, 6, 0.1) + canvas('cv-dc', 290) + '<div class="oc-out" id="o-dc"></div>'; },
    update: function () {
      var o = $('#o-dc'), X = ctx2d('cv-dc'); if (!o || !X) return; var g = X.g, W = X.w, H = X.h, T = S.dT, n = S.dn, t = n * T, lam = Math.LN2 / T, tau = T / Math.LN2, N0 = S.dN, fr = Math.pow(0.5, n), N = N0 * fr, i;
      var xL = 44, xR = W - 14, yT = 16, yB = H - 78; function px(v) { return xL + v / 6 * (xR - xL); } function py(f) { return yB - f * (yB - yT); }
      g.strokeStyle = '#8a93ad'; g.lineWidth = 1; g.beginPath(); g.moveTo(xL, yT); g.lineTo(xL, yB); g.lineTo(xR, yB); g.stroke(); g.fillStyle = '#5b6785'; g.font = '11px sans-serif'; g.textAlign = 'right'; [0, 0.25, 0.5, 0.75, 1].forEach(function (f) { g.fillText(String(f), xL - 5, py(f) + 4); g.strokeStyle = '#eee8da'; g.beginPath(); g.moveTo(xL, py(f)); g.lineTo(xR, py(f)); g.stroke(); });
      g.textAlign = 'center'; for (i = 0; i <= 6; i++) { g.fillText(i + 'T', px(i), yB + 14); g.fillText(sci(i * T, 2) + ' s', px(i), yB + 27); } g.fillText('time (T = half-life)', (xL + xR) / 2, yB + 41);
      g.save(); g.translate(11, (yT + yB) / 2); g.rotate(-Math.PI / 2); g.fillText('N / N₀', 0, 0); g.restore();
      for (i = 1; i <= 4; i++) { g.setLineDash([3, 4]); g.strokeStyle = '#c9d1e4'; g.beginPath(); g.moveTo(px(i), yB); g.lineTo(px(i), py(Math.pow(0.5, i))); g.lineTo(xL, py(Math.pow(0.5, i))); g.stroke(); g.setLineDash([]); g.fillStyle = '#5b6785'; g.textAlign = 'left'; g.fillText(i === 1 ? '1/2' : '1/' + Math.pow(2, i), px(i) + 3, py(Math.pow(0.5, i)) - 3); }
      g.strokeStyle = '#2a6be0'; g.lineWidth = 2.5; g.beginPath(); for (var x = 0; x <= 6.001; x += 0.05) { if (x === 0) g.moveTo(px(x), py(1)); else g.lineTo(px(x), py(Math.pow(0.5, x))); } g.stroke();
      var tn = 1 / Math.LN2; g.setLineDash([2, 3]); g.strokeStyle = '#7b2cbf'; g.beginPath(); g.moveTo(px(tn), yB); g.lineTo(px(tn), py(Math.exp(-1))); g.stroke(); g.setLineDash([]); g.fillStyle = '#7b2cbf'; g.textAlign = 'left'; g.fillText('mean life τ: N₀/e', px(tn) + 4, py(Math.exp(-1)) - 5);
      var mx = px(n), my = py(fr); g.setLineDash([4, 4]); g.strokeStyle = '#e5484d'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(mx, yB); g.lineTo(mx, my); g.lineTo(xL, my); g.stroke(); g.setLineDash([]); g.fillStyle = '#e5484d'; g.beginPath(); g.arc(mx, my, 6, 0, 6.2832); g.fill();
      var bx = xL, bw = xR - xL, by = H - 22; g.fillStyle = '#e8ecf5'; g.fillRect(bx, by, bw, 12); g.fillStyle = '#2a6be0'; g.fillRect(bx, by, bw * fr, 12); g.fillStyle = '#5b6785'; g.textAlign = 'left'; g.fillText('bar: ' + sci(fr * 100, 3) + '% of the original nuclei remain (blue), the rest have decayed (grey)', bx, by - 4);
      o.innerHTML = '<div class="oc-eq">t = n T = ' + n.toFixed(1) + ' × ' + T + ' = <b>' + sci(t, 3) + ' s</b> · N = N₀ (1/2)<sup>t/T</sup> = ' + sci(N0, 3) + ' × (1/2)<sup>' + n.toFixed(1) + '</sup> = <b>' + sci(N, 3) + '</b> nuclei left, ' + sci(N0 - N, 3) + ' decayed</div>' +
        '<div class="oc-eq" style="margin-top:6px">λ = ln 2 / T = ' + sci(Math.LN2, 4) + ' / ' + T + ' = <b>' + sci(lam, 3) + ' s⁻¹</b> · mean life τ = 1/λ = <b>' + sci(tau, 3) + ' s</b> (= 1.44 T)</div>' +
        '<div class="oc-eq" style="margin-top:6px">Activity R = λN = ' + sci(lam * N, 3) + ' decays/s now, from R₀ = λN₀ = ' + sci(lam * N0, 3) + ' decays/s at the start (it falls by the same fraction as N)</div>' +
        '<p class="oc-why">Check: after every step of T the blue curve falls to half its height. After 3T it is 1/8, not zero. The curve never reaches zero. The mean-life marker sits at N₀/e = 0.368 N₀, which comes later than the half-life point at 0.5 N₀.</p><p class="oc-small">Enrichment, beyond CBSE 2025-26. The law describes a large number of nuclei on average; the actual count of a small sample fluctuates. ln 2 = 0.693.</p>';
    }
  };

  /* 7 · decay chain */
  var CP = [{ n: 'U-238 → Pb-206', A: 238, Z: 92, tA: 206, tZ: 82 }, { n: 'Th-232 → Pb-208', A: 232, Z: 90, tA: 208, tZ: 82 }, { n: 'U-235 → Pb-207', A: 235, Z: 92, tA: 207, tZ: 82 }, { n: 'Ra-226 → Rn-222', A: 226, Z: 88, tA: 222, tZ: 86 }];
  function need(p) { var na = (p.A - p.tA) / 4; return { a: na, b: 2 * na - (p.Z - p.tZ) }; }
  SIM.chain = {
    html: function () { return '<div class="oc-ctl"><label>Start and target</label>' + pills('cp', CP.map(function (p, i) { return [i, p.n]; }), S.cp, 'or') + '<button type="button" class="oc-pill" data-pill="cans" data-v="1">Show the answer</button></div>' + slider('ca', 'alpha emissions (A −4, Z −2 each)', 0, 10, 1) + slider('cb', 'beta-minus emissions (Z +1 each)', 0, 8, 1) + slider('cc', 'positron (beta-plus) emissions (Z −1 each)', 0, 3, 1) + canvas('cv-ch', 270) + '<div class="oc-out" id="o-ch"></div>'; },
    update: function () {
      var o = $('#o-ch'), X = ctx2d('cv-ch'); if (!o || !X) return; var p = CP[S.cp], g = X.g, W = X.w, H = X.h, i, pts = [[p.A, p.Z]], A = p.A, Z = p.Z;
      for (i = 0; i < S.ca; i++) { A -= 4; Z -= 2; pts.push([A, Z, 'a']); } for (i = 0; i < S.cb; i++) { Z += 1; pts.push([A, Z, 'b']); } for (i = 0; i < S.cc; i++) { Z -= 1; pts.push([A, Z, 'c']); }
      var nd = need(p), ok = A === p.tA && Z === p.tZ, bad = A < 1 || Z < 1;
      var aMin = Math.min(A, p.tA) - 6, aMax = p.A + 6, zMin = Math.min.apply(null, pts.map(function (q) { return q[1]; }).concat([p.tZ])) - 2, zMax = Math.max.apply(null, pts.map(function (q) { return q[1]; }).concat([p.tZ])) + 2;
      var xL = 46, xR = W - 14, yT = 14, yB = H - 36; function px(a) { return xL + (a - aMin) / (aMax - aMin) * (xR - xL); } function py(z) { return yB - (z - zMin) / (zMax - zMin) * (yB - yT); }
      g.strokeStyle = '#8a93ad'; g.lineWidth = 1; g.beginPath(); g.moveTo(xL, yT); g.lineTo(xL, yB); g.lineTo(xR, yB); g.stroke(); g.fillStyle = '#5b6785'; g.font = '11px sans-serif'; g.textAlign = 'right';
      var zs = Math.max(1, Math.ceil((zMax - zMin) / 8)); for (i = Math.ceil(zMin); i <= zMax; i += zs) { g.fillText(String(i), xL - 5, py(i) + 4); g.strokeStyle = '#eee8da'; g.beginPath(); g.moveTo(xL, py(i)); g.lineTo(xR, py(i)); g.stroke(); }
      g.textAlign = 'center'; var as = Math.max(4, Math.ceil((aMax - aMin) / 8 / 4) * 4); for (i = Math.ceil(aMin / 4) * 4; i <= aMax; i += as) g.fillText(String(i), px(i), yB + 14); g.fillText('mass number A (more to the right)', (xL + xR) / 2, yB + 30); g.save(); g.translate(12, (yT + yB) / 2); g.rotate(-Math.PI / 2); g.fillText('atomic number Z (more upward)', 0, 0); g.restore();
      var col = { a: '#e5484d', b: '#2a6be0', c: '#1a8f5a' };
      for (i = 1; i < pts.length; i++) arrow(g, px(pts[i - 1][0]), py(pts[i - 1][1]), px(pts[i][0]), py(pts[i][1]), col[pts[i][2]], 2.2);
      g.fillStyle = '#14213d'; pts.forEach(function (q) { g.beginPath(); g.arc(px(q[0]), py(q[1]), 3.5, 0, 6.2832); g.fill(); });
      g.strokeStyle = '#c2410c'; g.lineWidth = 2; g.setLineDash([3, 3]); g.beginPath(); g.arc(px(p.tA), py(p.tZ), 9, 0, 6.2832); g.stroke(); g.setLineDash([]); g.fillStyle = '#c2410c'; g.font = 'bold 11px sans-serif'; g.textAlign = 'center'; g.fillText('target', px(p.tA), py(p.tZ) - 14);
      g.fillStyle = '#14213d'; g.fillText('start', px(p.A), py(p.Z) - 10);
      g.font = '11px sans-serif'; g.textAlign = 'left'; g.fillStyle = col.a; g.fillText('■ alpha', xR - 150, yB - 40); g.fillStyle = col.b; g.fillText('■ beta-minus', xR - 150, yB - 26); g.fillStyle = col.c; g.fillText('■ positron', xR - 150, yB - 12);
      o.innerHTML = '<div class="oc-eq">Start ' + nuc(p.A, p.Z) + ' → after ' + S.ca + ' α, ' + S.cb + ' β⁻, ' + S.cc + ' β⁺: A = ' + p.A + ' − 4 × ' + S.ca + ' = <b>' + A + '</b> · Z = ' + p.Z + ' − 2 × ' + S.ca + ' + ' + S.cb + ' − ' + S.cc + ' = <b>' + Z + '</b> → ' + (bad ? 'not a possible nucleus' : '<b>' + nuc(A, Z) + '</b> (' + sym(Z) + ', N = ' + (A - Z) + ')') + '</div>' +
        '<div class="oc-eq" style="margin-top:6px">To reach ' + nuc(p.tA, p.tZ) + ': n<sub>α</sub> = (' + p.A + ' − ' + p.tA + ')/4 = <b>' + nd.a + '</b> · n<sub>β</sub> = 2 × ' + nd.a + ' − (' + p.Z + ' − ' + p.tZ + ') = <b>' + nd.b + '</b></div>' +
        (ok ? '<div class="oc-good">Target reached: ' + nuc(p.tA, p.tZ) + '.</div>' : '<p class="oc-why">Not at the target yet. The map shows all the alpha steps first, then the beta steps; the order in a real series is different, but the end nucleus is the same.</p>') +
        '<p class="oc-small">Enrichment, beyond CBSE 2025-26. Each alpha arrow goes left and down (A −4, Z −2), each beta-minus arrow goes straight up (Z +1), and each positron arrow goes straight down. Element symbols come from Z.</p>';
    }
  };

  /* custom pills */
  var CUSTOM = {
    bnuc: function (v) { S.ba = +v; return rerender(); },
    cp: function (v) { S.cp = +v; S.ca = 0; S.cb = 0; S.cc = 0; return rerender(); },
    cans: function () { var nd = need(CP[S.cp]); S.ca = nd.a; S.cb = nd.b; S.cc = 0; return rerender(); }
  };

  /* ------------------------------------------------------------------ past papers and other tabs */
  var KEY = 'Nuclei';
  var ANA = (function () { try { return JSON.parse($('#oc-ana').textContent); } catch (e) { return null; } })();
  var FMT = { MCQ: 'Multiple choice', AR: 'Assertion–reason', SA: 'Short answer', CASE: 'Case-based', LA: 'Long answer' };

  function renderStart() {
    var ce = ANA && ANA.jee[KEY];
    $('#kpis').innerHTML = [[T.length, 'topics'], [T.reduce(function (a, t) { return a + t.f.length; }, 0), 'formulas'], [SIMS.length, 'simulations'], [ce ? ce.n : '–', 'JEE 2026 questions']].map(function (k) { return '<div class="oc-kpi"><b>' + k[0] + '</b><span>' + k[1] + '</span></div>'; }).join('');
    $('#p-start').innerHTML = '<h2 class="oc-sec">How to study this chapter</h2><p class="oc-lead">Nuclei is short on board marks and rich in two-line numericals. In the three CBSE sample papers it carried 3, 3 and 3 marks. The official 2025-26 syllabus lists the composition and size of the nucleus, nuclear force, mass-energy and mass defect, binding energy per nucleon and its variation with A, and fission and fusion. Radioactivity (alpha, beta, gamma, decay law, half-life) is not in that text, so it is marked enrichment here. It still matters for JEE Main and for later studies.</p>' +
      '<ol class="oc-steps"><li><b>What a nucleus is.</b> Z, N, A, isotopes, the radius R = R₀A<sup>1/3</sup> and the constant density. Use the size lab.</li>' +
      '<li><b>The nuclear force.</b> Strong, short range, charge-independent, attractive beyond 0.8 fm. Use the force graph.</li>' +
      '<li><b>Mass defect and binding energy.</b> The parts weigh more than the whole; multiply by 931.5. Use the calculator on carbon-12 and iron-56.</li>' +
      '<li><b>The binding energy per nucleon curve.</b> Peak near iron, fusion on the light side, fission on the heavy side. Use the curve.</li>' +
      '<li><b>Fission and fusion.</b> Then the Q-value, radioactivity, the decay law and decay chains if you are preparing for JEE.</li></ol>' +
      '<h3 class="oc-sub">Six facts to know cold</h3><div class="oc-grid oc-g3">' + [['R = R₀A<sup>1/3</sup>', 'R₀ = 1.2 fm; density is the same for all nuclei'], ['Δm = Zm<sub>H</sub> + Nm<sub>n</sub> − M', 'then E<sub>b</sub> = Δm × 931.5 MeV'], ['E<sub>bn</sub> peaks near A = 56', 'about 8.8 MeV, so iron-group nuclei are the most stable'], ['Light join, heavy split', 'both raise the binding energy per nucleon and release energy'], ['Nuclear force: strong, short, charge-blind', 'repulsive below 0.8 fm, attractive above'], ['N = N₀ (1/2)<sup>t/T</sup>', 'half-life law (enrichment)']].map(function (x) { return '<div class="oc-card"><div class="oc-big" style="font-size:19px">' + x[0] + '</div><p>' + x[1] + '</p></div>'; }).join('') + '</div>' +
      '<div class="oc-two" style="margin-top:16px"><div class="oc-card"><span class="oc-chip ok">CBSE board</span><h3 style="margin-top:8px">One to three marks in each of the three sample papers</h3><p>The sample papers asked about nuclear force and nuclear radius (2022-23), the mass defect and binding energy of a copper coin (2023-24), and binding energy per nucleon curves for fission and fusion (2024-25, twice). See the Papers tab for each question.</p></div>' +
      '<div class="oc-card"><span class="oc-chip vio">JEE Main</span><h3 style="margin-top:8px">Mostly easy and medium</h3><p>' + (ce ? 'JEE Main 2026 had ' + ce.n + ' questions on this chapter, ' + ce.e + ' easy, ' + ce.m + ' medium and ' + ce.h + ' hard. Topics seen include ' + esc(ce.topics.join('; ')) + '. Practise mass defect, Q-value and half-life arithmetic.' : 'Practise mass defect, Q-value and half-life arithmetic.') + '</p></div></div>';
  }

  function renderFormulas() {
    $('#p-formulas').innerHTML = '<h2 class="oc-sec">Formula sheet</h2><p class="oc-lead">Every formula in the chapter on one page, with when to use it. Items marked enrichment are beyond the CBSE 2025-26 wording. Print it or copy it into your formula notebook.</p><div class="oc-scroll"><table class="oc-tbl"><tr><th>Topic</th><th>Formula</th><th>Use it when / notes</th></tr>' +
      T.map(function (t) { return t.f.map(function (f, i) { return '<tr><td>' + (i ? '' : '<b>' + t.icon + ' ' + esc(t.name) + '</b>') + '</td><td class="oc-mono" style="font-weight:600;color:var(--navy)">' + ocTex(f[0]) + '</td><td>' + tx(f[1]) + (t.name.indexOf('enrichment') > -1 && f[1].indexOf('enrichment') < 0 ? ' (enrichment, beyond CBSE 2025-26)' : '') + '</td></tr>'; }).join(''); }).join('') + '</table></div>' +
      '<h3 class="oc-sub">Binding energies at a glance (computed from atomic masses)</h3><div class="oc-scroll"><table class="oc-tbl"><tr><th>Nucleus</th><th>Z</th><th>N</th><th>Mass defect (u)</th><th>E<sub>b</sub> (MeV)</th><th>E<sub>b</sub>/A (MeV)</th></tr>' + NUC.map(function (n) { return '<tr><td><b>' + n.id + '</b></td><td>' + n.Z + '</td><td>' + (n.A - n.Z) + '</td><td>' + f6(n.dm) + '</td><td>' + sci(n.Eb, 4) + '</td><td>' + sci(n.ba, 3) + '</td></tr>'; }).join('') + '</table></div>' +
      '<p class="oc-small">Using m(H atom) = 1.007825 u, m(n) = 1.008665 u and 1 u = 931.5 MeV/c². Atomic masses are the standard tabulated values.</p>' +
      '<h3 class="oc-sub">Constants and units</h3><div class="oc-grid oc-g4">' + [['1 u', '1.66 × 10⁻²⁷ kg = 931.5 MeV/c²'], ['m(H atom)', '1.007825 u'], ['m(n)', '1.008665 u'], ['R₀', '1.2 fm (1 fm = 10⁻¹⁵ m)'], ['1 MeV', '1.6 × 10⁻¹³ J'], ['c', '3 × 10⁸ m/s'], ['k e²', '1.44 MeV fm'], ['ln 2', '0.693']].map(function (c) { return '<div class="oc-card"><b class="oc-mono">' + c[0] + '</b><p>' + c[1] + '</p></div>'; }).join('') + '</div><div class="oc-btns" style="margin-top:14px"><button type="button" class="oc-btn ghost" onclick="window.print()">🖨️ Print this sheet</button></div>';
  }

  function renderPapers() {
    if (!ANA) { $('#p-papers').innerHTML = '<p class="oc-lead">Past-paper data is not available right now.</p>'; return; }
    var ce = ANA.jee[KEY], L = ANA.links, comp = ANA.papers.map(function (p) { return p.marks; }), lo = Math.min.apply(null, comp), hi = Math.max.apply(null, comp);
    var html = '<h2 class="oc-sec">Past papers: where Chapter 13 marks come from</h2><p class="oc-lead">The official CBSE Physics sample papers 2022-23 to 2024-25, read question by question, and all ' + ANA.shifts + ' shifts of JEE Main 2026.</p><div class="oc-grid oc-g4">' +
      '<div class="oc-card"><span class="oc-chip ok">CBSE</span><div class="oc-big" style="margin-top:8px">' + ANA.unit + '</div><p>marks for Units VII and VIII together (Chapters 11-13); CBSE gives one figure</p></div>' +
      '<div class="oc-card"><span class="oc-chip ok">CBSE sample papers</span><div class="oc-big" style="margin-top:8px">' + (lo === hi ? lo : lo + '–' + hi) + '</div><p>marks from Chapter 13 per paper (our planner estimates about ' + ANA.est + ')</p></div>' +
      (ce ? '<div class="oc-card"><span class="oc-chip vio">JEE Main 2026</span><div class="oc-big" style="margin-top:8px">' + ce.n + '</div><p>Nuclei questions of ' + ANA.phys + ' physics questions, in ' + ce.shifts + ' of ' + ANA.shifts + ' shifts (' + esc(ce.tier) + ')</p></div>' : '') +
      (ce ? '<div class="oc-card"><span class="oc-chip vio">Difficulty</span><div class="oc-big" style="margin-top:8px">' + ce.e + '/' + ce.m + '/' + ce.h + '</div><p>easy / medium / hard in JEE 2026; January ' + ce.jan + ', April ' + ce.apr + '</p></div>' : '') + '</div>';
    html += '<h3 class="oc-sub">📝 Every Chapter 13 question in the CBSE sample papers</h3><div class="oc-scroll"><table class="oc-tbl"><tr><th>Paper</th><th>Q</th><th>Marks</th><th>Type</th><th>What it asked</th></tr>' +
      ANA.papers.map(function (p) { return p.rows.length ? p.rows.map(function (r) { return '<tr><td><a href="' + p.url + '" target="_blank" rel="noopener">' + esc(p.label) + '</a></td><td>' + esc(r.q) + '</td><td style="text-align:center"><b>' + r.m + '</b>' + (r.opt ? '<br><span class="oc-small">alternative</span>' : '') + '</td><td>' + FMT[r.f] + '</td><td>' + esc(r.t) + '</td></tr>'; }).join('') : '<tr><td><a href="' + p.url + '" target="_blank" rel="noopener">' + esc(p.label) + '</a></td><td>–</td><td style="text-align:center">0</td><td>–</td><td>No question on this chapter in the sample paper</td></tr>'; }).join('') + '</table></div>' +
      '<p class="oc-small" style="margin-top:6px">Rutherford scattering questions (2023-24 Q4 on alpha particles through gold foil and 2024-25 Q8 on the distance of closest approach) belong to Chapter 12 and are not tagged here. The 2022-23 Q21 alternative (Lyman and Balmer limits) is also Chapter 12. The 2021-22 Term 2 paper did contain questions on this chapter, but it is not tagged here: the tagging covers the three CBSE sample papers 2022-23 to 2024-25, and the 2025-26 paper continues the 2024-25 scheme. No sample paper in these three years asked about radioactivity, which is consistent with the 2025-26 syllabus text.</p>';
    html += '<h3 class="oc-sub">🔁 What came up in these papers</h3><ul class="oc-list">' +
      [['Binding energy per nucleon curve: fission and fusion, stability', '2024-25 Q15 and Q20 (with its visually impaired version).'], ['Mass defect and binding energy from masses', '2023-24 Q22 (3 marks).'], ['Nuclear force and nuclear radius', '2022-23 Q13 and Q21.']]
        .map(function (x) { return '<li class="oc-rule"><b>' + x[0] + '</b><span class="oc-small">' + esc(x[1]) + '</span></li>'; }).join('') + '</ul>';
    if (ce) {
      var mx = Math.max.apply(null, ce.pp) || 1;
      html += '<h3 class="oc-sub">📊 JEE Main 2026: Nuclei across the shifts</h3><div style="display:flex;gap:4px;align-items:flex-end;height:90px;padding:8px;background:#fff;border:1px solid var(--line);border-radius:14px">' + ce.pp.map(function (n, i) { return '<div title="' + esc(ANA.shift_names[i] || '') + ': ' + n + '" style="flex:1;background:' + (n ? 'var(--or)' : '#eee8da') + ';height:' + Math.max(4, n / mx * 70) + 'px;border-radius:4px 4px 0 0"></div>'; }).join('') + '</div>' +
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
    $('#p-exam').innerHTML = '<h2 class="oc-sec">Exam strategy</h2><p class="oc-lead">A numerical chapter with short answers: mark safety comes from clean arithmetic and a one-line reason.</p><h3 class="oc-sub">What to be able to write from memory</h3><ol class="oc-steps">' +
      ['R = R₀A^{1/3} with R₀ = 1.2 fm, and why the density is the same for all nuclei.', 'The four properties of the nuclear force and the 0.8 fm turning point.', 'Δm = Zm_H + (A − Z)m_n − M, then E_b = Δm × 931.5 MeV, and the same energy needed to separate the nucleons.', 'The binding energy per nucleon curve: peak near A = 56 at about 8.8 MeV, about 8 MeV in the middle, lower at both ends.', 'Which side is fission (heavy) and which is fusion (light), with the reason in terms of binding energy per nucleon.', 'For JEE and extension: N = N₀(1/2)^{t/T}, T = 0.693/λ, τ = 1.44 T, and the alpha and beta changes of A and Z.'].map(function (x) { return '<li>' + tx(x) + '</li>'; }).join('') + '</ol>' +
      '<div class="oc-two" style="margin-top:16px"><div class="oc-card"><span class="oc-chip ok">Board answers</span><ul class="oc-list" style="margin-top:10px">' +
      ['For a fission or fusion question, say which nucleus and give the reason: “fission: largest A and lower binding energy per nucleon, so splitting raises it”.', 'Write the mass-defect line first, then the energy: Δm = … u, E = Δm × 931.5 MeV.', 'Count neutrons as A − Z before substituting.', 'Give units: fm for radius, u for mass, MeV for energy.', 'For radius ratios, write R ∝ A^{1/3} and cube-root the mass-number ratio.'].map(function (t) { return '<li>✅ ' + tx(t) + '</li>'; }).join('') + '</ul></div>' +
      '<div class="oc-card"><span class="oc-chip vio">JEE Main</span><ul class="oc-list" style="margin-top:10px">' +
      ['Q = (Σ mass in − Σ mass out) × 931.5 MeV; balance A and Z first.', 'Energy released in a rearrangement from E_bn: A(E_bn,final − E_bn,initial).', 'N after t: find n = t/T first, then N₀/2ⁿ.', 'Number of alpha and beta emissions: n_α from A, then n_β from Z.'].map(function (t) { return '<li>⚡ ' + tx(t) + '</li>'; }).join('') + '</ul></div></div>' +
      '<h3 class="oc-sub">A three-day plan for this chapter</h3><div class="oc-grid oc-g2">' + [['Day 1', 'Topics 1 to 3: composition and size, nuclear force, mass defect. Size, force and calculator labs. Five numericals on mass defect.'], ['Days 2 and 3', 'Topics 4 and 5, then the enrichment topics if preparing for JEE: the curve, fission and fusion, Q-value, decay law and chains. Curve, Q-value, decay and chain labs. Then do the past-paper questions.']].map(function (w) { return '<div class="oc-card"><span class="oc-chip or">' + w[0] + '</span><p style="margin-top:8px;color:var(--ink)">' + tx(w[1]) + '</p></div>'; }).join('') + '</div>';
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
    $('#p-sims').innerHTML = '<h2 class="oc-sec">Simulations</h2><p class="oc-lead">Predict first, then move the slider. Each simulation covers an idea from the CBSE sample papers or the JEE data; the ones marked enrichment go beyond the CBSE 2025-26 text.</p><div class="oc-grid oc-g3 oc-simgrid">' +
      SIMS.map(function (s) { return '<button type="button" class="oc-card" data-sim="' + s.id + '" style="text-align:left;font-family:inherit;' + (s.id === state.sim ? 'border:2px solid var(--or);' : '') + '"><h3>' + s.icon + ' ' + esc(s.title) + '</h3><p>' + esc(s.desc) + '</p></button>'; }).join('') + '</div>' +
      '<div class="oc-sim" id="simbox" style="margin-top:16px"><div class="oc-simhead"><div><h3 style="font-size:22px">' + cur.icon + ' ' + esc(cur.title) + '</h3><p class="oc-small" style="margin:4px 0 0">' + esc(cur.desc) + '</p></div></div><div id="simbody">' + SIM[cur.id].html() + '</div></div>';
    requestAnimationFrame(function () { SIM[cur.id].update(); });
  }

  function renderCards() {
    var cards = [];
    T.forEach(function (t) { t.hooks.forEach(function (h) { cards.push([t.name, 'Memory hook', h[0], h[1]]); }); t.rules.forEach(function (r) { cards.push([t.name, 'Thumb rule', r[0], 'Watch out: ' + r[1]]); }); t.f.forEach(function (f) { cards.push([t.name, 'Formula', 'Formula: ' + f[1], f[0], 1]); }); });
    $('#p-cards').innerHTML = '<h2 class="oc-sec">Memory cards</h2><p class="oc-lead">' + cards.length + ' cards. Say the answer, then tap to flip. Formula cards show the meaning first: recall the formula.</p><div class="oc-grid oc-g3">' + cards.map(function (x) {
      return '<div class="oc-flip" tabindex="0" role="button" aria-label="Flip card"><div class="oc-flip-in"><div class="oc-face"><small>' + tx(x[1]) + ' · ' + tx(x[0]) + '</small><b style="font-family:Fraunces,serif;font-size:17px;color:var(--navy)">' + tx(x[2]) + '</b></div><div class="oc-face back"><small>Answer</small><span>' + (x[4] ? ocTex(x[3]) : tx(x[3])) + '</span></div></div></div>'; }).join('') + '</div>';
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
      if (CUSTOM[d.pill]) return CUSTOM[d.pill](d.v);
      S[d.pill] = isNaN(+d.v) ? d.v : +d.v;
      if (['dfi', 'qr'].indexOf(d.pill) > -1) return rerender();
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
