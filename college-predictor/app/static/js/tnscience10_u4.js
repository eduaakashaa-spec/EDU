/* Science Studio (TN Class 10), Unit 4: Electricity. Data for tnscience10_core.js. */
(function () {
  'use strict';
  var SUP = { '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹', '-': '⁻' };
  function fm(x, d) { var p = Math.pow(10, d == null ? 2 : d), v = Math.round(x * p) / p; if (v === 0) v = 0; return String(v).replace('-', '−'); }
  function sup(n) { return String(n).split('').map(function (c) { return SUP[c] || c; }).join(''); }
  function sci(x, d) { if (x === 0) return '0'; var e = Math.floor(Math.log(Math.abs(x)) / Math.LN10), m = x / Math.pow(10, e); if (Math.abs(m) >= 9.995) { m /= 10; e += 1; } return fm(m, d == null ? 2 : d) + ' × 10' + sup(e); }
  function sig(x, n) { return +x.toPrecision(n); }

  /* drawing helpers for circuit diagrams (navy, ink and orange from the brand palette) */
  var INK = '#0E1B3D', NAVY = '#0E3A8A', OR = '#FF6B0A', MUT = '#5A6278';
  var F = 'font-family="Plus Jakarta Sans, sans-serif"';
  function ln(x1, y1, x2, y2, c, w) { return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + (c || INK) + '" stroke-width="' + (w || 2) + '"/>'; }
  function tx(x, y, s, o) { o = o || {}; return '<text x="' + x + '" y="' + y + '"' + (o.mid ? ' text-anchor="middle"' : '') + (o.b ? ' font-weight="700"' : '') + ' fill="' + (o.c || INK) + '"' + (o.fs ? ' font-size="' + o.fs + '"' : '') + '>' + s + '</text>'; }
  function zz(x1, x2, y, c) { var w = (x2 - x1) / 6, p = [x1 + ',' + y]; for (var i = 0; i < 6; i++) p.push((x1 + w * (i + 0.5)) + ',' + (y + (i % 2 ? 7 : -7))); p.push(x2 + ',' + y); return '<polyline points="' + p.join(' ') + '" fill="none" stroke="' + (c || OR) + '" stroke-width="2.2"/>'; }
  function zzV(x, y1, y2, c) { var h = (y2 - y1) / 6, p = [x + ',' + y1]; for (var i = 0; i < 6; i++) p.push((x + (i % 2 ? 7 : -7)) + ',' + (y1 + h * (i + 0.5))); p.push(x + ',' + y2); return '<polyline points="' + p.join(' ') + '" fill="none" stroke="' + (c || OR) + '" stroke-width="2.2"/>'; }
  function cell(x, y) { return ln(x - 4, y - 14, x - 4, y + 14) + ln(x + 4, y - 7, x + 4, y + 7, INK, 5); }
  function batt(x, y) { return cell(x - 8, y) + ln(x - 4, y, x + 4, y) + cell(x + 8, y); }
  function key(x, y, on) { return '<circle cx="' + x + '" cy="' + y + '" r="9" fill="#fff" stroke="' + INK + '" stroke-width="2"/>' + (on ? '<circle cx="' + x + '" cy="' + y + '" r="3" fill="' + INK + '"/>' : ''); }
  function meter(x, y, L) { return '<circle cx="' + x + '" cy="' + y + '" r="13" fill="#fff" stroke="' + NAVY + '" stroke-width="2"/>' + tx(x, y + 5, L, { mid: 1, b: 1, c: NAVY }); }
  function bulb(x, y) { return '<circle cx="' + x + '" cy="' + y + '" r="11" fill="#fff" stroke="' + INK + '" stroke-width="2"/>' + ln(x - 7.8, y - 7.8, x + 7.8, y + 7.8) + ln(x - 7.8, y + 7.8, x + 7.8, y - 7.8); }
  function rheo(x1, x2, y) { return zz(x1, x2, y) + ln(x1 + 4, y + 13, x2 - 6, y - 11, NAVY, 1.8) + '<path d="M' + (x2 - 2) + ' ' + (y - 15) + ' L' + (x2 - 13) + ' ' + (y - 12) + ' L' + (x2 - 6) + ' ' + (y - 4) + ' z" fill="' + NAVY + '"/>'; }
  function frame(w, h) { return '<svg viewBox="0 0 ' + w + ' ' + h + '" xmlns="http://www.w3.org/2000/svg" ' + F + ' font-size="12"><rect x="1" y="1" width="' + (w - 2) + '" height="' + (h - 2) + '" rx="12" fill="#FBF7EE" stroke="#E8DFC8"/>'; }

  /* circuit symbols */
  var FIG_SYM = (function () {
    var s = frame(540, 300), C = [90, 270, 450], Y = [62, 152, 242];
    function lead(cx, cy, a, b) { return ln(cx - 48, cy, cx - a, cy) + ln(cx + b, cy, cx + 48, cy); }
    s += lead(C[0], Y[0], 4, 4) + cell(C[0], Y[0]) + tx(C[0], Y[0] + 36, 'cell (long line +)', { mid: 1 });
    s += lead(C[1], Y[0], 12, 12) + batt(C[1], Y[0]) + tx(C[1], Y[0] + 36, 'battery (two or more cells)', { mid: 1 });
    s += lead(C[2], Y[0], 9, 9) + key(C[2], Y[0], 0) + tx(C[2], Y[0] + 36, 'plug key open (off)', { mid: 1 });
    s += lead(C[0], Y[1], 9, 9) + key(C[0], Y[1], 1) + tx(C[0], Y[1] + 36, 'plug key closed (on)', { mid: 1 });
    s += lead(C[1], Y[1], 30, 30) + zz(C[1] - 30, C[1] + 30, Y[1]) + tx(C[1], Y[1] + 36, 'resistor', { mid: 1 });
    s += lead(C[2], Y[1], 30, 30) + rheo(C[2] - 30, C[2] + 30, Y[1]) + tx(C[2], Y[1] + 36, 'rheostat', { mid: 1 });
    s += lead(C[0], Y[2], 13, 13) + meter(C[0], Y[2], 'A') + tx(C[0], Y[2] + 36, 'ammeter', { mid: 1 });
    s += lead(C[1], Y[2], 13, 13) + meter(C[1], Y[2], 'V') + tx(C[1], Y[2] + 36, 'voltmeter', { mid: 1 });
    s += lead(C[2], Y[2], 11, 11) + bulb(C[2], Y[2]) + tx(C[2], Y[2] + 36, 'electric bulb', { mid: 1 });
    return s + '</svg>';
  })();

  /* Ohm's law circuit */
  var FIG_OHM = (function () {
    var s = frame(540, 300), T = 80, B = 200, L = 50, Rt = 490;
    s += ln(L, T, 108, T) + batt(120, T) + ln(132, T, 211, T) + key(220, T, 1) + ln(229, T, 307, T) + meter(320, T, 'A') + ln(333, T, 395, T) + rheo(395, 455, T) + ln(455, T, Rt, T);
    s += ln(L, T, L, B) + ln(Rt, T, Rt, B) + ln(L, B, 230, B) + zz(230, 310, B) + ln(310, B, Rt, B);
    s += ln(230, B, 230, 250) + ln(230, 250, 257, 250) + meter(270, 250, 'V') + ln(283, 250, 310, 250) + ln(310, 250, 310, B);
    s += tx(112, 60, '+', { b: 1 }) + tx(130, 60, '−', { b: 1 });
    s += tx(120, 42, 'battery', { mid: 1, b: 1 }) + tx(220, 42, 'key (K)', { mid: 1, b: 1 }) + tx(320, 42, 'ammeter', { mid: 1, b: 1 }) + tx(425, 42, 'rheostat', { mid: 1, b: 1 });
    s += tx(270, 185, 'resistor R (nichrome wire)', { mid: 1, b: 1, c: OR });
    s += tx(296, 276, 'voltmeter across R', { b: 1, c: NAVY });
    s += '<path d="M44 136 L50 150 L56 136 z" fill="' + NAVY + '"/>' + tx(62, 148, 'I', { b: 1, c: NAVY });
    s += tx(66, 236, 'Ammeter in series,', { c: MUT }) + tx(66, 252, 'voltmeter in parallel.', { c: MUT });
    return s + '</svg>';
  })();

  /* series and parallel */
  var FIG_COMBO = (function () {
    var s = frame(540, 320), T = 80, B = 220;
    s += tx(20, 28, 'Series', { b: 1, c: NAVY, fs: 14 }) + tx(290, 28, 'Parallel', { b: 1, c: NAVY, fs: 14 });
    s += ln(30, T, 78, T) + batt(90, T) + ln(102, T, 171, T) + key(180, T, 1) + ln(189, T, 250, T) + ln(30, T, 30, B) + ln(250, T, 250, B);
    s += ln(30, B, 45, B) + zz(45, 95, B) + ln(95, B, 115, B) + zz(115, 165, B) + ln(165, B, 185, B) + zz(185, 235, B) + ln(235, B, 250, B);
    s += tx(70, 204, 'R₁', { mid: 1, b: 1 }) + tx(140, 204, 'R₂', { mid: 1, b: 1 }) + tx(210, 204, 'R₃', { mid: 1, b: 1 });
    s += tx(70, 246, 'V₁', { mid: 1, c: NAVY }) + tx(140, 246, 'V₂', { mid: 1, c: NAVY }) + tx(210, 246, 'V₃', { mid: 1, c: NAVY });
    s += '<path d="M24 136 L30 150 L36 136 z" fill="' + NAVY + '"/>' + tx(40, 148, 'I', { b: 1, c: NAVY });
    s += tx(20, 280, 'Same current I in each.', { c: MUT }) + tx(20, 300, 'Rs = R₁ + R₂ + R₃', { b: 1 });
    s += tx(90, 60, 'V', { mid: 1, b: 1 });
    var X1 = 300, X2 = 520;
    s += ln(X1, T, 358, T) + batt(370, T) + ln(382, T, 441, T) + key(450, T, 1) + ln(459, T, X2, T) + ln(X1, T, X1, 240) + ln(X2, T, X2, 240);
    [140, 190, 240].forEach(function (y, i) { s += ln(X1, y, 380, y) + zz(380, 440, y) + ln(440, y, X2, y) + tx(350, y - 8, 'R' + ['₁', '₂', '₃'][i], { mid: 1, b: 1 }) + tx(480, y - 8, 'I' + ['₁', '₂', '₃'][i], { mid: 1, c: NAVY }); });
    s += tx(370, 60, 'V', { mid: 1, b: 1 });
    s += tx(290, 280, 'Same V across each; currents add.', { c: MUT }) + tx(290, 300, '1/Rp = 1/R₁ + 1/R₂ + 1/R₃', { b: 1 });
    return s + '</svg>';
  })();

  /* domestic circuit */
  var FIG_HOME = (function () {
    var s = frame(540, 270), Lv = 70, N = 120, E = 170, RED = '#C23A3A', GRN = '#1F8B5C';
    s += tx(14, 74, 'live', { b: 1, c: RED }) + tx(14, 124, 'neutral', { b: 1 }) + tx(14, 174, 'earth', { b: 1, c: GRN });
    s += ln(80, Lv, 130, Lv, RED) + '<rect x="130" y="63" width="32" height="14" fill="#fff" stroke="' + RED + '" stroke-width="2"/>' + ln(134, Lv, 158, Lv, RED, 1.2) + ln(162, Lv, 470, Lv, RED);
    s += ln(80, N, 470, N) + ln(80, E, 500, E, GRN);
    s += ln(230, Lv, 230, 84) + bulb(230, 95) + ln(230, 106, 230, N);
    s += ln(330, Lv, 330, 78) + zzV(330, 78, 112) + ln(330, 112, 330, N);
    s += ln(425, Lv, 425, 82) + '<rect x="405" y="82" width="70" height="26" rx="5" fill="#fff" stroke="' + INK + '" stroke-width="2"/>' + ln(455, 108, 455, N) + ln(440, 108, 440, E, GRN);
    s += '<circle cx="440" cy="' + N + '" r="3" fill="#FBF7EE" stroke="' + GRN + '" stroke-width="1.5"/>';
    s += tx(146, 52, 'main fuse', { mid: 1, b: 1, c: RED }) + tx(230, 52, 'bulb', { mid: 1, b: 1 }) + tx(330, 52, 'heater', { mid: 1, b: 1 }) + tx(440, 52, 'iron (metal body)', { mid: 1, b: 1 });
    s += ln(500, E, 500, 205, GRN) + ln(486, 205, 514, 205, GRN, 2.5) + ln(491, 212, 509, 212, GRN, 2.5) + ln(496, 219, 504, 219, GRN, 2.5);
    s += tx(380, 240, 'earth plate in the ground', { mid: 1, c: GRN });
    s += tx(20, 210, 'Appliances are joined in parallel', { c: MUT }) + tx(20, 226, 'between live and neutral (220 V).', { c: MUT });
    s += tx(20, 256, 'Fuse in the live wire; earth wire to the metal body.', { c: MUT });
    return s + '</svg>';
  })();

  window.TS10 = {
    id: 'u4', name: 'TN Class 10 Science',
    lead: 'Electricity is the most problem-heavy Physics unit of the SSLC paper. It starts with charge, current and potential difference, moves to Ohm’s law and resistivity, then to resistors in series and parallel, the heating effect of current, electric power and the electricity used at home. Learn each law with its formula and unit, draw the circuit diagrams neatly, and practise the numerical problems in the labs until series, parallel, power and bills feel routine.',
    path: [
      ['Charge, current and voltage', 'Learn I = Q/t and V = W/Q with their units, and the circuit symbols. Draw a simple circuit with an ammeter and a voltmeter from memory.'],
      ['Ohm’s law and resistivity', 'State Ohm’s law, learn the V–I graph and the verification experiment, then R = ρL/A, conductance and conductivity. Work the Ohm’s law lab.'],
      ['Series and parallel', 'Derive Rs and Rp, learn what stays the same in each, and solve series, parallel and mixed circuits in the combination lab.'],
      ['Heating effect and power', 'Derive H = I²Rt, learn the uses (heater, fuse, bulb) and P = VI = I²R = V²/R. Work the power lab, including the bill.'],
      ['Domestic circuits', 'Learn the live, neutral and earth wires, the fuse, earthing, overloading, short circuit and LED bulbs.'],
      ['Practise and revise', 'Answer every practice question on paper, especially the 4-mark and 7-mark problems, then the memory cards.']
    ],
    cold: [
      ['Current and charge', 'I = Q/t, unit ampere (A). Charge of an electron e = 1.6 × 10⁻¹⁹ C; 1 C is the charge of 6.25 × 10¹⁸ electrons.'],
      ['Potential difference', 'V = W/Q, unit volt (V): 1 V = 1 J/C. Voltmeter in parallel, ammeter in series.'],
      ['Ohm’s law', 'At constant temperature, I ∝ V, so V = IR. Resistance in ohm (Ω); the V–I graph is a straight line through the origin.'],
      ['Resistivity', 'R = ρL/A; ρ in ohm metre (Ω m). Conductance G = 1/R, conductivity σ = 1/ρ.'],
      ['Series and parallel', 'Series: Rs = R₁ + R₂ + R₃, same current. Parallel: 1/Rp = 1/R₁ + 1/R₂ + 1/R₃, same voltage.'],
      ['Heat, power and energy', 'H = I²Rt; P = VI = I²R = V²/R in watt; 1 kWh = 3.6 × 10⁶ J is one unit on the electricity bill.']
    ],
    topics: [
      {
        id: 'charge', icon: '🔋', name: 'Electric charge and current', sec: 'Electric current and circuit: electric charge, electric current',
        idea: '<p>All matter is made of atoms, which contain <b>electrons</b> (negative charge) and <b>protons</b> (positive charge). Charge is measured in <b>coulomb (C)</b>. The charge on one electron is $e = 1.6 \\times 10^{-19}$ C, so one coulomb is the charge of about <b>6.25 × 10¹⁸ electrons</b>. Any charge is a whole number of electron charges: $Q = ne$.</p><p><b>Electric current</b> is the rate of flow of charge: $I = \\frac{Q}{t}$. Its SI unit is the <b>ampere (A)</b>: one ampere is the current when one coulomb of charge flows through a cross-section of the conductor in one second. Current is measured with an <b>ammeter</b>, always connected <b>in series</b>.</p><p>In a metal wire the charges that move are free electrons, flowing from the negative terminal towards the positive terminal. By convention, the direction of <b>electric current</b> is taken as the direction of flow of positive charge, from the positive terminal to the negative terminal, opposite to the electron flow. A closed, continuous path for the current, from the cell through the components and back, is an <b>electric circuit</b>.</p>',
        f: [['$I = \\frac{Q}{t}$', 'current = charge ÷ time; unit ampere (A)'], ['1 ampere', 'one coulomb of charge passing in one second'], ['$Q = ne$', 'charge as a whole number n of electron charges'], ['$e = 1.6 \\times 10^{-19}$ C', 'charge of one electron'], ['1 coulomb', 'charge of 6.25 × 10¹⁸ electrons'], ['Conventional current', 'from + to − outside the cell, opposite to electron flow']],
        ex: [
          ['A current of 0.5 A flows through a bulb for 10 minutes. Find the charge that flows.', 't = 10 × 60 = 600 s.<br>Q = I × t = 0.5 × 600 = <b>300 C</b>.'],
          ['How many electrons make up the 300 C of the previous example?', 'n = Q/e = 300 / (1.6 × 10⁻¹⁹) = <b>1.875 × 10²¹ electrons</b>.'],
          ['How many electrons pass a point in a wire each second when the current is 1 A?', '1 A means 1 C per second. n = 1 / (1.6 × 10⁻¹⁹) = <b>6.25 × 10¹⁸ electrons</b> per second.']
        ],
        rules: [['Time in seconds.', 'Change minutes and hours to seconds before using I = Q/t.'], ['Current is opposite to electron flow.', 'Electrons go from − to + in the wire; conventional current goes from + to −.']],
        hooks: [['I is charge per second', 'Amperes count coulombs each second.'], ['6.25 and 1.6 go together', '6.25 × 1.6 = 10, so 6.25 × 10¹⁸ electrons × 1.6 × 10⁻¹⁹ C = 1 C.']],
        mist: ['Using minutes for t in I = Q/t.', 'Drawing the current arrow in the direction of electron flow.', 'Connecting an ammeter in parallel.'],
        board: 'Part I asks the unit of current or the charge of an electron. Part II asks you to define current or ampere, or to find a charge or a number of electrons.',
        ask: ['SI unit of current', 'Define one ampere', 'Charge of an electron', 'Find the charge in a given time', 'Number of electrons in 1 C'],
        lab: 'ohmcalc'
      },
      {
        id: 'pd', icon: '🔌', name: 'Potential difference and circuit diagrams', sec: 'Electric potential and potential difference; circuit diagram',
        idea: '<p>Charges flow only when something pushes them. Water flows from a higher level to a lower level; in the same way, positive charge flows from a point at higher <b>electric potential</b> to a point at lower potential. A cell or battery keeps a potential difference between its terminals by its chemical action.</p><p>The <b>electric potential</b> at a point is the work done in bringing a unit positive charge from infinity to that point. The <b>potential difference</b> between two points is the work done in moving a unit positive charge from one point to the other: $V = \\frac{W}{Q}$. Its SI unit is the <b>volt (V)</b>: the potential difference between two points is one volt when one joule of work is done in moving one coulomb of charge between them. It is measured with a <b>voltmeter</b>, always connected <b>in parallel</b> across the component.</p><p>Circuits are drawn with standard <b>symbols</b> so that anyone can read them. Learn the symbols for a cell, a battery, a plug key, a resistor, a rheostat, an ammeter, a voltmeter and a bulb, and draw wires as straight lines with a ruler.</p>',
        fig: FIG_SYM,
        cap: 'Standard symbols for circuit diagrams. In a cell the longer, thinner line is the positive terminal. A rheostat is a variable resistor used to change the current.',
        f: [['$V = \\frac{W}{Q}$', 'potential difference = work done ÷ charge; unit volt'], ['1 volt', '1 joule of work per coulomb of charge: 1 V = 1 J C⁻¹'], ['Electric potential', 'work done to bring a unit positive charge from infinity to the point'], ['Voltmeter', 'measures potential difference; connected in parallel'], ['Ammeter', 'measures current; connected in series']],
        ex: [
          ['60 J of work is done in moving a charge of 5 C between two points. Find the potential difference.', 'V = W/Q = 60/5 = <b>12 V</b>.'],
          ['How much work is done in moving 2 C of charge across a potential difference of 9 V?', 'W = V × Q = 9 × 2 = <b>18 J</b>.']
        ],
        rules: [['Ammeter in series, voltmeter in parallel.', 'An ammeter has very low resistance and a voltmeter very high resistance, so each is placed where it disturbs the circuit least.'], ['The longer line of a cell is positive.', 'In a battery the cells are joined + to −.']],
        hooks: [['Volts push, amps flow', 'Potential difference is the push; current is the flow it causes.'], ['Joule per coulomb', 'A volt is the energy given to each coulomb.']],
        mist: ['Saying potential difference is measured in joule.', 'Connecting a voltmeter in series.', 'Swapping the long and short lines of a cell.'],
        board: 'Part I asks the unit of potential difference or how a voltmeter is connected. Part II asks you to define potential difference or one volt, or a one-line problem with V = W/Q.',
        ask: ['Define potential difference', 'Define one volt', 'Find V from W and Q', 'Draw the symbols of a key, a rheostat and a voltmeter']
      },
      {
        id: 'ohm', icon: '📈', name: 'Ohm’s law', sec: 'Ohm’s law',
        idea: '<p>Georg Simon Ohm found a simple link between the current through a metal wire and the potential difference across it. <b>Ohm’s law</b>: at a constant temperature, the steady current flowing through a conductor is <b>directly proportional</b> to the potential difference between its ends. $I \\propto V$, so $\\frac{V}{I}$ = constant = <b>R</b>, the <b>resistance</b> of the conductor, and $V = IR$.</p><p>The SI unit of resistance is the <b>ohm (Ω)</b>. A conductor has a resistance of one ohm when a current of one ampere flows through it with a potential difference of one volt across it. Resistance is the opposition a conductor offers to the flow of current.</p><p><b>Verifying Ohm’s law.</b> Connect a battery, a key, an ammeter, a resistor (a nichrome wire) and a rheostat in series, and a voltmeter in parallel across the resistor. Change the current with the rheostat and note V and I each time. V/I comes out the same, and the <b>graph of V against I is a straight line through the origin</b>. Its slope gives R.</p>',
        fig: FIG_OHM,
        cap: 'The circuit to verify Ohm’s law. The battery, key, ammeter, rheostat and resistor are in series; the voltmeter is connected in parallel across the resistor R.',
        f: [['Ohm’s law', 'at constant temperature, I ∝ V'], ['$V = IR$', 'potential difference = current × resistance'], ['1 ohm', 'resistance when 1 V across it drives 1 A through it'], ['V–I graph', 'straight line through the origin; slope = R'], ['Rheostat', 'variable resistor used to change the current in the circuit']],
        ex: [
          ['A 6 V battery drives a current of 0.3 A through a resistor. Find its resistance.', 'R = V/I = 6/0.3 = <b>20 Ω</b>.'],
          ['The potential difference across the same resistor is raised to 9 V. What current flows now?', 'I = V/R = 9/20 = <b>0.45 A</b>. (Doubling V would double I, as Ohm’s law says.)'],
          ['The filament of a bulb has a resistance of 1100 Ω while glowing. Find the current it draws from the 220 V mains.', 'I = V/R = 220/1100 = <b>0.2 A</b>.']
        ],
        rules: [['Ohm’s law needs a constant temperature.', 'A bulb filament gets hotter at higher current, so its resistance rises.'], ['Cover the letter you want.', 'In the V-over-I-times-R triangle, cover V to get IR, cover I to get V/R, cover R to get V/I.']],
        hooks: [['VIR triangle', 'V on top, I and R below: V = IR, I = V/R, R = V/I.'], ['Straight line, through zero', 'An ohmic conductor gives a straight V–I graph that starts at the origin.']],
        mist: ['Leaving out “at constant temperature” in the statement.', 'Drawing the V–I graph not passing through the origin.', 'Putting milliamperes into V = IR without changing to amperes.'],
        board: 'Part II asks you to state Ohm’s law or find R, V or I. Part IV can ask the verification experiment with a labelled circuit diagram and the graph.',
        ask: ['State Ohm’s law', 'Define one ohm', 'Find R from V and I', 'Draw the circuit to verify Ohm’s law', 'Shape of the V–I graph'],
        lab: 'ohmexp'
      },
      {
        id: 'resist', icon: '🧵', name: 'Resistance and resistivity', sec: 'Resistance of a material: resistivity, conductance and conductivity',
        idea: '<p>The resistance of a wire depends on its <b>length</b>, its <b>area of cross-section</b>, the <b>material</b> and the <b>temperature</b>. At a given temperature, R is directly proportional to the length L and inversely proportional to the area A: $R \\propto \\frac{L}{A}$, so $R = \\rho \\frac{L}{A}$.</p><p>The constant ρ (rho) is the <b>electrical resistivity</b> of the material. Resistivity is the resistance of a conductor of <b>unit length and unit area of cross-section</b>; its SI unit is the <b>ohm metre (Ω m)</b>. It depends only on the material and the temperature, not on the shape. Metals such as copper and aluminium have very low resistivity (about 10⁻⁸ Ω m) and are good conductors; alloys such as nichrome have a higher resistivity (about 10⁻⁶ Ω m); insulators such as glass and rubber have an enormous resistivity.</p><p>The reciprocal of resistance is <b>conductance</b>, $G = \\frac{1}{R}$, measured in <b>ohm⁻¹ (mho)</b>, also called siemens (S). The reciprocal of resistivity is <b>electrical conductivity</b>, $\\sigma = \\frac{1}{\\rho}$, measured in <b>ohm⁻¹ m⁻¹ (mho m⁻¹)</b>.</p>',
        f: [['$R = \\rho \\frac{L}{A}$', 'resistance from resistivity, length and area'], ['Resistivity ρ', 'resistance of a conductor of unit length and unit area of cross-section; unit Ω m'], ['Conductance $G = \\frac{1}{R}$', 'unit ohm⁻¹ (mho) or siemens'], ['Conductivity $\\sigma = \\frac{1}{\\rho}$', 'unit ohm⁻¹ m⁻¹ (mho m⁻¹)'], ['Depends on', 'length, area of cross-section, material and temperature']],
        ex: [
          ['The resistance of a wire of length 10 m is 2 Ω. Its area of cross-section is 2 × 10⁻⁷ m². Find (i) its resistivity, (ii) its conductance and (iii) its conductivity.', '(i) ρ = RA/L = 2 × 2 × 10⁻⁷ / 10 = <b>4 × 10⁻⁸ Ω m</b>.<br>(ii) G = 1/R = 1/2 = <b>0.5 mho</b> (ohm⁻¹).<br>(iii) σ = 1/ρ = 1/(4 × 10⁻⁸) = <b>2.5 × 10⁷ mho m⁻¹</b>.'],
          ['A wire is replaced by one of the same material with twice the length and half the area of cross-section. How does its resistance change?', 'R = ρL/A. New R = ρ(2L)/(A/2) = 4ρL/A = <b>4 times</b> the old resistance.'],
          ['Find the resistance of 1 m of copper wire of area of cross-section 1 mm². (ρ of copper = 1.7 × 10⁻⁸ Ω m)', 'A = 1 mm² = 1 × 10⁻⁶ m².<br>R = ρL/A = 1.7 × 10⁻⁸ × 1 / 10⁻⁶ = <b>0.017 Ω</b>. That is why copper is used for connecting wires.']
        ],
        rules: [['Square millimetres to square metres: × 10⁻⁶.', '1 mm² = 10⁻⁶ m², not 10⁻³ m².'], ['Resistivity belongs to the material.', 'Cutting or stretching a wire changes R, not ρ.']],
        hooks: [['Long and thin resists', 'R grows with length and shrinks with thickness.'], ['Flip to conduct', 'Conductance and conductivity are just the reciprocals of resistance and resistivity.']],
        mist: ['Giving the unit of resistivity as ohm per metre; it is ohm metre.', 'Using the diameter instead of the area of cross-section.', 'Saying resistivity changes when the wire is cut in half.'],
        board: 'Part I asks the unit of resistivity or what happens to R when the length changes. Part II asks you to define resistivity. Part III gives a problem on resistivity, conductance and conductivity.',
        ask: ['Define resistivity and give its unit', 'Unit of conductance', 'Find ρ from R, L and A', 'Effect of doubling the length', 'Define electrical conductivity'],
        lab: 'material'
      },
      {
        id: 'combo', icon: '🔗', name: 'Resistors in series and in parallel', sec: 'System of resistors: series and parallel connection',
        idea: '<p><b>Series.</b> Resistors joined end to end, so that the <b>same current</b> flows through each, are in series. The supply voltage is shared: $V = V_1 + V_2 + V_3$. Since $V_1 = IR_1$, $V_2 = IR_2$, $V_3 = IR_3$ and for the whole combination $V = IR_s$, we get $IR_s = IR_1 + IR_2 + IR_3$, so</p><p style="text-align:center">$R_s = R_1 + R_2 + R_3$</p><p>The effective resistance in series is <b>more than the largest</b> single resistance. If one component breaks, the whole circuit stops.</p><p><b>Parallel.</b> Resistors joined between the same two points, so that the <b>same potential difference</b> is across each, are in parallel. The total current divides: $I = I_1 + I_2 + I_3$. Since $I_1 = \\frac{V}{R_1}$ and so on, and $I = \\frac{V}{R_p}$, we get</p><p style="text-align:center">$\\frac{1}{R_p} = \\frac{1}{R_1} + \\frac{1}{R_2} + \\frac{1}{R_3}$</p><p>The effective resistance in parallel is <b>less than the smallest</b> single resistance. Each branch works on its own, which is why homes are wired in parallel. For two resistors, $R_p = \\frac{R_1R_2}{R_1 + R_2}$ (product over sum).</p>',
        fig: FIG_COMBO,
        cap: 'Left: three resistors in series with a battery and a key; the same current flows through each and the voltages add. Right: three resistors in parallel; each has the same voltage and the branch currents add.',
        f: [['Series', '$R_s = R_1 + R_2 + R_3$; same current, voltages add'], ['Parallel', '$\\frac{1}{R_p} = \\frac{1}{R_1} + \\frac{1}{R_2} + \\frac{1}{R_3}$; same voltage, currents add'], ['Two in parallel', '$R_p = \\frac{R_1R_2}{R_1 + R_2}$'], ['n equal resistors R', 'series: nR; parallel: R/n'], ['Size', 'Rs is more than the largest; Rp is less than the smallest']],
        ex: [
          ['Resistors of 2 Ω, 3 Ω and 5 Ω are joined in series to a 10 V battery. Find the effective resistance, the current and the voltage across each.', 'Rs = 2 + 3 + 5 = <b>10 Ω</b>.<br>I = V/Rs = 10/10 = <b>1 A</b> (the same through each).<br>V₁ = 1 × 2 = 2 V, V₂ = 1 × 3 = 3 V, V₃ = 1 × 5 = 5 V. Check: 2 + 3 + 5 = 10 V.'],
          ['Find the effective resistance when 3 Ω and 6 Ω are joined in parallel.', '1/Rp = 1/3 + 1/6 = 2/6 + 1/6 = 3/6 = 1/2, so <b>Rp = 2 Ω</b>. (Product over sum: 18/9 = 2 Ω.) It is less than 3 Ω, the smaller one.'],
          ['A 4 Ω resistor is joined in series with a parallel pair of 6 Ω and 3 Ω, across a 12 V battery. Find the current drawn from the battery.', 'Parallel pair: 6 × 3/(6 + 3) = 2 Ω.<br>Total R = 4 + 2 = 6 Ω.<br>I = 12/6 = <b>2 A</b>. (Voltage across the pair = 2 × 2 = 4 V, so 4/6 = 0.67 A flows through 6 Ω and 4/3 = 1.33 A through 3 Ω.)']
        ],
        rules: [['Series adds resistances; parallel adds reciprocals.', 'Do not forget to flip 1/Rp at the end.'], ['Series shares voltage; parallel shares current.', 'Series: same I. Parallel: same V.']],
        hooks: [['Series is a single road', 'One path: the same current everywhere, and one break stops all.'], ['Parallel is many lanes', 'More lanes, easier flow: Rp gets smaller as you add branches.']],
        mist: ['Giving 1/Rp as the answer without taking the reciprocal.', 'Saying the current is the same in parallel branches.', 'Getting a parallel result larger than the smallest resistor (a sure sign of an error).'],
        board: 'Part I asks the effect of joining resistors in parallel. Part III asks you to derive Rs or Rp. Part IV gives a circuit problem with both series and parallel parts.',
        ask: ['Derive the effective resistance in series', 'Derive the effective resistance in parallel', 'Three equal resistors in parallel', 'Current through each branch', 'Why are homes wired in parallel?'],
        lab: 'combo'
      },
      {
        id: 'heating', icon: '♨️', name: 'Heating effect of current', sec: 'Heating effect of current: Joule’s law and its applications',
        idea: '<p>When a current flows through a resistor, electrical energy is changed into <b>heat</b>. This is the <b>heating effect of current</b>, or <b>Joule heating</b>. The work done in moving a charge Q across a potential difference V is $W = VQ$. Since $Q = It$ and $V = IR$, the heat produced is $H = VIt = I^2Rt$.</p><p><b>Joule’s law of heating</b>: the heat produced in a conductor is directly proportional to (i) the <b>square of the current</b>, (ii) the <b>resistance</b> and (iii) the <b>time</b> for which the current flows: $H = I^2Rt$, in joule. Double the current and the heat becomes four times.</p><p><b>Applications.</b> <b>Electric heaters, irons and toasters</b> use coils of <b>nichrome</b>, which has a high resistivity, a high melting point and does not oxidise easily when red hot. A <b>fuse</b> is a short wire of an alloy of tin and lead with a <b>low melting point</b>, connected in series in the live wire; if the current becomes too large, it melts and breaks the circuit. The <b>filament bulb</b> uses <b>tungsten</b>, which has a very high melting point and glows white-hot; the bulb is filled with an inert gas such as argon or nitrogen to make the filament last longer. Such bulbs waste most of their energy as heat, which is why LED bulbs have replaced them.</p>',
        f: [['$H = I^2Rt$', 'heat in joule; I in A, R in Ω, t in s'], ['Also', '$H = VIt = \\frac{V^2}{R}t$'], ['Joule’s law', 'H ∝ I², H ∝ R, H ∝ t'], ['Heating element', 'nichrome: high resistivity, high melting point, does not oxidise easily'], ['Fuse wire', 'tin-lead alloy with a low melting point, in series in the live wire'], ['Bulb filament', 'tungsten: very high melting point; inert gas inside']],
        ex: [
          ['A current of 2 A flows through a 50 Ω resistor for 5 minutes. Find the heat produced.', 't = 5 × 60 = 300 s.<br>H = I²Rt = 2² × 50 × 300 = 4 × 50 × 300 = <b>60 000 J</b> (60 kJ).'],
          ['The current through a heater coil is doubled, everything else staying the same. How does the heat produced in a given time change?', 'H ∝ I². New H = (2I)²Rt = 4I²Rt, so the heat becomes <b>four times</b>.']
        ],
        rules: [['Square the current.', 'H depends on I², so a small rise in current gives a big rise in heat.'], ['Fuse in series, in the live wire.', 'A fuse in parallel or in the neutral wire would not protect anything.']],
        hooks: [['I-squared-R-t', 'Say it as one word: “eye-square-are-tee”.'], ['Nichrome cooks, tungsten glows, tin-lead melts', 'Heater, bulb, fuse.']],
        mist: ['Forgetting to square the current.', 'Using minutes for t.', 'Saying a fuse wire has a high melting point.'],
        board: 'Part I asks the material of a heating element or a fuse. Part II asks why tungsten is used in bulbs. Part III asks you to state and derive Joule’s law, or a heat problem.',
        ask: ['State Joule’s law of heating', 'Derive H = I²Rt', 'Why nichrome for heaters?', 'Why tungsten for filaments?', 'How does a fuse protect a circuit?']
      },
      {
        id: 'power', icon: '💡', name: 'Electric power and energy', sec: 'Electric power and the commercial unit of energy',
        idea: '<p><b>Electric power</b> is the rate at which electrical energy is used or produced: $P = \\frac{W}{t}$. Since $W = VIt$, $P = VI$, and with Ohm’s law also $P = I^2R = \\frac{V^2}{R}$. The SI unit is the <b>watt (W)</b>: one watt is the power when one joule of energy is used in one second (1 W = 1 J s⁻¹ = 1 V × 1 A). A larger unit is the kilowatt (1 kW = 1000 W).</p><p>An appliance marked “60 W, 220 V” uses 60 J of energy every second when it is connected to 220 V. From the rating you can find the current it draws (I = P/V) and its resistance (R = V²/P).</p><p>Energy is power multiplied by time: $E = Pt$. For homes the joule is far too small, so the electricity board uses the <b>kilowatt hour (kWh)</b>, the <b>commercial unit of electrical energy</b>: the energy used by a 1 kW appliance in 1 hour. 1 kWh = 1000 W × 3600 s = <b>3.6 × 10⁶ J</b>. One kWh is the “one unit” on your electricity bill. To find a bill, add up the kWh used by each appliance (power in kW × hours used) and multiply by the rate per unit in ₹.</p>',
        f: [['$P = VI$', 'power = voltage × current; unit watt (W)'], ['$P = I^2R = \\frac{V^2}{R}$', 'other forms, using Ohm’s law'], ['1 watt', '1 joule per second'], ['$E = Pt$', 'energy = power × time'], ['1 kWh', '= 3.6 × 10⁶ J; one “unit” on the bill (commercial unit of energy)']],
        ex: [
          ['A bulb is rated 60 W, 220 V. Find the current it draws and its resistance.', 'I = P/V = 60/220 = <b>0.27 A</b>.<br>R = V²/P = 220²/60 = 48 400/60 = <b>806.7 Ω</b>.'],
          ['Show that 1 kWh = 3.6 × 10⁶ J.', '1 kWh = 1 kW × 1 h = 1000 W × 3600 s = 3 600 000 J = <b>3.6 × 10⁶ J</b>.'],
          ['A house uses 4 LED bulbs of 10 W for 6 hours a day, 2 fans of 60 W for 10 hours a day and an electric iron of 1000 W for 30 minutes a day. Find the cost of electricity for 30 days at ₹6 per unit (a rate taken only for practice).', 'Bulbs: 4 × 10 × 6 = 240 Wh. Fans: 2 × 60 × 10 = 1200 Wh. Iron: 1000 × 0.5 = 500 Wh.<br>Per day: 240 + 1200 + 500 = 1940 Wh = 1.94 kWh.<br>For 30 days: 1.94 × 30 = 58.2 kWh (units).<br>Cost = 58.2 × 6 = <b>₹349.20</b>.']
        ],
        rules: [['Watts to kilowatts before kWh.', 'Divide by 1000, and use time in hours.'], ['Joules need seconds; kWh needs hours.', 'Do not mix the two systems in one line.']],
        hooks: [['P = VI, “pie”', 'Power is volts times amps.'], ['Unit = kWh', 'One unit on the bill is one kilowatt for one hour.']],
        mist: ['Multiplying watts by hours and calling it kWh without dividing by 1000.', 'Calling the kWh a unit of power; it is a unit of energy.', 'Using P = V²/R with the current instead of the voltage.'],
        board: 'Part I asks the commercial unit of energy or 1 kWh in joule. Part II asks you to define power. Part III and Part IV give power, current-from-rating and electricity bill problems.',
        ask: ['Define electric power and its unit', 'Commercial unit of energy', 'Show 1 kWh = 3.6 × 10⁶ J', 'Current and resistance of a bulb from its rating', 'Cost of electricity for a month'],
        lab: 'power'
      },
      {
        id: 'home', icon: '🏠', name: 'Domestic electric circuits and LED', sec: 'Domestic electric circuits; LED bulb and LED television',
        idea: '<p>Electricity reaches our homes from the electricity board through a meter as <b>alternating current at 220 V and 50 Hz</b>. Three wires run through the house. The <b>live wire</b> is at a high potential; the <b>neutral wire</b> is at zero potential and completes the circuit; the <b>earth wire</b> is a safety wire joined to a metal plate buried deep in the ground. In older Indian wiring the colours were red for live, black for neutral and green for earth (newer wiring uses brown, blue and green-yellow).</p><p>All appliances are connected <b>in parallel</b> between the live and neutral wires, so each gets the full 220 V and can be switched on and off on its own. Switches and <b>fuses</b> are placed in the <b>live wire</b>. Many homes now use a <b>miniature circuit breaker (MCB)</b>, a switch that trips off automatically when the current is too large.</p><p><b>Overloading</b> happens when too many appliances are run from one socket or circuit, so the total current is more than the wiring can safely carry. A <b>short circuit</b> happens when the live and neutral wires touch directly, for example through damaged insulation; the resistance becomes almost zero and a very large current flows. In both cases the fuse melts (or the MCB trips) and cuts off the supply. <b>Earthing</b> joins the metal body of an appliance to the earth wire, so that if current leaks to the body it flows safely to the ground instead of through a person.</p><p><b>LED bulbs</b> (light-emitting diodes) give light directly from a semiconductor. Compared with filament bulbs they use much less power for the same light, waste little energy as heat, last much longer and contain no mercury. LED television screens use the same idea.</p>',
        fig: FIG_HOME,
        cap: 'A simple domestic circuit. The bulb, the heater and the iron are in parallel between the live and neutral wires. The main fuse is in the live wire, and the metal body of the iron is joined to the earth wire, which runs to a plate buried in the ground.',
        f: [['Supply in India', 'alternating current, 220 V, 50 Hz'], ['Live wire', 'high potential; fuses and switches go here'], ['Neutral wire', 'zero potential; completes the circuit'], ['Earth wire', 'joins metal bodies to the ground for safety'], ['Overloading', 'too much total current from too many appliances on one circuit'], ['Short circuit', 'live and neutral touch; resistance near zero, huge current'], ['LED bulb', 'less power, little heat, long life, no mercury']],
        ex: [
          ['A kitchen circuit is rated 15 A at 220 V. Can a 2000 W heater and a 1500 W geyser be run on it together?', 'Maximum safe power = V × I = 220 × 15 = 3300 W.<br>Total power needed = 2000 + 1500 = 3500 W, which is more than 3300 W.<br>So <b>no</b>: the circuit would be overloaded and the fuse would blow. (Current needed = 3500/220 = 15.9 A, more than 15 A.)'],
          ['Why must the fuse be placed in the live wire and not in the neutral wire?', 'If the fuse were in the neutral wire, a melted fuse would stop the current, but the appliance would still be joined to the <b>live wire at high potential</b>, so touching it could give a shock. In the live wire, a melted fuse cuts the appliance off from the high potential.']
        ],
        rules: [['Everything at home is in parallel.', 'Except the fuse and the switch, which are in series with what they control.'], ['Earth wire carries current only on a fault.', 'Normally no current flows in it.']],
        hooks: [['Live, Neutral, Earth: L-N-E', 'Live brings, neutral returns, earth protects.'], ['Overload is too many, short is too close', 'Overloading: too many appliances. Short circuit: live and neutral touching.']],
        mist: ['Saying appliances at home are joined in series.', 'Confusing overloading with a short circuit.', 'Putting the fuse or switch in the neutral wire.'],
        board: 'Part I asks the voltage and frequency of the supply in India, or how appliances are connected. Part II asks the difference between overloading and a short circuit, or why earthing is needed. Part IV can ask domestic circuits with a diagram and a bill problem.',
        ask: ['Voltage and frequency of domestic supply', 'Why are appliances in parallel?', 'Overloading and short circuit', 'Importance of earthing', 'Advantages of LED bulbs'],
        lab: 'serpar'
      }
    ],
    sheet: [
      { h: 'Quantities, formulas and units', head: ['Quantity', 'Formula', 'SI unit'], rows: [
        ['Current', 'I = Q/t', 'ampere (A)'],
        ['Potential difference', 'V = W/Q', 'volt (V)'],
        ['Resistance', 'R = V/I', 'ohm (Ω)'],
        ['Resistivity', 'ρ = RA/L', 'ohm metre (Ω m)'],
        ['Conductance', 'G = 1/R', 'ohm⁻¹ (mho), siemens'],
        ['Conductivity', 'σ = 1/ρ', 'ohm⁻¹ m⁻¹ (mho m⁻¹)'],
        ['Heat produced', 'H = I²Rt', 'joule (J)'],
        ['Power', 'P = VI = I²R = V²/R', 'watt (W)'],
        ['Energy', 'E = Pt', 'joule; kWh for bills']] },
      { h: 'Series and parallel', head: ['', 'Series', 'Parallel'], rows: [
        ['Same in every resistor', 'current', 'potential difference'],
        ['Shared among resistors', 'potential difference', 'current'],
        ['Effective resistance', 'Rs = R₁ + R₂ + R₃', '1/Rp = 1/R₁ + 1/R₂ + 1/R₃'],
        ['Compared with the parts', 'more than the largest', 'less than the smallest'],
        ['One part fails', 'whole circuit stops', 'other branches keep working']] },
      { h: 'Laws and definitions', rows: [
        ['Ohm’s law', 'at constant temperature, the steady current through a conductor is directly proportional to the potential difference across it'],
        ['Joule’s law of heating', 'heat produced is proportional to the square of the current, the resistance and the time'],
        ['Resistivity', 'resistance of a conductor of unit length and unit area of cross-section'],
        ['One volt', 'one joule of work done to move one coulomb of charge'],
        ['Electric power', 'rate of using electrical energy; P = W/t']] },
      { h: 'Numbers to remember', rows: [['Charge of an electron', '1.6 × 10⁻¹⁹ C'], ['Electrons in 1 C', '6.25 × 10¹⁸'], ['1 kWh', '3.6 × 10⁶ J'], ['Domestic supply in India', '220 V, 50 Hz AC'], ['Materials', 'nichrome (heater), tungsten (filament), tin-lead (fuse), copper (wires)']] }
    ],
    labs: [
      {
        id: 'ohmcalc', icon: '🧮', title: 'Charge, Ohm’s law and resistivity calculator', desc: 'New numbers every time: charge from current, the number of electrons, V = IR in all three forms, and resistivity from a wire.', type: 'calc',
        gens: [
          { name: 'Charge from current', gen: function (R) { var I = R.pick([0.2, 0.5, 0.8, 1.2, 1.5, 2, 2.5, 3]), m = R.int(1, 20), Q = I * m * 60;
            return { q: 'A current of <b>' + I + ' A</b> flows through a lamp for <b>' + m + ' minute' + (m > 1 ? 's' : '') + '</b>. Find the charge that flows.', ans: Q, unit: 'C', dp: 1,
              steps: 't = ' + m + ' × 60 = ' + (m * 60) + ' s.<br>Q = I × t = ' + I + ' × ' + (m * 60) + ' = <b>' + fm(Q, 1) + ' C</b>.' }; } },
          { name: 'Number of electrons', gen: function (R) { var Q = R.pick([0.4, 0.8, 1, 2, 4, 8, 10, 16, 20, 32]), n = Q / 1.6e-19, ans = n / 1e18;
            return { q: 'How many electrons carry a charge of <b>' + Q + ' C</b>? (e = 1.6 × 10⁻¹⁹ C) Give the answer as a number times 10¹⁸.', ans: ans, unit: '× 10¹⁸ electrons', dp: 2,
              steps: 'n = Q/e = ' + Q + ' / (1.6 × 10⁻¹⁹) = ' + sci(n, 3) + ' = <b>' + fm(ans, 2) + ' × 10¹⁸ electrons</b>.' }; } },
          { name: 'Ohm’s law: V, I or R', gen: function (R) { var V = R.pick([1.5, 3, 4.5, 6, 9, 12, 24, 220]), Rr = V === 220 ? R.pick([110, 220, 440, 1100]) : R.pick([2, 4, 5, 6, 8, 10, 12, 20, 25, 40, 50, 100]), I = V / Rr, k = R.int(0, 2);
            if (k === 0) return { q: 'A potential difference of <b>' + V + ' V</b> is applied across a resistor of <b>' + Rr + ' Ω</b>. Find the current.', ans: I, unit: 'A', dp: 4, steps: 'I = V/R = ' + V + ' / ' + Rr + ' = <b>' + fm(I, 4) + ' A</b>.' };
            if (k === 1) return { q: 'A current of <b>' + fm(I, 4) + ' A</b> flows through a <b>' + Rr + ' Ω</b> resistor. Find the potential difference across it.', ans: +fm(I, 4) * Rr, unit: 'V', dp: 2, steps: 'V = IR = ' + fm(I, 4) + ' × ' + Rr + ' = <b>' + fm(+fm(I, 4) * Rr, 2) + ' V</b>.' };
            return { q: 'A <b>' + V + ' V</b> supply drives a current of <b>' + fm(I, 4) + ' A</b> through a resistor. Find its resistance.', ans: V / +fm(I, 4), unit: 'Ω', dp: 2, steps: 'R = V/I = ' + V + ' / ' + fm(I, 4) + ' = <b>' + fm(V / +fm(I, 4), 2) + ' Ω</b>.' }; } },
          { name: 'Resistivity of a wire', gen: function (R) { var m = R.pick([['copper', 1.7], ['aluminium', 2.8], ['tungsten', 5.6], ['nichrome', 110]]), L = R.pick([0.5, 1, 2, 5, 10, 20]), A = R.pick([0.1, 0.2, 0.5, 1, 2]), Rw = sig(m[1] * 1e-8 * L / (A * 1e-6), 3), rho = Rw * A * 1e-6 / L, ans = rho / 1e-8;
            return { q: 'A wire of ' + m[0] + ' is <b>' + L + ' m</b> long, with an area of cross-section of <b>' + A + ' mm²</b>. Its resistance is <b>' + Rw + ' Ω</b>. Find the resistivity of ' + m[0] + '. Give the answer as a number times 10⁻⁸ Ω m.', ans: ans, unit: '× 10⁻⁸ Ω m', dp: 2,
              steps: 'A = ' + A + ' mm² = ' + A + ' × 10⁻⁶ m².<br>ρ = RA/L = ' + Rw + ' × ' + A + ' × 10⁻⁶ / ' + L + ' = ' + sci(rho, 3) + ' Ω m = <b>' + fm(ans, 2) + ' × 10⁻⁸ Ω m</b>.' }; } }
        ]
      },
      {
        id: 'combo', icon: '🔗', title: 'Series and parallel calculator', desc: 'Fresh circuits each time: series current, parallel resistance, total current in parallel, and a mixed circuit.', type: 'calc',
        gens: [
          { name: 'Series: current', gen: function (R) { var a = R.pick([1, 2, 3, 4, 5]), b = R.pick([2, 3, 6, 8, 10]), c = R.pick([4, 5, 12, 15, 20]), V = R.pick([6, 9, 12, 24]), s = a + b + c, I = V / s;
            return { q: 'Resistors of <b>' + a + ' Ω, ' + b + ' Ω and ' + c + ' Ω</b> are joined in series to a <b>' + V + ' V</b> battery. Find the current in the circuit.', ans: I, unit: 'A', dp: 3,
              steps: 'Rs = ' + a + ' + ' + b + ' + ' + c + ' = ' + s + ' Ω.<br>I = V/Rs = ' + V + ' / ' + s + ' = <b>' + fm(I, 3) + ' A</b>, the same through each resistor.<br>Voltages: ' + fm(I * a, 2) + ' V, ' + fm(I * b, 2) + ' V and ' + fm(I * c, 2) + ' V, which add up to ' + V + ' V.' }; } },
          { name: 'Parallel: resistance', gen: function (R) { var set = R.pick([[2, 3, 6], [3, 6], [4, 12], [6, 12], [10, 15], [2, 4, 4], [6, 6, 6], [12, 6, 4], [20, 30], [5, 20]]), inv = set.reduce(function (s, r) { return s + 1 / r; }, 0), Rp = 1 / inv;
            return { q: 'Resistors of <b>' + set.join(' Ω, ') + ' Ω</b> are joined in parallel. Find the effective resistance.', ans: Rp, unit: 'Ω', dp: 2,
              steps: '1/Rp = ' + set.map(function (r) { return '1/' + r; }).join(' + ') + ' = ' + fm(inv, 4) + '.<br>Rp = 1 / ' + fm(inv, 4) + ' = <b>' + fm(Rp, 2) + ' Ω</b>, less than the smallest, ' + Math.min.apply(null, set) + ' Ω.' }; } },
          { name: 'Parallel: total current', gen: function (R) { var a = R.pick([2, 3, 4, 5, 6]), b = R.pick([8, 10, 12, 15, 20]), V = R.pick([6, 12, 24, 30]), i1 = V / a, i2 = V / b, I = i1 + i2;
            return { q: 'A <b>' + a + ' Ω</b> and a <b>' + b + ' Ω</b> resistor are joined in parallel across a <b>' + V + ' V</b> supply. Find the total current drawn from the supply.', ans: I, unit: 'A', dp: 2,
              steps: 'Same voltage across each: I₁ = ' + V + '/' + a + ' = ' + fm(i1, 3) + ' A, I₂ = ' + V + '/' + b + ' = ' + fm(i2, 3) + ' A.<br>I = I₁ + I₂ = <b>' + fm(I, 2) + ' A</b>.<br>(Check: Rp = ' + a + ' × ' + b + '/(' + a + ' + ' + b + ') = ' + fm(a * b / (a + b), 3) + ' Ω, and ' + V + '/' + fm(a * b / (a + b), 3) + ' = ' + fm(I, 2) + ' A.)' }; } },
          { name: 'Mixed circuit', gen: function (R) { var r1 = R.pick([1, 2, 3, 4, 5, 8]), pr = R.pick([[6, 3], [12, 6], [4, 4], [6, 12], [10, 10], [12, 4], [20, 5]]), V = R.pick([6, 9, 12, 18, 24]), rp = pr[0] * pr[1] / (pr[0] + pr[1]), tot = r1 + rp, I = V / tot;
            return { q: 'A <b>' + r1 + ' Ω</b> resistor is joined in series with a parallel pair of <b>' + pr[0] + ' Ω and ' + pr[1] + ' Ω</b>, across a <b>' + V + ' V</b> battery. Find the current drawn from the battery.', ans: I, unit: 'A', dp: 3,
              steps: 'Parallel pair: ' + pr[0] + ' × ' + pr[1] + '/(' + pr[0] + ' + ' + pr[1] + ') = ' + fm(rp, 3) + ' Ω.<br>Total resistance = ' + r1 + ' + ' + fm(rp, 3) + ' = ' + fm(tot, 3) + ' Ω.<br>I = ' + V + ' / ' + fm(tot, 3) + ' = <b>' + fm(I, 3) + ' A</b>.' }; } }
        ]
      },
      {
        id: 'power', icon: '💡', title: 'Heat, power and electricity bill calculator', desc: 'New numbers each time: Joule heating, the current and resistance of an appliance from its rating, and a monthly bill in ₹.', type: 'calc',
        gens: [
          { name: 'Joule heating', gen: function (R) { var I = R.pick([0.5, 1, 1.5, 2, 2.5, 3, 4, 5]), Rr = R.pick([5, 10, 20, 25, 40, 50, 100]), m = R.pick([1, 2, 5, 10, 15]), t = m * 60, H = I * I * Rr * t;
            return { q: 'A current of <b>' + I + ' A</b> flows through a <b>' + Rr + ' Ω</b> heating coil for <b>' + m + ' minute' + (m > 1 ? 's' : '') + '</b>. Find the heat produced in kilojoule.', ans: H / 1000, unit: 'kJ', dp: 3,
              steps: 't = ' + m + ' × 60 = ' + t + ' s.<br>H = I²Rt = ' + I + '² × ' + Rr + ' × ' + t + ' = ' + fm(I * I, 2) + ' × ' + Rr + ' × ' + t + ' = ' + fm(H, 0) + ' J = <b>' + fm(H / 1000, 3) + ' kJ</b>.' }; } },
          { name: 'Rating: current and resistance', gen: function (R) { var P = R.pick([15, 40, 60, 75, 100, 200, 500, 750, 1000, 1500, 2000]), V = 220, k = R.int(0, 1), I = P / V, Rr = V * V / P, nm = P >= 500 ? R.pick(['an electric iron', 'a room heater', 'an electric kettle']) : R.pick(['a bulb', 'a ceiling fan', 'a television']);
            if (k === 0) return { q: nm.charAt(0).toUpperCase() + nm.slice(1) + ' is rated <b>' + P + ' W, 220 V</b>. Find the current it draws.', ans: I, unit: 'A', dp: 3, steps: 'P = VI, so I = P/V = ' + P + '/220 = <b>' + fm(I, 3) + ' A</b>.' };
            return { q: nm.charAt(0).toUpperCase() + nm.slice(1) + ' is rated <b>' + P + ' W, 220 V</b>. Find its resistance when working.', ans: Rr, unit: 'Ω', dp: 1, steps: 'P = V²/R, so R = V²/P = 220²/' + P + ' = 48 400/' + P + ' = <b>' + fm(Rr, 1) + ' Ω</b>.' }; } },
          { name: 'Electricity bill', gen: function (R) { var nb = R.int(2, 6), pb = R.pick([9, 12, 15, 40, 60]), hb = R.pick([4, 5, 6, 8]), nf = R.int(1, 3), pf = 75, hf = R.pick([6, 8, 10, 12]), ap = R.pick([['an electric iron', 1000, 0.5, '30 minutes'], ['a water heater', 2000, 1, '1 hour'], ['a television', 120, 4, '4 hours'], ['a refrigerator', 200, 12, '12 hours']]), rate = R.pick([4.5, 5, 6, 6.5, 8]), d = 30,
              eb = nb * pb * hb, ef = nf * pf * hf, ea = ap[1] * ap[2], day = (eb + ef + ea) / 1000, units = day * d, cost = units * rate;
            return { q: 'A house uses <b>' + nb + ' bulbs of ' + pb + ' W</b> for <b>' + hb + ' hours</b> a day, <b>' + nf + ' fan' + (nf > 1 ? 's' : '') + ' of 75 W</b> for <b>' + hf + ' hours</b> a day and ' + ap[0] + ' of <b>' + ap[1] + ' W</b> for <b>' + ap[3] + '</b> a day. Find the cost of electricity for 30 days at <b>₹' + rate + ' per unit</b> (a rate taken only for practice).', ans: cost, unit: '₹', dp: 2,
              steps: 'Energy per day: bulbs ' + nb + ' × ' + pb + ' × ' + hb + ' = ' + eb + ' Wh; fans ' + nf + ' × 75 × ' + hf + ' = ' + ef + ' Wh; ' + ap[0].replace(/^an? /, '') + ' ' + ap[1] + ' × ' + ap[2] + ' = ' + fm(ea, 0) + ' Wh.<br>Total per day = ' + fm(eb + ef + ea, 0) + ' Wh = ' + fm(day, 3) + ' kWh.<br>For 30 days = ' + fm(day, 3) + ' × 30 = ' + fm(units, 2) + ' kWh (units).<br>Cost = ' + fm(units, 2) + ' × ' + rate + ' = <b>₹' + cost.toFixed(2) + '</b>.' }; } }
        ]
      },
      {
        id: 'serpar', icon: '🔀', title: 'Series or parallel?', desc: 'Sort each fact to the kind of connection it describes.', type: 'sort',
        cats: ['Series', 'Parallel'],
        items: [
          ['The same current flows through every resistor', 0, 'In series there is only one path, so the current is the same everywhere.'],
          ['The same potential difference is across every resistor', 1, 'Each parallel branch is joined to the same two points.'],
          ['Effective resistance is the sum: R₁ + R₂ + R₃', 0, 'In series the resistances simply add.'],
          ['The reciprocal of the effective resistance is the sum of the reciprocals', 1, '1/Rp = 1/R₁ + 1/R₂ + 1/R₃.'],
          ['Effective resistance is more than the largest resistor', 0, 'Adding resistances in series always gives a larger total.'],
          ['Effective resistance is less than the smallest resistor', 1, 'Each new branch gives the current another path.'],
          ['If one bulb fuses, all the others go off', 0, 'A break anywhere in a series circuit breaks the only path.'],
          ['Each appliance can be switched on and off on its own', 1, 'Each branch has its own switch and works independently.'],
          ['The supply voltage is shared among the resistors', 0, 'V = V₁ + V₂ + V₃ in series.'],
          ['The total current divides among the branches', 1, 'I = I₁ + I₂ + I₃ in parallel.'],
          ['The way appliances are wired in a house', 1, 'Every appliance gets the full 220 V and its own switch.'],
          ['The way a fuse is joined with the appliance it protects', 0, 'All the current to the appliance must pass through the fuse.']
        ]
      },
      {
        id: 'material', icon: '🧰', title: 'Which material, and why?', desc: 'Sort each use or property to the material that suits it.', type: 'sort',
        cats: ['Nichrome', 'Tungsten', 'Copper', 'Tin-lead alloy'],
        items: [
          ['Heating element of an electric iron', 0, 'Nichrome has a high resistivity, so it gets hot, and it does not oxidise easily when red hot.'],
          ['Coil of a toaster or a room heater', 0, 'Heating coils are made of nichrome for the same reasons.'],
          ['High resistivity and does not burn away when red hot', 0, 'These are the properties that make nichrome a good heating element.'],
          ['Filament of an incandescent bulb', 1, 'Tungsten can glow white-hot without melting.'],
          ['Very high melting point, so it can glow white-hot', 1, 'This is why tungsten is used for filaments.'],
          ['Connecting wires in a house', 2, 'Copper has a very low resistivity, so little energy is wasted as heat.'],
          ['Very low resistivity, so the wire stays cool', 2, 'Copper and aluminium are used for wires because of this.'],
          ['Fuse wire', 3, 'A fuse is a tin-lead alloy wire that melts when the current is too large.'],
          ['Low melting point, so it melts when the current is too high', 3, 'This property lets the fuse break the circuit quickly.']
        ]
      },
      {
        id: 'ohmexp', icon: '🔬', title: 'Verifying Ohm’s law, step by step', desc: 'Put the steps of the Ohm’s law experiment in order.', type: 'order',
        items: [
          'Connect the battery, plug key, ammeter, rheostat and the resistor (nichrome wire) in series.',
          'Connect the voltmeter in parallel across the resistor.',
          'Close the key and set the rheostat so that a small current flows.',
          'Note the ammeter reading I and the voltmeter reading V.',
          'Change the rheostat to get different currents, and note V and I each time (at least five sets).',
          'Find V/I for each set: it comes out the same, equal to the resistance R.',
          'Plot V against I: a straight line through the origin shows that V ∝ I, which is Ohm’s law.'
        ],
        done: 'Ohm’s law verified: V/I is constant and the V–I graph is a straight line through the origin, whose slope is R.'
      }
    ],
    quiz: [
      { t: 'MCQ', q: 'The SI unit of electric current is', o: ['volt', 'ampere', 'coulomb', 'ohm'], a: 1, why: 'Current is measured in ampere (A): one coulomb per second.', topic: 'charge' },
      { t: 'MCQ', q: 'The charge on one electron is', o: ['1.6 × 10⁻¹⁹ C', '6.25 × 10¹⁸ C', '9.1 × 10⁻³¹ C', '1 C'], a: 0, why: 'e = 1.6 × 10⁻¹⁹ C. 6.25 × 10¹⁸ is the number of electrons in 1 C, and 9.1 × 10⁻³¹ kg is the mass of an electron.', topic: 'charge' },
      { t: 'MCQ', q: 'One volt is equal to', o: ['1 J s⁻¹', '1 C J⁻¹', '1 J C⁻¹', '1 A Ω⁻¹'], a: 2, why: 'V = W/Q, so 1 V = 1 joule per coulomb.', topic: 'pd' },
      { t: 'MCQ', q: 'A voltmeter is connected', o: ['in parallel across the component', 'in series with the component', 'anywhere in the main line', 'only between the key and the cell'], a: 0, why: 'A voltmeter measures the potential difference between two points, so it is joined across them, in parallel.', topic: 'pd' },
      { t: 'MCQ', q: 'Ohm’s law holds good only when this is kept constant:', o: ['current', 'potential difference', 'temperature', 'charge'], a: 2, why: 'Ohm’s law is true at a constant temperature (physical conditions unchanged).', topic: 'ohm' },
      { t: 'MCQ', q: 'The slope of a V–I graph (V on the y-axis, I on the x-axis) of a conductor gives its', o: ['resistance', 'current', 'power', 'charge'], a: 0, why: 'V/I = R, so the slope of the straight line is the resistance.', topic: 'ohm' },
      { t: 'MCQ', q: 'The SI unit of resistivity is', o: ['ohm', 'ohm per metre', 'ohm metre', 'mho'], a: 2, why: 'ρ = RA/L has the unit Ω × m²/m = Ω m.', topic: 'resist' },
      { t: 'MCQ', q: 'A wire is replaced by one of the same material and thickness but twice as long. Its resistance becomes', o: ['half', 'double', 'four times', 'the same'], a: 1, why: 'R = ρL/A: doubling L doubles R.', topic: 'resist' },
      { t: 'MCQ', q: 'The SI unit of conductance is', o: ['ohm⁻¹ (mho)', 'ohm metre', 'ohm', 'volt per metre'], a: 0, why: 'Conductance G = 1/R, so its unit is ohm⁻¹, also called mho or siemens.', topic: 'resist' },
      { t: 'MCQ', q: 'Three resistors of 6 Ω each are joined in parallel. The effective resistance is', o: ['18 Ω', '6 Ω', '3 Ω', '2 Ω'], a: 3, why: '1/Rp = 1/6 + 1/6 + 1/6 = 3/6, so Rp = 2 Ω. For n equal resistors, Rp = R/n.', topic: 'combo' },
      { t: 'MCQ', q: 'In a series circuit, the quantity that is the same through every resistor is the', o: ['potential difference', 'power', 'current', 'heat produced'], a: 2, why: 'There is only one path in a series circuit, so the same current flows through each resistor.', topic: 'combo' },
      { t: 'MCQ', q: 'The effective resistance of resistors joined in parallel is', o: ['more than the largest resistance', 'equal to the sum of the resistances', 'between the smallest and the largest', 'less than the smallest resistance'], a: 3, why: 'Each extra branch gives the current another path, so Rp is less than the smallest resistance.', topic: 'combo' },
      { t: 'MCQ', q: 'The commercial unit of electrical energy is the', o: ['kilowatt', 'joule', 'watt', 'kilowatt hour'], a: 3, why: 'Electricity bills count energy in kilowatt hours (kWh), called units. The kilowatt and the watt are units of power.', topic: 'power' },
      { t: 'MCQ', q: '1 kWh is equal to', o: ['3.6 × 10⁶ J', '3.6 × 10³ J', '1000 J', '36 × 10⁶ J'], a: 0, why: '1 kWh = 1000 W × 3600 s = 3.6 × 10⁶ J.', topic: 'power' },
      { t: 'MCQ', q: 'The heating element of an electric iron is made of', o: ['tungsten', 'copper', 'aluminium', 'nichrome'], a: 3, why: 'Nichrome has a high resistivity, a high melting point and does not oxidise easily when red hot.', topic: 'heating' },
      { t: 'MCQ', q: 'A fuse wire should have', o: ['a high melting point', 'a low melting point', 'a very low resistance like copper', 'to be joined in parallel with the appliance'], a: 1, why: 'A fuse must melt quickly when the current is too large, so it is a tin-lead alloy with a low melting point, joined in series.', topic: 'heating' },
      { t: 'MCQ', q: 'If the current through a resistor is doubled, the heat produced in the same time becomes', o: ['double', 'half', 'four times', 'the same'], a: 2, why: 'H = I²Rt: doubling I multiplies H by 2² = 4.', topic: 'heating' },
      { t: 'MCQ', q: 'Electricity is supplied to Indian homes as alternating current of', o: ['110 V, 60 Hz', '220 V, 50 Hz', '220 V, 60 Hz', '440 V, 50 Hz'], a: 1, why: 'The domestic supply in India is 220 V AC at a frequency of 50 Hz.', topic: 'home' },
      { t: 'MCQ', q: 'Household appliances are connected', o: ['in series', 'partly in series and partly in parallel', 'in series with the earth wire', 'in parallel'], a: 3, why: 'In parallel each appliance gets the full 220 V and has its own switch.', topic: 'home' },
      { t: 'MCQ', q: 'An appliance draws 5 A from the 220 V mains. Its power is', o: ['44 W', '1100 W', '225 W', '4400 W'], a: 1, why: 'P = VI = 220 × 5 = 1100 W.', topic: 'power' },
      { t: 'AR', as: 'The filament of an electric bulb is made of tungsten.', re: 'Tungsten has a very high melting point, so it can glow white-hot without melting.', a: 0, why: 'Both are true, and the high melting point is exactly why tungsten is chosen.', topic: 'heating' },
      { t: 'AR', as: 'The resistance of a conductor increases with its length.', re: 'Electric current is the rate of flow of charge.', a: 1, why: 'Both statements are true, but the definition of current does not explain why resistance depends on length (R = ρL/A does).', topic: 'resist' },
      { t: 'AR', as: 'Household appliances are connected in parallel.', re: 'In a parallel circuit, the current is the same in every branch.', a: 2, why: 'The assertion is true. The reason is false: in parallel the voltage is the same across every branch, and the current divides.', topic: 'home' },
      { t: 'AR', as: 'The effective resistance of resistors in parallel is more than the largest of them.', re: 'In parallel, the reciprocal of the effective resistance is the sum of the reciprocals of the separate resistances.', a: 3, why: 'The assertion is false: Rp is less than the smallest resistance. The reason is the correct parallel formula.', topic: 'combo' },
      { t: 'SA', m: 2, q: 'State Ohm’s law.', sol: '<ul><li>At a <b>constant temperature</b>, the steady current flowing through a conductor is <b>directly proportional to the potential difference</b> between its two ends. (1 mark)</li><li>I ∝ V, or V = IR, where R is the resistance of the conductor. (1 mark)</li></ul>', topic: 'ohm' },
      { t: 'SA', m: 2, q: 'Define electrical resistivity and give its SI unit.', sol: '<ul><li>Electrical resistivity is the <b>resistance of a conductor of unit length and unit area of cross-section</b>; ρ = RA/L. (1 mark)</li><li>SI unit: <b>ohm metre (Ω m)</b>. (1 mark)</li></ul>', topic: 'resist' },
      { t: 'SA', m: 2, q: 'A current of 0.5 A flows through a lamp for 10 minutes. Find the charge that flows and the number of electrons it contains.', sol: '<ul><li>Q = It = 0.5 × 600 = <b>300 C</b>. (1 mark)</li><li>n = Q/e = 300 / (1.6 × 10⁻¹⁹) = <b>1.875 × 10²¹ electrons</b>. (1 mark)</li></ul>', topic: 'charge' },
      { t: 'SA', m: 2, q: 'Define potential difference and one volt.', sol: '<ul><li>Potential difference between two points is the <b>work done in moving a unit positive charge</b> from one point to the other: V = W/Q. (1 mark)</li><li>It is <b>one volt</b> when <b>one joule</b> of work is done in moving <b>one coulomb</b> of charge between the points. (1 mark)</li></ul>', topic: 'pd' },
      { t: 'SA', m: 2, q: 'Why is tungsten used for the filament of an electric bulb?', sol: '<ul><li>Tungsten has a <b>very high melting point</b>, so it can be heated until it glows white-hot without melting. (1 mark)</li><li>It has a high resistivity, so enough heat is produced; the bulb is filled with an inert gas so the filament lasts longer. (1 mark)</li></ul>', topic: 'heating' },
      { t: 'SA', m: 2, q: 'Define electric power. What is its SI unit, and what is the commercial unit of electrical energy?', sol: '<ul><li>Electric power is the <b>rate at which electrical energy is used</b>: P = W/t = VI. Its SI unit is the <b>watt (W)</b>. (1 mark)</li><li>The commercial unit of electrical energy is the <b>kilowatt hour (kWh)</b>; 1 kWh = 3.6 × 10⁶ J. (1 mark)</li></ul>', topic: 'power' },
      { t: 'SA', m: 2, q: 'Why are household appliances connected in parallel and not in series?', sol: '<ul><li>In parallel, each appliance gets the <b>full supply voltage of 220 V</b> and draws the current it needs. (1 mark)</li><li>Each appliance can be <b>switched on and off on its own</b>; if one fails, the others keep working. In series the voltage would be shared and one failure would stop them all. (1 mark)</li></ul>', topic: 'home' },
      { t: 'SA', m: 2, q: 'Distinguish between overloading and short circuit.', sol: '<ul><li><b>Overloading</b>: too many appliances are run on one circuit, so the total current drawn is more than the wiring can safely carry. (1 mark)</li><li><b>Short circuit</b>: the live and neutral wires touch directly (for example through damaged insulation), so the resistance becomes almost zero and a very large current flows. (1 mark)</li></ul>', topic: 'home' },
      { t: 'SA', m: 4, q: 'Derive an expression for the effective resistance of three resistors connected in series.', sol: '<ul><li>Let R₁, R₂ and R₃ be joined in series to a battery of potential difference V. The <b>same current I</b> flows through each. (1 mark)</li><li>The potential differences across them are V₁ = IR₁, V₂ = IR₂, V₃ = IR₃, and V = V₁ + V₂ + V₃. (1 mark)</li><li>If Rs is the effective resistance, V = I × Rs, so I × Rs = IR₁ + IR₂ + IR₃. (1 mark)</li><li>Dividing by I: <b>Rs = R₁ + R₂ + R₃</b>. The effective resistance in series is the sum of the separate resistances. (1 mark)</li></ul>', topic: 'combo' },
      { t: 'SA', m: 4, q: 'Derive an expression for the effective resistance of three resistors connected in parallel.', sol: '<ul><li>Let R₁, R₂ and R₃ be joined in parallel across a potential difference V. The <b>same V</b> is across each. (1 mark)</li><li>The currents are I₁ = V/R₁, I₂ = V/R₂, I₃ = V/R₃, and the total current is I = I₁ + I₂ + I₃. (1 mark)</li><li>If Rp is the effective resistance, I = V/Rp. So V/Rp = V/R₁ + V/R₂ + V/R₃. (1 mark)</li><li>Dividing by V: <b>1/Rp = 1/R₁ + 1/R₂ + 1/R₃</b>. (1 mark)</li></ul>', topic: 'combo' },
      { t: 'SA', m: 4, q: 'State Joule’s law of heating and derive the expression for the heat produced in a resistor.', sol: '<ul><li><b>Joule’s law</b>: the heat produced in a resistor is directly proportional to the square of the current, the resistance and the time for which the current flows. (1 mark)</li><li>Work done in moving a charge Q across a potential difference V is W = VQ. (1 mark)</li><li>Since Q = It, W = VIt; and since V = IR, W = I²Rt. (1 mark)</li><li>This work appears as heat: <b>H = I²Rt</b> joule. (1 mark)</li></ul>', topic: 'heating' },
      { t: 'SA', m: 4, q: 'The resistance of a wire of length 10 m is 2 Ω. If its area of cross-section is 2 × 10⁻⁷ m², find (i) its resistivity, (ii) its conductance and (iii) its conductivity.', sol: '<ul><li>Given R = 2 Ω, L = 10 m, A = 2 × 10⁻⁷ m². (1 mark)</li><li>(i) ρ = RA/L = 2 × 2 × 10⁻⁷ / 10 = <b>4 × 10⁻⁸ Ω m</b>. (1 mark)</li><li>(ii) G = 1/R = 1/2 = <b>0.5 mho</b>. (1 mark)</li><li>(iii) σ = 1/ρ = 1/(4 × 10⁻⁸) = <b>2.5 × 10⁷ mho m⁻¹</b>. (1 mark)</li></ul>', topic: 'resist' },
      { t: 'SA', m: 4, q: 'A house uses 4 LED bulbs of 10 W each for 6 hours a day, 2 fans of 60 W each for 10 hours a day and an electric iron of 1000 W for 30 minutes a day. Find the cost of electricity for 30 days at ₹6 per unit.', sol: '<ul><li>Energy per day: bulbs 4 × 10 × 6 = 240 Wh; fans 2 × 60 × 10 = 1200 Wh; iron 1000 × 0.5 = 500 Wh. (1 mark)</li><li>Total per day = 1940 Wh = 1.94 kWh. (1 mark)</li><li>For 30 days = 1.94 × 30 = 58.2 kWh (units). (1 mark)</li><li>Cost = 58.2 × 6 = <b>₹349.20</b>. (1 mark)</li></ul>', topic: 'power' },
      { t: 'SA', m: 7, q: '(a) State Ohm’s law. (b) Draw a labelled circuit diagram and describe an experiment to verify it. (c) What graph do you get, and what does its slope give?', sol: '<p><b>(a)</b> (1 mark) At a constant temperature, the steady current through a conductor is directly proportional to the potential difference between its ends: V = IR.</p><p><b>(b)</b> (4 marks) Diagram: a battery, a plug key, an ammeter, a rheostat and a resistor (nichrome wire) all in <b>series</b>, with a <b>voltmeter in parallel</b> across the resistor; every part labelled. Close the key and set the rheostat to give a small current. Note the ammeter reading I and the voltmeter reading V. Change the rheostat to get different currents and note V and I each time. Work out V/I for every set: it is the same each time, equal to the resistance R.</p><p><b>(c)</b> (2 marks) A graph of V against I is a <b>straight line passing through the origin</b>, showing V ∝ I. Its <b>slope gives the resistance R</b> of the conductor.</p>', topic: 'ohm' },
      { t: 'SA', m: 7, q: 'Three resistors of 2 Ω, 3 Ω and 6 Ω are available. (a) Find their effective resistance when joined in series and when joined in parallel. (b) When they are joined in parallel across a 6 V battery, find the current through each resistor and the total current. (c) Find the power drawn from the battery in the parallel case, and the current if they were joined in series to the same battery.', sol: '<p><b>(a)</b> (2 marks) Series: Rs = 2 + 3 + 6 = <b>11 Ω</b>. Parallel: 1/Rp = 1/2 + 1/3 + 1/6 = 3/6 + 2/6 + 1/6 = 1, so <b>Rp = 1 Ω</b>.</p><p><b>(b)</b> (3 marks) Each resistor has 6 V across it. I₁ = 6/2 = <b>3 A</b>, I₂ = 6/3 = <b>2 A</b>, I₃ = 6/6 = <b>1 A</b>. Total current I = 3 + 2 + 1 = <b>6 A</b> (check: V/Rp = 6/1 = 6 A).</p><p><b>(c)</b> (2 marks) Power in parallel: P = VI = 6 × 6 = <b>36 W</b>. In series: I = V/Rs = 6/11 = <b>0.55 A</b>.</p>', topic: 'combo' },
      { t: 'SA', m: 7, q: '(a) With a labelled diagram, explain how electricity is distributed in a house: the live, neutral and earth wires, the fuse and the parallel connection. (b) Why is earthing necessary? (c) A 1500 W heater is used for 2 hours every day. Find the energy used in 30 days and its cost at ₹5 per unit.', sol: '<p><b>(a)</b> (3 marks) Diagram: three lines, live (red), neutral (black) and earth (green); a main fuse in the live wire; appliances such as a bulb, a heater and an iron joined in <b>parallel</b> between live and neutral; the metal body of the iron joined to the earth wire, which goes to a plate buried in the ground. The supply is 220 V, 50 Hz AC. The <b>live wire</b> is at high potential, the <b>neutral wire</b> at zero potential completes the circuit, and the <b>fuse</b> in the live wire melts if the current is too large (overloading or short circuit). In parallel every appliance gets 220 V and has its own switch.</p><p><b>(b)</b> (2 marks) If the live wire touches the metal body of an appliance, the leakage current flows through the <b>earth wire to the ground</b> instead of through a person, so the user does not get a severe shock; the large current also blows the fuse.</p><p><b>(c)</b> (2 marks) Energy per day = 1.5 kW × 2 h = 3 kWh. In 30 days = 3 × 30 = <b>90 kWh</b>. Cost = 90 × 5 = <b>₹450</b>.</p>', topic: 'home' }
    ],
    cards: [
      ['SI unit of current', 'ampere: 1 A = 1 C s⁻¹'], ['Charge of an electron', '1.6 × 10⁻¹⁹ C'], ['Electrons in 1 coulomb', '6.25 × 10¹⁸'],
      ['Potential difference', 'V = W/Q; 1 V = 1 J C⁻¹'], ['Ammeter and voltmeter', 'ammeter in series, voltmeter in parallel'], ['Ohm’s law', 'at constant temperature, I ∝ V; V = IR'],
      ['V–I graph', 'straight line through the origin; slope = R'], ['Resistivity', 'R = ρL/A; unit ohm metre'], ['Conductance and conductivity', 'G = 1/R (mho); σ = 1/ρ (mho m⁻¹)'],
      ['Series', 'Rs = R₁ + R₂ + R₃; same current'], ['Parallel', '1/Rp = 1/R₁ + 1/R₂ + 1/R₃; same voltage'], ['Two in parallel', 'product over sum: R₁R₂/(R₁ + R₂)'],
      ['Joule’s law', 'H = I²Rt'], ['Heating element', 'nichrome'], ['Bulb filament', 'tungsten, with an inert gas inside'], ['Fuse wire', 'tin-lead alloy, low melting point, in series in the live wire'],
      ['Electric power', 'P = VI = I²R = V²/R; unit watt'], ['Commercial unit of energy', 'kilowatt hour (kWh), one unit on the bill'], ['1 kWh in joule', '3.6 × 10⁶ J'],
      ['Domestic supply in India', '220 V, 50 Hz AC'], ['Short circuit', 'live and neutral touch; huge current'], ['Earthing', 'leakage current goes to the ground, not through you'], ['LED bulb', 'less power, little heat, long life, no mercury']
    ],
    exam: {
      intro: 'Electricity is the most problem-heavy Physics unit of the SSLC paper and turns up in every part: units and quick choices in Part I, laws and one-line problems in Part II, derivations and problems on resistivity, series and parallel, heating and bills in Part III, and the Ohm’s law experiment, a circuit problem or domestic circuits in Part IV. The board publishes no marks per unit, but this unit rewards practice more than any other.',
      steps: ['Write the given data with units, change minutes to seconds (or hours for kWh) and mm² to m² before you substitute.', 'Write the formula in letters first, then substitute, then give the answer with its unit.', 'For a combination, simplify the parallel parts first, then add the series parts; check that Rp is less than the smallest resistor.', 'For a derivation, say what is the same (I in series, V in parallel), write the three small equations, add, and divide.', 'For a bill, find Wh for each appliance, add, change to kWh, multiply by the days and then by the rate in ₹.', 'For the Ohm’s law experiment, draw the circuit with a ruler and label every part, then describe the readings and the graph.'],
      present: ['Draw circuit diagrams with a ruler, using the standard symbols, with the voltmeter clearly in parallel.', 'Show the working line by line: formula, substitution, answer with unit.', 'Box the final answer and write its unit: A, V, Ω, Ω m, J, W, kWh or ₹.'],
      traps: ['Leaving out “at constant temperature” in Ohm’s law.', 'Forgetting to take the reciprocal at the end of a parallel calculation.', 'Using minutes instead of seconds in I = Q/t or H = I²Rt.', 'Calling kWh a unit of power; it is a unit of energy.', 'Writing ohm per metre for resistivity; it is ohm metre.', 'Putting the fuse in the neutral wire or in parallel.'],
      plan: [['Day 1', 'Charge, current, potential difference, the symbols and Ohm’s law; the Ohm’s law order lab and twenty questions in the first calculator.'], ['Day 2', 'Resistivity, conductance and conductivity, then series and parallel derivations; the combination calculator and the series-or-parallel sort.'], ['Day 3', 'Heating effect, power, energy and bills, then domestic circuits and LED; the power calculator and the materials sort.'], ['Day 4', 'All practice questions on paper, especially the 4-mark and 7-mark problems, and the memory cards twice.']]
    }
  };
})();
