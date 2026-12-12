/* Science Studio (TN Class 10), Unit 3: Thermal Physics. Data for tnscience10_core.js. */
(function () {
  'use strict';
  var SUP = { '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹', '-': '⁻' };
  function fm(x, d) { var p = Math.pow(10, d == null ? 2 : d), v = Math.round(x * p) / p; if (v === 0) v = 0; return String(v).replace('-', '−'); }
  function sup(n) { return String(n).split('').map(function (c) { return SUP[c] || c; }).join(''); }
  function sci(x, d) { if (x === 0) return '0'; var e = Math.floor(Math.log(Math.abs(x)) / Math.LN10), m = x / Math.pow(10, e); if (Math.abs(m) >= 9.995) { m /= 10; e += 1; } return fm(m, d == null ? 2 : d) + ' × 10' + sup(e); }
  var F = 'font-family="Plus Jakarta Sans, sans-serif"';

  var FIG_SCALES = '<svg viewBox="0 0 540 290" xmlns="http://www.w3.org/2000/svg" ' + F + ' font-size="13">' +
    '<rect x="1" y="1" width="538" height="288" rx="12" fill="#FBF7EE" stroke="#E8DFC8"/>' +
    '<text x="16" y="24" fill="#0E3A8A" font-weight="700" font-size="14">Three scales, three fixed points</text>' +
    '<g fill="#0E1B3D" font-weight="700" text-anchor="middle"><text x="200" y="50">Celsius</text><text x="320" y="50">Kelvin</text><text x="440" y="50">Fahrenheit</text></g>' +
    '<g stroke="#5A6278" stroke-dasharray="4 4"><line x1="120" y1="80" x2="525" y2="80"/><line x1="120" y1="140" x2="525" y2="140"/><line x1="120" y1="220" x2="525" y2="220"/></g>' +
    '<g fill="#fff" stroke="#0E1B3D" stroke-width="1.5"><rect x="174" y="62" width="12" height="178" rx="6"/><rect x="294" y="62" width="12" height="178" rx="6"/><rect x="414" y="62" width="12" height="178" rx="6"/></g>' +
    '<g fill="#FF6B0A"><rect x="177" y="140" width="6" height="100"/><rect x="297" y="140" width="6" height="100"/><rect x="417" y="140" width="6" height="100"/><circle cx="180" cy="250" r="11"/><circle cx="300" cy="250" r="11"/><circle cx="420" cy="250" r="11"/></g>' +
    '<g fill="#0E1B3D" font-size="12"><text x="16" y="84">steam point</text><text x="16" y="144">ice point</text><text x="16" y="224">absolute zero</text></g>' +
    '<g fill="#0E3A8A" font-weight="700" font-size="12"><text x="194" y="75">100 °C</text><text x="314" y="75">373 K</text><text x="434" y="75">212 °F</text>' +
    '<text x="194" y="135">0 °C</text><text x="314" y="135">273 K</text><text x="434" y="135">32 °F</text>' +
    '<text x="194" y="215">−273 °C</text><text x="314" y="215">0 K</text><text x="434" y="215">about −460 °F</text></g>' +
    '<text x="16" y="280" fill="#5A6278" font-size="12">T (K) = t (°C) + 273        °F = (9/5) × °C + 32</text></svg>';

  var FIG_EXPAND = '<svg viewBox="0 0 540 260" xmlns="http://www.w3.org/2000/svg" ' + F + ' font-size="12">' +
    '<rect x="1" y="1" width="538" height="258" rx="12" fill="#FBF7EE" stroke="#E8DFC8"/>' +
    '<g fill="#0E3A8A" font-weight="700" font-size="13"><text x="20" y="28">Linear: length</text><text x="200" y="28">Superficial: area</text><text x="380" y="28">Cubical: volume</text></g>' +
    '<rect x="22" y="70" width="110" height="14" fill="#0E3A8A"/><text x="22" y="62" fill="#5A6278">before: length L₀</text>' +
    '<rect x="22" y="122" width="135" height="14" fill="#FF6B0A"/><text x="22" y="114" fill="#5A6278">after heating</text>' +
    '<line x1="132" y1="142" x2="157" y2="142" stroke="#0E1B3D" stroke-width="1.5"/><line x1="132" y1="138" x2="132" y2="146" stroke="#0E1B3D"/><line x1="157" y1="138" x2="157" y2="146" stroke="#0E1B3D"/><text x="134" y="160" fill="#0E1B3D" font-weight="700">ΔL</text>' +
    '<rect x="205" y="55" width="96" height="96" fill="none" stroke="#FF6B0A" stroke-width="2" stroke-dasharray="5 4"/><rect x="205" y="55" width="80" height="80" fill="#0E3A8A" fill-opacity=".85"/>' +
    '<text x="226" y="100" fill="#fff" font-weight="700">A₀</text><text x="205" y="170" fill="#5A6278">dashed: A₀ + ΔA</text>' +
    '<g fill="#0E3A8A" fill-opacity=".85"><polygon points="395,85 455,85 455,145 395,145"/><polygon points="395,85 415,65 475,65 455,85" fill-opacity=".6"/><polygon points="455,85 475,65 475,125 455,145" fill-opacity=".45"/></g>' +
    '<g fill="none" stroke="#FF6B0A" stroke-width="2" stroke-dasharray="5 4"><polyline points="395,145 395,73 467,73 467,145 395,145"/><polyline points="395,73 419,49 491,49 467,73"/><polyline points="491,49 491,121 467,145"/></g>' +
    '<text x="415" y="120" fill="#fff" font-weight="700">V₀</text><text x="385" y="170" fill="#5A6278">dashed: V₀ + ΔV</text>' +
    '<g fill="#0E1B3D" font-weight="700" font-size="12"><text x="20" y="205">ΔL / L₀ = αL × ΔT</text><text x="200" y="205">ΔA / A₀ = αA × ΔT</text><text x="380" y="205">ΔV / V₀ = αV × ΔT</text></g>' +
    '<text x="20" y="240" fill="#5A6278">Each coefficient of expansion has the unit K⁻¹.</text></svg>';

  var FIG_FLASK = '<svg viewBox="0 0 520 300" xmlns="http://www.w3.org/2000/svg" ' + F + ' font-size="12">' +
    '<rect x="1" y="1" width="518" height="298" rx="12" fill="#FBF7EE" stroke="#E8DFC8"/>' +
    '<text x="16" y="24" fill="#0E3A8A" font-weight="700" font-size="14">Real and apparent expansion of a liquid</text>' +
    '<circle cx="150" cy="200" r="58" fill="#FF6B0A" fill-opacity=".25" stroke="#0E1B3D" stroke-width="2"/>' +
    '<rect x="143" y="50" width="14" height="96" fill="#fff" stroke="#0E1B3D" stroke-width="2"/>' +
    '<rect x="145" y="120" width="10" height="30" fill="#FF6B0A" fill-opacity=".55"/>' +
    '<g stroke="#0E1B3D" stroke-width="1.5"><line x1="157" y1="80" x2="210" y2="80"/><line x1="157" y1="120" x2="210" y2="120"/><line x1="157" y1="134" x2="210" y2="134"/></g>' +
    '<g font-weight="700"><text x="214" y="84" fill="#1F8B5C">L₃: final level (risen)</text><text x="214" y="122" fill="#0E3A8A">L₁: level at the start</text><text x="214" y="140" fill="#C23A3A">L₂: level dips first</text></g>' +
    '<text x="22" y="200" fill="#0E1B3D">coloured</text><text x="30" y="214" fill="#0E1B3D">water</text><text x="102" y="160" fill="#5A6278">flask</text><text x="56" y="64" fill="#5A6278">narrow tube</text>' +
    '<path d="M150 268 C138 280 140 292 150 296 C160 292 162 280 150 268 z" fill="#FF6B0A"/><text x="170" y="292" fill="#5A6278">heat</text>' +
    '<g fill="#0E1B3D"><text x="300" y="190">Apparent expansion = L₃ − L₁</text><text x="300" y="212">Real expansion = L₃ − L₂</text><text x="300" y="234">Expansion of the flask = L₁ − L₂</text></g>' +
    '<text x="300" y="262" fill="#5A6278">Real = apparent + flask’s share</text></svg>';

  /* Boyle (P against V) and Charles (V against t in °C) */
  var FIG_GAS = '<svg viewBox="0 0 540 270" xmlns="http://www.w3.org/2000/svg" ' + F + ' font-size="12">' +
    '<rect x="1" y="1" width="538" height="268" rx="12" fill="#FBF7EE" stroke="#E8DFC8"/>' +
    '<text x="20" y="26" fill="#0E3A8A" font-weight="700" font-size="13">Boyle’s law (T fixed)</text><text x="290" y="26" fill="#0E3A8A" font-weight="700" font-size="13">Charles’s law (P fixed)</text>' +
    '<g stroke="#0E1B3D" stroke-width="1.5"><line x1="50" y1="220" x2="250" y2="220"/><line x1="50" y1="220" x2="50" y2="45"/></g>' +
    '<path d="M68 56 C80 110 100 150 130 170 C160 188 200 198 240 203" fill="none" stroke="#FF6B0A" stroke-width="2.5"/>' +
    '<g fill="#0E1B3D"><text x="236" y="238">V</text><text x="32" y="52">P</text><text x="110" y="120">PV = constant</text><text x="58" y="258" fill="#5A6278">P falls as V grows: a curve</text></g>' +
    '<g stroke="#0E1B3D" stroke-width="1.5"><line x1="290" y1="220" x2="525" y2="220"/><line x1="420" y1="220" x2="420" y2="45"/></g>' +
    '<line x1="300" y1="220" x2="420" y2="150" stroke="#FF6B0A" stroke-width="2" stroke-dasharray="5 4"/><line x1="420" y1="150" x2="510" y2="97" stroke="#FF6B0A" stroke-width="2.5"/>' +
    '<circle cx="300" cy="220" r="4" fill="#C23A3A"/><text x="286" y="238" fill="#C23A3A" font-weight="700">−273 °C</text><text x="412" y="238" fill="#0E1B3D">0 °C</text><text x="502" y="238" fill="#0E1B3D">t</text><text x="404" y="52" fill="#0E1B3D">V</text>' +
    '<text x="440" y="178" fill="#0E1B3D">V/T = constant</text><text x="290" y="258" fill="#5A6278">a straight line through 0 K</text></svg>';

  window.TS10 = {
    id: 'u3', name: 'TN Class 10 Science',
    lead: 'Thermal Physics explains what temperature really measures, why heat always flows from hot to cold, why rails, bridges and liquids grow when they are heated, and how the pressure, volume and temperature of a gas are tied together. It ends with the ideal gas equation, $PV = \\mu RT$, which joins Boyle’s, Charles’s and Avogadro’s laws into one. Learn the definitions and the three gas laws word for word, practise the kelvin conversion until it is automatic, and work the expansion and gas problems in the labs.',
    path: [
      ['Temperature and its scales', 'Learn what temperature and heat are, the kelvin as the SI unit, and convert between Celsius, kelvin and Fahrenheit in the temperature lab.'],
      ['Heat flow and equilibrium', 'Learn the characteristics of heat transfer and the meaning of thermal equilibrium, with an everyday example of each.'],
      ['Expansion of solids', 'Learn linear, superficial and cubical expansion, their equations and the unit K⁻¹. Work the expansion lab and the sorting lab.'],
      ['Expansion of liquids', 'Learn real and apparent expansion with the flask experiment and the levels L₁, L₂ and L₃. Do the order lab.'],
      ['Gas laws and the ideal gas', 'State Boyle’s, Charles’s and Avogadro’s laws, draw their graphs, then derive $PV = \\mu RT$ and use it in the gas lab.'],
      ['Practise and revise', 'Answer every practice question on paper, check the model answers, and go through the memory cards twice.']
    ],
    cold: [
      ['Kelvin', 'SI unit of temperature. T (K) = t (°C) + 273. Absolute zero is 0 K = −273 °C.'],
      ['Heat flow', 'Heat always flows from a body at higher temperature to a body at lower temperature, until both reach the same temperature (thermal equilibrium).'],
      ['Expansion equations', 'ΔL/L₀ = αL ΔT, ΔA/A₀ = αA ΔT, ΔV/V₀ = αV ΔT. Each coefficient has the unit K⁻¹.'],
      ['Real and apparent', 'Real expansion of a liquid = apparent expansion + expansion of the container. Real is always the larger.'],
      ['Three gas laws', 'Boyle: PV constant (T fixed). Charles: V/T constant (P fixed). Avogadro: V/n constant (P and T fixed).'],
      ['Ideal gas equation', 'PV = μRT, with R = 8.31 J mol⁻¹ K⁻¹; also PV = NkT, with k = 1.38 × 10⁻²³ J K⁻¹ and R = NA k.']
    ],
    topics: [
      {
        id: 'temp', icon: '🌡️', name: 'Temperature and its scales', sec: 'Temperature (the opening section of the unit)',
        idea: '<p><b>Temperature</b> tells us how hot or cold a body is. It is a measure of the average kinetic energy of the molecules in the body: the faster they jiggle, the higher the temperature. It is measured with a thermometer. The <b>SI unit of temperature is the kelvin (K)</b>; we also use the degree Celsius (°C) and, in some countries, the degree Fahrenheit (°F).</p><p>One <b>kelvin</b> is defined as 1/273.16 of the temperature of the <b>triple point of water</b> (the one temperature and pressure at which ice, water and water vapour can all exist together). The kelvin scale starts at <b>absolute zero</b>, 0 K, which is −273 °C. Nothing can be colder. A change of 1 K is the same size as a change of 1 °C, so to convert you only shift the zero: $T = t + 273$.</p><p>The Fahrenheit scale puts the ice point at 32 °F and the steam point at 212 °F, so 100 Celsius degrees match 180 Fahrenheit degrees: $F = \\frac{9}{5}C + 32$. The two scales read the same number at −40.</p>',
        fig: FIG_SCALES,
        cap: 'The ice point, the steam point and absolute zero on the Celsius, kelvin and Fahrenheit scales. Kelvin and Celsius degrees are the same size; only the zero is shifted by 273.',
        f: [['Temperature', 'degree of hotness or coldness of a body; SI unit kelvin (K)'], ['One kelvin', '1/273.16 of the temperature of the triple point of water'], ['Absolute zero', '0 K = −273 °C, the lowest possible temperature'], ['$T = t + 273$', 'kelvin from Celsius (and $t = T - 273$ back again)'], ['$F = \\frac{9}{5}C + 32$', 'Fahrenheit from Celsius; $C = \\frac{5}{9}(F - 32)$']],
        ex: [
          ['Convert (i) 27 °C into kelvin and (ii) 373 K into degree Celsius.', '(i) T = t + 273 = 27 + 273 = <b>300 K</b>.<br>(ii) t = T − 273 = 373 − 273 = <b>100 °C</b> (the steam point).'],
          ['A doctor reads a body temperature of 98.6 °F. Express it in °C and in K.', 'C = (5/9)(F − 32) = (5/9)(98.6 − 32) = (5/9)(66.6) = <b>37 °C</b>.<br>T = 37 + 273 = <b>310 K</b>.'],
          ['At what temperature do the Celsius and Fahrenheit scales give the same reading?', 'Put F = C = x in F = (9/5)C + 32: x = (9/5)x + 32, so −(4/5)x = 32 and x = <b>−40</b>. So −40 °C = −40 °F.']
        ],
        rules: [['Add 273 to go to kelvin.', 'Subtract 273 to come back to Celsius. A kelvin reading is never negative.'], ['A temperature difference is the same in K and °C.', 'A rise of 50 °C is a rise of 50 K, so ΔT needs no 273.']],
        hooks: [['K is for “keep it positive”', 'The kelvin scale starts at absolute zero, so there are no negative kelvin values.'], ['Nine fifths and thirty-two', 'Celsius to Fahrenheit: multiply by 9/5, then add 32.']],
        mist: ['Writing “°K”: the unit is just K (kelvin), without the degree sign.', 'Adding 273 to a temperature difference: ΔT in K equals ΔT in °C.', 'Using Celsius values in the gas laws; always change to kelvin first.'],
        board: 'Part I asks the SI unit of temperature, absolute zero, or a quick conversion (for example 0 °C in kelvin). Part II asks you to define one kelvin or to convert a reading between scales.',
        ask: ['SI unit of temperature', 'Define one kelvin', 'Convert 27 °C into kelvin', 'Value of absolute zero in °C', 'Where Celsius and Fahrenheit meet'],
        lab: 'tconv'
      },
      {
        id: 'heat', icon: '🔥', name: 'Heat and thermal equilibrium', sec: 'Heat, characteristics of heat energy transfer, thermal equilibrium',
        idea: '<p><b>Heat</b> is a form of energy, the energy that is transferred from one body to another because of a <b>difference in temperature</b>. Its SI unit is the <b>joule (J)</b>; the older unit, the <b>calorie</b>, is the heat needed to raise the temperature of 1 g of water by 1 °C, and 1 calorie is about 4.186 J (often rounded to 4.2 J). Temperature and heat are not the same: temperature is how hot a body is, heat is energy on the move.</p><p>Heat energy transfer follows simple rules. Heat always flows from a body at a <b>higher temperature</b> to a body at a <b>lower temperature</b>, never the other way by itself. When a hot and a cold body touch, the hot one loses heat and cools, the cold one gains heat and warms. When heat is given to a body it can do three things: <b>raise its temperature</b>, <b>expand it</b>, or <b>change its state</b> (melt or boil it).</p><p>When the two bodies reach the <b>same temperature</b>, the flow stops. Two or more bodies are in <b>thermal equilibrium</b> when there is no net flow of heat between them, which happens exactly when they are at the same temperature. A thermometer works because it comes into thermal equilibrium with your body.</p>',
        f: [['Heat', 'energy transferred because of a temperature difference; SI unit joule (J)'], ['Calorie', 'heat that raises 1 g of water by 1 °C; 1 cal ≈ 4.186 J'], ['Direction of flow', 'from higher temperature to lower temperature'], ['Thermal equilibrium', 'no net flow of heat between bodies; they are at the same temperature'], ['Effects of heat', 'rise in temperature, expansion, change of state']],
        ex: [
          ['A hot iron ball at 90 °C is dropped into a bucket of water at 30 °C. Describe the heat flow and say when it stops.', 'Heat flows <b>from the ball to the water</b>, because the ball is at the higher temperature. The ball cools and the water warms. The flow stops when both reach the <b>same final temperature</b> (somewhere between 30 °C and 90 °C): they are then in <b>thermal equilibrium</b>.'],
          ['Why should you wait a minute before reading a clinical thermometer?', 'The thermometer must reach <b>thermal equilibrium</b> with the body. Until its temperature equals the body’s, heat keeps flowing into it and the reading keeps rising.']
        ],
        rules: [['Heat moves downhill in temperature.', 'Not from more heat to less heat: a big cool lake can still receive heat from a small hot stone.'], ['Same temperature means no net flow.', 'Bodies in thermal equilibrium can have different masses and different heat content.']],
        hooks: [['Hot gives, cold takes', 'Heat leaves the hotter body and enters the colder one until they match.'], ['TEC: temperature, expansion, change of state', 'The three effects of heat on a body.']],
        mist: ['Saying heat and temperature are the same thing.', 'Saying heat flows from the body with more heat to the body with less: the rule is about temperature.', 'Thinking bodies in equilibrium must have equal heat energy.'],
        board: 'Part I asks the direction of heat flow or the SI unit of heat. Part II asks you to define thermal equilibrium or list the characteristics of heat energy transfer.',
        ask: ['SI unit of heat', 'Define thermal equilibrium', 'Characteristics of heat energy transfer', 'Difference between heat and temperature']
      },
      {
        id: 'solids', icon: '🛤️', name: 'Thermal expansion of solids', sec: 'Thermal expansion: linear, superficial and cubical expansion',
        idea: '<p>When a solid is heated, its particles vibrate more strongly and push one another a little farther apart, so the solid <b>expands</b>. This is <b>thermal expansion</b>. It is small, but it matters: railway lines, bridges and power cables are built to allow for it.</p><p>There are three kinds. <b>Linear expansion</b> is the increase in length (a rod, a rail, a wire). <b>Superficial expansion</b> is the increase in area (a plate, a sheet). <b>Cubical expansion</b> is the increase in volume (a block, a ball). In each case the fractional increase is proportional to the rise in temperature:</p><p style="text-align:center">$\\frac{\\Delta L}{L_0} = \\alpha_L \\Delta T$, $\\frac{\\Delta A}{A_0} = \\alpha_A \\Delta T$, $\\frac{\\Delta V}{V_0} = \\alpha_V \\Delta T$</p><p>Here $L_0$, $A_0$ and $V_0$ are the original length, area and volume, ΔL, ΔA and ΔV the increases, and ΔT the rise in temperature. The constants $\\alpha_L$, $\\alpha_A$ and $\\alpha_V$ are the <b>coefficients of linear, superficial and cubical expansion</b>. Each is the increase per unit original size per kelvin, so the <b>unit is K⁻¹</b>. They depend on the material: for example about 1.2 × 10⁻⁵ K⁻¹ (linear) for steel and about 2.4 × 10⁻⁵ K⁻¹ for aluminium.</p>',
        fig: FIG_EXPAND,
        cap: 'Linear expansion (a rod gets longer), superficial expansion (a plate gets a larger area) and cubical expansion (a block gets a larger volume). The dashed outlines show the size after heating, exaggerated so you can see it.',
        f: [['Linear expansion', '$\\frac{\\Delta L}{L_0} = \\alpha_L \\Delta T$: increase in length'], ['Superficial expansion', '$\\frac{\\Delta A}{A_0} = \\alpha_A \\Delta T$: increase in area'], ['Cubical expansion', '$\\frac{\\Delta V}{V_0} = \\alpha_V \\Delta T$: increase in volume'], ['Coefficient of linear expansion', 'increase in length per unit original length per kelvin rise; unit K⁻¹'], ['Coefficient of cubical expansion', 'increase in volume per unit original volume per kelvin rise; unit K⁻¹'], ['Uses', 'gaps in rails, expansion joints in bridges, slack in overhead wires']],
        ex: [
          ['A steel rail is 10 m long at 25 °C. By how much does it lengthen on a hot day at 65 °C? (αL for steel = 1.2 × 10⁻⁵ K⁻¹)', 'ΔT = 65 − 25 = 40 °C = 40 K.<br>ΔL = L₀ αL ΔT = 10 × 1.2 × 10⁻⁵ × 40 = 4.8 × 10⁻³ m = <b>4.8 mm</b>.<br>That is why a small gap is left between two rails.'],
          ['A brass plate has an area of 0.5 m² at 300 K. It is heated to 400 K. Find the increase in area and the new area. (αA = 3.8 × 10⁻⁵ K⁻¹)', 'ΔT = 400 − 300 = 100 K.<br>ΔA = A₀ αA ΔT = 0.5 × 3.8 × 10⁻⁵ × 100 = 1.9 × 10⁻³ m².<br>New area = 0.5 + 0.0019 = <b>0.5019 m²</b>.'],
          ['The volume of an aluminium block is 2000 cm³. When heated through 80 K, its volume increases by 11.52 cm³. Find its coefficient of cubical expansion.', 'αV = ΔV / (V₀ ΔT) = 11.52 / (2000 × 80) = 11.52 / 160 000 = <b>7.2 × 10⁻⁵ K⁻¹</b>.']
        ],
        rules: [['Divide by the original size.', 'Use L₀, A₀ or V₀ (before heating), not the new size.'], ['ΔT is a difference.', 'It is the same in K and °C; never add 273 to it.']],
        hooks: [['L, A, V: line, area, volume', 'Linear, superficial (surface) and cubical expansion, in that order of dimensions.'], ['Gaps save tracks', 'Rails, bridges and concrete roads have gaps because things grow when hot.']],
        mist: ['Giving the unit of α as °C or K: it is per kelvin, K⁻¹.', 'Dividing by the final length instead of the original length.', 'Confusing superficial (area) with cubical (volume) expansion.'],
        board: 'Part II asks you to define a coefficient of expansion with its unit. Part III asks you to explain linear, superficial and cubical expansion with their equations, or a short problem that finds α, ΔL or a final temperature.',
        ask: ['Unit of coefficient of linear expansion', 'Define coefficient of cubical expansion', 'Explain the three kinds of expansion', 'Find the final temperature of a heated plate', 'Why are gaps left in rails?'],
        lab: 'expand'
      },
      {
        id: 'liquids', icon: '🧪', name: 'Expansion of liquids: real and apparent', sec: 'Expansion of liquids (real and apparent expansion) and of gases',
        idea: '<p>Liquids have no fixed shape, so only their <b>volume</b> expansion matters, and they must be heated in a container. The trouble is that the container expands too. So we see two kinds of expansion.</p><p><b>Apparent expansion</b> is the expansion we <b>see</b>, without allowing for the expansion of the container. <b>Real expansion</b> is the <b>true</b> increase in the volume of the liquid. Since the container also grows, the real expansion is always more than the apparent expansion: <b>real expansion = apparent expansion + expansion of the container</b>.</p><p>The flask experiment shows this. Fill a flask fitted with a narrow tube with coloured water and mark the level, L₁. Heat the flask. The level first <b>falls</b> to L₂, because the flask gets the heat first and expands before the water does. Then the water warms and expands, and the level <b>rises</b> to L₃. The rise from L₁ to L₃ is the apparent expansion; the rise from L₂ to L₃ is the real expansion. The coefficient of real expansion is the true rise in volume per unit volume per kelvin, and the coefficient of apparent expansion is the observed rise per unit volume per kelvin; both are in K⁻¹.</p><p><b>Gases</b> expand far more than liquids, and liquids more than solids, for the same rise in temperature. How a gas expands depends on its pressure too, which is why gases get laws of their own.</p>',
        fig: FIG_FLASK,
        cap: 'The flask experiment. The level starts at L₁, dips to L₂ as the flask expands first, then rises to L₃ as the water expands. Apparent expansion is L₁ to L₃; real expansion is L₂ to L₃.',
        f: [['Apparent expansion', 'expansion of a liquid as seen, not allowing for the container’s expansion'], ['Real expansion', 'the true increase in volume of the liquid'], ['Relation', 'real expansion = apparent expansion + expansion of the container'], ['Coefficient of real expansion', 'true rise in volume per unit volume per kelvin; unit K⁻¹'], ['Coefficient of apparent expansion', 'observed rise in volume per unit volume per kelvin; unit K⁻¹'], ['Order of expansion', 'gases expand most, then liquids, then solids']],
        ex: [
          ['In the flask experiment the readings on the tube are L₁ = 20 cm³ (start), L₂ = 19.6 cm³ (dip) and L₃ = 23.4 cm³ (final). Find the apparent expansion, the real expansion and the expansion of the flask.', 'Apparent expansion = L₃ − L₁ = 23.4 − 20 = <b>3.4 cm³</b>.<br>Real expansion = L₃ − L₂ = 23.4 − 19.6 = <b>3.8 cm³</b>.<br>Expansion of the flask = L₁ − L₂ = 20 − 19.6 = <b>0.4 cm³</b>. Check: 3.4 + 0.4 = 3.8.'],
          ['Why does the level of coloured water in the flask fall at first when it is heated?', 'The heat reaches the <b>flask</b> first. The flask expands and its capacity increases before the water has warmed, so the water level <b>drops</b> a little. Only then does the water expand and the level rise.']
        ],
        rules: [['Real is bigger than apparent.', 'Because the container expands too; the difference is the container’s expansion.'], ['Measure apparent from L₁, real from L₂.', 'Both end at the final level L₃.']],
        hooks: [['Real = Apparent + Container', 'R = A + C: “Really, Always Count the container.”'], ['Dip, then rise', 'Flask first, liquid second.']],
        mist: ['Saying the liquid contracts when the level first falls; it is the flask that expands.', 'Swapping real and apparent: real expansion is the larger one.', 'Measuring real expansion from L₁ instead of L₂.'],
        board: 'Part I asks why the level first falls, or which expands most. Part III and Part IV ask you to distinguish real and apparent expansion, or to describe the experiment with a labelled diagram.',
        ask: ['Define real expansion', 'Define apparent expansion', 'Why does the level fall first?', 'Describe the experiment with a diagram', 'Which expands most: solid, liquid or gas?'],
        lab: 'realapp'
      },
      {
        id: 'gaslaws', icon: '🎈', name: 'The fundamental laws of gases', sec: 'Fundamental laws of gases: Boyle’s, Charles’s and Avogadro’s laws',
        idea: '<p>The state of a fixed amount of gas is described by its <b>pressure P</b>, <b>volume V</b> and <b>temperature T</b>. Three laws, each found by keeping some quantities fixed, connect them.</p><p><b>Boyle’s law</b>: when the temperature of a gas is kept constant, the volume of a fixed mass of gas is <b>inversely proportional</b> to its pressure. $P \\propto \\frac{1}{V}$, so $PV$ = constant, and $P_1V_1 = P_2V_2$. Squeeze a closed syringe of air: halve the volume and the pressure doubles. The graph of P against V is a curve (a rectangular hyperbola); P against 1/V is a straight line.</p><p><b>Charles’s law</b> (the law of volume): when the pressure of a gas is kept constant, the volume of a fixed mass of gas is <b>directly proportional</b> to its absolute temperature. $V \\propto T$, so $\\frac{V}{T}$ = constant, and $\\frac{V_1}{T_1} = \\frac{V_2}{T_2}$ with T in kelvin. A balloon shrinks in a fridge. If the straight V against t (°C) graph is extended backwards, it meets V = 0 at −273 °C, which is how absolute zero was first found.</p><p><b>Avogadro’s law</b>: at constant pressure and temperature, the volume of a gas is <b>directly proportional to the number of atoms or molecules</b> in it. $V \\propto n$, so $\\frac{V}{n}$ = constant. Blowing more air into a balloon makes it bigger. So equal volumes of all gases at the same temperature and pressure hold equal numbers of molecules; one mole of any gas at STP occupies 22.4 L.</p>',
        fig: FIG_GAS,
        cap: 'Left: Boyle’s law, P against V at constant temperature, a curve. Right: Charles’s law, V against temperature in °C at constant pressure, a straight line that, extended, meets zero volume at −273 °C (0 K).',
        f: [['Boyle’s law', '$P \\propto \\frac{1}{V}$ at constant T; $P_1V_1 = P_2V_2$'], ['Charles’s law', '$V \\propto T$ at constant P; $\\frac{V_1}{T_1} = \\frac{V_2}{T_2}$ (T in K)'], ['Avogadro’s law', '$V \\propto n$ at constant P and T'], ['Molar volume', '1 mole of any gas at STP occupies 22.4 L'], ['Graphs', 'Boyle: P against V a curve, P against 1/V a straight line. Charles: V against T a straight line']],
        ex: [
          ['A gas occupies 6 L at a pressure of 100 kPa. At the same temperature it is compressed to 4 L. Find the new pressure.', 'By Boyle’s law, P₁V₁ = P₂V₂.<br>P₂ = P₁V₁ / V₂ = 100 × 6 / 4 = <b>150 kPa</b>.'],
          ['A gas has a volume of 300 cm³ at 27 °C. It is heated to 127 °C at constant pressure. Find its new volume.', 'Change to kelvin: T₁ = 27 + 273 = 300 K, T₂ = 127 + 273 = 400 K.<br>By Charles’s law, V₁/T₁ = V₂/T₂, so V₂ = V₁ × T₂/T₁ = 300 × 400/300 = <b>400 cm³</b>.'],
          ['2 moles of a gas occupy 44.8 L at STP. What volume will 0.5 mole of the same gas occupy at STP?', 'By Avogadro’s law, V ∝ n at the same P and T.<br>V = 44.8 × 0.5 / 2 = <b>11.2 L</b>.']
        ],
        rules: [['Name what is held constant.', 'Boyle: temperature. Charles: pressure. Avogadro: pressure and temperature.'], ['Kelvin for Charles.', 'Boyle’s law works with any pressure unit, but Charles’s law needs T in kelvin.']],
        hooks: [['Boyle squeezes, Charles heats, Avogadro adds', 'Boyle changes P and V; Charles changes V and T; Avogadro changes V and the number of molecules.'], ['BT, CP, APT', 'Boyle keeps T fixed, Charles keeps P fixed, Avogadro keeps P and T fixed.']],
        mist: ['Using °C in Charles’s law: 27 °C to 54 °C does not double the volume.', 'Saying the volume of a gas becomes zero at 0 °C; that happens (in theory) at 0 K.', 'Stating a law without the condition (constant temperature or pressure).'],
        board: 'Part I asks which law links two quantities or what is kept constant. Part II asks you to state Boyle’s, Charles’s or Avogadro’s law. Part III and IV add the graphs and short problems.',
        ask: ['State Boyle’s law', 'State Charles’s law', 'State Avogadro’s law', 'Draw the graph for Boyle’s law', 'Find the new volume when a gas is heated'],
        lab: 'whichlaw'
      },
      {
        id: 'idealgas', icon: '🧮', name: 'Ideal gas and the ideal gas equation', sec: 'Ideal gas and the ideal gas equation',
        idea: '<p>An <b>ideal gas</b> is a gas whose atoms or molecules do <b>not interact</b> with one another: there are no forces between them. No real gas is perfectly ideal, but real gases such as hydrogen, oxygen, nitrogen and helium behave very nearly like an ideal gas at <b>low pressure and high temperature</b>, when the molecules are far apart.</p><p><b>Deriving the ideal gas equation.</b> Combine the three laws. Boyle: $V \\propto \\frac{1}{P}$. Charles: $V \\propto T$. Avogadro: $V \\propto n$, where n is the number of atoms or molecules. Together, $V \\propto \\frac{nT}{P}$, so $PV \\propto nT$. Writing the constant as k, $PV = nkT$, where $k = 1.38 \\times 10^{-23}$ J K⁻¹ is the <b>Boltzmann constant</b>.</p><p>Now count in moles. If μ is the number of moles, the number of molecules is $n = \\mu N_A$, where $N_A = 6.023 \\times 10^{23}$ per mole is Avogadro’s number. So $PV = \\mu N_A kT$. The product $N_A k$ is the <b>universal gas constant</b>, $R = 8.31$ J mol⁻¹ K⁻¹. This gives the <b>ideal gas equation</b> (equation of state):</p><p style="text-align:center">$PV = \\mu RT$</p><p>Use SI units: P in pascal (N m⁻²), V in m³ and T in kelvin.</p>',
        f: [['Ideal gas', 'a gas whose molecules do not interact with one another'], ['$PV = nkT$', 'n = number of atoms or molecules, k = Boltzmann constant = 1.38 × 10⁻²³ J K⁻¹'], ['$PV = \\mu RT$', 'μ = number of moles, R = universal gas constant'], ['$R = N_A k$', '6.023 × 10²³ × 1.38 × 10⁻²³ = 8.31 J mol⁻¹ K⁻¹'], ['Real gases behave ideally', 'at low pressure and high temperature']],
        ex: [
          ['2 moles of an ideal gas are kept in a 0.02 m³ container at 300 K. Find the pressure. (R = 8.31 J mol⁻¹ K⁻¹)', 'PV = μRT, so P = μRT / V.<br>P = 2 × 8.31 × 300 / 0.02 = 4986 / 0.02 = <b>2.493 × 10⁵ Pa</b>.'],
          ['A gas at 1.38 × 10⁵ Pa occupies 3 × 10⁻³ m³ at 300 K. How many molecules does it contain? (k = 1.38 × 10⁻²³ J K⁻¹)', 'PV = nkT, so n = PV / kT.<br>n = (1.38 × 10⁵ × 3 × 10⁻³) / (1.38 × 10⁻²³ × 300) = 414 / (4.14 × 10⁻²¹) = <b>1 × 10²³ molecules</b>.'],
          ['Show that R = NA k has the value 8.31 J mol⁻¹ K⁻¹.', 'R = NA × k = 6.023 × 10²³ × 1.38 × 10⁻²³ = 8.31 J mol⁻¹ K⁻¹ (to three figures).']
        ],
        rules: [['SI units before you substitute.', 'Litres to m³ (1 L = 10⁻³ m³), kPa to Pa (× 1000), °C to K (+ 273).'], ['μ counts moles, n counts molecules.', 'Use R with moles and k with molecules.']],
        hooks: [['Piv-nert', 'PV = nRT is often said “piv nert”; in this book the moles are written μ: PV = μRT.'], ['Low P, high T, near ideal', 'Molecules far apart and fast: forces between them do not matter.']],
        mist: ['Leaving T in °C.', 'Putting V in litres with R = 8.31 J mol⁻¹ K⁻¹ (needs m³).', 'Mixing up R (per mole) and k (per molecule).'],
        board: 'Part I asks the value of R or what an ideal gas is. Part III asks you to derive the ideal gas equation from the gas laws. Part IV can ask the derivation with a short problem.',
        ask: ['What is an ideal gas?', 'Value of the universal gas constant', 'Derive PV = μRT', 'Find the pressure of a gas from PV = μRT', 'When do real gases behave like ideal gases?'],
        lab: 'gas'
      }
    ],
    sheet: [
      { h: 'Definitions and laws', head: ['Term or law', 'Statement'], rows: [
        ['Temperature', 'degree of hotness or coldness; SI unit kelvin (K)'],
        ['One kelvin', '1/273.16 of the temperature of the triple point of water'],
        ['Heat', 'energy transferred because of a temperature difference; SI unit joule'],
        ['Thermal equilibrium', 'no net flow of heat between bodies at the same temperature'],
        ['Boyle’s law', 'at constant temperature, V of a fixed mass of gas ∝ 1/P'],
        ['Charles’s law', 'at constant pressure, V of a fixed mass of gas ∝ T (in K)'],
        ['Avogadro’s law', 'at constant P and T, V ∝ number of atoms or molecules'],
        ['Ideal gas', 'molecules do not interact; real gases behave so at low P and high T']] },
      { h: 'Equations and constants', head: ['Quantity', 'Equation or value'], rows: [
        ['Kelvin and Celsius', 'T = t + 273'],
        ['Fahrenheit and Celsius', 'F = (9/5)C + 32'],
        ['Linear expansion', 'ΔL/L₀ = αL ΔT'],
        ['Superficial expansion', 'ΔA/A₀ = αA ΔT'],
        ['Cubical expansion', 'ΔV/V₀ = αV ΔT'],
        ['Ideal gas equation', 'PV = μRT, or PV = nkT'],
        ['Universal gas constant', 'R = 8.31 J mol⁻¹ K⁻¹'],
        ['Boltzmann constant', 'k = 1.38 × 10⁻²³ J K⁻¹'],
        ['Avogadro’s number', 'NA = 6.023 × 10²³ per mole']] },
      { h: 'Real and apparent expansion', head: ['', 'Real expansion', 'Apparent expansion'], rows: [
        ['Meaning', 'true increase in volume of the liquid', 'increase as seen in the container'],
        ['Container’s expansion', 'allowed for', 'ignored'],
        ['In the flask experiment', 'L₃ − L₂', 'L₃ − L₁'],
        ['Size', 'larger', 'smaller']], note: 'Real expansion = apparent expansion + expansion of the container.' },
      { h: 'Units', rows: [['Temperature', 'K'], ['Heat', 'J (1 cal ≈ 4.186 J)'], ['Coefficients of expansion', 'K⁻¹'], ['Pressure', 'Pa = N m⁻²'], ['Volume in PV = μRT', 'm³ (1 L = 10⁻³ m³)']] }
    ],
    labs: [
      {
        id: 'tconv', icon: '🌡️', title: 'Temperature converter', desc: 'New readings every time: Celsius to kelvin and back, Celsius to Fahrenheit, and Fahrenheit to kelvin.', type: 'calc',
        gens: [
          { name: '°C to K', gen: function (R) { var t = R.int(-200, 400); if (t === -273) t = -200;
            return { q: 'Convert <b>' + fm(t, 0) + ' °C</b> into kelvin.', ans: t + 273, unit: 'K', dp: 0, tol: 0.001,
              steps: 'T = t + 273 = ' + fm(t, 0) + ' + 273 = <b>' + (t + 273) + ' K</b>.' }; } },
          { name: 'K to °C', gen: function (R) { var T = R.int(20, 800), t = T - 273;
            return { q: 'A thermometer reads <b>' + T + ' K</b>. Express this in degree Celsius.', ans: t, unit: '°C', dp: 0, tol: 0.001,
              steps: 't = T − 273 = ' + T + ' − 273 = <b>' + fm(t, 0) + ' °C</b>.' }; } },
          { name: '°C to °F', gen: function (R) { var c = 5 * R.int(-8, 40), f = 9 * c / 5 + 32;
            return { q: 'Convert <b>' + fm(c, 0) + ' °C</b> into degree Fahrenheit.', ans: f, unit: '°F', dp: 1, tol: 0.001,
              steps: 'F = (9/5) × C + 32 = (9/5) × ' + fm(c, 0) + ' + 32 = ' + fm(9 * c / 5, 1) + ' + 32 = <b>' + fm(f, 1) + ' °F</b>.' }; } },
          { name: '°F to K', gen: function (R) { var f = R.pick([-40, 14, 32, 50, 68, 77, 86, 95, 104, 122, 140, 176, 212, 230, 302]), c = (f - 32) * 5 / 9, T = c + 273;
            return { q: 'Convert <b>' + fm(f, 0) + ' °F</b> into kelvin.', ans: T, unit: 'K', dp: 0, tol: 0.001,
              steps: 'First to Celsius: C = (5/9)(F − 32) = (5/9)(' + fm(f, 0) + ' − 32) = (5/9)(' + fm(f - 32, 0) + ') = ' + fm(c, 0) + ' °C.<br>Then T = ' + fm(c, 0) + ' + 273 = <b>' + fm(T, 0) + ' K</b>.' }; } }
        ]
      },
      {
        id: 'expand', icon: '📏', title: 'Expansion calculator', desc: 'Fresh numbers each time: how much a rail grows, the coefficient of cubical expansion of a block, and the final temperature of a heated plate.', type: 'calc',
        gens: [
          { name: 'Linear: increase in length', gen: function (R) { var m = R.pick([['steel', 1.2], ['copper', 1.7], ['aluminium', 2.4], ['brass', 1.9]]), L = R.pick([5, 10, 12, 15, 20, 25, 50]), t1 = R.int(15, 30), dT = R.int(20, 60), t2 = t1 + dT, dL = L * m[1] * 1e-5 * dT * 1000;
            return { q: 'A ' + m[0] + ' rod is <b>' + L + ' m</b> long at <b>' + t1 + ' °C</b>. Find the increase in its length, in millimetres, when it is heated to <b>' + t2 + ' °C</b>. (αL for ' + m[0] + ' = ' + m[1] + ' × 10⁻⁵ K⁻¹)', ans: dL, unit: 'mm', dp: 2,
              steps: 'ΔT = ' + t2 + ' − ' + t1 + ' = ' + dT + ' K (a difference is the same in °C and K).<br>ΔL = L₀ αL ΔT = ' + L + ' × ' + m[1] + ' × 10⁻⁵ × ' + dT + ' = ' + sci(dL / 1000, 3) + ' m = <b>' + fm(dL, 2) + ' mm</b>.' }; } },
          { name: 'Cubical: find αV', gen: function (R) { var a = R.pick([3.6, 5.1, 5.7, 7.2]), V = R.pick([500, 800, 1000, 1500, 2000, 2500]), dT = R.pick([40, 50, 60, 80, 100]), dV = Math.round(V * a * 1e-5 * dT * 1000) / 1000, ans = dV / (V * dT) * 1e5;
            return { q: 'A metal block has a volume of <b>' + V + ' cm³</b>. When its temperature rises by <b>' + dT + ' K</b>, its volume increases by <b>' + fm(dV, 3) + ' cm³</b>. Find its coefficient of cubical expansion. Give the answer as a number times 10⁻⁵ K⁻¹.', ans: ans, unit: '× 10⁻⁵ K⁻¹', dp: 2,
              steps: 'αV = ΔV / (V₀ ΔT) = ' + fm(dV, 3) + ' / (' + V + ' × ' + dT + ') = ' + fm(dV, 3) + ' / ' + (V * dT) + ' = <b>' + fm(ans, 2) + ' × 10⁻⁵ K⁻¹</b>.' }; } },
          { name: 'Superficial: final temperature', gen: function (R) { var a = R.pick([2.4, 3.4, 3.8, 4.6]), A = R.pick([100, 200, 250, 400, 500]), T1 = R.int(290, 310), dT = R.int(40, 150), dA = Math.round(A * a * 1e-5 * dT * 10000) / 10000, d = dA / (A * a * 1e-5), T2 = T1 + d;
            return { q: 'A metal plate has an area of <b>' + A + ' cm²</b> at <b>' + T1 + ' K</b>. On heating, its area increases by <b>' + fm(dA, 4) + ' cm²</b>. Find the final temperature. (αA = ' + a + ' × 10⁻⁵ K⁻¹)', ans: T2, unit: 'K', dp: 1, tol: 0.002,
              steps: 'ΔA/A₀ = αA ΔT, so ΔT = ΔA / (A₀ αA) = ' + fm(dA, 4) + ' / (' + A + ' × ' + a + ' × 10⁻⁵) = ' + fm(d, 1) + ' K.<br>Final temperature = ' + T1 + ' + ' + fm(d, 1) + ' = <b>' + fm(T2, 1) + ' K</b>.' }; } }
        ]
      },
      {
        id: 'gas', icon: '🎈', title: 'Gas law calculator', desc: 'New questions every time on Boyle’s law, Charles’s law, Avogadro’s law and the ideal gas equation, with the full working.', type: 'calc',
        gens: [
          { name: 'Boyle: new pressure', gen: function (R) { var P1 = R.pick([100, 101, 120, 150, 200]), V1 = R.int(3, 12), V2 = R.int(2, 15); if (V2 === V1) V2 = V1 + 2; var P2 = P1 * V1 / V2;
            return { q: 'A gas occupies <b>' + V1 + ' L</b> at a pressure of <b>' + P1 + ' kPa</b>. Keeping the temperature constant, its volume is changed to <b>' + V2 + ' L</b>. Find the new pressure.', ans: P2, unit: 'kPa', dp: 2,
              steps: 'Boyle’s law: P₁V₁ = P₂V₂.<br>P₂ = P₁V₁ / V₂ = ' + P1 + ' × ' + V1 + ' / ' + V2 + ' = <b>' + fm(P2, 2) + ' kPa</b>. ' + (V2 > V1 ? 'The volume grew, so the pressure fell.' : 'The volume shrank, so the pressure rose.') }; } },
          { name: 'Charles: new volume', gen: function (R) { var V1 = 10 * R.int(10, 60), t1 = R.int(0, 40), t2 = R.int(50, 227), T1 = t1 + 273, T2 = t2 + 273, V2 = V1 * T2 / T1;
            return { q: 'A gas has a volume of <b>' + V1 + ' cm³</b> at <b>' + t1 + ' °C</b>. It is heated to <b>' + t2 + ' °C</b> at constant pressure. Find its new volume.', ans: V2, unit: 'cm³', dp: 1,
              steps: 'Change to kelvin: T₁ = ' + t1 + ' + 273 = ' + T1 + ' K, T₂ = ' + t2 + ' + 273 = ' + T2 + ' K.<br>Charles’s law: V₁/T₁ = V₂/T₂, so V₂ = V₁ × T₂/T₁ = ' + V1 + ' × ' + T2 + '/' + T1 + ' = <b>' + fm(V2, 1) + ' cm³</b>.' }; } },
          { name: 'Avogadro: volume at STP', gen: function (R) { var n = R.pick([0.25, 0.5, 1.5, 2, 2.5, 3, 4, 5]), V = n * 22.4;
            return { q: 'One mole of any gas occupies 22.4 L at STP. What volume do <b>' + n + ' moles</b> of oxygen occupy at STP?', ans: V, unit: 'L', dp: 1,
              steps: 'By Avogadro’s law, V ∝ number of moles at the same P and T.<br>V = ' + n + ' × 22.4 = <b>' + fm(V, 1) + ' L</b>.' }; } },
          { name: 'PV = μRT: moles', gen: function (R) { var P = R.pick([1, 1.5, 2, 2.5, 3]), V = R.pick([0.01, 0.02, 0.025, 0.05]), T = 10 * R.int(25, 50), mu = P * 1e5 * V / (8.31 * T);
            return { q: 'A cylinder of volume <b>' + V + ' m³</b> holds an ideal gas at a pressure of <b>' + P + ' × 10⁵ Pa</b> and a temperature of <b>' + T + ' K</b>. Find the number of moles. (R = 8.31 J mol⁻¹ K⁻¹)', ans: mu, unit: 'mol', dp: 3,
              steps: 'PV = μRT, so μ = PV / RT.<br>μ = (' + fm(P * 1e5, 0) + ' × ' + V + ') / (8.31 × ' + T + ') = ' + fm(P * 1e5 * V, 0) + ' / ' + fm(8.31 * T, 1) + ' = <b>' + fm(mu, 3) + ' mol</b>.' }; } },
          { name: 'PV = nkT: molecules', gen: function (R) { var P = R.pick([1, 2, 3]), L = R.pick([1, 2, 4, 5, 10]), T = 10 * R.int(25, 40), n = P * 1e5 * L * 1e-3 / (1.38e-23 * T), ans = n / 1e22;
            return { q: 'A flask of <b>' + L + ' L</b> holds a gas at <b>' + P + ' × 10⁵ Pa</b> and <b>' + T + ' K</b>. How many molecules does it hold? Give the answer as a number times 10²². (k = 1.38 × 10⁻²³ J K⁻¹)', ans: ans, unit: '× 10²² molecules', dp: 2,
              steps: 'V = ' + L + ' L = ' + L + ' × 10⁻³ m³. PV = nkT, so n = PV / kT.<br>n = (' + P + ' × 10⁵ × ' + L + ' × 10⁻³) / (1.38 × 10⁻²³ × ' + T + ') = ' + fm(P * 100 * L, 0) + ' / (' + sci(1.38e-23 * T, 3) + ') = ' + sci(n, 3) + ' = <b>' + fm(ans, 2) + ' × 10²² molecules</b>.' }; } }
        ]
      },
      {
        id: 'whichlaw', icon: '🗂️', title: 'Which gas law is it?', desc: 'Sort each statement, equation or everyday event to the gas law that explains it.', type: 'sort',
        cats: ['Boyle’s law', 'Charles’s law', 'Avogadro’s law'],
        items: [
          ['Pushing in the piston of a closed syringe makes the trapped air harder to squeeze', 0, 'The temperature stays the same while the volume falls, so the pressure rises: Boyle’s law.'],
          ['PV = constant for a fixed mass of gas at constant temperature', 0, 'This is the equation form of Boyle’s law.'],
          ['A graph of P against 1/V is a straight line', 0, 'P ∝ 1/V, so P plotted against 1/V is a straight line through the origin: Boyle’s law.'],
          ['An air bubble rising from the bottom of a deep tank grows bigger (temperature the same)', 0, 'The pressure on the bubble falls as it rises, so its volume grows: Boyle’s law.'],
          ['A balloon placed in a refrigerator shrinks (pressure the same)', 1, 'At constant pressure, lowering the temperature lowers the volume: Charles’s law.'],
          ['V/T = constant for a fixed mass of gas at constant pressure', 1, 'This is the equation form of Charles’s law.'],
          ['Extending the V against t graph backwards gives −273 °C at zero volume', 1, 'The straight-line graph of Charles’s law points to absolute zero.'],
          ['Blowing more air into a balloon makes it bigger', 2, 'More molecules at the same pressure and temperature means more volume: Avogadro’s law.'],
          ['Equal volumes of all gases at the same temperature and pressure hold equal numbers of molecules', 2, 'This is a direct result of Avogadro’s law.'],
          ['One mole of any gas occupies 22.4 L at STP', 2, 'Volume depends only on the number of molecules at fixed P and T: Avogadro’s law.'],
          ['V/n = constant at constant pressure and temperature', 2, 'This is the equation form of Avogadro’s law.']
        ]
      },
      {
        id: 'exptype', icon: '🔩', title: 'Linear, superficial or cubical?', desc: 'Sort each example to the kind of thermal expansion it shows.', type: 'sort',
        cats: ['Linear (length)', 'Superficial (area)', 'Cubical (volume)'],
        items: [
          ['Small gaps are left between the rails of a railway track', 0, 'Rails are long and thin; what matters is the increase in their length.'],
          ['Overhead electric wires sag more on a hot afternoon', 0, 'The wires get longer, so they hang lower between the poles.'],
          ['Expansion joints are left in long bridges', 0, 'The length of the deck grows in summer; the joint lets it slide.'],
          ['Change in length divided by original length, per kelvin', 0, 'That is the coefficient of linear expansion.'],
          ['A circular hole in a metal sheet gets bigger when the sheet is heated', 1, 'The whole sheet, hole included, grows in area.'],
          ['A tin roof sheet covers a slightly larger area at noon than at dawn', 1, 'A thin sheet grows in area: superficial expansion.'],
          ['Change in area divided by original area, per kelvin', 1, 'That is the coefficient of superficial expansion.'],
          ['A heated metal ball no longer passes through a ring it slipped through when cold', 2, 'The ball grows in volume (ball and ring experiment).'],
          ['Mercury rises in the tube of a thermometer', 2, 'The mercury in the bulb grows in volume and pushes up the narrow tube.'],
          ['Change in volume divided by original volume, per kelvin', 2, 'That is the coefficient of cubical expansion.']
        ]
      },
      {
        id: 'realapp', icon: '⚗️', title: 'The flask experiment, step by step', desc: 'Put the steps of the experiment on real and apparent expansion of a liquid in order.', type: 'order',
        items: [
          'Fill a flask fitted with a narrow glass tube with coloured water and mark the level on the tube as L₁.',
          'Heat the flask gently from below (or place it in a hot water bath).',
          'Watch the level fall at first, because the flask is heated first and expands; mark this lowest level as L₂.',
          'Keep heating: the water now warms and expands, and the level rises above L₁. Mark the final level as L₃.',
          'Find the apparent expansion as L₃ − L₁, the rise seen from the starting mark.',
          'Find the real expansion as L₃ − L₂, which also counts the flask’s expansion L₁ − L₂.'
        ],
        done: 'That is the whole experiment: real expansion (L₃ − L₂) is more than apparent expansion (L₃ − L₁) by the flask’s own expansion.'
      }
    ],
    quiz: [
      { t: 'MCQ', q: 'The SI unit of temperature is', o: ['degree Celsius', 'kelvin', 'joule', 'calorie'], a: 1, why: 'The kelvin (K) is the SI unit of temperature. The joule is the unit of heat (energy).', topic: 'temp' },
      { t: 'MCQ', q: '27 °C is equal to', o: ['300 K', '246 K', '27 K', '327 K'], a: 0, why: 'T = t + 273 = 27 + 273 = 300 K.', topic: 'temp' },
      { t: 'MCQ', q: 'Absolute zero on the Celsius scale is', o: ['0 °C', '−100 °C', '−273 °C', '273 °C'], a: 2, why: '0 K corresponds to −273 °C, the lowest possible temperature.', topic: 'temp' },
      { t: 'MCQ', q: 'The Celsius and Fahrenheit scales give the same reading at', o: ['0', '−40', '100', '40'], a: 1, why: 'Putting F = C = x in F = (9/5)C + 32 gives x = −40.', topic: 'temp' },
      { t: 'MCQ', q: 'Heat always flows by itself from', o: ['a heavier body to a lighter body', 'a bigger body to a smaller body', 'a liquid to a solid', 'a body at higher temperature to a body at lower temperature'], a: 3, why: 'The direction of heat flow depends only on temperature: from higher to lower temperature.', topic: 'heat' },
      { t: 'MCQ', q: 'Two bodies are in thermal equilibrium when they have the same', o: ['temperature', 'mass', 'heat content', 'volume'], a: 0, why: 'When the temperatures are equal there is no net flow of heat: that is thermal equilibrium.', topic: 'heat' },
      { t: 'MCQ', q: 'The SI unit of the coefficient of linear expansion is', o: ['m K⁻¹', 'K', 'K⁻¹', 'm² K⁻¹'], a: 2, why: 'α = ΔL/(L₀ ΔT): the lengths cancel, leaving per kelvin, K⁻¹.', topic: 'solids' },
      { t: 'MCQ', q: 'Small gaps are left between railway rails because of', o: ['linear expansion', 'superficial expansion', 'cubical expansion', 'apparent expansion'], a: 0, why: 'The rails get longer on hot days; the gaps leave room for this linear expansion.', topic: 'solids' },
      { t: 'MCQ', q: 'The increase in area per unit original area per kelvin rise in temperature is the coefficient of', o: ['linear expansion', 'cubical expansion', 'apparent expansion', 'superficial expansion'], a: 3, why: 'Superficial expansion is expansion in area: ΔA/A₀ = αA ΔT.', topic: 'solids' },
      { t: 'MCQ', q: 'When a flask full of coloured water is heated, the level in its tube first falls because', o: ['the water contracts', 'the flask expands first', 'the water evaporates', 'air escapes from the water'], a: 1, why: 'The flask receives the heat first and its capacity grows before the water has warmed.', topic: 'liquids' },
      { t: 'MCQ', q: 'For the same rise in temperature, the greatest expansion is shown by', o: ['solids', 'liquids', 'gases', 'all three equally'], a: 2, why: 'Gases expand much more than liquids, and liquids more than solids.', topic: 'liquids' },
      { t: 'MCQ', q: 'Boyle’s law applies to a fixed mass of gas at constant', o: ['temperature', 'pressure', 'volume', 'density'], a: 0, why: 'Boyle’s law: at constant temperature, the volume is inversely proportional to the pressure.', topic: 'gaslaws' },
      { t: 'MCQ', q: 'According to Charles’s law, the volume of a fixed mass of gas is directly proportional to its absolute temperature at constant', o: ['temperature', 'volume', 'pressure', 'number of molecules only'], a: 2, why: 'Charles’s law holds when the pressure is kept constant.', topic: 'gaslaws' },
      { t: 'MCQ', q: 'Avogadro’s law, at constant pressure and temperature, can be written as', o: ['V ∝ 1/P', 'V ∝ T', 'P ∝ T', 'V ∝ n'], a: 3, why: 'Avogadro’s law: the volume is directly proportional to the number of atoms or molecules, n.', topic: 'gaslaws' },
      { t: 'MCQ', q: 'The value of the universal gas constant R is', o: ['6.023 × 10²³ mol⁻¹', '1.38 × 10⁻²³ J K⁻¹', '8.31 J mol⁻¹ K⁻¹', '22.4 L'], a: 2, why: 'R = 8.31 J mol⁻¹ K⁻¹. The other values are Avogadro’s number, the Boltzmann constant and the molar volume at STP.', topic: 'idealgas' },
      { t: 'MCQ', q: 'A real gas behaves most like an ideal gas at', o: ['high pressure and low temperature', 'low pressure and high temperature', 'high pressure and high temperature', 'low pressure and low temperature'], a: 1, why: 'At low pressure and high temperature the molecules are far apart and the forces between them hardly matter.', topic: 'idealgas' },
      { t: 'MCQ', q: 'In the equation PV = nkT, the constant k is the', o: ['universal gas constant', 'Avogadro number', 'Planck constant', 'Boltzmann constant'], a: 3, why: 'k = 1.38 × 10⁻²³ J K⁻¹ is the Boltzmann constant; R = NA k is the gas constant per mole.', topic: 'idealgas' },
      { t: 'AR', as: 'Small gaps are left between the rails of a railway track.', re: 'Steel rails expand in length when they are heated on hot days.', a: 0, why: 'Both are true, and the linear expansion of the rails is exactly why the gaps are needed.', topic: 'solids' },
      { t: 'AR', as: 'The volume of a gas becomes zero at 0 °C.', re: 'At constant pressure, the volume of a fixed mass of gas is directly proportional to its absolute temperature.', a: 3, why: 'The assertion is false: the volume would become zero (in theory) at 0 K, that is −273 °C. The reason is Charles’s law and is true.', topic: 'gaslaws' },
      { t: 'AR', as: 'The kelvin is the SI unit of temperature.', re: 'Heat flows from a body at higher temperature to a body at lower temperature.', a: 1, why: 'Both statements are true, but the direction of heat flow does not explain why the kelvin is the SI unit.', topic: 'temp' },
      { t: 'AR', as: 'Heat is a form of energy.', re: 'Heat flows by itself from a body at lower temperature to a body at higher temperature.', a: 2, why: 'The assertion is true. The reason is false: heat flows by itself from higher to lower temperature.', topic: 'heat' },
      { t: 'AR', as: 'The real expansion of a liquid is more than its apparent expansion.', re: 'The container also expands on heating, so part of the liquid’s expansion is hidden.', a: 0, why: 'Both are true and the reason explains the assertion: real = apparent + expansion of the container.', topic: 'liquids' },
      { t: 'SA', m: 2, q: 'Define one kelvin.', sol: '<ul><li>One kelvin is <b>1/273.16</b> of the temperature of the <b>triple point of water</b>. (1 mark)</li><li>The triple point is the temperature at which ice, water and water vapour exist together in equilibrium. The kelvin is the SI unit of temperature. (1 mark)</li></ul>', topic: 'temp' },
      { t: 'SA', m: 2, q: 'Convert 77 °F into kelvin.', sol: '<ul><li>C = (5/9)(F − 32) = (5/9)(77 − 32) = (5/9)(45) = 25 °C. (1 mark)</li><li>T = t + 273 = 25 + 273 = <b>298 K</b>. (1 mark)</li></ul>', topic: 'temp' },
      { t: 'SA', m: 2, q: 'What is thermal equilibrium?', sol: '<ul><li>Two or more bodies are in thermal equilibrium when there is <b>no net flow of heat</b> between them. (1 mark)</li><li>This happens when they are at the <b>same temperature</b>; for example, a thermometer and the body it measures after a minute. (1 mark)</li></ul>', topic: 'heat' },
      { t: 'SA', m: 2, q: 'Define the coefficient of cubical expansion and give its SI unit.', sol: '<ul><li>The coefficient of cubical expansion is the <b>increase in volume per unit original volume per kelvin rise</b> in temperature: αV = ΔV/(V₀ ΔT). (1 mark)</li><li>SI unit: <b>K⁻¹</b> (per kelvin). (1 mark)</li></ul>', topic: 'solids' },
      { t: 'SA', m: 2, q: 'State Boyle’s law.', sol: '<ul><li>When the <b>temperature</b> of a gas is kept <b>constant</b>, the volume of a fixed mass of gas is <b>inversely proportional to its pressure</b>. (1 mark)</li><li>P ∝ 1/V, or PV = constant (P₁V₁ = P₂V₂). (1 mark)</li></ul>', topic: 'gaslaws' },
      { t: 'SA', m: 2, q: 'State Charles’s law.', sol: '<ul><li>When the <b>pressure</b> of a gas is kept <b>constant</b>, the volume of a fixed mass of gas is <b>directly proportional to its absolute temperature</b>. (1 mark)</li><li>V ∝ T, or V/T = constant (V₁/T₁ = V₂/T₂), with T in kelvin. (1 mark)</li></ul>', topic: 'gaslaws' },
      { t: 'SA', m: 2, q: 'State Avogadro’s law.', sol: '<ul><li>At <b>constant pressure and temperature</b>, the volume of a gas is <b>directly proportional to the number of atoms or molecules</b> present in it. (1 mark)</li><li>V ∝ n, or V/n = constant. (1 mark)</li></ul>', topic: 'gaslaws' },
      { t: 'SA', m: 2, q: 'What is an ideal gas? Under what conditions does a real gas behave like an ideal gas?', sol: '<ul><li>An ideal gas is a gas whose atoms or molecules <b>do not interact</b> with one another (no forces between them). (1 mark)</li><li>A real gas behaves like an ideal gas at <b>low pressure and high temperature</b>. (1 mark)</li></ul>', topic: 'idealgas' },
      { t: 'SA', m: 4, q: 'Explain linear, superficial and cubical expansion, and write the equation for each.', sol: '<ul><li><b>Linear expansion</b>: increase in the <b>length</b> of a solid on heating. ΔL/L₀ = αL ΔT, where αL is the coefficient of linear expansion. (1 mark)</li><li><b>Superficial expansion</b>: increase in the <b>area</b> of a solid on heating. ΔA/A₀ = αA ΔT, where αA is the coefficient of superficial expansion. (1 mark)</li><li><b>Cubical expansion</b>: increase in the <b>volume</b> of a solid on heating. ΔV/V₀ = αV ΔT, where αV is the coefficient of cubical expansion. (1 mark)</li><li>L₀, A₀, V₀ are the original length, area and volume; ΔT is the rise in temperature; each coefficient has the unit K⁻¹. Example: gaps in rails allow for linear expansion. (1 mark)</li></ul>', topic: 'solids' },
      { t: 'SA', m: 4, q: 'Distinguish between real expansion and apparent expansion of a liquid. Which is larger, and why?', sol: '<ul><li><b>Real expansion</b>: the true increase in volume of the liquid, allowing for the expansion of the container. (1 mark)</li><li><b>Apparent expansion</b>: the increase in volume as it appears in the container, without allowing for the container’s expansion. (1 mark)</li><li>In the flask experiment, real expansion = L₃ − L₂ and apparent expansion = L₃ − L₁. (1 mark)</li><li><b>Real expansion is larger</b>, because the container also expands: real expansion = apparent expansion + expansion of the container. (1 mark)</li></ul>', topic: 'liquids' },
      { t: 'SA', m: 4, q: 'A brass plate has an area of 0.5 m² at 300 K. Find its area at 400 K. (Coefficient of superficial expansion of brass = 3.8 × 10⁻⁵ K⁻¹)', sol: '<ul><li>Given A₀ = 0.5 m², αA = 3.8 × 10⁻⁵ K⁻¹, ΔT = 400 − 300 = 100 K. (1 mark)</li><li>Formula: ΔA/A₀ = αA ΔT, so ΔA = A₀ αA ΔT. (1 mark)</li><li>ΔA = 0.5 × 3.8 × 10⁻⁵ × 100 = 1.9 × 10⁻³ m². (1 mark)</li><li>New area = 0.5 + 0.0019 = <b>0.5019 m²</b>. (1 mark)</li></ul>', topic: 'solids' },
      { t: 'SA', m: 4, q: 'A gas occupies 2 L at 27 °C and 100 kPa. (a) Find its volume at 127 °C if the pressure is kept constant. (b) Then, keeping the temperature at 127 °C, the gas is compressed until its pressure is 200 kPa. Find its final volume.', sol: '<ul><li>(a) T₁ = 27 + 273 = 300 K, T₂ = 127 + 273 = 400 K. By Charles’s law, V₂ = V₁ × T₂/T₁. (1 mark)</li><li>V₂ = 2 × 400/300 = <b>2.67 L</b> (8/3 L). (1 mark)</li><li>(b) By Boyle’s law at 400 K, P₂V₂ = P₃V₃, so V₃ = P₂V₂/P₃. (1 mark)</li><li>V₃ = 100 × (8/3) / 200 = 4/3 = <b>1.33 L</b>. (1 mark)</li></ul>', topic: 'gaslaws' },
      { t: 'SA', m: 4, q: 'Two moles of an ideal gas are kept in a container of volume 0.02 m³ at 300 K. Find the pressure of the gas. (R = 8.31 J mol⁻¹ K⁻¹)', sol: '<ul><li>Given μ = 2 mol, V = 0.02 m³, T = 300 K, R = 8.31 J mol⁻¹ K⁻¹. (1 mark)</li><li>Ideal gas equation: PV = μRT, so P = μRT/V. (1 mark)</li><li>P = 2 × 8.31 × 300 / 0.02 = 4986 / 0.02. (1 mark)</li><li>P = <b>2.493 × 10⁵ Pa</b> (N m⁻²). (1 mark)</li></ul>', topic: 'idealgas' },
      { t: 'SA', m: 4, q: 'List the characteristics of heat energy transfer, and explain with an example how two bodies reach thermal equilibrium.', sol: '<ul><li>Heat flows from a body at <b>higher temperature</b> to a body at <b>lower temperature</b>; it does not flow the other way by itself. (1 mark)</li><li>The hot body loses heat and cools; the cold body gains heat and warms. (1 mark)</li><li>Heat given to a body raises its temperature, expands it or changes its state. (1 mark)</li><li>Example: a hot iron ball dropped in cold water gives heat to the water until both reach the <b>same temperature</b>; then there is no net flow of heat, and they are in <b>thermal equilibrium</b>. (1 mark)</li></ul>', topic: 'heat' },
      { t: 'SA', m: 7, q: '(a) What is an ideal gas? (b) Starting from Boyle’s, Charles’s and Avogadro’s laws, derive the ideal gas equation PV = μRT. (c) Find the number of molecules in a gas at 1.38 × 10⁵ Pa occupying 3 × 10⁻³ m³ at 300 K. (k = 1.38 × 10⁻²³ J K⁻¹)', sol: '<p><b>(a)</b> An ideal gas is one whose atoms or molecules do not interact with one another. Real gases behave like it at low pressure and high temperature. (1 mark)</p><p><b>(b)</b> (4 marks)</p><ul><li>Boyle’s law: V ∝ 1/P (T and n constant).</li><li>Charles’s law: V ∝ T (P and n constant).</li><li>Avogadro’s law: V ∝ n (P and T constant), n = number of atoms or molecules.</li><li>Combining, V ∝ nT/P, so PV ∝ nT, that is <b>PV = nkT</b>, where k = 1.38 × 10⁻²³ J K⁻¹ is the Boltzmann constant.</li><li>If μ is the number of moles, n = μNA, so PV = μNA kT. Since NA k = R, the universal gas constant (8.31 J mol⁻¹ K⁻¹), <b>PV = μRT</b>.</li></ul><p><b>(c)</b> (2 marks) n = PV/kT = (1.38 × 10⁵ × 3 × 10⁻³) / (1.38 × 10⁻²³ × 300) = 414 / (4.14 × 10⁻²¹) = <b>1 × 10²³ molecules</b>.</p>', topic: 'idealgas' },
      { t: 'SA', m: 7, q: '(a) State Boyle’s law and Charles’s law. (b) Sketch the graph for each law and label its axes. (c) A gas at 120 kPa occupies 5 L. At the same temperature its pressure is raised to 150 kPa. Find its new volume.', sol: '<p><b>(a)</b> (2 marks) Boyle’s law: at constant temperature, the volume of a fixed mass of gas is inversely proportional to its pressure (PV = constant). Charles’s law: at constant pressure, the volume of a fixed mass of gas is directly proportional to its absolute temperature (V/T = constant).</p><p><b>(b)</b> (3 marks) Boyle: P on the y-axis, V on the x-axis; the graph is a <b>curve</b> (rectangular hyperbola) falling as V grows. (P against 1/V is a straight line through the origin.) Charles: V on the y-axis, T on the x-axis; a <b>straight line</b>. Plotted against t in °C, the line extended backwards meets V = 0 at <b>−273 °C</b> (0 K). Both sketches labelled with axes and the condition held constant.</p><p><b>(c)</b> (2 marks) P₁V₁ = P₂V₂, so V₂ = P₁V₁/P₂ = 120 × 5 / 150 = <b>4 L</b>.</p>', topic: 'gaslaws' },
      { t: 'SA', m: 7, q: '(a) With a labelled diagram, describe an experiment to show the real and apparent expansion of a liquid. (b) Define the coefficients of real and apparent expansion. (c) The volume of an aluminium block is 2000 cm³. When heated through 80 K its volume increases by 11.52 cm³. Find its coefficient of cubical expansion.', sol: '<p><b>(a)</b> (3 marks) Diagram: a flask with a narrow tube, filled with coloured water, heated from below; the tube marked with levels L₁ (start), L₂ (dip) and L₃ (final). Steps: mark the initial level L₁. On heating, the level first falls to L₂ because the flask expands first. Then the water expands and the level rises to L₃. Apparent expansion = L₃ − L₁; real expansion = L₃ − L₂; the flask’s expansion = L₁ − L₂.</p><p><b>(b)</b> (2 marks) Coefficient of real expansion: the true rise in volume of the liquid per unit volume per kelvin rise in temperature. Coefficient of apparent expansion: the observed rise in volume per unit volume per kelvin rise. Both in K⁻¹.</p><p><b>(c)</b> (2 marks) αV = ΔV/(V₀ ΔT) = 11.52 / (2000 × 80) = 11.52/160 000 = <b>7.2 × 10⁻⁵ K⁻¹</b>.</p>', topic: 'liquids' }
    ],
    cards: [
      ['SI unit of temperature', 'kelvin (K)'], ['One kelvin', '1/273.16 of the temperature of the triple point of water'], ['Absolute zero', '0 K = −273 °C'],
      ['Celsius to kelvin', 'T = t + 273'], ['Celsius to Fahrenheit', 'F = (9/5)C + 32; they meet at −40'], ['Heat', 'energy transferred because of a temperature difference; unit joule'],
      ['Direction of heat flow', 'from higher temperature to lower temperature'], ['Thermal equilibrium', 'no net heat flow; same temperature'], ['Three effects of heat', 'rise in temperature, expansion, change of state'],
      ['Linear expansion', 'ΔL/L₀ = αL ΔT'], ['Superficial expansion', 'ΔA/A₀ = αA ΔT'], ['Cubical expansion', 'ΔV/V₀ = αV ΔT'],
      ['Unit of any coefficient of expansion', 'K⁻¹'], ['Real expansion', 'apparent expansion + expansion of the container'], ['Why the level dips first', 'the flask expands before the liquid warms'],
      ['Boyle’s law', 'PV = constant at constant temperature'], ['Charles’s law', 'V/T = constant at constant pressure (T in K)'], ['Avogadro’s law', 'V/n = constant at constant P and T'],
      ['Ideal gas', 'molecules do not interact; real gases come close at low P, high T'], ['Ideal gas equation', 'PV = μRT (μ moles) or PV = nkT (n molecules)'],
      ['R', '8.31 J mol⁻¹ K⁻¹ = NA × k'], ['Boltzmann constant k', '1.38 × 10⁻²³ J K⁻¹']
    ],
    exam: {
      intro: 'Thermal Physics is a short unit with a high return. Part I asks conversions, units and which law fits; Part II asks the statements of the gas laws and the definitions; Part III asks the three kinds of expansion, real and apparent expansion, or the derivation of the ideal gas equation, and Part IV can join a derivation or an experiment with a short problem. The board publishes no marks per unit, so learn every section.',
      steps: ['For any law, write the condition first (“at constant temperature”, “at constant pressure”), then the proportionality, then the equation.', 'Change every temperature to kelvin before using Charles’s law or PV = μRT; a temperature difference needs no change.', 'For expansion problems, list L₀ (or A₀, V₀), α and ΔT, write the formula, substitute, and give the unit.', 'For the ideal gas equation, put P in Pa, V in m³ and T in K before substituting.', 'For the derivation, write the three laws on three lines, combine them, introduce k, then replace n by μNA and NA k by R.', 'For the flask experiment, always name L₁, L₂ and L₃ and say why the level dips first.'],
      present: ['Write the given data in a list with units before you start a problem.', 'Draw graphs with labelled axes and write what is held constant beside each graph.', 'Box the final answer with its unit: K, K⁻¹, Pa, m³, L or mol.'],
      traps: ['Using °C in Charles’s law or in PV = μRT.', 'Writing “°K”: the unit is K.', 'Swapping real and apparent expansion; real is the larger.', 'Mixing up R (per mole, with μ) and k (per molecule, with n).', 'Dividing by the final length or volume instead of the original one.'],
      plan: [['Day 1', 'Temperature, scales and heat: definitions, conversions and thermal equilibrium. Twenty questions in the temperature lab.'], ['Day 2', 'Expansion of solids and liquids: the three equations, the flask experiment and both sort and order labs; ten problems in the expansion lab.'], ['Day 3', 'Gas laws and the ideal gas equation: statements, graphs and the derivation from memory; the gas law lab and the which-law sort.'], ['Day 4', 'All practice questions on paper, the 4-mark and 7-mark model answers, and the memory cards twice.']]
    }
  };
})();
