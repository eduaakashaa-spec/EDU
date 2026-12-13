/* Maths Studio (Class 7), Chapter 15 Finding the Unknown (Ganita Prakash Class 7 Part 2, Chapter 7): Quick sheet and Tips and tricks
   (drawn by static/js/studio_extras.js with the figure kit static/js/studio_figs.js; shapes in tools/studio_extras/check.js).
   Scope: the NCERT chapter and the lesson page static/js/maths7_ch15.js: unknown weights on a balance, equations with LHS and RHS, trial and
   error, the same operation on both sides, the shorter way of writing steps, unknowns on both sides, word problems, building equations,
   mending mistakes, and bījagaṇita with Brahmagupta's rule. Every solution here was rechecked by computer and by substituting back. */
(function () {
  var F = window.SX_FIG, C = F.C;
  function T(x, y, t, o) { return F.lab(x, y, t, Object.assign({ s: 11, c: C.navy, b: 1 }, o || {})); }
  function N(x, y, t, o) { return F.lab(x, y, t, Object.assign({ s: 10, c: C.ink }, o || {})); }
  // a sack (unknown weight) standing on y, centred at x
  function sack(x, y) {
    return F.path('M' + (x - 7) + ' ' + y + ' Q' + (x - 9) + ' ' + (y - 12) + ' ' + (x - 3) + ' ' + (y - 16) + ' L' + (x + 3) + ' ' + (y - 16) + ' Q' + (x + 9) + ' ' + (y - 12) + ' ' + (x + 7) + ' ' + y + ' Z', { fill: C.or2, c: C.or, w: 1.2 }) +
      F.line(x - 3, y - 16, x + 3, y - 16, { c: C.or, w: 2 }) + F.lab(x, y - 7, '?', { s: 9, b: 1, c: C.or });
  }
  // a known weight (kg) standing on y, centred at x
  function wt(x, y, v) {
    return F.poly([[x - 10, y], [x - 7, y - 15], [x + 7, y - 15], [x + 10, y]], { fill: C.f2, c: C.navy, w: 1.2 }) + F.lab(x, y - 7, v, { s: 8.5, b: 1, c: C.navy });
  }
  // a balanced two-pan scale; left and right are lists like ['s', 's', '10'] (s = sack, a number = a weight in kg)
  function balance(left, right, cap, label) {
    var s = '', by = 30, py = 78;
    s += F.rect(94, by, 8, 72, { fill: C.f2, c: C.navy, w: 1.2, r: 2 }) + F.rect(74, 100, 48, 6, { fill: C.f2, c: C.navy, w: 1.2, r: 2 });
    s += F.line(40, by, 156, by, { c: C.navy, w: 2.4 }) + F.circ(98, by, 3.5, { fill: C.or, c: C.or, w: 1 });
    [[48, left], [148, right]].forEach(function (p) {
      var cx = p[0], items = p[1], wsum = items.reduce(function (a, it) { return a + (it === 's' ? 17 : 22); }, 0), x = cx - wsum / 2;
      s += F.line(cx, by, cx - 32, py, { c: C.mut, w: 1 }) + F.line(cx, by, cx + 32, py, { c: C.mut, w: 1 });
      s += F.path('M' + (cx - 38) + ' ' + py + ' Q' + cx + ' ' + (py + 12) + ' ' + (cx + 38) + ' ' + py + ' Z', { fill: C.f1, c: C.navy, w: 1.4 });
      items.forEach(function (it) { var w = it === 's' ? 17 : 22; s += it === 's' ? sack(x + w / 2, py) : wt(x + w / 2, py, it); x += w; });
    });
    s += N(98, 120, cap, { s: 9.5 });
    return F.svg(196, 128, s, label);
  }
  function figSack1() { return balance(['s', '3'], ['10', '5'], 'sack + 3 = 15, so sack = 12 kg', 'a balanced scale with a sack and 3 kg on the left, 10 kg and 5 kg on the right; taking 3 kg off both sides leaves the sack equal to 12 kg'); }
  function figSack2() { return balance(['s', 's', 's'], ['s', '10', '4'], 'take 1 sack off each: 2 sacks = 14 kg', 'a balanced scale with 3 sacks on the left and 1 sack, 10 kg and 4 kg on the right; removing one sack from each side leaves 2 sacks equal to 14 kg, so one sack is 7 kg'); }
  function figSack3() { return balance(['s', 's', '4'], ['10', '10'], '2 sacks + 4 = 20, so sack = 8 kg', 'a balanced scale with 2 sacks and 4 kg on the left and two 10 kg weights on the right; taking 4 kg off both sides leaves 2 sacks equal to 16 kg, so one sack is 8 kg'); }
  function figLR() {
    var s = T(60, 34, '2n + 1', { s: 17 }) + T(104, 34, '=', { s: 17, c: C.or }) + T(140, 34, '75', { s: 17 });
    s += F.path('M30 50 q0 6 6 6 h18 l6 6 l6 -6 h18 q6 0 6 -6', { c: C.navy, w: 1.3 }) + F.path('M124 50 q0 6 6 6 h4 l6 6 l6 -6 h4 q6 0 6 -6', { c: C.navy, w: 1.3 });
    s += T(60, 76, 'LHS', { s: 10, c: C.mut }) + T(140, 76, 'RHS', { s: 10, c: C.mut });
    s += N(98, 100, 'n = 37 makes both sides 75', { s: 9.5, b: 1, c: C.ok });
    return F.svg(196, 110, s, 'the equation 2n + 1 = 75: the left hand side is 2n + 1, the right hand side is 75, and n = 37 is the solution');
  }
  function figTrial() {
    var s = T(98, 9, 'solve 3n + 2 = 50 by trying', { s: 10 });
    s += F.rect(8, 102, 180, 20, { fill: C.ok2, c: 'none', w: 0 });
    s += F.grid(8, 18, [40, 64, 76], 21, [['n', '3n + 2', 'compare'], ['10', '32', 'too low'], ['20', '62', 'too high'], ['15', '47', 'too low'], ['16', '50', 'equal']], { s: 9.5 });
    return F.svg(196, 128, s, 'a trial table for 3n + 2 = 50: n = 10 gives 32, too low; 20 gives 62, too high; 15 gives 47, too low; 16 gives 50, equal');
  }
  // a chain of equations with what was done to both sides on the right
  function figChain(rows, title, label) {
    var s = T(98, 9, title, { s: 10 }), y0 = 28;
    rows.forEach(function (r, i) {
      var y = y0 + i * 20, last = i === rows.length - 1;
      if (last) s += F.rect(14, y - 9, 116, 18, { r: 5, fill: C.ok2, c: C.ok, w: 1 });
      s += T(72, y, r[0], { s: 10.5, c: last ? C.ok : C.navy });
      if (r[1]) s += F.rect(140, y - 18, 46, 15, { r: 7, fill: C.or2, c: 'none', w: 0 }) + T(163, y - 10.5, r[1], { s: 9.5, c: C.or });
    });
    return F.svg(196, y0 + rows.length * 20, s, label);
  }
  function figSolve1() { return figChain([['9y + (−6) = 57', ''], ['9y = 63', '+ 6'], ['y = 7', '÷ 9']], 'same operation on both sides', 'solving 9y + (−6) = 57: add 6 to both sides to get 9y = 63, then divide both sides by 9 to get y = 7'); }
  function figSolve2() { return figChain([['5y + 9 = 3y + 25', ''], ['2y + 9 = 25', '− 3y'], ['2y = 16', '− 9'], ['y = 8', '÷ 2']], 'unknowns to one side first', 'solving 5y + 9 = 3y + 25: subtract 3y from both sides, then 9, then divide by 2, giving y = 8'); }
  function figSolve3() { return figChain([['3(m + 5) − 4 = m + 21', ''], ['3m + 11 = m + 21', 'open'], ['2m = 10', '− m, − 11'], ['m = 5', '÷ 2']], 'open the bracket first', 'solving 3(m + 5) − 4 = m + 21: open the bracket to get 3m + 11 = m + 21, take m and 11 from both sides to get 2m = 10, so m = 5'); }
  function figSolve4() { return figChain([['12(x + 3) + 60 = 240', ''], ['(x + 3) + 5 = 20', '÷ 12'], ['x + 3 = 15', '− 5'], ['x = 12', '− 3']], 'divide by the common factor 12', 'solving 12(x + 3) + 60 = 240: divide every term by 12 to get (x + 3) + 5 = 20, then x + 3 = 15, so x = 12'); }
  function figMove() {
    var y1 = 22, y2 = 58, s = '';
    s += T(30, y1, '2y', { s: 13 }) + T(60, y1, '+ 7', { s: 13, c: C.or }) + T(90, y1, '=', { s: 13 }) + T(116, y1, '21', { s: 13 });
    s += T(30, y2, '2y', { s: 13 }) + T(90, y2, '=', { s: 13 }) + T(116, y2, '21', { s: 13 }) + T(148, y2, '− 7', { s: 13, c: C.or });
    s += F.path('M60 ' + (y1 + 9) + ' Q110 ' + (y1 + 22) + ' 146 ' + (y2 - 11), { c: C.or, w: 1.3 }) + F.arrow(141, y2 - 15, 146, y2 - 10, { c: C.or, h: 5, w: 1 });
    s += F.grid(8, 76, [60, 60, 60], 16, [['this side', '', 'other side'], ['+ 7', '→', '− 7'], ['× 2', '→', '÷ 2'], ['÷ 15', '→', '× 15']], { s: 9 });
    return F.svg(196, 144, s, 'the shorter way: + 7 removed from the left side appears as − 7 on the right, so 2y + 7 = 21 becomes 2y = 21 − 7; a factor 2 becomes ÷ 2 and a divisor 15 becomes × 15');
  }
  function figUndo() {
    function box(x, y, t, c) { return F.rect(x - 22, y - 11, 44, 22, { r: 6, fill: c === C.ok ? C.ok2 : C.f1, c: c || C.navy, w: 1.2 }) + T(x, y + 0.5, t, { s: 10.5, c: c || C.navy }); }
    function step(x1, x2, y, t, c) { return F.arrow(x1 + 22, y, x2 - 22, y, { c: c, h: 5, w: 1.3 }) + T((x1 + x2) / 2, y - 11, t, { s: 9.5, c: c }); }
    var s = N(98, 10, 'build: x, then × 3, then + 5', { s: 9.5, c: C.mut });
    s += box(28, 34, 'x') + step(28, 98, 34, '× 3', C.navy) + box(98, 34, '3x') + step(98, 168, 34, '+ 5', C.navy) + box(168, 34, '26');
    s += N(98, 64, 'undo in reverse: − 5, then ÷ 3', { s: 9.5, c: C.mut });
    s += box(28, 88, '26') + step(28, 98, 88, '− 5', C.or) + box(98, 88, '21') + step(98, 168, 88, '÷ 3', C.or) + box(168, 88, '7', C.ok);
    return F.svg(196, 106, s, 'building 3x + 5 = 26 means times 3 then add 5; undoing it means subtract 5 then divide by 3, which gives x = 7');
  }
  function figSteps() {
    var rows = [['name the unknown', 'p = number of plates'], ['write the story', 'cost = 30p + 60'], ['make the equation', '30p + 60 = 600'], ['solve and check', 'p = 18; 540 + 60 = 600']], s = '';
    rows.forEach(function (r, i) {
      var y = 14 + i * 26;
      s += F.circ(12, y, 8, { fill: i === 3 ? C.ok : C.navy, c: i === 3 ? C.ok : C.navy, w: 1 }) + F.lab(12, y + 0.5, String(i + 1), { s: 9.5, b: 1, c: '#ffffff' });
      s += T(26, y - 5, r[0], { a: 'start', s: 9, c: C.mut }) + N(26, y + 7, r[1], { a: 'start', s: 10, b: 1, c: i === 3 ? C.ok : C.navy });
      if (i < 3) s += F.line(12, y + 8, 12, y + 18, { c: C.f3, w: 1.2 });
    });
    return F.svg(196, 112, s, 'four steps for a word problem: name the unknown p, write the cost 30p + 60, make the equation 30p + 60 = 600, solve to get p = 18 and check');
  }
  function figBija() {
    var s = F.rect(8, 8, 76, 26, { r: 7, fill: C.or2, c: C.or, w: 1.2 }) + T(46, 21.5, 'yā 2 rū 1', { s: 11, c: C.or });
    s += F.arrow(90, 21, 108, 21, { c: C.mut, h: 5, w: 1.3 }) + F.rect(112, 8, 76, 26, { r: 7, fill: C.f1, c: C.navy, w: 1.2 }) + T(150, 21.5, '2x + 1', { s: 11 });
    s += N(98, 48, 'yā: the unknown; rū: a known number', { s: 9, c: C.mut });
    s += T(98, 70, 'Ax + B = Cx + D', { s: 10.5 }) + T(98, 90, 'x = (D − B) ÷ (A − C)', { s: 11, c: C.ok });
    s += N(98, 108, 'Brahmagupta, 628 CE', { s: 9, c: C.mut });
    return F.svg(196, 116, s, 'old Indian algebra wrote yā 2 rū 1 for 2x + 1; Brahmagupta gave the rule x = (D − B) ÷ (A − C) for Ax + B = Cx + D');
  }

  window.SX = {
    studio: 'maths7', id: 'ch15',

    sheet: {
      title: 'Finding the Unknown',
      sub: 'An equation is a balanced scale: do the same to both sides until the unknown stands alone.',
      parts: [
        { name: 'Balances and equations', panels: [
          { name: 'Unknown weights on a balance', fig: figSack1(), f: ['balanced: left plate = right plate'],
            pts: ['Taking the same weight off both plates keeps the balance', 'Get the sacks on one plate and known weights on the other', '2 equal sacks = 14 kg, so 1 sack = 7 kg'] },
          { name: 'Equation: LHS and RHS', fig: figLR(),
            pts: ['An equation says two expressions are equal: 3x + 4 = 7', 'LHS: Left Hand Side. RHS: Right Hand Side', 'An expression alone, like 2n + 1, is not an equation', 'The value that makes LHS = RHS is the solution'] },
          { name: 'Trial and error', fig: figTrial(),
            pts: ['Put in a value, work out the LHS, compare with the RHS', 'Too low: try bigger. Too high: try smaller', 'Slow, and hard when the answer is not a whole number: 5x − 4 = 7 gives x between 2 and 3'] },
          { name: 'Checking a solution', f: ['substitute: is LHS = RHS?'],
            pts: ['7x − 5 = 2x + 15 with x = 4: 23 = 23, so 4 is a solution', 'With x = 3: 16 and 21, not equal, so 3 is not', 'Always check, however you found the answer'] }
        ] },
        { name: 'Solving step by step', panels: [
          { name: 'Same operation on both sides', fig: figSolve1(), f: ['add, subtract, multiply or divide both sides by the same number'],
            pts: ['+ and − undo each other; × and ÷ undo each other', 'Remove a term: add its inverse. Remove a factor: divide by it', 'Answers can be fractions: 3x − 2 = 8 gives x = 10/3'] },
          { name: 'The shorter way', fig: figMove(),
            pts: ['A term crossing over changes sign: 2y + 7 = 21 gives 2y = 21 − 7', 'A factor crossing over divides: 2y = 14 gives y = 14 ÷ 2', 'A divisor crossing over multiplies: u/12 = 7 gives u = 84'] },
          { name: 'Unknowns on both sides', fig: figSolve2(),
            pts: ['Bring the unknown terms to one side first', 'Check: 5 × 8 + 9 = 49 and 3 × 8 + 25 = 49', 'x + 4 = x + 5 has no solution: it leaves 4 = 5'] },
          { name: 'Word problems', fig: figSteps(),
            pts: ['Picnic: plates at ₹30 each, ₹60 delivery, ₹600 in all, so 18 plates', 'Two unknowns? Write one in terms of the other: b and b + 14', 'Answer the question asked, with units'] },
          { name: 'Bījagaṇita', fig: figBija(),
            pts: ['The old Indian name for algebra; bīja means seed', 'Brahmagupta (628 CE) wrote rules for unknowns', 'The word algebra comes from al-jabr in the title of Al-Khwarizmi’s book'] }
        ] }
      ],
      boxes: [
        { kind: 'trick', title: 'Quick tricks', items: ['Divide the whole equation by a common factor first: 12(x + 3) + 60 = 240 becomes (x + 3) + 5 = 20.', 'Find a related value without solving: 6p + 5 = 47 gives 12p + 10 = 94 and 6p = 42.', 'Make your own equations: start from y = 4 and do the same to both sides: 3y + 5 = 17.'] },
        { kind: 'mistake', title: 'Common mistakes', items: ['Keeping the sign when a term crosses over: 3x + 8 = 20 gives 3x = 20 − 8, not 20 + 8.', 'Multiplying only the first term of a bracket: 2(v − 3) is 2v − 6, not 2v − 3.', 'Doing something to one side only: the balance tips.', 'Dividing only one term: 2x + 6 = 10 divided by 2 is x + 3 = 5.', 'Forgetting to check the answer in the original equation.'] },
        { kind: 'key', title: 'Words to know', items: ['Letter-number: a letter such as x, y or n that stands for a number.', 'Inverse operations: operations that undo each other.', 'Additive inverse: the number that adds to make 0; for 7 it is −7.'] }
      ]
    },

    tips: {
      title: 'Finding the Unknown',
      tagline: 'Same on both sides, and the scale stays level.',
      about: { text: 'An <b>equation</b> is like a balanced weighing scale: the <b>LHS</b> equals the <b>RHS</b>. Do the <b>same operation on both sides</b> and it stays balanced. Step by step, the unknown is left alone, and you can read its value. Then <b>check</b> by substituting.', fig: figSack1() },
      example: { text: 'Matchstick triangles in a row use 3, 5, 7, ... sticks, so position n uses 2n + 1 sticks. Which position uses 75 sticks? 2n + 1 = 75, so 2n = 74 and <b>n = 37</b>. Check: 2 × 37 + 1 = 75.', fig: figLR() },
      remember: ['Whatever you do to one side, do to the other', 'Undo the last operation first', 'Check by putting the answer back into the equation'],
      tips: [
        { icon: 'scale', col: 'navy', title: 'Keep the balance', how: 'Take equal things off both plates until the unknowns are on one plate and numbers on the other.', fig: figSack2(),
          ex: ['4 sacks + 2 kg balance 2 sacks + 20 kg', 'Take off 2 sacks and 2 kg: 2 sacks = 18 kg, so 1 sack = 9 kg'] },
        { icon: 'loop', col: 'or', title: 'Undo in reverse order', how: 'Think how the equation was built, then undo the steps backwards: the last thing done is the first thing undone.', fig: figUndo(),
          ex: ['3x + 5 = 26: subtract 5 to get 3x = 21', 'Divide by 3: x = 7. Check: 3 × 7 + 5 = 26'] },
        { icon: 'swap', col: 'ok', title: 'Move it across, flip the operation', how: 'A term moving to the other side changes + to − (or − to +). A factor turns into ÷, a divisor into ×.', fig: figMove(),
          ex: ['2y + 7 = 21 gives 2y = 21 − 7 = 14, so y = 7', 'u/15 = 6 gives u = 6 × 15 = 90'] },
        { icon: 'layers', col: 'teal', title: 'Gather the unknowns on one side', how: 'If the unknown is on both sides, subtract the smaller unknown term from both sides first.', fig: figSolve2(),
          ex: ['7p − 6 = 4p + 15: subtract 4p to get 3p − 6 = 15', '3p = 21, so p = 7. Check: 43 = 43'] },
        { icon: 'pencil', col: 'vio', title: 'Open brackets carefully', how: 'The number outside multiplies every term inside the bracket.', fig: figSolve3(),
          ex: ['2(v − 3) = 10 gives 2v − 6 = 10, so 2v = 16 and v = 8', 'Not 2v − 3 = 10: that only multiplies the v'] },
        { icon: 'split', col: 'amber', title: 'Divide by a common factor first', how: 'If every term is a multiple of the same number, divide the whole equation by it. The numbers get smaller.', fig: figSolve4(),
          ex: ['12(x + 3) + 60 = 240: divide by 12 to get (x + 3) + 5 = 20', 'x + 3 = 15, so x = 12. Check: 12 × 15 + 60 = 240'] },
        { icon: 'check', col: 'ok', title: 'Always substitute to check', how: 'Put your answer in place of the letter on both sides. Equal sides mean a correct answer.', fig: figTrial(),
          ex: ['Is x = 4 a solution of 7x − 5 = 2x + 15?', 'LHS 28 − 5 = 23, RHS 8 + 15 = 23. Yes'] },
        { icon: 'book', col: 'navy', title: 'Turn the story into an equation', how: 'Name the unknown, write each side of the story, join them with =, solve, then answer in words.', fig: figSteps(),
          ex: ['Meena: 3000 + 400m. Ravi: 4200 + 250m. Equal when 150m = 1200', 'm = 8 months; both then have ₹6200'] }
      ],
      types: { title: 'Common question types', items: [
        { name: 'Balance puzzle', note: 'Remove equal things from both plates', fig: figSack3() },
        { name: 'Solve and check', note: 'Same operation on both sides, then substitute', fig: figSolve2() },
        { name: 'Old Indian rule', note: 'Ax + B = Cx + D gives x = (D − B) ÷ (A − C)', fig: figBija() }
      ] },
      checklist: ['Can you solve 6k − 5 = 31 and check it?', 'Can you solve 7p − 6 = 4p + 15 with the unknowns on one side?', 'Can you find the mistake in 3x + 8 = 20, so 3x = 28?', 'Can you write three equations whose solution is y = 4?', 'Can you frame an equation for a taxi bill of ₹500 plus ₹15 a km totalling ₹1400?'],
      motto: 'Balance, undo, check.'
    }
  };
})();
