/* Maths Studio (Class 11), Chapter 5 Linear Inequalities: Thinking lab (drawn by static/js/studio_think.js; shape in tools/studio_think/check.js). */
window.TK = {
  "studio": "maths11",
  "id": "ch5",
  "model": {
    "name": "Allowed set, solve, flip, draw, intersect",
    "idea": "Solve an inequality like an equation, with one rule that changes everything: multiplying or dividing by a negative number turns the sign round. Then draw the answer on a number line and keep only the part that every condition, and the allowed values of $x$, agree on.",
    "steps": [
      {
        "k": "Know what $x$ may be",
        "ask": "Is $x$ any real number, an integer, a natural number, or a mark between 0 and 100?",
        "tip": "Write the allowed set first. When nothing is said, $x$ is a real number."
      },
      {
        "k": "Clear and collect",
        "ask": "Can I clear fractions with a positive LCM and bring all the $x$ terms to one side?",
        "tip": "Collect $x$ on the side where its coefficient comes out positive, and you never need to divide by a negative."
      },
      {
        "k": "Watch the sign",
        "ask": "Am I multiplying or dividing both sides by a negative number?",
        "tip": "If yes, reverse the sign. Adding or subtracting any number never reverses it."
      },
      {
        "k": "Draw it",
        "ask": "Open or filled circle at the end point? A ray or a segment?",
        "tip": "Open circle for $\\lt$ or $\\gt$, filled for $\\le$ or $\\ge$. For integers, mark separate dots."
      },
      {
        "k": "Intersect",
        "ask": "Is there more than one condition: a system, a double inequality, or limits on $x$?",
        "tip": "\"And\" means the common part. Draw each condition on its own row and shade where all rows agree."
      },
      {
        "k": "Check it",
        "ask": "Does a test value from my answer satisfy the original, and does the end point give equality?",
        "tip": "Try one value inside the answer and one outside. The inside one must work and the outside one must fail."
      }
    ],
    "cues": [
      [
        "the coefficient of $x$ is negative",
        "dividing by it reverses the sign, or move the $x$ terms to the other side"
      ],
      [
        "$x$ is a natural number or an integer",
        "solve over the reals first, then list only the allowed values as dots"
      ],
      [
        "solve the system and show it on the number line",
        "solve each one, draw them on separate rows, take the common part"
      ],
      [
        "a double inequality such as $p \\lt ax + b \\le q$",
        "do each step to all three parts; a negative divisor reverses both signs"
      ],
      [
        "at least, at most, not more than",
        "at least means $\\ge$, at most and not more than mean $\\le$"
      ],
      [
        "$x$ in a denominator (JEE)",
        "never cross-multiply: bring everything to one side and study the sign of each factor"
      ]
    ],
    "fig": "<svg viewBox=\"0 0 300 150\"><rect x=\"4\" y=\"8\" width=\"92\" height=\"40\" rx=\"8\" class=\"fn\"/><rect x=\"4\" y=\"8\" width=\"92\" height=\"40\" rx=\"8\" class=\"k1\"/><text x=\"50\" y=\"25\" text-anchor=\"middle\" class=\"tn\">x may be?</text><text x=\"50\" y=\"41\" text-anchor=\"middle\" class=\"ts\">real, integer…</text><line x1=\"98\" y1=\"28\" x2=\"108\" y2=\"28\" class=\"k1\" marker-end=\"url(#ar)\"/><rect x=\"110\" y=\"8\" width=\"84\" height=\"40\" rx=\"8\" class=\"fn\"/><rect x=\"110\" y=\"8\" width=\"84\" height=\"40\" rx=\"8\" class=\"k1\"/><text x=\"152\" y=\"25\" text-anchor=\"middle\" class=\"tn\">collect</text><text x=\"152\" y=\"41\" text-anchor=\"middle\" class=\"ts\">clear fractions</text><line x1=\"196\" y1=\"28\" x2=\"206\" y2=\"28\" class=\"k1\" marker-end=\"url(#ar)\"/><rect x=\"208\" y=\"8\" width=\"88\" height=\"40\" rx=\"8\" class=\"fo\"/><rect x=\"208\" y=\"8\" width=\"88\" height=\"40\" rx=\"8\" class=\"a\"/><text x=\"252\" y=\"25\" text-anchor=\"middle\" class=\"to\">÷ negative?</text><text x=\"252\" y=\"41\" text-anchor=\"middle\" class=\"ts\">flip the sign</text><line x1=\"252\" y1=\"50\" x2=\"252\" y2=\"66\" class=\"a\" marker-end=\"url(#ao)\"/><rect x=\"196\" y=\"68\" width=\"100\" height=\"40\" rx=\"8\" class=\"fn\"/><rect x=\"196\" y=\"68\" width=\"100\" height=\"40\" rx=\"8\" class=\"k1\"/><text x=\"246\" y=\"85\" text-anchor=\"middle\" class=\"tn\">draw</text><text x=\"246\" y=\"101\" text-anchor=\"middle\" class=\"ts\">open or filled</text><line x1=\"194\" y1=\"88\" x2=\"184\" y2=\"88\" class=\"k1\" marker-end=\"url(#ar)\"/><rect x=\"82\" y=\"68\" width=\"100\" height=\"40\" rx=\"8\" class=\"fn\"/><rect x=\"82\" y=\"68\" width=\"100\" height=\"40\" rx=\"8\" class=\"k1\"/><text x=\"132\" y=\"85\" text-anchor=\"middle\" class=\"tn\">intersect</text><text x=\"132\" y=\"101\" text-anchor=\"middle\" class=\"ts\">common part</text><line x1=\"80\" y1=\"88\" x2=\"70\" y2=\"88\" class=\"k1\" marker-end=\"url(#ar)\"/><rect x=\"4\" y=\"68\" width=\"64\" height=\"40\" rx=\"8\" class=\"fg\"/><rect x=\"4\" y=\"68\" width=\"64\" height=\"40\" rx=\"8\" class=\"g\"/><text x=\"36\" y=\"85\" text-anchor=\"middle\" class=\"tg\">check</text><text x=\"36\" y=\"101\" text-anchor=\"middle\" class=\"ts\">test value</text><text x=\"150\" y=\"136\" text-anchor=\"middle\" class=\"ts\">solve like an equation, but watch the sign</text></svg>",
    "cap": "The thinking path for every inequality"
  },
  "critical": [
    {
      "type": "why",
      "q": "Why does multiplying both sides of an inequality by a negative number reverse the sign?",
      "hint": "Start with $2 \\lt 5$ and multiply both sides by $-1$. Where do the two numbers land on the number line, and which one is now on the right?",
      "answer": "Multiplying by $-1$ reflects every point of the number line in 0. The point 2 goes to $-2$ and the point 5 goes to $-5$, so the one that was on the right is now on the left: $-2 \\gt -5$. Multiplying by any other negative number is a reflection followed by a stretch, and a stretch by a positive number does not change the order. So the order turns round and the sign must be reversed.",
      "fig": "<svg viewBox=\"0 0 290 130\"><line x1=\"10\" y1=\"70\" x2=\"280\" y2=\"70\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"12\" y1=\"70\" x2=\"8\" y2=\"70\" class=\"k1\"/><line x1=\"18\" y1=\"65\" x2=\"18\" y2=\"75\" class=\"k1\"/><text x=\"18\" y=\"89\" text-anchor=\"middle\" class=\"ts\">−6</text><line x1=\"38.5\" y1=\"65\" x2=\"38.5\" y2=\"75\" class=\"k1\"/><text x=\"38.5\" y=\"89\" text-anchor=\"middle\" class=\"ts\">−5</text><line x1=\"59\" y1=\"65\" x2=\"59\" y2=\"75\" class=\"k1\"/><text x=\"59\" y=\"89\" text-anchor=\"middle\" class=\"ts\">−4</text><line x1=\"79.5\" y1=\"65\" x2=\"79.5\" y2=\"75\" class=\"k1\"/><text x=\"79.5\" y=\"89\" text-anchor=\"middle\" class=\"ts\">−3</text><line x1=\"100\" y1=\"65\" x2=\"100\" y2=\"75\" class=\"k1\"/><text x=\"100\" y=\"89\" text-anchor=\"middle\" class=\"ts\">−2</text><line x1=\"120.5\" y1=\"65\" x2=\"120.5\" y2=\"75\" class=\"k1\"/><text x=\"120.5\" y=\"89\" text-anchor=\"middle\" class=\"ts\">−1</text><line x1=\"141\" y1=\"65\" x2=\"141\" y2=\"75\" class=\"k1\"/><text x=\"141\" y=\"89\" text-anchor=\"middle\" class=\"ts\">0</text><line x1=\"161.5\" y1=\"65\" x2=\"161.5\" y2=\"75\" class=\"k1\"/><text x=\"161.5\" y=\"89\" text-anchor=\"middle\" class=\"ts\">1</text><line x1=\"182\" y1=\"65\" x2=\"182\" y2=\"75\" class=\"k1\"/><text x=\"182\" y=\"89\" text-anchor=\"middle\" class=\"ts\">2</text><line x1=\"202.5\" y1=\"65\" x2=\"202.5\" y2=\"75\" class=\"k1\"/><text x=\"202.5\" y=\"89\" text-anchor=\"middle\" class=\"ts\">3</text><line x1=\"223\" y1=\"65\" x2=\"223\" y2=\"75\" class=\"k1\"/><text x=\"223\" y=\"89\" text-anchor=\"middle\" class=\"ts\">4</text><line x1=\"243.5\" y1=\"65\" x2=\"243.5\" y2=\"75\" class=\"k1\"/><text x=\"243.5\" y=\"89\" text-anchor=\"middle\" class=\"ts\">5</text><line x1=\"264\" y1=\"65\" x2=\"264\" y2=\"75\" class=\"k1\"/><text x=\"264\" y=\"89\" text-anchor=\"middle\" class=\"ts\">6</text><line x1=\"141\" y1=\"30\" x2=\"141\" y2=\"62\" class=\"m d\"/><circle cx=\"182\" cy=\"70\" r=\"5\" class=\"dot\"/><circle cx=\"243.5\" cy=\"70\" r=\"5\" class=\"dot\"/><text x=\"212.8\" y=\"50\" text-anchor=\"middle\" class=\"tn\">2 &lt; 5</text><text x=\"69.3\" y=\"50\" text-anchor=\"middle\" class=\"to\">× (−1) ?</text><text x=\"141\" y=\"122\" text-anchor=\"middle\" class=\"ts\">mirror at 0</text></svg>",
      "cap": "Multiply both by −1: where do they land?"
    },
    {
      "type": "flaw",
      "q": "(JEE) A student solves $\\dfrac{1}{x} \\lt 2$ by cross-multiplying: $1 \\lt 2x$, so $x \\gt \\dfrac{1}{2}$. Find the flaw.",
      "hint": "Test $x = -1$ in the original inequality. Is it a solution? Is it in the student's answer? What did the student assume about $x$?",
      "answer": "Cross-multiplying means multiplying both sides by $x$, and that keeps the sign only if $x$ is positive. For negative $x$ the sign should reverse. In fact $x = -1$ gives $-1 \\lt 2$, which is true, so every negative $x$ is a solution, but the student lost them. The correct answer is $x \\lt 0$ or $x \\gt \\dfrac{1}{2}$. Never multiply by an expression whose sign you do not know.",
      "fig": "<svg viewBox=\"0 0 290 120\"><line x1=\"10\" y1=\"70\" x2=\"280\" y2=\"70\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"12\" y1=\"70\" x2=\"8\" y2=\"70\" class=\"k1\"/><line x1=\"18\" y1=\"65\" x2=\"18\" y2=\"75\" class=\"k1\"/><text x=\"18\" y=\"89\" text-anchor=\"middle\" class=\"ts\">−3</text><line x1=\"59\" y1=\"65\" x2=\"59\" y2=\"75\" class=\"k1\"/><text x=\"59\" y=\"89\" text-anchor=\"middle\" class=\"ts\">−2</text><line x1=\"100\" y1=\"65\" x2=\"100\" y2=\"75\" class=\"k1\"/><text x=\"100\" y=\"89\" text-anchor=\"middle\" class=\"ts\">−1</text><line x1=\"141\" y1=\"65\" x2=\"141\" y2=\"75\" class=\"k1\"/><text x=\"141\" y=\"89\" text-anchor=\"middle\" class=\"ts\">0</text><line x1=\"161.5\" y1=\"65\" x2=\"161.5\" y2=\"75\" class=\"k1\"/><text x=\"161.5\" y=\"89\" text-anchor=\"middle\" class=\"ts\">½</text><line x1=\"182\" y1=\"65\" x2=\"182\" y2=\"75\" class=\"k1\"/><text x=\"182\" y=\"89\" text-anchor=\"middle\" class=\"ts\">1</text><line x1=\"223\" y1=\"65\" x2=\"223\" y2=\"75\" class=\"k1\"/><text x=\"223\" y=\"89\" text-anchor=\"middle\" class=\"ts\">2</text><line x1=\"264\" y1=\"65\" x2=\"264\" y2=\"75\" class=\"k1\"/><text x=\"264\" y=\"89\" text-anchor=\"middle\" class=\"ts\">3</text><line x1=\"161.5\" y1=\"70\" x2=\"268\" y2=\"70\" class=\"a w4\"/><circle cx=\"161.5\" cy=\"70\" r=\"5\" class=\"fw\"/><circle cx=\"161.5\" cy=\"70\" r=\"5\" class=\"a\"/><text x=\"214.8\" y=\"52\" text-anchor=\"middle\" class=\"tn\">student: x &gt; ½</text><circle cx=\"100\" cy=\"70\" r=\"5\" class=\"dot\"/><text x=\"100\" y=\"52\" text-anchor=\"middle\" class=\"to\">x = −1 ?</text></svg>",
      "cap": "Try a negative value of x"
    },
    {
      "type": "predict",
      "q": "Before solving, predict how many solutions $2(x + 3) \\gt 2x - 1$ has. Then solve it.",
      "hint": "Open the bracket. What happens to the $x$ terms when you collect them?",
      "answer": "Opening the bracket gives $2x + 6 \\gt 2x - 1$. Both sides have the same $2x$, so subtracting $2x$ leaves $6 \\gt -1$, a statement with no $x$ in it. It is always true, so every real number is a solution: $(-\\infty, \\infty)$. If the leftover statement had been false, such as $-4 \\lt -6$, there would be no solution at all."
    },
    {
      "type": "compare",
      "q": "Compare the solutions of $24x \\lt 100$ when $x$ is (a) a natural number, (b) an integer, (c) a real number.",
      "hint": "Solve as usual first: $x \\lt$ something. Then ask which numbers of each kind are below that value.",
      "answer": "Dividing by 24 (positive) gives $x \\lt \\dfrac{25}{6}$, about $4.17$. (a) Natural numbers: $\\{1, 2, 3, 4\\}$. (b) Integers: $\\{\\dots, -2, -1, 0, 1, 2, 3, 4\\}$, which goes on to the left without end. (c) Real numbers: the whole ray $\\left(-\\infty, \\dfrac{25}{6}\\right)$. The algebra is the same; only the allowed set changes, and so does the picture: dots for (a) and (b), a shaded ray for (c).",
      "fig": "<svg viewBox=\"0 0 290 120\"><line x1=\"10\" y1=\"64\" x2=\"280\" y2=\"64\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"12\" y1=\"64\" x2=\"8\" y2=\"64\" class=\"k1\"/><line x1=\"18\" y1=\"59\" x2=\"18\" y2=\"69\" class=\"k1\"/><text x=\"18\" y=\"83\" text-anchor=\"middle\" class=\"ts\">−3</text><line x1=\"45.3\" y1=\"59\" x2=\"45.3\" y2=\"69\" class=\"k1\"/><text x=\"45.3\" y=\"83\" text-anchor=\"middle\" class=\"ts\">−2</text><line x1=\"72.7\" y1=\"59\" x2=\"72.7\" y2=\"69\" class=\"k1\"/><text x=\"72.7\" y=\"83\" text-anchor=\"middle\" class=\"ts\">−1</text><line x1=\"100\" y1=\"59\" x2=\"100\" y2=\"69\" class=\"k1\"/><text x=\"100\" y=\"83\" text-anchor=\"middle\" class=\"ts\">0</text><line x1=\"127.3\" y1=\"59\" x2=\"127.3\" y2=\"69\" class=\"k1\"/><text x=\"127.3\" y=\"83\" text-anchor=\"middle\" class=\"ts\">1</text><line x1=\"154.7\" y1=\"59\" x2=\"154.7\" y2=\"69\" class=\"k1\"/><text x=\"154.7\" y=\"83\" text-anchor=\"middle\" class=\"ts\">2</text><line x1=\"182\" y1=\"59\" x2=\"182\" y2=\"69\" class=\"k1\"/><text x=\"182\" y=\"83\" text-anchor=\"middle\" class=\"ts\">3</text><line x1=\"209.3\" y1=\"59\" x2=\"209.3\" y2=\"69\" class=\"k1\"/><text x=\"209.3\" y=\"83\" text-anchor=\"middle\" class=\"ts\">4</text><line x1=\"236.7\" y1=\"59\" x2=\"236.7\" y2=\"69\" class=\"k1\"/><text x=\"236.7\" y=\"83\" text-anchor=\"middle\" class=\"ts\">5</text><line x1=\"264\" y1=\"59\" x2=\"264\" y2=\"69\" class=\"k1\"/><text x=\"264\" y=\"83\" text-anchor=\"middle\" class=\"ts\">6</text><line x1=\"213.9\" y1=\"40\" x2=\"213.9\" y2=\"70\" class=\"a d\"/><text x=\"213.9\" y=\"32\" text-anchor=\"middle\" class=\"to\">25/6 ≈ 4.17</text><text x=\"145\" y=\"110\" text-anchor=\"middle\" class=\"ts\">which numbers are less than 25/6?</text></svg>",
      "cap": "The same end point, 25/6, for three kinds of x"
    },
    {
      "type": "whatif",
      "q": "The system $x \\gt a$ and $x \\lt 5$ has the solution $(a, 5)$ when $a$ is small. What happens to the solution set as $a$ increases from 0 to 6?",
      "hint": "Draw the two rays on one number line. Which way does each ray point, and what happens to their overlap as the end point $a$ moves right?",
      "answer": "The ray $x \\gt a$ points right and the ray $x \\lt 5$ points left, so they overlap in the interval $(a, 5)$. As $a$ grows the interval shrinks. When $a$ reaches 5 the two rays no longer overlap: no number is both greater than 5 and less than 5. So for $a \\ge 5$ the system has no solution, $\\phi$, even though each inequality alone has infinitely many solutions.",
      "fig": "<svg viewBox=\"0 0 290 130\"><line x1=\"10\" y1=\"95\" x2=\"280\" y2=\"95\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"12\" y1=\"95\" x2=\"8\" y2=\"95\" class=\"k1\"/><line x1=\"18\" y1=\"90\" x2=\"18\" y2=\"100\" class=\"k1\"/><text x=\"18\" y=\"114\" text-anchor=\"middle\" class=\"ts\">−1</text><line x1=\"48.8\" y1=\"90\" x2=\"48.8\" y2=\"100\" class=\"k1\"/><text x=\"48.8\" y=\"114\" text-anchor=\"middle\" class=\"ts\">0</text><line x1=\"79.5\" y1=\"90\" x2=\"79.5\" y2=\"100\" class=\"k1\"/><text x=\"79.5\" y=\"114\" text-anchor=\"middle\" class=\"ts\">1</text><line x1=\"110.3\" y1=\"90\" x2=\"110.3\" y2=\"100\" class=\"k1\"/><text x=\"110.3\" y=\"114\" text-anchor=\"middle\" class=\"ts\">2</text><line x1=\"141\" y1=\"90\" x2=\"141\" y2=\"100\" class=\"k1\"/><text x=\"141\" y=\"114\" text-anchor=\"middle\" class=\"ts\">3</text><line x1=\"171.8\" y1=\"90\" x2=\"171.8\" y2=\"100\" class=\"k1\"/><text x=\"171.8\" y=\"114\" text-anchor=\"middle\" class=\"ts\">4</text><line x1=\"202.5\" y1=\"90\" x2=\"202.5\" y2=\"100\" class=\"k1\"/><text x=\"202.5\" y=\"114\" text-anchor=\"middle\" class=\"ts\">5</text><line x1=\"233.3\" y1=\"90\" x2=\"233.3\" y2=\"100\" class=\"k1\"/><text x=\"233.3\" y=\"114\" text-anchor=\"middle\" class=\"ts\">6</text><line x1=\"264\" y1=\"90\" x2=\"264\" y2=\"100\" class=\"k1\"/><text x=\"264\" y=\"114\" text-anchor=\"middle\" class=\"ts\">7</text><line x1=\"20\" y1=\"40\" x2=\"202.5\" y2=\"40\" class=\"k w3\"/><circle cx=\"202.5\" cy=\"40\" r=\"5\" class=\"fw\"/><circle cx=\"202.5\" cy=\"40\" r=\"5\" class=\"a\"/><text x=\"212.5\" y=\"44\" text-anchor=\"start\" class=\"tn\">x &lt; 5</text><line x1=\"110.3\" y1=\"65\" x2=\"270\" y2=\"65\" class=\"a w3\"/><circle cx=\"110.3\" cy=\"65\" r=\"5\" class=\"fw\"/><circle cx=\"110.3\" cy=\"65\" r=\"5\" class=\"a\"/><text x=\"100.3\" y=\"69\" text-anchor=\"end\" class=\"to\">x &gt; a</text><line x1=\"110.3\" y1=\"80\" x2=\"153.3\" y2=\"80\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"159.5\" y=\"84\" text-anchor=\"start\" class=\"to\">slide a</text></svg>",
      "cap": "Slide a to the right and watch the overlap"
    },
    {
      "type": "real",
      "q": "In a cricket match a team must score $181$ runs in $20$ overs to win, and it has $96$ runs after $12$ overs. What average run rate $r$ (runs per over) does it need in the remaining overs? Why is the sign $\\ge$ and not $\\gt$?",
      "hint": "Write the total after 20 overs in terms of $r$. Does the team win if it reaches exactly $181$?",
      "answer": "In the last $8$ overs the team adds $8r$ runs, so its total is $96 + 8r$. Reaching the target exactly wins the match, so the condition is $96 + 8r \\ge 181$, not $\\gt$. Then $8r \\ge 85$ and $r \\ge \\dfrac{85}{8} = 10.625$ runs per over. A run rate is an average, so it need not be a whole number: $85$ runs in $8$ overs is exactly $10.625$ an over. Check: at $r = 10.625$ the total is $96 + 85 = 181$, the target."
    },
    {
      "type": "why",
      "q": "Why do $\\infty$ and $-\\infty$ always take a round bracket, as in $[3, \\infty)$, and never a square one?",
      "hint": "A square bracket says the end point is included. Is there a number called $\\infty$ that could be included?",
      "answer": "A square bracket means the end point itself belongs to the set, so it must be a real number that satisfies the inequality. $\\infty$ is not a real number; it only says the ray goes on without end. There is no last point to include, so the bracket at $\\infty$ is always round."
    },
    {
      "type": "flaw",
      "q": "A student solves the system $2x + 1 \\gt 7$ and $3x - 2 \\lt 4$, gets $x \\gt 3$ and $x \\lt 2$, and writes the answer as $(2, 3)$. Where is the flaw?",
      "hint": "Draw both rays on one number line. Does the interval $(2, 3)$ contain a number that is greater than 3?",
      "answer": "The student wrote the gap between the two end points, not the common part. The interval $(2, 3)$ holds numbers such as $2.5$, which is not greater than 3, so it fails the first inequality. The ray $x \\gt 3$ points right and the ray $x \\lt 2$ points left, so they never overlap. The system has no solution: $\\phi$.",
      "fig": "<svg viewBox=\"0 0 290 140\"><line x1=\"10\" y1=\"95\" x2=\"280\" y2=\"95\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"12\" y1=\"95\" x2=\"8\" y2=\"95\" class=\"k1\"/><line x1=\"18\" y1=\"90\" x2=\"18\" y2=\"100\" class=\"k1\"/><text x=\"18\" y=\"114\" text-anchor=\"middle\" class=\"ts\">−1</text><line x1=\"48.8\" y1=\"90\" x2=\"48.8\" y2=\"100\" class=\"k1\"/><text x=\"48.8\" y=\"114\" text-anchor=\"middle\" class=\"ts\">0</text><line x1=\"79.5\" y1=\"90\" x2=\"79.5\" y2=\"100\" class=\"k1\"/><text x=\"79.5\" y=\"114\" text-anchor=\"middle\" class=\"ts\">1</text><line x1=\"110.3\" y1=\"90\" x2=\"110.3\" y2=\"100\" class=\"k1\"/><text x=\"110.3\" y=\"114\" text-anchor=\"middle\" class=\"ts\">2</text><line x1=\"141\" y1=\"90\" x2=\"141\" y2=\"100\" class=\"k1\"/><text x=\"141\" y=\"114\" text-anchor=\"middle\" class=\"ts\">3</text><line x1=\"171.8\" y1=\"90\" x2=\"171.8\" y2=\"100\" class=\"k1\"/><text x=\"171.8\" y=\"114\" text-anchor=\"middle\" class=\"ts\">4</text><line x1=\"202.5\" y1=\"90\" x2=\"202.5\" y2=\"100\" class=\"k1\"/><text x=\"202.5\" y=\"114\" text-anchor=\"middle\" class=\"ts\">5</text><line x1=\"233.3\" y1=\"90\" x2=\"233.3\" y2=\"100\" class=\"k1\"/><text x=\"233.3\" y=\"114\" text-anchor=\"middle\" class=\"ts\">6</text><line x1=\"264\" y1=\"90\" x2=\"264\" y2=\"100\" class=\"k1\"/><text x=\"264\" y=\"114\" text-anchor=\"middle\" class=\"ts\">7</text><line x1=\"141\" y1=\"40\" x2=\"270\" y2=\"40\" class=\"k w3\"/><circle cx=\"141\" cy=\"40\" r=\"5\" class=\"fw\"/><circle cx=\"141\" cy=\"40\" r=\"5\" class=\"a\"/><text x=\"131\" y=\"44\" text-anchor=\"end\" class=\"tn\">x &gt; 3</text><line x1=\"20\" y1=\"65\" x2=\"110.3\" y2=\"65\" class=\"a w3\"/><circle cx=\"110.3\" cy=\"65\" r=\"5\" class=\"fw\"/><circle cx=\"110.3\" cy=\"65\" r=\"5\" class=\"a\"/><text x=\"120.3\" y=\"69\" text-anchor=\"start\" class=\"to\">x &lt; 2</text><line x1=\"113.3\" y1=\"95\" x2=\"138\" y2=\"95\" class=\"r w3\"/><path d=\"M111.3 83 Q103.3 95 111.3 107\" class=\"r\"/><path d=\"M140 83 Q148 95 140 107\" class=\"r\"/><text x=\"125.6\" y=\"132\" text-anchor=\"middle\" class=\"tr\">(2, 3)?</text></svg>",
      "cap": "Two rays and the student’s interval (2, 3)"
    }
  ],
  "worked": [
    {
      "title": "Integers in a double inequality",
      "level": "Board 3 marks",
      "q": "Find all integers $x$ that satisfy $-3 \\le \\dfrac{4 - 7x}{2} \\lt 18$, and show them on the number line.",
      "hard": "It is a double inequality with a fraction and a negative coefficient, so both signs must flip and the ends swap. Then the answer must be read as integers, which needs the exact end points.",
      "steps": [
        {
          "move": "Read",
          "think": "This is two inequalities written in one line, and $x$ must be an integer. I will do every step to all three parts.",
          "write": "$-3 \\le \\dfrac{4 - 7x}{2} \\lt 18$, $x \\in \\mathbb{Z}$"
        },
        {
          "move": "Do",
          "think": "Clear the fraction: multiply all three parts by 2, a positive number, so the signs stay. Then subtract 4 from all three parts.",
          "write": "$-6 \\le 4 - 7x \\lt 36 \\Rightarrow -10 \\le -7x \\lt 32$"
        },
        {
          "move": "Reason",
          "think": "Now I must divide by $-7$, a negative number. Both signs reverse, so the order of the parts turns round.",
          "write": "$\\dfrac{10}{7} \\ge x \\gt -\\dfrac{32}{7}$, that is $-\\dfrac{32}{7} \\lt x \\le \\dfrac{10}{7}$",
          "fig": "<svg viewBox=\"0 0 290 120\"><text x=\"145\" y=\"26\" text-anchor=\"middle\" class=\"tn\">−10   ≤   −7x   &lt;   32</text><line x1=\"145\" y1=\"34\" x2=\"145\" y2=\"56\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"155\" y=\"50\" text-anchor=\"start\" class=\"to\">÷ (−7)</text><text x=\"145\" y=\"76\" text-anchor=\"middle\" class=\"to\">10/7   ≥   x   &gt;   −32/7</text><text x=\"145\" y=\"106\" text-anchor=\"middle\" class=\"ts\">read from the smaller end</text></svg>",
          "cap": "Dividing by −7 flips both signs and swaps the ends"
        },
        {
          "move": "Do",
          "think": "Keep the ends as fractions to see which integers are inside: $-\\dfrac{32}{7} \\approx -4.57$ (left out) and $\\dfrac{10}{7} \\approx 1.43$ (included, but it is not an integer).",
          "write": "Integers: $-4, -3, -2, -1, 0, 1$",
          "fig": "<svg viewBox=\"0 0 290 120\"><line x1=\"10\" y1=\"60\" x2=\"280\" y2=\"60\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"12\" y1=\"60\" x2=\"8\" y2=\"60\" class=\"k1\"/><line x1=\"18\" y1=\"55\" x2=\"18\" y2=\"65\" class=\"k1\"/><text x=\"18\" y=\"79\" text-anchor=\"middle\" class=\"ts\">−6</text><line x1=\"45.3\" y1=\"55\" x2=\"45.3\" y2=\"65\" class=\"k1\"/><text x=\"45.3\" y=\"79\" text-anchor=\"middle\" class=\"ts\">−5</text><line x1=\"72.7\" y1=\"55\" x2=\"72.7\" y2=\"65\" class=\"k1\"/><text x=\"72.7\" y=\"79\" text-anchor=\"middle\" class=\"ts\">−4</text><line x1=\"100\" y1=\"55\" x2=\"100\" y2=\"65\" class=\"k1\"/><text x=\"100\" y=\"79\" text-anchor=\"middle\" class=\"ts\">−3</text><line x1=\"127.3\" y1=\"55\" x2=\"127.3\" y2=\"65\" class=\"k1\"/><text x=\"127.3\" y=\"79\" text-anchor=\"middle\" class=\"ts\">−2</text><line x1=\"154.7\" y1=\"55\" x2=\"154.7\" y2=\"65\" class=\"k1\"/><text x=\"154.7\" y=\"79\" text-anchor=\"middle\" class=\"ts\">−1</text><line x1=\"182\" y1=\"55\" x2=\"182\" y2=\"65\" class=\"k1\"/><text x=\"182\" y=\"79\" text-anchor=\"middle\" class=\"ts\">0</text><line x1=\"209.3\" y1=\"55\" x2=\"209.3\" y2=\"65\" class=\"k1\"/><text x=\"209.3\" y=\"79\" text-anchor=\"middle\" class=\"ts\">1</text><line x1=\"236.7\" y1=\"55\" x2=\"236.7\" y2=\"65\" class=\"k1\"/><text x=\"236.7\" y=\"79\" text-anchor=\"middle\" class=\"ts\">2</text><line x1=\"264\" y1=\"55\" x2=\"264\" y2=\"65\" class=\"k1\"/><text x=\"264\" y=\"79\" text-anchor=\"middle\" class=\"ts\">3</text><line x1=\"57\" y1=\"60\" x2=\"221\" y2=\"60\" class=\"m w3\"/><circle cx=\"57\" cy=\"60\" r=\"4\" class=\"fw\"/><circle cx=\"57\" cy=\"60\" r=\"4\" class=\"a\"/><circle cx=\"221\" cy=\"60\" r=\"4\" class=\"dot\"/><circle cx=\"72.7\" cy=\"60\" r=\"5\" class=\"ink\"/><circle cx=\"100\" cy=\"60\" r=\"5\" class=\"ink\"/><circle cx=\"127.3\" cy=\"60\" r=\"5\" class=\"ink\"/><circle cx=\"154.7\" cy=\"60\" r=\"5\" class=\"ink\"/><circle cx=\"182\" cy=\"60\" r=\"5\" class=\"ink\"/><circle cx=\"209.3\" cy=\"60\" r=\"5\" class=\"ink\"/><text x=\"57\" y=\"40\" text-anchor=\"middle\" class=\"to\">−32/7</text><text x=\"221\" y=\"40\" text-anchor=\"middle\" class=\"to\">10/7</text><text x=\"145\" y=\"108\" text-anchor=\"middle\" class=\"tg\">six integers: −4 to 1</text></svg>",
          "cap": "Open at −32/7, filled at 10/7, integers marked"
        },
        {
          "move": "Check",
          "think": "Test the ends of the list and the first integers outside it. $x = 1$: $\\dfrac{-3}{2} = -1.5$, and $-3 \\le -1.5 \\lt 18$ ✓. $x = -4$: $\\dfrac{32}{2} = 16 \\lt 18$ ✓. $x = 2$: $\\dfrac{-10}{2} = -5 \\lt -3$ ✗. $x = -5$: $\\dfrac{39}{2} = 19.5 \\gt 18$ ✗.",
          "write": "$1$ ✓, $-4$ ✓, $2$ ✗, $-5$ ✗"
        }
      ],
      "answer": "$x \\in \\{-4, -3, -2, -1, 0, 1\\}$: six separate dots on the number line.",
      "carry": "In a double inequality, dividing by a negative number reverses both signs. Keep the end points exact before you pick out integers, then test the integers just inside and just outside.",
      "fig": "<svg viewBox=\"0 0 290 100\"><rect x=\"8\" y=\"20\" width=\"56\" height=\"30\" rx=\"6\" class=\"fn\"/><rect x=\"8\" y=\"20\" width=\"56\" height=\"30\" rx=\"6\" class=\"k1\"/><text x=\"36\" y=\"40\" text-anchor=\"middle\" class=\"tn\">−3</text><rect x=\"96\" y=\"20\" width=\"106\" height=\"30\" rx=\"6\" class=\"fo\"/><rect x=\"96\" y=\"20\" width=\"106\" height=\"30\" rx=\"6\" class=\"k1\"/><text x=\"149\" y=\"40\" text-anchor=\"middle\" class=\"tn\">(4 − 7x) ÷ 2</text><rect x=\"216\" y=\"20\" width=\"64\" height=\"30\" rx=\"6\" class=\"fn\"/><rect x=\"216\" y=\"20\" width=\"64\" height=\"30\" rx=\"6\" class=\"k1\"/><text x=\"248\" y=\"40\" text-anchor=\"middle\" class=\"tn\">18</text><text x=\"80\" y=\"40\" text-anchor=\"middle\" class=\"t\">≤</text><text x=\"209\" y=\"40\" text-anchor=\"middle\" class=\"t\">&lt;</text><text x=\"145\" y=\"82\" text-anchor=\"middle\" class=\"to\">x must be an integer</text></svg>",
      "cap": "Three parts: do every step to all three"
    },
    {
      "title": "Diluting an acid solution",
      "level": "Board 5 marks · NCERT Miscellaneous",
      "q": "How many litres of water must be added to $1125$ litres of a $45\\%$ solution of acid so that the mixture contains more than $25\\%$ but less than $30\\%$ acid?",
      "hard": "The unknown sits in the denominator of a percentage, which looks like it needs cross-multiplying. The key is to notice that the denominator is a positive volume, so multiplying by it is safe.",
      "steps": [
        {
          "move": "Read",
          "think": "Adding water does not change the amount of acid; it only increases the total volume. Let $x$ litres of water be added, with $x \\ge 0$.",
          "write": "Acid $= 45\\%$ of $1125 = 506.25$ L; total $= 1125 + x$ L"
        },
        {
          "move": "Picture",
          "think": "The acid stays fixed while the volume grows, so the percentage falls as $x$ grows. A small $x$ leaves it above $30\\%$, a large $x$ takes it below $25\\%$. The answer should be a middle range of $x$.",
          "write": "$25 \\lt \\dfrac{506.25}{1125 + x} \\times 100 \\lt 30$",
          "fig": "<svg viewBox=\"0 0 290 160\"><line x1=\"36\" y1=\"125\" x2=\"276\" y2=\"125\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"40\" y1=\"129\" x2=\"40\" y2=\"9\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"276\" y=\"140\" text-anchor=\"end\" class=\"ts\">x (L)</text><text x=\"47\" y=\"13\" text-anchor=\"start\" class=\"ts\">%</text><line x1=\"40\" y1=\"77.9\" x2=\"272\" y2=\"77.9\" class=\"m d\"/><line x1=\"40\" y1=\"93.6\" x2=\"272\" y2=\"93.6\" class=\"m d\"/><text x=\"36\" y=\"81.9\" text-anchor=\"end\" class=\"ts\">30</text><text x=\"36\" y=\"97.6\" text-anchor=\"end\" class=\"ts\">25</text><text x=\"36\" y=\"34.7\" text-anchor=\"end\" class=\"ts\">45</text><rect x=\"34\" y=\"114\" width=\"12\" height=\"7\" class=\"fw\"/><line x1=\"34\" y1=\"117\" x2=\"46\" y2=\"113\" class=\"k1\"/><line x1=\"34\" y1=\"122\" x2=\"46\" y2=\"118\" class=\"k1\"/><text x=\"31\" y=\"129\" text-anchor=\"end\" class=\"ts\">15</text><text x=\"50\" y=\"120\" text-anchor=\"start\" class=\"ts\">axis starts at 15%</text><polyline points=\"40,30.7 41.4,31.7 42.9,32.7 44.3,33.7 45.8,34.7 47.2,35.6 48.6,36.6 50.1,37.5 51.5,38.4 52.9,39.3 54.4,40.2 55.8,41.1 57.3,42 58.7,42.9 60.1,43.7 61.6,44.5 63,45.4 64.4,46.2 65.9,47 67.3,47.8 68.8,48.6 70.2,49.3 71.6,50.1 73.1,50.9 74.5,51.6 75.9,52.3 77.4,53.1 78.8,53.8 80.3,54.5 81.7,55.2 83.1,55.9 84.6,56.6 86,57.3 87.4,57.9 88.9,58.6 90.3,59.3 91.8,59.9 93.2,60.5 94.6,61.2 96.1,61.8 97.5,62.4 98.9,63 100.4,63.6 101.8,64.2 103.3,64.8 104.7,65.4 106.1,66 107.6,66.6 109,67.1 110.4,67.7 111.9,68.2 113.3,68.8 114.8,69.3 116.2,69.9 117.6,70.4 119.1,70.9 120.5,71.4 121.9,72 123.4,72.5 124.8,73 126.3,73.5 127.7,74 129.1,74.5 130.6,74.9 132,75.4 133.4,75.9 134.9,76.4 136.3,76.8 137.8,77.3 139.2,77.8 140.6,78.2 142.1,78.7 143.5,79.1 144.9,79.5 146.4,80 147.8,80.4 149.3,80.8 150.7,81.3 152.1,81.7 153.6,82.1 155,82.5 156.4,82.9 157.9,83.3 159.3,83.7 160.8,84.1 162.2,84.5 163.6,84.9 165.1,85.3 166.5,85.7 167.9,86.1 169.4,86.4 170.8,86.8 172.3,87.2 173.7,87.5 175.1,87.9 176.6,88.3 178,88.6 179.4,89 180.9,89.3 182.3,89.7 183.8,90 185.2,90.4 186.6,90.7 188.1,91 189.5,91.4 190.9,91.7 192.4,92 193.8,92.4 195.3,92.7 196.7,93 198.1,93.3 199.6,93.6 201,94 202.4,94.3 203.9,94.6 205.3,94.9 206.8,95.2 208.2,95.5 209.6,95.8 211.1,96.1 212.5,96.4 213.9,96.7 215.4,97 216.8,97.2 218.3,97.5 219.7,97.8 221.1,98.1 222.6,98.4 224,98.7 225.4,98.9 226.9,99.2 228.3,99.5 229.8,99.7 231.2,100 232.6,100.3 234.1,100.5 235.5,100.8 236.9,101.1 238.4,101.3 239.8,101.6 241.3,101.8 242.7,102.1 244.1,102.3 245.6,102.6 247,102.8 248.4,103.1 249.9,103.3 251.3,103.5 252.8,103.8 254.2,104 255.6,104.3 257.1,104.5 258.5,104.7 259.9,105 261.4,105.2 262.8,105.4 264.3,105.6 265.7,105.9 267.1,106.1 268.6,106.3 270,106.5\" class=\"k w3\"/><text x=\"200\" y=\"40\" text-anchor=\"middle\" class=\"tn\">% = 50625 ÷ (1125 + x)</text><text x=\"150\" y=\"155\" text-anchor=\"middle\" class=\"ts\">which x keep it between the lines?</text></svg>",
          "cap": "The percentage falls as water is added"
        },
        {
          "move": "Reason",
          "think": "Can I multiply through by $1125 + x$? Yes: it is a volume, so it is positive and the signs stay. I will split the double inequality into its two halves.",
          "write": "$1125 + x \\gt 0$, so the signs do not change."
        },
        {
          "move": "Do",
          "think": "Left half: $25(1125 + x) \\lt 50625$, so $1125 + x \\lt 2025$ and $x \\lt 900$. Right half: $50625 \\lt 30(1125 + x)$, so $1125 + x \\gt 1687.5$ and $x \\gt 562.5$.",
          "write": "$562.5 \\lt x \\lt 900$",
          "fig": "<svg viewBox=\"0 0 290 110\"><line x1=\"10\" y1=\"60\" x2=\"280\" y2=\"60\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"12\" y1=\"60\" x2=\"8\" y2=\"60\" class=\"k1\"/><line x1=\"18\" y1=\"55\" x2=\"18\" y2=\"65\" class=\"k1\"/><text x=\"18\" y=\"79\" text-anchor=\"middle\" class=\"ts\">400</text><line x1=\"84.6\" y1=\"55\" x2=\"84.6\" y2=\"65\" class=\"k1\"/><text x=\"84.6\" y=\"79\" text-anchor=\"middle\" class=\"to\">562.5</text><line x1=\"223\" y1=\"55\" x2=\"223\" y2=\"65\" class=\"k1\"/><text x=\"223\" y=\"79\" text-anchor=\"middle\" class=\"to\">900</text><line x1=\"264\" y1=\"55\" x2=\"264\" y2=\"65\" class=\"k1\"/><text x=\"264\" y=\"79\" text-anchor=\"middle\" class=\"ts\">1000</text><line x1=\"84.6\" y1=\"60\" x2=\"223\" y2=\"60\" class=\"a w4\"/><circle cx=\"84.6\" cy=\"60\" r=\"5\" class=\"fw\"/><circle cx=\"84.6\" cy=\"60\" r=\"5\" class=\"a\"/><circle cx=\"223\" cy=\"60\" r=\"5\" class=\"fw\"/><circle cx=\"223\" cy=\"60\" r=\"5\" class=\"a\"/><text x=\"153.7\" y=\"44\" text-anchor=\"middle\" class=\"tg\">562.5 &lt; x &lt; 900</text><text x=\"84.6\" y=\"100\" text-anchor=\"middle\" class=\"ts\">30%</text><text x=\"223\" y=\"100\" text-anchor=\"middle\" class=\"ts\">25%</text></svg>",
          "cap": "Both ends left out"
        },
        {
          "move": "Check",
          "think": "At $x = 562.5$: $\\dfrac{506.25}{1687.5} = 0.30$, exactly $30\\%$, so it is left out. At $x = 900$: $\\dfrac{506.25}{2025} = 0.25$, exactly $25\\%$, also left out. A value inside, $x = 600$: $\\dfrac{506.25}{1725} \\approx 29.3\\%$ ✓.",
          "write": "End points give exactly $30\\%$ and $25\\%$ ✓"
        }
      ],
      "answer": "More than $562.5$ litres but less than $900$ litres of water must be added.",
      "carry": "Multiplying by an expression is safe only when you know its sign. Here it is a volume, so it is positive. Check the end points: they should give the boundary values exactly.",
      "fig": "<svg viewBox=\"0 0 290 140\"><rect x=\"14\" y=\"30\" width=\"80\" height=\"80\" rx=\"4\" class=\"fn\"/><rect x=\"14\" y=\"30\" width=\"80\" height=\"80\" rx=\"4\" class=\"k1\"/><text x=\"54\" y=\"66\" text-anchor=\"middle\" class=\"tn\">1125 L</text><text x=\"54\" y=\"84\" text-anchor=\"middle\" class=\"ts\">45% acid</text><text x=\"110\" y=\"76\" text-anchor=\"middle\" class=\"t\">+</text><rect x=\"124\" y=\"50\" width=\"56\" height=\"60\" rx=\"4\" class=\"fw\"/><rect x=\"124\" y=\"50\" width=\"56\" height=\"60\" rx=\"4\" class=\"k1\"/><text x=\"152\" y=\"80\" text-anchor=\"middle\" class=\"tn\">x L</text><text x=\"152\" y=\"96\" text-anchor=\"middle\" class=\"ts\">water</text><line x1=\"186\" y1=\"76\" x2=\"200\" y2=\"76\" class=\"k1\" marker-end=\"url(#ar)\"/><rect x=\"204\" y=\"20\" width=\"80\" height=\"90\" rx=\"4\" class=\"fo\"/><rect x=\"204\" y=\"20\" width=\"80\" height=\"90\" rx=\"4\" class=\"a\"/><text x=\"244\" y=\"58\" text-anchor=\"middle\" class=\"to\">1125 + x</text><text x=\"244\" y=\"76\" text-anchor=\"middle\" class=\"ts\">between</text><text x=\"244\" y=\"90\" text-anchor=\"middle\" class=\"ts\">25% and 30%</text><text x=\"145\" y=\"132\" text-anchor=\"middle\" class=\"t\">acid = 506.25 L in every case</text></svg>",
      "cap": "The acid stays the same; only the total grows"
    },
    {
      "title": "The cross-multiplying trap",
      "level": "JEE Main",
      "q": "Solve $\\dfrac{2x - 1}{x + 3} \\ge 1$. (A student cross-multiplies and gets $x \\ge 4$. Show why that is incomplete.)",
      "hard": "Cross-multiplying feels natural and gives a neat answer, but it silently assumes $x + 3$ is positive. Half of the answer disappears.",
      "steps": [
        {
          "move": "Read",
          "think": "The unknown is in the denominator, and $x \\ne -3$. The sign of $x + 3$ is not known, so I must not multiply by it.",
          "write": "$x \\ne -3$; do not cross-multiply."
        },
        {
          "move": "Idea",
          "think": "Bring everything to one side and make a single fraction. Then the question is only about the sign of that fraction.",
          "write": "$\\dfrac{2x - 1}{x + 3} - 1 \\ge 0 \\Rightarrow \\dfrac{2x - 1 - x - 3}{x + 3} \\ge 0 \\Rightarrow \\dfrac{x - 4}{x + 3} \\ge 0$"
        },
        {
          "move": "Picture",
          "think": "Mark the critical points $-3$ and $4$ on a number line. In each gap the fraction keeps one sign. Test $x = 5$: $\\dfrac{1}{8} \\gt 0$. Test $x = 0$: $\\dfrac{-4}{3} \\lt 0$. Test $x = -4$: $\\dfrac{-8}{-1} = 8 \\gt 0$.",
          "write": "Signs: $+$ for $x \\lt -3$, $-$ for $-3 \\lt x \\lt 4$, $+$ for $x \\gt 4$",
          "fig": "<svg viewBox=\"0 0 290 110\"><line x1=\"10\" y1=\"64\" x2=\"280\" y2=\"64\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"12\" y1=\"64\" x2=\"8\" y2=\"64\" class=\"k1\"/><line x1=\"88.3\" y1=\"59\" x2=\"88.3\" y2=\"69\" class=\"k1\"/><text x=\"88.3\" y=\"83\" text-anchor=\"middle\" class=\"tn\">−3</text><line x1=\"211.3\" y1=\"59\" x2=\"211.3\" y2=\"69\" class=\"k1\"/><text x=\"211.3\" y=\"83\" text-anchor=\"middle\" class=\"tn\">4</text><circle cx=\"88.3\" cy=\"64\" r=\"5\" class=\"fw\"/><circle cx=\"88.3\" cy=\"64\" r=\"5\" class=\"a\"/><circle cx=\"211.3\" cy=\"64\" r=\"5\" class=\"dot\"/><text x=\"44.4\" y=\"46\" text-anchor=\"middle\" class=\"tg\">+</text><text x=\"149.8\" y=\"46\" text-anchor=\"middle\" class=\"tr\">−</text><text x=\"237.6\" y=\"46\" text-anchor=\"middle\" class=\"tg\">+</text><text x=\"44.4\" y=\"100\" text-anchor=\"middle\" class=\"ts\">x = −4: 8</text><text x=\"149.8\" y=\"100\" text-anchor=\"middle\" class=\"ts\">x = 0: −4/3</text><text x=\"237.6\" y=\"100\" text-anchor=\"middle\" class=\"ts\">x = 5: 1/8</text></svg>",
          "cap": "Sign of (x − 4) ÷ (x + 3) in each gap"
        },
        {
          "move": "Reason",
          "think": "I need the fraction $\\ge 0$: the two $+$ gaps, plus $x = 4$ where it equals 0. But $x = -3$ makes the denominator zero, so it is always left out.",
          "write": "$x \\lt -3$ or $x \\ge 4$",
          "fig": "<svg viewBox=\"0 0 290 100\"><line x1=\"10\" y1=\"64\" x2=\"280\" y2=\"64\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"12\" y1=\"64\" x2=\"8\" y2=\"64\" class=\"k1\"/><line x1=\"88.3\" y1=\"59\" x2=\"88.3\" y2=\"69\" class=\"k1\"/><text x=\"88.3\" y=\"83\" text-anchor=\"middle\" class=\"tn\">−3</text><line x1=\"141\" y1=\"59\" x2=\"141\" y2=\"69\" class=\"k1\"/><text x=\"141\" y=\"83\" text-anchor=\"middle\" class=\"ts\">0</text><line x1=\"211.3\" y1=\"59\" x2=\"211.3\" y2=\"69\" class=\"k1\"/><text x=\"211.3\" y=\"83\" text-anchor=\"middle\" class=\"tn\">4</text><line x1=\"88.3\" y1=\"64\" x2=\"14\" y2=\"64\" class=\"a w4\"/><line x1=\"211.3\" y1=\"64\" x2=\"268\" y2=\"64\" class=\"a w4\"/><circle cx=\"88.3\" cy=\"64\" r=\"5\" class=\"fw\"/><circle cx=\"88.3\" cy=\"64\" r=\"5\" class=\"a\"/><circle cx=\"211.3\" cy=\"64\" r=\"5\" class=\"dot\"/><text x=\"53.1\" y=\"44\" text-anchor=\"middle\" class=\"to\">x &lt; −3</text><text x=\"239.4\" y=\"44\" text-anchor=\"middle\" class=\"to\">x ≥ 4</text></svg>",
          "cap": "−3 is never included; 4 is"
        },
        {
          "move": "Check",
          "think": "Try $x = -4$, which the student missed: $\\dfrac{-9}{-1} = 9 \\ge 1$ ✓. Try $x = 0$: $\\dfrac{-1}{3} \\ge 1$ ✗. So the negative part is real, and the student lost it by multiplying by $x + 3$, which is negative there.",
          "write": "$x = -4$ works ✓; $x = 0$ fails ✓"
        }
      ],
      "answer": "$x \\in (-\\infty, -3) \\cup [4, \\infty)$.",
      "carry": "Never multiply an inequality by an expression whose sign you do not know. Move everything to one side, make one fraction, and read its sign from a number line.",
      "fig": "<svg viewBox=\"0 0 290 110\"><text x=\"90\" y=\"40\" text-anchor=\"middle\" class=\"tn\">(2x − 1) ÷ (x + 3) ≥ 1</text><line x1=\"90\" y1=\"50\" x2=\"90\" y2=\"70\" class=\"r\" marker-end=\"url(#ar)\"/><text x=\"100\" y=\"64\" text-anchor=\"start\" class=\"tr\">× (x + 3) ?</text><text x=\"90\" y=\"90\" text-anchor=\"middle\" class=\"tr\">sign of x + 3 unknown</text><text x=\"240\" y=\"40\" text-anchor=\"middle\" class=\"to\">x ≠ −3</text></svg>",
      "cap": "Can we multiply both sides by x + 3?"
    }
  ],
  "stuck": [
    {
      "move": "Draw each condition on its own row",
      "how": "Put each inequality on a separate number line, one under the other, with the end points lined up. The answer is where every row is shaded.",
      "eg": "$3x - 7 \\lt 5 + x$ gives $x \\lt 6$, and $11 - 5x \\le 1$ gives $x \\ge 2$. The rows overlap from 2 (included) to 6 (left out): $[2, 6)$.",
      "fig": "<svg viewBox=\"0 0 290 140\"><line x1=\"10\" y1=\"108\" x2=\"280\" y2=\"108\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"12\" y1=\"108\" x2=\"8\" y2=\"108\" class=\"k1\"/><line x1=\"18\" y1=\"103\" x2=\"18\" y2=\"113\" class=\"k1\"/><text x=\"18\" y=\"127\" text-anchor=\"middle\" class=\"ts\">0</text><line x1=\"48.8\" y1=\"103\" x2=\"48.8\" y2=\"113\" class=\"k1\"/><text x=\"48.8\" y=\"127\" text-anchor=\"middle\" class=\"ts\">1</text><line x1=\"79.5\" y1=\"103\" x2=\"79.5\" y2=\"113\" class=\"k1\"/><text x=\"79.5\" y=\"127\" text-anchor=\"middle\" class=\"ts\">2</text><line x1=\"110.3\" y1=\"103\" x2=\"110.3\" y2=\"113\" class=\"k1\"/><text x=\"110.3\" y=\"127\" text-anchor=\"middle\" class=\"ts\">3</text><line x1=\"141\" y1=\"103\" x2=\"141\" y2=\"113\" class=\"k1\"/><text x=\"141\" y=\"127\" text-anchor=\"middle\" class=\"ts\">4</text><line x1=\"171.8\" y1=\"103\" x2=\"171.8\" y2=\"113\" class=\"k1\"/><text x=\"171.8\" y=\"127\" text-anchor=\"middle\" class=\"ts\">5</text><line x1=\"202.5\" y1=\"103\" x2=\"202.5\" y2=\"113\" class=\"k1\"/><text x=\"202.5\" y=\"127\" text-anchor=\"middle\" class=\"ts\">6</text><line x1=\"233.3\" y1=\"103\" x2=\"233.3\" y2=\"113\" class=\"k1\"/><text x=\"233.3\" y=\"127\" text-anchor=\"middle\" class=\"ts\">7</text><line x1=\"264\" y1=\"103\" x2=\"264\" y2=\"113\" class=\"k1\"/><text x=\"264\" y=\"127\" text-anchor=\"middle\" class=\"ts\">8</text><line x1=\"79.5\" y1=\"30\" x2=\"270\" y2=\"30\" class=\"k w3\"/><circle cx=\"79.5\" cy=\"30\" r=\"5\" class=\"dot\"/><text x=\"28\" y=\"34\" text-anchor=\"start\" class=\"tn\">x ≥ 2</text><line x1=\"20\" y1=\"58\" x2=\"202.5\" y2=\"58\" class=\"k w3\"/><circle cx=\"202.5\" cy=\"58\" r=\"5\" class=\"fw\"/><circle cx=\"202.5\" cy=\"58\" r=\"5\" class=\"a\"/><text x=\"272\" y=\"62\" text-anchor=\"end\" class=\"tn\">x &lt; 6</text><line x1=\"79.5\" y1=\"84\" x2=\"202.5\" y2=\"84\" class=\"g w4\"/><circle cx=\"79.5\" cy=\"84\" r=\"5\" class=\"dot\"/><circle cx=\"202.5\" cy=\"84\" r=\"5\" class=\"fw\"/><circle cx=\"202.5\" cy=\"84\" r=\"5\" class=\"g\"/><text x=\"239.4\" y=\"88\" text-anchor=\"middle\" class=\"tg\">[2, 6)</text></svg>",
      "cap": "Shade where both rows are shaded"
    },
    {
      "move": "Test a simple number",
      "how": "Put an easy value such as $x = 0$ into the original inequality. If it is true, 0 must be in your answer; if false, it must not be.",
      "eg": "For $-4x \\gt 12$, $x = 0$ gives $0 \\gt 12$, false, so 0 is not a solution. The answer $x \\lt -3$ agrees; the wrong answer $x \\gt -3$ would contain 0.",
      "fig": "<svg viewBox=\"0 0 290 110\"><line x1=\"10\" y1=\"60\" x2=\"280\" y2=\"60\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"12\" y1=\"60\" x2=\"8\" y2=\"60\" class=\"k1\"/><line x1=\"18\" y1=\"55\" x2=\"18\" y2=\"65\" class=\"k1\"/><text x=\"18\" y=\"79\" text-anchor=\"middle\" class=\"ts\">−6</text><line x1=\"45.3\" y1=\"55\" x2=\"45.3\" y2=\"65\" class=\"k1\"/><text x=\"45.3\" y=\"79\" text-anchor=\"middle\" class=\"ts\">−5</text><line x1=\"72.7\" y1=\"55\" x2=\"72.7\" y2=\"65\" class=\"k1\"/><text x=\"72.7\" y=\"79\" text-anchor=\"middle\" class=\"ts\">−4</text><line x1=\"100\" y1=\"55\" x2=\"100\" y2=\"65\" class=\"k1\"/><text x=\"100\" y=\"79\" text-anchor=\"middle\" class=\"ts\">−3</text><line x1=\"127.3\" y1=\"55\" x2=\"127.3\" y2=\"65\" class=\"k1\"/><text x=\"127.3\" y=\"79\" text-anchor=\"middle\" class=\"ts\">−2</text><line x1=\"154.7\" y1=\"55\" x2=\"154.7\" y2=\"65\" class=\"k1\"/><text x=\"154.7\" y=\"79\" text-anchor=\"middle\" class=\"ts\">−1</text><line x1=\"182\" y1=\"55\" x2=\"182\" y2=\"65\" class=\"k1\"/><text x=\"182\" y=\"79\" text-anchor=\"middle\" class=\"ts\">0</text><line x1=\"209.3\" y1=\"55\" x2=\"209.3\" y2=\"65\" class=\"k1\"/><text x=\"209.3\" y=\"79\" text-anchor=\"middle\" class=\"ts\">1</text><line x1=\"236.7\" y1=\"55\" x2=\"236.7\" y2=\"65\" class=\"k1\"/><text x=\"236.7\" y=\"79\" text-anchor=\"middle\" class=\"ts\">2</text><line x1=\"264\" y1=\"55\" x2=\"264\" y2=\"65\" class=\"k1\"/><text x=\"264\" y=\"79\" text-anchor=\"middle\" class=\"ts\">3</text><line x1=\"100\" y1=\"60\" x2=\"14\" y2=\"60\" class=\"a w4\"/><circle cx=\"100\" cy=\"60\" r=\"5\" class=\"fw\"/><circle cx=\"100\" cy=\"60\" r=\"5\" class=\"a\"/><line x1=\"177\" y1=\"35\" x2=\"187\" y2=\"45\" class=\"r\"/><line x1=\"177\" y1=\"45\" x2=\"187\" y2=\"35\" class=\"r\"/><text x=\"182\" y=\"26\" text-anchor=\"middle\" class=\"tr\">0 &gt; 12 ✗</text><text x=\"59\" y=\"40\" text-anchor=\"middle\" class=\"to\">x &lt; −3</text></svg>",
      "cap": "x = 0 gives 0 > 12, false: 0 must be outside the answer"
    },
    {
      "move": "Check the end point",
      "how": "Put the end point itself into the original. It should give equality. Then the sign decides whether it is included.",
      "eg": "For $7x + 3 \\lt 5x + 9$ the answer is $x \\lt 3$. At $x = 3$: $24 = 24$, equality, so 3 is the boundary, and the strict sign leaves it out: an open circle at 3.",
      "fig": "<svg viewBox=\"0 0 290 110\"><line x1=\"10\" y1=\"60\" x2=\"280\" y2=\"60\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"12\" y1=\"60\" x2=\"8\" y2=\"60\" class=\"k1\"/><line x1=\"18\" y1=\"55\" x2=\"18\" y2=\"65\" class=\"k1\"/><text x=\"18\" y=\"79\" text-anchor=\"middle\" class=\"ts\">−1</text><line x1=\"53.1\" y1=\"55\" x2=\"53.1\" y2=\"65\" class=\"k1\"/><text x=\"53.1\" y=\"79\" text-anchor=\"middle\" class=\"ts\">0</text><line x1=\"88.3\" y1=\"55\" x2=\"88.3\" y2=\"65\" class=\"k1\"/><text x=\"88.3\" y=\"79\" text-anchor=\"middle\" class=\"ts\">1</text><line x1=\"123.4\" y1=\"55\" x2=\"123.4\" y2=\"65\" class=\"k1\"/><text x=\"123.4\" y=\"79\" text-anchor=\"middle\" class=\"ts\">2</text><line x1=\"158.6\" y1=\"55\" x2=\"158.6\" y2=\"65\" class=\"k1\"/><text x=\"158.6\" y=\"79\" text-anchor=\"middle\" class=\"ts\">3</text><line x1=\"193.7\" y1=\"55\" x2=\"193.7\" y2=\"65\" class=\"k1\"/><text x=\"193.7\" y=\"79\" text-anchor=\"middle\" class=\"ts\">4</text><line x1=\"228.9\" y1=\"55\" x2=\"228.9\" y2=\"65\" class=\"k1\"/><text x=\"228.9\" y=\"79\" text-anchor=\"middle\" class=\"ts\">5</text><line x1=\"264\" y1=\"55\" x2=\"264\" y2=\"65\" class=\"k1\"/><text x=\"264\" y=\"79\" text-anchor=\"middle\" class=\"ts\">6</text><line x1=\"158.6\" y1=\"60\" x2=\"14\" y2=\"60\" class=\"a w4\"/><circle cx=\"158.6\" cy=\"60\" r=\"5\" class=\"fw\"/><circle cx=\"158.6\" cy=\"60\" r=\"5\" class=\"a\"/><text x=\"158.6\" y=\"38\" text-anchor=\"middle\" class=\"to\">x = 3: 24 = 24</text><text x=\"145\" y=\"100\" text-anchor=\"middle\" class=\"ts\">strict sign: open circle</text></svg>",
      "cap": "At the end point the two sides are equal"
    },
    {
      "move": "Move $x$ to the other side",
      "how": "If dividing by a negative number worries you, collect the $x$ terms on the side where their coefficient is positive. Then no sign ever turns round.",
      "eg": "$3(2 - x) \\ge 2(1 - x)$: $6 - 3x \\ge 2 - 2x$. Add $3x$ and subtract 2 from both sides: $4 \\ge x$, so $x \\le 4$, with no division by a negative.",
      "fig": "<svg viewBox=\"0 0 290 120\"><rect x=\"60\" y=\"8\" width=\"170\" height=\"30\" rx=\"8\" class=\"fs\"/><rect x=\"60\" y=\"8\" width=\"170\" height=\"30\" rx=\"8\" class=\"k1\"/><text x=\"145\" y=\"27.5\" text-anchor=\"middle\" class=\"tn\">6 − 3x ≥ 2 − 2x</text><line x1=\"145\" y1=\"40\" x2=\"145\" y2=\"54\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"155\" y=\"51\" text-anchor=\"start\" class=\"ts\">add 3x, subtract 2</text><rect x=\"60\" y=\"56\" width=\"170\" height=\"30\" rx=\"8\" class=\"fg\"/><rect x=\"60\" y=\"56\" width=\"170\" height=\"30\" rx=\"8\" class=\"g\"/><text x=\"145\" y=\"75.5\" text-anchor=\"middle\" class=\"tg\">4 ≥ x</text><text x=\"145\" y=\"108\" text-anchor=\"middle\" class=\"tn\">that is x ≤ 4</text></svg>",
      "cap": "Keep the x side positive: no flip needed"
    },
    {
      "move": "Split into sign pieces (JEE)",
      "how": "For a product or quotient, mark where each factor is zero. In each gap between these points the expression keeps one sign; test one value per gap.",
      "eg": "$(x - 1)(x + 2) \\lt 0$: the critical points are $-2$ and $1$. Testing $x = 0$ gives $(-1)(2) = -2 \\lt 0$, so the answer is the middle gap, $-2 \\lt x \\lt 1$.",
      "fig": "<svg viewBox=\"0 0 290 110\"><line x1=\"10\" y1=\"60\" x2=\"280\" y2=\"60\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"12\" y1=\"60\" x2=\"8\" y2=\"60\" class=\"k1\"/><line x1=\"18\" y1=\"55\" x2=\"18\" y2=\"65\" class=\"k1\"/><text x=\"18\" y=\"79\" text-anchor=\"middle\" class=\"ts\">−5</text><line x1=\"45.3\" y1=\"55\" x2=\"45.3\" y2=\"65\" class=\"k1\"/><text x=\"45.3\" y=\"79\" text-anchor=\"middle\" class=\"ts\">−4</text><line x1=\"72.7\" y1=\"55\" x2=\"72.7\" y2=\"65\" class=\"k1\"/><text x=\"72.7\" y=\"79\" text-anchor=\"middle\" class=\"ts\">−3</text><line x1=\"100\" y1=\"55\" x2=\"100\" y2=\"65\" class=\"k1\"/><text x=\"100\" y=\"79\" text-anchor=\"middle\" class=\"ts\">−2</text><line x1=\"127.3\" y1=\"55\" x2=\"127.3\" y2=\"65\" class=\"k1\"/><text x=\"127.3\" y=\"79\" text-anchor=\"middle\" class=\"ts\">−1</text><line x1=\"154.7\" y1=\"55\" x2=\"154.7\" y2=\"65\" class=\"k1\"/><text x=\"154.7\" y=\"79\" text-anchor=\"middle\" class=\"ts\">0</text><line x1=\"182\" y1=\"55\" x2=\"182\" y2=\"65\" class=\"k1\"/><text x=\"182\" y=\"79\" text-anchor=\"middle\" class=\"ts\">1</text><line x1=\"209.3\" y1=\"55\" x2=\"209.3\" y2=\"65\" class=\"k1\"/><text x=\"209.3\" y=\"79\" text-anchor=\"middle\" class=\"ts\">2</text><line x1=\"236.7\" y1=\"55\" x2=\"236.7\" y2=\"65\" class=\"k1\"/><text x=\"236.7\" y=\"79\" text-anchor=\"middle\" class=\"ts\">3</text><line x1=\"264\" y1=\"55\" x2=\"264\" y2=\"65\" class=\"k1\"/><text x=\"264\" y=\"79\" text-anchor=\"middle\" class=\"ts\">4</text><text x=\"59\" y=\"42\" text-anchor=\"middle\" class=\"tg\">+</text><text x=\"141\" y=\"42\" text-anchor=\"middle\" class=\"tr\">−</text><text x=\"223\" y=\"42\" text-anchor=\"middle\" class=\"tg\">+</text><circle cx=\"100\" cy=\"60\" r=\"5\" class=\"fw\"/><circle cx=\"100\" cy=\"60\" r=\"5\" class=\"a\"/><circle cx=\"182\" cy=\"60\" r=\"5\" class=\"fw\"/><circle cx=\"182\" cy=\"60\" r=\"5\" class=\"a\"/><line x1=\"106\" y1=\"60\" x2=\"176\" y2=\"60\" class=\"a w4\"/><text x=\"145\" y=\"100\" text-anchor=\"middle\" class=\"ts\">(x − 1)(x + 2) &lt; 0: middle gap</text></svg>",
      "cap": "One test value in each gap"
    },
    {
      "move": "Translate the words into symbols",
      "how": "Make a small table of the words and their signs before you write anything: at least, at most, more than, less than, between.",
      "eg": "\"Scored 72 and 65, needs an average of at least 75\": $\\dfrac{72 + 65 + x}{3} \\ge 75$, so $x \\ge 88$, and with marks out of 100, $88 \\le x \\le 100$.",
      "fig": "<svg viewBox=\"0 0 290 125\"><rect x=\"30\" y=\"10\" width=\"230\" height=\"104\" rx=\"4\" class=\"fw\"/><rect x=\"30\" y=\"10\" width=\"230\" height=\"104\" rx=\"4\" class=\"k1\"/><line x1=\"212\" y1=\"10\" x2=\"212\" y2=\"114\" class=\"k1\"/><text x=\"42\" y=\"32\" text-anchor=\"start\" class=\"tn\">at least</text><text x=\"236\" y=\"32\" text-anchor=\"middle\" class=\"to\">≥</text><text x=\"42\" y=\"57\" text-anchor=\"start\" class=\"tn\">at most, not more than</text><text x=\"236\" y=\"57\" text-anchor=\"middle\" class=\"to\">≤</text><line x1=\"30\" y1=\"38\" x2=\"260\" y2=\"38\" class=\"m\"/><text x=\"42\" y=\"82\" text-anchor=\"start\" class=\"tn\">more than</text><text x=\"236\" y=\"82\" text-anchor=\"middle\" class=\"to\">&gt;</text><line x1=\"30\" y1=\"63\" x2=\"260\" y2=\"63\" class=\"m\"/><text x=\"42\" y=\"107\" text-anchor=\"start\" class=\"tn\">less than</text><text x=\"236\" y=\"107\" text-anchor=\"middle\" class=\"to\">&lt;</text><line x1=\"30\" y1=\"88\" x2=\"260\" y2=\"88\" class=\"m\"/></svg>",
      "cap": "Words first, symbols second"
    }
  ],
  "checks": [
    "After multiplying or dividing by a negative number, the sign has turned round; after adding or subtracting, it has not.",
    "Open circle and round bracket for $\\lt$ and $\\gt$, filled circle and square bracket for $\\le$ and $\\ge$, and always a round bracket at $\\infty$.",
    "One test value from inside the answer satisfies the original inequality, and one from outside does not.",
    "The final answer respects what $x$ may be: natural numbers, marks from 0 to 100, positive lengths or volumes."
  ],
  "life": {
    "examples": [
      {
        "title": "A whole-number limit",
        "q": "A lift can carry at most $544$ kg. A worker of mass $80$ kg rides with boxes of $24$ kg each. Find the greatest number of boxes.",
        "life": "A lift in India shows its maximum load both in persons and in kilograms. Indian lift ratings count 68 kg for each person, so a common notice reads 8 persons or 544 kg. A load over the limit is not allowed, however small the extra.",
        "solve": "The real thing says: the answer is the largest whole number that keeps the load within the limit, so round down. Prove it: $80 + 24n \\le 544$ gives $n \\le \\dfrac{464}{24} = \\dfrac{58}{3} \\approx 19.3$, so $n = 19$. Check: 19 boxes give $536$ kg, 20 boxes give $560$ kg.",
        "cap": "Total load must stay within the notice",
        "fig": "<svg viewBox=\"0 0 300 180\"><rect x=\"70\" y=\"14\" width=\"150\" height=\"150\" rx=\"4\" class=\"fs\"/><rect x=\"70\" y=\"14\" width=\"150\" height=\"150\" rx=\"4\" class=\"k\"/><rect x=\"100\" y=\"2\" width=\"90\" height=\"18\" rx=\"3\" class=\"fw\"/><rect x=\"100\" y=\"2\" width=\"90\" height=\"18\" rx=\"3\" class=\"k1\"/><text x=\"145\" y=\"15\" text-anchor=\"middle\" class=\"tr\">max 544 kg</text><circle cx=\"100\" cy=\"86\" r=\"9\" class=\"ink\"/><line x1=\"100\" y1=\"95\" x2=\"100\" y2=\"130\" class=\"k w3\"/><line x1=\"100\" y1=\"130\" x2=\"90\" y2=\"158\" class=\"k\"/><line x1=\"100\" y1=\"130\" x2=\"110\" y2=\"158\" class=\"k\"/><line x1=\"100\" y1=\"105\" x2=\"88\" y2=\"120\" class=\"k\"/><line x1=\"100\" y1=\"105\" x2=\"114\" y2=\"120\" class=\"k\"/><text x=\"100\" y=\"72\" text-anchor=\"middle\" class=\"tn\">80 kg</text><rect x=\"117\" y=\"134\" width=\"26\" height=\"26\" rx=\"2\" class=\"fo\"/><rect x=\"117\" y=\"134\" width=\"26\" height=\"26\" rx=\"2\" class=\"a\"/><rect x=\"147\" y=\"134\" width=\"26\" height=\"26\" rx=\"2\" class=\"fo\"/><rect x=\"147\" y=\"134\" width=\"26\" height=\"26\" rx=\"2\" class=\"a\"/><rect x=\"177\" y=\"134\" width=\"26\" height=\"26\" rx=\"2\" class=\"fo\"/><rect x=\"177\" y=\"134\" width=\"26\" height=\"26\" rx=\"2\" class=\"a\"/><rect x=\"132\" y=\"106\" width=\"26\" height=\"26\" rx=\"2\" class=\"fo\"/><rect x=\"132\" y=\"106\" width=\"26\" height=\"26\" rx=\"2\" class=\"a\"/><rect x=\"162\" y=\"106\" width=\"26\" height=\"26\" rx=\"2\" class=\"fo\"/><rect x=\"162\" y=\"106\" width=\"26\" height=\"26\" rx=\"2\" class=\"a\"/><text x=\"160\" y=\"98\" text-anchor=\"middle\" class=\"to\">n boxes</text><text x=\"145\" y=\"177\" text-anchor=\"middle\" class=\"to\">24 kg each</text><text x=\"255\" y=\"60\" text-anchor=\"middle\" class=\"tn\">80 + 24n</text><text x=\"255\" y=\"78\" text-anchor=\"middle\" class=\"tn\">≤ 544</text></svg>"
      },
      {
        "title": "Converting a range of temperatures",
        "q": "A medicine must be stored between $68^\\circ$F and $77^\\circ$F. Find the range in degrees Celsius, given $F = \\dfrac{9}{5}C + 32$.",
        "life": "A weather app can show the same temperatures in $^\\circ$C or in $^\\circ$F. A hotter day is hotter on both scales: the change of scale stretches and shifts the numbers but never swaps their order.",
        "solve": "The real thing says: convert both ends and keep the same order. Prove it: $68 \\lt \\dfrac{9}{5}C + 32 \\lt 77$. Subtract 32: $36 \\lt \\dfrac{9}{5}C \\lt 45$. Multiply by $\\dfrac{5}{9}$, a positive number, so the signs stay: $20 \\lt C \\lt 25$.",
        "cap": "Two scales on one thermometer keep the same order",
        "fig": "<svg viewBox=\"0 0 290 185\"><rect x=\"130\" y=\"10\" width=\"30\" height=\"140\" rx=\"14\" class=\"fw\"/><rect x=\"130\" y=\"10\" width=\"30\" height=\"140\" rx=\"14\" class=\"k1\"/><circle cx=\"145\" cy=\"160\" r=\"15\" class=\"pos\"/><rect x=\"140\" y=\"60\" width=\"10\" height=\"92\" class=\"pos\"/><line x1=\"122\" y1=\"78\" x2=\"168\" y2=\"78\" class=\"a\"/><text x=\"116\" y=\"82\" text-anchor=\"end\" class=\"tn\">68°F</text><text x=\"174\" y=\"82\" text-anchor=\"start\" class=\"to\">20°C</text><line x1=\"122\" y1=\"42\" x2=\"168\" y2=\"42\" class=\"a\"/><text x=\"116\" y=\"46\" text-anchor=\"end\" class=\"tn\">77°F</text><text x=\"174\" y=\"46\" text-anchor=\"start\" class=\"to\">25°C</text><text x=\"60\" y=\"20\" text-anchor=\"middle\" class=\"tn\">°F</text><text x=\"230\" y=\"20\" text-anchor=\"middle\" class=\"to\">°C</text><text x=\"240\" y=\"100\" text-anchor=\"middle\" class=\"ts\">store</text><text x=\"240\" y=\"113\" text-anchor=\"middle\" class=\"ts\">between</text></svg>"
      },
      {
        "title": "Dividing by a negative number",
        "q": "Solve $-2x \\gt 8$ and show the solution on the number line.",
        "life": "On a winter morning, $-5^\\circ$C is colder than $-2^\\circ$C, even though 5 is more than 2. Putting a minus sign in front of two numbers turns their order round.",
        "solve": "The real thing says: dividing by a negative number swaps the order, so the sign must turn round. Prove it: divide both sides by $-2$ and reverse: $x \\lt -4$, an open circle at $-4$ with a ray to the left. Check: $x = -5$ gives $10 \\gt 8$ ✓, and $x = 0$ gives $0 \\gt 8$ ✗.",
        "cap": "−5 is below −2 on the thermometer",
        "fig": "<svg viewBox=\"0 0 290 125\"><line x1=\"10\" y1=\"70\" x2=\"280\" y2=\"70\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"12\" y1=\"70\" x2=\"8\" y2=\"70\" class=\"k1\"/><line x1=\"18\" y1=\"65\" x2=\"18\" y2=\"75\" class=\"k1\"/><text x=\"18\" y=\"89\" text-anchor=\"middle\" class=\"ts\">−6</text><line x1=\"38.5\" y1=\"65\" x2=\"38.5\" y2=\"75\" class=\"k1\"/><text x=\"38.5\" y=\"89\" text-anchor=\"middle\" class=\"ts\">−5</text><line x1=\"59\" y1=\"65\" x2=\"59\" y2=\"75\" class=\"k1\"/><text x=\"59\" y=\"89\" text-anchor=\"middle\" class=\"ts\">−4</text><line x1=\"79.5\" y1=\"65\" x2=\"79.5\" y2=\"75\" class=\"k1\"/><text x=\"79.5\" y=\"89\" text-anchor=\"middle\" class=\"ts\">−3</text><line x1=\"100\" y1=\"65\" x2=\"100\" y2=\"75\" class=\"k1\"/><text x=\"100\" y=\"89\" text-anchor=\"middle\" class=\"ts\">−2</text><line x1=\"120.5\" y1=\"65\" x2=\"120.5\" y2=\"75\" class=\"k1\"/><text x=\"120.5\" y=\"89\" text-anchor=\"middle\" class=\"ts\">−1</text><line x1=\"141\" y1=\"65\" x2=\"141\" y2=\"75\" class=\"k1\"/><text x=\"141\" y=\"89\" text-anchor=\"middle\" class=\"ts\">0</text><line x1=\"161.5\" y1=\"65\" x2=\"161.5\" y2=\"75\" class=\"k1\"/><text x=\"161.5\" y=\"89\" text-anchor=\"middle\" class=\"ts\">1</text><line x1=\"182\" y1=\"65\" x2=\"182\" y2=\"75\" class=\"k1\"/><text x=\"182\" y=\"89\" text-anchor=\"middle\" class=\"ts\">2</text><line x1=\"202.5\" y1=\"65\" x2=\"202.5\" y2=\"75\" class=\"k1\"/><text x=\"202.5\" y=\"89\" text-anchor=\"middle\" class=\"ts\">3</text><line x1=\"223\" y1=\"65\" x2=\"223\" y2=\"75\" class=\"k1\"/><text x=\"223\" y=\"89\" text-anchor=\"middle\" class=\"ts\">4</text><line x1=\"243.5\" y1=\"65\" x2=\"243.5\" y2=\"75\" class=\"k1\"/><text x=\"243.5\" y=\"89\" text-anchor=\"middle\" class=\"ts\">5</text><line x1=\"264\" y1=\"65\" x2=\"264\" y2=\"75\" class=\"k1\"/><text x=\"264\" y=\"89\" text-anchor=\"middle\" class=\"ts\">6</text><circle cx=\"38.5\" cy=\"70\" r=\"5\" class=\"ink\"/><circle cx=\"100\" cy=\"70\" r=\"5\" class=\"ink\"/><text x=\"38.5\" y=\"50\" text-anchor=\"middle\" class=\"tn\">−5 °C</text><text x=\"100\" y=\"50\" text-anchor=\"middle\" class=\"tn\">−2 °C</text><circle cx=\"182\" cy=\"70\" r=\"5\" class=\"dot\"/><circle cx=\"243.5\" cy=\"70\" r=\"5\" class=\"dot\"/><text x=\"212.8\" y=\"50\" text-anchor=\"middle\" class=\"to\">2 &lt; 5</text><text x=\"69.3\" y=\"30\" text-anchor=\"middle\" class=\"tn\">−5 &lt; −2: colder</text><text x=\"145\" y=\"114\" text-anchor=\"middle\" class=\"ts\">a minus sign turns the order round</text></svg>"
      }
    ]
  }
};
