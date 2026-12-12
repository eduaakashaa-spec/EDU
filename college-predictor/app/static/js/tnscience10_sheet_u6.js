/* Science Studio (TN Class 10), Unit 6: Nuclear Physics. Quick-reference sheet data for tnscience10_sheet.js. */
window.TS10S = {
  id: 'u6',
  sub: 'Natural and artificial radioactivity, alpha, beta and gamma rays and decays, the units, mass and energy, fission, fusion, the nuclear reactor, and the uses and dangers of radiation.',
  parts: [
    { h: 'Part A: Radioactivity and the three rays', panels: [
      { t: 'Natural radioactivity', given: '$Z$ = atomic number (protons), $A$ = mass number (protons + neutrons), written as ₉₂U²³⁸',
        fig: '<svg viewBox="0 0 260 150" font-family="Plus Jakarta Sans, sans-serif"><g filter="url(#tsg-shadow)"><circle cx="78" cy="78" r="8" fill="url(#tsg-ball-red)"/><circle cx="93" cy="78" r="8" fill="url(#tsg-ball-grey)"/><circle cx="85.5" cy="91" r="8" fill="url(#tsg-ball-red)"/><circle cx="70.5" cy="91" r="8" fill="url(#tsg-ball-grey)"/><circle cx="63" cy="78" r="8" fill="url(#tsg-ball-red)"/><circle cx="70.5" cy="65" r="8" fill="url(#tsg-ball-grey)"/><circle cx="85.5" cy="65" r="8" fill="url(#tsg-ball-red)"/>' +
          '<circle cx="100.5" cy="91" r="8" fill="url(#tsg-ball-grey)"/><circle cx="78" cy="104" r="8" fill="url(#tsg-ball-red)"/><circle cx="55.5" cy="91" r="8" fill="url(#tsg-ball-grey)"/><circle cx="55.5" cy="65" r="8" fill="url(#tsg-ball-red)"/><circle cx="78" cy="52" r="8" fill="url(#tsg-ball-grey)"/><circle cx="100.5" cy="65" r="8" fill="url(#tsg-ball-red)"/></g>' +
          '<path d="M112 56L190 26" stroke="#C23A3A" stroke-width="2.2" marker-end="url(#tsa-red)"/><path d="M116 78H192" stroke="#0E3A8A" stroke-width="2.2" marker-end="url(#tsa-navy)"/>' +
          '<path d="M110 102q5 -7 10 0t10 0t10 0t10 0t10 0t10 0t10 0t10 0l6 0" fill="none" stroke="#FF6B0A" stroke-width="2.2" marker-end="url(#tsa-or)"/>' +
          '<g font-size="13" font-weight="800"><text x="198" y="28" fill="#C23A3A">α</text><text x="202" y="83" fill="#0E3A8A">β</text><text x="204" y="107" fill="#C24E00">γ</text></g>' +
          '<g font-size="10.5" fill="#5A6278"><text x="212" y="28">₂He⁴</text><text x="214" y="83">₋₁e⁰</text><text x="216" y="107">wave</text></g>' +
          '<text x="78" y="134" font-size="11" font-weight="700" fill="#0E1B3D" text-anchor="middle">unstable heavy nucleus</text><g font-size="10" fill="#5A6278"><text x="12" y="16">red: proton</text><text x="12" y="29">grey: neutron</text></g></svg>',
        box: ['Spontaneous emission of α, β and γ rays by unstable heavy nuclei', 'Number of neutrons = A − Z'],
        pts: ['Found by <b>Henri Becquerel</b> (1896) in uranium salts.', 'Pierre and Marie Curie found polonium and radium.', 'Heat, cold, pressure or chemical change cannot speed it up or slow it down: it happens inside the nucleus.'] },
      { t: 'Artificial (induced) radioactivity', given: 'A light, stable element made radioactive by hitting it with α particles, protons or neutrons',
        fig: '<svg viewBox="0 0 280 130" font-family="Plus Jakarta Sans, sans-serif"><g filter="url(#tsg-shadow)"><circle cx="22" cy="54" r="6" fill="url(#tsg-ball-red)"/><circle cx="34" cy="54" r="6" fill="url(#tsg-ball-grey)"/><circle cx="22" cy="66" r="6" fill="url(#tsg-ball-grey)"/><circle cx="34" cy="66" r="6" fill="url(#tsg-ball-red)"/></g>' +
          '<path d="M44 60H72" stroke="#C23A3A" stroke-width="2.2" marker-end="url(#tsa-red)"/><circle cx="100" cy="60" r="20" fill="url(#tsg-ball-grey)" filter="url(#tsg-shadow)"/><path d="M128 60H152" stroke="#0E1B3D" stroke-width="2.2" marker-end="url(#tsa-navy)"/>' +
          '<circle cx="186" cy="60" r="22" fill="url(#tsg-ball-or)" filter="url(#tsg-shadow)"/><path d="M208 52L238 36" stroke="#0E3A8A" stroke-width="1.8" marker-end="url(#tsa-navy)"/><circle cx="248" cy="31" r="7" fill="url(#tsg-ball-grey)"/>' +
          '<g font-size="11" font-weight="700" fill="#0E1B3D" text-anchor="middle"><text x="28" y="90">₂He⁴</text><text x="100" y="96">₅B¹⁰</text><text x="186" y="98">₇N¹³</text><text x="252" y="58">₀n¹</text></g>' +
          '<text x="28" y="40" font-size="10.5" fill="#C23A3A" text-anchor="middle">α</text><text x="186" y="112" font-size="10.5" fill="#C24E00" text-anchor="middle">radioactive</text></svg>',
        box: ['₅B¹⁰ + ₂He⁴ → ₇N¹³ + ₀n¹', '₇N¹³ → ₆C¹³ + ₊₁e⁰ (a positron)'],
        pts: ['Found by <b>Irène Curie and Frédéric Joliot</b> (1934).', 'Radioisotopes for medicine and industry are made this way in reactors and accelerators.', 'Check: A and Z add up the same on both sides.'] },
      { t: 'α, β and γ in an electric field',
        fig: '<svg viewBox="0 0 280 160" font-family="Plus Jakarta Sans, sans-serif"><g filter="url(#tsg-shadow)"><rect x="14" y="58" width="40" height="44" fill="url(#tsg-metal)" stroke="#5A6278"/><path d="M14 58L22 50H62L54 58Z" fill="#E6E9EF" stroke="#5A6278"/><path d="M54 58L62 50V94L54 102Z" fill="#9AA3B5" stroke="#5A6278"/></g>' +
          '<rect x="30" y="77" width="24" height="6" fill="#0E1B3D"/><circle cx="32" cy="80" r="4" fill="url(#tsg-ball-or)"/>' +
          '<rect x="90" y="20" width="160" height="8" fill="url(#tsg-metal)" stroke="#5A6278"/><rect x="90" y="132" width="160" height="8" fill="url(#tsg-metal)" stroke="#5A6278"/>' +
          '<text x="80" y="30" font-size="16" font-weight="800" fill="#0E3A8A" text-anchor="middle">−</text><text x="80" y="142" font-size="16" font-weight="800" fill="#C23A3A" text-anchor="middle">+</text>' +
          '<path d="M54 80Q150 80 244 52" fill="none" stroke="#C23A3A" stroke-width="2.2" marker-end="url(#tsa-red)"/><path d="M54 80Q110 80 156 122" fill="none" stroke="#0E3A8A" stroke-width="2.2" marker-end="url(#tsa-navy)"/><path d="M54 80H250" stroke="#FF6B0A" stroke-width="2.2" marker-end="url(#tsa-or)"/>' +
          '<g font-size="13" font-weight="800"><text x="252" y="54" fill="#C23A3A">α</text><text x="166" y="122" fill="#0E3A8A">β</text><text x="258" y="85" fill="#C24E00">γ</text></g><text x="34" y="122" font-size="10.5" fill="#5A6278" text-anchor="middle">lead block</text></svg>',
        cap: 'α bends a little to the − plate, β bends more to the + plate, γ goes straight.',
        pts: ['α and β bend in <b>opposite</b> directions: they carry opposite charges.', 'β bends more: a β particle is thousands of times lighter.', 'γ carries no charge, so it is not deflected.', 'All three affect a photographic plate and make zinc sulphide glow.'] },
      { t: 'Alpha, beta and gamma compared', wide: true,
        fig: '<svg viewBox="0 0 320 130" font-family="Plus Jakarta Sans, sans-serif"><g filter="url(#tsg-shadow)"><rect x="104" y="20" width="4" height="88" fill="url(#tsg-paper)" stroke="#5A6278"/><path d="M108 20L114 14V102L108 108Z" fill="#E8DFC8" stroke="#5A6278"/>' +
          '<rect x="174" y="20" width="8" height="88" fill="url(#tsg-metal)" stroke="#5A6278"/><path d="M182 20L188 14V102L182 108Z" fill="#C9CFDA" stroke="#5A6278"/>' +
          '<rect x="244" y="20" width="22" height="88" fill="#7C8496" stroke="#3E4558"/><path d="M266 20L272 14V102L266 108Z" fill="#5A6278" stroke="#3E4558"/><path d="M244 20L250 14H272L266 20Z" fill="#9AA3B5" stroke="#3E4558"/></g>' +
          '<path d="M34 38H100" stroke="#C23A3A" stroke-width="2.4" marker-end="url(#tsa-red)"/><path d="M34 64H170" stroke="#0E3A8A" stroke-width="2.4" marker-end="url(#tsa-navy)"/>' +
          '<path d="M34 90q5 -7 10 0t10 0t10 0t10 0t10 0t10 0t10 0t10 0t10 0t10 0t10 0t10 0t10 0t10 0t10 0t10 0t10 0t10 0t10 0t10 0l6 0" fill="none" stroke="#FF6B0A" stroke-width="2.2" marker-end="url(#tsa-or)"/>' +
          '<g font-size="13" font-weight="800"><text x="14" y="43" fill="#C23A3A">α</text><text x="14" y="69" fill="#0E3A8A">β</text><text x="14" y="95" fill="#C24E00">γ</text></g>' +
          '<g font-size="10.5" fill="#5A6278" text-anchor="middle"><text x="108" y="124">paper</text><text x="180" y="124">aluminium</text><text x="256" y="124">thick lead</text></g></svg>',
        cap: 'Penetrating power: α stops at paper, β at a few mm of aluminium, γ needs thick lead or concrete.',
        head: ['Property', 'Alpha (α)', 'Beta (β)', 'Gamma (γ)'],
        rows: [['Nature', 'helium nucleus ₂He⁴', 'fast electron ₋₁e⁰', 'electromagnetic wave'], ['Charge', '+2e', '−e', 'none'], ['Mass', 'about 4 × a proton', 'very small', 'none'], ['Ionising power', 'greatest', 'less', 'least'], ['Penetrating power', 'least', 'more', 'greatest'], ['In a field', 'bends a little', 'bends more, other way', 'not deflected']],
        pts: ['More ionising means less penetrating.', 'γ rays travel at the speed of light.'] }
    ] },
    { h: 'Part B: Decay, units and energy', panels: [
      { t: 'Alpha decay', given: 'The nucleus loses a helium nucleus',
        fig: '<svg viewBox="0 0 280 130" font-family="Plus Jakarta Sans, sans-serif"><circle cx="50" cy="60" r="26" fill="url(#tsg-ball-or)" filter="url(#tsg-shadow)"/><path d="M84 60H124" stroke="#0E1B3D" stroke-width="2.2" marker-end="url(#tsa-navy)"/>' +
          '<circle cx="158" cy="60" r="24" fill="url(#tsg-ball)" filter="url(#tsg-shadow)"/><text x="204" y="66" font-size="16" font-weight="800" fill="#0E1B3D" text-anchor="middle">+</text>' +
          '<g filter="url(#tsg-shadow)"><circle cx="236" cy="54" r="7" fill="url(#tsg-ball-red)"/><circle cx="249" cy="54" r="7" fill="url(#tsg-ball-grey)"/><circle cx="236" cy="67" r="7" fill="url(#tsg-ball-grey)"/><circle cx="249" cy="67" r="7" fill="url(#tsg-ball-red)"/></g>' +
          '<g font-size="11.5" font-weight="700" fill="#0E1B3D" text-anchor="middle"><text x="50" y="104">₉₂U²³⁸</text><text x="158" y="104">₉₀Th²³⁴</text><text x="242" y="100">₂He⁴ (α)</text></g>' +
          '<text x="140" y="124" font-size="11.5" font-weight="800" fill="#C24E00" text-anchor="middle">A falls by 4, Z falls by 2</text></svg>',
        box: ['${}_{Z}^{A}\\mathrm{X} \\rightarrow {}_{Z-2}^{A-4}\\mathrm{Y} + {}_{2}^{4}\\mathrm{He}$', '₉₂U²³⁸ → ₉₀Th²³⁴ + ₂He⁴'],
        pts: ['The new element is <b>two places before</b> it in the periodic table.', 'Displacement law: Soddy and Fajans.'] },
      { t: 'Beta decay and gamma emission', given: 'Inside the nucleus a neutron changes into a proton and an electron; the electron is thrown out',
        fig: '<svg viewBox="0 0 280 130" font-family="Plus Jakarta Sans, sans-serif"><circle cx="50" cy="56" r="25" fill="url(#tsg-ball-or)" filter="url(#tsg-shadow)"/><path d="M84 56H124" stroke="#0E1B3D" stroke-width="2.2" marker-end="url(#tsa-navy)"/>' +
          '<circle cx="158" cy="56" r="25" fill="url(#tsg-ball-gr)" filter="url(#tsg-shadow)"/><text x="204" y="62" font-size="16" font-weight="800" fill="#0E1B3D" text-anchor="middle">+</text><circle cx="240" cy="56" r="8" fill="url(#tsg-ball)" filter="url(#tsg-shadow)"/>' +
          '<g font-size="11.5" font-weight="700" fill="#0E1B3D" text-anchor="middle"><text x="50" y="98">₉₀Th²³⁴</text><text x="158" y="98">₉₁Pa²³⁴</text><text x="240" y="84">₋₁e⁰ (β)</text></g>' +
          '<text x="140" y="122" font-size="11.5" font-weight="800" fill="#C24E00" text-anchor="middle">A stays the same, Z rises by 1</text></svg>',
        box: ['${}_{Z}^{A}\\mathrm{X} \\rightarrow {}_{Z+1}^{A}\\mathrm{Y} + {}_{-1}^{0}\\mathrm{e}$', '₉₀Th²³⁴ → ₉₁Pa²³⁴ + ₋₁e⁰', 'γ emission: A and Z do not change'],
        pts: ['The new element is <b>one place after</b> it.', 'In γ emission an excited nucleus only gives out its extra energy.'] },
      { t: 'Counting α and β in a series', given: 'Only α decay changes A',
        fig: '<svg viewBox="0 0 260 160" font-family="Plus Jakarta Sans, sans-serif"><path d="M30 146V12" stroke="#0E1B3D" stroke-width="1.8" marker-end="url(#tsa-navy)"/><path d="M28 142H246" stroke="#0E1B3D" stroke-width="1.8" marker-end="url(#tsa-navy)"/>' +
          '<text x="38" y="18" font-size="11.5" font-weight="700" fill="#0E1B3D">A</text><text x="244" y="132" font-size="11.5" font-weight="700" fill="#0E1B3D" text-anchor="end">Z</text>' +
          '<path d="M166 40L120 93" stroke="#C23A3A" stroke-width="2.4" marker-end="url(#tsa-red)"/><path d="M116 106H138" stroke="#0E3A8A" stroke-width="2.4" marker-end="url(#tsa-navy)"/>' +
          '<circle cx="170" cy="36" r="7" fill="url(#tsg-ball-or)"/><circle cx="110" cy="106" r="7" fill="url(#tsg-ball)"/><circle cx="148" cy="106" r="7" fill="url(#tsg-ball-gr)"/>' +
          '<g font-size="11" font-weight="700" fill="#0E1B3D"><text x="182" y="40">U-238</text><text x="98" y="110" text-anchor="end">Th-234</text><text x="162" y="110">Pa-234</text></g>' +
          '<text x="126" y="62" font-size="11" font-weight="700" fill="#C23A3A" text-anchor="end">α: A − 4, Z − 2</text><text x="128" y="128" font-size="11" font-weight="700" fill="#0E3A8A" text-anchor="middle">β: Z + 1</text></svg>',
        cap: 'On an A against Z chart, α moves down and to the left; β moves one step right.',
        box: ['Number of α $= \\dfrac{A_1 - A_2}{4}$', 'Number of β = Z of product − (Z of parent − 2 × number of α)'],
        pts: ['₉₂U²³⁸ to ₈₂Pb²⁰⁶: α = (238 − 206) ÷ 4 = 8; Z after them = 92 − 16 = 76; β = 82 − 76 = 6.', 'One α and two β give back the same Z: an isotope of the parent.'] },
      { t: 'Units of radioactivity', given: 'Activity = number of nuclei that break up each second',
        head: ['Unit', 'Disintegrations per second'],
        rows: [['1 curie (Ci)', '3.7 × 10¹⁰ (activity of 1 g of radium)'], ['1 rutherford (Rd)', '10⁶'], ['1 becquerel (Bq), SI unit', '1']],
        box: ['1 Ci = 3.7 × 10¹⁰ Bq = 3.7 × 10⁴ Rd'],
        pts: ['<b>Roentgen (R)</b>: unit of exposure to radiation, the radiation that makes 2.58 × 10⁻⁴ C of charge in 1 kg of air.', 'Activity is in Ci, Rd or Bq; exposure is in roentgen.'] },
      { t: 'Mass and energy', given: '$E$ = energy, $m$ = mass changed into energy, $c$ = speed of light = 3 × 10⁸ m/s',
        fig: '<svg viewBox="0 0 260 150" font-family="Plus Jakarta Sans, sans-serif"><path d="M130 50L112 132H148Z" fill="url(#tsg-metal)" stroke="#5A6278" filter="url(#tsg-shadow)"/><rect x="96" y="132" width="68" height="8" rx="2" fill="#9AA3B5" stroke="#5A6278"/>' +
          '<path d="M40 64L220 36" stroke="#0E1B3D" stroke-width="4" stroke-linecap="round"/><circle cx="130" cy="50" r="4" fill="#0E1B3D"/>' +
          '<path d="M40 64L22 100M40 64L58 100M220 36L202 72M220 36L238 72" stroke="#5A6278" stroke-width="1.2"/><path d="M18 100H62Q40 116 18 100Z" fill="url(#tsg-metal)" stroke="#5A6278"/><path d="M198 72H242Q220 88 198 72Z" fill="url(#tsg-metal)" stroke="#5A6278"/>' +
          '<circle cx="32" cy="92" r="8" fill="url(#tsg-ball-or)"/><circle cx="48" cy="92" r="8" fill="url(#tsg-ball-or)"/><circle cx="212" cy="64" r="7" fill="url(#tsg-ball)"/><circle cx="228" cy="64" r="7" fill="url(#tsg-ball)"/>' +
          '<g font-size="10.5" fill="#0E1B3D" text-anchor="middle"><text x="40" y="128">reactants</text><text x="220" y="100">products</text></g>' +
          '<text x="130" y="18" font-size="11.5" font-weight="800" fill="#C24E00" text-anchor="middle">lost mass (mass defect) → energy</text><text x="200" y="120" font-size="11" font-weight="700" fill="#0E3A8A" text-anchor="middle">a little lighter</text></svg>',
        box: ['$E = mc^2$', '1 eV = 1.602 × 10⁻¹⁹ J; 1 MeV = 1.602 × 10⁻¹³ J', '1 amu of mass ≡ 931 MeV'],
        pts: ['In a nuclear reaction the products weigh a little less than the reactants.', 'This mass defect appears as energy (Einstein).'] }
    ] },
    { h: 'Part C: Fission and fusion', panels: [
      { t: 'Nuclear fission', given: 'A heavy nucleus splits into two lighter nuclei of nearly equal mass, giving out neutrons and energy',
        fig: '<svg viewBox="0 0 300 150" font-family="Plus Jakarta Sans, sans-serif"><circle cx="16" cy="75" r="6" fill="url(#tsg-ball-grey)"/><path d="M24 75H52" stroke="#0E1B3D" stroke-width="2" marker-end="url(#tsa-navy)"/>' +
          '<circle cx="82" cy="75" r="22" fill="url(#tsg-ball-or)" filter="url(#tsg-shadow)"/><path d="M128 63L134 71L144 66L138 75L146 84L135 80L130 90L126 80L116 84L122 75L114 66L124 70Z" fill="#FF6B0A"/>' +
          '<path d="M140 64L172 44" stroke="#0E1B3D" stroke-width="1.8" marker-end="url(#tsa-navy)"/><path d="M140 86L172 106" stroke="#0E1B3D" stroke-width="1.8" marker-end="url(#tsa-navy)"/>' +
          '<circle cx="188" cy="36" r="16" fill="url(#tsg-ball-gr)" filter="url(#tsg-shadow)"/><circle cx="188" cy="114" r="14" fill="url(#tsg-ball)" filter="url(#tsg-shadow)"/>' +
          '<path d="M148 72L240 54" stroke="#5A6278" stroke-width="1.4" marker-end="url(#tsa-navy)"/><path d="M150 75H246" stroke="#5A6278" stroke-width="1.4" marker-end="url(#tsa-navy)"/><path d="M148 78L240 96" stroke="#5A6278" stroke-width="1.4" marker-end="url(#tsa-navy)"/>' +
          '<circle cx="252" cy="52" r="5.5" fill="url(#tsg-ball-grey)"/><circle cx="258" cy="75" r="5.5" fill="url(#tsg-ball-grey)"/><circle cx="252" cy="98" r="5.5" fill="url(#tsg-ball-grey)"/>' +
          '<g font-size="11" font-weight="700" fill="#0E1B3D"><text x="82" y="114" text-anchor="middle">U-235</text><text x="208" y="40">Ba-141</text><text x="206" y="118">Kr-92</text></g>' +
          '<g font-size="10.5" fill="#5A6278" text-anchor="middle"><text x="20" y="98">slow</text><text x="20" y="111">neutron</text><text x="262" y="144">3 neutrons</text></g><text x="130" y="108" font-size="11" font-weight="700" fill="#C24E00" text-anchor="middle">energy</text></svg>',
        box: ['₉₂U²³⁵ + ₀n¹ → ₅₆Ba¹⁴¹ + ₃₆Kr⁹² + 3 ₀n¹ + energy', 'About 200 MeV per fission'],
        pts: ['Found by Otto Hahn and Fritz Strassmann (1939).', 'A <b>slow</b> neutron splits U-235.', 'Check: 235 + 1 = 141 + 92 + 3 and 92 = 56 + 36.'] },
      { t: 'Chain reaction and critical mass',
        fig: '<svg viewBox="0 0 290 160" font-family="Plus Jakarta Sans, sans-serif"><g stroke="#0E3A8A" stroke-width="1.4"><path d="M62 78L118 32" marker-end="url(#tsa-navy)"/><path d="M62 80H116" marker-end="url(#tsa-navy)"/><path d="M62 82L118 128" marker-end="url(#tsa-navy)"/>' +
          '<path d="M142 28L222 12" marker-end="url(#tsa-navy)"/><path d="M142 30H222" marker-end="url(#tsa-navy)"/><path d="M142 32L222 48" marker-end="url(#tsa-navy)"/>' +
          '<path d="M142 78L222 62" marker-end="url(#tsa-navy)"/><path d="M142 80H222" marker-end="url(#tsa-navy)"/><path d="M142 82L222 98" marker-end="url(#tsa-navy)"/>' +
          '<path d="M142 128L222 112" marker-end="url(#tsa-navy)"/><path d="M142 130H222" marker-end="url(#tsa-navy)"/><path d="M142 132L222 148" marker-end="url(#tsa-navy)"/></g>' +
          '<circle cx="14" cy="80" r="5" fill="url(#tsg-ball-grey)"/><path d="M20 80H36" stroke="#0E3A8A" stroke-width="1.4" marker-end="url(#tsa-navy)"/>' +
          '<circle cx="50" cy="80" r="12" fill="url(#tsg-ball-or)" filter="url(#tsg-shadow)"/><g fill="url(#tsg-ball-or)"><circle cx="130" cy="30" r="10"/><circle cx="130" cy="80" r="10"/><circle cx="130" cy="130" r="10"/></g>' +
          '<g fill="url(#tsg-ball-or)"><circle cx="232" cy="12" r="6.5"/><circle cx="232" cy="30" r="6.5"/><circle cx="232" cy="48" r="6.5"/><circle cx="232" cy="62" r="6.5"/><circle cx="232" cy="80" r="6.5"/><circle cx="232" cy="98" r="6.5"/><circle cx="232" cy="112" r="6.5"/><circle cx="232" cy="130" r="6.5"/><circle cx="232" cy="148" r="6.5"/></g>' +
          '<g font-size="11.5" font-weight="800" fill="#C24E00" text-anchor="middle"><text x="50" y="108">1</text><text x="150" y="152">3</text><text x="264" y="84">9</text></g><text x="264" y="98" font-size="10" fill="#5A6278" text-anchor="middle">fissions</text></svg>',
        cap: 'Each fission frees about three neutrons, and each can split another U-235 nucleus.',
        box: ['Chain reaction: neutrons from one fission cause more fissions', 'Critical mass: the least mass that keeps the chain going'],
        pts: ['Below critical mass too many neutrons escape and the chain dies out.', '<b>Uncontrolled</b> chain: atom bomb. <b>Controlled</b> chain: nuclear reactor.'] },
      { t: 'Nuclear fusion', given: 'Two light nuclei join to form a heavier nucleus, with release of energy',
        fig: '<svg viewBox="0 0 300 140" font-family="Plus Jakarta Sans, sans-serif"><g filter="url(#tsg-shadow)"><circle cx="34" cy="40" r="7" fill="url(#tsg-ball-red)"/><circle cx="47" cy="40" r="7" fill="url(#tsg-ball-grey)"/>' +
          '<circle cx="34" cy="100" r="7" fill="url(#tsg-ball-red)"/><circle cx="47" cy="96" r="7" fill="url(#tsg-ball-grey)"/><circle cx="44" cy="109" r="7" fill="url(#tsg-ball-grey)"/></g>' +
          '<path d="M58 46L98 66" stroke="#0E1B3D" stroke-width="1.8" marker-end="url(#tsa-navy)"/><path d="M58 98L98 82" stroke="#0E1B3D" stroke-width="1.8" marker-end="url(#tsa-navy)"/>' +
          '<path d="M118 61L124 70L135 66L129 75L137 84L125 80L120 91L115 80L103 84L111 75L104 66L114 70Z" fill="#FF6B0A"/><path d="M140 75H168" stroke="#0E1B3D" stroke-width="1.8" marker-end="url(#tsa-navy)"/>' +
          '<g filter="url(#tsg-shadow)"><circle cx="186" cy="68" r="8" fill="url(#tsg-ball-red)"/><circle cx="200" cy="68" r="8" fill="url(#tsg-ball-grey)"/><circle cx="186" cy="82" r="8" fill="url(#tsg-ball-grey)"/><circle cx="200" cy="82" r="8" fill="url(#tsg-ball-red)"/></g>' +
          '<text x="230" y="81" font-size="15" font-weight="800" fill="#0E1B3D" text-anchor="middle">+</text><circle cx="262" cy="75" r="7" fill="url(#tsg-ball-grey)" filter="url(#tsg-shadow)"/>' +
          '<g font-size="11" font-weight="700" fill="#0E1B3D" text-anchor="middle"><text x="40" y="24">₁H²</text><text x="40" y="132">₁H³</text><text x="193" y="110">₂He⁴</text><text x="262" y="100">₀n¹</text></g>' +
          '<text x="120" y="112" font-size="10.5" fill="#C24E00" text-anchor="middle">about 10⁷ K</text><text x="228" y="132" font-size="11" font-weight="700" fill="#C24E00" text-anchor="middle">+ 17.6 MeV</text></svg>',
        box: ['₁H² + ₁H³ → ₂He⁴ + ₀n¹ + 17.6 MeV', '₁H² + ₁H² → ₂He⁴ + energy'],
        pts: ['Needs about 10⁷ K to beat the repulsion of the nuclei: a <b>thermonuclear</b> reaction.', 'The sun and stars shine by fusing hydrogen into helium.', 'Hydrogen bomb: uncontrolled fusion, started by a fission bomb.'] },
      { t: 'Fission and fusion compared',
        head: ['Nuclear fission', 'Nuclear fusion'],
        rows: [['heavy nucleus splits into two', 'light nuclei join into one'], ['started by a slow neutron', 'needs about 10⁷ K'], ['about 200 MeV per fission', 'more energy per kilogram of fuel'], ['fragments are radioactive', 'product helium is not radioactive'], ['atom bomb, nuclear reactor', 'sun and stars, hydrogen bomb']],
        pts: ['Both release energy because the products weigh less than the reactants.', 'Controlled fusion for electricity is still being researched.'] }
    ] },
    { h: 'Part D: Reactor, uses and safety', panels: [
      { t: 'Nuclear reactor', wide: true, given: 'A device in which a fission chain reaction is carried out in a controlled way (first built by Enrico Fermi, 1942)',
        fig: '<svg viewBox="0 0 340 170" font-family="Plus Jakarta Sans, sans-serif"><g filter="url(#tsg-shadow)"><rect x="76" y="20" width="120" height="144" fill="#D8D2C2" stroke="#5A6278"/></g><rect x="92" y="40" width="94" height="108" fill="url(#tsg-water)" stroke="#0E3A8A"/>' +
          '<g fill="url(#tsg-copper)" stroke="#8A4A1C"><rect x="104" y="64" width="10" height="76"/><rect x="136" y="64" width="10" height="76"/><rect x="168" y="64" width="10" height="76"/></g>' +
          '<g fill="url(#tsg-metal)" stroke="#3E4558"><rect x="122" y="26" width="7" height="80"/><rect x="154" y="26" width="7" height="80"/></g>' +
          '<path d="M186 56H236M236 128H186" stroke="#C23A3A" stroke-width="4"/><path d="M192 56H228" stroke="#FF6B0A" stroke-width="1.6" marker-end="url(#tsa-or)"/>' +
          '<rect x="236" y="48" width="34" height="92" rx="4" fill="url(#tsg-face)" stroke="#0E3A8A" filter="url(#tsg-shadow)"/><path d="M245 60c16 4 16 8 0 12s16 8 0 12s16 8 0 12s16 8 0 12" fill="none" stroke="#C23A3A" stroke-width="2.2"/>' +
          '<path d="M253 48V27H280" fill="none" stroke="#9AA3B5" stroke-width="4"/><rect x="280" y="14" width="26" height="26" rx="3" fill="url(#tsg-metal)" stroke="#5A6278"/><circle cx="324" cy="27" r="10" fill="url(#tsg-copper)" stroke="#8A4A1C"/><path d="M306 27H314" stroke="#0E1B3D" stroke-width="2"/>' +
          '<g stroke="#5A6278" stroke-width="1"><path d="M72 34H122"/><path d="M72 80H104"/><path d="M72 120H96"/><path d="M72 156H80"/></g>' +
          '<g font-size="10.5" fill="#0E1B3D" text-anchor="end"><text x="70" y="38">control rods</text><text x="70" y="84">fuel rods</text><text x="70" y="124">moderator</text><text x="70" y="160">shield</text></g>' +
          '<g font-size="10.5" fill="#0E1B3D" text-anchor="middle"><text x="216" y="50" font-size="10">coolant</text><text x="253" y="156">heat exchanger</text><text x="293" y="56">turbine</text></g><text x="338" y="72" font-size="10.5" fill="#0E1B3D" text-anchor="end">generator</text><text x="276" y="20" font-size="10" fill="#5A6278" text-anchor="end">steam</text></svg>',
        head: ['Part', 'Made of', 'Job'],
        rows: [['Fuel', 'U-235 or Pu-239 rods', 'splits and gives out energy'], ['Moderator', 'graphite or heavy water', 'slows down the neutrons'], ['Control rods', 'boron or cadmium', 'absorb neutrons to control the rate'], ['Coolant', 'water, heavy water, liquid sodium', 'carries heat to make steam'], ['Shield', 'thick concrete and lead', 'stops radiation escaping']],
        pts: ['A neutron source starts the reaction. A <b>breeder reactor</b> turns U-238 into fissile Pu-239.', 'Apsara, India’s first research reactor, began at Trombay (Mumbai) in 1956.', 'Power stations: Tarapur, Rawatbhata, Narora, Kakrapar, Kaiga, and <b>Kalpakkam</b> and <b>Kudankulam</b> in Tamil Nadu.'] },
      { t: 'Uses of radioisotopes',
        head: ['Radioisotope', 'Use'],
        rows: [['Cobalt-60', 'γ rays to treat cancer'], ['Iodine-131', 'diagnose and treat thyroid disorders'], ['Sodium-24', 'trace blood flow, find clots'], ['Phosphorus-32', 'how plants take up phosphate fertiliser'], ['Carbon-14', 'age of fossils and old wood (dating)']],
        pts: ['γ rays sterilise surgical instruments and keep stored grain and food fresh longer.', 'Industry: find leaks in pipes and check the thickness of sheets.', 'Reactors also make radioisotopes and generate electricity.'] },
      { t: 'Radiation hazards and safety', given: 'Radiation can damage living cells',
        fig: '<svg viewBox="0 0 260 140" font-family="Plus Jakarta Sans, sans-serif"><rect x="30" y="58" width="60" height="62" fill="url(#tsg-metal)" filter="url(#tsg-shadow)"/><ellipse cx="60" cy="120" rx="30" ry="7" fill="#7C8496" stroke="#3E4558"/><path d="M30 58V120M90 58V120" stroke="#3E4558"/><ellipse cx="60" cy="58" rx="30" ry="7" fill="#C9CFDA" stroke="#3E4558"/>' +
          '<circle cx="60" cy="92" r="18" fill="#E89A1C" stroke="#0E1B3D"/><path d="M57.5 87.7L53 79.9A14 14 0 0 1 67 79.9L62.5 87.7A5 5 0 0 0 57.5 87.7ZM65 92L74 92A14 14 0 0 1 67 104.1L62.5 96.3A5 5 0 0 0 65 92ZM57.5 96.3L53 104.1A14 14 0 0 1 46 92L55 92A5 5 0 0 0 57.5 96.3Z" fill="#0E1B3D"/><circle cx="60" cy="92" r="3" fill="#0E1B3D"/>' +
          '<path d="M206 22L118 52M212 30L120 60" stroke="#5A6278" stroke-width="3" stroke-linecap="round"/><circle cx="112" cy="58" r="6" fill="url(#tsg-ball-gr)"/>' +
          '<rect x="186" y="78" width="40" height="28" rx="4" fill="url(#tsg-paper)" stroke="#5A6278" filter="url(#tsg-shadow)"/><rect x="194" y="86" width="24" height="10" fill="#0E1B3D"/>' +
          '<g font-size="10.5" fill="#0E1B3D" text-anchor="middle"><text x="60" y="138">lead container</text><text x="214" y="16">long tongs</text><text x="206" y="124">film badge</text></g></svg>',
        box: ['Somatic effects: harm the body (burns, hair loss, cancer such as leukaemia)', 'Genetic effects: harm the genes, passed on to children'],
        pts: ['Keep sources in thick lead containers; handle with long tongs or by remote control.', 'Wear lead aprons and gloves, and a dosimeter (film badge) to check the dose.', 'Do not eat or drink where radioactive material is handled.'] }
    ] }
  ],
  tricks: [
    'Alpha: minus 4, minus 2. Beta: same A, Z plus 1. Gamma: no change.',
    'Paper, aluminium, lead: α stops first, γ goes furthest.',
    'Ionising and penetrating powers run in opposite orders (α most ionising, γ most penetrating).',
    'Curie is 37 with nine zeros (3.7 × 10¹⁰); rutherford is a round million; becquerel is one.',
    'Moderator slows, control rod swallows: graphite and heavy water are brakes, boron and cadmium are sponges.',
    'Co for cancer, I for the thyroid, C-14 tells the age.'
  ],
  tips: [
    'Balance every nuclear equation: the top numbers and the bottom numbers must each add up the same on both sides.',
    'For a decay series, find the α count from A first, then the β count from Z.',
    'Learn the α, β, γ table and the fission and fusion table row by row: they are 4-mark (Part III) answers.',
    'Draw the reactor with all five parts labelled and say what each one does.',
    'Write units in full: 200 MeV per fission, 3.7 × 10¹⁰ disintegrations per second.'
  ],
  mist: [
    'Taking 4 from Z in α decay; Z falls by 2 and A by 4.',
    'Lowering Z in β decay; a β particle has charge −1, so Z goes up by 1.',
    'Saying the moderator absorbs neutrons; the control rods do that.',
    'Saying the atom bomb works on fusion; it works on fission (the hydrogen bomb on fusion).',
    'Calling the curie the SI unit; the SI unit is the becquerel.',
    'Forgetting the 3 neutrons when checking the U-235 fission equation.'
  ]
};
