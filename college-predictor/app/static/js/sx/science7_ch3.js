/* Science Studio (CBSE Class 7), Chapter 3 Electricity: Circuits and their Components: Quick sheet and Tips and tricks
   (drawn by static/js/studio_extras.js with the figure kit static/js/studio_figs.js; shapes in tools/studio_extras/check.js).
   Scope: NCERT Curiosity Class 7, Chapter 3, and the lesson page static/js/science7_ch3.js. Symbols as in the book (Table 3.2):
   cell = long thin line (+) and short thick line (−); battery = cell symbols in a row, + of one to − of the next;
   lamp = a circle with a cross inside; LED = a triangle against a bar with two arrows pointing away
   (the triangle points the way current can pass); switch = a lever between two dots, lifted (OFF, open) or touching (ON, closed).
   Current is taken to flow from the + terminal, round the circuit, to the − terminal; every arrow in the figures follows that.
   Safety notes from the book: never touch or test mains sockets or switches, never with wet hands, use only cells; never join the
   two terminals of a cell directly with a wire. No TeX. */
(function () {
  var F = window.SX_FIG, C = F.C;
  var K = { glow: '#fff1b8', cellBody: '#ffd2a6', metal: '#aab1c0', cap: '#8a8f9c', brass: '#d9b25a', glass: '#eef6ff' };
  function T(x, y, t, o) { return F.lab(x, y, t, Object.assign({ s: 11, c: C.navy, b: 1 }, o || {})); }
  function N(x, y, t, o) { return F.lab(x, y, t, Object.assign({ s: 10, c: C.ink }, o || {})); }
  function W(x1, y1, x2, y2) { return F.line(x1, y1, x2, y2, { c: C.ink, w: 1.5 }); }
  // ---- symbols, each centred at (x, y) on a horizontal wire; the wire stops at the half-width given in the comment
  function cellS(x, y) { return F.cellSym(x, y); }                                      // half-width 4
  function batS(x, y) {                                                                   // half-width 14
    return F.line(x - 14, y - 12, x - 14, y + 12, { c: C.ink, w: 1.6 }) + F.line(x - 6, y - 6, x - 6, y + 6, { c: C.ink, w: 3.2 }) + W(x - 6, y, x + 6, y) +
      F.line(x + 6, y - 12, x + 6, y + 12, { c: C.ink, w: 1.6 }) + F.line(x + 14, y - 6, x + 14, y + 6, { c: C.ink, w: 3.2 }) +
      F.lab(x - 21, y - 12, '+', { s: 11, b: 1, c: C.bad }) + F.lab(x + 22, y - 10, '−', { s: 12, b: 1, c: C.navy });
  }
  function lampS(x, y, on) {                                                              // half-width 10
    var s = '', k, a;
    if (on) for (k = 0; k < 8; k++) { a = k * Math.PI / 4 + Math.PI / 8; s += F.line(x + 13 * Math.cos(a), y + 13 * Math.sin(a), x + 17 * Math.cos(a), y + 17 * Math.sin(a), { c: C.amber, w: 1.3 }); }
    return s + F.circ(x, y, 10, { fill: on ? K.glow : '#ffffff', c: C.ink, w: 1.5 }) + F.line(x - 7.1, y - 7.1, x + 7.1, y + 7.1, { c: C.ink, w: 1.4 }) + F.line(x - 7.1, y + 7.1, x + 7.1, y - 7.1, { c: C.ink, w: 1.4 });
  }
  function ledS(x, y, on) {                                                               // half-width 7; triangle points right
    return F.poly([[x - 7, y - 8], [x - 7, y + 8], [x + 7, y]], { fill: on ? C.or2 : '#ffffff', c: C.ink, w: 1.4 }) + F.line(x + 7, y - 8, x + 7, y + 8, { c: C.ink, w: 1.8 }) +
      F.arrow(x - 1, y - 10, x + 5, y - 18, { c: on ? C.or : C.ink, w: 1.1, h: 4 }) + F.arrow(x + 5, y - 9, x + 11, y - 17, { c: on ? C.or : C.ink, w: 1.1, h: 4 });
  }
  function swS(x, y, closed) {                                                            // half-width 12
    return F.dot(x - 12, y, C.ink, 2.6) + F.dot(x + 12, y, C.ink, 2.6) + (closed ? F.line(x - 12, y, x + 12, y, { c: C.ink, w: 1.8 }) : F.line(x - 12, y, x + 9, y - 11, { c: C.ink, w: 1.8 }));
  }
  function cur(x, y, dir) { var d = { l: [-1, 0], r: [1, 0], u: [0, -1], dn: [0, 1] }[dir]; return F.arrow(x - d[0] * 6, y - d[1] * 6, x + d[0] * 6, y + d[1] * 6, { c: C.or, w: 1.6, h: 6 }); }

  // ---- figures (each a function, so every place gets its own copy)
  // a loop: cell at top (x 70), switch at top (x 130), lamp at the bottom (x 100). Current: out of + (left plate), anticlockwise on screen
  function figCircuit(closed, bat) {
    var s = bat ? W(30, 26, 56, 26) + batS(70, 26) + W(84, 26, 118, 26) : W(30, 26, 66, 26) + cellS(70, 26) + W(74, 26, 118, 26);
    s += swS(130, 26, closed) + W(142, 26, 170, 26) + W(170, 26, 170, 92) + W(30, 26, 30, 92) + W(30, 92, 90, 92) + lampS(100, 92, closed) + W(110, 92, 170, 92);
    if (closed) s += cur(bat ? 43 : 48, 26, 'l') + cur(30, 60, 'dn') + cur(60, 92, 'r') + cur(170, 60, 'u') + cur(bat ? 101 : 96, 26, 'l');
    s += N(70, 46, bat ? 'battery' : 'cell', { s: 9 }) + N(130, 46, closed ? 'switch ON' : 'switch OFF', { s: 9 }) + N(100, 116, closed ? 'closed: lamp glows' : 'open: no current', { s: 9.5, b: 1, c: closed ? C.ok : C.bad });
    return F.svg(200, 124, s, (bat ? 'a torch circuit with a battery of two cells: ' : '') + (closed ? 'a closed circuit with the switch ON; current flows from the positive terminal round the circuit to the negative terminal and the lamp glows' : 'an open circuit: the switch is OFF, there is a gap, no current flows and the lamp does not glow'));
  }
  function figCell() {
    var s = F.rect(40, 20, 110, 36, { fill: K.cellBody, c: C.navy, w: 1.4, r: 5 }) + F.rect(150, 31, 8, 14, { fill: K.cap, c: C.navy, w: 1.2, r: 2 }) + F.rect(36, 22, 4, 32, { fill: K.metal, c: C.navy, w: 1, r: 1 });
    s += T(136, 38, '+', { s: 14, c: C.bad }) + T(54, 38, '−', { s: 14 });
    s += N(176, 62, 'metal cap (+)', { s: 9 }) + F.line(162, 54, 158, 46, { c: C.mut, w: 0.8 }) + N(34, 70, 'flat disc (−)', { s: 9 }) + F.line(36, 62, 38, 55, { c: C.mut, w: 0.8 });
    s += W(64, 96, 96, 96) + cellS(100, 96) + W(104, 96, 136, 96) + N(160, 96, 'symbol', { s: 9, c: C.mut, a: 'start' });
    return F.svg(220, 116, s, 'an electric cell: the small metal cap is the positive terminal and the flat metal disc is the negative terminal; its symbol is a long thin line for + and a short thick line for −');
  }
  function figBattery() {
    function c1(x) { return F.rect(x, 16, 62, 26, { fill: K.cellBody, c: C.navy, w: 1.3, r: 4 }) + F.rect(x + 62, 23, 6, 12, { fill: K.cap, c: C.navy, w: 1, r: 2 }) + T(x + 52, 29, '+', { s: 12, c: C.bad }) + T(x + 10, 29, '−', { s: 12 }); }
    var s = c1(26) + c1(96) + N(95, 52, '+ cap touches − disc', { s: 9, c: C.or, b: 1 }) + F.line(95, 46, 95, 36, { c: C.or, w: 0.9 });
    s += W(50, 86, 81, 86) + batS(95, 86) + W(109, 86, 140, 86) + N(166, 86, 'symbol', { s: 9, c: C.mut, a: 'start' });
    return F.svg(220, 106, s, 'a battery of two cells joined in a line, the positive cap of one touching the negative disc of the next; the symbol is two cell symbols in a row');
  }
  function figLamps() {
    var s = '<path d="M30 54 C14 44 14 14 40 12 C66 14 66 44 50 54 Z" fill="' + K.glass + '" stroke="' + C.navy + '" stroke-width="1.4"/>' + F.path('M34 54 L36 30 L44 30 L46 54', { c: C.mut, w: 1 }) +
      F.path('M36 30 q2 -5 4 0 q2 -5 4 0', { c: C.or, w: 1.6 });
    s += F.rect(30, 54, 20, 14, { fill: K.metal, c: C.navy, w: 1.2, r: 2 }) + F.circ(40, 71, 3, { fill: K.brass, c: C.navy, w: 1 });
    s += N(40, 6, 'filament', { s: 8.5, c: C.or }) + N(78, 60, 'metal case', { s: 8.5, a: 'start' }) + F.line(52, 60, 76, 60, { c: C.mut, w: 0.8 }) + N(78, 74, 'metal tip', { s: 8.5, a: 'start' }) + F.line(44, 72, 76, 74, { c: C.mut, w: 0.8 });
    s += N(40, 92, 'filament lamp', { s: 9.5, b: 1, c: C.navy });
    s += '<path d="M150 40 L150 22 A10 10 0 0 1 170 22 L170 40 Z" fill="#ffd9bd" stroke="' + C.navy + '" stroke-width="1.4"/>' + F.rect(147, 40, 26, 4, { fill: '#ffd9bd', c: C.navy, w: 1.2, r: 1 });
    s += F.line(154, 44, 154, 80, { c: C.ink, w: 1.6 }) + F.line(166, 44, 166, 68, { c: C.ink, w: 1.6 });
    s += N(144, 84, 'longer +', { s: 8.5, a: 'end', c: C.bad, b: 1 }) + N(176, 70, 'shorter −', { s: 8.5, a: 'start', b: 1 });
    s += N(160, 98, 'LED', { s: 9.5, b: 1, c: C.navy });
    return F.svg(224, 104, s, 'two kinds of lamp: a filament lamp whose terminals are the metal case and the metal tip, and an LED whose longer wire is positive and shorter wire is negative');
  }
  function figSymbols() {
    var items = [['cell', function (x, y) { return W(x - 18, y, x - 4, y) + cellS(x, y) + W(x + 4, y, x + 18, y); }],
      ['battery', function (x, y) { return W(x - 24, y, x - 14, y) + batS(x, y) + W(x + 14, y, x + 24, y); }],
      ['lamp', function (x, y) { return W(x - 22, y, x - 10, y) + lampS(x, y, false) + W(x + 10, y, x + 22, y); }],
      ['LED', function (x, y) { return W(x - 20, y, x - 7, y) + ledS(x, y, false) + W(x + 7, y, x + 20, y); }],
      ['switch OFF', function (x, y) { return W(x - 22, y, x - 12, y) + swS(x, y, false) + W(x + 12, y, x + 22, y); }],
      ['switch ON', function (x, y) { return W(x - 22, y, x - 12, y) + swS(x, y, true) + W(x + 12, y, x + 22, y); }]];
    var s = '';
    items.forEach(function (it, i) { var x = 40 + (i % 3) * 76, y = 26 + Math.floor(i / 3) * 56; s += it[1](x, y) + N(x, y + 22, it[0], { s: 9, b: 1, c: C.navy }); });
    s += W(20, 124, 60, 124) + N(68, 124, 'wire: a plain line', { s: 9, b: 1, c: C.navy, a: 'start' });
    return F.svg(228, 134, s, 'circuit symbols: cell, battery, lamp, LED, switch OFF, switch ON and a wire');
  }
  function figTester() {
    var s = W(26, 22, 56, 22) + cellS(60, 22) + W(64, 22, 120, 22) + lampS(130, 22, true) + W(140, 22, 180, 22) + W(26, 22, 26, 70) + W(180, 22, 180, 70) + W(26, 70, 76, 70) + W(130, 70, 180, 70);
    s += F.dot(76, 70, C.ink, 2.6) + F.dot(130, 70, C.ink, 2.6) + F.rect(80, 64, 34, 12, { fill: K.metal, c: C.navy, w: 1.1, r: 5 }) + F.circ(120, 70, 7, { fill: K.metal, c: C.navy, w: 1.1 }) + F.circ(120, 70, 2.5, { fill: '#ffffff', c: C.navy, w: 0.8 });
    s += N(103, 88, 'metal key in the gap', { s: 9 }) + T(48, 104, 'conductor: glows', { s: 9.5, c: C.ok }) + T(160, 104, 'insulator: dark', { s: 9.5, c: C.bad });
    return F.svg(210, 112, s, 'a tester: a cell, a lamp and a gap; a metal key placed across the gap makes the lamp glow, so the key is a conductor');
  }
  function figShort() {
    var s = F.rect(50, 30, 90, 30, { fill: K.cellBody, c: C.navy, w: 1.3, r: 4 }) + F.rect(140, 39, 7, 12, { fill: K.cap, c: C.navy, w: 1, r: 2 }) + T(128, 45, '+', { s: 12, c: C.bad }) + T(62, 45, '−', { s: 12 });
    s += F.path('M147 45 Q170 45 170 20 Q170 6 95 6 Q30 6 30 26 Q30 45 50 45', { c: C.bad, w: 1.6 });
    s += F.line(84, 70, 108, 94, { c: C.bad, w: 2.4 }) + F.line(108, 70, 84, 94, { c: C.bad, w: 2.4 });
    s += N(160, 82, 'cell gets hot', { s: 9, b: 1, c: C.bad }) + N(160, 96, 'and runs down', { s: 9, c: C.bad }) + N(40, 88, 'never', { s: 9.5, b: 1, c: C.bad });
    return F.svg(210, 104, s, 'never join the two terminals of a cell directly with a wire: the cell gets hot and runs down');
  }
  function figHomeSwitch() {
    var s = F.rect(10, 20, 190, 64, { fill: '#f3ead8', c: C.mut, w: 1.2, r: 6 });
    s += F.circ(70, 52, 6, { fill: K.brass, c: C.navy, w: 1.2 }) + F.circ(140, 52, 6, { fill: K.brass, c: C.navy, w: 1.2 });
    s += F.path('M70 52 L134 40', { c: C.ink, w: 2.4 }) + F.circ(70, 52, 2, { fill: C.navy, c: C.navy, w: 0.5 });
    s += W(20, 52, 64, 52) + W(146, 52, 192, 52) + F.path('M134 40 Q144 46 140 52', { c: C.mut, w: 1, dash: 1 });
    s += N(70, 72, 'drawing pin', { s: 8.5 }) + N(140, 72, 'drawing pin', { s: 8.5 }) + N(104, 32, 'safety pin', { s: 8.5, b: 1, c: C.navy });
    s += N(105, 98, 'swing the pin to touch: ON', { s: 9, b: 1, c: C.ok });
    return F.svg(210, 106, s, 'a home-made switch: a safety pin pivots on one drawing pin and is swung to touch a second drawing pin to close the circuit');
  }
  function figLED() {
    // the LED sits on the bottom wire; current flows left to right there, so the triangle points right and its longer (+) leg faces the + side
    var s = W(30, 26, 76, 26) + batS(90, 26) + W(104, 26, 170, 26) + W(170, 26, 170, 86) + W(30, 26, 30, 86) + W(30, 86, 93, 86) + ledS(100, 86, true) + W(107, 86, 170, 86);
    s += cur(50, 26, 'l') + cur(30, 56, 'dn') + cur(66, 86, 'r') + cur(170, 56, 'u') + cur(138, 26, 'l');
    s += N(100, 108, 'triangle points with the current', { s: 9, c: C.navy, b: 1 });
    return F.svg(200, 116, s, 'an LED in a circuit with a battery: current leaves the positive terminal, and the LED triangle points the same way the current flows through it, so it glows');
  }

  window.SX = {
    studio: 'science7', id: 'ch3',

    sheet: {
      title: 'Electricity: Circuits and their Components',
      sub: 'Cells, batteries, lamps, switches, circuit symbols, conductors and insulators, on one page.',
      parts: [
        { name: 'Parts of a circuit', panels: [
          { name: 'The electric cell', fig: figCell(),
            pts: ['A small, portable source of electrical energy, from chemicals stored inside', 'Two <b>terminals</b>: the metal cap is positive (+), the flat metal disc is negative (−)', 'When the chemicals are used up, the cell stops working'] },
          { name: 'From cells to a battery', fig: figBattery(),
            pts: ['A <b>battery</b> is two or more cells joined + of one to − of the next', 'In a torch the cells sit in a line; in a remote a metal strip joins them side by side', 'One cell the wrong way round and the device does not work'] },
          { name: 'Filament lamp and LED', fig: figLamps(),
            pts: ['Filament lamp: a thin wire (filament) glows when current passes. Terminals: metal case and metal tip', 'LED (light emitting diode): no filament; the <b>longer</b> wire is +', 'Current passes through an LED in one direction only', 'A broken filament means a <b>fused</b> lamp: it will not glow'] },
          { name: 'Switch', fig: figHomeSwitch(),
            pts: ['A switch completes (ON) or breaks (OFF) the circuit', 'It works wherever it is placed in the circuit', 'Make one with a safety pin and two drawing pins on cardboard'] }
        ] },
        { name: 'Circuits and materials', panels: [
          { name: 'Closed circuit', fig: figCircuit(true),
            pts: ['A complete path from one terminal of the cell, through the lamp, back to the other terminal', 'Current is taken to flow from the <b>+ terminal to the − terminal</b> through the circuit'] },
          { name: 'Open circuit', fig: figCircuit(false),
            pts: ['A gap anywhere in the path: no current flows', 'A filament lamp glows whichever way the cell is joined; an LED glows only one way round'] },
          { name: 'Circuit symbols', fig: figSymbols(), wide: true,
            pts: ['A drawing of a circuit made with symbols is a <b>circuit diagram</b>', 'Cell: long thin line = +, short thick line = −', 'Battery: cell symbols in a row. Switch: a gap when OFF, no gap when ON'] },
          { name: 'Conductors and insulators', fig: figTester(),
            pts: ['<b>Conductors</b> let current pass easily: copper, aluminium, iron and other metals', '<b>Insulators</b> do not: plastic, rubber, wood, glass, paper, cloth', 'Wires are metal inside and plastic outside'] },
          { name: 'Safety first', fig: figShort(),
            pts: ['Never touch or test mains sockets, plugs or switches, and never with wet hands. Use only cells for activities', 'Our body conducts electricity, so mains electricity can give a dangerous shock', 'Never join the two terminals of a cell directly with a wire'] }
        ] }
      ],
      boxes: [
        { kind: 'trick', title: 'Quick tricks', items: ['Trace the loop with your finger from + back to −: any gap means no current', 'Longer means plus: the longer cell line and the longer LED wire are both +', 'A switch works wherever it is placed in the loop'] },
        { kind: 'mistake', title: 'Common mistakes', items: ['Thinking one wire from the cell to the lamp is enough: a lamp needs two connections', 'Thinking current is used up in the lamp: it flows round the whole loop', 'Thinking a closed switch stops current like a closed door: closed (ON) completes the circuit', 'Drawing the cell with the long line as −: the long line is +', 'Fitting an LED either way round: only long leg to + works'] },
        { kind: 'key', title: 'Words to know', items: ['Terminal: a point where a wire is joined to a cell, lamp or other device', 'Circuit diagram: a drawing of a circuit with symbols', 'Fused lamp: a filament lamp whose filament has broken'] }
      ]
    },

    tips: {
      title: 'Electricity: Circuits and their Components',
      tagline: 'No loop, no glow.',
      about: { text: 'Electricity does its work only along a <b>complete, unbroken path</b>: from one terminal of a cell, through wires, a switch and a lamp, and back to the other terminal. That path is an <b>electric circuit</b>. We draw it with simple <b>symbols</b>, and we build it from <b>conductors</b>, covered with <b>insulators</b> to keep us safe.', fig: figCircuit(true) },
      example: { text: 'Draw a torch with two cells, a switch and a lamp. Step 1: draw a battery as two cell symbols in a row, long line, short line, long line, short line. Step 2: from the + end, draw a wire to the lamp. Step 3: from the lamp, a wire to the switch. Step 4: from the switch, a wire back to the − end. Check: switch ON closes the loop; switch OFF leaves a gap.', fig: figCircuit(true, true) },
      remember: ['A circuit must be a complete loop, + to −', 'Long thin line = +; short thick line = −', 'Battery: + of one cell to − of the next', 'Never touch mains sockets; use only cells'],
      tips: [
        { icon: 'loop', col: 'navy', title: 'Trace the loop', how: 'Put your finger on the + terminal and follow the wire through every part. If you reach the − terminal without lifting your finger, the circuit is closed.', fig: figCircuit(false),
          ex: ['Switch OFF: your finger meets a gap, so the circuit is open', 'Both wires to the same lamp terminal: the current never goes through the filament'] },
        { icon: 'battery', col: 'or', title: 'Long line is plus', how: 'In a cell symbol the long thin line is the + terminal and the short thick line is the − terminal. In a battery the lines go long, short, long, short.', fig: figSymbols(),
          ex: ['Two cells: + long, short, long, short −', 'A short line next to a short line means one cell is the wrong way round'] },
        { icon: 'bulb', col: 'amber', title: 'LED: long leg to plus', how: 'An LED lets current pass one way only. Join its longer wire to the + side of the battery. If it stays dark, turn it round.', fig: figLED(),
          ex: ['Longer wire to +: glows', 'Longer wire to −: stays dark (a filament lamp would glow either way)'] },
        { icon: 'search', col: 'vio', title: 'Lamp will not glow? Check in order', how: 'Go round the circuit one part at a time instead of guessing.',
          ex: ['1. Is the switch ON?', '2. Are the cells + to −, the right way round?', '3. Is any wire loose or not touching a terminal?', '4. Is the lamp fused, or the LED reversed? 5. Are the cells used up?'] },
        { icon: 'check', col: 'ok', title: 'Test, do not guess', how: 'Use a tester: put the object across the gap. Glow means conductor; no glow means insulator.', fig: figTester(),
          ex: ['Key, coin, steel spoon, aluminium foil: glow', 'Eraser, plastic scale, wooden pencil body, paper: no glow'] },
        { icon: 'layers', col: 'teal', title: 'Metal inside, plastic outside', how: 'Every safe wire and tool uses both kinds of material: a conductor to carry the current and an insulator to keep it away from you.',
          ex: ['Copper wire inside, plastic cover outside', 'Screwdriver: metal tip, plastic or rubber handle'] },
        { icon: 'bolt', col: 'navy', title: 'Safety rules', how: 'All activities in this chapter use cells only. Mains electricity at home can kill.', fig: figShort(),
          ex: ['Never touch or test sockets, plugs or mains switches, and never with wet hands', 'Never join the two terminals of a cell directly with a wire'] }
      ],
      types: { title: 'Circuit symbols', items: [
        { name: 'Cell', note: 'long thin line +, short thick line −' },
        { name: 'Battery', note: 'two or more cell symbols in a row' },
        { name: 'Lamp', note: 'a circle with a cross inside' },
        { name: 'LED', note: 'triangle against a bar, arrows pointing away; current one way only' },
        { name: 'Switch', note: 'lever lifted: OFF, open. Lever down: ON, closed' }
      ] },
      checklist: ['Can you name the + and − terminals of a cell?', 'Can you join cells into a battery the right way?', 'Can you tell a filament lamp from an LED and find their terminals?', 'Can you draw a circuit diagram with a battery, switch and lamp?', 'Can you sort ten objects into conductors and insulators with a tester?', 'Can you state the safety rules for electricity?'],
      motto: 'No loop, no glow.'
    }
  };
})();
