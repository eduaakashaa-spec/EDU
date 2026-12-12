/* Science Studio (TN Class 10), Unit 10: Types of Chemical Reactions. Quick-reference sheet data for tnscience10_sheet.js. */
window.TS10S = {
  id: 'u10',
  sub: 'Combination, decomposition, single and double displacement and combustion reactions with balanced examples, the activity series, exothermic and endothermic changes, equilibrium, rate of reaction and the pH scale.',
  parts: [
    { h: 'Part A: Types of chemical reactions', panels: [
      { t: 'Combination reaction', given: 'Two or more reactants combine to give a <b>single product</b>',
        fig: '<svg viewBox="0 0 260 130" font-family="Plus Jakarta Sans, sans-serif"><text x="130" y="18" font-size="11" font-weight="700" fill="#0E3A8A" text-anchor="middle">many in, one product out</text><g filter="url(#tsg-shadow)">' +
          '<circle cx="22" cy="50" r="8" fill="url(#tsg-ball-grey)"/><circle cx="36" cy="50" r="8" fill="url(#tsg-ball-grey)"/><circle cx="22" cy="80" r="8" fill="url(#tsg-ball-grey)"/><circle cx="36" cy="80" r="8" fill="url(#tsg-ball-grey)"/>' +
          '<circle cx="84" cy="65" r="11" fill="url(#tsg-ball-red)"/><circle cx="104" cy="65" r="11" fill="url(#tsg-ball-red)"/>' +
          '<circle cx="163" cy="74" r="8" fill="url(#tsg-ball-grey)"/><circle cx="187" cy="74" r="8" fill="url(#tsg-ball-grey)"/><circle cx="175" cy="62" r="11" fill="url(#tsg-ball-red)"/>' +
          '<circle cx="213" cy="74" r="8" fill="url(#tsg-ball-grey)"/><circle cx="237" cy="74" r="8" fill="url(#tsg-ball-grey)"/><circle cx="225" cy="62" r="11" fill="url(#tsg-ball-red)"/></g>' +
          '<text x="60" y="71" font-size="16" font-weight="800" fill="#0E1B3D" text-anchor="middle">+</text><path d="M122 66H148" stroke="#0E1B3D" stroke-width="2" marker-end="url(#tsa-navy)"/>' +
          '<g font-size="11" font-weight="700" fill="#0E1B3D" text-anchor="middle"><text x="29" y="110">2H₂</text><text x="94" y="110">O₂</text><text x="200" y="110">2H₂O</text></g></svg>',
        box: ['A + B → AB', '2H₂ + O₂ → 2H₂O', 'N₂ + 3H₂ → 2NH₃', 'CaO + H₂O → Ca(OH)₂ + heat'],
        pts: ['An element and a compound: 2CO + O₂ → 2CO₂.', 'Two compounds: NH₃ + HCl → NH₄Cl (white fumes).', 'Usually gives out heat.'] },
      { t: 'Decomposition: thermal', given: 'One compound breaks into two or more simpler substances',
        fig: '<svg viewBox="0 -8 260 158" font-family="Plus Jakarta Sans, sans-serif"><g filter="url(#tsg-shadow)"><path d="M70 24V96a13 13 0 0 0 26 0V24Z" fill="url(#tsg-glass)" stroke="#5A6278" stroke-width="1.5"/></g><ellipse cx="83" cy="24" rx="13" ry="3.5" fill="#fff" stroke="#5A6278" stroke-width="1.5"/>' +
          '<path d="M71.5 88V96a11.5 11.5 0 0 0 23 0V88Z" fill="#F4F1EA" stroke="#9AA3B5"/>' +
          '<path d="M83 18V4" stroke="#5A6278" stroke-width="1.8" marker-end="url(#tsa-navy)"/><text x="92" y="12" font-size="10.5" font-weight="700" fill="#0E3A8A">CO₂</text>' +
          '<path d="M83 112C77 120 80 128 84 132C90 126 92 118 83 112Z" fill="#FF6B0A"/><path d="M83 120C81 124 82 128 84 130C86 126 86 123 83 120Z" fill="#FFD27A"/><path d="M66 134H100L104 148H62Z" fill="url(#tsg-glass)" stroke="#5A6278"/>' +
          '<text x="30" y="96" font-size="10.5" fill="#0E1B3D" text-anchor="middle">CaCO₃</text><path d="M44 94L70 94" stroke="#5A6278"/><text x="110" y="132" font-size="10.5" fill="#C24E00">heat</text>' +
          '<g filter="url(#tsg-shadow)"><circle cx="160" cy="60" r="11" fill="url(#tsg-ball-red)"/><circle cx="180" cy="60" r="11" fill="url(#tsg-ball)"/><circle cx="226" cy="46" r="11" fill="url(#tsg-ball-red)"/><circle cx="238" cy="80" r="11" fill="url(#tsg-ball)"/></g>' +
          '<path d="M196 62H214" stroke="#0E1B3D" stroke-width="2" marker-end="url(#tsa-navy)"/><text x="200" y="112" font-size="11" font-weight="700" fill="#0E3A8A" text-anchor="middle">AB → A + B</text></svg>',
        box: ['AB → A + B', 'CaCO₃ → CaO + CO₂ (limestone to quicklime)', '2HgO → 2Hg + O₂', '2KClO₃ → 2KCl + 3O₂'],
        pts: ['Breaking a compound needs energy, so decomposition is usually <b>endothermic</b>.', 'Energy from heat: <b>thermal</b>; electricity: <b>electrolytic</b>; light: <b>photo</b> decomposition.'] },
      { t: 'Decomposition by electricity and by light',
        fig: '<svg viewBox="0 0 300 165" font-family="Plus Jakarta Sans, sans-serif"><rect x="20" y="64" width="120" height="66" fill="url(#tsg-water)"/>' +
          '<g filter="url(#tsg-shadow)"><path d="M40 120V40a11 11 0 0 1 22 0V120" fill="url(#tsg-glass)" stroke="#5A6278" stroke-width="1.4"/><path d="M98 120V40a11 11 0 0 1 22 0V120" fill="url(#tsg-glass)" stroke="#5A6278" stroke-width="1.4"/></g>' +
          '<path d="M41.4 84V40a9.6 9.6 0 0 1 19.2 0V84Z" fill="#fff"/><path d="M99.4 60V40a9.6 9.6 0 0 1 19.2 0V60Z" fill="#fff"/>' +
          '<rect x="48" y="110" width="6" height="20" fill="url(#tsg-metal)" stroke="#5A6278"/><rect x="106" y="110" width="6" height="20" fill="url(#tsg-metal)" stroke="#5A6278"/>' +
          '<path d="M20 50V130H140V50" fill="none" stroke="#5A6278" stroke-width="2"/><path d="M51 130V146H74M84 146H109V130" fill="none" stroke="#0E1B3D" stroke-width="1.8"/><path d="M74 140V152" stroke="#0E1B3D" stroke-width="4"/><path d="M84 135V157" stroke="#0E1B3D" stroke-width="1.6"/>' +
          '<g font-size="11" font-weight="700"><text x="51" y="20" fill="#0E3A8A" text-anchor="middle">H₂</text><text x="109" y="20" fill="#C23A3A" text-anchor="middle">O₂</text><text x="34" y="158" fill="#0E3A8A">−</text><text x="120" y="158" fill="#C23A3A">+</text></g>' +
          '<text x="80" y="102" font-size="10.5" fill="#0E3A8A" text-anchor="middle">2 : 1</text>' +
          '<circle cx="262" cy="30" r="12" fill="url(#tsg-ball-or)"/><g stroke="#FF6B0A" stroke-width="1.6"><path d="M262 10V14M262 46V50M242 30H246M278 30H282M248 16L251 19M273 41L276 44M276 16L273 19"/></g>' +
          '<path d="M250 44L232 88" stroke="#FF6B0A" stroke-width="1.8" marker-end="url(#tsa-or)"/><text x="244" y="22" font-size="10.5" fill="#C24E00" text-anchor="end">sunlight</text>' +
          '<ellipse cx="230" cy="112" rx="42" ry="9" fill="url(#tsg-glass)" stroke="#5A6278" filter="url(#tsg-shadow)"/><ellipse cx="230" cy="109" rx="28" ry="5" fill="#F3E9A8"/><g fill="#5A6278"><circle cx="216" cy="109" r="2"/><circle cx="226" cy="107" r="2"/><circle cx="236" cy="110" r="2"/><circle cx="246" cy="108" r="2"/></g>' +
          '<text x="230" y="140" font-size="10.5" font-weight="700" fill="#0E1B3D" text-anchor="middle">AgBr turns grey</text></svg>',
        head: ['Kind', 'Example'],
        rows: [['Electrolytic (electricity)', '2H₂O → 2H₂ + O₂'], ['Electrolytic, molten salt', '2NaCl → 2Na + Cl₂'], ['Photo (light)', '2AgBr → 2Ag + Br₂'], ['Photo (light)', '2AgCl → 2Ag + Cl₂']],
        pts: ['Silver bromide is used in black and white photography.', 'Silver salts are kept in dark bottles.'] },
      { t: 'Single displacement reaction', given: 'A more reactive element takes the place of a less reactive one',
        fig: '<svg viewBox="0 0 280 152" font-family="Plus Jakarta Sans, sans-serif">' +
          '<ellipse cx="70" cy="112" rx="44" ry="6" fill="#4F8FD8" stroke="#2F6FB8"/><rect x="26" y="58" width="88" height="54" fill="#6FA8E8"/><ellipse cx="70" cy="58" rx="44" ry="6" fill="#A9CCF2" stroke="#2F6FB8"/>' +
          '<ellipse cx="210" cy="112" rx="44" ry="6" fill="#DCEAF6" stroke="#9AA3B5"/><rect x="166" y="58" width="88" height="54" fill="#EEF4FA"/><ellipse cx="210" cy="58" rx="44" ry="6" fill="#F7FAFD" stroke="#9AA3B5"/>' +
          '<rect x="64" y="22" width="12" height="84" fill="url(#tsg-metal)" stroke="#5A6278"/><rect x="204" y="22" width="12" height="84" fill="url(#tsg-metal)" stroke="#5A6278"/><rect x="203" y="60" width="14" height="46" fill="url(#tsg-copper)" stroke="#8A4A1C"/>' +
          '<g fill="url(#tsg-glass)" opacity=".3"><rect x="26" y="38" width="88" height="74"/><rect x="166" y="38" width="88" height="74"/></g>' +
          '<g stroke="#5A6278" stroke-width="1.6" fill="none"><path d="M26 38V112M114 38V112M166 38V112M254 38V112"/><ellipse cx="70" cy="38" rx="44" ry="6"/><ellipse cx="210" cy="38" rx="44" ry="6"/></g>' +
          '<path d="M122 80H156" stroke="#0E1B3D" stroke-width="2" marker-end="url(#tsa-navy)"/><text x="139" y="72" font-size="10.5" fill="#5A6278" text-anchor="middle">time</text><text x="92" y="18" font-size="10.5" fill="#5A6278">zinc</text>' +
          '<g font-size="11" font-weight="700" text-anchor="middle"><text x="70" y="134" fill="#2F6FB8">blue CuSO₄</text><text x="210" y="134" fill="#5A6278">colourless ZnSO₄</text></g><text x="210" y="149" font-size="10.5" fill="#8A4A1C" text-anchor="middle">brown copper on zinc</text></svg>',
        box: ['A + BC → AC + B', 'Zn + CuSO₄ → ZnSO₄ + Cu', 'Zn + 2HCl → ZnCl₂ + H₂', 'Cl₂ + 2KBr → 2KCl + Br₂'],
        pts: ['Fe + CuSO₄ → FeSO₄ + Cu: brown copper coats the iron.', '2Na + 2H₂O → 2NaOH + H₂: sodium displaces hydrogen from water.', 'Copper gives no hydrogen with dilute acids.'] },
      { t: 'The activity series', wide: true, given: 'Metals from the most reactive to the least reactive',
        fig: '<svg viewBox="0 0 320 130" font-family="Plus Jakarta Sans, sans-serif"><g stroke="#fff" stroke-width="1" filter="url(#tsg-shadow)">' +
          '<rect x="4" y="40" width="22" height="26" rx="3" fill="#C2410C"/><rect x="28" y="40" width="22" height="26" rx="3" fill="#D9541B"/><rect x="52" y="40" width="22" height="26" rx="3" fill="#E8692A"/><rect x="76" y="40" width="22" height="26" rx="3" fill="#F07D38"/><rect x="100" y="40" width="22" height="26" rx="3" fill="#F39147"/>' +
          '<rect x="124" y="40" width="22" height="26" rx="3" fill="#E89A1C"/><rect x="148" y="40" width="22" height="26" rx="3" fill="#D99A2B"/><rect x="172" y="40" width="22" height="26" rx="3" fill="#B89140"/>' +
          '<rect x="196" y="40" width="22" height="26" rx="3" fill="#FFFFFF" stroke="#0E3A8A" stroke-dasharray="3 2"/>' +
          '<rect x="220" y="40" width="22" height="26" rx="3" fill="#B5652C"/><rect x="244" y="40" width="22" height="26" rx="3" fill="#8D96A8"/><rect x="268" y="40" width="22" height="26" rx="3" fill="#AEB5C2"/><rect x="292" y="40" width="22" height="26" rx="3" fill="#D4A72C"/></g>' +
          '<rect x="4" y="40" width="310" height="10" fill="url(#tsg-glass)" opacity=".3"/>' +
          '<g font-size="10.5" font-weight="700" fill="#fff" text-anchor="middle"><text x="15" y="57">K</text><text x="39" y="57">Na</text><text x="63" y="57">Ca</text><text x="87" y="57">Mg</text><text x="111" y="57">Al</text><text x="135" y="57">Zn</text><text x="159" y="57">Fe</text><text x="183" y="57">Pb</text><text x="207" y="57" fill="#0E3A8A">H</text><text x="231" y="57">Cu</text><text x="255" y="57">Hg</text><text x="279" y="57">Ag</text><text x="303" y="57">Au</text></g>' +
          '<path d="M6 32V27H192V32M222 32V27H312V32" fill="none" stroke="#5A6278" stroke-width="1.4"/><text x="99" y="20" font-size="10.5" fill="#1F8B5C" text-anchor="middle" font-weight="700">give H₂ with dilute acids</text><text x="267" y="20" font-size="10.5" fill="#C23A3A" text-anchor="middle" font-weight="700">no H₂</text>' +
          '<path d="M8 80H310" stroke="#0E3A8A" stroke-width="2" marker-end="url(#tsa-navy)"/><text x="160" y="98" font-size="11" font-weight="700" fill="#0E3A8A" text-anchor="middle">reactivity decreases</text>' +
          '<text x="160" y="120" font-size="10.5" fill="#5A6278" text-anchor="middle">a metal displaces the metals below it from their salts</text></svg>',
        pts: ['Memory line: <i>Please Stop Calling Me A Zebra, I Love Hot Curry, Mostly Spicy Gravy</i> (K, Na, Ca, Mg, Al, Zn, Fe, Pb, H, Cu, Hg, Ag, Au).', 'Zinc can displace copper, but copper cannot displace zinc.', 'Metals above hydrogen give H₂ with dilute acids; Cu, Hg, Ag and Au do not.'] },
      { t: 'Double displacement reaction', given: 'Two compounds exchange their ions to give two new compounds',
        fig: '<svg viewBox="0 0 270 150" font-family="Plus Jakarta Sans, sans-serif"><g filter="url(#tsg-shadow)"><path d="M40 34V108a13 13 0 0 0 26 0V34Z" fill="url(#tsg-glass)" stroke="#5A6278" stroke-width="1.5"/></g>' +
          '<path d="M41.5 64V108a11.5 11.5 0 0 0 23 0V64Z" fill="#EEF4FA"/><path d="M41.5 100V108a11.5 11.5 0 0 0 23 0V100Z" fill="#F2C230"/><g fill="#E0A800"><circle cx="48" cy="92" r="2"/><circle cx="58" cy="88" r="2"/><circle cx="53" cy="80" r="2"/></g>' +
          '<ellipse cx="53" cy="34" rx="13" ry="3.5" fill="#fff" stroke="#5A6278" stroke-width="1.5"/><path d="M50 4H56V22L53 27L50 22Z" fill="url(#tsg-glass)" stroke="#5A6278"/><path d="M53 30C51 33 51 35 53 36C55 35 55 33 53 30Z" fill="#9CC8F0"/>' +
          '<text x="62" y="14" font-size="10.5" fill="#0E1B3D">KI</text><text x="74" y="72" font-size="10.5" fill="#5A6278">Pb(NO₃)₂</text><text x="74" y="112" font-size="10.5" font-weight="700" fill="#B07D00">yellow PbI₂</text><path d="M72 108L64 106" stroke="#5A6278"/>' +
          '<g filter="url(#tsg-shadow)"><circle cx="160" cy="44" r="9" fill="url(#tsg-ball-red)"/><circle cx="176" cy="44" r="9" fill="url(#tsg-ball)"/><circle cx="212" cy="44" r="9" fill="url(#tsg-ball-gr)"/><circle cx="228" cy="44" r="9" fill="url(#tsg-ball-or)"/>' +
          '<circle cx="160" cy="100" r="9" fill="url(#tsg-ball-red)"/><circle cx="176" cy="100" r="9" fill="url(#tsg-ball-or)"/><circle cx="212" cy="100" r="9" fill="url(#tsg-ball-gr)"/><circle cx="228" cy="100" r="9" fill="url(#tsg-ball)"/></g>' +
          '<g font-size="10.5" font-weight="700" fill="#fff" text-anchor="middle"><text x="160" y="48">A</text><text x="176" y="48">B</text><text x="212" y="48">C</text><text x="228" y="48">D</text><text x="160" y="104">A</text><text x="176" y="104">D</text><text x="212" y="104">C</text><text x="228" y="104">B</text></g>' +
          '<text x="194" y="49" font-size="13" font-weight="800" fill="#0E1B3D" text-anchor="middle">+</text><text x="194" y="105" font-size="13" font-weight="800" fill="#0E1B3D" text-anchor="middle">+</text><path d="M194 58V84" stroke="#0E1B3D" stroke-width="2" marker-end="url(#tsa-navy)"/>' +
          '<text x="194" y="134" font-size="11" font-weight="700" fill="#0E3A8A" text-anchor="middle">partners swap</text></svg>',
        box: ['AB + CD → AD + CB', 'AgNO₃ + KCl → AgCl↓ + KNO₃ (white)', 'Pb(NO₃)₂ + 2KI → PbI₂↓ + 2KNO₃ (yellow)', 'NaOH + HCl → NaCl + H₂O'],
        pts: ['<b>Precipitation</b>: gives an insoluble solid, shown by ↓ or (s).', '<b>Neutralisation</b>: acid + base → salt + water.'] },
      { t: 'Combustion reaction', given: 'A substance burns in oxygen and gives out heat and light',
        fig: '<svg viewBox="0 0 260 150" font-family="Plus Jakarta Sans, sans-serif"><g filter="url(#tsg-shadow)"><path d="M50 110V122C50 128 72 132 100 132S150 128 150 122V110Z" fill="#5A6278"/><ellipse cx="100" cy="110" rx="50" ry="10" fill="url(#tsg-metal)" stroke="#5A6278"/></g>' +
          '<g fill="#3B7BBF" opacity=".9"><path d="M70 106C64 96 68 88 74 78C78 88 82 96 76 106Z"/><path d="M88 106C82 94 86 84 92 72C96 84 100 94 94 106Z"/><path d="M106 106C100 94 104 84 110 72C114 84 118 94 112 106Z"/><path d="M124 106C118 96 122 88 128 78C132 88 136 96 130 106Z"/></g>' +
          '<g fill="#9CC8F0"><path d="M72 104C70 98 72 94 74 90C76 94 78 98 76 104Z"/><path d="M90 104C88 96 90 90 92 86C94 90 96 96 94 104Z"/><path d="M108 104C106 96 108 90 110 86C112 90 114 96 112 104Z"/><path d="M126 104C124 98 126 94 128 90C130 94 132 98 130 104Z"/></g>' +
          '<path d="M14 128H46" stroke="#0E3A8A" stroke-width="2" marker-end="url(#tsa-navy)"/><text x="12" y="146" font-size="10.5" font-weight="700" fill="#0E3A8A">CH₄ + O₂</text>' +
          '<path d="M118 66L150 34" stroke="#5A6278" stroke-width="2" marker-end="url(#tsa-navy)"/><text x="156" y="34" font-size="10.5" font-weight="700" fill="#0E1B3D">CO₂ + H₂O</text>' +
          '<path d="M140 86L176 76" stroke="#FF6B0A" stroke-width="2" marker-end="url(#tsa-or)"/><text x="182" y="80" font-size="10.5" font-weight="700" fill="#C24E00">heat and</text><text x="182" y="93" font-size="10.5" font-weight="700" fill="#C24E00">light</text></svg>',
        box: ['fuel + O₂ → CO₂ + H₂O + heat', 'CH₄ + 2O₂ → CO₂ + 2H₂O (methane)', 'C₃H₈ + 5O₂ → 3CO₂ + 4H₂O (propane)', 'C + O₂ → CO₂ + heat (coal)'],
        pts: ['Methane is the main gas in natural gas and biogas; propane is in LPG.', 'Balance C, then H, then O last.'] },
      { t: 'Exothermic and endothermic', given: 'Reactions grouped by the heat they give out or take in',
        fig: '<svg viewBox="0 0 270 150" font-family="Plus Jakarta Sans, sans-serif">' +
          '<ellipse cx="70" cy="108" rx="40" ry="6" fill="#E8DFC8" stroke="#8A6A3A"/><rect x="30" y="64" width="80" height="44" fill="#F4EEDF"/><ellipse cx="70" cy="64" rx="40" ry="6" fill="#FBF7EE" stroke="#8A6A3A"/>' +
          '<ellipse cx="200" cy="108" rx="40" ry="6" fill="#7DBBE8" stroke="#3B7BBF"/><rect x="160" y="64" width="80" height="44" fill="url(#tsg-water)"/><ellipse cx="200" cy="64" rx="40" ry="6" fill="#CFE8FA" stroke="#5A8BBF"/>' +
          '<rect x="84" y="14" width="7" height="86" rx="3.5" fill="#fff" stroke="#5A6278"/><rect x="86" y="30" width="3" height="70" fill="#C23A3A"/><circle cx="87.5" cy="100" r="5.5" fill="url(#tsg-ball-red)"/>' +
          '<rect x="214" y="14" width="7" height="86" rx="3.5" fill="#fff" stroke="#5A6278"/><rect x="216" y="84" width="3" height="16" fill="#3B7BBF"/><circle cx="217.5" cy="100" r="5.5" fill="url(#tsg-ball)"/>' +
          '<path d="M46 40C42 34 50 30 46 24M60 40C56 34 64 30 60 24" fill="none" stroke="#C23A3A" stroke-width="1.6"/>' +
          '<g fill="url(#tsg-glass)" opacity=".3"><rect x="30" y="44" width="80" height="64"/><rect x="160" y="44" width="80" height="64"/></g>' +
          '<g stroke="#5A6278" stroke-width="1.6" fill="none"><path d="M30 44V108M110 44V108M160 44V108M240 44V108"/><ellipse cx="70" cy="44" rx="40" ry="6"/><ellipse cx="200" cy="44" rx="40" ry="6"/></g>' +
          '<g font-size="11" font-weight="700" text-anchor="middle"><text x="70" y="132" fill="#C23A3A">exothermic: hot</text><text x="200" y="132" fill="#3B7BBF">endothermic: cold</text></g>' +
          '<g font-size="10.5" fill="#0E1B3D" text-anchor="middle"><text x="70" y="147">CaO + water</text><text x="200" y="147">NH₄Cl in water</text></g></svg>',
        head: ['Exothermic (heat out)', 'Endothermic (heat in)'],
        rows: [['every combustion', 'CaCO₃ → CaO + CO₂'], ['respiration', 'NH₄Cl dissolving in water'], ['CaO + H₂O → Ca(OH)₂', 'most decompositions']],
        pts: ['<b>Exo</b> is exit: heat leaves. <b>Endo</b>: heat enters.'] }
    ] },
    { h: 'Part B: Equilibrium and rate of reaction', panels: [
      { t: 'Reversible and irreversible reactions',
        fig: '<svg viewBox="0 0 260 120" font-family="Plus Jakarta Sans, sans-serif"><g filter="url(#tsg-shadow)"><circle cx="24" cy="52" r="8" fill="url(#tsg-ball-grey)"/><circle cx="38" cy="52" r="8" fill="url(#tsg-ball-grey)"/>' +
          '<circle cx="74" cy="52" r="11" fill="#8E5BB8"/><circle cx="94" cy="52" r="11" fill="#8E5BB8"/>' +
          '<circle cx="172" cy="52" r="7" fill="url(#tsg-ball-grey)"/><circle cx="189" cy="52" r="11" fill="#8E5BB8"/><circle cx="218" cy="52" r="7" fill="url(#tsg-ball-grey)"/><circle cx="235" cy="52" r="11" fill="#8E5BB8"/></g>' +
          '<text x="56" y="58" font-size="15" font-weight="800" fill="#0E1B3D" text-anchor="middle">+</text>' +
          '<path d="M120 46H152" stroke="#FF6B0A" stroke-width="2" marker-end="url(#tsa-or)"/><path d="M154 60H122" stroke="#0E3A8A" stroke-width="2" marker-end="url(#tsa-navy)"/>' +
          '<text x="137" y="38" font-size="10.5" fill="#C24E00" text-anchor="middle">forward</text><text x="137" y="76" font-size="10.5" fill="#0E3A8A" text-anchor="middle">backward</text>' +
          '<g font-size="11" font-weight="700" fill="#0E1B3D" text-anchor="middle"><text x="31" y="94">H₂(g)</text><text x="84" y="94">I₂(g)</text><text x="204" y="94">2HI(g)</text></g>' +
          '<text x="130" y="114" font-size="10.5" fill="#5A6278" text-anchor="middle">both ways under the same conditions</text></svg>',
        box: ['H₂(g) + I₂(g) ⇌ 2HI(g)', 'N₂(g) + 3H₂(g) ⇌ 2NH₃(g)'],
        pts: ['<b>Irreversible</b>: one way only, e.g. burning of paper, AgNO₃ + KCl → AgCl + KNO₃.', '<b>Reversible</b>: goes both ways under the same conditions; written with ⇌.'] },
      { t: 'Chemical equilibrium', given: 'In a closed vessel: rate of forward reaction = rate of backward reaction',
        fig: '<svg viewBox="0 0 260 160" font-family="Plus Jakarta Sans, sans-serif"><path d="M40 144V14" stroke="#0E1B3D" stroke-width="2" marker-end="url(#tsa-navy)"/><path d="M38 142H246" stroke="#0E1B3D" stroke-width="2" marker-end="url(#tsa-navy)"/>' +
          '<path d="M150 22V140" stroke="#5A6278" stroke-dasharray="4 3"/><path d="M42 30C80 62 110 82 150 86" fill="none" stroke="#FF6B0A" stroke-width="3"/><path d="M42 136C80 112 110 92 150 86" fill="none" stroke="#0E3A8A" stroke-width="3"/><path d="M150 86H232" stroke="#1F8B5C" stroke-width="3.4"/>' +
          '<g font-size="11" font-weight="700"><text x="62" y="40" fill="#C24E00">forward</text><text x="78" y="134" fill="#0E3A8A">backward</text><text x="166" y="76" fill="#1F8B5C">rates equal</text></g>' +
          '<text x="154" y="28" font-size="10.5" fill="#5A6278">equilibrium</text><text x="48" y="20" font-size="11" font-weight="700" fill="#0E1B3D">rate</text><text x="244" y="157" font-size="11" font-weight="700" fill="#0E1B3D" text-anchor="end">time</text></svg>',
        pts: ['It is a <b>dynamic</b> equilibrium: both reactions go on at the same rate.', 'The concentrations stay constant; they need not be equal.', 'It needs a closed system.'] },
      { t: 'Homogeneous and heterogeneous',
        fig: '<svg viewBox="0 0 260 150" font-family="Plus Jakarta Sans, sans-serif"><rect x="40" y="30" width="120" height="96" rx="10" fill="url(#tsg-glass)" stroke="#5A6278" stroke-width="2" filter="url(#tsg-shadow)"/><rect x="88" y="22" width="24" height="10" rx="2" fill="#5A6278"/>' +
          '<g fill="#F4F1EA" stroke="#9AA3B5"><path d="M50 122L56 108L68 106L74 116L72 122Z"/><path d="M76 122L80 110L92 108L98 122Z"/></g><g fill="#C9CED8" stroke="#5A6278"><path d="M108 122L114 112L126 110L130 122Z"/><path d="M132 122L136 114L146 112L150 122Z"/></g>' +
          '<g filter="url(#tsg-shadow)"><circle cx="70" cy="56" r="5" fill="url(#tsg-ball-red)"/><circle cx="80" cy="56" r="6" fill="#2A2F3A"/><circle cx="90" cy="56" r="5" fill="url(#tsg-ball-red)"/><circle cx="110" cy="80" r="5" fill="url(#tsg-ball-red)"/><circle cx="120" cy="80" r="6" fill="#2A2F3A"/><circle cx="130" cy="80" r="5" fill="url(#tsg-ball-red)"/></g>' +
          '<g font-size="10.5" font-weight="700" text-anchor="middle"><text x="74" y="100" fill="#8A6A3A">CaCO₃</text><text x="129" y="100" fill="#5A6278">CaO</text></g><g font-size="10.5"><text x="170" y="60" fill="#0E1B3D" font-weight="700">CO₂ (gas)</text><text x="170" y="100" fill="#5A6278">solids at</text><text x="170" y="114" fill="#5A6278">the bottom</text></g>' +
          '<path d="M168 56L134 76" fill="none" stroke="#5A6278"/><text x="100" y="146" font-size="10.5" font-weight="700" fill="#0E3A8A" text-anchor="middle">closed vessel</text></svg>',
        head: ['Kind', 'Phases', 'Example'],
        rows: [['Homogeneous', 'all in one phase', 'H₂(g) + I₂(g) ⇌ 2HI(g)'], ['Heterogeneous', 'more than one phase', 'CaCO₃(s) ⇌ CaO(s) + CO₂(g)']],
        pts: ['If CO₂ escapes from an open tube, the reaction goes one way only.'] },
      { t: 'Rate of a reaction and its factors', given: 'Rate: change in concentration of a reactant or product per unit time',
        fig: '<svg viewBox="0 0 270 150" font-family="Plus Jakarta Sans, sans-serif">' +
          '<ellipse cx="70" cy="110" rx="40" ry="6" fill="#7DBBE8" stroke="#3B7BBF"/><rect x="30" y="60" width="80" height="50" fill="url(#tsg-water)"/><ellipse cx="70" cy="60" rx="40" ry="6" fill="#CFE8FA" stroke="#5A8BBF"/>' +
          '<ellipse cx="200" cy="110" rx="40" ry="6" fill="#7DBBE8" stroke="#3B7BBF"/><rect x="160" y="60" width="80" height="50" fill="url(#tsg-water)"/><ellipse cx="200" cy="60" rx="40" ry="6" fill="#CFE8FA" stroke="#5A8BBF"/>' +
          '<g fill="#F4F1EA" stroke="#9AA3B5"><path d="M48 112L52 100L64 98L68 110Z"/><path d="M76 112L82 102L92 104L94 112Z"/></g><g fill="#F4F1EA"><circle cx="176" cy="108" r="2"/><circle cx="184" cy="110" r="2"/><circle cx="192" cy="107" r="2"/><circle cx="200" cy="110" r="2"/><circle cx="208" cy="108" r="2"/><circle cx="216" cy="110" r="2"/><circle cx="224" cy="108" r="2"/></g>' +
          '<g fill="none" stroke="#fff" stroke-width="1.3"><circle cx="58" cy="88" r="2.5"/><circle cx="84" cy="80" r="2.5"/>' +
          '<circle cx="176" cy="94" r="2.5"/><circle cx="188" cy="84" r="2.5"/><circle cx="198" cy="96" r="2.5"/><circle cx="210" cy="78" r="2.5"/><circle cx="222" cy="92" r="2.5"/><circle cx="182" cy="70" r="2.5"/><circle cx="216" cy="68" r="2.5"/><circle cx="196" cy="74" r="2.5"/></g>' +
          '<g fill="url(#tsg-glass)" opacity=".3"><rect x="30" y="40" width="80" height="70"/><rect x="160" y="40" width="80" height="70"/></g>' +
          '<g stroke="#5A6278" stroke-width="1.6" fill="none"><path d="M30 40V110M110 40V110M160 40V110M240 40V110"/><ellipse cx="70" cy="40" rx="40" ry="6"/><ellipse cx="200" cy="40" rx="40" ry="6"/></g>' +
          '<text x="135" y="22" font-size="10.5" fill="#0E3A8A" text-anchor="middle">CaCO₃ in dilute HCl</text>' +
          '<g font-size="11" font-weight="700" text-anchor="middle"><text x="70" y="134" fill="#5A6278">marble chips</text><text x="200" y="134" fill="#C24E00">powder</text></g><g font-size="10.5" fill="#0E1B3D" text-anchor="middle"><text x="70" y="148">slower</text><text x="200" y="148">faster: more surface</text></g></svg>',
        head: ['Factor', 'Rate goes up when'],
        rows: [['Nature of reactants', 'more reactive (Na with water is violent)'], ['Concentration', 'reactants are more concentrated'], ['Temperature', 'temperature rises (pressure cooker)'], ['Pressure', 'pressure rises (gases only)'], ['Surface area', 'solid is powdered'], ['Catalyst', 'one is added (MnO₂ with KClO₃)']],
        pts: ['A <b>catalyst</b> changes the rate and is not used up.'] }
    ] },
    { h: 'Part C: Ionic product of water and pH', panels: [
      { t: 'Ionic product of water',
        fig: '<svg viewBox="0 0 260 120" font-family="Plus Jakarta Sans, sans-serif"><text x="130" y="18" font-size="10.5" fill="#0E3A8A" text-anchor="middle">pure water: [H⁺] = [OH⁻] = 1 × 10⁻⁷ mol L⁻¹</text>' +
          '<g filter="url(#tsg-shadow)"><circle cx="24" cy="72" r="8" fill="url(#tsg-ball-grey)"/><circle cx="56" cy="72" r="8" fill="url(#tsg-ball-grey)"/><circle cx="40" cy="58" r="14" fill="url(#tsg-ball-red)"/>' +
          '<circle cx="140" cy="62" r="8" fill="url(#tsg-ball-grey)"/><circle cx="190" cy="58" r="14" fill="url(#tsg-ball-red)"/><circle cx="208" cy="72" r="8" fill="url(#tsg-ball-grey)"/></g>' +
          '<path d="M84 56H116" stroke="#0E1B3D" stroke-width="2" marker-end="url(#tsa-navy)"/><path d="M118 70H86" stroke="#0E1B3D" stroke-width="2" marker-end="url(#tsa-navy)"/>' +
          '<text x="164" y="68" font-size="15" font-weight="800" fill="#0E1B3D" text-anchor="middle">+</text>' +
          '<g font-size="11" font-weight="700" text-anchor="middle"><text x="40" y="104" fill="#0E1B3D">H₂O</text><text x="140" y="104" fill="#C23A3A">H⁺</text><text x="196" y="104" fill="#0E3A8A">OH⁻</text></g></svg>',
        box: ['H₂O ⇌ H⁺ + OH⁻', '$K_{w} = [\\text{H}^{+}][\\text{OH}^{-}] = 1 \\times 10^{-14}$ at 25 °C'],
        pts: ['Water ionises only to a very small extent.', 'In pure water the two ion concentrations are equal.'] },
      { t: 'The pH scale', wide: true, given: 'Introduced by S.P.L. Sørensen',
        fig: '<svg viewBox="0 0 320 130" font-family="Plus Jakarta Sans, sans-serif"><defs><linearGradient id="u10-g1" x1="0" x2="1"><stop offset="0" stop-color="#C23A3A"/><stop offset=".25" stop-color="#FF6B0A"/><stop offset=".4" stop-color="#F2C230"/><stop offset=".5" stop-color="#1F8B5C"/><stop offset=".75" stop-color="#2F6FD0"/><stop offset="1" stop-color="#5B2E8A"/></linearGradient></defs>' +
          '<rect x="20" y="50" width="280" height="20" rx="4" fill="url(#u10-g1)" filter="url(#tsg-shadow)"/><rect x="20" y="50" width="280" height="7" rx="3" fill="#fff" opacity=".25"/>' +
          '<g font-size="10.5" fill="#0E1B3D" text-anchor="middle"><text x="20" y="84">0</text><text x="60" y="84">2</text><text x="100" y="84">4</text><text x="140" y="84">6</text><text x="160" y="84">7</text><text x="180" y="84">8</text><text x="220" y="84">10</text><text x="260" y="84">12</text><text x="300" y="84">14</text></g>' +
          '<g stroke="#0E1B3D" stroke-width="1.4"><path d="M60 22V50"/><path d="M100 40V50"/><path d="M160 22V50"/><path d="M230 40V50"/><path d="M168 70V94"/></g>' +
          '<g font-size="10.5" text-anchor="middle"><text x="60" y="18" fill="#C23A3A">gastric juice</text><text x="100" y="36" fill="#C24E00">tomato juice</text><text x="160" y="18" fill="#1F8B5C">pure water</text><text x="230" y="36" fill="#2F6FD0">milk of magnesia</text><text x="176" y="104" fill="#0E1B3D">blood 7.35 to 7.45</text></g>' +
          '<g font-size="11" font-weight="700" text-anchor="middle"><text x="70" y="122" fill="#C23A3A">acidic</text><text x="160" y="122" fill="#1F8B5C">neutral</text><text x="260" y="122" fill="#2F6FD0">basic</text></g></svg>',
        cap: 'The places marked are approximate.',
        box: ['$\\text{pH} = -\\log_{10}[\\text{H}^{+}]$', '$\\text{pOH} = -\\log_{10}[\\text{OH}^{-}]$', '$\\text{pH} + \\text{pOH} = 14$ (25 °C)'],
        pts: ['[H⁺] = 1 × 10⁻³ M gives pH 3. [OH⁻] = 1 × 10⁻³ M gives pOH 3, so pH 11.', '[H⁺] = 2 × 10⁻³ M: pH = 3 − log 2 = 3 − 0.3010 = 2.699.', 'Below 7 acidic, 7 neutral, above 7 basic. One pH step is a tenfold change in [H⁺].'] },
      { t: 'pH in everyday life',
        head: ['Where', 'What happens'],
        rows: [['Stomach', 'gastric juice is strongly acidic (about pH 2); antacids such as milk of magnesia neutralise extra acid'], ['Blood', 'kept between pH 7.35 and 7.45'], ['Mouth', 'tooth decay starts when pH falls below about 5.5'], ['Soil', 'each crop grows best in soil of a suitable pH'], ['Rain', 'rain with pH below 5.6 is acid rain']],
        pts: ['Logs to know: log 2 = 0.3010, log 3 = 0.4771, log 4 = 0.6021, log 5 = 0.6990.'] }
    ] }
  ],
  tricks: [
    'Many in, one out: combination. One in, many out: decomposition.',
    'Heat, current, light: thermal, electrolytic and photo decomposition.',
    'A + BC: one element swaps in (single). AB + CD: partners swap (double).',
    'If [H⁺] = 1 × 10⁻ⁿ, then pH = n; for a base find pOH first, then pH = 14 − pOH.',
    'Exo is exit: heat leaves the reaction.'
  ],
  tips: [
    'Name the type and balance the equation: an unbalanced equation loses marks.',
    'For a displacement question, check the activity series before you say whether a reaction happens.',
    'Learn the two precipitates by colour: silver chloride white, lead iodide yellow.',
    'Show every step of a pH sum: write [H⁺], take the log, then the answer to two or three decimal places.',
    'For equilibrium, say “rates are equal” and “dynamic”, and give one homogeneous and one heterogeneous example.'
  ],
  mist: [
    'Writing Cu + 2HCl → CuCl₂ + H₂; copper does not displace hydrogen.',
    'Calling Zn + CuSO₄ a double displacement, or saying the solution turns green.',
    'Saying the reactions stop at equilibrium, or that the concentrations become equal.',
    'Saying a catalyst is used up, or that a lump reacts faster than a powder.',
    'Taking the [OH⁻] value as the pH of a base; find pOH first.',
    'Writing KClO₃ → KCl + O₂ without balancing it.'
  ]
};
