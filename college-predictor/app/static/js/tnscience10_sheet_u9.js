/* Science Studio (TN Class 10), Unit 9: Solutions. Quick-reference sheet data for tnscience10_sheet.js. */
window.TS10S = {
  id: 'u9',
  sub: 'Solute, solvent and the kinds of solution, solubility and what changes it, Henry’s law, mass and volume percentage, hydrated salts, and hygroscopic and deliquescent substances.',
  parts: [
    { h: 'Part A: Solutions and their types', panels: [
      { t: 'Solution, solute and solvent', given: 'A solution is a <b>homogeneous</b> mixture of two or more substances',
        fig: '<svg viewBox="0 0 280 155" font-family="Plus Jakarta Sans, sans-serif"><g fill="#fff" stroke="#8A6A3A"><rect x="58" y="16" width="7" height="7" transform="rotate(20 61 19)"/><rect x="72" y="24" width="7" height="7"/><rect x="62" y="32" width="7" height="7" transform="rotate(-15 65 35)"/></g><text x="88" y="30" font-size="11" font-weight="700" fill="#C24E00">solute</text>' +
          '<ellipse cx="70" cy="130" rx="42" ry="6" fill="#7DBBE8" stroke="#3B7BBF"/><rect x="28" y="64" width="84" height="66" fill="url(#tsg-water)"/><ellipse cx="70" cy="64" rx="42" ry="6" fill="#CFE8FA" stroke="#5A8BBF"/><rect x="28" y="44" width="84" height="86" fill="url(#tsg-glass)" opacity=".3"/><path d="M28 44V130M112 44V130" stroke="#5A6278" stroke-width="1.6"/><ellipse cx="70" cy="44" rx="42" ry="6" fill="none" stroke="#5A6278" stroke-width="1.6"/>' +
          '<path d="M122 92H160" stroke="#0E3A8A" stroke-width="2.2" marker-end="url(#tsa-navy)"/><text x="141" y="84" font-size="10.5" fill="#0E3A8A" text-anchor="middle">stir</text>' +
          '<ellipse cx="210" cy="130" rx="42" ry="6" fill="#7DBBE8" stroke="#3B7BBF"/><rect x="168" y="64" width="84" height="66" fill="url(#tsg-water)"/><ellipse cx="210" cy="64" rx="42" ry="6" fill="#CFE8FA" stroke="#5A8BBF"/>' +
          '<g fill="#FF6B0A"><circle cx="182" cy="78" r="2.5"/><circle cx="204" cy="74" r="2.5"/><circle cx="228" cy="80" r="2.5"/><circle cx="192" cy="96" r="2.5"/><circle cx="216" cy="92" r="2.5"/><circle cx="240" cy="100" r="2.5"/><circle cx="180" cy="114" r="2.5"/><circle cx="204" cy="112" r="2.5"/><circle cx="228" cy="118" r="2.5"/></g>' +
          '<rect x="168" y="44" width="84" height="86" fill="url(#tsg-glass)" opacity=".3"/><path d="M168 44V130M252 44V130" stroke="#5A6278" stroke-width="1.6"/><ellipse cx="210" cy="44" rx="42" ry="6" fill="none" stroke="#5A6278" stroke-width="1.6"/>' +
          '<text x="210" y="30" font-size="11" font-weight="700" fill="#0E3A8A" text-anchor="middle">same all through</text><g font-size="10.5" fill="#0E1B3D" text-anchor="middle"><text x="70" y="151">solvent (water)</text><text x="210" y="151">solution</text></g></svg>',
        box: ['solution = solute + solvent', '<b>Solute</b>: present in the smaller amount; it gets dissolved', '<b>Solvent</b>: present in the larger amount; it dissolves the solute'],
        pts: ['Salt water: salt is the solute, water the solvent.', 'One solute and one solvent: a <b>binary solution</b>.'] },
      { t: 'True solution, colloid and suspension', wide: true, given: 'Mixtures grouped by the size of their particles (1 Å = 10⁻¹⁰ m)',
        fig: '<svg viewBox="0 0 320 160" font-family="Plus Jakarta Sans, sans-serif">' +
          '<ellipse cx="55" cy="118" rx="38" ry="6" fill="#7DBBE8" stroke="#3B7BBF"/><rect x="17" y="56" width="76" height="62" fill="url(#tsg-water)"/><ellipse cx="55" cy="56" rx="38" ry="6" fill="#CFE8FA" stroke="#5A8BBF"/>' +
          '<ellipse cx="160" cy="118" rx="38" ry="6" fill="#E4E2DA" stroke="#9AA3B5"/><rect x="122" y="56" width="76" height="62" fill="#F1EFE8"/><ellipse cx="160" cy="56" rx="38" ry="6" fill="#FAF9F4" stroke="#9AA3B5"/>' +
          '<path d="M108 80L222 76V88L108 84Z" fill="#FFB27A" opacity=".55"/><path d="M98 77H108V87H98Z" fill="url(#tsg-metal)" stroke="#5A6278"/>' +
          '<ellipse cx="265" cy="118" rx="38" ry="6" fill="#7DBBE8" stroke="#3B7BBF"/><rect x="227" y="56" width="76" height="62" fill="url(#tsg-water)"/><ellipse cx="265" cy="56" rx="38" ry="6" fill="#CFE8FA" stroke="#5A8BBF"/>' +
          '<g fill="#8A6A3A"><circle cx="240" cy="113" r="3"/><circle cx="250" cy="116" r="3"/><circle cx="260" cy="112" r="3"/><circle cx="270" cy="116" r="3"/><circle cx="280" cy="113" r="3"/><circle cx="290" cy="115" r="3"/><circle cx="246" cy="108" r="2.5"/><circle cx="266" cy="107" r="2.5"/><circle cx="284" cy="108" r="2.5"/><circle cx="256" cy="80" r="2"/><circle cx="276" cy="92" r="2"/></g>' +
          '<g fill="url(#tsg-glass)" opacity=".3"><rect x="17" y="36" width="76" height="82"/><rect x="122" y="36" width="76" height="82"/><rect x="227" y="36" width="76" height="82"/></g>' +
          '<g stroke="#5A6278" stroke-width="1.6" fill="none"><path d="M17 36V118M93 36V118M122 36V118M198 36V118M227 36V118M303 36V118"/><ellipse cx="55" cy="36" rx="38" ry="6"/><ellipse cx="160" cy="36" rx="38" ry="6"/><ellipse cx="265" cy="36" rx="38" ry="6"/></g>' +
          '<text x="160" y="22" font-size="10.5" fill="#C24E00" text-anchor="middle">light beam seen in a colloid</text>' +
          '<g font-size="11" font-weight="700" fill="#0E3A8A" text-anchor="middle"><text x="55" y="140">true solution</text><text x="160" y="140">colloid</text><text x="265" y="140">suspension</text></g>' +
          '<g font-size="10.5" fill="#5A6278" text-anchor="middle"><text x="55" y="155">sugar in water</text><text x="160" y="155">milk, ink</text><text x="265" y="155">chalk in water</text></g></svg>',
        head: ['Type', 'Particle size', 'What you see'],
        rows: [['True solution', '1 Å to 10 Å', 'clear; never settles; passes through filter paper'], ['Colloidal solution', '10 Å to 2000 Å', 'does not settle; scatters a beam of light'], ['Suspension', 'more than 2000 Å', 'settles on standing; can be filtered off']] },
      { t: 'Unsaturated, saturated, supersaturated', given: 'Common salt in 100 g of water at 25 °C',
        fig: '<svg viewBox="0 0 300 152" font-family="Plus Jakarta Sans, sans-serif">' +
          '<ellipse cx="50" cy="110" rx="36" ry="6" fill="#7DBBE8" stroke="#3B7BBF"/><rect x="14" y="52" width="72" height="58" fill="url(#tsg-water)"/><ellipse cx="50" cy="52" rx="36" ry="6" fill="#CFE8FA" stroke="#5A8BBF"/>' +
          '<ellipse cx="150" cy="110" rx="36" ry="6" fill="#7DBBE8" stroke="#3B7BBF"/><rect x="114" y="52" width="72" height="58" fill="url(#tsg-water)"/><ellipse cx="150" cy="52" rx="36" ry="6" fill="#CFE8FA" stroke="#5A8BBF"/>' +
          '<ellipse cx="250" cy="110" rx="36" ry="6" fill="#7DBBE8" stroke="#3B7BBF"/><rect x="214" y="52" width="72" height="58" fill="url(#tsg-water)"/><ellipse cx="250" cy="52" rx="36" ry="6" fill="#CFE8FA" stroke="#5A8BBF"/>' +
          '<path d="M126 110L134 101L142 107L150 99L158 106L166 100L174 110Z" fill="#fff" stroke="#8A6A3A"/>' +
          '<rect x="246" y="14" width="8" height="8" fill="#fff" stroke="#8A6A3A" transform="rotate(25 250 18)"/><path d="M250 26V44" stroke="#C24E00" stroke-width="1.6" marker-end="url(#tsa-or)"/>' +
          '<g fill="url(#tsg-glass)" opacity=".3"><rect x="14" y="34" width="72" height="76"/><rect x="114" y="34" width="72" height="76"/><rect x="214" y="34" width="72" height="76"/></g>' +
          '<g stroke="#5A6278" stroke-width="1.6" fill="none"><path d="M14 34V110M86 34V110M114 34V110M186 34V110M214 34V110M286 34V110"/><ellipse cx="50" cy="34" rx="36" ry="6"/><ellipse cx="150" cy="34" rx="36" ry="6"/><ellipse cx="250" cy="34" rx="36" ry="6"/></g>' +
          '<text x="150" y="20" font-size="10.5" fill="#5A6278" text-anchor="middle">extra salt stays</text>' +
          '<g font-size="11" font-weight="700" text-anchor="middle"><text x="50" y="134" fill="#1F8B5C">unsaturated</text><text x="150" y="134" fill="#0E3A8A">saturated</text><text x="250" y="134" fill="#C23A3A">supersaturated</text></g>' +
          '<g font-size="10.5" fill="#0E1B3D" text-anchor="middle"><text x="50" y="149">20 g dissolved</text><text x="150" y="149">36 g dissolved</text><text x="250" y="149">over 36 g held</text></g></svg>',
        pts: ['<b>Unsaturated</b>: can dissolve more solute at that temperature.', '<b>Saturated</b>: holds the most solute it can at that temperature.', '<b>Supersaturated</b>: holds more than the saturated solution; made by cooling a hot saturated solution slowly. Unstable: a small crystal makes the extra come out.'] },
      { t: 'Aqueous and non-aqueous solutions',
        fig: '<svg viewBox="0 0 260 155" font-family="Plus Jakarta Sans, sans-serif"><g filter="url(#tsg-shadow)"><path d="M60 28V108a15 15 0 0 0 30 0V28Z" fill="url(#tsg-glass)" stroke="#5A6278" stroke-width="1.5"/><path d="M170 28V108a15 15 0 0 0 30 0V28Z" fill="url(#tsg-glass)" stroke="#5A6278" stroke-width="1.5"/></g>' +
          '<path d="M61.5 60V108a13.5 13.5 0 0 0 27 0V60Z" fill="url(#tsg-water)"/><path d="M171.5 60V108a13.5 13.5 0 0 0 27 0V60Z" fill="#F3E27A" opacity=".85"/>' +
          '<ellipse cx="75" cy="28" rx="15" ry="4" fill="#fff" stroke="#5A6278" stroke-width="1.5"/><ellipse cx="185" cy="28" rx="15" ry="4" fill="#fff" stroke="#5A6278" stroke-width="1.5"/>' +
          '<g font-size="11" font-weight="700" text-anchor="middle"><text x="75" y="138" fill="#0E3A8A">aqueous</text><text x="185" y="138" fill="#C24E00">non-aqueous</text></g>' +
          '<g font-size="10.5" fill="#0E1B3D" text-anchor="middle"><text x="75" y="152">salt in water</text><text x="185" y="152">sulphur in CS₂</text></g></svg>',
        box: ['<b>Aqueous</b>: the solvent is water', '<b>Non-aqueous</b>: the solvent is not water'],
        pts: ['Aqueous: salt or sugar in water.', 'Non-aqueous: sulphur in carbon disulphide, iodine in carbon tetrachloride.', 'Dilute and concentrated: little or a lot of solute in the same amount of solvent.'] },
      { t: 'Nine types by physical state', given: 'Three states of solute × three states of solvent',
        head: ['Solute ↓ in solvent →', 'Solid', 'Liquid', 'Gas'],
        rows: [['<b>Solid</b>', 'copper in gold (alloy)', 'NaCl in water', 'iodine vapour in air'], ['<b>Liquid</b>', 'mercury with sodium (sodium amalgam)', 'ethanol in water', 'water vapour in air'], ['<b>Gas</b>', 'hydrogen in palladium', 'CO₂ in water (soda water)', 'helium and oxygen (deep-sea divers)']],
        pts: ['Soda water is a gas (CO₂) in a liquid (water), not a liquid in a gas.'] }
    ] },
    { h: 'Part B: Solubility and what changes it', panels: [
      { t: 'Solubility', given: 'Grams of solute that dissolve in <b>100 g of solvent</b> to give a saturated solution, at a given temperature and pressure',
        fig: '<svg viewBox="0 0 260 152" font-family="Plus Jakarta Sans, sans-serif"><path d="M14 104Q40 58 66 104Z" fill="#F4F1EA" stroke="#8A6A3A" filter="url(#tsg-shadow)"/><ellipse cx="40" cy="104" rx="26" ry="5" fill="#F1EFE8" stroke="#8A6A3A"/>' +
          '<text x="84" y="88" font-size="18" font-weight="800" fill="#0E1B3D" text-anchor="middle">+</text>' +
          '<ellipse cx="150" cy="105" rx="40" ry="6" fill="#7DBBE8" stroke="#3B7BBF"/><rect x="110" y="56" width="80" height="49" fill="url(#tsg-water)"/><ellipse cx="150" cy="56" rx="40" ry="6" fill="#CFE8FA" stroke="#5A8BBF"/>' +
          '<rect x="174" y="20" width="7" height="80" rx="3.5" fill="#fff" stroke="#5A6278"/><rect x="176" y="60" width="3" height="40" fill="#C23A3A"/><circle cx="177.5" cy="100" r="5.5" fill="url(#tsg-ball-red)"/>' +
          '<rect x="110" y="36" width="80" height="69" fill="url(#tsg-glass)" opacity=".3"/><path d="M110 36V105M190 36V105" stroke="#5A6278" stroke-width="1.6"/><ellipse cx="150" cy="36" rx="40" ry="6" fill="none" stroke="#5A6278" stroke-width="1.6"/>' +
          '<text x="200" y="32" font-size="11" font-weight="700" fill="#C23A3A">25 °C</text>' +
          '<g font-size="10.5" fill="#0E1B3D" text-anchor="middle"><text x="40" y="126">36 g NaCl</text><text x="150" y="126">100 g water</text></g>' +
          '<text x="130" y="147" font-size="11" font-weight="700" fill="#0E3A8A" text-anchor="middle">solubility of NaCl = 36 g at 25 °C</text></svg>',
        box: ['$\\text{Solubility} = \\dfrac{\\text{mass of solute}}{\\text{mass of solvent}} \\times 100$', '$\\text{Mass of solvent} = \\dfrac{\\text{mass of solute} \\times 100}{\\text{solubility}}$'],
        pts: ['Example: 3.6 g of NaCl saturates 10 g of water: 3.6 ÷ 10 × 100 = 36 g.', '18 g of NaCl at 25 °C needs 18 × 100 ÷ 36 = 50 g of water.', 'Always quote the temperature.'] },
      { t: 'Nature of solute and solvent', given: '<b>Like dissolves like</b>',
        fig: '<svg viewBox="0 0 260 152" font-family="Plus Jakarta Sans, sans-serif"><g filter="url(#tsg-shadow)"><path d="M60 26V106a15 15 0 0 0 30 0V26Z" fill="url(#tsg-glass)" stroke="#5A6278" stroke-width="1.5"/><path d="M170 26V106a15 15 0 0 0 30 0V26Z" fill="url(#tsg-glass)" stroke="#5A6278" stroke-width="1.5"/></g>' +
          '<path d="M61.5 58V106a13.5 13.5 0 0 0 27 0V58Z" fill="#F4E6C8"/><path d="M171.5 58V106a13.5 13.5 0 0 0 27 0V58Z" fill="#8E5BB8" opacity=".85"/>' +
          '<g fill="#3A2F45"><rect x="66" y="110" width="5" height="4"/><rect x="74" y="113" width="5" height="4"/><rect x="80" y="109" width="5" height="4"/></g>' +
          '<ellipse cx="75" cy="26" rx="15" ry="4" fill="#fff" stroke="#5A6278" stroke-width="1.5"/><ellipse cx="185" cy="26" rx="15" ry="4" fill="#fff" stroke="#5A6278" stroke-width="1.5"/>' +
          '<g font-size="11" font-weight="700" text-anchor="middle"><text x="75" y="135" fill="#0E1B3D">iodine in water</text><text x="185" y="135" fill="#6B3FA0">iodine in CCl₄</text></g>' +
          '<g font-size="10.5" fill="#5A6278" text-anchor="middle"><text x="75" y="149">hardly dissolves</text><text x="185" y="149">dissolves, violet</text></g></svg>',
        pts: ['Ionic and polar solutes dissolve in polar solvents: common salt in water.', 'Non-polar solutes dissolve in non-polar solvents: iodine and sulphur in carbon tetrachloride or carbon disulphide.'] },
      { t: 'Effect of temperature',
        fig: '<svg viewBox="0 0 260 160" font-family="Plus Jakarta Sans, sans-serif"><path d="M40 142V14" stroke="#0E1B3D" stroke-width="2" marker-end="url(#tsa-navy)"/><path d="M38 140H246" stroke="#0E1B3D" stroke-width="2" marker-end="url(#tsa-navy)"/>' +
          '<path d="M42 128C110 120 170 80 200 26" fill="none" stroke="#FF6B0A" stroke-width="3"/><path d="M42 98L200 88" stroke="#0E3A8A" stroke-width="3"/><path d="M42 66C90 100 150 122 200 130" fill="none" stroke="#1F8B5C" stroke-width="3" stroke-dasharray="7 4"/>' +
          '<g font-size="11" font-weight="700"><text x="204" y="30" fill="#C24E00">KNO₃</text><text x="204" y="92" fill="#0E3A8A">NaCl</text><text x="204" y="130" fill="#1F8B5C">gas</text></g>' +
          '<text x="48" y="20" font-size="11" font-weight="700" fill="#0E1B3D">solubility</text><text x="244" y="156" font-size="11" font-weight="700" fill="#0E1B3D" text-anchor="end">temperature</text></svg>',
        cap: 'A sketch of the trends, not to scale.',
        head: ['Substance', 'As temperature rises'],
        rows: [['Endothermic dissolving (KNO₃)', 'solubility increases'], ['Exothermic dissolving (CaO)', 'solubility decreases'], ['Gas in a liquid', 'solubility decreases']],
        pts: ['Cold water holds more dissolved oxygen, so it supports more aquatic life.'] },
      { t: 'Effect of pressure: Henry’s law',
        fig: '<svg viewBox="0 0 260 150" font-family="Plus Jakarta Sans, sans-serif"><g filter="url(#tsg-shadow)"><path d="M50 128V62Q50 50 62 44V28H78V44Q90 50 90 62V128Z" fill="url(#tsg-glass)" stroke="#1F8B5C" stroke-width="1.6"/><path d="M170 128V62Q170 50 182 44V28H198V44Q210 50 210 62V128Z" fill="url(#tsg-glass)" stroke="#1F8B5C" stroke-width="1.6"/></g>' +
          '<rect x="52" y="64" width="36" height="62" fill="#A7D9C0" opacity=".8"/><rect x="172" y="64" width="36" height="62" fill="#A7D9C0" opacity=".8"/><rect x="59" y="18" width="22" height="10" rx="2" fill="#C23A3A"/>' +
          '<g fill="none" stroke="#1F8B5C" stroke-width="1.2"><circle cx="64" cy="100" r="2"/><circle cx="76" cy="112" r="2"/><circle cx="72" cy="86" r="2"/></g>' +
          '<g fill="none" stroke="#0E3A8A" stroke-width="1.3"><circle cx="182" cy="110" r="3"/><circle cx="196" cy="100" r="3.5"/><circle cx="186" cy="88" r="3"/><circle cx="200" cy="76" r="3.5"/><circle cx="188" cy="60" r="3"/><circle cx="192" cy="40" r="3.5"/><circle cx="184" cy="20" r="3"/><circle cx="198" cy="10" r="3.5"/></g>' +
          '<g font-size="11" font-weight="700" text-anchor="middle"><text x="70" y="146" fill="#0E3A8A">sealed</text><text x="190" y="146" fill="#C24E00">opened</text></g>' +
          '<g font-size="10.5" fill="#5A6278"><text x="100" y="80">CO₂ stays in</text><text x="218" y="64">CO₂</text><text x="218" y="77">bubbles</text><text x="218" y="90">out</text></g></svg>',
        box: ['<b>Henry’s law</b>: at constant temperature, the solubility of a gas in a liquid is directly proportional to the pressure of the gas over it'],
        pts: ['Soft drinks are bottled with CO₂ under high pressure; opening the bottle lowers the pressure and the gas bubbles out.', 'Pressure has almost no effect on solids and liquids.', 'A gas dissolves best when cold and under pressure.'] }
    ] },
    { h: 'Part C: Concentration of a solution', panels: [
      { t: 'Mass percentage', given: 'Mass of solute in 100 g of <b>solution</b>',
        fig: '<svg viewBox="0 0 280 142" font-family="Plus Jakarta Sans, sans-serif"><g filter="url(#tsg-shadow)"><rect x="18" y="62" width="34" height="34" fill="#fff" stroke="#8A6A3A"/><path d="M18 62L25 55H59L52 62Z" fill="#FBF7EE" stroke="#8A6A3A"/><path d="M52 62L59 55V89L52 96Z" fill="#E3D6BF" stroke="#8A6A3A"/></g>' +
          '<text x="74" y="86" font-size="18" font-weight="800" fill="#0E1B3D" text-anchor="middle">+</text>' +
          '<ellipse cx="118" cy="100" rx="28" ry="5" fill="#7DBBE8" stroke="#3B7BBF"/><rect x="90" y="58" width="56" height="42" fill="url(#tsg-water)"/><ellipse cx="118" cy="58" rx="28" ry="5" fill="#CFE8FA" stroke="#5A8BBF"/><rect x="90" y="40" width="56" height="60" fill="url(#tsg-glass)" opacity=".3"/><path d="M90 40V100M146 40V100" stroke="#5A6278" stroke-width="1.6"/><ellipse cx="118" cy="40" rx="28" ry="5" fill="none" stroke="#5A6278" stroke-width="1.6"/>' +
          '<path d="M154 80H176" stroke="#0E3A8A" stroke-width="2.2" marker-end="url(#tsa-navy)"/>' +
          '<ellipse cx="222" cy="100" rx="32" ry="5" fill="#F7C9A6" stroke="#C24E00"/><rect x="190" y="52" width="64" height="48" fill="#FFE3CF"/><ellipse cx="222" cy="52" rx="32" ry="5" fill="#FFF0E6" stroke="#C24E00"/><rect x="190" y="34" width="64" height="66" fill="url(#tsg-glass)" opacity=".3"/><path d="M190 34V100M254 34V100" stroke="#5A6278" stroke-width="1.6"/><ellipse cx="222" cy="34" rx="32" ry="5" fill="none" stroke="#5A6278" stroke-width="1.6"/>' +
          '<g font-size="10.5" fill="#0E1B3D" text-anchor="middle"><text x="38" y="122">10 g sugar</text><text x="118" y="122">90 g water</text><text x="222" y="122">100 g solution</text></g>' +
          '<text x="222" y="138" font-size="11" font-weight="700" fill="#C24E00" text-anchor="middle">10% by mass</text></svg>',
        box: ['$\\text{Mass \\%} = \\dfrac{\\text{mass of solute}}{\\text{mass of solute} + \\text{mass of solvent}} \\times 100$'],
        pts: ['5 g of salt in 45 g of water: 5 ÷ 50 × 100 = 10%.', 'Divide by the solution, not the water alone.', 'A percentage has no unit.'] },
      { t: 'Volume percentage', given: 'Used when the solute is a liquid',
        fig: '<svg viewBox="0 0 260 150" font-family="Plus Jakarta Sans, sans-serif"><g filter="url(#tsg-shadow)"><rect x="48" y="16" width="32" height="104" fill="url(#tsg-glass)" stroke="#5A6278" stroke-width="1.5"/><rect x="168" y="16" width="32" height="104" fill="url(#tsg-glass)" stroke="#5A6278" stroke-width="1.5"/><path d="M38 120H90L94 128H34Z" fill="url(#tsg-metal)" stroke="#5A6278"/><path d="M158 120H210L214 128H154Z" fill="url(#tsg-metal)" stroke="#5A6278"/></g>' +
          '<rect x="49.5" y="96" width="29" height="23" fill="#F3E27A"/><rect x="169.5" y="24" width="29" height="95" fill="url(#tsg-water)"/><rect x="169.5" y="96" width="29" height="23" fill="#F3E27A" opacity=".55"/>' +
          '<g stroke="#5A6278"><path d="M48 24H56M48 48H56M48 72H56M48 96H56M168 24H176M168 48H176M168 72H176M168 96H176"/></g>' +
          '<g font-size="10.5" fill="#5A6278" text-anchor="end"><text x="44" y="28">100</text><text x="44" y="100">25</text><text x="164" y="28">100</text><text x="164" y="100">25</text></g>' +
          '<path d="M98 70H140" stroke="#0E3A8A" stroke-width="2.2" marker-end="url(#tsa-navy)"/><text x="119" y="62" font-size="10.5" fill="#0E3A8A" text-anchor="middle">+ water</text>' +
          '<g font-size="10.5" fill="#0E1B3D" text-anchor="middle"><text x="64" y="144">25 mL ethanol</text><text x="184" y="144">100 mL solution</text></g><text x="232" y="66" font-size="11" font-weight="700" fill="#C24E00">25%</text></svg>',
        box: ['$\\text{Volume \\%} = \\dfrac{\\text{volume of solute}}{\\text{volume of solute} + \\text{volume of solvent}} \\times 100$'],
        pts: ['25% ethanol: 25 mL of ethanol in every 100 mL of solution.', 'Do not mix grams and millilitres in one fraction.'] }
    ] },
    { h: 'Part D: Hydrated salts and moisture', panels: [
      { t: 'Water of crystallisation', given: 'The fixed number of water molecules held in the crystal of a salt',
        fig: '<svg viewBox="0 0 280 160" font-family="Plus Jakarta Sans, sans-serif"><path d="M201.4 69.1L41.4 49.1A11 11 0 0 0 38.6 70.9L198.6 90.9" fill="url(#tsg-glass)" stroke="#5A6278" stroke-width="1.6"/><ellipse cx="200" cy="80" rx="3" ry="11" fill="none" stroke="#5A6278" stroke-width="1.4" transform="rotate(7 200 80)"/>' +
          '<path d="M38 66C46 72 62 74 76 74L74 66C62 64 48 62 40 60Z" fill="#F7F7F2" stroke="#9AA3B5"/><g fill="#2F6FD0" stroke="#0E3A8A"><path d="M78 68L86 66L88 74L80 76Z"/><path d="M90 70L98 68L99 77L91 78Z"/><path d="M101 72L108 71L108 79L101 79Z"/></g>' +
          '<g fill="url(#tsg-water)" stroke="#3B7BBF"><circle cx="168" cy="82" r="2.6"/><circle cx="180" cy="84" r="2.4"/><circle cx="190" cy="86" r="2.6"/></g>' +
          '<path d="M64 90C58 98 62 104 66 108C72 102 74 96 64 90Z" fill="#FF6B0A"/><path d="M65 96C62 100 64 104 66 106C68 102 69 99 65 96Z" fill="#FFD27A"/><rect x="62" y="108" width="6" height="10" fill="#E8DFC8" stroke="#8A6A3A"/><path d="M48 118H82L86 148H44Z" fill="url(#tsg-glass)" stroke="#5A6278" filter="url(#tsg-shadow)"/>' +
          '<g font-size="10.5"><text x="20" y="30" fill="#5A6278" font-weight="700">white anhydrous CuSO₄</text><text x="108" y="118" fill="#0E3A8A" font-weight="700">blue CuSO₄·5H₂O</text><text x="200" y="56" fill="#3B7BBF">water drops</text><text x="92" y="146" fill="#C24E00">heat</text></g>' +
          '<path d="M52 33L56 58M118 108L96 80M210 60L190 82" fill="none" stroke="#5A6278"/></svg>',
        box: ['CuSO₄·5H₂O → CuSO₄ + 5H₂O (on heating)', 'blue crystals → white powder', 'white powder + water → blue again, and warm'],
        pts: ['The dot means “joined to”, not “multiplied by”.', 'Keep the mouth of the tube slightly lower so the drops do not run back onto the hot glass.', 'Anhydrous copper sulphate turning blue is a test for water.'] },
      { t: 'Hydrated salts to know',
        head: ['Common name', 'Formula', 'Water molecules'],
        rows: [['Blue vitriol', 'CuSO₄·5H₂O', '5'], ['Gypsum', 'CaSO₄·2H₂O', '2'], ['Epsom salt', 'MgSO₄·7H₂O', '7'], ['Green vitriol', 'FeSO₄·7H₂O', '7'], ['White vitriol', 'ZnSO₄·7H₂O', '7'], ['Washing soda', 'Na₂CO₃·10H₂O', '10']],
        pts: ['A salt without water of crystallisation is <b>anhydrous</b>.'] },
      { t: 'Hygroscopic and deliquescent',
        fig: '<svg viewBox="0 0 270 142" font-family="Plus Jakarta Sans, sans-serif"><g filter="url(#tsg-shadow)"><rect x="20" y="44" width="80" height="58" rx="5" fill="url(#tsg-paper)" stroke="#8A6A3A" stroke-dasharray="4 2"/></g><rect x="32" y="56" width="56" height="34" rx="3" fill="#fff" stroke="#C9BFA6"/>' +
          '<g fill="url(#tsg-glass)" stroke="#7FA3D6"><circle cx="40" cy="64" r="4"/><circle cx="50" cy="70" r="4"/><circle cx="60" cy="63" r="4"/><circle cx="70" cy="71" r="4"/><circle cx="80" cy="64" r="4"/><circle cx="42" cy="80" r="4"/><circle cx="55" cy="82" r="4"/><circle cx="66" cy="81" r="4"/><circle cx="78" cy="82" r="4"/></g>' +
          '<ellipse cx="195" cy="96" rx="50" ry="10" fill="url(#tsg-glass)" stroke="#5A6278" filter="url(#tsg-shadow)"/><ellipse cx="195" cy="95" rx="34" ry="6" fill="url(#tsg-water)" opacity=".9"/>' +
          '<g fill="#fff" stroke="#9AA3B5"><ellipse cx="180" cy="91" rx="7" ry="4"/><ellipse cx="196" cy="89" rx="7" ry="4"/><ellipse cx="211" cy="92" rx="7" ry="4"/></g>' +
          '<g stroke="#3B7BBF" stroke-width="1.6"><path d="M60 14V36" marker-end="url(#tsa-navy)"/><path d="M195 14V76" marker-end="url(#tsa-navy)"/></g><text x="128" y="24" font-size="10.5" fill="#3B7BBF" text-anchor="middle">moisture from air</text>' +
          '<g font-size="11" font-weight="700" text-anchor="middle"><text x="60" y="124" fill="#0E3A8A">silica gel</text><text x="195" y="124" fill="#C24E00">NaOH pellets</text></g>' +
          '<g font-size="10.5" fill="#5A6278" text-anchor="middle"><text x="60" y="138">stays solid</text><text x="195" y="138">dissolve in it</text></g></svg>',
        head: ['', 'Hygroscopic', 'Deliquescent'],
        rows: [['Takes moisture from air', 'yes', 'yes'], ['Dissolves in it', 'no, no change of state', 'yes, forms a solution'], ['Examples', 'silica gel, conc. H₂SO₄, quicklime (CaO)', 'FeCl₃, CaCl₂, MgCl₂, NaOH, KOH']],
        pts: ['Hygroscopic substances are drying agents (silica gel packets).', 'Deliquescent substances are kept in airtight bottles.'] }
    ] }
  ],
  tricks: [
    'Solute is the Small one; the solvent is the bigger one that does the dissolving.',
    'Under, full, over: unsaturated, saturated, supersaturated.',
    'Solubility is per 100 g of solvent; mass % is per 100 g of solution.',
    'Cold and squeezed: a gas dissolves best when cold and under pressure.',
    'Blue vitriol 5, gypsum 2, Epsom salt 7, washing soda 10.',
    'Deliquescent: both words with d, it dissolves in the water it takes in.'
  ],
  tips: [
    'In a sum, write the formula first, then the values with units, then the answer (solubility in g, percentage with %).',
    'Find the mass of solution as solute + solvent before working out mass %.',
    'State definitions fully: “at a given temperature” for saturated and solubility, “at constant temperature” for Henry’s law.',
    'Learn one example for each of the nine types of solution and for each hydrated salt.',
    'For the copper sulphate experiment, write the colour change both ways and the equation.'
  ],
  mist: [
    'Dividing by the mass of water instead of the mass of solution in mass %.',
    'Saying gases dissolve more in hot water, or that pressure changes the solubility of salt.',
    'Calling milk a true solution; it is a colloid.',
    'Writing gypsum as CaSO₄·5H₂O; it has 2 H₂O.',
    'Calling ferric chloride hygroscopic or silica gel deliquescent.',
    'Calling a concentrated solution saturated; it may still dissolve more.'
  ]
};
