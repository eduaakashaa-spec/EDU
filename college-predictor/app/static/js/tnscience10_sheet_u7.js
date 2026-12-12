/* Science Studio (TN Class 10), Unit 7: Atoms and Molecules. Quick-reference sheet data for tnscience10_sheet.js. */
window.TS10S = {
  id: 'u7',
  sub: 'Modern atomic theory, atomicity, isotopes, isobars and isotones, relative atomic and molecular mass, the mole and Avogadro number, molar volume, vapour density and percentage composition, with every formula boxed.',
  parts: [
    { h: 'Part A: Atoms and molecules', panels: [
      { t: 'Modern atomic theory', given: 'Dalton said atoms are indivisible and identical; later discoveries changed this',
        fig: '<svg viewBox="0 0 240 150" font-family="Plus Jakarta Sans, sans-serif"><g fill="none" stroke="#0E3A8A" stroke-width="1.4"><ellipse cx="120" cy="75" rx="90" ry="30" transform="rotate(30 120 75)"/><ellipse cx="120" cy="75" rx="90" ry="30" transform="rotate(-30 120 75)"/></g>' +
          '<g filter="url(#tsg-shadow)"><circle cx="120" cy="75" r="6" fill="url(#tsg-ball-red)"/><circle cx="130" cy="75" r="6" fill="url(#tsg-ball-grey)"/><circle cx="110" cy="75" r="6" fill="url(#tsg-ball-grey)"/><circle cx="115" cy="66" r="6" fill="url(#tsg-ball-red)"/><circle cx="125" cy="66" r="6" fill="url(#tsg-ball-grey)"/><circle cx="115" cy="84" r="6" fill="url(#tsg-ball-grey)"/><circle cx="125" cy="84" r="6" fill="url(#tsg-ball-red)"/></g>' +
          '<g fill="url(#tsg-ball)"><circle cx="197.9" cy="120" r="6"/><circle cx="42.1" cy="120" r="6"/><circle cx="105" cy="101" r="6"/></g>' +
          '<path d="M120 24V58" stroke="#5A6278" stroke-width="1.2"/><text x="120" y="18" font-size="11" font-weight="700" fill="#0E1B3D" text-anchor="middle">nucleus: protons + neutrons</text><text x="206" y="142" font-size="11" fill="#0E3A8A" text-anchor="middle">electron</text></svg>',
        cap: 'The atom is divisible: protons and neutrons in the nucleus, electrons around it.',
        pts: ['Atoms of the same element can have different masses (<b>isotopes</b>).', 'Atoms of different elements can have the same mass (<b>isobars</b>).', 'Atoms combine in a fixed ratio that need not be simple: sucrose C₁₂H₂₂O₁₁.', 'The atom is the smallest particle that takes part in a reaction; its mass can change into energy, E = mc².'] },
      { t: 'Atom and molecule',
        fig: '<svg viewBox="0 0 260 140" font-family="Plus Jakarta Sans, sans-serif"><g filter="url(#tsg-shadow)"><circle cx="60" cy="64" r="17" fill="url(#tsg-ball-red)"/><circle cx="86" cy="64" r="17" fill="url(#tsg-ball-red)"/></g>' +
          '<g filter="url(#tsg-shadow)"><circle cx="160" cy="82" r="11" fill="url(#tsg-ball-grey)"/><circle cx="210" cy="82" r="11" fill="url(#tsg-ball-grey)"/><circle cx="185" cy="62" r="19" fill="url(#tsg-ball-red)"/></g>' +
          '<g font-size="12" font-weight="800" fill="#fff" text-anchor="middle"><text x="60" y="68">O</text><text x="86" y="68">O</text><text x="185" y="66">O</text></g><g font-size="10" font-weight="800" fill="#0E1B3D" text-anchor="middle"><text x="160" y="86">H</text><text x="210" y="86">H</text></g>' +
          '<g font-size="12" font-weight="700" fill="#0E1B3D" text-anchor="middle"><text x="73" y="112">O₂</text><text x="185" y="112">H₂O</text></g><g font-size="10.5" fill="#5A6278" text-anchor="middle"><text x="73" y="128">molecule of an element</text><text x="185" y="128">of a compound</text></g></svg>',
        box: ['<b>Atom</b>: the smallest particle of an element that takes part in a chemical reaction', '<b>Molecule</b>: the smallest particle of a substance that can exist freely and shows all its properties'],
        pts: ['Element molecules have one kind of atom (O₂, N₂, Cl₂); compound molecules have different kinds (H₂O, CO₂, NH₃).', 'Noble gas atoms (He, Ne, Ar) exist on their own; an oxygen atom pairs up as O₂.', 'NaCl is ionic (Na⁺ and Cl⁻ ions), not a molecule.'] },
      { t: 'Atomicity', wide: true, given: 'Atomicity: the number of atoms in one molecule of an element',
        fig: '<svg viewBox="0 0 320 140" font-family="Plus Jakarta Sans, sans-serif"><defs><radialGradient id="u7-gs" cx="35%" cy="30%" r="70%"><stop offset="0" stop-color="#FFF3C4"/><stop offset=".55" stop-color="#E8B82A"/><stop offset="1" stop-color="#A97A08"/></radialGradient></defs>' +
          '<circle cx="30" cy="64" r="14" fill="url(#tsg-ball-or)" filter="url(#tsg-shadow)"/><g filter="url(#tsg-shadow)"><circle cx="78" cy="64" r="13" fill="url(#tsg-ball-red)"/><circle cx="98" cy="64" r="13" fill="url(#tsg-ball-red)"/></g>' +
          '<g filter="url(#tsg-shadow)"><circle cx="134" cy="72" r="12" fill="url(#tsg-ball-red)"/><circle cx="150" cy="56" r="12" fill="url(#tsg-ball-red)"/><circle cx="166" cy="72" r="12" fill="url(#tsg-ball-red)"/></g>' +
          '<path d="M198 80L226 80L212 90ZM198 80L212 46L226 80M212 46L212 90" fill="none" stroke="#5A6278" stroke-width="2"/><g fill="url(#tsg-ball-red)" filter="url(#tsg-shadow)"><circle cx="198" cy="80" r="7.5"/><circle cx="226" cy="80" r="7.5"/><circle cx="212" cy="90" r="7.5"/><circle cx="212" cy="46" r="7.5"/></g>' +
          '<ellipse cx="282" cy="64" rx="21" ry="14" fill="none" stroke="#A97A08" stroke-width="2"/><g fill="url(#u7-gs)"><circle cx="267.2" cy="54.1" r="6.5"/><circle cx="282" cy="50" r="6.5"/><circle cx="296.8" cy="54.1" r="6.5"/><circle cx="261" cy="64" r="6.5"/><circle cx="303" cy="64" r="6.5"/><circle cx="267.2" cy="73.9" r="6.5"/><circle cx="282" cy="78" r="6.5"/><circle cx="296.8" cy="73.9" r="6.5"/></g>' +
          '<g font-size="12" font-weight="800" fill="#0E1B3D" text-anchor="middle"><text x="30" y="112">He</text><text x="88" y="112">O₂</text><text x="150" y="112">O₃</text><text x="212" y="112">P₄</text><text x="282" y="112">S₈</text></g>' +
          '<g font-size="10.5" fill="#5A6278" text-anchor="middle"><text x="30" y="128">1: mono</text><text x="88" y="128">2: di</text><text x="150" y="128">3: tri</text><text x="212" y="128">4: poly</text><text x="282" y="128">8: poly</text></g></svg>',
        head: ['Atomicity', 'Name', 'Examples'],
        rows: [['1', 'monoatomic', 'He, Ne, Ar'], ['2', 'diatomic', 'H₂, O₂, N₂, Cl₂'], ['3', 'triatomic', 'O₃ (ozone)'], ['4 or more', 'polyatomic', 'P₄, S₈']],
        pts: ['Phosphorus P₄ is a pyramid with a triangular base; sulphur S₈ is a ring.', 'For a compound, count all atoms in one molecule: H₂SO₄ has 7.'] }
    ] },
    { h: 'Part B: Isotopes and atomic mass', panels: [
      { t: 'Atomic number and mass number', given: '$Z$ = atomic number, $A$ = mass number',
        fig: '<svg viewBox="0 0 240 130" font-family="Plus Jakarta Sans, sans-serif"><rect x="82" y="30" width="80" height="74" rx="8" fill="url(#tsg-face)" stroke="#0E3A8A" filter="url(#tsg-shadow)"/>' +
          '<text x="128" y="82" font-size="34" font-weight="800" fill="#0E3A8A" text-anchor="middle">Na</text><text x="105" y="52" font-size="14" font-weight="800" fill="#C24E00" text-anchor="end">23</text><text x="105" y="96" font-size="14" font-weight="800" fill="#1F8B5C" text-anchor="end">11</text>' +
          '<path d="M56 30L84 44" stroke="#C24E00" stroke-width="1.4" marker-end="url(#tsa-or)"/><path d="M56 112L84 94" stroke="#1F8B5C" stroke-width="1.4" marker-end="url(#tsa-green)"/>' +
          '<text x="8" y="24" font-size="11" font-weight="700" fill="#C24E00">mass number A</text><text x="8" y="124" font-size="11" font-weight="700" fill="#1F8B5C">atomic number Z</text>' +
          '<g font-size="11.5" font-weight="700" fill="#0E1B3D"><text x="174" y="52">p = 11</text><text x="174" y="70">e = 11</text><text x="174" y="88">n = 12</text></g></svg>',
        box: ['$Z$ = number of protons = number of electrons (neutral atom)', '$A$ = protons + neutrons', 'Neutrons $= A - Z$'],
        pts: ['Sodium: A = 23, Z = 11, so neutrons = 23 − 11 = 12.'] },
      { t: 'Isotopes', given: 'Atoms of the same element with the same atomic number but different mass numbers',
        fig: '<svg viewBox="0 0 260 135" font-family="Plus Jakarta Sans, sans-serif"><g fill="none" stroke="#0E3A8A" stroke-width="1.2" stroke-dasharray="4 3"><circle cx="45" cy="60" r="28"/><circle cx="130" cy="60" r="28"/><circle cx="215" cy="60" r="28"/></g>' +
          '<g filter="url(#tsg-shadow)"><circle cx="45" cy="60" r="8" fill="url(#tsg-ball-red)"/><circle cx="125" cy="60" r="8" fill="url(#tsg-ball-red)"/><circle cx="137" cy="60" r="8" fill="url(#tsg-ball-grey)"/>' +
          '<circle cx="209" cy="55" r="8" fill="url(#tsg-ball-red)"/><circle cx="221" cy="55" r="8" fill="url(#tsg-ball-grey)"/><circle cx="215" cy="66" r="8" fill="url(#tsg-ball-grey)"/></g>' +
          '<g fill="url(#tsg-ball)"><circle cx="45" cy="32" r="5"/><circle cx="130" cy="32" r="5"/><circle cx="215" cy="32" r="5"/></g>' +
          '<g font-size="11" font-weight="700" fill="#0E1B3D" text-anchor="middle"><text x="45" y="108">protium ¹H</text><text x="130" y="108">deuterium ²H</text><text x="215" y="108">tritium ³H</text></g>' +
          '<g font-size="10.5" fill="#5A6278" text-anchor="middle"><text x="45" y="124">0 neutrons</text><text x="130" y="124">1 neutron</text><text x="215" y="124">2 neutrons</text></g></svg>',
        box: ['Same Z, different A', 'Differ only in the number of neutrons'],
        pts: ['Same chemical properties; different mass and density.', 'Chlorine: ³⁵Cl and ³⁷Cl.'] },
      { t: 'Isobars and isotones',
        fig: '<svg viewBox="0 0 280 150" font-family="Plus Jakarta Sans, sans-serif"><text x="50" y="14" font-size="11" font-weight="700" fill="#0E3A8A">isobars: same A = 40</text><text x="50" y="84" font-size="11" font-weight="700" fill="#0E3A8A">isotones: same neutrons = 7</text>' +
          '<g filter="url(#tsg-shadow)"><rect x="50" y="22" width="72" height="18" fill="#C23A3A"/><rect x="122" y="22" width="88" height="18" fill="#9AA3B5"/><rect x="50" y="46" width="80" height="18" fill="#C23A3A"/><rect x="130" y="46" width="80" height="18" fill="#9AA3B5"/>' +
          '<rect x="50" y="92" width="24" height="18" fill="#C23A3A"/><rect x="74" y="92" width="28" height="18" fill="#9AA3B5"/><rect x="50" y="116" width="28" height="18" fill="#C23A3A"/><rect x="78" y="116" width="28" height="18" fill="#9AA3B5"/></g>' +
          '<g font-size="10" font-weight="700" fill="#fff" text-anchor="middle"><text x="86" y="35">18 p</text><text x="166" y="35">22 n</text><text x="90" y="59">20 p</text><text x="170" y="59">20 n</text><text x="62" y="105">6p</text><text x="88" y="105">7n</text><text x="64" y="129">7p</text><text x="92" y="129">7n</text></g>' +
          '<g font-size="11.5" font-weight="800" fill="#0E1B3D" text-anchor="end"><text x="44" y="36">⁴⁰Ar</text><text x="44" y="60">⁴⁰Ca</text><text x="44" y="106">¹³C</text><text x="44" y="130">¹⁴N</text></g>' +
          '<g font-size="10.5" fill="#5A6278"><text x="216" y="36">A = 40</text><text x="216" y="60">A = 40</text><text x="112" y="106">A = 13</text><text x="112" y="130">A = 14</text></g></svg>',
        cap: 'Red: protons. Grey: neutrons.',
        head: ['Kind', 'What is the same', 'Example'],
        rows: [['Isotopes', 'atomic number Z', '¹H, ²H, ³H'], ['Isobars', 'mass number A', '⁴⁰Ar and ⁴⁰Ca'], ['Isotones', 'number of neutrons', '¹³C and ¹⁴N']],
        pts: ['Isobars are different elements, so their chemical properties differ.'] },
      { t: 'Relative atomic mass', given: 'The standard is the carbon-12 atom',
        fig: '<svg viewBox="0 0 260 140" font-family="Plus Jakarta Sans, sans-serif"><path d="M130 50L114 124H146Z" fill="url(#tsg-metal)" stroke="#5A6278" filter="url(#tsg-shadow)"/><rect x="100" y="124" width="60" height="8" rx="2" fill="#9AA3B5" stroke="#5A6278"/>' +
          '<path d="M44 50H216" stroke="#0E1B3D" stroke-width="4" stroke-linecap="round"/><circle cx="130" cy="50" r="4" fill="#0E1B3D"/>' +
          '<path d="M44 50L26 90M44 50L62 90M216 50L198 90M216 50L234 90" stroke="#5A6278" stroke-width="1.2"/><path d="M22 90H66Q44 104 22 90Z" fill="url(#tsg-metal)" stroke="#5A6278"/><path d="M194 90H238Q216 104 194 90Z" fill="url(#tsg-metal)" stroke="#5A6278"/>' +
          '<circle cx="44" cy="78" r="12" fill="url(#tsg-ball-red)" filter="url(#tsg-shadow)"/><g fill="url(#tsg-face)" stroke="#0E3A8A" stroke-width=".8"><rect x="204" y="66" width="6" height="6"/><rect x="210" y="66" width="6" height="6"/><rect x="216" y="66" width="6" height="6"/><rect x="222" y="66" width="6" height="6"/><rect x="204" y="72" width="6" height="6"/><rect x="210" y="72" width="6" height="6"/><rect x="216" y="72" width="6" height="6"/><rect x="222" y="72" width="6" height="6"/>' +
          '<rect x="204" y="78" width="6" height="6"/><rect x="210" y="78" width="6" height="6"/><rect x="216" y="78" width="6" height="6"/><rect x="222" y="78" width="6" height="6"/><rect x="204" y="84" width="6" height="6"/><rect x="210" y="84" width="6" height="6"/><rect x="216" y="84" width="6" height="6"/><rect x="222" y="84" width="6" height="6"/></g>' +
          '<g font-size="10.5" fill="#0E1B3D" text-anchor="middle"><text x="44" y="120">1 O atom</text><text x="216" y="120">16 × 1 amu</text></g><text x="130" y="20" font-size="11" font-weight="700" fill="#0E3A8A" text-anchor="middle">1 amu = 1/12 of a C-12 atom</text></svg>',
        box: ['$\\text{RAM} = \\dfrac{\\text{average mass of one atom}}{\\frac{1}{12} \\times \\text{mass of one C-12 atom}}$', '1 amu (u) ≈ 1.66 × 10⁻²⁴ g'],
        pts: ['RAM is a ratio, so it has <b>no unit</b>.', 'RAM in grams is the <b>gram atomic mass</b>: C 12 g, O 16 g, Na 23 g.'] },
      { t: 'Average atomic mass', given: '$m$ = mass of each isotope, $p$ = its percentage',
        fig: '<svg viewBox="0 0 260 130" font-family="Plus Jakarta Sans, sans-serif"><g filter="url(#tsg-shadow)"><circle cx="30" cy="50" r="16" fill="url(#tsg-ball-gr)"/><circle cx="68" cy="50" r="16" fill="url(#tsg-ball-gr)"/><circle cx="106" cy="50" r="16" fill="url(#tsg-ball-gr)"/><circle cx="148" cy="50" r="16" fill="url(#tsg-ball-or)"/></g>' +
          '<g font-size="11.5" font-weight="800" fill="#fff" text-anchor="middle"><text x="30" y="54">35</text><text x="68" y="54">35</text><text x="106" y="54">35</text><text x="148" y="54">37</text></g>' +
          '<path d="M174 50H196" stroke="#0E1B3D" stroke-width="2" marker-end="url(#tsa-navy)"/><rect x="204" y="34" width="50" height="32" rx="6" fill="#0E3A8A" filter="url(#tsg-shadow)"/><text x="229" y="55" font-size="13" font-weight="800" fill="#fff" text-anchor="middle">35.5</text>' +
          '<g font-size="10.5" fill="#0E1B3D" text-anchor="middle"><text x="68" y="86">75% ³⁵Cl</text><text x="148" y="86">25% ³⁷Cl</text></g><text x="130" y="116" font-size="11" fill="#0E3A8A" text-anchor="middle">(35 × 75 + 37 × 25) ÷ 100 = 35.5</text></svg>',
        box: ['Average atomic mass $= \\dfrac{m_1 p_1 + m_2 p_2 + \\ldots}{100}$'],
        pts: ['The average lies nearer the more common isotope.', 'Boron, ¹⁰B 20% and ¹¹B 80%: (200 + 880) ÷ 100 = 10.8.', 'Never take the simple average (35 + 37) ÷ 2 = 36.'] }
    ] },
    { h: 'Part C: Molecular mass and the mole', panels: [
      { t: 'Relative molecular mass', given: 'Add the relative atomic masses of all the atoms in one molecule',
        fig: '<svg viewBox="0 0 260 130" font-family="Plus Jakarta Sans, sans-serif"><path d="M78 52H112M78 64H112M148 52H182M148 64H182" stroke="#5A6278" stroke-width="3"/>' +
          '<g filter="url(#tsg-shadow)"><circle cx="60" cy="58" r="19" fill="url(#tsg-ball-red)"/><circle cx="130" cy="58" r="17" fill="url(#tsg-ball-grey)"/><circle cx="200" cy="58" r="19" fill="url(#tsg-ball-red)"/></g>' +
          '<g font-size="13" font-weight="800" text-anchor="middle"><text x="60" y="63" fill="#fff">O</text><text x="130" y="63" fill="#0E1B3D">C</text><text x="200" y="63" fill="#fff">O</text></g>' +
          '<g font-size="12" font-weight="700" fill="#5A6278" text-anchor="middle"><text x="60" y="98">16</text><text x="130" y="98">12</text><text x="200" y="98">16</text></g>' +
          '<text x="130" y="20" font-size="12" font-weight="800" fill="#0E1B3D" text-anchor="middle">CO₂</text><text x="130" y="122" font-size="12" font-weight="800" fill="#C24E00" text-anchor="middle">12 + 2 × 16 = 44</text></svg>',
        box: ['$\\text{RMM} = \\dfrac{\\text{mass of one molecule}}{\\frac{1}{12} \\times \\text{mass of one C-12 atom}}$', 'Gram molecular mass = RMM in grams = molar mass (g/mol)'],
        head: ['Substance', 'Working', 'RMM'],
        rows: [['H₂O', '2 × 1 + 16', '18'], ['H₂SO₄', '2 × 1 + 32 + 4 × 16', '98'], ['CaCO₃', '40 + 12 + 3 × 16', '100'], ['Ca(OH)₂', '40 + 2 × (16 + 1)', '74'], ['CO(NH₂)₂ (urea)', '12 + 16 + 2 × (14 + 2)', '60']],
        pts: ['A number outside a bracket multiplies everything inside it.'] },
      { t: 'The mole and Avogadro number', given: 'One mole: as many particles as there are atoms in exactly 12 g of carbon-12',
        fig: '<svg viewBox="0 0 280 140" font-family="Plus Jakarta Sans, sans-serif"><text x="140" y="18" font-size="11" font-weight="700" fill="#0E3A8A" text-anchor="middle">each holds 6.023 × 10²³ particles</text>' +
          '<g filter="url(#tsg-shadow)"><rect x="24" y="58" width="44" height="44" fill="#3E4558" stroke="#0E1B3D"/><path d="M24 58L34 48H78L68 58Z" fill="#7C8496" stroke="#0E1B3D"/><path d="M68 58L78 48V92L68 102Z" fill="#232A3D" stroke="#0E1B3D"/></g>' +
          '<ellipse cx="140" cy="102" rx="28" ry="6" fill="#7DBBE8" stroke="#0E3A8A"/><rect x="112" y="72" width="56" height="30" fill="url(#tsg-water)"/><ellipse cx="140" cy="72" rx="28" ry="6" fill="#CFE8FA" stroke="#5A6278"/><rect x="112" y="40" width="56" height="62" fill="url(#tsg-glass)" opacity=".35"/><path d="M112 40V102M168 40V102" stroke="#5A6278" stroke-width="1.4"/><ellipse cx="140" cy="40" rx="28" ry="6" fill="none" stroke="#5A6278" stroke-width="1.4"/>' +
          '<ellipse cx="236" cy="102" rx="28" ry="6" fill="#F2C77A" stroke="#A97A08"/><rect x="208" y="66" width="56" height="36" fill="#F7DDA6" opacity=".85"/><ellipse cx="236" cy="66" rx="28" ry="6" fill="#FBEBCB" stroke="#A97A08"/><rect x="208" y="40" width="56" height="62" fill="url(#tsg-glass)" opacity=".35"/><path d="M208 40V102M264 40V102" stroke="#5A6278" stroke-width="1.4"/><ellipse cx="236" cy="40" rx="28" ry="6" fill="none" stroke="#5A6278" stroke-width="1.4"/>' +
          '<g font-size="11" font-weight="700" fill="#0E1B3D" text-anchor="middle"><text x="48" y="126">12 g C</text><text x="140" y="126">18 g H₂O</text><text x="236" y="126">98 g H₂SO₄</text></g></svg>',
        cap: 'One mole of any substance weighs its gram atomic or gram molecular mass.',
        box: ['Avogadro number $N_A = 6.023 \\times 10^{23}$ per mole'],
        pts: ['A dozen is 12 things; a mole is 6.023 × 10²³ things.', 'Say which particles: 1 mole of O₂ has 6.023 × 10²³ molecules but 2 × 6.023 × 10²³ atoms.', 'Mass of one carbon atom = 12 ÷ (6.023 × 10²³) = 1.992 × 10⁻²³ g.'] },
      { t: 'The mole map', wide: true, given: '$n$ = number of moles, $m$ = mass in g, $M$ = molar mass (g/mol), $N$ = number of particles, $V$ = volume of a gas at STP',
        fig: '<svg viewBox="0 0 380 160" font-family="Plus Jakarta Sans, sans-serif"><g filter="url(#tsg-shadow)"><rect x="6" y="58" width="70" height="34" rx="8" fill="url(#tsg-face)" stroke="#0E3A8A"/><rect x="140" y="56" width="80" height="38" rx="9" fill="#0E3A8A"/><rect x="300" y="58" width="74" height="34" rx="8" fill="url(#tsg-face)" stroke="#0E3A8A"/><rect x="102" y="124" width="156" height="30" rx="8" fill="url(#tsg-face)" stroke="#0E3A8A"/></g>' +
          '<g font-size="11.5" font-weight="700" fill="#0E1B3D" text-anchor="middle"><text x="41" y="79">mass (g)</text><text x="337" y="79">particles</text><text x="180" y="143">volume of gas (STP)</text></g><text x="180" y="80" font-size="13" font-weight="800" fill="#fff" text-anchor="middle">moles n</text>' +
          '<path d="M78 68H136" stroke="#FF6B0A" stroke-width="2" marker-end="url(#tsa-or)"/><path d="M138 82H80" stroke="#0E3A8A" stroke-width="2" marker-end="url(#tsa-navy)"/>' +
          '<path d="M222 68H296" stroke="#0E3A8A" stroke-width="2" marker-end="url(#tsa-navy)"/><path d="M298 82H224" stroke="#FF6B0A" stroke-width="2" marker-end="url(#tsa-or)"/>' +
          '<path d="M170 96V120" stroke="#0E3A8A" stroke-width="2" marker-end="url(#tsa-navy)"/><path d="M190 122V98" stroke="#FF6B0A" stroke-width="2" marker-end="url(#tsa-or)"/>' +
          '<g font-size="10.5" font-weight="700" text-anchor="middle"><text x="108" y="60" fill="#C24E00">÷ M</text><text x="108" y="98" fill="#0E3A8A">× M</text><text x="260" y="60" fill="#0E3A8A">× 6.023×10²³</text><text x="260" y="98" fill="#C24E00">÷ 6.023×10²³</text></g>' +
          '<text x="164" y="112" font-size="10.5" font-weight="700" fill="#0E3A8A" text-anchor="end">× 22.4 L</text><text x="196" y="112" font-size="10.5" font-weight="700" fill="#C24E00">÷ 22.4 L</text>' +
          '<text x="190" y="22" font-size="11" fill="#5A6278" text-anchor="middle">orange: into moles; navy: out of moles</text></svg>',
        cap: 'Always change to moles first: mass, particles and volume never convert straight into each other.',
        box: ['$n = \\dfrac{m}{M}$', '$N = n \\times 6.023 \\times 10^{23}$, so $n = \\dfrac{N}{6.023 \\times 10^{23}}$', '$n = \\dfrac{V \\text{ at STP}}{22.4\\ \\text{L}}$', 'Mass of one particle $= \\dfrac{M}{6.023 \\times 10^{23}}$ g'],
        pts: ['81 g of aluminium (Al = 27): n = 81 ÷ 27 = 3 mol.', '36 g of water: n = 36 ÷ 18 = 2 mol; molecules = 2 × 6.023 × 10²³ = 1.2046 × 10²⁴; atoms = 3 × that = 3.6138 × 10²⁴.'] }
    ] },
    { h: 'Part D: Gases and percentage composition', panels: [
      { t: 'Avogadro’s hypothesis', given: 'Equal volumes of all gases at the same temperature and pressure contain equal numbers of molecules',
        fig: '<svg viewBox="0 0 300 140" font-family="Plus Jakarta Sans, sans-serif"><g filter="url(#tsg-shadow)"><rect x="14" y="34" width="50" height="66" fill="url(#tsg-face)" stroke="#0E3A8A"/><path d="M14 34L22 26H72L64 34Z" fill="url(#tsg-top)" stroke="#0E3A8A"/><path d="M64 34L72 26V92L64 100Z" fill="url(#tsg-side)" stroke="#0E3A8A"/>' +
          '<rect x="88" y="34" width="50" height="66" fill="url(#tsg-face)" stroke="#0E3A8A"/><path d="M88 34L96 26H146L138 34Z" fill="url(#tsg-top)" stroke="#0E3A8A"/><path d="M138 34L146 26V92L138 100Z" fill="url(#tsg-side)" stroke="#0E3A8A"/>' +
          '<rect x="178" y="34" width="100" height="66" fill="url(#tsg-face)" stroke="#0E3A8A"/><path d="M178 34L186 26H286L278 34Z" fill="url(#tsg-top)" stroke="#0E3A8A"/><path d="M278 34L286 26V92L278 100Z" fill="url(#tsg-side)" stroke="#0E3A8A"/></g>' +
          '<g fill="url(#tsg-ball-grey)"><circle cx="24" cy="52" r="4"/><circle cx="32" cy="52" r="4"/><circle cx="46" cy="52" r="4"/><circle cx="54" cy="52" r="4"/><circle cx="24" cy="80" r="4"/><circle cx="32" cy="80" r="4"/><circle cx="46" cy="80" r="4"/><circle cx="54" cy="80" r="4"/></g>' +
          '<g fill="url(#tsg-ball-gr)"><circle cx="97" cy="52" r="5"/><circle cx="107" cy="52" r="5"/><circle cx="119" cy="52" r="5"/><circle cx="129" cy="52" r="5"/><circle cx="97" cy="80" r="5"/><circle cx="107" cy="80" r="5"/><circle cx="119" cy="80" r="5"/><circle cx="129" cy="80" r="5"/></g>' +
          '<g fill="url(#tsg-ball-grey)"><circle cx="187" cy="52" r="4"/><circle cx="211" cy="52" r="4"/><circle cx="235" cy="52" r="4"/><circle cx="259" cy="52" r="4"/><circle cx="187" cy="80" r="4"/><circle cx="211" cy="80" r="4"/><circle cx="235" cy="80" r="4"/><circle cx="259" cy="80" r="4"/></g>' +
          '<g fill="url(#tsg-ball-gr)"><circle cx="196" cy="52" r="5"/><circle cx="220" cy="52" r="5"/><circle cx="244" cy="52" r="5"/><circle cx="268" cy="52" r="5"/><circle cx="196" cy="80" r="5"/><circle cx="220" cy="80" r="5"/><circle cx="244" cy="80" r="5"/><circle cx="268" cy="80" r="5"/></g>' +
          '<text x="76" y="72" font-size="15" font-weight="800" fill="#0E1B3D" text-anchor="middle">+</text><path d="M150 66H172" stroke="#0E1B3D" stroke-width="2" marker-end="url(#tsa-navy)"/>' +
          '<g font-size="10.5" font-weight="700" fill="#0E1B3D" text-anchor="middle"><text x="39" y="116">1 vol H₂</text><text x="113" y="116">1 vol Cl₂</text><text x="228" y="116">2 vol HCl</text></g><text x="150" y="134" font-size="10.5" fill="#5A6278" text-anchor="middle">n molecules + n molecules → 2n molecules</text></svg>',
        box: ['H₂ + Cl₂ → 2HCl', '1 volume + 1 volume → 2 volumes'],
        pts: ['Each HCl needs one H atom, so one hydrogen molecule gives two atoms: hydrogen is <b>diatomic</b>, H₂.', 'Uses: atomicity of gases, molar volume, and RMM = 2 × VD.'] },
      { t: 'Molar volume at STP', given: 'STP: 273 K (0 °C) and 1 atm (760 mm of mercury)',
        fig: '<svg viewBox="0 0 300 140" font-family="Plus Jakarta Sans, sans-serif"><text x="150" y="16" font-size="11" font-weight="700" fill="#0E3A8A" text-anchor="middle">one mole of each gas at STP</text>' +
          '<g filter="url(#tsg-shadow)"><rect x="20" y="40" width="60" height="56" fill="url(#tsg-face)" stroke="#0E3A8A"/><path d="M20 40L30 30H90L80 40Z" fill="url(#tsg-top)" stroke="#0E3A8A"/><path d="M80 40L90 30V86L80 96Z" fill="url(#tsg-side)" stroke="#0E3A8A"/>' +
          '<rect x="120" y="40" width="60" height="56" fill="url(#tsg-face)" stroke="#0E3A8A"/><path d="M120 40L130 30H190L180 40Z" fill="url(#tsg-top)" stroke="#0E3A8A"/><path d="M180 40L190 30V86L180 96Z" fill="url(#tsg-side)" stroke="#0E3A8A"/>' +
          '<rect x="220" y="40" width="60" height="56" fill="url(#tsg-face)" stroke="#0E3A8A"/><path d="M220 40L230 30H290L280 40Z" fill="url(#tsg-top)" stroke="#0E3A8A"/><path d="M280 40L290 30V86L280 96Z" fill="url(#tsg-side)" stroke="#0E3A8A"/></g>' +
          '<g font-size="12.5" font-weight="800" fill="#0E3A8A" text-anchor="middle"><text x="50" y="73">22.4 L</text><text x="150" y="73">22.4 L</text><text x="250" y="73">22.4 L</text></g>' +
          '<g font-size="11" font-weight="700" fill="#C24E00" text-anchor="middle"><text x="50" y="116">2 g H₂</text><text x="150" y="116">32 g O₂</text><text x="250" y="116">44 g CO₂</text></g><text x="150" y="134" font-size="10.5" fill="#5A6278" text-anchor="middle">same volume, same number of molecules</text></svg>',
        box: ['1 mole of any gas = 22.4 L = 22400 cm³ at STP', '$n = \\dfrac{V}{22.4\\ \\text{L}}$'],
        pts: ['4.4 g CO₂: n = 4.4 ÷ 44 = 0.1 mol; V = 0.1 × 22.4 = 2.24 L.', '22.4 L is only for gases at STP: 1 mole of liquid water is just 18 mL.', 'Use 22400 when the volume is in cm³.'] },
      { t: 'Vapour density', given: 'VD = mass of a volume of a gas ÷ mass of the same volume of hydrogen',
        fig: '<svg viewBox="0 0 260 140" font-family="Plus Jakarta Sans, sans-serif"><g filter="url(#tsg-shadow)"><rect x="30" y="34" width="70" height="66" fill="url(#tsg-face)" stroke="#0E3A8A"/><path d="M30 34L40 24H110L100 34Z" fill="url(#tsg-top)" stroke="#0E3A8A"/><path d="M100 34L110 24V90L100 100Z" fill="url(#tsg-side)" stroke="#0E3A8A"/>' +
          '<rect x="150" y="34" width="70" height="66" fill="url(#tsg-face)" stroke="#0E3A8A"/><path d="M150 34L160 24H230L220 34Z" fill="url(#tsg-top)" stroke="#0E3A8A"/><path d="M220 34L230 24V90L220 100Z" fill="url(#tsg-side)" stroke="#0E3A8A"/></g>' +
          '<g fill="url(#tsg-ball-or)"><circle cx="48" cy="52" r="7"/><circle cx="82" cy="52" r="7"/><circle cx="48" cy="82" r="7"/><circle cx="82" cy="82" r="7"/></g><g fill="url(#tsg-ball-grey)"><circle cx="168" cy="52" r="4"/><circle cx="202" cy="52" r="4"/><circle cx="168" cy="82" r="4"/><circle cx="202" cy="82" r="4"/></g>' +
          '<g font-size="11" font-weight="700" fill="#0E1B3D" text-anchor="middle"><text x="65" y="118">gas</text><text x="185" y="118">hydrogen</text></g><text x="130" y="135" font-size="10.5" fill="#5A6278" text-anchor="middle">same volume, same n molecules</text>' +
          '<text x="130" y="72" font-size="15" font-weight="800" fill="#C24E00" text-anchor="middle">÷</text></svg>',
        box: ['$\\text{VD} = \\dfrac{\\text{mass of 1 molecule of gas}}{\\text{mass of 1 molecule of hydrogen}}$', '$\\text{RMM} = 2 \\times \\text{VD}$'],
        pts: ['Why 2: the relative molecular mass of hydrogen is 2.', 'VD = 32 gives RMM = 64; 128 g of it is 2 mol and fills 44.8 L at STP.'] },
      { t: 'Percentage composition', given: 'What share of a compound’s mass comes from each element',
        fig: '<svg viewBox="0 0 290 150" font-family="Plus Jakarta Sans, sans-serif"><g filter="url(#tsg-shadow)"><path d="M78 74L78 22A52 52 0 0 1 88.8 124.9Z" fill="#0E3A8A" stroke="#fff" stroke-width="1.5"/><path d="M78 74L88.8 124.9A52 52 0 0 1 26.3 79.4Z" fill="#C23A3A" stroke="#fff" stroke-width="1.5"/>' +
          '<path d="M78 74L26.3 79.4A52 52 0 0 1 56.9 26.5Z" fill="#5A6278" stroke="#fff" stroke-width="1.5"/><path d="M78 74L56.9 26.5A52 52 0 0 1 78 22Z" fill="#E89A1C" stroke="#fff" stroke-width="1.5"/></g>' +
          '<circle cx="78" cy="74" r="52" fill="url(#tsg-glass)" opacity=".25"/><g font-size="11" font-weight="800" fill="#fff" text-anchor="middle"><text x="110" y="75">N</text><text x="59" y="104">O</text><text x="50" y="62">C</text></g>' +
          '<text x="144" y="20" font-size="11" font-weight="700" fill="#0E1B3D">urea CO(NH₂)₂, M = 60</text>' +
          '<rect x="146" y="38" width="10" height="10" fill="#0E3A8A"/><rect x="146" y="60" width="10" height="10" fill="#C23A3A"/><rect x="146" y="82" width="10" height="10" fill="#5A6278"/><rect x="146" y="104" width="10" height="10" fill="#E89A1C"/>' +
          '<g font-size="11" fill="#0E1B3D"><text x="162" y="47">N 28 ÷ 60: 46.67%</text><text x="162" y="69">O 16 ÷ 60: 26.67%</text><text x="162" y="91">C 12 ÷ 60: 20%</text><text x="162" y="113">H 4 ÷ 60: 6.67%</text></g></svg>',
        box: ['% of an element $= \\dfrac{\\text{atomic mass} \\times \\text{number of its atoms}}{\\text{molar mass of the compound}} \\times 100$'],
        pts: ['Water, H₂O (18): H = 2 ÷ 18 × 100 = 11.11%, O = 88.89%.', 'CaCO₃ (100): Ca = 40%.', 'Check: the percentages add up to about 100.'] }
    ] }
  ],
  tricks: [
    'isoto<b>P</b>es: same Protons; isoto<b>N</b>es: same Neutrons; isob<b>A</b>rs: same A.',
    'Always go through moles: divide by M, by 6.023 × 10²³ or by 22.4 L to get there; multiply to come back.',
    '22.4 at 273: twenty-two point four litres at 273 kelvin and 1 atm.',
    'Double the density: RMM = 2 × VD.',
    'Know by heart: H₂O 18, CO₂ 44, H₂SO₄ 98, CaCO₃ 100, urea 60.'
  ],
  tips: [
    'Write the molar mass working (count, multiply, add) before every mole sum: it carries marks.',
    'RAM and RMM have no unit; gram atomic and gram molecular mass are in grams.',
    'Give big answers in standard form, for example 1.2046 × 10²⁴.',
    'In percentage sums, check that the percentages add up to 100.',
    'For Part III and Part IV, learn four points of the modern atomic theory and the derivation of RMM = 2 × VD.'
  ],
  mist: [
    'Saying isotopes have the same mass number; they have the same atomic number.',
    'Taking the simple average of isotope masses instead of the weighted one.',
    'Multiplying the mass by the molar mass instead of dividing.',
    'Forgetting the bracket in Ca(OH)₂ or CO(NH₂)₂.',
    'Using 22.4 L for a liquid or a solid, or at a temperature other than STP.',
    'Giving molecules when the question asks for atoms.'
  ]
};
