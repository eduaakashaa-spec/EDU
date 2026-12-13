/* Answer writing: Class 7 Science (Science Studio, Class 7), following the NCERT textbook Curiosity (Grade 7). Drawn by static/js/answer_writing.js;
   shape in tools/answer_writing/check.js. Questions are written by EduAakashaA in school-paper style; none is copied from the textbook, and the
   marking schemes are illustrative. Class 7 has no board exam: the paper pattern here is an example of a school year-end paper, labelled as such. */
(function () {
  var INK = '#1B2E7A';
  function tx(x, y, s, size) { return '<text x="' + x + '" y="' + y + '" font-size="' + (size || 12) + '" fill="' + INK + '">' + s + '</text>'; }
  function ln(d, w) { return '<path d="' + d + '" fill="none" stroke="' + INK + '" stroke-width="' + (w || 2) + '"/>'; }
  function head(x, y, deg) { return '<path d="M-5 -3.5 L1 0 L-5 3.5" fill="none" stroke="' + INK + '" stroke-width="1.8" transform="translate(' + x + ' ' + y + ') rotate(' + deg + ')"/>'; }

  // Torch circuit, drawn with the textbook's symbols. Battery of two cells on the top wire (long line +, short thick line −; the − of the first
  // cell is joined to the + of the second), filament lamp on the bottom wire, switch on the right wire. Current leaves the + terminal at x = 112,
  // goes left, down the left wire (the arrow), through the lamp, up through the switch and back to the − terminal at x = 144.
  // o.on: switch ON (arm closed); o.gap: the wire is not joined at the bottom-left corner; o.plus: + and − marked; o.arrow: current arrow drawn.
  function circ(o) {
    var lab = 'Circuit diagram of a torch: a battery of two cells on the top wire, a lamp on the bottom wire and a switch on the right wire' +
      (o.on ? '. The switch is ON, its arm closing the gap' : '. The switch is OFF: its arm is lifted, leaving a gap') +
      (o.gap ? '. The wires do not meet at the bottom left corner, so there is a second gap' : '. The wires make one complete loop') +
      (o.plus ? '. The positive terminal is marked +' : '. The terminals are not marked') +
      (o.arrow ? '. An arrow on the left wire shows the current flowing from the positive terminal, down the left side and through the lamp' : '. No current arrow is drawn');
    return '<svg viewBox="0 0 300 150" role="img" aria-label="' + lab + '">' +
      ln('M30 30 H112 M120 30 H136 M144 30 H230') +
      ln('M112 15 V45 M136 15 V45', 2) + ln('M120 22 V38 M144 22 V38', 4.5) +
      (o.gap ? ln('M30 30 V114 M42 125 H118') : ln('M30 30 V125 H118')) +
      '<circle cx="130" cy="125" r="12" fill="none" stroke="' + INK + '" stroke-width="2"/>' + ln('M118 125 h4 a8 8 0 0 1 16 0 h4', 1.6) +
      ln('M142 125 H230 V92 M230 62 V30') +
      '<circle cx="230" cy="62" r="3.5" fill="' + INK + '"/><circle cx="230" cy="92" r="3.5" fill="' + INK + '"/>' +
      (o.on ? ln('M230 62 V92') : ln('M230 62 L244 86')) +
      tx(108, 58, 'battery', 11) + tx(119, 107, 'lamp', 11) + tx(250, 81, 'switch', 11) + tx(250, 94, o.on ? 'ON' : 'OFF', 11) +
      (o.plus ? tx(104, 13, '+', 13) + tx(148, 13, '−', 13) : '') +
      (o.arrow ? head(30, 78, 90) + tx(37, 82, 'current', 11) : '') + '</svg>';
  }
  // Croton leaf after the iodine test: green middle (now blue-black, shaded) and pale yellow edge (no blue-black).
  var leaf = '<svg viewBox="0 0 290 120" role="img" aria-label="Sketch of the leaf after the iodine test: the middle part, which was green, is shaded blue-black; the edge, which was pale yellow, is not blue-black. Both parts are labelled">' +
    ln('M20 60 C60 10 140 10 180 60 C140 110 60 110 20 60 Z') + ln('M180 60 H198') + ln('M20 60 H180', 1) +
    '<path d="M45 60 C75 30 125 30 155 60 C125 90 75 90 45 60 Z" fill="' + INK + '" fill-opacity="0.35" stroke="' + INK + '" stroke-width="1"/>' +
    tx(204, 26, 'blue-black', 11) + tx(204, 39, '(was green)', 11) + ln('M202 32 L130 55', 1) +
    tx(204, 94, 'not blue-black', 11) + tx(204, 107, '(was yellow)', 11) + ln('M202 98 L165 70', 1) + '</svg>';

  window.AW = {
    studio: 'science7',
    pattern: {
      paper: 'Year-end Science paper (an example: your school sets the real paper)', total: 80, time: '3 hours',
      extra: 'Class 7 has no board exam. Each school writes its own Science papers and decides the sections, the number of questions and the time, so your paper may look different. The table below is only an example of a common layout. The 80 marks follow the yearly exam in a scheme CBSE set for Classes 6 to 8 in 2017 and withdrew for those classes in January 2018 (see the source below), so they are an example too, like the 3 hours and the sections',
      rows: [
        ['A', '1 to 20', 'Objective: multiple choice, fill in the blank, true or false', 1, 20],
        ['B', '21 to 26', 'Very short answers', 2, 12],
        ['C', '27 to 33', 'Short answers, with a diagram or a sum in some', 3, 21],
        ['D', '34 to 36', 'Questions on a case or an activity, in parts', 4, 12],
        ['E', '37 to 39', 'Long answers', 5, 15]
      ],
      choice: 'This is an example layout, not an official one. Your school sets the paper and its pattern, including whether any question has a choice. Always follow the instructions printed on your own paper.',
      source: 'Class 7 has no board exam, and we found no official CBSE paper pattern (sections, marks per question or time) for Class 7 Science. We read, on 13 December 2026: CBSE Circular No. Acad-14/2017 of 21 March 2017 on cbseacademic.nic.in, which set up, from 2017-18, two terms for Classes 6 to 8, each of 100 marks: 20 marks of periodic assessment (periodic test 10, notebook submission 5, subject enrichment 5) and an 80-mark half-yearly or yearly exam, the Class 7 yearly exam covering 20% of the first term’s syllabus and all of the second term’s. It gives no time and no sections. CBSE’s notification of 22 January 2018 on cbseacademic.nic.in says that this circular “stands repealed to the extent it applies to classes VI to VIII”, so it is no longer CBSE’s rule for Class 7; we use its 80 marks only as an example. We found no later CBSE document that sets a paper pattern for Class 7. The National Curriculum Framework for School Education 2023 (section 1.4.3) says that in the Middle Stage “assessments can be more formal and explicit” and that summative assessments at the end of the stage should be based on the competencies in its Learning Standards; it gives no paper pattern. The layout above is our example.',
      marking: [
        'Your school writes its own marking scheme, but most teachers mark in steps: each fact, reason or label can earn its own mark, often half a mark.',
        'In a “give reasons” or “what happens and why” answer, one mark is for what happens and one is for why. The why must be the cause, not the same thing said again.',
        'A diagram earns marks for being right (a complete circuit, the correct symbols) and for every label the question asks for.',
        'In a sum, the formula, changing the units, the working and the answer with its unit can each carry a mark.',
        'A right answer that comes from wrong working usually gets no mark, because the working is what is marked.'
      ]
    },
    questions: [
      {
        ch: 'Chapter 2 · Exploring Substances: Acidic, Basic, and Neutral', sec: 'Section B', marks: 2, kind: 'Give reasons',
        q: 'Riya spills dal cooked with haldi (turmeric) on her white school shirt, and it leaves a yellow stain. When she rubs soap on the stain, it turns red. (a) Give a reason for this change of colour. (b) What will happen if she now puts lemon juice on the red spot? Why?',
        scheme: [
          ['(a) Turmeric in the stain is a natural indicator', 0.5],
          ['(a) Soap is basic, and turmeric turns red in a basic substance', 0.5],
          ['(b) The red spot turns yellow again', 0.5],
          ['(b) Lemon juice is acidic and neutralises the soap (a base)', 0.5]
        ],
        sheets: {
          poor: { score: 0.5, why: 'Knows that turmeric is an indicator, but “soap is a chemical” does not say what kind. In (b) the student guessed that lemon cleans the stain, which is not what happens.', lines: [
            { t: 'Ans (a) Turmeric is an indicator.', m: 0.5, k: 'ok' },
            { t: 'Soap is a chemical so it made the stain red.', k: 'no', n: 'which kind? soap is basic' },
            { t: '(b) The stain will go away. Lemon cleans it.', k: 'no', n: 'it turns yellow: acid' }
          ] },
          medium: { score: 1, why: 'Part (a) is complete. In (b) the student thought lemon juice is also basic, so the prediction and the reason are both wrong. Lemon juice is acidic.', lines: [
            { t: 'Ans (a) Turmeric is a natural indicator.', m: 0.5, k: 'ok' },
            { t: 'Soap is basic, and turmeric turns red in a base.', m: 0.5, k: 'ok' },
            { t: '(b) The spot will become dark red,', k: 'no', n: 'it turns yellow again' },
            { t: 'because lemon juice is also a base.', k: 'no', n: 'lemon juice is acidic' }
          ] },
          good: { score: 1.5, why: 'Everything is right except one word: lemon juice was called basic in the last line. The student knew it is acidic (that is why the spot turns yellow), but the sentence says the opposite.', lines: [
            { t: 'Ans (a) Turmeric is a natural indicator.', m: 0.5, k: 'ok' },
            { t: 'Soap is basic, so turmeric turns red.', m: 0.5, k: 'ok' },
            { t: '(b) The red spot turns yellow again', m: 0.5, k: 'ok' },
            { t: 'because lemon juice is basic.', k: 'care', n: 'acidic, not basic' }
          ] },
          excellent: { score: 2, why: 'Two parts, each with what happens and why. The answer names the indicator, says soap is basic, and uses the word neutralise for the acid and the base.', lines: [
            { t: 'Ans (a) Turmeric (haldi) is a natural indicator.', m: 0.5, k: 'ok' },
            { t: 'Soap is basic, and turmeric turns red in a base.', m: 0.5, k: 'ok' },
            { t: '(b) The red spot turns yellow again.', m: 0.5, k: 'ok' },
            'Lemon juice is acidic. It neutralises the soap,',
            { t: 'so the spot is not basic now: turmeric is yellow again.', m: 0.5, k: 'ok' }
          ] }
        },
        gap: {
          concept: 'Turmeric is yellow in acidic and neutral substances and red in basic ones. Soap is basic, lemon juice is acidic, and an acid neutralises a base. Poor did not know what kind of substance soap is, and Medium mixed up acidic and basic for lemon juice.',
          question: 'The question has two parts, and part (b) asks two things: what will happen, and why. Poor answered (b) with a guess about cleaning. Each part needs a result and a reason.'
        }
      },
      {
        ch: 'Chapter 3 · Electricity: Circuits and their Components', sec: 'Section C', marks: 3, kind: 'Diagram',
        q: 'Draw the circuit diagram of a torch that has two cells, a lamp and a switch in the ON position. Mark the positive terminal of the battery and show the direction of the current with an arrow. What happens to the lamp when the switch is turned OFF, and why?',
        scheme: [
          ['Circuit diagram with the right symbols: two cells joined + to −, a lamp and a switch, in one complete loop', 1],
          ['Switch drawn in the ON position (no gap)', 0.5],
          ['Positive terminal marked, and an arrow showing current from + through the lamp to −', 0.5],
          ['When the switch is OFF, the lamp stops glowing', 0.5],
          ['Reason: the OFF switch makes a gap, the circuit is open, so no current flows', 0.5]
        ],
        sheets: {
          poor: { score: 0.5, why: 'The diagram has a gap at the corner and the switch is drawn OFF, so it cannot be a torch that is ON. No + sign and no arrow. The half mark is for saying the lamp goes off; “stops the electricity” does not say how.', lines: [
            { fig: circ({ on: false, gap: true, plus: false, arrow: false }), k: 'no', n: 'wires not joined; switch OFF' },
            { t: 'Ans When the switch is OFF, the lamp goes off', m: 0.5, k: 'ok' },
            { t: 'because the switch stops the electricity.', k: 'no', n: 'how? it makes a gap' }
          ] },
          medium: { score: 1.5, why: 'The symbols are right and the wires make a loop, but the switch is drawn OFF when the question asked for ON. No + sign or arrow. The reason in the last line is wrong: the battery is not switched off, the path is broken.', lines: [
            { fig: circ({ on: false, gap: false, plus: false, arrow: false }), m: 1, k: 'half', n: 'switch OFF; no +, no arrow' },
            { t: 'Ans The lamp will not glow', m: 0.5, k: 'ok' },
            { t: 'because the battery gets switched off.', k: 'no', n: 'the path has a gap' }
          ] },
          good: { score: 2.5, why: 'A full-mark diagram. In the reason the student wrote “closed” for “open”. A closed circuit is the one where current flows, so the sentence says the opposite of what was meant.', lines: [
            { fig: circ({ on: true, gap: false, plus: true, arrow: true }), m: 2, k: 'ok' },
            { t: 'Ans The lamp stops glowing,', m: 0.5, k: 'ok' },
            { t: 'because the circuit becomes closed, so no current.', k: 'care', n: 'open, not closed' }
          ] },
          excellent: { score: 3, why: 'Correct symbols, two cells joined + to −, a complete loop, the switch ON, the + terminal marked and the current arrow going from + round to −. The reason names the gap and the open circuit.', lines: [
            { fig: circ({ on: true, gap: false, plus: true, arrow: true }), m: 2, k: 'ok' },
            { t: 'Ans When the switch is OFF, the lamp stops glowing.', m: 0.5, k: 'ok' },
            'An OFF switch leaves a gap in the path. The circuit',
            { t: 'is open, so no current flows through the lamp.', m: 0.5, k: 'ok' }
          ] }
        },
        gap: {
          concept: 'A lamp glows only when there is a complete path from the + terminal, through the lamp, back to the − terminal. A switch works by closing or opening a gap in that path. Poor drew a gap by mistake, and Medium thought the switch turns the battery off.',
          question: 'The question asks for five things: the diagram, the switch ON, the + terminal, the current arrow, and what happens with a reason. Medium drew the switch OFF and left out the + and the arrow. Tick each one off before you move on.'
        }
      },
      {
        ch: 'Chapter 5 · Changes Around Us: Physical and Chemical', sec: 'Section B', marks: 2, kind: 'Explain',
        q: '“When a candle burns, a physical change and a chemical change both take place.” Explain this statement. Give one example of each change from the burning candle, with a reason.',
        scheme: [
          ['Physical change: the solid wax melts (and the liquid wax turns into vapour)', 0.5],
          ['Reason: it is still wax; no new substance is formed', 0.5],
          ['Chemical change: the wax vapour burns in the flame', 0.5],
          ['Reason: new substances such as carbon dioxide are formed', 0.5]
        ],
        sheets: {
          poor: { score: 0.5, why: 'Melting wax is a good example of a physical change. “The candle gets shorter” is not a change you can name, and there is no reason for either change.', lines: [
            { t: 'Ans Physical change: wax melting.', m: 0.5, k: 'ok' },
            { t: 'Chemical change: the candle gets shorter.', k: 'no', n: 'name it: wax vapour burns' },
            { t: 'Both happen together.', k: 'no', n: 'no reasons given' }
          ] },
          medium: { score: 1, why: 'Both examples are right, but both reasons use the wrong test. Whether a change can be reversed does not decide physical or chemical. The test is whether a new substance is formed.', lines: [
            { t: 'Ans Physical change: the wax melts,', m: 0.5, k: 'ok' },
            { t: 'because it can become solid again.', k: 'no', n: 'test: no new substance' },
            { t: 'Chemical change: the wax burns,', m: 0.5, k: 'ok' },
            { t: 'because it cannot be reversed.', k: 'no', n: 'test: new substance formed' }
          ] },
          good: { score: 1.5, why: 'The physical change is complete. In the chemical change the student named oxygen as the new substance, but oxygen is used up in burning. The new substance is carbon dioxide.', lines: [
            { t: 'Ans Physical change: the wax melts. It is', m: 0.5, k: 'ok' },
            { t: 'still wax, so no new substance is formed.', m: 0.5, k: 'ok' },
            { t: 'Chemical change: the wax vapour burns.', m: 0.5, k: 'ok' },
            { t: 'A new substance, oxygen, is formed.', k: 'no', n: 'oxygen is used; CO₂ formed' }
          ] },
          excellent: { score: 2, why: 'One example of each, each with the right test: no new substance for the physical change, a new substance (carbon dioxide) for the chemical change.', lines: [
            'Ans Heat melts the wax, which climbs the wick,',
            'turns into vapour, and the vapour burns.',
            { t: 'Physical: the wax melts. It is still wax:', m: 0.5, k: 'ok' },
            { t: 'no new substance is formed.', m: 0.5, k: 'ok' },
            { t: 'Chemical: the wax vapour burns in the flame', m: 0.5, k: 'ok' },
            { t: 'and forms new substances such as carbon dioxide.', m: 0.5, k: 'ok' }
          ] }
        },
        gap: {
          concept: 'One question decides it: has a new substance been formed? Melted wax is still wax, so melting is physical. Burning wax vapour makes carbon dioxide, so burning is chemical. Medium used “can it be reversed?”, which is not the test.',
          question: 'The statement asks you to explain, and the question asks for an example of each change with a reason. Poor gave examples without reasons, so half the marks were never possible.'
        }
      },
      {
        ch: 'Chapter 7 · Heat Transfer in Nature', sec: 'Section C', marks: 3, kind: 'What happens and why',
        q: 'On a sunny afternoon at a beach, Arun feels a cool wind blowing from the sea towards the land. What is this wind called? Explain why it blows from the sea to the land during the day. Name the way of heat transfer that causes it.',
        scheme: [
          ['Name: sea breeze', 0.5],
          ['By day the land heats up faster than the sea (water)', 1],
          ['The air above the hot land gets hot, becomes lighter and rises', 0.5],
          ['Cooler air from above the sea moves in to take its place', 0.5],
          ['Way of heat transfer: convection', 0.5]
        ],
        sheets: {
          poor: { score: 0.5, why: 'The name is right. The rest says the sea is cold, but not why air moves. Conduction is the wrong way of heat transfer: here the air itself moves and carries the heat.', lines: [
            { t: 'Ans It is called sea breeze.', m: 0.5, k: 'ok' },
            { t: 'The sea is cold so the wind brings cold.', k: 'no', n: 'why does air move?' },
            { t: 'It happens by conduction.', k: 'no', n: 'moving air: convection' }
          ] },
          medium: { score: 1.5, why: 'Says the land gets hot, but not that it heats up faster than the sea, which is the key point. Leaves out the cooler air moving in, and names radiation instead of convection.', lines: [
            { t: 'Ans This wind is a sea breeze.', m: 0.5, k: 'ok' },
            { t: 'In the day the land becomes very hot.', m: 0.5, k: 'half', n: 'faster than the sea?' },
            { t: 'The hot air above the land goes up.', m: 0.5, k: 'ok' },
            { t: 'Heat is transferred by radiation.', k: 'no', n: 'moving air: convection' }
          ] },
          good: { score: 2.5, why: 'The whole story is right, step by step. The last line names conduction. In conduction the particles stay in place; here the air moves and carries the heat, which is convection.', lines: [
            { t: 'Ans It is a sea breeze.', m: 0.5, k: 'ok' },
            { t: 'By day the land heats up faster than the sea.', m: 1, k: 'ok' },
            { t: 'Air above the land gets hot, lighter, and rises.', m: 0.5, k: 'ok' },
            { t: 'Cooler air from the sea moves in to take its place.', m: 0.5, k: 'ok' },
            { t: 'This heat transfer is conduction.', k: 'no', n: 'air moves: convection' }
          ] },
          excellent: { score: 3, why: 'Name, cause and effect in order (land heats faster, hot air rises, cool sea air moves in), and the right way of heat transfer with a reason for it.', lines: [
            { t: 'Ans The wind is a sea breeze.', m: 0.5, k: 'ok' },
            { t: 'By day the land heats up faster than the sea.', m: 1, k: 'ok' },
            'The air above the hot land gets hot, expands,',
            { t: 'becomes lighter and rises.', m: 0.5, k: 'ok' },
            { t: 'Cooler air from above the sea moves in to fill its place.', m: 0.5, k: 'ok' },
            { t: 'The moving air carries heat: this is convection.', m: 0.5, k: 'ok' }
          ] }
        },
        gap: {
          concept: 'Land heats up and cools down faster than water. Warm air is lighter and rises, and cooler air flows in: the moving air carries heat, which is convection. In conduction heat passes from particle to particle while they stay in place, as in a metal spoon.',
          question: 'The question asks three things: the name, why it blows from sea to land, and the way of heat transfer. Poor answered only the name. “Explain why” needs the chain of causes, starting with the land heating faster.'
        }
      },
      {
        ch: 'Chapter 8 · Measurement of Time and Motion', sec: 'Section C', marks: 3, kind: 'Numerical',
        q: 'Meena cycles 1.8 km to school in 10 minutes. Her friend Sahil walks 600 m to school in 5 minutes. (a) Find the speed of each in metres per second. (b) Who is faster? (c) On the way, Meena slows down and speeds up because of traffic. What kind of motion is this, and what does the speed you found in (a) really tell us?',
        scheme: [
          ['(a) Speed = distance ÷ time, with 1.8 km = 1800 m and 10 min = 600 s', 0.5],
          ['(a) Meena: 1800 m ÷ 600 s = 3 m/s', 0.5],
          ['(a) Sahil: 5 min = 300 s; 600 m ÷ 300 s = 2 m/s', 0.5],
          ['(b) Meena is faster, as 3 m/s is more than 2 m/s', 0.5],
          ['(c) Non-uniform motion, because her speed keeps changing', 0.5],
          ['(c) 3 m/s is her average speed', 0.5]
        ],
        sheets: {
          poor: { score: 0.5, why: 'The formula is upside down, so both speeds are wrong. “Meena is faster” happens to be right, but it comes from wrong numbers, so it earns nothing. The half mark is for non-uniform motion.', lines: [
            { t: 'Ans (a) Speed = time ÷ distance', k: 'no', n: 'distance ÷ time' },
            { t: 'Meena = 10 ÷ 1.8 = 5.5', k: 'no' },
            { t: 'Sahil = 5 ÷ 600 = 0.008', k: 'no', n: 'no units anywhere' },
            { t: '(b) Meena is faster.', k: 'no', n: 'right name, wrong working' },
            { t: '(c) Non-uniform motion.', m: 0.5, k: 'ok' }
          ] },
          medium: { score: 1.5, why: 'Sahil’s speed is right. Meena’s was worked in km and minutes, so 0.18 is not in m/s, and comparing 0.18 with 2 gives the wrong winner. Part (c) is complete.', lines: [
            'Ans (a) Speed = distance ÷ time',
            { t: 'Meena = 1.8 ÷ 10 = 0.18', k: 'no', n: 'change to m and s first' },
            { t: 'Sahil = 600 m ÷ 300 s = 2 m/s', m: 0.5, k: 'ok' },
            { t: '(b) Sahil is faster, as 2 is more than 0.18', k: 'no', n: 'units differ: 3 m/s > 2 m/s' },
            { t: '(c) Non-uniform motion, as speed changes.', m: 0.5, k: 'ok' },
            { t: 'The speed we found is her average speed.', m: 0.5, k: 'ok' }
          ] },
          good: { score: 2.5, why: 'All the working is right, but in (b) the names were swapped: the student’s own numbers show Meena is faster, and then the line says Sahil.', lines: [
            'Ans (a) 1.8 km = 1800 m; 10 min = 600 s; 5 min = 300 s',
            { t: 'Speed = distance ÷ time', m: 0.5, k: 'ok' },
            { t: 'Meena = 1800 m ÷ 600 s = 3 m/s', m: 0.5, k: 'ok' },
            { t: 'Sahil = 600 m ÷ 300 s = 2 m/s', m: 0.5, k: 'ok' },
            { t: '(b) 3 m/s > 2 m/s, so Sahil is faster.', k: 'care', n: 'your numbers say Meena' },
            { t: '(c) Non-uniform motion: her speed keeps changing.', m: 0.5, k: 'ok' },
            { t: '3 m/s is only her average speed.', m: 0.5, k: 'ok' }
          ] },
          excellent: { score: 3, why: 'Changes the units first, writes the formula, puts units on every number, boxes the answers, and answers (c) in two parts: the kind of motion and what 3 m/s means.', lines: [
            'Ans (a) 1.8 km = 1800 m; 10 min = 600 s; 5 min = 300 s',
            { t: 'Speed = distance ÷ time', m: 0.5, k: 'ok' },
            { box: 'Meena: 1800 m ÷ 600 s = 3 m/s', m: 0.5, k: 'ok' },
            { box: 'Sahil: 600 m ÷ 300 s = 2 m/s', m: 0.5, k: 'ok' },
            { t: '(b) 3 m/s > 2 m/s, so Meena is faster.', m: 0.5, k: 'ok' },
            { t: '(c) Non-uniform motion, as her speed keeps changing.', m: 0.5, k: 'ok' },
            { t: '3 m/s is her average speed for the whole trip.', m: 0.5, k: 'ok' }
          ] }
        },
        gap: {
          concept: 'Speed is distance covered in unit time, so it is distance ÷ time, and two speeds can be compared only in the same units. Poor turned the formula upside down. Medium knew the formula but compared km per minute with m/s.',
          question: 'Part (a) asks for metres per second, so change km to m and minutes to seconds first. Part (c) asks two things: the kind of motion and what the speed means. Read the units the question asks for before you start.'
        }
      },
      {
        ch: 'Chapter 10 · Life Processes in Plants', sec: 'Section E', marks: 5, kind: 'Long answer',
        q: 'Lata has a croton plant whose leaves are green in the middle and pale yellow at the edges. She keeps the plant in the dark for two days, then in bright sunlight for six hours. Her teacher plucks a leaf, boils it in water, warms it in alcohol in a water bath, washes it and puts a few drops of iodine solution on it.<br>(a) Why was the plant kept in the dark first? (1)<br>(b) Why was the leaf warmed in alcohol? (1)<br>(c) Which part of the leaf turns blue-black? What does this show? (2)<br>(d) Write the word equation for photosynthesis. (1)',
        scheme: [
          ['(a) To use up the starch already in the leaves (destarching)', 0.5],
          ['(a) So that any starch found later was made during the experiment', 0.5],
          ['(b) Alcohol removes the chlorophyll, so the leaf becomes pale', 0.5],
          ['(b) So the blue-black colour of starch shows clearly', 0.5],
          ['(c) Only the middle part, which was green, turns blue-black; the yellow edge does not', 1],
          ['(c) Starch is made only where there is chlorophyll: chlorophyll is needed for photosynthesis', 1],
          ['(d) carbon dioxide + water → glucose + oxygen', 0.5],
          ['(d) Sunlight and chlorophyll written on the arrow', 0.5]
        ],
        sheets: {
          poor: { score: 1, why: 'The dark is not for rest: it lets the plant use up its old starch. And only the green part turns blue-black, not the whole leaf. The marks are for removing the green colour and for the word equation, which is missing sunlight and chlorophyll.', lines: [
            { t: 'Ans (a) So that the plant can rest.', k: 'no', n: 'to use up old starch' },
            { t: '(b) To remove the green colour.', m: 0.5, k: 'ok' },
            { t: '(c) The whole leaf turns blue-black.', k: 'no', n: 'only the green part' },
            { t: 'It shows the leaf has food.', k: 'no', n: 'what is needed? chlorophyll' },
            { t: '(d) carbon dioxide + water → glucose + oxygen', m: 0.5, k: 'half', n: 'sunlight, chlorophyll?' }
          ] },
          medium: { score: 2.5, why: 'The result in (c) is right, but the conclusion is wrong: the whole leaf had sunlight, so the test is about chlorophyll, not sunlight. Parts (a) and (b) each give only half: what was done, not why.', lines: [
            { t: 'Ans (a) To remove the starch from the leaves.', m: 0.5, k: 'half', n: 'why? new starch only' },
            { t: '(b) Alcohol removes the chlorophyll', m: 0.5, k: 'ok' },
            { t: 'so that iodine can go inside the leaf.', k: 'no', n: 'so the colour shows' },
            { t: '(c) The green part turns blue-black.', m: 1, k: 'ok' },
            { t: 'It shows that sunlight is needed.', k: 'no', n: 'all of it had sunlight' },
            { t: '(d) carbon dioxide + water → glucose + oxygen', m: 0.5, k: 'half', n: 'sunlight, chlorophyll?' }
          ] },
          good: { score: 4, why: 'A clear answer that loses two halves: (a) says what destarching does but not why it matters, and the word equation has sunlight but not chlorophyll on the arrow.', lines: [
            { t: 'Ans (a) To use up the old starch (destarching).', m: 0.5, k: 'half', n: 'and why does that matter?' },
            { t: '(b) Alcohol removes the chlorophyll, so the', m: 0.5, k: 'ok' },
            { t: 'blue-black colour can be seen clearly.', m: 0.5, k: 'ok' },
            { t: '(c) Only the green middle turns blue-black.', m: 1, k: 'ok' },
            'So starch is made only where there is',
            { t: 'chlorophyll: it is needed for photosynthesis.', m: 1, k: 'ok' },
            { t: '(d) carbon dioxide + water →<sup>sunlight</sup> glucose + oxygen', m: 0.5, k: 'half', n: 'chlorophyll missing' }
          ] },
          excellent: { score: 5, why: 'Every part labelled as in the question, each answer with its reason, a small sketch of the result, a conclusion that matches what was tested, and both conditions on the arrow.', lines: [
            'Ans (a) In the dark, no food is made and the old',
            { t: 'starch is used up (destarching).', m: 0.5, k: 'ok' },
            { t: 'So any starch found later was made in the six hours.', m: 0.5, k: 'ok' },
            { t: '(b) Alcohol removes the chlorophyll; the leaf turns pale', m: 0.5, k: 'ok' },
            { t: 'and the blue-black colour of starch shows clearly.', m: 0.5, k: 'ok' },
            { fig: leaf },
            { t: '(c) Only the green middle turns blue-black.', m: 1, k: 'ok' },
            'Both parts had sunlight, but starch was made',
            { t: 'only where there was chlorophyll: it is needed.', m: 1, k: 'ok' },
            { t: '(d) carbon dioxide + water →<sup>sunlight, chlorophyll</sup> glucose + oxygen', m: 1, k: 'ok' }
          ] }
        },
        gap: {
          concept: 'In this experiment every part of the leaf got sunlight; only chlorophyll was different. So the result tells us about chlorophyll. Medium knew that sunlight is needed for photosynthesis, which is true, but it is not what this leaf shows.',
          question: 'Parts (a) and (b) both ask “why”, so each needs what was done and what it is for. The marks in brackets help: (c) has 2 marks, so it needs two things, the result and what it shows.'
        }
      }
    ],
    tips: [
      { t: 'Read the question twice', d: 'Underline every part it asks for: (a), (b), “why”, “name”, “draw”. Many marks are lost because a part was never answered, not because it was wrong.' },
      { t: 'Use the marks as a guide', d: 'A 2-mark question needs about two points; a 3-mark question needs three. If a part says (2), give two things, such as the result and the reason.' },
      { t: 'What happens, then why', d: 'In “give reasons” and “what happens and why”, write what happens first, then the cause, joined by “because” or “so”. Saying the same thing again is not a reason.' },
      { t: 'Use the book’s words', d: 'Write “basic”, “neutralise”, “convection”, “open circuit”, “chlorophyll”. Vague words like “a chemical” or “the electricity stops” do not earn the mark.' },
      { t: 'Draw in pencil, label everything', d: 'Use a ruler for wires and label lines. Use the correct symbols, close every loop in a circuit, and label each part the question names.' },
      { t: 'Units first in a sum', d: 'Change km to m and minutes to seconds before you divide. Write the formula, the working and the answer with its unit, and box the answer.' },
      { t: 'Number answers as in the paper', d: 'Write the question number and part, (a), (b), clearly at the start of each answer, so the teacher can find every mark.' },
      { t: 'Keep 15 minutes to check', d: 'Read each answer once as the teacher would: is every part answered, every label there, every unit written, and every word the one you meant?' }
    ],
    common: [
      { m: 'Saying a change is chemical because it cannot be reversed.', fix: 'The test is a new substance. Crushed chalk cannot be made into a stick again, but it is still chalk: a physical change.' },
      { m: 'Mixing up conduction and convection.', fix: 'Conduction: heat passes along a solid while the particles stay in place. Convection: the warm liquid or gas itself moves and carries the heat.' },
      { m: 'Thinking the sea is warmer than the land by day.', fix: 'Land heats up faster and cools down faster than water. By day the land is warmer (sea breeze); at night the sea is warmer (land breeze).' },
      { m: 'Writing speed = time ÷ distance, or dividing km by minutes when m/s is asked.', fix: 'Speed = distance ÷ time. Change to metres and seconds first, then divide.' },
      { m: 'Thinking a switch turns the battery off.', fix: 'A switch opens or closes a gap in the path. With a gap the circuit is open and no current flows.' },
      { m: 'Drawing the current from − to +.', fix: 'Current is taken to flow from the + terminal (the long line), through the circuit, to the − terminal.' },
      { m: 'Saying turmeric turns red with acids.', fix: 'Turmeric turns red only with bases. Acidic and neutral substances leave it yellow.' },
      { m: 'Drawing a conclusion the experiment did not test.', fix: 'Ask what was different between the parts. In the croton leaf, only chlorophyll was different, so the result is about chlorophyll.' }
    ],
    careless: [
      { m: 'A word swapped for its opposite: “closed” for “open”, “basic” for “acidic”.', fix: 'Read each reason once more and ask: does this sentence say what I meant?' },
      { m: 'Names swapped in the last line, after the working was right.', fix: 'Look back at your own numbers before you write who is faster or bigger.' },
      { m: 'A gap left in a circuit, or wires that do not meet at a corner.', fix: 'Trace the loop with your pencil tip from + back to −. It must not lift off the wire.' },
      { m: 'No unit on the answer, or the wrong one.', fix: 'Write the unit as you box the answer: m/s for speed, s for time, m for distance.' },
      { m: 'A label, a + sign or an arrow left off a diagram.', fix: 'Before leaving a diagram, tick off each thing the question asked you to mark.' },
      { m: 'A part of the question skipped, often the “why”.', fix: 'Count the parts in the question and the parts in your answer. They must match.' }
    ],
    info: {
      title: 'How a full-mark Class 7 science answer is built',
      anatomy: [
        'Read: underline every part, (a), (b), and every “why”.',
        'Answer what happens, using the book’s exact words.',
        'Give the reason: because, so, which means.',
        'Draw: pencil, ruler, correct symbols, every label.',
        'Sum: units first, formula, working, answer with unit.',
        'Check: every part answered, every word the one you meant.'
      ],
      time: [['Section A · 20 marks', '25 min'], ['Section B · 12 marks', '20 min'], ['Section C · 21 marks', '45 min'], ['Section D · 12 marks', '30 min'], ['Section E · 15 marks', '45 min'], ['Final check', '15 min']],
      length: [['1 mark', 'a word or one line'], ['2 marks', 'two points, 2 to 4 lines'], ['3 marks', 'three points, or a diagram with a line or two, or a sum in 4 to 6 lines'], ['4 marks', 'each part of the case, a line or two each'], ['5 marks', 'part by part, about a page, with a sketch if it helps']],
      verbs: [['Give reasons', 'the cause, joined with because or so'], ['What happens and why', 'the result, then the cause'], ['Explain', 'the steps in order, each leading to the next'], ['Draw and label', 'pencil, ruler, correct symbols, every label asked'], ['Calculate', 'units, formula, working, answer with unit'], ['Name', 'the exact word from the book'], ['Compare', 'the same point for both, side by side']],
      slips: ['A word swapped for its opposite', 'A circuit drawn with a gap', 'A label or arrow missing', 'No unit on the answer', 'The “why” part skipped'],
      motto: 'Say what happens, say why, label it, unit it.'
    }
  };
})();
