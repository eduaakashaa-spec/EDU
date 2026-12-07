"""Chemistry Studio, non-organic Class 12 chapters: past-paper tags and JEE Main 2026 figures.
Chapters: ch1 Solutions, ch2 Electrochemistry, ch3 Chemical Kinetics, ch4 d- and f-Block Elements, ch5 Coordination Compounds.
(The five organic chapters stay in the Organic Chemistry Studio, data/organic_papers.py.)
Sources: official CBSE Class 12 Chemistry (043) sample papers saved under Documents/CBSE12_Official_Extraction; the 2021-22 paper is Term 2 (35 marks).
Rows: (paper, question, marks, format, optional, what it asked). Formats: MCQ, AR, SA, CASE, LA. optional=True means an internal-choice part.
JEE Main figures are read from app/data/jee_syllabus_2026.json."""

PAPERS = [
    {'id': '2021-22', 'label': '2021-22 (Term 2)', 'url': 'https://cbseacademic.nic.in/web_material/SQP/ClassXII_2021_22/Chemistry-SQP_Term2.pdf'},
    {'id': '2022-23', 'label': '2022-23', 'url': 'https://cbseacademic.nic.in/web_material/SQP/ClassXII_2022_23/Chemistry-SQP.pdf'},
    {'id': '2023-24', 'label': '2023-24', 'url': 'https://cbseacademic.nic.in/web_material/SQP/ClassXII_2023_24/Chemistry-SQP.pdf'},
    {'id': '2024-25', 'label': '2024-25', 'url': 'https://cbseacademic.nic.in/web_material/SQP/ClassXII_2024_25/Chemistry-SQP.pdf'},
    {'id': '2025-26', 'label': '2025-26', 'url': 'https://cbseacademic.nic.in/web_material/SQP/ClassXII_2025_26/Chemistry-SQP.pdf'},
]
CH1 = [
    ('2022-23', '28', 3, 'SA', False, 'Henry’s law and why scuba-diver tanks hold air diluted with helium (2 marks); mole fraction of argon in water at 6 bar partial pressure with K_H = 40 kbar (1.5 × 10⁻⁴)'),
    ('2022-23', '32', 4, 'CASE', False, 'Case: melting (freezing) points of NaCl solutions of different mass in 10 mL water. Spot the reading that breaks the pattern, why two sets were taken, and the freezing point with glucose in place of NaCl (about −0.62 °C)'),
    ('2022-23', '32 (or)', 2, 'CASE', True, 'Predicted melting point with 1.2 g of salt in 10 mL water, from the proportionality of ΔT_f to mass (−7.6 °C)'),
    ('2023-24', '18', 2, 'SA', False, 'A 5% solution of Na₂SO₄·10H₂O (M = 322) isotonic with a 2% solution of a non-electrolyte: molar mass of X (about 42.9 g/mol, taking i = 3)'),
    ('2023-24', '32', 5, 'LA', False, 'Effect of temperature on the solubility of glucose; identifying ocean water from freezing points (0 °C and −1.3 °C); van’t Hoff factor of K₃[Fe(CN)₆] with α = 0.852 (i = 3.556) and the boiling point of its 1 molal solution (101.85 °C)'),
    ('2023-24', '32 (or)', 5, 'LA', True, 'Type of deviation from Raoult’s law for phenol + aniline, the change in volume and its graph (negative); vapour pressure of the solution when 1 mol of a non-volatile solute is in 100 g of water (20.17 mm Hg as printed; the key works with 0.1 mol and gets 23.37)'),
    ('2024-25', '17', 2, 'SA', False, 'Effect of a rise in K_H on the solubility of nitrogen (decreases); boiling point of the chloroform + acetone azeotrope (64.5 °C, a maximum-boiling azeotrope)'),
    ('2024-25', '17 (or)', 2, 'SA', True, 'Why a soda bottle goes flat faster at lower atmospheric pressure (Srinagar versus Delhi); how sugar preserves food (osmosis)'),
    ('2024-25', '33', 5, 'LA', False, 'Freezing-point depression of 1 M Al(NO₃)₃ against 1 M glucose from a figure; osmotic pressure of cane sugar after five-fold dilution (0.492 atm for 2.46 atm) and how to lower it without changing the volume'),
    ('2024-25', '33 (or)', 5, 'LA', True, 'Why the concentration of an intravenous injection must be checked (isotonic with blood); freezing-point depression for phenol 73% associated in benzene (0.69 K)'),
    ('2025-26', '5', 1, 'MCQ', False, 'Molarity against molality for 70 g of solute in 700 g of solvent of density 1.5 g/mL'),
    ('2025-26', '17', 2, 'SA', False, 'Volume change on mixing 50 mL of phenol with 50 mL of aniline, and why salt is used in an ice box (choice: the other part asks about BaCl₂ and Na₂SO₄ solutions across a semipermeable membrane and a boiling question on a sugar solution)'),
    ('2025-26', '22', 3, 'SA', False, 'Vapour pressure of a 1 M MgCl₂ solution at 70% dissociation, with the vapour pressure of water 23.8 mm Hg'),
]
CH2 = [
    ('2021-22', '2', 2, 'SA', False, 'Molar conductivity of electrolytes A and B rises 25 times and 1.5 times on dilution: which is the strong electrolyte (B, already fully ionised) with the Λm against √c graphs'),
    ('2021-22', '10', 3, 'SA', False, 'Cell diagram for 2Al + 3Cd²⁺ (0.1 M) → 3Cd + 2Al³⁺ (0.01 M) with E° = 1.260 V, and E(cell) from the Nernst equation with n = 6 (about 1.27 V)'),
    ('2022-23', '5', 1, 'MCQ', False, 'Λ°m of CH₃COOK from a graph and Λ°m(CH₃COOH) = 390 S cm²/mol: 390 + 150 − 425 = 115 S cm²/mol (Kohlrausch law)'),
    ('2022-23', '5 (VI)', 1, 'MCQ', True, 'Visually-challenged alternative: Λ°m of NaCl from the limiting ionic conductivities of Na⁺ and Cl⁻ (124.66 × 10⁻⁴ S m² mol⁻¹)'),
    ('2022-23', '23', 2, 'SA', False, 'Corrosion of zinc with O₂ + 2H₂O + 4e⁻ → 4OH⁻ as the cathode reaction: anode, cathode and overall reaction giving Zn(OH)₂'),
    ('2022-23', '33', 5, 'LA', False, 'Why the voltage of a mercury cell stays constant; products at anode and cathode in the electrolysis of aqueous KCl (H₂ and Cl₂); pH of a solution from a hydrogen electrode at −0.59 V (pH 10 by the Nernst equation)'),
    ('2022-23', '33 (or)', 5, 'LA', True, 'Which of two conductivities (5.9 × 10³ S/m or 1 × 10⁻¹⁶ S/m) is copper; charge for 4.8 g of Mg from molten MgCl₂ (38 600 C) and the Ca from the same charge (8 g); ΔG° for Sn + 2Cu²⁺ → Sn²⁺ + 2Cu⁺ (−55.97 kJ/mol)'),
    ('2023-24', '1', 1, 'MCQ', False, 'Which solution has the highest conductivity: 0.01 M or 0.1 M HCl, 0.01 M or 0.1 M CH₃COOH (0.1 M HCl: a strong electrolyte at higher concentration)'),
    ('2023-24', '16', 1, 'AR', False, 'Electrolysis of aqueous CuSO₄ with copper electrodes: H₂ at the cathode is false (Cu deposits); E° of Cu²⁺/Cu being greater than that of H⁺/H₂ is true (option d)'),
    ('2023-24', '23', 3, 'SA', False, 'A cell from two Zn | ZnSO₄ half-cells (only if the concentrations differ); λ°m of Cl⁻ from Λ°m(MgCl₂) = 258.6 and λ°m(Mg²⁺) = 106 (76.3 S cm²/mol); conductivity from a cell constant of 0.146 cm⁻¹ and R = 1000 Ω (1.46 × 10⁻⁴ S cm⁻¹)'),
    ('2023-24', '30', 4, 'CASE', False, 'Case: lead-acid battery and fuel cells. Charge per mole of H₂SO₄ used (96 500 C), work from a 2.0 V cell (386 kJ, n = 2), and whether hydrogen is a green fuel (opinion)'),
    ('2023-24', '30 (or)', 2, 'CASE', True, 'Alternative to part (c): which research project to fund, safe recycling of lead batteries or hydrogen extraction, with a reason (opinion)'),
    ('2023-24', '31 (b)', 1, 'LA', False, 'One part of the "any five" question: Zn rather than Ni as the sacrificial electrode to protect iron, from E° of Ni, Fe and Zn (−0.25, −0.44, −0.76 V). The other six parts belong to Chapter 4'),
    ('2024-25', '14', 1, 'AR', False, 'Assertion on the slow rise of molar conductivity of strong electrolytes with dilution, with the equation Λ°m = Λm − A c½ printed the wrong way round (assertion false, reason true; option d)'),
    ('2024-25', '19', 2, 'SA', False, 'From a figure of a cell with XCl and YCl₂: cell representation Y|Y²⁺||X⁺|X, the carriers of current in the salt bridge (ions), and the anode reaction Y → Y²⁺ + 2e⁻'),
    ('2024-25', '19 (VI)', 2, 'SA', True, 'Visually-challenged alternative for the cell Mg|Mg²⁺||Ag⁺|Ag: cathode (Ag) and anode (Mg), and the overall reaction Mg + 2Ag⁺ → Mg²⁺ + 2Ag'),
    ('2024-25', '22', 3, 'SA', False, 'Electrolysis of CuCl₂ with inert electrodes (Cu at the cathode, Cl₂ at the anode) and what changes for concentrated CuSO₄ (2 marks); Kohlrausch expression for Λ°m of Al₂(SO₄)₃ (1 mark)'),
    ('2024-25', '28', 3, 'SA', False, 'Equilibrium constant 4.617 × 10¹⁸⁴ for Sn⁴⁺ + Al → Al³⁺ + Sn²⁺ at 25 °C: standard EMF (about 1.82 V, n = 6) and E° of Al³⁺/Al given E° of Sn⁴⁺/Sn²⁺ = 0.15 V (about −1.67 V; key −1.66 V)'),
    ('2025-26', '10', 1, 'MCQ', False, 'Limiting molar conductivity of acetic acid from the values for HCl, KCl and CH₃COOK (Kohlrausch’s law)'),
    ('2025-26', '16', 1, 'AR', False, 'Assertion and reason on secondary cells used in inverters'),
    ('2025-26', '23', 3, 'SA', False, 'Writing the Nernst equation for three cells'),
    ('2025-26', '29', 4, 'CASE', False, 'Case study on a conductivity meter and the variation of conductivity (a version for visually challenged candidates exists)'),
]
CH3 = [
    ('2021-22', '12 (d)', 2, 'CASE', False, 'Case on carbon-14 dating, part (d): C-14 left after 10,320 years from 20 g, given a half-life of nearly 6000 years and antilog 0.517 = 3.289 (about 6.1 g; the key prints 6.17 g). Parts (a) to (c) are nuclear chemistry and are not counted'),
    ('2021-22', '12 (d) (or)', 2, 'CASE', True, 'Same case, alternative part (d): age of a fossil that has 12 g of C-14 left from 32 g, given log 2.667 = 0.4260 (about 8494 years)'),
    ('2022-23', '4', 1, 'MCQ', False, 'Which of two radioactive isotopes, oxygen-15 or oxygen-19, has the longer half-life, given their first-order rate constants (oxygen-15: 5.63 × 10⁻³ s⁻¹, the smaller k, so the longer half-life, option a)'),
    ('2022-23', '6', 1, 'MCQ', False, 'Change in rate of A + 2B → AB₂ (order 2 in A) when [A] is doubled and [B] is halved (option a, increases four times; the printed paper omits the order in B and the key fits zero order in B)'),
    ('2022-23', '12', 1, 'MCQ', False, 'Intercept and slope of the Arrhenius graph (ln k against 1/T): intercept ln A, slope −E_a/R (option c)'),
    ('2022-23', '19', 2, 'SA', False, 'First-order reaction with 50% completion in 69.3 min: time for 80% completion (k = 0.01 min⁻¹, t = 2.303/k × log 5, about 161 min)'),
    ('2022-23', '24', 2, 'SA', False, 'How and why the rate changes when a catalyst is added (increases: lower activation energy) and when the temperature is lowered (decreases: fewer effective collisions)'),
    ('2023-24', '7', 1, 'MCQ', False, 'Which statement about molecularity is true (option b: molecularity has no meaning for complex reactions)'),
    ('2023-24', '10', 1, 'MCQ', False, 'Zero-order rate constant when the concentration falls from 1.5 M to 0.75 M in 120 s (k = 0.00625 mol L⁻¹ s⁻¹, option a)'),
    ('2023-24', '17', 2, 'SA', False, '(a) Ratio of X to Y left after two days for two first-order radioactive decays with half-lives 12 h and 16 h (1 : 2); (b) unit of k for a reaction of order 1/2 in P and zero in Q (mol^(1/2) L^(−1/2) s⁻¹)'),
    ('2023-24', '28', 3, 'SA', False, 'Activation energy from rate constants 0.02 s⁻¹ at 200 K and 0.20 s⁻¹ at 500 K, given 2.303R = 19.15 J K⁻¹ mol⁻¹ (E_a = 6383 J mol⁻¹)'),
    ('2024-25', '5', 1, 'MCQ', False, 'Half-life of R → P with [R]₀ = 4.62 × 10⁻² mol L⁻¹ and k = 2.31 × 10⁻² mol L⁻¹ s⁻¹: the unit shows zero order, so t½ = [R]₀/2k = 1 s (option c)'),
    ('2024-25', '10', 1, 'MCQ', False, 'Time for completion of a first-order reaction with k = 5.5 × 10⁻¹⁴ s⁻¹ (option d: it never goes to completion; 1.26 × 10¹³ s is the half-life)'),
    ('2024-25', '16', 1, 'AR', False, 'Assertion: the half-life of a zero-order reaction is independent of the initial concentration. Reason: for zero order, rate = k (assertion false, reason true: option d)'),
    ('2024-25', '29', 4, 'CASE', False, 'Case on rate and mechanism: rate law and order for H₂ + Br₂ → 2HBr from the observed [H₂][Br₂]^(1/2) dependence, the unit of k, the effect of tripling [Br₂], and choosing between two mechanisms by the slow step (rate = k[A][B] fits mechanism 2)'),
    ('2024-25', '29 (or)', 1, 'CASE', True, 'Alternative to part (b): the change in [H₂] that triples the rate (tripled)'),
    ('2025-26', '18', 2, 'SA', False, 'Energy-profile graph: ΔH, the activation energy of the reverse reaction and the effect of a catalyst (alternative: define activation energy and the effect of temperature and a catalyst on an endothermic reaction)'),
    ('2025-26', '33', 5, 'LA', False, 'Part A: activation energy when the rate triples from 298 K to 318 K (log 3 = 0.4771), a zero-order reaction and its integrated equation; part B: a first-order decomposition of SO₂Cl₂(g) at constant volume, 200 to 300 torr in 10 s, and the Arrhenius expression'),
    ('2022-23', '12 (VI)', 1, 'MCQ', True, 'Unit of the rate constant for 2A + 2B → A₂B₂ with rate = k[A]²[B] (mol⁻² L² s⁻¹); the visually-challenged version of the 2022-23 Q12'),
]
CH4 = [
    ('2021-22', '6', 3, 'SA', False, 'Account for: Ti(IV) is more stable than Ti(II) or Ti(III) (noble-gas configuration); ions of the same charge in a series show a progressive decrease in radius; zinc is soft while iron and chromium are hard (enthalpy of atomisation and unpaired electrons)'),
    ('2021-22', '11', 3, 'SA', False, 'Why fluorides of transition metals are more stable in the higher oxidation state; which of Co²⁺, Ag⁺, Ti⁴⁺, Zn²⁺ is attracted by a magnetic field (Co²⁺, three unpaired electrons); why the first ionisation enthalpy of the 5d series is higher than that of the 3d and 4d series (poor shielding by 4f electrons)'),
    ('2021-22', '11 (or)', 3, 'SA', True, 'From a figure of melting points: why Mn melts lower than Cr; why the 3d series has lower melting points than the 4d series; which third-series metal has the highest melting point (tungsten)'),
    ('2022-23', '3', 1, 'MCQ', False, 'Why KMnO₄ is coloured (the marking scheme gives charge transfer from ligand to metal)'),
    ('2022-23', '17', 1, 'AR', False, 'Assertion: magnetic moments of actinoids are lower than the theoretical values; Reason: actinoid elements are strongly paramagnetic (key: both true, R not the explanation)'),
    ('2022-23', '35', 5, 'LA', False, 'Five parts: why all copper(II) halides are known except the iodide (Cu²⁺ oxidises I⁻); why E°(V³⁺/V²⁺) is low; why HCl is not used in KMnO₄ titrations; the slight rise in atomic radius at the end of each d series; the effect of pH on a dichromate solution'),
    ('2023-24', '6', 1, 'MCQ', False, 'Match properties with 3d elements: lowest enthalpy of atomisation (Zn), maximum number of oxidation states (Mn), a transition metal with no coloured compounds (Sc)'),
    ('2023-24', '12', 1, 'MCQ', False, 'From a graph of radius against the 3d series Sc to Zn, which property the trend shows (atomic radii)'),
    ('2023-24', '12 (VI)', 1, 'MCQ', True, 'Version for visually challenged learners: which of Sc, Ag, V and Zn is not considered a transition element (zinc)'),
    ('2023-24', '31', 5, 'LA', False, 'Attempt any five of seven: ion with a magnetic moment of 1.73 BM (Ti³⁺, Cu²⁺); sacrificial electrode for iron (Zn, Chapter 2 part); why the second ionisation enthalpy of Mn is lower than that of Cr; two similarities of Sc and Zn; actinoid contraction and its cause; oxidation state of Cr in chromate and dichromate (+6); ionic equation for KI with acidified KMnO₄'),
    ('2024-25', '3', 1, 'MCQ', False, 'Match: the actinoid with [Rn] 5f⁷6d¹7s² (Cm), the lanthanoid with 4f¹⁴ in the +3 state (Lu), the lanthanoid that shows +4 (Ce)'),
    ('2024-25', '9', 1, 'MCQ', False, 'Order of increasing paramagnetism of Ti³⁺, Cr³⁺, Fe²⁺ and Mn²⁺ (1, 3, 4 and 5 unpaired electrons)'),
    ('2024-25', '23', 3, 'SA', False, 'Account for: the lowest oxide of a transition metal is basic and the highest is acidic; chromium is hard while mercury is a liquid; the ionisation energies of the 3d series change little with atomic number'),
    ('2024-25', '31 (a)', 2, 'LA', False, 'A purple compound (KMnO₄) with H₂SO₄ and strong heating in three test tubes: which gives violet vapours (iodide) and which gives a gas that puts out a burning splinter (oxalate), with an ionic equation for each'),
    ('2024-25', '31 (or) (b)', 2, 'LA', True, 'Ionic equations for acidified K₂Cr₂O₇ with H₂S and with FeSO₄'),
    ('2025-26', '9', 1, 'MCQ', False, 'Which elements are the inner transition metals (the lanthanoids and actinoids)'),
    ('2025-26', '25', 3, 'SA', False, 'Which of Mg, Cr, Fe and Mo share the same magnetic behaviour, and which of Zn, Sc, Ni and V gives a white salt'),
    ('2025-26', '28', 3, 'SA', False, 'Atomisation-enthalpy data of Zn and Cu (the question swaps the two values), the acid to use in a permanganate titration, and an equation of nitrite with permanganate'),
]
CH5 = [
    ('2021-22', '5', 3, 'SA', False, 'Why [Ni(H₂O)₆]²⁺ is green but [Ni(H₂O)₄(en)]²⁺ is blue (ligand field strength and the d–d transition), and the formula and hybridisation of tris(ethane-1,2-diamine)cobalt(III) sulphate ([Co(en)₃]₂(SO₄)₃, d²sp³)'),
    ('2021-22', '5 (or)', 3, 'SA', True, 'A complex with the configuration t₂g³e_g¹: high spin or low spin (Δo < P, high spin), and the crystal field splitting diagram'),
    ('2022-23', '8', 1, 'MCQ', False, 'The crystal field splitting of [CoCl₄]⁻ given 18000 cm⁻¹ for [CoCl₆]³⁻ (tetrahedral Δt = 4/9 Δo = 8000 cm⁻¹)'),
    ('2022-23', '13', 1, 'MCQ', False, 'Number of ions formed on dissolving Mohr’s salt FeSO₄·(NH₄)₂SO₄·6H₂O in water (5: a double salt breaks into all its ions; borderline tag, it also counts ions as in Solutions)'),
    ('2022-23', '22', 2, 'SA', False, 'Structures and names of the possible isomers of Co(NH₃)₅CO₃Cl ([Co(NH₃)₅CO₃]Cl and [Co(NH₃)₅Cl]CO₃, ionisation isomers)'),
    ('2022-23', '27', 3, 'SA', False, 'Valence bond theory for the paramagnetic [Mn(CN)₆]³⁻: hybridisation (d²sp³), magnetic moment (2 unpaired, about 2.8 BM) and inner orbital complex'),
    ('2023-24', '22', 3, 'SA', False, 'Formula of bis(ethane-1,2-diamine)dihydroxidochromium(III) chloride; whether Hg[Co(SCN)₄] has an ionisation isomer (no); whether the central metal atom is a Lewis acid or base (acid)'),
    ('2023-24', '29', 4, 'CASE', False, 'Case on crystal field splitting of four Cr³⁺ complexes from their absorbed wavenumbers: ligand with the maximum splitting, the violet complex, and naming the ligands and the complexes [CrCl₆]³⁻ and [Cr(NH₃)₆]³⁺'),
    ('2023-24', '29 (a) (or)', 1, 'CASE', True, 'Which of two ligands is the weak-field ligand (A, the smaller wavenumber), in the alternative to part (a) of the case'),
    ('2024-25', '7', 1, 'MCQ', False, 'Completing a table of Werner’s cobalt(III) chloride-ammonia complexes: the formula X of the green complex ([Co(NH₃)₄Cl₂]⁺Cl⁻) and the electrolyte type Y of the yellow [Co(NH₃)₆]³⁺·3Cl⁻ (1:3)'),
    ('2024-25', '13', 1, 'AR', False, 'Assertion and reason on [Mn(CN)₆]³⁻ (2 unpaired electrons, d²sp³ inner orbital) and [MnCl₆]³⁻ (4 unpaired electrons, sp³d² outer orbital): both true and R explains A'),
    ('2024-25', '18', 2, 'SA', False, 'IUPAC name of K[Cr(H₂O)₂(C₂O₄)₂]·H₂O, and the metals in haemoglobin (iron) and vitamin B-12 (cobalt)'),
    ('2024-25', '31', 3, 'LA', False, 'Part (b) of a 5-mark question (part (a), 2 marks, is KMnO₄ and belongs to d- and f-block): a d⁵ metal ion with three didentate ligands and Δo < P: crystal field diagram, hybridisation (sp³d²) and the optical isomerism'),
    ('2024-25', '31 (or)', 3, 'LA', True, 'Part (a) of the alternative (part (b), 2 marks, is K₂Cr₂O₇ and belongs to d- and f-block): using valence bond theory to fill a table of [CoF₄]²⁻, [Cr(H₂O)₂(C₂O₄)₂] and [Ni(CO)₄] (central metal, configuration, hybridisation, shape, unpaired electrons, magnetism)'),
    ('2025-26', '3', 1, 'MCQ', False, 'The counter ion in [Co(NH₃)₅(NO₂)]Cl₂ (chloride)'),
    ('2025-26', '30', 4, 'CASE', False, 'Case study on Fe(III)-EDTA: EDTA as a chelating agent (or the hardness titration), an opinion on iron fortification, denticity 6 with 2 N and 4 O donors, and the structure of EDTA'),
]
CH = {'ch1': CH1, 'ch2': CH2, 'ch3': CH3, 'ch4': CH4, 'ch5': CH5}
JEE_CH = {'ch1': ('Solutions',), 'ch2': ('Electrochemistry',), 'ch3': ('Chemical Kinetics',), 'ch4': ('d- and f-Block Elements',), 'ch5': ('Coordination Compounds',)}
EST = {'ch1': 7.0, 'ch2': 9.0, 'ch3': 7.0, 'ch4': 7.0, 'ch5': 7.0}   # mean marks per full 70-mark sample paper
UNIT = {'ch1': 7, 'ch2': 9, 'ch3': 7, 'ch4': 7, 'ch5': 7}   # CBSE 2025-26 theory marks for each unit (course structure, 70 marks)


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
    chem = jee['stats']['subtot'][2]
    return {'chapter': chid, 'main': JEE_CH[chid][0], 'papers': papers, 'unit': UNIT[chid], 'est': EST[chid], 'jee': out, 'phys': chem, 'shifts': jee['stats']['NS'], 'shift_names': jee['papers']}
