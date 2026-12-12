/* Maths Studio (Class 10), Chapter 14: Probability. Data for static/js/maths10_core.js (contract at the top of that file).
   NCERT Mathematics Class 10 (rationalised), Chapter 14; CBSE 2026-27 Unit VII, Statistics and Probability (11 marks, shared with Chapter 13). */
(function () {
  function gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = a % b; a = b; b = t; } return a; }
  function fr(n, d) { if (n === 0) return '0'; var g = gcd(n, d) || 1; n /= g; d /= g; return d === 1 ? String(n) : '\\frac{' + n + '}{' + d + '}'; }
  function isPrime(n) { if (n < 2) return false; for (var i = 2; i * i <= n; i++) if (n % i === 0) return false; return true; }
  function pairs(test) { var out = []; for (var a = 1; a <= 6; a++) for (var b = 1; b <= 6; b++) if (test(a, b)) out.push('(' + a + ', ' + b + ')'); return out; }
  function upto(n, test) { var out = []; for (var i = 1; i <= n; i++) if (test(i)) out.push(i); return out; }
  function pstep(k, n) { return '$P = \\dfrac{' + k + '}{' + n + '}' + (fr(k, n) !== '\\frac{' + k + '}{' + n + '}' && k !== 0 ? ' = ' + fr(k, n) : '') + '$'; }

  /* the 6 × 6 table of sums for two dice, sum 8 highlighted */
  var DICE = (function () {
    var s = '<svg viewBox="0 0 340 330" xmlns="http://www.w3.org/2000/svg" font-family="Plus Jakarta Sans,sans-serif" font-size="14"><text x="190" y="22" text-anchor="middle" fill="#0E3A8A" font-weight="700">Second die</text><text x="18" y="180" text-anchor="middle" fill="#0E3A8A" font-weight="700" transform="rotate(-90 18 180)">First die</text>', a, b;
    for (b = 1; b <= 6; b++) s += '<text x="' + (70 + (b - 1) * 40 + 20) + '" y="44" text-anchor="middle" fill="#0E3A8A" font-weight="700">' + b + '</text>';
    for (a = 1; a <= 6; a++) {
      s += '<text x="52" y="' + (50 + (a - 1) * 40 + 26) + '" text-anchor="middle" fill="#0E3A8A" font-weight="700">' + a + '</text>';
      for (b = 1; b <= 6; b++) {
        var hot = a + b === 8, x = 70 + (b - 1) * 40, y = 50 + (a - 1) * 40;
        s += '<rect x="' + x + '" y="' + y + '" width="40" height="40" fill="' + (hot ? 'rgba(255,107,10,.22)' : '#fff') + '" stroke="#0E3A8A" stroke-width="1"/><text x="' + (x + 20) + '" y="' + (y + 26) + '" text-anchor="middle" fill="' + (hot ? '#FF6B0A' : '#5b6785') + '" font-weight="' + (hot ? '700' : '400') + '">' + (a + b) + '</text>';
      }
    }
    return s + '<text x="70" y="318" fill="#5b6785" font-size="13">36 outcomes · sum 8 in 5 of them · P(sum 8) = 5/36</text></svg>';
  })();

  var DECK = [['a king', 4, '4 kings, one in each suit'], ['a red card', 26, '13 hearts and 13 diamonds'], ['a face card', 12, 'jack, queen and king in each of 4 suits: 3 × 4'], ['a red face card', 6, '3 face cards in hearts and 3 in diamonds'], ['a spade', 13, '13 cards in each suit'], ['the queen of hearts', 1, 'there is exactly one'], ['a black king', 2, 'the king of spades and the king of clubs'], ['an ace', 4, 'one ace in each suit'], ['neither a red card nor a queen', 24, '26 black cards, minus the 2 black queens'], ['a card that is not a face card', 40, '52 − 12 face cards'], ['a card that is not an ace', 48, '52 − 4 aces'], ['a jack, queen or king of clubs', 3, 'three face cards in the clubs suit'], ['a red king or a black queen', 4, '2 red kings and 2 black queens']];

  var EXP = {
    coin: { name: 'Toss a coin', den: 2, xs: [0, 1], w: [1, 1], xl: 'number of heads (0 is a tail, 1 is a head)', roll: function () { return Math.random() < 0.5 ? 1 : 0; }, ev: [['a head', [1]], ['a tail', [0]]] },
    die: { name: 'Throw a die', den: 6, xs: [1, 2, 3, 4, 5, 6], w: [1, 1, 1, 1, 1, 1], xl: 'number on the die', roll: function () { return 1 + Math.floor(Math.random() * 6); }, ev: [['a 6', [6]], ['an even number', [2, 4, 6]], ['a number greater than 4', [5, 6]], ['a prime number', [2, 3, 5]]] },
    two: { name: 'Throw two dice', den: 36, xs: [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12], w: [1, 2, 3, 4, 5, 6, 5, 4, 3, 2, 1], xl: 'sum of the two numbers', roll: function () { return 2 + Math.floor(Math.random() * 6) + Math.floor(Math.random() * 6); }, ev: [['a sum of 7', [7]], ['a sum of 8', [8]], ['a sum of 12', [12]], ['a sum greater than 9', [10, 11, 12]], ['a prime sum', [2, 3, 5, 7, 11]]] },
    coins2: { name: 'Toss two coins', den: 4, xs: [0, 1, 2], w: [1, 2, 1], xl: 'number of heads', roll: function () { return (Math.random() < 0.5 ? 1 : 0) + (Math.random() < 0.5 ? 1 : 0); }, ev: [['two heads', [2]], ['exactly one head', [1]], ['at least one head', [1, 2]]] }
  };

  window.MA10 = {
    id: 'ch14', name: 'Chapter 14 · Probability',
    lead: 'Probability is the shortest chapter in the book and one of the easiest to score in. It shares the 11 marks of Unit VII with Statistics. Everything rests on one formula: when all outcomes are <b>equally likely</b>, $P(E) = \\dfrac{\\text{number of outcomes favourable to } E}{\\text{total number of outcomes}}$. The work is in <b>counting correctly</b>: list the outcomes for coins, use the 36-cell table for two dice, know the structure of a pack of 52 cards, and read questions on bags, tickets and letters carefully. Expect one-mark questions (often an assertion-reason on the range of probability or the complement rule) and a two- or three-mark counting question, sometimes inside a case study.',
    path: [
      ['The formula and its limits', 'Learn $P(E) = \\frac{\\text{favourable}}{\\text{total}}$, that $0 \\le P(E) \\le 1$, and that $P(E) + P(\\text{not } E) = 1$. Know what sure and impossible events are.'],
      ['Coins and dice', 'Write out the outcomes for one, two and three coins. Draw the 6 × 6 table for two dice once and use it to count sums, doublets and products.'],
      ['Playing cards', 'Learn the pack: 52 cards, 4 suits of 13, 26 red and 26 black, 12 face cards, 4 aces. Then practise “red face card”, “black king”, “neither … nor …”.'],
      ['Bags, tickets and letters', 'Count the total first, then the favourable outcomes. Practise the questions where the number of balls is unknown and you form an equation.'],
      ['Practise and revise', 'Use the simulator to see probability settle down, do the drill and practice questions, and flip the memory cards.']
    ],
    cold: [
      ['$P(E) = \\dfrac{\\text{favourable outcomes}}{\\text{total outcomes}}$', 'Theoretical (classical) probability, for equally likely outcomes.'],
      ['$0 \\le P(E) \\le 1$', 'A probability is never negative and never more than 1.'],
      ['$P(E) + P(\\bar{E}) = 1$', 'An event and its complement (“not E”) always add up to 1.'],
      ['Sure 1, impossible 0', 'An event certain to happen has probability 1; one that cannot happen has probability 0.'],
      ['Two dice: 36 outcomes', 'Each of 6 results on the first die pairs with each of 6 on the second.'],
      ['Pack of 52', '4 suits of 13; 26 red, 26 black; 12 face cards (J, Q, K); 4 aces.']
    ],
    topics: [
      {
        id: 'basics', icon: '🎯', name: 'Events and the probability formula',
        idea: '<p>An <b>experiment</b> (tossing a coin, throwing a die, drawing a card) has possible <b>outcomes</b>. When no outcome is more likely than another, the outcomes are <b>equally likely</b>. An <b>event</b> E is a collection of outcomes, such as “an even number”.</p><p>The <b>theoretical probability</b> of E is</p><p style="text-align:center">$P(E) = \\dfrac{\\text{number of outcomes favourable to } E}{\\text{number of all possible outcomes of the experiment}}$</p><ul><li>An <b>elementary event</b> has only one outcome. The probabilities of all the elementary events of an experiment add up to 1.</li><li>A <b>sure (certain) event</b> has probability 1; an <b>impossible event</b> has probability 0.</li><li>For every event, $0 \\le P(E) \\le 1$.</li><li>The <b>complement</b> of E, written $\\bar{E}$ or “not E”, happens exactly when E does not, so $P(\\bar{E}) = 1 - P(E)$.</li></ul>',
        fig: '<svg viewBox="0 0 520 170" xmlns="http://www.w3.org/2000/svg" font-family="Plus Jakarta Sans,sans-serif" font-size="13"><line x1="40" y1="80" x2="480" y2="80" stroke="#0E3A8A" stroke-width="3"/><g stroke="#0E3A8A" stroke-width="2"><line x1="40" y1="70" x2="40" y2="90"/><line x1="480" y1="70" x2="480" y2="90"/><line x1="260" y1="72" x2="260" y2="88"/><line x1="113" y1="74" x2="113" y2="86"/><line x1="407" y1="74" x2="407" y2="86"/></g><g fill="#FF6B0A"><circle cx="40" cy="80" r="6"/><circle cx="113" cy="80" r="6"/><circle cx="260" cy="80" r="6"/><circle cx="407" cy="80" r="6"/><circle cx="480" cy="80" r="6"/></g><g text-anchor="middle" font-weight="700" fill="#0E3A8A" font-size="15"><text x="40" y="60">0</text><text x="113" y="60">1/6</text><text x="260" y="60">1/2</text><text x="407" y="60">5/6</text><text x="480" y="60">1</text></g><g text-anchor="middle" fill="#5b6785"><text x="40" y="112">impossible</text><text x="40" y="128">sum 13, two dice</text><text x="113" y="112">a 6 on</text><text x="113" y="128">one die</text><text x="260" y="112">a head on</text><text x="260" y="128">one coin</text><text x="407" y="112">not a 6 on</text><text x="407" y="128">one die</text><text x="480" y="112">sure</text><text x="480" y="128">a number below 7</text></g><text x="260" y="158" text-anchor="middle" fill="#0E3A8A" font-weight="700">P(a 6) + P(not a 6) = 1/6 + 5/6 = 1</text></svg>',
        cap: 'The probability scale runs from 0 (impossible) to 1 (sure). An event and its complement sit at matching distances from the two ends.',
        f: [['$P(E) = \\frac{\\text{favourable}}{\\text{total}}$', 'only when outcomes are equally likely'], ['$0 \\le P(E) \\le 1$', 'so $-0.2$, $1.3$ and $\\frac{5}{4}$ can never be probabilities'], ['$P(\\bar{E}) = 1 - P(E)$', 'the complement rule'], ['Sure event', 'probability 1'], ['Impossible event', 'probability 0'], ['Elementary events', 'their probabilities add up to 1']],
        ex: [
          ['A bag contains 3 red balls and 5 black balls. A ball is drawn at random. Find the probability that it is (i) red (ii) not red.', '<p>Total balls $= 3 + 5 = 8$, all equally likely to be drawn.</p><p>(i) $P(\\text{red}) = \\dfrac{3}{8}$.</p><p>(ii) $P(\\text{not red}) = 1 - \\dfrac{3}{8} = \\dfrac{5}{8}$ (the 5 black balls, as a check).</p>'],
          ['The probability that it will rain tomorrow is 0.85. What is the probability that it will not rain tomorrow?', '<p>“Rain” and “no rain” are complementary events, so $P(\\text{no rain}) = 1 - 0.85 = 0.15$.</p>'],
          ['Which of these cannot be the probability of an event: $\\frac{2}{3}$, $-1.5$, $15\\%$, $0.7$?', '<p>A probability lies between 0 and 1. $\\frac{2}{3}$, $15\\% = 0.15$ and $0.7$ all do; <b>$-1.5$</b> is negative, so it cannot be a probability.</p>']
        ],
        rules: [['Count the total first.', 'Every probability question starts with “the total number of equally likely outcomes is …”.'], ['“Not E” is faster by subtraction.', 'For “not a face card”, work out $1 - \\frac{12}{52}$ rather than counting 40 cards.']],
        hooks: [['“Part over whole”', 'Favourable outcomes on top, all outcomes below.'], ['“Zero to one, never beyond”', 'Any answer outside 0 to 1 is wrong; check before you write it.']],
        mist: ['Giving a probability greater than 1 because the fraction was turned upside down.', 'Saying $P(\\bar{E}) = P(E) - 1$.', 'Using the formula when the outcomes are not equally likely (for example “pass or fail” is not 50 : 50).'],
        board: 'One-mark questions ask which number cannot be a probability, the probability of a sure or impossible event, or $P(\\bar{E})$ from $P(E)$. Assertion-reason questions often test the range $0 \\le P(E) \\le 1$ and the complement rule.',
        ask: ['MCQ', 'Assertion-reason'],
        lab: 'sure'
      },
      {
        id: 'coins', icon: '🪙', name: 'Tossing coins',
        idea: '<p>A coin has two equally likely outcomes, <b>H</b> (head) and <b>T</b> (tail).</p><ul><li><b>One coin:</b> H, T (2 outcomes).</li><li><b>Two coins</b> (or one coin twice): HH, HT, TH, TT (4 outcomes). HT and TH are <b>different</b> outcomes: the first coin can be the head or the second can.</li><li><b>Three coins:</b> HHH, HHT, HTH, THH, HTT, THT, TTH, TTT (8 outcomes).</li></ul><p>In general n coins give $2^{n}$ outcomes. Read the wording carefully: <b>“at least one head”</b> includes two heads; <b>“at most one head”</b> means zero or one head; <b>“exactly one head”</b> means one and only one.</p>',
        fig: '<svg viewBox="0 0 420 260" xmlns="http://www.w3.org/2000/svg" font-family="Plus Jakarta Sans,sans-serif" font-size="15"><g stroke="#0E3A8A" stroke-width="1.6"><line x1="50" y1="130" x2="150" y2="70"/><line x1="50" y1="130" x2="150" y2="190"/><line x1="165" y1="70" x2="260" y2="40"/><line x1="165" y1="70" x2="260" y2="100"/><line x1="165" y1="190" x2="260" y2="160"/><line x1="165" y1="190" x2="260" y2="220"/></g><circle cx="44" cy="130" r="7" fill="#0E3A8A"/><g font-weight="700" fill="#0E3A8A"><text x="152" y="76">H</text><text x="152" y="196">T</text><text x="266" y="46">H</text><text x="266" y="106">T</text><text x="266" y="166">H</text><text x="266" y="226">T</text></g><g font-weight="700" fill="#FF6B0A"><text x="320" y="46">HH</text><text x="320" y="106">HT</text><text x="320" y="166">TH</text><text x="320" y="226">TT</text></g><g fill="#5b6785" font-size="12"><text x="120" y="20">1st coin</text><text x="230" y="20">2nd coin</text><text x="310" y="20">outcome</text></g></svg>',
        cap: 'Two coins give four equally likely outcomes. HT and TH are different, so “exactly one head” has probability 2/4 = 1/2, not 1/3.',
        f: [['One coin', '2 outcomes: H, T'], ['Two coins', '4 outcomes: HH, HT, TH, TT'], ['Three coins', '8 outcomes'], ['n coins', '$2^{n}$ outcomes'], ['At least one head', '$1 - P(\\text{no head})$']],
        ex: [
          ['Two coins are tossed together. Find the probability of getting (i) exactly one head (ii) at least one head (iii) at most one head.', '<p>Outcomes: HH, HT, TH, TT, so 4 equally likely outcomes.</p><p>(i) Exactly one head: HT, TH. $P = \\frac{2}{4} = \\frac{1}{2}$.</p><p>(ii) At least one head: HH, HT, TH. $P = \\frac{3}{4}$.</p><p>(iii) At most one head: HT, TH, TT. $P = \\frac{3}{4}$.</p>'],
          ['A game consists of tossing a one-rupee coin 3 times and noting the outcome each time. Hanif wins if all the tosses give the same result (three heads or three tails), and loses otherwise. Find the probability that Hanif will lose the game.', '<p>The 8 outcomes are HHH, HHT, HTH, THH, HTT, THT, TTH, TTT.</p><p>Hanif wins with HHH or TTT: $P(\\text{win}) = \\frac{2}{8} = \\frac{1}{4}$.</p><p>$P(\\text{lose}) = 1 - \\frac{1}{4} = \\frac{3}{4}$.</p>']
        ],
        rules: [['HT and TH are different outcomes.', 'Writing only HH, HT, TT gives 3 outcomes that are not equally likely, and wrong answers.'], ['“At least one” is easiest by the complement.', '$P(\\text{at least one head}) = 1 - P(\\text{all tails})$.']],
        hooks: [['“Double for every coin”', '1 coin: 2 outcomes, 2 coins: 4, 3 coins: 8.'], ['“At least means this many or more; at most means this many or fewer”', 'Read these words twice in every question.']],
        mist: ['Listing HH, HT, TT and saying P(one head) $= \\frac{1}{3}$.', 'Treating “at least one head” as “exactly one head”.', 'Forgetting some of the 8 outcomes for three coins.'],
        board: 'One-mark questions ask for probabilities with two coins. Three-coin games (win if all the same, and similar) appear as two-mark questions and in case studies. Write out the sample space; it earns a mark.',
        ask: ['MCQ', '2 marks', 'Case-based'],
        lab: 'sim'
      },
      {
        id: 'dice', icon: '🎲', name: 'Throwing dice',
        idea: '<p>A die has six faces numbered 1 to 6, all equally likely. For <b>one die</b> the outcomes are 1, 2, 3, 4, 5, 6.</p><p>For <b>two dice</b> thrown together (or one die thrown twice) each of the 6 outcomes of the first die can pair with each of the 6 of the second, giving $6 \\times 6 = 36$ equally likely outcomes, written as ordered pairs such as $(2, 5)$. $(2, 5)$ and $(5, 2)$ are <b>different</b> outcomes.</p><p>Draw the 6 × 6 table and fill in what you need (the sum, the product or the difference). Then count the cells. A <b>doublet</b> is the same number on both dice: $(1, 1)$, $(2, 2)$, …, $(6, 6)$, so 6 outcomes.</p>',
        fig: DICE,
        cap: 'The table of sums for two dice. Sum 7 is the most likely (6 cells, along the diagonal); sums 2 and 12 are the least likely (1 cell each).',
        f: [['One die', '6 outcomes'], ['Two dice', '36 outcomes, ordered pairs'], ['Sum s (2 to 7)', '$s - 1$ cells'], ['Sum s (7 to 12)', '$13 - s$ cells'], ['Doublets', '6 outcomes, $P = \\frac{1}{6}$'], ['Sum 13 or sum 1', 'impossible, $P = 0$']],
        ex: [
          ['Two dice are thrown at the same time. Find the probability that the sum of the two numbers is 8.', '<p>There are $6 \\times 6 = 36$ equally likely outcomes.</p><p>Sum 8: $(2, 6), (3, 5), (4, 4), (5, 3), (6, 2)$, that is 5 outcomes.</p><p>$P(\\text{sum } 8) = \\dfrac{5}{36}$.</p>'],
          ['Two dice are thrown together. Find the probability that (i) the same number appears on both (ii) the sum is 13 (iii) the sum is less than or equal to 12.', '<p>(i) Doublets: 6 outcomes, so $P = \\frac{6}{36} = \\frac{1}{6}$.</p><p>(ii) The largest possible sum is 12, so sum 13 is impossible: $P = 0$.</p><p>(iii) Every sum is at most 12, so this is a sure event: $P = 1$.</p>'],
          ['A die is thrown once. Find the probability of getting (i) a prime number (ii) a number lying between 2 and 6.', '<p>(i) Primes: 2, 3, 5. $P = \\frac{3}{6} = \\frac{1}{2}$.</p><p>(ii) Between 2 and 6 (not including them): 3, 4, 5. $P = \\frac{3}{6} = \\frac{1}{2}$.</p>']
        ],
        rules: [['Two dice always means 36.', 'Not 11 (the possible sums) and not 12 (the faces): the sums are not equally likely.'], ['1 is not a prime number.', 'On a die the primes are 2, 3 and 5 only.']],
        hooks: [['“Six times six”', 'Two dice, 36 outcomes; draw the grid.'], ['“Seven sits on the long diagonal”', 'Sum 7 has the most outcomes: 6 of 36.']],
        mist: ['Taking the 11 possible sums (2 to 12) as equally likely, so $P(\\text{sum } 8) = \\frac{1}{11}$.', 'Counting $(3, 5)$ and $(5, 3)$ as one outcome.', 'Counting 1 as a prime when listing favourable outcomes.'],
        board: 'Two dice is the favourite two- or three-mark question: find the probability that the sum is a given number, is a prime, is a multiple of 3, or that the product is even. Draw the table or list the pairs; marks are given for the correct count of favourable outcomes.',
        ask: ['MCQ', '2 marks', '3 marks'],
        lab: 'pcalc'
      },
      {
        id: 'cards', icon: '🃏', name: 'A pack of playing cards',
        idea: '<p>A well-shuffled <b>pack of 52 playing cards</b> has four <b>suits</b> of 13 cards each:</p><ul><li><b>Spades ♠</b> and <b>clubs ♣</b> are <b>black</b> (26 black cards).</li><li><b>Hearts ♥</b> and <b>diamonds ♦</b> are <b>red</b> (26 red cards).</li></ul><p>Each suit has an <b>ace</b>, the numbers 2 to 10, and three <b>face cards</b>: <b>jack, queen and king</b>. So there are 4 aces, 4 kings, 4 queens, 4 jacks and $3 \\times 4 = 12$ face cards. (Aces are not face cards.)</p><p>For combined events, count carefully so that no card is counted twice: “a red card or a king” is 26 red cards plus the 2 black kings, 28 cards in all.</p>',
        f: [['Total', '52 cards, 4 suits of 13'], ['Colours', '26 red (hearts, diamonds), 26 black (spades, clubs)'], ['Face cards', '12: J, Q, K in each suit'], ['Aces', '4, one per suit; not face cards'], ['Of each rank', '4 cards: 2 red and 2 black']],
        ex: [
          ['One card is drawn from a well-shuffled pack of 52 cards. Find the probability of getting (i) a king of red colour (ii) a face card (iii) a red face card (iv) the jack of hearts (v) a spade (vi) the queen of diamonds.', '<p>Total outcomes: 52.</p><p>(i) Red kings: hearts and diamonds, 2 cards. $P = \\frac{2}{52} = \\frac{1}{26}$.</p><p>(ii) Face cards: 12. $P = \\frac{12}{52} = \\frac{3}{13}$.</p><p>(iii) Red face cards: 6. $P = \\frac{6}{52} = \\frac{3}{26}$.</p><p>(iv) Jack of hearts: 1 card. $P = \\frac{1}{52}$.</p><p>(v) Spades: 13. $P = \\frac{13}{52} = \\frac{1}{4}$.</p><p>(vi) Queen of diamonds: 1 card. $P = \\frac{1}{52}$.</p>'],
          ['Five cards, the ten, jack, queen, king and ace of diamonds, are shuffled face downwards. One card is picked at random. (i) What is the probability that it is the queen? (ii) If the queen is drawn and put aside, what is the probability that the second card picked is an ace? a queen?', '<p>(i) 5 cards, one queen: $P = \\frac{1}{5}$.</p><p>(ii) With the queen put aside, 4 cards remain. $P(\\text{ace}) = \\frac{1}{4}$, and $P(\\text{queen}) = \\frac{0}{4} = 0$, since no queen is left.</p>']
        ],
        rules: [['Aces are not face cards.', 'Face cards are only jacks, queens and kings: 12 in all.'], ['Count overlaps once.', '“Red or king” = 26 + 2 (black kings) = 28, not 26 + 4.']],
        hooks: [['“4 suits × 13 = 52; 4 × 3 = 12 faces”', 'The two numbers that unlock every card question.'], ['“Hearts and diamonds blush red”', 'The red suits; spades and clubs are black.']],
        mist: ['Counting aces as face cards (16 instead of 12).', 'Taking “a red king” as 4 cards.', 'Changing the total when the question says the card is replaced, or not changing it when a card is removed.'],
        board: 'A one-mark MCQ or a two-mark question on a single card from 52: king, red face card, black ace, “neither red nor queen”. Variants remove some cards first (for example all the red face cards), so recount the total.',
        ask: ['MCQ', '2 marks'],
        lab: 'rank'
      },
      {
        id: 'mixed', icon: '🎟️', name: 'Bags, tickets, letters and unknown numbers',
        idea: '<p>The same formula covers every other setting. Find the total, find the favourable outcomes, divide.</p><ul><li><b>Bags of balls, marbles, sweets:</b> total = the sum of all the colours.</li><li><b>Tickets or discs numbered 1 to n:</b> list the multiples, primes, squares or two-digit numbers among them.</li><li><b>Letters of a word:</b> count every letter, repeats included; ASSASSINATION has 13 letters, 6 of them vowels.</li><li><b>Defective items, lucky draws:</b> total items, and how many are good or bad.</li></ul><p><b>Unknown number of items.</b> Call the unknown x, write the probability in terms of x, and set it equal to the given value. Solve the equation, and check that the answer is a whole number.</p>',
        f: [['Bag with r red, b blue', '$P(\\text{red}) = \\frac{r}{r + b}$'], ['Numbers 1 to n, multiples of k', 'there are $\\lfloor n \\div k \\rfloor$ of them (the whole-number part)'], ['Perfect squares up to 100', '1, 4, 9, …, 100: ten of them'], ['Primes up to 30', '2, 3, 5, 7, 11, 13, 17, 19, 23, 29: ten of them'], ['Unknown count', 'write P in terms of x and solve']],
        ex: [
          ['A box contains 90 discs numbered 1 to 90. One disc is drawn at random. Find the probability that it bears (i) a two-digit number (ii) a perfect square (iii) a number divisible by 5.', '<p>Total: 90.</p><p>(i) Two-digit numbers: 10 to 90, that is 81 numbers. $P = \\frac{81}{90} = \\frac{9}{10}$.</p><p>(ii) Perfect squares: 1, 4, 9, 16, 25, 36, 49, 64, 81, that is 9. $P = \\frac{9}{90} = \\frac{1}{10}$.</p><p>(iii) Divisible by 5: 5, 10, …, 90, that is 18. $P = \\frac{18}{90} = \\frac{1}{5}$.</p>'],
          ['A bag contains 5 red balls and some blue balls. If the probability of drawing a blue ball is double that of a red ball, find the number of blue balls.', '<p>Let there be x blue balls; total $= 5 + x$.</p><p>$\\frac{x}{5 + x} = 2 \\times \\frac{5}{5 + x}$, so $x = 10$.</p><p>There are <b>10 blue balls</b>. <b>Check:</b> $P(\\text{blue}) = \\frac{10}{15} = \\frac{2}{3}$ and $P(\\text{red}) = \\frac{5}{15} = \\frac{1}{3}$ ✓</p>'],
          ['A box contains 12 balls, of which x are black. If one ball is drawn at random, what is the probability that it is black? If 6 more black balls are put in the box, the probability of drawing a black ball doubles. Find x.', '<p>At first, $P(\\text{black}) = \\frac{x}{12}$.</p><p>After adding 6 black balls there are 18 balls and $x + 6$ black: $\\frac{x + 6}{18} = 2 \\times \\frac{x}{12} = \\frac{x}{6}$.</p><p>So $6(x + 6) = 18x$, $6x + 36 = 18x$, $x = 3$. <b>Check:</b> $\\frac{3}{12} = \\frac{1}{4}$ and $\\frac{9}{18} = \\frac{1}{2}$ ✓</p>']
        ],
        rules: [['Recount the total if items are added or removed.', 'Adding 6 balls changes the total from 12 to 18.'], ['Include both ends when counting “from a to b”.', 'The numbers 10 to 90 are $90 - 10 + 1 = 81$ numbers.']],
        hooks: [['“Total first, then the favourites”', 'Always write the total before counting.'], ['“Unknown? Call it x and equate”', 'Turn the given probability into an equation.']],
        mist: ['Forgetting 1 as a perfect square, or 100 when the numbers go up to 100.', 'Counting repeated letters only once.', 'Using the old total after items have been added or removed.'],
        board: 'Two- and three-mark questions on bags with an unknown number of balls, and on numbered cards or discs (multiples, primes, squares). Case studies set probability in a fair, a game stall or a quiz, with two or three short questions on one situation.',
        ask: ['MCQ', '2 marks', '3 marks', 'Case-based'],
        lab: 'pcalc'
      }
    ],
    sheet: [
      { h: 'Rules', head: ['Rule', 'Meaning'], rows: [['$P(E) = \\frac{\\text{favourable}}{\\text{total}}$', 'equally likely outcomes'], ['$0 \\le P(E) \\le 1$', 'range'], ['$P(\\bar{E}) = 1 - P(E)$', 'complement'], ['Sure event', '$P = 1$'], ['Impossible event', '$P = 0$'], ['Elementary events', 'probabilities add up to 1']] },
      { h: 'Counting outcomes', head: ['Experiment', 'Outcomes'], rows: [['One coin', '2'], ['Two coins', '4: HH, HT, TH, TT'], ['Three coins', '8'], ['One die', '6'], ['Two dice', '36 ordered pairs'], ['One card from a pack', '52']], note: 'For two dice, sum s has $s - 1$ outcomes up to 7 and $13 - s$ outcomes from 7 to 12.' },
      { h: 'The pack of 52 cards', head: ['Group', 'Number'], rows: [['Each suit (♠ ♣ ♥ ♦)', '13'], ['Red cards (♥ ♦)', '26'], ['Black cards (♠ ♣)', '26'], ['Face cards (J, Q, K)', '12'], ['Aces', '4'], ['Kings, queens or jacks (each)', '4']] }
    ],
    labs: [
      {
        id: 'sim', icon: '🎰', title: 'Coin and dice simulator', type: 'custom',
        desc: 'Toss coins or throw dice hundreds of times. Watch the fraction of times an event happens settle close to its theoretical probability.',
        html: function (S) {
          if (S.sx == null) { S.sx = 'die'; S.sev = 0; S.sn = 100; S.cnt = {}; S.tot = 0; }
          var E = EXP[S.sx];
          return '<div class="oc-ctl"><label>Experiment</label>' + Object.keys(EXP).map(function (k) { return '<button type="button" class="oc-pill" data-act="ex:' + k + '" aria-pressed="' + (k === S.sx) + '">' + EXP[k].name + '</button>'; }).join('') + '</div>' +
            '<div class="oc-ctl"><label>Event</label>' + E.ev.map(function (e, i) { return '<button type="button" class="oc-pill" data-act="ev:' + i + '" aria-pressed="' + (i === S.sev) + '">' + e[0] + '</button>'; }).join('') + '</div>' +
            '<label class="oc-mono" style="font-size:12px;display:flex;flex-wrap:wrap;gap:6px 10px;align-items:center;margin:6px 0">Trials per press <input type="range" data-k="sn" min="10" max="1000" step="10" value="' + S.sn + '" style="flex:1;max-width:320px;min-width:140px"><b data-show="sn">' + S.sn + '</b></label>' +
            '<div class="oc-btns"><button type="button" class="oc-btn or" data-act="run">Run the trials</button><button type="button" class="oc-btn ghost" data-act="clr">↻ Start again</button></div>' +
            '<canvas id="c14sim" style="width:100%;max-width:520px;height:260px;display:block;margin:10px auto;border:1px solid #e3e7f0;border-radius:12px;background:#fff"></canvas><div id="c14out" class="oc-out"></div>';
        },
        update: function (S, api) {
          var o = api.$('#c14out'); if (!o) return;
          var E = EXP[S.sx], ev = E.ev[S.sev] || E.ev[0], fav = 0, hits = 0, top = 0;
          E.xs.forEach(function (x, i) { if (ev[1].indexOf(x) >= 0) { fav += E.w[i]; hits += S.cnt[x] || 0; } top = Math.max(top, E.w[i] / E.den, S.tot ? (S.cnt[x] || 0) / S.tot : 0); });
          var polys = [];
          E.xs.forEach(function (x, i) {
            var th = E.w[i] / E.den, rf = S.tot ? (S.cnt[x] || 0) / S.tot : 0, on = ev[1].indexOf(x) >= 0;
            polys.push({ pts: [[x - 0.36, 0], [x - 0.36, th], [x, th], [x, 0]], fill: 'rgba(14,58,138,' + (on ? '.55' : '.18') + ')' });
            if (S.tot) polys.push({ pts: [[x, 0], [x, rf], [x + 0.36, rf], [x + 0.36, 0]], fill: 'rgba(255,107,10,' + (on ? '.8' : '.3') + ')' });
          });
          api.plot('c14sim', { x: [E.xs[0] - 0.8, E.xs[E.xs.length - 1] + 0.8], y: [0, top * 1.25], polys: polys });
          var th = fav / E.den;
          o.innerHTML = '<p class="oc-small">Bars: navy is the theoretical probability of each result, orange the fraction of your trials that gave it. The darker bars make up the event. Horizontal axis: ' + E.xl + '.</p>' +
            '<div class="oc-eq">Theoretical: $P(\\text{' + ev[0] + '}) = ' + fr(fav, E.den) + '$ ≈ ' + api.num(th, 3) + '</div>' +
            (S.tot ? '<p style="margin-top:8px">In <b>' + S.tot + '</b> trials the event happened <b>' + hits + '</b> times, a fraction of ' + api.num(hits / S.tot, 3) + '. The gap from the theoretical value is ' + api.num(Math.abs(hits / S.tot - th), 3) + '.</p><p class="oc-small">Press Run again and again: as the number of trials grows, the fraction usually gets closer to ' + api.num(th, 3) + '. A few trials can be far off; that is chance, not a wrong formula.</p>'
              : '<p style="margin-top:8px">Press <b>Run the trials</b> to start.</p>');
        },
        act: function (a, S) {
          if (a.indexOf('ex:') === 0) { S.sx = a.slice(3); S.sev = 0; S.cnt = {}; S.tot = 0; }
          else if (a.indexOf('ev:') === 0) S.sev = +a.slice(3);
          else if (a === 'clr') { S.cnt = {}; S.tot = 0; }
          else if (a === 'run') { var E = EXP[S.sx], n = Math.max(10, Math.min(1000, +S.sn || 100)); for (var i = 0; i < n; i++) { var r = E.roll(); S.cnt[r] = (S.cnt[r] || 0) + 1; } S.tot += n; }
        }
      },
      {
        id: 'pcalc', icon: '🧮', title: 'Probability drill', type: 'calc',
        desc: 'Fresh questions on two dice, cards, bags, numbered tickets, complements and unknown numbers of balls. Enter a probability as a fraction such as 5/36 or as a decimal.',
        gens: [
          { name: 'Two dice', gen: function (R) {
            var t = R.int(0, 5), name, list, s;
            if (t === 0) { s = R.int(3, 11); name = 'the sum of the numbers is ' + s; list = pairs(function (a, b) { return a + b === s; }); }
            else if (t === 1) { s = R.int(7, 10); name = 'the sum of the numbers is greater than ' + s; list = pairs(function (a, b) { return a + b > s; }); }
            else if (t === 2) { name = 'the same number appears on both dice (a doublet)'; list = pairs(function (a, b) { return a === b; }); }
            else if (t === 3) { name = 'the sum of the numbers is a prime number'; list = pairs(function (a, b) { return isPrime(a + b); }); }
            else if (t === 4) { s = R.pick([3, 4]); name = 'the sum of the numbers is a multiple of ' + s; list = pairs(function (a, b) { return (a + b) % s === 0; }); }
            else { s = R.int(1, 3); name = 'the difference between the two numbers is ' + s; list = pairs(function (a, b) { return Math.abs(a - b) === s; }); }
            return { q: 'Two dice are thrown at the same time. Find the probability that ' + name + '.', ans: list.length / 36, tol: 0.01, dp: 4,
              steps: 'There are $6 \\times 6 = 36$ equally likely outcomes. Favourable: $' + list.join(', ') + '$, that is ' + list.length + ' outcomes. ' + pstep(list.length, 36) + '.' };
          } },
          { name: 'One card from 52', gen: function (R) {
            var e = R.pick(DECK);
            return { q: 'A card is drawn at random from a well-shuffled pack of 52 playing cards. Find the probability that it is ' + e[0] + '.', ans: e[1] / 52, tol: 0.01, dp: 4,
              steps: 'Total outcomes: 52. Favourable: ' + e[1] + ' (' + e[2] + '). ' + pstep(e[1], 52) + '.' };
          } },
          { name: 'Bag of balls', gen: function (R) {
            var r = R.int(2, 9), g = R.int(2, 9), b = R.int(2, 9), n = r + g + b, t = R.int(0, 3), name, k, why;
            if (t === 0) { name = 'red'; k = r; why = r + ' red balls'; }
            else if (t === 1) { name = 'not green'; k = n - g; why = n + ' − ' + g + ' = ' + (n - g) + ' balls that are not green'; }
            else if (t === 2) { name = 'red or blue'; k = r + b; why = r + ' + ' + b + ' = ' + (r + b) + ' red or blue balls'; }
            else { name = 'blue'; k = b; why = b + ' blue balls'; }
            return { q: 'A bag contains ' + r + ' red, ' + g + ' green and ' + b + ' blue balls. One ball is taken out at random. Find the probability that it is <b>' + name + '</b>.', ans: k / n, tol: 0.01, dp: 4,
              steps: 'Total balls: $' + r + ' + ' + g + ' + ' + b + ' = ' + n + '$. Favourable: ' + why + '. ' + pstep(k, n) + '.' };
          } },
          { name: 'Numbered tickets', gen: function (R) {
            var N = R.pick([20, 25, 30, 40, 50, 60, 100]), t = R.int(0, 3), name, list, k;
            if (t === 0) { k = R.pick([3, 4, 6, 7, 9]); name = 'a multiple of ' + k; list = upto(N, function (i) { return i % k === 0; }); }
            else if (t === 1) { name = 'a prime number'; list = upto(N, isPrime); }
            else if (t === 2) { name = 'a perfect square'; list = upto(N, function (i) { return Math.round(Math.sqrt(i)) * Math.round(Math.sqrt(i)) === i; }); }
            else { name = 'a two-digit number'; list = upto(N, function (i) { return i >= 10 && i <= 99; }); }
            var shown = list.length <= 26 ? list.join(', ') : list.slice(0, 3).join(', ') + ', …, ' + list[list.length - 1];
            return { q: 'Tickets numbered 1 to ' + N + ' are put in a box and mixed. One ticket is drawn at random. Find the probability that its number is ' + name + '.', ans: list.length / N, tol: 0.01, dp: 4,
              steps: 'Total: ' + N + ' tickets. Favourable: ' + shown + ', that is ' + list.length + ' numbers. ' + pstep(list.length, N) + '.' };
          } },
          { name: 'Complement', gen: function (R) {
            var pc = R.pick([5, 12, 18, 25, 32, 45, 64, 75, 85, 92]), p = pc / 100, q = (100 - pc) / 100, what = R.pick([['it rains tomorrow', 'it does not rain tomorrow'], ['Meera wins the match', 'Meera does not win the match'], ['a bulb picked from a lot is defective', 'the bulb is not defective'], ['the bus is late', 'the bus is not late']]);
            return { q: 'The probability that ' + what[0] + ' is ' + p + '. What is the probability that ' + what[1] + '?', ans: q, tol: 0.001, dp: 2,
              steps: 'The two events are complementary, so their probabilities add up to 1: $P = 1 - ' + p + ' = ' + q + '$.' };
          } },
          { name: 'How many balls?', gen: function (R) {
            if (R.int(0, 1) === 0) {
              var r = R.int(3, 12), k = R.int(2, 4), x = k * r;
              return { q: 'A bag contains ' + r + ' red balls and some blue balls. The probability of drawing a blue ball is ' + k + ' times the probability of drawing a red ball. How many blue balls are there?', ans: x, unit: 'balls', tol: 0,
                steps: 'Let there be x blue balls, so the total is $' + r + ' + x$. Then $\\dfrac{x}{' + r + ' + x} = ' + k + ' \\times \\dfrac{' + r + '}{' + r + ' + x}$, so $x = ' + k + ' \\times ' + r + ' = ' + x + '$. <b>Check:</b> $P(\\text{blue}) = ' + fr(x, r + x) + '$, $P(\\text{red}) = ' + fr(r, r + x) + '$.' };
            }
            var f = R.pick([[1, 3], [2, 3], [1, 4], [3, 4], [2, 5], [3, 5], [1, 6], [5, 6]]), T = f[1] * R.int(3, 8), gN = T * f[0] / f[1], bN = T - gN;
            return { q: 'A jar contains ' + T + ' marbles, some green and the rest blue. The probability of picking a green marble is $' + fr(f[0], f[1]) + '$. How many blue marbles are in the jar?', ans: bN, unit: 'marbles', tol: 0,
              steps: 'Green marbles $= ' + fr(f[0], f[1]) + ' \\times ' + T + ' = ' + gN + '$. Blue marbles $= ' + T + ' - ' + gN + ' = ' + bN + '$. (Or $P(\\text{blue}) = 1 - ' + fr(f[0], f[1]) + ' = ' + fr(f[1] - f[0], f[1]) + '$, and $' + fr(f[1] - f[0], f[1]) + ' \\times ' + T + ' = ' + bN + '$.)' };
          } }
        ]
      },
      {
        id: 'sure', icon: '🧺', title: 'Impossible, sure or in between?', type: 'sort',
        desc: 'Sort each event by its probability: exactly 0, exactly 1, or somewhere between.',
        cats: ['Impossible (P = 0)', 'Sure (P = 1)', 'Between 0 and 1'],
        items: [
          ['Getting 7 on a single throw of a die', 0, 'A die shows only 1 to 6, so no outcome is favourable.'],
          ['Getting a number less than 7 on a die', 1, 'All 6 outcomes are favourable: $\\frac{6}{6} = 1$.'],
          ['Getting a head when a coin is tossed', 2, '$\\frac{1}{2}$.'],
          ['Drawing a red ball from a bag that has only red balls', 1, 'Every ball is red.'],
          ['Drawing a green ball from a bag of red and blue balls', 0, 'There is no green ball to draw.'],
          ['A sum of 13 when two dice are thrown', 0, 'The largest possible sum is 12.'],
          ['A sum of 12 or less when two dice are thrown', 1, 'Every one of the 36 sums is at most 12.'],
          ['Drawing a king from a pack of 52 cards', 2, '$\\frac{4}{52} = \\frac{1}{13}$.'],
          ['A doublet when two dice are thrown', 2, '$\\frac{6}{36} = \\frac{1}{6}$.'],
          ['Getting a prime number on a die', 2, '2, 3 and 5: $\\frac{3}{6} = \\frac{1}{2}$.'],
          ['Drawing a card that is either red or black', 1, 'Every card in the pack is red or black.'],
          ['Drawing a queen after all four queens have been removed from the pack', 0, 'No queen is left among the 48 cards.']
        ]
      },
      {
        id: 'rank', icon: '📶', title: 'From least likely to most likely', type: 'order',
        desc: 'One card is drawn from a well-shuffled pack of 52. Put these events in order, starting with the least likely.',
        items: ['The card is the king of hearts', 'The card is an ace', 'The card is a face card', 'The card is a spade', 'The card is red', 'The card is not a king'],
        done: 'Right: $\\frac{1}{52} \\lt \\frac{4}{52} \\lt \\frac{12}{52} \\lt \\frac{13}{52} \\lt \\frac{26}{52} \\lt \\frac{48}{52}$. With the same total, more favourable cards means a larger probability.'
      }
    ],
    quiz: [
      { t: 'MCQ', q: 'Which of these cannot be the probability of an event?', o: ['$\\frac{2}{3}$', '$-1.5$', '$15\\%$', '$0.7$'], a: 1, why: 'A probability lies between 0 and 1. $-1.5$ is negative.', topic: 'basics' },
      { t: 'MCQ', q: 'If $P(E) = 0.05$, then the probability of “not E” is', o: ['0.05', '0.5', '0.95', '1.05'], a: 2, why: '$P(\\bar{E}) = 1 - 0.05 = 0.95$.', topic: 'basics' },
      { t: 'MCQ', q: 'The probability of an event that is certain to happen is', o: ['1', '0', '$\\frac{1}{2}$', 'more than 1'], a: 0, why: 'All outcomes are favourable, so $P = \\frac{n}{n} = 1$.', topic: 'basics' },
      { t: 'MCQ', q: 'A die is thrown once. The probability of getting a number greater than 4 is', o: ['$\\frac{1}{2}$', '$\\frac{2}{3}$', '$\\frac{1}{6}$', '$\\frac{1}{3}$'], a: 3, why: 'Favourable: 5 and 6. $P = \\frac{2}{6} = \\frac{1}{3}$.', topic: 'dice' },
      { t: 'MCQ', q: 'Two coins are tossed together. The probability of getting at most one head is', o: ['$\\frac{1}{4}$', '$\\frac{1}{2}$', '$\\frac{3}{4}$', '1'], a: 2, why: 'At most one head: HT, TH, TT, so 3 of 4 outcomes.', topic: 'coins' },
      { t: 'MCQ', q: 'Two dice are thrown together. The probability that the sum of the numbers is 8 is', o: ['$\\frac{5}{36}$', '$\\frac{1}{6}$', '$\\frac{1}{9}$', '$\\frac{7}{36}$'], a: 0, why: '$(2, 6), (3, 5), (4, 4), (5, 3), (6, 2)$: 5 of 36.', topic: 'dice' },
      { t: 'MCQ', q: 'A card is drawn at random from a pack of 52 cards. The probability that it is a red face card is', o: ['$\\frac{3}{13}$', '$\\frac{1}{26}$', '$\\frac{3}{26}$', '$\\frac{3}{52}$'], a: 2, why: 'Red face cards: J, Q, K of hearts and of diamonds, 6 cards. $\\frac{6}{52} = \\frac{3}{26}$.', topic: 'cards' },
      { t: 'MCQ', q: 'A card is drawn at random from a pack of 52 cards. The probability that it is not an ace is', o: ['$\\frac{1}{13}$', '$\\frac{4}{13}$', '$\\frac{11}{13}$', '$\\frac{12}{13}$'], a: 3, why: '$1 - \\frac{4}{52} = \\frac{48}{52} = \\frac{12}{13}$.', topic: 'cards' },
      { t: 'MCQ', q: 'A bag has 3 red and 5 black balls. A ball is drawn at random. The probability that it is not red is', o: ['$\\frac{5}{8}$', '$\\frac{3}{8}$', '$\\frac{3}{5}$', '$\\frac{1}{2}$'], a: 0, why: '5 of the 8 balls are not red: $\\frac{5}{8}$ (or $1 - \\frac{3}{8}$).', topic: 'basics' },
      { t: 'MCQ', q: 'A letter is chosen at random from the word ASSASSINATION. The probability that it is a vowel is', o: ['$\\frac{7}{13}$', '$\\frac{6}{13}$', '$\\frac{5}{13}$', '$\\frac{1}{2}$'], a: 1, why: '13 letters; vowels A, A, I, A, I, O: 6 of them. $P = \\frac{6}{13}$.', topic: 'mixed' },
      { t: 'MCQ', q: 'A box has discs numbered 1 to 90. The probability that a disc drawn at random bears a perfect square is', o: ['$\\frac{1}{9}$', '$\\frac{9}{10}$', '$\\frac{1}{90}$', '$\\frac{1}{10}$'], a: 3, why: 'Squares: 1, 4, 9, 16, 25, 36, 49, 64, 81, that is 9. $\\frac{9}{90} = \\frac{1}{10}$.', topic: 'mixed' },
      { t: 'MCQ', q: 'Two dice are thrown together. The probability that the product of the numbers is a perfect square is', o: ['$\\frac{1}{6}$', '$\\frac{2}{9}$', '$\\frac{1}{4}$', '$\\frac{7}{36}$'], a: 1, why: '$(1, 1), (2, 2), (3, 3), (4, 4), (5, 5), (6, 6), (1, 4), (4, 1)$: 8 outcomes. $\\frac{8}{36} = \\frac{2}{9}$.', topic: 'dice', lv: 'S' },
      { t: 'MCQ', q: 'The probability that a leap year chosen at random has 53 Sundays is', o: ['$\\frac{1}{7}$', '$\\frac{52}{366}$', '$\\frac{2}{7}$', '$\\frac{53}{366}$'], a: 2, why: '366 days are 52 weeks and 2 extra days. The 2 extra days are one of 7 equally likely pairs (Sun-Mon, Mon-Tue, …, Sat-Sun); 2 of them contain a Sunday.', topic: 'mixed', lv: 'S' },
      { t: 'MCQ', q: 'Three coins are tossed together. The probability of getting at least two heads is', o: ['$\\frac{1}{2}$', '$\\frac{3}{8}$', '$\\frac{1}{8}$', '$\\frac{3}{4}$'], a: 0, why: 'HHH, HHT, HTH, THH: 4 of 8 outcomes, so $\\frac{1}{2}$.', topic: 'coins', lv: 'S' },
      { t: 'MCQ', q: 'A bag contains 5 red balls and some blue balls. If the probability of drawing a blue ball is double that of a red ball, the number of blue balls is', o: ['5', '15', '10', '20'], a: 2, why: '$\\frac{x}{5 + x} = 2 \\times \\frac{5}{5 + x}$ gives $x = 10$.', topic: 'mixed' },
      { t: 'MCQ', q: 'The sum of the probabilities of all the elementary events of an experiment is', o: ['0', '1', '$\\frac{1}{2}$', 'it depends on the experiment'], a: 1, why: 'The elementary events cover every outcome exactly once, so their probabilities add up to 1.', topic: 'basics' },
      { t: 'MCQ', q: 'A box contains 12 balls, x of them black. If 6 more black balls are added, the probability of drawing a black ball doubles. Then x is', o: ['4', '6', '2', '3'], a: 3, why: '$\\frac{x + 6}{18} = 2 \\times \\frac{x}{12}$ gives $6x + 36 = 18x$, so $x = 3$.', topic: 'mixed', lv: 'S' },
      { t: 'MCQ', q: 'Two dice are thrown. The probability that the sum of the numbers is 13 is', o: ['$\\frac{1}{36}$', '$\\frac{1}{13}$', '0', '1'], a: 2, why: 'The largest sum is $6 + 6 = 12$, so the event is impossible.', topic: 'dice' },
      { t: 'AR', as: 'The probability of getting a number greater than 6 on a single throw of a die is 0.', re: 'The probability of an impossible event is 0.', a: 0, why: 'No face shows more than 6, so the event is impossible, and R gives exactly why its probability is 0.', topic: 'basics' },
      { t: 'AR', as: 'The probability of drawing a spade from a well-shuffled pack of 52 cards is $\\frac{1}{4}$.', re: 'A pack of 52 cards has 12 face cards.', a: 1, why: 'Both are true ($\\frac{13}{52} = \\frac{1}{4}$, and 12 face cards), but the number of face cards has nothing to do with the number of spades.', topic: 'cards' },
      { t: 'AR', as: 'If $P(E) = 0.3$, then $P(\\text{not } E) = 0.7$.', re: 'The probability of an event can be negative.', a: 2, why: 'A is true by the complement rule. R is false: $0 \\le P(E) \\le 1$.', topic: 'basics' },
      { t: 'AR', as: 'When two dice are thrown, the probability of getting a sum of 7 is $\\frac{1}{12}$.', re: 'Six of the 36 equally likely outcomes give a sum of 7.', a: 3, why: 'R is true: $(1, 6), (2, 5), (3, 4), (4, 3), (5, 2), (6, 1)$. So A is false; the probability is $\\frac{6}{36} = \\frac{1}{6}$.', topic: 'dice' },
      { t: 'CASE', passage: 'At the school Diwali fair, Priya runs a game stall. A box holds <b>30 tokens numbered 1 to 30</b>. A player draws one token at random. If the number is a <b>multiple of 5</b>, the player wins a prize worth ₹ 50; if it is a <b>perfect square</b>, the player wins a box of sweets.', q: 'What is the probability that a player wins the ₹ 50 prize?', o: ['$\\frac{1}{6}$', '$\\frac{1}{5}$', '$\\frac{1}{3}$', '$\\frac{1}{30}$'], a: 1, why: 'Multiples of 5: 5, 10, 15, 20, 25, 30, that is 6 of 30. $P = \\frac{6}{30} = \\frac{1}{5}$.', topic: 'mixed' },
      { t: 'CASE', passage: 'At the school Diwali fair, Priya runs a game stall. A box holds <b>30 tokens numbered 1 to 30</b>. A player draws one token at random. If the number is a <b>multiple of 5</b>, the player wins a prize worth ₹ 50; if it is a <b>perfect square</b>, the player wins a box of sweets.', q: 'What is the probability that a player wins a box of sweets?', o: ['$\\frac{1}{5}$', '$\\frac{2}{15}$', '$\\frac{1}{3}$', '$\\frac{1}{6}$'], a: 3, why: 'Perfect squares: 1, 4, 9, 16, 25, that is 5 of 30. $P = \\frac{5}{30} = \\frac{1}{6}$.', topic: 'mixed' },
      { t: 'CASE', passage: 'At the school Diwali fair, Priya runs a game stall. A box holds <b>30 tokens numbered 1 to 30</b>. A player draws one token at random. If the number is a <b>multiple of 5</b>, the player wins a prize worth ₹ 50; if it is a <b>perfect square</b>, the player wins a box of sweets.', q: 'What is the probability that a player wins nothing at all?', o: ['$\\frac{2}{3}$', '$\\frac{19}{30}$', '$\\frac{11}{15}$', '$\\frac{1}{3}$'], a: 0, why: 'Winning tokens: 5, 10, 15, 20, 25, 30 and 1, 4, 9, 16 (25 is counted once), that is 10. So 20 tokens win nothing: $\\frac{20}{30} = \\frac{2}{3}$.', topic: 'mixed', lv: 'S' }
    ],
    cards: [
      ['Formula for theoretical probability?', '$P(E) = \\frac{\\text{number of favourable outcomes}}{\\text{total number of outcomes}}$, for equally likely outcomes.'],
      ['Range of a probability?', '$0 \\le P(E) \\le 1$.'],
      ['$P(\\text{not } E) = ?$', '$1 - P(E)$.'],
      ['Probability of a sure event? An impossible event?', '1 and 0.'],
      ['Outcomes when two coins are tossed?', 'HH, HT, TH, TT: 4.'],
      ['Outcomes when three coins are tossed?', '8.'],
      ['Outcomes when two dice are thrown?', '36.'],
      ['How many ways to get a sum of 7 with two dice?', '6: (1, 6), (2, 5), (3, 4), (4, 3), (5, 2), (6, 1).'],
      ['Doublets with two dice?', '6 outcomes, probability $\\frac{1}{6}$.'],
      ['Face cards in a pack?', '12 (J, Q, K in four suits). Aces are not face cards.'],
      ['Red cards in a pack?', '26: hearts and diamonds.'],
      ['P(a black king)?', '$\\frac{2}{52} = \\frac{1}{26}$.'],
      ['Sum of the probabilities of all elementary events?', '1.'],
      ['Primes on a die?', '2, 3, 5: probability $\\frac{1}{2}$.'],
      ['Number of balls unknown: what do you do?', 'Call it x, write the probability in terms of x and solve the equation.']
    ],
    exam: {
      intro: 'Unit VII, Statistics and Probability, carries 11 marks, shared between this chapter and Statistics. Probability usually supplies one or two one-mark questions (an MCQ or an assertion-reason on the range or the complement rule) and a two- or three-mark counting question on dice, cards, coins or a bag; it also suits case-based questions with two or three short parts on one situation.',
      steps: ['Write the total number of equally likely outcomes first, in words: “Total outcomes = 36”.', 'List or describe the favourable outcomes, then write their number.', 'Write $P(E) = \\frac{\\text{favourable}}{\\text{total}}$ and simplify the fraction.', 'Use $1 - P(E)$ for “not”, “at least one” and similar wordings.', 'Check that the answer lies between 0 and 1.'],
      present: ['For two dice, list the pairs; for coins, list the outcomes. The list earns marks even if you slip at the end.', 'Give answers in lowest terms: $\\frac{6}{36} = \\frac{1}{6}$.', 'In multi-part questions, write each part with its own count, not just the final fractions.'],
      traps: ['Taking 11 sums as equally likely for two dice.', 'Counting aces as face cards.', 'Missing HT or TH for two coins.', 'Using the old total after cards or balls are removed.'],
      plan: [['Day 1', 'The formula, sure and impossible events, the complement rule. Do the sorting lab and the complement drill.'], ['Day 2', 'Coins and dice. Draw the 36-cell table from memory, then do 10 two-dice questions in the drill and try the simulator.'], ['Day 3', 'Cards. Learn the pack, do the card drill and the order lab until you get every count right.'], ['Day 4', 'Bags, tickets, letters and unknown numbers. Do the practice questions and memory cards, and look at how CBSE asked the chapter in the Exam weight tab.']]
    }
  };
})();
