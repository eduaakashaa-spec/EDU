/* Maths Studio (Class 12), Chapter 10 Vector Algebra: Thinking lab (drawn by static/js/studio_think.js; shape in tools/studio_think/check.js). */
window.TK = {
  "studio": "maths12",
  "id": "ch10",
  "model": {
    "name": "Arrows first, then pick the product",
    "idea": "Every question in this chapter is about arrows: how long they are, which way they point and how they combine. Turn the points into vectors, sketch the arrows, decide whether the question wants a number (dot product) or a vector or an area (cross product), work in components, then check with the picture.",
    "steps": [
      {
        "k": "Turn points into vectors",
        "ask": "Which arrows does the question really talk about, and from which point to which?",
        "tip": "Head minus tail: $\\overrightarrow{AB} = \\vec{b} - \\vec{a}$. Name every vector before you use it."
      },
      {
        "k": "Sketch the arrows",
        "ask": "Can I draw them head to tail (for a sum) or tail to tail (for an angle)?",
        "tip": "A rough sketch tells you whether an answer should be positive, zero or negative, long or short."
      },
      {
        "k": "Choose the product",
        "ask": "Does the question want an angle, a projection or a right angle, or does it want an area, a perpendicular direction or a parallel test?",
        "tip": "Angle, projection, perpendicular: dot product, which goes with $\\cos\\theta$. Area, normal direction, parallel: cross product, which goes with $\\sin\\theta$."
      },
      {
        "k": "Work in components",
        "ask": "Have I written every vector as $x\\hat{i} + y\\hat{j} + z\\hat{k}$?",
        "tip": "Components turn geometry into arithmetic. In a cross product, keep the minus sign in front of the $\\hat{j}$ term."
      },
      {
        "k": "Check it",
        "ask": "Is my dot product a number and my cross product a vector? Does the answer fit the sketch?",
        "tip": "Dot your $\\vec{a}\\times\\vec{b}$ with $\\vec{a}$ and with $\\vec{b}$: both must give $0$."
      }
    ],
    "cues": [
      [
        "angle between two vectors",
        "dot product: $\\cos\\theta = \\dfrac{\\vec{a}\\cdot\\vec{b}}{|\\vec{a}||\\vec{b}|}$"
      ],
      [
        "a vector perpendicular to both $\\vec{a}$ and $\\vec{b}$",
        "cross product; for a unit vector divide by its length, and remember both signs $\\pm$"
      ],
      [
        "area of a triangle or a parallelogram",
        "$\\dfrac{1}{2}|\\vec{a}\\times\\vec{b}|$ or $|\\vec{a}\\times\\vec{b}|$, with both sides drawn from the same vertex"
      ],
      [
        "$|\\vec{a} + \\vec{b}|$ is given, or $\\vec{a} + \\vec{b} + \\vec{c} = \\vec{0}$",
        "dot the expression with itself: $|\\vec{v}|^2 = \\vec{v}\\cdot\\vec{v}$"
      ],
      [
        "three points are collinear",
        "two vectors that share a point must be multiples: $\\overrightarrow{AB} = \\lambda\\overrightarrow{BC}$"
      ],
      [
        "a point divides a join in the ratio $m : n$",
        "section formula $\\dfrac{m\\vec{b} + n\\vec{a}}{m + n}$: $m$ goes with the far end $\\vec{b}$"
      ]
    ],
    "fig": "<svg viewBox=\"0 0 300 200\"><path d=\"M40 160 L190 160 L250 70 L100 70 Z\" class=\"fs\"/><path d=\"M190 160 L250 70 L100 70\" class=\"m d\"/><line x1=\"100\" y1=\"70\" x2=\"100\" y2=\"160\" class=\"m d\"/><path d=\"M93 160 L93 153 L100 153\" class=\"k1\"/><line x1=\"40\" y1=\"160\" x2=\"100\" y2=\"70\" class=\"k\" marker-end=\"url(#ar)\"/><line x1=\"40\" y1=\"160\" x2=\"190\" y2=\"160\" class=\"k\" marker-end=\"url(#ar)\"/><path d=\"M60 160 A20 20 0 0 0 51.1 143.4\" class=\"k1\"/><text x=\"69\" y=\"148\" text-anchor=\"middle\" class=\"tn\">θ</text><line x1=\"40\" y1=\"174\" x2=\"100\" y2=\"174\" class=\"a w3\"/><text x=\"70\" y=\"192\" text-anchor=\"middle\" class=\"to\">|a| cos θ</text><text x=\"58\" y=\"112\" text-anchor=\"end\" class=\"tn\">a</text><text x=\"150\" y=\"178\" text-anchor=\"middle\" class=\"tn\">b</text><text x=\"158\" y=\"122\" text-anchor=\"middle\" class=\"tn\">area = |a × b|</text><text x=\"20\" y=\"24\" text-anchor=\"start\" class=\"to\">Dot: cos θ, a number (the shadow)</text><text x=\"20\" y=\"44\" text-anchor=\"start\" class=\"tn\">Cross: sin θ, a vector (the area)</text></svg>",
    "cap": "Dot product: the shadow, a number. Cross product: the area, the length of a vector."
  },
  "critical": [
    {
      "type": "why",
      "q": "Why can you not find the angle between two vectors from $|\\vec{a}\\times\\vec{b}|$ alone, when you can from $\\vec{a}\\cdot\\vec{b}$?",
      "hint": "Compare $\\sin\\theta$ and $\\sin(180^\\circ - \\theta)$. Then compare $\\cos\\theta$ and $\\cos(180^\\circ - \\theta)$.",
      "answer": "$|\\vec{a}\\times\\vec{b}| = |\\vec{a}||\\vec{b}|\\sin\\theta$ gives only $\\sin\\theta$, and an acute angle $\\theta$ and the obtuse angle $180^\\circ - \\theta$ have the same sine. So the cross product cannot tell them apart. The dot product gives $\\cos\\theta$, which is positive for an acute angle and negative for an obtuse one, so it fixes the angle exactly.",
      "fig": "<svg viewBox=\"0 0 300 150\"><line x1=\"80\" y1=\"64.9\" x2=\"220\" y2=\"64.9\" class=\"m d\"/><line x1=\"150\" y1=\"130\" x2=\"250\" y2=\"130\" class=\"k\" marker-end=\"url(#ar)\"/><line x1=\"150\" y1=\"130\" x2=\"204.6\" y2=\"64.9\" class=\"k\" marker-end=\"url(#ar)\"/><line x1=\"150\" y1=\"130\" x2=\"95.4\" y2=\"64.9\" class=\"a\" marker-end=\"url(#ao)\"/><path d=\"M168 130 A18 18 0 0 0 161.6 116.2\" class=\"k1\"/><text x=\"176\" y=\"120\" text-anchor=\"middle\" class=\"tn\">θ</text><path d=\"M194 130 A44 44 0 0 0 121.7 96.3\" class=\"a\"/><text x=\"141\" y=\"79\" text-anchor=\"middle\" class=\"to\">180° − θ</text><text x=\"244\" y=\"147\" text-anchor=\"middle\" class=\"tn\">b</text><text x=\"211\" y=\"60\" text-anchor=\"start\" class=\"tn\">a</text><text x=\"89\" y=\"60\" text-anchor=\"end\" class=\"to\">a′</text></svg>",
      "cap": "One vector at θ to b, another at 180° − θ to b"
    },
    {
      "type": "flaw",
      "q": "A student writes: \"$\\vec{a}\\cdot\\vec{b} = \\vec{a}\\cdot\\vec{c}$ and $\\vec{a} \\ne \\vec{0}$, so I can cancel $\\vec{a}$ and get $\\vec{b} = \\vec{c}$.\" Where is the flaw?",
      "hint": "Move everything to one side: what does $\\vec{a}\\cdot(\\vec{b} - \\vec{c}) = 0$ really say about $\\vec{b} - \\vec{c}$? Try $\\vec{a} = \\hat{i}$.",
      "answer": "There is no division by a vector, so nothing can be cancelled. The equation only says $\\vec{a}\\cdot(\\vec{b} - \\vec{c}) = 0$, that is, $\\vec{b} - \\vec{c}$ is zero or perpendicular to $\\vec{a}$. For example, with $\\vec{a} = \\hat{i}$, $\\vec{b} = \\hat{j}$ and $\\vec{c} = \\hat{k}$, both dot products are $0$, but $\\vec{b} \\ne \\vec{c}$."
    },
    {
      "type": "predict",
      "q": "Two vectors keep their lengths while the angle $\\theta$ between them grows from $0^\\circ$ to $180^\\circ$. Predict how $\\vec{a}\\cdot\\vec{b}$ and $|\\vec{a}\\times\\vec{b}|$ change. Where is each one largest?",
      "hint": "One goes with $\\cos\\theta$ and the other with $\\sin\\theta$. Picture the parallelogram the two vectors make as it opens up and closes again.",
      "answer": "$\\vec{a}\\cdot\\vec{b} = |\\vec{a}||\\vec{b}|\\cos\\theta$ falls steadily from $|\\vec{a}||\\vec{b}|$ at $0^\\circ$, through $0$ at $90^\\circ$, to $-|\\vec{a}||\\vec{b}|$ at $180^\\circ$, so it is largest at $0^\\circ$. $|\\vec{a}\\times\\vec{b}| = |\\vec{a}||\\vec{b}|\\sin\\theta$ is the area of the parallelogram: it is $0$ when the vectors are parallel, grows to its largest value $|\\vec{a}||\\vec{b}|$ at $90^\\circ$, then shrinks back to $0$ at $180^\\circ$.",
      "fig": "<svg viewBox=\"0 0 290 160\"><path d=\"M220 125 A75 75 0 0 0 70 125\" class=\"m d\"/><line x1=\"145\" y1=\"125\" x2=\"255\" y2=\"125\" class=\"k\" marker-end=\"url(#ar)\"/><line x1=\"145\" y1=\"125\" x2=\"210\" y2=\"87.5\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"145\" y1=\"125\" x2=\"145\" y2=\"50\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"145\" y1=\"125\" x2=\"80\" y2=\"87.5\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"250\" y=\"143\" text-anchor=\"middle\" class=\"tn\">b</text><text x=\"216\" y=\"82\" text-anchor=\"start\" class=\"tn\">θ = 30°</text><text x=\"152\" y=\"44\" text-anchor=\"start\" class=\"tn\">θ = 90°</text><text x=\"74\" y=\"82\" text-anchor=\"end\" class=\"tn\">θ = 150°</text><text x=\"145\" y=\"152\" text-anchor=\"middle\" class=\"ts\">a keeps its length as θ grows</text></svg>",
      "cap": "b stays fixed while a swings round, keeping its length"
    },
    {
      "type": "whatif",
      "q": "What happens if you swap the order of the two vectors in (a) the cross product, $\\vec{b}\\times\\vec{a}$ instead of $\\vec{a}\\times\\vec{b}$, and (b) the projection, $\\vec{b}$ on $\\vec{a}$ instead of $\\vec{a}$ on $\\vec{b}$?",
      "hint": "For (a), use the right-hand rule: curl your fingers the other way. For (b), write both projections as fractions and compare the denominators.",
      "answer": "(a) $\\vec{b}\\times\\vec{a} = -(\\vec{a}\\times\\vec{b})$: the same length, but the right-hand rule now points the thumb the opposite way. (b) The projection of $\\vec{a}$ on $\\vec{b}$ is $\\dfrac{\\vec{a}\\cdot\\vec{b}}{|\\vec{b}|}$ and that of $\\vec{b}$ on $\\vec{a}$ is $\\dfrac{\\vec{a}\\cdot\\vec{b}}{|\\vec{a}|}$. The tops are equal but the bottoms differ, so the two projections are equal only when $|\\vec{a}| = |\\vec{b}|$ or $\\vec{a}\\cdot\\vec{b} = 0$.",
      "fig": "<svg viewBox=\"0 0 290 185\"><path d=\"M40 150 L190 150 L250 105 L100 105 Z\" class=\"fs\"/><path d=\"M40 150 L190 150 L250 105 L100 105 Z\" class=\"k1\"/><line x1=\"110\" y1=\"135\" x2=\"200\" y2=\"135\" class=\"k\" marker-end=\"url(#ar)\"/><line x1=\"110\" y1=\"135\" x2=\"175\" y2=\"112\" class=\"k\" marker-end=\"url(#ar)\"/><line x1=\"110\" y1=\"135\" x2=\"110\" y2=\"30\" class=\"a\" marker-end=\"url(#ao)\"/><path d=\"M88 64 C92 80 128 80 134 64\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"140\" y=\"74\" text-anchor=\"start\" class=\"ts\">fingers curl from a to b</text><text x=\"118\" y=\"36\" text-anchor=\"start\" class=\"to\">a × b (thumb)</text><text x=\"196\" y=\"128\" text-anchor=\"start\" class=\"tn\">a</text><text x=\"178\" y=\"106\" text-anchor=\"start\" class=\"tn\">b</text><text x=\"145\" y=\"176\" text-anchor=\"middle\" class=\"ts\">What happens for b × a?</text></svg>",
      "cap": "The right-hand rule for a × b. Now try b × a."
    },
    {
      "type": "compare",
      "q": "Compare \"collinear vectors\" with \"collinear points\". If $\\overrightarrow{AB}$ is parallel to $\\overrightarrow{CD}$, are $A$, $B$, $C$, $D$ on one line? What extra fact proves that $A$, $B$, $C$ are collinear?",
      "hint": "Can two parallel arrows lie on two different lines? What do $\\overrightarrow{AB}$ and $\\overrightarrow{BC}$ have that $\\overrightarrow{AB}$ and $\\overrightarrow{CD}$ may not?",
      "answer": "Collinear (parallel) vectors only point along the same direction; they may sit on two different parallel lines, like the opposite sides of a rectangle. So $\\overrightarrow{AB} \\parallel \\overrightarrow{CD}$ does not put the four points on one line. For points, use two vectors that share a point: if $\\overrightarrow{AB} = \\lambda\\overrightarrow{BC}$, the two segments are parallel and both pass through $B$, so they lie on the same line and $A$, $B$, $C$ are collinear.",
      "fig": "<svg viewBox=\"0 0 290 170\"><line x1=\"5\" y1=\"98.3\" x2=\"285\" y2=\"5\" class=\"m d\"/><line x1=\"60\" y1=\"158.3\" x2=\"285\" y2=\"83.3\" class=\"m d\"/><line x1=\"30\" y1=\"90\" x2=\"120\" y2=\"60\" class=\"k\" marker-end=\"url(#ar)\"/><line x1=\"160\" y1=\"125\" x2=\"250\" y2=\"95\" class=\"k\" marker-end=\"url(#ar)\"/><circle cx=\"30\" cy=\"90\" r=\"3.5\" class=\"dot\"/><text x=\"28\" y=\"108\" text-anchor=\"middle\" class=\"tn\">A</text><circle cx=\"120\" cy=\"60\" r=\"3.5\" class=\"dot\"/><text x=\"122\" y=\"78\" text-anchor=\"middle\" class=\"tn\">B</text><circle cx=\"160\" cy=\"125\" r=\"3.5\" class=\"dot\"/><text x=\"158\" y=\"143\" text-anchor=\"middle\" class=\"tn\">C</text><circle cx=\"250\" cy=\"95\" r=\"3.5\" class=\"dot\"/><text x=\"252\" y=\"113\" text-anchor=\"middle\" class=\"tn\">D</text></svg>",
      "cap": "AB is parallel to CD. Are all four points on one line?"
    },
    {
      "type": "why",
      "q": "In the section formula $\\vec{r} = \\dfrac{m\\vec{b} + n\\vec{a}}{m + n}$ for $AR : RB = m : n$, why does $m$ multiply $\\vec{b}$ and not $\\vec{a}$?",
      "hint": "If $m$ is bigger than $n$, is $R$ nearer to $A$ or to $B$? Start from $\\vec{r} = \\vec{a} + \\overrightarrow{AR}$.",
      "answer": "$R$ lies $\\dfrac{m}{m + n}$ of the way from $A$ to $B$, so $\\vec{r} = \\vec{a} + \\dfrac{m}{m + n}(\\vec{b} - \\vec{a}) = \\dfrac{n\\vec{a} + m\\vec{b}}{m + n}$. When $m$ is large, $AR$ is long and $R$ is close to $B$, so $\\vec{b}$ must get the bigger weight, which is $m$. It works like a see-saw: the point is pulled towards the end with the larger weight.",
      "fig": "<svg viewBox=\"0 0 290 182\"><line x1=\"40\" y1=\"50\" x2=\"250\" y2=\"50\" class=\"k\"/><line x1=\"145\" y1=\"160\" x2=\"40\" y2=\"50\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"145\" y1=\"160\" x2=\"250\" y2=\"50\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"145\" y1=\"160\" x2=\"180\" y2=\"50\" class=\"a\" marker-end=\"url(#ao)\"/><circle cx=\"40\" cy=\"50\" r=\"3.5\" class=\"dot\"/><text x=\"40\" y=\"40\" text-anchor=\"middle\" class=\"tn\">A</text><circle cx=\"250\" cy=\"50\" r=\"3.5\" class=\"dot\"/><text x=\"250\" y=\"40\" text-anchor=\"middle\" class=\"tn\">B</text><circle cx=\"180\" cy=\"50\" r=\"3.5\" class=\"dot\"/><text x=\"180\" y=\"40\" text-anchor=\"middle\" class=\"to\">R</text><circle cx=\"145\" cy=\"160\" r=\"3.5\" class=\"dot\"/><text x=\"145\" y=\"174\" text-anchor=\"middle\" class=\"tn\">O</text><text x=\"110\" y=\"68\" text-anchor=\"middle\" class=\"tn\">m</text><text x=\"215\" y=\"68\" text-anchor=\"middle\" class=\"tn\">n</text><text x=\"84\" y=\"108\" text-anchor=\"end\" class=\"tn\">a</text><text x=\"206\" y=\"108\" text-anchor=\"start\" class=\"tn\">b</text><text x=\"171\" y=\"100\" text-anchor=\"start\" class=\"to\">r</text><text x=\"145\" y=\"22\" text-anchor=\"middle\" class=\"tn\">AR : RB = m : n</text></svg>",
      "cap": "R divides AB so that AR : RB = m : n"
    },
    {
      "type": "real",
      "q": "You pull a trolley bag by its tilted handle along a flat floor. Why does only part of your pull move the bag forward, and which vector idea measures that part?",
      "hint": "Split the pull into a part along the floor and a part straight up. Which part points along the motion?",
      "answer": "The pull along the handle has a part along the floor and a part straight up. Only the part along the floor drags the bag forward; the upward part just takes some weight off the wheels. The forward part is the projection of the pull $\\vec{F}$ on the direction of motion $\\hat{d}$, that is, $\\vec{F}\\cdot\\hat{d} = |\\vec{F}|\\cos\\theta$, where $\\theta$ is the angle between the handle and the floor. A lower handle (smaller $\\theta$) wastes less of the pull.",
      "fig": "<svg viewBox=\"0 0 290 180\"><line x1=\"10\" y1=\"155\" x2=\"280\" y2=\"155\" class=\"k1\"/><rect x=\"30\" y=\"100\" width=\"60\" height=\"48\" rx=\"6\" class=\"fn\"/><rect x=\"30\" y=\"100\" width=\"60\" height=\"48\" rx=\"6\" class=\"k1\"/><circle cx=\"42\" cy=\"150\" r=\"5\" class=\"fw\"/><circle cx=\"42\" cy=\"150\" r=\"5\" class=\"k1\"/><circle cx=\"78\" cy=\"150\" r=\"5\" class=\"fw\"/><circle cx=\"78\" cy=\"150\" r=\"5\" class=\"k1\"/><line x1=\"90\" y1=\"104\" x2=\"150\" y2=\"54\" class=\"k w3\"/><line x1=\"150\" y1=\"54\" x2=\"200\" y2=\"12\" class=\"k\" marker-end=\"url(#ar)\"/><text x=\"206\" y=\"18\" text-anchor=\"start\" class=\"tn\">F</text><line x1=\"90\" y1=\"104\" x2=\"145\" y2=\"104\" class=\"m d\"/><path d=\"M112 104 A22 22 0 0 0 106.9 89.9\" class=\"k1\"/><text x=\"122\" y=\"97\" text-anchor=\"middle\" class=\"tn\">θ</text><line x1=\"160\" y1=\"170\" x2=\"260\" y2=\"170\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"210\" y=\"165\" text-anchor=\"middle\" class=\"ts\">motion</text></svg>",
      "cap": "The pull acts along the handle; the bag moves along the floor"
    },
    {
      "type": "whatif",
      "q": "What if $|\\vec{a} + \\vec{b}| = |\\vec{a} - \\vec{b}|$ for two non-zero vectors? What must be true about $\\vec{a}$ and $\\vec{b}$, and what does it say about the parallelogram on them?",
      "hint": "Square both sides, using $|\\vec{v}|^2 = \\vec{v}\\cdot\\vec{v}$. The two diagonals of the parallelogram are $\\vec{a} + \\vec{b}$ and $\\vec{a} - \\vec{b}$.",
      "answer": "Squaring: $|\\vec{a}|^2 + 2\\vec{a}\\cdot\\vec{b} + |\\vec{b}|^2 = |\\vec{a}|^2 - 2\\vec{a}\\cdot\\vec{b} + |\\vec{b}|^2$, so $4\\vec{a}\\cdot\\vec{b} = 0$ and $\\vec{a} \\perp \\vec{b}$. The diagonals of the parallelogram are $\\vec{a} + \\vec{b}$ and $\\vec{a} - \\vec{b}$, so the condition says the diagonals are equal. A parallelogram with equal diagonals has a right angle: it is a rectangle.",
      "fig": "<svg viewBox=\"0 0 290 170\"><path d=\"M50 140 L180 140 L230 50 L100 50 Z\" class=\"fs\"/><path d=\"M180 140 L230 50 L100 50\" class=\"m d\"/><line x1=\"50\" y1=\"140\" x2=\"180\" y2=\"140\" class=\"k\" marker-end=\"url(#ar)\"/><line x1=\"50\" y1=\"140\" x2=\"100\" y2=\"50\" class=\"k\" marker-end=\"url(#ar)\"/><line x1=\"50\" y1=\"140\" x2=\"230\" y2=\"50\" class=\"a\" marker-end=\"url(#ao)\"/><line x1=\"100\" y1=\"50\" x2=\"180\" y2=\"140\" class=\"g\" marker-end=\"url(#ag)\"/><text x=\"115\" y=\"158\" text-anchor=\"middle\" class=\"tn\">a</text><text x=\"66\" y=\"92\" text-anchor=\"end\" class=\"tn\">b</text><text x=\"200\" y=\"42\" text-anchor=\"end\" class=\"to\">a + b</text><text x=\"150\" y=\"128\" text-anchor=\"end\" class=\"tg\">a − b</text></svg>",
      "cap": "The two diagonals of the parallelogram on a and b"
    }
  ],
  "worked": [
    {
      "title": "Area and a normal from one cross product",
      "level": "Board 3 marks",
      "q": "The vertices of a triangle are $A(1, 1, 2)$, $B(2, 3, 5)$ and $C(1, 5, 5)$. Find the area of triangle $ABC$ and the unit vectors perpendicular to its plane.",
      "hard": "Two questions in one, and students often make two vectors that do not start at the same vertex, or drop the minus sign of the $\\hat{j}$ term.",
      "steps": [
        {
          "move": "Read",
          "think": "Area of a triangle and a direction perpendicular to its plane. Both are cross product jobs, so one cross product should answer both parts.",
          "write": "Area $= \\dfrac{1}{2}|\\overrightarrow{AB}\\times\\overrightarrow{AC}|$, normal along $\\overrightarrow{AB}\\times\\overrightarrow{AC}$."
        },
        {
          "move": "Picture",
          "think": "I need two sides from the same corner. Take $A$ as the common tail: $\\overrightarrow{AB}$ and $\\overrightarrow{AC}$. Head minus tail each time.",
          "write": "$\\overrightarrow{AB} = \\hat{i} + 2\\hat{j} + 3\\hat{k}$, $\\overrightarrow{AC} = 0\\hat{i} + 4\\hat{j} + 3\\hat{k}$",
          "fig": "<svg viewBox=\"0 0 290 200\"><line x1=\"80\" y1=\"160\" x2=\"53.6\" y2=\"179.8\" class=\"m\" marker-end=\"url(#am)\"/><line x1=\"80\" y1=\"160\" x2=\"270\" y2=\"160\" class=\"m\" marker-end=\"url(#am)\"/><line x1=\"80\" y1=\"160\" x2=\"80\" y2=\"75\" class=\"m\" marker-end=\"url(#am)\"/><text x=\"49.6\" y=\"191.8\" text-anchor=\"end\" class=\"ts\">x</text><text x=\"272\" y=\"174\" text-anchor=\"start\" class=\"ts\">y</text><text x=\"87\" y=\"79\" text-anchor=\"start\" class=\"ts\">z</text><path d=\"M92.3 123.3 L126.6 64.5 L180.3 57.3 Z\" class=\"fo\"/><path d=\"M92.3 123.3 L126.6 64.5 L180.3 57.3 Z\" class=\"k\"/><circle cx=\"92.3\" cy=\"123.3\" r=\"3.5\" class=\"dot\"/><text x=\"98.3\" y=\"141.3\" text-anchor=\"start\" class=\"tn\">A(1, 1, 2)</text><circle cx=\"126.6\" cy=\"64.5\" r=\"3.5\" class=\"dot\"/><text x=\"118.6\" y=\"58.5\" text-anchor=\"end\" class=\"tn\">B(2, 3, 5)</text><circle cx=\"180.3\" cy=\"57.3\" r=\"3.5\" class=\"dot\"/><text x=\"188.3\" y=\"61.3\" text-anchor=\"start\" class=\"tn\">C(1, 5, 5)</text><line x1=\"92.3\" y1=\"123.3\" x2=\"126.6\" y2=\"64.5\" class=\"a\" marker-end=\"url(#ao)\"/><line x1=\"92.3\" y1=\"123.3\" x2=\"180.3\" y2=\"57.3\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"101\" y=\"100\" text-anchor=\"end\" class=\"to\">AB</text><text x=\"150\" y=\"98\" text-anchor=\"start\" class=\"to\">AC</text></svg>",
          "cap": "Both sides start from the same vertex A"
        },
        {
          "move": "Do",
          "think": "Expand the determinant along the first row. The middle term carries a minus sign.",
          "write": "$\\overrightarrow{AB}\\times\\overrightarrow{AC} = \\begin{vmatrix} \\hat{i} & \\hat{j} & \\hat{k} \\\\ 1 & 2 & 3 \\\\ 0 & 4 & 3 \\end{vmatrix} = (6 - 12)\\hat{i} - (3 - 0)\\hat{j} + (4 - 0)\\hat{k} = -6\\hat{i} - 3\\hat{j} + 4\\hat{k}$"
        },
        {
          "move": "Do",
          "think": "Its length gives the parallelogram, so halve it for the triangle. Dividing the vector by its length gives a unit normal, and the opposite vector is also a unit normal.",
          "write": "$|\\overrightarrow{AB}\\times\\overrightarrow{AC}| = \\sqrt{36 + 9 + 16} = \\sqrt{61}$, area $= \\dfrac{\\sqrt{61}}{2}$, unit normals $\\pm\\dfrac{1}{\\sqrt{61}}(-6\\hat{i} - 3\\hat{j} + 4\\hat{k})$",
          "fig": "<svg viewBox=\"0 0 290 200\"><line x1=\"80\" y1=\"160\" x2=\"53.6\" y2=\"179.8\" class=\"m\" marker-end=\"url(#am)\"/><line x1=\"80\" y1=\"160\" x2=\"270\" y2=\"160\" class=\"m\" marker-end=\"url(#am)\"/><line x1=\"80\" y1=\"160\" x2=\"80\" y2=\"75\" class=\"m\" marker-end=\"url(#am)\"/><text x=\"49.6\" y=\"191.8\" text-anchor=\"end\" class=\"ts\">x</text><text x=\"272\" y=\"174\" text-anchor=\"start\" class=\"ts\">y</text><text x=\"87\" y=\"79\" text-anchor=\"start\" class=\"ts\">z</text><path d=\"M92.3 123.3 L126.6 64.5 L180.3 57.3 Z\" class=\"fo\"/><path d=\"M92.3 123.3 L126.6 64.5 L180.3 57.3 Z\" class=\"k\"/><circle cx=\"92.3\" cy=\"123.3\" r=\"3.5\" class=\"dot\"/><text x=\"98.3\" y=\"141.3\" text-anchor=\"start\" class=\"tn\">A(1, 1, 2)</text><circle cx=\"126.6\" cy=\"64.5\" r=\"3.5\" class=\"dot\"/><text x=\"118.6\" y=\"58.5\" text-anchor=\"end\" class=\"tn\">B(2, 3, 5)</text><circle cx=\"180.3\" cy=\"57.3\" r=\"3.5\" class=\"dot\"/><text x=\"188.3\" y=\"61.3\" text-anchor=\"start\" class=\"tn\">C(1, 5, 5)</text><line x1=\"133.1\" y1=\"81.7\" x2=\"130.1\" y2=\"29.7\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"137.1\" y=\"22\" text-anchor=\"start\" class=\"to\">n = −6i − 3j + 4k</text><text x=\"232\" y=\"140\" text-anchor=\"middle\" class=\"tg\">area = √61 / 2</text></svg>",
          "cap": "One cross product: its length is twice the area, its direction is the normal"
        },
        {
          "move": "Check",
          "think": "A normal must be perpendicular to both sides. Dot it with each.",
          "write": "$(-6)(1) + (-3)(2) + (4)(3) = 0$ and $(-6)(0) + (-3)(4) + (4)(3) = 0$ ✓"
        }
      ],
      "answer": "Area $= \\dfrac{\\sqrt{61}}{2}$ square units (about $3.9$). The unit vectors perpendicular to the plane are $\\pm\\dfrac{1}{\\sqrt{61}}(-6\\hat{i} - 3\\hat{j} + 4\\hat{k})$.",
      "carry": "Take both sides from the same vertex. One cross product gives the area (its length) and the normal (its direction), and dotting it back with both sides checks your arithmetic.",
      "fig": "<svg viewBox=\"0 0 290 200\"><line x1=\"80\" y1=\"160\" x2=\"53.6\" y2=\"179.8\" class=\"m\" marker-end=\"url(#am)\"/><line x1=\"80\" y1=\"160\" x2=\"270\" y2=\"160\" class=\"m\" marker-end=\"url(#am)\"/><line x1=\"80\" y1=\"160\" x2=\"80\" y2=\"75\" class=\"m\" marker-end=\"url(#am)\"/><text x=\"49.6\" y=\"191.8\" text-anchor=\"end\" class=\"ts\">x</text><text x=\"272\" y=\"174\" text-anchor=\"start\" class=\"ts\">y</text><text x=\"87\" y=\"79\" text-anchor=\"start\" class=\"ts\">z</text><path d=\"M92.3 123.3 L126.6 64.5 L180.3 57.3 Z\" class=\"fo\"/><path d=\"M92.3 123.3 L126.6 64.5 L180.3 57.3 Z\" class=\"k\"/><circle cx=\"92.3\" cy=\"123.3\" r=\"3.5\" class=\"dot\"/><text x=\"98.3\" y=\"141.3\" text-anchor=\"start\" class=\"tn\">A(1, 1, 2)</text><circle cx=\"126.6\" cy=\"64.5\" r=\"3.5\" class=\"dot\"/><text x=\"118.6\" y=\"58.5\" text-anchor=\"end\" class=\"tn\">B(2, 3, 5)</text><circle cx=\"180.3\" cy=\"57.3\" r=\"3.5\" class=\"dot\"/><text x=\"188.3\" y=\"61.3\" text-anchor=\"start\" class=\"tn\">C(1, 5, 5)</text></svg>",
      "cap": "The triangle ABC in space"
    },
    {
      "title": "The angle in a semicircle, by vectors",
      "level": "Board 3 marks (proof)",
      "q": "Using vectors, prove that the angle in a semicircle is a right angle.",
      "hard": "There are no numbers, so students do not know where to start. The key choices are where to put the origin and which test to use for a right angle.",
      "steps": [
        {
          "move": "Read",
          "think": "Let $AB$ be a diameter and $P$ any point on the circle. I must show $\\angle APB = 90^\\circ$. A right angle means a dot product of zero.",
          "write": "To show: $\\overrightarrow{PA}\\cdot\\overrightarrow{PB} = 0$."
        },
        {
          "move": "Picture",
          "think": "Put the origin at the centre $O$. Then $A$ and $B$ are opposite ends of the diameter, so their position vectors are negatives of each other, and $P$ is at the same distance as $A$.",
          "write": "$\\overrightarrow{OA} = -\\vec{a}$, $\\overrightarrow{OB} = \\vec{a}$, $\\overrightarrow{OP} = \\vec{p}$, with $|\\vec{p}| = |\\vec{a}|$ (the radius).",
          "fig": "<svg viewBox=\"0 0 290 165\"><path d=\"M60 130 A85 85 0 0 1 230 130\" class=\"k1\"/><line x1=\"60\" y1=\"130\" x2=\"230\" y2=\"130\" class=\"k1\"/><line x1=\"184.9\" y1=\"54.9\" x2=\"60\" y2=\"130\" class=\"k\"/><line x1=\"184.9\" y1=\"54.9\" x2=\"230\" y2=\"130\" class=\"k\"/><circle cx=\"60\" cy=\"130\" r=\"3.5\" class=\"dot\"/><text x=\"54\" y=\"134\" text-anchor=\"end\" class=\"tn\">A</text><circle cx=\"230\" cy=\"130\" r=\"3.5\" class=\"dot\"/><text x=\"236\" y=\"134\" text-anchor=\"start\" class=\"tn\">B</text><circle cx=\"145\" cy=\"130\" r=\"3.5\" class=\"dot\"/><text x=\"145\" y=\"146\" text-anchor=\"middle\" class=\"tn\">O</text><circle cx=\"184.9\" cy=\"54.9\" r=\"3.5\" class=\"dot\"/><text x=\"191.9\" y=\"50.9\" text-anchor=\"start\" class=\"tn\">P</text><line x1=\"145\" y1=\"130\" x2=\"64\" y2=\"130\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"145\" y1=\"130\" x2=\"226\" y2=\"130\" class=\"k1\" marker-end=\"url(#ar)\"/><line x1=\"145\" y1=\"130\" x2=\"182.9\" y2=\"58.9\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"100\" y=\"146\" text-anchor=\"middle\" class=\"tn\">−a</text><text x=\"190\" y=\"146\" text-anchor=\"middle\" class=\"tn\">a</text><text x=\"172\" y=\"96\" text-anchor=\"start\" class=\"to\">p</text><text x=\"145\" y=\"160\" text-anchor=\"middle\" class=\"ts\">|p| = |a| = radius</text></svg>",
          "cap": "Origin at the centre: A and B have opposite position vectors"
        },
        {
          "move": "Do",
          "think": "Head minus tail for each side from $P$.",
          "write": "$\\overrightarrow{PA} = -\\vec{a} - \\vec{p}$, $\\overrightarrow{PB} = \\vec{a} - \\vec{p}$"
        },
        {
          "move": "Do",
          "think": "Multiply out. It looks like $(x + y)(x - y)$.",
          "write": "$\\overrightarrow{PA}\\cdot\\overrightarrow{PB} = -(\\vec{a} + \\vec{p})\\cdot(\\vec{a} - \\vec{p}) = -(|\\vec{a}|^2 - |\\vec{p}|^2) = 0$"
        },
        {
          "move": "Check",
          "think": "Neither side is the zero vector, because $P$ is not $A$ or $B$. So a zero dot product really means perpendicular. The cross terms $\\vec{a}\\cdot\\vec{p}$ and $\\vec{p}\\cdot\\vec{a}$ cancelled because the dot product is commutative.",
          "write": "$\\overrightarrow{PA} \\perp \\overrightarrow{PB}$, so $\\angle APB = 90^\\circ$.",
          "fig": "<svg viewBox=\"0 0 290 165\"><path d=\"M60 130 A85 85 0 0 1 230 130\" class=\"k1\"/><line x1=\"60\" y1=\"130\" x2=\"230\" y2=\"130\" class=\"k1\"/><line x1=\"184.9\" y1=\"54.9\" x2=\"60\" y2=\"130\" class=\"k\"/><line x1=\"184.9\" y1=\"54.9\" x2=\"230\" y2=\"130\" class=\"k\"/><circle cx=\"60\" cy=\"130\" r=\"3.5\" class=\"dot\"/><text x=\"54\" y=\"134\" text-anchor=\"end\" class=\"tn\">A</text><circle cx=\"230\" cy=\"130\" r=\"3.5\" class=\"dot\"/><text x=\"236\" y=\"134\" text-anchor=\"start\" class=\"tn\">B</text><circle cx=\"145\" cy=\"130\" r=\"3.5\" class=\"dot\"/><text x=\"145\" y=\"146\" text-anchor=\"middle\" class=\"tn\">O</text><circle cx=\"184.9\" cy=\"54.9\" r=\"3.5\" class=\"dot\"/><text x=\"191.9\" y=\"50.9\" text-anchor=\"start\" class=\"tn\">P</text><path d=\"M175.5 60.6 L181.1 70 L190.6 64.3\" class=\"g\"/><text x=\"178.9\" y=\"90.9\" text-anchor=\"middle\" class=\"tg\">90°</text></svg>",
          "cap": "PA · PB = 0, so the angle at P is a right angle"
        }
      ],
      "answer": "With the origin at the centre, $\\overrightarrow{PA}\\cdot\\overrightarrow{PB} = |\\vec{p}|^2 - |\\vec{a}|^2 = 0$ because both are radii, so $\\angle APB = 90^\\circ$ for every point $P$ on the circle other than $A$ and $B$.",
      "carry": "For a geometry proof, put the origin where the figure is most symmetric, write every point as a vector, and turn the claim into a dot product (right angle) or a multiple (parallel).",
      "fig": "<svg viewBox=\"0 0 290 165\"><path d=\"M60 130 A85 85 0 0 1 230 130\" class=\"k1\"/><line x1=\"60\" y1=\"130\" x2=\"230\" y2=\"130\" class=\"k1\"/><line x1=\"184.9\" y1=\"54.9\" x2=\"60\" y2=\"130\" class=\"k\"/><line x1=\"184.9\" y1=\"54.9\" x2=\"230\" y2=\"130\" class=\"k\"/><circle cx=\"60\" cy=\"130\" r=\"3.5\" class=\"dot\"/><text x=\"54\" y=\"134\" text-anchor=\"end\" class=\"tn\">A</text><circle cx=\"230\" cy=\"130\" r=\"3.5\" class=\"dot\"/><text x=\"236\" y=\"134\" text-anchor=\"start\" class=\"tn\">B</text><circle cx=\"145\" cy=\"130\" r=\"3.5\" class=\"dot\"/><text x=\"145\" y=\"146\" text-anchor=\"middle\" class=\"tn\">O</text><circle cx=\"184.9\" cy=\"54.9\" r=\"3.5\" class=\"dot\"/><text x=\"191.9\" y=\"50.9\" text-anchor=\"start\" class=\"tn\">P</text></svg>",
      "cap": "AB is a diameter and P is any point on the circle"
    },
    {
      "title": "Three vectors that add to zero",
      "level": "Board 3 marks · JEE Main",
      "q": "Vectors $\\vec{a}$, $\\vec{b}$, $\\vec{c}$ satisfy $\\vec{a} + \\vec{b} + \\vec{c} = \\vec{0}$, with $|\\vec{a}| = 3$, $|\\vec{b}| = 5$ and $|\\vec{c}| = 7$. Find the angle between $\\vec{a}$ and $\\vec{b}$, and $|\\vec{a}\\times\\vec{b}|$.",
      "hard": "No components are given, so the usual formulas seem useless. And the picture shows a triangle whose angle is not the angle between the vectors.",
      "steps": [
        {
          "move": "Read",
          "think": "Only lengths are known. Lengths come from dot products, $|\\vec{v}|^2 = \\vec{v}\\cdot\\vec{v}$, so I should square something.",
          "write": "Know $|\\vec{a}|, |\\vec{b}|, |\\vec{c}|$; want $\\vec{a}\\cdot\\vec{b}$."
        },
        {
          "move": "Picture",
          "think": "Head to tail, the three arrows close up into a triangle with sides 3, 5 and 7. But the angle between $\\vec{a}$ and $\\vec{b}$ is measured tail to tail, so it is the outside angle at that corner, not the triangle's inside angle.",
          "write": "$\\vec{c} = -(\\vec{a} + \\vec{b})$",
          "fig": "<svg viewBox=\"0 0 290 175\"><line x1=\"60\" y1=\"150\" x2=\"126\" y2=\"150\" class=\"k\" marker-end=\"url(#ar)\"/><line x1=\"126\" y1=\"150\" x2=\"181\" y2=\"54.7\" class=\"k\" marker-end=\"url(#ar)\"/><line x1=\"181\" y1=\"54.7\" x2=\"60\" y2=\"150\" class=\"k\" marker-end=\"url(#ar)\"/><text x=\"93\" y=\"168\" text-anchor=\"middle\" class=\"tn\">|a| = 3</text><text x=\"162\" y=\"104\" text-anchor=\"start\" class=\"tn\">|b| = 5</text><text x=\"110\" y=\"92\" text-anchor=\"end\" class=\"tn\">|c| = 7</text><line x1=\"126\" y1=\"150\" x2=\"196\" y2=\"150\" class=\"m d\"/><path d=\"M150 150 A24 24 0 0 0 138 129.2\" class=\"a\"/><text x=\"158\" y=\"140\" text-anchor=\"middle\" class=\"to\">θ</text><path d=\"M133 137.9 A14 14 0 0 0 112 150\" class=\"k1\"/><text x=\"98\" y=\"141\" text-anchor=\"middle\" class=\"ts\">inside</text></svg>",
          "cap": "The angle between a and b is measured tail to tail: the outside angle"
        },
        {
          "move": "Do",
          "think": "Square the length of $\\vec{c}$ and expand like $(x + y)^2$.",
          "write": "$49 = |\\vec{a} + \\vec{b}|^2 = 9 + 25 + 2\\vec{a}\\cdot\\vec{b} \\Rightarrow \\vec{a}\\cdot\\vec{b} = \\dfrac{15}{2}$"
        },
        {
          "move": "Do",
          "think": "Now the angle, then the sine for the cross product.",
          "write": "$\\cos\\theta = \\dfrac{15/2}{3 \\times 5} = \\dfrac{1}{2} \\Rightarrow \\theta = 60^\\circ$; $|\\vec{a}\\times\\vec{b}| = 15\\sin 60^\\circ = \\dfrac{15\\sqrt{3}}{2}$"
        },
        {
          "move": "Check",
          "think": "The inside angle of the 3, 5, 7 triangle opposite the side 7 is $120^\\circ$ (cosine rule: $\\cos C = \\dfrac{9 + 25 - 49}{30} = -\\dfrac{1}{2}$), and $180^\\circ - 120^\\circ = 60^\\circ$. Also $|\\vec{a}\\times\\vec{b}|$ should be twice the triangle's area: Heron gives area $\\dfrac{15\\sqrt{3}}{4}$. Both agree.",
          "write": "$2 \\times \\dfrac{15\\sqrt{3}}{4} = \\dfrac{15\\sqrt{3}}{2}$ ✓"
        }
      ],
      "answer": "The angle between $\\vec{a}$ and $\\vec{b}$ is $60^\\circ$ (since $\\vec{a}\\cdot\\vec{b} = \\dfrac{15}{2}$), and $|\\vec{a}\\times\\vec{b}| = \\dfrac{15\\sqrt{3}}{2}$.",
      "carry": "When only lengths are given, square the vector equation: $|\\vec{v}|^2 = \\vec{v}\\cdot\\vec{v}$. And the angle between two vectors is measured tail to tail, which can be the outside angle of the triangle they form.",
      "fig": "<svg viewBox=\"0 0 290 175\"><line x1=\"60\" y1=\"150\" x2=\"126\" y2=\"150\" class=\"k\" marker-end=\"url(#ar)\"/><line x1=\"126\" y1=\"150\" x2=\"181\" y2=\"54.7\" class=\"k\" marker-end=\"url(#ar)\"/><line x1=\"181\" y1=\"54.7\" x2=\"60\" y2=\"150\" class=\"k\" marker-end=\"url(#ar)\"/><text x=\"93\" y=\"168\" text-anchor=\"middle\" class=\"tn\">|a| = 3</text><text x=\"162\" y=\"104\" text-anchor=\"start\" class=\"tn\">|b| = 5</text><text x=\"110\" y=\"92\" text-anchor=\"end\" class=\"tn\">|c| = 7</text></svg>",
      "cap": "Head to tail, the three arrows close into a triangle"
    }
  ],
  "stuck": [
    {
      "move": "Draw it, head to tail",
      "how": "A sum of vectors is a chain of arrows. Draw them head to tail and look at the shape they make.",
      "eg": "For $\\vec{a} + \\vec{b} + \\vec{c} = \\vec{0}$, the three arrows close up into a triangle, so the lengths must obey the triangle rules.",
      "fig": "<svg viewBox=\"0 0 260 150\"><line x1=\"40\" y1=\"115\" x2=\"170\" y2=\"115\" class=\"k\" marker-end=\"url(#ar)\"/><line x1=\"170\" y1=\"115\" x2=\"120\" y2=\"25\" class=\"k\" marker-end=\"url(#ar)\"/><line x1=\"120\" y1=\"25\" x2=\"40\" y2=\"115\" class=\"k\" marker-end=\"url(#ar)\"/><text x=\"105\" y=\"132\" text-anchor=\"middle\" class=\"tn\">a</text><text x=\"152\" y=\"68\" text-anchor=\"start\" class=\"tn\">b</text><text x=\"72\" y=\"66\" text-anchor=\"end\" class=\"tn\">c</text><text x=\"215\" y=\"80\" text-anchor=\"middle\" class=\"tg\">a + b + c</text><text x=\"215\" y=\"98\" text-anchor=\"middle\" class=\"tg\">= 0</text></svg>",
      "cap": "Arrows that come back to the start add to zero"
    },
    {
      "move": "Use symmetry",
      "how": "If the question treats the three axes alike, the answer must treat them alike too.",
      "eg": "A vector equally inclined to the three axes has equal direction cosines, so it is $k(\\hat{i} + \\hat{j} + \\hat{k})$ with $l = m = n = \\pm\\dfrac{1}{\\sqrt{3}}$.",
      "fig": "<svg viewBox=\"0 0 260 185\"><line x1=\"90\" y1=\"130\" x2=\"48.2\" y2=\"161.4\" class=\"m\" marker-end=\"url(#am)\"/><line x1=\"90\" y1=\"130\" x2=\"240\" y2=\"130\" class=\"m\" marker-end=\"url(#am)\"/><line x1=\"90\" y1=\"130\" x2=\"90\" y2=\"20\" class=\"m\" marker-end=\"url(#am)\"/><text x=\"44.2\" y=\"173.4\" text-anchor=\"end\" class=\"ts\">x</text><text x=\"242\" y=\"144\" text-anchor=\"start\" class=\"ts\">y</text><text x=\"97\" y=\"24\" text-anchor=\"start\" class=\"ts\">z</text><line x1=\"59.2\" y1=\"153.1\" x2=\"129.2\" y2=\"153.1\" class=\"m d\"/><line x1=\"160\" y1=\"130\" x2=\"129.2\" y2=\"153.1\" class=\"m d\"/><line x1=\"59.2\" y1=\"153.1\" x2=\"59.2\" y2=\"83.1\" class=\"m d\"/><line x1=\"90\" y1=\"60\" x2=\"59.2\" y2=\"83.1\" class=\"m d\"/><line x1=\"160\" y1=\"130\" x2=\"160\" y2=\"60\" class=\"m d\"/><line x1=\"90\" y1=\"60\" x2=\"160\" y2=\"60\" class=\"m d\"/><line x1=\"129.2\" y1=\"153.1\" x2=\"129.2\" y2=\"83.1\" class=\"m d\"/><line x1=\"59.2\" y1=\"83.1\" x2=\"129.2\" y2=\"83.1\" class=\"m d\"/><line x1=\"160\" y1=\"60\" x2=\"129.2\" y2=\"83.1\" class=\"m d\"/><line x1=\"90\" y1=\"130\" x2=\"129.2\" y2=\"83.1\" class=\"a w3\" marker-end=\"url(#ao)\"/><text x=\"98\" y=\"46\" text-anchor=\"start\" class=\"to\">k(i + j + k)</text><text x=\"178\" y=\"98\" text-anchor=\"start\" class=\"tg\">l = m = n</text><text x=\"178\" y=\"116\" text-anchor=\"start\" class=\"tg\">= ±1/√3</text></svg>",
      "cap": "The diagonal of a cube makes equal angles with all three axes"
    },
    {
      "move": "Change the form: square the length",
      "how": "Lengths are hard to work with; squares of lengths are dot products, which expand like algebra.",
      "eg": "Given $|\\vec{a} + \\vec{b}|$, write $|\\vec{a} + \\vec{b}|^2 = |\\vec{a}|^2 + 2\\vec{a}\\cdot\\vec{b} + |\\vec{b}|^2$ and solve for $\\vec{a}\\cdot\\vec{b}$.",
      "fig": "<svg viewBox=\"0 0 300 110\"><rect x=\"10\" y=\"12\" width=\"110\" height=\"32\" rx=\"7\" class=\"fn\"/><text x=\"65\" y=\"32.5\" text-anchor=\"middle\" class=\"tn\">|a + b|²</text><line x1=\"124\" y1=\"28\" x2=\"146\" y2=\"28\" class=\"k\" marker-end=\"url(#ar)\"/><rect x=\"150\" y=\"12\" width=\"140\" height=\"32\" rx=\"7\" class=\"fn\"/><text x=\"220\" y=\"32.5\" text-anchor=\"middle\" class=\"tn\">(a + b)·(a + b)</text><text x=\"150\" y=\"72\" text-anchor=\"middle\" class=\"tn\">= |a|² + 2 a·b + |b|²</text><text x=\"150\" y=\"96\" text-anchor=\"middle\" class=\"tg\">then solve for a·b</text></svg>",
      "cap": "A length is awkward; its square is a dot product"
    },
    {
      "move": "Test a special case",
      "how": "Try your rule or your expansion on $\\hat{i}$, $\\hat{j}$, $\\hat{k}$, where you know the answer.",
      "eg": "Does your cross product expansion give $\\hat{i}\\times\\hat{j} = \\hat{k}$ and $\\hat{j}\\times\\hat{i} = -\\hat{k}$? If not, a sign is wrong.",
      "fig": "<svg viewBox=\"0 0 260 160\"><path d=\"M145.5 30.4 A50 50 0 0 1 178.9 88.4\" class=\"a\" marker-end=\"url(#ao)\"/><path d=\"M163.5 115.2 A50 50 0 0 1 96.5 115.2\" class=\"a\" marker-end=\"url(#ao)\"/><path d=\"M81.1 88.4 A50 50 0 0 1 114.5 30.4\" class=\"a\" marker-end=\"url(#ao)\"/><circle cx=\"130\" cy=\"28\" r=\"13\" class=\"fw\"/><circle cx=\"130\" cy=\"28\" r=\"13\" class=\"k1\"/><text x=\"130\" y=\"32.5\" text-anchor=\"middle\" class=\"tn\">i</text><circle cx=\"173.3\" cy=\"103\" r=\"13\" class=\"fw\"/><circle cx=\"173.3\" cy=\"103\" r=\"13\" class=\"k1\"/><text x=\"173.3\" y=\"107.5\" text-anchor=\"middle\" class=\"tn\">j</text><circle cx=\"86.7\" cy=\"103\" r=\"13\" class=\"fw\"/><circle cx=\"86.7\" cy=\"103\" r=\"13\" class=\"k1\"/><text x=\"86.7\" y=\"107.5\" text-anchor=\"middle\" class=\"tn\">k</text><text x=\"130\" y=\"82\" text-anchor=\"middle\" class=\"tg\">i × j = k</text><text x=\"130\" y=\"152\" text-anchor=\"middle\" class=\"ts\">j × i = −k (against the arrows)</text></svg>",
      "cap": "Round the circle: plus. Against it: minus."
    },
    {
      "move": "Work backwards from the condition",
      "how": "Write down what the answer must satisfy, then compute only what that needs.",
      "eg": "To find $\\lambda$ so that $3\\hat{i} + \\lambda\\hat{j} - 2\\hat{k}$ is perpendicular to $2\\hat{i} - \\hat{j} + 4\\hat{k}$, set the dot product $6 - \\lambda - 8 = 0$, so $\\lambda = -2$.",
      "fig": "<svg viewBox=\"0 0 300 112\"><rect x=\"10\" y=\"10\" width=\"120\" height=\"32\" rx=\"7\" class=\"fn\"/><text x=\"70\" y=\"30.5\" text-anchor=\"middle\" class=\"tn\">want a ⊥ b</text><line x1=\"134\" y1=\"26\" x2=\"161\" y2=\"26\" class=\"k\" marker-end=\"url(#ar)\"/><rect x=\"165\" y=\"10\" width=\"125\" height=\"32\" rx=\"7\" class=\"fn\"/><text x=\"227.5\" y=\"30.5\" text-anchor=\"middle\" class=\"tn\">a · b = 0</text><line x1=\"227\" y1=\"44\" x2=\"227\" y2=\"66\" class=\"k\" marker-end=\"url(#ar)\"/><rect x=\"165\" y=\"70\" width=\"125\" height=\"32\" rx=\"7\" class=\"fo\"/><text x=\"227.5\" y=\"90.5\" text-anchor=\"middle\" class=\"to\">6 − λ − 8 = 0</text><line x1=\"161\" y1=\"86\" x2=\"134\" y2=\"86\" class=\"k\" marker-end=\"url(#ar)\"/><rect x=\"10\" y=\"70\" width=\"120\" height=\"32\" rx=\"7\" class=\"fg\"/><text x=\"70\" y=\"90.5\" text-anchor=\"middle\" class=\"tg\">λ = −2</text></svg>",
      "cap": "Start from the condition, then compute only what it needs"
    },
    {
      "move": "Try the flat case first",
      "how": "Put every $z$-component equal to $0$. A 2D version is easier to picture, and the 3D answer must reduce to it.",
      "eg": "For $\\vec{a} = a_1\\hat{i} + a_2\\hat{j}$ and $\\vec{b} = b_1\\hat{i} + b_2\\hat{j}$, the cross product is $(a_1b_2 - a_2b_1)\\hat{k}$: the familiar 2D area formula, pointing straight up.",
      "fig": "<svg viewBox=\"0 0 280 175\"><line x1=\"80\" y1=\"125\" x2=\"49.2\" y2=\"148.1\" class=\"m\" marker-end=\"url(#am)\"/><line x1=\"80\" y1=\"125\" x2=\"260\" y2=\"125\" class=\"m\" marker-end=\"url(#am)\"/><line x1=\"80\" y1=\"125\" x2=\"80\" y2=\"20\" class=\"m\" marker-end=\"url(#am)\"/><text x=\"45.2\" y=\"160.1\" text-anchor=\"end\" class=\"ts\">x</text><text x=\"262\" y=\"139\" text-anchor=\"start\" class=\"ts\">y</text><text x=\"87\" y=\"24\" text-anchor=\"start\" class=\"ts\">z</text><path d=\"M80 125 L161.9 135.6 L228.3 115.8 L146.4 105.2 Z\" class=\"fs\"/><path d=\"M80 125 L161.9 135.6 L228.3 115.8 L146.4 105.2 Z\" class=\"k1\"/><line x1=\"80\" y1=\"125\" x2=\"161.9\" y2=\"135.6\" class=\"k\" marker-end=\"url(#ar)\"/><line x1=\"80\" y1=\"125\" x2=\"146.4\" y2=\"105.2\" class=\"k\" marker-end=\"url(#ar)\"/><line x1=\"80\" y1=\"125\" x2=\"80\" y2=\"40\" class=\"a\" marker-end=\"url(#ao)\"/><text x=\"163.9\" y=\"151.6\" text-anchor=\"middle\" class=\"tn\">a</text><text x=\"144.4\" y=\"97.2\" text-anchor=\"middle\" class=\"tn\">b</text><text x=\"88\" y=\"46\" text-anchor=\"start\" class=\"to\">(a₁b₂ − a₂b₁) k</text><text x=\"140\" y=\"166\" text-anchor=\"middle\" class=\"ts\">a and b in the xy-plane</text></svg>",
      "cap": "Flat vectors: the cross product points straight up the z-axis"
    }
  ],
  "checks": [
    "A dot product is a number and a cross product is a vector: $\\vec{a}\\cdot\\vec{b}$ never has $\\hat{i}$ in it.",
    "Your $\\vec{a}\\times\\vec{b}$ must give $0$ when dotted with $\\vec{a}$ and with $\\vec{b}$.",
    "$\\overrightarrow{AB}$ is head minus tail, $\\vec{b} - \\vec{a}$. Reversing the order flips every sign.",
    "A unit vector has length $1$, and direction cosines satisfy $l^2 + m^2 + n^2 = 1$."
  ],
  "life": {
    "examples": [
      {
        "title": "Projection of a force",
        "q": "A pull of $10$ N acts along a handle at $60^\\circ$ to a flat floor. Find the projection of the pull on the floor, that is, on the direction of motion.",
        "life": "When you pull a trolley bag by its tilted handle, only the part of the pull along the floor moves the bag forward. The rest only lifts the bag a little.",
        "solve": "The real thing says: the useful part is the shadow of the pull on the floor. Prove it: the projection of $\\vec{F}$ on the unit vector $\\hat{d}$ along the floor is $\\vec{F}\\cdot\\hat{d} = |\\vec{F}|\\cos 60^\\circ = 10 \\times \\dfrac{1}{2} = 5$ N.",
        "cap": "The useful part of the pull is its shadow on the floor",
        "fig": "<svg viewBox=\"0 0 300 195\"><line x1=\"10\" y1=\"175\" x2=\"290\" y2=\"175\" class=\"k1\"/><rect x=\"25\" y=\"125\" width=\"60\" height=\"45\" rx=\"6\" class=\"fn\"/><rect x=\"25\" y=\"125\" width=\"60\" height=\"45\" rx=\"6\" class=\"k1\"/><circle cx=\"37\" cy=\"170\" r=\"5\" class=\"fw\"/><circle cx=\"37\" cy=\"170\" r=\"5\" class=\"k1\"/><circle cx=\"73\" cy=\"170\" r=\"5\" class=\"fw\"/><circle cx=\"73\" cy=\"170\" r=\"5\" class=\"k1\"/><line x1=\"85\" y1=\"128\" x2=\"115\" y2=\"76\" class=\"k w3\"/><line x1=\"115\" y1=\"76\" x2=\"145\" y2=\"24\" class=\"k\" marker-end=\"url(#ar)\"/><text x=\"151\" y=\"28\" text-anchor=\"start\" class=\"tn\">F = 10 N</text><line x1=\"145\" y1=\"24\" x2=\"145\" y2=\"128\" class=\"m d\"/><path d=\"M138 128 L138 121 L145 121\" class=\"k1\"/><line x1=\"85\" y1=\"128\" x2=\"145\" y2=\"128\" class=\"a w4\"/><path d=\"M105 128 A20 20 0 0 0 95 110.7\" class=\"k1\"/><text x=\"117\" y=\"121\" text-anchor=\"middle\" class=\"tn\">60°</text><text x=\"92\" y=\"146\" text-anchor=\"start\" class=\"to\">10 cos 60° = 5 N</text><line x1=\"150\" y1=\"186\" x2=\"250\" y2=\"186\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"258\" y=\"190\" text-anchor=\"start\" class=\"ts\">motion</text></svg>"
      },
      {
        "title": "Adding vectors by the triangle law",
        "q": "A boat is rowed with velocity $\\vec{a} = 4\\hat{j}$ km/h straight across a river, and the river flows with velocity $\\vec{b} = 3\\hat{i}$ km/h. Find $\\vec{a} + \\vec{b}$, its magnitude and the angle it makes with $\\vec{a}$.",
        "life": "A boat rowed straight across a flowing river lands downstream of the point opposite where it started, because the water carries it sideways while it crosses.",
        "solve": "The real thing says: the real path leans downstream, so the sum must tilt away from $\\vec{a}$ towards $\\vec{b}$. Prove it: $\\vec{a} + \\vec{b} = 3\\hat{i} + 4\\hat{j}$, with magnitude $\\sqrt{9 + 16} = 5$ km/h, and $\\cos\\theta = \\dfrac{\\vec{a}\\cdot(\\vec{a} + \\vec{b})}{|\\vec{a}||\\vec{a} + \\vec{b}|} = \\dfrac{16}{4 \\times 5} = \\dfrac{4}{5}$, so $\\theta \\approx 36.9^\\circ$ downstream of straight across.",
        "cap": "Rowing velocity plus river velocity gives the real path",
        "fig": "<svg viewBox=\"0 0 300 190\"><rect x=\"10\" y=\"30\" width=\"280\" height=\"140\" class=\"fn\"/><line x1=\"10\" y1=\"30\" x2=\"290\" y2=\"30\" class=\"k1\"/><line x1=\"10\" y1=\"170\" x2=\"290\" y2=\"170\" class=\"k1\"/><line x1=\"70\" y1=\"160\" x2=\"70\" y2=\"40\" class=\"k\" marker-end=\"url(#ar)\"/><line x1=\"70\" y1=\"40\" x2=\"160\" y2=\"40\" class=\"k\" marker-end=\"url(#ar)\"/><line x1=\"70\" y1=\"160\" x2=\"160\" y2=\"40\" class=\"a\" marker-end=\"url(#ao)\"/><path d=\"M70 138 A22 22 0 0 1 83.2 142.4\" class=\"k1\"/><text x=\"80\" y=\"130\" text-anchor=\"middle\" class=\"tn\">θ</text><text x=\"62\" y=\"100\" text-anchor=\"end\" class=\"tn\">a = 4ĵ</text><text x=\"115\" y=\"58\" text-anchor=\"middle\" class=\"tn\">b = 3î</text><text x=\"128\" y=\"110\" text-anchor=\"start\" class=\"to\">|a + b| = 5</text><line x1=\"205\" y1=\"140\" x2=\"265\" y2=\"140\" class=\"m\" marker-end=\"url(#am)\"/><text x=\"235\" y=\"157\" text-anchor=\"middle\" class=\"ts\">river flow</text><text x=\"150\" y=\"186\" text-anchor=\"middle\" class=\"ts\">near bank: start</text><text x=\"150\" y=\"22\" text-anchor=\"middle\" class=\"ts\">far bank</text></svg>"
      },
      {
        "title": "Size of a cross product",
        "q": "For fixed lengths $|\\vec{r}|$ and $|\\vec{F}|$, for which angle $\\theta$ between them is $|\\vec{r}\\times\\vec{F}|$ largest, and when is it zero?",
        "life": "A spanner turns a tight nut most easily when you push at right angles to the handle, near its end. Pushing straight along the handle does not turn it at all.",
        "solve": "The real thing says: largest at a right angle, zero along the handle. Prove it: $|\\vec{r}\\times\\vec{F}| = |\\vec{r}||\\vec{F}|\\sin\\theta$, which is largest when $\\sin\\theta = 1$, that is $\\theta = 90^\\circ$, and zero when $\\theta = 0^\\circ$ or $180^\\circ$, a push or pull along the handle. A longer handle, a bigger $|\\vec{r}|$, also helps.",
        "cap": "A push at right angles to the handle turns the nut best",
        "fig": "<svg viewBox=\"0 0 300 165\"><polygon points=\"78,90 69,105.6 51,105.6 42,90 51,74.4 69,74.4\" class=\"fs\"/><polygon points=\"78,90 69,105.6 51,105.6 42,90 51,74.4 69,74.4\" class=\"k1\"/><rect x=\"78\" y=\"83\" width=\"147\" height=\"14\" rx=\"4\" class=\"fs\"/><rect x=\"78\" y=\"83\" width=\"147\" height=\"14\" rx=\"4\" class=\"k1\"/><circle cx=\"60\" cy=\"90\" r=\"3.5\" class=\"dot\"/><line x1=\"60\" y1=\"118\" x2=\"215\" y2=\"118\" class=\"k1\" marker-end=\"url(#ar)\"/><text x=\"140\" y=\"134\" text-anchor=\"middle\" class=\"tn\">r</text><line x1=\"215\" y1=\"82\" x2=\"215\" y2=\"20\" class=\"a\" marker-end=\"url(#ao)\"/><path d=\"M215 82 L207 82 L207 90\" class=\"k1\"/><text x=\"223\" y=\"30\" text-anchor=\"start\" class=\"to\">F</text><line x1=\"232\" y1=\"90\" x2=\"282\" y2=\"90\" class=\"m\" marker-end=\"url(#am)\"/><text x=\"256\" y=\"108\" text-anchor=\"middle\" class=\"ts\">no turn</text><text x=\"150\" y=\"156\" text-anchor=\"middle\" class=\"ts\">|r × F| = |r| |F| sin θ, largest at θ = 90°</text></svg>"
      }
    ]
  }
};
